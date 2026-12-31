// Smallgrain 12 (names.companies.smallgrain.devices.smallgrain12): a small phone. Back glass curved at the sides, a flat camera island split into fields by fine lines.
// Inside: board at the top wrapped around the ear speaker and all cameras, a wide battery, a small board with the charge port below. One of the two wide cables runs
// over the battery, the other one under it. A steel bracket over the lamp plug comes off first, then the black cover of the board with the coil hanging on it.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in repair-guide photos.
import { can } from './milkyway22.js';
import { spec as base } from './smallgrain11.js';
import { screws } from './milkyway21.js';
const top = 0.6, LOW = -0.1, PORT = 0.05, F = 2.36, U = -2, LX = -17.2, SX = -21.4, I = base.inside;
const COVER = [[-27, 72.2], [27, 69.2], [28.6, 50.3], [-0.2, 31.8], [28.1, 31.8]], SILVER = [[-30.2, 56.7], [-28.9, 32.3]], BRACKET = [[-5.7, 68], [6, 66.6], [-5.8, 52.4], [8.5, 55]], FOOT = [[-29.6, -56.2], [-29.4, -71.1], [-7.9, -69.8], [6.6, -65], [3.6, -55.6], [30.4, -56.8], [27.4, -71]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const glass = ['back_glass'], open = [...glass, 'middle_cover', 'coil'], foot = [...glass, 'loudspeaker'], loose = [...open, 'loudspeaker', 'screen_cable'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };

// '50MP' printed on the island, reading towards the top of the phone: every stroke [along, up, length, height] of a letter 1 mm wide
const bar = (x, y, w, h) => [x, y, w, h], GLYPHS = [
  [bar(0, 0.65, 1, 0.16), bar(0, 0.1, 1, 0.16), bar(0, -0.65, 1, 0.16), bar(-0.42, 0.38, 0.16, 0.7), bar(0.42, -0.28, 0.16, 0.9)], [bar(0, 0.65, 1, 0.16), bar(0, -0.65, 1, 0.16), bar(-0.42, 0, 0.16, 1.46), bar(0.42, 0, 0.16, 1.46)],
  [bar(-0.42, 0, 0.16, 1.46), bar(0.42, 0, 0.16, 1.46), bar(0, 0.2, 0.16, 0.9), bar(0, 0.65, 1, 0.16)], [bar(-0.42, 0, 0.16, 1.46), bar(0, 0.65, 1, 0.16), bar(0, 0, 1, 0.16), bar(0.42, 0.32, 0.16, 0.8)],
];
export const LETTERS = (x, y, k = 1) => GLYPHS.flatMap((letter, i) => letter.map(([u, v, w, h]) => [x - v * k, y + (i * 1.45 + u) * k, h * k, w * k]));

export const spec = {
  ...base, id: 'smallgrain12',
  size: { w: 69.9, h: 152.7, d: 8.16 }, corner: { r: 8.4, ramp: 0.35 }, glassIn: 3.28,
  frame: { ...base.frame, flat: 2.15, lip: 3.38, shelf: 2.78 },
  front: { active: 1.7, curve: 1.6, cut: { w: 3.7, h: 3.7, x: 0, y: 71.2, lens: 0, r: 1.6 }, earpiece: { kind: 'edge', w: 12 } },
  back: { material: 'phone_smallgrain12_back', curve: 3 }, screenMaterial: 'phone_smallgrain12_screen', batteryMaterial: 'phone_smallgrain12_battery', boardMaterial: 'phone_smallgrain12_board',
  camera: {
    x: -16.9, y: 48.7, w: 22.8, h: 43.2, r: 6.4, ramp: 0.3, high: 1.7, soft: 0.4, line: 0.25, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    pills: [[-16.9, -0.7, 22, 0.3, 0.14, 'lens_ring_dark', 0.02], [-15.3, -11.2, 0.3, 20.6, 0.14, 'lens_ring_dark', 0.025], [-21.9, -10.6, 12.9, 0.3, 0.14, 'lens_ring_dark', 0.02], [-10.9, -5.8, 3.2, 6.6, 1.6, 'flash_lens', 0.04]], strokes: LETTERS(-10.9, -17.9),
    lenses: [{ name: 'main', x: LX, y: 10.6, r: 8.1, rise: 0.5, ring: 'lens_ring' }, { name: 'ultrawide', x: SX, y: -5.7, r: 3.6, rise: -0.7 }, { name: 'macro', x: SX, y: -15.4, r: 3.6, rise: -0.7 }], extras: {},
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 33.3, len: 20.6, w: 1.9 }, { name: 'button_power', side: 'right', y: 11.8, len: 8.8, w: 1.9 }], sim: { side: 'bottom', x: 17.6, len: 13.8, w: 2.3, z: 0.1, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.55, x: [-13.6, -15.4, -17.2, -19, -20.8, -22.6] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [9.1] }, { name: 'speaker_mesh_top', side: 'top', r: 0.5, x: [-12.4, -14.2, -16] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [13.6] }, { name: 'remote_lamp', side: 'top', r: 1, x: [2.4] }],
    bands: { top: [18], left: [-61, 61], bottom: [-9.4], right: [-61, 61] },
  },
  colours: { grey: { back: '#4a4d52', bump: '#3f4247', metal: '#54575c', band: '#3d4044' }, blue: { back: '#a9bbdc', bump: '#9fb2d4', metal: '#9fb0d2', band: '#8496b8' }, purple: { back: '#d7c3d6', bump: '#ccb7cb', metal: '#cdb9cc', band: '#aa97aa' } },

  inside: {
    ...I,
    z: { plate: [-2.35, -2.1], top: 2.4 }, plateMaterial: 'port_insert', tornCable: 'buttons_right',
    plateHoles: [[0, 70.8, 7, 5.4], [-31.1, -62, 1.2, 9.6, 0.5], [1.4, -60.4, 5, 1.3, 0.6], [14.2, 65.5, 9, 11]], ribs: [[0, 28.95, 52, 0.4, 1.4], [16, -51.9, 26, 0.5, 1.3]],
    floor: [ // copper pad with heat paste, black sheets under camera and battery, steel foot of the two small cameras
      ['sticker_black', box(-27.6, 51, -8, 69.4)], ['phone_copper', box(-1.4, 34.6, 13.8, 50)], ['stiffener_steel', [[-26.6, 31], [-19, 31], [-19, 48], [-23.4, 48], [-26.6, 40]]], ['phone_copper', [[-20.6, 22.4], [-9, 22.4], [-4.6, 10], [-4.6, -18.6], [13, -18.6], [18, -12], [18, 27.8], [-20.6, 27.8]]], ['foil_slate', box(-17.6, 36, -4, 38.6)],
      ['sticker_black', [[-28, -45], [-19, -45], [-18.4, -34], [-9.6, -20], [-5.4, -12], [-5.4, 9.6], [-9.4, 20.6], [-28, 20.6]]], ['sticker_black', [[0, -45], [22, -45], [22, -30], [27, -28], [27, 3], [22, 5], [22, 20.6], [18.8, 20.6], [18.8, -12.4], [13.6, -19.6], [0, -34]]],
    ],
    coil: {
      x: 0, y: 4.6, r: 23.6, bracket: { // black cover of the board with a steel heat plate and silver aerials; the heat sheet hangs on it and carries the coil
        z: 2.18, sheetZ: 2.78, plateMaterial: 'port_insert', filmMaterial: 'stiffener_steel', springs: [[25, 40], [30.4, 60]],
        plates: [[[-30.4, 28.2], [-15.8, 28.2], [-14.6, 29.7], [30.6, 29.7], [31.2, 31], [31.7, 58], [31.5, 66.6], [27, 72.2], [5.6, 72.6], [-26, 72.9], [-31, 69.8], [-31.7, 60], [-31.5, 47.6], [-30.4, 46]]],
        cuts: [[[-28.2, 50.8], [-7.9, 50.8], [-7.9, 69.4], [-28.2, 69.4]], [[-6.4, 54.8], [5.6, 54.8], [5.6, 65], [-6.4, 65]], ...BRACKET.map((p) => [...p, 2, 2]), [14.2, 65, 8.4, 10], [SX, 43.2, 8.6, 8.6], [SX, 33.6, 9, 9]],
        films: [
          [[-15.8, 30.8], [-2.8, 30.8], [-2.8, 34], [20.4, 34], [20.4, 57], [10.4, 57], [10.4, 53], [7, 51.6], [3, 51.6], [3, 49.8], [-1, 49.8], [-1, 51.4], [-4, 51.4], [-4, 49.4], [-8.4, 48], [-8.8, 38.4], [-15.8, 38.4]], [[8.4, 70.6], [19, 70.6], [19, 58], [20.6, 58], [20.6, 71.6], [8.4, 71.6]],
          [[27.4, 33.6], [30, 33.6], [30, 47], [27.4, 47]], [[22.6, 34.4], [26.4, 34.4], [26.4, 41], [22.6, 41]], [[27.4, 53], [30, 53], [30, 65.6], [25.2, 66], [25.2, 64.8], [27.4, 64.8]], box(-2, 67.6, 3.4, 69.6),
        ].map((o) => o.map((q) => [...q, 0.3])),
        labels: [['strip_white', [[11, 42], [26.2, 42], [26.2, 64.2], [21.4, 64.2], [21.4, 50.6], [11, 50.6]]], ['sticker_black', box(2.2, 30, 19.8, 33.4)], ['strip_white', box(-13.8, 40, -9.8, 46.8)]], patches: [[-6.7, 38, 1.4, 2.2], [20, 38.4, 1.2, 3]],
        sheet: [[-29, -30, 9], [-20, -43.4, 4], [10.4, -47.6], [10.8, -61.4], [24.4, -61.4], [24.8, -46], [29.2, -42, 3], [29.2, 27.6], [-29, 27.6]], paper: box(-3, 1.6, 3, 7.6), paperMaterial: 'strip_white', dots: [],
      },
    },
    lid: { plain: true, films: [[8, -2, 48, 56, 3], [8, 48, 22, 40, 2], [0, -56, 56, 20, 2]], leads: [], hooks: [], boxes: [['stiffener_steel', -10.9, 42.9, 6.4, 10, 2.8, 3.05, 0.6], ['tape_yellow', 24, 40, 5, 14, 3, 3.06]] },
    battery: {
      foil: false, outline: box(-30.2, -51, 30.2, 28.2), r: 2, z: [-1.92, 2.2], belly: [0, -12], bellyR: [18, 28], guard: [0, 28, 0, 40], tape: [],
      sheets: [ // black band over the electronics at the top; the wide orange strip A with the dark pull tab B; clear ribbed sleeve on the other side
        ['sticker_black', box(-29.4, 21.8, 29.4, 27.4), 0], ['flex_amber', [[12.4, -49.6], [29.6, -49.6], [29.6, 21], [26.6, 19.8], [16.4, 15.4], [14.6, 6], [14.6, -32], [12.4, -42]], 0], ['tape_black', box(18.6, -28, 27.6, 4), 1], ['flex_amber', box(21.6, -26, 24.8, 2), 2],
        ['foil_slate', box(-29.6, -50, -24.8, 20.6), 0], ...Array.from({ length: 24 }, (_, i) => ['tape_black', box(-29.2, -48.8 + i * 2.9, -25.2, -47.3 + i * 2.9).map((q) => [...q, 0.3]), 1]),
      ],
    },
    cameras: [
      { name: 'main', x: LX, y: 59.3, w: 15.4, h: 15.4, z: [-1.7, 2.15], comb: 0, face: 'shield_can', lensR: 6.4 }, { name: 'ultrawide', x: SX, y: 43.2, w: 8, h: 8, z: [-1.2, 2.1], comb: 0, face: 'shield_can', lensR: 3.5 }, { name: 'macro', x: SX, y: 33.6, w: 8.4, h: 8.4, z: [-1.2, 2.1], comb: 0, face: 'shield_can', lensR: 3.7 },
    ],
    cameraPlate: [ // steel frame around the big camera, dark holder around the two small ones
      { square: true, z: 1.85, material: 'stiffener_steel', outline: [[-27.4, 51], [-8.2, 51], [-8.2, 69.2], [-27.4, 69.2]].map((q) => [...q, 0.8]), field: [-26.4, 59.3, 0.8, 10], marks: [] }, { square: true, z: 1.35, material: 'port_insert', outline: [[-27.2, 28.7], [-16.3, 28.7], [-16.3, 48], [-27.2, 48]].map((q) => [...q, 0.5]), field: [-26.4, 38.3, 0.5, 4], marks: [] },
    ],
    cameraBars: [],
    frontCamera: { x: 0, y: 71.2, w: 8, h: 7, z: [-1.65], modules: [{ name: 'camera', x: 0, y: 71.2, w: 6.4, h: 6, z: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: box(8.8, 58, 19.6, 73), z: [0.6, 1.8], mouth: [14.2, 73.7, 7, 0.7], deep: [[14.2, 65.5, 9.8, 13.8, -1.85]], contacts: [], window: [14.2, 65.6, 6.6, 9.4], boxes: [], aerials: { boxes: [], rings: [], polys: [] } }, // ear speaker in a steel box, in a bay of the board
      { // black housing over the whole bottom: loudspeaker under a grey plate at one end, a steel shield over the plugs of the small board at the other
        slot: 'loudspeaker', outline: [[-31.2, -69], [-28.4, -72.6], [24.6, -72.6], [28.4, -72.2], [31.8, -68.4], [32, -56], [30.4, -54], [-31.2, -54]], z: [1.66, 2.26], mouth: [18, -73.2, 12, 1],
        window: [17.2, -62, 13, 11], deep: [[17.2, -61.4, 18, 8.4, -1.95]], contacts: [], print: 'NA21 E1D', label: [-21.6, -66.4, 4, 4],
        boxes: [['stiffener_steel', -20.4, -57.2, 14, 4.4, 2.22, 2.32], ['stiffener_steel', -26.8, -63.4, 2.6, 7, 2.22, 2.32], ['stiffener_steel', -20.4, -61.6, 9.4, 3, 2.22, 2.3], ['strip_white', -5.8, -59.2, 9.4, 6.4, 2.24, 2.28]],
        aerials: { boxes: [[-16, -71.4, 10, 0.9], [29.6, -63, 0.9, 6]], rings: [[-12.6, -68]], polys: [] },
      },
    ],
    motor: { print: 'M50', x: -7.4, y: -58, w: 9.4, h: 6.8, z: [-2.08, 0.6], face: 0.7 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [
        { joint: 'port_low', x: -5.8, y: -65.4, n: 66, z: PORT }, { joint: 'link_low', x: -20.4, y: -57.7, n: 62, z: PORT }, { joint: 'screen', x: -28.4, y: -63.4, n: 48, a: 90, z: PORT }, { joint: 'finger', x: 2.6, y: -65.6, n: 20, z: PORT }, { joint: 'aerial_low', ...coax, x: -24, y: -67.8, z: PORT, tail: 40 }, { joint: 'aerial_low2', ...coax, x: -18.8, y: -67.8, z: PORT, tail: 60 }],
      board: {
        seed: 130, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-30.6, -73], [9.8, -73], [9.8, -68.6], [8.8, -67.4], [8.8, -61.4], [4.8, -61], [4.4, -62.6], [-13.4, -62.6], [-14.2, -61.6], [-14.2, -55], [-15.4, -54.2], [-30.8, -54.2]],
        holes: FOOT.slice(0, 4).map(([x, y]) => ({ x, y, r: 0.85 })),
        faces: { front: { density: 0.7, keep: [[-4.9, -73.6, 4.9, -68.2]], chips: [
          tin('mic', -11.4, -70.6, 2.4, 3.6, 0.9), chip('gate', -24, -70.8, 1.8, 1.8, 'PM946', 0.5), chip('switch', -14.4, -70.2, 1.8, 2, 'PM616', 0.5), chip('guard', -20.4, -62.4, 1.2, 1.2, 'AMP537', 0.45), chip('motor_driver', -18.4, -62.4, 1.2, 1.2, 'DPS657', 0.45), gold('spring0', -20.6, -72.2, 2.4, 1.1), gold('spring1', -15.4, -72.4, 2.4, 0.9), gold('spring2', -24.2, -61.8, 1.5, 0.9), gold('spring3', -24.2, -63.6, 1.5, 0.9), { ...gold('pad', 8.6, -71.4, 1.6, 1.6, 0.25), balls: false },
        ], coils: [{ x: -21.8, y: -69.4, w: 1.2, h: 1 }, { x: 5.6, y: -61.8, w: 1.2, h: 0.9 }] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 9.8, pts: [[8.5, 30.6, 1.5], [8.5, 29.8, 1.4], [8.5, 29.2, 0.8], [8.5, 28.95, -0.4], [8.5, 28.7, -1.5], [8.5, 27.6, U], [8.5, 22, U], [8.3, 4, U], [7, -8, U], [2.6, -18, U], [-3.4, -27, U], [-8, -35, U], [-9.4, -42, U], [-9, -49, U], [-8.4, -51.2, -1.8], [-8, -52, -0.8], [-7.8, -52.5, 0.6], [-7.4, -53.4, 1.35], [-6.8, -56, 1.45], [-6, -61, 1.4]], marks: [] }, // under the battery
      { slot: 'screen_cable', w: 8.8, pts: [[-6, 41.3, 2.03], [0, 41.2, 2.03], [4.4, 40, 2.03], [7.6, 37, 2.03], [9.2, 33, 2.03], [9.6, 29.6, 2.12], [9.6, 27, F], [9.6, 20, F], [8.2, 11, F], [4.4, 3, F], [-2, -8, F], [-11, -23, F], [-18, -34, F], [-20.4, -42, F], [-20.5, -50, F]], marks: [[9.6, 23.6, 6, 6, F + 0.08, 'MAIN \u25b2'], [-20.4, -46.4, 6, 6, F + 0.08, 'SUB \u25bc']] },
      wire('cable_blue', [[26.6, 35.6, 1.4], [28.8, 34.8, 1.3], [30.4, 32.4, 1.1], [31.4, 28, 0.7], [31.7, 20, 0.2], [31.7, -10, 0.2], [31.7, -44, 0.2], [31.6, -50, -0.1], [31.2, -53.4, -0.6], [30.6, -55.6, -0.7]]),
      wire('strip_white', [[28.4, 37.4, 1.5], [30.2, 34, 1.4], [31.3, 30, 1.2], [31.7, 24, 1], [31.7, 0, 1], [31.7, -44, 1], [31.2, -49.6, 0.9], [29.4, -52.4, 0.7], [25, -53.2, 0.5], [10, -53.3, 0.5], [0, -53.3, 0.4], [-10, -53.4, 0.4], [-12.8, -54.6, 0.6], [-13.6, -57.6, 0.85], [-14.8, -60.8, 0.85], [-18.4, -64.4, 0.85], [-21.6, -66.6, 0.85]]),
      wire('flex_black', [[28.8, 45.4, 1.5], [30.2, 41, 1.5], [30.8, 36, 1.5], [31.4, 30, 1.9], [31.7, 24, 1.8], [31.7, 0, 1.8], [31.7, -44, 1.8], [31.2, -49.4, 1.6], [29.6, -51.8, 1.4], [25, -52.6, 1.25], [10, -52.8, 1.25], [0, -52.9, 0.5], [-10, -52.8, 0.5]]),
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 5, to: 46, at: [11.8, 27, 39] }],
    fingers: [[31.8, 8, 90], [31.8, -41, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 8, material: 'flex_amber', pts: [[-31.75, -63.4, -2.75], [-31.7, -63.4, -1.4], [-31.6, -63.4, -0.1], [-31.3, -63.4, 0.75], [-30.4, -63.4, 1.02]] },
      { joint: 'finger', from: 'screen', w: 3.4, material: 'flex_amber', pts: [[1.6, -60.4, -2.75], [1.6, -60.5, -1.4], [1.7, -60.6, 0.2], [1.9, -61.2, 1], [2.3, -62.8, 1.15]] },
      { joint: 'port', from: 'port_cable', w: 9.8, pts: [[8.5, 30.8, 1.5], [8.5, 32, 1.5]] }, { joint: 'port_low', from: 'port_cable', w: 9.8, pts: [[-6, -61.2, 1.4], [-5.9, -63, 1.2]] },
      { joint: 'link', from: 'screen_cable', w: 8.8, pts: [[-6.2, 41.3, 2.03], [-7.4, 41.3, 1.9], [-8.6, 41.3, 1.6]] }, { joint: 'link_low', from: 'screen_cable', w: 8.8, pts: [[-20.5, -50.2, F], [-20.5, -51.8, 2.05], [-20.5, -53.4, 1.4], [-20.4, -55.4, 1.05]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, pts: [[28.7, 45.6, 1.5], [28.3, 46.6, 1.35]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[28.3, 37.6, 1.5], [27.6, 38.6, 1.35]] },
      { joint: 'aerial_3', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[26.4, 35.65, 1.4], [25.6, 35.75, 1.3]] }, { joint: 'aerial_low', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[-21.8, -66.7, 0.85], [-23.2, -67.4, 0.78]] },
      { joint: 'aerial_low2', from: 'antenna_cable', w: 0.72, round: true, pts: [[-10.2, -52.85, 0.5], [-12.4, -53.4, 0.7], [-13.1, -56, 0.9], [-13.4, -60, 0.92], [-15, -64, 0.9], [-17.6, -66.8, 0.82]] },
      { joint: 'battery', w: 3.4, pts: [[-19, 25.6, F - 0.02], [-13.4, 25.6, F - 0.02], [-10.4, 26.2, F - 0.02], [-9.2, 27.6, 2.25], [-9, 29.2, 1.9], [-9, 30.6, 1.6]] }, { joint: 'battery_2', from: 'battery', w: 3.4, pts: [[27.4, 25.6, F - 0.02], [23, 25.6, F - 0.02], [20.4, 26.2, F - 0.02], [19.6, 27.6, 2.25], [19.5, 29.2, 1.9], [19.5, 30.8, 1.6]] },
      { joint: 'flash', from: 'coil', w: 2.2, pts: [[-11.8, 39.6, 2.47], [-11.4, 37.2, 2.47], [-9.4, 35.6, 2.47], [-7, 36, 2.47], [-5.8, 38.4, 2.47], [-5.2, 41.4, 2.47], [-2.6, 43.2, 2.47], [-0.2, 45, 2.47], [0.6, 48, 2.47], [0.7, 52, 2.47], [0.7, 55, 2.3], [0.6, 57, 1.8]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-32.6, 43, 0], [-32.2, 43, 0.9], [-31.4, 43, 1.45], [-30.2, 43, 1.6]] },
      { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[0.2, 67.5, 0.3], [0.4, 66.6, 1], [1, 65, 1.45]] },
      { joint: 'camera_main', w: 8, material: 'phone_copper', pts: [[-9, 60.3, 0.9], [-7.6, 60.3, 1.4], [-6, 60.3, 1.52]] }, { joint: 'camera_wide', w: 5, material: 'flex_amber', pts: [[-17.2, 43.4, 0.9], [-16.3, 43.4, 1.4]] }, { joint: 'camera_macro', from: 'rear_camera', w: 5, material: 'flex_amber', pts: [[-17, 33.8, 0.9], [-16.2, 33.8, 1.4]] },
    ],
    covers: [
      { slot: 'middle_cover', z: 2.42, t: 0.2, material: 'stiffener_steel', outline: [[-7.4, 50.8], [-4.2, 50.8], [-4.2, 54.4], [6.9, 54.4], [6.9, 53.3], [10.1, 53.3], [10.1, 56.7], [7.4, 57], [7.4, 65], [7.7, 65], [7.7, 68.2], [4.3, 68.2], [4.3, 66.6], [-4, 66.6], [-4, 69.7], [-7.4, 69.7], [-7.4, 66.4], [-6.4, 66], [-6.4, 54.4], [-7.4, 54]].map((q) => [...q, 0.2]), ridges: [[0.6, 60.4, 9, 6]] }, // bracket over the plugs of lamp and front camera
      { // small aerial board standing alone in the corner beside the loudspeaker
        slot: 'sensor_cover', z: -0.5, t: 0.4, material: 'pcb_black', outline: [[26, -72.8], [29, -72.8], [31.8, -69.6], [31.8, -55.2], [28.6, -55.2], [28.6, -67], [26, -69.6]], windows: [[30.4, -56.8, 1.8, 1.8], [27.4, -71, 1.8, 1.8]],
        boxes: [['nickel_can', 30.2, -64.8, 2.8, 3.4, -0.12, 0.75], ['sticker_black', 29.6, -60.4, 1, 1.4, -0.12, 0.25], ['contact_gold', 31, -61.6, 0.6, 0.9, -0.12, 0.2], ['contact_gold', 31, -60, 0.6, 0.9, -0.12, 0.2], ['strip_white', 29.4, -69, 1.6, 1.6, -0.12, -0.06]],
      },
    ],
    screws: [
      ...screws('coil', 'coil', COVER, 5.4, 2.33, { post: false }), ...screws('coil_silver', 'coil', SILVER, 4.4, 2.33, { post: false }), ...screws('middle_cover', 'middle_cover', BRACKET, 5.4, 2.62, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 3.4, 2.27, { under: 0.7, post: false }),
    ],
    screen: {
      ...I.screen, z: 2.58, sheet: box(-30.6, -50, 30.6, 73), driver: { x: 0, y: -57, w: 50, h: 8 }, driverChips: [[-18, 0, 5, 4], [-4, 0, 4.4, 4.4], [12, 0.6, 4, 3]], pads: [[31.6, 12], [31.6, -9], [-31.6, -15], [-31.6, 21]], sensor: { x: 10, y: 71.6 },
      films: [['flex_black', box(-27, -73.4, 27, -62.4)], ['sticker_black', box(-6, -72.4, 6, -62.8), 0.02], ['flex_amber', box(-3.4, -70.6, 3.4, -64), 0.04]],
    },
    order: {
      parts: {
        middle_cover: { under: glass }, coil: { under: [...glass, 'middle_cover'] }, sensor_cover: { under: foot }, port_cable: { under: [...loose, 'battery'], bond: ['tape', 1] }, screen_cable: { under: [...open, 'loudspeaker'] }, antenna_cable: { under: [...open, 'loudspeaker'], bond: ['tape', 1] },
        battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: glass }, vibration_motor: { under: [...foot, 'port'], bond: ['tape', 1] }, port: { under: [...foot, 'screen_cable'] },
        rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: [...open, 'screen_cable'] }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: {
        screen: foot, finger: foot, port: open, port_low: foot, link: open, link_low: foot, aerial_1: open, aerial_2: open, aerial_3: open, aerial_low: foot, aerial_low2: foot, battery: open, battery_2: open, flash: [...glass, 'middle_cover'], buttons_right: open, front_camera: [...glass, 'middle_cover'], camera_main: open, camera_wide: open, camera_macro: open,
      },
    },
    simReader: { x: -20.4, y: -65.4, w: 14.6, h: 13.6, a: -90, low: true, z: -0.45 },
  },

  board: {
    seed: 129, z: [top, LOW], colour: 'black',
    outline: [[-16.7, 29.8], [30.4, 29.8], [31.6, 31.5], [31.6, 69], [29.6, 72.5], [26.6, 74.2], [20.4, 74.2], [20.4, 57.2], [8, 57.2], [8, 74], [5.2, 74], [5.2, 66.8], [-4.4, 66.8], [-4.4, 74.4], [-26.4, 74.4], [-31.7, 69], [-31.7, 47], [-30.3, 45.6], [-30.3, 30.6], [-27.5, 30.6], [-27.5, 47.4], [-26.8, 48.7], [-17.4, 48.7], [-16.7, 48]],
    openings: [box(-28.4, 50.6, -7.4, 69.8)],
    holes: [...COVER, ...SILVER, ...BRACKET].map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'port', x: 8.5, y: 32.6, n: 62 }, { joint: 'link', x: -10, y: 41.3, n: 60, a: 90 }, { joint: 'battery', x: -9, y: 32.2, n: 14, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: 19.5, y: 32.6, n: 14, W: 2.6, pitch: 0.5 },
      { joint: 'camera_main', x: -3.9, y: 60.3, n: 46, a: 90 }, { joint: 'camera_wide', x: -14.5, y: 43.4, n: 34, a: 90 }, { joint: 'camera_macro', x: -14.5, y: 33.8, n: 34, a: 90 }, { joint: 'front_camera', x: 1.8, y: 63, n: 28 }, { joint: 'flash', x: 0.6, y: 59.1, n: 10, W: 2.2 }, { joint: 'buttons_right', x: -28.9, y: 43, n: 8, W: 1.6, a: 90 },
      { joint: 'aerial_1', ...coax, x: 27.9, y: 47.6, tail: -70 }, { joint: 'aerial_2', ...coax, x: 27, y: 39.5, tail: -60 }, { joint: 'aerial_3', ...coax, x: 24.6, y: 35.8, tail: 0 },
    ],
    faces: {
      front: { // back of the board: power supply and radio front under three shields, all plugs around them
        density: 0.9,
        chips: [
          { ...chip('power', 3.6, 41, 5.4, 5.4, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', -3.6, 42, 5.2, 5.2, 'PMX65Q'), chip('power3', 4, 50, 4.4, 4, 'PM616'), { ...chip('charge', 15, 50.6, 6, 5.4, 'SCP77 2003'), slot: 'charge_chip' }, chip('charge2', 15.6, 40.4, 6, 5, 'SCP77 2003'), chip('wireless', 15, 45.6, 4.4, 3, 'WPR5936'),
          chip('front_end', 25.6, 61, 5, 5, 'FEM8245', 0.8), chip('sound', 22.4, 51.2, 1.9, 2.4, 'AMP537', 0.5), chip('sound2', 22.4, 48.2, 1.9, 2.4, 'AMP537', 0.5), chip('nfc_amp', 24.4, 54.2, 1.1, 1.2, 'PM946', 0.45), chip('switch', 6.4, 62.8, 1.4, 1.6, 'PM616', 0.5), chip('gate', -14.6, 38.8, 1.6, 1.2, 'PM946', 0.5), chip('gyro', 6.4, 70.4, 2.2, 3.4, 'STC1A3', 0.6), tin('mic', -5.9, 72.2, 2.2, 3, 0.9),
          { id: 'hall', x: 26.8, y: 54.2, w: 2.2, h: 1.9, t: 0.9, finish: 'nickel_can', dot: false }, tin('small0', 24.4, 46.6, 1.8, 0.9, 0.6), tin('small1', 24.4, 48, 1.8, 0.9, 0.6), { id: 'light', x: 23.8, y: 38.4, w: 1.4, h: 1.9, t: 0.9, finish: 'strip_white', dot: false }, tin('coax_f1', -15.3, 73.1, 1.4, 1.2, 0.5),
          ...[[-19.4, 73.1], [-14.2, 73.1], [21.6, 72.6], [25.2, 72.6]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.7, 2)), ...[[22, 67], [24.6, 67], [24.8, 44.6], [24.8, 43]].map(([x, y], i) => gold(`spring${i + 4}`, x, y, 1.7, 1)), gold('spring8', 23.2, 31.2, 1, 1.2),
          ...[[-22.4, 71.8], [-11.6, 71.8], [23.8, 68.9], [29.8, 66.2], [30.4, 56.6], [30, 53.6], [-15, 47.5], [30.2, 42]].map(([x, y], i) => gold(`coax_spare${i}`, x, y, 1.3, 1.3, 0.6)), ...[45.4, 43.4, 41.4, 39.4].map((y, i) => gold(`rim${i}`, -28.9, y - 5.4, 1.6, 1, 0.9)), { id: 'steel', x: -29.9, y: 62.4, w: 2, h: 6.4, t: 0.25, finish: 'stiffener_steel', dot: false, balls: false },
        ],
        coils: [{ x: 22.6, y: 42.4, w: 1, h: 0.8 }, { x: -4.4, y: 31.6, w: 1.6, h: 1.4 }, { x: -13.6, y: 39.9, w: 1, h: 1.4 }, { x: 21.8, y: 44.6, w: 1, h: 1.4 }],
        cans: [
          can({ id: 'power', t: 1.35, pits: [[2.8, 1.7], [-6.2, -9.0]], films: [['phone_copper', [[-4, 49.2], [5, 49.2], [5, 55], [1, 55]]], ['phone_copper', [[-6.2, 38], [-4.4, 36.2], [8.4, 36.2], [8.6, 42.6], [6.6, 45.4], [6.4, 47], [-6.2, 47]]]] }, [[-7.4, 35.4], [8.9, 35.4], [9.2, 43], [7.2, 46], [7.2, 48], [8.8, 50], [8.8, 52], [6.8, 53], [6.4, 55.6], [0.6, 55.8], [-3.8, 50.8], [-4, 49], [-7.4, 47.2]]),
          can({ id: 'charge', t: 1.35, pits: [[-2.4, 8.2], [-2.2, -2.7], [3.6, -2.7], [5.4, -5.7]] }, [[10, 35.4], [21, 35.4], [21, 41.4], [20, 43], [20, 53.2], [17.8, 55.8], [12, 55.8], [9.8, 52], [9.8, 48.6], [8.2, 47], [8.2, 45.4], [10, 43]]),
          can({ id: 'radio', t: 1.35, pits: [[-3.6, 3.8], [2.2, -1.6]] }, [[21.4, 56], [28.2, 56], [29, 57.6], [30.6, 58.2], [30.6, 64], [29.6, 65.4], [21.4, 65.4]]),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage and power under one big copper-covered shield; the light sensor in its red seal
        density: 0.85,
        chips: [
          chip('processor', 6.2, 41.6, 14, 13, 'QUORK SD8G1', 0.5), { ...chip('ram', 6.2, 41.6, 13.4, 12.4, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: -9.4, y: 38, w: 11, h: 11.5, t: 0.95 }, chip('power4', 20.6, 48.6, 4.6, 4.6, 'PMX65Q'), chip('power5', 21.6, 38, 4.4, 4.4, 'PM616'), chip('screen_power', 13.4, 51.4, 4, 2.6, 'DPS657'), chip('codec', 4.4, 51.2, 4, 3, 'DSP843'), chip('nfc', -1, 50.6, 2.6, 2.6, 'NFC210'),
          chip('transceiver', 0.4, 60.2, 7.6, 7, 'TRX735', 0.7), chip('wifi', -9.4, 47.6, 5, 2.4, 'MGW1232', 0.7), chip('front_end2', 27.4, 62.8, 3.6, 4, 'FEM5844'), chip('front_end3', 27.6, 58.6, 3.6, 3, 'FEM5844'),
          { id: 'seal', x: 23.2, y: 64, w: 4, h: 6, t: 0.7, finish: 'tape_red', dot: false, balls: false }, { id: 'light_sensor', x: 23.2, y: 64, w: 2.6, h: 4.4, t: 1.1, finish: 'sensor_window', dot: false }, tin('corner_can', -29.8, 67.2, 2, 4, 0.9), chip('amp', 29.2, 43, 2, 2.4, 'AMP537', 0.6), chip('gate1', 29.2, 37.6, 1.2, 1.4, 'PM946', 0.5), chip('secure', -29.8, 61.4, 1, 1.6, 'STC1A3', 0.5),
          ...[[25.4, 71.6], [21.7, 71.6], [-13.4, 72.6], [-18.6, 72.6], [-9.2, 73.2], [-16, 71.6]].map(([x, y], i) => gold(`rim${i}`, x, y, 1.8, 1.1, 0.9)), ...[[22.6, 58.2], [22.6, 56.6], [30.4, 53], [30.4, 47.6], [30.4, 38.8], [-30.2, 53.4], [-30, 50]].map(([x, y], i) => gold(`rim${i + 6}`, x, y, 1.4, 1.1, 0.9)), ...[41.2, 39.6, 38, 36.4].map((y, i) => gold(`strip${i}`, -28.9, y, 1.7, 0.9, 0.9)), gold('rim_mid', 6.6, 71.4, 1.4, 1.1, 0.9),
        ],
        coils: [{ x: 27.6, y: 69.8, w: 1, h: 1 }, { x: -8.6, y: 71.8, w: 1, h: 0.8 }, { x: 29.4, y: 45.6, w: 1.6, h: 1 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-18.8, 10.2]], films: [['phone_copper', [[-15.2, 32], [-11.8, 32], [-10.8, 31.4], [-4.2, 31.4], [-2.8, 34.2], [2.4, 34.2], [3.8, 31.4], [25.2, 31.4], [26.6, 34], [26.6, 39], [25.6, 40.6], [25.6, 53.4], [13, 53.4], [11.2, 52.4], [-3, 52.4], [-3.4, 47.6], [-4.8, 46.2], [-15.2, 44]]]] }, [[-15.8, 31.2], [-12.4, 31.2], [-11, 30.8], [-3.8, 30.8], [-2.4, 33.6], [2, 33.6], [3.4, 30.8], [25.6, 30.8], [27.2, 33.4], [27.2, 39.4], [26.2, 41], [26.2, 54], [12.6, 54], [10.8, 53], [-3.6, 53], [-4, 48], [-5.4, 46.8], [-15.8, 44.6]], true),
          can({ id: 'radio', t: 1.35, pits: [], films: [['phone_copper', [[-4, 55], [6.2, 55], [6.2, 61.8], [3.6, 64.6], [-3, 64.6]].map(([x, y]) => [Math.max(x, -3.2), y])]] }, [[-4, 54.4], [6.8, 54.4], [6.8, 62], [3.8, 65.2], [-4, 65.2]], true),
          can({ id: 'side', t: 1.35, pits: [[0.4, -0.2]] }, [[-15.6, 46.4], [-6, 46.4], [-5.2, 47.2], [-5.2, 49.4], [-13, 49.4], [-15.6, 47.8]], true),
          can({ id: 'corner', t: 1.35, pits: [[1.4, 3.9], [1.4, -3.6]] }, [[25.4, 55.8], [31, 55.8], [31, 66], [26, 66], [26, 61], [25.4, 60]], true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-9, 34, 5, 1.2], [23.6, 41, 2, 2], [-14.6, 36.6, 2, 1.4]], short: { side: 'front', x: -12.6, y: 31 }, scrape: [-6, 57.6, 60, 4],
  },
};
