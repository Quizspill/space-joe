// Joe's attached one-car garage: shell, sectional door, services and everything lying around. Format: src/CONTRACT.md, metres out,
// millimetres in here. Space and all positions: garage.parts.js. Parts carry `room`: 'garage' or 'doors' (drawn from both sides).
import { circle, Path } from '../geometry.js';
import { FLAT, again, bend, box, curve, fillet, helix, hole, mitre, place, plate, profile, random, rect, sheet, solid, tube, turn } from '../props/kit.js';
import { RAISED, doorSet, lightSwitch, onWall, outlet, panelSlab, roomShell, windowSet } from '../props/building.js';
import { chair, plug, powerStrip, table } from '../props/furniture.js';
import * as store from '../props/storage.js';
import { PLACES, POINTS, TABLE_POINTS } from './garage.parts.js';

const X = 3600, Z = 6500, H = 2600, ROOM = { x: [0, X], z: [0, Z], y: 0, h: H };
const DOOR = { w: 2440, h: 2134, x: 1800 }, SECTION = 533, FACE = Z - 12; // FACE: outside of the door sections
const WIN = { w: 1000, h: 980, y: 1090, z: 2300 }, HOUSE_DOOR = { w: 813, h: 2032, z: 2130, y: 300 };

// ---------- floor ----------
function crack(points, width, seed) { // a crack is a real gap in the slab: jagged, thin at both ends
  const r = random(seed), line = [];
  for (let i = 0; i + 1 < points.length; i++) for (let k = 0; k < 14; k++) { const t = k / 14, [a, b] = [points[i], points[i + 1]]; line.push([a[0] + (b[0] - a[0]) * t + (r() - 0.5) * 16, a[1] + (b[1] - a[1]) * t + (r() - 0.5) * 16]); }
  line.push(points.at(-1));
  const n = line.length - 1, side = (s) => line.map((p, i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = width * (0.15 + Math.sin(Math.PI * i / n) * (0.5 + 0.35 * r()));
    return { x: p[0] - s * (b[1] - a[1]) / l * w, y: p[1] + s * (b[0] - a[0]) / l * w };
  });
  return [...side(-1), ...side(1).reverse()];
}
function floorParts() {
  const [a, b] = [DOOR.x - DOOR.w / 2, DOOR.x + DOOR.w / 2]; // drawing plane: x, -z
  const outer = [[0, -Z], [a, -Z], [a, -Z - 150], [b, -Z - 150], [b, -Z], [X, -Z], [X, 0], [0, 0]].map(([x, y]) => ({ x, y }));
  const joint = hole(6, X - 6, -3253, -3247), cracks = [crack([[760, -3262], [1010, -3900], [1180, -4700], [980, -5500], [1130, -6100]], 3.2, 21), crack([[2480, -3238], [2270, -2600], [2520, -1900], [2380, -1150], [2660, -560]], 2.6, 22), crack([[3420, -5150], [2900, -4800], [2560, -4950]], 1.8, 23)];
  return [solid('floor', 'concrete_floor', (m) => {
    m.setBasis([0, 0, 0], ...FLAT).cap(outer, [joint, ...cracks], 0);
    for (const c of [joint, ...cracks]) { mitre(m, c.map((p) => [p.x, p.y]), new Path(0, 0).line(0, -9), { ends: false }); m.cap(c, [], -9); }
  }), solid('floor_stains', 'floor_stains', (m) => {
    [[1750, 4500, 900, 0, 0, 0.3], [2050, 5350, 700, 1, 0, 1.2], [620, 5900, 420, 0, 1, 0], [2950, 900, 520, 1, 1, 0.8]].forEach(([x, z, s, c, r, w]) => {
      const u = [Math.cos(w), 0, -Math.sin(w)], v = [-Math.sin(w), 0, -Math.cos(w)]; m.setBasis([x, 0.8, z], u, v, [0, 1, 0]);
      m.cap(hole(-s / 2, s / 2, -s / 2, s / 2), [], 0, true, (p, q) => [(c + 0.5 + p / s) / 2, (r + 0.5 + q / s) / 2]);
    });
  })];
}

