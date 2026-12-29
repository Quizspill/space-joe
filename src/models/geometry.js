// Small modelling kit for the device models: closed outlines swept along rounded profiles ("loft"), flat faces with
// holes ("cap"), and a Mesh that turns the result into a Part (see src/CONTRACT.md).
// Everything here is in MILLIMETRES; Mesh.part() converts to metres.
//
// Outline = CCW loop of {x, y, nx, ny} (n = outward normal in the outline's plane).
// Path    = list of {d, z, nd, nz}: d = offset outward from the outline, z = height, (nd, nz) = surface normal.
//           Walking up the outside of a solid gives outward normals; walking down gives the inside wall of a hole.

const MM = 0.001;
export const UV_TILE_MM = 64; // tiled materials: 1 UV unit = 64 mm, agreed with the PBR agent

// ---------- outlines ----------

// One 90 degree corner, unit arc length, starting at (0,0) heading +y and turning left.
// ramp > 0 fades the curvature in and out, so reflections flow through the corner without a visible join.
function cornerCurve(n, ramp) {
  const sub = 32, N = n * sub, pts = [];
  const k = (t) => (ramp ? Math.min(1, t / ramp, (1 - t) / ramp) : 1);
  let total = 0;
  for (let i = 0; i < N; i++) total += k((i + 0.5) / N);
  let x = 0, y = 0, a = 0;
  for (let i = 0; i <= N; i++) {
    if (i % sub === 0) pts.push({ x, y, nx: Math.cos(a), ny: Math.sin(a) });
    const da = (k((i + 0.5) / N) / total) * Math.PI / 2;
    // chord of a small arc: exact when curvature is constant
    const c = da ? Math.sin(da / 2) / (da / 2) / N : 1 / N;
    x -= Math.sin(a + da / 2) * c; y += Math.cos(a + da / 2) * c;
    a += da;
  }
  Object.assign(pts[n], { nx: 0, ny: 1 });
  return pts;
}

// Rounded rectangle. r = the plain circle radius that would cut the same amount off the corner.
// The four corners are at [k*(n+1), (k+1)*(n+1)) in order top-right, top-left, bottom-left, bottom-right.
export function roundRect(w, h, r, n = 12, ramp = 0) {
  const c = cornerCurve(n, ramp), ext = c[n].y;
  const mid = n % 2 ? null : c[n / 2];
  if (!mid) throw new Error('roundRect needs an even segment count');
  const scale = (Math.SQRT2 - 1) * r / Math.hypot(mid.x, ext - mid.y), E = ext * scale;
  if (E > Math.min(w, h) / 2 + 1e-6) throw new Error(`corner too big: ${E} for ${w} x ${h}`);
  const out = [];
  for (let k = 0; k < 4; k++) {
    const [hw, hh] = k % 2 ? [h / 2, w / 2] : [w / 2, h / 2];
    const cos = [1, 0, -1, 0][k], sin = [0, 1, 0, -1][k];
    for (const p of c) {
      const x = hw + p.x * scale, y = hh - E + p.y * scale;
      out.push({ x: x * cos - y * sin, y: x * sin + y * cos, nx: p.nx * cos - p.ny * sin, ny: p.nx * sin + p.ny * cos });
    }
  }
  return out;
}

export function circle(r, n = 64) {
  return Array.from({ length: n }, (_, i) => {
    const a = i / n * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a);
    return { x: r * c, y: r * s, nx: c, ny: s };
  });
}

// Closed curve given as radius per angle, normals from the curve itself.
export function polar(radius, n) {
  const at = (a) => [radius(a) * Math.cos(a), radius(a) * Math.sin(a)], e = 1e-4;
  return Array.from({ length: n }, (_, i) => {
    const a = i / n * 2 * Math.PI, [x, y] = at(a), [x0, y0] = at(a - e), [x1, y1] = at(a + e);
    const l = Math.hypot(x1 - x0, y1 - y0);
    return { x, y, nx: (y1 - y0) / l, ny: (x0 - x1) / l };
  });
}

export const offset = (outline, d) => outline.map((p) => ({ ...p, x: p.x + p.nx * d, y: p.y + p.ny * d }));
export const move = (outline, dx, dy) => outline.map((p) => ({ ...p, x: p.x + dx, y: p.y + dy }));

// ---------- profile paths ----------

