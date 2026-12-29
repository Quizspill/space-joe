// Joe's left hand and forearm, in the hand frame of rig.js (wrist at 0, fingers down -Y, palm faces -X, thumb side +Z), mm.
// Used twice: coarse on the whole-body model, fine for the bench view. The right hand is the mirror image.
import { Field, trunk, limb, egg, vine, mesh, thin, sheet, unwrap, lines, step, bump, clamp, lerp, noise, V, UV_TILE_MM } from './sculpt.js';
import { Q, FINGERS, THUMB, FOREARM } from './rig.js';

const inFrame = (at, turn, f) => { // use a shape given in a bone's own frame
  const [x, y, z] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((a) => Q.rot(turn, a));
  return (px, py, pz) => { px -= at[0]; py -= at[1]; pz -= at[2]; return f(px * x[0] + py * x[1] + pz * x[2], px * y[0] + py * y[1] + pz * y[2], px * z[0] + py * z[1] + pz * z[2]); };
};
const local = (at, turn, p) => Q.rot(Q.inv(turn), V.sub(p, at));

// frames of the last two bones of a digit, in the hand frame
function bonesOf(f) {
  const out = []; let at = f.mcp;
  f.len.forEach((l, i) => { const turn = i && f.rot2 ? f.rot2 : f.rot; out.push({ at, turn, l }); at = V.add(at, Q.rot(turn, [0, -l, 0])); });
  return out;
}

// nail outline in "unrolled" coordinates: s across, t along (0 = cuticle), 0 on the edge, negative inside
const nailEdge = (f, s, t) => { const w = f.nail.w / 2, L = f.nail.l, dx = Math.abs(s) - (w - 3), dy = Math.abs(t - L / 2) - (L / 2 - 3); return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0) - 3; };

function digit(f, isThumb) {
  const F = new Field(), B = bonesOf(f), [r0, r1, r2, r3] = f.r, [a, b, c] = B;
  const tip = (k) => [k, -(c.l - r3), 0];
  const on = (bn, g, k) => F.add(inFrame(bn.at, bn.turn, g), k);
  on(a, limb([0, 0, 0], [0, -a.l, 0], r0, r1), 1);
  on(b, limb([0, 0, 0], [0, -b.l, 0], r1 - 0.3, r2), 3);
  on(c, limb([0, 0, 0], tip(-0.6), r2 - 0.2, r3), 3);
  // joints are bony and wider, the parts between them are soft pads on the palm side
  if (!isThumb) on(b, egg([0.9, 0, 0], [r1 + 0.15, 10, r1 + 0.45]), 5);
  else on(b, egg([1.5, 0, 0], [r1 + 0.3, 12, r1 + 0.4]), 6);
  on(c, egg([0.4, 0.5, 0], [r2 + 0.05, 8, r2 + 0.35]), 4);
  if (!isThumb) on(a, egg([-1.6, -a.l * 0.5, 0], [r0 - 0.4, a.l * 0.42, r0 - 0.3]), 5);
  on(b, egg([-1.5, -b.l * 0.5, 0], [r1 - 0.4, b.l * 0.46, r1 - 0.35]), 4);
  on(c, egg([-1.9, -c.l * 0.55, 0], [r3 + 0.5, c.l * 0.4, r3 + (isThumb ? 1.9 : 0.8)]), 4);
  if (isThumb) on(c, egg([0.5, -c.l * 0.55, 0], [r3 - 1.2, c.l * 0.42, r3 + 1.8]), 4);
  f.nail = { w: (r3 + (isThumb ? 1.8 : 0.6)) * 1.5, l: c.l * 0.5 }; f.nailFrom = c.l * 0.44;
  // skin creases: deep on the palm side of each joint, a fan of small wrinkles on the back; the nail sits in its fold
  const wrinkles = (y, r, n, size) => (x, py, z) => {
    const v = py - y; if (Math.abs(v) > 9 || Math.hypot(x, z) > r + 5) return 0;
    const palm = step(1, -3, x), back = step(2.5, 5.5, x), wob = 0.8 * noise(z / 8 + n * 9, n), fan = 0.045 * z * z / r;
    return -0.6 * size * palm * (bump(v + wob, 1.4, 1.05) + (n === 1 ? 0.7 * bump(v + wob, -2.6, 0.95) : 0))
      - 0.36 * size * back * (bump(v + fan + wob, 4.6, 1) + bump(v + wob, 1.6, 0.95) + bump(v + wob, -1.6, 0.95) + bump(v - fan + wob, -4.8, 1));
  };
  F.puff(inFrame(b.at, b.turn, wrinkles(0, r1, 1, 1)), 0.8);
  F.puff(inFrame(c.at, c.turn, wrinkles(0, r2, 2, 0.75)), 0.6);
  F.puff(inFrame(c.at, c.turn, (x, y, z) => {
    if (x < 0 || y > -2) return 0;
    const e = nailEdge(f, Math.atan2(z, x) * Math.hypot(x, z), -y - f.nailFrom), front = step(f.nail.l + 1, f.nail.l - 3, -y - f.nailFrom);
    return -0.6 * step(1, -1.2, e) + 0.5 * bump(e, 2, 1.4) * front;
  }), 0.8);
  if (!isThumb) F.puff(inFrame(a.at, a.turn, (x, y, z) => (Math.abs(y + 21) > 4 || Math.hypot(x, z) > r0 + 6 ? 0 : -0.7 * step(0, -4, x) * bump(y, -21, 1))), 0.7);
  return F;
}

