// Sculpting kit for living things and cloth. A Field is a "distance to the surface" function made by blending simple
// shapes (negative inside, millimetres); mesh() turns it into a smooth, closed, evenly spaced skin of triangles.
// Everything here is in MILLIMETRES; toPart() converts to metres.

const MM = 0.001;
export const UV_TILE_MM = 64; // tiled materials: 1 UV unit = 64 mm (STYLE_GUIDE.md)

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const step = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }; // smooth; a > b runs backwards
export const bump = (v, c, w) => { const t = (v - c) / w; return Math.exp(-t * t); };
const smin = (a, b, k) => { const h = k - Math.abs(a - b); return h > 0 ? Math.min(a, b) - h * h / (4 * k) : Math.min(a, b); };

// ---------- vectors ----------
export const V = {
  add: (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: (a) => Math.hypot(a[0], a[1], a[2]),
  norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  mix: (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)],
};

// ---------- smooth noise, always the same (no Math.random: Joe is the same in every game) ----------
const hash = (x, y, z) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
export const random = (i, salt = 0) => hash(i, salt, 7919);
export function noise(x, y, z = 0) { // -1..1
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), s = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const u = s(x - X), v = s(y - Y), w = s(z - Z);
  const c = (i, j, k) => hash(X + i, Y + j, Z + k);
  const f = (k) => lerp(lerp(c(0, 0, k), c(1, 0, k), u), lerp(c(0, 1, k), c(1, 1, k), u), v);
  return 2 * lerp(f(0), f(1), w) - 1;
}
export const ridge = (x, y, z = 0) => { const n = 1 - Math.min(1, 1.6 * Math.abs(noise(x, y, z))); return n * n * (3 - 2 * n); }; // cloth fold: soft crest, wide valley

// ---------- shapes: (x, y, z) -> distance ----------
export const ball = (c, r) => (x, y, z) => Math.hypot(x - c[0], y - c[1], z - c[2]) - r;
export const egg = (c, r) => (x, y, z) => {
  x -= c[0]; y -= c[1]; z -= c[2];
  const a = Math.hypot(x / r[0], y / r[1], z / r[2]), b = Math.hypot(x / (r[0] * r[0]), y / (r[1] * r[1]), z / (r[2] * r[2]));
  return b < 1e-9 ? -Math.min(...r) : a * (a - 1) / b;
};
// Limb between two points, radius ra to rb
export const limb = (a, b, ra, rb = ra) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], q = 1 / (dx * dx + dy * dy + dz * dz);
  return (x, y, z) => {
    x -= a[0]; y -= a[1]; z -= a[2];
    const t = clamp((x * dx + y * dy + z * dz) * q);
    return Math.hypot(x - dx * t, y - dy * t, z - dz * t) - ra - (rb - ra) * t;
  };
};
// Limb through many points: pts = [x, y, z, r][]
export const vine = (pts) => {
  const s = pts.slice(1).map((b, i) => limb(pts[i], b, pts[i][3], b[3]));
  return (x, y, z) => { let d = 1e9; for (const f of s) d = Math.min(d, f(x, y, z)); return d; };
};
export const mirrored = (f) => (x, y, z) => f(Math.abs(x), y, z);
export const turned = (o, m, f) => (x, y, z) => { // m = rows of the local axes, o = local origin
  x -= o[0]; y -= o[1]; z -= o[2];
  return f(m[0][0] * x + m[0][1] * y + m[0][2] * z, m[1][0] * x + m[1][1] * y + m[1][2] * z, m[2][0] * x + m[2][1] * y + m[2][2] * z);
};
export const axes = (rx, ry, rz) => { // rows of the local axes after turning about x, then y, then z (radians)
  const spin = (v) => {
    let [x, y, z] = v, c = Math.cos(rx), s = Math.sin(rx); [y, z] = [y * c - z * s, y * s + z * c];
    c = Math.cos(ry); s = Math.sin(ry); [x, z] = [x * c + z * s, -x * s + z * c];
    c = Math.cos(rz); s = Math.sin(rz); [x, y] = [x * c - y * s, x * s + y * c];
    return [x, y, z];
  };
  return [spin([1, 0, 0]), spin([0, 1, 0]), spin([0, 0, 1])];
};

