// MehDay Square Loop: shell, buttons, wrist loop, plugs, screws, brackets, foam and driver. Sizes: squareLoop.parts.js.
// Boards, battery and wires come from the boards and components modeller and sit on parts.mounts.
import { Mesh, Path, roundRect, circle, offset, move } from '../geometry.js';
import { names } from '../../data/names.js';
import { parts as P } from './squareLoop.parts.js';
import * as K from './audio-kit.js';

const W = P.sizeMm.w, WALL = 1.8, R = 12, SEG = 20;
const REAR = -17.5, SEAT = -15.5, FRONT = 16.5, INNER = 14.5, PANEL = 16;  // the corners rise 1 mm above FRONT
const outline = roundRect(W, W, R, SEG, 0.35);
const BUTTON_Z = 1, BUTTON = { w: 6.2, d: 4.8, r: 1.3, gap: 0.14 };
const BUTTONS = [['power', 'power'], ['volume_down', 'minus'], ['play', 'play'], ['volume_up', 'plus']].map(([k, sign]) => ({ name: `button_${k}`, sign, x: P.mounts[`switch_${k}`].at[0] }));
const PORT = P.mounts.charge_port, LED = P.mounts.status_led.at, MIC = P.mounts.microphone.at;
const SLOT = { y: [18.2, 6.8], w: 3.6, h: 9 }; // the wrist loop goes round the bar between these two slots
const GRILLE = 26;                             // half size of the field of dashes

const SIDES = [ // the straight run after corner i of the outline: t = direction of travel, n = outward
  { name: 'top', o: [0, W / 2, 0], t: [-1, 0, 0], n: [0, 1, 0] }, { name: 'left', o: [-W / 2, 0, 0], t: [0, -1, 0], n: [-1, 0, 0] },
  { name: 'bottom', o: [0, -W / 2, 0], t: [1, 0, 0], n: [0, -1, 0] }, { name: 'right', o: [W / 2, 0, 0], t: [0, 1, 0], n: [1, 0, 0] },
];
const wallHoles = {
  top: [
    ...BUTTONS.map((b) => move(roundRect(BUTTON.w + 2 * BUTTON.gap, BUTTON.d + 2 * BUTTON.gap, BUTTON.r, 8), -b.x, BUTTON_Z)),
    move(roundRect(...PORT.opening, 1.1, 8), -PORT.at[0], PORT.at[2]),
    move(circle(1.05, 28), -LED[0], LED[2]), move(circle(0.5, 20), -MIC[0], MIC[2]),
  ],
  left: SLOT.y.map((y) => move(K.pill(SLOT.w, SLOT.h, 12), -y, BUTTON_Z)),
  bottom: [], right: [],
};

// corners of the front lift by 1 mm: our own look
const raise = ([x, y, z]) => [0, 0, K.smooth(42, 50.5, Math.hypot(x, y)) * K.smooth(6, 15, z)];

