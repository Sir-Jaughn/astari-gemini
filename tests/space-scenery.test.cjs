const assert = require('node:assert/strict');
const vm = require('node:vm');
const THREE = require('three');
const compiled = require('esbuild').buildSync({ entryPoints: ['source/atlas/space-scenery.ts'], bundle: true, write: false, format: 'cjs', platform: 'node', external: ['three'] });
const moduleObject = { exports: {} };
vm.runInNewContext(compiled.outputFiles[0].text, { module: moduleObject, exports: moduleObject.exports, require });
const { stellarHeight, asteroidBelt, voidScenery } = moduleObject.exports;
assert.equal(stellarHeight('Tynar'), stellarHeight('Tynar'));
const heights = ['Tynar','Tarn','Velis','Oth','Atos'].map(stellarHeight);
assert.ok(Math.min(...heights) < 0 && Math.max(...heights) > 0, 'systems occupy both sides of the galactic plane');
assert.ok(new Set(heights).size === heights.length);
const belt = asteroidBelt(327);
assert.equal(belt.count, 650);
const transform = new THREE.Matrix4(), position = new THREE.Vector3();
for (let i=0; i<belt.count; i++) {
  belt.getMatrixAt(i, transform); position.setFromMatrixPosition(transform);
  const radius = Math.hypot(position.x,position.z);
  assert.ok(radius >= 308 && radius <= 346, 'belt stays between planetary orbits');
}
const root = new THREE.Group(), animate = voidScenery(root);
assert.equal(root.children.length,13, 'black hole, eleven fractured worlds and debris');
const disk = root.getObjectByName('Central black hole').children.find(object=>object.material?.isShaderMaterial);
const remnant = root.getObjectByName('Tidal remnant 1');
const before = remnant.position.clone();
animate(12);
assert.ok(root.getObjectByName('Central black hole').position.length()>10,'singularity drifts through the tidal field');
assert.notEqual(root.getObjectByName('Precessing photon ring 1').rotation.y,0);
assert.equal(disk.material.uniforms.time.value,12);
assert.ok(remnant.position.distanceTo(before)>1,'broken worlds drift under the tidal pull');
for(const name of ['Inward spacetime ripples','Tidal light trails','Matter falling into the horizon']) {
  const effect=root.getObjectByName(name);
  assert.ok(effect, name+' is present');
  assert.equal(effect.material.uniforms.time.value,12,'all inward effects share the animation clock');
}
for(const world of root.children.filter(object=>object.isMesh && !object.isInstancedMesh))
  assert.equal(world.children.length,3, 'each broken world has two detached crust sections and an exposed core');
console.log('PASS — stable vertical depth, bounded asteroid belt, fractured worlds and animated black hole.');
