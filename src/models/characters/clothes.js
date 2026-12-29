// Joe's clothes, in model space (mm, see rig.js): flannel shirt with rolled sleeves over a T-shirt, worn jeans, canvas shoes.
// Folds are real shape, not painted on; they gather where cloth really gathers (elbows, waist, crotch, knees, ankles).
import { Field, trunk, egg, limb, vine, curve, mesh, thin, unwrap, sheet, cord, lathe, joined, mirrorX, lines, step, bump, clamp, lerp, noise, ridge, tucked, V, UV_TILE_MM } from './sculpt.js';
import { Q, JOINTS, UPPER_ARM, FOREARM } from './rig.js';

const PI = Math.PI, TOP = JOINTS.upper_arm_l.at, ARM = JOINTS.upper_arm_l.turn, WRIST_Y = -(UPPER_ARM + FOREARM);
const ax = Q.rot(ARM, [1, 0, 0]), ay = Q.rot(ARM, [0, 1, 0]);
export const inArm = (x, y, z) => { x = Math.abs(x) - TOP[0]; y -= TOP[1]; return [x * ax[0] + y * ax[1], x * ay[0] + y * ay[1], z - TOP[2]]; }; // either arm, shoulder at 0, hand at -Y
export const fromArm = (p) => V.add(TOP, Q.rot(ARM, p));
const rectangle = (x, y, x0, x1, y0, y1, r = 4) => { const a = Math.abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r, b = Math.abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r; };
const patch = (d, thick) => thick * step(0.9, -1.1, d) - 0.45 * bump(d, -5, 1.1); // sewn-on cloth: a raised edge and a stitch line

// ---------- shirt ----------
const sleeve = trunk([[-342, 0, 0, 49, 51, 48, 2], [-300, 0, 0, 51, 53, 50, 2], [-270, 2, -1, 54, 55, 54, 2], [-200, 1, 0, 57, 58, 58, 2], [-110, 0, 0, 62, 63, 65, 2], [-40, 0, 0, 63, 67, 67, 2], [0, -6, 0, 50, 60, 60, 2]], 10);
const cuff = trunk([[-349, 0, 0, 53, 55, 52, 2], [-325, 0, 0, 57, 59, 56, 2], [-297, 0, 0, 55.5, 57, 54, 2]], 7), hole = trunk([[-400, 0, 0, 45.5, 47, 45, 2], [-318, 0, 0, 45.5, 47, 45, 2]], 6);
function sleeveFolds(x, y, z, seed) { // arm frame
  const a = Math.atan2(z, x), c = Math.cos(a), s = Math.sin(a), roll = step(-296, -302, y);
  const elbow = bump(y, -275, 62) * (0.55 + 0.45 * step(-0.3, 0.8, s)), upper = step(-20, -80, y) * step(-290, -200, y);
  return (1 - roll) * (5 * elbow * ridge(y / 27 + 0.9 * s + 0.4 * c, 0.9 * c + seed, 0.9 * s) + 3.6 * upper * ridge(y / 60 + 1.5 * s + 0.8 * c, 0.8 * c + seed + 4, 0.8 * s) - 0.6 * bump(y, -14, 1.6))
    + roll * (1.5 * ridge(y / 13 + 0.5 * s + 0.3 * noise(c * 2, s * 2, seed), 0.7 * c + seed, 0.7 * s) - 1.7 * bump(y + 3.5 * c + 2 * noise(2 * c, 2 * s, seed + 3), -325, 2.2)); // two turns of the roll
}
const body = trunk([[800, 0, -10, 188, 122, 132, 2.3], [860, 0, -10, 186, 119, 132, 2.3], [930, 0, -10, 182, 116, 130, 2.3], [1010, 0, -10, 172, 112, 116, 2.3], [1090, 0, -12, 160, 112, 104, 2.3], [1190, 0, -16, 162, 119, 104, 2.3],
  [1300, 0, -20, 173, 128, 108, 2.4], [1380, 0, -22, 174, 118, 108, 2.4], [1440, 0, -22, 156, 97, 100, 2.3], [1490, 0, -20, 112, 73, 84, 2.2], [1530, 0, -16, 77, 63, 68, 2.1], [1566, 0, -14, 68, 60, 62, 2.1]], 6);
