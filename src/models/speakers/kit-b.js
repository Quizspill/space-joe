// Shared building kit for the speakers of audio gear modeller B (on top of ../geometry.js). Millimetres; local +z = "out".
// Everything returns closed surfaces with real thickness. Materials used by these speakers: MATERIALS below.
import { UV_TILE_MM, Mesh, Path, circle, polar, offset } from '../geometry.js';

/** New material ids: what each one is and how it wears. The PBR agents texture them. */
export const MATERIALS = {
  speaker_grille_fabric: 'Rough woven polyester cloth, about 0.6 mm threads, over and under weave in the normal map, takes the part tint. Wear: fluff and pulled threads on corners, dust in the weave, stains.',
  webbing: 'Tight nylon strap weave, black. Wear: fuzzy edges, shiny where it was gripped.',
  thread_nylon: 'Single light grey sewing or cloth thread, slightly shiny.',
  glue_residue: 'Yellowed film of old double-sided tape or contact glue, torn and dusty at the edges.',
  speaker_grille_steel_far: 'The punched steel mesh as a plain skin, for the lighter shelf version only: dark holes 1.4 mm wide, centred at (0, 0) and (2, 1) mm of a cell of 4 x 2 mm, in the colour, normal and occlusion maps; plain metal in between. Must match speaker_grille_steel in colour and wear.',
  speaker_grille_steel: 'Punched steel sheet, powder-coated, takes the part tint. Wear: bright steel at chipped hole edges and on the rolled rim where bags and pry tools rub; grey dust in the holes.',
  silicone_band: 'Soft matte silicone rubber skin, takes the part tint. Wear: shiny patches where fingers hold it, lint and dust stuck to it, greyish scuffs on the lower edge.',
  abs_shell: 'Moulded ABS case plastic, fine spark-eroded grain, takes the part tint. Wear: hairline scratches, white stress marks beside screw posts and clips.',
  rubber_black: 'Black moulded rubber (feet, plugs, gaskets, port doors). Wear: dusty, slightly polished where it touches the table.',
  speaker_cone_paper: 'Pressed black paper cone, faint fibres and concentric press marks. Wear: grey dust, a lighter ring from handling.',
  speaker_cone_scorched: 'The same paper after the voice coil burnt: brown to black scorch spreading from the middle, curled fibres.',
  speaker_surround_rubber: 'Thin satin rubber roll around the cone. Wear: dust in the valley, dry fine cracks on old ones.',
  speaker_basket_steel: 'Stamped, zinc-plated steel frame behind the cone, slightly yellow-blue sheen. Wear: dull white zinc bloom, finger marks.',
  magnet_ferrite: 'Dark grey ceramic magnet, matte, with small chipped edges and iron dust stuck to it.',
  spider_fabric: 'Tan resin-soaked cotton disc with ring-shaped folds that centres the voice coil. Wear: darkens with heat.',
  coil_copper: 'Lacquered copper wire winding, fine side-by-side turns. Burnt: brown-black lacquer.',
  solder_joint: 'Shiny tin solder with a flux halo. Wear: dull grey when old.',
  phenolic_board: 'Brown resin-paper terminal strip.',
  gasket_paper: 'Black pressed card ring glued over the edge of a driver.',
  screw_black: 'Black-zinc cross-head screw. Wear: silver at the edges of the cross where a driver slipped.',
  screw_rusted: 'The same screw after water: orange-brown rust, pitted, dark in the cross.',
  corrosion_crust: 'White to blue-green crystals that grow on wet contacts, powdery and lumpy.',
  lint_dirt: 'Grey-brown packed pocket lint with single fibres and sand grains.',
  sticky_grime: 'Dried sweet drink and skin dirt: dark amber film, glossy in the middle, dusty at the edge.',
  glue_hot: 'Hot-melt glue from an amateur repair: milky, half see-through, stringy.',
  foam_black: 'Open-cell black foam pad. Wear: flattened and crumbling.',
  light_pipe: 'Milky clear plastic light window; glows when its light is on.',
  speaker_label: 'Rating label with small print, UVs 0..1 over the label, v = 0 at the bottom. Text from names.js.',
};

/** Colour versions: a part's `tint` (sRGB hex) multiplies the base colour of its (neutral, near-white) material. */
export const TINTED = new Set(['speaker_grille_steel', 'speaker_grille_steel_far', 'silicone_band', 'abs_shell', 'speaker_grille_fabric']);

let coarse = 1;
/** Runs a build with every step k times longer: the lighter 'shelf' version comes from the same code as the full one. */
export function atDetail(k, build) { coarse = k; try { return build(); } finally { coarse = 1; } }
const fewer = (n, least) => (coarse === 1 ? n : Math.max(least, Math.round(n / coarse)));

const TAU = Math.PI * 2;
export const planar = (x, y) => [x / UV_TILE_MM, y / UV_TILE_MM];
/** Texture place for the unpunched parts of speaker_grille_steel_far: stays on the bare metal between two holes. */
export const plainSteel = (x, y) => [(2 + x * 0.002) / UV_TILE_MM, y * 0.002 / UV_TILE_MM];
export const FACE_UP = [-Math.PI / 2, 0, 0]; // local +z points up (+Y), local +y points away from the player (-Z)
/** Same place in model space for a point given in the "face up" local frame. */
export const up = ([x, y, z]) => [x, z, -y];

export const smooth01 = (t) => { const q = Math.min(1, Math.max(0, t)); return q * q * (3 - 2 * q); };
/** Smooth seeded wobble, about -1..1. */
export const wob = (a, b = 0, s = 0) => (Math.sin(a * 1.7 + s * 3.1 + 1.3 * Math.sin(b * 1.1 + s)) + Math.sin(b * 2.3 - a * 0.9 + s * 5.7) + Math.sin(a * 3.7 + b * 3.1 + s * 1.9) * 0.6) / 2.6;
export function random(seed) { // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- outlines ----------

/** Splits long straight edges so an outline can be bent around a curve. Also adds a point at every x in `breaks`. */
export function dense(outline, step, breaks = []) {
  const out = []; step *= coarse;
  outline.forEach((p, i) => {
    const q = outline[(i + 1) % outline.length], n = Math.max(1, Math.ceil(Math.hypot(q.x - p.x, q.y - p.y) / step - 1e-9));
    const ts = Array.from({ length: n }, (_, k) => k / n);
    for (const b of breaks) if ((p.x - b) * (q.x - b) < -1e-12) ts.push((b - p.x) / (q.x - p.x));
    ts.sort((a, b) => a - b);
    ts.forEach((t, k) => {
      if (k && t - ts[k - 1] < 1e-6) return;
      const nx = p.nx + (q.nx - p.nx) * t, ny = p.ny + (q.ny - p.ny) * t, l = Math.hypot(nx, ny) || 1;
      let x = p.x + (q.x - p.x) * t;
      for (const b of breaks) if (Math.abs(x - b) < 1e-9) x = b;
      out.push({ x, y: p.y + (q.y - p.y) * t, nx: nx / l, ny: ny / l });
    });
  });
  return out;
}

/** Closed outline from bare corner points (CCW), normals averaged. */
export function poly(pts) {
  return pts.map(([x, y], i) => {
    const [ax, ay] = pts[(i + pts.length - 1) % pts.length], [bx, by] = pts[(i + 1) % pts.length], l = Math.hypot(bx - ax, by - ay) || 1;
    return { x, y, nx: (by - ay) / l, ny: (ax - bx) / l };
  });
}

/** Outline of a stroke of width w along open points: rounded ends. */
export function stroke(pts, w, n = 6) {
  const r = w / 2, dir = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
  const out = [], side = (i, s) => out.push({ x: pts[i][0] + s * dir[i][1] * r, y: pts[i][1] - s * dir[i][0] * r, nx: s * dir[i][1], ny: -s * dir[i][0] });
  const end = (i, s) => { const a0 = Math.atan2(-s * dir[i][0], s * dir[i][1]); for (let k = 1; k < n; k++) { const a = a0 + k / n * Math.PI, c = Math.cos(a), q = Math.sin(a); out.push({ x: pts[i][0] + r * c, y: pts[i][1] + r * q, nx: c, ny: q }); } };
  for (let i = 0; i < pts.length; i++) side(i, 1);
  end(pts.length - 1, 1);
  for (let i = pts.length - 1; i >= 0; i--) side(i, -1);
  end(0, -1);
  return out;
}

/** Rounded rectangle by arc length: at(s) -> [x, y, nx, ny], counter-clockwise from the middle of the top. */
export function track(w, h, r) {
  const a = w / 2 - r, b = h / 2 - r, q = r * Math.PI / 2, len = 4 * (a + b) + 4 * q;
  const runs = [[a, 0, b + r, -1, 0], [q, -a, b, 1], [2 * b, -a - r, b, 0, -1], [q, -a, -b, 2], [2 * a, -a, -b - r, 1, 0], [q, a, -b, 3], [2 * b, a + r, -b, 0, 1], [q, a, b, 0], [a, a, b + r, -1, 0]];
  return {
    len,
    at(s) {
      s = ((s % len) + len) % len;
      for (const k of runs) {
        if (s <= k[0] + 1e-9) {
          if (k.length === 5) return [k[1] + k[3] * s, k[2] + k[4] * s, k[4], -k[3]];
          const t = (k[3] + s / (k[0] || 1)) * Math.PI / 2, c = Math.cos(t), d = Math.sin(t);
          return [k[1] + r * c, k[2] + r * d, c, d];
        }
        s -= k[0];
      }
      return [0, b + r, 0, 1];
    },
    outline(n) { return Array.from({ length: n }, (_, i) => { const [x, y, nx, ny] = this.at(i / n * len); return { x, y, nx, ny }; }); },
  };
}

export const arcPts = (r, a0, a1, n = 16, cx = 0, cy = 0) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });

/** Jagged open crack along a rough line: widest in the middle of its run, closed to a point at both ends. */
export function crack(points, width, seed, step = 1.1) {
  const rnd = random(seed), mid = [];
  points.forEach((p, i) => {
    if (!i) return void mid.push(p);
    const q = points[i - 1], l = Math.hypot(p[0] - q[0], p[1] - q[1]), n = Math.max(2, Math.round(l / step));
    for (let k = 1; k <= n; k++) { const j = k === n ? 0 : (rnd() - 0.5) * step * 0.75; mid.push([q[0] + (p[0] - q[0]) * k / n - (p[1] - q[1]) / l * j, q[1] + (p[1] - q[1]) * k / n + (p[0] - q[0]) / l * j]); }
  });
  const n = mid.length - 1, left = [], right = [];
  for (let i = 1; i < n; i++) {
    const [ax, ay] = mid[i - 1], [bx, by] = mid[i + 1], l = Math.hypot(bx - ax, by - ay), w = width * (0.35 + 0.65 * Math.sin(i / n * Math.PI)) * (0.8 + 0.4 * rnd()) / 2;
    right.push([mid[i][0] + (by - ay) / l * w, mid[i][1] - (bx - ax) / l * w]); left.push([mid[i][0] - (by - ay) / l * w, mid[i][1] + (bx - ax) / l * w]);
  }
  return poly([mid[0], ...right, mid[n], ...left.reverse()]);
}

// ---------- turned shapes ----------

/** Path from [radius, z] points. Soft bends stay smooth, corners sharper than 35 degrees get a fillet of size e. */
export function section(pts, { e = 0.15, closed = false, seg = 3 } = {}) {
  seg = fewer(seg, 1);
  const path = new Path(0, 0), n = pts.length, unit = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; };
  const put = (d, z, [tx, tz]) => { const l = Math.hypot(tx, tz); path.add(d, z, tz / l, -tx / l); };
  const corner = (i) => {
    const p = pts[i % n], first = !closed && i === 0, last = !closed && i === n - 1;
    const a = first ? null : unit(pts[(i + n - 1) % n], p), b = last ? null : unit(p, pts[(i + 1) % n]);
    if (!a || !b) return put(p[0], p[1], a ?? b);
    if (a[0] * b[0] + a[1] * b[1] > 0.82) return put(p[0], p[1], [a[0] + b[0], a[1] + b[1]]);
    const c = Math.min(p[2] ?? e, a[2] * 0.45, b[2] * 0.45);
    for (let k = 0; k <= seg; k++) {
      const t = k / seg, u = 1 - t, q = [p[0] - a[0] * c, p[1] - a[1] * c], r = [p[0] + b[0] * c, p[1] + b[1] * c];
      put(u * u * q[0] + 2 * u * t * p[0] + t * t * r[0], u * u * q[1] + 2 * u * t * p[1] + t * t * r[1], [u * a[0] + t * b[0], u * a[1] + t * b[1]]);
    }
  };
  for (let i = 0; i < n; i++) corner(i);
  if (closed) { const f = path.pts[0]; path.pts.push({ ...f }); }
  return path;
}

/** Turns [radius, z] points around z. closed = a ring with a hole; otherwise the first and last point sit on the axis. */
export function turn(m, pts, seg, opts = {}) {
  const path = section(pts, opts), ref = opts.ref ?? Math.max(...pts.map((p) => p[0]));
  for (const p of path.pts) p.d -= ref;
  return m.loft(circle(ref, fewer(seg, 10)), path, { uv: opts.uv });
}

// ---------- free surfaces ----------

/** Surface f(u, v) -> [x, y, z], u and v 0..1, normal = du x dv. Rows that shrink to a point are fine. */
export function surface(m, f, nu, nv, uv = (u, v, p) => planar(p[0], p[1])) {
  const base = m.p.length / 3, h = 1e-4, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const normal = (u, v) => {
    for (const w of [v, v < 0.5 ? v + 2e-3 : v - 2e-3]) {
      const a = sub(f(u + h, w), f(u - h, w)), b = sub(f(u, w + h), f(u, w - h));
      const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(...c);
      if (l > 1e-13) return c.map((q) => q / l);
    }
    return [0, 0, 1];
  };
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const p = f(i / nu, j / nv); m.vert(...p, ...normal(i / nu, j / nv), uv(i / nu, j / nv, p)); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = base + i * (nv + 1) + j, b = a + nv + 1; m.tri(a, b, b + 1); m.tri(a, b + 1, a + 1); }
  return m;
}

