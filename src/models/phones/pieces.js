// Building blocks for the inside of a phone, drawn on a Kit (../components/kit.js). Millimetres.
// Local frame of everything that lies on a board: z = 0 is the surface, +z points away from it, x/y centred.
import { Kit, Path, roundRect, circle, offset, move, poly, roundPoly, rng, curve } from '../components/kit.js';
import { UV_TILE_MM, Mesh, polar } from '../geometry.js';
import { thread, unitUV, pill } from './shell.js';
import { printUV, atlasOf, PRINT_ATLASES } from './prints.js';

const TAU = 2 * Math.PI;

// Sharp little block, turned by a (degrees): 12 triangles. For the hundreds of tiny parts on a phone board.
export function brick(m, x, y, w, h, z0, z1, a = 0) {
  const c = Math.cos(a * TAU / 360), s = Math.sin(a * TAU / 360), P = (u, v, z) => [x + u * c - v * s, y + u * s + v * c, z];
  const face = (N, pts, a0, b0) => { const i = pts.map((p, k) => m.vert(...p, ...N, [(k === 1 || k === 2 ? a0 : 0) / UV_TILE_MM + x * 0.07, (k > 1 ? b0 : 0) / UV_TILE_MM + y * 0.07])); m.tri(i[0], i[1], i[2]); m.tri(i[0], i[2], i[3]); };
  const u = w / 2, v = h / 2, t = z1 - z0;
  face([0, 0, 1], [P(-u, -v, z1), P(u, -v, z1), P(u, v, z1), P(-u, v, z1)], w, h);
  face([0, 0, -1], [P(-u, v, z0), P(u, v, z0), P(u, -v, z0), P(-u, -v, z0)], w, h);
  face([c, s, 0], [P(u, -v, z0), P(u, v, z0), P(u, v, z1), P(u, -v, z1)], h, t);
  face([-c, -s, 0], [P(-u, v, z0), P(-u, -v, z0), P(-u, -v, z1), P(-u, v, z1)], h, t);
  face([s, -c, 0], [P(-u, -v, z0), P(u, -v, z0), P(u, -v, z1), P(-u, -v, z1)], w, t);
  face([-s, c, 0], [P(u, v, z0), P(-u, v, z0), P(-u, v, z1), P(u, v, z1)], w, t);
}

