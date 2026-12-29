// Things that live in a garage: shelving, boxes, tubs, cans, garden tools. Millimetres. Zero on the floor (or on the wall for
// hung things), +z = front. Label pictures: LABELS in ../garage/garage.parts.js.
import { circle, polar } from '../geometry.js';
import { FLAT, alongV, bend, box, curve, face01, fillet, helix, lerp, plate, profile, random, sheet, soft, solid, taper, tube, turn } from './kit.js';

const LABEL = (cell) => [cell % 4, Math.floor(cell / 4), 4, 4];
const up = (m, x = 0, y = 0, z = 0) => m.setBasis([x, y, z], ...FLAT);

/** Boltless steel shelving: slotted angle posts, beams, pressed-wood decks. shelves = heights of the deck tops. */
export function shelving({ w = 1200, d = 450, h = 1830, shelves = [150, 560, 970, 1380, 1810] } = {}) {
  const deck = solid('deck_1', 'stud_wood', (m) => box(m, [-w / 2 + 5, w / 2 - 5], [-12, 0], [-d / 2 + 5, d / 2 - 5], 1), { position: [0, shelves[0], 0] });
  return [solid('posts', 'shelf_steel', (m) => {
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      up(m, a * w / 2, 0, b * d / 2); // L-shaped post with its corner outside
      const L = [[0, 0, 2], [-38 * a, 0, 0.6], [-38 * a, 2 * b, 0.6], [-2 * a, 2 * b, 1], [-2 * a, 38 * b, 0.6], [0, 38 * b, 0.6]], o = fillet(a * b > 0 ? [...L].reverse() : L, { seg: 2 });
      m.loft(o, profile([[0, 6], [0, h]]), { uv: alongV }).cap(o, [], h).cap(o, [], 6, false);
      m.setBasis(); box(m, a > 0 ? [w / 2 - 42, w / 2 + 3] : [-w / 2 - 3, -w / 2 + 42], [0, 14], b > 0 ? [d / 2 - 42, d / 2 + 3] : [-d / 2 - 3, -d / 2 + 42], 4);
    }
  }), solid('slots', 'steel_dark', (m) => { // the punched keyholes, front and side of every post
    const key = fillet([[-5, 4, 4.9], [-2.6, -9, 2.5], [2.6, -9, 2.5], [5, 4, 4.9], [0, 9, 3]], { seg: 2 });
    for (const a of [-1, 1]) for (const b of [-1, 1]) for (let y = 60; y < h - 20; y += 76) {
      if (shelves.some((s) => y > s - 62 && y < s + 6)) continue;
      m.setBasis([a * (w / 2 - 20), y, b * d / 2], [b, 0, 0], [0, 1, 0], [0, 0, b]).cap(key, [], 0.25);
      m.setBasis([a * w / 2, y, b * (d / 2 - 20)], [0, 0, -a], [0, 1, 0], [a, 0, 0]).cap(key, [], 0.25);
    }
  }), solid('beams', 'shelf_steel', (m) => {
    for (const y of shelves) for (const s of [-1, 1]) {
      box(m, [-w / 2 + 3, w / 2 - 3], [y - 50, y + 3], s > 0 ? [d / 2 - 5, d / 2 - 2] : [2 - d / 2, 5 - d / 2], 1); box(m, [-w / 2 + 3, w / 2 - 3], [y - 15, y - 12.5], s > 0 ? [d / 2 - 32, d / 2 - 4] : [4 - d / 2, 32 - d / 2], 1);
      box(m, s > 0 ? [w / 2 - 5, w / 2 - 2] : [2 - w / 2, 5 - w / 2], [y - 50, y + 3], [-d / 2 + 6, d / 2 - 6], 1, { grain: 'z' });
      for (const x of [-w / 2 + 14, w / 2 - 14]) for (const q of [-12, -36]) { m.setBasis([x, y + q, s * (d / 2 - 1)], [s, 0, 0], [0, 1, 0], [0, 0, s]); turn(m, [[0, 0], [5, 0], [5, 2, 1], [0, 3.4]], 10, { seg: 2 }); m.setBasis(); }
    }
  }), ...shelves.map((y, i) => ({ ...deck, name: `deck_${i + 1}`, position: [0, y / 1000, 0] }))];
}