/** Round bar along points (Catmull-Rom). r = number or (t, angle) => radius. Ends are rounded; closed = endless loop. */
export function tube(m, pts, r, { seg = 10, steps = pts.length * 6, closed = false, ref = [0, 0, 1] } = {}) {
  seg = fewer(seg, 4); steps = fewer(steps, 3 * pts.length);
  const n = pts.length, at = (i) => (closed ? pts[((i % n) + n) % n] : i < 0 ? pts[0].map((v, k) => 2 * v - pts[1][k]) : i >= n ? pts[n - 1].map((v, k) => 2 * v - pts[n - 2][k]) : pts[i]);
  const spine = (t) => {
    const s = t * (closed ? n : n - 1), i = closed ? Math.floor(s) : Math.min(n - 2, Math.max(0, Math.floor(s))), q = s - i, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return b.map((v, k) => v + 0.5 * q * (c[k] - a[k] + q * (2 * a[k] - 5 * v + 4 * c[k] - d[k] + q * (3 * (v - c[k]) + d[k] - a[k]))));
  };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  // `ref` must not run along the bar: it fixes the roll, so sections such as flat straps stay upright
  const frame = (t) => { const p = spine(t), q = spine(t + 1e-4), o = spine(t - 1e-4), T = unit(q.map((v, k) => v - o[k])), X = unit(cross(ref, T)), Y = cross(T, X); return [p, X, Y, T]; };
  const rad = typeof r === 'number' ? () => r : r, cap = 5, rows = [];
  if (closed) for (let i = 0; i <= steps; i++) rows.push([i / steps, 1, 0]);
  else {
    for (let k = 0; k <= cap; k++) { const a = k / cap * Math.PI / 2; rows.push([0, Math.sin(a), -Math.cos(a)]); }
    for (let i = 1; i < steps; i++) rows.push([i / steps, 1, 0]);
    for (let k = cap; k >= 0; k--) { const a = k / cap * Math.PI / 2; rows.push([1, Math.sin(a), Math.cos(a)]); }
  }
  const base = m.p.length / 3, W = seg + 1;
  let len = 0, prev = null;
  rows.forEach(([t, k, bulge], j) => {
    const [p, X, Y, T] = frame(t);
    if (prev) len += Math.hypot(...p.map((v, i) => v - prev[i]));
    prev = p;
    for (let i = 0; i <= seg; i++) {
      const a = (i % seg) / seg * TAU, c = Math.cos(a), s = Math.sin(a), R = rad(t, a), d = (rad(t, a + 1e-3) - rad(t, a - 1e-3)) / 2e-3 / R;
      const nx = c + d * s, ny = s - d * c, l = Math.hypot(nx, ny), kk = k || 1e-9, e = Math.hypot(nx / l * kk, ny / l * kk, bulge);
      m.vert(...p.map((v, q) => v + X[q] * R * k * c + Y[q] * R * k * s + T[q] * R * bulge), ...[0, 1, 2].map((q) => (X[q] * nx / l * kk + Y[q] * ny / l * kk + T[q] * bulge) / e), [i / seg * TAU * R / UV_TILE_MM, len / UV_TILE_MM]);
      if (j && i < seg) { const q = base + (j - 1) * W + i; m.tri(q, q + 1, q + W + 1); m.tri(q, q + W + 1, q + W); }
    }
  });
  return m;
}

/** Lumpy patch lying on z = 0 (crust, glue, grime): R(angle) wide, h high. */
export function blob(m, R, h, seed, { seg = 28, rings = 9, rough = 0.35, x = 0, y = 0, z = 0, flat = 0.55 } = {}) {
  seg = fewer(seg, 8); rings = fewer(rings, 3);
  const rad = (a) => R * (1 + 0.22 * wob(3 * Math.cos(a), 3 * Math.sin(a), seed));
  const top = (u, v) => { const a = u * TAU, q = (1 - v) * rad(a), X = q * Math.cos(a), Y = q * Math.sin(a); return [x + X, y + Y, z + h * (1 - (1 - v) ** 4) ** flat * (1 + rough * wob(X * 3.2 / R, Y * 3.2 / R, seed + 1)) - 0.04]; };
  surface(m, top, seg, rings);
  return surface(m, (u, v) => { const a = u * TAU, q = v * rad(a); return [x + q * Math.cos(a), y + q * Math.sin(a), z - 0.04]; }, seg, 1);
}

/** Raised round button on a skin: soft fillet at its foot, slightly hollow top. Local z = 0 is the skin; bend it with the skin. */
export function bump(m, x, y, r, h, seg = 48) {
  const from = m.p.length / 3, foot = Array.from({ length: 6 }, (_, i) => { const a = i / 5 * Math.PI / 2; return [r + 0.9 - 0.9 * Math.sin(a), 0.02 + h * 0.45 * (1 - Math.cos(a))]; });
  const top = Array.from({ length: 6 }, (_, i) => { const a = i / 5 * Math.PI / 2; return [r - 0.9 + 0.9 * Math.cos(a), h * 0.55 + h * 0.45 * Math.sin(a)]; });
  turn(m, [[0, -0.4], [r + 0.9, -0.4, 0.02], ...foot, ...top, [r * 0.55, h - 0.1], [r * 0.25, h - 0.17], [0, h - 0.18]], seg, { uv: planar, e: 0.02 });
  return warp(m, (p) => [p[0] + x, p[1] + y, p[2]], from);
}

// ---------- plates that get bent into shape ----------

/** Sorted grid lines from a to b: `step` apart, finer inside `fine` = [{ at, half, step }], always through `exact`. */
export function lines(a, b, step, fine = [], exact = []) {
  step *= coarse;
  const keep = new Set([a, b, ...exact]);
  for (const f of fine) { const lo = Math.max(a, f.at - f.half), hi = Math.min(b, f.at + f.half), n = Math.ceil((hi - lo) / f.step / coarse); for (let i = 0; i <= n; i++) keep.add(lo + (hi - lo) * i / n); }
  const base = [...keep].sort((p, q) => p - q), out = [];
  base.forEach((v, i) => {
    if (i) { const p = out.at(-1), n = Math.ceil((v - p) / step - 1e-6); for (let k = 1; k < n; k++) out.push(p + (v - p) * k / n); }
    if (!i || v - out.at(-1) > 1e-6) out.push(v);
  });
  return out;
}

const box = (o) => o.reduce((b, p) => [Math.min(b[0], p.x), Math.max(b[1], p.x), Math.min(b[2], p.y), Math.max(b[3], p.y)], [Infinity, -Infinity, Infinity, -Infinity]);

const within = (o, x, y) => { let c = false; o.forEach((p, i) => { const q = o[(i + 1) % o.length]; if ((p.y > y) !== (q.y > y) && x < (q.x - p.x) * (y - p.y) / (q.y - p.y) + p.x) c = !c; }); return c; };

