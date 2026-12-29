import { toPart, joined, mirrorX, tucked, noise, V } from './sculpt.js';
import { skeleton, byIndex, HEAD, EYE } from './rig.js';
import { buildHead, eyeball, cornea, tintHead, tintEye, lidShare } from './head.js';
import { GRIPS, gripFor } from './poses.js';

export function sculptJoe() {
  const { bones, index } = skeleton(), parts = [];
  const put = (g) => ({ ...g, P: g.P.map((p) => V.add(p, HEAD)) }), back = (p) => V.sub(p, HEAD);
  const add = (name, material, g, weigh, tint) => parts.push(toPart(name, material, put(g), byIndex(index, (p) => weigh(back(p))), tint && ((p, n) => tint(back(p), n))));
  const h = buildHead(26000);
  const side = (p) => (p[0] < 0 ? 'r' : 'l'), only = (b) => () => ({ [b]: 1 });
  add('head', 'skin', h.skin, (p) => { const l = lidShare(p); return { head: 1 - l, [`eyelid_${side(p)}`]: l }; }, (p, n) => { const a = tucked(h.field, p, n, 11, 0.5); return tintHead(p).map((v, i) => v * a ** [0.8, 1.1, 1.15][i]); });
  // root darker than tip, every lock its own shade
  const grey = (v) => [v, v, v], strands = (name, list) => {
    const g = joined(list), shade = list.flatMap((l) => l.P.map((_, i) => l.shade * (0.7 + 0.4 * l.UV[i][1]))); let i = 0;
    add(name, 'hair', g, only('head'), () => grey(shade[i++]));
  };
  add('hair', 'hair', h.mass.g, only('head'), (p, n) => grey(tucked(h.mass.F, p, n, 7, 0.8) * (1 + 0.12 * noise(p[0] / 9, p[1] / 9, p[2] / 9))));
  strands('hair_locks', h.hair); strands('eyebrows', h.brows);
  for (const s of ['l', 'r']) {
    const m = (g) => (s === 'l' ? g : mirrorX(g));
    add(`eye_${s}`, 'eye', m(eyeball()), only(`eye_${s}`), tintEye);
    add(`cornea_${s}`, 'eye_cornea', m(cornea()), only(`eye_${s}`));
    add(`eyelashes_${s}`, 'lash', m(h.lash), (p) => (p[1] > EYE[1] - 1 ? { [`eyelid_${s}`]: 1 } : { head: 1 }));
  }
  return { name: 'Joe Hartley', parts, bones, grips: Object.fromEntries(Object.keys(GRIPS).map((g) => [g, { l: gripFor(g, 'l'), r: gripFor(g, 'r') }])), clips: {} };
}
