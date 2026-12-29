// Hanker Loudbar Pint: round can with spiral grille, base with ports, seam ring, foot, divider with passive radiator, driver, button pill, screws.
// Sizes: loudbarPint.parts.js. Board, battery, button strip, switch cap and wires come from the boards and components modeller.
import { Mesh, Path, roundRect, circle, polar, offset, move } from '../geometry.js';
import { names } from '../../data/names.js';
import { parts as P } from './loudbarPint.parts.js';
import * as K from './audio-kit.js';

const R = 33.5, WALL = 1.8, TOP = 33.5, FOOT = -33.5, FLOOR = -32.5, SEAM = -19.2, CAN = -18.2, CURVE = 25.2, N = 120, STEP = 2 * Math.PI / N;
const DIVIDER = { back: -12.6, front: -10.8, r: 31.1 }, DRIVER_Y = 26.5, SEAT = 32, GRILLE_R = 22.6;
const PILL = { w: 10.6, h: 37, y: 6 }, FRONT = -Math.PI / 2, REAR = Math.PI / 2;
const upright = () => new Mesh().setBasis([0, 0, 0], [1, 0, 0], [0, 0, -1], [0, 1, 0]); // sketch plane = seen from above, back at the top; z = height
const plan = ([x, , z]) => [x, -z];                                                    // model point -> sketch plane
const screws = (id) => P.screws.filter((s) => s.sheetId === id);
const ring = circle(R, N);

function append(m, q) {
  const base = m.p.length / 3;
  for (const v of q.p) m.p.push(v); for (const v of q.n) m.n.push(v); for (const v of q.t) m.t.push(v); for (const v of q.i) m.i.push(v + base);
}
// flat drawing (x = mm along the wall, y = height, z = outward from the outer face) rolled onto the can around angle a0
const roll = (m, a0, size) => K.bend(m, ([x, y, z]) => { const a = a0 + x / R, r = R + z; return [r * Math.cos(a) - x, 0, -r * Math.sin(a) - z]; }, size);
// Upright round wall from y0 to y1 with real holes in the part within `half` steps of angle a0. Holes: x = mm along the wall from a0, y = height
function roundWall(m, y0, y1, a0, half, holes) {
  const first = Math.round((a0 + half * STEP) / STEP), open = Array.from({ length: N - 2 * half + 1 }, (_, i) => ring[(first + i + N) % N]), E = 0.3, panel = new Mesh(), w = half * STEP * R;
  const steps = Math.ceil((y1 - y0) / 2), ys = Array.from({ length: steps + 1 }, (_, i) => y0 + (y1 - y0) * i / steps), climb = (d, list) => list.reduce((p, y) => p.line(d, y), new Path(d, list[0]));
  m.loft(open, climb(0, ys), { open: true, s0: w }).loft(open, climb(-WALL, [...ys].reverse()), { open: true, s0: w });
  const xs = Array.from({ length: 2 * half + 1 }, (_, i) => (i - half) * STEP * R), rect = [...xs.map((x) => ({ x, y: y0 })), ...ys.slice(1, -1).map((y) => ({ x: w, y })), ...xs.map((x) => ({ x, y: y1 })).reverse(), ...ys.slice(1, -1).reverse().map((y) => ({ x: -w, y }))], wide = holes.map((h) => offset(h, E));
  panel.cap(rect, wide, 0).cap(rect, wide, -WALL, false);
  for (const h of holes) panel.loft(h, new Path(E, 0).arc('d', 0, -E, 3).line(0, E - WALL).arc('z', E, -WALL, 3));
  // the border keeps its points, so it meets the plain part of the wall exactly
  append(m, roll(panel, a0, ([x, y]) => (y < y0 + 1e-6 || y > y1 - 1e-6 || Math.abs(x) > w - 1e-6 ? Infinity : 2.4)));
}
const along = (p) => Math.atan2(p.at[0], -p.at[2]) * -R; // place of a port on the rolled-out back wall

