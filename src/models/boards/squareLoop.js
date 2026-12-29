// MehDay Square Loop (MD-SL1): everything electric inside. buildSquareLoopInsides({ faults: ['swollen_battery'] }) -> { name, parts }
import { build, packPads } from './insides.js';
import { design } from './squareLoop.design.js';
import { layout } from './squareLoop.layout.js';

const L = 30, W = 42, T = 6;
export const spec = {
  id: 'square_loop',
  boards: [{ unit: 'main_board', sheet: 'board', design, layout, at: [0, 33.4, 3], turn: [-90, 0, 0], out: [0, 0, -1], worn: 'SW3', burnt: 'U2', heldBy: 'stands in a slot under the top wall' }],
  // the pack lies on the back plate, wires out of its top edge; the brackets and the foam pad belong to the shell model
  batteries: [{ unit: 'battery', sheet: 'battery', kind: 'pouch', L, W, T, swell: 2, wrap: 'cell_wrap_blue', at: [0, 0, -12.5], turn: [0, 0, 90], out: [0, 0, 1], pads: packPads(L, W, T, 2), padDir: [1, 0, 0.35], heldBy: 'two small brackets and a little glue' }],
  cables: [
    { unit: 'battery_lead', joint: 'battery', sheet: 'battery', colours: ['red', 'black'], r: 0.5, from: { pack: 'battery' }, to: { board: 'main_board', ref: 'CN1' }, nets: ['VBAT', 'GND'], via: [[-3, 21.5, -8], [6, 20.5, -5]], side: [0, 0.7, -0.7], shakes: true },
    { unit: 'driver_lead', joint: 'driver', sheet: 'driver', colours: ['red', 'black'], r: 0.4, from: { board: 'main_board', pads: ['W1', 'W2'], dir: [0, 0.4, 0.9] }, to: { tags: [[2.6, 19.1, 10.7], [-2.6, 19.1, 10.7]], dir: [-0.5, 0.8, -0.3], normal: [0, 1, 0] }, nets: ['SPKP', 'SPKN'], via: [[-3, 25.5, 8]], side: [1, 0.3, 0], tears: 0, cold: true },
  ],
  buttons: { SW1: 'power', SW2: 'volume down', SW3: 'play/pause', SW4: 'volume up' },
};
export const buildSquareLoopInsides = (o) => build(spec, o);
