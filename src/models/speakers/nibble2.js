// Jabble Nibble 2: rubber-skinned case, port flap, snap-in grille, inner frame with oval passive radiator, driver, foam, screws.
// Sizes: nibble2.parts.js. Board, battery and wires come from the boards and components modeller and sit on parts.mounts.
import { Mesh, Path, roundRect, circle, polar, offset, move } from '../geometry.js';
import { names } from '../../data/names.js';
import { parts as P } from './nibble2.parts.js';
import * as K from './audio-kit.js';

const { w: W, h: H } = P.sizeMm, SEG = 20, BACK = -15.8, RIM = 15.8;
const outline = roundRect(W, H, 9, SEG, 0.35);
const SKIN = 1.2, SHELL = 1.25, IN = 2.7, FLOOR = -13.5, TOP = 12.95; // rubber thickness, outer and inner face of the plastic shell
const GRILLE = { d: -2.35, back: 13.15, front: 14.8 };
const FRAME = { d: -2.95, front: 12.9, back: 10.9 };
const DRIVER = { x: -17, z: 8.4 }, PASSIVE = { x: 22, w: 25, h: 46 };
const BUTTONS = [['power', 'power'], ['bluetooth', 'bluetooth'], ['volume_down', 'minus'], ['volume_up', 'plus'], ['play', 'play']].map(([k, sign]) => ({ k, sign, x: P.mounts[`switch_${k}`].at[0] }));
const BTN_Z = P.mounts.switch_power.at[2], USB = P.mounts.charge_port, JACK = P.mounts.audio_jack, LED = P.mounts.status_led.at, FLAP = { y: -7.8, z: -1.4, w: 26, h: 9, hinge: -19.2 };
const ears = P.screws.slice(4, 8), boardScrew = P.screws[8];

const SIDES = [ // the straight run after corner i of the outline: t = direction of travel, n = outward
  { name: 'top', o: [0, H / 2, 0], t: [-1, 0, 0], n: [0, 1, 0] }, { name: 'left', o: [-W / 2, 0, 0], t: [0, -1, 0], n: [-1, 0, 0] },
  { name: 'bottom', o: [0, -H / 2, 0], t: [1, 0, 0], n: [0, -1, 0] }, { name: 'right', o: [W / 2, 0, 0], t: [0, 1, 0], n: [1, 0, 0] },
];
// Upright wall between dOut and dIn (offsets from the outline), z0 to z1, with real holes in its four straight sides
function wall(m, dOut, dIn, z0, z1, holes) {
  const n = SEG + 1, E = 0.25, faces = [new Path(dOut, z0).line(dOut, z1), new Path(dIn, z1).line(dIn, z0)];
  let s0 = 0;
  SIDES.forEach((side, i) => {
    const corner = outline.slice(i * n, (i + 1) * n), last = corner.at(-1), next = outline[((i + 1) * n) % outline.length], list = holes[side.name] ?? [];
    for (const p of faces) m.loft(corner, p, { open: true, s0 });
    for (let k = 1; k < n; k++) s0 += Math.hypot(corner[k].x - corner[k - 1].x, corner[k].y - corner[k - 1].y);
    const [a, b] = [last, next].map((p) => (p.x - side.o[0]) * side.t[0] + (p.y - side.o[1]) * side.t[1]), at = s0;
    const rect = [[a, z0], [b, z0], [b, z1], [a, z1]].map(([x, y]) => ({ x, y })), uv = (x, y) => [(at + x - a) / 64, (y - BACK) / 64], open = list.map((h) => offset(h, E));
    m.setBasis(side.o, side.t, [0, 0, 1], side.n).cap(rect, open, dOut, true, uv).cap(rect, open, dIn, false, uv);
    for (const h of list) m.loft(h, new Path(E, dOut).arc('d', 0, dOut - E, 3).line(0, dIn + E).arc('z', E, dIn, 3));
    m.setBasis(); s0 += b - a;
  });
}

// a swollen pouch pushes the back out behind it and lifts the right side of the grille
const bulge = ([x, y, z]) => [0, 0, -1.8 * (1 - K.smooth(5, 21, Math.abs(x - 20.5))) * (1 - K.smooth(8, 28, Math.abs(y + 5))) * (1 - K.smooth(-13, -9, z))];
const popped = ([x, y]) => [0, 0, 1.7 * K.smooth(2, 41, x) * (1 - 0.25 * (y / 33) ** 2)];

