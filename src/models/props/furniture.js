// Loose furniture used in the garage and the house. Millimetres. Zero = on the floor, in the middle; +z = the front.
import { circle } from '../geometry.js';
import { FLAT, alongV, box, curve, fillet, plate, profile, puff, random, sheet, soft, solid, taper, tube, turn } from './kit.js';

/** Turned post along +y (legs, spindles). pts = [radius, height, fillet]. */
export const post = (m, x, z, pts, n = 16, tilt = [0, 0]) => {
  const l = Math.hypot(tilt[0], 1, tilt[1]), Y = [tilt[0] / l, 1 / l, tilt[1] / l], a = Math.hypot(Y[1], Y[0]), X = [Y[1] / a, -Y[0] / a, 0];
  const Z = [Y[1] * X[2] - Y[2] * X[1], Y[2] * X[0] - Y[0] * X[2], Y[0] * X[1] - Y[1] * X[0]];
  m.setBasis([x, 0, z], X, Z, Y); // z of the lathe runs up the post
  turn(m, pts, n, { uv: alongV });
  return m.setBasis();
};

/** Joe's starting table: an old farmhouse kitchen table, 1400 x 700 x 750. Four top boards, apron, square tapered legs, one drawer. */
export const TABLE = { w: 1400, d: 700, h: 750, top: 28 };
export function table() {
  const { w, d, h, top } = TABLE, parts = [], r = random(7), ends = [-350, -168, 6, 182, 350], x = w / 2 - 62, z = d / 2 - 62, under = h - top;
  for (let i = 0; i < 4; i++) {
    const lift = r() * 0.5; // boards of an old top never sit perfectly level
    parts.push(solid(`top_board_${i + 1}`, 'pine_worn', (m) => box(m, [-w / 2, w / 2], [under - lift, h - lift], [ends[i] + 0.4, ends[i + 1] - 0.4], i % 3 ? 1.6 : 3.5, { uo: 911 * i, vo: 170 * i })));
  }
  parts.push(solid('apron', 'paint_wood_grey', (m) => {
    for (const s of [-1, 1]) box(m, s < 0 ? [-x - 4, -x + 18] : [x - 18, x + 4], [under - 100, under], [-z, z], 2, { grain: 'z', vo: 80 * s });
    box(m, [-x, x], [under - 100, under], [-z - 4, -z + 18], 2);
    box(m, [-x, -232], [under - 100, under], [z - 18, z + 4], 2); box(m, [232, x], [under - 100, under], [z - 18, z + 4], 2);
    box(m, [-232, 232], [under - 14, under], [z - 18, z + 4], 1.5); box(m, [-232, 232], [under - 100, under - 88], [z - 18, z + 4], 1.5);
    for (const s of [-1, 1]) box(m, [s * 245 - 9, s * 245 + 9], [under - 100, under - 70], [-z, z - 18], 2, { grain: 'z' }); // drawer runners
  }));
  const leg = solid('leg_1', 'paint_wood_grey', (m) => m.setBasis([0, 0, 0], [1, 0, 0], [0, 0, -1], [0, 1, 0]) && legShape(m, under));
  [[-1, 1], [1, 1], [1, -1], [-1, -1]].forEach(([a, b], i) => parts.push({ ...leg, name: `leg_${i + 1}`, position: [a * x / 1000, 0, b * z / 1000], rotation: [0, [0, 1, 2, 3][i] * Math.PI / 2, 0] }));
  parts.push(solid('drawer', 'paint_wood_grey', (m) => {
    m.setBasis([0, under - 51, z + 4]); box(m, [-229, 229], [-34, 34], [-16, 6], 3); m.setBasis();
    for (const s of [-1, 1]) box(m, s < 0 ? [-224, -212] : [212, 224], [under - 84, under - 22], [z - 420, z - 12], 1.5, { grain: 'z' });
    box(m, [-212, 212], [under - 84, under - 78], [z - 420, z - 12], 1); box(m, [-212, 212], [under - 84, under - 22], [z - 420, z - 408], 1.5);
  }));
  parts.push(solid('drawer_knob', 'wood_handle', (m) => turn(m.setBasis([0, under - 51, z + 10]), [[0, 0], [9, 0], [8, 10, 4], [17, 20, 7], [15, 29, 7], [0, 31]], 28)));
  return parts;
}
function legShape(m, h) { // square 58 mm block under the top, tapering to 38 mm at the floor, softened edges
  taper(m, plate(-29, 29, -29, 29, 4, 3), [[0.6, 0], [0.655, 4], [0.66, 8], [0.99, h - 114], [1, h - 108], [1, h]]);
}

