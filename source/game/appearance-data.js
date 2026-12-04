/** Cosmetic schema. This module deliberately has no dependency on game statistics. */
export const bodyForms = [
  {id:'human',name:'Standard Human',description:'Balanced anatomical blueprint with a smooth, featureless cranial shell.',width:1,legs:1,mechanical:0},
  {id:'athletic',name:'Athletic',description:'Defined shoulders, tapered torso and long, agile limbs.',width:1.08,legs:1.08,mechanical:0},
  {id:'heavy',name:'Heavy Build',description:'Broad shoulders, powerful arms and a substantial frame.',width:1.35,legs:.92,mechanical:0},
  {id:'light',name:'Lightweight',description:'Narrow silhouette and elongated, delicate proportions.',width:.8,legs:1.12,mechanical:0},
  {id:'cybernetic',name:'Cybernetic',description:'Anatomical blueprint with exposed limb interfaces and cranial circuitry.',width:1.02,legs:1,mechanical:1},
  {id:'synthetic',name:'Synthetic',description:'Segmented artificial anatomy and an illuminated chest lattice.',width:.94,legs:1.04,mechanical:2},
  {id:'soldier',name:'Augmented Soldier',description:'Reinforced shoulders, armored joints and a military chassis.',width:1.25,legs:.98,mechanical:2},
  {id:'biomechanical',name:'Biomechanical',description:'Curved structural plates interlaced with mechanical tendon lattices.',width:1.08,legs:1.05,mechanical:1},
  {id:'exoskeletal',name:'Exoskeletal',description:'An external load frame with visible struts and actuator rings.',width:1.32,legs:1.02,mechanical:2},
  {id:'android',name:'Advanced Android',description:'A precise humanoid shell with a seamless face and luminous seams.',width:.96,legs:1.1,mechanical:2},
];
export const aiForms = [
  {id:'hologram',name:'Holographic Humanoid',description:'A human-shaped projection built from luminous contour layers.',humanoid:true},
  {id:'core',name:'Digital Core',description:'A suspended crystalline processor inside orbiting containment rings.'},
  {id:'geometric',name:'Geometric Construct',description:'A faceted intelligence arranged around a polyhedral lattice.'},
  {id:'drone',name:'Mechanical Drone',description:'A compact robotic chassis with articulated arms and sensor pods.'},
  {id:'entity',name:'Cybernetic Entity',description:'A floating cognitive mask with mechanical neural connections.'},
  {id:'orb',name:'Energy Orb',description:'A spherical consciousness surrounded by flowing energy ribbons.'},
  {id:'spectral',name:'Spectral Intelligence',description:'A translucent apparition with trailing projection filaments.'},
  {id:'humanoid',name:'Synthetic Humanoid',description:'An artificial humanoid avatar with segmented surface plates.',humanoid:true},
  {id:'swarm',name:'Swarm Intelligence',description:'A distributed constellation of connected computational nodes.'},
  {id:'celestial',name:'Celestial Construct',description:'A stellar intelligence suspended inside an astronomical armature.'},
];
export const choices={
  face:['Soft','Angular','Round','Visor'],hair:['None','Cropped','Swept','Long','Crest'],
  limbs:['Organic','Left arm','Right arm','Both arms','Left leg','Right leg','Both legs','Full mechanical'],
  markings:['None','Scar','Circuit tattoo','Stripes','Constellation'],facialAugment:['None','Optic','Temple','Jaw'],
  armorStyle:['Fitted','Plated','Ceremonial','Utility'],pattern:['None','Scanlines','Circuit','Hexagonal','Stars'],
  coreStyle:['Crystal','Reactor','Iris'],components:['Minimal','Fins','Antennae','Halo'],
  expression:['Neutral','Focused','Friendly','Symbol'],aura:['None','Ring','Nebula','Radiant'],idle:['Off','Breathe','Float','Orbit'],
};
const clamp=(v,lo,hi,fallback)=>Number.isFinite(Number(v))?Math.max(lo,Math.min(hi,Number(v))):fallback;
const color=(v,fallback)=>/^#[0-9a-f]{6}$/i.test(v||'')?v.toLowerCase():fallback;
export function appearanceDefaults(role='crew') {
  return {version:1,family:role==='ai'?'ai':'body',form:role==='ai'?'core':'human',accent:'cyan',frame:'hex',
    primary:role==='ai'?'#8c83de':'#234d66',secondary:'#a6c5d2',emissive:role==='ai'?'#b9a6ff':'#6ee9f2',
    skin:'#b98f78',hairColor:'#253446',eyeColor:'#74e6f5',height:1,physique:1,headSize:1,shoulders:1,
    face:'Angular',hair:'Cropped',limbs:'Organic',markings:'None',facialAugment:'None',armorStyle:'Fitted',
    pattern:role==='ai'?'Scanlines':'None',coreStyle:'Crystal',components:'Minimal',expression:'Neutral',aura:role==='ai'?'Ring':'None',idle:'Float',
    opacity:role==='ai'?.82:1,glow:.55,particles:role==='ai'?12:0,eyeGlow:true,showEquipment:true,showAugmentations:true,projection:role==='ai'};
}
export function normalizeAppearance(raw, role='crew') {
  const base=appearanceDefaults(role),source=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
  const family=['body','ai'].includes(source.family)?source.family:base.family;
  const forms=family==='ai'?aiForms:bodyForms;
  const out={...base,family,form:forms.some(f=>f.id===source.form)?source.form:forms[0].id};
  if(!source.form)out.form=family===base.family?base.form:forms[0].id;
  out.accent=['cyan','violet','rose','amber','mint'].includes(source.accent)?source.accent:base.accent;
  out.frame=['hex','round','square'].includes(source.frame)?source.frame:base.frame;
  for(const key of ['primary','secondary','emissive','skin','hairColor','eyeColor'])out[key]=color(source[key],base[key]);
  for(const [key,values] of Object.entries(choices))out[key]=values.includes(source[key])?source[key]:base[key];
  for(const key of ['height','physique','headSize','shoulders'])out[key]=Math.round(clamp(source[key],.75,1.3,base[key])*100)/100;
  for(const key of ['opacity','glow'])out[key]=Math.round(clamp(source[key],key==='opacity'?.25:0,1,base[key])*100)/100;
  out.particles=Math.round(clamp(source.particles,0,40,base.particles));
  for(const key of ['eyeGlow','showEquipment','showAugmentations','projection'])out[key]=typeof source[key]==='boolean'?source[key]:base[key];
  return out;
}
export function normalizePresets(raw,role='crew') {
  const seen=new Set();return (Array.isArray(raw)?raw:[]).filter(p=>p&&typeof p.id==='string'&&/^[\w-]{1,80}$/.test(p.id)&&!seen.has(p.id)&&seen.add(p.id)).slice(0,30).map(p=>({id:p.id,name:String(p.name||'Appearance').slice(0,60),appearance:normalizeAppearance(p.appearance,role)}));
}
export function formFor(appearance){return (appearance.family==='ai'?aiForms:bodyForms).find(f=>f.id===appearance.form)||bodyForms[0];}
export function randomAppearance(role='crew', family=role==='ai'?'ai':'body',random=Math.random){
  const pick=list=>list[Math.min(list.length-1,Math.floor(random()*list.length))];
  const palette=['#3b6b88','#79548a','#b67b53','#59796a','#a2b5c8','#3f405e','#ae616f'];
  const raw={...appearanceDefaults(role),family,form:pick(family==='ai'?aiForms:bodyForms).id,
    primary:pick(palette),secondary:pick(palette),emissive:pick(['#68efff','#c4a6ff','#ffb86e','#8bf6bd','#ff8bb7']),
    skin:pick(['#f1c7ac','#c99775','#91654b','#604232','#d8b698','#b08370']),hairColor:pick(['#172531','#684738','#c8c2b5','#96596d','#e0c89a']),
    height:.85+random()*.35,physique:.85+random()*.35,shoulders:.85+random()*.35,particles:Math.floor(random()*25)};
  for(const [key,values] of Object.entries(choices))raw[key]=pick(values);
  return normalizeAppearance(raw,role);
}
