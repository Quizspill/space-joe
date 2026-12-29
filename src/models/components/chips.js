// Chip packages: bent-lead (SOT, SOP, TSSOP, LQFP) and leadless (QFN), metal shield cans.
import { roundRect, circle, offset, move, Path } from './kit.js';
import { markUV } from './marks.js';
import { fillet } from './passives.js';

// L = body along x, W = along y, span = lead tip to lead tip across W, n = leads per side (rows at -y and +y; quad: all four).
export const GULL = {
  'sot23': { L: 2.9, W: 1.3, h: 1.0, span: 2.4, pitch: 0.95, n: 3, lw: 0.42, only: { low: [0, 2], high: [1] } },
  'sot23-5': { L: 2.9, W: 1.6, h: 1.1, span: 2.8, pitch: 0.95, n: 3, lw: 0.4, only: { low: [0, 1, 2], high: [0, 2] } },
  'sot23-6': { L: 2.9, W: 1.6, h: 1.1, span: 2.8, pitch: 0.95, n: 3, lw: 0.4 },
  'sop8': { L: 4.9, W: 3.9, h: 1.55, span: 6.0, pitch: 1.27, n: 4, lw: 0.42 },
  'sop16': { L: 9.9, W: 3.9, h: 1.55, span: 6.0, pitch: 1.27, n: 8, lw: 0.42 },
  'msop10': { L: 3, W: 3, h: 1.0, span: 4.9, pitch: 0.5, n: 5, lw: 0.22 },
  'tssop8': { L: 3, W: 4.4, h: 1.0, span: 6.4, pitch: 0.65, n: 4, lw: 0.25 },
  'tssop20': { L: 6.5, W: 4.4, h: 1.0, span: 6.4, pitch: 0.65, n: 10, lw: 0.25 },
  'tssop28': { L: 9.7, W: 4.4, h: 1.0, span: 6.4, pitch: 0.65, n: 14, lw: 0.25 },
  'lqfp48': { L: 7, W: 7, h: 1.5, span: 9, pitch: 0.5, n: 12, lw: 0.22, quad: true },
  'lqfp64': { L: 10, W: 10, h: 1.5, span: 12, pitch: 0.5, n: 16, lw: 0.22, quad: true },
};
export const QFN = {
  'qfn24': { a: 4, n: 6, pitch: 0.5 }, 'qfn32': { a: 5, n: 8, pitch: 0.5 }, 'qfn40': { a: 6, n: 10, pitch: 0.5 }, 'qfn48': { a: 7, n: 12, pitch: 0.5 }, 'dfn10': { a: 3, n: 5, pitch: 0.5, two: true },
};

function body(k, L, W, z0, h, mark, burnt) {
  const o = roundRect(L, W, 0.09 * h + 0.09, 2), uv = markUV('ic_epoxy', mark, L, W), side = () => [0.06, 0.06], t = 0.09 * h;
  const dot = L > 2.95 && W > 2.5 ? [move(circle(Math.min(0.35, W * 0.09), 20), -L / 2 + 0.13 * L + 0.2, -W / 2 + 0.16 * W + 0.15)] : [];
  const hole = burnt ? [crater(Math.min(L, W) * 0.24)] : [];
  const m = k.m('ic_epoxy');
  m.loft(o, new Path(-t - 0.03, z0).line(-t, z0 + 0.04).line(0, z0 + (h - z0) / 2).line(-t, h - 0.05).line(-t - 0.05, h), { uv: side });
  m.cap(offset(o, -t - 0.03), [], z0, false, side).cap(offset(o, -t - 0.05), [...dot, ...hole].map((q) => offset(q, 0.015)), h, true, uv);
  k.in([0, 0, h], {}, () => { for (const d of dot) k.m('ic_epoxy').pocket(d, 0.015, 0.06, true, uv); });
  if (burnt) { // the chip blew a hole through its own lid
    const c = hole[0];
    k.in([0, 0, h], {}, () => {
      k.m('ic_epoxy').loft(c, new Path(0.015, 0).line(-0.1, -0.25), { uv: side });
      k.m('ic_epoxy').cap(offset(c, -0.1), [], -0.25, true, side);
      k.box('silicon_die', c[0].x * 0.9, c[0].x * 0.7, -0.24, -0.16, { e: 0.02 }); // the bare die shows at the bottom
    });
  }
}
const crater = (r) => { const f = (a) => r * (1 + 0.16 * Math.sin(3 * a + 1) + 0.09 * Math.sin(7 * a)); return circle(1, 36).map((p) => { const a = Math.atan2(p.ny, p.nx), q = f(a); return { x: q * p.nx, y: q * p.ny, nx: p.nx, ny: p.ny }; }); };

