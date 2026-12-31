// Smallgrain 15 (names.companies.smallgrain.devices.smallgrain15): the small flat phone again, with a wide square black camera island of four equal rings and a long lamp beside it.
// Built on the Smallgrain 14: photos of the bare frame and of the cover show the same screw holes and the same milled floor. New here: cover with a yellow antenna strip, aerial
// strip beside the lamp, sensor board under the fourth ring, camera seals, a denser battery. Views and signs as in pulse15.js (inside and board: seen from BEHIND). Millimetres.
import { LETTERS } from './smallgrain12.js';
import { spec as base } from './smallgrain14.js';
import { screws } from './milkyway21.js';
const I = base.inside, CX = -8.85, CY = 49.65, LX = -18.1, RX = -0.4, UP = 9.25, DOWN = -9.15;
const STRIP = [[29.5, 66.6], [30.4, 46.6]], COVER = [[-30.2, 66.5], [-7.1, 69.6], [14, 67], [-27.2, 46.7], [-9.6, 46.5], [-28.7, 26.4], [1.7, 26.6], [28.2, 26.6]], FOOT = [[-6.6, -69.5], [6, -69.5], [-31, -56.4], [-3.6, -56.8], [-30, -68.4]], EDGE = [[30.6, -56.6], [27.9, -70.2]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], r = (o, k) => o.map((q) => [...q, k]), round = (x, y, R) => r(box(x - R, y - R, x + R, y + R), R * 0.98);
const eight = (x, y, R, c) => [[x - R + c, y - R], [x + R - c, y - R], [x + R, y - R + c], [x + R, y + R - c], [x + R - c, y + R], [x - R + c, y + R], [x - R, y + R - c], [x - R, y - R + c]]; // cut corners
const glass = ['back_glass'], open = [...glass, 'middle_cover', 'coil'];
const under = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? (v.includes('coil') ? [...v, 'middle_cover'] : v) : v.under?.includes('coil') ? { ...v, under: [...v.under, 'middle_cover'] } : v])); // whatever hides under the cover hides under the aerial strip too