const PALM_LINES = [ // [y, z] on the palm: heart line, head line, life line
  [[-64, -42], [-69, -26], [-74, -8], [-82, 8], [-88, 16]], [[-50, -34], [-57, -14], [-63, 8], [-66, 24], [-65, 36]], [[-66, 35], [-60, 22], [-48, 11], [-32, 6], [-14, 7]],
].map((l) => vine(l.map(([y, z]) => [0, y, z, 0])));
const VEINS = [[[14, 8, -4], [15.5, -22, -8], [14.5, -48, -4], [13.5, -72, -5]], [[15.5, -22, -8], [14, -46, -20], [12, -64, -24]], [[14, 6, 14], [15.5, -24, 12], [14.4, -58, 17]], [[14.5, -48, -4], [15, -40, 8], [15.5, -24, 12]],
  [[24, 150, 20], [21, 90, 16], [15.6, 40, 18], [14, 6, 14]], [[27, 160, -12], [21.5, 95, -14], [16.4, 45, -10], [14, 8, -4]]]
  .map((l) => vine(l.map((p, i, a) => [p[0] - (i === 0 || i === a.length - 1 ? 3.2 : 0.7), p[1], p[2], 1.7])));

export const forearm = trunk([ // y, x, z, half depth (palm to back uses front/behind of the turned section)
  [-24, 0, 0, 14, 27, 26, 2.2], [0, 0, 0, 17, 27.5, 26.5, 2.3], [30, 0, 0, 18.5, 27.5, 27, 2.3], [70, 0, 0, 23, 30.5, 30, 2.1], [120, -1, 1, 31, 36, 35, 2],
  [165, -3, 2, 38, 41, 40, 2], [205, -4, 2, 41.5, 43.5, 41, 2], [245, -3, 0, 42, 41, 41, 2], [330, 0, 0, 43, 43, 43, 2]], 8);