// ---------- open stud walls ----------
/** Bare framing seen from inside: studs every 406 mm, plates, header and sill round an opening, board sheathing behind, concrete footing below. */
function studWall(name, length, opening) {
  const foot = 150, bottom = foot + 38, top = H - 76, r = random(length);
  const free = (x) => !opening || x + 19 < opening.x[0] - 76 || x - 19 > opening.x[1] + 76;
  const xs = [19, ...Array.from({ length: Math.floor(length / 406.4) }, (_, i) => (i + 1) * 406.4), length - 19].filter((x, i, a) => !i || x - a[i - 1] > 60 || i === a.length - 1);
  const D = [-89, 0], frame = solid(`${name}_framing`, 'stud_wood', (m) => {
    const up = (x, y0, y1) => box(m, [x - 19, x + 19], [y0, y1], [D[0], D[1] - r() * 2], 2, { grain: 'y', uo: r() * 3000, vo: r() * 400 });
    const flat = (x0, x1, y) => box(m, [x0, x1], [y, y + 38], D, 2, { uo: r() * 3000 });
    flat(0, length, foot); flat(0, length, top); flat(0, length, top + 38);
    for (const x of xs) if (free(x)) up(x, bottom, top);
    if (opening) {
      const { x: [a, b], y: [c, d] } = opening;
      for (const x of [a - 57, b + 57]) up(x, bottom, top);
      for (const x of [a - 19, b + 19]) up(x, bottom, d);
      for (const z of [[-89, -51], [-38, 0]]) box(m, [a - 38, b + 38], [d, d + 184], z, 2, { uo: r() * 900 });
      flat(a, b, c - 38);
      for (const x of xs) if (x > a && x < b) { up(x, bottom, c - 38); up(x, d + 184, top); }
    }
    for (let i = 0; i + 1 < xs.length; i++) if (free(xs[i]) && free(xs[i + 1]) && (!opening || xs[i + 1] < opening.x[0] || xs[i] > opening.x[1])) { const y = 1360 + (i % 2) * 45; box(m, [xs[i] + 19, xs[i + 1] - 19], [y, y + 38], D, 2); } // fire blocks, staggered as nailed
  });
  const boards = solid(`${name}_sheathing`, 'sheathing_board', (m) => {
    for (let y = foot, k = 0; y < H; y += 186, k++) {
      const cut = opening && y + 184 > opening.y[0] && y < opening.y[1] ? opening.x : null;
      for (const [a, b] of cut ? [[0, cut[0]], [cut[1], length]] : [[0, length * (0.3 + 0.4 * r())], [0, length]].map((s, i, all) => (i ? [all[0][1], length] : s))) box(m, [a, b], [y, Math.min(H, y + 186)], [-108, -89 - r()], 1.5, { uo: r() * 4000 });
    }
  });
  return [frame, boards, solid(`${name}_footing`, 'concrete_rough', (m) => box(m, [0, length], [-20, foot], [-140, 0], 6))];
}

