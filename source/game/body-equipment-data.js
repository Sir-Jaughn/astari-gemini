import {compatibility} from './archive-data.js';
export const bodyAreas=['Head','Torso','Left arm','Right arm','Left leg','Right leg','Spine'];
export const systemAreas=['Cognitive core','Optical systems','Actuators','Defense systems','Program slots','Operator link'];
export const softwareItem=item=>/^AI$|AI software upgrades|Software/i.test(item?.system?.department||'');
export const implantItem=item=>/^(Cybernetics|Implants)$/.test(item?.system?.department||'');
export const carriedItem=item=>item?.type==='gear'&&!implantItem(item)&&!softwareItem(item)&&!item.system?.tags?.startsWith('Ship module,');
export function placedGear(c,catalog){
  return (c.loadout?.placements||[]).filter(r=>bodyAreas.includes(r.site)&&catalog.some(i=>i.name===r.name&&carriedItem(i))&&(c.supplies||[]).some(s=>s.name===r.name&&s.quality===r.quality&&s.qty>0));
}
export function placementChange(c,item,quality,site,catalog){
  if(c.role==='ai'||!bodyAreas.includes(site)||!carriedItem(item)||!catalog.includes(item))throw Error('Choose carried equipment and an Operator body region.');
  if(!(c.supplies||[]).some(r=>r.name===item.name&&r.quality===quality&&r.qty>0))throw Error('This item is not in the selected character\'s inventory.');
  const rows=placedGear(c,catalog).filter(r=>!(r.name===item.name&&r.quality===quality));
  return {loadout:{...c.loadout,placements:[...rows,{name:item.name,quality,site}]}};
}
export const weaponsAt=(c,site)=>(c.weapons||[]).filter(w=>w.site?w.site===site:site===(c.role==='ai'?'Actuators':'Right arm'));
export function installations(c,catalog){
  const byName=new Map(catalog.map(i=>[i.name,i]));
  const rows=Array.isArray(c.loadout?.installations)?c.loadout.installations:Object.entries(c.augmentationSites||{}).flatMap(([name,site])=>{const row=(c.supplies||[]).find(r=>r.name===name&&r.qty>0),item=byName.get(name);return row&&site!=='Unassigned'&&(implantItem(item)||softwareItem(item))?[{name,quality:row.quality,site}]:[];});
  const seen=new Set();return rows.filter(r=>r&&!seen.has(r.name)&&(c.supplies||[]).some(s=>s.name===r.name&&s.quality===r.quality&&s.qty>0)&&byName.has(r.name)&&seen.add(r.name));
}
export function slotSummary(c,catalog){
  const rows=installations(c,catalog),byName=new Map(catalog.map(i=>[i.name,i])),isAI=c.role==='ai';
  const used=rows.filter(r=>isAI?softwareItem(byName.get(r.name)):implantItem(byName.get(r.name))).length;
  return {used,limit:isAI?3:2,label:isAI?'Loaded software upgrades':'Installed body implants'};
}
export function itemAccess(c,item,site,catalog){
  const category=item.type==='program'?'program':'equipment',result=compatibility({name:item.name,category,source:item},c);
  const reasons=result.state==='blocked'?[...result.reasons]:[];
  if(implantItem(item)&&c.role==='ai')reasons.push('Body cybernetics require an Operator body.');
  if(softwareItem(item)&&c.role!=='ai')reasons.push('Software upgrades require an AI core.');
  const installed=installations(c,catalog).some(r=>r.name===item.name),slots=slotSummary(c,catalog);
  if((implantItem(item)||softwareItem(item))&&!installed&&slots.used>=slots.limit)reasons.push('All '+slots.limit+' shared '+(c.role==='ai'?'software':'implant')+' slots are occupied.');
  if(item.type==='armor'&&c.role==='ai')reasons.push('AI cores do not wear Operator body armor.');
  return {allowed:!reasons.length,reasons,context:result.state==='context'?result.reasons:[],installed,site};
}
/** Installs existing owned stock; ownership, quantities, scores and effect rules are unchanged. */
export function installChange(c,item,quality,site,catalog){
  if(!(c.role==='ai'?systemAreas:bodyAreas).includes(site))throw Error('Choose a valid body region or system area.');
  if(!(c.supplies||[]).some(r=>r.name===item.name&&r.quality===quality&&r.qty>0))throw Error('This item is not in the selected character\'s inventory.');
  if(!implantItem(item)&&!softwareItem(item))throw Error('This item does not use an implant or software slot.');
  const access=itemAccess(c,item,site,catalog);if(!access.allowed)throw Error(access.reasons.join(' '));
  const rows=installations(c,catalog).filter(r=>r.name!==item.name);rows.push({name:item.name,quality,site});
  return {loadout:{...c.loadout,installations:rows},augmentationSites:{...c.augmentationSites,[item.name]:site}};
}
export function uninstallChange(c,name,catalog){
  const rows=installations(c,catalog).filter(r=>r.name!==name),sites={...c.augmentationSites};delete sites[name];
  return {loadout:{...c.loadout,installations:rows},augmentationSites:sites};
}
export function visualAreas(c,site){
  const legacy={Head:'Cognitive core',Torso:'Defense systems',Arms:'Actuators',Legs:'Actuators','Left arm':'Actuators','Right arm':'Actuators','Left leg':'Actuators','Right leg':'Actuators',Spine:'Program slots'};
  return c.role==='ai'?[legacy[site]||site]:site==='Arms'?['Left arm','Right arm']:site==='Legs'?['Left leg','Right leg']:[site];
}
export function areaItems(c,site,catalog){
  return installations(c,catalog).filter(r=>visualAreas(c,r.site).includes(site));
}
