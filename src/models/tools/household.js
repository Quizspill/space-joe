// Household things used for repairs, and the tray and towel on the table. Data, points and sizes: household.parts.js
import { Mesh, roundRect, move, offset, circle } from '../geometry.js';
import { BASIS, at, rounded, asPath, lathe, solid, skin, tube } from './shapes.js';
import { TRAY, TOOTHPICK, SWAB, ALCOHOL, GLUE, PARTS_TRAY, TOWEL } from './household.parts.js';

const up = BASIS.up, TAU = 2 * Math.PI, mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mm = (p) => p.map((v) => v * 1000);
const unit = (w, h) => (x, y) => [x / w + 0.5, y / h + 0.5];
// Smooth bumpy noise round a stick: a = angle, y = height in mm. Always the same.
const lumps = (a, y, k = 0) => 0.5 * Math.sin(3 * a + y * 1.1 + k) + 0.3 * Math.sin(5 * a - y * 1.9 + 2 * k) + 0.2 * Math.sin(8 * a + y * 3.1 + k);

// ---------- ice-cube tray ----------
export function buildTray() {
  const [W, H, D] = TRAY.size, wall = 1.1, m = new Mesh().setBasis(...up), [ww, wd] = TRAY.wellMm, y = TRAY.wells[0].floor[1] * 1000, floor = -4.2;
  const wells = TRAY.wells.map((w) => { const [x, , z] = mm(w.floor); return move(roundRect(ww, wd, 5.2, 6), x, -z); }), rim = roundRect(W, D, 13, 16);
  const path = (pts, seg = 3) => asPath(rounded(pts, { seg }));
  // edge of the tray: a rolled lip; the top and the underside are flat faces with a hole for each well
  m.loft(rim, path([[-3, H - 1.3], [-1.3, H - 1.3, 0.8], [-1.3, H - 5, 0.4], [0, H - 5, 0.4], [0, H, 1.6], [-3, H]], 5));
  m.cap(offset(rim, -3), wells.map((o) => offset(o, 0.8)), H, true).cap(offset(rim, -3), wells.map((o) => offset(o, wall)), H - 1.3, false);
  for (const o of wells) {
    m.loft(o, path([[0.8, H], [0, H, 0.8], [-2.2, y, 3], [floor, y]])).cap(offset(o, floor), [], y, true);
    m.loft(o, path([[floor, 0], [-1.4, 0, 2.4], [wall, H - 1.3]])).cap(offset(o, floor), [], 0, false);
  }
  const parts = [m.setBasis().part('ice_tray', 'pp_ice_blue')], [tw, th] = TRAY.tapeMm;
  for (let r = 0; r < TRAY.rows; r++) parts.push(new Mesh().setBasis(...at(up, [0, H, TRAY.wells[r * TRAY.cols].label.center[2] * 1000])).slab(roundRect(tw, th, 0.3, 2), -0.1, 0.16, 0.05, { seg: 1, uv: unit(tw, th) }).setBasis().part(`tray_tape_${r + 1}`, 'masking_tape'));
  return { name: 'Ice cube tray', parts };
}

