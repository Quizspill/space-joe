// Self-check of the component library: node src/models/components/components.check.mjs
// Every component, in every state, must be a closed solid of the size its datasheet drawing gives (within 0.2 mm).
import assert from 'node:assert/strict';
import { Kit } from './kit.js';
import { problems, boxOf } from './check-parts.mjs';
import { KINDS, itemPads } from './footprints.js';
import * as P from './passives.js';
import * as C from './chips.js';
import * as N from './connectors.js';
import * as S from './switches.js';
import * as W from './wire.js';
import * as B from './battery.js';

const pose = { position: [0, 0, 0], rotation: [0, 0, 0] }, bad = [];
let done = 0;
const make = (draw, t = 1.6) => { const k = new Kit(t); draw(k); return k.parts('u', pose); };
function test(name, draw, size, pick) { // size: [x, y, z] mm of the parts whose name matches pick (null = do not care)
  let parts; done++;
  try { parts = make(draw); } catch (e) { bad.push(`${name}: ${e.message}`); return; }
  bad.push(...problems(parts).map((s) => `${name}: ${s}`));
  if (size) { const b = boxOf(pick ? parts.filter((p) => pick.test(`${p.name} ${p.material}`)) : parts).size; size.forEach((v, i) => { if (v !== null && Math.abs(b[i] - v) > 0.2) bad.push(`${name}: size ${b.map((q) => q.toFixed(2))} instead of ${size}`); }); }
}
const body = /ic_epoxy/;
for (const [s, c] of Object.entries(P.CHIP)) {
  const f = 2 * 0.28; // solder ramps at both ends
  test(`resistor ${s}`, (k) => P.resistor(k, s), [c.L + f, c.W, c.hR]);
  test(`capacitor ${s}`, (k) => P.capacitor(k, s), [c.L + f, c.W, c.hC]);
  test(`ferrite ${s}`, (k) => P.ferrite(k, s), [c.L + f, c.W, c.hC]);
}
test('can capacitor', (k) => P.canCap(k), [null, 6.6, 5.4]);
test('radial capacitor', (k) => P.radialCap(k), [6.3, 6.3, 13.5]);
test('radial capacitor lying', (k) => P.radialCap(k, { lying: true }), [6.3, null, null]);
test('inductor', (k) => P.inductor(k), [null, 4, 2]);
test('drum coil', (k) => P.drumCoil(k), [null, 6, 4]);
test('toroid', (k) => P.toroid(k));
test('crystal 3225', (k) => P.crystal3225(k), [null, 2.5, 0.75]);
test('crystal can', (k) => P.crystalCan(k), [null, 4.7, 3.5]);
test('watch crystal', (k) => P.crystalCylinder(k));
test('diode SMA', (k) => P.diode(k), [4.3, 2.6, 2.1], body);
test('diode SOD-123', (k) => P.sod123(k), [2.7, 1.6, 1.0], body);
test('LED 0603', (k) => P.led(k), [null, 0.8, null]);
test('LED 3 mm', (k) => P.led3(k)); test('LED 3 mm up', (k) => P.led3(k, { up: true }));
for (const [s, c] of Object.entries(C.GULL)) for (const burnt of [false, true]) {
  test(`${s}${burnt ? ' burnt' : ''}`, (k) => C.gullChip(k, s, { burnt }), [c.L, c.W, null], body);
  test(`${s} pins`, (k) => C.gullChip(k, s), [null, c.span + 0.5, null], /pins/);
}
for (const [s, c] of Object.entries(C.QFN)) for (const burnt of [false, true]) test(s, (k) => C.qfn(k, s, { burnt }), [c.a, c.a, 0.77], body);
test('shield', (k) => C.shieldCan(k), [13, 12, 1.8]);
for (const [fam, f] of Object.entries(N.FAMILY)) for (const n of [2, 4, 6]) {
  for (const o of [{}, { smd: true }, { corroded: true }]) test(`${fam} ${n} header`, (k) => N.header(k, { fam, n, ...o }), [(n - 1) * f.pitch + 2 * f.edge, f.d, f.h], /housing/);
  test(`${fam} ${n} plug`, (k) => N.plug(k, { fam, n, corroded: n === 4 }));
}
for (const open of [false, true]) test('ribbon socket', (k) => N.fpcSocket(k, { open }));
test('ribbon', (k) => N.ribbon(k, [[0, 0, 0], [0, 6, 0], [0, 12, 3], [0, 20, 3]]));
for (const o of [{}, { broken: true }, { bent: true }, { dirt: true }, { corroded: true }]) {
  test(`micro-USB ${Object.keys(o)}`, (k) => N.microUsb(k, o), o.broken ? null : [8.0, 5.05, null], /shell/);
  test(`USB-C ${Object.keys(o)}`, (k) => N.usbC(k, o), o.broken ? null : [9.1, 7.25, null], /shell/);
}
for (const corroded of [false, true]) test('audio jack', (k) => N.jack35(k, { corroded }), [6, 13.5, 5], /plastic/);
test('card slot', (k) => N.cardSlot(k), [null, null, 1.67], /cover/);
for (const bent of [false, true]) test('spring contact', (k) => N.springContact(k, { bent }));
test('microphone', (k) => N.micCapsule(k), [6, 6, null]);
for (const worn of [false, true]) { test('switch top', (k) => S.tactTop(k, { worn }), worn ? null : [null, null, 4.3]); test('switch side', (k) => S.tactSide(k, { worn })); }
test('switch low', (k) => S.tactLow(k), [null, null, 2.5]); test('switch low 1.6', (k) => S.tactLow(k, { H: 1.6 }), [null, null, 1.6]); test('switch low worn', (k) => S.tactLow(k, { worn: true }));
for (const o of [{}, { broken: true }, { bent: true }, { dirt: true }, { corroded: true }]) test('micro-USB upright', (k) => N.microUsbUp(k, o));
test('microphone', (k) => KINDS.mems.draw(k));
for (const on of [false, true]) test('slide switch', (k) => S.slideSwitch(k, { on }));
for (const o of [{}, { swell: 3 }, { dent: 0.6 }, { puncture: true }]) test(`pouch ${Object.keys(o)}`, (k) => B.pouch(k, { L: 50, W: 34, T: 5, ...o }), [50, 34, o.swell || o.puncture ? null : 5]);
for (const o of [{}, { vent: true }, { rust: true }]) test('18650', (k) => B.cell18650(k, o), [18.4, 18.4, null]);
test('protection board', (k) => B.pcm(k), [30, 3.6, null]); test('protection board burnt', (k) => B.pcm(k, { burnt: true }));
test('nickel strip', (k) => B.nickelStrip(k, [0, 0], [18, 0], 0)); test('foam', (k) => B.foamPad(k, 34, 26, 4), [34.2, 26.2, 4]); test('shrink lip', (k) => B.shrinkLip(k, 'cell_wrap_blue', 34, 5, 20, 1));
const path = [[0, 0, 0], [5, 2, 3], [14, 0, 6], [20, 4, 2]];
test('wire', (k) => W.wire(k, path, { bare: [2, 2] })); test('wire torn', (k) => W.wire(k, path, { torn: 0.5 })); test('sleeve', (k) => W.sleeve(k, path, 2));
for (const [id, kind] of Object.entries(KINDS)) { // footprints: every kind draws, and its pads lie inside its room
  if (!kind.bare) test(`kind ${id}`, (k) => kind.draw(k, {}));
  const [w, h, cx = 0, cy = 0] = kind.court;
  for (const p of itemPads({ kind: id, x: 0, y: 0, rot: 0, side: 1 })) if (!kind.open && (Math.abs(p.x - cx) - 0.01 > w / 2 || Math.abs(p.y - cy) - 0.01 > h / 2)) bad.push(`kind ${id}: a pad lies outside its room`);
}
assert.equal(bad.length, 0, `${bad.length} problems:\n${bad.join('\n')}`);
console.log(`component library: ${done} component states checked, all closed, right way out and the right size`);