let field;
export function handField() {
  if (field) return field;
  const H = field = new Field();
  H.add(forearm, 1);
  H.add(limb([11, 18, -17], [10, 10, -18], 6.5), 11); // the bony bump on the little-finger side of the wrist
  H.add(limb([-9, 60, 6], [-15, 2, 3], 5), 12); // wrist tendons
  const base = [[-1, -14, 13], [0, -13, 4], [0, -14, -6], [-1, -14, -15]];
  FINGERS.forEach((f, i) => {
    const m = f.mcp, w = [12.5, 12.5, 12, 11][i];
    H.add(limb(base[i], [m[0] - 1.5, m[1] + 4, m[2]], 14, w - 0.6), 9);
    H.add(egg([m[0] + 4.5, m[1] + 1, m[2]], [7.2, 9.5, 7.4]), 7); // knuckle
    H.add(limb([8, -8, base[i][2] * 0.8], [m[0] + 8.6, m[1] + 4, m[2]], 2.6, 2.6), 7); // tendon to it
  });
  H.add(limb([-9, -20, 20], [-9, -54, 45], 14.5, 11), 10); // ball of the thumb
  H.add(egg([-13, -36, 24], [11, 24, 14]), 12);
  H.add(limb([-7, -18, -22], [-7, -62, -29], 12.5, 10.5), 9); // heel of the hand
  H.add(limb([-6, -80, 26], [-6, -69, -30], 8.5, 7.5), 8); // pad below the fingers
  H.add(limb([-1, -76, 27], [-3, -52, 41], 6.5, 7), 13); // skin between thumb and index
  H.cut(egg([-26, -52, -2], [13, 25, 15]), 15); // hollow of the palm
  const d = new Field();
  for (const f of FINGERS) d.add(digit(f), 3.5);
  H.add(d, 7);
  H.add(digit(THUMB, true), 7);
  VEINS.forEach((v) => H.add(v, 4.5));
  H.puff((x, y, z) => {
    if (y > 14 || x > 0 || y < -96) return 0;
    let g = 0; for (const l of PALM_LINES) g = Math.max(g, bump(l(0, y, z), 0, 1.15));
    return -step(-5, -9, x) * (0.8 * g + 0.6 * (bump(y + 0.004 * z * z, 3, 1) + bump(y + 0.004 * z * z, 8, 0.9)));
  }, 0.9);
  // skin is never perfectly even
  H.puff((x, y, z) => 0.12 * noise(x / 6, y / 6, z / 6) + 0.4 * noise(x / 17, y / 21, z / 17), 0.6);
  return H;
}

// ---------- bone weights ----------
const digits = [THUMB, ...FINGERS].map((f) => ({ f, B: bonesOf(f), thumb: f === THUMB }));
export function weighHand(p, s) {
  const y = p[1], w = {}, put = (n, v) => { if (v > 0) w[`${n}_${s}`] = (w[`${n}_${s}`] ?? 0) + v; };
  let arm = step(8, -16, y); // share of the hand; the rest is forearm
  const twist = step(185, 60, y);
  put('lower_arm', (1 - arm) * (1 - twist)); put('lower_arm_twist', (1 - arm) * twist);
  if (y > 12) return w;
  // which finger does this bit of skin belong to? Soft choice, so the skin between two fingers stretches evenly
  const dist = digits.map(({ B }) => Math.min(...B.map((b) => { const q = local(b.at, b.turn, p); return Math.hypot(q[0], q[1] + clamp(-q[1], 0, b.l), q[2]); }))), least = Math.min(...dist);
  const pull = dist.map((d) => Math.exp((least - d) / 1.3)), sum = pull.reduce((a, b) => a + b);
  let left = 1;
  digits.forEach(({ f, B, thumb }, i) => {
    const q = B.map((b) => local(b.at, b.turn, p)), own = pull[i] / sum;
    // each bone takes over across the joint; palm side later, back side earlier, as real skin does
    let on = thumb ? step(6, -26, q[0][1]) * step(34, 20, Math.hypot(q[0][0], q[0][2])) : step(11, -13, q[0][1] - 0.35 * q[0][0]);
    on *= own;
    const j1 = step(6.5, -6.5, q[1][1]), j2 = step(5, -5, q[2][1]);
    put(`${f.name}_1`, arm * on * (1 - j1)); put(`${f.name}_2`, arm * on * j1 * (1 - j2)); put(`${f.name}_3`, arm * on * j1 * j2);
    left -= on;
  });
  put('hand', arm * Math.max(0, left));
  return w;
}

// ---------- colour differences on top of the skin material ----------
export function tintHand(p, n) {
  const [x, y, z] = p, pale = [1.0, 0.98, 0.96];
  let red = 0, dark = 0;
  const palm = step(0.35, -0.5, n[0]) * step(40, -20, y);
  for (const { f, B, thumb } of digits) {
    const c = local(B[2].at, B[2].turn, p), b = local(B[1].at, B[1].turn, p);
    if (Math.hypot(c[0], c[2]) < 15 && c[1] < 4 && c[1] > -B[2].l - 4) red = Math.max(red, 0.55 * step(-4, -14, c[1])); // fingertips
    if (Math.hypot(b[0], b[2]) < 15) { red = Math.max(red, 0.6 * bump(b[1], 0, 7)); dark = Math.max(dark, 0.35 * step(3, 6, b[0]) * bump(b[1], 0, 6)); }
    if (!thumb) red = Math.max(red, 0.5 * Math.exp(-(((y - f.mcp[1]) / 9) ** 2) - ((z - f.mcp[2]) / 8) ** 2) * step(4, 10, x));
  }
  let vein = 0; if (x > 4) for (const v of VEINS) vein = Math.max(vein, bump(v(x, y, z), 0, 2));
  red = Math.max(red, 0.35 * palm);
  const mott = 0.05 * noise(x / 9, y / 9, z / 9 + 5), tan = 0.10 * step(0.1, 0.9, n[0]);
  const l = 1 + 0.07 * palm - tan - 0.14 * dark + mott - 0.05 * vein;
  return [l * pale[0] * (1 + 0.03 * red - 0.06 * vein), l * pale[1] * (1 - 0.2 * red - 0.01 * vein), l * pale[2] * (1 - 0.17 * red + 0.05 * vein)];
}

