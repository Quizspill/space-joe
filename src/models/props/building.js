// Fixed building parts shared by the garage, the house and the street: wall faces, doors, windows, mouldings, outlets, switches.
// Millimetres. Wall parts are built in wall space: x along the wall, y up, z = 0 on the wall face, +z into the room.
import { Path, circle, offset, move } from '../geometry.js';
import { FLAT, bar, box, face01, fillet, hole, mitre, plate, profile, rect, solid, tube, turn } from './kit.js';

const LAP = 50; // walls and ceilings run on behind each other, or sunlight leaks in along the corners

/** Flat wall face with openings. Openings that touch the floor cut into its lower edge. */
export function wallFace(m, length, height, openings = []) {
  const doors = openings.filter((o) => o.y[0] <= 0).sort((a, b) => a.x[0] - b.x[0]), windows = openings.filter((o) => o.y[0] > 0);
  const pts = [[-LAP, 0], ...doors.flatMap(({ x: [a, b], y: [, h] }) => [[a, 0], [a, h], [b, h], [b, 0]]), [length + LAP, 0], [length + LAP, height + LAP], [-LAP, height + LAP]];
  return m.cap(pts.map(([x, y]) => ({ x, y })), windows.map((o) => hole(...o.x, ...o.y)), 0);
}

const SIDES = (x, z, y) => ({ // each wall seen from inside the room, left to right
  z0: { o: [x[0], y, z[0]], X: [1, 0, 0], Z: [0, 0, 1], len: x[1] - x[0], at: (a) => a - x[0] },
  x1: { o: [x[1], y, z[0]], X: [0, 0, 1], Z: [-1, 0, 0], len: z[1] - z[0], at: (a) => a - z[0] },
  z1: { o: [x[1], y, z[1]], X: [-1, 0, 0], Z: [0, 0, -1], len: x[1] - x[0], at: (a) => x[1] - a },
  x0: { o: [x[0], y, z[1]], X: [0, 0, -1], Z: [1, 0, 0], len: z[1] - z[0], at: (a) => z[1] - a },
});
const TURN = { z0: 0, x1: -Math.PI / 2, z1: Math.PI, x0: Math.PI / 2 };
/** Where wall parts go: side of the room, a = position along the world axis (mm), y = height, out = distance from the wall. */
export function onWall(room, side, a, y = 0, out = 0) {
  const { x, z, y: floor } = room, at = { z0: [a, z[0] + out], x1: [x[1] - out, a], z1: [a, z[1] - out], x0: [x[0] + out, a] }[side];
  return { at: [at[0] / 1000, (floor + y) / 1000, at[1] / 1000], turn: TURN[side] };
}

const SKIRTING = profile([[0, 0], [13, 0], [13, 74, 4], [9, 80, 3], [7, 90, 3], [0, 90]], { closed: true });
const CASING = profile([[4, 0], [70, 0], [70, 18, 2], [58, 18, 3], [50, 13, 4], [20, 12, 4], [12, 9, 3], [4, 9, 2]], { closed: true });

/**
 * Walls, floor, ceiling and skirting of a box-shaped room. room = { x, z, y (floor), h }, openings = [{ side, a: [from, to] world mm, y: [from, to] }].
 * walls = { side: material } (or one material for all).
 */