// ---------- sectional garage door ----------
function garageDoor() { // wall space of the street wall, +z = into the garage
  const w = DOOR.w - 6, t = 44, parts = [], half = w / 2, pw = (w - 5 * 90) / 4;
  const cells = Array.from({ length: 4 }, (_, i) => [-half + 90 + i * (pw + 90), -half + 90 + i * (pw + 90) + pw]);
  const outside = (m) => m.setBasis([0, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, -1]); // panels face the street
  const at = (k) => [0, k * SECTION, 12 + t / 2];
  const skin = solid('garage_door_section_1', 'door_steel', (m) => panelSlab(outside(m), -half, half, 0, SECTION - 0.4, t, cells.map(([a, b]) => [a, b, 95, SECTION - 95]), RAISED, { back: false, e: 4 }), { position: at(0) });
  for (let k = 0; k < 3; k++) parts.push(again(skin, `garage_door_section_${k + 1}`, at(k)));
  const lights = cells.map(([a, b]) => plate(a, b, 130, SECTION - 130, 14, 4));
  parts.push(solid('garage_door_section_4', 'door_steel', (m) => m.slab(plate(-half, half, 0, SECTION - 0.4, 5, 2), -t / 2, t / 2, 4, { holes: lights }), { position: at(3) }));
  parts.push(solid('garage_door_lite_frames', 'plastic_white', (m) => { for (const [a, b] of cells) for (const s of [1, -1]) { m.setBasis([0, 0, 0], [s, 0, 0], [0, 1, 0], [0, 0, s]); mitre(m, s > 0 ? rect(a, b, 130, SECTION - 130) : rect(-b, -a, 130, SECTION - 130), profile([[-16, 6], [-6, 2, 2], [14, t / 2 - 1], [14, t / 2 + 5, 3], [-6, t / 2 + 6, 5], [-16, 12, 2]], { closed: true })); } }, { position: at(3) }));
  parts.push(solid('garage_door_lite_glass', 'glass_window', (m) => { for (const [a, b] of cells) box(m, [a - 2, b + 2], [128, SECTION - 128], [-2, 2], 0.6); }, { position: at(3) }));
  const inner = 12 + t; // inside face
  parts.push(solid('garage_door_stiles', 'steel_galv', (m) => {
    for (let k = 0; k < 4; k++) for (const x of [-half + 32, -w / 4, 0, w / 4, half - 32]) if (k < 3 || Math.abs(x) > half - 40) box(m, [x - 30, x + 30], [k * SECTION + 4, (k + 1) * SECTION - 6], [inner - 1, inner + 1.6], 0.8, { grain: 'y' });
    for (const y of [40, 3 * SECTION + 36]) bar3(m, y); // stiffening struts
    function bar3(q, y) { for (const [a, b, c, d] of [[0, 3, inner, inner + 48], [0, 60, inner + 46, inner + 48], [57, 60, inner, inner + 48]]) box(q, [-half + 8, half - 8], [y + a, y + b], [c, d], 0.8); }
  }));
  const hinge = (m, x, y) => {
    m.setBasis([x, y, inner + 1.5]);
    for (const s of [-1, 1]) { m.slab(plate(-26, 26, s > 0 ? 8 : -46, s > 0 ? 46 : -8, 7), 0, 2.4, 0.8, { seg: 1 }); }
    tube(m, [[-26, 0, 8], [26, 0, 8]], 7, { n: 10, cap: 'flat' }); box(m, [-24, 24], [-9, 9], [0, 3], 1);
    for (const u of [-15, 15]) for (const v of [-30, 30]) { m.setBasis([x + u, y + v, inner + 3.5]); m.slab(circle(5.5, 6), 0, 3.6, 0.6, { seg: 1 }); }
  };
  parts.push(solid('garage_door_hinges', 'steel_galv', (m) => { for (const k of [1, 2, 3]) for (const x of [-half + 32, -w / 4, 0, w / 4, half - 32]) hinge(m, x, k * SECTION); }));
  const rollers = [60, SECTION, 2 * SECTION, 3 * SECTION, 4 * SECTION - 60];
  parts.push(solid('garage_door_rollers', 'plastic_black', (m) => { for (const s of [-1, 1]) for (const y of rollers) { m.setBasis([s * (half + 14), y, 62], [0, 1, 0], [0, 0, s], [s, 0, 0]); turn(m, [[0, 0], [20, 0], [23, 2, 2], [23, 9, 2], [20, 11], [0, 11]], 24); } }));
  parts.push(solid('garage_door_roller_stems', 'steel_galv', (m) => {
    for (const s of [-1, 1]) for (const y of rollers) { m.setBasis(); tube(m, [[s * (half - 80), y, 62], [s * (half + 22), y, 62]], 5, { n: 8 }); tube(m, [[s * (half - 62), y, 62], [s * (half - 14), y, 62]], 9, { n: 10, cap: 'flat' }); }
    for (const s of [-1, 1]) { m.setBasis([s * (half - 40), 60, inner]); m.slab(plate(-38, 38, -52, 60, 8), 0, 3, 1); tube(m, [[s * 20, 10, 3], [s * 20, 10, 22]], 6, { n: 10 }); }
  }));
  // tracks: C-channel, up the jamb, round the bend and back along the ceiling
  const yb = 2000, R = 310, zc = 62 + R;
  parts.push(solid('garage_door_tracks', 'steel_galv', (m) => {
    const c = [[-25, 0], [25, 0, 3], [25, 34, 6], [14, 36, 2], [14, 33.6, 1], [22.6, 33, 4], [22.6, 2.4, 2], [-22.6, 2.4, 2], [-22.6, 33, 4], [-14, 33.6, 1], [-14, 36, 2], [-25, 34, 6]];
    for (const s of [-1, 1]) { // outline in the (z, y) plane, normals pointing away from the bend's middle
      const line = [{ x: 62, y: 30, nx: -1, ny: 0 }, { x: 62, y: yb, nx: -1, ny: 0 }];
      for (let i = 1; i <= 20; i++) { const a = i / 20 * Math.PI / 2; line.push({ x: zc - R * Math.cos(a), y: yb + R * Math.sin(a), nx: -Math.cos(a), ny: Math.sin(a) }); }
      line.push({ x: 2900, y: yb + R, nx: 0, ny: 1 });
      const X1 = s * (half + 42);
      if (s > 0) { m.setBasis([X1, 0, 0], [0, 0, 1], [0, 1, 0], [-1, 0, 0]); m.loft([...line].reverse(), profile(c, { closed: true, seg: 2 }), { open: true }); } // each side is seen from its own open side
      else { m.setBasis([X1, 0, 0], [0, 0, -1], [0, 1, 0], [1, 0, 0]); m.loft(line.map((p) => ({ x: -p.x, y: p.y, nx: -p.nx, ny: p.ny })), profile(c, { closed: true, seg: 2 }), { open: true }); }
    }
  }));
  parts.push(solid('garage_door_brackets', 'steel_galv', (m) => {
    const strap = (a, b) => { // punched angle strap from a to b, both in the same x plane
      const v = b.map((q, k) => q - a[k]), l = Math.hypot(...v), Y = v.map((q) => q / l), n = Math.floor(l / 38);
      const holes = Array.from({ length: n }, (_, k) => circle(5, 10).map((p) => ({ ...p, y: p.y + (k + 0.5) * l / n })));
      m.setBasis(a, [0, Y[2], -Y[1]], Y, [1, 0, 0]).slab(plate(-16, 16, 0, l, 2, 2), 0, 2.5, 0.6, { seg: 1, holes }).setBasis();
    };
    for (const s of [-1, 1]) {
      const x = s * (half + 46);
      for (const y of [250, 900, 1650]) { box(m, s > 0 ? [x - 4, x + 44] : [x - 44, x + 4], [y - 30, y + 30], [2, 5], 1); box(m, s > 0 ? [x - 2, x + 1] : [x - 1, x + 2], [y - 30, y + 30], [2, 80], 1); }
      for (const z of [1500, 2860]) strap([x, yb + R + 10, z], [x, H - 2, z]);
      strap([x, yb + R + 10, 2700], [x, H - 2, 2860]);
    }
    for (const x of [-half - 20, 0, half + 20]) { m.setBasis([x, 2410, 0]); m.slab(plate(-45, 45, -70, 70, 8), 0, 4, 1); box(m, [-3, 3], [-40, 40], [0, 125], 1.5); m.setBasis([x - 9, 2410, 102], [0, 1, 0], [0, 0, 1], [1, 0, 0]); turn(m, [[0, 0], [26, 0, 2], [26, 18, 2], [0, 18]], 24); }
  }));
  // torsion spring shaft
  parts.push(solid('garage_door_springs', 'steel_dark', (m) => {
    for (const s of [-1, 1]) { m.setBasis([s * 60, 2410, 102], [0, 0, -s], [0, 1, 0], [s, 0, 0]); tube(m, helix(27, 0, 640, 88, 12), 3.3, { n: 5 }); }
  }));
  parts.push(solid('garage_door_shaft', 'steel_galv', (m) => {
    tube(m, [[-half - 60, 2410, 102], [half + 60, 2410, 102]], 12.5, { n: 18, cap: 'flat' });
    for (const s of [-1, 1]) {
      m.setBasis([s * 700, 2410, 102], [0, 0, -s], [0, 1, 0], [s, 0, 0]); turn(m, [[0, 0], [25, 0], [36, 6, 3], [36, 34, 3], [30, 46, 3], [0, 46]], 24); // winding cone
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; m.setBasis([s * 726, 2410, 102], [0, Math.cos(a), Math.sin(a)].map((v, k) => (k ? v : 0)), [0, -Math.sin(a), Math.cos(a)], [1, 0, 0]); tube(m, [[30, 0, 0], [44, 0, 0]], 7, { n: 8, cap: 'flat' }); }
      m.setBasis([s * (half - 30), 2410, 102], [0, 0, -s], [0, 1, 0], [s, 0, 0]); turn(m, [[0, 0], [58, 0, 2], [58, 5, 2], [50, 7], ...Array.from({ length: 8 }, (_, i) => [i % 2 ? 48 : 51, 9 + i * 4, 1.4]), [53, 44], [53, 50, 2], [0, 50]], 32);
      m.setBasis(); tube(m, [[s * (half - 10), 2410, 153], [s * (half - 10), 2300, 140], [s * (half - 22), 75, 78]], 1.6, { n: 5 });
    }
  }));
  // opener: rail, trolley, arm, motor
  const yr = 2505;
  parts.push(solid('opener_rail', 'steel_galv', (m) => { tee(m, 90, 3300); m.setBasis([0, yr, 0]); m.slab(plate(-60, 60, -45, 45, 8), 0, 4, 1); tube(m, [[-30, 0, 60], [30, 0, 60]], 6, { n: 10 }); box(m, [-32, -28], [-22, 22], [2, 80], 1); box(m, [28, 32], [-22, 22], [2, 80], 1);
    m.setBasis(); tube(m, [[-10, yr + 8, 90], [-10, yr + 8, 3300]], 2.5, { n: 5 }); tube(m, [[10, yr + 8, 90], [10, yr + 8, 3300]], 2.5, { n: 5 });
    function tee(q, a, b) { box(q, [-20, 20], [yr - 14, yr - 11], [a, b], 0.8, { grain: 'z' }); box(q, [-1.5, 1.5], [yr - 12, yr + 14], [a, b], 0.6, { grain: 'z' }); }
    for (const x of [-150, 150]) box(m, [x - 16, x + 16], [2470, H], [3400, 3403], 0.8, { grain: 'y' }); box(m, [-190, 190], [H - 32, H], [3398, 3401], 0.8); }));
  parts.push(solid('opener_trolley', 'plastic_black', (m) => { m.setBasis([0, yr - 26, 420]); box(m, [-28, 28], [-18, 12], [-60, 60], 7); box(m, [-10, 10], [-42, -14], [-18, 18], 4); }));
  parts.push(solid('opener_arm', 'steel_galv', (m) => { sheet(m, (u, v) => { const p = curve([[0, yr - 58, 420], [0, 2380, 330], [0, 2190, 160], [0, 4 * SECTION - 70, 66]], 6), i = Math.min(17.999, u * 18), k = Math.floor(i), a = p[k], b = p[k + 1]; return [(v - 0.5) * 30, a[1] + (b[1] - a[1]) * (i - k), a[2] + (b[2] - a[2]) * (i - k)]; }, 18, 1, 4, { size: [560, 30] }); m.setBasis([0, 4 * SECTION - 78, inner]); m.slab(plate(-45, 45, -40, 34, 8), 0, 4, 1); }));
  parts.push(solid('opener_release_cord', 'plastic_red', (m) => { tube(m, curve([[0, yr - 66, 430], [2, 2300, 436], [-1, 2150, 432], [0, 2040, 434]], 5), 2.6, { n: 7 }); m.setBasis([0, 2010, 434], [1, 0, 0], [0, 0, -1], [0, 1, 0]); m.setBasis(); tube(m, [[-44, 2030, 434], [44, 2030, 434]], 9, { n: 12 }); }));
  parts.push(solid('opener_motor', 'plastic_white', (m) => { m.setBasis([0, 2400, 3480], ...FLAT); m.slab(plate(-140, 140, -190, 190, 34, 6), -70, 72, 14, { seg: 4 }); for (let i = -4; i <= 4; i++) box(m, [i * 18 - 3, i * 18 + 3], [-196, -186], [-30, 30], 2); }));
  parts.push(solid('opener_light', 'lamp_glow', (m) => { m.setBasis([0, 2332, 3480], [1, 0, 0], [0, 0, 1], [0, -1, 0]); turn(m, [[0, 0], [48, 0], [62, 12, 8], [66, 34, 16], [40, 58, 22], [0, 64]], 36); }));
  // frame of the opening and rubber seal
  parts.push(solid('garage_door_jamb', 'trim_paint', (m) => {
    for (const s of [-1, 1]) { box(m, s > 0 ? [DOOR.w / 2, DOOR.w / 2 + 19] : [-DOOR.w / 2 - 19, -DOOR.w / 2], [0, DOOR.h + 19], [-150, 1], 2, { grain: 'y' }); box(m, s > 0 ? [DOOR.w / 2 + 19, DOOR.w / 2 + 130] : [-DOOR.w / 2 - 130, -DOOR.w / 2 - 19], [0, H - 2], [0, 2.5], 1, { grain: 'y' }); }
    box(m, [-DOOR.w / 2, DOOR.w / 2], [DOOR.h, DOOR.h + 19], [-150, 1], 2); box(m, [-half - 60, half + 60], [2300, 2584], [0, 20], 3);
  }));
  parts.push(solid('garage_door_seal', 'rubber_black', (m) => { tube(m, [[-half, 5, 12 + t / 2], [half, 5, 12 + t / 2]], 17, { n: 12, squash: 0.55, cap: 'flat' }); for (const s of [-1, 1]) box(m, s > 0 ? [half - 12, half + 3] : [-half - 3, 12 - half], [0, DOOR.h - 4], [2, 10], 3, { grain: 'y' }); box(m, [-half, half], [DOOR.h - 14, DOOR.h - 1], [2, 10], 3); }));
  parts.push(solid('garage_door_handle', 'steel_dark', (m) => { m.setBasis([0, 620, inner + 1.6]); m.slab(plate(-34, 34, -62, 62, 10), 0, 3, 1); tube(m, bend([[0, -45, 2], [0, -45, 38], [0, 45, 38], [0, 45, 2]], 12), 7, { n: 12 }); m.setBasis([0, 760, inner + 1.6]); m.slab(circle(26, 28), 0, 4, 1.2); tube(m, [[-38, 0, 14], [38, 0, 14]], 6, { n: 10 }); tube(m, [[0, 0, 3], [0, 0, 14]], 7, { n: 10 }); for (const s of [-1, 1]) box(m, s > 0 ? [36, half + 20] : [-half - 20, -36], [-8, 8], [4, 8], 1); }));
  return parts;
}

