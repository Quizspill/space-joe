// Every component that can sit on a board: its solder pads, the room it needs, and how to draw it.
// pads: { x, y, w, h, hole? } in pin order (pin 1 first). court: [w, h, centre x, centre y].
import { CHIP, resistor, capacitor, ferrite, canCap, radialCap, inductor, drumCoil, toroid, crystal3225, crystalCan, crystalCylinder, diode, sod123, led, led3 } from './passives.js';
import { GULL, QFN, gullChip, qfn, legPositions, qfnPositions, shieldCan } from './chips.js';
import { FAMILY, pinX, header, fpcSocket, microUsb, microUsbUp, usbC, jack35, cardSlot, springContact } from './connectors.js';
import { tactTop, tactLow, tactSide, slideSwitch } from './switches.js';

const pad = (x, y, w, h, hole) => ({ x, y, w, h, ...(hole && { hole }) });
const two = (x, w, h) => [pad(-x, 0, w, h), pad(x, 0, w, h)];
const sides = (x, y, w, h) => [pad(-x, y, w, h), pad(x, y, w, h)];
const K = {};

for (const s of Object.keys(CHIP)) {
  const c = CHIP[s], p = two(c.L / 2 + 0.02, c.t + 0.38, c.W), court = [c.L + 1.3, c.W + 0.65];
  K[`r${s}`] = { pads: p, court, prefix: 'R', draw: (k, o) => resistor(k, s, o) };
  K[`c${s}`] = { pads: p, court, prefix: 'C', draw: (k, o) => capacitor(k, s, o) };
  K[`fb${s}`] = { pads: p, court, prefix: 'FB', draw: (k) => ferrite(k, s) };
}
for (const s of ['0603', '0805']) K[`led${s}`] = { pads: two(CHIP[s].L / 2 + 0.05, 0.75, CHIP[s].W), court: [CHIP[s].L + 1.2, CHIP[s].W + 0.4], prefix: 'LED', own: true, draw: (k) => led(k, s) };
for (const [n, d, h] of [['can63', 6.3, 5.4], ['can50', 5, 5.4], ['can40', 4, 5.4]]) K[n] = { pads: two(d / 2 + 0.1, d * 0.5, 1), court: [d + 2.4, d + 0.6], prefix: 'EC', own: true, draw: (k, o) => canCap(k, { d, h, ...o }) };
for (const [n, d, h, lead] of [['rad5', 5, 7, 2], ['rad63', 6.3, 9, 2.5], ['rad8', 8, 12, 3.5]]) {
  K[n] = { pads: two(lead / 2, 1.6, 1.6).map((p) => ({ ...p, hole: 0.7 })), court: [d + 0.4, d + 0.4], prefix: 'EC', own: true, draw: (k, o) => radialCap(k, { d, h, lead, ...o }) };
  K[`${n}l`] = { ...K[n], court: [d + 0.4, h + 3, 0, h / 2 + 0.8], draw: (k, o) => radialCap(k, { d, h, lead, lying: true, ...o }) };
}
for (const [n, a, h] of [['ind3', 3, 1.5], ['ind4', 4, 2], ['ind6', 6, 3]]) K[n] = { pads: two(a * 0.44, a * 0.34, a * 0.6), court: [a + 1.2, a + 0.4], prefix: 'L', own: true, draw: (k, o) => inductor(k, { a, h, ...o }) };
K.drum6 = { pads: two(3.1, 1.9, 2), court: [8, 6.4], prefix: 'L', own: true, draw: (k) => drumCoil(k) };
K.toroid = { pads: two(1.5, 1.9, 1.9).map((p) => ({ ...p, hole: 0.9 })), court: [10, 5.6], prefix: 'L', own: true, draw: (k) => toroid(k) };
K.xtal = { pads: [pad(-1.3, -0.93, 1.1, 0.95), pad(1.3, -0.93, 1.1, 0.95), pad(1.3, 0.93, 1.1, 0.95), pad(-1.3, 0.93, 1.1, 0.95)], court: [4.2, 3.2], prefix: 'Y', own: true, draw: crystal3225 };
K.xtalcan = { pads: two(5.9, 2.4, 1.1), court: [15, 5.1], prefix: 'Y', own: true, draw: crystalCan };
K.watch = { pads: [pad(-0.6, -2.3, 0.8, 1.7), pad(0.6, -2.3, 0.8, 1.7)], court: [2.6, 10.2, 0, 1.7], prefix: 'Y', own: true, draw: crystalCylinder };
K.sma = { pads: two(2.1, 1.7, 1.7), court: [6.4, 3], prefix: 'D', own: true, draw: (k) => diode(k) };
K.sod123 = { pads: two(1.45, 0.95, 0.8), court: [4.2, 2], prefix: 'D', draw: sod123 };

