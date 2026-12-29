// Kitchen: oak cabinets, worktop, sink, cooker, fridge, table. Millimetres; zero on the floor at the wall, middle of the width; +z = into the room.
import { circle, offset } from '../geometry.js';
import { FLAT, bar, bend, box, curve, face01, mitre, plate, profile, random, sheet, solid, taper, tube, turn } from '../props/kit.js';
import { RAISED, panelSlab } from '../props/building.js';

const DOOR_EDGE = RAISED.map(([d, z, f]) => [d * 0.75, z * 0.75, f]);
const knob = (m, x, y, z) => { m.setBasis([x, y, z]); turn(m, [[0, 0], [8, 0], [6, 9, 4], [14, 17, 5], [13, 25, 6], [0, 27]], 20); m.setBasis(); };
/** Cabinet fronts: cells = [x0, x1, y0, y1, 'door-left' | 'door-right' | 'drawer']; z = face of the frame. */
function fronts(name, cells, z) {
  return [solid(`${name}_fronts`, 'wood_oak', (m) => { for (const [a, b, c, d, kind] of cells) { m.setBasis([0, 0, z + 10]); const s = 52; if (kind === 'drawer') { box(m, [a, b], [c, d], [-9, 9], 6); } else panelSlab(m, a, b, c, d, 19, [[a + s, b - s, c + s, d - s]], DOOR_EDGE, { back: false, e: 4 }); } }),
    solid(`${name}_knobs`, 'brass_worn', (m) => { for (const [a, b, c, d, kind] of cells) knob(m, kind === 'drawer' ? (a + b) / 2 : kind === 'door-left' ? b - 28 : a + 28, kind === 'drawer' ? (c + d) / 2 : c > 1000 ? c + 60 : d - 60, z + 19); })];
}
/** Base cabinet 875 high, 580 deep. */
export function baseCabinet(name, w, layout) {
  const h = w / 2, cells = layout === 'drawers' ? [[110, 370], [378, 560], [568, 715], [723, 865]].map(([a, b]) => [-h + 14, h - 14, a, b, 'drawer'])
    : [[-h + 14, -2, 110, layout === 'sink' ? 700 : 690, 'door-left'], [2, h - 14, 110, layout === 'sink' ? 700 : 690, 'door-right'], ...(layout === 'sink' ? [[-h + 14, h - 14, 712, 862, 'drawer']] : [[-h + 14, -3, 702, 862, 'drawer'], [3, h - 14, 702, 862, 'drawer']])];
  return [solid(`${name}_body`, 'wood_oak', (m) => {
    if (layout !== 'sink') return box(m, [-h, h], [100, 875], [0, 580], 1.5, { grain: 'y' });
    box(m, [-h, h], [100, 700], [0, 580], 1.5, { grain: 'y' }); box(m, [-h, h], [700, 875], [562, 580], 1.5); // open above, the bowls hang in there
    for (const x of [-h, h - 16]) box(m, [x, x + 16], [700, 875], [0, 562], 1.5, { grain: 'z' });
  }), solid(`${name}_kick`, 'plastic_black', (m) => box(m, [-h, h], [0, 101], [0, 520], 1)), ...fronts(name, cells, 580)];
}
/** Wall cabinet: y0..y1 above the floor, 320 deep. */
export function wallCabinet(name, w, y0, y1, doors = 2, d = 305) {
  const h = w / 2, cells = doors === 2 ? [[-h + 12, -2, y0 + 12, y1 - 12, 'door-left'], [2, h - 12, y0 + 12, y1 - 12, 'door-right']] : [[-h + 12, h - 12, y0 + 12, y1 - 12, 'door-left']];
  return [solid(`${name}_body`, 'wood_oak', (m) => { box(m, [-h, h], [y0, y1], [0, d], 1.5, { grain: 'y' }); mitre(m.setBasis([0, y1, 0], ...FLAT), [[-h, 0], [-h, -d], [h, -d], [h, 0]], profile([[0, 0], [6, 0, 1], [10, 8, 3], [24, 30, 5], [24, 38, 1], [0, 38]], { closed: true }), { closed: false }); }), ...fronts(name, cells, d)];
}
/** Post-formed worktop: outline in (x, z) with a rolled front lip and an upstand along the wall. sink = [x, width, depth]. */
export function worktop(name, x0, x1, d, { sink, ends = 0 } = {}) {
  return [solid(name, 'counter_laminate', (m) => {
    m.setBasis([0, 875, 0], ...FLAT);
    const holes = sink ? [plate(sink[0] - sink[1] / 2, sink[0] + sink[1] / 2, -325 - sink[2] / 2, -325 + sink[2] / 2, 60, 6)] : [];
    m.slab(plate(x0, x1, -d, 0, 5, 3), 0, 38, 5, { holes }); m.setBasis();
    box(m, [x0, x1], [912, 1012], [0, 19], 5); if (ends) box(m, ends > 0 ? [x1 - 19, x1] : [x0, x0 + 19], [912, 1012], [19, d - 20], 5, { grain: 'z' });
  })];
}
export function sink(x, w = 760, d = 440) { // drop-in steel sink, two bowls, swan-neck tap
  const bowls = [[-w / 2 + 28, -14], [14, w / 2 - 28]];
  return [solid('sink', 'steel_brushed', (m) => {
    m.setBasis([x, 913, 325], ...FLAT);
    const rim = plate(-w / 2 - 18, w / 2 + 18, -d / 2 - 14, d / 2 + 50, 40, 6), wells = bowls.map(([a, b]) => plate(a, b, -d / 2 + 22, d / 2 - 22, 55, 7));
    m.loft(rim, profile([[-1, 0], [0, 0, 1], [0, 4, 3], [-7, 6, 3]])).cap(offset(rim, -7), wells.map((o) => offset(o, 6)), 6).cap(offset(rim, -1), wells.map((o) => offset(o, 1)), 0, false);
    for (const o of wells) {
      m.loft(o, profile([[6, 6], [0, 6, 6], [0, -165, 34], [-50, -165]], { seg: 6 })).cap(offset(o, -50), [], -165); m.loft(o, profile([[-50, -166], [1, -166, 34], [1, 0]], { seg: 6 })).cap(offset(o, -50), [], -166, false);
    }
  }), solid('sink_drains', 'steel_polished', (m) => { for (const [a, b] of bowls) { m.setBasis([x + (a + b) / 2, 748, 325], ...FLAT); turn(m, [[0, 0], [44, 0], [44, 3, 1.5], [36, 3], [30, -1, 3], [0, -1]].map(([r, z, f]) => [r, z + 0.4, f]), 32); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4; tube(m.setBasis([x + (a + b) / 2, 750, 325], ...FLAT), [[8 * Math.cos(q), 8 * Math.sin(q), 0], [27 * Math.cos(q), 27 * Math.sin(q), 0]], 1.5, { n: 6 }); } } }),
  solid('tap', 'steel_polished', (m) => {
    const z = 65; m.setBasis([x, 918, z], ...FLAT); m.slab(plate(-125, 125, -26, 26, 25, 8), 0, 9, 4); turn(m, [[0, 9], [24, 9], [18, 34, 8], [14, 60, 4], [0, 60]], 28);
    for (const s of [-1, 1]) { m.setBasis([x + s * 92, 927, z], ...FLAT); turn(m, [[0, 0], [22, 0], [20, 26, 5], [13, 32, 4], [15, 48, 6], [0, 52]], 24); m.setBasis(); tube(m, [[x + s * 92, 968, z], [x + s * 112, 974, z + 6], [x + s * 150, 980, z + 16]], (t) => 8 - 2 * t, { n: 10 }); }
    m.setBasis(); tube(m, bend([[x, 965, z], [x, 1160, z], [x, 1160, z + 180], [x, 1080, z + 180]], 85, 12), 11, { n: 16, cap: 'flat' }); tube(m, [[x, 1082, z + 180], [x, 1064, z + 180]], 14, { n: 16, cap: 'flat' });
  })];
}