/** Taped cardboard box with a label on the front. */
export function carton(w, h, d, cell, seed = 1) {
  const r = random(seed), sag = 3 + r() * 5, bulge = ([x, y, z]) => { const v = 1 - (2 * y / h) ** 2; return [x + Math.sign(x) * (Math.abs(x) > w / 2 - 4 ? sag * v * (1 - (2 * z / d) ** 2) : 0), y, z + Math.sign(z) * (Math.abs(z) > d / 2 - 4 ? sag * v * (1 - (2 * x / w) ** 2) : 0)]; };
  const front = (x, y) => d / 2 + sag * (1 - (2 * (y - h / 2) / h) ** 2) * (1 - (2 * x / w) ** 2);
  return [solid('box', 'cardboard', (m) => {
    soft(m, [w, h, d], 3, 70, bulge, [0, h / 2, 0]);
    for (const s of [-1, 1]) { const t = 2 + r() * 3; sheet(m, (u, v) => [(v - 0.5) * (w - 3), h + 2 + t * u, s * lerp(d / 2 - 1, 2, u)].map((q, k) => (k === 0 ? q * s : q)), 4, 2, 3.4, { size: [d / 2, w] }); }
  }), solid('tape', 'packing_tape', (m) => {
    const top = h + 8;
    for (const s of [-1, 1]) sheet(m, (u, v) => { const a = u * (w / 2 + 75), x = Math.min(a, w / 2 + 1), y = a > w / 2 ? top - (a - w / 2) : top - 1.5 * Math.sin(a * 0.07); return [s * (x + (a > w / 2 ? sag * 0.4 : 0)), y, s * (0.5 - v) * 48]; }, 14, 1, 0.5, { size: [w / 2, 48] });
  }), solid('label', 'box_labels', (m) => { const lw = Math.min(170, w * 0.55), lh = lw * 0.5, y0 = h * 0.56; sheet(m, (u, v) => { const x = (u - 0.5) * lw, y = y0 + (v - 0.5) * lh + 0.03 * x; return [x, y, front(x, y) + 0.7]; }, 6, 3, 0.4, { uv: (u, v) => face01(1, 1, 0.5, 0.5, LABEL(cell))(u, v) }); })];
}

/** Open cardboard box with its flaps folded out; things can stand inside at y = 6. */
export function openCarton(w, h, d, cell) {
  return [solid('box', 'cardboard', (m) => {
    const t = 4;
    box(m, [-w / 2, w / 2], [0, t], [-d / 2, d / 2], 1);
    for (const s of [-1, 1]) { box(m, [-w / 2, w / 2], [0, h], s > 0 ? [d / 2 - t, d / 2] : [-d / 2, t - d / 2], 1.4); box(m, s > 0 ? [w / 2 - t, w / 2] : [-w / 2, t - w / 2], [0, h], [-d / 2 + t, d / 2 - t], 1.4, { grain: 'z' }); }
    const flap = (len, reach, at) => sheet(m, (u, v) => at((v - 0.5) * len, u * reach * Math.cos(0.5 + u * 0.5), -u * reach * Math.sin(0.35 + u * 0.55)), 6, 2, 3.4, { size: [reach, len] });
    flap(w - 4, d * 0.42, (a, o, y) => [a, h + y, d / 2 + o]); flap(w - 4, d * 0.36, (a, o, y) => [-a, h + y * 0.7, -d / 2 - o]);
    flap(d - 4, w * 0.24, (a, o, y) => [w / 2 + o, h + y * 0.8, -a]); flap(d - 4, w * 0.24, (a, o, y) => [-w / 2 - o, h + y, a]);
  }), solid('label', 'box_labels', (m) => { m.setBasis([0, h * 0.42, d / 2]); m.slab(plate(-75, 75, -36, 36, 2, 2), 0, 0.5, 0.15, { seg: 1, uv: face01(150, 72, 0, 0, LABEL(cell)) }); })];
}