function buildCase() {
  const m = upright();
  m.loft(ring, new Path(-WALL, CAN).line(0, CAN));
  roundWall(m, CAN, CURVE, FRONT, 12, [move(K.pill(PILL.w, PILL.h, 12), 0, PILL.y)]);
  // big soft curve, thin groove around the grille, seat, and back down the inside
  m.loft(ring, new Path(0, CURVE).arc('z', -9.3, TOP, 14).line(GRILLE_R + 0.5 - R, TOP).arc('d', GRILLE_R + 0.35 - R, TOP - 0.15, 2).line(GRILLE_R + 0.35 - R, SEAT).line(21.4 - R, SEAT).line(21.4 - R, 30.5).line(-10, 30.5).arc('d', -WALL, CURVE, 8));
  K.lathe(m, K.profile([[31.6, CAN - 1.6, 0.3], [31.6, CAN + 0.3], [30.5, CAN + 0.3], [30.5, CAN - 1.6, 0.3]].reverse(), 0.1), { n: N, r: R }); // lip that centres the base
  K.lathe(m, K.profile([[19.7, 27, 0.3], [23, 27, 0.3], [23, 30.6], [21.4, 30.6], [19.7, 29.4, 0.8]], 0.1), { n: 96, r: 21 }); // sound collar, the driver presses on it
  for (const s of screws('driver')) K.boss(m, ...plan(s.at), 2.6, 0.6, 31.6, 27, 30.8);
  for (const s of screws('divider')) {
    const [x, , z] = s.at, l = Math.hypot(x, z), [ux, uz] = [x / l, z / l], o = m.b;
    K.boss(m, ...plan(s.at), 2.6, 0.62, 1.5, DIVIDER.front + 0.02, -4);
    m.setBasis([x + ux * 3.1, -4.5, z + uz * 3.1], [ux, 0, uz], [0, 1, 0], [-uz, 0, ux]).slab(roundRect(3.4, 11.6, 0.3, 2), -0.7, 0.7, 0.15, { seg: 2 }); m.b = o; // web to the wall
  }
  // legs that reach down past the board to the base screws
  for (const s of screws('base')) {
    const a = Math.atan2(-s.at[2], s.at[0]), arc = (r, d) => Array.from({ length: 5 }, (_, i) => { const q = a + d * (i / 2 - 1) * 0.1; return [r * Math.cos(q), r * Math.sin(q), i % 4 ? 20 : 0.4]; });
    m.slab(K.poly([...arc(31.55, 1), ...arc(29.1, -1)], 0, 3), -29.1, CAN + 6, 0.06, { holes: [move(circle(0.55, 24), ...plan(s.at))] });
  }
  for (const c of P.clips) { const a = Math.atan2(-c.out[2], c.out[0]); K.lathe(m, K.profile([[30.7, -9.9, 0.15], [31.9, -9.9], [31.9, -8.85], [30.7, -8.85, 0.15]], 0.05), { n: 8, a0: a - 0.1, a1: a + 0.1, r: R }); }
  // pocket behind the button pill, open at the bottom for the ribbon
  K.block(m, [0, 7.4, 25.3], [14.4, 35, 1.1]); for (const x of [-6.7, 6.7]) K.block(m, [x, 7.4, 28.5], [1, 35, 6.2]); K.block(m, [0, 25, 28.1], [14.4, 1, 6]);
  const o = m.b; m.setBasis(); for (const s of screws('buttons')) K.boss(m, 0, s.at[1], 2, 0.45, 22.2, 27, 22.9); m.b = o;
  return m.part('case', 'metal_look_abs');
}

const holeRings = Array.from({ length: 11 }, (_, k) => 20.6 / 1.165 ** k); // same number of holes in every ring, each ring turned a little: spiral arms
function eachHole(hole) {
  holeRings.forEach((r, k) => { for (let i = 0; i < 36; i++) { const a = (i + k * 0.38) / 36 * 2 * Math.PI; hole(r * Math.cos(a), r * Math.sin(a), 0.06 * r, k); } });
}
function buildGrille() {
  const m = upright(), z0 = SEAT + 0.03, z1 = TOP - 0.2, e = 0.3, lines = [21.9, ...holeRings.slice(1).map((r, k) => (r + holeRings[k]) / 2), holeRings.at(-1) - 0.45].map((r) => circle(r, 72)), holes = holeRings.map(() => []);
  eachHole((x, y, r, k) => holes[k].push(move(circle(r, r > 0.8 ? 14 : 10), x, y)));
  const edge = circle(GRILLE_R, 72);
  m.loft(edge, new Path(0, z0).line(0, z1 - e).arc('z', -e, z1, 4)).cap(offset(edge, -e), [lines[0]], z1).cap(edge, [lines[0]], z0, false);
  K.perforate(m, [...holes.map((h, k) => ({ outer: lines[k], holes: h, voids: [lines[k + 1]] })), { outer: lines.at(-1) }], z0, z1);
  return m.part('grille', 'metal_look_abs');
}

