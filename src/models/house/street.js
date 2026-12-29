// The view out of the windows: a real 3D street front, a neighbour, and the back yard. Nobody walks here in this stage, so it stops at
// what the windows show. Format: src/CONTRACT.md. Positions: street.parts.js. Parts carry room = 'street', 'side' or 'backyard'.
import { FLAT, bar, box as bevelled, curve, lerp, place, plate, random, sheet, soft, solid, taper, tube as fineTube, turn as fineTurn } from '../props/kit.js';
import { RAISED, panelSlab as finePanels } from '../props/building.js';
import { DRIVEWAY, GROUND, HOUSES, LAMPS, POLES, STRIPS, TREES, X } from './street.parts.js';

const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const quad = (m, pts, n, uvs) => { const v = pts.map((p, i) => m.vert(...p, ...n, uvs[i])); m.tri(v[0], v[1], v[2]); m.tri(v[0], v[2], v[3]); };

// ---------- light version ----------
// Seen through a window, 9 to 40 m away: outlines stay, bevels go, boards and shingles become flat faces whose laps are drawn by the texture.
let light = false;
const few = (n) => (light ? Math.max(3, Math.ceil(n * 0.45)) : n);
const tube = (m, pts, r, o = {}) => fineTube(m, pts, r, { ...o, n: few(o.n ?? 10), ...(light && !o.closed && { cap: 'flat' }) });
const turn = (m, pts, n = 24, o = {}) => (light ? fineTurn(m, pts.map(([r, z]) => [r, z]), Math.max(6, few(n)), o) : fineTurn(m, pts, n, o));
/** Bevelled box, or six plain faces in the light version. */
function box(m, x, y, z, e, o = {}) {
  if (!light) return bevelled(m, x, y, z, e, o);
  const { grain = 'x' } = o, axis = 'xyz'.indexOf(grain), lim = [x, y, z];
  for (let k = 0; k < 3; k++) for (const s of [0, 1]) {
    const [u, v] = [(k + 1) % 3, (k + 2) % 3], n = [0, 0, 0]; n[k] = s ? 1 : -1;
    const pts = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => { const p = []; p[k] = lim[k][s]; p[u] = lim[u][a]; p[v] = lim[v][b]; return p; }), along = v === axis ? [v, u] : [u, v];
    quad(m, s ? pts : pts.reverse(), n, (s ? pts : pts).map((p) => [p[along[0]] / 64, p[along[1]] / 64]));
  }
  return m;
}
/** Panelled door: raised panels, or plain plates on a slab in the light version. */
function panelSlab(m, x0, x1, y0, y1, t, panels, edge, o) {
  if (!light) return finePanels(m, x0, x1, y0, y1, t, panels, edge, o);
  box(m, [x0, x1], [y0, y1], [-t / 2, t / 2 - 8]); for (const [a, b, c, d] of panels) box(m, [a + 25, b - 25], [c + 25, d - 25], [t / 2 - 9, t / 2]);
}

// ---------- leaves, trees, hedges, grass ----------
/** One leaf: a kite folded along its rib. out = direction away from the plant, it softens the shading. */
function leaf(m, p, dir, out, len, w) {
  if (light) { // one triangle with the same length and width
    const across = unit(cross(dir, out)); let q = [[-w / 2, 0], [w / 2, 0], [0, len]].map(([s, l]) => p.map((v, k) => v + dir[k] * l + across[k] * s)), f = unit(cross(q[1].map((v, k) => v - q[0][k]), q[2].map((v, k) => v - q[0][k])));
    if (f[0] * out[0] + f[1] * out[1] + f[2] * out[2] < 0) { q = [q[1], q[0], q[2]]; f = f.map((v) => -v); }
    const v = q.map((x, i) => m.vert(...x, ...unit(f.map((c, k) => c + 0.55 * out[k])), [[0, 0], [1, 0], [0.5, 1]][i])); m.tri(...v); return;
  }
  let side = unit(cross(dir, out)), n = cross(side, dir);
  if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) { side = side.map((v) => -v); n = n.map((v) => -v); }
  const at = (l, s, d) => p.map((v, k) => v + dir[k] * l + side[k] * s - n[k] * d), a = p, b = at(len * 0.42, w / 2, w * 0.14), c = at(len, 0, len * 0.12), d = at(len * 0.42, -w / 2, w * 0.14);
  for (const [q, t] of [[[a, b, c], [[0.5, 0], [1, 0.42], [0.5, 1]]], [[a, c, d], [[0.5, 0], [0.5, 1], [0, 0.42]]]]) {
    let f = unit(cross(q[1].map((v, k) => v - q[0][k]), q[2].map((v, k) => v - q[0][k]))); const flip = f[0] * n[0] + f[1] * n[1] + f[2] * n[2] < 0; if (flip) f = f.map((v) => -v);
    const s = unit(f.map((v, k) => v + 0.55 * out[k])), v = q.map((x, i) => m.vert(...x, ...s, t[i])); if (flip) m.tri(v[0], v[2], v[1]); else m.tri(v[0], v[1], v[2]);
  }
}
const ball = (r) => { const z = 2 * r() - 1, a = r() * 6.2832, q = Math.sqrt(1 - z * z); return [q * Math.cos(a), z, q * Math.sin(a)]; };
/** Street maple, about 8.5 m: trunk, three orders of branches, leaves in clusters round the twigs. */
export function tree(seed, { perTwig = 150, size = 1, far = false } = {}) {
  const r = random(seed), twigs = [], limbs = [];
  const grow = (from, dir, len, rad, order) => {
    const line = [from]; let d = dir;
    for (let i = 0; i < 4; i++) { d = unit([d[0] + (r() - 0.5) * 0.35, d[1] + 0.09, d[2] + (r() - 0.5) * 0.35]); line.push(line.at(-1).map((v, k) => v + d[k] * len / 4)); }
    limbs.push([light && order === 2 ? [line[0], line[2], line[4]] : curve(line, far || (light && order) ? 1 : order || light ? 2 : 4), rad, order]);
    if (order === 2) { twigs.push(line[2], line[4]); return; }
    const kids = order === 0 ? 7 : 4, spin = r() * 6;
    for (let i = 0; i < kids; i++) {
      const t = order === 0 ? 0.52 + 0.48 * i / (kids - 1) : 0.35 + 0.6 * i / (kids - 1), k = Math.min(3, Math.floor(t * 4)), p = line[k].map((v, q) => lerp(v, line[k + 1][q], t * 4 - k)), a = spin + i * 2.4, up = order === 0 ? 0.35 + 0.9 * (t - 0.5) : 0.25;
      grow(p, unit([Math.cos(a) + d[0] * order * 0.8, up, Math.sin(a) + d[2] * order * 0.8]), len * (order === 0 ? 0.58 - 0.18 * (t - 0.5) : 0.55), rad * (order === 0 ? 0.5 : 0.45), order + 1);
    }
  };
  grow([0, -120, 0], [0.03, 1, 0.02], 5600, 165, 0);
  return [solid('trunk', 'bark', (m) => { for (const [line, rad, order] of limbs) if (!(light && far && order === 2)) tube(m, line, order ? (t) => rad * (1 - 0.6 * t) : (t) => rad * (1 - 0.55 * t) + 130 * Math.exp(-t * 30), { n: (far ? [8, 4, 3] : light ? [16, 8, 3] : [14, 7, 4])[order] }); }),
    solid('leaves', 'leaves', (m) => { for (const c of twigs) for (let i = 0; i < perTwig; i++) { const o = ball(r), q = 780 * (0.35 + 0.65 * r() ** 0.6), p = [c[0] + o[0] * q, c[1] + o[1] * q * 0.72, c[2] + o[2] * q], out = unit([o[0] + p[0] / 6000, o[1] + 0.35, o[2] + p[2] / 6000]), s = size * (115 + 75 * r()); leaf(m, p, unit([o[0] + (r() - 0.5) * 1.2, -0.35 - r() * 0.5, o[2] + (r() - 0.5) * 1.2]), out, s, s * 0.85); } })];
}
/** Clipped hedge or shrub: a dense shell of leaves over a dark core. */
export const hedge = (name, [w, h, d], count, seed, big = light ? 2 : 1) => [solid(`${name}_core`, 'lawn_soil', (m) => (light ? box(m, [130 - w / 2, w / 2 - 130], [0, h - 140], [130 - d / 2, d / 2 - 130]) : soft(m, [w - 130, h - 60, d - 130], Math.min(w, h, d) * 0.3, big > 1 ? 330 : 160, undefined, [0, h / 2 - 30, 0]))), solid(`${name}_leaves`, 'leaves', (m) => {
  const r = random(seed);
  for (let i = 0; i < count; i++) {
    const o = ball(r), k = 1 / Math.max(Math.abs(o[0]), Math.abs(o[1]), Math.abs(o[2])), e = [w, h, d].map((v) => v / 2), round = [0, 1, 2].map((q) => Math.sign(o[q]) * Math.min(1, Math.abs(o[q] * k)) * lerp(1, Math.abs(o[q]), 0.45));
    const p = [round[0] * e[0], h / 2 + round[1] * e[1], round[2] * e[2]].map((v) => v + (r() - 0.5) * 60); if (p[1] < 30) continue;
    const s = (62 + 40 * r()) * big; leaf(m, p, unit([o[0] + (r() - 0.5) * 1.6, 0.3 + r() * 0.6, o[2] + (r() - 0.5) * 1.6]), unit(o), s, s * 0.62);
  }
})];
/** 3 x 3 m of single grass blades. */
export const grass = (seed, n = 3000) => solid('grass', 'grass_blades', (m) => {
  const r = random(seed);
  for (let i = 0; i < n; i++) {
    const x = (r() - 0.5) * 3000, z = (r() - 0.5) * 3000, a = r() * 6.2832, h = 35 + 40 * r() ** 2, w = 3.5 + 2 * r(), c = Math.cos(a), s = Math.sin(a), b = (r() - 0.3) * 30, q = unit([-s * 0.45, 1, c * 0.45]);
    const n2 = unit(cross([2 * w * c, 0, 2 * w * s], [w * c - s * b, h, w * s + c * b])), g = n2[1] < 0 ? -1 : 1, v = [[x - w * c, 0, z - w * s], [x + w * c, 0, z + w * s], [x - s * b, h, z + c * b]].map((p, k) => m.vert(...p, ...unit(n2.map((t, j) => t * g * 0.7 + q[j] * 0.2 * (n2[0] * g * q[0] + n2[2] * g * q[2] > 0 ? 1 : 0))), [k / 2, k === 2 ? 1 : 0]));
    if (g > 0) m.tri(...v); else m.tri(v[0], v[2], v[1]);
  }
});

