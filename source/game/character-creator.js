import { html, radar, resourceBar, bodyMap } from './command-dashboard.js';
import { openAppearanceEditor } from './appearance-editor.js';
import { formFor } from './appearance-data.js';
import { openArchivePicker } from './archive-ui.js';

/** Staged creation: all changes stay in memory until the explicit final review. */
export function openCharacterCreator(api) {
  const { model, game, normalize, normalizeWeapon, market, damageFormula, illustration, onCreate } = api;
  const steps = ['Identity','Attributes','Training','Loadout','Review'];
  const dialog = document.createElement('dialog');
  dialog.id='character-creator';dialog.className='command-creator';dialog.setAttribute('aria-labelledby','creator-title');
  let step=0, role=api.role, selectedEquipment=[], selectedPowers=[];
  const firstClass=()=>model.classes.find(k=>k.role===role&&!k.legacy);
  let draft={role,name:api.overseer?'New Overseer':role==='ai'?'New AI':'New Operator',classId:firstClass().id,path:firstClass().paths[0],scores:{...game.scores[role]},skills:{},embodiment:role==='ai'?'AI':'Person',duty:api.overseer?'overseer':'field'};
  const klass=()=>model.classes.find(k=>k.id===draft.classId);
  const powers=()=>model.catalog.filter(p=>p.type===(role==='ai'?'program':'ability')&&p.system.level===1&&(!p.system.classId||p.system.classId===draft.classId));
  function defaults(){draft.skills=Object.fromEntries(klass().trained.slice(0,3).map(s=>[s,15]));selectedPowers=powers().slice(0,2).map(p=>p.name);}
  defaults();
  const stock=model.catalog.filter(p=>['weapon','armor','gear'].includes(p.type)&&!p.system.tags?.startsWith('Ship module,')&&p.system.stockGrade!=='Archeo-tech');
  const option=(v,label,selected)=>`<option value="${html(v)}" ${v===selected?'selected':''}>${html(label)}</option>`;
  function candidate(){
    const supplies=selectedEquipment.map(({name,quality})=>({name,quality,qty:1,unit:0}));
    const weapons=selectedEquipment.filter(r=>stock.find(p=>p.name===r.name)?.type==='weapon').map(r=>{
      const item=stock.find(p=>p.name===r.name),s=market.stats(item,r.quality);
      return normalizeWeapon({...item.system,...s,name:item.name,quality:r.quality,damageDice:damageFormula(s.base)},role);
    });
    const armor=selectedEquipment.find(r=>stock.find(p=>p.name===r.name)?.type==='armor');
    return normalize({...draft,role,rank:1,powers:powers().filter(p=>selectedPowers.includes(p.name)),supplies,weapons,
      wornRating:armor&&role==='crew'?market.stats(stock.find(p=>p.name===armor.name),armor.quality).rating:null,
      loadout:armor&&role==='crew'?{armor}:undefined});
  }
  function problems(){
    const errors=[];
    if(!draft.name.trim())errors.push('Enter a character name.');
    if(!klass()||!klass().paths.includes(draft.path))errors.push('Choose a valid class and specialization.');
    if(Object.values(draft.scores).sort((a,b)=>a-b).join(',')!==Object.values(game.scores[role]).sort((a,b)=>a-b).join(','))errors.push('Distribute the starting attribute values once each: '+Object.values(game.scores[role]).join(', ')+'.');
    const count=Object.values(draft.skills).filter(v=>v>0).length;
    if(count<3||count>game.slotsFor(1)[0].max)errors.push('Choose 3 to '+game.slotsFor(1)[0].max+' trained skills.');
    if(selectedPowers.length!==2)errors.push('Choose two level 1 '+(role==='ai'?'programs':'abilities')+'.');
    if(selectedEquipment.filter(r=>stock.find(p=>p.name===r.name)?.type==='weapon').length>2)errors.push('Choose at most two readied weapons.');
    if(selectedEquipment.filter(r=>stock.find(p=>p.name===r.name)?.type==='armor').length>1)errors.push('Choose one armor suit.');
    return errors;
  }
  function preview(){
    const c=candidate(),limits=game.limits(c,klass());
    dialog.querySelector('.creator-preview').innerHTML=`<div class="cmd-topline"><span>LIVE ${api.overseer?'COMMAND':role==='ai'?'CORE':'OPERATOR'} PREVIEW</span></div><h3>${html(draft.name||'Unnamed character')}</h3><p>${html(klass().name)} · ${html(draft.path)}</p><div class="creator-entity" data-entity="${role==='ai'?'ai':'operator'}">${bodyMap(c,role==='ai'?'ai':'operator')}</div>${radar(c.scores)}${resourceBar(role==='ai'?'Integrity':'Vitality',c.resources[role==='ai'?'integrity':'vitality'],limits[role==='ai'?'integrity':'vitality'])}${resourceBar(role==='ai'?'Bandwidth':'Focus',c.resources[role==='ai'?'bandwidth':'focus'],limits[role==='ai'?'bandwidth':'focus'])}<div class="creator-load-preview">${selectedEquipment.map(r=>`<span data-rarity="${html(r.quality)}">${html(r.name)}<small>${html(market.detail(stock.find(p=>p.name===r.name),r.quality))}</small></span>`).join('')||'<p>No starting equipment selected.</p>'}</div><p class="cmd-muted">${selectedPowers.length} learned ${role==='ai'?'programs':'abilities'} · ${Object.values(draft.skills).filter(v=>v>0).length} trained skills</p>`;
  }
  function body(){
    if(step===0)return `<label>Character name<input name="creatorName" maxlength="90" required value="${html(draft.name)}"></label>${api.overseer?`<label>Underlying sheet<select name="creatorRole">${option('crew','Operator · Vitality and Focus',role)}${option('ai','AI · Integrity and Bandwidth',role)}</select></label>`:''}${api.overseer?`<button type="button" class="creator-appearance-button" data-creator-appearance>Customize appearance</button><label>Body or form<input name="creatorForm" maxlength="70" value="${html(draft.embodiment)}"></label>`:''}<label>Class<select name="creatorClass">${model.classes.filter(k=>k.role===role&&!k.legacy).map(k=>option(k.id,k.name,draft.classId)).join('')}</select></label><label>Specialization<select name="creatorPath">${klass().paths.map(p=>option(p,p,draft.path)).join('')}</select></label>${role==='ai'?`<label>Host or assigned Operator<input name="creatorHost" maxlength="180" value="${html(draft.host||'')}" placeholder="Optional host name or roster ID"></label>`:'<p class="cmd-muted">Starting gear is issued equipment. It does not spend credits or count as a shop purchase.</p>'}`;
    if(step===1)return `<h3>Distribute your starting values</h3><p>Use each starting value once: ${Object.values(game.scores[role]).join(', ')}. The preview calculates class resources as you edit.</p><div class="creator-attributes">${Object.entries(draft.scores).map(([key,value])=>`<label title="${html(game.attributes[key])}">${html(key)}<input type="number" min="0" max="100" step="1" data-creator-score="${key}" value="${value}"><small>${html(game.attributes[key])}</small></label>`).join('')}</div><button type="button" data-creator-reset>Reset distribution</button>`;
    if(step===2)return `<h3>Skills & ${role==='ai'?'programs':'abilities'}</h3><p>Choose 3–${game.slotsFor(1)[0].max} trained skills and two level 1 ${role==='ai'?'programs':'abilities'}.</p><h4>Skill training</h4><div class="creator-choices">${model.skills[role].map(s=>`<label class="creator-choice"><input type="checkbox" data-creator-skill="${html(s.name)}" ${draft.skills[s.name]?'checked':''}><span><strong>${html(s.name)}</strong><small>${html(s.attribute)} · ${klass().trained.includes(s.name)?'Class skill':'Additional skill'}</small></span></label>`).join('')}</div><h4>${role==='ai'?'Program slots':'Ability slots'}</h4><div class="creator-choices">${powers().map(p=>`<label class="creator-choice" title="${html(p.system.description)}"><input type="checkbox" data-creator-power="${html(p.name)}" ${selectedPowers.includes(p.name)?'checked':''}><span><strong>${html(p.name)}</strong><small>${p.system.cost} ${role==='ai'?'BW':'Focus'} · ${html(p.system.timing)}</small><small>${html(p.system.description)}</small></span></label>`).join('')}</div>`;
    if(step===3)return `<h3>Starting loadout</h3><button type="button" data-creator-archive>Browse starting equipment archive</button><p>Choose issued gear, then inspect its statistics. Augmentations retain their listed requirements and use rules.</p><label>Find equipment<input type="search" name="creatorFind" placeholder="Name or department"></label><label>Equipment<select name="creatorItem">${stock.map(p=>option(p.name,p.name+' · '+p.system.department,'')).join('')}</select></label><label>Grade<select name="creatorGrade">${market.allowed(stock[0]).map(q=>option(q,q,'Regular')).join('')}</select></label><div class="creator-comparison"></div><button type="button" data-creator-add>Add to loadout</button><div class="creator-equipment">${selectedEquipment.map((r,i)=>`<div data-rarity="${html(r.quality)}"><strong>${html(r.name)}</strong><small>${html(r.quality)}</small><button type="button" data-creator-remove="${i}" aria-label="Remove ${html(r.name)}">Remove</button></div>`).join('')||'<p>No starting equipment selected.</p>'}</div>`;
    const c=candidate(),issues=problems();
    return `<h3>Review ${html(draft.name)}</h3><p>${html(klass().name)} / ${html(draft.path)} · ${api.overseer?'Overseer duty':role==='ai'?'AI core':'Operator'} · Level 1</p><dl class="cmd-facts">${Object.entries(c.scores).map(([k,v])=>`<dt>${html(k)}</dt><dd>${v}</dd>`).join('')}</dl>${api.overseer?`<h4>Appearance</h4><p>${html(formFor(c.appearance).name)}</p>`:''}<h4>Training</h4><p>${html(Object.entries(draft.skills).filter(([,v])=>v>0).map(([k])=>k).join(', '))}</p><h4>${role==='ai'?'Programs':'Abilities'}</h4><p>${html(selectedPowers.join(', '))}</p><h4>Issued loadout</h4><p>${html(selectedEquipment.map(r=>r.name+' ('+r.quality+')').join(', ')||'No equipment')}</p><div class="creator-validation" role="status">${issues.length?'<ul>'+issues.map(e=>'<li>'+html(e)+'</li>').join(''):'All required selections are valid. Ready to create.'}</div><button type="button" class="primary" data-creator-commit ${issues.length?'disabled':''}>Create ${api.overseer?'Overseer':role==='ai'?'AI':'Operator'}</button>`;
  }
  function comparison(){
    const box=dialog.querySelector('.creator-comparison');if(!box)return;
    const item=stock.find(p=>p.name===dialog.querySelector('[name=creatorItem]').value);if(!item){box.textContent='No matching equipment.';return;}
    const grade=dialog.querySelector('[name=creatorGrade]').value;
    const armor=selectedEquipment.find(r=>stock.find(p=>p.name===r.name)?.type==='armor');
    const current=armor?market.stats(stock.find(p=>p.name===armor.name),armor.quality).rating:klass().armor||0;
    box.innerHTML=`<div class="stock-heading">${illustration?.(item.system.department,item.type)||''}<strong>${html(item.name)}</strong></div><p>${html(item.system.description)}</p><p>${html(market.detail(item,grade))}</p><small>Requires ${html(item.system.requirement||'standard access')}</small>${item.type==='armor'?`<p>Armor comparison: ${current} → ${market.stats(item,grade).rating}</p>`:''}`;
  }
  function draw(){
    dialog.innerHTML=`<header class="creator-header"><div><p class="eyebrow">ASTARI / PERSONNEL FABRICATION</p><h2 id="creator-title">Create ${api.overseer?'Overseer':role==='ai'?'AI core':'Operator'}</h2></div><button type="button" data-creator-cancel aria-label="Cancel character creation">Close ×</button></header><nav class="creator-steps" aria-label="Creation steps">${steps.map((s,i)=>`<button type="button" data-creator-step="${i}" aria-current="${step===i?'step':'false'}">${i+1}. ${s}</button>`).join('')}</nav><div class="creator-layout"><aside class="creator-preview" aria-label="Live character preview"></aside><section class="creator-fields" aria-label="${steps[step]}">${body()}</section></div><footer><span role="status" class="creator-error"></span><button type="button" data-creator-back ${step===0?'disabled':''}>Previous</button>${step<4?'<button type="button" class="primary" data-creator-next>Continue →</button>':''}</footer>`;
    preview();comparison();
  }
  dialog.addEventListener('input',event=>{
    const el=event.target;
    if(el.name==='creatorName')draft.name=el.value;
    else if(el.name==='creatorForm')draft.embodiment=el.value;
    else if(el.name==='creatorHost')draft.host=el.value;
    else if(el.dataset.creatorScore)draft.scores[el.dataset.creatorScore]=Number(el.value);
    else if(el.name==='creatorFind'){
      const q=el.value.toLowerCase(),select=dialog.querySelector('[name=creatorItem]');
      select.innerHTML=stock.filter(p=>(p.name+' '+p.system.department).toLowerCase().includes(q)).map(p=>option(p.name,p.name,'')).join('');
      const item=stock.find(p=>p.name===select.value);dialog.querySelector('[name=creatorGrade]').innerHTML=item?market.allowed(item).map(q=>option(q,q,'Regular')).join(''):'';comparison();return;
    }else return;
    preview();
  });
  dialog.addEventListener('change',event=>{
    const el=event.target;
    if(el.name==='creatorRole'){
      role=el.value;draft={...draft,role,classId:firstClass().id,path:firstClass().paths[0],scores:{...game.scores[role]},embodiment:role==='ai'?'AI':'Person'};selectedEquipment=[];defaults();draw();
    }else if(el.name==='creatorClass'){draft.classId=el.value;draft.path=klass().paths[0];defaults();draw();}
    else if(el.name==='creatorPath'){draft.path=el.value;preview();}
    else if(el.dataset.creatorSkill){draft.skills[el.dataset.creatorSkill]=el.checked?15:0;preview();}
    else if(el.dataset.creatorPower){selectedPowers=selectedPowers.filter(p=>p!==el.dataset.creatorPower);if(el.checked)selectedPowers.push(el.dataset.creatorPower);preview();}
    else if(el.name==='creatorItem'){const item=stock.find(p=>p.name===el.value);dialog.querySelector('[name=creatorGrade]').innerHTML=market.allowed(item).map(q=>option(q,q,'Regular')).join('');comparison();}
    else if(el.name==='creatorGrade')comparison();
  });
  dialog.addEventListener('click',event=>{
    const b=event.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-creator-archive')){openArchivePicker({model,character:candidate(),market:{...market,damageFormula},onChoose:(item,quality)=>{if(!selectedEquipment.some(r=>r.name===item.name))selectedEquipment.push({name:item.name,quality});draw();}});return;}
    if(b.hasAttribute('data-creator-appearance')){if(!api.overseer)return;openAppearanceEditor({character:candidate(),returnFocus:b,draftOnly:true,onApply:(appearance,appearancePresets)=>{draft={...draft,appearance,appearancePresets};preview();}});return;}
    if(b.hasAttribute('data-creator-cancel')){dialog.close();return;}
    if(b.dataset.creatorStep!=null)step=Number(b.dataset.creatorStep);
    else if(b.hasAttribute('data-creator-next'))step=Math.min(4,step+1);
    else if(b.hasAttribute('data-creator-back'))step=Math.max(0,step-1);
    else if(b.hasAttribute('data-creator-reset'))draft.scores={...game.scores[role]};
    else if(b.hasAttribute('data-creator-add')){
      const select=dialog.querySelector('[name=creatorItem]'),item=stock.find(p=>p.name===select.value);
      if(!item)return;
      const quality=dialog.querySelector('[name=creatorGrade]').value;
      if(!selectedEquipment.some(r=>r.name===item.name))selectedEquipment.push({name:item.name,quality});
    }else if(b.dataset.creatorRemove!=null)selectedEquipment.splice(Number(b.dataset.creatorRemove),1);
    else if(b.hasAttribute('data-creator-commit')){
      const issues=problems();if(issues.length){dialog.querySelector('.creator-error').textContent=issues.join(' ');return;}
      onCreate(candidate());dialog.close();return;
    }else return;
    draw();dialog.querySelector('.creator-fields h3, .creator-fields input')?.focus({preventScroll:true});
  });
  dialog.addEventListener('close',()=>{dialog.remove();api.returnFocus?.focus();},{once:true});
  document.body.append(dialog);draw();dialog.showModal();dialog.querySelector('[name=creatorName]').focus();
}

