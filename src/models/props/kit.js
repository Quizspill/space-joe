// Room modelling kit: shapes that rooms, furniture and buildings need on top of ../geometry.js.
// Millimetres, like geometry.js. UV rule for every tiling material: 1 UV unit = 64 mm. Wood grain runs along U.
import { UV_TILE_MM, Mesh, Path, circle } from '../geometry.js';

const T = UV_TILE_MM;
const sub = (a, b) => a.map((v, i) => v - b[i]);
const add = (a, b, s = 1) => a.map((v, i) => v + b[i] * s);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
export const lerp = (a, b, t) => a + (b - a) * t;

/** Seeded random numbers 0..1, so every build is the same on every computer. */
export function random(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- 2D outlines and profiles ----------

/** Corner points [x, y, fillet radius = 0] -> smooth outline with normals. A corner without a radius stays a hard edge. */
export function fillet(pts, { closed = true, seg = 4 } = {}) {
  const n = pts.length, out = [], push = (x, y, nx, ny) => out.push({ x, y, nx, ny });
  const dir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; };
  for (let i = 0; i < n; i++) {
    const [x, y, f = 0] = pts[i], end = !closed && (i === 0 || i === n - 1);
    const p = dir(pts[(i + n - 1) % n], pts[i]), q = dir(pts[i], pts[(i + 1) % n]);
    if (end) { const [dx, dy] = i ? p : q; push(x, y, dy, -dx); continue; }
    const turn = Math.atan2(p[0] * q[1] - p[1] * q[0], p[0] * q[0] + p[1] * q[1]);
    if (!f || Math.abs(turn) < 1e-3) { push(x, y, p[1], -p[0]); if (Math.abs(turn) >= 1e-3) push(x, y, q[1], -q[0]); continue; }
    const t = Math.min(f * Math.tan(Math.abs(turn) / 2), p[2] * 0.499, q[2] * 0.499), r = t / Math.tan(Math.abs(turn) / 2), s = Math.sign(turn);
    const cx = x - p[0] * t - s * p[1] * r, cy = y - p[1] * t + s * p[0] * r;
    for (let k = 0; k <= seg; k++) {
      const a = turn * k / seg, c = Math.cos(a), d = Math.sin(a), nx = p[1] * c + p[0] * d, ny = p[1] * d - p[0] * c;
      push(cx + s * r * nx, cy + s * r * ny, nx, ny);
    }
  }
  return out;
}

/** Same corner list as a sweep profile: [d, z, fillet]. Walk up the outside. closed = the loop also runs back along the hidden side. */
export function profile(pts, { closed = false, seg = 4 } = {}) {
  const o = fillet(pts, { closed, seg }), p = new Path(0, 0);
  p.pts = o.map((q) => ({ d: q.x, z: q.y, nd: q.nx, nz: q.ny }));
  if (closed) { // the wrap: arrive at the first point with the last side's normal
    const a = pts.at(-1), b = pts[0], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    p.pts.push(b[2] ? { ...p.pts[0] } : { d: b[0], z: b[1], nd: (b[1] - a[1]) / l, nz: (a[0] - b[0]) / l });
    if (!b[2]) p.pts.shift();
  }
  return p;
}

export const rect = (x0, x1, y0, y1, f = 0) => [[x0, y0, f], [x1, y0, f], [x1, y1, f], [x0, y1, f]];
/** Rounded rectangle outline between two corners. */
export const plate = (x0, x1, y0, y1, r = 3, seg = 3) => fillet(rect(x0, x1, y0, y1, r), { seg });
/** Outline of a hole for cap(): plain points. */
export const hole = (x0, x1, y0, y1) => rect(x0, x1, y0, y1).map(([x, y]) => ({ x, y, nx: 0, ny: 0 }));

/** UV along the length of a sweep instead of around it (wood grain on legs and rails). */
export const alongV = (x, y, s, v) => [v / T, s / T];
/** 0..1 over a w x h face centred on cx, cy; cell = [col, row, cols, rows] picks one picture of an atlas (row 0 = bottom). */
export const face01 = (w, h, cx = 0, cy = 0, [c, r, cs, rs] = [0, 0, 1, 1]) => (x, y) => [(c + 0.5 + (x - cx) / w) / cs, (r + 0.5 + (y - cy) / h) / rs];

// ---------- solids ----------

