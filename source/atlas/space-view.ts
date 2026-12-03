import * as THREE from "three";
import { asteroidBelt, fracturedWorld, stellarHeight, voidScenery } from "./space-scenery";
import { createGravityLens } from "./gravity-lens";
import { dimensionScenery } from "./dimension-scenery";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createAtlasRenderer } from "./renderer";
import {
  createGalaxyEnvironment,
  type NebulaRecord,
} from "./galaxy-environment";

export interface SpaceSystem {
  id: string;
  x: number;
  y: number;
  color: string;
  starColor: string;
  capital: boolean;
  selected: boolean;
  dim: boolean;
  faction?: number;
}
export interface SpacePlanet {
  name: string;
  climate: string;
  kind: string;
  moons?: string[];
  selected: boolean;
  ring?: boolean;
}
export interface SpaceSnapshot {
  nebulae: NebulaRecord[];
  galactic: boolean;
  void?: boolean;
  antari?: boolean;
  systems: SpaceSystem[];
  lanes: [string, string, boolean][];
  local: {
    id: string;
    star: string;
    belt?: string | null;
    port?: string | null;
    color: string;
    stars?: { name: string; color: string }[];
    planets: SpacePlanet[];
  } | null;
  motion: boolean;
}
interface Hooks {
  onSystem: (id: string) => void;
  onPlanet: (index: number) => void;
  onError: (error: Error) => void;
}

