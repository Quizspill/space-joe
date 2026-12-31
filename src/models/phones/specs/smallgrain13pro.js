// Smallgrain 13 Pro (names.companies.smallgrain.devices.smallgrain13pro): the big sister of the Smallgrain 13, with a ceramic back, a screen curved at the sides and the same
// square island with fine lines around three equally sharp cameras; the main one is huge. Inside: a black cover with silver plates over a board that wraps round
// the cameras on three sides. The charge port hangs on a very wide cable that also has a plug for the small board; a second cable crosses over it.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in repair-guide photos.
import { can } from './milkyway22.js';
import { LETTERS } from './smallgrain12.js';
import { spec as base } from './smallgrain12pro.js';
import { spec as small } from './smallgrain13.js';
import { screws } from './milkyway21.js';
const top = 0.6, LOW = -0.1, PORT = 0.05, F = 2.36, G = 2.48, LX = -18.6, WX = 0.4, I = base.inside;
const COVER = [[-28.8, 73.8], [7, 71.1], [-29, 59.2], [0, 28.6], [29.7, 28.7], [31.2, 49.1]], SILVER = [[-12, 74.6], [29, 72.2], [-3.8, 51.2], [18.5, 57.9], [-24.5, 29.8]];
const EARS = [[-7.2, -74.4], [7, -74.4]], FOOT = [[-32.3, -60.2], [-32.3, -71.6], ...EARS, [9.8, -60.4], [26.2, -60.6], [28.9, -74.4]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const glass = ['back_glass'], open = [...glass, 'coil'], foot = [...glass, 'loudspeaker'], cables = [...open, 'loudspeaker', 'screen_cable'], loose = [...cables, 'port_board', 'port'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };

export const spec = {
  ...base, id: 'smallgrain13pro',
  size: { w: 74.6, h: 162.9, d: 8.38 }, corner: { r: 9.4, ramp: 0.3 }, glassIn: 3.39,
  frame: { ...base.frame, flat: 2.2, lip: 3.49, shelf: 2.89 },
  front: { ...base.front, cut: { ...base.front.cut, y: 75 } },
  back: { material: 'phone_smallgrain13pro_back', curve: 3 }, screenMaterial: 'phone_smallgrain13pro_screen', batteryMaterial: 'phone_smallgrain13pro_battery', boardMaterial: 'phone_smallgrain13pro_board',
  camera: {
    ...base.camera, strokesMaterial: 'lens_ring', x: -9.6, y: 54.9, w: 44, h: 43, r: 9,
    pills: [[-9.2, 0, 0.3, 42, 0.14, 'lens_ring_dark', 0.02], [-20.4, 0, 21.6, 0.3, 0.14, 'lens_ring_dark', 0.025], [0, -12.2, 7.6, 2.4, 1.2, 'flash_lens', 0.04]], strokes: LETTERS(0, 0, 1.2).map(([x, y, w, h]) => [y - 2.5, -6.6 - x, h, w]),
    lenses: [{ name: 'main', x: LX, y: -10.3, r: 9.4, rise: -0.4 }, { name: 'tele', x: LX, y: 9.3, r: 6.2, rise: -0.6 }, { name: 'ultrawide', x: WX, y: 9.1, r: 5.2, rise: -0.7 }],
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 33, len: 20.4, w: 1.9 }, { name: 'button_power', side: 'right', y: 10.4, len: 9.4, w: 1.9 }],
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.55, x: [13.6, 15.4, 17.2, 19, 20.8, 22.6] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [9.4] }, ...base.sides.meshes.slice(2)],
  },
  variants: small.variants.filter(({ gb, ram }) => ram.gb === 12 || gb < 200).map(({ priceTimes, ...v }, i) => ({ ...v, priceTimes: [1, 1.08, 1.16][i] })),
  colours: { black: { back: '#17181a', bump: '#0f1011', metal: '#2b2c30', band: '#1b1c1f' }, white: { back: '#f1f1ee', bump: '#e6e6e2', metal: '#d3d4d4', band: '#b6b8b9' }, green: { back: '#c9d8c8', bump: '#bccdbb', metal: '#bccabb', band: '#9bab9a' } },

  inside: {
    ...I, z: { plate: [-2.44, -2.2], top: 2.5 },
    plateHoles: [[0, 74.6, 7, 5.4], [33.45, -66.6, 1.2, 9.6, 0.5], [-10.2, -62, 1.3, 5, 0.6], [15.4, 67.2, 9.4, 13]], ribs: [[-14, 25.4, 30, 0.4, 1.2], [-20, -57.4, 20, 0.4, 1]],
    floor: [ // black sheet in a copper frame under the cameras; speckled foam strip and grey paste; dotted glue sheet with a pale edge and a copper-coloured heat plate under the battery
      ['phone_copper', [[-31, 33.4], [-6.4, 33.4], [-6.4, 38], [-5.6, 40], [-5.6, 51], [-7.4, 56], [-11.4, 56], [-11.4, 71], [-26, 71], [-26, 55.9], [-31, 55.9]]], ['sticker_black', [[-30.2, 34.4], [-7.6, 34.4], [-7.6, 55], [-13, 55], [-13, 70.2], [-25.2, 70.2], [-25.2, 55], [-30.2, 55]], 0.03],
      ['foam_tape', [[-4.8, 33.6], [-3, 33.6], [-3, 41.6], [0, 44.4], [0, 50.8], [2, 52.6], [18.4, 52.6], [18.4, 33.6], [20.2, 33.6], [20.2, 54.4], [1.2, 54.4], [-1.8, 51.6], [-1.8, 45], [-4.8, 42]].map((q) => [...q, 0.4])],
      ['graphite_sheet', [[2, 42], [8, 40], [9, 37.4], [15, 37.4], [15.4, 50.6], [2.4, 50.8]]], ['graphite_sheet', box(21, 34, 26, 37.4)], ['flex_amber', box(1.4, 27.4, 8, 31)], ['flex_amber', box(21, 27.4, 25.4, 32.6)], ['flex_amber', box(21.6, 38.4, 27.6, 41.8)], ['strip_white', box(21.8, 44.4, 27.4, 51.4)], ['foam_tape', box(5.6, 62.4, 8.4, 67.4)],
      ['strip_white', box(-24, -50.4, 29, 17.4)], ['glue_dots_slate', box(-23, -49.4, 28, 16.4), 0.03], ['glue_dots_copper', [[-13, -32.6, 3], [21, -32.6, 3], [21, 10], [27.4, 16.6], [27.4, 21.6], [-13, 21.6]], 0.06], ['flex_amber', [[-10.6, 16.6], [18, 16.6], [18, 24], [-8.8, 24]], 0.09],
    ],
    coil: {
      x: -2, y: -4, r: 25, bracket: {
        z: 2.22, sheetZ: 2.96, plateMaterial: 'port_insert', filmMaterial: 'stiffener_steel', springs: [[27.4, 43], [27, 62]],
        plates: [[[-32.4, 27.2], [32.8, 27.2], [33.4, 29], [33.4, 70], [29, 76.8], [-26.8, 76.8], [-32.4, 71.6]]],
        cuts: [[[-31.2, 32.6], [-6, 32.6], [-6, 56.4], [-11.2, 56.4], [-11.2, 71.3], [-26.2, 71.3], [-26.2, 56.4], [-31.2, 56.4]], box(-5.2, 58.3, 6, 69.7), box(9.6, 55.4, 16.4, 59.8)],
        films: [
          [[5.6, 34], [9.6, 34], [9.6, 54], [2, 54], [2, 50.6], [5.6, 48.2]], box(-5.4, 34, 4.6, 37.2), box(-26, 72.2, -14.4, 74), [[9.4, 61.2], [20, 61.2], [20, 72.6], [9.4, 72.6]], [[24, 57], [28.4, 57], [28.4, 68.6], [26, 70.2], [26, 75], [22.4, 75], [22.4, 66]],
          [[24.8, 33], [31.8, 33], [31.8, 40.4], [29, 40.4], [29, 46.6], [24.8, 46.6]], box(-32, 64.2, -28, 67.4), box(-3.6, 71, 1.4, 73.6), box(26.2, 30.6, 27.6, 32.6),
        ].map((o) => o.map((q) => [...q, 0.3])),
        labels: [['sticker_black', box(-5.6, 38.4, 5.2, 46.8)], ['strip_white', box(-4.4, 40.2, 4.2, 44.8).map((q) => [...q, 2.2])], ['sticker_black', box(-5, 52.6, 1.2, 57.4)], ['phone_copper', box(13.4, 47.2, 16, 49.8).map((q) => [...q, 1.2])], ...[63.6, 66.4, 69.2].map((y) => ['sticker_black', box(10.4, y, 18.8, y + 1).map((q) => [...q, 0.4])])],
        patches: [[-1.8, 54.8, 1.2, 2], [1, 48.2, 1.8, 1.3], [7.6, 37, 1.4, 1.4], [7.6, 41, 1.4, 1.4], [7.6, 45, 1.4, 1.4], [7.4, 52, 1.6, 1.6]],
        sheet: [[-28.7, -35.4, 3], [30.4, -35.4, 3], [30.4, 22, 3], [18.8, 22.4], [18.8, 26.6], [-24, 26.6], [-24, 20.8], [-28.7, 20.4]], paper: box(-2.8, -11.6, 3.4, -5.4), paperMaterial: 'strip_white', dots: [],
      },
    },
    lid: { plain: true, films: [[6, -4, 50, 60, 3], [23, 50, 16, 40, 2], [0, -60, 60, 22, 2]], leads: [], hooks: [], boxes: [['stiffener_steel', -9.6, 54.9, 41, 40, 3.04, 3.16, 7], ['foam_tape', 8, 12, 12, 24, 3.04, 3.16], ['strip_white', 17, -20, 7, 7, 3.08, 3.14], ['foam_tape', 4, -58, 30, 14, 3.04, 3.16]] },
    battery: {
      foil: false, outline: box(-31.6, -56.6, 31.7, 24.6), r: 2, z: [-2.02, 2.12], belly: [0, -16], bellyR: [19, 30], guard: [0, 24.6, 0, 40], tape: [],
      sheets: [ // black band over the electronics at the top; the orange pull tab B at the side; clear ribbed sleeve on the other side
        ['sticker_black', box(-30.8, 18, 31, 24), 0], ['flex_amber', [[-31.2, -34.6], [-22.2, -34.6], [-22, -27], [-23.4, -14], [-25.6, -0.2], [-31.2, -0.2]].map((q) => [...q, 0.6]), 0], ['strip_white', box(-28.6, -18.4, -26.6, -16.4), 1],
        ['foil_slate', [[26, -55], [31.2, -55], [31.2, 17], [28.6, 17], [28, 14], [26, 11.6]], 0], ...Array.from({ length: 22 }, (_, i) => ['tape_black', box(26.8, -53.6 + i * 2.95, 30.8, -52 + i * 2.95).map((q) => [...q, 0.3]), 1]),
      ],
    },
    cameras: [
      { name: 'main', x: LX, y: 44.6, w: 24, h: 22.4, z: [-1.9, 2.15], comb: 0, face: 'shield_can', lensR: 9 }, { name: 'tele', x: LX, y: 64.2, w: 13.4, h: 12.8, z: [-1.6, 2.1], comb: 0, face: 'shield_can', lensR: 5 }, { name: 'ultrawide', x: WX, y: 64, w: 10.4, h: 10.4, z: [-2.2, -0.72], comb: 0, face: 'shield_can', lensR: 4.2 },
    ],
    cameraPlate: [{ square: true, z: 1.85, material: 'stiffener_steel', outline: [[-31.1, 32.8], [-6.1, 32.8], [-6.1, 56.3], [-11.3, 56.7], [-11.3, 71.2], [-26, 71.2], [-26, 56.7], [-31.1, 56.3]].map((q) => [...q, 0.6]), field: [LX, 56.8, 6, 0.8], marks: [] }],
    frontCamera: { x: 0, y: 75, w: 7.6, h: 6.6, z: [-1.65], modules: [{ name: 'camera', x: 0, y: 75, w: 6, h: 5.6, z: 1.6 }] },
    speakers: [
      { // ear speaker: a steel box with a black pad and a blue vent
        slot: 'earpiece', outline: box(10.5, 62, 20.4, 76), z: [0.6, 1.8], mouth: [15.4, 78.6, 9, 0.7], deep: [[15.4, 69, 9.2, 13, -1.85]], contacts: [], window: [15.4, 69, 8, 12], boxes: [['sticker_black', 15.4, 65.6, 8, 5.4, 1.78, 1.86], ['cable_blue', 15.8, 73, 3, 3, 1.78, 1.84], ['flex_amber', 14, 61.4, 3, 1, 0.9, 1.1]], aerials: { boxes: [], rings: [], polys: [] },
      },
      { // black housing over the whole bottom: loudspeaker at one end with a long black film lying on the battery, white label on a steel shield
        ...I.speakers[1], outline: [[-33.8, -72.6], [-30.4, -78], [27, -78], [31, -77], [33.9, -73.2], [33.9, -58.6], [32.6, -57.4], [-33.8, -57.4]], mouth: [-19.4, -78.5, 13, 1], window: [-19.2, -65, 11, 8], label: [-0.4, -61.6, 4, 4],
        boxes: [['stiffener_steel', 11.6, -65.4, 13, 9.4, 2.22, 2.32], ['strip_white', 10.8, -66.4, 10, 5.4, 2.32, 2.36], ['stiffener_steel', 17, -59.4, 3.4, 2.8, 2.22, 2.32], ['sticker_black', -14, -64.4, 18, 10, 2.24, 2.3], ['foam_tape', -4, -69, 7, 3, 2.22, 2.3], ['stiffener_steel', -22, -71, 18, 2.6, 2.22, 2.3], ...[[22, -62], [24, -66], [22.4, -69.6], [28.6, -63], [30.6, -66], [28, -69.4]].map(([x, y]) => ['strip_white', x, y, 1, 1, 2.22, 2.28])],
        aerials: { boxes: [[-19, -76.8, 12, 0.9], [18, -76.8, 9, 0.9]], rings: [[-9, -62]], polys: [] },
      },
    ],
    motor: { print: 'M50', x: -0.5, y: -63, w: 14.6, h: 9, z: [-2.16, 0.6], face: 0.7 },
    portFlex: {
      ...I.portFlex, own: { ...I.portFlex.own, y: -71.35, ears: [{ x: -6, y: -71.35, z: -0.55 }, { x: 6, y: -71.35, z: -0.55 }] },
      sockets: [
        { joint: 'port_low', x: 19.8, y: -62.6, n: 48, z: PORT }, { joint: 'link_low', x: 20.8, y: -68, n: 62, z: PORT }, { joint: 'screen', x: 30.5, y: -66.6, n: 48, a: 90, z: PORT }, { joint: 'finger', x: 10.4, y: -66, n: 28, a: 90, z: PORT }, { joint: 'aerial_low', ...coax, x: 22.6, y: -72.2, z: PORT, tail: 180 }],
      board: { // small board with the card reader under it, on one side of the port
        seed: 136, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[5.2, -77.2], [30.6, -77.2], [33, -74], [33, -58.4], [7.4, -58.4], [7.4, -70], [5.2, -72.8]],
        holes: FOOT.slice(3).map(([x, y]) => ({ x, y, r: 0.85 })),
        faces: { front: {
          density: 0.75, chips: [
            tin('low_can', 14, -64.8, 1.2, 1.6, 0.6), chip('gate', 10.2, -71, 2.6, 1.2, 'PM946', 0.5), chip('switch', 25, -74.6, 1.6, 1.6, 'PM616', 0.5), chip('guard', 27.4, -63.4, 1.2, 1.2, 'AMP537', 0.45), chip('motor_driver', 12, -76, 1, 1.2, 'DPS657', 0.45),
            gold('spring0', 12.8, -63.6, 1.2, 1.5), gold('spring1', 12.8, -68.4, 1.2, 1.5), gold('spring2', 10.2, -75.8, 1.5, 1.6), gold('spring3', 26.4, -71.6, 2.2, 1.2),
          ], coils: [{ x: 12.6, y: -74, w: 0.9, h: 1.4 }, { x: 21.6, y: -75.6, w: 0.9, h: 1.4 }], cans: [can({ id: 'boost', t: 1.1, pits: [[-2, 0.6], [2, -0.8]] }, [[13.8, -76.4], [20, -76.4], [20, -73.4], [17.8, -73.4], [16.8, -72], [13.8, -72]])],
        } },
      },
    },
    leads: [
      { slot: 'port', w: 10.4, pts: [[0.2, -69.5, -0.4], [0.2, -69.35, 0.4], [0.2, -68.3, 1], [0.2, -65.7, 1.1], [0.1, -60.6, 1.1], [0, -59, 1.25], [0, -57.9, 1.7], [0, -56.7, 2.15], [0.2, -54.4, F], [1.4, -49, F], [4.4, -40, F], [7.2, -31, F], [9, -22, F], [9.8, -12, F], [9.9, 0, F], [9.9, 22.4, F]], marks: [] },
      { slot: 'port', w: 19.4, pts: [[13.6, -33, F - 0.05], [13.7, -24, F - 0.05], [13.7, 0, F - 0.05], [13.7, 8, F - 0.05], [13, 13, F - 0.05]], marks: [[13.6, -2, 7, 4, F + 0.06, 'MAIN \u25b2'], [19.4, -36, 7, 4, F + 0.06, 'SUB \u25bc']] }, // the same cable, much wider in the middle
      { slot: 'port', w: 8.2, pts: [[19.2, -29, F], [19.6, -40, F], [19.7, -53.6, F], [19.8, -56.2, 2.15], [19.8, -57.4, 1.6], [19.8, -58.6, 1.2], [19.8, -60, 1.12]], marks: [] },
      { slot: 'screen_cable', w: 9, pts: [[-15.8, 25.2, 2.1], [-15.7, 23, 2.4], [-15.5, 20, G], [-14.8, 14, G], [-12.4, 7, G], [-9.4, 0, G], [-8.2, -8, G], [-8, -30, G], [-7, -36.4, G], [-3.4, -42, G], [2.4, -46, G], [9, -48.6, G], [14.6, -51, G], [18.4, -53.8, G], [20, -56, 2.3], [20.5, -57.6, 1.95], [20.7, -59.4, 1.55], [20.8, -63, 1.48], [20.8, -65.4, 1.4]], marks: [[-8.2, -4, 6, 5, G + 0.08, 'MAIN \u25b2'], [-8, -26, 6, 5, G + 0.08, 'SUB \u25bc']] },
      wire('strip_white', [[27.8, 33, 1.5], [30.4, 32.2, 1.7], [32.4, 30, 1.7], [33.7, 26, 1.5], [34.05, 20, 1.2], [34.05, -48, 1.2], [33.6, -54, 1.1], [32, -56.8, 0.95], [28, -57.7, 0.85], [22, -57.9, 0.6], [15.4, -58, 0.7], [14.6, -59.6, 0.92], [14.6, -62, 0.92], [14.9, -65.6, 0.92], [15.2, -69.2, 0.92], [16.6, -70.9, 0.92], [19.4, -71.9, 0.92], [20.8, -72.2, 0.88]]),
      wire('flex_black', [[29.4, 46.8, 1.45], [30.8, 45, 1.4], [32, 42, 1.4], [32.4, 36, 1.4], [33.2, 31, 0.9], [34, 25, 0.4], [34.05, 18, 0.3], [34.05, -48, 0.3], [33.6, -53.4, 0.1], [31.6, -56.2, 0], [27, -57.2, -0.1], [16, -57.3, -0.1], [8.6, -57.4, 0], [6.8, -59, 0.6], [6.6, -62, 0.7], [6.6, -66, 0.6], [5, -69, 0.2], [2, -69.9, 0.05], [-3, -70, 0], [-6, -70.6, -0.02], [-8, -71.4, 0.02]]),
      { ...wire('cable_blue', [[-25.8, 27.6, 1.2], [-22, 27.5, 0.95], [-8, 27.5, 0.95], [-4, 27.6, 0.95], [-2.6, 28.6, 0.95], [-2.2, 30.4, 0.95], [-0.8, 32.4, 0.95], [-0.3, 35, 0.95], [-0.3, 50, 0.95], [0.4, 52, 1], [2.4, 52.6, 1.05], [5.6, 52.8, 1.05], [7.4, 54, 1.05], [8.2, 56, 1.15], [8.4, 57.6, 1.3]]), w: 0.6 }, // stays on the board, round the big shield
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 5, to: 46, at: [10.4, 27, 39] }],
    fingers: [[34.1, 3, 90], [34.1, -48, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 8, material: 'flex_amber', pts: [[34.1, -66.6, -2.85], [34.05, -66.6, -1.4], [33.95, -66.6, -0.1], [33.65, -66.6, 0.75], [32.85, -66.6, 1.02]] },
      { joint: 'finger', from: 'screen', w: 4.4, material: 'flex_black', pts: [[-10.2, -62, -2.85], [-10.15, -62, -1.4], [-10, -62, 0.3], [-9.2, -62.1, 1.15], [-7, -62.3, 1.4], [-3, -63.1, 1.4], [1, -64.4, 1.4], [5, -65.6, 1.4], [8.2, -66, 1.15]] },
      { joint: 'port', w: 10.4, pts: [[9.9, 22.6, F], [9.9, 24.6, 2.25], [9.9, 26.4, 1.9], [9.9, 28, 1.52]] }, { joint: 'port_low', from: 'port', w: 8.2, pts: [[19.8, -60.2, 1.12], [19.8, -61, 1.06]] },
      { joint: 'link', from: 'screen_cable', w: 9, pts: [[-15.8, 25.4, 2.1], [-15.8, 27, 1.8], [-15.8, 28.4, 1.52]] }, { joint: 'link_low', from: 'screen_cable', w: 9, pts: [[20.8, -65.6, 1.38], [20.8, -66.6, 1.15]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, pts: [[29.3, 46.9, 1.45], [28.9, 47.2, 1.33]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[27.7, 33.05, 1.5], [27, 33.2, 1.35]] }, { joint: 'aerial_low', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[21, -72.2, 0.86], [21.6, -72.2, 0.78]] },
      { joint: 'aerial_3', from: 'antenna_cable', w: 0.6, round: true, material: 'cable_blue', pts: [[-26, 27.6, 1.22], [-26.6, 27.6, 1.32]] }, { joint: 'aerial_4', from: 'antenna_cable', w: 0.6, round: true, material: 'cable_blue', pts: [[8.4, 57.8, 1.31], [8.4, 58.4, 1.33]] },
      { joint: 'battery', w: 3.4, pts: [[-28, 21.4, 2.24], [-12, 21.4, 2.24], [-7.4, 21.9, 2.24], [-5.8, 23.2, 2.2], [-5.4, 25.2, 1.95], [-5.3, 27.4, 1.62]] }, { joint: 'battery_2', from: 'battery', w: 3.4, pts: [[29.4, 21.4, 2.24], [24.6, 21.4, 2.24], [21.6, 21.9, 2.24], [20.4, 23.2, 2.2], [20.2, 25.2, 1.95], [20.2, 27.4, 1.62]] },
      { joint: 'flash', from: 'coil', w: 2.2, pts: [[4.4, 42.5, 2.52], [8.4, 42.5, 2.52], [11.4, 43.4, 2.52], [12.7, 46, 2.52], [13, 50, 2.52], [13, 53.4, 2.52], [13, 55.4, 2.35], [13, 56.4, 1.95]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-34.9, 30.6, 0], [-34.5, 30.6, 0.9], [-33.7, 30.6, 1.45], [-32.2, 30.6, 1.6]] },
      { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[-3.5, 74, 0.3], [-3.95, 74, 1], [-4.7, 74, 1.42]] },
      { joint: 'camera_main', w: 8, material: 'flex_black', pts: [[-6.8, 43.4, 0.9], [-5.8, 43.4, 1.4], [-4.4, 43.4, 1.52]] }, { joint: 'camera_tele', w: 8, material: 'phone_copper', pts: [[-11.8, 62.8, 0.9], [-10.4, 62.8, 1.4], [-9, 62.8, 1.52]] }, { joint: 'camera_wide', w: 8, material: 'phone_copper', pts: [[2.2, 58.9, 1.1], [2.2, 58, 1.42], [2.2, 57.2, 1.52]] },
    ],
    covers: [
      { // tiny board with the microphone on the other side of the port, at the end of the black wire
        slot: 'sensor_cover', z: -0.5, t: 0.4, material: 'pcb_black', outline: [[-14, -76.8], [-5.2, -76.8], [-5.2, -73], [-7.4, -70.6], [-12, -70.6], [-14, -73]], windows: [[...EARS[0], 1.8, 1.8]],
        boxes: [['nickel_can', -10.4, -74.8, 2.6, 3.4, -0.12, 0.75], ['contact_gold', -13, -75.6, 1.2, 1.4, -0.14, 0.6], ['contact_gold', -8.9, -71.6, 1.6, 1.2, -0.14, 0.05], ['sticker_black', -11.8, -71.6, 1.2, 1, -0.12, 0.2]],
      },
    ],
    screws: [...screws('coil', 'coil', COVER, 5.2, 2.37, { post: false }), ...screws('coil_silver', 'coil', SILVER, 4, 2.37, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 3.4, 2.27, { under: 0.7, post: false })],
    screen: { ...I.screen, z: 2.69, sheet: box(-33, -54, 33, 77.4) },
    order: {
      parts: {
        coil: { under: glass }, sensor_cover: { under: foot }, screen_cable: { under: [...open, 'loudspeaker'] }, antenna_cable: { under: [...open, 'loudspeaker'], bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: glass }, vibration_motor: { under: loose, bond: ['tape', 1] }, port: { under: [...cables, 'port_board'] }, port_board: { under: cables },
        rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: [...open, 'screen_cable'] }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port_board', under: ['port_board'], bond: ['solder', 4] }, ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { screen: foot, finger: foot, port: open, port_low: [...foot, 'screen_cable'], link: open, link_low: foot, aerial_1: open, aerial_2: open, aerial_3: open, aerial_4: open, aerial_low: foot, battery: open, battery_2: open, flash: glass, buttons_right: open, front_camera: open, camera_main: open, camera_tele: open, camera_wide: open },
    },
    simReader: { ...I.simReader, x: 20.4, y: -68 },
  },

  board: {
    seed: 135, z: [top, LOW], colour: 'black',
    outline: [[-31.2, 26.4], [32.8, 26.4], [33.5, 28], [33.5, 70], [29, 77], [20.9, 77.2], [20.9, 60.8], [10, 60.8], [10, 77.2], [5.2, 77.2], [5.2, 70.6], [-3.6, 70.6], [-3.6, 77.2], [-27.6, 77.2], [-32, 73.2], [-32, 57.6], [-26.6, 57.6], [-26.6, 71.6], [-9.9, 71.6], [-9.9, 57.4], [-5.4, 56.4], [-5.4, 32.6], [-31.2, 32.4]],
    holes: [...COVER, ...SILVER].map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'port', x: 9.9, y: 29.6, n: 62 }, { joint: 'link', x: -15.8, y: 30, n: 60 }, { joint: 'battery', x: -5.3, y: 29.6, n: 12, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: 20.2, y: 29.6, n: 14, W: 2.6, pitch: 0.5 },
      { joint: 'camera_main', x: -2.6, y: 43.4, n: 46, a: 90 }, { joint: 'camera_tele', x: -7.2, y: 62.8, n: 44, a: 90 }, { joint: 'camera_wide', x: 2.2, y: 55.4, n: 40 }, { joint: 'front_camera', x: -6.4, y: 74, n: 24, a: 90 }, { joint: 'flash', x: 13, y: 58, n: 20 }, { joint: 'buttons_right', x: -30, y: 30.6, n: 8, W: 1.6, a: 90 },
      { joint: 'aerial_1', ...coax, x: 28.2, y: 47.6, tail: -40 }, { joint: 'aerial_2', ...coax, x: 26.2, y: 33.3, tail: 0 }, { joint: 'aerial_3', ...coax, x: -27.6, y: 27.8, tail: 0 }, { joint: 'aerial_4', ...coax, x: 8.4, y: 59.4, tail: -90 },
    ],
    faces: {
      front: { // back of the board: power chips and radio under six shields; a gold pad where the wide camera rests
        density: 0.9,
        chips: [
          { ...chip('power', 4.4, 46.6, 5.4, 5.4, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 11.6, 39.6, 5.2, 5.2, 'PMX65Q'), chip('power3', 4.4, 37.4, 4.4, 4, 'PM616'), { ...chip('charge', 21.6, 42.6, 6, 5.4, 'SCP77 2003'), slot: 'charge_chip' }, chip('charge2', 11.4, 47, 5.2, 5, 'SCP77 2003'), chip('wireless', 19.2, 33.6, 3, 2, 'WPR5936', 0.6),
          chip('front_end', 25.2, 55.4, 5, 5, 'FEM8245', 0.8), chip('front_end2', 25.6, 65.6, 4, 4, 'FEM5844'), chip('sound', 17.4, 49.4, 1.8, 2, 'AMP537', 0.5), chip('sound2', 26.9, 39.6, 1.2, 1.8, 'AMP537', 0.5), chip('nfc_amp', 31.2, 58.4, 1.8, 2.2, 'AMP537', 0.5), chip('switch', 30.4, 40.4, 1.4, 1.6, 'PM616', 0.5), chip('gate', -3.2, 48.9, 1, 1, 'PM946', 0.45), chip('gyro', 19.8, 49.2, 1.2, 2, 'STC1A3', 0.8), chip('guard', 22.6, 73, 1.4, 1.6, 'PM946', 0.45),
          { id: 'wide_pad', x: 1.6, y: 63.4, w: 8, h: 9.4, t: 0.1, finish: 'contact_gold', dot: false, balls: false }, { id: 'hall', x: 18.2, y: 53.8, w: 2, h: 1.3, t: 0.9, finish: 'strip_white', dot: false }, { id: 'light', x: 27.6, y: 36.4, w: 2.4, h: 2.2, t: 0.9, finish: 'strip_white', dot: false }, { id: 'light2', x: 31, y: 54.9, w: 1.6, h: 1.2, t: 0.8, finish: 'strip_white', dot: false }, tin('mic', -19.6, 74, 2.4, 3.6, 0.9), tin('small0', -16.8, 73.6, 1.6, 1.8, 0.6),
          ...[[-23, 75.4], [-15, 75.4], [7.6, 75.4], [22.2, 75.4], [25.4, 75.4]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.5, 2.2)), ...[[32.4, 68.6], [32.4, 66], [32.4, 63.4], [-3.4, 36.8], [-3.4, 34.9], [-1.9, 36.8], [-1.9, 34.9], [31.6, 37.8], [31.6, 34.4]].map(([x, y], i) => gold(`spring${i + 5}`, x, y, 1.1, 1.4)),
          ...[[-25, 73.6], [-14.8, 73], [-30.2, 63.8], [25.8, 72], [30.6, 64.2], [30.8, 60.6], [30.2, 52.3], [32, 44.6], [21.8, 60.2]].map(([x, y], i) => gold(`coax_spare${i}`, x, y, 1.3, 1.3, 0.6)),
        ],
        coils: [{ x: -30.6, y: 61.8, w: 1.4, h: 1 }, { x: 24.4, y: 28.6, w: 1.4, h: 1 }, { x: 29.2, y: 43, w: 1, h: 1.6 }, { x: 7.8, y: 66.6, w: 1.2, h: 1.6 }],
        cans: [
          can({ id: 'power', t: 1.35, pits: [[-5, -10.2], [-2.1, 5.4], [-2.2, 2.8], [1, 0.9], [6.1, 0.8], [5.9, 7.3]] }, [[0.8, 32], [16.2, 32], [16.2, 47.4], [15.6, 48.4], [15.6, 55.2], [11.8, 55.2], [9.4, 52], [0.8, 51.6]]),
          can({ id: 'charge', t: 1.35, pits: [[-2.8, 5.2], [2.8, -4.6]] }, [[17.4, 36.8], [22, 36.6], [22.8, 35.6], [25.6, 35.6], [25.6, 47.6], [17.4, 47.6]]), can({ id: 'wireless', t: 1.35, pits: [[-1.6, -0.9], [1.7, -0.9]] }, box(17.2, 32, 21.8, 35.6)),
          can({ id: 'radio', t: 1.35, pits: [[0, 4.9], [3.2, 1.1]] }, [[21.6, 49.2], [29.2, 49.2], [29.2, 61.4], [23.8, 61.4], [20.2, 55.8], [20.2, 52.4]]), can({ id: 'radio2', t: 1.35, pits: [[2.3, -2.1]] }, [[22.4, 62.6], [29.2, 62.6], [29.2, 69.6], [26.8, 69.6], [25.6, 68.8], [22.4, 68.8]]),
          can({ id: 'corner', t: 1.35, pits: [[-0.7, 1.8]] }, box(-31.4, 65.2, -27.4, 71)),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage and power under one big copper-covered shield; the light sensor on its red seal
        density: 0.85,
        chips: [
          chip('processor', 4, 42.4, 14, 13, 'QUORK SD8G2', 0.5), { ...chip('ram', 4, 42.4, 13.4, 12.4, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 17.6, y: 43.6, w: 11, h: 11.5, t: 0.95 }, chip('power4', 18, 32.4, 4.6, 4.6, 'PMX65Q'), chip('power5', 10, 32, 4.4, 4, 'PM616'), chip('codec', 5.4, 52, 4, 2.6, 'DSP843'), chip('screen_power', 13.4, 52, 4, 2.6, 'DPS657'),
          chip('transceiver', 2, 64, 6.4, 6.4, 'TRX735', 0.7), chip('wifi', 26.4, 64, 5, 4, 'MGW1232', 0.7), chip('front_end3', 29.2, 36.6, 4, 5, 'FEM5844'), chip('front_end4', 27.2, 51, 1.8, 3, 'FEM8245', 0.6), chip('nfc', -29.4, 68, 2, 2.4, 'NFC210', 0.6),
          { id: 'seal', x: -6.4, y: 74, w: 3.4, h: 4.6, t: 0.7, finish: 'tape_red', dot: false, balls: false }, { id: 'light_sensor', x: -6.4, y: 74, w: 2, h: 3.4, t: 1.1, finish: 'sensor_window', dot: false }, chip('secure', 24, 57.2, 1.8, 1.8, 'STC1A3', 0.5), chip('amp', -9.6, 29.4, 2.4, 2.6, 'AMP537', 0.6), { id: 'switch_block', x: -19, y: 29.4, w: 4.6, h: 2.6, t: 0.9, finish: 'port_insert', dot: false }, chip('gate1', -14, 29.4, 1.4, 1.6, 'PM946', 0.5),
          ...[[-23, 75], [-15, 75], [7.6, 75], [22.4, 75], [25.6, 75]].map(([x, y], i) => gold(`rim${i}`, x, y, 1.2, 1.8, 0.9)), ...[[32.4, 66], [32.4, 58], [32.4, 53.6], [32, 28.6], [-28.6, 28.4], [-7.6, 60], [-7.6, 66]].map(([x, y], i) => gold(`rim${i + 5}`, x, y, 1, 1.7, 0.9)),
        ],
        coils: [{ x: 15, y: 58, w: 1.6, h: 1 }, { x: 12, y: 58, w: 1, h: 1 }, { x: 24.6, y: 73, w: 1, h: 1.4 }, { x: -20, y: 74.6, w: 1.2, h: 1 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-12.8, -11.6], [12.6, 4]], films: [['phone_copper', [[3, 28.4], [23.6, 28.4], [23.6, 50.8], [16.4, 53.8], [0.4, 53.8], [0.2, 48.8], [-3.2, 47], [-3.2, 32.8], [-1.2, 32.2], [2.2, 31]]], ['graphite_sheet', [[0, 38], [8, 37], [9.6, 44], [2, 46]], 0.06]] }, [[2.4, 27.6], [24.4, 27.6], [24.4, 51.4], [16.6, 54.6], [-0.4, 54.6], [-0.6, 49.4], [-4, 47.6], [-4, 32], [-1.6, 31.4], [1.6, 30.4]], true),
          can({ id: 'side', t: 1.35, pits: [[-2, -9.8], [2, 9.8]] }, [[25.8, 32], [32.6, 32], [32.6, 46], [28.6, 47.4], [28.6, 54.6], [25.8, 54.6]], true),
          can({ id: 'radio', t: 1.35, pits: [[-4, 4], [4, -4]], films: [['phone_copper', box(23.4, 60.4, 29.4, 67.8)]] }, box(21.8, 59.4, 31.2, 69), true),
          can({ id: 'radio2', t: 1.35, pits: [[-4.4, -4]], films: [['phone_copper', box(-1.4, 59.6, 5.2, 67.4)]] }, [[-2.8, 58.4], [8.8, 58.4], [8.8, 65.8], [4.8, 69], [-2.8, 69]], true),
          can({ id: 'corner', t: 1.35, pits: [[0, 3.6]] }, box(-31.2, 62, -27.4, 70.8), true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-5.3, 31.6, 4, 0.8], [27, 42.6, 2, 1.4], [-3, 40, 1, 1.4]], short: { side: 'front', x: -2.6, y: 38.8 }, scrape: [-6, 62, 64, 4],
  },
};