/** Wooden kitchen chair with a spindle back. Seat 450 high. finish = material of all wood parts. */
export function chair(finish = 'paint_wood_grey') {
  const H = 450, seat = fillet([[-205, -190, 60], [205, -190, 60], [225, 200, 90], [-225, 200, 90]], { seg: 8 }), parts = [];
  parts.push(solid('seat', finish, (m) => {
    m.setBasis([0, H - 34, 0], ...FLAT);
    const flip = seat.map((p) => ({ x: p.x, y: -p.y, nx: p.nx, ny: -p.ny })).reverse(); // wide side to the front (+z)
    taper(m, flip, [[0.88, 0], [0.93, 2], [0.985, 12], [1, 20], [0.995, 27], [0.975, 32], [0.94, 33.5], [0.86, 32], [0.76, 27], [0.6, 24], [0.3, 23]], { uv: (x, y) => [x / 64, y / 64] });
  }));
  const legs = [[10, 0, 2], [13, 60, 8], [18, 170, 20], [14, 200, 5], [19, 212, 5], [14, 224, 5], [19, 300, 20], [14, H - 24]];
  parts.push(solid('legs', finish, (m) => {
    for (const s of [-1, 1]) for (const f of [-1, 1]) post(m, s * (f > 0 ? 205 : 190), f > 0 ? 195 : -205, [[0, 0], ...legs, [0, H - 24]], 16, [-s * 0.11, -f * 0.09]);
    const rail = (a, b) => tube(m, [0, 0.25, 0.5, 0.75, 1].map((t) => a.map((v, i) => v + (b[i] - v) * t)), (t) => 8 + 4 * Math.sin(Math.PI * t), { n: 10 });
    for (const s of [-1, 1]) rail([s * 185, 185, 178], [s * 170, 185, -188]);
    rail([-178, 185, 0], [178, 185, 0]);
  }));
  const top = (u) => [u * 215, 930 - 14 * u * u, -205 + 42 * u * u - 42]; // curved top rail, leaning back
  parts.push(solid('back', finish, (m) => {
    for (const u of [-0.72, -0.43, -0.14, 0.14, 0.43, 0.72]) { const a = [u * 170, H - 14, -150 + 18 * u * u], b = top(u); b[1] -= 25; tube(m, [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => a.map((v, i) => v + (b[i] - v) * t)), (t) => 6 + 3.2 * Math.sin(Math.PI * t), { n: 10 }); }
    for (const s of [-1, 1]) { const a = [s * 182, H - 14, -135], b = top(s * 0.93); b[1] -= 25; tube(m, Array.from({ length: 9 }, (_, i) => a.map((v, k) => v + (b[k] - v) * i / 8)), (t) => 11 + 3 * Math.sin(3 * Math.PI * t), { n: 14 }); }
    const n = 24, W = 80;
    sheet(m, (v, u) => { const p = top(u * 2 - 1), e = 1 - Math.pow(Math.abs(u * 2 - 1), 8) * 0.35; return [p[0], p[1] + (v - 0.5) * W * e, p[2] - (v - 0.5) * 10]; }, 6, n, 20, { uv: (v, u) => [u * 430 / 64, v * W / 64] });
  }));
  return parts;
}

/** Six-way power strip, 300 mm, with its cord. Zero in the middle of the underside; cord = points in millimetres, from the strip's end. */
export function powerStrip(cord) {
  const L = 300, sock = [-95, -55, -15, 25, 65, 105];
  return [solid('power_strip', 'plastic_white', (m) => {
    m.setBasis([0, 0, 0], ...FLAT);
    const holes = sock.flatMap((x) => [plate(x - 8, x - 6, 0, 8, 0.6, 1), plate(x + 6, x + 8, 0.5, 7.5, 0.6, 1), circle(2.6, 12).map((p) => ({ ...p, x: p.x + x, y: p.y - 7 }))]), o = plate(-L / 2, L / 2, -26, 26, 10, 5);
    m.loft(o, profile([[-3, 0], [0, 0, 2], [0, 34, 5], [-5, 34]])).cap(o.map((p) => ({ ...p, x: p.x - 3 * p.nx, y: p.y - 3 * p.ny })), [], 0, false);
    m.cap(o.map((p) => ({ ...p, x: p.x - 5 * p.nx, y: p.y - 5 * p.ny })), holes, 34);
    for (const h of holes) m.loft(h, profile([[0, 34], [0, 22]])).cap(h, [], 22);
  }), solid('power_strip_switch', 'plastic_orange', (m) => { m.setBasis([-128, 34, 0], [1, 0, 0], [0, 0, -1], [0, 1, 0]); box(m, [-8, 8], [-11, 11], [-3, 4], 1.5); }),
  solid('power_strip_cord', 'plastic_white', (m) => { tube(m, [[-168, 14, 0], [-149, 14, 0]], 6.5, { n: 12, cap: 'flat' }); tube(m, curve([[-160, 14, 0], ...cord], 8), 3.6, { n: 8 }); })];
}
/** Three-pin plug pushed into a wall outlet (wall space, zero on the outlet's face), cord leaving downwards. */
export const plug = (name, material = 'plastic_white') => solid(name, material, (m) => {
  m.slab(plate(-13, 13, -15, 15, 6, 4), 0, 22, 3); m.setBasis([0, -8, 12], [1, 0, 0], [0, 0, 1], [0, -1, 0]); turn(m, [[0, 0], [8, 0], [8, 12, 2], [4.5, 26, 3], [0, 26]], 14);
});

