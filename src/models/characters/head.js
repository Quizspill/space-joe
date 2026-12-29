// Joe's head and neck. Local frame in mm: 0 = middle of the line between the ear holes, +Y up, +Z out of the face, +X his left.
// Sizes are average adult male ones: head 155 wide, 197 deep, 226 chin to crown, pupils 64 apart.
import { Field, trunk, egg, ball, limb, vine, mirrored, turned, axes, mesh, thin, unwrap, joined, mirrorX, cord, lathe, lines, curve, ridge, step, bump, clamp, lerp, noise, random, V, UV_TILE_MM } from './sculpt.js';
import { EYE } from './rig.js';

const R = 12.1, PI = Math.PI; // eyeball radius
// eyelid opening: half height above/below the pupil line at distance s along the eye (-1 inner corner .. 1 outer corner)
const HALF = 14.6, lidTop = (s) => 3.5 * Math.sqrt(Math.max(0, 1 - s * s)) * (1 + 0.1 * s) + 1.1 * s, lidLow = (s) => -4.4 * Math.max(0, 1 - s * s) ** 0.62 + 1.1 * s;
const inEye = (x, y) => { // > 0 inside the opening, roughly in mm
  const s = (x - EYE[0]) / HALF;
  return Math.min(lidTop(s) - (y - EYE[1]), y - EYE[1] - lidLow(s), (1 - Math.abs(s)) * HALF);
};

const EAR = { at: [71, -1, -7], turn: axes(-0.12, 0.33, 0.08) }; // tilted back, standing out from the head
const rim = vine([[8, 4], [15, 7], [20, 14], [20.5, 23], [15, 31], [6, 34.5], [-4, 33], [-12, 26], [-15, 15], [-14.5, 4], [-11, -7], [-7, -15]].map(([z, y], i, a) => [3.2 + 2 * Math.sin(i / a.length * PI), y, z, i < 1 ? 1.6 : 2.3 + 0.5 * Math.sin(i / a.length * PI)]).map(([x, y, z, r]) => [x, y - 2, -z + 4, r]));
function ear() { // local: x out, y up, z forward
  const F = new Field();
  F.add(egg([0.5, 9, 0], [3.4, 26, 16.5]), 2);
  F.add(egg([1, -19, 4], [4, 9.5, 8]), 5); // lobe
  F.add(rim, 2.2);
  F.add(vine([[4, 25, -1, 1.2], [5.2, 16, -7, 2.4], [5.6, 6, -9, 2.5], [5, -4, -6, 2.2], [4.5, -9, 1, 2]]), 3.5); // inner fold
  F.cut(egg([6, 1, 1], [7.5, 9.5, 7.5]), 3.5); // bowl
  F.cut(egg([5.5, 17, 3], [3.2, 6.5, 5]), 3);
  F.add(egg([4.8, 0, 10], [2.6, 5, 3.4]), 3); // the little flap in front of the ear hole
  F.add(egg([-6, 3, 2], [9, 20, 12]), 7); // root
  return F;
}