export class Path {
  constructor(d, z) { this.d = d; this.z = z; this.pts = []; }
  get length() { return this.pts.reduce((s, p, i, a) => (i ? s + Math.hypot(p.d - a[i - 1].d, p.z - a[i - 1].z) : 0), 0); }
  add(d, z, nd, nz) {
    const q = this.pts.at(-1);
    // a repeated point is kept only if its normal differs: that is a real hard edge
    if (!q || Math.hypot(q.d - d, q.z - z) > 1e-6 || q.nd * nd + q.nz * nz < 0.9999) this.pts.push({ d, z, nd, nz });
    this.d = d; this.z = z;
    return this;
  }
  line(d, z) {
    const dd = d - this.d, dz = z - this.z, l = Math.hypot(dd, dz);
    if (l < 1e-9) return this;
    return this.add(this.d, this.z, dz / l, -dd / l).add(d, z, dz / l, -dd / l);
  }
  // Quarter ellipse. start 'z': leaves along the z axis and arrives along d; start 'd': the reverse.
  arc(start, d, z, n = 6) {
    if (d === this.d && z === this.z) return this;
    const d0 = this.d, z0 = this.z, D = d - d0, Z = z - z0;
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI / 2, s = Math.sin(t), c = Math.cos(t);
      const [pd, pz, td, tz] = start === 'z' ? [D * (1 - c), Z * s, D * s, Z * c] : [D * s, Z * (1 - c), D * c, Z * s];
      const l = Math.hypot(td, tz);
      this.add(d0 + pd, z0 + pz, tz / l, -td / l);
    }
    return this;
  }
  // Free curve f(t) -> [d, z], t = 0..1.
  curve(f, n) {
    const e = 1e-4;
    for (let i = 0; i <= n; i++) {
      const t = i / n, [d, z] = f(t), [d0, z0] = f(t - e), [d1, z1] = f(t + e), l = Math.hypot(d1 - d0, z1 - z0);
      this.add(d, z, (z1 - z0) / l, (d0 - d1) / l);
    }
    return this;
  }
}

// ---------- flat faces with holes (ear clipping) ----------

const cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
const loopArea = (l) => l.reduce((s, p, i) => { const q = l[(i + 1) % l.length]; return s + (p.x * q.y - q.x * p.y) / 2; }, 0);

// outer CCW, holes CCW (reversed here). Returns triangles as point triples.
function triangulate(outer, holes) {
  const clean = (l) => l.filter((p, i) => { const q = l[(i + l.length - 1) % l.length]; return Math.hypot(p.x - q.x, p.y - q.y) > 1e-7; });
  let loop = clean(outer);
  const cut = holes.map((h) => clean(h).reverse());
  const area = loopArea(loop) + cut.reduce((s, h) => s + loopArea(h), 0);
  // join every hole to the outside with a bridge, rightmost hole first
  const right = (h) => h.reduce((m, p, i) => (p.x > h[m].x ? i : m), 0);
  cut.sort((a, b) => b[right(b)].x - a[right(a)].x);
  for (const h of cut) {
    const mi = right(h), M = h[mi];
    let best = Infinity, at = -1, hit = null;
    loop.forEach((p, i) => {
      const q = loop[(i + 1) % loop.length];
      if (p.y <= M.y && q.y >= M.y && p.y !== q.y) {
        const x = p.x + (M.y - p.y) / (q.y - p.y) * (q.x - p.x);
        if (x >= M.x && x < best) { best = x; hit = { x, y: M.y }; at = p.x > q.x ? i : (i + 1) % loop.length; }
      }
    });
    if (at < 0) throw new Error('hole outside its face');
    // a corner of the loop inside triangle (M, hit, P) would block the bridge: take the one closest to the ray
    const P = loop[at];
    let tan = Infinity;
    const [A, B, C] = cross(M, hit, P) > 0 ? [M, hit, P] : [M, P, hit];
    loop.forEach((p, i) => {
      if (p.x <= M.x || p === P) return;
      if (cross(A, B, p) < 0 || cross(B, C, p) < 0 || cross(C, A, p) < 0) return;
      const prev = loop[(i + loop.length - 1) % loop.length], next = loop[(i + 1) % loop.length];
      if (cross(prev, p, next) > 0) return;
      const t = Math.abs(p.y - M.y) / (p.x - M.x);
      if (t < tan) { tan = t; at = i; }
    });
    loop = [...loop.slice(0, at + 1), ...h.slice(mi), ...h.slice(0, mi + 1), ...loop.slice(at)];
  }
  const n = loop.length, prev = loop.map((_, i) => (i + n - 1) % n), next = loop.map((_, i) => (i + 1) % n), tris = [];
  const isEar = (b) => {
    const A = loop[prev[b]], B = loop[b], C = loop[next[b]];
    if (cross(A, B, C) <= 1e-12) return false;
    for (let i = next[next[b]]; i !== prev[b]; i = next[i]) {
      const p = loop[i];
      if (cross(A, B, p) < 0 || cross(B, C, p) < 0 || cross(C, A, p) < 0) continue;
      if ((p.x === A.x && p.y === A.y) || (p.x === B.x && p.y === B.y) || (p.x === C.x && p.y === C.y)) continue;
      if (cross(loop[prev[i]], p, loop[next[i]]) <= 0) return false; // only inward corners can block an ear
    }
    return true;
  };
  let left = n, i = 0, tried = 0, got = 0;
  while (left > 2 && tried <= left) {
    if (isEar(i)) {
      const t = [loop[prev[i]], loop[i], loop[next[i]]];
      tris.push(t); got += cross(...t) / 2;
      next[prev[i]] = next[i]; prev[next[i]] = prev[i];
      i = next[next[i]]; left--; tried = 0;
    } else { i = next[i]; tried++; }
  }
  if (Math.abs(got - area) > 1e-5 * area) throw new Error(`face not filled: ${got} of ${area} mm2`);
  return fatten(tris);
}

