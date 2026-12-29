// Extra shapes for the tool models, on top of ../geometry.js. Everything is in MILLIMETRES, like there.
import { UV_TILE_MM, circle, offset } from '../geometry.js';

export const BASIS = { // setBasis arguments: which way local +z points
  up: [[0, 0, 0], [1, 0, 0], [0, 0, -1], [0, 1, 0]],
  down: [[0, 0, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0]],
  back: [[0, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, -1]],
  right: [[0, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]],  // local x = +Y, local y = +Z
  left: [[0, 0, 0], [0, 1, 0], [0, 0, -1], [-1, 0, 0]], // local x = +Y, local y = -Z
};
export const at = (basis, o) => [o, ...basis.slice(1)];

// Corner points [x, y, radius] joined by straight lines with every corner rounded off.
// Closed: a CCW outline for loft/cap. Open: a profile (x = radius or offset, y = height) for lathe/solid.
export function rounded(points, { closed = false, seg = 5 } = {}) {
  const n = points.length, out = [];
  const dir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; };
  const push = (x, y, nx, ny) => out.push({ x, y, nx, ny });
  points.forEach((p, i) => {
    const a = closed || i > 0 ? dir(points[(i + n - 1) % n], p) : null, b = closed || i < n - 1 ? dir(p, points[(i + 1) % n]) : null;
    if (!a || !b) { const d = a ?? b; push(p[0], p[1], d[1], -d[0]); return; }
    const turn = Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]), half = Math.tan(Math.abs(turn) / 2);
    const t = Math.min((p[2] ?? 0) * half, 0.499 * a[2], 0.499 * b[2]);
    if (t < 1e-5) { push(p[0], p[1], a[1], -a[0]); if (Math.abs(turn) > 1e-6) push(p[0], p[1], b[1], -b[0]); return; }
    const r = t / half, side = Math.sign(turn), from = Math.atan2(-a[0], a[1]);
    const cx = p[0] - a[0] * t - side * r * a[1], cy = p[1] - a[1] * t + side * r * a[0];
    const steps = Math.max(2, Math.ceil(seg * Math.abs(turn) / (Math.PI / 2)));
    for (let k = 0; k <= steps; k++) {
      const q = from + turn * k / steps, c = Math.cos(q), s = Math.sin(q);
      push(cx + side * r * c, cy + side * r * s, c, s);
    }
  });
  return out;
}
export const asPath = (pts, shift = 0) => ({ pts: pts.map((p) => ({ d: p.x - shift, z: p.y, nd: p.nx, nz: p.ny })) });

// Turned shape around local z. closed: the profile is a ring (tube, washer); otherwise it starts and ends on the axis.
export function lathe(m, points, { seg = 64, closed = false, round = 5, uv } = {}) {
  const pts = rounded(points, { closed, seg: round }), R = Math.max(...pts.map((p) => p.x));
  if (closed) pts.push(pts[0]);
  return m.loft(circle(R, seg), asPath(pts, R), { uv });
}

// Outline swept along a profile of [offset, height, radius]; first and last points are closed with flat faces.
export function solid(m, outline, points, { holes = [], round = 5, uv } = {}) {
  const pts = rounded(points, { seg: round }), a = pts[0], b = pts.at(-1), opt = uv && { uv: (x, y) => uv(x, y) };
  m.loft(outline, asPath(pts), opt);
  return m.cap(offset(outline, a.x), [], a.y, false, uv).cap(offset(outline, b.x), holes, b.y, true, uv);
}

export const ngon = (flats, n, r, turn = 0) => rounded(Array.from({ length: n }, (_, i) => {
  const a = turn + (i + 0.5) * 2 * Math.PI / n, R = flats / 2 / Math.cos(Math.PI / n);
  return [R * Math.cos(a), R * Math.sin(a), r];
}), { closed: true, seg: 6 });

// Adds points on long straight runs of a closed outline.
export function densify(outline, step) {
  const out = [];
  outline.forEach((p, i) => {
    const q = outline[(i + 1) % outline.length], l = Math.hypot(q.x - p.x, q.y - p.y), n = Math.max(1, Math.ceil(l / step - 1e-6));
    for (let k = 0; k < n; k++) out.push({ ...p, x: p.x + (q.x - p.x) * k / n, y: p.y + (q.y - p.y) * k / n });
  });
  return out;
}