const neckline = (z) => 1511 - 0.42 * z; // slants down to the front
const HEM = (a) => 858 + 46 * Math.abs(Math.sin(a)) ** 3; // shirt tails: longer in front and behind
const V_LOW = 1436, vOpen = (y) => 2 + (y - V_LOW) * 0.36; // unbuttoned at the neck
export const BUTTONS = [1426, 1336, 1248, 1160, 1072, 984, 896];

const torso = () => new Field().add(body, 1)
  .add((x, y, z) => shoulderLine(Math.abs(x), y, z), 34).add((x, y, z) => deltoid(Math.abs(x), y, z), 26)
  .add((x, y, z) => chest(Math.abs(x), y, z), 30);
const shoulderLine = limb([52, 1506, -26], [172, 1457, -17], 32, 46), deltoid = egg([188, 1436, -15], [50, 62, 58]), chest = egg([72, 1335, 72], [56, 48, 34]);
function shirtFolds(x, y, z) {
  const a = Math.atan2(x, z + 15), c = Math.cos(a), s = Math.sin(a), side = Math.abs(s), front = step(0, 0.5, c);
  const q = inArm(x, y, z), arm = step(-35, -60, q[1]) * step(100, 70, Math.hypot(q[0], q[2]));
  let d = 0;
  if (arm < 1) {
    const lx = Math.abs(x), pit = Math.hypot(lx - 165, (y - 1390) * 0.8), spoke = Math.atan2(y - 1390, 165 - lx); // folds fan out from the armpit
    d += 5 * bump(pit, 85, 60) * step(1440, 1390, y) * ridge(spoke * 2.6 + 3 * Math.sign(x), pit / 150, front * 3 + 1);
    d += 5 * bump(y, 1035, 95) * ridge(y / 46 + 1.6 * s + noise(s * 2, c * 2, 1), 1.3 * c, 1.3 * s + 8) * (0.45 + 0.55 * side); // blousing at the waist
    d += 5.5 * step(1190, 930, y) * ridge(a * 2.3 + 0.15 * noise(y / 90, 3), y / 260, 5); // hanging folds
    d += 3 * step(0.2, -0.5, c) * bump(y, 1250, 130) * ridge(x / 55, y / 210, 9);
    d += 1.6 * noise(x / 60, y / 60, z / 60 + 2);
    if (c > 0.4) d *= step(8, 40, Math.abs(x)) * 0.75 + 0.25; // the button band stays flatter
    if (c > 0.2 && x > 30) d *= lerp(0.45, 1, step(-6, 14, rectangle(x, y, 49, 135, 1250, 1378))); // flatter under the pocket
    if (c < 0) d -= 0.8 * bump(y, 1418 + 6 * Math.abs(x) / 100, 1.6); // yoke seam across the back
    d += y < 1370 && y > 900 ? 0.9 * bump((side > 0.9 ? z + 14 : 99), 0, 3) - 0.6 * bump(side > 0.9 ? z + 10 : 99, 0, 1.4) : 0; // side seam
  }
  return d * (1 - arm) + (arm ? arm * sleeveFolds(...q, x < 0 ? 11 : 5) : 0);
}
let shirt;
export function shirtField() {
  if (shirt) return shirt;
  const F = shirt = torso();
  F.add((x, y, z) => sleeve(...inArm(x, y, z)), 24);
  F.puff(shirtFolds, 5).cut((x, y, z) => { const q = inArm(x, y, z); return Math.max(q[1] + 306, Math.hypot(q[0], q[2]) - 90); }, 1);
  return F;
}
const TEE = 5.5;
function neckAndV(F) { // neck hole, and the open V at the throat with softly rolled edges
  return F.clip((x, y, z) => y - neckline(z) - 4 - 1.5 * Math.max(0, Math.abs(x) - 60), 2).cut((x, y, z) => (z < 0 ? 99 : Math.max(Math.abs(x) - vOpen(y), V_LOW - y) * 0.94), 4);
}
export function buildShirt(keep, shirtTint) {
  const F = shirtField(), cutOut = neckAndV(new Field([...F.ops], F.slack)).clip((x, y, z) => HEM(Math.atan2(x, z)) + 9 - y, 1);
  const g = thin(mesh(cutOut, lines([-460, 6.5], [460, 6.5]), lines([855, 7], [1180, 6.5], [1300, 6], [1590, 6]), lines([-170, 6.5], [150, 6])), keep, shirtTint);
  const main = unwrap(g, clothChart);
  // hem band
  const hem = sheet((u, v) => {
    const a = u * 2 * PI, d = [Math.sin(a), 0, Math.cos(a)], y = HEM(a) + v * 21, c = [0, y, -10], p = F.hit(V.add(c, d, 330), c);
    return V.add(p, d, 0.6 + 1.2 * (1 - v));
  }, 120, 3, 2.6, { loop: true });
  hem.UV = hem.P.map((p) => [2 + Math.atan2(p[2] + 15, p[0]) * 165 / UV_TILE_MM, p[1] / UV_TILE_MM]);
  return { F: cutOut, main, hem: rewrap(hem), collar: collar(F), buttons: buttons(F), ...shirtPieces(F) };
}
const torsoChart = { angle: (p) => Math.atan2(p[2] + 15, p[0]), uv: (p, a) => { // cut at his right side seam; higher up the threads run straight instead of round
  const h = p[2] + 15 > 0 ? PI / 2 : -PI / 2, mid = h + 2 * PI * Math.round((a - h) / (2 * PI)), round = a * 165, flat = mid * 165 - Math.sign(h) * p[0];
  return [2 - lerp(round, flat, step(1290, 1400, p[1])) / UV_TILE_MM, p[1] / UV_TILE_MM];
} };
const sleeveChart = { angle: (p) => { const q = inArm(...p); return Math.atan2(q[2], q[0]); }, uv: (p, a) => [2 + a * 56 / UV_TILE_MM, inArm(...p)[1] / UV_TILE_MM] }; // cut along the inside seam
const yokeChart = { uv: (p) => [p[0] / UV_TILE_MM, p[2] / UV_TILE_MM] }; // the shoulders are cut from cloth lying flat on top
const clothChart = (p, n) => { const q = inArm(...p); return q[1] < -14 && Math.hypot(q[0], q[2]) < 86 ? sleeveChart : n[1] > 0.6 && p[1] > 1440 ? yokeChart : torsoChart; };
const rewrap = (g) => unwrap(g, () => torsoChart);