function buildRubber(f) {
  const m = new Mesh(), worn = f.has('worn_buttons');
  m.loft(outline, new Path(-7, BACK).arc('d', 0, BACK + 6.3, 12).line(0, -9)).cap(offset(outline, -7), [], BACK, false);
  m.loft(outline, new Path(0, 13).arc('z', -1.1, RIM, 6).arc('d', -2.2, RIM - 1, 5).line(-2.2, TOP + 0.05).line(-SKIN, TOP + 0.05).line(-SKIN, 13 - 0.4));
  m.loft(outline, new Path(-SKIN, -9).line(-SKIN, BACK + 6.6).arc('z', -7.2, BACK + SKIN, 8)).cap(offset(outline, -7.2), [], BACK + SKIN);
  // the outer face ends at 13, the inner one a little lower, so the wall is closed with one more strip
  wall(m, 0, -SKIN, -9, 12.6, { right: [move(roundRect(FLAP.w + 0.4, FLAP.h + 0.4, 2.9, 10), FLAP.y, FLAP.z)] });
  m.loft(outline, new Path(0, 12.6).line(0, 13));
  for (const b of BUTTONS) { // pad, raised symbol, and the pin that reaches the switch through the shell
    const flat = worn && ['play', 'volume_up'].includes(b.k);
    m.setBasis([b.x, H / 2, BTN_Z], [1, 0, 0], [0, 0, -1], [0, 1, 0]);
    K.emboss(m, b.sign, b.k === 'power' || b.k === 'bluetooth' ? 5 : 4.4, flat ? 0.1 : 0.6, 0.8);
    m.slab(roundRect(4.4, 2.4, 0.6, 4), P.mounts.switch_power.at[1] + 0.1 - H / 2, -SKIN + 0.2, 0.15);
  }
  m.setBasis();
  if (f.has('swollen_battery')) K.bend(m, bulge, ([x, y, z]) => (z < -8 && x > 0 ? 3.5 : 6));
  if (worn) { const x = BUTTONS[4].x; K.push(m, (p) => (p[1] > H / 2 - 1.5 ? -0.75 * (1 - K.smooth(0.5, 4.6, Math.hypot(p[0] - x, p[2] - BTN_Z))) : 0), (p) => Math.max(0.8, (Math.hypot(p[0] - x, p[1] - H / 2, p[2] - BTN_Z) - 4.5) * 0.7)); }
  if (f.has('botched')) K.gouge(m, [[-31, 34.1, 15.4, 1.6, 0.6], [-27.5, 34.3, 15.6, 1.3, 0.5], [-24, 34.2, 15.5, 1.9, 0.75], [41.6, -14, 15.5, 1.7, 0.65], [41.7, -9.5, 15.6, 1.2, 0.45]]);
  if (!f.has('torn_rubber')) return [m.part('case_rubber', 'soft_rubber')];
  const dark = K.crack(m, { view: (p) => (p[1] > H / 2 - 2.3 && p[2] > 2 ? [p[0], p[2]] : null), line: K.jag([[-16, RIM + 0.6], [-17.5, 13], [-15.5, 10], [-17, 6.5]], 1.3, 0.45, 3), width: 1.1, depth: 0.85, lip: 0.3 });
  return [m.part('case_rubber', 'soft_rubber'), dark.part('case_rubber_crack', 'crack_dark')];
}

