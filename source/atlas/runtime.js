import {createCatalogue} from './catalogue.js';
import {initializeDock} from './dock.js';
import {completeAntariSector} from './antari.js';
import {initializeAtlasChrome} from './chrome.js';
import {transitionView} from '../shared/transitions';
import {loadSpaceView} from './load-space-view';
// Imperative renderer: owns only dynamic chart and dossier descendants.
export function initializeAtlas(){
let {fronts,systems,lanes,factions,syndicates,secret,voidSeal}=createCatalogue();
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const galaxyList=[["Astari Gemini","The known spiral"],["Ilyon Cloud","Companion dwarf galaxy"],["Vesper Crown","Distant ring galaxy"]],districts=[["Orison Straits","A survey corridor through the Ilyon tidal stream.",1,-450,-30],["Mirror Shoals","Cold islands of dust and scattered planetary debris.",1,880,-30],["Lantern Arc","A lit chain of relay harbors along the inner ring.",2,-450,-30],["The Black Sound","A debris shelf at the edge of the Crown’s dark band.",2,880,-30]],outerAnomalies=[["The Borrowed Minute","Clock lens",1,630,65,"Four calibrated clocks disagree about which minute preceded arrival. Their departure records still match."],["Widow Glass","Debris caustic",1,745,505,"A dark arc magnifies the last sunlight to strike a planet before its crust broke. Surveyors can watch a coast that has ceased to exist."],["The Unlit Bell","Gravity echo",2,690,60,"A pulse rings on the hull at regular intervals. Each return sounds one deck lower than the last."],["Pale Undertow","Tidal filament",2,725,520,"Dust runs uphill along an invisible knot. An unmanned probe drifted into it stern first and transmitted a photograph of its own wake from ahead."]];
let galaxy=0,selectedDistrict=0,outerRecord=0,hiddenDeck=false,unlocked=false,approach=null;
function diffuseClouds(){
 let art='<defs><radialGradient id="atlasGas"><stop stop-color="white" stop-opacity=".8"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient><mask id="atlasGasMask" maskContentUnits="objectBoundingBox" x="0" y="0" width="100%" height="100%"><ellipse cx=".5" cy=".5" rx=".5" ry=".5" fill="url(#atlasGas)"/></mask></defs>';
 for(const [name,type,x,y,color] of skySites.filter(s=>/nebula|nursery|remnant/i.test(s[1]))){
 const rand=seeded(name.charCodeAt(0)*997);for(let i=0;i<9;i++){const dx=(i-4)*43,dy=Math.sin(i*.83)*40+rand()*32;art+='<ellipse pointer-events="none" mask="url(#atlasGasMask)" fill="'+color+'" opacity=".34" cx="'+(x+dx)+'" cy="'+(y+dy)+'" rx="'+(80+rand()*100)+'" ry="'+(40+rand()*70)+'"/>'}}
 return art;
}

let gang=-1;
let filter=-1, sub=-1, selected=0, planet=0, page='system', scale=1, dx=0, dy=0;
let detailedSymbols=false;
let depthView=null,depthMode=false,depthLoading=false;
function syncSpaceView(){
 const active=depthMode&&(page!=='void'||!!voidRecord);
 $('space-view').hidden=!active;$('space-hud').hidden=!active;$('space-tools').hidden=!active;
 $('depth-view').hidden=page==='void'&&!voidRecord;
 $('atlas-back-button').setAttribute('aria-label',page==='system'&&orbitOpen||page==='void'?'Back to sector':'Back to rulebook');
 $('depth-view').setAttribute('aria-pressed',String(depthMode));$('depth-view').textContent=depthMode?'2D chart':'3D view';
 $('atlas-help').textContent=active?'Select a star or planet to explore. Drag to orbit · Right-drag to pan · Scroll to zoom · Reset camera restores the view.':'Select a system to explore its worlds. Drag to pan · Scroll or use + / − to zoom · Fit resets the chart.';
 $('map-style').hidden=active||(page==='system'&&orbitOpen)||page==='void';
 $('zoom-level').hidden=active||(page==='system'&&orbitOpen)||page==='void';
 for(const id of ['map','field']){$(id).toggleAttribute('inert',active);$(id).setAttribute('aria-hidden',String(active));}
 if(!depthView)return;
 depthView.setVisible(active);
 if(!active)return;
 const local=page==='system'&&orbitOpen,s=systems[selected];
 depthView.setScene({
  void:page==='void'&&!!voidRecord,
  antari:hiddenDeck,
  galactic:page!=='void'&&!hiddenDeck&&galaxy===0,
  nebulae:hiddenDeck||galaxy?[]:skySites.filter(s=>/nebula|nursery|remnant/i.test(s[1])).map(s=>({name:s[0],x:s[2],y:s[3],color:s[4]})),
  systems:(page==='void'?[]:sector()).map(v=>({id:v.id,x:v.x,y:v.y,faction:v.f,color:factions[v.f].color,starColor:star(v).color,capital:!!v.cap,selected:page==='system'&&v===s,dim:!matches(v)})),
  lanes,
  local:local?{id:s.id,star:star(s).name,color:star(s).color,belt:s.belt||null,port:s.port?.[0]||null,stars:s.stars?.map(([name,,color])=>({name,color})),planets:s.worlds.map((p,i)=>({name:p[0],climate:p[1],kind:p[5],selected:i===planet,ring:!!p[8]?.ring,moons:p[8]?.moons||[]}))}:null,
  motion:playOrbits&&atlasShown&&!document.hidden,
 });
 $('space-caption').textContent=page==='void'?'The Void · Animated singularity · Drag to orbit':local?'Select a planet · Drag to orbit · Scroll to zoom':'Select a star · Drag to orbit · Scroll to zoom';
 stopOrbit();
}
function depthFallback(error){
 depthMode=false;depthView?.dispose();depthView=null;
 $('space-view').replaceChildren();
 const message=String(error?.message||error||'');
 const graphics=message==='ATLAS_WEBGL_UNAVAILABLE',lost=message==='ATLAS_CONTEXT_LOST';
 const loading=/import|fetch|module|load.*script/i.test(message);
 $('space-error-message').textContent=graphics?'The browser could not start WebGL 2. Enable graphics acceleration in your browser settings, restart the browser, then retry 3D.':lost?'The graphics connection was interrupted. Retry 3D to reconnect.':loading?'The 3D files could not load. Check your connection or reload the Atlas to get the latest files.':'The 3D scene could not start. Retry 3D or reload the Atlas.';
 $('space-reload').hidden=graphics||lost;
 $('space-status').hidden=false;
 syncSpaceView();refreshMotion();
}
$('space-retry').onclick=()=>$('depth-view').click();
$('space-dismiss').onclick=()=>$('space-status').hidden=true;
$('space-reload').onclick=()=>location.reload();
$('depth-view').onclick=async()=>{
 if(depthLoading)return;
 if(depthMode){depthMode=false;syncSpaceView();refreshMotion();return;}
 const btn=$('depth-view');depthLoading=true;btn.disabled=true;btn.textContent='Loading 3D…';$('space-status').hidden=true;$('space-loading').hidden=false;
 try{
  if(!depthView){const {createSpaceView}=await loadSpaceView();depthView=createSpaceView($('space-view'),{onSystem:id=>choose(number(id)),onPlanet:i=>action('planet',i),onError:depthFallback});}
  depthMode=true;syncSpaceView();
 }catch(error){console.warn('3D atlas could not start',error);depthFallback(error);}
 finally{depthLoading=false;btn.disabled=false;requestAnimationFrame(()=>$('space-loading').hidden=true);}
};
$('space-plus').onclick=()=>depthView?.zoom(1.25);
$('space-minus').onclick=()=>depthView?.zoom(1/1.25);
$('space-fit').onclick=()=>depthView?.fit();
function clearHeading(pair,label,here){const [cx,cy]=pair,half=label.length*8+12;let best=pair,margin=-Infinity;for(const y of [0,-100,100,-170,170])for(const x of [0,-120,120,-210,210]){const ax=cx+x,ay=cy+y;const clearance=Math.min(...here.map(s=>Math.hypot(Math.max(0,Math.abs(s.x-ax)-half),Math.max(0,Math.abs(s.y-ay)-17))));if(clearance>90)return [ax,ay];if(clearance>margin){margin=clearance;best=[ax,ay]}}return best}
const coords=[[-120,-390],[-130,930],[880,-526],[785,1070],[420,40],[1510,-195]];
const isHidden=s=>s.f===4, sector=()=>systems.filter(s=>isHidden(s)===hiddenDeck && (s.gal||0)===galaxy);
const matches=s=>(gang<0||syndicates[gang].sites.some(([id])=>id===s.id))&&(filter<0||filter===s.f)&&(sub<0||s.sub===sub);
const number=id=>systems.findIndex(s=>s.id===id);
const button=(label,act,value,cl='')=>'<button class="'+cl+'" data-act="'+act+'" data-v="'+value+'">'+label+'</button>';
const section=h=>'<div class="section">'+h+'</div>';
const tag=s=>'<div class="eyebrow">'+esc(s)+'</div>';
let frontierArea=0,frontierContact=0;
function centerSurvey(x,y,k){const [cx,cy]=chartCenter();scale=k;dx=cx-x*k;dy=cy-y*k;transform()}
function surveyPage(mode,i,j=0){galaxy=0;
 if(mode!=='uncharted'&&(!fronts[i]||(mode==='contact'&&!fronts[i].contacts[j])))return;
 hiddenDeck=false;filter=sub=gang=-1;page=mode;frontierArea=i;frontierContact=j;
 if(mode==='uncharted')resetView();
 else if(mode==='contact'){const c=fronts[i].contacts[j];centerSurvey(c[1],c[2],2.5)}
 else{const a=fronts[i],points=[...a.contacts.map(c=>[c[1],c[2]]),...a.ports.map(id=>{const s=systems[number(id)];return [s.x,s.y]})];const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);centerSurvey((Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2,2.25)}
 update()
}
function frontierPanel(){
 const a=fronts[frontierArea],c=a?.contacts[frontierContact];
 const areas=fronts.map((v,i)=>button(esc(v.dir+' · '+v.name)+'<small>'+v.ports.map(esc).join(' / ')+'</small>','survey',i,'listbtn')).join('');
 if(page==='uncharted')return section(tag('Survey register')+'<h2>Uncharted space</h2><p>Eight charted ports mark the edge of regular traffic. Beyond them, hollow diamonds mark unverified readings. Dotted traces show the direction of a sighting. A safe jump has yet to be logged.</p>')+section(tag('Choose a frontier')+areas);
 if(page==='survey')return section(button('All frontiers','uncharted',0,'jump')+tag(a.dir+' frontier')+'<h2>'+esc(a.name)+'</h2>')+section(tag('Last charted ports')+a.ports.map(id=>sysButton(systems[number(id)])).join(''))+section(tag('Unverified contacts')+a.contacts.map((v,j)=>button(esc(v[0])+'<small>'+esc(v[3])+'</small>','contact',frontierArea+','+j,'listbtn')).join(''));
 const port=a.ports[frontierContact===0?0:1];
 return section(button(esc(a.name),'survey',frontierArea,'jump')+tag(c[3])+'<h2>'+esc(c[0])+'</h2><p>'+esc(c[4])+'</p>')+section(tag('Survey objective')+'<p>'+esc(c[5])+'</p>')+section(tag('Last reported from')+sysButton(systems[number(port)]));
}
function surveyMarks(){
 const color='#e8c5ff';
 return fronts.map((a,i)=>{
 const chosen=['survey','contact'].includes(page)&&frontierArea===i;
 const opacity=chosen||page==='uncharted'||filter<0&&gang<0?1:.32;
 let svg='<g opacity="'+opacity+'">';
 for(const [j,c] of a.contacts.entries()){
  const port=systems[number(a.ports[j===0?0:1])];
  svg+='<line x1="'+port.x+'" y1="'+port.y+'" x2="'+c[1]+'" y2="'+c[2]+'" stroke="'+color+'" stroke-opacity=".57" stroke-width="1.7" stroke-dasharray="2 7"/>';
 }
 const titlePos=[ [110,-603],[185,1250],[-665,80],[2155,85] ][i];
 svg+='<text x="'+titlePos[0]+'" y="'+titlePos[1]+'" fill="'+color+'" text-anchor="middle" class="front-name">'+esc(a.name)+'</text>';
 for(const [j,c] of a.contacts.entries()){
  svg+='<g role="button" tabindex="0" class="node contact" aria-label="'+esc('Uncharted contact '+c[0])+'" data-contact="'+i+','+j+'" transform="translate('+c[1]+' '+c[2]+')"><title>'+esc(c[0]+' · '+c[3])+'</title><circle r="22" fill="transparent"/><path d="M0 -12 L12 0 L0 12 L-12 0 Z" fill="#141723" stroke="'+color+'" stroke-width="2"/>';
  if(chosen&&page==='contact'&&frontierContact===j)svg+='<circle r="19" fill="none" stroke="#ffd490"/>';
  svg+='<text y="33" text-anchor="middle">'+esc(c[0])+'</text></g>';
 }
 return svg+'</g>'}).join('');
}

const skySites=[["Mothlight Nebula", "Reflection nebula", -106, -563, "#87bde0", "Dust scatters the cold light of Linnet\u2019s neighbor. The brightest blue patch moves against the traffic beacons as the viewing angle changes."], ["The Ember Fan", "Emission nebula", 1325, -343, "#ea8880", "A young cluster lights a fan of hydrogen on the edge of the clan road. Captains navigate by the dark notches cut into its rim."], ["Widow\u2019s Veil", "Dark nebula", -658, 409, "#ab9aca", "The dust hides a clean strip of background stars. Survey plates taken a century apart show one more star missing along the strip."], ["The Glass Nursery", "Stellar nursery", 1183, 928, "#b7a2ea", "Protostars heat the dust from inside. Every bright knot on the survey chart is still drawing in material."], ["The Latch", "Pulsar", 414, 497, "#9dddeb", "Its beam crosses the receivers at a precise interval. Once each winter an extra pulse arrives on the channel used only for distress calls."], ["Black Buoy", "Gravitational lens", 47, 1037, "#dbaccb", "A dead star behind the lens appears as two thin arcs. Salvagers once followed one arc for six days and returned to their own wake."], ["Unlit Passenger", "Rogue giant", -670, -262, "#b6cbad", "A world with no sun drifts between lanes. Its hot interior is detectable in infrared. Its silhouette is easiest to see when it eclipses a whole cluster."], ["The Bell Shell", "Supernova remnant", 1787, 857, "#b2b6ee", "A thin shell of expanding gas carries the metals of a dead sun. Along one filament, the radio hiss rises and falls like a struck bell."]];
skySites.push(['The Blue Loom','Emission nebula',-800,-430,'#54b4cd','A filament of ionized gas stretches across the western survey lanes. Its dark folds mark pockets of cold molecular dust.'],['Crownwake','Supernova remnant',1620,1040,'#ca8ad7','An expanding shell of debris briefly eclipses the navigation beacons each orbit.'],['Cinder Thread','Comet stream',250,1120,'#8cbbdc','A long train of icy fragments lights up as it crosses the plane of the galaxy.']);
let orbitOpen=false,voidRecord=null,echo=0,skyIndex=0;
const stellarTypes=[['amber dwarf','#ffbf64'],['white main-sequence star','#d4eaff'],['red dwarf','#ff7962'],['golden main-sequence star','#ffdf80'],['blue-white star','#9bcaff']];
function star(s){const n=Array.from(s.id).reduce((h,c)=>Math.imul(h,31)+c.charCodeAt(0)>>>0,17),[type,color]=s.f===4?['golden-white four-point star','#fff1bd']:stellarTypes[n%5];return {name:s.sun||s.id+' Prime',type,color}}
const angles=[-.79,2.9,-1.94,.66,2.04,-.24];
function solar(s,x,y,r){
 if(s.stars)return '<g class="binary-primary" transform="translate('+x+' '+y+')">'+s.stars.map(([name,,color],j)=>'<g transform="translate('+((j?1:-1)*r*.92)+' 0) scale('+r*.068+')"><title>'+esc(name)+'</title><circle r="16" fill="'+color+'" opacity=".16"/><path d="M0 -16Q2 -2 15 0Q2 2 0 16Q-2 2 -15 0Q-2 -2 0 -16Z" fill="'+color+'"/></g>').join('')+'</g>';
 const c=star(s).color;return '<g transform="translate('+x+' '+y+')"><circle r="'+r*1.9+'" fill="'+c+'" opacity=".12"/><circle r="'+r*1.34+'" fill="'+c+'" opacity=".19"/>'+(s.f===4?'<path class="antari-primary" transform="scale('+r/10+')" d="M0 -19 Q2 -2 17 0 Q2 2 0 19 Q-2 2 -17 0 Q-2 -2 0 -19Z" fill="#ffe5a0" stroke="#fff7de" stroke-width="1"/>':'<circle r="'+r+'" fill="'+c+'"/>')+'<circle r="'+r*.45+'" fill="#fffbed"/></g>'}
function orbitRadius(n,j,small){return small?(n===1?27:13+j*(27.2/(n-1))):(n===1?225:82+j*(312/(n-1)))}
function body(p,r){const a=p[8]||{},ring='<ellipse rx="'+(r*1.66)+'" ry="'+(r*.36)+'" transform="rotate(-22)" fill="none" stroke="#d4b892" stroke-width="'+r*.19+'"/>';return (a.ring?ring:'')+'<image href="'+p[6]+'" x="'+(-r)+'" y="'+(-r)+'" width="'+2*r+'" height="'+2*r+'"/>'+(a.ring?'<path transform="rotate(-22)" d="M '+(-r*1.66)+' 0 a '+r*1.66+' '+r*.36+' 0 0 0 '+r*3.32+' 0" fill="none" stroke="#eed3a4" stroke-width="'+r*.14+'"/>':'')+(a.moons||[]).map((m,i)=>'<circle cx="'+r*(1.02+i*.53)+'" cy="'+r*(-.85+i*.29)+'" r="'+r*(.18-i*.02)+'" fill="#cad5db"><title>'+esc(m)+'</title></circle>').join('')}
function belt(s,small){if(!s.belt)return '';const rand=seeded(s.id.charCodeAt(0)*91+s.id.length);let b='';for(let i=0;i<(small?53:320);i++){const a=6.283*rand(),r=(small?29:269)+(rand()-.5)*(small?1.9:10);b+='<circle cx="'+(r*Math.cos(a)).toFixed(1)+'" cy="'+(.65*r*Math.sin(a)).toFixed(1)+'" r="'+(small?.42:.65+rand()*1.1).toFixed(2)+'" fill="#bac8c5" opacity=".72"/>'}return '<g><title>'+esc(s.belt)+'</title>'+b+'</g>'}
function diagram(s,small){const n=s.worlds.length,st=star(s),tilt=small?.76:.65;let rails='',bodies='';s.worlds.forEach((p,j)=>{const r=orbitRadius(n,j,small),x=r*Math.cos(angles[j]),y=r*tilt*Math.sin(angles[j]);rails+='<ellipse rx="'+r+'" ry="'+r*tilt+'" fill="none" stroke="#9ab3c2" stroke-opacity=".48" stroke-width="'+(small?.62:1.3)+'"/>';bodies+='<g '+(small?'':'class="orb-body" tabindex="0" role="button" aria-pressed="'+(j===planet)+'" aria-label="Select '+esc(p[0])+'" data-act="planet" data-v="'+j+'" ')+'transform="translate('+x+' '+y+')">'+(small?'':'<circle r="27" fill="transparent"/><circle class="orbit-ring" r="23" fill="#09121d" stroke="'+(planet===j?'#ffdba0':'#4d6274')+'"/>')+(small?body(p,5.4):'<g class="spinning-world">'+body(p,p[5]==='gas'?24:19)+'</g>')+(small?'':'<text text-anchor="middle" y="44">'+esc(p[0])+'</text>')+'</g>'});return rails+belt(s,small)+(small?solar(s,0,0,5.9):'<g class="spinning-primary">'+solar(s,0,0,22)+'<path d="M-12 -5q4 -10 12 -9" stroke="#fff3ce" opacity=".7" fill="none" stroke-width="2"/></g>')+(small?'':'<text class="star-label" text-anchor="middle" y="53">'+esc(st.name)+'</text>')+bodies}
function portIcon(x,y){return '<g transform="translate('+x+' '+y+')" fill="#0a1923" stroke="#a6f5ed" stroke-width="1.5"><rect x="-11" y="-4" width="6" height="8"/><rect x="5" y="-4" width="6" height="8"/><path d="M-5 0H5M0 -12V12"/><circle r="4"/></g>'}
function miniature(s){return '<ellipse rx="46" ry="37" fill="#07111b" opacity=".85"/>'+'<g transform="scale(1.18)">'+diagram(s,true)+'</g>'+(s.port?portIcon(43,-32):'')}
// The default navigation symbols communicate star class, faction and port at a glance.
function navigationSymbol(s){
 const c=star(s).color,f=factions[s.f].color;
 const r=s.cap?19:13;
 const glow='<circle r="'+(r*2.6)+'" fill="'+c+'" opacity=".055"/><circle r="'+(r*1.65)+'" fill="'+c+'" opacity=".15"/>';
 const spark='<path d="M0 '+(-r*1.8)+'L'+(r*.45)+' '+(-r*.45)+'L'+(r*1.8)+' 0L'+(r*.45)+' '+(r*.45)+'L0 '+(r*1.8)+'L'+(-r*.45)+' '+(r*.45)+'L'+(-r*1.8)+' 0L'+(-r*.45)+' '+(-r*.45)+'Z" fill="'+c+'" opacity=".65"/>';
 return '<g class="navigation-symbol">'+glow+spark+'<circle class="core" r="'+r+'" fill="'+c+'" stroke="#f8fbff" stroke-width="1.8"/><circle r="'+(r*.44)+'" fill="#fff" opacity=".9"/><circle class="faction-ring" r="'+(r+12)+'" fill="none" stroke="'+f+'" stroke-opacity=".92" stroke-width="2.8"/>'+(s.port?'<rect x="24" y="-32" width="13" height="13" rx="2" fill="#101d2d" stroke="#91f6ef" stroke-width="2.4"/>':'')+'</g>';
}
function largeOrbit(s){return '<g transform="translate(487 304)">'+diagram(s,false)+(s.port?'<g transform="translate(240 -180)">'+portIcon(0,0)+'<text text-anchor="middle" y="32">'+esc(s.port[0])+'</text></g>':'')+'</g>'}
function voidChart(){
 const shards=Array.from({length:9},(_,i)=>{const a=i*2.399,r=175+(i%3)*38,x=500+Math.cos(a)*r*1.6,y=310+Math.sin(a)*r;return '<g transform="translate('+x+' '+y+') rotate('+i*41+')"><path d="M-24 -13L-8 -28L12 -24L3 -4L-18 7Z" fill="#725a78" stroke="#d3a0bb"/><path d="M11 -8L32 -15L38 10L18 24L7 13Z" fill="#403d63" stroke="#8fa6d4"/><path d="M-5 12L9 26L-11 36L-23 21Z" fill="#80586a"/><circle cx="8" cy="2" r="4" fill="#ffc2a0"/></g>'}).join('');
 const ripples=Array.from({length:6},(_,i)=>'<ellipse class="void-reality-wave" style="animation-delay:-'+i*2+'s" rx="'+(85+i*27)+'" ry="'+(65+i*23)+'" fill="none" stroke="#b6a2ff" stroke-width="1.5" opacity=".22"/>').join('');
 return '<image href="'+voidRecord.plate+'" width="1000" height="620" opacity=".4" preserveAspectRatio="xMidYMid slice"/>'+shards+'<g transform="translate(500 310)"><g class="void-drift">'+ripples+'<g class="void-accretion"><ellipse rx="144" ry="53" fill="none" stroke="#9e67ff" stroke-width="26" opacity=".28"/><ellipse rx="134" ry="42" fill="none" stroke="#ffae6a" stroke-width="9"/><ellipse rx="119" ry="34" fill="none" stroke="#fff0bf" stroke-width="3" stroke-dasharray="90 18 35 9"/></g><circle r="60" fill="#010107" stroke="#d8c4ff" stroke-width="3"/><path d="M-145 0Q0 100 145 0" fill="none" stroke="#ffc88c" stroke-width="8"/></g><text text-anchor="middle" y="146" fill="#d6bbf8">CENTRAL SINGULARITY</text></g>';
}
function antariVeil(){
 const home=sector().find(s=>s.id==='Atos');if(!home)return '';
 return '<defs><radialGradient id="antari-veil"><stop stop-color="#63e4df" stop-opacity=".15"/><stop offset=".55" stop-color="#9d50df" stop-opacity=".22"/><stop offset="1" stop-color="#391356" stop-opacity="0"/></radialGradient></defs><g pointer-events="none" transform="translate('+home.x+' '+home.y+')"><ellipse rx="680" ry="570" fill="url(#antari-veil)"/>'+[355,410,465].map((r,i)=>'<g class="antari-seal" style="animation-direction:'+(i===1?'reverse':'normal')+'"><circle r="'+r+'" fill="none" stroke="'+(i===1?'#77d7db':'#b68cf6')+'" stroke-width="1" stroke-opacity=".28" stroke-dasharray="2 12 30 12"/></g>').join('')+'</g>';
}
skySites.push(...[["Vesper Arc","Emission nebula",-445,-220,"#e8a2ca","A rose-colored shell curves around an open cavity. Pilots following the Marrow Quay approach use the break in its blue rim to check their heading.","../assets/images/de9375015e4f905702dd.jpg"],["The Lantern Pillars","Stellar nursery",1190,-490,"#edc687","Three columns of cold dust turn gold along their eastern edges. Young stars shine through the narrow gap between the two tallest columns.","../assets/images/71d4c30288b3d3768f4c.jpg"],["Cinder Spire","Dark nebula",925,930,"#ccabc6","A hooked column cuts across a field of violet light. From the southern lanes its amber edge appears first, hours before the silhouette clears the dust.","../assets/images/2ac32f61face2d4b5642.jpg"]]);
function skyPanel(){const s=skySites[skyIndex];return (page==='skyobject'?section(tag(s[1])+'<h2>'+esc(s[0])+'</h2>'+(s[6]?'<img class="nebula-plate" alt="'+esc(s[0])+'" src="'+s[6]+'">':'')+'<p>'+esc(s[5])+'</p>'):'')+section(tag('Deep sky')+'<h2>Survey catalogue</h2>'+skySites.map((a,i)=>button(esc(a[0])+'<small>'+esc(a[1])+'</small>','skyobject',i,'listbtn')).join(''))}
function skyMarks(){return skySites.map(([name,type,x,y,color,,art],i)=>{
 if(art)return '<g class="sky-site" transform="translate('+x+' '+y+')" role="button" tabindex="0" data-sky="'+i+'" aria-label="'+esc(name)+'"><title>'+esc(name)+'</title><image x="-155" y="-136" width="310" height="272" preserveAspectRatio="xMidYMid slice" href="'+art+'" mask="url(#cloud-edge)" opacity=".88" pointer-events="none"/><circle r="22" fill="transparent"/><circle r="6" fill="#0c1020" stroke="'+color+'"/><text text-anchor="middle" y="25" fill="'+color+'">'+esc(name)+'</text></g>';
const rand=seeded(i*19+31),cloud=['nebula','nursery','remnant'].some(t=>type.toLowerCase().includes(t));let wisps='';if(cloud)for(let j=0;j<35;j++){const t=rand()*6.28,rx=25+rand()*77,r=25+rand()*31;wisps+='<ellipse cx="'+Math.cos(t)*rx+'" cy="'+Math.sin(t)*rx*.46+'" rx="'+r+'" ry="'+r*.62+'" fill="url(#haze'+i+')"/>'}return '<defs><radialGradient id="haze'+i+'"><stop stop-color="'+color+'" stop-opacity=".14"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs><g class="sky-site" transform="translate('+x+' '+y+')" role="button" tabindex="0" data-sky="'+i+'" aria-label="'+esc(name)+'"><title>'+esc(type)+'</title>'+wisps+'<circle r="25" fill="transparent"/><path d="M-11 0H-4M4 0H11M0 -11V-4M0 4V11" fill="none" stroke="'+color+'" stroke-width="2"/><circle r="6" fill="none" stroke="'+color+'"/><text text-anchor="middle" y="24" fill="'+color+'">'+esc(name)+'</text></g>'}).join('')}

function showVoid(){galaxy=0;orbitOpen=false;hiddenDeck=false;filter=sub=gang=-1;page='void';update()}
function realmPanel(){
 if(!voidRecord)return section(tag('Sealed chart')+'<h2>The Void</h2><p>Enter a Vodyani access code to open this space.</p>'+button('Enter Vodyani code','voidkey',0,'jump'));
 return section(tag('Unbounded field')+'<h2>'+esc(voidRecord.name)+'</h2><h3>'+esc(voidRecord.entity)+'</h3><p>'+esc(voidRecord.lore)+'</p>')+section(tag('Recorded disturbances')+'<div class="picks">'+voidRecord.phenomena.map(([name],i)=>button(esc(name),'echo',i,echo===i?'active':'')).join('')+'</div><p>'+esc(voidRecord.phenomena[echo][1])+'</p>');
}
function localChart(){
 const local=page==='system'&&orbitOpen,abyss=page==='void',special=local||abyss;
 $('field').toggleAttribute('hidden',!special);$('map').toggleAttribute('hidden',special);$('sky').hidden=abyss;$('field').style.background=abyss?'#030208':'';$('backchart').hidden=!special;
 for(const id of ['fit','minus','plus','map-style','zoom-level'])$(id).hidden=special;
 $('galaxy-legend').hidden=special;
 $('orbit-motion').hidden=!local;stopOrbit();if(!special){$('field').innerHTML='';return}
 $('field').setAttribute('aria-label',local?'Orbital diagram of '+systems[selected].id:'Vodyani energy field');
 $('chartTitle').textContent=local?systems[selected].id+' · orbital chart':'The Void';
 $('count').textContent=local?'Orbital diagram · not to scale':voidRecord?'Vodyani space':'Access code required';
 $('field').innerHTML=local?largeOrbit(systems[selected]):voidRecord?voidChart():'<rect width="1000" height="620" fill="#0b0914"/><text x="500" y="303" text-anchor="middle">Vodyani space · sealed</text>';
 if(local){const sys=systems[selected];for(const node of $('field').querySelectorAll('.orb-body')){const w=sys.worlds[Number(node.dataset.v)];if(w)addContractMarker(node,sys.id,w[0],30,-30)}startOrbit();}
}



let contractMarkers=[];
const contractMatches=(system,planet)=>contractMarkers.filter(m=>m.system===system&&(planet===undefined||m.planet===planet));
function sendContractLocations(){parent.postMessage({kind:'astari-contract-locations',locations:systems.filter(s=>!isHidden(s)||unlocked).map(s=>({system:s.id,planets:s.worlds.map(p=>p[0])}))},'*')}
function openContracts(system,planet){const ids=contractMatches(system,planet).map(m=>m.id);if(ids.length)parent.postMessage({kind:'astari-contract-open',ids},'*')}
function addContractMarker(node,system,planet,x,y){
 const list=contractMatches(system,planet);if(!list.length)return;
 const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g');
 g.setAttribute('transform','translate('+x+' '+y+')');g.setAttribute('class','contract-marker');g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',list.length+' available mission'+(list.length===1?'':'s')+' at '+(planet||system));g.style.cursor='pointer';
 g.innerHTML='<circle r="16" fill="#101924" stroke="#ffc572" stroke-width="2.6"/><path d="M0 -8V2M0 8v.1" stroke="#ffc572" stroke-width="5" stroke-linecap="round"/>';
 g.addEventListener('pointerdown',event=>event.stopPropagation());
 g.addEventListener('click',event=>{event.stopPropagation();openContracts(system,planet)});
 g.addEventListener('keydown',event=>{if(['Enter',' '].includes(event.key)){event.preventDefault();event.stopPropagation();openContracts(system,planet)}});
 node.append(g);
}
window.addEventListener('message',event=>{
 if(event.source!==parent||!event.data||typeof event.data!=='object')return;
 const d=event.data;
 if(d.kind==='astari-contract-request')sendContractLocations();
 else if(d.kind==='astari-contracts'&&Array.isArray(d.missions)){
   contractMarkers=d.missions.filter(m=>m&&typeof m.id==='string'&&typeof m.system==='string'&&typeof m.planet==='string');
   renderMap();localChart();side();
 }else if(d.kind==='astari-contract-locate'){
   const i=number(d.system),s=systems[i];if(!s||isHidden(s)&&!unlocked)return;
   choose(i,Math.max(0,s.worlds.findIndex(w=>w[0]===d.planet)));
 }
});

function chartBounds(){
 if(hiddenDeck){const here=sector(),xs=here.map(s=>s.x),ys=here.map(s=>s.y);return [Math.min(...xs)-140,Math.min(...ys)-110,Math.max(...xs)-Math.min(...xs)+280,Math.max(...ys)-Math.min(...ys)+220]}
 if(galaxy)return [0,-100,1330,820];
 const points=sector().map(s=>[s.x,s.y]).concat(skySites.map(v=>[v[2],v[3]]));
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const left=Math.min(...xs)-110,top=Math.min(...ys)-105;
 return [left,top,Math.max(...xs)-left+110,Math.max(...ys)-top+105];
}
function chartCenter(){const [x,y,w,h]=chartBounds();return [x+w/2,y+h/2]}
function renderMap(){
 $('map').setAttribute('viewBox',chartBounds().join(' '));
 const here=sector(), eligible=here.filter(matches);
 $('count').textContent=eligible.length+' / '+here.length+' systems';
 $('chartTitle').textContent=hiddenDeck?'Off-galaxy · Antari sector':galaxy?galaxyList[galaxy][0]:'Known galaxy';
 $('layer').hidden=!unlocked;$('layer').textContent=hiddenDeck?'Known galaxy':'Antari sector';
 const names=new Set(here.map(s=>s.id));
 let marks=hiddenDeck?antariVeil():galaxy?outerMarks():'<defs><radialGradient id="cloud-fade"><stop offset="0.3" stop-color="white"/><stop offset="0.7" stop-color="#bbb"/><stop offset="1" stop-color="black"/></radialGradient><mask id="cloud-edge" maskUnits="userSpaceOnUse" x="-155" y="-136" width="310" height="272"><ellipse rx="155" ry="136" fill="url(#cloud-fade)"/></mask></defs>'+diffuseClouds()+skyMarks();
 for(let i=0;i<factions.length;i++){
  if(galaxy||(i===4)!==hiddenDeck)continue;
  const loc=clearHeading(coords[i],factions[i].name,here);marks+='<text class="region" text-anchor="middle" x="'+loc[0]+'" y="'+loc[1]+'" fill="'+factions[i].color+'" opacity="'+(filter<0||filter===i?1:.35)+'">'+esc(factions[i].name)+'</text>';
 }
 for(const [a,b,war] of lanes){
  if(!names.has(a)||!names.has(b))continue;
  const s=systems[number(a)],t=systems[number(b)], bright=matches(s)||matches(t);
  marks+='<line x1="'+s.x+'" y1="'+s.y+'" x2="'+t.x+'" y2="'+t.y+'" stroke="'+(war?'#ff9685':s.f===t.f?factions[s.f].color:'#b9c7d3')+'" stroke-opacity="'+(bright?.72:.09)+'" stroke-width="'+(war?2.8:1.8)+'" '+(war?'stroke-dasharray="6 6"':'')+'/>';
 }
 const occupied=[];
 for(const s of here){
  const i=number(s.id),active=page==='system'&&i===selected,f=factions[s.f],world=s.worlds[active?planet:0];const label=systemLabel(s,here,occupied);
  marks+='<g class="node" role="button" tabindex="0" aria-label="Open '+esc(s.id)+' orbital chart" data-capital="'+(s.cap?'true':'false')+'" data-selected="'+active+'" data-node="'+i+'" transform="translate('+s.x+' '+s.y+')" opacity="'+(matches(s)?1:.33)+'"><title>'+esc(s.id+' · '+star(s).name+' · '+s.worlds.length+' worlds')+'</title><circle r="57" fill="transparent"/>'+(detailedSymbols?miniature(s):navigationSymbol(s))+(/^(Ilyon Cloud|Vesper Crown) Gate$/.test(s.id)?'<path d="M0 -54L54 0 0 54 -54 0z" fill="none" stroke="#7ee7ea" stroke-width="4"/>':'')+(s.cap?'<circle r="54" stroke="'+f.color+'" fill="none"/>':'')+(active?'<circle r="57" fill="none" stroke="#ffdf97" stroke-dasharray="8 5"/>':'')+'<text x="'+label.x+'" y="'+label.y+'" text-anchor="middle">'+esc(s.id)+'</text></g>';
 }
 $('plot').innerHTML=marks;transform();for(const node of $('plot').querySelectorAll('[data-node]')){const sys=systems[Number(node.dataset.node)];if(sys&&matches(sys))addContractMarker(node,sys.id,undefined,42,-52)}
 $('filters').innerHTML=[{name:'All factions',color:'#bbc9cf'},...factions].map((f,k)=>'<button class="chip" data-f="'+(k-1)+'" aria-pressed="'+(filter===k-1)+'"><i class="dot" style="--c:'+f.color+'"></i>'+esc(f.name)+'</button>').join('');
}
function transform(){$('plot').setAttribute('transform','translate('+dx+' '+dy+') scale('+scale+')');$('zoom-level').textContent=Math.round(scale*100)+'%'}
function resetView(){scale=1;dx=dy=0;transform()}
function zoom(k,x=chartCenter()[0],y=chartCenter()[1]){const old=scale;scale=Math.max(.75,Math.min(8,scale*k));dx=x-(x-dx)*scale/old;dy=y-(y-dy)*scale/old;transform()}
function factionPage(f,idx){
 let h=section(tag(f.kind)+'<h2>'+esc(f.name)+'</h2><p>'+esc(f.lore)+'</p><h3>Relations</h3><p>'+esc(f.ties)+'</p>');
 h+=section(tag('Subfactions')+f.subs.map((v,k)=>button(esc(v[0]),'sub',idx+','+k,'listbtn')).join(''));
 const group=sector().filter(s=>s.f===idx);
 if(idx===4&&!unlocked)h+=section(button('Enter Antari code','antarikey',0,'jump'));
 if(idx===4&&approach)h+=section(tag('Keyed approach')+'<p>'+esc(approach.note)+'</p>');
 return h+section(tag('Systems')+(group.length?group.map(s=>sysButton(s)).join(''):'<p>The surviving charts contain no approach coordinates. A navigator’s phrase opens the off-galaxy chart.</p>'));
}
function sysButton(s){return button(esc(s.id)+'<small>'+esc(s.role)+'</small>','sys',number(s.id),'listbtn')}
function side(){
 const f=factions[filter],s=systems[selected];
 let h='';
 if(['galaxies','district','outer-anomaly'].includes(page))h=outerPanel();else if(page==='skyindex'||page==='skyobject')h=skyPanel();else if(page==='void')h=realmPanel();else if(['uncharted','survey','contact'].includes(page))h=frontierPanel();
 else if(page==='gangs'){
  h=section(tag('Port intelligence')+'<h2>Crime syndicates</h2><p>Select a syndicate to locate its known ports.</p>'+syndicates.map((g,i)=>button(esc(g.name)+'<small>'+esc(g.trade)+'</small>','gang',i,'listbtn')).join(''));
 }else if(page==='gang'){
  const g=syndicates[gang];h=section(button('Crime syndicates','gangs',0,'jump')+'<h2>'+esc(g.name)+'</h2>'+tag(g.trade)+'<p>'+esc(g.story)+'</p>')+section(tag('Reported operations')+g.sites.map(([id,note])=>button(esc(id)+'<small>'+esc(note)+'</small>','sys',number(id),'listbtn')).join(''));
 }else if(page==='faction')h=factionPage(f,filter);
 else if(page==='sub'){
  const v=f.subs[sub],items=sector().filter(s=>s.f===filter&&s.sub===sub);
  h=section(button(esc(f.name),'faction',filter,'jump')+'<h2>'+esc(v[0])+'</h2><p>'+esc(v[1])+'</p>')+section(tag('Recorded stations')+(items.length?items.map(sysButton).join(''):'<p>No public coordinates.</p>'));
 }else if(page==='index'){
 h=section(tag('Directory')+'<h2>System index</h2>')+factions.map((v,i)=>section(button(esc(v.name),'faction',i,'jump')+sector().filter(s=>s.f===i).map(sysButton).join('')+(i===4&&!unlocked?'<p>Sector uncharted.</p>':''))).join('');
 }else{
 const gov=factions[s.f],p=s.worlds[planet];
 h='<div class="section system-hero" style="--faction:'+gov.color+'"><div class="hero-kicker">'+tag(s.role)+'<div class="hero-star" aria-hidden="true">✦</div></div><h2>'+esc(s.id)+'</h2>'+button(esc(gov.name),'faction',s.f,'jump faction-pill')+'<p>'+esc(s.note)+'</p>'+button(esc(gov.subs[s.sub][0]),'sub',s.f+','+s.sub,'jump')+'<div class="system-metrics"><div><strong>'+s.worlds.length+'</strong><span>WORLDS</span></div><div><strong>'+lanes.filter(([a,b])=>a===s.id||b===s.id).length+'</strong><span>JUMP LANES</span></div><div><strong>'+(s.port?'Yes':'No')+'</strong><span>PORT</span></div></div></div>';
 if(s.gal)h+=section(button(esc(galaxyList[s.gal][0]),'galaxy',s.gal,'jump')+button(esc(districts[s.district][0]),'district',s.district,'jump'));
 if(s.port)h+=section(tag('Orbital port')+'<h3>'+esc(s.port[0])+'</h3><p>'+esc(s.port[1])+'</p>');
 const sun=star(s);h+=section((s.stars?tag('Binary stars')+s.stars.map(([n,k])=>'<h3>'+esc(n)+'</h3><p>'+esc(k)+'</p>').join(''):tag('System primary')+'<h3>'+esc(sun.name)+'</h3><p>'+esc(sun.type)+'</p>')+(orbitOpen?'':button('View orbital chart','orbit',0,'jump')));
 h+=section(tag('Planetary survey · '+s.worlds.length+(s.worlds.length===1?' world':' worlds'))+(s.worlds.length>1?'<div class="picks">'+s.worlds.map((w,i)=>button('<img src="'+w[6]+'" alt="" width="23" height="23"> '+esc(w[0]),'planet',i,i===planet?'active':'')).join('')+'</div>':'')+'<div class="phead"><div class="globe"><img width="75" height="75" src="'+p[6]+'" alt=""></div><div><div class="pname">'+esc(p[0])+'</div><span class="badge">'+esc(p[7])+'</span><br><span class="muted">'+esc(p[1])+'</span></div></div><dl class="fields"><dt>Flora</dt><dd>'+esc(p[2])+'</dd><dt>Fauna</dt><dd>'+esc(p[3])+'</dd><dt>Landfall</dt><dd>'+esc(p[4])+'</dd>'+(p[8]?.ring?'<dt>Rings</dt><dd>Dust and ice ring system</dd>':'')+(p[8]?.moons?.length?'<dt>Moons</dt><dd>'+p[8].moons.map(esc).join(' · ')+'</dd>':'')+(s.belt?'<dt>Debris</dt><dd>'+esc(s.belt)+'</dd>':'')+'</dl>');
 const contacts=syndicates.map((g,i)=>[g,i,g.sites.find(([id])=>id===s.id)]).filter(v=>v[2]);
 if(contacts.length)h+=section(tag('Syndicate activity')+contacts.map(([g,i,site])=>button(esc(g.name)+'<small>'+esc(site[1])+'</small>','gang',i,'listbtn')).join(''));
 if(approach&&[approach.from,approach.to].includes(s.id)){
  const next=s.id===approach.to?approach.from:approach.to;
  h+=section(tag('Keyed crossing')+'<p>'+esc(approach.note)+'</p>'+button('Chart '+esc(next),'sys',number(next),'jump'));
 }
 const frontier=fronts.findIndex(a=>a.ports.includes(s.id));if(frontier>=0)h+=section(tag('Survey departures')+button(esc(fronts[frontier].name),'survey',frontier,'jump'));
 const links=lanes.filter(([a,b])=>a===s.id||b===s.id);
 h+=section(tag('Outbound lanes')+'<div class="picks">'+links.map(([a,b,war])=>{const n=a===s.id?b:a;return button(((systems[number(n)]?.gal||0)!==(s.gal||0)?'Jump to '+esc(galaxyList[systems[number(n)]?.gal||0][0])+' · ':'')+esc(n)+(war?' ⚑':''),'sys',number(n),'route')}).join('')+'</div>'+(links.some(l=>l[2])?'<small class="muted">⚑ Crossing a war front</small>':''));
 }
 $('panel').innerHTML=h;
 if(page==='system'&&s&&contractMatches(s.id).length){
   const btn=document.createElement('button');btn.type='button';btn.className='mission-banner';btn.textContent='! Available contracts ('+contractMatches(s.id).length+')';
   btn.onclick=()=>openContracts(s.id);$('panel').prepend(btn);
 }
}
function update(){$('galaxy-select').value=String(galaxy);renderMap();localChart();side();$('panel').scrollTop=0;sendContractLocations();syncSpaceView()}
function choose(i,p=0){transitionView(()=>chooseImmediate(i,p))}
function chooseImmediate(i,p=0){
 const s=systems[i];if(!s)return;
 if((s.gal||0)!==galaxy){galaxy=s.gal||0;resetView()}
 if(isHidden(s)!==hiddenDeck){hiddenDeck=isHidden(s);resetView()}
 if(!matches(s)){filter=-1;sub=-1}gang=-1;
 selected=i;planet=p;page='system';orbitOpen=true;
 if(scale!==1||dx||dy){const [cx,cy]=chartCenter();dx=cx-scale*s.x;dy=cy-scale*s.y}
 update();document.dispatchEvent(new Event('astari-atlas-select'));
}
function focusFaction(i,k=-1){if(i===4)galaxy=0;
 gang=-1;filter=i;sub=k;hiddenDeck=i===4&&unlocked;page=i<0?'index':k<0?'faction':'sub';resetView();
 if(i>=0&&i!==4){const group=sector().filter(s=>s.f===i&&(k<0||s.sub===k));if(group.length){const xs=group.map(s=>s.x),ys=group.map(s=>s.y);centerSurvey((Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2,Math.min(4,2700/(Math.max(...xs)-Math.min(...xs)+170),1600/(Math.max(...ys)-Math.min(...ys)+170)))}}
 update();
}
function action(a,v){
 const [i,k]=String(v).split(',').map(Number);
 if(['galaxy','district','outer-anomaly'].includes(a)){openOuter(a,i);return}
 if(['uncharted','survey','contact'].includes(a)){surveyPage(a,i,k??0);return}
 if(a==='gang'||a==='gangs'){galaxy=0;gang=a==='gang'?i:-1;page=a;filter=sub=-1;hiddenDeck=false;resetView();update();return}
 if(a==='skyindex'||a==='skyobject'){galaxy=0;page=a;skyIndex=i;hiddenDeck=orbitOpen=false;filter=sub=gang=-1;if(a==='skyobject')centerSurvey(skySites[i][2],skySites[i][3],3);else resetView();update();return}

 if(a==='void'){showVoid();return}
 if(a==='antarikey'){$('keybox').open=true;$('phrase').focus();return}
 if(a==='voidkey'){const box=$('voidbox');box.open=true;$('vphrase').focus();return}
 if(a==='echo'&&voidRecord){echo=i;side();return}
 if(a==='orbit'){orbitOpen=true;update();return}
 if(a==='sys')choose(i,k||0);else if(a==='planet'){planet=i;orbitOpen=true;localChart();side();syncSpaceView()}
 else if(a==='faction')focusFaction(i);else if(a==='sub')focusFaction(i,k);
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act],[data-f]');if(el)transitionView(()=>{if(el.hasAttribute('data-f'))focusFaction(Number(el.dataset.f));else action(el.dataset.act,el.dataset.v)});
 if(el||!e.target.closest('.search'))$('results').replaceChildren();
});
$('index').onclick=()=>transitionView(()=>{page='index';filter=-1;sub=-1;gang=-1;update()});
$('map-style').onclick=()=>{detailedSymbols=!detailedSymbols;$('map-style').setAttribute('aria-pressed',String(detailedSymbols));$('map-style').textContent=detailedSymbols?'Star symbols':'System icons';renderMap()};
 $('plus').onclick=()=>{zoom(1.35);if(depthMode)depthView?.zoom(1.35)};$('minus').onclick=()=>{zoom(1/1.35);if(depthMode)depthView?.zoom(1/1.35)};$('fit').onclick=()=>{resetView();if(depthMode)depthView?.fit()};
