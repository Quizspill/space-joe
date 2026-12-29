// Joe's movements as keyframes. Feet and hands are planted by a two-bone solver, so soles do not slide on the floor.
// All clips stay on the spot (the game moves Joe); WALK_SPEED is the speed at which the walk clip's feet stand still.
import { V, step, lerp, clamp, bump, noise } from './sculpt.js';
import { Q, JOINTS, skeleton } from './rig.js';
import { GRIPS, fingerTurns } from './poses.js';

const { bones, index } = skeleton(), NAMES = bones.map((b) => b.name), REST = Object.fromEntries(bones.map((b) => [b.name, b]));
export const WALK_SPEED = 1.25, SEAT = 0.45, TABLE = 0.75, BED = 0.58; // metres; seat, table and mattress tops the clips are made for (START VALUES)

// ---------- solver ----------
class Pose {
  constructor() { this.turn = {}; this.hips = [...JOINTS.hips.at]; }
  local(n) { return this.turn[n] ?? REST[n].rotation; }
  world(n) { // { at (mm), turn }
    const b = REST[n], own = this.local(n);
    if (b.parent < 0) return { at: this.hips, turn: own };
    const p = this.world(NAMES[b.parent]);
    return { at: V.add(p.at, Q.rot(p.turn, V.mul(b.position, 1000))), turn: Q.mul(p.turn, own) };
  }
  aimAt(n, want) { this.turn[n] = Q.mul(Q.inv(this.world(NAMES[REST[n].parent]).turn), want); } // want = turn in model space
  // put the end of a two-bone chain at `to`; front = where the knee points / opposite of where the elbow points
  chain(a, b, c, to, front) {
    const start = this.world(a).at, v1 = V.mul(REST[b].position, 1000), v2 = V.mul(this.chainEnd(b, c), 1), l1 = V.len(v1), l2 = V.len(v2);
    const gap = V.sub(to, start), d = clamp(V.len(gap), Math.abs(l1 - l2) + 5, (l1 + l2) * 0.9985), dir = V.norm(gap);
    const pole = V.norm(V.sub(front, V.mul(dir, V.dot(front, dir)))), sign = a.startsWith('upper_leg') ? 1 : -1;
    const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), joint = V.add(V.add(start, dir, x), pole, sign * h), end = V.add(start, dir, d);
    const frame = (v, z) => { const y = V.norm(V.mul(v, -1)), side = V.norm(V.cross(y, z)); return Q.basis(side, y, V.cross(side, y)); };
    this.aimAt(a, Q.mul(frame(V.sub(joint, start), pole), Q.inv(frame(v1, [0, 0, 1]))));
    this.aimAt(b, Q.mul(frame(V.sub(end, joint), pole), Q.inv(frame(v2, [0, 0, 1]))));
    return V.len(gap) - d; // > 0 = could not quite reach
  }
  chainEnd(b, c) { let v = [0, 0, 0], n = c; while (n !== b) { v = V.add(v, V.mul(REST[n].position, 1000)); n = NAMES[REST[n].parent]; } return v; } // straight in rest
  leg(s, ankle, foot, front, toes = 0) {
    const miss = this.chain(`upper_leg_${s}`, `lower_leg_${s}`, `foot_${s}`, ankle, front);
    this.aimAt(`foot_${s}`, foot); this.turn[`toes_${s}`] = Q.axis([1, 0, 0], toes); return miss;
  }
  arm(s, wrist, hand, front) {
    this.chain(`upper_arm_${s}`, `lower_arm_${s}`, `hand_${s}`, wrist, front);
    // share the turning of the wrist along the forearm, as real arm bones do
    const rel = Q.mul(Q.inv(this.world(`lower_arm_${s}`).turn), hand); let t = 2 * Math.atan2(rel[1], rel[3]) * 180 / Math.PI; if (t > 180) t -= 360; if (t < -180) t += 360;
    const third = Q.axis([0, 1, 0], t / 3); this.turn[`lower_arm_${s}`] = Q.mul(this.turn[`lower_arm_${s}`], third); this.turn[`lower_arm_twist_${s}`] = third;
    this.aimAt(`hand_${s}`, hand);
  }
  // arm by angles: forward swing, sideways, inward turn, elbow, palm-down turn, wrist bend
  armBy(s, [swing, out, inward, elbow, palmDown, wrist = 0]) {
    const m = (q) => (s === 'l' ? q : Q.mirror(q)), third = Q.axis([0, 1, 0], -palmDown / 3);
    this.turn[`upper_arm_${s}`] = m(Q.mul(Q.axis([1, 0, 0], -swing), Q.mul(Q.axis([0, 0, 1], out), Q.axis([0, 1, 0], -inward))));
    this.turn[`lower_arm_${s}`] = m(Q.mul(Q.axis([1, 0, 0], -elbow), third)); this.turn[`lower_arm_twist_${s}`] = m(third);
    this.turn[`hand_${s}`] = m(Q.mul(third, Q.axis([0, 0, 1], -wrist)));
  }
  fingers(s, a, b = a, t = 0) { Object.assign(this.turn, fingerTurns(GRIPS[a].digits.map((d, i) => d.map((v, k) => lerp(v, GRIPS[b].digits[i][k] ?? 0, t))), s)); }
  back(x, y = 0, z = 0) { for (const n of ['spine', 'chest', 'upper_chest']) this.turn[n] = Q.euler(x / 3, y / 3, z / 3); } // + = lean forward, look left, tilt to his right
  headTo(x, y = 0, z = 0) { this.turn.neck = Q.euler(x * 0.4, y * 0.4, z * 0.4); this.turn.head = Q.euler(x * 0.6, y * 0.6, z * 0.6); }
  eyes(closed, lookX = 0, lookY = 0) { for (const s of ['l', 'r']) { this.turn[`eyelid_${s}`] = Q.axis([1, 0, 0], 34 * closed); this.turn[`eye_${s}`] = Q.euler(lookX, lookY); } }
}

