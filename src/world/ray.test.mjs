// node src/world/ray.test.mjs : the quick ray finds the same first hit as three.js
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

const vendored = new URL('../../vendor/three/three.webgpu.js', import.meta.url).href; // the browser finds it through the import map
registerHooks({ resolve: (name, context, next) => (name === 'three' ? { url: vendored, shortCircuit: true } : next(name, context)) });
const THREE = await import('three'), { castRay } = await import('./ray.js');

const group = new THREE.Group(), sides = [THREE.FrontSide, THREE.DoubleSide, THREE.BackSide];
sides.forEach((side, i) => {
  const mesh = new THREE.Mesh(new THREE.TorusKnotGeometry(1, 0.35, 90, 12), new THREE.MeshBasicMaterial({ side }));
  mesh.position.set(i * 1.5, i * 0.4, -i);
  mesh.rotation.set(i, 1, 0.3);
  mesh.scale.setScalar(1 + i * 0.3);
  group.add(mesh);
});
const hidden = group.children[0].clone();
hidden.visible = false;
hidden.position.z = 3;
group.add(hidden);
group.updateMatrixWorld(true);
const ray = new THREE.Raycaster(), from = new THREE.Vector3(), to = new THREE.Vector3();
let hits = 0;
for (let i = 0; i < 1500; i++) {
  from.set(Math.sin(i) * 6, Math.cos(i * 1.7) * 6, 7);
  to.set(Math.sin(i * 3.1) * 3 + 1.5, Math.cos(i * 2.3) * 2, -1);
  ray.set(from, to.sub(from).normalize());
  const slow = ray.intersectObject(group, true).find((h) => h.object.visible), [quick] = castRay(ray, [group]);
  assert.equal(quick?.object, slow?.object);
  if (slow) { hits++; assert.ok(quick.point.distanceTo(slow.point) < 1e-5); }
}
assert.ok(hits > 300 && hits < 1500, `${hits} hits`);
console.log(`ray: ok (${hits} hits)`);
