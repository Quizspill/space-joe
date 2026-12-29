// Joe's first-person hands and forearms for the bench view (generator; the game loads the finished file, see index.js).
import { toPart, mirrorX, joined, noise } from './sculpt.js';
import { FOREARM, skeleton, byIndex, JOINTS } from './rig.js';
import { buildHand, weighHand, tintHand, handField } from './hand.js';
import { GRIPS, gripFor } from './poses.js';
import { sleeveEnd } from './clothes.js';
import { makeHandClips } from './clips.js';

export const APART = 120; // rest pose: wrists this far left and right of the middle, arms pointing down

export function sculptHands() {
  const names = Object.keys(JOINTS).filter((n) => /^(lower_arm|hand|thumb|index|middle|ring|little)/.test(n));
  const { bones, index } = skeleton(names, (n) => [n.endsWith('_l') ? APART : -APART, FOREARM, 0], () => [0, 0, 0, 1]);
  const h = buildHand(1.15, 44000, 250), parts = [];
  const nails = joined(h.nails), sleeve = sleeveEnd(2.4, 9000);
  for (const s of ['l', 'r']) {
    const put = (g) => { const m = { ...g, P: g.P.map(([x, y, z]) => [x + APART, y, z]) }; return s === 'l' ? m : mirrorX(m); };
    const back = (p) => [Math.abs(p[0]) - APART, p[1], p[2]], n0 = (n) => (s === 'l' ? n : [-n[0], n[1], n[2]]);
    const weigh = byIndex(index, (p) => weighHand(back(p), s));
    parts.push(toPart(`hand_${s}`, 'skin', put(h.skin), weigh, (p, n) => tintHand(back(p), n0(n))));
    parts.push(toPart(`nails_${s}`, 'nail', put(nails), weigh));
    parts.push(toPart(`sleeve_${s}`, 'flannel', put(sleeve), byIndex(index, () => ({ [`lower_arm_${s}`]: 1 })), sleeve.tint && ((p, n) => sleeve.tint(back(p), n0(n)))));
  }
  const grips = {};
  for (const g of Object.keys(GRIPS)) grips[g] = { l: gripFor(g, 'l'), r: gripFor(g, 'r') };
  return { name: 'Joe Hartley: hands', parts, bones, grips, clips: makeHandClips() };
}
