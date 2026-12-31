// node src/repair/phone.test.mjs    Every phone job ends paid, and every phone comes fully apart and goes back together, with the one-button hand.
import assert from 'node:assert/strict';
import { planFor, works } from './device.js';
import { checkRepairState } from './save.js';
import { createHand } from './hand.js';
import { nextStep } from './guide.js';
import { planOf, sheets } from './mechanics.js';
import { setup } from './robot.mjs';

/** What e-Buy would have delivered: a new part for the phone on the table. */
const buy = (game, slot) => game.state.hooks.inventory.push({ kind: 'part', sheet: game.state.repair.devices.phone.sheet, slot, paid: 10, listed: null });

// Every job every model can arrive with: the guide alone leads to a phone that works, goes back and is paid for. Then the next one comes.
for (const sheet of Object.keys(sheets).filter((id) => id.startsWith('phn_'))) for (const fault of ['swollen_battery', 'dead_battery', 'cracked_back', 'cracked_screen', 'bad_display', 'dead_display', 'cracked_lens', 'blown_speaker', 'bad_port', 'worn_buttons', 'port_dirt', 'loose_plug']) {
  const { game, repair } = setup(1), r = () => game.state.repair;
  repair.newGame(1);
  const needs = { cracked_back: 'back_glass', worn_buttons: 'buttons_right' }[fault];
  if (needs && !planOf(sheet).parts[needs]) continue;
  if (fault === 'bad_port' && planOf(sheet).parts.port.bond?.kind === 'solder') continue; // soldered to the board: needs hot air
  assert.ok(repair.phoneJob(sheet, [fault]));
  assert.equal(works(r(), r().devices.phone, repair.tuning), false, `${sheet} ${fault}: handing it back as it is must not pay`);
  repair.toBench('phone');
  const hand = createHand(repair, r), dev = () => r().devices.phone, said = [];
  for (let i = 0; i < 400 && !nextStep(r(), repair.tuning).job; i++) {
    const step = nextStep(r(), repair.tuning), name = `${sheet} ${fault}: ${step.say}`;
    said.push(step.say);
    if (step.fresh) { buy(game, step.fresh); assert.ok(repair.freshPart(step.fresh).ok, name); continue; }
    if (step.wait) { game.step(5); continue; }
    assert.ok(step.thing, `stuck, ${name}`);
    const offer = hand.start(step.thing, step.flow);
    assert.ok(offer.ok, `${name}: ${JSON.stringify(offer)}`);
    for (let t = 0; t < 900 && hand.now; t++) { game.step(1 / 30); if (game.clock.isExhausted) game.clock.passNight(); if (hand.update(1 / 30).tint > 0.1) hand.letGo(); }
    hand.stop();
  }
  checkRepairState(JSON.parse(JSON.stringify(r()))); // a game saved now loads again
  const money = game.state.money, done = repair.finish('phone', 'return');
  assert.ok(done.ok && done.record.paid > 0 && game.state.money > money, `${sheet} ${fault}: ${JSON.stringify(done.record ?? done)} | ${said.slice(-6).join(' / ')}`);
  assert.ok(repair.phoneJob(), 'the next one arrives');
  checkRepairState(JSON.parse(JSON.stringify(r())));
  console.log(`ok: ${sheet} ${fault} repaired and paid $${done.record.paid}`);
}

for (const sheet of Object.keys(sheets).filter((id) => id.startsWith('phn_'))) {
  const { game, repair } = setup(1), R = () => game.state.repair;
  repair.newGame(1, { sheets: ['spk_square_loop'] });
  repair.phoneJob(sheet, []);
  assert.ok(repair.toBench('phone').ok);
  const hand = createHand(repair, R), d = R().devices.phone, plan = planFor(d);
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
  const lid = { slot: plan.parts.back_glass ? 'back_glass' : 'screen' }; // some open from the front
  for (const hole of Object.keys(plan.holes).filter((h) => h.startsWith('bottom'))) hold({ hole }, 'out');
  assert.ok(hand.start(lid).ok);
  for (let t = 0; t < 30 && d.slots[lid.slot].points.every((p) => p >= 0.5); t += 0.025) { game.step(0.025); hand.update(0.025); }
  hand.letGo();
  assert.equal(hand.look(lid).action, 'pry', `${sheet}: half pried stays prying`);
  all('out');
  for (const slot of ['back_glass', 'screen', 'battery', 'board', 'rear_camera'].filter((s) => plan.parts[s])) assert.ok(out().includes(slot), `${sheet}: the ${slot} comes out (out: ${out()})`);
  all('in');
  assert.deepEqual(out(), [], `${sheet}: everything goes back`);
  assert.deepEqual(Object.entries(d.holes).filter(([, h]) => h.screw === null || h.turned > 0).map(([h]) => h), [], `${sheet}: every screw is back`);
  console.log(`${sheet}: ${Object.keys(plan.parts).length} parts apart and together again`);
}
console.log('ok: practice phones');

// A plug left out under a part that is already screwed down: the hints take the part off again, not round in circles.
{
  const { game, repair } = setup(1), r = () => game.state.repair;
  repair.newGame(1);
  assert.ok(repair.phoneJob('phn_samwich_milkyway26ultra', []));
  repair.toBench('phone');
  r().devices.phone.joints.port_usb.seat = 0;
  const hand = createHand(repair, r);
  for (let i = 0; i < 100 && !nextStep(r(), repair.tuning).job; i++) {
    const step = nextStep(r(), repair.tuning);
    assert.ok(hand.start(step.thing, step.flow).ok, step.say);
    for (let t = 0; t < 900 && hand.now; t++) { game.step(1 / 30); if (hand.update(1 / 30).tint > 0.1) hand.letGo(); }
    hand.stop();
  }
  assert.ok(nextStep(r(), repair.tuning).job && r().devices.phone.joints.port_usb.seat >= 1, `plug under a screwed part: ${nextStep(r(), repair.tuning).say}`);
  console.log('ok: forgotten plug under a screwed part');
}

// A screw turned by a stray press and then covered by a plate: the guide takes the plate off again and tightens it.
{
  const { game, repair, robot } = setup(1), r = () => game.state.repair;
  repair.newGame(1);
  assert.ok(repair.phoneJob('phn_askalot_bitmap10proxl', ['swollen_battery']));
  repair.toBench('phone');
  const hand = createHand(repair, r), d = () => r().devices.phone;
  const run = (thing, flow, say) => {
    if (game.clock.isExhausted) robot.sleep();
    const started = hand.start(thing, flow);
    assert.ok(started.ok, `${say}: ${started.say} ${JSON.stringify([thing, flow, r().devices.phone.slots])}`);
    for (let t = 0; t < 900 && hand.now; t++) { game.step(1 / 30); if (hand.update(1 / 30).tint > 0.1) hand.letGo(); }
    hand.stop();
  };
  let knocked = false;
  for (let i = 0; i < 400 && !nextStep(r(), repair.tuning).job; i++) {
    const step = nextStep(r(), repair.tuning);
    if (step.fresh) { buy(game, step.fresh); repair.freshPart(step.fresh); continue; }
    if (!knocked && step.flow === 'in' && step.thing.slot === 'board_cover') { Object.assign(d().holes.board, { turned: 0.4, tight: 0 }); knocked = true; run(step.thing, 'in', step.say); continue; }
    run(step.thing, step.flow, step.say);
  }
  assert.ok(knocked);
  assert.deepEqual(repair.finish('phone', 'return').record.problemsLeft, []);
  console.log('ok: covered loose screw');
}
