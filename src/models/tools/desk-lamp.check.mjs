// node src/models/tools/desk-lamp.check.mjs
import assert from 'node:assert/strict';
import { checkModel, near, size } from './check-model.mjs';
import { buildLamp, poseLamp, lampJointOf, buildAdapter, buildLampCable } from './desk-lamp.js';
import { LAMP } from './desk-lamp.parts.js';

const lamp = buildLamp(), c = checkModel(lamp, { unit: ['led_diffuser'] });
near([size(c.boxes.lamp_base)[0]], [LAMP.size.baseDiameter], 0.05, 'base'); near([c.total.lo[1]], [0], 0.01, 'stands on the table');
near([size(c.boxes.lamp_shade)[0]], [LAMP.size.headDiameter], 1.3, 'head');
const jointOf = lampJointOf();
for (const p of lamp.parts) assert(jointOf[p.name], p.name);
for (const j of LAMP.joints) assert(lamp.parts.some((p) => p.name === j.part) && j.rest >= j.min && j.rest <= j.max, j.name);
// arms keep their length in every pose, and the light sits where the diffuser is
const far = (a, b) => Math.hypot(...a.map((v, k) => v - b[k])) * 1000;
for (const angles of [{}, { swivel: 1.2, shoulder: 0.4, elbow: 1.1, tilt: -1 }, { swivel: -2.5, shoulder: -0.7, elbow: 2.1, tilt: -2 }]) {
  const p = poseLamp(angles);
  near([far(p.elbow.position, p.shoulder.position), far(p.tilt.position, p.elbow.position)], [280, 280], 0.001, 'arm length');
  near([far(p.emitter.point, p.tilt.position)], [53.5], 0.001, 'emitter');
  const b = checkModel(buildLamp(angles), { quiet: true }).boxes.led_diffuser;
  for (let k = 0; k < 3; k++) assert(p.emitter.point[k] * 1000 > b.lo[k] - 1 && p.emitter.point[k] * 1000 < b.hi[k] + 1, 'emitter is off the diffuser');
}
assert.throws(() => poseLamp({ shoulder: 3 }));
const a = checkModel(buildAdapter()), w = checkModel(buildLampCable({ from: [0, 0.007, -0.086], fromDir: [0, 0, -1], to: [0.5, -0.4, -0.3], toDir: [0, -1, 0] }));
console.log(`lamp with cable and adapter: ${c.triangles + a.triangles + w.triangles} triangles\nOK`);