function buildBody(f) {
  const m = new Mesh(), n = SEG + 1, E = 0.35;
  const outTop = new Path(0, 11).line(0, 13).arc('z', -3.5, FRONT, 10), outLow = new Path(-0.4, REAR).arc('d', 0, REAR + 0.4, 4).line(0, -14);
  const inTop = new Path(-3.5, INNER).arc('d', -WALL, INNER - 1.7, 5).line(-WALL, 11), inLow = new Path(-WALL, -14).line(-WALL, SEAT).line(-WALL + 0.7, SEAT).line(-WALL + 0.7, REAR + 0.2).arc('z', -WALL + 0.9, REAR, 2).line(-0.4, REAR);
  const mid = [new Path(0, -14).line(0, 11), new Path(-WALL, 11).line(-WALL, -14)];
  for (const p of [outTop, outLow, inTop, inLow]) m.loft(outline, p);
  let s0 = 0;
  SIDES.forEach((side, i) => {
    const corner = outline.slice(i * n, (i + 1) * n), next = outline[((i + 1) * n) % outline.length], last = corner.at(-1);
    for (const p of mid) m.loft(corner, p, { open: true, s0 });
    for (let k = 1; k < n; k++) s0 += Math.hypot(corner[k].x - corner[k - 1].x, corner[k].y - corner[k - 1].y);
    const along = (p) => (p.x - side.o[0]) * side.t[0] + (p.y - side.o[1]) * side.t[1], a = along(last), b = along(next), holes = wallHoles[side.name];
    const rect = [[a, -14], [b, -14], [b, 11], [a, 11]].map(([x, y]) => ({ x, y })), uv = (x, y) => [(s0 + x - a) / 64, (y + 17) / 64], open = holes.map((h) => offset(h, E));
    m.setBasis(side.o, side.t, [0, 0, 1], side.n).cap(rect, open, 0, true, uv).cap(rect, open, -WALL, false, uv);
    for (const h of holes) m.loft(h, new Path(E, 0).arc('d', 0, -E, 4).line(0, E - WALL).arc('z', E, -WALL, 3));
    m.setBasis(); s0 += b - a;
  });

  // front: sunk square panel with rows of short dashes, every dash a real hole
  const edge = offset(outline, -3.5), panel = roundRect(57, 57, 5, 10), rows = 20, step = 2 * GRILLE / rows, lines = [], holes = [];
  for (let j = 0; j <= rows; j++) lines.push([-GRILLE, GRILLE].map((x) => ({ x, y: -GRILLE + j * step })));
  for (let j = 0; j < rows; j++) {
    const y = -GRILLE + (j + 0.5) * step, dash = (x, w) => move(roundRect(w, 1.25, 0.6, 4), x, y);
    holes.push(j % 2 ? [dash(-24.65, 1.7), ...Array.from({ length: 9 }, (_, i) => dash((i - 4) * 5.2, 4.1)), dash(24.65, 1.7)] : Array.from({ length: 10 }, (_, i) => dash((i - 4.5) * 5.2, 4.1)));
  }
  const { pieces, loop } = K.rowsOf(lines, holes);
  m.cap(edge, [offset(panel, 0.3)], FRONT).loft(panel, new Path(0.3, FRONT).arc('d', 0, FRONT - 0.3, 3).line(0, PANEL + 0.2).arc('z', -0.2, PANEL, 2));
  m.cap(offset(panel, -0.2), [loop], PANEL);
  m.cap(offset(outline, -3.5), [loop], INNER, false);
  K.perforate(m, pieces, INNER, PANEL);

  // inside: screw towers, driver ring, board rails, ribs that stiffen the towers
  for (const s of P.screws.slice(0, 4)) {
    K.boss(m, s.at[0], s.at[1], 3.2, 0.62, INNER + 0.3, s.at[2] + 1.35, 0);
    for (const [dx, dy] of [[Math.sign(s.at[0]) * 4.2, 0], [0, Math.sign(s.at[1]) * 4.2]]) K.block(m, [s.at[0] + dx, s.at[1] + dy, 3.3], [dx ? 5.2 : 1, dy ? 5.2 : 1, 23]);
  }
  K.lathe(m, K.profile([[20.3, 11.9, 0.3], [21.5, 11.9, 0.3], [21.5, INNER - 0.1], [20.3, INNER - 0.1]]), { n: 96, r: 21 });
  const b = P.mounts.main_board;
  for (const x of [-1, 1]) {
    for (const y of [b.at[1] + 0.62, b.at[1] - 1.62]) K.block(m, [x * (b.size[0] / 2 - 0.2), y, 4.4], [2, 1, 20.8]);
    K.block(m, [x * (b.size[0] / 2 - 0.2), b.at[1] - 0.5, 13.3], [2, 2.4, 2.8]);
  }
  for (const x of [-12, 12]) K.block(m, [x, -W / 2 + WALL + 0.8, 4], [1.2, 2.2, 21.5]); // stiffeners on the bottom wall

  K.bend(m, raise, ([x, y, z]) => 3.4 + 1.3 * Math.max(0, 43 - Math.hypot(x, y)) + 1.3 * Math.max(0, 6 - z));
  if (f.has('bad_port')) K.gouge(m, [[PORT.at[0] + 4.7, 39.75, 2.0, 1.9, 0.8], [PORT.at[0] + 4.6, 39.75, -0.4, 1.4, 0.6], [PORT.at[0] - 4.5, 39.75, 2.2, 1.3, 0.45]]);
  if (f.has('botched')) K.gouge(m, [[-9, -39.6, REAR, 1.5, 0.55], [-5.2, -39.7, REAR, 1.9, 0.8], [0.5, -39.7, REAR, 1.2, 0.5], [39.7, 12, REAR, 1.7, 0.7], [39.7, 16.5, REAR, 1.3, 0.45]]);
  if (!f.has('cracked_shell')) return [m.part('body', 'matte_abs')];
  const dark = K.crack(m, { view: (p) => (p[0] > W / 2 - WALL - 0.3 ? [p[1], p[2]] : null), line: K.jag([[-4, REAR - 0.5], [-7, -9], [-3, -1], [-5.5, 7], [-1, 12]], 1.5, 0.5, 2), width: 0.5, depth: 0.75, lip: 0.22 });
  return [m.part('body', 'matte_abs'), dark.part('body_crack', 'crack_dark')];
}

