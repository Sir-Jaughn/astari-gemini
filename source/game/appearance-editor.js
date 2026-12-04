import { bodyForms, aiForms, choices, appearanceDefaults, normalizeAppearance, normalizePresets, randomAppearance, formFor } from './appearance-data.js';
import { renderAppearance } from './appearance-visual.js';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/** Modal editing transaction: cancel discards the working appearance and preset collection. */
export function openAppearanceEditor({character,onApply,returnFocus,draftOnly=false}) {
  const role=character.role||'crew';
  let draft=normalizeAppearance(character.appearance,role),presets=normalizePresets(character.appearancePresets,role),category='Structure',selected='',view='front',zoom=1,rotation=0,busy=false;
  if(draft.family==='ai')category='Energy';
  const dialog=document.createElement('dialog');dialog.id='appearance-studio';dialog.className='appearance-studio';dialog.setAttribute('aria-labelledby','appearance-title');
  const label=key=>({headSize:'Head proportions',physique:'Physique',shoulders:'Shoulder width',height:'Height',opacity:'Hologram opacity',glow:'Glow intensity',particles:'Particle count',primary:'Primary color',secondary:'Secondary color',emissive:'Emission color',skin:'Skin tone',hairColor:'Hair color',eyeColor:'Signal color',face:'Cranial shell contour',hair:'Hairstyle',limbs:'Cosmetic limb structure',facialAugment:'Cranial interface',markings:'Surface etching',armorStyle:'Shell panel layout',pattern:'Digital pattern',coreStyle:'Core design',components:'Floating components',expression:'Expression',aura:'Digital aura',idle:'Idle animation',projection:'Projection lighting',eyeGlow:'Glowing eyes',showEquipment:'Show equipped armor & weapons',showAugmentations:'Show mapped augmentations'})[key]||key;
  const select=key=>`<label>${label(key)}<select data-look="${key}">${choices[key].map(v=>`<option value="${esc(v)}" ${v===draft[key]?'selected':''}>${({face:{Soft:'Smooth shell',Angular:'Faceted shell',Round:'Ovoid shell',Visor:'Continuous visor'},markings:{Scar:'Shell scoring','Circuit tattoo':'Circuit etching'},facialAugment:{Optic:'Optical port',Temple:'Lateral port',Jaw:'Lower shell interface'},limbs:{Organic:'Baseline shell'},armorStyle:{Fitted:'Standard panels',Ceremonial:'Extended panels'}})[key]?.[v]||v}</option>`).join('')}</select></label>`;
  const color=key=>`<label class="look-color"><span>${label(key)}</span><input type="color" data-look="${key}" value="${draft[key]}" aria-label="${label(key)}"><output data-look-output="${key}">${draft[key]}</output></label>`;
  const range=(key,min,max,step)=>`<label>${label(key)}<output data-look-output="${key}">${draft[key]}</output><input type="range" data-look="${key}" min="${min}" max="${max}" step="${step}" value="${draft[key]}" aria-label="${label(key)}"></label>`;
  const toggle=key=>`<label class="look-check"><input type="checkbox" data-look="${key}" ${draft[key]?'checked':''}>${label(key)}</label>`;
  function settings(){
    const humanoid=draft.family==='body'||formFor(draft).humanoid;
    if(category==='Structure')return humanoid?['height','physique','shoulders','headSize'].map(k=>range(k,.75,1.3,.01)).join('')+(formFor(draft).mechanical===2||draft.family==='ai'&&draft.form==='humanoid'?'<p class="look-note">This form has a fully mechanical chassis.</p>':select('limbs')):'<p>Free-form entities use their own geometry. Choose Energy or Effects to shape this form.</p>';
    if(category==='Face')return humanoid?select('face')+select('facialAugment')+select('markings')+'<p class="look-note">Faceless synthetic shell. Legacy skin, hair and eye settings remain in your saved data; diagnostic templates display no human facial features.</p>':select('expression')+color('eyeColor')+'<p class="look-note">Expressions are represented as abstract signal patterns.</p>';
    if(category==='Outfit')return color('primary')+color('secondary')+(humanoid?select('armorStyle'):'')+toggle('showEquipment')+toggle('showAugmentations')+'<p class="look-note">Visibility changes are cosmetic. Equipment stays equipped and its statistics remain active.</p>';
    if(category==='Energy')return color('primary')+color('secondary')+color('emissive')+range('opacity',.25,1,.01)+range('glow',0,1,.05)+select('pattern')+(['core','geometric','swarm'].includes(draft.form)&&draft.family==='ai'?select('coreStyle'):'')+select('components');
    if(category==='Effects')return select('aura')+range('particles',0,40,1)+select('idle')+toggle('projection')+'<p class="look-note">Idle motion respects reduced-motion preferences. Preview controls never affect gameplay.</p>';
    return `<label>Preset name<input data-preset-name maxlength="60" placeholder="Name this appearance" value="${esc(presets.find(p=>p.id===selected)?.name||'')}"></label><div class="look-preset-actions"><button type="button" data-look-action="preset-save">Save new preset</button><button type="button" data-look-action="preset-rename" ${selected?'':'disabled'}>Rename</button><button type="button" data-look-action="preset-duplicate" ${selected?'':'disabled'}>Duplicate</button><button type="button" data-look-action="preset-delete" ${selected?'':'disabled'}>Delete</button></div><div class="look-presets">${presets.map(p=>`<button type="button" data-load-preset="${p.id}" aria-pressed="${p.id===selected}"><span>${esc(p.name)}</span><small>${esc(formFor(p.appearance).name)}</small></button>`).join('')||'<p>No saved presets for this character.</p>'}</div><p class="look-note">Save or Apply changes to persist this collection. Cancel discards unsaved preset changes.</p>`;
  }
  function preview(){
    dialog.querySelector('.look-preview-art').innerHTML=renderAppearance({...character,appearance:draft},{view,rotation,idPrefix:'studio-live'});
    dialog.querySelector('.look-preview-art').style.setProperty('--look-zoom',zoom);
    dialog.querySelector('.look-form-name').textContent=formFor(draft).name;
    dialog.querySelector('.look-form-description').textContent=formFor(draft).description;
    dialog.querySelector('.look-view-label').textContent=(draft.family==='body'||formFor(draft).humanoid?view:'Projection '+rotation+'°')+' · '+Math.round(zoom*100)+'%';
    for(const button of dialog.querySelectorAll('[data-look-form]'))button.setAttribute('aria-pressed',String(button.dataset.lookForm===draft.form));
    for(const out of dialog.querySelectorAll('[data-look-output]'))out.textContent=String(draft[out.dataset.lookOutput]);
  }
  function render(){
    const scroll=dialog.querySelector('.look-form-grid')?.scrollTop||0;
    const forms=draft.family==='ai'?aiForms:bodyForms;
    dialog.innerHTML=`<header class="look-header"><div><p>ASTARI / PERSONNEL DIAGNOSTICS</p><h2 id="appearance-title">Appearance studio</h2><span>${esc(character.name||'Character appearance')} · Cosmetic customization</span></div><button type="button" data-look-action="cancel" aria-label="Close appearance studio">Close ×</button></header><div class="look-workbench"><aside class="look-library"><label>Form collection<select data-look-family><option value="body" ${draft.family==='body'?'selected':''}>Body forms · 10</option><option value="ai" ${draft.family==='ai'?'selected':''}>AI forms · 10</option></select></label><div class="look-form-grid" aria-label="Available forms">${forms.map(f=>`<button type="button" data-look-form="${f.id}" aria-pressed="${f.id===draft.form}" title="${esc(f.description)}">${renderAppearance({role,appearance:{...draft,form:f.id,idle:'Off'}},{thumbnail:true,idPrefix:'studio-thumb-'+f.id})}<span>${esc(f.name)}</span></button>`).join('')}</div></aside><section class="look-stage" aria-label="Live appearance preview"><div class="look-preview-label"><span>LIVE PROJECTION</span><span class="look-view-label"></span></div><div class="look-preview-art"></div><div class="look-camera" aria-label="Preview camera controls"><button type="button" data-look-action="zoom-out" aria-label="Zoom out">−</button><button type="button" data-look-action="zoom-in" aria-label="Zoom in">+</button><button type="button" data-look-action="rotate-left" aria-label="Rotate preview left">↶</button><button type="button" data-look-action="rotate-right" aria-label="Rotate preview right">↷</button><button type="button" data-look-action="camera-reset">Reset view</button></div><h3 class="look-form-name"></h3><p class="look-form-description"></p></section><section class="look-settings" aria-label="Appearance settings"><nav class="look-categories" aria-label="Customization categories">${['Structure','Face','Outfit','Energy','Effects','Presets'].map(k=>`<button type="button" data-look-category="${k}" aria-pressed="${k===category}">${({Face:'Shell',Outfit:'Surface'})[k]||k}</button>`).join('')}</nav><div class="look-fields">${settings()}</div></section></div><footer class="look-footer"><div><button type="button" data-look-action="randomize">Randomize appearance</button><button type="button" data-look-action="reset">Restore default</button></div><p role="status" class="look-status">Changes are staged until you save or apply.</p><div><button type="button" data-look-action="cancel">Cancel</button><button type="button" data-look-action="save">Save appearance</button><button type="button" class="primary" data-look-action="apply">Apply changes</button></div></footer>`;
    dialog.querySelector('.look-form-grid').scrollTop=scroll;
    preview();
  }
  function message(text,error=false){const node=dialog.querySelector('.look-status');node.textContent=text;node.dataset.error=String(error);}
  dialog.addEventListener('input',event=>{
    const el=event.target,key=el.dataset.look;if(!key)return;
    draft=normalizeAppearance({...draft,[key]:el.type==='checkbox'?el.checked:el.type==='range'?Number(el.value):el.value},role);preview();
  });
  dialog.addEventListener('change',event=>{
    const el=event.target;
    if(el.hasAttribute('data-look-family')){draft=normalizeAppearance({...appearanceDefaults(el.value==='ai'?'ai':'crew'),family:el.value,accent:draft.accent,frame:draft.frame},role);category=el.value==='ai'?'Energy':'Structure';view='front';rotation=0;render();}
    else if(el.dataset.look){draft=normalizeAppearance({...draft,[el.dataset.look]:el.type==='checkbox'?el.checked:el.type==='range'?Number(el.value):el.value},role);preview();}
  });
  dialog.addEventListener('click',async event=>{
    const button=event.target.closest('button');if(!button||busy)return;
    if(button.dataset.lookForm){draft={...draft,form:button.dataset.lookForm};view='front';rotation=0;render();dialog.querySelector(`[data-look-form="${draft.form}"]`)?.focus({preventScroll:true});return;}
    if(button.dataset.lookCategory){category=button.dataset.lookCategory;render();dialog.querySelector(`[data-look-category="${category}"]`).focus({preventScroll:true});return;}
    if(button.dataset.loadPreset){const preset=presets.find(p=>p.id===button.dataset.loadPreset);if(preset){selected=preset.id;draft=normalizeAppearance(preset.appearance,role);view='front';rotation=0;render();message('Loaded '+preset.name+' into the preview.');}return;}
    const action=button.dataset.lookAction;
    if(action==='cancel'){dialog.close();return;}
    if(action==='zoom-in'||action==='zoom-out'){zoom=Math.max(.6,Math.min(1.6,zoom+(action==='zoom-in'?.1:-.1)));preview();return;}
    if(action==='camera-reset'){zoom=1;view='front';rotation=0;preview();return;}
    if(action==='rotate-left'||action==='rotate-right'){
      if(draft.family==='body'||formFor(draft).humanoid){const views=['front','profile','back'];view=views[(views.indexOf(view)+(action==='rotate-right'?1:2))%3];}
      else rotation=(rotation+(action==='rotate-right'?15:-15)+360)%360;
      preview();return;
    }
    if(action==='randomize'){draft={...randomAppearance(role,draft.family),accent:draft.accent,frame:draft.frame};render();return;}
    if(action==='reset'){draft={...appearanceDefaults(draft.family==='ai'?'ai':'crew'),accent:draft.accent,frame:draft.frame};render();return;}
    if(action?.startsWith('preset-')){
      const name=dialog.querySelector('[data-preset-name]')?.value.trim();
      const entry=presets.find(p=>p.id===selected);
      if(['preset-save','preset-rename'].includes(action)&&!name){message('Enter a preset name.',true);return;}
      if(['preset-save','preset-duplicate'].includes(action)&&presets.length>=30){message('This character has 30 presets. Delete one before adding another.',true);return;}
      if(action==='preset-save'){selected=crypto.randomUUID();presets.push({id:selected,name,appearance:structuredClone(draft)});}
      else if(action==='preset-rename'&&entry)entry.name=name;
      else if(action==='preset-duplicate'&&entry){selected=crypto.randomUUID();presets.push({id:selected,name:(entry.name+' copy').slice(0,60),appearance:structuredClone(entry.appearance)});}
      else if(action==='preset-delete'){presets=presets.filter(p=>p.id!==selected);selected='';}
      render();message('Preset collection updated. Save or Apply to keep these changes.');return;
    }
    if(action==='save'||action==='apply'){
      busy=true;dialog.setAttribute('aria-busy','true');
      try{await onApply(normalizeAppearance(draft,role),normalizePresets(presets,role));if(action==='apply')dialog.close();else message(draftOnly?'Appearance saved to the creator draft. Confirm character creation to keep it.':'Appearance and presets saved.');}
      catch(error){message(error.message||'Appearance could not be saved. Your draft is still available.',true);}
      finally{busy=false;dialog.removeAttribute('aria-busy');}
    }
  });
  dialog.addEventListener('cancel',event=>{if(busy)event.preventDefault();});
  dialog.addEventListener('close',()=>{dialog.remove();const target=returnFocus?.isConnected?returnFocus:document.querySelector('#sheet-content .sheet-jumps [data-appearance-open]');target?.focus({preventScroll:true});},{once:true});
  document.body.append(dialog);render();dialog.showModal();dialog.querySelector('[data-look-family]').focus({preventScroll:true});
  return dialog;
}
