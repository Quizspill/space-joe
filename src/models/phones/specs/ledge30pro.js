// Motormoth Ledge 30 Pro (names.companies.motormoth.devices.ledge30pro): frosted glass back with a tall soft pill that holds three round windows in a column.
// Inside: a dark cover that carries the lens plate, printed aerials and the charging coil; a big yellow-edged battery with a plug at each top corner; two wide
// S-shaped cables under it; and two small boards at the bottom, one with the port and one with the card reader round the coin motor.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in repair-guide and shop photos.
import { can } from './milkyway22.js';
import { spec as base, upwards } from './ledge20pro.js';
import { screws } from './milkyway21.js';
const top = 0.9, LOW = 0.15, PORT = 0.05, U = -2.3, LX = -21.8;
const COVER = [[-32.1, 75.8], [-6.3, 76.4], [31.4, 76.4], [-31, 61.9], [-13, 62.1], [20.1, 60.3], [32.6, 55.8], [20.4, 46], [-30.6, 24], [5.4, 24.2], [31.9, 23.9]], FOOT = [[-11.8, -61.6], [-9.8, -70.9], [7, -65.2], [7.4, -71.9], [32.2, -64.1], [29.9, -75.8]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], tight = (o, r = 0.3) => o.map((p) => [p[0], p[1], r]);
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const lid = ['back_glass'], open = ['back_glass', 'coil'], foot = ['back_glass', 'lower_cover'], loose = [...open, 'lower_cover'], floor = [...loose, 'battery'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };

export const spec = {
  ...base, id: 'ledge30pro',
  size: { w: 75.95, h: 163.06, d: 8.79 }, corner: { r: 6.8, ramp: 0.2 }, glassIn: 3.6,
  frame: { ...base.frame, flat: 3.1, lip: 3.7, shelf: 3.1 },
  front: { ...base.front, cut: { ...base.front.cut, y: 73.6 } },
  back: { material: 'phone_ledge30pro_back', curve: 2 }, screenMaterial: 'phone_ledge30pro_screen', batteryMaterial: 'phone_ledge30pro_battery', boardMaterial: 'phone_ledge30pro_board',
  camera: { // low glass pill; the middle lens is the biggest
    x: -18.4, y: 51.2, w: 30.2, h: 50.6, r: 13.6, ramp: 0.1, high: 0.8, soft: 0.6, foot: 0.7, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    pills: [[-9.2, 16.2, 3.6, 7.4, 1.8, 'flash_lens', 0.04]], strokesMaterial: 'lens_ring', strokes: upwards(-8.6, -17, '50MP|='),
    lenses: [{ name: 'ultrawide', x: LX, y: 15.6, r: 6.7, rise: 0.35 }, { name: 'main', x: LX, y: -0.6, r: 8, rise: 0.55 }, { name: 'depth', x: LX, y: -16.8, r: 6.4, rise: 0.35, eye: 2.4 }],
    extras: { flash: { x: -9.2, y: 17.8, r: 1.35, also: [-3.2], flat: true }, mic: { x: -9.4, y: 7.2, r: 0.6 } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 54, len: 18, w: 1.9 }, { name: 'button_power', side: 'right', y: 32.4, len: 14.6, w: 2.2 }],
    sim: { side: 'bottom', x: -16.4, len: 13.4, w: 2.3, z: 0.1, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.65, x: [16.2, 18.6, 21, 23.4, 25.8, 28.2] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [9.4] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [12] }],
  },
  variants: [[8, 128], [8, 256], [12, 256]].map(([r, gb]) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: r === 8 ? 'MOLTEN LP5 8GB' : 'RIMECO LP5 12GB' }, storage: { print: `STASHA NV-${gb}G` }, ...(r === 12 && { priceTimes: 1.07 }) })),
  colours: { blue: { back: '#2b4656', bump: '#0f1c2c', metal: '#1c2740', band: '#172036' }, white: { back: '#e6e6ea', bump: '#cfdbe8', metal: '#c3c8d2', band: '#a4aab5' } },

  inside: {
    z: { plate: [-2.65, -2.41], top: 2.6 }, plateMaterial: 'alu_inner', tornCable: 'buttons_right',
    plateHoles: [[0, 73.6, 6.4, 6], [24.4, 26.8, 11.6, 4.6], [10, 72.6, 8.6, 6.8]], ribs: [[0, -58.4, 62, 0.5, 2.6]],
    floor: [
      ['cable_blue', box(-29.2, 60.6, -14.6, 73.2)], ['cable_blue', box(-30.4, 42.6, -13.4, 59.6)], ['strip_white', box(-28, 62, -19, 67)], ['sticker_black', box(3, 44, 11.4, 53)], ['port_insert', tight(box(13.4, 50.4, 16, 55.2), 0.8)], ['strip_white', box(14.4, 40, 18.4, 43.6)], ['tape_mint', box(18, 66, 23.4, 71)], ['phone_copper', box(-9, 58, -4, 64)], ['strip_white', box(-10.6, 45.4, -4, 49)],
      ['strip_white', box(-28.6, -53, -12.4, -40)], ['strip_white', box(18.6, -53, 27.6, -14)],
    ],
    coil: {
      x: 2.6, y: -17, r: 25, bracket: { // dark cover of the board with printed aerials; its long black sheet carries the coil over the battery
        z: 2.45, sheetZ: 3, plateMaterial: 'port_insert', springs: [],
        plates: [[[-34.4, 22.2], [34.4, 22.2], [34.4, 75.4], [31.2, 79.2], [-31.2, 79.2], [-34.4, 75.4]]],
        cuts: [[-21.8, 66.9, 11.8, 11.8], [-21.8, 50.6, 14.6, 14.6], [-22.2, 34.2, 8, 8], [26.8, 56.4, 4.4, 21.2], [-9.4, 58.4, 1.8, 2.8]],
        films: [[[-1.2, 22.8], [25.6, 22.8], [25.6, 26.6], [29.8, 27.4], [31, 30], [31, 35], [29, 37.2], [21.6, 37.2], [18.2, 40.4], [17.2, 44], [17.2, 60], [15, 64.4], [9, 64.8], [6.6, 62.4], [6.6, 59.6], [-1.2, 59.6]]],
        labels: [
          ['stiffener_steel', tight([[-1.2, 68.4], [2.8, 68.4], [2.8, 67.6], [9.2, 67.6], [9.2, 77.3], [26.6, 77.3], [26.6, 78.5], [5.4, 78.5], [5.4, 78.9], [-1.2, 78.9]], 0.2)], ['stiffener_steel', box(14.6, 69, 28.4, 74.6)], ['stiffener_steel', tight(box(30.4, 58.2, 33.6, 71.6))], ['stiffener_steel', tight(box(30.4, 46.4, 33.6, 53.4))],
          ['strip_white', tight([[22.2, 42.8], [29.4, 42.8], [29.4, 44.8], [23.9, 44.8], [23.9, 67.8], [29.4, 67.8], [29.4, 69.6], [22.2, 69.6]], 0.2)], ['stiffener_steel', tight([[-33.8, 27], [-32.6, 27], [-32, 41], [-33.8, 47]])], ['stiffener_steel', box(-20.6, 77.2, -14.4, 78.8)],
          ['flex_amber', tight([[-13.6, 69.4], [-11.6, 64.2], [-7.4, 62.4], [-6.6, 64], [-6.6, 71], [-8.4, 72.4], [-13.6, 72.4]], 0.8)],
        ],
        patches: [], sheet: [[-29.6, -56], [32.6, -56], [32.6, 17.4], [25.4, 17.4], [25.4, 21.6], [-1.2, 21.6], [-1.2, 17.4], [-29.6, 17.4]], paper: box(-2, -21, 9, -13.6), paperMaterial: 'strip_white', dots: [], rings: [[2.6, -17, 25.4, 0.9], [2.6, -17, 9, 0.8]],
      },
    },
    lid: { plain: true, films: [[8, 46, 28, 34, 2], [0, -17, 54, 60, 3], [0, -68, 58, 14, 2]], leads: [], hooks: [] },
    battery: {
      foil: false, outline: box(-28.8, -57, 33.4, 17.8), r: 2, z: [-2.12, 2.28], belly: [2.3, -20], bellyR: [19, 26], guard: [2.3, 18, 0, 42], tape: [],
      sheets: [['sticker_black', box(-26, 14.2, 31, 17), 0], ['tape_yellow', box(-24.6, 9.8, 29.2, 13.6), 0], ['tape_yellow', box(30.2, -56.2, 32.6, 13.6), 0], ['tape_yellow', box(-28, -56.2, -25.6, 13.6), 0], ['tape_yellow', box(-24.8, -56.2, 29.4, -53.6), 0], ['sticker_black', box(-24, -48, -18, -38), 1]],
    },
    cameras: [
      { name: 'ultrawide', x: -22, y: 66.9, w: 12.8, h: 12.6, z: [-1.9, 2.5], comb: 0, face: 'shield_can', lensR: 5 }, { name: 'main', x: -22, y: 50.9, w: 16.2, h: 16.6, z: [-1.5, 2.7], comb: 0, face: 'shield_can', lensR: 6.6 }, { name: 'depth', x: -22.6, y: 34.2, w: 6.8, h: 7, z: [-1, 2.1], comb: 0, face: 'port_insert', lensR: 2.2 },
    ],
    cameraBars: [],
    frontCamera: { x: 0, y: 73.6, w: 7.8, h: 7, z: [-1.95], modules: [{ name: 'camera', x: 0, y: 73.6, w: 6.6, h: 6.2, z: 1.8 }] },
    speakers: [
      { slot: 'earpiece', outline: box(4.8, 67.6, 15.8, 77.2), z: [0.9, 2.1], mouth: [6, 78, 7, 0.7], deep: [[10.2, 72.4, 10.2, 8.8, -1.9]], contacts: [], window: [10.2, 72.4, 8.4, 7], boxes: [['flex_amber', 9.6, 67.9, 8, 0.6, 2.08, 2.14]], aerials: { boxes: [], rings: [], polys: [] } },
      { slot: 'loudspeaker', outline: [[-34.6, -73, 3], [-31.4, -77.4, 3], [-13.4, -77.4, 1], [-13.4, -64, 1], [-9.8, -64, 1], [-9.8, -59.2, 1], [-34.6, -59.2, 1]], z: [1.2, 1.95], mouth: [-22.2, -77.9, 15, 1], window: [-22.6, -70.2, 14.6, 12.2], deep: [[-24, -70, 19, 13.4, -2.2]], contacts: [[-12, -62]], boxes: [['cable_blue', -28.6, -61.6, 2.8, 2.6, 1.86, 1.98], ['foam_tape', -16, -61.6, 2.8, 2.6, 1.86, 1.98]], aerials: { boxes: [], rings: [], polys: [] } },
    ],
    motor: { print: 'M50', x: 27.4, y: -69.2, r: 4.2, z: [-2.38, 0.9] },
    portFlex: { // board with the card reader, right of the port
      z: -0.6, mics: [], plates: [], tiny: [], split: true, sockets: [{ joint: 'sim_low', x: 15.4, y: -62.2, n: 44, z: PORT }, { joint: 'aerial_low1', ...coax, x: 27.4, y: -61.6, z: PORT, tail: 30 }, { joint: 'aerial_low2', ...coax, x: 14.8, y: -69.4, z: PORT, tail: 30 }],
      board: {
        seed: 151, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[9.9, -76.8], [32.4, -76.8], [34.4, -74.6], [34.4, -59.6], [9.9, -59.6]],
        openings: [Array.from({ length: 12 }, (_, i) => [27.4 + 4.9 * Math.cos(i * Math.PI / 6), -69.2 + 4.9 * Math.sin(i * Math.PI / 6), 1.2])],
        holes: FOOT.slice(4).map(([x, y]) => ({ x, y, r: 0.9 })).concat({ x: 24, y: -63.4, r: 0.8 }),
        faces: { front: { density: 0.8, chips: [
          chip('reader_guard', 16.4, -73.2, 2.4, 2.4, 'PM946', 0.5), chip('tuner', 13, -72.8, 2.6, 2.6, 'DPS657', 0.5), tin('clip0', 18, -70.6, 1.4, 2.4, 0.9), tin('clip1', 20.6, -70.6, 1.4, 2.4, 0.9), tin('clip2', 12.4, -75.4, 2.4, 1.1, 0.9), { id: 'code', x: 18.8, y: -74.4, w: 4.2, h: 3, t: 0.3, finish: 'foil_slate', dot: false }, tin('clip3', 20.4, -61, 2, 0.9, 0.5), chip('line', 21, -64.4, 2, 1.6, 'PM616', 0.5), tin('clip4', 32.6, -69, 1.2, 2, 0.8), gold('test0', 11, -60.6, 1, 1, 0.3),
        ], coils: [{ x: 11.8, y: -66, w: 1.4, h: 1 }, { x: 18.2, y: -66.6, w: 1.4, h: 1 }], cans: [] } },
      },
      piece: { // board with the port
        sockets: [{ joint: 'port_low', x: -4.4, y: -62.2, n: 44, z: PORT }, { joint: 'link_low', x: 4.8, y: -61.4, n: 36, z: PORT }, { joint: 'aerial_low3', ...coax, x: 2.6, y: -65.6, z: PORT, tail: -30 }],
        board: {
          seed: 152, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-12.8, -76.8], [8.4, -76.8], [8.4, -74], [5, -74], [5, -67.6], [9.2, -63], [9.2, -59.6], [-9.2, -59.6], [-9.2, -65], [-12.8, -65]],
          holes: [{ x: -9.8, y: -70.9, r: 1 }, { x: -9, y: -75.4, r: 0.6 }],
          faces: { front: { density: 0.8, keep: [[-5.4, -78, 5.4, -72.6]], chips: [
            chip('port_guard', -6.8, -67.8, 2, 2.6, 'PM946', 0.5), tin('clip0', -1.6, -66.6, 2.2, 1.2, 0.9), tin('clip1', -1.8, -69.6, 2.4, 1.3, 0.9), tin('clip2', 3.6, -69.4, 2, 1.3, 0.9), tin('mic_clip', 7.2, -75.4, 1.4, 2, 0.9), chip('mic', -10.8, -67, 1.8, 2.6, 'AMP537', 0.6), gold('test0', -8.2, -60.6, 1, 1, 0.3), gold('test1', -4.6, -60, 3, 0.5, 0.3),
          ], coils: [{ x: -6.8, y: -71, w: 1, h: 1.4 }], cans: [] } },
        },
      },
    },
    leads: [
      { slot: 'port_cable', w: 9.8, pts: [[-17.6, 21.9, 1.7], [-17.6, 21.2, 1.6], [-17.6, 20.7, 0.8], [-17.6, 20.3, -0.6], [-17.6, 19.8, -1.9], [-17.6, 18.4, U], [-17.8, 14, U], [-17.8, -20, U], [-17.2, -25, U], [-14.8, -29.6, U], [-11, -33, U], [-7.4, -36, U], [-5.6, -40, U], [-5.2, -46, U], [-5.2, -52, U], [-4.8, -55.4, U], [-4.5, -57, -2.1], [-4.4, -57.6, -1.2], [-4.4, -57.9, -0.2], [-4.4, -58.4, 0.7], [-4.4, -59.6, 0.95]], marks: [[-17.8, 6, 7, 4, U + 0.05, 'MAIN \u25b2'], [-5.2, -48, 7, 4, U + 0.05, 'SUB \u25bc']] },
      { slot: 'screen_cable', w: 14.4, pts: [[-4.4, 21.9, 1.7], [-4.4, 21.2, 1.6], [-4.4, 20.7, 0.8], [-4.4, 20.3, -0.6], [-4.4, 19.8, -1.9], [-4.5, 18.4, U], [-4.6, 14, U], [-4.6, -7, U], [-3.8, -12, U], [-0.8, -16, U], [3.6, -19.6, U], [7, -23.4, U], [8.4, -28.6, U], [8.5, -40, U], [8.6, -53, U]], marks: [[-4.6, 4, 8, 4, U + 0.05, 'MAIN \u25b2'], [8.5, -46, 8, 4, U + 0.05, 'SUB \u25bc']] },
      { slot: 'screen_cable', w: 6.8, pts: [[4.9, -50, U], [4.8, -54.8, U], [4.8, -57, -2.1], [4.8, -57.6, -1.2], [4.8, -57.9, -0.2], [4.8, -58.4, 0.7], [4.8, -59, 0.92]] },
      { slot: 'screen_cable', w: 6.8, pts: [[12.3, -46, U], [13.2, -50, U], [15, -53.4, U], [15.4, -55.6, U], [15.4, -57, -2.1], [15.4, -57.6, -1.2], [15.4, -57.9, -0.2], [15.4, -58.4, 0.7], [15.4, -59.6, 0.95]] },
      wire('cable_blue', [[33.8, 47.4, 1.6], [34.8, 42, 1.4], [35, 30, 1.2], [35, 0, 1], [35, -40, 1], [34.8, -55, 1], [33.4, -58.2, 1], [30.4, -58.6, 0.95]]), wire('flex_black', [[32.4, 27.4, 1.6], [34.2, 24, 0.9], [35, 18, 0], [35, 0, 0], [35, -40, 0], [34.6, -56, 0], [32.4, -58.6, 0.2], [25, -58.4, 0.5], [20.6, -61.8, 1.2], [18.2, -65.4, 1.2], [16.4, -67.6, 1]]),
      wire('strip_white', [[-8.8, 46.6, 1.9], [-8.7, 45, 1.8], [-9.6, 42.8, 1.7], [-11, 39.6, 1.7], [-15.6, 39.2, 1.7], [-22, 39.2, 1.7], [-26.4, 38.6, 1.7], [-28.4, 36.6, 1.65]]),
      wire('strip_white', [[31.2, 36.6, 1.6], [33, 33.6, 1.5], [34.6, 28, 1.7], [35, 20, 1.8], [35, 0, 1.8], [35, -40, 1.8], [34.6, -55.6, 1.7], [32, -57.8, 1.5], [22, -57.9, 1.5], [18.6, -60, 1.7], [14.6, -65.8, 1.5], [10, -67.2, 1.3], [5.4, -67.4, 1.1]]),
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 24, to: 63, at: [32.4, 48.4, 59.6] }],
    fingers: [[34.4, 6, 90], [34.4, -34, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 10.4, side: [1, 0, 0], material: 'flex_black', pts: [[24.4, 27, -2.85], [24.4, 25.2, -2.45], [24.4, 23.5, -2.1], [24.4, 22.1, -1.65], [24.4, 21.2, -1], [24.4, 20.9, -0.2], [24.4, 21.2, 0.7], [24.4, 22, 1.45], [24.4, 23.2, 1.74]] },
      { joint: 'port', from: 'port_cable', w: 9.8, pts: [[-17.6, 22.1, 1.7], [-17.6, 23, 1.72]] }, { joint: 'link', from: 'screen_cable', w: 13.6, pts: [[-4.4, 22.1, 1.7], [-4.4, 23, 1.72]] },
      { joint: 'port_low', from: 'port_cable', w: 8.6, pts: [[-4.4, -59.8, 0.95], [-4.4, -60.8, 0.9]] }, { joint: 'link_low', from: 'screen_cable', w: 6.8, pts: [[4.8, -59.2, 0.92], [4.8, -60, 0.9]] }, { joint: 'sim_low', from: 'screen_cable', w: 6.8, pts: [[15.4, -59.8, 0.95], [15.4, -60.8, 0.9]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[33.7, 47.6, 1.6], [33, 49, 1.64]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, pts: [[32.3, 27.6, 1.6], [31.5, 28.6, 1.64]] }, { joint: 'aerial_3', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[31.1, 36.8, 1.6], [30.9, 37.8, 1.64]] },
      { joint: 'aerial_a', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[-8.8, 46.8, 1.9], [-9.2, 47.8, 1.7]] }, { joint: 'aerial_b', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[-28.5, 36.4, 1.65], [-29.4, 35.4, 1.64]] },
      { joint: 'aerial_low1', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[30.2, -58.8, 0.95], [28.8, -59.6, 0.85]] }, { joint: 'aerial_low2', from: 'antenna_cable', w: 0.72, round: true, pts: [[16.3, -67.8, 1], [15.8, -68.2, 0.85]] }, { joint: 'aerial_low3', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[5.2, -67.3, 1.1], [3.8, -66.6, 0.88]] },
      { joint: 'battery', w: 4.4, material: 'flex_amber', pts: [[-25.2, 15.6, 2.34], [-25.2, 17.8, 2.3], [-25.2, 19.8, 2], [-25.2, 21.6, 1.78], [-25.2, 23.4, 1.72]] }, { joint: 'battery_2', from: 'battery', w: 4.4, material: 'flex_amber', pts: [[31, 15.8, 2.36], [27, 15.9, 2.38], [20.6, 16, 2.38], [17, 16.8, 2.36], [15.4, 18.8, 2.2], [15.2, 20.8, 1.9], [15.2, 23.4, 1.72]] },
      { joint: 'flash', from: 'coil', w: 2.6, material: 'flex_amber', pts: [[-10.4, 71.8, 2.55], [-10.4, 73, 2.4], [-10.8, 74.2, 1.9], [-11.4, 75, 1.72]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-35.4, 33.4, 0], [-34.8, 33, 1.2], [-34.2, 31.8, 1.74], [-33.4, 30.4, 1.74]] },
      { joint: 'front_camera', w: 4.4, material: 'flex_black', pts: [[-3.6, 71.6, 0.4], [-4.6, 71.4, 1.2], [-6, 70.8, 1.72], [-6.8, 69.4, 1.74]] },
      { joint: 'camera_ultra', from: 'rear_camera', w: 4.6, material: 'flex_amber', pts: [[-28.4, 67.2, 0.4], [-29.2, 67.2, 1.2], [-30.4, 67.2, 1.66]] }, { joint: 'camera_main', w: 6, material: 'flex_amber', pts: [[-21, 50, -1.3], [-21, 47, -1.32], [-21, 44, -1.22], [-21, 42.4, -0.98]] }, { joint: 'camera_depth', from: 'rear_camera', w: 4, material: 'flex_amber', pts: [[-19.2, 34.2, 1.4], [-18.4, 34.2, 1.62], [-16.6, 34.2, 1.66]] },
    ],
    covers: [
      { slot: 'coil', name: 'lens_plate', film: true, z: 2.6, t: 0.16, material: 'alu_inner', outline: [[-26, 25.4, 4], [-15.4, 25.4, 3], [-12, 29, 2], [-12, 39.4, 0.6], [-8.4, 39.4, 0.8], [-8.4, 50.4, 0.6], [-4.6, 50.4, 0.8], [-4.6, 70.6, 4], [-9, 74.8, 3], [-29.8, 74.8, 2], [-32, 72.4, 1.4], [-32, 64.4, 0.6], [-31.4, 58.6, 0.6], [-31.4, 40, 1], [-30.6, 32, 3]], // pale lens plate
        windows: [[LX, 66.8, 12.4, 12.4, 6.2], [LX, 50.6, 15.2, 15.2, 7.6], [LX, 34.4, 12, 12, 6], [-9.3, 68.2, 4.8, 8.6, 2.2], [-9.4, 58.4, 1.4, 2.6, 0.6], [-13, 62.1, 2.8, 2.8, 1.4]] },
      { slot: 'lower_cover', z: 2.05, t: 0.3, material: 'port_insert', outline: [[-13.2, -77.4, 1], [31, -77.4, 2.4], [34.6, -73, 3], [34.6, -58.8, 1], [-13.2, -58.8, 1]], windows: [], print: 'UMF20', label: [20, -61.4, 4, 2],
        aerials: { boxes: [[17.6, -76, 11, 2.2]], rings: [[17.4, -72.4], [-1.4, -68.8]], polys: [[[-7.2, -74], [5, -74], [5, -68.6], [-2.6, -68.6], [-2.6, -64.8], [-10.4, -64.8], [-10.4, -67.6], [-7.2, -67.6]], [[11.6, -75], [13, -76.8], [18, -72], [16.6, -70.8]]] }, boxes: [['sticker_black', 1.2, -61.6, 6.4, 4.6, 2.34, 2.4], ['nickel_can', 7.2, -76.2, 1.4, 1.6, 2, 2.5]] },
    ],
    screws: [...screws('coil', 'coil', COVER.slice(0, 3), 4.6, 2.6, { post: false }), ...screws('coil', 'coil', COVER.slice(3, 5), 4.6, 2.76, { post: false }), ...screws('coil', 'coil', COVER.slice(5), 4.6, 2.6, { post: false }), ...screws('board', 'board', [[-12.9, 40.6]], 2.8, top, { post: false }), ...screws('lower_cover', 'lower_cover', FOOT, 4.2, 2.36, { under: 0.7, post: false }), ...screws('loudspeaker', 'loudspeaker', [[-32.4, -61.5]], 3.6, 1.96, { under: 0.7, post: false })],
    screen: { ...base.inside.screen, z: 2.9, driver: { x: 24.4, y: 27, w: 13, h: 10 }, sheet: box(-33, -58, 33, 79), sensor: { x: 6, y: 77.6 } },
    order: {
      parts: {
        coil: { under: lid }, lower_cover: { under: lid }, port_cable: { under: floor, bond: ['tape', 1] }, screen_cable: { under: floor, bond: ['tape', 1] }, antenna_cable: { under: loose, bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: foot },
        vibration_motor: { under: foot, bond: ['tape', 1] }, port: { under: foot }, port_board: { under: foot }, rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: open }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port_board', under: ['port_board'], bond: ['solder', 4] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { screen: open, port: open, link: open, port_low: foot, link_low: foot, sim_low: foot, aerial_1: open, aerial_2: open, aerial_3: open, aerial_a: open, aerial_b: open, aerial_low1: foot, aerial_low2: foot, aerial_low3: foot, battery: open, battery_2: open, flash: lid, buttons_right: open, front_camera: open, camera_main: ['board'], camera_ultra: open, camera_depth: open },
    },
    simReader: { x: 16.4, y: -68, w: 14.4, h: 13.6, a: -90, low: true, z: -0.45 },
  },

  board: { // one board like a comb round the three cameras, laid out after a photo
    seed: 150, z: [top, LOW], colour: 'black',
    outline: [[-34, 22.4], [29.8, 22.4], [29.8, 25.4], [34, 27.4], [34, 53.6], [30.4, 53.6], [30.4, 58.2], [34.2, 58.2], [34.2, 75], [29.6, 75], [29.6, 79], [16.8, 79], [16.8, 66], [-4.2, 66], [-4.2, 74], [-8.4, 74], [-8.4, 79], [-31, 79], [-34.2, 75.6], [-34.2, 64], [-29.2, 64], [-29.2, 74], [-15, 74], [-15, 64.4], [-11.2, 64.4], [-11.2, 59.6], [-13, 59.6], [-13, 42.4], [-27.6, 42.4], [-27.6, 38.6], [-34, 38.6]],
    openings: [box(-26.6, 30.2, -18.6, 38.2)],
    holes: [...[COVER[0], COVER[8], COVER[9], [20.1, 60.3], [20.4, 46]].map(([x, y]) => ({ x, y, r: 0.85 })), { x: -12.9, y: 40.6, r: 0.85 }, { x: -32, y: 71.4, r: 0.8 }].filter((h) => h.x < 19 || h.x > 21),
    sockets: [
      { joint: 'port', x: -17.6, y: 24.6, n: 40 }, { joint: 'link', x: -4.4, y: 24.6, n: 62 }, { joint: 'battery', x: -25.2, y: 25.2, n: 8, W: 2.8, pitch: 0.5 }, { joint: 'battery_2', x: 15.2, y: 25.2, n: 8, W: 2.8, pitch: 0.5 }, { joint: 'screen', x: 24.4, y: 25.4, n: 44 }, { joint: 'flash', x: -12.4, y: 76.6, n: 10 }, { joint: 'buttons_right', x: -32, y: 28.6, n: 6, W: 1.6 },
      { joint: 'front_camera', x: -6.9, y: 67.2, n: 16 }, { joint: 'camera_ultra', x: -32, y: 67.2, n: 14, a: 90 }, { joint: 'camera_main', side: 'under', x: -21, y: 40.4, n: 30 }, { joint: 'camera_depth', x: -14.6, y: 34.2, n: 14, a: 90 },
      { joint: 'aerial_1', ...coax, x: 32, y: 51.2, tail: -30 }, { joint: 'aerial_2', ...coax, x: 31.6, y: 31, tail: -10 }, { joint: 'aerial_3', ...coax, x: 32, y: 40.2, tail: -30 }, { joint: 'aerial_a', ...coax, x: -9.8, y: 50, tail: -30 }, { joint: 'aerial_b', ...coax, x: -31, y: 34, tail: 45 },
    ],
    faces: {
      front: { // back of the board: one big dimpled shield, three for the radio on the right, a row of plugs along the bottom
        density: 0.8,
        chips: [
          { ...chip('power', -2.4, 46, 5.6, 5.6, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 7, 46, 5, 5, 'PMX65Q'), chip('codec', -3, 37, 4, 4, 'DSP843'), chip('charge2', 6, 36.6, 4.6, 4.6, 'SCP77 2003'), chip('charge3', -4.6, 31, 4, 3.4, 'WPR5936'), chip('gate', -2, 55, 3, 3, 'PM946', 0.5), chip('gate2', 7, 55, 3, 3, 'PM616', 0.5), chip('gate3', 2, 62, 3, 3, 'PM946', 0.5),
          chip('front_end1', 23.6, 51, 6, 6, 'FEM8245', 0.8), chip('front_end2', 23.6, 64, 5, 5, 'FEM5844', 0.8), chip('front_end3', 23, 37.6, 6.4, 5.4, 'FEM8245', 0.8), { ...tin('spare_rim', 9.4, 25.2, 2.4, 3.2, 0.7), finish: 'nickel_can' }, { id: 'spare', x: 9.4, y: 25.2, w: 1.4, h: 2.4, t: 0.78, finish: 'port_insert', dot: false },
          tin('mic_plate', -28.6, 76.8, 3.6, 3, 1.2), gold('mic_pad', -24.6, 76.8, 2.6, 2.4, 0.5), gold('spring0', -20, 76.8, 1.2, 2.6, 1), gold('spring1', -9.6, 72, 1.6, 1.6, 0.9), gold('spring2', -13.2, 70, 1.6, 1.8, 0.9), gold('spring3', -13.2, 67, 1.6, 1.8, 0.9), chip('light', -10.2, 69.4, 2, 2, 'AMP537', 0.5), chip('sound_gate', -10.4, 57.4, 1.8, 2.4, 'PM616', 0.5), chip('sound_gate2', -10.4, 54.4, 1.8, 2, 'PM946', 0.5), tin('clip0', -11.6, 44.6, 1.2, 1.8, 0.9),
          ...[[18.6, 77], [21.4, 77], [28, 76.6], [23.4, 73.2], [26.6, 72.6]].map(([x, y], i) => gold(`top_spring${i}`, x, y, 1.4, 2, 0.9)), ...[[17.9, 72.6], [17.9, 68.6], [24.4, 77], [32.2, 69.8]].map(([x, y], i) => tin(`test_plug${i}`, x, y, 1.9, 1.9, 0.8)), gold('side_spring0', 32.4, 64.6, 1.6, 2, 0.9), gold('side_spring1', 31.6, 60, 1.2, 1.4, 0.9), gold('side_spring2', 32.4, 45, 1.2, 1.8, 0.9), chip('wifi_gate', 31.8, 73, 2, 2, 'PM616', 0.6),
          chip('mark', 27, 30.6, 3.6, 3.6, 'PM946', 0.4), tin('clip1', -29.4, 31.2, 1.4, 1.8, 0.9), tin('clip2', -15.4, 29, 1.8, 1, 0.9), tin('clip3', -12.6, 29, 1.8, 1, 0.9), chip('light2', -28.8, 28.2, 2.4, 1.4, 'PM616', 0.5), ...[[-24.4, 28.2], [-21.6, 28.2], [-18.2, 28], [-12, 27.2], [2, 26.6], [2, 22.9 + 0.8]].map(([x, y], i) => gold(`test${i}`, x, y, 1.1, 1.1, 0.3)),
        ],
        coils: [{ x: -16.6, y: 77, w: 1.4, h: 1.8 }, { x: 30.4, y: 34.4, w: 1, h: 1.6 }, { x: 19.6, y: 25.8, w: 1.2, h: 1.6 }],
        cans: [
          can({ id: 'supply', t: 1.35, pits: [[-7.4, 15.4], [4.4, 15.2], [7, 4.4], [7, -5], [-7.6, -13.6], [8, -13.4], [13.6, -16.2]], films: [['phone_copper', box(-3, 54.6, 3.4, 61)], ['sticker_black', tight([[-10.4, 60.8], [-6.8, 60.8], [-4.2, 63.6], [-10.4, 63.6]], 0.4)]] }, [[-9.8, 27.8], [22.2, 27.8], [22.2, 32], [15.2, 32], [15.2, 51.6], [16.4, 53.6], [16.4, 64.8], [-10.9, 64.4], [-10.9, 59.8], [-7.8, 58.4], [-7.8, 42.6], [-9.8, 40.6]]),
          can({ id: 'radio', t: 1.35, pits: [[4.6, -4.2], [-2, 0]], films: [['phone_copper', box(21.6, 60.4, 25.4, 69)]] }, [[17.6, 59], [29.6, 59], [29.6, 70.4], [20.8, 70.4], [20.4, 66.4], [17.6, 64]]),
          can({ id: 'radio2', t: 1.35, pits: [[-2.4, 3.8], [-2.4, -4.6]] }, [[16, 44], [29.6, 44], [29.6, 51], [28, 52.6], [28, 57.8], [18, 57.8], [18, 53.4], [16, 51.6]]), can({ id: 'radio3', t: 1.35, pits: [[-4.6, 2.6], [-4.6, -2.8]] }, [[16, 33.2], [29.4, 33.2], [29.4, 41], [27.8, 42.8], [16, 42.8]]),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage and radio under two big shields
        density: 0.78,
        chips: [
          chip('processor', 3, 49.4, 14, 14, 'QUORK SD8G1', 0.5), { ...chip('ram', 3, 49.4, 12.8, 12.8, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 2.6, y: 34.6, w: 13, h: 11.5, t: 0.95 }, { ...chip('charge', -14.4, 30.6, 4.6, 4.6, 'SCP77 2003'), slot: 'charge_chip' }, chip('transceiver', 22.6, 52, 9, 8, 'TRX735'), chip('transceiver2', 22.6, 40.4, 6, 6, 'TRX546'), chip('wifi', 22.6, 62.6, 6.6, 6, 'MGW1232'),
          chip('nfc', -30, 30.6, 4.4, 4.2, 'NFC210'), chip('sound', -14.6, 25.6, 3.8, 3.4, 'DSP843'), chip('sound_amp', -21.6, 26, 2.6, 2.4, 'AMP537', 0.5), chip('secure', -9.4, 36.4, 2.6, 3, 'STC1A3', 0.6), chip('rf1', 31.6, 37, 3, 4, 'FEM5844'), chip('rf2', 31.6, 48, 3, 4, 'FEM5844'), chip('camera_power', -9.8, 52, 3, 3, 'DPS657'), chip('motion', -10.6, 71, 2.6, 3, '6AXIS', 0.6), chip('top_gate', 22, 74, 3.4, 2.6, 'PM946'), chip('low_gate', 12, 25, 2.6, 2.6, 'PM616'), chip('low_gate2', 19, 28.8, 3, 3, 'PM946'), chip('left_gate', -20, 77, 3, 2, 'PM616'),
        ],
        coils: [{ x: -9.8, y: 47, w: 1.8, h: 1.6 }, { x: 13, y: 33.6, w: 1.8, h: 2.2 }, { x: 13, y: 47, w: 1.8, h: 2.2 }, { x: -25.8, y: 27.4, w: 2, h: 1.6 }, { x: 9, y: 62, w: 1.6, h: 2 }, { x: 6, y: 25.4, w: 2, h: 1.6 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-7.8, 13.6], [7.8, -13.8]], films: [['phone_copper', box(-4, 43, 10, 56)], ['sticker_black', box(-3, 29.8, 8.2, 39.6)]] }, [[-6.8, 27.6], [11.4, 27.6], [11.4, 58], [-5.2, 58], [-6.8, 56.4]], true),
          can({ id: 'modem', t: 1.35, pits: [[5, 13.6], [-5, -14]], films: [['phone_copper', box(17.6, 38, 27.6, 58)]] }, [[16.2, 34.6], [29, 34.6], [29, 66.6], [16.2, 66.6]], true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-20, 27, 2, 1], [12, 26, 2, 1], [28, 32, 1.4, 1]], short: { side: 'front', x: -13.6, y: 72 }, scrape: [-22, 23, 30, 2],
  },
};