/** Plastic storage tub, hollow, tapering down. Zero on the floor. */
export function tub(w, h, d, { material = 'plastic_blue', lid = true, cell } = {}) {
  const o = plate(-w / 2, w / 2, -d / 2, d / 2, 38, 6), k = 0.88, skin = (y) => lerp(k, 1, y / h), t = 1 - 6 / w;
  const parts = [solid('tub', material, (m) => {
    up(m); taper(m, o, [[k - 0.03, 0], [k, 7], [skin(h * 0.45), h * 0.45], [skin(h * 0.5) + 0.008, h * 0.47], [skin(h - 30) + 0.008, h - 30], [1.05, h - 28], [1.055, h - 22], [1.055, h - 3], [1.045, h], [t, h], [t - 0.005, h - 4], [k * t, 9], [0.3, 8]]);
    for (const s of [-1, 1]) for (const x of [-0.3, -0.1, 0.1, 0.3]) { const z = (y) => s * (d / 2 * (skin(y)) - 1); tube(m.setBasis(), [[x * w, 12, z(12)], [x * w, h * 0.42, z(h * 0.42)]], 5, { n: 8 }); }
  })];
  if (lid) parts.push(solid('lid', material, (m) => {
    up(m); taper(m, o, [[1.03, h - 9], [1.075, h - 9], [1.08, h - 5], [1.08, h + 6], [1.065, h + 10], [0.98, h + 10], [0.965, h + 4], [0.93, h + 4], [0.915, h + 11], [0.88, h + 13], [0.4, h + 13]]);
    for (const x of [-0.24, 0, 0.24]) { m.setBasis(); tube(m, [[x * w, h + 12.5, -d * 0.32], [x * w, h + 12.5, d * 0.32]], 5, { n: 8 }); }
  }));
  if (cell !== undefined) parts.push(solid('label', 'box_labels', (m) => {
    const y = h * 0.68, tilt = (1 - k) * d / 2 / h, l = Math.hypot(1, tilt); m.setBasis([0, y, d / 2 * (skin(y) + 0.008) + 0.4], [1, 0, 0], [0, 1 / l, tilt / l], [0, -tilt / l, 1 / l]);
    m.slab(plate(-70, 70, -32, 32, 2, 2), 0, 0.5, 0.15, { seg: 1, uv: face01(140, 64, 0, 0, LABEL(cell)) });
  }));
  return parts;
}

/** Tangle of old cables that fills a tub: loops, loose ends with plugs. size = room inside [w, h, d]. */
export function cableTangle([w, h, d], seed = 5) {
  const r = random(seed), loops = { rubber_black: 9, plastic_white: 4, plastic_orange: 2 }, parts = [];
  for (const [material, count] of Object.entries(loops)) parts.push(solid(`cables_${material.split('_').pop()}`, material, (m) => {
    for (let i = 0; i < count; i++) {
      const R = 0.24 + r() * 0.2, cx = (r() - 0.5) * w * 0.45, cz = (r() - 0.5) * d * 0.35, y0 = h * (0.45 + 0.5 * r()), rad = 2 + r() * 2.2, tilt = r() * 6.28, turns = 2 + Math.floor(r() * 3), pts = [];
      for (let k = 0; k <= turns * 8; k++) {
        const a = tilt + k / 8 * 6.283, q = R * (0.8 + 0.4 * r());
        pts.push([Math.max(-w / 2 + 8, Math.min(w / 2 - 8, cx + w * q * Math.cos(a))), y0 + h * 0.16 * Math.sin(a + tilt * 2) + (r() - 0.5) * 24, Math.max(-d / 2 + 8, Math.min(d / 2 - 8, cz + d * q * Math.sin(a)))]);
      }
      const end = pts.at(-1); pts.push([end[0] * 0.8, end[1] + 40, end[2] * 0.8]);
      tube(m, curve(pts, 4), rad, { n: 7 });
      const p = pts.at(-1); tube(m, [p, [p[0] - 4, p[1] + 14, p[2] + 3], [p[0] - 9, p[1] + 34, p[2] + 8]], (t) => rad + 3 + 3 * Math.min(1, t * 2), { n: 10 }); // moulded plug
      m.setBasis([p[0] - 9, p[1] + 34, p[2] + 8]); box(m, [-5, 5], [0, 14], [-2.2, 2.2], 0.6); m.setBasis();
    }
  }));
  return parts;
}