// ---------- houses ----------
/** Lapped courses on a wall or roof plane. side(y) = [left, right] limits, holes = [x0, x1, y0, y1]. lap = how far each board stands out. */
function courses(m, side, y0, y1, step, lap, holes = [], bend = y1) {
  if (light) { // flat face, split only where openings or the gable make it necessary
    const lines = [...new Set([y0, bend, y1, ...holes.flatMap((h) => [h[2], h[3]])])].filter((v) => v >= y0 && v <= y1).sort((p, q) => p - q);
    for (let i = 1; i < lines.length; i++) {
      const [s, t] = [lines[i - 1], lines[i]], [a0, b0] = side(s), [a1, b1] = side(t), cut = holes.filter((h) => h[2] < t - 0.5 && h[3] > s + 0.5).sort((p, q) => p[0] - q[0]); let x = [a0, a1];
      for (const [c, d] of [...cut.map((h) => [[h[0], h[0]], [h[1], h[1]]]), [[b0, b1], [b0, b1]]]) { if (c[0] > x[0]) { const pts = [[x[0], s, 0], [c[0], s, 0], [c[1], t, 0], [x[1], t, 0]]; quad(m, pts, [0, 0, 1], pts.map((p) => [p[0] / 64, p[1] / 64])); } x = d; }
    }
    return;
  }
  for (let y = y0; y < y1 - 1; y += step) {
    const lines = [y, ...holes.flatMap((h) => [h[2], h[3]]).filter((v) => v > y + 1 && v < y + step - 1), Math.min(y1, y + step)].sort((p, q) => p - q), n = unit([0, lap, step]);
    for (let i = 1; i < lines.length; i++) {
      const [s, t] = [lines[i - 1], lines[i]], [a, b] = side(t), out = (v) => lap * (1 - (v - y) / step), cut = holes.filter((h) => h[2] < t - 0.5 && h[3] > s + 0.5).sort((p, q) => p[0] - q[0]); let x = a;
      if (t - s < 1 || b - a < 20) continue;
      for (const [c, d] of [...cut.map((h) => [h[0], h[1]]), [b, b]]) {
        if (c > x) { quad(m, [[x, s, out(s)], [c, s, out(s)], [c, t, out(t)], [x, t, out(t)]], n, [[x / 64, s / 64], [c / 64, s / 64], [c / 64, t / 64], [x / 64, t / 64]]); if (lap && i === 1) quad(m, [[x, y, 0], [c, y, 0], [c, y, lap], [x, y, lap]], [0, -1, 0], [[x / 64, y / 64 - 0.2], [c / 64, y / 64 - 0.2], [c / 64, y / 64], [x / 64, y / 64]]); }
        x = Math.max(x, d);
      }
    }
  }
}
/** Turned post along y in the current basis (post() of furniture.js always starts from the origin). */
function stem(m, x, z, pts, n) { const [o, A, B, C] = m.b; m.setBasis(o.map((v, k) => v + A[k] * x + C[k] * z), A, C.map((v) => -v), B); turn(m, pts, n); m.setBasis(o, A, B, C); }
/** House plans in millimetres. Ridge along x. Openings per wall [x, y, w, h, look], x seen from outside, y above the floor. front = which wall faces the street. */
const PLANS = {
  gable: { w: 9600, d: 7600, eave: 5300, rise: 0.75, front: 'right', walls: {
    right: [[-1900, 700, 950, 1500, 'c'], [-300, 700, 950, 1500, 'b'], [-1900, 3400, 900, 1350, 'c'], [1900, 3400, 900, 1350, 's'], [0, 5900, 700, 900, 'n']], front: [[-2900, 800, 900, 1350, 'c'], [600, 800, 900, 1350, 's'], [-2900, 3400, 900, 1250, 'b'], [600, 3400, 900, 1250, 'c'], [3000, 3400, 600, 900, 'n']],
    back: [[-2600, 800, 900, 1350, 's'], [1400, 800, 900, 1350, 'c'], [-2600, 3400, 900, 1250, 'c'], [2400, 3400, 900, 1250, 'b']], left: [[-1700, 800, 900, 1350, 'c'], [1700, 3400, 900, 1350, 's'], [-1700, 3400, 900, 1350, 'b'], [0, 5900, 700, 900, 'n']] }, door: ['right', 1900], porch: true, chimney: [2200, 900] },
  cape: { w: 10400, d: 7800, eave: 2900, rise: 1.0, front: 'front', shutters: true, walls: {
    front: [[-3500, 750, 950, 1450, 'c'], [-1800, 750, 950, 1450, 's'], [1800, 750, 950, 1450, 'b'], [3500, 750, 950, 1450, 'c']], back: [[-3200, 800, 950, 1350, 'c'], [2600, 800, 950, 1350, 's']],
    left: [[-1700, 800, 900, 1350, 's'], [1700, 800, 900, 1350, 'c'], [0, 3600, 900, 1300, 'c']], right: [[-1700, 800, 900, 1350, 'c'], [1700, 800, 900, 1350, 'b'], [0, 3600, 900, 1300, 's']] }, door: ['front', 0], dormers: [-2600, 2600], chimney: [0, -600] },
  ranch: { w: 13800, d: 7600, eave: 2700, rise: 0.42, front: 'front', walls: {
    front: [[-5200, 950, 1250, 1150, 'b'], [-3000, 950, 1250, 1150, 'c'], [1500, 550, 2300, 1600, 's']], back: [[-4200, 950, 1100, 1100, 'c'], [-1200, 950, 1100, 1100, 'b'], [3000, 950, 1100, 1100, 's']], left: [[0, 950, 1100, 1100, 'c']], right: [] }, door: ['front', -900], garage: 5150, chimney: [2900, 300] },
};
const BASE = 450; // floor above the ground

