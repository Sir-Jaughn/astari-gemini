import type { Page } from "@playwright/test";
export async function mockCampaign(page: Page, admin = false) {
  const mock = `
    const user={id:'ui-test-user',email:'ui@example.invalid',user_metadata:{display_name:'UI Test'}};
    const member={user_id:user.id,display_name:'UI Test',status:'active'};
    const ok=data=>({data,error:null});
    window.testMissionOffline=false;
    window.testArchiveBoard={revision:0,payload:{missions:[],art:{}}};
    window.testResetRequests=[];
    window.testPasswordUpdates=[];
    window.testAccountRequests=[];
    window.testCloudWrites=[];
    window.testAccountFailure=false;
    window.testAccountDirectory=[{...member,email:user.email,created_at:'2026-12-01T00:00:00Z',last_sign_in_at:'2026-12-01T00:00:00Z',email_confirmed_at:'2026-12-01T00:00:00Z',is_admin:${admin},has_membership:true,character_count:2,accepted_missions:1}];
    window.supabase={createClient:()=>({
      auth:{getSession:async()=>ok({session:{user,access_token:'browser-test-token'}}),getUser:async()=>ok({user}),onAuthStateChange(){},signOut:async()=>ok({}),resetPasswordForEmail:async(email,options)=>{window.testResetRequests.push({email,...options});return ok({})},updateUser:async(data)=>{window.testPasswordUpdates.push(data);return ok({user})}},
      functions:{invoke:async(name,{body})=>{window.testAccountRequests.push(body);if(window.testAccountFailure)return {data:null,error:{message:'Request failed',context:{json:async()=>({error:'Email already registered.'})}}};if(body.action==='details')window.testAccountDirectory=window.testAccountDirectory.map(account=>account.user_id===body.userId?{...account,display_name:body.displayName.trim(),email:body.email.trim()}:account);if(body.action==='delete')window.testAccountDirectory=window.testAccountDirectory.filter(account=>account.user_id!==body.userId);return ok({ok:true,message:body.action==='delete'?'Account deleted.':body.action==='password'?'New password saved.':'Account details saved.'})}},
      rpc:async name=>ok(name==='astari_admin_accounts'?window.testAccountDirectory:name==='astari_is_admin'?${admin}:true),
      from(table){let write=null;const query={insert(data){write=data;window.testCloudWrites.push({table,...data});return query},update(data){write=data;window.testCloudWrites.push({table,...data});return query},select(){return query},eq(){return query},order(){return query},limit(){return query},maybeSingle:async()=>ok(table==='astari_members'?member:null),single:async()=>table==='astari_contract_board'&&window.testMissionOffline?{data:null,error:{message:'TypeError: Failed to fetch'}}:ok(table==='astari_contract_board'?window.testArchiveBoard:member),then(resolve,reject){if(write&&table==='astari_contract_board'){window.testArchiveBoard=write;return Promise.resolve(ok([write])).then(resolve,reject);}return Promise.resolve(ok(write&&table==='astari_player_saves'?[{revision:write.revision}]:[])).then(resolve,reject)}};return query;}
    })};`;
  await page.route("**/npm/@supabase/**", (route) =>
    route.fulfill({ contentType: "application/javascript", body: mock }),
  );
}
