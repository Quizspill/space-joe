// Jabble Nibble 2 (JB-N2): everything electric inside. variant 'board_b' = the later main board, whose plugs do not fit the first one.
import { build, packPads } from './insides.js';
import { foamPad } from '../components/battery.js';
import { design } from './nibble2.design.js';
import { layout as layoutA } from './nibble2.layout.js';
import { layout as layoutB } from './nibble2b.layout.js';

const [A, B] = design, L = 40, W = 34, T = 5;
// black cloth tape over the ports, against rattling
const tape = (k) => k.as('port_tape', () => k.sheet('tape_black', (u, v) => {
  const x = 26.2 + u * 11.2, y = -18 + v * 20, ease = (a, b, q) => { const t = Math.max(0, Math.min(1, (q - a) / (b - a))); return t * t * (3 - 2 * t); };
  const jack = ease(-18.1, -17.3, y) * (1 - ease(-10.9, -8.4, y)), usb = 1 - ease(0.9, 2, y), wave = 0.05 * Math.sin(x * 1.9 + y * 1.3);
  return [x, y, 1.3 + Math.max(jack * 3.85, usb * (0.2 + 1.35 * ease(30.5, 33.6, x))) + wave];
}, 26, 40, 0.15));
const make = (board, layout) => ({
  id: 'nibble2',
  boards: [{ unit: 'main_board', sheet: 'board', design: board, layout, at: [0, 0, -5.8], out: [0, 0, 1], worn: 'SW4', burnt: 'U2', swollenLift: [0, 0, 2.2], heldBy: '1 screw and slots in the case', more: tape }],
  batteries: [{ unit: 'battery', sheet: 'battery', kind: 'pouch', L, W, T, swell: 2.4, wrap: 'pouch_foil', at: [20.5, -8, -13.3], turn: [0, 0, -90], out: [0, 0, 1], pads: packPads(L, W, T, 2), padDir: [1, 0, 0.5], heldBy: 'sticky tape to the case floor',
    foam: { unit: 'foam_1', sheet: 'foam', w: 22, h: 26, t: 1.2, x: -5 } }],
  extras: [{ unit: 'foam_2', sheet: 'foam', at: [18, -32, -4], turn: [-90, 0, 0], out: [0, 1, 0], draw: (k) => foamPad(k, 26, 5, 1.8, 'foam_grey') }],
  cables: [
    { unit: 'battery_lead', joint: 'battery', sheet: 'battery', colours: ['red', 'black'], r: 0.55, from: { pack: 'battery' }, to: { board: 'main_board', ref: 'CN1' }, nets: ['VBAT', 'GND'], via: [[29.5, -29.3, -5], [28.5, -28.3, 1], [26, -25.5, 5]], side: [1, 0, 0], shakes: true },
    { unit: 'driver_lead', joint: 'driver', sheet: 'driver', colours: ['red', 'black'], r: 0.5, from: { tags: [[-13, 13.5, 1.5], [-19, 13.5, 1.5]], dir: [0, 1, -0.3], normal: [0, 0, -1] }, to: { board: 'main_board', ref: 'CN2' }, nets: ['SPKP', 'SPKN'], via: [[-17, 17.9, 2.2]], side: [0.8, 0.5, 0], tears: 0, cold: true },
  ],
  buttons: { SW1: 'power', SW2: 'Bluetooth', SW3: 'volume down', SW4: 'volume up', SW5: 'play/pause' },
});
export const spec = make(A, layoutA);
export const specs = { board_a: spec, board_b: make(B, layoutB) };
export const VARIANTS = ['board_b'];
export const buildNibble2Insides = ({ variant = 'board_a', ...o } = {}) => build(specs[variant] ?? spec, o);
