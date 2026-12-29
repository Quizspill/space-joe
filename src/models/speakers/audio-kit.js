// Shared building blocks for the speaker models: turned parts, real screws, drivers, perforated grilles, snap hooks,
// raised symbols, and the damage tools (crack, bulge, crust). Millimetres everywhere, like ../geometry.js.
// Every speaker passes its own sizes and construction; no speaker reuses another one's finished part.
import { Mesh, Path, circle, roundRect, polar, offset, move, UV_TILE_MM } from '../geometry.js';

const TAU = 2 * Math.PI;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const crossV = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// Repeatable value noise, -1..1
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, y = 0, z = 0) {
  const [i, j, k] = [x, y, z].map(Math.floor), f = [x - i, y - j, z - k].map((t) => t * t * (3 - 2 * t));
  let v = 0;
  for (let c = 0; c < 8; c++) {
    const a = c & 1, b = (c >> 1) & 1, d = c >> 2;
    v += hash(i + a, j + b, k + d) * (a ? f[0] : 1 - f[0]) * (b ? f[1] : 1 - f[1]) * (d ? f[2] : 1 - f[2]);
  }
  return 2 * v - 1;
}

// ---------- outlines and profiles ----------

export const pill = (w, h, n = 12) => roundRect(w, h, Math.min(w, h) / 2, n);
export const turn = (o, a) => { const c = Math.cos(a), s = Math.sin(a); return o.map((p) => ({ x: p.x * c - p.y * s, y: p.x * s + p.y * c, nx: p.nx * c - p.ny * s, ny: p.nx * s + p.ny * c })); };
// 0..1 across the part, for printed labels
export const unitUV = (w, h, cx = 0, cy = 0) => (x, y) => [(x - cx) / w + 0.5, (y - cy) / h + 0.5];

// Closed CCW polygon [[x, y, radius?], ...] with rounded corners -> outline points with normals.
export function poly(points, r0 = 0, seg = 4) {
  const n = points.length, out = [];
  points.forEach((P, i) => {
    const A = points[(i + n - 1) % n], B = points[(i + 1) % n], r = P[2] ?? r0;
    const la = Math.hypot(P[0] - A[0], P[1] - A[1]), lb = Math.hypot(B[0] - P[0], B[1] - P[1]);
    const u = [(P[0] - A[0]) / la, (P[1] - A[1]) / la], v = [(B[0] - P[0]) / lb, (B[1] - P[1]) / lb];
    const th = Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1]);
    if (!r || Math.abs(th) < 1e-3) {
      out.push({ x: P[0], y: P[1], nx: u[1], ny: -u[0] });
      if (Math.abs(th) > 1e-3) out.push({ x: P[0], y: P[1], nx: v[1], ny: -v[0] });
      return;
    }
    const t = Math.min(r * Math.tan(Math.abs(th) / 2), 0.48 * la, 0.48 * lb), R = t / Math.tan(Math.abs(th) / 2), s = Math.sign(th);
    const sx = P[0] - u[0] * t, sy = P[1] - u[1] * t, cx = sx - s * R * u[1], cy = sy + s * R * u[0];
    for (let k = 0; k <= seg; k++) {
      const a = th * k / seg, c = Math.cos(a), q = Math.sin(a), nx = u[1] * c + u[0] * q, ny = -u[0] * c + u[1] * q;
      out.push({ x: cx + s * R * nx, y: cy + s * R * ny, nx, ny });
    }
  });
  return out;
}
// The same polygon as a closed Path (d = radius or offset, z = height) for sweeps and turned parts.
export const profile = (points, r0 = 0, seg = 3) => {
  const o = poly(points, r0, seg);
  return { pts: [...o, o[0]].map((p) => ({ d: p.x, z: p.y, nd: p.nx, nz: p.ny })) };
};
// Profile of a solid part: starts and ends on the axis, so the edge that lies on the axis is left out.
export const solid = (points, r0 = 0, seg = 3) => ({ pts: profile(points.map((p) => (p[0] === 0 ? [0, p[1], 0] : p)), r0, seg).pts.filter((p) => !(p.nd < -0.5 && p.d < 1e-9)) });
// Thin sheet (cone, surround, dome): centre line f(t) -> [d, z], walked with growing d, given a thickness.
export function sheet(f, thick, n, t0 = 0, t1 = 1) {
  const up = [], e = 1e-4;
  for (let i = 0; i <= n; i++) {
    const t = t0 + (t1 - t0) * i / n, [d, z] = f(t), a = f(t - e), b = f(t + e), l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    up.push({ d, z, nd: -(b[1] - a[1]) / l, nz: (b[0] - a[0]) / l });
  }
  const h = thick / 2, at = (p, s) => ({ d: Math.max(0, p.d + s * h * p.nd), z: p.z + s * h * p.nz, nd: s * p.nd, nz: s * p.nz });
  const A = up[0], B = up[n], low = up.map((p) => at(p, -1)), top = up.map((p) => at(p, 1)).reverse();
  // blunt edges with their own normals; a sheet that starts on the axis needs no inner edge
  const edge = (p, q, dir) => [{ ...p, nd: dir * q.nz, nz: -dir * q.nd }];
  const outer = [...edge(low[n], B, 1), ...edge(top[0], B, 1)];
  const inner = A.d < 1e-6 ? [] : [...edge(top[n], A, -1), ...edge(low[0], A, -1), low[0]];
  return { pts: [...low, ...outer, ...top, ...inner] };
}

// ---------- sweeps ----------

