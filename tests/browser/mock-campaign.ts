import type { Page } from "@playwright/test";
export async function mockCampaign(page: Page, admin = false) {
  const mock = `
    const user={id:'ui-test-user',email:'ui@example.invalid',user_metadata:{display_name:'UI Test'}};
    const member={user_id:user.id,display_name:'UI Test',status:'active'};
    const ok=data=>({data,error:null});
    window.testMissionOffline=false;
    window.testResetRequests=[];
    window.testPasswordUpdates=[];
    window.supabase={createClient:()=>({
      auth:{getSession:async()=>ok({session:{user,access_token:'browser-test-token'}}),getUser:async()=>ok({user}),onAuthStateChange(){},signOut:async()=>ok({}),resetPasswordForEmail:async(email,options)=>{window.testResetRequests.push({email,...options});return ok({})},updateUser:async(data)=>{window.testPasswordUpdates.push(data);return ok({user})}},
      rpc:async name=>ok(name==='astari_admin_accounts'?[{...member,email:user.email,created_at:'2026-12-01T00:00:00Z',last_sign_in_at:'2026-12-01T00:00:00Z',email_confirmed_at:'2026-12-01T00:00:00Z',is_admin:${admin},has_membership:true,character_count:2,accepted_missions:1}]:name==='astari_is_admin'?${admin}:true),
      from(table){const query={select(){return query},eq(){return query},order(){return query},limit(){return query},maybeSingle:async()=>ok(table==='astari_members'?member:null),single:async()=>table==='astari_contract_board'&&window.testMissionOffline?{data:null,error:{message:'TypeError: Failed to fetch'}}:ok(table==='astari_contract_board'?{revision:0,payload:{missions:[],art:{}}}:member),then(resolve,reject){return Promise.resolve(ok([])).then(resolve,reject)}};return query;}
    })};`;
  await page.route("**/npm/@supabase/**", (route) =>
    route.fulfill({ contentType: "application/javascript", body: mock }),
  );
}