/** Free-standing electric cooker, 762 wide: coil rings, oven door with window, dials, clock. */
export function cooker() {
  const w = 381, parts = [], rings = [[-190, 175, 95], [-190, 440, 75], [190, 175, 75], [190, 440, 95]];
  parts.push(solid('cooker_body', 'enamel_white', (m) => {
    box(m, [-w, w], [60, 895], [10, 640], 5); m.setBasis([0, 895, 0], ...FLAT); m.slab(plate(-w, w, -668, -8, 14, 4), 0, 20, 7, { holes: rings.map(([x, z, r]) => circle(r + 16, 40).map((p) => ({ ...p, x: p.x + x, y: p.y - z - 28 }))) });
    m.setBasis([w, 915, 0], [0, 0, 1], [0, 1, 0], [-1, 0, 0]); bar(m, [[10, 0], [92, 0, 8], [70, 175, 22], [10, 175, 10]], 0, 2 * w, { seg: 5 }); m.setBasis();
    box(m, [-w + 6, w - 6], [90, 262], [640, 664], 7); // drawer front
  }));
  parts.push(solid('cooker_oven_door', 'enamel_white', (m) => { m.setBasis([0, 0, 642]); m.slab(plate(-w + 6, w - 6, 276, 850, 10, 4), 0, 32, 6, { holes: [plate(-240, 240, 420, 680, 22, 5)] }); }));
  parts.push(solid('cooker_glass', 'screen_off', (m) => { box(m, [-242, 242], [418, 682], [655, 669], 1); }));
  parts.push(solid('cooker_handles', 'steel_brushed', (m) => { for (const [y, l] of [[790, 290], [228, 200]]) { tube(m, bend([[-l, y, 664], [-l, y, 712], [l, y, 712], [l, y, 664]], 18, 6), 10, { n: 14 }); } }));
  parts.push(solid('cooker_pans', 'steel_polished', (m) => { for (const [x, z, r] of rings) { m.setBasis([x, 915, z + 28], ...FLAT); turn(m, [[0, -17], [r - 20, -17, 6], [r + 8, -4, 5], [r + 20, 0], [r + 22, 1.5, 1], [r + 14, 4, 2], [r + 4, -1, 4], [r - 22, -14, 6], [0, -14]], 44); } }));
  parts.push(solid('cooker_rings', 'steel_dark', (m) => { for (const [x, z, r] of rings) { const turns = Math.round(r / 21); m.setBasis([x, 919, z + 28], ...FLAT); tube(m, Array.from({ length: turns * 28 + 1 }, (_, i) => { const t = i / (turns * 28), a = t * turns * 6.2832; return [(16 + (r - 18) * t) * Math.cos(a), (16 + (r - 18) * t) * Math.sin(a), 0]; }), 6, { n: 8, squash: 0.8 }); for (const q of [0, 2.094, 4.189]) tube(m, [[12 * Math.cos(q), 12 * Math.sin(q), -6], [r * Math.cos(q), r * Math.sin(q), -6]], 2.6, { n: 6 }); } }));
  const tilt = [[1, 0, 0], [0, 0.992, -0.125], [0, 0.125, 0.992]], face = (y) => 92 - (y / 175) * 22;
  parts.push(solid('cooker_dials', 'plastic_black', (m) => { for (const x of [-310, -225, 140, 225, 310]) { m.setBasis([x, 1003, face(88)], ...tilt); turn(m, [[0, 0], [27, 0], [26, 5, 2], [21, 8, 2], [20, 22, 3], [0, 23]], 32); box(m, [-4, 4], [-20, 20], [18, 28], 2.5, { grain: 'y' }); } }));
  parts.push(solid('cooker_clock', 'led_display', (m) => { m.setBasis([-60, 1003, face(88)], ...tilt); m.slab(plate(-62, 62, -24, 24, 4), 0, 2.5, 0.8, { seg: 1, uv: face01(124, 48, 0, 0, [0, 0, 2, 2]) }); }));
  parts.push(solid('cooker_feet', 'plastic_black', (m) => { box(m, [-w + 10, w - 10], [0, 62], [40, 600], 3); }));
  return parts;
}
export const hood = () => [solid('hood', 'enamel_white', (m) => { m.setBasis([381, 1560, 0], [0, 0, 1], [0, 1, 0], [-1, 0, 0]); bar(m, [[0, 0], [470, 0, 6], [490, 40, 12], [330, 128, 20], [0, 128]], 0, 762, { seg: 5 }); }),
  solid('hood_filter', 'steel_galv', (m) => { m.setBasis([0, 1560, 0]); for (let i = 0; i < 24; i++) box(m, [-300 + i * 25, -282 + i * 25], [-3, 2], [70, 330], 1.5, { grain: 'z' }); }), solid('hood_switches', 'plastic_black', (m) => { for (const x of [230, 275]) { m.setBasis([x, 1580, 483]); box(m, [-14, 14], [-8, 8], [-6, 5], 2); } })];