// ---------- toothpick ----------
export function buildToothpick(state = 'new') {
  if (!TOOTHPICK.states.includes(state)) throw new Error(`unknown toothpick state ${state}`);
  const L = TOOTHPICK.length, R = TOOTHPICK.diameter / 2, used = state === 'used', N = 28, cut = 7;
  const radius = (y) => { const e = Math.min(y, L - y), worn = used && y < 14; return Math.min(R, (worn ? 0.34 : 0.13) + (R - (worn ? 0.34 : 0.13)) * Math.sin(Math.min(1, e / 13) * Math.PI / 2) ** 0.9) * (e < 0.12 ? 0.75 : 1); };
  const ring = (y) => Array.from({ length: N }, (_, i) => {
    const a = i / N * TAU, soft = used ? smooth(5, 0, y) : 0, r = radius(y) * (1 + 0.018 * lumps(a, y * 0.15) + soft * 0.3 * Math.max(0, Math.sin(7 * a + 1))); // splayed fibres
    return [r * Math.cos(a) + soft * soft * 0.55, r * Math.sin(a), y - (y < 0.01 && used ? 0.12 * Math.sin(5 * a) - 0.12 : 0)];
  });
  const rows = (from, to, step) => { const n = Math.ceil((to - from) / step); return Array.from({ length: n + 1 }, (_, i) => ring(from + (to - from) * i / n)); };
  const tip = [ring(0), ring(0.12), ...rows(0.4, cut, 0.45)], rest = [...rows(cut, 14, 0.8), ...rows(18, L - 14, 4), ...rows(L - 13, L - 0.4, 0.8), ring(L - 0.12), ring(L)];
  return { name: 'Toothpick', wear: state, parts: [skin(new Mesh().setBasis(...up), tip, { crease: 50 }).part('toothpick_tip', used ? 'wood_pick_dirty' : 'wood_pick'), skin(new Mesh().setBasis(...up), rest, { crease: 50 }).part('toothpick', 'wood_pick')] };
}

// ---------- cotton swab ----------
const COTTON = { new: 'cotton_clean', wet: 'cotton_wet', used: 'cotton_dirty' };
function cotton(state, seed) { // local z: 0 = tip, up along the stick
  const [d, len] = SWAB.headMm, N = 44, rows = 46, wet = state !== 'new', used = state === 'used', rings = [];
  for (let j = 0; j <= rows; j++) {
    const t = j / rows, z = len * (1 - Math.cos(Math.PI * t * 0.93)) / (1 - Math.cos(Math.PI * 0.93));
    const top = 1 - (Math.max(0, 5 - z) / 5) ** 2.4, tail = mix(0.58, 1, smooth(len, len - 5.5, z)); // round nose, thinner where it meets the stick
    const base = d / 2 * Math.sqrt(Math.max(0.0004, top)) * tail * (wet ? 0.9 : 1);
    rings.push(Array.from({ length: N }, (_, i) => {
      const a = i / N * TAU, wrap = Math.abs(Math.sin((a + z * 0.95 + seed) / 2)) ** 0.6; // the wound layer of cotton
      const r = base * (0.95 + (used ? 0.03 : 0.05) * wrap + (wet ? 0.05 : 0.028) * lumps(a, z * 0.8, seed)) + 0.02;
      const flat = used ? smooth(9, 2, z) : 0;
      return [r * Math.cos(a) * (1 + 0.16 * flat) + 0.5 * flat, r * Math.sin(a) * (1 - 0.3 * flat), z];
    }));
  }
  const m = new Mesh();
  skin(m, rings, { crease: 60 });
  // loose fibres lifting off the wound cotton
  const loose = used ? 6 : wet ? 2 : 5;
  for (let k = 0; k < loose; k++) {
    const a = k * 2.4 + seed, z = 2 + (k * 3.7) % 9, R = d / 2 * 0.82, out = used ? 1.5 : 0.7;
    const p = (da, dz, r) => [r * Math.cos(a + da), r * Math.sin(a + da) * (used && z < 8 ? 0.8 : 1), z + dz];
    tube(m, [p(0, 0, R - 0.3), p(0.12, 0.35, R + out * 0.35), p(0.32, 0.8, R + out * 0.55), p(0.55, 0.9 + 0.3 * Math.sin(k), R + out * 0.45), p(0.8, 0.8, R + out * 0.1)], 0.02, 5);
  }
  return m;
}
// Each end has its own state: buildSwab('used', 'new') has one clean end left.
export function buildSwab(a = 'new', b = 'new') {
  if (!COTTON[a] || !COTTON[b]) throw new Error(`unknown swab state ${a} / ${b}`);
  const L = SWAB.length, r = SWAB.stickDiameter / 2, m = new Mesh().setBasis(...up);
  lathe(m, [[0, 3], [r, 3], [r, L - 3], [0, L - 3]], { seg: 32 });
  const seam = tube(new Mesh(), Array.from({ length: 41 }, (_, i) => { const t = i / 40, q = t * 2.2 * TAU; return [(r - 0.02) * Math.cos(q), 12.5 + t * (L - 25), (r - 0.02) * Math.sin(q)]; }), 0.05, 6); // edge of the rolled paper
  const head = (state, seed, flip) => { const c = cotton(state, seed); return turnInto(c, flip ? (x, y, z) => [x, L - z, y] : (x, y, z) => [x, z, -y]); };
  return { name: 'Cotton swab', wear: `${a}-${b}`, parts: [m.part('swab_stick', 'paper_stick'), seam.part('swab_seam', 'paper_stick'), head(a, 0.4, false).part('swab_cotton_a', COTTON[a]), head(b, 2.1, true).part('swab_cotton_b', COTTON[b])] };
}
// Turns a finished mesh (f must be a plain rotation about the middle, plus a shift).
function turnInto(m, f) {
  const o = f(0, 0, 0);
  for (let i = 0; i < m.p.length; i += 3) { const p = f(...m.p.slice(i, i + 3)), n = f(...m.n.slice(i, i + 3)); for (let k = 0; k < 3; k++) { m.p[i + k] = p[k]; m.n[i + k] = n[k] - o[k]; } }
  return m;
}

