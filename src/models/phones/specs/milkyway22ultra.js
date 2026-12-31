// Samwich Milkyway 22 Ultra (names.companies.samwich.devices.milkyway22ultra): the big one of its year, with square corners, five round lenses that stand straight out of the back
// glass, and a pen in a slot at the bottom. The slot's plastic tube runs along the right edge (seen from behind) up to the main board; a flat coil on it charges the pen.
// Two boards on top of each other: processor, memory and storage on the screen side, radio on the back side. The ear speaker and the motor lie under the board.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as older } from './milkyway21ultra.js';
import { spec as small, can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const top = 1.15, LOW = -0.65, F = 2.7, I = older.inside, B = older.board;
const COIL = [[30.9, 61.4], [0.9, 46.2], [-32, 24.3], [-14.4, 20.8], [25.9, 21.2]], COVER = [[-22.2, 76.4], [32.2, 75.3], [6, 68.1]];
const LOWER = [[-32.7, -60.5], [-4.7, -59.5], [26.1, -60.3], [-32.2, -74.4], [7.9, -76.9], [26.7, -76.8]], PORT = [[-26.1, -69.8], [-7, -70.4], [6.6, -70.3]];
const open = ['back_glass', 'coil'], deep = [...open, 'sensor_cover', 'board_cover'], low = [...open, 'loudspeaker'];
const BOTTOM = [[-29, 20], [-16.2, 20], [-16.2, 22], [-14.2, 23.7], [-12.2, 22], [-12, 20]], INNER = [[-2, 45.4], [-0.4, 43], [3.4, 42.8], [4.4, 43.8], [7.7, 43.8], [7.7, 27.2], [6.4, 26.4], [-28, 26.4], [-29, 25.6]];
const LOWOUT = [...BOTTOM, [23.4, 20], [24, 22.8], [27.1, 23], [27.3, 27.4], [29.4, 28], [29.4, 45.2], [30.4, 46], [30.4, 59.2], [5, 59.2], [4, 60.4], [4, 66.6], [-5.4, 66.6], [-5.4, 58.8], [-2, 58.4], ...INNER];

export const spec = {
  ...older, id: 'milkyway22ultra', size: { w: 77.9, h: 163.3, d: 8.9 }, corner: { r: 3.8, ramp: 0 },
  front: { active: 2.29, curve: 1.2, cut: { w: 4, h: 4, y: 76.1, lens: 0, r: 1.75 }, earpiece: { kind: 'edge', w: 11 } },
  back: { material: 'phone_milkyway22ultra_back', curve: 2.5 },
  camera: {
    bare: true, x: -17, y: 51.8, w: 28.4, h: 47, r: 6, high: 0, material: 'phone_bump_glass', ringMaterial: 'phone_frame_shiny',
    lenses: [{ name: 'main', x: -24.8, y: 0, r: 6.3, rise: 0.45 }, { name: 'ultrawide', x: -24.8, y: 17.2, r: 6.3, rise: 0.45 }, { name: 'zoom', x: -24.8, y: -17.2, r: 6.3, window: [5, 7.4], rise: 0.45 }, { name: 'tele', x: -9, y: 0, r: 4.6, rise: 0.45 }, { name: 'laser', x: -8.9, y: 17.2, r: 4.6, rise: 0.45, dark: true }],
    extras: { flash: { x: -9, y: 8.7, r: 1.9, flat: true } },
  },
  sides: {
    ...older.sides, buttons: [{ name: 'button_volume', side: 'right', y: 42.6, len: 19.8, w: 2 }, { name: 'button_power', side: 'right', y: 16.6, len: 11, w: 2 }],
    sim: { side: 'bottom', x: 16.7, len: 14.6, w: 2.4, z: 0.45, lift: 0.8 }, pen: { x: -31.9, z: -0.14, w: 5.8, h: 4.35, len: 105.1 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.6, x: [-23.4, -21.4, -19.4, -17.4, -15.4, -13.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [7.9] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [9.4] }],
    bands: { top: [-12.4], left: [-67, 67], bottom: [-26, 26], right: [-67, 67] },
  },
  screenMaterial: 'phone_milkyway22ultra_screen', batteryMaterial: 'phone_milkyway22ultra_battery', boardMaterial: 'phone_milkyway22ultra_board',
  variants: [{ ...small.variants[0] }, { id: 'gb256', gb: 256, storage: { print: 'STASHA NV-256G' }, priceTimes: 1.08 }, { id: 'gb512', gb: 512, storage: { print: 'RIMECO NV-512G' }, priceTimes: 1.16 }, { id: 'tb1', gb: 1024, storage: { print: 'STASHA NV-1T' }, priceTimes: 1.28 }].map((v, i) => (i ? { ...v, ram: { gb: 12, print: 'RIMECO LP5 12GB' } } : v)),
  colours: Object.fromEntries(Object.entries({ // back glass, metal
    black: ['#1d1e20', '#2a2b2d', '#1a1b1d'], white: ['#ededec', '#d2d4d7', '#bbbdc1'], green: ['#37473f', '#303f38', '#232f29'], burgundy: ['#5b2a33', '#52262e', '#3c1b21'],
    graphite: ['#53565b', '#4b4e53', '#393b3f'], sky: ['#a9c4d6', '#9ab8cc', '#84a2b6'], red: ['#a8352f', '#9b302b', '#7a2420'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: '#141416', metal, band }])),

  inside: {
    ...I, plateHoles: [[0, 73.4, 9.4, 10.4], [17.4, -62.6, 14.6, 7.4], [32.8, 50.7, 1.8, 9, 0.6]], ribs: [[-3.4, -57.5, 58, 0.7, 3]],
    coil: {
      x: -1, y: -14, r: 24, bracket: {
        z: 2.63, sheetZ: 3.16, filmMaterial: 'paper_blue', paperMaterial: 'paper_blue', springs: [], tag: [-18, -26.8, 5, 3, 'COIL R05'],
        paper: [[-22.8, -63.3], [-10, -63.3], [-10, -56.2], [-8.2, -54.9], [0, -54.9], [1.6, -56.4], [1.6, -62.8], [21.8, -62.8], [21.8, -56.8], [23.9, -55.2], [24.2, -47.4], [-22.8, -47.4]],
        dots: [-42.2, -33.8].flatMap((y) => [-17.8, -7.6, 2.5, 12.7].map((x) => [x, y, 1.55])),
        plates: [
          [[-12, 19.4], [27.8, 19.4], [27.8, 27.8], [31.6, 28.4], [31.6, 39], [30.5, 39.8], [30.5, 57.2], [32.7, 59.4], [32.7, 63.6], [1.6, 63.4], [1.6, 60], [-1.6, 59.6], [-1.6, 44.6], [0.4, 43.8], [3.6, 43.8], [4.4, 45], [4.4, 49.8], [16, 49.6], [16, 45], [13, 44.6], [13, 34], [8.2, 34], [9, 29], [8.6, 27], [6.6, 26.2], [-7.6, 26.2], [-8.8, 25], [-12, 25]],
          [[-33.9, 20.2], [-17, 20.2], [-16.4, 19.4], [-12.4, 19.4], [-12.4, 24.6], [-13.4, 25.4], [-29.8, 25.4], [-30.4, 26.3], [-33.9, 26.3]],
        ],
        films: [
          [[-11.2, 19.7], [22.4, 19.7], [23.2, 24.2], [24.8, 25.8], [25, 31.2], [15.4, 31.4], [14.9, 25.6, 0.6], [13.5, 25.6, 0.6], [13.4, 30], [12.2, 35], [8.3, 35], [8.3, 32.6], [9, 29], [8.4, 26.4], [7.2, 25.7], [-7.4, 25.7], [-8.4, 24.8], [-11.2, 24.8]],
          [[16.6, 32.8], [28.3, 32.8], [28.6, 38], [29.7, 39.4], [29.7, 58], [28.6, 59.4], [-0.6, 59.4], [-0.6, 50.2], [15.8, 50.2], [15.8, 48.9], [13.6, 48.9], [13.6, 45.4], [16.6, 45.4]],
        ],
        sheet: [[-23.3, -63.8], [-9.5, -63.8], [-9.5, -56.6], [-8, -55.4], [-0.2, -55.4], [1.1, -56.8], [1.1, -63.3], [22.3, -63.3], [22.3, -57], [24.4, -55.4], [24.7, -45.4], [26, -44.2], [30.2, -44.2], [30.2, -21.6], [25, -20.6], [25, 18.6], [-16.8, 18.6], [-19, 12], [-25, 4], [-26.6, -4], [-26, -14], [-24, -26], [-23.3, -34]],
      },
    },
    lid: { plain: true, films: [[14, 62, 32, 24, 2], [1, -14, 60, 76, 3], [0, -68, 60, 18, 2]], leads: [], hooks: [] },
    battery: { foil: true, outline: [[-33.2, -56.6], [26.3, -56.6], [26.3, 17.4], [-33.2, 17.4]], r: 2.4, z: [-2.43, 2.62], belly: [-3, -20], bellyR: [18, 30], guard: [-3.4, 18, 0, 46], tape: [] },
    cameras: [
      { name: 'main', x: -24.8, y: 51.8, w: 16.4, h: 16.2, z: [-2.5, 2.3], comb: 0, face: 'shield_can', lensR: 6.8 }, { name: 'ultrawide', x: -25, y: 69, w: 10.6, h: 9.6, z: [-2.3, 1.9], comb: 0, print: 'MCM-12U', lensR: 4.4 },
      { name: 'zoom', x: -13.2, y: 35.2, w: 37.6, h: 13.2, z: [-2.45, 2.2], comb: 0, face: 'shield_can', fold: [-11.6, -0.6, 6.8, 9.8] }, { name: 'tele', x: -9, y: 51.8, w: 11, h: 10.8, z: [-2.4, 1.9], comb: 0, face: 'shield_can', lensR: 4 },
    ],
    cameraPlate: { square: true, z: 2.4, outline: [[-33.9, 23], [-30.2, 23], [-30.2, 27.3], [7.4, 27.3], [7.4, 43.4], [4.6, 43.6], [3.2, 43], [-1, 43], [-2.3, 44.4], [-2.3, 58.4], [-14.2, 58.4], [-15, 61.2], [-18.4, 61.8], [-18.4, 74.9], [-31.4, 74.9], [-31.4, 69, 1.2], [-34.4, 69, 1.2], [-34.4, 42.4], [-35.4, 41.4], [-35.4, 31.2], [-33.9, 30.4]], field: [-4, 27.95, 6, 0.5] },
    frontCamera: { x: 0, y: 73.4, w: 8.6, h: 9.6, z: [-2.1], modules: [{ name: 'camera', x: 0, y: 76, w: 5.6, h: 4.4, z: 2 }] },
    speakers: [
      { slot: 'earpiece', outline: [[5.8, 69.6], [18.4, 69.6], [18.4, 78.1], [5.8, 78.1]], z: [-1.6, 1.95], mouth: [12.6, 77.9, 6, 0.8], window: [13, 73.8, 6, 4.6], deep: [[12.8, 73.8, 8.4, 6.6, -2.3]], contacts: [] },
      { // the whole lower cover: foil-faced speaker box on the right
        slot: 'loudspeaker', outline: [[-34.8, -74.6], [-31.4, -77.8], [8.6, -77.8, 1], [9.8, -78.6, 1], [26, -78.6, 1], [28.1, -77.4, 1], [28.1, -58.05], [-34.8, -58.05]], z: [2.1, 2.8], mouth: [18.4, -78.95, 11, 0.9],
        window: [16, -70, 13, 8.4], deep: [[17.4, -73.4, 13, 6, -2.3]], contacts: [[-6, -75], [-29, -71.6]], print: 'NA22 D2A', label: [-3.9, -67.3, 4.2, 4.2],
        aerials: { boxes: [[4.6, -71.4, 0.7, 7.4], [6.6, -65.2, 4.2, 0.7]], rings: [[1.4, -70], [0, -74.2], [25.4, -64], [-32.2, -70]], polys: [] },
      },
    ],
    motor: { print: 'H22 M0', x: 18.4, y: 64.4, w: 17.4, h: 8.6, z: [-2.43, -1.5], face: 0.88 },
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: -15.5, y: -61.8, n: 62, z: 0.05 }, { joint: 'antenna_low', x: -26.1, y: -63.4, n: 20, a: 90, z: 0.05 }],
      board: {
        seed: 83, z: [0.05, -0.5], edge: 'pcb_blue', colour: 'blue', outline: [[-30, -78.2], [-14, -78.2], [-13.4, -76.5], [6.6, -76.4], [6.8, -75], [8.4, -74], [8.4, -68], [5, -67.6], [3.4, -66.4], [-3, -66.2], [-3.5, -61.4], [-6.2, -61.2], [-6.8, -58.5], [-31, -58.5], [-31, -61.4], [-32, -62.6], [-34.4, -62.8], [-34.4, -72], [-30.4, -73.4]],
        holes: PORT.map(([x, y]) => ({ x, y, r: 0.75 })),
        faces: { front: { density: 0.6, keep: [[-5, -78, 5.2, -72.6]], chips: [
          { id: 'tuner', x: -20.5, y: -68.6, w: 3, h: 4, t: 0.6, finish: 'shield_can', dot: false }, { id: 'mic', x: -8.1, y: -74.3, w: 2.5, h: 3.4, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: -27.2, y: -74.4, w: 1.9, h: 1.9, t: 0.5, print: 'PM946' }, { id: 'switch', x: -22, y: -74.3, w: 1.9, h: 1.9, t: 0.5, print: 'PM616' },
          { id: 'motor_driver', x: -18.9, y: -74.3, w: 1.8, h: 2.2, t: 0.5, print: 'DPS657' }, { id: 'guard', x: -16, y: -74.2, w: 1.6, h: 2.2, t: 0.45, print: 'AMP537' }, { id: 'guard2', x: -30.3, y: -67.8, w: 1.6, h: 2, t: 0.45, print: 'AMP537' }, { id: 'aerial', x: -33, y: -69.7, w: 1.8, h: 3.6, t: 0.9, finish: 'contact_gold', dot: false },
          ...[[-27.4, -77.4], [-20, -77.4], [-16.2, -77.4], [-12, -75.7]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 2.8, h: 1, t: 1.1, finish: 'contact_gold', dot: false })),
        ], coils: [[-10.4, -66], [-8.4, -66], [-6.4, -66], [-4.4, -66], [3.4, -69.5], [-16.4, -69.7]].map(([x, y]) => ({ x, y, w: 1.1, h: 2 })) } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12.8, pts: [[-3.4, 18.5, 2.4], [-3.4, 16.1, F], [-3.6, 11, F], [-1, 1, F], [-0.6, -10, F], [-5, -21, F], [-10.6, -31, F], [-13.8, -42, F], [-15.2, -51, F], [-15.5, -57, F]], marks: [[-3.3, 9, 7, 7, F + 0.08, 'MAIN \u25b2'], [-0.6, -6, 5, 11, F + 0.08], [-14.7, -49, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 4.8, pts: [[-20.7, 18.5, 2.35], [-20.7, 14, F], [-22, 7, F], [-25.2, 0, F], [-26.8, -9, F], [-26.9, -30, F], [-26.6, -50, F], [-26.1, -57, F]], marks: [[-26.9, -29, 3.4, 26, F + 0.05]] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 12, to: 52.4, at: [16.6, 36.8, 48.4] }], penCoil: { x: 31.4, y: 10.6, w: 6, h: 28.4, z: 2.72 },
    waves: [{ slot: 'wave_left', x: -35.3, y: -24.2, w: 1.9, h: 26, z: [-2.4, 2] }, { slot: 'wave_right', x: 34.4, y: 46.4, w: 3.2, h: 23.6, z: [0.9, 2.2], flat: true }],
    fingers: [[35.6, 66.4, 90], [35.6, 71, 90], [-35.6, -50, 90]],
    cables: [
      { joint: 'screen', w: 12.4, pts: [[17.4, -62, -2.9], [17.4, -60.9, -1.9], [17.4, -59.8, 0.2], [17.4, -58.7, 1.7], [17.4, -57.1, F], [17.8, -34, F], [19.4, -18, F], [19.4, -7, F], [15.2, 5, F], [11.2, 13.4, F], [10.5, 18.6, 2.5]] },
      { joint: 'port', from: 'port_cable', w: 12.8, pts: [[-3.4, 18.3, 2.42], [-3.4, 20, 2.1]] }, { joint: 'port_low', from: 'port_cable', w: 12.8, pts: [[-15.5, -57.2, F - 0.05], [-15.5, -58.3, 1.8], [-15.5, -59.6, 1.4]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[-20.7, 18.3, 2.36], [-20.7, 20, 2.1]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4.4, pts: [[-26.1, -57.2, F - 0.05], [-26.1, -58.3, 1.8], [-26.1, -60.2, 1.3]] },
      { joint: 'battery', w: 4, pts: [[19.6, 15.4, 1.6], [19.6, 18.2, 1.95], [19.6, 21.6, 2.02], [19.6, 23.8, 2.0]] }, { joint: 'coil', w: 3.6, pts: [[10.2, 35.2, 3.04], [10, 37, 2.8], [9.95, 39, 2.2]] }, { joint: 'locator', from: 'coil', w: 3, pts: [[13.4, 47, 3.02], [11.8, 47, 2.9], [10.2, 46.9, 2.3]] },
      { joint: 'digitizer', from: 'screen', w: 7, pts: [[33, 50.7, -2.95], [32.9, 50.7, -1.2], [32.6, 50.7, 0.4], [32.1, 50.7, 1.7], [31, 50.7, 2.3], [28.4, 50.7, 2.35]] },
      { joint: 'stylus', from: 'stylus_coil', w: 3, pts: [[30.2, 24.4, 2.82], [29.4, 26.4, 2.45], [28.8, 28.2, 2.1]] },
      { joint: 'wave_left', from: 'wave_left', w: 3, pts: [[-34.2, -11.4, 1.3], [-33.2, -9.6, 1.9], [-32.3, -4, F], [-31.6, 4, F], [-28.6, 11, F], [-26, 15.6, F], [-25.6, 18.8, 2.35], [-25.6, 20.8, 2.1]] }, { joint: 'wave_right', from: 'wave_right', w: 3, pts: [[32.9, 36.8, 1.5], [31, 36.8, 1.9], [29.4, 36.8, 2.05]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-36.2, 22, -0.6], [-34.4, 22.2, -1.3], [-31, 23, -1.8]] },
      { joint: 'front_camera', w: 4, pts: [[0.2, 69.4, 1], [0.9, 68, 1.6], [2.6, 65.6, 2.05]] }, { joint: 'camera_depth', from: 'sensor_cover', w: 3.4, pts: [[-5.4, 65.4, 2.92], [-3.8, 64.6, 2.92], [-2, 61.6, 2.9], [-0.6, 58.4, 2.6], [0, 55.8, 2.2]] },
      { joint: 'camera_main', w: 5, pts: [[-17, 57.2, -2.2], [-12, 60.4, -2.1], [-6.4, 60.4, -2.1]] }, { joint: 'camera_zoom', from: 'rear_camera', w: 7, pts: [[-1.5, 29, -2.2], [-1.5, 25.6, -2.1]] }, { joint: 'camera_tele', w: 5, pts: [[-3.9, 53.2, -2.1], [-1.4, 53.2, -2.1]] }, { joint: 'camera_wide', w: 4, pts: [[-19.4, 70.6, -0.6], [-16.6, 71.4, -0.4]] },
    ],
    covers: [
      {
        slot: 'board_cover', under: 'coil', z: 2.1, t: 0.6, material: 'port_insert', print: 'NA22 D2A', label: [16.4, 66.6, 4.6, 4.6],
        outline: [[-26.6, 75], [-18.2, 75], [-17.6, 73.2], [-14, 73], [-12.8, 71], [-12.8, 64], [-3.4, 64], [0.2, 62.6], [0.8, 60.6], [28.6, 60.6], [28.6, 55.6], [32, 55.6], [32, 59.4], [34.4, 60], [34.6, 73], [33.8, 77], [31, 78.2], [-24.8, 78.2]],
        windows: [[-9.6, 76.2, 3.8, 2.6], [20.4, 76.4, 2.6, 2], [28.2, 76.4, 2.6, 2], [30.9, 61.4, 2.6, 2.6]],
        aerials: { boxes: [[12.1, 73.6, 3, 1], [11.1, 71, 1, 6], [24.7, 74.6, 10.4, 0.8], [20.2, 71.6, 3.1, 5.4], [25.4, 70.3, 13.4, 1.2], [29.5, 70, 1, 9.2], [21.5, 67.3, 1.5, 5.4], [24.4, 65.6, 7.2, 2.2], [31.6, 65.8, 4, 1], [32.2, 72.2, 1, 2.6]], rings: [[11.1, 67.7], [27.4, 65.6], [32.6, 68.6]], polys: [] },
      },
      { // green board with the laser that measures distance, pegged onto the upper cover
        slot: 'sensor_cover', z: 2.76, t: 0.2, material: 'pcb_green', outline: [[-12.4, 64.2], [-5, 64.2], [-5, 73.6], [-12.4, 73.6]],
        boxes: [['port_insert', -8.8, 68.9, 5.4, 9, 2.94, 3.5], ['sensor_window', -9.2, 71.1, 1.5, 1.5, 3.49, 3.53], ['sensor_window', -9.2, 67.1, 1.5, 1.5, 3.49, 3.53], ...[[-12, 73.1], [-5.5, 73.1], [-12, 64.7], [-5.5, 64.7]].map(([x, y]) => ['contact_gold', x, y, 0.7, 0.7, 2.94, 3])],
      },
    ],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.78, { post: false }), ...screws('cover', 'board_cover', COVER, 3.5, 2.7, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.78, { under: 0.7 }), ...screws('wave_left', 'wave_left', [[-35.3, -7.6], [-35.3, -40.8]], 3.5, 2),
      ...screws('earpiece', 'earpiece', [[7.1, 74.3]], 3.2, 1.96, { under: 0.6 }), ...screws('motor', 'vibration_motor', [[28.2, 64.4]], 1.6, -1.4, { post: false }),
      { ...I.screws.find((s) => s.id === 'board'), x: -32.6, y: 64.6 }, ...screws('port', 'port', PORT, 3.5, 0.05, { post: false, mm: 2.2 }),
    ],
    screen: { ...I.screen, sheet: [[-26, -56], [33, -56], [33, 66], [-26, 66]], driver: { x: -17.4, y: -62.6, w: 13.8, h: 6.8 }, driverChips: [[-3.4, 0, 5, 5], [4, 0, 3, 2.2]], sensor: { x: -8.6, y: 75.6 } },
    order: { // the cameras leave the phone on the main board; ear speaker and motor lie under it
      parts: { ...I.order.parts, coil: { under: ['back_glass'] }, sensor_cover: { under: open, bond: ['tape', 1] }, board_cover: { under: [...open, 'sensor_cover'] }, earpiece: { under: [...deep, 'board'] }, vibration_motor: { under: [...deep, 'board'], bond: ['tape', 1] }, board: { under: deep }, front_camera: { under: deep }, wave_left: { under: open }, wave_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] } },
      joints: { screen: open, battery: open, port: open, antenna: open, port_low: low, antenna_low: low, coil: ['back_glass'], locator: ['back_glass'], digitizer: open, stylus: open, wave_left: open, wave_right: open, camera_depth: open, front_camera: deep, buttons_right: ['board'], camera_main: ['board'], camera_zoom: ['board'], camera_tele: ['board'], camera_wide: ['board'] },
    },
    simReader: { ...I.simReader, x: -16.7, y: -69.8 },
  },

  board: {
    seed: 82, z: [top, 0.75], edge: 'pcb_blue', colour: 'blue',
    outline: [...BOTTOM, [23.4, 19.6], [24, 22.8], [27.1, 23], [27.3, 27.2], [32.2, 27.4], [34.3, 28.8], [34.3, 32], [31.9, 34.3], [29.6, 34.6], [29.6, 39.2], [30.7, 40.4], [30.7, 54.6], [31.7, 55], [31.7, 58.8], [29.9, 59.2], [28.9, 60.9], [29.9, 62.6], [34.4, 62.8], [34.4, 73.8], [31.8, 74.2], [31.4, 77.6], [18.9, 77.6], [18.9, 73.9], [20.7, 71.8], [20.9, 68.4], [19.1, 66.6], [15, 66.6], [12.1, 68.3], [8.2, 68.5], [7.2, 67.4], [-2.6, 67.6], [-6, 68.4], [-6, 78.2], [-18.2, 78.2], [-18.2, 61.9], [-14.6, 61.4], [-14, 58.8], [-2, 58.4], ...INNER],
    stack: { z: [LOW, -1], outline: LOWOUT },
    holes: [{ x: COIL[1][0], y: COIL[1][1], r: 1.1 }],
    sockets: [
      { joint: 'port', x: -3.4, y: 22.6, n: 62 }, { joint: 'screen', x: 10.5, y: 22.6, n: 62 }, { joint: 'antenna', x: -20.7, y: 23.2, n: 20, a: 90 }, { joint: 'wave_left', x: -25.6, y: 23.4, n: 12, a: 90 }, { joint: 'battery', x: 19.6, y: 26, n: 8, W: 2.4, pitch: 0.5 }, { joint: 'stylus', x: 28.6, y: 30.8, n: 12, a: 90 },
      { joint: 'coil', x: 9.95, y: 41.5, n: 20, a: 90 }, { joint: 'locator', x: 8.1, y: 46.9, n: 18 }, { joint: 'wave_right', x: 27, y: 36.8, n: 12, a: 90 }, { joint: 'digitizer', x: 21.4, y: 50.7, n: 46 }, { joint: 'camera_depth', x: 0.1, y: 52.4, n: 24, a: 90 }, { joint: 'front_camera', x: 3.9, y: 62.6, n: 34 },
      { joint: 'camera_wide', side: 'inner', x: -11.2, y: 71.5, n: 34, z: 0.75 }, { joint: 'buttons_right', side: 'under', x: -26.6, y: 23.4, n: 8, a: 90 },
      { joint: 'camera_main', side: 'under', x: -0.9, y: 60.5, n: 36 }, { joint: 'camera_tele', side: 'under', x: 1.4, y: 53.2, n: 32, a: 90 }, { joint: 'camera_zoom', side: 'under', x: -1.5, y: 23, n: 44 },
    ],
    faces: {
      front: { // back side: radio under three stepped shields, plugs all round
        density: 0.92, keep: [[-18.2, 74.6, -13, 78.2]],
        chips: [
          { id: 'transceiver', x: 11.6, y: 31.7, w: 5.4, h: 6, t: 0.7, print: 'TRX735' }, { id: 'radio_power', x: 21.7, y: 31.4, w: 5.2, h: 5.4, t: 0.6, print: 'PMX65Q' }, { id: 'front_end1', x: 23.4, y: 43, w: 3, h: 4.4, t: 0.7, print: 'FEM8245', finish: 'shield_can' }, { id: 'front_end2', x: 16.4, y: 39.6, w: 4, h: 4, t: 0.7, print: 'FEM5844', finish: 'shield_can' }, { id: 'front_end3', x: 7.8, y: 55.2, w: 6.2, h: 6.2, t: 0.8, print: 'MGU298', finish: 'shield_can' }, { id: 'wifi', x: 20.6, y: 59, w: 7.6, h: 7.4, t: 0.7, print: 'MGW1232' },
          { id: 'uwb', x: 15.1, y: 46.4, w: 3.2, h: 2.4, t: 0.7, print: 'TRX546' }, { id: 'filter', x: 18.5, y: 46.5, w: 1.8, h: 2, t: 0.6, finish: 'contact_gold', dot: false }, { id: 'side', x: 28.2, y: 42.6, w: 1.8, h: 1.8, t: 0.55, print: 'AMP537' }, { id: 'coilcan', x: 11, y: 26.2, w: 2.4, h: 1.6, t: 0.9, finish: 'shield_can', dot: false }, { id: 'switch', x: 8.6, y: 26.2, w: 1.3, h: 1.4, t: 0.55, print: 'PM616' }, { id: 'gate', x: 23, y: 26.2, w: 1.3, h: 1.4, t: 0.55, print: 'PM946' },
          { id: 'aerial_can', x: 27, y: 72.5, w: 4, h: 3.2, t: 0.8, print: 'MGW1232', finish: 'shield_can' }, { id: 'aerial_can2', x: 22.8, y: 74.4, w: 2, h: 1.5, t: 0.7, finish: 'shield_can', dot: false }, { id: 'nfc', x: 32, y: 71.2, w: 1.6, h: 1.6, t: 0.55, print: 'NFC210' }, { id: 'coax', x: 30.4, y: 68.6, w: 2.1, h: 2.1, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'coax2', x: -16, y: 71.4, w: 2.2, h: 2.2, t: 0.7, finish: 'contact_gold', dot: false },
          ...[[29, 66, 2, 1], [32.2, 66, 2, 1], [12.8, 66, 2, 1], [20.4, 76.6, 2.2, 1.4], [28.2, 76.6, 2.2, 1.4], [29.5, 45.4, 1.6, 1.2]].map(([x, y, w, h], i) => ({ id: `spring${i}`, x, y, w, h, t: 0.9, finish: 'contact_gold', dot: false })), { id: 'guard1', x: 9.4, y: 67, w: 1.3, h: 1.4, t: 0.5, print: 'PM616' }, { id: 'guard2', x: 28.4, y: 56.6, w: 1.3, h: 1.6, t: 0.5, print: 'AMP537' },
          { id: 'mic_can', x: -9.6, y: 76.2, w: 3.2, h: 2.2, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'lamp', x: -9.1, y: 60.8, w: 3.8, h: 3.4, t: 1, finish: 'flash_lens', dot: false, balls: false }, { id: 'foot', x: -5.2, y: 62.6, w: 2.4, h: 2.8, t: 0.4, finish: 'shield_can', dot: false },
        ],
        coils: [[-12.6, 60], [29.4, 63.6], [31.6, 63.6], [27.2, 40.4], [6, 46.8]].map(([x, y]) => ({ x, y, w: 1.1, h: 1.7 })),
        cans: [
          can({ id: 'radio', t: 1.1, pits: [[-3.4, 1.4], [4, -0.2], [-2, -7.6], [6.8, -8]] }, [[8, 28], [26.4, 28], [26.4, 32.4], [25, 34.1], [25, 38.3], [26.1, 39.7], [26, 47.7], [22.3, 47.7], [21.5, 45.2], [20.3, 44.3], [12.8, 44], [12.8, 37.2], [11.6, 36.6], [8, 36.6]]),
          can({ id: 'radio2', t: 1.1, pits: [[3, 4.2], [5, -3.6]] }, [[2.4, 49.6], [15.4, 49.6], [15.4, 51.8], [14, 53], [14, 60.3], [2.4, 60.3]]),
          can({ id: 'radio3', t: 1.1, pits: [[-2.8, 0.4], [4, -6.2]] }, [[14.9, 53.8], [26.7, 53.8], [26.7, 64.6], [24.7, 67.6], [24.7, 72.3], [21.4, 72.3], [21.4, 67.8], [19.2, 65.8], [14.9, 65.8]]),
        ],
      },
      inner: { // between the two boards, upper side
        density: 0.75,
        chips: [
          { id: 'radio_main', x: 22.6, y: 43.4, w: 6.8, h: 7, t: 0.62, print: 'TRX735' }, { id: 'radio_main2', x: 22.6, y: 35.2, w: 6.8, h: 6.4, t: 0.62, print: 'TRX735' }, { id: 'pen', x: 21.7, y: 51.5, w: 5, h: 5, t: 0.6, print: 'DSP843' }, { id: 'radio_fast', x: 13.6, y: 53.4, w: 4, h: 4.4, t: 0.6, print: 'TRX546' }, { id: 'pen_power', x: 6.6, y: 51.6, w: 3.4, h: 5, t: 0.55, print: 'PM946' },
          { id: 'amp', x: 14.4, y: 44.4, w: 2.8, h: 3, t: 0.55, print: 'AMP537' }, { id: 'gate', x: 13.6, y: 39.4, w: 3.6, h: 4, t: 0.55, print: 'SPM981 A2' }, { id: 'gate2', x: 14.6, y: 33, w: 3, h: 3, t: 0.55, print: 'DPS657' }, { id: 'motion', x: -14.9, y: 65.4, w: 2.6, h: 3.4, t: 0.9, finish: 'shield_can', dot: false }, { id: 'camera_power', x: -9.2, y: 64.6, w: 2.8, h: 2.8, t: 0.55, print: 'DPS657' },
        ],
        coils: [...[31, 33.4, 36, 38.6].map((y) => ({ x: 10.6, y, w: 2, h: 1.6, t: 0.7 })), { x: 18, y: 29.4, w: 2.2, h: 1.5 }, { x: 14.8, y: 29.4, w: 2.2, h: 1.5 }],
      },
      radio: { // between the two boards, lower side (power supply)
        density: 0.85,
        chips: [
          { id: 'supply1', x: 21.7, y: 50, w: 5.6, h: 5.6, t: 0.6, print: 'PMX65Q' }, { id: 'supply2', x: 15.1, y: 29.6, w: 5.4, h: 5, t: 0.6, print: 'SPM981 A2' }, { id: 'buck1', x: 13.4, y: 40.1, w: 3.8, h: 3.8, t: 0.55, print: 'PM946' }, { id: 'buck2', x: 11, y: 51.4, w: 3.2, h: 3.4, t: 0.55, print: 'PM946' }, { id: 'audio', x: 6.2, y: 52.4, w: 2.4, h: 2.6, t: 0.55, print: 'DSP843' }, { id: 'gate1', x: 21, y: 26.2, w: 2.8, h: 3, t: 0.55, print: 'PM616' },
          { id: 'gate2', x: 24.2, y: 33, w: 1.8, h: 1.8, t: 0.5, print: 'AMP537' }, { id: 'sound', x: -21.7, y: 23, w: 2.4, h: 2.4, t: 0.55, print: 'DSP843' }, { id: 'camera_power', x: 0.4, y: 63.2, w: 2.6, h: 2.6, t: 0.55, print: 'DPS657' },
        ],
        coils: [...[33.4, 36, 38.6, 41.2, 43.8].map((y) => ({ x: 20.6, y, w: 2.2, h: 1.7, t: 0.7 })), ...[36, 38.6, 41.2, 43.8].map((y) => ({ x: 17.4, y, w: 2.2, h: 1.7, t: 0.7 })), ...[47.6, 50, 52.4].map((y) => ({ x: 26.8, y, w: 2, h: 1.7, t: 0.7 })), { x: -2, y: 63, w: 1.4, h: 1.8 }],
      },
      under: { // screen side: processor with the memory on top, the storage beside it, power and charging chips along the edge, all under one stepped shield
        density: 0.88,
        chips: [
          { id: 'processor', x: 17.6, y: 38.2, w: 14.2, h: 13.6, t: 0.5, print: 'QUORK SD8G1' }, { id: 'ram', slot: 'ram', x: 17.6, y: 38.2, w: 13.4, h: 12.6, t: 0.6, lift: 0.5 }, { id: 'storage', slot: 'storage', x: 18, y: 52, w: 13, h: 11.2, t: 0.95 }, { id: 'power', slot: 'power_chip', x: 17.6, y: 27.8, w: 5, h: 4.8, t: 0.6, print: 'PMX65Q' }, { id: 'charge', slot: 'charge_chip', x: 25.2, y: 27.6, w: 3.6, h: 3.8, t: 0.6, print: 'SCP77 2003' },
          { id: 'radio_fast', x: 11.4, y: 27.4, w: 4.2, h: 4.4, t: 0.6, print: 'TRX546' }, { id: 'haptic', x: 26.4, y: 54.6, w: 2, h: 2, t: 0.55, print: 'DPS657' }, { id: 'buck', x: 8, y: 48.8, w: 3.6, h: 3.4, t: 0.6, print: 'SPM981 A2' }, { id: 'gate', x: 8.1, y: 55.6, w: 2, h: 2, t: 0.55, print: 'PM946' }, { id: 'side1', x: -12, y: 22.8, w: 1.8, h: 1.8, t: 0.5, print: 'PM616' }, { id: 'side2', x: -9, y: 23.4, w: 1.8, h: 1.8, t: 0.5, print: 'AMP537' },
          { id: 'light', x: 0.4, y: 64.6, w: 5, h: 2.6, t: 0.9, finish: 'sensor_window', dot: false, balls: false },
        ],
        coils: [...[-21, -18.6].map((x) => ({ x, y: 23.6, w: 1.3, h: 1.9 })), ...[33, 36, 39].map((y) => ({ x: 26.4, y, w: 1.6, h: 2.2 }))],
        cans: [can({ id: 'shield', slot: 'board_shield', t: 1.35, pits: [[-6, -11], [7, 12]] }, [[8.8, 24.4], [22.6, 24.4], [23.4, 25.2], [28.2, 25.2, 0.4], [28.2, 58.2], [5.4, 58.2], [5.4, 45], [8.8, 45]], true)],
      },
    },
    wet: 'port', wetSpots: [[-3, 25.4, 6, 0.8], [6, 24.6, 1, 2], [28.4, 34, 1, 1.6]], short: { side: 'front', x: 28.2, y: 45.6 }, scrape: [-9, 24.6, 80, 4],
  },
};