function buildShell(f) {
  const m = new Mesh();
  m.loft(outline, new Path(-7.25, BACK + SHELL).arc('d', -SHELL, BACK + 6.65, 8).line(-SHELL, -9)).cap(offset(outline, -7.25), [], BACK + SHELL, false);
  m.loft(outline, new Path(-SHELL, 12.4).line(-SHELL, TOP).line(-IN, TOP).line(-IN, 12.4));
  m.loft(outline, new Path(-IN, -9).arc('z', -7.6, FLOOR, 8)).cap(offset(outline, -7.6), [], FLOOR);
  wall(m, -SHELL, -IN, -9, 12.4, {
    top: BUTTONS.map((b) => move(roundRect(5.6, 3.6, 1, 6), -b.x, BTN_Z)),
    right: [move(roundRect(...USB.opening, 1.2, 8), USB.at[1], USB.at[2]), move(circle(JACK.opening[0] / 2, 40), JACK.at[1], JACK.at[2]), move(roundRect(1.5, 4.4, 0.5, 4), FLAP.hinge, FLAP.z)],
  });
  for (const c of P.clips) { // catch ribs the grille hooks snap under
    const along = [c.out[1] ? c.along : c.out[0] * (W / 2 - IN - 0.3), c.out[0] ? c.along : c.out[1] * (H / 2 - IN - 0.3)];
    K.block(m, [...along, 12.1], c.out[1] ? [5.4, 0.8, 0.8] : [0.8, 5.4, 0.8], 0.25, 0.2);
  }
  for (const s of P.screws.slice(0, 4)) { // corner towers, tied to the walls
    const [x, y] = s.at, sx = Math.sign(x), sy = Math.sign(y);
    K.boss(m, x, y, 3, 0.62, FLOOR - 0.3, 9.95, 1.2);
    K.block(m, [x + sx * 4.2, y, -2.4], [3.6, 1, 21]); K.block(m, [x, y + sy * 4.0, -2.4], [1, 3.6, 21]);
  }
  K.boss(m, ...boardScrew.at.slice(0, 2), 2.9, 0.62, FLOOR - 0.3, -4, -12.4);
  for (const a of [0, 1, 2]) K.block(m, [boardScrew.at[0] + 4.1 * Math.cos(a * 2.09 + 0.52), boardScrew.at[1] + 4.1 * Math.sin(a * 2.09 + 0.52), -10.5], [2.8, 2.8, 6.4], 0.3);
  K.boss(m, 7, 30.6, 2.1, 1.1, FLOOR - 0.3, -1.6, -5); // post that locates the board
  // slot that grips the left end of the button strip, rests under the strip and the wide part
  for (const z of [-2.0, -4.8]) K.block(m, [-32, 21.6, z], [2.4, 4, 1.4]);
  K.block(m, [-36, 21.6, -7], [8.6, 1.2, 13]); K.block(m, [-32.8, 21.6, -7], [1.4, 4, 13]);
  for (const x of [-21, -7, 25.4]) K.block(m, [x, 31, -8.8], [1.1, 5, 9.6]);
  for (const y of [-21.5, 14]) K.block(m, [38.9, y, -8.8], [3.4, 1.1, 9.6]);
  // fence around the pouch, and stiffening ribs on the floor below the magnet
  for (const y of [-25.7, 15.7]) K.block(m, [18, y, FLOOR + 0.9], [22, 1, 2.2]);
  K.block(m, [2.8, -5, FLOOR + 0.9], [1, 30, 2.2]);
  for (const x of [-32, -24.5, -17, -9.5, -2]) K.block(m, [x, 0, FLOOR + 0.35], [0.9, 44, 1.1]);
  for (const y of [-16, 0, 16]) K.block(m, [-17, y, FLOOR + 0.35], [36, 0.9, 1.1]);
  if (f.has('swollen_battery')) K.bend(m, bulge, ([x, y, z]) => (z < -8 && x > 0 ? 3.5 : 6));
  if (f.has('bad_port')) K.gouge(m, [4.5, 4.6, -4.4].map((d, i) => [W / 2 - 1.3, USB.at[1] + d, USB.at[2] + [0.9, -1.3, 1.1][i], [1.9, 1.4, 1.3][i], [0.8, 0.6, 0.5][i]]));
  return m.part('case_shell', 'black_abs');
}

function buildFlap() {
  const m = new Mesh().setBasis([W / 2, 0, FLAP.z], [0, 1, 0], [0, 0, 1], [1, 0, 0]), z = (p) => p.at[2] - FLAP.z;
  m.slab(move(roundRect(FLAP.w, FLAP.h, 2.7, 10), FLAP.y, 0), -1.1, 0, 0.35);
  m.slab(move(roundRect(7.4, 2.5, 0.9, 6), USB.at[1], z(USB)), -3.6, -1, 0.3);
  m.slab(move(circle(1.6, 32), JACK.at[1], z(JACK)), -4.4, -1, 0.4);
  m.slab(move(roundRect(1.2, 4, 0.4, 4), FLAP.hinge, 0), -3.1, -1, 0.15).slab(move(roundRect(2.4, 5.6, 0.7, 4), FLAP.hinge, 0), -3.9, -2.9, 0.25); // anchor and its mushroom end
  for (let i = 0; i < 4; i++) m.slab(move(roundRect(0.5, 4.6 - i * 0.7, 0.24, 4), FLAP.y + 11.4 - i * 1.1, 0), -0.2, 0.28, 0.1, { seg: 2 }); // grip ridges at the end you pull
  return m.setBasis().part('port_flap', 'soft_rubber', { origin: [W / 2 - 1.1, FLAP.hinge, FLAP.z] });
}

