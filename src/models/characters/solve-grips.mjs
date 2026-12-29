// Works out how Joe's hand holds each tool and writes grips.js: node solve-grips.mjs [name...]   (then run bake.mjs)
// Hand and tool are moved together until the fingertip pads touch the tool's grip points and nothing cuts through anything.
// Contact points: the *.parts.js files in ../tools (RIGHT hand, mm, tool space; solved mirrored for the left hand).
import { writeFileSync } from 'node:fs';
import { V, clamp } from './sculpt.js';
import { Q, FINGERS, THUMB } from './rig.js';
import { reach, padOf, LIMITS } from './poses.js';
import { TOOL_GRIPS } from './grips.js';

const DIGITS = [THUMB, ...FINGERS];
const along = (y0, y1, r) => ([x, y, z]) => Math.hypot(x, y - clamp(y, y0, y1), z) - r; // rod on the tool's Y axis
const radial = ([x, , z]) => [-x, 0, -z];
const DRIVER = along(-15, 97, 7.1), SPUDGER = ([x, y, z]) => Math.max(Math.abs(x) - 4.2, Math.abs(z) - 2.8, -y, y - 139.7), PROBE = along(4, 121, 4.4);
const PEN = [[14, 14, 18, 4, 0], [42, 44, 20, 0, 0], [48, 48, 24, 0, 0], [62, 66, 34, 0, 0], [66, 64, 34, 0, 0]];
const roll = ([x, y, z], deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return [x * c + z * s, y, z * c - x * s]; };

// touch: digit -> [point, way the pad faces, true = press with the end of the finger instead of the flat pad]. down (or face): where the tool's -Y (or +Z) should roughly go in the hand frame, left hand. slide: 0.5 = middle of the pad, 1 = fingertip.
// firm: how strongly the direction counts. slip: below 1 the pads may sit higher or lower on the tool than its grip points.
const JOBS = {
  screwdriver: { solid: DRIVER, down: [-0.98,0.1, 0], firm: 500, slip: 0.02, base: [[20, 10, 14, 0, 0], [5, 50, 25, 0, 0], [50, 30, 18, 0, 0], [58, 40, 22, 0, 0], [64, 46, 26, 0, 0]],
    touch: { 0: [[6.3, 46, 2]], 1: [[0, 106, 0], [0, -1, 0], true], 2: [[-6.3, 44, 2]] } },
  screwdriver_power: { solid: DRIVER, down: [-0.35, -0.6, 0.72], base: [[20, 14, 14, 0, 0], [62, 50, 26, 0, 0], [70, 62, 32, 0, 0], [76, 74, 38, 0, 0], [78, 76, 40, 0, 0]],
    touch: { 0: [[4, 38, 5]], 1: [[-6, 40, 0]], 2: [[-6.4, 56, 0]] } },
  pry: { solid: SPUDGER, down: [-0.55, -0.82, 0.1], base: PEN, touch: { 0: [[1, 64, 2.8], [0, 0, -1]], 1: [[0, 58, -2.8], [0, 0, 1]], 2: [[-2, 72, -2.8], [0, 0, 1]] } },
  pry_hook: { solid: SPUDGER, down: [0.55, 0.82, -0.1], base: PEN, touch: { 0: [[1, 84, 2.8], [0, 0, -1]], 1: [[0, 90, -2.8], [0, 0, 1]], 2: [[-2, 76, -2.8], [0, 0, 1]] } },
  probe: { solid: PROBE, down: [-0.76, -0.65, 0], firm: 300, slip: 0.04, base: PEN, touch: { 1: [[0, 47, 4.4]], 0: [[3.9, 51, -2]], 2: [[-3.9, 44, -2]] } },
  // two fingertips on something 4 mm thick (tweezers, a screw, a ribbon plug); the thing hangs down from them
  pinch: { solid: ([x, y, z]) => Math.max(Math.abs(x) - 2, Math.abs(z) - 3, Math.abs(y - 5) - 14), down: [-0.62, -0.78, 0.05], base: [[16, 14, 20, 8, 0], [48, 42, 22, 0, 0], [46, 48, 26, 0, 0], [50, 54, 30, 0, 0], [52, 52, 30, 0, 0]],
    touch: { 0: [[2, 0, 0]], 1: [[-2, 0, 0]] } },
  // the meter's selector: origin = middle of the knob on the panel, +Z out of the panel
  turn_knob: { solid: ([x, y, z]) => Math.min(z, Math.max(Math.hypot(x, y) - 19, z - 3), Math.max(Math.abs(x) - 3, Math.abs(y) - 17, z - 11)), base: PEN, face: [0.6, 0.75, 0.2], slide: 0.85,
    touch: { 0: [[3, -8, 6], [-1, 0, 0]], 1: [[-3, 6, 6], [1, 0, 0]] } },
};

