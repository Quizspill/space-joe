// Trees, shrubs and hedges for the street and yards. Every plant grows from its own seed: no two share a shape.
// All of it is solid shape: stems, twigs, and leaf blades folded along the rib with their outline modelled. Millimetres, y up, zero on the ground.
import { curve, lerp, random, solid, tube } from '../props/kit.js';

const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mix = (...pairs) => [0, 1, 2].map((k) => pairs.reduce((s, [v, f]) => s + v[k] * f, 0)), UP = [0, 1, 0];
const ball = (r) => { const z = 2 * r() - 1, a = r() * 6.2832, q = Math.sqrt(1 - z * z); return [q * Math.cos(a), z, q * Math.sin(a)]; };
const along = (line, t) => { const k = Math.min(line.length - 2, Math.floor(t * (line.length - 1))), f = t * (line.length - 1) - k; return line[k].map((v, q) => lerp(v, line[k + 1][q], f)); };

// Right half of each blade, stem to tip: [across, along] for a leaf 1 wide and 1 long, and its faces. The left half is the mirror image.
const BLADES = {
  lobed: [[[0, 0], [0.34, 0.08], [0.27, 0.27], [0.52, 0.52], [0.24, 0.66], [0, 1]], [[0, 1, 2], [0, 2, 4], [2, 3, 4], [0, 4, 5]]], // maple with five points
  star: [[[0, 0], [0.52, 0.4], [0.27, 0.62], [0, 1]], [[0, 1, 2], [0, 2, 3]]], // maple with three points
  oval: [[[0, 0], [0.42, 0.28], [0.4, 0.66], [0, 1]], [[0, 1, 2], [0, 2, 3]]],
  kite: [[[0, 0], [0.5, 0.45], [0, 1]], [[0, 1, 2]]],
};
/** One leaf from p along dir, its upper face towards `face`. */
function blade(m, kind, p, dir, face, len, w, fold) {
  const side = unit(cross(dir, face)), n = cross(side, dir), [half, faces] = BLADES[kind];
  for (const s of [1, -1]) {
    const pts = half.map(([a, l]) => mix([p, 1], [dir, l * len], [side, s * a * w], [n, -a * w * fold - l * l * len * 0.16])), nn = unit(mix([n, 1], [side, s * fold], [face, 0.45]));
    // colour comes from the middle of the leaf picture only, well inside its cut-out edge: the outline is the shape itself
    const v = pts.map((q, i) => m.vert(...q, ...nn, [0.5 + s * half[i][0] * 0.16, 0.2 + half[i][1] * 0.45]));
    for (const [a, b, c] of faces) if (s > 0) m.tri(v[a], v[b], v[c]); else m.tri(v[a], v[c], v[b]);
  }
}
/** Pointed twig with three sides, closed at the thick end. */
function twig(m, a, b, rad) {
  const d = unit(mix([b, 1], [a, -1])), x = unit(cross(d, Math.abs(d[1]) < 0.9 ? UP : [1, 0, 0])), y = cross(d, x);
  const ring = [0, 1, 2].map((i) => { const c = Math.cos(i * 2.0944), s = Math.sin(i * 2.0944); return mix([x, c], [y, s]); }), at = ring.map((q) => mix([a, 1], [q, rad]));
  for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, n = unit(mix([ring[i], 1], [ring[j], 1])); m.tri(m.vert(...at[i], ...n, [0, i / 3]), m.vert(...at[j], ...n, [0, (i + 1) / 3]), m.vert(...b, ...n, [4, i / 3])); }
  const v = at.map((q) => m.vert(...q, ...d.map((c) => -c), [0, 0])); m.tri(v[0], v[2], v[1]);
}
/** Leaves in turn left and right along a twig, more of them towards its tip. Behind those, in the shade, larger and simpler ones. up = how flat they lie. */
function spray(leaves, wood, r, a, b, count, { kind, len, w, rad, centre, droop = 0.35, up = 0.7, shade = 0.5 }) {
  if (rad) twig(wood, a, b, rad);
  const d = unit(mix([b, 1], [a, -1])), side = unit(cross(d, UP));
  for (let i = 0; i < count; i++) {
    const p = along([a, b], 1 - 0.85 * (i / count) ** 1.3), out = unit(mix([p, 1], [centre, -1])), front = i < count * shade, s = len * (0.7 + 0.6 * r()) * (front ? 1 : 1.45);
    const dir = i ? unit(mix([d, 0.55], [side, i % 2 ? 1 : -1], [ball(r), 0.6], [UP, -droop])) : unit(mix([d, 1], [ball(r), 0.3], [UP, -droop]));
    blade(leaves, front ? kind : 'kite', p, dir, unit(mix([out, 1], [UP, up], [ball(r), 0.45])), s, s * w, 0.25 + 0.35 * r());
  }
}
const plant = ([stem, leaf], tint, draw) => { let green; const wood = solid(stem, 'bark', (m) => { green = solid(leaf, 'leaves', (l) => draw(m, l)); }); return [wood, { ...green, tint }]; };

