// node src/core/game.test.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { config } from '../config/start-values.js';
import { names } from '../data/names.js';
import { createGame } from './game.js';

const storage = { read: async () => ({}), write: async () => {} };
const fresh = (money = 100) => {
  const game = createGame({ config: { ...config, money: { ...config.money, start: money } }, names, storage });
  game.newGame();
  return game;
};

// Pause reasons: the clock runs only when no reason is left
{
  const game = createGame({ config, names, storage });
  assert.ok(game.clock.isPaused && !game.isPlaying, 'the title screen holds the clock');
  game.newGame();
  assert.ok(!game.clock.isPaused);
  const changes = [];
  game.events.addEventListener('pausechange', (e) => changes.push(e.detail));
  game.pause('menu'); game.pause('menu'); game.pause('blur');
  game.step(0.25);
  assert.equal(game.state.clock.minute, 420);
  game.resume('menu');
  assert.ok(game.clock.isPaused, 'blur still holds it');
  game.resume('never held');
  game.resume('blur');
  assert.ok(!game.clock.isPaused);
  game.step(0.25);
  assert.equal(game.state.clock.minute, 420.25);
  assert.deepEqual(changes, [
    { paused: true, reasons: ['menu'] }, { paused: true, reasons: ['menu', 'blur'] },
    { paused: true, reasons: ['blur'] }, { paused: false, reasons: [] },
  ]);
  assert.throws(() => game.pause(), TypeError);
}

// Quitting forgets the reasons of closed screens, but not that the window is in the background
{
  const game = fresh();
  game.pause('menu'); game.pause('blur');
  assert.equal(await game.quitToTitle(), true);
  assert.equal(game.isPlaying, false);
  game.newGame();
  assert.ok(game.clock.isPaused);
  game.resume('blur');
  assert.ok(!game.clock.isPaused);
}

// Money: cents stay exact, never below $0, and the history always adds up to the balance
{
  const game = fresh();
  assert.equal(game.changeMoney(0.1, 'test') && game.changeMoney(0.2, 'test'), true);
  assert.equal(game.state.money, 100.3);
  assert.equal(game.changeMoney(-100.31, 'too much'), false);
  assert.equal(game.state.money, 100.3);
  assert.throws(() => game.changeMoney(NaN, 'x'), TypeError);
  assert.throws(() => game.changeMoney(5), TypeError);
  const history = game.state.hooks.financial_history;
  assert.deepEqual(history[0], { day: 1, date: '2027-06-07', time: '07:00', amount: 100, balance: 100, reason: 'Starting money' });
  assert.equal(Math.round(history.reduce((sum, h) => sum + h.amount, 0) * 100) / 100, 100.3);
}

// Food: paid if there is enough, down to exactly $0; otherwise skipped with no debt
{
  const game = fresh(8);
  const night = () => { game.clock.advance(960); return game.sleep(); };
  assert.deepEqual([night().foodPaid, game.state.money], [true, 3]);
  assert.deepEqual([night().foodPaid, game.state.money], [false, 3]);
  const exact = fresh(5);
  exact.clock.advance(960);
  const summary = exact.sleep();
  assert.deepEqual([summary.foodPaid, summary.money], [true, 0]);
  assert.deepEqual(game.state.hooks.event_log.map((e) => e.type), ['new_game', 'day_start', 'sleep', 'day_start', 'sleep', 'day_start']);
  assert.match(game.state.hooks.event_log.at(-1).text, /Not enough money for food/);
}

// Settings: only known names and sensible values are kept
{
  const game = fresh(), changes = [];
  game.events.addEventListener('settingchange', (e) => changes.push(e.detail));
  game.setSetting('renderScale', 0.75);
  game.setSetting('showFps', true);
  assert.deepEqual(game.settings, { renderScale: 0.75, warningTint: 1, hints: true, showFps: true });
  assert.deepEqual(changes, [{ key: 'renderScale', value: 0.75 }, { key: 'showFps', value: true }]);
  for (const [key, value] of [['renderScale', 9], ['renderScale', '1'], ['renderScale', NaN], ['showFps', 1], ['toString', 1]]) {
    assert.throws(() => game.setSetting(key, value), TypeError);
  }
}

// Every hook in FUTURE_HOOKS.md has its slot, and nothing else does
{
  const table = await readFile(new URL('../../FUTURE_HOOKS.md', import.meta.url), 'utf8');
  const listed = [...table.matchAll(/^\| ([a-z_]+) \|/gm)].map((m) => m[1]);
  assert.ok(listed.length >= 13);
  assert.deepEqual(Object.keys(fresh().state.hooks).sort(), listed.sort());
}
console.log('game: all checks passed');
