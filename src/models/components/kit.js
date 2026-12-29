// Shape helpers for small electronic parts, on top of ../geometry.js. Millimetres.
// A Kit collects triangles per (group, material) while components are drawn in nested local frames, then hands out Parts.
// Component convention: z = 0 is the board surface the part sits on, +z points away from the board, x/y centred.
import { UV_TILE_MM, Mesh, Path, roundRect, circle, offset, move } from '../geometry.js';
import { rng } from '../../materials/tex.js';

export { rng, Mesh, Path, roundRect, circle, offset, move };

const mul = (F, p) => [0, 1, 2].map((k) => F.X[k] * p[0] + F.Y[k] * p[1] + F.Z[k] * p[2]);
const at = (F, p) => mul(F, p).map((v, k) => v + F.o[k]);
const ID = { o: [0, 0, 0], X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] };
const R = {
  x: (a) => ({ o: [0, 0, 0], X: [1, 0, 0], Y: [0, Math.cos(a), Math.sin(a)], Z: [0, -Math.sin(a), Math.cos(a)] }),
  y: (a) => ({ o: [0, 0, 0], X: [Math.cos(a), 0, -Math.sin(a)], Y: [0, 1, 0], Z: [Math.sin(a), 0, Math.cos(a)] }),
  z: (a) => ({ o: [0, 0, 0], X: [Math.cos(a), Math.sin(a), 0], Y: [-Math.sin(a), Math.cos(a), 0], Z: [0, 0, 1] }),
};
const join = (F, G) => ({ o: at(F, G.o), X: mul(F, G.X), Y: mul(F, G.Y), Z: mul(F, G.Z) });
const deg = (d) => d * Math.PI / 180;

// Frame at p, turned by rx, ry, rz degrees (applied X, then Y, then Z, like the part format).
export function frame(p = [0, 0, 0], { rx = 0, ry = 0, rz = 0 } = {}) {
  return { ...join(R.z(deg(rz)), join(R.y(deg(ry)), R.x(deg(rx)))), o: p };
}
export const apply = at, applyDir = mul, joinFrames = join;

export class Kit {
  constructor(t = 1.6) { this.t = t; this.F = ID; this.groups = new Map(); this.group = 'body'; }
  // Draw fn in a child frame.
  in(p, turn, fn) {
    const keep = this.F;
    this.F = join(keep, turn.X ? turn : frame(p, turn));
    try { fn(this); } finally { this.F = keep; }
    return this;
  }
  // Everything drawn in fn goes to its own part(s) named after the group. pivot (local) becomes the part's origin.
  as(group, fn, pivot) {
    const keep = this.group;
    this.group = group;
    if (!this.groups.has(group)) this.groups.set(group, { pivot: pivot ? at(this.F, pivot) : null, meshes: new Map() });
    try { fn(this); } finally { this.group = keep; }
    return this;
  }
  // The mesh for a material, set to draw in the current frame.
  m(material) {
    if (!this.groups.has(this.group)) this.groups.set(this.group, { pivot: null, meshes: new Map() });
    const { meshes } = this.groups.get(this.group);
    if (!meshes.has(material)) meshes.set(material, new Mesh());
    const { o, X, Y, Z } = this.F;
    return meshes.get(material).setBasis(o, X, Y, Z);
  }
  point(p) { return at(this.F, p); }
  dir(d) { return mul(this.F, d); }

  // Parts, all in the unit's own space; `unit` is placed in the device by pose = { position (mm), rotation (radians) }.
  parts(unit, pose) {
    const P = frame(pose.position, { rx: pose.rotation[0] * 180 / Math.PI, ry: pose.rotation[1] * 180 / Math.PI, rz: pose.rotation[2] * 180 / Math.PI });
    const out = [];
    for (const [group, { pivot, meshes }] of this.groups) for (const [material, mesh] of meshes) {
      if (!mesh.i.length) continue;
      const origin = pivot ?? [0, 0, 0], tail = meshes.size === 1 ? '' : `_${material}`;
      out.push({ ...mesh.part(`${unit}_${group}${tail}`, material, { origin, position: at(P, origin), rotation: pose.rotation }), unit });
    }
    return out;
  }