function buildBase(f) {
  const m = upright(), wells = screws('base'), rw = 1.7, port = (p, o) => move(o, along(p), p.at[1]), M = P.mounts;
  const holes = wells.map((s) => move(circle(rw, 48), ...plan(s.at)));
  m.loft(ring, new Path(-1, FLOOR).arc('d', 0, FLOOR + 1, 5).line(0, -30.3)).cap(offset(ring, -1), holes, FLOOR, false);
  m.loft(ring, new Path(-WALL, -30.3).line(-WALL, -30.9)).cap(offset(ring, -WALL), holes, -30.9);
  for (const h of holes) m.loft(h, new Path(0, -30.9).line(0, FLOOR));
  roundWall(m, -30.3, SEAM - 0.3, REAR, 28, [
    port(M.switch_cap, roundRect(...M.switch_cap.opening, 1, 6)), port(M.card_slot, roundRect(...M.card_slot.opening, 0.7, 6)), port(M.audio_jack, circle(M.audio_jack.opening[0] / 2, 40)),
    port(M.charge_port, roundRect(...M.charge_port.opening, 1.2, 8)), port(M.status_led_1, circle(0.85, 24)), port(M.status_led_2, circle(0.85, 24)),
  ]);
  m.loft(ring, new Path(0, SEAM - 0.3).arc('z', -0.3, SEAM, 3).line(-WALL, SEAM).line(-WALL, SEAM - 0.3));
  for (const s of wells) K.well(m, ...plan(s.at), 2.95, rw - 0.02, 0.95, FLOOR + 0.02, s.at[1], -29.3);
  for (const s of screws('board')) { K.boss(m, ...plan(s.at), 2.5, 0.45, -31.2, -27, -30.8); K.block(m, [s.at[0], -29.4, s.at[2] - 3.2], [0.9, 3.4, 3.6]); }
  K.lathe(m, K.profile([[12, -31.2], [12.9, -31.2], [12.9, -29.6], [12, -29.6]].reverse(), 0.15), { n: 64, r: 12 }); // stiffening ring and spokes
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.26, o = m.b; m.setBasis([19 * Math.cos(a), -30.3, 19 * Math.sin(a)], [Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]).slab(roundRect(13, 1.6, 0.2, 2), -0.45, 0.45, 0.12, { seg: 2 }); m.b = o; }
  if (f.has('bad_port')) { const spot = (d, h, r, k) => { const a = REAR + (along(M.charge_port) + d) / R; return [R * Math.cos(a), M.charge_port.at[1] + h, -R * Math.sin(a), r, k]; }; K.gouge(m, [spot(4.7, 1.2, 1.9, 0.8), spot(4.6, -1.3, 1.4, 0.6), spot(-4.5, 1.4, 1.3, 0.45)]); }
  if (f.has('botched')) K.gouge(m, [-0.5, -0.38, -0.27, 0.6, 0.72].map((d, i) => [R * Math.cos(FRONT + d), SEAM, -R * Math.sin(FRONT + d), [1.7, 1.3, 2, 1.5, 1.2][i], [0.7, 0.5, 0.8, 0.6, 0.45][i]]));
  if (!f.has('cracked_shell')) return [m.part('base', 'metal_look_abs')];
  const dark = K.crack(m, { view: (p) => (p[2] > 0 && Math.hypot(p[0], p[2]) > R - WALL - 0.05 && p[1] > -31.6 ? [Math.atan2(p[0], p[2]) * R, p[1]] : null), line: K.jag([[9, SEAM + 0.6], [7, -22.5], [10.5, -25.5], [8, -29.5]], 1.4, 0.5, 6), width: 0.5, depth: 0.75, lip: 0.22 });
  return [m.part('base', 'metal_look_abs'), dark.part('base_crack', 'crack_dark')];
}