// Sweep a profile along frames {x, y, nx, ny, s} (d runs along n, z stays z). path may be a function of the frame index.
// Open sweeps of a closed profile get end faces.
export function sweep(m, frames, path, { closed = false, uv = (s, v) => [s / UV_TILE_MM, v / UV_TILE_MM] } = {}) {
  const at = typeof path === 'function' ? path : () => path, rows = at(0).pts.length, base = m.p.length / 3, F = closed ? [...frames, { ...frames[0], s: frames.length_s }] : frames;
  F.forEach((f, i) => {
    let v = 0;
    const pts = at(i % frames.length).pts;
    pts.forEach((p, j) => {
      if (j) v += Math.hypot(p.d - pts[j - 1].d, p.z - pts[j - 1].z);
      m.vert(f.x + f.nx * p.d, f.y + f.ny * p.d, p.z, f.nx * p.nd, f.ny * p.nd, p.nz, uv(f.s, v));
    });
  });
  for (let i = 0; i + 1 < F.length; i++) for (let j = 0; j + 1 < rows; j++) {
    const a = base + i * rows + j, b = a + rows;
    m.tri(a, b, b + 1); m.tri(a, b + 1, a + 1);
  }
  if (!closed) for (const [f, i, up] of [[F[0], 0, true], [F.at(-1), F.length - 1, false]]) {
    const o = m.b, w = (v) => [0, 1, 2].map((k) => o[1][k] * v[0] + o[2][k] * v[1] + o[3][k] * v[2]);
    const p0 = [0, 1, 2].map((k) => o[0][k] + o[1][k] * f.x + o[2][k] * f.y);
    m.setBasis(p0, w([f.nx, f.ny, 0]), w([0, 0, 1]), w([f.ny, -f.nx, 0]));
    m.cap(at(i).pts.slice(0, -1).map((p) => ({ x: p.d, y: p.z })), [], 0, up);
    m.b = o;
  }
  return m;
}
export function arcFrames(a0, a1, n, r = 10, cx = 0, cy = 0) {
  return Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return { x: cx, y: cy, nx: Math.cos(a), ny: Math.sin(a), s: (a - a0) * r }; });
}
// Turned part around z. r = radius used for the texture scale.
export function lathe(m, path, { n = 64, a0 = 0, a1 = TAU, r = 10, cx = 0, cy = 0 } = {}) {
  const full = Math.abs(a1 - a0 - TAU) < 1e-9, F = arcFrames(a0, a1, n, r, cx, cy);
  if (!full) return sweep(m, F, path);
  // last column = first column exactly, only its texture position differs
  const frames = F.slice(0, n); frames.length_s = TAU * r;
  return sweep(m, frames, path, { closed: true });
}
// Closed outline as sweep frames: seals, oval surrounds.
export function around(outline) {
  let s = 0;
  const step = (p, q) => Math.hypot(p.x - q.x, p.y - q.y), F = outline.map((p, i) => ({ ...p, s: i ? (s += step(p, outline[i - 1])) : 0 }));
  F.length_s = s + step(outline[0], outline.at(-1));
  return F;
}
// Smooth curve through points (Catmull-Rom), as sweep frames; n = steps per span. Left side of travel is -n.
export function curveFrames(P, n = 8, closed = false) {
  const N = P.length, spans = closed ? N : N - 1, q = (i) => (closed ? P[(i + N) % N] : P[clamp(i, 0, N - 1)]), pts = [];
  const f = (i, t) => [0, 1, 2].map((k) => {
    const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)].map((p) => p[k] ?? 0);
    return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
  });
  for (let i = 0; i < spans; i++) for (let k = 0; k < n; k++) pts.push(f(i, k / n));
  if (!closed) pts.push(f(spans - 1, 1));
  let s = 0;
  return pts.map((p, i) => {
    const a = closed ? pts.at(i - 1) : pts[Math.max(0, i - 1)], b = closed ? pts[(i + 1) % pts.length] : pts[Math.min(pts.length - 1, i + 1)];
    if (i) s += Math.hypot(...sub(p, pts[i - 1]));
    const t = unit(sub(b, a));
    return { x: p[0], y: p[1], z: p[2], t, nx: t[1], ny: -t[0], s };
  });
}
// Round cord or wire along a 3D curve.
export function tube(m, points, r, { n = 10, steps = 8 } = {}) {
  const F = curveFrames(points, steps);
  let N = unit(crossV(F[0].t, Math.abs(F[0].t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
  const loops = F.map((f) => {
    N = unit(sub(N, f.t.map((v) => v * (N[0] * f.t[0] + N[1] * f.t[1] + N[2] * f.t[2]))));
    const B = crossV(f.t, N);
    return Array.from({ length: n }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a), d = [0, 1, 2].map((k) => N[k] * c + B[k] * s); return { p: [f.x + d[0] * r, f.y + d[1] * r, f.z + d[2] * r], n: d }; });
  });
  return skin(m, loops, { caps: [F[0].t.map((v) => -v), F.at(-1).t] });
}
// Skin over rings of points (all the same count, CCW seen from where the rings travel to). Smooth normals.
export function skin(m, loops, { caps = null } = {}) {
  const R = loops.length, n = loops[0].length, base = m.p.length / 3, P = (j, i) => loops[j][(i + n) % n].p;
  let v = 0;
  loops.forEach((loop, j) => {
    if (j) v += Math.hypot(...sub(loop[0].p, loops[j - 1][0].p));
    let s = 0;
    for (let i = 0; i <= n; i++) {
      if (i) s += Math.hypot(...sub(P(j, i), P(j, i - 1)));
      const N = loop[i % n].n ?? unit(crossV(sub(P(j, i + 1), P(j, i - 1)), sub(P(Math.min(R - 1, j + 1), i), P(Math.max(0, j - 1), i))));
      m.vert(...P(j, i), ...N, [s / UV_TILE_MM, v / UV_TILE_MM]);
      if (i < n && j + 1 < R) { const a = base + j * (n + 1) + i, b = a + n + 1; m.tri(a, a + 1, b + 1); m.tri(a, b + 1, b); }
    }
  });
  if (caps) [[loops[0], caps[0], 1], [loops[R - 1], caps[1], 0]].forEach(([loop, N, flip]) => {
    const c = [0, 1, 2].map((k) => loop.reduce((s, q) => s + q.p[k], 0) / n), o = m.vert(...c, ...N, [0, 0]);
    const ids = loop.map((q) => m.vert(...q.p, ...N, [(q.p[0] - c[0]) / UV_TILE_MM, (q.p[1] - c[1]) / UV_TILE_MM]));
    ids.forEach((a, i) => { const b = ids[(i + 1) % n]; flip ? m.tri(o, b, a) : m.tri(o, a, b); });
  });
  return m;
}

// ---------- screws ----------
// Origin = where the head bears on the plastic, +z = the way the screw comes out.

const blur = (f, w) => (a) => { let s = 0, t = 0; for (let i = -4; i <= 4; i++) { const g = Math.exp(-i * i / 6); s += g * f(a + i * w); t += g; } return s / t; };
const crossR = (reach, half) => blur((a) => (reach ** -8 + (Math.abs(Math.sin(((a + TAU / 8) % (TAU / 4) + TAU / 4) % (TAU / 4) - TAU / 8)) / half) ** 8) ** (-1 / 8), 0.02);
const torxR = (wide, narrow) => (a) => (wide + narrow) / 2 + (wide - narrow) / 2 * Math.cos(6 * a) + (wide - narrow) * 0.06 * Math.cos(12 * a);

/** Real recess sizes: cross = wing reach, wing half width, depth; star = outer and inner radius, depth. */
export const DRIVES = {
  PH000: { reach: 0.62, half: 0.14, deep: 0.62 }, PH00: { reach: 0.8, half: 0.18, deep: 0.8 },
  PH0: { reach: 1.0, half: 0.24, deep: 1.05 }, PH1: { reach: 1.42, half: 0.33, deep: 1.4 }, PH2: { reach: 1.9, half: 0.45, deep: 1.8 },
  T6: { wide: 0.86, narrow: 0.62, deep: 0.85 },
};
/** head = 'pan' | 'countersunk' is chosen by shape numbers: headR, headH. stripped 0..1 rounds the recess out. */
export function screwMesh({ drive, headR, headH, threadR, mm, pitch = threadR * 0.9, turn: rot = 0, stripped = 0 }) {
  const D = DRIVES[drive], m = new Mesh(), head = circle(headR, 40), n = 72, cross6 = !!D.wide;
  const top = headH, rim = headR * 0.7, reach = Math.min(D.reach, headR * 0.6); // small heads carry a shorter cross, as on real screws
  // pan head: flat underside, short wall, domed top with a flat land around the recess
  m.loft(head, new Path(-0.06, 0).arc('d', 0, 0.06, 2).line(0, headH * 0.38).arc('z', rim - headR, top, 7));
  const mouth = cross6 ? D.wide : reach, slip = (R, f, k) => (a) => { // cam-out: the corners are eaten away and the edge is torn
    const worn = mouth * (0.86 + 0.1 * noise(Math.cos(a) * 3 + 7, Math.sin(a) * 3, k)), s = stripped * f;
    return R(a) * (1 - s) + worn * s;
  };
  const shape = (k) => (cross6 ? torxR(D.wide * k, D.narrow * k) : crossR(reach * k, D.half * (0.45 + 0.55 * k)));
  const ring = (R, f, z, grow = 0) => { const g = slip(R, f, z); return polar((a) => g(a - rot) + grow, n).map((p) => ({ p: [p.x, p.y, z] })); };
  const deep = Math.min(D.deep, headH + 0.35);
  const e = 0.04, rows = cross6
    ? [ring(shape(1), 1, top, e), ring(shape(1), 1, top - e), ring(shape(1), 0.85, top - deep * 0.5), ring(shape(1), 0.4, top - deep * 0.94), ring(shape(0.9), 0.3, top - deep)]
    : [ring(shape(1), 1, top, e), ring(shape(1), 1, top - e), ring(shape(0.8), 0.9, top - deep * 0.4), ring(shape(0.52), 0.6, top - deep * 0.8), ring(shape(0.24), 0.2, top - deep)];
  const flat = (loop) => loop.map(({ p }) => ({ x: p[0], y: p[1], nx: 0, ny: 0 }));
  m.cap(offset(head, rim - headR), [flat(rows[0])], top).cap(offset(head, -0.06), [], 0, false);
  skin(m, rows);
  m.cap(flat(rows.at(-1)), [], top - deep);

  // self-tapping shank: the rows follow the helix, so crest and root are exact. Starts inside the head, ends in a blunt point.
  const cols = 20, prof = [[0, 0.72], [0.3, 0.72], [0.5, 1], [0.7, 0.72]], z1 = 0.12, z0 = -mm, base = m.p.length / 3;
  const turns = Math.ceil((z1 - z0) / pitch) + 1, count = turns * 4;
  const r = (k, z) => threadR * (0.72 + (k - 0.72) * Math.min(clamp((z - z0) / 0.6), clamp((z1 - 0.3 - z) / 0.3))) * (1 - 0.45 * (1 - clamp((z - z0) / (threadR * 1.3))));
  for (let j = 0; j <= count; j++) for (let i = 0; i <= cols; i++) {
    const a = i / cols * TAU, [f, k] = prof[j % 4], z = clamp(z0 - pitch + (Math.floor(j / 4) + f + i / cols) * pitch, z0, z1), R = r(k, z), nz = [0, -0.35, 0, 0.35][j % 4], l = Math.hypot(1, nz);
    m.vert(R * Math.cos(a), R * Math.sin(a), z, Math.cos(a) / l, Math.sin(a) / l, nz / l, [a * threadR / UV_TILE_MM, z / UV_TILE_MM]);
    if (i < cols && j < count) { const q = base + j * (cols + 1) + i; m.tri(q, q + 1, q + cols + 2); m.tri(q, q + cols + 2, q + cols + 1); }
  }
  const end = (z) => Array.from({ length: cols }, (_, i) => { const a = i / cols * TAU, R = r(0.72, z); return { x: R * Math.cos(a), y: R * Math.sin(a) }; });
  return m.cap(end(z0), [], z0, false).cap(end(z1), [], z1);
}

/** Euler angles (X then Y then Z) that point a part's own +z along one of the six axes. */
export const FACE = {
  '+z': [0, 0, 0], '-z': [0, Math.PI, 0], '+x': [0, Math.PI / 2, 0], '-x': [0, -Math.PI / 2, 0], '+y': [-Math.PI / 2, 0, 0], '-y': [Math.PI / 2, 0, 0],
};
export const face = (v) => FACE[(v.reduce((s, c) => s + c, 0) > 0 ? '+' : '-') + 'xyz'[v.findIndex((c) => c)]];

/** Screw part from its entry in the .parts.js file. */
export const screwPart = (s, state = {}) => screwMesh({ ...s, ...state }).part(s.name, state.rust ? 'screw_steel_rusted' : s.material ?? 'screw_steel', { origin: [0, 0, 0], position: s.at, rotation: face(s.out) });

// ---------- plates, walls, grilles, bosses, hooks ----------

/** Straight tube standing on z0, open at z1 (screw boss, plug well). floor = height of the bottom inside. */
export function boss(m, x, y, rOut, rIn, z0, z1, floor = z0 + 1, e = 0.15, n = 40) {
  const lo = Math.min(z0, z1), hi = Math.max(z0, z1), up = z1 > z0, w = rOut - rIn;
  const pts = up
    ? [[0, lo], [rOut, lo], [rOut, hi, Math.min(e, w / 3)], [rIn, hi, Math.min(e, w / 3)], [rIn, floor], [0, floor]]
    : [[0, floor], [rIn, floor], [rIn, lo, Math.min(e, w / 3)], [rOut, lo, Math.min(e, w / 3)], [rOut, hi], [0, hi]];
  return lathe(m, solid(pts), { n, r: rOut, cx: x, cy: y });
}

/** Plate made of touching pieces, punched with many small real holes. pieces: [{outer, holes, voids}], voids are left open
 *  (another piece fills them). Pieces share their border points, so the plate is one sealed surface. */
export function perforate(m, pieces, zBack, zFront, uv) {
  for (const { outer, holes = [], voids = [] } of pieces) {
    m.cap(outer, [...voids, ...holes], zFront, true, uv).cap(outer, [...voids, ...holes], zBack, false, uv);
    for (const h of holes) m.loft(h, new Path(0, zFront).add(0, zFront, -0.6, 0.8).add(0, zBack, -1, 0), uv && { uv: (x, y) => uv(x, y) });
  }
  return m;
}
/** Border lines (each left to right, bottom line first) and one row of holes between each pair -> pieces plus their outer loop. */
export function rowsOf(lines, holes) {
  const pieces = holes.map((h, j) => ({ outer: [...lines[j], ...[...lines[j + 1]].reverse()], holes: h }));
  const loop = [...lines[0], ...lines.slice(1, -1).map((l) => l.at(-1)), ...[...lines.at(-1)].reverse(), ...lines.slice(1, -1).map((l) => l[0]).reverse()];
  return { pieces, loop };
}

/** Screw well: open at zOpen, the head bears on zFloor, the shank passes a hole down to zEnd. */
export function well(m, x, y, rOut, rIn, rHole, zOpen, zFloor, zEnd) {
  const p = [[rIn, zOpen], [rOut, zOpen], [rOut, zEnd, 0.3], [rHole, zEnd], [rHole, zFloor], [rIn, zFloor]];
  return lathe(m, profile(zEnd > zOpen ? p : p.reverse()), { n: 48, r: rOut, cx: x, cy: y });
}

/** Block with rounded edges, placed anywhere: centre [x, y, z], sizes along x, y, z. */
export function block(m, [x, y, z], [w, h, d], r = 0.25, e = 0.12) {
  const o = m.b;
  m.setBasis([x, y, z]).slab(roundRect(w, h, Math.min(r, w / 2.05, h / 2.05), 2), -d / 2, d / 2, Math.min(e, d / 3), { seg: 2 });
  m.b = o;
  return m;
}
/** Bend a flat side-view outline (x = outward, y = up) into a solid of the given width: snap hooks, brackets, catches. */
export function extrude(m, outline, width, o, x, y, e = 0.12) {
  const old = m.b;
  m.setBasis(o, x, y, crossV(x, y)).slab(outline, -width / 2, width / 2, e, { seg: 2 });
  m.b = old;
  return m;
}
/** Cantilever snap hook: root at 0,0, arm along +y, catch pointing +x with a real lead-in ramp and a square holding face. */
export const hookOutline = (len, thick, bite) => poly([[-thick, -0.6], [0, -0.6, 0.0], [0, len - bite * 2.6, 0.08], [bite, len - bite * 2.3, 0.12], [bite, len - bite * 1.9, 0.15], [-thick * 0.35, len, 0.15], [-thick, len, 0.15]], 0, 3);

// ---------- raised symbols ----------

/** Stroke symbols as raised or printed bars: list of outlines, size = height in mm, w = stroke width. */
export function symbol(kind, size, w = size * 0.16) {
  const h = size / 2, bar = (x0, y0, x1, y1) => move(turn(roundRect(Math.hypot(x1 - x0, y1 - y0) + w, w, w / 2.02, 6), Math.atan2(y1 - y0, x1 - x0)), (x0 + x1) / 2, (y0 + y1) / 2);
  const arc = (r, a0, a1, n = 28) => { // open ring with round ends
    const at = (a, d, na) => ({ x: Math.cos(a) * r + Math.cos(na) * d, y: Math.sin(a) * r + Math.sin(na) * d, nx: Math.cos(na), ny: Math.sin(na) }), row = (N, f) => Array.from({ length: N + 1 }, (_, i) => f(i / N));
    return [...row(n, (t) => at(a0 + (a1 - a0) * t, w / 2, a0 + (a1 - a0) * t)), ...row(6, (t) => at(a1, w / 2, a1 + Math.PI * t)).slice(1, -1),
      ...row(n, (t) => at(a1 + (a0 - a1) * t, w / 2, a1 + (a0 - a1) * t + Math.PI)), ...row(6, (t) => at(a0, w / 2, a0 + Math.PI * (1 + t))).slice(1, -1)];
  };
  if (kind === 'minus') return [bar(-h * 0.75, 0, h * 0.75, 0)];
  if (kind === 'plus') { const a = h * 0.75, b = w / 2; return [poly([[b, b], [b, a], [-b, a], [-b, b], [-a, b], [-a, -b], [-b, -b], [-b, -a], [b, -a], [b, -b], [a, -b], [a, b]], w * 0.3, 3)]; }
  if (kind === 'power') return [arc(h * 0.72, Math.PI / 2 + 0.62, Math.PI / 2 - 0.62 + TAU), bar(0, h * 0.28, 0, h * 0.95)];
  if (kind === 'play') return [poly([[-h, -h * 0.72], [h * 0.12, 0], [-h, h * 0.72]], w * 0.4, 4), bar(h * 0.42, -h * 0.55, h * 0.42, h * 0.55), bar(h * 0.92, -h * 0.55, h * 0.92, h * 0.55)];
  if (kind === 'triangle') return [poly([[-h * 0.62, -h * 0.8], [h * 0.8, 0], [-h * 0.62, h * 0.8]], w * 0.5, 4)];
  if (kind === 'bluetooth') { const x = h * 0.55; return [bar(0, -h, 0, h), bar(0, h, x, h / 2), bar(x, h / 2, -x, -h / 2), bar(-x, h / 2, x, -h / 2), bar(x, -h / 2, 0, -h)]; }
  throw new Error(`no symbol ${kind}`);
}
/** Raise a symbol by `high` above z = 0, sunk a little into the surface. */
export function emboss(m, kind, size, high, w) {
  symbol(kind, size, w).forEach((o, i) => m.slab(o, -0.3, high - i * 0.004, Math.min(0.08, high * 0.4), { seg: 2 }));
  return m;
}

// ---------- damage: move the surface of a finished mesh ----------

// Split edges where at(A, B) gives a position 0..1 along the edge (null = keep). Both sides of a shared edge split alike,
// because the edge is always read in the same direction, so the surface stays sealed. Returns whether anything changed.
// done = edges already found short enough in an earlier pass.
function splitEdges(m, at, done = new Set()) {
  const mids = new Map(), out = [], P = (i) => [m.p[3 * i], m.p[3 * i + 1], m.p[3 * i + 2]];
  const mid = (a, b) => {
    const k = a < b ? a * 67108864 + b : b * 67108864 + a;
    if (done.has(k)) return -1;
    if (!mids.has(k)) {
      let A = P(a), B = P(b), i = a, j = b;
      if ((A[0] - B[0] || A[1] - B[1] || A[2] - B[2]) > 0) { [A, B] = [B, A]; [i, j] = [j, i]; }
      const t = at(A, B), mix = (l, n, q) => l[n * i + q] * (1 - t) + l[n * j + q] * t;
      if (t === null) { done.add(k); return -1; }
      {
        mids.set(k, m.p.length / 3);
        const n = unit([0, 1, 2].map((q) => mix(m.n, 3, q))), uv = [0, 1].map((q) => mix(m.t, 2, q));
        m.p.push(...A.map((v, q) => v * (1 - t) + B[q] * t)); m.n.push(...n); m.t.push(...uv);
      }
    }
    return mids.get(k);
  };
  for (let f = 0; f < m.i.length; f += 3) {
    let t = [m.i[f], m.i[f + 1], m.i[f + 2]], e = [mid(t[0], t[1]), mid(t[1], t[2]), mid(t[2], t[0])];
    const cuts = e.filter((v) => v >= 0).length;
    if (!cuts) { out.push(...t); continue; }
    while (cuts === 1 ? e[0] < 0 : cuts === 2 && e[2] >= 0) { t = [t[1], t[2], t[0]]; e = [e[1], e[2], e[0]]; }
    const [a, b, c] = t, [x, y, z] = e;
    if (cuts === 1) out.push(a, x, c, x, b, c);
    else if (cuts === 2) out.push(x, b, y, a, x, y, a, y, c);
    else out.push(a, x, z, x, b, y, z, y, c, x, y, z);
  }
  const changed = out.length !== m.i.length;
  m.i = out;
  return changed;
}
/** Split long edges until none is longer than size(midpoint). size must change gradually from place to place. */
export function refine(m, size) {
  const done = new Set(), at = (A, B) => (Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) <= size([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2]) ? null : 0.5);
  for (let pass = 0; pass < 24; pass++) if (!splitEdges(m, at, done)) return m;
  throw new Error('refine did not settle');
}
/** Cut the triangles exactly along the line where field(p) = 0. */
export function slice(m, field) {
  splitEdges(m, (A, B) => {
    const a = field(A), b = field(B);
    if (Math.abs(a) < 1e-3 || Math.abs(b) < 1e-3 || a * b > 0) return null;
    let lo = 0, hi = 1;
    for (let i = 0; i < 18; i++) { const t = (lo + hi) / 2; field(A.map((v, k) => v * (1 - t) + B[k] * t)) * a > 0 ? lo = t : hi = t; }
    return (lo + hi) / 2;
  });
  return m;
}
/** Move every point by move(p) -> [dx, dy, dz]; normals follow the bend exactly. size = target edge length (Infinity = leave). */
export function bend(m, move3, size) {
  if (size) refine(m, size);
  const M = (p) => { const d = move3(p); return [p[0] + d[0], p[1] + d[1], p[2] + d[2]]; }, e = 1e-3;
  for (let i = 0; i < m.p.length; i += 3) {
    const p = m.p.slice(i, i + 3), n = m.n.slice(i, i + 3), a = unit(crossV(n, Math.abs(n[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0])), b = crossV(n, a);
    const diff = (t) => sub(M(p.map((v, k) => v + e * t[k])), M(p.map((v, k) => v - e * t[k])));
    const N = unit(crossV(diff(a), diff(b))), q = M(p);
    for (let k = 0; k < 3; k++) { m.p[i + k] = q[k]; m.n[i + k] = N[k]; }
  }
  return m;
}
/** Push the surface along its own normal by amount(p) mm (dirt crust, gouges, melted spots). Normals are rebuilt where it moved. */
export function push(m, amount, size) {
  if (size) refine(m, size);
  const N = m.p.length / 3, key = (i) => `${Math.round(m.p[3 * i] * 1e4)},${Math.round(m.p[3 * i + 1] * 1e4)},${Math.round(m.p[3 * i + 2] * 1e4)}`;
  const dir = new Map(), keys = Array.from({ length: N }, (_, i) => key(i)), moved = new Uint8Array(N);
  // points on a hard edge share one direction, so the edge cannot open
  const seen = new Set();
  for (let i = 0; i < N; i++) {
    const nk = keys[i] + '|' + [0, 1, 2].map((k) => Math.round(m.n[3 * i + k] * 50)).join();
    const d = dir.get(keys[i]) ?? [0, 0, 0];
    if (!seen.has(nk)) { seen.add(nk); for (let k = 0; k < 3; k++) d[k] += m.n[3 * i + k]; }
    dir.set(keys[i], d);
  }
  const start = m.p.slice();
  for (let i = 0; i < N; i++) {
    const a = amount(start.slice(3 * i, 3 * i + 3)); if (!a) continue;
    const d = unit(dir.get(keys[i])); moved[i] = 1;
    for (let k = 0; k < 3; k++) m.p[3 * i + k] += d[k] * a;
  }
  // new normals: smooth over neighbours that bend less than about 50 degrees, a real crease anywhere else
  const F = [], around = new Map();
  for (let f = 0; f < m.i.length; f += 3) {
    const t = m.i.slice(f, f + 3); if (!t.some((i) => moved[i])) continue;
    const [A, B, C] = t.map((i) => m.p.slice(3 * i, 3 * i + 3)), g = crossV(sub(B, A), sub(C, A)), q = { f, t, g, u: unit(g) };
    F.push(q); for (const i of t) { if (!around.has(keys[i])) around.set(keys[i], []); around.get(keys[i]).push(q); }
  }
  const made = new Map();
  for (const { f, t, u } of F) t.forEach((i, c) => {
    if (!moved[i]) return;
    const n = [0, 0, 0];
    for (const o of around.get(keys[i])) if (o.u[0] * u[0] + o.u[1] * u[1] + o.u[2] * u[2] > 0.64) o.g.forEach((v, k) => { n[k] += v; });
    const N1 = unit(n), k = `${i}|${N1.map((v) => Math.round(v * 200))}`;
    if (!made.has(k)) { made.set(k, m.p.length / 3); m.p.push(...m.p.slice(3 * i, 3 * i + 3)); m.n.push(...N1); m.t.push(m.t[2 * i], m.t[2 * i + 1]); }
    m.i[f + c] = made.get(k);
  });
  return compact(m, m);
}

/** Turn a few rough points into a jagged crack line. */
export function jag(points, step = 1.6, rough = 0.55, seed = 1) {
  const out = [points[0]];
  for (let i = 0; i + 1 < points.length; i++) {
    const [a, b] = [points[i], points[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / step));
    for (let k = 1; k <= n; k++) {
      const t = k / n, j = k === n && i + 2 === points.length ? 0 : rough * noise(seed * 9.7 + i * 5.3 + k * 1.37) * 1.6;
      out.push([a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) / l * j, a[1] + (b[1] - a[1]) * t + (b[0] - a[0]) / l * j]);
    }
  }
  return out;
}
/** Real crack: a narrow, deep split along a line seen from one side, on every surface that view(p) maps to a point (null = leave).
 *  Both faces of a wall split together. One lip stands `lip` mm proud. The dark bottom of the split comes back as its own Mesh. */