function collar(F) { // a stand round the neck, then the fall folded over it; undone, so the points lie open on the chest
  const top = 30, open = 0.42;
  const at = (u, v) => {
    const a = lerp(open, 2 * PI - open, u), s = Math.sin(a), c = Math.cos(a), front = step(0.25, 0.9, c), lean = 1 + 0.13 * step(-0.2, 0.9, c);
    let r, h;
    if (v < 0.36) { const t = v / 0.36; r = lerp(2, -1, t); h = t * top; }
    else if (v < 0.5) { const t = (v - 0.36) / 0.14 * PI; r = -1 + 3.6 * (1 - Math.cos(t)); h = top + 3.6 * Math.sin(t); }
    else { const t = (v - 0.5) / 0.5; r = 6.2 + 15 * t; h = top - t * lerp(41, 74, front ** 1.5); }
    let p = [s * (70 * lean + r), 0, c * (64 + r) - 15]; p[1] = neckline(p[2]) - 4 + h * lerp(1, 0.86, front);
    if (v > 0.5) { p[0] += Math.sign(s) * 20 * front * (v - 0.5) * 2; for (let i = 0; i < 5; i++) { const d = F.at(...p) - 2.6; if (d < 0) p = V.add(p, V.norm(F.normal(...p)), -d); else if (d > 0 && v > 0.62) p = V.add(p, V.norm(F.normal(...p)), -d * step(0.62, 0.95, v) * 0.8); } }
    return p;
  };
  const g = sheet(at, 46, 18, 1.9); g.UV = g.UV.map(([u, v]) => [u * 420 / UV_TILE_MM, v * 100 / UV_TILE_MM]);
  return g;
}
// A flat piece of cloth sewn on: at(u, v) -> [x, y]; from = side it is seen from (z).
function sewn(F, at, nu, nv, from, thick, lift = 0.4) {
  return sheet((u, v) => { const [x, y] = at(from > 0 ? u : 1 - u, v), p = F.hit([x, y, from], [x, y, 0]); return V.add(p, V.norm(F.normal(...p, 3)), thick / 2 + lift); }, nu, nv, thick);
}
const pocketShape = (u, v) => { const x = lerp(50, 134, u), low = 1262 - 13 * (1 - Math.abs(2 * u - 1)); return [x, lerp(low, 1368, v)]; };
const flapShape = (u, v) => { const x = lerp(48.5, 135.5, u), low = 1336 - 11 * (1 - Math.abs(2 * u - 1)); return [x, lerp(low, 1375, v)]; };
export function shirtPieces(F) {
  const real = (g) => ({ ...g, UV: g.P.map(([x, y]) => torsoChart.uv([x, y, 100], Math.atan2(115, x))) });
  const flapPoint = F.hit([92, 1332, 250], [92, 1332, 0]);
  return {
    placket: real(sewn(F, (u, v) => [lerp(-17, 17, u), lerp(863, V_LOW + 4, v)], 6, 90, 250, 2.4)),
    pocket: joined([real(sewn(F, pocketShape, 16, 20, 250, 1.8)), real(sewn(F, flapShape, 16, 8, 250, 2.2, 2.2))]),
    flapButton: V.add(flapPoint, [0, 0, 4.6]),
  };
}
function buttons(F) {
  const out = [];
  for (const [x, y, up] of [...BUTTONS.map((y) => [0, y, 2.2]), [92, 1333, 4.2]]) {
    let p = F.hit([x, y, 250], [x, y, 0]); const n = V.norm(F.normal(...p, 3)); p = V.add(p, n, up);
    out.push(lathe([[0, 2.5], [1.8, 2.5], [3, 2.7], [4, 3.3], [4.9, 3.4], [5.6, 2.7], [5.7, 1.4], [5.2, -0.5]].reverse(), 20, p, n, [1, 0, 0]));
    for (const [a, b] of [[-1, 1], [1, -1]]) out.push(cord([[a, b, 2.3], [a * 0.5, b * 0.5, 3], [-a * 0.5, -b * 0.5, 3], [-a, -b, 2.3]].map(([u, v, h]) => V.add(V.add(V.add(p, [1, 0, 0], u * 1.2), V.cross(n, [1, 0, 0]), v * 1.2), n, h)), 0.35, { sides: 5, up: n }));
  }
  return out;
}
export function buildTee() {
  const F = torso().puff(() => -TEE, 6).puff((x, y, z) => 1.4 * noise(x / 26, y / 30, z / 26), 1.5);
  const G = new Field([...F.ops], F.slack).clip((x, y, z) => y - neckline(z) + 11 - 0.6 * Math.max(0, Math.abs(x) - 66), 2).clip((x, y, z) => Math.max(1395 - y, Math.abs(x) - 100, -z - 40), 1);
  const g = thin(mesh(G, lines([-108, 3], [108, 3]), lines([1388, 5], [1420, 3], [1560, 3]), lines([-60, 6], [0, 3], [130, 3])), 4000);
  const pts = []; for (let i = 0; i <= 72; i++) { const a = i / 72 * 2 * PI, d = [Math.sin(a), 0, Math.cos(a)]; let y = 1512, p; for (let k = 0; k < 6; k++) { p = F.hit(V.add([0, y, -14], d, 200), [0, y, -14]); y = neckline(p[2]) - 6; } pts.push(V.add(p, d, 0.4)); }
  const rib = cord(pts, 8.5, { sides: 14, flat: 0.3, up: (p) => V.norm([p[0], 12, p[2] + 14]), close: false });
  return joined([unwrap(g, () => torsoChart), rib]);
}
// the last piece of the left sleeve in the hand frame of hand.js, for the bench view
export function sleeveEnd(fine, keep, from = -236) {
  const S = -WRIST_Y, F = new Field().add((x, y, z) => sleeve(x, y - S, z), 1).add((x, y, z) => cuff(x, y - S, z), 2).puff((x, y, z) => sleeveFolds(x, y - S, z, 5), 5).cut((x, y, z) => hole(x, y - S, z), 2).clip((x, y) => y - (S + from), 1);
  const g = thin(mesh(F, lines([-76, fine], [76, fine]), lines([S - 356, fine], [S + from + 4, fine]), lines([-76, fine], [76, fine])), keep);
  const out = unwrap(g, () => ({ angle: (p) => Math.atan2(p[2], p[0]), uv: (p, a) => [2 + a * 56 / UV_TILE_MM, (p[1] - S) / UV_TILE_MM] }));
  return { ...out, tint: (p, n) => { const a = tucked(F, p, n, 12, 0.6); return [a, a, a]; } };
}

