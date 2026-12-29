// Lithium cells and packs. Local frame: pouch lies flat, x = length (wires leave at +x), y = width, z = thickness from 0 up.
import { roundRect, circle, offset, Path, poly, rng, move, curve, add, sub, cross, unit } from './kit.js';
import { gullChip } from './chips.js';
import { resistor, capacitor, fillet } from './passives.js';

// Pouch height above the middle plane at (x, y): 0 at the seam, flat on top. swell adds a gas pillow on the free side (+z).
export function pouch(k, { L, W, T, wrap = 'pouch_foil', label, swell = 0, dent = 0, puncture = false }) {
  const nx = 44, ny = 34, m = k.m(wrap), c = T / 2, r = Math.min(T * 0.42, 2.2);
  const edge = (d) => (d >= r ? 1 : Math.sqrt(Math.max(0, 1 - (1 - d / r) ** 2)));
  const bump = (u, v) => swell * (Math.cos(Math.PI * u) * Math.cos(Math.PI * v)) ** 0.75;
  const hz = (x, y, gas = 0) => {
    const u = x / L, v = y / W, dx = L / 2 - Math.abs(x), dy = W / 2 - Math.abs(y);
    let h = c * 0.985 * edge(dx) * edge(dy) + gas * bump(Math.max(-0.5, Math.min(0.5, u)), Math.max(-0.5, Math.min(0.5, v)));
    if (gas && swell) h += 0.05 * Math.sin(x * 0.9 + y * 0.5) * (1 - 4 * u * u) * (1 - 4 * v * v); // stretched foil puckers
    return Math.max(h, 0);
  };
  const D = [-L * 0.12, W * 0.1];
  const top = (x, y) => { const d = Math.hypot(x - D[0], (y - D[1]) * 1.4), h = hz(x, y, 1); return h - Math.min(1, h) * (dent ? dent * Math.exp(-d * d / 14) : 0) - Math.min(1, h) * (puncture ? 1.5 * Math.exp(-d * d / 0.9) - 0.35 * Math.exp(-((d - 1.8) ** 2) / 0.35) : 0); };
  // grid is finer near the edges, where the foil turns down
  const grid = (n, S) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n * 2 - 1; return S / 2 * Math.sign(t) * (1 - (1 - Math.abs(t)) ** 1.6); });
  const X = grid(nx, L), Y = grid(ny, W);
  if (puncture) for (const [A, p, n] of [[X, D[0], 5], [Y, D[1], 5]]) { for (let i = -n; i <= n; i++) A.push(p + i * 0.42); A.sort((a, b) => a - b); for (let i = A.length - 1; i > 0; i--) if (A[i] - A[i - 1] < 0.05 && i < A.length - 1) A.splice(i, 1); }
  for (const s of [1, -1]) {
    const f = s > 0 ? top : hz, base = m.p.length / 3, w = X.length, P = [], N = [], tris = [];
    for (const y of Y) for (const x of X) { P.push([x, y, c + s * f(x, y)]); N.push([0, 0, 0]); }
    for (let j = 0; j + 1 < Y.length; j++) for (let i = 0; i + 1 < w; i++) { // the diagonal follows the fold in the corners
      const a = j * w + i, b = a + 1, d = a + w, e = d + 1;
      for (const [u, v, q] of X[i] * Y[j] > 0 ? [[a, b, e], [a, e, d]] : [[a, b, d], [b, e, d]]) tris.push(s > 0 ? [u, v, q] : [u, q, v]);
    }
    for (const t of tris) { const g = cross(sub(P[t[1]], P[t[0]]), sub(P[t[2]], P[t[0]])); for (const i of t) N[i] = add(N[i], g); }
    P.forEach((p, i) => m.vert(...p, ...unit(N[i]), [0.5 * (s * p[0] / L + 0.5) + (s > 0 ? 0 : 0.5), p[1] / W + 0.5]));
    for (const t of tris) m.tri(...t.map((i) => base + i));
  }
  if (puncture) k.in([D[0], D[1], c + top(D[0], D[1])], {}, () => k.turn('burn_soot', [[0, 0.02], [0.75, 0.75], [0.62, 0.78], [0, 0.06]], 14));
  return { top: (x, y) => c + top(x, y), bottom: (x, y) => c - hz(x, y) };
}

// Heat-shrink ends: the folded, slightly wavy lip where the sleeve is cut
export function shrinkLip(k, material, W, T, x, dir) {
  const pts = [], n = 24, q = rng(3);
  for (let i = 0; i <= n; i++) pts.push([x + dir * (0.5 + 0.18 * Math.sin(i * 1.7) + 0.12 * q()), (i / n - 0.5) * (W - 1.2), T / 2 + 0.25 * Math.sin(i * 0.9)]);
  k.sweep(material, pts, roundRect(0.35, 1.7, 0.12, 2), { up: [0, 0, 1] });
}

