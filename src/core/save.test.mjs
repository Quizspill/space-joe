// node src/core/save.test.mjs
import assert from 'node:assert/strict';
import { config } from '../config/start-values.js';
import { names } from '../data/names.js';
import { createGame } from './game.js';
import { migrate, SAVE_VERSION } from './migrations.js';

console.warn = () => {}; // these tests break saves on purpose

/** Stands in for IndexedDB; `slots` is what is stored. */
function fakeStorage(slots = {}) {
  const storage = {
    slots, broken: false,
    async read() { if (storage.broken) throw new Error('off'); return structuredClone({ current: slots.current, previous: slots.previous }); },
    async write(records) {
      if (storage.broken) throw new Error('off');
      for (const [key, value] of Object.entries(records)) if (value) slots[key] = structuredClone(value);
    },
  };
  return storage;
}
function make(storage = fakeStorage()) {
  const files = [], heard = [];
  const game = createGame({ config, names, storage, download: (name, text) => files.push({ name, text }) });
  for (const type of ['saved', 'saveerror', 'loaded']) game.events.addEventListener(type, (e) => heard.push([type, e.detail]));
  return { game, files, heard, storage };
}
const settle = () => new Promise((resolve) => setTimeout(resolve));
const file = (content) => new File([typeof content === 'string' ? content : JSON.stringify(content)], 'save.json');

// Save, then continue in a new page
const first = make();
assert.equal(await first.game.save.hasSave(), null);
assert.equal((await first.game.save.now()).ok, false, 'nothing to save on the title screen');
assert.equal((await first.game.continueGame()).ok, false);
first.game.newGame();
first.game.clock.advance(100);
assert.deepEqual(await first.game.save.now(), { ok: true });
{
  const { game } = make(first.storage);
  const { savedAt, ...summary } = await game.save.hasSave();
  assert.deepEqual(summary, { day: 1, dateISO: '2027-06-07', money: 100 });
  assert.ok(Date.parse(savedAt));
  assert.deepEqual(await game.continueGame(), { ok: true, usedBackup: false });
  assert.deepEqual(game.state, first.game.state);
  assert.equal(game.clock.timeString(), '08:40');
  game.clock.advance(1);
  assert.equal(first.storage.slots.current.state.clock.minute, 520, 'playing on does not change the stored save');
}

// Autosave: every 2 game hours and on a new day
{
  const { game, heard } = make();
  game.newGame();
  game.clock.advance(119);
  await settle();
  assert.equal(heard.filter(([type]) => type === 'saved').length, 0);
  game.clock.advance(1);
  await settle();
  game.clock.advance(120);
  await settle();
  game.clock.advance(60 * 9 + 5); // 13:00, 15:00, 17:00 and 19:00 are autosave hours
  await settle();
  assert.equal(heard.filter(([type]) => type === 'saved').length, 6);
  game.sleep();
  await settle();
  assert.equal(heard.at(-1)[1].cause, 'newday');
}

// The save that is replaced is kept as the previous one, and used when the newest is damaged
{
  const { game, storage } = make();
  game.newGame();
  await game.save.now();
  game.clock.advance(60);
  await game.save.now();
  assert.equal(storage.slots.previous.state.clock.minute, 420);
  assert.equal(storage.slots.current.state.clock.minute, 480);
  storage.slots.current.state.money = 'lots';
  const next = make(storage);
  assert.deepEqual(await next.game.continueGame(), { ok: true, usedBackup: true });
  assert.equal(next.game.state.clock.minute, 420);
  await next.game.save.now();
  assert.equal(storage.slots.unreadable.state.money, 'lots', 'the damaged save is kept aside');
  assert.equal(storage.slots.previous.state.clock.minute, 420);
}

// Both damaged: no crash, the player is told, and a new game does not destroy the damaged save
{
  const { game, heard, storage } = make(fakeStorage({ current: { saveVersion: 99 } }));
  assert.equal(await game.save.hasSave(), null);
  assert.match(heard[0][1].reason, /newer version/);
  game.newGame();
  await game.save.now();
  assert.deepEqual(storage.slots.unreadable, { saveVersion: 99 });
}

// No storage (private window): the game runs, says so, and still exports; nothing is overwritten when storage returns
{
  const storage = fakeStorage(structuredClone(first.storage.slots));
  storage.broken = true;
  const { game, files, heard } = make(storage);
  assert.equal(await game.save.hasSave(), null);
  assert.equal(game.save.available, false);
  game.newGame();
  assert.equal((await game.save.now()).ok, false);
  assert.match(heard.at(-1)[1].reason, /Export/);
  assert.equal((await game.quitToTitle()).ok, false);
  assert.ok(game.active, 'a failed save does not throw the game away');
  assert.equal(game.save.exportFile().ok && files.length, 1);
  storage.broken = false;
  assert.equal((await game.save.now()).ok, true);
  assert.equal(storage.slots.previous.state.clock.minute, 520);
  storage.broken = true;
  assert.equal((await game.quitToTitle({ force: true })).ok, true);
  assert.equal(game.active, false);
}

