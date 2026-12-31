// Samwich Milkyway 21 Ultra (names.companies.samwich.devices.milkyway21ultra): the big one of its year. Built like the Milkyway 21 (wrap-round camera corner, SIM drawer at the
// bottom), but thicker, with a second row in the camera corner, a folded zoom camera, a green lamp-and-laser board on the upper cover, and a main board of two boards on top of each
// other: processor, memory and storage on the screen side, radio on the back side.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as plus } from './milkyway21plus.js';
import { spec as older } from './milkyway20ultra.js';
import { screws } from './milkyway21.js';
const PH = 'PH000', top = 1.15, LOW = -0.65, F = 2.7, I = plus.inside;
const COIL = [[1.7, 47.9], [28.7, 56.1], [-27.6, 25.2], [-12, 19.2], [28.7, 17.6]], EAR = [[-15.3, 73.4], [27.2, 74.2], [7, 66.8], [20.4, 59]];
const LOWER = [[-32.4, -73.8], [-8.6, -76.7], [7.9, -66.7], [32, -73.7]], PORT = [[-6.7, -71.3], [6.9, -71.2], [27, -69]];
const open = ['back_glass', 'coil'], over = [...open, 'sensor_cover'], deep = [...over, 'earpiece'];
/** A stepped shield given by its corners on the board (turned: on the side that is seen from the front). */
const can = (o, pts, turned) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x = (Math.min(...xs) + Math.max(...xs)) / 2, y = (Math.min(...ys) + Math.max(...ys)) / 2, local = pts.map(([u, v]) => [turned ? x - u : u - x, v - y]); return { ...o, x, y, w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), outline: turned ? local.reverse() : local }; };
const LOWEDGE = [[-33.2, 17], [-30, 14.8], [25.4, 14.8], [26.4, 18.8], [31.2, 19.8], [31.2, 40], [30.2, 41.6], [30.2, 52.8], [27.6, 53.4], [26.2, 55.6], [27.4, 57.4], [30.2, 57.6], [30.2, 59.8], [23, 59.8], [22.6, 57.6], [20.2, 56.6], [17.8, 57.6], [17.6, 59.8]];
const LEFTEDGE = [[-0.6, 46.6], [2, 44.8], [7.6, 44.8], [8, 43.6], [8, 24.4], [7, 23], [-8, 23.2], [-10, 25.4], [-21, 25.8], [-23, 27], [-25.4, 27], [-25.4, 24.2], [-27, 22.6], [-31, 22.6], [-31, 20], [-33.2, 19.6]];