// ---------- rubbing alcohol ----------
const inside = [[0, 2.2], [24, 2.2, 2], [35, 3.4, 5.5], [35, 128.6, 13], [9.5, 144, 7], [9.5, 171]];
export function buildAlcohol(level = 1) {
  if (!(level >= 0 && level <= 1)) throw new Error(`alcohol level ${level}`);
  const parts = [], bottle = new Mesh().setBasis(...up);
  const outer = [[0, 1.6], [23, 1.6, 2], [26, 0, 1.2], [36, 0, 6], [36, 14, 0.8], [36.4, 15, 0.6], [36.4, 17, 0.6], [35.95, 18, 0.6], [35.95, 128, 0.6], [36.4, 129, 0.6], [36.4, 130, 14], [12.3, 146, 6], [12.3, 149, 0.3], [14.6, 149.4, 0.5], [14.6, 151, 0.5], [11.4, 151.4, 0.4], [11.4, 171, 0.7]];
  const wall = rounded([...outer, ...inside.toReversed()], { seg: 6 });
  bottle.loft(circle(37, 112), asPath(wall, 37));
  const helix = Array.from({ length: 97 }, (_, i) => { const t = i / 96, a = t * 1.6 * TAU, r = 11.4 - 0.9 + 0.95 * smooth(0, 0.06, t) * smooth(1, 0.94, t); return [r * Math.cos(a), 156 + t * 10, r * Math.sin(a)]; });
  tube(bottle.setBasis(), helix, 0.8, 10);
  parts.push(bottle.part('alcohol_bottle', 'pet_clear'));
  if (level > 0) { // stands level, so it is right only while the bottle is upright
    const top = mix(ALCOHOL.liquid.emptyY, ALCOHOL.liquid.fullY, level) * 1000, pts = [];
    for (const p of rounded(inside, { seg: 6 })) {
      const q = pts.at(-1), n = { ...p, x: Math.max(0, p.x - 0.05), y: p.y + 0.05 };
      if (n.y >= top) { const f = q && n.y > q.y ? (top - q.y) / (n.y - q.y) : 0; pts.push({ ...n, x: mix(q.x, n.x, f), y: top }); break; }
      pts.push(n);
    }
    const r = pts.at(-1).x;
    pts.push(...rounded([[r, top], [r - 1.6, top - 0.7, 1.5], [0, top - 0.75]], { seg: 5 }).map((p) => ({ ...p, x: Math.max(0, p.x) })));
    parts.push(new Mesh().setBasis(...up).loft(circle(37, 96), asPath(pts, 37)).part('alcohol_liquid', 'alcohol_clear'));
  }
  // label: covers the front 220 degrees; the bare strip behind it shows the level. u = 0.5 is the front, v goes up
  const [y0, y1] = ALCOHOL.body.yMm, half = 110 * Math.PI / 180, n1 = 72, label = new Mesh().setBasis(...up);
  const arc = (r, s) => Array.from({ length: n1 + 1 }, (_, i) => { const a = -Math.PI / 2 + s * half * (2 * i / n1 - 1), c = Math.cos(a), q = Math.sin(a); return { x: r * c, y: r * q, nx: s * c, ny: s * q }; });
  const edge = (p, k) => ({ x: p.x, y: p.y, nx: -k * p.y / Math.hypot(p.x, p.y), ny: k * p.x / Math.hypot(p.x, p.y) }), front = arc(36.12, 1), back = arc(35.8, -1); // the two cut ends
  solid(label, [...front, edge(front.at(-1), 1), edge(back[0], 1), ...back, edge(back.at(-1), -1), edge(front[0], -1)], [[0, y0 + 3], [0, y1 - 3]]);
  for (let i = 0; i < label.t.length / 2; i++) { const [x, y, z] = label.p.slice(3 * i, 3 * i + 3); label.t[2 * i] = 0.5 + Math.atan2(x, z) / (2 * half); label.t[2 * i + 1] = (y - y0 - 3) / (y1 - y0 - 6); }
  parts.push(label.part('alcohol_label', 'alcohol_label'));
  // ribbed screw cap with a soft liner inside
  const cap = new Mesh().setBasis(...up), n = 60, ribs = Array.from({ length: n * 4 }, (_, i) => { const a = i / (n * 4) * TAU, k = [0, 1, 1, 0][i % 4]; return { x: (13.7 + 0.55 * k) * Math.cos(a), y: (13.7 + 0.55 * k) * Math.sin(a), nx: Math.cos(a), ny: Math.sin(a) }; });
  const rows = [[0, 1], [0.35, 0.25], [2.2, 0], [27, 0], [30, 0.6], [31.4, 1.6], [32, 3]], flat = (z, r) => circle(r, n * 4).map((p) => [p.x, p.y, z]);
  const shell = [flat(29.8, 12.4), flat(1, 12.4), flat(0, 12.9), ...rows.map(([z, d], j) => ribs.map((p) => { const k = j > 1 && j < 5 ? 1 : 0, r = mix(13.75, Math.hypot(p.x, p.y), k) - d; return [p.nx * r, p.ny * r, z]; })), flat(31.7, 10.2), flat(31.7, 9.8)];
  skin(cap, shell, { crease: 35 });
  lathe(cap, [[0, 28.6], [12.2, 28.6, 0.3], [12.2, 29.9], [0, 29.9]], { seg: 48 });
  parts.push(cap.part('alcohol_cap', 'pp_white', { position: mm(ALCOHOL.cap.position) }));
  return { name: 'Rubbing alcohol', parts };
}