// Export and import round trip; importing changes nothing until apply()
const { game, files, storage } = make();
assert.equal(game.save.exportFile().ok, false);
game.newGame();
game.clock.advance(960);
game.sleep();
game.changeMoney(-12.34, 'Test');
game.clock.advance(33.3);
assert.deepEqual(game.save.exportFile(), { ok: true, fileName: 'space-joe-save-day-2.json' });
assert.equal(files[0].name, 'space-joe-save-day-2.json');
assert.ok(files[0].text.includes('\n  "saveVersion": 1'), 'readable JSON');
const good = JSON.parse(files[0].text);
assert.deepEqual(Object.keys(good), ['saveVersion', 'savedAt', 'gameVersion', 'state']);
{
  const other = make();
  other.game.newGame();
  const result = await other.game.save.importFile(file(files[0].text));
  assert.deepEqual([result.ok, result.day, result.dateISO, result.money], [true, 2, '2027-06-08', 82.66]);
  assert.equal(other.game.clock.day, 1);
  assert.equal((await result.apply()).ok, true);
  assert.deepEqual(other.game.state, game.state);
  assert.equal(other.storage.slots.current.state.clock.day, 2);
  assert.equal(other.storage.slots.previous.state.clock.day, 1, 'the replaced game is the previous save');
}

// Files that must be refused, each with a reason, leaving the game alone
const before = structuredClone(game.state);
const change = (edit) => { const copy = structuredClone(good); edit(copy, copy.state); return file(copy); };
for (const [what, bad, reason] of [
  ['too big', { size: config.saving.maxImportBytes + 1, text: () => assert.fail('must not be read') }, /too big/],
  ['unreadable', { size: 1, text: () => Promise.reject(new Error('gone')) }, /could not be opened/],
  ['not JSON', file('hello'), /not a save file/],
  ['empty', file(''), /not a save file/],
  ['null', file('null'), /not a save file/],
  ['a list', file([]), /not a save file/],
  ['other JSON', file({ hello: 1 }), /no save version/],
  ['version 0', change((s) => { s.saveVersion = 0; }), /no save version/],
  ['version as text', change((s) => { s.saveVersion = '1'; }), /no save version/],
  ['future version', change((s) => { s.saveVersion = SAVE_VERSION + 1; }), /newer version/],
  ['no state', change((s) => { delete s.state; }), /"state"/],
  ['bad savedAt', change((s) => { s.savedAt = 'soon'; }), /when it was saved/],
  ['money as text', change((s, state) => { state.money = '100'; }), /"state.money"/],
  ['money null (NaN in JSON)', change((s, state) => { state.money = null; }), /"state.money"/],
  ['negative money', change((s, state) => { state.money = -1; }), /"state.money"/],
  ['absurd money', file(files[0].text.replace('"money": 82.66', '"money": 1e999')), /"state.money"/],
  ['no clock', change((s, state) => { delete state.clock; }), /"state.clock"/],
  ['half a day', change((s, state) => { state.clock.day = 1.5; }), /date or time/],
  ['day 0', change((s, state) => { state.clock.day = 0; }), /date or time/],
  ['minute 9999', change((s, state) => { state.clock.minute = 9999; }), /date or time/],
  ['no such date', change((s, state) => { state.clock.startDate = '2027-02-31'; }), /date or time/],
  ['bike as text', change((s, state) => { state.owns.bike = 'yes'; }), /"state.owns.bike"/],
  ['missing hook', change((s, state) => { delete state.hooks.inventory; }), /"state.hooks.inventory"/],
  ['hook not a list', change((s, state) => { state.hooks.event_log = {}; }), /event_log/],
  ['bad list entry', change((s, state) => { state.hooks.tools_owned = [7]; }), /tools_owned/],
  ['bad history', change((s, state) => { state.hooks.financial_history[1].amount = 'x'; }), /financial_history\[1\].amount/],
  ['bad log text', change((s, state) => { state.hooks.event_log[0].text = {}; }), /event_log\[0\].text/],
]) {
  const result = await game.save.importFile(bad);
  assert.equal(result.ok, false, what);
  assert.match(result.reason, reason, what);
}
assert.deepEqual(game.state, before);

// Unknown extras are left out, and "__proto__" in a file is harmless
{
  const result = await game.save.importFile(file(files[0].text.replace('"money":', '"__proto__": { "hacked": true }, "extra": 1, "money":')));
  await result.apply();
  assert.equal(result.ok, true);
  assert.deepEqual(game.state, before);
  assert.equal({}.hacked, undefined);
}

// Migrations: nothing to do for today's version; steps run in order for older ones
assert.equal(migrate(good), good);
assert.deepEqual(
  migrate({ saveVersion: 1, state: 'a' }, { 1: (s) => ({ ...s, state: s.state + 'b' }), 2: (s) => ({ ...s, state: s.state + 'c' }) }, 3),
  { saveVersion: 3, state: 'abc' },
);
assert.throws(() => migrate({ saveVersion: 4 }, {}, 3), /newer version/);
console.log('save: all checks passed');
