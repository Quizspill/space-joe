// Motormoth Ledge 40 Pro (names.companies.motormoth.devices.ledge40pro): glass front and back curved at the sides, a camera plate of the same glass that flows out of the
// back, two big lenses above each other, a small one and a round lamp. Inside: dark cover that carries the coil sheet; white battery with yellow ends and two plugs over a
// copper heat plate; the screen cable comes up under the battery; port board with an arm and a card reader board beside it. Views and signs as in pulse15.js
// (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in shop photos of the frame, back, cover, boards and battery.
import { can } from './milkyway22.js';
import { spec as base } from './ledge30ultra.js';
import { upwards } from './ledge20pro.js';
import { screws } from './milkyway21.js';
const top = 0.7, LOW = -0.02, PORT = 0.05, U = -2.16, CX = -15.8;
const COVER = [[-26.7, 75.9], [-6.8, 75.9], [30.2, 75], [-12.9, 52.3], [24.6, 57.2], [-14.2, 33.4], [32, 38], [5, 28.4], [-31, 28.4], [31, 28.4]], FOOT = [[-7.9, -72.2], [7.9, -72.2], [14, -60.6], [14, -64.4], [31.3, -72.4]], EARS = [[-31.6, -64], [-10.9, -59.4], [-31.5, -71.8]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], tight = (o, r = 0.3) => o.map((p) => [p[0], p[1], r]);
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const across = (x, y, words) => upwards(0, 0, words).map(([a, b, w, h]) => [x + b, y - a, h, w]); // the same bars, running to the right
const lid = ['back_glass'], open = ['back_glass', 'coil'], foot = ['back_glass', 'lower_cover'], loose = [...open, 'lower_cover'], floor = [...loose, 'battery'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };
const low = (x, y = -59) => [[x, y + 5.4, U], [x, y + 3.4, -2], [x, y + 2.6, -1.2], [x, y + 2.2, -0.2], [x, y + 1.6, 0.7], [x, y + 0.9, 0.93]]; // end of a cable that climbs onto a small board

