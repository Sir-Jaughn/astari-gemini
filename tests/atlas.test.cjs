const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const dir=require('node:path').join(__dirname,'../source/atlas');
class Node{
 constructor(id){this.id=id;this.attrs={};this.style={};this.innerHTML='';this.value='';this.hidden=false;this.textContent='';}
 setAttribute(k,v){this.attrs[k]=String(v)}getAttribute(k){return this.attrs[k]}toggleAttribute(k,on){if(on)this.setAttribute(k,'');else delete this.attrs[k];if(k==='hidden')this.hidden=on}
 addEventListener(){} querySelector(){return null} querySelectorAll(){return []} prepend(n){this.prepended=n} focus(){} replaceChildren(){this.innerHTML=''}
 getContext(){return {fillStyle:'',strokeStyle:'',fillRect(){},createRadialGradient(){return {addColorStop(){}}},beginPath(){},moveTo(){},lineTo(){},stroke(){}}}
}
const elements=new Map();
const document={getElementById(id){if(!elements.has(id))elements.set(id,new Node(id));return elements.get(id)},addEventListener(){},dispatchEvent(){},createElement(id){return new Node(id)},hidden:false};
const messages=[];const parent={postMessage(d){messages.push(d)}};const ctx=vm.createContext({console,document,parent,Event:class {constructor(type){this.type=type}},transitionView:action=>action(),window:{addEventListener(){}},performance:{now:()=>100},matchMedia:()=>({matches:true,addEventListener(){}}),addEventListener(){}});
function run(code){return vm.runInContext(code,ctx)}
run(fs.readFileSync(dir+'/catalogue.js','utf8').replace('export function','function')+'\nconst {fronts,systems: initialSystems,lanes: initialLanes,factions,syndicates,secret,voidSeal}=createCatalogue(); let systems=initialSystems, lanes=initialLanes;');
const renderer=fs.readFileSync(dir+'/runtime.js','utf8');
run(fs.readFileSync(dir+'/antari.js','utf8').replace('export function','function'));
run(renderer.slice(renderer.indexOf("'use strict';"),renderer.lastIndexOf('initializeDock();')));
const get=id=>document.getElementById(id);
assert.equal(get('count').textContent,'80 / 80 systems');
assert.equal(get('zoom-level').textContent,'100%');assert.equal((get('plot').innerHTML.match(/data-node="/g)||[]).length,80);
assert.match(get('plot').innerHTML,/navigation-symbol/);assert.match(get('panel').innerHTML,/system-metrics/);
assert.match(get('panel').innerHTML,/Tynar/);
const vb=get('map').getAttribute('viewBox').split(' ').map(Number);assert.equal(vb.length,4);
assert.equal(run('sector().every(s=>{const [x,y,w,h]=chartBounds();return s.x>x&&s.x<x+w&&s.y>y&&s.y<y+h})'),true)
get('plus').onclick();assert.equal(get('zoom-level').textContent,'135%');get('fit').onclick();assert.equal(get('zoom-level').textContent,'100%');
get('map-style').onclick();assert.match(get('map-style').textContent,/Star symbols/);assert.doesNotMatch(get('plot').innerHTML,/navigation-symbol/);get('map-style').onclick();assert.match(get('plot').innerHTML,/navigation-symbol/);
get('search').value='Tynar';get('search').oninput();assert.match(get('results').innerHTML,/Tynar/);run('choose(0)');assert.match(get('chartTitle').textContent,/Tynar.*orbital chart/);assert.match(get('field').innerHTML,/orb-body/);
get('backchart').onclick();assert.equal(get('field').hidden,true);
run('focusFaction(1)');assert.match(get('panel').innerHTML,/Solmar/);run('focusFaction(-1)');assert.equal(get('count').textContent,'80 / 80 systems');
get('galaxy-select').onchange({target:{value:'1'}});assert.match(get('chartTitle').textContent,/Ilyon/);get('galaxy-select').onchange({target:{value:'0'}});
run("action('skyindex',0)");assert.match(get('panel').innerHTML,/Survey catalogue/);
assert.ok(messages.some(d=>d.kind==='astari-contract-locations'&&d.locations.length===88));
// Exercise the unlock callback using a sector fixture, without a real access code.
const fixture = {systems:[{id:'Sovael',f:4,sub:0,x:400,y:300,cap:true,worlds:[['Prior world','Temperate','','','','temperate','test-home.webp','Home']]},{id:'Thesuun',f:4,sub:0,x:200,y:100,worlds:[['Other world','Temperate','','','','temperate','test-other.webp','Colony']]}],lanes:[['Sovael','Thesuun',false]],approach:null};
ctx.antariFixture=fixture;
run('const updatedAntari=completeAntariSector(antariFixture); systems.push(...updatedAntari.systems); lanes.push(...updatedAntari.lanes); unlocked=true; focusFaction(4);');
assert.match(get('plot').innerHTML,/Open Atos orbital chart/);
run("choose(number('Atos'))");
assert.match(get('panel').innerHTML,/Antari home system/);
assert.match(get('panel').innerHTML,/<h3>Atos<\/h3>/);
assert.match(get('panel').innerHTML,/Aratos/);
assert.match(get('panel').innerHTML,/Antari homeworld/);
assert.match(get('field').innerHTML,/Aivanar/);
run("action('planet',1)");
assert.match(get('panel').innerHTML,/Antari military planet/);
get('search').value='Aratos';get('search').oninput();assert.match(get('results').innerHTML,/Aratos/);
assert.ok(messages.some(message=>message.locations?.some(location=>location.system==='Atos'&&location.planets.join(',')==='Aratos,Aivanar')));
ctx.updated=run('updatedAntari');
assert.equal(run('completeAntariSector(updated).systems.filter(system=>system.sun==="Atos").length'),1);
assert.equal(run('completeAntariSector(updated).lanes.length'),2+fixture.lanes.length);
// The 3D renderer receives the catalogue type and orbital objects, rather than guessing from climate prose.
run("choose(number('Tarn')); depthMode=true; depthView={setVisible(){},setScene(snapshot){globalThis.spaceSnapshot=snapshot}}; syncSpaceView();");
assert.equal(run('spaceSnapshot.local.planets.find(p=>p.name==="Willowmere").kind'),'rock');
assert.equal(run('spaceSnapshot.local.belt'),'Tarn debris belt');
assert.equal(run('spaceSnapshot.local.planets.every(p=>Array.isArray(p.moons))'),true);
run("voidRecord=null; showVoid();");
assert.equal(get('space-view').hidden,true,'sealed Void stays out of 3D');
run("voidRecord={name:'Test Void',entity:'Singularity',lore:'Fixture',plate:'test.png',phenomena:[['Test','Test']]}; showVoid();");
assert.equal(run('spaceSnapshot.void'),true);
assert.equal(run('spaceSnapshot.systems.length'),0,'Void never renders campaign systems');
assert.equal(run('spaceSnapshot.galactic'),false);
console.log('PASS — original 80 public systems, all native chart bounds, zoom/fit, visual mode switching, search, orbital view, faction filtering, alternate galaxy, deep sky, contract location publication.');