// ---------- glue tube ----------
export function buildGlue(state = 'full') {
  const left = GLUE.states[state], R = GLUE.radiusMm, N = 72, parts = [];
  if (left === undefined) throw new Error(`unknown glue state ${state}`);
  const y0 = 22, LEN = 96, rolled = 46 * (1 - left) ** 0.8, straight = LEN - rolled, step = 1; // sheet length from shoulder to crimp never changes
  // half thickness along the tube: round at the shoulder, flat at the crimp, sinking in as it empties
  const thick = (s) => {
    const live = Math.max(20, straight), full = Math.sqrt(Math.max(0, 1 - Math.max(0, (s - 8) / (LEN - 13)) ** 1.7));
    const pressed = mix(0.1 + 0.22 * left, 1, smooth(live * 0.62, 1, s)) * (s > live - 5 ? 0.35 : 1);
    return Math.max(0.42, R * Math.min(full, left === 1 ? 1 : pressed) - (left < 1 ? 1.3 * left * Math.exp(-(((s - 32) / 9) ** 2)) : 0));
  };
  const halfWidth = (b) => { let lo = b, hi = Math.PI * R / 2; for (let i = 0; i < 30; i++) { const a = (lo + hi) / 2, h = ((a - b) / (a + b)) ** 2; Math.PI * (a + b) * (1 + 3 * h / (10 + Math.sqrt(4 - 3 * h))) < TAU * R ? lo = a : hi = a; } return lo; };
  // middle line: straight up, then rolled towards the back (-Z)
  const line = [], outer = 4.6, innerR = 1.6; let p = [0, 0], q = 0;
  for (let s = 0; s <= LEN + 1e-6; s += step) {
    line.push({ s, z: p[0], y: p[1], q });
    if (s >= straight) q += step / mix(outer, innerR, (s - straight) / Math.max(1, rolled));
    p = [p[0] - Math.sin(q) * step, p[1] + Math.cos(q) * step];
  }
  const rings = line.map(({ s, z, y, q }) => {
    const b = thick(s), a = halfWidth(b), crimp = s > LEN - 5 ? 0.12 * Math.sin((LEN - s) * TAU / 1.7) : 0;
    return Array.from({ length: N }, (_, i) => {
      const t = i / N * TAU - Math.PI / 2, u = a * Math.cos(t), v = b * Math.sin(t) + crimp + (left < 1 && b > 1 ? 0.35 * (1 - left) * lumps(t, s * 0.22) * smooth(4, 14, s) : 0); // dents
      // u across (X), v towards the front (+Z), tilted with the middle line
      return [-u, -(z + v * Math.cos(q)), y0 + y + v * Math.sin(q)];
    });
  });
  // print: u once round, front middle at 0.5; v = 0 at the shoulder, 1 at the crimp
  const body = skin(new Mesh().setBasis(...up), rings, { crease: 50, uv: (x, y, z, i, j) => [i, j] });
  parts.push(body.part('glue_tube', 'glue_tube_print'));
  const neck = lathe(new Mesh().setBasis(...up), [[0.8, 0.1], [1.35, 0, 0.25], [2.1, 12, 0.6], [4.4, 12.6, 0.3], [4.4, 19.4, 0.4], [5.5, 19.8, 0.6], [10.55, 21.6, 0.8], [10.7, 24.5, 0.4], [10.2, 24.5], [9.9, 22.4, 0.5], [0.8, 20.4]], { seg: 64, closed: true, round: 4 });
  tube(neck.setBasis(), Array.from({ length: 121 }, (_, i) => { const t = i / 120, a = t * 3.2 * TAU, r = 4.4 - 0.45 + 0.5 * smooth(0, 0.05, t) * smooth(1, 0.95, t); return [r * Math.cos(a), 13.8 + t * 4.8, r * Math.sin(a)]; }), 0.4, 8);
  parts.push(neck.part('glue_nozzle', 'pp_white'));
  // long ribbed cap; its zero is the open rim, the closed end points down (-Y)
  const n = 24, cap = new Mesh().setBasis(...BASIS.down), wave = (r, k, z) => Array.from({ length: n * 6 }, (_, i) => { const a = i / (n * 6) * TAU, q = r + k * Math.cos(n * a); return [q * Math.cos(a), q * Math.sin(a), z]; });
  skin(cap, [wave(2.0, 0, 13.2), wave(2.7, 0, 1), wave(5.0, 0, 0.4), wave(5.0, 0, -6.2), wave(5.2, 0, -6.6), wave(6.0, 0, -6.6), wave(6.25, 0, -6.2), wave(6.25, 0, -4.6), wave(6.0, 0.28, -3.8), wave(5.2, 0.26, 10), wave(4.4, 0.1, 15), wave(4.1, 0, 15.9), wave(3.3, 0, 16.4)], { crease: 38 });
  parts.push(cap.part('glue_cap', 'cap_red', { position: mm(GLUE.cap.position) }));
  return { name: 'Glue tube', wear: state, parts };
}

