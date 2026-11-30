export function createPortalController(config=window.ASTARI_CONFIG){
  const emptySave=()=>({version:1,selectedId:'',characters:[]});
  const emptyBoard=()=>({revision:0,missions:[],art:{}});
  let db,user=null,member=null,admin=false,workspace=null,board=emptyBoard(),accepted=[];
  let frame=null,timer=null,poll=null,booting=false,initialized=false;
  let revision={view:'access',mode:'signin',session:false,admin:false,userDisplay:'',authNotice:'',notice:'',syncStatus:'',
    authBusy:false,connected:false,waitingTitle:'Waiting for campaign access',waitingText:'',frameSrc:'about:blank',frameReady:false,
    workspace:null,reloadAvailable:false,adminLoading:false,members:[],saves:[],acceptances:[],board:emptyBoard()};
  const listeners=new Set();
  const getSnapshot=()=>revision;
  const subscribe=listener=>{listeners.add(listener);return()=>listeners.delete(listener)};
  function update(changes){revision={...revision,...changes};for(const listener of listeners)listener();}
  const errorText=error=>error?.message||String(error);
  const notice=message=>update({notice:message});
  const syncStatus=message=>update({syncStatus:message});
  function result(response){if(response.error)throw response.error;return response.data;}
  function stopPolling(){if(poll)clearInterval(poll);poll=null;}
  function download(name,object){const url=URL.createObjectURL(new Blob([JSON.stringify(object,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  const redirect=()=>location.origin+location.pathname;
  function setMode(mode){update({mode,authNotice:''});}
  async function resetPassword(email){
    if(!db)return;
    try{result(await db.auth.resetPasswordForEmail(email.trim(),{redirectTo:redirect()}));update({authNotice:'Check your email for the password reset link.'});}catch(error){update({authNotice:errorText(error)});}
  }
  async function authenticate({email='',password,displayName=''}){
    if(!db||revision.authBusy)return false;update({authBusy:true,authNotice:''});
    try{
      if(revision.mode==='recovery'){result(await db.auth.updateUser({password}));setMode('signin');await bootstrap();return true;}
      const response=revision.mode==='signup'?await db.auth.signUp({email:email.trim(),password,options:{data:{display_name:displayName.trim()},emailRedirectTo:redirect()}}):await db.auth.signInWithPassword({email:email.trim(),password});
      const data=result(response);
      if(!data.session){setMode('signin');update({authNotice:'Confirm your email, then sign in. The campaign admin will approve your account.'});}
      else await bootstrap();
      return true;
    }catch(error){update({authNotice:errorText(error)});return false;}finally{update({authBusy:false});}
  }
  async function register(){
    let row=result(await db.from('astari_members').select('user_id,display_name,status').eq('user_id',user.id).maybeSingle());
    if(!row){
      const display=String(user.user_metadata?.display_name||user.email?.split('@')[0]||'Player').trim().slice(0,80)||'Player';
      const response=await db.from('astari_members').insert({user_id:user.id,display_name:display}).select('user_id,display_name,status').single();
      row=response.error?.code==='23505'?result(await db.from('astari_members').select('user_id,display_name,status').eq('user_id',user.id).single()):result(response);
    }
    return row;
  }
  function dropSession(authNotice=''){
    clearTimeout(timer);stopPolling();workspace=null;user=null;member=null;admin=false;accepted=[];board=emptyBoard();
    update({view:'access',session:false,admin:false,userDisplay:'',mode:'signin',authNotice,notice:'',syncStatus:'',
      workspace:null,frameSrc:'about:blank',frameReady:false,reloadAvailable:false,members:[],saves:[],acceptances:[],board:emptyBoard()});
  }
  async function bootstrap(){
    if(!db||booting||revision.mode==='recovery')return;booting=true;
    try{
      const session=result(await db.auth.getSession()).session;
      if(!session){if(user)dropSession();else update({view:'access',session:false});return;}
      const actual=result(await db.auth.getUser()).user;
      if(!actual)throw Error('Your login expired. Sign in again.');
      if(user?.id===actual.id&&workspace&&member?.status==='active'&&revision.view!=='waiting')return;
      if(user&&user.id!==actual.id)dropSession();
      user=actual;
      update({session:true,userDisplay:user.email||'Signed in'});
      member=await register();admin=Boolean(result(await db.rpc('astari_is_admin')));
      update({admin,userDisplay:member.display_name+(admin?' · Admin':'')});
      if(member.status!=='active'&&!admin){
        stopPolling();update({view:'waiting',waitingTitle:member.status==='suspended'?'Campaign access suspended':'Awaiting campaign approval',
          waitingText:member.status==='suspended'?'Ask the campaign admin to restore your access.':'The campaign admin must activate your account before you can open character sheets and missions.',syncStatus:''});return;
      }
      if(!await refreshBoard(false))return;
      await loadWorkspace(user.id,member.display_name);
      stopPolling();poll=setInterval(()=>refreshBoard(true).catch(error=>notice('Could not refresh missions: '+errorText(error))),30000);
    }catch(error){update({view:'waiting',waitingTitle:'Campaign setup or connection required',waitingText:errorText(error),syncStatus:'Disconnected'});}
    finally{booting=false;}
  }
  async function refreshBoard(updateFrame=true){
    if(!user)return false;
    if(!result(await db.rpc('astari_is_active'))){
      member=result(await db.from('astari_members').select('user_id,display_name,status').eq('user_id',user.id).single());
      stopPolling();update({view:'waiting',waitingTitle:'Campaign access suspended',waitingText:'Ask the campaign admin to restore your access.',frameReady:false,frameSrc:'about:blank',syncStatus:'Access suspended'});return false;
    }
    const row=result(await db.from('astari_contract_board').select('revision,payload').eq('id',1).single()),previous=board.revision;
    board={...row.payload,revision:Number(row.revision)};
    accepted=result(await db.from('astari_contract_acceptances').select('mission_id').eq('user_id',user.id)).map(v=>v.mission_id);
    update({board:structuredClone(board)});
    if(updateFrame&&revision.frameReady&&frame?.contentWindow)frame.contentWindow.dispatchEvent(new Event('astari-cloud-refresh'));
    if(updateFrame&&previous!==board.revision)notice('Mission board updated.');
    return true;
  }
  window.AstariOnline={
    get isAdmin(){return admin;},
    get canPublish(){return Boolean(admin&&workspace?.id===user?.id);},
    get board(){return structuredClone(board);},
    get accepted(){return [...accepted];},
    get profileStorage(){
      const target=workspace;
      return {
        getItem(){return workspace===target?target?.text??null:null;},
        setItem(_key,value){
          if(!target||workspace!==target)throw Error('This account workspace is closed.');
          const next=String(value);if(next===target.text)return;
          target.text=next;target.dirty=true;syncStatus('Unsaved changes');queueFlush();
        }
      };
    },
    async publishBoard(next,expected){
      if(!this.canPublish)throw Error('Admin publishing is unavailable in this workspace.');
      if(board.revision!==expected)throw Error('Mission board changed. Refresh and try again.');
      const nextRevision=expected+1,payload={...next,revision:nextRevision};
      const data=result(await db.from('astari_contract_board').update({revision:nextRevision,payload,updated_at:new Date().toISOString()}).eq('id',1).eq('revision',expected).select('revision,payload'));
      if(data.length!==1)throw Error('Mission board changed. Refresh before publishing.');
      board={...data[0].payload,revision:Number(data[0].revision)};update({board:structuredClone(board)});return structuredClone(board);
    },
    async setAcceptance(missionId,on){
      if(!user||!workspace)throw Error('Sign in first.');
      if(on){const response=await db.from('astari_contract_acceptances').insert({user_id:user.id,mission_id:missionId});if(response.error?.code!=='23505')result(response);}
      else result(await db.from('astari_contract_acceptances').delete().eq('user_id',user.id).eq('mission_id',missionId));
      accepted=on?[...new Set([...accepted,missionId])]:accepted.filter(id=>id!==missionId);
    }
  };
  function queueFlush(){clearTimeout(timer);if(workspace?.blocked)return;timer=setTimeout(()=>flush(),500);}
  async function flush(){
    const target=workspace;if(!target)return true;
    if(target.inFlight)return target.inFlight;
    if(!target.dirty)return true;
    if(target.blocked){syncStatus('Save conflict · download or reload');return false;}
    target.inFlight=(async()=>{
      try{
        while(target.dirty){
          const captured=target.text,payload=JSON.parse(captured),nextRevision=target.revision+1;
          if(payload.version!==1||!Array.isArray(payload.characters))throw Error('The character save is invalid.');
          syncStatus('Saving…');
          let response;
          if(target.exists)response=await db.from('astari_player_saves').update({revision:nextRevision,payload,updated_at:new Date().toISOString()}).eq('user_id',target.id).eq('revision',target.revision).select('revision');
          else response=await db.from('astari_player_saves').insert({user_id:target.id,revision:nextRevision,payload}).select('revision');
          if(response.error?.code==='23505'){target.blocked=true;throw Error('Another session created a save. Download your local draft or reload the cloud copy.');}
          const rows=result(response);
          if(rows.length!==1){target.blocked=true;throw Error('The cloud save changed or access was revoked. Download your draft or reload.');}
          target.exists=true;target.revision=Number(rows[0].revision);target.dirty=target.text!==captured;
        }
        if(workspace===target)update({syncStatus:'Saved to cloud',reloadAvailable:false});return true;
      }catch(error){if(workspace===target)update({syncStatus:target.blocked?'Save conflict':'Save failed · retry',reloadAvailable:true,notice:errorText(error)});return false;}
    })();
    try{return await target.inFlight;}finally{target.inFlight=null;}
  }
  async function loadWorkspace(id,display){
    if(!user)throw Error('Sign in first.');
    if(id!==user.id&&!admin)throw Error('Administrator access required.');
    if(workspace&&workspace.id!==id&&!await flush())throw Error('Save or download your draft before switching players.');
    const row=result(await db.from('astari_player_saves').select('revision,payload').eq('user_id',id).maybeSingle());
    clearTimeout(timer);workspace={id,display,text:JSON.stringify(row?.payload||emptySave()),revision:Number(row?.revision||0),exists:!!row,dirty:false,blocked:false,inFlight:null};
    const route='game.html?workspace='+crypto.randomUUID()+'#rulebook';
    update({view:'workspace',workspace:{id,display,isOwn:id===user.id},frameReady:false,frameSrc:route,reloadAvailable:false,syncStatus:'Cloud save loaded'});
  }
  function attachFrame(node){frame=node;}
  function frameLoaded(){
    if(!frame||!workspace||revision.frameSrc==='about:blank')return;
    try{if(frame.contentWindow.location.href===new URL(revision.frameSrc,location.href).href)update({frameReady:true});}catch{}
  }
  function openOwn(){return loadWorkspace(user.id,member.display_name);}
  async function reloadSave(){
    if(!workspace)return;
    if(workspace.dirty&&!confirm('Discard your unsaved changes and reload the cloud copy? Download the draft first if needed.'))return;
    await loadWorkspace(workspace.id,workspace.display);
  }
  function exportDraft(){if(workspace)download('Astari-Gemini-'+workspace.display+'-save.json',JSON.parse(workspace.text));}
  async function importSave(file){
    if(!file||!workspace)return;
    const target=workspace;
    const data=JSON.parse(await file.text());
    if(data.version!==1||!Array.isArray(data.characters)||data.characters.some(c=>!c||typeof c!=='object'||typeof c.name!=='string'))throw Error('Choose a valid Astari Gemini character export.');
    if(!confirm('Replace the characters in '+target.display+'’s workspace with this imported export?'))return;
    if(workspace!==target||!await flush())throw Error('Resolve the current save before importing.');
    target.text=JSON.stringify({version:1,characters:data.characters,selectedId:data.selectedId||data.characters[0]?.id||''});target.dirty=true;
    if(!await flush())return;
    await loadWorkspace(target.id,target.display);notice('Offline characters imported into the account.');
  }
  async function signOut(){
    if(workspace&&!await flush()){if(!confirm('The latest changes have not saved. Sign out and discard the unsaved draft? You can download it first.'))return;}
    const response=await db.auth.signOut();if(response.error)throw response.error;
    dropSession();
  }
  async function openAdmin(){
    if(!admin)return;if(!await flush()){notice('Resolve the unsaved character changes first.');return;}
    update({view:'admin'});await renderAdmin();
  }
  async function renderAdmin(){
    if(!admin)return;update({adminLoading:true});
    try{
      const [members,saves,acceptances]=await Promise.all([
        db.from('astari_members').select('user_id,display_name,status,created_at').order('created_at'),
        db.from('astari_player_saves').select('user_id,revision,updated_at'),
        db.from('astari_contract_acceptances').select('user_id,mission_id,accepted_at').order('accepted_at',{ascending:false})
      ]).then(responses=>responses.map(result));
      update({members,saves,acceptances,currentUserId:user.id});
    }finally{update({adminLoading:false});}
  }
  async function changeMemberStatus(item,status){
    if(!admin||item.user_id===user.id)throw Error('This account cannot be changed here.');
    const rows=result(await db.from('astari_members').update({status}).eq('user_id',item.user_id).select('user_id'));
    if(rows.length!==1)throw Error('Access update was denied.');
    await renderAdmin();notice('Updated access for '+item.display_name+'.');
  }
  function closeAdmin(){update({view:'workspace'});}
  function init(){
    if(initialized)return;initialized=true;
    if(!config?.url||!config?.publishableKey||!window.supabase){update({authNotice:'The Supabase client or public configuration could not load.'});return;}
    db=window.supabase.createClient(config.url,config.publishableKey);update({connected:true});
    db.auth.onAuthStateChange((event)=>{
      setTimeout(()=>{
        if(event==='PASSWORD_RECOVERY'){setMode('recovery');update({view:'access'});}
        else if(event==='SIGNED_IN'&&!user&&revision.mode!=='recovery')bootstrap();
        else if(event==='SIGNED_OUT'&&user)dropSession(workspace?.dirty?'Session ended before changes could save. Sign in again.':'Session ended. Sign in again.');
      },0);
    });
    window.addEventListener('beforeunload',event=>{if(workspace?.dirty){event.preventDefault();event.returnValue='';}});
    bootstrap();
  }
  function run(action){return Promise.resolve().then(action).catch(error=>notice(errorText(error)));}
  return {getSnapshot,subscribe,init,setMode,authenticate,resetPassword,bootstrap,flush,signOut,openAdmin,closeAdmin,renderAdmin,
    changeMemberStatus,loadWorkspace,openOwn,reloadSave,exportDraft,importSave,attachFrame,frameLoaded,
    refreshContracts:async()=>{if(await refreshBoard(true))notice('Contracts refreshed.');},notice,run};
}