let field;
export function headField() {
  if (field) return field;
  const H = field = new Field(), both = (f, k) => H.add(mirrored(f), k), off = (f, k) => H.cut(mirrored(f), k);
  // skull
  H.add(egg([0, 40, -4], [75, 88, 95]), 1);
  H.add(egg([0, 42, 30], [58, 52, 60.5]), 24);
  both(limb([54, 40, 20], [50, 58, 34], 14), 26);
  // face: half width, depth in front of z = 35
  H.add(trunk([[-90, 0, 35, 20, 44, 30, 2.3], [-80, 0, 35, 32, 52, 45, 2.4], [-64, 0, 35, 44, 55, 52, 2.5], [-45, 0, 35, 51, 58, 55, 2.3], [-20, 0, 35, 61, 57, 60, 2.3], [5, 0, 35, 65, 54, 60, 2.4], [30, 0, 35, 63, 55, 60, 2.4], [50, 0, 35, 56, 50, 60, 2.4]], 10), 14);
  // jaw
  both(limb([49, -50, 14], [18, -78, 74], 12, 11), 14);
  both(limb([49, -50, 14], [60, 0, 8], 11, 9), 14);
  H.add(egg([0, -81, 81], [16, 12, 14.5]), 13); both(egg([8, -84, 84], [8, 8, 9]), 10);
  // cheekbones
  both(egg([49, -7, 62], [16, 11, 20]), 15); both(limb([51, -2, 55], [63, 0, 12], 4, 4), 24);
  both(egg([39, -30, 65], [19, 23, 18]), 20);
  // brow
  both(vine([[7, 28, 86.5, 7], [22, 33, 84.5, 7.5], [38, 34, 75, 7.5], [49, 27, 62, 7]]), 13);
  // eye sockets
  off(egg([33, 15, 98], [19, 13, 17]), 13); off(egg([17, 13, 97], [6, 12, 9]), 9);
  // nose
  H.add(limb([0, 22, 88], [0, -14, 106.5], 5.6, 7.4), 10);
  H.add(limb([0, -6, 92], [0, -20, 94], 12, 13), 12);
  H.add(egg([0.3, -20, 109.5], [9, 8.4, 9.8]), 6);
  both(egg([3.6, -20.5, 111.5], [4.6, 5, 6]), 5);
  both(egg([12.4, -24.5, 98.5], [6.2, 7.6, 10]), 5);
  H.add(limb([0, -29.5, 98], [0, -27, 113], 3.2, 3.6), 5);
  off(turned([7.2, -30.5, 104.5], axes(0.25, 0.3, 0.2), egg([0, 0, 0], [3.4, 5.2, 6.8])), 2.2);
  off(vine([[18.5, -17, 97, 0.8], [20.5, -24, 95, 1], [18, -31, 95, 0.8]]), 5);
  // mouth
  H.add(egg([0, -50, 70], [33, 27, 31]), 14);
  off(vine([[2.9, -33, 104.5, 0.2], [3.2, -43, 105.5, 0.6]].map((p) => [0, p[1], p[2] + 0.6, p[3] + 1.2])), 5); // groove under the nose
  both(vine([[2.8, -47.2, 102, 3.2], [9, -48.2, 100.4, 3.4], [17, -50.2, 95.8, 2.4], [23.5, -51.4, 90.6, 1]]), 3.2);
  H.add(vine([[-20, -53.8, 92.6, 1.6], [-11, -57, 98.4, 3.7], [0, -57.6, 100.4, 4.4], [11, -57, 98.4, 3.7], [20, -53.8, 92.6, 1.6]]), 3.2);
  off(vine([[0, -52.6, 106.2, 0.7], [6, -51.9, 105, 0.7], [13, -52.2, 101, 0.7], [20, -52, 95.6, 0.7], [25.5, -51, 91.4, 0.8]]), 2.4);
  both(egg([30, -54, 82], [6, 8, 7]), 8); // corner pads
  off(egg([0, -68, 104], [17, 3.8, 9]), 9); // hollow above the chin
  off(vine([[20, -27, 98, 0.2], [27, -38, 95, 0.2], [32, -49, 91, 0.2]]), 9); // smile line, faint
  // lids: a thin cap over the eyeball, slit open
  both(turned(EYE, axes(0, 0, 0), egg([0, 0, 0.6], [R + 2.3, R + 1.5, R + 1.1])), 3.4);
  both(egg([19.5, 15.5, 82], [4, 3.5, 4]), 4); // inner corner
  off((x, y, z) => Math.max(-inEye(x, y), EYE[2] + 2 - z), 0.9);
  H.cut(mirrored(vine([[21, 23.4, 90, 0.4], [28, 26.6, 91, 0.6], [37, 26.8, 89, 0.6], [46, 22.6, 81.5, 0.4]])), 2.6); // fold of the upper lid
  // ears
  const E = ear(); both((x, y, z) => EAR.f(x, y, z), 5); H.ops.at(-1).ear = true;
  EAR.f = turned(EAR.at, EAR.turn, (x, y, z) => E.at(x, y, z));
  // neck
  H.add(trunk([[-220, 0, -40, 74, 66, 66, 2.1], [-185, 0, -34, 66, 58, 58, 2.1], [-150, 0, -30, 60, 57, 55, 2.1], [-115, 0, -20, 56, 56, 56, 2.1], [-80, 0, -10, 54, 54, 60, 2.1], [-40, 0, -4, 53, 45, 66, 2], [0, 0, 0, 50, 40, 66, 2]], 8), 16);
  both(limb([56, -28, -14], [16, -168, 22], 10, 8), 12); // long neck muscle
  H.add(egg([0, -112, 33], [9, 13, 9]), 9); // Adam's apple
  // nobody's face is the same on both sides, and skin is never perfectly even
  H.puff((x, y, z) => 0.55 * noise(x / 50 + 3, y / 50, z / 50) + 0.22 * noise(x / 13, y / 13, z / 13 + 4) * step(0, 60, z), 1);
  return H;
}