// Ear clipping leaves needle-thin triangles, which sparkle and are slow to draw. Flip shared edges until every
// triangle is as fat as the points allow (Delaunay).
function fatten(tris) {
  const pts = [...new Set(tris.flat())], num = new Map(pts.map((p, i) => [p, i])), N = pts.length;
  const T = tris.map((t) => t.map((p) => num.get(p))), owner = new Map(), todo = [];
  const own = (t) => T[t].forEach((a, k) => { const b = T[t][(k + 1) % 3]; owner.set(a * N + b, t); todo.push(a, b); });
  T.forEach((_, t) => own(t));
  const inCircle = (a, b, c, d) => {
    const ax = a.x - d.x, ay = a.y - d.y, bx = b.x - d.x, by = b.y - d.y, cx = c.x - d.x, cy = c.y - d.y;
    const A = ax * ax + ay * ay, B = bx * bx + by * by, C = cx * cx + cy * cy;
    return A * (bx * cy - cx * by) - B * (ax * cy - cx * ay) + C * (ax * by - bx * ay) > 1e-9 * (A + B + C) ** 2;
  };
  for (let guard = 200 * T.length; todo.length && guard; guard--) {
    const b = todo.pop(), a = todo.pop(), t = owner.get(a * N + b), u = owner.get(b * N + a);
    if (t === undefined || u === undefined) continue; // outline edges stay
    const c = T[t].find((v) => v !== a && v !== b), d = T[u].find((v) => v !== a && v !== b);
    const [A, B, C, D] = [a, b, c, d].map((v) => pts[v]);
    if (cross(A, D, C) <= 1e-9 || cross(D, B, C) <= 1e-9 || !inCircle(A, B, C, D)) continue;
    owner.delete(a * N + b); owner.delete(b * N + a);
    T[t] = [a, d, c]; T[u] = [d, b, c];
    own(t); own(u);
  }
  return T.map((t) => t.map((v) => pts[v]));
}

// ---------- mesh ----------

const tileUV = (a, b) => [a / UV_TILE_MM, b / UV_TILE_MM];

export class Mesh {
  constructor() {
    this.p = []; this.n = []; this.t = []; this.i = [];
    this.setBasis();
  }
  // Work in a turned coordinate system: o = origin, x/y/z = right-handed unit axes.
  setBasis(o = [0, 0, 0], x = [1, 0, 0], y = [0, 1, 0], z = [0, 0, 1]) { this.b = [o, x, y, z]; return this; }