export function crack(m, { view, line, width = 0.32, depth = 0.7, lip = 0.12 }) {
  const seg = line.slice(1).map((b, i) => ({ a: line[i], b, l: Math.hypot(b[0] - line[i][0], b[1] - line[i][1]) })), total = seg.reduce((s, q) => s + q.l, 0);
  const at = (p) => {
    const q = view(p); if (!q) return null;
    let best = Infinity, t = 0, side = 1, run = 0;
    for (const { a, b, l } of seg) {
      const u = clamp(((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / (l * l)), dx = q[0] - a[0] - (b[0] - a[0]) * u, dy = q[1] - a[1] - (b[1] - a[1]) * u, d = Math.hypot(dx, dy);
      if (d < best) { best = d; t = (run + u * l) / total; side = Math.sign((b[0] - a[0]) * dy - (b[1] - a[1]) * dx) || 1; }
      run += l;
    }
    return { d: best, w: width * Math.sqrt(1 - t) + 0.02, t, side };
  };
  refine(m, (p) => { const c = at(p); return c ? Math.max(width * 0.42, (c.d - width * 0.6) * 0.8) : Infinity; });
  const floor = 0.3, brim = 0.55; // the split's flat bottom and its upper edge, as shares of its width
  for (const k of [floor, brim]) slice(m, (p) => { const c = at(p); return c && c.t < 0.999 ? c.d - c.w * k : 1; });
  const low = (i) => { const c = at(m.p.slice(3 * i, 3 * i + 3)); return c && c.d < c.w * floor + 2e-3 && c.t < 0.98; }, bottom = [];
  for (let f = 0; f < m.i.length; f += 3) bottom.push(low(m.i[f]) && low(m.i[f + 1]) && low(m.i[f + 2]));
  push(m, (p) => {
    const c = at(p); if (!c) return 0;
    const groove = 1 - clamp((c.d / c.w - floor) / (brim - floor)), step = c.side > 0 ? lip * (1 - c.t) * (1 - smooth(0, 5, c.d)) : 0;
    return -depth * groove * Math.min(1, (1 - c.t) * 6) + step * (1 - groove);
  });
  const dark = new Mesh(), keep = [];
  Object.assign(dark, { p: m.p, n: m.n, t: m.t });
  bottom.forEach((d, f) => (d ? dark.i : keep).push(...m.i.slice(3 * f, 3 * f + 3))); // push() keeps the triangle order
  m.i = keep;
  return compact(dark);
}
// Drop points no triangle uses any more.
function compact(m, out = new Mesh()) {
  const ids = new Map(), p = [], n = [], t = [];
  const list = m.i.map((i) => { if (!ids.has(i)) { ids.set(i, ids.size); p.push(...m.p.slice(3 * i, 3 * i + 3)); n.push(...m.n.slice(3 * i, 3 * i + 3)); t.push(...m.t.slice(2 * i, 2 * i + 2)); } return ids.get(i); });
  return Object.assign(out, { p, n, t, i: list });
}
/** Dried glue, lint and other lumps: a soft irregular blob. */
export function blob(m, [x, y, z], [a, b, c], seed = 1, rough = 0.25, n = 20) {
  const loops = [];
  for (let j = 1; j < n / 2; j++) {
    const th = Math.PI * (1 - j / (n / 2));
    loops.push(Array.from({ length: n }, (_, i) => {
      const f = i / n * TAU, d = [Math.sin(th) * Math.cos(f), Math.sin(th) * Math.sin(f), Math.cos(th)], k = 1 + rough * noise(d[0] * 1.7 + seed * 3.1, d[1] * 1.7, d[2] * 1.7 + seed);
      return { p: [x + a * d[0] * k, y + b * d[1] * k, z + c * d[2] * k] };
    }));
  }
  return skin(m, loops, { caps: [[0, 0, -1], [0, 0, 1]] });
}

// ---------- loudspeaker driver ----------

/**
 * A real moving-coil driver, facing +z, front of the flange at z = 0. Every speaker gives its own construction:
 * r flange radius, open = radius of the opening, flange = outline (default round) with holes [{x, y, r}], depth to the back of the basket,
 * windows, roll {w, h, dir}, cone {r, depth}, cap {r, h, style 'dome'|'inverted'}, coil r, magnet {r, h, back}, tab angle in radians, sleeve = depth of plastic screw guides.
 * state: tear (torn surround), dent (pushed-in cap), corroded (terminals).
 */
export function driver(spec, state = {}, id = 'driver') {
  const { r, open, flange = circle(r, 96), holes = [], t = 0.7, depth, windows = 4, web = 0.42, roll, cone, cap, coil, magnet, tab, materials = {} } = spec;
  const mat = { basket: 'basket_steel', surround: 'foam_surround', cone: 'paper_cone', cap: 'paper_cone', magnet: 'ferrite', plates: 'zinc_steel', gasket: 'paper_gasket', ...materials }, parts = [];
  const add = (name, mesh, material) => parts.push(mesh.part(`${id}_${name}`, material));
  const holeOutlines = holes.map((h) => move(circle(h.r, 28), h.x, h.y));

  // basket: pressed flange with a rolled lip, slanted webs between real windows, and the rear cup that carries the magnet
  const neck = coil + 1.9, zc = -depth, b = new Mesh();
  b.slab(flange, -t, 0, 0.12, { holes: [circle(open, 96), ...holeOutlines] });
  lathe(b, profile([[open - 0.02, -t * 0.5], [open + 0.02, -2.4, 0.3], [open + t, -2.4, 0.3], [open + t, -t * 0.5]], 0), { n: 96, r: open });
  lathe(b, profile([[neck, zc], [magnet.r * 0.92, zc], [open * 0.8, zc + 0.5, 0.6], [open * 0.8, zc + 0.5 + t, 0.6], [magnet.r * 0.92 - 0.3, zc + t, 0.3], [neck, zc + t, 0.2]], 0.1), { n: 80, r: open * 0.7 });
  for (let i = 0; i < windows; i++) {
    const a = tab + (i + 0.5) / windows * TAU, half = web / 2;
    lathe(b, profile([[open * 0.8 - 1, zc + 0.52], [open * 0.8 - 0.1, zc + 0.52], [open + t - 0.05, -2.1], [open + 0.06, -2.1], [open * 0.8 - 1, zc + 0.52 + t]], 0.1), { n: 10, a0: a - half, a1: a + half, r: open });
  }
  if (spec.sleeve) for (const h of holes) lathe(b, profile([[h.r, -spec.sleeve], [h.r + 1.35, -spec.sleeve, 0.2], [h.r + 1.35, -0.2], [h.r, -0.2]], 0.05), { n: 32, r: h.r + 1.35, cx: h.x, cy: h.y }); // long screw guides behind the ears
  add('basket', b, state.corroded && mat.basket.endsWith('steel') ? 'corroded_steel' : mat.basket);
  // front gasket ring that seals the driver to its frame
  const outerRing = flange.length && spec.flange ? offset(flange, -0.5) : circle(r - 0.3, 96);
  add('gasket', new Mesh().slab(outerRing, -0.02, spec.gasket ?? 0.6, 0.12, { holes: [circle(open + 0.5, 96), ...holeOutlines.map((h) => offset(h, 0.25))] }), mat.gasket);

  // surround: half roll between basket and cone. Torn = a real opening along the roll, one flap hanging
  const rc = cone.r, w = open + 0.7 - rc, zf = -0.55, sur = new Mesh(), dir = roll?.dir ?? 1, thick = roll?.t ?? 0.35;
  const f = (s) => { const edge = 0.16; if (s < edge) return [rc - 0.9 + s / edge * 0.9, zf]; if (s > 1 - edge) return [open + 0.7 - (1 - s) / edge * 0.7 + 0.35 * (s - 1 + edge) / edge, zf]; const q = (s - edge) / (1 - 2 * edge); return [rc + q * (w - 0.7), zf + dir * roll.h * Math.sin(Math.PI * clamp(q)) ** 1.7]; };
  if (!state.tear) lathe(sur, sheet(f, thick, 20), { n: 88, r: rc });
  else {
    const a0 = state.tear.at ?? 0.6, len = state.tear.len ?? 1.25, steps = 40;
    lathe(sur, sheet(f, thick, 20), { n: 80, a0: a0 + len, a1: a0 + TAU, r: rc });
    const wide = (i) => Math.sin(Math.PI * i / steps) ** 0.8, cut = (i) => 0.5 + 0.09 * noise(i * 0.45, 3) * wide(i), arc = arcFrames(a0, a0 + len, steps, rc);
    const flap = (s, k, i) => { const p = f(s), g = wide(i) * smooth(0.18, 0.5, k) * 0.9; return [p[0], p[1] - g * roll.h]; };
    sweep(sur, arc, (i) => sheet((q) => { const s = q * (cut(i) - 0.15 * wide(i)); return flap(s, s, i); }, thick, 14));
    sweep(sur, arc, (i) => sheet((q) => { const c = cut(i) + 0.13 * wide(i); return f(c + q * (1 - c)); }, thick, 14));
  }
  add('surround', sur, mat.surround);

  // cone, slightly curved like pressed paper, glued to the coil former
  const cz = (d) => zf - 0.15 - cone.depth * (1 - Math.max(0, (d - coil) / (rc - coil)) ** (cone.curve ?? 1.18));
  const ribs = cone.ribs ?? 0;
  add('cone', lathe(new Mesh(), sheet((s) => { const d = coil + s * (rc - coil - 0.1); return [d, cz(d) + (ribs ? 0.07 * Math.sin(s * ribs * TAU) : 0)]; }, 0.28, ribs ? 40 : 18), { n: 96, r: rc * 0.7 }), mat.cone);
  const capZ = cz(cap.r) + 0.1, inv = cap.style === 'inverted' ? -1 : 1, dome = lathe(new Mesh(), sheet((s) => [s * cap.r, capZ + inv * cap.h * (1 - s * s)], 0.25, 16), { n: 72, r: cap.r * 0.7 });
  add('dust_cap', state.dent ? dentBoth(cap, capZ, inv) : dome, mat.cap);

  // voice coil: former with copper winding, corrugated spider, all visible through the windows
  const zs = Math.min(cz(coil) - 1.1, -2.6), coilBottom = zc - 1.2;
  add('voice_coil', lathe(new Mesh(), profile([[coil - 0.12, coilBottom], [coil, coilBottom], [coil, cz(coil) + 0.2], [coil - 0.12, cz(coil) + 0.2]], 0.02), { n: 56, r: coil }), 'kapton_former');
  add('coil_winding', lathe(new Mesh(), sheetCoil(coil, coilBottom + 0.2, Math.min(3.2, zs - coilBottom - 0.9)), { n: 56, r: coil }), 'copper_winding');
  add('spider', lathe(new Mesh(), sheet((s) => [coil + 0.02 + s * (open * 0.8 - 0.25 - coil), Math.max(zs, zc + 1.7) + 0.32 * Math.sin(s * 5 * TAU) * smooth(0, 0.12, s) * smooth(0, 0.12, 1 - s)], 0.22, 40), { n: 56, r: open * 0.6 }), 'spider_cloth');

  // motor: top plate, magnet ring, back plate with pole piece
  const z1 = zc, z2 = z1 - (magnet.plate ?? 1.4), z3 = z2 - magnet.h, z4 = z3 - (magnet.back ?? 1.8);
  const motor = lathe(new Mesh(), profile([[coil + 0.35, z2], [magnet.r - 0.6, z2], [magnet.r - 0.6, z1 + 0.01], [coil + 0.35, z1 + 0.01]], 0.15), { n: 80, r: magnet.r });
  lathe(motor, solid([[0, z4], [magnet.r - 0.9, z4, 0.4], [magnet.r - 0.9, z3 + 0.01, 0.2], [coil - 0.4, z3 + 0.01, 0.1], [coil - 0.4, z1 - 0.1, 0.25], [0, z1 - 0.1]]), { n: 80, r: magnet.r });
  add('motor_plates', motor, state.corroded ? 'corroded_steel' : mat.plates);
  add('magnet', lathe(new Mesh(), profile([[coil + 1.4, z3], [magnet.r, z3], [magnet.r, z2], [coil + 1.4, z2]], 0.35), { n: 88, r: magnet.r }), mat.magnet);

  // terminal tab on the basket, two soldered lugs, braided leads to the cone
  const c = Math.cos(tab), s = Math.sin(tab), rt = open + t + 0.5, tz = -3.6, basis = [[c * rt, s * rt, tz], [-s, c, 0], [0, 0, 1], [c, s, 0]];
  const board = new Mesh().setBasis(...basis).slab(roundRect(9, 4.4, 0.5, 4), -0.9, 0.1, 0.08, { holes: [move(circle(0.5, 16), -2.6, -1), move(circle(0.5, 16), 2.6, -1)], seg: 2 });
  add('terminal_board', board, 'phenolic_board');
  const lugs = new Mesh();
  for (const x of [-2.6, 2.6]) {
    lugs.setBasis(...basis).slab(move(roundRect(1.9, 3.4, 0.4, 4), x, -0.2), 0.05, 0.4, 0.06, { seg: 2, holes: [move(circle(0.45, 16), x, -1)] });
    lathe(lugs, { pts: sheetDome(0.95, 0.38, 0.75) }, { n: 24, r: 1, cx: x, cy: 0.7 });
  }
  if (state.corroded) push(lugs, (p) => 0.18 + 0.32 * Math.max(0, noise(p[0] * 2.1, p[1] * 2.1, p[2] * 2.1)), () => 0.35);
  add('terminals', lugs.setBasis(), state.corroded ? 'corroded_contact' : 'tinned_terminal');
  const leads = new Mesh();
  for (const x of [-2.6, 2.6]) {
    const P = (rad, y, z) => [c * rad - s * y, s * rad + c * y, z], rk = rc * 0.62;
    tube(leads, [P(rt + 0.2, x, tz + 0.6), P(rt - 1.6, x, tz + 1.2), P(rc - 1.5, x * 0.95, cz(rc - 2) - 2.2), P(rk + 1, x * 0.9, cz(rk) - 1.7), P(rk, x * 0.85, cz(rk) - 0.1)], 0.22, { n: 8, steps: 7 });
  }
  add('leads', leads, 'tinsel_lead');
  parts.back = z4; // z of the driver's back, for whoever mounts something behind it
  return parts;
}
const sheetDome = (r, z, h) => { const p = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; p.push({ d: r * Math.cos(a), z: z + h * Math.sin(a), nd: Math.cos(a), nz: Math.sin(a) }); } p[8].d = 0; return [{ d: 0, z, nd: 0, nz: -1 }, { d: r, z, nd: 0, nz: -1 }, ...p]; };
// wound wire: one rounded ridge per turn
function sheetCoil(r, z0, h) {
  const n = Math.max(6, Math.round(h / 0.3)), pts = [{ d: r - 0.02, z: z0, nd: 0, nz: -1 }, { d: r + 0.17, z: z0, nd: 0, nz: -1 }];
  for (let i = 0; i <= n * 3; i++) { const q = i / 3; pts.push({ d: r + 0.24 - 0.07 * Math.cos(q * TAU), z: z0 + q * h / n, nd: h / n, nz: -0.44 * Math.sin(q * TAU) }); }
  pts.push({ d: r + 0.17, z: z0 + h, nd: 0, nz: 1 }, { d: r - 0.02, z: z0 + h, nd: 0, nz: 1 }, { d: r - 0.02, z: z0 + h, nd: -1, nz: 0 }, { d: r - 0.02, z: z0, nd: -1, nz: 0 });
  return { pts: pts.map((p) => { const l = Math.hypot(p.nd, p.nz); return { ...p, nd: p.nd / l, nz: p.nz / l }; }) };
}
// dust cap with a pushed-in dent and crease: both faces of the thin shell move together
function dentBoth(cap, z, inv) {
  const m = lathe(new Mesh(), sheet((s) => [s * cap.r, z + inv * cap.h * (1 - s * s)], 0.25, 24), { n: 72, r: cap.r * 0.7 });
  return bend(m, ([x, y]) => { const q = Math.hypot(x - cap.r * 0.2, y + cap.r * 0.12) / (cap.r * 0.72), k = clamp(1 - q * q); return [0, 0, -inv * cap.h * (1.35 * k * k + 0.22 * k * noise(x * 1.1, y * 1.1, 4))]; }, () => 0.6);
}

/** Colour version: parts whose material is in `colours` get that tint (CONTRACT.md). */
export const tinted = (parts, colours) => parts.map((p) => (colours[p.material] ? { ...p, tint: colours[p.material] } : p));
/** Shift finished parts into place: position (mm) and optional turn about one axis. */
export const place = (parts, position, rotation = [0, 0, 0]) => parts.map((p) => ({ ...p, position: position.map((v) => v * 0.001), rotation }));
/** Pry marks and worn spots: round dents at [x, y, z, radius, depth]. */
export const gouge = (m, at) => push(m, (p) => -at.reduce((s, [x, y, z, r, d]) => { const q = Math.hypot(p[0] - x, p[1] - y, p[2] - z) / r * (1 + 0.5 * noise(p[0] * 1.4 + r * 9, p[1] * 1.4, p[2] * 1.4)); return q < 1 ? s + d * (1 - q * q) ** 2 : s; }, 0),
  (p) => Math.min(...at.map(([x, y, z, r]) => Math.max(r * 0.24, (Math.hypot(p[0] - x, p[1] - y, p[2] - z) - r * 1.3) * 0.7))));
