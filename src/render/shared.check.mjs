// Self-check for the layout maths. Run: node src/render/shared.check.mjs
import assert from 'node:assert/strict';
import { eulerToQuat, rotate, restOnGround, layOut, cameraAt, glassOrder } from './shared.js';

const near = (a, b, why) => a.forEach((v, i) => assert(Math.abs(v - b[i]) < 1e-6, `${why}: ${a} is not ${b}`));

near(rotate(eulerToQuat([Math.PI / 2, Math.PI / 2, 0]), [0, 1, 0]), [1, 0, 0], 'X turns first, then Y');

// A slab with a bump under one end must lean: it touches the ground at the bump and at the far edge, nowhere below.
const slab = [];
for (const x of [-1, 1]) for (const z of [-2, 2]) for (const y of [-0.1, 0.1]) slab.push([x, y, z]);
slab.push([-0.8, -0.3, -1.5], [0.8, -0.3, -1.5]);
const { quat, height } = restOnGround(slab, [0, 0, 0, 1]);
const heights = slab.map((p) => rotate(quat, p)[1] + height);
assert(Math.min(...heights) > -1e-9, 'nothing sinks into the ground');
assert.equal(heights.filter((h) => h < 1e-6).length, 4, 'stands on both bumps and both far corners');

const positions = new Float32Array(slab.flat().map((v) => v * 0.03));
const model = { parts: [{ positions, position: [0, 0, 0], rotation: [0, 0, 0] }] };
for (const copies of [1, 2, 7, 45]) {
  const l = layOut(model, copies);
  assert.equal(l.places.length, copies);
  assert.equal(new Set(l.places.map((p) => p.position.join())).size, copies, 'no two copies in one spot');
  for (let t = 0; t < 20; t += 0.5) assert(cameraAt(t, l)[1] > 0.02, 'camera stays above the mat');
}
const at = (z, material) => ({ material, positions: new Float32Array([0, 0, z]), position: [0, 0, 0], rotation: [0, 0, 0] });
const cover = at(-3, 'glass'), lens = at(-2, 'glass'), ring = at(-4, 'steel');
const order = glassOrder([cover, ring, lens], { glass: { transparent: true }, steel: {} });
assert(order.get(lens) < order.get(cover) && !order.has(ring), 'inner glass first, solid parts left alone');

console.log('OK');