export function streetHouse(kind, siding, unseen = []) { // unseen = walls that Joe cannot see from any window: they stay without windows
  const p = PLANS[kind], { w, d, eave, rise } = p, W = w / 2, D = d / 2, brick = siding === 'brick_red', top = BASE + eave, ridge = top + D * rise, slope = Math.hypot(1, rise), r = random(w), out = {};
  const add = (id, draw) => (out[id] ??= []).push(draw), parts = [];
  // wall space: x to the right seen from outside, y up, z outwards
  const frame = { front: [[0, 0, D], [1, 0, 0], [0, 0, 1], W], back: [[0, 0, -D], [-1, 0, 0], [0, 0, -1], W], right: [[W, 0, 0], [0, 0, -1], [1, 0, 0], D], left: [[-W, 0, 0], [0, 0, 1], [-1, 0, 0], D] };
  const on = (side, id, draw) => add(id, (m) => { const [o, X0, Z] = frame[side]; m.setBasis(o, X0, [0, 1, 0], Z); draw(m); m.setBasis(o, X0, [0, 1, 0], Z); });
  for (const [side, all] of Object.entries(p.walls)) {
    const list = unseen.includes(side) ? [] : all;
    const half = frame[side][3], gable = side === 'left' || side === 'right', holes = list.map(([x, y, a, b]) => [x - a / 2, x + a / 2, BASE + y, BASE + y + b]);
    if (p.door[0] === side) holes.push([p.door[1] - 500, p.door[1] + 500, BASE - 5, BASE + 2130]);
    if (p.garage && side === 'front') holes.push([p.garage - 1250, p.garage + 1250, 0, BASE + 1900]);
    const limit = (y) => { const k = gable && y > top ? half - (y - top) / rise : half; return [-k, k]; };
    on(side, siding, (m) => courses(m, limit, BASE - 60, gable ? ridge : top, brick ? 272 : 102, brick ? 0 : 13, holes, gable ? top : undefined));
    on(side, 'concrete_rough', (m) => { const cut = p.garage && side === 'front' ? [[-half, p.garage - 1250], [p.garage + 1250, half]] : [[-half, half]]; for (const [a, b] of cut) box(m, [a + 20, b - 20], [-400, BASE - 50], [-160, -10], 4); });
    if (!brick) on(side, 'trim_paint', (m) => { for (const s of [-1, 1]) box(m, s < 0 ? [-half - 20, -half + 110] : [half - 110, half + 20], [BASE - 70, top], [-5, 22], 3, { grain: 'y' }); box(m, [-half - 14, half + 14], [BASE - 190, BASE - 50], [-20, 20], 3); });
    for (const [x, y0, a, b, look] of list) { // window: casing, sill, two sashes, dark glass, something behind it
      const y = BASE + y0, h = a / 2;
      on(side, 'trim_paint', (m) => {
        for (const s of [-1, 1]) { box(m, s < 0 ? [x - h - 90, x - h] : [x + h, x + h + 90], [y - 10, y + b + 90], [-90, 30], 4, { grain: 'y' }); box(m, s < 0 ? [x - h, x - h + 45] : [x + h - 45, x + h], [y, y + b], [-62, -30], 4, { grain: 'y' }); }
        box(m, [x - h - 110, x + h + 110], [y + b, y + b + 105], [-90, 40], 5); box(m, [x - h - 120, x + h + 120], [y - 45, y], [-90, 62], 6);
        for (const [c, e, z] of [[0, 60, -30], [b / 2 - 22, b / 2 + 22, -26], [b - 48, b, -30]]) box(m, [x - h, x + h], [y + c, y + e], [z - 34, z], 4);
        const cols = a > 1500 ? 3 : 2; for (let i = 1; i < cols; i++) { const c = x - h + a * i / cols; box(m, [c - 11, c + 11], [y + 40, y + b - 30], [-60, -38], 4, { grain: 'y' }); }
      });
      on(side, 'window_dark', (m) => (light ? box(m, [x - h, x + h], [y, y + b], [-90, -80]) : m.slab(plate(x - h, x + h, y, y + b, 2, 1), -90, -80, 0.5, { seg: 1 })));
      if (look === 'c' || look === 's') on(side, look === 'c' ? 'fabric_curtain' : 'fabric_sheet', (m) => { for (const s of [-1, 1]) sheet(m, (u, v) => [x + s * h * (1 - (s > 0 ? 1 - u : u) * (look === 'c' ? 0.36 : 0.96 - 0.4 * (1 - v) ** 2)), y + 30 + v * (b - 60), -68 + 7 * Math.sin(u * 38)], light ? 7 : 16, light ? 1 : 3, 2, { size: [a, b] }); });
      if (look === 'b') on(side, 'paper_white', (m) => { const k = 0.35 + 0.4 * r(), [o, A, B, C] = m.b; m.setBasis(o.map((v, q) => v - C[q] * 74), A, B, C); courses(m, () => [x - h + 46, x + h - 46], y + b * (1 - k), y + b - 40, 38, 9); box(m, [x - h + 46, x + h - 46], [y + b * (1 - k) - 18, y + b * (1 - k)], [0, 14], 2); m.setBasis(o, A, B, C); });
      if (p.shutters && side === 'front') on(side, 'shutter', (m) => { for (const s of [-1, 1]) { const c = x + s * (h + 90 + 190), q = 185; for (const e of [-1, 1]) box(m, e < 0 ? [c - q, c - q + 45] : [c + q - 45, c + q], [y - 20, y + b + 60], [10, 42], 3, { grain: 'y' }); for (const [e, f] of [[-20, 60], [b / 2, b / 2 + 60], [b - 20, b + 60]]) box(m, [c - q + 45, c + q - 45], [y + e, y + f], [12, 40], 3); const f = [y + 40, y + b / 2, y + b / 2 + 60, y + b - 20]; const [o, A, B, C] = m.b; m.setBasis(o.map((v, k) => v + C[k] * 16), A, B, C); for (const k of [0, 2]) courses(m, () => [c - q + 45, c + q - 45], f[k], f[k + 1], 36, 12); m.setBasis(o, A, B, C); } });
    }
  }
  // front door
  on(p.door[0], 'trim_paint', (m) => { const x = p.door[1]; for (const s of [-1, 1]) box(m, s < 0 ? [x - 590, x - 460] : [x + 460, x + 590], [BASE - 10, BASE + 2130], [-90, 34], 5, { grain: 'y' }); box(m, [x - 620, x + 620], [BASE + 2080, BASE + 2260], [-90, 48], 6); });
  on(p.door[0], kind === 'cape' ? 'plastic_red' : 'wood_walnut', (m) => { const [o, A, B, C] = m.b; m.setBasis(o.map((v, k) => v + A[k] * p.door[1] + B[k] * BASE + C[k] * -40), A, B, C); panelSlab(m, -458, 458, 0, 2080, 40, [[-340, -40, 200, 820], [40, 340, 200, 820], [-340, -40, 960, 1560], [40, 340, 960, 1560], [-340, -40, 1680, 1960], [40, 340, 1680, 1960]], RAISED, { back: false }); });
  on(p.door[0], 'brass_worn', (m) => { const [o, A, B, C] = m.b; m.setBasis(o.map((v, k) => v + A[k] * (p.door[1] + 390) + B[k] * (BASE + 950) + C[k] * -20), A, B, C); turn(m, [[0, 0], [32, 0], [28, 8, 4], [11, 12, 3], [14, 34, 6], [28, 48, 10], [16, 66, 9], [0, 68]], 20); });
  if (p.garage) on('front', 'door_steel', (m) => { const [o, A, B, C] = m.b; for (let i = 0; i < 4; i++) { m.setBasis(o.map((v, k) => v + A[k] * p.garage + B[k] * (20 + i * 580) + C[k] * -70), A, B, C); panelSlab(m, -1245, 1245, 0, 576, 40, [0, 1, 2, 3].map((q) => [-1160 + q * 590, -1160 + q * 590 + 540, 90, 486]), RAISED, { back: false }); } });
  if (p.garage) on('front', 'trim_paint', (m) => { for (const s of [-1, 1]) box(m, s < 0 ? [p.garage - 1350, p.garage - 1240] : [p.garage + 1240, p.garage + 1350], [0, BASE + 1900], [-100, 30], 4, { grain: 'y' }); box(m, [p.garage - 1370, p.garage + 1370], [BASE + 1890, BASE + 2030], [-100, 40], 5); });
  // steps to the door
  const front = { front: 'front', right: 'right' }[p.front], fx = p.door[1];
  const [pw, pd] = p.porch ? [d - 200, 1900] : [1900, 1300], cx = p.porch ? 0 : fx;
  on(front, p.porch ? 'fence_wood' : 'concrete_rough', (m) => { if (!p.porch) box(m, [cx - pw / 2, cx + pw / 2], [-400, BASE - 20], [10, pd], 14); else { for (let i = 0; i < 19; i++) box(m, [cx - pw / 2, cx + pw / 2], [BASE - 45, BASE - 20], [15 + i * 100, 111 + i * 100], 4); box(m, [cx - pw / 2 + 40, cx + pw / 2 - 40], [-300, BASE - 50], [pd - 130, pd - 60], 4); } });
  on(front, 'concrete_rough', (m) => { for (let i = 0; i < 2; i++) box(m, [fx - 750, fx + 750], [-400, BASE - 170 - i * 150], [pd - 20 + i * 290, pd + 290 + i * 290], 12); });
  const railing = (m, a, b, z) => { for (const y of [BASE + 90, BASE + 860]) box(m, [a, b], [y, y + 55], [z - 25, z + 25], 6); const n = Math.round((b - a) / 125); if (light) for (let i = 1; i < n; i++) { const c = a + (b - a) * i / n; box(m, [c - 17, c + 17], [BASE + 140, BASE + 862], [z - 17, z + 17], 0, { grain: 'y' }); } else for (let i = 1; i < n; i++) stem(m, a + (b - a) * i / n, z, [[0, BASE + 140], [20, BASE + 140], [12, BASE + 220], [20, BASE + 480], [12, BASE + 780], [20, BASE + 862], [0, BASE + 862]], 6); };
  if (p.porch) {
    const posts = [-pw / 2 + 90, -1200, fx - 760, fx + 760, pw / 2 - 90].filter((x, i, l) => !i || x - l[i - 1] > 300);
    on(front, 'trim_paint', (m) => {
      for (const x of posts) { box(m, [x - 65, x + 65], [BASE - 20, BASE + 980], [pd - 190, pd - 60], 6, { grain: 'y' }); stem(m, x, pd - 125, [[0, BASE + 970], [62, BASE + 970], [50, BASE + 1040, 20], [58, BASE + 1500, 300], [46, BASE + 2180, 20], [64, BASE + 2230, 8], [64, BASE + 2360], [0, BASE + 2360]], 18); }
      posts.slice(1).forEach((x, i) => { if (x !== fx + 760) railing(m, posts[i] + 65, x - 65, pd - 125); });
      box(m, [-pw / 2, pw / 2], [BASE + 2350, BASE + 2560], [pd - 215, pd - 35], 8); for (const s of [-1, 1]) box(m, s < 0 ? [-pw / 2, -pw / 2 + 180] : [pw / 2 - 180, pw / 2], [BASE + 2350, BASE + 2560], [20, pd - 215], 8, { grain: 'z' }); box(m, [-pw / 2 + 180, pw / 2 - 180], [BASE + 2520, BASE + 2545], [20, pd - 215], 3);
    });
    on(front, 'roof_shingles', (m) => { const [o, A, B, C] = m.b, run = pd + 240, up = 640, l = Math.hypot(run, up), Yv = [0, 1, 2].map((k) => (B[k] * up - C[k] * run) / l), Zv = [0, 1, 2].map((k) => (B[k] * run + C[k] * up) / l); m.setBasis(o.map((v, k) => v + B[k] * (BASE + 2590) + C[k] * run), A, Yv, Zv); courses(m, () => [-pw / 2 - 180, pw / 2 + 180], 0, l, 143, 11); box(m, [-pw / 2 - 180, pw / 2 + 180], [0, l], [-45, -1], 3); });
  } else on(front, 'steel_dark', (m) => { for (const s of [-1, 1]) { const x = fx + s * (pw / 2 - 60); tube(m, [[x, BASE - 20, 60], [x, BASE + 850, 60], [x, BASE + 850, pd - 60], [x, BASE + 520, pd + 540], [x, 100, pd + 540]], 15, { n: 8 }); tube(m, [[x, BASE - 20, pd - 60], [x, BASE + 850, pd - 60]], 15, { n: 8 }); for (let i = 1; i < 8; i++) tube(m, [[x, BASE - 20, 60 + (pd - 120) * i / 8], [x, BASE + 845, 60 + (pd - 120) * i / 8]], 8, { n: 6 }); } });
  if (kind === 'cape') { // hood over the door
    on('front', 'trim_paint', (m) => { for (const s of [-1, 1]) stem(m, fx + s * 800, pd - 120, [[0, BASE - 20], [80, BASE - 20, 4], [80, BASE + 60, 4], [60, BASE + 90, 10], [66, BASE + 900, 500], [52, BASE + 2180, 10], [78, BASE + 2220, 8], [78, BASE + 2310], [0, BASE + 2310]], 20); m.setBasis(...FRONT(D)); bar(m, [[fx - 960, BASE + 2300], [fx + 960, BASE + 2300], [fx + 960, BASE + 2450, 8], [fx, BASE + 3090], [fx - 960, BASE + 2450, 8]], 20, pd); });
    on('front', 'roof_shingles', (m) => gableRoof(m, fx, BASE + 2450, 1060, 0.66, 0, pd + 90));
  }
  // main roof
  const over = 380, eaveY = top - over * rise, run = (D + over) * slope;
  add('roof_shingles', (m) => { for (const s of [1, -1]) { m.setBasis([0, eaveY + 60, s * (D + over)], [s, 0, 0], [0, rise / slope, -s / slope], [0, 1 / slope, s * rise / slope]); courses(m, () => [-W - 300, W + 300], 0, run, 143, 11); } tube(m.setBasis(), [[-W - 300, ridge + 58, 0], [W + 300, ridge + 58, 0]], 62, { n: 12, cap: 'flat' }); });
  add('trim_paint', (m) => {
    for (const s of [1, -1]) { m.setBasis([0, eaveY + 60, s * (D + over)], [s, 0, 0], [0, rise / slope, -s / slope], [0, 1 / slope, s * rise / slope]); box(m, [-W - 296, W + 296], [6, run - 4], [-55, light ? -30 : -2], 3); for (const e of [-1, 1]) box(m, e < 0 ? [-W - 292, -W - 255] : [W + 255, W + 292], [10, run - 20], [-215, -50], 4, { grain: 'y' }); }
    m.setBasis(); for (const s of [1, -1]) { box(m, [-W - 290, W + 290], [eaveY - 150, eaveY + 40], s > 0 ? [D + over - 45, D + over - 12] : [-D - over + 12, -D - over + 45], 4); box(m, [-W - 260, W + 260], [eaveY - 60, eaveY - 40], s > 0 ? [D - 10, D + over - 45] : [-D - over + 45, 10 - D], 2); }
  });
  add('plastic_white', (m) => { for (const s of [1, -1]) { // gutters and downpipes
    m.setBasis([-W - 280, eaveY - 5, s * (D + over + 48)], [0, 0, s], [0, 1, 0], [-s, 0, 0].map((v) => v * -1)); if (s < 0) m.setBasis([W + 280, eaveY - 5, s * (D + over + 48)], [0, 0, -1], [0, 1, 0], [-1, 0, 0]); else m.setBasis([W + 280, eaveY - 5, D + over + 48], [0, 0, 1], [0, 1, 0], [-1, 0, 0]);
    if (s > 0) bar(m, GUTTER, 0, 2 * W + 560); else { m.setBasis([-W - 280, eaveY - 5, -D - over - 48], [0, 0, -1], [0, 1, 0], [1, 0, 0]); bar(m, GUTTER, 0, 2 * W + 560); }
    m.setBasis(); for (const e of [-1, 1]) tube(m, [[e * (W - 60), eaveY - 60, s * (D + over + 40)], [e * (W - 60), eaveY - 160, s * (D + over)], [e * (W - 60), eaveY - 420, s * (D + 65)], [e * (W - 60), 260, s * (D + 65)], [e * (W - 60), 120, s * (D + 260)]], 38, { n: 10, cap: 'flat' }); } });
  for (const x of p.dormers ?? []) { // two dormers with their own window and roof
    const y = top + 700, z0 = D - 900, h = 620;
    add(siding, (m) => { m.setBasis([x, 0, z0], [1, 0, 0], [0, 1, 0], [0, 0, 1]); courses(m, (t) => { const k = t > y + 1500 ? h - (t - y - 1500) / 0.8 : h; return [-k, k]; }, y - 500, y + 2000, 102, 13, [[-400, 400, y + 200, y + 1300]], y + 1500); for (const s of [-1, 1]) { m.setBasis([x + s * h, 0, z0], [0, 0, -s], [0, 1, 0], [s, 0, 0]); courses(m, () => (s > 0 ? [0, 2200] : [-2200, 0]), y - 500, y + 1500, 102, 13); } });
    add('trim_paint', (m) => { m.setBasis([x, 0, z0], [1, 0, 0], [0, 1, 0], [0, 0, 1]); for (const s of [-1, 1]) { box(m, s < 0 ? [-h - 15, -400] : [400, h + 15], [y - 500, y + 1500], [-60, 24], 4, { grain: 'y' }); box(m, s < 0 ? [-400, -355] : [355, 400], [y + 200, y + 1300], [-60, 0], 3, { grain: 'y' }); } for (const [a, b] of [[190, 260], [735, 780], [1260, 1420]]) box(m, [-400, 400], [y + a, y + b], [-55, 10], 4); box(m, [-11, 11], [y + 250, y + 1270], [-50, -20], 3, { grain: 'y' }); });
    add('window_dark', (m) => { m.setBasis([x, 0, z0]); m.slab(plate(-400, 400, y + 200, y + 1300, 2, 1), -80, -70, 0.5, { seg: 1 }); });
    add('roof_shingles', (m) => { m.setBasis([0, 0, z0 - 2300]); gableRoof(m, x, y + 1500, h + 160, 0.8, 0, 2480); });
  }
  const [hx, hz] = p.chimney, ch = ridge + 900; // chimney
  add('brick_red', (m) => { m.setBasis(); box(m, [hx - 380, hx + 380], [top, ch], [hz - 300, hz + 300], 6); box(m, [hx - 430, hx + 430], [ch - 260, ch - 120], [hz - 350, hz + 350], 6); });
  add('concrete_rough', (m) => { m.setBasis(); box(m, [hx - 450, hx + 450], [ch - 4, ch + 70], [hz - 370, hz + 370], 20); });
  add('box_clay', (m) => { for (const s of [-1, 1]) { m.setBasis([hx + s * 180, ch + 60, hz], ...FLAT); turn(m, [[90, 0], [120, 0], [112, 260, 6], [128, 280, 6], [128, 320, 6], [96, 320, 4], [90, 0]], 20); } });
  // porch light and house number
  on(front, 'steel_dark', (m) => { const [o, A, B, C] = m.b; m.setBasis(o.map((v, k) => v + A[k] * (fx + 720) + B[k] * (BASE + 1750)), A, B, C); m.slab(plate(-45, 45, -70, 70, 20), 14, 34, 5); tube(m, [[0, 20, 30], [0, 60, 80], [0, 90, 110]], 9, { n: 8 }); m.setBasis(o.map((v, k) => v + A[k] * (fx + 720) + B[k] * (BASE + 1640) + C[k] * 110), A, C.map((v) => -v), B); turn(m, [[0, 180], [78, 180], [66, 200, 4], [16, 244, 10], [0, 250]], 20); turn(m, [[0, -8], [52, -8], [52, 0], [0, 0]], 20); });
  on(front, 'lamp_glow', (m) => { const [o, A, B, C] = m.b; m.setBasis(o.map((v, k) => v + A[k] * (fx + 720) + B[k] * (BASE + 1640) + C[k] * 110), A, C.map((v) => -v), B); turn(m, [[0, 0], [48, 0], [62, 180], [0, 180]], 20); });
  for (const [id, draws] of Object.entries(out)) parts.push(solid(id === siding ? 'siding' : id, { box_clay: 'brick_red', shutter: 'plastic_black' }[id] ?? id, (m) => { for (const f of draws) f(m); }));
  return p.front === 'right' ? place(parts, { turn: -Math.PI / 2, at: [0, 0, -W / 1000] }) : place(parts, { at: [0, 0, -D / 1000] });
}
const GUTTER = [[-48, -10], [-44, -60, 14], [20, -72, 20], [56, -30, 14], [60, 24, 2], [54, 24, 2], [48, -26, 12], [18, -64, 14], [-38, -54, 10], [-42, -10]];
const FRONT = (d) => [[0, 0, d], [1, 0, 0], [0, 1, 0], [0, 0, 1]];
/** Small gable roof over x = c, eaves at height y, half span h, running z0..z1 in the current basis. */
function gableRoof(m, c, y, h, rise, z0, z1) {
  const [o, A, B, C] = m.b, at = (x, t, z) => o.map((v, k) => v + A[k] * x + B[k] * t + C[k] * z), k = Math.hypot(1, rise);
  for (const s of [1, -1]) {
    m.setBasis(at(c + s * h, y - 40, 0), C.map((v) => -s * v), [0, 1, 2].map((q) => (B[q] * rise - s * A[q]) / k), [0, 1, 2].map((q) => (B[q] + s * rise * A[q]) / k));
    const lim = s > 0 ? [-z1, -z0] : [z0, z1]; courses(m, () => lim, 0, h * k, 143, 11); box(m, lim, [0, h * k], [-50, -1], 3);
  }
  m.setBasis(at(c, y - 40 + h * rise, 0), A, B, C); tube(m, [[0, 0, z0], [0, 0, z1]], 45, { n: 10, cap: 'flat' }); m.setBasis(o, A, B, C);
}

