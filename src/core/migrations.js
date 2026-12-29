// Save versions. Changing the save format is hard to undo: tell Nate first (CLAUDE.md section 4).
// To change it: raise SAVE_VERSION by one and add the step from the old version, for example
//   1: (save) => ({ ...save, state: { ...save.state, garage: { bench: null } } }),
// Never edit or remove an old step: someone may still have a save that needs it.
import { SaveProblem } from './state.js';

export const SAVE_VERSION = 1;
const STEPS = {};

/** Brings an old save up to date, one version at a time. */
export function migrate(save, steps = STEPS, target = SAVE_VERSION) {
  if (!Number.isInteger(save.saveVersion) || save.saveVersion < 1) {
    throw new SaveProblem('This is not a save file from this game: it has no save version.');
  }
  if (save.saveVersion > target) {
    throw new SaveProblem('This save was made by a newer version of the game. Reload the page to get the newest version, then try again.');
  }
  while (save.saveVersion < target) {
    save = { ...steps[save.saveVersion](save), saveVersion: save.saveVersion + 1 };
  }
  return save;
}