// Smooth curve through keys [t, v1, v2, ...] (t rising), as a fast table.
export function curve(keys) {
  const t0 = keys[0][0], t1 = keys.at(-1)[0], N = 512, w = keys[0].length - 1, tab = new Float64Array((N + 2) * w);
  const slope = (i, c) => {
    const a = keys[Math.max(0, i - 1)], b = keys[i], d = keys[Math.min(keys.length - 1, i + 1)];
    if (a === b || b === d) return 0;
    const l = (b[c] - a[c]) / (b[0] - a[0]), r = (d[c] - b[c]) / (d[0] - b[0]);
    return l * r <= 0 ? 0 : 2 * l * r / (l + r); // never overshoots
  };
  for (let n = 0; n <= N + 1; n++) {
    const t = t0 + (t1 - t0) * Math.min(n, N) / N;
    let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const a = keys[i], b = keys[i + 1], h = b[0] - a[0], s = (t - a[0]) / h;
    for (let c = 1; c <= w; c++) {
      const m0 = slope(i, c) * h, m1 = slope(i + 1, c) * h, s2 = s * s, s3 = s2 * s;
      tab[n * w + c - 1] = (2 * s3 - 3 * s2 + 1) * a[c] + (s3 - 2 * s2 + s) * m0 + (3 * s2 - 2 * s3) * b[c] + (s3 - s2) * m1;
    }
  }
  const at = (t, c) => { const f = clamp((t - t0) / (t1 - t0)) * N, i = f | 0; const a = tab[i * w + c]; return a + (tab[(i + 1) * w + c] - a) * (f - i); };
  return Object.assign(at, { t0, t1 });
}
// Body section swept along y. keys: [y, centre x, centre z, half width, depth in front, depth behind, squareness (2 = oval)]
export function trunk(keys, cap = 12) {
  const k = curve(keys);
  const f = (x, y, z) => {
    x -= k(y, 0); z -= k(y, 1);
    const r = Math.hypot(x, z) + 1e-6, n = k(y, 5), rz = z > 0 ? k(y, 3) : k(y, 4);
    const q = n === 2 ? Math.hypot(x / k(y, 2), z / rz) : (Math.abs(x / k(y, 2)) ** n + Math.abs(z / rz) ** n) ** (1 / n);
    const d = r - r / q, e = Math.max(k.t0 - y, y - k.t1);
    return -smin(-d, -e, cap);
  };
  return Object.assign(f, { curve: k });
}

// ---------- the field ----------
const ADD = 0, CUT = 1, CLIP = 2, PUFF = 3;
export class Field {
  constructor(ops = [], slack = 0) { this.ops = ops; this.slack = slack; }
  add(f, k = 4) { this.ops.push({ t: ADD, f, k }); return this; }
  cut(f, k = 2) { this.ops.push({ t: CUT, f, k }); return this; }
  clip(f, k = 2) { this.ops.push({ t: CLIP, f, k }); return this; } // keep only the inside of f
  puff(f, most = 3) { this.ops.push({ t: PUFF, f, k: 0 }); this.slack += most; return this; } // push the surface out by f(x, y, z) mm
  at(x, y, z) {
    let d = 1e4;
    for (const o of this.ops) {
      const v = o.f.ops ? o.f.at(x, y, z) : o.f(x, y, z);
      if (o.t === ADD) d = smin(d, v, o.k);
      else if (o.t === CUT) d = -smin(-d, v, o.k);
      else if (o.t === CLIP) d = -smin(-d, -v, o.k);
      else d -= v;
    }
    return d;
  }
  // The same field with everything too far away to matter inside a ball of radius r left out.
  near(x, y, z, r) {
    const ops = [];
    for (const o of this.ops) {
      if (o.t !== PUFF) {
        const v = o.f.ops ? o.f.at(x, y, z) : o.f(x, y, z), far = 1.4 * (2 * r + o.k + this.slack);
        if (o.t === CLIP ? v < -far : v > far) continue;
      }
      ops.push(o.f.ops ? { ...o, f: o.f.near(x, y, z, r) } : o);
    }
    return new Field(ops, this.slack);
  }
  normal(x, y, z, e = 0.35) {
    const a = this.at(x + e, y - e, z - e), b = this.at(x - e, y - e, z + e), c = this.at(x - e, y + e, z - e), d = this.at(x + e, y + e, z + e);
    return [a - b - c + d, c - a - b + d, b - a - c + d].map((v) => v / (4 * e));
  }
  // Closest surface point, near enough for points that start within a few mm
  snap(p, tries = 4) {
    for (let i = 0; i < tries; i++) {
      const g = this.normal(...p), l2 = V.dot(g, g) || 1;
      p = V.add(p, g, -this.at(...p) / l2);
    }
    return p;
  }
  // First crossing from outside when walking from `from` towards `to`
  hit(from, to) {
    const dir = V.sub(to, from), L = V.len(dir), n = Math.ceil(L / 3);
    let a = 0;
    for (let i = 1; i <= n; i++) {
      if (this.at(...V.add(from, dir, i / n)) < 0) {
        let lo = a, hi = i / n;
        for (let j = 0; j < 12; j++) { const m = (lo + hi) / 2; if (this.at(...V.add(from, dir, m)) < 0) hi = m; else lo = m; }
        return V.add(from, dir, hi);
      }
      a = i / n;
    }
    throw new Error(`no surface between ${from} and ${to}`);
  }
}