function record(duration, loop, make, fps = 24) {
  const n = Math.max(2, Math.round(duration * fps)), times = Array.from({ length: n + 1 }, (_, i) => +(i / n * duration).toFixed(4)), poses = times.map((t, i) => make(loop && i === n ? 0 : t / duration, t));
  const tracks = [], round = (a) => a.map((v) => +v.toFixed(5));
  tracks.push({ bone: 'hips', times, positions: round(poses.flatMap((p) => V.mul(p.hips, 0.001))) });
  for (const b of NAMES) {
    let last; const q = poses.map((p) => { let v = p.local(b); if (last && last.reduce((s, x, i) => s + x * v[i], 0) < 0) v = v.map((x) => -x); return (last = v); });
    const still = q.every((v) => v.every((x, i) => Math.abs(x - q[0][i]) < 1e-5));
    tracks.push(still ? { bone: b, times: [0, times.at(-1)], rotations: round([...q[0], ...q[0]]) } : { bone: b, times, rotations: round(q.flat()) });
  }
  return { duration, loop, tracks };
}

// ---------- standing ----------
const FWD = [0, 0, 1], ANKLE = { l: JOINTS.foot_l.at, r: JOINTS.foot_r.at }, HIP = JOINTS.hips.at;
const blink = (t, at) => Math.max(...at.map((a) => bump(t, a, 0.055)));
const wave = (t, k = 1, off = 0) => Math.sin(2 * Math.PI * (k * t + off));
function standing(t = 0, live = 1) { // t = 0..1 once through the idle loop
  const p = new Pose(), breath = wave(t, 2) * live, sway = wave(t) * live;
  p.hips = [9 + 7 * sway, HIP[1] - 9, HIP[2] - 4 + 2 * wave(t, 1, 0.2) * live]; p.turn.hips = Q.euler(1, 2, 1.4 + 0.8 * sway);
  p.back(1.5 - 0.8 * breath, -2, -2.6 - 1.2 * sway); p.headTo(3 + 0.7 * wave(t, 1, 0.3) * live, 2 + 3 * wave(t, 1, 0.6) * live, 1);
  for (const [s, m] of [['l', 1], ['r', -1]]) {
    p.leg(s, V.add(ANKLE[s], [m * 6, 0, s === 'l' ? 14 : -10]), Q.axis([0, 1, 0], m * 4), [m * 0.12, 0, 1]);
    p.turn[`shoulder_${s}`] = Q.euler(0, 0, m * (-3 + 1.0 * breath));
    p.armBy(s, [2 + 1.2 * wave(t, 1, 0.1 + 0.1 * m) * live, 9 + 0.5 * breath, 6, 14 + 1.5 * sway, 22, 4]); p.fingers(s, 'relaxed', 'fist', 0.06 + 0.02 * sway);
  }
  p.eyes(live ? blink(t * 8, [1.7, 4.6, 7.1]) : 0);
  return p;
}