const tipOf = (i, a) => { const f = DIGITS[i], b = reach(i, a)[2], n = Q.rot(b.turn, V.norm([-0.75, -0.66, 0])); return { p: V.add(V.add(b.at, Q.rot(b.turn, [-0.6, f.r[3] - f.len[2], 0])), n, f.r[3]), n }; };
const PALM = [...FINGERS.map((f, i) => [[0, -14, [13, 4, -6, -15][i]], f.mcp, 13]), [[-9, -20, 20], [-9, -54, 45], 13], [[-1, -76, 27], [-3, -52, 41], 7]];
function bodyPoints(digits) { // balls that stand for the hand: [place, radius, digit]
  const out = [];
  for (const [a, b, r] of PALM) for (const t of [0, 0.33, 0.67, 1]) out.push([V.mix(a, b, t), r, -1]);
  digits.forEach((a, i) => { const f = DIGITS[i]; reach(i, a).forEach((b, k) => { for (const t of [0.15, 0.5, 0.85]) out.push([V.add(b.at, Q.rot(b.turn, [0, -f.len[k] * t * (k === 2 ? 0.86 : 1), 0])), f.r[k] + (f.r[k + 1] - f.r[k]) * t, i]); }); });
  return out;
}
const mx = (p) => [-p[0], p[1], p[2]];
function solve({ solid, touch, base, down, face, fixed, slide, firm = 40, slip = 1 }) {
  const targets = Object.entries(touch).map(([i, [p, n, tip]]) => ({ i: +i, at: tip ? (a) => tipOf(+i, a) : (a) => padOf(+i, a, slide), p: mx(p), n: V.norm(mx(n ?? radial(p))) }));
  const errors = ({ d, o, q }) => targets.map(({ i, p, n, at }) => { const t = at(d[i]); const e = V.sub(t.p, V.add(o, Q.rot(q, p))), up = V.dot(e, Q.rot(q, [0, 1, 0])); return { mm: Math.sqrt(V.dot(e, e) - (Math.abs(n[1]) > 0.9 ? 0 : 1 - slip) * up * up), turn: 1 - V.dot(t.n, Q.rot(q, n)) }; });
  const cost = (s) => {
    let c = errors(s).reduce((x, e) => x + 3 * e.mm ** 2 + 90 * e.turn, 0);
    s.d.forEach((a, i) => a.forEach((v, k) => { c += 0.004 * (v - base[i][k]) ** 2; }));
    for (let i = 1; i < 5; i++) { c += 0.01 * (s.d[i][2] - 0.5 * s.d[i][1]) ** 2; if (i > 1) c += 0.004 * (s.d[i][0] - s.d[i - 1][0]) ** 2; }
    if (!fixed) c += firm * (1 - V.dot(Q.rot(s.q, down ? [0, -1, 0] : [0, 0, 1]), V.norm(down ?? face)));
    const inv = Q.inv(s.q), b = bodyPoints(s.d);
    for (const [p, r, i] of b) { const gap = solid(mx(Q.rot(inv, V.sub(p, s.o)))) - r + (touch[i] ? 1.2 : 0.3); if (gap < 0) c += 4 * gap * gap; }
    for (let j = 24; j < b.length; j++) for (let k = j + 1; k < b.length; k++) if (b[j][2] !== b[k][2]) { const g = V.len(V.sub(b[j][0], b[k][0])) - b[j][1] - b[k][1] + 1.5; if (g < 0) c += 2 * g * g; } // fingers do not cut through each other
    return c;
  };
  const start = (spin) => {
    if (fixed) return { d: base.map((a) => [...a]), o: fixed.o, q: fixed.q };
    const q = down ? Q.mul(Q.aim(V.norm(down), [-1, 0, 0]), Q.axis([0, 1, 0], spin)) : Q.mul(Q.mul(Q.aim(V.mul(V.norm(face), -1), [-1, 0, 0]), Q.axis([1, 0, 0], 90)), Q.axis([0, 0, 1], spin)), pads = targets.map((t) => t.at(base[t.i]).p);
    const mid = (l) => l.reduce((a, b) => V.add(a, b, 1 / l.length), [0, 0, 0]);
    return { d: base.map((a) => [...a]), q, o: V.sub(mid(pads), Q.rot(q, mid(targets.map((t) => t.p)))) };
  };
  let best, low = Infinity;
  for (const spin of fixed ? [0] : [0, 40, 80, 120, 160, 200, 240, 280, 320]) {
    let s = start(spin), c = cost(s);
    const attempt = (n) => { const v = cost(n); if (v < c) { c = v; s = n; return true; } return false; };
    for (let h = 12; h > 0.03; h *= 0.72) for (let r = 0; r < 14; r++) {
      const was = c;
      for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) for (const e of [h, -h]) { const lim = LIMITS[i ? 'finger' : 'thumb'][k], d = s.d.map((a) => [...a]); d[i][k] = clamp(d[i][k] + e, ...lim); if (d[i][k] !== s.d[i][k] && attempt({ ...s, d })) break; }
      if (!fixed) for (const ax of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) {
        for (const e of [h, -h]) if (attempt({ ...s, o: V.add(s.o, ax, e) })) break;
        for (const e of [h, -h]) { // turn about the middle of the grip points
          const m = targets[0].p, q = Q.mul(Q.axis(ax, e), s.q); if (attempt({ ...s, q, o: V.sub(V.add(s.o, Q.rot(s.q, m)), Q.rot(q, m)) })) break;
        }
      }
      if (was - c < 0.001 * c) break;
    }
    if (c < low) { low = c; best = s; }
  }
  const inv = Q.inv(best.q), cut = Math.min(...bodyPoints(best.d).map(([p, r]) => solid(mx(Q.rot(inv, V.sub(p, best.o)))) - r));
  return { ...best, low, report: `${errors(best).map((e) => `${e.mm.toFixed(1)}mm/${Math.round(Math.acos(1 - e.turn) * 57.3)}deg`).join(' ')}  deepest overlap ${cut.toFixed(1)} mm  cost ${low.toFixed(0)}` };
}
const only = process.argv.slice(2), out = { ...TOOL_GRIPS };
const round = (l, k) => l.map((v) => +v.toFixed(k));
for (const [name, job] of Object.entries(JOBS)) {
  if (only.length && !only.includes(name)) continue;
  const save = (n, s) => { out[n] = { digits: s.d.map((a) => round(a, 1)), socket: { position: round(s.o, 2), rotation: round(s.q, 5) } }; console.log(n.padEnd(20), s.report); };
  const s = solve(job); save(name, s);
  if (name === 'screwdriver') for (const [k, deg] of [['a', -24], ['b', 24]]) { // the two ends of one finger roll: thumb and middle finger travel round the handle, the fingertip stays on the cap
    const { 0: t, 1: cap, 2: m } = job.touch;
    save(`screwdriver_turn_${k}`, solve({ ...job, base: s.d, fixed: s, touch: { 0: [roll(t[0], deg)], 1: cap, 2: [roll(m[0], deg)] } }));
  }
}
writeFileSync(new URL('./grips.js', import.meta.url), `// Written by solve-grips.mjs, do not edit by hand. LEFT hand; digits in degrees, socket = where the tool's own zero point and axes go in the hand frame (mm).\nexport const TOOL_GRIPS = {\n${Object.entries(out).map(([n, g]) => `  ${n}: ${JSON.stringify(g)},`).join('\n')}\n};\n`);