// Grid lines from stops [position, cell size][]; the size blends between stops.
export function lines(...stops) {
  const out = [stops[0][0]], end = stops.at(-1)[0];
  while (out.at(-1) < end) {
    const p = out.at(-1);
    let i = 0; while (i < stops.length - 2 && p >= stops[i + 1][0]) i++;
    const [a, sa] = stops[i], [b, sb] = stops[i + 1];
    out.push(p + lerp(sa, sb, clamp((p - a) / (b - a))));
  }
  return out;
}

// Smooth skin of a field on a grid ("surface nets", then slid along the surface until evenly spaced).
export function mesh(field, xs, ys, zs, { relax = 3 } = {}) {
  const nx = xs.length, ny = ys.length, nz = zs.length, B = 8;
  const val = new Float32Array(nx * ny * nz).fill(NaN), id = (i, j, k) => i + nx * (j + ny * k);
  const blocks = [];
  for (let bk = 0; bk < nz - 1; bk += B) for (let bj = 0; bj < ny - 1; bj += B) for (let bi = 0; bi < nx - 1; bi += B) {
    const ei = Math.min(bi + B, nx - 1), ej = Math.min(bj + B, ny - 1), ek = Math.min(bk + B, nz - 1);
    const c = [(xs[bi] + xs[ei]) / 2, (ys[bj] + ys[ej]) / 2, (zs[bk] + zs[ek]) / 2];
    const r = Math.hypot(xs[ei] - xs[bi], ys[ej] - ys[bj], zs[ek] - zs[bk]) / 2, d = field.at(...c);
    const skip = Math.abs(d) > 1.5 * r + field.slack, f = skip ? null : field.near(...c, r);
    for (let k = bk; k <= ek; k++) for (let j = bj; j <= ej; j++) for (let i = bi; i <= ei; i++) {
      const n = id(i, j, k);
      if (Number.isNaN(val[n])) val[n] = skip ? Math.sign(d) * 1e3 : f.at(xs[i], ys[j], zs[k]);
    }
    if (!skip) blocks.push([bi, bj, bk, ei, ej, ek, f]);
  }
  const cell = new Int32Array(val.length).fill(-1), P = [], F = [], S = [];
  const EDGES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (const [bi, bj, bk, ei, ej, ek, f] of blocks) for (let k = bk; k < ek; k++) for (let j = bj; j < ej; j++) for (let i = bi; i < ei; i++) {
    const v = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => val[id(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]);
    let x = 0, y = 0, z = 0, n = 0;
    for (const [a, b] of EDGES) if (v[a] < 0 !== v[b] < 0) {
      const t = clamp(v[a] / (v[a] - v[b]));
      x += lerp(xs[i + (a & 1)], xs[i + (b & 1)], t); y += lerp(ys[j + (a >> 1 & 1)], ys[j + (b >> 1 & 1)], t); z += lerp(zs[k + (a >> 2)], zs[k + (b >> 2)], t); n++;
    }
    if (!n) continue;
    cell[id(i, j, k)] = P.length; P.push([x / n, y / n, z / n]); F.push(f);
    S.push(Math.max(xs[i + 1] - xs[i], ys[j + 1] - ys[j], zs[k + 1] - zs[k]));
  }
  const quads = [];
  for (const [bi, bj, bk, ei, ej, ek] of blocks) for (let k = bk; k < ek; k++) for (let j = bj; j < ej; j++) for (let i = bi; i < ei; i++) {
    if (cell[id(i, j, k)] < 0) continue;
    const s = val[id(i, j, k)] < 0;
    const quad = (o, a, b, c, d) => { const q = [a, b, c, d].map((n) => cell[n]); if (q.includes(-1)) return; quads.push(o ? q : q.reverse()); };
    if (j && k && s !== val[id(i + 1, j, k)] < 0) quad(s, id(i, j - 1, k - 1), id(i, j, k - 1), id(i, j, k), id(i, j - 1, k));
    if (i && k && s !== val[id(i, j + 1, k)] < 0) quad(s, id(i - 1, j, k - 1), id(i - 1, j, k), id(i, j, k), id(i, j, k - 1));
    if (i && j && s !== val[id(i, j, k + 1)] < 0) quad(s, id(i - 1, j - 1, k), id(i, j - 1, k), id(i, j, k), id(i - 1, j, k));
  }
  const pull = (p, f, most) => {
    const g = f.normal(...p), m = -f.at(...p) / Math.max(0.2, V.dot(g, g)), l = Math.abs(m) * V.len(g);
    return V.add(p, g, l > most ? m * most / l : m);
  };
  for (let n = 0; n < P.length; n++) P[n] = pull(P[n], F[n], S[n] * 0.7);
  for (let r = 0; r < relax; r++) {
    const sum = P.map(() => [0, 0, 0, 0]);
    for (const q of quads) for (let e = 0; e < 4; e++) {
      const a = sum[q[e]], p = P[q[(e + 1) % 4]]; a[0] += p[0]; a[1] += p[1]; a[2] += p[2]; a[3]++;
    }
    for (let n = 0; n < P.length; n++) if (sum[n][3]) P[n] = pull(V.mix(P[n], V.mul(sum[n], 1 / sum[n][3]), 0.6), F[n], S[n] * 0.7);
  }
  for (let n = 0; n < P.length; n++) P[n] = pull(P[n], F[n], S[n] * 0.5);
  const N = P.map((p, n) => V.norm(F[n].normal(...p)));
  const T = [];
  for (const [a, b, c, d] of quads) { // split along the diagonal that follows the surface better
    if (V.dot(N[a], N[c]) + 1e-4 * (V.len(V.sub(P[b], P[d])) > V.len(V.sub(P[a], P[c])) ? 1 : -1) >= V.dot(N[b], N[d])) T.push([a, b, c], [a, c, d]);
    else T.push([a, b, d], [b, c, d]);
  }
  return { P, N, T };
}