/** Box with bevelled edges. Shading runs smoothly from face to face, so 44 triangles read as a rounded edge. grain = axis U follows. */
export function box(m, x, y, z, e = 2, { grain = 'x', uo = 0, vo = 0 } = {}) {
  const lim = [x, y, z], g = 'xyz'.indexOf(grain);
  e = Math.min(e, ...lim.map(([a, b]) => (b - a) * 0.45));
  const uv = (p, a) => { let [b, c] = [(a + 1) % 3, (a + 2) % 3]; if (c === g) [b, c] = [c, b]; return [(p[b] + uo) / T, (p[c] + vo) / T]; };
  const at = (a, s, sb, sc) => { // corner of face (axis a, side s) next to sides sb, sc of the other two axes
    const p = [0, 0, 0], b = (a + 1) % 3, c = (a + 2) % 3;
    p[a] = lim[a][s]; p[b] = lim[b][sb] + (sb ? -e : e); p[c] = lim[c][sc] + (sc ? -e : e);
    const n = [0, 0, 0]; n[a] = s ? 1 : -1;
    return { p, n };
  };
  const v = (q, a) => m.vert(...q.p, ...q.n, uv(q.p, a));
  const tri = (qs, a) => { // winding from the normals
    const [A, B, C] = qs, f = crs(sub(B.p, A.p), sub(C.p, A.p)), n = add(add(A.n, B.n), C.n), i = qs.map((q) => v(q, a));
    dot(f, n) > 0 ? m.tri(...i) : m.tri(i[0], i[2], i[1]);
  };
  const quad = (A, B, C, D, a) => {
    const f = crs(sub(B.p, A.p), sub(C.p, A.p)), n = add(A.n, C.n), i = [A, B, C, D].map((q) => v(q, a));
    if (dot(f, n) > 0) { m.tri(i[0], i[1], i[2]); m.tri(i[0], i[2], i[3]); } else { m.tri(i[0], i[2], i[1]); m.tri(i[0], i[3], i[2]); }
  };
  for (let a = 0; a < 3; a++) for (const s of [0, 1]) quad(at(a, s, 0, 0), at(a, s, 1, 0), at(a, s, 1, 1), at(a, s, 0, 1), a);
  for (let a = 0; a < 3; a++) { // edges between face a and face b, running along c
    const b = (a + 1) % 3;
    for (const s of [0, 1]) for (const t of [0, 1]) quad(at(a, s, t, 0), at(a, s, t, 1), at(b, t, 1, s), at(b, t, 0, s), a);
  }
  for (const i of [0, 1]) for (const j of [0, 1]) for (const k of [0, 1]) tri([at(0, i, j, k), at(1, j, k, i), at(2, k, i, j)], 0);
  return m;
}
/** The same, given by centre and size. */
export const cube = (m, [cx, cy, cz], [w, h, d], e, o) => box(m, [cx - w / 2, cx + w / 2], [cy - h / 2, cy + h / 2], [cz - d / 2, cz + d / 2], e, o);

/** Turned part around +z: corner list [radius, z, fillet], bottom to top along the outside. */
export function turn(m, pts, n = 24, { seg = 3, uv } = {}) {
  const R = Math.max(...pts.map((p) => p[0]));
  return m.loft(circle(R, n), profile(pts.map(([r, z, f]) => [r - R, z, f]), { seg }), { uv });
}