  vert(x, y, z, nx, ny, nz, uv) {
    const [o, X, Y, Z] = this.b;
    for (let k = 0; k < 3; k++) {
      this.p.push(o[k] + X[k] * x + Y[k] * y + Z[k] * z);
      this.n.push(X[k] * nx + Y[k] * ny + Z[k] * nz);
    }
    this.t.push(uv[0], uv[1]);
    return this.p.length / 3 - 1;
  }
  tri(a, b, c) {
    const same = (i, j) => Math.abs(this.p[3 * i] - this.p[3 * j]) + Math.abs(this.p[3 * i + 1] - this.p[3 * j + 1]) + Math.abs(this.p[3 * i + 2] - this.p[3 * j + 2]) < 1e-7;
    if (!same(a, b) && !same(b, c) && !same(c, a)) this.i.push(a, b, c);
  }

  // Sweep a Path around an outline. uv(x, y, s, v): s = mm along the outline, v = mm along the path.
  loft(outline, path, { open = false, uv = (x, y, s, v) => tileUV(s, v), s0 = 0 } = {}) {
    const pts = path.pts, cols = open ? outline.length : outline.length + 1;
    const base = this.p.length / 3, rows = pts.length;
    let s = s0;
    for (let i = 0; i < cols; i++) {
      const o = outline[i % outline.length];
      if (i) { const q = outline[i - 1]; s += Math.hypot(o.x - q.x, o.y - q.y); }
      let v = 0;
      pts.forEach((a, j) => {
        if (j) v += Math.hypot(a.d - pts[j - 1].d, a.z - pts[j - 1].z);
        const x = o.x + o.nx * a.d, y = o.y + o.ny * a.d;
        this.vert(x, y, a.z, o.nx * a.nd, o.ny * a.nd, a.nz, uv(x, y, s, v));
      });
    }
    for (let i = 0; i + 1 < cols; i++) for (let j = 0; j + 1 < rows; j++) {
      if (Math.hypot(pts[j + 1].d - pts[j].d, pts[j + 1].z - pts[j].z) < 1e-9) continue; // hard edge, no strip
      const a = base + i * rows + j, b = a + rows;
      this.tri(a, b, b + 1); this.tri(a, b + 1, a + 1);
    }
    return this;
  }

  // Flat face at height z. up = faces +z.
  cap(outer, holes, z, up = true, uv = tileUV) {
    const ids = new Map();
    const id = (p) => { if (!ids.has(p)) ids.set(p, this.vert(p.x, p.y, z, 0, 0, up ? 1 : -1, uv(p.x, p.y))); return ids.get(p); };
    for (const [a, b, c] of triangulate(outer, holes)) up ? this.tri(id(a), id(b), id(c)) : this.tri(id(a), id(c), id(b));
    return this;
  }

  // Plate from z0 to z1 with rounded edges (radius e; 0 = printed layer: its buried
  // edge is shaded like its face, otherwise seam pixels that land on the edge mirror the light and sparkle) and optional through holes.
  slab(outer, z0, z1, e, { holes = [], uv, seg = 3 } = {}) {
    const lo = uv && { uv: (x, y) => uv(x, y) };
    const soft = (p) => { if (!e) for (const q of p.pts) { q.nd = 0; q.nz = 1; } return p; };
    this.loft(outer, soft(new Path(-e, z0).arc('d', 0, z0 + e, seg).line(0, z1 - e).arc('z', -e, z1, seg)), lo);
    for (const h of holes) this.loft(h, soft(new Path(e, z1).arc('d', 0, z1 - e, seg).line(0, z0 + e).arc('z', e, z0, seg)), lo);
    const rim = offset(outer, -e), rims = holes.map((h) => offset(h, e));
    return this.cap(rim, rims, z1, true, uv).cap(rim, rims, z0, false, uv);
  }

  // Walls and floor of a hole sunk into a face at z = 0. The face itself must leave out offset(outline, e).
  pocket(outline, e, depth, floor = true, uv) {
    this.loft(outline, new Path(e, 0).arc('d', 0, -e, 4).line(0, -depth), { uv });
    return floor ? this.cap(outline, [], -depth, true, uv) : this;
  }

  // origin: point (mm, mesh space) that becomes the part's own zero. position: where that zero sits in the model (mm).
  part(name, material, { origin = [0, 0, 0], position = origin, rotation = [0, 0, 0] } = {}) {
    const positions = new Float32Array(this.p.length);
    for (let k = 0; k < positions.length; k++) positions[k] = (this.p[k] - origin[k % 3]) * MM;
    return {
      name, material, position: position.map((v) => v * MM), rotation, positions,
      normals: new Float32Array(this.n), uvs: new Float32Array(this.t), indices: new Uint32Array(this.i),
    };
  }
}