// ---------- texture charts: skin at real size, fingers and arm unrolled, cut along the little-finger side ----------
const skinChart = (angle, uv) => ({ angle, uv });
const TILE = UV_TILE_MM;
const digitCharts = digits.map(({ f, B }) => {
  const mean = (f.r[1] + f.r[2]) / 2;
  return skinChart((p) => { const q = local(B[1].at, B[1].turn, p); return Math.atan2(q[2], q[0]); }, (p, a) => [a * mean / TILE, local(B[0].at, B[0].turn, p)[1] / TILE]);
});
const armChart = skinChart((p) => Math.atan2(p[2], p[0]), (p, a) => [a * lerp(27, 40, step(20, 200, p[1])) / TILE, p[1] / TILE]);
const backChart = { uv: (p) => [p[2] / TILE, p[1] / TILE] }, palmChart = { uv: (p) => [-p[2] / TILE + 2, p[1] / TILE] };
const pickChart = (p, n) => {
  if (p[1] > -6) return armChart;
  const d = digits.map(({ B }) => { const q = local(B[0].at, B[0].turn, p); return q[1] > (B === digits[0].B ? -36 : -14) ? 99 : Math.min(...B.map((b) => { const q2 = local(b.at, b.turn, p); return Math.hypot(q2[0], q2[1] + clamp(-q2[1], 0, b.l), q2[2]); })); });
  const i = d.indexOf(Math.min(...d));
  return d[i] < 16 ? digitCharts[i] : n[0] > 0 ? backChart : palmChart;
};

// fine = cell size in mm. top = how far up the arm (mm above the wrist).
// keep = triangles left after thinning.
export function buildHand(fine, keep, top = FOREARM - 30) {
  const F = handField();
  const g = thin(mesh(new Field([...F.ops], F.slack).clip((x, y) => y - top, 1), lines([-50, 5], [-34, fine], [34, fine], [50, 4]), lines([-206, fine], [-100, fine], [10, fine * 1.15], [60, Math.max(fine, 3)], [top + 8, 6]), lines([-58, fine], [80, fine], [90, 9])), keep, tintHand);
  const skin = unwrap(g, pickChart);
  const nails = digits.map(({ f, B }) => {
    const { at, turn } = B[2], { w, l } = f.nail, r = f.r[3] + (f === THUMB ? 1.3 : 0.2);
    const memo = new Map();
    return sheet((u, v) => {
      const key = `${u},${v}`; if (memo.has(key)) return memo.get(key);
      const t = v * (l + 0.8), s = (u - 0.5) * w, round = Math.sqrt(Math.max(0, 1 - ((v < 0.5 ? 1 - 2 * v : 2 * v - 1) ** 4) * 0.4)); // rounded ends
      const a = s * round / r, dir = [Math.cos(a), 0, Math.sin(a)], y = -(f.nailFrom + t - (1 - v) * 1.2 * (2 * u - 1) ** 2 - v * 1.6 * (2 * u - 1) ** 2);
      const c = (p) => V.add(at, Q.rot(turn, p));
      const hit = F.hit(c([dir[0] * 16, y, dir[2] * 16]), c([0, Math.max(y, -B[2].l + 4), 0]));
      const p = V.add(hit, Q.rot(turn, dir), lerp(-0.15, 0.45, step(0, 0.35, v))); memo.set(key, p); return p;
    }, fine < 2 ? 14 : 6, fine < 2 ? 12 : 5, 0.55);
  });
  return { skin, nails, field: F };
}
