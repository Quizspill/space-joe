// Hanker Loudbar Pint (HK-LP): everything electric inside. The Bluetooth module is soldered onto the main board and never comes off it.
import { build, packPads } from './insides.js';
import { roundRect, circle } from '../components/kit.js';
import { design } from './loudbarPint.design.js';
import { layout } from './loudbarPint.layout.js';
import { layout as moduleLayout } from './loudbarPintModule.layout.js';
import { layout as stripLayout } from './loudbarPintStrip.layout.js';

const [main, module, strip] = design, L = 50, W = 34, T = 10, TOP = -25.8;
const at = (ref) => layout.items.find((q) => q.ref === ref), slide = at('SW1');
// loose cap over the lever of the slide switch: a plate that runs behind the case wall and a ribbed thumb nub. -y = out of the case
const cap = (k) => k.as('body', () => k.in(null, { o: [0, 0, 0], X: [1, 0, 0], Y: [0, 0, 1], Z: [0, -1, 0] }, () => {
  k.prism('plastic_black', roundRect(8, 3.4, 0.4, 4), 2.9, 3.7, { holes: [roundRect(2, 1.6, 0.15, 4)] });
  k.prism('plastic_black', roundRect(3.6, 2.4, 0.4, 4), 3.65, 4.6, { holes: [roundRect(2, 1.6, 0.15, 4)] });
  k.prism('plastic_black', roundRect(3.6, 2.4, 0.4, 4), 4.55, 6.4);
  for (let i = -2; i <= 2; i++) k.box('plastic_black', 0.3, 2, 6.35, 6.6, { cx: i * 0.62, e: 0.08 });
}));

export const spec = {
  id: 'loudbar_pint',
  boards: [
    { unit: 'main_board', sheet: 'board', design: main, layout, at: [0, TOP, 0], turn: [-90, 0, 0], out: [0, 1, 0], burnt: 'U2', heldBy: '4 screws' },
    { unit: 'bt_module', sheet: 'board', design: module, layout: moduleLayout, at: [0, TOP + 0.84, -1.8], turn: [-90, 0, 0], out: [0, 1, 0], fixedTo: 'main_board', heldBy: 'solder on the main board: moves with it' },
    { unit: 'button_strip', sheet: 'button_strip', design: strip, layout: stripLayout, at: [0, 6, 28], out: [0, 0, -1], worn: 'SW2', heldBy: '2 screws under the rubber pill' },
  ],
  // glued to the driver magnet by its upper side, wires towards the left
  batteries: [{ unit: 'battery', sheet: 'battery', kind: 'pouch', L, W, T, swell: 3.2, wrap: 'pouch_foil', at: [0, 1, 0], turn: [90, 180, 0], out: [0, -1, 0], pads: packPads(L, W, T, 2), padDir: [1, 0, 0.6], heldBy: 'glue on the back of the driver' }],
  cables: [
    { unit: 'battery_lead', joint: 'battery', sheet: 'battery', colours: ['red', 'black'], r: 0.55, from: { pack: 'battery' }, to: { board: 'main_board', ref: 'CN1' }, nets: ['BATP', 'GND'], via: [[-27, -11.7, 0], [-24, -14.5, 0]], side: [0, 0, 1], housing: 'connector_red', shakes: true },
    { unit: 'driver_lead', joint: 'driver', sheet: 'driver', colours: ['red', 'black'], r: 0.55, from: { tags: [[2.6, 21.9, -21.1], [-2.6, 21.9, -21.1]], dir: [0.5, -0.5, -1], normal: [0, 0, -1] }, to: { board: 'main_board', ref: 'CN2' }, nets: ['SPKP', 'SPKN'], via: [[13, 15, -24.5], [24.5, 7, -13], [28, -2, -1], [27, -11.7, 0]], side: [0, 0, -1], tears: 0, cold: true },
  ],
  ribbons: [{ unit: 'button_ribbon', joint: 'button_strip', sheet: 'button_strip', n: 6, up: [1, 0, 0], pts: [[0, -9.3, 28.13], [0, -11.5, 28.13], [0, -14, 28.2], [0, -19, 28.7], [0, -23, 28.6], [0, -24.7, 27.2], [0, TOP + 1.02, 25.4], [0, TOP + 1.02, 21.2]], ends: [{ board: 'button_strip', ref: 'J1', soldered: true }, { board: 'main_board', ref: 'CN3' }] }],
  extras: [{ unit: 'switch_cap', sheet: 'switch_cap', at: [slide.x, TOP + 1.75, -slide.y], turn: [-90, slide.rot, 0], out: [0, 1, 0], draw: cap }],
  buttons: { 'main_board.SW1': 'power', 'button_strip.SW1': 'volume up', 'button_strip.SW2': 'play/pause', 'button_strip.SW3': 'volume down' },
};
export const buildLoudbarPintInsides = (o) => build(spec, o);