// ---------- jeans ----------
const pelvis = trunk([[790, 0, -12, 138, 84, 104, 2.2], [870, 0, -12, 166, 98, 119, 2.3], [940, 0, -12, 169, 99, 115, 2.3], [1010, 0, -10, 158, 98, 102, 2.3], [1050, 0, -10, 150, 96, 95, 2.3]], 10);
const leg = trunk([[20, 103, -8, 62, 76, 59, 2], [60, 102, -8, 60, 72, 58, 2], [105, 101, -10, 58, 65, 58, 2], [200, 100, -14, 59, 58, 64, 2], [330, 99, -16, 63, 60, 74, 2], [440, 98, -8, 63, 64, 68, 2], [520, 97, 0, 64, 70, 62, 2],
  [620, 96, -2, 71, 76, 68, 2.1], [740, 93, -4, 81, 87, 82, 2.1], [850, 89, -6, 90, 94, 97, 2.2], [940, 84, -8, 86, 90, 104, 2.2]], 16);
function jeansFolds(x, y, z) {
  const m = Math.sign(x) || 1, lx = Math.abs(x), a = Math.atan2(lx - 97, z + 8), c = Math.cos(a), s = Math.sin(a), k = m * 6 + 20;
  let d = 7 * step(300, 95, y) * ridge(y / 30 + 0.55 * c + 0.5 * noise(2 * s, 2 * c, k), 0.8 * s + k, 0.8 * c); // stacked on the shoe
  d += 5 * bump(y, 500, 78) * (0.35 + 0.65 * step(0.2, -0.7, c)) * ridge(y / 36 - 0.8 * c + 0.3 * s, 0.8 * s + k + 5, 0.8 * c); // back of the knee
  d += 3.4 * bump(y, 700, 130) * ridge(y / 85 + 1.2 * s + 0.4 * c, 0.9 * s + k + 9, 0.9 * c);
  const r = Math.hypot(lx, y - 862); if (r < 260) d += 4.5 * bump(r, 95, 75) * ridge(Math.atan2(y - 862, lx) * 3.4 + k, r / 170, z > 0 ? 1 : 5); // whiskers from the crotch
  d += 1.5 * noise(x / 45, y / 60, z / 45);
  const flat = Math.abs(s) > 0.93 && y > 45 && y < 1000; // felled seams down both sides
  if (flat) d += 1.5 * bump(z + 8, 0, 5) - 0.9 * bump(z + 8, 4, 1.3);
  if (z > 0 && y > 850) { const e = Math.hypot((lx - 178) / 84, (y - 1010) / 92) - 1; d += lx > 60 ? 1.6 * step(-0.02, 0.02, e) * step(1.5, 0.4, e) - 0.8 * bump(e * 85, 6, 1.3) : 0; if (Math.abs(x) < 40) d += 1.3 * step(0.8, -0.8, Math.abs(x - 16) - 17) * step(868, 880, y); }
  return d;
}
let jeans;
export function jeansField() { return jeans ??= new Field().add(pelvis, 1).add((x, y, z) => leg(Math.abs(x), y, z), 16).puff(jeansFolds, 7); }
const legHem = (a) => 46 + 13 * Math.cos(a); // rests on the instep, almost touches the ground behind
export function buildJeans(keep, tint) {
  const F = jeansField(), G = new Field([...F.ops], F.slack).clip((x, y, z) => legHem(Math.atan2(Math.abs(x) - 102, z + 8)) + 10 - y, 1).clip((x, y) => y - 1030, 2);
  const main = unwrap(thin(mesh(G, lines([-190, 7], [190, 7]), lines([30, 5.5], [260, 7], [1045, 7.5]), lines([-145, 7], [110, 7])), keep, tint), (p) => legChart[p[0] < 0 ? 1 : 0]);
  const pockets = [1, -1].map((m) => sewn(F, (u, v) => { const x = m * lerp(36, 136, m > 0 ? u : 1 - u); u = (Math.abs(x) - 36) / 100; return [x, lerp(826 - 16 * (1 - Math.abs(2 * u - 1)) + 4 * u, 962 + 8 * u, v)]; }, 14, 18, -250, 2.4)).map((g) => ({ ...g, UV: g.P.map(([x, y]) => [x / UV_TILE_MM, y / UV_TILE_MM]) }));
  const hems = [1, -1].map((m) => {
    const g = sheet((u, v) => { const a = u * 2 * PI, d = [Math.sin(a), 0, Math.cos(a)], y = legHem(Math.atan2(d[0] * m, d[2])) + v * 17, c = [102 * m, y, -8]; return V.add(F.hit(V.add(c, d, 110), c), d, 0.5 + 0.9 * (1 - v)); }, 56, 3, 3.2, { loop: true });
    return unwrap(g, (p) => legChart[p[0] < 0 ? 1 : 0]);
  });
  return { F: G, main, hems: joined([...hems, ...pockets]) };
}
const legChart = [1, -1].map((m) => ({ angle: (p) => Math.atan2(p[2] + 8, (p[0] * m - 97)), uv: (p, a) => [2 + m * a * 70 / UV_TILE_MM, p[1] / UV_TILE_MM] })); // cut down the inside leg seam