function buildSmall(f) {
  const out = [], foot = upright();
  // foot: raised rim and three fine grooves on the side that stands on the table
  if (!f.has('missing_foot')) out.push(K.lathe(foot, K.solid([[0, FOOT + 0.35], [24.6, FOOT + 0.35], [25, FOOT, 0.2], [26.2, FOOT, 0.2], [26.5, FOOT + 0.3], [26.8, FOOT, 0.2], [28.2, FOOT, 0.2], [28.5, FOOT + 0.3], [28.8, FOOT, 0.2], [32.2, FOOT, 0.5], [32.2, FLOOR - 0.06, 0.1], [0, FLOOR - 0.06]], 0, 4), { n: N, r: R }).part('foot', 'rubber_black'));
  const glue = K.lathe(upright(), K.profile([[17, FLOOR - 0.05], [27.4, FLOOR - 0.05], [27.4, FLOOR + 0.01], [17, FLOOR + 0.01]], 0.02), { n: N, r: R });
  out.push(glue.part('foot_glue', f.has('missing_foot') ? 'old_glue' : 'clear_glue'));
  out.push(K.lathe(upright(), K.profile([[31.75, SEAM + 0.05], [R - 0.25, SEAM + 0.05, 0.25], [R - 0.25, CAN - 0.05, 0.25], [31.75, CAN - 0.05]], 0.05), { n: N, r: R }).part('seam_ring', 'accent_abs'));
  const paste = K.lathe(upright(), K.profile([[30.6, CAN - 2.3, 0.4], [31.68, CAN - 2.3, 0.4], [31.68, CAN - 1.62], [30.6, CAN - 1.62]], 0.1), { n: 160, r: R });
  K.push(paste, (p) => (p[1] < CAN - 1.8 ? 0.3 * K.noise(p[0] * 0.5, p[1], p[2] * 0.5) : 0));
  out.push(paste.part('seal_paste', 'clear_glue'));
  const pipes = new Mesh();
  for (const l of [P.mounts.status_led_1, P.mounts.status_led_2]) {
    pipes.setBasis([l.normal[0] * R, l.at[1], l.normal[2] * R], [-l.normal[2], 0, l.normal[0]].map((v) => -v), [0, 1, 0], l.normal);
    K.lathe(pipes, K.solid([[0, -3.3], [0.78, -3.3], [0.78, 0.1, 0.25], [0, 0.1]], 0.05), { n: 24, r: 1 }); K.lathe(pipes, K.solid([[0, -2.6], [1.3, -2.6], [1.3, -1.95], [0, -1.95]], 0.1), { n: 24, r: 1 });
  }
  out.push(pipes.part('light_pipes', 'light_pipe'));

  // button pill: soft skin that follows the curve of the can, three raised signs, a pin behind each
  const pill = new Mesh(), worn = f.has('worn_buttons');
  pill.slab(move(K.pill(PILL.w - 0.3, PILL.h - 0.3, 12), 0, PILL.y), -WALL - 0.3, 0.7, 0.5).slab(move(K.pill(PILL.w + 1.6, PILL.h + 1.2, 12), 0, PILL.y), -WALL - 0.5, -WALL - 0.08, 0.15);
  for (const [k, sign] of [['volume_up', 'plus'], ['play', 'play'], ['volume_down', 'minus']]) {
    pill.setBasis([0, P.mounts[`switch_${k}`].at[1], 0.7]); K.emboss(pill, sign, 4.6, worn && k === 'volume_up' ? 0.08 : 0.5, 0.8);
  }
  pill.setBasis();
  if (worn) K.push(pill, (p) => (p[2] > 0 ? -0.7 * (1 - K.smooth(0.5, 4.4, Math.hypot(p[0], p[1] - 6))) : 0), () => 1.2);
  roll(pill, FRONT, () => 1.7);
  for (const k of ['volume_up', 'play', 'volume_down']) { const s = P.mounts[`switch_${k}`].at; pill.slab(move(circle(1.5, 28), 0, s[1]), s[2] + 0.1, 32, 0.15); }
  out.push(pill.part('button_rubber', 'rubber_black'));

  out.push(upright().slab(circle(21.8, 72), SEAT - 0.0, SEAT + 0.02, 0.005, { seg: 1 }).part('dust_cloth', 'speaker_cloth'));
  return out;
}