/** Fridge with a freezer on top, 760 x 1680 x 700. */
export function fridge() {
  const w = 380, top = 1680, split = 1180, r = random(4), front = 612;
  const door = (m, y0, y1) => { m.setBasis([0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]); m.slab(plate(-w, w, y0, y1, 22, 6), front, front + 68, 18, { seg: 6 }); };
  return [solid('fridge_body', 'enamel_white', (m) => box(m, [-w + 3, w - 3], [70, top - 6], [20, 598], 8)), solid('fridge_doors', 'enamel_white', (m) => { door(m, 92, split - 5); door(m, split + 5, top); }),
    solid('fridge_seals', 'rubber_black', (m) => { box(m, [-w + 12, w - 12], [100, split - 12], [596, 614], 3); box(m, [-w + 12, w - 12], [split + 12, top - 10], [596, 614], 3); box(m, [-w + 6, w - 6], [8, 84], [30, 606], 4); for (let i = 0; i < 9; i++) box(m, [-w + 40, w - 40], [22 + i * 6, 25 + i * 6], [604, 610], 1); }),
    solid('fridge_handles', 'steel_brushed', (m) => { for (const [a, b] of [[640, 1130], [1230, 1520]]) tube(m, bend([[-w + 48, a, front + 66], [-w + 48, a + 6, front + 112], [-w + 48, b - 6, front + 112], [-w + 48, b, front + 66]], 24, 6), 11, { n: 14, squash: 1.3 }); }),
    solid('fridge_hinges', 'plastic_black', (m) => { for (const y of [top, split]) box(m, [w - 70, w - 6], [y - 4, y + 7], [560, 668], 3); }),
    solid('fridge_notes', 'paper_white', (m) => { for (const [x, y, a, b] of [[60, 1010, 110, 150], [210, 960, 90, 90], [150, 1420, 130, 95]]) { const t = (r() - 0.5) * 0.14; m.setBasis([x, y, front + 69], [Math.cos(t), Math.sin(t), 0], [-Math.sin(t), Math.cos(t), 0], [0, 0, 1]); sheet(m, (u, v) => [(u - 0.5) * a, (v - 0.5) * b, 1 + 9 * (1 - v) ** 3 * (0.3 + u)], 5, 8, 0.4, { size: [a, b] }); } }),
    solid('fridge_magnets', 'plastic_red', (m) => { for (const [x, y] of [[60, 1072], [212, 996], [152, 1458]]) { m.setBasis([x, y, front + 69]); turn(m, [[0, 0], [11, 0], [11, 5, 3], [0, 7]], 20); } })];
}

