import { normalizeBuffer } from './temporary-health.js';
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function sheetOverview(c,max,isOverseer){
  const ai=c.role==='ai',key=ai?'integrity':'vitality',health=c.resources[key],buffer=normalizeBuffer(c.temporaryHP);
  const title=isOverseer?'Command station':ai?'Core status':'Field status';
  const note=isOverseer?'Coordinate feeds, stations and your team. Your underlying '+(ai?'AI core':'Operator body')+' still determines your resources.':ai?'Monitor your core, maintain connections and prepare programs.':'Check your condition, ready your equipment and prepare your next action.';
  return '<section class="sheet-cockpit" aria-label="'+title+'"><div class="cockpit-heading"><div><small>LIVE DOSSIER</small><h3>'+title+'</h3><p>'+note+'</p></div><span class="readiness-badge">'+(health>0?'READY':'RECOVERY REQUIRED')+'</span></div>'+ 
    '<div class="cockpit-metrics"><div><span>'+(ai?'Integrity':'Vitality / HP')+'</span><strong>'+health+' <small>/ '+max[key]+'</small></strong><meter min="0" max="'+max[key]+'" value="'+health+'" aria-label="Current '+key+'"></meter></div>'+ 
    '<div class="buffer-metric"><span>Temporary HP</span><strong>'+buffer.value+'</strong><small>'+(buffer.value?'−'+buffer.decay+' at the end of each own turn':'Damage buffer · separate from healing')+'</small></div>'+ 
    '<div><span>'+(ai?'Bandwidth':'Focus')+'</span><strong>'+c.resources[ai?'bandwidth':'focus']+' <small>/ '+max[ai?'bandwidth':'focus']+'</small></strong><small>'+(ai?'Program resource':'Ability resource')+'</small></div></div>'+ 
    '<div class="cockpit-actions"><button type="button" data-sheet-jump="'+(isOverseer?'Actions':ai?'Actions':'Inventory')+'">'+(isOverseer?'Station actions':ai?'Prepare programs':'Use field supplies')+'</button><button type="button" data-sheet-jump="Skills">Choose a skill</button><button type="button" data-sheet-jump="Resources">Adjust resources</button></div>'+ 
    '<details class="damage-console"><summary>Damage & temporary protection</summary><p>Enter damage after Armor and reductions. Temporary HP absorbs it first; only the remainder reduces '+(ai?'Integrity':'Vitality')+'. Direct edits to the resource tracks set the value instead.</p>'+ 
    '<div><label>Incoming damage<input data-incoming-damage type="number" min="1" max="9999" step="1" value="1"></label><button type="button" data-ag="apply-damage">Apply damage</button></div>'+ 
    (buffer.value?'<p>'+esc(buffer.source)+' · '+buffer.value+' remaining · loses '+buffer.decay+' each own turn. In combat use Next turn in the mission console. Outside combat use Advance own turn.</p><button type="button" data-ag="buffer-tick">Advance own turn</button><button type="button" data-ag="buffer-clear">Clear temporary HP</button>':'<p>Portable Aegis-30 and Bastion-100 cells grant temporary protection. Buffers do not stack or heal; they expire when the encounter ends.</p>')+'</details></section>';
}
export function cardRibbon(entry,index){
  const s=entry.source?.system;
  const category=entry.category==='equipment'?s?.department:entry.category==='ability'?'Operator ability':entry.category==='program'?'AI program':entry.category?.includes('skills')?'Skill reference':entry.category==='ship-module'?'Ship component':'Encounter file';
  const facts=s?.temporaryAmount?[['TEMP HP','+'+s.temporaryAmount],['DECAY','−'+s.decayPerTurn+'/turn']]:s?.recoveryAmount?[['RECOVERY','+'+s.recoveryAmount+(s.recoveryTrack==='integrity'?' Integrity':' HP')],['FORMAT','Portable']]:s&&['ability','program'].includes(entry.category)?[['LEVEL',s.level],['COST',(s.cost||0)+(entry.category==='program'?' BW':' Focus')]]:[];
  return '<div class="codex-ribbon"><span>'+esc(category||'Reference')+'</span><small>FILE '+String(index+1).padStart(3,'0')+'</small></div>'+ 
    (facts.length?'<div class="codex-quickstats">'+facts.map(([k,v])=>'<div><small>'+esc(k)+'</small><strong>'+esc(v)+'</strong></div>').join('')+'</div>':'');
}
export function syncSheetOverview(root,c,max){
  const metrics=root?.querySelector('.cockpit-metrics');if(!metrics)return;
  const key=c.role==='ai'?'integrity':'vitality',energy=c.role==='ai'?'bandwidth':'focus';
  for(const [index,value,maximum]of [[0,c.resources[key],max[key]],[2,c.resources[energy],max[energy]]]){
    const strong=metrics.children[index].querySelector('strong');
    strong.firstChild.textContent=value+' ';strong.querySelector('small').textContent='/ '+maximum;
  }
  const meter=metrics.querySelector('meter');meter.max=max[key];meter.value=c.resources[key];
  metrics.children[1].querySelector('strong').textContent=normalizeBuffer(c.temporaryHP).value;
  const badge=root.querySelector('.readiness-badge');badge.textContent=c.resources[key]>0?'READY':'RECOVERY REQUIRED';
  badge.dataset.ready=String(c.resources[key]>0);
}