/** Moulding or panel edge swept along straight sides with mitred corners. pts = [x, y] corners, outside on the right hand side. */
export function mitre(m, pts, path, { closed = true, uv = (s, v) => [s / T, v / T], ends = !closed } = {}) {
  const n = pts.length, normal = (i) => { const a = pts[(i + n) % n], b = pts[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l]; };
  const corner = (i) => {
    if (!closed && i === 0) return normal(0);
    if (!closed && i === n - 1) return normal(n - 2);
    const a = normal(i - 1), b = normal(i), k = 1 + a[0] * b[0] + a[1] * b[1];
    return [(a[0] + b[0]) / k, (a[1] + b[1]) / k];
  };
  const P = path.pts;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const A = pts[i], B = pts[(i + 1) % n], ca = corner(i), cb = corner((i + 1) % n), nn = normal(i), base = m.p.length / 3;
    let v = 0;
    P.forEach((q, j) => {
      if (j) v += Math.hypot(q.d - P[j - 1].d, q.z - P[j - 1].z);
      for (const [E, c] of [[A, ca], [B, cb]]) {
        const x = E[0] + c[0] * q.d, y = E[1] + c[1] * q.d;
        m.vert(x, y, q.z, nn[0] * q.nd, nn[1] * q.nd, q.nz, uv(-x * nn[1] + y * nn[0], v));
      }
    });
    for (let j = 0; j + 1 < P.length; j++) { const a = base + 2 * j; m.tri(a, a + 1, a + 3); m.tri(a, a + 3, a + 2); }
  }
  if (ends) for (const [i, s] of [[0, -1], [n - 1, 1]]) { // close both ends with the profile's own shape
    const c = corner(i), [o, X, Y, Z] = m.b, map = (a, b) => add(X.map((q) => q * a), Y, b), at = add(add(o, map(pts[i][0], pts[i][1])), [0, 0, 0]);
    const D = map(c[0], c[1]), N = map(-c[1] * s, c[0] * s), ring = [];
    P.forEach((q) => { if (!ring.length || Math.hypot(q.d - ring.at(-1).x, q.z - ring.at(-1).y) > 1e-6) ring.push({ x: q.d, y: q.z }); });
    if (Math.hypot(ring[0].x - ring.at(-1).x, ring[0].y - ring.at(-1).y) < 1e-6) ring.pop();
    const keep = m.b;
    m.setBasis(at, D, Z, crs(D, Z)).cap(ring, [], 0, dot(crs(D, Z), N) > 0);
    m.b = keep;
  }
  return m;
}

/** Straight bar with any cross-section: corners [x, y, fillet] swept from z0 to z1 (hard ends). */
export function bar(m, pts, z0, z1, { seg = 3, uv = alongV } = {}) {
  const o = fillet(pts, { seg });
  return m.loft(o, new Path(0, z0).line(0, z1), { uv }).cap(o, [], z1, true).cap(o, [], z0, false);
}

/** Outline that grows or shrinks around its middle on the way up: rows = [scale, z], shaded smoothly, closed at both ends. */
export function taper(m, outline, rows, { uv = alongV } = {}) {
  const R = Math.max(...outline.map((p) => Math.hypot(p.x, p.y))) * 0.8, O = [...outline, outline[0]], base = m.p.length / 3, n = rows.length;
  let s = 0;
  O.forEach((p, i) => {
    if (i) s += Math.hypot(p.x - O[i - 1].x, p.y - O[i - 1].y);
    let v = 0;
    rows.forEach(([k, z], j) => {
      const a = rows[Math.max(0, j - 1)], b = rows[Math.min(n - 1, j + 1)], l = Math.hypot(b[1] - a[1], (b[0] - a[0]) * R);
      if (j) v += Math.hypot(z - rows[j - 1][1], (k - rows[j - 1][0]) * R);
      const c = (b[1] - a[1]) / l;
      m.vert(p.x * k, p.y * k, z, p.nx * c, p.ny * c, -(b[0] - a[0]) * R / l, uv(p.x * k, p.y * k, s, v));
    });
    if (i) for (let j = 0; j + 1 < n; j++) { const a = base + (i - 1) * n + j; m.tri(a, a + n, a + n + 1); m.tri(a, a + n + 1, a + 1); }
  });
  const at = (k) => outline.map((p) => ({ ...p, x: p.x * k, y: p.y * k }));
  return m.cap(at(rows[0][0]), [], rows[0][1], false).cap(at(rows[n - 1][0]), [], rows[n - 1][1]);
}

// ---------- tubes and wires ----------

