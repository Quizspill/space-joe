// Saving: the browser's own storage (IndexedDB), plus export to a file and import from one.
import { checkState, damaged, isObject, NewerSave, SaveProblem } from './state.js';
import { migrate, SAVE_VERSION } from './migrations.js';
import { addDays } from './calendar.js';

export const GAME_VERSION = '0.2.0';
const STORE = 'saves', SLOT = 'slot1'; // FUTURE: more slots are more keys in the same store
const PREVIOUS = `${SLOT}_previous`, UNREADABLE = `${SLOT}_unreadable`;

const asPromise = (request) => new Promise((resolve, reject) => {
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

/** The browser storage. Both calls reject if the browser does not allow storage (some private windows). */
export function browserStorage() {
  let opening;
  async function open() {
    const request = indexedDB.open('space-joe', 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    const db = await asPromise(request);
    db.onclose = () => { opening = null; };
    db.onversionchange = () => { db.close(); opening = null; };
    return db;
  }
  const database = () => (opening ??= open().catch((error) => { opening = null; throw error; }));
  return {
    async read() {
      const store = (await database()).transaction(STORE).objectStore(STORE);
      const [current, previous, unreadable] = await Promise.all([SLOT, PREVIOUS, UNREADABLE].map((key) => asPromise(store.get(key))));
      return { current, previous, unreadable };
    },
    /** One transaction: either everything is written or nothing is. */
    async write({ current, previous, unreadable }) {
      const db = await database();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite', { durability: 'strict' });
        tx.oncomplete = resolve;
        tx.onabort = () => reject(tx.error);
        const store = tx.objectStore(STORE);
        if (previous) store.put(previous, PREVIOUS);
        if (unreadable) store.put(unreadable, UNREADABLE);
        store.put(current, SLOT);
        tx.commit(); // do not wait for this page: it may be closing
      });
    },
  };
}

export function downloadFile(name, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  Object.assign(document.createElement('a'), { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

export const packSave = (state) => ({
  saveVersion: SAVE_VERSION, savedAt: new Date().toISOString(), gameVersion: GAME_VERSION, state: structuredClone(state),
});

/** Trust boundary: checks a whole save object, brings it up to date and returns a clean one, or throws SaveProblem. */
export function unpackSave(raw, config) {
  if (!isObject(raw)) throw new SaveProblem('This is not a save file from this game.');
  const save = migrate(raw);
  if (typeof save.savedAt !== 'string' || Number.isNaN(Date.parse(save.savedAt)) || typeof save.gameVersion !== 'string') {
    throw damaged('it does not say when it was saved');
  }
  return { saveVersion: save.saveVersion, savedAt: save.savedAt, gameVersion: save.gameVersion, state: checkState(save.state, config) };
}

export async function readSaveFile(file, config) {
  if (file.size > config.saving.maxImportBytes) {
    throw new SaveProblem(`This file is too big to be a save file (the limit is ${config.saving.maxImportBytes / 1048576} MB).`);
  }
  let text, raw;
  try { text = await file.text(); } catch { throw new SaveProblem('This file could not be opened.'); }
  try { raw = JSON.parse(text); } catch { throw new SaveProblem('This is not a save file.'); }
  return unpackSave(raw, config);
}

/** What the title screen and the import question show about a save. */
export const describeSave = ({ savedAt, state }) => ({
  day: state.clock.day, dateISO: addDays(state.clock.startDate, state.clock.day - 1), money: state.money, savedAt,
});

const OFF = 'Your browser is not letting the game save here. Use "Export save file" to keep your progress.';
const FOUND = 'Your browser has an older saved game that could not be seen before, so this game is not saved over it. '
  + 'Export this game to keep it, then quit to the title to see the older one.';
const NEWER = 'Your saved game was made by a newer version of the game. Reload the page to get the newest version.';
const BROKEN = 'Something in this game went wrong, so it was not saved. Your last good save is kept. Reload the page to go back to it.';

/** Keeps the one save slot. `last` is the save now in the slot, so the next write can keep it as the previous one. */
export function createSlot({ storage, config, emit }) {
  let last = null, unreadable = null, known = false;
  let refusal = null; // why nothing may be written over what is stored
  const slot = {
    /** null until the storage was first used, then true or false. */
    available: null,
    /** True if the stored game needs a newer version of this page. Nothing is written until the page is reloaded. */
    get isNewer() { return refusal === NEWER; },
    /** The damaged save that was set aside, or undefined. */
    getUnreadable: async () => unreadable ?? (await storage.read()).unreadable,

    /**
     * The newest save that can be read, or null. Falls back to the previous save if the newest is damaged.
     * `seen` means the player gets to see the result. A save the player does not know about is never written over.
     */
    async load(seen = true) {
      let found;
      try { found = await storage.read(); } catch (error) {
        console.warn('Saving is off:', error);
        slot.available = known = false; // look again before the next write
        return null;
      }
      slot.available = known = true;
      last = unreadable = refusal = null;
      let problem = false;
      for (const [raw, usedBackup] of [[found.current, false], [found.previous, true]]) {
        if (raw === undefined) continue;
        try {
          last = unpackSave(raw, config);
          if (!seen) refusal = FOUND;
          return { save: last, usedBackup };
        } catch (error) {
          console.warn('A saved game could not be read:', error, error.cause ?? '');
          if (error instanceof NewerSave) { // not damaged: leave everything as it is
            refusal = NEWER;
            emit('saveerror', { reason: NEWER });
            return null;
          }
          problem = true;
          if (!usedBackup) unreadable = raw;
        }
      }
      if (problem) emit('saveerror', { reason: 'Your saved game is damaged and could not be opened.' });
      return null;
    },

    async write(state, reason) {
      const fail = (why, error) => {
        console.warn('Could not save:', why, error, error?.cause ?? '');
        emit('saveerror', { reason: why });
        return false;
      };
      let current;
      try {
        current = packSave(state); // copied now, so later changes cannot leak in
        unpackSave(current, config); // a save that could not be loaded again must not replace a good one
      } catch (error) { return fail(BROKEN, error); }
      if (!known) await slot.load(false);
      if (refusal) return fail(refusal);
      try {
        if (!known) throw new Error('storage is not available');
        await storage.write({ current, previous: last, unreadable });
      } catch (error) {
        slot.available = false;
        return fail(OFF, error);
      }
      slot.available = true;
      last = current;
      unreadable = null;
      emit('saved', { reason, savedAt: current.savedAt });
      return true;
    },
  };
  return slot;
}