/** One-gallon paint can, 165 x 190 mm, with rim, lid, ears and wire handle. */
export function paintCan(cell = 8) {
  const R = 82;
  return [solid('can', 'steel_galv', (m) => {
    up(m); turn(m, [[0, 3], [R - 4, 3], [R - 3, 0, 1], [R + 1, 0, 1], [R + 1, 5, 1], [R - 1, 6], [R - 1, 182], [R + 1, 183, 1], [R + 1, 189, 1.5], [R - 5, 189, 1.5], [R - 6, 184, 1], [R - 12, 184, 1], [R - 13, 188, 1], [R - 18, 188, 1], [R - 20, 182, 2], [0, 182]], 40, { seg: 2 });
    m.setBasis();
    for (const s of [-1, 1]) { m.setBasis([s * (R - 1), 160, 0], [0, 0, -s], [0, 1, 0], [s, 0, 0]); turn(m, [[0, 0], [12, 0], [12, 2, 1], [6, 6, 3], [0, 7]], 16); }
    m.setBasis(); tube(m, Array.from({ length: 17 }, (_, i) => { const a = i / 16 * Math.PI; return [(R + 6) * Math.cos(a), 160 - 92 * Math.sin(a), 18 + 74 * Math.sin(a)]; }), 1.8, { n: 6 });
  }), solid('label', 'box_labels', (m) => { const [c, r] = LABEL(cell), a0 = 0.35; up(m); const arc = Array.from({ length: 41 }, (_, i) => { const a = -Math.PI / 2 - Math.PI + a0 + i / 40 * (2 * Math.PI - 2 * a0); return { x: (R - 1) * Math.cos(a), y: (R - 1) * Math.sin(a), nx: Math.cos(a), ny: Math.sin(a) }; });
    const uv = (x, y, s, v) => [(c + Math.min(1, s / ((R - 1) * (2 * Math.PI - 2 * a0)))) / 4, (r + Math.max(0, Math.min(1, (v - 0.5) / 128))) / 4];
    m.loft(arc, profile([[0, 32], [0.5, 32], [0.5, 160], [0, 160]]), { open: true, uv }); })];
}

/** Bucket with a wire handle. */
export const bucket = (material = 'plastic_orange') => [solid('bucket', material, (m) => turn(up(m), [[0, 4], [100, 4], [104, 0, 2], [110, 0, 2], [138, 262], [146, 263, 1], [148, 274, 3], [135, 274, 2], [107, 12, 4], [0, 10]], 40)),
  solid('bail', 'steel_dark', (m) => { tube(m, Array.from({ length: 21 }, (_, i) => { const a = i / 20 * Math.PI; return [143 * Math.cos(a), 250 - 40 * Math.sin(a), 145 * Math.sin(a)]; }), 2.2, { n: 7 }); })];

/** Galvanised dustbin with ribs, lid and handles. */
export const dustbin = () => [solid('bin', 'steel_galv', (m) => {
  const rib = polar((a) => 213 * (1 + 0.016 * Math.tanh(2.5 * Math.sin(14 * a))), 168);
  up(m); taper(m, rib, [[0.84, 0], [0.86, 4], [0.9, 170], [0.93, 176], [0.9, 184], [0.95, 420], [0.98, 426], [0.95, 434], [1, 600], [1.03, 604], [1.03, 612], [0.99, 612], [0.97, 604]]);
  for (const s of [-1, 1]) { m.setBasis([s * 206, 480, 0], [0, 0, -s], [0, 1, 0], [s, 0, 0]); m.slab(plate(-55, 55, -14, 14, 5), 0, 3, 1); tube(m, bend([[-38, 0, 2], [-38, 0, 20], [-46, -46, 28], [46, -46, 28], [38, 0, 20], [38, 0, 2]], 10), 4, { n: 8 }); }
}), solid('bin_lid', 'steel_galv', (m) => { turn(up(m, 0, 606), [[0, 0], [205, 0], [226, 0, 1], [228, 14, 4], [216, 18, 6], [190, 30, 20], [120, 40, 8], [112, 34, 6], [0, 46]], 56); m.setBasis([0, 648, 0]); tube(m, bend([[-52, -8, 0], [-46, 26, 0], [46, 26, 0], [52, -8, 0]], 14), 5, { n: 8 }); })];