const alongX = (a) => a % 180 !== 0;
for (const n of Object.keys(GULL)) {
  const c = GULL[n];
  K[n] = { pads: legPositions(n).map(({ x, y, a }) => pad(x, y, ...(alongX(a) ? [c.lw + 0.08, 1.1] : [1.1, c.lw + 0.08]))), court: [Math.max(c.L, c.quad ? c.span : 0) + 0.6, c.span + 0.9], prefix: n.startsWith('sot') ? 'Q' : 'U', own: true, chip: true, draw: (k, o) => gullChip(k, n, o) };
}
for (const n of Object.keys(QFN)) {
  const c = QFN[n], ep = c.a - 1.9;
  K[n] = { pads: [...qfnPositions(n).map(({ x, y, a }) => pad(x, y, ...(alongX(a) ? [0.28, 0.8] : [0.8, 0.28]))), pad(0, 0, ep, ep)], court: [c.a + 1.2, c.a + 1.2], prefix: 'U', own: true, chip: true, draw: (k, o) => qfn(k, n, o) };
}
K.shield = { pads: [-1, 0, 1].flatMap((s) => [pad(s * 4.1, 5.7, 1.7, 0.9), pad(s * 4.1, -5.7, 1.7, 0.9), pad(6.2, s * 3.75, 0.9, 1.7), pad(-6.2, s * 3.75, 0.9, 1.7)]), court: [13.6, 12.6], prefix: 'SH', own: true, draw: (k) => shieldCan(k) };

