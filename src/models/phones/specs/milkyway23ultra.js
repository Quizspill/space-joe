// Samwich Milkyway 23 Ultra (names.companies.samwich.devices.milkyway23ultra): the big one of its year, with a pen, built like the Milkyway 22 Ultra but with a flatter screen edge and a new
// inside: the ear speaker is part of the whole upper cover, the laser that measures distance sits on the main board, and two big shields cover the radio. All board faces are drawn from photos.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as older } from './milkyway22ultra.js';
import { spec as small } from './milkyway23.js';
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const top = 1.15, LOW = -0.65, F = 2.7, I = older.inside, B = older.board, C = older.camera, X = -25, Y = 50.1, S = 18.6; // S: distance between the lenses
const COIL = [[31.9, 60.4], [2.3, 43.7], [-32, 21.1], [-13.9, 18], [26.4, 18.2]], EAR = [[-22.4, 76], [-10, 75.4], [7.6, 76], [31.2, 75.5], [6, 66.6]];
const LOWER = [[-32.8, -60.2], [-4.6, -59.6], [26.5, -60], [-32.2, -74], [8.1, -75.8], [26.9, -76.4]], PORT = [[-25.7, -69.7], [-6.6, -70.1], [7, -70]];
const open = ['back_glass', 'coil'], deep = [...open, 'earpiece'], low = [...open, 'loudspeaker'];
const BOTTOM = [[-29.1, 17], [-15.7, 17], [-15.6, 19.2], [-14.6, 20.4], [-12.8, 20.4], [-11.9, 19.2], [-11.7, 17], [23.9, 17]], INNER = [[-0.4, 57], [-0.4, 42], [1.2, 40.5], [4.2, 40.5], [5.2, 41.1], [7.7, 39.9], [7.7, 23.6], [6.8, 22.9], [-28.2, 22.9], [-29.1, 22]];
const plug = (joint) => I.cables.find((c) => c.joint === joint), moved = (joint, dx, dy) => ({ ...plug(joint), pts: plug(joint).pts.map(([x, y, z]) => [x + dx, y + dy, z]) });

