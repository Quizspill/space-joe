// The `game` object that main.js hands to the UI (src/CONTRACT-STAGE2.md). No browser screen code in here, so Node can test it.
import { createClock } from './clock.js';
import { newState, SaveProblem } from './state.js';
import { browserStorage, createSlot, describeSave, downloadFile, packSave, readSaveFile, unpackSave } from './save.js';
import { createSettings } from './settings.js';
import { createRepair } from '../repair/repair.js';
import { readySpeakers } from '../world/speaker-models.js';

const LASTING = new Set(['screw_out', 'screw_tight', 'screw_lost', 'part_removed', 'part_placed', 'unplugged', 'plugged', 'point_held', 'glue_dry', 'cleaned', 'finished', 'job_taken',
  'head_stripped', 'screw_snapped', 'overtightened', 'long_screw_damage', 'part_cracked', 'wire_torn', 'pins_bent', 'port_bent', 'battery_short', 'battery_punctured',
  'static_zap', 'cone_torn', 'wet_short']);

export function createGame({ config, names, storage = browserStorage(), download = downloadFile }) {
  const events = new EventTarget();
  const emit = (type, detail) => events.dispatchEvent(new CustomEvent(type, { detail }));
  const reasons = new Set(['title']);
  let state = newState(config), playing = false; // on the title screen there is always a harmless blank state

  const clock = createClock({ config, emit, getState: () => state, isPaused: () => reasons.size > 0 });
  const slot = createSlot({ storage, config, emit });
  const stamp = () => ({ day: clock.day, date: clock.dateISO, time: clock.timeString() });
  // FUTURE HOOK: event_log
  const log = (type, text) => state.hooks.event_log.push({ ...stamp(), type, text });
  const saveGame = async (reason) => playing && slot.write(state, reason);
  const pauseChanged = () => emit('pausechange', { paused: clock.isPaused, reasons: [...reasons] });

  function start(next, source) {
    state = next;
    playing = true;
    if (!Object.keys(state.repair).length) game.repair.newGame(Math.floor(Math.random() * 2 ** 32), { sheets: readySpeakers, empty: source === 'new' }); // also for a save from before Stage 3
    if (source === 'new') {
      log('new_game', `${names.character.full} starts out.`);
      log('day_start', 'Day 1 begins.');
      game.changeMoney(config.money.start, 'Starting money');
    }
    emit('loaded', { source });
    game.resume('title');
  }

  async function withFile(file, use) {
    let save;
    try { save = await readSaveFile(file, config); } catch (error) {
      console.warn('File refused:', error, error.cause ?? '');
      if (error instanceof SaveProblem) return { ok: false, reason: error.message };
      return { ok: false, reason: 'This file could not be read as a save file.' };
    }
    return use(save);
  }

  const game = {
    config, names, events, clock,
    get state() { return state; },
    /** false on the title screen. */
    get isPlaying() { return playing; },
    /** The current frame rate, kept up to date by the game loop. */
    fps: 0,
    ...createSettings(emit),

    /** Starts and saves at once. Call save.peek() right before it and ask first if there is a save. */
    newGame() { start(newState(config), 'new'); saveGame('new'); },
    /** Loads the saved game and starts it. */
    continueGame: () => game.save.loadLatest(),
    /** Saves, then goes back to the title: true. If saving fails the game stays open: false, unless { force: true }. */
    async quitToTitle({ force = false } = {}) {
      if (!playing) return true;
      if (!await saveGame('quit') && !force) return false;
      playing = false;
      state = newState(config);
      // Forget reasons held by screens that are now gone, or the next game would start stuck.
      for (const reason of reasons) if (reason !== 'hidden' && reason !== 'blur') reasons.delete(reason);
      game.pause('title');
      return true;
    },

    /** The clock runs only while no reason is held. Holding the same reason twice counts once. */
    pause(reason) {
      if (!reason) throw new TypeError('pause() needs a reason');
      if (reasons.has(reason)) return;
      reasons.add(reason);
      pauseChanged();
    },
    resume(reason) { if (reasons.delete(reason)) pauseChanged(); },

    /** Called by the game loop once per frame with the real seconds since the last one. */
    step(realSeconds) {
      if (clock.isPaused) return;
      clock.advance(Math.min(realSeconds, config.time.maxStepSeconds) * config.time.gameMinutesPerRealSecond);
    },

    /** The one way money changes. Returns false, changing nothing, if there is not enough. */
    changeMoney(amount, reason) {
      if (!Number.isFinite(amount) || !reason) throw new TypeError('changeMoney() needs a number and a reason');
      const balance = Math.round((state.money + amount) * 100) / 100;
      if (balance < 0) return false;
      amount = Math.round((balance - state.money) * 100) / 100;
      state.money = balance;
      // FUTURE HOOK: financial_history
      state.hooks.financial_history.push({ ...stamp(), amount, balance, reason });
      emit('moneychange', { amount, balance, reason });
      return true;
    },

    get canSleep() { return playing && (clock.isExhausted || clock.hour >= config.time.bedFromHour); },
    /** Passes the night. Returns the new-day summary, or null if it is too early for bed. */
    sleep() {
      if (!game.canSleep) return null;
      log('sleep', 'Went to bed.');
      const overnight = clock.passNight();
      const foodCost = config.money.foodPerDay;
      const foodPaid = game.changeMoney(-foodCost, 'Food');
      log('day_start', `Day ${clock.day} begins.${foodPaid ? '' : ' Not enough money for food.'}`);
      const summary = {
        day: clock.day, dateISO: clock.dateISO, weekday: clock.weekday, season: clock.season,
        foodCost, foodPaid, money: state.money, overnight,
      };
      emit('newday', summary);
      saveGame('sleep');
      return summary;
    },

    save: {
      /** true or false once the browser's storage was tried, null before that. */
      get available() { return slot.available; },
      /** Resolves to true if the game was stored. If not, a 'saveerror' event says why in plain words. */
      now: (reason = 'manual') => saveGame(reason),
      /** Resolves to { day, dateISO, money, savedAt } of the saved game, or null if there is none. */
      async peek() {
        const found = await slot.load();
        return found && describeSave(found.save);
      },
      /** True if the stored game needs a newer version of this page (known after peek()). main.js then stops the game. */
      get isNewer() { return slot.isNewer; },
      /** Downloads the damaged save that was set aside. Resolves to false if there is none. */
      async exportDamaged() {
        const raw = await slot.getUnreadable();
        if (raw === undefined) return false;
        download('space-joe-damaged-save.json', JSON.stringify(raw, null, 2));
        return true;
      },
      hasSave: async () => await game.save.peek() !== null,
      /** Loads and starts the saved game. usedBackup is true if the newest save was damaged and the one before it was used. */
      async loadLatest() {
        const found = await slot.load();
        if (!found) return { ok: false, reason: 'There is no saved game to continue.' };
        start(structuredClone(found.save.state), 'continue');
        return { ok: true, usedBackup: found.usedBackup };
      },
      /** False if no game is running, or if something in it broke so that its file could not be loaded again. */
      get canExport() {
        if (!playing) return false;
        try { unpackSave(packSave(state), config); return true; } catch { return false; }
      },
      /** Downloads the running game as a file. False if canExport is false. */
      exportFile() {
        if (!game.save.canExport) return false;
        download(`space-joe-save-day-${clock.day}.json`, JSON.stringify(packSave(state), null, 2));
        return true;
      },
      /** Checks a file and changes nothing: { ok: true, summary: { day, dateISO, money, savedAt } } or { ok: false, reason }. */
      readFile: (file) => withFile(file, (save) => ({ ok: true, summary: describeSave(save) })),
      /** Checks a file again and replaces the current game with it. Ask the player first. { ok: true } or { ok: false, reason }. */
      importFile: (file) => withFile(file, async (save) => {
        if (playing) await saveGame('import'); // the replaced game stays in the "previous" slot
        start(save.state, 'import');
        await saveGame('import');
        return { ok: true };
      }),
    },
  };

  game.repair = createRepair({ game, tuning: config.repair });
  // A page that closes suddenly must not undo what happened at the table. Screws half out and the like wait for the next save.
  events.addEventListener('repair', ({ detail }) => { if (LASTING.has(detail.type)) saveSoon(); });
  let waiting = false;
  function saveSoon() { // several things can break at once: one save, after the simulation has finished the frame
    if (waiting) return;
    waiting = true;
    queueMicrotask(() => { waiting = false; saveGame('repair'); });
  }

  events.addEventListener('tick', () => playing && game.repair.checkTexts());
  events.addEventListener('hour', ({ detail }) => {
    if ((detail.hour - config.time.wakeHour) % config.saving.autosaveGameHours === 0) saveGame('auto');
  });
  return game;
}