// ---------- back plate ----------
const bulge = ([x, y]) => [0, 0, -2.6 * (1 - Math.min(1, (x * y) ** 2 / 930 ** 2)) * (1 - 0.5 * (Math.max(Math.abs(x), Math.abs(y)) / 39) ** 4)];

function buildBack(f) {
  const m = new Mesh(), rim = offset(outline, -WALL + 0.55), wells = P.screws.slice(0, 4), rw = 3.65;
  m.slab(rim, REAR, SEAT, 0.35, { holes: wells.map((s) => move(circle(rw, 56), ...s.at)) });
  const lip = offset(outline, -WALL - 0.12);
  m.slab(lip, SEAT - 0.3, SEAT + 2, 0.25, { holes: [offset(lip, -1.2)] });
  for (const s of wells) K.well(m, s.at[0], s.at[1], 4.6, rw + 0.02, 0.95, SEAT - 0.3, s.at[2], s.at[2] + 1.3);
  for (const a of [-14, 14]) for (const [x, y, w, h] of [[a, 37.75, 0.8, 0.4], [a, -37.75, 0.8, 0.4], [37.75, a, 0.4, 0.8], [-37.75, a, 0.4, 0.8]]) K.block(m, [x, y, SEAT + 0.85], [w, h, 1.8], 0.15, 0.1); // crush ribs
  for (const s of P.screws.slice(4)) K.boss(m, s.at[0], s.at[1], 1.7, 0.38, SEAT - 0.3, s.at[2] - 0.8, s.at[2] - 3.4, 0.12, 28);
  for (const y of [-16, 16]) K.block(m, [0, y, SEAT + 0.6], [30, 1, 1.8]); // ribs that locate the pouch
  if (f.has('swollen_battery')) K.bend(m, bulge, ([x, y]) => (Math.max(Math.abs(x), Math.abs(y)) < 28 || Math.min(Math.abs(x), Math.abs(y)) < 24 ? 4 : 5));
  if (f.has('botched')) K.gouge(m, [[-7, -38.3, REAR, 1.6, 0.5], [-1.5, -38.4, REAR, 1.9, 0.65], [38.3, 14, REAR, 1.5, 0.5]]);
  if (!f.has('cracked_shell')) return [m.part('back_plate', 'matte_abs')];
  const dark = K.crack(m, { view: (p) => (p[2] < SEAT + 0.1 ? [p[0], p[1]] : null), line: K.jag([[39.5, -17], [34, -19], [31, -23], [29.8, -26.6]], 1.4, 0.5, 5), width: 0.4, depth: 0.42, lip: 0.18 });
  return [m.part('back_plate', 'matte_abs'), dark.part('back_plate_crack', 'crack_dark')];
}

