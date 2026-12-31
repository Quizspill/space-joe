// Smallgrain 15 Ultra (names.companies.smallgrain.devices.smallgrain15ultra): the camera phone of 2025. The big round glass now holds five rings: three small ones in a row and two wide
// ones above (letters and a long folded zoom). Three finishes: matte black with a red metal thread under a black ring, streaked white, and silver metal beside black leather.
// Inside: a very short, wide battery; the long zoom lies across the top, a huge main camera and the small zoom stand in the lower half, so the main board is a frame round them.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back). Millimetres. Frame, cover, coil and floor measured in part photos; main board judged.
import { can } from './milkyway22.js';
import { LETTERS } from './smallgrain12.js';
import { spec as base } from './smallgrain14ultra.js';
import { screws } from './milkyway21.js';
const top = 0.6, LOW = -0.1, PORT = 0.05, U = -2.54, CY = 42.6, MX = -17.2, TX = 3, WX = 16.9, ZX = 12.5, LY = 31.2, ZY = 53.6, I = base.inside;
const COVER = [[-30.8, 73.4], [-19.3, 71], [6, 70.4], [30.6, 73.4], [-27.1, 48.4], [1.6, 42.2], [11.7, 42.2], [31.6, 39.2], [-31.8, 12.2], [-11.1, 11.8], [12.4, 20.5], [31.8, 12.2]], EARS = [[-6.8, -70], [6.8, -70]], FOOT = [[-31.6, -68], [-10, -58.6], ...EARS, [5.2, -58.7], [25.4, -62.4], [25.6, -69.7]];
const ccw = (o) => (o.reduce((s, [x, y], i) => { const [u, v] = o.at(i - 1); return s + u * y - x * v; }, 0) > 0 ? o : o.toReversed()), box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], r = (o, k) => ccw(o).map((q) => [...q, k]), round = (x, y, R) => box(x - R, y - R, x + R, y + R).map((q) => [...q, R * 0.98]);
const eight = (x, y, R, c) => [[x - R + c, y - R], [x + R - c, y - R], [x + R, y - R + c], [x + R, y + R - c], [x + R - c, y + R], [x - R + c, y + R], [x - R, y + R - c], [x - R, y - R + c]]; // cut corners
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false }), part = (id, x, y, w, h, t, finish) => ({ id, x, y, w, h, t, finish, dot: false, balls: false });
const glass = ['back_glass'], open = [...glass, 'coil'], loose = [...open, 'loudspeaker'];
const down = (x) => [[x, 11.6, 1.55], [x, 10.2, 1.45], [x, 9.7, 0.8], [x, 9.45, -0.4], [x, 9.2, -1.7], [x, 7.3, U]], up = (x) => [[x, -55.2, U + 0.15], [x, -55.95, -1.3], [x, -56.35, 0.1], [x, -56.8, 0.95]]; // tongues of the wide cable: over the end of the main board, and up at the bottom of the battery
const arc = (a, b, R) => Array.from({ length: 25 }, (_, i) => { const t = (a + (b - a) * i / 24) * Math.PI / 180; return [R * Math.cos(t), CY + R * Math.sin(t)]; });
const disc = (a, b) => Array.from({ length: 15 }, (_, i) => { const t = (a + (b - a) * i / 14) * Math.PI / 180; return [31 * Math.cos(t), -22.3 + 31 * Math.sin(t), 0.6]; }); // round lower edge of the coil sheet