// ---------- where hair grows: 0 = bare skin .. 1 = full hair ----------
export function hairline(x, y, z) {
  const a = Math.abs(x), wob = 1.8 * noise(x / 5, y / 5, z / 5);
  const front = 75 - 9 * bump(a, 41, 14) + wob + 3 * noise(x / 12 + 2, 7); // forehead: higher in the middle, dipping at the temples
  const top = step(front - 3, front + 3, y + 0.18 * Math.max(0, z - 60));
  const before = step(3.5, -3.5, z - SIDEBURN(y, 0) + wob);                       // edge towards the face
  const below = step(-4, 4, y - NAPE(z, 0) + wob);                                 // edge above the neck
  const ear = a > 50 ? step(0.92, 1.2, Math.hypot((y - 7) / 35, (z + 9) / 20) + 0.02 * wob) : 1;
  return Math.max(top * step(63, 69, y), before * below * ear);
}
const SIDEBURN = curve([[-20, 12], [-6, 16], [8, 24], [24, 41], [42, 57], [60, 64], [74, 66]]), NAPE = curve([[-95, -52], [-60, -50], [-42, -38], [-31, -14], [-26, 0], [2, 0], [5, -13], [20, -13]]);
const stubble = (x, y, z) => { // shaved beard: jaw, chin, upper lip
  const a = Math.abs(x), low = step(-26, -42, y - 0.34 * Math.max(0, a - 30) - 0.12 * (60 - z) * (a > 40 ? 1 : 0)), lip = step(-32, -36, y) * step(30, 20, a);
  return Math.max(low, lip) * step(-128, -104, y) * step(-12, 6, z) * (1 - lipMask(x, y, z));
};
function lipMask(x, y, z) {
  if (z < 84) return 0;
  const a = Math.abs(x), top = -44.6 + 1.7 * bump(a, 4.5, 3) - 1.6 * bump(a, 0, 2) - 0.33 * Math.max(0, a - 5) , low = -62.4 + 0.012 * a * a;
  return step(top + 0.7, top - 0.7, y) * step(low - 0.8, low + 0.8, y) * step(26, 22, a);
}
export function tintHead(p) {
  const [x, y, z] = p, a = Math.abs(x);
  const lip = lipMask(x, y, z), beard = stubble(x, y, z) * (0.85 + 0.3 * noise(x / 5, y / 5, z / 5)), hair = hairline(x, y, z);
  const cheek = Math.exp(-(((a - 42) / 17) ** 2) - (((y + 16) / 15) ** 2)) * step(30, 60, z), nose = Math.exp(-((a / 13) ** 2) - (((y + 21) / 12) ** 2)) * step(92, 104, z);
  const earRed = a > 66 && z < 12 && Math.abs(y) < 40 ? step(70, 80, a) : 0, under = Math.exp(-(((a - 31) / 13) ** 2) - (((y - 5) / 4) ** 2)) * step(60, 75, z);
  const lidEdge = z > 78 && a < 50 ? bump(inEye(a, y), 0, 1.1) : 0, slit = z > 88 ? bump(y, -52.6, 0.9) * step(26, 20, a) : 0;
  const brow = browMask(a, y) * step(60, 66, z), nostril = Math.exp(-(((a - 7) / 3.4) ** 2) - (((y + 30) / 3) ** 2)) * step(96, 100, z);
  const red = clamp(0.32 * cheek + 0.42 * nose + 0.45 * earRed + 0.4 * lidEdge + 0.18 * under), l = 1 + 0.04 * noise(x / 14, y / 14, z / 14) - 0.07 * under - 0.3 * slit - 0.55 * nostril;
  let c = [l * (1 + 0.02 * red), l * (1 - 0.24 * red), l * (1 - 0.22 * red)];
  const to = (t, m) => { c = c.map((v, i) => lerp(v, v * t[i], m)); };
  to([0.84, 0.62, 0.62], lip); to([0.8, 0.8, 0.83], 0.8 * clamp(beard)); to([0.36, 0.29, 0.25], 0.75 * brow); to([0.17, 0.13, 0.11], 0.92 * hair);
  return c;
}
const browLine = (a) => 33.5 + 0.17 * (a - 14) - 0.0105 * Math.max(0, a - 36) ** 2; // centre height of the eyebrow
const browMask = (a, y) => step(9, 14, a) * step(55, 49, a) * bump(y, browLine(a), lerp(5.2, 2.2, step(20, 54, a)));