export const spec = {
  ...older, id: 'milkyway23ultra', size: { w: 78.1, h: 163.4, d: 8.9 },
  front: { ...older.front, active: 2.1, curve: 1 },
  back: { material: 'phone_milkyway23ultra_back', curve: 2.5 },
  camera: {
    ...C, y: Y, h: 50, lenses: [{ ...C.lenses[0], x: X, r: 6.8 }, { ...C.lenses[1], x: X, y: S, r: 6.8 }, { ...C.lenses[2], x: X, y: -S, r: 6.8 }, { ...C.lenses[3], x: -7.6 }, { ...C.lenses[4], x: -7.8, y: S }],
    extras: { flash: { x: -8, y: 9.5, r: 1.9, flat: true } },
  },
  sides: { ...older.sides, buttons: [{ name: 'button_volume', side: 'right', y: 43.2, len: 20.2, w: 2 }, { name: 'button_power', side: 'right', y: 17.2, len: 11.2, w: 2 }], bands: { ...older.sides.bands, left: [-67.6, 67.6], right: [-67.6, 67.6] } },
  screenMaterial: 'phone_milkyway23ultra_screen', batteryMaterial: 'phone_milkyway23ultra_battery', boardMaterial: 'phone_milkyway23ultra_board',
  variants: older.variants.slice(1).map((v, i) => ({ ...v, ram: i ? { gb: 12, print: 'RIMECO LP5X 12GB' } : { gb: 8, print: 'RIMECO LP5X 8GB' }, priceTimes: [1, 1.14, 1.3][i] })),
  colours: { ...small.colours, black: ['#222326', '#2b2c30', '#1b1c1f'], sky: ['#b4cbd9', '#a4bdcd', '#8ba4b4'], red: ['#b23a35', '#a43530', '#7f2824'] },

  inside: {
    ...I, plateHoles: [[0, 73.4, 9.4, 10.4], [17.4, -63, 14.6, 7.4], [32.8, 51.5, 1.8, 9, 0.6]], ribs: [[-2.4, -56.7, 58, 0.7, 3]],
    coil: {
      x: 1.6, y: -16, r: 24, bracket: {
        z: 2.63, sheetZ: 3.16, filmMaterial: 'paper_blue', paperMaterial: 'paper_blue', springs: [], tag: [0.9, -3.8, 7, 4.6, 'COIL R05'], dots: [[23.1, -49.9, 1]],
        paper: [[-22.2, -63.3], [-8.8, -63.3], [-8.8, -56.8], [-7.4, -55], [-0.2, -55], [1.6, -56.6], [1.6, -63], [22.8, -63], [22.8, -56.6], [26.6, -54.4], [26.8, -46.6], [-22.2, -46.6]],
        plates: [
          [[-11.6, 15.8], [28.2, 15.8], [28.4, 26.4], [31.8, 27.4], [31.9, 57.6], [33.7, 58.6], [33.7, 62.4], [26.8, 62.2], [26.6, 60], [6.5, 60], [6.4, 62.3], [-0.1, 62.3], [-0.2, 41.6], [1.2, 41.2], [4.6, 41.4], [5.8, 42.8], [5.8, 46.4], [14.6, 46.2], [15, 45], [15, 40.8], [13.6, 40.4], [13.6, 32.4], [8.1, 32.3, 0.2], [8, 21.2, 0.2], [6.9, 21.2, 0.2], [6.8, 39.8, 0.4], [2.5, 39.6], [-0.4, 39.8], [-3.4, 40.9], [-7.4, 40.9], [-8.4, 39.1], [-13, 39.1], [-13, 23.4], [-11.6, 23]],
          [[-34, 17], [-28.6, 16.2], [-16.2, 16.2], [-15.6, 15.8], [-12, 15.8], [-12, 22.4], [-14.8, 22.6], [-18, 21.2], [-28.4, 21.2], [-29.8, 23], [-34, 23]],
        ],
        films: [
          [[-10.7, 16], [22.9, 16], [23.5, 21.2], [25.4, 23.2], [28, 23.9], [28, 26, 0.4], [24.2, 26, 0.4], [24, 27, 0.4], [15.5, 27], [15.5, 29.4], [12.8, 29.4], [12.6, 32], [8.3, 32, 0.2], [8.2, 21, 0.2], [6.7, 21, 0.2], [6.6, 39.4], [2.5, 39.2], [-0.4, 39.4], [-3.4, 40.6], [-7.3, 40.6], [-8.2, 38.8], [-12.7, 38.8], [-12.7, 24.2], [-10.8, 23.6]],
          [[17.4, 29.7], [29.5, 29.7], [29.5, 58], [13, 58], [12.1, 58.6], [0.5, 58.6], [0.5, 47.3], [16.7, 47.2, 0.5], [16.8, 45.7, 0.5], [15.3, 45.4, 0.5], [15.3, 41.6, 0.5], [17.4, 41.4, 0.5]],
        ],
        labels: [['paper_blue', [[12, 60.4], [24.6, 60.4], [25.3, 61], [25.8, 66.8], [23, 68], [21.6, 72.2], [12, 72.2]]], ['coil_label', [[14.2, 52.6], [16.9, 52.6], [16.9, 56.8], [14.2, 56.8]]], ['coil_label', [[17, 42.3], [19.2, 42.3], [19.2, 44.6], [17, 44.6]]], ['coil_label', [[16.6, 28.9, 0.2], [24.4, 28.9, 0.2], [24.4, 29.5, 0.2], [16.6, 29.5, 0.2]]], ['coil_label', [[16.6, 29.7, 0.2], [17.2, 29.7, 0.2], [17.2, 38.6, 0.2], [16.6, 38.6, 0.2]]]],
        sheet: [[-22.7, -63.8], [-8.4, -63.8], [-8.4, -57], [-7, -55.5], [-0.4, -55.5], [1.2, -57], [1.2, -63.5], [23.3, -63.5], [23.3, -57], [27.1, -54.8], [27.2, -45.2], [28.4, -44.3], [31.6, -44.3], [31.6, -21.6], [27.6, -20.6], [27.6, 8.6], [26.1, 9.4], [26.1, 14.6], [-16.8, 14.6], [-20.3, 10.2], [-23.1, 3.4], [-24.2, -3], [-23.2, -11.3], [-22.7, -20]],
      },
    },
    lid: { plain: true, films: [[14, 62, 32, 24, 2], [1, -16, 60, 72, 3], [0, -68, 60, 18, 2]], leads: [], hooks: [] },
    battery: { ...I.battery, outline: [[-32.8, -55.8], [28.2, -55.8], [28.2, 15.2], [-32.8, 15.2]], belly: [-2, -20], guard: [-2.4, 15.9, 0, 46] },
    cameras: [
      { ...I.cameras[0], x: -24.4, y: Y + 0.2, w: 18.4, h: 18.4, lensR: 7.2 }, { ...I.cameras[1], x: X, y: Y + S, h: 10 },
      { ...I.cameras[2], x: -12.6, y: 32.2, w: 37, h: 13.4, fold: [-12.4, -0.7, 7, 10] }, { ...I.cameras[3], x: -7.5, y: Y, w: 11.2, h: 11.2, z: [-2.4, 1.9] },
    ],
    cameraPlate: { ...I.cameraPlate, outline: [[-34.4, 23.9], [7.3, 23.9], [7.3, 39.8], [5.2, 40.7], [4.2, 40.2], [1, 40.2], [-0.8, 41.6], [-0.9, 56.8], [-13.9, 56.8], [-14.3, 60.4], [-18.4, 61.2], [-18.4, 74.8], [-31.4, 74.8], [-31.4, 67.4, 1.2], [-34.4, 67.4, 1.2], [-34.4, 40.4], [-35.4, 39.4], [-35.4, 29.4], [-34.4, 28.6]], field: [-10, 24.65, 6, 0.4] },
    speakers: [
      { // the whole upper cover: ear speaker under a steel plate, open over the lamp, the laser and the connector of the cover itself
        slot: 'earpiece', outline: [[-1, 60.5, 0.8], [7, 60.5, 0.8], [8, 59.6, 0.8], [26.4, 59.6], [26.6, 64.6], [28.4, 66.4], [30.4, 66.2, 0.8], [30.4, 64, 0.8], [29.6, 63, 0.8], [29.6, 59.1], [34.2, 59.1], [34.8, 73], [34, 75], [32.4, 77.4], [30.6, 78.1], [-26.3, 78.1, 0.8], [-26.3, 76, 0.8], [-24.6, 74.3], [-16.4, 74], [-4.6, 73.9], [-4.6, 67], [-1, 66.4, 0.8]],
        z: [2, 2.62], mouth: [12.6, 77.9, 6, 0.8], window: [24.9, 71.1, 3.4, 3.4, 'sticker_black'], deep: [[18.6, 69.6, 20, 11, -2.3]], contacts: [], print: 'NA23 A32', label: [1.7, 66, 3.6, 3.6],
        steel: { plates: [[[9.6, 63.4], [25.3, 63.4], [25.8, 66.8], [28, 68.6], [31, 68.7], [31, 73.4], [28.6, 75], [10.7, 75], [8.6, 73.4], [8.6, 69.2], [9.8, 67]]], holes: [[24.9, 71.1, 5.6, 5.6]] },
        aerials: { boxes: [[-1.6, 72, 0.9, 5], [2, 71, 6, 0.9], [33, 70, 0.9, 5], [-17.6, 76, 6, 0.8]], rings: [[-5.6, 76.4], [26.8, 76.6], [9.4, 61.4]], polys: [] },
      },
      { // the whole lower cover: speaker box on the right under a steel plate
        ...I.speakers[1], outline: [[-34.8, -73.2], [-32.4, -76], [-9.8, -76, 1], [-8.8, -77.2, 1], [8.6, -77.4, 1], [9.8, -78.7, 1], [25.4, -78.7, 1], [28.5, -76.6, 1], [28.5, -57.7], [-34.8, -57.7]], window: [17.8, -71.2, 13, 7.4, null], print: 'NA23 A32', label: [-3.9, -66.4, 4.2, 4.2],
        steel: { plates: [[[10.2, -76], [25, -76], [25.4, -66.1], [4.8, -66.1], [4.8, -70.9], [10.2, -71.2]]], holes: [[16, -71, 1.2, 1.2], [19.5, -71, 1.4, 1.4]] },
        aerials: { boxes: [[3.4, -72.2, 4, 0.9], [27.4, -72, 0.9, 3.4]], rings: [[1.3, -69.6], [-23.1, -70.1], [26, -63.8], [-32.2, -69.5]], polys: [] },
      },
    ],
    motor: { print: 'H23 M1', x: 6.7, y: -62.2, w: 5.8, h: 6, z: [-2.43, -0.6], face: 0.88 },
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: -15.1, y: -61.9, n: 62, z: 0.05 }, { joint: 'antenna_low', x: -25.8, y: -63.8, n: 20, a: 90, z: 0.05 }],
      board: {
        ...I.portFlex.board, seed: 92, holes: PORT.map(([x, y]) => ({ x, y, r: 0.75 })),
        faces: { front: { density: 0.62, keep: [[-5, -78, 5.2, -72.6]], chips: [
          { id: 'tuner', x: -19.6, y: -68.5, w: 3, h: 3.9, t: 0.6, print: 'WPR5936' }, { id: 'mic', x: -7.7, y: -74.1, w: 2.6, h: 3.4, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: -26.6, y: -74.1, w: 1.4, h: 1.9, t: 0.5, print: 'PM946' }, { id: 'switch', x: -21.7, y: -74.1, w: 2.1, h: 2, t: 0.5, print: 'PM616' }, { id: 'motor_driver', x: -16.1, y: -74, w: 1.5, h: 1.9, t: 0.5, print: 'DPS657' },
          { id: 'guard', x: -30.4, y: -67.5, w: 1.7, h: 1.5, t: 0.45, print: 'AMP537' }, { id: 'guard2', x: -28.6, y: -71.4, w: 1.2, h: 1.2, t: 0.45, print: 'AMP537' }, { id: 'aerial', x: -29.8, y: -63.6, w: 1.2, h: 1.8, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'aerial2', x: -15.8, y: -69.3, w: 1.8, h: 1.1, t: 0.7, finish: 'contact_gold', dot: false },
          ...[[-27.2, -77.3], [-19.6, -77.3], [-15.8, -77.3], [-11.6, -75.4]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 3, h: 1.1, t: 1.1, finish: 'contact_gold', dot: false })),
        ], coils: [[-10, -66], [-8, -66], [-5.9, -65.6], [3.1, -69.1], [-4.6, -63]].map(([x, y]) => ({ x, y, w: 1.1, h: 2 })) } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12.8, pts: [[-2.8, 16.2, 2.4], [-2.8, 13.8, F], [-2.4, 8, F], [-2, -1, F], [-2.8, -10, F], [-5.4, -20, F], [-9, -30, F], [-12.4, -40, F], [-14.6, -49.5, F], [-15.1, -57, F]], marks: [[-2.4, 7, 7, 7, F + 0.08, 'MAIN \u25b2'], [-2.3, -6, 5, 9, F + 0.08], [-14.5, -49.5, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 5.4, pts: [[-20.2, 16.2, 2.35], [-20.2, 12.4, F], [-22, 6, F], [-25.2, -1, F], [-26.8, -9, F], [-26.8, -30, F], [-26.3, -50, F], [-25.8, -57, F]], marks: [[-26.8, -27, 4.4, 30, F + 0.05]] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 12.4, to: 53.2, at: [17.2, 37.2, 49.2] }], penCoil: { ...I.penCoil, x: 31.9, y: 14, h: 22.6 },
    waves: [{ ...I.waves[0], x: -35.2, y: -25.8 }, { ...I.waves[1], x: 34.3, y: 45.9 }],
    cables: [
      { ...plug('screen'), pts: [...plug('screen').pts.slice(0, 5), [17.8, -34, F], [19.4, -18, F], [19.4, -9, F], [15.6, 2.6, F], [11.8, 11, F], [11.3, 16, 2.5]] }, { joint: 'port', from: 'port_cable', w: 12.8, pts: [[-2.8, 16, 2.42], [-2.8, 17.6, 2.1]] }, { joint: 'port_low', from: 'port_cable', w: 12.8, pts: [[-15.1, -57.2, F - 0.05], [-15.1, -58.3, 1.8], [-15.1, -59.6, 1.4]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[-20.2, 16, 2.36], [-20.2, 17.4, 2.1]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4.4, pts: [[-25.8, -57.2, F - 0.05], [-25.8, -58.3, 1.8], [-25.8, -60.6, 1.3]] },
      { joint: 'battery', w: 2.4, pts: [[26, 13.4, 1.6], [25, 15.2, 1.95], [23, 17.2, 2.1], [21.6, 19.4, 2.1], [20.8, 21.4, 2.02]] }, { joint: 'coil', w: 3.6, pts: [[10.5, 31.8, 3.04], [10.45, 33.8, 2.8], [10.4, 35.8, 2.2]] }, { joint: 'locator', from: 'coil', w: 3, pts: [[15.6, 43.9, 3.02], [13.4, 43.9, 2.9], [11.6, 43.9, 2.3]] },
      moved('digitizer', 0, 0.8), { joint: 'stylus', from: 'stylus_coil', w: 3, pts: [[30.4, 24.8, 2.82], [30, 27, 2.5], [29.7, 29.2, 2.1]] },
      { joint: 'wave_left', from: 'wave_left', w: 3, pts: [[-34.1, -13, 1.3], [-33.1, -11.2, 1.9], [-32.3, -6, F], [-32, 0, F], [-29.4, 7, F], [-26.4, 12.6, F], [-25.4, 16, 2.35], [-25.3, 17.8, 2.1]] }, { joint: 'wave_right', from: 'wave_right', w: 3, pts: [[32.8, 37.6, 1.5], [31, 37.6, 1.9], [29, 37.6, 2.05]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-36.2, 19.6, -0.6], [-34.4, 19.7, -1.3], [-30, 20, -1.8]] }, { joint: 'earpiece', w: 2.6, pts: [[30, 63.8, 2.1], [28.8, 62.4, 2.15], [28, 60.4, 2.1]] },
      { joint: 'front_camera', w: 4, pts: [[0.2, 69.4, 1], [0.9, 67.4, 1.6], [2.2, 65.2, 2.05]] },
      { joint: 'camera_main', w: 5, pts: [[-15.6, 57.6, -2.2], [-11, 59.5, -2.1], [-6, 59.5, -2.1]] }, { joint: 'camera_zoom', from: 'rear_camera', w: 7, pts: [[-2.1, 25.6, -2.2], [-2.1, 22.4, -2.1]] }, { joint: 'camera_tele', w: 5, pts: [[-2.2, 52.1, -2.1], [0.4, 52.1, -2.1]] }, { joint: 'camera_wide', w: 4, pts: [[-19.4, 68.4, -0.6], [-17.2, 69, -0.4]] },
    ],
    covers: [],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.78, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.5, 2.6, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.78, { under: 0.7 }), ...screws('wave_left', 'wave_left', [[-35.2, -9.2], [-35.2, -42.4]], 3.5, 2),
      { ...I.screws.find((s) => s.id === 'board'), x: -32.4, y: 64.3 }, ...screws('port', 'port', PORT, 3.5, 0.05, { post: false, mm: 2.2 }),
    ],
    screen: { ...I.screen, driver: { x: -17.4, y: -63, w: 13.8, h: 6.8 } },
    order: { // the cameras leave the phone on the main board; the motor lies under the lower cover
      parts: { ...I.order.parts, sensor_cover: undefined, board_cover: undefined, earpiece: { under: open }, vibration_motor: { under: low, bond: ['tape', 1] }, board: { under: deep }, front_camera: { under: deep } },
      joints: { ...Object.fromEntries(Object.entries(I.order.joints).filter(([k]) => k !== 'camera_depth')), front_camera: deep, earpiece: open },
    },
  },

  board: {
    ...B, seed: 91,
    outline: [...BOTTOM.slice(0, -1), [24.4, 17], [24.6, 19.9], [26.2, 20.4], [28.3, 20.6], [28.3, 26.6], [33.2, 27.3], [34.6, 28.8], [34.6, 31.4], [33.3, 32.6], [30.8, 35.3], [30.5, 39.9], [31.7, 42], [31.7, 47.8], [30.5, 48.8], [30.5, 53.7], [31.8, 55.3], [31.8, 58], [30, 59], [29.8, 61.7], [7.8, 61.8], [7.1, 64.9], [-0.9, 65.3], [-2.2, 66], [-2.4, 68.3], [-4.8, 68.6], [-4.8, 78.2], [-18.4, 78.2], [-18.3, 61.8], [-14.2, 61.2], [-13, 60.2], [-12.8, 57.2], ...INNER],
    stack: { ...B.stack, outline: [...BOTTOM, [25.4, 19.4], [27.2, 21.2], [27.6, 27.2], [31.6, 28], [31.6, 33.6], [29.9, 34.2], [29.9, 40.4], [30.9, 41.2], [30.9, 48], [30, 49], [29.9, 54.2], [31.3, 54.8], [31.3, 58.4], [29.8, 61.5], [7.4, 61.6], [6.9, 64.7], [-2.4, 65.2], [-2.6, 67.4], [-6, 67.4], [-6, 57.4], ...INNER] },
    holes: [{ x: COIL[1][0], y: COIL[1][1], r: 1.1 }, { x: EAR[1][0], y: EAR[1][1], r: 1.1, top: true }],
    sockets: [
      { joint: 'port', x: -2.8, y: 19.9, n: 62 }, { joint: 'screen', x: 11.3, y: 19.9, n: 62 }, { joint: 'antenna', x: -20.2, y: 20.1, n: 20, a: 90 }, { joint: 'wave_left', x: -25.3, y: 20.3, n: 10, a: 90 }, { joint: 'battery', x: 20.4, y: 23.4, n: 8, W: 2.4, pitch: 0.5 }, { joint: 'stylus', x: 29.7, y: 31.6, n: 10, a: 90 },
      { joint: 'coil', x: 10.4, y: 38.5, n: 20, a: 90 }, { joint: 'locator', x: 9.3, y: 43.9, n: 18 }, { joint: 'wave_right', x: 27.2, y: 37.6, n: 10, a: 90 }, { joint: 'digitizer', x: 21.5, y: 51.3, n: 46 }, { joint: 'earpiece', x: 27.8, y: 56.8, n: 20, a: 90 }, { joint: 'front_camera', x: 2.9, y: 62.8, n: 34 },
      { joint: 'camera_wide', side: 'inner', x: -11.8, y: 69, n: 34, z: 0.75 }, { joint: 'buttons_right', side: 'under', x: -26, y: 20, n: 8, a: 90 },
      { joint: 'camera_main', side: 'under', x: -0.6, y: 59.5, n: 36 }, { joint: 'camera_tele', side: 'under', x: 3.2, y: 52.1, n: 32, a: 90 }, { joint: 'camera_zoom', side: 'under', x: -2.1, y: 19.9, n: 44 },
    ],
    faces: {
      front: { // back side: radio under two stepped shields, laser and lamp at the top left, plugs all round
        density: 0.92, keep: [[-18.4, 74, -6, 78.2]],
        chips: [
          { id: 'front_end1', x: 12.5, y: 30.9, w: 7.4, h: 6.2, t: 0.75, print: 'MGW1232', finish: 'shield_can' }, { id: 'front_end2', x: 5.4, y: 51, w: 7.2, h: 6.2, t: 0.75, print: 'MGW1232', finish: 'shield_can' }, { id: 'front_end3', x: 21.8, y: 32.2, w: 5.4, h: 5.2, t: 0.75, print: 'FEM8245', finish: 'shield_can' }, { id: 'front_end4', x: 21.4, y: 43.8, w: 3.4, h: 5, t: 0.7, print: 'FEM5844', finish: 'shield_can' },
          { id: 'filter', x: 3.4, y: 56.6, w: 4, h: 2.8, t: 0.65, print: 'MGU298', finish: 'shield_can' }, { id: 'filter2', x: 18.6, y: 27.4, w: 3, h: 2, t: 0.6, finish: 'shield_can', dot: false }, { id: 'power1', x: 15.6, y: 44.6, w: 2.6, h: 2.6, t: 0.6, print: 'PM946' }, { id: 'power2', x: 17.6, y: 38.6, w: 1.8, h: 1.8, t: 0.5, print: 'AMP537' }, { id: 'power3', x: 14, y: 56, w: 2.4, h: 2.4, t: 0.6, print: 'DPS657' },
          { id: 'compass', x: 9, y: 55.8, w: 1.5, h: 1.5, t: 0.5, print: '6AXIS' }, { id: 'uwb', x: 13.6, y: 50.4, w: 3.4, h: 2.7, t: 0.7, print: 'TRX546', finish: 'shield_can' }, { id: 'gyro', x: 19.7, y: 57.8, w: 1.3, h: 1.7, t: 0.6, print: '6AXIS' }, { id: 'aerial_can', x: 21.7, y: 55.3, w: 2, h: 2.4, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'aerial_can2', x: 24, y: 55.1, w: 1.9, h: 1.4, t: 0.7, finish: 'contact_gold', dot: false },
          { id: 'switch', x: 19.4, y: 54.5, w: 1.3, h: 1.3, t: 0.5, print: 'PM616' }, { id: 'switch2', x: 18, y: 56.2, w: 1.1, h: 1.4, t: 0.5, print: 'AMP537' }, { id: 'side', x: 29.9, y: 47.2, w: 1.3, h: 1.3, t: 0.5, print: 'PM946' }, { id: 'aerial_can3', x: 30.2, y: 41.7, w: 1.9, h: 1.2, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'foot1', x: 33.2, y: 29.8, w: 1.4, h: 1.8, t: 0.55, print: 'DPS657' }, { id: 'foot2', x: 32, y: 32, w: 1.2, h: 1.2, t: 0.5, print: 'PM616' },
          { id: 'white', x: 12, y: 24, w: 2.5, h: 2.1, t: 0.7, finish: 'strip_white', dot: false }, { id: 'crystal', x: 24, y: 23.4, w: 1.4, h: 2, t: 0.6, print: 'AMP537' }, { id: 'guard', x: -10.8, y: 21.4, w: 1.2, h: 1.3, t: 0.5, print: 'PM946' },
          { id: 'mic_can', x: -14.3, y: 76.6, w: 3.5, h: 2.6, t: 0.8, finish: 'contact_gold', dot: false }, { id: 'light', x: -17, y: 71.8, w: 1.4, h: 1.4, t: 0.5, print: 'AMP537' }, { id: 'light2', x: -14.9, y: 71.2, w: 1.4, h: 2.2, t: 0.6, finish: 'strip_white', dot: false }, { id: 'aerial_can4', x: -12.9, y: 72.2, w: 1.7, h: 1.4, t: 0.7, finish: 'contact_gold', dot: false },
          { id: 'laser', x: -8, y: 68.7, w: 5.8, h: 8.8, t: 1.7, finish: 'port_insert', dot: false }, { id: 'laser_eye1', x: -7.7, y: 71.2, w: 1.4, h: 1.2, t: 0.05, lift: 1.7, finish: 'sensor_window', dot: false, balls: false }, { id: 'laser_eye2', x: -7.7, y: 67, w: 1.4, h: 1.2, t: 0.05, lift: 1.7, finish: 'sensor_window', dot: false, balls: false },
          { id: 'lamp', x: -8, y: 59.6, w: 5.6, h: 4.4, t: 1.3, finish: 'flash_lens', dot: false, balls: false }, { id: 'foot', x: -3.4, y: 62.3, w: 2.8, h: 2.4, t: 0.4, finish: 'shield_can', dot: false },
          ...[[-3.3, 65, 1.3, 0.9], [19.8, 60.5, 2.1, 1], [23, 60.5, 2.1, 1]].map(([x, y, w, h], i) => ({ id: `spring${i}`, x, y, w, h, t: 0.9, finish: 'contact_gold', dot: false })),
        ],
        coils: [...[41, 39.4, 37.8, 36.2].map((y) => ({ x: 8.5, y, w: 0.7, h: 1.1 })), { x: 12.5, y: 47.1, w: 0.8, h: 1 }, { x: 12.4, y: 37.4, w: 0.7, h: 1 }, { x: -15.8, y: 66, w: 0.8, h: 1.2 }],
        cans: [
          can({ id: 'radio', t: 1.1, pits: [[2.7, 10.4], [1.9, 7.4], [2.7, 4.5], [-1.1, 3.6], [-3.5, 2.7], [0.8, 2.7]] }, [[8.8, 25.8], [22.1, 25.8], [22.9, 25], [26.4, 25], [27.1, 25.8], [27.1, 34], [24.8, 35.4], [24.7, 39.6], [26.3, 40.4], [28.8, 41.2], [28.8, 48.3], [13.1, 48.3], [13.1, 35], [8.2, 34.4], [8.2, 26.6]]),
          can({ id: 'radio2', t: 1.1, pits: [[2.1, 3.7], [3, 2], [2.1, -0.2]] }, [[4.6, 46.5], [10.9, 46.5], [11.7, 48.4], [11.8, 53], [15.6, 53], [16.9, 54.4], [16.9, 57.8], [15.8, 60.6], [12.2, 60.6], [11.6, 58.7], [7.6, 58.8], [6.7, 59.8], [0.3, 59.8], [0.3, 47.4], [4, 47.3]]),
        ],
      },
      inner: { // between the two boards, upper side
        density: 0.78,
        chips: [
          { id: 'wifi', x: 7.3, y: 52.4, w: 7.4, h: 7.6, t: 0.62, print: 'STC1A3' }, { id: 'pen', x: 23.4, y: 55, w: 4.8, h: 5, t: 0.6, print: 'DSP843' }, { id: 'nfc', x: 17.8, y: 53.8, w: 4.4, h: 3.6, t: 0.6, print: 'NFC210' }, { id: 'radio_main', x: 23.2, y: 42.5, w: 5.4, h: 6.2, t: 0.62, print: 'TRX735' }, { id: 'radio_main2', x: 23.2, y: 34.6, w: 5.4, h: 6.2, t: 0.62, print: 'TRX735' },
          { id: 'gate1', x: 15.6, y: 43.2, w: 3.9, h: 2.9, t: 0.55, print: 'SPM981 A2' }, { id: 'gate2', x: 14.7, y: 39.4, w: 2, h: 2.6, t: 0.55, print: 'PM946' }, { id: 'gate3', x: 12.2, y: 36.7, w: 2.5, h: 2.5, t: 0.55, print: 'DPS657' }, { id: 'gate4', x: 11.1, y: 31.4, w: 3, h: 2.4, t: 0.55, print: 'PM946' }, { id: 'gate5', x: 11.1, y: 27.3, w: 2.2, h: 2.2, t: 0.5, print: 'AMP537' }, { id: 'gate6', x: 16.2, y: 24, w: 3.4, h: 2.7, t: 0.55, print: 'WPR5936' }, { id: 'gate7', x: 15.9, y: 35, w: 1.6, h: 1.6, t: 0.5, print: 'PM616' },
          { id: 'motion', x: -15, y: 64, w: 2.6, h: 3.4, t: 0.9, finish: 'shield_can', dot: false }, { id: 'pressure', x: -11.2, y: 64, w: 2.4, h: 2.3, t: 0.7, finish: 'shield_can', print: '6AXIS' }, { id: 'camera_power', x: -8.2, y: 63.2, w: 2.8, h: 2.8, t: 0.55, print: 'DPS657' }, ...[[-17.2, 76.8], [-7.4, 76.8], [-8.4, 72.4]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 1, h: 2, t: 0.9, finish: 'contact_gold', dot: false })),
        ],
        coils: [[16.4, 31.6], [12.6, 23.4], [20.4, 27], [23, 27], [22, 23.6], [14.2, 33.8], [11.8, 40.4], [18.2, 46.4], [20.8, 47.6]].map(([x, y]) => ({ x, y, w: 2, h: 1.6, t: 0.7 })),
      },
      radio: { // between the two boards, lower side (power supply), with a sea of small capacitors
        density: 0.95,
        chips: [
          { id: 'supply1', x: 20.9, y: 28.8, w: 5, h: 5.4, t: 0.6, print: 'PMX65Q' }, { id: 'supply2', x: 23.5, y: 50.2, w: 4.8, h: 4.6, t: 0.6, print: 'SPM981 A2' }, { id: 'supply3', x: 13.3, y: 29.2, w: 4.6, h: 4.2, t: 0.6, print: 'SPM981 A2' }, { id: 'buck1', x: 8.9, y: 54.8, w: 3.2, h: 3.4, t: 0.55, print: 'PM946' }, { id: 'buck2', x: 11, y: 47.8, w: 3.6, h: 3.6, t: 0.55, print: 'PM946' }, { id: 'buck3', x: 11.2, y: 38.1, w: 3.4, h: 3.6, t: 0.55, print: 'PM946' },
          { id: 'clock', x: 16.4, y: 54.2, w: 3.8, h: 3.7, t: 0.6, finish: 'shield_can', print: 'DSP843' }, { id: 'charge_gate', x: 14.3, y: 23.4, w: 3, h: 3.2, t: 0.55, print: 'DPS657' }, { id: 'guard', x: 11.3, y: 20.6, w: 2.8, h: 1.7, t: 0.5, print: 'PM616' }, { id: 'amp', x: 25.2, y: 55.8, w: 3.4, h: 2.2, t: 0.55, print: 'AMP537' }, { id: 'small', x: 5, y: 49, w: 1.5, h: 1.7, t: 0.5, print: 'AMP537' }, { id: 'sound', x: -22.5, y: 20.2, w: 3, h: 2.8, t: 0.55, print: 'DSP843' }, { id: 'camera_power', x: 1.9, y: 62, w: 2.6, h: 2.1, t: 0.55, print: 'DPS657' },
        ],
        coils: [...[[16.8, 26], [16.8, 28.4], [16.8, 30.8], [24.8, 27.4], [24.8, 29.8], [16.8, 33.2], [13.6, 33.4], [8.2, 42.6], [10.8, 42.4], [8.4, 45], [8, 50.6], [12.2, 52.2], [19.6, 50.4], [19.6, 53], [27.6, 49.4], [27.6, 51.8], [14, 47.2], [8.2, 36], [24.6, 24], [21.6, 23.8]].map(([x, y]) => ({ x, y, w: 1.9, h: 1.7, t: 0.75 })), { x: -25.6, y: 20.2, w: 1.7, h: 1.9 }, { x: -19.4, y: 20.6, w: 1.6, h: 1.4 }],
      },
      under: { // screen side: processor with the memory on top, storage above it, all under one shield
        density: 0.88,
        chips: [
          { id: 'processor', x: 20, y: 38.5, w: 13.9, h: 13.8, t: 0.36, print: 'QUORK SD8G2' }, { id: 'ram', slot: 'ram', x: 20, y: 38.7, w: 13.2, h: 12.8, t: 0.42, lift: 0.36 }, { id: 'storage', slot: 'storage', x: 21.3, y: 53.2, w: 13, h: 11, t: 0.72 }, { id: 'power', slot: 'power_chip', x: 21.8, y: 26.8, w: 4, h: 4.4, t: 0.6, print: 'SPM981 A2' }, { id: 'charge', slot: 'charge_chip', x: 18.2, y: 22.6, w: 2.2, h: 3.4, t: 0.55, print: 'SCP77 2003' },
          { id: 'radio_fast', x: 12, y: 22, w: 4.4, h: 4.6, t: 0.6, print: 'TRX546' }, { id: 'gate1', x: 10.6, y: 47.6, w: 3.3, h: 3.3, t: 0.55, print: 'PM946' }, { id: 'gate2', x: 11.4, y: 52.4, w: 1.8, h: 1.8, t: 0.5, print: 'DPS657' }, { id: 'gate3', x: 10.4, y: 35, w: 1.7, h: 2, t: 0.5, print: 'AMP537' }, { id: 'gate4', x: 11, y: 28.3, w: 2, h: 2.2, t: 0.5, print: 'PM616' }, { id: 'amp', x: 11.8, y: 57.6, w: 1.7, h: 2.8, t: 0.5, print: 'AMP537' },
          { id: 'near', x: 0.4, y: 63.2, w: 4.8, h: 2.2, t: 0.8, finish: 'sensor_window', dot: false, balls: false }, ...[-25, -23.2, -21.4, -19.4].map((x, i) => ({ id: `spring${i}`, x: x + 1.6, y: 18.3, w: 1, h: 1.9, t: 0.9, finish: 'contact_gold', dot: false })), { id: 'spring4', x: 30, y: 57.1, w: 1.2, h: 1.9, t: 0.8, finish: 'contact_gold', dot: false }, { id: 'spring5', x: 30.2, y: 30.2, w: 1.6, h: 2, t: 0.6, finish: 'contact_gold', dot: false },
        ],
        coils: [{ x: 25.6, y: 24.6, w: 1.4, h: 1.8, t: 0.7 }, { x: 24.4, y: 30.2, w: 1.8, h: 1.4, t: 0.7 }, { x: 14.6, y: 26.2, w: 1.6, h: 1.8, t: 0.7 }, { x: 15.6, y: 47.2, w: 1.6, h: 1, t: 0.6 }],
        cans: [can({ id: 'shield', slot: 'board_shield', t: 0.95, pits: [[-5, 9], [6, -8]] }, [[9.2, 18.8], [22.8, 18.8], [24.6, 20.6], [26.4, 22.4], [26.6, 28.4], [28.6, 29.4], [28.6, 59.6], [9.2, 59.6]], true)],
      },
    },
    wetSpots: [[-2.8, 22.2, 6, 0.4], [16.6, 23.4, 1.2, 1], [27, 32.8, 0.8, 1.4]], short: { side: 'front', x: 25.4, y: 49 }, scrape: [-15.6, 68, 80, 2.4],
  },
};