// ---------- parts on the board ----------
// size: L x W x height, terminal length
export const TINY = { '01005': [0.4, 0.2, 0.2, 0.1], '0201': [0.6, 0.3, 0.3, 0.15], '0402': [1.0, 0.5, 0.5, 0.25], '0603': [1.6, 0.8, 0.8, 0.35] };
const BODY = { cap: 'ceramic_tan', grey: 'ceramic_grey', res: 'ceramic_dark', bead: 'ferrite_bead' };
export function tiny(k, size, x, y, a = 0, kind = 'cap') {
  const [L, W, H, t] = TINY[size], h = kind === 'res' ? H * 0.6 : H;
  if (k.mid) { brick(k.m('tin_plate'), x, y, L, W, 0.01, h * 0.97, a); brick(k.m(BODY[kind]), x, y, L - 2 * t, W * 1.02, 0, h, a); return; } // same outline and colours, without the solder crumbs
  const c = Math.cos(a * TAU / 360), s = Math.sin(a * TAU / 360), d = (L - t) / 2;
  brick(k.m(BODY[kind]), x, y, L - 2 * t + 0.02, W * 0.94, 0.02, h * 0.96, a);
  for (const f of [1, -1]) { brick(k.m('tin_plate'), x + f * d * c, y + f * d * s, t, W, 0.01, h, a); brick(k.m('solder'), x + f * (L / 2 + 0.04) * c, y + f * (L / 2 + 0.04) * s, 0.12, W * 0.9, 0, h * 0.4, a); }
}
// Moulded power coil: grey block with two metal ends that wrap under it
export function coil(k, x, y, a = 0, [L = 2, W = 1.6, H = 0.9] = []) {
  k.in([x, y, 0], { rz: a }, () => {
    k.box('inductor_plain', L, W, 0.05, H, { e: 0.08, r: 0.12 });
    for (const s of [1, -1]) { k.box('tin_plate', L * 0.2, W * 0.86, 0.01, H * 0.42, { cx: s * (L * 0.4 + 0.03), e: 0.03 }); brick(k.m('solder'), s * (L / 2 + 0.07), 0, 0.14, W * 0.8, 0, 0.16); }
  });
}
// Chip soldered on a grid of balls: the outer balls show under its edge. finish: material of the body. damage: 'burnt' | 'cracked' | 'chipped'
export function bga(k, { w, h, t = 0.7, print, tint, ball = 0.22, pitch = 0.5, finish = atlasOf(print), damage, balls = true, dot = true }) {
  const z = balls ? 0.16 : 0.03, uv = finish.startsWith(PRINT_ATLASES[0]) ? printUV(print, w, h) : undefined, o = roundRect(w, h, 0.12, 2), e = 0.04, m = k.m(finish);
  const pit = damage === 'burnt' ? [crater(Math.min(w, h) * 0.2)] : damage === 'chipped' ? [move(crater(Math.min(w, h) * 0.13), w * 0.29, -h * 0.29)] : [];
  const pin1 = dot && w > 1.4 && h > 1.4 ? [move(circle(Math.min(0.3, w * 0.06), 12), -w / 2 + 0.55, h / 2 - 0.55)] : [], blank = () => (uv ? uv(-w / 2 + 0.05, -h / 2 + 0.05) : [0.1, 0.1]);
  m.loft(o, new Path(0, z).line(0, t - e).arc('z', -e, t, 2), { uv: uv && blank }).cap(o, [], z, false, uv && blank).cap(offset(o, -e), [...pin1, ...pit], t, true, uv);
  k.in([0, 0, t], {}, () => { for (const d of pin1) k.m(finish).pocket(d, 0, 0.04, true, uv); });
  if (pit.length) k.in([0, 0, t], {}, () => {
    k.m(finish).pocket(pit[0], 0, t * 0.32, true, uv && blank);
    k.m('silicon_die').slab(offset(pit[0], -0.12), -t * 0.34, -t * 0.2, 0.03, { seg: 1 }); // the bare chip inside shows
    if (damage === 'burnt') soot(k, Math.min(w, h) * 0.62);
  });
  if (damage === 'cracked') k.in([0, 0, t], {}, () => crackLines(k.m('chip_crack'), [[-w * 0.5, -h * 0.2], [w * 0.5, h * 0.28]], w, h, 3, 0.05));
  if (balls) { // row of solder balls that can be seen under the edge
    const ring = [], nx = Math.floor((w - 0.5) / pitch), ny = Math.floor((h - 0.5) / pitch);
    for (let i = 0; i <= nx; i++) for (const s of [1, -1]) ring.push([(i - nx / 2) * pitch, s * (h / 2 - 0.2)]);
    for (let j = 1; j < ny; j++) for (const s of [1, -1]) ring.push([s * (w / 2 - 0.2), (j - ny / 2) * pitch]);
    if (k.mid) for (const [x, y] of ring) brick(k.m('solder'), x, y, ball * 0.9, ball * 0.9, 0, z + 0.01);
    else for (const [x, y] of ring) k.in([x, y, 0], {}, () => k.turn('solder', [[0, 0], [ball * 0.42, 0], [ball * 0.5, 0.08], [ball * 0.42, z + 0.01], [0, z + 0.01]], 6));
  }
}
const crater = (r) => circle(1, 26).map((p) => { const a = Math.atan2(p.ny, p.nx), f = r * (1 + 0.16 * Math.sin(3 * a + 1) + 0.09 * Math.sin(7 * a)); return { x: f * p.nx, y: f * p.ny, nx: p.nx, ny: p.ny }; });
// Black halo burnt into whatever lies around it
export function soot(k, r) {
  const edge = (f, s) => circle(1, 90).map((p) => { const a = Math.atan2(p.ny, p.nx), R = r * f * (1 + 0.13 * Math.sin(3 * a + s) + 0.08 * Math.sin(5 * a + 2 * s) + 0.05 * Math.sin(11 * a + 3 * s) + 0.03 * Math.sin(23 * a + s)); return { x: R * p.nx, y: R * p.ny, nx: p.nx, ny: p.ny }; });
  [1.12, 1, 0.86, 0.7, 0.52, 0.34].forEach((f, i) => k.m('phone_soot').slab(edge(f, 1 + i * 0.35), 0, 0.01 + i * 0.006, 0.002, { seg: 1 })); // thin see-through layers: dark in the middle, fading out
  const q = rng(Math.round(r * 50)); for (let i = 0; i < 26; i++) { const a = q() * TAU, d = r * (1 + 0.6 * q() ** 2), s = 0.03 + 0.07 * q(); k.m('phone_soot').slab(move(circle(s, 8), d * Math.cos(a), d * Math.sin(a)), 0, 0.012, 0.002, { seg: 1 }); }
}
// Shield can: thin folded tin with a soldered frame. holes: vents
export function can(k, { w, h, t = 1.2, outline, vents = [[-0.3, 0.3], [0.32, -0.28]], pits = [], print }) {
  const o = outline ? roundPoly(outline, 0.35, 3) : roundRect(w, h, 0.4, 4), m = k.m('shield_can'), box = outline ? null : [w, h];
  const holes = box ? vents.map(([x, y]) => move(circle(0.28, 12), x * w, y * h)) : pits.map(([x, y]) => move(circle(0.28, 12), x, y)); // pits: vent holes of a shaped shield, in mm
  m.loft(o, new Path(-0.12, 0.1).line(0, 0.1).line(0, t - 0.15).arc('z', -0.15, t, 3)).cap(offset(o, -0.15), holes, t).loft(o, new Path(-0.12, t - 0.1).line(-0.12, 0.1)).cap(offset(o, -0.12), holes, t - 0.1, false);
  for (const v of holes) m.loft(v, new Path(0, t).line(0, t - 0.1));
  k.m('solder').loft(o, new Path(0.22, 0).arc('d', 0, 0.16, 2).line(-0.14, 0.16).line(-0.14, 0).line(0.22, 0));
  if (print && box) k.m(atlasOf(print)).slab(roundRect(Math.min(w * 0.62, 4), Math.min(h * 0.4, 4), 0.1, 2), t, t + 0.03, 0.005, { uv: printUV(print, Math.min(w * 0.62, 4), Math.min(h * 0.4, 4)), seg: 1 });
}
// Low press-fit socket for a flat cable: black frame, two rows of gold contacts, tinned corner feet. Long side along x.
export function socket(k, { n = 24, W = 2.4, pitch = 0.35, crust: rot = false, coax }) {
  if (coax) return k.box('contact_gold', 2.5, 2.5, 0.01, 0.16, { e: 0.02, r: 0.3 }).turn('port_insert', [[0, 0.15], [1.05, 0.15], [1.05, 0.3], [0, 0.3]], 24).turn('contact_gold', [[0.62, 0.29], [0.95, 0.29], [0.95, 0.75], [0.9, 0.8], [0.66, 0.8], [0.62, 0.76], [0.62, 0.29]], 28).turn('contact_gold', [[0, 0.29], [0.16, 0.29], [0.16, 0.66], [0, 0.72]], 12); // round plug of an aerial wire
  const L = n / 2 * pitch + 1.3;
  k.box('port_insert', L, W, 0.02, 0.35, { e: 0.03, r: 0.2 }).m('port_insert').slab(roundRect(L, W, 0.25, 4), 0.3, 0.72, 0.05, { seg: 1, holes: [roundRect(L - 0.7, W - 0.75, 0.15, 4)] });
  k.box('port_insert', L - 1.35, W * 0.26, 0.3, 0.62, { e: 0.04, r: 0.1 });
  for (let i = 0; i < n / 2; i++) for (const s of [1, -1]) {
    const x = (i - (n / 2 - 1) / 2) * pitch;
    brick(k.m('contact_gold'), x, s * (W / 2 - 0.33), pitch * 0.5, 0.16, 0.34, 0.66); brick(k.m('contact_gold'), x, s * (W / 2 + 0.1), pitch * 0.5, 0.3, 0, 0.1);
  }
  for (const s of [1, -1]) k.box('contact_gold', 0.34, W * 0.62, 0.02, 0.76, { cx: s * (L / 2 - 0.12), e: 0.03 });
  if (rot) crustOn(k, L * 0.8, W, 9);
}
export const socketSize = ({ n = 24, W = 2.4, pitch = 0.35 }) => [n / 2 * pitch + 1.3, W + 0.5];
// The matching plug on the end of a flat cable: steel stiffener on top. z = 0 is the board under the socket.
export function press(k, { n = 24, W = 2.4, pitch = 0.35, coax, tail = 0 }) {
  if (coax) return k.turn('contact_gold', [[0.98, 0.35], [1.2, 0.35], [1.22, 0.9], [1.12, 1.02], [0, 1.02], [0, 0.9], [0.98, 0.9], [0.98, 0.35]], 28).in([0, 0, 0], { rz: tail }, () => k.box('contact_gold', 1.7, 1.1, 0.42, 1, { cx: 1.75, e: 0.08, r: 0.2 })); // tail: the way the wire leaves
  const L = n / 2 * pitch + 1.3;
  k.box('port_insert', L - 0.8, W - 0.85, 0.45, 0.8, { e: 0.04, r: 0.12 });
  for (let i = 0; i < n / 2; i++) for (const s of [1, -1]) brick(k.m('contact_gold'), (i - (n / 2 - 1) / 2) * pitch, s * (W / 2 - 0.46), pitch * 0.45, 0.08, 0.46, 0.78);
  k.box('flex_black', L + 0.3, W + 0.35, 0.8, 0.92, { e: 0.03, r: 0.3 }).box('stiffener_steel', L + 0.1, W + 0.15, 0.92, 1.1, { e: 0.03, r: 0.3, n: 4 });
}
// White and green crust in small lumps
export function crustOn(k, w, h, count, seed = 5) {
  const r = rng(seed);
  for (let c = 0; c < count; c++) { // clumps: a few bigger lumps in the middle, fine grains around them
    const x = (r() - 0.5) * w, y = (r() - 0.5) * h, green = r() < 0.6;
    for (let i = 0; i < 9; i++) { const d = 0.75 * r() ** 0.7, g = r() * TAU, a = (0.05 + 0.2 * r()) * (1.15 - d); k.in([x + d * Math.cos(g), y + d * Math.sin(g), 0], { rz: r() * 360 }, () => k.turn((r() < 0.8) === green ? 'corrosion_green' : 'corrosion_white', [[0, 0], [a, 0], [a * 0.96, a * 0.3], [a * 0.72, a * 0.62], [a * 0.35, a * 0.8], [0, a * 0.84]], 10, { wob: (t) => 1 + 0.12 * Math.sin(3 * t + i) + 0.08 * Math.sin(5 * t + c) })); }
  }
}