// headers: name = family + pins, 's' at the end = surface mount
for (const fam of Object.keys(FAMILY)) for (let n = 2; n <= 6; n++) {
  const f = FAMILY[fam], W = (n - 1) * f.pitch + 2 * f.edge, all = [...Array(n).keys()];
  K[`${fam.toLowerCase()}${n}`] = { pads: all.map((i) => pad(pinX(fam, n, i), 0.1, Math.min(1.5, f.pitch - 0.45), 1.7, f.pin + 0.25)), court: [W + 0.4, f.d + 0.4], prefix: 'CN', own: true, plug: { fam, n }, draw: (k, o) => header(k, { fam, n, ...o }) };
  K[`${fam.toLowerCase()}${n}s`] = { pads: [...all.map((i) => pad(pinX(fam, n, i), f.d / 2 + 1.3, Math.min(0.9, f.pitch - 0.4), 1.6)), ...sides(W / 2 + 0.35, 0, 1.1, 2)], court: [W + 1.9, f.d + 2.4, 0, 0.9], prefix: 'CN', own: true, plug: { fam, n }, draw: (k, o) => header(k, { fam, n, smd: true, ...o }) };
}
for (const n of [4, 6, 10]) K[`fpc${n}`] = { pads: [...Array(n).keys()].map((i) => pad((i - (n - 1) / 2), 3.1, 0.5, 1.4)).concat(sides((n - 1) / 2 + 2.8, 0.6, 1.2, 1.8)), court: [n + 5.2, 7.4, 0, 0.7], prefix: 'CN', own: true, ribbon: { n, pitch: 1 }, draw: (k, o) => fpcSocket(k, { n, ...o }) };
K.microusb = { pads: [...[-2, -1, 0, 1, 2].map((i) => pad(i * 0.65, 3.3, 0.4, 1.3)), ...[1.3, -0.9].flatMap((y) => sides(3.95, y, 1.7, 1.7).map((p) => ({ ...p, hole: 0.6 })))], court: [9.8, 6.6, 0, 1.1], prefix: 'USB', own: true, draw: microUsb };
K.microusbv = { pads: [...[-2, -1, 0, 1, 2].map((i) => pad(i * 0.65, -2, 0.4, 1.3)), ...sides(3.95, 0, 1.7, 2).map((p) => ({ ...p, hole: 0.6 }))], court: [9.8, 4.6, 0, -0.5], prefix: 'USB', own: true, draw: microUsbUp };
// MEMS microphone: a tin can with a sound hole
K.mems = { pads: [pad(-1.1, 0.75, 0.8, 0.7), pad(1.1, 0.75, 0.8, 0.7), pad(-1.1, -0.75, 0.8, 0.7), pad(1.1, -0.75, 0.8, 0.7)], court: [4, 3.2], prefix: 'MIC', own: true, draw: (k) => k.box('pcb_fr4', 3.4, 2.6, 0.03, 0.3, { e: 0.03 }).box('nickel_can', 3.1, 2.3, 0.28, 1.1, { e: 0.15, r: 0.4 }).in([0.7, 0, 1.09], {}, () => k.turn('burn_soot', [[0, 0.02], [0.4, 0.02], [0.42, 0.03], [0, 0.03]].slice(0, 3).concat([[0, 0.035]]), 20)) };
K.usbc = { pads: [...Array(12).keys()].map((i) => pad((i - 5.5) * 0.5, 4.2, 0.3, 1.2)).concat([1.9, -2.1].flatMap((y) => sides(4.55, y, 1.5, 1.9).map((p) => ({ ...p, hole: 0.6 })))), court: [11, 8.6, 0, 1], prefix: 'USB', own: true, draw: usbC };
K.jack = { pads: [pad(-3.8, -3.2, 1.7, 1.5), pad(-3.8, 1.2, 1.7, 1.5), pad(3.8, -1, 1.7, 1.5), pad(3.8, 3.6, 1.7, 1.5)], court: [9.4, 12, 0, 0], prefix: 'J', own: true, draw: jack35 };
K.card = { pads: [...Array(8).keys()].map((i) => pad((i - 3.5) * 1.1 - 0.6, 7.6, 0.7, 1.5)).concat([5.6, -4.8].flatMap((y) => sides(7.6, y, 1.3, 1.7))), court: [17, 16.6, 0, 0.6], prefix: 'TF', own: true, draw: cardSlot };
K.spring = { pads: [pad(0, 0, 3.4, 3.6)], court: [4, 4], prefix: 'J', own: true, draw: springContact };
const legs4 = (a) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => pad(x * a * 0.375, y * (a / 2 + a * 0.13), a * 0.16, a * 0.24));
for (const [n, a, H] of [['tact6', 6, 4.3], ['tact45', 4.5, 3.5]]) K[n] = { pads: legs4(a), court: [a + 0.4, a + 3], prefix: 'SW', own: true, draw: (k, o) => tactTop(k, { a, H, ...o }) };
K.tactlow = { pads: two(2.55, 1.2, 1.3), court: [6.6, 3.6], prefix: 'SW', own: true, draw: (k, o) => tactLow(k, o) };
K.tactside = { pads: [pad(-1.7, 2.35, 0.9, 1.3), pad(1.7, 2.35, 0.9, 1.3), ...sides(3.45, 0.3, 1.3, 1.6)], court: [8.6, 5.6, 0, 0.6], prefix: 'SW', own: true, draw: (k, o) => tactSide(k, o) };
K.slide = { pads: [...[-2, 0, 2].map((x) => pad(x, 2.2, 0.9, 1.4)), ...sides(4.6, 0, 1.4, 2)], court: [11, 5.6, 0, 0.6], prefix: 'SW', own: true, draw: slideSwitch };
K.led3 = { pads: two(1.27, 1.7, 1.7).map((p) => ({ ...p, y: 3, hole: 0.7 })), court: [4.6, 5.6, 0, 1.4], prefix: 'LED', own: true, draw: (k) => led3(k) };
K.led3up = { pads: two(1.27, 1.7, 1.7).map((p) => ({ ...p, hole: 0.7 })), court: [4.6, 4], prefix: 'LED', own: true, draw: (k) => led3(k, { up: true }) };
// Bluetooth module on a board: half holes along both long edges. cast = on the module, land = on the board under it.
export const CAST = { n: 14, pitch: 1.6, y: 5.7, edge: 6.5, r: 0.35 };
const castX = (i) => (i % CAST.n - (CAST.n - 1) / 2) * CAST.pitch, rows = (h, y) => Array.from({ length: 2 * CAST.n }, (_, i) => pad(castX(i), i < CAST.n ? -y : y, 0.9, h));
K.cast = { pads: rows(1.3, CAST.y).map((p) => ({ ...p, hole: 0.7 })), court: [0, 0], open: true, prefix: 'J', own: true, draw: (k) => { for (let i = 0; i < 2 * CAST.n; i++) k.in([castX(i), i < CAST.n ? -CAST.edge : CAST.edge, -k.t - 0.02], { rz: i < CAST.n ? 0 : 180 }, () => k.turn('solder', [[0, 0], [0.62, 0], [0.52, 0.12], [0.4, 0.45], [0.34, 0.8], [0.2, 0.92], [0, 0.95]], 14)); } };
K.land = { pads: rows(2, 6.3), court: [24.4, 15], prefix: 'M', bare: true, draw() {} };
// ribbon soldered flat on a board, start of a printed antenna
K.tail6 = { pads: Array.from({ length: 6 }, (_, i) => pad(i - 2.5, 0, 0.6, 2)), court: [7, 3], prefix: 'J', own: true, draw: (k) => { for (let i = 0; i < 6; i++) k.in([i - 2.5, -0.9, 0], { rz: 90 }, () => k.box('solder', 1.7, 0.52, 0, 0.42, { cx: 0.9, e: 0.18, r: 0.2 })); } };
K.feed = { pads: [pad(0, 0, 0.7, 0.7)], court: [1.1, 1.1], prefix: 'ANT', bare: true, draw() {} };
// nothing on them: test point, wire pads
K.tp = { pads: [pad(0, 0, 1.2, 1.2)], court: [1.8, 1.8], prefix: 'TP', bare: true, draw() {} };
K.wire = { pads: [pad(0, 0, 1.7, 2.4)], court: [2.2, 2.9], prefix: 'W', bare: true, draw() {} };
export const KINDS = K;

// Pads of a placed item in board coordinates. side 1 = top (component side), -1 = bottom (seen through the board).
export function itemPads({ kind, x, y, rot = 0, side = 1 }) {
  const a = rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), q = Math.round(rot / 90) % 2 !== 0 && rot % 90 === 0;
  return K[kind].pads.map((p) => {
    const px = p.x * c - p.y * s, py = p.x * s + p.y * c;
    return { x: x + side * px, y: y + py, w: q ? p.h : p.w, h: q ? p.w : p.h, a: rot % 90 ? side * rot : 0, side: p.hole ? 0 : side, hole: p.hole };
  });
}