  // ---------- shapes ----------
  // Rounded box: w x h centred on (cx, cy), from z0 to z1. e = edge rounding.
  box(material, w, h, z0, z1, { cx = 0, cy = 0, e = Math.min(w, h, z1 - z0) * 0.12, r = e, uv, seg = 1, n = 2, holes } = {}) {
    this.m(material).slab(move(roundRect(w, h, r, n), cx, cy), z0, z1, e, { seg, uv, holes });
    return this;
  }
  // Straight-sided solid with sharp edges.
  prism(material, outline, z0, z1, { holes = [], uv } = {}) {
    const m = this.m(material), lo = uv && { uv: (x, y) => uv(x, y) };
    m.loft(outline, new Path(0, z0).line(0, z1), lo);
    for (const h of holes) m.loft(h, new Path(0, z1).line(0, z0), lo);
    m.cap(outline, holes, z1, true, uv).cap(outline, holes, z0, false, uv);
    return this;
  }
  // Solid of revolution around z. profile = [[r, z], ...] from the bottom pole or rim, up the outside, to the top.
  turn(material, profile, seg = 24, { wob, uv, hard = 40 } = {}) {
    const m = this.m(material), rows = shade(profile, hard), cols = seg + 1, base = m.p.length / 3;
    for (let i = 0; i < cols; i++) {
      const a = (i % seg) / seg * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a);
      let v = 0;
      rows.forEach((q, j) => {
        if (j) v += Math.hypot(q.x - rows[j - 1].x, q.y - rows[j - 1].y);
        const r = q.x * (wob ? wob(a, q.y) : 1);
        m.vert(r * c, r * s, q.y, q.nx * c, q.nx * s, q.ny, uv ? uv(r * c, r * s, i / seg, v) : [i / seg * 2 * Math.PI * Math.max(q.x, 0.01) / UV_TILE_MM, v / UV_TILE_MM]);
      });
    }
    for (let i = 0; i < seg; i++) for (let j = 0; j + 1 < rows.length; j++) {
      const a = base + i * rows.length + j, b = a + rows.length;
      m.tri(a, b, b + 1); m.tri(a, b + 1, a + 1);
    }
    return this;
  }
  // Sweep a section along a list of points. scale(t) shrinks or grows it, up fixes the section's x axis.
  sweep(material, pts, section, { up, scale = () => 1, uv } = {}) {
    const m = this.m(material), n = pts.length, cols = section.length + 1, base = m.p.length / 3;
    const T = pts.map((_, i) => unit(sub(pts[Math.min(i + 1, n - 1)], pts[Math.max(i - 1, 0)])));
    let N = up ?? (Math.abs(T[0][2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]), v = 0;
    const rings = [];
    pts.forEach((p, j) => {
      const t = T[j], d = dot(up ?? N, t);
      N = unit((up ?? N).map((q, k) => q - d * t[k]));
      const B = cross(t, N), s = scale(n > 1 ? j / (n - 1) : 0);
      if (j) v += Math.hypot(...sub(p, pts[j - 1]));
      let u = 0;
      for (let i = 0; i < cols; i++) {
        const q = section[i % section.length], w = section[(i + section.length - 1) % section.length];
        if (i) u += Math.hypot(q.x - w.x, q.y - w.y);
        const P = p.map((c, k) => c + s * (N[k] * q.x + B[k] * q.y)), D = N.map((c, k) => c * q.nx + B[k] * q.ny);
        m.vert(...P, ...D, uv ? uv(u, v, j / (n - 1)) : [u / UV_TILE_MM, v / UV_TILE_MM]);
      }
      rings.push({ t, s });
    });
    for (let j = 0; j + 1 < n; j++) for (let i = 0; i + 1 < cols; i++) {
      const a = base + j * cols + i, b = a + 1;
      m.tri(a, b, b + cols); m.tri(a, b + cols, a + cols);
    }
    for (const [j, f] of [[0, -1], [n - 1, 1]]) { // flat ends; sections must be convex
      if (rings[j].s < 1e-6) continue;
      const first = m.p.length / 3, sec = clean(section), D = rings[j].t.map((c) => c * f);
      sec.forEach((q) => {
        const src = base + j * cols + section.indexOf(q);
        for (let k = 0; k < 3; k++) { m.p.push(m.p[3 * src + k]); }
        const d = m.b[1].map((_, k) => m.b[1][k] * D[0] + m.b[2][k] * D[1] + m.b[3][k] * D[2]);
        m.n.push(...d); m.t.push(q.x / UV_TILE_MM, q.y / UV_TILE_MM);
      });
      for (let i = 1; i + 1 < sec.length; i++) f > 0 ? m.tri(first, first + i, first + i + 1) : m.tri(first, first + i + 1, first + i);
    }
    return this;
  }
  // Thin sheet draped over a shape: f(u, v) -> point for u, v in 0..1 (u x v points outward), t thick.
  sheet(material, f, nu, nv, t, uv) {
    const m = this.m(material), w = nu + 1, P = [], N = [], tris = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { P.push(f(i / nu, j / nv)); N.push([0, 0, 0]); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * w + i; tris.push([a, a + 1, a + w + 1], [a, a + w + 1, a + w]); }
    for (const q of tris) { const g = cross(sub(P[q[1]], P[q[0]]), sub(P[q[2]], P[q[0]])); for (const i of q) N[i] = add(N[i], g); }
    const n = N.map(unit), Q = P.map((p, i) => add(p, n[i].map((v) => v * t))), U = (i) => (uv ? uv(i % w / nu, Math.floor(i / w) / nv) : [P[i][0] / UV_TILE_MM, P[i][1] / UV_TILE_MM]);
    const top = m.p.length / 3; Q.forEach((p, i) => m.vert(...p, ...n[i], U(i)));
    const low = m.p.length / 3; P.forEach((p, i) => m.vert(...p, ...n[i].map((v) => -v), U(i)));
    for (const [a, b, c] of tris) { m.tri(top + a, top + b, top + c); m.tri(low + a, low + c, low + b); }
    const rim = [...Array(nu).keys()].map((i) => [i, i + 1]).concat([...Array(nv).keys()].map((j) => [j * w + nu, (j + 1) * w + nu]), [...Array(nu).keys()].map((i) => [nv * w + i + 1, nv * w + i]), [...Array(nv).keys()].map((j) => [(j + 1) * w, j * w]));
    for (const [a, b] of rim) { const d = unit(cross(sub(P[b], P[a]), n[a])), s = m.p.length / 3; for (const p of [P[a], P[b], Q[b], Q[a]]) m.vert(...p, ...d, U(a)); m.tri(s, s + 1, s + 2); m.tri(s, s + 2, s + 3); }
    return this;
  }
  // Bent sheet-metal strip: 2D centre line in the local xz plane, w wide along y, t thick.
  strip(material, line, w, t, { r = t * 1.2, y = 0, seg = 3 } = {}) {
    return this.sweep(material, bend(line.map(([x, z]) => [x, y, z]), r, seg), roundRect(w, t, t * 0.2, 2), { up: [0, 1, 0] });
  }
}