function buildDivider() {
  const m = upright(), { back, front, r } = DIVIDER, wells = screws('divider'), hole = 17.2, out = [];
  m.slab(circle(r, N), back, front, 0.25, { holes: [circle(hole, 96), move(roundRect(13, 6.4, 1, 6), 0, -26.8), ...[27, -27].map((x) => move(roundRect(3.6, 7.6, 1.2, 6), x, 0)), ...wells.map((s) => move(circle(2.2, 40), ...plan(s.at)))] });
  for (const s of wells) K.well(m, ...plan(s.at), 3, 2.18, 1, -14, s.at[1], front);
  K.lathe(m, K.profile([[17.6, -13.6, 0.3], [20.4, -13.6, 0.3], [20.4, back + 0.1], [17.6, back + 0.1]], 0.1), { n: 96, r: 19 }); // clamps the edge of the rubber roll
  K.lathe(m, K.profile([[hole, front - 0.1], [18.2, front - 0.1], [18.2, front + 0.9, 0.2], [hole, front + 0.9, 0.2]], 0.1), { n: 96, r: 18 });
  for (const a of [0.42, -0.42, Math.PI - 0.42, Math.PI + 0.42]) { const o = m.b, c = Math.cos(a), s = Math.sin(a); m.setBasis([25 * c, -13.1, 25 * s], [c, 0, s], [0, 1, 0], [-s, 0, c]).slab(roundRect(9.6, 1.3, 0.2, 2), -0.5, 0.5, 0.12, { seg: 2 }); m.b = o; }
  for (const c of P.clips) K.extrude(m, K.hookOutline(3.6, 0.9, 0.6), 4.6, [c.out[0] * 30.3, front, c.out[2] * 30.3], c.out, [0, 1, 0], 0.08);
  out.push(m.part('divider', 'black_abs'));
  const zs = (t) => { const q = K.clamp((t - 0.18) / 0.64); return [11.6 + 6.4 * t, back - 0.3 - 1.5 * Math.sin(Math.PI * q) ** 1.6]; };
  out.push(K.lathe(upright(), K.sheet(zs, 0.4, 26), { n: 96, r: 15 }).part('passive_surround', 'rubber_black'));
  out.push(K.lathe(upright(), K.solid([[0, -13.75], [9.4, -13.75, 0.2], [9.8, -13.4, 0.2], [12.4, -13.4, 0.2], [12.4, -13.05], [0, -13.05]], 0.05), { n: 88, r: 12 }).part('passive_plate', 'black_abs'));
  out.push(K.lathe(upright(), K.solid([[0, -12.75], [11.6, -12.75, 0.2], [11.6, -11.2, 0.2], [7, -11.2, 0.1], [7, -9.9, 0.2], [0, -9.9]], 0.05), { n: 72, r: 12 }).part('passive_weight', 'zinc_steel'));
  return out;
}

function buildDriver(f) {
  const ear = (a) => 22.5 + 5.3 * Math.exp(-((Math.asin(Math.sin(a)) / 0.15) ** 4)); // two lugs, left and right
  const drv = K.driver({
    r: 22.5, flange: polar(ear, 180), holes: [25, -25].map((x) => ({ x, y: 0, r: 1.1 })), open: 19.4, t: 0.9, depth: 13, windows: 4, web: 0.4, gasket: 0.5, tab: Math.PI / 2, coil: 9.6,
    roll: { h: 2.2, dir: 1, t: 0.45 }, cone: { r: 15.6, depth: 5.6, curve: 1.2 }, cap: { r: 10.6, h: 3, style: 'dome' }, magnet: { r: 17.5, h: 8.5, plate: 1.5, back: 2.4 },
    materials: { surround: 'rubber_black' },
  }, { tear: f.has('blown_driver') && { at: 4.2, len: 1.4 }, dent: f.has('blown_driver'), corroded: f.has('corrosion') });
  return K.place(drv, [0, DRIVER_Y, 0], K.FACE['+y']);
}