export const spec = {
  ...plus, id: 'milkyway21ultra', size: { w: 75.6, h: 165.1, d: 8.9 }, glassIn: older.glassIn,
  frame: { ...older.frame, lip: 3.8, shelf: 3.3 },
  front: { active: 2.29, curve: 1.2, cut: { w: 4, h: 4, y: 77, lens: 0, r: 1.75 }, earpiece: { kind: 'edge', w: 11 } },
  back: { material: 'phone_milkyway21ultra_back', curve: 3 },
  camera: {
    ...plus.camera, x: -19.4, y: 55.275, w: 36.8, h: 54.55, high: 1.6, wrap: { x: -1, y: 28, r: 5 },
    lenses: [{ name: 'main', x: -23.5, y: -1.7, r: 5.3, rise: -0.86 }, { name: 'ultrawide', x: -23.5, y: 14.9, r: 5.3, rise: -0.86 }, { name: 'zoom', x: -23.5, y: -18.3, r: 5.3, window: [4.4, 5.6], rise: -0.86 }, { name: 'tele', x: -7.9, y: -1.7, r: 3.7, rise: -0.86 }],
    extras: { flash: { x: -7.9, y: 6.9, r: 1.9 }, sensor: { x: -7.9, y: 15.7, r: 3.4 } },
  },
  sides: {
    ...plus.sides, buttons: [{ name: 'button_volume', side: 'right', y: 38.6, len: 19, w: 2 }, { name: 'button_power', side: 'right', y: 12.6, len: 10, w: 2 }],
    sim: { side: 'bottom', x: -17, len: 15.2, w: 2.4, z: 0.45, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.6, x: [15.4, 17.4, 19.4, 21.4, 23.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-7.9] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [9.2] }],
    bands: { top: [], left: [-68.4, 68.4], bottom: [-25.5, 25.5], right: [-68.4, 68.4] },
  },
  screenMaterial: 'phone_milkyway21ultra_screen', batteryMaterial: 'phone_milkyway21ultra_battery', boardMaterial: 'phone_milkyway21ultra_board',
  variants: [older.variants[0], { ...older.variants[1], priceTimes: 1.04 }, { ...older.variants[2], priceTimes: 1.15 }],
  colours: {
    black: { back: '#1d1e20', bump: '#17181a', metal: '#3a3b3e', band: '#232427' }, silver: { back: '#d3d7dd', bump: '#141416', metal: '#c5c9cf', band: '#aaaeb4' },
    titanium: { back: '#6f7074', bump: '#141416', metal: '#66676b', band: '#4e4f53' }, navy: { back: '#2b3448', bump: '#141416', metal: '#2a3346', band: '#1c2434' }, brown: { back: '#5a4940', bump: '#141416', metal: '#5b493f', band: '#43352d' },
  },

  inside: {
    z: { plate: [-2.7, -2.45], top: 2.8 }, plateMaterial: 'phone_plate', tornCable: 'buttons_right',
    plateHoles: [[-0.3, 74.6, 11, 9], [-17, -64, 22, 9], [13.8, 70, 5, 2.4, 0.6], [33.4, 45, 1.8, 11, 0.6]], ribs: [[0.9, -56.4, 64, 0.7, 3]],
    coil: {
      x: -3, y: -16, r: 25, bracket: {
        z: 2.63, sheetZ: 3.16, paper: [[14.6, -33.4], [22, -33.4], [22, -30], [14.6, -30]], paperMaterial: 'sticker_black', springs: [[9.6, 58.4], [12.8, 58.4]],
        plates: [
          [[-32.2, 17], [-29, 16], [-29, 21.6], [-15, 21.6], [-15, 17.2], [-12.4, 16.4], [-9.6, 17.6], [-9, 21], [-3, 22.6], [7.6, 23.2], [7.6, 24.6], [-7.4, 24.2], [-11, 26.6], [-21, 26.8], [-22, 27.4], [-29.6, 27.4], [-29.6, 22.4], [-32.2, 20.6]],
          [[13, 23.8], [15.8, 23.8], [15.8, 32.4], [21.2, 32.4], [21.2, 23.8], [25, 23.6], [25, 17], [27, 15.6], [31.2, 15.6], [31.2, 41.4], [29.2, 42.2], [29.2, 43.8], [31.2, 44.6], [31.2, 56.4], [30, 58.2], [27, 58.2], [25.8, 55.4], [22.4, 54.4], [21.4, 52.6], [21.4, 46.4], [15.6, 46.4], [15.6, 56], [15.2, 60], [7.4, 60], [7.2, 57], [-0.4, 56.4], [-0.4, 46.4], [2.6, 45.4], [7.8, 45.2], [7.8, 38.6], [13, 38.4]],
        ],
        films: [[[4.2, 43], [8, 43], [9.6, 40], [17.2, 40], [17.6, 33.6], [21.6, 33.4], [22, 24.6], [30.6, 24.6], [30.6, 34.8], [28.8, 36], [28.8, 42], [30.6, 45], [30.6, 53.6], [23.6, 53.6], [21.8, 51.6], [21.8, 45.8], [15.2, 45.8], [15.2, 54], [4.2, 54]]],
        sheet: [[-31, -71], [-13, -71], [-13, -62], [1.4, -62], [1.4, -55.6], [17.6, -55.6], [17.6, -50], [25.8, -41], [24.8, 14], [24.4, 24], [21, 24.2], [20.8, 31.8], [16.2, 31.8], [16, 23.6], [12.8, 23.6], [12.8, 28.8], [8.6, 28.8], [8.4, 22], [-2, 21.4], [-8.4, 20], [-9.6, 17], [-12.4, 15.4], [-15.6, 16.6], [-15.8, 21], [-28.4, 21], [-28.4, 15], [-31, 13]],
      },
    },
    lid: { plain: true, films: [[16, 64, 32, 22, 2], [1, -14, 60, 76, 3], [0, -68, 60, 18, 2]], leads: [], hooks: [] },
    battery: { foil: true, outline: [[-30.6, -55.2], [32.4, -55.2], [32.4, 13.7], [-30.6, 13.7]], r: 2.4, z: [-2.43, 2.62], belly: [1, -20], bellyR: [18, 30], guard: [0.8, 14.3, 0, 48], tape: [] },
    cameras: [
      { name: 'main', x: -23.5, y: 53.6, w: 17.6, h: 16.8, z: [-2.5, 2.3], comb: 0, face: 'shield_can', lensR: 6.8 }, { name: 'ultrawide', x: -23.5, y: 70.2, w: 10.8, h: 9.8, z: [-2.3, 1.9], comb: 0, print: 'MCM-12U', lensR: 4.4 },
      { name: 'zoom', x: -12.3, y: 37, w: 36, h: 14.2, z: [-2.45, 2.2], comb: 0, face: 'shield_can', fold: [-11.2, 0, 7.8, 9.4] }, { name: 'tele', x: -7.9, y: 53.1, w: 11.6, h: 11, z: [-2.4, 1.9], comb: 0, face: 'shield_can', lensR: 4 },
    ],
    cameraPlate: { square: true, z: 2.4, outline: [[-31.2, 27.4], [-8.8, 27.4], [-5.6, 25.2], [7.2, 25.2], [7.2, 45], [0.8, 45.4], [-0.9, 47], [-0.9, 59.6], [-9.2, 59.9], [-9.4, 62], [-13.4, 62.7], [-17, 64.2], [-17, 76.2], [-30, 76.2], [-30, 70, 1], [-33.2, 70, 1], [-33.2, 44.2], [-31.2, 42.6]], field: [0.6, 27.6, 9, 2.2] },
    cameraBars: [],
    frontCamera: { x: -0.3, y: 74.6, w: 10.4, h: 8.6, z: [-2.1], modules: [{ name: 'camera', x: 0, y: 77, w: 6.2, h: 5.6, z: 2 }] },
    speakers: [
      { // the whole upper cover: ear speaker box in its pocket, printed aerials on the rest
        slot: 'earpiece', outline: [[-5, 63.2, 1.2], [-4.6, 60.4, 1.2], [15.9, 60.4, 1], [15.9, 56.6, 1], [24, 56.6], [25.4, 60, 1.2], [31.6, 60], [31.6, 77.4], [-17.2, 77.4], [-17.2, 71.6], [-13, 70], [-13, 63.4]],
        z: [2.07, 2.75], mouth: [11, 77.1, 6, 0.8], deep: [[13.8, 68, 10.2, 14.4, -2.3]], window: [-1.2, 72, 3, 3, 'port_insert'], contacts: [], print: 'NA21 E1D', label: [5.6, 73.6, 5.4, 5.4],
        aerials: {
          boxes: [[15.8, 70.8, 13, 2.4], [21.2, 66.6, 2.6, 6.2], [25.6, 64.2, 2.4, 5], [13.8, 65, 5, 3.2], [10, 63.2, 4.6, 1], [21.4, 62.4, 9, 1], [17.3, 59.6, 0.9, 5.4], [23.4, 60.2, 0.9, 4.4]], rings: [[8, 63], [25.4, 62.6]], polys: [],
        },
      },
      { // the whole lower cover: foil-faced speaker box on the left, printed aerials on the rest
        slot: 'loudspeaker', outline: [[-34.4, -76, 4], [-26.8, -76, 1], [-26.8, -79, 1], [22.6, -79.2, 1], [23, -77.4, 1], [28.6, -77.4], [34, -75], [34, -57.4], [26.6, -57.4, 0.8], [26.6, -59.2, 0.8], [4.4, -59.2, 0.8], [4.4, -57.3, 0.8], [-5, -57.3, 0.8], [-5, -59, 0.8], [-21.6, -59, 0.8], [-21.6, -57.3, 0.8], [-34.4, -57.3]], z: [2.1, 2.8], mouth: [-19.4, -79.6, 12, 1.2],
        window: [-21.6, -65.2, 18, 11], deep: [[-19.4, -75.2, 13, 6.4, -2.3]], contacts: [[1.6, -74], [27.6, -74.6]],
        aerials: {
          boxes: [[-18.6, -76.6, 13, 0.8], [-10.8, -74.8, 1, 3], [-7.9, -73.4, 0.9, 2.2], [15.6, -71.8, 24.6, 0.9], [18.2, -68.4, 0.9, 6], [20.6, -64.9, 5.6, 0.9], [22.4, -69.4, 2, 2], [28.6, -70.6, 0.9, 2.6], [29.8, -69.4, 3, 0.9], [31, -65.4, 0.9, 8.4], [29.6, -61.4, 3.6, 0.9]], rings: [[-7, -71.2], [16.9, -70.7], [15.2, -67.3], [27.6, -66.4]],
          polys: [[[-11.4, -76.4], [-10.6, -76.4], [-7.6, -74], [-7.6, -73], [-8.6, -73], [-11.4, -75.2]]],
        },
      },
    ],
    motor: { x: 25.4, y: 66.4, w: 10, h: 10, z: [-2.43, 1.8], face: 0.88 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [{ joint: 'port_low', x: 12.2, y: -62, n: 66, z: 0.05 }, { joint: 'antenna_low', x: 22.6, y: -63.4, n: 22, a: 90, z: 0.05 }],
      board: {
        seed: 73, z: [0.05, -0.5], edge: 'pcb_blue', colour: 'blue', outline: [[-12, -78.6], [-7, -78.6], [22, -79.2], [23, -77.2], [30, -76.6], [31, -73], [33.2, -72.4], [33.2, -63], [31, -62.4], [30.4, -60], [28.4, -58.4], [1.8, -58.4], [1.2, -63.4], [0, -65.2], [-5, -65.4], [-8.4, -68.4], [-9, -71.6], [-12, -74]],
        holes: [...PORT.map((p) => [...p, 0.75]), [...LOWER[1], 1.1], [...LOWER[2], 1.2]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.6, keep: [[-5, -80, 5.2, -74]], chips: [
          { id: 'tuner', x: 15.7, y: -67.9, w: 2.8, h: 3.6, t: 0.6, finish: 'shield_can', dot: false }, { id: 'mic', x: 7.9, y: -75.2, w: 2.4, h: 3.4, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: 12.8, y: -75, w: 1.9, h: 1.9, t: 0.5, print: 'PM946' },
          { id: 'switch', x: 15.8, y: -72.7, w: 1.9, h: 1.9, t: 0.5, print: 'PM616' }, { id: 'motor_driver', x: 19.4, y: -75, w: 1.8, h: 2.4, t: 0.5, print: 'DPS657' }, { id: 'guard', x: 11.4, y: -68.9, w: 1.8, h: 1.8, t: 0.45, print: 'AMP537' }, { id: 'guard2', x: 24, y: -74, w: 1.9, h: 1.9, t: 0.45, print: 'AMP537' },
          ...[[12.4, -78.2], [19.8, -78.2], [26.4, -75.8], [27.2, -61.2], [27.2, -64.4]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 2.4, h: 1, t: 1.1, finish: 'contact_gold', dot: false })),
        ], coils: [{ x: -2, y: -68.9, w: 1.2, h: 2 }, { x: 0, y: -68.9, w: 1.2, h: 2 }, { x: 13.4, y: -71.4, w: 1.1, h: 2 }, { x: 16.6, y: -70.8, w: 1.4, h: 1 }] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12.8, pts: [[13, 14.6, 2.4], [13, 12.2, F], [13.6, 6, F], [16.2, -4, F], [17.2, -16, F], [16.6, -30, F], [13, -42, F], [12.2, -50, F], [12.2, -56.2, F]], marks: [[13.8, 5, 7, 7, F + 0.08, 'MAIN \u25b2'], [17.1, -20, 5, 11, F + 0.08], [12.2, -50, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 4.6, pts: [[22.4, 14.6, 2.35], [23.2, 12, F], [27, 7, F], [29.6, 2, F], [30, -6, F], [30, -36, F], [29.2, -41, F], [25, -47.6, F], [22.8, -51.6, F], [22.6, -56.2, F]], marks: [[30, -14, 3, 22, F + 0.05]] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 9, to: 48, at: [12.6, 33.4, 43.8] }],
    fingers: [[34, 63.6, 90], [34, 69.4, 90], [15.4, 78.8, 0], [28, 78.8, 0], [34, -9, 90], [34, -37, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 12.6, pts: [[-14, -62, -2.9], [-14, -60.8, -1.9], [-14, -59.4, 0.2], [-14, -57.6, 1.7], [-14, -56, F], [-14, -30, F], [-13, -20, F], [-8, -6, F], [-3, 4, F], [-0.8, 9.6, F], [-0.6, 14.4, 2.5]] },
      { joint: 'port', from: 'port_cable', w: 12.8, pts: [[13, 14.4, 2.42], [13, 16, 2.1]] }, { joint: 'port_low', from: 'port_cable', w: 12.8, pts: [[12.2, -56.4, F - 0.05], [12.2, -57.6, 1.8], [12.2, -59.4, 1.4]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[22.4, 14.4, 2.36], [22.4, 15.6, 2.1]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4.4, pts: [[22.6, -56.4, F - 0.05], [22.6, -57.6, 1.8], [22.6, -59.6, 1.3]] },
      { joint: 'battery', w: 4.6, pts: [[-18.7, 11.8, 1.6], [-18.7, 14.2, 1.95], [-18.7, 16, 2.02]] }, { joint: 'coil', w: 3.6, pts: [[10.8, 26.6, 3.06], [10.7, 28.8, 2.8], [10.6, 30.8, 2.2]] }, { joint: 'locator', from: 'coil', w: 3, pts: [[18.4, 46.6, 3.02], [18.5, 49.6, 2.9], [18.6, 52, 2.3]] },
      { joint: 'digitizer', from: 'screen', w: 8, pts: [[34.1, 44.2, -2.95], [33.9, 44.2, -1.2], [33.6, 44.2, 0.4], [32.8, 44.2, 1.7], [31.4, 44.2, 2.35], [28.6, 44.2, 2.35]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-35, 20.4, 0], [-34, 20.4, 1.3], [-31.6, 18.6, 1.95]] }, { joint: 'vibration_motor', w: 2.6, pts: [[29.8, 61.8, 1], [32, 59.6, 1.4], [32.2, 53, 1.7], [31, 49.8, 2]] },
      { joint: 'front_camera', w: 4, pts: [[-0.7, 70.2, 0.2], [-1.2, 67.4, 0.4]] }, { joint: 'earpiece', w: 2.4, pts: [[13.5, 61.4, 1.95], [13.5, 58.4, 2.1], [13.5, 56, 2.05]] },
      { joint: 'camera_depth', from: 'sensor_cover', w: 4, pts: [[-6.4, 62.4, 2.9], [-1.4, 62.4, 2.9], [1.2, 61, 2.86], [2.4, 58.8, 2.4], [3.6, 55.4, 2.3], [5, 53.2, 2.15]] },
      { joint: 'camera_main', w: 6, pts: [[-17, 61, -2.2], [-12.6, 64.6, -2.1]] }, { joint: 'camera_zoom', from: 'rear_camera', w: 7, pts: [[-15.8, 30.4, -2.2], [-15.8, 27, -2.05]] }, { joint: 'camera_tele', w: 5, pts: [[-2.6, 53, -2.1], [0, 54.6, -2.05]] }, { joint: 'camera_wide', w: 4, pts: [[-18, 67.4, 0.7], [-14.8, 67.2, 0.45]] },
    ],
    covers: [{ // green board with the lamp and the laser that measures distance, pegged onto the upper cover
      slot: 'sensor_cover', z: 2.76, t: 0.2, material: 'pcb_green', outline: [[-12.3, 60.2], [-6, 60.2], [-6, 65.8], [-4, 66], [-4, 69], [-5.6, 69.4], [-5.6, 76.4], [-12.3, 76.4], [-12.3, 70.2], [-16.6, 70], [-16.6, 64.2], [-12.3, 64]],
      boxes: [['port_insert', -8, 71.4, 4.4, 9.8, 2.94, 3.5], ['sensor_window', -8, 73.6, 1.6, 1.8, 3.49, 3.53], ['sensor_window', -8, 69.4, 1.6, 1.8, 3.49, 3.53], ['nickel_can', -7.9, 62.1, 2.6, 2.6, 2.94, 3.2], ['flash_lens', -7.9, 62.1, 2.1, 2.1, 3.18, 3.4], ['port_insert', -10.4, 62, 1.3, 1.5, 2.94, 3.3], ['foam_tape', -14.3, 66.8, 3.8, 3.8, 2.94, 3.5], ...[72.4, 74.4].map((y) => ['contact_gold', -11.2, y, 0.7, 0.7, 2.94, 3])],
    }],
    screws: [
      ...screws('coil', 'coil', COIL, 3.9, 2.78, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.9, 2.76, { under: 0.7 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.9, 2.78, { under: 0.7 }),
      { id: 'board', part: 'board', x: -31.4, y: 65.8, mm: 3.5, z: 2.4, under: 0.45, drive: PH }, ...screws('port', 'port', PORT, 3.4, 0.05, { post: false, mm: 2.2 }),
    ],
    screen: { z: 3, foil: 'phone_copper', sheet: [[-32, -56], [32, -56], [32, 68], [-32, 68]], driver: { x: 17, y: -64, w: 21, h: 8.4 }, driverChips: [[-6, 0, 6, 6], [5, 0, 3.2, 2.2]], hooks: [], pads: [[34, 13], [34, -9], [-34, -15], [-34, 21]], sensor: { x: -8.6, y: 76.4 } },
    order: { // the cameras leave the phone on the main board; the lamp board sits on the upper cover
      parts: { ...I.order.parts, sensor_cover: { under: ['back_glass'], bond: ['tape', 1] }, earpiece: { under: over }, vibration_motor: { under: deep, bond: ['tape', 1] }, board: { under: deep } },
      joints: { ...I.order.joints, locator: ['back_glass'], digitizer: open, camera_depth: open, camera_wide: deep, camera_zoom: ['board'], camera_tele: ['board'], vibration_motor: open },
    },
    simReader: { x: 17, y: -70.7, w: 15.4, h: 14, a: -90, low: true, z: -0.5 },
  },

  board: {
    seed: 72, z: [top, 0.75], edge: 'pcb_blue', colour: 'blue',
    outline: [...LOWEDGE, [1, 59.8], [-0.6, 58.2], ...LEFTEDGE],
    stack: { z: [LOW, -1], outline: [...LOWEDGE, [8.2, 60.4], [8.2, 67.6], [-6.2, 67.6], [-6.2, 77.2], [-14.8, 77.2], [-14.8, 64.4], [-8.2, 64], [-8.2, 60.8], [-0.6, 60.4], ...LEFTEDGE] }, // the lower board has a neck between the cameras
    holes: [[...COIL[0], 1.1], [-12, 19.2, 1.1]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'screen', x: -0.6, y: 17.6, n: 66 }, { joint: 'port', x: 13, y: 17.6, n: 62 }, { joint: 'antenna', x: 22.4, y: 18, n: 14, a: 90 }, { joint: 'battery', x: -18.7, y: 18, n: 8, W: 3, pitch: 0.5 }, { joint: 'buttons_right', x: -28, y: 18, n: 10, a: 90 },
      { joint: 'coil', x: 10.6, y: 33.2, n: 20, a: 90 }, { joint: 'locator', x: 18.7, y: 53.8, n: 18 }, { joint: 'digitizer', x: 21.6, y: 44.2, n: 50 }, { joint: 'vibration_motor', x: 27.2, y: 49.3, n: 18, a: 90 }, { joint: 'earpiece', x: 13.5, y: 53.8, n: 12 }, { joint: 'camera_depth', x: 7.6, y: 52.2, n: 38, a: 90 },
      { joint: 'front_camera', side: 'low', x: -1.4, y: 64.8, n: 36, z: LOW }, { joint: 'camera_wide', side: 'low', x: -11.4, y: 67.6, n: 32, a: 90, z: LOW },
      { joint: 'camera_main', side: 'under', x: -6.6, y: 66.2, n: 40 }, { joint: 'camera_tele', side: 'under', x: 2.3, y: 55.6, n: 28, a: 90 }, { joint: 'camera_zoom', side: 'under', x: -15.8, y: 23, n: 44 },
    ],
    faces: {
      front: { // back side: radio under two stepped shields, plugs all round
        density: 0.92,
        chips: [
          { id: 'transceiver', x: 19.4, y: 36, w: 7, h: 7, t: 0.7, print: 'TRX735' }, { id: 'radio_power', x: 11.8, y: 42.6, w: 4.8, h: 5, t: 0.6, print: 'PMX65Q' }, { id: 'front_end1', x: 12, y: 24.2, w: 3.6, h: 5.2, t: 0.7, print: 'FEM8245', finish: 'shield_can' }, { id: 'front_end2', x: 17, y: 24.6, w: 3.4, h: 4, t: 0.7, print: 'FEM5844', finish: 'shield_can' }, { id: 'front_end3', x: 25.6, y: 26.4, w: 6.4, h: 7.4, t: 0.8, print: 'MGW1232', finish: 'shield_can' },
          { id: 'front_end4', x: 18, y: 48.2, w: 3.4, h: 2.8, t: 0.7, print: 'MGU298', finish: 'shield_can' }, { id: 'uwb', x: 23.4, y: 50.6, w: 2.6, h: 2.2, t: 0.7, print: 'TRX546' }, { id: 'filter', x: 23.2, y: 53.4, w: 1.6, h: 2, t: 0.6, finish: 'shield_can', dot: false }, { id: 'switch', x: 23.4, y: 47.7, w: 1.7, h: 1.6, t: 0.55, print: 'PM616' },
          { id: 'coax', x: -20.4, y: 22.9, w: 2.2, h: 2.2, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'coilcan', x: -17.4, y: 22.9, w: 2, h: 1.7, t: 0.9, finish: 'shield_can', dot: false }, { id: 'side', x: -23.4, y: 18.4, w: 2, h: 2.4, t: 0.55, print: 'AMP537' }, { id: 'sound', x: 5.8, y: 20.8, w: 1.8, h: 1.8, t: 0.55, print: 'DSP843' }, { id: 'strip', x: -28.6, y: 21.4, w: 4, h: 1.2, t: 0.8, finish: 'shield_can', dot: false },
          ...[[6.4, 58.2], [16.6, 58], [23.8, 57.8], [25.6, 58]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 1.1, h: 2.2, t: 1, finish: 'contact_gold', dot: false })), { id: 'nfc', x: 3.6, y: 52, w: 2.4, h: 2.6, t: 0.55, print: 'NFC210' },
        ],
        coils: [...[[-7.4, 21.4], [-5.4, 21.4], [28.9, 36.4], [28.9, 38.6]].map(([x, y]) => ({ x, y, w: 1.2, h: 1.7 })), { x: -14.6, y: 23.2, w: 1.3, h: 2 }],
        cans: [
          can({ id: 'radio', t: 1.4, pits: [[-3.6, 6], [6.2, -4.6]] }, [[14, 31.4], [23.6, 31.4], [25.2, 34], [25.2, 41.6], [15.4, 41.6], [15.4, 50.8], [10.4, 50.8], [10.4, 46.6], [8.9, 45.4], [8.9, 38.2], [14, 38.2]]),
          can({ id: 'radio2', t: 1.4, pits: [[-7.4, -3.6]] }, [[8.9, 20.4], [18.4, 20.4], [19.6, 21.6], [30.2, 21.6], [30.2, 34], [26.4, 34], [24.6, 30.6], [15, 30.6], [13, 28.4], [8.9, 28.4]]),
        ],
      },
      inner: { // between the two boards, upper side
        density: 0.7,
        chips: [
          { id: 'radio_main', x: 21.6, y: 31.6, w: 7.6, h: 8.6, t: 0.62, print: 'TRX735' }, { id: 'pen', x: 22.4, y: 42, w: 5.4, h: 5.4, t: 0.6, print: 'DSP843' }, { id: 'pen_power', x: 15.6, y: 50, w: 3, h: 3, t: 0.55, print: 'DPS657' }, { id: 'amp', x: 14.6, y: 22.6, w: 3, h: 3, t: 0.55, print: 'AMP537' }, { id: 'motion', x: 24, y: 49.8, w: 2.6, h: 2.8, t: 0.6, print: '6AXIS' }, { id: 'gate', x: 12, y: 40, w: 2.6, h: 2.8, t: 0.55, print: 'PM946' },
        ],
        coils: [{ x: 11.6, y: 34, w: 2, h: 1.4 }, { x: 11.6, y: 30.6, w: 2, h: 1.4 }],
      },
      radio: { // between the two boards, lower side (power supply), and the neck between the cameras
        density: 0.85,
        chips: [
          { id: 'supply1', x: 22, y: 24.4, w: 5.2, h: 5.2, t: 0.6, print: 'SPM981 A2' }, { id: 'supply2', x: 22.4, y: 43.4, w: 5, h: 5.2, t: 0.6, print: 'PMX65Q' }, { id: 'buck1', x: 12.6, y: 34.6, w: 3, h: 3, t: 0.55, print: 'PM946' }, { id: 'buck2', x: 12.6, y: 40.4, w: 3, h: 3, t: 0.55, print: 'PM946' }, { id: 'audio', x: 13, y: 50, w: 3.4, h: 3.4, t: 0.55, print: 'DSP843' }, { id: 'gate1', x: 17.8, y: 49.6, w: 2.6, h: 2.8, t: 0.55, print: 'PM616' }, { id: 'wireless', x: 3.2, y: 19, w: 3.6, h: 3.6, t: 0.6, print: 'WPR5936' },
          { id: 'mic_can', x: -9, y: 75, w: 3.4, h: 2.4, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'camera_power', x: -8, y: 72, w: 2.2, h: 2.2, t: 0.55, print: 'DPS657' }, { id: 'spring', x: 5.4, y: 62, w: 1.1, h: 2.2, t: 1, finish: 'contact_gold', dot: false }, { id: 'camera_gate', x: 2.6, y: 62, w: 1.8, h: 1.6, t: 0.5, print: 'PM616' },
        ],
        coils: [...[31, 33.4, 35.8, 38.2].flatMap((y) => [{ x: 18.8, y, w: 2, h: 1.6, t: 0.7 }, { x: 21.6, y, w: 2, h: 1.6, t: 0.7 }]), { x: 27, y: 24.4, w: 1.5, h: 2.2 }, { x: 27, y: 43.4, w: 1.5, h: 2.2 }],
      },
      under: { // screen side: processor with the memory on top and the storage under one stepped shield, charging chips along the bottom
        density: 0.88,
        chips: [
          { id: 'processor', x: 21.2, y: 33.8, w: 14, h: 13.4, t: 0.5, print: 'QUORK SD88G' }, { id: 'ram', slot: 'ram', x: 21.2, y: 33.8, w: 13.4, h: 12.6, t: 0.6, lift: 0.5 }, { id: 'storage', slot: 'storage', x: 11.4, y: 52.2, w: 11, h: 12, t: 0.95 }, { id: 'converter', x: 11.8, y: 41.4, w: 3.4, h: 3.4, t: 0.6, print: 'PM946' },
          { id: 'power', slot: 'power_chip', x: 3.4, y: 19, w: 5, h: 4.6, t: 0.6, print: 'PMX65Q' }, { id: 'charge', slot: 'charge_chip', x: 12.4, y: 19, w: 5, h: 4.4, t: 0.6, print: 'SCP77 2003' }, { id: 'charge2', x: 19.2, y: 17.2, w: 2.8, h: 2.8, t: 0.55, print: 'SCP77 2003' }, { id: 'buck', x: 17.2, y: 22.4, w: 3, h: 3.6, t: 0.6, print: 'SPM981 A2' }, { id: 'coil_supply', x: -4.2, y: 19.4, w: 3.4, h: 3.4, t: 0.6, print: 'WPR5936' },
          { id: 'side1', x: -27, y: 20.4, w: 2.6, h: 2.6, t: 0.55, print: 'DPS657' }, { id: 'side2', x: -27, y: 17, w: 2.6, h: 2.6, t: 0.55, print: 'AMP537' }, { id: 'side3', x: -23.4, y: 18.2, w: 2, h: 2, t: 0.5, print: 'PM616' },
          { id: 'wifi', x: 23.6, y: 48.4, w: 8.4, h: 7.6, t: 0.9, print: 'MGW1232', finish: 'shield_can' }, { id: 'camera_power', x: 2.4, y: 64.4, w: 3.4, h: 3.4, t: 0.6, print: 'DPS657' }, { id: 'secure', x: 6.2, y: 64.6, w: 2.2, h: 2.4, t: 0.55, print: 'STC1A3' }, { id: 'light', x: -12.8, y: 73.4, w: 2.4, h: 5.6, t: 0.9, finish: 'sensor_window', dot: false, balls: false },
        ],
        coils: [...[-1, 7.6].map((x) => ({ x, y: 18.8, w: 1.4, h: 2 })), ...[24.6, 26.8, 29].map((x) => ({ x, y: 22.8, w: 1.3, h: 1.9 })), { x: -8.6, y: 72.4, w: 2, h: 1.6 }],
        cans: [can({ id: 'shield', slot: 'board_shield', t: 1.35, pits: [[-4, -8], [6, 8]] }, [[13, 25.4], [30, 25.4], [30, 42], [18.2, 42], [18.2, 59], [4.8, 59], [4.8, 45.7], [9, 45.7], [9, 37.6], [13, 37.6]], true)],
      },
    },
    wet: 'port', wetSpots: [[13, 20.2, 8, 1], [-24, 21.6, 3, 1.6], [26.4, 40, 2.6, 1.6]], short: { side: 'front', x: 27.2, y: 45.8 }, scrape: [-9, 18.6, 80, 4],
  },
};