/** Smooth curve through points (Catmull-Rom). */
export function curve(pts, seg = 8, closed = false) {
  const n = pts.length, out = [], P = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  for (let i = 0; i < (closed ? n : n - 1); i++) for (let k = 0; k < seg; k++) {
    const t = k / seg, [a, b, c, d] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
    out.push(b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}
/** Bent rod: straight runs with round bends of radius r at every inner corner. */
export function bend(pts, r, seg = 6) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const a = unit(sub(pts[i - 1], pts[i])), b = unit(sub(pts[i + 1], pts[i])), half = Math.acos(Math.max(-1, Math.min(1, dot(a, b)))) / 2;
    if (half > 1.57) { out.push(pts[i]); continue; }
    const t = Math.min(r / Math.tan(half), Math.hypot(...sub(pts[i - 1], pts[i])) * 0.49, Math.hypot(...sub(pts[i + 1], pts[i])) * 0.49), R = t * Math.tan(half);
    const c = add(pts[i], unit(add(a, b)), R / Math.sin(half)), u = unit(sub(add(pts[i], a, t), c)), w = unit(sub(add(pts[i], b, t), c)), ang = Math.PI - 2 * half;
    for (let k = 0; k <= seg; k++) { const f = k / seg; out.push(add(c, add(u.map((v) => v * Math.sin((1 - f) * ang)), w, Math.sin(f * ang)), R / Math.sin(ang))); }
  }
  return [...out, pts.at(-1)];
}
/** Coil around +z. */
export const helix = (r, z0, z1, turns, n = 14, phase = 0) => Array.from({ length: Math.round(turns * n) + 1 }, (_, i) => {
  const t = i / Math.round(turns * n), a = phase + t * turns * 2 * Math.PI, R = typeof r === 'function' ? r(t) : r;
  return [R * Math.cos(a), R * Math.sin(a), lerp(z0, z1, t)];
});

/** Round tube along a 3D line. r = number or f(0..1). Ends are domed, or flat with cap 'flat'. squash flattens it (straps). */
export function tube(m, pts, r, { n = 10, closed = false, cap = 'round', squash = 1, up } = {}) {
  const N = pts.length, R = typeof r === 'function' ? r : () => r, rings = [];
  let len = 0, prev = null, nrm;
  for (let i = 0; i < N; i++) {
    const t = unit(sub(pts[closed ? (i + 1) % N : Math.min(N - 1, i + 1)], pts[closed ? (i + N - 1) % N : Math.max(0, i - 1)]));
    if (!prev) nrm = unit(crs(t, up ?? (Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])));
    else nrm = unit(sub(nrm, t.map((v) => v * dot(nrm, t))));
    if (i) len += Math.hypot(...sub(pts[i], pts[i - 1]));
    rings.push({ c: pts[i], t, a: nrm, b: crs(t, nrm), r: R(N > 1 ? i / (N - 1) : 0), s: len, dome: 0 });
    prev = t;
  }
  if (closed) { // turn the frame slowly so the last ring meets the first
    const f = rings[0], l = rings[N - 1], a = unit(sub(l.a, f.t.map((v) => v * dot(l.a, f.t)))), twist = Math.atan2(dot(a, f.b), dot(a, f.a));
    rings.forEach((q, i) => { const w = -twist * i / N, a0 = q.a, b0 = q.b; q.a = add(a0.map((v) => v * Math.cos(w)), b0, Math.sin(w)); q.b = crs(q.t, q.a); });
    rings.push({ ...f, s: len + Math.hypot(...sub(pts[0], pts[N - 1])) });
  } else if (cap === 'round') for (const [q, s] of [[rings[0], -1], [rings.at(-1), 1]]) {
    const extra = [1, 2, 3].map((k) => { const w = k / 3 * Math.PI / 2; return { ...q, c: add(q.c, q.t, s * q.r * squash * Math.sin(w)), r: q.r * Math.cos(w), s: q.s + s * q.r * w, dome: s * Math.sin(w) }; });
    s > 0 ? rings.push(...extra) : rings.unshift(...extra.reverse());
  }
  const base = m.p.length / 3, W = n + 1;
  rings.forEach((q) => {
    for (let k = 0; k <= n; k++) {
      const w = k / n * 2 * Math.PI, c = Math.cos(w), d = Math.sin(w) * squash, p = add(add(q.c, q.a, q.r * c), q.b, q.r * d);
      const nn = unit(add(add(q.a.map((v) => v * c * squash), q.b, Math.sin(w)).map((v) => v * Math.sqrt(1 - q.dome ** 2)), q.t, q.dome));
      m.vert(...p, ...nn, [q.s / T, k / n * 2 * Math.PI * Math.max(1, Math.round(q.r || 1)) / T]);
    }
  });
  for (let j = 0; j + 1 < rings.length; j++) for (let k = 0; k < n; k++) { const a = base + j * W + k; m.tri(a, a + 1, a + W + 1); m.tri(a, a + W + 1, a + W); }
  if (!closed && cap === 'flat') for (const [q, s] of [[rings[0], -1], [rings.at(-1), 1]]) {
    const ids = Array.from({ length: n }, (_, k) => { const w = k / n * 2 * Math.PI; return m.vert(...add(add(q.c, q.a, q.r * Math.cos(w)), q.b, q.r * Math.sin(w) * squash), ...q.t.map((v) => v * s), [Math.cos(w) * q.r / T, Math.sin(w) * q.r / T]); });
    for (let k = 1; k + 1 < n; k++) s > 0 ? m.tri(ids[0], ids[k], ids[k + 1]) : m.tri(ids[0], ids[k + 1], ids[k]);
  }
  return m;
}

