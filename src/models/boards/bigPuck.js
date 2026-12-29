// MehDay Big Puck (MD-BP1): everything electric inside. buildBigPuckInsides({ faults: ['loose_plug'] }) -> { name, parts }
import { build, packPads } from './insides.js';
import { micCapsule } from '../components/connectors.js';
import { design } from './bigPuck.design.js';
import { layout } from './bigPuck.layout.js';

const L = 56, W = 38, T = 8.5, MIC = 210 * Math.PI / 180, mic = (r, side) => [r * Math.cos(MIC) + side * Math.sin(MIC), -11, -r * Math.sin(MIC) + side * Math.cos(MIC)];
export const spec = {
  id: 'big_puck',
  boards: [{ unit: 'main_board', sheet: 'board', design, layout, at: [0, 2, 0], turn: [-90, 0, 0], out: [0, 1, 0], worn: 'SW4', burnt: 'U2', heldBy: '4 screws' }],
  // flat on the case floor, wires towards the left; the cross bracket of the shell presses on the foam
  batteries: [{ unit: 'battery', sheet: 'battery', kind: 'pouch', L, W, T, swell: 1.6, wrap: 'pouch_foil', at: [0, -21.8, 0], turn: [-90, 180, 0], out: [0, 1, 0], pads: packPads(L, W, T, 2), padDir: [1, 0, 0.6], heldBy: 'the cross bracket, foam pad between',
    foam: { unit: 'battery_foam', sheet: 'battery', w: 30, h: 24, t: 2.5, x: 2 } }],
  cables: [
    { unit: 'battery_lead', joint: 'battery', sheet: 'battery', colours: ['red', 'black'], r: 0.55, from: { pack: 'battery' }, to: { board: 'main_board', ref: 'CN1' }, nets: ['VBAT', 'GND'], via: [[-30, -13, -11.5]], side: [0, 0, 1], shakes: true },
    { unit: 'driver_lead', joint: 'driver', sheet: 'driver', colours: ['red', 'black'], r: 0.55, from: { tags: [[3.4, 13.7, 23.3], [-3.4, 13.7, 23.3]], dir: [0.4, 0.3, 1], normal: [0, 0, 1] }, to: { board: 'main_board', ref: 'CN2' }, nets: ['SPKP', 'SPKN'], via: [[10, 14.5, 26.5]], side: [1, 0, 0], tears: 0, cold: true },
    { unit: 'mic_lead', joint: 'mic', sheet: 'mic', colours: ['red', 'black'], r: 0.42, from: { tags: [mic(36.1, 1.1), mic(36.1, -1.1)], dir: [0.8, -0.3, -0.5], normal: [-Math.cos(MIC), 0, Math.sin(MIC)] }, to: { board: 'main_board', ref: 'CN3' }, nets: ['MICP', 'GND'], via: [[-25.5, -11.5, 14]], side: [1, 0, 0] },
  ],
  extras: [{ unit: 'mic', sheet: 'mic', at: mic(36.5, 0), turn: [0, -60, 0], out: [0, 1, 0], draw: (k) => k.as('body', () => micCapsule(k)) }],
  buttons: { SW1: 'power', SW2: 'Bluetooth', SW3: 'volume down', SW4: 'play/pause', SW5: 'volume up' },
};
export const buildBigPuckInsides = (o) => build(spec, o);
