// The working loop: nothing to start with, work comes by text, parts are bought, and there is always a way to earn.
import assert from 'node:assert/strict';
import { createGame } from '../core/game.js';
import { config } from '../config/start-values.js';
import { names } from '../data/names.js';
import { createMarket } from '../ui/market/data.js';
import { checkRepairState } from './save.js';
import { nextStep } from './guide.js';
import { createHand } from './hand.js';
import { createRobot } from './robot.mjs';

const game = createGame({ config, names, storage: { read: async () => ({}), write: async () => {} } });
game.newGame();
const R = () => game.state.repair, repair = game.repair, market = createMarket(game);
const robot = createRobot(game, repair), hand = createHand(repair, R);
assert.equal(game.state.money, 100);
assert.deepEqual(R().devices, {});
assert.equal(repair.checkTexts(), false, 'not in the very first second');
game.clock.advance(2);
assert.equal(R().text.kind, 'speaker', 'the first job is a speaker');
assert.deepEqual(checkRepairState(JSON.parse(JSON.stringify(R()))).text, R().text, 'a waiting text survives a save');

/** Follows the guide, buying what it asks for, then hands the thing back. */
function work(id) {
  assert.ok(repair.toBench(id).ok);
  for (let i = 0; i < 600 && !nextStep(R(), repair.tuning).job; i++) {
    const step = nextStep(R(), repair.tuning);
    if (game.clock.isExhausted) robot.sleep();
    if (step.fresh) {
      assert.equal(repair.freshPart(step.fresh).ok, false, 'no free parts');
      const sheet = R().devices[id].sheet, l = market.search('ebuy', market.needPart(sheet, step.fresh))[0];
      assert.ok(market.buy(l.id).ok, `can pay ${l.price} from ${game.state.money}`);
      assert.ok(repair.freshPart(step.fresh).ok);
      continue;
    }
    if (step.wait) { game.clock.advance(5); continue; }
    assert.ok(hand.start(step.thing, step.flow).ok, step.say);
    for (let t = 0; t < 900 && hand.now; t++) { game.step(1 / 30); if (hand.update(1 / 30).tint > 0.1) hand.letGo(); }
    hand.stop();
  }
  return repair.finish(id, 'return');
}

assert.ok(repair.acceptText().ok);
assert.deepEqual(Object.keys(R().devices), ['neighbour']);
let money = game.state.money;
work('neighbour');
assert.ok(game.state.money >= money);
assert.equal(repair.checkTexts(), false, 'a short breather');

// Rounds of work: the money only ever comes from jobs, and every job can be paid for.
for (let round = 0; round < 12; round++) {
  game.clock.advance(31);
  if (game.clock.isExhausted) robot.sleep();
  repair.checkTexts();
  assert.ok(R().text, `round ${round}: a new text`);
  const kind = R().text.kind;
  assert.ok(repair.acceptText().ok);
  money = game.state.money;
  const done = work(kind === 'phone' ? 'phone' : 'neighbour');
  assert.ok(done.ok, `${kind}: ${done.say}`);
  assert.ok(game.state.money >= money - 0.01 || done.record.damage.length, `${kind}: never out of pocket (${money} -> ${game.state.money}, ${done.record.problemsLeft})`);
}

// Broke and stuck on a part that cannot be paid for: a speaker text still comes.
game.changeMoney(-game.state.money, 'test');
repair.phoneJob('phn_mango_pulse13', ['cracked_screen']);
game.clock.advance(31);
if (game.clock.isExhausted) robot.sleep();
repair.checkTexts();
assert.equal(R().text?.kind, 'speaker');
assert.ok(repair.acceptText().ok);
assert.ok(work('neighbour').record.paid > 0, 'and it pays');
console.log('loop: ok');