// Take away triangles where the surface is nearly flat, until `keep` are left. Corners never move (each merge keeps one
// of its two ends), so their exact normals stay right.
// tint: the colours that will be painted on, so their edges keep enough corners too.
export function thin({ P, N, T }, keep, tint) {
  const C = tint && P.map((p, i) => tint(p, N[i]));
  const Qs = P.map(() => new Float64Array(10)), tris = T.map((t) => [...t]), of = P.map(() => new Set()), alive = P.map(() => true);
  const face = (t, swap = -1, by = -1) => { const [a, b, c] = t.map((i) => P[i === swap ? by : i]); return V.cross(V.sub(b, a), V.sub(c, a)); };
  tris.forEach((t, i) => {
    const c = face(t), area = V.len(c), n = V.norm(c), d = -V.dot(n, P[t[0]]), v = [...n, d];
    for (const k of t) { of[k].add(i); let m = 0; for (let x = 0; x < 4; x++) for (let y = x; y < 4; y++) Qs[k][m++] += area * v[x] * v[y]; }
  });
  const err = (q, [x, y, z]) => q[0] * x * x + 2 * q[1] * x * y + 2 * q[2] * x * z + 2 * q[3] * x + q[4] * y * y + 2 * q[5] * y * z + 2 * q[6] * y + q[7] * z * z + 2 * q[8] * z + q[9];
  const heap = [], up = (i) => { while (i && heap[i][0] < heap[(i - 1) >> 1][0]) { const j = (i - 1) >> 1; [heap[i], heap[j]] = [heap[j], heap[i]]; i = j; } };
  const pop = () => {
    const top = heap[0], last = heap.pop(); if (!heap.length) return top;
    heap[0] = last; let i = 0;
    for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && heap[c][0] < heap[m][0]) m = c; if (m === i) return top; [heap[i], heap[m]] = [heap[m], heap[i]]; i = m; }
  };
  const stamp = new Int32Array(P.length);
  const offer = (a, b) => { // b disappears into a
    const l = V.len(V.sub(P[a], P[b])), cost = Math.max(0, err(Qs[a], P[a]) + err(Qs[b], P[a])) + 0.12 * l * l * l * l * (1 - V.dot(N[a], N[b])) + 1e-7 * l ** 4 + (C ? 0.25 * l * l * ((C[a][0] - C[b][0]) ** 2 + (C[a][1] - C[b][1]) ** 2 + (C[a][2] - C[b][2]) ** 2) : 0);
    heap.push([cost, a, b, stamp[a], stamp[b]]); up(heap.length - 1);
  };
  const around = (v) => { const s = new Set(); for (const t of of[v]) for (const k of tris[t]) if (k !== v) s.add(k); return s; };
  P.forEach((_, v) => { for (const k of around(v)) offer(v, k); });
  let left = tris.length;
  while (left > keep && heap.length) {
    const [, a, b, sa, sb] = pop();
    if (!alive[a] || !alive[b] || stamp[a] !== sa || stamp[b] !== sb) continue;
    const na = around(a); let shared = 0; for (const k of around(b)) if (na.has(k)) shared++;
    if (shared !== 2) continue; // would pinch the surface
    const bad = [...of[b]].some((t) => {
      if (tris[t].includes(a)) return false;
      const n = face(tris[t], b, a), l = V.len(n), long = Math.max(...tris[t].map((k, i) => V.len(V.sub(P[k === b ? a : k], P[tris[t][(i + 1) % 3] === b ? a : tris[t][(i + 1) % 3]]))));
      return l < 0.12 * long * long || tris[t].some((k) => V.dot(n, N[k === b ? a : k]) < 0.35 * l);
    });
    if (bad) continue;
    for (const t of of[b]) {
      if (tris[t].includes(a)) { for (const k of tris[t]) if (k !== b) of[k].delete(t); tris[t] = null; left--; } else { tris[t] = tris[t].map((k) => (k === b ? a : k)); of[a].add(t); }
    }
    alive[b] = false; of[b].clear(); for (let i = 0; i < 10; i++) Qs[a][i] += Qs[b][i];
    stamp[a]++; for (const k of around(a)) { offer(a, k); offer(k, a); }
  }
  const id = new Map(), out = { P: [], N: [], T: [] };
  for (const t of tris) if (t) out.T.push(t.map((k) => { if (!id.has(k)) { id.set(k, out.P.length); out.P.push(P[k]); out.N.push(N[k]); } return id.get(k); }));
  return out;
}

