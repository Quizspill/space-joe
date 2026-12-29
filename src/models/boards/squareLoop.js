// MehDay Square Loop (MD-SL1): everything electric inside. buildSquareLoopInsides({ faults: ['swollen_battery'] }) -> { name, parts }
import { build, packPads } from './insides.js';
import { design } from './squareLoop.design.js';
import { layout } from './squareLoop.layout.js';

const L = 50, W = 34, T = 5;
export const spec = {
  id: 'square_loop',
  boards: [{ unit: 'main_board', sheet: 'board', design, layout, at: [0, 31.9, -3.4], turn: [90, 0, 0], out: [0, 0, -1], worn: 'SW3', burnt: 'U2', heldBy: 'stands in a slot under the top wall' }],
  // the pack lies on the back plate, wires out of its right end
  batteries: [{ unit: 'battery', sheet: 'battery', kind: 'pouch', L, W, T, wrap: 'cell_wrap_blue', at: [0, -4, -14.7], turn: [0, 0, 0], out: [0, 0, 1], pads: packPads(L, W, T, 2), padDir: [0.55, 0.6, 0.55], heldBy: 'two small brackets and a little glue',
    foam: { unit: 'battery_foam', sheet: 'battery_foam', w: 34, h: 26, t: 4, x: -3 } }],
  cables: [
    { unit: 'battery_lead', joint: 'battery', sheet: 'battery', colours: ['red', 'black'], r: 0.5, from: { pack: 'battery' }, to: { board: 'main_board', ref: 'CN1' }, nets: ['VBAT', 'GND'], via: [[29, 12, -6.5], [28, 19, -4.5]], side: [0.3, 0, 1], shakes: true },
    { unit: 'driver_lead', joint: 'driver', sheet: 'driver', colours: ['red', 'black'], r: 0.5, from: { board: 'main_board', pads: ['W1', 'W2'], dir: [0, 0.8, 0.6] }, to: { tags: [[4, 15.5, 1.2], [-4, 15.5, 1.2]], dir: [0.2, 0.35, -1], normal: [0, 0, -1] }, nets: ['SPKP', 'SPKN'], via: [[25, 25.5, -3], [15, 22, -4]], side: [0, 0.5, 1], tears: 0, cold: true },
  ],
  buttons: { SW1: 'power', SW2: 'volume down', SW3: 'play/pause', SW4: 'volume up' },
};
export const buildSquareLoopInsides = (o) => build(spec, o);
