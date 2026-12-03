import * as THREE from "three";

/** Deterministic height keeps routes and systems aligned across filtering and selection. */
export function stellarHeight(id: string) {
  let hash = 2166136261;
  for (const char of id) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return ((hash >>> 0) / 4294967295 - 0.5) * 380;
}

export function asteroidBelt(radius: number, count = 650) {
  const geometry = new THREE.IcosahedronGeometry(1, 0);
  const material = new THREE.MeshStandardMaterial({ color: "#958b9f", roughness: 1 });
  const rocks = new THREE.InstancedMesh(geometry, material, count);
  const dummy = new THREE.Object3D();
  let seed = 4127;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < count; i++) {
    const a = random() * Math.PI * 2, r = radius + (random() - 0.5) * 38;
    dummy.position.set(Math.cos(a) * r, (random() - 0.5) * 15, Math.sin(a) * r);
    dummy.rotation.set(random() * 6, random() * 6, random() * 6);
    const size = 0.7 + random() * 2.5;
    dummy.scale.set(size, size * (0.4 + random()), size * 0.8);
    dummy.updateMatrix();
    rocks.setMatrixAt(i, dummy.matrix);
  }
  rocks.name = "Asteroid belt";
  return rocks;
}

export function fracturedWorld(material: THREE.Material, parent: THREE.Mesh) {
  parent.geometry = new THREE.SphereGeometry(1, 24, 20, 0, 1.9);
  parent.position.x += 0.08;
  for (let i = 1; i < 3; i++) {
    const shard = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 20, i * 2.094, 1.9), material);
    shard.position.set(Math.cos(i * 2.094) * 0.22, i === 1 ? 0.12 : -0.12, Math.sin(i * 2.094) * 0.22);
    parent.add(shard);
  }
  parent.add(new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 12), new THREE.MeshBasicMaterial({ color: "#ff9866" })));
}