// Adds triangles with normals worked out from the shape: smooth, except where faces meet at more than `crease` degrees.
// faces = [[point, uv], [point, uv], [point, uv]] with points as indices into pts.
export function emit(m, pts, faces, crease = 40) {
  const weld = new Map(), key = pts.map((p) => { const k = p.map((v) => Math.round(v * 1e4)).join(); if (!weld.has(k)) weld.set(k, weld.size); return weld.get(k); });
  const list = [], around = Array.from({ length: weld.size }, () => []);
  for (const f of faces) {
    const [a, b, c] = f.map(([i]) => pts[i]), ids = f.map(([i]) => key[i]);
    if (new Set(ids).size < 3) continue;
    const u = b.map((v, k) => v - a[k]), w = c.map((v, k) => v - a[k]);
    const g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], area = Math.hypot(...g) || 1e-12;
    const face = { f, ids, n: g.map((v) => v / area), area };
    list.push(face); for (const id of ids) around[id].push(face);
  }
  const limit = Math.cos(crease * Math.PI / 180), made = new Map();
  for (const { f, ids, n } of list) {
    m.i.push(...f.map(([i, uv], k) => {
      const s = [0, 0, 0];
      for (const o of around[ids[k]]) if (o.n[0] * n[0] + o.n[1] * n[1] + o.n[2] * n[2] > limit) for (let c = 0; c < 3; c++) s[c] += o.n[c] * o.area;
      let l = Math.hypot(...s); if (l < 1e-9) { s.splice(0, 3, ...n); l = Math.hypot(...n) || 1; }
      const q = s.map((v) => v / l), id = `${ids[k]}|${q.map((v) => Math.round(v * 500))}|${uv.map((v) => Math.round(v * 1e5))}`;
      if (!made.has(id)) made.set(id, m.vert(...pts[i], ...q, uv));
      return made.get(id);
    }));
  }
  return m;
}

// Skin over rings of points (all rings the same length, CCW seen from the end the rings walk towards).
// loop: last ring joins the first (a hollow sleeve). Otherwise both ends are closed: 'fan' round a middle point, or
// 'strip' straight across for flat blades.
export function skin(m, rings, { crease = 40, loop = false, ends = 'fan', uv } = {}) {
  const rows = rings.length, cols = rings[0].length, pts = rings.flat(), faces = [];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const U = Array(cols + 1).fill(0), V = Array(rows + 1).fill(0), mid = Math.floor(rows / 2);
  for (let i = 1; i <= cols; i++) U[i] = U[i - 1] + dist(rings[mid][i % cols], rings[mid][i - 1]);
  for (let j = 1; j <= rows; j++) V[j] = V[j - 1] + dist(rings[j % rows][0], rings[j - 1][0]);
  const at = (j, i) => { const id = (j % rows) * cols + (i % cols); return [id, uv ? uv(...pts[id], i / cols, j / (rows - 1)) : [U[i] / UV_TILE_MM, V[j] / UV_TILE_MM]]; };
  for (let j = 0; j < (loop ? rows : rows - 1); j++) for (let i = 0; i < cols; i++) {
    const a = at(j, i), b = at(j, i + 1), c = at(j + 1, i + 1), d = at(j + 1, i);
    if (dist(pts[a[0]], pts[c[0]]) <= dist(pts[b[0]], pts[d[0]]) + 1e-6) faces.push([a, b, c], [a, c, d]);
    else faces.push([a, b, d], [b, c, d]);
  }
  if (!loop) for (const [j, flip] of [[0, true], [rows - 1, false]]) {
    const flat = (i) => { const id = j * cols + (i % cols), p = pts[id]; return [id, uv ? uv(...p, 0, j ? 1 : 0) : [p[0] / UV_TILE_MM, p[1] / UV_TILE_MM]]; };
    const add = (a, b, c) => faces.push(flip ? [a, c, b] : [a, b, c]);
    if (ends === 'strip') {
      for (let i = 0; i + 1 < cols / 2; i++) { const a = flat(i), b = flat(i + 1), c = flat(cols - 2 - i), d = flat(cols - 1 - i); add(a, b, c); add(a, c, d); }
    } else {
      const c = [0, 1, 2].map((k) => rings[j].reduce((s, p) => s + p[k], 0) / cols), id = pts.push(c) - 1;
      const mid = [id, uv ? uv(...c, 0, j ? 1 : 0) : [c[0] / UV_TILE_MM, c[1] / UV_TILE_MM]];
      for (let i = 0; i < cols; i++) add(mid, flat(i), flat(i + 1));
    }
  }
  return emit(m, pts, faces, crease);
}

const norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((c) => c / l); };
const crossV = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// Round wire or cable along a list of points. The cross-section never twists.
export function tube(m, line, r, seg = 12) {
  const n = line.length; let N = null, u = 0;
  const rows = [], UV = UV_TILE_MM;
  line.forEach((p, j) => {
    const t = norm(line[Math.min(n - 1, j + 1)].map((v, k) => v - line[Math.max(0, j - 1)][k]));
    if (!N) N = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    const d = N[0] * t[0] + N[1] * t[1] + N[2] * t[2];
    N = norm(N.map((v, k) => v - d * t[k]));
    const B = crossV(t, N);
    if (j) u += Math.hypot(...p.map((v, k) => v - line[j - 1][k]));
    const row = [];
    for (let i = 0; i <= seg; i++) {
      const a = i / seg * 2 * Math.PI, q = N.map((v, k) => v * Math.cos(a) + B[k] * Math.sin(a));
      row.push(m.vert(...p.map((v, k) => v + q[k] * r), ...q, [i / seg * 2 * Math.PI * r / UV, u / UV]));
    }
    if (rows.length) for (let i = 0; i < seg; i++) { const a = rows.at(-1); m.tri(a[i], a[i + 1], row[i + 1]); m.tri(a[i], row[i + 1], row[i]); }
    rows.push(row);
    if (j === 0 || j === n - 1) {
      const s = j ? 1 : -1, c = m.vert(...p, ...t.map((v) => v * s), [0, 0]);
      const rim = row.map((_, i) => { const a = i / seg * 2 * Math.PI, q = N.map((v, k) => v * Math.cos(a) + B[k] * Math.sin(a)); return m.vert(...p.map((v, k) => v + q[k] * r), ...t.map((v) => v * s), [Math.cos(a) * r / UV, Math.sin(a) * r / UV]); });
      for (let i = 0; i < seg; i++) j ? m.tri(c, rim[i], rim[i + 1]) : m.tri(c, rim[i + 1], rim[i]);
    }
  });
  return m;
}

// Turned band with real diamond knurling: r0 = valley radius, h = tooth height, z0..z1, n diamonds around.
// `inner` = hidden inside radius. Crests are flat, as on cheap rolled knurling.
export function knurl(m, r0, h, z0, z1, n, inner) {
  const cols = n * 4, len = z1 - z0, rows = Math.max(1, Math.round(len / (2 * Math.PI * r0 / n))) * 4, pts = [], faces = [];
  const tooth = (i, j) => { const u = Math.abs(((i + 2) % 4) - 2) / 2, v = Math.abs(((j + 2) % 4) - 2) / 2, d = u + v; return Math.min(1, 2 * Math.abs(1 - d)) * (j === 0 || j === rows ? 0 : 1); };
  const uv = (i, j) => [i / cols * 2 * Math.PI * r0 / UV_TILE_MM, j / rows * len / UV_TILE_MM];
  for (let j = 0; j <= rows + 2; j++) for (let i = 0; i < cols; i++) {
    const a = i / cols * 2 * Math.PI, r = j <= rows ? r0 + h * tooth(i, j) : inner, z = j <= rows ? z0 + len * j / rows : j === rows + 1 ? z1 : z0;
    pts.push([r * Math.cos(a), r * Math.sin(a), z]);
  }
  for (let j = 0; j < rows + 3; j++) for (let i = 0; i < cols; i++) {
    const c = (jj, ii) => [((jj % (rows + 3)) * cols) + ii % cols, uv(ii, Math.min(jj, rows))];
    const a = c(j, i), b = c(j, i + 1), d = c(j + 1, i), e = c(j + 1, i + 1);
    if ((Math.floor(i / 2) + Math.floor(j / 2)) % 2) faces.push([a, b, e], [a, e, d]); else faces.push([a, b, d], [b, e, d]);
  }
  return emit(m, pts, faces, 12);
}

