import {
  AdditiveBlending,
  AmbientLight,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  Camera,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Line,
  LineBasicMaterial,
  LineLoop,
  LineSegments,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  OrbitControls,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  PointsMaterial,
  Raycaster,
  RingGeometry,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  WebGLRenderer
} from "./chunk-NM4GRPDB.js";
import "./chunk-NWFXF4UX.js";

// source/atlas/space-scenery.ts
function stellarHeight(id) {
  let hash = 2166136261;
  for (const char of id) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return ((hash >>> 0) / 4294967295 - 0.5) * 380;
}
function asteroidBelt(radius, count = 650) {
  const geometry = new IcosahedronGeometry(1, 0);
  const material = new MeshStandardMaterial({ color: "#958b9f", roughness: 1 });
  const rocks = new InstancedMesh(geometry, material, count);
  const dummy = new Object3D();
  let seed = 4127;
  const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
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
function fracturedWorld(material, parent) {
  parent.geometry = new SphereGeometry(1, 24, 20, 0, 1.9);
  parent.position.x += 0.08;
  for (let i = 1; i < 3; i++) {
    const shard = new Mesh(new SphereGeometry(1, 24, 20, i * 2.094, 1.9), material);
    shard.position.set(Math.cos(i * 2.094) * 0.22, i === 1 ? 0.12 : -0.12, Math.sin(i * 2.094) * 0.22);
    parent.add(shard);
  }
  parent.add(new Mesh(new SphereGeometry(0.55, 20, 12), new MeshBasicMaterial({ color: "#ff9866" })));
}
function voidScenery(parent) {
  const clock = { value: 0 };
  const hole = new Group();
  hole.name = "Central black hole";
  hole.rotation.z = 0.16;
  parent.add(hole);
  hole.add(new Mesh(new SphereGeometry(90, 64, 40), new MeshBasicMaterial({ color: "#010105" })));
  const material = new ShaderMaterial({
    transparent: true,
    side: DoubleSide,
    depthWrite: false,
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
      gl_FragColor=vec4(col,inner*outer*min(1.,streak+hot+glow));}`
  });
  const disk = new Mesh(new PlaneGeometry(620, 620), material);
  disk.rotation.x = -Math.PI / 2;
  hole.add(disk);
  const photonRings = [];
  for (let i = 0; i < 3; i++) {
    const ring = new Mesh(new TorusGeometry(94 + i * 6, 0.6 + i * 0.2, 8, 128), new MeshBasicMaterial({
      color: i === 1 ? "#fff3d6" : "#ffb962",
      transparent: true,
      opacity: 0.65 - i * 0.14,
      blending: AdditiveBlending,
      depthWrite: false
    }));
    ring.name = "Precessing photon ring " + (i + 1);
    photonRings.push(ring);
    hole.add(ring);
  }
  const fabricMaterial = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    blending: AdditiveBlending,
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
        gl_FragColor=vec4(mix(vec3(.25,.48,.95),vec3(.63,.32,.94),rings),max(rings,spokes)*fade*.025);}`
  });
  const fabric = new Mesh(new PlaneGeometry(1700, 1700, 80, 80), fabricMaterial);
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
  const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  for (const trails of [false, true]) {
    const count = trails ? 650 : 1500, vertices = trails ? count * 2 : count;
    const geometry = new BufferGeometry(), orbits = new Float32Array(vertices * 3), tails = new Float32Array(vertices);
    for (let i = 0; i < count; i++) {
      const angle = random() * Math.PI * 2, phase = random(), speed = 0.025 + random() * 0.035;
      for (let end = 0; end < (trails ? 2 : 1); end++) {
        const index = trails ? i * 2 + end : i;
        orbits.set([angle, phase, speed], index * 3);
        tails[index] = end * 0.018;
      }
    }
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(vertices * 3), 3));
    geometry.setAttribute("orbit", new BufferAttribute(orbits, 3));
    geometry.setAttribute("tail", new BufferAttribute(tails, 1));
    const infall = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { time: clock },
      vertexShader: infallVertex,
      fragmentShader: `varying float vLife;
        void main(){float alpha=smoothstep(0.,.12,vLife)*(1.-smoothstep(.92,1.,vLife));
          ${trails ? "" : "alpha*=pow(max(0.,1.-length(gl_PointCoord-.5)*2.),1.5);"}
          vec3 color=mix(vec3(.37,.53,1.),vec3(1.,.65,.29),smoothstep(.35,.9,vLife));
          gl_FragColor=vec4(color,alpha*${trails ? ".38" : ".85"});}`
    });
    const stream = trails ? new LineSegments(geometry, infall) : new Points(geometry, infall);
    stream.name = trails ? "Tidal light trails" : "Matter falling into the horizon";
    stream.frustumCulled = false;
    hole.add(stream);
  }
  const worlds = [];
  for (let i = 0; i < 11; i++) {
    const a = i * 2.399, r = 390 + i % 3 * 125;
    const rock = new Mesh(new SphereGeometry(1), new MeshStandardMaterial({ color: i % 2 ? "#68526f" : "#a17468", roughness: 0.94 }));
    rock.geometry.dispose();
    fracturedWorld(rock.material, rock);
    rock.position.set(Math.cos(a) * r, Math.sin(i * 4.1) * 130, Math.sin(a) * r);
    rock.scale.setScalar(22 + i % 4 * 9);
    rock.rotation.set(i, i * 0.8, i * 0.3);
    parent.add(rock);
    rock.name = "Tidal remnant " + (i + 1);
    worlds.push({ rock, angle: a, radius: r, height: rock.position.y, size: 22 + i % 4 * 9 });
  }
  const debris = asteroidBelt(340, 950);
  parent.add(debris);
  return (elapsed) => {
    clock.value = elapsed;
    hole.position.set(Math.sin(elapsed * 0.16) * 20, Math.sin(elapsed * 0.21) * 12, Math.cos(elapsed * 0.16) * 14);
    hole.rotation.z = 0.16 + Math.sin(elapsed * 0.12) * 0.1;
    disk.rotation.z = elapsed * 0.055;
    photonRings.forEach((ring, i) => {
      ring.rotation.set(0.55 + i * 0.48 + Math.sin(elapsed * 0.17 + i) * 0.12, elapsed * 0.09 + i, elapsed * 0.04);
    });
    debris.rotation.y = elapsed * 0.035;
    for (const [index, world] of worlds.entries()) {
      const angle = world.angle + elapsed * 0.018 / (1 + index * 0.13);
      const radius = world.radius - Math.sin(elapsed * 0.17 + index) * 12;
      world.rock.position.set(Math.cos(angle) * radius, world.height + Math.sin(elapsed * 0.2 + index) * 7, Math.sin(angle) * radius);
      world.rock.rotation.y = index * 0.8 + elapsed * 0.035;
      world.rock.scale.set(world.size, world.size * (1 + Math.sin(elapsed * 0.23 + index) * 0.09), world.size);
    }
  };
}

