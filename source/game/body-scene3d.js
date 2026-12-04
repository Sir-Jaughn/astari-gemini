import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

/** Real, raycastable 3D anatomy. Rendering is event-driven and disposed with its host. */
export function createBodyScene(host,{ai=false,onSelect,onError,view={}}){
  let renderer;try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});}catch{renderer=new THREE.WebGLRenderer({alpha:true,antialias:false});}
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setClearColor(0x07131f,0);
  const canvas=renderer.domElement;canvas.tabIndex=0;canvas.setAttribute('aria-label','Rotatable 3D '+(ai?'AI system body':'Operator body')+'. Drag to rotate, arrows to turn, plus or minus to zoom, Home to reset.');host.append(canvas);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,1,.05,50),target=new THREE.Vector3(0,1.55,0);
  camera.position.set(...(view.camera||[0,1.8,5.4]));
  const controls=new OrbitControls(camera,canvas);controls.target.copy(target);controls.enablePan=false;controls.enableDamping=false;controls.minDistance=3.7;controls.maxDistance=7;controls.minPolarAngle=.25*Math.PI;controls.maxPolarAngle=.75*Math.PI;controls.rotateSpeed=.7;
  scene.add(new THREE.HemisphereLight(0xa5edff,0x06101e,2.3));const light=new THREE.DirectionalLight(0x8ce9f0,2.4);light.position.set(-3,4,4);scene.add(light);
  const subject=new THREE.Group();scene.add(subject);const parts=[],resources=new Set(),regions=new Map();let disposed=false,selected='',state={installed:[],armor:false,offline:false};
  const area=part=>ai?({Head:'Cognitive core',Torso:'Defense systems','Left arm':'Actuators','Right arm':'Actuators','Left leg':'Actuators','Right leg':'Actuators',Spine:'Program slots'})[part]||part:part;
  function mesh(geometry,part,x,y,z,sx=1,sy=1,sz=1,rotation=0){
    const material=new THREE.MeshPhongMaterial({color:0x1d5366,emissive:0x12303c,transparent:true,opacity:.48,shininess:65,side:THREE.DoubleSide});
    const object=new THREE.Mesh(geometry,material);object.position.set(x,y,z);object.scale.set(sx,sy,sz);object.rotation.z=rotation;object.userData.region=area(part);subject.add(object);parts.push(object);resources.add(geometry);resources.add(material);
    const wireGeo=new THREE.WireframeGeometry(geometry),wireMat=new THREE.LineBasicMaterial({color:0x77d4df,transparent:true,opacity:.22});const wire=new THREE.LineSegments(wireGeo,wireMat);object.add(wire);resources.add(wireGeo);resources.add(wireMat);
    if(!regions.has(object.userData.region))regions.set(object.userData.region,[]);regions.get(object.userData.region).push(object);return object;
  }
  const ellipsoid=(part,x,y,z,sx,sy,sz)=>mesh(new THREE.SphereGeometry(1,28,20),part,x,y,z,sx,sy,sz);
  function segment(part,x,y,z,length,radius,rotation=0){const points=[[.4,0],[.75,.08],[1,.25],[.88,.55],[.6,.85],[.4,1]].map(([r,h])=>new THREE.Vector2(r*radius,h*length));return mesh(new THREE.LatheGeometry(points,28),part,x,y,z,1,1,.88,rotation);}
  // Neutral faceless anatomical shell, with distinct joint and surface volumes.
  ellipsoid('Head',0,2.74,.005,.19,.265,.175);segment('Head',0,2.39,0,.16,.09);
  const torsoPoints=[[.18,0],[.25,.12],[.18,.29],[.19,.4],[.28,.63],[.35,.76],[.28,.84],[.1,.93]].map(([r,h])=>new THREE.Vector2(r,h));
  mesh(new THREE.LatheGeometry(torsoPoints,36),'Torso',0,1.48,0,1,1,.63);
  ellipsoid('Torso',-.14,2.12,.15,.15,.085,.035);ellipsoid('Torso',.14,2.12,.15,.15,.085,.035);
  for(const dir of [-1,1]){
    const arm=dir===1?'Left arm':'Right arm',leg=dir===1?'Left leg':'Right leg';
    ellipsoid(arm,dir*.36,2.18,0,.14,.17,.135);
    segment(arm,dir*.46,1.67,0,.47,.115,dir*.13);ellipsoid(arm,dir*.49,1.65,0,.085,.085,.085);
    segment(arm,dir*.53,1.16,.01,.43,.085,dir*.06);ellipsoid(arm,dir*.55,1.06,.015,.067,.105,.045);
    for(let finger=0;finger<4;finger++)ellipsoid(arm,dir*.55+(finger-1.5)*.027,.92+Math.abs(finger-1.5)*.012,.017,.012,.075,.016);
    segment(leg,dir*.155,.87,0,.66,.15,dir*.025);ellipsoid(leg,dir*.17,.84,.005,.1,.095,.095);
    segment(leg,dir*.18,.19,-.015,.58,.105);ellipsoid(leg,dir*.18,.12,.07,.085,.07,.17);
  }
  for(let i=0;i<12;i++)ellipsoid('Spine',0,1.6+i*.06,-.17,.033,.024,.033);
  if(ai){
    mesh(new THREE.IcosahedronGeometry(.105,1),'Cognitive core',0,2.73,.18);
    ellipsoid('Optical systems',0,2.79,.19,.1,.035,.028);ellipsoid('Operator link',.52,2.55,0,.065,.065,.065);
  }
  const floor=new THREE.GridHelper(2.5,20,0x235b6e,0x142f40);floor.position.y=.025;scene.add(floor);resources.add(floor.geometry);for(const m of Array.isArray(floor.material)?floor.material:[floor.material])resources.add(m);
  const armor=ellipsoid('Torso',0,2.02,.02,.315,.34,.21);armor.material.opacity=.14;armor.visible=false;
  function render(){if(!disposed&&!host.closest('[hidden]')){renderer.render(scene,camera);view.camera=camera.position.toArray();view.azimuth=controls.getAzimuthalAngle();host.dataset.azimuth=String(view.azimuth);}}
  function update(next){state={...state,...next};armor.visible=state.armor;for(const [name,objects]of regions){let color=state.offline?0xc1747f:state.installed.includes(name)?0x9983d7:0x296176;if(name===selected)color=0x285c70;for(const o of objects){o.material.color.setHex(color);const wire=o.children[0];if(wire){wire.material.color.setHex(name===selected?0xb9f8fa:0x77d4df);wire.material.opacity=name===selected?.55:.22;}}}render();}
  function select(name){selected=name;update({});}
  let down=null;
  const pointerDown=e=>{down={x:e.clientX,y:e.clientY};};
  const pointerUp=e=>{if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)return;down=null;const rect=canvas.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1),camera);const hit=ray.intersectObjects(parts.filter(p=>p.visible),false)[0];if(hit)onSelect(hit.object.userData.region);};
  function turn(direction){const relative=camera.position.clone().sub(target);relative.applyAxisAngle(new THREE.Vector3(0,1,0),direction*Math.PI/8);camera.position.copy(target).add(relative);controls.update();render();}
  function zoom(direction){const relative=camera.position.clone().sub(target);relative.setLength(THREE.MathUtils.clamp(relative.length()+direction*.4,3.7,7));camera.position.copy(target).add(relative);controls.update();render();}
  function reset(){camera.position.set(0,1.8,5.4);controls.target.copy(target);controls.update();render();}
  const key=e=>{if(['ArrowLeft','ArrowRight','+','-','=','Home'].includes(e.key)){e.preventDefault();if(e.key.startsWith('Arrow'))turn(e.key==='ArrowLeft'?-1:1);else if(e.key==='Home')reset();else zoom(e.key==='-'?1:-1);}};
  const resize=new ResizeObserver(()=>{const {width,height}=host.getBoundingClientRect();if(width<1||height<1)return;camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height,false);render();});resize.observe(host);
  const lost=e=>{e.preventDefault();onError('Graphics context lost. Retry 3D to restore the model.');};
  canvas.addEventListener('pointerdown',pointerDown);canvas.addEventListener('pointerup',pointerUp);canvas.addEventListener('keydown',key);canvas.addEventListener('webglcontextlost',lost);controls.addEventListener('change',render);controls.update();render();
  return {update,select,turn,zoom,reset,dispose(){disposed=true;resize.disconnect();controls.dispose();for(const r of resources)r.dispose();renderer.dispose();renderer.forceContextLoss();canvas.remove();}};
}
