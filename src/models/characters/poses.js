// Hand poses and grips. Angles in degrees, written for the LEFT hand; the right hand is the mirror image.
// A digit = [curl at the knuckle, curl at the middle joint, curl at the end joint, sideways spread, roll]; thumb the same.
// Grips are solved, not guessed: the fingertip pads are moved until they touch the thing being held.
import { V, clamp } from './sculpt.js';
import { Q, FINGERS, THUMB, skeleton } from './rig.js';

const DIGITS = [THUMB, ...FINGERS], NAMES = DIGITS.map((d) => d.name);
const bend = ([k1, , , spread = 0, roll = 0]) => Q.mul(Q.axis([1, 0, 0], -spread), Q.mul(Q.axis([0, 1, 0], roll), Q.axis([0, 0, 1], -k1)));
const curl = (a) => Q.axis([0, 0, 1], -a);

// place and turn of the three bones of digit i, in the hand frame
function reach(i, a) {
  const f = DIGITS[i], out = [];
  let turn = Q.mul(f.rot, bend(a)), at = f.mcp;
  f.len.forEach((l, k) => {
    if (k) turn = Q.mul(turn, Q.mul(k === 1 && f.rot2 ? Q.mul(Q.inv(f.rot), f.rot2) : Q.id, curl(a[k])));
    out.push({ at, turn }); at = V.add(at, Q.rot(turn, [0, -l, 0]));
  });
  return out;
}
const padOf = (i, a, slide = 0.5) => { // point on the soft pad, and the way the pad faces
  const f = DIGITS[i], b = reach(i, a)[2], r = f.r[3] + 0.6;
  return { p: V.add(b.at, Q.rot(b.turn, [-r - 0.6, -f.len[2] * slide, 0])), n: Q.rot(b.turn, [-1, 0, 0]) };
};
const LIMITS = { finger: [[-20, 92], [0, 105], [-5, 65], [-14, 14], [0, 0]], thumb: [[-22, 48], [-8, 55], [-18, 70], [-28, 38], [-32, 32]] };

// Move digit i from pose a until its pad touches target.p facing target.n.
function touch(i, a, { p, n, slide = 0.5 }) {
  const lim = i ? LIMITS.finger : LIMITS.thumb, first = [...a];
  while (first.length < 5) first.push(0);
  const cost = (q) => {
    const t = padOf(i, q, slide); let c = V.len(V.sub(t.p, p)) ** 2 + (n ? 60 * (1 - V.dot(t.n, V.norm(n))) : 0);
    q.forEach((v, k) => { c += 0.0012 * (v - first[k]) ** 2; });
    return c + (i ? 0.004 * (q[2] - 0.55 * q[1]) ** 2 : 0);
  };
  let best = first.map((v, k) => clamp(v, ...lim[k])), c = cost(best);
  for (let s = 16; s > 0.02; s *= 0.7) for (let r = 0; r < 12; r++) for (let k = 0; k < 5; k++) for (const d of [s, -s]) {
    const q = [...best]; q[k] = clamp(q[k] + d, ...lim[k]); const v = cost(q); if (v < c) { c = v; best = q; }
  }
  return best;
}
// around an axis through o along d: the point r away at angle deg (0 = back-of-hand side, 90 = thumb side), pad facing the axis
function around(o, d, deg, r, along = 0) {
  const x = V.norm(V.sub([1, 0, 0], V.mul(d, d[0]))), z = V.cross(x, d), a = deg * Math.PI / 180, out = V.add(V.mul(x, Math.cos(a)), z, Math.sin(a));
  return { p: V.add(V.add(o, out, r), d, along), n: V.mul(out, -1) };
}
const socket = (o, d) => ({ position: o, rotation: Q.aim(d, [-1, 0, 0]) });

const RELAXED = [[4, 8, 12, -4, 0], [18, 26, 14, 0], [22, 31, 17, 0], [26, 35, 19, 2], [30, 38, 20, 4]];
const FIST = [[24, 32, 38, -12, 0], [80, 92, 48, 0], [84, 95, 50, 0], [86, 95, 50, 0], [86, 92, 48, 0]];
const solve = (base, targets) => base.map((a, i) => (targets[i] ? touch(i, a, targets[i]) : [...a, 0].slice(0, 5)));

