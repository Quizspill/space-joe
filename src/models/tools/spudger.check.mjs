// node src/models/tools/spudger.check.mjs
import assert from 'node:assert/strict';
import { checkModel, near, size } from './check-model.mjs';
import { buildSpudger, bendSpudger } from './spudger.js';
import { SPUDGER } from './spudger.parts.js';

for (const wear of SPUDGER.wearStates) {
  const model = buildSpudger(wear), c = checkModel(model);
  near(size(c.total), [SPUDGER.width, SPUDGER.length, SPUDGER.thickness], 0.3, wear);
  const rest = model.parts[0], bent = { ...rest, positions: rest.positions.slice(), normals: rest.normals.slice() };
  for (const mm of [SPUDGER.flex.maxMm, -SPUDGER.flex.maxMm]) {
    bendSpudger(rest, mm, bent);
    const b = checkModel({ name: 'bent', parts: [bent] }, { quiet: true });
    let edge = 0, low = Infinity; // the point nearest the blade's edge must have moved by the asked amount
    for (let i = 0; i < rest.positions.length; i += 3) if (rest.positions[i + 1] < low) { low = rest.positions[i + 1]; edge = bent.positions[i + 2] * 1000; }
    near([edge], [mm], 0.6, 'bent tip'); assert(size(b.total)[1] < SPUDGER.length);
  }
}
console.log('OK');