export function roomShell(room, openings, { walls, floor, ceiling, skirting = 'trim_paint', floorHoles = [] }) {
  const { x, z, y, h } = room, sides = SIDES(x, z, y), parts = [], loop = [];
  for (const [side, s] of Object.entries(sides)) {
    const cuts = openings.filter((o) => o.side === side).map((o) => ({ x: o.a.map(s.at).sort((a, b) => a - b), y: o.y }));
    const material = typeof walls === 'string' ? walls : walls[side];
    if (material) parts.push(solid(`wall_${side}`, material, (m) => wallFace(m.setBasis(s.o, s.X, [0, 1, 0], s.Z), s.len, h, cuts)));
    loop.push({ s, gaps: cuts.filter((c) => c.y[0] <= 0).map((c) => [c.x[0] - 71, c.x[1] + 71]).sort((a, b) => a[0] - b[0]) });
  }
  const outer = hole(x[0], x[1], -z[1], -z[0]), lid = hole(x[0] - LAP, x[1] + LAP, -z[1] - LAP, LAP - z[0]);
  if (floor) parts.push(solid('floor', floor, (m) => m.setBasis([0, y, 0], ...FLAT).cap(outer, floorHoles, 0)));
  if (ceiling) parts.push(solid('ceiling', ceiling, (m) => m.setBasis([0, y + h, 0], ...FLAT).cap(lid, [], 0, false)));
  if (skirting) parts.push(solid('skirting', skirting, (m) => {
    const runs = [[]], pt = (s, t) => [s.o[0] + s.X[0] * t, -(s.o[2] + s.X[2] * t)];
    for (const { s, gaps } of loop) { runs.at(-1).push(pt(s, 0)); for (const [a, b] of gaps) { runs.at(-1).push(pt(s, a)); runs.push([pt(s, b)]); } }
    if (runs.length > 1) runs[0] = [...runs.pop(), ...runs[0]]; // the last run continues into the first
    m.setBasis([0, y, 0], ...FLAT);
    for (const r of runs) mitre(m, r.filter((p, i) => !i || Math.hypot(p[0] - r[i - 1][0], p[1] - r[i - 1][1]) > 1), SKIRTING, { closed: runs.length === 1 && gaps0(loop) });
  }));
  return parts;
}
const gaps0 = (loop) => loop.every((l) => !l.gaps.length);

/** Face at z with recessed panels; panels = [x0, x1, y0, y1], edge = moulding [inward (negative), depth, fillet] from the face to the field. */
export function panelFace(m, x0, x1, y0, y1, z, panels, edge) {
  panels = panels.map(([a, b, c, d], i) => [a, b, c + i * 0.02, d + i * 0.02]); // panels at exactly one height confuse the face filler
  m.cap(hole(x0, x1, y0, y1), panels.map((p) => hole(...p)), z);
  const [o, X, Y, Z] = m.b, last = edge.at(-1);
  m.setBasis(o.map((v, k) => v + Z[k] * z), X, Y, Z);
  for (const [a, b, c, d] of panels) {
    mitre(m, rect(a, b, c, d), profile([[0, 0], ...edge]), { ends: false });
    m.cap(hole(a - last[0], b + last[0], c - last[0], d + last[0]), [], last[1]);
  }
  return m.setBasis(o, X, Y, Z);
}
/** Panelled slab: front face on +z, plain or panelled back. */
export function panelSlab(m, x0, x1, y0, y1, t, panels, edge, { back = true, e = 2 } = {}) {
  const [o, X, Y, Z] = m.b;
  mitre(m, rect(x0, x1, y0, y1), profile([[-e, -t / 2], [0, e - t / 2], [0, t / 2 - e], [-e, t / 2]], { seg: 2 }), { ends: false });
  panelFace(m, x0 + e, x1 - e, y0 + e, y1 - e, t / 2, panels, edge);
  m.setBasis(o, X.map((v) => -v), Y, Z.map((v) => -v));
  panelFace(m, -x1 + e, -x0 - e, y0 + e, y1 - e, t / 2, back ? panels.map(([a, b, c, d]) => [-b, -a, c, d]) : [], edge);
  return m.setBasis(o, X, Y, Z);
}
export const RAISED = [[-3, -4, 3], [-9, -9, 4], [-26, -9, 3], [-44, -3, 5], [-46, -3]];

function doorKnob(m, x, y, t) {
  for (const s of [1, -1]) {
    m.setBasis([x, y, s * t / 2], [s, 0, 0], [0, 1, 0], [0, 0, s]);
    turn(m, [[0, 0], [32, 0], [32, 3, 2], [27, 8, 4], [13, 10, 3], [10, 24, 6], [14, 32, 6], [26, 40, 10], [27, 54, 11], [16, 64, 9], [0, 65]], 32);
  }
  return m.setBasis();
}

/**
 * Door set for an opening w x h (inside the jambs) in a wall of the given depth. Wall space, x = 0 in the middle of the opening.
 * The leaf closes flush with the +z side and swings into +z. Every moving part has its zero on the hinge line, so
 * adding an angle to rotation[1] opens it. hinge = 'left' | 'right' seen from +z.
 */
