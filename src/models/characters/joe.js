import { toPart, joined, mirrorX, tucked, noise, V } from './sculpt.js';
import { Q, JOINTS, FOREARM, UPPER_ARM, skeleton, byIndex, HEAD, EYE } from './rig.js';
import { buildHead, eyeball, cornea, tintHead, tintEye, lidShare } from './head.js';
import { buildHand, weighHand, tintHand } from './hand.js';
import { buildShirt, buildTee, buildJeans, buildShoe, buildSock, tintSock, sleeveEnd, weighBody, weighShoe, tintShirt, tintJeans, tintSole, tintUpper, fromArm } from './clothes.js';
import { makeClips } from './clips.js';
import { GRIPS, gripFor } from './poses.js';

// show one set, hide the other
export const FOOTWEAR = { shoes: ['sole', 'upper', 'laces', 'eyelets'].flatMap((n) => [`shoe_${n}_l`, `shoe_${n}_r`]), socks: ['sock_l', 'sock_r'] };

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
  dress(parts, index);
  return { name: 'Joe Hartley', parts, bones, grips: Object.fromEntries(Object.keys(GRIPS).map((g) => [g, { l: gripFor(g, 'l'), r: gripFor(g, 'r') }])), clips: makeClips(), footwear: FOOTWEAR };
}

export function dress(parts, index) {
  const weigh = (f) => byIndex(index, f), grey = (v) => [v, v, v];
  const dark = (F, tint, size, most) => (p, n) => { const a = tucked(F, p, n, size, most); return tint(p).map((v) => v * a); };
  const shirt = buildShirt(17000, tintShirt), jeans = buildJeans(13000, tintJeans), shoe = buildShoe();
  parts.push(toPart('shirt', 'flannel', shirt.main, weigh(weighBody), dark(shirt.F, tintShirt, 26, 0.7)));
  parts.push(toPart('shirt_hem', 'flannel', shirt.hem, weigh(weighBody)));
  parts.push(toPart('shirt_collar', 'flannel', shirt.collar, weigh((p) => ({ upper_chest: 0.75, neck: 0.25 }))));
  parts.push(toPart('shirt_placket', 'flannel', shirt.placket, weigh(weighBody)));
  parts.push(toPart('shirt_pocket', 'flannel', shirt.pocket, weigh(weighBody)));
  parts.push(toPart('shirt_buttons', 'button', joined(shirt.buttons), weigh(weighBody)));
  parts.push(toPart('tshirt', 'cotton_tee', buildTee(), weigh(() => ({ upper_chest: 1 })), (p) => grey(0.75 + 0.25 * Math.min(1, Math.max(0, p[2] / 60)))));
  parts.push(toPart('jeans', 'denim', jeans.main, weigh(weighBody), dark(jeans.F, tintJeans, 26, 0.65)));
  parts.push(toPart('jeans_hems', 'denim', jeans.hems, weigh(weighBody), tintJeans));
  const arm = buildHand(2.1, 8500), T = JOINTS.upper_arm_l.turn, wrist = [0, -UPPER_ARM - FOREARM, 0];
  const place = (g) => ({ ...g, P: g.P.map((p) => fromArm(V.add(p, wrist))), N: g.N.map((n) => Q.rot(T, n)) });
  const local = (p) => V.sub(Q.rot(Q.inv(T), V.sub([Math.abs(p[0]), p[1], p[2]], JOINTS.upper_arm_l.at)), wrist);
  const sock = buildSock(), roll = sleeveEnd(3, 5000, -285);
  for (const s of ['l', 'r']) {
    const m = (g) => (s === 'l' ? g : mirrorX(g));
    parts.push(toPart(`sleeve_roll_${s}`, 'flannel', m(place(roll)), weigh(() => ({ [`lower_arm_${s}`]: 1 })), (p, n) => roll.tint(local(p), Q.rot(Q.inv(T), [n[0] * Math.sign(p[0]), n[1], n[2]]))));
    const w = weigh((p) => weighHand(local(p), s));
    parts.push(toPart(`hand_${s}`, 'skin', m(place(arm.skin)), w, (p, n) => tintHand(local(p), Q.rot(Q.inv(T), [n[0] * Math.sign(p[0]), n[1], n[2]]))));
    parts.push(toPart(`nails_${s}`, 'nail', m(place(joined(arm.nails))), w));
    parts.push(toPart(`sock_${s}`, 'sock', m(sock), weigh((p) => { const t = 0.01 * Math.min(100, Math.max(0, p[1] - 95)), o = weighShoe(p); for (const k in o) o[k] *= 1 - t; return { ...o, [`lower_leg_${s}`]: t }; }), tintSock));
    parts.push(toPart(`shoe_sole_${s}`, 'rubber_sole', m(shoe.sole), weigh(weighShoe), tintSole));
    parts.push(toPart(`shoe_upper_${s}`, 'canvas_shoe', m(shoe.upper), weigh(weighShoe), tintUpper));
    parts.push(toPart(`shoe_laces_${s}`, 'lace', m(shoe.laces), weigh(weighShoe)));
    parts.push(toPart(`shoe_eyelets_${s}`, 'eyelet', m(shoe.eyelets), weigh(weighShoe)));
  }
}