export const spec = {
  ...base, id: 'smallgrain15',
  size: { w: 71.2, h: 152.3, d: 8.08 }, glassIn: 3.24,
  frame: { ...base.frame, flat: 2.65, lip: 3.34, shelf: 2.74 },
  back: { material: 'phone_smallgrain15_back', curve: 1.6 }, screenMaterial: 'phone_smallgrain15_screen', batteryMaterial: 'phone_smallgrain15_battery', boardMaterial: 'phone_smallgrain15_board',
  camera: { // soft foot, polished glass plate, four equal rings; only three hold a lens
    ...base.camera, x: CX, y: CY, w: 44, h: 44, r: 10.4, high: 1.4, strokesZ: 1.62, strokes: LETTERS(CX - 1.2, 0.6, 1.1),
    pills: [[CX, 0, 41, 41, 9, 'phone_bump_glass', 1.6], [RX, UP, 14.4, 14.4, 7.2, 'lens_ring_dark', 1.63], [RX + 1e-3, UP, 13.7, 13.7, 6.85, 'sensor_window', 1.66], [18.3, 10.05, 2.8, 9.4, 1.4, 'lens_ring', -1.3, -1.8], [18.3 + 1e-3, 10.05, 2.4, 9, 1.2, 'flash_lens', -1.26, -1.7], [18.3, 12.65, 1.1, 1.3, 0.3, 'flex_amber', -1.23, -1.6], [18.3, 7.45, 1.1, 1.3, 0.3, 'flex_amber', -1.23, -1.6], [-9.8, -16.05, 1.1, 1.1, 0.55, 'speaker_mesh', 1.63]],
    lenses: [{ name: 'main', x: LX, y: UP, r: 7.2, rise: 0.98 }, { name: 'tele', x: LX, y: DOWN, r: 7.2, rise: 0.98 }, { name: 'ultrawide', x: RX, y: DOWN, r: 7.2, rise: 0.98 }],
  },
  sides: { ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 31.5, len: 20.7, w: 2 }, { name: 'button_power', side: 'right', y: 9.5, len: 10.9, w: 2 }], bands: { top: [-21, 21], left: [-33, 48], bottom: [-7.6, 8.2], right: [-33, 48] } },
  variants: [
    { id: 'ram12gb256', gb: 256, ram: { gb: 12, print: 'RIMECO LP5X 12GB' }, storage: { print: 'STASHA NV-256G' }, priceTimes: 1 }, { id: 'ram12gb512', gb: 512, ram: { gb: 12, print: 'RIMECO LP5X 12GB' }, storage: { print: 'RIMECO NV-512G' }, priceTimes: 1.1 },
  ],
  colours: { black: { back: '#3c3d41', bump: '#101113', metal: '#55575c', band: '#47494d' }, white: { back: '#f0efec', bump: '#141517', metal: '#d6d7d7', band: '#bcbebf' }, green: { back: '#cfe0cf', bump: '#121414', metal: '#b9cdba', band: '#a0b3a2' }, silver: { back: '#dcdde2', bump: '#c9cdd3', metal: '#c7cad0', band: '#aeb1b7' } },

  inside: {
    ...I, z: { plate: [-2.31, -2.06], top: 2.36 },
    floor: [ // silver floor with a speckled foam strip round the processor field, black glue pads under the cameras, one big copper sheet over the wide cable
      ['sticker_black', r([[-26.8, 48.8], [-9.4, 48.8], [-9.4, 52.6], [4.4, 52.6], [4.4, 63.8], [-6.6, 63.8], [-6.6, 57], [-9.4, 57], [-9.4, 65], [-25, 65], [-26.8, 63]], 0.6)], ['stiffener_steel', r(box(-22.6, 34.2, -13, 43.6), 0.8)], ['cable_blue', r(box(-21.8, 35, -13.8, 42.8), 0.6), 0.03],
      ['foam_tape', r([[-14, 23.6], [-11, 23.6], [-11, 27.4], [-8, 27.4], [-7.4, 41.8], [1.4, 42.2], [1.4, 45.4], [2.4, 46.2], [19.6, 45.8], [20.6, 41.4], [23, 41.4], [23, 50], [-0.4, 50], [-0.4, 44], [-9, 44], [-10, 43], [-10, 34], [-10.4, 31.6], [-14, 31.6]], 0.4)],
      ['graphite_sheet', r(box(-6.2, 33.8, 0.4, 40.4), 0.6)], ['sticker_black', r([[-18.4, 25], [-17, 25], [-15.6, 30], [-16.4, 31], [-19.4, 31], [-19.4, 26]], 0.5)], ['strip_white', r(box(18.4, 60.2, 25, 67), 0.6)], ['cable_blue', r(box(7.6, 54.4, 14.2, 61.6), 0.4)], ['sticker_black', r(box(8.8, 55.4, 13.4, 60.4), 0.2), 0.03], ['strip_white', r(box(-29.4, 36, -26.6, 40), 0.5)],
      ...[[24.4, 44.2, 2, 5.4], [24.4, 31, 2, 6.8], [2.2, 38.6, 1.8, 4.4]].map(([x, y, w, h]) => ['phone_copper', r(box(x - w / 2, y - h / 2, x + w / 2, y + h / 2), 0.85)]), ['phone_copper', round(21.6, 57.2, 1.9)], ['phone_copper', round(16.8, 57, 0.95)], ['tape_red', r(box(-4.6, 66, -3.6, 69.6), 0.4)], ['contact_gold', r(box(-28.4, 28.2, -25.8, 30.4), 0.3)], ['contact_gold', r(box(-28.4, 31.4, -25.8, 33.6), 0.3)],
      ['strip_white', r([[-27.6, 17], [-17.4, 7], [-17.4, 19.8], [-27.6, 19.8]], 0.4)], ['tape_black', r([[-17.2, 2], [-16.4, 2], [-16.4, 18], [-15, 20.4], [-17, 20.4], [-17.2, 17]], 0.3), 0.03],
      ['phone_copper', r([[-15, -48.4], [10, -48.8], [19.2, -48.8], [19.2, 8], [21, 15], [21, 20], [-15.6, 20], [-16.8, 17], [-16.8, -46]], 0.9), 0.1], ['tape_black', r(box(-5.6, -49.6, 9, -49), 0.25)],
      ['sticker_black', r([[-6, 11.6], [-5.4, 11.6], [-3.4, 18.6], [-3.4, 19.8], [-4.4, 19.8]], 0.2), 0.13], ['sticker_black', box(-5.9, -14.4, 3.3, -0.1).map((q) => [...q, 0.2]), 0.12], ['phone_copper', box(-5.7, -14.2, 3.1, -0.3).map((q) => [...q, 0.2]), 0.14], ['sticker_black', box(-5, -8.7, 2.8, -0.9).map((q) => [...q, 0.2]), 0.16], ['phone_copper', box(-3.4, -6.2, 1, -3.4).map((q) => [...q, 0.2]), 0.18], ['sticker_black', box(-4.8, -13.4, 2, -11.9).map((q) => [...q, 0.2]), 0.16], // stamped code in a frame
    ],
    coil: {
      x: 0.3, y: -7, r: 25.6, bracket: { // cover of the board: two square windows, a low one for the wide camera, silver plates, a yellow antenna strip down one side
        z: 2.16, sheetZ: 2.74, plateMaterial: 'port_insert', filmMaterial: 'stiffener_steel', springs: [[29.8, 38], [19, 69.6]],
        plates: [[[-31, 24.6], [31.4, 24.6], [32, 27], [32, 53.6], [22.9, 53.6], [22.9, 65.4], [25.4, 68.4], [25.6, 72.4], [-26, 72.8], [-31.8, 67.8], [-31.8, 46.6], [-31, 45]]],
        cuts: [r(box(-28.5, 50, -8.6, 68), 0.8), r(box(-25.5, 34, -11.4, 47), 0.8), [[-5.4, 39.2], [-4.4, 38.2], [12.2, 38.2], [12.2, 43.2], [6.6, 43.4], [4.8, 45.4], [-3, 45.4], [-5.4, 43]], box(-25, 28.9, -16.8, 32.4)],
        films: [
          [[-13.4, 29], [9.4, 29], [12.2, 30], [13.4, 32.4], [13.4, 37.8], [6.6, 37.8], [6, 35], [5.6, 32], [-13.4, 32]], box(13.2, 51.2, 22.5, 64.6), [[13.4, 42.4], [16, 42.4], [16, 44.2], [18.8, 44.4], [18.8, 47.2], [22.6, 47.2], [22.6, 48.8], [14.6, 48.8], [13.4, 47.6]], box(-15, 68.6, -9, 70.2), box(-31.4, 58.2, -29.1, 64), box(-30.2, 36, -27, 44.6), box(9.8, 53.8, 12.8, 56.4),
        ].map((o) => r(o, 0.3)),
        labels: [['sticker_black', r([[-6.6, 47.4], [8.8, 47.4], [8.8, 65], [7.6, 66], [-6.6, 66]], 0.8)], ['flex_amber', r([[24.8, 26.6], [26.4, 26.6], [26, 49.4], [27.4, 51.4], [30.4, 52], [30.4, 53.2], [26.2, 53], [24, 51.4]], 0.4)], ['foil_slate', r(box(27.6, 29.4, 30.8, 32.8), 0.2)], ['strip_white', r(box(-22.4, 24.9, -19.8, 25.7), 0.3)], ['strip_white', r(box(-18, 24.9, -15.4, 25.7), 0.3)], ['tape_red', r(box(4.6, 71, 6.6, 72.2), 0.3)]],
        patches: [[-12.6, 69.3, 1.6, 1.2], [-30.2, 60.2, 1.2, 1.4], [-28.6, 42.6, 1.6, 1.4], [-28.8, 39.2, 1.2, 1.6], [11.4, 55.1, 1.4, 1.4]],
        sheet: [[-29.2, -39.8, 1.4], [30, -39.4, 1.4], [29.6, 24, 1], [-29.2, 24, 1]], paper: box(-2, -10.2, 4.6, -3.8), paperMaterial: 'strip_white', dots: [[-24.4, -35.6, 1.6], [25.9, -33.2, 1.5]], rings: [[0.6, -7, 26, 0.6], [0.6, -7, 9, 0.5]],
      },
    },
    lid: { ...I.lid, films: [[1, -12, 54, 50, 3], [1, 20, 56, 8, 2], [0, -58, 56, 20, 2]], boxes: [['stiffener_steel', CX, CY, 42, 42, 2.92, 3.04, 9], ['foam_tape', 18.3, 59.7, 5, 11.4, 2.9, 2.98], ['sticker_black', 1, -7, 12, 12, 2.96, 3, 2], ['strip_white', 1, -7, 5, 5, 2.99, 3.03], ...[[-22, 10], [-22, -8], [-22, -26], [23, 10], [23, -8], [23, -26]].map(([x, y]) => ['sticker_black', x, y, 6, 6, 2.96, 3, 2.9])] },
    battery: {
      ...I.battery, outline: box(-31, -53.4, 31, 22.6), z: [-1.94, 2.38], guard: [0, 22.5, 0, 40],
      sheets: [ // black band over the electronics, clear ribbed sleeve on one side, wide dotted orange strip with two pull marks on the other
        ['sticker_black', box(-30.2, 16.6, 30.2, 22), 0], ['foil_slate', [[-30.2, -52.6], [-24, -52.6], [-24, 12], [-26.4, 15.6], [-27.4, 20], [-30.2, 20]], 0], ...Array.from({ length: 22 }, (_, i) => ['tape_black', r(box(-29.6, -51.2 + i * 2.9, -24.8, -49.2 + i * 2.9), 0.3), 1]),
        ['glue_dots_amber', [[13.4, -47], [18, -51.6], [30.2, -52.6], [30.2, 20.4], [25.4, 20.4], [25, 17], [18.4, 11], [18.4, -20], [13.4, -26]], 1], ...[[22, -36.4], [25.6, -41.6], [23, -46.4]].map(([x, y]) => ['strip_white', r(box(x - 3, y - 1.7, x + 3, y + 1.7), 0.5), 2]), ...[[22, -36.4], [25.6, -41.6], [23, -46.4]].map(([x, y]) => ['glue_dots_amber', r(box(x - 2.8, y - 1.5, x + 2.8, y + 1.5), 0.4), 3]), ['strip_white', round(27.8, -4, 1.1), 2], ['flex_amber', round(27.8, -4, 0.9), 3], ['strip_white', round(26, -28.6, 1.1), 2], ['flex_amber', round(26, -28.6, 0.9), 3],
      ],
    },
    cameras: [
      { name: 'main', x: LX, y: 59, w: 18.8, h: 17.4, z: [-1.8, 2.1], comb: 0, face: 'shield_can', lensR: 6.4 }, { name: 'tele', x: LX - 0.3, y: 40.5, w: 12.4, h: 12.2, z: [-1.7, 1.9], comb: 0, face: 'shield_can', lensR: 5.4 }, { name: 'ultrawide', x: RX, y: 40.6, w: 9.2, h: 8.8, z: [-2.1, -0.72], comb: 0, face: 'port_insert', lensR: 4 },
    ],
    speakers: I.speakers.map((s) => (s.slot === 'loudspeaker' ? { ...s, z: [1.64, 2.24], boxes: s.boxes.map((b) => [...b.slice(0, 5), b[5] - 0.06, b[6] - 0.06]) } : s)),
    covers: [
      { slot: 'rear_camera', name: 'seal_main', z: 2.64, t: 0.1, material: 'tape_yellow', outline: eight(LX, 59, 7.7, 3), windows: [[LX, 59, 12.7, 12.7, 5.6]] }, { slot: 'rear_camera', name: 'seal_tele', z: 2.44, t: 0.1, material: 'cable_blue', outline: eight(LX - 0.3, 40.5, 6.7, 2.6), windows: [[LX - 0.3, 40.5, 10.7, 10.7, 4.6]] },
      { slot: 'coil', name: 'band', z: 2.86, t: 0.03, film: true, material: 'port_insert', outline: r([[-29, 12.2], [-19, 12.4], [-8, 20.2], [10, 20.6], [20.6, 14], [29.4, 14], [29.4, 23.8], [-29, 23.8]], 0.3) }, // black shoulder over the top of the coil sheet
      { slot: 'coil', name: 'sensor_board', z: 2.56, t: 0.2, film: true, material: 'pcb_black', outline: r([[-5.6, 52.4], [6, 52.4], [6, 64.4], [-4.4, 64.4], [-4.4, 61], [-5.6, 60.4]], 0.5), sheets: [ // laser distance sensor and colour sensor under the fourth ring
        ['contact_gold', r(box(-4.8, 53.4, 0.6, 58.4), 0.3), 2.76, 2.8], ['sticker_black', r(box(-4.4, 53.8, 0.2, 58), 0.2), 2.8, 2.9], ['sensor_window', r(box(-3.6, 54.4, -0.8, 57.4), 0.4), 2.9, 2.94], ['tape_red', r(box(-3.8, 60, -2, 61.8), 0.3), 2.76, 2.9], ['contact_gold', r(box(2, 60.6, 4.6, 63.2), 0.3), 2.76, 2.92], ['sensor_window', round(3.3, 61.9, 0.8), 2.92, 2.95], ['foil_slate', r(box(1.8, 53.6, 5, 56.4), 0.3), 2.76, 2.9], ['sensor_window', r(box(2.4, 54.2, 4.2, 55.8), 0.2), 2.9, 2.93],
        ...[54, 55.4, 56.8, 58.2].map((y) => ['strip_white', r(box(1.8, y + 3.6 - 0.4, 2.6, y + 3.6 + 0.2), 0.2), 2.76, 2.84])] },
      { slot: 'coil', name: 'lamp_board', z: 2.56, t: 0.18, film: true, material: 'flex_black', outline: r([[8.4, 58.8], [14.8, 58.8], [14.8, 53.4], [21.8, 53.4], [21.8, 66], [14.8, 66], [14.8, 61.2], [8.4, 61.2]], 0.6), sheets: [['strip_white', r(box(16.4, 54.6, 20.2, 64.8), 1.8), 2.74, 2.86], ['flash_lens', r(box(17.3, 61, 19.3, 63), 0.4), 2.86, 2.9], ['flash_lens', r(box(17.3, 56.4, 19.3, 58.4), 0.4), 2.86, 2.9], ['sticker_black', r(box(20.6, 57.6, 21.4, 61.4), 0.2), 2.74, 2.86]] },
      { // aerial strip along the edge beside the lamp, a champagne-coloured film on black plastic
        slot: 'middle_cover', z: 2.4, t: 0.3, material: 'port_insert', outline: r([[27.8, 43], [32.2, 43], [32.4, 46], [32.4, 66.4], [30.6, 69.8], [27.6, 71.6], [26.4, 70.4], [24.6, 62.6], [24.6, 54.4], [27.4, 54], [27.8, 50]], 0.5),
        sheets: [['nickel_can', r([[28.4, 48.8], [31.6, 48.8], [31.6, 64.4], [27.6, 64.4], [25.9, 64.4], [25.2, 61.6], [25.2, 55.2], [28.4, 55.2]], 0.3), 2.7, 2.72]],
      },
      { slot: 'sensor_cover', z: 2.3, t: 0.25, material: 'pcb_black', outline: r([[26, -71], [27, -72.2], [29.4, -71.8], [31.6, -65], [32.3, -58], [32.3, -55], [28.9, -54.8], [28.2, -58], [26.6, -66]], 0.5), boxes: [['nickel_can', 29.2, -61.4, 1.8, 1.8, 2.54, 2.74], ['foil_slate', 29.4, -65, 2.2, 2.2, 2.54, 2.6], ['strip_white', 30.4, -59, 0.9, 1.2, 2.54, 2.62]] },
    ],
    screws: [...screws('coil', 'coil', COVER, 4, 2.31, { post: false }), ...screws('middle_cover', 'middle_cover', STRIP, 4.4, 2.7, { post: false }), ...screws('board', 'board', [[-30.2, 56]], 2.8, 0.6, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 3.4, 2.25, { under: 0.7, post: false }), ...screws('sensor_cover', 'sensor_cover', EDGE, 3.6, 2.55, { post: false })],
    screen: { ...I.screen, z: 2.54 },
    order: { parts: { ...under(I.order.parts), middle_cover: { under: glass }, coil: { under: [...glass, 'middle_cover'] } }, joints: { ...under(I.order.joints), flash: [...glass, 'middle_cover'] } },
  },

  board: { // no photo of the real board was found: its outline follows the frame and the cover, its parts follow the Smallgrain 14
    ...base.board, seed: 151,
    faces: {
      front: { ...base.board.faces.front, cans: base.board.faces.front.cans.map((c) => (c.id === 'power' ? { ...c, films: c.films.map((f) => (f[0] === 'steel_dots' ? ['graphite_sheet', ...f.slice(1)] : f)) } : c)) },
      inner: { ...base.board.faces.inner, chips: base.board.faces.inner.chips.map((c) => (c.id === 'processor' ? { ...c, print: 'QUORK SD8E' } : c)) },
    },
  },
};