// Protection board on the end of a cell: 2 small chips, resistors, nickel strips to the cell tabs, wire pads.
export function pcm(k, { W = 30, h = 3.6, pads = 2, burnt = false } = {}) {
  k.box('pcb_fr4', W, h, -0.6, 0, { e: 0.05, r: 0.2 }).box('mask_green', W - 0.06, h - 0.06, -0.01, 0.03, { e: 0.01 }).box('mask_green', W - 0.06, h - 0.06, -0.63, -0.59, { e: 0.01 });
  k.in([-W * 0.12, 0, 0.03], { rz: 90 }, () => k.as(`${k.group}_mosfet`, () => gullChip(k, 'tssop8', { mark: 'D0528', burnt })));
  k.in([W * 0.02, 0, 0.03], {}, () => k.as(`${k.group}_guard`, () => gullChip(k, 'sot23-6', { mark: 'PW10K' })));
  for (const [x, f] of [[0.118, resistor], [0.155, capacitor], [0.192, resistor]]) k.in([W * x, 0, 0.03], { rz: 90 }, () => f(k, '0603', { mark: f === resistor ? '102' : '' }));
  for (const s of [-1, 1]) k.box('nickel_strip', 4, h * 0.8, 0.02, 0.17, { cx: s * (W / 2 - 2.6), e: 0.03 }).in([s * (W / 2 - 2.6), 0, 0.17], {}, () => { for (const d of [-0.9, 0.9]) k.turn('nickel_strip', [[0, 0], [0.42, 0], [0.4, 0.05], [0.2, 0.02], [0, 0.02]], 14); });
}
export const pcmPad = (W, i, pads) => [W * 0.3 + (i - (pads - 1) / 2) * 1.7, 0, 0.05];

// 18650 can with sleeve, white ring at the plus end. Axis = +z, plus end up.
export function cell18650(k, { wrap = 'cell_wrap_blue', vent = false, rust = false } = {}) {
  const r = 9.2, H = 65;
  k.turn(wrap, [[r - 1.6, -0.12], [r - 0.35, -0.12], [r, 0.25], [r, H - 0.25], [r - 0.35, H + 0.12], [r - 2.0, H + 0.12], [r - 2.0, H], [r - 1.6, H - 0.3], [r - 1.6, -0.12]], 64, { uv: (x, y, u, v) => [u, v / 70] });
  k.turn(rust ? 'rusty_steel' : 'nickel_can', [[0, 0], [r - 1.5, 0], [r - 1.5, 0.4], [0, 0.4]], 48);
  k.turn('insulator_white', [[3.6, H - 0.2], [r - 1.9, H - 0.2], [r - 1.9, H + 0.05], [3.6, H + 0.05], [3.6, H - 0.2]], 48);
  k.turn(rust ? 'rusty_steel' : 'nickel_can', [[0, H - 0.4], [3.55, H - 0.4], [3.55, H + 0.1], [3.1, H + 0.15], [2.95, H + 1.2], [2.7, H + 1.4], [0, H + (vent ? 1.9 : 1.4)]], 40);
  for (let i = 0; i < 3; i++) k.in([0, 0, H], { rz: i * 120 + 20 }, () => k.box('burn_soot', 0.35, 1.0, 0.35, 1.0, { cx: 2.85, e: 0.05 }));
}
// Spot-welded nickel strip between points in the xy plane at height z
export function nickelStrip(k, a, b, z, w = 6) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
  k.in([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z], { rz: Math.atan2(dy, dx) * 180 / Math.PI }, () => {
    k.box('nickel_strip', l + w, w, 0, 0.15, { e: 0.03, r: 0.8, n: 4 });
    for (const s of [-1, 1]) for (const p of [-1, 1]) k.in([s * l / 2 + p * 1.1, 0, 0.14], {}, () => k.turn('nickel_strip', [[0, 0], [0.5, 0], [0.48, 0.05], [0.25, 0.02], [0, 0.02]], 14));
  });
}
// Open-cell foam pad with slightly rough, sagging edges
export function foamPad(k, w, h, t, material = 'foam_black') {
  const q = rng(Math.round(w * 7 + h)), o = roundRect(w, h, 0.8, 4), out = [];
  for (let i = 0; i < o.length; i++) { const a = o[i], b = o[(i + 1) % o.length], l = Math.hypot(b.x - a.x, b.y - a.y), n = Math.max(1, Math.round(l / 1.2)); for (let j = 0; j < n; j++) { const f = j / n, e = l > 1.5 ? 0.18 * (q() - 0.5) : 0; out.push({ x: a.x + (b.x - a.x) * f + a.nx * e, y: a.y + (b.y - a.y) * f + a.ny * e, nx: a.nx, ny: a.ny }); } }
  k.m(material).slab(out, 0, t, 0.3, { seg: 2 });
}