// ---------- hand-placed surfaces ----------
// Sheet of cloth: at(u, v) -> middle point, thick mm, closed with rounded edges. loop = u wraps round.
export function sheet(at, nu, nv, thick, { loop = false } = {}) {
  const P = [], N = [], T = [], UV = [], e = 1e-3, cols = nu + 1;
  const normal = (u, v) => {
    const a = loop ? u - e : Math.max(0, u - e), b = loop ? u + e : Math.min(1, u + e), c = Math.max(0, v - e), d = Math.min(1, v + e);
    return V.norm(V.cross(V.sub(at(b, v), at(a, v)), V.sub(at(u, d), at(u, c))));
  };
  const h = thick / 2, mid = [], nor = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { mid.push(at(i / nu, j / nv)); nor.push(normal(i / nu, j / nv)); }
  // walk once around the section: front face, top edge, back face, bottom edge
  const ring = [];
  for (let j = 0; j <= nv; j++) ring.push([j, 1, 0]);
  for (const a of [0.75, 0.5, 0.25]) ring.push([nv, Math.cos((1 - a) * Math.PI), Math.sin((1 - a) * Math.PI)]);
  for (let j = nv; j >= 0; j--) ring.push([j, -1, 0]);
  for (const a of [0.75, 0.5, 0.25]) ring.push([0, -Math.cos((1 - a) * Math.PI), -Math.sin((1 - a) * Math.PI)]);
  const R = ring.length;
  for (let i = 0; i <= nu; i++) for (const [j, n, t] of ring) {
    const k = i * (nv + 1) + j, k2 = i * (nv + 1) + (j === 0 ? 1 : j - 1), out = V.mul(V.norm(V.sub(mid[k], mid[k2])), Math.abs(t));
    const dir = V.add(V.mul(nor[k], n), out);
    P.push(V.add(mid[k], dir, h)); N.push(V.norm(dir)); UV.push([i / nu, j / nv]);
  }
  for (let i = 0; i < nu; i++) for (let r = 0; r < R; r++) {
    const a = i * R + r, b = i * R + (r + 1) % R; T.push([a, a + R, b + R], [a, b + R, b]);
  }
  if (!loop) for (const [i, flip] of [[0, false], [nu, true]]) { // close the two ends
    const o = P.length;
    for (let r = 0; r < R; r++) { P.push(P[i * R + r]); UV.push(UV[i * R + r]); N.push(V.norm(V.sub(at(i ? 1 : 0, ring[r][0] / nv), at(i ? 1 - e : e, ring[r][0] / nv)))); }
    for (let j = 0; j < nv; j++) { const a = o + j, b = o + j + 1, c = o + 2 * nv + 3 - j, d = c + 1; T.push(...(flip ? [[a, c, b], [a, d, c]] : [[a, b, c], [a, c, d]])); }
  }
  return { P, N, T, UV };
}