// round push-in plug: domed top, hollow skirt with three grip ribs
function plugCap(s) {
  const m = new Mesh(), r = 3.5, top = 0;
  K.lathe(m, K.solid([[0, -0.9], [r - 0.7, -0.9, 0.1], [r - 0.7, -2.6, 0.15], [r, -2.6, 0.25], [r, top, 0.35], [0, top]], 0, 4), { n: 56, r });
  for (let k = 0; k < 3; k++) { const a = k / 3 * 2 * Math.PI + 0.5; K.lathe(m, K.profile([[0.02, -2.2], [0.28, -2.2], [0.28, -0.6], [0.02, -0.6]], 0.06), { n: 10, r: 0.3, cx: r * Math.cos(a), cy: r * Math.sin(a) }); }
  return m.part(s.hiddenUnder, 'matte_abs', { origin: [0, 0, 0], position: [s.at[0], s.at[1], REAR + 0.12], rotation: K.FACE['-z'] });
}

// ---------- small parts ----------
function buildButtons() {
  const y = W / 2, out = [], web = new Mesh();
  for (const b of BUTTONS) {
    const o = roundRect(BUTTON.w, BUTTON.d, BUTTON.r - 0.1, 8), m = new Mesh();
    m.loft(o, new Path(0, -WALL - 0.2).line(0, 0.05).arc('z', -0.45, 0.5, 6)).cap(offset(o, -0.45), [], 0.5).cap(o, [], -WALL - 0.2, false);
    m.slab(roundRect(BUTTON.w + 0.9, BUTTON.d + 1.6, 1.2, 6), -WALL - 0.95, -WALL - 0.12, 0.15);
    m.slab(circle(1.2, 32), -(y - P.mounts.switch_power.at[1]) + 0.1, -WALL - 0.7, 0.15);
    m.setBasis([0, 0, 0.5]); K.emboss(m, b.sign, 2.5, 0.22, 0.42); m.setBasis();
    out.push(m.part(b.name, 'matte_abs', { origin: [0, 0, 0], position: [b.x, y, BUTTON_Z], rotation: K.FACE['+y'] }));
  }
  // thin moulded strip that joins the caps, with a bend in each gap so every button moves alone
  for (let i = 0; i < 3; i++) {
    const x0 = BUTTONS[i].x + BUTTON.w / 2 + 0.2, x1 = BUTTONS[i + 1].x - BUTTON.w / 2 - 0.2, F = K.curveFrames([[x0, 0], [(x0 + x1) / 2, -0.3], [x1, 0]], 8);
    K.sweep(web, F, K.profile([[-0.11, -1.4], [0.11, -1.4], [0.11, 1.4], [-0.11, 1.4]], 0.05));
  }
  out.push(web.part('button_web', 'matte_abs', { origin: [0, 0, 0], position: [0, y - WALL - 0.55, BUTTON_Z] }));
  out.push(K.lathe(new Mesh(), K.solid([[0, -4.4], [0.95, -4.4], [0.95, -2.0], [1.4, -2.0], [1.4, -1.85], [0.95, -1.85], [0.95, 0.05, 0.3], [0, 0.05]], 0.05), { n: 32, r: 1 })
    .part('light_pipe', 'light_pipe', { origin: [0, 0, 0], position: [LED[0], y, LED[2]], rotation: K.FACE['+y'] }));
  return out;
}

