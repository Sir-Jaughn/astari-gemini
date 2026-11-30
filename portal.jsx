import {createPortalController} from './portal-core.js';
const controller=createPortalController();
const {useEffect,useState,useSyncExternalStore}=React;
const usePortal=()=>useSyncExternalStore(controller.subscribe,controller.getSnapshot);
const run=(action)=>controller.run(action);

function Brand(){
  return <a className="brand" href="./" aria-label="Astari Gemini home"><img src="logo.svg" alt=""/><span><strong>Astari Gemini</strong><small>Osiris campaign portal</small></span></a>;
}
function Header({state}){
  return <header className="portal-header">
    <Brand/>
    <div className="user-actions" id="signed-controls" hidden={!state.session}>
      <span id="current-user">{state.userDisplay}</span><span id="sync-status" role="status">{state.syncStatus}</span>
      <button id="sync-now" onClick={()=>run(controller.flush)}>Save now</button>
      <button id="open-admin" hidden={!state.admin} onClick={()=>run(controller.openAdmin)}>Admin console</button>
      <button id="sign-out" onClick={()=>run(controller.signOut)}>Sign out</button>
    </div>
  </header>;
}
function Access({state}){
  const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[displayName,setDisplayName]=useState('');
  const [showPassword,setShowPassword]=useState(false);
  const signup=state.mode==='signup',recovery=state.mode==='recovery';
  async function submit(event){
    event.preventDefault();
    if(await controller.authenticate({email,password,displayName})){setPassword('');setDisplayName('');}
  }
  function resetPassword(event){
    const input=document.getElementById('auth-email');
    if(input?.reportValidity())run(()=>controller.resetPassword(email));
  }
  return <section className="access" id="access" hidden={state.view!=='access'}>
    <div className="access-copy"><img className="access-emblem" src="logo.svg" alt="Astari Gemini emblem"/>
      <p className="eyebrow">ASTARI GEMINI · OSIRIS</p><h1>Enter the campaign.</h1>
      <p>Access your character sheets, inventory, wallet and mission contracts from your own account.</p>
      <div className="access-features"><span>Character workspace</span><span>Mission board</span><span>Cloud saves</span></div>
    </div>
    <div className="auth-panel">
      <h2 id="auth-heading">{recovery?'Choose a new password':signup?'Create player account':'Player sign in'}</h2>
      <p className="auth-copy">{recovery?'Set your new account password.':signup?'Register to request access to the campaign.':'Sign in with your registered campaign account.'}</p>
      <form id="auth-form" onSubmit={submit}>
        {signup&&<label id="name-label">Display name<input name="displayName" value={displayName} onChange={e=>setDisplayName(e.target.value)} maxLength="80" required autoComplete="nickname"/></label>}
        {!recovery&&<label>Email<input id="auth-email" name="email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label>}
        <label>Password<div className="password-field"><input name="password" type={showPassword?'text':'password'} minLength="8" required autoComplete={signup||recovery?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)}/><button type="button" className="password-toggle" aria-label={showPassword?'Hide password':'Show password'} onClick={()=>setShowPassword(v=>!v)}>{showPassword?'Hide':'Show'}</button></div></label>
        <button className="primary" id="auth-submit" type="submit" disabled={state.authBusy||!state.connected}>{state.authBusy?'Please wait…':recovery?'Update password':signup?'Create account':'Sign in'}</button>
      </form>
      {!recovery&&<div className="auth-links"><button className="text-button" id="auth-mode" type="button" onClick={()=>controller.setMode(signup?'signin':'signup')}>{signup?'Back to sign in':'Create an account'}</button>
        <button className="text-button" id="reset-password" type="button" onClick={resetPassword}>Reset password</button></div>}
      <p className="notice" id="auth-notice" role="status">{state.authNotice}</p>
    </div>
  </section>;
}
function Waiting({state}){
  return <section className="waiting panel" id="waiting" hidden={state.view!=='waiting'}>
    <p className="eyebrow">CAMPAIGN ACCESS</p><h2 id="waiting-title">{state.waitingTitle}</h2>
    <p id="waiting-text">{state.waitingText}</p><button id="check-access" onClick={()=>run(controller.bootstrap)}>Check status</button>
    {state.workspace&&<button onClick={controller.exportDraft}>Download save</button>}
  </section>;
}
function Workspace({state}){
  return <section className="workspace" id="workspace" hidden={state.view!=='workspace'}>
    <div className="workspace-bar"><div><strong id="workspace-owner">{state.workspace?.isOwn!==false?'Your character workspace':'Editing '+state.workspace.display+'’s character workspace'}</strong>
      <small id="workspace-info">{state.workspace?.isOwn!==false?'Changes are saved to your account.':'Admin edits are saved to this player’s account.'}</small></div>
      <div className="workspace-actions">
        <button id="my-workspace" hidden={state.workspace?.isOwn!==false} onClick={()=>run(controller.openOwn)}>My characters</button>
        <button id="refresh-contracts" onClick={()=>run(controller.refreshContracts)}>Refresh contracts</button>
        <button id="export-draft" onClick={controller.exportDraft}>Download save</button>
        <button id="reload-save" hidden={!state.reloadAvailable} onClick={()=>run(controller.reloadSave)}>Reload cloud save</button>
        <label className="upload-control">Import offline save<input id="import-save" type="file" accept=".json,application/json" onChange={e=>{const file=e.target.files[0];e.target.value='';if(file)run(()=>controller.importSave(file));}}/></label>
      </div>
    </div>
    {!state.frameReady&&<div className="workspace-loading" role="status"><span className="loading-ring"></span><p>Loading character workspace…</p></div>}
    <iframe id="game" ref={controller.attachFrame} title="Astari Gemini game interface" src={state.frameSrc} onLoad={controller.frameLoaded} hidden={!state.frameReady}/>
  </section>;
}
function MemberRow({member,save,currentUserId}){
  return <div className="member-row">
    <div><strong>{member.display_name}</strong><small>{member.user_id===currentUserId?'Your admin account':member.status}</small></div>
    <div>{save?'Saved revision '+save.revision:'No character save'}{save&&<small>{new Date(save.updated_at).toLocaleString()}</small>}</div>
    <select aria-label={'Access for '+member.display_name} value={member.status} disabled={member.user_id===currentUserId} onChange={e=>{const status=e.target.value;run(()=>controller.changeMemberStatus(member,status));}}>
      <option value="pending">Pending</option><option value="active">Active</option><option value="suspended">Suspended</option>
    </select>
    <button onClick={()=>run(()=>controller.loadWorkspace(member.user_id,member.display_name))}>Open characters</button>
  </div>;
}
function AdminPanel({state}){
  const [search,setSearch]=useState(''),[filter,setFilter]=useState('all');
  const counts=[['Registered accounts',state.members.length],['Active players',state.members.filter(m=>m.status==='active').length],['Pending approvals',state.members.filter(m=>m.status==='pending').length]];
  const visible=state.members.filter(m=>(filter==='all'||m.status===filter)&&m.display_name.toLowerCase().includes(search.toLowerCase().trim()));
  return <section id="admin-panel" className="admin-panel" hidden={state.view!=='admin'}>
    <div className="admin-head"><div><p className="eyebrow">CAMPAIGN MANAGEMENT</p><h1>Player oversight</h1></div><button id="close-admin" onClick={controller.closeAdmin}>Return to game</button></div>
    <div className="admin-summary" id="admin-summary">{counts.map(([label,count])=><div className="metric" key={label}><strong>{count}</strong><small>{label}</small></div>)}</div>
    <div className="panel"><div className="panel-heading"><h2>Player accounts</h2><button id="refresh-admin" disabled={state.adminLoading} onClick={()=>run(controller.renderAdmin)}>{state.adminLoading?'Refreshing…':'Refresh'}</button></div>
      <div className="admin-filters"><label>Find player<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Display name"/></label><label>Status<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All accounts</option><option value="active">Active</option><option value="pending">Pending</option><option value="suspended">Suspended</option></select></label></div>
      <div id="admin-members">{visible.map(m=><MemberRow key={m.user_id} member={m} save={state.saves.find(s=>s.user_id===m.user_id)} currentUserId={state.currentUserId}/>)}{!visible.length&&<p className="acceptance">{state.adminLoading?'Loading players…':'No matching player accounts.'}</p>}</div>
    </div>
    <div className="panel"><h2>Mission acceptances</h2><div id="admin-acceptances">{state.acceptances.length?state.acceptances.map(a=><p className="acceptance" key={a.user_id+'-'+a.mission_id}>{state.members.find(m=>m.user_id===a.user_id)?.display_name||'Player'} · {state.board.missions.find(m=>m.id===a.mission_id)?.title||a.mission_id} · {new Date(a.accepted_at).toLocaleString()}</p>):<p className="acceptance">No mission acceptances yet.</p>}</div></div>
  </section>;
}
function App(){
  const state=usePortal();
  useEffect(()=>controller.init(),[]);
  return <><Header state={state}/><main><Access state={state}/><Waiting state={state}/><Workspace state={state}/><AdminPanel state={state}/>
    <div id="global-notice" role="status" className="global-notice" hidden={!state.notice}><span>{state.notice}</span><button aria-label="Dismiss notification" onClick={()=>controller.notice('')}>×</button></div>
  </main></>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