// Round cord through points; r may be a function of t (0..1). flat < 1 squashes it along `up`.
export function cord(pts, r, { sides = 8, flat = 1, up = [0, 1, 0], close = true } = {}) {
  const P = [], N = [], T = [], UV = [], n = pts.length;
  let run = 0;
  pts.forEach((p, i) => {
    const t = V.norm(V.sub(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)])), hint = typeof up === 'function' ? up(p, i) : up;
    const side = V.norm(V.cross(hint, t)), top = V.cross(t, side), q = typeof r === 'function' ? r(i / (n - 1)) : r;
    if (i) run += V.len(V.sub(p, pts[i - 1]));
    for (let k = 0; k <= sides; k++) {
      const a = -k / sides * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a);
      P.push(V.add(V.add(p, side, q * c), top, q * flat * s)); N.push(V.norm(V.add(V.mul(side, c * flat), top, s))); UV.push([k / sides, run / UV_TILE_MM]);
    }
  });
  const w = sides + 1;
  for (let i = 0; i + 1 < n; i++) for (let k = 0; k < sides; k++) { const a = i * w + k; T.push([a, a + w + 1, a + 1], [a, a + w, a + w + 1]); }
  if (close) for (const [i, flip] of [[0, false], [n - 1, true]]) {
    const o = P.length, t = V.norm(V.sub(pts[flip ? n - 1 : 0], pts[flip ? n - 2 : 1]));
    P.push(pts[i]); N.push(t); UV.push([0.5, flip ? run / UV_TILE_MM : 0]);
    for (let k = 0; k <= sides; k++) { P.push(P[i * w + k]); N.push(t); UV.push(UV[i * w + k]); }
    for (let k = 0; k < sides; k++) T.push(flip ? [o, o + 2 + k, o + 1 + k] : [o, o + 1 + k, o + 2 + k]);
  }
  return { P, N, T, UV };
}