export const GRIPS = {}; // name -> { digits, socket? }
const grip = (name, digits, sock) => { GRIPS[name] = { digits, ...(sock && { socket: sock }) }; };
grip('relaxed', RELAXED);
grip('flat', [[-4, 0, 0, 6, 0], [2, 4, 2, 2], [2, 4, 2, 0], [3, 5, 3, 0], [4, 6, 4, -2]]);
grip('fist', FIST);

// tool = handle radius at the finger pads
const pen = (name, o, dir, r, at, base) => { const d = V.norm(dir); grip(name, solve(base, at(o, d, r)), socket(o, d)); };
{ // two fingertips on a small part or on tweezers; socket = middle between the pads
  const o = [-52, -104, 36], across = V.norm([0.8, -0.3, -0.5]);
  const base = [[16, 14, 20, 8, 0], [48, 42, 22, 0], [46, 48, 26, 0], [50, 54, 30, 0], [52, 52, 30, 0]];
  const g = solve(base, { 0: { p: V.add(o, across, -2), n: across }, 1: { p: V.add(o, across, 2), n: V.mul(across, -1) } });
  grip('pinch', g, socket(o, V.norm([-0.62, -0.78, 0.05])));
}
const SCREW_BASE = [[14, 14, 18, 4, 0], [42, 44, 20, 0], [48, 48, 24, 0], [62, 66, 34, 0], [66, 64, 34, 0]];
const screw = (turn) => (o, d, r) => ({ 0: around(o, d, 118 + turn, r), 1: around(o, d, 5 + turn, r, 2), 2: around(o, d, -95 + turn * 0.9, r, 6) });
for (const [name, t] of [['screwdriver', 0], ['screwdriver_turn_a', -24], ['screwdriver_turn_b', 24]]) pen(name, [-52, -102, 26], [-0.62, -0.78, 0.04], 7, screw(t), SCREW_BASE);
pen('pry', [-46, -100, 30], [-0.55, -0.82, 0.16], 4.5, (o, d, r) => ({ 0: around(o, d, 130, r), 1: around(o, d, -8, r, 16), 2: around(o, d, -115, r, 8) }), SCREW_BASE);
pen('probe', [-46, -102, 32], [-0.52, -0.84, 0.14], 5, (o, d, r) => ({ 0: around(o, d, 125, r), 1: around(o, d, 5, r, 8), 2: around(o, d, -110, r, 10) }), SCREW_BASE);
{ // a device up to about 60 mm thick held between thumb and fingers; socket = its middle, -Y of the socket = away from the palm
  const base = [[4, 8, 14, 10, 0], [34, 30, 16, 4], [36, 32, 18, 0], [38, 34, 18, -2], [40, 34, 18, -4]], o = [-52, -92, 14];
  grip('hold_device', solve(base, { 0: { p: [-66, -84, 44], n: [0.1, 0, -1] }, ...Object.fromEntries([1, 2, 3, 4].map((i) => [i, { p: [-62 - (i === 4 ? -8 : 0), -132 + [0, 2, 0, 4, 20][i], [0, 20, 1, -18, -38][i]], n: [-0.25, 0.97, 0] }])) }), socket(o, [0, -1, 0]));
}
grip('press', [[18, 18, 26, -4, 0], [22, 18, 8, 0], [58, 74, 38, 0], [66, 80, 42, 0], [68, 76, 40, 0]]);
GRIPS.press.socket = (() => { const t = padOf(1, GRIPS.press.digits[1], 0.8); return { position: t.p, rotation: Q.aim(t.n, [0, 1, 0]) }; })();

const { bones, index } = skeleton();
const rest = (n) => bones[index[n]].rotation;
// Turns of all 15 finger bones for a pose, ready to use: { bone name: quaternion }
export function fingerTurns(digits, side) {
  const out = {};
  digits.forEach((a, i) => [0, 1, 2].forEach((k) => {
    const q = k ? curl(a[k]) : bend(a), n = `${NAMES[i]}_${k + 1}_${side}`;
    out[n] = Q.mul(rest(n), side === 'l' ? q : Q.mirror(q));
  }));
  return out;
}
export const gripFor = (name, side) => {
  const { digits, socket: s } = GRIPS[name];
  return { rotations: fingerTurns(digits, side), ...(s && { socket: { bone: `hand_${side}`, position: s.position.map((v, k) => (k === 0 && side === 'r' ? -v : v) / 1000), rotation: side === 'l' ? s.rotation : Q.mirror(s.rotation) } }) };
};
export const padError = () => Object.entries(GRIPS).map(([n, g]) => [n, g.digits.map((d) => d.map(Math.round).join('/')).join('  ')]);