/** Flat face made of grid cells (so it can be bent), with holes. */
export function gridCap(m, us, vs, z, isUp, holes = [], punch = null) {
  const nu = us.length - 1, nv = vs.length - 1, near = 0.12, taken = Array.from({ length: nu }, () => new Uint8Array(nv));
  const find = (list, x) => { let i = 0; while (i < list.length - 2 && list[i + 1] < x) i++; return i; };
  // cells that a hole's edge passes through (or nearly) are filled by triangulation instead of two plain triangles
  for (const h of holes) {
    const b = box(h);
    h.forEach((p, k) => {
      const q = h[(k + 1) % h.length], n = Math.ceil(Math.hypot(q.x - p.x, q.y - p.y) / 0.25) || 1;
      for (let s = 0; s < n; s++) { const x = p.x + (q.x - p.x) * s / n, y = p.y + (q.y - p.y) * s / n; for (let i = find(us, x - near); i <= find(us, x + near); i++) for (let j = find(vs, y - near); j <= find(vs, y + near); j++) taken[i][j] = 1; }
    });
    for (let i = find(us, b[0]); i <= find(us, b[1]); i++) for (let j = find(vs, b[2]); j <= find(vs, b[3]); j++) if (!taken[i][j] && within(h, (us[i] + us[i + 1]) / 2, (vs[j] + vs[j + 1]) / 2)) taken[i][j] = 1;
  }
  for (let again = true; again;) { // no two areas may touch at just a corner
    again = false;
    for (let i = 0; i + 1 < nu; i++) for (let j = 0; j + 1 < nv; j++) { const [a, b, c, d] = [taken[i][j], taken[i + 1][j], taken[i][j + 1], taken[i + 1][j + 1]]; if (a === d && b === c && a !== b) { taken[i][j] = taken[i + 1][j] = taken[i][j + 1] = taken[i + 1][j + 1] = 1; again = true; } }
  }
  // outline of every taken area, walked with the area on the left
  const next = new Map(), at = (i, j) => i >= 0 && j >= 0 && i < nu && j < nv && taken[i][j], key = (i, j) => i * (nv + 1) + j, rims = [];
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) if (taken[i][j]) {
    if (!at(i, j - 1)) next.set(key(i, j), key(i + 1, j));
    if (!at(i + 1, j)) next.set(key(i + 1, j), key(i + 1, j + 1));
    if (!at(i, j + 1)) next.set(key(i + 1, j + 1), key(i, j + 1));
    if (!at(i - 1, j)) next.set(key(i, j + 1), key(i, j));
  }
  while (next.size) { const rim = []; for (let k = next.keys().next().value; next.has(k);) { rim.push({ x: us[Math.floor(k / (nv + 1))], y: vs[k % (nv + 1)] }); const n = next.get(k); next.delete(k); k = n; } rims.push(rim); }
  const base = m.p.length / 3, id = (i, j) => base + i * (nv + 1) + j, nz = isUp ? 1 : -1, punched = [];
  for (const u of us) for (const v of vs) m.vert(u, v, z, 0, 0, nz, planar(u, v));
  if (punch) for (let j = 0; j < nv; j++) for (let i = j % 2; i + 1 < nu; i += 2) { // staggered rows: each hole sits in two grid cells
    const cx = us[i + 1], cy = (vs[j] + vs[j + 1]) / 2;
    if (taken[i][j] || taken[i + 1][j] || !punch.on(cx, cy)) continue;
    taken[i][j] = taken[i + 1][j] = 1;
    const rim = [[i, j], [i + 1, j], [i + 2, j], [i + 2, j + 1], [i + 1, j + 1], [i, j + 1], [i, j]].map(([a, b], k) => ({ id: id(a, b), a: Math.atan2(vs[b] - cy, us[a] - cx) + (k === 6 ? TAU : 0) }));
    const n = punch.sides, a0 = rim[0].a, ring = Array.from({ length: n + 1 }, (_, k) => { const a = a0 + (k % n) / n * TAU, x = cx + punch.r * Math.cos(a), y = cy + punch.r * Math.sin(a); return { a: a0 + k / n * TAU, id: m.vert(x, y, z, 0, 0, nz, planar(x, y)) }; });
    for (let k = 1; k < 7; k++) while (rim[k].a < rim[k - 1].a) rim[k].a += TAU;
    stitch(m, ring, rim, isUp); punched.push([cx, cy, a0]);
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) if (!taken[i][j]) {
    const [a, b, c, d] = [id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1)];
    if (isUp) { m.tri(a, b, c); m.tri(a, c, d); } else { m.tri(a, c, b); m.tri(a, d, c); }
  }
  for (const rim of rims) m.cap(rim, holes.filter((h) => within(rim, h[0].x, h[0].y)), z, isUp);
  return punched;
}

const halfRound = (r, n) => { const p = new Path(0, 0); n = fewer(n, 2); for (let k = 0; k <= n; k++) { const a = -Math.PI / 2 + k / n * Math.PI; p.add(r * Math.cos(a), -r + r * Math.sin(a), Math.cos(a), Math.sin(a)); } return p; };

/**
 * Bendable plate over us x vs, top at z = 0, underside at z = -t. u wraps: first and last column must meet after bending.
 * holes: outlines cut right through, with a rounded edge e. open: true, 'first' or 'last' leaves those v ends open, for shapes that continue there.
 * extraTop / extraBottom: finished outlines left out of only that face (a recess the caller fills in).
 */
export function sheet(m, { us, vs, t, holes = [], e = 0.12, open = false, extraTop = [], extraBottom = [] }) {
  const cut = holes.map((h) => offset(h, e));
  gridCap(m, us, vs, 0, true, [...cut, ...extraTop]); gridCap(m, us, vs, -t, false, [...cut, ...extraBottom]);
  for (const h of holes) m.loft(h, new Path(e, 0).arc('d', 0, -e, 3).line(0, -t + e).arc('z', e, -t, 3));
  const row = (v, ny) => { const o = us.map((x) => ({ x, y: v, nx: 0, ny })); return ny < 0 ? o : o.reverse(); };
  for (const [v, ny, name] of [[vs[0], -1, 'first'], [vs.at(-1), 1, 'last']]) if (open !== true && open !== name) m.loft(row(v, ny), halfRound(t / 2, 8), { open: true });
  return m;
}

/** Slab with a convex outline cut in strips at `breaks` (x values), so it can be bent along x. A strip with holes is not cut further. */
export function slabStrips(m, outline, z0, z1, e, breaks, holes = [], seg = 4) {
  for (const h of holes) { const b = box(h); breaks = breaks.filter((x) => x < b[0] - e - 0.1 || x > b[1] + e + 0.1); }
  const rim = dense(offset(outline, -e), 1.2, breaks);
  // the wall uses the same points as the faces, so nothing can gape
  const wall = rim.map((p) => ({ ...p, x: p.x, y: p.y }));
  m.loft(wall, new Path(0, z0).arc('d', e, z0 + e, seg).line(e, z1 - e).arc('z', 0, z1, seg));
  const rims = holes.map((h) => offset(h, e));
  for (const h of holes) m.loft(h, new Path(e, z1).arc('d', 0, z1 - e, 3).line(0, z0 + e).arc('z', e, z0, 3));
  capStrips(m, rim, z1, true, breaks, rims); capStrips(m, rim, z0, false, breaks, rims);
  return m;
}

/** Flat convex face cut in strips. The outline must already have a point at every break (see dense). */
export function capStrips(m, rim, z, isUp, breaks, holes = []) {
  const b = box(rim), cuts = [b[0], ...breaks.filter((x) => x > b[0] + 1e-6 && x < b[1] - 1e-6).sort((p, q) => p - q), b[1]];
  for (let i = 0; i + 1 < cuts.length; i++) {
    const part = rim.filter((p) => p.x >= cuts[i] - 1e-9 && p.x <= cuts[i + 1] + 1e-9);
    if (part.length > 2) m.cap(part, holes.filter((h) => { const q = box(h); return q[0] > cuts[i] && q[1] < cuts[i + 1]; }), z, isUp);
  }
  return m;
}

/** Bends everything added to m since vertex `from`: f([x, y, z]) -> [X, Y, Z]. Normals follow. */
export function warp(m, f, from = 0) {
  const h = 1e-3;
  for (let i = from; i < m.p.length / 3; i++) {
    const p = [m.p[3 * i], m.p[3 * i + 1], m.p[3 * i + 2]], n = [m.n[3 * i], m.n[3 * i + 1], m.n[3 * i + 2]];
    const col = [0, 1, 2].map((k) => { const a = [...p], b = [...p]; a[k] += h; b[k] -= h; const A = f(a), B = f(b); return A.map((v, q) => (v - B[q]) / (2 * h)); });
    const x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], c = [x(col[1], col[2]), x(col[2], col[0]), x(col[0], col[1])];
    const r = [0, 1, 2].map((k) => c[0][k] * n[0] + c[1][k] * n[1] + c[2][k] * n[2]), l = Math.hypot(...r);
    f(p).forEach((v, k) => { m.p[3 * i + k] = v; m.n[3 * i + k] = r[k] / l; });
  }
  return m;
}

// ---------- perforated metal ----------

