// Smallgrain 13 (names.companies.smallgrain.devices.smallgrain13): flat screen, flat metal sides and a nearly square camera island split by two fine lines.
// Inside: one black cover with the lamp and the coil hanging on it; under it the board, wrapped around one steel frame with the two bigger cameras. The plug of the
// main camera sits on the hidden side of the board, so the board has to come out before the cameras do. One very wide cable with four plugs runs under the battery.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in repair-guide photos.
import { can } from './milkyway22.js';
import { spec as base, LETTERS } from './smallgrain12.js';
import { screws } from './milkyway21.js';
const top = 0.6, LOW = -0.1, PORT = 0.05, U = -2, LX = -18.6, SX = -18.8, WX = -3.2, I = base.inside;
const COVER = [[-25.8, 71], [6.9, 64.6], [30.2, 45.2], [27.4, 26], [-25.4, 25.9], [-28, 36.2]], SILVER = [[28.3, 67.2], [-4, 26.4], [-29.1, 56], [-15.4, 69.6], [-10, 48.3]], FOOT = [[-6.6, -69.5], [6, -69.5], [27.4, -71], [29.5, -56.8], [-3.6, -56.8], [-30.4, -65.7]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const glass = ['back_glass'], open = [...glass, 'coil'], foot = [...glass, 'loudspeaker'], loose = [...open, 'loudspeaker'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };

export const spec = {
  ...base, id: 'smallgrain13',
  size: { w: 71.5, h: 152.8, d: 7.98 }, corner: { r: 9.8, ramp: 0.2 }, glassIn: 3.19,
  frame: { ...base.frame, flat: 2.9, lip: 3.29, shelf: 2.69 },
  front: { ...base.front, active: 1.6, curve: 0.5, cut: { ...base.front.cut, y: 69.3 } },
  back: { material: 'phone_smallgrain13_back', curve: 1.2 }, screenMaterial: 'phone_smallgrain13_screen', batteryMaterial: 'phone_smallgrain13_battery', boardMaterial: 'phone_smallgrain13_board',
  camera: {
    ...base.camera, strokesMaterial: 'lens_ring', x: -11.3, y: 52.8, w: 36.8, h: 36, r: 7,
    pills: [[-10.9, 0, 0.3, 35, 0.14, 'lens_ring_dark', 0.02], [-20.1, -0.4, 17.8, 0.3, 0.14, 'lens_ring_dark', 0.025], [-3.6, -10.7, 7.4, 2.2, 1.1, 'flash_lens', 0.04]], strokes: LETTERS(0, 0, 1.15).map(([x, y, w, h]) => [y - 6, -6 - x, h, w]),
    lenses: [{ name: 'main', x: LX, y: 7, r: 7.6, rise: -0.5 }, { name: 'tele', x: SX, y: -7.8, r: 6, rise: -0.6 }, { name: 'ultrawide', x: WX, y: 7, r: 4.6, rise: -0.7 }],
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 33.6, len: 19.4, w: 1.9 }, { name: 'button_power', side: 'right', y: 11.6, len: 9.4, w: 1.9 }], sim: { side: 'bottom', x: -17, len: 12.6, w: 2.3, z: 0.1, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.6, x: [11.8, 13.6, 15.4, 17.2, 19, 20.8] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [-9.2] }, { name: 'speaker_mesh_top', side: 'top', r: 0.5, x: [-12.2, -14, -15.8, -17.6] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [13.6] }, { name: 'remote_lamp', side: 'top', r: 1, x: [2.4] }],
    bands: { top: [20], left: [-60, 60], bottom: [8.2], right: [-60, 60] },
  },
  variants: [...base.variants, { id: 'ram12gb512', gb: 512, ram: { gb: 12, print: 'RIMECO LP5 12GB' }, storage: { print: 'RIMECO NV-512G' }, priceTimes: 1.18 }],
  colours: { black: { back: '#1b1c1f', bump: '#121315', metal: '#2a2b2f', band: '#1c1d20' }, white: { back: '#eceded', bump: '#e2e4e5', metal: '#cfd2d5', band: '#b2b6ba' }, green: { back: '#c3d3c2', bump: '#b7c8b6', metal: '#b9c6b8', band: '#98a797' } },

  inside: {
    ...I,
    z: { plate: [-2.35, -2.1], top: 2.32 },
    plateHoles: [[0, 68.9, 7, 5.4], [32.1, -63.4, 1.2, 9.6, 0.5], [0, -58.2, 4.6, 1.3, 0.6], [14.4, 64.4, 9, 11]], ribs: [[-20, -53, 18, 0.5, 1.2]],
    floor: [ // grey paste on the black floor, speckled foam strips around it, black pads under the cameras; dotted glue sheets with a pale edge under the battery
      ['sticker_black', box(-26.4, 52.6, -10.4, 68)], ['strip_white', box(-24.6, 39.4, -13.4, 50.4)], ['sticker_black', box(-23.6, 40.4, -14.4, 49.4), 0.03], ['graphite_sheet', [[-7, 33.6], [3.6, 33.6], [6, 36], [6, 43.6], [2.4, 44.6], [-1.6, 41], [-7, 40.6]]],
      ['foam_tape', [[-15.4, 28.6], [-13.8, 28.6], [-13.8, 36], [-10.6, 39], [-8.4, 41], [-8.4, 45.4], [-5.6, 48.2], [9, 48.2], [13.4, 45.6], [18, 45.4], [18, 35.6], [19.6, 35.6], [19.6, 47], [13.8, 47.2], [9.4, 49.8], [-6.4, 49.8], [-10, 46], [-10, 41.6], [-15.4, 36.8]].map((q) => [...q, 0.4])],
      ['foam_tape', box(23, 28, 24.8, 36).map((q) => [...q, 0.4])], ['strip_white', box(21.6, 38.6, 28.6, 45.6)], ['graphite_sheet', box(-25, -46.6, 26, 19.4)], ['strip_white', [[-23.6, -28.6], [-12.8, -28.6], [-12.8, 8.8], [-18, 18.8], [-23.6, 18.8]], 0.03], ['glue_dots_black', [[-22.6, -27.6], [-13.8, -27.6], [-13.8, 8.6], [-18.6, 17.8], [-22.6, 17.8]], 0.05],
      ['strip_white', [[9.2, -28.6], [22, -28.6], [22, 18.8], [15, 18.8], [9.2, 9.8]], 0.03], ['glue_dots_black', [[10.2, -27.6], [21, -27.6], [21, 17.8], [15.6, 17.8], [10.2, 9.4]], 0.05], ['sticker_black', [[-24, -45.6], [-7.6, -45.6], [-7.6, -39.6], [-13.6, -30.2], [-24, -30.2]], 0.03], ['sticker_black', [[21.6, -45.6], [25.2, -45.6], [25.2, -30.2], [12, -30.2]], 0.03],
    ],
    coil: {
      x: 0.4, y: -6, r: 25.6, bracket: { // cover of the board: black plastic with a perforated steel plate; it carries the lamp, a colour sensor and the coil sheet
        z: 2.12, sheetZ: 2.7, plateMaterial: 'port_insert', filmMaterial: 'stiffener_steel', springs: [[25, 34], [29.4, 58]],
        plates: [[[-31.4, 24.2], [31.9, 24.2], [32.3, 27], [32.3, 66], [28.4, 71.8], [25.6, 73.2], [-26, 73.4], [-31.9, 67.6], [-31.9, 47], [-31.4, 45.4]]],
        cuts: [[[-27, 39], [-12.4, 39], [-12.4, 51.2], [-9.6, 51.2], [-9.6, 68.3], [-27, 68.3]], box(-8.2, 54.8, 1.9, 64.8), box(-20.2, 32.8, -13.2, 37.4)],
        films: [
          [[-10.4, 35.6], [5, 35.6], [7.4, 39], [7.4, 50], [21.6, 50.6], [21.6, 55], [3.2, 55], [3.2, 39.6], [-10.4, 39.6]], box(-23.8, 34.4, -21, 37.8), box(24.4, 55.4, 26, 70), box(29.6, 51, 31.2, 64.8), box(-7.6, 66.4, -3.6, 70), box(9.6, 70.4, 19.4, 71.8), box(-30.8, 62, -28.6, 66), box(-23.4, 70, -19.6, 72.2),
        ].map((o) => o.map((q) => [...q, 0.3])),
        labels: [['strip_white', box(-8.4, 40.6, 1.4, 48.6)], ['strip_white', [[22.6, 38.6], [27.4, 38], [28, 50], [23.2, 50.6]]], ['sticker_black', box(9.2, 55.6, 20, 69.4)], ['sticker_black', box(9, 38, 21, 49.6)], ['strip_white', box(4.4, 41.4, 6.4, 48.4)], ['strip_white', box(-12, 30.4, -8.2, 34)], ['sticker_black', box(-6.4, 50.4, -1.2, 54)]],
        patches: [[-3.8, 52.2, 1.8, 2.2], [13, 48, 1.2, 1.2], [13, 36, 1.2, 1.2], [18, 53.4, 1.6, 1.6]],
        sheet: [[-28.8, -39.6, 2], [29, -39.6, 2], [29, 23.9, 2], [-28.8, 23.9, 2]], paper: box(-2.6, -7.2, 3.4, -1.2), paperMaterial: 'strip_white', dots: [],
      },
    },
    lid: { plain: true, films: [[6, -2, 50, 58, 3], [18, 50, 20, 34, 2], [0, -56, 56, 20, 2]], leads: [], hooks: [], boxes: [['stiffener_steel', -11.3, 52.8, 35, 34, 2.86, 2.98, 6], ['port_insert', -5.6, 45, 3.4, 5.2, 2.76, 2.88], ['tape_yellow', -5.6, 41.4, 2.6, 5, 2.76, 2.88], ['foam_tape', 10, 14, 12, 24, 2.9, 3.02]] },
    battery: {
      foil: false, outline: box(-31.1, -51.8, 31.1, 23.4), r: 2, z: [-1.92, 2.25], belly: [2, -14], bellyR: [18, 26], guard: [0, 23.3, 0, 40], tape: [],
      sheets: [ // black band over the electronics at the top; the wide orange strip A with the pull tab B; clear ribbed sleeve on the other side
        ['sticker_black', box(-30, 16.8, 30, 22.6), 0], ['flex_amber', [[-30.4, -50.8], [-12.6, -50.8], [-12.6, -28.6], [-10.4, -22], [-10.4, -10], [-12.6, -4], [-12.6, 14.8], [-23, 14.8], [-27, 21.8], [-30.4, 21.8]], 0], ['tape_black', box(-29.6, -30, -20.6, 3.4), 1], ['flex_amber', box(-27, -28, -23.4, 1.6), 2],
        ['foil_slate', box(23.4, -50.8, 30.3, 21.4), 0], ...Array.from({ length: 22 }, (_, i) => ['tape_black', box(24, -49.6 + i * 2.95, 29.8, -48 + i * 2.95).map((q) => [...q, 0.3]), 1]),
      ],
    },
    cameras: [
      { name: 'main', x: LX, y: 59.8, w: 15.6, h: 15.6, z: [-1.7, 2.1], comb: 0, face: 'shield_can', lensR: 6.4 }, { name: 'tele', x: SX, y: 45, w: 11, h: 10.8, z: [-1.6, 1.8], comb: 0, face: 'shield_can', lensR: 4.2 }, { name: 'ultrawide', x: WX, y: 59.8, w: 9.2, h: 9, z: [-2.1, -0.72], comb: 0, face: 'shield_can', lensR: 3.9 },
    ],
    cameraPlate: [{ square: true, z: 1.75, material: 'stiffener_steel', outline: [[-27.1, 38.9], [-12.5, 38.9], [-12.5, 51], [-10.1, 51.4], [-10.1, 68.2], [-27.1, 68.2]].map((q) => [...q, 0.6]), field: [-18.8, 51.2, 5, 0.3], marks: [] }], // one steel frame holds the two bigger cameras
    frontCamera: { x: 0, y: 69.3, w: 7.8, h: 6.6, z: [-1.65], modules: [{ name: 'camera', x: 0, y: 69.3, w: 6.2, h: 5.8, z: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: box(9.5, 57, 19.3, 71.8), z: [0.6, 1.8], mouth: [14.4, 73.7, 8, 0.7], deep: [[14.4, 64.4, 9, 13.8, -1.85]], contacts: [], window: [14.4, 63, 7, 10], boxes: [['cable_blue', 15.2, 69.8, 3, 2.6, 1.78, 1.84], ['flex_amber', 14.2, 56.4, 2.6, 1.1, 0.9, 1.1]], aerials: { boxes: [], rings: [], polys: [] } }, // ear speaker in a steel box
      { // black housing over the whole bottom: loudspeaker at one end, a steel shield over the plugs of the small board at the other
        slot: 'loudspeaker', outline: [[-32.6, -69], [-29.2, -72.9], [28, -72.9], [32, -69], [32.4, -56], [31, -54], [-32.6, -54]], z: [1.6, 2.2], mouth: [-18.4, -73.2, 12, 1],
        window: [-14.8, -60.4, 12, 7.6], deep: [[-14.8, -59.8, 14, 9.4, -1.95]], contacts: [], print: 'NA21 E1D', label: [3.4, -66, 4, 4],
        boxes: [['stiffener_steel', 19, -58.4, 17, 5, 2.16, 2.26], ['stiffener_steel', 28, -64, 5, 9.6, 2.16, 2.26], ['stiffener_steel', 20.4, -65.6, 8, 5, 2.16, 2.24], ['stiffener_steel', 5, -57.6, 9, 4.4, 2.16, 2.24], ['foam_tape', -24.8, -62, 4.6, 9, 2.18, 2.3], ['foam_tape', 13.4, -65.6, 4, 5, 2.16, 2.28]],
        aerials: { boxes: [[14, -71.6, 14, 0.9], [-18, -71.6, 12, 0.9]], rings: [[-9.4, -68]], polys: [] },
      },
    ],
    motor: { print: 'M50', x: 7, y: -58.6, w: 7.6, h: 7.4, z: [-2.08, 0.4], face: 0.7 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [
        { joint: 'port_low', x: 7.6, y: -64.8, n: 66, z: PORT }, { joint: 'link_low', x: 18.6, y: -58.7, n: 62, z: PORT }, { joint: 'screen', x: 28.7, y: -63.4, n: 48, a: 90, z: PORT }, { joint: 'finger', x: -1.6, y: -65, n: 20, z: PORT }, { joint: 'aerial_low', ...coax, x: 17, y: -68.4, z: PORT, tail: 90 }],
      board: {
        seed: 134, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-10.8, -72.9], [28.8, -72.9], [30.4, -70], [30.9, -68], [30.9, -58.8], [31.3, -58], [31.3, -54.8], [12.7, -54.8], [12.7, -62.2], [-9, -62.2], [-9, -66], [-10.8, -67]],
        holes: FOOT.slice(0, 4).map(([x, y]) => ({ x, y, r: 0.85 })),
        faces: { front: { density: 0.75, keep: [[-4.9, -73.6, 4.9, -68.2]], chips: [
          tin('mic', 10.8, -68.7, 3.4, 2.2, 0.9), chip('gate', 14.6, -70.4, 1.8, 2.2, 'PM946', 0.5), chip('switch', 15, -64.4, 1.6, 2, 'PM616', 0.5), chip('guard', 25.6, -56.4, 1.4, 1.2, 'AMP537', 0.45), chip('motor_driver', 11.6, -63.4, 1, 1.4, 'DPS657', 0.45), gold('spring0', 10.6, -71.9, 2.4, 1), gold('spring1', -6.8, -63.8, 0.9, 1.7), gold('spring2', -5.2, -63.8, 0.9, 1.7), { ...gold('pad', -9.7, -71.4, 1.4, 1.6, 0.25), balls: false },
        ], coils: [{ x: 14.4, y: -67.6, w: 1.2, h: 0.9 }, { x: -7.4, y: -66.6, w: 1.2, h: 0.9 }], cans: [can({ id: 'boost', t: 1.1, pits: [[-0.2, 2.9], [2.4, 0.6]] }, [[18.8, -62.4], [18.8, -67], [20, -67.6], [20, -71], [23.4, -71], [23.4, -69.2], [25.6, -68.8], [25.6, -62.4]])] } },
      },
    },
    leads: [ // one wide cable under the battery with two tongues up and two tongues down
      { slot: 'port_cable', w: 18.6, pts: [[-2.4, 20.6, U - 0.03], [-1.6, 16, U - 0.03], [-1.2, 10, U - 0.03], [-1, -26, U - 0.03], [0.6, -31, U - 0.03], [6.4, -40, U - 0.03], [10.6, -46, U - 0.03], [12.4, -49.4, U - 0.03]], marks: [[-1.4, 14, 8, 4, U + 0.05, 'MAIN \u25b2'], [9.4, -44, 8, 4, U + 0.05, 'SUB \u25bc']] },
      { slot: 'port_cable', w: 9.8, pts: [[7.9, 25.6, 1.5], [7.9, 24.9, 1.4], [7.9, 24.3, 0.8], [7.9, 24, -0.4], [7.9, 23.7, -1.5], [7.9, 21.8, U], [7.4, 19, U], [5.8, 14.6, U], [3.6, 10, U]], marks: [] },
      { slot: 'port_cable', w: 9.8, pts: [[-12.2, 25.4, 1.5], [-12.2, 24.8, 1.4], [-12.2, 24.3, 0.8], [-12.2, 24, -0.4], [-12.2, 23.7, -1.5], [-12.2, 21.8, U], [-11.6, 19, U], [-9.4, 14.6, U], [-6.2, 10, U]], marks: [] },
      { slot: 'port_cable', w: 9.2, pts: [[4, -42, U], [6.6, -46.4, U], [7.5, -50, U], [7.6, -51.6, -1.85], [7.6, -52.2, -0.9], [7.6, -52.6, 0.3], [7.6, -53.1, 1.05], [7.6, -54.4, 1.4], [7.6, -57, 1.45], [7.6, -60.4, 1.42]], marks: [] },
      { slot: 'port_cable', w: 9.2, pts: [[13.4, -42, U], [17, -46.4, U], [18.4, -50, U], [18.6, -51.6, -1.85], [18.6, -52.2, -0.9], [18.6, -52.6, 0.3], [18.6, -53.1, 1.05], [18.6, -54.4, 1.35]], marks: [] },
      wire('cable_blue', [[29.8, 34.6, 1.4], [30.8, 33, 1.3], [31.9, 30, 1], [32.3, 26, 0.6], [32.35, 18, 0.4], [32.35, -10, 0.4], [32.35, -44, 0.4], [32, -49, 0.5], [30, -53.2, 0.7], [27.4, -55, 0.85], [25.7, -57, 0.9], [25.4, -60, 0.9], [23.6, -61.7, 0.9], [19, -61.9, 0.9], [17.4, -63.2, 0.9], [17, -65.6, 0.88]]),
      wire('flex_black', [[27.8, 30.6, 1.5], [28.8, 29.2, 1.7], [30.4, 27.6, 1.75], [31.8, 25, 1.6], [32.3, 20, 1.3], [32.35, 0, 1.3], [32.35, -44, 1.3], [31.8, -49, 1.2], [30, -51.9, 0.9], [26, -53.1, 0.5], [20, -53.6, 0.3], [0, -53.7, 0.3], [-10, -53.7, 0.3], [-24, -53.6, 0.2], [-28, -53.8, 0], [-30, -55, -0.1], [-30.6, -56.6, -0.12]]),
      { ...wire('strip_white', [[-25.6, 32.5, 1.5], [-20.6, 32.5, 1.5], [-15.6, 32.7, 1.6], [-12.6, 33, 1.75], [-11, 34.4, 1.8], [-9.6, 38, 1.8], [-8, 43, 1.8], [-6.2, 46.8, 1.8], [-4, 49, 1.8], [0, 51.2, 1.8], [4, 52.4, 1.8], [9, 52.2, 1.8], [13, 53.4, 1.8], [16, 54.3, 1.8], [18.4, 54.8, 1.65], [19.6, 54.9, 1.5]]), w: 0.5 }, // stays on the board, laid over the big shield
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 5, to: 55, at: [11.6, 28, 39.4] }],
    fingers: [[32.6, 18, 90], [32.6, -40, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 8, material: 'flex_amber', pts: [[32.75, -63.4, -2.75], [32.7, -63.4, -1.4], [32.6, -63.4, -0.1], [32.2, -63.4, 0.75], [31, -63.4, 1.02]] },
      { joint: 'finger', from: 'screen', w: 3.4, material: 'flex_amber', pts: [[0, -58.2, -2.75], [0, -58.3, -1.4], [0, -58.5, 0.2], [-0.2, -59.4, 1], [-0.9, -62, 1.15]] },
      { joint: 'port', from: 'port_cable', w: 9.8, pts: [[7.9, 25.8, 1.5], [7.9, 26.6, 1.5]] }, { joint: 'link', from: 'port_cable', w: 9.8, pts: [[-12.2, 25.6, 1.5], [-12.2, 26.4, 1.5]] }, { joint: 'port_low', from: 'port_cable', w: 9.2, pts: [[7.6, -60.6, 1.42], [7.6, -62.6, 1.2]] }, { joint: 'link_low', from: 'port_cable', w: 9.2, pts: [[18.6, -54.6, 1.35], [18.6, -56.4, 1.12]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[29.7, 34.8, 1.4], [29.4, 35.7, 1.33]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, pts: [[27.7, 30.8, 1.5], [27.4, 31.7, 1.35]] }, { joint: 'aerial_low', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[17, -65.8, 0.88], [17, -67.2, 0.78]] },
      { joint: 'aerial_3', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[-25.8, 32.5, 1.48], [-26.6, 32.45, 1.36]] }, { joint: 'aerial_4', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[19.8, 54.95, 1.48], [20.6, 55, 1.36]] },
      { joint: 'battery', w: 3.4, pts: [[28, 19.8, 2.38], [23, 19.8, 2.38], [20.2, 20.4, 2.38], [19.3, 21.8, 2.28], [19.1, 23.6, 1.95], [19.1, 25.4, 1.6]] }, { joint: 'battery_2', from: 'battery', w: 3.4, pts: [[-14, 19.8, 2.38], [-3, 19.8, 2.38], [0.2, 20.4, 2.38], [1.2, 21.8, 2.28], [1.4, 23.6, 1.95], [1.4, 25.2, 1.6]] },
      { joint: 'flash', from: 'coil', w: 2.6, pts: [[-8, 41.8, 2.42], [-9.8, 39.6, 2.42], [-11, 37.4, 2.42], [-12.6, 36, 2.42], [-14, 35.5, 2.35], [-15.4, 35.3, 1.95], [-16.4, 35.2, 1.65]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-33.3, 52, 0], [-32.9, 52, 0.9], [-32.1, 52, 1.45], [-31, 52, 1.6]] },
      { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[-3.7, 68, 0.3], [-4.2, 68, 1], [-4.9, 68, 1.42]] },
      { joint: 'camera_main', w: 8, material: 'flex_black', pts: [[-10.7, 57.4, -1.7], [-9.4, 57.4, -1.86], [-3, 57.4, -1.86], [2.2, 57.4, -1.86], [3.8, 57.4, -1.7]] }, { joint: 'camera_tele', w: 7, material: 'flex_amber', pts: [[-24.5, 45, 0.9], [-25.1, 45, 1.4], [-25.7, 45, 1.52]] }, { joint: 'camera_wide', w: 5, material: 'phone_copper', pts: [[1.5, 59.2, 1.2], [2.8, 59, 1.5], [4.2, 58.8, 1.52]] },
    ],
    covers: [
      { // small aerial board standing alone in the corner beside the loudspeaker, at the end of the black wire
        slot: 'sensor_cover', z: -0.5, t: 0.4, material: 'pcb_black', outline: [[-32, -55.6], [-32, -66], [-30, -70.4], [-28, -70.4], [-28.4, -57.4], [-29.8, -55.6]], windows: [[-30.4, -65.7, 1.8, 1.8]],
        boxes: [['nickel_can', -30.6, -61.4, 2.4, 3.4, -0.12, 0.6], ['contact_gold', -30.8, -57, 1.2, 1.2, -0.14, 0], ['sticker_black', -29.6, -58.8, 1, 1.2, -0.12, 0.25], ['strip_white', -29.6, -68.8, 1.6, 1.6, -0.12, -0.06]],
      },
    ],
    screws: [...screws('coil', 'coil', COVER, 5.2, 2.27, { post: false }), ...screws('coil_silver', 'coil', SILVER, 4, 2.27, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 3.4, 2.21, { under: 0.7, post: false })],
    screen: {
      ...I.screen, z: 2.5, sheet: box(-31.4, -50, 31.4, 72.6), pads: [[32.4, 12], [32.4, -9], [-32.4, -15], [-32.4, 21]],
      films: [['flex_black', box(-27, -73.4, 27, -62.4)], ['sticker_black', box(-6, -72.4, 6, -62.8), 0.02], ['flex_amber', box(-3.4, -70.6, 3.4, -64), 0.04]],
    },
    order: {
      parts: {
        coil: { under: glass }, sensor_cover: { under: foot }, port_cable: { under: [...loose, 'battery'], bond: ['tape', 1] }, antenna_cable: { under: loose, bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: glass }, vibration_motor: { under: [...foot, 'port'], bond: ['tape', 1] }, port: { under: foot },
        rear_camera: { under: ['board'] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: open }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] }, ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { screen: foot, finger: foot, port: open, port_low: foot, link: open, link_low: foot, aerial_1: open, aerial_2: open, aerial_3: open, aerial_4: open, aerial_low: foot, battery: open, battery_2: open, flash: glass, buttons_right: open, front_camera: open, camera_main: ['board'], camera_wide: open, camera_tele: open },
    },
    simReader: { x: 18.2, y: -65.4, w: 14.4, h: 13.6, a: -90, low: true, z: -0.45 },
  },

  board: {
    seed: 133, z: [top, LOW], colour: 'black',
    outline: [[-29.8, 24.7], [31.4, 24.7], [31.6, 27], [31.6, 66.4], [28.4, 71], [25.8, 72.6], [19.8, 72.6], [19.8, 55.6], [9, 55.6], [9, 72.4], [5.5, 72.4], [5.5, 65], [-4.2, 65], [-4.2, 72.6], [-26.4, 72.8], [-31.3, 67.4], [-31.3, 46.6], [-29.8, 45]],
    openings: [[[-25.8, 38.3], [-12.2, 38.3], [-12.2, 51], [-9.4, 51.4], [-9.4, 68], [-27.2, 68], [-27.2, 51], [-25.8, 50]]],
    holes: [...COVER, ...SILVER].map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'port', x: 7.9, y: 27.5, n: 62 }, { joint: 'link', x: -12.2, y: 27.3, n: 60 }, { joint: 'battery', x: 19.1, y: 27.4, n: 14, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: 1.1, y: 27.4, n: 12, W: 2.6, pitch: 0.5 },
      { joint: 'camera_main', side: 'under', x: 6.2, y: 57.5, n: 46, a: 90 }, { joint: 'camera_tele', x: -27.6, y: 45, n: 40, a: 90 }, { joint: 'camera_wide', x: 6.3, y: 58.7, n: 30, a: 90 }, { joint: 'front_camera', x: -6.5, y: 68, n: 28, a: 90 }, { joint: 'flash', x: -18, y: 35.2, n: 20, a: 90 }, { joint: 'buttons_right', x: -29.4, y: 52, n: 8, W: 1.6, a: 90 },
      { joint: 'aerial_1', ...coax, x: 28.8, y: 36.7, tail: -60 }, { joint: 'aerial_2', ...coax, x: 27, y: 32.7, tail: -70 }, { joint: 'aerial_3', ...coax, x: -27.7, y: 32.4, tail: 0 }, { joint: 'aerial_4', ...coax, x: 21.7, y: 55, tail: 180 },
    ],
    faces: {
      front: { // back of the board: one very big shield over the power chips with a dotted heat foil, smaller ones around it, a gold pad where the wide camera rests
        density: 0.9,
        chips: [
          { ...chip('power', 1.4, 46.6, 5.4, 5.4, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', -6, 40.4, 5.2, 5.2, 'PMX65Q'), chip('power3', 1.6, 39.4, 4.4, 4, 'PM616'), { ...chip('charge', 12.4, 46, 6, 5.4, 'SCP77 2003'), slot: 'charge_chip' }, chip('charge2', 14.6, 38, 5.6, 5, 'SCP77 2003'), chip('wireless', 8, 52.4, 4.4, 3, 'WPR5936'), chip('codec2', -5, 34, 4, 3, 'DSP843'),
          chip('radio_power', 25.4, 60.6, 4, 4.4, 'PM616'), chip('front_end', 24.2, 42.6, 5, 5, 'FEM8245', 0.8), chip('sound', -23.1, 35.6, 3, 2.8, 'AMP537', 0.6), chip('nfc_amp', 21.4, 51.6, 1.9, 2, 'AMP537', 0.5), chip('switch', 7.2, 67.8, 2, 2.2, 'PM616', 0.5), chip('gate', 3, 58, 1.3, 1.5, 'PM946', 0.5), chip('gyro', 27, 50.2, 1.8, 2.2, 'STC1A3', 0.8), chip('guard', -15.9, 32.1, 0.9, 1.1, 'PM946', 0.45),
          { id: 'wide_pad', x: -3.4, y: 59.4, w: 8.6, h: 7.8, t: 0.1, finish: 'contact_gold', dot: false, balls: false }, { id: 'hall', x: 21.3, y: 49.6, w: 1.9, h: 1.1, t: 0.9, finish: 'strip_white', dot: false }, tin('light', 28.2, 48, 1.8, 1.2, 0.8), { id: 'light2', x: 23.6, y: 28.4, w: 1.6, h: 2.2, t: 0.9, finish: 'strip_white', dot: false }, { id: 'light3', x: 23.6, y: 25.8, w: 1.6, h: 1, t: 0.8, finish: 'strip_white', dot: false }, tin('code', 7.2, 70.6, 2.4, 2, 0.4),
          ...[[-17.8, 71.4], [-12.4, 71.4], [21, 71], [24.4, 71]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.6, 2)), ...[[-21.4, 26.8], [-19.7, 26.8], [20.9, 63.2]].map(([x, y], i) => gold(`spring${i + 4}`, x, y, 1.2, 2.2)), ...[[30.8, 61.6], [30.8, 58.4], [30.8, 29.2]].map(([x, y], i) => gold(`spring${i + 7}`, x, y, 1.1, 1.8)),
          ...[[-28, 68.2], [-9.8, 69.3], [-27.9, 59.3], [20.9, 67], [25.6, 65.9], [30.4, 64.6], [26.4, 29], [-24.4, 29]].map(([x, y], i) => gold(`coax_spare${i}`, x, y, 1.3, 1.3, 0.6)),
        ],
        coils: [{ x: 30, y: 48.4, w: 1, h: 1.4 }, { x: -14.2, y: 34.2, w: 0.9, h: 1 }, { x: -29, y: 66, w: 0.9, h: 1.4 }, { x: 3.2, y: 61.4, w: 1.4, h: 0.8 }],
        cans: [
          can({ id: 'power', t: 0.9, pits: [[-18.8, -5.7], [12.4, 9.9], [18.8, -11]], films: [['stiffener_steel', [[-10.4, 31.2], [0.8, 31.2], [0.8, 33.6], [8, 33.6], [8, 36], [14.9, 36], [14.9, 31.4], [18, 31.4], [18, 50.8], [-6, 50.8], [-6, 45.6], [-10.4, 44.4]]], ['sticker_black', [[1.2, 31.2], [7.6, 31.2], [7.6, 33.2], [1.2, 33.2]]], ['sticker_black', [[8.4, 53, 0.3], [15.6, 53.2, 0.3], [14.4, 54, 0.3], [8.4, 54.2, 0.3]]], ['shield_can', box(9, 31.2, 14.5, 35.4), 0.06], ['sticker_black', [[-4.6, 48], [-2.6, 46.2], [-1, 48.4], [-3, 50.2]], 0.06]] },
            [[-14.8, 29.8], [25.3, 29.8], [25.3, 35.4], [19, 36.2], [18.6, 37.4], [18.8, 53.6], [16.6, 54.8], [8, 54.8], [3.6, 53.6], [1, 52], [-7, 52], [-7, 47.2], [-8.4, 45.8], [-11.2, 45.4], [-11.2, 38.6], [-14.8, 37.6]]),
          can({ id: 'radio', t: 1.35, pits: [[-1.8, -1], [3.7, -5.3]] }, [[23.6, 52], [29.4, 52], [29.4, 63.6], [28.2, 65], [22.2, 65], [22.2, 61.4], [20, 60.6], [20, 57.6], [23, 56.8]]),
          can({ id: 'side', t: 1.35, pits: [[1.6, 3.8], [-2.6, -4.2]] }, [[20.2, 37.2], [26.4, 37.2], [28.4, 39.6], [28.4, 43], [26.6, 47.6], [20.4, 47.6], [19.6, 46.6], [19.6, 38]]),
          can({ id: 'corner', t: 1.35, pits: [[-0.3, -1.1]] }, box(-30.5, 61, -27.7, 65.1)), can({ id: 'top', t: 1.2, pits: [] }, box(-23.4, 69.2, -20.2, 72)),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage and power under one big copper-covered shield with grey heat paste; plug of the main camera
        density: 0.85,
        chips: [
          chip('processor', -0.6, 39.4, 14, 13, 'QUORK SD8G2', 0.5), { ...chip('ram', -0.6, 39.4, 13.4, 12.4, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 13, y: 33, w: 11.5, h: 11, t: 0.95 }, chip('power4', -11.6, 32, 4.6, 4.6, 'PMX65Q'), chip('power5', 15, 42.8, 4.4, 4.4, 'PM616'), chip('screen_power', 9.6, 48.4, 2.8, 4, 'DPS657'), chip('codec', 5.6, 28.2, 1.4, 1.4, 'PM946', 0.5),
          chip('transceiver', -1.4, 56.6, 5.6, 6, 'TRX735', 0.7), chip('wifi', 16, 51.4, 5, 4, 'MGW1232', 0.7), chip('front_end2', 25, 33.2, 4, 5, 'FEM5844'), chip('front_end3', 25.6, 60, 4, 4, 'FEM8245'), chip('front_end4', 25, 44, 4.4, 4, 'FEM5844'), chip('nfc', -20.4, 34.4, 2.6, 2.6, 'NFC210'), chip('sound3', -20.4, 28.6, 2.6, 2.2, 'AMP537'),
          { id: 'light_sensor', x: -6.3, y: 68.8, w: 1.4, h: 3.2, t: 1.1, finish: 'sensor_window', dot: false }, chip('amp', 30.4, 41.2, 1.5, 2.4, 'AMP537', 0.6), chip('gate1', 30.6, 52, 1.3, 1.9, 'PM946', 0.5), { id: 'switch_block', x: -26.6, y: 33, w: 3.4, h: 2.4, t: 0.9, finish: 'port_insert', dot: false }, chip('secure', -27, 47.4, 1, 1.4, 'STC1A3', 0.5),
          ...[[-18, 71], [-12.6, 71], [-9.4, 71.4], [21.4, 70.8], [24.8, 70.8], [7.2, 70.8]].map(([x, y], i) => gold(`rim${i}`, x, y, 1.2, 1.8, 0.9)), ...[[-30, 52], [-30, 47], [30.6, 63.6], [30.6, 57.8], [30.6, 54.6], [30.6, 38.2], [30.4, 34.2], [21.2, 66.4]].map(([x, y], i) => gold(`rim${i + 6}`, x, y, 1.2, 1.5, 0.9)), ...[-7.8, -6.8, -5.8, -4.9].map((x, i) => ({ ...gold(`strip${i}`, x, 65.9, 0.6, 0.8, 0.25), balls: false })),
        ],
        coils: [{ x: 10.8, y: 54, w: 1, h: 1.4 }, { x: 7.2, y: 67.6, w: 1.6, h: 1 }, { x: 4, y: 63.4, w: 1.2, h: 0.9 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-16.6, 6], [16.8, -11.7], [-8, 11]], films: [['phone_copper', [[-15, 28], [-13.6, 26], [-8, 26], [-6.9, 28.2], [-4.2, 29.8], [-1.5, 28.2], [-0.6, 26], [19, 26], [19, 43.6], [16.8, 45.8], [12.8, 46.4], [10.8, 50.4], [4.4, 50.8], [1.6, 48.6], [-7.6, 48.6], [-8, 46.2], [-10.4, 45], [-10.4, 38.6], [-15, 34]]],
            ['graphite_sheet', [[-7, 40.6], [-4, 40.8], [0, 41.2], [5, 42.6], [4, 44.2], [-1, 45], [-5.6, 44.6]], 0.06], ['graphite_sheet', [[-14, 30.4], [-12.4, 29], [-9.4, 29.2], [-8.6, 31.4], [-10, 34], [-12.6, 34.4], [-14, 32.6]], 0.06], ['graphite_sheet', [[9, 29.6], [10.6, 27.8], [13.6, 27.8], [15, 30], [14, 32], [10.6, 32.2]], 0.06]] },
            [[-15.8, 25.4], [-7.2, 25.4], [-6.4, 27.6], [-4.2, 28.8], [-2, 27.6], [-1.2, 25.4], [19.8, 25.4], [19.8, 46.4], [13.4, 47], [11.4, 51.4], [4, 51.6], [1.2, 49.4], [-8.2, 49.4], [-8.6, 46.8], [-11.2, 45.6], [-11.2, 38], [-15.8, 34.4]], true),
          can({ id: 'radio', t: 1.35, pits: [[-1.2, 5], [3.8, -4.6]], films: [['phone_copper', box(-5.4, 51.4, 0.4, 54)]] }, [[-8.6, 50.8], [0.6, 50.8], [3, 53], [3, 61.6], [1.6, 64.2], [-2.6, 64.2], [-3.6, 62.6], [-8.6, 62]], true),
          can({ id: 'side', t: 1.35, pits: [[-3.4, 8], [-5, 8], [7, 1.7], [-2, -11.6]], films: [['phone_copper', box(20.6, 46.4, 28.8, 55)]] }, [[21.4, 38.4], [28.4, 38.4], [29.4, 40], [29.4, 63], [28, 64.6], [22.6, 64.6], [20.6, 63], [20.6, 54.8], [12.2, 54.6], [12.2, 52.4], [14.4, 48.2], [20.8, 47.6]], true),
          can({ id: 'low', t: 1.35, pits: [[-2.8, 4.2]] }, [[20.9, 25.4], [25.2, 25.4], [25.4, 27.4], [27, 28.6], [30.6, 28.8], [30.6, 32.4], [29.6, 33], [29.4, 36], [28.4, 37.2], [21, 37.2]], true),
          can({ id: 'low2', t: 1.35, pits: [[-2.4, 4], [-3, -4.4]] }, [[-26.4, 28.4], [-23.4, 27.8], [-22.8, 25.4], [-17, 25.4], [-17, 34.6], [-19.6, 37.4], [-25.2, 37.4], [-25.2, 35.2], [-23.2, 34.4], [-23.2, 31], [-26.4, 30.6]], true),
          can({ id: 'corner', t: 1.35, pits: [[0.2, -2.6]] }, box(-30.6, 58.4, -27.8, 65.4), true), can({ id: 'corner2', t: 1.35, pits: [[0.3, 1.8]] }, box(-29.2, 38.8, -26.4, 43.8), true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[1.4, 29, 4, 0.8], [27, 34.6, 2, 1], [-14.4, 35.6, 1, 1]], short: { side: 'front', x: -16.4, y: 30.4 }, scrape: [-6, 58, 60, 4],
  },
};