// ---------- grille ----------
const wave = (x) => 1.7 * Math.sin(x / 71 * 3 * Math.PI + 0.4);
const BADGE = { x: -25.5, y: -23.2, w: 17, h: 6 };

const FIELD = { x: 35.5, y: 28.4, rows: 22, cols: 27 };
// calls hole(x, y, radius, row) for every hole: wavy rows, sizes that ripple, soft corners, room for the badge
function holeRows(hole) {
  const { x: HX, y: HY, rows, cols } = FIELD, px = 2 * HX / (cols + 0.6);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols - (j % 2); i++) {
    const x = (i - (cols - 1 - (j % 2)) / 2) * px, y = -HY + (j + 0.5) * 2 * HY / rows + wave(x);
    if (Math.abs(x - BADGE.x) < BADGE.w / 2 + 1.2 && y < BADGE.y + BADGE.h / 2 + 1.2) continue;
    if (Math.hypot(Math.max(0, Math.abs(x) - 26), Math.max(0, Math.abs(y) - 19)) > 11.4) continue;
    hole(x, y, 0.72 + 0.2 * Math.sin(x / 71 * 3 * Math.PI + j * 0.55), j);
  }
}

const buildBadge = (seg = 8) => new Mesh().slab(roundRect(BADGE.w, BADGE.h, 1.4, seg), -0.05, 0.7, 0.25, { uv: K.unitUV(BADGE.w, BADGE.h), seg: seg > 4 ? undefined : 1 }).part('name_badge', 'label_jabble_badge', { origin: [0, 0, 0], position: [BADGE.x, BADGE.y, GRILLE.front] });
function buildGrille(f) {
  const m = new Mesh(), o = offset(outline, GRILLE.d), { x: HX, y: HY, rows } = FIELD, lines = [], holes = Array.from({ length: rows }, () => []);
  for (let j = 0; j <= rows; j++) lines.push(Array.from({ length: 33 }, (_, i) => { const x = -HX + i / 32 * 2 * HX; return { x, y: -HY + j * 2 * HY / rows + wave(x) }; }));
  holeRows((x, y, r, j) => holes[j].push(move(circle(r, 14), x, y)));
  const { pieces, loop } = K.rowsOf(lines, holes), e = 0.4;
  m.loft(o, new Path(-0.15, GRILLE.back).arc('d', 0, GRILLE.back + 0.15, 2).line(0, GRILLE.front - e).arc('z', -e, GRILLE.front, 5));
  m.cap(offset(o, -e), [loop], GRILLE.front).cap(offset(o, -0.15), [loop], GRILLE.back, false);
  K.perforate(m, pieces, GRILLE.back, GRILLE.front);
  for (const c of P.clips) {
    if (f.has('cracked_shell') && c.name === 'clip_right_lower') { K.block(m, [c.out[0] * (W / 2 - 3.95), c.along, 12.95], [0.9, 4.2, 0.7], 0.1, 0.08); continue; } // stump of the snapped hook
    const at = [c.out[1] ? c.along : c.out[0] * (W / 2 - 3.5), c.out[0] ? c.along : c.out[1] * (H / 2 - 3.5), GRILLE.back];
    K.extrude(m, K.hookOutline(3.05, 0.9, 0.6), 4.2, at, c.out, [0, 0, -1], 0.08);
  }
  // stiffening rib behind the edge, open where the hooks are
  for (const x of [-9, 9]) for (const y of [-1, 1]) K.block(m, [x, y * 31, 13.05], [9, 0.8, 0.5]);
  const lifted = f.has('swollen_battery');
  if (lifted) K.bend(m, popped);
  if (f.has('botched')) K.gouge(m, [[-28, 33, 14.7, 1.4, 0.45], [-24, 33.1, 14.7, 1.8, 0.6], [40.4, -12, 14.7, 1.6, 0.5]]);
  const badge = buildBadge();
  if (!f.has('cracked_shell')) return [m.part('grille', 'metal_look_abs'), badge];
  const dark = K.crack(m, { view: (p) => (p[2] > GRILLE.back - 0.02 ? [p[0], p[1]] : null), line: K.jag([[41.2, -12], [35, -9.5], [29, -13], [23, -10], [17.5, -12.5]], 1.5, 0.5, 4), width: 0.42, depth: 0.55, lip: 0.2 });
  return [m.part('grille', 'metal_look_abs'), badge, dark.part('grille_crack', 'crack_dark')];
}