// source/atlas/gravity-lens.ts
function createGravityLens(renderer) {
  const target = new WebGLRenderTarget(1, 1, { depthBuffer: true });
  target.texture.name = "Void spacetime background";
  target.texture.colorSpace = SRGBColorSpace;
  const material = new ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      sky: { value: target.texture },
      center: { value: new Vector2(0.5, 0.5) },
      aspect: { value: 1 },
      horizon: { value: 0.04 },
      time: { value: 0 }
    },
    vertexShader: `varying vec2 vUv;
      void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
      uniform sampler2D sky;
      uniform vec2 center;
      uniform float aspect,horizon,time;
      varying vec2 vUv;
      void main(){
        vec2 metric=vec2(aspect,1.);
        vec2 p=(vUv-center)*metric;
        float r=length(p), h=max(horizon,.0001);
        float reach=1.-smoothstep(h*2.,h*8.,r);
        float innerFade=smoothstep(h*1.15,h*2.5,r);
        float pull=h*h*.85/max(r,h*.6)*reach*innerFade;
        float ripple=(sin(r/h*5.-time*1.8)+.4*sin(atan(p.y,p.x)*6.+time*.7))*h*.12*reach*innerFade;
        float twist=pow(h/max(r,h),1.7)*(.7+.2*sin(time*.42));
        float angle=atan(p.y,p.x)+twist*reach;
        vec2 ray=vec2(cos(angle),sin(angle));
        vec2 warped=center+ray*(r+pull+ripple)/metric;
        vec2 split=ray*h*.012*reach/metric;
        vec3 color=vec3(texture2D(sky,clamp(warped+split,.001,.999)).r,
                        texture2D(sky,clamp(warped,.001,.999)).g,
                        texture2D(sky,clamp(warped-split,.001,.999)).b);
        float photon=exp(-abs(r-h*1.045)/max(h*.018,.00025));
        color+=vec3(1.,.77,.43)*photon*.85;
        // The far side of the accretion flow appears as a luminous arc above the shadow.
        float azimuth=atan(p.y,p.x);
        float bend=length(vec2(p.x,p.y*.94));
        float halo=exp(-pow((bend-h*1.22)/max(h*.15,.0003),2.));
        float upper=smoothstep(-h*.15,h*.55,p.y);
        float thread=.55+.28*sin(bend/h*180.+sin(azimuth*9.-time*1.7)*1.8)+.17*sin(azimuth*43.-time*3.);
        float flare=pow(.5+.5*sin(azimuth*3.-time*1.6),16.);
        color+=mix(vec3(1.,.43,.12),vec3(1.,.9,.65),thread)*halo*upper*(.3+thread*.8+flare*.4);
        // The horizon stays an opaque void, even as the surrounding light bends.
        color*=smoothstep(h*.96,h*1.005,r);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  });
  const quad = new Mesh(new PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  const screen = new Scene();
  screen.add(quad);
  const screenCamera = new Camera();
  const size = new Vector2(), center = new Vector3(), rim = new Vector3();
  return {
    render(scene, camera, time, origin = new Vector3()) {
      center.copy(origin).project(camera);
      if (center.z < -1 || center.z > 1) {
        renderer.render(scene, camera);
        return;
      }
      renderer.getDrawingBufferSize(size);
      if (target.width !== size.x || target.height !== size.y) target.setSize(size.x, size.y);
      rim.setFromMatrixColumn(camera.matrixWorld, 1).multiplyScalar(90).add(origin).project(camera);
      material.uniforms.center.value.set(center.x * 0.5 + 0.5, center.y * 0.5 + 0.5);
      material.uniforms.horizon.value = Math.abs(rim.y - center.y) * 0.5;
      material.uniforms.aspect.value = size.x / size.y;
      material.uniforms.time.value = time;
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(screen, screenCamera);
    },
    dispose() {
      target.dispose();
      quad.geometry.dispose();
      material.dispose();
      screen.clear();
    }
  };
}

// source/atlas/dimension-scenery.ts
function dimensionScenery(parent, center, radius) {
  const root = new Group();
  root.name = "Antari dimensional veil";
  root.position.copy(center);
  parent.add(root);
  const time = { value: 0 };
  const veil = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
    blending: AdditiveBlending,
    uniforms: { time },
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
        gl_FragColor=vec4(tint,mist);}`
  });
  for (let i = 0; i < 3; i++) {
    const sheet = new Mesh(new PlaneGeometry(radius * 4, radius * 4, 40, 40), veil);
    sheet.rotation.set(-Math.PI / 2 + i * 0.23, i * 0.3, i * 1.2);
    sheet.position.y = -65 - i * 55;
    root.add(sheet);
  }
  const seals = [];
  for (let layer = 0; layer < 3; layer++) {
    const points = Array.from({ length: 192 }, (_, i) => {
      const a = i / 192 * Math.PI * 2;
      const r = radius * (1.13 + layer * 0.18) * (1 + 0.025 * Math.cos(a * 12));
      return new Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
    });
    const seal = new LineLoop(new BufferGeometry().setFromPoints(points), new LineBasicMaterial({
      color: layer === 1 ? "#7ce9de" : "#b496ff",
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      blending: AdditiveBlending
    }));
    seal.position.y = -18 - layer * 17;
    seals.push(seal);
    root.add(seal);
  }
  const positions = new Float32Array(700 * 3);
  for (let i = 0; i < 700; i++) {
    const angle = i * 2.399963, r = radius * (0.4 + i % 97 / 65);
    positions.set([Math.cos(angle) * r, Math.sin(i * 1.71) * radius * 0.65, Math.sin(angle) * r], i * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  const motes = new Points(geometry, new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { time },
    vertexShader: `uniform float time;varying float shimmer;
      void main(){vec3 p=position;p.y+=sin(time*.24+p.x*.009)*18.;
        shimmer=.35+.65*pow(.5+.5*sin(time*.6+p.z),3.);
        vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(2300./max(1.,-v.z),1.,4.);}`,
    fragmentShader: `varying float shimmer;void main(){float r=length(gl_PointCoord-.5)*2.;
      gl_FragColor=vec4(.68,.83,1.,max(0.,1.-r)*shimmer*.7);}`
  }));
  motes.name = "Drifting dimensional motes";
  root.add(motes);
  return (elapsed) => {
    time.value = elapsed;
    seals.forEach((seal, i) => {
      seal.rotation.y = elapsed * 0.012 * (i % 2 ? -1 : 1);
    });
    motes.rotation.y = elapsed * 9e-3;
  };
}