// ---------- walking ----------
const STRIDE = 1290, CYCLE = STRIDE / 1000 / WALK_SPEED, STANCE = 0.62, BALL = [0, -86, 140], HEEL = [0, -100, -50];
const pitchAt = (f) => { // foot turn: - toes up, + heel up
  const k = [[0, -17], [0.1, 0], [0.34, 0], [0.48, 20], [0.62, 52], [0.7, 54], [0.84, 6], [0.95, -17], [1, -17]];
  let i = 0; while (i < k.length - 2 && f >= k[i + 1][0]) i++; return lerp(k[i][1], k[i + 1][1], step(k[i][0], k[i + 1][0], f));
};
function ankleAt(f) { // f = 0 at heel strike; returns [forward, up] of the ankle
  const planted = (u) => { const a = pitchAt(u), pivot = a < 0 ? HEEL : BALL, v = V.mul(pivot, -1), w = Q.rot(Q.axis([1, 0, 0], a), v); return [292 - STRIDE * u + w[2] - v[2], 105 + w[1] - v[1]]; };
  if (f <= STANCE) return planted(f);
  const a = planted(STANCE), e = planted(0), t = (f - STANCE) / (1 - STANCE), m = -STRIDE * (1 - STANCE) * 0.6, t2 = t * t, t3 = t2 * t;
  return [(2 * t3 - 3 * t2 + 1) * a[0] + (t3 - 2 * t2 + t) * m * -0.2 + (3 * t2 - 2 * t3) * e[0] + (t3 - t2) * m, lerp(a[1], e[1], step(0, 1, t)) + 34 * Math.sin(Math.PI * t) ** 1.5 * (1 - 0.35 * t)];
}
function walking(t, hipY) {
  const p = new Pose(), yaw = 6 * Math.cos(2 * Math.PI * t), side = Math.sin(2 * Math.PI * (t - 0.06)); // t = 0: left heel strikes
  p.hips = [16 * side, hipY ?? HIP[1] - 24 + 16 * -Math.cos(4 * Math.PI * (t - 0.02)), HIP[2] + 10]; p.turn.hips = Q.euler(3, -yaw, -2.6 * side);
  p.back(3, 2.1 * yaw, 3 * side); p.headTo(-1 + 1 * Math.cos(4 * Math.PI * t), -1.1 * yaw, -0.6 * side);
  let miss = 0;
  for (const [s, m, f] of [['l', 1, t], ['r', -1, (t + 0.5) % 1]]) {
    const [z, y] = ankleAt(f), a = pitchAt(f), turn = Q.mul(Q.axis([0, 1, 0], m * 5), Q.axis([1, 0, 0], a));
    miss = Math.max(miss, p.leg(s, [m * 78, y, z - 6], turn, [m * 0.1, 0, 1], f < STANCE + 0.06 ? -Math.max(0, a) * 0.85 : -Math.max(0, a) * 0.85 * step(0.8, 0.68, f)));
    const w = -Math.cos(2 * Math.PI * (f - 0.02)); // the arm swings against its leg
    p.turn[`shoulder_${s}`] = Q.euler(0, m * -4 * w, m * -3); p.armBy(s, [4 + 21 * w, 9, 8, 20 + 13 * step(-0.6, 1, w), 26, 5]); p.fingers(s, 'relaxed', 'fist', 0.14);
  }
  p.eyes(blink(t, [0.4])); p.miss = miss; return p;
}
function levelHips() { // hips as high as both legs allow, then smoothed
  const N = 48, y = Array.from({ length: N }, (_, i) => { let h = HIP[1] - 14 - 14 * Math.cos(4 * Math.PI * (i / N - 0.02)); for (let k = 0; k < 60 && walking(i / N, h).miss > 0.6; k++) h -= 2; return h; });
  const out = y.map((_, i) => [-3, -2, -1, 0, 1, 2, 3].reduce((s, d) => s + y[(i + d + N) % N], 0) / 7);
  return (t) => { const f = (t % 1) * N, i = Math.floor(f); return lerp(out[i % N], out[(i + 1) % N], f - i); };
}

