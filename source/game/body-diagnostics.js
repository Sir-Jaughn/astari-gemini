/** Read-only projections of existing sheet data. No inferred injury sites or new game rules. */
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const bodyRegions=['Head','Torso','Left arm','Right arm','Left leg','Right leg','Spine','Augmentation slots'];
export const coreRegions=['Cognitive core','Containment','Program slots','Operator link'];
export function diagnosticSnapshot(c){
  return {name:c.name||'Unregistered entity',role:c.role||'crew',resources:c.resources||{},scores:c.diagnosticScores||c.scores||{},effective:Boolean(c.diagnosticScores),effectiveArmor:c.diagnosticArmor,limits:c.diagnosticLimits||{},armor:c.loadout?.armor||null,wornRating:c.wornRating??0,
    supplies:(c.supplies||[]).map(r=>({name:r.name,quality:r.quality,qty:r.qty??1,department:r.department})),weapons:(c.weapons||[]).map(w=>({name:w.name,quality:w.quality,damageDice:w.damageDice,damageType:w.damageType,range:w.range})),augmentationSites:c.augmentationSites||{},powers:(c.powers||[]).map(p=>({name:p.name,cost:p.system?.cost,timing:p.system?.timing})),host:c.host||'',mode:c.mode||'',backup:c.backup||'',notes:c.notes||'',activeStim:c.activeStim||'',activeStimRounds:c.activeStimRounds||0,temporaryHP:c.temporaryHP||null};
}
export function regionReport(c,region){
  const ai=c.role==='ai',pool=ai?'integrity':'vitality';
  const mapped=Object.entries(c.augmentationSites||{}).filter(([name,site])=>(c.supplies||[]).some(r=>r.name===name&&r.qty>0)&&(region==='Augmentation slots'||site===region||site==='Arms'&&region.endsWith('arm')||site==='Legs'&&region.endsWith('leg')));
  const owned=mapped.map(([name,site])=>{const r=c.supplies.find(r=>r.name===name);return name+' / '+site+' / '+r.quality;});
  if(region==='Augmentation slots')for(const r of c.supplies||[])if(/Cybernetics|Implants/.test(r.department||'')&&!mapped.some(([name])=>name===r.name))owned.push(r.name+' / Unassigned / '+r.quality);
  const equipment=[];
  if(c.armor)equipment.push(c.armor.name+' / '+c.armor.quality+' / worn Armor '+c.wornRating+' (sheet-wide; regional coverage is not recorded)');
  if(region.endsWith('arm')||region==='Torso')for(const w of c.weapons||[])equipment.push(w.name+' / '+[w.quality,w.damageDice,w.damageType,w.range].filter(Boolean).join(' / ')+' (readied; handedness is not recorded)');
  const stats=Object.entries(c.scores||{}).filter(([k])=>region==='Head'?/Mind|Presence|Compute|Interface/.test(k):region.endsWith('arm')||region.endsWith('leg')?/Body|Reflex|Control/.test(k):true);
  const resources=Object.entries(c.resources||{}).filter(([k])=>[pool,ai?'bandwidth':'focus','armor','wounds','trace'].includes(k)).map(([k,v])=>[({vitality:'Vitality',integrity:'Integrity',focus:'Focus',bandwidth:'Bandwidth',armor:'Base Armor',wounds:'Wounds',trace:'Trace'})[k],v+(k!=='armor'&&c.limits?.[k]!=null?' / '+c.limits[k]:'')]);
  if(Number.isFinite(c.effectiveArmor))resources.push(['Effective Armor',String(c.effectiveArmor)]);
  const effects=[c.resources?.wounds>0?c.resources.wounds+' Wounds (global; no injury location recorded)':null,c.resources?.trace>0?c.resources.trace+' Trace':null,c.activeStim?c.activeStim+' / '+c.activeStimRounds+' turns':null,c.temporaryHP?.value>0?c.temporaryHP.value+' temporary HP / decay '+c.temporaryHP.decay+' per own turn':null].filter(Boolean);
  const state=c.resources?.[pool]===0?'offline':owned.length?'augmented':c.resources?.wounds>0||c.resources?.trace>0?'alert':c.armor?'protected':'nominal';
  const programs=['Program slots','Cognitive core','Augmentation slots'].includes(region)?(c.powers||[]).map(p=>p.name+(p.cost!=null?' / '+p.cost+' '+(ai?'Bandwidth':'Focus'):'')+(p.timing?' / '+p.timing:'')):[];
  return {region,state,equipment,augmentations:owned,stats,resources,effects,programs,notes:c.notes||'',connection:region==='Operator link'?[c.mode,c.host?'Assigned host: '+c.host:'No assigned host recorded',c.backup?'Backup: '+c.backup:''].filter(Boolean):[],effective:c.effective};
}
export function installDiagnosticInteractions(root=document){
  if(root._astariDiagnostics)return;root._astariDiagnostics=true;
  function inspect(target){
    const svg=target.closest('svg[data-diagnostic]');if(!svg)return;
    let c;try{c=JSON.parse(svg.dataset.diagnostic);}catch{return;}
    const report=regionReport(c,target.dataset.bodyRegion),d=document.createElement('dialog');d.className='body-diagnostic-dialog';d.setAttribute('aria-label',report.region+' diagnostics');
    const list=(title,rows,empty)=>'<section><h3>'+E(title)+'</h3>'+(rows.length?'<ul>'+rows.map(v=>'<li>'+E(v)+'</li>').join('')+'</ul>':'<p>'+E(empty)+'</p>')+'</section>';
    d.innerHTML='<header><div><small>ASTARI / REGIONAL DIAGNOSTICS</small><h2>'+E(report.region)+'</h2><p>'+E(c.name)+' / '+E(report.state)+'</p></div><button type="button" data-diagnostic-close>Close</button></header><div class="diagnostic-report">'+list('Equipment & protection',report.equipment,'No equipped regional items are recorded. Armor and readied weapons use their existing sheet rules.')+list('Mapped augmentations',report.augmentations,'No owned augmentation is mapped to this region.')+list('Injuries & active conditions',report.effects,'No tracked Wounds, Trace or temporary effects. The sheet does not record localized injury conditions.')+list(report.effective?'Effective attributes':'Base attributes',report.stats.map(([k,v])=>k+': '+v),'No attributes recorded.')+list('Sheet resources',report.resources.map(([k,v])=>k+': '+v),'No resources recorded.')+(report.programs.length?list('Installed programs & abilities',report.programs,''):report.connection.length?list('Connection record',report.connection,''):'')+'</div>'+(report.notes?'<details><summary>Recorded notes (location not structured)</summary><p class="diagnostic-notes">'+E(report.notes)+'</p></details>':'')+'<p class="diagnostic-note">Read-only diagnostic view. A cosmetic form, marker or mapping does not install equipment or alter its mechanical effects.</p>';
    d.querySelector('[data-diagnostic-close]').onclick=()=>d.close();d.onclose=()=>{d.remove();if(target.isConnected)target.focus({preventScroll:true});};document.body.append(d);d.showModal();
  }
  root.addEventListener('click',e=>{const target=e.target.closest?.('[data-body-region]');if(target)inspect(target);});
  root.addEventListener('keydown',e=>{if(!['Enter',' '].includes(e.key))return;const target=e.target.closest?.('[data-body-region]');if(target){e.preventDefault();inspect(target);}});
}
