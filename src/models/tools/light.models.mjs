// Every tool model that gets a lighter version.
import { BITS, WEAR_STATES } from './screwdriver.parts.js';
import { SPUDGER } from './spudger.parts.js';
import { buildDriver, buildBit, buildCase } from './screwdriver.js';
import { buildSpudger } from './spudger.js';
import { buildMultimeter, buildProbe, buildPlug } from './multimeter.js';
import { buildLamp, buildAdapter } from './desk-lamp.js';

export const all = () => [buildDriver(), buildCase(), ...BITS.flatMap((b) => WEAR_STATES.map((w) => buildBit(b.id, w))), ...SPUDGER.wearStates.map((w) => buildSpudger(w)),
  buildMultimeter(), ...['red', 'black'].flatMap((c) => [buildProbe(c), buildPlug(c)]), buildLamp(), buildAdapter()];
