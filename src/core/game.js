// The `game` object that main.js hands to the UI (src/CONTRACT-STAGE2.md). No browser screen code in here, so Node can test it.
import { createClock } from './clock.js';
import { newState, SaveProblem } from './state.js';
import { browserStorage, createSlot, describeSave, downloadFile, packSave, readSaveFile } from './save.js';

const NO_GAME = { ok: false, reason: 'No game is running.' };

export function createGame({ config, names, storage = browserStorage(), download = downloadFile }) {
  const events = new EventTarget();
  const emit = (type, detail) => events.dispatchEvent(new CustomEvent(type, { detail }));
  const reasons = new Set(['title']);
  let state = newState(config), active = false; // on the title screen there is always a harmless blank state

  const clock = createClock({ config, emit, getState: () => state, isPaused: () => reasons.size > 0 });
  const slot = createSlot({ storage, config, emit });
  const stamp = () => ({ day: clock.day, date: clock.dateISO, time: clock.timeString() });
  // FUTURE HOOK: event_log
  const log = (type, text) => state.hooks.event_log.push({ ...stamp(), type, text });
  const saveGame = async (cause) => (active ? slot.write(state, cause) : NO_GAME);
  const pauseChanged = () => emit('pausechange', { paused: clock.isPaused, reasons: [...reasons] });

  function start(next, source) {
    state = next;
    active = true;
    if (source === 'new') {
      log('new_game', `${names.character.full} starts out.`);
      log('day_start', 'Day 1 begins.');
      game.changeMoney(config.money.start, 'Starting money');
    }
    emit('loaded', { source });
    game.resume('title');
  }

  const game = {
    config, names, events, clock,
    get state() { return state; },
    /** false on the title screen. */
    get active() { return active; },

    newGame() { start(newState(config), 'new'); },
    /** Loads the saved game and starts it. */
    continueGame: () => game.save.loadLatest(),
    /** Saves, then goes back to the title. If saving fails the game stays open, unless { force: true }. */
    async quitToTitle({ force = false } = {}) {
      if (!active) return { ok: true };
      const result = await saveGame('quit');
      if (!result.ok && !force) return result;
      active = false;
      state = newState(config);
      // Forget reasons held by screens that are now gone, or the next game would start stuck.
      for (const reason of reasons) if (reason !== 'hidden' && reason !== 'blur') reasons.delete(reason);
      game.pause('title');
      return { ok: true };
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

    get canSleep() { return active && (clock.isExhausted || clock.hour >= config.time.bedFromHour); },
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
      saveGame('newday');
      return summary;
    },

    save: {
      /** true or false once the browser's storage was tried, null before that. */
      get available() { return slot.available; },
      now: (cause = 'manual') => saveGame(cause),
      /** Resolves to { day, dateISO, money, savedAt } of the saved game, or null if there is none. */
      async hasSave() {
        const found = await slot.load();
        return found && describeSave(found.save);
      },
      async loadLatest() {
        const found = await slot.load();
        if (!found) return { ok: false, reason: 'There is no saved game to continue.' };
        start(structuredClone(found.save.state), 'continue');
        return { ok: true, usedBackup: found.usedBackup };
      },
      exportFile() {
        if (!active) return NO_GAME;
        const fileName = `space-joe-save-day-${clock.day}.json`;
        download(fileName, JSON.stringify(packSave(state), null, 2));
        return { ok: true, fileName };
      },
      /**
       * Checks a file and changes nothing yet. Resolves to { ok: false, reason }, or to
       * { ok: true, day, dateISO, money, savedAt, apply }: ask the player, then call apply() to replace the current game.
       */
      async importFile(file) {
        try {
          const save = await readSaveFile(file, config);
          return {
            ok: true, ...describeSave(save),
            async apply() {
              if (active) await saveGame('import'); // the replaced game stays in the "previous" slot
              start(structuredClone(save.state), 'import');
              return saveGame('import');
            },
          };
        } catch (error) {
          if (error instanceof SaveProblem) return { ok: false, reason: error.message };
          console.error(error);
          return { ok: false, reason: 'This file could not be read as a save file.' };
        }
      },
    },
  };

  events.addEventListener('hour', ({ detail }) => {
    if ((detail.hour - config.time.wakeHour) % config.saving.autosaveGameHours === 0) saveGame('auto');
  });
  return game;
}
