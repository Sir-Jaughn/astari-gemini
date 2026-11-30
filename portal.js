(() => {
  'use strict';
  const $ = id => document.getElementById(id), frame=$('game'), config=window.ASTARI_CONFIG;
  const emptySave=()=>({version:1,selectedId:'',characters:[]});
  const emptyBoard=()=>({revision:0,missions:[],art:{}});
  let db, user=null, member=null, admin=false, state=null, board=emptyBoard(), accepted=[], signup=false, recovery=false, timer=null, poll=null, booting=false;
  const errorText=error=>error?.message||String(error);
  function notice(message){$('global-notice').textContent=message;}
  function authNotice(message){$('auth-notice').textContent=message;}
  function syncStatus(message){$('sync-status').textContent=message;}
  function show(id){for(const name of ['access','waiting','workspace','admin-panel'])$(name).hidden=name!==id;}
  function result(response){if(response.error)throw response.error;return response.data;}
  function stopPolling(){if(poll)clearInterval(poll);poll=null;}
  function makeNode(tag,text,className){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(className)n.className=className;return n;}
  function download(name,object){const url=URL.createObjectURL(new Blob([JSON.stringify(object,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function setMode(create,recover=false){signup=create;recovery=recover;$('name-label').hidden=!create;$('auth-form').elements.displayName.required=create;$('auth-form').elements.email.required=!recover;$('auth-form').elements.email.parentElement.hidden=recover;$('auth-form').elements.password.autocomplete=create||recover?'new-password':'current-password';$('auth-heading').textContent=recover?'Choose a new password':create?'Create player account':'Player sign in';$('auth-submit').textContent=recover?'Update password':create?'Create account':'Sign in';$('auth-mode').textContent=create?'Back to sign in':'Create an account';$('auth-mode').hidden=recover;$('reset-password').hidden=recover;authNotice('');}
  const redirect=()=>location.origin+location.pathname;
  $('auth-mode').onclick=()=>setMode(!signup);
  $('reset-password').onclick=async()=>{
    const email=$('auth-form').elements.email;
    if(!email.reportValidity())return;
    try{result(await db.auth.resetPasswordForEmail(email.value.trim(),{redirectTo:redirect()}));authNotice('Check your email for the password reset link.');}catch(error){authNotice(errorText(error));}
  };
  $('auth-form').onsubmit=async event=>{
    event.preventDefault();$('auth-submit').disabled=true;authNotice('');
    const fields=new FormData(event.currentTarget),email=String(fields.get('email')||'').trim(),password=String(fields.get('password')||'');
    try{
      if(recovery){result(await db.auth.updateUser({password}));setMode(false);await bootstrap();return;}
      const response=signup?await db.auth.signUp({email,password,options:{data:{display_name:String(fields.get('displayName')).trim()},emailRedirectTo:redirect()}}):await db.auth.signInWithPassword({email,password});
      const data=result(response);event.target.reset();
      if(!data.session){setMode(false);authNotice('Confirm your email, then sign in. The campaign admin will approve your account.');}
      else await bootstrap();
    }catch(error){authNotice(errorText(error));}finally{$('auth-submit').disabled=false;}
  };
  async function register(){
    let row=result(await db.from('astari_members').select('user_id,display_name,status').eq('user_id',user.id).maybeSingle());
    if(!row){
      const display=String(user.user_metadata?.display_name||user.email?.split('@')[0]||'Player').trim().slice(0,80)||'Player';
      const response=await db.from('astari_members').insert({user_id:user.id,display_name:display}).select('user_id,display_name,status').single();
      if(response.error?.code==='23505')row=result(await db.from('astari_members').select('user_id,display_name,status').eq('user_id',user.id).single());
      else row=result(response);
    }
    return row;
  }
  async function bootstrap(){
    if(booting||recovery)return;booting=true;
    try{
      const session=result(await db.auth.getSession()).session;
      if(!session){show('access');$('signed-controls').hidden=true;return;}
      const actual=result(await db.auth.getUser()).user;
      if(!actual)throw Error('Your login expired. Sign in again.');
      if(user?.id===actual.id&&state&&member?.status==='active')return;
      user=actual;
      $('signed-controls').hidden=false;$('current-user').textContent=user.email||'Signed in';
      member=await register();admin=Boolean(result(await db.rpc('astari_is_admin')));
      $('current-user').textContent=member.display_name+(admin?' · Admin':'');
      $('open-admin').hidden=!admin;
      if(member.status!=='active'&&!admin){
        $('waiting-title').textContent=member.status==='suspended'?'Campaign access suspended':'Awaiting campaign approval';
        $('waiting-text').textContent=member.status==='suspended'?'Ask the campaign admin to restore your access.':'The campaign admin must activate your account before you can open character sheets and missions.';
        show('waiting');syncStatus('');stopPolling();return;
      }
      await refreshBoard(false);
      await loadWorkspace(user.id,member.display_name);
      stopPolling();poll=setInterval(()=>refreshBoard(true).catch(error=>notice('Could not refresh missions: '+errorText(error))),30000);
    }catch(error){
      $('waiting-title').textContent='Campaign setup or connection required';$('waiting-text').textContent=errorText(error);show('waiting');syncStatus('Disconnected');
    }finally{booting=false;}
  }
  $('check-access').onclick=bootstrap;

  async function refreshBoard(updateFrame=true){
    if(!user)return;
    if(!result(await db.rpc('astari_is_active'))){
      member=result(await db.from('astari_members').select('user_id,display_name,status').eq('user_id',user.id).single());
      stopPolling();
      $('waiting-title').textContent='Campaign access suspended';
      $('waiting-text').textContent='Ask the campaign admin to restore your access.';
      frame.hidden=true;frame.src='about:blank';show('waiting');syncStatus('Access suspended');return;
    }
    const row=result(await db.from('astari_contract_board').select('revision,payload').eq('id',1).single());
    const previous=board.revision;
    board={...row.payload,revision:Number(row.revision)};
    accepted=result(await db.from('astari_contract_acceptances').select('mission_id').eq('user_id',user.id)).map(v=>v.mission_id);
    if(updateFrame&&frame.contentWindow&&state)frame.contentWindow.dispatchEvent(new Event('astari-cloud-refresh'));
    if(updateFrame&&previous!==board.revision)notice('Mission board updated.');
  }
  window.AstariOnline={
    get isAdmin(){return admin},
    get canPublish(){return Boolean(admin&&state?.id===user?.id)},
    get board(){return structuredClone(board)},
    get accepted(){return [...accepted]},
    get profileStorage(){
      const target=state;
      return {
        getItem(){return state===target?target?.text??null:null;},
        setItem(_key,value){
          if(!target||state!==target)throw Error('This account workspace is closed.');
          const next=String(value);
          if(next===target.text)return;
          target.text=next;target.dirty=true;syncStatus('Unsaved changes');queueFlush();
        }
      };
    },
    async publishBoard(next,expected){
      if(!this.canPublish)throw Error('Admin publishing is unavailable in this workspace.');
      if(board.revision!==expected)throw Error('Mission board changed. Refresh and try again.');
      const revision=expected+1,payload={...next,revision};
      const data=result(await db.from('astari_contract_board').update({revision,payload,updated_at:new Date().toISOString()}).eq('id',1).eq('revision',expected).select('revision,payload'));
      if(data.length!==1)throw Error('Mission board changed. Refresh before publishing.');
      board={...data[0].payload,revision:Number(data[0].revision)};return structuredClone(board);
    },
    async setAcceptance(missionId,on){
      if(!user||!state)throw Error('Sign in first.');
      if(on){
        const response=await db.from('astari_contract_acceptances').insert({user_id:user.id,mission_id:missionId});
        if(response.error?.code!=='23505')result(response);
      }else result(await db.from('astari_contract_acceptances').delete().eq('user_id',user.id).eq('mission_id',missionId));
      accepted=on?[...new Set([...accepted,missionId])]:accepted.filter(id=>id!==missionId);
    }
  };
  function queueFlush(){clearTimeout(timer);if(state?.blocked)return;timer=setTimeout(()=>flush(),500);}
  async function flush(){
    const target=state;if(!target)return true;
    if(target.inFlight)return target.inFlight;
    if(!target.dirty)return true;
    if(target.blocked){syncStatus('Save conflict · download or reload');return false;}
    target.inFlight=(async()=>{
      try{
        while(target.dirty){
          const captured=target.text,payload=JSON.parse(captured),revision=target.revision+1;
          if(payload.version!==1||!Array.isArray(payload.characters))throw Error('The character save is invalid.');
          syncStatus('Saving…');
          let response;
          if(target.exists)response=await db.from('astari_player_saves').update({revision,payload,updated_at:new Date().toISOString()}).eq('user_id',target.id).eq('revision',target.revision).select('revision');
          else response=await db.from('astari_player_saves').insert({user_id:target.id,revision,payload}).select('revision');
          if(response.error?.code==='23505'){target.blocked=true;throw Error('Another session created a save. Download your local draft or reload the cloud copy.');}
          const rows=result(response);
          if(rows.length!==1){target.blocked=true;throw Error('The cloud save changed or access was revoked. Download your draft or reload.');}
          target.exists=true;target.revision=Number(rows[0].revision);target.dirty=target.text!==captured;
        }
        syncStatus('Saved to cloud');$('reload-save').hidden=true;return true;
      }catch(error){syncStatus(target.blocked?'Save conflict':'Save failed · retry');$('reload-save').hidden=false;notice(errorText(error));return false;}
    })();
    try{return await target.inFlight;}finally{target.inFlight=null;}
  }
  async function loadWorkspace(id,display){
    if(state&&state.id!==id&&!await flush())throw Error('Save or download your draft before switching players.');
    const row=result(await db.from('astari_player_saves').select('revision,payload').eq('user_id',id).maybeSingle());
    clearTimeout(timer);state={id,display,text:JSON.stringify(row?.payload||emptySave()),revision:Number(row?.revision||0),exists:!!row,dirty:false,blocked:false,inFlight:null};
    $('workspace-owner').textContent=id===user.id?'Your character workspace':'Editing '+display+'’s character workspace';
    $('workspace-info').textContent=id===user.id?'Changes are saved to your account.':'Admin edits are saved to this player’s account.';
    $('my-workspace').hidden=id===user.id;$('reload-save').hidden=true;syncStatus('Cloud save loaded');
    show('workspace');frame.hidden=true;
    const route='game.html?workspace='+crypto.randomUUID()+'#rulebook',target=state;
    frame.onload=()=>{if(state===target&&frame.contentWindow?.location.href===new URL(route,location.href).href){frame.hidden=false;frame.onload=null;}};
    frame.src=route;
  }
  $('sync-now').onclick=()=>flush();
  $('refresh-contracts').onclick=()=>refreshBoard(true).then(()=>notice('Contracts refreshed.')).catch(error=>notice(errorText(error)));
  $('export-draft').onclick=()=>{if(state)download('Astari-Gemini-'+state.display+'-save.json',JSON.parse(state.text));};
  $('reload-save').onclick=async()=>{if(!state)return;if(state.dirty&&!confirm('Discard your unsaved changes and reload the cloud copy? Download the draft first if needed.'))return;try{await loadWorkspace(state.id,state.display);}catch(error){notice(errorText(error));}};
  $('my-workspace').onclick=()=>loadWorkspace(user.id,member.display_name).catch(error=>notice(errorText(error)));
  $('import-save').onchange=async e=>{
    const file=e.target.files[0];e.target.value='';if(!file||!state)return;
    try{
      const data=JSON.parse(await file.text());
      if(data.version!==1||!Array.isArray(data.characters)||data.characters.some(c=>!c||typeof c!=='object'||typeof c.name!=='string'))throw Error('Choose a valid Astari Gemini character export.');
      if(!confirm('Replace the characters in '+state.display+'’s workspace with this imported export?'))return;
      if(!await flush())throw Error('Resolve the current save before importing.');
      state.text=JSON.stringify({version:1,characters:data.characters,selectedId:data.selectedId||data.characters[0]?.id||''});state.dirty=true;
      if(!await flush())return;
      await loadWorkspace(state.id,state.display);notice('Offline characters imported into the account.');
    }catch(error){notice(errorText(error));}
  };
  $('sign-out').onclick=async()=>{
    if(state&&!await flush()){if(!confirm('The latest changes have not saved. Sign out and discard the unsaved draft? You can download it first.'))return;}
    const response=await db.auth.signOut();if(response.error){notice(errorText(response.error));return;}
    clearTimeout(timer);stopPolling();state=null;user=null;member=null;admin=false;accepted=[];board=emptyBoard();frame.src='about:blank';frame.hidden=true;$('signed-controls').hidden=true;setMode(false);show('access');notice('');
  };
  $('open-admin').onclick=async()=>{
    if(!admin)return;if(!await flush()){notice('Resolve the unsaved character changes first.');return;}
    show('admin-panel');await renderAdmin();
  };
  $('close-admin').onclick=()=>show('workspace');
  $('refresh-admin').onclick=renderAdmin;
  async function renderAdmin(){
    if(!admin)return;
    try{
      const [members,saves,acceptances]=await Promise.all([
        db.from('astari_members').select('user_id,display_name,status,created_at').order('created_at'),
        db.from('astari_player_saves').select('user_id,revision,updated_at'),
        db.from('astari_contract_acceptances').select('user_id,mission_id,accepted_at').order('accepted_at',{ascending:false})
      ]).then(results=>results.map(result));
      const summary=$('admin-summary');summary.replaceChildren();
      for(const [label,count] of [['Registered accounts',members.length],['Active players',members.filter(m=>m.status==='active').length],['Pending approvals',members.filter(m=>m.status==='pending').length]]){const card=makeNode('div',null,'metric');card.append(makeNode('strong',String(count)),makeNode('small',label));summary.append(card);}
      const list=$('admin-members');list.replaceChildren();
      for(const m of members){
        const line=makeNode('div',null,'member-row'),name=makeNode('div'),record=saves.find(s=>s.user_id===m.user_id);
        name.append(makeNode('strong',m.display_name),makeNode('small',m.user_id===user.id?'Your admin account':m.status));
        const saveInfo=makeNode('div',record?'Saved revision '+record.revision:'No character save');if(record)saveInfo.append(makeNode('small',new Date(record.updated_at).toLocaleString()));
        const status=makeNode('select');status.setAttribute('aria-label','Access for '+m.display_name);for(const value of ['pending','active','suspended'])status.add(new Option(value[0].toUpperCase()+value.slice(1),value));status.value=m.status;
        status.disabled=m.user_id===user.id;status.onchange=async()=>{try{const rows=result(await db.from('astari_members').update({status:status.value}).eq('user_id',m.user_id).select('user_id'));if(rows.length!==1)throw Error('Access update was denied.');await renderAdmin();noteFor(m.display_name);}catch(error){notice(errorText(error));status.value=m.status;}};
        const edit=makeNode('button','Open characters');edit.type='button';edit.onclick=()=>loadWorkspace(m.user_id,m.display_name).catch(error=>notice(errorText(error)));
        line.append(name,saveInfo,status,edit);list.append(line);
      }
      $('admin-acceptances').replaceChildren();
      for(const a of acceptances){const owner=members.find(m=>m.user_id===a.user_id)?.display_name||'Player',title=board.missions.find(m=>m.id===a.mission_id)?.title||a.mission_id;$('admin-acceptances').append(makeNode('p',owner+' · '+title+' · '+new Date(a.accepted_at).toLocaleString(),'acceptance'));}
      if(!acceptances.length)$('admin-acceptances').append(makeNode('p','No mission acceptances yet.','acceptance'));
    }catch(error){notice(errorText(error));}
  }
  function noteFor(name){notice('Updated access for '+name+'.');}
  window.addEventListener('beforeunload',event=>{if(state?.dirty){event.preventDefault();event.returnValue='';}});
  async function init(){
    if(!config?.url||!config?.publishableKey||!window.supabase){authNotice('The Supabase client or public configuration could not load.');$('auth-submit').disabled=true;return;}
    db=window.supabase.createClient(config.url,config.publishableKey);
    db.auth.onAuthStateChange((event,session)=>{
      setTimeout(()=>{
        if(event==='PASSWORD_RECOVERY'){setMode(false,true);show('access');}
        else if(event==='SIGNED_IN'&&!user&&!recovery)bootstrap();
        else if(event==='SIGNED_OUT'&&user){clearTimeout(timer);stopPolling();const unsaved=state?.dirty;state=null;user=null;member=null;admin=false;accepted=[];board=emptyBoard();frame.hidden=true;frame.src='about:blank';$('signed-controls').hidden=true;show('access');authNotice(unsaved?'Session ended before changes could save. Sign in again.':'Session ended. Sign in again.');}
      },0);
    });
    await bootstrap();
  }
  init();
})();