function buildLoop(steps = 7) {
  // one strap: starts under the stud, makes the wrist loop, comes back over the stud, goes in one slot, round the bar, out of the other
  const [y1, y0] = SLOT.y, X = -W / 2, mid = (y1 + y0) / 2, T = 1.9;
  const curve = K.curveFrames([
    [X - 6.2, mid - 0.95], [X - 9, mid - 0.95], [X - 13, mid - 1.8], [X - 20, mid - 8], [X - 24, mid - 22], [X - 23.5, mid - 40], [X - 28.5, mid - 53], [X - 38, mid - 52.5], [X - 42, mid - 41], [X - 38, mid - 22], [X - 29, mid - 6], [X - 20, mid + 0.6],
    [X - 13, mid + 1.4], [X - 9, mid + 1.0], [X - 6.2, mid + 1.15], [X - 2.6, y1 - 0.9], [X + 0.6, y1], [X + 3.4, y1 - 1.6], [X + 4.1, mid], [X + 3.4, y0 + 1.6], [X + 0.6, y0], [X - 2.6, y0 + 0.7], [X - 6.2, mid - 2.95], [X - 9.4, mid - 2.95],
  ], steps);
  const strap = K.sweep(new Mesh(), curve, K.profile([[-T / 2, -3.5], [T / 2, -3.5], [T / 2, 3.5], [-T / 2, 3.5]], 0.6, steps > 2 ? 4 : 1));
  const stud = new Mesh(), cap = (z, s) => K.solid(s > 0 ? [[0, z - 0.4], [2.7, z - 0.4, 0.2], [2.7, z + 0.4, 0.35], [1.6, z + 0.85, 0.8], [0, z + 0.85]] : [[0, z - 0.85], [1.6, z - 0.85, 0.8], [2.7, z - 0.4, 0.35], [2.7, z + 0.4, 0.2], [0, z + 0.4]], 0, 5);
  K.lathe(stud, cap(2.5, 1), { n: steps * 7, r: 2.7 }); K.lathe(stud, cap(-4.3, -1), { n: steps * 7, r: 2.7 });
  K.lathe(stud, K.solid([[0, -4.2], [1.1, -4.2], [1.1, 2.4], [0, 2.4]]), { n: 24, r: 1.1 });
  return [strap.part('wrist_loop', 'soft_rubber', { origin: [0, 0, 0], position: [0, 0, BUTTON_Z] }), stud.part('loop_stud', 'steel_polished', { origin: [0, 0, 0], position: [X - 7.8, mid, BUTTON_Z], rotation: K.FACE['+y'] })];
}

