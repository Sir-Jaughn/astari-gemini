import type { Page } from "@playwright/test";
export async function mockCampaign(page: Page, admin = false) {
  const mock = `
    const user={id:'ui-test-user',email:'ui@example.invalid',user_metadata:{display_name:'UI Test'}};
    const member={user_id:user.id,display_name:'UI Test',status:'active'};
    const ok=data=>({data,error:null});
    window.supabase={createClient:()=>({
      auth:{getSession:async()=>ok({session:{user}}),getUser:async()=>ok({user}),onAuthStateChange(){},signOut:async()=>ok({})},
      rpc:async name=>ok(name==='astari_is_admin'?${admin}:true),
      from(table){const query={select(){return query},eq(){return query},order(){return query},limit(){return query},maybeSingle:async()=>ok(table==='astari_members'?member:null),single:async()=>ok(table==='astari_contract_board'?{revision:0,payload:{missions:[],art:{}}}:member),then(resolve,reject){return Promise.resolve(ok([])).then(resolve,reject)}};return query;}
    })};`;
  await page.route("**/npm/@supabase/**", (route) =>
    route.fulfill({ contentType: "application/javascript", body: mock }),
  );
}
