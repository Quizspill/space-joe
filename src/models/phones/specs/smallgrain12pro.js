// Smallgrain 12 Pro (names.companies.smallgrain.devices.smallgrain12pro): the big sister of the Smallgrain 12, with the same island split by fine lines but three equally
// sharp cameras. Inside: a wide black cover with a silver plate over the main board, the coil hanging on it; under it three cables side by side over the battery.
// The charge port sits on the widest of them. A second small board below carries the card reader and the plug of the screen.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in repair-guide photos.
import { can } from './milkyway22.js';
import { spec as base, LETTERS } from './smallgrain12.js';
import { screws } from './milkyway21.js';
const top = 0.6, LOW = -0.1, PORT = 0.05, F = 2.32, G = 2.44, LX = -17, SX = -22.3, I = base.inside;
const COVER = [[6.4, 72], [30.3, 57], [-11.3, 51.4], [30.2, 34.8]], SILVER = [[-30, 73.6], [-13, 76.1], [30.5, 73.4], [6.7, 57.8], [-30.8, 50.5], [-30.5, 36], [-11.2, 34.2], [6.9, 34.2]];
const EARS = [[-7.3, -74.8], [7.1, -74.8]], FOOT = [[-32.3, -60.5], [-29.8, -76.2], ...EARS, [9.5, -60], [31.2, -59.8], [29.4, -75.4]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const glass = ['back_glass'], open = [...glass, 'middle_cover', 'coil'], foot = [...glass, 'loudspeaker'], cables = [...open, 'loudspeaker', 'screen_cable', 'port_cable'], loose = [...cables, 'port_board', 'port'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };

export const spec = {
  ...base, id: 'smallgrain12pro',
  size: { w: 74.6, h: 163.6, d: 8.16 },
  front: { ...base.front, cut: { ...base.front.cut, y: 76.2 } },
  back: { material: 'phone_smallgrain12pro_back', curve: 3 }, screenMaterial: 'phone_smallgrain12pro_screen', batteryMaterial: 'phone_smallgrain12pro_battery', boardMaterial: 'phone_smallgrain12pro_board',
  camera: {
    ...base.camera, x: -16, y: 53.2, w: 27, h: 47.6, r: 5.4,
    pills: [[-16, -0.3, 26.2, 0.3, 0.14, 'lens_ring_dark', 0.02], [-14.7, -11.9, 0.3, 22.9, 0.14, 'lens_ring_dark', 0.025], [-21.9, -11.8, 14.2, 0.3, 0.14, 'lens_ring_dark', 0.02], [-9.1, -6.2, 3.2, 6.6, 1.6, 'flash_lens', 0.04]], strokes: LETTERS(-8.6, -19.8, 1.15),
    lenses: [{ name: 'main', x: LX, y: 11.1, r: 9.4, rise: 0.5, ring: 'lens_ring' }, { name: 'tele', x: SX, y: -6.2, r: 4.6, rise: -0.7 }, { name: 'ultrawide', x: SX, y: -16.8, r: 4.6, rise: -0.7 }],
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 36.4, len: 20.8, w: 1.9 }, { name: 'button_power', side: 'right', y: 13.6, len: 9, w: 1.9 }], sim: { side: 'bottom', x: -17.6, len: 13.8, w: 2.3, z: 0.1, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.55, x: [13.6, 15.4, 17.2, 19, 20.8, 22.6] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [-9.4] }, { name: 'speaker_mesh_top', side: 'top', r: 0.5, x: [-11.6, -13.4, -15.2, -17, -18.8] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [13.6] }, { name: 'remote_lamp', side: 'top', r: 1, x: [2.4] }],
    bands: { top: [21], left: [-66, 66], bottom: [24.8], right: [-66, 66] },
  },
  variants: base.variants.slice(1).map(({ priceTimes, ...v }) => ({ ...v, ...(priceTimes && { priceTimes }) })),
  colours: { grey: { back: '#45484e', bump: '#50555c', metal: '#4e5157', band: '#383b40' }, blue: { back: '#a4b6da', bump: '#9aadd2', metal: '#9aabce', band: '#7f91b4' }, purple: { back: '#d3bfd4', bump: '#c8b3c9', metal: '#c9b5ca', band: '#a693a8' } },

  inside: {
    ...I, tornCable: 'buttons_right',
    plateHoles: [[0, 75.8, 7, 5.4], [33.45, -67.6, 1.2, 9.6, 0.5], [-10.2, -62, 1.3, 5, 0.6], [14.6, 66, 9.4, 13]], ribs: [[0, 31.2, 56, 0.4, 1.4], [14, -56, 34, 0.4, 1]],
    floor: [ // black sheet in a copper frame under the big camera, copper pads with grey paste, dotted sheets under the battery
      ['phone_copper', box(-28, 54.6, -6.6, 74)], ['sticker_black', box(-26.6, 56, -9, 73), 0.03], ['sticker_black', box(-28, 42.2, -18.6, 51.2)], ['phone_copper', box(-17.4, 38.6, -6.2, 46.8)], ['graphite_sheet', [[-14.4, 40.2], [-9, 40.2], [-7.4, 43], [-9.4, 45.6], [-14, 45.4], [-15.4, 42.8]], 0.03], ['phone_copper', box(8, 32.8, 14.4, 36.6)], ['phone_copper', box(20, 32.8, 24, 39)],
      ['stiffener_steel', [[-5.4, 33.4], [2, 33.4], [2, 36.2], [-2.4, 36.2], [-2.4, 52], [13.8, 52], [13.8, 54.8], [-5.4, 54.8]].map((q) => [...q, 0.6])], ['stiffener_steel', box(24.8, 33, 27.6, 49.8)], ['stiffener_steel', box(18.8, 40, 23, 54.6)],
      ['graphite_sheet', box(-17.6, -24, 17.8, 25.6)], ['sticker_black', box(-13, 17.6, 12, 29.4), 0.03], ['glue_dots_black', [[-25.2, -48], [-0.8, -48], [-0.8, -25.6], [-18.8, -25.6], [-18.8, 22], [-25.2, 22]]], ['glue_dots_black', [[0.8, -48], [29.4, -48], [29.4, 22], [19, 22], [19, -25.6], [0.8, -25.6]]],
    ],
    coil: {
      x: 0.6, y: -3, r: 28.4, bracket: {
        z: 2.18, sheetZ: 2.86, plateMaterial: 'port_insert', filmMaterial: 'stiffener_steel', springs: [[27, 44], [31.6, 62]],
        plates: [[[-32.8, 32], [-28.8, 32], [-28.8, 52.7], [-17, 52.7], [-17, 32], [32.8, 32], [33.6, 34], [33.8, 58], [33.4, 71.6], [28.4, 77.4], [5.8, 77.4], [-28, 77.4], [-32.8, 73]]],
        cuts: [box(-28.2, 54.8, -6.1, 74), box(3.7, 60, 10.4, 65.8)],
        films: [
          [[-16.6, 36.4], [23.6, 36.4], [23.6, 53], [21.6, 56], [21.6, 66], [22.6, 68], [22.6, 75], [12, 75], [11.4, 66], [11.4, 55.4], [3, 55.4], [3, 70], [-4.8, 70], [-4.8, 54.2], [-8.8, 54], [-8.8, 49.2], [-16.6, 49.2]], [[4.4, 74.2], [11, 74.2], [11, 76.4], [4.4, 76.4]],
          [[24.8, 38], [27.6, 38], [27.6, 44.6], [24.8, 44.6]], [[26, 47], [31.6, 47], [31.6, 54], [29.8, 54], [29.8, 49.2], [26, 49.2]], [[24, 66.6], [31.4, 66.6], [31.4, 69], [24, 69]], [[31, 60], [32.6, 60], [32.6, 71], [31, 71]], box(-32.4, 60, -29.6, 70),
        ].map((o) => o.map((q) => [...q, 0.3])),
        labels: [['strip_white', box(-15.8, 42.4, -7.4, 49)], ['sticker_black', box(-3.6, 32.4, 3.6, 36)], ['sticker_black', box(13.4, 32.4, 26.6, 36)], ['sticker_black', box(6.4, 38.8, 14.4, 42)]], patches: [[21, 40.4, 1.6, 1.6], [16.8, 67.4, 2, 2], [18.6, 53.4, 2, 2]],
        sheet: [[-28.6, -36.6, 5], [29.8, -36.6, 5], [29.8, 30.4, 3], [-28.6, 30.4, 3]], paper: box(-2.6, -10.6, 3.8, -4.2), paperMaterial: 'strip_white', dots: [],
      },
    },
    lid: { plain: true, films: [[8, -4, 52, 58, 3], [10, 50, 30, 42, 2], [0, -60, 60, 22, 2]], leads: [], hooks: [], boxes: [['stiffener_steel', -9.1, 47, 6.4, 10, 2.8, 3.05, 0.6], ['tape_yellow', -16, 29, 24, 2.6, 3, 3.06], ['foam_tape', 11, 14, 14, 26, 2.98, 3.1], ['foam_tape', 4, -58, 30, 14, 2.98, 3.1]] },
    battery: {
      foil: false, outline: box(-32.2, -55.4, 32.2, 30.2), r: 2, z: [-1.92, 2.08], belly: [0, -12], bellyR: [19, 30], guard: [0, 30, 0, 44], tape: [],
      sheets: [ // black band over the electronics at the top; the orange strip A with the pull tab B; clear ribbed sleeve on the other side
        ['sticker_black', box(-31.4, 23.8, 31.4, 29.4), 0], ['flex_amber', [[-31.6, -54], [-20.4, -54], [-20.4, -43], [-16, -41], [-17.6, -34], [-20.4, -27], [-20.4, 20], [-22, 22.4], [-28.4, 22.6], [-29.4, 28], [-31.6, 28]].map((q) => [...q, 0.4]), 0], ['tape_black', box(-31, -29, -24.4, 14), 1], ['flex_amber', box(-29.4, -26, -26.4, 12), 2],
        ['foil_slate', box(26.4, -53, 31.6, 22.4), 0], ...Array.from({ length: 24 }, (_, i) => ['tape_black', box(27, -51.6 + i * 3.05, 31.2, -50 + i * 3.05).map((q) => [...q, 0.3]), 1]),
      ],
    },
    cameras: [
      { name: 'main', x: LX, y: 64.3, w: 18.8, h: 18, z: [-1.7, 2.15], comb: 0, face: 'shield_can', lensR: 7.7 }, { name: 'tele', x: SX, y: 47, w: 9.2, h: 9.2, z: [-1.4, 2.1], comb: 0, face: 'shield_can', lensR: 4.3 }, { name: 'ultrawide', x: SX, y: 37.2, w: 9.2, h: 9.2, z: [-1.2, 2.1], comb: 0, face: 'shield_can', lensR: 4.1 },
    ],
    cameraPlate: [ // steel frame around the big camera, pale holder around the two small ones
      { square: true, z: 1.85, material: 'stiffener_steel', outline: box(-27.9, 54.6, -6.3, 74).map((q) => [...q, 0.8]), field: [-27, 64.3, 0.6, 10], marks: [] }, { square: true, z: 1.35, material: 'port_insert', outline: box(-28.1, 30.7, -17.3, 52.3).map((q) => [...q, 0.5]), field: [-22.7, 31.6, 4, 0.5], marks: [] },
    ],
    frontCamera: { x: 0, y: 76.2, w: 8, h: 7, z: [-1.65], modules: [{ name: 'camera', x: 0, y: 76.2, w: 6.4, h: 6, z: 1.6 }] },
    speakers: [
      { // ear speaker: a steel box with a foot, and a second small driver for the high notes beside it
        slot: 'earpiece', outline: [[8.8, 57.2], [27.6, 57.2], [27.6, 61.4], [20.6, 61.4], [20.6, 74.6], [8.8, 74.6]], z: [0.6, 1.8], mouth: [14.6, 78.9, 9, 0.7], deep: [[14.7, 66, 10.6, 15, -1.85]], contacts: [], window: [14.6, 67.4, 7, 10], boxes: [['flex_amber', 24.8, 67.6, 6.8, 11.2, -1.2, 0.5], ['nickel_can', 24.8, 68.2, 6.2, 11, 0.5, 1.7], ['strip_white', 24.8, 68.2, 4, 4.4, 1.7, 1.74], ['cable_blue', 21.4, 59.4, 2.6, 2.6, 1.78, 1.84]], aerials: { boxes: [], rings: [], polys: [] },
      },
      { // black housing over the whole bottom: loudspeaker at one end, a steel shield over the plugs of the small board at the other
        slot: 'loudspeaker', outline: [[-33.8, -73], [-30.4, -78.4], [27, -78.4], [31, -77.4], [33.9, -73.6], [33.9, -58.6], [32.6, -57.2], [-33.8, -57.2]], z: [1.66, 2.26], mouth: [-19.4, -78.9, 13, 1],
        window: [-19.2, -65, 11, 8], deep: [[-19.2, -64, 16, 9.4, -1.95]], contacts: [], print: 'NA21 E1D', label: [15.4, -72.6, 4, 4],
        boxes: [['stiffener_steel', 21, -61, 17, 5, 2.22, 2.32], ['stiffener_steel', 14, -66.6, 14, 2.2, 2.22, 2.3], ['stiffener_steel', 29.4, -67.6, 5.2, 9, 2.22, 2.32], ['stiffener_steel', 0.6, -71.4, 8, 2.6, 2.22, 2.3], ['strip_white', 1.6, -65.4, 10, 6.6, 2.24, 2.28], ['sticker_black', -19, -73.4, 14, 3, 2.22, 2.3]],
        aerials: { boxes: [[-19, -77, 12, 0.9], [18, -77, 9, 0.9]], rings: [[-9, -62]], polys: [] },
      },
    ],
    motor: { print: 'M50', x: 1, y: -62.2, w: 9.6, h: 9.4, z: [-2.08, 0.6], face: 0.7 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], own: { x: 0, y: -71.7, w: 11, h: 3, z: [-2.1, -0.7], ears: [{ x: -6, y: -71.7, z: -0.55 }, { x: 6, y: -71.7, z: -0.55 }] },
      sockets: [
        { joint: 'port_low', x: 18.6, y: -61.6, n: 62, z: PORT }, { joint: 'link_low', x: 17.6, y: -66.2, n: 56, z: PORT }, { joint: 'screen', x: 30.7, y: -67.6, n: 48, a: 90, z: PORT }, { joint: 'finger', x: 9.6, y: -65.6, n: 24, a: 90, z: PORT }, { joint: 'aerial_low', ...coax, x: 15.4, y: -70, z: PORT, tail: 0 }, { joint: 'aerial_low2', ...coax, x: 21, y: -72.6, z: PORT, tail: 10 }],
      board: { // small board with the card reader under it; a thin arm runs over the port to its foot on the other side
        seed: 132, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black',
        outline: [[7.2, -57.8], [33.1, -57.8], [33.1, -74], [30.8, -77.6], [6.9, -77.6], [5.3, -77], [5.2, -73.3], [-5.3, -73.3], [-5.4, -76.6], [-6.7, -77.6], [-10.6, -77.6], [-10.6, -66.4], [-5, -66.4], [-5, -70.1], [7.2, -70.1]].reverse(),
        holes: FOOT.slice(2).map(([x, y]) => ({ x, y, r: 0.85 })),
        faces: { front: {
          density: 0.75, chips: [
            tin('mic', 11.4, -73.6, 2.2, 3.6, 0.9), tin('low_plug', -7.8, -69.6, 3.6, 3.2, 0.8), chip('gate', 17.6, -74.6, 1.8, 1.6, 'PM946', 0.5), chip('switch', 25, -75.4, 1.8, 1.4, 'PM616', 0.5), chip('guard', -9, -72.6, 1.6, 1.6, 'AMP537', 0.45), chip('motor_driver', 10.8, -70.4, 1.4, 1.2, 'DPS657', 0.45),
            gold('spring0', -2.4, -71.7, 1.2, 1.9), gold('spring1', 5.2, -71.7, 1.2, 1.9), gold('spring2', 8.2, -71.8, 1.2, 1.5), gold('spring3', 13.6, -76.6, 1.8, 1.1), gold('spring4', 20.4, -76.6, 1.8, 1.1), gold('spring5', 27.6, -60.2, 1, 3.4), gold('spring6', 27.8, -64.6, 1, 2),
          ], coils: [{ x: 1.6, y: -71.7, w: 1.4, h: 1 }, { x: -0.6, y: -71.7, w: 1, h: 1 }], cans: [can({ id: 'boost', t: 1.1, pits: [[-0.3, 1.5]] }, [[25.9, -73.2], [27.8, -73.2], [28.8, -71.4], [28.8, -67.8], [25.9, -67.8]])],
        } },
      },
    },
    leads: [
      { slot: 'port', w: 8, pts: [[0.3, -69.85, -0.4], [0.3, -69.7, 0.4], [0.3, -68.6, 1], [0.3, -66, 1.1], [0.3, -60.6, 1.1], [0.3, -58.6, 1.2], [0.3, -57, 1.55], [0.3, -55.8, 2.05], [0.2, -54, F], [-0.2, -50, F], [-2.2, -43, F], [-4.4, -36, F], [-5, -29, F], [-5, 0, F], [-5, 12, F], [-3.4, 18, F], [-0.2, 22.6, F], [1.2, 26, F], [1.2, 28.4, F]], marks: [[-5, 15.6, 8, 8, G - 0.04, 'MAIN \u25b2'], [0, -51, 6, 6, F + 0.08, 'SUB \u25bc']] },
      { slot: 'port', w: 17, pts: [[-4.7, -38, F - 0.06], [-5, -29, F - 0.06], [-5, 0, F - 0.06], [-5, 10, F - 0.06], [-4.6, 14, F - 0.06]], marks: [] }, // the same cable is much wider in the middle
      { slot: 'port_cable', w: 7.6, pts: [[22, 32.8, 1.6], [22, 31.4, 1.9], [22.2, 29.8, 2.25], [22.6, 28.4, F], [23.4, 24, F], [23.4, 0, F], [22.8, -10, F], [22, -18, F], [21.4, -40, F], [20.4, -48, F], [19.2, -53.6, F], [18.8, -55.4, 2.05], [18.6, -56.8, 1.5], [18.6, -58.4, 1.15]], marks: [[23.4, 12, 6, 6, F + 0.08, 'MAIN \u25b2'], [21.6, -36, 6, 6, F + 0.08, 'SUB \u25bc']] },
      { slot: 'screen_cable', w: 6.2, pts: [[-7.4, 43.2, 2.05], [-4, 43, 2.05], [-1, 41.6, 2.05], [0.7, 38.6, 2.05], [1, 34, 2.05], [1.1, 31, 2.2], [1.4, 28, G], [2.8, 23, G], [6.4, 18, G], [9.8, 13.4, G], [11.4, 8, G], [11.6, 0, G], [11.6, -44, G], [12.6, -48.6, G], [15, -52, G], [16.8, -54.4, G - 0.06], [17.4, -56, 2.05], [17.6, -57.6, 1.6], [17.6, -60.6, 1.42], [17.6, -63, 1.3]], marks: [[11.6, 2, 5, 5, G + 0.08, 'MAIN \u25b2'], [11.6, -38, 5, 5, G + 0.08, 'SUB \u25bc']] },
      wire('cable_blue', [[20.6, 53.4, 1.4], [23.4, 50.8, 2.05], [25.4, 48, 1.9], [26, 44, 1.5], [26.4, 40.4, 1.4], [29, 38.2, 1.4], [31.6, 37, 1.3], [33.2, 34, 1.1], [34, 29, 0.6], [34.05, 20, 0.2], [34.05, -10, 0.2], [34.05, -48, 0.2], [33.6, -52.6, 0], [32, -55, 0], [28, -56.4, 0.3], [25.8, -57.6, 0.6], [24.9, -60, 0.85], [24.7, -64, 0.85], [24.3, -67, 0.85], [22.4, -69, 0.85], [19, -69.9, 0.85]]),
      wire('strip_white', [[32.4, 48, 1.5], [33, 44, 1.4], [33.2, 39, 1.4], [33.6, 33, 1.3], [34, 27, 1], [34.05, 18, 1], [34.05, -48, 1], [33.4, -53.4, 0.9], [31, -56, 0.9], [28, -57.4, 0.95], [26.2, -58.8, 0.95], [25.6, -61, 0.95], [25.4, -65, 0.95], [25.2, -69, 0.9], [24.4, -71.4, 0.88], [23.4, -72.2, 0.85]]),
      wire('tape_red', [[29.6, 45.4, 1.5], [31.2, 41.6, 1.9], [32.2, 37, 2], [33.4, 31, 1.9], [34, 26, 1.8], [34.05, 18, 1.8], [34.05, -48, 1.8], [33.4, -52.6, 1.7], [31.4, -55.6, 1.5], [28.6, -56.4, 1.2], [25, -56.6, 0.6], [20, -56.7, 0.2], [0, -56.7, 0.2], [-20, -56.7, 0.2], [-28, -57, 0], [-30, -58, -0.1], [-31, -58.8, -0.12]]),
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 6, to: 54, at: [13.6, 30, 42.6] }],
    fingers: [[34.1, 22, 90], [34.1, -42, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 8, material: 'flex_amber', pts: [[34.1, -67.6, -2.75], [34.05, -67.6, -1.4], [33.95, -67.6, -0.1], [33.65, -67.6, 0.75], [32.75, -67.6, 1.02]] },
      { joint: 'finger', from: 'screen', w: 3.6, material: 'flex_amber', pts: [[-10.2, -62, -2.75], [-10.15, -62, -1.4], [-10, -62, 0.3], [-9.2, -62.1, 1.15], [-7, -62.3, 1.36], [-3, -63, 1.36], [1, -64.2, 1.36], [5, -65.3, 1.36], [7.4, -65.6, 1.15]] },
      { joint: 'port', w: 8, pts: [[1.2, 28.6, F], [1.2, 30, 1.95], [1.2, 31.6, 1.55]] },
      { joint: 'cable', from: 'port_cable', w: 7.6, pts: [[22, 33, 1.5], [22, 34, 1.5]] }, { joint: 'port_low', from: 'port_cable', w: 7.6, pts: [[18.6, -58.6, 1.12], [18.6, -59.8, 1.02]] },
      { joint: 'link', from: 'screen_cable', w: 6.2, pts: [[-7.6, 43.2, 2.05], [-8.6, 43.2, 1.95], [-9.6, 43.2, 1.62]] }, { joint: 'link_low', from: 'screen_cable', w: 6.2, pts: [[17.6, -63.2, 1.28], [17.6, -64.4, 1.1]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[20.4, 53.5, 1.4], [19.6, 54, 1.32]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[32.4, 48.2, 1.5], [32.1, 49.2, 1.35]] }, { joint: 'aerial_3', from: 'antenna_cable', w: 0.72, round: true, material: 'tape_red', pts: [[29.5, 45.6, 1.5], [29.1, 46.4, 1.35]] },
      { joint: 'aerial_low', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[18.8, -69.95, 0.85], [16.6, -70, 0.78]] }, { joint: 'aerial_low2', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[23.2, -72.3, 0.85], [22, -72.5, 0.78]] },
      { joint: 'battery', w: 3.4, pts: [[28, 27.8, 2.19], [19, 27.8, 2.19], [15, 28.3, 2.19], [13.2, 29.6, 2.12], [12.7, 31.2, 1.9], [12.6, 32.8, 1.6]] }, { joint: 'battery_2', from: 'battery', w: 3.4, pts: [[-24, 27.8, 2.19], [-11, 27.8, 2.19], [-7.6, 28.3, 2.19], [-6, 29.6, 2.12], [-5.7, 31.2, 1.9], [-5.6, 32.8, 1.6]] },
      { joint: 'flash', from: 'coil', w: 2.2, pts: [[-7.8, 46, 2.47], [-3, 46, 2.47], [1.4, 46, 2.47], [4.2, 47.2, 2.47], [5.2, 49.8, 2.47], [4, 52.4, 2.47], [2, 54.4, 2.47], [1.2, 57, 2.47], [1.2, 60.4, 2.47], [2.2, 62.4, 2.45], [3.8, 63, 2.3], [4.9, 63, 1.9]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-34.9, 54.6, 0], [-34.5, 54.6, 0.9], [-33.7, 54.6, 1.45], [-32.5, 54.6, 1.6]] },
      { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[0.4, 72.2, 0.3], [0.8, 71.2, 1], [1.4, 69.6, 1.45]] },
      { joint: 'camera_main', w: 8, material: 'phone_copper', pts: [[-7.4, 64, 0.9], [-6.6, 64, 1.4], [-5.8, 64, 1.52]] }, { joint: 'camera_tele', w: 5, material: 'phone_copper', pts: [[-17.6, 46.4, 0.9], [-16.9, 46.4, 1.4]] }, { joint: 'camera_wide', w: 5, material: 'flex_amber', pts: [[-17.6, 36, 0.9], [-16.9, 36, 1.4]] },
    ],
    covers: [
      { slot: 'middle_cover', z: 2.6, t: 0.16, material: 'stiffener_steel', outline: box(4, 60.4, 10, 65.4), boxes: [['foam_tape', 7, 62.9, 3.6, 3, 2.7, 2.84]] }, // small cap pressed over the plug of the lamp
      { // small aerial board in the corner behind the loudspeaker, at the end of the red wire
        slot: 'sensor_cover', z: -0.5, t: 0.4, material: 'pcb_black', outline: [[-33.8, -58.6], [-33.8, -74], [-30.8, -77.8], [-27.8, -77.8], [-27.8, -74.4], [-31, -71.6], [-31, -62.8], [-28.6, -60.4], [-28.6, -58.6]], windows: [[-32.3, -60.5, 1.8, 1.8], [-29.8, -76.2, 1.8, 1.8]],
        boxes: [['nickel_can', -32.4, -68.4, 2, 4.6, -0.12, 0.75], ['contact_gold', -30, -59.4, 1, 0.8, -0.14, 0.02], ['sticker_black', -32.4, -63.4, 1, 1.4, -0.12, 0.25], ['contact_gold', -32.9, -65, 0.6, 0.9, -0.12, 0.2], ['contact_gold', -31.9, -65, 0.6, 0.9, -0.12, 0.2], ['strip_white', -31.8, -73.4, 1.6, 1.6, -0.12, -0.06]],
      },
    ],
    screws: [
      ...screws('coil', 'coil', COVER, 5.2, 2.33, { post: false }), ...screws('coil_silver', 'coil', SILVER, 4, 2.33, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 3.4, 2.27, { under: 0.7, post: false }),
    ],
    screen: {
      ...I.screen, sheet: box(-33, -54, 33, 78), driver: { x: 0, y: -61, w: 52, h: 8 }, pads: [[34, 14], [34, -10], [-34, -16], [-34, 24]], sensor: { x: 10, y: 76.8 },
      films: [['flex_black', box(-29, -78.6, 29, -67)], ['sticker_black', box(-6, -77.4, 6, -67.6), 0.02], ['flex_amber', box(-3.4, -75.6, 3.4, -69), 0.04]],
    },
    order: {
      parts: {
        middle_cover: { under: glass, bond: ['tape', 1] }, coil: { under: [...glass, 'middle_cover'] }, sensor_cover: { under: foot }, port_cable: { under: [...open, 'loudspeaker', 'screen_cable'] }, screen_cable: { under: [...open, 'loudspeaker'] }, antenna_cable: { under: [...open, 'loudspeaker'], bond: ['tape', 1] },
        battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: glass }, vibration_motor: { under: loose, bond: ['tape', 1] }, port: { under: [...cables, 'port_board'] }, port_board: { under: cables },
        rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: [...open, 'screen_cable', 'port_cable'] }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port_board', under: ['port_board'], bond: ['solder', 4] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: {
        screen: foot, finger: foot, port: open, cable: open, port_low: foot, link: open, link_low: foot, aerial_1: open, aerial_2: open, aerial_3: open, aerial_low: foot, aerial_low2: foot, battery: open, battery_2: open, flash: [...glass, 'middle_cover'], buttons_right: open, front_camera: open, camera_main: open, camera_tele: open, camera_wide: open,
      },
    },
    simReader: { x: 19.8, y: -68.8, w: 15.4, h: 14, a: -90, low: true, z: -0.45 },
  },

  board: {
    seed: 131, z: [top, LOW], colour: 'black',
    outline: [[-16.9, 32.6], [32.4, 32.6], [33.7, 34.4], [33.7, 70.6], [32, 74], [27.6, 77.8], [5, 77.8], [5, 70.8], [-5, 70.8], [-5, 77.8], [-28.4, 77.8], [-33.3, 72.4], [-33.3, 53.6], [-32.8, 52.6], [-32.8, 31.8], [-28.5, 31.8], [-28.5, 51.4], [-27.7, 52.7], [-17.6, 52.7], [-16.9, 52]],
    openings: [box(-28.4, 54.4, -5.9, 74.4), box(8.3, 56.2, 28.8, 75.2)],
    holes: [...COVER, ...SILVER].map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'port', x: 1.2, y: 34.4, n: 26 }, { joint: 'cable', x: 22, y: 35, n: 62 }, { joint: 'link', x: -11.1, y: 43.2, n: 60, a: 90 }, { joint: 'battery', x: 12.6, y: 34.6, n: 14, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: -5.6, y: 34.6, n: 14, W: 2.6, pitch: 0.5 },
      { joint: 'camera_main', x: -3.7, y: 64, n: 46, a: 90 }, { joint: 'camera_tele', x: -15.1, y: 46.4, n: 40, a: 90 }, { joint: 'camera_wide', x: -15.1, y: 36, n: 34, a: 90 }, { joint: 'front_camera', x: 2.2, y: 67.4, n: 28 }, { joint: 'flash', x: 6.3, y: 63, n: 10, W: 2.2 }, { joint: 'buttons_right', x: -31.2, y: 54.6, n: 8, W: 1.6, a: 90 },
      { joint: 'aerial_1', ...coax, x: 18.7, y: 54.4, tail: -30 }, { joint: 'aerial_2', ...coax, x: 31.8, y: 50.4, tail: -70 }, { joint: 'aerial_3', ...coax, x: 28.7, y: 47.2, tail: -60 },
    ],
    faces: {
      front: { // back of the board: power supply and radio front under four shields, all plugs around them
        density: 0.9,
        chips: [
          { ...chip('power', 3, 50.4, 5.4, 5.4, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', -4, 43, 5.2, 5.2, 'PMX65Q'), chip('power3', 3, 42, 4.4, 4, 'PM616'), { ...chip('charge', 12.4, 50, 6, 5.4, 'SCP77 2003'), slot: 'charge_chip' }, chip('charge2', 21.2, 42, 5.6, 5, 'SCP77 2003'), chip('wireless', 12.4, 44.8, 4.4, 3, 'WPR5936'),
          chip('sound', 26.4, 54, 2, 2.2, 'AMP537', 0.5), chip('sound2', 26.2, 51, 2.4, 2, 'AMP537', 0.5), chip('nfc_amp', 23.8, 53.2, 0.9, 1.6, 'PM946', 0.45), chip('switch', 31.6, 61.2, 2, 2.2, 'PM616', 0.5), chip('gate', -13.2, 38.6, 1, 1.4, 'PM946', 0.5), chip('gyro', 0.6, 62.2, 4, 3.4, 'STC1A3', 0.6), chip('guard', 12.2, 37.5, 1.6, 1, 'PM616', 0.5), chip('compass', 26.8, 42.2, 1.2, 1.4, 'PM946', 0.45), tin('mic', -6.6, 76, 1.8, 3, 0.9),
          { id: 'hall', x: 2.9, y: 60, w: 1.9, h: 2.3, t: 0.9, finish: 'nickel_can', dot: false }, { id: 'light', x: 19.1, y: 51.4, w: 2, h: 1.1, t: 0.9, finish: 'strip_white', dot: false }, tin('small0', -20.4, 76.4, 3, 1.2, 0.6), tin('small1', 6.4, 65.6, 2.4, 1, 0.6), { id: 'steel', x: 6.8, y: 75, w: 2, h: 2, t: 0.2, finish: 'stiffener_steel', dot: false, balls: false },
          ...[[-24, 76.4], [-15.8, 76.4], [-10, 76.4], [18.4, 76.6], [21.4, 76.6]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.6, 2)), ...[[32.4, 68.6], [32.4, 66], [32.4, 63.6]].map(([x, y], i) => gold(`spring${i + 5}`, x, y, 1.1, 1.8)), ...[[9.6, 40.2], [9.6, 38.4], [15, 40.2], [15, 38.4], [29, 51.4], [29, 49.8]].map(([x, y], i) => gold(`spring${i + 8}`, x, y, 1.9, 1.1)),
          ...[[-27, 76.4], [-18.2, 76.2], [30.6, 69.6], [30.6, 65.4], [29.6, 61.4], [7.6, 67.4], [23.8, 54.8], [29.2, 41.8], [28.4, 37.8]].map(([x, y], i) => gold(`coax_spare${i}`, x, y, 1.3, 1.3, 0.6)),
        ],
        coils: [{ x: -14.6, y: 40.8, w: 1.4, h: 1 }, { x: -13, y: 40.8, w: 1, h: 1 }, { x: 30, y: 53.4, w: 1.6, h: 1 }, { x: 13.4, y: 76.4, w: 1, h: 0.8 }],
        cans: [
          can({ id: 'power', t: 1.35, pits: [[6.9, 1.9], [6.9, -8.7], [-3.5, 0.6]] }, [[-8.8, 37.2], [7.6, 37.2], [7.6, 55], [5, 56], [3.6, 58.2], [-5.2, 58.2], [-5.6, 53], [-8.2, 51.6], [-8.8, 49.4]]),
          can({ id: 'charge', t: 1.35, pits: [[0.8, 0.6], [0.9, -3], [6.9, -7.3]] }, [[8.4, 42], [16, 42], [17.2, 40.6], [17.2, 38.6], [18.8, 37.2], [25.2, 37.2], [25.2, 49], [23, 50.4], [21, 50.4], [18, 49], [16.4, 50.6], [16.4, 55.2], [8.4, 55.2]]),
          can({ id: 'side', t: 1.35, pits: [[0.3, -5.6]] }, box(-32.8, 57.2, -29.2, 70.4)), can({ id: 'side2', t: 1.35, pits: [[0.2, -3.6]] }, box(-32.2, 38.6, -29, 47.8)),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage and power under one big copper-covered shield; the light sensor in its red seal
        density: 0.85,
        chips: [
          chip('processor', 1.4, 45.8, 14, 13, 'QUORK SD8G1', 0.5), { ...chip('ram', 1.4, 45.8, 13.4, 12.4, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 17.2, y: 45, w: 11, h: 11.5, t: 0.95 }, chip('power4', -13, 45, 4.6, 4.6, 'PMX65Q'), chip('power5', -13, 39.6, 4.4, 3.4, 'PM616'), chip('screen_power', 16, 36.6, 4, 2.6, 'DPS657'), chip('codec', 1.4, 37, 4, 2.6, 'DSP843'), chip('nfc', 12.4, 53.2, 2.6, 2.6, 'NFC210'),
          chip('transceiver', 0.2, 62.6, 7.6, 6.4, 'TRX735', 0.7), chip('wifi', -2, 67.8, 3, 2.4, 'MGW1232', 0.6), chip('front_end', 27.4, 50.6, 4, 5, 'FEM8245', 0.8), chip('front_end2', 27.2, 44, 3.6, 4, 'FEM5844'),
          { id: 'seal', x: 4.8, y: 68.9, w: 5.4, h: 3, t: 0.7, finish: 'tape_red', dot: false, balls: false }, { id: 'light_sensor', x: 4.8, y: 68.9, w: 3.8, h: 1.9, t: 1.1, finish: 'sensor_window', dot: false }, chip('amp', -31.2, 59.4, 2.6, 2.4, 'AMP537', 0.6), chip('gate1', -30.4, 56.8, 1, 1.6, 'PM946', 0.5), chip('secure', 32.2, 55.4, 1.6, 1.8, 'STC1A3', 0.5), chip('gate2', 32, 43.4, 1.2, 1.6, 'PM616', 0.5),
          ...[[25.8, 76.4], [20.2, 76.4], [17.8, 76.4], [12.2, 76.4], [7.4, 76.6], [-10.6, 76.4], [-16.4, 76.4], [-23.4, 76.4]].map(([x, y], i) => gold(`rim${i}`, x, y, 1.8, 1.1, 0.9)), ...[[31.6, 69.6], [31.6, 67.8], [31.6, 63.4], [31.6, 61.6], [32.6, 52.8], [32.6, 48.2], [32.6, 38.8], [-32.2, 73]].slice(0, 7).map(([x, y], i) => gold(`rim${i + 8}`, x, y, 1.6, 1.1, 0.9)), ...[48, 46, 44.2, 42.4, 40.6].map((y, i) => gold(`strip${i}`, -31, y, 1.9, 1, 0.9)),
        ],
        coils: [{ x: 14.8, y: 76.4, w: 1, h: 1 }, { x: -20, y: 76.4, w: 1, h: 0.8 }, { x: 32.2, y: 45.8, w: 1.2, h: 1 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-6.8, 0.2]], films: [['phone_copper', [[-8, 34.2], [3.6, 34.2], [4.4, 36.4], [7, 37.8], [9.6, 36.4], [10.4, 34.2], [23.4, 34.2], [23.4, 54.8], [-4.2, 54.8], [-8, 51.6]]], ['phone_copper', box(-16.6, 41, -8.6, 47)]] }, [[-17.2, 33.4], [-14, 33.4], [-13.4, 35.6], [-11.2, 36.8], [-9, 35.6], [-8.4, 33.4], [4, 33.4], [4.8, 35.6], [7, 36.8], [9.2, 35.6], [10, 33.4], [24, 33.4], [24, 55.6], [-4.6, 55.6], [-9, 52], [-9, 48.8], [-17.2, 48.8]], true),
          can({ id: 'radio', t: 1.35, pits: [], films: [['phone_copper', [[-4.8, 58], [3.6, 58], [4.4, 60.4], [6.8, 61], [6.8, 66.2], [0.8, 66.2], [0.8, 69.6], [-3.4, 69.6], [-4.8, 68]]]] }, [[-5.4, 57.4], [4, 57.4], [4.8, 59.8], [7.5, 60.4], [7.5, 66.8], [1.4, 66.8], [1.4, 70.2], [-3.6, 70.2], [-5.4, 68.6]], true),
          can({ id: 'side', t: 1.35, pits: [[1.4, 5.4], [-0.8, 5.4], [1.4, -1.8], [-0.8, -1.8]] }, [[24.6, 33.4], [27.2, 33.4], [28, 37], [30.4, 39.6], [30.4, 51], [29, 54], [27.4, 55.2], [24.6, 55.2]], true), can({ id: 'side2', t: 1.35, pits: [[-0.3, 3.8]] }, box(-32.8, 61.8, -29.2, 71.2), true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-5.6, 36.6, 4, 0.8], [27, 40, 2, 1.6], [-14.6, 40.6, 2, 1.4]], short: { side: 'front', x: -13.4, y: 33.8 }, scrape: [-6, 60, 64, 4],
  },
};