const leg = (k, W, span, h, lw) => {
  const y0 = W / 2 - 0.15, y1 = span / 2, foot = Math.min(0.55, (span - W) / 2 * 0.55), z = h * 0.52, t = 0.15;
  k.strip('tin_plate', [[y0, z], [y1 - foot - 0.12, z], [y1 - foot, t * 0.6], [y1, t * 0.6]], lw, t, { r: 0.16, seg: 2 });
  k.in([y1 - 0.02, 0, 0], {}, () => fillet(k, lw * 1.15, 0.28, 0.17));
};

export function gullChip(k, kind, { mark = '', burnt = false } = {}) {
  const c = GULL[kind];
  k.as(`${k.group}_body`, () => body(k, c.L, c.W, 0.1, c.h, mark, burnt));
  k.as(`${k.group}_pins`, () => legPositions(kind).forEach(({ x, y, a }) => {
    const turned = a % 180 === 0;
    k.in(turned ? [0, y, 0] : [x, 0, 0], { rz: a }, () => leg(k, turned ? c.L : c.W, c.quad ? c.span : c.span, c.h, c.lw));
  }));
}
// Lead tips in datasheet order: pin 1 lower left, counting along -y, then up +x (quad), back along +y, down -x.
export function legPositions(kind) {
  const c = GULL[kind], out = [], s = c.span / 2 - 0.2, at = (i) => (i - (c.n - 1) / 2) * c.pitch, all = [...Array(c.n).keys()];
  const low = c.only?.low ?? all, high = c.only?.high ?? all;
  for (const i of low) out.push({ x: at(i), y: -s, a: -90 });
  if (c.quad) for (const i of all) out.push({ x: s, y: at(i), a: 0 });
  for (const i of [...high].reverse()) out.push({ x: at(i), y: s, a: 90 });
  if (c.quad) for (const i of [...all].reverse()) out.push({ x: -s, y: at(i), a: 180 });
  return out;
}

export function qfn(k, kind, { mark = '', burnt = false } = {}) {
  const c = QFN[kind];
  k.as(`${k.group}_body`, () => body(k, c.a, c.a, 0.03, 0.8, mark, burnt));
  k.as(`${k.group}_pins`, () => qfnPositions(kind).forEach(({ x, y, a }) => k.in([x, y, 0], { rz: a }, () => {
    k.box('tin_plate', 0.4, 0.24, 0.0, 0.2, { cx: -0.17, e: 0.02 });
    k.in([0.03, 0, 0], {}, () => fillet(k, 0.27, 0.3, 0.2));
  })));
}
export function qfnPositions(kind) {
  const c = QFN[kind], out = [], s = c.a / 2, all = [...Array(c.n).keys()], at = (i) => (i - (c.n - 1) / 2) * c.pitch;
  for (const i of all) out.push({ x: at(i), y: -s, a: -90 });
  if (!c.two) for (const i of all) out.push({ x: s, y: at(i), a: 0 });
  for (const i of [...all].reverse()) out.push({ x: at(i), y: s, a: 90 });
  if (!c.two) for (const i of [...all].reverse()) out.push({ x: -s, y: at(i), a: 180 });
  return out;
}

// Stamped tin shield over a radio section: folded edges with gaps, two vent holes, spot-soldered feet.
export function shieldCan(k, { w = 12, d = 11, h = 1.8 } = {}) {
  const o = roundRect(w, d, 0.5, 6), vents = [move(circle(0.45, 24), -w * 0.18, d * 0.26), move(circle(0.45, 24), w * 0.32, d * 0.24)];
  const m = k.m('shield_can');
  m.loft(o, new Path(-0.2, 0.25).line(0, 0.25).line(0, h - 0.3).arc('z', -0.3, h, 4)).cap(offset(o, -0.3), vents, h).loft(o, new Path(-0.2, h - 0.25).line(-0.2, 0.25));
  m.cap(offset(o, -0.2), vents, h - 0.25, false);
  for (const v of vents) m.loft(v, new Path(0, h).line(0, h - 0.25));
  const foot = (x, y, a) => k.in([x, y, 0], { rz: a }, () => { k.box('shield_can', 0.22, 1.5, 0, 0.6, { cx: -0.11, e: 0.03 }); fillet(k, 1.5, 0.5, 0.45); });
  for (const s of [-1, 0, 1]) { foot(w / 2, s * d * 0.34, 0); foot(-w / 2, s * d * 0.34, 180); foot(s * w * 0.34, d / 2, 90); foot(s * w * 0.34, -d / 2, -90); }
}
