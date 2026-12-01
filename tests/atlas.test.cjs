const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const dir=require('node:path').join(__dirname,'../atlas');
class Node{
 constructor(id){this.id=id;this.attrs={};this.style={};this.innerHTML='';this.value='';this.hidden=false;this.textContent='';}
 setAttribute(k,v){this.attrs[k]=String(v)}getAttribute(k){return this.attrs[k]}toggleAttribute(k,on){if(on)this.setAttribute(k,'');else delete this.attrs[k];if(k==='hidden')this.hidden=on}
 addEventListener(){} querySelector(){return null} querySelectorAll(){return []} prepend(n){this.prepended=n} focus(){} replaceChildren(){this.innerHTML=''}
 getContext(){return {fillStyle:'',strokeStyle:'',fillRect(){},createRadialGradient(){return {addColorStop(){}}},beginPath(){},moveTo(){},lineTo(){},stroke(){}}}
}
const elements=new Map();
const document={getElementById(id){if(!elements.has(id))elements.set(id,new Node(id));return elements.get(id)},addEventListener(){},createElement(id){return new Node(id)},hidden:false};
const messages=[];const parent={postMessage(d){messages.push(d)}};const ctx=vm.createContext({console,document,parent,window:{addEventListener(){}},performance:{now:()=>100},matchMedia:()=>({matches:true,addEventListener(){}}),addEventListener(){}});
function run(code){return vm.runInContext(code,ctx)}
run(fs.readFileSync(dir+'/data.js','utf8'));run(fs.readFileSync(dir+'/atlas.js','utf8'));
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
console.log('PASS — original 80 public systems, all native chart bounds, zoom/fit, visual mode switching, search, orbital view, faction filtering, alternate galaxy, deep sky, contract location publication.');