// ---------- vectors and curves ----------
export const sub = (a, b) => a.map((v, k) => v - b[k]);
export const add = (a, b) => a.map((v, k) => v + b[k]);
export const dot = (a, b) => a.reduce((s, v, k) => s + v * b[k], 0);
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const clean = (l) => l.filter((p, i) => { const q = l[(i + l.length - 1) % l.length]; return Math.hypot(p.x - q.x, p.y - q.y) > 1e-7; });

// Smooth curve through points (centripetal Catmull-Rom), step = mm between samples.
export function curve(points, step = 1) {
  const P = [add(points[0], sub(points[0], points[1])), ...points, add(points.at(-1), sub(points.at(-1), points.at(-2)))], out = [points[0]];
  for (let i = 1; i + 2 < P.length; i++) {
    const [a, b, c, d] = P.slice(i - 1, i + 3), k = (p, q) => Math.max(1e-6, Math.sqrt(Math.hypot(...sub(p, q))));
    const t1 = k(a, b), t2 = t1 + k(b, c), t3 = t2 + k(c, d), n = Math.max(2, Math.ceil(Math.hypot(...sub(b, c)) / step));
    for (let j = 1; j <= n; j++) {
      const t = t1 + (t2 - t1) * j / n, L = (p, q, u, v) => p.map((x, m) => ((v - t) * x + (t - u) * q[m]) / (v - u));
      const A = L(a, b, 0, t1), B = L(b, c, t1, t2), C = L(c, d, t2, t3);
      out.push(L(L(A, B, 0, t2), L(B, C, t1, t3), t1, t2));
    }
  }
  return out;
}

// Polyline with rounded corners.
export function bend(pts, r, seg = 3) {
  const out = [pts[0]];
  for (let i = 1; i + 1 < pts.length; i++) {
    const p = pts[i], a = sub(pts[i - 1], p), b = sub(pts[i + 1], p), la = Math.hypot(...a), lb = Math.hypot(...b);
    const c = Math.min(r, la * 0.49, lb * 0.49), A = add(p, a.map((v) => v / la * c)), B = add(p, b.map((v) => v / lb * c));
    for (let j = 0; j <= seg; j++) { const t = j / seg; out.push(p.map((v, k) => (1 - t) ** 2 * A[k] + 2 * t * (1 - t) * v + t * t * B[k])); }
  }
  return [...out, pts.at(-1)];
}