// ---------- services ----------
function tubeLight() { // twin 1.2 m tubes, zero on the ceiling
  return [solid('ceiling_light_body', 'door_steel', (m) => {
    m.setBasis([-610, 0, 0], [0, 0, -1], [0, 1, 0], [1, 0, 0]); const o = fillet([[-50, -46, 4], [50, -46, 4], [108, -10, 5], [108, 0], [-108, 0], [-108, -10, 5]], { seg: 3 });
    m.loft(o, new Path(0, 0).line(0, 1220)).cap(o, [], 1220).cap(o, [], 0, false); m.setBasis();
    for (const s of [-1, 1]) for (const z of [-60, 60]) box(m, s > 0 ? [592, 610] : [-610, -592], [-98, -26], [z - 15, z + 15], 4);
  }), solid('ceiling_light_tubes', 'lamp_glow', (m) => { for (const z of [-60, 60]) tube(m, [[-578, -78, z], [578, -78, z]], 13, { n: 18, cap: 'flat' }); }),
  solid('ceiling_light_caps', 'steel_galv', (m) => { for (const z of [-60, 60]) for (const s of [-1, 1]) tube(m, [[s * 576, -78, z], [s * 594, -78, z]], 13.6, { n: 18, cap: 'flat' }); })];
}
function breakerPanel() { // flush panel, door a little open so the breakers show
  const w = 360, h = 660, parts = [];
  parts.push(solid('breaker_box', 'shelf_steel', (m) => {
    const o = plate(-w / 2 - 22, w / 2 + 22, -h / 2 - 22, h / 2 + 22, 5), in_ = rect(-w / 2, w / 2, -h / 2, h / 2);
    m.loft(o, profile([[0, 0], [0, 4, 2], [-2, 6, 2]])); m.cap(o.map((p) => ({ ...p, x: p.x - 2 * p.nx, y: p.y - 2 * p.ny })), [hole(-w / 2, w / 2, -h / 2, h / 2)], 6); m.cap(o, [], 0, false);
    mitre(m, in_, profile([[0, 6], [0, 0.6]]), { ends: false }); m.cap(hole(-w / 2, w / 2, -h / 2, h / 2), [], 0.6);
  }));
  parts.push(solid('breaker_switches', 'plastic_black', (m) => { box(m, [-26, 26], [190, 262], [1, 14], 3); box(m, [-9, 9], [212, 240], [14, 30], 3); for (let i = 0; i < 20; i++) { const x = i % 2 ? 1 : -1, y = 150 - Math.floor(i / 2) * 34; m.setBasis(); box(m, x > 0 ? [3, 82] : [-82, -3], [y - 15, y + 15], [1, 12], 1.6); const on = i !== 13; box(m, [x * (on ? 22 : 40) - 7, x * (on ? 22 : 40) + 7], [y - 8, y + 8], [11, 21], 2.5); } }));
  parts.push(solid('breaker_door', 'shelf_steel', (m) => { m.slab(plate(2, w - 3, -h / 2 + 3, h / 2 - 3, 5), 0, 3, 1); mitre(m, rect(2, w - 3, -h / 2 + 3, h / 2 - 3), profile([[-3, -8], [0, -8], [0, 2], [-3, 2]], { closed: true })); m.setBasis([w - 34, 0, 3]); m.slab(plate(-12, 12, -26, 26, 4), 0, 5, 1.5); }, { position: [-w / 2, 0, 10], rotation: [0, -0.75, 0] }));
  parts.push(solid('breaker_list', 'box_labels', (m) => { m.setBasis([w / 2, 60, -0.4], [-1, 0, 0], [0, 1, 0], [0, 0, -1]); m.slab(plate(-110, 110, -140, 140, 1, 1), 0, 0.5, 0.15, { seg: 1, uv: (x, y) => [(3 + 0.5 + x / 220) / 4, (2 + 0.5 + y / 280) / 4] }); }, { position: [-w / 2, 0, 10], rotation: [0, -0.75, 0] }));
  return parts;
}
function bikeHook() {
  return [solid('bike_hook_board', 'stud_wood', (m) => box(m, [-44, 44], [-340, 160], [0, 38], 3, { grain: 'y' })),
    solid('bike_hook_screws', 'screw_steel', (m) => { for (const y of [-280, 100]) for (const x of [-18, 18]) { m.setBasis([x, y, 38]); turn(m, [[0, 0], [7, 0], [6, 2, 1.5], [0, 3]], 14); } }),
    solid('bike_hook', 'plastic_red', (m) => { tube(m, bend([[0, 0, 36], [0, 0, 186], [0, 62, 206]], 34, 8), 8.5, { n: 14 }); m.setBasis([0, 0, 38]); turn(m, [[0, 0], [15, 0], [15, 5, 2], [0, 6]], 18); })];
}
function toolRack() { // two boards with pegs, long tools hanging in between
  const xs = [-570, -230, 150, 560], tools = [store.cornBroom(), store.spade(), store.snowShovel(), store.leafRake()], drop = [120, 330, 110, 60];
  return [solid('rack_board', 'stud_wood', (m) => box(m, [-725, 725], [1240, 1329], [0, 19], 2)),
    solid('rack_pegs', 'steel_dark', (m) => { xs.forEach((x, i) => { for (const s of [-1, 1]) tube(m, bend([[x + s * (i === 1 ? 30 : 24), 1285, 17], [x + s * (i === 1 ? 30 : 24), 1285, 104], [x + s * 26, 1312, 118]], 10, 4), 4.5, { n: 8 }); m.setBasis(); }); }),
    ...tools.flatMap((t, i) => place(t, { at: [xs[i] / 1000, drop[i] / 1000, 0.07] }))];
}
function steps() { // wooden step, wall space of the house wall: +z = into the garage
  const w = 1000, d = 320;
  return [solid('step_treads', 'stud_wood', (m) => { for (let i = 0; i < 2; i++) box(m, [-w / 2 - 6, w / 2 + 6], [112, 150], [2 + i * 158, 156 + i * 158 + (i ? 12 : 0)], 5, { uo: 700 * i, vo: 200 * i }); }),
    solid('step_frame', 'stud_wood', (m) => { box(m, [-w / 2, w / 2], [0, 112], [d - 38, d], 2); for (const x of [-w / 2, -19, w / 2 - 38]) box(m, [x, x + 38], [0, 112], [2, d - 38], 2, { grain: 'z' }); }),
    solid('step_grip', 'rubber_black', (m) => { for (const z of [70, 230, 290]) m.setBasis([0, 150, z], [1, 0, 0], [0, 0, -1], [0, 1, 0]).slab(plate(-440, 440, -16, 16, 3), 0, 1.6, 0.5, { seg: 1 }); })];
}
function wiring(z0) { // grey cable stapled along the studs of the outside wall, down to the outlet boxes (garage space)
  return [solid('wall_cable', 'plastic_white', (m) => {
    for (const z of z0) tube(m, curve([[-30, 2510, z + 60], [-32, 2300, z + 28], [-30, 1700, z + 24], [-33, 1380, z + 25], [-30, 1100, z + 22], [-28, 1062, z + 16]], 6), 5.5, { n: 8, squash: 0.55 });
    tube(m, curve([[-30, 2512, z0.at(-1) + 62], [-34, 2522, (z0[0] + z0.at(-1)) / 2], [-30, 2512, z0[0] + 62]], 10), 5.5, { n: 8, squash: 0.55 });
  }), solid('outlet_boxes', 'steel_galv', (m) => { for (const z of z0) { box(m, [-48, 1], [942, 1058], [z - 34, z + 34], 4); box(m, [-20, -17], [942, 1058], [z - 46, z - 30], 0.8); } })];
}