function buildInside(f) {
  const parts = [], swell = f.has('swollen_battery'), lift = (x, y) => (swell ? bulge([x, y])[2] : 0);
  // Z-shaped brackets over the short edges of the pouch
  for (const [side, s] of [['left', -1], ['right', 1]]) {
    const screw = P.screws.find((q) => q.name === `screw_battery_${side}`), m = new Mesh(), z = -1.1;
    m.slab(move(roundRect(5, 7, 1.2, 6), 0.4, 0), z, 0, 0.15, { holes: [circle(0.62, 24)] });
    K.extrude(m, K.poly([[-1.2, -0.9], [-1.2, 2.15], [-6, 2.15], [-6, 3.05], [-0.25, 3.05], [-0.25, -0.9]].reverse(), 0.2, 3), 7, [0, 0, 0], [1, 0, 0], [0, 0, 1], 0.15);
    parts.push(m.part(`battery_bracket_${side}`, 'black_abs', { origin: [0, 0, 0], position: [screw.at[0], 0, screw.at[2] + lift(24.6, 0)], rotation: s > 0 ? K.FACE['+z'] : [0, 0, Math.PI] }));
  }
  // closed-cell foam between battery and magnet: pressed in where the magnet sits
  const foam = new Mesh().slab(roundRect(27, 27, 1.2, 6), 0, 6.9 + (swell ? -2 : 0), 0.35);
  K.push(foam, (p) => (p[2] > 3 ? -0.35 * (1 - K.smooth(9, 13, Math.hypot(p[0], p[1]))) : 0) + 0.06 * K.noise(p[0] * 0.9, p[1] * 0.9, p[2] * 0.9), () => 3);
  parts.push(foam.part('foam_pad', 'foam_black', { origin: [0, 0, 0], position: [0, 0, -9.45 + (swell ? 1 : 0)] }));

  parts.push(new Mesh().slab(roundRect(54, 54, 3, 6), INNER - 0.18, INNER - 0.02, 0.05).part('dust_cloth', 'speaker_cloth', { origin: [0, 0, INNER] }));
  const zd = INNER - 0.18 - 0.5;
  const drv = K.driver({
    r: 20, open: 17.4, depth: 8.6, windows: 4, web: 0.5, gasket: 0.5, tab: Math.PI / 2, coil: 6.6,
    roll: { h: 1.7, dir: 1, t: 0.4 }, cone: { r: 14.6, depth: 4.6, curve: 1.15, ribs: 0 }, cap: { r: 7.6, h: 2.3, style: 'dome' }, magnet: { r: 16, h: 5, plate: 1.2, back: 1.6 },
    materials: { cap: 'paper_cone' },
  }, { tear: f.has('blown_driver') && { at: 3.5, len: 1.4 }, dent: f.has('blown_driver'), corroded: f.has('corrosion') });
  parts.push(...K.place(drv, [0, 0, zd]));
  // printed mark on the back of the magnet (4 ohms, 3 W)
  parts.push(new Mesh().slab(circle(9, 48), 0, 0.08, 0.02, { uv: K.unitUV(18, 18), seg: 1 }).part('driver_label', 'label_driver_4r3w', { origin: [0, 0, 0], position: [0, 0, zd + drv.back - 0.01], rotation: K.FACE['-z'] }));
  // hand-laid glue bead around the basket
  const bead = K.lathe(new Mesh(), K.profile([[19.7, 11.7, 0.5], [21.0, 11.7, 0.8], [21.0, 13.6], [19.7, 13.6]], 0.2, 4), { n: 120, r: 20 });
  K.push(bead, (p) => { const a = Math.atan2(p[1], p[0]); return p[2] < 13 ? 0.35 * K.noise(Math.cos(a) * 6 + 9, Math.sin(a) * 6, p[2] * 0.6) : 0; });
  parts.push(bead.part('driver_glue', 'clear_glue', { origin: [0, 0, 0] }));
  return parts;
}

// ---------- lighter version for shelves and across the room: same silhouette, only the outside ----------
function buildFar(f) {
  const o = roundRect(W, W, R, 8, 0.35), m = new Mesh(), panel = roundRect(57, 57, 5, 4), dots = new Mesh(), out = [];
  m.loft(o, new Path(-0.4, REAR).arc('d', 0, REAR + 0.4, 1).line(0, 11).line(0, 13).arc('z', -3.5, FRONT, 4)).cap(offset(o, -0.4), [], REAR, false);
  m.cap(offset(o, -3.5), [panel], FRONT).loft(panel, new Path(0, FRONT).line(0, PANEL)).cap(panel, [], PANEL);
  K.bend(m, (p) => (p[2] < REAR + 1 && f.has('swollen_battery') ? bulge(p) : raise(p)));
  for (let j = 0; j < 20; j++) for (let i = 0; i < 10 - (j % 2); i++) dots.cap(move(roundRect(4.1, 1.25, 0.6, 2), (i - (j % 2 ? 4 : 4.5)) * 5.2, -GRILLE + (j + 0.5) * 2 * GRILLE / 20), [], PANEL + 0.04);
  out.push(m.part('body', 'matte_abs'), dots.part('grille_holes', 'speaker_cloth'));
  const caps = new Mesh(), marks = new Mesh();
  for (const b of BUTTONS) {
    const c = roundRect(BUTTON.w, BUTTON.d, 1.2, 4);
    caps.setBasis([b.x, W / 2, BUTTON_Z], [1, 0, 0], [0, 0, -1], [0, 1, 0]).loft(c, new Path(0, -0.1).line(0, 0.2).line(-0.35, 0.5)).cap(offset(c, -0.35), [], 0.5);
    marks.setBasis(...caps.b).cap(offset(c, 0.25), [c], 0.03); // the dark gap around the cap
  }
  for (const s of P.screws.slice(0, 4)) { const c = circle(3.55, 16); marks.setBasis([s.at[0], s.at[1], REAR - 0.03], [-1, 0, 0], [0, 1, 0], [0, 0, -1]).cap(c, [offset(c, -0.3)], 0); }
  marks.setBasis([PORT.at[0], W / 2 + 0.03, PORT.at[2]], [1, 0, 0], [0, 0, -1], [0, 1, 0]).cap(roundRect(...PORT.opening, 1, 2), [], 0);
  return [...out, caps.setBasis().part('buttons', 'matte_abs'), marks.setBasis().part('gaps', 'crack_dark'), ...buildLoop(2)];
}