// ---------- moves between key poses: every key gives body, feet and hands in model space ----------
const mirrorV = (v) => [-v[0], v[1], v[2]], hand = (s, fingers, palm) => (s === 'l' ? Q.aim(V.norm(fingers), V.norm(palm)) : Q.aim(V.norm(fingers), V.mul(V.norm(palm), -1)));
function keyOf(p, extra = {}) { // read a finished pose back as a key
  const out = { hips: p.hips, turn: p.local('hips'), back: [4, 0, 0], head: [3, 0, 0], shut: 0, ...extra };
  for (const s of ['l', 'r']) {
    const f = p.world(`foot_${s}`), h = p.world(`hand_${s}`), k = p.world(`lower_arm_${s}`).at, a = p.world(`upper_arm_${s}`).at;
    out[`foot_${s}`] = f.at; out[`footTurn_${s}`] = f.turn; out[`knee_${s}`] = FWD; out[`wrist_${s}`] = h.at; out[`handTurn_${s}`] = h.turn;
    out[`elbow_${s}`] = V.norm(V.sub(V.mix(a, h.at, 0.5), k)); out[`grip_${s}`] = ['relaxed', 0.06];
  }
  return Object.assign(out, extra);
}
const slerp = (a, b, t) => { let d = a.reduce((s, v, i) => s + v * b[i], 0); if (d < 0) { b = b.map((v) => -v); d = -d; } if (d > 0.9995) { const q = a.map((v, i) => lerp(v, b[i], t)), l = Math.hypot(...q); return q.map((v) => v / l); } const o = Math.acos(d), s = Math.sin(o); return a.map((v, i) => (v * Math.sin((1 - t) * o) + b[i] * Math.sin(t * o)) / s); };
function between(a, b, t, bow = {}) {
  const o = {};
  for (const k of Object.keys(a)) o[k] = /urn/.test(k) ? slerp(a[k], b[k], t) : typeof a[k] === 'number' ? lerp(a[k], b[k], t) : typeof a[k][0] === 'string' ? [b[k][0], lerp(a[k][0] === b[k][0] ? a[k][1] : 0, b[k][1], t)] : V.mix(a[k], b[k], t);
  for (const [k, v] of Object.entries(bow)) o[k] = V.add(o[k], v, 4 * t * (1 - t)); // path bends outwards halfway
  return o;
}
function build(k) {
  const p = new Pose(); p.hips = k.hips; p.turn.hips = k.turn; p.back(...k.back); p.headTo(...k.head); p.eyes(k.shut);
  for (const s of ['l', 'r']) { p.leg(s, k[`foot_${s}`], k[`footTurn_${s}`], k[`knee_${s}`]); p.arm(s, k[`wrist_${s}`], k[`handTurn_${s}`], k[`elbow_${s}`]); p.fingers(s, 'relaxed', 'fist', k[`grip_${s}`][1]); }
  return p;
}
// keys = [time, key, bow?][]
const play = (keys) => (_, t) => { let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++; const [t0, a] = keys[i], [t1, b, bow] = keys[i + 1]; return build(between(a, b, step(t0, t1, t), bow)); };
const both = (name, l) => ({ [`${name}_l`]: l, [`${name}_r`]: mirrorV(l) });
const hands = (l, fingers, palm, elbow) => ({ ...both('wrist', l), handTurn_l: hand('l', fingers, palm), handTurn_r: hand('r', mirrorV(fingers), mirrorV(palm)), ...both('elbow', V.norm(elbow)) });
const feet = (l, turn = 4) => ({ ...both('foot', l), footTurn_l: Q.axis([0, 1, 0], turn), footTurn_r: Q.axis([0, 1, 0], -turn) });