// ---------- hanging cables ----------
// A cable between two fixed ends as a chain of evenly spaced points. It keeps its length, never kinks, droops, and lies
// on the table. ends: { from, fromDir, to, toDir }, directions pointing OUT of the plug or handle, unit length.
// First call: points = null. Every frame after that: pass the points back with few iterations, it follows the hand.
// floor = height of the table, or a function (x, z) => height, so a cable can also lie over a tool.
export function relaxCable(points, { from, fromDir, to, toDir }, { length, radius, floor = -Infinity, nodes = 72, iterations = 500 }) {
  const step = length / (nodes - 1), far = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const ground = typeof floor === 'function' ? floor : () => floor;
  let p = points?.map((q) => [...q]);
  if (!p) {
    // start on a smooth curve of exactly the right length: widen the curve until it holds the whole cable
    const flat = (v) => norm([v[0], 0, v[2]]), across = crossV(flat(to.map((v, k) => v - from[k])), [0, 1, 0]);
    const curve = (reach) => Array.from({ length: 401 }, (_, i) => {
      const t = i / 400, q = 1 - t;
      return from.map((v, k) => q * q * q * v + 3 * q * q * t * (v + (fromDir[k] * 0.4 + across[k]) * reach) + 3 * q * t * t * (to[k] + (toDir[k] * 0.7 + across[k] * 0.7) * reach) + t * t * t * to[k]);
    });
    let lo = 0, hi = length * 2;
    for (let i = 0; i < 30; i++) { const r = (lo + hi) / 2, c = curve(r); c.slice(1).reduce((s, q, j) => s + far(c[j], q), 0) < length ? lo = r : hi = r; }
    const c = curve(hi); p = [c[0]];
    for (let j = 1, s = 0; j < c.length; j++) { const l = far(c[j - 1], c[j]); while (p.length < nodes && s + l >= step * p.length * 0.99999) { const f = Math.min(1, (step * p.length - s) / l); p.push(c[j - 1].map((v, k) => v + (c[j][k] - v) * f)); } s += l; }
    while (p.length < nodes) p.push([...to]);
  }
  const n = p.length, held = (i) => i < 2 || i > n - 3;
  const pin = () => { p[0] = [...from]; p[1] = from.map((v, k) => v + fromDir[k] * step); p[n - 1] = [...to]; p[n - 2] = to.map((v, k) => v + toDir[k] * step); };
  const pull = (a, b, want) => { // moves two points so that they are `want` apart
    const d = far(p[a], p[b]) || 1e-9, wa = held(a) ? 0 : 1, wb = held(b) ? 0 : 1;
    if (wa + wb) for (let k = 0; k < 3; k++) { const m = (p[b][k] - p[a][k]) * (d - want) / d / (wa + wb); p[a][k] += m * wa; p[b][k] -= m * wb; }
  };
  for (let it = 0; it < iterations; it++) {
    if ((points || it < iterations * 0.85)) for (let i = 2; i < n - 2; i++) p[i][1] -= step * (points ? 0.012 : 0.055 - 0.05 * it / iterations);
    for (let pass = 0; pass < 6; pass++) {
      pin();
      for (let q = 0; q < n - 1; q++) { const i = pass % 2 ? n - 2 - q : q; pull(i, i + 1, step); }
      for (const [gap, least] of [[2, 1.95], [4, 3.65]]) for (let i = 0; i + gap < n; i++) if (far(p[i], p[i + gap]) < least * step) pull(i, i + gap, least * step); // stiffness
      for (let i = 2; i < n - 2; i++) p[i][1] = Math.max(p[i][1], ground(p[i][0], p[i][2]) + radius);
    }
  }
  pin();
  return p;
}

// Smooth curve through the points (Catmull-Rom), `more` pieces between each two.
export const smoothLine = (line, more = 3) => line.flatMap((b, i) => {
  if (i === line.length - 1) return [b];
  const c = line[i + 1], a = line[i - 1] ?? b.map((v, k) => 2 * v - c[k]), d = line[i + 2] ?? c.map((v, k) => 2 * v - b[k]);
  return Array.from({ length: more }, (_, j) => { const t = j / more; return b.map((v, k) => v + t * ((c[k] - a[k]) / 2 + t * (a[k] - 2.5 * v + 2 * c[k] - d[k] / 2 + t * (1.5 * (v - c[k]) + (d[k] - a[k]) / 2)))); });
});