/** Joins two rings of points (same height, different counts) around the same centre. inner/outer: vertex ids with angles. */
function stitch(m, A, B, isUp) {
  const face = (a, b, c) => (isUp ? m.tri(a, b, c) : m.tri(a, c, b));
  let i = 0, j = 0;
  while (i < A.length - 1 || j < B.length - 1) {
    if (j >= B.length - 1 || (i < A.length - 1 && A[i + 1].a < B[j + 1].a)) { face(A[i].id, B[j].id, A[i + 1].id); i++; } else { face(A[i].id, B[j].id, B[j + 1].id); j++; }
  }
}

/** Wall of one punched hole. Its top normals lean outward, which reads as the soft rolled edge of a punched hole. */
function punchWall(m, cx, cy, a0, r, sides, t) {
  const base = m.p.length / 3;
  for (let q = 0; q <= sides; q++) {
    const b = a0 + (q % sides) / sides * TAU, c = Math.cos(b), s = Math.sin(b), x = cx + r * c, y = cy + r * s;
    m.vert(x, y, 0, -c * 0.8, -s * 0.8, 0.6, planar(x, y)); m.vert(x, y, -t, -c, -s, 0, planar(x, y - t));
    if (q) { const i = base + 2 * (q - 1); m.tri(i, i + 3, i + 1); m.tri(i, i + 2, i + 3); }
  }
}

/**
 * Bendable plate with four free, rounded edges. punch = { r, sides, on(u, v) } fills it with staggered round holes:
 * the grid must then be regular, u lines half a hole pitch apart and one v line per row.
 */
export function plate(m, { us, vs, t, holes = [], e = 0.12, punch = null }) {
  const cut = holes.map((h) => offset(h, e)), list = gridCap(m, us, vs, 0, true, cut, punch); gridCap(m, us, vs, -t, false, cut, punch);
  for (const h of holes) m.loft(h, new Path(e, 0).arc('d', 0, -e, 3).line(0, -t + e).arc('z', e, -t, 3));
  for (const [x, y, a] of list) punchWall(m, x, y, a, punch.r, punch.sides, t);
  const [u0, u1, v0, v1] = [us[0], us.at(-1), vs[0], vs.at(-1)], q = Math.SQRT1_2, rim = [];
  us.forEach((u, i) => rim.push({ x: u, y: v0, nx: i ? 0 : -q, ny: i ? -1 : -q })); vs.slice(1).forEach((v) => rim.push({ x: u1, y: v, nx: 1, ny: 0 }));
  [...us].reverse().slice(1).forEach((u) => rim.push({ x: u, y: v1, nx: 0, ny: 1 })); [...vs].reverse().slice(1, -1).forEach((v) => rim.push({ x: u0, y: v, nx: -1, ny: 0 }));
  for (const p of rim) if ((p.x === u0 || p.x === u1) && (p.y === v0 || p.y === v1)) { p.nx = p.x === u0 ? -q : q; p.ny = p.y === v0 ? -q : q; }
  return m.loft(rim, halfRound(t / 2, 6));
}

/**
 * Round punched plate: rings of holes, 6 more in each ring, `pitch` apart. Top z = 0, underside z = -t, outer edge left open at
 * radius R with N points (so a rolled rim can follow). Every hole is a real hole.
 */
export function perforatedDisc(m, { pitch, hole, rings, R, N, t, sides = 12 }) {
  const h = hole / 2, g = pitch / 2 - 0.06;
  const circ = (r, n, z, nz) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * TAU, x = r * Math.cos(a), y = r * Math.sin(a); return { a, id: m.vert(x, y, z, 0, 0, nz, planar(x, y)) }; });
  for (const isUp of [true, false]) {
    const z = isUp ? 0 : -t, nz = isUp ? 1 : -1, face = (a, b, c) => (isUp ? m.tri(a, b, c) : m.tri(a, c, b));
    stitch(m, circ(h, sides, z, nz), circ(g, 6, z, nz), isUp);
    let last = circ(g, 6, z, nz);
    for (let k = 1; k <= rings; k++) {
      const n = 6 * k, r = pitch * k, I = circ(r - g, n, z, nz), O = circ(r + g, k === 1 ? 2 * n : n, z, nz), step = k === 1 ? 2 : 1; // the first ring bends too sharply for one edge per hole
      stitch(m, last, I, isUp); last = O;
      for (let i = 0; i < n; i++) {
        // hole points start at the inner-left corner of the cell and run counter-clockwise, like the corners
        const am = (i + 0.5) / n * TAU, c = [I[i].id, O[i * step].id, O[(i + 1) * step].id, I[i + 1].id], cx = r * Math.cos(am), cy = r * Math.sin(am);
        const ids = Array.from({ length: sides }, (_, q) => { const b = am - Math.PI * 0.75 + q / sides * TAU, x = cx + h * Math.cos(b), y = cy + h * Math.sin(b); return m.vert(x, y, z, 0, 0, nz, planar(x, y)); });
        // each corner joins the hole at the point nearest to it; the hole edge between two corners is shared half and half
        const near = c.map((C) => { const b = Math.atan2(m.p[3 * C + 1] - cy, m.p[3 * C] - cx) - am + Math.PI * 0.75; return Math.round((((b % TAU) + TAU * 1.5) % TAU - Math.PI) / TAU * sides); });
        for (let w = 0; w < 4; w++) {
          const C = c[w], D = c[(w + 1) % 4], from = (near[w] + sides) % sides, count = (near[(w + 1) % 4] - near[w] + 2 * sides) % sides, half = Math.round(count / 2);
          const M = w === 1 && step === 2 ? O[2 * i + 1].id : null, to = M === null ? half : Math.floor(count * 0.4), back = M === null ? half : count - to, id = (q) => ids[(from + q) % sides];
          for (let q = 0; q < count; q++) face(q < to ? C : q < back ? M : D, id(q + 1), id(q));
          if (M === null) face(C, D, id(half)); else { face(C, M, id(to)); face(M, D, id(back)); }
        }
      }
    }
    stitch(m, last, circ(R, N, z, nz), isUp);
  }
  const wall = (cx, cy, a0) => punchWall(m, cx, cy, a0, h, sides, t);
  wall(0, 0, 0);
  for (let k = 1; k <= rings; k++) for (let i = 0; i < 6 * k; i++) { const am = (i + 0.5) / (6 * k) * TAU; wall(pitch * k * Math.cos(am), pitch * k * Math.sin(am), am - Math.PI * 0.75); }
  return m;
}

// ---------- screws ----------

const BITS = { PH00: { wing: 0.72, half: 0.17, deep: 0.65 }, PH0: { wing: 0.95, half: 0.23, deep: 0.85 }, PH1: { wing: 1.22, half: 0.3, deep: 1.1 } };

/**
 * Cross-head self-tapping pan screw. Local zero = middle of the head's top, shank along -z. len = whole length as measured by the
 * repair guides (head included). turn = how far it was tightened. stripped = cross rounded out by a slipping bit.
 */
