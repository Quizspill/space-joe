// node src/models/tools/multimeter.check.mjs
import assert from 'node:assert/strict';
import { checkModel, near, size } from './check-model.mjs';
import { buildMultimeter, buildProbe, buildPlug, buildLead, leadPoints } from './multimeter.js';
import { METER, SELECTOR, LCD, JACKS, PANEL, PROBE, PLUG, LEAD } from './multimeter.parts.js';

const c = checkModel(buildMultimeter(), { unit: ['panel_label', 'lcd_readout', 'lcd_window'] });
near(size({ lo: c.boxes.case_back.lo, hi: c.boxes.case_front.hi }), [70, 126, 25.6], 0.05, 'case size');
near(size(c.boxes.panel_label).slice(0, 2), PANEL.size, 0.05, 'panel');
near(size(c.boxes.lcd_readout).slice(0, 2), LCD.sizeMm, 0.05, 'display');
near([c.boxes.lcd_readout.hi[2]], [LCD.center[2] * 1000], 0.01, 'display surface');
assert.equal(SELECTOR.positions.length, 20); assert.equal(new Set(SELECTOR.positions.map((p) => p.id)).size, 20);
for (const [id, j] of Object.entries(JACKS)) { const b = c.boxes[`jack_${id}`]; near([0, 1].map((k) => (b.lo[k] + b.hi[k]) / 2), j.point.slice(0, 2).map((v) => v * 1000), 0.01, id); }
for (const s of METER.screws) near([c.boxes[s.part].lo[2]], [s.point[2] * 1000], 0.01, s.part);
{ // the pointer must point at the chosen range
  const part = buildMultimeter('dcv_20').parts.find((p) => p.name === 'selector_mark'), want = Math.PI / 2 - 17 * Math.PI / 10;
  assert(Math.abs(Math.cos(part.rotation[2] + Math.PI / 2) - Math.cos(want)) < 1e-9 && Math.abs(Math.sin(part.rotation[2] + Math.PI / 2) - Math.sin(want)) < 1e-9);
}
let sum = c.triangles;
for (const color of ['red', 'black']) {
  const p = checkModel(buildProbe(color)); near([p.total.lo[1], p.total.hi[1]], [0, PROBE.length], 0.05, 'probe');
  const q = checkModel(buildPlug(color)); near([q.total.hi[2], q.total.lo[2]], [PLUG.outMm, -11], 0.05, 'plug');
  sum += p.triangles + q.triangles;
}
const ends = { from: [0.022, 0.053, 0.04], fromDir: [0, 1, 0], to: [0.2, 0.1, -0.05], toDir: [0.3, 0.9, 0.316] }, t = performance.now();
let line = leadPoints(ends, { floor: 0 });
const first = performance.now() - t, length = (l) => l.slice(1).reduce((s, p, i) => s + Math.hypot(...p.map((v, k) => v - l[i][k])), 0) * 1000;
const good = (l, e, what) => {
  assert(Math.abs(length(l) - LEAD.lengthMm) < LEAD.lengthMm * 0.03, `${what}: lead length ${length(l)}`);
  assert(l.every((p) => p[1] > 0.001), `${what}: lead goes through the table`); for (let i = 1; i + 1 < l.length; i++) { const a = l[i].map((v, k) => v - l[i - 1][k]), b = l[i + 1].map((v, k) => v - l[i][k]); assert((a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / Math.hypot(...a) / Math.hypot(...b) > 0.55, `${what}: kink at ${i}`); }
  near(l[0], e.from, 1e-9, what); near(l.at(-1), e.to, 1e-9, what);
};
good(line, ends, 'first pose');
const t1 = performance.now();
for (let i = 0; i < 60; i++) { ends.to = [0.2 - i * 0.002, 0.1 - i * 0.001, -0.05 + i * 0.001]; line = leadPoints(ends, { floor: 0, previous: line }); }
good(line, ends, 'after moving');
sum += 2 * checkModel(buildLead('red', line)).triangles;
console.log(`first pose ${first.toFixed(0)} ms, then ${((performance.now() - t1) / 60).toFixed(2)} ms a frame\nwhole meter with leads: ${sum} triangles\nOK`);
