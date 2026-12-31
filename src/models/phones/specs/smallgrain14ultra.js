// Smallgrain 14 Ultra (names.companies.smallgrain.devices.smallgrain14ultra): big camera phone with a soft leather-like back that swells up round a camera island built like a real
// lens: a wide silver disc, a thin gold ring and a ribbed black ring under the round glass. Inside: two deep cameras stand in windows of the board, the wide one and the folded zoom
// share a steel frame on top of it. The charge port has a small board of its own beside the one with the card reader; one wide cable under the battery feeds both.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back). Millimetres. Measured in repair-guide photos.
import { can } from './milkyway22.js';
import { LETTERS } from './smallgrain12.js';
import { spec as base } from './smallgrain13ultra.js';
import { screws } from './milkyway21.js';
const top = 0.6, LOW = -0.1, PORT = 0.05, U = -2.47, F = 2.84, CX = 1.2, CY = 43.6, MX = -11.1, TX = 12.2, WX = -15, ZX = 17.6, I = base.inside;
const GREEN = [[-12.2, 72.2], [3.1, 63.6], [3, 46.6], [-27, 43.2], [-26.7, 27.5], [-6.8, 20.4], [28.9, 20.6]], PALE = [[-28.4, 72], [28.6, 72.6], [27.1, 41.6]], EARS = [[-6.7, -74.4], [6.7, -74.4]], BLACK = [[-29.6, -59.8], [-29.3, -74.6], [-4.8, -59], ...EARS], SILVER = [[12.3, -59.1], [29, -59.6], [29, -74.4]], CLAMP = [[12.1, -67.7]];
const ccw = (o) => (o.reduce((s, [x, y], i) => { const [u, v] = o.at(i - 1); return s + u * y - x * v; }, 0) > 0 ? o : o.toReversed()), box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], r = (o, k) => ccw(o).map((q) => [...q, k]), round = (x, y, R) => box(x - R, y - R, x + R, y + R).map((q) => [...q, R * 0.98]);
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false }), part = (id, x, y, w, h, t, finish) => ({ id, x, y, w, h, t, finish, dot: false, balls: false });
const glass = ['back_glass'], open = [...glass, 'coil'], foot = [...glass, 'loudspeaker'], loose = [...open, 'loudspeaker'], coax = { n: 6, W: 2, coax: true };
const down = (x) => [[x, 19.5, 1.55], [x, 18.9, 1.45], [x, 18.4, 0.8], [x, 18.15, -0.4], [x, 17.9, -1.7], [x, 16, U]], up = (x) => [[x, -54.2, U + 0.15], [x, -54.95, -1.3], [x, -55.35, 0.1], [x, -55.8, 0.95]]; // tongues of the wide cable: over the end of the main board, and up at the bottom of the battery
const arc = (a, b, R, x, y) => Array.from({ length: 13 }, (_, i) => { const t = (a + (b - a) * i / 12) * Math.PI / 180; return [x + R * Math.cos(t), y + R * Math.sin(t), 0.6]; });

