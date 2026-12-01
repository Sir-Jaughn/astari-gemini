import * as THREE from "three";

export interface NebulaRecord {
  name: string;
  x: number;
  y: number;
  color: string;
}

/** Decorative stellar scenery, separate from selectable campaign systems and routes. */
export function createGalaxyEnvironment() {
  const root = new THREE.Group(),
    disk = new THREE.Group(),
    nebulae = new THREE.Group();
  root.name = "Galaxy starfield and nebulae";
  disk.name = "Spiral stellar disc";
  nebulae.name = "Charted nebulae";
  root.add(disk, nebulae);
  let seed = 37281;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const textures: THREE.Texture[] = [];
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d")!,
    gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "#fff");
  gradient.addColorStop(0.15, "#ffffffee");
  gradient.addColorStop(0.4, "#ffffff50");
  gradient.addColorStop(1, "#ffffff00");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const starTexture = new THREE.CanvasTexture(canvas);
  textures.push(starTexture);

  function pointCloud(
    count: number,
    size: number,
    opacity: number,
    galactic: boolean,
  ) {
    const positions = new Float32Array(count * 3),
      colors = new Float32Array(count * 3);
    const blue = new THREE.Color("#7daee9"),
      white = new THREE.Color("#d6eeff"),
      warm = new THREE.Color("#efc6a0");
    for (let i = 0; i < count; i++) {
      const r = galactic ? Math.pow(random(), 0.66) : 7000 + random() * 4000;
      if (galactic) {
        const arm = i % 4,
          angle =
            (arm * Math.PI) / 2 +
            r * 4.2 +
            (random() + random() - 1) * (0.28 + r * 0.26);
        positions[i * 3] = Math.cos(angle) * r;
        positions[i * 3 + 1] =
          (random() + random() + random() - 1.5) * (0.10 + 0.16 * r) + Math.sin(angle * 2) * r * 0.055;
        positions[i * 3 + 2] = Math.sin(angle) * r * 0.76;
      } else {
        const a = random() * Math.PI * 2,
          z = random() * 2 - 1;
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
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size,
      map: starTexture,
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    points.name = galactic ? "Galactic stars" : "Distant stars";
    return points;
  }
  root.add(
    pointCloud(9000, 1.7, 0.8, false),
    pointCloud(500, 3.8, 0.85, false),
  );
  disk.add(
    pointCloud(22000, 1.5, 0.58, true),
    pointCloud(6000, 2.4, 0.6, true),
    pointCloud(300, 4.2, 0.8, true),
  );

  const hash = (x: number, y: number, salt: number) => {
    let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ salt;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  };
  function noise(x: number, y: number, salt: number) {
    const ix = Math.floor(x),
      iy = Math.floor(y),
      fx = x - ix,
      fy = y - iy,
      u = fx * fx * (3 - 2 * fx),
      v = fy * fy * (3 - 2 * fy);
    return THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(hash(ix, iy, salt), hash(ix + 1, iy, salt), u),
      THREE.MathUtils.lerp(
        hash(ix, iy + 1, salt),
        hash(ix + 1, iy + 1, salt),
        u,
      ),
      v,
    );
  }
  function cloudTexture(salt: number) {
    const cloud = document.createElement("canvas");
    cloud.width = cloud.height = 256;
    const context = cloud.getContext("2d")!,
      pixels = context.createImageData(256, 256);
    for (let y = 0; y < 256; y++)
      for (let x = 0; x < 256; x++) {
        const u = (x - 128) / 128,
          v = (y - 128) / 128;
        const warp = noise(x / 45, y / 45, salt) * 1.1,
          radial = Math.max(0, 1 - u * u - v * v);
        let field = 0,
          weight = 0.58;
        for (let octave = 0; octave < 5; octave++) {
          const frequency = Math.pow(2, octave) / 64;
          field +=
            noise(
              x * frequency + warp * 3,
              y * frequency + warp * 2,
              salt + octave * 17,
            ) * weight;
          weight *= 0.48;
        }
        const filament = Math.pow(
          Math.max(0, 1 - Math.abs(field - 0.5) * 3.4),
          2,
        );
        const alpha =
          Math.pow(radial, 1.7) *
          (Math.max(0, field - 0.24) * 0.6 + filament * 0.34);
        const index = (y * 256 + x) * 4;
        const tone = 165 + filament * 90;
        pixels.data[index] = tone;
        pixels.data[index + 1] = tone;
        pixels.data[index + 2] = 255;
        pixels.data[index + 3] = Math.min(255, alpha * 255);
      }
    context.putImageData(pixels, 0, 0);
    const texture = new THREE.CanvasTexture(cloud);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    return texture;
  }
  const cloudTextures = [cloudTexture(8191), cloudTexture(32771)];
  function cloud(
    parent: THREE.Group,
    x: number,
    y: number,
    z: number,
    size: number,
    color: string,
    opacity: number,
    index: number,
  ) {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: cloudTextures[index % 2],
        color,
        opacity,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    sprite.position.set(x, y, z);
    sprite.scale.set(size, size * 0.76, 1);
    parent.add(sprite);
    return sprite;
  }
  // A faint distant band remains visible when entering individual orbital systems.
  cloud(root, -2600, -800, -6000, 5200, "#3f669c", 0.18, 0);
  cloud(root, 2200, 500, -6500, 4300, "#795c9f", 0.14, 1);
  cloud(root, 4300, -1000, 1500, 3500, "#448a91", 0.1, 0);
  const mist = new THREE.Group();
  disk.add(mist);
  for (let arm = 0; arm < 4; arm++)
    for (let i = 0; i < 7; i++) {
      const r = 0.19 + i * 0.115,
        a = (arm * Math.PI) / 2 + r * 4.2;
      cloud(
        mist,
        Math.cos(a) * r,
        Math.sin(a * 2) * 0.10,
        Math.sin(a) * r * 0.76,
        0.34,
        i % 3 === 0 ? "#f05bc4" : i % 3 === 1 ? "#24bfe0" : "#8361f0",
        0.38 + i * 0.025,
        i,
      );
    }
  cloud(mist, 0, -0.09, 0, 0.44, "#f0c59c", 0.7, 0);
  let previous = "";
  function clearNebulae() {
    for (const child of nebulae.children)
      (child as THREE.Sprite).material.dispose();
    nebulae.clear();
  }
  return {
    root,
    configure(
      key: string,
      records: NebulaRecord[],
      midX: number,
      midY: number,
      extent: number,
      local: boolean,
      galactic: boolean,
    ) {
      disk.visible = !local && galactic;
      disk.scale.setScalar(Math.max(850, extent * 1.18));
      if (previous === key) return;
      previous = key;
      clearNebulae();
      if (local) return;
      for (const [index, record] of records.entries()) {
        const size = 350 + (index % 3) * 90;
        cloud(
          nebulae,
          record.x - midX,
          -55,
          record.y - midY,
          size,
          record.color,
          0.75,
          index,
        ).name = record.name;
        cloud(
          nebulae,
          record.x - midX + size * 0.13,
          -90,
          record.y - midY - size * 0.12,
          size * 0.85,
          index % 2 ? "#9277b8" : "#75a8bc",
          0.4,
          index + 1,
        );
      }
    },
    dispose() {
      root.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry && !(object instanceof THREE.Sprite))
          mesh.geometry.dispose();
        if (mesh.material) {
          for (const material of Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material])
            material.dispose();
        }
      });
      for (const texture of textures) texture.dispose();
      root.clear();
    },
  };
}