$('layer').onclick=()=>transitionView(()=>{if(hiddenDeck){filter=-1;sub=-1;choose(0)}else focusFaction(4)});
$('backchart').onclick=()=>transitionView(()=>{if(page==='void'){orbitOpen=false;focusFaction(-1)}else{orbitOpen=false;update()}});
 $('field').onkeydown=e=>{const b=e.target.closest('[data-act]');if(b&&['Enter',' '].includes(e.key)){e.preventDefault();action(b.dataset.act,b.dataset.v);$('field').querySelector('[aria-pressed="true"]')?.focus()}};
 const map=$('map');let drag=null,suppress=false;
function point(e){const p=map.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(map.getScreenCTM().inverse())}
map.onpointerdown=e=>{if(e.button!==0)return;const p=point(e);drag={region:e.target.closest('[data-chart-act]')?.dataset,p,x:dx,y:dy,sky:e.target.closest('[data-sky]')?.dataset.sky,contact:e.target.closest('[data-contact]')?.dataset.contact,node:e.target.closest('[data-node]')?.dataset.node,id:e.pointerId};suppress=false;map.setPointerCapture(e.pointerId)};
map.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;const p=point(e),x=p.x-drag.p.x,y=p.y-drag.p.y;if(Math.abs(x)+Math.abs(y)>5)suppress=true;if(suppress){dx=drag.x+x;dy=drag.y+y;transform()}};
map.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return;const {node,contact,sky,region}=drag;drag=null;if(suppress)return;if(region){action(region.chartAct,region.v);return}if(sky!==undefined)action('skyobject',sky);else if(contact!==undefined)action('contact',contact);else if(node!==undefined)choose(Number(node))};
map.onpointercancel=()=>drag=null;
map.onkeydown=e=>{const n=e.target.closest('[data-node],[data-contact],[data-sky],[data-chart-act]');if(n&&['Enter',' '].includes(e.key)){e.preventDefault();if(n.dataset.chartAct)action(n.dataset.chartAct,n.dataset.v);else if(n.hasAttribute('data-sky'))action('skyobject',n.dataset.sky);else if(n.hasAttribute('data-contact'))action('contact',n.dataset.contact);else choose(Number(n.dataset.node))}};
map.addEventListener('wheel',e=>{e.preventDefault();const p=point(e);zoom(e.deltaY<0?1.12:1/1.12,p.x,p.y)},{passive:false});
function search(){
 const q=$('search').value.trim().toLowerCase(),hits=[];
 const add=(name,hint,act,value)=>{if(name.toLowerCase().includes(q))hits.push(button(esc(name)+'<small>'+esc(hint)+'</small>',act,value,''))};

 if(q){galaxyList.forEach((g,i)=>add(g[0],'Galaxy','galaxy',i));districts.forEach((d,i)=>add(d[0],'Sector · '+galaxyList[d[2]][0],'district',i));outerAnomalies.forEach((o,i)=>add(o[0],o[1],'outer-anomaly',i));skySites.forEach((v,i)=>{add(v[0],v[1],'skyobject',i);if(v[1].toLowerCase().includes(q)&&!v[0].toLowerCase().includes(q))add(v[1],v[0],'skyobject',i)});syndicates.forEach((g,i)=>add(g.name,'Crime syndicate · '+g.trade,'gang',i));factions.forEach((f,i)=>{add(f.name,'Faction','faction',i);f.subs.forEach((v,k)=>add(v[0],f.name,'sub',i+','+k))});systems.forEach((s,i)=>{for(const st of s.stars||[[star(s).name]])add(st[0],s.id+' · Star','sys',i);if(s.port)add(s.port[0],s.id+' · Orbital port','sys',i);add(s.id,'System · '+factions[s.f].name,'sys',i);s.worlds.forEach((p,k)=>{for(const moon of p[8]?.moons||[])add(moon,'Moon of '+p[0]+' · '+s.id,'sys',i+','+k);const hint=p[7]+' · '+s.id;if(p[7].toLowerCase().includes(q)&&!p[0].toLowerCase().includes(q))hits.push(button(esc(p[0])+'<small>'+esc(hint)+'</small>','sys',i+','+k,''));else add(p[0],hint,'sys',i+','+k)})})}
 $('results').innerHTML=q?(hits.join('')||'<p>No matching records.</p>'):'';
}
$('search').oninput=search;$('search').onfocus=search;
$('search').onkeydown=e=>{if(e.key==='Escape')$('results').replaceChildren();if(e.key==='ArrowDown'){$('results').querySelector('button')?.focus();e.preventDefault()}if(e.key==='Enter')$('results').querySelector('button')?.click()};
function systemLabel(s,here,used){
 const width=Math.max(80,s.id.length*16), choices=detailedSymbols?[[0,72],[0,-65],[56+width/2,8],[-56-width/2,8],[24,87],[-24,-80]]:[[0,57],[0,-43],[39+width/2,8],[-39-width/2,8],[22,80],[-22,-71]];
 let best,score=Infinity;
 for(const [x,y] of choices){const cx=s.x+x,cy=s.y+y-6,box=[cx-width/2,cy-16,cx+width/2,cy+16];
  const overlap=used.reduce((v,b)=>v+Math.max(0,Math.min(b[2],box[2])-Math.max(b[0],box[0]))*Math.max(0,Math.min(b[3],box[3])-Math.max(b[1],box[1])),0);
  const mounts=here.filter(t=>t!==s&&t.x>box[0]-38&&t.x<box[2]+38&&t.y>box[1]-31&&t.y<box[3]+31).length;
  const cost=overlap+mounts*2500;if(cost<score){score=cost;best={x,y,box}}if(cost===0)break;
 }
 used.push(best.box);return best;
}
function openOuter(actionName,i){
 const rec=actionName==='district'?districts[i]:actionName==='outer-anomaly'?outerAnomalies[i]:null;
 const next=rec?rec[2]:i;if(!galaxyList[next])return;
 galaxy=next;hiddenDeck=orbitOpen=false;filter=sub=gang=-1;resetView();
 if(actionName==='galaxy')page=galaxy?'galaxies':'index';
 else if(actionName==='district'){selectedDistrict=i;page='district'}
 else{outerRecord=i;page='outer-anomaly'}
 update();
}
function outerPanel(){
 const g=galaxyList[galaxy], ds=districts.map((d,i)=>[d,i]).filter(([d])=>d[2]===galaxy);
 const anomaly=outerAnomalies[outerRecord], dsIndex=selectedDistrict;
 let h=section(tag(g[1])+'<h2>'+esc(g[0])+'</h2>'+button('Return to Astari Gemini','galaxy',0,'jump'));
 if(galaxy)h+=section(tag('Syndicate ports')+syndicates.map(group=>'<h3>'+esc(group.name)+'</h3>'+group.sites.map(([id])=>systems[number(id)]).filter(port=>port&&port.gal===galaxy).map(sysButton).join('')).join(''));
 if(page==='outer-anomaly')h+=section(tag(anomaly[1])+'<h3>'+esc(anomaly[0])+'</h3><p>'+esc(anomaly[5])+'</p>');
 if(page==='district'){const d=districts[dsIndex];h+=section(tag('Sector')+'<h3>'+esc(d[0])+'</h3><p>'+esc(d[1])+'</p>'+sector().filter(s=>s.district===dsIndex).map(sysButton).join(''))}
 return h+section(tag('Sectors')+ds.map(([d,i])=>button(esc(d[0]),'district',i,'listbtn')).join(''))+
 section(tag('Anomalies')+outerAnomalies.map((a,i)=>a[2]===galaxy?button(esc(a[0])+'<small>'+esc(a[1])+'</small>','outer-anomaly',i,'listbtn'):'').join(''));
}
function outerMarks(){
 let h='';
 for(const [i,d] of districts.entries()){if(d[2]!==galaxy)continue;const left=i%2===0,x=left?24:729;
 h+='<g role="button" tabindex="0" class="chart-anomaly" data-chart-act="district" data-v="'+i+'" aria-label="'+esc(d[0])+'"><path d="M'+x+' 20q205 -72 525 0l65 200 -68 336q-230 63 -500 -2l-39 -285z" fill="'+(left?'#153444':'#272c42')+'" fill-opacity=".48" stroke="#6b8b9c" stroke-dasharray="7 9"/><text class="sector-title" x="'+(x+246)+'" y="35" text-anchor="middle">'+esc(d[0])+'</text></g>'}
 for(const [i,a] of outerAnomalies.entries())if(a[2]===galaxy)h+='<g role="button" tabindex="0" class="chart-anomaly" transform="translate('+a[3]+' '+a[4]+')" data-chart-act="outer-anomaly" data-v="'+i+'" aria-label="'+esc(a[0])+'"><circle r="29" fill="#553e5a" opacity=".6"/><ellipse rx="26" ry="10" transform="rotate(-35)" fill="none" stroke="#e8a9bd"/><circle r="7" fill="#e4c3dd"/><text class="front-name anomaly-caption" y="53" text-anchor="middle">'+esc(a[0])+'</text></g>';
 return h;
}
$('galaxy-select').onchange=e=>transitionView(()=>openOuter('galaxy',Number(e.target.value)));
// Orbital motion stays live while visible; reduced motion still governs UI/camera transitions.
const playOrbits=true;
let frameRequest=null, orbitAge=0, priorFrame=0, lastSystem='',atlasShown=true;
function stopOrbit(){if(frameRequest!==null)globalThis.cancelAnimationFrame?.(frameRequest);frameRequest=null;priorFrame=0}
function startOrbit(){
 const field=$('field'),s=systems[selected];if(lastSystem!==s.id){lastSystem=s.id;orbitAge=0}
 $('orbit-motion').textContent='Orbits live';
 const nodes=Array.from(field.querySelectorAll?.('.orb-body')||[]),sun=field.querySelector?.('.spinning-primary');
 const paths=nodes.map((node,j)=>({node,r:orbitRadius(nodes.length,j,false),spin:node.querySelector('.spinning-world'),label:node.querySelector('text')}));
 const draw=time=>{
  frameRequest=null;if(!orbitOpen||page!=='system'||!atlasShown||document.hidden)return;
  if(priorFrame&&playOrbits)orbitAge+=Math.min(.12,(time-priorFrame)/1000);priorFrame=time;
  sun?.setAttribute?.('transform','rotate('+((orbitAge*2)%360)+')');
  const labels=[{x:0,y:52,w:star(s).name.length*8+10}];
  for(const [j,p] of paths.entries()){
   const angle=angles[j]+orbitAge*(.105/(1+.52*j)),x=p.r*Math.cos(angle),y=p.r*.65*Math.sin(angle);
   p.node.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+')');
   p.spin?.setAttribute('transform','rotate('+((orbitAge*(4.5-j*.42))%360).toFixed(2)+')');
   const w=s.worlds[j][0].length*8.5+12;let chosen=40;
   for(const off of [40,-30,58,-49,77,-66]){chosen=off;if(!labels.some(l=>Math.abs(x-l.x)<(l.w+w)/2&&Math.abs(y+off-l.y)<19))break}
   p.label?.setAttribute('y',String(chosen));labels.push({x,y:y+chosen,w});
  }
  if(playOrbits&&globalThis.requestAnimationFrame)frameRequest=requestAnimationFrame(draw);
 };
 draw(globalThis.performance?.now?.()||0);
}
function refreshMotion(){stopOrbit();if(depthMode){depthView?.setVisible(atlasShown&&(page!=='void'||!!voidRecord));depthView?.setMotion(atlasShown&&!document.hidden);$('orbit-motion').textContent='Orbits live'}else if(page==='system'&&orbitOpen)startOrbit()}
document.addEventListener('visibilitychange',refreshMotion);
globalThis.addEventListener?.('message',e=>{if(e.source!==globalThis.parent||!['atlas-visible','atlas-hidden'].includes(e.data))return;atlasShown=e.data==='atlas-visible';refreshMotion()});