export const spec = {
  ...base, id: 'smallgrain15ultra',
  size: { w: 75.3, h: 161.3, d: 9.35 }, glassIn: 3.875,
  frame: { ...base.frame, lip: 3.98, shelf: 3.38 },
  back: { material: 'phone_smallgrain15ultra_back', curve: 1.6, dome: { r: 31.2, reach: 12, high: 2 } }, screenMaterial: 'phone_smallgrain15ultra_screen', batteryMaterial: 'phone_smallgrain15ultra_battery', boardMaterial: 'phone_smallgrain15ultra_board',
  camera: { // from the back upwards: thin thread ring, wide metal ring with a ribbed foot, round glass
    ...base.camera, x: 0, y: CY, w: 57, h: 57, r: 28.5, high: 6.3, soft: 0.6, knurl: [30.85, -2.8, -1.5], strokesMaterial: 'nickel_can', strokesZ: 0.06, strokes: LETTERS(-13.5, 10.8, 1.1),
    pills: [[0, 0, 62.1, 62.1, 31.05, 'cover_steel', -2.9, -4.2], [1e-3, 0, 61.6, 61.6, 30.8, 'lens_ring', -0.45, -2.9], [-12.9, 10.8, 17.6, 17.6, 8.8, 'lens_ring_dark', 0.02], [-12.9 + 1e-3, 10.8, 17, 17, 8.5, 'phone_bump_glass', 0.045],
      [-0.2, 23.7, 5.6, 2.7, 1.2, 'flash_lens', 0.03], [-1.6, 23.7, 1.5, 1.3, 0.3, 'flex_amber', 0.05], [1.2, 23.7, 1.5, 1.3, 0.3, 'flex_amber', 0.05], [-6.8, -10.6, 2.2, 1.1, 0.5, 'sensor_window', 0.03], [-6.8, -13, 2.2, 1.1, 0.5, 'sensor_window', 0.03], [-0.3, -21.9, 1.1, 1.1, 0.55, 'speaker_mesh', 0.03]],
    lenses: [{ name: 'main', x: MX, y: LY - CY, r: 6.1, rise: -0.75 }, { name: 'tele', x: TX, y: LY - CY, r: 6.1, rise: -0.75 }, { name: 'ultrawide', x: WX, y: LY - CY, r: 6.1, rise: -0.75 }, { name: 'zoom', x: ZX, y: 10.8, r: 8.8, window: [6, 6], rise: -0.75 }],
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 32.9, len: 18.6, w: 1.9 }, { name: 'button_power', side: 'right', y: 14, len: 9.3, w: 1.9 }],
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.8, x: [9.8, 12.1, 14.4, 16.7, 19, 21.3, 23.6] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [-8.2] }, { name: 'speaker_mesh_top', side: 'top', r: 0.8, x: [-4.6, -7.2, -9.8, -12.4] }, ...base.sides.meshes.slice(3)],
    bands: { top: [-16.6, 0.3], left: [-40, 48.7], bottom: [-6.6, 6.2], right: [-40, 48.7] },
  },
  colours: { // swap: other materials for parts of the back, by colour
    black: { back: '#232427', bump: '#0d0e10', metal: '#3a3b3f', band: '#26272a', swap: { lens_ring: ['lens_ring', '#2b2c30'], cover_steel: ['lens_ring', '#d3281c'] } }, white: { back: '#e9e9ea', bump: '#0d0e10', metal: '#c9cbce', band: '#a9abae' },
    silver: { back: '#d7d9de', bump: '#0d0e10', metal: '#c3c6cb', band: '#9fa2a7', swap: { phone_smallgrain15ultra_back: ['phone_smallgrain15ultra_back_two', '#d7d9de'] } },
  },

  inside: {
    ...I, z: { plate: [-2.92, -2.68], top: 2.6 },
    plateHoles: [[0, 73.6, 7, 5.4], [33.9, -62.6, 1.2, 9.6, 0.5], [-15, -69.8, 1.3, 4.4, 0.6]], ribs: [[-20, -56.8, 18, 0.4, 1]],
    floor: [ // steel bed of the long zoom, grey pocket of the main camera, white printed grid, soft foam round the processor, red foam blocks; two dotted glue sheets beside a crinkled heat plate
      ['stiffener_steel', r([[-22.6, 48.2], [-5, 48.2], [0, 46.4], [1.4, 44.6], [21.6, 44.6], [21.6, 62.8], [-22.6, 62.8]], 0.9)], ['strip_white', box(1.4, 50, 8.2, 56.6), 0.03], ['steel_dots', r(box(1.8, 50.4, 7.8, 56.2), 0.2), 0.05], ['stiffener_steel', r(box(-30, 19.6, -5.4, 42), 1)], ['graphite_sheet', r([[-26.6, 20.4], [-6, 20.4], [-6, 40.6], [-26.6, 40.6], [-26.6, 35], [-29, 34.4], [-29, 28.4], [-26.6, 27.8]], 0.7), 0.04],
      ...[[-3.6, 22.4, 0.4, 14], [0.3, 22.4, 0.4, 14], [6.9, 22.4, 0.4, 14], [10.9, 22.4, 0.4, 14], [-3.4, 36.2, 3.8, 0.4], [7, 36.2, 3.8, 0.4], [-3.4, 32.6, 3.8, 0.4], [7, 32.6, 3.8, 0.4], [-3.4, 29, 3.8, 0.4], [7, 29, 3.8, 0.4], [-3.4, 25.4, 14.2, 0.4]].map(([x, y, w, h]) => ['strip_white', r(box(x, y, x + w, y + h), 0.12)]), ['graphite_sheet', r(box(1.1, 27.8, 6.5, 33.8), 1.2)], ['graphite_sheet', r(box(1.2, 14.6, 7.8, 20.2), 1.4)],
      ['foam_tape', r([[14.2, 37.2], [27, 37.2], [30.7, 33.8], [30.7, 19.8], [27.4, 13.6], [29.4, 13.6], [32.8, 19], [32.8, 34.8], [28.2, 39.4], [14.2, 39.4]], 0.3)], ['foam_tape', r(box(12, 17.8, 13.6, 35.6), 0.4)], ['stiffener_steel', r(box(14.6, 18, 30, 33.4), 0.9)], ['graphite_sheet', r(box(15.4, 19.4, 28.8, 32.4), 0.9), 0.04],
      ['tape_red', r([[24, 72.4], [29.4, 72.4], [29.4, 67.6], [32.6, 67.6], [32.6, 60.4], [26.4, 60.4], [26.4, 67], [23.2, 67.6]], 0.5)], ['tape_red', r(box(23.6, 49.2, 30.8, 57.2), 0.4)], ['tape_red', r(box(-30.6, 61, -27, 68.4), 0.4)], ['strip_white', r(box(23, 41.6, 29.6, 47.8), 0.2)], ['steel_dots', r(box(24.4, 42.4, 28.8, 46.6), 0.1), 0.03], ['strip_white', r(box(-8.8, 10.8, -1.4, 15.6), 0.3)], ['steel_dots', r(box(-7.6, 11.2, -2.4, 15.2), 0.1), 0.03],
      ...[-26, -20.6, -15.4, -13.2, 12.4, 16, 20.8].map((x) => ['contact_gold', r(box(x - 0.8, 75, x + 0.8, 76.9), 0.3)]), ['flex_black', r(box(-12.2, 70, -5.4, 74.6), 0.5)], ['contact_gold', r(box(-10.4, 71, -7.8, 74.2), 0.4), 0.04], ['tape_red', r(box(8.2, 69.8, 15.2, 73.6), 1)], ['sensor_window', r(box(9.6, 71, 13.8, 72.4), 0.6), 0.04], ['contact_gold', r(box(30.8, 48, 32.4, 55.6), 0.4)],
      ['flex_black', r(box(-29.4, 10.8, -16, 14.4), 0.4)], ['contact_gold', r(box(-28.8, 11.4, -26.4, 13.8), 0.3), 0.04], ['strip_white', r([[-1, 10.6], [8, 10.6], [8, 11.2], [1.4, 11.4], [0.4, 12.4], [0.4, 15.4], [-1, 15.4]], 0.2)],
      ['glue_dots_grey', r([[-25.4, -53], [-10.4, -53], [-10.4, -50.6], [-6.8, -47], [-6.8, -43], [-15, -38.2], [-15.2, 0.4], [-17, 1.4], [-17.8, 3.4], [-26.4, 3.4], [-26.4, -11.6], [-28, -14.2], [-30.8, -14.4], [-30.4, -36.4], [-27, -37.4], [-25.6, -39.6]], 0.6)], ['glue_dots_grey', r([[18.6, -40.6], [24.2, -36], [24.8, 2.6], [31, 2.6], [30, -51.2], [26, -50.6], [21.6, -48.6]], 0.6)],
      ['stiffener_steel', r([[-9.6, -34.6], [-8, -35.8], [-3.4, -36], [0, -37.4], [7.4, -37.4], [10, -35.8], [17.6, -35.8], [18.8, -34], [19.4, 1], [20, 5.6], [-11, 5.6], [-10, 1]], 0.8)], ['alu_inner', r(box(-8.2, -33.4, 17.2, 4.6), 0.6), 0.03], ['strip_white', r(box(-14.6, 1.8, -10.6, 5.6), 0.2)], ['strip_white', r(box(-7.4, -55, -4, -50.6), 0.2)],
      ['flex_amber', r(box(-14, -65.6, -8, -60.4), 0.5)], ['sticker_black', r(box(-13.4, -64.8, -11, -61.2), 0.3), 0.04], ['strip_white', round(15.8, -69, 2.9)], ['sticker_black', round(15.8, -69, 1.9), 0.03], ['contact_gold', r(box(10.8, -70.6, 12.4, -67.4), 0.3)], ['foil_slate', r([[23.2, -57.4], [30.6, -57.4], [30.6, -67.4], [23, -65.6]], 0.5)], ['tape_red', r(box(-26.4, -71.6, -15.6, -70.6), 0.3)],
    ],
    coil: {
      x: 0, y: -18, r: 24.6, bracket: { // black cover of the board, open round the cameras with a bar between them, silver antenna plates in three corners, the coil sheet hangs on it
        z: 2.27, sheetZ: 3.42, plateMaterial: 'port_insert', filmMaterial: 'stiffener_steel', springs: [[27.6, 60], [27.4, 30]],
        plates: [[[-33.2, 10.4], [33, 10.4], [33.4, 12], [33.4, 70], [32.2, 74.6], [29.4, 76.8], [-29.4, 76.8], [-32.6, 74.6], [-33, 71.8], [-25.8, 71.8], [-25.8, 65], [-29, 60], [-32, 54], [-33.4, 53.4], [-33.4, 12]]],
        cuts: [[[-30.8, 19.2], [-5.4, 19.2], [-5.4, 22.8], [23.6, 22.8], [23.6, 39.6], [-2, 39.6], [-2, 44.2], [23, 44.2], [26.4, 46], [26.4, 52.6], [23, 55], [23, 61.6], [21, 62.8], [-5.6, 62.8], [-5.8, 65], [-20, 65], [-23.8, 64], [-23.8, 46.4], [-25.4, 44.4], [-30.8, 44.4]]],
        films: [[[-28.4, 72.4], [-25.4, 72.4], [-25.4, 66], [-20.8, 69.4], [-21, 74.8], [-28.4, 74.8]], [[-17.4, 72.9], [-10.6, 73.6], [-10.6, 76], [-18.4, 76], [-18.4, 73.6]], box(25, 72.4, 28.6, 76), [[22, 10.8], [29.6, 10.8], [29.8, 14], [32.8, 14], [32.8, 27], [30, 22], [26, 17.4], [22, 13.8]]].map((o) => r(o, 0.3)),
        labels: [['sticker_black', r([[3.8, 73.4], [9.4, 72.2], [10, 68.2], [16, 66.6], [20.4, 66.2], [26, 61], [30.2, 51], [32.6, 51.4], [32.6, 71], [23, 71.6], [20.8, 75.6], [3.8, 75.6]], 0.5)], ['steel_dots', r(box(25, 40.2, 28.4, 43.6), 0.2)], ['steel_dots', r(box(14.6, 18.2, 18.2, 21.8), 0.2)], ['graphite_sheet', r(box(-26.2, 10.8, -19.6, 18.2), 0.3)], ['strip_white', r(box(-24.8, 11.4, -23.8, 17.6), 0.2)]],
        patches: [[-24, 74, 1.4, 1.4], [-16, 74.4, 1.4, 1.4], [30.4, 18.4, 1.2, 1.2], [-13.6, 16.6, 1.4, 1.4], [28, 48, 1.4, 1.4]],
        sheet: ccw([[-28.8, 14, 0.8], [-28.8, -4.4, 1.4], [-30, -7.6, 2], ...disc(195, 276), [8, -57, 1], [9, -65.4, 0.8], [14.8, -65.4, 0.8], [15.6, -57, 1], ...disc(302, 344), [29.6, -8, 2], [24.6, -1, 1], [24.6, 7.6, 1], [18.2, 8.2, 0.6], [18.2, 14, 0.6]]),
        paper: box(9.8, -62.4, 14.2, -58.4), paperMaterial: 'strip_white', dots: [[21.2, 4.6, 1.2], [11.6, -55.6, 1]], rings: [[0, -18, 25, 0.7], [0, -18, 11.8, 0.6]],
      },
    },
    lid: { plain: true, films: [[-1, -10, 50, 50, 3], [0, -62, 60, 20, 2]], leads: [], hooks: [], boxes: [['stiffener_steel', 0, CY, 58, 58, 3.575, 3.695, 28.9], ['strip_white', 0, -18, 6, 6, 3.575, 3.635], ['foam_tape', 2, 8, 40, 4, 3.555, 3.675], ['foam_tape', -4, -62, 22, 12, 3.555, 3.675]] },
    battery: {
      foil: false, outline: box(-31.8, -55.8, 31.8, 7.6), r: 2, z: [-2.45, 2.66], belly: [0, -24], bellyR: [19, 26], guard: [0, 7.5, 0, 40], tape: [],
      sheets: [ // black band over the electronics; orange dotted strip with round marks on one side, clear ribbed sleeve on the other; folded edge at the bottom
        ['sticker_black', r(box(-30.6, 2.8, 30.6, 7.2), 0.8), 0], ['tape_black', r(box(-31, -55.2, 31, -52), 0.4), 0], ['glue_dots_amber', r([[-31.2, -47], [-18, -47], [-14.6, -43], [-14.6, -31], [-19, -25], [-20, -12], [-25, -4], [-25, 2.4], [-31.2, 2.4]], 0.8), 0],
        ...[[-27.6, -1], [-28, -20], [-20.4, -36.6]].flatMap(([x, y]) => [['strip_white', round(x, y, 1.5), 1], ['flex_amber', round(x, y, 1.25), 2]]), ['foil_slate', r([[23.6, -49], [31.2, -49], [31.2, 2], [26.8, 2], [26.4, -8], [23.6, -14]], 0.6), 0], ...Array.from({ length: 17 }, (_, i) => ['tape_black', r(box(i > 11 ? 27.2 : 24.4, -47.8 + i * 2.9, 30.6, -45.8 + i * 2.9), 0.3), 1]),
      ],
    },
    cameras: [
      { name: 'main', x: MX, y: 31, w: 22.6, h: 22.6, z: [-3.2, 2.5], comb: 0, face: 'shield_can', lensR: 8.2 }, { name: 'tele', x: TX, y: LY, w: 14.6, h: 14, z: [-3.2, 2.5], comb: 0, face: 'shield_can', lensR: 5.8 },
      { name: 'ultrawide', x: WX, y: LY, w: 10.4, h: 10.4, z: [-3.2, -1.8], comb: 0, face: 'shield_can', lensR: 4.6 }, { name: 'zoom', x: 1.05, y: ZY, w: 39.6, h: 17.4, z: [-3.2, 2.5], comb: 0, face: 'shield_can', fold: [ZX - 1.05, 0, 9, 10.4] },
    ],
    cameraPlate: [{ square: true, z: 3.15, material: 'stiffener_steel', outline: r(box(-4.9, 23.6, 22.9, 38.8), 0.6), field: [11.1, 31.2, 0.4, 8], marks: [] }],
    speakers: [
      { ...I.speakers[0], outline: r([[4.8, 73.8], [14.8, 73.8], [14.8, 67.6], [24.2, 67.6], [24.2, 76.6], [4.8, 76.6]], 0.8) },
      { // black housing over the whole bottom: three small windows at the loudspeaker, ribs, soft pads
        slot: 'loudspeaker', outline: [[-32, -73], [-29, -76.6], [29.6, -76.6], [32, -74], [32, -57], [-32, -57]], z: [1.72, 2.32], mouth: [-16.7, -77.6, 16, 1], window: [-21.6, -62.6, 12, 7], deep: [[-21.6, -62.6, 14.8, 9.4, -2.3], [-20, -74.1, 11.6, 4, -2.3]], contacts: [], print: 'NA21 E1D', label: [18, -60.4, 4, 4],
        boxes: [...[-70.4, -67.2, -64].map((y) => ['sticker_black', -26.4, y, 3.4, 2, 2.3, 2.36]), ['foam_tape', -14, -72, 9.4, 4.4, 2.3, 2.4], ['foam_tape', 16, -73.6, 13, 3.4, 2.3, 2.4], ...Array.from({ length: 7 }, (_, i) => ['port_insert', -4.6 + i * 1.3, -61, 0.6, 5, 2.3, 2.42]), ['port_insert', 14, -66.6, 9, 4.6, 2.3, 2.42], ['foam_tape', 14, -66.6, 7, 3, 2.42, 2.48], ['contact_gold', 1.2, -73.4, 2.4, 1.8, 2.3, 2.34], ['port_insert', 29.4, -66, 3.4, 10, 2.3, 2.38], ['strip_white', 9.8, -59, 1.2, 0.8, 2.3, 2.36]],
        aerials: { boxes: [[20, -75.9, 8, 0.6], [-20, -75.9, 9, 0.6]], rings: [], polys: [] },
      },
    ],
    motor: { ...I.motor, x: -2.3, y: -62.6, w: 9, h: 8.8 },
    simReader: { ...I.simReader, x: 17 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [],
      sockets: [{ joint: 'port_low', x: 13.4, y: -61.4, n: 54, z: PORT }, { joint: 'link_low', x: 21.6, y: -67, n: 22, z: PORT }, { joint: 'screen', x: 28.6, y: -62.6, n: 48, a: 90, z: PORT }, { joint: 'finger', x: -11, y: -69.8, n: 12, a: 90, z: PORT }],
      board: { // one long board: port near one end, card reader under the other
        seed: 153, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-13.2, -76.2], [-4.9, -76.2], [-4.9, -71.6], [4.9, -71.6], [4.9, -76.2], [30.4, -76.2], [31, -75.4], [31, -57], [3.2, -57], [3.2, -67.4], [-13.2, -67.4]], holes: FOOT.slice(2).map(([x, y]) => ({ x, y, r: 0.85 })),
        faces: { front: {
          density: 0.75, chips: [chip('gate', 9.6, -67.6, 2.6, 3, 'PM946', 0.6), chip('switch', 5.6, -64.4, 1.6, 2, 'PM616', 0.5), chip('guard', 23, -59.6, 1.4, 1.2, 'AMP537', 0.45), tin('mic', 9.4, -73.4, 3.4, 2.4, 0.9), chip('gate2', 28.6, -73.8, 1.8, 1.8, 'PM946', 0.5), gold('spring0', -11.4, -74.8, 1.8, 1.1), gold('spring1', -8, -74.8, 1.8, 1.1), gold('spring2', 13, -75, 2, 1)],
          coils: [{ x: 5.4, y: -61.6, w: 1.4, h: 0.9 }, { x: 28.6, y: -70.6, w: 1.2, h: 0.9 }], cans: [can({ id: 'boost', t: 1.1, pits: [[-2.4, 0.8], [2.4, -0.8]], films: [['phone_copper', r(box(13.4, -72.6, 18.4, -68.4), 0.3)]] }, box(12.6, -73.4, 19.2, -67.6))],
        } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 20, pts: [[0, 1, U - 0.03], [0, -28, U - 0.03], [0.8, -36, U - 0.03], [3, -43, U - 0.03], [6.4, -50.4, U - 0.03]], marks: [[0, -20, 9, 4, U + 0.05, 'MAIN \u25b2']] },
      { slot: 'port_cable', w: 9.4, pts: [...down(-24.6), [-24, 4.6, U], [-21.6, 1.4, U], [-17, -1.6, U], [-11, -4.2, U], [-4, -6.6, U]], marks: [] }, { slot: 'port_cable', w: 5.2, pts: [...down(19), [18.6, 4.6, U], [17, 1.6, U], [13.4, -1.4, U], [8.6, -4, U], [3.6, -6, U]], marks: [] },
      { slot: 'port_cable', w: 9.4, pts: [[7.4, -42, U], [10.6, -47, U], [12.8, -51.4, U], [13.4, -53.8, U], ...up(13.4), [13.4, -57.4, 1.2]], marks: [] }, { slot: 'port_cable', w: 3.8, pts: [[12, -42, U], [17.6, -47, U], [20.8, -51.4, U], [21.6, -53.8, U], ...up(21.6), [21.6, -57.6, 1.35], [21.6, -59.6, 1.42], [21.6, -62.2, 1.42]], marks: [] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 8, to: 45, at: [14, 27.4, 38.4] }], fingers: [[34.5, 3, 90], [34.5, -46, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 8, material: 'flex_amber', pts: [[34.4, -62.6, -2.99], [34.35, -62.6, -1.4], [34.2, -62.6, -0.1], [33.7, -62.6, 0.75], [32.6, -62.6, 1.02], [31.4, -62.6, 1.04]] }, { joint: 'finger', from: 'screen', w: 3.6, material: 'flex_amber', pts: [[-15, -69.8, -2.99], [-14.95, -69.8, -1.4], [-14.8, -69.8, 0], [-14.4, -69.8, 0.7], [-13.5, -69.8, 0.95]] },
      { joint: 'port', from: 'port_cable', w: 9.4, pts: [[-24.6, 11.8, 1.55], [-24.6, 13.4, 1.52]] }, { joint: 'link', from: 'port_cable', w: 5.2, pts: [[19, 11.8, 1.55], [19, 13.4, 1.52]] }, { joint: 'port_low', from: 'port_cable', w: 9.4, pts: [[13.4, -57.6, 1.18], [13.4, -59, 1.08]] }, { joint: 'link_low', from: 'port_cable', w: 3.8, pts: [[21.6, -62.4, 1.42], [21.6, -64.4, 1.2]] },
      { joint: 'battery', w: 4, pts: [[-16.4, 6.2, 2.82], [-16.4, 7.5, 2.62], [-16.4, 9, 2.02], [-16.4, 10.6, 1.62], [-16.4, 12.4, 1.55]] }, { joint: 'battery_2', from: 'battery', w: 4, pts: [[8.6, 6.2, 2.82], [8.6, 7.5, 2.62], [8.6, 9, 2.02], [8.6, 10.6, 1.62], [8.6, 12.4, 1.55]] },
      { joint: 'flash', from: 'coil', w: 4.4, pts: [[23.4, 16.6, 2.1], [24.6, 16.6, 1.95], [25.6, 16.6, 1.65]] }, { joint: 'buttons_right', w: 1.8, pts: [[-35.2, 14.6, 0], [-34.8, 14.6, -0.6], [-33.8, 14.6, -1.2], [-31.8, 14.6, -1.5], [-28.4, 14.6, -1.62], [-26.4, 14.6, -1.4]] },
      { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[-3.5, 73.2, 0.3], [-3.95, 73.2, 1], [-4.8, 73.2, 1.42]] },
      { joint: 'camera_main', w: 7, material: 'flex_black', pts: [[-9, 19.9, 0.9], [-9, 19, 1.4], [-9, 17.6, 1.52]] }, { joint: 'camera_tele', w: 6.6, material: 'flex_black', pts: [[3, 24.4, 0.9], [3, 23.5, 1.4], [3, 22.1, 1.52]] }, { joint: 'camera_wide', w: 6.4, material: 'flex_amber', pts: [[22, 31.2, 2.1], [23, 31.2, 2], [23.8, 31.2, 1.8], [24.5, 31.2, 1.56]] },
      { joint: 'camera_zoom', from: 'rear_camera', w: 7, material: 'phone_copper', pts: [[-10.4, 62.1, 0.9], [-10.4, 63, 1.4], [-10.4, 65, 1.52]] },
    ],
    covers: [ // soft coloured seals on the four cameras, then the lamp cable that runs round the island on top of the cover
      ...[['seal_main', 'tape_red', r(box(MX - 9.6, 21.4, MX + 9.6, 40.6), 1.4), MX, 31, 16.6, 8.2], ['seal_tele', 'tape_red', eight(TX, LY, 6.7, 2.4), TX, LY, 11.7, 5.6], ['seal_wide', 'cable_blue', eight(WX, LY, 5.1, 1.6), WX, LY, 9.3, 4.4]].map(([name, material, outline, x, y, w, k]) => ({ slot: 'rear_camera', name, z: 3.26, t: 0.1, material, outline, windows: [[x, y, w, w, k]] })),
      { slot: 'rear_camera', name: 'seal_zoom', z: 3.26, t: 0.1, material: 'tape_yellow', outline: r(box(ZX - 7, ZY - 7.4, ZX + 7, ZY + 7.4), 1), windows: [[ZX, ZY, 11.6, 12.4, 1]] },
      { slot: 'coil', name: 'lamp_cable', z: 2.62, t: 0.16, film: true, material: 'flex_black', outline: r([[-4.4, 64.6], [8.4, 64.6], [9.6, 67.6], ...arc(68, -88, 26.9), [1.8, 22.2], [-2.2, 22.2], [-2.2, 14], ...arc(-92, 71, 28.7), [8.4, 68.4], [7.6, 66.8], [4.4, 66.8], [4.4, 69], [-4.4, 69]], 0.12), sheets: [['strip_white', r(box(-3.6, 65, 3.4, 68.7), 1.5), 2.78, 2.9], ['flash_lens', round(-1.7, 66.8, 1.2), 2.9, 2.94], ['flash_lens', round(1.5, 66.8, 1.2), 2.9, 2.94], ['contact_gold', r(box(-1.6, 19, 1.2, 21.6), 0.3), 2.78, 3.1], ['contact_gold', r(box(26.9, 45, 28.6, 47), 0.2), 2.78, 2.9]] },
      { slot: 'coil', name: 'sensor_flex', z: 3.44, t: 0.1, film: true, material: 'flex_black', outline: r(box(-8.4, 15.4, -5.2, 34), 0.6), sheets: [['strip_white', r(box(-7.9, 31, -5.7, 33.2), 0.3), 3.54, 3.62], ['sensor_window', r(box(-7.6, 31.4, -6, 32.8), 0.3), 3.62, 3.66], ['strip_white', r(box(-7.9, 28.2, -5.7, 30.4), 0.3), 3.54, 3.62], ['sensor_window', r(box(-7.6, 28.6, -6, 30), 0.3), 3.62, 3.66]] }, // distance and colour sensors between two cameras
    ],
    screws: [...screws('coil', 'coil', COVER, 4.6, 2.42, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 3.6, 2.33, { under: 0.7, post: false })],
    screen: { ...I.screen, z: 3.18 },
    order: {
      parts: {
        coil: { under: glass }, loudspeaker: { under: open }, port_cable: { under: [...loose, 'battery'], bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, vibration_motor: { under: [...loose, 'port'], bond: ['tape', 1] }, port: { under: loose },
        rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: open }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] }, ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { screen: loose, finger: loose, port: open, link: open, port_low: loose, link_low: loose, battery: open, battery_2: open, flash: glass, buttons_right: open, front_camera: open, camera_main: open, camera_wide: open, camera_zoom: open, camera_tele: open },
    },
  },

  board: { // no photo of the real board was found: it fills what frame, cover and cameras leave free, its parts follow the Smallgrain 14 Ultra
    seed: 152, z: [top, LOW], colour: 'black',
    outline: [[-33.2, 10.2], [33, 10.2], [33.4, 12], [33.4, 70], [32.2, 74.6], [29.4, 76.8], [14.8, 76.8], [14.8, 73.2], [4.4, 73.2], [4.2, 69.4], [-5.2, 69.4], [-5.2, 76.8], [-29.4, 76.8], [-32.6, 74.6], [-33.2, 71], [-33.2, 45], [-20.6, 45], [-20.6, 64.6], [-19.6, 65.4], [21.2, 65.4], [22, 64.6], [22, 44.4], [-1.4, 44.4], [-1.4, 40], [11, 40], [11, 22.8], [-4.8, 22.8], [-4.8, 18.8], [-33.2, 18.8]],
    holes: COVER.map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'port', x: -24.6, y: 14.5, n: 54 }, { joint: 'link', x: 19, y: 14.5, n: 30 }, { joint: 'battery', x: -16.4, y: 14.5, n: 12, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: 8.6, y: 14.5, n: 14, W: 2.6, pitch: 0.5 }, { joint: 'flash', x: 27.6, y: 16.6, n: 26, a: 90 }, { joint: 'buttons_right', x: -24.4, y: 14.6, n: 8, W: 1.6, a: 90, side: 'under' },
      { joint: 'camera_main', x: -9, y: 15.6, n: 38 }, { joint: 'camera_tele', x: 3, y: 20.1, n: 38 }, { joint: 'camera_wide', x: 26.6, y: 31.2, n: 40, a: 90 }, { joint: 'camera_zoom', x: -10.4, y: 67, n: 40 }, { joint: 'front_camera', x: -7, y: 73.2, n: 30, a: 90 },
    ],
    faces: {
      front: { // back of the board: shield under the wide camera, two radio shields up one side, one tall shield on the other
        density: 0.9,
        chips: [
          { ...chip('power', 27.4, 50.8, 5.4, 5.4, 'SPM981 A2'), slot: 'power_chip' }, { ...chip('charge', 17.6, 27.2, 6, 5.4, 'SCP77 2003'), slot: 'charge_chip' }, chip('charge2', 17.6, 34.4, 5.2, 5, 'SCP77 2003'), chip('front_end', 27.4, 61, 5, 5, 'FEM8245', 0.8), chip('front_end2', -27, 62.4, 4.4, 4.4, 'FEM5844'), chip('wireless', -27, 55.4, 5, 5, 'WPR5936'), chip('codec', -25, 72, 4, 3, 'DSP843'),
          chip('switch', -14.8, 73.8, 2, 1.8, 'PM616', 0.5), chip('gate', -11.4, 73.4, 1.8, 1.4, 'PM946', 0.45), chip('gyro', 30.8, 34, 1.6, 2, 'STC1A3', 0.7), chip('sound', 30.8, 28.6, 2, 2.4, 'AMP537', 0.5), chip('sound2', 7, 42.2, 2.4, 1.8, 'AMP537', 0.5), chip('gate2', 16.4, 42.2, 1.8, 1.8, 'PM946', 0.45), chip('gate3', 2.6, 15.4, 2, 2, 'DPS657', 0.5), chip('gate4', 13.4, 15.2, 1.4, 2, 'PM616', 0.5),
          part('pad', 19.4, 70.8, 7.6, 5.4, 0.1, 'contact_gold'), part('pad_hole', 19.4, 70.8, 4.4, 1.9, 0.14, 'sticker_black'), part('code', 25.6, 42, 1.8, 1.8, 0.1, 'strip_white'), part('code2', 0.8, 67.4, 2.2, 2.2, 0.1, 'steel_dots'), tin('mic', -15.4, 69.6, 1.8, 1.4, 0.8), part('gauge', -1.6, 14.2, 1.2, 1.4, 0.7, 'strip_white'),
          ...[[-27.6, 75.4], [-17.2, 75.4], [-13.4, 75.4], [17, 75.4], [27, 75.2], [32.2, 68], [32.2, 44], [32, 24.6], [32, 20.6], [-32, 47], [-32, 17]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.1, 1.4)), ...[[-31.2, 69], [-22, 47], [23.6, 67], [28, 68.6], [-1.8, 17], [5.4, 12]].map(([x, y], i) => gold(`coax_spare${i}`, x, y, 1.2, 1.2, 0.6)),
        ],
        coils: [{ x: 4.4, y: 42.2, w: 1.4, h: 1 }, { x: 19.6, y: 42.2, w: 1.4, h: 1 }, { x: -2.4, y: 67.6, w: 1, h: 1.4 }, { x: 25.2, y: 73.6, w: 1.4, h: 1 }],
        cans: [
          can({ id: 'charge', t: 1.1, pits: [[-4.2, 6.2], [4.2, -6.2]], films: [['graphite_sheet', r(box(12.8, 24.6, 22.4, 37.6), 0.5)]] }, box(11.8, 23.6, 23.4, 38.6)), can({ id: 'power', t: 1.35, pits: [[-3.4, 4], [3.4, -4]], films: [['phone_copper', r(box(24, 46.6, 31, 55), 0.5)]] }, box(22.9, 45.4, 32.4, 56.2)),
          can({ id: 'radio', t: 1.35, pits: [[3.4, -2.8]] }, box(22.9, 57.2, 32.4, 65.6)), can({ id: 'side', t: 1.35, pits: [[3.8, 6.2], [-3.8, -6.2]], films: [['graphite_sheet', r(box(-31.4, 52, -22.6, 58.6), 0.5)]] }, box(-32.4, 50.6, -21.6, 66.4)), can({ id: 'corner', t: 1.1, pits: [[-2.2, 1.6]] }, box(-28.4, 68.4, -21.8, 73.8)), can({ id: 'low', t: 1.1, pits: [] }, box(15, 17.8, 24.4, 22)),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage above them, under one tall shield with a heat sheet; radio parts at the other side
        density: 0.85,
        chips: [
          chip('processor', 21.6, 31, 14, 13, 'QUORK SD8E', 0.5), { ...chip('ram', 21.6, 31, 13.4, 12.4, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 27.4, y: 50, w: 8.6, h: 12, t: 0.95 }, chip('power2', 27.4, 62.4, 5.2, 5.2, 'PMX65Q'), chip('power3', 27, 68.4, 4.4, 3.4, 'PM616'), chip('power4', 21.4, 16.2, 5, 5, 'PMX65Q'), chip('codec2', 27.4, 16.4, 3, 4, 'DSP843'),
          chip('transceiver', -27, 54.6, 6.4, 6, 'TRX735', 0.7), chip('wifi', -27.6, 65, 5, 4, 'MGW1232', 0.7), chip('front_end3', -17.6, 14.6, 4.4, 4.4, 'FEM5844'), chip('nfc', -13.6, 73, 3, 2.6, 'NFC210', 0.6), chip('sound3', -9, 72, 2.4, 2.4, 'AMP537'), chip('screen_power', 6.6, 42.2, 4, 2.6, 'DPS657'), chip('gate0', 18.8, 70, 2.4, 2.4, 'PM946', 0.6), chip('gate1', 9.6, 69, 2, 1.8, 'STC1A3', 0.5), chip('gate5', -8.4, 14.6, 2, 2, 'PM616', 0.5), chip('gate6', 3, 16, 3, 2.4, 'DPS657', 0.5), tin('mic', 20.6, 74.4, 1.8, 2.4, 0.9), chip('gate7', 17, 42.2, 2.4, 1.8, 'PM946', 0.5),
          ...[[-26, 75.4], [-22, 75.4], [-17, 75.4], [16.6, 75.4], [25, 75.4]].map(([x, y], i) => gold(`rim${i}`, x, y, 1.5, 1.1, 0.9)), ...[[-32.4, 47], [33, 66], [33, 58], [-32.4, 16.6]].map(([x, y], i) => gold(`rim${i + 5}`, x, y, 0.8, 1.4, 0.9)),
        ],
        coils: [{ x: 0, y: 67.4, w: 1.4, h: 1 }, { x: -12, y: 68, w: 1, h: 1 }, { x: 14.6, y: 68, w: 1, h: 1.2 }, { x: 7.4, y: 14, w: 1, h: 1.4 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-7, 14], [-8, -14]], films: [['graphite_sheet', r([[13.6, 24.6], [30.8, 24.6], [30.8, 36.4], [28.6, 37.6], [28.6, 43], [31.4, 43], [31.4, 56], [24, 56], [24, 38], [13.6, 38]], 0.5)], ['foil_slate', r([[17, 28], [26, 27.4], [27, 34], [18.6, 35]], 1.2), 0.05]] }, [[12.4, 23.6], [32, 23.6], [32, 37], [29.6, 37.6], [29.6, 41.2], [32.4, 42], [32.4, 57.2], [22.9, 57.2], [22.9, 39], [12.4, 39]], true),
          can({ id: 'radio', t: 1.35, pits: [[-3.4, 4.6]], films: [['phone_copper', r(box(24, 59.6, 31.2, 65.6), 0.4)]] }, box(22.9, 58.4, 32.4, 71.4), true), can({ id: 'low', t: 1.35, pits: [[6, 3.4]] }, box(15, 11, 29.8, 22), true), can({ id: 'low2', t: 1.35, pits: [] }, box(-21.6, 11, -13.4, 18), true),
          can({ id: 'side', t: 1.35, pits: [[3.6, 2.4]], films: [['phone_copper', r(box(-31.4, 51.6, -22.4, 57.8), 0.4)]] }, box(-32.4, 50.6, -21.6, 58.8), true), can({ id: 'side2', t: 1.35, pits: [[-3.6, 3.4]] }, box(-32.4, 60, -21.6, 70.4), true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-16.4, 17, 4, 0.8], [27, 43.6, 2, 1], [-27, 46, 2, 0.8]], short: { side: 'front', x: 29.6, y: 24.4 }, scrape: [8, 42, 8, 3],
  },
};
