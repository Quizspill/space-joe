// Joe's skeleton: joint places measured for a 1.78 m man (plus 24 mm of shoe sole), in millimetres.
// He stands on y = 0 facing +Z, his LEFT side is +X, arms held 38 degrees out ("A pose").
// Every arm, hand and finger bone points down its own -Y axis. With all arm bones turned to zero the arm hangs
// straight down, palm towards the body, thumb forward. The right side is an exact mirror of the left.
import { V } from './sculpt.js';

export const rad = (deg) => deg * Math.PI / 180;
export const Q = { // quaternions [x, y, z, w]
  id: [0, 0, 0, 1],
  axis: (a, deg) => { const s = Math.sin(rad(deg) / 2), n = V.norm(a); return [n[0] * s, n[1] * s, n[2] * s, Math.cos(rad(deg) / 2)]; },
  mul: (a, b) => [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]],
  inv: (q) => [-q[0], -q[1], -q[2], q[3]],
  rot: (q, v) => { const t = V.mul(V.cross(q, v), 2); return V.add(V.add(v, t, q[3]), V.cross(q, t)); },
  // turns about x, then y, then z (degrees), like the rest of the project
  euler: (x, y = 0, z = 0) => Q.mul(Q.axis([0, 0, 1], z), Q.mul(Q.axis([0, 1, 0], y), Q.axis([1, 0, 0], x))),
  mirror: (q) => [q[0], -q[1], -q[2], q[3]], // same move on the other side of the body
  basis: (x, y, z) => { // from three unit axes
    const m = [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]], t = m[0] + m[4] + m[8];
    let q;
    if (t > 0) q = [m[7] - m[5], m[2] - m[6], m[3] - m[1], 1 + t];
    else if (m[0] > m[4] && m[0] > m[8]) q = [1 + m[0] - m[4] - m[8], m[1] + m[3], m[2] + m[6], m[7] - m[5]];
    else if (m[4] > m[8]) q = [m[1] + m[3], 1 + m[4] - m[0] - m[8], m[5] + m[7], m[2] - m[6]];
    else q = [m[2] + m[6], m[5] + m[7], 1 + m[8] - m[0] - m[4], m[3] - m[1]];
    const l = Math.hypot(...q); return q.map((v) => v / l);
  },
  // bone turn whose -Y runs along dir and whose -X (the palm side) faces pad as nearly as it can
  aim: (dir, pad) => { const y = V.norm(V.mul(dir, -1)), z = V.norm(V.cross(V.mul(pad, -1), y)); return Q.basis(V.cross(y, z), y, z); },
};

// ---------- the left hand, in its own frame: wrist at 0, fingers down -Y, palm faces -X, thumb side +Z ----------
export const FOREARM = 255, UPPER_ARM = 285;
const finger = (name, mcp, splay, len, r) => ({ name, mcp, rot: Q.axis([1, 0, 0], -splay), len, r });
export const FINGERS = [ // joint place, sideways spread, bone lengths (the last one ends at the fingertip), radius at each joint and the tip
  finger('index', [1, -88, 27], 5, [44, 25, 24], [9.6, 8.7, 7.7, 6.9]),
  finger('middle', [2, -91, 6.5], 0.5, [48, 29, 25], [9.7, 8.9, 7.9, 7.0]),
  finger('ring', [1, -85, -14], -5, [44, 27, 25], [9.3, 8.4, 7.5, 6.7]),
  finger('little', [-1, -76, -32], -12, [34, 20, 22], [8.2, 7.3, 6.5, 5.8]),
];
const thumbPts = [[-6, -22, 25], [-9, -56, 49], [-9, -84, 64]], thumbPad = [-0.72, 0, -0.69];
export const THUMB = {
  name: 'thumb', len: [V.len(V.sub(thumbPts[1], thumbPts[0])), V.len(V.sub(thumbPts[2], thumbPts[1])), 29], r: [13, 11, 9.8, 8.4],
  mcp: thumbPts[0], rot: Q.aim(V.sub(thumbPts[1], thumbPts[0]), thumbPad),
  rot2: Q.aim(V.sub(thumbPts[2], thumbPts[1]), thumbPad),
};

