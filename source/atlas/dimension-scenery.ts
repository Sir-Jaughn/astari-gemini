import * as THREE from "three";

/** A slow, layered veil rather than an ordinary galactic disc. */
export function dimensionScenery(parent: THREE.Group, center: THREE.Vector3, radius: number) {
  const root = new THREE.Group();
  root.name = "Antari dimensional veil";
  root.position.copy(center);
  parent.add(root);
  const time = { value: 0 };
  const veil = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, uniforms: { time },
    vertexShader: `varying vec2 vUv; uniform float time;
      void main(){vUv=uv;vec3 p=position;
        p.z+=sin(uv.x*15.+time*.19)*sin(uv.y*11.-time*.13)*35.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec2 vUv; uniform float time;
      void main(){vec2 p=(vUv-.5)*2.;float r=length(p);float a=atan(p.y,p.x);
        float fold=sin(a*3.+r*7.-time*.15)+.45*sin(p.x*9.+p.y*5.+time*.12);
        float silk=pow(.5+.5*sin(r*22.+fold*3.-time*.28),5.);
        float mist=(.12+silk*.48)*smoothstep(.05,.3,r)*(1.-smoothstep(.45,1.,r));
        vec3 tint=mix(vec3(.22,.73,.87),vec3(.65,.23,.94),.5+.5*sin(a*2.+fold));
        gl_FragColor=vec4(tint,mist);}`,
  });
  for (let i = 0; i < 3; i++) {
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(radius * 4, radius * 4, 40, 40), veil);
    sheet.rotation.set(-Math.PI / 2 + i * .23, i * .3, i * 1.2);
    sheet.position.y = -65 - i * 55;
    root.add(sheet);
  }
  const seals: THREE.LineLoop[] = [];
  for (let layer = 0; layer < 3; layer++) {
    const points = Array.from({ length: 192 }, (_, i) => {
      const a = i / 192 * Math.PI * 2;
      const r = radius * (1.13 + layer * .18) * (1 + .025 * Math.cos(a * 12));
      return new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
    });
    const seal = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({
      color: layer === 1 ? "#7ce9de" : "#b496ff", transparent: true, opacity: .26,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    seal.position.y = -18 - layer * 17;
    seals.push(seal);
    root.add(seal);
  }
  const positions = new Float32Array(700 * 3);
  for (let i = 0; i < 700; i++) {
    const angle = i * 2.399963, r = radius * (.4 + (i % 97) / 65);
    positions.set([Math.cos(angle) * r, Math.sin(i * 1.71) * radius * .65, Math.sin(angle) * r], i * 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const motes = new THREE.Points(geometry, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { time },
    vertexShader: `uniform float time;varying float shimmer;
      void main(){vec3 p=position;p.y+=sin(time*.24+p.x*.009)*18.;
        shimmer=.35+.65*pow(.5+.5*sin(time*.6+p.z),3.);
        vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(2300./max(1.,-v.z),1.,4.);}`,
    fragmentShader: `varying float shimmer;void main(){float r=length(gl_PointCoord-.5)*2.;
      gl_FragColor=vec4(.68,.83,1.,max(0.,1.-r)*shimmer*.7);}`,
  }));
  motes.name = "Drifting dimensional motes";
  root.add(motes);
  return (elapsed: number) => {
    time.value = elapsed;
    seals.forEach((seal, i) => { seal.rotation.y = elapsed * .012 * (i % 2 ? -1 : 1); });
    motes.rotation.y = elapsed * .009;
  };
}