// ---------- shoes (left): own frame, heel to toe along +z, ankle above 0 ----------
const SHOE_AT = [100, 0, -14], SHOE_TURN = Q.axis([0, 1, 0], 7);
export const inShoe = (p) => Q.rot(Q.inv(SHOE_TURN), V.sub(p, SHOE_AT));
const placed = (g) => ({ ...g, P: g.P.map((p) => V.add(Q.rot(SHOE_TURN, p), SHOE_AT)), N: g.N.map((n) => Q.rot(SHOE_TURN, n)) });
const foot2d = (() => { const f = [vine([[0, 0, -38, 33], [1, 0, 30, 30.5], [3, 0, 95, 41], [1, 0, 132, 47], [-6, 0, 165, 41], [-9, 0, 179, 35]])]; return (x, z) => f[0](x, 0, z); })();
const spring = (z) => 9 * step(125, 225, z) + 1.5 * step(-40, -80, z);
const soleTop = (z) => 27 + 3 * step(20, -50, z) + 4 * step(170, 215, z);
function soleField() {
  return new Field().add((x, y, z) => foot2d(x, z) - 2.2, 1).clip((x, y, z) => y - soleTop(z) - spring(z), 4).clip((x, y, z) => spring(z) - y, 5)
    .puff((x, y, z) => { const h = y - spring(z), edge = foot2d(x, z); if (h > 6 && edge > -8) return -1 * bump(h, 20.5, 0.9) - 0.8 * bump(h, 8.5, 0.9) + 0.9 * step(168, 176, z) * step(8, 10, h) * step(21, 19, h); return h < 6 && edge < -3 ? -1.8 * step(0.1, 0.5, Math.sin(z * 2 * PI / 13 + 2 * Math.sin(x / 7))) : 0; }, 2);
}
function upperField() {
  const F = new Field().add(limb([0, 34, -36], [0, 82, -34], 32.5, 30), 1).add(limb([0, 48, -16], [1, 40, 80], 34, 36), 26).add(limb([0, 84, 2], [0, 46, 96], 28, 29), 26)
    .add(egg([1, 27, 124], [45.5, 33, 62]), 20).add(egg([-6, 25, 166], [38, 27, 46]), 18);
  return F.clip((x, y, z) => 14 - y, 2).clip((x, y, z) => foot2d(x, z) + 1.6 - 0.55 * Math.max(0, y - 34 - spring(z)), 3).clip((x, y, z) => y - 92 - 0.12 * z + 8 * bump(z, -5, 30), 5).puff((x, y, z) => {
    const e = Math.abs(x) - 9 - 0.05 * Math.max(0, 118 - z); let d = 0;
    if (y > 40 && z < 145) d += 1.8 * step(-0.8, 0.8, e) * step(139, 135, z) * step(1.2, -1.2, e - 20) - 0.5 * bump(e, 17, 1.1); // lace panels
    if (y > 38 && z < 136 && z > 0) d -= 3 * step(134, 128, z) * step(0.8, -0.8, e); // tongue lies lower
    d += 1.7 * step(149, 151.5, z + 0.012 * x * x) - 0.5 * bump(z + 0.012 * x * x, 155, 1.1); // toe cap
    d += 1.6 * step(-40, -43, z + 0.1 * (y - 40)) * step(86, 80, y); // heel patch
    d += 1.6 * bump(z, 141, 9) * ridge(z / 12 + 0.01 * x * x / 4, x / 40, 3) * step(38, 48, y); // creases where the foot bends
    return d + 0.8 * noise(x / 18, y / 18, z / 18);
  }, 3);
}
export function buildShoe() {
  const S = soleField(), U = upperField();
  const chart = { angle: (p) => Math.atan2(p[0], -(p[2] - 60)), uv: (p, a) => [2 + a * 80 / UV_TILE_MM, p[1] / UV_TILE_MM] }, flat = { uv: (p) => [p[0] / UV_TILE_MM, p[2] / UV_TILE_MM] };
  const wrap = (p, n) => (Math.abs(n[1]) > 0.6 ? flat : chart);
  const sole = unwrap(thin(mesh(S, lines([-56, 2], [56, 2]), lines([-4, 1.5], [48, 1.5]), lines([-80, 2], [225, 2])), 7000, tintLocalSole), wrap);
  const upper = unwrap(thin(mesh(U, lines([-56, 1.9], [56, 1.9]), lines([8, 1.9], [112, 1.9]), lines([-80, 1.9], [222, 1.9])), 9000, tintLocalUpper), wrap);
  const on = (x, z, lift) => { const p = U.hit([x, 150, z], [x, 20, z]); return V.add(p, V.norm(U.normal(...p)), lift); };
  const rows = [126, 112, 98, 84, 70], half = (z) => 15 + 0.05 * (118 - z), laces = [], eyelets = [];
  const run = (a, b, lift, n = 9) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), q = V.mix([a[0], 0, a[1]], [b[0], 0, b[1]], t); return on(q[0], q[2], lift * Math.sin(PI * t) ** 0.4 + 0.2); });
  const lace = (pts) => laces.push(cord(pts, 3.1, { sides: 7, flat: 0.42 }));
  rows.forEach((z, i) => {
    for (const m of [1, -1]) { const p = on(m * half(z), z, 0.1), n = V.norm(U.normal(...p)); eyelets.push(lathe([[2, 0.2], [2.3, 0.9], [3.1, 1.1], [3.9, 0.7], [4.1, -0.3]].reverse(), 14, p, n)); }
    if (!i) lace(run([-half(z), z], [half(z), z], 3));
    else { lace(run([-half(rows[i - 1]), rows[i - 1]], [half(z), z], 3.2, 11)); lace(run([half(rows[i - 1]), rows[i - 1]], [-half(z), z], 5.4, 11)); }
  });
  const knot = on(0, 62, 5); laces.push(lathe([[0, -4], [4, -3], [5.6, 0], [4, 3], [0, 4]], 10, knot, [1, 0, 0]));
  for (const m of [1, -1]) {
    const drop = (x, z, l) => on(clamp(x, -32, 32), z, l);
    lace([[2, 63, 5], [10, 70, 9], [20, 80, 8], [28, 86, 4.5], [31, 80, 3.6], [25, 69, 4.6], [13, 63, 6], [2, 60, 5]].map(([x, z, l]) => drop(m * x, z, l)));
    lace([[2, 62, 5], [9, 70, 6], [14, 82, 4.4], [17, 96, 3.6], [23, 108, 2.6]].map(([x, z, l]) => drop(m * (x + 2), z, l + 2)));
  }
  return { sole: placed(sole), upper: placed(upper), laces: placed(joined(laces)), eyelets: placed(joined(eyelets)), S, U };
}

