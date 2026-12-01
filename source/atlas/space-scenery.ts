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
  const hole = new THREE.Group();
  hole.name = "Central black hole";
  hole.rotation.z = 0.16;
  parent.add(hole);
  hole.add(new THREE.Mesh(new THREE.SphereGeometry(90, 64, 40), new THREE.MeshBasicMaterial({ color: "#010105" })));
  const material = new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide, depthWrite: false,
    uniforms: { time: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 vUv; uniform float time;
      void main(){vec2 p=vUv*2.-1.;float r=length(p);float a=atan(p.y,p.x);
      float inner=smoothstep(.30,.34,r),outer=1.-smoothstep(.45,1.,r);
      float streak=.65+.35*sin(a*13.-time*1.7+r*38.+sin(a*5.+time)*2.);
      vec3 col=mix(vec3(1.,.23,.48),vec3(1.,.80,.40),1.-smoothstep(.33,.75,r));
      col=mix(col,vec3(1.,.96,.81),exp(-abs(r-.35)*70.));
      gl_FragColor=vec4(col,inner*outer*streak);}`,
  });
  const disk = new THREE.Mesh(new THREE.PlaneGeometry(620, 620), material);
  disk.rotation.x = -Math.PI / 2;
  hole.add(disk);
  const photon = new THREE.Mesh(new THREE.TorusGeometry(94, 2, 12, 128), new THREE.MeshBasicMaterial({ color: "#ffe3ae" }));
  hole.add(photon);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.399, r = 390 + (i % 3) * 125;
    const rock = new THREE.Mesh(new THREE.SphereGeometry(1), new THREE.MeshStandardMaterial({ color: i % 2 ? "#68526f" : "#a17468", roughness: 0.94 }));
    rock.geometry.dispose();
    fracturedWorld(rock.material, rock);
    rock.position.set(Math.cos(a) * r, Math.sin(i * 4.1) * 130, Math.sin(a) * r);
    rock.scale.setScalar(22 + (i % 4) * 9);
    rock.rotation.set(i, i * 0.8, i * 0.3);
    parent.add(rock);
  }
  const debris = asteroidBelt(340, 950);
  parent.add(debris);
  return (elapsed: number) => {
    material.uniforms.time.value = elapsed;
    debris.rotation.y = elapsed * 0.018;
    photon.rotation.z = elapsed * 0.03;
  };
}