/** Schematic 3D presentation of the existing catalogue, never a new source of campaign data. */
export function createSpaceView(host: HTMLElement, hooks: Hooks) {
  const renderer = createAtlasRenderer();
  renderer.setClearColor("#030811");
  renderer.domElement.setAttribute(
    "aria-label",
    "3D atlas. Drag to orbit, scroll to zoom, right-drag to pan. Use named system and planet buttons to select.",
  );
  renderer.domElement.tabIndex = 0;
  host.append(renderer.domElement);
  const labelsHost = document.createElement("div");
  labelsHost.className = "space-labels";
  host.append(labelsHost);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 1, 25000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.09;
  controls.minDistance = 70;
  controls.maxDistance = 12000;
  controls.maxPolarAngle = Math.PI * 0.94;
  controls.zoomSpeed = 0.8;
  controls.listenToKeyEvents(renderer.domElement);
  const content = new THREE.Group();
  scene.add(content);
  scene.add(new THREE.AmbientLight("#a7cfff", 1.1));
  const sunLight = new THREE.PointLight("#fff2cd", 300000, 0, 2);
  scene.add(sunLight);
  const fillLight = new THREE.DirectionalLight("#99caff", 1.4);
  fillLight.position.set(-200, 400, 300);
  scene.add(fillLight);

  const environment = createGalaxyEnvironment();
  let gravityLens: ReturnType<typeof createGravityLens> | null = null;
  let inVoid = false;
  scene.add(environment.root);

  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 128;
  const ctx = glowCanvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(0.12, "#ffffffb0");
  gradient.addColorStop(0.35, "#ffffff24");
  gradient.addColorStop(1, "#ffffff00");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const glowTexture = new THREE.CanvasTexture(glowCanvas);
  const sphere = new THREE.SphereGeometry(1, 32, 20);
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const projected = new THREE.Vector3();
  type Label = {
    element: HTMLElement;
    object: THREE.Object3D;
    priority: number;
  };
  let labels: Label[] = [],
    targets: THREE.Object3D[] = [];
  let orbiters: {
    mesh: THREE.Mesh;
    radius: number;
    angle: number;
    speed: number;
  }[] = [];
  let visible = false,
    motion = false,
    local = false,
    frame: number | null = null;
  let animateScenery: ((elapsed: number) => void) | null = null;
  let sceneryTime = 0;
  let lastTime = 0,
    radius = 800,
    sceneKey = "",
    fitted = false;
  let start: { x: number; y: number } | null = null;
  const disposedMaterials = new Set<THREE.Material>();
  const planetTextures = new Set<THREE.Texture>();
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let usableAspect = 1;
  let flight: {
    from: THREE.Vector3;
    to: THREE.Vector3;
    target: THREE.Vector3;
    targetTo: THREE.Vector3;
    started: number;
  } | null = null;
  function moveCamera(position: THREE.Vector3, target = new THREE.Vector3()) {
    if (visible && fitted && !reducedMotion.matches) {
      flight = {
        from: camera.position.clone(),
        to: position,
        target: controls.target.clone(),
        targetTo: target,
        started: performance.now(),
      };
    } else {
      flight = null;
      camera.position.copy(position);
      controls.target.copy(target);
      controls.update();
    }
    schedule();
  }

  // Small procedural textures give the schematic worlds surface detail without network requests.
  function planetTexture(planet: SpacePlanet) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 128;
    const context = canvas.getContext("2d")!;
    const pixels = context.createImageData(256, 128);
    const salt = [...planet.name].reduce(
      (value, char) => value + char.charCodeAt(0) * 0.127,
      0,
    );
    const kind = planet.kind || planet.climate;
    const dry = /rock|quarry|desert|arid|magma|fractured/i.test(kind),
      ice = /ice|cold|frost/i.test(kind), gas = /gas/i.test(kind),
      machine = /factory|industrial|machine/i.test(kind), magma = /magma|volcanic/i.test(kind);
    const water = magma ? [44, 22, 30] : machine ? [40, 53, 69] : gas ? [143, 94, 70] : dry ? [75, 48, 37] : ice ? [75, 141, 174] : [17, 65, 119];
    const land = magma ? [255, 111, 29] : machine ? [140, 159, 170] : gas ? [233, 191, 143] : dry ? [172, 126, 88] : ice ? [208, 237, 245] : [62, 137, 84];
    for (let y = 0; y < 128; y++)
      for (let x = 0; x < 256; x++) {
        const lon = (x / 256) * Math.PI * 2,
          lat = (y / 127 - 0.5) * Math.PI;
        const noise =
          Math.sin(lon * 3 + salt + Math.cos(lat * 4)) * Math.cos(lat * 3) +
          0.42 * Math.sin(lon * 9 + Math.sin(lat * 7) + salt) +
          0.17 * Math.cos(lon * 19 + lat * 13);
        const field = gas ? Math.sin(lat * 32 + Math.sin(lon * 4 + salt) * 0.8) : machine ? Math.sin(lon * 42) * Math.cos(lat * 32) : noise;
        const threshold = /ocean/i.test(kind) ? 1.2 : magma ? 0.95 : 0.25;
        const coast = field > threshold ? land : water;
        const polar = dry || gas || machine ? 0 : Math.max(0, (Math.abs(lat) - 1.19) * 3.2);
        const cloud =
          Math.max(
            0,
            Math.sin(lon * 12 + Math.sin(lat * 8) * 3 + salt) *
              Math.cos(lat * 11) -
              0.67,
          ) * (dry || gas || machine ? 0 : 0.5);
        const light = Math.max(polar, cloud),
          shade = 0.9 + 0.1 * Math.sin(lon * 23 + lat * 29);
        const offset = (y * 256 + x) * 4;
        for (let c = 0; c < 3; c++)
          pixels.data[offset + c] =
            coast[c] * shade * (1 - light) + 225 * light;
        pixels.data[offset + 3] = 255;
      }
    context.putImageData(pixels, 0, 0);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    planetTextures.add(texture);
    return texture;
  }

  function schedule() {
    if (visible && !document.hidden && frame === null)
      frame = requestAnimationFrame(draw);
  }
  function label(
    object: THREE.Object3D,
    name: string,
    onClick: (() => void) | null,
    priority = 0,
    selected = false,
  ) {
    const button = document.createElement(onClick ? "button" : "span");
    button.className = "space-label" + (selected ? " is-selected" : "");
    button.textContent = name;
    if (button instanceof HTMLButtonElement) button.type = "button";
    button.setAttribute(
      "aria-label",
      onClick ? (local ? "Select " : "Open ") + name + (local ? "" : " orbital chart") : name,
    );
    button.onclick = onClick;
    if (!onClick) button.style.pointerEvents = "none";
    button.addEventListener("pointerdown", (event) => event.stopPropagation());
    labelsHost.append(button);
    labels.push({ element: button, object, priority });
  }
  function glow(position: THREE.Vector3, color: string, size: number) {
    const material = new THREE.SpriteMaterial({
      map: glowTexture,
      color,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(material);
    sprite.position.copy(position);
    sprite.scale.setScalar(size);
    content.add(sprite);
  }
  function star(position: THREE.Vector3, color: string, size: number) {
    const mesh = new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({ color }));
    mesh.position.copy(position);
    mesh.scale.setScalar(size);
    content.add(mesh);
    glow(position, color, size * 13);
    return mesh;
  }
  function line(points: THREE.Vector3[], color: string, opacity: number) {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    content.add(
      new THREE.Line(
        geometry,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
      ),
    );
  }
  function clear() {
    labelsHost.replaceChildren();
    labels = [];
    targets = [];
    orbiters = [];
    animateScenery = null;
    content.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (object instanceof THREE.InstancedMesh) object.dispose();
      if (
        mesh.geometry &&
        !(object instanceof THREE.Sprite) &&
        mesh.geometry !== sphere
      )
        mesh.geometry.dispose();
      const materials = Array.isArray(mesh.material)
        ? mesh.material
        : mesh.material
          ? [mesh.material]
          : [];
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
  function draw(time: number) {
    frame = null;
    if (!visible || document.hidden) return;
    const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.08) : 0;
    lastTime = time;
    if (animateScenery && !reducedMotion.matches) { sceneryTime += dt; animateScenery(sceneryTime); }
    if (motion && local)
      for (const body of orbiters) {
        body.angle += dt * body.speed;
        body.mesh.position.set(
          Math.cos(body.angle) * body.radius,
          0,
          Math.sin(body.angle) * body.radius,
        );
        body.mesh.rotation.y += dt * 0.07;
      }
    if (flight) {
      const progress = Math.min(1, (time - flight.started) / 420),
        ease = 1 - Math.pow(1 - progress, 3);
      camera.position.lerpVectors(flight.from, flight.to, ease);
      controls.target.lerpVectors(flight.target, flight.targetTo, ease);
      if (progress === 1) flight = null;
    }
    controls.update();
    if (inVoid) {
      gravityLens ??= createGravityLens(renderer);
      gravityLens.render(scene, camera, sceneryTime, content.getObjectByName("Central black hole")?.position);
    } else renderer.render(scene, camera);
    const width = host.clientWidth,
      height = host.clientHeight;
    const occupied: { x: number; y: number; w: number }[] = [];
    for (const item of [...labels].sort((a, b) => b.priority - a.priority)) {
      item.object.getWorldPosition(projected);
      projected.project(camera);
      const x = (projected.x * 0.5 + 0.5) * width,
        y = (-projected.y * 0.5 + 0.5) * height + 15;
      const w =
        item.element.offsetWidth || item.element.textContent!.length * 7 + 20;
      const behind =
        projected.z < -1 ||
        projected.z > 1 ||
        x < 0 ||
        x > width ||
        y < 0 ||
        y > height;
      const overlap =
        !local &&
        occupied.some(
          (box) =>
            Math.abs(box.x - x) < (box.w + w) / 2 && Math.abs(box.y - y) < 25,
        );
      item.element.style.visibility = behind || overlap ? "hidden" : "visible";
      item.element.style.transform = `translate(${x}px,${y}px) translateX(-50%)`;
      if (!behind && !overlap) occupied.push({ x, y, w });
    }
    if ((motion && local) || (animateScenery && !reducedMotion.matches) || flight) schedule();
  }
  function resize() {
    const width = Math.max(1, host.clientWidth),
      height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    let left = 12,
      right = 12;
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
    const distance =
      (radius /
        Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) /
        Math.min(1, usableAspect)) *
      1.08;
    moveCamera(
      new THREE.Vector3(distance * 0.12, distance * (inVoid ? 0.24 : 0.68), distance * (inVoid ? 0.97 : 0.74)),
    );
    fitted = true;
    schedule();
  }
  function setScene(snapshot: SpaceSnapshot) {
    inVoid = !!snapshot.void;
    if (!inVoid && gravityLens) { gravityLens.dispose(); gravityLens = null; }
    motion = snapshot.motion;
    const key = snapshot.void ? "void" : snapshot.local
      ? "system:" + snapshot.local.id
      : "sector:" + snapshot.systems.map((system) => system.id).join("|");
    const changed = key !== sceneKey;
    const orbitalState = new Map(
      !changed && local
        ? orbiters.map((body) => [
            body.mesh.userData.planet,
            { angle: body.angle, rotation: body.mesh.rotation.y },
          ])
        : [],
    );
    sceneKey = key;
    local = !!snapshot.local;
    clear();
    let midX = 0,
      midY = 0;
    if (snapshot.void) {
      radius = 700;
      animateScenery = voidScenery(content);
      animateScenery(sceneryTime);
    } else if (snapshot.local) {
      const system = snapshot.local;
      const primaries = system.stars?.length
        ? system.stars
        : [{ name: system.star, color: system.color }];
      primaries.forEach((body, index) => {
        const primary = star(
          new THREE.Vector3((index - (primaries.length - 1) / 2) * 65, 0, 0),
          body.color,
          primaries.length > 1 ? 22 : 28,
        );
        label(primary, body.name, fit, 3);
      });
      system.planets.forEach((planet, index) => {
        const distance = 155 + index * 115;
        const path = Array.from(
          { length: 129 },
          (_, i) =>
            new THREE.Vector3(
              Math.cos((i / 128) * Math.PI * 2) * distance,
              0,
              Math.sin((i / 128) * Math.PI * 2) * distance,
            ),
        );
        line(
          path,
          planet.selected ? "#8ee9e6" : "#3d617c",
          planet.selected ? 0.65 : 0.3,
        );
        const mesh = new THREE.Mesh(
          sphere,
          new THREE.MeshStandardMaterial({
            map: planetTexture(planet),
            roughness: 0.88,
            metalness: 0.04,
          }),
        );
        if (planet.kind === "fractured") fracturedWorld(mesh.material, mesh);
        mesh.scale.setScalar(planet.kind === "gas" ? 26 : 14 + (index % 3) * 3);
        const priorOrbit = orbitalState.get(index);
        const angle = priorOrbit?.angle ?? 0.65 + index * 2.4;
        mesh.rotation.y = priorOrbit?.rotation ?? 0;
        mesh.position.set(
          Math.cos(angle) * distance,
          0,
          Math.sin(angle) * distance,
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
          speed: 0.095 / (1 + index * 0.6),
        });
        const atmosphere = new THREE.Mesh(
          sphere,
          new THREE.MeshBasicMaterial({
            color: "#80bfea",
            side: THREE.BackSide,
            transparent: true,
            opacity: /rock|desert|magma|fractured|factory|industrial/.test(planet.kind) ? 0 : 0.12,
            depthWrite: false,
          }),
        );
        atmosphere.scale.setScalar(1.12);
        mesh.add(atmosphere);
        if (planet.ring) {
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(1.45, 2.2, 64),
            new THREE.MeshBasicMaterial({
              color: "#c4b49c",
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.45,
            }),
          );
          ring.rotation.x = -Math.PI * 0.43;
          mesh.add(ring);
        }
        (planet.moons || []).forEach((name, moonIndex) => {
          const moon = new THREE.Mesh(sphere, new THREE.MeshStandardMaterial({ color: "#a9b4c7", roughness: 1 }));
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
          planet.selected,
        );
      });
      radius = 220 + Math.max(0, system.planets.length - 1) * 115;
      if (system.belt) {
        const belt = asteroidBelt(system.planets.length > 2 ? 327 : radius + 40);
        content.add(belt);
        const anchor = new THREE.Object3D();
        anchor.position.set(0, 18, system.planets.length > 2 ? 327 : radius + 40);
        content.add(anchor);
        label(anchor, system.belt, null, 0);
      }
      if (system.port) {
        const station = new THREE.Mesh(new THREE.TorusGeometry(9, 2, 8, 24), new THREE.MeshStandardMaterial({color: "#b9deeb", metalness: 0.65, roughness: 0.3}));
        station.position.set(100, 45, -75);
        content.add(station);
        label(station, system.port, null, 1);
      }
    } else {
      const systems = snapshot.systems;
      midX = systems.length
        ? (Math.min(...systems.map((s) => s.x)) +
            Math.max(...systems.map((s) => s.x))) /
          2
        : 0;
      midY = systems.length
        ? (Math.min(...systems.map((s) => s.y)) +
            Math.max(...systems.map((s) => s.y))) /
          2
        : 0;
      const positions = new Map<string, THREE.Vector3>();
      for (const system of systems) {
        const position = new THREE.Vector3(system.x - midX, system.faction === 4 ? 0 : stellarHeight(system.id), system.y - midY);
        positions.set(system.id, position);
        const mesh = star(
          position,
          system.dim ? "#304353" : system.starColor,
          system.capital ? 15 : 8,
        );
        mesh.userData.system = system.id;
        targets.push(mesh);
        label(
          mesh,
          system.id,
          () => hooks.onSystem(system.id),
          system.selected ? 3 : system.capital ? 2 : 0,
          system.selected,
        );
        if (system.capital) {
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(23, 24, 64),
            new THREE.MeshBasicMaterial({
              color: system.color,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.8,
            }),
          );
          ring.rotation.x = -Math.PI / 2;
          ring.position.copy(position);
          content.add(ring);
        }
      }
      for (const [a, b, war] of snapshot.lanes) {
        const from = positions.get(a),
          to = positions.get(b);
        if (from && to)
          line([from, to], war ? "#ed927e" : "#607d9b", war ? 0.8 : 0.5);
      }
      radius = Math.max(
        180,
        ...[...positions.values()].map((position) => position.length() + 50),
      );
    }
    if (snapshot.antari && !snapshot.void) {
      const home = snapshot.systems.find(system => system.id === "Atos");
      const center = !local && home ? new THREE.Vector3(home.x - midX, 0, home.y - midY) : new THREE.Vector3();
      const ring = snapshot.systems.filter(system => system.faction === 4 && system.id !== "Atos" && !/\babode\b/i.test(system.id));
      const extent = !local && home && ring.length ? Math.max(...ring.map(system => Math.hypot(system.x - home.x, system.y - home.y))) : radius * .75;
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
      snapshot.galactic,
    );
    if (changed || !fitted) fit();
    schedule();
  }
  function setVisible(value: boolean) {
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
    if (
      !start ||
      event.button !== 0 ||
      Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5
    )
      return;
    start = null;
    const box = renderer.domElement.getBoundingClientRect();
    pointer.set(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      (-(event.clientY - box.top) / box.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    let hit: THREE.Object3D | null | undefined = raycaster.intersectObjects(targets)[0]?.object;
    while (hit && hit.userData.system === undefined && hit.userData.planet === undefined)
      hit = hit.parent;
    if (hit?.userData.system) hooks.onSystem(hit.userData.system);
    else if (hit?.userData.planet !== undefined)
      hooks.onPlanet(hit.userData.planet);
  });
  renderer.domElement.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    // Defer disposal until Three has completed its own context-loss handler.
    queueMicrotask(() => hooks.onError(new Error("ATLAS_CONTEXT_LOST")));
  });
  return {
    setScene,
    setVisible,
    fit,
    setMotion(value: boolean) {
      motion = value;
      lastTime = 0;
      schedule();
    },
    zoom(factor: number) {
      moveCamera(
        camera.position
          .clone()
          .sub(controls.target)
          .multiplyScalar(1 / factor)
          .add(controls.target),
        controls.target.clone(),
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
    },
  };
}
