import {
  DirectionalLight,
  DoubleSide,
  GridHelper,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  LatheGeometry,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshPhongMaterial,
  OrbitControls,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  WireframeGeometry
} from "./chunk-NM4GRPDB.js";
import "./chunk-NWFXF4UX.js";

// source/game/body-scene3d.js
function createBodyScene(host, { ai = false, onSelect, onError, view = {} }) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true });
  } catch {
    renderer = new WebGLRenderer({ alpha: true, antialias: false });
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.setClearColor(463647, 0);
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", "Rotatable 3D " + (ai ? "AI system body" : "Operator body") + ". Drag to rotate, arrows to turn, plus or minus to zoom, Home to reset.");
  host.append(canvas);
  const scene = new Scene(), camera = new PerspectiveCamera(35, 1, 0.05, 50), target = new Vector3(0, 1.55, 0);
  camera.position.set(...view.camera || [0, 1.8, 5.4]);
  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(target);
  controls.enablePan = false;
  controls.enableDamping = false;
  controls.minDistance = 3.7;
  controls.maxDistance = 7;
  controls.minPolarAngle = 0.25 * Math.PI;
  controls.maxPolarAngle = 0.75 * Math.PI;
  controls.rotateSpeed = 0.7;
  scene.add(new HemisphereLight(10874367, 397342, 2.3));
  const light = new DirectionalLight(9234928, 2.4);
  light.position.set(-3, 4, 4);
  scene.add(light);
  const subject = new Group();
  scene.add(subject);
  const parts = [], resources = /* @__PURE__ */ new Set(), regions = /* @__PURE__ */ new Map();
  let disposed = false, selected = "", state = { installed: [], armor: false, offline: false };
  const area = (part) => ai ? { Head: "Cognitive core", Torso: "Defense systems", "Left arm": "Actuators", "Right arm": "Actuators", "Left leg": "Actuators", "Right leg": "Actuators", Spine: "Program slots" }[part] || part : part;
  function mesh(geometry, part, x, y, z, sx = 1, sy = 1, sz = 1, rotation = 0) {
    const material = new MeshPhongMaterial({ color: 1921894, emissive: 1191996, transparent: true, opacity: 0.48, shininess: 65, side: DoubleSide });
    const object = new Mesh(geometry, material);
    object.position.set(x, y, z);
    object.scale.set(sx, sy, sz);
    object.rotation.z = rotation;
    object.userData.region = area(part);
    subject.add(object);
    parts.push(object);
    resources.add(geometry);
    resources.add(material);
    const wireGeo = new WireframeGeometry(geometry), wireMat = new LineBasicMaterial({ color: 7853279, transparent: true, opacity: 0.22 });
    const wire = new LineSegments(wireGeo, wireMat);
    object.add(wire);
    resources.add(wireGeo);
    resources.add(wireMat);
    if (!regions.has(object.userData.region)) regions.set(object.userData.region, []);
    regions.get(object.userData.region).push(object);
    return object;
  }
  const ellipsoid = (part, x, y, z, sx, sy, sz) => mesh(new SphereGeometry(1, 28, 20), part, x, y, z, sx, sy, sz);
  function segment(part, x, y, z, length, radius, rotation = 0) {
    const points = [[0.4, 0], [0.75, 0.08], [1, 0.25], [0.88, 0.55], [0.6, 0.85], [0.4, 1]].map(([r, h]) => new Vector2(r * radius, h * length));
    return mesh(new LatheGeometry(points, 28), part, x, y, z, 1, 1, 0.88, rotation);
  }
  ellipsoid("Head", 0, 2.74, 5e-3, 0.19, 0.265, 0.175);
  segment("Head", 0, 2.39, 0, 0.16, 0.09);
  const torsoPoints = [[0.18, 0], [0.25, 0.12], [0.18, 0.29], [0.19, 0.4], [0.28, 0.63], [0.35, 0.76], [0.28, 0.84], [0.1, 0.93]].map(([r, h]) => new Vector2(r, h));
  mesh(new LatheGeometry(torsoPoints, 36), "Torso", 0, 1.48, 0, 1, 1, 0.63);
  ellipsoid("Torso", -0.14, 2.12, 0.15, 0.15, 0.085, 0.035);
  ellipsoid("Torso", 0.14, 2.12, 0.15, 0.15, 0.085, 0.035);
  for (const dir of [-1, 1]) {
    const arm = dir === 1 ? "Left arm" : "Right arm", leg = dir === 1 ? "Left leg" : "Right leg";
    ellipsoid(arm, dir * 0.36, 2.18, 0, 0.14, 0.17, 0.135);
    segment(arm, dir * 0.46, 1.67, 0, 0.47, 0.115, dir * 0.13);
    ellipsoid(arm, dir * 0.49, 1.65, 0, 0.085, 0.085, 0.085);
    segment(arm, dir * 0.53, 1.16, 0.01, 0.43, 0.085, dir * 0.06);
    ellipsoid(arm, dir * 0.55, 1.06, 0.015, 0.067, 0.105, 0.045);
    for (let finger = 0; finger < 4; finger++) ellipsoid(arm, dir * 0.55 + (finger - 1.5) * 0.027, 0.92 + Math.abs(finger - 1.5) * 0.012, 0.017, 0.012, 0.075, 0.016);
    segment(leg, dir * 0.155, 0.87, 0, 0.66, 0.15, dir * 0.025);
    ellipsoid(leg, dir * 0.17, 0.84, 5e-3, 0.1, 0.095, 0.095);
    segment(leg, dir * 0.18, 0.19, -0.015, 0.58, 0.105);
    ellipsoid(leg, dir * 0.18, 0.12, 0.07, 0.085, 0.07, 0.17);
  }
  for (let i = 0; i < 12; i++) ellipsoid("Spine", 0, 1.6 + i * 0.06, -0.17, 0.033, 0.024, 0.033);
  if (ai) {
    mesh(new IcosahedronGeometry(0.105, 1), "Cognitive core", 0, 2.73, 0.18);
    ellipsoid("Optical systems", 0, 2.79, 0.19, 0.1, 0.035, 0.028);
    ellipsoid("Operator link", 0.52, 2.55, 0, 0.065, 0.065, 0.065);
  }
  const floor = new GridHelper(2.5, 20, 2317166, 1322816);
  floor.position.y = 0.025;
  scene.add(floor);
  resources.add(floor.geometry);
  for (const m of Array.isArray(floor.material) ? floor.material : [floor.material]) resources.add(m);
  const armor = ellipsoid("Torso", 0, 2.02, 0.02, 0.315, 0.34, 0.21);
  armor.material.opacity = 0.14;
  armor.visible = false;
  function render() {
    if (!disposed && !host.closest("[hidden]")) {
      renderer.render(scene, camera);
      view.camera = camera.position.toArray();
      view.azimuth = controls.getAzimuthalAngle();
      host.dataset.azimuth = String(view.azimuth);
    }
  }
  function update(next) {
    state = { ...state, ...next };
    armor.visible = state.armor;
    for (const [name, objects] of regions) {
      let color = state.offline ? 12678271 : state.installed.includes(name) ? 10060759 : 2711926;
      if (name === selected) color = 2645104;
      for (const o of objects) {
        o.material.color.setHex(color);
        const wire = o.children[0];
        if (wire) {
          wire.material.color.setHex(name === selected ? 12187898 : 7853279);
          wire.material.opacity = name === selected ? 0.55 : 0.22;
        }
      }
    }
    render();
  }
  function select(name) {
    selected = name;
    update({});
  }
  let down = null;
  const pointerDown = (e) => {
    down = { x: e.clientX, y: e.clientY };
  };
  const pointerUp = (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return;
    down = null;
    const rect = canvas.getBoundingClientRect(), ray = new Raycaster();
    ray.setFromCamera(new Vector2((e.clientX - rect.left) / rect.width * 2 - 1, -(e.clientY - rect.top) / rect.height * 2 + 1), camera);
    const hit = ray.intersectObjects(parts.filter((p) => p.visible), false)[0];
    if (hit) onSelect(hit.object.userData.region);
  };
  function turn(direction) {
    const relative = camera.position.clone().sub(target);
    relative.applyAxisAngle(new Vector3(0, 1, 0), direction * Math.PI / 8);
    camera.position.copy(target).add(relative);
    controls.update();
    render();
  }
  function zoom(direction) {
    const relative = camera.position.clone().sub(target);
    relative.setLength(MathUtils.clamp(relative.length() + direction * 0.4, 3.7, 7));
    camera.position.copy(target).add(relative);
    controls.update();
    render();
  }
  function reset() {
    camera.position.set(0, 1.8, 5.4);
    controls.target.copy(target);
    controls.update();
    render();
  }
  const key = (e) => {
    if (["ArrowLeft", "ArrowRight", "+", "-", "=", "Home"].includes(e.key)) {
      e.preventDefault();
      if (e.key.startsWith("Arrow")) turn(e.key === "ArrowLeft" ? -1 : 1);
      else if (e.key === "Home") reset();
      else zoom(e.key === "-" ? 1 : -1);
    }
  };
  const resize = new ResizeObserver(() => {
    const { width, height } = host.getBoundingClientRect();
    if (width < 1 || height < 1) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  });
  resize.observe(host);
  const lost = (e) => {
    e.preventDefault();
    onError("Graphics context lost. Retry 3D to restore the model.");
  };
  canvas.addEventListener("pointerdown", pointerDown);
  canvas.addEventListener("pointerup", pointerUp);
  canvas.addEventListener("keydown", key);
  canvas.addEventListener("webglcontextlost", lost);
  controls.addEventListener("change", render);
  controls.update();
  render();
  return { update, select, turn, zoom, reset, dispose() {
    disposed = true;
    resize.disconnect();
    controls.dispose();
    for (const r of resources) r.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  } };
}
export {
  createBodyScene
};