// Stocking feet for the house and the bed: shown instead of the shoes.
export function buildSock() {
  const F = new Field().add(limb([0, 34, -34], [0, 100, -22], 27, 34), 1).add(limb([0, 100, -22], [1, 190, -2], 35, 42), 16).add(limb([0, 78, 4], [-1, 38, 98], 27, 25), 26).add(egg([1, 25, 108], [43, 24, 50]), 18)
    .add(limb([-14, 22, 140], [-17, 21, 176], 19, 14.5), 10).add(vine([[4, 21, 150, 16], [4, 20, 168, 13]]), 9).add(limb([20, 20, 138], [21, 18, 154], 15, 11.5), 9)
    .clip((x, y) => 2.5 - y, 9).clip((x, y) => y - 186, 1)
    .puff((x, y, z) => 1.8 * bump(z + y * 0.6, 62, 26) * ridge((z + y * 0.6) / 13, x / 45, 2) + 1.6 * step(110, 150, y) * ridge(y / 15, x / 50, z / 50) + 0.7 * step(158, 164, z - 0.1 * Math.abs(x)) + 0.7 * noise(x / 16, y / 16, z / 16), 3);
  const chart = { angle: (p) => Math.atan2(p[0], -(p[2] - 50)), uv: (p, a) => [2 + a * 70 / UV_TILE_MM, p[1] / UV_TILE_MM] }, flat = { uv: (p) => [p[0] / UV_TILE_MM, p[2] / UV_TILE_MM] };
  return placed(unwrap(thin(mesh(F, lines([-52, 3], [52, 3]), lines([-3, 3], [200, 3]), lines([-72, 3], [200, 3])), 4000, tintLocalSock), (p, n) => (Math.abs(n[1]) > 0.6 ? flat : chart)));
}