// ---------- street things ----------
const pole = () => [solid('pole', 'fence_wood', (m) => { m.setBasis([0, 0, 0], ...FLAT); turn(m, [[0, -400], [165, -400], [105, 9400, 8], [0, 9420]], 20, { uv: (x, y, s, v) => [v / 64, s / 64] }); m.setBasis(); box(m, [-62, 62], [8640, 8760], [-1250, 1250], 6, { grain: 'z' }); for (const s of [-1, 1]) tube(m, [[70, 8650, s * 700], [90, 8130, 0]], 16, { n: 6 }); }),
  solid('insulators', 'porcelain', (m) => { for (const z of [-1150, 0, 1150]) { m.setBasis([0, z ? 8760 : 9420, z], ...FLAT); turn(m, [[0, 0], [28, 0], [28, 40], [58, 52, 8], [40, 82, 6], [56, 92, 8], [34, 130, 10], [0, 140]], 14); } }),
  solid('transformer', 'steel_galv', (m) => { m.setBasis([260, 7000, 0], ...FLAT); turn(m, [[0, 0], [205, 0, 12], [205, 760, 10], [212, 762, 4], [212, 800, 10], [0, 850]], 28); for (const s of [-1, 1]) turn(m.setBasis([260, 7830, s * 90], ...FLAT), [[0, 0], [38, 0], [26, 40, 6], [38, 60, 6], [26, 90, 6], [36, 112, 6], [10, 170, 4], [0, 172]], 14); m.setBasis(); for (const y of [7180, 7600]) box(m, [90, 130], [y, y + 60], [-90, 90], 4); }),
  solid('drop_wire', 'rubber_black', (m) => { for (const s of [-1, 1]) tube(m, curve([[260, 7990, s * 90], [180, 8300, s * 300], [40, 8740, s * 1150]], 6), 7, { n: 6 }); })];