// ---------- inner frame ----------
// Outline with a rounded notch at every hook. The notch is `deep` mm, measured inward from the outline.
function notched(o, deep, half, r = 0.45) {
  const n = SEG + 1, out = [];
  SIDES.forEach((side, i) => {
    out.push(...o.slice(i * n, (i + 1) * n));
    const at = (t, d) => [side.o[0] * (side.n[0] ? 1 + FRAME.d / (W / 2) : 0) + side.t[0] * t + side.n[0] * d, side.o[1] * (side.n[1] ? 1 + FRAME.d / (H / 2) : 0) + side.t[1] * t + side.n[1] * d];
    const mine = P.clips.filter((c) => c.out[0] === side.n[0] && c.out[1] === side.n[1]).map((c) => c.along * (side.t[0] + side.t[1])).sort((a, b) => a - b);
    for (const c of mine) out.push(...K.poly([[...at(c - half - 3, 0), 0], [...at(c - half, 0), r], [...at(c - half, -deep), r], [...at(c + half, -deep), r], [...at(c + half, 0), r], [...at(c + half + 3, 0), 0], [...at(c, -20), 0]], 0, 4).slice(2, 22));
  });
  return out;
}

function buildFrame() {
  const m = new Mesh(), o = offset(outline, FRAME.d), out = [], oval = K.pill(PASSIVE.w, PASSIVE.h, 24).map((p) => ({ ...p, x: p.x + PASSIVE.x })), wells = P.screws.slice(0, 4);
  m.slab(notched(o, 1.75, 2.9), FRAME.back, FRAME.front, 0.2, { holes: [
    move(circle(18.8, 96), DRIVER.x, 0), oval, ...wells.map((s) => move(circle(2.4, 40), ...s.at)), ...ears.map((s) => move(circle(2.9, 36), ...s.at)), move(circle(1.15, 28), LED[0], LED[1])] });
  // skirt: stands deeper than the notches and carries the groove for the seal
  const ring = (d, z0, z1) => m.slab(offset(o, d), z0, z1, 0.12, { holes: [offset(o, -3.3)] });
  m.slab(offset(o, -1.9), 9, FRAME.back + 0.2, 0.05, { holes: [offset(o, -3.2)] });
  ring(0, 8.95, 9.7); ring(-0.85, 7.9, 9.1); ring(0, 7.2, 8.05);
  for (const s of wells) K.well(m, ...s.at.slice(0, 2), 3.6, 2.42, 1.0, FRAME.front - 0.25, s.at[2], 10.05);
  for (const s of ears) K.boss(m, ...s.at.slice(0, 2), 3.2, 0.62, FRAME.front + 0.06, DRIVER.z, 12.35);
  // horn-shaped collar in front of the cone
  K.lathe(m, K.profile([[17.8, DRIVER.z], [21.4, DRIVER.z, 0.2], [21.4, 11.4], [18.95, 12.4, 0.5], [17.8, 10, 1.5]], 0.05, 6), { n: 96, r: 19, cx: DRIVER.x });
  // seat of the passive radiator, ribs between the two openings
  m.slab(offset(oval, 3.2), 9.4, 10.35, 0.15, { holes: [offset(oval, 0.6)] });
  for (const y of [-8, 0, 8]) K.block(m, [6.4, y, 9.9], [4.6, 1, 2.4]);
  for (const y of [-27.4, 26]) K.block(m, [y < 0 ? -9 : 13, y, 9.9], [y < 0 ? 38 : 20, 1, 2.4]);
  out.push(m.part('baffle', 'black_abs'));

  out.push(K.sweep(new Mesh(), K.around(offset(o, -0.3)), K.profile(circle(0.6, 14).map((p) => [p.x, 8.5 + p.y, 0.25]), 0, 2), { closed: true }).part('frame_seal', 'rubber_black'));
  out.push(K.lathe(new Mesh(), K.solid([[0, -2], [0.9, -2], [0.9, 10.8], [1.6, 10.8], [1.6, 10.88], [1.1, 10.88], [1.1, 12.9, 0.4], [0, 12.9]], 0.05), { n: 28, r: 1 }).part('light_pipe', 'light_pipe', { origin: [0, 0, 0], position: [LED[0], LED[1], 0] }));

  // passive radiator: rubber roll all around a weighted plate, no magnet, no wires
  const roll = K.sheet((t) => { const d = 0.5 + 6.6 * t, q = K.clamp((t - 0.2) / 0.6); return [d, 10.62 + 1.9 * Math.sin(Math.PI * q) ** 1.6]; }, 0.45, 26), plate = offset(oval, -3.9);
  out.push(K.sweep(new Mesh(), K.around(offset(oval, -5.5)), roll, { closed: true }).part('passive_surround', 'rubber_black'));
  const face = new Mesh().slab(plate, 10.75, 11.5, 0.3).slab(offset(plate, -1.4), 11.4, 11.75, 0.2);
  out.push(face.part('passive_plate', 'black_abs'));
  out.push(new Mesh().slab(offset(plate, -0.6), 8.9, 10.45, 0.2).slab(move(K.pill(5, 22, 12), PASSIVE.x, 0), 8.2, 9, 0.2).part('passive_weight', 'zinc_steel'));
  return out;
}