export const spec = {
  ...base, id: 'ledge40pro',
  size: { w: 74, h: 161.16, d: 8.59 }, corner: { r: 7, ramp: 0.2 }, glassIn: 3.49,
  frame: { ...base.frame, lip: 3.59, shelf: 2.99 },
  front: { ...base.front, cut: { ...base.front.cut, y: 74 } },
  back: { material: 'phone_ledge40pro_back', curve: 3 }, screenMaterial: 'phone_ledge40pro_screen', batteryMaterial: 'phone_ledge40pro_battery', boardMaterial: 'phone_ledge40pro_board',
  camera: {
    x: CX, y: 56.4, w: 33.8, h: 37.4, r: 6, ramp: 0.2, high: 1.3, soft: 0.7, foot: 0.9, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    pills: [], strokesMaterial: 'lens_ring', strokes: across(-10.6, -11.6, '50MP'),
    lenses: [{ name: 'main', x: -21.8, y: 8.2, r: 7.3, rise: 0.8 }, { name: 'ultrawide', x: -21.8, y: -7.8, r: 7.3, rise: 0.8 }, { name: 'tele', x: -7.3, y: 7.4, r: 4.4, rise: 0.6, eye: 2.4 }],
    extras: { flash: { x: -7.3, y: -5.2, r: 2.9 }, mic: { x: -7.3, y: 1.1, r: 0.4 } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 32, len: 17, w: 1.8 }, { name: 'button_power', side: 'right', y: 9.5, len: 9, w: 1.8 }],
    sim: { side: 'bottom', x: -20.8, len: 13.4, w: 2, z: 0.1, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.7, w: 2.8, x: [15.8, 20.2, 24.6] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [-10.9] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [12] }],
    bands: { top: [-7, 21], left: [-66, 52], bottom: [-7.6, 7.6], right: [-66, 52] },
  },
  variants: [{ id: 'ram12gb256', gb: 256, ram: { gb: 12, print: 'RIMECO LP5X 12GB' }, storage: { print: 'STASHA NV-256G' } }],
  colours: { black: { back: '#232428', bump: '#1f2024', metal: '#303137', band: '#26272c' }, blue: { back: '#5d86aa', bump: '#577f9f', metal: '#5c86ab', band: '#80a8c8' } },

  inside: {
    ...base.inside, side: undefined, z: { plate: [-2.54, -2.3], top: 2.55 },
    plateHoles: [[0, 74, 6.2, 5.6], [-22.8, -4.6, 13, 5], [12.8, 75.6, 8.2, 2]], ribs: [[0, 24.7, 62, 0.4, 1.2], [0, -57.4, 60, 0.4, 2]],
    floor: [ // blue glue under the cameras, bare gold windows and grey foam under the board, copper heat plate, dark blue glue of the cable, steel mesh pads at the bottom
      ['cable_blue', box(-30, 56.6, -13.6, 72.6)], ['cable_blue', box(-11.6, 59, -3, 68)], ['cable_blue', box(-27, 43.6, -16.6, 54.4)], ['sticker_black', box(-30, 36.6, -16, 41.4)], ['contact_gold', box(-4.6, 40.6, 5, 49)], ['contact_gold', box(20.4, 43.4, 24.6, 51.6)], ['contact_gold', tight([[14, 32.6], [19, 32.6], [20, 29.4], [30, 29.4], [30, 35], [25, 35], [24, 37.6], [18, 37.6], [17, 36], [14, 36]], 0.8)], ['contact_gold', box(-6.6, 35, -1, 37.6)], ['contact_gold', tight(box(-7, 29.6, -0.2, 32), 0.8)],
      ['foam_tape', box(-13.6, 40.8, -10.6, 48)], ['strip_white', box(-10, 42, -6, 47)], ['foam_tape', box(-4, 52.4, -0.6, 55)], ['foam_tape', box(11, 55, 14.6, 57.8)], ['foam_tape', box(28.6, 52.4, 31.6, 59)], ['foam_tape', tight(box(24.6, 49, 31.6, 51.2))], ['foam_tape', box(28.6, 41, 31.6, 43.6)], ['strip_white', tight(box(-10.4, 34.4, -7.8, 36.8))], ['sticker_black', box(8.4, 65.6, 19.4, 72.6)], ['cable_blue', box(26, 62, 31.6, 70)],
      ['phone_copper', tight([[-7.4, -17.8], [23.8, -17.8], [23.8, 21.6], [-14.6, 21.6], [-14.6, 19.6], [-7.4, 5.4]], 0.8)], ['cable_blue', [[-6.4, -55.8], [24.6, -55.8], [24.6, -52], [16.6, -44.4], [16.6, -19], [-6.4, -19]]], ['strip_white', box(3.4, -28.4, 6.4, -25.4), 0.04], ['foil_slate', box(2, -37.4, 7.6, -31.8), 0.04], ['strip_white', box(3, -47, 6, -44), 0.04],
      ['stiffener_steel', box(-27, -68.6, -13, -58)], ['foam_tape', box(-23, -72.6, -16, -70)], ['foam_tape', box(-4, -72.4, 4, -69.8)], ['stiffener_steel', box(16, -72.6, 28, -60)],
    ],
    coil: {
      x: 0, y: -7, r: 26.6, bracket: { // dark cover of the board with printed aerials and a black sheet over the hot chips; the coil hangs from it in a long black sheet
        z: 2.33, sheetZ: 2.98, plateMaterial: 'port_insert', springs: [],
        plates: [[[-33.6, 24.8], [33.6, 24.8], [33.6, 73.4], [30, 77.4], [-30, 77.4], [-33.6, 73.4]]],
        cuts: [[[-31, 56], [-13.6, 56], [-13.6, 58.4], [-2, 58.4], [-2, 68.6], [-11.8, 68.6], [-11.8, 73.6], [-31, 73.6]], [-21.8, 49, 12.2, 11.6], [-7.8, 50.6, 4.6, 7.2], [[-11.6, 31.4], [-2.4, 31.4], [-2.4, 36], [-6, 42.6], [-11.6, 42.6]], ...[70.8, 67, 63.2, 59.4, 55.6].map((y) => [30.2, y, 2.4, 2.4])],
        films: [[[-0.4, 26], [2.8, 26], [2.8, 30.8], [7.2, 30.8], [7.2, 26], [20.6, 26], [20.6, 30.6], [29.6, 30.6], [29.6, 41], [19.6, 41.4], [19.6, 47], [20.6, 50.4], [18, 56], [9, 58.6], [8, 61.6], [3, 61.6], [3, 53], [-0.4, 47]]],
        labels: [
          ['strip_white', box(6.4, 68.8, 14, 74.4)], ['stiffener_steel', tight([[17, 75.4], [27.8, 75.4], [27.8, 72.6], [31.6, 71.9], [31.6, 73.2], [28.8, 73.9], [28.8, 76.5], [17, 76.5]], 0.2)], ['stiffener_steel', tight([[16, 63], [19, 60.8], [22, 63], [22, 69], [18.6, 69], [18.6, 71.8], [16, 71.8]])], ['stiffener_steel', tight([[28, 49.8], [31, 49.8], [31, 46], [32.6, 46], [32.6, 51.4], [28, 51.4]], 0.2)],
          ['stiffener_steel', tight(box(3.4, 62.2, 6, 66), 0.4)], ['tape_mint', box(-6, 73.2, 3, 76.6)], ['port_insert', box(-30, 74.6, -28.4, 76.6)], ['strip_white', box(-30.6, 38, -27.6, 41)], ['port_insert', box(-27, 37.4, -20.6, 41.6)], ['stiffener_steel', box(-12, 26, -4, 29.6)],
        ],
        patches: [], sheet: [[-32, -56], [32, -56], [32, 20.6], [30, 21.4], [30, 24], [-25.4, 24], [-25.4, 21.4], [-32, 20.6]], paper: box(-3.6, -5.4, 3.6, 1.8), paperMaterial: 'strip_white', dots: [], rings: [[0, -7, 27.2, 0.9], [0, -7, 10.8, 0.8]],
      },
    },
    lid: { plain: true, films: [[14, 50, 34, 44, 2], [0, -20, 60, 86, 2]], leads: [], hooks: [], boxes: [['strip_white', -20, -61, 6, 6, 3.04, 3.08, 0.4], ['strip_white', 14, -62, 7, 7, 3.04, 3.08, 0.4]] },
    battery: {
      foil: false, outline: box(-32, -56, 32, 23.4), r: 2, z: [-1.98, 2.24], belly: [0, -16], bellyR: [19, 27], guard: [0, 23.8, 0, 46], tape: [], sheets: [['sticker_black', box(-29.6, 19.8, 29.6, 22.8), 0], ['tape_yellow', box(-31, 16, 31, 19.4), 0], ['tape_yellow', box(-31, -55.4, 31, -50.6), 0]],
    },
    cameras: [
      { name: 'main', x: -21.8, y: 64.6, w: 16.4, h: 16.2, z: [-2.1, 2.6], comb: 0, lensR: 6.4 }, { name: 'ultrawide', x: -21.8, y: 48.8, w: 11, h: 10.8, z: [-1.6, 2.5], comb: 0, lensR: 4.6 }, { name: 'tele', x: -7.3, y: 63.6, w: 8.8, h: 8.8, z: [-2, 2.3], comb: 0, lensR: 3.4 },
    ],
    cameraPlate: [[-21.8, 64.6, 8, 2.7, 6.05], [-21.8, 48.8, 5.3, 2.6, 4.05], [-7.3, 63.6, 4.3, 2.4, 3.25]].map(([x, y, r, z, f]) => ({ z, material: 'tape_red', outline: box(x - r, y - r, x + r, y + r), field: [x + f, y + f, 0.8, 0.8] })), // red rims round the lenses
    frontCamera: { x: 0, y: 74, w: 7.4, h: 6.4, z: [-1.85], modules: [{ name: 'camera', x: 0, y: 74, w: 6.2, h: 5.8, z: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: box(5.2, 61, 22, 75), z: [0.5, 1.9], mouth: [12.8, 76.4, 8, 0.7], deep: [[13.6, 68, 15.4, 12.6, -1.85]], contacts: [], window: [13.6, 68, 13, 9.8], windowMaterial: 'tape_mint', boxes: [['flex_amber', 7.6, 61.4, 3, 0.6, 1.88, 1.94], ['flex_amber', 20.4, 73.6, 2.6, 1.8, 1.88, 1.94]], aerials: { boxes: [], rings: [], polys: [] } },
      { slot: 'loudspeaker', outline: [[-33.8, -71.6, 3], [-30.8, -76.6, 3], [-12.8, -76.6, 1], [-12.8, -61.4, 0.8], [-9.4, -61.4, 0.8], [-9.4, -57.8, 1], [-33.8, -57.8, 1]], z: [1, 1.8], mouth: [-20.8, -77.2, 13, 1], window: [-21.4, -66.4, 13.6, 11], deep: [[-22, -66.4, 17, 14, -2.1]], contacts: [], boxes: [['foam_tape', -21.4, -74.4, 12, 2, 1.7, 1.82]], aerials: { boxes: [], rings: [], polys: [] } },
    ],
    motor: { print: 'M50', x: 28.6, y: 65.8, w: 6.8, h: 8.8, z: [-2.2, 0.9], face: 0.7 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], split: true, sockets: [{ joint: 'sim_low', x: 20.3, y: -60.9, n: 22, z: PORT }, { joint: 'aerial_low1', ...coax, x: 24.6, y: -66, z: PORT, tail: 60 }],
      board: { // board with the card reader
        seed: 171, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[14.9, -76.2], [28.4, -76.2], [29.4, -74.2], [33.2, -74.2], [33.2, -58.6], [12.2, -58.6], [12.2, -66.2], [14.9, -67.4]], holes: [[14, -60.6], [14, -64.4], [31.3, -72.4]].map(([x, y]) => ({ x, y, r: 0.85 })),
        faces: { front: { density: 0.8, chips: [
          chip('reader_guard', 17.4, -65, 2.6, 3.4, 'PM946', 0.6), chip('tuner', 25, -71, 2.4, 2.4, 'DPS657', 0.6), chip('amp', 20.8, -66.4, 2.6, 2.6, 'AMP537', 0.5), { id: 'code', x: 21, y: -73, w: 3.2, h: 3.2, t: 0.3, finish: 'foil_slate', dot: false }, tin('clip0', 17.4, -70, 2.4, 1.2, 0.9), tin('clip1', 26.4, -61, 1.4, 2.6, 0.9), tin('clip2', 16.4, -73.4, 1.2, 2.6, 1), gold('test0', 29.6, -61.2, 1.6, 1.6, 0.3), chip('line', 30, -67.4, 2, 1.8, 'PM616', 0.5),
        ], coils: [{ x: 26.6, y: -74.2, w: 1.4, h: 1 }], cans: [] } },
      },
      piece: { // board with the port: an arm for the loudspeaker plug, two plugs in a row, microphone, a large spring for the aerial
        sockets: [{ joint: 'port_low', x: -2.2, y: -67.6, n: 24, z: PORT }, { joint: 'port_low2', x: 7, y: -66.4, n: 24, z: PORT }, { joint: 'speaker', x: -6.4, y: -61.9, n: 10, a: 90, z: PORT }, { joint: 'aerial_low2', ...coax, x: -7.4, y: -67.4, z: PORT, tail: 180 }],
        board: {
          seed: 172, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-11, -76.4], [13.6, -76.4], [13.6, -68], [11, -68], [11, -64], [-3.8, -64], [-3.8, -58.8], [-8.9, -58.8], [-8.9, -73.4], [-11, -74.6]], holes: [[-7.9, -72.2], [7.9, -72.2]].map(([x, y]) => ({ x, y, r: 0.6 })),
          faces: { front: { density: 0.8, keep: [[-5.4, -78, 5.4, -70.6]], chips: [
            chip('port_guard', -8, -75.1, 2, 1.8, 'SCP77 2003', 0.5), tin('mic', 11.2, -74.6, 2.6, 2.6, 1), { id: 'mic_hole', x: 11.2, y: -74.6, w: 0.5, h: 0.5, t: 1.04, finish: 'port_insert', dot: false }, tin('clip0', 12.2, -70.2, 1.8, 3, 0.9), gold('test0', 2.2, -64.9, 0.9, 0.9, 0.3), chip('port_switch', 9.6, -69.4, 1.6, 1.6, 'PM946', 0.5),
          ], coils: [{ x: 1.8, y: -69.7, w: 1.2, h: 0.8 }], cans: [] } },
        },
      },
    },
    leads: [
      { slot: 'port_cable', w: 11, pts: [[13, 26.6, 1.5], [13, 26, 1.35], [13, 25.5, 0.5], [13, 25.1, -0.7], [13, 24.6, -1.8], [13, 23.6, U + 0.06], [13, 22, U], [13, 10, U], [13, -14, U], [11.6, -19, U], [7.4, -26, U], [6, -31, U], [6, -45, U]], marks: [[13, 4, 7, 4, U + 0.05, 'MAIN \u25b2'], [6, -40, 7, 4, U + 0.05, 'SUB \u25bc']] },
      { slot: 'port_cable', w: 5.2, pts: [[3.2, -41, U], [2.4, -45, U], [-1, -49, U], [-2.2, -52, U], [-2.2, -56, U], ...low(-2.2, -65)] }, { slot: 'port_cable', w: 5.2, pts: [[8.4, -41, U], [8.2, -45, U], [7.2, -50, U], [7, -55, U], ...low(7, -63.8)] },
      { slot: 'port_cable', w: 4.8, pts: [[8.6, -34, U], [9.6, -37, U], [12, -40.4, U], [16.4, -44, U], [19.2, -47, U], [20.3, -50.6, U], [20.3, -53, U], ...low(20.3, -58.2).slice(1)] },
      wire('strip_white', [[31.8, 41.2, 1.4], [32.6, 38, 1.3], [33.1, 30, 1.2], [33.2, 20, 1.2], [33.2, 0, 1.2], [33.2, -40, 1.2], [33.2, -54, 1.2], [32, -56.8, 1.3], [28.6, -58.4, 1.3], [27.8, -61, 1.3], [27.2, -64, 1.2], [26.4, -65, 1.1]]),
      wire('flex_black', [[-31.4, 32, 1.4], [-32.4, 29.6, 1.2], [-33.1, 24, 0.9], [-33.2, 10, 0.9], [-33.2, -40, 0.9], [-33.2, -54, 0.9], [-31, -56.8, 1], [-14, -56.9, 1], [-10.6, -57.4, 1.1], [-9.5, -61, 1.2], [-9.4, -64, 1.2], [-8.9, -66.2, 1.1]]),
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 1, to: 44, at: [9.5, 27, 37] }],
    fingers: [[33.3, 4, 90], [33.3, -34, 90], [-32.6, 68.6, -90], [-32.6, 62.4, -90], [-32.6, 56.2, -90], [-32.6, 46, -90]],
    cables: [
      { joint: 'screen', w: 11, material: 'flex_black', pts: [[-23, -9, -2.72], [-23, -6.4, -2.7], [-23, -4.8, -2.5], [-23, -3.2, U - 0.02], [-23, -1, U], [-23, 12, U], [-23, 23, U], [-23, 24.2, U + 0.1], [-23, 24.9, -1.6], [-23, 25.3, -0.5], [-23, 25.6, 0.7], [-23, 26.2, 1.4], [-23, 27, 1.54]] },
      { joint: 'port', from: 'port_cable', w: 9, pts: [[13, 26.7, 1.5], [13, 27.3, 1.54]] }, ...[['port_low', -2.2, -65], ['port_low2', 7, -63.8], ['sim_low', 20.3, -58.2]].map(([joint, x, y]) => ({ joint, from: 'port_cable', w: 5, pts: [[x, y + 0.8, 0.93], [x, y - 0.4, 0.9]] })),
      { joint: 'speaker', from: 'loudspeaker', w: 2.4, material: 'flex_amber', pts: [[-9.7, -60.6, 1.3], [-9.2, -61.2, 1.1], [-8.4, -61.8, 0.92]] },
      { joint: 'light_sensor', from: 'sensor_cover', w: 2.6, material: 'flex_black', pts: [[2.8, 60.6, 0.4], [2.8, 60, 1.1], [2.8, 58.8, 1.54]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[31.7, 41.4, 1.4], [31.2, 42.2, 1.44]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, pts: [[-31.4, 32.2, 1.4], [-31.1, 33, 1.44]] },
      { joint: 'aerial_low1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[26.2, -65.1, 1.1], [25.4, -65.6, 0.87]] }, { joint: 'aerial_low2', from: 'antenna_cable', w: 0.72, round: true, pts: [[-8.8, -66.4, 1.1], [-8.2, -66.9, 0.87]] },
      { joint: 'battery', w: 4.4, material: 'flex_amber', pts: [[-13, 21.4, 2.3], [-13, 23.6, 2.24], [-13, 25, 1.9], [-13, 26.4, 1.6], [-13, 27.8, 1.52]] }, { joint: 'battery_2', from: 'battery', w: 4.4, material: 'flex_amber', pts: [[23.6, 21.4, 2.3], [23.6, 23.6, 2.24], [23.6, 25, 1.9], [23.6, 26.4, 1.6], [23.6, 27.8, 1.52]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-33.4, 40.4, 0], [-33, 40, 1.1], [-32.4, 39.4, 1.52], [-31.8, 38.8, 1.54]] },
      { joint: 'front_camera', w: 4.4, material: 'flex_black', pts: [[1.4, 70.5, 0.2], [1.4, 70.1, 1.1], [1.4, 69.4, 1.5], [1.4, 68.4, 1.54]] },
      { joint: 'camera_main', w: 5, material: 'flex_black', pts: [[-24.8, 57, -1.8], [-24.8, 56, -1.86], [-24.8, 50, -1.86], [-24.8, 43.6, -1.86], [-24.8, 42.7, -1.5], [-24.8, 42.3, -0.4], [-24.8, 42.1, 0.7], [-24.8, 41.6, 1.4], [-24.8, 40.6, 1.54]] }, { joint: 'camera_wide', w: 4.4, material: 'flex_black', pts: [[-18, 43.2, 0], [-18, 42.7, 0.9], [-18, 41.6, 1.5], [-18, 40.6, 1.54]] }, { joint: 'camera_tele', w: 4.4, material: 'flex_black', pts: [[-7.4, 59, 0], [-7.4, 58.5, 0.9], [-7.4, 57.4, 1.5], [-7.4, 56.6, 1.54]] },
    ],
    covers: [
      { slot: 'sensor_cover', z: 0.36, t: 0.14, film: true, material: 'flex_black', outline: tight([[1.4, 60.4], [4.4, 60.4], [4.4, 68.4], [6.6, 75.4], [6.6, 77.3], [4.4, 77.3], [4.4, 75.4], [4.2, 69], [1.4, 65.6]]), windows: [], sheets: [] },
      { slot: 'lower_cover', z: 1.85, t: 0.3, material: 'port_insert', outline: [[-11.6, -76.6, 1], [30.6, -76.6, 2.4], [33.8, -72.4, 3], [33.8, -58.2, 1], [-4.4, -58.2, 1], [-4.4, -64.6, 0.6], [-11.6, -64.6, 0.8]], windows: [], print: 'UMF20', label: [22, -61, 4, 2],
        aerials: { boxes: [[18.4, -75.4, 11, 2]], rings: [[18.4, -71.4], [28, -66]], polys: [[[-5.4, -74], [5.4, -74], [5.4, -68.4], [-1, -68.4], [-1, -66], [-5.4, -66]]] }, boxes: [['sticker_black', 4.4, -61.4, 9, 4, 2.14, 2.2]] },
    ],
    screws: [...screws('coil', 'coil', COVER, 4.2, 2.48, { post: false }), ...screws('lower_cover', 'lower_cover', FOOT, 4, 2.16, { under: 0.7, post: false }), ...screws('loudspeaker', 'loudspeaker', EARS, 3.4, 1.81, { under: 0.7, post: false })],
    screen: { ...base.inside.screen, z: 2.79, driver: { x: -23, y: -8.6, w: 13.4, h: 9 }, sheet: box(-31.8, -57, 31.8, 77), sensor: { x: 6, y: 76 } },
    order: {
      parts: {
        screen: { under: floor, bond: ['glue', 8] }, // its cable runs under the battery
        coil: { under: lid }, lower_cover: { under: lid }, sensor_cover: { under: open, bond: ['tape', 1] }, port_cable: { under: floor, bond: ['tape', 1] }, antenna_cable: { under: loose, bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: foot },
        vibration_motor: { under: open, bond: ['tape', 1] }, port: { under: foot }, port_board: { under: foot }, rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: open }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port_board', under: ['port_board'], bond: ['solder', 4] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { screen: open, port: open, port_low: foot, port_low2: foot, sim_low: foot, speaker: foot, light_sensor: open, aerial_1: open, aerial_2: open, aerial_low1: foot, aerial_low2: foot, battery: open, battery_2: open, buttons_right: open, front_camera: open, camera_main: open, camera_tele: open, camera_wide: open },
    },
    simReader: { x: 22, y: -67.6, w: 14.4, h: 12.6, a: -90, low: true, z: -0.45 },
  },

  board: { // main board right of and below the cameras; its edge follows the frame, its parts are laid out by us
    seed: 170, z: [top, LOW], colour: 'black',
    outline: [[-32.8, 26.4], [33, 26.4], [33, 59.6], [4.4, 59.6], [4.4, 69.8], [-1.8, 69.8], [-1.8, 57.8], [-12.6, 57.8], [-14.8, 55.4], [-14.8, 41.9], [-32.8, 41.9]],
    openings: [], holes: COVER.slice(3).map(([x, y]) => ({ x, y, r: 0.85 })),
    sockets: [
      { joint: 'screen', x: -23, y: 29.2, n: 36 }, { joint: 'port', x: 13, y: 29.4, n: 40 }, { joint: 'battery', x: -13, y: 29.6, n: 8, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: 23.6, y: 29.6, n: 8, W: 2.6, pitch: 0.5 }, { joint: 'buttons_right', x: -31, y: 37.2, n: 6, W: 1.6 }, { joint: 'light_sensor', x: 2.6, y: 57, n: 12 }, { joint: 'front_camera', x: 1.3, y: 66.4, n: 20 },
      { joint: 'camera_main', x: -25.2, y: 38.6, n: 24 }, { joint: 'camera_wide', x: -18.4, y: 38.6, n: 20 }, { joint: 'camera_tele', x: -7.4, y: 54.6, n: 18 }, { joint: 'aerial_1', ...coax, x: 30.8, y: 43, tail: -30 }, { joint: 'aerial_2', ...coax, x: -30.9, y: 33.8, tail: 210 },
    ],
    faces: {
      front: {
        density: 0.8,
        chips: [
          { ...chip('power', 4, 48, 5.6, 5.6, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 12.6, 48.6, 5, 5, 'PMX65Q'), chip('codec', 4, 39.4, 4, 4, 'DSP843'), chip('charge2', 11, 39, 4.6, 4.6, 'SCP77 2003'), chip('charge3', 20, 38.6, 4.6, 4.6, 'WPR5936'), chip('gate', 20.6, 46, 3, 3, 'PM946', 0.5), chip('front_amp', 28, 47.6, 4.4, 3.6, 'FEM8245'), chip('front_amp2', 28.4, 53.4, 4, 3.4, 'FEM5844'),
          chip('left_gate', -23, 34, 2.4, 2.4, 'PM946', 0.5), chip('left_gate2', -27.6, 34, 2.6, 2.6, 'PM616', 0.5), chip('nfc', -8.6, 38.6, 3.6, 3.6, 'NFC210', 0.6), chip('left_gate3', -9, 45, 3, 3, 'DPS657', 0.5), chip('tele_power', -8.4, 50.4, 2.4, 2, 'PM616', 0.5), chip('line', 19, 57, 2.4, 2.4, 'PM946', 0.5), gold('spring0', -6, 34, 1.2, 2.4, 0.9), gold('spring1', 28.8, 57, 2, 1.4, 0.9), gold('spring2', 28.8, 33, 1.2, 2, 0.9), gold('spring3', 9, 57.4, 2.4, 1.4, 0.9),
          tin('clip0', -18.4, 34, 0.9, 1.8, 0.8), ...[[-26.6, 31.8], [-12.6, 36.8], [-2, 28.6], [8, 32.6], [14.4, 57.6], [32, 32.6], [-4, 45]].map(([x, y], i) => gold(`test${i}`, x, y, 1.1, 1.1, 0.3)),
        ],
        coils: [{ x: -12.4, y: 46.4, w: 1.6, h: 2 }, { x: 18.4, y: 31.4, w: 1.6, h: 1.2 }, { x: -1.6, y: 32, w: 1.6, h: 1.2 }],
        cans: [can({ id: 'supply', t: 1.35, pits: [[-11, 8.6], [11, 8.6], [11, -8.6], [-11, -8.6]], films: [['phone_copper', box(1, 45, 9, 52)], ['sticker_black', box(12, 36.6, 21, 43)]] }, [[-1.6, 34.4], [24.2, 34.4], [24.2, 54.4], [-1.6, 54.4]])],
      },
      inner: { // screen side: processor with the memory on it over the gold windows of the frame, storage beside it
        density: 0.78,
        chips: [
          chip('processor', 0.2, 45.4, 13, 13, 'QUORK SD8G2', 0.5), { ...chip('ram', 0.2, 45.4, 12, 12, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: -3.8, y: 32.4, w: 13, h: 9.6, t: 0.95 }, { ...chip('charge', 14.4, 32, 4.6, 4.6, 'SCP77 2003'), slot: 'charge_chip' }, chip('transceiver', 20.6, 46, 7, 7, 'TRX735'), chip('wifi', 12.8, 48.6, 4.6, 5, 'MGW1232'), chip('amp', 28.4, 46, 4.4, 5, 'FEM8245'), chip('amp2', 13, 40.6, 4, 3.6, 'FEM5844'),
          chip('sound', -23.6, 34, 3.8, 3.4, 'DSP843'), chip('sound_amp', -18.4, 32, 2.6, 2.4, 'AMP537', 0.5), chip('secure', -18.6, 36.4, 2.6, 2.6, 'STC1A3', 0.6), chip('camera_power', -11.4, 47.4, 2.6, 3, 'DPS657'), chip('motion', 1.4, 64, 2.6, 2.6, '6AXIS', 0.6), chip('low_gate', 21, 31.6, 2.6, 2.6, 'PM616'), chip('low_gate2', 26, 33.6, 2.4, 3, 'PM946', 0.5), chip('gate3', 29, 55, 3, 2.6, 'PM616', 0.5), chip('gate4', 16, 57, 3.4, 2, 'PM946', 0.5),
        ],
        coils: [{ x: 9.4, y: 35, w: 1.8, h: 1.6 }, { x: 9.4, y: 31.4, w: 1.8, h: 1.6 }, { x: -11.2, y: 41.4, w: 1.6, h: 2 }, { x: 1.4, y: 60.4, w: 2, h: 1.6 }, { x: 10, y: 57, w: 2, h: 1.6 }],
        cans: [can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-14.6, 6.4], [-14.6, -6.4], [2.6, -7], [14, 6.6]], films: [['phone_copper', box(-4, 41, 6, 50)]] }, [[-8, 37.9], [24.8, 37.9], [24.8, 53.4], [-8, 53.4]], true)],
      },
    },
    wet: 'battery', wetSpots: [[-16, 28, 2, 1], [9, 30, 2, 1], [28, 36, 1.4, 1]], short: { side: 'front', x: 26, y: 33.6 }, scrape: [-28, 29, 28, 2],
  },
};