const UP = keyOf(standing(0, 0));
function seated(seat, back, more) {
  const s = seat * 1000;
  return { ...UP, hips: [0, s + 128, -400], turn: Q.euler(-6, 0, 0), back: [back, 0, 0], head: [6, 0, 0], ...feet([112, 105, -4]), ...both('knee', V.norm([0.16, 0, 1])), ...hands([128, s + 235, -95], [-0.25, -0.35, 1], [0, -1, -0.3], [-0.75, 0.55, 0.35]), ...more };
}
const SITTING = seated(SEAT, 9), T = TABLE * 1000;
const AT_TABLE = seated(SEAT, 17, { hips: [0, SEAT * 1000 + 128, -385], head: [24, 0, 0], ...hands([150, T + 46, 10], [-0.62, -0.12, 0.8], [-0.12, -1, 0], [-0.6, 0.75, 0.3]), grip_l: ['relaxed', 0.12], grip_r: ['relaxed', 0.12] });
const LEAN = (seat) => ({ ...between(UP, seated(seat, 9), 0.5), turn: Q.euler(24, 0, 0), back: [20, 0, 0], head: [-14, 0, 0], hips: [0, 770, -230], ...hands([190, 740, 40], [-0.05, -0.75, 0.6], [-0.7, -0.5, -0.4], [-0.4, 0.2, 0.9]) });
const breathing = (key, t, more = {}) => { const b = wave(t, 2), k = { ...key, ...more }; return build({ ...k, back: V.add(k.back, [-0.9 * b, 0, 0.5 * wave(t)]), shut: Math.max(k.shut, blink(t * 8, [2.1, 5.8])) }); };

const REACHED = { ...UP, hips: V.add(UP.hips, [-6, -1, 26]), back: [9, 14, 0], head: [8, 4, 0], wrist_r: [-130, 1130, 470], handTurn_r: hand('r', [0.1, 0.1, 1], [1, -0.1, 0]), elbow_r: V.norm([0.45, 0.85, 0.3]), grip_r: ['relaxed', 0] };

// Bed: he sits down on its edge with his back to it, swings his legs up and lies back (made with his head to his left, mirrored below).
const M = BED * 1000, LYING = Q.basis([0, 0, 1], [1, 0, 0], [0, 1, 0]), EDGE = seated(BED, 9);
const PILLOW = { head: [15, 0, 0], back: [5, 0, 0] };
const ASLEEP = { ...EDGE, hips: [120, M + 112, -560], turn: LYING, ...PILLOW, shut: 1,
  foot_l: [-712, M + 72, -440], foot_r: [-708, M + 72, -660], footTurn_l: Q.mul(LYING, Q.euler(16, 12, 0)), footTurn_r: Q.mul(LYING, Q.euler(16, -14, 0)), knee_l: V.norm([0.1, 1, 0.25]), knee_r: V.norm([0.1, 1, -0.25]),
  wrist_l: [245, M + 262, -505], handTurn_l: hand('l', [0.25, -0.12, -1], [0.05, -1, 0.1]), elbow_l: V.norm([-0.5, 0.62, -0.6]),
  wrist_r: [50, M + 62, -850], handTurn_r: hand('r', [-1, -0.05, 0.12], [0, -1, 0.1]), elbow_r: V.norm([-0.1, 0.9, 0.42]), grip_l: ['relaxed', 0.1], grip_r: ['relaxed', 0.2] };
const HALFWAY = { ...ASLEEP, shut: 0, hips: [40, M + 122, -480], turn: slerp(EDGE.turn, LYING, 0.52), back: [26, 0, -4], head: [16, 0, 0],
  foot_l: [-520, M + 160, -150], foot_r: [-560, M + 150, -330], footTurn_l: slerp(EDGE.footTurn_l, ASLEEP.footTurn_l, 0.62), footTurn_r: slerp(EDGE.footTurn_r, ASLEEP.footTurn_r, 0.7), knee_l: V.norm([-0.2, 1, 0.5]), knee_r: V.norm([-0.2, 1, 0.3]),
  wrist_l: [330, M + 50, -420], handTurn_l: hand('l', [0.8, -0.1, 0.5], [0, -1, 0]), elbow_l: V.norm([-0.6, 0.3, 0.6]), wrist_r: [150, M + 60, -800], handTurn_r: hand('r', [0.3, -0.1, -1], [0, -1, 0]), elbow_r: V.norm([-0.7, 0.4, 0.6]) };