// Line of 2D points -> points with normals (right-hand side of travel); corners sharper than `hard` degrees become hard edges.
function shade(pts, hard = 40, closed = false) {
  const n = pts.length, out = [], N = [];
  const seg = closed ? n : n - 1;
  for (let i = 0; i < seg; i++) { const [a, b] = [pts[i], pts[(i + 1) % n]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; N.push([(b[1] - a[1]) / l, (a[0] - b[0]) / l]); }
  for (let i = 0; i < n; i++) {
    const p = N[i - 1] ?? (closed ? N[n - 1] : N[0]), q = N[i] ?? N[n - 2], [x, y] = pts[i];
    if (p[0] * q[0] + p[1] * q[1] > Math.cos(deg(hard))) { const l = Math.hypot(p[0] + q[0], p[1] + q[1]); out.push({ x, y, nx: (p[0] + q[0]) / l, ny: (p[1] + q[1]) / l }); } else out.push({ x, y, nx: p[0], ny: p[1] }, { x, y, nx: q[0], ny: q[1] });
  }
  return out;
}
// Closed CCW polygon -> outline.
export const poly = (pts, hard = 40) => shade(pts, hard, true);

// CCW polygon with filleted corners (inward corners too). A point may carry its own radius: [x, y, r].
export function roundPoly(pts, r = 0.5, seg = 4) {
  const out = [], n = pts.length;
  pts.forEach((p, i) => {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], R0 = p[2] ?? r;
    const u = unit([p[0] - a[0], p[1] - a[1]]), v = unit([b[0] - p[0], b[1] - p[1]]), c = u[0] * v[1] - u[1] * v[0];
    if (Math.abs(c) < 1e-6) { out.push({ x: p[0], y: p[1], nx: u[1], ny: -u[0] }); return; }
    if (!R0) { out.push({ x: p[0], y: p[1], nx: u[1], ny: -u[0] }, { x: p[0], y: p[1], nx: v[1], ny: -v[0] }); return; }
    const s = Math.sign(c), th = Math.atan2(c, u[0] * v[0] + u[1] * v[1]), len = R0 * Math.abs(Math.tan(th / 2));
    const C = [p[0] - u[0] * len - s * u[1] * R0, p[1] - u[1] * len + s * u[0] * R0], a0 = Math.atan2(-s * u[0], s * u[1]);
    for (let j = 0; j <= seg; j++) { const q = a0 + th * j / seg, x = Math.cos(q), y = Math.sin(q); out.push({ x: C[0] + R0 * x, y: C[1] + R0 * y, nx: s * x, ny: s * y }); }
  });
  return out;
}

// Round board edge: circle of radius R with round bites { a (degrees), at (radius of the bite's centre), r }.
export function bittenDisc(R0, bites = [], step = 4) {
  const cuts = bites.map(({ a, at: c, r }) => {
    const half = Math.acos((R0 * R0 + c * c - r * r) / (2 * R0 * c)), A = deg(a), C = [c * Math.cos(A), c * Math.sin(A)];
    return { from: A - half, to: A + half, C, r };
  }).sort((p, q) => p.from - q.from);
  const out = [], arc = (C, r, a, b, s) => {
    const n = Math.max(2, Math.ceil(Math.abs(b - a) * 180 / Math.PI / (s > 0 ? step : 12)));
    for (let i = 0; i <= n; i++) { const q = a + (b - a) * i / n, x = Math.cos(q), y = Math.sin(q); out.push({ x: C[0] + r * x, y: C[1] + r * y, nx: s * x, ny: s * y }); }
  };
  if (!cuts.length) return circle(R0, Math.ceil(360 / step));
  cuts.forEach((c, i) => {
    const p = (t) => Math.atan2(R0 * Math.sin(t) - c.C[1], R0 * Math.cos(t) - c.C[0]);
    let a = p(c.from), b = p(c.to);
    while (b > a) b -= 2 * Math.PI;
    arc(c.C, c.r, a, b, -1);
    arc([0, 0], R0, c.to, i + 1 < cuts.length ? cuts[i + 1].from : cuts[0].from + 2 * Math.PI, 1);
  });
  return out;
}
