/** Archive projection: original catalogue objects and mechanics are never rewritten. */
export const escapeHTML=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const plain=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export const grades=['Crude','Regular','Rare','Industrial','Military','Archeo-tech'];
export const groups=[
  {id:'weapons',name:'Weapons',icon:'ranged',description:'Personal armaments, damage and firing requirements.',children:[['weapon','All weapons'],['melee','Melee weapons'],['ranged','Ranged weapons'],['energy','Energy weapons'],['ballistic','Ballistic weapons'],['heavy-weapons','Heavy weapons']]},
  {id:'defense',name:'Armor & defense',icon:'suit',description:'Body protection, shield coverage and defensive systems.',children:[['armor','Armor'],['light-armor','Light armor'],['medium-armor','Medium armor'],['heavy-armor','Heavy armor'],['Shields','Personal shields']]},
  {id:'augments',name:'Cybernetics & augmentations',icon:'implant',description:'Body interfaces, mechanical enhancements and implants.',children:[['Cybernetics','Cybernetics'],['implants','Implants'],['optical','Optical systems'],['neural','Neural interfaces'],['limb-augments','Limb augmentations']]},
  {id:'software',name:'Software & AI technology',icon:'chip',description:'Programs, security tools and digital upgrades.',children:[['program','AI programs'],['ai-upgrades','Software upgrades'],['security-programs','Security programs'],['hacking-programs','Hacking programs']]},
  {id:'medical',name:'Medical & consumables',icon:'medical',description:'Treatment, recovery, stims and temporary protection.',children:[['Medical','Medical equipment'],['healing','Healing & repair supplies'],['Stims','Stims'],['buffers','Temporary protection'],['restoration','Resource restoration']]},
  {id:'utilities',name:'Tools & field utilities',icon:'scanner',description:'Engineering, communications and deployment tools.',children:[['Field utilities','Field utilities'],['tools','Tools'],['communications','Communications'],['scanners','Surveillance & sensors'],['gear','All other gear']]},
  {id:'disciplines',name:'Skills & abilities',icon:'ability',description:'Character capabilities, training and command actions.',children:[['operator-skills','Operator skills'],['ability','Operator abilities'],['ai-skills','AI skills'],['overseer-actions','Overseer actions']]},
  {id:'space-tech',name:'Ships & space technology',icon:'turret',description:'Hull classifications, ship components and operations.',children:[['ship-module','Ship modules'],['ship-weapons','Ship weapons'],['propulsion','Propulsion & power'],['navigation','Navigation systems'],['cargo-modules','Cargo & support']]},
  {id:'materials',name:'Resources & materials',icon:'case',description:'Components, data chips and recovered materials.',children:[['components','Components'],['data-chips','Data chips'],['living-metal','Living metal']]},
  {id:'entities',name:'Entities & intelligence',icon:'enemy',description:'Encounter records, creatures and known adversaries.',children:[['enemy','All enemies'],['creature','Creatures'],['mechanical-entities','Mechanical entities']]},
  {id:'galactic',name:'Galactic archive',icon:'book',description:'Setting references and the existing Galaxy Atlas.',children:[['setting-guides','Setting & location references']]},
  {id:'gameplay',name:'Gameplay database',icon:'skills',description:'Core checks, combat, progression and creation guides.',children:[['rules','All rulebook references']]},
];
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);};
export const entryId=e=>'ag-'+hash(JSON.stringify([e.category,e.name,e.source?.type,e.source?.system?.classId,e.source?.system?.department,e.role]));
export const groupName=id=>groups.find(g=>g.id===id)?.name||groups.flatMap(g=>g.children).find(([key])=>key===id)?.[1]||'Campaign archive';
export function onShelf(e,key){
  if(key&&(e.groupId===key||e.customCategory===key||e.ancestorGroups?.includes(key)))return true;
  const s=e.source?.system||{},d=s.department||'',type=e.source?.type||e.category,tags=plain(s.tags),text=plain(e.name+' '+e.description+' '+s.requirement);
  const group=groups.find(g=>g.id===key);if(group)return group.children.some(([id])=>onShelf(e,id));
  if(!key)return true;if(e.groupId===key||e.customCategory===key)return true;
  if(key==='equipment')return ['equipment','ship-module'].includes(e.category);
  if(['weapon','armor','gear'].includes(key))return e.category==='equipment'&&type===key;
  if(['Shields','Cybernetics','Field utilities','Stims','Medical'].includes(key))return e.category==='equipment'&&d===key;
  if(key==='melee')return type==='weapon'&&s.range==='Engaged';
  if(key==='ranged')return type==='weapon'&&s.range!=='Engaged';
  if(key==='energy')return type==='weapon'&&(/energy/.test(tags)||['Burning','Lightning','Plasma','Ion','Neural','Digital','Force','Gravitic'].includes(s.damageType));
  if(key==='ballistic')return type==='weapon'&&['Piercing','Blunt','Slashing'].includes(s.damageType)&&s.range!=='Engaged';
  if(key==='heavy-weapons')return type==='weapon'&&tags.includes('heavy');
  if(key.endsWith('-armor'))return type==='armor'&&(key==='light-armor'?s.rating<=1:key==='medium-armor'?s.rating===2:s.rating>=3);
  if(key==='implants')return d==='Implants';
  if(['neural','optical','limb-augments'].includes(key))return ['Cybernetics','Implants'].includes(d)&&(key==='neural'?/neural|mind|memory|brain/.test(text):key==='optical'?/eye|optic|vision/.test(text):/arm|leg|hand|limb|foot/.test(text));
  if(key==='ai-upgrades')return /AI|software/.test(d)&&e.category==='equipment';
  if(key==='security-programs')return e.category==='program'&&/firewall|security|defense|protect/.test(text);
  if(key==='hacking-programs')return e.category==='program'&&/intrusion|hack|access/.test(text);
  if(key==='healing')return s.recoveryAmount>0;
  if(key==='buffers')return s.temporaryAmount>0;
  if(key==='restoration')return /restore.*focus|restores.*bandwidth|focus recovery/.test(text)&&e.category==='equipment';
  if(key==='tools')return d==='Tools';if(key==='communications')return d==='Communications';if(key==='scanners')return d==='Surveillance';
  if(key==='ship-weapons')return e.category==='ship-module'&&/weapon|gunnery|turret|battery/.test(plain(d+' '+e.name));
  if(key==='propulsion')return e.category==='ship-module'&&/engine|reactor|propulsion|hyperdrive|power/.test(text+' '+plain(d));
  if(key==='navigation')return e.category==='ship-module'&&/navigation|course|routing/.test(text+' '+plain(d));
  if(key==='cargo-modules')return e.category==='ship-module'&&/cargo|storage|medical|rescue|survival/.test(text+' '+plain(d));
  if(key==='components')return d==='Components';if(key==='data-chips')return d==='Data chips';if(key==='living-metal')return d==='Living metal';
  if(key==='creature')return e.category==='enemy'&&e.kind==='Creature';
  if(key==='mechanical-entities')return e.category==='enemy'&&['Mech','Hovercraft','Tank','Battleship','Transport ship'].includes(e.kind);
  if(key==='rules')return e.category==='rule';
  if(key==='setting-guides')return e.category==='rule'&&/atlas|setting|station|galaxy|mission/.test(text);
  return e.category===key;
}
export function buildEntries(records,extras=[]){
  const seen=new Map();return [...records,...extras].map((source,index)=>{
    const base=source.id||entryId(source),n=seen.get(base)||0;seen.set(base,n+1);
    const entry={...source,id:n?base+'-'+n:base,index,origin:source.origin||'catalogue'};
    entry.search=plain([entry.name,entry.description,entry.detail,entry.example,entry.category,entry.faction,entry.kind,entry.sourceSkill?.attribute,JSON.stringify(entry.source?.system||{}),entry.tags,entry.facts?.flat().join(' ')].join(' '));
    entry.groupId=source.groupId||groups.find(g=>onShelf(entry,g.id))?.id||'utilities';return entry;
  });
}
export function compatibility(e,c,{powerLimit=Infinity}={}){
  const s=e.source?.system||{},reasons=[];let context=false;
  if(!c)return {state:'context',reasons:['Choose a character to check personal requirements.'],owned:false};
  const ai=c.role==='ai';
  if(e.category==='program'&&!ai)reasons.push('Requires an AI sheet.');
  if(e.category==='ability'&&ai)reasons.push('Requires an Operator sheet.');
  if(e.category==='overseer-actions'&&c.duty!=='overseer'&&!c.fleet?.station)reasons.push('Requires Overseer duty.');
  if(s.level>c.rank)reasons.push('Requires level '+s.level+'.');
  if(s.classId&&s.classId!==c.classId)reasons.push('Requires the listed class: '+s.classId+'.');
  if(e.role&&e.role!==c.role)reasons.push('Uses the '+(e.role==='ai'?'AI':'Operator')+' skill system.');
  if(e.source?.type==='armor'&&ai)reasons.push('Body armor is equipped on an Operator sheet.');
  if(s.recoveryTrack==='integrity'&&!ai)reasons.push('Repairs AI Integrity; does not heal an Operator.');
  if(s.fieldSupply&&s.recoveryTrack==='vitality'&&ai&&!s.temporaryAmount)reasons.push('Body treatment requires an Operator sheet.');
  if(s.department==='Stims'&&ai)reasons.push('Body stims do not modify AI attributes.');
  const requirement=String(s.requirement||'');
  if(/\bOperator\b/i.test(requirement)&&ai&&!/Operator.*\bAI\b/i.test(requirement))reasons.push('Requires an Operator body or sheet; cosmetic forms do not change this.');
  if(/\bAI core\b|\bAI only\b/i.test(requirement)&&!ai)reasons.push('Requires an AI core.');
  const skillMatches=[...requirement.matchAll(/\b(Trained|Expert|Master)\s+([A-Z][A-Za-z]+(?:\s+[A-Z][a-z]+)?)/g)].map(([,tier,name])=>({name,tier,value:{Trained:15,Expert:25,Master:35}[tier]}));
  const missing=skillMatches.filter(r=>(c.skills?.[r.name]||0)<r.value);
  if(missing.length&&(!/\bor\b/i.test(requirement)||missing.length===skillMatches.length))reasons.push('Missing training: '+missing.map(r=>r.tier+' '+r.name).join(', ')+'.');
  const known=(c.powers||[]).some(p=>p.name===(e.source?.name||e.name)&&p.type===e.source?.type);
  if(e.category==='ability'&&!known&&(c.powers||[]).length>=powerLimit)reasons.push('All learned ability slots are full.');
  const hardFailures=reasons.length;
  if(e.category==='ship-module'){context=true;reasons.push('Install in a shipyard; hull blocks, power and bay capacity are checked there.');}
  if(requirement&&skillMatches.length===0&&!reasons.length){context=true;reasons.push('Check at the table: '+requirement);}
  const owned=known||(c.supplies||[]).some(r=>r.name===(e.source?.name||e.name))||(c.weapons||[]).some(w=>w.name===(e.source?.name||e.name));
  return {state:hardFailures?'blocked':context?'context':'eligible',reasons:reasons.length?reasons:['No unmet structured character requirements. Follow the listed effect and scene restrictions.'],owned,known};
}
export function statRows(e,market,grade){
  const s=e.source?.system||{},rows=[],add=(k,v)=>{if(v!==undefined&&v!==null&&v!=='')rows.push([k,v]);};
  const q=e.source&&['equipment','ship-module'].includes(e.category)?market.quality(e.source,grade||s.stockGrade||'Regular'):null;
  const stats=q?market.stats(e.source,q):{};
  if(q){add('Grade',q);add('Availability',q==='Archeo-tech'?'Recovered or awarded; not sold':'Catalogue stock');add('Price',market.price(e.source,q)+' Cr');}
  if(e.source?.type==='weapon'){add('Damage',s.damageDice&&stats.base===s.base?s.damageDice:stats.base!=null?market.damageFormula?.(stats.base):s.damageDice);add('Damage type',s.damageType);add('Pierce',stats.pierce);add('Range',stats.range||s.range);if(stats.mag>0)add('Magazine',stats.mag);if(s.reloads>0)add('Reloads',s.reloads);add('Attack skill',s.skill);add('Traits',s.tags);}
  if(e.source?.type==='armor'){add('Armor rating',stats.rating);add('Construction',s.construction);add('Equipment slots',stats.slots);}
  if(s.shieldMechanism){add('Coverage',s.shieldCoverage);add('Mechanism',s.shieldMechanism);add('Capacity',stats.capacity);}
  if(e.source&&['ability','program'].includes(e.category)){add('Level',s.level);add('Cost',s.cost+' '+(e.category==='program'?'Bandwidth':'Focus'));add('Timing',s.timing);add('Skill',s.skill);add('Range',s.range);add('Damage',s.damageDice);}
  if(e.category.endsWith('-skills')){add('Attribute',e.sourceSkill?.attribute);add('Example',e.example);}
  if(e.category==='ship-module'){add('Wear per damage step',stats.wear!=null?stats.wear+'%':null);add('Crew test bonus',stats.bonus!=null?'+'+stats.bonus:null);for(const k of ['slots','power','blocks'])add(k[0].toUpperCase()+k.slice(1),s[k]);if(s.power==null){const power=String(s.description).match(/\b(\d+) power\b/);if(power)add('Power',Number(power[1]));}}
  if(s.recoveryAmount){add('Recovery',s.recoveryAmount+' '+(s.recoveryTrack==='integrity'?'Integrity':'HP'));}if(s.recoveryText)add('Recovery details',s.recoveryText);
  if(s.temporaryAmount){add('Temporary HP',s.temporaryAmount);add('Decay per own turn',s.decayPerTurn);}
  if(s.fieldSupply)add('Uses','Single use');else if(stats.uses!=null)add('Uses per resupply',stats.uses);
  const duration=String(s.description||'').match(/Duration:\s*([^.]*)/i);if(duration)add('Duration',duration[1]);
  add('Requires',s.requirement||e.requirement);
  if(e.category==='enemy')for(const [key,value]of [['Classification',e.kind],['Faction / habitat',e.faction],[e.track,e.hp],['Armor',e.armor],['Move',e.move],['Weapon',e.weapon],['Attack TN',e.tn],['Damage',e.dice+' '+e.dtype],['Range',e.range],['Security',e.security],['Threat',e.threat]])add(key,value);
  for(const row of e.facts||[])add(row[0],row[1]);return rows;
}
export const compareFamily=e=>!e?.source?null:e.category==='program'?'program':e.category==='ability'?'ability':e.category==='ship-module'?'ship-module':e.source?.type==='weapon'?'weapon':e.source?.type==='armor'?'armor':/Cybernetics|Implants/.test(e.source?.system.department)?'augmentation':e.source?.system.department==='Shields'?'shield':null;
export function numericFacts(e,market,grade){
  if(!e?.source)return {};
  if(['program','ability'].includes(e.category))return {level:e.source.system.level,cost:e.source.system.cost};
  const s=e.source?.system||{},q=market.quality(e.source,grade||s.stockGrade||'Regular'),v=market.stats(e.source,q);
  return Object.fromEntries(Object.entries({price:market.price(e.source,q),damage:v.base,pierce:v.pierce,defense:v.rating,capacity:v.capacity,uses:v.uses,bonus:v.bonus,wear:v.wear,level:s.level,power:s.power,slots:s.slots}).filter(([,value])=>typeof value==='number'));
}
const str=(v,max=4000)=>typeof v==='string'?v.slice(0,max):'';
export function safeImage(v){return typeof v==='string'&&v.length<900000&&(/^(?:https?:\/\/)[^\s<>"']+$/i.test(v)||/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(v))?v:'';}
export function normalizeManaged(raw){
  if(!raw||!Array.isArray(raw.entries)||raw.entries.length>500)throw Error('Choose an archive with at most 500 records.');
  const seen=new Set();const entries=raw.entries.map(e=>{
    if(!e||typeof e.id!=='string'||!/^[\w-]{1,100}$/.test(e.id)||seen.has(e.id)||!str(e.name,100).trim())throw Error('Every record needs a unique ID and name.');seen.add(e.id);
    const date=v=>typeof v==='string'&&Number.isFinite(Date.parse(v))?new Date(v).toISOString():'';
    return {id:e.id,baseId:str(e.baseId,100),name:str(e.name,100),description:str(e.description,8000),category:str(e.category,60)||'reference',groupId:str(e.groupId,100)||'gameplay',tags:str(e.tags,500),requirement:str(e.requirement,1000),image:safeImage(e.image),visibility:['Public','GM Only','Hidden','Restricted','Undiscovered','Unlocked'].includes(e.visibility)?e.visibility:'Hidden',unlock:str(e.unlock,500),archived:e.archived===true,createdAt:date(e.createdAt),updatedAt:date(e.updatedAt),facts:(Array.isArray(e.facts)?e.facts:[]).filter(r=>Array.isArray(r)&&r.length===2&&['string','number'].includes(typeof r[1])).slice(0,25).map(([k,v])=>[String(k).slice(0,60),String(v).slice(0,600)])};
  });
  const categories=(Array.isArray(raw.categories)?raw.categories:[]).slice(0,50).filter(c=>c&&typeof c.id==='string'&&/^[\w-]{1,100}$/.test(c.id)).map(c=>({id:c.id,name:str(c.name,70),parent:str(c.parent,100)}));
  const categoryIds=new Set(groups.flatMap(g=>[g.id,...g.children.map(([id])=>id)]));
  for(const c of categories){if(categoryIds.has(c.id)||!c.name.trim())throw Error('Categories need unique IDs and names.');categoryIds.add(c.id);}
  const parents=new Map(categories.map(c=>[c.id,c.parent]));
  for(const c of categories){const path=new Set([c.id]);let parent=c.parent;while(parent){if(path.has(parent)||!categoryIds.has(parent))throw Error('Category parents must exist and cannot form a cycle.');path.add(parent);parent=parents.get(parent);}}
  return {version:1,entries,categories};
}
export function publicPublication(raw){const clean=normalizeManaged(raw);const entries=clean.entries.filter(e=>['Public','Unlocked'].includes(e.visibility));const used=new Set(entries.map(e=>e.groupId));for(let i=0;i<clean.categories.length;i++)for(const c of clean.categories)if(used.has(c.id))used.add(c.parent);return {...clean,entries,categories:clean.categories.filter(c=>used.has(c.id))};}
export function mergePublished(base,raw){
  let published;try{published=publicPublication(raw||{entries:[]});}catch{return base;}
  const overrides=new Map(published.entries.filter(e=>e.baseId).map(e=>[e.baseId,e]));
  const entries=base.map(e=>{const patch=overrides.get(e.id);return patch?{...e,name:patch.name,description:patch.description,groupId:patch.groupId,tags:patch.tags,image:patch.image,archived:patch.archived,updatedAt:patch.updatedAt,facts:patch.facts,origin:'campaign',search:plain(e.search+' '+patch.name+' '+patch.description+' '+patch.tags)}:e;});
  entries.push(...buildEntries(published.entries.filter(e=>!e.baseId).map(e=>({...e,origin:'campaign'}))));
  const categories=new Map(published.categories.map(c=>[c.id,c]));
  return entries.filter(e=>!e.archived).map(e=>{const ancestors=[];let parent=categories.get(e.groupId)?.parent;while(parent){ancestors.push(parent);parent=categories.get(parent)?.parent;}return {...e,ancestorGroups:ancestors,groupLabel:categories.get(e.groupId)?.name};});
}
export function normalizePersonal(raw){
  const ids=v=>[...new Set((Array.isArray(v)?v:[]).filter(id=>typeof id==='string'&&id.length<=100))].slice(0,2000);
  return {favorites:ids(raw?.favorites),bookmarks:ids(raw?.bookmarks),wishlist:ids(raw?.wishlist),history:(Array.isArray(raw?.history)?raw.history:[]).filter(r=>r&&typeof r.id==='string').slice(0,100).map(r=>({id:r.id,count:Math.min(99999,Math.max(1,Number(r.count)||1)),at:str(r.at,40)})),collections:(Array.isArray(raw?.collections)?raw.collections:[]).filter(c=>c&&typeof c.id==='string').slice(0,40).map(c=>({id:str(c.id,80),name:str(c.name,70),ids:ids(c.ids)})),view:['grid','list','compact'].includes(raw?.view)?raw.view:'grid'};
}
