import {initializeCharacterMenus} from './character-layout.js';
import {mountBodyEquipment} from './body-equipment.js';
import {bodyAreas,systemAreas,installations,installChange,uninstallChange,itemAccess,placementChange,placedGear} from './body-equipment-data.js';
import { refreshItemDescriptions } from './item-descriptions.js';
import catalogue from './catalogue.js';
import {transitionView} from '../shared/transitions';
import {emptyStateHtml} from './empty-state';
import { extraStims, recoverySupplies, medicalSupport } from './field-supplies.js';
import { guideMarkup, effectMarkup, powerGuide, equipmentGuide, skillGuide, componentGuide, roleGuides } from './rules-guide.js';
import { normalizeBuffer, grantBuffer, decayBuffer, absorbDamage } from './temporary-health.js';
import { sheetOverview, syncSheetOverview, cardRibbon } from './sheet-overview.js';
import { commandDashboard, organizeSheet, shipDashboard, organizeShip } from './command-dashboard.js';
import { openCharacterCreator, openShipCreator } from './character-creator.js';
import { normalizeAppearance, normalizePresets } from './appearance-data.js';
import { installDiagnosticInteractions } from './body-diagnostics.js';
import { renderAppearance } from './appearance-visual.js';
import { openAppearanceEditor } from './appearance-editor.js';
import { createCompendiumArchive } from './archive-ui.js';
// Preserved game engine. Initialize once after the React layout commits.
export function initializeGame(){
  installDiagnosticInteractions();
  initializeCharacterMenus();
window.AstariGemini = catalogue;
;
const characterForms = ['Person','AI','Robot','Android','Cyborg','Synthetic organism'];
const overseerPrograms = [
  {id:'overseer-feed', name:'Sensor fusion', crew:'Notice', ai:'Sensor Fusion', effect:'Choose one feed that your team can access. On success, the GM identifies one movement, hazard, or blind spot visible on that feed.'},
  {id:'overseer-route', name:'Route overlay', crew:'Navigation', ai:'Routing', effect:'Choose an ally and a route you can observe. On success, that ally may add +10 to their next movement-related check on that route this scene. Enter it as a situational bonus.'},
  {id:'overseer-restore', name:'Relay recovery', crew:'Engineering', ai:'Data Integrity', effect:'Select a friendly relay that has lost contact. On success, restore its last available feed for one round if its hardware still works.'}
];
function onOverseerDuty(duty,station) {
  return duty==='overseer' || ((!duty || duty==='auto') && Boolean(station?.trim()));
}
function roleActions(standard, role, overseer) {
  if(!overseer || !['crew','ai'].includes(role))return standard;
  return [...standard,...overseerPrograms.map(p=>({id:p.id,name:p.name,skill:p[role],effect:p.effect,timing:role==='ai'?'Operation':'Action'}))];
}


const HULLS={"Needle courier": {"slots": 4, "power": 6, "hull": 18, "crew": 3}, "Survey cutter": {"slots": 6, "power": 8, "hull": 26, "crew": 6}, "Patrol corvette": {"slots": 7, "power": 10, "hull": 36, "crew": 9}, "Expedition frigate": {"slots": 9, "power": 12, "hull": 48, "crew": 16}, "Habitat tender": {"slots": 12, "power": 10, "hull": 52, "crew": 32}, "Frontier research barge": {"slots": 8, "power": 9, "hull": 32, "crew": 12}}, MODULES=[["Coil turret", "Gunnery", 2, 2, 180, "Gunnery hit deals 4 Hull at Near."], ["Lance battery", "Gunnery", 3, 4, 350, "Gunnery hit deals 7 Hull at Far. Requires a turn to recharge."], ["Vector atlas", "Navigation", 1, 1, 90, "Gain +10 on one course plotting check per leg."], ["Deep-space sextant", "Navigation", 2, 2, 190, "Ignore a lost-beacon penalty when plotting a route."], ["Skip coil", "Hyperdrive", 2, 2, 200, "Jump one charted sector per charge. Recharge at port."], ["Horizon spindle", "Hyperdrive", 3, 4, 420, "Jump two charted sectors per charge. Recharge at port."], ["Flare lattice", "Point defense", 1, 1, 110, "Reaction once per scene. Give one incoming missile a penalty die."], ["Interceptor grid", "Point defense", 2, 3, 240, "Roll Gunnery as a Reaction to intercept an incoming missile."], ["Passenger salon", "Luxury", 1, 1, 80, "Host six guests. Gain +10 to the first onboard hospitality check per visit."], ["Garden habitat", "Luxury", 2, 1, 150, "Support twelve passengers during an extended voyage."], ["Trauma berth", "Medical", 2, 2, 160, "Once per scene, a successful Medicine check restores 3 Vitality to one passenger."], ["Salvage crane", "Utility", 2, 1, 125, "Recover one drifting cargo pod per Operation."], ["Signal mast", "Command", 1, 2, 145, "Extend Overwatch to a GM-designated relay within the scene."], ["Cargo cradle", "Storage", 1, 0, 55, "Secure four standard cargo pods."], ["Cryosample vault", "Science", 1, 1, 85, "Preserve up to four biological or mineral samples until delivery."], ["Probe dispenser", "Science", 2, 2, 130, "Once per leg, deploy a survey probe. A successful Scan or Science check identifies a safe approach."], ["Emergency bulkheads", "Survival", 2, 1, 155, "Once per encounter, reduce incoming Hull damage by 3. Record the reduced damage on the ship."], ["Rescue cradle", "Rescue", 1, 1, 95, "Recover an escape pod at Near on a successful Pilot or Remote Handling check."]];
function cleanFleet(source = {}) {
  const list = v => Array.isArray(v) ? v : [];
  const key = v => typeof v === 'string' && /^[a-z0-9_-]{1,100}$/i.test(v);
  const label = (v,n) => typeof v === 'string' ? v.slice(0,n) : '';
  const validMods = values => list(values).filter(i => Number.isInteger(i) && i >= 0 && i < MODULES.length);
  const within = (v,max,initial) => Number.isSafeInteger(v) ? Math.max(0,Math.min(max,v)) : initial;
  const seen = new Set();
  const ships = [];
  for (const raw of list(source?.ships)) {
    if (!raw || !key(raw.id) || seen.has(raw.id) || !Object.hasOwn(HULLS,raw.hull)) continue;
    seen.add(raw.id);
    const maximum = HULLS[raw.hull].hull;
    ships.push({id:raw.id,name:label(raw.name,90)||'Unnamed ship',hull:raw.hull,
      integrity:within(raw.integrity,maximum,maximum),img:typeof raw.img==='string'?raw.img:'',
      budget:within(raw.budget,9999999,0),mods:validMods(raw.mods),cargo:validMods(raw.cargo)});
  }
  return {ships,station:label(source?.station,100),last:label(source?.last,1500),
    chips:list(source?.chips).filter(c=>key(c?.id)&&key(c?.to)&&['Mind','Body','Reflex','Will','Presence','Compute','Control','Resolve','Interface'].includes(c.attr)).map(({id,to,attr})=>({id,to,attr})),
    installed:[...new Set(list(source?.installed).filter(key))]};
}
function fleetLoad(modules, ids) {
  return ids.reduce((total,id)=>({slots:total.slots+modules[id][2],power:total.power+modules[id][3]}),{slots:0,power:0});
}
function fitMessage(ship, module, hull, load, buy) {
  if (load.slots+module[2]>hull.slots) return 'Needs '+(load.slots+module[2]-hull.slots)+' more fitting slots.';
  if (load.power+module[3]>hull.power) return 'Needs '+(load.power+module[3]-hull.power)+' more power.';
  if (buy&&module[4]>ship.budget) return 'Needs '+(module[4]-ship.budget)+' more credits.';
  return '';
}
function contestTarget(value,eclipse) {
  return eclipse ? value : Math.max(5,Math.min(95,value));
}


// Rules shared by the Foundry system and standalone character console.
var Tactical = (() => {
  const intents = {
    Rescue: ['Pressure Systems','Evacuation','Triage','Medicine','Rescue','EVA','Remote Handling','Engineering','Failover','Telemetry','Precision Handling','Counsel','Drone Control'],
    Investigation: ['Feed Correlation','Investigation','Notice','Tracking','Science','Analysis','Digital Forensics','Scan','Telemetry','Sensor Fusion','Data Integrity','Translation','Simulation','Attunement'],
    Negotiation: ['Empathy','Influence','Command','Deceive','Streetwise','Protocol','Counsel','Handshake','Translation'],
    Maneuver: ['Evacuation','Athletics','Pilot','EVA','Navigation','Remote Handling','Formation Control','Precision Handling','Drone Control','Stealth','Sleight','Survival','Anchor Sense','Routing'],
    Combat: ['Brawl','Firearms','Melee','Tactics','Endure','Discipline','Command','Gunnery','Firewall','Formation Control','Warding'],
    Systems: ['Pressure Systems','Feed Correlation','Link Scheduling','Engineering','Intrusion','Security','Fabrication','Demolitions','Encryption','Routing','Sandboxing','Handshake','Data Integrity','Failover','Simulation'],
    Anomalies: ['Channel','Attunement','Warding','Anchor Sense','Science','Discipline','Analysis','Sensor Fusion']
  };
  const goals = name=>Object.keys(intents).filter(goal=>intents[goal].includes(name));
  const slots = role=>role==='ai'?['Operation','Reaction']:['Move','Action','Reaction'];
  const eligible = skill=>['Firearms','Melee','Pilot'].includes(skill);
  function linked(ai,host) {
    const name = String(ai?.host??'').trim().toLowerCase();
    return Boolean(name && ai?.mode==='Companion' && host &&
      [host.uuid,host.id,host.name,host.oldName].some(v=>typeof v==='string' && v.trim().toLowerCase()===name));
  }
  const shells = {
    scout:{name:'Scout drone',max:6,art:'scout',tools:'Optical mast, rangefinder and maneuvering fans',move:'Fly 26 ft',
      actions:[{name:'Survey the route',skill:'Scan',effect:'Identify one visible hazard or a clear path.'},
        {name:'Compare sensor feeds',skill:'Sensor Fusion',effect:'Resolve a discrepancy between two available feeds.'}]},
    lifter:{name:'Cargo lifter',max:12,art:'lifter',tools:'Lift forks, grippers and a load sensor',move:'Roll 13 ft',
      actions:[{name:'Lift an obstruction',skill:'Drone Control',effect:'Shift a reachable load within the lifter’s capacity.'},
        {name:'Extract fragile cargo',skill:'Precision Handling',effect:'Recover a fragile object or free a trapped passenger.'}]}
  };
  function bay(input) {
    const units = {};
    for (const [id,model] of Object.entries(shells)) {
      const hull = input?.units?.[id];
      if (Number.isInteger(hull)) units[id]=Math.max(0,Math.min(model.max,hull));
    }
    return {active:Object.hasOwn(units,input?.active)?input.active:'',units};
  }
  const pins = input=>Array.isArray(input)?[...new Set(input.filter(x=>typeof x==='string'&&x.length<=150))].slice(0,6):[];
  const score = value=>Number.isInteger(value)&&value>=1&&value<=100;
  function clock(input) {
    return {name:String(input?.name??'Vent').slice(0,60).trim()||'Vent',value:Math.max(0,Math.min(4,Math.trunc(Number(input?.value)||0))),
      enabled:input?.enabled===true,revealed:input?.revealed===true};
  }
  return {goals,intents,slots,eligible,linked,shells,bay,pins,score,clock};
})();

globalThis.AstariFinance=(()=>{
 const limit=9999999,month=30;
 function amount(input){const n=Number(input);if(!Number.isSafeInteger(n)||n<1||n>limit)throw Error('Enter whole credits between 1 and 9,999,999.');return n}
 function account(raw={},day=0){
  const valid=n=>Number.isSafeInteger(n)&&n>=0;
  const b=raw||{};
  return {bonusBps:valid(b.bonusBps)?Math.min(1500,b.bonusBps):0,interestRemainder:valid(b.interestRemainder)?b.interestRemainder%120000:0,balance:valid(b.balance)?Math.min(limit,b.balance):0,day:valid(b.day)?b.day:day,frozen:b.frozen===true,
   card:String(b.card||'').slice(0,32),ledger:Array.isArray(b.ledger)?b.ledger.slice(-60).filter(x=>x&&typeof x.memo==='string'&&Number.isSafeInteger(x.cash)&&Number.isSafeInteger(x.bank)):[]};
 }
 function record(b,day,memo,cash,bank){b.ledger.push({day,memo:String(memo).slice(0,96),cash,bank});b.ledger=b.ledger.slice(-60)}
 function settle(raw,day,id){
  const b=account(raw,day);if(!b.card){let h=2166136261;for(const ch of String(id))h=Math.imul(h^ch.charCodeAt(0),16777619);b.card='AG '+(h>>>0).toString(16).padStart(8,'0').toUpperCase().match(/.{4}/g).join(' ')}
  day=Math.max(0,Math.floor(day)||0);
  b.day-=b.day%month;
  const periods=Math.floor((day-b.day)/month);
  if(periods>0){
   const before=b.balance,annualBps=300+b.bonusBps;
   for(let i=0;i<periods&&b.balance>0&&b.balance<limit;i++){
    const accrued=b.balance*annualBps+b.interestRemainder;
    const credit=Math.floor(accrued/120000);
    b.balance=Math.min(limit,b.balance+credit);
    b.interestRemainder=b.balance===limit?0:accrued%120000;
   }
   b.day+=periods*month;
   if(b.balance>before)record(b,b.day,'Interest · '+(annualBps/100)+'% p.a. · '+periods+' cycle'+(periods===1?'':'s'),0,b.balance-before);
  }
  return b;
 }
 function post(char,day,op,input,memo){
  const b=settle(char.bank,day,char.id);let cash=char.credits??0,delta=0,movement=0;
  if(op==='freeze'){b.frozen=!b.frozen;record(b,day,b.frozen?'Card frozen':'Card unlocked',0,0)}
  else {const n=amount(input);
   if(op==='deposit'){delta=-n;movement=n}else if(op==='withdraw'){delta=n;movement=-n}
   else if(op==='card'){if(b.frozen)throw Error('Unlock the card before making a payment.');movement=-n}
   else if(op==='cash')delta=-n;else if(op==='income')delta=n;else throw Error('Unknown transaction.');
   if(cash+delta<0||b.balance+movement<0)throw Error('Insufficient funds in the selected account.');
   if(cash+delta>limit||b.balance+movement>limit)throw Error('This account would exceed its credit limit.');
   cash+=delta;b.balance+=movement;record(b,day,({deposit:'Deposit',withdraw:'Withdrawal',card:'Card payment',cash:'Wallet payment',income:'Income'})[op]+(memo?' · '+memo:''),delta,movement)
  }
  return {bank:b,credits:cash};
 }
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=n=>Number(n).toLocaleString('en-US')+' Cr';
 function panel(c,day,requestedPage=0){
  const b=settle(c.bank,day,c.id);
  const delta=n=>n===0?'&mdash;':(n>0?'+':'&minus;')+fmt(Math.abs(n));
  const pages=Math.max(1,Math.ceil(b.ledger.length/10)),page=Math.min(pages-1,Math.max(0,requestedPage));
  const rows=b.ledger.slice().reverse().slice(page*10,page*10+10).map(x=>`<tr><td>${esc(x.day)}</td><td>${esc(x.memo)}</td><td>${delta(x.cash)}</td><td>${delta(x.bank)}</td></tr>`).join('');
  return `<div class="wb-account"><div class="wb-balances"><div><span>Wallet</span><strong>${fmt(c.credits||0)}</strong></div><div><span>Bank balance</span><strong>${fmt(b.balance)}</strong></div></div>
  <section class="wb-panel"><h2>Make a transaction</h2><div class="wb-fields"><label>Transaction<select data-cash-op><option value="deposit">Deposit to bank</option><option value="withdraw">Withdraw to wallet</option><option value="card">Pay by card</option><option value="cash">Pay from wallet</option><option value="income">Record earnings</option></select></label><label>Amount (Cr)<input data-cash-amount type="number" min="1" max="9999999" step="1" placeholder="0"></label><label class="wb-wide">Memo (optional)<input data-cash-memo maxlength="72" placeholder="Merchant or mission"></label></div><button class="button primary" type="button" data-bank-action="post">Record transaction</button></section>
  <section class="wb-panel"><h2>Account activity</h2>${rows?`<div class="wb-ledger" tabindex="0" role="region" aria-label="Transaction history"><table><thead><tr><th>Day</th><th>Transaction</th><th>Wallet</th><th>Bank</th></tr></thead><tbody>${rows}</tbody></table></div><div class="bank-pages"><span>Page ${page+1} of ${pages}</span><div><button type="button" data-bank-action="newer" ${page===0?'disabled':''}>Newer</button> <button type="button" data-bank-action="older" ${page===pages-1?'disabled':''}>Older</button></div><button type="button" data-bank-action="clearHistory">Clear activity</button></div>`:'<p>No transactions recorded.</p>'}<details><summary>Reset account</summary><p>Zero this character’s wallet and bank, clear activity and restart at the base interest rate.</p><button type="button" data-bank-action="resetAccount">Reset wallet and bank</button></details></section></div>`;
 }
 return {account,settle,post,panel,esc,fmt};
})();


globalThis.downloadGeminiSheet = async function(title, subtitle, sections, picture, fallbackPicture){
  const pages=[],width=1120,height=1584,left=78,right=width-left;
  let canvas,ctx,y;
  const personnel=/^(Operator|AI|Overseer)/i.test(subtitle);
  const ink=/Overseer/i.test(subtitle)?'#6d481d':/^AI/i.test(subtitle)?'#414b81':'#156a66';
  const accent=/Overseer/i.test(subtitle)?'#f3c57c':/^AI/i.test(subtitle)?'#bcb5ff':'#76ebd4';
  const surface=/Overseer/i.test(subtitle)?'#282620':/^AI/i.test(subtitle)?'#201f35':'#10282d';
  function frame(x,y,w,h,cut=12){
    ctx.beginPath();ctx.moveTo(x,y+cut);ctx.lineTo(x+cut,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w,y+h-cut);ctx.lineTo(x+w-cut,y+h);ctx.lineTo(x,y+h);ctx.closePath();
    ctx.fillStyle=surface;ctx.fill();ctx.strokeStyle=accent;ctx.lineWidth=1.5;ctx.stroke();
  }
  function page(){
    canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    ctx=canvas.getContext('2d');ctx.fillStyle=personnel?'#101822':'#fff';ctx.fillRect(0,0,width,height);
    const first=pages.length===0,header=first?182:112;
    if(personnel)frame(28,16,width-56,header-22,20);else{ctx.fillStyle='#142638';ctx.fillRect(0,0,width,header)}ctx.fillStyle=ink;ctx.fillRect(0,header-9,width,9);
    ctx.fillStyle='#c9e1e8';ctx.font='bold 20px sans-serif';ctx.fillText('ASTARI GEMINI   /   '+subtitle.toUpperCase(),left,first?62:40,right-left-160);
    ctx.fillStyle='#fff';ctx.font=first?'bold 48px sans-serif':'bold 32px sans-serif';ctx.fillText(title,left,first?128:82,right-left-(personnel&&picture?165:0));
    if(personnel){
      const role=/overseer/i.test(subtitle)?'OVERSEER   /   COMMAND RECORD':/^ai/i.test(subtitle)?'AI   /   CORE RECORD':'OPERATOR   /   FIELD RECORD';
      frame(left-10,header+10,right-left+20,38);
      ctx.fillStyle=accent;ctx.font='bold 18px monospace';ctx.fillText(role,left,header+35);
      ctx.strokeStyle='#bacbcf';ctx.beginPath();ctx.moveTo(35,header+10);ctx.lineTo(35,height-87);ctx.lineTo(51,height-71);ctx.lineTo(right+10,height-71);ctx.stroke();
    }
    y=header+(personnel?78:38);
  }
  function finish(){
    ctx.fillStyle=personnel?'#b0c1c7':'#526877';ctx.font='18px sans-serif';ctx.fillText('Astari Gemini v0.36.0',left,height-49);
    ctx.fillText(String(pages.length+1),right-24,height-49);
    pages.push(Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.9).split(',')[1]),v=>v.charCodeAt(0)));
  }
  function room(n){if(y+n>height-95){finish();page()}}
  function row(str,heading=false){
    const font=heading?'bold 25px sans-serif':'22px sans-serif';
    ctx.font=font;
    for(const paragraph of String(str).split(/\r?\n/)){
      let line='';
      const emit=()=>{room(33);ctx.font=font;ctx.fillStyle=personnel?(heading?accent:'#e3eaed'):(heading?ink:'#223443');ctx.fillText(line,left,y,right-left);y+=33;line=''};
      for(const word of paragraph.split(/\s+/)){
        const test=line?line+' '+word:word;
        if(line&&ctx.measureText(test).width>right-left)emit();
        line=line?line+' '+word:word;
      }
      emit();
    }
  }
  page();
  for(const src of [...new Set([picture,fallbackPicture].filter(Boolean))]){
    try{
      const img=new Image();img.crossOrigin='anonymous';img.src=src;await img.decode();
      if(personnel){
        const x=right-138,top=27,w=138,h=120;
        function hex(inset){
          const pts=[[.25,0],[.75,0],[1,.5],[.75,1],[.25,1],[0,.5]];
          ctx.beginPath();pts.forEach(([px,py],i)=>ctx[i?'lineTo':'moveTo'](x+inset+px*(w-inset*2),top+inset+py*(h-inset*2)));ctx.closePath();
        }
        ctx.save();hex(0);ctx.fillStyle='#fff';ctx.fill();hex(4);ctx.clip();
        const scale=Math.max(w/img.width,h/img.height);
        ctx.drawImage(img,x+(w-img.width*scale)/2,top+(h-img.height*scale)/2,img.width*scale,img.height*scale);ctx.restore();break;
      }
      const scale=Math.min((right-left)/img.width,290/img.height);
      ctx.drawImage(img,(width-img.width*scale)/2,y,img.width*scale,img.height*scale);
      y+=img.height*scale+28;break;
    }catch{}
  }
  const vitals=personnel?sections.find(([name])=>name==='Resources')?.[1]:null;
  if(vitals?.length){
    const cols=Math.min(3,vitals.length),gap=12,cell=(right-left-(cols-1)*gap)/cols;
    for(let i=0;i<vitals.length;i+=cols){
      room(90);
      vitals.slice(i,i+cols).forEach((value,j)=>{
        const x=left+j*(cell+gap),bits=String(value).trim().match(/^(.+?)\s+([+−-]?\d.*)$/);
        frame(x,y,cell-2,73);
        ctx.fillStyle=accent;ctx.fillRect(x+12,y,cell-24,2);ctx.font='bold 17px monospace';
        ctx.fillText(bits?bits[1].toUpperCase():'RESOURCE',x+11,y+25,cell-22);
        ctx.fillStyle='#f2f8fb';ctx.font='bold 29px sans-serif';ctx.fillText(bits?bits[2]:String(value),x+11,y+58,cell-22);
      });y+=85;
    }
  }
  for(const [name,lines] of sections){
    if(vitals?.length&&name==='Resources')continue;
    if(!lines.length)continue;room(100);y+=24;if(personnel)frame(left-11,y-29,right-left+22,38);else{ctx.fillStyle='#eaf0f3';ctx.fillRect(left-10,y-27,right-left+20,38)}ctx.fillStyle=ink;ctx.fillRect(left-10,y-27,5,38);row(personnel?name.toUpperCase():name,true);
    if(personnel&&name==='Attributes'){
      for(let i=0;i<lines.length;i+=3){
        room(84);const w=(right-left)/3;
        lines.slice(i,i+3).forEach((line,j)=>{
          const x=left+j*w, parts=String(line).match(/^(.*?)[:\s]+(\d+)$/);frame(x,y-16,w-9,65);
          ctx.beginPath();ctx.arc(x+35,y+17,22,0,Math.PI*2);ctx.stroke();
          ctx.fillStyle=accent;ctx.font='bold 20px sans-serif';ctx.textAlign='center';ctx.fillText(parts?.[2]||'•',x+35,y+24);
          ctx.textAlign='left';ctx.fillStyle='#e3eaed';ctx.fillText(parts?.[1]||line,x+68,y+24,w-84);
        });y+=78;
      }continue;
    }
    if(personnel&&['Attributes','Resources','Skills'].includes(name)){
      for(let i=0;i<lines.length;i+=2){room(46);const col=(right-left)/2;
        for(let j=0;j<2&&i+j<lines.length;j++){
          const x=left+j*col;ctx.fillStyle=(i%4===0)?surface:'#162331';ctx.fillRect(x-5,y-19,col-8,32);ctx.fillStyle=ink;ctx.fillRect(x-5,y-19,3,32);
          ctx.fillStyle='#deeaf0';ctx.font='21px sans-serif';ctx.fillText(String(lines[i+j]),x+3,y+5,col-21);
        }y+=37;
      }
    }else for(const text of lines)row(text);
  }
  finish();
  const parts=[],offsets=[0];let length=0;
  function put(v){const bytes=typeof v==='string'?new TextEncoder().encode(v):v;parts.push(bytes);length+=bytes.length}
  function obj(id,content){offsets[id]=length;put(id+' 0 obj\n');put(content);put('\nendobj\n')}
  put('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>');
  pages.forEach((bytes,i)=>{
    const id=3+i*3;obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Sheet '+(id+2)+' 0 R >> >> /Contents '+(id+1)+' 0 R >>');
    const draw='q 595 0 0 842 0 0 cm /Sheet Do Q';obj(id+1,'<< /Length '+draw.length+' >>\nstream\n'+draw+'\nendstream');
    offsets[id+2]=length;put((id+2)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n');put(bytes);put('\nendstream\nendobj\n');
  });
  const start=length;put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  offsets.slice(1).forEach(x=>put(String(x).padStart(10,'0')+' 00000 n \n'));
  put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF');
  const url=URL.createObjectURL(new Blob(parts,{type:'application/pdf'})),a=document.createElement('a');
  a.href=url;a.download=(title.replace(/[<>:"/\\|?*]/g,'-').trim()||'Sheet')+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);
};

globalThis.AstariDamage=(()=>{
 const types=['Blunt','Piercing','Slashing','Burning','Acid','Lightning','Cold','Force','Neural','Digital','Plasma','Ion','Gravitic'];
 const pattern=/^([1-9]|1[0-9]|20)d(4|6|8|10|12|20)(?:([+-])([0-9]{1,2}))?$/;
 function formula(value){const v=Math.max(1,Math.min(100,Math.floor(Number(value)||4)));return ['1d4','1d4','1d4','1d6','1d8','1d10','1d12','2d6','2d8','2d8+1','2d10','2d10+1','2d12'][v]||'2d12+'+(v-13);}
 function roll(expr){
  const m=pattern.exec(expr);if(!m)throw Error('Use 1–20 dice with 4, 6, 8, 10, 12 or 20 sides, for example 2d6+1.');
  const faces=Array.from({length:Number(m[1])},()=>1+Math.floor(Math.random()*Number(m[2])));
  const total=faces.reduce((a,b)=>a+b,0)+(m[3]==='-'?-1:1)*Number(m[4]||0);
  return {faces,total};
 }
 return {types,pattern,formula,roll};
})();

function stockIllustration(department,type,isModule=false){
  const name=String(department||'').toLowerCase();
  let kind='scanner';
  if(isModule){
    if(/gunnery|defense|turret/.test(name))kind='turret';
    else if(/navigation|command|science|sensor|signal/.test(name))kind='sensor';
    else if(/storage|rescue|utility|cargo|hangar/.test(name))kind='winch';
    else if(name==='stims')kind='stim';else if(/medical/.test(name))kind='medical';
    else kind='power';
  }else if(name==='shields')kind='shield';else if(type==='armor')kind='suit';
  else if(type==='weapon')kind=/melee/.test(name)?'melee':'ranged';
  else if(/cybernetics|implants/.test(name))kind='implant';
  else if(/software|data chips|components|^ai$/.test(name))kind='chip';
  else if(name==='stims')kind='stim';else if(/medical/.test(name))kind='medical';
  else if(/supplies|field equipment|expedition/.test(name))kind='case';
  return '<span aria-hidden="true" class="stock-illustration stock-'+kind+'"></span>';
}

globalThis.AstariField = (() => {
  const supplies = [
    {name:'Vector Stim', attribute:'Reflex', cost:35, rounds:5},
    {name:'Anchor Stim', attribute:'Body', cost:35, rounds:5},
    {name:'Clarity Stim', attribute:'Mind', cost:35, rounds:5},
      {name:'Resolve Stim', attribute:'Will', cost:35, rounds:5},
      {name:'Presence Stim', attribute:'Presence', cost:35, rounds:5},
      {name:'Surge Stim', attribute:'Body', cost:65, rounds:2, bonus:20},
      {name:'Phase Stim', attribute:'Reflex', cost:65, rounds:2, bonus:20},
      {name:'Longwatch Stim', attribute:'Mind', cost:50, rounds:10, bonus:5},
      {name:'Emergency Vital Gel', vitality:6, cost:65},
      {name:'Focus Recovery Pack', vitality:2, focus:3, cost:55},
    {name:'Field Seal Patch', vitality:4, cost:30},
    {name:'Recovery Sleeve', vitality:2, focus:1, cost:40},
    ...extraStims,
    ...recoverySupplies
  ];
  const byName = new Map(supplies.map(item => [item.name, item]));
      const duration = rounds => (rounds*6)+' seconds / '+rounds+(rounds===1?' round / ':' rounds / ')+rounds+(rounds===1?' own turn':' own turns');
    const effectText = item => item.attribute ? '+'+(item.bonus||10)+' '+item.attribute+' on linked checks' : item.temporaryHP?'+'+item.temporaryHP+' temporary HP / loses '+item.decay+' each own turn':'+'+item.vitality+(item.role==='ai'?' Integrity':' HP (Vitality)')+(item.focus?' / +'+item.focus+' Focus':'');
const roster = supplies.map(item => ({
    name:item.name, type:'gear',
    system:{
      department:item.attribute ? 'Stims' : 'Medical', stockGrade:'Regular', quality:'Regular',
      tags:'Personal field supply', cost:item.cost, uses:1, quantity:1, timing:item.role==='ai'?'Operation':item.role==='any'?'Action / Operation':'Action', fieldSupply:true,
      recoveryAmount:item.vitality||0,recoveryTrack:item.role==='ai'?'integrity':'vitality',temporaryAmount:item.temporaryHP||0,decayPerTurn:item.decay||0,
      recoveryText:item.attribute?'Temporary attribute bonus; see the listed bonus and duration.':item.temporaryHP?effectText(item)+'. Absorbs damage first; does not heal. Cannot stack. Expires when the encounter ends.':effectText(item)+'. Applied immediately by Use; never exceeds maximum.',
      requirement:item.role==='ai'?'Operative, powered AI core with accessible maintenance hardware':item.role==='any'?'Conscious Operator or operative AI with a powered emitter mount':'Conscious Operator, including a person on Overseer duty',
      description:item.attribute
        ? (item.purpose?item.purpose+' ':'')+'Use 1 Action. '+effectText(item)+'. Duration: '+duration(item.rounds)+', or until the scene ends. Effective attribute maximum 100. One active stim per Operator. Does not increase maximum HP or grant extra actions.'
        : item.temporaryHP?item.purpose+' Use one Action (Operator) or Operation (AI) and consume one cell. Damage after Armor uses this buffer before Vitality or Integrity. Does not heal or stack. Next turn in the mission console applies decay automatically; outside combat use Advance own turn. Expires when the encounter ends.'
        : (item.purpose?item.purpose+' ':'')+'Use 1 '+(item.role==='ai'?'Operation':'Action')+' on yourself and consume one dose. Restore '+item.vitality+(item.role==='ai'?' Integrity':' HP (Vitality)')+(item.focus?' and '+item.focus+' Focus':'')+'. Immediate recovery, capped at resource maximum. Requires at least 1 '+(item.role==='ai'?'Integrity':'Vitality')+'. Does not remove Wounds or injury conditions.'
    }
  }));
  function active(name) {
    return byName.get(name)?.attribute ? name : '';
  }
  function score(character, attribute) {
    const base = character.scores[attribute];
    return byName.get(active(character.activeStim))?.attribute === attribute ? Math.min(100,base + (byName.get(character.activeStim)?.bonus||10)) : base;
  }
  function canUse(name,role){const item=byName.get(name);return !!item&&((item.role||'crew')===role||item.role==='any');}
  function apply(name, role, activeStim, vitality, focus, limits, buffer) {
    const item = byName.get(name);
    if (!canUse(name,role)) throw Error('Use body supplies on the Operator sheet; AI repair supplies require an AI core.');
    if (vitality < 1) throw Error('A downed Operator or inoperative AI needs First Aid or Emergency Reboot before using personal supplies.');
    if(item.temporaryHP)return {temporaryHP:grantBuffer(buffer,item.temporaryHP,item.decay,name)};
    if (item.attribute) {
      if (active(activeStim)) throw Error('A stim is already active. Advance its turn counter or end its effect first.');
      return {activeStim:name,activeStimRounds:item.rounds};
    }
    const key=role==='ai'?'integrity':'vitality';
    const nextVitality = Math.min(limits[key], vitality + item.vitality);
    const nextFocus = role==='ai'?0:Math.min(limits.focus, focus + (item.focus || 0));
    if (nextVitality === vitality && nextFocus === focus) throw Error('The affected resources are already full.');
    return {[key]:nextVitality,...(role==='ai'?{}:{focus:nextFocus})};
  }
  const limits = [
    ['Weapons, ranged or melee','2 total in any mix','1 slot each unless the weapon lists another size. A spare still counts.'],
    ['Software upgrades','3 loaded per core','Installed software costs 0 carry slots. Learned AI programs use their class rules. A physical chip is a small item.'],
    ['Armor','1 suit worn','Use the suit’s listed slots and one Armor rating. A packed spare costs its listed slots.'],
    ['Shields','1 readied','1 slot unless listed otherwise. Count a carried spare in the load.'],
    ['Cybernetics','2 implants installed per body','Installed implants cost 0 carry slots. An unfitted implant uses 1 slot unless listed otherwise.'],
    ['Tools','2 portable kits','1 slot each unless listed otherwise. A Diagnostic Rig uses 2.'],
    ['Field utilities','3 units','1 slot each by default. A commlink or pocket core counts as a small item.'],
    ['Stims','3 doses total','Each dose is a small item. Use 1 Action. Only one stim can be active at a time.'],
    ['Medical equipment','1 kit and 3 single-use supplies','A Medkit uses 1 slot and has 3 First Aid uses. Field Seal Patches and Recovery Sleeves are small items.']
  ];
  const capacity = body => 6 + Math.floor(body / 10);
  const rules = '<p>A field body carries <b>6 + the tens digit of its base Body score</b> slots (use Body ÷ 10, rounded down). Worn armor counts. Pool up to three small items per slot and round up. Bundle up to three matching reloads per slot. Beyond capacity, halve Move until the load is reduced.</p>' +
    '<div class="ag-load-table"><table><thead><tr><th>Equipment</th><th>Standard mission allowance</th><th>How to count it</th></tr></thead><tbody>' +
    limits.map(([kind,amount,note]) => '<tr><th scope="row">'+kind+'</th><td>'+amount+'</td><td>'+note+'</td></tr>').join('') +
    '</tbody></table></div><p>Choose carried equipment at deployment. Leave surplus aboard the ship or at the station. Stored purchases do not fill field slots. A linked Operator and AI share one body load. A station Overseer counts only deployed equipment. A separate shell uses its listed cargo capacity.</p>' +
    '<p><b>Example · Body 45 gives 10 slots.</b> A rifle and blade (2), Tactical Vest (2), shield (1), Tool Kit (1), Medkit (1), commlink and two stims (1), three matching reloads (1), and a Hardline Spool (1) fill all 10. Two installed implants and loaded software add no physical slots.</p>';
  return {roster, byName, active, score, apply, canUse, capacity, rules, duration, effectText};
})();

globalThis.AstariMarket=(()=>{
 const grades=['Crude','Regular','Rare','Industrial','Military'],relic='Archeo-tech',rate=[.6,1,1.5,1.85,2.25];
 function allowed(item){return item?.system?.stockGrade===relic?[relic]:grades}
 function quality(item,g){return allowed(item).includes(g)?g:allowed(item)[0]===relic?relic:g===relic?'Military':'Regular'}
 function price(item,g){return Math.round((item.system.cost||0)*(quality(item,g)===relic?4:rate[grades.indexOf(quality(item,g))]))}
 function stats(item,grade){
  const s=item.system,g=quality(item,grade),r=g===relic?grades.length:grades.indexOf(g),delta=[-1,0,1,1,2,0][r],ship=s.tags?.startsWith('Ship module,');
  if(s.shieldMechanism)return {capacity:Math.max(1,s.capacity+(r===5?0:r-grades.indexOf(s.stockGrade))*2)};
  if(s.department==='Field utilities')return {uses:Math.max(1,s.uses+(r-grades.indexOf(s.stockGrade)))};
  if(ship)return {wear:[35,25,20,17,15,10][r],bonus:[0,5,10,12,15,20][r]};
  if(item.type==='weapon')return {base:Math.max(1,(s.base||1)+delta),pierce:Math.max(0,(s.pierce||0)+(g==='Military'?1:0)),range:s.range||'Near',mag:s.mag||0};
  if(item.type==='armor')return {rating:Math.max(1,(s.rating||1)+delta),slots:(s.slots||0)+(['Industrial','Military'].includes(g)?1:0)};
  return {uses:Math.max(1,(s.uses||2)+delta),bonus:[0,5,10,12,15,20][r]};
 }
 function detail(item,g){if(AstariField.byName.has(item.name)){const supply=AstariField.byName.get(item.name);return 'Single use · '+item.system.timing+' · '+AstariField.effectText(supply)+(supply.attribute?' / '+AstariField.duration(supply.rounds):supply.temporaryHP?' / Non-stacking buffer':' / Immediate recovery');}const v=stats(item,g);
  if(v.capacity!=null)return item.system.shieldCoverage+' · '+item.system.shieldMechanism+' · '+v.capacity+(item.system.shieldMechanism==='Kinetic'?' durability':' charge')+' · Raise with an Action';
  if(item.system.department==='Field utilities')return v.uses+' uses · '+item.system.timing+' per use';
  if(v.wear!=null)return v.wear+'% condition loss per damage step · +'+v.bonus+' to one module check per scene (non-stacking)';
  if(v.base!=null)return AstariDamage.formula(v.base)+' '+item.system.damageType+' · Pierce '+v.pierce+' · '+v.range+(v.mag?' · Magazine '+v.mag:'');
  if(v.rating!=null)return 'Armor '+v.rating+' · '+(item.system.construction||'Standard')+' · Slots '+v.slots;
  return v.uses+' uses per resupply · +'+v.bonus+' on the listed task (one equipment bonus per test)';
 }
 function upgrade(c,item,index){
  const supplies=c.supplies.map(x=>({...x})),row=supplies[index];
  if(!row||row.name!==item.name)throw Error('Select an owned item.');
  const q=quality(item,row.quality),next=grades[grades.indexOf(q)+1];if(q===relic||!next)throw Error('This equipment is already at its final grade.');
  const unit=price(item,next),cost=unit-price(item,q);if(c.credits<cost)throw Error('The wallet needs '+(cost-c.credits)+' more Cr.');
  row.qty--;if(!row.qty)supplies.splice(index,1);
  const target=supplies.find(x=>x.name===item.name&&x.quality===next&&x.unit===unit);
  if(target){if(target.qty>=999)throw Error('The upgraded stack is full.');target.qty++}else{if(supplies.length>=1200)throw Error('Inventory is full.');supplies.push({name:item.name,quality:next,qty:1,unit})}
  return {credits:c.credits-cost,supplies};
 }
 return {grades,relic,allowed,quality,price,stats,detail,upgrade};
})();


globalThis.AstariRelics=new Set(["Ataros Balance Ring","Sylene Echo Cochlea","Asmodi Furnace Skin","Luyra Compass Bone","Wahlace Silver Heel","Omi Witness Iris","Sixgate Memory Lobe","Faynor Root Hand","Abode Courier Vein","Dawnward Motion Knot","Ataros Glass Tongue","Sylene Star Tendon","Antauri Map Retina","Golden Choir Collar","Pale Harbor Spine","Orison Clock Nerve","Vesper Moth Lens","Shoals Echo Ribs","Lantern Arc Knuckles","Unlit Reef Gill","Ataros Returning Mantle","Mirror of Sylene","Six Gardens Under Glass","Asmodi Wakeplate","Wahlace Sanctuary","Undertow Harness","Bell of the Last Gate","Stillwater Cairn","Pale Ferry Shroud","Unlit Anchorage","Phase-memory sextant","Echo cistern","Mantle of the Ninth Dawn","Cuirass of the Hollow Sun","Warden of Ataros","Fourpoint Scepter","Meridian of Asmodi","Sylene's Quiet Edge","Last Light of Faynor","Amber Palimpsest","Tablet of Six Returns","Owen's Silent Cipher","Curator of the First Orchard","Throne Without a Pilot","Custodian of Luyra","Lattice of Unbroken Hands","Riversteel Membrane","The Patient Ingot","Faynor's Folding Anvil","Compass of the Second Shore","Needle of the White Sun","Golden Heart Coupling","Spindle of Owen","Luyra's Resonant Foil","The Last Physician","Omi's Breath","Eclipse Folding Mirror","Ataros Witness Stone","The Unblinking Pearl","Bell of the Far Bank","Keel of Remembered Stars","Choir of Withheld Names","The Weightless Coat","Archivist of Still Water","Sixfold Orrery","Asmodi Crown Array","Sylene's Silver Carapace","Abode Oracle Seat","Ataros Sunwell","The White Passage","Owen's Harbor Gate","Luyra's Folded Hall","Omi Memory Tide","Wahlace Living Foundry","The Sixth Choir","Golden Sleep Gallery","Crown of the First Hammer","Sylene's Oathblade","Sixth Gate Halberd","Pale Regent's Claw","Votive Moon Axe","Ataros Dawnfoil","Vesper Halo Glaive","Throneglass Saber","Daybreak Coilblade","Luyra Phase Needle","Abode Starcaster","Quiet Court Pistol","Astral Seal Rifle","Sovereign Glassbow","Lodestone anti-materiel rifle","Asmodi Sun Lance","Drowned Sun Emitter","Ivory Zenith","White Choir Prism","Last Aurora","Orison Starfall","Crownwake Orb","Black Tide Bell","Wahlace Fault Drum","Sixfold Comet","Ataros Axis Rail","Sylene Horizon Driver","Pale Orbit Railbow","Kingless Meridian","Sunward Rail Scepter","Archive of Living Plates","Regent's Silver Arm","Abode Memory Seed","Sylene Witness Core","Asmodi Pilot Testament","Crownward Aegis Code"]);

var GeminiGame = (() => {
  const ranks = [0, 15, 25, 35];
const rankSlots = [{rank:15,name:'Trained',max:5},{rank:25,name:'Expert',max:3},{rank:35,name:'Master',max:2}];
  function rankCounts(skills) {
    const totals={15:0,25:0,35:0};
    for(const tier of Object.values(skills??{})) if(Object.hasOwn(totals,tier)) totals[tier]++;
    return totals;
  }
  function slotsFor(level=1){return rankSlots.map(s=>({...s,max:s.max+(s.rank===15?Math.floor(Math.min(20,level)/5):0)}))}
  function rankConflict(before,after,level=1) {
    const prior=rankCounts(before),next=rankCounts(after);
    return slotsFor(level).find(s=>next[s.rank]>s.max && next[s.rank]>prior[s.rank]);
  }
  function rankSummary(skills,level=1) {
    const counts=rankCounts(skills);
    const tally=slotsFor(level).map(s=>s.name+' '+counts[s.rank]+' / '+s.max).join(' · ');
    return tally+(slotsFor(level).some(s=>counts[s.rank]>s.max)?'. This legacy sheet exceeds a limit. Reassign ranks to free a slot.':'');
  }


  const attributes={"Body":"Strength and stamina. Use it to lift, endure or grapple. Its tens digit adds to starting Vitality.","Reflex":"Speed, coordination and fine control. Use it to pilot, evade detection or aim a personal weapon.","Mind":"Observation, reasoning and technical knowledge. Use it to notice clues, navigate or repair equipment.","Will":"Mental endurance and concentration. Use it to resist psychic pressure or channel an anomaly.","Presence":"Social influence and composure. Use it to lead, negotiate or steady a frightened ally.","Compute":"Processing capacity. Use it to compare sensor returns, model a route or reconstruct a damaged record.","Control":"Precision and timing. Use it to steer a shell, direct ship systems or coordinate simultaneous maneuvers.","Resolve":"Core stability under stress. Use it to hold a defense or resist interference. Its tens digit adds to starting Integrity.","Interface":"Communication with people and other cores. Use it to negotiate access, relay intent or calm a partner."};
  const resourceMaximum = 999;
  const scores = {
    crew: {Body:45, Reflex:40, Mind:35, Will:30, Presence:25},
    ai: {Compute:45, Control:40, Resolve:35, Interface:30}
  };
  const progression = {
    maxLevel:20,
    attributeCap:60,
    healthPerLevel:2,
    reserve:[2,4,8,12,16,20],
    attribute:[6,10,14,18],
    learn:[2,4,6,8,12,16],
    path:[1,3,5,9,13,17,20],
    damage:[7,11,15,19],
    train:[2,3,4,5,6,10,18],
    skillUpgrades:{
      3:'Upgrade one Trained skill to Expert',
      5:'Upgrade one Expert skill to Master',
      7:'Upgrade one Trained skill to Expert',
      11:'Upgrade one Expert skill to Master',
      14:'Upgrade one Trained skill to Expert',
      15:'Upgrade one Expert skill to Master',
      19:'Upgrade one Trained skill to Expert or one Expert skill to Master'
    }
  };
  const clamp = (number, min, max) => Math.min(max, Math.max(min, number));
  function integer(input, fallback = 0) {
    if (input === '' || input == null || typeof input === 'boolean') return fallback;
    const value = Number(input);
    return Number.isFinite(value) ? Math.trunc(value) : fallback;
  }
  function target(fields) {
    const training = ranks.includes(integer(fields.training)) ? integer(fields.training) : 0;
    return clamp(integer(fields.attribute) + training + integer(fields.difficulty) +
      clamp(integer(fields.bonuses), 0, 30) - Math.max(0, integer(fields.penalties)), 5, 95);
  }
  function result(roll, tn) {
    roll = clamp(integer(roll, 100), 1, 100);
    tn = clamp(integer(tn, 5), 5, 95);
    const margin = tn - roll;
    const success = margin >= 0;
    return {roll, tn, margin, success, degrees: success ? (roll <= 5 ? 3 : Math.min(3, 1 + Math.floor(margin / 20))) : 0,
      complication:roll >= 96, exceptional:roll <= 5};
  }
  function wins(attacker, defender) {
    if (!attacker.success) return false;
    if (!defender.success) return true;
    if (attacker.degrees !== defender.degrees) return attacker.degrees > defender.degrees;
    return attacker.margin > defender.margin;
  }
  function damage(degrees, fields) {
    if (degrees <= 0) return 0;
    const armor = fields.neural ? 0 : Math.max(0, integer(fields.armor) - Math.max(0, integer(fields.pierce)));
    return Math.max(0, integer(fields.base) + degrees - 1 + integer(fields.damageBonus) - armor);
  }
  function roll() {
    if (!globalThis.crypto?.getRandomValues) return Math.floor(Math.random() * 100) + 1;
    const numbers = new Uint32Array(1);
    do { globalThis.crypto.getRandomValues(numbers); } while (numbers[0] >= 4294967200);
    return numbers[0] % 100 + 1;
  }
  function levelOf(input) {
    return clamp(integer(input,1),1,progression.maxLevel);
  }
  function levelDamage(input) {
    const level = levelOf(input);
    return progression.damage.filter((at) => level >= at).length;
  }
  function levelBenefits(input, role) {
    const level = levelOf(input);
    const p = progression;
    const ai = role === 'ai';
    if (level === 1) return [
      ai ? 'Choose your protocol and specialization' : 'Choose your signature and subclass',
      'Learn two level 1 ' + (ai ? 'programs' : 'abilities')
    ];
    const benefits = [];
    if (p.reserve.includes(level)) benefits.push('+1 maximum ' + (ai ? 'Bandwidth' : 'Focus'));
    if (p.learn.includes(level)) benefits.push('Learn one ' + (ai ? 'program' : 'ability'));
    if (p.path.includes(level)) benefits.push((ai ? 'Specialization' : 'Subclass') + (level === p.maxLevel ? ' capstone' : ' feature'));
    if (p.attribute.includes(level)) benefits.push('+5 to one attribute');
    if (p.damage.includes(level)) benefits.push('Damage bonus +' + levelDamage(level));
    if (p.skillUpgrades[level]) benefits.push(p.skillUpgrades[level]);
    if(!ai&&level%5===0)benefits.push('+1 Trained skill slot');
    if (p.train.includes(level)) benefits.push('Train one skill');
    return benefits;
  }
const qualities=['Crude','Regular','Rare','Industrial','Military','Archeo-tech'];
  function reprice(price,grade){return Math.round(price*([.6,1,1.5,1.85,2.25,4][qualities.indexOf(grade)]??1))}
  function hasBody(c){return c.role!=='ai'||Boolean(String(c.operatorBody??'').trim())}
  function deployment(c){return c.deployment==='field'&&hasBody(c)?'field':'station'}
  function cleanAwardChoices(raw,role,rank){
    const selections={};
    for(const lv of progression.attribute){
      const val=raw?.[lv];if(Object.hasOwn(scores[role],val)||val==='Recorded')selections[lv]=val;
      else if(raw==null&&rank>=lv)selections[lv]='Recorded';
    }
    return selections;
  }
  function advance(c,newRank,next){
    const rank=levelOf(newRank),prior=cleanAwardChoices(c.advancement,c.role,c.rank);
    const chosen=cleanAwardChoices(next??prior,c.role,rank),out={...c.scores};
    for(const lv of progression.attribute){
      if(prior[lv]==='Recorded')chosen[lv]='Recorded';
      if(lv<=c.rank&&Object.hasOwn(out,prior[lv]))out[prior[lv]]-=5;
      if(lv<=rank&&Object.hasOwn(out,chosen[lv]))out[chosen[lv]]+=5;
    }
    for(const k of Object.keys(out))if(out[k]<0||out[k]>100||(out[k]>progression.attributeCap&&out[k]>c.scores[k]))throw Error('Choose an attribute that can receive the full five points.');
    return {rank,scores:out,advancement:chosen};
  }
  function anchor(c,klass,over=c.resourceOverrides){
    const clean=resourceOverrides(over),natural=limits({...c,resourceOverrides:null},klass);
    if(clean.health!=null&&clean.healthAt==null)clean.healthAt=natural[c.role==='ai'?'integrity':'vitality'];
    if(clean.reserve!=null&&clean.reserveAt==null)clean.reserveAt=natural[c.role==='ai'?'bandwidth':'focus'];
    return clean;
  }
  function bagOf(raw){if(!Array.isArray(raw))return [];return raw.filter(v=>v&&typeof v.name==='string'&&v.name.trim()&&qualities.includes(v.quality)&&Number.isSafeInteger(v.qty)&&v.qty>0).slice(0,1200).map(v=>({name:v.name.slice(0,90),quality:AstariRelics.has(v.name)?"Archeo-tech":v.quality==="Archeo-tech"?"Military":v.quality,qty:Math.min(999,v.qty),unit:clamp(integer(v.unit),0,999999)}))}
  function purchase(c,item,quality){
    if(!item||!['weapon','armor','gear'].includes(item.type)||!qualities.includes(quality))throw Error('Choose an equipment item and grade.');
    if(item.system.stockGrade==='Archeo-tech'||quality==='Archeo-tech')throw Error('Archeo-tech is recovered or awarded by the GM and cannot be purchased.');
    if(!AstariMarket.allowed(item).includes(quality))throw Error('Choose a valid grade for this item.');
    const unit=AstariMarket.price(item,quality),credits=c.credits??0;
    if(credits<unit)throw Error('The wallet needs '+(unit-credits)+' more Cr.');
    const supplies=bagOf(c.supplies),row=supplies.find(v=>v.name===item.name&&v.quality===quality&&v.unit===unit);
    if(row){if(row.qty>=999)throw Error('This stack is full.');row.qty++}else{if(supplies.length>=1200)throw Error('The inventory is full.');supplies.push({name:item.name,quality,qty:1,unit})}
    return {credits:credits-unit,supplies};
  }


  function resourceOverrides(values) {
    const limit = (value,min) => {
      const number = integer(value,null);
      return number===null ? null : clamp(number,min,resourceMaximum);
    };
    return {health:limit(values?.health,1),reserve:limit(values?.reserve,0),healthAt:limit(values?.healthAt,1),reserveAt:limit(values?.reserveAt,0),confidence:limit(values?.confidence,1)};
  }
  function resourceAfterEdit(current,priorMax,max,entered,health=false) {
    return clamp(integer(entered,health&&current===0?0:current+max-priorMax),0,max);
  }
  function limits(character, klass) {
    const ai = character.role === 'ai';
    const rank = levelOf(character.rank);
    const bonus = Math.floor(integer(character.scores[ai ? 'Resolve' : 'Body']) / 10);
    const custom = resourceOverrides(character.resourceOverrides);
    const naturalHealth=klass.health+bonus+progression.healthPerLevel*(rank-1);
    const naturalReserve=klass.reserve+progression.reserve.filter(at=>rank>=at).length;
    const health=custom.health==null?naturalHealth:clamp(custom.health+naturalHealth-(custom.healthAt??naturalHealth),1,resourceMaximum);
    const reserve=custom.reserve==null?naturalReserve:clamp(custom.reserve+naturalReserve-(custom.reserveAt??naturalReserve),0,resourceMaximum);
    return ai ? {integrity:health, bandwidth:reserve, trace:3} :
      {vitality:health, focus:reserve, confidence:custom.confidence??3, wounds:3, armor:resourceMaximum};
  }
  return {slotsFor,ranks,rankCounts,rankSummary,rankConflict,rankSlots,attributes, scores, progression, clamp, integer, target, result, wins, damage, roll, levelOf, levelDamage, levelBenefits,
    limits,resourceMaximum,resourceOverrides,resourceAfterEdit,qualities,reprice,hasBody,deployment,advance,cleanAwardChoices,anchor,bagOf,purchase};
})();


var AstariCampaign = (() => {
  const EP_SOURCE = 'astari-gemini.check';
  const modes = ['Companion','Overwatch','Isolated'];
  const noteKeys = ['abilities','gear','access','notes','host','backup','origin','contact'];
  const aims = new Set(['guns','firearms','melee','gunnery','pilot','pilotair','pilotground','pilotspace','pilotwater','pilotexotic']);
  const pools = {Body:'Vigor',Reflex:'Vigor',Mind:'Insight',Will:'Moxie',Presence:'Moxie',
    Compute:'Insight',Control:'Vigor',Resolve:'Moxie',Interface:'Moxie'};
  const tiers = ['Double superior failure','Superior failure','Failure','Success','Superior success',
    'Double superior success','Critical failure','Critical success','Automatic failure','Automatic success'];
  const base = GeminiGame;
  const isRecord = (value) => value && typeof value === 'object' && !Array.isArray(value);
  const shortText = (value, max) => typeof value === 'string' ? value.slice(0,max) : '';
  const newId = () => globalThis.crypto?.randomUUID?.() || ('gemini-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2));
  const validId = value => typeof value === 'string' && /^[a-zA-Z0-9-]{1,72}$/.test(value);
  const maxArtworkLength = 240000;
  const embeddedArtwork = value => value.length <= maxArtworkLength &&
    /^data:image\/(?:webp|jpeg|png);base64,[a-zA-Z0-9+/]+={0,2}$/.test(value);

  function hostedArtwork(value) {
    if (typeof value !== 'string') return '';
    const text = value.trim();
    if (text.length > 8192 || !/^https?:\/\//i.test(text) || /[\u0000-\u001f\u007f\\]/.test(text) || !URL.canParse(text)) return '';
    const url = new URL(text);
    return url.username || url.password || url.href.length>8192 ? '' : url.href;
  }

  function normalizePowers(list,role) {
    const kind=role==='ai'?'program':'ability',out=[],seen=new Set();
    for(const row of Array.isArray(list)?list:[]){
      if(!row||row.type!==kind||typeof row.name!=='string'||!row.name.trim())continue;
      const a=row.system||{},name=shortText(row.name.trim(),100),classId=shortText(a.classId,80);
      const key=[kind,classId,name].join('|');if(seen.has(key))continue;seen.add(key);
      out.push({name,type:kind,system:{classId,level:base.levelOf(a.level),cost:base.clamp(base.integer(a.cost),0,99),
        skill:shortText(a.skill,60),timing:shortText(a.timing,80)||(role==='ai'?'Operation':'Action'),
        description:shortText(a.description,4000)}});
    }return out;
  }
  function profiles(data) {
    const classes = new Map(data.classes.map((entry) => [entry.id,entry]));
    const chooseClass = (role,id) => {
      const key=role==='ai'&&id==='rescue-marshal'?'rescue-marshal-ai':id;
      return classes.get(key)?.role===role?classes.get(key):data.classes.find(entry=>entry.role===role&&!entry.legacy);
    };
    function normalizeWeapon(raw,role) {
      const artwork = typeof raw.img === 'string' ? raw.img : '';
      return {
        ...Object.fromEntries(Object.entries({mag:100,ammo:100,reloads:100,targetCap:100}).filter(([k])=>raw[k]!=null).map(([k,m])=>[k,base.clamp(base.integer(raw[k]),k==='targetCap'?1:0,m)])),
        ...Object.fromEntries(['manual','neural','disabled'].filter(k=>typeof raw[k]==='boolean').map(k=>[k,raw[k]])),
        id:validId(raw.id) ? raw.id : newId(),
        ...(['Left arm','Right arm','Actuators'].includes(raw.site)?{site:raw.site}:{}),
        ...Object.fromEntries(Object.entries({description:4000,requirement:4000,tags:300,department:4000}).filter(([key])=>typeof raw[key]==='string').map(([key,limit])=>[key,shortText(raw[key],limit)])),
        ...(raw.quantity!=null?{quantity:base.clamp(base.integer(raw.quantity,1),0,999)}:{}),
        ...(base.qualities.includes(raw.stockGrade)?{stockGrade:raw.stockGrade}:{}),
        name:shortText(raw.name,90).trim() || 'Custom weapon',
        skill:data.skills[role].some(skill=>skill.name===raw.skill) ? raw.skill : role==='ai'?'Gunnery':'Firearms',
        range:shortText(raw.range,50).trim() || 'Near',
        quality:AstariRelics.has(raw.name)?"Archeo-tech":raw.quality==="Archeo-tech"?"Military":base.qualities.includes(raw.quality)?raw.quality:"Regular",cost:base.clamp(base.integer(raw.cost),0,999999),
        base:base.clamp(base.integer(raw.base,4),0,100),
        damageDice:AstariDamage.pattern.test(raw.damageDice)?raw.damageDice:AstariDamage.formula(raw.base),
        damageType:AstariDamage.types.includes(raw.damageType)?raw.damageType:raw.neural?'Neural':data.catalog.find(i=>i.type==='weapon'&&i.name===raw.name)?.system.damageType||'Piercing',
        pierce:base.clamp(base.integer(raw.pierce),0,20),
        img:embeddedArtwork(artwork) ? artwork : hostedArtwork(artwork)||(/^(?:[\w% .-]+\/)+[\w% ().-]+\.(?:webp|png|jpe?g|gif|svg)$/i.test(artwork)&&!artwork.split('/').includes('..')?artwork:'')
      };
    }
    function normalize(raw) {
      if (!isRecord(raw) || !['crew','ai'].includes(raw.role)) throw new Error('A profile is missing a valid Operator or AI role.');
      const role = raw.role;
      const klass = chooseClass(role,raw.classId);
      const character = {
        id:validId(raw.id) ? raw.id : newId(),
        name:shortText(raw.name,90),
        appearance:normalizeAppearance(raw.appearance,role),
        appearancePresets:normalizePresets(raw.appearancePresets,role),
        ...(typeof raw.portrait==='string'&&embeddedArtwork(raw.portrait)?{portrait:raw.portrait}:{}),
        role, classId:klass.id, path:klass.paths.includes(raw.path) ? raw.path : klass.paths[0],
        rank:base.levelOf(raw.rank),...( ['field','overseer','auto'].includes(raw.duty)?{duty:raw.duty}:{} ),
        operatorBody:shortText(raw.operatorBody,90).trim(),deployment:base.deployment({...raw,role}),advancement:base.cleanAwardChoices(raw.advancement,role,base.levelOf(raw.rank)),activeStim:role==='crew'&&raw.activeStimRounds!==0?AstariField.active(raw.activeStim):'',activeStimRounds:role==='crew'&&AstariField.active(raw.activeStim)?base.clamp(base.integer(raw.activeStimRounds??AstariField.byName.get(raw.activeStim).rounds),0,AstariField.byName.get(raw.activeStim).rounds):0,supplies:base.bagOf(raw.supplies),bank:raw.bank?.card?AstariFinance.account(raw.bank):{},
        ...(typeof raw.embodiment==='string'?{embodiment:raw.embodiment.trim().slice(0,70)}:{}),fleet:cleanFleet(raw.fleet),credits:Math.max(0,base.integer(raw.credits,0)),
        scores:Object.fromEntries(Object.entries(base.scores[role]).map(([key,defaultValue]) =>
          [key,base.clamp(base.integer(raw.scores?.[key],defaultValue),0,100)])),
        skills:Object.fromEntries(data.skills[role].map(({name}) => {
          const tier = base.integer(raw.skills?.[name]);
          return [name,base.ranks.includes(tier) ? tier : 0];
        })),
        resources:{}, temporaryHP:normalizeBuffer(raw.temporaryHP), resourceOverrides:base.resourceOverrides(raw.resourceOverrides),
        pins:Tactical.pins(raw.pins),shellBay:Tactical.bay(role==='ai'?raw.shellBay:null),
        wornRating:role==='crew'&&raw.wornRating!=null?base.clamp(base.integer(raw.wornRating),0,20):null,
        loadout:{placements:(Array.isArray(raw.loadout?.placements)?raw.loadout.placements:[]).filter(r=>r&&typeof r.name==='string'&&['Archeo-tech',...base.qualities].includes(r.quality)&&bodyAreas.includes(r.site)).slice(0,100).map(r=>({name:shortText(r.name,90),quality:r.quality,site:r.site})),...(Array.isArray(raw.loadout?.installations)?{installations:raw.loadout.installations.filter(r=>r&&typeof r.name==='string'&&['Archeo-tech',...base.qualities].includes(r.quality)&&[...bodyAreas,...systemAreas,'Arms','Legs'].includes(r.site)).slice(0,100).map(r=>({name:shortText(r.name,90),quality:r.quality,site:r.site}))}:{}),armor:raw.loadout?.armor&&typeof raw.loadout.armor.name==='string'?{name:shortText(raw.loadout.armor.name,90),quality:['Archeo-tech',...base.qualities].includes(raw.loadout.armor.quality)?raw.loadout.armor.quality:'Regular'}:null},
        augmentationSites:Object.fromEntries(Object.entries(raw.augmentationSites||{}).filter(([name,site])=>name.length<=90&&['Unassigned','Arms','Legs',...bodyAreas,...systemAreas].includes(site))),
        mode:modes.includes(raw.mode) ? raw.mode : 'Overwatch', weapons:[]
      };
      const ids = new Set();
      for (const entry of Array.isArray(raw.weapons) ? raw.weapons.filter(isRecord) : []) {
        const weapon = normalizeWeapon(entry,role);
        if (ids.has(weapon.id)) weapon.id = newId();
        ids.add(weapon.id);
        character.weapons.push(weapon);
      }
      if(Array.isArray(raw.powers)) character.powers=normalizePowers(raw.powers,role);
      for (const key of noteKeys) character[key] = shortText(raw[key],['host','backup','origin','contact'].includes(key) ? 180 : 4000);
      character.resourceOverrides=base.anchor(character,klass);
      for (const [key,value] of Object.entries(base.limits(character,klass))) {
        const baseline = {wounds:0,confidence:1,armor:klass.armor,trace:0}[key] ?? value;
        character.resources[key] = base.clamp(base.integer(raw.resources?.[key],baseline),0,value);
      }
      return character;
    }
    function decode(raw) {
      if (!isRecord(raw) || raw.version !== 1 || !Array.isArray(raw.characters)) throw new Error('Choose an Astari Gemini character export.');
      return raw.characters.map(normalize);
    }
    return {classes,chooseClass,normalize,decode,normalizeWeapon};
  }

  // Foundry's d100 returns 100 for the Eclipse Phase face 00.
  function outcome(die, target, tier) {
    const face = base.integer(die,100);
    const raw = face===0 ? 100 : base.clamp(face,1,100);
    if (!Number.isFinite(target)) target = 0;
    const roll = raw % 100;
    if (!Number.isInteger(tier) || !tiers[tier]) {
      if (roll === 0) tier = 9;
      else if (roll === 99) tier = 8;
      else if (roll % 11 === 0) tier = roll <= target ? 7 : 6;
      else if (roll <= target) tier = roll > 66 ? 5 : roll > 33 ? 4 : 3;
      else tier = roll < 33 ? 0 : roll < 66 ? 1 : 2;
    }
    const degrees = ({3:1,4:2,5:3,7:3,9:3})[tier] ?? 0;
    return {roll,raw,target,tier,label:tiers[tier],degrees,success:degrees>0,critical:tier>=6};
  }

  function opposed(attacker, defender) {
    if (!attacker.success) return false;
    if (!defender?.success) return true;
    const priority = ({9:2,7:1})[attacker.tier] ?? 0;
    const opposing = ({9:2,7:1})[defender.tier] ?? 0;
    return priority === opposing ? attacker.roll > defender.roll : priority > opposing;
  }

  function intrusionOutcome(attack, defence, operation, security, before) {
    const minimum = operation === 'Seize' ? 2 : 1;
    const success = opposed(attack,defence) && attack.degrees >= minimum;
    const trace = base.clamp(before + (attack.tier === 8 ? 2 : !success || (operation === 'Seize' && security === 3) ? 1 : 0),0,3);
    return {success,trace,alarmed:before<2&&trace>=2,expelled:before<3&&trace===3,
      driveTurns:success&&operation==='Seize' ? attack.degrees-1 : 0};
  }

  function diceAdjustment({bonusDice,penaltyDice}={}) {
    const bonus = base.clamp(base.integer(bonusDice),0,2);
    const penalty = base.clamp(base.integer(penaltyDice),0,2);
    return {bonus,penalty,net:bonus-penalty};
  }

  const eclipsePriority = [2,3,4,5,6,7,1,8,0,9];
  function choosePercentile(unitsFace,tensFaces,net,method,target) {
    const units = unitsFace%10;
    const tens = tensFaces.map(face=>(face%10)*10);
    const candidates = tens.map(value=>(value+units)||100);
    const quality = raw => {
      if (method!=='eclipse') return -raw;
      const result = outcome(raw,target);
      return eclipsePriority[result.tier]*100+(result.success?result.roll:0);
    };
    let kept = 0;
    for (let i=1;i<candidates.length;i++) {
      if (Math.sign(net)*(quality(candidates[i])-quality(candidates[kept]))>0) kept=i;
    }
    return {units,tens,candidates,kept};
  }

  const format = (value) => String(value).padStart(2,'0');
  return {EP_SOURCE,modes,noteKeys,pools,aims,profiles,newId,format,outcome,opposed,intrusionOutcome,diceAdjustment,choosePercentile,
    hostedArtwork,maxArtworkLength};
})();


(() => {
  'use strict';

  const model = window.AstariGemini;
  const fieldNames=new Set(AstariField.roster.map(item=>item.name));
  model.catalog=model.catalog.filter(item=>!fieldNames.has(item.name)).concat(AstariField.roster);
  document.getElementById('field-supply-reference').innerHTML='<ul>'+AstariField.roster.map(item=>'<li><b>'+item.name+'</b> · '+item.system.cost+' Cr. '+item.system.description+'</li>').join('')+'</ul>';
  for(const item of model.catalog){
    const st=item.system;
    if(item.name==='Medkit'){st.department='Medical';st.description='HP restored: 2 + degrees of success (Medicine). Use 1 Action at Engaged range and spend one of 3 kit uses. Once per recipient per scene.';}
    else if(medicalSupport[item.name]){
      const [kind,description]=medicalSupport[item.name];
      st.description=description;st.recoveryText=kind==='Recovery station'?'4 HP after a successful Medicine check during a rest; adjust the patient’s sheet.':kind+'; use with a treatment or First Aid.';
    } else if(st.department==='Medical'&&!AstariField.byName.has(item.name)){
      const hp=st.description.match(/restores? (\d+) Vitality/i);
      st.recoveryText=hp?hp[1]+' HP on a successful check; record it on the patient’s sheet.':'Rescue, life support or treatment support; see the effect for its benefit. No direct healing.';
      st.description=(hp?'HP restored: '+hp[1]+' on a successful check. ':'Medical support. ')+st.description;
    }
  }
model.classes=[{"id":"vanguard","name":"Vanguard","role":"crew","health":15,"reserve":4,"paths":["Bulwark","Breach Trooper","Heavy Gunner"],"trained":["Athletics","Brawl","Endure","Firearms","Melee","Notice","Command","EVA","Tactics","Rescue"],"armor":2,"features":{"Bulwark":[{"level":1,"name":"","text":"once per scene, use your Reaction to take a direct hit meant for an Engaged ally. Apply your own Armor where applicable. The ally remains in place."},{"level":3,"name":"","text":"reduce the redirected damage by 2 after Armor."},{"level":5,"name":"","text":"gain 1 Confidence if the redirected hit leaves you above 0 Vitality."},{"level":9,"name":"Shield Step","text":"When you redirect a hit with Bulwark, you can move up to 10 ft into Engaged range of the ally before taking it. You need a clear path."},{"level":13,"name":"Take Cover","text":"Once per scene after you redirect a hit, the protected ally can move 7 ft into cover immediately. Their Reaction stays available."},{"level":17,"name":"Reinforced Guard","text":"When Hold the Line grants Armor, a willing ally within Engaged of you also gains +1 Armor while they remain in range. This benefit ends with your Guard."},{"level":20,"name":"Last Line","text":"Once per job when up to three allies at Near would take damage from the same attack or hazard, use your Reaction and 2 Focus to reduce each ally's damage by 6 after Armor."}],"Breach Trooper":[{"level":1,"name":"","text":"if you move at least 10 ft before attacking at Near with a shotgun, treat partial cover as open."},{"level":3,"name":"","text":"your first shotgun hit each turn deals +1 damage if you moved at least 10 ft first."},{"level":5,"name":"","text":"once per scene, that hit also Dazes its target."},{"level":9,"name":"Shock Entry","text":"Once per scene after your shotgun hits with 2 degrees following a move of at least 10 ft, one other hostile creature within 7 ft of the target is Shaken if it can hear or see the breach."},{"level":13,"name":"Clear the Lane","text":"Your first qualifying shotgun attack after moving at least 10 ft in a scene treats reinforced cover as partial cover. Breach Trooper still treats ordinary partial cover as open."},{"level":17,"name":"Follow Through","text":"When your shotgun hit drops a target to 0 Vitality or Hull, move up to 10 ft immediately. Once per round."},{"level":20,"name":"Decisive Breach","text":"Once per job, spend 2 Focus when attacking with a shotgun after moving at least 10 ft. Make one attack against each of two targets within Near. Both shots must be available. Apply your level damage bonus to one hit."}],"Heavy Gunner":[{"level":1,"name":"Stable Platform","text":"Once per scene, ignore the Heavy penalty on a Burst attack after moving up to 10 ft on that turn. You can also take +10 once per scene on an Athletics test to anchor a heavy weapon or mount."},{"level":3,"name":"Fire Control","text":"Once per scene when your Burst hits with 2 degrees, the target is Slowed. A non-sapient mobile machine can be Slowed by the same effect."},{"level":5,"name":"Watch the Gap","text":"A Guard attack with a Burst weapon can use Burst. If you spend two shots and hit, give one willing ally who sees the attack +10 Aid on their next Firearms test against that target by the end of their next turn."},{"level":9,"name":"Controlled Sweep","text":"Once per scene when firing a Burst, choose one visible enemy within 10 ft of the target. On a hit that earns 2 degrees, the chosen enemy is Shaken."},{"level":13,"name":"Steady Mount","text":"Take +10 on your first Burst attack each scene when you have stayed in place since the start of your current turn or fire from a stable vehicle mount."},{"level":17,"name":"Reserve Feed","text":"Your first Burst each scene adds its normal +1 base damage while spending only one shot. At least one shot must be loaded."},{"level":20,"name":"Lock the Corridor","text":"Once per job, spend 2 Focus as an Action to fire a Burst and establish Guard on the same lane. On a hit the target is Slowed. The later Guard attack spends its own ammunition and Reaction."}]}},{"id":"operative","name":"Operative","role":"crew","health":10,"reserve":5,"paths":["Infiltrator","Blade Ghost","Recon Scout"],"trained":["Stealth","Sleight","Firearms","Melee","Deceive","Investigation","Intrusion","Security","Tracking"],"armor":1,"features":{"Infiltrator":[{"level":1,"name":"","text":"once per scene, take +10 on a Deceive test when impersonating a role you have prepared."},{"level":3,"name":"","text":"a successful impersonation with 2 degrees also gets an incidental credential or escort that the fooled NPC could legitimately provide."},{"level":5,"name":"","text":"once per job, prepare a second plausible identity during a breather, with ordinary props sourced from the location."},{"level":9,"name":"Cover Story","text":"Once per scene when your prepared impersonation succeeds, one willing ally posing as your escort gets +10 Aid on the next related Deceive or Influence test that scene."},{"level":13,"name":"Credential Audit","text":"On 2 degrees with Investigation or Deceive, ask which person can provide one real permission you need. The GM names the contact and the needed proof."},{"level":17,"name":"Keep the Cover","text":"Once per scene, reroll a failed Deceive test that would expose your prepared identity. Use the second result."},{"level":20,"name":"Open the Door","text":"Once per job, after you succeed on Deceive with 2 degrees against a person who can authorize passage, your party can pass one checkpoint under that identity. Physical searches can still expose concealed objects."}],"Blade Ghost":[{"level":1,"name":"","text":"once per scene, a Melee hit from Hidden deals +2 damage."},{"level":3,"name":"","text":"that hit has Pierce 2."},{"level":5,"name":"","text":"it also Dazes the target if the hit earns at least 2 degrees."},{"level":9,"name":"In and Out","text":"After a Melee attack from Hidden hits, you may move up to 7 ft into available concealment. Once per scene."},{"level":13,"name":"Silent Takedown","text":"When a Melee hit from Hidden drops a non-boss enemy to 0, take +10 on your next Hide test that scene if no observer has a clear line of sight to you."},{"level":17,"name":"Blade Cover","text":"Once per scene when a creature attacks an Engaged ally and you are Hidden from that attacker, use a Reaction and 1 Focus to make a legal Melee attack. Roll it after their attack resolves."},{"level":20,"name":"Ghost Cut","text":"Once per job, spend 2 Focus when you make a Melee attack from Hidden. On a hit gain Pierce 3, deal +3 damage, and Daze the target. At 2 degrees the target is also Exposed."}],"Recon Scout":[{"level":1,"name":"Survey Route","text":"Once per scene take +10 on Notice, Investigation or Survival to find a concealed approach or identify a visible trap. On success say which approach you report to the crew."},{"level":3,"name":"Field Report","text":"After you use Survey Route successfully, give one willing ally +10 Aid on a related Stealth, Notice or Survival test before the scene ends."},{"level":5,"name":"Quiet Checkpoint","text":"Once per scene when you successfully Hide, choose a willing Engaged ally with concealment. They get +10 Aid on their next Hide test before your next turn ends."},{"level":9,"name":"Read the Ambush","text":"If you succeed on Notice to identify an ambush, warn one ally who can hear you. That ally gains +10 Aid on their first defense or movement test against it."},{"level":13,"name":"Route Memory","text":"When you retrace a path you personally surveyed, once per scene reroll a failed Survival or Stealth test caused by an obstacle on that path. Use the second result."},{"level":17,"name":"Clear a Way","text":"Once per scene after you find a safe route with Notice or Survival, choose up to two willing allies. Each gets +10 Aid on their first test to use the route that scene."},{"level":20,"name":"Undetected Entry","text":"Once per job, roll Stealth for an approach you have surveyed. On 2 degrees, up to three willing allies behind you can use your result against the same observers until they separate, attack or leave concealment."}]}},{"id":"ace","name":"Ace","role":"crew","health":11,"reserve":5,"paths":["Courier","Interceptor","Rescue Pilot"],"trained":["Pilot","Firearms","Notice","Athletics","Survival","Engineering","Discipline","EVA","Navigation","Remote Handling"],"armor":1,"features":{"Courier":[{"level":1,"name":"","text":"add 7 ft to your Move while wearing a working Sealed Suit with thrusters. Add 1 band to your vehicle’s maximum Move when personally at the helm."},{"level":3,"name":"","text":"once per scene, a successful risky Pilot test bypasses one obstacle without using extra Move."},{"level":5,"name":"","text":"after a favorable opposed Pilot result in a chase, you can open or close one additional band once per scene."},{"level":9,"name":"Traffic Line","text":"Once per scene when you pass an obstacle with Pilot, one following ally who receives your route gets +10 Aid on their next Pilot test to pass the same obstacle."},{"level":13,"name":"Hold the Course","text":"After a successfully contested Pilot move in your vehicle, use a Reaction and 1 Focus to reduce collision damage to your craft by 3 before the start of your next turn."},{"level":17,"name":"Carry Them Through","text":"Once per scene when you safely pass a hazard while towing a compatible asset, the asset passes the same hazard and remains on your tow line."},{"level":20,"name":"Run the Blockade","text":"Once per job as part of your Move, spend 2 Focus and make a Pilot test to cross a contested route. On 2 degrees, advance three bands and pick one linked friendly craft that can use the passage on its next turn with +15 Aid."}],"Interceptor":[{"level":1,"name":"","text":"take +10 on your first Firearms attack each scene after moving at least 10 ft or steering a craft one band."},{"level":3,"name":"","text":"your mounted weapon hits have Pierce 1."},{"level":5,"name":"","text":"once per scene, a successful attack with a mounted weapon also Slows a moving vehicle until its pilot’s next turn ends. A vehicle’s reduced Move is rounded down to a minimum of one band."},{"level":9,"name":"Vector Fire","text":"Once per scene when you hit with a mounted weapon after moving a band, expose one weakness in the target's flight path. A willing ally you can contact gets +10 Aid on their next attack against that vehicle before your next turn ends."},{"level":13,"name":"Close Pursuit","text":"Once per round after winning opposed Pilot in a chase, your mounted weapon attack on that quarry gains +10 until your turn ends."},{"level":17,"name":"Controlled Burst","text":"On your first successful mounted weapon hit in a scene, deal +2 damage if you moved at least one band this turn."},{"level":20,"name":"Clean Intercept","text":"Once per job when a vehicle you can reach in one band would escape pursuit at Distant, spend a Reaction and 2 Focus and oppose Pilot. On a win close one band and make one legal mounted weapon attack if that mount has yet to fire this round."}],"Rescue Pilot":[{"level":1,"name":"Secure the Pickup","text":"Once per scene take +10 on Pilot to approach a stranded target or dock at a damaged airlock. On success name a safe point where rescuers can work."},{"level":3,"name":"Tractor Line","text":"Once per scene after a successful Pilot test at Engaged docking distance, tow one compatible disabled craft with a working coupling. While towing, your vehicle Move is reduced by one band, minimum one."},{"level":5,"name":"Brace the Passengers","text":"When your piloted vehicle takes collision damage, once per scene use a Reaction and 1 Focus to reduce the final damage by 3. Every passenger in a secured seat remains seated."},{"level":9,"name":"Tight Landing","text":"When using Secure the Pickup, a success with 2 degrees grants your craft partial cover from one announced direction until it next moves."},{"level":13,"name":"Get Them Aboard","text":"Once per scene, on a successful docking Pilot test, one willing adjacent character can board using their Reaction if the hatch is open and the transfer is safe."},{"level":17,"name":"Rescue Under Fire","text":"Once per scene, during your Move, spend 1 Focus to steer one band to a willing distressed craft before your normal movement. Apply any hazard test and follow normal towing limits."},{"level":20,"name":"Bring Them Home","text":"Once per job when a collision would disable your craft, use a Reaction and 2 Focus and roll Pilot. On success end with 1 Hull and complete one safe docking or landing if a reachable place exists."}]}},{"id":"engineer","name":"Engineer","role":"crew","health":11,"reserve":5,"paths":["Dronewright","Saboteur","Systems Architect","Drydock Rigger"],"trained":["Engineering","Intrusion","Science","Investigation","Notice","Firearms","Pilot","Fabrication","Demolitions"],"armor":1,"features":{"Dronewright":[{"level":1,"name":"","text":"you may recover 2 Hull on an owned drone when first deploying it each scene."},{"level":3,"name":"","text":"you may move one linked owned drone up to 10 ft once per round for free. This movement counts against that drone’s Move if it is driven in that round."},{"level":5,"name":"","text":"once per scene, add +2 damage to an attack you make while driving your owned drone."},{"level":9,"name":"Recovery Clamp","text":"Once per scene, an owned drone you Drive can use its action to move an Engaged unattended object of up to 40 kg into its cargo hold or to an adjacent square."},{"level":13,"name":"Remote Repair","text":"You can use Field Repair at the separation between an owned drone and its target if that drone is Engaged and has tools. Spend your Action and resource, and use the drone’s action for the round."},{"level":17,"name":"Armored Housing","text":"One owned drone you maintain during a safe rest has +1 maximum Hull per Engineer level from 17 through 20 and +1 Armor until you prepare a different drone."},{"level":20,"name":"Field Rebuild","text":"Once per job, spend an Action and 3 Focus with a Tool Kit at Engaged to bring one recoverable disabled drone to half its maximum Hull, rounded up. It becomes available to Drive on a later turn."}],"Saboteur":[{"level":1,"name":"","text":"ignore 1 point of Trace gained from one hack you attempted over a hardline each scene."},{"level":3,"name":"","text":"once per scene when Command toggles a device off, you may delay its own audible or visible fault alarm until the end of your next turn. Network Trace still uses its rules."},{"level":5,"name":"","text":"on one hardline hack per scene, treat Security as one tier lower to a minimum of 0."},{"level":9,"name":"Read the Wiring","text":"After a successful Engineering or Science test to identify a device's functions, learn one local service port and one non-destructive shutdown method, if available."},{"level":13,"name":"Quiet Reset","text":"Once per scene when you clear a device's network lockout using its authorized reset, grant +10 Aid to the next ally who hacks that device before the scene ends."},{"level":17,"name":"Isolate the Fault","text":"When Purge Cable succeeds, one connected ally may immediately choose to disconnect a second nearby device they own as a free action. The ally chooses its reconnection."},{"level":20,"name":"Take the Grid","text":"Once per job, spend 3 Focus and an Action at a physically reachable controller you have authorized access to or a foothold on. On a successful Engineering test at its Security modifier, power down up to three connected non-critical fixtures until the end of your next turn."}],"Systems Architect":[{"level":1,"name":"Reinforce a Position","text":"Once per scene, spend an Action with a Tool Kit at Engaged to improve an existing piece of partial cover to reinforced cover. It lasts until the scene ends or the cover is destroyed."},{"level":3,"name":"Safe Route","text":"During a breather place one working Comms Relay or Hardline Spool you own. The next ally to use that route for an authorized system check takes +10 Aid that scene."},{"level":5,"name":"Spare Power","text":"Once per scene take +10 on Engineering to restore ordinary power to one small room, terminal or lift. Existing access restrictions still apply."},{"level":9,"name":"Hardened Panel","text":"Once per scene as an Action, use a Tool Kit at an authorized device to increase its Security by one tier, maximum 3, until the end of your next turn."},{"level":13,"name":"Rapid Reinforcement","text":"Using Reinforce a Position can also repair a small damaged section of the cover if you have enough material nearby. One ally behind it can stand from prone as a free action."},{"level":17,"name":"Redundant Feed","text":"Spend an Action and 1 Focus at a powered core you own. A willing AI using it can recover 2 Integrity once per scene, up to their maximum."},{"level":20,"name":"Emergency Grid","text":"Once per job, spend an Action and 3 Focus at a powered control with a Tool Kit. On a successful Engineering test, restore service to one room for one scene and set up one working authorized comms route through it."}],"Drydock Rigger":[{"level":1,"name":"Drydock Rigger","text":"Once per scene gain +10 on Engineering to fabricate a replacement ship fitting."},{"level":5,"name":"Relay instruction","text":"On a success, an ally gains a bonus die on their next check toward the same objective."},{"level":13,"name":"Split watch","text":"Relay instruction can benefit a second ally."},{"level":20,"name":"Emergency watch","text":"Once per job, reroll a failed check to fabricate a replacement ship fitting."}]}},{"id":"field-medic","name":"Field Medic","role":"crew","health":11,"reserve":5,"paths":["Trauma Surgeon","Biohacker","Hazard Medic"],"trained":["Medicine","Science","Empathy","Endure","Discipline","Notice","Firearms","Triage"],"armor":1,"features":{"Trauma Surgeon":[{"level":1,"name":"","text":"once per scene, use a Reaction to attempt First Aid when an Engaged ally becomes Downed. Use a Medkit."},{"level":3,"name":"","text":"heal 2 more Vitality if the target was Downed."},{"level":5,"name":"","text":"a target revived by this Reaction can stand immediately and move up to 7 ft to a reachable point."},{"level":9,"name":"Triage Judgment","text":"When you attempt First Aid on a Downed ally, take +10 to Medicine. This applies whether you spend an Action or use your subclass Reaction."},{"level":13,"name":"Move the Casualty","text":"After your First Aid stabilizes or revives an ally, you may move them up to 7 ft into nearby cover with their agreement. Apply normal carry and route limits."},{"level":17,"name":"Second Intervention","text":"Once per scene, you can give one ally a second use of First Aid in that scene. Spend the normal Action and Medkit use."},{"level":20,"name":"Emergency Theatre","text":"Once per job, spend an Action, 2 Focus and one Medkit use at Engaged. Restore 10 Vitality to one living ally at 0 Vitality and let them stand. They still need a free route to move."}],"Biohacker":[{"level":1,"name":"","text":"once per scene, end Slowed on an ally you heal."},{"level":3,"name":"","text":"when you succeed on a Medicine test to diagnose a toxin, prepare one dose of protection that gives +15 Aid on the recipient’s next Endure test against it that scene."},{"level":5,"name":"","text":"you may divide that protection into two doses for two recipients."},{"level":9,"name":"Exposure Trial","text":"After successful Medicine to identify a hazard, one willing ally you can reach gets +10 Aid on their next Endure test against that hazard before the scene ends."},{"level":13,"name":"Precise Dose","text":"When you use Stimulant, choose Endure, Athletics or Discipline for its Aid. The ally can spend it on that chosen test by the end of their next turn."},{"level":17,"name":"Second Sample","text":"When a toxic exposure forces Endure, once per scene a willing ally you can treat with a Medkit may reroll their failed test. Spend your Reaction and one Medkit use. They keep the reroll."},{"level":20,"name":"Adaptive Treatment","text":"Once per job, spend an Action and 2 Focus to treat up to two willing Engaged allies. Each restores 6 Vitality and ends one condition caused by the biological hazard you already diagnosed."}],"Hazard Medic":[{"level":1,"name":"Rapid Assessment","text":"Once per scene take +10 on Medicine or Science to identify a visible environmental danger or the quickest way to protect someone from it."},{"level":3,"name":"Pressure Seal","text":"Once per scene use an Action and a Medkit use at Engaged to seal a damaged Sealed Suit. The suit resumes protection if it has oxygen left."},{"level":5,"name":"Working in Danger","text":"Once per scene when applying First Aid inside an environmental hazard, give a willing recipient +10 Aid on their next Endure test against that hazard."},{"level":9,"name":"Exposure Kit","text":"Once per scene before a living ally at Engaged takes damage from fire or radiation, use a Reaction, 1 Focus and supplies to reduce that damage by 3 after Armor."},{"level":13,"name":"Evacuation Check","text":"If you succeed on Medicine to assess an unprotected casualty in a dangerous area, give one willing ally +15 Aid on a related rescue movement or treatment test that scene."},{"level":17,"name":"Field Shelter","text":"Once per scene, spend an Action, 1 Focus and one Medkit use to set up a protective barrier at Engaged with appropriate supplies. One patient using it reduces incoming environmental damage by 3 until your next turn ends."},{"level":20,"name":"Mass Decontamination","text":"Once per job, spend 2 Focus and two Medkit uses at a safe treatment point. In five minutes treat up to three willing allies, restore 6 Vitality to each and clear one effect from radiation or toxins you can treat."}]}},{"id":"envoy","name":"Envoy","role":"crew","health":10,"reserve":5,"paths":["Commander","Diplomat","Fixer"],"trained":["Command","Empathy","Influence","Deceive","Streetwise","Discipline","Notice","Tactics","Protocol"],"armor":1,"features":{"Commander":[{"level":1,"name":"","text":"once per scene when a Command test succeeds under pressure, one willing ally who heard you gains 1 Confidence."},{"level":3,"name":"","text":"one Help action can give +10 Aid to two different allies for the same objective."},{"level":5,"name":"","text":"once per scene, one successful ally attack using your Aid gains one degree, to a maximum of 3."},{"level":9,"name":"Common Signal","text":"Once per scene, when granting Help, one recipient may move up to 7 ft using their Reaction before attempting the task. The recipient must have a clear path."},{"level":13,"name":"Confident Advance","text":"One willing ally using your Commander's Confidence grant can also stand from prone without spending Move at the start of their next turn."},{"level":17,"name":"Hold Together","text":"Once per scene, when a willing ally within comms becomes Shaken, use a Reaction and 1 Focus to clear Shaken or give them 1 Confidence."},{"level":20,"name":"Unified Push","text":"Once per job spend an Action and 2 Focus. Give up to three willing allies who can hear you +15 Aid on one attack or movement test each before the end of their next turn. Each ally can choose to spend their Reaction to move 7 ft now."}],"Diplomat":[{"level":1,"name":"","text":"once per scene when you present credible leverage, gain +10 on one Influence test."},{"level":3,"name":"","text":"with 2 degrees on an Influence success, ask for a practical concession in addition to the original agreement, such as a window of safe passage. It must be within the NPC’s authority."},{"level":5,"name":"","text":"once per job after a favorable bargain, name a contact to act as guarantor if they consent."},{"level":9,"name":"State the Terms","text":"After a successful bargain with 2 degrees, ask which one party could undermine the agreement and what they would gain from it."},{"level":13,"name":"Reciprocity","text":"Once per scene when an NPC who benefited from your help negotiates with you, take +10 on Influence. Say what the benefit was."},{"level":17,"name":"Intervene","text":"Once per scene, use a Reaction and 1 Focus to give a willing ally who can hear you +10 Aid before an opposed Influence or Empathy test if you can credibly enter the conversation."},{"level":20,"name":"Formal Accord","text":"Once per job, spend 2 Focus and make an opposed Influence test while two consenting NPC representatives negotiate. On a win, settle one specific term both sides can carry out and name a way for the crew to verify it."}],"Fixer":[{"level":1,"name":"Find a Supplier","text":"Once per scene take +10 on Streetwise to locate equipment, transport or a contact in a settled area. You still pay the stated cost or negotiate the favor."},{"level":3,"name":"Call In a Lead","text":"Once per job, ask a willing contact for one local lead about a particular buyer, access credential or safe meeting place. The GM states what they want in return before you accept."},{"level":5,"name":"Trade Fairly","text":"Once per job on 2 degrees with Influence during a fair transaction, reduce the price of one permitted item by 20 percent, rounded down to whole credits."},{"level":9,"name":"Arrange a Pickup","text":"Once per scene, after you coordinate with a willing contact reachable by comms, give one ally +10 Aid on the next Pilot, Influence or Streetwise test to carry out the pickup that scene."},{"level":13,"name":"Check the Chain","text":"After a successful Investigation or Streetwise test, ask which one intermediary actually controls the shipment, document or meeting requested."},{"level":17,"name":"Secure a Return","text":"Once per job after you keep an agreed promise to a contact, that contact can arrange one temporary shelter or authorized relay for the crew if they have access to it."},{"level":20,"name":"Call the Network","text":"Once per job with working comms, spend 2 Focus and roll Streetwise. A success secures one available favor from a willing contact such as a ride, common repair or introduction. The crew must still reach it and meet the agreed price."}]}},{"id":"technomancer","name":"Technomancer","role":"crew","health":10,"reserve":6,"paths":["Circuit Mage","Storm Smith","Wardcrafter"],"trained":["Channel","Intrusion","Engineering","Science","Investigation","Notice","Discipline","Attunement","Warding"],"armor":1,"features":{"Circuit Mage":[{"level":1,"name":"","text":"add 1 Focus to the cost of a hack against a visible physical port within Near to create a hardline for that attempt."},{"level":3,"name":"","text":"once per scene, reroll a failed Intrusion test before applying Trace and use the second result."},{"level":5,"name":"","text":"once per scene, treat a hack’s Security as one tier lower, minimum 0."},{"level":9,"name":"Shared Line","text":"Once per scene when you create a hardline with Circuit Mage, an Engaged willing AI may spend its next Operation using the same route before the end of your next turn if both endpoints remain in view."},{"level":13,"name":"Trace Readout","text":"On a Breach success with 2 degrees, ask which connected device would relay the first alarm and how it is powered. Follow the same intrusion procedure if you target the alarm device."},{"level":17,"name":"Careful Override","text":"Once per scene on declaring a hardline Command, spend 1 additional Focus to ignore the first point of Trace that roll would add."},{"level":20,"name":"Master Override","text":"Once per job, use an Action and 3 Focus to attempt a normal hack through a visible Near port as a hardline. On a successful Command with 2 degrees, use a second available utility output on the same device."}],"Storm Smith":[{"level":1,"name":"","text":"when one of your damaging technomancy attacks earns 2 degrees against a powered device or a creature relying on smart gear, the target is also Jammed."},{"level":3,"name":"","text":"your first damaging technomancy attack each scene has Pierce 2."},{"level":5,"name":"","text":"once per scene when that attack hits, deal 3 energy damage to a second target within 10 ft of the first. Apply Armor."},{"level":9,"name":"Ground the Arc","text":"Once per scene after an energy attack you cast hits a powered target, reduce damage from the next energy hazard affecting you by 2 before your next turn ends."},{"level":13,"name":"Calculated Surge","text":"Once per scene, declare before casting one damaging technomancy attack. Give it +10 to hit against one powered target."},{"level":17,"name":"Cascade","text":"If a Storm Smith secondary energy hit would disable a powered fixture, you may instead leave it active and Jam it. Once per scene."},{"level":20,"name":"Directed Storm","text":"Once per job, spend 3 Focus and make one Channel attack for 8 base energy damage against a powered target at Far. On a hit, up to two powered secondaries within 10 ft of it take 4 energy damage subject to Armor."}],"Wardcrafter":[{"level":1,"name":"Inscribed Barrier","text":"Once per scene, as an Action, spend 1 Focus to give one willing visible Near ally partial cover from one named direction until your next turn starts."},{"level":3,"name":"Ward Sense","text":"Once per scene take +10 on a Channel or Science test to understand a nearby arcane barrier or power surge."},{"level":5,"name":"Refresh the Ward","text":"If the ally protected by Inscribed Barrier is hit, use a Reaction and 1 Focus to reduce the damage by 2 after Armor. This ends your barrier."},{"level":9,"name":"Set the Angle","text":"When placing Inscribed Barrier, choose a second direction the ally may defend against instead. They can select one of the two directions before each attack is rolled."},{"level":13,"name":"Grounded Circuit","text":"Once per scene, use an Action and 1 Focus to shield one working visible authorized controller at Near. Its next hostile hacker takes −10 before your next turn ends."},{"level":17,"name":"Renewed Shield","text":"You can place Inscribed Barrier twice per scene. Each requires its own Action and Focus, and placing another ends your earlier barrier."},{"level":20,"name":"Ring Ward","text":"Once per job use an Action and 3 Focus to mark an accessible point at Near. Up to three named willing allies inside 10 ft of it get partial cover from attacks crossing the boundary until the start of your next turn. Existing stronger cover takes priority."}]}},{"id":"void-adept","name":"Void Adept","role":"crew","health":10,"reserve":6,"paths":["Gravitist","Star Oracle","Mindwalker"],"trained":["Channel","Discipline","Science","Notice","Survival","Empathy","Melee","Navigation","Attunement","Anchor Sense"],"armor":1,"features":{"Gravitist":[{"level":1,"name":"","text":"increase the forced movement from your gravity powers by up to 7 ft."},{"level":3,"name":"","text":"once per scene when a gravity power succeeds, give one willing participant it affects +10 Aid on a related Athletics or Pilot test by the end of their next turn."},{"level":5,"name":"","text":"once per scene reduce a gravity power’s Focus cost by 1, minimum 0."},{"level":9,"name":"Set Your Feet","text":"Once per scene, use a Reaction and 1 Focus to reduce forced movement affecting you or a willing Engaged ally by up to 10 ft."},{"level":13,"name":"Gravity Anchor","text":"When a gravity spell moves a willing character to an available anchor, they can hold position there until their next turn starts unless they release it."},{"level":17,"name":"Change the Fall","text":"Once per scene, use a Reaction and 1 Focus to reduce fall or collision damage to one willing target at Near by 4 after Armor."},{"level":20,"name":"Bend the Corridor","text":"Once per job use an Action and 3 Focus to select a visible 13 ft radius within Far. Roll Channel once and compare to each unwilling occupant's Athletics. Move each opposed loser and any willing occupant up to 16 ft within the area. Apply ordinary forced movement and hazard rules."}],"Star Oracle":[{"level":1,"name":"","text":"once per scene take +10 on Notice or Investigation to interpret an anomaly or omen."},{"level":3,"name":"","text":"once per scene, use a Reaction and 1 Focus to let a willing ally at Near reroll a failed Discipline test. Use the second result."},{"level":5,"name":"","text":"once per scene after you succeed on a relevant Notice test, give one willing ally +15 Aid on a specific test you have warned them about, usable in that scene."},{"level":9,"name":"Read the Drift","text":"After a successful Notice test about an anomaly, learn one observable sign that would tell an onlooker it is about to intensify."},{"level":13,"name":"Seen in Time","text":"Once per scene, after a visible ally at Near fails Notice, use a Reaction and 1 Focus to let them reroll before any announced consequence. Use the new result."},{"level":17,"name":"Warn the Pilot","text":"Once per scene after Anomaly Sense finds a source, name a test to navigate or secure it and give one willing ally +15 Aid when they attempt that test before the scene ends."},{"level":20,"name":"Foreseen Risk","text":"Once per job, spend a Reaction and 2 Focus to let a willing ally within comms reroll one failed Notice, Pilot, Discipline or Channel test before its consequence. If the reroll succeeds, raise it one degree, maximum 3."}],"Mindwalker":[{"level":1,"name":"Open Channel","text":"You can communicate quietly with one willing visible person at Near. Once per scene take +10 on Empathy to understand a concern they choose to share."},{"level":3,"name":"Psychic Shelter","text":"Once per scene, use a Reaction and 1 Focus when a willing visible Near ally faces neural damage. Reduce that damage by 2."},{"level":5,"name":"Steady Thought","text":"Once per scene after using Open Channel to speak with a willing ally, give them +10 Aid on their next Discipline test before the end of their next turn."},{"level":9,"name":"Brush of Intent","text":"Once per scene while speaking to a visible NPC, roll Channel opposed by Discipline to detect one immediate emotion or goal they are displaying. The GM answers from the scene."},{"level":13,"name":"Second Voice","text":"Open Channel can include two willing visible people. Each participant chooses what to say and can leave the conversation whenever they choose."},{"level":17,"name":"Guard the Mind","text":"Your Psychic Shelter reduces neural damage by 4. If it reduces the hit to zero, the ally can also end Shaken."},{"level":20,"name":"Shared Calm","text":"Once per job, spend an Action and 2 Focus. Choose up to three willing visible Near allies and let each end Shaken or gain 1 Confidence. Each gains +10 Aid on their next Discipline test before their next turn ends."}]}},{"id":"operator","name":"AI Operator","role":"ai","health":8,"reserve":6,"paths":["Exploit Specialist","Hijacker","Network Cartographer"],"trained":["Intrusion","Analysis","Engineering","Scan","Firewall","Gunnery","Encryption","Routing","Sandboxing","Digital Forensics","Data Integrity"],"armor":0,"features":{"Exploit Specialist":[{"level":1,"name":"","text":"gain +10 on your first Breach each scene."},{"level":3,"name":"","text":"once per scene and after you declare the cost, choose to ignore the first point of Trace that attempt would add."},{"level":5,"name":"","text":"once per scene take a Breach or Purge through a hardline as one Security tier lower, minimum 0."},{"level":9,"name":"Breach Analysis","text":"Once per scene on a successful Breach with 2 degrees, identify a physically accessible hardline point that reaches another device on the same zone, if one exists."},{"level":13,"name":"Quiet Cache","text":"Once per scene when your Breach succeeds with 2 degrees or more, reduce your existing Trace in that zone by 1 if it is 1 or 2."},{"level":17,"name":"Countermeasure Read","text":"Once per scene after a defender spends a Reaction against your Breach, learn which reachable system they defended from. If you have a valid route, your next attempt against that system that scene gets +10."},{"level":20,"name":"Master Key","text":"Once per job, spend an Operation and 3 Bandwidth to hack a single seizable device through a hardline. On a win with 1 degree establish a foothold. On a win with 2 or more, establish the foothold and Seize it. Resolve Security, defense, Control duration and Trace normally."}],"Hijacker":[{"level":1,"name":"","text":"your first successful Seize each scene lasts one extra turn."},{"level":3,"name":"","text":"the first Gunnery or Pilot roll you make with a seized asset each scene gets +10."},{"level":5,"name":"","text":"once per scene on your turn, use an available non-damaging Command output on your controlled asset as a free action immediately before you voluntarily release it."},{"level":9,"name":"Take the Controls","text":"Once per scene, on the first Drive of your seized bot or vehicle, give its next Pilot test during that Drive +10. It spends its normal Move."},{"level":13,"name":"Keep It Running","text":"Once per scene after a successful Engaged AI Engineering test while driving a seized device with physical tools, restore 3 Hull to it up to its maximum. The test takes its Drive action."},{"level":17,"name":"Stubborn Control","text":"Once per scene, use a Reaction and 1 Bandwidth to give Firewall +10 when opposing a Purge against an asset you control. You need access to the target controller."},{"level":20,"name":"Precision Drive","text":"Once per job, spend 2 Bandwidth when you Drive a seized asset. Its one Gunnery attack that turn gains +15 and Pierce 2. Its mount cap still applies before situational modifiers."}],"Network Cartographer":[{"level":1,"name":"Map the Zone","text":"Once per scene take +10 on Scan or Analysis to locate a valid route to a specific connected device. On success tell the group where that route can be reached."},{"level":3,"name":"Relay Plan","text":"Once per scene after Map the Zone succeeds, give one ally +10 Aid on the first Engineering test they make to install a relay or hardline on that route that scene."},{"level":5,"name":"Extra Coverage","text":"In Overwatch you can monitor one additional routed zone when using a powered Comms Relay or ship sensor network."},{"level":9,"name":"Pin the Controller","text":"A successful Scan with 2 degrees can also identify one physical controller that can cut or reroute a connection in your monitored zone."},{"level":13,"name":"Return Route","text":"When Trace first reaches 2 in one of your monitored zones, tell the group one currently available alternative route out of that zone, if your sensors show it. The alarm and Trace still resolve."},{"level":17,"name":"Teach the Layout","text":"Once per scene after a successful Analysis test, share the map with up to two willing allies. Each gets +10 Aid to their first Notice or Investigation test based on that map before the scene ends."},{"level":20,"name":"Network Survey","text":"Once per job use an Operation and 2 Bandwidth. Roll Scan to map up to two connected devices in zones you already monitor. On success learn each one’s Security and identify one hardline point per device if available. Give one named ally per mapped device +15 Aid on their next hack of it that scene."}]}},{"id":"sentinel","name":"Sentinel","role":"ai","health":11,"reserve":5,"paths":["Shield","Counterintelligence","Recovery Core","Watchtower"],"trained":["Firewall","Engineering","Scan","Discipline","Pilot","Command","Encryption","Drone Control","Sandboxing","Failover","Telemetry"],"armor":0,"features":{"Shield":[{"level":1,"name":"","text":"once per scene use a Reaction and 1 Bandwidth to reduce direct attack damage by 2 to a willing ally you can see and warn."},{"level":3,"name":"","text":"reduce it by 3."},{"level":5,"name":"","text":"you can use this twice in a scene, still spending a Reaction and Bandwidth each time."},{"level":9,"name":"Cover Warning","text":"When using Shield on an ally, if their incoming damage is reduced to zero, they may move up to 7 ft toward nearby cover immediately if they are standing and have a clear path."},{"level":13,"name":"Protect the Core","text":"Once per scene use a Reaction and 1 Bandwidth to reduce by 3 one instance of digital damage to a willing AI on an authorized reachable core link."},{"level":17,"name":"Follow-Up Cover","text":"When you use Shield, the protected ally gains +1 Armor against their next direct hit before the end of their next turn."},{"level":20,"name":"Crossfire Warning","text":"Once per job use a Reaction and 3 Bandwidth when a single hostile attack or hazard threatens up to three willing allies you can observe and warn. Reduce damage to each chosen ally by 4 after Armor."}],"Counterintelligence":[{"level":1,"name":"","text":"once per scene when you win a Defend test, add 1 Trace to the attacker in that zone in addition to the attack’s failure."},{"level":3,"name":"","text":"once per scene when you successfully Defend, you may clear the attacker’s foothold on the defended device."},{"level":5,"name":"","text":"when you clear a foothold this way, name the attacker’s last reachable relay if your sensors can identify it."},{"level":9,"name":"Detect the Probe","text":"On a successful Defend, learn whether the hostile route uses a physical connector or wireless link if that information can be traced from the defended controller."},{"level":13,"name":"Patch the Opening","text":"Once per scene after winning a Defend, increase the defended device's Security by 1, maximum 3, until the end of your next turn."},{"level":17,"name":"Keep One Path","text":"Once per scene when an intruder succeeds at blocking an authorized route, spend a Reaction and 1 Bandwidth to keep one existing local route through your current controller open to allies until your next turn ends. The original route is still blocked."},{"level":20,"name":"Hard Reset","text":"Once per job, use an Operation and 3 Bandwidth with authorized access to a controller you monitor. Roll Firewall opposed by one intruder. On a win, clear that intruder’s footholds and Control on up to two connected devices in its zone."}],"Recovery Core":[{"level":1,"name":"Diagnostic Recovery","text":"When you handle a Reboot from an adjacent powered Diagnostic Rig, you may attempt Engineering as an Operation. On a success the target reboots with 3 Integrity."},{"level":3,"name":"Restore Service","text":"Once per scene make Engineering as an Operation and spend 1 Bandwidth over an authorized link to an active willing AI. On success restore 2 Integrity."},{"level":5,"name":"Known Backup","text":"When you boot your active character from your named backup, start with 3 Integrity and 2 Bandwidth. Standard backup accessibility and timing apply."},{"level":9,"name":"Check the Hardware","text":"Once per scene, when you succeed in a Reboot with 2 degrees, the revived ally can immediately end Jammed if the diagnostic equipment gives them a working local connection."},{"level":13,"name":"Quiet Startup","text":"The first Firewall test made by a willing AI you reboot that scene gets +10 Aid before the scene ends. Their turn and resource costs still apply."},{"level":17,"name":"Recovery Link","text":"Once per scene, use Restore Service on a willing AI through an authorized relay rather than a direct core link if that power and route are working."},{"level":20,"name":"Emergency Recovery","text":"Once per job use one Operation and 3 Bandwidth at a working Diagnostic Rig with authorized access to up to two Inoperative willing cores. Roll Engineering for each. Each success restores 4 Integrity and 1 Bandwidth to that core."}],"Watchtower":[{"level":1,"name":"Watchtower","text":"Once per scene gain +10 on Scan to detect movement at a connected station."},{"level":5,"name":"Relay instruction","text":"On a success, an ally gains a bonus die on their next check toward the same objective."},{"level":13,"name":"Split watch","text":"Relay instruction can benefit a second ally."},{"level":20,"name":"Emergency watch","text":"Once per job, reroll a failed check to detect movement at a connected station."}]}},{"id":"tactician","name":"Tactician","role":"ai","health":8,"reserve":5,"paths":["Fire Controller","Navigator","Signals Coordinator"],"trained":["Scan","Gunnery","Pilot","Command","Analysis","Firewall","Routing","Drone Control","Sensor Fusion","Precision Handling","Formation Control"],"armor":0,"features":{"Fire Controller":[{"level":1,"name":"","text":"your Aim Brief grants +15 Aid."},{"level":3,"name":"","text":"an attack that uses your Aim Brief also has Pierce 1."},{"level":5,"name":"","text":"once per scene, you can spend 2 Bandwidth and one Operation to issue Aim Briefs to two different allies."},{"level":9,"name":"Track the Shot","text":"When using Aim Brief, if your named ally scores 2 degrees on that attack, they can identify one safe nearby firing position to the crew using your sensor feed."},{"level":13,"name":"Hold the Angle","text":"Once per scene while in Overwatch, use a Reaction and 1 Bandwidth before an ally shoots as part of Guard. Give them +10 Aid if you have a live sensor view of their target."},{"level":17,"name":"Clean Sightline","text":"Your once-per-scene Aim Brief on a target viewed from two working sensors can let one chosen recipient treat partial cover as open."},{"level":20,"name":"Fire Plan","text":"Once per job, spend one Operation and 3 Bandwidth to issue Aim Briefs to three different willing allies on one visible target before their next turns end. Existing Aim Brief bonuses apply."}],"Navigator":[{"level":1,"name":"","text":"your Aim Link or Aim Brief grants +15 Aid when used for Pilot."},{"level":3,"name":"","text":"use a Reaction and 1 Bandwidth to reduce collision damage by 2 after Armor on a friendly observed vehicle."},{"level":5,"name":"","text":"after a successful Overwatch Scan, your next Aim Brief for a Pilot test that scene costs 0 Bandwidth. It takes an Operation."},{"level":9,"name":"Obstacle Sight","text":"When a successful Scan yields a hazard route, one willing monitored ally gets +10 Aid on the next Pilot test to cross that hazard before the scene ends."},{"level":13,"name":"Lead the Tow","text":"Once per scene, spend a Reaction and 1 Bandwidth to give a willing observed pilot +15 Aid when their tow is threatened by a collision."},{"level":17,"name":"Course Correction","text":"Once per scene when an ally within sensor reach fails Pilot, spend a Reaction and 2 Bandwidth to let them reroll. They keep the new result."},{"level":20,"name":"Shared Course","text":"Once per job after making a successful Overwatch Scan, spend 2 Bandwidth and one Operation to give up to three monitored friendly pilots +15 Aid on their next test to navigate the same named route."}],"Signals Coordinator":[{"level":1,"name":"Keep Contact","text":"Once per scene take +10 to Scan or Engineering when locating a working comms route to a separated ally. A success identifies the next reachable endpoint."},{"level":3,"name":"Warnings Relay","text":"Once per scene when you reserve your Overwatch warning Reaction, choose two willing observers for the same visible trigger. Spend the Reaction once to aid either one."},{"level":5,"name":"Fallback Signal","text":"When a route you are authorized to administer is Jammed, use an Operation and 1 Bandwidth to guide one willing ally to a visible physical hardline or relay endpoint. Their next relevant Engineering test gets +10 Aid."},{"level":9,"name":"Relay Coverage","text":"While in Overwatch you can use a working powered relay to monitor one additional linked zone for Scan and warnings."},{"level":13,"name":"Alert Two Posts","text":"When spending the warning Reaction allowed by Warnings Relay, grant +10 Aid to both eligible recipients if they react to the same trigger by the end of your next turn."},{"level":17,"name":"Clear the Channel","text":"Once per scene after succeeding on Engineering to restore a damaged comms link, let a willing ally using it clear Shaken or call for an available evacuation route."},{"level":20,"name":"Systemwide Warning","text":"Once per job use an Operation and 2 Bandwidth after a successful Scan. Warn up to three monitored allies about one announced hazard. Each may use their Reaction to move up to their Move toward a visible safe point before the hazard resolves."}]}},{"id":"empath","name":"Empath","role":"ai","health":9,"reserve":5,"paths":["Anchor","Liaison","Mediator"],"trained":["Counsel","Command","Influence","Deceive","Analysis","Discipline","Translation","Simulation","Handshake"],"armor":0,"features":{"Anchor":[{"level":1,"name":"","text":"your Reassure grants 1 Confidence and ends Shaken for its recipient. The recipient limit applies."},{"level":3,"name":"","text":"once per scene use a Reaction and 1 Bandwidth to let a willing ally you can reach by comms reroll a failed Discipline test. Use the second result."},{"level":5,"name":"","text":"spend 1 extra Bandwidth to include one additional eligible recipient in a Reassure Operation."},{"level":9,"name":"Calming Routine","text":"Once per scene when Reassure ends Shaken, give the recipient +10 Aid on their next Discipline test before the end of their next turn."},{"level":13,"name":"Stay with Me","text":"Once per scene when a willing ally within comms becomes Shaken, use a Reaction and 1 Bandwidth to let them end Shaken if they spend 1 Confidence now."},{"level":17,"name":"Hold on to Hope","text":"Once per scene when using Reassure on an ally at zero Confidence, restore 2 Confidence to that ally instead of 1, up to their maximum."},{"level":20,"name":"All Voices Heard","text":"Once per job, spend an Operation and 3 Bandwidth to Reassure up to three willing linked allies who have not used their scene limit. Give each 1 Confidence and end Shaken."}],"Liaison":[{"level":1,"name":"","text":"with a believable public identity, take +10 on your first Influence test each scene."},{"level":3,"name":"","text":"after a successful Influence test with 2 degrees, learn one credible condition that would improve a pending offer."},{"level":5,"name":"","text":"once per job after brokering an agreement, ask a willing NPC in that deal to furnish one legitimate credential, audience or escort they can provide."},{"level":9,"name":"Trusted Introduction","text":"Once per scene after a successful Influence test with 2 degrees, a named willing ally who joins the same talk gains +10 Aid on their next relevant Influence test that scene."},{"level":13,"name":"Negotiation Record","text":"When you use Analysis to interpret a recorded bargain and succeed, identify one legitimate term or later witness the crew can check. Once per scene."},{"level":17,"name":"Speak for the Crew","text":"Once per scene you may use a Reaction and 1 Bandwidth to grant +15 Aid on a willing Operator's Influence test against an NPC you can reach over comms. You must have something relevant to contribute."},{"level":20,"name":"Secure the Agreement","text":"Once per job use an Operation and 2 Bandwidth when a willing NPC would accept an agreement after your successful Influence test. Ask them to name one concrete way to keep or verify their promise if they can."}],"Mediator":[{"level":1,"name":"Hear Both Sides","text":"Once per scene take +10 on Counsel to understand a conflict described by two willing participants. They choose what to disclose. On success select a point to help them address in discussion."},{"level":3,"name":"Establish a Pause","text":"After Hear Both Sides succeeds, one willing participant who can hear you gains +10 Aid on a related Empathy, Influence or Discipline test before the scene ends."},{"level":5,"name":"Fair Warning","text":"Once per scene when a willing ally in comms begins a negotiation with a potentially hostile NPC, name one risk identified in conversation. Give the ally +10 Aid on their first Notice or Discipline test against it."},{"level":9,"name":"Name the Trade","text":"On a successful Counsel test with two willing sides, identify one concession each has actually put forward that could be exchanged. The players decide whether to bargain."},{"level":13,"name":"Steady Negotiation","text":"When a willing ally rolls Discipline during a conversation you can hear, once per scene you may spend a Reaction and 1 Bandwidth to give them +15 Aid."},{"level":17,"name":"Exit Terms","text":"Once per job after you succeed on Influence to broker an exit, learn one remaining warning or obligation that the NPC parties can describe before anyone leaves."},{"level":20,"name":"Common Ground","text":"Once per job use one Operation and 2 Bandwidth to speak with willing representatives in a dispute over working comms. On a successful Counsel or opposed Influence test, agree on a one-round pause with participating NPCs, and let up to two willing crew allies clear Shaken."}]}},{"id":"void-ranger","name":"Void Ranger","role":"crew","health":13,"reserve":5,"trained":["Navigation","EVA","Survival","Pilot","Notice","Rescue"],"armor":0,"paths":["Beacon Warden","Wreck Diver"],"features":{"Beacon Warden":[{"level":1,"name":"Beacon Warden","text":"Once per scene, gain +10 on a Navigation check to mark a safe approach."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Navigation check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Navigation target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Navigation check to mark a safe approach as having two additional degrees."}],"Wreck Diver":[{"level":1,"name":"Wreck Diver","text":"Once per scene, gain +10 on a EVA check to extract a drifting survivor."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed EVA check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your EVA target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful EVA check to extract a drifting survivor as having two additional degrees."}]}},{"id":"fleet-steward","name":"Fleet Steward","role":"crew","health":12,"reserve":6,"trained":["Command","Fabrication","Engineering","Influence","Medicine","Protocol"],"armor":0,"paths":["Convoy Marshal","Dockmaster"],"features":{"Convoy Marshal":[{"level":1,"name":"Convoy Marshal","text":"Once per scene, gain +10 on a Command check to coordinate a convoy."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Command check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Command target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Command check to coordinate a convoy as having two additional degrees."}],"Dockmaster":[{"level":1,"name":"Dockmaster","text":"Once per scene, gain +10 on a Fabrication check to restore a damaged berth."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Fabrication check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Fabrication target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Fabrication check to restore a damaged berth as having two additional degrees."}]}},{"id":"wayfinder","name":"Wayfinder","role":"ai","health":9,"reserve":7,"trained":["Sensor Fusion","Routing","Scan","Pilot","Simulation","Telemetry"],"armor":0,"paths":["Echo Cartographer","Route Weaver"],"features":{"Echo Cartographer":[{"level":1,"name":"Echo Cartographer","text":"Once per scene, gain +10 on a Sensor Fusion check to map a sensor shadow."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Sensor Fusion check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Sensor Fusion target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Sensor Fusion check to map a sensor shadow as having two additional degrees."}],"Route Weaver":[{"level":1,"name":"Route Weaver","text":"Once per scene, gain +10 on a Routing check to guide traffic through a relay."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Routing check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Routing target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Routing check to guide traffic through a relay as having two additional degrees."}]}},{"id":"archivist","name":"Archivist","role":"ai","health":10,"reserve":6,"trained":["Data Integrity","Failover","Analysis","Translation","Encryption","Digital Forensics"],"armor":0,"paths":["Archive Custodian","Mirror Core"],"features":{"Archive Custodian":[{"level":1,"name":"Archive Custodian","text":"Once per scene, gain +10 on a Data Integrity check to recover a damaged record."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Data Integrity check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Data Integrity target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Data Integrity check to recover a damaged record as having two additional degrees."}],"Mirror Core":[{"level":1,"name":"Mirror Core","text":"Once per scene, gain +10 on a Failover check to restore a lost subsystem."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Failover check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Failover target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Failover check to restore a lost subsystem as having two additional degrees."}]}}];model.pages.push(...[{"id":"void-ranger","title":"Void Ranger","part":"Operator classes"},{"id":"fleet-steward","title":"Fleet Steward","part":"Operator classes"},{"id":"wayfinder","title":"Wayfinder","part":"AI classes"},{"id":"archivist","title":"Archivist","part":"AI classes"}]);
model.classes=[{"id":"vanguard","name":"Vanguard","role":"crew","health":15,"reserve":4,"paths":["Bulwark","Breach Trooper","Heavy Gunner"],"trained":["Athletics","Brawl","Endure","Firearms","Melee","Notice","Command","EVA","Tactics","Rescue"],"armor":2,"features":{"Bulwark":[{"level":1,"name":"","text":"once per scene, use your Reaction to take a direct hit meant for an Engaged ally. Apply your own Armor where applicable. The ally remains in place."},{"level":3,"name":"","text":"reduce the redirected damage by 2 after Armor."},{"level":5,"name":"","text":"gain 1 Confidence if the redirected hit leaves you above 0 Vitality."},{"level":9,"name":"Shield Step","text":"When you redirect a hit with Bulwark, you can move up to 10 ft into Engaged range of the ally before taking it. You need a clear path."},{"level":13,"name":"Take Cover","text":"Once per scene after you redirect a hit, the protected ally can move 7 ft into cover immediately. Their Reaction stays available."},{"level":17,"name":"Reinforced Guard","text":"When Hold the Line grants Armor, a willing ally within Engaged of you also gains +1 Armor while they remain in range. This benefit ends with your Guard."},{"level":20,"name":"Last Line","text":"Once per job when up to three allies at Near would take damage from the same attack or hazard, use your Reaction and 2 Focus to reduce each ally's damage by 6 after Armor."}],"Breach Trooper":[{"level":1,"name":"","text":"if you move at least 10 ft before attacking at Near with a shotgun, treat partial cover as open."},{"level":3,"name":"","text":"your first shotgun hit each turn deals +1 damage if you moved at least 10 ft first."},{"level":5,"name":"","text":"once per scene, that hit also Dazes its target."},{"level":9,"name":"Shock Entry","text":"Once per scene after your shotgun hits with 2 degrees following a move of at least 10 ft, one other hostile creature within 7 ft of the target is Shaken if it can hear or see the breach."},{"level":13,"name":"Clear the Lane","text":"Your first qualifying shotgun attack after moving at least 10 ft in a scene treats reinforced cover as partial cover. Breach Trooper still treats ordinary partial cover as open."},{"level":17,"name":"Follow Through","text":"When your shotgun hit drops a target to 0 Vitality or Hull, move up to 10 ft immediately. Once per round."},{"level":20,"name":"Decisive Breach","text":"Once per job, spend 2 Focus when attacking with a shotgun after moving at least 10 ft. Make one attack against each of two targets within Near. Both shots must be available. Apply your level damage bonus to one hit."}],"Heavy Gunner":[{"level":1,"name":"Stable Platform","text":"Once per scene, ignore the Heavy penalty on a Burst attack after moving up to 10 ft on that turn. You can also take +10 once per scene on an Athletics test to anchor a heavy weapon or mount."},{"level":3,"name":"Fire Control","text":"Once per scene when your Burst hits with 2 degrees, the target is Slowed. A non-sapient mobile machine can be Slowed by the same effect."},{"level":5,"name":"Watch the Gap","text":"A Guard attack with a Burst weapon can use Burst. If you spend two shots and hit, give one willing ally who sees the attack +10 Aid on their next Firearms test against that target by the end of their next turn."},{"level":9,"name":"Controlled Sweep","text":"Once per scene when firing a Burst, choose one visible enemy within 10 ft of the target. On a hit that earns 2 degrees, the chosen enemy is Shaken."},{"level":13,"name":"Steady Mount","text":"Take +10 on your first Burst attack each scene when you have stayed in place since the start of your current turn or fire from a stable vehicle mount."},{"level":17,"name":"Reserve Feed","text":"Your first Burst each scene adds its normal +1 base damage while spending only one shot. At least one shot must be loaded."},{"level":20,"name":"Lock the Corridor","text":"Once per job, spend 2 Focus as an Action to fire a Burst and establish Guard on the same lane. On a hit the target is Slowed. The later Guard attack spends its own ammunition and Reaction."}]}},{"id":"operative","name":"Operative","role":"crew","health":10,"reserve":5,"paths":["Infiltrator","Blade Ghost","Recon Scout"],"trained":["Stealth","Sleight","Firearms","Melee","Deceive","Investigation","Intrusion","Security","Tracking"],"armor":1,"features":{"Infiltrator":[{"level":1,"name":"","text":"once per scene, take +10 on a Deceive test when impersonating a role you have prepared."},{"level":3,"name":"","text":"a successful impersonation with 2 degrees also gets an incidental credential or escort that the fooled NPC could legitimately provide."},{"level":5,"name":"","text":"once per job, prepare a second plausible identity during a breather, with ordinary props sourced from the location."},{"level":9,"name":"Cover Story","text":"Once per scene when your prepared impersonation succeeds, one willing ally posing as your escort gets +10 Aid on the next related Deceive or Influence test that scene."},{"level":13,"name":"Credential Audit","text":"On 2 degrees with Investigation or Deceive, ask which person can provide one real permission you need. The GM names the contact and the needed proof."},{"level":17,"name":"Keep the Cover","text":"Once per scene, reroll a failed Deceive test that would expose your prepared identity. Use the second result."},{"level":20,"name":"Open the Door","text":"Once per job, after you succeed on Deceive with 2 degrees against a person who can authorize passage, your party can pass one checkpoint under that identity. Physical searches can still expose concealed objects."}],"Blade Ghost":[{"level":1,"name":"","text":"once per scene, a Melee hit from Hidden deals +2 damage."},{"level":3,"name":"","text":"that hit has Pierce 2."},{"level":5,"name":"","text":"it also Dazes the target if the hit earns at least 2 degrees."},{"level":9,"name":"In and Out","text":"After a Melee attack from Hidden hits, you may move up to 7 ft into available concealment. Once per scene."},{"level":13,"name":"Silent Takedown","text":"When a Melee hit from Hidden drops a non-boss enemy to 0, take +10 on your next Hide test that scene if no observer has a clear line of sight to you."},{"level":17,"name":"Blade Cover","text":"Once per scene when a creature attacks an Engaged ally and you are Hidden from that attacker, use a Reaction and 1 Focus to make a legal Melee attack. Roll it after their attack resolves."},{"level":20,"name":"Ghost Cut","text":"Once per job, spend 2 Focus when you make a Melee attack from Hidden. On a hit gain Pierce 3, deal +3 damage, and Daze the target. At 2 degrees the target is also Exposed."}],"Recon Scout":[{"level":1,"name":"Survey Route","text":"Once per scene take +10 on Notice, Investigation or Survival to find a concealed approach or identify a visible trap. On success say which approach you report to the crew."},{"level":3,"name":"Field Report","text":"After you use Survey Route successfully, give one willing ally +10 Aid on a related Stealth, Notice or Survival test before the scene ends."},{"level":5,"name":"Quiet Checkpoint","text":"Once per scene when you successfully Hide, choose a willing Engaged ally with concealment. They get +10 Aid on their next Hide test before your next turn ends."},{"level":9,"name":"Read the Ambush","text":"If you succeed on Notice to identify an ambush, warn one ally who can hear you. That ally gains +10 Aid on their first defense or movement test against it."},{"level":13,"name":"Route Memory","text":"When you retrace a path you personally surveyed, once per scene reroll a failed Survival or Stealth test caused by an obstacle on that path. Use the second result."},{"level":17,"name":"Clear a Way","text":"Once per scene after you find a safe route with Notice or Survival, choose up to two willing allies. Each gets +10 Aid on their first test to use the route that scene."},{"level":20,"name":"Undetected Entry","text":"Once per job, roll Stealth for an approach you have surveyed. On 2 degrees, up to three willing allies behind you can use your result against the same observers until they separate, attack or leave concealment."}]}},{"id":"ace","name":"Ace","role":"crew","health":11,"reserve":5,"paths":["Courier","Interceptor","Rescue Pilot"],"trained":["Pilot","Firearms","Notice","Athletics","Survival","Engineering","Discipline","EVA","Navigation","Remote Handling"],"armor":1,"features":{"Courier":[{"level":1,"name":"","text":"add 7 ft to your Move while wearing a working Sealed Suit with thrusters. Add 1 band to your vehicle’s maximum Move when personally at the helm."},{"level":3,"name":"","text":"once per scene, a successful risky Pilot test bypasses one obstacle without using extra Move."},{"level":5,"name":"","text":"after a favorable opposed Pilot result in a chase, you can open or close one additional band once per scene."},{"level":9,"name":"Traffic Line","text":"Once per scene when you pass an obstacle with Pilot, one following ally who receives your route gets +10 Aid on their next Pilot test to pass the same obstacle."},{"level":13,"name":"Hold the Course","text":"After a successfully contested Pilot move in your vehicle, use a Reaction and 1 Focus to reduce collision damage to your craft by 3 before the start of your next turn."},{"level":17,"name":"Carry Them Through","text":"Once per scene when you safely pass a hazard while towing a compatible asset, the asset passes the same hazard and remains on your tow line."},{"level":20,"name":"Run the Blockade","text":"Once per job as part of your Move, spend 2 Focus and make a Pilot test to cross a contested route. On 2 degrees, advance three bands and pick one linked friendly craft that can use the passage on its next turn with +15 Aid."}],"Interceptor":[{"level":1,"name":"","text":"take +10 on your first Firearms attack each scene after moving at least 10 ft or steering a craft one band."},{"level":3,"name":"","text":"your mounted weapon hits have Pierce 1."},{"level":5,"name":"","text":"once per scene, a successful attack with a mounted weapon also Slows a moving vehicle until its pilot’s next turn ends. A vehicle’s reduced Move is rounded down to a minimum of one band."},{"level":9,"name":"Vector Fire","text":"Once per scene when you hit with a mounted weapon after moving a band, expose one weakness in the target's flight path. A willing ally you can contact gets +10 Aid on their next attack against that vehicle before your next turn ends."},{"level":13,"name":"Close Pursuit","text":"Once per round after winning opposed Pilot in a chase, your mounted weapon attack on that quarry gains +10 until your turn ends."},{"level":17,"name":"Controlled Burst","text":"On your first successful mounted weapon hit in a scene, deal +2 damage if you moved at least one band this turn."},{"level":20,"name":"Clean Intercept","text":"Once per job when a vehicle you can reach in one band would escape pursuit at Distant, spend a Reaction and 2 Focus and oppose Pilot. On a win close one band and make one legal mounted weapon attack if that mount has yet to fire this round."}],"Rescue Pilot":[{"level":1,"name":"Secure the Pickup","text":"Once per scene take +10 on Pilot to approach a stranded target or dock at a damaged airlock. On success name a safe point where rescuers can work."},{"level":3,"name":"Tractor Line","text":"Once per scene after a successful Pilot test at Engaged docking distance, tow one compatible disabled craft with a working coupling. While towing, your vehicle Move is reduced by one band, minimum one."},{"level":5,"name":"Brace the Passengers","text":"When your piloted vehicle takes collision damage, once per scene use a Reaction and 1 Focus to reduce the final damage by 3. Every passenger in a secured seat remains seated."},{"level":9,"name":"Tight Landing","text":"When using Secure the Pickup, a success with 2 degrees grants your craft partial cover from one announced direction until it next moves."},{"level":13,"name":"Get Them Aboard","text":"Once per scene, on a successful docking Pilot test, one willing adjacent character can board using their Reaction if the hatch is open and the transfer is safe."},{"level":17,"name":"Rescue Under Fire","text":"Once per scene, during your Move, spend 1 Focus to steer one band to a willing distressed craft before your normal movement. Apply any hazard test and follow normal towing limits."},{"level":20,"name":"Bring Them Home","text":"Once per job when a collision would disable your craft, use a Reaction and 2 Focus and roll Pilot. On success end with 1 Hull and complete one safe docking or landing if a reachable place exists."}]}},{"id":"engineer","name":"Engineer","role":"crew","health":11,"reserve":5,"paths":["Dronewright","Saboteur","Systems Architect","Drydock Rigger","Habitat Tender"],"trained":["Engineering","Intrusion","Science","Investigation","Notice","Firearms","Pilot","Fabrication","Demolitions","Pressure Systems"],"armor":1,"features":{"Dronewright":[{"level":1,"name":"","text":"you may recover 2 Hull on an owned drone when first deploying it each scene."},{"level":3,"name":"","text":"you may move one linked owned drone up to 10 ft once per round for free. This movement counts against that drone’s Move if it is driven in that round."},{"level":5,"name":"","text":"once per scene, add +2 damage to an attack you make while driving your owned drone."},{"level":9,"name":"Recovery Clamp","text":"Once per scene, an owned drone you Drive can use its action to move an Engaged unattended object of up to 40 kg into its cargo hold or to an adjacent square."},{"level":13,"name":"Remote Repair","text":"You can use Field Repair at the separation between an owned drone and its target if that drone is Engaged and has tools. Spend your Action and resource, and use the drone’s action for the round."},{"level":17,"name":"Armored Housing","text":"One owned drone you maintain during a safe rest has +1 maximum Hull per Engineer level from 17 through 20 and +1 Armor until you prepare a different drone."},{"level":20,"name":"Field Rebuild","text":"Once per job, spend an Action and 3 Focus with a Tool Kit at Engaged to bring one recoverable disabled drone to half its maximum Hull, rounded up. It becomes available to Drive on a later turn."}],"Saboteur":[{"level":1,"name":"","text":"ignore 1 point of Trace gained from one hack you attempted over a hardline each scene."},{"level":3,"name":"","text":"once per scene when Command toggles a device off, you may delay its own audible or visible fault alarm until the end of your next turn. Network Trace still uses its rules."},{"level":5,"name":"","text":"on one hardline hack per scene, treat Security as one tier lower to a minimum of 0."},{"level":9,"name":"Read the Wiring","text":"After a successful Engineering or Science test to identify a device's functions, learn one local service port and one non-destructive shutdown method, if available."},{"level":13,"name":"Quiet Reset","text":"Once per scene when you clear a device's network lockout using its authorized reset, grant +10 Aid to the next ally who hacks that device before the scene ends."},{"level":17,"name":"Isolate the Fault","text":"When Purge Cable succeeds, one connected ally may immediately choose to disconnect a second nearby device they own as a free action. The ally chooses its reconnection."},{"level":20,"name":"Take the Grid","text":"Once per job, spend 3 Focus and an Action at a physically reachable controller you have authorized access to or a foothold on. On a successful Engineering test at its Security modifier, power down up to three connected non-critical fixtures until the end of your next turn."}],"Systems Architect":[{"level":1,"name":"Reinforce a Position","text":"Once per scene, spend an Action with a Tool Kit at Engaged to improve an existing piece of partial cover to reinforced cover. It lasts until the scene ends or the cover is destroyed."},{"level":3,"name":"Safe Route","text":"During a breather place one working Comms Relay or Hardline Spool you own. The next ally to use that route for an authorized system check takes +10 Aid that scene."},{"level":5,"name":"Spare Power","text":"Once per scene take +10 on Engineering to restore ordinary power to one small room, terminal or lift. Existing access restrictions still apply."},{"level":9,"name":"Hardened Panel","text":"Once per scene as an Action, use a Tool Kit at an authorized device to increase its Security by one tier, maximum 3, until the end of your next turn."},{"level":13,"name":"Rapid Reinforcement","text":"Using Reinforce a Position can also repair a small damaged section of the cover if you have enough material nearby. One ally behind it can stand from prone as a free action."},{"level":17,"name":"Redundant Feed","text":"Spend an Action and 1 Focus at a powered core you own. A willing AI using it can recover 2 Integrity once per scene, up to their maximum."},{"level":20,"name":"Emergency Grid","text":"Once per job, spend an Action and 3 Focus at a powered control with a Tool Kit. On a successful Engineering test, restore service to one room for one scene and set up one working authorized comms route through it."}],"Drydock Rigger":[{"level":1,"name":"Drydock Rigger","text":"Once per scene gain +10 on Engineering to fabricate a replacement ship fitting."},{"level":5,"name":"Relay instruction","text":"On a success, an ally gains a bonus die on their next check toward the same objective."},{"level":13,"name":"Split watch","text":"Relay instruction can benefit a second ally."},{"level":20,"name":"Emergency watch","text":"Once per job, reroll a failed check to fabricate a replacement ship fitting."}],"Habitat Tender":[{"level":1,"name":"Habitat Tender","text":"Once per scene stabilize a failing life-support fixture until the end of the next round on a successful Pressure Systems check."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Pressure Systems check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Pressure Systems check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Pressure Systems target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job keep one refuge habitable for the remainder of a scene."}]}},{"id":"field-medic","name":"Field Medic","role":"crew","health":11,"reserve":5,"paths":["Trauma Surgeon","Biohacker","Hazard Medic"],"trained":["Medicine","Science","Empathy","Endure","Discipline","Notice","Firearms","Triage"],"armor":1,"features":{"Trauma Surgeon":[{"level":1,"name":"","text":"once per scene, use a Reaction to attempt First Aid when an Engaged ally becomes Downed. Use a Medkit."},{"level":3,"name":"","text":"heal 2 more Vitality if the target was Downed."},{"level":5,"name":"","text":"a target revived by this Reaction can stand immediately and move up to 7 ft to a reachable point."},{"level":9,"name":"Triage Judgment","text":"When you attempt First Aid on a Downed ally, take +10 to Medicine. This applies whether you spend an Action or use your subclass Reaction."},{"level":13,"name":"Move the Casualty","text":"After your First Aid stabilizes or revives an ally, you may move them up to 7 ft into nearby cover with their agreement. Apply normal carry and route limits."},{"level":17,"name":"Second Intervention","text":"Once per scene, you can give one ally a second use of First Aid in that scene. Spend the normal Action and Medkit use."},{"level":20,"name":"Emergency Theatre","text":"Once per job, spend an Action, 2 Focus and one Medkit use at Engaged. Restore 10 Vitality to one living ally at 0 Vitality and let them stand. They still need a free route to move."}],"Biohacker":[{"level":1,"name":"","text":"once per scene, end Slowed on an ally you heal."},{"level":3,"name":"","text":"when you succeed on a Medicine test to diagnose a toxin, prepare one dose of protection that gives +15 Aid on the recipient’s next Endure test against it that scene."},{"level":5,"name":"","text":"you may divide that protection into two doses for two recipients."},{"level":9,"name":"Exposure Trial","text":"After successful Medicine to identify a hazard, one willing ally you can reach gets +10 Aid on their next Endure test against that hazard before the scene ends."},{"level":13,"name":"Precise Dose","text":"When you use Stimulant, choose Endure, Athletics or Discipline for its Aid. The ally can spend it on that chosen test by the end of their next turn."},{"level":17,"name":"Second Sample","text":"When a toxic exposure forces Endure, once per scene a willing ally you can treat with a Medkit may reroll their failed test. Spend your Reaction and one Medkit use. They keep the reroll."},{"level":20,"name":"Adaptive Treatment","text":"Once per job, spend an Action and 2 Focus to treat up to two willing Engaged allies. Each restores 6 Vitality and ends one condition caused by the biological hazard you already diagnosed."}],"Hazard Medic":[{"level":1,"name":"Rapid Assessment","text":"Once per scene take +10 on Medicine or Science to identify a visible environmental danger or the quickest way to protect someone from it."},{"level":3,"name":"Pressure Seal","text":"Once per scene use an Action and a Medkit use at Engaged to seal a damaged Sealed Suit. The suit resumes protection if it has oxygen left."},{"level":5,"name":"Working in Danger","text":"Once per scene when applying First Aid inside an environmental hazard, give a willing recipient +10 Aid on their next Endure test against that hazard."},{"level":9,"name":"Exposure Kit","text":"Once per scene before a living ally at Engaged takes damage from fire or radiation, use a Reaction, 1 Focus and supplies to reduce that damage by 3 after Armor."},{"level":13,"name":"Evacuation Check","text":"If you succeed on Medicine to assess an unprotected casualty in a dangerous area, give one willing ally +15 Aid on a related rescue movement or treatment test that scene."},{"level":17,"name":"Field Shelter","text":"Once per scene, spend an Action, 1 Focus and one Medkit use to set up a protective barrier at Engaged with appropriate supplies. One patient using it reduces incoming environmental damage by 3 until your next turn ends."},{"level":20,"name":"Mass Decontamination","text":"Once per job, spend 2 Focus and two Medkit uses at a safe treatment point. In five minutes treat up to three willing allies, restore 6 Vitality to each and clear one effect from radiation or toxins you can treat."}]}},{"id":"envoy","name":"Envoy","role":"crew","health":10,"reserve":5,"paths":["Commander","Diplomat","Fixer"],"trained":["Command","Empathy","Influence","Deceive","Streetwise","Discipline","Notice","Tactics","Protocol"],"armor":1,"features":{"Commander":[{"level":1,"name":"","text":"once per scene when a Command test succeeds under pressure, one willing ally who heard you gains 1 Confidence."},{"level":3,"name":"","text":"one Help action can give +10 Aid to two different allies for the same objective."},{"level":5,"name":"","text":"once per scene, one successful ally attack using your Aid gains one degree, to a maximum of 3."},{"level":9,"name":"Common Signal","text":"Once per scene, when granting Help, one recipient may move up to 7 ft using their Reaction before attempting the task. The recipient must have a clear path."},{"level":13,"name":"Confident Advance","text":"One willing ally using your Commander's Confidence grant can also stand from prone without spending Move at the start of their next turn."},{"level":17,"name":"Hold Together","text":"Once per scene, when a willing ally within comms becomes Shaken, use a Reaction and 1 Focus to clear Shaken or give them 1 Confidence."},{"level":20,"name":"Unified Push","text":"Once per job spend an Action and 2 Focus. Give up to three willing allies who can hear you +15 Aid on one attack or movement test each before the end of their next turn. Each ally can choose to spend their Reaction to move 7 ft now."}],"Diplomat":[{"level":1,"name":"","text":"once per scene when you present credible leverage, gain +10 on one Influence test."},{"level":3,"name":"","text":"with 2 degrees on an Influence success, ask for a practical concession in addition to the original agreement, such as a window of safe passage. It must be within the NPC’s authority."},{"level":5,"name":"","text":"once per job after a favorable bargain, name a contact to act as guarantor if they consent."},{"level":9,"name":"State the Terms","text":"After a successful bargain with 2 degrees, ask which one party could undermine the agreement and what they would gain from it."},{"level":13,"name":"Reciprocity","text":"Once per scene when an NPC who benefited from your help negotiates with you, take +10 on Influence. Say what the benefit was."},{"level":17,"name":"Intervene","text":"Once per scene, use a Reaction and 1 Focus to give a willing ally who can hear you +10 Aid before an opposed Influence or Empathy test if you can credibly enter the conversation."},{"level":20,"name":"Formal Accord","text":"Once per job, spend 2 Focus and make an opposed Influence test while two consenting NPC representatives negotiate. On a win, settle one specific term both sides can carry out and name a way for the crew to verify it."}],"Fixer":[{"level":1,"name":"Find a Supplier","text":"Once per scene take +10 on Streetwise to locate equipment, transport or a contact in a settled area. You still pay the stated cost or negotiate the favor."},{"level":3,"name":"Call In a Lead","text":"Once per job, ask a willing contact for one local lead about a particular buyer, access credential or safe meeting place. The GM states what they want in return before you accept."},{"level":5,"name":"Trade Fairly","text":"Once per job on 2 degrees with Influence during a fair transaction, reduce the price of one permitted item by 20 percent, rounded down to whole credits."},{"level":9,"name":"Arrange a Pickup","text":"Once per scene, after you coordinate with a willing contact reachable by comms, give one ally +10 Aid on the next Pilot, Influence or Streetwise test to carry out the pickup that scene."},{"level":13,"name":"Check the Chain","text":"After a successful Investigation or Streetwise test, ask which one intermediary actually controls the shipment, document or meeting requested."},{"level":17,"name":"Secure a Return","text":"Once per job after you keep an agreed promise to a contact, that contact can arrange one temporary shelter or authorized relay for the crew if they have access to it."},{"level":20,"name":"Call the Network","text":"Once per job with working comms, spend 2 Focus and roll Streetwise. A success secures one available favor from a willing contact such as a ride, common repair or introduction. The crew must still reach it and meet the agreed price."}]}},{"id":"technomancer","name":"Technomancer","role":"crew","health":10,"reserve":6,"paths":["Circuit Mage","Storm Smith","Wardcrafter"],"trained":["Channel","Intrusion","Engineering","Science","Investigation","Notice","Discipline","Attunement","Warding"],"armor":1,"features":{"Circuit Mage":[{"level":1,"name":"","text":"add 1 Focus to the cost of a hack against a visible physical port within Near to create a hardline for that attempt."},{"level":3,"name":"","text":"once per scene, reroll a failed Intrusion test before applying Trace and use the second result."},{"level":5,"name":"","text":"once per scene, treat a hack’s Security as one tier lower, minimum 0."},{"level":9,"name":"Shared Line","text":"Once per scene when you create a hardline with Circuit Mage, an Engaged willing AI may spend its next Operation using the same route before the end of your next turn if both endpoints remain in view."},{"level":13,"name":"Trace Readout","text":"On a Breach success with 2 degrees, ask which connected device would relay the first alarm and how it is powered. Follow the same intrusion procedure if you target the alarm device."},{"level":17,"name":"Careful Override","text":"Once per scene on declaring a hardline Command, spend 1 additional Focus to ignore the first point of Trace that roll would add."},{"level":20,"name":"Master Override","text":"Once per job, use an Action and 3 Focus to attempt a normal hack through a visible Near port as a hardline. On a successful Command with 2 degrees, use a second available utility output on the same device."}],"Storm Smith":[{"level":1,"name":"","text":"when one of your damaging technomancy attacks earns 2 degrees against a powered device or a creature relying on smart gear, the target is also Jammed."},{"level":3,"name":"","text":"your first damaging technomancy attack each scene has Pierce 2."},{"level":5,"name":"","text":"once per scene when that attack hits, deal 3 energy damage to a second target within 10 ft of the first. Apply Armor."},{"level":9,"name":"Ground the Arc","text":"Once per scene after an energy attack you cast hits a powered target, reduce damage from the next energy hazard affecting you by 2 before your next turn ends."},{"level":13,"name":"Calculated Surge","text":"Once per scene, declare before casting one damaging technomancy attack. Give it +10 to hit against one powered target."},{"level":17,"name":"Cascade","text":"If a Storm Smith secondary energy hit would disable a powered fixture, you may instead leave it active and Jam it. Once per scene."},{"level":20,"name":"Directed Storm","text":"Once per job, spend 3 Focus and make one Channel attack for 8 base energy damage against a powered target at Far. On a hit, up to two powered secondaries within 10 ft of it take 4 energy damage subject to Armor."}],"Wardcrafter":[{"level":1,"name":"Inscribed Barrier","text":"Once per scene, as an Action, spend 1 Focus to give one willing visible Near ally partial cover from one named direction until your next turn starts."},{"level":3,"name":"Ward Sense","text":"Once per scene take +10 on a Channel or Science test to understand a nearby arcane barrier or power surge."},{"level":5,"name":"Refresh the Ward","text":"If the ally protected by Inscribed Barrier is hit, use a Reaction and 1 Focus to reduce the damage by 2 after Armor. This ends your barrier."},{"level":9,"name":"Set the Angle","text":"When placing Inscribed Barrier, choose a second direction the ally may defend against instead. They can select one of the two directions before each attack is rolled."},{"level":13,"name":"Grounded Circuit","text":"Once per scene, use an Action and 1 Focus to shield one working visible authorized controller at Near. Its next hostile hacker takes −10 before your next turn ends."},{"level":17,"name":"Renewed Shield","text":"You can place Inscribed Barrier twice per scene. Each requires its own Action and Focus, and placing another ends your earlier barrier."},{"level":20,"name":"Ring Ward","text":"Once per job use an Action and 3 Focus to mark an accessible point at Near. Up to three named willing allies inside 10 ft of it get partial cover from attacks crossing the boundary until the start of your next turn. Existing stronger cover takes priority."}]}},{"id":"void-adept","name":"Void Adept","role":"crew","health":10,"reserve":6,"paths":["Gravitist","Star Oracle","Mindwalker"],"trained":["Channel","Discipline","Science","Notice","Survival","Empathy","Melee","Navigation","Attunement","Anchor Sense"],"armor":1,"features":{"Gravitist":[{"level":1,"name":"","text":"increase the forced movement from your gravity powers by up to 7 ft."},{"level":3,"name":"","text":"once per scene when a gravity power succeeds, give one willing participant it affects +10 Aid on a related Athletics or Pilot test by the end of their next turn."},{"level":5,"name":"","text":"once per scene reduce a gravity power’s Focus cost by 1, minimum 0."},{"level":9,"name":"Set Your Feet","text":"Once per scene, use a Reaction and 1 Focus to reduce forced movement affecting you or a willing Engaged ally by up to 10 ft."},{"level":13,"name":"Gravity Anchor","text":"When a gravity spell moves a willing character to an available anchor, they can hold position there until their next turn starts unless they release it."},{"level":17,"name":"Change the Fall","text":"Once per scene, use a Reaction and 1 Focus to reduce fall or collision damage to one willing target at Near by 4 after Armor."},{"level":20,"name":"Bend the Corridor","text":"Once per job use an Action and 3 Focus to select a visible 13 ft radius within Far. Roll Channel once and compare to each unwilling occupant's Athletics. Move each opposed loser and any willing occupant up to 16 ft within the area. Apply ordinary forced movement and hazard rules."}],"Star Oracle":[{"level":1,"name":"","text":"once per scene take +10 on Notice or Investigation to interpret an anomaly or omen."},{"level":3,"name":"","text":"once per scene, use a Reaction and 1 Focus to let a willing ally at Near reroll a failed Discipline test. Use the second result."},{"level":5,"name":"","text":"once per scene after you succeed on a relevant Notice test, give one willing ally +15 Aid on a specific test you have warned them about, usable in that scene."},{"level":9,"name":"Read the Drift","text":"After a successful Notice test about an anomaly, learn one observable sign that would tell an onlooker it is about to intensify."},{"level":13,"name":"Seen in Time","text":"Once per scene, after a visible ally at Near fails Notice, use a Reaction and 1 Focus to let them reroll before any announced consequence. Use the new result."},{"level":17,"name":"Warn the Pilot","text":"Once per scene after Anomaly Sense finds a source, name a test to navigate or secure it and give one willing ally +15 Aid when they attempt that test before the scene ends."},{"level":20,"name":"Foreseen Risk","text":"Once per job, spend a Reaction and 2 Focus to let a willing ally within comms reroll one failed Notice, Pilot, Discipline or Channel test before its consequence. If the reroll succeeds, raise it one degree, maximum 3."}],"Mindwalker":[{"level":1,"name":"Open Channel","text":"You can communicate quietly with one willing visible person at Near. Once per scene take +10 on Empathy to understand a concern they choose to share."},{"level":3,"name":"Psychic Shelter","text":"Once per scene, use a Reaction and 1 Focus when a willing visible Near ally faces neural damage. Reduce that damage by 2."},{"level":5,"name":"Steady Thought","text":"Once per scene after using Open Channel to speak with a willing ally, give them +10 Aid on their next Discipline test before the end of their next turn."},{"level":9,"name":"Brush of Intent","text":"Once per scene while speaking to a visible NPC, roll Channel opposed by Discipline to detect one immediate emotion or goal they are displaying. The GM answers from the scene."},{"level":13,"name":"Second Voice","text":"Open Channel can include two willing visible people. Each participant chooses what to say and can leave the conversation whenever they choose."},{"level":17,"name":"Guard the Mind","text":"Your Psychic Shelter reduces neural damage by 4. If it reduces the hit to zero, the ally can also end Shaken."},{"level":20,"name":"Shared Calm","text":"Once per job, spend an Action and 2 Focus. Choose up to three willing visible Near allies and let each end Shaken or gain 1 Confidence. Each gains +10 Aid on their next Discipline test before their next turn ends."}]}},{"id":"operator","name":"AI Operator","role":"ai","health":8,"reserve":6,"paths":["Exploit Specialist","Hijacker","Network Cartographer"],"trained":["Intrusion","Analysis","Engineering","Scan","Firewall","Gunnery","Encryption","Routing","Sandboxing","Digital Forensics","Data Integrity"],"armor":0,"features":{"Exploit Specialist":[{"level":1,"name":"","text":"gain +10 on your first Breach each scene."},{"level":3,"name":"","text":"once per scene and after you declare the cost, choose to ignore the first point of Trace that attempt would add."},{"level":5,"name":"","text":"once per scene take a Breach or Purge through a hardline as one Security tier lower, minimum 0."},{"level":9,"name":"Breach Analysis","text":"Once per scene on a successful Breach with 2 degrees, identify a physically accessible hardline point that reaches another device on the same zone, if one exists."},{"level":13,"name":"Quiet Cache","text":"Once per scene when your Breach succeeds with 2 degrees or more, reduce your existing Trace in that zone by 1 if it is 1 or 2."},{"level":17,"name":"Countermeasure Read","text":"Once per scene after a defender spends a Reaction against your Breach, learn which reachable system they defended from. If you have a valid route, your next attempt against that system that scene gets +10."},{"level":20,"name":"Master Key","text":"Once per job, spend an Operation and 3 Bandwidth to hack a single seizable device through a hardline. On a win with 1 degree establish a foothold. On a win with 2 or more, establish the foothold and Seize it. Resolve Security, defense, Control duration and Trace normally."}],"Hijacker":[{"level":1,"name":"","text":"your first successful Seize each scene lasts one extra turn."},{"level":3,"name":"","text":"the first Gunnery or Pilot roll you make with a seized asset each scene gets +10."},{"level":5,"name":"","text":"once per scene on your turn, use an available non-damaging Command output on your controlled asset as a free action immediately before you voluntarily release it."},{"level":9,"name":"Take the Controls","text":"Once per scene, on the first Drive of your seized bot or vehicle, give its next Pilot test during that Drive +10. It spends its normal Move."},{"level":13,"name":"Keep It Running","text":"Once per scene after a successful Engaged AI Engineering test while driving a seized device with physical tools, restore 3 Hull to it up to its maximum. The test takes its Drive action."},{"level":17,"name":"Stubborn Control","text":"Once per scene, use a Reaction and 1 Bandwidth to give Firewall +10 when opposing a Purge against an asset you control. You need access to the target controller."},{"level":20,"name":"Precision Drive","text":"Once per job, spend 2 Bandwidth when you Drive a seized asset. Its one Gunnery attack that turn gains +15 and Pierce 2. Its mount cap still applies before situational modifiers."}],"Network Cartographer":[{"level":1,"name":"Map the Zone","text":"Once per scene take +10 on Scan or Analysis to locate a valid route to a specific connected device. On success tell the group where that route can be reached."},{"level":3,"name":"Relay Plan","text":"Once per scene after Map the Zone succeeds, give one ally +10 Aid on the first Engineering test they make to install a relay or hardline on that route that scene."},{"level":5,"name":"Extra Coverage","text":"In Overwatch you can monitor one additional routed zone when using a powered Comms Relay or ship sensor network."},{"level":9,"name":"Pin the Controller","text":"A successful Scan with 2 degrees can also identify one physical controller that can cut or reroute a connection in your monitored zone."},{"level":13,"name":"Return Route","text":"When Trace first reaches 2 in one of your monitored zones, tell the group one currently available alternative route out of that zone, if your sensors show it. The alarm and Trace still resolve."},{"level":17,"name":"Teach the Layout","text":"Once per scene after a successful Analysis test, share the map with up to two willing allies. Each gets +10 Aid to their first Notice or Investigation test based on that map before the scene ends."},{"level":20,"name":"Network Survey","text":"Once per job use an Operation and 2 Bandwidth. Roll Scan to map up to two connected devices in zones you already monitor. On success learn each one’s Security and identify one hardline point per device if available. Give one named ally per mapped device +15 Aid on their next hack of it that scene."}]}},{"id":"sentinel","name":"Sentinel","role":"ai","health":11,"reserve":5,"paths":["Shield","Counterintelligence","Recovery Core","Watchtower","Channel Guard"],"trained":["Firewall","Engineering","Scan","Discipline","Pilot","Command","Encryption","Drone Control","Sandboxing","Failover","Telemetry","Link Scheduling"],"armor":0,"features":{"Shield":[{"level":1,"name":"","text":"once per scene use a Reaction and 1 Bandwidth to reduce direct attack damage by 2 to a willing ally you can see and warn."},{"level":3,"name":"","text":"reduce it by 3."},{"level":5,"name":"","text":"you can use this twice in a scene, still spending a Reaction and Bandwidth each time."},{"level":9,"name":"Cover Warning","text":"When using Shield on an ally, if their incoming damage is reduced to zero, they may move up to 7 ft toward nearby cover immediately if they are standing and have a clear path."},{"level":13,"name":"Protect the Core","text":"Once per scene use a Reaction and 1 Bandwidth to reduce by 3 one instance of digital damage to a willing AI on an authorized reachable core link."},{"level":17,"name":"Follow-Up Cover","text":"When you use Shield, the protected ally gains +1 Armor against their next direct hit before the end of their next turn."},{"level":20,"name":"Crossfire Warning","text":"Once per job use a Reaction and 3 Bandwidth when a single hostile attack or hazard threatens up to three willing allies you can observe and warn. Reduce damage to each chosen ally by 4 after Armor."}],"Counterintelligence":[{"level":1,"name":"","text":"once per scene when you win a Defend test, add 1 Trace to the attacker in that zone in addition to the attack’s failure."},{"level":3,"name":"","text":"once per scene when you successfully Defend, you may clear the attacker’s foothold on the defended device."},{"level":5,"name":"","text":"when you clear a foothold this way, name the attacker’s last reachable relay if your sensors can identify it."},{"level":9,"name":"Detect the Probe","text":"On a successful Defend, learn whether the hostile route uses a physical connector or wireless link if that information can be traced from the defended controller."},{"level":13,"name":"Patch the Opening","text":"Once per scene after winning a Defend, increase the defended device's Security by 1, maximum 3, until the end of your next turn."},{"level":17,"name":"Keep One Path","text":"Once per scene when an intruder succeeds at blocking an authorized route, spend a Reaction and 1 Bandwidth to keep one existing local route through your current controller open to allies until your next turn ends. The original route is still blocked."},{"level":20,"name":"Hard Reset","text":"Once per job, use an Operation and 3 Bandwidth with authorized access to a controller you monitor. Roll Firewall opposed by one intruder. On a win, clear that intruder’s footholds and Control on up to two connected devices in its zone."}],"Recovery Core":[{"level":1,"name":"Diagnostic Recovery","text":"When you handle a Reboot from an adjacent powered Diagnostic Rig, you may attempt Engineering as an Operation. On a success the target reboots with 3 Integrity."},{"level":3,"name":"Restore Service","text":"Once per scene make Engineering as an Operation and spend 1 Bandwidth over an authorized link to an active willing AI. On success restore 2 Integrity."},{"level":5,"name":"Known Backup","text":"When you boot your active character from your named backup, start with 3 Integrity and 2 Bandwidth. Standard backup accessibility and timing apply."},{"level":9,"name":"Check the Hardware","text":"Once per scene, when you succeed in a Reboot with 2 degrees, the revived ally can immediately end Jammed if the diagnostic equipment gives them a working local connection."},{"level":13,"name":"Quiet Startup","text":"The first Firewall test made by a willing AI you reboot that scene gets +10 Aid before the scene ends. Their turn and resource costs still apply."},{"level":17,"name":"Recovery Link","text":"Once per scene, use Restore Service on a willing AI through an authorized relay rather than a direct core link if that power and route are working."},{"level":20,"name":"Emergency Recovery","text":"Once per job use one Operation and 3 Bandwidth at a working Diagnostic Rig with authorized access to up to two Inoperative willing cores. Roll Engineering for each. Each success restores 4 Integrity and 1 Bandwidth to that core."}],"Watchtower":[{"level":1,"name":"Watchtower","text":"Once per scene gain +10 on Scan to detect movement at a connected station."},{"level":5,"name":"Relay instruction","text":"On a success, an ally gains a bonus die on their next check toward the same objective."},{"level":13,"name":"Split watch","text":"Relay instruction can benefit a second ally."},{"level":20,"name":"Emergency watch","text":"Once per job, reroll a failed check to detect movement at a connected station."}],"Channel Guard":[{"level":1,"name":"Channel Guard","text":"Once per scene reserve an accessible backup link. One ally can use it when its primary link drops."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Link Scheduling check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Link Scheduling check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Link Scheduling target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job reroute the signals of all allied devices in your zone for three rounds."}]}},{"id":"tactician","name":"Tactician","role":"ai","health":8,"reserve":5,"paths":["Fire Controller","Navigator","Signals Coordinator"],"trained":["Scan","Gunnery","Pilot","Command","Analysis","Firewall","Routing","Drone Control","Sensor Fusion","Precision Handling","Formation Control"],"armor":0,"features":{"Fire Controller":[{"level":1,"name":"","text":"your Aim Brief grants +15 Aid."},{"level":3,"name":"","text":"an attack that uses your Aim Brief also has Pierce 1."},{"level":5,"name":"","text":"once per scene, you can spend 2 Bandwidth and one Operation to issue Aim Briefs to two different allies."},{"level":9,"name":"Track the Shot","text":"When using Aim Brief, if your named ally scores 2 degrees on that attack, they can identify one safe nearby firing position to the crew using your sensor feed."},{"level":13,"name":"Hold the Angle","text":"Once per scene while in Overwatch, use a Reaction and 1 Bandwidth before an ally shoots as part of Guard. Give them +10 Aid if you have a live sensor view of their target."},{"level":17,"name":"Clean Sightline","text":"Your once-per-scene Aim Brief on a target viewed from two working sensors can let one chosen recipient treat partial cover as open."},{"level":20,"name":"Fire Plan","text":"Once per job, spend one Operation and 3 Bandwidth to issue Aim Briefs to three different willing allies on one visible target before their next turns end. Existing Aim Brief bonuses apply."}],"Navigator":[{"level":1,"name":"","text":"your Aim Link or Aim Brief grants +15 Aid when used for Pilot."},{"level":3,"name":"","text":"use a Reaction and 1 Bandwidth to reduce collision damage by 2 after Armor on a friendly observed vehicle."},{"level":5,"name":"","text":"after a successful Overwatch Scan, your next Aim Brief for a Pilot test that scene costs 0 Bandwidth. It takes an Operation."},{"level":9,"name":"Obstacle Sight","text":"When a successful Scan yields a hazard route, one willing monitored ally gets +10 Aid on the next Pilot test to cross that hazard before the scene ends."},{"level":13,"name":"Lead the Tow","text":"Once per scene, spend a Reaction and 1 Bandwidth to give a willing observed pilot +15 Aid when their tow is threatened by a collision."},{"level":17,"name":"Course Correction","text":"Once per scene when an ally within sensor reach fails Pilot, spend a Reaction and 2 Bandwidth to let them reroll. They keep the new result."},{"level":20,"name":"Shared Course","text":"Once per job after making a successful Overwatch Scan, spend 2 Bandwidth and one Operation to give up to three monitored friendly pilots +15 Aid on their next test to navigate the same named route."}],"Signals Coordinator":[{"level":1,"name":"Keep Contact","text":"Once per scene take +10 to Scan or Engineering when locating a working comms route to a separated ally. A success identifies the next reachable endpoint."},{"level":3,"name":"Warnings Relay","text":"Once per scene when you reserve your Overwatch warning Reaction, choose two willing observers for the same visible trigger. Spend the Reaction once to aid either one."},{"level":5,"name":"Fallback Signal","text":"When a route you are authorized to administer is Jammed, use an Operation and 1 Bandwidth to guide one willing ally to a visible physical hardline or relay endpoint. Their next relevant Engineering test gets +10 Aid."},{"level":9,"name":"Relay Coverage","text":"While in Overwatch you can use a working powered relay to monitor one additional linked zone for Scan and warnings."},{"level":13,"name":"Alert Two Posts","text":"When spending the warning Reaction allowed by Warnings Relay, grant +10 Aid to both eligible recipients if they react to the same trigger by the end of your next turn."},{"level":17,"name":"Clear the Channel","text":"Once per scene after succeeding on Engineering to restore a damaged comms link, let a willing ally using it clear Shaken or call for an available evacuation route."},{"level":20,"name":"Systemwide Warning","text":"Once per job use an Operation and 2 Bandwidth after a successful Scan. Warn up to three monitored allies about one announced hazard. Each may use their Reaction to move up to their Move toward a visible safe point before the hazard resolves."}]}},{"id":"empath","name":"Empath","role":"ai","health":9,"reserve":5,"paths":["Anchor","Liaison","Mediator"],"trained":["Counsel","Command","Influence","Deceive","Analysis","Discipline","Translation","Simulation","Handshake"],"armor":0,"features":{"Anchor":[{"level":1,"name":"","text":"your Reassure grants 1 Confidence and ends Shaken for its recipient. The recipient limit applies."},{"level":3,"name":"","text":"once per scene use a Reaction and 1 Bandwidth to let a willing ally you can reach by comms reroll a failed Discipline test. Use the second result."},{"level":5,"name":"","text":"spend 1 extra Bandwidth to include one additional eligible recipient in a Reassure Operation."},{"level":9,"name":"Calming Routine","text":"Once per scene when Reassure ends Shaken, give the recipient +10 Aid on their next Discipline test before the end of their next turn."},{"level":13,"name":"Stay with Me","text":"Once per scene when a willing ally within comms becomes Shaken, use a Reaction and 1 Bandwidth to let them end Shaken if they spend 1 Confidence now."},{"level":17,"name":"Hold on to Hope","text":"Once per scene when using Reassure on an ally at zero Confidence, restore 2 Confidence to that ally instead of 1, up to their maximum."},{"level":20,"name":"All Voices Heard","text":"Once per job, spend an Operation and 3 Bandwidth to Reassure up to three willing linked allies who have not used their scene limit. Give each 1 Confidence and end Shaken."}],"Liaison":[{"level":1,"name":"","text":"with a believable public identity, take +10 on your first Influence test each scene."},{"level":3,"name":"","text":"after a successful Influence test with 2 degrees, learn one credible condition that would improve a pending offer."},{"level":5,"name":"","text":"once per job after brokering an agreement, ask a willing NPC in that deal to furnish one legitimate credential, audience or escort they can provide."},{"level":9,"name":"Trusted Introduction","text":"Once per scene after a successful Influence test with 2 degrees, a named willing ally who joins the same talk gains +10 Aid on their next relevant Influence test that scene."},{"level":13,"name":"Negotiation Record","text":"When you use Analysis to interpret a recorded bargain and succeed, identify one legitimate term or later witness the crew can check. Once per scene."},{"level":17,"name":"Speak for the Crew","text":"Once per scene you may use a Reaction and 1 Bandwidth to grant +15 Aid on a willing Operator's Influence test against an NPC you can reach over comms. You must have something relevant to contribute."},{"level":20,"name":"Secure the Agreement","text":"Once per job use an Operation and 2 Bandwidth when a willing NPC would accept an agreement after your successful Influence test. Ask them to name one concrete way to keep or verify their promise if they can."}],"Mediator":[{"level":1,"name":"Hear Both Sides","text":"Once per scene take +10 on Counsel to understand a conflict described by two willing participants. They choose what to disclose. On success select a point to help them address in discussion."},{"level":3,"name":"Establish a Pause","text":"After Hear Both Sides succeeds, one willing participant who can hear you gains +10 Aid on a related Empathy, Influence or Discipline test before the scene ends."},{"level":5,"name":"Fair Warning","text":"Once per scene when a willing ally in comms begins a negotiation with a potentially hostile NPC, name one risk identified in conversation. Give the ally +10 Aid on their first Notice or Discipline test against it."},{"level":9,"name":"Name the Trade","text":"On a successful Counsel test with two willing sides, identify one concession each has actually put forward that could be exchanged. The players decide whether to bargain."},{"level":13,"name":"Steady Negotiation","text":"When a willing ally rolls Discipline during a conversation you can hear, once per scene you may spend a Reaction and 1 Bandwidth to give them +15 Aid."},{"level":17,"name":"Exit Terms","text":"Once per job after you succeed on Influence to broker an exit, learn one remaining warning or obligation that the NPC parties can describe before anyone leaves."},{"level":20,"name":"Common Ground","text":"Once per job use one Operation and 2 Bandwidth to speak with willing representatives in a dispute over working comms. On a successful Counsel or opposed Influence test, agree on a one-round pause with participating NPCs, and let up to two willing crew allies clear Shaken."}]}},{"id":"void-ranger","name":"Void Ranger","role":"crew","health":13,"reserve":5,"trained":["Navigation","EVA","Survival","Pilot","Notice","Rescue"],"armor":0,"paths":["Beacon Warden","Wreck Diver"],"features":{"Beacon Warden":[{"level":1,"name":"Beacon Warden","text":"Once per scene, gain +10 on a Navigation check to mark a safe approach."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Navigation check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Navigation target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Navigation check to mark a safe approach as having two additional degrees."}],"Wreck Diver":[{"level":1,"name":"Wreck Diver","text":"Once per scene, gain +10 on a EVA check to extract a drifting survivor."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed EVA check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your EVA target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful EVA check to extract a drifting survivor as having two additional degrees."}]}},{"id":"fleet-steward","name":"Fleet Steward","role":"crew","health":12,"reserve":6,"trained":["Command","Fabrication","Engineering","Influence","Medicine","Protocol"],"armor":0,"paths":["Convoy Marshal","Dockmaster"],"features":{"Convoy Marshal":[{"level":1,"name":"Convoy Marshal","text":"Once per scene, gain +10 on a Command check to coordinate a convoy."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Command check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Command target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Command check to coordinate a convoy as having two additional degrees."}],"Dockmaster":[{"level":1,"name":"Dockmaster","text":"Once per scene, gain +10 on a Fabrication check to restore a damaged berth."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Fabrication check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Fabrication target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Fabrication check to restore a damaged berth as having two additional degrees."}]}},{"id":"wayfinder","name":"Wayfinder","role":"ai","health":9,"reserve":7,"trained":["Sensor Fusion","Routing","Scan","Pilot","Simulation","Telemetry"],"armor":0,"paths":["Echo Cartographer","Route Weaver"],"features":{"Echo Cartographer":[{"level":1,"name":"Echo Cartographer","text":"Once per scene, gain +10 on a Sensor Fusion check to map a sensor shadow."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Sensor Fusion check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Sensor Fusion target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Sensor Fusion check to map a sensor shadow as having two additional degrees."}],"Route Weaver":[{"level":1,"name":"Route Weaver","text":"Once per scene, gain +10 on a Routing check to guide traffic through a relay."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Routing check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Routing target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Routing check to guide traffic through a relay as having two additional degrees."}]}},{"id":"archivist","name":"Archivist","role":"ai","health":10,"reserve":6,"trained":["Data Integrity","Failover","Analysis","Translation","Encryption","Digital Forensics"],"armor":0,"paths":["Archive Custodian","Mirror Core"],"features":{"Archive Custodian":[{"level":1,"name":"Archive Custodian","text":"Once per scene, gain +10 on a Data Integrity check to recover a damaged record."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Data Integrity check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Data Integrity target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Data Integrity check to recover a damaged record as having two additional degrees."}],"Mirror Core":[{"level":1,"name":"Mirror Core","text":"Once per scene, gain +10 on a Failover check to restore a lost subsystem."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Failover check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Failover target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Failover check to restore a lost subsystem as having two additional degrees."}]}},{"name":"Rescue Marshal","id":"rescue-marshal","role":"crew","health":13,"reserve":5,"armor":0,"trained":["Evacuation","Pressure Systems","Rescue","Medicine","Command","EVA"],"paths":["Passage Lead","Seal Keeper"],"features":{"Passage Lead":[{"level":1,"name":"Passage Lead","text":"Once per scene use Evacuation to move one willing civilian group through a safe exit as your Action."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Evacuation check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Evacuation check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Evacuation target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job move two willing groups on one successful Evacuation check."}],"Seal Keeper":[{"level":1,"name":"Seal Keeper","text":"Once per scene identify an intact pressure boundary with a successful Pressure Systems check. The next ally to cross gains one bonus die."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Pressure Systems check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Pressure Systems check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Pressure Systems target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job a successful Pressure Systems check keeps a damaged compartment habitable for three rounds."}]}},{"name":"Signal Custodian","id":"signal-custodian","role":"ai","health":10,"reserve":7,"armor":0,"trained":["Feed Correlation","Link Scheduling","Scan","Routing","Analysis","Failover"],"paths":["Witness Array","Relay Cantor"],"features":{"Witness Array":[{"level":1,"name":"Witness Array","text":"Once per scene use two accessible feeds to pinpoint one moving contact on a successful Feed Correlation check."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Feed Correlation check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Feed Correlation check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Feed Correlation target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job trace two contacts for three rounds while both feeds remain live."}],"Relay Cantor":[{"level":1,"name":"Relay Cantor","text":"Once per scene preserve one allied transmission when a relay goes offline if a second reachable relay exists."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Link Scheduling check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Link Scheduling check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Link Scheduling target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job maintain communications for the whole team through a working alternate relay for three rounds."}]}}];model.skills={"crew":[{"name":"Athletics","attribute":"Body","use":"Climb a shaft, grapple, force a hatch"},{"name":"Brawl","attribute":"Body","use":"Fight unarmed, shove with an improvised strike"},{"name":"Endure","attribute":"Body","use":"Resist exertion, poison and physical collapse"},{"name":"Firearms","attribute":"Reflex","use":"Aim and fire personal ranged weapons"},{"name":"Melee","attribute":"Reflex","use":"Attack with blades and powered hand weapons"},{"name":"Pilot","attribute":"Reflex","use":"Fly a craft, drive a rover or perform a risky maneuver"},{"name":"Stealth","attribute":"Reflex","use":"Stay unseen, hide or shadow someone"},{"name":"Sleight","attribute":"Reflex","use":"Palm a chip, lift a key or work a delicate mechanism"},{"name":"Engineering","attribute":"Mind","use":"Fix machines, install a hardline, defend connected gear"},{"name":"Intrusion","attribute":"Mind","use":"Breach and command reachable digital systems"},{"name":"Investigation","attribute":"Mind","use":"Reconstruct an event from records or physical evidence"},{"name":"Medicine","attribute":"Mind","use":"Treat injury, identify a toxin, stabilize a casualty"},{"name":"Notice","attribute":"Mind","use":"Spot movement, find an ambush"},{"name":"Science","attribute":"Mind","use":"Analyze anomalies, radiation, materials and organisms"},{"name":"Survival","attribute":"Mind","use":"Navigate uncharted terrain, plan shelter or ration supplies"},{"name":"Channel","attribute":"Will","use":"Shape technomancy, spells and gravity effects"},{"name":"Discipline","attribute":"Will","use":"Act through fear, resist coercive and psychic effects"},{"name":"Command","attribute":"Presence","use":"Coordinate others under pressure or direct a group"},{"name":"Empathy","attribute":"Presence","use":"Read motives and calm a willing person"},{"name":"Influence","attribute":"Presence","use":"Negotiate a deal or appeal to shared interests"},{"name":"Deceive","attribute":"Presence","use":"Bluff, impersonate or conceal an intention"},{"name":"Streetwise","attribute":"Presence","use":"Find contacts, contraband and local factions"},{"name":"EVA","attribute":"Reflex","use":"Maneuver a suit, manage a tether, or cross exposed hull in microgravity","example":"Clip to a handhold before pushing across the gap between two cargo modules."},{"name":"Fabrication","attribute":"Mind","use":"Make a part or tool from materials using a workshop or field kit","example":"Cut an adapter so a replacement oxygen line fits an older regulator."},{"name":"Navigation","attribute":"Mind","use":"Chart a transit, calculate an intercept, or find a safe route through debris","example":"Plot the rendezvous window for a lifeboat drifting out of the station’s orbit."},{"name":"Security","attribute":"Reflex","use":"Bypass a mechanical lock or neutralize a physical tripwire","example":"Shim a mechanical latch while an ally holds the scanner out of the camera’s view."},{"name":"Tactics","attribute":"Mind","use":"Study sight lines, identify an ambush, or plan a coordinated approach","example":"Read the gantry layout and identify where the team can cross under cover."},{"name":"Attunement","attribute":"Will","use":"Sense the source, intensity, or pattern of an anomalous signal","example":"Follow the pressure changes near a doorway to locate the source of a gravity echo."},{"name":"Rescue","attribute":"Body","use":"Move a casualty out of danger with a carry, drag, or harness","example":"Drag an injured dockworker behind a pressure door before it closes."},{"name":"Tracking","attribute":"Mind","use":"Follow a trail across physical terrain using marks and patterns","example":"Follow a leaking coolant trail through a busy cargo deck."},{"name":"Remote Handling","attribute":"Reflex","use":"Use manual controls to guide cranes, tugs, or industrial manipulators","example":"Lift a battery pack clear of a damaged cable harness from a crane console."},{"name":"Demolitions","attribute":"Mind","use":"Plan controlled cuts and the safe use of breaching charges","example":"Place a cutter to remove a damaged grille without severing the line behind it."},{"name":"Triage","attribute":"Mind","use":"Sort injuries by urgency and choose the safest treatment order","example":"Identify which of three casualties needs stabilization before transport."},{"name":"Protocol","attribute":"Presence","use":"Navigate official procedure, credentials and emergency jurisdiction","example":"Present the correct emergency orders to a checkpoint officer."},{"name":"Warding","attribute":"Will","use":"Prepare or assess a protective pattern against an anomalous effect","example":"Anchor a field ward around a stretcher crossing a psychic disturbance."},{"name":"Anchor Sense","attribute":"Will","use":"Maintain orientation when supernatural effects distort gravity or direction","example":"Use your own orientation cues to judge which rail is fixed during a gravity shift."},{"name":"Pressure Systems","attribute":"Mind","use":"Read the pressure differential across a hatch.","example":"Identify a safe compartment to shelter evacuees."},{"name":"Evacuation","attribute":"Presence","use":"Coordinate people moving through a threatened zone.","example":"Get the last dockworkers onto a shuttle before the alarm advances."}],"ai":[{"name":"Analysis","attribute":"Compute","use":"Identify patterns, interpret logs and archives"},{"name":"Engineering","attribute":"Compute","use":"Diagnose or repair a connected device"},{"name":"Intrusion","attribute":"Compute","use":"Hack a reachable system"},{"name":"Scan","attribute":"Compute","use":"Survey sensors, spot threats"},{"name":"Gunnery","attribute":"Control","use":"Fire from a shell or a driven asset"},{"name":"Pilot","attribute":"Control","use":"Maneuver a shell or a driven asset"},{"name":"Firewall","attribute":"Resolve","use":"Oppose hostile hacks and digital attacks"},{"name":"Discipline","attribute":"Resolve","use":"Resist coercion or disruptive signals"},{"name":"Command","attribute":"Interface","use":"Coordinate allies during an operation"},{"name":"Counsel","attribute":"Interface","use":"Hear doubt and guide decisions"},{"name":"Influence","attribute":"Interface","use":"Negotiate through voice, text or avatar"},{"name":"Deceive","attribute":"Interface","use":"Bluff or impersonate an authorized user"},{"name":"Encryption","attribute":"Compute","use":"Protect a channel, sign a message, or verify a credential’s authenticity","example":"Check whether the evacuation order bears a valid signature from port control."},{"name":"Routing","attribute":"Compute","use":"Chart a relay path or restore a connection between authorized endpoints","example":"Find a working path around a damaged repeater through the maintenance uplink."},{"name":"Drone Control","attribute":"Control","use":"Operate a remote manipulator or position a controlled drone precisely","example":"Guide a salvage drone’s gripper around fragile power conduits."},{"name":"Sensor Fusion","attribute":"Compute","use":"Compare multiple live feeds to resolve interference or contradictory tracks","example":"Compare heat and range data to tell a real shuttle from a projected decoy."},{"name":"Sandboxing","attribute":"Resolve","use":"Contain and inspect a suspect process in an isolated environment","example":"Run a copy of the suspect signal in a sealed workspace and identify what it tries to access."},{"name":"Translation","attribute":"Interface","use":"Interpret unfamiliar language or bridge communications protocols","example":"Translate a distress packet from an old rescue beacon into a usable call for help."},{"name":"Digital Forensics","attribute":"Compute","use":"Reconstruct the order and source of digital events from authorized evidence","example":"Determine whether a valve closed before its controller restarted."},{"name":"Data Integrity","attribute":"Resolve","use":"Detect and recover from corruption of stored code or memory","example":"Compare a degraded navigation image with a verified checksum and backup."},{"name":"Failover","attribute":"Resolve","use":"Keep your core online across a channel or hardware failure","example":"Switch to an authorized hardline when the wireless repeater loses power."},{"name":"Telemetry","attribute":"Compute","use":"Interpret live machine performance and identify the failing component","example":"Use power, temperature, and motor logs to locate a crawler fault."},{"name":"Precision Handling","attribute":"Control","use":"Operate a controlled manipulator without damaging fragile targets","example":"Use a drone to move a cracked sensor without shifting its mount."},{"name":"Formation Control","attribute":"Control","use":"Coordinate multiple willing shells or craft in shared space","example":"Assign staggered approach lanes to two willing scout drones."},{"name":"Simulation","attribute":"Compute","use":"Compare possible outcomes using known constraints and observed behavior","example":"Model which of two evacuation routes places fewer passengers at risk."},{"name":"Handshake","attribute":"Interface","use":"Establish clear consent and permissions between independent systems","example":"Negotiate read-only telemetry access with a willing shipboard core."},{"name":"Feed Correlation","attribute":"Compute","use":"Compare two accessible feeds for conflicting observations.","example":"Identify which camera still shows the occupied loading bay."},{"name":"Link Scheduling","attribute":"Control","use":"Allocate one working relay between competing users.","example":"Keep an emergency channel open while a scout shell reports in."}]};model.actions={"crew":[{"id":"aim","name":"Aim","timing":"Action","effect":"Choose a visible target. Gain +10 to your next attack against it by the end of your next turn. Moving or taking damage ends Aim."},{"id":"dash","name":"Dash","timing":"Action","effect":"Move up to your Move again. Difficult terrain costs double movement."},{"id":"guard","name":"Guard","timing":"Action","effect":"Name a visible lane or trigger. Spend your Reaction on one legal attack before the trigger finishes. The guard ends at the start of your next turn."},{"id":"help","name":"Help","timing":"Action","effect":"Use a relevant trained skill or tool to give one willing ally +10 Aid on a specified plausible test before their next turn ends."},{"id":"hide","name":"Hide","timing":"Action","effect":"Use concealment and oppose the observer’s Notice. On success you are Hidden from that observer. Your first attack from hiding gains +10.","skill":"Stealth"},{"id":"grapple","name":"Grapple or escape","timing":"Action","effect":"At Engaged, oppose the target’s Athletics. A win Immobilizes the target if you initiated the grapple or releases you if you were held.","skill":"Athletics"},{"id":"first-aid","name":"First Aid","timing":"Action","effect":"At Engaged, spend one Medkit use. On success restore 2 + degrees Vitality once per recipient per scene. Without a kit, a success can stabilize a Downed ally.","skill":"Medicine"},{"id":"reboot","name":"Emergency Reboot","timing":"Action","effect":"Use an adjacent powered Diagnostic Rig. On a successful Engineering check, restore 2 Integrity to an inoperative AI.","skill":"Engineering"},{"id":"count-exits","name":"Count the exits","skill":"Evacuation","timing":"Action","effect":"On success identify one viable exit and how many people can safely cross this round."},{"id":"isolate-compartment","name":"Isolate a compartment","skill":"Pressure Systems","timing":"Action","effect":"Choose an accessible bulkhead. On success identify the safer side and hold the pressure boundary until the end of the next round."}],"ai":[{"id":"scan","name":"Scan a device","timing":"Operation","effect":"Roll against the scene difficulty to learn Security, one known output, and a possible route to a reachable device.","skill":"Scan"},{"id":"watch","name":"Watch a trigger","timing":"Operation","effect":"In Overwatch, reserve your Reaction to warn a monitored ally about a visible trigger. The warning gives +10 Aid on a Notice or Pilot test against that trigger before your next turn."},{"id":"defend","name":"Firewall defense","timing":"Reaction","effect":"Defend an authorized system against hostile intrusion. Roll Firewall and compare the result with the intruder’s check.","skill":"Firewall"},{"id":"drive","name":"Drive","timing":"Operation","effect":"Use your own shell or a seized asset’s movement and one action. For a tracked seized asset, open Device Access in Links. The asset acts at most once per round."},{"id":"switch-mode","name":"Change link mode","timing":"Operation","effect":"Choose Companion, Overwatch, or Isolated in Links and save. Keep your current initiative slot for this encounter."},{"id":"relocate","name":"Move residency","timing":"Operation","effect":"Move to a reachable, willing node and update your host or relay in Links. Keep your current initiative slot for this encounter."},{"id":"verify-feed","name":"Verify a feed","skill":"Feed Correlation","timing":"Operation","effect":"On success the GM identifies whether a reachable feed is live, delayed, or unavailable."},{"id":"reserve-channel","name":"Reserve a channel","skill":"Link Scheduling","timing":"Operation","effect":"Choose two allies on a working relay. On success their next short transmission reaches both ends despite congestion this round."}]};model.pages.push(...[{"id":"rescue-marshal","title":"Rescue Marshal","part":"Operator classes"},{"id":"signal-custodian","title":"Signal Custodian","part":"AI classes"},{"id":"ep-integration","title":"Optional Eclipse Phase integration","part":"Core rules"}]);

model.pages.push({"id":"vision-and-fog","title":"Vision and fog","part":"Core rules"});
function fleetPanel(api, hulls, modules) {
  const dialog=document.createElement('dialog');
  dialog.className='ag-fleet';
  dialog.setAttribute('aria-label','Fleet operations');
  const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const opt=(items,key)=>items.map(([v,l])=>'<option value="'+esc(v)+'" '+(v===key?'selected':'')+'>'+esc(l)+'</option>').join('');
  const button=(id,label)=>'<button type="button" data-do="'+esc(id)+'">'+label+'</button>';
  let actorId=api.initial,sharedKey='',shipId='',tab=api.stationTab?'Overwatch / Overseer':'Shipyard',busy=false,notice='';
  const names=['Shipyard','Chip merchant','Overwatch / Overseer','Party ships'];
  const val=id=>dialog.querySelector('#fleet-'+id)?.value??'';
  const input=(id,label,value='',type='text')=>'<label>'+label+'<input id="fleet-'+id+'" type="'+type+'" value="'+esc(value)+'"></label>';
  const select=(id,label,choices,key)=>'<label>'+label+'<select id="fleet-'+id+'">'+opt(choices,key)+'</select></label>';
  const get=()=>api.list().find(a=>a.id===actorId);
  const id=()=>crypto.randomUUID?.()??Math.random().toString(36).slice(2);
  function sharedView(){
    const records=api.shared();
    if(!records.length)return '<p>Open a ship in Shipyard and use Publish to party to share it.</p>';
    const r=records.find(x=>x.key===sharedKey)??records[0];sharedKey=r.key;
    const s=r.ship,h=hulls[s.hull],load=fleetLoad(modules,s.mods);
    let view=select('shared','Party ships',records.map(x=>[x.key,x.ship.name]),r.key)+'<h3>'+esc(s.name)+'</h3>'+
      '<p>'+esc(s.hull)+' · Hull '+s.integrity+' / '+h.hull+' · '+load.slots+' / '+h.slots+' slots · '+load.power+' / '+h.power+' power · '+s.budget+' credits</p>'+
      '<p>Fitted · '+(s.mods.map(i=>modules[i][0]).join(', ')||'None')+'</p><p>Cargo · '+(s.cargo.map(i=>modules[i][0]).join(', ')||'Empty')+'</p>';
    if(s.img)view+='<img class="fleet-art" src="'+esc(s.img)+'" alt="Ship portrait">';
    for(const station of ['Helm','Engineering','Overwatch']){
      const who=r.stations?.[station]||'';
      view+=r.editable?input('seat-'+station,station,who):'<p>'+station+' · '+esc(who||'Unoccupied')+'</p>';
    }
    if(r.editable){
      view+=input('shared-name','Registered name',s.name)+input('shared-art','Ship image path or URL',s.img)+button('shared-record','Save ship record');
      view+=button('shared-seats','Save stations')+input('shared-hull','Current Hull',s.integrity,'number')+button('shared-health','Save Hull')+
        input('funds','Shipyard credits',s.budget,'number')+button('shared-funds','Set budget')+select('new-fitting','Purchase module',modules.map((m,i)=>[i,m[0]+' · '+m[4]+' cr']))+button('shared-fit','Buy and fit');
      if(s.mods.length)view+=select('stow','Fitted module',s.mods.map((m,i)=>[i,modules[m][0]]))+button('shared-stow','Move to cargo');
      if(s.cargo.length)view+=select('refit','Spare module',s.cargo.map((m,i)=>[i,modules[m][0]]))+button('shared-refit','Refit from cargo');
    }
    if(api.gm&&api.access)view+=select('editor','Ship access',api.users())+button('shared-owner','Grant ship editing')+button('shared-observer','Set view only');
    return view;
  }
  async function sharedAction(cmd){
    const r=api.shared().find(x=>x.key===sharedKey);
    if(!r?.editable)throw Error('Ship edit permission required.');
    const s=r.ship,h=hulls[s.hull],changes={};
    if(cmd==='shared-record'){
      const name=val('shared-name').trim(),img=val('shared-art').trim();
      if(!name)throw Error('Enter a ship name.');
      if(img&&!/^(https?:\/\/|(?:[\w%-]+\/)+|data:image\/(?:png|jpeg|webp|gif);base64,)/i.test(img))throw Error('Use an image URL or a relative asset path.');
      changes['ship.name']=name.slice(0,90);changes['ship.img']=img;
    }else if(cmd==='shared-health')changes['ship.integrity']=number(val('shared-hull'),h.hull);
    else if(cmd==='shared-funds')changes['ship.budget']=number(val('funds'),9999999);
    else if(cmd==='shared-seats')for(const station of ['Helm','Engineering','Overwatch'])changes['stations.'+station]=val('seat-'+station).trim().slice(0,90);
    else if(cmd==='shared-owner'||cmd==='shared-observer'){await api.access(r.key,val('editor'),cmd==='shared-owner'?3:2);return;}
    else{
      const mods=[...s.mods],cargo=[...s.cargo];
      if(cmd==='shared-stow'){const [mod]=mods.splice(number(val('stow'),mods.length-1),1);cargo.push(mod);}
      else{
        const buy=cmd==='shared-fit',mod=buy?number(val('new-fitting'),modules.length-1):cargo.splice(number(val('refit'),cargo.length-1),1)[0];
        const reason=fitMessage(s,modules[mod],h,fleetLoad(modules,mods),buy);if(reason)throw Error(reason);
        mods.push(mod);if(buy)changes['ship.budget']=s.budget-modules[mod][4];
      }
      Object.assign(changes,{'ship.mods':mods,'ship.cargo':cargo});
    }
    await api.editShared(r.key,changes);
  }


  function draw(){
    const actors=api.list(),a=get()??actors[0]; actorId=a?.id;
    const state=cleanFleet(a?.fleet),ships=state.ships,ship=ships.find(s=>s.id===shipId)??ships[0]; shipId=ship?.id;
    let body='';
    if(tab==='Party ships'){body=sharedView();}
    else if(a&&tab==='Shipyard'){
      body='<h3>Commission a ship</h3>'+input('name','Ship name')+select('hull','Hull class',Object.entries(hulls).map(([k,h])=>[k,k+' · '+h.slots+' slots / '+h.power+' power']))+button('create','Commission');
      const published=ship&&api.shared().find(r=>r.source===a.id&&r.ship.id===ship.id);
      if(published){body+=select('ship','Fleet register',ships.map(s=>[s.id,s.name]),shipId)+button('goto-shared','Open shared ship');}
      else if(ship){if(api.gm)body+=button('publish','Publish to party');const h=hulls[ship.hull],load=ship.mods.map(i=>modules[i]),used=load.reduce((n,m)=>n+m[2],0),power=load.reduce((n,m)=>n+m[3],0);
        body+='<hr>'+select('ship','Fleet register',ships.map(s=>[s.id,s.name]),shipId)+'<h3>'+esc(ship.name)+'</h3><p>'+esc(ship.hull)+' · '+h.crew+' berths</p><div class="fleet-meter">'+[['Hull',ship.integrity,h.hull],['Slots used',used,h.slots],['Power used',power,h.power]].map(([label,n,max])=>'<div><span>'+label+'</span><strong>'+n+' / '+max+'</strong></div>').join('')+'</div>';
        body+='<details><summary>Ship record</summary>'+input('shipname','Registered name',ship.name)+button('rename','Rename ship')+input('integrity','Current Hull (0–'+h.hull+')',ship.integrity,'number')+button('integrity','Save Hull')+'</details>';
        if(ship.img)body+='<img class="fleet-art" alt="Ship portrait" src="'+esc(ship.img)+'">';
        body+=input('art','Ship image URL or Foundry asset path',ship.img)+button('art','Save artwork')+(api.pick?button('browse','Browse images'):'')+'<h3>Outfitting</h3>'+input('budget','Shipyard credits',ship.budget,'number')+button('budget','Set budget')+select('module','Module',modules.map((m,i)=>[String(i),m[0]+' · '+m[1]+' · '+m[4]+' cr']))+'<p id="fleet-spec"></p>'+button('install','Buy and install')+
        '<ul>'+load.map((m,i)=>'<li><strong>'+m[0]+'</strong> · '+m[5]+' '+button('remove-'+i,'Move to cargo')+'</li>').join('')+'</ul>'+(!load.length?'<p>No modules fitted.</p>':'')+'<h3>Cargo hold</h3>'+(ship.cargo.length?'<ul>'+ship.cargo.map((mod,i)=>'<li>'+modules[mod][0]+' '+button('refit-'+i,'Refit')+'</li>').join('')+'</ul>':'<p>No spare modules aboard.</p>');
      }
    }else if(a&&tab==='Chip merchant'){
      body='<p>A mnemonic chip costs 100 credits. Installation raises one attribute by 5, up to 100. The purchaser chooses who receives it.</p>';
      if(a.role==='crew'){
        body+='<p>Operator balance · '+a.credits+' credits</p>'+(!api.native?input('credits','Operator credits',a.credits,'number')+button('credits','Set credits'):'')+select('recipient','Install for',(api.recipients?.()??actors).filter(t=>t.id===a.id||t.role==='ai').map(t=>[t.id,t.name]),a.id)+'<div id="fleet-attributes"></div><p id="fleet-preview" aria-live="polite"></p>'+button('buy','Purchase assigned chip');
      }
      const pending=api.pending(a.id);body+='<h3>Awaiting installation</h3>'+(!pending.length?'<p>No assigned chips awaiting installation.</p>':'')+pending.map(c=>'<p>'+esc(c.attr)+' +5 '+button('redeem-'+c.id,'Install chip')+'</p>').join('');
    }else if(a||api.gm){
      const active=a&&onOverseerDuty(a.duty,state.station);
      body=active?'<p>Stay at your station and contest a connected system. A win grants the listed control until the scene ends or the GM revokes access.</p>'+input('station','Station or ship',state.station)+button('station','Take station')+button('leave','Leave station'):'<p>Choose Overseer under Mission role on your character sheet to operate a station.</p>';
      const nodes=api.nodes();
      if(api.gm)body+='<hr>'+select('kind','System type',['Camera','Door','Light','Relay','Other'].map(k=>[k,k]))+input('node','Connected system')+input('effect','Control on a win (e.g. reveal camera feed)')+(api.devices?select('device','Optional map control',[['','Narrative effect'],...api.devices()]):'')+input('tn','GM defense TN',50,'number')+button('node','Connect system')+button('hangar','Add Osiris hangar exercise')+button('reset-access','Reset scene access');
      body+='<h3>Connected systems</h3>'+nodes.map(n=>'<article><strong>'+esc(n.name)+'</strong> · '+esc(n.kind||'System')+' · '+esc(n.grant?'Controlled by '+n.grant.name+' until scene reset or revocation':'GM control')+' · Defense '+n.tn+'<p>'+esc(n.effect)+'</p>'+(active?button('contest-'+n.id,'Opposed d100'):'')+(api.gm?button('revoke-'+n.id,'Revoke control')+button('disconnect-'+n.id,'Disconnect'):'')+'</article>').join('')+(!nodes.length?'<p>The GM can connect cameras, doors, sensors, or relays for this scene.</p>':'')+'<p>'+esc(state.last??'')+'</p>';
    }
    dialog.innerHTML='<header><small>ASTARI GEMINI / FLIGHT DECK</small>'+button('close',api.stationTab?'← Back to character':'Back')+'</header><h2>Fleet operations</h2>'+select('actor','Command profile',actors.map(a=>[a.id,a.name]),actorId)+'<nav>'+names.map((t,i)=>'<button type="button" data-do="tab-'+i+'" aria-pressed="'+(t===tab)+'">'+t+'</button>').join('')+'</nav><main>'+(body||'Create or assign an owned Operator or AI to open a fleet register.')+'</main><footer role="status">'+esc(notice)+'</footer>';
    detail();
  }
  async function pickImage(){
    const close=dialog.onclose;dialog.onclose=null;dialog.close();
    try{return await api.pick();}finally{dialog.showModal();setTimeout(()=>{dialog.onclose=close;},0);}
  }
  function preview(){
    const node=dialog.querySelector('#fleet-preview');if(!node)return;
    const recipient=(api.recipients?.()??api.list()).find(a=>a.id===val('recipient')),attr=val('attr'),payer=get();
    if(!recipient||!payer||!Object.hasOwn(recipient.scores,attr))return;
    const queued=api.pending(recipient.id).filter(c=>c.attr===attr).length;
    const before=Math.min(100,recipient.scores[attr]+5*queued),after=Math.min(100,before+5);
    node.textContent=payer.name+' pays 100 credits ('+payer.credits+' available). '+recipient.name+' · '+attr+' '+before+' → '+after+' (+'+(after-before)+')'+(queued?' after queued chips.':'.');
    const buy=dialog.querySelector('[data-do="buy"]');if(buy)buy.disabled=before===100||payer.credits<100;
  }
  function detail(){
    const out=dialog.querySelector('#fleet-spec');if(out){const m=modules[Number(val('module'))];const s=cleanFleet(get()?.fleet).ships.find(x=>x.id===shipId);const reason=s?fitMessage(s,m,hulls[s.hull],fleetLoad(modules,s.mods),true):'';
    const install=dialog.querySelector('[data-do="install"]');if(install)install.disabled=Boolean(reason);
    out.textContent=(reason||'Fits this ship.')+' '+m[2]+' slots · '+m[3]+' power · '+m[5];}
    const attrs=dialog.querySelector('#fleet-attributes');if(attrs){const a=(api.recipients?.()??api.list()).find(a=>a.id===val('recipient'));attrs.innerHTML=select('attr','Attribute',Object.entries(a?.scores??{}).map(([k,v])=>[k,k+' · '+v]));preview();}
  }
  dialog.onchange=e=>{if(e.target.id==='fleet-shared'){sharedKey=e.target.value;draw();return;}if(e.target.id==='fleet-attr'){preview();return;}if(e.target.id==='fleet-actor'||e.target.id==='fleet-ship'){if(e.target.id==='fleet-actor')actorId=e.target.value;else shipId=e.target.value;notice='';draw();}else if(['fleet-module','fleet-recipient'].includes(e.target.id))detail();};
  const number=(v,max)=>{const n=Number(v);if(!v.trim()||!Number.isInteger(n)||n<0||n>max)throw Error('Enter a whole number from 0 to '+max+'.');return n;};
  dialog.onclick=async e=>{
    const cmd=e.target.closest('[data-do]')?.dataset.do;if(!cmd||busy)return;
    if(cmd==='close'){dialog.close();return;}
    if(cmd.startsWith('tab-')){tab=names[+cmd.slice(4)];notice='';draw();return;}
    const a=get();
    if(cmd==='goto-shared'){sharedKey=api.shared().find(r=>r.source===a?.id&&r.ship.id===shipId)?.key;tab='Party ships';draw();return;}
    if(cmd.startsWith('shared-')){busy=true;try{await sharedAction(cmd);notice='Ship register updated.';}catch(error){notice=error.message;}finally{busy=false;draw();}return;}
    if(!a&&!api.gm)return;
    busy=true;notice='';
    try{
      const f=cleanFleet(a?.fleet);const s=f.ships.find(x=>x.id===shipId);
      if(cmd==='publish'){await api.publish(a,s);tab='Party ships';sharedKey=api.shared().find(r=>r.source===a.id&&r.ship.id===s.id)?.key;return;}
      if(cmd==='create'){const name=val('name').trim(),hull=val('hull');if(!name)throw Error('Enter a ship name.');shipId=id();f.ships.push({id:shipId,name:name.slice(0,90),hull,img:'',budget:0,mods:[]});}
      else if(cmd==='rename'){const name=val('shipname').trim();if(!name)throw Error('Enter a registered name.');s.name=name.slice(0,90);notice='Ship renamed.';}
      else if(cmd==='integrity'){s.integrity=number(val('integrity'),hulls[s.hull].hull);notice='Hull updated.';}
      else if(cmd==='budget')s.budget=number(val('budget'),9999999);
      else if(cmd==='art'||cmd==='browse'){const src=(cmd==='browse'?await pickImage():val('art')).trim();if(cmd==='browse'&&!src)return;if(src&&!/^(https?:\/\/|(?:[\w%-]+\/)+|data:image\/(?:png|jpeg|webp|gif);base64,)/i.test(src))throw Error('Use an image URL or relative asset path.');s.img=src;}
      else if(cmd==='install'||cmd.startsWith('refit-')){
        const buy=cmd==='install', slot=Number(cmd.slice(6)), mod=buy?Number(val('module')):s.cargo[slot], part=modules[mod];
        if(!part)throw Error('Select an available module.');
        const reason=fitMessage(s,part,hulls[s.hull],fleetLoad(modules,s.mods),buy);
        if(reason)throw Error(reason);
        if(buy)s.budget-=part[4];else s.cargo.splice(slot,1);
        s.mods.push(mod);notice=part[0]+' fitted.';
      }
      else if(cmd.startsWith('remove-')){const i=Number(cmd.slice(7));if(!Number.isInteger(i)||i<0||i>=s.mods.length)throw Error('Module unavailable.');s.cargo.push(...s.mods.splice(i,1));notice='Module stowed. Refit it from cargo at no charge.';}
      else if(cmd==='credits'){await api.save(a.id,{credits:number(val('credits'),9999999)});return;}
      else if(cmd==='buy'){const target=(api.recipients?.()??api.list()).find(x=>x.id===val('recipient')),attr=val('attr');if(a.role!=='crew'||!target||(target.id!==a.id&&target.role!=='ai')||!Object.hasOwn(target.scores,attr)||target.scores[attr]>=100||a.credits<100)throw Error('Check the recipient, attribute cap, and Operator balance.');if(target.scores[attr]+5*api.pending(target.id).filter(c=>c.attr===attr).length>=100)throw Error('Pending chips already cover the remaining attribute points.');(f.chips??=[]).push({id:id(),to:target.id,attr});await api.save(a.id,{fleet:f,credits:a.credits-100});notice='Chip purchased. Select the recipient and install it.';return;}
      else if(cmd.startsWith('redeem-')){const chip=api.pending(a.id).find(c=>c.id===cmd.slice(7));if(!chip)throw Error('Chip unavailable.');if(a.scores[chip.attr]>=100)throw Error('Attribute already at maximum.');(f.installed??=[]).push(chip.id);await api.save(a.id,{fleet:f,attribute:[chip.attr,Math.min(100,a.scores[chip.attr]+5)]});notice='Upgrade installed.';return;}
      else if(cmd==='station'){if(!onOverseerDuty(a.duty,f.station))throw Error('Choose the Overseer mission role first.');if(!val('station').trim())throw Error('Name the station first.');f.station=val('station').trim().slice(0,100);}
      else if(cmd==='leave'){f.station='';}
      else if(cmd==='node'){const name=val('node').trim(),effect=val('effect').trim(),tn=number(val('tn'),100);if(!name||!effect||!tn)throw Error('Supply a system, control effect, and defense TN from 1 to 100.');await api.setNodes([...api.nodes(),{id:id(),name,effect,tn,kind:val('kind'),device:val('device')}]);return;}
      else if(cmd==='reset-access'){await api.setNodes(api.nodes().map(n=>({...n,grant:null,revision:id()})));return;}
      else if(cmd==='hangar'){
        const nodes=api.nodes(),samples=[['camera','Hangar camera','Reveal the patrol route for the team.',45],['door','Bay access door','Open the route to the cargo deck.',55]];
        await api.setNodes([...nodes,...samples.filter(([key])=>!nodes.some(n=>n.id==='osiris-'+key)).map(([key,name,effect,tn])=>({id:'osiris-'+key,kind:key==='camera'?'Camera':'Door',name,effect,tn,revision:id()}))]);return;
      }
      else if(cmd.startsWith('revoke-')){await api.setNodes(api.nodes().map(n=>n.id===cmd.slice(7)?{...n,grant:null,revision:id()}:n));return;}
      else if(cmd.startsWith('disconnect-')){await api.setNodes(api.nodes().filter(n=>n.id!==cmd.slice(11)));return;}
      else if(cmd.startsWith('contest-')){if(!onOverseerDuty(a.duty,f.station)||!f.station)throw Error('An Overseer must take a station first.');const n=api.nodes().find(n=>n.id===cmd.slice(8));if(!n)throw Error('System disconnected.');f.last=await api.contest(a,n);notice=f.last;}
      else return;
      await api.save(a.id,{fleet:f});
    }catch(err){notice=err.message;const status=dialog.querySelector('footer');if(status)status.textContent=notice;busy=false;return;}finally{if(busy){busy=false;draw();}}
  };
  document.body.append(dialog);dialog.onclose=()=>dialog.remove();draw();dialog.showModal();
}

function openOfflineFleet(stationTab=false){
 const roster=()=>saved.map(c=>({id:c.id,name:c.name||'Unnamed profile',role:c.role,duty:c.duty,credits:c.credits??0,scores:c.scores,fleet:c.fleet??{}}));
 const shared=()=>JSON.parse(localStorage.getItem('astari-party-ships')||'[]');
 const store=rows=>localStorage.setItem('astari-party-ships',JSON.stringify(rows));
 const api={shared,publish:(a,s)=>{const rows=shared();if(!rows.some(r=>r.source===a.id&&r.ship.id===s.id))store([...rows,{key:a.id+'-'+s.id,source:a.id,ship:s,editable:true,stations:{}}]);},
 editShared:(key,changes)=>{const rows=shared(),record=rows.find(r=>r.key===key);if(!record)throw Error('Ship unavailable.');for(const [path,v] of Object.entries(changes)){const [part,field]=path.split('.');record[part][field]=v;}store(rows);},gm:true,stationTab,pick:()=>new Promise(resolve=>{const input=document.createElement('input');input.type='file';input.accept='image/png,image/jpeg,image/webp,image/gif';input.oncancel=()=>resolve('');input.onchange=()=>{const f=input.files[0];if(!f)return resolve('');if(f.size>700000){alert('Choose an image smaller than 700 KB or paste its URL.');return resolve('');}const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>resolve('');r.readAsDataURL(f);};input.click();}),initial:selectedId,list:roster,pending(id){const used=roster().find(a=>a.id===id)?.fleet.installed??[];return roster().flatMap(a=>a.fleet.chips??[]).filter(x=>x.to===id&&!used.includes(x.id));},
 async save(id,{fleet,credits,attribute}){const c=saved.find(x=>x.id===id);const previous={duty:c.duty,fleet:c.fleet,credits:c.credits,scores:{...c.scores}};if(fleet){if(!c.duty&&c.fleet?.station||c.duty==='auto'&&c.fleet?.station)c.duty='overseer';c.fleet=fleet;}if(credits!=null)c.credits=credits;if(attribute)c.scores[attribute[0]]=attribute[1];save();if(!storageAvailable){Object.assign(c,previous);renderProfiles();throw Error('Could not save this change. Free browser storage or use an image link.');}renderProfiles();},
 nodes:()=>JSON.parse(localStorage.getItem('astari-fleet-endpoints')||'[]'),setNodes:n=>localStorage.setItem('astari-fleet-endpoints',JSON.stringify(n)),
 contest(a,n){const c=saved.find(x=>x.id===a.id),ep=field('rules').value==='ep2',tn=contestTarget((a.scores[a.role==='ai'?'Compute':'Mind']??0)+(c.skills.Intrusion??0),ep),defense=contestTarget(n.tn,ep),x=game.roll(),y=game.roll(),face=v=>ep?AstariCampaign.format(v%100):v,result=ep?AstariCampaign.outcome:game.result,wins=ep?AstariCampaign.opposed:game.wins;const won=wins(result(x,tn),result(y,defense));if(won)api.setNodes(api.nodes().map(node=>node.id===n.id?{...node,grant:{name:a.name}}:node));return a.name+' · '+n.name+' · Intrusion '+face(x)+' / '+tn+' vs defense '+face(y)+' / '+defense+' · '+(won?n.effect:'Defense holds');}};
 fleetPanel(api,HULLS,MODULES);
}
document.addEventListener('click',e=>{if(e.target.closest('[data-open-fleet]')){e.preventDefault();openOfflineFleet(Boolean(e.target.closest('[data-fleet-station]')));}});

  Object.assign(model,{"classes":[{"id":"vanguard","name":"Vanguard","role":"crew","health":15,"reserve":4,"paths":["Bulwark","Breach Trooper","Heavy Gunner"],"trained":["Athletics","Brawl","Endure","Firearms","Melee","Notice","Command","EVA","Tactics","Rescue"],"armor":2,"features":{"Bulwark":[{"level":1,"name":"","text":"once per scene, use your Reaction to take a direct hit meant for an Engaged ally. Apply your own Armor where applicable. The ally remains in place."},{"level":3,"name":"","text":"reduce the redirected damage by 2 after Armor."},{"level":5,"name":"","text":"gain 1 Confidence if the redirected hit leaves you above 0 Vitality."},{"level":9,"name":"Shield Step","text":"When you redirect a hit with Bulwark, you can move up to 10 ft into Engaged range of the ally before taking it. You need a clear path."},{"level":13,"name":"Take Cover","text":"Once per scene after you redirect a hit, the protected ally can move 7 ft into cover immediately. Their Reaction stays available."},{"level":17,"name":"Reinforced Guard","text":"When Hold the Line grants Armor, a willing ally within Engaged of you also gains +1 Armor while they remain in range. This benefit ends with your Guard."},{"level":20,"name":"Last Line","text":"Once per job when up to three allies at Near would take damage from the same attack or hazard, use your Reaction and 2 Focus to reduce each ally's damage by 6 after Armor."}],"Breach Trooper":[{"level":1,"name":"","text":"if you move at least 10 ft before attacking at Near with a shotgun, treat partial cover as open."},{"level":3,"name":"","text":"your first shotgun hit each turn deals +1 damage if you moved at least 10 ft first."},{"level":5,"name":"","text":"once per scene, that hit also Dazes its target."},{"level":9,"name":"Shock Entry","text":"Once per scene after your shotgun hits with 2 degrees following a move of at least 10 ft, one other hostile creature within 7 ft of the target is Shaken if it can hear or see the breach."},{"level":13,"name":"Clear the Lane","text":"Your first qualifying shotgun attack after moving at least 10 ft in a scene treats reinforced cover as partial cover. Breach Trooper still treats ordinary partial cover as open."},{"level":17,"name":"Follow Through","text":"When your shotgun hit drops a target to 0 Vitality or Hull, move up to 10 ft immediately. Once per round."},{"level":20,"name":"Decisive Breach","text":"Once per job, spend 2 Focus when attacking with a shotgun after moving at least 10 ft. Make one attack against each of two targets within Near. Both shots must be available. Apply your level damage bonus to one hit."}],"Heavy Gunner":[{"level":1,"name":"Stable Platform","text":"Once per scene, ignore the Heavy penalty on a Burst attack after moving up to 10 ft on that turn. You can also take +10 once per scene on an Athletics test to anchor a heavy weapon or mount."},{"level":3,"name":"Fire Control","text":"Once per scene when your Burst hits with 2 degrees, the target is Slowed. A non-sapient mobile machine can be Slowed by the same effect."},{"level":5,"name":"Watch the Gap","text":"A Guard attack with a Burst weapon can use Burst. If you spend two shots and hit, give one willing ally who sees the attack +10 Aid on their next Firearms test against that target by the end of their next turn."},{"level":9,"name":"Controlled Sweep","text":"Once per scene when firing a Burst, choose one visible enemy within 10 ft of the target. On a hit that earns 2 degrees, the chosen enemy is Shaken."},{"level":13,"name":"Steady Mount","text":"Take +10 on your first Burst attack each scene when you have stayed in place since the start of your current turn or fire from a stable vehicle mount."},{"level":17,"name":"Reserve Feed","text":"Your first Burst each scene adds its normal +1 base damage while spending only one shot. At least one shot must be loaded."},{"level":20,"name":"Lock the Corridor","text":"Once per job, spend 2 Focus as an Action to fire a Burst and establish Guard on the same lane. On a hit the target is Slowed. The later Guard attack spends its own ammunition and Reaction."}]}},{"id":"operative","name":"Operative","role":"crew","health":10,"reserve":5,"paths":["Infiltrator","Blade Ghost","Recon Scout"],"trained":["Stealth","Sleight","Firearms","Melee","Deceive","Investigation","Intrusion","Security","Tracking"],"armor":1,"features":{"Infiltrator":[{"level":1,"name":"","text":"once per scene, take +10 on a Deceive test when impersonating a role you have prepared."},{"level":3,"name":"","text":"a successful impersonation with 2 degrees also gets an incidental credential or escort that the fooled NPC could legitimately provide."},{"level":5,"name":"","text":"once per job, prepare a second plausible identity during a breather, with ordinary props sourced from the location."},{"level":9,"name":"Cover Story","text":"Once per scene when your prepared impersonation succeeds, one willing ally posing as your escort gets +10 Aid on the next related Deceive or Influence test that scene."},{"level":13,"name":"Credential Audit","text":"On 2 degrees with Investigation or Deceive, ask which person can provide one real permission you need. The GM names the contact and the needed proof."},{"level":17,"name":"Keep the Cover","text":"Once per scene, reroll a failed Deceive test that would expose your prepared identity. Use the second result."},{"level":20,"name":"Open the Door","text":"Once per job, after you succeed on Deceive with 2 degrees against a person who can authorize passage, your party can pass one checkpoint under that identity. Physical searches can still expose concealed objects."}],"Blade Ghost":[{"level":1,"name":"","text":"once per scene, a Melee hit from Hidden deals +2 damage."},{"level":3,"name":"","text":"that hit has Pierce 2."},{"level":5,"name":"","text":"it also Dazes the target if the hit earns at least 2 degrees."},{"level":9,"name":"In and Out","text":"After a Melee attack from Hidden hits, you may move up to 7 ft into available concealment. Once per scene."},{"level":13,"name":"Silent Takedown","text":"When a Melee hit from Hidden drops a non-boss enemy to 0, take +10 on your next Hide test that scene if no observer has a clear line of sight to you."},{"level":17,"name":"Blade Cover","text":"Once per scene when a creature attacks an Engaged ally and you are Hidden from that attacker, use a Reaction and 1 Focus to make a legal Melee attack. Roll it after their attack resolves."},{"level":20,"name":"Ghost Cut","text":"Once per job, spend 2 Focus when you make a Melee attack from Hidden. On a hit gain Pierce 3, deal +3 damage, and Daze the target. At 2 degrees the target is also Exposed."}],"Recon Scout":[{"level":1,"name":"Survey Route","text":"Once per scene take +10 on Notice, Investigation or Survival to find a concealed approach or identify a visible trap. On success say which approach you report to the crew."},{"level":3,"name":"Field Report","text":"After you use Survey Route successfully, give one willing ally +10 Aid on a related Stealth, Notice or Survival test before the scene ends."},{"level":5,"name":"Quiet Checkpoint","text":"Once per scene when you successfully Hide, choose a willing Engaged ally with concealment. They get +10 Aid on their next Hide test before your next turn ends."},{"level":9,"name":"Read the Ambush","text":"If you succeed on Notice to identify an ambush, warn one ally who can hear you. That ally gains +10 Aid on their first defense or movement test against it."},{"level":13,"name":"Route Memory","text":"When you retrace a path you personally surveyed, once per scene reroll a failed Survival or Stealth test caused by an obstacle on that path. Use the second result."},{"level":17,"name":"Clear a Way","text":"Once per scene after you find a safe route with Notice or Survival, choose up to two willing allies. Each gets +10 Aid on their first test to use the route that scene."},{"level":20,"name":"Undetected Entry","text":"Once per job, roll Stealth for an approach you have surveyed. On 2 degrees, up to three willing allies behind you can use your result against the same observers until they separate, attack or leave concealment."}]}},{"id":"ace","name":"Ace","role":"crew","health":11,"reserve":5,"paths":["Courier","Interceptor","Rescue Pilot"],"trained":["Pilot","Firearms","Notice","Athletics","Survival","Engineering","Discipline","EVA","Navigation","Remote Handling"],"armor":1,"features":{"Courier":[{"level":1,"name":"","text":"add 7 ft to your Move while wearing a working Sealed Suit with thrusters. Add 1 band to your vehicle’s maximum Move when personally at the helm."},{"level":3,"name":"","text":"once per scene, a successful risky Pilot test bypasses one obstacle without using extra Move."},{"level":5,"name":"","text":"after a favorable opposed Pilot result in a chase, you can open or close one additional band once per scene."},{"level":9,"name":"Traffic Line","text":"Once per scene when you pass an obstacle with Pilot, one following ally who receives your route gets +10 Aid on their next Pilot test to pass the same obstacle."},{"level":13,"name":"Hold the Course","text":"After a successfully contested Pilot move in your vehicle, use a Reaction and 1 Focus to reduce collision damage to your craft by 3 before the start of your next turn."},{"level":17,"name":"Carry Them Through","text":"Once per scene when you safely pass a hazard while towing a compatible asset, the asset passes the same hazard and remains on your tow line."},{"level":20,"name":"Run the Blockade","text":"Once per job as part of your Move, spend 2 Focus and make a Pilot test to cross a contested route. On 2 degrees, advance three bands and pick one linked friendly craft that can use the passage on its next turn with +15 Aid."}],"Interceptor":[{"level":1,"name":"","text":"take +10 on your first Firearms attack each scene after moving at least 10 ft or steering a craft one band."},{"level":3,"name":"","text":"your mounted weapon hits have Pierce 1."},{"level":5,"name":"","text":"once per scene, a successful attack with a mounted weapon also Slows a moving vehicle until its pilot’s next turn ends. A vehicle’s reduced Move is rounded down to a minimum of one band."},{"level":9,"name":"Vector Fire","text":"Once per scene when you hit with a mounted weapon after moving a band, expose one weakness in the target's flight path. A willing ally you can contact gets +10 Aid on their next attack against that vehicle before your next turn ends."},{"level":13,"name":"Close Pursuit","text":"Once per round after winning opposed Pilot in a chase, your mounted weapon attack on that quarry gains +10 until your turn ends."},{"level":17,"name":"Controlled Burst","text":"On your first successful mounted weapon hit in a scene, deal +2 damage if you moved at least one band this turn."},{"level":20,"name":"Clean Intercept","text":"Once per job when a vehicle you can reach in one band would escape pursuit at Distant, spend a Reaction and 2 Focus and oppose Pilot. On a win close one band and make one legal mounted weapon attack if that mount has yet to fire this round."}],"Rescue Pilot":[{"level":1,"name":"Secure the Pickup","text":"Once per scene take +10 on Pilot to approach a stranded target or dock at a damaged airlock. On success name a safe point where rescuers can work."},{"level":3,"name":"Tractor Line","text":"Once per scene after a successful Pilot test at Engaged docking distance, tow one compatible disabled craft with a working coupling. While towing, your vehicle Move is reduced by one band, minimum one."},{"level":5,"name":"Brace the Passengers","text":"When your piloted vehicle takes collision damage, once per scene use a Reaction and 1 Focus to reduce the final damage by 3. Every passenger in a secured seat remains seated."},{"level":9,"name":"Tight Landing","text":"When using Secure the Pickup, a success with 2 degrees grants your craft partial cover from one announced direction until it next moves."},{"level":13,"name":"Get Them Aboard","text":"Once per scene, on a successful docking Pilot test, one willing adjacent character can board using their Reaction if the hatch is open and the transfer is safe."},{"level":17,"name":"Rescue Under Fire","text":"Once per scene, during your Move, spend 1 Focus to steer one band to a willing distressed craft before your normal movement. Apply any hazard test and follow normal towing limits."},{"level":20,"name":"Bring Them Home","text":"Once per job when a collision would disable your craft, use a Reaction and 2 Focus and roll Pilot. On success end with 1 Hull and complete one safe docking or landing if a reachable place exists."}]}},{"id":"engineer","name":"Engineer","role":"crew","health":11,"reserve":5,"paths":["Dronewright","Saboteur","Systems Architect","Drydock Rigger","Habitat Tender"],"trained":["Engineering","Intrusion","Science","Investigation","Notice","Firearms","Pilot","Fabrication","Demolitions","Pressure Systems"],"armor":1,"features":{"Dronewright":[{"level":1,"name":"","text":"you may recover 2 Hull on an owned drone when first deploying it each scene."},{"level":3,"name":"","text":"you may move one linked owned drone up to 10 ft once per round for free. This movement counts against that drone’s Move if it is driven in that round."},{"level":5,"name":"","text":"once per scene, add +2 damage to an attack you make while driving your owned drone."},{"level":9,"name":"Recovery Clamp","text":"Once per scene, an owned drone you Drive can use its action to move an Engaged unattended object of up to 40 kg into its cargo hold or to an adjacent square."},{"level":13,"name":"Remote Repair","text":"You can use Field Repair at the separation between an owned drone and its target if that drone is Engaged and has tools. Spend your Action and resource, and use the drone’s action for the round."},{"level":17,"name":"Armored Housing","text":"One owned drone you maintain during a safe rest has +1 maximum Hull per Engineer level from 17 through 20 and +1 Armor until you prepare a different drone."},{"level":20,"name":"Field Rebuild","text":"Once per job, spend an Action and 3 Focus with a Tool Kit at Engaged to bring one recoverable disabled drone to half its maximum Hull, rounded up. It becomes available to Drive on a later turn."}],"Saboteur":[{"level":1,"name":"","text":"ignore 1 point of Trace gained from one hack you attempted over a hardline each scene."},{"level":3,"name":"","text":"once per scene when Command toggles a device off, you may delay its own audible or visible fault alarm until the end of your next turn. Network Trace still uses its rules."},{"level":5,"name":"","text":"on one hardline hack per scene, treat Security as one tier lower to a minimum of 0."},{"level":9,"name":"Read the Wiring","text":"After a successful Engineering or Science test to identify a device's functions, learn one local service port and one non-destructive shutdown method, if available."},{"level":13,"name":"Quiet Reset","text":"Once per scene when you clear a device's network lockout using its authorized reset, grant +10 Aid to the next ally who hacks that device before the scene ends."},{"level":17,"name":"Isolate the Fault","text":"When Purge Cable succeeds, one connected ally may immediately choose to disconnect a second nearby device they own as a free action. The ally chooses its reconnection."},{"level":20,"name":"Take the Grid","text":"Once per job, spend 3 Focus and an Action at a physically reachable controller you have authorized access to or a foothold on. On a successful Engineering test at its Security modifier, power down up to three connected non-critical fixtures until the end of your next turn."}],"Systems Architect":[{"level":1,"name":"Reinforce a Position","text":"Once per scene, spend an Action with a Tool Kit at Engaged to improve an existing piece of partial cover to reinforced cover. It lasts until the scene ends or the cover is destroyed."},{"level":3,"name":"Safe Route","text":"During a breather place one working Comms Relay or Hardline Spool you own. The next ally to use that route for an authorized system check takes +10 Aid that scene."},{"level":5,"name":"Spare Power","text":"Once per scene take +10 on Engineering to restore ordinary power to one small room, terminal or lift. Existing access restrictions still apply."},{"level":9,"name":"Hardened Panel","text":"Once per scene as an Action, use a Tool Kit at an authorized device to increase its Security by one tier, maximum 3, until the end of your next turn."},{"level":13,"name":"Rapid Reinforcement","text":"Using Reinforce a Position can also repair a small damaged section of the cover if you have enough material nearby. One ally behind it can stand from prone as a free action."},{"level":17,"name":"Redundant Feed","text":"Spend an Action and 1 Focus at a powered core you own. A willing AI using it can recover 2 Integrity once per scene, up to their maximum."},{"level":20,"name":"Emergency Grid","text":"Once per job, spend an Action and 3 Focus at a powered control with a Tool Kit. On a successful Engineering test, restore service to one room for one scene and set up one working authorized comms route through it."}],"Drydock Rigger":[{"level":1,"name":"Drydock Rigger","text":"Once per scene gain +10 on Engineering to fabricate a replacement ship fitting."},{"level":5,"name":"Relay instruction","text":"On a success, an ally gains a bonus die on their next check toward the same objective."},{"level":13,"name":"Split watch","text":"Relay instruction can benefit a second ally."},{"level":20,"name":"Emergency watch","text":"Once per job, reroll a failed check to fabricate a replacement ship fitting."}],"Habitat Tender":[{"level":1,"name":"Habitat Tender","text":"Once per scene stabilize a failing life-support fixture until the end of the next round on a successful Pressure Systems check."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Pressure Systems check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Pressure Systems check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Pressure Systems target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job keep one refuge habitable for the remainder of a scene."}]}},{"id":"field-medic","name":"Field Medic","role":"crew","health":11,"reserve":5,"paths":["Trauma Surgeon","Biohacker","Hazard Medic"],"trained":["Medicine","Science","Empathy","Endure","Discipline","Notice","Firearms","Triage"],"armor":1,"features":{"Trauma Surgeon":[{"level":1,"name":"","text":"once per scene, use a Reaction to attempt First Aid when an Engaged ally becomes Downed. Use a Medkit."},{"level":3,"name":"","text":"heal 2 more Vitality if the target was Downed."},{"level":5,"name":"","text":"a target revived by this Reaction can stand immediately and move up to 7 ft to a reachable point."},{"level":9,"name":"Triage Judgment","text":"When you attempt First Aid on a Downed ally, take +10 to Medicine. This applies whether you spend an Action or use your subclass Reaction."},{"level":13,"name":"Move the Casualty","text":"After your First Aid stabilizes or revives an ally, you may move them up to 7 ft into nearby cover with their agreement. Apply normal carry and route limits."},{"level":17,"name":"Second Intervention","text":"Once per scene, you can give one ally a second use of First Aid in that scene. Spend the normal Action and Medkit use."},{"level":20,"name":"Emergency Theatre","text":"Once per job, spend an Action, 2 Focus and one Medkit use at Engaged. Restore 10 Vitality to one living ally at 0 Vitality and let them stand. They still need a free route to move."}],"Biohacker":[{"level":1,"name":"","text":"once per scene, end Slowed on an ally you heal."},{"level":3,"name":"","text":"when you succeed on a Medicine test to diagnose a toxin, prepare one dose of protection that gives +15 Aid on the recipient’s next Endure test against it that scene."},{"level":5,"name":"","text":"you may divide that protection into two doses for two recipients."},{"level":9,"name":"Exposure Trial","text":"After successful Medicine to identify a hazard, one willing ally you can reach gets +10 Aid on their next Endure test against that hazard before the scene ends."},{"level":13,"name":"Precise Dose","text":"When you use Stimulant, choose Endure, Athletics or Discipline for its Aid. The ally can spend it on that chosen test by the end of their next turn."},{"level":17,"name":"Second Sample","text":"When a toxic exposure forces Endure, once per scene a willing ally you can treat with a Medkit may reroll their failed test. Spend your Reaction and one Medkit use. They keep the reroll."},{"level":20,"name":"Adaptive Treatment","text":"Once per job, spend an Action and 2 Focus to treat up to two willing Engaged allies. Each restores 6 Vitality and ends one condition caused by the biological hazard you already diagnosed."}],"Hazard Medic":[{"level":1,"name":"Rapid Assessment","text":"Once per scene take +10 on Medicine or Science to identify a visible environmental danger or the quickest way to protect someone from it."},{"level":3,"name":"Pressure Seal","text":"Once per scene use an Action and a Medkit use at Engaged to seal a damaged Sealed Suit. The suit resumes protection if it has oxygen left."},{"level":5,"name":"Working in Danger","text":"Once per scene when applying First Aid inside an environmental hazard, give a willing recipient +10 Aid on their next Endure test against that hazard."},{"level":9,"name":"Exposure Kit","text":"Once per scene before a living ally at Engaged takes damage from fire or radiation, use a Reaction, 1 Focus and supplies to reduce that damage by 3 after Armor."},{"level":13,"name":"Evacuation Check","text":"If you succeed on Medicine to assess an unprotected casualty in a dangerous area, give one willing ally +15 Aid on a related rescue movement or treatment test that scene."},{"level":17,"name":"Field Shelter","text":"Once per scene, spend an Action, 1 Focus and one Medkit use to set up a protective barrier at Engaged with appropriate supplies. One patient using it reduces incoming environmental damage by 3 until your next turn ends."},{"level":20,"name":"Mass Decontamination","text":"Once per job, spend 2 Focus and two Medkit uses at a safe treatment point. In five minutes treat up to three willing allies, restore 6 Vitality to each and clear one effect from radiation or toxins you can treat."}]}},{"id":"envoy","name":"Envoy","role":"crew","health":10,"reserve":5,"paths":["Commander","Diplomat","Fixer"],"trained":["Command","Empathy","Influence","Deceive","Streetwise","Discipline","Notice","Tactics","Protocol"],"armor":1,"features":{"Commander":[{"level":1,"name":"","text":"once per scene when a Command test succeeds under pressure, one willing ally who heard you gains 1 Confidence."},{"level":3,"name":"","text":"one Help action can give +10 Aid to two different allies for the same objective."},{"level":5,"name":"","text":"once per scene, one successful ally attack using your Aid gains one degree, to a maximum of 3."},{"level":9,"name":"Common Signal","text":"Once per scene, when granting Help, one recipient may move up to 7 ft using their Reaction before attempting the task. The recipient must have a clear path."},{"level":13,"name":"Confident Advance","text":"One willing ally using your Commander's Confidence grant can also stand from prone without spending Move at the start of their next turn."},{"level":17,"name":"Hold Together","text":"Once per scene, when a willing ally within comms becomes Shaken, use a Reaction and 1 Focus to clear Shaken or give them 1 Confidence."},{"level":20,"name":"Unified Push","text":"Once per job spend an Action and 2 Focus. Give up to three willing allies who can hear you +15 Aid on one attack or movement test each before the end of their next turn. Each ally can choose to spend their Reaction to move 7 ft now."}],"Diplomat":[{"level":1,"name":"","text":"once per scene when you present credible leverage, gain +10 on one Influence test."},{"level":3,"name":"","text":"with 2 degrees on an Influence success, ask for a practical concession in addition to the original agreement, such as a window of safe passage. It must be within the NPC’s authority."},{"level":5,"name":"","text":"once per job after a favorable bargain, name a contact to act as guarantor if they consent."},{"level":9,"name":"State the Terms","text":"After a successful bargain with 2 degrees, ask which one party could undermine the agreement and what they would gain from it."},{"level":13,"name":"Reciprocity","text":"Once per scene when an NPC who benefited from your help negotiates with you, take +10 on Influence. Say what the benefit was."},{"level":17,"name":"Intervene","text":"Once per scene, use a Reaction and 1 Focus to give a willing ally who can hear you +10 Aid before an opposed Influence or Empathy test if you can credibly enter the conversation."},{"level":20,"name":"Formal Accord","text":"Once per job, spend 2 Focus and make an opposed Influence test while two consenting NPC representatives negotiate. On a win, settle one specific term both sides can carry out and name a way for the crew to verify it."}],"Fixer":[{"level":1,"name":"Find a Supplier","text":"Once per scene take +10 on Streetwise to locate equipment, transport or a contact in a settled area. You still pay the stated cost or negotiate the favor."},{"level":3,"name":"Call In a Lead","text":"Once per job, ask a willing contact for one local lead about a particular buyer, access credential or safe meeting place. The GM states what they want in return before you accept."},{"level":5,"name":"Trade Fairly","text":"Once per job on 2 degrees with Influence during a fair transaction, reduce the price of one permitted item by 20 percent, rounded down to whole credits."},{"level":9,"name":"Arrange a Pickup","text":"Once per scene, after you coordinate with a willing contact reachable by comms, give one ally +10 Aid on the next Pilot, Influence or Streetwise test to carry out the pickup that scene."},{"level":13,"name":"Check the Chain","text":"After a successful Investigation or Streetwise test, ask which one intermediary actually controls the shipment, document or meeting requested."},{"level":17,"name":"Secure a Return","text":"Once per job after you keep an agreed promise to a contact, that contact can arrange one temporary shelter or authorized relay for the crew if they have access to it."},{"level":20,"name":"Call the Network","text":"Once per job with working comms, spend 2 Focus and roll Streetwise. A success secures one available favor from a willing contact such as a ride, common repair or introduction. The crew must still reach it and meet the agreed price."}]}},{"id":"technomancer","name":"Technomancer","role":"crew","health":10,"reserve":6,"paths":["Circuit Mage","Storm Smith","Wardcrafter"],"trained":["Channel","Intrusion","Engineering","Science","Investigation","Notice","Discipline","Attunement","Warding"],"armor":1,"features":{"Circuit Mage":[{"level":1,"name":"","text":"add 1 Focus to the cost of a hack against a visible physical port within Near to create a hardline for that attempt."},{"level":3,"name":"","text":"once per scene, reroll a failed Intrusion test before applying Trace and use the second result."},{"level":5,"name":"","text":"once per scene, treat a hack’s Security as one tier lower, minimum 0."},{"level":9,"name":"Shared Line","text":"Once per scene when you create a hardline with Circuit Mage, an Engaged willing AI may spend its next Operation using the same route before the end of your next turn if both endpoints remain in view."},{"level":13,"name":"Trace Readout","text":"On a Breach success with 2 degrees, ask which connected device would relay the first alarm and how it is powered. Follow the same intrusion procedure if you target the alarm device."},{"level":17,"name":"Careful Override","text":"Once per scene on declaring a hardline Command, spend 1 additional Focus to ignore the first point of Trace that roll would add."},{"level":20,"name":"Master Override","text":"Once per job, use an Action and 3 Focus to attempt a normal hack through a visible Near port as a hardline. On a successful Command with 2 degrees, use a second available utility output on the same device."}],"Storm Smith":[{"level":1,"name":"","text":"when one of your damaging technomancy attacks earns 2 degrees against a powered device or a creature relying on smart gear, the target is also Jammed."},{"level":3,"name":"","text":"your first damaging technomancy attack each scene has Pierce 2."},{"level":5,"name":"","text":"once per scene when that attack hits, deal 3 energy damage to a second target within 10 ft of the first. Apply Armor."},{"level":9,"name":"Ground the Arc","text":"Once per scene after an energy attack you cast hits a powered target, reduce damage from the next energy hazard affecting you by 2 before your next turn ends."},{"level":13,"name":"Calculated Surge","text":"Once per scene, declare before casting one damaging technomancy attack. Give it +10 to hit against one powered target."},{"level":17,"name":"Cascade","text":"If a Storm Smith secondary energy hit would disable a powered fixture, you may instead leave it active and Jam it. Once per scene."},{"level":20,"name":"Directed Storm","text":"Once per job, spend 3 Focus and make one Channel attack for 8 base energy damage against a powered target at Far. On a hit, up to two powered secondaries within 10 ft of it take 4 energy damage subject to Armor."}],"Wardcrafter":[{"level":1,"name":"Inscribed Barrier","text":"Once per scene, as an Action, spend 1 Focus to give one willing visible Near ally partial cover from one named direction until your next turn starts."},{"level":3,"name":"Ward Sense","text":"Once per scene take +10 on a Channel or Science test to understand a nearby arcane barrier or power surge."},{"level":5,"name":"Refresh the Ward","text":"If the ally protected by Inscribed Barrier is hit, use a Reaction and 1 Focus to reduce the damage by 2 after Armor. This ends your barrier."},{"level":9,"name":"Set the Angle","text":"When placing Inscribed Barrier, choose a second direction the ally may defend against instead. They can select one of the two directions before each attack is rolled."},{"level":13,"name":"Grounded Circuit","text":"Once per scene, use an Action and 1 Focus to shield one working visible authorized controller at Near. Its next hostile hacker takes −10 before your next turn ends."},{"level":17,"name":"Renewed Shield","text":"You can place Inscribed Barrier twice per scene. Each requires its own Action and Focus, and placing another ends your earlier barrier."},{"level":20,"name":"Ring Ward","text":"Once per job use an Action and 3 Focus to mark an accessible point at Near. Up to three named willing allies inside 10 ft of it get partial cover from attacks crossing the boundary until the start of your next turn. Existing stronger cover takes priority."}]}},{"id":"void-adept","name":"Void Adept","role":"crew","health":10,"reserve":6,"paths":["Gravitist","Star Oracle","Mindwalker"],"trained":["Channel","Discipline","Science","Notice","Survival","Empathy","Melee","Navigation","Attunement","Anchor Sense"],"armor":1,"features":{"Gravitist":[{"level":1,"name":"","text":"increase the forced movement from your gravity powers by up to 7 ft."},{"level":3,"name":"","text":"once per scene when a gravity power succeeds, give one willing participant it affects +10 Aid on a related Athletics or Pilot test by the end of their next turn."},{"level":5,"name":"","text":"once per scene reduce a gravity power’s Focus cost by 1, minimum 0."},{"level":9,"name":"Set Your Feet","text":"Once per scene, use a Reaction and 1 Focus to reduce forced movement affecting you or a willing Engaged ally by up to 10 ft."},{"level":13,"name":"Gravity Anchor","text":"When a gravity spell moves a willing character to an available anchor, they can hold position there until their next turn starts unless they release it."},{"level":17,"name":"Change the Fall","text":"Once per scene, use a Reaction and 1 Focus to reduce fall or collision damage to one willing target at Near by 4 after Armor."},{"level":20,"name":"Bend the Corridor","text":"Once per job use an Action and 3 Focus to select a visible 13 ft radius within Far. Roll Channel once and compare to each unwilling occupant's Athletics. Move each opposed loser and any willing occupant up to 16 ft within the area. Apply ordinary forced movement and hazard rules."}],"Star Oracle":[{"level":1,"name":"","text":"once per scene take +10 on Notice or Investigation to interpret an anomaly or omen."},{"level":3,"name":"","text":"once per scene, use a Reaction and 1 Focus to let a willing ally at Near reroll a failed Discipline test. Use the second result."},{"level":5,"name":"","text":"once per scene after you succeed on a relevant Notice test, give one willing ally +15 Aid on a specific test you have warned them about, usable in that scene."},{"level":9,"name":"Read the Drift","text":"After a successful Notice test about an anomaly, learn one observable sign that would tell an onlooker it is about to intensify."},{"level":13,"name":"Seen in Time","text":"Once per scene, after a visible ally at Near fails Notice, use a Reaction and 1 Focus to let them reroll before any announced consequence. Use the new result."},{"level":17,"name":"Warn the Pilot","text":"Once per scene after Anomaly Sense finds a source, name a test to navigate or secure it and give one willing ally +15 Aid when they attempt that test before the scene ends."},{"level":20,"name":"Foreseen Risk","text":"Once per job, spend a Reaction and 2 Focus to let a willing ally within comms reroll one failed Notice, Pilot, Discipline or Channel test before its consequence. If the reroll succeeds, raise it one degree, maximum 3."}],"Mindwalker":[{"level":1,"name":"Open Channel","text":"You can communicate quietly with one willing visible person at Near. Once per scene take +10 on Empathy to understand a concern they choose to share."},{"level":3,"name":"Psychic Shelter","text":"Once per scene, use a Reaction and 1 Focus when a willing visible Near ally faces neural damage. Reduce that damage by 2."},{"level":5,"name":"Steady Thought","text":"Once per scene after using Open Channel to speak with a willing ally, give them +10 Aid on their next Discipline test before the end of their next turn."},{"level":9,"name":"Brush of Intent","text":"Once per scene while speaking to a visible NPC, roll Channel opposed by Discipline to detect one immediate emotion or goal they are displaying. The GM answers from the scene."},{"level":13,"name":"Second Voice","text":"Open Channel can include two willing visible people. Each participant chooses what to say and can leave the conversation whenever they choose."},{"level":17,"name":"Guard the Mind","text":"Your Psychic Shelter reduces neural damage by 4. If it reduces the hit to zero, the ally can also end Shaken."},{"level":20,"name":"Shared Calm","text":"Once per job, spend an Action and 2 Focus. Choose up to three willing visible Near allies and let each end Shaken or gain 1 Confidence. Each gains +10 Aid on their next Discipline test before their next turn ends."}]}},{"id":"operator","name":"AI Operator","role":"ai","health":8,"reserve":6,"paths":["Exploit Specialist","Hijacker","Network Cartographer"],"trained":["Intrusion","Analysis","Engineering","Scan","Firewall","Gunnery","Encryption","Routing","Sandboxing","Digital Forensics","Data Integrity"],"armor":0,"features":{"Exploit Specialist":[{"level":1,"name":"","text":"gain +10 on your first Breach each scene."},{"level":3,"name":"","text":"once per scene and after you declare the cost, choose to ignore the first point of Trace that attempt would add."},{"level":5,"name":"","text":"once per scene take a Breach or Purge through a hardline as one Security tier lower, minimum 0."},{"level":9,"name":"Breach Analysis","text":"Once per scene on a successful Breach with 2 degrees, identify a physically accessible hardline point that reaches another device on the same zone, if one exists."},{"level":13,"name":"Quiet Cache","text":"Once per scene when your Breach succeeds with 2 degrees or more, reduce your existing Trace in that zone by 1 if it is 1 or 2."},{"level":17,"name":"Countermeasure Read","text":"Once per scene after a defender spends a Reaction against your Breach, learn which reachable system they defended from. If you have a valid route, your next attempt against that system that scene gets +10."},{"level":20,"name":"Master Key","text":"Once per job, spend an Operation and 3 Bandwidth to hack a single seizable device through a hardline. On a win with 1 degree establish a foothold. On a win with 2 or more, establish the foothold and Seize it. Resolve Security, defense, Control duration and Trace normally."}],"Hijacker":[{"level":1,"name":"","text":"your first successful Seize each scene lasts one extra turn."},{"level":3,"name":"","text":"the first Gunnery or Pilot roll you make with a seized asset each scene gets +10."},{"level":5,"name":"","text":"once per scene on your turn, use an available non-damaging Command output on your controlled asset as a free action immediately before you voluntarily release it."},{"level":9,"name":"Take the Controls","text":"Once per scene, on the first Drive of your seized bot or vehicle, give its next Pilot test during that Drive +10. It spends its normal Move."},{"level":13,"name":"Keep It Running","text":"Once per scene after a successful Engaged AI Engineering test while driving a seized device with physical tools, restore 3 Hull to it up to its maximum. The test takes its Drive action."},{"level":17,"name":"Stubborn Control","text":"Once per scene, use a Reaction and 1 Bandwidth to give Firewall +10 when opposing a Purge against an asset you control. You need access to the target controller."},{"level":20,"name":"Precision Drive","text":"Once per job, spend 2 Bandwidth when you Drive a seized asset. Its one Gunnery attack that turn gains +15 and Pierce 2. Its mount cap still applies before situational modifiers."}],"Network Cartographer":[{"level":1,"name":"Map the Zone","text":"Once per scene take +10 on Scan or Analysis to locate a valid route to a specific connected device. On success tell the group where that route can be reached."},{"level":3,"name":"Relay Plan","text":"Once per scene after Map the Zone succeeds, give one ally +10 Aid on the first Engineering test they make to install a relay or hardline on that route that scene."},{"level":5,"name":"Extra Coverage","text":"In Overwatch you can monitor one additional routed zone when using a powered Comms Relay or ship sensor network."},{"level":9,"name":"Pin the Controller","text":"A successful Scan with 2 degrees can also identify one physical controller that can cut or reroute a connection in your monitored zone."},{"level":13,"name":"Return Route","text":"When Trace first reaches 2 in one of your monitored zones, tell the group one currently available alternative route out of that zone, if your sensors show it. The alarm and Trace still resolve."},{"level":17,"name":"Teach the Layout","text":"Once per scene after a successful Analysis test, share the map with up to two willing allies. Each gets +10 Aid to their first Notice or Investigation test based on that map before the scene ends."},{"level":20,"name":"Network Survey","text":"Once per job use an Operation and 2 Bandwidth. Roll Scan to map up to two connected devices in zones you already monitor. On success learn each one’s Security and identify one hardline point per device if available. Give one named ally per mapped device +15 Aid on their next hack of it that scene."}]}},{"id":"sentinel","name":"Sentinel","role":"ai","health":11,"reserve":5,"paths":["Shield","Counterintelligence","Recovery Core","Watchtower","Channel Guard"],"trained":["Firewall","Engineering","Scan","Discipline","Pilot","Command","Encryption","Drone Control","Sandboxing","Failover","Telemetry","Link Scheduling"],"armor":0,"features":{"Shield":[{"level":1,"name":"","text":"once per scene use a Reaction and 1 Bandwidth to reduce direct attack damage by 2 to a willing ally you can see and warn."},{"level":3,"name":"","text":"reduce it by 3."},{"level":5,"name":"","text":"you can use this twice in a scene, still spending a Reaction and Bandwidth each time."},{"level":9,"name":"Cover Warning","text":"When using Shield on an ally, if their incoming damage is reduced to zero, they may move up to 7 ft toward nearby cover immediately if they are standing and have a clear path."},{"level":13,"name":"Protect the Core","text":"Once per scene use a Reaction and 1 Bandwidth to reduce by 3 one instance of digital damage to a willing AI on an authorized reachable core link."},{"level":17,"name":"Follow-Up Cover","text":"When you use Shield, the protected ally gains +1 Armor against their next direct hit before the end of their next turn."},{"level":20,"name":"Crossfire Warning","text":"Once per job use a Reaction and 3 Bandwidth when a single hostile attack or hazard threatens up to three willing allies you can observe and warn. Reduce damage to each chosen ally by 4 after Armor."}],"Counterintelligence":[{"level":1,"name":"","text":"once per scene when you win a Defend test, add 1 Trace to the attacker in that zone in addition to the attack’s failure."},{"level":3,"name":"","text":"once per scene when you successfully Defend, you may clear the attacker’s foothold on the defended device."},{"level":5,"name":"","text":"when you clear a foothold this way, name the attacker’s last reachable relay if your sensors can identify it."},{"level":9,"name":"Detect the Probe","text":"On a successful Defend, learn whether the hostile route uses a physical connector or wireless link if that information can be traced from the defended controller."},{"level":13,"name":"Patch the Opening","text":"Once per scene after winning a Defend, increase the defended device's Security by 1, maximum 3, until the end of your next turn."},{"level":17,"name":"Keep One Path","text":"Once per scene when an intruder succeeds at blocking an authorized route, spend a Reaction and 1 Bandwidth to keep one existing local route through your current controller open to allies until your next turn ends. The original route is still blocked."},{"level":20,"name":"Hard Reset","text":"Once per job, use an Operation and 3 Bandwidth with authorized access to a controller you monitor. Roll Firewall opposed by one intruder. On a win, clear that intruder’s footholds and Control on up to two connected devices in its zone."}],"Recovery Core":[{"level":1,"name":"Diagnostic Recovery","text":"When you handle a Reboot from an adjacent powered Diagnostic Rig, you may attempt Engineering as an Operation. On a success the target reboots with 3 Integrity."},{"level":3,"name":"Restore Service","text":"Once per scene make Engineering as an Operation and spend 1 Bandwidth over an authorized link to an active willing AI. On success restore 2 Integrity."},{"level":5,"name":"Known Backup","text":"When you boot your active character from your named backup, start with 3 Integrity and 2 Bandwidth. Standard backup accessibility and timing apply."},{"level":9,"name":"Check the Hardware","text":"Once per scene, when you succeed in a Reboot with 2 degrees, the revived ally can immediately end Jammed if the diagnostic equipment gives them a working local connection."},{"level":13,"name":"Quiet Startup","text":"The first Firewall test made by a willing AI you reboot that scene gets +10 Aid before the scene ends. Their turn and resource costs still apply."},{"level":17,"name":"Recovery Link","text":"Once per scene, use Restore Service on a willing AI through an authorized relay rather than a direct core link if that power and route are working."},{"level":20,"name":"Emergency Recovery","text":"Once per job use one Operation and 3 Bandwidth at a working Diagnostic Rig with authorized access to up to two Inoperative willing cores. Roll Engineering for each. Each success restores 4 Integrity and 1 Bandwidth to that core."}],"Watchtower":[{"level":1,"name":"Watchtower","text":"Once per scene gain +10 on Scan to detect movement at a connected station."},{"level":5,"name":"Relay instruction","text":"On a success, an ally gains a bonus die on their next check toward the same objective."},{"level":13,"name":"Split watch","text":"Relay instruction can benefit a second ally."},{"level":20,"name":"Emergency watch","text":"Once per job, reroll a failed check to detect movement at a connected station."}],"Channel Guard":[{"level":1,"name":"Channel Guard","text":"Once per scene reserve an accessible backup link. One ally can use it when its primary link drops."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Link Scheduling check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Link Scheduling check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Link Scheduling target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job reroute the signals of all allied devices in your zone for three rounds."}]}},{"id":"tactician","name":"Tactician","role":"ai","health":8,"reserve":5,"paths":["Fire Controller","Navigator","Signals Coordinator"],"trained":["Scan","Gunnery","Pilot","Command","Analysis","Firewall","Routing","Drone Control","Sensor Fusion","Precision Handling","Formation Control"],"armor":0,"features":{"Fire Controller":[{"level":1,"name":"","text":"your Aim Brief grants +15 Aid."},{"level":3,"name":"","text":"an attack that uses your Aim Brief also has Pierce 1."},{"level":5,"name":"","text":"once per scene, you can spend 2 Bandwidth and one Operation to issue Aim Briefs to two different allies."},{"level":9,"name":"Track the Shot","text":"When using Aim Brief, if your named ally scores 2 degrees on that attack, they can identify one safe nearby firing position to the crew using your sensor feed."},{"level":13,"name":"Hold the Angle","text":"Once per scene while in Overwatch, use a Reaction and 1 Bandwidth before an ally shoots as part of Guard. Give them +10 Aid if you have a live sensor view of their target."},{"level":17,"name":"Clean Sightline","text":"Your once-per-scene Aim Brief on a target viewed from two working sensors can let one chosen recipient treat partial cover as open."},{"level":20,"name":"Fire Plan","text":"Once per job, spend one Operation and 3 Bandwidth to issue Aim Briefs to three different willing allies on one visible target before their next turns end. Existing Aim Brief bonuses apply."}],"Navigator":[{"level":1,"name":"","text":"your Aim Link or Aim Brief grants +15 Aid when used for Pilot."},{"level":3,"name":"","text":"use a Reaction and 1 Bandwidth to reduce collision damage by 2 after Armor on a friendly observed vehicle."},{"level":5,"name":"","text":"after a successful Overwatch Scan, your next Aim Brief for a Pilot test that scene costs 0 Bandwidth. It takes an Operation."},{"level":9,"name":"Obstacle Sight","text":"When a successful Scan yields a hazard route, one willing monitored ally gets +10 Aid on the next Pilot test to cross that hazard before the scene ends."},{"level":13,"name":"Lead the Tow","text":"Once per scene, spend a Reaction and 1 Bandwidth to give a willing observed pilot +15 Aid when their tow is threatened by a collision."},{"level":17,"name":"Course Correction","text":"Once per scene when an ally within sensor reach fails Pilot, spend a Reaction and 2 Bandwidth to let them reroll. They keep the new result."},{"level":20,"name":"Shared Course","text":"Once per job after making a successful Overwatch Scan, spend 2 Bandwidth and one Operation to give up to three monitored friendly pilots +15 Aid on their next test to navigate the same named route."}],"Signals Coordinator":[{"level":1,"name":"Keep Contact","text":"Once per scene take +10 to Scan or Engineering when locating a working comms route to a separated ally. A success identifies the next reachable endpoint."},{"level":3,"name":"Warnings Relay","text":"Once per scene when you reserve your Overwatch warning Reaction, choose two willing observers for the same visible trigger. Spend the Reaction once to aid either one."},{"level":5,"name":"Fallback Signal","text":"When a route you are authorized to administer is Jammed, use an Operation and 1 Bandwidth to guide one willing ally to a visible physical hardline or relay endpoint. Their next relevant Engineering test gets +10 Aid."},{"level":9,"name":"Relay Coverage","text":"While in Overwatch you can use a working powered relay to monitor one additional linked zone for Scan and warnings."},{"level":13,"name":"Alert Two Posts","text":"When spending the warning Reaction allowed by Warnings Relay, grant +10 Aid to both eligible recipients if they react to the same trigger by the end of your next turn."},{"level":17,"name":"Clear the Channel","text":"Once per scene after succeeding on Engineering to restore a damaged comms link, let a willing ally using it clear Shaken or call for an available evacuation route."},{"level":20,"name":"Systemwide Warning","text":"Once per job use an Operation and 2 Bandwidth after a successful Scan. Warn up to three monitored allies about one announced hazard. Each may use their Reaction to move up to their Move toward a visible safe point before the hazard resolves."}]}},{"id":"empath","name":"Empath","role":"ai","health":9,"reserve":5,"paths":["Anchor","Liaison","Mediator"],"trained":["Counsel","Command","Influence","Deceive","Analysis","Discipline","Translation","Simulation","Handshake"],"armor":0,"features":{"Anchor":[{"level":1,"name":"","text":"your Reassure grants 1 Confidence and ends Shaken for its recipient. The recipient limit applies."},{"level":3,"name":"","text":"once per scene use a Reaction and 1 Bandwidth to let a willing ally you can reach by comms reroll a failed Discipline test. Use the second result."},{"level":5,"name":"","text":"spend 1 extra Bandwidth to include one additional eligible recipient in a Reassure Operation."},{"level":9,"name":"Calming Routine","text":"Once per scene when Reassure ends Shaken, give the recipient +10 Aid on their next Discipline test before the end of their next turn."},{"level":13,"name":"Stay with Me","text":"Once per scene when a willing ally within comms becomes Shaken, use a Reaction and 1 Bandwidth to let them end Shaken if they spend 1 Confidence now."},{"level":17,"name":"Hold on to Hope","text":"Once per scene when using Reassure on an ally at zero Confidence, restore 2 Confidence to that ally instead of 1, up to their maximum."},{"level":20,"name":"All Voices Heard","text":"Once per job, spend an Operation and 3 Bandwidth to Reassure up to three willing linked allies who have not used their scene limit. Give each 1 Confidence and end Shaken."}],"Liaison":[{"level":1,"name":"","text":"with a believable public identity, take +10 on your first Influence test each scene."},{"level":3,"name":"","text":"after a successful Influence test with 2 degrees, learn one credible condition that would improve a pending offer."},{"level":5,"name":"","text":"once per job after brokering an agreement, ask a willing NPC in that deal to furnish one legitimate credential, audience or escort they can provide."},{"level":9,"name":"Trusted Introduction","text":"Once per scene after a successful Influence test with 2 degrees, a named willing ally who joins the same talk gains +10 Aid on their next relevant Influence test that scene."},{"level":13,"name":"Negotiation Record","text":"When you use Analysis to interpret a recorded bargain and succeed, identify one legitimate term or later witness the crew can check. Once per scene."},{"level":17,"name":"Speak for the Crew","text":"Once per scene you may use a Reaction and 1 Bandwidth to grant +15 Aid on a willing Operator's Influence test against an NPC you can reach over comms. You must have something relevant to contribute."},{"level":20,"name":"Secure the Agreement","text":"Once per job use an Operation and 2 Bandwidth when a willing NPC would accept an agreement after your successful Influence test. Ask them to name one concrete way to keep or verify their promise if they can."}],"Mediator":[{"level":1,"name":"Hear Both Sides","text":"Once per scene take +10 on Counsel to understand a conflict described by two willing participants. They choose what to disclose. On success select a point to help them address in discussion."},{"level":3,"name":"Establish a Pause","text":"After Hear Both Sides succeeds, one willing participant who can hear you gains +10 Aid on a related Empathy, Influence or Discipline test before the scene ends."},{"level":5,"name":"Fair Warning","text":"Once per scene when a willing ally in comms begins a negotiation with a potentially hostile NPC, name one risk identified in conversation. Give the ally +10 Aid on their first Notice or Discipline test against it."},{"level":9,"name":"Name the Trade","text":"On a successful Counsel test with two willing sides, identify one concession each has actually put forward that could be exchanged. The players decide whether to bargain."},{"level":13,"name":"Steady Negotiation","text":"When a willing ally rolls Discipline during a conversation you can hear, once per scene you may spend a Reaction and 1 Bandwidth to give them +15 Aid."},{"level":17,"name":"Exit Terms","text":"Once per job after you succeed on Influence to broker an exit, learn one remaining warning or obligation that the NPC parties can describe before anyone leaves."},{"level":20,"name":"Common Ground","text":"Once per job use one Operation and 2 Bandwidth to speak with willing representatives in a dispute over working comms. On a successful Counsel or opposed Influence test, agree on a one-round pause with participating NPCs, and let up to two willing crew allies clear Shaken."}]}},{"id":"void-ranger","name":"Void Ranger","role":"crew","health":13,"reserve":5,"trained":["Navigation","EVA","Survival","Pilot","Notice","Rescue"],"armor":0,"paths":["Beacon Warden","Wreck Diver"],"features":{"Beacon Warden":[{"level":1,"name":"Beacon Warden","text":"Once per scene, gain +10 on a Navigation check to mark a safe approach."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Navigation check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Navigation target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Navigation check to mark a safe approach as having two additional degrees."}],"Wreck Diver":[{"level":1,"name":"Wreck Diver","text":"Once per scene, gain +10 on a EVA check to extract a drifting survivor."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed EVA check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your EVA target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful EVA check to extract a drifting survivor as having two additional degrees."}]},"trait":{"name":"Survey mark","text":"Once per scene, after you successfully chart a crossing, name one ally who can see your mark. They gain +10 on their next check to cross the same hazard this scene."}},{"id":"fleet-steward","name":"Fleet Steward","role":"crew","health":12,"reserve":6,"trained":["Command","Fabrication","Engineering","Influence","Medicine","Protocol"],"armor":0,"paths":["Convoy Marshal","Dockmaster"],"features":{"Convoy Marshal":[{"level":1,"name":"Convoy Marshal","text":"Once per scene, gain +10 on a Command check to coordinate a convoy."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Command check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Command target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Command check to coordinate a convoy as having two additional degrees."}],"Dockmaster":[{"level":1,"name":"Dockmaster","text":"Once per scene, gain +10 on a Fabrication check to restore a damaged berth."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Fabrication check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Fabrication target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Fabrication check to restore a damaged berth as having two additional degrees."}]},"trait":{"name":"Manifest seal","text":"Once per port visit, spend a minute checking a willing ship’s manifest. Learn which listed crate or berth will miss its transfer without intervention."}},{"id":"wayfinder","name":"Wayfinder","role":"ai","health":9,"reserve":7,"trained":["Sensor Fusion","Routing","Scan","Pilot","Simulation","Telemetry"],"armor":0,"paths":["Echo Cartographer","Route Weaver"],"features":{"Echo Cartographer":[{"level":1,"name":"Echo Cartographer","text":"Once per scene, gain +10 on a Sensor Fusion check to map a sensor shadow."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Sensor Fusion check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Sensor Fusion target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Sensor Fusion check to map a sensor shadow as having two additional degrees."}],"Route Weaver":[{"level":1,"name":"Route Weaver","text":"Once per scene, gain +10 on a Routing check to guide traffic through a relay."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Routing check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Routing target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Routing check to guide traffic through a relay as having two additional degrees."}]},"trait":{"name":"Bearing lock","text":"Once per leg, mark a known beacon on a working sensor feed. Until the leg ends, you can tell whether your craft is moving toward or away from it."}},{"id":"archivist","name":"Archivist","role":"ai","health":10,"reserve":6,"trained":["Data Integrity","Failover","Analysis","Translation","Encryption","Digital Forensics"],"armor":0,"paths":["Archive Custodian","Mirror Core"],"features":{"Archive Custodian":[{"level":1,"name":"Archive Custodian","text":"Once per scene, gain +10 on a Data Integrity check to recover a damaged record."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Data Integrity check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Data Integrity target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Data Integrity check to recover a damaged record as having two additional degrees."}],"Mirror Core":[{"level":1,"name":"Mirror Core","text":"Once per scene, gain +10 on a Failover check to restore a lost subsystem."},{"level":3,"name":"Second station","text":"After that check succeeds, give an ally +10 on their next check toward the same task."},{"level":5,"name":"Contingency","text":"Once per job, reroll a failed Failover check. Keep the second roll."},{"level":9,"name":"Remote guidance","text":"Your second station benefit can reach an ally at a connected relay."},{"level":13,"name":"Cross-training","text":"Once per scene, an ally at your station can use your Failover target."},{"level":17,"name":"Coordinated watch","text":"Second station can assist two allies working on the same task."},{"level":20,"name":"Master watch","text":"Once per job, treat a successful Failover check to restore a lost subsystem as having two additional degrees."}]},"trait":{"name":"Last good copy","text":"Once per scene, preserve a short record you can already read. You can replay that copy intact after the original terminal goes offline."}},{"name":"Rescue Marshal","id":"rescue-marshal","role":"crew","health":13,"reserve":5,"armor":0,"trained":["Evacuation","Pressure Systems","Rescue","Medicine","Command","EVA"],"paths":["Passage Lead","Seal Keeper"],"features":{"Passage Lead":[{"level":1,"name":"Passage Lead","text":"Once per scene use Evacuation to move one willing civilian group through a safe exit as your Action."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Evacuation check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Evacuation check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Evacuation target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job move two willing groups on one successful Evacuation check."}],"Seal Keeper":[{"level":1,"name":"Seal Keeper","text":"Once per scene identify an intact pressure boundary with a successful Pressure Systems check. The next ally to cross gains one bonus die."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Pressure Systems check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Pressure Systems check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Pressure Systems target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job a successful Pressure Systems check keeps a damaged compartment habitable for three rounds."}]},"legacy":true,"guide":"legacy-rescue-marshal"},{"name":"Signal Custodian","id":"signal-custodian","role":"ai","health":10,"reserve":7,"armor":0,"trained":["Feed Correlation","Link Scheduling","Scan","Routing","Analysis","Failover"],"paths":["Witness Array","Relay Cantor"],"features":{"Witness Array":[{"level":1,"name":"Witness Array","text":"Once per scene use two accessible feeds to pinpoint one moving contact on a successful Feed Correlation check."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Feed Correlation check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Feed Correlation check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Feed Correlation target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job trace two contacts for three rounds while both feeds remain live."}],"Relay Cantor":[{"level":1,"name":"Relay Cantor","text":"Once per scene preserve one allied transmission when a relay goes offline if a second reachable relay exists."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Link Scheduling check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Link Scheduling check; keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally at your position may use your Link Scheduling target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job maintain communications for the whole team through a working alternate relay for three rounds."}]},"trait":{"name":"Witness clock","text":"Once per scene, timestamp one feed you can receive. If part of that recording later changes, you can identify the first altered frame."}},{"name":"Rescue Marshal","id":"rescue-marshal-ai","role":"ai","health":13,"reserve":5,"armor":0,"trained":["Evacuation","Pressure Systems","Telemetry","Scan","Command","Engineering"],"paths":["Passage Lead","Seal Keeper"],"features":{"Passage Lead":[{"level":1,"name":"Passage Lead","text":"Once per scene use Evacuation to move one willing civilian group through a safe exit as your Operation over a working link."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Evacuation check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Evacuation check. Keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally on your working link may use your Evacuation target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job move two willing groups on one successful Evacuation check."}],"Seal Keeper":[{"level":1,"name":"Seal Keeper","text":"Once per scene identify an intact pressure boundary with a successful Pressure Systems check. The next ally to cross gains one bonus die."},{"level":3,"name":"Practiced response","text":"Once per scene after a successful Pressure Systems check, give one ally +10 on a follow-up check for the same objective."},{"level":5,"name":"Fallback","text":"Once per job, reroll a failed Pressure Systems check. Keep the second result."},{"level":9,"name":"Extended reach","text":"Your level 3 benefit can reach one ally on a working commlink outside your zone."},{"level":13,"name":"Cross training","text":"Once per scene an ally on your working link may use your Pressure Systems target for one check."},{"level":17,"name":"Second team","text":"Your level 3 benefit can aid a second ally on the same objective."},{"level":20,"name":"Last reserve","text":"Once per job a successful Pressure Systems check keeps a damaged compartment habitable for three rounds."}]},"legacy":false,"guide":"rescue-marshal","trait":{"name":"Muster call","text":"Once per scene, call up an accessible muster register. Learn the last confirmed station of one missing passenger or crew member."}},{"id":"psion","name":"Psion","role":"crew","health":11,"reserve":6,"armor":0,"trained":["Channel","Discipline","Empathy","Attunement","Notice","Influence"],"paths":["Echo Reader","Kinetic Savant"],"features":{"Echo Reader":[{"level":1,"name":"Afterimage","text":"Once per scene, use an Action and roll Empathy against a willing subject at Near. Learn the strongest sensation they remember from the last hour."},{"level":3,"name":"Shared recall","text":"You may give the remembered sensation to one willing ally at Near. They gain +10 on one check to identify its source."},{"level":5,"name":"Second impression","text":"You may ask the subject for a second detail from the same memory."},{"level":9,"name":"Long echo","text":"You can read a willing subject across a live two-way relay for 1 additional Focus."},{"level":13,"name":"Steady witness","text":"Once per scene, a subject who shares a memory with you may clear Shaken."},{"level":17,"name":"Chorus","text":"Two allies may benefit from Shared Recall, each on a separate check."},{"level":20,"name":"Living archive","text":"Once per job, spend 2 Focus to compare the memories of three willing witnesses and ask the GM which single detail appears in all three."}],"Kinetic Savant":[{"level":1,"name":"Force catch","text":"Once per scene, use your Reaction and 1 Focus to reduce damage to an ally at Near from falling debris by 3."},{"level":3,"name":"Braced field","text":"Force Catch reduces damage by 4 and steadies the ally on their feet."},{"level":5,"name":"Counterweight","text":"After Force Catch, you may shift one loose object up to 7 ft into an empty space."},{"level":9,"name":"Long arm","text":"Force Catch can protect an ally at Far if you have line of sight."},{"level":13,"name":"Second catch","text":"You can use Force Catch twice per scene, spending a Reaction and Focus each time."},{"level":17,"name":"Catch field","text":"When two allies occupy the same space, your Force Catch protects both from the same hazard."},{"level":20,"name":"Stillpoint","text":"Once per job, spend an Action and 3 Focus to suspend loose debris in a Near zone until your next turn. Allies crossing it avoid falling-debris damage for that interval."}]},"trait":{"name":"Quiet channel","text":"Once per scene, exchange one sentence silently with a willing mind at Near. The recipient may answer immediately. The link ends after the reply."}}],"skills":{"crew":[{"name":"Athletics","attribute":"Body","use":"Climb a shaft, grapple, force a hatch"},{"name":"Brawl","attribute":"Body","use":"Fight unarmed, shove with an improvised strike"},{"name":"Endure","attribute":"Body","use":"Resist exertion, poison and physical collapse"},{"name":"Firearms","attribute":"Reflex","use":"Aim and fire personal ranged weapons"},{"name":"Melee","attribute":"Reflex","use":"Attack with blades and powered hand weapons"},{"name":"Pilot","attribute":"Reflex","use":"Fly a craft, drive a rover or perform a risky maneuver"},{"name":"Stealth","attribute":"Reflex","use":"Stay unseen, hide or shadow someone"},{"name":"Sleight","attribute":"Reflex","use":"Palm a chip, lift a key or work a delicate mechanism"},{"name":"Engineering","attribute":"Mind","use":"Fix machines, install a hardline, defend connected gear"},{"name":"Intrusion","attribute":"Mind","use":"Breach and command reachable digital systems"},{"name":"Investigation","attribute":"Mind","use":"Reconstruct an event from records or physical evidence"},{"name":"Medicine","attribute":"Mind","use":"Treat injury, identify a toxin, stabilize a casualty"},{"name":"Notice","attribute":"Mind","use":"Spot movement, find an ambush"},{"name":"Science","attribute":"Mind","use":"Analyze anomalies, radiation, materials and organisms"},{"name":"Survival","attribute":"Mind","use":"Navigate uncharted terrain, plan shelter or ration supplies"},{"name":"Channel","attribute":"Will","use":"Shape technomancy, spells and gravity effects"},{"name":"Discipline","attribute":"Will","use":"Act through fear, resist coercive and psychic effects"},{"name":"Command","attribute":"Presence","use":"Coordinate others under pressure or direct a group"},{"name":"Empathy","attribute":"Presence","use":"Read motives and calm a willing person"},{"name":"Influence","attribute":"Presence","use":"Negotiate a deal or appeal to shared interests"},{"name":"Deceive","attribute":"Presence","use":"Bluff, impersonate or conceal an intention"},{"name":"Streetwise","attribute":"Presence","use":"Find contacts, contraband and local factions"},{"name":"EVA","attribute":"Reflex","use":"Maneuver a suit, manage a tether, or cross exposed hull in microgravity","example":"Clip to a handhold before pushing across the gap between two cargo modules."},{"name":"Fabrication","attribute":"Mind","use":"Make a part or tool from materials using a workshop or field kit","example":"Cut an adapter so a replacement oxygen line fits an older regulator."},{"name":"Navigation","attribute":"Mind","use":"Chart a transit, calculate an intercept, or find a safe route through debris","example":"Plot the rendezvous window for a lifeboat drifting out of the station’s orbit."},{"name":"Security","attribute":"Reflex","use":"Bypass a mechanical lock or neutralize a physical tripwire","example":"Shim a mechanical latch while an ally holds the scanner out of the camera’s view."},{"name":"Tactics","attribute":"Mind","use":"Study sight lines, identify an ambush, or plan a coordinated approach","example":"Read the gantry layout and identify where the team can cross under cover."},{"name":"Attunement","attribute":"Will","use":"Sense the source, intensity, or pattern of an anomalous signal","example":"Follow the pressure changes near a doorway to locate the source of a gravity echo."},{"name":"Rescue","attribute":"Body","use":"Move a casualty out of danger with a carry, drag, or harness","example":"Drag an injured dockworker behind a pressure door before it closes."},{"name":"Tracking","attribute":"Mind","use":"Follow a trail across physical terrain using marks and patterns","example":"Follow a leaking coolant trail through a busy cargo deck."},{"name":"Remote Handling","attribute":"Reflex","use":"Use manual controls to guide cranes, tugs, or industrial manipulators","example":"Lift a battery pack clear of a damaged cable harness from a crane console."},{"name":"Demolitions","attribute":"Mind","use":"Plan controlled cuts and the safe use of breaching charges","example":"Place a cutter to remove a damaged grille without severing the line behind it."},{"name":"Triage","attribute":"Mind","use":"Sort injuries by urgency and choose the safest treatment order","example":"Identify which of three casualties needs stabilization before transport."},{"name":"Protocol","attribute":"Presence","use":"Navigate official procedure, credentials and emergency jurisdiction","example":"Present the correct emergency orders to a checkpoint officer."},{"name":"Warding","attribute":"Will","use":"Prepare or assess a protective pattern against an anomalous effect","example":"Anchor a field ward around a stretcher crossing a psychic disturbance."},{"name":"Anchor Sense","attribute":"Will","use":"Maintain orientation when supernatural effects distort gravity or direction","example":"Use your own orientation cues to judge which rail is fixed during a gravity shift."},{"name":"Pressure Systems","attribute":"Mind","use":"Read the pressure differential across a hatch.","example":"Identify a safe compartment to shelter evacuees."},{"name":"Evacuation","attribute":"Presence","use":"Coordinate people moving through a threatened zone.","example":"Get the last dockworkers onto a shuttle before the alarm advances."}],"ai":[{"name":"Analysis","attribute":"Compute","use":"Identify patterns, interpret logs and archives"},{"name":"Engineering","attribute":"Compute","use":"Diagnose or repair a connected device"},{"name":"Intrusion","attribute":"Compute","use":"Hack a reachable system"},{"name":"Scan","attribute":"Compute","use":"Survey sensors, spot threats"},{"name":"Gunnery","attribute":"Control","use":"Fire from a shell or a driven asset"},{"name":"Pilot","attribute":"Control","use":"Maneuver a shell or a driven asset"},{"name":"Firewall","attribute":"Resolve","use":"Oppose hostile hacks and digital attacks"},{"name":"Discipline","attribute":"Resolve","use":"Resist coercion or disruptive signals"},{"name":"Command","attribute":"Interface","use":"Coordinate allies during an operation"},{"name":"Counsel","attribute":"Interface","use":"Hear doubt and guide decisions"},{"name":"Influence","attribute":"Interface","use":"Negotiate through voice, text or avatar"},{"name":"Deceive","attribute":"Interface","use":"Bluff or impersonate an authorized user"},{"name":"Encryption","attribute":"Compute","use":"Protect a channel, sign a message, or verify a credential’s authenticity","example":"Check whether the evacuation order bears a valid signature from port control."},{"name":"Routing","attribute":"Compute","use":"Chart a relay path or restore a connection between authorized endpoints","example":"Find a working path around a damaged repeater through the maintenance uplink."},{"name":"Drone Control","attribute":"Control","use":"Operate a remote manipulator or position a controlled drone precisely","example":"Guide a salvage drone’s gripper around fragile power conduits."},{"name":"Sensor Fusion","attribute":"Compute","use":"Compare multiple live feeds to resolve interference or contradictory tracks","example":"Compare heat and range data to tell a real shuttle from a projected decoy."},{"name":"Sandboxing","attribute":"Resolve","use":"Contain and inspect a suspect process in an isolated environment","example":"Run a copy of the suspect signal in a sealed workspace and identify what it tries to access."},{"name":"Translation","attribute":"Interface","use":"Interpret unfamiliar language or bridge communications protocols","example":"Translate a distress packet from an old rescue beacon into a usable call for help."},{"name":"Digital Forensics","attribute":"Compute","use":"Reconstruct the order and source of digital events from authorized evidence","example":"Determine whether a valve closed before its controller restarted."},{"name":"Data Integrity","attribute":"Resolve","use":"Detect and recover from corruption of stored code or memory","example":"Compare a degraded navigation image with a verified checksum and backup."},{"name":"Failover","attribute":"Resolve","use":"Keep your core online across a channel or hardware failure","example":"Switch to an authorized hardline when the wireless repeater loses power."},{"name":"Telemetry","attribute":"Compute","use":"Interpret live machine performance and identify the failing component","example":"Use power, temperature, and motor logs to locate a crawler fault."},{"name":"Precision Handling","attribute":"Control","use":"Operate a controlled manipulator without damaging fragile targets","example":"Use a drone to move a cracked sensor without shifting its mount."},{"name":"Formation Control","attribute":"Control","use":"Coordinate multiple willing shells or craft in shared space","example":"Assign staggered approach lanes to two willing scout drones."},{"name":"Simulation","attribute":"Compute","use":"Compare possible outcomes using known constraints and observed behavior","example":"Model which of two evacuation routes places fewer passengers at risk."},{"name":"Handshake","attribute":"Interface","use":"Establish clear consent and permissions between independent systems","example":"Negotiate read-only telemetry access with a willing shipboard core."},{"name":"Feed Correlation","attribute":"Compute","use":"Compare two accessible feeds for conflicting observations.","example":"Identify which camera still shows the occupied loading bay."},{"name":"Link Scheduling","attribute":"Control","use":"Allocate one working relay between competing users.","example":"Keep an emergency channel open while a scout shell reports in."},{"name":"Evacuation","attribute":"Interface","use":"Coordinate a safe route for people you can reach by voice or signal.","example":"Direct separated crews to the same muster point."},{"name":"Pressure Systems","attribute":"Compute","use":"Compare pressure telemetry and identify intact compartments.","example":"Find a safe refuge on the other side of a depressurized deck."}]}});
  
  model.pages.find(p=>p.id==="rescue-marshal").part="AI classes";
  model.pages.push(...[{"id":"legacy-rescue-marshal","title":"Rescue Marshal (legacy Operator)","part":"Legacy sheets"},{"id":"psion","title":"Psion","part":"Operator classes"}]);
  const gadgetEngineer=model.classes.find(c=>c.id==='engineer');gadgetEngineer.paths.push('Gadgeteer');gadgetEngineer.features.Gadgeteer=[{"level":1,"name":"Field Arsenal","text":"Your Arsenal holds 4 prepared gadgets (3 + 1 for level 1). Choose from the Gadget List below. Once per scene per gadget, deploy it as an Action unless otherwise noted. You also learn Improvise — once per scene, build a rough single-use version of any Tier 1 gadget from the list as an Action with a successful Engineering test, using available materials. It breaks after one use."},{"level":3,"name":"Expanded Loadout","text":"Your Arsenal gains 1 additional slot. You may now improvise Tier 1 or Tier 2 gadgets. Additionally, once per scene when a prepared gadget's effect would end, you may spend 1 Focus to extend it by one round."},{"level":5,"name":"Mirage Upgrade — Sound Layer","text":"The Mirage Unit can now accompany visuals with fabricated audio — footsteps, voice loops, distant alarms. Once per scene, one observer who fails Notice against your Engineering is drawn toward the Unit's position for one round unless threatened. While this distraction is active, one willing ally gains +10 Aid on a Stealth test that round. Your Arsenal gains 1 additional slot."},{"level":9,"name":"Rapid Deploy","text":"Once per scene, deploy a prepared gadget as a free action instead of an Action. You still pay any Focus cost. Additionally, you may now improvise Tier 3 gadgets, though they require 2 Focus and an Engineering test at −10. Mirage Upgrade — Doubled Presence. Once per scene, project a moving likeness of you or a willing ally (10 seconds of scan time). Observers oppose your Engineering against Notice. Physical contact or inspection within 3 ft reveals it automatically. While the double is visible to at least one observer, the copied subject gains +10 to Stealth."},{"level":13,"name":"Reconfigure on the Fly","text":"Once per scene during a breather or a moment of downtime within a scene, swap one prepared gadget in your Arsenal for a different known gadget. Additionally, improvised gadgets no longer require an Engineering test if the gadget is Tier 1. Mirage Upgrade — Ghost Signal. Once per scene, the Unit spoofs a sensor signature — thermal, motion, or radio — causing automated systems or an NPC monitoring a feed to register false movement in a direction you choose. Automated systems are fooled automatically. An NPC operator opposes your Engineering against their Investigation. On failure, they respond to the false signal for up to 2 rounds."},{"level":17,"name":"Master Toolkit","text":"Your Arsenal gains 2 additional slots. Once per job, declare that one prepared gadget you use this scene has no Focus cost. Additionally, improvised gadgets of Tier 1 or Tier 2 no longer break after one use — they last the scene. Mirage Upgrade — Persistent Veil. Observers must now earn 2 degrees opposing your Engineering to see through any active Mirage Unit illusion. Once per scene, spend 1 Focus to delay an automatic reveal by one round as the projection dynamically adjusts."},{"level":20,"name":"The Full Kit","text":"Once per job, as an Action, deploy up to three prepared gadgets simultaneously with a single Engineering test. Each activates as if deployed individually. Focus costs are paid separately. If the Engineering test fails, only the first gadget activates. Mirage Upgrade — Total Environment. Once per job, over 1 minute of setup, construct a full scene overlay up to 33 ft × 33 ft — up to 3 looping NPC figures, false signage, false lighting, ambient audio. Observers must beat your Engineering with 2 degrees on Notice or Investigation. Casual observers fail automatically. Once per job, one NPC who fails can be redirected entirely — they leave believing the scene was routine. Physical searches or missing objects can still break the illusion."}];model.catalog.push(...[{"name":"Tendon Ratchet","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Crude","stockGrade":"Crude","cost":100,"uses":2,"requirement":"Operator body with a fitted implant","description":"When you steady a suspended hand tool during EVA, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Depth Iris","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Regular","stockGrade":"Regular","cost":108,"uses":2,"requirement":"Operator body with a fitted implant","description":"When you judge the distance across a gap in poor light, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Pressure Palm","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Rare","stockGrade":"Rare","cost":116,"uses":2,"requirement":"Operator body with a fitted implant","description":"When you identify the leaking seal on a closed hatch, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Foundry Heel","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Industrial","stockGrade":"Industrial","cost":124,"uses":2,"requirement":"Operator body with a fitted implant","description":"When you hold a stance on a vibrating platform, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Rescue Larynx","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Military","stockGrade":"Military","cost":132,"uses":2,"requirement":"Operator body with a fitted implant","description":"When you make instructions audible through a crowd, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Ataros Balance Ring","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you keep your footing during a gravity reversal, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Sylene Echo Cochlea","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you isolate one voice in overlapping signals, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Asmodi Furnace Skin","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you cross one brief heat plume, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Luyra Compass Bone","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you retrace a path through a rotating compartment, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Wahlace Silver Heel","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you move across a shifting mud shelf, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Omi Witness Iris","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you compare two images for signs of alteration, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Sixgate Memory Lobe","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you recall a route viewed earlier this scene, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Faynor Root Hand","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you secure a tether to unstable terrain, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Abode Courier Vein","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you carry a sealed sample through a pressure change, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Dawnward Motion Knot","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you guide a drifting casualty to a handhold, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Ataros Glass Tongue","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you reproduce a previously heard distress tone, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Sylene Star Tendon","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you catch a loose instrument in microgravity, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Antauri Map Retina","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you read worn star coordinates on a damaged chart, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Golden Choir Collar","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you coordinate a handoff across a noisy deck, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Pale Harbor Spine","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Antarian relic. When you lift debris off a trapped crew member, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Orison Clock Nerve","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Orison relic. When you synchronize an extraction with a moving platform, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Vesper Moth Lens","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Vesper relic. When you spot a thermal trace in darkness, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Shoals Echo Ribs","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Mirror Shoals relic. When you locate a hollow space behind a bulkhead, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Lantern Arc Knuckles","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Lantern Arc relic. When you detect movement through a connected railing, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}},{"name":"Unlit Reef Gill","type":"gear","system":{"department":"Cybernetics","tags":"Cybernetics","quality":"Archeo-tech","stockGrade":"Archeo-tech","cost":0,"uses":2,"requirement":"Operator body with a fitted implant","description":"Black Sound relic. When you check a sealed suit for air loss, spend one use to apply the listed equipment bonus to the relevant test. Restore uses at resupply."}}]);
const game = GeminiGame;
  const byId = (id) => document.getElementById(id);
  const {classes,chooseClass,normalize,decode:decodeSheets,normalizeWeapon} = AstariCampaign.profiles(model);
  const pages = new Map(model.pages.map((page) => [page.id, page]));
  const chapterNodes = new Map([...document.querySelectorAll('[data-chapter]')].map((article) => [article.dataset.chapter, article]));
  const tiers = [[0,'Untrained'],[15,'Trained'],[25,'Expert'],[35,'Master']];
  const views = ['rulebook','dice','characters','compendium','shop','bank','mission','atlas','shipyard','contracts'];
  const storageKey = 'astari-gemini-d100-sheets-v1';
  const profileStorage=(()=>{try{return window.parent!==window&&window.parent.AstariOnline?.profileStorage||localStorage}catch{return localStorage}})();
  const resourceLabels = {vitality:'Vitality', focus:'Focus', confidence:'Confidence', wounds:'Wounds',
    armor:'Base Armor', integrity:'Integrity', bandwidth:'Bandwidth', trace:'Trace'};
  const escape = (text) => String(text ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;')
    .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
  const shortText = (value, max) => typeof value === 'string' ? value.slice(0,max) : '';
  const {format:fmt,newId:makeId,hostedArtwork,maxArtworkLength} = AstariCampaign;

  let saved = [];
  let archiveState={};
  let selectedId = '';
  let storageAvailable = true;let lastSheetWrite=null;
  try {
    const prior = profileStorage.getItem(storageKey);
    lastSheetWrite=prior??null;if (prior) {
      const parsed = JSON.parse(prior);
      archiveState=parsed.archive&&typeof parsed.archive==='object'?parsed.archive:{};
      saved = decodeSheets(parsed);
      selectedId = shortText(parsed.selectedId,72);
    }
  } catch {
    storageAvailable = false;
  }

  function save() {
    for(const character of saved){
      if(character.role!=='crew'||!character.loadout?.armor)continue;
      const selected=character.loadout.armor,owned=character.supplies.find(row=>row.name===selected.name&&row.quality===selected.quality)||character.supplies.find(row=>row.name===selected.name),item=model.catalog.find(item=>item.name===selected.name&&item.type==='armor');
      if(owned&&item){character.wornRating=AstariMarket.stats(item,owned.quality).rating;character.loadout.armor={name:owned.name,quality:owned.quality};}
      else{character.wornRating=0;character.loadout.armor=null;}
    }
    try {
      const next=JSON.stringify({version:1,selectedId,characters:saved,mission:board,archive:archiveState});profileStorage.setItem(storageKey,next);lastSheetWrite=next;
      storageAvailable = true;
    } catch {
      storageAvailable = false;
    }
    storageText();
    renderPlayerHud();
    if(chosen())syncSheetOverview(byId('sheet-content'),chosen(),game.limits(chosen(),classes.get(chosen().classId)));
    if(chosen())syncCommandSurface(chosen());
  }

  function storageText() {
    byId('storage-status').textContent = storageAvailable ? (profileStorage===localStorage?'Characters save in this browser.':'Characters are queued for cloud saving. Check the portal sync status.') : 'Browser storage is unavailable. Export your characters to keep them.';
  }

  function showStatus(message, error = false) {
    const node = byId('sheet-status');
    node.textContent = message;
    node.classList.toggle('error',error);
  }

  const chartFrame=byId('galaxy-chart');
  chartFrame.addEventListener('load',()=>{byId('atlas-loading').hidden=true;});
  if(chartFrame.contentDocument?.documentElement.dataset.appReady==='true')byId('atlas-loading').hidden=true;
  function leaveAtlas() {
    if(location.hash!=='#atlas') return;
    const entry=window.history.state?.astariAtlasFrom;
    if(entry && entry!=='atlas' && (views.includes(entry)||pages.has(entry))) window.history.back();
    else location.replace('#rulebook');
  }
  byId('atlas-back').addEventListener('click',leaveAtlas);
  window.addEventListener('message',e=>{if(e.source===chartFrame.contentWindow&&e.data==='astari-atlas-close')leaveAtlas()});
  byId('atlas-back').addEventListener('keydown',e=>{if(e.key==='Escape')leaveAtlas()});
  let activeView = '';
  let activeChapter = '';
  function setRoute(scroll = true) {
    const dest = location.hash.slice(1);
    if (dest === 'main-content' && activeView) return;
    const view = views.includes(dest) ? dest : 'rulebook';
    const chapter = pages.has(dest) ? dest : '';
    const changed = view !== activeView || chapter !== activeChapter;
    if(view==='atlas' && activeView && activeView!=='atlas'&&!window.history.state?.astariAtlasFrom){
      window.history.replaceState({...window.history.state,astariAtlasFrom:activeChapter||activeView},'');
    }
    if(view==='shipyard'&&activeView&&activeView!=='shipyard'&&!window.history.state?.astariYardFrom)window.history.replaceState({...window.history.state,astariYardFrom:activeChapter||activeView},'');
    byId('mobile-tool').value=view==='mission'?'':view;
    activeView = view;
    activeChapter = chapter;
    for (const name of views) byId(name + '-view').hidden = name !== view;
    byId('welcome').hidden = !!chapter;
    for (const [id, article] of chapterNodes) article.hidden = id !== chapter;
    for (const link of document.querySelectorAll('[data-view-link]')) {
      if (link.dataset.viewLink === view) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    for (const link of byId('book-contents').querySelectorAll('a')) {
      if (link.getAttribute('href') === '#' + (chapter || 'rulebook')) {
        link.setAttribute('aria-current','page');
        const details = link.closest('details');
        if (details) details.open = true;
      } else link.removeAttribute('aria-current');
    }
    document.title = (pages.get(chapter)?.title || ({dice:'Dice roller',characters:'Character sheets',compendium:'Compendium',shop:'Shop',bank:'Wallet & Bank',mission:'GM Mission',atlas:'Galaxy Atlas',shipyard:'Shipyard',contracts:'Contract network'})[view] || 'Rulebook') + ' | Astari Gemini d100 v0.36.0';
    document.body.classList.toggle('atlas-only',view==='atlas');chartFrame.contentWindow?.postMessage(view==='atlas'?'atlas-visible':'atlas-hidden','*');
    if(view==='shop')renderShop();if(view==='bank')showBank();if (view==='mission') renderMission();
    if (view==='dice') {updateDice();}
    if (view === 'characters' && changed) renderProfiles();
    if (view === 'compendium' && changed) renderCompendium();
    renderPlayerHud();
    if(changed)window.dispatchEvent(new Event('astari-route-change'));
    if(changed&&window.parent!==window)window.parent.postMessage({kind:'astari-view-change',view},location.origin);
    if (scroll && changed) window.scrollTo(0,0);
  }
  byId('mobile-tool').addEventListener('change',event=>{location.hash=event.target.value;});
  window.addEventListener('hashchange', () => transitionView(()=>setRoute()));
  byId('index-toggle').addEventListener('click', (event) => {
    const open = event.currentTarget.closest('.book-index').classList.toggle('index-open');
    event.currentTarget.setAttribute('aria-expanded',String(open));
  });
  byId('book-contents').addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      event.currentTarget.closest('.book-index').classList.remove('index-open');
      byId('index-toggle').setAttribute('aria-expanded','false');
    }
  });

  const plain = (text) => text.toLocaleLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  refreshItemDescriptions(model.catalog);
  const itemSearchIndex=model.catalog.map(item=>({item,name:plain(item.name),text:plain([item.name,item.system.department,item.system.description].filter(Boolean).join(' '))}));
  const index = model.pages.map((entry) => {
    const blocks = [...chapterNodes.get(entry.id).querySelectorAll('.prose p, .prose li, .prose tbody tr, .prose blockquote, .prose h2')]
      .map((node) => (node.tagName === 'TR' ? [...node.cells].map((cell) => cell.textContent).join(' · ') : node.textContent)
        .replace(/\s+/g,' ').trim());
    return {...entry, blocks, heading:plain(entry.title), text:plain([entry.title,entry.part,...blocks].join(' '))};
  });
  const dialog = byId('search-dialog');
  function openSearch() {
    if (dialog.open) return;
    dialog.showModal();
    byId('search-query').focus();
    byId('search-query').select();
    renderSearch();
  }
  byId('search-open').addEventListener('click',openSearch);
  byId('search-close').addEventListener('click',() => dialog.close());
  byId('search-query').addEventListener('input',renderSearch);
  document.addEventListener('keydown', (event) => {
    const commandSearch=(event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'&&!event.altKey;
    const slashSearch=event.key==='/'&&!event.altKey&&!event.ctrlKey&&!event.metaKey&&
        !event.target.closest('input, textarea, select, [contenteditable]');
    if (!dialog.open && !document.querySelector('dialog[open]') && (commandSearch||slashSearch)) {
      event.preventDefault();
      openSearch();
    }
  });
  function renderSearch() {
    const query = plain(byId('search-query').value);
    const target = byId('search-results');
    target.replaceChildren();
    if (!query) {
      byId('search-count').textContent = 'Search rules, equipment, abilities and AI programs. Shortcut: Ctrl/⌘ K.';
      return;
    }
    const words = query.split(' ');
    const results = [];
    for (const chapter of index) {
      if (!words.every((word) => chapter.text.includes(word))) continue;
      let best = '';
      let weight = -1;
      for (const block of chapter.blocks) {
        const value = plain(block);
        const score = words.filter((word) => value.includes(word)).length + 2 * value.includes(query);
        if (score > weight) { weight = score; best = block; }
      }
      results.push({chapter, best, weight:weight + 10 * chapter.heading.includes(query)});
    }
    results.sort((a,b) => b.weight-a.weight);
    const items=itemSearchIndex.filter(record=>words.every(word=>record.text.includes(word)))
      .sort((a,b)=>Number(b.name.includes(query))-Number(a.name.includes(query))||a.name.localeCompare(b.name)).map(record=>record.item);
    const total=results.length+items.length;
    byId('search-count').textContent=total ? results.length+' chapters · '+items.length+' catalogue records. Showing up to 12 of each.' : 'No matches. Try a shorter name or a different keyword.';
    // Put direct catalogue name matches first, then preserve ranked chapter results.
    for(const item of items.slice(0,12)) {
      const link=document.createElement('a');link.className='search-result';link.href='#compendium';
      link.innerHTML='<small>'+escape(item.system.department||(item.type==='program'?'AI program':item.type==='ability'?'Operator ability':'Catalogue'))+'</small><strong>'+escape(item.name)+'</strong><p>'+escape(item.system.description.slice(0,154))+'</p>';
      link.addEventListener('click',event=>{
        if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
        event.preventDefault();dialog.close();
        const category=item.system.tags?.startsWith('Ship module,')?'ship-module':['ability','program'].includes(item.type)?item.type:'equipment';
        const shelf=document.querySelector('[data-shelf="'+category+'"]');if(shelf)shelf.click();
        byId('compendium-category').value=category;
        for(const id of ['compendium-department','compendium-grade','compendium-intent','compendium-facet','enemy-faction','enemy-kind'])byId(id).value='';
        byId('compendium-native').checked=false;byId('compendium-search').value=item.name;
        location.hash='compendium';setRoute();renderCompendium();byId('compendium-search').focus();
      });target.append(link);
    }
    for (const {chapter,best} of results.slice(0,12)) {
      const link = document.createElement('a');
      link.className = 'search-result';
      link.href = '#' + chapter.id;
      link.innerHTML = '<small>' + escape(chapter.part) + '</small><strong>' + escape(chapter.title) + '</strong><p>' +
        escape(best.length > 154 ? best.slice(0,153).trimEnd() + '…' : best) + '</p>';
      link.addEventListener('click',(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        dialog.close();
        location.hash = chapter.id;
        setRoute();
        const match = [...chapterNodes.get(chapter.id).querySelectorAll('[data-subclass],[data-specialization]')]
          .find((path) => plain(path.dataset.specialization ?? path.dataset.subclass).includes(query));
        if (match) {
          match.open = true;
          match.querySelector('summary').focus({preventScroll:true});
          match.scrollIntoView({block:'nearest'});
          return;
        }
        byId(chapter.id).focus({preventScroll:true});
        window.scrollTo(0,0);
      });
      target.append(link);
    }
  }

  const diceForm = byId('dice-form');
  const field = (key) => diceForm.elements.namedItem(key);
  function testFields() {
    return {attribute:field('attribute').value, training:field('training').value,
      difficulty:field('difficulty').value, bonuses:field('bonuses').value, penalties:field('penalties').value};
  }
  function currentTarget(ep) {
    const fields = testFields();
    if (!ep) return game.target(fields);
    const {attribute,training,difficulty,bonuses,penalties} = fields;
    return [attribute,training,difficulty,bonuses].reduce((sum,value) => sum + game.integer(value),0) - game.integer(penalties);
  }
  function updateDice() {
    const ep = field('rules').value === 'ep2';
    byId('target-preview').textContent = 'TN ' + currentTarget(ep);
    byId('dice-rules-hint').textContent = ep ? '00 succeeds, 99 fails, and other doubles are critical. Damage below uses Astari weapon values.' :
      'Enter penalties as positive numbers. Situational bonuses are capped at +30.';
    const defender = field('defender');
    defender.min = ep ? -500 : 5;
    defender.max = ep ? 500 : 95;
    if (!ep && !defender.validity.valid && defender.value !== '') defender.value = game.clamp(Number(defender.value),5,95);
    for (const [toggle,id] of [['opposed','opponent-fields'],['damageEnabled','damage-fields']]) {
      const group = byId(id);
      group.hidden = !field(toggle).checked;
      group.disabled = group.hidden;
    }
  }
  const damagePresets=new Map(model.catalog.filter(i=>i.system.damageDice).map(i=>[i.name,i.system]));
  for(const [name,dice,type] of [['Unarmed strike','1d4','Blunt'],['Conduit Storm (secondary)','1d6','Lightning'],['Cinderbell launcher (splash)','1d4','Blunt'],['Orison Starfall (splash)','1d8','Blunt']]){
    damagePresets.set(name,{damageDice:dice,damageType:type,pierce:0});
  }
  for(const [name,profile] of damagePresets){
    const opt=document.createElement('option');opt.value=name;opt.textContent=name+' ('+profile.damageDice+' '+profile.damageType+')';byId('weapon-select').append(opt);
  }
  function loadDamage(p){
    field('damageDice').value=p.damageDice;field('damageType').value=p.damageType;field('pierce').value=p.pierce||0;
  }
  byId('weapon-select').addEventListener('change',e=>{const p=damagePresets.get(e.target.value);if(p)loadDamage(p)});
  const defenses = {
  Weave:['Blunt','Piercing'],
  Plate:['Acid','Gravitic'],
  Thermal:['Cold','Piercing'],
  Insulated:['Slashing','Plasma']
};
function settleDefense(raw, type, options = {}) {
  const number = n => Math.max(0, Math.floor(Number(n) || 0));
  const incoming = number(raw);
  const pool = number(options.pool);
  const mental = ['Neural','Digital'].includes(type);
  const kinetic = options.mechanism === 'Kinetic' && ['Blunt','Piercing','Slashing','Force'].includes(type);
  const energy = options.mechanism === 'Energy' && !mental;
  const rate = energy && type === 'Ion' ? 2 : 1;
  const absorbed = kinetic || energy ? Math.min(incoming, Math.floor(pool/rate)) : 0;
  const spent = energy || kinetic ? Math.min(pool,incoming*rate) : 0;
  const counter = Boolean(!mental && (defenses[options.construction]?.includes(type) || options.matchedAmmo));
  const pierce = number(options.pierce) + Number(counter);
  const protection = type === 'Digital' || (type === 'Neural' && !options.innate) ? 0 : Math.max(0,number(options.armor)-pierce);
  const total = Math.max(0,incoming-absorbed-protection);
  return {total, absorbed, spent, left:pool-spent, protection, counter};
}

  function resolveDamage(degrees){
    const expr=field('damageDice').value,type=field('damageType').value;
    const rolled=AstariDamage.roll(expr),preset=byId('weapon-select').value;
    const extra=(['Concussion Grenade','Demolition Charge','Quarantine'].includes(preset)||/\((secondary|splash)\)$/.test(preset))?0:preset==='Mind Blast'?degrees:degrees-1;
    const penetration=Number(field('pierce').value)+(type==='Plasma'&&degrees>=3?1:0);
    const bonus=Number(field('damageBonus').value)||0;
    const raw=Math.max(0,rolled.total+extra+bonus);const construction=field('construction').value;
    const {total,absorbed,left,protection,counter}=settleDefense(raw,type,{construction,mechanism:field('mechanism').value,pool:field('pool').value,armor:field('armor').value,pierce:penetration,matchedAmmo:construction!=='Standard'&&field('matchedAmmo').checked,innate:field('innateDefense').checked});
    const shieldText=field('mechanism').value?'shield stops '+absorbed+' ('+left+' left), ':'';
    return {total,text:expr+' ['+rolled.faces.join(', ')+'] = '+rolled.total+'; degrees +'+extra+', bonus '+bonus+' = '+raw+' before protection, '+shieldText+(counter?'counter +1 Pierce, ':'')+'protection '+protection+' → '+total+' '+type+' damage'+(degrees>=3&&type==='Ion'?' · Powered target loses its next Reaction this round.':degrees>=3&&type==='Gravitic'?' · Pull a movable target 3 ft toward the attacker.':'')};
  }
  byId('confirmed-damage').addEventListener('click',()=>{
    if(!field('damageDice').reportValidity()||!field('confirmedDegrees').reportValidity())return;
    const hit=resolveDamage(Number(field('confirmedDegrees').value));byId('roll-result').textContent=hit.text;
  });
  let rollLabel = '';
  const history = [];
  diceForm.addEventListener('input',updateDice);
  diceForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const ep = field('rules').value === 'ep2';
    const resolve = ep ? AstariCampaign.outcome : game.result;
    const target = currentTarget(ep);
    let aidNote='';
    try {aidNote=finishDeclared();} catch(error) {alert(error.message);return;}
    const adjustment = AstariCampaign.diceAdjustment({bonusDice:field('bonusDice').value,penaltyDice:field('penaltyDice').value});
    const digit = () => game.roll()%10;
    const dice = adjustment.net ? AstariCampaign.choosePercentile(digit(),Array.from({length:1+Math.abs(adjustment.net)},digit),
      adjustment.net,ep?'eclipse':'classic',target) : null;
    const first = resolve(dice ? dice.candidates[dice.kept] : game.roll(),target);
    const diceNote = dice ? '<p class="muted">'+(adjustment.net>0?'Bonus':'Penalty')+' dice · Units '+dice.units+' · Tens '+
      dice.tens.map(fmt).join(' / ')+' · '+dice.candidates.map((roll,i)=>fmt(ep?roll%100:roll)+(i===dice.kept?' kept':'')).join(' / ')+'</p>' :
      adjustment.bonus && adjustment.penalty ? '<p class="muted">Bonus and penalty dice cancel.</p>' : '';
    const defender = field('opposed').checked ? resolve(game.roll(),Number(field('defender').value)) : null;
    const win = defender ? (ep ? AstariCampaign.opposed(first,defender) : game.wins(first,defender)) : first.success;
    let outcome = defender ? (win ? 'Attacker wins' : 'Defender holds') :
      ep ? first.label : win ? 'Success' : first.complication ? 'Failure with a complication' : 'Failure';
    if (!defender && first.exceptional) outcome = 'Exceptional success';
    const degrees = (result) => result.degrees + ' ' + (result.degrees === 1 ? 'degree' : 'degrees');
    const detail = ep ? 'TN ' + first.target + ' · ' + degrees(first) + (defender ? ' · ' + first.label : '') :
      'TN ' + first.tn + ' · ' + degrees(first) + ' · Margin ' + (first.margin >= 0 ? '+' : '−') + Math.abs(first.margin);
    const enemy = defender ? 'Defender ' + fmt(defender.roll) + ' vs TN ' + (ep ? defender.target : defender.tn) + ' · ' +
      (ep ? defender.label : degrees(defender)) : '';
    const hit=field('damageEnabled').checked&&win?resolveDamage(first.degrees):null;
    const dealt=hit?.total??null;
    byId('roll-result').innerHTML = '<p class="eyebrow">' + escape(rollLabel || 'D100 RESULT') + '</p>' +
      '<div class="roll-number">' + fmt(first.roll) + '</div><h2 class="' + (win ? 'roll-success' : 'roll-failure') + '">' +
      outcome + '</h2><p class="muted">' + detail + '</p>' + (aidNote?'<p>'+escape(aidNote)+'</p>':'') + diceNote + (enemy ? '<p class="muted">' + enemy + '</p>' : '') +
      (defender && first.complication ? '<p class="muted">Attacker complication on 96–100.</p>' : '') +
      (defender?.complication ? '<p class="muted">Defender complication on 96–100.</p>' : '') +
      (dealt === null ? '' : '<p class="damage-result">' + escape(hit.text) + '</p>');
    history.unshift({roll:fmt(first.roll),detail,outcome,label:rollLabel,enemy,dealt,aidNote});
    history.length = Math.min(8,history.length);
    byId('roll-history').innerHTML = history.map((entry) => '<li><strong>' + entry.roll + ' · ' +
      escape(entry.outcome) + '</strong><span>' + (entry.label ? ' · ' + escape(entry.label) : '') +
      '<br>' + entry.detail + (entry.aidNote?' · '+escape(entry.aidNote):'') + (entry.dealt === null ? '' : ' · ' + entry.dealt + ' damage') + '</span></li>').join('');
    if (declared) {
      logEvent(rollLabel+' · '+fmt(first.roll)+' · '+outcome+(aidNote?' · '+aidNote:''));
      save();updateDice();
    }
  });

  function chosen() { return saved.find((c) => c.id === selectedId); }
  function displayName(character) { return character.name.trim() || (character.role === 'ai' ? 'Unnamed AI' : 'Unnamed Operator'); }
  function options(entries, selected) {
    return entries.map(([value,label]) => '<option value="' + escape(value) + '"' + (String(value) === String(selected) ? ' selected' : '') + '>' + escape(label) + '</option>').join('');
  }

  function add(role, preset, identity) {
    showRoster(false);
    const id = preset ? 'starter-' + preset : makeId();
    if (preset && saved.some((entry) => entry.id === id)) {
      selectedId = id;
      save();
      renderProfiles();
      showStatus('Opened ' + displayName(chosen()) + '.');
      return;
    }
    const klass = chooseClass(role);
    let draft = {id, role, classId:klass.id, name:role === 'ai' ? 'New AI' : 'New Operator',
      skills:Object.fromEntries(klass.trained.slice(0,3).map((name) => [name,15]))};
    if (preset === 'lio') {
      draft = {...draft, name:'Lio', classId:'vanguard', path:'Bulwark', origin:'Ring Dockhand',
        skills:{Athletics:15, Engineering:15, Firearms:15, Endure:15, Notice:15},
        abilities:'Hold the Line\nInterpose as Bulwark\nBrace\nSuppressive Burst',
        gear:'Carbine (10 loaded, 1 spare reload)\nKnife\nTactical Vest (Armor 2)\nCommlink\n100 Cr'};
    }
    if (preset === 'mica') {
      draft = {...draft, name:'Mica', classId:'operator', path:'Hijacker', mode:'Companion', host:'Lio’s pocket core',
        backup:'Dock Skiff', skills:{Intrusion:15, Scan:15, Gunnery:15, Firewall:15},
        abilities:'Read Access\nHijacker specialization\nDeep Probe\nErase Route',
        gear:'Pocket core\n100 Cr', notes:'Mica wants Sable to choose its own destination.'};
    }
    const character = normalize(identity?{...draft,...identity}:draft);
    saved.push(character);
    selectedId = id;
    save();
    renderProfiles();
    showStatus(preset ? 'Loaded ' + displayName(character) + ' from the starter mission.' : 'Created a draft profile.');
    if (!preset) byId('profile-name')?.focus();
  }
  let rosterOnly=false;
  function showRoster(value){
    rosterOnly=value;const page=byId('characters-view');page.classList.toggle('roster-only',value);
    byId('sheet-content').hidden=value;
    if(value){const target=byId('profiles').querySelector('[aria-pressed="true"]')||byId('new-crew');target.focus();target.scrollIntoView({block:'nearest'})}
  }
  function profileList() {
    byId('profiles').innerHTML = saved.map((character) => '<button type="button" class="profile-choice" data-profile="' +
      escape(character.id) + '" aria-pressed="' + (character.id === selectedId) + '">' +(character.portrait?'<span class="roster-rim" aria-hidden="true"><img src="'+escape(character.portrait)+'" alt=""></span>':'<span class="roster-form" aria-hidden="true">'+renderAppearance(character,{thumbnail:true,idPrefix:'roster-'+character.id})+'</span>')+'<strong>' +
      escape(displayName(character)) + '</strong><small>' + (overseer(character)?'Overseer · ':'')+escape(classes.get(character.classId).name+(classes.get(character.classId).legacy?' (legacy Operator)':'')) +
      ' · Level ' + character.rank + '</small></button>').join('');
    byId('export-button').disabled = !saved.length;
  }
  function renderProfiles() {
    if (!chosen() && saved.length) selectedId = saved[0].id;
    profileList();
    renderSheet();
    storageText();
  }
  function advanceOwnEffects(c){
    const rounds=Math.max(0,(c.activeStimRounds||0)-1);
    return {temporaryHP:decayBuffer(c.temporaryHP),activeStim:rounds?c.activeStim:'',activeStimRounds:rounds};
  }
  function track(character,key,max) {
    const label = resourceLabels[key];
    return '<div class="track"><label for="track-' + key + '">' + label + '</label><div class="track-control">' +
      '<button type="button" data-adjust="' + key + '" data-amount="-1" aria-label="Decrease ' + label + '">−</button>' +
      '<input id="track-' + key + '" type="number" min="0" max="' + max + '" value="' + character.resources[key] +
      '" data-resource="' + key + '">' +
      '<button type="button" data-adjust="' + key + '" data-amount="1" aria-label="Increase ' + label + '">+</button>' +
      (key === 'armor' ? '' : '<span id="max-' + key + '" class="track-max">/ ' + max + '</span>') + '</div></div>';
  }
  function input(label, key, value, props = '') {
    return '<label>' + escape(label) + '<input ' + props + ' data-text="' + key + '" value="' + escape(value) + '"></label>';
  }
  function textarea(label,key,value) {
    return '<label>' + escape(label) + '<textarea data-text="' + key + '" maxlength="4000">' + escape(value) + '</textarea></label>';
  }
  function skillCount(character) { return game.rankSummary(character.skills,character.role==="crew"?character.rank:1); }
  function unlockedFeatures(character, klass) {
    return klass.features[character.path].filter((feature) => feature.level <= character.rank).map((feature) =>
      '<article class="path-feature-guide"><strong>Level ' + feature.level + (feature.name ? ' · ' + escape(feature.name) : '') + '</strong>' +
      effectMarkup(feature.text) + '</article>').join('');
  }
  function syncLevel(character) {
    const klass = classes.get(character.classId);
    const level = character.rank;
    const currentPerk = klass.features[character.path].find((feature) => feature.level === level && feature.name);
    byId('level-benefits').textContent = 'Level ' + level + ' · ' + game.levelBenefits(level,character.role).join(' · ');
    byId('level-damage').textContent = 'Damage +' + game.levelDamage(level);
    const perk = byId('level-perk');
    perk.hidden = !currentPerk;
    perk.innerHTML = currentPerk ? '<strong>' + escape(currentPerk.name) + '.</strong> ' + escape(currentPerk.text) : '';
    byId('path-features').innerHTML = unlockedFeatures(character,klass);
  }

function weaponTraits(tags){
  const list=String(tags||'').toLowerCase().split(/[^a-z]+/);
  const rules={burst:'Burst: spend two shots for +1 base damage.',long:'Long: −10 on attacks at Engaged range.',heavy:'Heavy: −10 if you moved this turn.',shock:'Shock: three degrees of success also Daze a target capable of reacting.',smart:'Smart: digital firing controls can be hacked.',manual:list.includes('smart')?'Manual: spend an Action to switch if smart controls fail.':'Manual: no targetable firing controller.',energy:'Energy: uses power cells. Armor applies.',tool:'Tool: also performs its normal trade function.',consumable:'Consumable: spent after use.'};
  return Object.entries(rules).filter(([tag])=>list.includes(tag)).map(([,rule])=>rule).join(' ');
}
  function weaponDetails(weapon){
    const stats=model.catalog.find(i=>i.type==='weapon'&&i.name===weapon.name)?.system;
    const tags=weapon.tags??stats?.tags, requirement=weapon.requirement??stats?.requirement;
    const text=[weapon.description??stats?.description,tags&&('Traits: '+tags+'.'),weaponTraits(tags),requirement&&('Requires: '+requirement)].filter(Boolean).join(' ');
    return text?'<details><summary>Weapon effects</summary><p>'+escape(text)+'</p></details>':'';
  }
  function renderWeapons(character) {
    byId('weapon-list').innerHTML = character.weapons.length ? character.weapons.map(weapon =>
      '<article class="weapon-card"><div class="weapon-artwork"><span aria-hidden="true">◇</span>'+
      (weapon.img?'<img data-weapon-image alt="" loading="lazy" referrerpolicy="no-referrer" src="'+escape(weapon.img)+'">':'')+
      '</div><div class="weapon-card-copy"><strong>'+escape(weapon.name)+'</strong><p class="hint">'+
      escape([weapon.skill,weapon.range,weapon.damageDice+' '+weapon.damageType,weapon.pierce?'Pierce '+weapon.pierce:''].filter(Boolean).join(' · '))+
      '</p>'+weaponDetails(weapon)+'</div><div class="weapon-card-actions"><button type="button" class="button small" data-edit-weapon="'+weapon.id+
      '" aria-label="Edit '+escape(weapon.name)+'">Edit</button><button type="button" data-archive-name="'+escape(weapon.name)+'">Archive</button>'+((character.supplies||[]).some(r=>r.name===weapon.name&&r.quality===weapon.quality)?'<button type="button" class="button small" data-command-unready="'+weapon.id+'" aria-label="Unready '+escape(weapon.name)+'">Unready</button>':'')+'<button type="button" class="button small" data-roll-weapon="'+weapon.id+
      '" aria-label="Set up an attack with '+escape(weapon.name)+'">Set attack</button></div></article>'
    ).join('') : '<p class="hint">No custom weapons yet.</p>';
  }

  const samePower=(a,b)=>a.type===b.type&&a.name===b.name&&(a.system.classId||'')===(b.system.classId||'');
  function changeLearned(character,index){
    const p=model.catalog[index];if(!p||p.type!==(character.role==='ai'?'program':'ability')||p.system.level>character.rank)return;
    const powers=character.powers??[],known=powers.some(v=>samePower(v,p));
    if(!known && p.system.classId && p.system.classId!==character.classId)return showStatus('Choose your class or an open technique.',true);
    if(!known && character.role==='crew' && powers.length>=2+game.progression.learn.filter(n=>n<=character.rank).length)return showStatus('All learned ability slots are full.',true);
    character.powers=known?powers.filter(v=>!samePower(v,p)):[...powers,{name:p.name,type:p.type,system:{...p.system}}];
    save();renderSheet();showStatus(p.name+(known?' removed from learned powers.':' learned.'));
  }
  function actionCards(character) {
    const ai = character.role==='ai';
    const powerLimit=2+game.progression.learn.filter(level=>level<=character.rank).length;
    const learned=(character.powers||[]).filter(p=>p.type==='ability').length;
    const standard = availableActions(character).map(action=>'<article class="sheet-action-card"><div><strong>'+
      escape(action.name)+'</strong><p class="hint">'+escape(action.timing+(action.skill?' · '+action.skill:''))+'</p></div><p>'+
      escape(action.effect)+'</p>'+guideMarkup([['Timing',action.timing],['Check',action.skill||'No separate skill check unless the effect calls for one.'],['Steps',action.effect],['Resolve','Declare the target and trigger. Set roll prepares the dice; record the resulting effect and any resource or use limits.']])+(action.skill?'<button type="button" class="button small" data-role-action="'+action.id+
      '" aria-label="Set '+escape(action.name)+' roll">Set roll</button>':'<button type="button" class="button small" data-role-action="'+action.id+'">Declare</button>')+'</article>').join('');
    const catalog = model.catalog.flatMap((item,index)=>{
      const s = item.system;
      if (item.type!==(ai?'program':'ability') || (s.classId&&s.classId!==character.classId) || s.level>character.rank) return [];
      const known=(character.powers||[]).some(p=>samePower(p,item));
      return ['<article class="sheet-action-card"><div><strong>'+escape(item.name)+'</strong><p class="hint">'+
        escape('Level '+s.level+' · '+s.timing+' · '+s.cost+(ai?' Bandwidth':' Focus'))+'</p></div>'+effectMarkup(s.description)+guideMarkup(powerGuide(item))+'<button type="button" class="button small" data-learn-power="'+index+'" aria-pressed="'+known+'">'+(known?'Forget':'Learn')+'</button>'+(!ai&&!known?'':s.skill?'<button type="button" class="button small" data-catalog-action="'+index+'" aria-label="Set '+
        escape(item.name)+' roll">Set roll</button>':'<button type="button" class="button small" data-catalog-action="'+index+'">Use</button>')+'</article>'];
    }).join('');
    return '<section class="sheet-section" tabindex="-1" data-sheet-stop="Actions"><h3>'+ (ai?'Core operations':'Standard actions')+'</h3><div class="sheet-actions-grid">'+
      standard+'</div>'+(!ai?'<p class="hint">Learned abilities: '+learned+' / '+powerLimit+' slots. Forget an ability to free its slot.</p>':'')+((character.powers||[]).length?'<h3>'+ (ai?'Installed programs':'Learned techniques')+'</h3><div class="sheet-actions-grid">'+character.powers.map((p,i)=>'<article class="sheet-action-card"><strong>'+escape(p.name)+'</strong><p class="hint">'+escape([p.system.timing,'Level '+p.system.level,p.system.cost+(ai?' Bandwidth':' Focus'),p.system.skill,p.system.range,p.system.damageDice].filter(Boolean).join(' · '))+'</p>'+effectMarkup((model.catalog.find(item=>samePower(item,p))||p).system.description)+guideMarkup(powerGuide(model.catalog.find(item=>samePower(item,p))||p))+'<button type="button" data-archive-name="'+escape(p.name)+'" data-archive-category="'+(ai?'program':'ability')+'">Archive</button><button type="button" class="button small" data-known-power="'+i+'" '+(p.system.level>character.rank||(p.type==='ability'&&p.system.classId&&p.system.classId!==character.classId)?'disabled title="Requires the listed level and class"':'')+'>Use '+escape(p.name)+'</button> <button type="button" class="button small" data-forget-power="'+i+'">'+(ai?'Uninstall':'Forget')+'</button></article>').join('')+'</div>':'')+'<details class="subclass-card"><summary>'+ (ai?'Available programs':'Available abilities')+
      '</summary><div class="sheet-actions-grid">'+catalog+'</div></details></section>';
  }

  function overseer(c){return onOverseerDuty(c.duty,c.fleet?.station);}
  function availableActions(c){return roleActions(model.actions[c.role],c.role,overseer(c));}
function makeRoleInventory(catalog) {
  const items = catalog.filter(item => ['gear','armor','weapon'].includes(item.type) && !item.system.tags?.startsWith('Ship module,'));
  const stock = new Map(items.map(item => [item.name,item]));
  const text = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const groups = {
    arms:'Weapons', armor:'Armor', cyber:'Cybernetics', implants:'Implants', kit:'Field kit',
    software:'Software upgrades', chips:'Data chips and components', links:'Communications and sensors',
    station:'Station equipment', cargo:'Other cargo', shields:'Shields', tools:'Tools', utilities:'Field utilities', medical:'Medical equipment', stims:'Stims'
  };
  const plans = {
    crew:{title:'Operator inventory',note:'Keep weapons, armor, implants and field supplies together.',keys:['arms','armor','cyber','implants','kit']},
    ai:{title:'AI inventory',note:'Track owned software, data chips and communications hardware. Learned programs appear on your character sheet.',keys:['software','chips','links']},
    overseer:{title:'Overseer inventory',note:'Organize your surveillance station, mission links and deployment kit.',keys:['station','links','software','chips','cyber','kit']}
  };
  function group(item) {
    const d=item?.system.department;
    if (!item) return 'cargo';
    if (d==='Shields') return 'shields';
    if (d==='Stims') return 'stims';
    if (d==='Medical'||item.name==='Medkit') return 'medical';
    if (d==='Tools'||item.name==='Tool Kit') return 'tools';
    if (d==='Field utilities') return 'utilities';
    if (['Surveillance','Communications'].includes(d)) return 'links';
    if (['AI','AI software upgrades'].includes(d)) return 'software';
    if (['Data chips','Components','Living metal'].includes(d)) return 'chips';
    if (['Field stations','Ship upgrades'].includes(d)) return 'station';
    if (item.type==='weapon') return 'arms';
    if (item.type==='armor') return 'armor';
    if(d==='Cybernetics')return 'cyber';
    if (d==='Implants') return 'implants';
    return 'kit';
  }
  function sections(role,overseer,bag) {
    const plan=plans[overseer?'overseer':role]||plans.crew;
    const rows=bag.map((row,index)=>({...row,index,group:group(stock.get(row.name))}));
    const keys=[...new Set([...plan.keys,...rows.map(r=>r.group)])];
    return {plan,groups:keys.map(key=>({key,label:groups[key],rows:rows.filter(r=>r.group===key)}))};
  }
  const sorted=items.slice().sort((a,b)=>a.name.localeCompare(b.name));
  function stockChoices(names,query=''){
    const term=query.trim().toLowerCase();
    return names.map(key=>{
      const rows=sorted.filter(i=>group(i)===key&&(!term||(i.name+' '+i.system.department+' '+i.system.stockGrade).toLowerCase().includes(term)));
      return rows.length?`<optgroup label="${groups[key]}">${rows.map(i=>`<option value="${text(i.name)}">${text(i.name)}</option>`).join('')}</optgroup>`:'';
    }).join('');
  }
  function ownedRow(r,editable,role){
    const item=stock.get(r.name),s=item?.system;
    const use = editable && AstariField.canUse(r.name,role)
      ? `<button type="button" data-ag="field-use" data-id="${r.index}" data-stack="${text(JSON.stringify([r.name,r.quality,r.unit]))}">Use</button>` : '';
    const remove=editable?`<button type="button" data-archive-name="${text(r.name)}">Inspect in archive</button>${item?`<button type="button" data-body-item-open="${r.index}">Place in body loadout</button>`:''}${item&&['armor','weapon'].includes(item.type)?'<button type="button" data-command-equip="'+r.index+'">'+(item.type==='armor'?'Equip armor':'Ready weapon')+'</button>':''}<button type="button" data-ag="inventory-remove" data-id="${r.index}" data-stack="${text(JSON.stringify([r.name,r.quality,r.unit]))}" aria-label="Remove one ${text(r.name)}">Remove one</button>`:'';
    return `<li data-bag-key="${text([r.name,r.quality,s?.department].filter(Boolean).join(' ').toLowerCase())}"><div class="owned-line">${stockIllustration(s?.department,item?.type)}<div><strong>${text(r.name)}</strong><small>${text(r.quality)} · Qty ${r.qty} · ${r.unit?'Purchased':'Issued / recovered'}</small></div></div>${s?`<p class="ag-kit-facts">${text(AstariMarket.detail(item,r.quality))}</p><details><summary>Effect and requirements</summary>${effectMarkup(s.description)}${guideMarkup(equipmentGuide(item,AstariMarket.detail(item,r.quality)))}</details>`:''}${use}${remove}</li>`;
  }
  function draw(role,overseer,bag,editable,readied=[],character={}) {
    const view=sections(role,overseer,bag),count=bag.reduce((n,r)=>n+r.qty,0);
    const assigned=[...placedGear(character,catalog),...installations(character,catalog),...(character.weapons||[]).map(w=>({...w,site:w.site||(role==='ai'?'Actuators':'Right arm')})),...(character.loadout?.armor?[{...character.loadout.armor,site:'Torso'}]:[])];
    const assignedMarkup=assigned.length?`<section class="inv-assigned"><h4>Equipped & placed items</h4><ul>${assigned.map(r=>`<li><strong>${text(r.name)}</strong> / ${text(r.site)} / ${text(r.quality||'')} ${editable?`<button type="button" data-body-manage>Manage placement</button>`:''}</li>`).join('')}</ul></section>`:'';
    const names=[...new Set([...view.plan.keys,...sorted.map(i=>group(i))])],choices=stockChoices(names);
    const first=names.map(k=>sorted.find(i=>group(i)===k)).find(Boolean);
    const list=view.groups.filter(g=>g.rows.length).map(g=>`<section class="inv-compartment" data-inv-group="${g.key}"><h4>${g.label}</h4>${g.rows.length?'<ul>'+g.rows.map(r=>ownedRow(r,editable,role)).join('')+'</ul>':'<p>Empty</p>'}</section>`).join('');
    const name=AstariField.active(character.activeStim);
    const boost=name ? `<div class="ag-field-status"><b>${text(name)}</b> · ${text(AstariField.effectText(AstariField.byName.get(name)))}<p>Remaining: ${AstariField.duration(character.activeStimRounds??AstariField.byName.get(name).rounds)}</p>${editable?'<button type="button" data-ag="field-tick">Advance own turn</button> <button type="button" data-ag="field-end">End stim</button>':''}</div>` : '';
    const capacity=role==='crew' && Number.isFinite(character.scores?.Body) ? ' · '+AstariField.capacity(character.scores.Body)+' body slots' : ' · shared body or shell';
    const categories=view.groups.filter(g=>g.rows.length);
    const categoryFilter=bag.length?`<div class="inv-filterbar"><label>Collection<select data-bag-category><option value="">All carried items</option>${categories.map(g=>'<option value="'+g.key+'">'+g.label+' ('+g.rows.reduce((n,row)=>n+row.qty,0)+')</option>').join('')}</select></label><label>Find carried items<input type="search" data-bag-filter placeholder="Name, grade or department"></label></div>`:'';
    const allowance=`<details class="ag-load-guide"><summary>Mission carry guide${capacity}</summary>${AstariField.rules}</details>`;
    return `<section class="sheet-section ag-card role-inventory" tabindex="-1" data-sheet-stop="Inventory" aria-label="${view.plan.title}"><header><h3>${view.plan.title}</h3><span>${count} ${count===1?'item':'items'}</span></header><p>${view.plan.note}</p>${boost}${allowance}${assignedMarkup}${categoryFilter}<small role="status" data-bag-result>${bag.length?bag.length+' carried stacks':'No items in storage. Issued gear and purchases appear here.'}</small><div class="inv-grid">${list}</div>${readied.length?`<details><summary>${role==='ai'?'Installed programs and readied equipment':'Readied equipment'} (${readied.length})</summary><ul>${readied.map(v=>'<li>'+text(v)+'</li>').join('')}</ul></details>`:''}${editable?`<details class="reward-editor" data-order="${names.join(',')}"><summary>Add equipment · issued or recovered gear</summary><p>Use this for starting gear and mission rewards. Purchases appear here automatically.</p><div class="inv-filterbar"><label>Collection<select data-inv-category><option value="">All equipment</option>${names.map(key=>'<option value="'+key+'">'+groups[key]+'</option>').join('')}</select></label><label>Find equipment<input type="search" data-inv-find placeholder="Item, department or stock grade"></label></div><div class="inv-controls"><label>Item<select data-inv-item>${choices}</select></label><label>Grade<select data-inv-grade>${gradeOptions(first,first.system.stockGrade)}</select></label><label>Quantity<input type="number" min="1" max="999" step="1" value="1" data-inv-qty></label><button type="button" data-ag="inventory-add">Add to inventory</button></div><div data-inv-preview>${preview(first,first.system.stockGrade)}</div></details>`:''}</section>`;
  }
  function gradeOptions(item,grade) {
    const allowed=AstariMarket.allowed(item);
    return allowed.map(q=>`<option value="${q}" ${q===grade?'selected':''}>${q}</option>`).join('');
  }
  function preview(item,grade) {
    if(!item)return '<p role="status">No matching equipment.</p>';
    const s=item.system,current=chosen(),protection=current?.role==='crew'?Math.max(current.resources.armor||0,current.wornRating||0):null;
    return `<div class="gear-preview">${stockIllustration(s.department,item.type)}<div><strong>${text(item.name)}</strong>${effectMarkup(s.description)}${guideMarkup(equipmentGuide(item,AstariMarket.detail(item,grade)))}<small>${text(AstariMarket.detail(item,grade))} · Requires ${text(s.requirement||'standard equipment access')}</small>${item.type==='armor'&&protection!=null?'<p class="cmd-comparison">Effective Armor: '+protection+' → '+Math.max(current.resources.armor||0,AstariMarket.stats(item,grade).rating)+' · Candidate rating '+AstariMarket.stats(item,grade).rating+'</p>':''}</div></div>`;
  }
  function refresh(root,source='item'){
    const select=root.querySelector('[data-inv-item]'),grade=root.querySelector('[data-inv-grade]');
    if(source==='search'||source==='category'){
      const old=select.value,editor=root.querySelector('.reward-editor');
      const category=root.querySelector('[data-inv-category]')?.value;
      select.innerHTML=stockChoices(category?[category]:editor.dataset.order.split(','),root.querySelector('[data-inv-find]').value);
      if(Array.from(select.options).some(o=>o.value===old))select.value=old;
    }
    const item=stock.get(select.value);
    if(source!=='grade')grade.innerHTML=item?gradeOptions(item,item.system.stockGrade||'Regular'):'';
    root.querySelector('[data-ag="inventory-add"]').disabled=!item;
    root.querySelector('[data-inv-preview]').innerHTML=preview(item,grade.value);
  }

  function change(bag,action,root,button) {
    const next=bag.map(row=>({...row}));
    if (action==='inventory-remove'||action==='field-use') {
      const i=Number(button.dataset.id),row=next[i];
      if(!row||JSON.stringify([row.name,row.quality,row.unit])!==button.dataset.stack)throw Error('This stack changed. Reopen the inventory and try again.');
      if (--row.qty===0) next.splice(i,1);
    } else {
      const name=root.querySelector('[data-inv-item]').value,item=stock.get(name);
      const quality=root.querySelector('[data-inv-grade]').value,qty=Number(root.querySelector('[data-inv-qty]').value);
      if(!item||!AstariMarket.allowed(item).includes(quality))throw Error('Choose a valid item and grade.');
      if(!Number.isInteger(qty)||qty<1||qty>999)throw Error('Enter a quantity from 1 to 999.');
      const row=next.find(r=>r.name===name&&r.quality===quality&&r.unit===0);
      if(row){if(row.qty+qty>999)throw Error('A stack holds up to 999.');row.qty+=qty;}
      else {if(next.length>=1200)throw Error('Inventory is full.');next.push({name,quality,qty,unit:0});}
    }
    return next;
  }
  function filterOwned(input){
    const root=input.closest('.role-inventory'),terms=(root.querySelector('[data-bag-filter]')?.value||'').trim().toLowerCase().split(/\s+/),category=root.querySelector('[data-bag-category]')?.value;
    let matches=0;
    for(const group of root.querySelectorAll('.inv-compartment')){
      let count=0;
      for(const row of group.querySelectorAll('[data-bag-key]')){
        row.hidden=Boolean(category&&group.dataset.invGroup!==category)||!terms.every(t=>row.dataset.bagKey.includes(t));
        if(!row.hidden)count++;
      }
      group.hidden=!count;matches+=count;
    }
    root.querySelector('[data-bag-result]').textContent=matches+' matching '+(matches===1?'stack':'stacks');
  }
  function snapshot(root){
    const editor=root.querySelector('.reward-editor');
    return {open:!!editor?.open,search:root.querySelector('[data-bag-filter]')?.value||'',
      category:root.querySelector('[data-bag-category]')?.value||'',issueCategory:root.querySelector('[data-inv-category]')?.value||'',find:root.querySelector('[data-inv-find]')?.value||'',item:root.querySelector('[data-inv-item]')?.value,
      grade:root.querySelector('[data-inv-grade]')?.value};
  }
  function resume(root,state){
    if(!state)return;
    const search=root.querySelector('[data-bag-filter]'),editor=root.querySelector('.reward-editor');
    if(search){search.value=state.search||'';const category=root.querySelector('[data-bag-category]');if(category)category.value=state.category||'';filterOwned(search)}
    if(!editor||!state.open)return;
    editor.open=true;
    root.querySelector('[data-inv-find]').value=state.find;const category=root.querySelector('[data-inv-category]');if(category)category.value=state.issueCategory||'';refresh(root,'search');
    const select=root.querySelector('[data-inv-item]');
    if(Array.from(select.options).some(o=>o.value===state.item)){
      select.value=state.item;refresh(root);
      const grade=root.querySelector('[data-inv-grade]');
      if(Array.from(grade.options).some(o=>o.value===state.grade))grade.value=state.grade;
      refresh(root,'grade');
    }
  }
  return {draw,refresh,change,sections,filterOwned,snapshot,resume};
}
  const characterInventory=makeRoleInventory(model.catalog);
  const supplyItems=model.catalog.filter(i=>i.system.stockGrade!=='Archeo-tech'&&['weapon','armor','gear'].includes(i.type)&&!i.system.tags?.startsWith('Ship module,'));
  function updateSupplyQuote(){const item=supplyItems[Number(byId('supply-item')?.value)],sel=byId('supply-grade');if(!item||!sel)return;const g=AstariMarket.quality(item,sel.value);sel.innerHTML=options(AstariMarket.allowed(item).map(q=>[q,q]),g);byId('supply-quote').textContent=AstariMarket.price(item,g)+' Cr · '+AstariMarket.detail(item,g)+' · '+item.system.requirement+' · '+item.system.description}
  function wallet(c){return '<section class="sheet-section"><h3>Wallet and purchases</h3><a href="#bank">Account activity and equipment upgrades</a><div class="input-grid"><label>Personal credits (Cr)<input id="personal-credits" type="number" min="0" max="9999999" value="'+(c.credits||0)+'"></label><label>Equipment<select id="supply-item">'+options(supplyItems.map((s,i)=>[i,s.name]),0)+'</select></label><label>Quality<select id="supply-grade">'+options(AstariMarket.grades.map(q=>[q,q]),'Regular')+'</select></label></div><p id="supply-quote" class="hint">'+(supplyItems.length?game.reprice(supplyItems[0].system.cost||0,'Regular')+' Cr · '+escape(supplyItems[0].system.description):'')+'</p><button class="button" type="button" id="purchase-supply">Buy one</button>'+'</section>'}
  function awards(c){const eligible=game.progression.attribute.filter(l=>l<=c.rank);return eligible.length?'<div class="input-grid">'+eligible.map(l=>'<label>Level '+l+' attribute (+5)<select data-award="'+l+'" '+(c.advancement?.[l]==='Recorded'?'disabled':'')+'>'+options([['','Choose attribute'],...(c.advancement?.[l]==='Recorded'?[['Recorded','Already recorded']]:[]),...Object.keys(c.scores).map(k=>[k,k])],c.advancement?.[l]||'')+'</select></label>').join('')+'</div>':''}
  function identity(c) {
    const isAI=c.role==='ai';
    return '<label>Mission role<select id="profile-duty">'+options([['field','Field team'],['overseer','Overseer']],overseer(c)?'overseer':'field')+'</select></label>'+
      input('Character form','embodiment',c.embodiment||(isAI?'AI':'Person'),'list="ag-profile-forms" maxlength="70"')+
      '<datalist id="ag-profile-forms">'+characterForms.map(f=>'<option value="'+f+'"></option>').join('')+'</datalist>'+
      (overseer(c)?(isAI?input('Available Operator body or shell','operatorBody',c.operatorBody,'id="body-name" maxlength="90" placeholder="Body name or call sign"'):'')+'<label>Deployment<select id="overseer-position"><option value="station">At ship or remote station</option><option value="field" '+(game.hasBody(c)?'':'disabled ')+(game.deployment(c)==='field'?'selected':'')+'>In the field</option></select></label><p class="hint">'+(isAI?'Name an available body to deploy. ':'')+'Coordinate surveillance, device access and guidance over the mission link.</p><button type="button" class="button" data-open-fleet data-fleet-station>Open Overseer station</button>':'');
  }
  byId('sheet-pdf').addEventListener('click',async()=>{
    const c=chosen();if(!c)return;
    const klass=classes.get(c.classId),limits=game.limits(c,klass);
    const role=(overseer(c)?'Overseer / ':'')+(c.role==='ai'?'AI':'Operator');
    const sections=[['Profile',[klass.name+' · '+c.path+' · Level '+c.rank,role+' · '+(overseer(c)?(game.deployment(c)==='field'?'Field deployment':'At station'):c.role==='ai'?(c.mode||'Companion'):'Field team'),c.operatorBody,c.embodiment].filter(Boolean)],
      ['Resources',Object.entries(c.resources).map(([k,v])=>(resourceLabels[k]||k)+'   '+v+(k==='armor'?'':' / '+limits[k]))],
      ['Attributes',Object.entries(c.scores).map(([k,v])=>k+'   '+v)],
      ['Skills',model.skills[c.role].map(k=>k.name+'   '+k.attribute+'   '+(tiers.find(t=>t[0]===c.skills[k.name])?.[1]||'Untrained')+'   TN '+game.target({attribute:AstariField.score(c,k.attribute),training:c.skills[k.name]}))],
      ['Weapons',c.weapons.map(w=>w.name+' · '+w.damageDice+' '+w.damageType+' · '+w.range+' · Pierce '+w.pierce)],
      ['Learned abilities and programs',(c.powers||[]).map(v=>v.name+' — '+v.system.description)],
      ['Inventory and funds',['Wallet '+c.credits+' Cr · Bank '+(c.bank?.balance||0)+' Cr',...(c.supplies||[]).map(v=>v.qty+' × '+v.name+' · '+v.quality)]],
      ['Mission notes',['abilities','gear','access','host','backup','origin','contact','notes'].filter(k=>c[k]).map(k=>k+' — '+c[k])]];
    try{await downloadGeminiSheet(displayName(c),role,sections,c.portrait)}catch(e){showStatus('Could not export the PDF: '+e.message)}
  });
  function identityFrame(c){
    if(!overseer(c))return '<div class="character-identity-mark" aria-hidden="true">'+(c.portrait?'<img src="'+escape(c.portrait)+'" alt="">':renderAppearance({...c,appearance:{family:c.role==="ai"?"ai":"body",form:c.role==="ai"?"core":"human",idle:"Off"}},{thumbnail:true,idPrefix:'identity-'+c.id}))+'</div>';
    const initials=displayName(c).trim().split(/\s+/).slice(0,2).map(v=>v[0]).join('');
    return '<div class="character-customization"><label class="portrait-input"><span class="hex-rim"><span>'+(c.portrait?'<img alt="" src="'+escape(c.portrait)+'">':renderAppearance(c,{thumbnail:true,idPrefix:'identity-'+c.id}))+'</span></span><span>'+(c.portrait?'Change portrait':'Add portrait')+'</span><input type="file" accept="image/png,image/jpeg,image/webp" data-profile-portrait aria-label="Upload character portrait"></label><details class="appearance-controls"><summary>Customize character</summary><label>Signature color<select data-character-accent>'+options(['cyan','violet','rose','amber','mint'].map(v=>[v,v[0].toUpperCase()+v.slice(1)]),c.appearance?.accent||'cyan')+'</select></label><label>Portrait frame<select data-character-frame>'+options([['hex','Hexagonal'],['round','Circular'],['square','Rounded square']],c.appearance?.frame||'hex')+'</select></label><button type="button" data-appearance-open>Open appearance studio</button><button type="button" data-remove-portrait '+(!c.portrait?'disabled':'')+'>Remove portrait</button><small>Portraits and styles save with this character.</small></details></div>';
  }
  byId('sheet-content').addEventListener('change',event=>{
    const field=event.target,c=chosen();if(!c)return;
    const prop=field.hasAttribute?.('data-character-accent')?'accent':field.hasAttribute?.('data-character-frame')?'frame':null;
    if(!prop)return;
    try{financeCommit(c,{appearance:{...c.appearance,[prop]:field.value}});renderSheet();showStatus('Character style saved.')}catch(e){showStatus(e.message,true)}
  });
  byId('sheet-content').addEventListener('click',event=>{
    if(!event.target.closest?.('[data-remove-portrait]'))return;
    const c=chosen();if(!c)return;
    try{++portraitRequest;financeCommit(c,{portrait:''});renderSheet();renderProfiles();showStatus('Portrait removed.')}catch(e){showStatus(e.message,true)}
  });
  let portraitRequest=0;
  byId('sheet-content').addEventListener('change',async event=>{
    if(!event.target.hasAttribute?.('data-profile-portrait'))return;
    const c=chosen(),file=event.target.files?.[0],request=++portraitRequest;
    event.target.value='';
    if(!c||!file)return;
    try{
      if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>16*1024*1024)throw Error('Choose a PNG, JPEG or WebP under 16 MB.');
      const portrait=await embeddedWeaponFile(file);
      if(request!==portraitRequest||chosen()!==c)return;
      financeCommit(c,{portrait});renderSheet();renderProfiles();showStatus('Portrait saved. Choose Include artwork in JSON to export it.');
    }catch(e){showStatus(e.message||'Could not save this portrait.',true)}
  });
  const classNotes={"vanguard":"Take the position the rest of the crew needs to survive. At a boarding ramp, decide whether to screen the medic, lead the crossing or keep the approach covered.","operative":"Choose the route and timing of an encounter. You give the crew options by spotting danger, reaching an objective quietly or drawing a guard away from a teammate.","ace":"Treat the vehicle as part of the team. Decide where it must be next, who needs a ride and how long you can hold that position.","engineer":"Turn a failing machine into a decision the crew can act on. At a powerless airlock, you might restore local controls, send a drone through or rig an alternate route.","field-medic":"Keep a casualty stable while the mission changes around you. Decide who needs immediate care, who can move and what the team needs for extraction.","envoy":"Learn who can change the outcome and what they need in return. In combat, an order or a negotiated pause can give a teammate room to act.","technomancer":"Use anomalous power through machinery. A live circuit, a failing generator or a prepared ward can become the point where you influence a scene.","void-adept":"Read and shape the forces ordinary sensors struggle to measure. Your path determines whether the team relies on you for movement, foresight or guidance through the mind.","operator":"Work through reachable devices. Before committing Bandwidth, identify the device, the access you have and the concrete result the field team needs.","sentinel":"Protect a partner’s ability to keep operating. Watch the critical link, decide when it needs intervention and preserve a route back after a failure.","tactician":"Build one operational picture from several imperfect reports. Tell a gunner, pilot or signal operator what changed and when to act on it.","empath":"Notice strain that a normal status feed misses. Help a partner regain their bearings or give two parties a way to understand each other.","void-ranger":"Take responsibility for the route beyond reliable charts. On approach, pick the last safe beacon. At the wreck, mark an exit the rest of the crew can follow.","fleet-steward":"Keep several crews moving as one operation. When two ships need the same berth, decide who enters first and who can provide cover or supplies.","wayfinder":"Test a route against live telemetry. When the plotted course stops matching the sky, give the pilot a new bearing and explain the uncertainty.","archivist":"Preserve evidence that will still make sense after the mission. Track the source, compare independent records and explain what you can actually establish.","rescue-marshal":"Organize evacuation around people, pressure and time. Mark a route, count who has passed and keep a safe compartment available for those still waiting.","signal-custodian":"Tell a reliable report from a convincing imitation. Compare the timing and provenance of feeds before the field crew acts on an order.","rescue-marshal-ai":"Organize evacuation around people, pressure and time. Mark a route, count who has passed and keep a safe compartment available for those still waiting.","psion":"Choose whose attention, perception or position matters most. Coordinate with your companion so a psychic opening comes when an ally can use it."}, pathNotes={"Gadgeteer":"Prepare an arsenal before a job and deploy field gadgets or a Mirage Unit when the crew needs a distraction, cover or a route out.","Bulwark":"Stand beside the ally most likely to draw fire. Your line is strongest when nobody has to cross open ground alone.","Breach Trooper":"Turn a narrow entrance into a route the rest of the team can use. Go first and make room for the second person through.","Heavy Gunner":"Cover a lane while allies move. Choose a firing position with a clear view of the approach they need.","Infiltrator":"Reach an objective without announcing the team. Learn the routines of a place and leave a way out.","Blade Ghost":"Work at arm’s length in the gaps between enemy positions. Isolate one threat before the fight spreads.","Recon Scout":"Move ahead, mark what you can verify and report back before the team commits.","Courier":"Deliver people, evidence or cargo through a closing window. Plan around what has to arrive intact.","Interceptor":"Read another craft’s intentions and take the position it needs next.","Rescue Pilot":"Bring the ship close enough for an extraction and keep it steady until the last passenger is aboard.","Dronewright":"Extend the crew’s reach through remote bodies. Send a machine where a person cannot safely work.","Saboteur":"Recognize the machine a hostile plan depends on and create an opening for the team by disabling it in play.","Systems Architect":"Keep power, controls and backups working as a whole. Decide what can go offline while the crew repairs the rest.","Drydock Rigger":"Handle damaged fittings, awkward loads and emergency repairs where a vessel meets the dock.","Habitat Tender":"Keep a shelter habitable under pressure. Look after air, heat and the routes residents use to evacuate.","Trauma Surgeon":"Keep a critically injured ally alive long enough to extract. Triage scarce time between casualties.","Biohacker":"Read biological signals and adapt field treatment to unfamiliar bodies or augmentations.","Hazard Medic":"Reach patients in contaminated or failing environments and bring them out with the rescue team.","Commander":"Give the team a shared priority and make sure the person best placed to act hears the order.","Diplomat":"Find the promise each side can actually keep, then turn it into an agreement.","Fixer":"Know who has a berth, a spare part or a favor to trade when official channels close.","Circuit Mage":"Use a machine as the focus of anomalous power. Work where the physical and digital problems meet.","Storm Smith":"Shape unstable energy into a brief advantage and leave allies a safe path around the discharge.","Wardcrafter":"Prepare a threshold against anomalous interference. Decide what needs protection before the event begins.","Gravitist":"Manipulate local weight and direction to reposition people and objects.","Star Oracle":"Read a pattern in uncertain events. Warn the crew early enough to change its course.","Mindwalker":"Reach another mind across sensory confusion and guide attention through anomalous effects.","Echo Reader":"Interpret the psychic impressions a scene leaves behind and distinguish a clear memory from a misleading echo.","Kinetic Savant":"Turn concentration into directed force, moving an obstacle or creating space for an ally.","Exploit Specialist":"Study a fictional system’s defenses and choose the program that opens the team’s objective.","Hijacker":"Take the controls of an accessible device during a mission and use its listed functions for the crew.","Network Cartographer":"Map connections and dead ends so another crew member knows where a command can reach.","Shield":"Interpose your processes when an allied core comes under pressure. Decide which link most needs protection.","Counterintelligence":"Compare a message with its source and expose false orders before the crew acts on them.","Recovery Core":"Preserve a usable backup and restore essential services after a system failure.","Watchtower":"Watch several feeds from one station and alert the crew when a contact breaks its pattern.","Channel Guard":"Keep an essential communications path available under interference and prioritize the traffic it carries.","Fire Controller":"Correlate allied sensors and call a shared firing solution against a selected target.","Navigator":"Convert uncertain bearings into a route the pilot can follow during an encounter.","Signals Coordinator":"Keep different teams on the same clock and relay the right observation to the right station.","Anchor":"Help a linked partner stay oriented when fear or an anomaly disrupts their judgment.","Liaison":"Translate human intent into a request a synthetic mind can act on, and explain its answer to the crew.","Mediator":"Give opposing parties a way to communicate and identify one step both sides can accept.","Beacon Warden":"Maintain a chain of reliable signals so a crew can find its way home through unreliable space.","Wreck Diver":"Read the hazards of a drifting hull, enter it and bring the team back with what it came for.","Convoy Marshal":"Keep scattered ships in formation and choose which escort answers a threat.","Dockmaster":"Turn a crowded berth into an orderly transfer. Match arriving ships with repairs, cargo space and crews.","Echo Cartographer":"Reconstruct a route from weak echoes when ordinary navigation marks disappear.","Route Weaver":"Link several viable bearings into a passage and feed the pilot a replacement when one leg closes.","Archive Custodian":"Preserve the origin and integrity of evidence so later crews can establish what actually happened.","Mirror Core":"Compare independent copies of a record and recover the part one version has lost.","Passage Lead":"Track evacuees and guide them between safe points. A missed headcount matters as much as a blocked door.","Seal Keeper":"Keep a refuge separated from a failing compartment and tell rescuers when it is safe to open a passage.","Witness Array":"Cross-check independent feeds and identify which observation can support a decision.","Relay Cantor":"Keep messages intelligible across unreliable relays and sequence competing transmissions."}, overseerNote="An Overseer is the crew member who sees the mission from its station. An Operator might watch the docking cameras while an AI coordinates suit telemetry. On your turn, tell one teammate what you can verify and use an available action to help. Choose the beginning or end of the round for your station turn. You have one Action and one Bonus Action. With an Operator body you can deploy into the field. Track that body’s position and use only feeds and devices you can still reach. Your class and its subclass or AI specialization continue to describe how you work.";
  let bodyEquipmentController=null,bodyEquipmentRoot=null;
  function refreshBodyEquipment(){const root=byId('sheet-content').querySelector('.body-equipment');if(root!==bodyEquipmentRoot){bodyEquipmentController?.dispose();bodyEquipmentController=null;bodyEquipmentRoot=root;if(root)bodyEquipmentController=mountBodyEquipment(root,{character:chosen,catalog:model.catalog,market:{...AstariMarket,damageFormula:AstariDamage.formula},context:commandContext,apply:applyBodyEquipment});}else bodyEquipmentController?.update();}
  function applyBodyEquipment({action,character:c,item,quality,site,name,weaponId}){
    if(chosen()?.id!==c.id)throw Error('The selected character changed.');
    if(item&&model.catalog.indexOf(item)<0)throw Error('Choose a catalogue item.');
    if(action==='shop'){byId('store-dept').value='';byId('store-grade').value='';byId('store-search').value=item.name;storeShelf='';storePage=0;location.hash='shop';setRoute();renderShop();return;}
    if(action==='install'){financeCommit(c,installChange(c,item,quality,site,model.catalog));return;}
    if(action==='uninstall'){financeCommit(c,uninstallChange(c,name,model.catalog));return;}
    if(action==='place'){financeCommit(c,placementChange(c,item,quality,site,model.catalog));return;}
    if(action==='unplace'){financeCommit(c,{loadout:{...c.loadout,placements:placedGear(c,model.catalog).filter(r=>!(r.name===name&&r.quality===quality))}});return;}
    if(action==='unarmor'){financeCommit(c,{wornRating:0,loadout:{...c.loadout,armor:null}});return;}
    if(action==='forget'){financeCommit(c,{powers:(c.powers||[]).filter(p=>!(p.type==='program'&&p.name===name))});return;}
    if(action==='learn'){if(item.type!=='program'||c.role!=='ai'||!itemAccess(c,item,site,model.catalog).allowed)throw Error('This program does not meet the selected AI requirements.');changeLearned(c,model.catalog.indexOf(item));return;}
    if(action==='unready'){const w=c.weapons.find(w=>w.id===weaponId);if(!w||!c.supplies.some(r=>r.name===w.name&&r.quality===w.quality))throw Error('Manage custom weapons through the Weapons controls.');financeCommit(c,{weapons:c.weapons.filter(w=>w.id!==weaponId)});return;}
    const row=c.supplies.find(r=>r.name===item?.name&&r.quality===quality&&r.qty>0);if(!row)throw Error('You do not own this item at the selected grade.');
    const access=itemAccess(c,item,site,model.catalog);if(!access.allowed)throw Error(access.reasons.join(' '));const stats=AstariMarket.stats(item,quality);
    if(action==='equip'&&item.type==='armor'&&c.role==='crew')financeCommit(c,{wornRating:stats.rating,loadout:{...c.loadout,armor:{name:row.name,quality}}});
    else if(action==='ready'&&item.type==='weapon'){
      if(!(c.role==='ai'?['Actuators']:['Left arm','Right arm']).includes(site))throw Error('Choose a weapon position.');
      const existing=c.weapons.find(w=>w.name===item.name&&w.quality===quality);
      if(!existing&&c.weapons.length>=2)throw Error('The two readied weapon positions are full.');
      financeCommit(c,{weapons:existing?c.weapons.map(w=>w===existing?{...w,site}:w):[...c.weapons,normalizeWeapon({...item.system,...stats,name:item.name,quality,site,damageDice:AstariDamage.formula(stats.base)},c.role)]});
    }
    else throw Error('This equipment action is unavailable.');
  }
  const commandTabs=new Map();
  const commandCatalog=new Map(model.catalog.map(item=>[item.name,item]));
  function commandContext(c){return {max:game.limits(c,classes.get(c.classId)),klass:classes.get(c.classId),effective:Object.fromEntries(Object.keys(c.scores).map(k=>[k,AstariField.score(c,k)])),skills:model.skills[c.role],catalog:commandCatalog,target:(attribute,training)=>game.target({attribute,training}),overseer:overseer(c),peers:saved,armor:Math.max(c.resources.armor||0,c.wornRating||0)};}
  function syncCommandSurface(c){
    const root=byId('sheet-content'),surface=root.querySelector('.command-dashboard');
    if(surface){const markup=commandDashboard(c,commandContext(c));if(root._commandMarkup===markup){refreshBodyEquipment();return;}const oldBody=surface.querySelector('.body-equipment');root._commandMarkup=markup;surface.outerHTML=markup;const newBody=root.querySelector('.body-equipment');if(oldBody&&newBody&&oldBody.dataset.character===newBody.dataset.character)newBody.replaceWith(oldBody);refreshBodyEquipment();}
  }
function renderSheet() {
    const container = byId('sheet-content');
    const c = chosen();byId('sheet-pdf').disabled=!c;
    if(container.dataset.profileId)commandTabs.set(container.dataset.profileId,container.dataset.activeCommandTab||'Overview');
    if (!c) {
      container.innerHTML = emptyStateHtml('characters');refreshBodyEquipment();
      return;
    }
    container.dataset.accent=c.appearance?.accent||'cyan';
    container.dataset.profileId=c.id;
    container.dataset.portraitFrame=c.appearance?.frame||'hex';
    const klass = classes.get(c.classId);
    const ai = c.role === 'ai';
    container.dataset.role = ai?'ai':'operator';
    container.dataset.sheetRole=overseer(c)?'overseer':container.dataset.role;
    const max = game.limits(c,klass);
    const roleClasses = model.classes.filter((entry) => entry.role === c.role && (!entry.legacy||entry.id===c.classId));
    const classOptions = options(roleClasses.map((entry) => [entry.id,entry.name+(entry.legacy?' (legacy Operator)':'')]),c.classId);
    const skillRows = model.skills[c.role].map(({name,attribute,use},i) => '<tr><td title="' + escape(use) + '">' +
      escape(name) + '<span class="skill-stat">' + escape(attribute) + '</span><small class="ag-skill-help">'+escape(use)+'</small>'+guideMarkup(skillGuide(model.skills[c.role][i],c.role),'When and how to roll')+'</td>' +
      '<td><select data-skill="' + i + '" aria-label="' + escape(name) + ' training">' +
      options(tiers.map(([value,label]) => [value,label + ' (+' + value + ')']),c.skills[name]) + '</select></td>' +
      '<td class="skill-tn" data-tn="' + i + '">' + game.target({attribute:AstariField.score(c,attribute), training:c.skills[name]}) +
      '</td><td><button type="button" class="button small" data-use-skill="' + i + '" aria-label="Set a ' +
      escape(name) + ' roll">Set roll</button></td></tr>').join('');
    container.innerHTML =
      '<div class="sheet-header"><img class="ag-hero-art" alt="">'+identityFrame(c)+'<div class="identity-copy"><p class="eyebrow">' + (overseer(c)?'OVERSEER · '+(ai?'AI core':'Operator')+' · '+(game.deployment(c)==='field'?'In the field':'At station'):(ai?'AI core':'Operator')) +
      '</p>'+(AstariField.active(c.activeStim)?'<p class="ag-field-status">'+escape(c.activeStim)+' · '+escape(AstariField.effectText(AstariField.byName.get(c.activeStim)))+'</p>':'')+'<h2 id="active-name" class="visually-hidden">' + escape(displayName(c)) + '</h2><label class="identity-name"><span class="visually-hidden">Character name</span><input id="profile-name" data-text="name" maxlength="90" value="'+escape(c.name)+'"></label><p>'+escape(klass.name)+' · '+escape(c.path)+' · Level '+c.rank+'</p></div><div class="sheet-head-actions">'+
      '<button type="button" class="button small" id="sheet-back">← Back to characters</button><button type="button" class="button small" id="edit-stats">Edit Stats</button><a class="button small" href="#ranks">Resource rules</a><a class="button small" href="#' +
      (klass.guide||klass.id) + '">View class rules</a></div></div><nav class="sheet-jumps" aria-label="Jump to character sheet section">'+
      (overseer(c)?['Actions','Skills','Resources','Inventory','Notes','Weapons']:ai?['Resources','Actions','Skills','Inventory','Notes','Weapons']:['Resources','Weapons','Inventory','Skills','Actions','Notes']).concat(['Configure','Advancement']).map(label=>'<button type="button" data-sheet-jump="'+label+'">'+(label==='Actions'&&ai?'Programs':label==='Weapons'&&ai?'Armaments':label)+'</button>').join('')+'</nav>'+sheetOverview(c,max,overseer(c))+'<div class="dossier-grid">' +
      '<section class="sheet-section"><h3>'+(overseer(c)?'Command attributes':ai?'Processing attributes':'Field attributes')+'</h3><div class="ag-score-strip">' +
      Object.entries(c.scores).map(([name,value]) => '<label>' + name + '<input data-score="' + name + '" type="number" min="0" max="100" value="' + value + '"></label>').join('') +
      '</div><details class="ag-definitions"><summary>Attribute guide</summary><dl>'+Object.keys(c.scores).map(name=>'<dt>'+escape(name)+'</dt><dd>'+escape(game.attributes[name])+'</dd>').join('')+'</dl><p class="hint">Assign level 1 values ' + Object.values(game.scores[c.role]).join(', ') + '. Level increases cap attributes at ' +
      game.progression.attributeCap + '.</p></details></section>' +
      '<section class="sheet-section" tabindex="-1" data-sheet-stop="Resources"><h3>'+(overseer(c)?'Station readiness':ai?'Core diagnostics':'Field readiness')+'</h3><div class="sheet-tracks">' +
      Object.entries(max).map(([key,value]) => track(c,key,value)).join('') +
      '</div>' + (ai ? '<p class="hint">Trace tracks exposure in the current hostile zone. Write additional zones under Links.</p>' : '') +
      ' </section></div><h3 tabindex="-1" data-sheet-stop="Configure">Configure character</h3><div class="input-grid">' +

      '<label>Level<select id="profile-rank">' + options(Array.from({length:game.progression.maxLevel},(_,i) => [i+1,i+1]),c.rank) + '</select></label>' +
      identity(c)+'<label>Class<select id="profile-class">' + classOptions + '</select></label><label>' +
      (ai ? 'Specialization' : 'Subclass') + '<select id="profile-path">' +
      options(klass.paths.map((p) => [p,p]),c.path) + '</select></label>' +
      (ai ? '' : input('Background','origin',c.origin,'maxlength="180"') + input('Contact','contact',c.contact,'maxlength="180"')) +
      '</div><div class="class-brief"><p><b>'+escape(klass.name)+'</b> · '+escape(classNotes[c.classId])+'</p><p><b>'+escape(c.path)+'</b> · '+escape(pathNotes[c.path])+'</p>'+(overseer(c)?'<details><summary>Overseer duty</summary><p>'+escape(overseerNote)+'</p></details>':'')+'</div>'+characterInventory.draw(c.role,overseer(c),c.supplies||[],true,[...c.weapons,...(ai?c.powers||[]:[])].map(v=>v.name),c)+(klass.trait?'<p class="hint"><strong>'+escape((ai?'Protocol':'Signature')+' · '+klass.trait.name)+'.</strong> '+escape(klass.trait.text)+'</p>':'')+'<section class="sheet-section" tabindex="-1" data-sheet-stop="Advancement"><div class="level-heading"><h3>'+(ai?'Core architecture':'Advancement')+'</h3>' +
      '<span class="level-damage" id="level-damage"></span></div><p class="hint" id="level-benefits"></p>' +
      awards(c)+'<p class="level-perk" id="level-perk" hidden></p><details class="subclass-card sheet-path">' +
      '<summary>Unlocked path features</summary><div class="subclass-body" id="path-features"></div></details></section>' +
      '<section class="sheet-section" tabindex="-1" data-sheet-stop="Skills"><h3>'+(ai?'AI Skills':'Skills')+' <a class="text-link" href="#' + (ai ? 'ai-build' : 'crew-skills') + '">Rules →</a></h3>' +
      '<p id="trained-count" class="hint">' + skillCount(c) + '</p><div class="table-scroll skills-table" tabindex="0" role="region" aria-label="Skills and targets">' +
      '<table><thead><tr><th scope="col">Skill</th><th scope="col">Training</th><th scope="col">TN</th><th scope="col">Dice</th></tr></thead><tbody>' +
      skillRows + '</tbody></table></div></section>' + guideMarkup(roleGuides[overseer(c)?'overseer':c.role], 'Your role: '+(overseer(c)?'Overseer':ai?'AI core':'Operator')) + actionCards(c) +
      (ai?'<section class="sheet-section"><h3>Links and backup</h3><div class="input-grid"><label>Link mode<select id="profile-mode">'+
        options(AstariCampaign.modes.map(m=>[m,m]),c.mode)+'</select></label>'+
        input('Host or relay','host',c.host,'maxlength="180" list="offline-hosts"')+'<datalist id="offline-hosts">'+saved.filter(h=>h.role==='crew').map(h=>'<option value="'+escape(h.id)+'" label="'+escape(displayName(h))+'"></option>').join('')+'</datalist>'+input('Backup location','backup',c.backup,'maxlength="180"')+
        textarea('Zone and access notes','access',c.access)+'</div></section>':'')+
      '<section class="sheet-section" tabindex="-1" data-sheet-stop="Weapons" aria-label="Weapons"><div class="weapon-section-head"><h3>Weapons</h3>'+
      '<button type="button" class="button small" id="new-weapon">Create weapon</button></div><div class="weapon-list" id="weapon-list"></div></section>'+
      '<section class="sheet-section" tabindex="-1" data-sheet-stop="Notes"><h3>' + 'Character notes' +
      '</h3><div class="input-grid">' + textarea(ai ? 'Program notes' : 'Ability notes','abilities',c.abilities) +
      textarea(ai?'Hardware and credits':'Gear, ammo and credits','gear',c.gear) + textarea('Notes','notes',c.notes) +
      '</div></section><div class="sheet-actions-bottom"><a class="text-link" href="#ranks">Levels and recovery →</a>' +
      '<button type="button" class="button small danger" id="remove-profile">Delete profile</button></div>';
    const art=container.querySelector('.ag-hero-art'),cover=document.querySelector('#welcome .hero img');
    if(art&&cover)art.src=cover.src;
    const attributes=container.querySelector('.ag-score-strip')?.closest('section');if(attributes){attributes.dataset.sheetStop='Attributes';attributes.tabIndex=-1;}
    container._commandMarkup=commandDashboard(c,commandContext(c));
    container.querySelector('.sheet-cockpit').insertAdjacentHTML('beforebegin',container._commandMarkup);
    let activeCommandTab=commandTabs.get(c.id);if(!activeCommandTab)try{activeCommandTab=sessionStorage.getItem('astari-command-tab-'+c.id)}catch{}
    organizeSheet(container,activeCommandTab||'Overview');
    syncRankOptions(c);
    syncLevel(c);
    renderWeapons(c);refreshBodyEquipment();
  }

  function syncRankOptions(character) {
    const used=game.rankCounts(character.skills);
    for(const menu of byId('sheet-content').querySelectorAll('select[data-skill]')){
      for(const option of menu.options){
        const slot=game.slotsFor(character.role==="crew"?character.rank:1).find(s=>s.rank===Number(option.value));
        option.disabled=Boolean(slot && !option.selected && used[slot.rank]>=slot.max);
      }
    }
  }
  function syncNumbers(c) {
    syncRankOptions(c);
    const max = game.limits(c,classes.get(c.classId));
    for (const [key,value] of Object.entries(max)) {
      const box = byId('track-' + key);
      c.resources[key] = game.clamp(c.resources[key],0,value);
      if (box) { box.max = value; if (document.activeElement !== box) box.value = c.resources[key]; }
      const maxNode = byId('max-' + key);
      if (maxNode) maxNode.textContent = '/ ' + value;
    }
    for (const node of byId('sheet-content').querySelectorAll('[data-tn]')) {
      const skill = model.skills[c.role][Number(node.dataset.tn)];
      node.textContent = game.target({attribute:AstariField.score(c,skill.attribute), training:c.skills[skill.name]});
    }
    byId('trained-count').textContent = skillCount(c);
  }

  const resourceTracks = character => character.role==='ai' ?
    [['health','integrity'],['reserve','bandwidth']] : [['health','vitality'],['reserve','focus']];
  function adjustResources(character,before,values={}) {
    const after = game.limits(character,classes.get(character.classId));
    for (const [key,resource] of resourceTracks(character)) {
      character.resources[resource] = game.resourceAfterEdit(character.resources[resource],before[resource],after[resource],values[key+'Value'],key==='health');
    }
  }

  byId('sheet-content').addEventListener('input',(event) => {
    const c = chosen();
    const el = event.target;
    if (!c) return;
    if(el.hasAttribute?.('data-bag-filter')){characterInventory.filterOwned(el);return;}
    if(el.hasAttribute?.('data-inv-find')){characterInventory.refresh(byId('sheet-content'),'search');return;}
    if (el.dataset.text) {
      const key = el.dataset.text;
      c[key] = el.value;
      if (key === 'name') {
        byId('active-name').textContent = displayName(c);
        profileList();
      }
    } else if (el.dataset.score != null) {
      if (el.value === '') return;
      const before = game.limits(c,classes.get(c.classId));
      c.scores[el.dataset.score] = game.clamp(game.integer(el.value),0,100);
      adjustResources(c,before);
      syncNumbers(c);
    } else if (el.dataset.resource) {
      if (el.value === '') return;
      const key = el.dataset.resource;
      c.resources[key] = game.clamp(game.integer(el.value),0,Number(el.max));
    } else return;
    save();
  });
  byId('sheet-content').addEventListener('change',(event) => {
    const c = chosen();
    const el = event.target;
    if (!c) return;
    if(el.dataset.augmentationSite){c.augmentationSites={...c.augmentationSites,[el.dataset.augmentationSite]:el.value};save();return;}
    if (el.id === 'profile-duty') {c.duty=el.value==='overseer'?'overseer':'field';renderProfiles();}
    else if(el.id==='body-name'){c.operatorBody=el.value.trim();c.deployment=game.deployment(c);renderProfiles()}
    else if(el.id==='overseer-position'){c.deployment=game.deployment({...c,deployment:el.value});renderProfiles()}
    else if(el.dataset.award){const before=game.limits(c,classes.get(c.classId));try{Object.assign(c,game.advance(c,c.rank,{...c.advancement,[el.dataset.award]:el.value}));adjustResources(c,before);renderProfiles()}catch(err){renderProfiles();showStatus(err.message,true);return}}
    else if(el.hasAttribute?.('data-bag-category')){characterInventory.filterOwned(el);return}
    else if(el.hasAttribute?.('data-inv-category')){characterInventory.refresh(byId('sheet-content'),'category');return}
    else if(el.hasAttribute?.('data-inv-grade')){characterInventory.refresh(byId('sheet-content'),'grade');return}
    else if(el.hasAttribute?.('data-inv-item')){characterInventory.refresh(byId('sheet-content'));return}
    else if(el.id==='personal-credits'){c.credits=game.clamp(game.integer(el.value,c.credits||0),0,9999999);el.value=c.credits}
    else if(el.id==='supply-item'||el.id==='supply-grade'){updateSupplyQuote();return}
    else if (el.id === 'profile-class') {
      const before = game.limits(c,classes.get(c.classId));
      const klass = chooseClass(c.role,el.value);
      c.classId = klass.id;
      c.path = klass.paths[0];
      adjustResources(c,before);
      renderSheet();
      byId('profile-class').focus();
      syncNumbers(c);
      profileList();
    } else if (el.id === 'profile-rank') {
      const before = game.limits(c,classes.get(c.classId));
      try{Object.assign(c,game.advance(c,Number(el.value)))}catch(err){el.value=c.rank;showStatus(err.message,true);return}
      adjustResources(c,before);
      syncNumbers(c);
      profileList();
      renderProfiles();byId('profile-rank')?.focus();
    } else if (el.id === 'profile-path') {
      c.path = el.value;
      renderSheet();syncLevel(c);
    }
    else if (el.id === 'profile-mode') c.mode = el.value;
    else if (el.dataset.score) el.value = c.scores[el.dataset.score];
    else if (el.dataset.resource) el.value = c.resources[el.dataset.resource];
    else if (el.dataset.skill != null) {
      const name=model.skills[c.role][Number(el.dataset.skill)].name;
      const next={...c.skills,[name]:Number(el.value)}, full=game.rankConflict(c.skills,next,c.role==="crew"?c.rank:1);
      if(full){el.value=c.skills[name];showStatus('All '+full.max+' '+full.name+' slots are filled. Change another skill first.',true);return}
      c.skills=next;showStatus('');
      syncNumbers(c);
    } else return;
    save();
  });
  byId('sheet-content').addEventListener('click',(event) => {
    const c = chosen();
    const button = event.target.closest('button');
    if (!button || !c) return;
    if(button.dataset.archiveName){location.hash='compendium';setRoute();archiveEngine.open(button.dataset.archiveName,button.dataset.archiveCategory);return;}
    if(button.dataset.bodyItemOpen!=null){
      const row=c.supplies[Number(button.dataset.bodyItemOpen)],item=row&&commandCatalog.get(row.name);if(!item)return;
      byId('sheet-content')._activateCommandTab('Overview');refreshBodyEquipment();bodyEquipmentController?.openItem(item,row.quality);return;
    }
    if(button.hasAttribute('data-body-focus')||button.hasAttribute('data-body-manage')){byId('sheet-content')._activateCommandTab('Overview');const body=byId('sheet-content').querySelector('.body-equipment');body?.scrollIntoView({block:'start'});body?.querySelector('[data-select-area][aria-pressed=true]')?.focus({preventScroll:true});return;}
    if(button.hasAttribute('data-appearance-open')){if(!overseer(c))return;
      openAppearanceEditor({character:c,returnFocus:button,onApply:(appearance,appearancePresets)=>{financeCommit(c,{appearance,appearancePresets});renderProfiles();showStatus('Character appearance saved.');}});return;
    }
    if(button.dataset.commandTab){byId('sheet-content')._activateCommandTab(button.dataset.commandTab);commandTabs.set(c.id,button.dataset.commandTab);if(button.dataset.commandTab==='Loadout')renderSheet();return;}
    if(button.hasAttribute('data-command-unequip')){
      try{financeCommit(c,{wornRating:0,loadout:{...c.loadout,armor:null}});renderSheet();showStatus('Armor unequipped. The item remains in inventory.');}catch(error){showStatus(error.message,true)}return;
    }
    if(button.dataset.commandUnready){
      try{const weapon=c.weapons.find(w=>w.id===button.dataset.commandUnready);if(!weapon||!c.supplies.some(row=>row.name===weapon.name&&row.quality===weapon.quality))throw Error('This custom weapon is stored on the sheet. Use Edit to manage its record.');financeCommit(c,{weapons:c.weapons.filter(w=>w.id!==button.dataset.commandUnready)});renderSheet();showStatus('Weapon unreadied. Inventory items are unchanged.');}catch(error){showStatus(error.message,true)}return;
    }
    if(button.dataset.commandEquip!=null){
      try{
        const row=c.supplies[Number(button.dataset.commandEquip)],item=row&&commandCatalog.get(row.name);if(!item)throw Error('This item is no longer in your inventory.');
        const stats=AstariMarket.stats(item,row.quality);
        if(item.type==='armor'){
          if(c.role!=='crew')throw Error('Equip body armor on an Operator sheet.');
          financeCommit(c,{wornRating:stats.rating,loadout:{...c.loadout,armor:{name:row.name,quality:row.quality}}});
        }else if(item.type==='weapon'){
          if(c.weapons.some(w=>w.name===row.name&&w.quality===row.quality))throw Error('This weapon is already readied.');
          const weapon=normalizeWeapon({...item.system,...stats,name:item.name,quality:row.quality,damageDice:AstariDamage.formula(stats.base)},c.role);
          financeCommit(c,{weapons:[...c.weapons,weapon]});
        }else return;
        save();renderSheet();showStatus(item.type==='armor'?'Armor equipped; effective protection updated.':'Weapon readied in Weapons.');
      }catch(error){showStatus(error.message,true)}return;
    }
    if(['apply-damage','buffer-tick','buffer-clear'].includes(button.dataset.ag)){
      try{
        let change;
        if(button.dataset.ag==='apply-damage'){
          const input=byId('sheet-content').querySelector('[data-incoming-damage]');
          if(!input.reportValidity()||!input.value)return;
          change=absorbDamage(c,Number(input.value));
        }else if(button.dataset.ag==='buffer-clear')change={temporaryHP:normalizeBuffer(null)};
        else{
          if(inRoster(c))throw Error('Use Next turn in the mission console; it applies decay once when your turn ends.');
          change=advanceOwnEffects(c);
        }
        financeCommit(c,change);renderProfiles();showStatus('Health and temporary protection updated.');
      }catch(err){showStatus(err.message,true)}
      return;
    }
    if(button.dataset.ag==='field-end'||button.dataset.ag==='field-use'||button.dataset.ag==='field-tick'){
      try {
        let change={activeStim:'',activeStimRounds:0};
        if(button.dataset.ag==='field-tick'){
          if(inRoster(c))throw Error('Use Next turn in the mission console; it advances your effects once when your turn ends.');
          change=advanceOwnEffects(c);
        }
        if(button.dataset.ag==='field-use'){
          const supplies=characterInventory.change(c.supplies||[],'field-use',byId('sheet-content'),button);
          const name=c.supplies[Number(button.dataset.id)].name;
          const effect=AstariField.apply(name,c.role,c.activeStim,c.resources[c.role==='ai'?'integrity':'vitality'],c.resources.focus||0,game.limits(c,classes.get(c.classId)),c.temporaryHP);
          change=effect.activeStim||effect.temporaryHP ? {supplies,...effect} : {supplies,resources:{...c.resources,...effect}};
        }
        financeCommit(c,change);renderProfiles();showStatus(button.dataset.ag==='field-use'?'Used one supply.':change.activeStim?'Stim duration updated.':'Stim effect ended.');
      } catch(err){showStatus(err.message,true)}
      return;
    }
    if(['inventory-add','inventory-remove'].includes(button.dataset.ag)){
      try{const supplies=characterInventory.change(c.supplies||[],button.dataset.ag,byId('sheet-content'),button);
        const state=characterInventory.snapshot(byId('sheet-content'));financeCommit(c,{supplies});renderProfiles();characterInventory.resume(byId('sheet-content'),state);showStatus(button.dataset.ag==='inventory-add'?'Gear added to inventory.':'Removed one item.')}
      catch(err){showStatus(err.message,true)}return
    }
    if(button.dataset.sheetJump){
      const tab=byId('sheet-content')._commandStopToTab?.[button.dataset.sheetJump];if(tab)byId('sheet-content')._activateCommandTab?.(tab);
      const stop=byId('sheet-content').querySelector('[data-sheet-stop="'+button.dataset.sheetJump+'"]');
      const editor=stop?.closest('.cmd-editor');if(editor)editor.open=true;
      if(stop){stop.focus({preventScroll:true});stop.scrollIntoView({block:'start'});}return;
    }
    if(button.id==='purchase-supply'){try{const it=supplyItems[Number(byId('supply-item')?.value)],q=byId('supply-grade').value,change=game.purchase(c,it,q);financeCommit(c,{...AstariFinance.post(c,bankDay,'cash',AstariMarket.price(it,q),it.name),supplies:change.supplies});renderProfiles();showStatus('Purchase recorded.')}catch(err){showStatus(err.message,true)}return}
    if(button.dataset.learnPower!=null){changeLearned(c,Number(button.dataset.learnPower));return}
    if(button.dataset.forgetPower!=null){
      const index=Number(button.dataset.forgetPower),power=c.powers?.[index];
      if(power&&confirm('Remove '+power.name+' from this character?')){c.powers.splice(index,1);save();renderSheet();showStatus(power.name+' removed.')}
      return;
    }
    if(button.dataset.knownPower!=null){const p=c.powers?.[Number(button.dataset.knownPower)];if(p&&p.system.level<=c.rank)useKnownAction(c,p);return}
    if(button.id==='sheet-back'){showRoster(true);return}
    if (button.dataset.bridge) return bridgeClick(event);
    if (button.dataset.adjust) {
      const key = button.dataset.adjust;
      const max = game.limits(c,classes.get(c.classId));
      if(key===(c.role==='ai'?'integrity':'vitality')&&Number(button.dataset.amount)<0){Object.assign(c,absorbDamage(c,-Number(button.dataset.amount)));renderSheet();}else c.resources[key] = game.clamp(c.resources[key] + Number(button.dataset.amount),0,max[key]);
      byId('track-' + key).value = c.resources[key];
      save();
    } else if (button.dataset.useSkill != null) {
      setSkillRoll(c,model.skills[c.role][Number(button.dataset.useSkill)]);
    } else if (button.id === 'edit-stats') {
      openStats(c);
    } else if (button.dataset.roleAction || button.dataset.catalogAction != null) {
      const action = availableActions(c).find(entry=>entry.id===button.dataset.roleAction) ?? model.catalog[Number(button.dataset.catalogAction)];
      if (action) useKnownAction(c,action);
    } else if (button.id === 'new-weapon') {
      openWeapon(c);
    } else if (button.dataset.editWeapon || button.dataset.rollWeapon) {
      const weapon = c.weapons.find(entry=>entry.id===(button.dataset.editWeapon || button.dataset.rollWeapon));
      if (weapon && button.dataset.editWeapon) openWeapon(c,weapon);
      if (weapon && button.dataset.rollWeapon) setWeaponRoll(c,weapon);
    } else if (button.id === 'remove-profile' && confirm('Delete ' + displayName(c) + ' from this browser?')) {
      saved = saved.filter((entry) => entry.id !== c.id);
      selectedId = '';
      renderProfiles();
      save();
      showStatus('Profile deleted.');
    }
  });
  const statDialog = byId('stat-dialog');
  const statForm = byId('stat-form');
  let statsCharacter;

  function openStats(character) {
    statsCharacter = character;
    const klass = classes.get(character.classId);
    const defaults = game.limits({...character,resourceOverrides:null},klass);
    const number = (name,label,value,min,max,placeholder='') => '<label>'+escape(label)+'<input name="'+name+
      '" type="number" min="'+min+'" max="'+max+'" step="1" value="'+(value??'')+'" placeholder="'+placeholder+'"></label>';
    const resources = resourceTracks(character).map(([key,resource])=>
      number(key+'Max','Max '+resourceLabels[resource],character.resourceOverrides[key]==null?'':game.limits(character,klass)[resource],key==='health'?1:0,
        game.resourceMaximum,defaults[resource]+' class')+
      number(key+'Value','Current '+resourceLabels[resource],'',0,game.resourceMaximum,character.resources[resource])).join('');
    const other = (character.role==='ai'?['trace']:['armor','confidence','wounds']).map(key=>
      number(key,resourceLabels[key],character.resources[key],0,key==='confidence'?game.resourceMaximum:defaults[key])).join('');
    const scores = Object.entries(character.scores).map(([name,value])=>number('score'+name,name,value,0,100)).join('');
    const worn=character.role==='crew'?number('wornRating','Equipped Armor rating',character.wornRating??0,0,20):'';
    byId('stat-fields').innerHTML = '<div id="stat-sources" class="stat-sources" aria-live="polite"></div><h3>Resources</h3><div class="input-grid">'+resources+other+(character.role==='crew'?number('confidenceMax','Maximum Confidence',character.resourceOverrides.confidence,1,game.resourceMaximum,3):'')+worn+
      '</div><h3>Attributes</h3><div class="input-grid">'+scores+'</div>';
    statDialog.showModal();
    previewSources();
  }

  function previewSources() {
    const c=statsCharacter;if(!c)return;
    const get=k=>statForm.elements?.namedItem(k)?.value;
    const scores=Object.fromEntries(Object.entries(c.scores).map(([k,v])=>[k,game.clamp(game.integer(get('score'+k),v),0,100)]));
    const limits=game.limits({...c,scores,resourceOverrides:null},classes.get(c.classId));
    const lines=resourceTracks(c).map(([key,res])=>{
      const value=get(key+'Max')??c.resourceOverrides[key];
      return resourceLabels[res]+' · Class maximum '+limits[res]+(value!=null&&value!==''?' → Custom maximum '+value:' · Using class maximum');
    });
    if(c.role==='crew'){
      const base=game.integer(get('armor'),c.resources.armor),worn=game.integer(get('wornRating'),c.wornRating??0);
      lines.push('Armor · Base '+base+' · Equipped '+worn+' → Effective '+Math.max(base,worn));
    }
    byId('stat-sources').textContent=lines.join('\n');
  }
  statForm.addEventListener('input',previewSources);
  byId('stat-cancel').addEventListener('click',()=>statDialog.close());
  statDialog.addEventListener('close',()=>{
    if (statDialog.open) return;
    statsCharacter = null;
    byId('edit-stats')?.focus();
  });
  statForm.addEventListener('submit',event=>{
    event.preventDefault();
    const character = statsCharacter;
    if (!character || !statDialog.open) return;
    const values = Object.fromEntries(new FormData(statForm));
    const before = game.limits(character,classes.get(character.classId));
    for (const [name,value] of Object.entries(character.scores)) {
      character.scores[name] = game.clamp(game.integer(values['score'+name],value),0,100);
    }
    character.resourceOverrides = game.anchor(character,classes.get(character.classId),{health:values.healthMax,reserve:values.reserveMax,confidence:values.confidenceMax});
    for (const key of ['armor','confidence','wounds','trace']) {
      if (key in before) character.resources[key] = game.clamp(game.integer(values[key],character.resources[key]),0,game.limits(character,classes.get(character.classId))[key]);
    }
    if (character.role==='crew'&&values.wornRating!=null) character.wornRating=game.clamp(game.integer(values.wornRating),0,20);
    adjustResources(character,before,values);
    save();
    renderSheet();
    statDialog.close();
    showStatus('Stats saved.');
  });

  const weaponDialog = byId('weapon-dialog');
  const weaponForm = byId('weapon-form');
  const weaponField = name => weaponForm.elements.namedItem(name);
  const weaponPreview = byId('weapon-preview');
  const weaponStatus = byId('weapon-art-status');
  const weaponSave = byId('weapon-save');
  const imageInput = byId('weapon-image-file');
  let weaponDraft;
  let pictureRequest = 0;

  function previewWeapon() {
    const art = weaponDraft.img;
    if (art && weaponPreview.getAttribute('src')!==art) weaponPreview.src = art;
    if (!art) weaponPreview.removeAttribute('src');
    const broken = art && weaponPreview.complete && !weaponPreview.naturalWidth;
    weaponPreview.hidden = !art || Boolean(broken);
    weaponStatus.textContent = art.startsWith('data:') ? 'Image file embedded in this profile.' : '';
    if (broken) weaponStatus.textContent = 'Preview unavailable. Check that the URL opens the image directly.';
  }

  function openWeapon(character,existing) {
    const weapon = existing ?? normalizeWeapon({},character.role);
    pictureRequest++;
    weaponDraft = {character,id:weapon.id,img:weapon.img};
    byId('weapon-title').textContent = existing ? 'Edit weapon' : 'Create weapon';
    byId('weapon-delete').hidden = !existing;
    weaponSave.disabled = false;
    weaponField('skill').innerHTML = options(model.skills[character.role].map(skill=>[skill.name,skill.name]),weapon.skill);
    weaponField('quality').innerHTML=options(AstariMarket.allowed(byStock.get(weapon.name)).map(q=>[q,q]),AstariMarket.quality(byStock.get(weapon.name),weapon.quality));weapon.quality=AstariMarket.quality(byStock.get(weapon.name),weapon.quality);
    for (const key of ['name','range','base','damageDice','damageType','pierce','quality','cost']) weaponField(key).value = !existing&&key==='name' ? '' : weapon[key];
    const stock=model.catalog.find(item=>item.type==='weapon'&&item.name===weapon.name)?.system;
    for(const key of ['description','tags','requirement']) weaponField(key).value=weapon[key]??stock?.[key]??'';
    weaponField('name').setCustomValidity('');
    weaponField('imageURL').value = weapon.img.startsWith('data:') ? '' : weapon.img;
    weaponField('imageURL').setCustomValidity('');
    previewWeapon();
    weaponDialog.showModal();
    weaponField('name').focus();
  }

  function syncWeaponLink() {
    const field = weaponField('imageURL');
    const raw = field.value.trim();
    const url = hostedArtwork(raw)||(/^(?:[\w% .-]+\/)+[\w% ().-]+\.(?:webp|png|jpe?g|gif|svg)$/i.test(raw)&&!raw.split('/').includes('..')?raw:'');
    field.setCustomValidity(raw && !url ? 'Enter a direct image URL or a Foundry asset path.' : '');
    if (!field.reportValidity()) return false;
    if (url || !weaponDraft.img.startsWith('data:')) weaponDraft.img = url;
    previewWeapon();
    return true;
  }

  function setWeaponRoll(character,weapon) {
    const skill = model.skills[character.role].find(entry=>entry.name===weapon.skill);
    setSkillRoll(character,skill);
    declared.slot=character.role==='ai'?'Operation':'Action';
    byId('weapon-select').value = '';
    field('damageEnabled').checked = true;
    field('neural').checked = Boolean(weapon.neural);
    loadDamage(weapon);
    field('pierce').value = weapon.pierce;
    rollLabel = displayName(character)+' · '+weapon.name;
    byId('dice-context').textContent = rollLabel;
    updateDice();
  }

  async function embeddedWeaponFile(file) {
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const surface = document.createElement('canvas');
      for (const size of [480,320,240]) {
        const scale = Math.min(1,size/Math.max(image.naturalWidth,image.naturalHeight));
        surface.width = Math.max(1,Math.round(image.naturalWidth*scale));
        surface.height = Math.max(1,Math.round(image.naturalHeight*scale));
        surface.getContext('2d').drawImage(image,0,0,surface.width,surface.height);
        const data = surface.toDataURL('image/webp',.8);
        if (data.length<=maxArtworkLength) return data;
      }
      throw new Error('This image could not be saved at thumbnail size.');
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  byId('sheet-content').addEventListener('error',event=>{
    if (event.target.matches('[data-weapon-image]')) event.target.hidden = true;
  },true);
  weaponPreview.addEventListener('error',()=>{
    if (!weaponDraft?.img) return;
    weaponPreview.hidden = true;
    weaponStatus.textContent = 'Preview unavailable. Check that the URL opens the image directly.';
  });
  weaponForm.addEventListener('input',event=>{
    if (event.target.name==='imageURL') {
      pictureRequest++;
      weaponSave.disabled = false;
      event.target.setCustomValidity('');
    }
    if (event.target.name==='name') event.target.setCustomValidity('');
  });
  weaponField('imageURL').addEventListener('change',syncWeaponLink);
  byId('weapon-pick-file').addEventListener('click',()=>imageInput.click());
  imageInput.addEventListener('change',async ()=>{
    const file = imageInput.files[0];
    imageInput.value = '';
    if (!file || !weaponDraft) return;
    const request = ++pictureRequest;
    weaponSave.disabled = true;
    weaponStatus.textContent = 'Preparing image preview…';
    try {
      const img = await embeddedWeaponFile(file);
      if (request!==pictureRequest) return;
      weaponDraft.img = img;
      weaponField('imageURL').value = '';
      weaponField('imageURL').setCustomValidity('');
      previewWeapon();
    } catch {
      if (request===pictureRequest) weaponStatus.textContent = 'Unable to open that image. Try a PNG, JPEG, or WebP file.';
    } finally {
      if (request===pictureRequest) weaponSave.disabled = false;
    }
  });
  byId('weapon-clear-art').addEventListener('click',()=>{
    pictureRequest++;
    weaponSave.disabled = false;
    weaponDraft.img = '';
    weaponField('imageURL').value = '';
    weaponField('imageURL').setCustomValidity('');
    previewWeapon();
  });
  byId('weapon-cancel').addEventListener('click',()=>weaponDialog.close());
  weaponDialog.addEventListener('close',()=>{
    if (weaponDialog.open) return;
    pictureRequest++;
    const id = weaponDraft?.id;
    weaponDraft = null;
    (byId('weapon-list')?.querySelector('[data-edit-weapon="'+id+'"]') ?? byId('new-weapon'))?.focus();
  });
  weaponForm.addEventListener('submit',event=>{
    event.preventDefault();
    if (!weaponDialog.open || !weaponDraft || weaponSave.disabled || !syncWeaponLink()) return;
    const {character,id,img} = weaponDraft;
    const fields = Object.fromEntries(new FormData(weaponForm));
    if (!fields.name.trim()) {
      weaponField('name').setCustomValidity('Enter a weapon name.');
      weaponField('name').reportValidity();
      return;
    }
    const weapon = normalizeWeapon({...character.weapons.find(w=>w.id===id),...fields,id,img},character.role);
    const existing = character.weapons.findIndex(entry=>entry.id===id);
    if (existing>=0) character.weapons[existing] = weapon;
    else character.weapons.push(weapon);
    save();
    renderWeapons(character);
    weaponDialog.close();
    showStatus('Saved '+weapon.name+'.');
  });
  byId('weapon-delete').addEventListener('click',()=>{
    const {character,id} = weaponDraft;
    const weapon = character.weapons.find(entry=>entry.id===id);
    if (!weapon || !confirm('Remove '+weapon.name+' from this character?')) return;
    character.weapons = character.weapons.filter(entry=>entry.id!==id);
    save();
    renderWeapons(character);
    weaponDialog.close();
    showStatus('Removed '+weapon.name+'.');
  });

  byId('profiles').addEventListener('click',(event) => {
    const item = event.target.closest('[data-profile]');
    if (!item) return;
    showRoster(false);selectedId = item.dataset.profile;
    save();
    renderProfiles();
    showStatus('');
  });
  for(const [id,role,isOverseer] of [['new-crew','crew',false],['new-ai','ai',false],['new-overseer','crew',true]]){
    byId(id).addEventListener('click',()=>openCharacterCreator({role,overseer:isOverseer,model,game,normalize,normalizeWeapon,market:AstariMarket,damageFormula:AstariDamage.formula,illustration:stockIllustration,returnFocus:byId(id),onCreate:character=>{
      saved.push(character);selectedId=character.id;showRoster(false);save();renderProfiles();showStatus('Created '+displayName(character)+'.');
    }}));
  }
  for (const [id,role,preset] of [['load-lio','crew','lio'],['load-mica','ai','mica']]) {
    byId(id).addEventListener('click',() => add(role,preset));
  }

  byId('export-button').addEventListener('click',() => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({version:1,selectedId,characters:saved.map(c=>{const records=JSON.parse(localStorage.getItem('astari-party-ships')||'[]');return {...c,fleet:{...c.fleet,ships:(c.fleet?.ships??[]).map(s=>records.find(r=>r.source===c.id&&r.ship.id===s.id)?.ship??s)}};}),mission:board,archive:archiveState},(key,value)=>!byId('include-art').checked&&['portrait','img','art','profilePortrait'].includes(key)?undefined:value,2)],
      {type:'application/json'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Astari-Gemini-Characters.json';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url),1000);
    showStatus('Exported ' + saved.length + (saved.length === 1 ? ' profile.' : ' profiles.'));
  });
  byId('import-button').addEventListener('click',() => byId('import-input').click());
  byId('import-input').addEventListener('change',async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const fileData=JSON.parse(await file.text());
      const restoreMission=!saved.length&&fileData.mission;
      const restoreArchive=!saved.length&&fileData.archive;
      const imported=decodeSheets(fileData);
      if (!imported.length) throw new Error('The export contains no characters.');
      const ids = new Set(saved.map((c) => c.id));
      const remapped=new Map();
      for (const profile of imported) {
        if (ids.has(profile.id)) {const previous=profile.id;profile.id=makeId();remapped.set(previous,profile.id);}
        ids.add(profile.id);
      }
      for (const p of imported) if (p.role==='ai'&&remapped.has(p.host?.replace(/^Actor\./,''))) p.host=remapped.get(p.host.replace(/^Actor\./,''));
      for(const profile of imported)for(const chip of profile.fleet.chips)chip.to=remapped.get(chip.to)??chip.to;
      saved.push(...imported);
      if(restoreArchive)archiveState=restoreArchive;
      if (restoreMission) board=readBoard(restoreMission);
      showRoster(false);selectedId = imported[0].id;
      save();
      renderProfiles();
      showStatus('Added ' + imported.length + (imported.length === 1 ? ' profile.' : ' profiles.'));
    } catch (error) {
      showStatus(error instanceof SyntaxError ? 'This is not a valid character export.' : error.message,true);
    } finally {
      event.target.value = '';
    }
  });


  const enemyRecords=[{"name":"Glassfin Glider","kind":"Creature","faction":"Meridian Stack light wells","scale":"Personal","hp":10,"track":"Vitality","armor":1,"tn":50,"move":"Fly 40 ft","weapon":"Wing spur","dice":"1d6","dtype":"Slashing","range":"Engaged","security":0,"threat":"1 point","tactic":"Follows reflections along the light wells. It dives at exposed lamps and retreats when the light goes dark."},{"name":"Mantle Vent Grazer","kind":"Creature","faction":"Foundry Mantle exhaust galleries","scale":"Personal","hp":20,"track":"Vitality","armor":3,"tn":55,"move":"20 ft","weapon":"Ceramic horn","dice":"1d8","dtype":"Blunt","range":"Engaged","security":0,"threat":"2 points","tactic":"Blocks a warm vent with its armored flank. Opening a second vent draws the herd away."},{"name":"Silt Choir Skater","kind":"Creature","faction":"Tidal relay marshes","scale":"Personal","hp":14,"track":"Vitality","armor":1,"tn":60,"move":"Swim 35 ft","weapon":"Resonant call","dice":"1d6","dtype":"Force","range":"Near","security":0,"threat":"2 points","tactic":"Echoes a familiar call from below a landing platform. It breaks pursuit when the crew reaches dry ground."},{"name":"Ringwake Weaver","kind":"Creature","faction":"Abandoned ring habitats","scale":"Personal","hp":24,"track":"Vitality","armor":3,"tn":65,"move":"Climb 30 ft","weapon":"Anchor filament","dice":"1d10","dtype":"Piercing","range":"Near","security":0,"threat":"3 points","tactic":"Waits beside vibrating anchor cables. A signal on another cable draws it away for one round."},{"name":"Warrant Marine","faction":"Tynareth Republic","kind":"Soldier","scale":"Personal","hp":10,"track":"Vitality","armor":1,"tn":55,"move":"20 ft","weapon":"Boarding carbine","dice":"1d8","dtype":"Piercing","range":"Near","security":1,"threat":"1 point","tactic":"Seals the docking collar before reading the warrant. A valid countermand buys the crew one round."},{"name":"Petition Guard","faction":"Tynareth Republic","kind":"Exosuit","scale":"Personal","hp":17,"track":"Vitality","armor":3,"tn":60,"move":"20 ft","weapon":"Arc baton","dice":"1d10","dtype":"Lightning","range":"Near","security":1,"threat":"2 points","tactic":"Guards a witness with its shield. While adjacent, it can take one hit meant for the witness per scene."},{"name":"Standard Bearer","faction":"Tynareth Republic","kind":"Mech","scale":"Ground vehicle","hp":31,"track":"Hull","armor":4,"tn":60,"move":"26 ft","weapon":"Coil lance","dice":"2d6","dtype":"Piercing","range":"Near","security":2,"threat":"4 points","tactic":"Plants a relay mast. Its first ally to attack a target marked by the mast gains +10 Aid. Folding the mast costs an Action."},{"name":"Customs Skiff","faction":"Tynareth Republic","kind":"Hovercraft","scale":"Ground vehicle","hp":20,"track":"Hull","armor":2,"tn":55,"move":"52 ft","weapon":"Signal flare projector","dice":"1d10","dtype":"Burning","range":"Near","security":1,"threat":"2 points","tactic":"Follows a runner using its searchlight. Crossing under solid cover breaks its mark."},{"name":"Quorum Line Tank","faction":"Tynareth Republic","kind":"Tank","scale":"Ground vehicle","hp":45,"track":"Hull","armor":6,"tn":65,"move":"20 ft","weapon":"Mass driver","dice":"2d10","dtype":"Piercing","range":"Far","security":2,"threat":"6 points","tactic":"Holds a checkpoint. It spends its first Action issuing a challenge unless the convoy opens fire."},{"name":"Senate Resolute","faction":"Tynareth Republic","kind":"Battleship","scale":"Spacecraft","hp":170,"track":"Hull","armor":8,"tn":70,"move":"1 band","weapon":"Broadside rail battery","dice":"4d10","dtype":"Piercing","range":"Far","security":3,"threat":"Fleet encounter","tactic":"Its broadside needs a clear firing arc. A ship that wins an opposed Pilot test can stay in its shadow for one round."},{"name":"Petition Ferry","faction":"Tynareth Republic","kind":"Transport ship","scale":"Spacecraft","hp":64,"track":"Hull","armor":3,"tn":50,"move":"1 band","weapon":"Escort coil turret","dice":"2d6","dtype":"Piercing","range":"Near","security":2,"threat":"Fleet encounter","tactic":"Carries evacuees and sealed dispatches. Its captain yields the dispatches for a guaranteed civilian corridor."},{"name":"Yard Marshal","faction":"Solmar","kind":"Soldier","scale":"Personal","hp":12,"track":"Vitality","armor":1,"tn":55,"move":"20 ft","weapon":"Rivet carbine","dice":"1d8","dtype":"Piercing","range":"Near","security":1,"threat":"1 point","tactic":"Herds intruders toward an inspection gate. Stopping the conveyor opens a second exit."},{"name":"Kiln Warden","faction":"Solmar","kind":"Exosuit","scale":"Personal","hp":19,"track":"Vitality","armor":3,"tn":60,"move":"20 ft","weapon":"Thermal lance","dice":"1d10","dtype":"Burning","range":"Near","security":1,"threat":"2 points","tactic":"Works beside open furnaces. Once per scene it can seal a furnace door as a Bonus Action to block a lane."},{"name":"Assembly Walker","faction":"Solmar","kind":"Mech","scale":"Ground vehicle","hp":33,"track":"Hull","armor":4,"tn":60,"move":"26 ft","weapon":"Press arm","dice":"2d6","dtype":"Blunt","range":"Engaged","security":2,"threat":"4 points","tactic":"Secures one work bay at a time. Operating the bay controls moves its overhead cover away."},{"name":"Shift Runner","faction":"Solmar","kind":"Hovercraft","scale":"Ground vehicle","hp":22,"track":"Hull","armor":2,"tn":55,"move":"52 ft","weapon":"Coolant jet","dice":"1d10","dtype":"Cold","range":"Near","security":1,"threat":"2 points","tactic":"Skims between moving freight pallets. A hit can push loose cargo 7 ft in place of dealing damage."},{"name":"Foundry Crucible","faction":"Solmar","kind":"Tank","scale":"Ground vehicle","hp":47,"track":"Hull","armor":6,"tn":65,"move":"20 ft","weapon":"Slag projector","dice":"2d10","dtype":"Burning","range":"Far","security":2,"threat":"6 points","tactic":"Its projector overheats after two consecutive attacks. It must spend its next Action venting."},{"name":"The Last Lathe","faction":"Solmar","kind":"Battleship","scale":"Spacecraft","hp":172,"track":"Hull","armor":8,"tn":70,"move":"1 band","weapon":"Induction battery","dice":"4d10","dtype":"Lightning","range":"Far","security":3,"threat":"Fleet encounter","tactic":"Defends a tool reserve. An allied ship towing irreplaceable machinery can force its captain to hold fire for one round."},{"name":"Spindle Tender","faction":"Solmar","kind":"Transport ship","scale":"Spacecraft","hp":66,"track":"Hull","armor":3,"tn":50,"move":"1 band","weapon":"Salvage manipulator","dice":"2d6","dtype":"Blunt","range":"Engaged","security":2,"threat":"Fleet encounter","tactic":"Tries to tow a disabled ship to the yard. Releasing its tow clamp with Engineering ends the tow."},{"name":"Claim Runner","faction":"Yivo-Thain","kind":"Soldier","scale":"Personal","hp":10,"track":"Vitality","armor":1,"tn":55,"move":"20 ft","weapon":"Hook saber","dice":"1d8","dtype":"Slashing","range":"Engaged","security":1,"threat":"1 point","tactic":"Challenges a visible rival. If that rival retreats behind an ally, the runner pursues and leaves its post."},{"name":"Talon Mantle","faction":"Yivo-Thain","kind":"Exosuit","scale":"Personal","hp":17,"track":"Vitality","armor":3,"tn":60,"move":"20 ft","weapon":"Paired shock claws","dice":"1d10","dtype":"Lightning","range":"Engaged","security":1,"threat":"2 points","tactic":"Once per scene, follows a target it hit up to 10 ft when that target withdraws."},{"name":"Banner Strider","faction":"Yivo-Thain","kind":"Mech","scale":"Ground vehicle","hp":31,"track":"Hull","armor":4,"tn":60,"move":"26 ft","weapon":"Siege pike","dice":"2d6","dtype":"Piercing","range":"Engaged","security":2,"threat":"4 points","tactic":"Plants its banner before a duel. Taking the banner draws the strider away from its assigned objective."},{"name":"Feintwing Skimmer","faction":"Yivo-Thain","kind":"Hovercraft","scale":"Ground vehicle","hp":20,"track":"Hull","armor":2,"tn":55,"move":"52 ft","weapon":"Shard repeater","dice":"1d10","dtype":"Piercing","range":"Near","security":1,"threat":"2 points","tactic":"Crosses the party's path to draw a reaction. If nobody pursues, it doubles back to report."},{"name":"Red Levy Tank","faction":"Yivo-Thain","kind":"Tank","scale":"Ground vehicle","hp":45,"track":"Hull","armor":6,"tn":65,"move":"20 ft","weapon":"Breach cannon","dice":"2d10","dtype":"Blunt","range":"Far","security":2,"threat":"6 points","tactic":"Its commander orders a straight advance. Dense rubble halves its Move."},{"name":"Claimant's Due","faction":"Yivo-Thain","kind":"Battleship","scale":"Spacecraft","hp":170,"track":"Hull","armor":8,"tn":70,"move":"1 band","weapon":"Spinal lance","dice":"4d10","dtype":"Force","range":"Far","security":3,"threat":"Fleet encounter","tactic":"Must spend an Action lining up its spinal shot. A successful opposed Pilot test breaks the alignment."},{"name":"Oathhold Lander","faction":"Yivo-Thain","kind":"Transport ship","scale":"Spacecraft","hp":64,"track":"Hull","armor":3,"tn":50,"move":"1 band","weapon":"Landing turret","dice":"2d6","dtype":"Burning","range":"Near","security":2,"threat":"Fleet encounter","tactic":"Lowers its ramp for one round to collect raiders. Anyone at the landing site can board during that opening."},{"name":"Last Watch Sentinel","faction":"Agiaphon","kind":"Soldier","scale":"Personal","hp":11,"track":"Vitality","armor":1,"tn":55,"move":"20 ft","weapon":"Pilgrim staff","dice":"1d8","dtype":"Blunt","range":"Engaged","security":1,"threat":"1 point","tactic":"Holds the hospice threshold. Lowering weapons and requesting sanctuary starts a parley."},{"name":"Bell Keeper","faction":"Agiaphon","kind":"Exosuit","scale":"Personal","hp":18,"track":"Vitality","armor":3,"tn":60,"move":"20 ft","weapon":"Resonance gauntlet","dice":"1d10","dtype":"Force","range":"Engaged","security":1,"threat":"2 points","tactic":"Once per scene spends an Action ringing a warning. Allies at Near can immediately take one step into cover."},{"name":"Processional Guardian","faction":"Agiaphon","kind":"Mech","scale":"Ground vehicle","hp":32,"track":"Hull","armor":4,"tn":60,"move":"26 ft","weapon":"Censer flail","dice":"2d6","dtype":"Blunt","range":"Engaged","security":2,"threat":"4 points","tactic":"Walks beside a pilgrim column. It will spend its Action sheltering a fallen pilgrim before pursuing a foe."},{"name":"Stillwater Hovercraft","faction":"Agiaphon","kind":"Hovercraft","scale":"Ground vehicle","hp":21,"track":"Hull","armor":2,"tn":55,"move":"52 ft","weapon":"Resonant pulse","dice":"1d10","dtype":"Force","range":"Near","security":1,"threat":"2 points","tactic":"Patrols a flooded causeway in silence. A working distress signal draws it to an evacuation landing."},{"name":"Reliquary Tank","faction":"Agiaphon","kind":"Tank","scale":"Ground vehicle","hp":46,"track":"Hull","armor":6,"tn":65,"move":"20 ft","weapon":"Ward lance","dice":"2d10","dtype":"Force","range":"Far","security":2,"threat":"6 points","tactic":"Anchors over a relic hatch. While anchored it gains +2 Armor and has Move 0. Releasing the anchors costs an Action."},{"name":"First Watch","faction":"Agiaphon","kind":"Battleship","scale":"Spacecraft","hp":171,"track":"Hull","armor":8,"tn":70,"move":"1 band","weapon":"Choral array","dice":"4d10","dtype":"Force","range":"Far","security":3,"threat":"Fleet encounter","tactic":"Transmits a full-round warning before firing. A ship answering the missing pilgrims' call sign can request inspection instead."},{"name":"Mercy Ark","faction":"Agiaphon","kind":"Transport ship","scale":"Spacecraft","hp":65,"track":"Hull","armor":3,"tn":50,"move":"1 band","weapon":"Point-defense arc","dice":"2d6","dtype":"Lightning","range":"Near","security":2,"threat":"Fleet encounter","tactic":"Protects patients aboard a quarantined vessel. Its captain opens one docking collar for a verified medical party."},{"name":"Shift Picket","faction":"Kordovahns","kind":"Soldier","scale":"Personal","hp":13,"track":"Vitality","armor":1,"tn":55,"move":"20 ft","weapon":"Ore spike pistol","dice":"1d8","dtype":"Piercing","range":"Engaged","security":1,"threat":"1 point","tactic":"Checks lamp numbers against the shift register. Producing a missing miner's lamp buys a hearing."},{"name":"Rescue Jack","faction":"Kordovahns","kind":"Exosuit","scale":"Personal","hp":20,"track":"Vitality","armor":3,"tn":60,"move":"20 ft","weapon":"Hydraulic fist","dice":"1d10","dtype":"Blunt","range":"Engaged","security":1,"threat":"2 points","tactic":"Can lift a collapsed support for one round as its Action, even during a fight."},{"name":"Face Cutter","faction":"Kordovahns","kind":"Mech","scale":"Ground vehicle","hp":34,"track":"Hull","armor":4,"tn":60,"move":"26 ft","weapon":"Cutting wheel","dice":"2d6","dtype":"Slashing","range":"Engaged","security":2,"threat":"4 points","tactic":"Follows survey stakes through the rock. Moving a stake between passes redirects its next Move."},{"name":"Ballast Sled","faction":"Kordovahns","kind":"Hovercraft","scale":"Ground vehicle","hp":23,"track":"Hull","armor":2,"tn":55,"move":"52 ft","weapon":"Pressure jet","dice":"1d10","dtype":"Blunt","range":"Near","security":1,"threat":"2 points","tactic":"Throws up spray across its wake. The first ranged attack through that wake before its next turn takes −10."},{"name":"Seam Breaker","faction":"Kordovahns","kind":"Tank","scale":"Ground vehicle","hp":48,"track":"Hull","armor":6,"tn":65,"move":"20 ft","weapon":"Bore cannon","dice":"2d10","dtype":"Piercing","range":"Far","security":2,"threat":"6 points","tactic":"Must brace for a full round to fire through cover. Breaking its brace forces it to start again."},{"name":"The Last Shift","faction":"Kordovahns","kind":"Battleship","scale":"Spacecraft","hp":173,"track":"Hull","armor":8,"tn":70,"move":"1 band","weapon":"Ore-driver battery","dice":"4d10","dtype":"Piercing","range":"Far","security":3,"threat":"Fleet encounter","tactic":"Guards the mine fleet's return corridor. It diverts its guns for one round to intercept debris threatening a crew shuttle."},{"name":"Lamp Register","faction":"Kordovahns","kind":"Transport ship","scale":"Spacecraft","hp":67,"track":"Hull","armor":3,"tn":50,"move":"1 band","weapon":"Grapple boom","dice":"2d6","dtype":"Blunt","range":"Engaged","security":2,"threat":"Fleet encounter","tactic":"Tries to recover stranded workers under fire. Returning a missing worker earns one unopposed approach."},{"name":"Threshold Witness","faction":"Antari","kind":"Soldier","scale":"Personal","hp":14,"track":"Vitality","armor":1,"tn":55,"move":"20 ft","weapon":"Phase foil","dice":"1d8","dtype":"Slashing","range":"Engaged","security":1,"threat":"1 point","tactic":"Asks each trespasser to name someone who remembers them. A coherent answer delays its attack by one round."},{"name":"White-Sun Carapace","faction":"Antari","kind":"Exosuit","scale":"Personal","hp":21,"track":"Vitality","armor":3,"tn":60,"move":"20 ft","weapon":"Prism needle","dice":"1d10","dtype":"Piercing","range":"Near","security":1,"threat":"2 points","tactic":"Once per scene, its wearer exchanges places with a visible friendly beacon at Near as an Action."},{"name":"Sixfold Custodian","faction":"Antari","kind":"Mech","scale":"Ground vehicle","hp":35,"track":"Hull","armor":4,"tn":60,"move":"26 ft","weapon":"Orbit hammer","dice":"2d6","dtype":"Force","range":"Engaged","security":2,"threat":"4 points","tactic":"Guards six floor marks in order. The mark it just vacated stays unguarded until its next circuit."},{"name":"Luyra Tide Skiff","faction":"Antari","kind":"Hovercraft","scale":"Ground vehicle","hp":24,"track":"Hull","armor":2,"tn":55,"move":"52 ft","weapon":"Rime ribbon","dice":"1d10","dtype":"Cold","range":"Near","security":1,"threat":"2 points","tactic":"Leaves a visible trail of frost across open space. Following the trail grants +10 to one pursuit test."},{"name":"Axis Vault Tank","faction":"Antari","kind":"Tank","scale":"Ground vehicle","hp":49,"track":"Hull","armor":6,"tn":65,"move":"20 ft","weapon":"Gravity spindle","dice":"2d10","dtype":"Force","range":"Far","security":2,"threat":"6 points","tactic":"Anchors a vault in place. It can fire or move the vault in a round, but must choose one."},{"name":"Keeper of the Sixth Gate","faction":"Antari","kind":"Battleship","scale":"Spacecraft","hp":174,"track":"Hull","armor":8,"tn":70,"move":"1 band","weapon":"Crown beam","dice":"4d10","dtype":"Burning","range":"Far","security":3,"threat":"Fleet encounter","tactic":"Fires along the line between two lit gate markers. Crossing the line after it fires grants one round of safe passage."},{"name":"Sylene Seed Vessel","faction":"Antari","kind":"Transport ship","scale":"Spacecraft","hp":68,"track":"Hull","armor":3,"tn":50,"move":"1 band","weapon":"Shepherd field","dice":"2d6","dtype":"Force","range":"Near","security":2,"threat":"Fleet encounter","tactic":"Carries a sleeping habitat. The ship spends its next Action stabilizing the habitat whenever its Hull first falls below half."},{"name":"The Missing Watchkeeper","faction":"Vodyani","kind":"Soldier","scale":"Personal","hp":12,"track":"Vitality","armor":1,"tn":55,"move":"20 ft","weapon":"Pressure touch","dice":"1d8","dtype":"Neural","range":"Near","security":1,"threat":"1 point","tactic":"Answers roll call in the voice of a crew member who is still in the room. Once per scene it can make two listeners hear different orders. Comparing their recordings reveals the substitution."},{"name":"Sounding Bell","faction":"Vodyani","kind":"Hovercraft","scale":"Ground vehicle","hp":24,"track":"Hull","armor":2,"tn":55,"move":"52 ft","weapon":"Depth pulse","dice":"1d10","dtype":"Force","range":"Near","security":1,"threat":"2 points","tactic":"Its hull hangs motionless while its echo circles the ship. A successful Scan locates the real contact for one round."},{"name":"The Ship One Berth Over","faction":"Vodyani","kind":"Transport ship","scale":"Spacecraft","hp":70,"track":"Hull","armor":3,"tn":50,"move":"1 band","weapon":"Pressure wave","dice":"2d6","dtype":"Force","range":"Near","security":2,"threat":"Fleet encounter","tactic":"Appears on the docking register before anyone sees it. It spends its Action opening a matching berth whenever the crew broadcasts a new docking request."}];
  const compendiumCategories = {enemy:'Enemies',
    'operator-skills':'Operator Skills','ai-skills':'AI Skills',
    ability:'Operator Abilities',program:'AI Programs',equipment:'Equipment','ship-module':'Ship Modules'
  };
  const compendiumEntries = ['crew','ai'].flatMap(role=>model.skills[role].map(skill=>({
    name:skill.name, sourceSkill:skill, role, category:role==='ai'?'ai-skills':'operator-skills', description:skill.use,
    detail:skill.attribute, example:skill.example
  }))).concat(model.catalog.map(item=>({source:item,name:item.name,category:item.system.tags?.startsWith('Ship module,')?'ship-module':['ability','program'].includes(item.type)?item.type:'equipment',
    grade:item.system.stockGrade,description:item.system.description,
    detail:[['gear','weapon','armor'].includes(item.type)&&(item.system.department+' '+item.system.requirement),item.type==='weapon'&&(item.system.damageDice+' '+item.system.damageType+' · '+item.system.range+' · Pierce '+(item.system.pierce||0)),item.type==='armor'&&('Armor '+item.system.rating),item.type==='gear'&&item.system.uses>0&&(item.system.uses+' uses'),item.system.classId && classes.get(item.system.classId)?.name,
      item.system.level && 'Level '+item.system.level,item.system.skill,item.system.timing,
      item.system.cost && ['ability','program'].includes(item.type) && item.system.cost+' '+(item.type==='program'?'Bandwidth':'Focus')].filter(Boolean).join(' · ')
  })));

  compendiumEntries.push(...enemyRecords.map(unit=>({...unit,category:'enemy',description:[unit.faction,unit.kind,unit.scale,unit.weapon,unit.dtype,unit.tactic].join(' ')})));
  let visibleEnemies=[];
  function enemySections(e){
    return [['Profile',[e.faction+' · '+e.kind+' · '+e.scale]],['Defense and movement',[e.hp+' '+e.track+' · Armor '+e.armor+' · Move '+e.move]],
      ['Attack',[e.weapon+' · TN '+e.tn,e.dice+' '+e.dtype+' · '+e.range]],['Encounter',[e.threat+' · Security '+e.security,e.tactic]]];
  }
  function enemyCard(e){
    const stats=[[e.track,e.hp],['Armor',e.armor],['Move',e.move]];
    return '<article class="panel compendium-entry enemy-sheet"><div class="stock-heading"><i class="stock-illustration stock-enemy" aria-hidden="true"></i><div><small>'+escape(e.faction)+' · '+escape(e.kind)+'</small><h2>'+escape(e.name)+'</h2></div></div><dl class="enemy-vitals">'+stats.map(([k,v])=>'<div><dt>'+escape(k)+'</dt><dd>'+escape(v)+'</dd></div>').join('')+'</dl><h3>'+escape(e.weapon)+'</h3><p><b>TN '+e.tn+'</b> · '+escape(e.dice+' '+e.dtype+' · '+e.range)+'</p><p class="hint">'+escape(e.scale+' · '+e.threat+' · Security '+e.security)+'</p><p>'+escape(e.tactic)+'</p><button type="button" class="button small" data-enemy-pdf="'+enemyRecords.findIndex(v=>v.name===e.name)+'">Download stat block</button></article>';
  }
  async function enemyDownload(entries){
    if(!entries.length)return;
    const single=entries.length===1,sections=single?enemySections(entries[0]):entries.map(e=>[e.name,enemySections(e).flatMap(([_,lines])=>lines)]);
    try{await downloadGeminiSheet(single?entries[0].name:'Enemy compendium','Enemy reference',sections)}
    catch(err){byId('enemy-export-status').textContent='Could not export PDF: '+err.message}
  }
  byId('enemy-book-pdf').addEventListener('click',()=>enemyDownload(visibleEnemies));
  byId('compendium-entries').addEventListener('click',event=>{const button=event.target.closest('[data-enemy-pdf]');if(button){const e=enemyRecords[Number(button.dataset.enemyPdf)];if(e)enemyDownload([e])}});
  const market=globalThis.AstariMarket,banking=globalThis.AstariFinance;
  const equipment=model.catalog.filter(i=>['weapon','armor','gear'].includes(i.type));
  const byStock=new Map(equipment.map(i=>[i.name,i]));
  const bankRoot=byId('bank-content'),bankStatus=byId('bank-status');
  let bankDay=0,marketLimit=48,ledgerPage=0,bagPage=0,bankHolder=null;
const realDayMs=86400000;
function clockDay(origin,now=Date.now()){return Math.max(0,Math.floor((now-origin)/realDayMs))}
function clockLabel(origin,now=Date.now()){
 const day=clockDay(origin,now),due=origin+(day-day%30+30)*realDayMs;
 let sec=Math.max(0,Math.ceil((due-now)/1000));
 const days=Math.floor(sec/86400);sec%=86400;
 const time=[Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(n=>String(n).padStart(2,'0')).join(':');
 return days+'d '+time+' remaining · Next payment '+new Date(due).toLocaleString();
}

  const clockKey='astari-bank-real-origin-v1';
  let bankOrigin=Date.now();
  try{
   const old=Number(localStorage.getItem('astari-campaign-day'))||0;
   const legacy=Math.max(0,Math.floor(old),...saved.map(c=>Number(c.bank?.day)||0));
   const stamp=Number(localStorage.getItem(clockKey));
   if(stamp>0)bankOrigin=stamp;
   else{bankOrigin-=legacy*realDayMs;localStorage.setItem(clockKey,String(bankOrigin))}
  }catch{}
  bankDay=clockDay(bankOrigin);
  function tickBank(){
   const day=clockDay(bankOrigin),changed=day!==bankDay;bankDay=day;
   if(changed && !byId('bank-view').hidden)showBank();
   const field=bankRoot.querySelector('[data-real-countdown]');if(field)field.textContent=clockLabel(bankOrigin);
  }
  setInterval(tickBank,1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tickBank()});
  function financeCommit(c,change){
   if((profileStorage.getItem(storageKey)??null)!==lastSheetWrite)throw Error('Another tab updated your sheets. Reload before recording a transaction.');const old={...c};Object.assign(c,change);save();if(!storageAvailable){Object.assign(c,old);throw Error('Could not save this transaction. Free browser storage and try again.')}
  }
  function showBank(){
   bankDay=clockDay(bankOrigin);
   const c=chosen()||saved[0];
   if(!c){bankRoot.innerHTML=emptyStateHtml('bank');return}
   const b=banking.settle(c.bank,bankDay,c.id);
   if(JSON.stringify(b)!==JSON.stringify(c.bank)){try{financeCommit(c,{bank:b})}catch(e){bankStatus.textContent=e.message}}
   if(bankHolder!==c.id){bankHolder=c.id;ledgerPage=0;bagPage=0}
   const bag=c.supplies||[], bagPages=Math.max(1,Math.ceil(bag.length/10));
   bagPage=Math.max(0,Math.min(bagPage,bagPages-1));
   const holder=saved.map(v=>`<option value="${escape(v.id)}" ${c.id===v.id?'selected':''}>${escape(v.name)}</option>`).join('');
   const inventory=(!bag.length?'<p>No equipment purchased.</p>':bag.slice(bagPage*10,bagPage*10+10).map((v,offset)=>{const i=bagPage*10+offset,it=byStock.get(v.name),q=it?market.quality(it,v.quality):v.quality,next=market.grades[market.grades.indexOf(q)+1];return '<article class="bank-item"><b>'+escape(v.name)+'</b><small>'+escape(q)+' · ×'+v.qty+'</small>'+(it?'<p>'+escape(market.detail(it,q))+'</p>':'')+(it&&next&&q!==market.relic?'<button type="button" data-bank-action="upgrade" data-i="'+i+'">Upgrade one to '+next+' · '+(market.price(it,next)-market.price(it,q))+' Cr</button>':'')+'</article>'}).join(''));
   bankRoot.innerHTML=`<div class="wb-holder"><label>Account holder<select data-bank-holder>${holder}</select></label></div><div class="wb-layout">${banking.panel(c,bankDay,ledgerPage)}<aside class="wb-side">
    <section class="wb-card"><div class="wb-cardline"><strong>CREDIT CARD</strong><span>${b.frozen?'Frozen':'Active'}</span></div><p class="wb-number">${escape(b.card)}</p><b>${escape(c.name)}</b><div class="wb-cardline wb-cardfoot"><small>Paid from bank balance</small><button type="button" data-bank-action="freeze">${b.frozen?'Unlock card':'Freeze card'}</button></div></section>
    <section class="wb-panel"><h2>Bank interest</h2><div class="cycle-stats"><strong>Day ${bankDay%30} / 30</strong><span>${(300+b.bonusBps)/100}% p.a. total</span></div><progress aria-label="Interest cycle" max="30" value="${bankDay%30}"></progress><p>3% p.a. base plus the account bonus. Day 30 pays interest on the closing balance and resets the counter to 0. The timer uses elapsed real time and catches up when you reopen the file.</p>
    <p data-real-countdown>${clockLabel(bankOrigin)}</p>
    <div class="wb-calendar"><label>Account bonus (% p.a.)<input type="number" min="0" max="15" step="0.01" data-bank-bonus value="${b.bonusBps/100}"></label><button type="button" data-bank-action="bonus">Set bonus</button></div></section>
    <details class="wb-panel wb-equipment"><summary>Owned equipment</summary><a href="#shop">Open shop</a>${inventory}${bagPages>1?`<div class="bank-pages"><button type="button" data-bank-action="bagPrev" ${bagPage?'':'disabled'}>Previous</button> Page ${bagPage+1} of ${bagPages} <button type="button" data-bank-action="bagNext" ${bagPage+1<bagPages?'':'disabled'}>Next</button></div>`:''}</details></aside></div>`;

  }
  bankRoot.addEventListener('change',e=>{if(e.target.matches('[data-bank-holder]')){selectedId=e.target.value;save();bankStatus.textContent='';showBank()}});
  bankRoot.addEventListener('click',e=>{
   const el=e.target.closest('[data-bank-action]');if(!el)return;const c=chosen()||saved[0];if(!c)return;
   try{bankDay=clockDay(bankOrigin);const act=el.dataset.bankAction;
    if(act==='older'||act==='newer'){ledgerPage=Math.min(Math.max(0,Math.ceil((c.bank?.ledger?.length||0)/10)-1),Math.max(0,ledgerPage+(act==='older'?1:-1)));showBank();return}
    if(act==='bagPrev'||act==='bagNext'){bagPage+=act==='bagNext'?1:-1;showBank();bankRoot.querySelector('.wb-equipment').open=true;return}
    if(act==='clearHistory'||act==='resetAccount'){
      const reset=act==='resetAccount';
      if(!confirm((reset?'Reset wallet and bank balances, bonus interest, card status and activity':'Clear saved account activity')+' for '+c.name+'? This cannot be undone.'))return;
      const bank=banking.settle(c.bank,bankDay,c.id);
      const change=reset?{credits:0,bank:{...bank,balance:0,interestRemainder:0,bonusBps:0,frozen:false,ledger:[]}}:{bank:{...bank,ledger:[]}};
      financeCommit(c,change);ledgerPage=0;showBank();bankStatus.textContent=reset?'Account reset.':'Account activity cleared.';return;
    }
    if(act==='bonus'){
      const value=bankRoot.querySelector('[data-bank-bonus]').value.trim();
      if(!/^\d{1,2}(?:\.\d{1,2})?$/.test(value)||Number(value)>15)throw Error('Enter a bonus from 0 to 15% with up to two decimal places.');
      const bank=banking.settle(c.bank,bankDay,c.id);bank.bonusBps=Math.round(Number(value)*100);financeCommit(c,{bank});
    }
    else if(act==='upgrade'){const idx=Number(el.dataset.i),item=byStock.get(c.supplies[idx]?.name),change=market.upgrade(c,item,idx);financeCommit(c,{...banking.post(c,clockDay(bankOrigin),'cash',c.credits-change.credits,'Upgrade '+item.name),supplies:change.supplies})}
    else{const f=s=>bankRoot.querySelector(s)?.value;financeCommit(c,banking.post(c,clockDay(bankOrigin),act==='freeze'?'freeze':f('[data-cash-op]'),f('[data-cash-amount]'),f('[data-cash-memo]')))}
    ledgerPage=0;bankStatus.textContent='Account updated.';showBank()
   }catch(err){bankStatus.textContent=err.message}
  });
  const damageEffects={"Blunt": "Impact or crushing force. Apply Armor after Pierce.", "Piercing": "Punctures. Use the weapon’s listed Pierce to reduce Armor.", "Slashing": "Cuts. Apply Armor after Pierce.", "Acid": "Corrosion. Apply Armor. Ongoing corrosion requires an item effect.", "Burning": "Heat or flame. Ignition requires an explicit weapon or ability effect.", "Lightning": "Electrical discharge. The Shock tag can Daze on three degrees.", "Cold": "Freezing damage. Slowing a target requires a listed effect.", "Force": "Pressure or gravity. Forced movement uses the distance in the attack description.", "Neural": "Bypasses worn Armor. For innate mental protection, enter its rating in Target Armor and select the innate-protection checkbox.", "Digital": "Affects Integrity and bypasses physical Armor.", "Plasma": "Superheated matter. On a hit with three degrees, gain 1 additional Pierce for that hit.", "Ion": "Charged particles. On a three-degree hit against powered equipment, it loses its next Reaction this round.", "Gravitic": "Localized gravity. On a three-degree hit, pull a movable target 3 ft toward the attacker."};
  const archiveCloud=(()=>{try{return window.parent!==window?window.parent.AstariOnline:null}catch{return null}})();
  function commitArchive(key,value){if((profileStorage.getItem(storageKey)??null)!==lastSheetWrite)throw Error('Another tab updated your workspace. Reload before saving archive preferences.');const previous=archiveState;archiveState={...archiveState,[key]:value};save();if(!storageAvailable){archiveState=previous;throw Error('Could not save archive changes. Export your draft and check browser storage.');}}
  const archiveEngine=createCompendiumArchive({
    entries:compendiumEntries,
    extraEntries:[...model.pages.map(p=>({name:p.title,category:'rule',description:Array.from(byId(p.id)?.closest('article')?.querySelectorAll('h1,h2,h3,p,li,tr')||[]).map(n=>n.tagName==='TR'?Array.from(n.cells).map(cell=>cell.textContent).join(' | '):n.textContent).join('\n').slice(0,6000)||p.title+' reference in the Astari rulebook.',detail:p.part,link:p.id})),...overseerPrograms.map(p=>({name:p.name,category:'overseer-actions',description:p.effect,detail:p.timing||'Station action',facts:[['Operator skill',p.crew],['AI skill',p.ai]],link:'characters'}))],
    market:{...market,damageFormula:AstariDamage.formula},damageEffects,character:chosen,powerLimit:c=>c?2+game.progression.learn.filter(l=>l<=c.rank).length:Infinity,
    skillGoals:Tactical.goals,enemyDownload,onResults:matches=>{visibleEnemies=matches.filter(e=>e.category==='enemy')},
    getPersonal:()=>archiveState.personal,setPersonal:personal=>commitArchive('personal',personal),
    canManage:()=>Boolean(archiveCloud?.canPublish),getManaged:()=>archiveCloud?.canPublish?archiveState.management:null,
    setManaged:managed=>{if(!archiveCloud?.canPublish)throw Error('Administrator publishing is unavailable.');commitArchive('management',managed)},
    getPublic:()=>archiveCloud?.board?.archive||{entries:[]},
    publish:async publication=>{if(!archiveCloud?.canPublish)throw Error('Administrator publishing is unavailable.');const current=archiveCloud.board;return archiveCloud.publishBoard({...current,archive:publication},current.revision)},
    apply:(action,e,q)=>{const c=chosen();if(!c)throw Error('Select a character first.');const original=e.source;if(action==='skill'){setSkillRoll(c,e.sourceSkill);return;}if(action==='learn'){const i=model.catalog.indexOf(original);if(i<0)throw Error('This is a reference, not a learnable catalogue power.');changeLearned(c,i);return;}
      const owned=c.supplies.find(row=>row.name===original?.name&&row.quality===q);if(!owned)throw Error('You do not own this item at the selected grade. Viewing a record does not grant ownership.');const stats=market.stats(original,owned.quality);
      if(original.type==='armor'){if(c.role!=='crew')throw Error('Equip body armor on an Operator sheet.');financeCommit(c,{wornRating:stats.rating,loadout:{...c.loadout,armor:{name:owned.name,quality:owned.quality}}})}
      else if(original.type==='weapon'){if(c.weapons.some(w=>w.name===owned.name&&w.quality===owned.quality))throw Error('This weapon is already readied.');financeCommit(c,{weapons:[...c.weapons,normalizeWeapon({...original.system,...stats,name:owned.name,quality:owned.quality,damageDice:AstariDamage.formula(stats.base)},c.role)]})}else throw Error('Manage this item through its existing inventory controls.');renderProfiles();},
    inspectShop:e=>{byId('store-dept').value='';byId('store-grade').value='';byId('store-search').value=e.source.name;storeShelf='';storePage=0;location.hash='shop';setRoute();renderShop();},
    inspectShip:async e=>{location.hash='shipyard';for(let i=0;i<300;i++){await new Promise(requestAnimationFrame);const root=byId('shipyard-mount');if(root.dataset.ready!=='yes')continue;root.querySelector('[data-ship-panel="Components"]')?.click();const select=root.querySelector('[data-field="module"]'),option=select&&[...select.options].find(o=>o.textContent.startsWith(e.source.name+' '));if(option){select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));}break;}}
  });
  window.addEventListener('astari:archive-open',event=>{if(event.detail.preview){archiveEngine.inspect(event.detail.name,event.detail.category);return;}location.hash='compendium';setRoute();archiveEngine.open(event.detail.name,event.detail.category)});
  function renderCompendium(){archiveEngine.render()}
    let shopLimit=36;
  let storeShelf='',storePage=0;
  const saleItems=equipment.filter(it=>it.system.stockGrade!==market.relic&&!it.system.tags?.startsWith('Ship module,'));
  const shopShelves=[['','All merchandise','book'],['weapon','Weapons','ranged'],['armor','Armor','suit'],['Shields','Shields','shield'],['Cybernetics','Cybernetics','implant'],['Field utilities','Field utilities','scanner'],['Stims','Stims','stim'],['Medical','Medical equipment','medical'],['gear','Tools & other gear','winch']];
  const inStoreShelf=(it,key)=>!key||it.type===key||it.system.department===key;
  const storeNav=byId('store-shelves');
  storeNav.innerHTML=shopShelves.map(([key,label,icon])=>'<button type="button" data-store-shelf="'+key+'"><i class="stock-illustration stock-'+icon+'" aria-hidden="true"></i><span>'+label+'</span><small>'+saleItems.filter(it=>inStoreShelf(it,key)).length+'</small></button>').join('');
  storeNav.onclick=e=>{const button=e.target.closest('[data-store-shelf]');if(!button)return;storeShelf=button.dataset.storeShelf;storePage=0;byId('store-dept').value='';renderShop()};
  function renderShop(){
    for(const button of storeNav.children)button.setAttribute('aria-pressed',button.dataset.storeShelf===storeShelf);
    const search=plain(byId('store-search').value).trim().split(/\s+/).filter(Boolean);
    const dept=byId('store-dept').value,grade=byId('store-grade').value,c=chosen()||saved[0];
    const stock=saleItems.filter(it=>inStoreShelf(it,storeShelf)&&(!dept||it.system.department===dept)&&(!grade||market.allowed(it).includes(grade))&&search.every(t=>plain(it.name+' '+it.system.department+' '+it.system.description).includes(t))).sort((a,b)=>a.name.localeCompare(b.name));
    byId('store-account').textContent=c?displayName(c)+' · Wallet '+(c.credits||0)+' Cr · Bank '+(c.bank?.balance||0)+' Cr':'Select a character to make purchases.';
    const sort=byId('store-sort').value;
    if(sort!=='name')stock.sort((a,b)=>(market.price(a,grade||a.system.stockGrade)-market.price(b,grade||b.system.stockGrade))*(sort==='price-desc'?-1:1)||a.name.localeCompare(b.name));
    const pages=Math.max(1,Math.ceil(stock.length/24));storePage=Math.max(0,Math.min(storePage,pages-1));
    byId('store-reset').hidden=!(search.length||dept||grade||storeShelf);
    byId('store-count').textContent=stock.length+' items'+(stock.length?' · Showing '+(storePage*24+1)+'–'+Math.min((storePage+1)*24,stock.length):'');
    byId('store-items').innerHTML=stock.slice(storePage*24,(storePage+1)*24).map(it=>{
      const q=market.quality(it,grade||it.system.stockGrade),price=market.price(it,q);
      return '<article class="panel compendium-entry"><div class="stock-heading">'+stockIllustration(it.system.department,it.type,it.system.tags?.startsWith('Ship module,'))+'<div><small>'+escape(it.system.department)+' · '+escape(q)+'</small><h2>'+escape(it.name)+'</h2></div></div><p class="store-summary">'+escape(it.system.description)+'</p><details class="store-details"><summary>Specifications &amp; use</summary>'+effectMarkup(it.system.description)+guideMarkup(equipmentGuide(it,market.detail(it,q)))+'</details><p class="store-stat">'+escape(market.detail(it,q))+'</p><button class="button" type="button" data-shop-name="'+escape(it.name)+'" data-shop-grade="'+escape(q)+'" '+(c?'':'disabled')+'>Buy · '+price+' Cr</button></article>';
    }).join('')||'<div class="filter-empty"><h2>No matching equipment</h2><p>Try a shorter item name or clear the filters to browse all supplies.</p><button type="button" data-reset-store>Clear filters</button></div>';
    byId('store-more').parentElement.hidden=pages<=1;byId('store-more').disabled=storePage+1>=pages;byId('store-prev').disabled=!storePage;byId('store-page').textContent='Page '+(storePage+1)+' of '+pages;
  }
  byId('store-dept').innerHTML='<option value="">All departments</option>'+[...new Set(equipment.filter(it=>it.system.stockGrade!==market.relic&&!it.system.tags?.startsWith('Ship module,')).map(it=>it.system.department))].sort().map(x=>'<option>'+escape(x)+'</option>').join('');
  for(const id of ['store-search','store-dept','store-grade','store-sort'])byId(id).addEventListener(id==='store-search'?'input':'change',()=>{storePage=0;renderShop()});
  byId('store-reset').addEventListener('click',()=>{
    for(const id of ['store-search','store-dept','store-grade'])byId(id).value='';
    storeShelf='';storePage=0;renderShop();byId('store-search').focus();
  });
  byId('store-items').addEventListener('click',event=>{if(event.target.closest('[data-reset-store]'))byId('store-reset').click()});
  for(const [id,step] of [['store-prev',-1],['store-more',1]])byId(id).onclick=()=>{storePage+=step;renderShop();byId('store-count').scrollIntoView({block:'center'})};

  byId('shop-view').addEventListener('click',e=>{const btn=e.target.closest('[data-shop-name]');if(!btn)return;
   const c=chosen()||saved[0],it=byStock.get(btn.dataset.shopName),q=btn.dataset.shopGrade,out=byId('shop-status');
   try{if(!c)throw Error('Create a character under Characters to buy equipment.');
    const cost=market.price(it,q),pay=byId('shop-payment').value,change=game.purchase({...c,credits:cost},it,q);
    financeCommit(c,{...banking.post(c,clockDay(bankOrigin),pay,cost,it.name+' · '+q),supplies:change.supplies});renderShop();out.textContent=c.name+' bought '+it.name+' ('+q+') for '+cost+' Cr.';
   }catch(err){out.textContent=err.message}
  });


  const shellArt={"scout": "assets/images/e6609734b30cc96aaa3f.jpg", "lifter": "assets/images/84fb57538ae04edc7d29.jpg"};
  function freshBoard() {
    return {combat:false,round:0,turn:0,roster:[],hosts:{},scores:{},marks:{},devices:[],clock:Tactical.clock(),log:[]};
  }
  function readBoard(raw) {
    const b=freshBoard();
    if (!raw||typeof raw!=='object') return b;
    const ids=new Set(saved.map(c=>c.id));
    b.roster=[...new Set((Array.isArray(raw.roster)?raw.roster:[]).filter(id=>ids.has(id)))];
    b.combat=raw.combat===true && b.roster.length>0;
    b.round=b.combat?Math.max(1,game.integer(raw.round,1)):0;
    b.turn=game.clamp(game.integer(raw.turn),0,Math.max(0,b.roster.length-1));
    for (const id of ids) {
      if (Tactical.score(raw.scores?.[id])) b.scores[id]=raw.scores[id];
      if (raw.hosts?.[id]!==id&&b.roster.includes(raw.hosts?.[id])) b.hosts[id]=raw.hosts[id];
      const c=saved.find(p=>p.id===id);
      b.marks[id]=Tactical.slots(c.role).filter(k=>Array.isArray(raw.marks?.[id])&&raw.marks[id].includes(k));
    }
    b.clock=Tactical.clock(raw.clock);
    b.devices=(Array.isArray(raw.devices)?raw.devices:[]).filter(x=>typeof x==='string').slice(0,40).map(x=>x.slice(0,90));
    b.log=(Array.isArray(raw.log)?raw.log:[]).filter(x=>typeof x==='string').slice(0,10).map(t=>t.slice(0,200));
    return b;
  }
  let board=freshBoard();
  try {board=readBoard(JSON.parse(profileStorage.getItem(storageKey)||'{}').mission);} catch {}
  let declared=null;
  const getById=id=>saved.find(c=>c.id===id);
  const connected=(ai,c)=>ai?.role==='ai'&&c?.role==='crew'&&Tactical.linked(ai,{...c,uuid:'Actor.'+c.id});
  const inRoster=c=>Boolean(c&&board.combat&&board.roster.includes(c.id));
  function hostFor(c) {
    if (c?.role!=='ai') return null;
    if (inRoster(c)) return getById(board.hosts[c.id]);
    const matches=saved.filter(h=>connected(c,h));
    return matches.length===1?matches[0]:null;
  }
  function initOf(c) {return c?board.scores[hostFor(c)?.id??c.id]:null;}
  function turnOrder() {
    const list=board.roster.map(getById).filter(Boolean);
    const leader=c=>hostFor(c)?.id??c.id;
    return list.sort((a,b)=>(initOf(b)??0)-(initOf(a)??0)||
      board.roster.indexOf(leader(a))-board.roster.indexOf(leader(b))||
      Number(a.id!==leader(a))-Number(b.id!==leader(b))||board.roster.indexOf(a.id)-board.roster.indexOf(b.id));
  }
  function rollInit(c) {
    const host=hostFor(c);
    if (host&&Tactical.score(board.scores[host.id])) return board.scores[host.id];
    return board.scores[(host??c).id]=game.roll();
  }
  function spent(c,slot) {return inRoster(c)&&(board.marks[c.id]??[]).includes(slot);}
  function mark(c,slot,undo=false) {
    if (!inRoster(c)||!Tactical.slots(c.role).includes(slot)) return;
    const next=new Set(board.marks[c.id]??[]);
    if (undo) next.delete(slot);else next.add(slot);
    board.marks[c.id]=[...next];
  }
  function logEvent(message) {board.log=[String(message).slice(0,200),...board.log].slice(0,10);}
  function clockBar(clock) {
    return '<div class="bridge-clock" role="status"><strong>'+escape(clock.name)+'</strong><span aria-hidden="true">'+
      [1,2,3,4].map(n=>'<i class="'+(n<=clock.value?'filled':'')+'"></i>').join('')+'</span><b>'+clock.value+' / 4</b></div>';
  }
  function renderMission() {
    const node=byId('mission-console');
    const order=turnOrder(),clock=board.clock,turn=order[board.turn];
    node.innerHTML='<section class="panel"><h2>Encounter</h2>'+
      (board.combat?'<p><strong>Round '+board.round+' · '+escape(turn?displayName(turn):'Awaiting turn')+'</strong></p><ol>'+
       order.map(c=>'<li'+(c===turn?' aria-current="step"':'')+'><b>'+initOf(c)+'</b> '+escape(displayName(c))+(hostFor(c)?' · Companion of '+escape(displayName(hostFor(c))):'')+'<small> · '+Tactical.slots(c.role).map(k=>k+' '+(spent(c,k)?'spent':'ready')).join(' · ')+'</small></li>').join('')+
       '</ol><div class="bridge-buttons"><button type="button" data-mission="next">Next turn</button><button type="button" data-mission="end">End encounter</button></div>':
       '<div class="bridge-roster">'+saved.map(c=>'<label><input type="checkbox" name="participant" value="'+escape(c.id)+'" checked> '+escape(displayName(c))+'</label>').join('')+
       '</div><button type="button" data-mission="begin" '+(!saved.length?'disabled':'')+'>Roll initiative and begin</button>')+'</section>'+
      '<section class="panel"><h2>Mission clock</h2><p class="hint">Name the outcome, then advance a segment when its trigger occurs. At the final segment the event happens.</p>'+clockBar(clock)+'<label>Clock name <input id="mission-name" maxlength="60" value="'+escape(clock.name)+'"></label>'+
      '<div class="bridge-buttons"><button type="button" data-mission="rename">Save name</button><button type="button" data-mission="less" '+(!clock.value?'disabled':'')+'>− Segment</button>'+
      '<button type="button" data-mission="more" '+(clock.value===4?'disabled':'')+'>+ Segment</button><button type="button" data-mission="reveal">'+
      (clock.revealed?'Hide from player HUD':'Reveal on player HUD')+'</button></div></section>'+
      '<section class="panel"><h2>Scene devices</h2><label>Device name <input id="mission-device" maxlength="90" placeholder="Dock hatch"></label><button type="button" data-mission="add-device">Add device</button>'+
      '<ul>'+board.devices.map((d,i)=>'<li>'+escape(d)+' <button type="button" data-mission="remove-device" data-index="'+i+'">Remove</button></li>').join('')+'</ul></section>'+
      (board.log.length?'<section class="panel"><h2>Mission log</h2><ol>'+board.log.map(t=>'<li>'+escape(t)+'</li>').join('')+'</ol></section>':'');
  }
  function missionClick(e) {
    const button=e.target.closest('[data-mission]');
    if (!button) return;
    const action=button.dataset.mission;
    if (action==='begin') {
      const ids=Array.from(byId('mission-console').querySelectorAll('[name="participant"]:checked'),x=>x.value);
      if (!ids.length) return;
      board.roster=ids;board.hosts={};
      for (const id of ids) {
        const c=getById(id),hosts=ids.map(getById).filter(h=>connected(c,h));
        if (hosts.length===1) board.hosts[id]=hosts[0].id;
      }
      board.combat=true;board.round=1;board.turn=0;board.marks={};
      for (const id of ids) if (!board.hosts[id]&&!Tactical.score(board.scores[id])) board.scores[id]=game.roll();
    } else if (action==='end') {
      if (!confirm('End this encounter and clear its initiative and turn markers?')) return;
      for(const id of board.roster){const c=getById(id);if(c)c.temporaryHP=normalizeBuffer(null);}
      Object.assign(board,{combat:false,round:0,turn:0,roster:[],marks:{},hosts:{},scores:{}});
    } else if (action==='next'&&board.combat) {
      const outgoing=turnOrder()[board.turn];
      if(outgoing)Object.assign(outgoing,advanceOwnEffects(outgoing));
      board.turn++;
      if (board.turn>=turnOrder().length) {board.turn=0;board.round++;board.marks={};}
    } else if (action==='rename') {
      board.clock.name=byId('mission-name').value.trim().slice(0,60)||'Vent';
    } else if (action==='more'||action==='less') {
      board.clock.value=game.clamp(board.clock.value+(action==='more'?1:-1),0,4);board.clock.enabled=true;
    } else if (action==='reveal') {
      board.clock.enabled=true;board.clock.revealed=!board.clock.revealed;
    } else if (action==='add-device') {
      const name=byId('mission-device').value.trim().slice(0,90);
      if (name&&!board.devices.includes(name)&&board.devices.length<40) board.devices.push(name);
    } else if (action==='remove-device') board.devices.splice(Number(button.dataset.index),1);
    save();renderMission();if(chosen())renderSheet();
  }
  function favoriteChoices(c) {
    return [...availableActions(c).map(x=>['action:'+x.id,x.name]),...model.skills[c.role].map(x=>['skill:'+x.name,x.name]),
      ...c.weapons.map(x=>['weapon:'+x.id,x.name]),...model.catalog.flatMap((x,i)=>x.type===(c.role==='ai'?'program':'ability')&&
        (!x.system.classId||x.system.classId===c.classId)&&x.system.level<=c.rank?[['catalog:'+i,x.name]]:[])];
  }
  function bridgeButton(action,label,key='',extra='') {
    return '<button type="button" class="button small" data-bridge="'+action+'" data-key="'+escape(key)+'" '+extra+'>'+escape(label)+'</button>';
  }
  function turnTools(c) {
    const groups=favoriteChoices(c),pins=Tactical.pins(c.pins);
    const activeShell=c.role==='ai'?Tactical.bay(c.shellBay).active:'';
    return '<div class="bridge-tray">'+(board.clock.revealed?clockBar(board.clock):'')+
      (inRoster(c)?'<div class="bridge-buttons"><strong>Round '+board.round+'</strong>'+Tactical.slots(c.role).map(k=>
        bridgeButton('turn',k+(spent(c,k)?' · spent':' · ready'),k,'aria-pressed="'+spent(c,k)+'"')).join('')+'</div>':'')+
      '<div class="bridge-buttons">'+pins.map(k=>{const item=groups.find(a=>a[0]===k);return item?bridgeButton('use-pin',item[1],k):'';}).join('')+
      '<details class="bridge-favorites"><summary>Actions and pins</summary><label>HUD shortcut <select id="pin-choice">'+options(groups,'')+'</select></label>'+
      bridgeButton('use-choice','Take action')+bridgeButton('pin','Pin or remove')+'</details></div>'+
      (activeShell?'<div class="bridge-buttons"><strong>'+escape(Tactical.shells[activeShell].name)+' · Hull '+c.shellBay.units[activeShell]+' / '+
        Tactical.shells[activeShell].max+'</strong>'+Tactical.shells[activeShell].actions.map((a,i)=>bridgeButton('shell-act',a.name,activeShell+':'+i)).join('')+'</div>':'')+
      (board.devices.length?'<details><summary>Scene devices ('+board.devices.length+')</summary><ul>'+board.devices.map(x=>'<li>'+escape(x)+'</li>').join('')+
        '</ul>'+bridgeButton('device-scan',c.role==='ai'?'Scan a device':'Inspect a device')+'</details>':'')+'</div>';
  }
  function useKnownAction(c,entry) {
    if (!entry) return;
    if(entry.type==='ability'&&(!(c.powers||[]).some(p=>samePower(p,entry))||entry.system.level>c.rank||(entry.system.classId&&entry.system.classId!==c.classId)))return showStatus('Learn an eligible ability before using it.',true);
    const s=entry.system??entry,slot=s.timing,cost=entry.system?Number(s.cost)||0:0,energy=c.role==='ai'?'bandwidth':'focus';
    if (c.resources[c.role==='ai'?'integrity':'vitality']<=0||c.resources[energy]<cost) return alert('This character cannot take or pay for that action.');
    const skill=model.skills[c.role].find(x=>x.name===s.skill);
    if (skill) {setSkillRoll(c,skill,entry.name);Object.assign(declared,{slot,cost});}
    else if (confirm(entry.name+'\n'+(s.effect??s.description)+'\n\nUse '+slot+(cost?' and '+cost+' '+energy:'')+'?')) {
      c.resources[energy]-=cost;mark(c,slot);logEvent(displayName(c)+' · '+entry.name);save();renderSheet();
    }
  }
  function useShortcut(c,key) {
    const cut=key.indexOf(':'),kind=key.slice(0,cut),id=key.slice(cut+1);
    if (kind==='action') useKnownAction(c,availableActions(c).find(a=>a.id===id));
    if (kind==='skill') setSkillRoll(c,model.skills[c.role].find(s=>s.name===id));
    if (kind==='catalog') useKnownAction(c,model.catalog[Number(id)]);
    if (kind==='weapon') {const w=c.weapons.find(w=>w.id===id);if(w)setWeaponRoll(c,w);}
  }
  function bridgeClick(event) {
    const b=event.target.closest('[data-bridge]'),c=chosen();
    if (!b||!c) return;
    const action=b.dataset.bridge,key=b.dataset.key;
    if (action==='turn') mark(c,key,spent(c,key));
    else if (action==='pin') {
      const selected=byId('pin-choice').value,prior=Tactical.pins(c.pins);
      if (!prior.includes(selected)&&prior.length>=6) return alert('Remove a pin before adding another.');
      c.pins=prior.includes(selected)?prior.filter(k=>k!==selected):Tactical.pins([...prior,selected]);
    } else if (action==='use-pin'||action==='use-choice') return useShortcut(c,action==='use-pin'?key:byId('pin-choice').value);
    else if (action==='device-scan') return setSkillRoll(c,model.skills[c.role].find(s=>s.name===(c.role==='ai'?'Scan':'Engineering')));
    else {
      if (c.role!=='ai') return;
      const bay=c.shellBay=Tactical.bay(c.shellBay);
      const [id,index]=key.split(':'),s=Tactical.shells[id];
      if (!s) return;
      if (action==='install'&&!Object.hasOwn(bay.units,id)) {bay.units[id]=s.max;if(!bay.active)bay.active=id;}
      if (action==='deploy'&&Object.hasOwn(bay.units,id)) bay.active=id;
      if (action==='hull'&&Object.hasOwn(bay.units,id)) {
        const input=byId('hull-'+id);if (!input.reportValidity()||input.value==='') return;
        bay.units[id]=game.clamp(game.integer(input.value),0,s.max);
      }
      if (action==='shell-act') {
        if (bay.active!==id||!bay.units[id]||spent(c,'Operation')||!c.resources.integrity) return alert('A working, deployed shell and an available Operation are required.');
        const move=s.actions[Number(index)];
        if (move) {setSkillRoll(c,model.skills.ai.find(k=>k.name===move.skill),s.name+' · '+move.name);Object.assign(declared,{slot:'Operation',shell:id});}
        return;
      }
    }
    save();if(activeView==='characters')renderSheet();
  }
  function finishDeclared() {
    if (!declared) return '';
    const c=getById(declared.id);
    if (!c) throw new Error('Select a character for this check.');
    const energy=c.role==='ai'?'bandwidth':'focus';
    if (!c.resources[c.role==='ai'?'integrity':'vitality']&&(c.role==='ai'||declared.skill!=='Endure')) throw new Error('This character cannot make that check at zero health.');
    if (c.resources[energy]<(declared.cost??0)) throw new Error('There is insufficient '+energy+'.');
    if (declared.shell&&(c.shellBay.active!==declared.shell||!c.shellBay.units[declared.shell]||spent(c,'Operation'))) throw new Error('The shell or its Operation is unavailable.');
    c.resources[energy]-=declared.cost??0;mark(c,declared.slot);return '';
  }

  function renderPlayerHud() {
    const panel = byId('player-hud');
    const character = chosen();
    if (declared&&declared.id!==character?.id) {declared=null;rollLabel='';byId('dice-context').textContent='Roll at or below your target number.';updateDice();}
    panel.hidden = !character || ['rulebook','mission','atlas','shipyard','shop','compendium','contracts'].includes(activeView);
    if (panel.hidden) return;
    const previousSkill = byId('player-skill')?.value;
    const ai = character.role==='ai';
    const klass = classes.get(character.classId);
    const limits = game.limits(character,klass);
    const initiative=initOf(character);
    const resources = (ai?['integrity','bandwidth','trace']:['vitality','focus','confidence']).map(key=>
      '<div class="player-stat"><span>'+resourceLabels[key]+'</span><b>'+character.resources[key]+' / '+limits[key]+'</b>'+
      '<progress value="'+character.resources[key]+'" max="'+Math.max(1,limits[key])+'" aria-label="'+resourceLabels[key]+'"></progress></div>').join('');
    panel.innerHTML = '<div class="player-identity"><p class="compendium-kind">'+(overseer(character)?'OVERSEER · '+(ai?'AI core':'Operator')+' · '+(game.deployment(character)==='field'?'Field':'Station'):(ai?'AI · '+escape(character.mode)+' link':'OPERATOR'))+'</p>'+
      '<span class="player-form-avatar" aria-hidden="true">'+renderAppearance(character,{thumbnail:true,idPrefix:'hud-'+character.id})+'</span><h2>'+escape(displayName(character))+'</h2><p class="compendium-detail">'+escape(klass.name)+' · Level '+character.rank+'</p></div>'+
      '<div class="player-stats">'+resources+'</div><div class="player-hud-actions">'+
      '<label class="player-pick">Skill <select id="player-skill">'+options(model.skills[character.role].map(skill=>[skill.name,skill.name]),previousSkill)+'</select></label>'+
      '<button class="button primary small" type="button" data-player-action="skill">Set roll</button>'+
      '<button class="button small" type="button" data-player-action="bonus" title="Set selected skill with one Bonus Die">+ Die</button>'+
      '<button class="button small" type="button" data-player-action="penalty" title="Set selected skill with one Penalty Die">− Die</button>'+
      '<button class="button small" type="button" data-player-action="compendium">Skill Library</button>'+
      '<button class="button small" type="button" data-player-action="initiative">Roll initiative</button>'+
      (initiative?'<output class="player-initiative" aria-live="polite">Init '+initiative+'</output>':'')+'</div>'+turnTools(character);
  }

  function setSkillRoll(character,skill,actionName=skill?.name) {
    if (!skill) return;
    declared={id:character.id,skill:skill.name};
    
    field('attribute').value = AstariField.score(character,skill.attribute);
    field('training').value = character.skills[skill.name];
    for (const key of ['difficulty','bonuses','penalties','bonusDice','penaltyDice']) field(key).value = '0';
    field('opposed').checked = false;
    field('damageEnabled').checked = damagePresets.has(actionName);
    byId('weapon-select').value=damagePresets.has(actionName)?actionName:'';
    if(damagePresets.has(actionName))loadDamage(damagePresets.get(actionName));
    field('damageBonus').value = game.levelDamage(character.rank);
    rollLabel = displayName(character)+' · '+actionName;
    byId('dice-context').textContent = rollLabel;
    updateDice();
    location.hash = 'dice';
  }

  byId('mission-console').addEventListener('click',missionClick);

  byId('player-hud').addEventListener('click',event=>{
    if (event.target.closest('[data-bridge]')?.dataset.bridge) return bridgeClick(event);
    const button = event.target.closest('[data-player-action]');
    const character = chosen();
    if (!button || !character) return;
    if (button.dataset.playerAction==='initiative') {
      const current=turnOrder()[board.turn];
      rollInit(character);
      if(current)board.turn=Math.max(0,turnOrder().findIndex(c=>c.id===current.id));
      save();
      renderPlayerHud();
      byId('player-hud').querySelector('[data-player-action="initiative"]').focus();
    } else if (['skill','bonus','penalty'].includes(button.dataset.playerAction)) {
      const choice = model.skills[character.role].find(skill=>skill.name===byId('player-skill').value);
      setSkillRoll(character,choice);
      if (button.dataset.playerAction!=='skill') {field(button.dataset.playerAction+'Dice').value='1';updateDice();}
    } else {
      byId('compendium-category').value = character.role==='ai'?'ai-skills':'operator-skills';
      byId('compendium-search').value = '';
      renderCompendium();
      location.hash = 'compendium';
    }
  });

  updateDice();
  renderProfiles();
  setRoute(false);
})();

;
(()=>{
const groups=['Small Craft & Fighters','Escorts & Sub-Capital Ships','Capital Ships & Fleet Anchors','Auxiliary & Civilian Vessels'];
const hulls=[
 ['Interceptor / Fighter',0,22,8,9,'Short-range interception and fleet screening.'],['Bomber',0,28,10,12,'Strike craft with reinforced payload bays.'],['Gunship / Gunboat',0,34,12,14,'Close support and patrol across several zones.'],
 ['Corvette',1,42,15,17,'Picket duty, escort and fast patrol.'],['Frigate',1,55,20,22,'Multi-role convoy escort.'],['Destroyer',1,70,24,27,'Fleet scouting and concentrated forward fire.'],['Cruiser',1,95,30,34,'Independent long-range operations.'],
 ['Battlecruiser',2,125,36,42,'Fast capital escort and independent command.'],['Battleship',2,170,44,49,'Armored center of the battle line.'],['Carrier',2,150,48,52,'Launch, recovery and maintenance of embarked craft.'],['Dreadnought / Titan',2,235,60,68,'Fleet flagship with extensive command and reserve capacity.'],
 ['Freighter / Bulk Carrier',3,64,25,26,'Commercial cargo, fuel and bulk haulage.'],['Colony / Generation Ship',3,125,42,45,'Long-duration settlement and population transport.'],['Support / Repair Ship',3,86,32,36,'Medical aid, repair, replenishment and towing.']
];
const catalog=[["Coil turret", "Gunnery", 2, 2, 180, "Gunnery hit deals 4 Hull at Near."], ["Lance battery", "Gunnery", 3, 4, 350, "Gunnery hit deals 7 Hull at Far. Requires a turn to recharge."], ["Vector atlas", "Navigation", 1, 1, 90, "Gain +10 on one course plotting check per leg."], ["Deep-space sextant", "Navigation", 2, 2, 190, "Ignore a lost-beacon penalty when plotting a route."], ["Skip coil", "Hyperdrive", 2, 2, 200, "Jump one charted sector per charge. Recharge at port."], ["Horizon spindle", "Hyperdrive", 3, 4, 420, "Jump two charted sectors per charge. Recharge at port."], ["Flare lattice", "Point defense", 1, 1, 110, "Reaction once per scene. Give one incoming missile a penalty die."], ["Interceptor grid", "Point defense", 2, 3, 240, "Roll Gunnery as a Reaction to intercept an incoming missile."], ["Passenger salon", "Luxury", 1, 1, 80, "Host six guests. Gain +10 to the first onboard hospitality check per visit."], ["Garden habitat", "Luxury", 2, 1, 150, "Support twelve passengers during an extended voyage."], ["Trauma berth", "Medical", 2, 2, 160, "Once per scene, a successful Medicine check restores 3 Vitality to one passenger."], ["Salvage crane", "Utility", 2, 1, 125, "Recover one drifting cargo pod per Operation."], ["Signal mast", "Command", 1, 2, 145, "Extend Overwatch to a GM-designated relay within the scene."], ["Cargo cradle", "Storage", 1, 0, 55, "Secure four standard cargo pods."], ["Cryosample vault", "Science", 1, 1, 85, "Preserve up to four biological or mineral samples until delivery."], ["Probe dispenser", "Science", 2, 2, 130, "Once per leg, deploy a survey probe. A successful Scan or Science check identifies a safe approach."], ["Emergency bulkheads", "Survival", 2, 1, 155, "Once per encounter, reduce incoming Hull damage by 3. Record the reduced damage on the ship."], ["Rescue cradle", "Rescue", 1, 1, 95, "Recover an escape pod at Near on a successful Pilot or Remote Handling check."]].concat([['Flight console','Command',1,1,75,'Coordinate one flight station.'],['Maneuver cluster','Propulsion',1,1,85,'Operate thrusters during close handling.'],['Drive bank','Propulsion',2,2,170,'Sustain cruise propulsion.'],['Service reactor','Engineering',2,0,160,'Keep essential services running during a shutdown.'],['Hangar cell','Hangar',3,2,210,'Service and shelter an embarked small craft.']]);
hulls.push(...[["Packet Freighter",3,44,17,19,"Fast freight transfers and express mail between short-field ports."],["Ore Barge",3,82,33,30,"Reinforced holds for dense ore and clamp-on mining equipment."],["Heavy Lift Transport",3,108,39,43,"Oversized cargo and surface-to-orbit industrial lifts."],["Superfreighter",3,180,62,66,"Interstellar container lines and high-volume bulk trade."],["Fleet Tender",3,135,50,55,"Mobile maintenance, supplies and recovery for a fleet."],["Habitat Ark",3,220,76,80,"A moving city with long-duration habitation decks."],["Expedition Flagship",2,210,64,75,"Long-range survey command with science and relief capacity."],["Orbital Construction Yard",3,260,86,94,"A mobile heavy yard for fabrication and orbital assembly."]]);
catalog.push(...[["Soft-dock collar","Port services",1,0,65,"Dock two compatible ships without spending a maneuver in calm space."],["Container carousel","Storage",2,1,145,"Unload up to eight standard pods in one port shift."],["Vacuum grain hold","Storage",2,0,120,"Keep twenty tonnes of dry provisions fresh for one voyage."],["Refrigerated hold","Storage",2,2,175,"Keep four cold-chain loads viable through one month of transit."],["Contour landing legs","Propulsion",2,0,140,"Ignore a single landing penalty from uneven ground per approach."],["Tidal thrusters","Propulsion",2,2,205,"Gain +10 to one Pilot check per scene to hold position near a moon."],["Glide sail","Propulsion",3,0,225,"Complete one quiet in-system transfer under sail per leg."],["Mass trim gyros","Engineering",1,1,150,"Cancel one cargo-imbalance penalty per scene."],["Radiator orchard","Engineering",2,1,155,"Vent one heat complication during a full quiet turn."],["Battery spine","Engineering",2,0,200,"Supply one installed module drawing up to two power during an outage for one turn."],["Pressure shutters","Survival",1,0,100,"Seal one breached compartment as a Reaction once per scene."],["Storm shelter","Survival",2,1,185,"Shelter six occupants from one radiation storm per leg."],["Lifeboat rack","Rescue",2,0,165,"Launch two independent four-seat lifeboats in one Action."],["Recovery net","Rescue",2,1,140,"Retrieve two drifting suited crew at Near on a successful Pilot check."],["Triage theater","Medical",3,3,315,"Give a medic +10 to stabilize up to two patients during one shipboard scene."],["Isolation ward","Medical",2,1,220,"Hold four patients in separately pressurized beds for a voyage."],["Mineral spectrometer","Science",1,1,155,"A successful Science check identifies the richest accessible vein in a surveyed rock."],["Gravity interferometer","Science",2,2,240,"Once per leg, identify the direction of an unseen massive body on a Scan success."],["Debris microscope","Science",1,1,130,"Date a recovered shard and identify its parent-world material after one hour."],["Beacon loom","Navigation",1,1,135,"Lay three linked navigation buoys. Retracing this marked corridor gains +10."],["Occultation clock","Navigation",1,1,165,"Once per leg, fix position without transmitting when two cataloged stars are visible."],["Slipstream brake","Hyperdrive",2,3,285,"Once per jump, bring the ship out one charted waypoint early."],["Relay repeater","Command",1,1,130,"Relay an Overseer feed across one intervening friendly station."],["Survey mosaic","Command",2,2,230,"Combine two allied sensor feeds. Give one ally +10 to Notice on the next scene check."],["Interpreter booth","Command",1,1,105,"Give +10 to the first Protocol check with a recorded dialect per visit."],["Launch cradle","Hangar",2,1,165,"Ready one carried small craft for launch in a single Operation."],["Tow saddle","Utility",2,1,190,"Tow one disabled craft of the same hull group or smaller at slow speed."],["Regolith scoop","Mining",2,2,180,"Collect two loads of loose surface ore per work shift."],["Assay press","Mining",2,1,200,"Certify one mineral load at port without an outside assay fee."],["Habitat printer","Terraforming",3,3,340,"Assemble one sealed four-person shelter from a cargo pod of feedstock per day."],["Dew condenser","Terraforming",2,1,125,"Supply drinking water to eight crew daily in a humid atmosphere."],["Archive crypt","Intelligence",1,1,220,"Preserve a sealed mission log through a power loss and authenticate it at port."],["Passive listening dome","Intelligence",2,2,255,"Gain +10 on one Scan or Sensor Fusion check per scene while radio-silent."],["Decoy buoy rack","Point defense",2,1,205,"Once per scene, give one tracking attempt against the ship a penalty die."],["Escort projector","Point defense",3,3,310,"Once per scene, extend an existing defensive screen to one adjacent escort."],["Garden galley","Habitation",1,1,95,"Provide fresh meals to six crew for one leg without spending packaged provisions."],["Phase-memory sextant","Navigation",2,2,380,"Once per voyage, recover a previously traveled course from the ship\u2019s own wake after the route log is lost."],["Echo cistern","Science",3,3,410,"Once per leg, record an anomalous transit and replay a single instrument reading at a safe harbor."],["Patchwork winch","Utility",1,0,70,"Recover one secured cargo pallet during a quiet work shift."],["Armored signal room","Intelligence",3,2,300,"Once per scene, preserve a single allied communications feed through a damaging hit."]]);
const stockGrades={"Patchwork winch":"Crude","Soft-dock collar":"Crude","Vacuum grain hold":"Crude","Regolith scoop":"Crude","Cargo cradle":"Crude","Knife":"Crude","Hardline Spool":"Crude","Mag Tether":"Crude","Archive crypt":"Rare","Gravity interferometer":"Rare","Occultation clock":"Rare","Slipstream brake":"Rare","Isolation ward":"Rare","Deep-space sextant":"Rare","Horizon spindle":"Rare","Cryosample vault":"Rare","Pocket Core":"Rare","Channel Focus":"Rare","Smart Optic":"Rare","Armored signal room":"Military","Passive listening dome":"Military","Escort projector":"Military","Decoy buoy rack":"Military","Interceptor grid":"Military","Lance battery":"Military","Survey mosaic":"Military","Powered Plate":"Military","Gauss Rifle":"Military","Breacher Shotgun":"Military","Marksman Rifle":"Military","Phase-memory sextant":"Archeo-tech","Echo cistern":"Archeo-tech"};
catalog.push(...[["Prism turret", "Gunnery", 2, 3, 240, "A Gunnery hit deals 5 Hull at Near. Once per scene illuminate the contact for one allied shot."], ["Wake mortar", "Gunnery", 3, 3, 315, "A Gunnery hit deals 6 Hull at Far against a tracked contact. Recharge for one round."], ["Laminate prow", "Armor", 3, 0, 260, "Once per scene reduce a frontal hit by 3 Hull."], ["Spall curtains", "Armor", 2, 0, 145, "After a breach protect one occupied compartment from secondary debris."], ["Cleanroom bay", "Compartments", 2, 2, 190, "Preserve four delicate samples through a contaminated landing."], ["Rotating bunk drum", "Compartments", 3, 2, 210, "Provide eight berths with local gravity during transit."], ["Pulsar correlator", "Navigation", 2, 2, 220, "On Navigation success recover a bearing after a jump without a local beacon."], ["Shoal sounder", "Navigation", 1, 1, 150, "Once per leg map one debris-free lane through a ring."], ["Cold gas outrigger", "Drive", 2, 1, 175, "Once per scene make one positioning maneuver while the main drive is offline."], ["Dockside vector vanes", "Drive", 1, 1, 115, "Cancel one penalty for a crosswind landing on a prepared pad."], ["Backup core cradle", "AI", 2, 2, 260, "Keep one consenting AI conscious through loss of main power for three rounds."], ["Cooperative pilot bus", "AI", 2, 2, 235, "Once per scene let one AI assist a piloting roll from another station."], ["Horizon photometer", "Science", 1, 1, 160, "Identify one eclipsing body during a quiet survey turn."], ["Mantle sampler", "Science", 2, 2, 215, "Recover one preserved sample from a broken planetary crust per shift."], ["Rescue vestibule", "Recovery", 2, 1, 180, "Cycle four evacuees through quarantine in one Operation."], ["Drift basket", "Recovery", 1, 1, 120, "Recover one incapacitated suited traveler at Near on Pilot success."], ["Bonded strongroom", "Storage", 2, 1, 205, "Secure six cargo units and record each opening with an authenticated log."], ["Modular tank farm", "Storage", 3, 1, 190, "Carry four isolated liquid loads and unload one per Operation."], ["Hull printer gantry", "Tools", 3, 3, 285, "During a port shift restore 15 module condition using one cargo unit of feedstock."], ["Spare parts carousel", "Tools", 2, 1, 165, "Once per leg retrieve a standard replacement seal during one Action."], ["Silent semaphore", "Signals", 1, 1, 145, "Send a visible ten-word message to a line-of-sight ship during radio silence."], ["Wideband choir", "Signals", 2, 2, 205, "Once per scene relay one Overseer instruction simultaneously to four friendly ships."], ["Blackstart turbine", "Power", 3, 1, 265, "Restart one offline ship system during a full quiet round once per leg."], ["Suspension berths", "Medical", 3, 2, 245, "Keep two stabilized patients under observation throughout a long jump."], ["Sixfold Orrery", "Navigation", 2, 2, 1120, "Antari relic. Once per voyage reveal one safe approach and one exit from an unmapped system."], ["Asmodi Crown Array", "Gunnery", 4, 5, 1780, "Antari relic. On a Gunnery hit deal 12 Hull at Far and ignore 3 Armor. Recharge for two rounds."], ["Sylene's Silver Carapace", "Armor", 3, 3, 1410, "Antari relic. Once per scene intercept 8 Hull damage to an adjacent allied vessel."], ["Abode Oracle Seat", "AI", 2, 3, 1360, "Antari relic. Once per job a willing AI may operate two stations in the same round."], ["Ataros Sunwell", "Power", 4, 2, 1690, "Antari relic. Once per scene supply 8 emergency power for two rounds."], ["The White Passage", "Drive", 3, 4, 1620, "Antari relic. Once per voyage retrace a completed jump even after all route records are lost."], ["Owen's Harbor Gate", "Recovery", 3, 3, 1400, "Antari relic. Once per scene recover a willing disabled small craft at Near directly into a free hangar."], ["Luyra's Folded Hall", "Compartments", 2, 2, 1180, "Antari relic. Shelter twenty evacuees in a two-block enclosure for a voyage."], ["Omi Memory Tide", "Science", 2, 3, 1240, "Antari relic. Once per leg replay the last three readings from one lost probe."], ["Wahlace Living Foundry", "Tools", 3, 4, 1520, "Antari relic. Once per job rebuild one disabled ordinary module to 75 condition during a port shift."], ["The Sixth Choir", "Signals", 2, 3, 1300, "Antari relic. Once per voyage sustain a ten-minute voice link to a known friendly station across one jump."], ["Golden Sleep Gallery", "Medical", 3, 2, 1250, "Antari relic. Stabilize six injured crew at once and sustain them for one leg."]]);
Object.assign(stockGrades,{"Prism turret": "Crude", "Wake mortar": "Regular", "Laminate prow": "Rare", "Spall curtains": "Military", "Cleanroom bay": "Crude", "Rotating bunk drum": "Regular", "Pulsar correlator": "Rare", "Shoal sounder": "Military", "Cold gas outrigger": "Crude", "Dockside vector vanes": "Regular", "Backup core cradle": "Rare", "Cooperative pilot bus": "Military", "Horizon photometer": "Crude", "Mantle sampler": "Regular", "Rescue vestibule": "Rare", "Drift basket": "Military", "Bonded strongroom": "Crude", "Modular tank farm": "Regular", "Hull printer gantry": "Rare", "Spare parts carousel": "Military", "Silent semaphore": "Crude", "Wideband choir": "Regular", "Blackstart turbine": "Rare", "Suspension berths": "Military", "Sixfold Orrery": "Archeo-tech", "Asmodi Crown Array": "Archeo-tech", "Sylene's Silver Carapace": "Archeo-tech", "Abode Oracle Seat": "Archeo-tech", "Ataros Sunwell": "Archeo-tech", "The White Passage": "Archeo-tech", "Owen's Harbor Gate": "Archeo-tech", "Luyra's Folded Hall": "Archeo-tech", "Omi Memory Tide": "Archeo-tech", "Wahlace Living Foundry": "Archeo-tech", "The Sixth Choir": "Archeo-tech", "Golden Sleep Gallery": "Archeo-tech"});
catalog.push(...[["Dockhand pallet gantry","Storage",2,2,245,"As an Operation, transfer two standard cargo pallets across an adjacent dock without outside lifting gear."],["Pressurized freight lock","Storage",2,1,260,"Cycle one sealed pallet between unequal-pressure compartments each turn while keeping both sides habitable."],["Ore sorter drum","Utility",3,2,285,"Once per travel leg, separate one bulk ore load into usable stock and waste before unloading."],["Spare keel magazine","Storage",2,0,220,"Carry two sealed repair kits. Crew can retrieve either kit as a Bonus Action in this section."],["Tugline recovery drum","Rescue",2,2,270,"With a successful Pilot check, draw one willing drifting light craft from Near to docking range."],["Emergency refuge pod","Survival",3,1,310,"Shelter four passengers for one scene after the host compartment loses atmosphere."],["Waste heat exchanger","Utility",2,1,255,"Once per scene, vent one environmental heat penalty from a connected work compartment."],["Yard battery cart","Utility",2,1,240,"Once per job, keep one utility fitting working for one round after a local power loss."],["Survey spindle","Navigation",2,2,280,"During one approach per leg, identify the safest of two cargo lanes on a successful Navigation check."],["Beacon calibration bench","Navigation",1,2,225,"Once per leg, recalibrate one friendly beacon and remove its drift penalty from the next course check."],["Service collar array","Utility",2,1,265,"Dock to one compatible maintenance port. One adjacent crew member can transfer without an EVA check."],["Pipe inspection crawler bay","Science",2,2,235,"Once per scene, inspect one inaccessible service conduit and return a view of its first obstruction."],["Spectral assay cabinet","Science",2,2,275,"Once per leg, compare an unknown cargo sample to the ship manifest and flag a material mismatch."],["Field sterilizer berth","Medical",2,2,280,"Once per scene, prepare a clean berth so one Medicine test can ignore a contamination penalty."],["Stretcher rail loop","Rescue",2,1,225,"As an Operation, move one patient from an adjacent accessible compartment to this section."],["Crew briefing projector","Command",1,1,205,"Once per scene, send a verified deck plan to three linked allies. Each can identify the same marked exit."],["Traffic translator rack","Command",2,2,260,"Once per approach, decode a cooperative port’s cargo signals and identify its current berth assignment."],["Frostline grow locker","Survival",2,1,245,"Sustain fresh rations for two passengers during one travel leg while the locker remains online."],["Quarry floodlight boom","Utility",1,1,190,"As an Operation, light one Near exterior work zone. Nearby crew can ignore darkness when inspecting it."],["Workboat saddle","Rescue",3,2,335,"Carry one light workboat externally. Launch or recover it as an Operation while the host ship is stationary."]]);
Object.assign(stockGrades,{"Dockhand pallet gantry":"Industrial","Pressurized freight lock":"Industrial","Ore sorter drum":"Industrial","Spare keel magazine":"Industrial","Tugline recovery drum":"Industrial","Emergency refuge pod":"Industrial","Waste heat exchanger":"Industrial","Yard battery cart":"Industrial","Survey spindle":"Industrial","Beacon calibration bench":"Industrial","Service collar array":"Industrial","Pipe inspection crawler bay":"Industrial","Spectral assay cabinet":"Industrial","Field sterilizer berth":"Industrial","Stretcher rail loop":"Industrial","Crew briefing projector":"Industrial","Traffic translator rack":"Industrial","Frostline grow locker":"Industrial","Quarry floodlight boom":"Industrial","Workboat saddle":"Industrial"});
const qualityGrades=['Crude','Regular','Rare','Industrial','Military','Archeo-tech'];
function qualityOf(q){if(q==null||q==='')return 'Regular';if(!qualityGrades.includes(q))throw Error('Unknown equipment grade.');return q}
function gradePrice(base,q){return Math.round(base*[.6,1,1.5,1.85,2.25,4][qualityGrades.indexOf(qualityOf(q))])}
function wearAt(q){return [35,25,20,17,15,10][qualityGrades.indexOf(qualityOf(q))]}
const fitBonus=q=>[0,5,10,12,15,20][qualityGrades.indexOf(q)];
const fitBenefit=q=>'Once per scene, add +'+fitBonus(q)+' to one crew test made with this online module. Only one fitting bonus applies per test.';
const permitted=name=>stockGrades[name]==='Archeo-tech'?['Archeo-tech']:qualityGrades.slice(0,-1);
const normalizeFitGrade=(name,q)=>permitted(name).length===1?'Archeo-tech':qualityOf(q)==='Archeo-tech'?'Military':qualityOf(q);
const refitLimit=h=>Math.min(6,2+Math.floor(h[3]/16));
const hullMax=(h,d)=>h[2]+(d.reinforcement||0)*Math.ceil(h[2]/10);
function resizeHull(d,h,nh){
 const damage=hullMax(h,d)-d.integrity;d.reinforcement=Math.min(d.reinforcement,refitLimit(nh));d.extra=Math.min(d.extra,Math.ceil(nh[3]/4));
 let blocks=0,power=0;const bays=bayNames[nh[1]],keep=[];
 for(const f of d.fittings){const m=catalog.find(x=>x[0]===f.module);
  if(blocks+m[2]>nh[3]+d.extra||power+m[3]+f.tier-1>nh[4]+d.extra){d.storage.push(f);continue}
  blocks+=m[2];power+=m[3]+f.tier-1;
  if(!bays.includes(f.section))f.section=bays[Math.min(bays.length-1,Math.max(0,bayNames[h[1]].indexOf(f.section)))];keep.push(f)}
 d.fittings=keep;d.hull=nh[0];d.integrity=Math.max(0,hullMax(nh,d)-damage)
}
function orderDetails(d,h){
 const num=(v,min,max,label)=>{const n=v??0;if(!Number.isSafeInteger(n)||n<min||n>max)throw Error('Enter '+label+' from '+min+' to '+max+'.');return n};
 const custom=d.custom===true,extra=num(d.extra,0,custom?Math.ceil(h[3]/4):0,'extra blocks');
 return {custom,extra,reinforcement:num(d.reinforcement,0,refitLimit(h),'reinforcement ranks'),wallet:num(d.wallet,0,99999999,'ship credits'),paid:num(d.paid,0,99999999,'paid credits')};
}
function quote(d,h){
 const hull=h[2]*42+h[3]*55+h[4]*30,fee=(d.custom?Math.ceil(hull*.15)+d.extra*210:0)+(d.reinforcement||0)*Math.ceil(hull*.08);
 const fittings=d.fittings.concat(d.storage||[]).reduce((a,f)=>{const m=catalog.find(m=>m[0]===f.module);if(stockGrades[f.module]==='Archeo-tech')return a;return a+gradePrice(m[4],f.quality)+(f.tier-1)*Math.max(20,Math.ceil(m[4]*.25))},0);
 return {hull,fee,fittings,total:hull+fee+fittings};
}
function groupedModules(current,opt){
 const categories=[...new Set(catalog.map(m=>m[1]))].sort();
 return categories.map(group=>'<optgroup label="'+escapeShip(group)+'">'+catalog.flatMap((m,i)=>m[1]===group&&stockGrades[m[0]]!=='Archeo-tech'?[opt(i,current,m[0]+' · '+m[2]+' blocks / '+m[3]+' power')]:[]).join('')+'</optgroup>').join('');
}
function orderView(d,h,editable,button){
 const q=quote(d,h),due=Math.max(0,q.total-d.paid),dis=editable?'':' disabled',limit=Math.ceil(h[3]/4);
 return '<section class="sd-order"><div><h3>Commissioning quote</h3><label><input type="checkbox" data-field="custom" '+(d.custom?'checked':'')+dis+'> Custom build</label><p>A custom frame permits up to '+limit+' extra blocks. Each adds one power capacity. Choose the ship’s appearance in Ship record.</p>'+
 (d.custom?'<label>Extra blocks <input type="number" data-field="extra" min="0" max="'+limit+'" value="'+d.extra+'"'+dis+'></label>':'')+
 '<dl><dt>Hull</dt><dd>'+q.hull+' Cr</dd><dt>Custom engineering</dt><dd>'+q.fee+' Cr</dd><dt>Installed modules and upgrades</dt><dd>'+q.fittings+' Cr</dd><dt>Total design price</dt><dd>'+q.total+' Cr</dd><dt>Previously paid</dt><dd>'+d.paid+' Cr</dd><dt>Balance due</dt><dd>'+due+' Cr</dd></dl></div>'+
 '<div><h3>Ship wallet</h3><p class="sd-balance">'+d.wallet.toLocaleString()+' Cr</p><p>Record the funds assigned to this vessel. Editing a design is free. Commissioning applies prior payments toward the current quote.</p>'+
 (editable?'<label>Credit amount <input type="number" min="1" step="1" data-amount placeholder="0"></label><div>'+button('yardCredit','Deposit')+button('yardDebit','Withdraw')+'</div>'+button('commission',d.paid?'Pay refit balance':'Commission ship',due?'':'disabled'):'')+'</div></section>';
}
function reserveView(d,h,editable,button){
 return '<section class="sd-order"><div><h3>Hull reinforcement</h3><p>Rank '+d.reinforcement+' / '+refitLimit(h)+' · +'+Math.ceil(h[2]/10)+' maximum Hull per rank · '+Math.ceil((h[2]*42+h[3]*55+h[4]*30)*.08)+' Cr per rank.</p>'+(editable?button('reinforce','Reinforce hull',d.reinforcement>=refitLimit(h)?'disabled':''):'')+'</div><div><h3>Reserve bay</h3><p>Stored fittings use no blocks or power. Select a section to reinstall one.</p>'+d.storage.map((f,i)=>'<div>'+escapeShip(f.module)+' · '+escapeShip(f.quality)+' · '+f.condition+'% '+(editable?button('restore','Fit here','data-i="'+i+'"'):'')+'</div>').join('')+'</div></section>'
}
function moduleInfo(m,q,capacity){
 const available=capacity?'<p class="fit-capacity">'+(m[2]<=capacity[0]&&m[3]<=capacity[1]?'Fits this hull':'Exceeds available capacity')+' · '+capacity[0]+' blocks and '+capacity[1]+' power available.</p>':'';
 return '<div class="module-info">'+stockIllustration(m[1],'gear',true)+'<div><small>'+escapeShip(m[1])+' · '+escapeShip(q)+'</small><h4>'+escapeShip(m[0])+'</h4>'+effectMarkup(m[5])+guideMarkup(componentGuide(m),'Component operation')+'<div class="fit-specs"><span>'+m[2]+' blocks</span><span>'+m[3]+' power</span><span>'+(q==='Archeo-tech'?'Recovery only':gradePrice(m[4],q)+' Cr')+'</span></div><dl class="part-spec"><dt>Condition loss</dt><dd>'+wearAt(q)+'% per damage step</dd><dt>Crew benefit</dt><dd>'+escapeShip(fitBenefit(q))+'</dd></dl>'+available+'</div></div>';
}
function marketView(open,category,grade,button,opt){
 const groups=[...new Set(catalog.map(m=>m[1]))].sort();
 if(!open)return '<section class="sd-market">'+button('catalog','Browse module compendium','aria-expanded="false"')+'</section>';
 const list=catalog.filter(m=>!category||m[1]===category).slice().sort((a,b)=>a[1].localeCompare(b[1])||a[0].localeCompare(b[0]));
 return '<section class="sd-market">'+button('catalog','Close module compendium','aria-expanded="true"')+'<label>Department<select data-field="marketCategory">'+opt('',category,'All departments')+groups.map(g=>opt(g,category)).join('')+'</select></label><div class="sd-market-grid">'+list.map(m=>{
  const q=stockGrades[m[0]]||'Regular';
  return '<article>'+moduleInfo(m,q)+ (q==='Archeo-tech'?'':'<details><summary>Compare fitting grades</summary><table><thead><tr><th>Grade</th><th>Price</th><th>Wear</th><th>Bonus</th></tr></thead><tbody>'+permitted(m[0]).map(g=>'<tr><th>'+escapeShip(g)+'</th><td>'+gradePrice(m[4],g)+' Cr</td><td>'+wearAt(g)+'%</td><td>+'+fitBonus(g)+'</td></tr>').join('')+'</tbody></table></details>')+'</article>';
 }).join('')+'</div></section>';
}

const bayNames=[['Cockpit','Nose','Wings','Fuselage','Engines'],['Bridge','Forward array','Port battery','Starboard battery','Engineering','Mission deck'],['Command bridge','Fore battery','Port array','Starboard array','Reactor deck','Drive section','Hangar','Mission deck'],['Bridge','Cargo spine','Engineering','Drive section','Service bay','Habitat']];
const escapeShip=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bayPurpose={
 'Cockpit':'Flight controls, crew stations and pilot communications.', 'Nose':'Forward sensors, targeting and approach equipment.', 'Wings':'Maneuvering surfaces, external pods and point defense.', 'Fuselage':'Central structure, mission equipment and crew support.', 'Engines':'Thrusters, drive coils and power distribution.',
 'Bridge':'Navigation, signals and ship command.', 'Forward array':'Bow instruments, scanners and forward-facing mounts.', 'Port battery':'Port-side weapon, defense and sensor mounts.', 'Starboard battery':'Starboard weapon, defense and sensor mounts.', 'Engineering':'Power conversion, ship maintenance and thermal control.', 'Mission deck':'Configurable space for science, rescue, cargo or hospitality.',
 'Command bridge':'Flag coordination, sensors and communications.', 'Fore battery':'Forward mounts and tracking equipment.', 'Port array':'Port-side systems and defensive coverage.', 'Starboard array':'Starboard systems and defensive coverage.', 'Reactor deck':'Power distribution, redundancy and auxiliary systems.', 'Drive section':'Propulsion, steering and hyperspace equipment.', 'Hangar':'Launch, recovery and servicing of carried craft.',
 'Cargo spine':'Main holds and transfer equipment.', 'Service bay':'Tow, salvage, medical and repair equipment.', 'Habitat':'Life support, passenger accommodation and long-duration supplies.'};
const deckLayouts=[
 [[73,50],[90,50],[44,23],[48,50],[17,50]],
 [[74,50],[90,50],[52,23],[52,77],[20,50],[51,50]],
 [[73,50],[90,50],[46,20],[46,80],[30,50],[12,50],[52,50],[71,76]],
 [[78,50],[55,50],[32,50],[13,50],[45,22],[60,78]]
];
/* Hull outlines and bays use the same dorsal projection, bow to starboard on the drawing. */
function deckImage(h) {
 const g=h[1],variant=hulls.indexOf(h),tint=['#245264','#295d6b','#315366','#2a5663'][g];
 const profiles=[
 '45,100 87,92 133,46 201,35 212,55 238,82 317,91 376,108 396,119 374,132 317,149 238,158 212,185 201,205 133,194 87,148 45,140',
 '24,100 79,95 102,66 193,48 255,67 283,85 345,96 398,120 345,144 283,155 255,173 193,192 102,174 79,145 24,140',
 '20,83 78,80 99,54 252,38 300,62 313,78 364,88 404,112 404,128 364,152 313,162 300,178 252,202 99,186 78,160 20,157',
 '24,88 65,84 80,63 137,51 240,46 264,67 299,76 366,92 395,107 395,133 366,148 299,164 264,173 240,194 137,189 80,177 65,156 24,152'];
 const polygon='<polygon points="'+profiles[g]+'" fill="url(#deck)" stroke="#79cbd5" stroke-width=".9"/>';
 let plates='';for(let j=0;j<2;j++){const y=j?150:58;
 for(let i=0;i<3+g;i++){const x=74+i*36;plates+='<path d="M'+x+' '+y+'h30l5 6v20h-35z" fill="'+(i%3===variant%3?tint:'#102c3c')+'" stroke="#538997" stroke-width=".6"/><path d="M'+(x+5)+' '+(y+7)+'h19m-18 4h16" stroke="#83c3ce" stroke-width=".5"/>'}
 plates+='<g transform="translate(30 '+(j?147:65)+')"><path d="M0 0l14 -8h48l9 8v24l-9 7h-48L0 24z" fill="#102c3d" stroke="#79cbd5" stroke-width=".8"/><path d="M3 3h9v18H3z" fill="#95d3dd"/><path d="M19 -6v33m7-33v33m8-33v34" stroke="#375f72" stroke-width="1"/></g>';}
 const struts='<path d="M57 119h312m-269-24 62-18 99 13 32 13m-193 42 62 18 99-13 32-13" fill="none" stroke="#5d9fad" stroke-width=".7"/>';
 const cockpit='<path d="M291 107l24 -7 24 12v16l-24 11-24-7z" fill="#284350" stroke="#88a8ad" stroke-width="2"/><path d="M314 103v33m-18-16h37" stroke="#83b8c3" opacity=".65"/>';
 const grid='<defs><pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#224050" stroke-width=".55"/></pattern><linearGradient id="deck" x2="0" y2="1"><stop stop-color="#173b4d" stop-opacity=".7"/><stop offset=".53" stop-color="#244858" stop-opacity=".5"/><stop offset="1" stop-color="#0a1e2d" stop-opacity=".8"/></linearGradient></defs>';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240">'+grid+'<rect width="420" height="240" fill="#101d29"/><rect width="420" height="240" fill="url(#grid)"/>'+polygon+struts+plates+cockpit+'</svg>');
}
function blockView(bays,h,d,active){
 return bays.map((bay,i)=>{
  const [x,y]=deckLayouts[h[1]][i];
  const bayFittings=d.fittings.filter(f=>f.section===bay),condition=bayFittings.length?Math.min(...bayFittings.map(f=>f.condition)):null;
  const fittings=bayFittings.map(f=>f.module+' / '+f.condition+'% condition');
  const name=escapeShip((i+1)+'. '+bay+' · '+(fittings.join(', ')||'Empty'));
  return '<button type="button" class="sd-section-marker" data-diagnostic-state="'+(condition===0?'offline':condition!=null&&condition<100?'alert':condition==null?'empty':'nominal')+'" style="left:'+x+'%;top:'+y+'%" data-ship="bay" data-bay="'+escapeShip(bay)+'" aria-label="'+name+'" title="'+name+'" aria-pressed="'+(bay===active)+'">'+(i+1)+'</button>';
 }).join('');
}


function combatState(raw, fittings) {
  if (!raw || typeof raw !== 'object') return {};
  const round = Number(raw.round);
  if (!Number.isSafeInteger(round) || round < 1) throw Error('Invalid ship combat round.');
  const names = list => Array.isArray(list) ? list.filter(v=>typeof v==='string').slice(0,200).map(v=>v.trim().slice(0,60)) : [];
  const orders = Array.isArray(raw.orders) ? raw.orders.slice(0,200).map(o=>{
    if (!o || !Number.isInteger(o.index) || !fittings[o.index] || !['operate','repair'].includes(o.job) || typeof o.caller!=='string') throw Error('Invalid crew order.');
    return {index:o.index, job:o.job, caller:o.caller.trim().slice(0,60)};
  }) : [];
  return {combat:{active:raw.active===true, round, orders, called:names(raw.called),
    acted:names(raw.acted), log:Array.isArray(raw.log)?raw.log.filter(v=>typeof v==='string').slice(-30).map(v=>v.slice(0,400)):[]}};
}
function combatBoard(d, editable, button) {
  const c=d.combat, active=c?.active, E=escapeShip;
  const parts=d.fittings.map((f,i)=>'<option value="'+i+'">'+E(f.section+' · '+f.module+' · '+f.condition+'%')+'</option>').join('');
  const orders=(c?.orders||[]).map(o=>{
    const f=d.fittings[o.index],spec=catalog.find(m=>m[0]===f.module);
    return '<li><strong>'+E(f.module)+'</strong> · '+E(f.section)+'<p>'+E(o.caller)+' called for '+(o.job==='repair'?'a repair. Roll Engineering.':'operation. '+spec[5])+'</p>'+
      (editable?button('combatPass','Record success','data-i="'+o.index+'"')+button('combatFail','Record failure','data-i="'+o.index+'"'):'')+'</li>';
  }).join('');
  return '<section class="sd-mods ship-combat"><header><h3>Ship combat</h3>'+(active?'<b>Round '+c.round+'</b>':'')+'</header>'+
    (!active?'<p>Coordinate at the stations to operate fittings and bring damaged components online.</p>'+(editable?button('combatStart','Begin encounter'):''):
    '<p>One crew member calls the job with a Bonus Action. A different crew member spends an Action to resolve it. Use the character sheet for any roll.</p>'+
    (editable?'<label>Acting crew member<input data-crew-name maxlength="60" placeholder="Character name or callsign"></label>':'')+
    (editable&&parts?'<div class="crew-order"><label>Installed component<select data-crew-part>'+parts+'</select></label><label>Job<select data-crew-job><option value="operate">Operate</option><option value="repair">Repair +25% condition</option></select></label>'+button('combatCall','Call job')+'</div>':'')+
    (!parts?'<p>This ship has no fittings. End the encounter to install a component.</p>':'')+
    (orders?'<h4>Awaiting a second crew member</h4><ul class="crew-orders">'+orders+'</ul>':'<p>No open crew orders.</p>')+
    (editable?'<details><summary>Record an incoming hit</summary><div class="crew-order"><label>Final Hull damage<input type="number" min="0" max="9999" step="1" data-hit-hull></label><label>Affected component<select data-hit-part><option value="">Hull only</option>'+parts+'</select></label>'+button('combatHit','Apply hit')+'</div></details><div class="crew-turn">'+button('combatRound','Next round')+button('combatEnd','End encounter')+'</div>':''))+
    (c?.log.length?'<details><summary>Combat log</summary><ol>'+c.log.slice().reverse().map(v=>'<li>'+E(v)+'</li>').join('')+'</ol></details>':'')+'</section>';
}
function combatAction(d, key, el, root) {
  if (key==='combatStart') {
    if (d.combat?.active) throw Error('This encounter is already active.');
    d.combat={active:true,round:1,orders:[],called:[],acted:[],log:['Round 1 · Encounter began.']};
    return;
  }
  const c=d.combat;
  if (!c?.active) throw Error('Begin a ship encounter first.');
  const note=message=>{c.log.push('Round '+c.round+' · '+message);c.log=c.log.slice(-30);};
  const value=selector=>root.querySelector(selector)?.value.trim()||'';
  if (key==='combatRound'||key==='combatEnd') {
    const ended=key==='combatEnd';
    note((ended?'Encounter ended.':'Round closed.')+(c.orders.length?' Unfinished orders expired.':''));
    c.orders=[];c.called=[];c.acted=[];
    if (ended)c.active=false;else c.round++;
    return;
  }
  const part=(raw)=>{
    if (!/^\d+$/.test(raw)||!d.fittings[Number(raw)])throw Error('Choose an installed component.');
    return d.fittings[Number(raw)];
  };
  if (key==='combatHit') {
    const amount=value('[data-hit-hull]'),n=Number(amount),idx=value('[data-hit-part]');
    if (!/^\d+$/.test(amount)||n>9999||(!n&&idx===''))throw Error('Enter final Hull damage, or enter 0 and select a component.');
    const fit=idx===''?null:part(idx),before=d.integrity;
    d.integrity=Math.max(0,d.integrity-n);
    if(fit)fit.condition=Math.max(0,fit.condition-wearAt(fit.quality));
    note('Incoming hit. Lost '+(before-d.integrity)+' Hull.'+(fit?' '+fit.module+' at '+fit.condition+'%.':''));
    return;
  }
  const crew=value('[data-crew-name]').replace(/\s+/g,' ').slice(0,60);
  if(!crew)throw Error('Enter the acting crew member’s name.');
  const id=crew.toLowerCase();
  if(key==='combatCall'){
    const raw=value('[data-crew-part]'),f=part(raw),index=Number(raw),job=value('[data-crew-job]');
    if (!['operate','repair'].includes(job))throw Error('Select a valid job.');
    if(c.called.includes(id))throw Error(crew+' has already called a job this round.');
    if(c.orders.some(o=>o.index===index))throw Error('This component already has an open order.');
    if(job==='repair'&&f.condition===100)throw Error('This component is at full condition.');
    if(job==='operate'&&!d.integrity)throw Error('A disabled ship cannot operate a component.');
    if(job==='operate'&&!f.condition)throw Error('This component is offline. Call a repair first.');
    c.called.push(id);c.orders.push({index,job,caller:crew});note(crew+' called to '+job+' '+f.module+' in '+f.section+'.');return;
  }
  const f=part(el.dataset.i),index=Number(el.dataset.i),order=c.orders.find(o=>o.index===index);
  if(!order)throw Error('That order is no longer open.');
  if(order.caller.toLowerCase()===id)throw Error('A different crew member must complete the order.');
  if(c.acted.includes(id))throw Error(crew+' has already spent a station Action this round.');
  if(order.job==='operate'&&!d.integrity)throw Error('A disabled ship cannot operate a component.');
  if(order.job==='operate'&&!f.condition)throw Error('The component went offline. Call a repair next round.');
  const success=key==='combatPass';
  if(success&&order.job==='repair')f.condition=Math.min(100,f.condition+25);
  c.orders=c.orders.filter(o=>o!==order);c.acted.push(id);
  note(crew+' '+(success?'completed':'failed')+' the '+order.job+' order for '+f.module+'.'+(success?(order.job==='repair'?' Condition '+f.condition+'%.':' Apply its listed effect.'):''));
}

function readShip(raw){
 if(!raw||raw.type!=='ship')throw Error('Choose an Astari Gemini SHIP Actor JSON file.');
 const d=raw.system?.design||{},h=hulls.find(row=>row[0]===(d.hull??hulls[0][0]));
 if(!h)throw Error('Unknown hull class.');
 const art=String(d.art||raw.img||'');if(art&&!/^(?:https?:\/\/|data:image\/(?:png|jpeg|webp|gif);base64,|(?:[\w% .-]+\/)+[\w% .()/-]+$)/i.test(art))throw Error('Choose a PNG, JPEG, GIF or WebP, an HTTPS image URL, or a Foundry asset path.');
 if(d.fittings!=null&&!Array.isArray(d.fittings))throw Error('Fittings must be a list.');
 const order=orderDetails(d,h);const storage=(d.storage??[]);if(!Array.isArray(storage)||storage.some(f=>!f||!catalog.some(m=>m[0]===f.module)||!Number.isInteger(f.condition)||f.condition<0||f.condition>100||![1,2,3].includes(f.tier)))throw Error("Invalid reserve fittings.");const allowed=bayNames[h[1]],installed=[];let slots=0,power=0;
 for(const v of (d.fittings||[])){const mod=catalog.find(r=>r[0]===v.module);
 if(!mod||!allowed.includes(v.section)||!Number.isInteger(v.tier)||v.tier<1||v.tier>3||!Number.isInteger(v.condition)||v.condition<0||v.condition>100)throw Error('A fitting has an invalid section, module, tier or condition.');
 slots+=mod[2];power+=mod[3]+v.tier-1;installed.push({section:v.section,module:v.module,tier:v.tier,condition:v.condition,quality:normalizeFitGrade(v.module,v.quality)});}
 if(slots>h[3]+order.extra||power>h[4]+order.extra)throw Error('This fit exceeds the hull’s slot or power capacity.');
 return {name:String(raw.name||'Unnamed ship').trim().slice(0,90)||'Unnamed ship',type:'ship',system:{design:{hull:h[0],art:art==='icons/svg/mystery-man.svg'?'':art,integrity:Math.max(0,Math.min(hullMax(h,order),Math.round(Number(d.integrity??hullMax(h,order)))||0)),...combatState(d.combat,installed),fittings:installed,storage:storage.map(f=>({module:f.module,tier:f.tier,condition:f.condition,quality:normalizeFitGrade(f.module,f.quality),section:String(f.section||"")})),...order}}};
}
function actorFile(ship){const s=readShip(ship),art=s.system.design.art;
 return {...s,...(art&&!art.startsWith('data:')?{img:art,prototypeToken:{texture:{src:art}}}:{}),_stats:{systemId:'astari-gemini-d100',systemVersion:'0.36.0',coreVersion:'14.370'}};}
function shipEditor(root,api){
 let shipPanel='Overview';
 const E=escapeShip;let selectedModule=0,selectedGrade="Regular",catalogOpen=false,category="",showArt=false;let pending=null,busy=false,notice='',activeBay=api.initialBay||'';const editable=api.editable!==false;
 const button=(k,t,more='')=>'<button type="button" data-ship="'+k+'" '+more+'>'+t+'</button>';
 const opt=(k,s,t)=>'<option value="'+E(k)+'" '+(k===s?'selected':'')+'>'+E(t??k)+'</option>';
 let raw=api.get(),ship=readShip(raw);function draw(){
 const d=ship.system.design,h=hulls.find(x=>x[0]===d.hull),bays=bayNames[h[1]],used=d.fittings.reduce((v,x)=>{const m=catalog.find(m=>m[0]===x.module);return [v[0]+m[2],v[1]+m[3]+x.tier-1]},[0,0]);
 if(!bays.includes(activeBay))activeBay=bays[0];const picture=showArt&&d.art?d.art:deckImage(h);
 const fitted=d.fittings.map((x,i)=>[x,i]).filter(([x])=>x.section===activeBay);
 const meter=(label,value,max)=>'<span>'+label+'<b>'+value+' / '+max+'</b><progress aria-label="'+label+'" value="'+value+'" max="'+max+'"></progress></span>';
 const entry=([x,i])=>{const mod=catalog.find(m=>m[0]===x.module);return '<article class="sd-fitting"><div class="owned-line">'+stockIllustration(mod[1],'gear',true)+'<div><b>'+E(x.module)+'</b><small>'+E(x.quality)+' · Tier '+x.tier+' · '+x.condition+'% condition · '+(x.condition?'Online':'Offline')+'</small></div></div>'+effectMarkup(mod[5])+'<button type="button" data-archive-module="'+E(x.module)+'">Inspect in archive</button>'+guideMarkup(componentGuide(mod),'Component operation')+'<p>'+fitBenefit(x.quality)+'</p>'+(editable?'<div>'+button('swap','Replace','data-i="'+i+'" title="Replace with selected module"')+button('upgrade','Upgrade','data-i="'+i+'" '+(['Military','Archeo-tech'].includes(x.quality)?'disabled':''))+button('damage','Damage','data-i="'+i+'" '+(!x.condition?'disabled':''))+button('repair','Repair','data-i="'+i+'" '+(x.condition===100?'disabled':''))+button('remove','Unfit','data-i="'+i+'"')+'</div>':'')+'</article>'};
 root.innerHTML='<div class="ship-design"><div class="sd-heading"><div><small>ASTARI GEMINI / SHIPYARD</small><h2>Ship Design</h2></div><div>'+button('export','Export Actor JSON')+button('downloadPdf','Download PDF')+button('pdf','Print')+(api.close?button('close','← Back'):'')+'</div></div>'+
 (api.register?'<div class="sd-register">'+api.register()+'</div>':'')+
 '<div aria-live="polite" class="sd-feedback">'+E(notice)+'</div>'+shipDashboard(ship,h,catalog,{hull:hullMax(h,d),powerUsed:used[1],power:h[4]+d.extra,blocksUsed:used[0],blocks:h[3]+d.extra})+'<div class="sd-body"><div class="sd-plate"><div class="sd-caption"><small>'+E(groups[h[1]])+'</small><h3>'+E(ship.name)+'</h3><p>'+E(h[0])+' · '+E(h[5])+'</p></div><div class="sd-figure"><img src="'+E(picture)+'" alt="'+E(h[0])+' top view">'+(showArt&&d.art?'':blockView(bays,h,d,activeBay))+'</div>'+(d.art?button('layer',showArt?'Show module blocks':'View ship artwork'):'')+'<div class="sd-stats">'+meter('Hull',d.integrity,hullMax(h,d))+meter('Blocks used',used[0],h[3]+d.extra)+meter('Power used',used[1],h[4]+d.extra)+'</div></div>'+
 '<div><fieldset '+(editable?'':'disabled')+'><legend>Ship record</legend><label>Registered name<input data-field="name" maxlength="90" value="'+E(ship.name)+'"></label><label>Hull class<select data-field="hull">'+groups.map((g,i)=>'<optgroup label="'+E(g)+'">'+hulls.filter(row=>row[1]===i).map(row=>opt(row[0],h[0])).join('')+'</optgroup>').join('')+'</select></label><div>'+button('priorHull','Previous hull',hulls.indexOf(h)===0?'disabled':'')+button('nextHull','Next hull',hulls.indexOf(h)===hulls.length-1?'disabled':'')+'</div><label>Current Hull<input type="number" min="0" max="'+hullMax(h,d)+'" data-field="integrity" value="'+d.integrity+'"></label><label>Ship artwork<input data-field="art" placeholder="Image URL or Foundry asset path" value="'+E(d.art.startsWith('data:')?'':d.art)+'"></label><div>'+button('artfile','Choose image')+(d.art?button('clearart','Use hull illustration'):'')+'</div></fieldset><div class="sd-bays"><h3>Section register</h3>'+bays.map((b,i)=>button('bay','<span class="sd-key-number">'+(i+1)+'</span>'+E(b)+' <small>('+d.fittings.filter(x=>x.section===b).length+')</small>','data-bay="'+E(b)+'" aria-pressed="'+(b===activeBay)+'"')).join('')+'</div></div></div>'+
 combatBoard(d,editable,button)+
 '<section class="sd-mods"><h3>'+E(activeBay)+' fittings</h3><p>'+E(bayPurpose[activeBay])+'</p>'+(editable?'<div class="fit-controls"><label>Component<select data-field="module">'+groupedModules(selectedModule,opt)+'</select></label><div class="sd-spec">'+moduleInfo(catalog[selectedModule],selectedGrade,[h[3]+d.extra-used[0],h[4]+d.extra-used[1]])+'<button type="button" data-archive-module="'+E(catalog[selectedModule][0])+'">Inspect in archive</button></div>'+'<label>Fitting grade<select data-field="grade">'+permitted(catalog[selectedModule][0]).map(q=>opt(q,selectedGrade)).join('')+'</select></label>'+button('fit','Install in '+E(activeBay))+'</div>':'')+(fitted.length?fitted.map(entry).join(''):'<p>No modules fitted in this section.</p>')+'</section>'+marketView(catalogOpen,category,selectedGrade,button,opt)+reserveView(d,h,editable,button)+orderView(d,h,editable,button)+'<footer role="status">'+E(notice)+'</footer></div>';
 organizeShip(root,shipPanel);
 }
 function exportData(){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([JSON.stringify(actorFile(ship),null,2)],{type:'application/json'}));a.href=url;a.download=(ship.name.replace(/[^a-z0-9_-]/gi,'-')||'ship')+'-SHIP-v0.36.0.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
 async function printShip(){const d=ship.system.design,h=hulls.find(row=>row[0]===d.hull);
 const win=window.open('','_blank');if(!win)throw Error('Allow the print window to save the ship as PDF.');
 win.document.write('<!doctype html><meta charset="utf-8"><title>'+E(ship.name)+' — Ship Design</title><style>body{font:12pt Segoe UI,Arial;margin:8%}h1,h2{font-family:Georgia}img{width:90%;height:200px;object-fit:contain}section{break-inside:avoid}small{letter-spacing:.1em}li{margin:.4em}</style><small>ASTARI GEMINI / SHIP DESIGN · v0.36.0</small><h1>'+E(ship.name)+'</h1><p>'+E(h[0])+' · '+E(groups[h[1]])+' · Hull '+d.integrity+' / '+hullMax(h,d)+' · '+(d.custom?'Custom':'Standard')+' · '+(h[3]+d.extra)+' blocks · Quote '+quote(d,h).total+' Cr · Paid '+d.paid+' Cr</p><img src="'+E(d.art||deckImage(h))+'">'+bayNames[h[1]].map(b=>'<section><h2>'+E(b)+'</h2>'+ (d.fittings.filter(m=>m.section===b).map(m=>'<li>'+E(m.module)+' · '+E(m.quality)+' · Tier '+m.tier+' · '+m.condition+'% condition</li>').join('')||'Unfitted')+'</section>').join(''));win.document.close();await Promise.allSettled([...win.document.images].map(img=>img.decode()));win.focus();win.print()}
 function file(accept){return new Promise(resolve=>{const input=document.createElement('input');input.type='file';input.accept=accept;input.onchange=()=>resolve(input.files[0]);input.oncancel=()=>resolve(null);input.click()})}
 async function run(k,el){if(busy){if(el.dataset.field){pending=[k,el]}return}busy=true;const prev=ship;try{notice='';if(k==='layer'){showArt=!showArt;draw();return}if(k==='close'){api.close();return}if(k==='downloadPdf'){
 const d=ship.system.design,h=hulls.find(v=>v[0]===d.hull);
 const fit=m=>m.module+' · '+m.quality+' · Tier '+m.tier+' · '+m.condition+'% condition';
 const cost=quote(d,h);await downloadGeminiSheet(ship.name,'Ship design',[['Ship record',[h[0]+' · '+groups[h[1]],'Hull '+d.integrity+' / '+hullMax(h,d)+' · Capacity '+(h[3]+d.extra)+' blocks / '+(h[4]+d.extra)+' power','Quote '+cost.total+' Cr · Paid '+d.paid+' Cr · Wallet '+d.wallet+' Cr']],...bayNames[h[1]].map(b=>[b,d.fittings.some(m=>m.section===b)?d.fittings.filter(m=>m.section===b).map(fit):['No fittings']]),['Reserve bay',d.storage.map(fit)]],d.art,deckImage(h));return
 }if(k==='pdf'){await printShip();return}if(k==='export'){exportData();return}if(k==='bay'){const onHull=el.classList.contains('sd-section-marker');activeBay=el.dataset.bay;api.onBay?.(activeBay);draw();root.querySelector((onHull?'.sd-figure':'.sd-bays')+' [aria-pressed="true"]')?.focus({preventScroll:true});return}
 if(k==='catalog'){catalogOpen=!catalogOpen;draw();return}if(!editable)return;
 if(api.command&&await api.command(k,el,file)){ship=readShip(api.get());draw();return}
 const next=structuredClone(ship),d=next.system.design,fit=d.fittings[Number(el.dataset.i)],h=hulls.find(x=>x[0]===d.hull);
 const mod=()=>catalog[Number(root.querySelector('[data-field="module"]').value)][0];
 if(['fit','swap'].includes(k)&&stockGrades[mod()]==='Archeo-tech')throw Error('Recover this relic before fitting it from the reserve bay.');
 if(d.combat?.active&&['fit','swap','upgrade','repair','damage','remove','restore','custom','extra','reinforce','hull','priorHull','nextHull','integrity'].includes(k))throw Error('Use the ship combat board for hits and repairs. End the encounter before refitting.');
 if(k.startsWith('combat'))combatAction(d,k,el,root);
 else if(k==='custom'){d.custom=el.checked;if(!d.custom)d.extra=0}
 else if(k==='extra'){d.extra=Number(el.value)}
 else if(k==='yardCredit'||k==='yardDebit'){const amount=Number(root.querySelector('[data-amount]').value);if(!Number.isSafeInteger(amount)||amount<1)throw Error('Enter a positive whole-credit amount.');d.wallet+=k==='yardCredit'?amount:-amount}
 else if(k==='commission'){const cost=quote(d,h);const due=Math.max(0,cost.total-d.paid);if(!due)throw Error('This quote is already settled.');if(d.wallet<due)throw Error('Add '+(due-d.wallet)+' Cr to the ship wallet to commission this design.');d.wallet-=due;d.paid+=due;notice='Commission recorded. Paid '+due+' Cr.'}
 else if(k==='name')next.name=el.value;
 else if(k==='art')d.art=el.value.trim();
 else if(k==='artfile'){const f=await file('image/png,image/jpeg,image/webp,image/gif');if(!f)return;if(f.size>2500000)throw Error('Use an image under 2.5 MB or link its URL.');d.art=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)})}
 else if(k==='clearart')d.art='';
 else if(k==='integrity'){if(!el.checkValidity())throw Error('Enter a valid Hull value.');d.integrity=Number(el.value)}
 else if(['hull','priorHull','nextHull'].includes(k)){const nh=k==='hull'?hulls.find(row=>row[0]===el.value):hulls[hulls.indexOf(h)+(k==='priorHull'?-1:1)];if(!nh)throw Error('Choose a hull class.');const before=d.storage.length;resizeHull(d,h,nh);notice='Hull changed to '+nh[0]+'.'+(d.storage.length>before?' Overflow moved to reserve.':'')}
 else if(k==='reinforce'){if(d.reinforcement>=refitLimit(h))throw Error('Hull reinforcement limit reached.');const before=hullMax(h,d);d.reinforcement++;d.integrity+=hullMax(h,d)-before}
 else if(k==='restore'){const [f]=d.storage.splice(Number(el.dataset.i),1);if(!f)throw Error('Select a stored module.');d.fittings.push({...f,section:activeBay})}
 else if(k==='fit')d.fittings.push({section:activeBay,module:mod(),tier:1,condition:100,quality:selectedGrade});
 else if(k==='swap'){if(fit.module===mod()&&fit.quality===selectedGrade)throw Error('Choose a different replacement module.');Object.assign(fit,{module:mod(),tier:1,condition:100,quality:selectedGrade})}
 else if(k==='upgrade'){const choices=permitted(fit.module),i=choices.indexOf(fit.quality);if(!choices[i+1])throw Error('Final fitting grade reached.');fit.quality=choices[i+1];notice='Upgraded to '+fit.quality+'. The commissioning quote includes the grade difference.'}
 else if(k==='damage')fit.condition=Math.max(0,fit.condition-wearAt(fit.quality));
 else if(k==='repair')fit.condition=Math.min(100,fit.condition+25);
 else if(k==='remove')d.storage.push(...d.fittings.splice(Number(el.dataset.i),1));
 else return;
 ship=readShip(next);root.inert=true;await api.save(ship,prev);notice||='Ship record saved.';draw();
 }catch(e){ship=prev;notice=e.message||'The ship could not be saved.';draw()}finally{root.inert=false;busy=false;if(pending){const entry=pending;pending=null;void run(...entry)}}}
 root.onclick=e=>{const archive=e.target.closest('[data-archive-module]');if(archive){window.dispatchEvent(new CustomEvent('astari:archive-open',{detail:{name:archive.dataset.archiveModule,category:'ship-module',preview:Boolean(root.closest('dialog'))}}));return;}const tab=e.target.closest('[data-ship-panel]');if(tab){shipPanel=tab.dataset.shipPanel;organizeShip(root,shipPanel);root.querySelectorAll('.cmd-ship-tabs').forEach((nav,i)=>{if(i)nav.remove()});return;}const el=e.target.closest('[data-ship]');if(el){if(el.dataset.ship==='bay')shipPanel='Components';e.preventDefault();run(el.dataset.ship,el)}};
 root.onchange=e=>{const k=e.target.dataset.field;if(k==='grade'){selectedGrade=qualityOf(e.target.value);draw()}else if(k==='marketCategory'){category=e.target.value;draw()}else if(k==='module'){selectedModule=Number(e.target.value);selectedGrade=stockGrades[catalog[selectedModule][0]]||'Regular';draw();root.querySelector('[data-field="module"]')?.focus?.()}else if(k)run(k,e.target)};
 draw();
}


const illustration=["assets/images/0e20075249db9f643d80.jpg", "assets/images/9ce23d24c5ce88479ef7.jpg", "assets/images/c2c1cf8902319e85f631.jpg", "assets/images/495ca815f7137b1d9bba.jpg"];
let yardOpening=null;
async function openDesign(){
 const dialog=document.getElementById('shipyard-mount');
 if(dialog.dataset.ready==='yes')return;
 dialog.textContent='Opening ship designs…';
 const db=await new Promise((resolve,reject)=>{const q=indexedDB.open('astari-ship-design',1);q.onupgradeneeded=()=>q.result.createObjectStore('ships',{keyPath:'id'});q.onblocked=()=>reject(Error('Close the other Ship Design tab and reopen.'));q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error)}).catch(()=>null);
 const transact=(mode,action)=>new Promise((resolve,reject)=>{const tx=db.transaction('ships',mode);const q=action(tx.objectStore('ships'));tx.oncomplete=()=>resolve(q.result);tx.onabort=()=>reject(tx.error||Error('Could not save the ship.'))});
 let rows=db?await transact('readonly',s=>s.getAll()):[],idx=0;const make=()=>readShip({type:'ship',name:'Unnamed ship'});
 try{const selected=localStorage.getItem('astari-ship-selected');idx=Math.max(0,rows.findIndex(row=>row.id===selected));}catch{}
 const rememberShip=()=>{try{localStorage.setItem('astari-ship-selected',rows[idx].id)}catch{}};
 if(!rows.length){const first={id:crypto.randomUUID(),doc:make()};await persistFirst(first);rows=[first]} async function persistFirst(row){if(db)await transact('readwrite',s=>s.put(row))}
 const select=s=>'<option value="'+s.id+'" '+(s===rows[idx]?'selected':'')+'>'+escapeShip(s.doc.name)+' · '+escapeShip(s.doc.system.design.hull)+' · '+(rows.indexOf(s)+1)+'</option>';
 async function put(row,previous){
 if(db){await new Promise((resolve,reject)=>{const tx=db.transaction('ships','readwrite'),os=tx.objectStore('ships'),q=os.get(row.id);q.onsuccess=()=>{if(q.result&&previous&&JSON.stringify(readShip(q.result.doc))!==JSON.stringify(readShip(previous))){tx.abort();return}os.put(row)};tx.oncomplete=resolve;tx.onabort=()=>reject(Error('Save failed. Reopen the designer to load the latest record, or export your JSON.'))})}}
 window.addEventListener('pagehide',e=>{if(!e.persisted)db?.close()},{once:true});
 const mount=document.createElement('div');dialog.replaceChildren(mount);
 shipEditor(mount,{art:illustration,editable:true,close:()=>{const previous=window.history.state?.astariYardFrom;if(previous)window.history.back();else location.replace('#rulebook')},get:()=>rows[idx].doc,save:async(doc,prev)=>{const next={...rows[idx],doc};await put(next,prev);rows[idx]=next},
 register:()=>'<label>Design register <select data-field="selectShip">'+rows.map(select).join('')+'</select></label><button type="button" data-ship="new">New design</button><button type="button" data-ship="import">Import Actor JSON</button><button type="button" data-ship="services">Fleet services</button>'+(!db?'<p>Browser storage unavailable. Export JSON before closing.</p>':''),
 command:async(k,el,file)=>{if(k==='services'){document.querySelector('[data-legacy-services]').click();return true}if(k==='selectShip'){const index=rows.findIndex(x=>x.id===el.value);if(index<0)throw Error('Choose a saved design.');idx=index;rememberShip();return true}
 if(k!=='new'&&k!=='import')return false;let doc=make();if(k==='new'){doc=await openShipCreator(shipEditor,doc,readShip);if(!doc)return true;}if(k==='import'){const f=await file('application/json,.json');if(!f)return true;doc=readShip(JSON.parse(await f.text()))}
 const row={id:crypto.randomUUID(),doc};await put(row);rows.push(row);idx=rows.length-1;rememberShip();return true}});
}
function enterYard(){
 if(location.hash!=='#shipyard'||yardOpening)return;
 yardOpening=openDesign().then(()=>{document.getElementById('shipyard-mount').dataset.ready='yes'}).catch(e=>{
 const mount=document.getElementById('shipyard-mount');mount.textContent=e.message;const b=document.createElement('button');b.textContent='Retry';b.onclick=enterYard;mount.append(b)
 }).finally(()=>yardOpening=null);
}
window.addEventListener('hashchange',enterYard);enterYard();
})();
;
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const atlas = $('galaxy-chart'), form = $('contract-form'), storage = 'astari-contract-network-v1';
  const cloud=(()=>{try{return window.parent!==window?window.parent.AstariOnline:null}catch{return null}})();
  const people = [
    {name:'Lailye',color:'#795e3e'},{name:'Yareilie',color:'#7e284d'},
    {name:'Samantha',color:'#326b79'},{name:'Andromeda',color:'#4d7197'}
  ];
  const names = people.map(p=>p.name), states=['Open','Closed','Completed'], difficulties=['Routine','Standard','High','Critical'];
  const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const encoder = new TextEncoder(), decoder = new TextDecoder();
  const b64 = bytes => { let result=''; for(let i=0;i<bytes.length;i+=8192)result+=String.fromCharCode(...bytes.subarray(i,i+8192)); return btoa(result); };
  const bytes = value => Uint8Array.from(atob(value),c=>c.charCodeAt(0));
  const subtle = globalThis.crypto?.subtle;
  const ecdsa = {name:'ECDSA',namedCurve:'P-256'}, signing = {name:'ECDSA',hash:'SHA-256'};
  const emptyBoard = () => ({revision:0,missions:[],art:{}});
  let snapshot=null, board=emptyBoard(), admin=null, record=null, accepted=new Set(), locations=[], contractor='', busy=false;
  const defaultHero=document.querySelector('#welcome .hero img');
  const defaultArt=defaultHero?.src||'', defaultBackdrop=$('gemini-backdrop')?.src||'';
  const notify = message => { $('contract-notice').textContent=message; };
  function load(key,fallback){
    try { return JSON.parse(localStorage.getItem(storage+key))??fallback; } catch { return fallback; }
  }
  function save(key,value){localStorage.setItem(storage+key,JSON.stringify(value));}
  function validArt(x){return typeof x==='string'&&x.length<=1600000&&/^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(x);}
  function validate(data){
    if(!data||!Number.isSafeInteger(data.revision)||data.revision<1||!Array.isArray(data.missions)||data.missions.length>500||!data.art||typeof data.art!=='object')throw Error('Invalid mission board.');
    const ids=new Set();
    for(const m of data.missions){
      if(!m||typeof m.id!=='string'||!m.id||ids.has(m.id)||!names.includes(m.contractor)||!states.includes(m.status)||!difficulties.includes(m.difficulty)||!Number.isSafeInteger(m.reward)||m.reward<0||m.reward>999999999)throw Error('Invalid mission entry.');
      for(const [key,limit] of Object.entries({title:120,system:120,planet:120,type:80,briefing:6000,objectives:3000,extras:2000}))if(typeof m[key]!=='string'||m[key].length>limit)throw Error('Invalid mission field.');
      if(!m.title.trim()||!m.system.trim()||!m.briefing.trim())throw Error('Mission title, system and briefing are required.');
      ids.add(m.id);
    }
    for(const [name,art] of Object.entries(data.art))if(![...names,'background','backdrop'].includes(name)||!validArt(art))throw Error('Invalid campaign artwork.');
    return data;
  }
  async function verify(envelope){
    if(!subtle||!envelope||envelope.format!=='astari-contract-board-1'||typeof envelope.body!=='string'||envelope.body.length>8000000||typeof envelope.publicKey!=='string'||typeof envelope.signature!=='string')throw Error('Invalid signed mission board.');
    const publicKey=await subtle.importKey('spki',bytes(envelope.publicKey),ecdsa,false,['verify']);
    if(!await subtle.verify(signing,publicKey,bytes(envelope.signature),encoder.encode(envelope.body)))throw Error('The board signature is invalid.');
    return validate(JSON.parse(envelope.body));
  }
  async function fingerprint(publicKey){return Array.from(new Uint8Array(await subtle.digest('SHA-256',bytes(publicKey))).slice(0,8),b=>b.toString(16).padStart(2,'0')).join('').match(/.{4}/g).join('-');}
  async function encryptionKey(password,salt){
    const material=await subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveKey']);
    return subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  }
  async function createAdmin(password){
    if(snapshot)throw Error('This browser already follows a published campaign. Use its admin browser to publish.');
    const keys=await subtle.generateKey(ecdsa,true,['sign','verify']);
    const salt=crypto.getRandomValues(new Uint8Array(16)), iv=crypto.getRandomValues(new Uint8Array(12));
    const key=await encryptionKey(password,salt);
    const encrypted=await subtle.encrypt({name:'AES-GCM',iv},key,await subtle.exportKey('pkcs8',keys.privateKey));
    const publicKey=b64(new Uint8Array(await subtle.exportKey('spki',keys.publicKey)));
    const next={publicKey,salt:b64(salt),iv:b64(iv),privateKey:b64(new Uint8Array(encrypted))};
    if(load('-admin',null)||load('-published',null))throw Error('A publisher was created in another tab. Reload first.');
    save('-admin',next);record=next;admin=keys.privateKey;
    await publish(emptyBoard());
  }
  async function unlock(password){
    const key=await encryptionKey(password,bytes(record.salt));
    const decrypted=await subtle.decrypt({name:'AES-GCM',iv:bytes(record.iv)},key,bytes(record.privateKey));
    admin=await subtle.importKey('pkcs8',decrypted,ecdsa,false,['sign']);
    if(snapshot&&snapshot.publicKey!==record.publicKey){admin=null;throw Error('Admin key belongs to a different campaign.');}
  }
  async function publish(next){
    if(cloud){if(!cloud.canPublish)throw Error('Only the admin may publish in their own view.');const nextBoard=await cloud.publishBoard(next,board.revision);board=nextBoard;render();notify('Published shared mission board revision '+board.revision+'.');return;}
    if(!admin||!record)throw Error('Unlock admin access to publish.');
    const latest=load('-published',null);
    if(latest?.body!==snapshot?.body)throw Error('The board changed in another tab. Reload before publishing.');
    const data=validate({...next,revision:board.revision+1}),body=JSON.stringify(data);
    const signature=b64(new Uint8Array(await subtle.sign(signing,admin,encoder.encode(body))));
    const envelope={format:'astari-contract-board-1',publicKey:record.publicKey,body,signature};
    await verify(envelope);save('-published',envelope);
    snapshot=envelope;board=data;render();notify('Published revision '+board.revision+'. Export the signed board to share it with players.');
  }
  function applyArtwork(){
    const artwork=board.art.background||defaultArt;
    const banner=$('contract-banner-art'),backdrop=$('gemini-backdrop');if(banner&&artwork&&banner.src!==artwork)banner.src=artwork;const ambient=board.art.backdrop||defaultBackdrop;if(backdrop&&ambient&&backdrop.src!==ambient)backdrop.src=ambient;
    if(defaultHero&&defaultHero.src!==artwork)defaultHero.src=artwork;
  }
  function card(m,brief=false){
    return '<article class="contract-card"><span class="contract-badge">'+esc(m.status)+'</span> <span class="contract-badge">'+esc(m.difficulty)+'</span><h3>'+esc(m.title)+'</h3><p class="contract-meta">'+esc([m.contractor,m.system,m.planet,m.type].filter(Boolean).join(' · '))+'</p><p class="contract-reward">'+m.reward.toLocaleString()+' Cr'+(accepted.has(m.id)?' · Accepted':'')+'</p>'+(!brief?'<p>'+esc(m.briefing.slice(0,180))+(m.briefing.length>180?'…':'')+'</p>':'')+'<div class="contract-buttons"><button data-contract-brief="'+esc(m.id)+'" type="button">Read briefing</button><button data-contract-location="'+esc(m.id)+'" type="button">View location</button>'+(admin?'<button data-contract-edit="'+esc(m.id)+'" type="button">Edit</button>':'')+'</div></article>';
  }
  function render(){
    $('contract-editor').hidden=!admin;
    if(cloud){for(const id of ['contract-admin','contract-import','contract-export','contract-lock'])$(id).hidden=true;$('contract-publisher').textContent='Shared campaign • Admin permissions are checked by the database.';}

    $('contract-admin').textContent=admin?'Admin unlocked':record?'Admin access':snapshot?'Read-only campaign':'Set up admin';
    $('contract-admin').disabled=!!admin||!!(snapshot&&!record);
    applyArtwork();
    $('contract-roster').innerHTML=people.map(p=>'<button type="button" class="contract-person" data-contractor="'+p.name+'" style="--person-color:'+p.color+'" aria-pressed="'+(contractor===p.name)+'">'+'<div><strong>'+p.name+'</strong><small>'+board.missions.filter(m=>m.contractor===p.name&&m.status==='Open').length+' available</small></div></button>').join('');
    const q=$('contract-search').value.trim().toLowerCase(), status=$('contract-status-filter').value;
    const entries=board.missions.filter(m=>(!contractor||m.contractor===contractor)&&(!status||(status==='accepted'?accepted.has(m.id):m.status===status))&&[m.title,m.contractor,m.system,m.planet,m.type,m.briefing].join(' ').toLowerCase().includes(q));
    $('contract-list').innerHTML=entries.length?entries.map(m=>card(m)).join(''):'<div class="contract-empty">'+(board.missions.length?'No contracts match your filters.':cloud?'No missions have been published by the admin.':'No contracts have been published. '+(record?'Unlock admin access to publish a mission.':'Import the admin’s signed mission board.'))+'</div>';
    sendMap();
  }
  function sendMap(){atlas.contentWindow?.postMessage({kind:'astari-contracts',missions:board.missions.filter(m=>m.status==='Open').map(({id,system,planet})=>({id,system,planet}))},'*');}
  function briefing(m){
    const dialog=$('contract-brief');if($('contract-map-dialog').open)$('contract-map-dialog').close();
    $('contract-brief-body').innerHTML='<div class="contract-brief-person">'+'<div><p class="contract-meta">'+esc(m.contractor)+' · '+esc(m.status)+'</p><h2>'+esc(m.title)+'</h2></div></div><p>'+esc([m.system,m.planet,m.difficulty,m.type].filter(Boolean).join(' · '))+'</p><p class="contract-reward"><strong>'+m.reward.toLocaleString()+' Cr</strong></p><h3>Briefing</h3><p>'+esc(m.briefing)+'</p>'+(m.objectives?'<h3>Objectives</h3><ul>'+m.objectives.split('\n').filter(Boolean).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'')+(m.extras?'<h3>Additional rewards or requirements</h3><p>'+esc(m.extras)+'</p>':'')+'<div class="contract-buttons">'+(m.status==='Open'?'<button class="button primary" type="button" data-contract-accept="'+esc(m.id)+'">'+(accepted.has(m.id)?'Withdraw acceptance':'Accept mission')+'</button>':'')+'<button type="button" data-contract-location="'+esc(m.id)+'">View location</button></div><p class="hint">'+(cloud?'Acceptance is recorded in your account.':'Acceptance is recorded on this device.')+' The admin confirms mission completion and rewards.</p>';
    if(!dialog.open)dialog.showModal();
  }
  function updateLocationOptions(selected,planet){
    const current=selected??form.elements.system.value;
    const systems=locations.map(s=>s.system).sort((a,b)=>a.localeCompare(b));
    if(current&&!systems.includes(current))systems.push(current);
    form.elements.system.replaceChildren(new Option('Choose a star system',''),...systems.map(n=>new Option(n,n)));
    form.elements.system.value=current;
    const worlds=locations.find(s=>s.system===current)?.planets||[];
    const options=[...worlds];if(planet&&!options.includes(planet))options.push(planet);
    form.elements.planet.replaceChildren(new Option('System-wide',''),...options.map(n=>new Option(n,n)));
    form.elements.planet.value=planet||'';
  }
  function resetForm(){
    form.reset();form.elements.id.value='';$('contract-form-title').textContent='New mission';updateLocationOptions('','');
  }
  function edit(m){
    if(!admin)return;
    location.hash='contracts';resetForm();updateLocationOptions(m.system,m.planet);
    for(const [key,value] of Object.entries(m))if(form.elements.namedItem(key))form.elements[key].value=value;
    $('contract-form-title').textContent='Edit mission';form.scrollIntoView({block:'start'});
  }
  function download(envelope){
    const url=URL.createObjectURL(new Blob([JSON.stringify(envelope)],{type:'application/json'})), link=document.createElement('a');
    link.href=url;link.download='Astari-Gemini-Contracts-r'+board.revision+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  async function importBoard(file){
    if(!file||file.size>10000000)throw Error('Choose a signed mission board under 10 MB.');
    const envelope=JSON.parse(await file.text()),data=await verify(envelope);
    const pinned=snapshot?.publicKey||record?.publicKey;
    if(pinned&&pinned!==envelope.publicKey)throw Error('This board belongs to a different campaign.');
    if(data.revision<=board.revision)throw Error('This board is already current or older.');
    if(!pinned&&!confirm('Trust this campaign publisher? Compare its fingerprint with your admin: '+await fingerprint(envelope.publicKey)))return;
    save('-published',envelope);snapshot=envelope;board=data;render();notify('Imported signed revision '+board.revision+'.');
  }
  function readArt(file){
    return new Promise((resolve,reject)=>{
      if(!file||file.size>1150000||!/^image\/(png|jpeg|webp|gif)$/.test(file.type)){reject(Error('Choose a PNG, JPG, WebP or GIF under 1.15 MB.'));return;}
      const reader=new FileReader();reader.onerror=()=>reject(Error('Could not read the image.'));reader.onload=()=>resolve(reader.result);reader.readAsDataURL(file);
    });
  }
  async function lockedTask(task){
    if(busy)return;
    busy=true;
    try{await task();}catch(err){notify(err.message||String(err));}finally{busy=false;}
  }
  $('contract-admin').onclick=()=>{
    if(!subtle){notify('Admin access requires Chrome or Edge in a secure context (local file, localhost or HTTPS).');return;}
    $('contract-auth-desc').textContent=record?'Enter the publishing passphrase.':'Create the campaign publisher on this browser. Keep this passphrase and browser data. Share signed boards with players.';
    $('contract-auth-submit').textContent=record?'Unlock':'Create admin';$('contract-auth-status').textContent='';$('contract-auth-form').reset();$('contract-auth').showModal();
  };
  $('contract-auth-form').onsubmit=async e=>{
    e.preventDefault();if(busy)return;busy=true;$('contract-auth-submit').disabled=true;
    try{
      const pass=new FormData(e.currentTarget).get('password');
      if(record)await unlock(pass);else await createAdmin(pass);
      $('contract-publisher').textContent='Publisher fingerprint: '+await fingerprint(record.publicKey);
      $('contract-auth').close();e.target.reset();render();notify('Admin unlocked. Publish and export new revisions from the editor.');
    }catch(err){$('contract-auth-status').textContent=record?'Could not unlock or save admin: '+(err.name==='OperationError'?'Incorrect passphrase.':err.message):err.message;}
    finally{busy=false;$('contract-auth-submit').disabled=false;}
  };
  $('contract-auth-close').onclick=()=>$('contract-auth').close();
  $('contract-lock').onclick=()=>{admin=null;resetForm();render();notify('Admin publishing locked.');};
  $('contract-export').onclick=()=>{if(admin&&snapshot)download(snapshot);};
  $('contract-import').onclick=()=>$('contract-file').click();
  $('contract-file').onchange=e=>{const file=e.target.files[0];e.target.value='';lockedTask(()=>importBoard(file));};
  $('contract-new').onclick=resetForm;
  $('contract-all').onclick=()=>{contractor='';render();};
  $('contract-search').oninput=render;$('contract-status-filter').onchange=render;
  $('contract-brief-close').onclick=()=>$('contract-brief').close();
  $('contract-map-close').onclick=()=>$('contract-map-dialog').close();
  form.elements.contractor.replaceChildren(...names.map(n=>new Option(n,n)));
  form.elements.system.onchange=()=>updateLocationOptions(form.elements.system.value,'');
  form.onsubmit=e=>{e.preventDefault();lockedTask(async()=>{
    if(!admin)throw Error('Unlock admin access first.');
    const values=Object.fromEntries(new FormData(form));values.id=values.id||crypto.randomUUID();values.reward=Number(values.reward);
    values.title=values.title.trim();values.briefing=values.briefing.trim();
    if(!locations.some(l=>l.system===values.system&&(!values.planet||l.planets.includes(values.planet)))&&!board.missions.some(m=>m.id===values.id&&m.system===values.system&&m.planet===values.planet))throw Error('Choose a valid Atlas location.');
    const entries=board.missions.filter(m=>m.id!==values.id);entries.push(values);await publish({...board,missions:entries});resetForm();
  });};
  $('contract-art-inputs').innerHTML=['background','backdrop'].map(n=>'<label>'+esc(n==='background'?'Gemini title artwork':n==='backdrop'?'Page backdrop':n+' portrait')+'<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" data-contract-art="'+n+'"></label>').join('');
  $('contract-art-inputs').onchange=e=>{const name=e.target.dataset.contractArt,file=e.target.files[0];e.target.value='';if(!file)return;lockedTask(async()=>{if(!admin)throw Error('Unlock admin access first.');const art=await readArt(file);await publish({...board,art:{...board.art,[name]:art}});});};
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-contractor],[data-contract-brief],[data-contract-edit],[data-contract-location],[data-contract-accept]');if(!button)return;
    const d=button.dataset;
    if(d.contractor){contractor=contractor===d.contractor?'':d.contractor;render();return;}
    const m=board.missions.find(m=>m.id===(d.contractBrief||d.contractEdit||d.contractLocation||d.contractAccept));if(!m)return;
    if(d.contractBrief)briefing(m);
    else if(d.contractEdit)edit(m);
    else if(d.contractLocation){
      for(const dialog of [$('contract-brief'),$('contract-map-dialog')])if(dialog.open)dialog.close();
      location.hash='atlas';atlas.contentWindow?.postMessage({kind:'astari-contract-locate',system:m.system,planet:m.planet},'*');
    }else if(d.contractAccept&&m.status==='Open'){
      const next=new Set(accepted);if(next.has(m.id))next.delete(m.id);else next.add(m.id);
      if(cloud){lockedTask(async()=>{await cloud.setAcceptance(m.id,next.has(m.id));accepted=next;render();briefing(m);});}
      else try{save('-accepted',[...next]);accepted=next;render();briefing(m);}catch{notify('Could not save your acceptance.');}
    }
  });
  window.addEventListener('message',e=>{
    if(e.source!==atlas.contentWindow||!e.data||typeof e.data!=='object')return;
    if(e.data.kind==='astari-contract-locations'&&Array.isArray(e.data.locations)){
      locations=e.data.locations;updateLocationOptions(form.elements.system.value,form.elements.planet.value);sendMap();
    }else if(e.data.kind==='astari-contract-open'&&Array.isArray(e.data.ids)){
      const missions=board.missions.filter(m=>m.status==='Open'&&e.data.ids.includes(m.id));
      if(missions.length===1){briefing(missions[0]);return;}
      $('contract-map-list').innerHTML=missions.map(m=>card(m,true)).join('')||'<p>No available missions.</p>';
      if(!$('contract-map-dialog').open)$('contract-map-dialog').showModal();
    }
  });
  atlas.addEventListener('load',()=>atlas.contentWindow?.postMessage({kind:'astari-contract-request'},'*'));
  window.addEventListener('hashchange',()=>{if(location.hash==='#atlas'){atlas.contentWindow?.postMessage({kind:'astari-contract-request'},'*');sendMap();}});
  window.addEventListener('storage',e=>{if(e.key===storage+'-published')location.reload();});
  async function init(){
    if(cloud){admin=cloud.canPublish;accepted=new Set(cloud.accepted);board=cloud.board;render();notify('Shared campaign · '+(admin?'Admin publishing enabled.':'User access.'));window.addEventListener('astari-cloud-refresh',()=>{board=cloud.board;accepted=new Set(cloud.accepted);render();});atlas.contentWindow?.postMessage({kind:'astari-contract-request'},'*');return;}
    record=load('-admin',null);accepted=new Set(load('-accepted',[]));
    const prior=load('-published',null);
    if(prior){try{board=await verify(prior);snapshot=prior;notify('Signed campaign revision '+board.revision+'.');}catch(err){notify('Saved mission board could not be verified: '+err.message);}}
    render();atlas.contentWindow?.postMessage({kind:'astari-contract-request'},'*');
  }
  init();
})();

}