const reversed = (c) => ({ ...c, tracks: c.tracks.map((t) => { const key = t.rotations ? 'rotations' : 'positions', w = t.rotations ? 4 : 3, n = t.times.length; return { ...t, times: t.times.map((v) => +(c.duration - v).toFixed(4)).reverse(), [key]: Array.from({ length: n }, (_, i) => t[key].slice((n - 1 - i) * w, (n - i) * w)).flat() }; }) });

const swap = (b) => b.replace(/_([lr])$/, (_, s) => (s === 'l' ? '_r' : '_l'));
const mirrored = (c) => ({ ...c, tracks: c.tracks.map((t) => (t.rotations ? { ...t, bone: swap(t.bone), rotations: t.rotations.map((v, i) => (i % 4 === 1 || i % 4 === 2 ? -v : v)) } : { ...t, positions: t.positions.map((v, i) => (i % 3 ? v : -v)) })) });

export function makeClips() {
  const hipHeights = levelHips();
  const C = {
    idle: record(8, true, (t) => standing(t), 10),
    walk: { ...record(CYCLE, true, (t) => walking(t, hipHeights(t)), 30), speed: WALK_SPEED },
    reach: record(1.5, false, play([[0, UP], [0.75, REACHED], [0.9, REACHED], [1.5, UP]])),
    sit_down: record(1.5, false, play([[0, UP], [0.6, LEAN(SEAT)], [1.5, SITTING]])),
    sit_idle: record(8, true, (t) => breathing(SITTING, t, { head: [6 + wave(t, 1, 0.3), 5 * wave(t), 0] }), 10),
    sit_to_table: record(0.9, false, play([[0, SITTING], [0.9, AT_TABLE, both('wrist', [30, 70, 0])]])),
    sit_at_table: record(8, true, (t) => breathing(AT_TABLE, t), 10),
    get_into_bed: record(4.2, false, play([[0, UP], [0.6, LEAN(BED)], [1.4, EDGE], [2.8, HALFWAY, { foot_l: [0, 60, 60], foot_r: [0, 60, 60] }], [4.0, { ...ASLEEP, shut: 0.4 }], [4.2, { ...ASLEEP, shut: 0.55 }]])),
    sleep: record(8, true, (t) => breathing(ASLEEP, t), 10),
  };
  for (const n of ['get_into_bed', 'sleep']) C[n] = mirrored(C[n]); // the bed's head end is on his right
  C.stand_up = reversed(C.sit_down); C.leave_table = reversed(C.sit_to_table); C.get_out_of_bed = reversed(C.get_into_bed);
  return named(C);
}

// One finger roll of the precision screwdriver, for the bench hands: thumb and middle finger roll the handle, open, go back.
// While they hold it (0 to `turn.until` seconds) the handle turns by turn.degrees about its own +Y (right hand; the left hand turns the other way).
export function makeHandClips() {
  const a = GRIPS.screwdriver_turn_a.digits, b = GRIPS.screwdriver_turn_b.digits;
  const open = (d) => d.map((v, i) => (i === 0 ? [v[0] - 7, ...v.slice(1)] : i === 2 ? [v[0] - 9, ...v.slice(1)] : v));
  const keys = [[0, a], [0.45, b], [0.58, open(b)], [0.88, open(a)], [1, a]], times = keys.map((k) => k[0]);
  const tracks = ['l', 'r'].flatMap((s) => { const poses = keys.map((k) => fingerTurns(k[1], s)); return Object.keys(poses[0]).map((bone) => ({ bone, times, rotations: poses.flatMap((p) => p[bone].map((v) => +v.toFixed(5))) })); });
  return named({ screwdriver_turn: { duration: 1, loop: true, turn: { degrees: 48, until: 0.45 }, tracks } });
}
const named = (clips) => Object.entries(clips).map(([name, c]) => ({ name, ...c }));
