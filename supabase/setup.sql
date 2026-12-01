-- Astari Gemini online campaign schema.
-- Run once in the Supabase SQL Editor for the campaign project.
begin;
create table public.astari_members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 80),
  status text not null default 'pending' check (status in ('pending','active','suspended')),
  created_at timestamptz not null default now()
);
create table public.astari_player_saves (
  user_id uuid primary key references public.astari_members(user_id) on delete cascade,
  revision bigint not null default 0 check (revision >= 0),
  payload jsonb not null default '{"version":1,"selectedId":"","characters":[]}',
  updated_at timestamptz not null default now(),
  check (jsonb_typeof(payload) = 'object' and payload ? 'characters' and jsonb_typeof(payload->'characters') = 'array')
);
create table public.astari_contract_board (
  id smallint primary key check (id = 1),
  revision bigint not null default 0 check (revision >= 0),
  payload jsonb not null default '{"revision":0,"missions":[],"art":{}}',
  updated_at timestamptz not null default now(),
  check (jsonb_typeof(payload) = 'object' and payload ? 'missions' and jsonb_typeof(payload->'missions') = 'array' and payload ? 'art' and jsonb_typeof(payload->'art') = 'object')
);
create table public.astari_contract_acceptances (
  user_id uuid not null references public.astari_members(user_id) on delete cascade,
  mission_id text not null check (char_length(mission_id) between 1 and 120),
  accepted_at timestamptz not null default now(),
  primary key (user_id, mission_id)
);
create function public.astari_is_admin() returns boolean
language sql stable security invoker set search_path = ''
as $$
  select coalesce((select auth.jwt())->'app_metadata'->>'astari_admin','false') = 'true'
    and coalesce((select auth.jwt())->>'is_anonymous','false') = 'false'
    and (select auth.uid()) is not null;
$$;
create function public.astari_is_active() returns boolean
language sql stable security invoker set search_path = ''
as $$
  select public.astari_is_admin() or (
    coalesce((select auth.jwt())->>'is_anonymous','false') = 'false'
    and exists (select 1 from public.astari_members m
      where m.user_id = (select auth.uid()) and m.status = 'active')
  );
$$;
revoke all on function public.astari_is_admin() from public, anon, authenticated;
revoke all on function public.astari_is_active() from public, anon, authenticated;
grant execute on function public.astari_is_admin() to authenticated;
grant execute on function public.astari_is_active() to authenticated;
alter table public.astari_members enable row level security;
alter table public.astari_player_saves enable row level security;
alter table public.astari_contract_board enable row level security;
alter table public.astari_contract_acceptances enable row level security;
revoke all on public.astari_members, public.astari_player_saves,
  public.astari_contract_board, public.astari_contract_acceptances from public, anon, authenticated;
grant select on public.astari_members, public.astari_player_saves,
  public.astari_contract_board, public.astari_contract_acceptances to authenticated;
grant insert (user_id,display_name) on public.astari_members to authenticated;
grant update (display_name,status) on public.astari_members to authenticated;
grant insert (user_id,revision,payload) on public.astari_player_saves to authenticated;
grant update (revision,payload,updated_at) on public.astari_player_saves to authenticated;
grant update (revision,payload,updated_at) on public.astari_contract_board to authenticated;
grant insert (user_id,mission_id) on public.astari_contract_acceptances to authenticated;
grant delete on public.astari_contract_acceptances to authenticated;

create policy astari_members_read on public.astari_members for select to authenticated
  using (user_id = (select auth.uid()) or (select public.astari_is_admin()));
create policy astari_members_register on public.astari_members for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'pending'
    and coalesce((select auth.jwt())->>'is_anonymous','false') = 'false');
create policy astari_members_admin_update on public.astari_members for update to authenticated
  using ((select public.astari_is_admin())) with check ((select public.astari_is_admin()));

create policy astari_saves_read on public.astari_player_saves for select to authenticated
  using ((select public.astari_is_admin()) or
    (user_id = (select auth.uid()) and (select public.astari_is_active())));
create policy astari_saves_insert on public.astari_player_saves for insert to authenticated
  with check ((select public.astari_is_admin()) or
    (user_id = (select auth.uid()) and (select public.astari_is_active())));
create policy astari_saves_update on public.astari_player_saves for update to authenticated
  using ((select public.astari_is_admin()) or
    (user_id = (select auth.uid()) and (select public.astari_is_active())))
  with check ((select public.astari_is_admin()) or
    (user_id = (select auth.uid()) and (select public.astari_is_active())));

insert into public.astari_contract_board (id) values (1);
create policy astari_board_read on public.astari_contract_board for select to authenticated
  using ((select public.astari_is_active()));
create policy astari_board_admin_update on public.astari_contract_board for update to authenticated
  using ((select public.astari_is_admin())) with check ((select public.astari_is_admin()));

create policy astari_acceptance_read on public.astari_contract_acceptances for select to authenticated
  using ((select public.astari_is_admin()) or
    (user_id = (select auth.uid()) and (select public.astari_is_active())));
create policy astari_acceptance_add on public.astari_contract_acceptances for insert to authenticated
  with check (user_id = (select auth.uid()) and (select public.astari_is_active()) and exists (
    select 1 from public.astari_contract_board b
    cross join lateral jsonb_array_elements(b.payload->'missions') m
    where b.id=1 and m->>'id'=astari_contract_acceptances.mission_id and m->>'status'='Open'
  ));
create policy astari_acceptance_remove on public.astari_contract_acceptances for delete to authenticated
  using ((select public.astari_is_admin()) or
    (user_id = (select auth.uid()) and (select public.astari_is_active())));
commit;

-- After signing up the campaign owner's account, obtain its UUID from
-- Authentication > Users. Run this separate command with the chosen real UUID.
-- update auth.users
-- set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"astari_admin":true}'::jsonb
-- where id = 'REPLACE_WITH_ADMIN_ACCOUNT_UUID'::uuid;
-- update public.astari_members set status = 'active'
-- where user_id = 'REPLACE_WITH_ADMIN_ACCOUNT_UUID'::uuid;
-- Sign out and sign in again after assigning admin membership.
