// node src/core/save.test.mjs
import assert from 'node:assert/strict';
import { config } from '../config/start-values.js';
import { names } from '../data/names.js';
import { createGame } from './game.js';
import { migrate, SAVE_VERSION } from './migrations.js';

let logged = '';
console.warn = (...parts) => { logged = parts.at(-1); }; // these tests break saves on purpose; the detail goes to the console

/** Stands in for IndexedDB; `slots` is what is stored. */
function fakeStorage(slots = {}) {
  const storage = {
    slots, broken: false,
    async read() { if (storage.broken) throw new Error('off'); return structuredClone(slots); },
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
assert.equal(await first.game.save.peek(), null);
assert.equal(await first.game.save.now(), false, 'nothing to save on the title screen');
assert.equal((await first.game.continueGame()).ok, false);
first.game.newGame();
first.game.clock.advance(100);
assert.equal(await first.game.save.now(), true);
assert.equal(await first.game.save.hasSave(), true);
{
  const { game } = make(first.storage);
  const { savedAt, ...summary } = await game.save.peek();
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
  assert.deepEqual(heard.filter(([type]) => type === 'saved').map(([, d]) => d.reason), ['new'], 'a new game is saved at once');
  game.clock.advance(1);
  await settle();
  game.clock.advance(120);
  await settle();
  game.clock.advance(60 * 9 + 5); // 13:00, 15:00, 17:00 and 19:00 are autosave hours
  await settle();
  assert.equal(heard.filter(([, d]) => d.reason === 'auto').length, 6);
  game.sleep();
  await settle();
  assert.equal(heard.at(-1)[1].reason, 'sleep');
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

// Both damaged: no crash, the player is told, and the damaged save can be exported, before and after a new game
{
  const { game, heard, files } = make(fakeStorage({ current: { saveVersion: 1, state: 'x' }, previous: 7 }));
  assert.equal(await game.save.peek(), null);
  assert.match(heard[0][1].reason, /damaged/);
  assert.equal(await game.save.exportDamaged(), true);
  game.newGame();
  await settle();
  assert.equal(heard.at(-1)[0], 'saved');
  assert.equal(await game.save.exportDamaged(), true);
  for (const { text } of files) assert.deepEqual(JSON.parse(text), { saveVersion: 1, state: 'x' });
  assert.equal(await make().game.save.exportDamaged(), false);
}

// A save from a newer version is not damaged: nothing opens and nothing is ever written, not even the backup
{
  const old = first.storage.slots.current;
  const { game, heard, storage } = make(fakeStorage({ current: { ...old, saveVersion: SAVE_VERSION + 1 }, previous: old }));
  const before = structuredClone(storage.slots);
  assert.equal(await game.save.peek(), null);
  assert.equal(game.save.isNewer, true);
  assert.match(heard[0][1].reason, /Reload the page/);
  assert.equal((await game.continueGame()).ok, false);
  game.newGame();
  assert.equal(await game.save.now(), false);
  assert.deepEqual(storage.slots, before);
  assert.equal(first.game.save.isNewer, false);
}

// No storage (private window): the game runs, says so, and still exports
{
  const storage = fakeStorage(structuredClone(first.storage.slots));
  const before = structuredClone(storage.slots);
  storage.broken = true;
  const { game, files, heard } = make(storage);
  assert.equal(await game.save.peek(), null);
  assert.equal(game.save.available, false);
  game.newGame();
  assert.equal(await game.save.now(), false);
  assert.match(heard.at(-1)[1].reason, /Export/);
  assert.equal(await game.quitToTitle(), false);
  assert.ok(game.isPlaying, 'a failed save does not throw the game away');
  assert.equal(game.save.exportFile() && files.length, 1);

  // Storage works again: the save nobody could see is not written over, however often the game tries
  storage.broken = false;
  for (let i = 0; i < 3; i++) assert.equal(await game.save.now('auto'), false);
  assert.match(heard.at(-1)[1].reason, /older saved game/);
  assert.deepEqual(storage.slots, before);
  assert.equal(await game.quitToTitle({ force: true }), true);
  // Now the title sees it. Once the player was asked, a new game may replace it.
  assert.equal((await game.save.peek()).day, 1);
  game.newGame();
  await settle();
  assert.deepEqual(storage.slots.previous, before.current);
}

// The same if storage worked at start-up but failed on the title's own look
{
  const storage = fakeStorage(structuredClone(first.storage.slots)), { game } = make(storage);
  const before = structuredClone(storage.slots);
  await game.save.peek();
  storage.broken = true;
  await game.save.peek();
  storage.broken = false;
  game.newGame();
  await settle();
  assert.deepEqual(storage.slots, before);
}

// A game with a value that could not be loaded again never replaces a good save
{
  const { game, heard, storage } = make();
  game.newGame();
  await game.save.now();
  const before = structuredClone(storage.slots);
  for (const spoil of [(s) => s.hooks.inventory.push('screw'), (s) => { s.money = NaN; }, (s) => { s.hooks.event_log[0].text = 'x'.repeat(501); },
    (s) => { s.hooks.inventory.push({ use() {} }); }]) {
    const good = structuredClone(game.state);
    spoil(game.state);
    assert.equal(await game.save.now(), false);
    assert.match(heard.at(-1)[1].reason, /last good save is kept/);
    assert.deepEqual(storage.slots, before);
    Object.assign(game.state, good);
  }
  assert.equal(await game.save.now(), true, 'saving goes on once the value is right again');
}

// Export and import round trip; importing asks nothing: readFile() is the look before it
const { game, files, storage } = make();
assert.equal(game.save.exportFile(), false);
game.newGame();
game.clock.advance(960);
game.sleep();
game.changeMoney(-12.34, 'Test');
game.clock.advance(33.3);
assert.equal(game.save.exportFile(), true);
assert.equal(game.save.canExport, true);
game.state.money = NaN; // a broken game: its file would be refused on import
assert.equal(game.save.canExport || game.save.exportFile(), false);
game.state.money = 82.66;
assert.equal(files[0].name, 'space-joe-save-day-2.json');
assert.ok(files[0].text.includes('\n  "saveVersion": 1'), 'readable JSON');
const good = JSON.parse(files[0].text);
assert.deepEqual(Object.keys(good), ['saveVersion', 'savedAt', 'gameVersion', 'state']);
{
  const other = make();
  other.game.newGame();
  const { ok, summary } = await other.game.save.readFile(file(files[0].text));
  assert.deepEqual([ok, summary.day, summary.dateISO, summary.money], [true, 2, '2027-06-08', 82.66]);
  assert.equal(other.game.clock.day, 1);
  assert.equal((await other.game.save.importFile(file(files[0].text))).ok, true);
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
  ['year 20000', change((s, state) => { state.clock.startDate = '9999-12-31'; }), /date or time/],
  ['day 40000', change((s, state) => { state.clock.day = 40000; }), /date or time/],
  ['no such date', change((s, state) => { state.clock.startDate = '2027-02-31'; }), /date or time/],
  ['bike as text', change((s, state) => { state.owns.bike = 'yes'; }), /"state.owns.bike"/],
  ['no money', change((s, state) => { delete state.money; }), /"state.money"/],
  ['no day', change((s, state) => { delete state.clock.day; }), /"state.clock.day"/],
  ['no hooks at all', change((s, state) => { delete state.hooks; }), /"state.hooks"/],
  ['hook not a list', change((s, state) => { state.hooks.event_log = {}; }), /event_log/],
  ['bad list entry', change((s, state) => { state.hooks.tools_owned = [7]; }), /tools_owned/],
  ['bad history', change((s, state) => { state.hooks.financial_history[1].amount = 'x'; }), /financial_history\[1\].amount/],
  ['bad log text', change((s, state) => { state.hooks.event_log[0].text = {}; }), /event_log\[0\].text/],
]) {
  for (const look of [game.save.readFile, game.save.importFile]) {
    const result = await look(bad);
    assert.equal(result.ok, false, what);
    assert.match(`${result.reason} ${logged}`, reason, what);
    assert.doesNotMatch(result.reason, /state|version 1|\[/, 'plain words only');
  }
}
assert.deepEqual(game.state, before);

// "__proto__" in a file is harmless
{
  const bad = '"__proto__": { "hacked": true }, ';
  const result = await game.save.importFile(file(files[0].text.replace('"money":', `${bad}"money":`).replace('"reason":', `${bad}"reason":`)));
  assert.equal(result.ok, true);
  assert.deepEqual(game.state, before);
  assert.equal(game.state.hacked, undefined);
  assert.equal({}.hacked, undefined);
}

// An old save without a newer slot or field loads, with the starting value filled in
{
  const old = structuredClone(good);
  delete old.state.hooks.inventory;
  delete old.state.hooks.land_for_sale;
  delete old.state.hooks.electronics_skill.sub_skills;
  delete old.state.owns.house;
  const page = make(fakeStorage({ current: old }));
  assert.deepEqual(await page.game.continueGame(), { ok: true, usedBackup: false });
  assert.deepEqual(page.game.state, before);
  page.game.state.hooks.inventory.push({ name: 'screw' });
  page.game.newGame();
  assert.deepEqual(page.game.state.hooks.inventory, [], 'the filled-in value is not shared');
}

// What a later stage adds survives save, load, export and import in this version
{
  const newer = structuredClone(good), { hooks } = newer.state;
  Object.assign(hooks.financial_history[0], { loan: 'bank-1', rate: 0.05, late: false, paid: null });
  hooks.event_log[0].job = 'phones';
  hooks.new_slot = [{ a: 1 }];
  newer.state.garage = { bench: null };
  const page = make(fakeStorage({ current: newer }));
  await page.game.continueGame();
  assert.deepEqual(page.game.state, newer.state);
  await page.game.save.now();
  page.game.save.exportFile();
  const other = make();
  assert.deepEqual(await other.game.save.importFile(file(page.files[0].text)), { ok: true });
  assert.deepEqual(other.game.state, newer.state);
  assert.deepEqual(other.storage.slots.current.state, newer.state);

  // but in a record only plain values of a sensible length
  Object.assign(hooks.event_log[0], { list: [1], thing: {}, long: 'x'.repeat(501) });
  assert.equal((await other.game.save.importFile(file(newer))).ok, true);
  assert.deepEqual(Object.keys(other.game.state.hooks.event_log[0]), ['day', 'date', 'time', 'type', 'text', 'job']);
}

// Migrations: nothing to do for today's version; steps run in order for older ones
assert.equal(migrate(good), good);
assert.deepEqual(
  migrate({ saveVersion: 1, state: 'a' }, { 1: (s) => ({ ...s, state: s.state + 'b' }), 2: (s) => ({ ...s, state: s.state + 'c' }) }, 3),
  { saveVersion: 3, state: 'abc' },
);
assert.throws(() => migrate({ saveVersion: 4 }, {}, 3), /newer version/);
// The table: a new game starts empty, what happens to devices on it is saved at once, and a broken table is refused
{
  const page = make(), { game } = page;
  game.newGame();
  assert.deepEqual(game.state.repair.devices, {}, 'nothing to start with');
  game.repair.newGame(1);
  assert.deepEqual(Object.values(game.state.repair.devices).map((d) => d.role).sort(), ['customer', 'donor', 'own']);
  await game.save.now();
  const settle = () => new Promise((resolve) => setTimeout(resolve, 5));
  game.state.repair.tools.bit = 'PH0';
  game.events.dispatchEvent(new CustomEvent('repair', { detail: { type: 'screw_moves' } }));
  await settle();
  assert.equal(page.storage.slots.current.state.repair.tools.bit, null, 'small things wait for the next save');
  game.events.dispatchEvent(new CustomEvent('repair', { detail: { type: 'part_removed' } }));
  await settle();
  assert.equal(page.storage.slots.current.state.repair.tools.bit, 'PH0');

  const saved = structuredClone(page.storage.slots.current), other = make();
  assert.deepEqual(await other.game.save.importFile(file(saved)), { ok: true });
  assert.deepEqual(other.game.state.repair, saved.state.repair, 'the same speakers with the same hidden faults');
  Object.values(saved.state.repair.units)[0].health = 7;
  assert.equal((await make().game.save.importFile(file(saved))).ok, false);
  delete saved.state.repair; // a save from Stage 2
  assert.deepEqual(await other.game.save.importFile(file(saved)), { ok: true });
  assert.equal(Object.keys(other.game.state.repair.devices).length, 3);
}
console.log('save: all checks passed');