// ---------- cables, screws, posts ----------
// Flat cable along points; it lies flat, w wide. t = thickness; side: the direction across the cable, needed only for a hairpin bend
export function flex(k, pts, w, { t = 0.12, step = 1.2, material = 'flex_black', round, side } = {}) {
  const line = pts.length > 2 ? curve(pts, step) : pts;
  if (round) return k.sweep(material, line, circle(w / 2, 10), { up: [0, 0, 1], uv: (u, v) => [u / w, v / UV_TILE_MM] }); // aerial wire
  k.sweep(material, line, side ? roundRect(w, t, t * 0.3, 2) : roundRect(t, w, t * 0.3, 2), { up: side ?? [0, 0, 1], uv: (u, v) => [Math.min(1, u / (w + t)), v / UV_TILE_MM] });
}
// Small machine screw. Origin = where the head bears, +z = the way it comes out. kinds: cross (PH000), three-point (TRI0), hexagon post
export function smallScrew({ drive, mm, headR = 0.85, headH = 0.38, threadR = 0.6, turn = 0, stripped = 0 }) {
  const m = new Mesh(), head = circle(headR, 24), reach = headR * 0.6;
  const arm = drive === 'PH000' ? (a) => Math.abs(Math.sin(2 * a)) : (a) => Math.abs(Math.sin(1.5 * a)), half = drive === 'PH000' ? 0.13 : 0.16, sharp = drive === 'PH000' ? 0.5 : 0.75;
  const R = (f) => (a) => { const s = (reach ** -6 + (arm(a - turn) * sharp / half) ** 6) ** (-1 / 6) * f; return s + (reach * 0.85 * f - s) * stripped; };
  const mouth = polar(R(1), 48), floor = -headH * 0.1;
  m.loft(head, new Path(-0.04, 0).arc('d', 0, 0.04, 1).line(0, headH * 0.6).arc('z', -0.12, headH, 3)).cap(offset(head, -0.12), [mouth], headH).cap(offset(head, -0.04), [], 0, false);
  m.loft(mouth, new Path(0, headH).line(-0.03, floor)).cap(offset(mouth, -0.03), [], floor);
  return thread(m, -mm, floor - 0.02, threadR - 0.1, 0.1, 10, Math.max(6, Math.ceil(mm / 0.25 * 2.5)), 0.25);
}
// Threaded post that a cover screw goes into
export function post(k, r, z0, z1, bore = 0.55) {
  k.turn('screw_steel', [[0, z0], [r, z0], [r, z1 - 0.06], [r - 0.06, z1], [bore, z1], [bore, z1 - 0.7], [0, z1 - 0.7]], 20);
}
// Bent spring finger that grounds the screen or a cover
export function finger(k, a = 0, { L = 2.2, w = 0.8, h = 0.9 } = {}) {
  k.in([0, 0, 0], { rz: a }, () => { k.box('contact_gold', L * 0.5, w * 1.3, 0, 0.12, { cx: -L * 0.3, e: 0.02 }); k.strip('contact_gold', [[-L * 0.3, 0.1], [L * 0.32, h * 0.72], [L * 0.5, h], [L * 0.62, h * 0.7]], w, 0.09); });
}