/** Greens, multiplied with the leaf texture. Few on purpose: each one is a draw call. */
const TINTS = ['#ffffff', '#dfe8c4', '#c6d8c4', '#f4ecb4'];

// How a maple grows. trunk = share of its length without limbs, limbs, rise = how steeply they leave, spread = their length, top = length of the upper limbs against the lower ones.
const FORMS = [
  { trunk: 0.5, limbs: 7, rise: 0.45, spread: 0.6, top: 0.62 }, // round
  { trunk: 0.36, limbs: 9, rise: 0.95, spread: 0.47, top: 0.6 }, // tall oval
  { trunk: 0.46, limbs: 6, rise: 0.2, spread: 0.74, top: 0.7 }, // wide and flat
  { trunk: 0.3, limbs: 5, rise: 1.3, spread: 0.72, top: 0.95 }, // vase, limbs from low down
  { trunk: 0.42, limbs: 8, rise: 0.35, spread: 0.68, top: 0.32 }, // pointed
  { trunk: 0.55, limbs: 6, rise: 0.65, spread: 0.56, top: 1.05 }, // heavy crown on a long trunk
];
// Further away: fewer, larger and simpler leaves, still solid. sides = of trunk, limbs, branches.
const TREE = {
  full: { leaves: 8000, len: 160, kind: 'lobed', each: 9, sides: [14, 7, 4], bend: 3 },
  near: { leaves: 5400, len: 200, kind: 'lobed', each: 12, sides: [12, 6, 4], bend: 2 },
  mid: { leaves: 3200, len: 260, kind: 'star', each: 12, sides: [9, 5, 3], bend: 2 },
  far: { leaves: 1500, len: 370, kind: 'kite', each: 12, sides: [6, 3, 3], bend: 1 },
};
/** Street maple, 7 to 10 m at size 1. form = one of FORMS, the seed changes all the rest. */
export function tree(seed, { size = 1, tier = 'mid', form = seed % FORMS.length } = {}) {
  const r = random(seed * 7919), F = FORMS[form], T = TREE[tier], some = (v, k) => v * (1 + (r() - 0.5) * 2 * k), K = size * some(1, 0.07);
  const lean = [(r() - 0.5) * 0.26, 1, (r() - 0.5) * 0.26], heavy = r() * 6.2832, uneven = 0.12 + 0.25 * r(), spin = r() * 6.2832, bare = Math.floor(r() * 12); // heavy = the side with the longer limbs, bare = a lost limb, on some trees
  const limbs = [], ends = [];
  const grow = (from, dir, len, rad, order) => {
    const line = [from]; let d = unit(dir);
    for (let i = 0; i < 4; i++) { d = unit([d[0] + (r() - 0.5) * 0.38, d[1] + (order ? 0.1 : 0.05), d[2] + (r() - 0.5) * 0.38]); line.push(mix([line.at(-1), 1], [d, len / 4])); }
    limbs.push([line, rad, order]); if (order) ends.push([line, order]);
    if (order === 2) return;
    const kids = order ? 4 + Math.floor(r() * 2.4) : F.limbs + Math.floor(r() * 2.4) - 1;
    for (let i = 0; i < kids; i++) {
      const u = i / (kids - 1), t = order ? 0.3 + 0.65 * u : lerp(F.trunk, 1, u), a = spin + i * 2.4 + (r() - 0.5) * 0.9, p = along(line, t);
      if (!order && i === bare) { limbs.push([[p, mix([p, 1], [[Math.cos(a), 0.5, Math.sin(a)], 260 * K])], rad * 0.3, 1]); continue; } // stub of a sawn-off limb
      const reach = order ? some(0.55, 0.25) : F.spread * lerp(1, F.top, u) * (1 + uneven * Math.cos(a - heavy)) * some(1, 0.14);
      grow(p, [Math.cos(a) + d[0] * order * 0.9, order ? 0.3 : F.rise * some(1, 0.35) + 0.5 * u, Math.sin(a) + d[2] * order * 0.9], len * reach, rad * (order ? 0.45 : 0.5) * some(1, 0.15), order + 1);
    }
  };
  grow([0, -120, 0], lean, 5700 * K, 165 * K * some(1, 0.15), 0);
  ends.push([limbs[0][0].slice(-2), 1]);
  const all = ends.flatMap(([line]) => line), lo = [0, 1, 2].map((k) => Math.min(...all.map((p) => p[k]))), hi = [0, 1, 2].map((k) => Math.max(...all.map((p) => p[k]))), centre = lo.map((v, k) => lerp(v, hi[k], k === 1 ? 0.4 : 0.5));
  return plant(['trunk', 'leaves'], TINTS[Math.floor(r() * TINTS.length)], (wood, leaves) => {
    for (const [line, rad, order] of limbs) tube(wood, line.length < 3 ? line : curve(line, order === 2 ? 1 : T.bend), order ? (t) => rad * (1 - 0.65 * t) : (t) => rad * (1 - 0.6 * t) + 120 * K * Math.exp(-t * 30), { n: T.sides[order], cap: 'flat' });
    const sprays = Math.round(T.leaves / T.each), weight = ends.map(([, order]) => (order === 2 ? 1 : 0.7)), sum = weight.reduce((a, b) => a + b);
    let due = 0;
    ends.forEach(([line, order], e) => { for (due += sprays * weight[e] / sum; due >= 1; due--) {
      const a = along(line, order === 2 ? 0.15 + 0.85 * r() ** 0.7 : 0.4 + 0.6 * r()), tip = mix([a, 1], [unit(mix([ball(r), 1], [unit(mix([a, 1], [centre, -1])), 0.6], [UP, 0.15])), K * (420 + 520 * r())]);
      spray(leaves, wood, r, a, tip, T.each, { kind: T.kind, len: T.len * K, w: 0.95, rad: tier === 'far' ? 9 : 6, centre });
    } });
  });
}