// ---------- bone weights shared by everything he wears, so layers move together ----------
export function weighBody(p) {
  const [x, y, z] = p, s = x < 0 ? 'r' : 'l', o = x < 0 ? 'l' : 'r', lx = Math.abs(x), q = inArm(x, y, z), w = {};
  const put = (n, v) => { if (v > 1e-4) w[n] = (w[n] ?? 0) + v; };
  const arm = step(16, -48, q[1] - 0.25 * q[0]) * step(100, 60, Math.hypot(q[0] < 0 ? q[0] * 1.1 : q[0] * 0.6, q[2] * 0.7));
  const low = step(-258, -312, q[1]);
  put(`upper_arm_${s}`, arm * (1 - low)); put(`lower_arm_${s}`, arm * low);
  let rest = 1 - arm;
  const clav = rest * step(50, 150, lx) * step(1370, 1450, y) * 0.75; put(`shoulder_${s}`, clav); rest -= clav;
  const legs = step(1000, 865, y - 0.18 * (z < 0 ? -z : 0)), mine = 0.5 + 0.5 * step(0, 34, lx), knee = step(566, 474, y);
  put(`upper_leg_${s}`, rest * legs * mine * (1 - knee)); put(`lower_leg_${s}`, rest * legs * mine * knee); put(`upper_leg_${o}`, rest * legs * (1 - mine));
  rest *= 1 - legs;
  const up = [step(1015, 1105, y), step(1140, 1240, y), step(1280, 1380, y), step(1495, 1560, y)], names = ['hips', 'spine', 'chest', 'upper_chest', 'neck'];
  names.forEach((n, i) => put(n, rest * (i ? up[i - 1] : 1) * (i < 4 ? 1 - up[i] : 1)));
  return w;
}
export const weighShoe = (p) => { const s = p[0] < 0 ? 'r' : 'l', t = step(108, 142, inShoe([Math.abs(p[0]), p[1], p[2]])[2]); return { [`foot_${s}`]: 1 - t, [`toes_${s}`]: t }; };