// ---------- cracks in glass ----------
// Thin bright split lines lying in a surface at z = 0, as closed slivers. pts = a rough line; w x h = the area it must stay in.
export function crackLines(m, pts, w, h, seed, width = 0.09, jitter = 0.05) {
  const r = rng(seed), L = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), N = Math.max(2, Math.round(l / 3));
    for (let j = 1; j <= N; j++) { const t = j / N, d = j === N && i === pts.length - 1 ? 0 : (r() - 0.5) * 2 * Math.min(1.1, l * jitter); L.push([a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) / l * d, a[1] + (b[1] - a[1]) * t + (b[0] - a[0]) / l * d]); }
  }
  sliver(m, L, width);
}
// Closed flat ribbon along a line, thinning out to a point at the far end
export function sliver(m, L, width, high = 0.012, low = -0.03) {
  const n = L.length, base = m.p.length / 3;
  L.forEach((p, i) => { // per point: ridge, two sides, and the same two sides again for the flat underside
    const a = L[Math.max(0, i - 1)], b = L[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l, y = (b[0] - a[0]) / l, d = width / 2 * (0.12 + 0.88 * (1 - i / (n - 1)));
    m.vert(p[0], p[1], high, 0, 0, 1, [0, i * 0.05]);
    for (const [k, h] of [[0.7, 0.7141], [0, -1]]) for (const s of [1, -1]) m.vert(p[0] + s * x * d, p[1] + s * y * d, low, s * x * k, s * y * k, h, [s * 0.02, i * 0.05]);
  });
  for (let i = 0; i + 1 < n; i++) { const a = base + 5 * i, b = a + 5; m.tri(a, b, b + 1); m.tri(a, b + 1, a + 1); m.tri(a, a + 2, b + 2); m.tri(a, b + 2, b); m.tri(a + 3, b + 3, b + 4); m.tri(a + 3, b + 4, a + 4); }
  for (const [k, f] of [[0, 1], [n - 1, -1]]) { const a = base + 5 * k, p = L[k], q = L[k + f], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, d = [(p[0] - q[0]) / l, (p[1] - q[1]) / l, 0], v = [0, 1, 2].map((t) => { const o = 3 * (a + t); m.p.push(m.p[o], m.p[o + 1], m.p[o + 2]); const N = m.b ? [0, 1, 2].map((c) => m.b[1][c] * d[0] + m.b[2][c] * d[1]) : d; m.n.push(...N); m.t.push(0, 0); return m.p.length / 3 - 1; }); f > 0 ? m.tri(v[0], v[1], v[2]) : m.tri(v[0], v[2], v[1]); }
}
/** Spider web of a hit at (x, y) on a w x h pane with corner radius r: long splits to the edges, broken rings and a crushed middle. */
export function impact(m, x, y, w, h, r, seed) {
  const q = rng(seed), inside = (p) => { const a = Math.max(0, Math.abs(p[0]) - (w / 2 - r)), b = Math.max(0, Math.abs(p[1]) - (h / 2 - r)); return Math.abs(p[0]) < w / 2 && Math.abs(p[1]) < h / 2 && a * a + b * b < r * r; };
  const spokes = Array.from({ length: 13 }, (_, i) => (i + 0.8 * (q() - 0.5)) / 13 * TAU), rays = [];
  for (const a of spokes) {
    const full = q() < 0.55 ? 1e3 : 12 + 30 * q(), L = [[x + Math.cos(a) * 0.7, y + Math.sin(a) * 0.7]]; let d = 0.7, t = a;
    while (d < full) { const s = 1.6 + 2.6 * q(); t += (q() - 0.5) * 0.22; const last = L.at(-1), p = [last[0] + Math.cos(t) * s, last[1] + Math.sin(t) * s]; if (!inside(p)) break; L.push(p); d += s; }
    if (L.length > 1) { sliver(m, L, 0.24); rays.push(L); }
    if (L.length > 7 && q() < 0.7) { // side branch
      const b = L[4 + Math.floor(q() * (L.length - 6))], S = [b]; let u = t + (q() < 0.5 ? 0.6 : -0.6);
      for (let i = 0; i < 9; i++) { u += (q() - 0.5) * 0.25; const e = S.at(-1), p = [e[0] + Math.cos(u) * 2.4, e[1] + Math.sin(u) * 2.4]; if (!inside(p)) break; S.push(p); }
      if (S.length > 1) sliver(m, S, 0.16);
    }
  }
  for (const R of [1.5, 3, 5.2, 8.5, 13]) for (let i = 0; i < spokes.length; i++) { // pieces of ring between two spokes
    if (q() < (R > 6 ? 0.55 : 0.2)) continue;
    const a = spokes[i], b = spokes[(i + 1) % spokes.length] + (i + 1 === spokes.length ? TAU : 0), at = (t, f) => [x + Math.cos(t) * R * f, y + Math.sin(t) * R * f], L = [at(a, 1), at((a + b) / 2, 0.93 + 0.08 * q()), at(b, 1)];
    if (L.every(inside)) sliver(m, L, 0.15);
  }
  for (let i = 0; i < 16; i++) { // crushed glass in the middle
    const a = q() * TAU, d = 1.3 * Math.sqrt(q()), s = 0.12 + 0.26 * q(), c = [x + Math.cos(a) * d, y + Math.sin(a) * d];
    if (inside(c)) brick(m, ...c, s * 1.8, s * (0.6 + 0.8 * q()), -0.04, 0.02 + 0.03 * q(), q() * 180);
  }
  return m;
}
export { Kit, Mesh, Path, roundRect, circle, offset, move, poly, roundPoly, rng, curve, unitUV, pill, polar };
