-- Account directory for database operators and the authenticated campaign admin.
-- Password hashes, recovery tokens and session tokens are intentionally excluded.
begin;
create schema if not exists astari_private;
revoke all on schema astari_private from public, anon;
grant usage on schema astari_private to authenticated;

create or replace view astari_private.account_directory
with (security_invoker = true) as
select u.id as user_id, u.email,
  coalesce(m.display_name, u.raw_user_meta_data->>'display_name', 'Unregistered account') as display_name,
  coalesce(m.status, 'pending') as status, m.user_id is not null as has_membership,
  u.created_at, u.last_sign_in_at, u.email_confirmed_at,
  coalesce(u.raw_app_meta_data->>'astari_admin', 'false') = 'true' as is_admin,
  coalesce(u.raw_app_meta_data->>'provider', 'email') as sign_in_provider,
  coalesce(jsonb_array_length(s.payload->'characters'), 0) as character_count,
  s.revision as save_revision, s.updated_at as last_saved_at,
  (select count(*) from public.astari_contract_acceptances a where a.user_id = u.id) as accepted_missions
from auth.users u
left join public.astari_members m on m.user_id = u.id
left join public.astari_player_saves s on s.user_id = u.id;
revoke all on astari_private.account_directory from public, anon, authenticated;

create or replace function astari_private.admin_accounts()
returns setof astari_private.account_directory
language plpgsql stable security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null or not (select public.astari_is_admin()) then
    raise exception 'Administrator access required' using errcode = '42501';
  end if;
  return query select * from astari_private.account_directory order by created_at;
end;
$$;
revoke all on function astari_private.admin_accounts() from public, anon, authenticated;
grant execute on function astari_private.admin_accounts() to authenticated;

create or replace function public.astari_admin_accounts()
returns setof astari_private.account_directory
language sql stable security invoker set search_path = '' as $$
  select * from astari_private.admin_accounts();
$$;
revoke all on function public.astari_admin_accounts() from public, anon, authenticated;
grant execute on function public.astari_admin_accounts() to authenticated;
commit;