/** Red fuel can with spout and moulded handle. */
export const fuelCan = () => [solid('fuel_can', 'plastic_red', (m) => {
  soft(m, [300, 215, 175], 34, 30, ([x, y, z]) => { const k = 1 + 0.02 * Math.cos(y * 0.09) * (Math.abs(y) < 60 ? 1 : 0); return [x * k, y - (x + 150) * 0.1 * Math.max(0, (y + 20) / 127), z * k]; }, [0, 108, 0]);
  tube(m, bend([[-120, 190, 0], [-112, 252, 0], [70, 236, 0], [82, 176, 0]], 26, 8), (t) => 14 + 2 * Math.cos(t * 6.28), { n: 14, squash: 1.2 });
}), solid('fuel_cap', 'plastic_black', (m) => {
  m.setBasis([112, 176, 0], [0.8, -0.6, 0], [0, 0, -1], [0.6, 0.8, 0]);
  const n = 48, knurl = circle(1, n).map((p, i) => ({ ...p, x: p.x * (i % 2 ? 27 : 25.5), y: p.y * (i % 2 ? 27 : 25.5) })); taper(m, knurl, [[0.95, 0], [1, 2], [1, 24], [0.92, 28], [0.4, 28]]);
}), solid('fuel_spout', 'plastic_orange', (m) => tube(m.setBasis([112, 176, 0], [0.8, -0.6, 0], [0, 0, -1], [0.6, 0.8, 0]), curve([[0, 0, 26], [0, 0, 60], [14, 0, 110], [44, 0, 160]], 6), (t) => 15 - 6 * t, { n: 14, cap: 'flat' }))];

/** Hard cooler with a swing handle. */
export const cooler = () => [solid('cooler', 'plastic_blue', (m) => { up(m); taper(m, plate(-240, 240, -150, 150, 45, 7), [[0.88, 0], [0.92, 6], [0.95, 120], [0.965, 124], [0.97, 236], [0.99, 240], [1, 268], [0.99, 272]]); }),
  solid('cooler_lid', 'plastic_white', (m) => { up(m); taper(m, plate(-244, 244, -154, 154, 47, 7), [[0.98, 272], [1, 275], [1, 306], [0.985, 316], [0.95, 320], [0.8, 321], [0.785, 316], [0.4, 316]]); m.setBasis(); tube(m, bend([[-243, 236, 0], [-262, 246, 0], [-262, 338, 0], [262, 338, 0], [262, 246, 0], [243, 236, 0]], 26, 6), 9, { n: 12 }); })];

/** Garden hose coiled on a wall hanger. Wall space: zero at the hanger's screw plate. */
export const hose = () => [solid('hose_hanger', 'steel_dark', (m) => {
  m.slab(plate(-50, 50, -70, 70, 6), 0, 3, 1); sheet(m, (u, v) => { const a = lerp(-1.25, 1.25, u); return [150 * Math.sin(a), 150 * Math.cos(a) - 150, 3 + v * 150]; }, 18, 3, 2.4, { size: [375, 150] }); sheet(m, (u, v) => { const a = lerp(-1.25, 1.25, u); return [(150 + 40 * v) * Math.sin(a), (150 + 40 * v) * Math.cos(a) - 150, 153 + 8 * v]; }, 18, 2, 2.4, { size: [375, 40] });
}), solid('hose', 'plastic_green', (m) => {
  const r = random(3), pts = [];
  for (let i = 0; i <= 9 * 20; i++) { const a = -Math.PI / 2 + i / 20 * 6.283, layer = Math.floor(i / 60), R = 164 + 17 * layer + 3 * r(), low = Math.max(0, -Math.sin(a)); pts.push([R * (1 + 0.1 * low) * Math.cos(a), R * Math.sin(a) * (1 + low * (0.55 + 0.05 * Math.sin(i * 0.31))) - 150, 20 + (i % 60) / 60 * 110 * (layer % 2 ? -1 : 1) + (layer % 2 ? 110 : 0) + low * 14 * Math.sin(i * 0.31)]); }
  pts.push([60, -480, 120], [90, -640, 90], [70, -800, 70]); tube(m, curve(pts, 2), 8, { n: 9 });
}), solid('hose_end', 'brass_worn', (m) => turn(m.setBasis([70, -795, 70], [1, 0, 0], [0, 0, 1], [0, -1, 0]), [[9, 0], [12, 0, 1], [12, 20, 2], [15, 22, 1], [15, 38, 1], [11, 38], [11, 6], [9, 0]], 20))];