export function crossScrew({ bit = 'PH1', len, head = 4, shank = 2.3, headH = 1.5, pitch = 0.85, turn: spin = 0.3, stripped = false }) {
  const { wing, half, deep } = BITS[bit], m = new Mesh(), R = head / 2;
  const cross = (z) => { // outline of the recess at depth z: wings slope in at the usual 26.5 degrees
    const k = z / deep, L = wing - deep * 0.5 * k, w = half * (1 - 0.35 * k), worn = stripped ? 1 - 0.55 * k : 0;
    const raw = (a) => { const b = Math.abs(((a + Math.PI / 4) % (Math.PI / 2) + Math.PI / 2) % (Math.PI / 2) - Math.PI / 4); return Math.min(L / Math.cos(b), w / Math.max(1e-3, Math.sin(b)), 9); };
    const soft = (a) => { let s = 0, q = 0; for (let i = -4; i <= 4; i++) { const g = Math.exp(-i * i / 6); s += g * raw(a - spin + i * 0.035); q += g; } return s / q; };
    return polar((a) => { const r = soft(a); return r + worn * (Math.max(r, L * (0.86 + 0.1 * wob(3 * Math.cos(a), 3 * Math.sin(a), 4))) - r); }, 64);
  };
  const rows = [0, 0.1, 0.5, 1].map((k) => ({ z: -k * deep, o: cross(k * deep) })), dome = 0.22;
  const top = rows[0].o.map((p) => ({ ...p, x: p.x * (stripped ? 1.1 : 1.05), y: p.y * (stripped ? 1.1 : 1.05) })), rim = circle(R - 0.55, 48);
  m.cap(rim, [top], 0, true, planar);
  m.loft(circle(R, 48), section([[-R + 0.4, -headH], [0, -headH, 0.12], [0, -0.75], [-0.13, -dome * 1.6], [-0.32, -0.12], [-0.55, 0]], { e: 0.12 }));
  m.cap(circle(0.4, 48), [], -headH, false, planar);
  // recess walls between two rows of matching outline points
  const all = [{ z: 0, o: top }, ...rows.map((r) => ({ z: r.z - 0.05, o: r.o }))], base = m.p.length / 3, n = 64;
  all.forEach(({ z, o }, j) => { for (let i = 0; i <= n; i++) { const p = o[i % n], q = j ? 0.94 : 0.6; m.vert(p.x, p.y, z, -p.nx * q, -p.ny * q, Math.sqrt(1 - q * q), planar(p.x, p.y + z)); } });
  for (let j = 0; j + 1 < all.length; j++) for (let i = 0; i < n; i++) { const a = base + j * (n + 1) + i, b = a + n + 1; m.tri(a, b + 1, b); m.tri(a, a + 1, b + 1); }
  m.cap(all.at(-1).o, [], all.at(-1).z, true, planar);
  // thread: its own closed shape that starts inside the head
  const z1 = -headH + 0.2, z0 = -len, k = 14, steps = Math.max(24, Math.round((z1 - z0) / pitch * 8)), from = m.p.length / 3;
  const r = (a, z) => {
    const q = z / pitch - a / TAU, saw = Math.exp(-(((q - Math.floor(q) - 0.5) / 0.17) ** 2)), tip = Math.max(0, 1 - (z - z0) / 1.6), fade = Math.min(1, (z - z0) / 0.5, Math.max(0, z1 - 0.6 - z) / 0.5);
    return (shank / 2 * 0.72 + shank * 0.14 * saw * Math.max(0, fade)) * (1 - 0.62 * tip * tip);
  };
  for (let j = 0; j <= steps; j++) for (let i = 0; i <= k; i++) {
    const a = (i % k) / k * TAU, z = z0 + (z1 - z0) * j / steps, q = r(a, z), h = 0.02, C = Math.cos(a), S = Math.sin(a);
    const rz = (r(a, z + h) - r(a, z - h)) / (2 * h), ra = (r(a + h, z) - r(a - h, z)) / (2 * h) / q, l = Math.hypot(1, rz, ra);
    m.vert(q * C, q * S, z, (C + ra * S) / l, (S - ra * C) / l, -rz / l, [i / k * shank * 3 / UV_TILE_MM, z / UV_TILE_MM]);
    if (i < k && j < steps) { const b = from + j * (k + 1) + i; m.tri(b, b + 1, b + k + 2); m.tri(b, b + k + 2, b + k + 1); }
  }
  const ring = (z) => Array.from({ length: k }, (_, i) => { const a = i / k * TAU; return { x: r(a, z) * Math.cos(a), y: r(a, z) * Math.sin(a) }; });
  return m.cap(ring(z0), [], z0, false).cap(ring(z1), [], z1);
}

// ---------- drivers ----------

const rollWidth = (w) => Math.PI * (w - 1.8) / 2 + 1.8; // width of the rubber laid flat

/**
 * Half-round rubber roll that follows an outline (track() or a circle) and reaches w inward: glue flange, roll, inner flange.
 * z = 0 is what it is glued to. tearAt / looseAt = place around the outline (0..1) of a split, or of a stretch that came unglued.
 */
export function rubberRoll(line, w, { steps, tearAt = null, looseAt = null }) {
  const len = rollWidth(w), arc = len - 1.8, rr = (w - 1.8) / 2, U = line.len, at = tearAt * U;
  const tear = tearAt !== null && crack([[at - 9, len * 0.5], [at - 3, len * 0.62], [at + 4, len * 0.55], [at + 10, len * 0.72]], 1.5, 11, 1.4);
  const m = sheet(new Mesh(), { us: lines(0, U, U / steps), vs: lines(0, len, 0.55), t: 0.35, holes: tear ? [tear] : [], e: 0.04 });
  return warp(m, ([u, v, h]) => {
    const x = Math.min(Math.max((v - 0.9) / arc, 0), 1), th = Math.PI * x, flat = v < 0.9 ? v - 0.9 : v > len - 0.9 ? v - len + 0.9 : 0;
    let d = -0.9 - rr + rr * Math.cos(th) - flat, z = rr * 0.95 * Math.sin(th), nr = Math.cos(th), nz = Math.sin(th);
    if (x <= 0 || x >= 1) { nr = 0; nz = 1; } else { const s = smooth01(Math.min(x, 1 - x) * 8); nr *= s; nz = Math.sqrt(1 - nr * nr); }
    if (tear) { const g = Math.exp(-(((u - at) / 7) ** 2)); z += g * 0.9 * (v - len * 0.6) * (v > len * 0.6 ? -0.5 : -0.1); }
    if (looseAt !== null) { const g = Math.exp(-(((u - looseAt * U) / (R0 * 0.45)) ** 2)); z += g * 1.5 * smooth01(1 - v / len); d -= g * 0.5 * smooth01(1 - v / len); }
    const [X, Y, nx, ny] = line.at(u), q = d + nr * h;
    return [X + nx * q, Y + ny * q, 0.35 + z + nz * h];
  });
}
const R0 = 25; // width of a loose stretch does not grow with the outline

/** Oval passive radiator facing +z, z = 0 = the frame it is glued to. Returns [{ name, material, mesh }]. */
export function radiator({ line, w, inner, weight, faults = {} }) {
  const n = Math.round(line.len / 1.8), plateMesh = new Mesh(), edge = inner.outline(n);
  plateMesh.loft(edge, section([[-3, -0.9], [-0.2, -0.9, 0.2], [0, -0.45], [0, -0.05, 0.2], [-1.3, 0], [-2.1, -0.75, 0.3], [-3, -0.75]], { e: 0.2 }));
  plateMesh.cap(offset(edge, -3), [], -0.75, true, planar).cap(offset(edge, -3), [], -0.9, false, planar);
  const back = new Mesh(), o = weight.outline(Math.round(weight.len / 1.8));
  back.slab(o, -3.4, -0.85, 0.4);
  return [
    { name: 'surround', material: 'speaker_surround_rubber', mesh: rubberRoll(line, w, { steps: n, tearAt: faults.torn ? 0.12 : null, looseAt: faults.rattle ? 0.3 : null }) },
    { name: 'plate', material: 'abs_shell', mesh: plateMesh }, { name: 'weight', material: 'speaker_basket_steel', mesh: back },
  ];
}