export function kettle() {
  return [solid('kettle', 'steel_brushed', (m) => { m.setBasis([0, 0, 0], ...FLAT); turn(m, [[0, 0], [88, 0, 6], [98, 30, 30], [84, 96, 40], [48, 130, 14], [44, 134, 2], [40, 138, 3], [0, 146]], 48, { seg: 6 }); m.setBasis(); tube(m, curve([[70, 60, 0], [104, 92, 0], [128, 128, 0]], 5), (t) => 20 - 9 * t, { n: 16, cap: 'flat' }); }),
    solid('kettle_handle', 'plastic_black', (m) => { tube(m, bend([[-66, 112, 0], [-78, 214, 0], [50, 222, 0], [62, 116, 0]], 42, 8), 8, { n: 12, squash: 1.4 }); m.setBasis([0, 145, 0], ...FLAT); turn(m, [[0, 0], [7, 0], [6, 8, 2], [14, 16, 5], [0, 26]], 20); })];
}
export function toaster() {
  return [solid('toaster', 'steel_brushed', (m) => { m.setBasis([0, 14, 0], ...FLAT); m.slab(plate(-135, 135, -82, 82, 34, 8), 0, 175, 26, { seg: 6 }); }),
    solid('toaster_slots', 'plastic_black', (m) => { for (const z of [-32, 32]) { m.setBasis([0, 189, z], ...FLAT); m.loft(plate(-98, 98, -13, 13, 5, 3), profile([[0, -1], [0, 2, 1.5], [-3, 3, 1], [-4, 0.6]])).cap(offset(plate(-98, 98, -13, 13, 5, 3), -4), [], 0.6).cap(plate(-98, 98, -13, 13, 5, 3), [], -1, false); } m.setBasis(); box(m, [-132, 132], [0, 18], [-78, 78], 6); box(m, [133, 150], [110, 124], [-20, 20], 4); m.setBasis([134, 50, 0], [0, 0, -1], [0, 1, 0], [1, 0, 0]); turn(m, [[0, 0], [17, 0], [15, 12, 3], [0, 13]], 24); })];
}
export const mug = (name, material = 'porcelain') => solid(name, material, (m) => { m.setBasis([0, 0, 0], ...FLAT); turn(m, [[0, 2], [30, 2], [32, 0, 1], [38, 3, 3], [41, 95, 2], [37, 95, 2], [35, 8, 6], [0, 7]], 32); m.setBasis(); tube(m, bend([[37, 76, 0], [72, 74, 0], [66, 24, 0], [37, 22, 0]], 20, 6), 5, { n: 10, squash: 1.4 }); });
export function canisters() {
  return [160, 130, 105].flatMap((h, i) => { const x = [-125, 0, 110][i], r = h * 0.36; return [solid(`canister_${i + 1}`, 'porcelain', (m) => { m.setBasis([x, 0, 0], ...FLAT); turn(m, [[0, 0], [r - 3, 0], [r, 4, 3], [r, h, 3], [r - 5, h + 1], [r + 2, h + 2, 1], [r + 2, h + 10, 4], [r * 0.4, h + 17, 5], [10, h + 18], [8, h + 24, 2], [14, h + 32, 6], [0, h + 40]], 36); }),
    solid(`canister_label_${i + 1}`, 'box_labels', (m) => sheet(m.setBasis([x, h * 0.52, 0]), (u, v) => { const a = (u - 0.5) * 1.1; return [Math.sin(a) * (r + 0.5), (v - 0.5) * h * 0.4, Math.cos(a) * (r + 0.5)]; }, 10, 1, 0.4, { uv: (u, v) => [(2 + u) / 4, (3 + (i + v) / 3) / 4] }))]; });
}
export const paperTowel = () => [solid('towel_holder', 'wood_oak', (m) => { m.setBasis([0, 0, 0], ...FLAT); turn(m, [[0, 0], [82, 0, 2], [82, 14, 5], [10, 16], [9, 320, 4], [14, 334, 7], [0, 342]], 36); }), solid('towel_roll', 'paper_white', (m) => { m.setBasis([0, 18, 0], ...FLAT); turn(m, [[20, 0], [66, 0, 2], [66, 278, 2], [20, 278], [20, 0]], 40); m.setBasis([0, 18, 0]); sheet(m, (u, v) => [66 + 1.4 + 6 * (1 - u) ** 2, v * 278, -(1 - u) * 60], 5, 1, 0.5, { size: [60, 278] }); })];
export const soapSet = () => [solid('soap_bottle', 'soap_green', (m) => { m.setBasis([0, 0, 0], ...FLAT); taper(m, plate(-34, 34, -20, 20, 18, 5), [[0.92, 0], [1, 5], [1, 120], [0.9, 150], [0.42, 176], [0.36, 184]]); m.setBasis([90, 0, 10]); box(m, [-52, 52], [0, 26], [-34, 34], 7); }), solid('soap_cap', 'plastic_white', (m) => { m.setBasis([0, 182, 0], ...FLAT); turn(m, [[0, 0], [15, 0], [14, 22, 2], [6, 26, 2], [5, 36, 2], [0, 37]], 20); })];
/** Wire dish rack with plates. */
export const dishRack = () => [solid('dish_rack', 'steel_polished', (m) => {
  for (const y of [18, 95]) tube(m, plate(-210, 210, -150, 150, 30, 5).map((p) => [p.x, y, p.y]), 3.2, { n: 7, closed: true });
  for (let i = -9; i <= 9; i++) tube(m, bend([[i * 21, 95, -150], [i * 21, 18, -150], [i * 21, 18, 150], [i * 21, 95, 150]], 10, 3), 1.7, { n: 5 });
  for (const s of [-1, 1]) for (const z of [-1, 1]) tube(m, [[s * 190, 0, z * 140], [s * 190, 18, z * 140]], 4, { n: 8 });
}), solid('plates', 'porcelain', (m) => { for (let i = 0; i < 5; i++) { const s = Math.sin(0.16), c = Math.cos(0.16); m.setBasis([-150 + i * 42, 145, 0], [0, 0, -1], [s, c, 0], [c, -s, 0]); turn(m, [[0, 0], [66, 0, 2], [72, 4, 4], [126, 17, 3], [127, 20, 1.5], [70, 8, 4], [0, 4]], 44); } })];