// source/atlas/renderer.ts
function createAtlasRenderer() {
  let failure;
  for (const antialias of [true, false]) {
    const canvas = document.createElement("canvas");
    try {
      const renderer = new WebGLRenderer({
        canvas,
        antialias,
        alpha: false,
        powerPreference: antialias ? "default" : "low-power"
      });
      renderer.setPixelRatio(
        antialias ? Math.min(devicePixelRatio || 1, 1.5) : 1
      );
      return renderer;
    } catch (error) {
      failure = error;
      canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
    }
  }
  console.warn("Atlas WebGL2 context creation failed", failure);
  throw new Error("ATLAS_WEBGL_UNAVAILABLE");
}

// source/atlas/galaxy-environment.ts
function createGalaxyEnvironment() {
  const root = new Group(), disk = new Group(), nebulae = new Group();
  root.name = "Galaxy starfield and nebulae";
  disk.name = "Spiral stellar disc";
  nebulae.name = "Charted nebulae";
  root.add(disk, nebulae);
  let seed = 37281;
  const random = () => {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  };
  const textures = [];
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d"), gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "#fff");
  gradient.addColorStop(0.15, "#ffffffee");
  gradient.addColorStop(0.4, "#ffffff50");
  gradient.addColorStop(1, "#ffffff00");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const starTexture = new CanvasTexture(canvas);
  textures.push(starTexture);
  function pointCloud(count, size, opacity, galactic) {
    const positions = new Float32Array(count * 3), colors = new Float32Array(count * 3);
    const blue = new Color("#7daee9"), white = new Color("#d6eeff"), warm = new Color("#efc6a0");
    for (let i = 0; i < count; i++) {
      const r = galactic ? Math.pow(random(), 0.66) : 7e3 + random() * 4e3;
      if (galactic) {
        const arm = i % 4, angle = arm * Math.PI / 2 + r * 4.2 + (random() + random() - 1) * (0.28 + r * 0.26);
        positions[i * 3] = Math.cos(angle) * r;
        positions[i * 3 + 1] = (random() + random() + random() - 1.5) * (0.1 + 0.16 * r) + Math.sin(angle * 2) * r * 0.055;
        positions[i * 3 + 2] = Math.sin(angle) * r * 0.76;
      } else {
        const a = random() * Math.PI * 2, z = random() * 2 - 1;
        positions[i * 3] = Math.sqrt(1 - z * z) * Math.cos(a) * r;
        positions[i * 3 + 1] = z * r;
        positions[i * 3 + 2] = Math.sqrt(1 - z * z) * Math.sin(a) * r;
      }
      const tint = galactic && r < 0.32 ? warm : random() < 0.62 ? blue : white;
      const brightness = 0.55 + random() * 0.45;
      colors[i * 3] = tint.r * brightness;
      colors[i * 3 + 1] = tint.g * brightness;
      colors[i * 3 + 2] = tint.b * brightness;
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(positions, 3));
    geometry.setAttribute("color", new BufferAttribute(colors, 3));
    const material = new PointsMaterial({
      size,
      map: starTexture,
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: AdditiveBlending
    });
    const points = new Points(geometry, material);
    points.name = galactic ? "Galactic stars" : "Distant stars";
    return points;
  }
  root.add(
    pointCloud(9e3, 1.7, 0.8, false),
    pointCloud(500, 3.8, 0.85, false)
  );
  disk.add(
    pointCloud(22e3, 1.5, 0.58, true),
    pointCloud(6e3, 2.4, 0.6, true),
    pointCloud(300, 4.2, 0.8, true)
  );
  const hash = (x, y, salt) => {
    let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ salt;
    n = Math.imul(n ^ n >>> 13, 1274126177);
    return ((n ^ n >>> 16) >>> 0) / 4294967295;
  };
  function noise(x, y, salt) {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return MathUtils.lerp(
      MathUtils.lerp(hash(ix, iy, salt), hash(ix + 1, iy, salt), u),
      MathUtils.lerp(
        hash(ix, iy + 1, salt),
        hash(ix + 1, iy + 1, salt),
        u
      ),
      v
    );
  }
  function cloudTexture(salt) {
    const cloud2 = document.createElement("canvas");
    cloud2.width = cloud2.height = 256;
    const context = cloud2.getContext("2d"), pixels = context.createImageData(256, 256);
    for (let y = 0; y < 256; y++)
      for (let x = 0; x < 256; x++) {
        const u = (x - 128) / 128, v = (y - 128) / 128;
        const warp = noise(x / 45, y / 45, salt) * 1.1, radial = Math.max(0, 1 - u * u - v * v);
        let field = 0, weight = 0.58;
        for (let octave = 0; octave < 5; octave++) {
          const frequency = Math.pow(2, octave) / 64;
          field += noise(
            x * frequency + warp * 3,
            y * frequency + warp * 2,
            salt + octave * 17
          ) * weight;
          weight *= 0.48;
        }
        const filament = Math.pow(
          Math.max(0, 1 - Math.abs(field - 0.5) * 3.4),
          2
        );
        const alpha = Math.pow(radial, 1.7) * (Math.max(0, field - 0.24) * 0.6 + filament * 0.34);
        const index = (y * 256 + x) * 4;
        const tone = 165 + filament * 90;
        pixels.data[index] = tone;
        pixels.data[index + 1] = tone;
        pixels.data[index + 2] = 255;
        pixels.data[index + 3] = Math.min(255, alpha * 255);
      }
    context.putImageData(pixels, 0, 0);
    const texture = new CanvasTexture(cloud2);
    texture.colorSpace = SRGBColorSpace;
    textures.push(texture);
    return texture;
  }
  const cloudTextures = [cloudTexture(8191), cloudTexture(32771)];
  function cloud(parent, x, y, z, size, color, opacity, index) {
    const sprite = new Sprite(
      new SpriteMaterial({
        map: cloudTextures[index % 2],
        color,
        opacity,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending
      })
    );
    sprite.position.set(x, y, z);
    sprite.scale.set(size, size * 0.76, 1);
    parent.add(sprite);
    return sprite;
  }
  cloud(root, -2600, -800, -6e3, 5200, "#3f669c", 0.18, 0);
  cloud(root, 2200, 500, -6500, 4300, "#795c9f", 0.14, 1);
  cloud(root, 4300, -1e3, 1500, 3500, "#448a91", 0.1, 0);
  const mist = new Group();
  disk.add(mist);
  for (let arm = 0; arm < 4; arm++)
    for (let i = 0; i < 7; i++) {
      const r = 0.19 + i * 0.115, a = arm * Math.PI / 2 + r * 4.2;
      cloud(
        mist,
        Math.cos(a) * r,
        Math.sin(a * 2) * 0.1,
        Math.sin(a) * r * 0.76,
        0.34,
        i % 3 === 0 ? "#f05bc4" : i % 3 === 1 ? "#24bfe0" : "#8361f0",
        0.38 + i * 0.025,
        i
      );
    }
  cloud(mist, 0, -0.09, 0, 0.44, "#f0c59c", 0.7, 0);
  let previous = "";
  function clearNebulae() {
    for (const child of nebulae.children)
      child.material.dispose();
    nebulae.clear();
  }
  return {
    root,
    configure(key, records, midX, midY, extent, local, galactic) {
      disk.visible = !local && galactic;
      disk.scale.setScalar(Math.max(850, extent * 1.18));
      if (previous === key) return;
      previous = key;
      clearNebulae();
      if (local) return;
      for (const [index, record] of records.entries()) {
        const size = 350 + index % 3 * 90;
        cloud(
          nebulae,
          record.x - midX,
          -55,
          record.y - midY,
          size,
          record.color,
          0.75,
          index
        ).name = record.name;
        cloud(
          nebulae,
          record.x - midX + size * 0.13,
          -90,
          record.y - midY - size * 0.12,
          size * 0.85,
          index % 2 ? "#9277b8" : "#75a8bc",
          0.4,
          index + 1
        );
      }
    },
    dispose() {
      root.traverse((object) => {
        const mesh = object;
        if (mesh.geometry && !(object instanceof Sprite))
          mesh.geometry.dispose();
        if (mesh.material) {
          for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material])
            material.dispose();
        }
      });
      for (const texture of textures) texture.dispose();
      root.clear();
    }
  };
}