export function doorSet({ w = 762, h = 2032, depth = 114, hinge = 'left', leaf = 'trim_paint', bolt = false, name = 'door', casings = [1, -1], lites = false }) {
  const s = hinge === 'left' ? 1 : -1, t = 35, gap = 3, W = w - 2 * gap, parts = [], zc = -t / 2 - 1; // leaf centre plane
  parts.push(solid(`${name}_jamb`, 'trim_paint', (m) => {
    for (const q of [-1, 1]) {
      box(m, q < 0 ? [-w / 2 - 19, -w / 2] : [w / 2, w / 2 + 19], [0, h + 19], [-depth, 0], 2, { grain: 'y' });
      box(m, q < 0 ? [-w / 2, -w / 2 + 11] : [w / 2 - 11, w / 2], [0, h], [-t - 37, -t - 3], 2, { grain: 'y' });
    }
    box(m, [-w / 2, w / 2], [h, h + 19], [-depth, 0], 2);
    box(m, [-w / 2 + 11, w / 2 - 11], [h - 11, h], [-t - 37, -t - 3], 2);
  }));
  for (const c of casings) parts.push(solid(`${name}_casing_${c > 0 ? 'front' : 'back'}`, 'trim_paint', (m) => {
    m.setBasis([0, 0, c > 0 ? 0 : -depth], [c, 0, 0], [0, 1, 0], [0, 0, c]);
    mitre(m, [[w / 2, 0], [w / 2, h], [-w / 2, h], [-w / 2, 0]], CASING, { closed: false });
  }));
  const axis = [-s * (w / 2 - gap), 0, zc], place0 = { position: [axis[0], 6, 0], origin: [0, 0, -zc] }; // hinge line on the wall face
  const span = (a, b) => (s > 0 ? [a, b] : [-b, -a]), H = h - 9;
  const rows = [[232, 792], [982, 1602], [1712, H - 112]], cols = [[112, W / 2 - 50], [W / 2 + 50, W - 112]];
  const panels = rows.flatMap(([a, b]) => cols.map(([c, d]) => [...span(c, d), a, b])).filter((_, i) => !lites || i < 4);
  parts.push(solid(`${name}_leaf`, leaf, (m) => panelSlab(m, ...span(0, W), 0, H, t, panels, RAISED), place0));
  const kx = s * (W - 60);
  parts.push(solid(`${name}_knob`, 'brass_worn', (m) => {
    doorKnob(m, kx, 914 - 6, t);
    box(m, s > 0 ? [W - 1, W + 1.2] : [-W - 1.2, -W + 1], [880, 937], [-12, 12], 0.5);
    if (bolt) for (const q of [1, -1]) {
      m.setBasis([kx, 1060, q * t / 2], [q, 0, 0], [0, 1, 0], [0, 0, q]);
      turn(m, [[0, 0], [30, 0], [30, 4, 2], [24, 12, 4], [0, 13]], 28);
      if (q > 0) box(m, [-5, 5], [-20, 20], [12, 30], 3, { grain: 'y' });
    }
  }, place0));
  parts.push(solid(`${name}_hinges`, 'brass_worn', (m) => {
    for (const y of [180, h / 2, h - 180]) {
      m.setBasis([axis[0] - s * 1.5, y - 44, 4], [1, 0, 0], [0, 0, -1], [0, 1, 0]);
      for (let i = 0; i < 5; i++) turn(m, [[0, i * 17.8], [5.5, i * 17.8, 0.8], [5.5, i * 17.8 + 17.4, 0.8], [0, i * 17.8 + 17.4]], 10, { seg: 1 });
      turn(m, [[0, 88], [3, 88], [4.5, 90, 1], [3, 94, 2], [0, 95]], 12);
      m.setBasis([axis[0] - s * 1.5, y, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
      box(m, s > 0 ? [-26, 0] : [0, 26], [-44, 44], [-1, 1.2], 0.5);
    }
  }));
  return parts;
}
/** Names of the parts of a doorSet that swing. */
export const swinging = (name) => [`${name}_leaf`, `${name}_knob`];

/** Cased opening without a door. */
export function casedOpening({ w, h, depth, name = 'opening' }) {
  const jamb = solid(`${name}_jamb`, 'trim_paint', (m) => {
    for (const a of [-1, 1]) box(m, a < 0 ? [-w / 2 - 19, -w / 2] : [w / 2, w / 2 + 19], [0, h + 19], [-depth, 0], 2, { grain: 'y' });
    box(m, [-w / 2, w / 2], [h, h + 19], [-depth, 0], 2);
  });
  return [jamb, ...doorSet({ w, h, depth, name }).slice(1, 3)]; // the two casings
}

/** Double-hung window. Wall space, x = 0 in the middle, y = 0 at the bottom of the opening. lites = panes across each sash. */
export function windowSet({ w, h, depth = 150, name = 'window', glass = 'glass_window', lites = 2, trim = true, frame = 'trim_paint' }) {
  const parts = [], mid = h / 2;
  parts.push(solid(`${name}_frame`, frame, (m) => {
    for (const q of [-1, 1]) {
      box(m, q < 0 ? [-w / 2, -w / 2 + 20] : [w / 2 - 20, w / 2], [0, h], [-depth, 0], 2, { grain: 'y' });
      for (const [a, b] of [[-46, -34], [-90, -80], [-depth, -depth + 22]]) box(m, q < 0 ? [-w / 2 + 20, -w / 2 + 32] : [w / 2 - 32, w / 2 - 20], [20, h - 20], [a - 6, b - 6], 2, { grain: 'y' });
    }
    box(m, [-w / 2 + 20, w / 2 - 20], [h - 20, h], [-depth, 0], 2);
    box(m, [-w / 2 + 20, w / 2 - 20], [0, 22], [-depth, trim ? 0 : 20], 3);
    if (trim) {
      mitre(m, [[w / 2 - 8, 22], [w / 2 - 8, h - 8], [8 - w / 2, h - 8], [8 - w / 2, 22]], CASING, { closed: false });
      box(m, [-w / 2 - 88, w / 2 + 88], [2, 24], [-2, 48], 7); // stool
      box(m, [-w / 2 - 62, w / 2 + 62], [-66, 2], [0, 15], 4); // apron
    }
  }));
  const sash = (y0, y1, z, bottom, top) => (m) => {
    const x = w / 2 - 33, st = 42, t = 32;
    for (const q of [-1, 1]) box(m, q < 0 ? [-x, -x + st] : [x - st, x], [y0, y1], [z - t, z], 3, { grain: 'y' });
    box(m, [-x + st, x - st], [y0, y0 + bottom], [z - t, z], 3);
    box(m, [-x + st, x - st], [y1 - top, y1], [z - t, z], 3);
    for (let i = 1; i < lites; i++) { const c = -x + st + (2 * x - 2 * st) * i / lites; box(m, [c - 9, c + 9], [y0 + bottom, y1 - top], [z - t + 6, z - 4], 4, { grain: 'y' }); }
  };
  parts.push(solid(`${name}_sash_lower`, frame, sash(24, mid + 18, -53, 66, 36)));
  parts.push(solid(`${name}_sash_upper`, frame, sash(mid - 18, h - 21, -98, 36, 50)));
  parts.push(solid(`${name}_glass`, glass, (m) => { const x = w / 2 - 74; box(m, [-x, x], [90, mid - 18], [-71, -68], 0.5); box(m, [-x, x], [mid + 18, h - 71], [-116, -113], 0.5); }));
  parts.push(solid(`${name}_lock`, 'brass_worn', (m) => {
    m.setBasis([0, mid + 18, -72], ...FLAT);
    m.slab(plate(-26, 26, -9, 9, 8), 0, 4, 1); turn(m, [[0, 4], [9, 4], [9, 11, 2], [0, 12]], 16);
    tube(m, [[0, 0, 9], [16, -4, 11], [30, -10, 12]], 3.5, { n: 8 });
    for (const q of [-1, 1]) { m.setBasis([q * w / 5, 60, -53], [1, 0, 0], [0, 1, 0], [0, 0, 1]); m.slab(plate(-22, 22, -7, 7, 3), 0, 2, 0.6); tube(m, [[-16, 0, 0], [-15, -4, 14], [0, -6, 18], [15, -4, 14], [16, 0, 0]], 3, { n: 8 }); }
  }));
  return parts;
}

/** Duplex outlet with cover plate, 70 x 114 mm. */
export function outlet(name = 'outlet') {
  const face = (y) => fillet([[-17, y - 9, 4], [-9, y - 14, 6], [9, y - 14, 6], [17, y - 9, 4], [17, y + 9, 4], [9, y + 14, 6], [-9, y + 14, 6], [-17, y + 9, 4]], { seg: 3 });
  const slots = [-19.5, 19.5].flatMap((y) => [hole(-7.6, -5.4, y - 1, y + 7.5), hole(5.4, 7.6, y, y + 6.5), move(circle(2.5, 14), 0, y - 7)]);
  return [solid(name, 'plastic_white', (m) => {
    m.slab(plate(-35, 35, -57, 57, 4), 0, 5.5, 2, { holes: [-19.5, 19.5].map((y) => offset(face(y), 0.6)) });
    [-19.5, 19.5].forEach((y, i) => {
      const f = face(y), own = slots.slice(3 * i, 3 * i + 3);
      m.loft(f, new Path(0, 0.5).line(0, 6).arc('z', -1, 7, 2)).cap(offset(f, -1), own, 7).cap(f, [], 0.5, false);
      own.slice(0, 2).forEach((s) => { const [a, , c] = s; mitre(m, rect(a.x, c.x, a.y, c.y), profile([[0, 7], [0, 1.5]]), { ends: false }); m.cap(s, [], 1.5); });
      m.loft(own[2], new Path(0, 7).line(0, 1.5)).cap(own[2], [], 1.5);
    });
  }), solid(`${name}_screw`, 'screw_steel', (m) => turn(m, [[0, 5], [3, 5], [3, 6.2, 0.6], [0, 6.8]], 16))];
}
/** Toggle light switch. The lever part turns about its own zero: rotation[0] = -0.35 is on, 0.35 is off. gang = levers side by side. */
export function lightSwitch(name = 'switch', gang = 1) {
  const xs = Array.from({ length: gang }, (_, i) => (i - (gang - 1) / 2) * 46), half = 35 + (gang - 1) * 23;
  const lever = solid(`${name}_lever`, 'plastic_white', (m) => bar(m.setBasis([-4.5, 0, 0], [0, 0, -1], [0, 1, 0], [1, 0, 0]), [[8, -6, 3], [8, 6, 3], [-13, 4, 3], [-13, -4, 3]], 0, 9), { position: [0, 0, 3] });
  return [solid(name, 'plastic_white', (m) => {
    m.slab(plate(-half, half, -57, 57, 4), 0, 5.5, 2, { holes: xs.map((x) => plate(x - 5.2, x + 5.2, -12, 12, 1, 2)) });
  }), solid(`${name}_screws`, 'screw_steel', (m) => { for (const x of xs) for (const y of [-30, 30]) { m.setBasis([x, y, 0]); turn(m, [[0, 5], [3, 5], [3, 6.2, 0.6], [0, 6.8]], 14); } }),
  ...xs.map((x, i) => ({ ...lever, name: gang > 1 ? `${name}_lever_${i + 1}` : lever.name, position: [x / 1000, 0, 0.003], rotation: [0.35, 0, 0] }))];
}

/** Round ceiling lamp with a glass bowl; zero on the ceiling, hangs down. */
export function ceilingLamp(name = 'lamp', r = 165) {
  const down = (m) => m.setBasis([0, 0, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0]);
  return [solid(`${name}_base`, 'brass_worn', (m) => { turn(down(m), [[0, 0], [r * 0.92, 0], [r * 0.95, 12, 5], [r * 0.9, 24, 4], [0, 24]], 40); turn(m, [[0, 100], [7, 100], [11, 106, 4], [6, 118, 5], [0, 119]], 16); }),
    solid(`${name}_glow`, 'lamp_glow', (m) => turn(down(m), [[0, 20], [r * 0.86, 20], [r, 34, 14], [r * 0.93, 68, 40], [r * 0.6, 92, 60], [0, 101]], 40, { seg: 6 }))];
}
/** Framed picture; cell picks the image of the print atlas. Zero in the middle of the back. */
export function picture(name, w, h, cell, { frame = 'wood_walnut', mount = 30 } = {}) {
  return [solid(`${name}_frame`, frame, (m) => mitre(m, rect(-w / 2, w / 2, -h / 2, h / 2), profile([[-24, 1], [0, 1], [0, 18, 3], [-8, 20, 3], [-24, 10, 2]], { closed: true }))),
    solid(`${name}_mount`, 'paper_white', (m) => { m.setBasis([0, 0, 4]); box(m, [-w / 2 + 6, w / 2 - 6], [-h / 2 + 6, h / 2 - 6], [0, 3], 0.4); }),
    solid(`${name}_print`, 'print_art', (m) => { const a = w - 48 - 2 * mount, b = h - 48 - 2 * mount; m.slab(plate(-a / 2, a / 2, -b / 2, b / 2, 0.5, 1), 5, 7.6, 0.2, { seg: 1, uv: face01(a, b, 0, 0, [...cell, 2, 2]) }); })];
}