// ---------- hair: a combed mass with real grooves, plus loose locks that break up its edge and outline ----------
function lock(F, root, flow, len, wide, lift, i, seg, sides = 5) {
  let p = F.snap(root), dir = V.norm(flow);
  const pts = [], ups = [];
  for (let k = 0; k <= seg; k++) {
    const n = V.norm(F.normal(...p)), t = k / seg;
    dir = V.norm(V.sub(dir, V.mul(n, V.dot(dir, n))));
    dir = V.norm(V.add(dir, V.cross(n, dir), 0.4 * noise(p[0] / 15, p[1] / 15, p[2] / 15 + 9) + 0.16 * (random(i, 5) - 0.5)));
    pts.push(V.add(p, n, -0.8 + lift * (Math.sin(Math.min(1, t * 1.25) * PI / 2) + 0.35 * t * random(i, 6)))); ups.push(n);
    p = F.snap(V.add(p, dir, len / seg), 2);
  }
  const g = cord(pts, (t) => wide * (0.6 + 0.4 * Math.sin(Math.min(1, 0.25 + t * 1.2) * PI / 2)) * (1 - t ** 3) + 0.1, { sides, flat: 0.5, up: (_, k) => ups[k], close: false });
  g.UV = g.UV.map(([u, v]) => [u, v * UV_TILE_MM / len]); // 0 at the root, 1 at the tip
  return g;
}
const CROWN = V.norm([8, 88, -44]), SIDE = V.norm(V.cross(CROWN, [0, 0, 1])), FRONT = V.cross(SIDE, CROWN), MID = [0, 34, -4];
// comb coordinates: round = which strand (angle about the crown, in a slight swirl), down = mm from the crown
function comb(x, y, z) {
  const d = V.norm([x - MID[0], y - MID[1], z - MID[2]]), away = Math.acos(clamp(V.dot(d, CROWN), -1, 1));
  return { round: Math.atan2(V.dot(d, SIDE), V.dot(d, FRONT)) + 0.5 * away, down: away * 92 };
}
const flowAt = (p) => { const a = comb(...p), e = 2, up = V.norm(V.sub(p, MID)); // along the comb lines, away from the crown
  const g = [0, 1, 2].map((k) => { const q = [...p]; q[k] += e; let d = comb(...q).round - a.round; if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; });
  const f = V.norm(V.cross(up, V.norm(g))); return V.dot(f, V.sub(p, V.add(MID, CROWN, 90))) > 0 ? f : V.mul(f, -1); };