// ---------- lighter version for shelves and across the room: same silhouette, only the outside ----------
function buildFar(f) {
  const o = circle(R, 48), m = upright(), dots = upright(), marks = new Mesh(), seam = upright(), foot = upright(), pill = new Mesh(), g = circle(GRILLE_R, 48);
  m.loft(o, new Path(-1, FLOOR).arc('d', 0, FLOOR + 1, 2).line(0, SEAM).line(-0.5, SEAM)).cap(offset(o, -1), [], FLOOR, false);
  m.loft(o, new Path(-0.5, CAN).line(0, CAN).line(0, CURVE).arc('z', -9.3, TOP, 6)).cap(offset(o, -9.3), [g], TOP).loft(g, new Path(0, TOP).line(0, TOP - 0.2)).cap(g, [], TOP - 0.2);
  eachHole((x, y, r, k) => k < 9 && dots.cap(move(circle(r, 6), x, y), [], TOP - 0.16));
  seam.loft(o, new Path(-0.25, SEAM).line(-0.25, CAN));
  if (!f.has('missing_foot')) foot.loft(o, new Path(-1.8, FOOT).arc('d', -1.3, FOOT + 0.5, 1).line(-1.3, FLOOR)).cap(offset(o, -1.8), [], FOOT, false);
  pill.slab(move(K.pill(PILL.w - 0.3, PILL.h - 0.3, 4), 0, PILL.y), -0.5, 0.7, 0.5, { seg: 2 });
  for (const [y, sign] of [[18, 'plus'], [6, 'play'], [-6, 'minus']]) for (const q of K.symbol(sign, 4.6, 0.8)) pill.loft(move(q, 0, y), new Path(0, 0.6).line(0, 1.2)).cap(move(q, 0, y), [], 1.2);
  const M = P.mounts;
  for (const [p, w, h] of [[M.switch_cap, 6.2, 2.9], [M.card_slot, 12.6, 2], [M.audio_jack, 6, 6], [M.charge_port, 8.8, 3.8]]) marks.cap(move(roundRect(w, h, Math.min(w, h) / 2.2, 4), along(p), p.at[1]), [], 0.05);
  const out = [m.part('case', 'metal_look_abs'), dots.part('grille_holes', 'speaker_cloth'), seam.part('seam_ring', 'accent_abs'), roll(pill, FRONT, () => 4).part('button_rubber', 'rubber_black'), roll(marks, REAR, () => 4).part('gaps', 'crack_dark')];
  return f.has('missing_foot') ? out : [...out, foot.part('foot', 'rubber_black')];
}

/** options.faults: any of Object.keys(parts.faults). options.colour: key of parts.colours. options.far: light version for a distance. */
export function buildLoudbarPint({ faults = [], colour = 'coal', far = false } = {}) {
  const name = names.companies.hanker.devices.loudbarPint.name, f = new Set(faults), rust = f.has('corrosion');
  for (const k of f) if (!P.faults[k]) throw new Error(`Loudbar Pint has no fault ${k}`);
  if (far) return { name, parts: K.tinted(buildFar(f), P.colours[colour]) };
  const out = [buildCase(), buildGrille(), ...buildBase(f), ...buildSmall(f), ...buildDivider(), ...buildDriver(f)];
  for (const s of P.screws) if (!(f.has('missing_screw') && s.name === 'screw_base_2')) out.push(K.screwPart(s, { rust, stripped: f.has('botched') && s.name === 'screw_base_1' ? 0.85 : 0 }));
  if (f.has('port_dirt')) out.push(portLint());
  if (f.has('botched')) {
    const m = new Mesh();
    [[-0.62, 1.6], [-0.5, 2.3], [-0.36, 2.6], [-0.2, 1.7], [0.55, 2], [0.68, 1.4]].forEach(([d, w], i) => K.blob(m, [R * Math.sin(d), SEAM + 0.2, R * Math.cos(d)], [w * Math.cos(d), 0.7, 0.35 + w * Math.abs(Math.sin(d))], i + 2, 0.3, 20));
    out.push(m.part('old_glue', 'old_glue'));
  }
  return { name, parts: K.tinted(out, P.colours[colour]) };
}
function portLint() {
  const m = new Mesh(), port = P.mounts.charge_port, x = along(port), y = port.at[1];
  K.blob(m, [x + 1, y, -2], [2.9, 1.3, 1.5], 4, 0.3, 24); K.blob(m, [x - 2.2, y - 0.2, -2.4], [1.5, 1.1, 1.2], 9, 0.3, 20);
  for (let i = 0; i < 44; i++) { const r = (k) => K.noise(i * 3.71 + k * 1.93, k * 7.7); K.tube(m, Array.from({ length: 4 }, (_, k) => [x + r(1) * 3.4 + r(k + 2) * 2.2, y + r(3) * 1.1 + r(k + 20) * 0.9, -1.8 + k * 0.35 + r(k + 9) * 0.9]), 0.05, { n: 5, steps: 4 }); }
  return roll(m, REAR).part('port_lint', 'lint');
}