/** options.faults: any of Object.keys(parts.faults). options.colour: key of parts.colours. options.far: light version for a distance. */
export function buildSquareLoop({ faults = [], colour = 'oat', far = false } = {}) {
  const name = names.companies.mehday.devices.squareLoop.name;
  if (far) return { name, parts: K.tinted(buildFar(new Set(faults)), P.colours[colour]) };
  const f = new Set(faults), rust = f.has('corrosion'), out = [...buildBody(f), ...buildBack(f), ...buildButtons(), ...buildLoop(), ...buildInside(f)];
  for (const k of f) if (!P.faults[k]) throw new Error(`Square Loop has no fault ${k}`);
  const lift = f.has('swollen_battery') ? bulge([24.6, 0])[2] : 0;
  for (const [i, s] of P.screws.entries()) {
    if (f.has('missing_screw') && s.name === 'screw_back_br') continue;
    const q = i > 3 ? { ...s, at: [s.at[0], s.at[1], s.at[2] + lift] } : s;
    out.push(K.screwPart(q, { rust, stripped: f.has('botched') && s.name === 'screw_back_tr' ? 0.85 : 0 }));
    if (i < 4) out.push(plugCap(s));
  }
  out.push(new Mesh().slab(roundRect(34, 15, 1, 4), 0, 0.07, 0.02, { uv: K.unitUV(34, 15), seg: 1 }).part('rating_label', 'label_mehday_sl1', { origin: [0, 0, 0], position: [0, 14, REAR + 0.01 + (f.has('swollen_battery') ? bulge([0, 14])[2] : 0)], rotation: K.FACE['-z'] }));
  if (f.has('port_dirt')) {
    const m = new Mesh(), [x, , z] = PORT.at;
    K.blob(m, [x + 1, 37.6, z + 0.1], [2.9, 1.5, 1.3], 4, 0.3, 24); K.blob(m, [x - 2.2, 37.2, z - 0.2], [1.5, 1.2, 1.1], 9, 0.3, 20);
    for (let i = 0; i < 44; i++) { const r = (k) => K.noise(i * 3.71 + k * 1.93, k * 7.7); K.tube(m, Array.from({ length: 4 }, (_, k) => [x + r(1) * 3.4 + r(k + 2) * 2.2, 37.6 + k * 0.35 + r(k + 9) * 0.9, z + r(3) * 1.1 + r(k + 20) * 0.9]), 0.05, { n: 5, steps: 4 }); }
    out.push(m.part('port_lint', 'lint'));
  }
  if (f.has('botched')) {
    const m = new Mesh();
    [[-12, 1.6], [-8.5, 2.2], [-3, 2.6], [2, 1.5], [6, 1.9]].forEach(([x, w], i) => K.blob(m, [x, -38.55, REAR - 0.05], [w, 0.75, 0.42], i + 2, 0.3, 20));
    out.push(m.part('old_glue', 'old_glue'));
  }
  return { name, parts: K.tinted(out, P.colours[colour]) };
}