/** Cushion with a piped edge, lying flat. Zero in its middle. */
export function cushion(name, material, [w, h, d], { swell = [6, 16, 6], wrinkle = 3, step = 45, pipe = true } = {}) {
  const half = [w / 2, h / 2, d / 2], f = puff(half, swell, wrinkle);
  return solid(name, material, (m) => {
    soft(m, [w, h, d], h * 0.36, step, f);
    if (pipe) for (const s of [-1, 1]) {
      const o = plate(-w / 2 + 2, w / 2 - 2, -d / 2 + 2, d / 2 - 2, h * 0.36, 4), pts = [];
      o.forEach((p, i) => { const q = o[(i + 1) % o.length], n = Math.max(1, Math.round(Math.hypot(q.x - p.x, q.y - p.y) / 60)); for (let k = 0; k < n; k++) pts.push(f([p.x + (q.x - p.x) * k / n, s * (h / 2 - h * 0.16), p.y + (q.y - p.y) * k / n])); });
      tube(m, pts, 4, { n: 6, closed: true });
    }
  });
}

/** Curtain panel hanging in folds from y = 0 down to -h. gather = how much narrower it hangs than it is wide. */
export const curtain = (name, w, h, { folds = 7, depth = 34, material = 'fabric_curtain', flare = 1.12, seed = 1 } = {}) => solid(name, material, (m) => {
  const r = random(seed), ph = Array.from({ length: folds + 1 }, () => (r() - 0.5) * 0.9);
  sheet(m, (u, v) => {
    const k = u * folds, i = Math.min(folds - 1, Math.floor(k)), p = ph[i] + (ph[i + 1] - ph[i]) * (k - i), drop = 1 - v;
    return [(u - 0.5) * w * (1 + (flare - 1) * drop) + 8 * drop * Math.sin(u * 9 + 3 * drop), -h * drop, (0.55 + 0.45 * drop) * depth * Math.sin(k * 2 * Math.PI + p * drop * 2.2) + 6 * Math.sin(drop * 5 + u * 4)];
  }, folds * 10, 14, 1.6, { uv: (u, v) => [u * w * 1.9 / 64, v * h / 64] });
});
/** Curtain rod with rings and finials. Zero at the rod's middle. */
export const curtainRod = (name, len, material = 'steel_dark') => solid(name, material, (m) => {
  tube(m, [[-len / 2, 0, 0], [len / 2, 0, 0]], 9, { n: 14 });
  for (const s of [-1, 1]) {
    m.setBasis([s * len / 2, 0, 0], [0, 1, 0], [0, 0, s], [s, 0, 0]); turn(m, [[0, 0], [12, 0, 1], [12, 8, 2], [8, 12, 3], [19, 26, 12], [14, 44, 12], [0, 50]], 20); m.setBasis();
    tube(m, [[s * (len / 2 - 60), 0, 0], [s * (len / 2 - 60), -4, -50], [s * (len / 2 - 60), -4, -68]], 5, { n: 8 });
    m.setBasis([s * (len / 2 - 60), -4, -72]); turn(m, [[0, 0], [20, 0], [20, 4, 2], [0, 5]], 20); m.setBasis();
  }
});

/** Lamp shade (hollow cone), open top and bottom. */
export const shade = (name, r0, r1, h, material = 'paper_white') => solid(name, material, (m) => turn(m.setBasis([0, 0, 0], ...FLAT), [[r0 - 2, 0], [r0, 0, 0.8], [r1, h, 0.8], [r1 - 2, h, 0.8], [r0 - 2, 0]], 40));

/** Row of books standing on y = 0, from x = 0 to the right, spines on +z. Returns one part. */
export const books = (name, width, seed, { depth = 150, low = 180, high = 245 } = {}) => solid(name, 'book_covers', (m) => {
  const r = random(seed);
  for (let x = 0; x < width - 14;) {
    const t = Math.min(width - x, 14 + r() * 30), h = low + r() * (high - low), d = depth * (0.8 + 0.2 * r()), c = Math.floor(r() * 8), v0 = m.t.length;
    box(m, [x + 0.5, x + t - 0.5], [0, h], [-d, 0], 2.5, { grain: 'y' });
    for (let i = v0; i < m.t.length; i += 2) { m.t[i + 1] = m.t[i] * 64 / h; m.t[i] = (c + 0.5) / 8; } // one plain colour each, v runs up the spine
    x += t;
  }
});