export function openShipCreator(render, initial, validate) {
  return new Promise(resolve=>{
    const dialog=document.createElement('dialog');dialog.className='command-creator ship-creator';dialog.id='ship-creator';dialog.setAttribute('aria-labelledby','ship-creator-title');
    dialog.innerHTML='<header class="creator-header"><div><p class="eyebrow">ASTARI / VESSEL FABRICATION</p><h2 id="ship-creator-title">Create ship</h2></div><button type="button" data-cancel-ship>Cancel</button></header><p>Build your hull and fittings in the live designer. The design is saved only after final review.</p><div class="ship-creator-mount"></div><section class="ship-creator-review" hidden></section><p class="creator-error" role="status"></p><footer><button type="button" data-review-ship>Review design →</button><button type="button" class="primary" data-create-ship hidden>Create ship</button></footer>';
    let draft=structuredClone(initial),result=null,revision=0;
    render(dialog.querySelector('.ship-creator-mount'),{get:()=>draft,editable:true,save:async next=>{draft=next;revision++;dialog.querySelector('[data-create-ship]').hidden=true;dialog.querySelector('.ship-creator-review').hidden=true;}});
    dialog.querySelector('[data-cancel-ship]').onclick=()=>dialog.close();
    dialog.querySelector('[data-review-ship]').onclick=()=>{
      try{draft=validate(draft);if(!draft.name.trim()||draft.name==='Unnamed ship')throw Error('Enter a registered ship name before creating the design.');
        const box=dialog.querySelector('.ship-creator-review');box.hidden=false;box.innerHTML=`<h3>Review ${html(draft.name)}</h3><p>${html(draft.system.design.hull)} · ${draft.system.design.fittings.length} installed modules · Hull ${draft.system.design.integrity}</p><ul>${draft.system.design.fittings.map(f=>`<li>${html(f.section)}: ${html(f.module)} · ${html(f.quality)}</li>`).join('')}</ul>`;
        const commit=dialog.querySelector('[data-create-ship]');commit.hidden=false;commit.dataset.revision=String(revision);dialog.querySelector('.creator-error').textContent='Review complete. Create ship to save this design.';commit.focus();
      }catch(error){dialog.querySelector('.creator-error').textContent=error.message;}
    };
    dialog.querySelector('[data-create-ship]').onclick=event=>{if(Number(event.target.dataset.revision)!==revision)return;result=validate(draft);dialog.close();};
    dialog.addEventListener('close',()=>{dialog.remove();resolve(result);},{once:true});
    document.body.append(dialog);dialog.showModal();
  });
}
