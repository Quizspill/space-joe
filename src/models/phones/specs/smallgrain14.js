// Smallgrain 14 (names.companies.smallgrain.devices.smallgrain14): small phone with a flat screen, a silver-coloured body and a big square black camera island in two steps.
// Inside: one black cover with the lamp, the ear speaker and the coil on it, a long black film from the coil down over the loudspeaker, a board that wraps round the
// two bigger cameras, a battery with a wide dotted orange strip and one wide cable under it. The hidden side of the board was laid over the front by its eleven screw holes.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in repair-guide photos.
import { can } from './milkyway22.js';
import { LETTERS } from './smallgrain12.js';
import { spec as base } from './smallgrain13.js';
import { screws } from './milkyway21.js';
const top = 0.6, LOW = -0.1, PORT = 0.05, U = -2, LX = -18, SX = -17.4, WX = -0.2, I = base.inside;
const COVER = [[-30.2, 66.5], [-7.1, 69.6], [14, 67], [29.5, 66.6], [-27.2, 46.7], [-9.6, 46.5], [30.4, 46.6], [-28.7, 26.4], [1.7, 26.6], [28.2, 26.6]], FOOT = [[-6.6, -69.5], [6, -69.5], [-31, -56.4], [-3.6, -56.8], [-30, -68.4]], EDGE = [[30.6, -56.6], [27.9, -70.2]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], round = (x, y, r) => box(x - r, y - r, x + r, y + r).map((q) => [...q, r * 0.98]);
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const glass = ['back_glass'], open = [...glass, 'coil'], foot = [...glass, 'sensor_cover', 'loudspeaker'], loose = [...open, 'sensor_cover', 'loudspeaker'];
const wire = (material, pts, w = 0.72) => ({ slot: 'antenna_cable', w, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };
const down = (x) => [[x, 25.5, 1.55], [x, 24.9, 1.45], [x, 24.4, 0.8], [x, 24.1, -0.4], [x, 23.8, -1.5], [x, 22, U]]; // a tongue of the wide cable steps over the end of the board

export const spec = {
  ...base, id: 'smallgrain14',
  size: { w: 71.5, h: 152.8, d: 8.2 }, glassIn: 3.3,
  frame: { ...base.frame, flat: 2.7, lip: 3.4, shelf: 2.8 },
  front: { ...base.front, cut: { ...base.front.cut, y: 69 } },
  back: { material: 'phone_smallgrain14_back', curve: 1.6 }, screenMaterial: 'phone_smallgrain14_screen', batteryMaterial: 'phone_smallgrain14_battery', boardMaterial: 'phone_smallgrain14_board',
  camera: { // two steps: a rounded foot and on it a square glass plate with four round openings
    ...base.camera, x: -9.4, y: 49, w: 43, h: 44, r: 9.4, high: 1.6, strokesZ: 0.72,
    pills: [[-9.4, 0, 37.6, 38.6, 6.8, 'phone_bump_glass', 0.72], [-0.2, 9.9, 4.6, 4.6, 2.3, 'flash_lens', 0.76]], strokes: LETTERS(-7.4, 1.6, 1.1),
    lenses: [{ name: 'main', x: LX, y: 10, r: 7.4, rise: 0.1 }, { name: 'tele', x: SX, y: -8.4, r: 6.2, rise: 0.1 }, { name: 'ultrawide', x: WX, y: -8.4, r: 5.4, rise: 0.1 }],
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 32.2, len: 21, w: 2 }, { name: 'button_power', side: 'right', y: 10.2, len: 9.8, w: 2 }], sim: { ...base.sides.sim, x: -17.4 },
    bands: { top: [-21, 21], left: [-33, 49], bottom: [-7.6, 8.2], right: [-33, 49] },
  },
  variants: [
    { id: 'ram8gb256', gb: 256, ram: { gb: 8, print: 'RIMECO LP5X 8GB' }, storage: { print: 'STASHA NV-256G' }, priceTimes: 0.96 }, { id: 'ram12gb256', gb: 256, ram: { gb: 12, print: 'RIMECO LP5X 12GB' }, storage: { print: 'STASHA NV-256G' }, priceTimes: 1 },
    { id: 'ram12gb512', gb: 512, ram: { gb: 12, print: 'RIMECO LP5X 12GB' }, storage: { print: 'RIMECO NV-512G' }, priceTimes: 1.1 }, { id: 'ram16gb1tb', gb: 1024, ram: { gb: 16, print: 'RIMECO LP5 16GB' }, storage: { print: 'RIMECO NV-1T' }, priceTimes: 1.24 },
  ],
  colours: { black: { back: '#1c1d20', bump: '#101113', metal: '#c3c6c8', band: '#a9acaf' }, white: { back: '#efefec', bump: '#141517', metal: '#d3d4d4', band: '#b9bbbc' }, green: { back: '#a9bfae', bump: '#141716', metal: '#b9c4b9', band: '#99a69b' } },

  inside: {
    ...I,
    z: { plate: [-2.37, -2.12], top: 2.42 }, plateMaterial: 'alu_inner',
    plateHoles: [[0, 69, 7, 5.4], [32.1, -63.4, 1.2, 9.6, 0.5], [0, -58.2, 4.6, 1.3, 0.6], [8.8, 70.4, 7, 3.6]], ribs: [[-20, -53.6, 18, 0.4, 1], [-18, 47.4, 20, 0.6, 0.4]],
    floor: [ // milled silver floor with copper-coloured windows, a speckled foam strip round the grey paste, dotted glue sheets over the wide cable
      ...[[-22, 67.4, 8, 1.3], [-15.6, 63.4, 6.6, 1.3], [-26.7, 57.4, 1.3, 7], [23.8, 49, 1.4, 5], [23.8, 41.6, 1.4, 5], [23.8, 34.4, 1.4, 5.6]].map(([x, y, w, h]) => ['phone_copper', box(x - w / 2, y - h / 2, x + w / 2, y + h / 2).map((q) => [...q, 0.6])]), ['phone_copper', round(-26, 64.6, 1)], ['phone_copper', round(20, 57.6, 1.9)], ['phone_copper', round(21.9, 63.2, 1)],
      ['strip_white', box(8.8, 56, 15, 61.6)], ['foam_tape', box(1, 55, 2.4, 60).map((q) => [...q, 0.4])],
      ['foam_tape', [[0, 28.6], [1.6, 28.6], [1.6, 34], [0, 35.6], [-6.6, 35.6], [-6.6, 40], [-4.4, 42], [-4.4, 46.4], [1, 46.4], [2, 47.2], [20, 47.2], [20, 45], [18, 42.4], [18, 29.4], [19.6, 29.4], [19.6, 41.4], [22.6, 44], [22.6, 50.4], [5, 50.4], [5, 52], [-8, 52], [-8, 42.4], [-9.6, 41], [-9.6, 35], [-8, 33.6], [0, 33.6]].map((q) => [...q, 0.4])],
      ['graphite_sheet', [[4, 36], [7, 31], [12, 29.4], [16, 30], [15, 35], [16, 42], [10, 44], [4, 44], [5, 40]]], ['graphite_sheet', round(-4.4, 40, 1.5)], ['graphite_sheet', round(-3.8, 31.6, 1.3)],
      ['phone_copper', [[-11, 26], [-3, 26], [-1, 28.6], [-5, 29.6], [-6, 32], [-11, 32]]],
      ['glue_dots_slate', [[-25.8, -48], [-7, -48], [-14.6, -37], [-16.4, -34], [-16.4, 5.6], [-24, 14.6], [-25.8, 14.6]], 0.02], ['glue_dots_slate', [[24.4, -45], [24.4, -29], [28.6, -28], [28.6, -1.6], [24, 0], [23.4, 15], [10.4, 6], [10.4, -28.6]], 0.02],
      ['phone_copper', [[1, -49], [25.4, -49], [10.2, -28.6], [10.2, 6.4], [24, 18], [24, 21.4], [-26.6, 21.4], [-26.6, 18], [-16.4, 6.4], [-16.4, -35.4], [-14, -37.6]].map((q) => [...q, 0.8]), 0.1],
      ['glue_dots_grey', [[2, -48.6], [24.2, -48.6], [9, -28.4], [9, 6.8], [23.4, 19.2], [23.4, 21], [14.4, 21], [13.6, 15], [-14, 15], [-15, 21], [-26, 21], [-26, 19.2], [-14.6, 6.8], [-14.6, -34.4]].map((q) => [...q, 0.8]), 0.13],
      ['strip_white', [[-3.6, -14.4], [-1, -14.4], [-1, -7], [0.4, -7], [-2.3, -2], [-5, -7], [-3.6, -7]].map((q) => [...q, 0.2]), 0.15], ['strip_white', box(-4.6, -23.6, 0.2, -18.8), 0.15],
    ],
    coil: {
      x: 0.3, y: -7, r: 25.6, bracket: { // cover of the board with the lamp, a colour sensor, silver plates and the coil sheet
        z: 2.2, sheetZ: 2.8, plateMaterial: 'port_insert', filmMaterial: 'stiffener_steel', springs: [[27.4, 33], [22, 62]],
        plates: [[[-31, 24.8], [31.4, 24.8], [31.9, 27], [31.9, 66], [27.6, 72.4], [25.6, 73.2], [-26, 73.2], [-31.8, 67.8], [-31.8, 46.6], [-31, 45]]],
        cuts: [[[-24.4, 33.8], [-10.8, 33.8], [-10.8, 47.6], [-8.6, 49.6], [-8.6, 68.8], [-28.3, 68.8], [-28.3, 49.6], [-24.4, 47.6]], [[-4.4, 35], [4.6, 35], [5.6, 36.4], [5.6, 45], [4.6, 46.2], [-4.4, 46.2], [-5.2, 45], [-5.2, 36.4]], box(-25, 28.9, -16.8, 32.7)],
        films: [
          [[-2.6, 31], [8.4, 31], [8.4, 43.2], [6.4, 43.2], [6.4, 33.8], [-2.6, 33.8]], [[9.4, 29.2], [14.6, 29.2], [14.6, 45.6], [9.4, 45.6], [9.4, 42.6], [11.6, 42.6], [11.6, 35], [9.4, 35]], box(23, 55.6, 30.4, 64), [[24.6, 36], [27, 39], [27, 44.4], [24.6, 44.4]], box(-13.6, 70, -10.2, 72.6), box(-31, 60.8, -28.9, 63.8), box(-28.8, 36.6, -25.8, 45.4),
        ].map((o) => o.map((q) => [...q, 0.3])),
        labels: [['sticker_black', box(-6.2, 53, 7.6, 67.4)], ['sticker_black', box(-5.8, 47.8, 8, 51.4)], ['strip_white', round(-0.2, 59.3, 2.1)], ['contact_gold', box(-1.8, 53.8, 1, 56.2).map((q) => [...q, 0.3])], ['sensor_window', box(-2.4, 62.6, 0.6, 65).map((q) => [...q, 0.3])], ['sticker_black', [[17.4, 28.6], [24.2, 28.6], [24.2, 34.8], [20.4, 38], [20.4, 60], [17.4, 60]]], ['strip_white', box(9.8, 48.4, 12.4, 53)], ['cable_blue', round(-7.4, 64.2, 0.8)]],
        patches: [[5, 48.8, 1.2, 1.2], [2.6, 48.8, 1.2, 1.2], [-3.6, 49.6, 2.2, 1.2], [13, 41, 1.4, 1.4], [13, 37.6, 1.4, 1.4], [13, 32, 1.4, 1.4], [15.6, 63.4, 1.2, 1.2], [15.6, 61.6, 1.2, 1.2]],
        sheet: [[-28.8, -39.6, 2], [29.4, -39.6, 2], [29.4, 24, 2], [-28.8, 24, 2]], paper: box(-2.8, -6.4, 3.2, -0.4), paperMaterial: 'strip_white', dots: [],
      },
    },
    lid: {
      plain: true, films: [[4, -4, 54, 56, 3], [22, 52, 12, 34, 2], [0, -58, 56, 20, 2]], leads: [], hooks: [],
      boxes: [['stiffener_steel', -9.4, 49, 41, 42, 2.98, 3.1, 8], ['foam_tape', 9, 58.9, 4, 12, 2.96, 3.04], ['sticker_black', 4, 21.6, 30, 5.4, 3.02, 3.06, 2.6], ['sticker_black', 3, -2, 12, 22, 3.02, 3.06, 4], ['strip_white', 3, 5.6, 4.4, 4.4, 3.05, 3.09], ['strip_white', 3, -5, 3, 13, 3.05, 3.09], ...[[-22, 14], [-22, 0], [-22, -13], [-22, -27], [22, 14], [22, 0], [22, -13], [22, -27], [3, -27], [3, -38]].map(([x, y]) => ['sticker_black', x, y, 5.6, 5.6, 3.02, 3.06, 2.8])],
    },
    battery: {
      foil: false, outline: box(-30.6, -53, 30.3, 24), r: 2, z: [-1.92, 2.38], belly: [-4, -14], bellyR: [16, 26], guard: [0, 23.9, 0, 40], tape: [],
      sheets: [ // black band over the electronics; clear ribbed sleeve on one side, the wide dotted orange strip A with the tab B in it on the other
        ['sticker_black', box(-29.8, 18, 29.6, 23.4), 0], ['foil_slate', [[-29.8, -52.2], [-22, -52.2], [-22, 13.4], [-26.6, 17.6], [-27.4, 21.6], [-29.8, 21.6]], 0], ...Array.from({ length: 22 }, (_, i) => ['tape_black', box(-29, -50.8 + i * 3, -23, -48.6 + i * 3).map((q) => [...q, 0.3]), 1]),
        ['glue_dots_amber', [[16.6, -52.2], [29.6, -52.2], [29.6, 21.6], [24.8, 21.6], [24.4, 18.2], [16.8, 8], [16.8, -11.4], [14.6, -16], [14.6, -28], [16.6, -33]], 1], ['tape_black', box(24, -29, 29, -0.6), 2], ['flex_amber', box(25.6, -28, 28.9, -1.4), 3], ['strip_white', box(26.4, -14.4, 28, -12.8).map((q) => [...q, 0.7]), 4],
        ...[[27.4, -34.6], [27.4, -41], [27.4, -47.4]].map(([x, y]) => ['flex_amber', box(x - 1.9, y - 2.4, x + 1.4, y + 2.4).map((q) => [...q, 0.3]), 2]), ['strip_white', box(27, 17, 28.4, 18.4).map((q) => [...q, 0.6]), 2], ['strip_white', box(20.6, -49.4, 22, -48).map((q) => [...q, 0.6]), 2],
      ],
    },
    cameras: [
      { name: 'main', x: LX, y: 59.2, w: 18.8, h: 18.4, z: [-1.8, 2.15], comb: 0, face: 'shield_can', lensR: 6.4 }, { name: 'tele', x: SX, y: 40.6, w: 12.4, h: 12.2, z: [-1.7, 1.95], comb: 0, face: 'shield_can', lensR: 5 }, { name: 'ultrawide', x: WX, y: 40.6, w: 9.4, h: 9.6, z: [-2.15, -0.72], comb: 0, face: 'port_insert', lensR: 4 },
    ],
    cameraPlate: undefined, // each camera has its own steel box here
    frontCamera: { x: 0, y: 69, w: 7.6, h: 6.6, z: [-1.65], modules: [{ name: 'camera', x: 0, y: 69, w: 6, h: 5.8, z: 1.5 }] },
    speakers: [
      { slot: 'earpiece', outline: box(5.2, 65, 12.4, 73), z: [0.75, 2], mouth: [8.8, 73.8, 6.6, 0.7], deep: [[8.8, 70.4, 6.4, 3.8, -1.85]], contacts: [], window: [8.8, 68.6, 4.6, 5.6], boxes: [['tape_red', 8.8, 72.2, 6, 0.8, 1.98, 2.1], ['flex_amber', 8.8, 65.6, 3, 1, 1.98, 2.06]], aerials: { boxes: [], rings: [], polys: [] } }, // small ear speaker with a red rubber mouth
      { // black housing over the whole bottom: a big steel plate over the loudspeaker, a steel window frame over the small board
        slot: 'loudspeaker', outline: [[-32.6, -69], [-29.2, -72.9], [28, -72.9], [32, -69], [32.4, -56], [31, -54.4], [-32.6, -54.4]], z: [1.7, 2.3], mouth: [-18.4, -73.2, 12, 1],
        window: [-14.8, -60.4, 12, 7.6], deep: [[-14.8, -59.8, 14, 9.4, -1.95]], contacts: [], print: 'NA21 E1D', label: [1, -68.4, 4.4, 4.4],
        boxes: [['stiffener_steel', -19, -62.9, 18, 13.2, 2.26, 2.36], ['stiffener_steel', -7.9, -60.4, 4.4, 8, 2.26, 2.36], ...[[8.5, -57.8, 16.6, 0.8], [8.5, -65, 16.6, 0.8], [0.6, -61.4, 0.8, 7.4], [8.5, -61.4, 0.7, 7.4], [16.4, -61.4, 0.8, 7.4], [21.6, -57.8, 9.6, 0.8], [22.2, -66, 6.4, 7.6], [24.8, -60.6, 1.4, 5]].map(([x, y, w, h]) => ['stiffener_steel', x, y, w, h, 2.26, 2.35]),
          ...[[4, -56], [10, -56], [15.4, -56], [20.4, -56], [3, -63], [11, -63], [13.8, -60]].map(([x, y]) => ['strip_white', x, y, 0.8, 0.8, 2.26, 2.32])],
        aerials: { boxes: [[14, -71.8, 14, 0.9], [-18, -71.8, 12, 0.9]], rings: [[-9.4, -68]], polys: [] },
      },
    ],
    motor: { ...I.motor, x: 7.8, y: -58.4, w: 8.4, h: 7.8, z: [-2.1, 0.4] },
    portFlex: {
      ...I.portFlex, sockets: I.portFlex.sockets.map((s) => (s.joint === 'port_low' ? { ...s, x: 8.2, n: 66 } : s)),
      board: { ...I.portFlex.board, seed: 138, outline: [[-10.8, -72.9], [28.6, -72.9], [30.4, -71], [31.2, -67], [31.2, -58.6], [29, -58], [29, -54.8], [12.7, -54.8], [12.7, -62.2], [-9, -62.2], [-9, -66], [-10.8, -67]], holes: [FOOT[0], FOOT[1], EDGE[1]].map(([x, y]) => ({ x, y, r: 0.85 })) },
    },
    leads: [ // one wide cable under the battery, narrow in the middle, with two tongues up and two tongues down
      { slot: 'port_cable', w: 22, pts: [[-2.8, 16, U - 0.03], [-2.8, -18, U - 0.03], [-2.2, -25, U - 0.03], [-0.6, -31, U - 0.03], [2.2, -36.6, U - 0.03], [6, -42, U - 0.03], [10.6, -47.6, U - 0.03]], marks: [] },
      { slot: 'port_cable', w: 11, pts: [...down(20.4), [19.6, 19, U], [15.6, 14.6, U], [9.6, 9, U], [6.4, 6, U]], marks: [] }, { slot: 'port_cable', w: 11.6, pts: [...down(-19.8), [-19.2, 19, U], [-16.6, 14.6, U], [-12, 9, U], [-9.4, 6, U]], marks: [] },
      { slot: 'port_cable', w: 9.6, pts: [[4, -42, U], [6.8, -46.4, U], [8.1, -50.4, U], [8.2, -52.4, -1.85], [8.2, -53.1, -0.9], [8.2, -53.5, 0.3], [8.2, -54, 1.05], [8.2, -55, 1.4], [8.2, -57, 1.45], [8.2, -60.4, 1.42]], marks: [] },
      { slot: 'port_cable', w: 9.4, pts: [[13.8, -42, U], [17, -46.4, U], [18.4, -50.4, U], [18.6, -52.4, -1.85], [18.6, -53.1, -0.9], [18.6, -53.5, 0.3], [18.6, -54, 1.05], [18.6, -54.8, 1.35]], marks: [] },
      wire('cable_blue', [[28.4, 61, 1.5], [28.2, 58.4, 1.82], [26.2, 52, 1.84], [24.3, 47, 1.84], [24, 43, 1.84], [25.6, 39.6, 1.84], [28.4, 35.6, 1.84], [30.2, 32, 1.6], [31.1, 29.6, 1.2], [32, 26.6, 0.7], [32.35, 22, 0.4], [32.35, -44, 0.4], [32, -49.6, 0.5], [30.2, -53.6, 0.7], [27.4, -55.2, 0.85], [25.7, -57, 0.9], [25.4, -60, 0.9], [23.6, -61.7, 0.9], [19, -61.9, 0.9], [17.4, -63.2, 0.9], [17, -65.6, 0.88]], 0.5),
      wire('flex_black', [[30.8, 35.2, 1.45], [31.6, 33, 1.45], [32.1, 30, 1.45], [32.35, 26, 1.4], [32.35, 20, 1.3], [32.35, -44, 1.3], [32.2, -48.6, 1.5], [31.4, -51.4, 2], [29.6, -54, 2.6], [28.6, -56, 2.85], [28.4, -58.6, 2.92], [28.8, -61, 2.86]], 0.6),
      wire('strip_white', [[18, 66, 1.5], [18.2, 63.6, 1.82], [18.2, 48.6, 1.86], [17.4, 45.6, 1.86], [15, 43.6, 1.86], [12, 43.2, 1.86], [8.6, 43, 1.86], [7.4, 41, 1.86], [6.4, 37, 1.86], [5, 35, 1.86], [2, 34.4, 1.86], [-6, 33.8, 1.86], [-10.6, 32.9, 1.84], [-16, 32.6, 1.7], [-22, 32.6, 1.6], [-25, 32.6, 1.45]], 0.5), // stays on the board, laid over the shields
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 5, to: 53, at: [10.2, 26, 38.4] }], fingers: [[32.6, 18, 90], [32.6, -40, 90]],
    cables: [
      ...I.cables.filter((c) => c.joint === 'screen' || c.joint === 'finger'),
      { joint: 'port', from: 'port_cable', w: 11, pts: [[20.4, 25.7, 1.55], [20.4, 26.5, 1.52]] }, { joint: 'link', from: 'port_cable', w: 11.6, pts: [[-19.8, 25.7, 1.55], [-19.8, 26.5, 1.52]] }, { joint: 'port_low', from: 'port_cable', w: 9.6, pts: [[8.2, -60.6, 1.42], [8.2, -62.6, 1.2]] }, { joint: 'link_low', from: 'port_cable', w: 9.4, pts: [[18.6, -55, 1.35], [18.6, -56.4, 1.12]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.5, round: true, material: 'cable_blue', pts: [[28.4, 61.2, 1.48], [28.4, 62, 1.35]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.6, round: true, pts: [[30.7, 35.4, 1.45], [30.4, 36, 1.35]] }, { joint: 'aerial_low', from: 'antenna_cable', w: 0.5, round: true, material: 'cable_blue', pts: [[17, -65.8, 0.88], [17, -67.2, 0.78]] },
      { joint: 'aerial_3', from: 'antenna_cable', w: 0.5, round: true, material: 'strip_white', pts: [[-25.2, 32.6, 1.44], [-26, 32.6, 1.35]] }, { joint: 'aerial_4', from: 'antenna_cable', w: 0.5, round: true, material: 'strip_white', pts: [[18, 66.2, 1.48], [18, 66.8, 1.35]] },
      { joint: 'battery', w: 3.6, pts: [[-26, 21.2, 2.5], [-12, 21.2, 2.5], [-8.6, 21.6, 2.5], [-7, 22.8, 2.42], [-6.6, 24.4, 2.05], [-6.5, 25.6, 1.62]] }, { joint: 'battery_2', from: 'battery', w: 3.6, pts: [[24, 21.2, 2.5], [16.4, 21.2, 2.5], [13.4, 21.6, 2.5], [11.8, 22.8, 2.42], [11.4, 24.4, 2.05], [11.3, 25.6, 1.62]] },
      { joint: 'flash', from: 'coil', w: 2.4, pts: [[-5.4, 49.6, 2.52], [-6.6, 48.4, 2.52], [-7.2, 45, 2.52], [-7.4, 36, 2.52], [-9, 32.8, 2.52], [-12, 31.2, 2.5], [-15, 30.9, 2.35], [-16.4, 30.9, 1.95], [-17.2, 30.9, 1.65]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-33.4, 51.4, 0], [-33, 51.4, 0.9], [-32.4, 51.4, 1.45], [-31.6, 51.4, 1.6]] },
      { joint: 'front_camera', w: 4.6, material: 'phone_copper', pts: [[1.6, 65.8, 0.3], [1.6, 65.2, 1], [1.6, 64, 1.42], [1.6, 62.6, 1.52]] },
      { joint: 'camera_main', w: 8, material: 'phone_copper', pts: [[-8.4, 57.8, 0.9], [-7.6, 57.8, 1.4], [-6.4, 57.8, 1.52]] }, { joint: 'camera_tele', w: 7, material: 'flex_amber', pts: [[-23.8, 39.4, 0.9], [-24.6, 39.4, 1.4], [-25.8, 39.4, 1.52]] }, { joint: 'camera_wide', w: 5, material: 'flex_amber', pts: [[-5.1, 40.4, 1.1], [-6, 40.4, 1.45], [-7, 40.4, 1.52]] },
    ],
    covers: [
      { slot: 'coil', z: 3, t: 0.05, film: true, material: 'sticker_black', outline: [[-17.6, -21, 1], [-16.8, -50, 1], [-21.6, -51, 1], [-22, -64, 1], [-4.4, -64, 1], [-6.6, -50, 1], [-1, -48, 1], [-1, -23.6, 1]], sheets: [['foil_slate', [[-20.8, -50.6, 0.6], [-6.8, -50.6, 0.6], [-1.8, -47.4, 0.6], [-1.8, -40, 0.6], [-16.4, -41, 0.6]], 3.04, 3.07]] }, // long loose heat film from the coil down over the loudspeaker
      { // narrow aerial board lying on the loudspeaker cover, at the end of the black wire
        slot: 'sensor_cover', z: 2.36, t: 0.25, material: 'pcb_black', outline: [[26, -71], [27, -72.2], [29.4, -71.8], [31.6, -65], [32.3, -58], [32.3, -55], [28.9, -54.8], [28.2, -58], [26.6, -66]].map((q) => [...q, 0.5]),
        boxes: [['nickel_can', 29.2, -61.4, 1.8, 1.8, 2.6, 2.8], ['tape_black', 29.4, -65, 3, 4, 2.6, 2.72], ['contact_gold', 30.6, -58.6, 1, 1.4, 2.6, 2.7]],
      },
    ],
    screws: [...screws('coil', 'coil', COVER, 4, 2.35, { post: false }), ...screws('board', 'board', [[-30.2, 56]], 2.8, top, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 3.4, 2.31, { under: 0.7, post: false }), ...screws('sensor_cover', 'sensor_cover', EDGE, 3.6, 2.61, { post: false })],
    screen: { ...I.screen, z: 2.6 },
    order: {
      parts: {
        ...I.order.parts, coil: { under: glass }, sensor_cover: { under: glass }, port_cable: { under: [...loose, 'battery'], bond: ['tape', 1] }, antenna_cable: { under: loose, bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, loudspeaker: { under: [...glass, 'sensor_cover'] }, vibration_motor: { under: [...foot, 'port'], bond: ['tape', 1] }, port: { under: foot }, rear_camera: { under: open, bond: ['tape', 1] },
      },
      joints: { ...I.order.joints, screen: foot, finger: foot, port_low: foot, link_low: foot, aerial_low: foot, camera_main: open },
    },
    simReader: { ...I.simReader, x: 17.6 },
  },

  board: {
    seed: 137, z: [top, LOW], colour: 'black',
    outline: [[-30.4, 24.8], [29.8, 24.8], [29.8, 27.8], [31.7, 27.8], [31.7, 66.6], [26, 72.1], [12.6, 72.1], [12.6, 68.2], [5.2, 68.2], [5.2, 64.4], [-4.4, 64.4], [-4.4, 72.3], [-26.9, 72.3], [-32, 67.4], [-32, 46.6], [-30.4, 44.8]],
    openings: [box(-28.6, 48.3, -8.6, 68.6), box(-25.7, 33.8, -11.4, 46.7)],
    holes: [...COVER, [-30.2, 56]].map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'port', x: 20.4, y: 27.6, n: 62 }, { joint: 'link', x: -19.8, y: 27.4, n: 66 }, { joint: 'battery', x: -6.5, y: 27.6, n: 14, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: 11.3, y: 27.6, n: 12, W: 2.6, pitch: 0.5 },
      { joint: 'camera_main', x: -4.4, y: 57.8, n: 44, a: 90 }, { joint: 'camera_tele', x: -28, y: 39.4, n: 44, a: 90 }, { joint: 'camera_wide', x: -9, y: 40.4, n: 30, a: 90 }, { joint: 'front_camera', x: 1.6, y: 60.4, n: 26 }, { joint: 'flash', x: -20.8, y: 30.9, n: 26 }, { joint: 'buttons_right', x: -30.2, y: 51.4, n: 8, W: 1.6, a: 90 },
      { joint: 'aerial_1', ...coax, x: 28.4, y: 63.2, tail: -90 }, { joint: 'aerial_2', ...coax, x: 30, y: 37.4, tail: -70 }, { joint: 'aerial_3', ...coax, x: -27.2, y: 32.6, tail: 0 }, { joint: 'aerial_4', ...coax, x: 18, y: 68, tail: -90 },
    ],
    faces: {
      front: { // back of the board: a big shield with a dotted steel sheet over the power chips, two more above it, a gold pad where the wide camera rests
        density: 0.9,
        chips: [
          { ...chip('power', 21.6, 40.8, 5.4, 5.4, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 22.6, 34, 5.2, 4.6, 'PMX65Q'), chip('power3', -4, 33, 4.4, 3, 'PM616'), { ...chip('charge', 10.4, 38.6, 6, 5.4, 'SCP77 2003'), slot: 'charge_chip' }, chip('charge2', 14.4, 47.4, 4.6, 5, 'SCP77 2003'), chip('wireless', 8, 32.8, 4.4, 3, 'WPR5936'), chip('codec2', 15.6, 33, 4, 3, 'DSP843'),
          chip('radio_power', 3.4, 50.8, 5, 5, 'PM616'), chip('front_end', 15.4, 57, 5, 5, 'FEM8245', 0.8), chip('front_end2', 22.6, 60.4, 4, 4, 'FEM5844', 0.7), chip('sound', 21.4, 67, 2.3, 2.4, 'AMP537', 0.6), chip('sound2', 24.2, 67, 2, 2.4, 'AMP537', 0.6), chip('nfc_amp', 24.6, 70.4, 1.4, 1.2, 'AMP537', 0.5), chip('switch', 29.6, 44, 1.2, 1.6, 'PM616', 0.5), chip('gate', -24.4, 31.6, 0.8, 0.8, 'PM946', 0.45), chip('gyro', 30.4, 60, 1.6, 1.4, 'STC1A3', 0.8), chip('guard', 2.6, 62.8, 1, 0.8, 'PM946', 0.45),
          { id: 'wide_pad', x: -0.6, y: 40.2, w: 9.2, h: 8.2, t: 0.1, finish: 'contact_gold', dot: false, balls: false }, { id: 'pad2', x: 7, y: 63, w: 2.6, h: 4.4, t: 0.1, finish: 'contact_gold', dot: false, balls: false }, { id: 'hall', x: 23.2, y: 69.8, w: 1.4, h: 1.6, t: 0.9, finish: 'strip_white', dot: false }, tin('code', 24, 50.8, 2.6, 2, 0.6), tin('code2', 27.4, 50.8, 2.4, 2, 0.6), { id: 'light', x: 29.7, y: 41, w: 1.4, h: 1.2, t: 0.9, finish: 'strip_white', dot: false }, { id: 'filter', x: 26.2, y: 67.6, w: 1.2, h: 2, t: 0.7, finish: 'contact_gold', dot: false },
          ...[[16.6, 71], [19.6, 71], [-3.6, 26.8], [5.4, 26.8]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.6, 1.3)), ...[[31, 64.4], [31, 57.4], [31, 53.2], [-31.2, 59.2], [-30.8, 53.6], [-6.8, 51.6], [-6.8, 50]].map(([x, y], i) => gold(`spring${i + 4}`, x, y, 1.1, 1.3)), ...[[-1.6, 29], [4.8, 29], [29.8, 30.6], [29.8, 32.6]].map(([x, y], i) => ({ ...gold(`dot${i}`, x, y, 0.9, 0.9, 0.2), balls: false })),
          ...[[-24.6, 70.4], [-18, 71], [-29.7, 59.4], [15, 70.2], [29.6, 55.4], [30.2, 49.6]].map(([x, y], i) => gold(`coax_spare${i}`, x, y, 1.2, 1.2, 0.6)),
        ],
        coils: [{ x: -21, y: 70.6, w: 1, h: 1.4 }, { x: 11, y: 66.4, w: 1.4, h: 0.9 }, { x: -5.6, y: 47.8, w: 0.9, h: 1.6 }, { x: -16.4, y: 30, w: 1, h: 1 }],
        cans: [
          can({ id: 'power', t: 0.9, pits: [[-17.6, -7.9], [-17.4, -10]], films: [['steel_dots', [[-5, 30.6], [28, 30.6], [28, 47.6], [23.6, 47.8], [18.6, 51.6], [12.8, 51.6], [12.8, 42], [6.2, 41.4], [6.2, 35], [-5, 35]]], ['sticker_black', [[6.4, 42.4, 0.3], [12.4, 42.8, 0.3], [12.4, 44.6, 0.3], [6.4, 43.8, 0.3]]], ['sticker_black', box(15.9, 44.9, 18.7, 48.4).map((q) => [...q, 0.3]), 0.06], ['sticker_black', box(24.4, 43.8, 26.9, 47.3).map((q) => [...q, 0.3]), 0.06], ['stiffener_steel', box(19.4, 31.4, 27, 36).map((q) => [...q, 0.6]), 0.06]] },
            [[-10, 29.9], [28.6, 29.9], [28.6, 48.4], [24.2, 48.6], [19.2, 52.3], [12.1, 52.3], [12.1, 45], [5.4, 44.4], [5.4, 35.7], [-10, 35.7]]),
          can({ id: 'middle', t: 0.9, pits: [[-5.8, -4.4]] }, [[-4.2, 45.6], [11, 45.8], [11, 52.4], [7.6, 52.6], [7.2, 57.6], [-1.6, 57.6], [-2, 54.4], [-4.2, 52.2]]), can({ id: 'radio', t: 0.9, pits: [[2.9, 2.8], [2.8, -2.6], [7.4, -4.4], [-3, 3.2]] }, [[8.4, 53.3], [27.4, 53.3], [27.6, 58.6], [26, 60], [26, 65.2], [17.4, 65.2], [16.2, 64.6], [12, 64.6], [11.6, 59], [8.4, 57.8]]),
          can({ id: 'top', t: 1.2, pits: [] }, box(-14.3, 69.4, -9.9, 71.9)), can({ id: 'corner', t: 1.2, pits: [] }, box(-31.5, 61.4, -29, 64.9)), can({ id: 'small', t: 1, pits: [[0.6, 0]] }, box(-7.8, 64.6, -4.9, 67.2)),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage and power chips under one big shield with three arms, copper sheet and grey paste on it
        density: 0.85,
        chips: [
          chip('processor', 9, 38.4, 14, 13, 'QUORK SD8G3', 0.5), { ...chip('ram', 9, 38.4, 13.4, 12.4, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 22.8, y: 41.4, w: 11.5, h: 11, t: 0.95 }, chip('power4', -5.4, 40.4, 4.6, 4.6, 'PMX65Q'), chip('power5', -4.2, 33.6, 4, 3.4, 'PM616'), chip('screen_power', 22, 31.6, 4, 2.8, 'DPS657'), chip('codec', 9.6, 48.4, 5, 2.4, 'DSP843'),
          chip('transceiver', 12, 57.4, 6, 6, 'TRX735', 0.7), chip('radio_power2', 0, 58, 5, 5, 'PMX65Q', 0.7), chip('wifi', 25.4, 55, 5, 4.6, 'MGW1232', 0.7), chip('front_end3', 25.4, 64.2, 4, 3, 'FEM5844'), chip('front_end4', -1, 51.4, 4.4, 4, 'FEM8245'), chip('sound3', -9.8, 28.6, 2, 3, 'AMP537'), chip('sound4', -21, 29, 4, 3, 'AMP537'), chip('nfc', -15, 29, 2.6, 2.6, 'NFC210'),
          chip('gate1', 6.8, 66.6, 1.6, 1.6, 'PM946', 0.5), chip('amp', 17, 70.4, 2, 1.8, 'AMP537', 0.6), chip('amp2', 20.6, 69.6, 1.6, 1.2, 'AMP537', 0.6), { id: 'light', x: 30.4, y: 43.4, w: 1.6, h: 1.4, t: 0.9, finish: 'strip_white', dot: false }, chip('gate2', 30.6, 36.8, 1.2, 1.2, 'PM946', 0.5), chip('gate3', 30.6, 52.6, 1.1, 1.8, 'PM946', 0.5), { id: 'switch_block', x: -28.2, y: 34.4, w: 3, h: 4.6, t: 0.9, finish: 'port_insert', dot: false }, { id: 'filter2', x: -30.6, y: 49, w: 1.4, h: 1.8, t: 0.7, finish: 'contact_gold', dot: false },
          ...[[-28, 69.6], [-23, 71.2], [-23.4, 69.6], [9.6, 67.2], [19.2, 71.2], [22.6, 71.2], [26.6, 70]].map(([x, y], i) => gold(`rim${i}`, x, y, 1.6, 1.1, 0.9)), ...[[-31, 52.4], [31, 64], [31, 61], [31, 55.4], [30.6, 39.6]].map(([x, y], i) => gold(`rim${i + 7}`, x, y, 0.9, 1.5, 0.9)), ...[66.4, 64.8, 62.6, 61, 59.4, 57.8].map((y, i) => gold(`strip${i}`, -6.5, y, 1.6, 0.9, 0.9)),
        ],
        coils: [{ x: -9.4, y: 71.2, w: 0.9, h: 1.2 }, { x: -29.6, y: 29.6, w: 0.9, h: 1.2 }, { x: 14.6, y: 71, w: 1, h: 1.4 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[2.1, 16.4], [-18.2, 12.4], [19.6, -3.4], [7.5, 13.2], [-11.9, 19.6], [-12.5, 16.6]], films: [['phone_copper', [[5.4, 26.2], [24.6, 26.2], [25.6, 28.4], [27.6, 29.4], [30.4, 29.4], [30.4, 34.4], [28, 35.6], [28, 56.2], [21.2, 56.2], [20.2, 54.2], [20.2, 49.6], [17, 49.6], [17, 55.4], [19.6, 59.2], [19.6, 67.4], [16.8, 67.4], [16.4, 64.4], [10, 64.2], [7.2, 61.4], [7.2, 49.6], [4.2, 49.6], [4.2, 53], [-6.6, 53], [-6.6, 45.6], [-8.6, 43.4], [-10.2, 43.2], [-10.2, 33.8], [-6.8, 33.8], [-6.8, 30.6], [-1, 30.6], [0.6, 29.6], [3.6, 29.6], [5.4, 28]]],
            ['graphite_sheet', [[2.4, 38], [5.4, 38.2], [7, 42], [14.4, 43.6], [15.6, 45], [13, 46.6], [9, 45.2], [5, 46.2], [2.8, 44]], 0.06], ['graphite_sheet', [[3.4, 32.6], [6, 30.6], [9.6, 30.4], [13.4, 30.2], [13, 32.4], [9.2, 31.4], [4.4, 33.4], [3.8, 37], [2.6, 37]].map((q) => [...q, 0.4]), 0.06], ['graphite_sheet', [[11.6, 34.6], [14.6, 33.6], [15.8, 37], [15.4, 41], [13.4, 40.6], [14, 37.4]].map((q) => [...q, 0.5]), 0.06], ['graphite_sheet', round(-4.9, 40.4, 2.1), 0.06], ['graphite_sheet', round(-3.6, 33, 1.7), 0.06]] },
            [[4.6, 25.4], [25.2, 25.4], [26, 27.6], [28, 28.6], [31.2, 28.6], [31.2, 35], [28.8, 36.2], [28.8, 48.8], [30.2, 50], [30.2, 59.6], [29.4, 60.4], [24, 60.4], [21.4, 57.6], [19.4, 54.6], [19.4, 50.4], [17.8, 50.4], [17.8, 55.2], [20.6, 59.4], [23.6, 61.8], [28.8, 61.8], [28.8, 63.8], [26, 66], [24, 68.2], [16, 68.2], [15.8, 65.2], [12, 65], [6.4, 63.6], [6.4, 50.6], [5, 50.6], [5, 62.6], [3.8, 63.6], [-3.6, 63.6], [-4.8, 62.4], [-4.8, 57], [-7.4, 56.6], [-7.4, 45.8], [-9, 44.2], [-11, 44], [-11, 33], [-7.6, 33], [-7.6, 29.8], [-1.4, 29.8], [0.2, 28.8], [3.2, 28.8], [4.6, 27.4]], true),
          can({ id: 'low', t: 1.35, pits: [] }, [[-11.4, 25.6], [-2.2, 25.6], [-2.2, 28.8], [-8.4, 28.8], [-8.4, 32.2], [-11.4, 32.2]], true), can({ id: 'low2', t: 1.35, pits: [[2.1, 1.2], [2.1, -1.2], [-0.9, -2], [-4.7, 1.8]] }, [[-24.4, 25.6], [-12.4, 25.6], [-12.4, 32.4], [-25.6, 32.4], [-25.6, 29.4], [-24.6, 28]], true),
          can({ id: 'corner', t: 1.35, pits: [[0.1, -0.9]] }, box(-31.6, 57.8, -29, 64.2), true), can({ id: 'corner2', t: 1.35, pits: [[0, -0.6]] }, box(-29.8, 38, -26.4, 44), true), can({ id: 'top', t: 1.35, pits: [[-0.9, 0.3]] }, box(-20, 69.2, -15, 71.8), true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-6.5, 29.4, 4, 0.8], [29.8, 34.6, 1.4, 1], [-6.6, 53.4, 1, 1.4]], short: { side: 'front', x: -7, y: 48.6 }, scrape: [-6, 62, 60, 4],
  },
};