function buildInside(f) {
  const swell = f.has('swollen_battery'), out = [], [bx, by, bz] = P.mounts.battery.at;
  const foam = (name, w, h, z0, z1, x, y) => {
    const m = new Mesh().slab(roundRect(w, h, 1, 6), z0, z1, 0.35);
    K.push(m, (p) => 0.06 * K.noise(p[0] * 0.9, p[1] * 0.9, p[2] * 0.9), () => 3);
    out.push(m.part(name, 'foam_black', { origin: [0, 0, 0], position: [x, y, 0] }));
  };
  foam('foam_bottom', 44, 3.4, -11.2, -3, -14, -H / 2 + IN + 1.7);
  out.push(new Mesh().slab(roundRect(26, 34, 0.6, 4), FLOOR + 0.02, bz - 0.02, 0.05).part('battery_tape', 'adhesive_tape', { origin: [0, 0, FLOOR], position: [bx, by, FLOOR + (swell ? -1.8 : 0)] }));

  const lug = (a) => { const q = ((a % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2) - Math.PI / 4; return 20 + 5 * Math.exp(-((q / 0.155) ** 4)); };
  const drv = K.driver({
    r: 20, flange: polar(lug, 160), holes: ears.map((s) => ({ x: s.at[0] - DRIVER.x, y: s.at[1], r: 1.1 })), sleeve: DRIVER.z - ears[0].at[2],
    open: 17.4, t: 1, depth: 7.8, windows: 6, web: 0.3, gasket: 0.5, tab: Math.PI / 2, coil: 6.4,
    roll: { h: 1.9, dir: 1, t: 0.4 }, cone: { r: 14.2, depth: 3.9, curve: 1.3 }, cap: { r: 8.6, h: 2, style: 'inverted' }, magnet: { r: 13.5, h: 4.4, plate: 1.2, back: 1.5 },
    materials: { basket: 'black_abs', surround: 'rubber_black' },
  }, { tear: f.has('blown_driver') && { at: 0.5, len: 1.5 }, dent: f.has('blown_driver'), corroded: f.has('corrosion') });
  out.push(...K.place(drv, [DRIVER.x, 0, DRIVER.z]));
  out.push(new Mesh().slab(circle(9, 48), 0, 0.08, 0.02, { uv: K.unitUV(18, 18), seg: 1 }).part('driver_label', 'label_driver_4r3w', { origin: [0, 0, 0], position: [DRIVER.x, 0, DRIVER.z + drv.back - 0.01], rotation: K.FACE['-z'] }));
  return out;
}

// ---------- lighter version for shelves and across the room: same silhouette, only the outside ----------
function buildFar(f) {
  const o = roundRect(W, H, 9, 8, 0.35), g = offset(o, GRILLE.d), body = new Mesh(), front = new Mesh(), dots = new Mesh(), marks = new Mesh(), swell = f.has('swollen_battery');
  body.loft(o, new Path(-7, BACK).arc('d', 0, BACK + 6.3, 4).line(0, 13).arc('z', -1.1, RIM, 3).arc('d', -2.2, RIM - 1, 2).line(-2.2, TOP)).cap(offset(o, -7), [], BACK, false);
  for (const b of BUTTONS) { body.setBasis([b.x, H / 2, BTN_Z], [1, 0, 0], [0, 0, -1], [0, 1, 0]); for (const q of K.symbol(b.sign, 5, 0.8)) body.loft(q, new Path(0, -0.1).line(0, 0.6)).cap(q, [], 0.6); }
  front.loft(g, new Path(0, GRILLE.back).line(0, GRILLE.front - 0.4).arc('z', -0.4, GRILLE.front, 2)).cap(offset(g, -0.4), [], GRILLE.front);
  holeRows((x, y, r) => dots.cap(move(circle(r, 6), x, y), [], GRILLE.front + 0.03));
  if (!f.has('missing_flap')) { const q = roundRect(FLAP.w, FLAP.h, 2.7, 4); marks.setBasis([W / 2 + 0.03, FLAP.y, FLAP.z], [0, 1, 0], [0, 0, 1], [1, 0, 0]).cap(offset(q, 0.2), [offset(q, -0.1)], 0); } else marks.setBasis([W / 2 + 0.03, USB.at[1], USB.at[2]], [0, 1, 0], [0, 0, 1], [1, 0, 0]).cap(roundRect(...USB.opening, 1, 2), [], 0);
  if (swell) for (const m of [front, dots]) K.bend(m, popped);
  return [body.setBasis().part('case_rubber', 'soft_rubber'), front.part('grille', 'metal_look_abs'), dots.part('grille_holes', 'speaker_cloth'), buildBadge(4), marks.setBasis().part('gaps', 'crack_dark')];
}

/** options.faults: any of Object.keys(parts.faults). options.colour: key of parts.colours. options.far: light version for a distance. */
export function buildNibble2({ faults = [], colour = 'coal', far = false } = {}) {
  const name = names.companies.jabble.devices.nibble2.name;
  if (far) return { name, parts: K.tinted(buildFar(new Set(faults)), P.colours[colour]) };
  const f = new Set(faults), rust = f.has('corrosion');
  for (const k of f) if (!P.faults[k]) throw new Error(`Nibble 2 has no fault ${k}`);
  const out = [...buildRubber(f), buildShell(f), ...buildGrille(f), ...buildFrame(), ...buildInside(f)];
  if (!f.has('missing_flap')) out.push(buildFlap());
  for (const s of P.screws) if (!(f.has('missing_screw') && s.name === 'screw_front_br')) out.push(K.screwPart(s, { rust, stripped: f.has('botched') && s.name === 'screw_front_tr' ? 0.85 : 0 }));
  out.push(new Mesh().slab(roundRect(32, 13, 1, 4), 0, 0.07, 0.02, { uv: K.unitUV(32, 13), seg: 1 }).part('rating_label', 'label_jabble_jbn2', { origin: [0, 0, 0], position: [-14, -16, BACK + 0.01], rotation: K.FACE['-z'] }));
  if (f.has('port_dirt')) {
    const m = new Mesh(), [, y, z] = USB.at, x = W / 2 - 3;
    K.blob(m, [x, y + 1, z], [1.4, 2.8, 1.2], 4, 0.3, 24); K.blob(m, [x - 0.3, y - 2.2, z - 0.2], [1.2, 1.5, 1], 9, 0.3, 20);
    for (let i = 0; i < 44; i++) { const r = (k) => K.noise(i * 3.71 + k * 1.93, k * 7.7); K.tube(m, Array.from({ length: 4 }, (_, k) => [x + 0.2 + k * 0.35 + r(k + 9) * 0.9, y + r(1) * 3.4 + r(k + 2) * 2.2, z + r(3) * 1.1 + r(k + 20) * 0.9]), 0.05, { n: 5, steps: 4 }); }
    out.push(m.part('port_lint', 'lint'));
  }
  if (f.has('botched')) {
    const m = new Mesh();
    [[-31, 1.7], [-26.5, 2.4], [-21, 1.8], [-13, 2.6], [-7, 1.5]].forEach(([x, w], i) => K.blob(m, [x, 31.9, FRAME.front + 0.05], [w, 0.8, 0.4], i + 2, 0.3, 20));
    out.push(m.part('old_glue', 'old_glue'));
  }
  return { name, parts: K.tinted(out, P.colours[colour]) };
}