export const spec = {
  ...base, id: 'smallgrain14ultra',
  size: { w: 75.3, h: 161.4, d: 9.2 }, corner: { r: 9, ramp: 0.3 }, glassIn: 3.8,
  frame: { ...base.frame, flat: 2.6, lip: 3.9, shelf: 3.3 }, front: { ...base.front, cut: { ...base.front.cut, y: 73.6 } },
  back: { material: 'phone_smallgrain14ultra_back', curve: 1.6, dome: { r: 30.9, reach: 14, high: 2.2 } }, screenMaterial: 'phone_smallgrain14ultra_screen', batteryMaterial: 'phone_smallgrain14ultra_battery', boardMaterial: 'phone_smallgrain14ultra_board',
  camera: { // from the back upwards: silver disc, gold ring, ribbed black ring, round glass
    ...base.camera, x: CX, y: CY, w: 55, h: 55, r: 27.5, high: 6.9, soft: 0.6, knurl: [27.4, -2.3, -0.7], strokes: LETTERS(CX - 0.6, 0.6, 1.25),
    pills: [[CX, 0, 61, 61, 30.5, 'lens_ring', -3.35, -4.9], [CX + 1e-3, 0, 56.6, 56.6, 28.3, 'contact_gold', -2.45, -3.4], [0.4, -18, 2.7, 2.7, 1.35, 'flash_lens', 0.03], [4.4, -18, 2.7, 2.7, 1.35, 'flash_lens', 0.03], [2.4, -23.8, 1.1, 1.1, 0.55, 'speaker_mesh', 0.03]],
    lenses: [{ name: 'main', x: MX + 0.6, y: 12.6, r: 6.6, rise: -0.75 }, { name: 'tele', x: TX + 0.4, y: 12.4, r: 6.6, rise: -0.75 }, { name: 'ultrawide', x: WX, y: -7.4, r: 6.6, rise: -0.75 }, { name: 'zoom', x: ZX, y: -7.4, r: 6.6, window: [6, 7], rise: -0.75 }],
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 28.3, len: 20.6, w: 1.9 }, { name: 'button_power', side: 'right', y: 8, len: 9.9, w: 1.9 }],
    bands: { top: [-20.4, 20.4], left: [-46, 46.6], bottom: [-7.6, 8.2], right: [-46, 46.6] },
  },
  variants: [
    { id: 'ram12gb256', gb: 256, ram: { gb: 12, print: 'RIMECO LP5X 12GB' }, storage: { print: 'STASHA NV-256G' }, priceTimes: 1 }, { id: 'ram16gb512', gb: 512, ram: { gb: 16, print: 'RIMECO LP5 16GB' }, storage: { print: 'RIMECO NV-512G' }, priceTimes: 1.08 }, { id: 'ram16gb1tb', gb: 1024, ram: { gb: 16, print: 'RIMECO LP5 16GB' }, storage: { print: 'RIMECO NV-1T' }, priceTimes: 1.2 },
  ],
  colours: { black: { back: '#232426', bump: '#0d0e10', metal: '#2e2f33', band: '#1f2023' }, white: { back: '#ecebe7', bump: '#0f1012', metal: '#d2d3d4', band: '#b3b5b7' }, blue: { back: '#3f5878', bump: '#0d0e10', metal: '#5d6f86', band: '#4a5a6e' }, titanium: { back: '#8d8a86', bump: '#0d0e10', metal: '#a09b94', band: '#837f79' } },

  inside: {
    ...I, z: { plate: [-2.85, -2.61], top: 2.55 }, plateMaterial: 'port_insert',
    plateHoles: [[0, 73.6, 7, 5.4], [33.9, -67, 1.2, 9.6, 0.5], [-9.4, -65.4, 1.3, 4.4, 0.6]], ribs: [[-20, -55.9, 18, 0.4, 1]],
    floor: [ // black frame with two steel pockets for the deep cameras; dotted glue sheets on both sides of a pressed steel heat plate under the battery
      ['stiffener_steel', r(box(-23.4, 44.8, 0.9, 67.8), 0.8)], ['alu_inner', r(box(-22, 46, -0.4, 65.6), 0.8), 0.04], ['stiffener_steel', r(box(4.4, 48.2, 19.2, 63.2), 0.8)], ['alu_inner', r(box(5.4, 49.2, 18.2, 61.6), 0.8), 0.04],
      ['foam_tape', r([[3, 41], [19.8, 41], [19.8, 23.4], [18, 23.4], [18, 39.6], [3, 39.6]], 0.4)], ['foam_tape', r([[-16.4, 41.4], [1.4, 41.4], [1.4, 39.8], [-14.4, 39.8], [-14.4, 34.4], [-9.4, 34.4], [-6.4, 30], [-6.4, 24.6], [-8, 24.6], [-8, 29.6], [-10.2, 33], [-16.4, 33]], 0.4)],
      ['graphite_sheet', r(box(4.4, 28, 16.6, 38.6), 0.6)], ['strip_white', r([[-8.4, 31.6], [-5.2, 31.6], [-5.2, 24.8], [2, 24.8], [2, 38.6], [-8.4, 38.6]], 0.4)], ['stiffener_steel', r([[-20.4, 20.4], [-9.6, 20.4], [-9.6, 26], [-11, 28], [-11, 31], [-13, 32], [-18.4, 32], [-20.4, 29.6]], 1)], ['stiffener_steel', r(box(2.8, 20.4, 9, 24), 1)],
      ['graphite_sheet', r(box(21, 58.8, 28, 65.4), 1)], ['strip_white', r(box(21, 51.2, 28, 57.6), 0.5)], ['strip_white', r(box(-26.4, 34.6, -20.4, 40.6), 0.4)], ['foil_slate', r(box(23.8, 25, 29, 33.4), 0.6)], ['flex_amber', r(box(8.4, 65.8, 17, 68.6), 0.6)], ...[[-27.4, 56], [-27.4, 50], [21.6, 65.9], [2.9, 53]].map(([x, y]) => ['tape_red', r(box(x - 0.7, y - 1.6, x + 0.7, y + 1.4), 0.4)]),
      ...[74.6, 54, 47.6, 41.6, 36, 27.4].map((y) => ['contact_gold', r(box(-31.6, y - 0.9, -30.1, y + 0.9), 0.4)]), ['tape_red', r(box(4.2, 70, 8.6, 74), 0.8)], ['sensor_window', r(box(5.3, 71, 7.5, 73), 0.6), 0.04], ['flex_black', r(box(9.2, 69.8, 14, 73.8), 0.5)], ['contact_gold', r(box(12.4, 70.2, 13.4, 71.8), 0.3), 0.04],
      ['glue_dots_grey', r([[-30, -54.4], [-4.4, -54.4], [-4.4, -46], [-10, -31.6], [-20.8, -31], [-21.4, 9.4], [-30, 10]], 0.8)], ['glue_dots_grey', r([[17, -32], [21, -30], [21.4, 9.4], [30.4, 10.6], [30.4, -54], [27.4, -54], [27.4, -49.6], [22.8, -48.8]], 0.8)], ['strip_white', r([[-27.6, 11.4], [-22.6, 11.4], [-23.8, 16.8], [-27.6, 16.8]], 0.3)], ['strip_white', r([[22.4, 11.8], [27.4, 11.8], [27.4, 16.8], [23.6, 16.8]], 0.3)],
      ['stiffener_steel', r([[-20.2, -29.4], [-11, -30.2], [16.4, -30.2], [20.2, -28.6], [20.2, 16.8], [-20.2, 16.8]], 1.4)], ['foam_tape', r(box(-18.6, -28, -10.8, 4), 0.6), 0.03], ['foam_tape', r(box(14.8, -27, 17.8, 5), 0.6), 0.03], ['sticker_black', r([[-5.8, -32], [15.6, -32], [21.8, -49.6], [26, -50], [26, -54.4], [-3.4, -54.4], [-3.4, -46]], 0.6)],
      ['phone_copper', r(box(-27.6, -58.4, -8, -57.2), 0.5)], ['strip_white', r(box(17, -72.6, 20.4, -69.4), 1.6)], ['strip_white', r(box(13.4, -71.6, 15.4, -68.8), 0.3)], ['contact_gold', r(box(-12.2, -76.6, -10.6, -73.4), 0.3)],
    ],
    coil: {
      x: -1.4, y: -17.4, r: 24.4, bracket: { // black cover of the board, open round the cameras, with the coil sheet
        z: 2.22, sheetZ: 3.36, plateMaterial: 'port_insert', filmMaterial: 'stiffener_steel', springs: [[27.4, 44.6], [23.4, 70]],
        plates: [[[-30.4, 18.8], [31, 18.8], [31.4, 20], [31.4, 30.4], [25.8, 30.4], [25.8, 28.2], [-23.8, 28.2], [-23.8, 68.8], [1.4, 68.8], [1.4, 45.2], [25.2, 45.2], [25.2, 40.2], [29.4, 40.2], [30.2, 42], [30.2, 50], [29, 57], [29.8, 63.6], [31.4, 64.6], [31.4, 73], [28, 76.8], [-27.6, 76.8], [-30.8, 73.4], [-30.4, 60]]],
        cuts: [box(4.8, 47.9, 19.7, 63.4), box(22.8, 47.2, 28.8, 50.2)],
        films: [[[-28.4, 63], [-26.4, 63], [-26.4, 67.6], [-24.4, 69.4], [-24.4, 70.2], [-28.4, 70.2]], box(-26.4, 45.8, -24.6, 48.4), box(-7.4, 70, 1.8, 71.6), box(26.6, 22.6, 31, 28.6), box(11.6, 74.4, 24, 76.2), box(26.2, 74, 27.6, 75.6), box(-2.6, 19.4, 7.8, 20.8)].map((o) => r(o, 0.3)),
        labels: [['sticker_black', r([[-3.6, 74.6], [3.6, 73.4], [5.6, 65.6], [9.6, 65.6], [12, 71], [24, 72.4], [30, 65.4], [30, 70.4], [25.6, 73.6], [8, 74.8], [-3.6, 76]], 0.5)], ['strip_white', r(box(-27.4, 50.4, -24.6, 54.4), 0.2)], ['foil_slate', r(box(-29.6, 30.4, -25.6, 40), 0.5)], ['cable_blue', round(23, 52, 1.2)], ['tape_black', r(box(-17.6, 73.8, -9.4, 75.8), 0.3)], ['strip_white', r(box(-26.6, 22.6, -17.6, 23.6), 0.2)]],
        patches: [[-9, 72.2, 1.4, 1.4], [-6.6, 72.6, 1.2, 1.2], [-28, 66.6, 1.2, 1.2], [28.8, 25, 1.4, 1.4], [28.8, 27.4, 1.4, 1.4]],
        sheet: ccw([[-26.6, 18.6, 1], [-26.6, 1.6, 1], [-29.4, -7, 2], ...arc(180, 250, 28.4, -1.4, -17.4), [-2.4, -47.6, 1], [0, -52, 1], [0.2, -69.4, 0.6], [8.8, -69.4, 0.6], [9, -52, 1], [12.6, -46.4, 1], ...arc(306, 372, 28.4, -1.4, -17.4), [24, 2.4, 2], [20.4, 9.4, 2], [20.4, 18.6, 1]]),
        paper: box(-3, -18, 3, -12), paperMaterial: 'strip_white', dots: [[-14, 8.8, 1.2]], rings: [[-1.4, -17.4, 25, 0.7], [-1.4, -17.4, 12.6, 0.6]],
      },
    },
    lid: { plain: true, films: [[-1, -10, 50, 50, 3], [0, -62, 60, 20, 2]], leads: [], hooks: [], boxes: [['stiffener_steel', CX, CY, 57, 57, 3.5, 3.62, 28.4], ['strip_white', 0, -12, 6, 6, 3.5, 3.56], ['foam_tape', 2, 14, 40, 4, 3.48, 3.6], ['foam_tape', 4, -62, 30, 12, 3.48, 3.6]] },
    battery: {
      foil: false, outline: box(-30.4, -54.8, 30.8, 17.9), r: 2, z: [-2.38, 2.6], belly: [0, -18], bellyR: [19, 30], guard: [0, 17.8, 0, 40], tape: [],
      sheets: [ // black band over the electronics, two white straps over it, a folded black edge at the bottom
        ['sticker_black', r(box(-29.4, 12.6, 29.8, 17.4), 0.8), 0], ['strip_white', r([[-22.8, 10.6], [-3.4, 9.8], [-3.4, 14.8], [-6, 17.6], [-22.8, 17.6]], 0.4), 1], ['strip_white', r([[1, 10.8], [20.6, 10.8], [20.6, 17.6], [1.8, 17.6], [0.6, 15.6]], 0.4), 1], ['tape_black', r(box(-29.4, -54, 29.8, -51), 0.4), 0], ['foil_slate', r(box(-29.6, -48, -28.4, 9), 0.4), 0],
      ],
    },
    cameras: [
      { name: 'main', x: MX, y: 56.4, w: 23, h: 22, z: [-3.2, 2.5], comb: 0, face: 'shield_can', lensR: 8.4 }, { name: 'tele', x: TX, y: 55.6, w: 14.2, h: 14.8, z: [-3.2, 2.5], comb: 0, face: 'shield_can', lensR: 5.8 },
      { name: 'ultrawide', x: WX, y: 36.4, w: 13, h: 13.6, z: [-3.2, -1.8], comb: 0, face: 'shield_can', lensR: 5.8 }, { name: 'zoom', x: 8.3, y: 36.7, w: 30.4, h: 14.4, z: [-3.2, -1.8], comb: 0, face: 'shield_can', fold: [9.3, 0, 8.6, 11.4] },
    ],
    cameraPlate: [{ square: true, z: 3.15, material: 'stiffener_steel', outline: r([[-23, 28.8], [24.4, 28.8], [24.4, 44.4], [-7, 44.4], [-8, 44], [-23, 44]], 0.6), field: [-7.7, 36.6, 0.8, 10], marks: [['flex_amber', -20.6, 56.4, 1.1, 4.4, 0.2], ['flex_amber', -20.4, 60.6, 0.7, 4, 0.2], ['flex_amber', -1.4, 50, 1.2, 3.4, 0.2], ['flex_amber', -15, 66, 6, 0.7, 0.2], ['foil_slate', 8.6, 36.6, 1.4, 7, 0.17]] }],
    frontCamera: { x: 0, y: 73.6, w: 7.6, h: 6.6, z: [-1.95], modules: [{ name: 'camera', x: 0, y: 73.6, w: 6, h: 5.6, z: 1.6 }] },
    speakers: [
      { // flat ear speaker on the board with a black foil over it; its mouth is a grey rubber channel beside the front camera
        slot: 'earpiece', outline: [[4.4, 72.4], [14.2, 72.4], [14.2, 67.6], [24.2, 67.6], [24.2, 76.6], [4.4, 76.6]], z: [1.2, 2.1], mouth: [9.4, 77.6, 9.2, 0.7], deep: [[9.4, 75.3, 9, 2.3, -1.8]], contacts: [], window: [19.2, 71.2, 8, 5.4], boxes: [['stiffener_steel', 19.2, 71.2, 5, 3.4, 2.06, 2.14], ['foil_slate', 9.4, 75.2, 8.6, 1.6, 2.06, 2.14], ['flex_amber', 8.6, 73.4, 5, 0.7, 1.4, 1.6]], aerials: { boxes: [], rings: [], polys: [] },
      },
      { // black housing over the whole bottom; a hole shows the round plug of the white aerial wire
        slot: 'loudspeaker', outline: [[-31, -73], [-28.4, -76.6], [29.6, -76.6], [31, -75], [31, -57.2], [-31, -57.2]], z: [1.66, 2.26], mouth: [-20, -77.6, 12.4, 1], window: [-18.6, -63.6, 12, 8], deep: [[-18.6, -63.2, 15.6, 10.4, -2.2], [-20, -73.6, 11.6, 4, -2.2]], contacts: [], through: [[12, -63.5, 5.4, 4.6]], print: 'NA21 E1D', label: [17.4, -60.4, 4, 4],
        boxes: [['stiffener_steel', -23.4, -69.6, 7.4, 6.6, 2.24, 2.32], ['port_insert', 0.6, -62, 9.4, 6, 2.24, 2.34], ['port_insert', 5.6, -62.2, 2.4, 3, 2.34, 2.4], ['port_insert', 2.2, -62.6, 2.2, 2, 2.34, 2.4], ['sticker_black', 5.4, -69, 11, 5, 2.24, 2.3], ['foam_tape', 1, -74.2, 8, 2.2, 2.24, 2.32], ['foam_tape', -18.6, -74.6, 11, 2.2, 2.24, 2.32], ['sticker_black', -12.8, -74.4, 1.4, 2, 2.24, 2.3], ['port_insert', 28.4, -67, 3.4, 10, 2.24, 2.32], ['strip_white', -8.6, -58, 1.2, 0.8, 2.24, 2.3], ['stiffener_steel', 17, -76.1, 2.4, 0.7, 2.24, 2.3]],
        aerials: { boxes: [[20, -75.6, 8, 0.8]], rings: [[-2.6, -67.6]], polys: [] },
      },
    ],
    motor: { ...I.motor, x: 2, y: -61.8, w: 9.6, h: 9, z: [-2.5, 0.6] },
    portFlex: {
      ...I.portFlex, own: { ...I.portFlex.own, y: -70.45, ears: [{ x: -6, y: -70.45, z: -0.6 }, { x: 6, y: -70.45, z: -0.6 }] },
      sockets: [{ joint: 'link_low', x: 20.4, y: -60.4, n: 60, z: PORT }, { joint: 'signal_low', x: 16, y: -67.2, n: 8, W: 2, z: PORT }, { joint: 'screen', x: 28.6, y: -67, n: 48, a: 90, z: PORT }, { joint: 'aerial_low', ...coax, x: 12, y: -63.6, z: PORT, tail: 200 }],
      board: { // small board with the card reader under it, at one side of the port
        seed: 143, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[9, -76.2], [30.4, -76.2], [31, -75.4], [31, -57.6], [8.2, -57.6], [8.2, -66.6], [9, -67.4]], holes: [...SILVER, ...CLAMP].map(([x, y]) => ({ x, y, r: 0.85 })),
        faces: { front: {
          density: 0.75, chips: [tin('low_can', 11.4, -71.8, 3.8, 4, 0.8), chip('switch', 17, -74.8, 1.6, 1.4, 'PM616', 0.5), chip('gate', 26.6, -74.8, 1.6, 1.6, 'PM946', 0.5), chip('guard', 13.2, -75.2, 1.2, 1.2, 'AMP537', 0.45), gold('spring0', 9.4, -59.8, 1.2, 1.8), gold('spring1', 9.4, -63, 1.2, 1.8), gold('spring2', 10.4, -75.2, 1.5, 1.2)],
          coils: [{ x: 14.8, y: -73.8, w: 0.9, h: 1.4 }, { x: 20.6, y: -75, w: 1.4, h: 0.9 }], cans: [can({ id: 'boost', t: 1.1, pits: [[2.6, 3.8], [-3.6, -3.4]], films: [['phone_copper', r(box(20.2, -71.4, 25.4, -64), 0.4)]] }, [[17.4, -73.2], [24, -73.2], [26, -72], [26, -63.4], [19.4, -63.4], [19.4, -67.6], [17.4, -69.8]])],
        } },
      },
      piece: { // the charge port on its own small board with a microphone
        sockets: [{ joint: 'port_low', x: 2.2, y: -69.4, n: 58, z: PORT }, { joint: 'finger', x: -5.4, y: -65.4, n: 12, a: 90, z: PORT }],
        board: {
          seed: 144, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-12, -76.4], [-4.9, -76.4], [-4.9, -71.6], [4.9, -71.6], [4.9, -76.2], [8.4, -76.2], [8.4, -67.2], [-2.6, -67.2], [-2.6, -63], [-7.6, -63], [-7.6, -67], [-10.4, -67.6], [-10.4, -72.4], [-12, -73]], holes: EARS.map(([x, y]) => ({ x, y, r: 0.85 })),
          faces: { front: { density: 0.75, chips: [tin('mic', -7.9, -70.2, 3.2, 3.4, 0.9), chip('gate', -9.8, -74.6, 1.6, 1.8, 'PM946', 0.5)], coils: [] } },
        },
      },
    },
    leads: [
      { slot: 'port_cable', w: 21, pts: [[3, 12, U - 0.03], [3, -20, U - 0.03], [3.6, -27, U - 0.03], [5.4, -34, U - 0.03], [8.4, -42, U - 0.03], [11.6, -49.4, U - 0.03]], marks: [] },
      { slot: 'port_cable', w: 14.6, pts: [...down(19), [18.7, 13.4, U], [17.4, 10.6, U], [15, 8, U], [11.8, 5.8, U], [7.8, 4, U], [4, 2.6, U]], marks: [] }, { slot: 'port_cable', w: 8.6, pts: [...down(-19.8), [-19, 13, U], [-15.6, 9.6, U], [-9, 6.6, U], [-3, 4, U]], marks: [] },
      { slot: 'port_cable', w: 9.6, pts: [[6.4, -41, U], [4.6, -46, U], [2.6, -50.6, U], [2.2, -52.8, U], ...up(2.2), [2.2, -56.6, 1.35], [2.2, -58.6, 1.42], [2.2, -64.4, 1.42]], marks: [] }, { slot: 'port_cable', w: 11.6, pts: [[14.6, -41, U], [18, -46, U], [20, -50.6, U], [20.4, -52.8, U], ...up(20.4), [20.4, -56.4, 1.2]], marks: [] },
      { slot: 'screen_cable', w: 3.4, material: 'flex_amber', pts: [[25.6, 24.6, 1.55], [25.6, 23, 1.95], [25.6, 20.4, 2.02], [25.8, 18.6, 2.2], [26.3, 17, 2.6], [27.2, 14.6, F], [28.4, 11.6, F], [28.9, 8.4, F], [28.9, -28, F], [28.2, -31.2, F], [25.6, -37.4, F], [19.4, -50.6, F], [18.1, -53.6, F], [17.6, -55.2, 2.45], [17.4, -56.4, 1.75], [17.3, -57.6, 1.48], [17.2, -61.4, 1.46], [16.4, -63.4, 1.4]], marks: [[28.9, -4, 3, 2.6, F + 0.08, 'MAIN \u25b2']] }, // narrow yellow cable along the side of the battery
      { slot: 'antenna_cable', w: 0.72, round: true, material: 'flex_black', pts: [[0.8, 68.6, -0.9], [-2, 68.55, -0.72], [-10, 68.7, -0.72], [-13.4, 69, -0.72], [-15.4, 70.2, -1.1], [-16.6, 71.8, -1.85], [-18.6, 72.6, -1.9], [-22.6, 72.6, -1.9], [-25, 72, -1.85], [-27, 70.4, -1.3], [-28.4, 68.8, -0.85]] }, // thin wire on the hidden side, round the big camera
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 4, to: 40, at: [8, 22, 34.6] }], fingers: [[34.5, 3, 90], [34.5, -46, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 8, material: 'flex_amber', pts: [[34.4, -67, -2.92], [34.35, -67, -1.4], [34.2, -67, -0.1], [33.7, -67, 0.75], [32.6, -67, 1.02], [31.4, -67, 1.04]] }, { joint: 'finger', from: 'screen', w: 3.6, material: 'flex_black', pts: [[-9.4, -65.4, -2.92], [-9.35, -65.4, -1.4], [-9.2, -65.4, 0], [-8.8, -65.4, 0.7], [-7.9, -65.4, 0.95]] },
      { joint: 'port', from: 'port_cable', w: 14.6, pts: [[19, 19.7, 1.55], [19, 20.5, 1.52]] }, { joint: 'link', from: 'port_cable', w: 8.6, pts: [[-19.8, 19.7, 1.55], [-19.8, 20.5, 1.52]] }, { joint: 'port_low', from: 'port_cable', w: 9.6, pts: [[2.2, -64.6, 1.42], [2.2, -66.6, 1.2]] }, { joint: 'link_low', from: 'port_cable', w: 11.6, pts: [[20.4, -56.6, 1.18], [20.4, -58, 1.08]] },
      { joint: 'signal', from: 'screen_cable', w: 3.4, material: 'flex_amber', pts: [[25.6, 24.8, 1.52], [25.6, 25.6, 1.5]] }, { joint: 'signal_low', from: 'screen_cable', w: 3.4, material: 'flex_amber', pts: [[16.35, -63.6, 1.38], [16.1, -64.8, 1.1]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, pts: [[1, 68.6, -0.88], [1.6, 68.6, -0.84]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, pts: [[-28.5, 68.65, -0.86], [-28.8, 67.9, -0.84]] },
      { joint: 'aerial_low', from: 'loudspeaker', w: 0.72, round: true, material: 'strip_white', pts: [[-12, -67, 2.6], [-7.6, -66.8, 2.72], [1.6, -66.7, 2.72], [4.4, -67.1, 2.72], [6.4, -67.2, 2.72], [8, -66.4, 2.7], [9.2, -65.4, 2.55], [10.1, -64.6, 1.9], [10.8, -64.1, 1.2]] },
      { joint: 'battery', w: 5, pts: [[-11.2, 16.4, 2.76], [-11.2, 17.7, 2.6], [-11.2, 18.7, 1.95], [-11.2, 19.6, 1.58]] }, { joint: 'battery_2', from: 'battery', w: 5, pts: [[7.5, 16.4, 2.76], [7.5, 17.7, 2.6], [7.5, 18.7, 1.95], [7.5, 19.6, 1.58]] },
      { joint: 'flash', from: 'coil', w: 4.4, pts: [[-21.6, 23.4, 2.1], [-23, 23.4, 1.95], [-24, 23.4, 1.65]] }, { joint: 'buttons_right', w: 1.8, pts: [[-35.2, 21.6, 0], [-34.8, 21.6, -0.6], [-33.8, 21.6, -1.2], [-31.8, 21.6, -1.5], [-28.4, 21.6, -1.62], [-26.4, 21.6, -1.4]] },
      { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[-3.5, 73.2, 0.3], [-3.95, 73.2, 1], [-4.8, 73.2, 1.42]] },
      { joint: 'camera_main', w: 7.6, material: 'flex_black', pts: [[-22.8, 50.8, 0.9], [-23.6, 50.8, 1.4], [-24.8, 50.8, 1.52]] }, { joint: 'camera_wide', w: 6.4, material: 'flex_black', pts: [[-23.2, 36, 2.1], [-24.2, 36, 2], [-25, 36, 1.7], [-25.8, 36, 1.54]] }, { joint: 'camera_zoom', from: 'rear_camera', w: 7, material: 'phone_copper', pts: [[-0.6, 28.6, 1.98], [-0.6, 26.6, 1.98], [-0.6, 24.8, 1.9], [-0.6, 23.6, 1.6]] },
      { joint: 'camera_tele', w: 7, material: 'phone_copper', pts: [[11.4, 63.2, -0.9], [11.4, 63.8, -1.4], [11.4, 64.6, -1.62], [11.4, 65.4, -1.6]] },
    ],
    covers: [
      { slot: 'sensor_cover', z: 2.42, t: 0.25, material: 'port_insert', outline: r([[10.2, -69.2], [14, -69.2], [14.6, -66], [14.6, -61.2], [9.6, -61.2], [9.6, -64], [10.6, -65.8]], 0.6), boxes: [['port_insert', 12, -63.4, 3, 2.6, 2.6, 2.78]] }, // clamp that holds the plug of the aerial wire down
      { slot: 'loudspeaker', name: 'film', z: 2.98, t: 0.05, film: true, material: 'sticker_black', outline: r([[-26.8, -49.8], [-26.8, -66], [-20.4, -71.6], [-7.6, -71.6], [-7.6, -53], [-10.8, -48.8]], 0.8), sheets: [['tape_black', r(box(-26, -56.4, -8.4, -54), 0.4), 3.02, 3.05], ['tape_black', r(box(-26, -61, -8.4, -60), 0.4), 3.02, 3.05]] }, // loose shiny heat film that also lies on the battery
      { slot: 'loudspeaker', name: 'film2', z: 2.98, t: 0.05, film: true, material: 'sticker_black', outline: r([[16.2, -64.6], [16.2, -71.8], [26.6, -71.8], [26.6, -53.4], [25, -52.2], [22.4, -53], [21.6, -64]], 0.8) },
      { slot: 'coil', name: 'lamp_board', z: 2.6, t: 0.2, film: true, material: 'port_insert', outline: r([[-13.4, 21], [17.6, 21], [17.6, 26.8], [-13.4, 26.8]], 0.8), sheets: [ // flicker sensor in a steel frame, white lamp, colour sensor and its amplifier
        ['stiffener_steel', r(box(-12.8, 21.4, -5, 26.4), 1.2), 2.8, 2.9], ['sticker_black', r(box(-12.1, 22, -5.7, 25.8), 0.8), 2.9, 2.94], ['sensor_window', r(box(-11.4, 23, -9.8, 24.8), 0.3), 2.94, 2.98], ['sensor_window', r(box(-7.8, 23.2, -6.6, 24.6), 0.3), 2.94, 2.98], ['strip_white', r(box(-2.2, 21.4, 7, 26.4), 2.4), 2.8, 2.96], ['flash_lens', round(0.4, 23.9, 1.4), 2.96, 3], ['flash_lens', round(4.4, 23.9, 1.4), 2.96, 3],
        ['contact_gold', r(box(9.8, 22.8, 12.2, 25.2), 0.3), 2.8, 2.98], ['sensor_window', round(11, 24, 0.7), 2.98, 3.02], ['sticker_black', r(box(14.4, 22.6, 17, 25.4), 0.3), 2.8, 2.94], ['contact_gold', r(box(15.2, 23.4, 16.2, 24.6), 0.2), 2.94, 2.96]] },
    ],
    screws: [...screws('coil', 'coil', GREEN, 5.2, 2.37, { post: false }), ...screws('coil_pale', 'coil', PALE, 4, 2.37, { post: false }), ...screws('loudspeaker', 'loudspeaker', BLACK, 3.8, 2.27, { under: 0.7, post: false }), ...screws('loudspeaker_silver', 'loudspeaker', SILVER, 3, 2.27, { under: 0.7, post: false }), ...screws('sensor_cover', 'sensor_cover', CLAMP, 3.2, 2.67, { post: false })],
    screen: { ...I.screen, z: 3.1 },
    order: {
      parts: {
        coil: { under: glass }, sensor_cover: { under: open }, loudspeaker: { under: [...open, 'sensor_cover'] }, port_cable: { under: [...loose, 'battery'], bond: ['tape', 1] }, screen_cable: { under: loose, bond: ['tape', 1] }, antenna_cable: { under: ['board'], bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, vibration_motor: { under: [...loose, 'port'], bond: ['tape', 1] }, port: { under: loose }, port_board: { under: loose },
        rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: open }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port_board', under: ['port_board'], bond: ['solder', 4] }, ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { screen: loose, finger: loose, port: open, link: open, port_low: loose, link_low: loose, signal: open, signal_low: loose, aerial_1: ['board'], aerial_2: ['board'], aerial_low: [...open, 'sensor_cover'], battery: open, battery_2: open, flash: glass, buttons_right: open, front_camera: open, camera_main: open, camera_wide: open, camera_zoom: open, camera_tele: open },
    },
  },

  board: {
    seed: 142, z: [top, LOW], colour: 'black',
    outline: [[-30.7, 18.9], [30.8, 18.9], [31.6, 20], [31.6, 73.4], [28, 77], [14.2, 77], [14.2, 70.2], [0, 70.2], [-0.8, 69.3], [-5.2, 69.3], [-5.2, 76.6], [-28.6, 76.6], [-31, 74], [-31, 20]],
    openings: [r([[-24.2, 43.8], [-0.6, 43.8], [1.1, 45], [1.1, 48.5], [4.9, 48.5], [4.9, 47.4], [19.8, 47.4], [19.8, 64.2], [18.6, 65.2], [1.8, 65.2], [1.8, 67.9], [-24.2, 67.9]], 0.5)],
    holes: [...GREEN.filter(([, y]) => y !== 63.6), ...PALE].map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'port', x: 19, y: 21.6, n: 80 }, { joint: 'link', x: -19.8, y: 21.6, n: 44 }, { joint: 'battery', x: -11.2, y: 21.6, n: 14, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: 7.5, y: 21.6, n: 14, W: 2.6, pitch: 0.5 }, { joint: 'flash', x: -26, y: 23.4, n: 26, a: 90 }, { joint: 'signal', x: 25.6, y: 27.4, n: 8, W: 2 }, { joint: 'buttons_right', x: -24.4, y: 21.6, n: 8, W: 1.6, a: 90, side: 'under' },
      { joint: 'camera_main', x: -27, y: 50.8, n: 42, a: 90 }, { joint: 'camera_wide', x: -28, y: 36, n: 40, a: 90 }, { joint: 'camera_zoom', x: -0.6, y: 21.5, n: 42 }, { joint: 'camera_tele', x: 11.4, y: 67.6, n: 40, side: 'under' }, { joint: 'front_camera', x: -7, y: 73.2, n: 30, a: 90 },
      { joint: 'aerial_1', ...coax, x: 2.9, y: 68.6, tail: 0, side: 'under' }, { joint: 'aerial_2', ...coax, x: -29, y: 66.6, tail: -90, side: 'under' },
    ],
    faces: {
      front: { // back of the board: a big shield with a dark heat sheet and one with copper under the zoom cameras, three small shields at the side and on top
        density: 0.9,
        chips: [
          { ...chip('power', -17.6, 35.4, 5.4, 5.4, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 13.8, 38.4, 5.2, 5.2, 'PMX65Q'), chip('power3', 13.8, 31, 4.4, 4, 'PM616'), { ...chip('charge', 5.4, 34.6, 6, 5.4, 'SCP77 2003'), slot: 'charge_chip' }, chip('charge2', -2.8, 34.6, 5.2, 5, 'SCP77 2003'), chip('charge3', 4.4, 27.6, 5.2, 4, 'SCP77 2003'), chip('wireless', -4.6, 27.4, 5, 4, 'WPR5936'), chip('codec2', -14.8, 28.6, 4, 3, 'DSP843'),
          chip('front_end', 27, 51, 5, 5, 'FEM8245', 0.8), chip('front_end2', 27, 58.4, 4, 4, 'FEM5844'), chip('sound', 28.2, 35.6, 2.6, 3, 'AMP537', 0.5), chip('switch', -19.6, 71.4, 2, 1.8, 'PM616', 0.5), chip('gate', 22.4, 75.2, 1.8, 1.4, 'PM946', 0.45), chip('gyro', -28.6, 33, 1.2, 1.2, 'STC1A3', 0.5),
          part('frame', -28.4, 62.3, 4.6, 4.8, 0.1, 'contact_gold'), part('sensor', -28.4, 62.3, 3.4, 3.6, 0.9, 'port_insert'), part('pad', 18.9, 70.6, 8.4, 5.8, 0.1, 'contact_gold'), part('pad_hole', 18.9, 70.6, 4.6, 1.9, 0.14, 'sticker_black'), part('code', 28.8, 43.9, 1.8, 1.8, 0.1, 'strip_white'), part('code2', 13.2, 67.4, 2.4, 2.4, 0.1, 'sticker_black'), tin('mic', -15.8, 74.8, 1.4, 1.8, 0.8), part('blue', -26, 58.6, 1.4, 1.2, 0.6, 'cable_blue'), part('gauge', -16.6, 22.9, 1.2, 1.4, 0.7, 'strip_white'), part('blocks', -14.7, 26.2, 1.6, 0.6, 0.5, 'contact_gold'),
          ...[[5, 67], [6.6, 67], [8.2, 66.6], [9.8, 66.6]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.1, 1.5)), ...[[-26.2, 71], [-28.8, 68.4], [-18.4, 75.6], [29.8, 68], [30.4, 65.6], [30.2, 28.4], [30.4, 24.6], [-30.2, 52], [-30.2, 46.6], [-10.6, 70.4]].map(([x, y], i) => gold(`spring${i + 4}`, x, y, 1, 1.4)), ...[[-29, 40.8], [-22.8, 26.8], [-28.8, 25.6], [28.6, 23.4]].map(([x, y], i) => ({ ...gold(`dot${i}`, x, y, 0.8, 0.8, 0.15), balls: false })),
          ...[[-26, 74], [-22, 75.2], [-26, 67.4], [-29, 66], [-29, 58.6], [-26.4, 56.4], [27.8, 69.4], [27.8, 65.6]].map(([x, y], i) => gold(`coax_spare${i}`, x, y, 1.2, 1.2, 0.6)),
        ],
        coils: [{ x: 24.4, y: 75.2, w: 1.4, h: 1 }, { x: 24.8, y: 65.4, w: 1, h: 1.4 }, { x: -8.4, y: 71, w: 1, h: 1.2 }, { x: 11.6, y: 66.4, w: 0.8, h: 1.2 }],
        cans: [
          can({ id: 'power', t: 1.1, pits: [[-15.4, -10], [15, 7]], films: [['graphite_sheet', r([[-7.8, 27], [16.6, 27], [20, 30], [20, 43], [5.6, 43], [3.6, 41.2], [0.4, 41.2], [0.4, 38.8], [-6.4, 38.8], [-6.4, 35.8], [-7.8, 34.6]], 0.8)], ['stiffener_steel', r(box(16.2, 24.6, 19.4, 26.2), 0.4)], ['stiffener_steel', r(box(12, 44, 15.4, 45.8), 0.4)]] }, [[-10.2, 24.2], [21.4, 24.2], [22.4, 25.4], [22.4, 43.8], [21.4, 45], [17, 45], [15.8, 46.4], [7, 46.4], [5.4, 44.4], [4.6, 42.2], [-8.2, 42.2], [-8.2, 29.8], [-10.2, 29.4]]),
          can({ id: 'charge', t: 1.1, pits: [[-1.6, -4.4], [5.6, 6.6]], films: [['phone_copper', r([[-23.8, 30.6], [-9.8, 30.6], [-9.8, 41], [-23, 41], [-23.8, 40]], 0.5)], ['foil_slate', r(box(-18.2, 26.6, -15.4, 28.6), 0.4), 0.06]] }, [[-19.4, 25.9], [-11.2, 25.9], [-11.2, 29.6], [-9, 30], [-9, 42], [-19.4, 42], [-24.7, 41], [-24.7, 29.8], [-20.4, 28.8]]),
          can({ id: 'radio', t: 1.35, pits: [[2.4, -6.6]], films: [['graphite_sheet', r(box(24, 54.6, 30, 61.8), 0.6)]] }, [[21, 45.8], [30.8, 45.4], [30.8, 61.4], [29.6, 62.8], [24.4, 62.8], [23.2, 61.6], [23.2, 56.4], [21, 55.4]]), can({ id: 'side', t: 1.35, pits: [[1.2, 2.8]], films: [['stiffener_steel', r(box(26.4, 33, 28.4, 38), 0.4)]] }, [[25.4, 31.6], [30.8, 31.6], [30.8, 39.6], [29.4, 39.6], [25.4, 38]]),
          can({ id: 'corner', t: 1.35, pits: [[3, -1.1]] }, [[-23.8, 69.4], [-14.6, 69.4], [-14.6, 71], [-16.6, 72.2], [-18.8, 72.6], [-20.4, 74.2], [-23.8, 74.2]]),
        ],
      },
      inner: { // screen side: processor with the memory on it and the storage under one big shield with a dark heat sheet and grey paste; radio parts at the sides
        density: 0.85,
        chips: [
          chip('processor', 9.4, 33.6, 14, 13, 'QUORK SD8G3', 0.5), { ...chip('ram', 9.4, 33.6, 13.4, 12.4, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: -8.4, y: 35.6, w: 11.5, h: 11, t: 0.95 }, chip('power4', -15.4, 24.6, 4.6, 4.6, 'PMX65Q'), chip('power5', -1.4, 26, 4.4, 4, 'PM616'), chip('codec', 9.6, 43.4, 5, 2.6, 'DSP843'), chip('screen_power', 14, 23.4, 4, 2.6, 'DPS657'),
          chip('transceiver', 25.2, 62.2, 6.4, 6.4, 'TRX735', 0.7), chip('wifi', 24.8, 52, 5, 4, 'MGW1232', 0.7), chip('front_end3', 26, 29.4, 4.6, 4.6, 'FEM5844'), chip('front_end4', 24, 37, 4, 4, 'FEM8245', 0.6), chip('radio_power', -22.6, 36, 5, 5, 'PM616', 0.6), chip('nfc', -26.8, 56, 2, 3, 'NFC210', 0.6), chip('sound3', -19.4, 72, 2.4, 2.4, 'AMP537'),
          chip('gate0', 21.2, 74.4, 2.4, 2.4, 'PM946', 0.6), tin('mic', 25.4, 74.2, 1.8, 2.6, 0.9), chip('gate1', 18, 75.2, 1.6, 1.6, 'STC1A3', 0.5), chip('gate2', -29.8, 46, 1.2, 2, 'PM946', 0.5), chip('gate3', -29.8, 58.8, 1, 1.8, 'PM616', 0.5), tin('mic2', 28.4, 43.2, 2, 1.4, 0.9), chip('gate4', -10.4, 74.4, 5, 2.6, 'DPS657', 0.4), { id: 'filter', x: 30, y: 71, w: 1.4, h: 2, t: 0.8, finish: 'contact_gold', dot: false },
          ...[[15.6, 73.4], [15.6, 71.2], [18, 72.8], [23, 76], [-20.8, 75.6], [-15, 75.6], [-25.2, 75.4], [-9.4, 70.8], [-6.8, 70.8]].map(([x, y], i) => gold(`rim${i}`, x, y, 1.5, 1.1, 0.9)), ...[[-30.2, 55], [-30.2, 50], [-30.2, 39.4], [-30.2, 28.6], [30.9, 64.6], [30.9, 53.6], [30.9, 38.4]].map(([x, y], i) => gold(`rim${i + 9}`, x, y, 0.9, 1.5, 0.9)),
        ],
        coils: [{ x: 5.8, y: 66.6, w: 1.4, h: 1 }, { x: -13, y: 70, w: 1, h: 1 }, { x: 28.6, y: 23.2, w: 1, h: 1.2 }, { x: -29.6, y: 63.6, w: 1, h: 1.4 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[14.4, -10.2], [-15.2, 9]], films: [
            ['graphite_sheet', r([[-9, 28.8], [-9, 24], [6.8, 24], [6.8, 26], [12, 26], [12, 23], [18.2, 28], [18.2, 42], [14, 43], [12.4, 45], [7, 45], [5.8, 42.6], [4, 41.4], [-16.4, 41.4], [-16.4, 35.4], [-11.4, 35.4], [-11.4, 28.8]], 0.5)], ['phone_copper', r(box(-19.4, 21.6, -10.8, 27.4), 0.4), 0.03],
            ['foil_slate', r([[3, 38], [7, 40.4], [13, 39.6], [15.4, 35], [14, 29], [8, 27.6], [4, 29.6], [5.4, 33]], 1.2), 0.05], ['foil_slate', r([[-12, 33.6], [-6, 33], [-3, 35.4], [-4, 36.4], [-7, 34.8], [-12, 35]], 0.4), 0.05], ['foil_slate', r([[-17.4, 23.4], [-13.4, 22.8], [-13, 24], [-15.6, 26], [-17.4, 25.4]], 0.4), 0.05]] },
          [[-4.6, 20], [19.2, 20], [19.2, 43.4], [15.4, 44.2], [13.4, 46.4], [6.4, 46.4], [5, 44], [3.6, 42.6], [-17.4, 42.6], [-17.4, 30.8], [-20.6, 28.8], [-20.6, 20], [-9.2, 20], [-9.2, 22], [-8, 23], [-5.6, 23], [-4.6, 22]], true),
          can({ id: 'radio', t: 1.35, pits: [[-4.2, 10], [0.6, -10.8]], films: [['phone_copper', r(box(21.2, 58.4, 27.4, 66.2), 0.4)]] }, [[20.6, 46], [22, 44.4], [24.6, 45], [26.6, 47.4], [29.6, 47.4], [29.6, 69.6], [28, 70.6], [17.2, 70.6], [17.2, 66.4], [20.6, 66]], true), can({ id: 'low', t: 1.35, pits: [[4, 8.2], [0, -7.8]], films: [['phone_copper', r(box(22.8, 25.4, 29.6, 34.6), 0.4)]] }, [[20.2, 20], [26, 20], [27, 22.8], [30.6, 23.8], [30.6, 35.2], [28.4, 36.4], [28.4, 39], [20.2, 39]], true),
          can({ id: 'charge', t: 1.35, pits: [[-3.6, 4.4]] }, [[-29.4, 30.4], [-25, 29.6], [-20.4, 29.6], [-18.4, 31.4], [-18.4, 42.4], [-24.4, 42.4], [-24.4, 40.4], [-27, 40.4], [-27, 36], [-29.4, 35]], true), can({ id: 'low2', t: 1.35, pits: [] }, [[-30, 20], [-27.6, 20], [-27.6, 23.4], [-21.6, 23.4], [-21.6, 25.6], [-30, 25.6]], true),
          can({ id: 'tall', t: 1.35, pits: [[0, 6], [0, 0]] }, box(-28.6, 48.4, -25, 63.4), true), can({ id: 'top', t: 1.35, pits: [[3.4, 0.6]] }, box(-24.6, 70, -15.6, 74.2), true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-11.2, 23.6, 4, 0.8], [24, 43.4, 1.2, 1.4], [-26.4, 45.6, 1, 1.4]], short: { side: 'front', x: 23.6, y: 30 }, scrape: [8, 69, 4, 4],
  },
};