export function voidScenery(parent: THREE.Group) {
  const clock = { value: 0 };
  const hole = new THREE.Group();
  hole.name = "Central black hole";
  hole.rotation.z = 0.16;
  parent.add(hole);
  hole.add(new THREE.Mesh(new THREE.SphereGeometry(90, 64, 40), new THREE.MeshBasicMaterial({ color: "#010105" })));
  const material = new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide, depthWrite: false,
    uniforms: { time: clock },
    vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 vUv; uniform float time;
      void main(){vec2 p=vUv*2.-1.;float r=length(p);float a=atan(p.y,p.x);
      float inner=smoothstep(.30,.34,r),outer=1.-smoothstep(.45,1.,r);
      float velocity=1.5/pow(max(r,.30),1.5);
      float swirl=a-time*velocity;
      float turbulence=sin(swirl*7.+r*39.)*.35+sin(swirl*19.-r*71.+time*.4)*.16;
      float filaments=pow(.5+.5*sin(r*190.+turbulence*4.+swirl*2.),5.);
      float threads=pow(.5+.5*sin(r*370.+swirl*13.+turbulence*9.),12.);
      float streak=.35+filaments*.65+threads*.5;
      float hot=pow(max(0.,cos(swirl*2.-r*13.)),24.)*exp(-pow((r-.43)/.10,2.));
      vec3 col=mix(vec3(.62,.18,.035),vec3(1.,.73,.34),1.-smoothstep(.35,.85,r));
      col=mix(col,vec3(1.,.94,.78),exp(-abs(r-.35)*35.)*.9);
      col+=vec3(.43,.75,1.)*hot*1.7;
      float glow=exp(-abs(r-.39)*13.)*.18;
      gl_FragColor=vec4(col,inner*outer*min(1.,streak+hot+glow));}`,
  });
  const disk = new THREE.Mesh(new THREE.PlaneGeometry(620, 620), material);
  disk.rotation.x = -Math.PI / 2;
  hole.add(disk);
  const photonRings: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(94 + i * 6, .6 + i * .2, 8, 128), new THREE.MeshBasicMaterial({
      color: i === 1 ? "#fff3d6" : "#ffb962", transparent: true, opacity: .65 - i * .14,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    ring.name = "Precessing photon ring " + (i + 1);
    photonRings.push(ring);
    hole.add(ring);
  }
  // A plunging, curved coordinate field makes the inward drag legible at any camera angle.
  const fabricMaterial = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { time: clock },
    vertexShader: `varying vec2 vPlane;
      void main(){vec3 p=position;vPlane=p.xy;float r=length(p.xy);
        p.z=-160./(1.+pow(r/150.,2.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: `uniform float time;varying vec2 vPlane;
      void main(){float r=length(vPlane);float a=atan(vPlane.y,vPlane.x)+150./max(r,90.);
        float rings=pow(.5+.5*cos(log(max(r,1.))*31.+time*.9),32.);
        float spokes=pow(.5+.5*cos(a*24.+time*.08),96.);
        float fade=smoothstep(125.,260.,r)*(1.-smoothstep(550.,820.,r));
        gl_FragColor=vec4(mix(vec3(.25,.48,.95),vec3(.63,.32,.94),rings),max(rings,spokes)*fade*.025);}`,
  });
  const fabric = new THREE.Mesh(new THREE.PlaneGeometry(1700, 1700, 80, 80), fabricMaterial);
  fabric.name = "Inward spacetime ripples";
  fabric.rotation.x = -Math.PI / 2;
  hole.add(fabric);

  const infallVertex = `
    uniform float time;attribute vec3 orbit;attribute float tail;
    varying float vLife;
    void main(){float life=fract(orbit.y+time*orbit.z);
      float phase=max(0.,life-tail);
      float r=100.+650.*pow(1.-phase,1.65);
      float a=orbit.x+time*.14+phase*phase*8.;
      vec3 p=vec3(cos(a)*r,sin(orbit.x*3.+phase*5.)*65.*(1.-phase),sin(a)*r);
      vec4 view=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*view;
      gl_PointSize=clamp((2.+orbit.z*22.)*1600./max(1.,-view.z),1.,5.);
      vLife=life;
    }`;
  let seed = 19891;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (const trails of [false, true]) {
    const count = trails ? 650 : 1500, vertices = trails ? count * 2 : count;
    const geometry = new THREE.BufferGeometry(), orbits = new Float32Array(vertices * 3), tails = new Float32Array(vertices);
    for (let i = 0; i < count; i++) {
      const angle = random() * Math.PI * 2, phase = random(), speed = .025 + random() * .035;
      for (let end = 0; end < (trails ? 2 : 1); end++) {
        const index = trails ? i * 2 + end : i;
        orbits.set([angle, phase, speed], index * 3);
        tails[index] = end * .018;
      }
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(vertices * 3), 3));
    geometry.setAttribute("orbit", new THREE.BufferAttribute(orbits, 3));
    geometry.setAttribute("tail", new THREE.BufferAttribute(tails, 1));
    const infall = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { time: clock }, vertexShader: infallVertex,
      fragmentShader: `varying float vLife;
        void main(){float alpha=smoothstep(0.,.12,vLife)*(1.-smoothstep(.92,1.,vLife));
          ${trails ? "" : "alpha*=pow(max(0.,1.-length(gl_PointCoord-.5)*2.),1.5);"}
          vec3 color=mix(vec3(.37,.53,1.),vec3(1.,.65,.29),smoothstep(.35,.9,vLife));
          gl_FragColor=vec4(color,alpha*${trails ? ".38" : ".85"});}`,
    });
    const stream = trails ? new THREE.LineSegments(geometry, infall) : new THREE.Points(geometry, infall);
    stream.name = trails ? "Tidal light trails" : "Matter falling into the horizon";
    stream.frustumCulled = false;
    hole.add(stream);
  }
  const worlds: { rock: THREE.Mesh; angle: number; radius: number; height: number; size: number }[] = [];
  for (let i = 0; i < 11; i++) {
    const a = i * 2.399, r = 390 + (i % 3) * 125;
    const rock = new THREE.Mesh(new THREE.SphereGeometry(1), new THREE.MeshStandardMaterial({ color: i % 2 ? "#68526f" : "#a17468", roughness: 0.94 }));
    rock.geometry.dispose();
    fracturedWorld(rock.material, rock);
    rock.position.set(Math.cos(a) * r, Math.sin(i * 4.1) * 130, Math.sin(a) * r);
    rock.scale.setScalar(22 + (i % 4) * 9);
    rock.rotation.set(i, i * 0.8, i * 0.3);
    parent.add(rock);
    rock.name = "Tidal remnant " + (i + 1);
    worlds.push({ rock, angle: a, radius: r, height: rock.position.y, size: 22 + (i % 4) * 9 });
  }
  const debris = asteroidBelt(340, 950);
  parent.add(debris);
  return (elapsed: number) => {
    clock.value = elapsed;
    hole.position.set(Math.sin(elapsed * .16) * 20, Math.sin(elapsed * .21) * 12, Math.cos(elapsed * .16) * 14);
    hole.rotation.z = .16 + Math.sin(elapsed * .12) * .1;
    disk.rotation.z = elapsed * .055;
    photonRings.forEach((ring, i) => {
      ring.rotation.set(.55 + i * .48 + Math.sin(elapsed * .17 + i) * .12, elapsed * .09 + i, elapsed * .04);
    });
    debris.rotation.y = elapsed * 0.035;
    for (const [index, world] of worlds.entries()) {
      const angle = world.angle + elapsed * .018 / (1 + index * .13);
      const radius = world.radius - Math.sin(elapsed * .17 + index) * 12;
      world.rock.position.set(Math.cos(angle) * radius, world.height + Math.sin(elapsed * .2 + index) * 7, Math.sin(angle) * radius);
      world.rock.rotation.y = index * .8 + elapsed * .035;
      world.rock.scale.set(world.size, world.size * (1 + Math.sin(elapsed * .23 + index) * .09), world.size);
    }
  };
}