const SHRUB = { full: { leaves: 2600, len: 62, kind: 'oval' }, near: { leaves: 1500, len: 88, kind: 'oval' }, mid: { leaves: 900, len: 112, kind: 'oval' }, far: { leaves: 800, len: 125, kind: 'kite' } };
/** Free-growing shrub about [w, h, d]: several stems from the ground, a lumpy crown with shoots that stick out. */
export function shrub(seed, [w, h, d], tier = 'mid') {
  const r = random(seed * 6007), T = SHRUB[tier], leafWidth = 0.42 + 0.35 * r(), low = 0.16 + 0.2 * r(), each = 8;
  const lumps = Array.from({ length: 7 }, () => [unit([r() - 0.5, r() * 0.8 - 0.1, r() - 0.5]), -0.16 + 0.42 * r(), 3 + 5 * r()]);
  const surface = (o) => { const k = 0.86 + lumps.reduce((s, [q, a, f]) => s + a * Math.exp(f * (o[0] * q[0] + o[1] * q[1] + o[2] * q[2] - 1)), 0); return [o[0] * w / 2 * k, h * (low + (1 - low) * (0.5 + o[1] * 0.5) * k), o[2] * d / 2 * k]; };
  const base = () => [(r() - 0.5) * w * 0.2, -40, (r() - 0.5) * d * 0.2], centre = [0, h * 0.4, 0];
  return plant(['shrub_stems', 'shrub_leaves'], TINTS[Math.floor(r() * TINTS.length)], (wood, leaves) => {
    const stems = Array.from({ length: 9 + Math.floor(r() * 5) }, () => { const a = base(), q = surface(ball(r)), end = mix([q, 0.78], [centre, 0.22]), line = [a, mix([a, 0.55], [end, 0.45], [UP, h * 0.12]), end]; tube(wood, line, (t) => 13 - 8 * t, { n: tier === 'far' ? 3 : 5, cap: 'flat' }); return line; });
    for (let i = 0; i < T.leaves / each; i++) {
      const o = ball(r), q = surface(o), shoot = r() < 0.07 ? 1.16 : 0.97 + 0.06 * r(), tip = mix([q, shoot], [centre, 1 - shoot]), from = mix([q, 0.62], [centre, 0.38]);
      const root = i < stems.length * 3 ? along(stems[i % stems.length], 0.5 + 0.5 * r()) : from;
      spray(leaves, wood, r, root, tip, each, { kind: T.kind, len: T.len, w: leafWidth, rad: 3.5, centre, droop: 0.05, shade: 0.75 });
    }
  });
}

