// Every tool model that gets a lighter version.
import { BITS, WEAR_STATES } from './screwdriver.parts.js';
import { SPUDGER } from './spudger.parts.js';
import { buildDriver, buildBit, buildCase } from './screwdriver.js';
import { buildSpudger } from './spudger.js';
import { buildMultimeter, buildProbe, buildPlug } from './multimeter.js';
import { buildLamp, buildAdapter } from './desk-lamp.js';
import { buildTray, buildToothpick, buildSwab, buildAlcohol, buildGlue, buildPartsTray, buildTowel } from './household.js';
import { TOOTHPICK, SWAB, GLUE } from './household.parts.js';
import { buildCharger, buildUsbPlug } from './charger.js';
import { USB } from './charger.parts.js';

export const all = () => [buildDriver(), buildCase(), ...BITS.flatMap((b) => WEAR_STATES.map((w) => buildBit(b.id, w))), ...SPUDGER.wearStates.map((w) => buildSpudger(w)),
  buildMultimeter(), ...['red', 'black'].flatMap((c) => [buildProbe(c), buildPlug(c)]), buildLamp(), buildAdapter(),
  buildTray(), ...TOOTHPICK.states.map((s) => buildToothpick(s)), ...SWAB.states.flatMap((a) => SWAB.states.map((b) => buildSwab(a, b))), buildAlcohol(), ...Object.keys(GLUE.states).map((s) => buildGlue(s)),
  buildPartsTray(), buildTowel(), buildCharger(), ...Object.keys(USB).map((k) => buildUsbPlug(k))];