// ---------- wear and colour differences ----------
export const tintShirt = (p) => { const q = inArm(...p), worn = 0.10 * bump(q[1], -290, 40) * step(20, -30, q[2]) + 0.05 * noise(p[0] / 50, p[1] / 50, p[2] / 50); return [1 + worn, 1 + worn, 1 + worn]; };
export const tintJeans = (p) => {
  const [x, y, z] = p, lx = Math.abs(x), n = noise(x / 35, y / 35, z / 35);
  const fade = step(-20, 45, z) * (0.75 * bump(y, 520, 75) + 0.6 * bump(y, 740, 130)) * bump(lx, 98, 60) + 0.4 * step(-60, -110, z) * bump(y, 850, 60); // thighs, knees, seat
  const low = step(115, 40, y), oil = 0.35 * bump(Math.hypot(x - 118, y - 690), 0, 26) * step(40, 60, z) + 0.25 * bump(Math.hypot(x + 80, y - 640), 0, 17) * step(40, 60, z);
  const l = (1 + 0.75 * fade + 0.12 * n) * (1 - oil);
  return [l * lerp(1, 1.15, low), l * lerp(1, 1.02, low), l * lerp(1, 0.82, low) * (1 - 0.1 * fade)];
};
const tintLocalSole = (q) => { const d = 0.38 * step(16, 2, q[1]) + 0.10 * noise(q[0] / 14, q[1] / 7, q[2] / 14) + 0.15 * step(195, 212, q[2]) + 0.12 * bump(q[1] - spring(q[2]), 20.5, 1.4); return [1 - d, 1 - 1.08 * d, 1 - 1.25 * d]; };
const tintLocalUpper = (q) => { const cap = step(149.5, 151.5, q[2] + 0.012 * q[0] * q[0]), l = 1 + 0.3 * cap + 0.25 * step(50, 30, q[1]) + 0.1 * noise(q[0] / 14, q[1] / 14, q[2] / 14); return [l * 1.02, l, l * 0.95]; };
const tintLocalSock = (q) => { const end = Math.max(step(150, 154, q[2]), step(-44, -47, q[2] + 0.4 * (q[1] - 30))), l = 1 - 0.45 * end - 0.2 * step(10, 3, q[1]); return [l, l, l * 0.98]; };
const viaShoe = (f) => (p) => f(inShoe([Math.abs(p[0]), p[1], p[2]]));
export const tintSole = viaShoe(tintLocalSole), tintUpper = viaShoe(tintLocalUpper), tintSock = viaShoe(tintLocalSock);