const topShare = (y, z) => step(58, 88, y + 0.1 * z);
export function hairDepth(x, y, z) {
  const grow = hairline(x, y, z); if (grow < 0.02) return -3;
  const { round, down } = comb(x, y, z), c = Math.cos(round), s = Math.sin(round), top = topShare(y, z);
  const strand = (f, l) => ridge(c * f + 5, s * f + 5, down / l);
  const full = lerp(4.2, lerp(10, 15.5, step(-40, 60, z)), top), bite = lerp(1.1, 4.6, top);
  return lerp(-2.2, full, step(0.05, lerp(0.95, 1.3, top), grow)) - bite * (0.55 * strand(4.5, 60) + 0.5 * strand(12, 60)) - lerp(0.8, 1.1, top) * strand(26, 70) + lerp(0.4, 1.6, top) * noise(c * 3, s * 3, down / 26);
}
function hairMass(H, keep) {
  const F = new Field([{ t: 0, f: new Field(H.ops.filter((o) => !o.ear), H.slack), k: 1 }], 18).puff((x, y, z) => hairDepth(x, y, z), 0);
  const g = mesh(F, lines([-100, 1.8], [100, 1.8]), lines([-60, 1.8], [160, 1.8]), lines([-125, 1.8], [110, 1.8]), { relax: 2 });
  g.T = g.T.filter((t) => t.some((i) => hairDepth(...g.P[i]) > -1.6));
  const t = thin(g, keep);
  // strand texture: u = across the strands, v = root (0) at the crown to tip
  return { F, g: unwrap(t, () => ({ angle: (p) => comb(...p).round, uv: (p, a) => [2 + a * 60 / UV_TILE_MM, comb(...p).down / UV_TILE_MM] })) };
}
function hair(F) {
  const out = [], N = 2100;
  for (let i = 0; i < N; i++) {
    const h = 1 - 2 * (i + 0.5) / N, a = i * 2.39996323, r = Math.sqrt(1 - h * h), d = [r * Math.cos(a), h, r * Math.sin(a)];
    if (h < -0.5) continue;
    const c = [0, 30, -5], p = F.hit(V.add(c, d, 170), c), grow = hairline(...p), top = topShare(p[1], p[2]), edge = step(1, 0.5, grow);
    if (grow < 0.35 || random(i, 1) > lerp(0.12 + 0.6 * edge, 0.62, top)) continue;
    // front hair is brushed up and over to his right, the rest follows the comb lines
    const front = top * step(40, 72, p[2]);
    const flow = V.add(V.mix(flowAt(p), [-0.85, 0.45, 0.25], 0.75 * front), [random(i, 2) - 0.5, random(i, 3) - 0.5, random(i, 4) - 0.5], 0.45);
    const len = lerp(9, 27, top) * (0.75 + 0.5 * random(i, 7)), wide = lerp(0.8, 1.7, top) * (0.75 + 0.5 * random(i, 8));
    out.push({ ...lock(F, p, flow, len, wide, lerp(0.9, 3.6, top) * (0.6 + 0.7 * random(i, 9)), i, top > 0.4 ? 5 : 3, 4), shade: 0.7 + 0.45 * random(i, 10) });
  }
  return out;
}
function brows(F) {
  const out = [];
  for (let i = 0; i < 260; i++) {
    const t = Math.sqrt(random(i, 21)) * 0.3 + random(i, 20) * 0.7, a = 11 + 41 * t, half = lerp(4.2, 1.2, step(0.35, 1, t)), y = browLine(a) + (random(i, 22) * 2 - 1) * half;
    const p = F.hit([a, y, 130], [a, y, 30]), up = lerp(1.1, -0.35, step(0, 0.6, t)) + 0.4 * (random(i, 23) - 0.5);
    out.push({ ...lock(F, p, [1, up, -0.3], lerp(5.5, 7.5, random(i, 24)), 0.45, 0.7, i + 5000, 2, 3), shade: 0.8 + 0.4 * random(i, 25) });
  }
  return out;
}
function lashes(F) {
  const out = [];
  for (const [n, lid, len, up] of [[34, lidTop, 7.2, 1], [22, lidLow, 3.8, -1]]) for (let i = 0; i < n; i++) {
    const s = lerp(-0.8, 0.96, (i + 0.5) / n), x = EYE[0] + HALF * s, y = EYE[1] + lid(s) + up * 0.5, z = EYE[2] + Math.sqrt(Math.max(10, (R + 1) ** 2 - (x - EYE[0]) ** 2 - (y - EYE[1]) ** 2));
    const l = len * (0.75 + 0.35 * random(i, 30)) * (0.7 + 0.4 * step(-0.8, 0.5, s)), fan = 0.55 * s + 0.15 * (random(i, 31) - 0.5);
    const at = (t) => [x + fan * l * t, y + up * l * (-0.1 * t + 0.62 * t * t), z - 0.4 + l * (0.85 * t - 0.25 * t * t)];
    out.push(cord([0, 0.35, 0.7, 1].map(at), (t) => 0.2 * (1 - t) + 0.03, { sides: 3, up: [1, 0, 0], close: false }));
  }
  return joined(out);
}