const lampPost = () => [solid('lamp_post', 'steel_galv', (m) => { m.setBasis([0, 0, 0], ...FLAT); turn(m, [[0, 0], [150, 0, 4], [150, 30, 8], [92, 60, 10], [70, 6200, 4], [0, 6210]], 20); m.setBasis(); tube(m, curve([[0, 6100, 0], [0, 6900, -160], [0, 7180, -900], [0, 7200, -1800]], 8), (t) => 48 - 14 * t, { n: 12 }); m.setBasis([0, 7215, -2050], [1, 0, 0], [0, 0, 1], [0, -1, 0]); taper(m, plate(-150, 150, -330, 330, 110, 6), [[0.55, -90], [0.85, -60], [1, 0], [1, 24], [0.94, 28]]); }), solid('lamp_glass', 'glass_frosted', (m) => { m.setBasis([0, 7188, -2050], [1, 0, 0], [0, 0, 1], [0, -1, 0]); taper(m, plate(-125, 125, -290, 290, 100, 6), [[1, 0], [0.96, 40], [0.7, 80], [0.3, 92]]); })];
const mailbox = (red) => [solid('mail_post', 'fence_wood', (m) => { box(m, [-48, 48], [-300, 1040], [-48, 48], 8, { grain: 'y' }); box(m, [-45, 45], [1040, 1070], [-250, 230], 5, { grain: 'z' }); }), solid('mail_box', red ? 'shelf_steel' : 'steel_galv', (m) => { bar(m, [[-85, 1070, 6], [85, 1070, 6], [85, 1190], ...Array.from({ length: 9 }, (_, i) => { const a = (i + 1) / 10 * Math.PI; return [85 * Math.cos(a), 1190 + 85 * Math.sin(a)]; }), [-85, 1190]], -240, 235); m.setBasis([0, 0, 235]); m.slab(plate(-80, 80, 1078, 1262, 60, 6), 0, 14, 4); box(m, [-14, 14], [1240, 1262], [10, 34], 4); }), solid('mail_flag', 'plastic_red', (m) => { box(m, [86, 92], [1130, 1330], [-60, -40], 1.5); box(m, [86, 92], [1270, 1330], [-60, 40], 1.5); })];
const hydrant = () => [solid('hydrant', 'plastic_red', (m) => { m.setBasis([0, 0, 0], ...FLAT); turn(m, [[0, 0], [150, 0], [150, 34, 6], [105, 44, 6], [98, 480, 6], [135, 492, 4], [135, 524, 5], [112, 540, 8], [98, 640, 50], [40, 690, 20], [0, 694]], 28); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; m.setBasis([124 * Math.cos(a), 520, 124 * Math.sin(a)], ...FLAT); turn(m, [[0, 0], [13, 0], [13, 14, 2], [0, 15]], 6); } }), solid('hydrant_caps', 'steel_galv', (m) => { for (const [X0, Z] of [[[0, 0, -1], [1, 0, 0]], [[0, 0, 1], [-1, 0, 0]], [[1, 0, 0], [0, 0, 1]]]) { m.setBasis(Z.map((v, k) => v * 90 + (k === 1 ? 380 : 0)), X0, [0, 1, 0], Z); turn(m, [[0, 0], [58, 0], [58, 40, 4], [70, 44, 3], [70, 74, 6], [26, 84, 4], [22, 108, 3], [0, 110]], 20); } m.setBasis([0, 690, 0], ...FLAT); turn(m, [[0, 0], [24, 0], [20, 40, 3], [0, 42]], 5); })];
const fencePanel = () => solid('fence', 'fence_wood', (m) => { const r = random(3); for (let i = 0; i < 16; i++) { const x = -1200 + i * 150, h = 1800 + (r() - 0.5) * 16; bar(m.setBasis([0, 0, 20]), [[x + 4, 40], [x + 146, 40], [x + 146, h - 40], [x + 112, h], [x + 38, h], [x + 4, h - 40]], 0, 18, { uv: (a, b) => [b / 64, a / 64 + i * 1.7] }); } m.setBasis(); for (const y of [300, 950, 1580]) box(m, [-1200, 1200], [y, y + 90], [-20, 20], 4); box(m, [-1250, -1150], [-300, 1900], [-110, -18], 5, { grain: 'y' }); });

