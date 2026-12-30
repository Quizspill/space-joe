// node src/repair/guide.test.mjs    A player who knows nothing: only does what the hint says and lets go when the edge turns red. Must finish every job.
import assert from 'node:assert/strict';
import { createHand } from './hand.js';
import { keyOf, nextStep } from './guide.js';
import { setup } from './robot.mjs';
import { readySpeakers } from '../world/speaker-models.js';

const DT = 1 / 40, times = [];
/** react = seconds between the red edge and letting go; Infinity = never lets go. */
export function play(seed, id, { react = 0.25, sheets = readySpeakers } = {}) {
  const { game, repair } = setup(seed), R = () => game.state.repair, log = [];
  repair.newGame(seed, { sheets });
  const hand = createHand(repair, R), d = R().devices[id];
  repair.toBench(id);
  let seconds = 0, holds = 0;
  const frame = () => { game.step(DT); if (game.clock.isExhausted) game.clock.passNight(); seconds += DT; const f = hand.update(DT); log.push(...f.events.map((e) => e.type)); return f; };
  for (let i = 0; i < (react === Infinity ? 60 : 400); i++) {
    const step = nextStep(R(), repair.tuning), name = `game ${seed} ${id} ${d.sheet} step ${i}: ${step?.say}`;
    assert.ok(step, name);
    if (step.job) return { game, repair, d, log, seconds, holds, steps: i, step };
    if (step.wait) { for (let t = 0; t < 1; t += DT) frame(); continue; }
    if (step.bench) { assert.ok(repair.toBench(step.bench).ok, name); continue; }
    if (step.swap) { const done = repair.swapIn(step.swap.slot, R().devices[step.swap.device].slots[step.swap.slot].unit); assert.ok(done.ok, `${name}: ${done.say}`); continue; }
    const start = hand.start(step.thing, step.flow);
    assert.ok(start.ok, `${name}: ${keyOf(step.thing)} ${start.say}`);
    holds++;
    let red = 0;
    for (let t = 0; hand.now; t += DT) {
      const f = frame();
      red = f.tint > 0.1 ? red + DT : 0;
      if (red > react || (step.thing.button && t > 0.8)) hand.letGo();
      assert.ok(t < 30, `${name}: never done (${hand.now?.action} ${f.feel} ${f.risk} ${f.danger.toFixed(2)})`);
    }
    for (let t = 0; t < 0.6; t += DT) frame(); // the mouse goes to the next thing
  }
  if (react === Infinity) return { d, log };
  assert.fail(`game ${seed} ${id} ${d.sheet}: no end, now "${nextStep(R(), repair.tuning)?.say}"`);
}

const longest = {};
for (let seed = Number(process.argv[2]) || 0, end = Number(process.argv[3]) || 60; seed < end; seed++) for (const id of ['neighbour', 'own']) {
  const p = play(seed, id), name = `game ${seed} ${id} ${p.d.sheet} ${JSON.stringify(p.d.truth)}`;
  const solder = /soldering/.test(p.step.say);
  if (!solder) assert.ok(p.d.on, `${name}: ready without ever switching on`);
  const { record } = p.repair.finish(id, id === 'own' ? 'keep' : 'return');
  if (solder) { assert.ok(p.d.truth.some((f) => f.way === 'solder'), name); continue; }
  assert.ok(record.works, `${name}: ${record.problemsLeft} ${record.damage}`);
  assert.deepEqual([record.damage, record.screwsLeftOver], [[], 0], name);
  if (id === 'neighbour') assert.equal(record.paid, 25, name);
  times.push(p.seconds);
  const l = longest[p.d.sheet] ??= { n: 0, holds: 0, seconds: 0 };
  l.n++; l.holds += p.holds; l.seconds += p.seconds;
}
// Prying can never break anything, however long he holds, however tired he is and however old the plastic
for (let seed = 0; seed < 8; seed++) {
  const { game, repair } = setup(seed);
  repair.newGame(seed, { sheets: readySpeakers });
  const d = game.state.repair.devices.neighbour, hand = createHand(repair, () => game.state.repair);
  repair.toBench('neighbour');
  d.looks.yellowed = 1;
  for (let i = 0; i < 14 * 60; i++) game.step(1); // late in the day: very tired
  let n = 0;
  for (let step; (step = nextStep(game.state.repair, repair.tuning)).thing;) {
    assert.ok(++n < 80, `game ${seed}: stuck at ${step.say} ${hand.look(step.thing, step.flow)?.why ?? ''}`);
    assert.ok(hand.start(step.thing, step.flow).ok, step.say);
    const pry = hand.now.action === 'pry';
    for (let t = 0, red = 0; hand.now && t < 30; t += DT) {
      const f = hand.update(DT), events = f.events.map((e) => e.type);
      if (pry) assert.ok(!events.some((e) => ['part_cracked', 'battery_punctured'].includes(e)), `game ${seed}: ${step.say}`);
      red = f.tint > 0.1 ? red + DT : 0;
      if ((!pry && red > 0.25) || (step.thing.button && t > 0.8)) hand.letGo(); // on a pry he keeps holding, red or not
    }
    hand.stop();
  }
}
// Never letting go at the red edge still breaks something now and then: mistakes stay possible
let broken = 0;
for (let seed = 0; seed < 25; seed++) broken += play(seed, 'neighbour', { react: Infinity }).log.filter((e) => ['slip', 'part_cracked', 'wire_torn', 'battery_punctured'].includes(e)).length;
assert.ok(broken > 0, 'nothing ever goes wrong');
console.log(`guide: ok (${times.length} repairs, longest ${Math.round(Math.max(...times))} s)`, Object.entries(longest).map(([k, l]) => `${k}: ${(l.holds / l.n).toFixed(0)} holds ${(l.seconds / l.n).toFixed(0)} s`).join(', '), `careless: ${broken} mistakes`);