// ---------- eyeball: texture is a flat front view, pupil centre at uv 0.5, 0.5, iris edge at radius 0.24, outer rim 0.5 ----------
const IRIS = 5.9;
export function eyeball() {
  const prof = [[0, R - 1.5], [2, R - 1.5], [2.05, R - 1.45], [3.5, R - 1.28], [5, R - 1.32], [IRIS - 0.1, R - 1.5], [IRIS + 0.05, Math.sqrt(R * R - IRIS * IRIS)]];
  for (let a = 32; a <= 100; a += 6) prof.push([R * Math.sin(a * PI / 180), R * Math.cos(a * PI / 180)]);
  const g = lathe(prof.reverse(), 40, EYE, [0, 0, 1], [1, 0, 0]);
  g.UV = g.P.map(([x, y]) => [0.5 + (x - EYE[0]) / (2 * R), 0.5 + (y - EYE[1]) / (2 * R)]);
  return g;
}
export function cornea() {
  const prof = []; for (let i = 0; i <= 8; i++) { const r = 6.6 * i / 8; prof.push([r, R + 1.0 - 0.0405 * r * r + 0.02]); }
  return lathe(prof.reverse(), 32, EYE, [0, 0, 1], [1, 0, 0]);
}
export const tintEye = (p) => {
  const s = p[0] < 0 ? -1 : 1, x = p[0] * s - EYE[0], y = p[1] - EYE[1], r = Math.hypot(x, y), a = Math.atan2(y, x);
  if (r < 2.02) return [0.01, 0.01, 0.012];
  if (r < IRIS) { const k = 0.75 + 0.35 * noise(a * 7, 3) - 0.55 * step(4.7, 5.9, r) + 0.35 * bump(r, 3, 1.1); return [0.20 * k, 0.17 * k, 0.09 * k]; } // hazel
  const pink = step(8, 12, Math.abs(x)); return [0.62, 0.585 - 0.12 * pink, 0.55 - 0.14 * pink].map((v) => v * lerp(1, 0.55, step(1.5, 5.5, y)));
};

// Charts: the face is one flat front view (uv 0..1 over 200 x 256 mm, middle at x = 0, y = -26), the rest is wrapped round the head at real size.
const faceChart = { uv: (p) => [0.5 + p[0] / 200, 0.5 + (p[1] + 26) / 256] };
const headChart = { angle: (p) => Math.atan2(p[0], -p[2]), uv: (p, a) => [2 + a * 80 / UV_TILE_MM, p[1] / UV_TILE_MM] };

export function buildHead(keep) {
  const F = headField(), g = thin(mesh(F, lines([-100, 3.2], [-60, 2.4], [-52, 1.45], [52, 1.45], [60, 2.4], [100, 3.2]), lines([-208, 5], [-100, 2.6], [-90, 1.45], [48, 1.45], [70, 4], [140, 5]), lines([-108, 5], [0, 3], [50, 2.4], [70, 1.4], [126, 1.4])), keep, tintHead);
  const skin = unwrap(g, (p, n) => (n[2] > 0.25 && p[2] > 45 && p[1] > -100 ? faceChart : headChart));
  const mass = hairMass(F, 17000), strands = hair(mass.F), brow = brows(F), lash = lashes(F);
  return { field: F, skin, mass, hair: strands, brows: [...brow, ...brow.map((b) => ({ ...mirrorX(b), shade: b.shade }))], lash };
}
// upper lid skin follows the eyelid bone, so Joe can blink and sleep
export const lidShare = ([x, y, z]) => {
  const a = Math.abs(x), dx = a - EYE[0], dy = y - EYE[1], r = Math.hypot(dx, dy, z - EYE[2]);
  if (z < EYE[2] || r > R + 5) return 0;
  const s = dx / HALF; return step(1.12, 0.7, Math.abs(s)) * step(-0.8, 0.6, dy - lidLow(clamp(s, -1, 1)) - 2.2) * step(10.5, 5.5, dy);
};