const HEDGE = { full: { leaves: 5200, len: 62, kind: 'oval' }, near: { leaves: 3000, len: 100, kind: 'oval' }, far: { leaves: 2100, len: 125, kind: 'kite' } };
/** Clipped hedge [w, h, d]: a row of small trunks, cut faces that wander, a thin spot, and new shoots above the cut. */
export function hedge(seed, [w, h, d], tier = 'far') {
  const r = random(seed * 4001), T = HEDGE[tier], each = 8, ph = [r() * 6, r() * 6, r() * 6], thin = (r() - 0.5) * w * 0.7, leafWidth = 0.5 + 0.2 * r(), slope = (r() - 0.5) * 0.08;
  const bulge = (x, y) => 1 + 0.07 * Math.sin(x * 0.004 + ph[0]) + 0.05 * Math.sin(x * 0.011 + y * 0.006 + ph[1]) - 0.2 * Math.exp(-(((x - thin) / 170) ** 2)), top = (x) => h * (1 + slope * x / w + 0.03 * Math.sin(x * 0.005 + ph[2]));
  return plant(['row_stems', 'row_leaves'], TINTS[Math.floor(r() * 3)], (wood, leaves) => {
    const count = 6 + Math.floor(r() * 3), trunks = Array.from({ length: count }, (_, i) => [(i + 0.5 + (r() - 0.5) * 0.5) / count * w - w / 2, -40, (r() - 0.5) * d * 0.2]);
    for (const a of trunks) for (let k = 0; k < 3; k++) tube(wood, [mix([a, 1], [[k * 9, 0, 0], 1]), [a[0] + (r() - 0.5) * 160, h * 0.35, a[2] + (r() - 0.5) * 160], [a[0] + (r() - 0.5) * 420, h * (0.6 + 0.25 * r()), a[2] + (r() - 0.5) * d * 0.6]], (t) => 14 - 9 * t, { n: 4, cap: 'flat' });
    const faces = [[w * h, 0], [w * h, 1], [w * d, 2], [d * h, 3], [d * h, 4]], sum = faces.reduce((s, [a]) => s + a, 0);
    for (let i = 0; i < T.leaves / each; i++) {
      let pick = r() * sum, f = 0; while (pick > faces[f][0]) pick -= faces[f++][0];
      const x = f === 3 ? -w / 2 : f === 4 ? w / 2 : (r() - 0.5) * w, y = f === 2 ? top(x) : h * (0.07 + 0.93 * r()), z = (f === 0 ? -0.5 : f === 1 ? 0.5 : r() - 0.5) * d * bulge(x, y), out = [f === 3 ? -1 : f === 4 ? 1 : 0, f === 2 ? 1 : 0.15, f === 0 ? -1 : f === 1 ? 1 : 0];
      const tip = mix([[x, y, z], 1], [out, f === 2 && r() < 0.12 ? 150 * r() : -45 * r()]), from = mix([tip, 1], [out, -170 - 90 * r()], [ball(r), 70]);
      spray(leaves, wood, r, from, tip, each, { kind: T.kind, len: T.len, w: leafWidth, rad: 3.5, centre: mix([from, 1], [out, -300]), droop: -0.1, up: 0.25, shade: 0.6 });
    }
  });
}
