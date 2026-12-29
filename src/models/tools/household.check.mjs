// node src/models/tools/household.check.mjs
import assert from 'node:assert/strict';
import { checkModel, near, size } from './check-model.mjs';
import { buildTray, buildToothpick, buildSwab, buildAlcohol, buildGlue, buildPartsTray, buildTowel } from './household.js';
import { TRAY, screwSpot, TOOTHPICK, SWAB, ALCOHOL, GLUE, PARTS_TRAY, TOWEL } from './household.parts.js';

const t = checkModel(buildTray(), { unit: [1, 2, 3, 4].map((r) => `tray_tape_${r}`) });
near(size(t.total), [256, 13.16, 126], 0.3, 'tray'); near([t.total.lo[1]], [0], 0.01, 'tray stands on the table');
assert(TRAY.wells.length >= 35);
for (const w of TRAY.wells) for (let n = 0; n < 4; n++) screwSpot(w.index, n).position.forEach((v, k) => assert(Math.abs(v - w.floor[k]) * 2000 < [TRAY.floorMm[0], 1, TRAY.floorMm[1]][k], 'screw off the floor of its well'));
for (const s of TOOTHPICK.states) { const c = checkModel(buildToothpick(s)); near([c.total.lo[1], size(c.total)[1]], [0, 65], 0.3, 'toothpick'); }
for (const s of SWAB.states) { const c = checkModel(buildSwab(s, 'new')); near([c.total.lo[1], size(c.total)[1]], [0, 74], 0.1, 'swab'); }
for (const level of [1, 0.6, 0.3, 0.05, 0]) {
  const c = checkModel(buildAlcohol(level), { unit: ['alcohol_label'], quiet: level < 1 });
  near([size(c.total)[1], size(c.total)[0]], [184, 72.8], 0.5, 'bottle');
  if (level) near([c.boxes.alcohol_liquid.hi[1]], [1000 * (ALCOHOL.liquid.emptyY + level * (ALCOHOL.liquid.fullY - ALCOHOL.liquid.emptyY))], 0.1, 'liquid level');
  else assert(!c.boxes.alcohol_liquid);
}
let last = Infinity;
for (const s of Object.keys(GLUE.states)) {
  const c = checkModel(buildGlue(s), { unit: ['glue_tube'] }), h = c.boxes.glue_tube.hi[1];
  near([c.boxes.glue_nozzle.lo[1]], [0], 0.05, 'nozzle tip'); assert(h < last, 'the tube gets shorter as it is used'); last = h;
}
near([buildGlue().parts[0].positions.reduce((q, v, i) => (i % 3 === 1 ? Math.max(q, v) : q), 0) * 1000], [GLUE.length.full], 0.5, 'glue length');
near(size(checkModel(buildPartsTray()).total), PARTS_TRAY.size, 0.2, 'parts tray');
const towel = checkModel(buildTowel()), cloth = buildTowel().parts[0].positions, [fw, fd] = TOWEL.flatMm.map((v) => v / 2000);
near([size(towel.total)[0], size(towel.total)[2]], TOWEL.size, 6, 'towel'); assert(towel.total.lo[1] > -0.01, 'towel sinks into the table');
let flat = 0;
for (let i = 0; i < cloth.length; i += 3) if (Math.abs(cloth[i]) < fw && Math.abs(cloth[i + 2]) < fd) { assert(cloth[i + 1] <= TOWEL.surfaceY + 5e-5, 'bump in the flat middle'); if (Math.abs(cloth[i + 1] - TOWEL.surfaceY) < 5e-5) flat++; }
assert(flat > 500);
console.log('OK');
