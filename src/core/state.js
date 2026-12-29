// The whole saveable game state: how a new one looks, and the check every loaded or imported one must pass.
import { isDate } from './calendar.js';
import { checkRepairState } from '../repair/save.js';

/** One named slot for every row in FUTURE_HOOKS.md. Never rename or remove one without telling Nate. */
const newHooks = () => ({
  electronics_skill: { level: 1, points: 0, sub_skills: {}, repair_history: [] }, // FUTURE HOOK: electronics_skill
  printing_skill: { level: 1, points: 0, items_made: [] },  // FUTURE HOOK: printing_skill
  social_audience: { size: 0, history: [] },                // FUTURE HOOK: social_audience
  photo_skill: { level: 1, points: 0, portfolio: [] },      // FUTURE HOOK: photo_skill
  teaching_reputation: { score: 0, history: [] },           // FUTURE HOOK: teaching_reputation
  reputation_by_category: {},                               // FUTURE HOOK: reputation_by_category
  financial_history: [], // FUTURE HOOK: financial_history. { day, date, time, amount, balance, reason }
  market_contacts: [],                                      // FUTURE HOOK: market_contacts
  tools_owned: [],                                          // FUTURE HOOK: tools_owned
  inventory: [],                                            // FUTURE HOOK: inventory
  event_log: [],         // FUTURE HOOK: event_log. { day, date, time, type, text }
  local_contacts: [],                                       // FUTURE HOOK: local_contacts
  land_for_sale: { unlocked: false },                       // FUTURE HOOK: land_for_sale
});

export function newState(config) {
  return {
    clock: { startDate: config.time.startDate, day: 1, minute: config.time.wakeHour * 60 },
    money: 0, // game.newGame() pays the starting money in, so financial_history always adds up to the balance
    owns: { bike: true, house: true }, // the bike is used in the town stage, the house and garage from Stage 3
    world: {},  // where Joe is: { room, x, z, facing, view, doors, lights }. src/world/world.js repairs whatever does not fit the house
    repair: {}, // the speakers, screws, tools and notes. Owned by src/repair/. Empty = an older save: game.js then rolls the first jobs
    hooks: newHooks(),
  };
}

/** Thrown when a save cannot be used. The message is plain words, ready to show to the player; `cause` is the detail for the console. */
export class SaveProblem extends Error {}
export class NewerSave extends SaveProblem {}
export const damaged = (cause) => new SaveProblem('This save file is damaged and cannot be loaded. Try another file.', { cause });

export const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
const cents = (v) => Number.isFinite(v) && Math.abs(v) <= 1e12;
const text = (v) => typeof v === 'string' && v.length <= 500;
const dayNumber = (v) => Number.isInteger(v) && v >= 1 && v <= 36525; // 100 years of play
const stamp = { day: dayNumber, date: isDate, time: (v) => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v) };
/** Plain values a later stage may have added to a record. */
const plain = (v) => v === null || typeof v === 'boolean' || Number.isFinite(v) || text(v);
const RECORDS = {
  financial_history: { ...stamp, amount: cents, balance: (v) => cents(v) && v >= 0, reason: text },
  event_log: { ...stamp, type: text, text },
};

/** Without these a save is damaged. Anything else that is missing is newer than the save and gets its starting value. */
const REQUIRED = /^state\.(clock(\..+)?|money|hooks)$/;
const unknownKeys = (value, model) => Object.keys(value).filter((key) => key !== '__proto__' && !Object.hasOwn(model, key));

/**
 * Copies `value`, checking that every part `model` knows has the same kind of value. Unknown parts are kept, so a save
 * from a newer page loses nothing in an older one.
 */
function copyLike(model, value, path) {
  const bad = () => { throw damaged(`"${path}" is missing or has the wrong kind of value`); };
  if (Array.isArray(model)) {
    // Lists hold records. Lists that no stage fills yet keep their records as they are.
    if (!Array.isArray(value) || !value.every(isObject)) bad();
    const record = RECORDS[path.split('.').pop()];
    if (!record) return structuredClone(value);
    return value.map((entry, i) => {
      for (const [key, ok] of Object.entries(record)) {
        if (!Object.hasOwn(entry, key) || !ok(entry[key])) { path = `${path}[${i}].${key}`; bad(); }
      }
      const extra = unknownKeys(entry, record).filter((key) => text(key) && plain(entry[key]));
      return Object.fromEntries([...Object.keys(record), ...extra].map((key) => [key, entry[key]]));
    });
  }
  if (isObject(model)) {
    if (!isObject(value)) bad();
    const keys = Object.keys(model);
    if (!keys.length) return structuredClone(value); // a free-form map, such as scores per category
    const known = keys.map((key) => {
      const inner = `${path}.${key}`;
      if (Object.hasOwn(value, key)) return [key, copyLike(model[key], value[key], inner)];
      if (REQUIRED.test(inner)) { path = inner; bad(); }
      return [key, model[key]];
    });
    return Object.fromEntries([...known, ...unknownKeys(value, model).map((key) => [key, structuredClone(value[key])])]);
  }
  if (typeof value !== typeof model || (typeof value === 'number' && !(cents(value) && value >= 0))) bad();
  return value;
}

/** Trust boundary: returns a clean copy of a state from a file or the browser's storage, or throws SaveProblem. */
export function checkState(raw, config) {
  const state = copyLike(newState(config), raw, 'state');
  const { clock } = state, { wakeHour, awakeHours } = config.time;
  const saneYear = clock.startDate >= '2000' && clock.startDate < '2101';
  if (!isDate(clock.startDate) || !saneYear || !dayNumber(clock.day) || clock.minute > 1440) {
    throw damaged('its date or time makes no sense');
  }
  // The waking hours are START VALUES: a save from before a change to them is moved into the new day, not refused.
  clock.minute = Math.min(Math.max(clock.minute, wakeHour * 60), (wakeHour + awakeHours) * 60);
  try { state.repair = checkRepairState(state.repair); } catch (error) { throw damaged(error.message); }
  return state;
}