/** Round pedestal table, 950 across. */
export const roundTable = () => [solid('kitchen_table_top', 'wood_oak', (m) => { m.setBasis([0, 0, 0], ...FLAT); m.loft(circle(475, 72), profile([[-22, 716], [-4, 716, 3], [0, 730, 8], [-3, 742, 5], [-12, 745, 3]]), { uv: (x, y) => [x / 64, y / 64] }).cap(circle(463, 72), [], 745).cap(circle(453, 72), [], 716, false); }),
  solid('kitchen_table_foot', 'wood_oak', (m) => { m.setBasis([0, 0, 0], ...FLAT); turn(m, [[0, 130], [62, 130], [74, 170, 20], [58, 230, 20], [40, 260, 8], [46, 300, 10], [66, 430, 60], [48, 560, 30], [56, 600, 8], [90, 640, 20], [150, 700, 6], [150, 716], [0, 716]], 36, { seg: 5 }); m.setBasis(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.785, c = Math.cos(a), s = Math.sin(a); tube(m, curve([[c * 30, 190, s * 30], [c * 130, 190, s * 130], [c * 250, 90, s * 250], [c * 345, 32, s * 345], [c * 375, 26, s * 375]], 6), (t) => 34 - 10 * t, { n: 14, squash: 0.8 }); } })];
