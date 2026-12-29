// node src/core/clock.test.mjs
import assert from 'node:assert/strict';
import { config } from '../config/start-values.js';
import { names } from '../data/names.js';
import { addDays, isDate, seasonOf, weekdayOf } from './calendar.js';
import { createGame } from './game.js';

const storage = { read: async () => ({}), write: async () => {} };
const fresh = (over = {}) => {
  const game = createGame({ config: { ...config, ...over }, names, storage });
  game.newGame();
  return game;
};
const heard = (game, type) => { const list = []; game.events.addEventListener(type, (e) => list.push(e.detail)); return list; };

// Calendar
assert.equal(weekdayOf('2027-06-07'), 'Monday');
assert.equal(addDays('2027-06-30', 1), '2027-07-01');
assert.equal(addDays('2027-12-31', 1), '2028-01-01');
assert.equal(weekdayOf('2028-01-01'), 'Saturday');
assert.equal(addDays('2028-02-28', 1), '2028-02-29'); // leap year
assert.equal(addDays('2027-02-28', 1), '2027-03-01');
for (const [date, season] of [['2027-02-28', 'winter'], ['2027-03-01', 'spring'], ['2027-05-31', 'spring'], ['2027-06-01', 'summer'],
  ['2027-08-31', 'summer'], ['2027-09-01', 'autumn'], ['2027-11-30', 'autumn'], ['2027-12-01', 'winter'], ['2028-01-01', 'winter']]) {
  assert.equal(seasonOf(date), season, date);
}
assert.ok(isDate('2028-02-29') && !isDate('2027-02-29') && !isDate('2027-13-01') && !isDate('7 June') && !isDate(null));

// A new game
{
  const { clock } = fresh();
  assert.deepEqual([clock.day, clock.timeString(), clock.weekday, clock.dateISO, clock.season], [1, '07:00', 'Monday', '2027-06-07', 'summer']);
  assert.equal(clock.tiredness, 0);
}

// Minutes: 1 real second = 1 game minute, in small steps, and a long frame never jumps
{
  const game = fresh(), ticks = heard(game, 'tick'), hours = heard(game, 'hour');
  for (let i = 0; i < 60 * 64; i++) game.step(1 / 64);
  assert.equal(game.clock.timeString(), '08:00');
  assert.equal(ticks.length, 60);
  assert.deepEqual(hours, [{ day: 1, hour: 8, minute: 0 }]);
  game.step(3600);
  assert.equal(game.state.clock.minute, 8 * 60 + 0.25);
  for (const odd of [0, -5, NaN]) game.step(odd);
  assert.equal(game.state.clock.minute, 8 * 60 + 0.25);
}

// Tiredness and the 23:00 stop
{
  const game = fresh(), { clock } = game, tired = heard(game, 'exhausted');
  clock.advance(8 * 60);
  assert.equal(clock.tiredness, 0.5);
  clock.advance(8 * 60 - 5);
  assert.equal(clock.timeString(), '22:55');
  assert.ok(!clock.isExhausted && tired.length === 0);
  clock.advance(500);
  assert.deepEqual([clock.timeString(), clock.tiredness, clock.isExhausted, tired.length], ['23:00', 1, true, 1]);
  game.step(0.25);
  clock.advance(60);
  assert.deepEqual([clock.timeString(), clock.day, tired.length], ['23:00', 1, 1]);
}

// Bed: not before 20:00, and the night ends at 07:00 the next day
{
  const game = fresh(), days = heard(game, 'newday');
  game.clock.advance(13 * 60 - 1);
  assert.equal(game.canSleep, false);
  assert.equal(game.sleep(), null);
  assert.equal(game.clock.timeString(), '19:59');
  game.clock.advance(1);
  const summary = game.sleep();
  assert.deepEqual([game.clock.day, game.clock.timeString(), game.clock.tiredness, game.clock.weekday], [2, '07:00', 0, 'Tuesday']);
  assert.deepEqual(summary, {
    day: 2, dateISO: '2027-06-08', weekday: 'Tuesday', season: 'summer', foodCost: 5, foodPaid: true, money: 95, overnight: [],
  });
  assert.deepEqual(days, [summary]);
}

// Sleeping across the end of a year
{
  const game = fresh({ time: { ...config.time, startDate: '2027-12-31' } });
  assert.equal(game.clock.weekday, 'Friday');
  game.clock.advance(960);
  const { dateISO, weekday, season } = game.sleep();
  assert.deepEqual([dateISO, weekday, season], ['2028-01-01', 'Saturday', 'winter']);
}

// Overnight work finishes in game-time order over all jobs, at its own time; a broken job does not stop the night
{
  const game = fresh(), { clock } = game, seen = [];
  const at = (hours, name) => ({ at: hours * 60, finish: () => { seen.push(`${name} ${clock.day} ${clock.timeString()}`); return name; } });
  clock.registerOvernight(() => [at(29, 'glue'), at(40, 'too late')]);
  clock.registerOvernight(() => [at(23.5, 'soak'), { at: 1500, finish() { throw new Error('test: broken finish'); } }]);
  clock.registerOvernight(() => { throw new Error('test: broken job'); });
  clock.registerOvernight(() => [at(30, 'removed')])();
  clock.advance(960);
  const quiet = console.error;
  let errors = 0;
  console.error = () => { errors++; };
  const { overnight } = game.sleep();
  console.error = quiet;
  assert.deepEqual(overnight, ['soak', 'glue']);
  assert.deepEqual(seen, ['soak 1 23:30', 'glue 2 05:00']);
  assert.equal(errors, 2);
  assert.deepEqual([clock.day, clock.timeString()], [2, '07:00']);
}
console.log('clock: all checks passed');