export function buildGarage() {
  const parts = [], put = (group, where, prefix = '', room = 'garage') => parts.push(...place(group, { ...where, prefix, room }));
  const at = (name, group, prefix = `${name}_`) => put(group, PLACES[name], prefix), wall = (group, side, a, y, prefix, out) => put(group, onWall(ROOM, side, a, y, out), prefix);

  // shell: drywall on the house wall, street wall and ceiling; bare studs on the two outside walls
  const doorHole = { side: 'x1', a: [HOUSE_DOOR.z - HOUSE_DOOR.w / 2 - 19, HOUSE_DOOR.z + HOUSE_DOOR.w / 2 + 19], y: [HOUSE_DOOR.y - 20, HOUSE_DOOR.y + HOUSE_DOOR.h + 19] };
  const street = { side: 'z1', a: [DOOR.x - DOOR.w / 2 - 19, DOOR.x + DOOR.w / 2 + 19], y: [0, DOOR.h + 19] };
  put(roomShell(ROOM, [doorHole, street], { walls: { x1: 'drywall_garage', z1: 'drywall_garage' }, ceiling: 'drywall_garage', skirting: null }), {});
  put(floorParts(), {});
  wall(studWall('wall_back', X), 'z0', 0, 0, '');
  const o = Z - WIN.z; // the outside wall runs from the street to the back
  wall(studWall('wall_window', Z, { x: [o - WIN.w / 2, o + WIN.w / 2], y: [WIN.y, WIN.y + WIN.h] }), 'x0', Z, 0, '');
  wall(windowSet({ w: WIN.w, h: WIN.h, depth: 112, trim: false, lites: 3, name: 'window' }), 'x0', WIN.z, WIN.y);
  put([solid('corner_trim', 'stud_wood', (m) => { box(m, [X - 21, X], [150, H], [0, 19], 2, { grain: 'y' }); box(m, [0, 21], [150, H], [Z - 21, Z], 2, { grain: 'y' }); box(m, [0, X], [H - 19, H], [0, 19], 2); box(m, [0, 19], [H - 19, H], [19, Z], 2, { grain: 'z' }); })], {});

  // door to the house: opens into the hallway, so it is built from the hallway side
  const hall = { at: [3.75, HOUSE_DOOR.y / 1000, HOUSE_DOOR.z / 1000], turn: Math.PI / 2 };
  put(doorSet({ w: HOUSE_DOOR.w, h: HOUSE_DOOR.h, depth: 150, hinge: 'left', leaf: 'door_steel', bolt: true, name: 'house_door' }), hall, '', 'doors');
  put([solid('house_door_threshold', 'steel_brushed', (m) => bar2(m))], hall, '', 'doors');
  function bar2(m) { const o2 = fillet([[-150, -20], [0, -20], [0, 0, 2], [-40, 9, 6], [-90, 9, 6], [-150, 0, 2]], { seg: 3 }), L = HOUSE_DOOR.w / 2; m.setBasis([L, 0, 0], [0, 0, 1], [0, 1, 0], [-1, 0, 0]); m.loft(o2, new Path(0, 0).line(0, 2 * L)).cap(o2, [], 2 * L).cap(o2, [], 0, false); }
  at('steps', steps(), '');

  wall(garageDoor(), 'z1', DOOR.x, 0, '');
  put(tubeLight(), { at: [1.35, H / 1000, 2.0] });
  const lightAt = POINTS.light_switch.at, button = POINTS.garage_door_button.at;
  wall(lightSwitch('light_switch'), 'x1', lightAt[2] * 1000, lightAt[1] * 1000, '');
  wall([solid('door_button', 'plastic_white', (m) => { m.slab(plate(-22, 22, -38, 38, 6), 0, 14, 3); m.setBasis([0, 6, 14]); turn(m, [[0, 0], [12, 0], [12, 3, 1.5], [0, 4]], 24); })], 'x1', button[2] * 1000, button[1] * 1000, '');
  wall(outlet('outlet_house_wall'), 'x1', 4000, 420, '');
  wall(breakerPanel(), 'x1', 3350, 1450, '');
  wall(bikeHook(), 'x1', 4300, 1960, '');
  const boxes = [3060, 5320];
  put(wiring(boxes), {});
  boxes.forEach((z, i) => wall(outlet(`outlet_${i + 1}`), 'x0', z, 1000, '', 1));
  wall([plug('power_strip_plug')], 'x0', boxes[0], 1000 - 19.5, '', 8);
  put([solid('attic_hatch', 'trim_paint', (m) => { m.setBasis([2850, H, 1150], [1, 0, 0], [0, 0, 1], [0, -1, 0]); mitre(m, rect(-280, 280, -380, 380), profile([[-10, 0], [55, 0], [55, 14, 2], [20, 18, 6], [-10, 12, 2]], { closed: true })); box(m, [-272, 272], [-372, 372], [0, 5], 1.5); m.setBasis([2850, H - 5, 1450]); tube(m, [[0, 0, 0], [0, -14, 0]], 3, { n: 8 }); tube(m, Array.from({ length: 16 }, (_, i) => [13 * Math.cos(i / 8 * Math.PI), -26 + 13 * Math.sin(i / 8 * Math.PI), 0]), 2.2, { n: 6, closed: true }); })], {});
  wall(store.wallClock(140, 'wall_clock'), 'z0', 2980, 2050, '', 20);

  // the work place
  at('table', table());
  at('chair', chair());
  const [px, py, pz] = TABLE_POINTS.power_outlets; // strip lies at the back of the table, its cord goes to the wall outlet
  const strip = { at: place([{ name: '', position: [px, py - 0.034, pz], rotation: [0, 0, 0] }], PLACES.table)[0].position, turn: PLACES.table.turn };
  const end = [-(boxes[0] - strip.at[2] * 1000), 1000 - 19.5 - 34 - strip.at[1] * 1000, 20 - strip.at[0] * 1000];
  put(powerStrip([[-190, 12, -4], [-235, 5, -14], [-290, 6, -24], [-345, 4, -26], [-400, 5, end[2] + 12], [end[0] + 40, 12, end[2] + 2], [end[0] + 3, 70, end[2]], end]), strip);

  // shelves (heights of the decks: 150, 560, 970, 1380, 1810)
  const rack = store.shelving();
  at('shelf_left', rack); at('shelf_right', rack);
  const shelf = (name, x, y, prefix, group, turnBy = 0, z = 0) => put(group, { at: [PLACES[name].at[0] + x, y + 0.001, PLACES[name].at[2] + z], turn: turnBy }, prefix);
  const L = 'shelf_left', Q = 'shelf_right', D = [0.15, 0.56, 0.97, 1.38, 1.81];
  const tubA = store.tub(540, 330, 360, { cell: 7 });
  shelf(L, -0.29, D[0], 'tub_winter_', tubA); shelf(L, 0.29, D[0], 'tub_camping_', store.tub(540, 330, 360, { cell: 3, material: 'plastic_green' }), 0.03);
  shelf(L, -0.31, D[1], 'carton_kitchen_', store.carton(470, 300, 350, 5, 3)); shelf(L, 0.24, D[1], 'carton_books_', store.carton(400, 250, 330, 4, 4), -0.06);
  shelf(L, -0.33, D[2], 'fuel_', store.fuelCan(), 0.12);
  const can = store.paintCan(8), can2 = store.paintCan(9), can3 = store.paintCan(10);
  shelf(L, 0.06, D[2], 'paint_1_', can, 0.2, 0.04); shelf(L, 0.25, D[2], 'paint_2_', can2, -0.4, 0.06); shelf(L, 0.45, D[2], 'paint_3_', can3, 0.9, 0.03); shelf(L, 0.16, D[2] + 0.19, 'paint_4_', can, 1.2, 0.05);
  shelf(L, -0.28, D[3], 'carton_xmas_', store.carton(500, 310, 360, 0, 6), 0.02); shelf(L, 0.3, D[3], 'carton_tools_', store.carton(380, 260, 300, 6, 7), -0.09);
  shelf(L, 0.05, D[4], 'carton_top_', store.carton(620, 240, 380, 4, 8), 0.04);
  shelf(Q, -0.29, D[0], 'tub_clear_', store.tub(540, 330, 360, { material: 'plastic_white', cell: 5 })); shelf(Q, 0.33, D[0], 'spare_bucket_', store.bucket('plastic_white'), 0.5);
  shelf(Q, -0.28, D[1], 'carton_winter_', store.carton(480, 290, 340, 7, 9), 0.05);
  shelf(Q, 0.32, D[1], 'cable_tub_', [...store.tub(500, 280, 360, { lid: false, cell: 2 }), ...store.cableTangle([430, 270, 300])]);
  shelf(Q, -0.3, D[2], 'old_box_', store.openCarton(360, 210, 290, 1), 0);
  shelf(Q, -0.25, D[3], 'tub_top_', store.tub(540, 330, 360, { cell: 0, material: 'plastic_green' }), -0.03); shelf(Q, 0.32, D[3], 'carton_misc_', store.carton(420, 280, 330, 6, 12), 0.1);
  shelf(Q, 0.2, D[4], 'carton_high_', store.carton(520, 260, 360, 0, 13), -0.05);

  at('dustbin', store.dustbin()); at('cooler', store.cooler()); at('bucket', store.bucket()); at('ladder', store.stepLadder(), ''); at('hose', store.hose(), ''); at('tool_rack', toolRack(), '');
  return { name: "Joe's garage", parts };
}