export const fruitBowl = () => [solid('fruit_bowl', 'porcelain', (m) => { m.setBasis([0, 0, 0], ...FLAT); turn(m, [[0, 0], [52, 0, 2], [54, 8, 3], [100, 34, 30], [138, 78, 3], [134, 80, 2], [96, 42, 30], [0, 16]], 44, { seg: 5 }); }), solid('fruit', 'plastic_red', (m) => { for (const [x, y, z, q] of [[-45, 58, 10, 0.2], [34, 60, 44, -0.3], [30, 58, -46, 0.4], [-20, 60, -62, 0], [2, 100, 2, 0.3]]) { m.setBasis([x, y - 34, z], [Math.cos(q), Math.sin(q), 0], [0, 0, -1], [-Math.sin(q), Math.cos(q), 0]); turn(m, [[0, 4], [14, 0, 6], [36, 30, 28], [30, 62, 22], [8, 70, 8], [0, 60]], 24, { seg: 6 }); } }),
  solid('fruit_stalks', 'bark', (m) => { for (const [x, y, z] of [[-45, 86, 10], [34, 88, 44], [30, 86, -46], [2, 128, 2]]) tube(m, [[x, y, z], [x + 2, y + 9, z + 2], [x + 6, y + 18, z + 3]], 1.4, { n: 6 }); })];
/** Slim pedal bin. */
export const pedalBin = () => [solid('pedal_bin', 'steel_brushed', (m) => { m.setBasis([0, 0, 0], ...FLAT); turn(m, [[0, 30], [146, 30, 2], [146, 560, 2], [0, 560]], 48); turn(m, [[0, 562], [149, 562, 2], [149, 590, 8], [120, 622, 60], [0, 636]], 48, { seg: 6 }); }), solid('pedal_bin_base', 'plastic_black', (m) => { m.setBasis([0, 0, 0], ...FLAT); turn(m, [[0, 0], [150, 0, 2], [150, 32, 4], [0, 32]], 48); m.setBasis(); box(m, [-36, 36], [10, 18], [140, 196], 4); })];
/** Month calendar on the wall, picture on top. */
export const calendar = () => [solid('calendar_page', 'box_labels', (m) => m.slab(plate(-140, 140, -200, -2, 1, 1), 0, 2, 0.5, { seg: 1, uv: (x, y) => [(x + 140) / 280 / 4, (3 + (y + 200) / 198) / 4] })), solid('calendar_picture', 'print_art', (m) => m.slab(plate(-140, 140, 2, 200, 1, 1), 0, 2, 0.5, { seg: 1, uv: face01(280, 198, 0, 101, [1, 1, 2, 2]) })), solid('calendar_rings', 'steel_polished', (m) => { for (let i = -10; i <= 10; i++) tube(m, Array.from({ length: 10 }, (_, k) => [i * 12, 5 * Math.sin(k / 5 * Math.PI), 1 + 4 * Math.cos(k / 5 * Math.PI)]), 0.8, { n: 5, closed: true }); })];