// source/atlas/space-view.ts
function createSpaceView(host, hooks) {
  const renderer = createAtlasRenderer();
  renderer.setClearColor("#030811");
  renderer.domElement.setAttribute(
    "aria-label",
    "3D atlas. Drag to orbit, scroll to zoom, right-drag to pan. Use named system and planet buttons to select."
  );
  renderer.domElement.tabIndex = 0;
  host.append(renderer.domElement);
  const labelsHost = document.createElement("div");
  labelsHost.className = "space-labels";
  host.append(labelsHost);
  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 1, 25e3);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.09;
  controls.minDistance = 70;
  controls.maxDistance = 12e3;
  controls.maxPolarAngle = Math.PI * 0.94;
  controls.zoomSpeed = 0.8;
  controls.listenToKeyEvents(renderer.domElement);
  const content = new Group();
  scene.add(content);
  scene.add(new AmbientLight("#a7cfff", 1.1));
  const sunLight = new PointLight("#fff2cd", 3e5, 0, 2);
  scene.add(sunLight);
  const fillLight = new DirectionalLight("#99caff", 1.4);
  fillLight.position.set(-200, 400, 300);
  scene.add(fillLight);
  const environment = createGalaxyEnvironment();
  let gravityLens = null;
  let inVoid = false;
  scene.add(environment.root);
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 128;
  const ctx = glowCanvas.getContext("2d");
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(0.12, "#ffffffb0");
  gradient.addColorStop(0.35, "#ffffff24");
  gradient.addColorStop(1, "#ffffff00");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const glowTexture = new CanvasTexture(glowCanvas);
  const sphere = new SphereGeometry(1, 32, 20);
  const raycaster = new Raycaster();
  const pointer = new Vector2();
  const projected = new Vector3();
  let labels = [], targets = [];
  let orbiters = [];
  let visible = false, motion = false, local = false, frame = null;
  let animateScenery = null;
  let sceneryTime = 0;
  let lastTime = 0, radius = 800, sceneKey = "", fitted = false;
  let start = null;
  const disposedMaterials = /* @__PURE__ */ new Set();
  const planetTextures = /* @__PURE__ */ new Set();
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let usableAspect = 1;
  let flight = null;
  function moveCamera(position, target = new Vector3()) {
    if (visible && fitted && !reducedMotion.matches) {
      flight = {
        from: camera.position.clone(),
        to: position,
        target: controls.target.clone(),
        targetTo: target,
        started: performance.now()
      };
    } else {
      flight = null;
      camera.position.copy(position);
      controls.target.copy(target);
      controls.update();
    }
    schedule();
  }
  function planetTexture(planet) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 128;
    const context = canvas.getContext("2d");
    const pixels = context.createImageData(256, 128);
    const salt = [...planet.name].reduce(
      (value, char) => value + char.charCodeAt(0) * 0.127,
      0
    );
    const kind = planet.kind || planet.climate;
    const dry = /rock|quarry|desert|arid|magma|fractured/i.test(kind), ice = /ice|cold|frost/i.test(kind), gas = /gas/i.test(kind), machine = /factory|industrial|machine/i.test(kind), magma = /magma|volcanic/i.test(kind);
    const water = magma ? [44, 22, 30] : machine ? [40, 53, 69] : gas ? [143, 94, 70] : dry ? [75, 48, 37] : ice ? [75, 141, 174] : [17, 65, 119];
    const land = magma ? [255, 111, 29] : machine ? [140, 159, 170] : gas ? [233, 191, 143] : dry ? [172, 126, 88] : ice ? [208, 237, 245] : [62, 137, 84];
    for (let y = 0; y < 128; y++)
      for (let x = 0; x < 256; x++) {
        const lon = x / 256 * Math.PI * 2, lat = (y / 127 - 0.5) * Math.PI;
        const noise = Math.sin(lon * 3 + salt + Math.cos(lat * 4)) * Math.cos(lat * 3) + 0.42 * Math.sin(lon * 9 + Math.sin(lat * 7) + salt) + 0.17 * Math.cos(lon * 19 + lat * 13);
        const field = gas ? Math.sin(lat * 32 + Math.sin(lon * 4 + salt) * 0.8) : machine ? Math.sin(lon * 42) * Math.cos(lat * 32) : noise;
        const threshold = /ocean/i.test(kind) ? 1.2 : magma ? 0.95 : 0.25;
        const coast = field > threshold ? land : water;
        const polar = dry || gas || machine ? 0 : Math.max(0, (Math.abs(lat) - 1.19) * 3.2);
        const cloud = Math.max(
          0,
          Math.sin(lon * 12 + Math.sin(lat * 8) * 3 + salt) * Math.cos(lat * 11) - 0.67
        ) * (dry || gas || machine ? 0 : 0.5);
        const light = Math.max(polar, cloud), shade = 0.9 + 0.1 * Math.sin(lon * 23 + lat * 29);
        const offset = (y * 256 + x) * 4;
        for (let c = 0; c < 3; c++)
          pixels.data[offset + c] = coast[c] * shade * (1 - light) + 225 * light;
        pixels.data[offset + 3] = 255;
      }
    context.putImageData(pixels, 0, 0);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    planetTextures.add(texture);
    return texture;
  }
  function schedule() {
    if (visible && !document.hidden && frame === null)
      frame = requestAnimationFrame(draw);
  }
  function label(object, name, onClick, priority = 0, selected = false) {
    const button = document.createElement(onClick ? "button" : "span");
    button.className = "space-label" + (selected ? " is-selected" : "");
    button.textContent = name;
    if (button instanceof HTMLButtonElement) button.type = "button";
    button.setAttribute(
      "aria-label",
      onClick ? (local ? "Select " : "Open ") + name + (local ? "" : " orbital chart") : name
    );
    button.onclick = onClick;
    if (!onClick) button.style.pointerEvents = "none";
    button.addEventListener("pointerdown", (event) => event.stopPropagation());
    labelsHost.append(button);
    labels.push({ element: button, object, priority });
  }
  function glow(position, color, size) {
    const material = new SpriteMaterial({
      map: glowTexture,
      color,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false
    });
    const sprite = new Sprite(material);
    sprite.position.copy(position);
    sprite.scale.setScalar(size);
    content.add(sprite);
  }
  function star(position, color, size) {
    const mesh = new Mesh(sphere, new MeshBasicMaterial({ color }));
    mesh.position.copy(position);
    mesh.scale.setScalar(size);
    content.add(mesh);
    glow(position, color, size * 13);
    return mesh;
  }
  function line(points, color, opacity) {
    const geometry = new BufferGeometry().setFromPoints(points);
    content.add(
      new Line(
        geometry,
        new LineBasicMaterial({ color, transparent: true, opacity })
      )
    );
  }
  function clear() {
    labelsHost.replaceChildren();
    labels = [];
    targets = [];
    orbiters = [];
    animateScenery = null;
    content.traverse((object) => {
      const mesh = object;
      if (object instanceof InstancedMesh) object.dispose();
      if (mesh.geometry && !(object instanceof Sprite) && mesh.geometry !== sphere)
        mesh.geometry.dispose();
      const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
      for (const material of materials) {
        if (!disposedMaterials.has(material)) {
          material.dispose();
          disposedMaterials.add(material);
        }
      }
    });
    disposedMaterials.clear();
    for (const texture of planetTextures) texture.dispose();
    planetTextures.clear();
    content.clear();
  }
  function draw(time) {
    frame = null;
    if (!visible || document.hidden) return;
    const dt = lastTime ? Math.min((time - lastTime) / 1e3, 0.08) : 0;
    lastTime = time;
    if (animateScenery && !reducedMotion.matches) {
      sceneryTime += dt;
      animateScenery(sceneryTime);
    }
    if (motion && local)
      for (const body of orbiters) {
        body.angle += dt * body.speed;
        body.mesh.position.set(
          Math.cos(body.angle) * body.radius,
          0,
          Math.sin(body.angle) * body.radius
        );
        body.mesh.rotation.y += dt * 0.07;
      }
    if (flight) {
      const progress = Math.min(1, (time - flight.started) / 420), ease = 1 - Math.pow(1 - progress, 3);
      camera.position.lerpVectors(flight.from, flight.to, ease);
      controls.target.lerpVectors(flight.target, flight.targetTo, ease);
      if (progress === 1) flight = null;
    }
    controls.update();
    if (inVoid) {
      gravityLens ??= createGravityLens(renderer);
      gravityLens.render(scene, camera, sceneryTime, content.getObjectByName("Central black hole")?.position);
    } else renderer.render(scene, camera);
    const width = host.clientWidth, height = host.clientHeight;
    const occupied = [];
    for (const item of [...labels].sort((a, b) => b.priority - a.priority)) {
      item.object.getWorldPosition(projected);
      projected.project(camera);
      const x = (projected.x * 0.5 + 0.5) * width, y = (-projected.y * 0.5 + 0.5) * height + 15;
      const w = item.element.offsetWidth || item.element.textContent.length * 7 + 20;
      const behind = projected.z < -1 || projected.z > 1 || x < 0 || x > width || y < 0 || y > height;
      const overlap = !local && occupied.some(
        (box) => Math.abs(box.x - x) < (box.w + w) / 2 && Math.abs(box.y - y) < 25
      );
      item.element.style.visibility = behind || overlap ? "hidden" : "visible";
      item.element.style.transform = `translate(${x}px,${y}px) translateX(-50%)`;
      if (!behind && !overlap) occupied.push({ x, y, w });
    }
    if (motion && local || animateScenery && !reducedMotion.matches || flight) schedule();
  }
  function resize() {
    const width = Math.max(1, host.clientWidth), height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    let left = 12, right = 12;
    if (width > 800)
      for (const id of ["atlas-nav", "atlas-dossier"]) {
        const panel = document.getElementById(id);
        if (!panel || panel.getAttribute("aria-hidden") === "true") continue;
        const box = panel.getBoundingClientRect();
        if (box.left < width / 2) left = Math.max(left, box.right + 18);
        else right = Math.max(right, width - box.left + 18);
      }
    usableAspect = Math.max(120, width - left - right) / height;
    camera.setViewOffset(width, height, (right - left) / 2, 0, width, height);
    camera.updateProjectionMatrix();
    schedule();
  }
  function fit() {
    resize();
    const distance = radius / Math.sin(MathUtils.degToRad(camera.fov / 2)) / Math.min(1, usableAspect) * 1.08;
    moveCamera(
      new Vector3(distance * 0.12, distance * (inVoid ? 0.24 : 0.68), distance * (inVoid ? 0.97 : 0.74))
    );
    fitted = true;
    schedule();
  }
  function setScene(snapshot) {
    inVoid = !!snapshot.void;
    if (!inVoid && gravityLens) {
      gravityLens.dispose();
      gravityLens = null;
    }
    motion = snapshot.motion;
    const key = snapshot.void ? "void" : snapshot.local ? "system:" + snapshot.local.id : "sector:" + snapshot.systems.map((system) => system.id).join("|");
    const changed = key !== sceneKey;
    const orbitalState = new Map(
      !changed && local ? orbiters.map((body) => [
        body.mesh.userData.planet,
        { angle: body.angle, rotation: body.mesh.rotation.y }
      ]) : []
    );
    sceneKey = key;
    local = !!snapshot.local;
    clear();
    let midX = 0, midY = 0;
    if (snapshot.void) {
      radius = 700;
      animateScenery = voidScenery(content);
      animateScenery(sceneryTime);
    } else if (snapshot.local) {
      const system = snapshot.local;
      const primaries = system.stars?.length ? system.stars : [{ name: system.star, color: system.color }];
      primaries.forEach((body, index) => {
        const primary = star(
          new Vector3((index - (primaries.length - 1) / 2) * 65, 0, 0),
          body.color,
          primaries.length > 1 ? 22 : 28
        );
        label(primary, body.name, fit, 3);
      });
      system.planets.forEach((planet, index) => {
        const distance = 155 + index * 115;
        const path = Array.from(
          { length: 129 },
          (_, i) => new Vector3(
            Math.cos(i / 128 * Math.PI * 2) * distance,
            0,
            Math.sin(i / 128 * Math.PI * 2) * distance
          )
        );
        line(
          path,
          planet.selected ? "#8ee9e6" : "#3d617c",
          planet.selected ? 0.65 : 0.3
        );
        const mesh = new Mesh(
          sphere,
          new MeshStandardMaterial({
            map: planetTexture(planet),
            roughness: 0.88,
            metalness: 0.04
          })
        );
        if (planet.kind === "fractured") fracturedWorld(mesh.material, mesh);
        mesh.scale.setScalar(planet.kind === "gas" ? 26 : 14 + index % 3 * 3);
        const priorOrbit = orbitalState.get(index);
        const angle = priorOrbit?.angle ?? 0.65 + index * 2.4;
        mesh.rotation.y = priorOrbit?.rotation ?? 0;
        mesh.position.set(
          Math.cos(angle) * distance,
          0,
          Math.sin(angle) * distance
        );
        mesh.userData.planet = index;
        mesh.userData.kind = planet.kind;
        mesh.name = planet.name;
        content.add(mesh);
        targets.push(mesh);
        orbiters.push({
          mesh,
          radius: distance,
          angle,
          speed: 0.095 / (1 + index * 0.6)
        });
        const atmosphere = new Mesh(
          sphere,
          new MeshBasicMaterial({
            color: "#80bfea",
            side: BackSide,
            transparent: true,
            opacity: /rock|desert|magma|fractured|factory|industrial/.test(planet.kind) ? 0 : 0.12,
            depthWrite: false
          })
        );
        atmosphere.scale.setScalar(1.12);
        mesh.add(atmosphere);
        if (planet.ring) {
          const ring = new Mesh(
            new RingGeometry(1.45, 2.2, 64),
            new MeshBasicMaterial({
              color: "#c4b49c",
              side: DoubleSide,
              transparent: true,
              opacity: 0.45
            })
          );
          ring.rotation.x = -Math.PI * 0.43;
          mesh.add(ring);
        }
        (planet.moons || []).forEach((name, moonIndex) => {
          const moon = new Mesh(sphere, new MeshStandardMaterial({ color: "#a9b4c7", roughness: 1 }));
          moon.scale.setScalar(0.17);
          moon.position.set(1.5 + moonIndex * 0.55, 0.45, -0.3);
          moon.name = name;
          mesh.add(moon);
        });
        label(
          mesh,
          planet.name,
          () => hooks.onPlanet(index),
          2,
          planet.selected
        );
      });
      radius = 220 + Math.max(0, system.planets.length - 1) * 115;
      if (system.belt) {
        const belt = asteroidBelt(system.planets.length > 2 ? 327 : radius + 40);
        content.add(belt);
        const anchor = new Object3D();
        anchor.position.set(0, 18, system.planets.length > 2 ? 327 : radius + 40);
        content.add(anchor);
        label(anchor, system.belt, null, 0);
      }
      if (system.port) {
        const station = new Mesh(new TorusGeometry(9, 2, 8, 24), new MeshStandardMaterial({ color: "#b9deeb", metalness: 0.65, roughness: 0.3 }));
        station.position.set(100, 45, -75);
        content.add(station);
        label(station, system.port, null, 1);
      }
    } else {
      const systems = snapshot.systems;
      midX = systems.length ? (Math.min(...systems.map((s) => s.x)) + Math.max(...systems.map((s) => s.x))) / 2 : 0;
      midY = systems.length ? (Math.min(...systems.map((s) => s.y)) + Math.max(...systems.map((s) => s.y))) / 2 : 0;
      const positions = /* @__PURE__ */ new Map();
      for (const system of systems) {
        const position = new Vector3(system.x - midX, system.faction === 4 ? 0 : stellarHeight(system.id), system.y - midY);
        positions.set(system.id, position);
        const mesh = star(
          position,
          system.dim ? "#304353" : system.starColor,
          system.capital ? 15 : 8
        );
        mesh.userData.system = system.id;
        targets.push(mesh);
        label(
          mesh,
          system.id,
          () => hooks.onSystem(system.id),
          system.selected ? 3 : system.capital ? 2 : 0,
          system.selected
        );
        if (system.capital) {
          const ring = new Mesh(
            new RingGeometry(23, 24, 64),
            new MeshBasicMaterial({
              color: system.color,
              side: DoubleSide,
              transparent: true,
              opacity: 0.8
            })
          );
          ring.rotation.x = -Math.PI / 2;
          ring.position.copy(position);
          content.add(ring);
        }
      }
      for (const [a, b, war] of snapshot.lanes) {
        const from = positions.get(a), to = positions.get(b);
        if (from && to)
          line([from, to], war ? "#ed927e" : "#607d9b", war ? 0.8 : 0.5);
      }
      radius = Math.max(
        180,
        ...[...positions.values()].map((position) => position.length() + 50)
      );
    }
    if (snapshot.antari && !snapshot.void) {
      const home = snapshot.systems.find((system) => system.id === "Atos");
      const center = !local && home ? new Vector3(home.x - midX, 0, home.y - midY) : new Vector3();
      const ring = snapshot.systems.filter((system) => system.faction === 4 && system.id !== "Atos" && !/\babode\b/i.test(system.id));
      const extent = !local && home && ring.length ? Math.max(...ring.map((system) => Math.hypot(system.x - home.x, system.y - home.y))) : radius * 0.75;
      animateScenery = dimensionScenery(content, center, extent);
      animateScenery(sceneryTime);
    }
    environment.configure(
      key,
      snapshot.nebulae,
      midX,
      midY,
      radius,
      local,
      snapshot.galactic
    );
    if (changed || !fitted) fit();
    schedule();
  }
  function setVisible(value) {
    visible = value;
    lastTime = 0;
    if (value) {
      resize();
      if (!fitted) fit();
      schedule();
    } else if (frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  }
  const observer = new ResizeObserver(resize);
  const panelsChanged = () => {
    if (visible && fitted) fit();
  };
  document.addEventListener("astari-atlas-panels", panelsChanged);
  observer.observe(host);
  controls.addEventListener("change", schedule);
  const visibility = () => {
    lastTime = 0;
    if (document.hidden && frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    } else schedule();
  };
  document.addEventListener("visibilitychange", visibility);
  reducedMotion.addEventListener("change", schedule);
  renderer.domElement.addEventListener("pointerdown", (event) => {
    flight = null;
    start = { x: event.clientX, y: event.clientY };
  });
  renderer.domElement.addEventListener("pointerup", (event) => {
    if (!start || event.button !== 0 || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5)
      return;
    start = null;
    const box = renderer.domElement.getBoundingClientRect();
    pointer.set(
      (event.clientX - box.left) / box.width * 2 - 1,
      -(event.clientY - box.top) / box.height * 2 + 1
    );
    raycaster.setFromCamera(pointer, camera);
    let hit = raycaster.intersectObjects(targets)[0]?.object;
    while (hit && hit.userData.system === void 0 && hit.userData.planet === void 0)
      hit = hit.parent;
    if (hit?.userData.system) hooks.onSystem(hit.userData.system);
    else if (hit?.userData.planet !== void 0)
      hooks.onPlanet(hit.userData.planet);
  });
  renderer.domElement.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    queueMicrotask(() => hooks.onError(new Error("ATLAS_CONTEXT_LOST")));
  });
  return {
    setScene,
    setVisible,
    fit,
    setMotion(value) {
      motion = value;
      lastTime = 0;
      schedule();
    },
    zoom(factor) {
      moveCamera(
        camera.position.clone().sub(controls.target).multiplyScalar(1 / factor).add(controls.target),
        controls.target.clone()
      );
    },
    dispose() {
      setVisible(false);
      observer.disconnect();
      controls.dispose();
      clear();
      sphere.dispose();
      glowTexture.dispose();
      environment.dispose();
      gravityLens?.dispose();
      renderer.dispose();
      document.removeEventListener("visibilitychange", visibility);
      reducedMotion.removeEventListener("change", schedule);
      document.removeEventListener("astari-atlas-panels", panelsChanged);
      host.replaceChildren();
    }
  };
}
export {
  createSpaceView
};