const bytes=v=>Uint8Array.from(atob(v),c=>c.charCodeAt(0));
function bindGate(formId,inputId,noticeId,seal,accept){
 $(formId).onsubmit=async e=>{e.preventDefault();const btn=e.currentTarget.querySelector('button');btn.disabled=true;
 try{if(!globalThis.crypto?.subtle)throw Error('browser');
 const raw=await crypto.subtle.importKey('raw',new TextEncoder().encode($(inputId).value.trim().toUpperCase()),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:bytes(seal.salt),iterations:160000,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['decrypt']);
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(seal.iv)},key,bytes(seal.data));
 accept(JSON.parse(new TextDecoder().decode(plain)));$(inputId).value='';$(formId).hidden=true;$(noticeId).textContent='Access granted for this session.';
 }catch(err){$(noticeId).textContent=err.message==='browser'?'Open the downloaded file in a current browser or use HTTPS.':'Access code not recognized.'}finally{btn.disabled=false}}}
bindGate('unlock','phrase','notice',secret,p=>{if(!unlocked){const sector=completeAntariSector(p);systems.push(...sector.systems);lanes.push(...sector.lanes)}approach=p.approach;unlocked=true;focusFaction(4)});
bindGate('vunlock','vphrase','vnotice',voidSeal,p=>{voidRecord=p;showVoid()});
function seeded(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function sky(){
 const cv=$('sky'),c=cv.getContext('2d');cv.width=1800;cv.height=1050;const w=cv.width,h=cv.height,rand=seeded(3791);
 c.fillStyle='#040912';c.fillRect(0,0,w,h);
 const haze=(x,y,r,color)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
 haze(960,470,850,'rgba(39,76,120,.22)');haze(300,700,570,'rgba(34,89,107,.15)');haze(1520,210,590,'rgba(89,57,128,.14)');
 function xy(radius,angle,jitter){const stretch=1.25,x=stretch*radius*Math.cos(angle),y=stretch*(radius*Math.sin(angle)*.48+jitter);return [w*.53+x*.91+y*.415,h*.47-x*.415+y*.91]}
 for(let i=0;i<26000;i++){
  const t=rand(),arm=Math.floor(rand()*4),r=Math.pow(t,.68)*960,angle=arm*Math.PI/2+2.7*t+Math.log(.08+t)*.7+(rand()+rand()-1)*(.82-.36*t);
  const [x,y]=xy(r,angle,(rand()+rand()-1)*(15+40*t));
  if(i%57===0)haze(x,y,8+25*rand(),i%3?'rgba(141,162,193,.046)':'rgba(187,151,112,.065)');
  c.fillStyle=i%5===0?'rgba(222,209,180,.19)':'rgba(156,184,217,.12)';const size=.35+rand()*.8;c.fillRect(x,y,size,size)
 }
 haze(w*.53,h*.47,92.5,'rgba(197,169,125,.16)');
 for(let i=0;i<1850;i++){const x=rand()*w,y=rand()*h,r=rand();c.fillStyle='rgba(204,222,244,'+(.12+rand()*.60)+')';c.fillRect(x,y,.55+r*r*1.35,.55+r*r*1.35);if(r>.991){haze(x,y,8,'rgba(142,196,236,.25)');c.fillRect(x-3,y,7,.65);c.fillRect(x,y-3,.65,7)}}
 c.strokeStyle='rgba(112,158,192,.035)';c.lineWidth=1;
 for(let x=0;x<w;x+=78){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}
 for(let y=0;y<h;y+=76){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
}
function globe(cv,p){
 const c=cv.getContext('2d'),w=cv.width,im=c.createImageData(w,w),seed=Array.from(p[0]).reduce((n,v)=>n*1.07+v.charCodeAt(0),0),cl=p[1].toLowerCase();
 const dry=/arid|dust|desert|ash|salt|alkali|volcanic/.test(cl),ice=/cold|polar|tundra|frost/.test(cl),twi=/twilight/.test(cl);
 const palette=dry?[[100,56,40],[202,149,88],[222,199,163]]:ice?[[39,77,108],[134,154,152],[212,230,232]]:twi?[[45,48,106],[135,95,160],[211,183,209]]:[[26,82,120],[104,145,115],[187,184,130]];
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
 const a=(x-w/2)/(w*.423),b=(w/2-y)/(w*.423),r=a*a+b*b;if(r>1)continue;
 const z=Math.sqrt(1-r),lon=Math.atan2(a,z)+seed,lat=Math.asin(b),u=lon+.17*Math.sin(5*lat+seed),v=lat+.13*Math.sin(5*lon);
 const n=Math.sin(u*4+Math.cos(5*v))*Math.cos(v*3)+.48*Math.sin(u*10+3*Math.sin(4*v))*Math.cos(v*7)+.18*Math.sin(u*23+Math.sin(v*16))+.08*Math.cos(48*v+u*34);
 const rgb=palette[n<.12?0:n<.67?1:2],cloud=Math.max(0,Math.sin(12*v+2*Math.sin(u*3)+Math.sin(u*9))+Math.sin(21*u+4*Math.sin(v*8))*.32-.56)*.8;
 const light=.13+.94*Math.max(0,-.62*a+.44*b+.58*z),rim=.21*Math.pow(1-z,3);let i=(y*w+x)*4;
 for(let k=0;k<3;k++)im.data[i+k]=((1-cloud)*rgb[k]+cloud*223)*light+rim*[108,181,254][k];im.data[i+3]=Math.min(255,(1-r)*80*255)
 }c.putImageData(im,0,0);
}
$('exit-atlas').onclick=()=>{if(parent===window)location.href='../game.html#rulebook';else parent.postMessage('astari-atlas-close',location.origin)};
$('atlas-back-button').onclick=()=>{if(page==='system'&&orbitOpen||page==='void')$('backchart').click();else $('exit-atlas').click()};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.target.matches('input'))parent.postMessage('astari-atlas-close','*')});
 sky();resetView();update();

initializeDock();
initializeAtlasChrome();
}