/** Folding aluminium step ladder, folded flat, standing up; +z = front. 1500 high. */
export const stepLadder = () => [solid('ladder', 'steel_brushed', (m) => {
  const H = 1480, rail = (x, z, x2) => { const w = 30, t = 12; m.setBasis([x, 0, z], [1, 0, 0], [0, 0, -1], [(x2 - x) / Math.hypot(x2 - x, H), H / Math.hypot(x2 - x, H), 0]); box(m, [-t / 2, t / 2], [-w, w], [30, H], 3, { grain: 'z' }); m.setBasis(); };
  for (const s of [-1, 1]) { rail(s * 225, 22, s * 165); rail(s * 215, -44, s * 160); }
  for (let i = 1; i <= 5; i++) { const y = i * 255, x = lerp(225, 165, y / H) - 6; box(m, [-x, x], [y - 5, y], [-5, 62], 1.5); box(m, [-x, x], [y - 28, y], [59, 63], 1.5); for (let k = 0; k < 7; k++) box(m, [-x + 4, x - 4], [y - 1, y + 1.4], [2 + k * 8, 5 + k * 8], 0.7); if (i % 2) tube(m, [[-x, y, -44], [x, y, -44]], 8, { n: 10 }); }
}), solid('ladder_top', 'plastic_red', (m) => { up(m, 0, 1470, 0); m.slab(plate(-190, 190, -70, 75, 18, 5), 0, 45, 8); }),
solid('ladder_feet', 'rubber_black', (m) => { for (const s of [-1, 1]) for (const [x, z] of [[227, 22], [217, -44]]) box(m, [s * x - 12, s * x + 12], [0, 42], [z - 34, z + 34], 4); })];

// ---------- long-handled tools: they stand on y = 0, handle up, front = +z ----------
const handle = (m, y0, y1, r = 14, x = 0) => tube(m, [y0, lerp(y0, y1, 0.3), lerp(y0, y1, 0.6), lerp(y0, y1, 0.9), y1].map((y) => [x, y, 0]), (t) => r * (1 + 0.08 * Math.sin(t * 9)), { n: 14 });

export const cornBroom = () => [solid('broom_handle', 'wood_handle', (m) => handle(m, 300, 1400, 12)), solid('broom_head', 'bristle_straw', (m) => {
  const r = random(11);
  up(m); taper(m, plate(-60, 60, -20, 20, 19, 5), [[2.05, 8], [2.1, 14], [1.9, 120], [1.45, 230], [0.7, 330], [0.42, 380], [0.36, 390]]); m.setBasis();
  for (let i = 0; i < 260; i++) { const a = r() * 6.283, c = Math.cos(a), s = Math.sin(a), q = Math.sqrt(0.75 + 0.25 * r()), x = 124 * c * q, z = 40 * s * q; tube(m, [[x * 0.72, 210, z * 0.75], [x * 0.95, 100, z * 1.02], [x + (r() - 0.5) * 8, r() * 9, z * 1.05]], 1.5, { n: 3, cap: 'flat' }); }
}), solid('broom_binding', 'plastic_red', (m) => { for (const [y, k] of [[205, 1.53], [185, 1.61], [165, 1.7]]) { const o = plate(-60 * k, 60 * k, -20 * k, 20 * k, 19 * k, 5); tube(m, o.map((p) => [p.x, y, p.y]), 1.8, { n: 6, closed: true }); } tube(m, helix(15, 0, 44, 11, 14).map(([a, b, c]) => [a, 372 + c, b]), 2, { n: 5 }); })];

export const spade = () => [solid('spade_handle', 'wood_handle', (m) => { handle(m, 330, 960, 15); tube(m, [[-52, 1052, 0], [52, 1052, 0]], 13, { n: 14 }); for (const s of [-1, 1]) tube(m, curve([[0, 940, 0], [s * 24, 978, 0], [s * 50, 1010, 0], [s * 52, 1052, 0]], 5), 10, { n: 12 }); }),
  solid('spade_blade', 'steel_dark', (m) => { sheet(m, (u, v) => { const x = (u - 0.5) * 2, y = v * 290 + 85 * x * x * (1 - v); return [x * 92 * (0.94 + 0.06 * v), y, 14 * x * x + 10 * Math.sin(v * 3)]; }, 12, 10, 2.6, { size: [184, 290] }); for (const s of [-1, 1]) tube(m, [[s * 20, 290, 4], [s * 88, 290, 14]], 5, { n: 8 }); tube(m, [[0, 200, 4], [0, 290, 4], [0, 330, 0], [0, 500, 0]], (t) => 8 + 9.5 * Math.min(1, t * 2), { n: 16 }); })];