const S = {}; // name -> { parent, at (model space), turn (model space) }
const bone = (name, parent, at, turn = Q.id) => { S[name] = { parent, at, turn }; };
bone('hips', null, [0, 960, -5]);
bone('spine', 'hips', [0, 1060, -12]);
bone('chest', 'spine', [0, 1190, -18]);
bone('upper_chest', 'chest', [0, 1330, -22]);
bone('neck', 'upper_chest', [0, 1520, -28]);
bone('head', 'neck', [0, 1615, -8]);
export const HEAD = [0, 1670, 14]; // middle of the line between the ear holes: the zero point of head.js
export const EYE = [32, 17, 75]; // left eyeball centre from HEAD
for (const [s, m] of [['l', 1], ['r', -1]]) {
  const side = (v) => [v[0] * m, v[1], v[2]], q = (t) => (m > 0 ? t : Q.mirror(t)), eye = side(V.add(HEAD, EYE));
  bone(`eye_${s}`, 'head', eye); bone(`eyelid_${s}`, 'head', eye);
  bone(`shoulder_${s}`, 'upper_chest', side([28, 1478, -8]));
  const A = Q.axis([0, 0, 1], 38), top = [180, 1468, -16];
  const inArm = (y) => V.add(top, Q.rot(A, [0, y, 0]));
  bone(`upper_arm_${s}`, `shoulder_${s}`, side(top), q(A));
  bone(`lower_arm_${s}`, `upper_arm_${s}`, side(inArm(-UPPER_ARM)), q(A));
  bone(`lower_arm_twist_${s}`, `lower_arm_${s}`, side(inArm(-UPPER_ARM - 130)), q(A));
  const wrist = inArm(-UPPER_ARM - FOREARM);
  bone(`hand_${s}`, `lower_arm_twist_${s}`, side(wrist), q(A));
  for (const f of [THUMB, ...FINGERS]) {
    let at = f.mcp, parent = `hand_${s}`;
    f.len.forEach((l, i) => {
      const rot = i && f.rot2 ? f.rot2 : f.rot, n = `${f.name}_${i + 1}_${s}`;
      bone(n, parent, side(V.add(wrist, Q.rot(A, at))), q(Q.mul(A, rot)));
      at = V.add(at, Q.rot(rot, [0, -l, 0])); parent = n;
    });
  }
  bone(`upper_leg_${s}`, 'hips', side([92, 940, -6]));
  bone(`lower_leg_${s}`, `upper_leg_${s}`, side([97, 520, -2]));
  bone(`foot_${s}`, `lower_leg_${s}`, side([100, 105, -14]));
  bone(`toes_${s}`, `foot_${s}`, side([106, 36, 128]));
}
export const JOINTS = S;
export const FEET = { ankle: [100, 105, -14] };

// Skeleton in the output format. names: which bones to keep (missing parents become roots). shift(name): mm added to the place of root bones.
export function skeleton(names = Object.keys(S), rootAt = (n) => S[n].at, rootTurn = (n) => S[n].turn) {
  const index = Object.fromEntries(names.map((n, i) => [n, i]));
  const bones = names.map((n) => {
    const b = S[n], p = index[b.parent] === undefined ? null : S[b.parent];
    const position = p ? Q.rot(Q.inv(p.turn), V.sub(b.at, p.at)) : rootAt(n), rotation = p ? Q.mul(Q.inv(p.turn), b.turn) : rootTurn(n);
    return { name: n, parent: p ? index[b.parent] : -1, position: position.map((v) => v / 1000), rotation };
  });
  return { bones, index };
}
export const byIndex = (index, weigh) => (p, n) => {
  const out = {};
  for (const [k, w] of Object.entries(weigh(p, n))) { if (index[k] === undefined) throw new Error(`no bone ${k}`); out[index[k]] = w; }
  return out;
};