/** Ground surface: height f(x, z) in millimetres, single-sided. */
function ground(m, [x0, x1], [z0, z1], f, step) {
  const nx = Math.max(1, Math.round((x1 - x0) / step)), nz = Math.max(1, Math.round((z1 - z0) / step)), base = m.p.length / 3;
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const x = lerp(x0, x1, i / nx), z = lerp(z0, z1, j / nz); m.vert(x, f(x, z), z, ...unit([f(x - 20, z) - f(x + 20, z), 40, f(x, z - 20) - f(x, z + 20)]), [x / 64, -z / 64]); }
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = base + i * (nz + 1) + j, b = a + nz + 1; m.tri(a, a + 1, b + 1); m.tri(a, b + 1, b); }
}

/** Row of concrete slabs from z0 to z1 whose top follows the ground f. */
function slabs(m, [a, b], [z0, z1], n, f) {
  for (let i = 0; i < n; i++) { const from = m.p.length; box(m, [a, b], [-160, 0], [lerp(z0, z1, i / n) + 5, lerp(z0, z1, (i + 1) / n) - 5], 9); for (let k = from; k < m.p.length; k += 3) m.p[k + 1] += f(m.p[k + 2]); }
}

/**
 * full = false: the version for looking out of the windows. The neighbour beside the garage is always full, his wall is 6 m away.
 * full = true: every board, shingle and leaf modelled. FUTURE HOOK: for the town stage, when Joe walks up to these houses.
 */