// Solid turned on a lathe: profile = [radius, height][], placed at o with height along dir.
export function lathe(profile, seg, o = [0, 0, 0], dir = [0, 1, 0], side = null) {
  const P = [], N = [], T = [], UV = [], x = V.norm(side ? V.sub(side, V.mul(dir, V.dot(side, dir))) : V.cross(Math.abs(dir[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], dir)), y = V.cross(dir, x);
  const m = profile.length, most = Math.max(...profile.map((p) => p[0]));
  for (let i = 0; i <= seg; i++) {
    const a = i / seg * 2 * Math.PI, out = V.add(V.mul(x, Math.cos(a)), y, Math.sin(a));
    profile.forEach(([r, h], j) => {
      const p = profile[Math.max(0, j - 1)], q = profile[Math.min(m - 1, j + 1)];
      P.push(V.add(V.add(o, out, r), dir, h)); N.push(r < 1e-6 ? V.mul(dir, j ? 1 : -1) : V.norm(V.add(V.mul(out, q[1] - p[1]), dir, p[0] - q[0])));
      UV.push([0.5 + r / most / 2 * Math.cos(a), 0.5 + r / most / 2 * Math.sin(a)]);
    });
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j + 1 < m; j++) {
    const a = i * m + j, b = a + m;
    if (profile[j][0] > 1e-6) T.push([a, b, b + 1]);
    if (profile[j + 1][0] > 1e-6) T.push([a, b + 1, a + 1]);
  }
  return { P, N, T, UV };
}

export const joined = (list) => {
  const out = { P: [], N: [], T: [], UV: [] };
  for (const g of list) { const o = out.P.length; for (const k of ['P', 'N', 'UV']) for (const v of g[k]) out[k].push(v); for (const t of g.T) out.T.push(t.map((i) => i + o)); }
  return out;
};
export const mirrorX = (g) => ({ ...g, P: g.P.map(([x, y, z]) => [-x, y, z]), N: g.N.map(([x, y, z]) => [-x, y, z]), T: g.T.map(([a, b, c]) => [a, c, b]) });

// Wrap a skin in texture charts. pick(p, n) -> chart; chart = { angle(p), uv(p, angle) }: angle in radians, or
// chart = { uv(p, 0) } for a flat one. Corners are copied where the texture is cut, so no triangle smears across a cut.
export function unwrap(g, pick) {
  const P = [], N = [], T = [], UV = [], seen = new Map(), from = [], charts = g.P.map((p, i) => pick(p, g.N[i]));
  for (const t of g.T) {
    const c = charts[t[0]] === charts[t[1]] || charts[t[0]] === charts[t[2]] ? charts[t[0]] : charts[t[1]];
    const a0 = c.angle ? c.angle(g.P[t[0]]) : 0;
    T.push(t.map((i) => {
      let a = c.angle ? c.angle(g.P[i]) : 0;
      if (a - a0 > Math.PI) a -= 2 * Math.PI; else if (a0 - a > Math.PI) a += 2 * Math.PI;
      const uv = c.uv(g.P[i], a), key = `${i},${Math.round(uv[0] * 1e4)},${Math.round(uv[1] * 1e4)}`;
      if (!seen.has(key)) { seen.set(key, P.length); P.push(g.P[i]); N.push(g.N[i]); UV.push(uv); from.push(i); }
      return seen.get(key);
    }));
  }
  // the first corner of a triangle fixes the turn, so shift whole charts that drifted by one turn is not needed: tiles repeat
  return { P, N, T, UV, from };
}

// Soft shadow in folds and hollows: 1 = open, lower = tucked in. size = mm looked outwards.
export const tucked = (F, p, n, size = 12, most = 0.55) => {
  let s = 0, w = 0;
  for (const k of [0.2, 0.5, 1]) { const h = size * k, d = F.at(p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h); s += clamp(1 - d / h) / k ** 0.5; w += 1 / k ** 0.5; }
  return 1 - most * s / w;
};

// Everything the renderer needs for one skinned part (format: FORMAT.md).
// weigh(p) -> { boneIndex: weight }, tint(p, n) -> [r, g, b] multiplier.
export function toPart(name, material, g, weigh, tint) {
  const n = g.P.length, positions = new Float32Array(3 * n), normals = new Float32Array(3 * n), uvs = new Float32Array(2 * n);
  const skinIndices = new Uint16Array(4 * n), skinWeights = new Float32Array(4 * n), colors = tint && new Float32Array(3 * n);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) { positions[3 * i + k] = g.P[i][k] * MM; normals[3 * i + k] = g.N[i][k]; }
    uvs.set(g.UV[i], 2 * i);
    if (tint) colors.set(tint(g.P[i], g.N[i]).map((v) => clamp(v, 0, 1.9)), 3 * i);
    const w = Object.entries(weigh(g.P[i], g.N[i])).filter((e) => e[1] > 1e-4).sort((a, b) => b[1] - a[1]).slice(0, 4), s = w.reduce((t, e) => t + e[1], 0);
    w.forEach(([b, v], k) => { skinIndices[4 * i + k] = +b; skinWeights[4 * i + k] = v / s; });
  }
  const indices = new Uint32Array(g.T.filter((t) => { // drop triangles that collapsed to a line
    const [a, b, c] = t.map((i) => g.P[i]); return V.len(V.cross(V.sub(b, a), V.sub(c, a))) > 1e-5;
  }).flat());
  return { name, material, positions, normals, uvs, indices, position: [0, 0, 0], rotation: [0, 0, 0], skinIndices, skinWeights, ...(tint && { colors }) };
}