/**
 * Moving-coil driver, facing +z; z = 0 is the front face of its frame. Returns [{ name, material, mesh }].
 * ears = { at, r, hole }: adds a square-round mounting flange with four screw ears, hole centres at (+-at, +-at).
 * R = outer radius of the rubber roll, cone = radius of the paper cone, cap = dust cap radius, depth = whole depth, magnet = magnet radius.
 * faults: torn (split in the rubber roll), rattle (roll come unglued from the frame), blown (burnt coil: scorched, cone sits crooked).
 */
export function driver({ R, cone, cap, depth, magnet, windows = 6, seg = 96, ears = null, faults = {} }) {
  const out = [], put = (name, material, mesh) => out.push({ name, material, mesh });
  const lean = faults.blown ? (p) => [p[0], p[1], p[2] - 0.7 + p[0] * 0.028] : null, neck = -Math.min(8, depth * 0.3), backZ = -depth * 0.52, w = R - cone;

  const len = rollWidth(w), line = { len: TAU * R, at: (u) => { const c = Math.cos(u / R), q = Math.sin(u / R); return [R * c, R * q, c, q]; } };
  const roll = rubberRoll(line, w, { steps: seg, tearAt: faults.torn ? 0.16 : null, looseAt: faults.rattle ? 0.334 : null });
  if (lean) warp(roll, (p) => [p[0], p[1], p[2] + (lean(p)[2] - p[2]) * smooth01((R - Math.hypot(p[0], p[1])) / w)]);
  put('surround', 'speaker_surround_rubber', roll);

  // cone: slightly bowed paper with a turned edge under the roll, and two pressed rings
  const N = 14, prof = (k, d) => Array.from({ length: N + 1 }, (_, i) => { const q = i / N, r = cone + 0.7 + (cap * 0.86 - cone - 0.7) * q, z = -0.02 + neck * q ** 0.86 + 0.16 * Math.exp(-(((q - 0.34) / 0.05) ** 2)) + 0.16 * Math.exp(-(((q - 0.62) / 0.05) ** 2)); return [r, z + d]; }).slice(k);
  const paper = turn(new Mesh(), [...prof(0, 0), ...prof(0, -0.38).reverse()], seg, { closed: true, e: 0.08, uv: planar });
  if (lean) warp(paper, lean);
  put('cone', faults.blown ? 'speaker_cone_scorched' : 'speaker_cone_paper', paper);
  const capAt = (() => { const q = (cone + 0.7 - cap) / (cone + 0.7 - cap * 0.86); return neck * q ** 0.86; })();
  const domePts = (d, s) => Array.from({ length: 11 }, (_, i) => { const q = i / 10; return [cap * s * q, capAt + d + cap * 0.34 * (1 - q * q)]; });
  const dust = turn(new Mesh(), [...domePts(-0.28, 0.985), ...domePts(0.05, 1).reverse()], 72, { e: 0.08, uv: planar });
  if (lean) warp(dust, faults.blown ? (p) => { const q = lean(p); return [q[0], q[1], q[2] - 1.1 * Math.exp(-((p[0] - 1) ** 2 + (p[1] + 1.5) ** 2) / 7)]; } : lean);
  put('dust_cap', faults.blown ? 'speaker_cone_scorched' : 'speaker_cone_paper', dust);

  // voice coil: tube glued into the cone, copper winding at its lower end
  const cr = cap * 0.84, cz0 = backZ - 2.2;
  const former = turn(new Mesh(), [[cr - 0.12, cz0], [cr, cz0], [cr, neck + 0.1], [cr - 0.12, neck + 0.1]], 56, { closed: true, e: 0.03 });
  const winding = turn(new Mesh(), [[cr, cz0 + 0.1], ...Array.from({ length: 12 }, (_, i) => [[cr + 0.28, cz0 + 0.2 + i * 0.28], [cr + 0.36, cz0 + 0.34 + i * 0.28]]).flat(), [cr, cz0 + 3.7]], 48, { closed: true, e: 0.03, seg: 1 });
  if (lean) { warp(former, lean); warp(winding, lean); }
  put('coil_former', faults.blown ? 'speaker_cone_scorched' : 'spider_fabric', former);
  put('voice_coil', 'coil_copper', winding);

  // spider: folded cloth disc
  const sr = R * 0.74, sz = backZ + 2.6, fold = (d) => Array.from({ length: 31 }, (_, i) => { const q = i / 30; return [cr + 0.05 + (sr - cr) * q, sz + d + 0.55 * Math.sin(q * 4 * TAU) * smooth01(q * 8) * smooth01((1 - q) * 8)]; });
  put('spider', 'spider_fabric', turn(new Mesh(), [...fold(-0.12), ...fold(0.12).reverse()], 72, { closed: true, e: 0.04, seg: 1, uv: planar }));

  // stamped steel frame: flange, sloping wall with windows, floor
  const plate = magnet * 0.94, floorR = Math.max(plate, sr) + 0.6, pts = [[R + 0.05, 0], [R - 1.3, -0.05], [R - 2.3, -1.4], [floorR + 0.6, sz], [floorR - 1.3, sz - 0.5], [floorR - 2.2, sz - 1.5], [plate - 0.5, backZ + 0.35], [cr + 2.2, backZ]].map(([r, z]) => ({ r, z }));
  const along = [0]; for (let i = 1; i < pts.length; i++) along.push(along[i - 1] + Math.hypot(pts[i].r - pts[i - 1].r, pts[i].z - pts[i - 1].z));
  const L = along.at(-1), curve = (v) => { // corners rounded by averaging over about 1.5 mm; runs on straight past both ends
    let r = 0, z = 0;
    for (let k = -4; k <= 4; k++) { const s = v + k * 0.2, i = Math.max(0, Math.min(pts.length - 2, along.findLastIndex((q) => q <= s))), q = (s - along[i]) / (along[i + 1] - along[i]); r += pts[i].r + (pts[i + 1].r - pts[i].r) * q; z += pts[i].z + (pts[i + 1].z - pts[i].z) * q; }
    return [r / 9, z / 9];
  };
  const UB = TAU * R, wv0 = along[2] + 1, wv1 = along[3] - 1, ww = UB / windows * 0.68, bent = Math.min(1.4, (wv1 - wv0) * 0.3);
  const win = Array.from({ length: windows }, (_, i) => {
    const c = UB * (i + 0.5) / windows, a = [];
    for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]]) for (let k = 0; k <= 5; k++) { const q = (a0 + k * 18) * Math.PI / 180; a.push({ x: c + sx * (ww / 2 - bent) + bent * Math.cos(q), y: (wv0 + wv1) / 2 + sy * ((wv1 - wv0) / 2 - bent) + bent * Math.sin(q), nx: Math.cos(q), ny: Math.sin(q) }); }
    return dense(a, 1.4);
  });
  const basket = sheet(new Mesh(), { us: lines(0, UB, UB / seg), vs: lines(0, L, 0.9, [], along.slice(1, -1)), t: 0.6, holes: wv1 - wv0 > 2 ? win : [], e: 0.1 });
  // the plate's top becomes the frame's inner (front) side
  warp(basket, ([u, v, h]) => { const a = u / R, [r, z] = curve(v), [r1, z1] = curve(v + 0.1), [r0, z0] = curve(v - 0.1), l = Math.hypot(r1 - r0, z1 - z0) || 1, q = [-(z1 - z0) / l, (r1 - r0) / l]; return [(r - q[0] * h) * Math.cos(a), (r - q[0] * h) * Math.sin(a), z - q[1] * h]; });
  if (ears) {
    const base = R + 0.9, far = Math.SQRT2 * ears.at + ears.r, rim = polar((a) => { const b = ((a % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2) - Math.PI / 4; return base + (far - base) * Math.exp(-((b / 0.2) ** 4) * 0.7 - (b / 0.26) ** 2 * 0.25); }, 144);
    basket.slab(rim, -0.85, 0.02, 0.15, { holes: [circle(R - 1, 96), ...[[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([x, y]) => circle(ears.hole / 2, 24).map((p) => ({ ...p, x: p.x + x * ears.at, y: p.y + y * ears.at })))] });
  }
  put('basket', 'speaker_basket_steel', basket);

  // magnet system: front plate, ferrite ring, back plate with centre pole and its stamped mark
  const m0 = backZ - 0.6, h1 = (depth + m0) * 0.2, h2 = (depth + m0) * 0.6, pole = cr - 0.55;
  put('front_plate', 'speaker_basket_steel', turn(new Mesh(), [[cr + 0.75, m0 - h1], [plate, m0 - h1], [plate, m0], [cr + 0.75, m0]], seg, { closed: true, e: 0.2, uv: planar }));
  put('magnet', 'magnet_ferrite', turn(new Mesh(), [[cr + 2.6, m0 - h1 - h2], [magnet, m0 - h1 - h2], [magnet, m0 - h1], [cr + 2.6, m0 - h1]], seg, { closed: true, e: 0.35, uv: planar }));
  put('back_plate', 'speaker_basket_steel', turn(new Mesh(), [[0, -depth], [3.1, -depth], [3.5, -depth + 0.35], [plate - 0.9, -depth + 0.35], [plate, -depth + 0.9], [plate, m0 - h1 - h2], [pole, m0 - h1 - h2], [pole, m0 - 0.1], [0, m0 - 0.1]], seg, { e: 0.25, uv: planar }));

  // terminals: brown strip riveted to the frame, two tags, two braided leads to the cone
  const ta = -Math.PI / 2, tr = R - 2.2, tz = -2.6, strip = new Mesh().setBasis([tr * Math.cos(ta), tr * Math.sin(ta), tz], [-Math.sin(ta), Math.cos(ta), 0], [0, 0, 1], [Math.cos(ta), Math.sin(ta), 0]);
  const hw = 6, sl = poly([[-hw, -5], [hw, -5], [hw, 0.6], [-hw, 0.6]]);
  strip.slab(sl, -0.5, 0.5, 0.12); put('terminal_strip', 'phenolic_board', strip.setBasis());
  const tags = new Mesh(), leads = new Mesh(), joints = new Mesh();
  for (const s of [1, -1]) {
    const X = s * 3.4;
    tags.setBasis([tr * Math.cos(ta) + X, tr * Math.sin(ta) - 0.5, tz - 2.2], [1, 0, 0], [0, 0, 1], [0, -1, 0]).slab(poly([[-1, -4.6], [1, -4.6], [1.3, -2.4], [1.3, 2], [-1.3, 2], [-1.3, -2.4]]), -0.02, 0.35, 0.1, { holes: [circle(0.5, 20).map((p) => ({ ...p, y: p.y - 3.3 }))] });
    const at = [X * 1.0, -(cap + 2.6), neck * 0.86];
    tube(leads, [[X, -tr - 0.7, tz - 1.2], [X * 1.02, -tr + 1.3, tz - 3.4], [X, -(tr + cap) / 2 - 1, neck - 3.6], at.map((v, i) => (i === 2 ? v - 0.7 : v))], 0.28, { seg: 8, ref: [1, 0, 0], steps: 20 });
    joints.setBasis([X, -tr - 0.85, tz - 1.4], [1, 0, 0], [0, 0, 1], [0, -1, 0]); blob(joints, 1.05, 0.75, 3 + s, { rough: 0.05, seg: 20 });
  }
  put('terminals', 'contact_gold', tags.setBasis()); put('leads', 'coil_copper', leads); put('terminal_solder', 'solder_joint', joints.setBasis());
  return out;
}

// ---------- cloth ----------

/** Flat woven strap along points: w wide (across `ref`), t thick, with rolled edges. */
export function strap(m, pts, w, t, ref, { steps = 64 } = {}) {
  const flat = (_, a) => { const c = Math.abs(Math.cos(a)) / (w / 2), s = Math.abs(Math.sin(a)) / (t / 2); return (c ** 5 + s ** 5) ** (-1 / 5); };
  tube(m, pts, flat, { seg: 36, steps, ref });
  return m;
}

/** Loose threads around a tear: each starts at an edge point [x, y] and hangs over the hole. z = cloth surface. */
export function fray(m, edge, seed, z = 0, len = 4) {
  const rnd = random(seed);
  for (const p of edge) for (let k = 0; k < 2; k++) {
    const go = () => (rnd() - 0.5) * len * 0.5, l = len * (0.35 + 0.65 * rnd()), x = p.x + go() * 0.4, y = p.y + go() * 0.4;
    tube(m, [[x + p.nx * 0.5, y + p.ny * 0.5, z - 0.25], [x - p.nx * l * 0.35, y - p.ny * l * 0.35, z + 0.2 + rnd() * 0.7], [x - p.nx * l * 0.7 + go() * 0.6, y - p.ny * l * 0.7 + go() * 0.6, z + 0.1 + rnd() * 1.1], [x - p.nx * l + go(), y - p.ny * l + go(), z - 0.6 + rnd() * 1.4]], 0.09 + rnd() * 0.05, { seg: 5, steps: 10, ref: [0.3, 0.2, 0.93] });
  }
  return m;
}

// ---------- dirt and damage ----------

/** Lint plug with loose fibres, filling a w x h opening; local z = 0 at the mouth, it goes d deep. */
export function lint(w, h, d, seed) {
  const m = new Mesh(), rnd = random(seed), lump = (a, b, c) => 1 + 0.16 * c * wob(a * 3, b * 3, seed);
  surface(m, (u, v) => { const a = u * TAU, b = (v - 0.5) * Math.PI, c = Math.max(0, Math.cos(b)) ** 0.6, q = lump(Math.cos(a) + b, Math.sin(a) - b, c), s = (x) => Math.sign(x) * Math.abs(x) ** 0.7; return [w / 2 * s(Math.cos(a)) * c * q, h / 2 * s(Math.sin(a)) * c * q, -d / 2 + d / 2 * Math.sin(b) * q]; }, 28, 14);
  for (let i = 0; i < 34; i++) {
    const p = [(rnd() - 0.5) * w * 0.85, (rnd() - 0.5) * h * 0.8, -d * 0.12], go = () => (rnd() - 0.5) * 1.7, a = [p[0] + go(), p[1] + go() * 0.7, 0.2 + rnd() * 0.5];
    tube(m, [p, a, [a[0] + go(), a[1] + go() * 0.6, rnd() * 0.9], [a[0] + go() * 1.6, a[1] + go(), -d * 0.1 + rnd() * 0.4]], 0.035 + rnd() * 0.03, { seg: 5, steps: 9, ref: [0.31, 0.17, 0.93] });
  }
  return m;
}

/** Cluster of crystal lumps spread over radius R. */
export function crust(m, R, h, seed, at = [0, 0, 0]) {
  const rnd = random(seed);
  for (let i = 0; i < 9; i++) { const a = rnd() * TAU, q = R * Math.sqrt(rnd()) * 0.8; blob(m, R * (0.2 + 0.3 * rnd()), h * (0.4 + 0.6 * rnd()), seed + i, { x: at[0] + q * Math.cos(a), y: at[1] + q * Math.sin(a), z: at[2], seg: 16, rings: 6, rough: 0.45 }); }
  return m;
}
