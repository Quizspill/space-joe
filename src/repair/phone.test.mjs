// node src/repair/phone.test.mjs    A practice phone comes fully apart and goes back together with the one-button hand.
import assert from 'node:assert/strict';
import { planFor } from './device.js';
import { createHand } from './hand.js';
import { sheets } from './mechanics.js';
import { setup } from './robot.mjs';

for (const sheet of Object.keys(sheets).filter((id) => id.startsWith('phn_'))) {
  const { game, repair } = setup(1), R = () => game.state.repair;
  repair.newGame(1, { sheets: ['spk_square_loop'] });
  assert.ok(repair.toBench(repair.addPractice(sheet)).ok);
  const hand = createHand(repair, R), d = R().devices.practice, plan = planFor(d);
  const hold = (thing, flow) => {
    const what = hand.look(thing, flow);
    if (!what?.action || what.flow !== flow || !hand.start(thing, flow).ok) return false;
    for (let t = 0; hand.now && t < 60; t += 0.025) {
      game.step(0.025);
      if (game.clock.isExhausted) game.clock.passNight();
      if (hand.update(0.025).tint > 0.1) hand.letGo();
    }
    hand.stop();
    return true;
  };
  const things = [...Object.keys(plan.holes).map((hole) => ({ hole })), ...Object.keys(plan.joints).map((joint) => ({ joint })), ...Object.keys(plan.parts).map((slot) => ({ slot }))];
  /** Going back, a part waits until everything it would cover is in: the same order the hints go in. */
  const early = ({ slot }) => slot && (Object.entries(plan.parts).some(([x, p]) => p.under.includes(slot) && d.slots[x].state !== 'attached')
    || Object.entries(plan.joints).some(([x, j]) => j.under.includes(slot) && d.joints[x].seat < 1)
    || Object.entries(plan.holes).some(([x, h]) => h.under.includes(slot) && h.part !== slot && d.holes[x].screw === null));
  const all = (flow) => { for (let i = 0, moved = true; moved && i < 40; i++) { moved = false; for (const thing of things) { if (flow === 'in' && early(thing)) continue; const before = JSON.stringify([d.slots, d.holes, d.joints]); if (hold(thing, flow) && before !== JSON.stringify([d.slots, d.holes, d.joints])) moved = true; } } };
  const out = () => Object.entries(d.slots).filter(([slot, s]) => slot !== plan.root && s.state !== 'attached').map(([slot]) => slot);

  // letting go half way through a pry goes on prying, not gluing it back
  const lid = { slot: 'back_glass' };
  for (const hole of Object.keys(plan.holes).filter((h) => h.startsWith('bottom'))) hold({ hole }, 'out');
  assert.ok(hand.start(lid).ok);
  for (let t = 0; t < 30 && d.slots.back_glass.points.every((p) => p >= 0.5); t += 0.025) { game.step(0.025); hand.update(0.025); }
  hand.letGo();
  assert.equal(hand.look(lid).action, 'pry', `${sheet}: half pried stays prying`);
  all('out');
  for (const slot of ['back_glass', 'screen', 'battery', 'board', 'rear_camera']) assert.ok(out().includes(slot), `${sheet}: the ${slot} comes out (out: ${out()})`);
  all('in');
  assert.deepEqual(out(), [], `${sheet}: everything goes back`);
  assert.deepEqual(Object.entries(d.holes).filter(([, h]) => h.screw === null || h.turned > 0).map(([h]) => h), [], `${sheet}: every screw is back`);
  console.log(`${sheet}: ${Object.keys(plan.parts).length} parts apart and together again`);
}
console.log('ok: practice phones');
