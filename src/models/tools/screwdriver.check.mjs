// node src/models/tools/screwdriver.check.mjs
import assert from 'node:assert/strict';
import { checkModel, near, size } from './check-model.mjs';
import { buildDriver, buildBit, buildCase } from './screwdriver.js';
import { DRIVER, BITS, BIT, CASE, WEAR_STATES } from './screwdriver.parts.js';

const d = checkModel(buildDriver());
near(size(d.total), [14.2, 106, 14.2], 0.1, 'driver size'); near([d.total.lo[1]], [0], 0.01, 'nose at the origin');
let sum = d.triangles;
for (const b of BITS) for (const wear of WEAR_STATES) {
  const c = checkModel(buildBit(b.id, wear), { quiet: wear !== 'new' });
  near([c.total.lo[1]], [b.tipPoint[wear][1] * 1000], 0.03, `${b.id} ${wear} tip point`);
  near([c.total.hi[1]], [BIT.seated], 0.01, `${b.id} seat`);
  near([Math.max(...[0, 2].map((k) => size(c.boxes[`bit_${b.id}`])[k]))], [Math.max(4.62, b.shaft)], 0.15, `${b.id} width`);
  if (wear === 'new') sum += c.triangles;
}
for (const id of ['ph000', 'ph00', 'ph0', 'ph1', 'ph2', 't6']) assert(BITS.some((b) => b.id === id), `the speakers need ${id}`);
const c = checkModel(buildCase(), { unit: ['case_label_front', 'case_label_back', 'case_logo'] });
near(size(c.total), [140, 25.56, 107.8], 1, 'case size');
assert.equal(new Set(CASE.slots.map((s) => s.position.join())).size, BITS.length);
assert(DRIVER.bitSocket.hexFlats > BIT.hexFlats);
console.log(`whole set: ${sum + c.triangles} triangles\nOK`);