// ---------- parts tray ----------
export function buildPartsTray() {
  const [W, , D] = PARTS_TRAY.size, o = roundRect(W, D, 24, 24), y = PARTS_TRAY.floor[1] * 1000, m = new Mesh().setBasis(...up);
  m.loft(o, asPath(rounded([[-16, 0], [-13, 0, 6], [-3.2, 22.6], [-2, 23, 0.4], [-4.2, 22.8, 0.4], [-14.2, y, 7], [-16, y]], { seg: 7 }))).cap(offset(o, -16), [], 0, false).cap(offset(o, -16), [], y, true);
  const rim = Array.from({ length: 21 }, (_, i) => { const a = (i % 20) / 20 * TAU, c = Math.cos(a), s = Math.sin(a); return { x: -2 + 2 * c, y: 22.4 + 2 * s, nx: c, ny: s }; });
  return { name: 'Parts tray', parts: [m.part('parts_tray', 'enamel_white'), new Mesh().setBasis(...up).loft(o, asPath(rim)).part('parts_tray_rim', 'enamel_blue')] };
}

// ---------- tea towel ----------
export function buildTowel() {
  const [W, D] = TOWEL.size, [fw, fd] = TOWEL.flatMm, gap = 0.2, thin = (TOWEL.surfaceY * 1000 - gap) / 4, hem = 1.15, step = 6;
  // half thickness: a stitched double hem on the short sides and at the front of both layers
  const half = (x, fromFront) => mix(hem, thin, Math.min(smooth(8, 10, W / 2 - Math.abs(x)), smooth(8, 10, fromFront)));
  // soft creases that die out before the flat middle
  const crease = (x, u) => {
    const k = Math.min(1, Math.max(smooth(fw / 2, W / 2, Math.abs(x)), smooth(fd / 2, D / 2, Math.abs(u))));
    return k * (2.4 * Math.max(0, Math.sin(x * 0.031 + u * 0.017 + 0.6)) ** 2 + 1.8 * Math.max(0, Math.sin(x * 0.019 - u * 0.043 + 2)) ** 3);
  };
  const skew = (x) => 6 + 4 * x / W, n = Math.round((D - 4) / step), rows = Math.round(W / step), turn = 8; // the top layer lies a little short and askew
  const len = [];
  const rings = Array.from({ length: rows + 1 }, (_, j) => {
    const x = W * (j / rows - 0.5), line = [], bend = 1.2 * Math.sin(x * 0.014) + 0.8 * Math.sin(x * 0.037 + 1); // edges are never quite straight
    const front = -D / 2 + 1.5 + bend, back = D / 2 - 3.5 + bend * 0.6, low = (u) => half(x, u - front);
    const over = (u) => front + skew(x) + (back - front - skew(x)) * (u - front) / (back - front);
    // hem steps get extra points
    const us = [0, 2, 4, 6, 7.5, 8.5, 9.5, 11].map((d) => front + d), more = n - 1;
    for (let i = 1; i <= more; i++) us.push(front + 11 + (back - front - 11) * i / more);
    for (const u of us) line.push([u, low(u) + crease(x, u), low(u)]);
    const b = line.at(-1), h = half(x, 99), top = (u) => 2 * low(u) + gap + half(x, u - front - skew(x)) + crease(x, u) * 1.25;
    const yt = top(back), r = (yt - b[1]) / 2;
    for (let i = 1; i < turn; i++) { const a = -Math.PI / 2 + Math.PI * i / turn; line.push([back + r * 1.5 * Math.cos(a), b[1] + r + r * Math.sin(a), h]); }
    for (const u of us.toReversed()) { const v = over(u) > back ? back : over(u); line.push([v, top(v), half(x, v - front - skew(x))]); }
    const side = (s) => line.map(([u, v, t], i) => {
      const p = line[Math.max(0, i - 1)], q = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      return [u + s * t * (q[1] - p[1]) / l, v - s * t * (q[0] - p[0]) / l, x];
    });
    if (!len.length) line.forEach((p, i) => len.push(i ? len[i - 1] + Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]) : 0));
    return [...side(1), ...side(-1).toReversed()];
  });
  const cols = rings[0].length;
  const uv = (u, v, x, i) => { const k = Math.round(i * cols) % cols; return [x / 64, len[Math.min(k, cols - 1 - k)] / 64]; };
  return { name: 'Tea towel', parts: [skin(new Mesh().setBasis([0, 0, 0], [0, 0, -1], [0, 1, 0], [1, 0, 0]), rings, { ends: 'strip', crease: 50, uv }).part('tea_towel', 'tea_towel_check')] };
}