// ---------- soft things ----------

function smoothNormals(m, v0, i0, keys) {
  const sum = new Map(), loc = (i) => m.p.slice(3 * i, 3 * i + 3);
  for (let f = i0; f < m.i.length; f += 3) {
    const [a, b, c] = m.i.slice(f, f + 3), n = crs(sub(loc(b), loc(a)), sub(loc(c), loc(a)));
    for (const i of [a, b, c]) { const k = keys[i - v0], s = sum.get(k); sum.set(k, s ? add(s, n) : n); }
  }
  keys.forEach((k, j) => { const n = unit(sum.get(k) ?? [0, 1, 0]); for (let q = 0; q < 3; q++) m.n[3 * (v0 + j) + q] = n[q]; });
}

/** Soft rounded block (cushion, mattress, sack). size = [w, h, d] centred on 0; r = edge radius; step = grid size; deform moves each point. */
export function soft(m, size, r, step, deform = (p) => p, at = [0, 0, 0]) {
  const half = size.map((v) => v / 2), v0 = m.p.length / 3, i0 = m.i.length, keys = [];
  r = Math.min(r, ...half.map((h) => h * 0.98));
  const samples = half.map((h) => {
    const k = 3, edge = Array.from({ length: k }, (_, i) => r * (1 - Math.tan((1 - i / k) * Math.PI / 4))), mid = Math.max(1, Math.round((2 * h - 2 * r) / step));
    return [...edge.map((e) => e - h), ...Array.from({ length: mid + 1 }, (_, i) => lerp(r - h, h - r, i / mid)), ...edge.map((e) => h - e).reverse()];
  });
  for (let a = 0; a < 3; a++) for (const s of [1, -1]) {
    const b = (a + 1) % 3, c = (a + 2) % 3, B = samples[b], C = samples[c], base = m.p.length / 3;
    for (const v of B) for (const w of C) {
      const p = [0, 0, 0]; p[a] = s * half[a]; p[b] = v; p[c] = w;
      const q = p.map((t, i) => Math.max(-half[i] + r, Math.min(half[i] - r, t))), o = add(q, unit(sub(p, q)), r);
      keys.push(o.map((t) => Math.round(t * 100)).join());
      m.vert(...add(deform(o), at), 0, 1, 0, a === 1 ? [w * 0 + p[0] / T, p[2] / T] : a === 0 ? [p[2] / T, p[1] / T] : [p[0] / T, p[1] / T]);
    }
    for (let i = 0; i + 1 < B.length; i++) for (let j = 0; j + 1 < C.length; j++) {
      const p = base + i * C.length + j, q = p + C.length;
      if (s > 0) { m.tri(p, q, q + 1); m.tri(p, q + 1, p + 1); } else { m.tri(p, q + 1, q); m.tri(p, p + 1, q + 1); }
    }
  }
  smoothNormals(m, v0, i0, keys);
  return m;
}

/** Puffs a cushion: middles swell, corners stay put. half = half sizes, amount = mm per axis. */
export const puff = (half, amount, wrinkle = 0) => ([x, y, z]) => {
  const [u, v, w] = [x / half[0], y / half[1], z / half[2]].map((t) => Math.max(-1, Math.min(1, t))), f = (t) => 1 - t * t * t * t;
  const k = wrinkle * Math.sin(x * 0.021 + z * 0.013) * Math.sin(z * 0.027 - x * 0.008);
  return [x + u * amount[0] * f(v) * f(w), y + v * amount[1] * f(u) * f(w) + k * f(u) * f(w), z + w * amount[2] * f(u) * f(v)];
};

