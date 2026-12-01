const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'source/portal-core.js'),'utf8').replace('export function createPortalController','function createPortalController');
const deployed=fs.readFileSync(path.join(root,'portal.js'),'utf8');
assert.match(deployed,/"Create account" : "Sign in"/);assert.match(deployed,/"User management"/);assert.match(deployed,/"User accounts"/);assert.doesNotMatch(deployed,/Player sign in|Create player account|Active players|Campaign admin|campaign admin|Player oversight/);
const ok=data=>({data,error:null});
const user={id:'test-account',email:'example@example.invalid',user_metadata:{display_name:'Test User'}};
const wait=()=>new Promise(resolve=>setImmediate(resolve));
async function test(admin, status, recovery=false){
 let current=recovery?user:null, callback;const calls={reset:[],updates:0,signouts:0};
 let redirect='https://example.test/astari-gemini/';
 const location=new URL(redirect+(recovery?'?recovery=1#access_token=mock-token&type=recovery':''));
 const member={user_id:user.id,display_name:'Test User',status};
 const db={
 auth:{onAuthStateChange(fn){callback=fn;},getSession:async()=>ok({session:current?{user:current,access_token:'mock-token'}:null}),getUser:async()=>ok({user:current}),signInWithPassword:async()=>{current=user;return ok({session:{user}})},resetPasswordForEmail:async(email,opts)=>{calls.reset.push({email,...opts});return ok({})},updateUser:async()=>{calls.updates++;return ok({user})},signOut:async()=>{calls.signouts++;current=null;return ok({})}},
 from(table){const query={select(){return query},eq(){return query},maybeSingle:async()=>ok(table==='astari_members'?member:null),single:async()=>ok(table==='astari_contract_board'?{revision:0,payload:{missions:[],art:{}}}:member),then(resolve,reject){return Promise.resolve(ok([])).then(resolve,reject)}};return query;},
 rpc:async name=>ok(name==='astari_is_admin'?admin:status==='active')
 };
 const window={ASTARI_CONFIG:{url:'https://example.invalid',publishableKey:'test'},supabase:{createClient:()=>db},addEventListener(){}};
 const context=vm.createContext({window,location,history:{replaceState(){}},URL,URLSearchParams,structuredClone,crypto:{randomUUID:()=> 'test-id'},clearTimeout,setTimeout,clearInterval,setInterval:()=>0});
 const controller=vm.runInContext(source+'\ncreatePortalController()',context);
 controller.init();await wait();
 if(recovery){assert.equal(controller.getSnapshot().recoveryReady,true);assert.equal(await controller.authenticate({password:'new-test-password'}),true);assert.equal(calls.updates,1);assert.equal(calls.signouts,1);assert.match(controller.getSnapshot().authNotice,/Password updated/);return;}
 controller.setMode('reset');await controller.resetPassword('example@example.invalid');assert.equal(calls.reset[0].redirectTo,redirect+'?recovery=1');controller.setMode('signin');await controller.authenticate({email:user.email,password:'test-password'});
 const state=controller.getSnapshot();assert.equal(state.admin,admin);assert.equal(state.userDisplay,'Test User · '+(admin?'Admin':'User'));
 assert.equal(state.view,status==='active'?'workspace':'waiting');assert.equal(window.AstariOnline.canPublish,admin&&status==='active');
}
(async()=>{await test(false,'pending');await test(false,'active');await test(true,'active');await test(false,'active',true);console.log('PASS — generic account labels, User/Admin roles, approval, active workspace, admin-only publish permission, password recovery.');})().catch(error=>{console.error(error);process.exitCode=1});