export const snowShovel = () => [solid('snow_handle', 'steel_galv', (m) => { tube(m, [[0, 250, 30], [0, 700, 8], [0, 1180, 0]], 13, { n: 14 }); }), solid('snow_scoop', 'plastic_blue', (m) => {
  sheet(m, (u, v) => { const x = (u - 0.5) * 2, a = v * 1.35; return [x * 230, 360 * Math.sin(a) / Math.sin(1.35), 150 * (1 - Math.cos(a)) * 0.9 + 22 * x ** 8 + (Math.abs(Math.sin(x * 9.4)) > 0.92 ? 3 : 0)].map((q, k) => (k === 2 ? 118 - q : q)); }, 40, 12, 4, { size: [460, 400] });
  tube(m, [[0, 140, 98], [0, 260, 62], [0, 400, 26]], (t) => 14 + 5 * Math.sin(3.14 * t), { n: 14 });
}), solid('snow_grip', 'plastic_black', (m) => { tube(m, [[-58, 1290, 0], [58, 1290, 0]], 14, { n: 14 }); for (const s of [-1, 1]) tube(m, curve([[0, 1160, 0], [s * 28, 1210, 0], [s * 56, 1240, 0], [s * 58, 1290, 0]], 5), 10, { n: 10 }); })];

export const leafRake = () => [solid('rake_handle', 'wood_handle', (m) => handle(m, 330, 1560, 12)), solid('rake_head', 'steel_galv', (m) => {
  for (let i = 0; i < 19; i++) { const a = (i / 18 - 0.5) * 1.35, L = 400 - 60 * a * a; tube(m, bend([[Math.sin(a) * 25, 350, 0], [Math.sin(a) * L * 0.62, 350 - Math.cos(a) * L * 0.62 + 20, 6], [Math.sin(a) * L, 350 - Math.cos(a) * L + 55, 10], [Math.sin(a) * (L + 14), 350 - Math.cos(a) * (L + 14) + 55, 50]], 12, 4), 2.4, { n: 6, squash: 0.6 }); }
  sheet(m, (u, v) => { const a = (u - 0.5) * 1.35, R = 190 + v * 18; return [Math.sin(a) * R, 350 - Math.cos(a) * R + 14, 8]; }, 20, 1, 2, { size: [250, 18] }); tube(m, [[0, 330, 0], [0, 350, 0], [0, 440, 0]], 15, { n: 16 });
})];

/** Wall clock with separate hands: rotation[2] = -angle. Wall space, zero in the middle. Hands are set to 7:00. */
export function wallClock(r = 140, name = 'clock') {
  const hand = (len, w) => (m) => m.slab(fillet([[-w, -len * 0.22, 2], [w, -len * 0.22, 2], [w * 0.5, len, 1], [-w * 0.5, len, 1]], { seg: 2 }), 0, 1.4, 0.4, { seg: 1 });
  return [solid(`${name}_case`, 'plastic_black', (m) => { turn(m, [[0, 0], [r - 6, 0], [r, 8, 4], [r, 30, 9], [r - 11, 34, 4], [r - 14, 17, 1], [0, 17]], 56); }),
    solid(`${name}_face`, 'paper_white', (m) => m.slab(circle(r - 14, 56), 17.5, 24, 0.3, { seg: 1 })),
    solid(`${name}_marks`, 'plastic_black', (m) => { for (let i = 0; i < 60; i++) { const a = i / 60 * 6.2832, big = i % 5 === 0, c = Math.cos(a), s = Math.sin(a); m.setBasis([0, 0, 24], [c, s, 0], [-s, c, 0], [0, 0, 1]); box(m, [(r - 18) - (big ? r * 0.17 : r * 0.05), r - 18], big ? [-r * 0.021, r * 0.021] : [-0.9, 0.9], [0, 0.5], 0.15); } }),
    solid(`${name}_hand_hour`, 'plastic_black', hand(r * 0.5, 5), { position: [0, 0, 26] }), solid(`${name}_hand_minute`, 'plastic_black', hand(r * 0.76, 3.6), { position: [0, 0, 28] }),
    solid(`${name}_glass`, 'glass_window', (m) => turn(m, [[0, 30.5], [r - 14, 30.5], [r - 14, 31.5], [r * 0.5, 34.5, 40], [0, 35]], 40))].map((q) => (q.name.endsWith('hour') ? { ...q, rotation: [0, 0, -7 / 12 * 2 * Math.PI] } : q));
}