export function buildStreet({ full = false } = {}) {
  light = !full;
  const parts = [], names = new Set();
  const put = (room, group, where, name) => { let p = `${name}_`; for (let i = 2; names.has(p); i++) p = `${name}_${i}_`; names.add(p); parts.push(...place(group, { ...where, prefix: p, room })); };
  const mm = (a) => a.map((v) => v * 1000), S = Object.fromEntries(Object.entries(STRIPS).map(([k, v]) => [k, mm(v)])), [x0, x1] = [X[0] * 1000 - 30000, X[1] * 1000 + 30000], yard = GROUND.yard * 1000, walk = GROUND.walk * 1000, road = GROUND.road * 1000, [d0, d1] = mm(DRIVEWAY);
  const wave = (x, z) => 22 * Math.sin(x * 0.0009 + 1) * Math.sin(z * 0.0011) + 12 * Math.sin(x * 0.0023 + z * 0.0017), soft01 = (t) => { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); };
  const front = (x, z) => lerp(yard - 20, walk - 15, soft01((z - 9000) / 4000)) + wave(x, z) * Math.min(1, Math.max(0, (13000 - z) / 1500));
  const far = (x, z) => lerp(walk - 15, -10, soft01((z - 27300) / 5000)) + wave(x, z) * Math.min(1, (z - 27300) / 1500) * 0.6 + Math.max(0, z - 40000) * 0.03;

  put('street', [solid('lawn', 'lawn_soil', (m) => { ground(m, [d0, x1], [S.lawn[0] - 100, S.lawn[1] + 60], front, full ? 1100 : 1700); ground(m, [x0, x1], [S.lawnFar[0] - 60, S.lawnFar[1]], far, 2400); for (const [z, y] of [[S.verge, walk - 12], [S.vergeFar, walk - 12]]) ground(m, [x0, x1], [z[0] - 40, z[1] + 40], (x, q) => y + 8 * Math.sin(x * 0.002) * Math.sin((q - z[0]) / 1500 * Math.PI), 1500); for (const z of [S.sidewalk, S.sidewalkFar]) ground(m, [x0, x1], z, () => walk - 40, 6000); }),
    solid('road', 'asphalt', (m) => ground(m, [x0, x1], S.road, (x, z) => road + 90 * (1 - ((z - 20150) / 4000) ** 2), full ? 1000 : 2600)),
    solid('kerbs', 'concrete_rough', (m) => { for (let x = x0; x < x1; x += 3000) { box(m, [x + 3, x + 2997], [road - 150, walk], S.kerb, 18); box(m, [x + 3, x + 2997], [road - 150, walk], S.kerbFar, 18); } }),
    solid('sidewalks', 'concrete_rough', (m) => { const r = random(12); for (let x = x0; x < x1; x += 1500) for (const z of [S.sidewalk, S.sidewalkFar]) { const y = walk + (r() - 0.5) * 9; box(m, [x + 5, x + 1495], [y - 100, y], [z[0] + 4, z[1] - 4], 10); } }),
    solid('manhole', 'steel_dark', (m) => { m.setBasis([7200, road + 88, 19400], ...FLAT); turn(m, [[0, 0], [370, 0], [370, 6, 2], [330, 6, 1], [326, 3], [0, 3]], 40); if (!light) for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) if (Math.hypot(i, j) < 6.2) m.slab(plate(i * 48 - 15, i * 48 + 15, j * 48 - 15, j * 48 + 15, 3, 1), 2.5, 6, 1, { seg: 1 }); })], {}, 'street');
  // front yard: driveway, steps, path, shrubs
  put('street', [solid('driveway', 'concrete_rough', (m) => { for (const w of [[d0 + 4, (d0 + d1) / 2 - 4], [(d0 + d1) / 2 + 4, d1 - 4]]) slabs(m, w, [6700, 13000], 4, (z) => lerp(-20, walk, soft01((z - 6700) / 6300)) + 2); for (const z of [14500]) box(m, [d0 - 200, d1 + 200], [walk - 160, walk - 4], [z, z + 1500], 10); }),
    solid('front_steps', 'concrete_rough', (m) => { for (let i = 0; i < 3; i++) box(m, [3700, 5000], [yard - 150, 270 - i * 145], [i ? 6660 + 690 + i * 300 : 6660, 6660 + 1000 + i * 300], 14); slabs(m, [3950, 4750], [8300, 13000], 7, (z) => lerp(yard, walk, soft01((z - 9000) / 4000)) + 8); }),
    solid('step_rail', 'steel_dark', (m) => { for (const x of [3780, 4920]) { tube(m, [[x, 270, 6760], [x, 1150, 6760], [x, 1150, 7600], [x, 800, 8250], [x, -100, 8250]], 17, { n: 10 }); for (let i = 1; i < 7; i++) tube(m, [[x, 270, 6760 + i * 130], [x, 1145, 6760 + i * 130]], 8, { n: 6 }); } })], {}, 'yard');
  const shrub = hedge('shrub', [1150, 850, 900], full ? 1900 : 420, 4), hedgeRow = hedge('row', [2400, 1100, 800], full ? 4200 : 1100, 9);
  light = false; const nearShrub = full ? shrub : hedge('shrub', [1150, 850, 900], 1000, 4, 1.35); light = !full; // right under the living-room windows
  for (const [x, z, t] of [[5650, 7480, 0], [6900, 7480, 2.2], [8100, 7480, 4.1], [9900, 7480, 1]]) put('street', nearShrub, { at: [x / 1000, GROUND.yard - 0.02, z / 1000], turn: t }, 'shrub');
  for (let i = 0; i < 3; i++) { put('street', hedgeRow, { at: [-12.6 + i * 2.35, -0.05, 31.2], turn: i % 2 * Math.PI }, 'hedge'); put('street', hedgeRow, { at: [16.3, -0.18, 8.2 + i * 2.35], turn: Math.PI / 2 + i % 2 * Math.PI }, 'hedge'); }
  for (const x of [20.6, 22.4, 25.6, 27.4, -25, -19]) put('street', shrub, { at: [x, -0.05, 32.7], turn: x }, 'shrub');
  const blades = [grass(1, full ? 3000 : 800), grass(2, full ? 3000 : 800)], lawnAt = (room, x, z, f) => put(room, [blades[(Math.round(x) + Math.round(z)) & 1]], { at: [x, f(x * 1000, z * 1000) / 1000, z], turn: ((Math.round(x * 7 + z * 3)) % 4) * Math.PI / 2 }, 'grass');
  for (const x of [6.45, 9.45, 12.45]) for (const z of [8.3, 11.3]) lawnAt('street', x, z, front);

  // things along the street
  const [p0, l0, box0, box1, hyd] = [pole(), lampPost(), mailbox(true), mailbox(false), hydrant()];
  for (const [x, z] of POLES) put('street', p0, { at: [x, GROUND.walk, z], turn: Math.PI }, 'utility');
  put('street', [solid('wires', 'rubber_black', (m) => { const ends = [-60, ...POLES.map((p) => p[0]), 66]; for (let i = 1; i < ends.length; i++) for (const [z, y] of [[-1150, 8600], [0, 9260], [1150, 8600], [120, 6300]]) tube(m, Array.from({ length: 15 }, (_, k) => { const t = k / 14; return [lerp(ends[i - 1], ends[i], t) * 1000, y - 2600 * t * (1 - t), 25200 + z]; }), z === 120 ? 16 : 9, { n: 5 }); })], {}, 'utility');
  for (const [x, z] of LAMPS) put('street', l0, { at: [x, GROUND.walk, z] }, 'street_lamp');
  put('street', box0, { at: [3.75, GROUND.walk, 15.6] }, 'mailbox'); for (const x of [-10.6, 4.9, 20.6, 34.6]) put('street', box1, { at: [x, GROUND.walk, 24.75], turn: Math.PI }, 'mailbox');
  put('street', hyd, { at: [10.8, GROUND.walk, 15.2], turn: 0.3 }, 'hydrant');
  put('street', [solid('far_paths', 'concrete_rough', (m) => { for (const h of HOUSES.filter((q) => q.name.startsWith('across'))) { const plan = PLANS[h.kind], cx = h.at[0] * 1000 - plan.door[1]; slabs(m, [cx - 550, cx + 550], [27300, h.at[2] * 1000 - 2300], 5, (z) => far(cx, z) + 25); if (plan.garage) { const g = h.at[0] * 1000 - plan.garage; slabs(m, [g - 1400, g + 1400], [27300, h.at[2] * 1000 - 10], 4, (z) => far(g, z) + 25); } } })], {}, 'street');

  // houses: each kind and colour is built once
  const made = {}, house = (h) => {
    const key = h.kind + h.siding + h.name.split('_')[0]; light = !full && h.name !== 'neighbour_left';
const gable = h.kind === 'gable', away = [gable ? 'left' : 'back', h.at[0] < 6 ? (gable ? 'back' : 'right') : (gable ? 'front' : 'left')]; // behind, and the side turned away from Joe's windows
    made[key] ??= streetHouse(h.kind, h.siding, light && h.name.startsWith('across') && h.kind !== 'ranch' ? away : []); light = !full; return made[key];
  };
  for (const h of HOUSES) put(h.name.startsWith('across') ? 'street' : h.name.startsWith('behind') ? 'backyard' : 'side', house(h), { at: h.at, turn: h.turn }, h.name);
  const maple = [3, 8].map((seed) => tree(seed, full ? {} : { perTwig: 32, size: 2.05 })), nearby = full ? maple : [3, 8].map((seed) => tree(seed, { perTwig: 66, size: 1.42 })), distant = [5, 14].map((seed) => tree(seed, { perTwig: full ? 34 : 9, size: full ? 2 : 3.5, far: true }));
  TREES.forEach(([x, z, size, t], i) => put(z < 0 ? 'backyard' : 'street', scaled((i < 2 ? nearby : maple)[i % 2], size), { at: [x, z < 0 ? GROUND.yard : GROUND.walk, z], turn: t }, 'maple'));
  for (let i = 0; i < (full ? 11 : 9); i++) put('street', scaled(distant[i % 2], 1.25), { at: [-42 + i * (full ? 9.3 : 11.4) + (i % 3), 0.35, 48 + (i * 5) % 7], turn: i * 1.3 }, 'far_tree');
  for (let i = 0; i < 5; i++) put('backyard', scaled(distant[i % 2], 1.3), { at: [-22 + i * 11.5, 0, -47 - (i * 3) % 5], turn: i * 2.1 }, 'far_tree');

  // side yard and back yard
  const flat = (x, z) => yard - 20 + wave(x, z);
  put('side', [solid('lawn', 'lawn_soil', (m) => { ground(m, [-30000, -10], [-2060, 6700], flat, 1300); ground(m, [-30000, d0], [S.lawn[0] - 10, S.lawn[1] + 60], front, 1300); })], {}, 'side');
  put('backyard', [solid('lawn', 'lawn_soil', (m) => { ground(m, [-30000, 40000], [-60000, -2060], flat, 2000); })], {}, 'back');
  for (const [x, z] of [[-1.65, 1.2], [-1.65, 4.2], [-4.65, 1.2], [-4.65, 4.2]]) lawnAt('side', x, z, flat);
  for (const x of [2.9, 5.9, 8.9]) for (const z of [-3.7, -6.7]) lawnAt('backyard', x, z, flat);
  const panel = [fencePanel()];
  for (let i = 0; i < 12; i++) put('backyard', panel, { at: [-6.6 + i * 2.4, GROUND.yard - 0.03, -19] }, 'fence');
  for (let i = 0; i < 6; i++) { put('backyard', panel, { at: [-7.8, GROUND.yard - 0.03, -17.8 + i * 2.4], turn: Math.PI / 2 }, 'fence'); put('backyard', panel, { at: [21, GROUND.yard - 0.03, -17.8 + i * 2.4], turn: -Math.PI / 2 }, 'fence'); }
  put('backyard', shrub, { at: [0.4, GROUND.yard - 0.02, -17.9], turn: 1 }, 'back_shrub'); put('backyard', shrub, { at: [9.6, GROUND.yard - 0.02, -17.8], turn: 3 }, 'back_shrub');
  light = false;
  return { name: 'Street and yards', parts };
}
/** Larger or smaller copy of a finished group, one copy per size. */
const sizes = new Map();
function scaled(group, k) {
  if (k === 1) return group;
  return group.map((p) => { const key = `${k}`, own = sizes.get(p.positions) ?? sizes.set(p.positions, {}).get(p.positions); return { ...p, positions: own[key] ??= p.positions.map((v) => v * k), position: p.position.map((v) => v * k) }; });
}