/** Thin cloth or paper: f(u, v) -> [x, y, z], both 0..1, given thickness and closed edges. size = real [width, height] for the UVs. */
export function sheet(m, f, nu, nv, thick, { size, uv } = {}) {
  const e = 1e-3, W = nv + 1, base = m.p.length / 3, pts = [];
  uv ??= (u, v) => [u * size[0] / T, v * size[1] / T];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u = i / nu, v = j / nv, p = f(u, v), n = unit(crs(sub(f(Math.min(1, u + e), v), f(Math.max(0, u - e), v)), sub(f(u, Math.min(1, v + e)), f(u, Math.max(0, v - e)))));
    pts.push([p, n, uv(u, v)]);
  }
  for (const s of [1, -1]) for (const [p, n, t] of pts) m.vert(...add(p, n, s * thick / 2), ...n.map((q) => q * s), t);
  const B = base + pts.length;
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = i * W + j, b = a + W;
    m.tri(base + a, base + b, base + b + 1); m.tri(base + a, base + b + 1, base + a + 1);
    m.tri(B + a, B + b + 1, B + b); m.tri(B + a, B + a + 1, B + b + 1);
  }
  const edge = [];
  for (let i = 0; i < nu; i++) edge.push(i * W);
  for (let j = 0; j < nv; j++) edge.push(nu * W + j);
  for (let i = nu; i > 0; i--) edge.push(i * W + nv);
  for (let j = nv; j > 0; j--) edge.push(j);
  edge.forEach((a, k) => {
    const b = edge[(k + 1) % edge.length], along = sub(pts[b][0], pts[a][0]), out = unit(crs(along, pts[a][1])), q = [];
    for (const i of [a, b]) for (const s of [1, -1]) q.push(m.vert(...add(pts[i][0], pts[i][1], s * thick / 2), ...out, pts[i][2]));
    m.tri(q[0], q[1], q[3]); m.tri(q[0], q[3], q[2]);
  });
  return m;
}

// ---------- parts ----------

/** Same shape somewhere else: shares all vertex data, so a renderer can draw both from one copy (compare part.positions). */
export const again = (part, name, position, rotation = part.rotation) => ({ ...part, name, position: position.map((v) => v / 1000), rotation });

const mat = ([a, b, c]) => { // contract order: X, then Y, then Z
  const [A, B, C, D, E, F] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), Math.cos(c), Math.sin(c)];
  return [[E * C, E * D * B - F * A, E * D * A + F * B], [F * C, F * D * B + E * A, F * D * A - E * B], [-D, C * B, C * A]];
};
/** Moves a finished group of parts: at in metres, turn = radians about +Y. Adds a name prefix and the room it belongs to.
 * Without a turn about Z the angles just add up, so rotation[1] of a door leaf and rotation[0] of a switch lever still mean what they say. */
export function place(parts, { at = [0, 0, 0], turn: w = 0, prefix = '', room } = {}) {
  const Y = mat([0, w, 0]), spin = (p) => Y.map((r) => dot(r, p));
  return parts.map((q) => {
    const R = mat(q.rotation), M = Y.map((r) => [0, 1, 2].map((k) => r[0] * R[0][k] + r[1] * R[1][k] + r[2] * R[2][k]));
    const [a, b, c] = q.rotation, flat = !w || !c ? [a, b + w, c] : Math.abs(M[2][0]) > 0.99999 ? [Math.atan2(-M[1][2] , M[1][1]), Math.asin(Math.max(-1, Math.min(1, -M[2][0]))), 0] : [Math.atan2(M[2][1], M[2][2]), Math.asin(-M[2][0]), Math.atan2(M[1][0], M[0][0])];
    return { ...q, name: prefix + q.name, position: add(spin(q.position), at), rotation: flat, ...(room && { room }) };
  });
}
/** A point (metres) of a placed group, in room space. */
export const placed = (p, { at, turn: w = 0 }) => add(dot([1, 0, 0], p) || w ? [p[0] * Math.cos(w) + p[2] * Math.sin(w), p[1], -p[0] * Math.sin(w) + p[2] * Math.cos(w)] : p, at);
/** One mesh, one part, in a single call. draw(mesh) builds it. */
export const solid = (name, material, draw, o) => { const m = new Mesh(); draw(m); m.setBasis(); return m.part(name, material, o); };
/** Work with +z pointing along a model axis. FLAT: outline x = x, outline y = -z, height = y (things that lie on the floor). */
export const FLAT = [[1, 0, 0], [0, 0, -1], [0, 1, 0]];
