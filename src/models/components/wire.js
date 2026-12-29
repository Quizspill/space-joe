// Cables: PVC wires with crimped or soldered ends, foam or tape sleeves, torn and frayed ends.
import { curve, circle, add, sub, unit, cross, rng } from './kit.js';

export const GAUGE = { 28: 0.6, 26: 0.65, 24: 0.75, 30: 0.42 }; // outside radius over insulation, mm

// One wire through points. colour: red, black, white, yellow, blue, green. bare: [start, end] mm of stripped copper.
// torn: 0..1 along the wire where it snapped; the two halves bend away from each other and show their strands.
export function wire(k, points, { colour = 'red', r = 0.6, bare = [0, 0], torn = null, step = 0.9, seg = 10 } = {}) {
  const p = relax(curve(points, step), r * 2.2), L = [0];
  for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(...sub(p[i], p[i - 1])));
  const all = L.at(-1), cut = (a, b) => { const out = [pt(a)]; p.forEach((q, i) => { if (L[i] > a + 0.45 && L[i] < b - 0.45) out.push(q); }); return [...out, pt(b)]; };
  const pt = (s) => { let i = 1; while (i < p.length - 1 && L[i] < s) i++; const t = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return p[i - 1].map((v, c) => v + (p[i][c] - v) * Math.min(1, Math.max(0, t))); };
  const skin = (a, b) => k.sweep(`wire_${colour}`, cut(a, b), circle(r, seg));
  const copper = (a, b) => k.sweep('copper_strand', cut(a, b), circle(r * 0.55, 8));
  if (bare[0]) copper(0, bare[0] + 0.6);
  if (bare[1]) copper(all - bare[1] - 0.6, all);
  if (torn === null) { skin(bare[0], all - bare[1]); return all; }
  const c = all * torn, g = 1.1;
  skin(bare[0], c - g); skin(c + g, all - bare[1]);
  for (const [s, end, back] of [[1, c - g, c - g - 1], [-1, c + g, c + g + 1]]) fray(k, pt(end), unit(sub(pt(end), pt(back))), r, s > 0 ? 3 : 8);
  return all;
}
// A cable has a stiffness: smooth the line until no bend is tighter than radius R. The ends stay where they are.
function relax(p, R) {
  for (let round = 0; round < 600; round++) {
    const tight = p.some((q, i) => { if (!i || i === p.length - 1) return false; const a = sub(q, p[i - 1]), b = sub(p[i + 1], q), l = Math.hypot(...a), m = Math.hypot(...b), t = Math.hypot(...sub(unit(b), unit(a))); return t * R > (l + m) / 2; });
    if (!tight) break;
    p = p.map((q, i) => (i && i < p.length - 1 ? q.map((v, k) => (p[i - 1][k] + 2 * v + p[i + 1][k]) / 4) : q));
  }
  return p;
}
// Broken strands fanning out of the insulation
export function fray(k, p, d, r, seed) {
  const q = rng(seed), a = unit(cross(d, Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), b = cross(d, a);
  for (let i = 0; i < 9; i++) {
    const t = i ? i / 8 * 6.283 : 0, m = i ? r * 0.38 : 0, l = 0.7 + q() * 1.5, s = 0.4 + q() * 0.9, at = (f, w) => p.map((v, c) => v + d[c] * f + (a[c] * Math.cos(t) + b[c] * Math.sin(t)) * w);
    k.sweep('copper_strand', curve([at(-0.6, m), at(0, m), at(l * 0.5, m + s * 0.25), at(l, m + s)], 0.4), circle(r * 0.13, 5));
  }
}
// Soft sleeve or tape around a bundle, slightly uneven like real wrapped foam
export function sleeve(k, points, r, material = 'foam_tape', step = 1) {
  const p = curve(points, step);
  k.sweep(material, p, circle(r, 16).map((q, i) => { const f = 1 + 0.06 * Math.sin(3 * i / 16 * 6.283) + (i === 4 ? 0.1 : 0); return { ...q, x: q.x * f, y: q.y * f }; }), { scale: (t) => 1 + 0.05 * Math.sin(t * p.length * 1.1) });
}
// Points of n wires running side by side: offsets across `side`, gently twisting so they never look like one flat strip
export const lanes = (points, n, gap, side, twist = 0) => [...Array(n).keys()].map((i) => points.map((q, j) => {
  const f = j / (points.length - 1), a = twist * Math.sin(f * Math.PI) * Math.PI, w = (i - (n - 1) / 2) * gap, t = unit(sub(points[Math.min(j + 1, points.length - 1)], points[Math.max(j - 1, 0)])), v = cross(t, side);
  return add(q, side.map((c, x) => w * (c * Math.cos(a) + v[x] * Math.sin(a))));
}));
