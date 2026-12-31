// Samwich Milkyway 24 Ultra (names.companies.samwich.devices.milkyway24ultra): the Milkyway 23 Ultra with a titanium frame, a flat screen and a new main board that is wider and lower,
// with all four camera plugs along its left edge. The charging cable and the lower aerial cable run over the other cables.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as older } from './milkyway23ultra.js';
import { spec as small } from './milkyway24.js';
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const F = 2.7, OVER = 2.95, I = older.inside, B = older.board, C = older.camera, X = -25.3, Y = 48.6; // OVER: height of the two cables that cross others
const COIL = [[26.6, 59.6], [1.7, 40.9], [0.3, 24.3], [34.2, 29.6]], EAR = [[-22.7, 75.2], [-10.4, 75.1], [7.6, 76], [30.9, 75.4], [6, 66.4]];
const LOWER = [[-33.3, -59.4], [-5, -58.6], [26.3, -58.9], [-32.6, -73.2], [7.8, -74.9], [27.7, -74.6]], PORT = [[-26.6, -68.8], [-6.9, -69.5], [7, -69.5]];
const plug = (joint, dx, dy) => { const c = I.cables.find((o) => o.joint === joint); return { ...c, pts: c.pts.map(([x, y, z]) => [x + dx, y + dy, z]) }; };
const gold = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), part = (id, x, y, w, h, print, t = 0.55) => ({ id, x, y, w, h, t, print }), steel = (o) => ({ ...o, finish: 'shield_can' });

export const spec = {
  ...older, id: 'milkyway24ultra', size: { w: 79, h: 162.3, d: 8.6 },
  front: { ...older.front, active: 1.9, curve: 0, cut: { ...older.front.cut, y: 75.6 } },
  back: { material: 'phone_milkyway24ultra_back', curve: 1.6 },
  camera: { ...C, y: Y, lenses: C.lenses.map((l, i) => ({ ...l, x: i < 3 ? X : -8.3, window: undefined })), extras: { flash: { x: -8.6, y: 9.2, r: 1.9, flat: true } } },
  sides: {
    ...older.sides, buttons: [{ name: 'button_volume', side: 'right', y: 39.7, len: 20.6, w: 2 }, { name: 'button_power', side: 'right', y: 14, len: 11.2, w: 2 }], pen: { ...older.sides.pen, x: -32.4 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [-17.6] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [7.9] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [15] }],
    bands: { top: [-9.4], left: [-67.2, 67.2], bottom: [-26, 26], right: [-67.2, 67.2] },
  },
  screenMaterial: 'phone_milkyway24ultra_screen', batteryMaterial: 'phone_milkyway24ultra_battery', boardMaterial: 'phone_milkyway24ultra_board',
  variants: older.variants.map((v, i) => ({ ...v, ram: { gb: 12, print: 'RIMECO LP5X 12GB' }, priceTimes: [1, 1.09, 1.28][i] })),
  colours: Object.fromEntries(Object.entries({ // back glass, titanium frame
    black: ['#2c2d2f', '#48474a', '#2e2e30'], grey: ['#9b9893', '#a19c94', '#7c7871'], violet: ['#4f4b63', '#6a6577', '#48445a'], yellow: ['#ecdcb0', '#cdbf9c', '#a5987a'],
    blue: ['#8b9cb4', '#8f9bab', '#6c7788'], green: ['#aebfae', '#a3aea0', '#7d887b'], orange: ['#d99a72', '#b88a6d', '#8d6750'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: '#141416', metal, band }])),

  inside: {
    ...I, plateHoles: [[0, 72.8, 9.4, 10.4], [17.4, -62.4, 14.6, 7.4], [32.8, 50.4, 1.8, 9, 0.6]], ribs: [[-2.4, -56.3, 58, 0.7, 3]],
    coil: {
      x: -4, y: 0, r: 21, bracket: {
        ...I.coil.bracket, filmMaterial: 'foil_slate', paperMaterial: 'graphite_sheet', tag: undefined, dots: undefined, cuts: [[8.5, 37.1, 6.6, 10.6]], paper: [[-22.4, -64.8], [-9.6, -64.8], [-9.6, -57], [-22.4, -57]],
        plates: [[[3.2, 21.7], [28.2, 21.7], [28.8, 27.4], [36, 27.4], [36, 34.4], [34.2, 36.1], [31.6, 36.3], [31.6, 60.9], [29.4, 60.9], [29.2, 61.7], [24.4, 61.7], [24.2, 58.7], [0, 58.7], [-0.8, 57.8], [-0.8, 39], [0.1, 38], [0.1, 28.8], [-1.7, 26.6], [-1.7, 22.6], [2.4, 22.3]]],
        films: [[[4, 22], [26.8, 22], [26.8, 25.9], [28.1, 27.9], [29.9, 28.5], [30, 34], [31, 35], [31, 53.5], [29.7, 54.2], [29.5, 57.2], [24.9, 57.2], [23.8, 58.3], [23.8, 68], [21.6, 70.5], [11.4, 70.5], [11.2, 60.3], [6, 57.6], [0.3, 57.4], [0.3, 45], [4.2, 44.8], [5.6, 43.1], [12.1, 43.1], [12.3, 28.3], [4.2, 28.3], [4, 35.5], [0.3, 35.5], [0.3, 28.4], [3, 27.2], [4, 25.4]]],
        labels: [['coil_label', [[18.8, 31.1, 1.2], [23.4, 31.1, 1.2], [23.4, 33.8, 1.2], [18.8, 33.8, 1.2]]]],
        sheet: [[-22.9, -65.3], [-9, -65.3], [-9, -57.6], [-7.5, -56.4], [-0.1, -56.4], [1.3, -58], [1.3, -63.2], [23.1, -63.2], [23.1, -57.8], [27, -55.7], [27.2, -43.6], [28.8, -42.8], [32.8, -42.8], [32.8, -20.6], [27.2, -19.8], [27.2, 20.4], [-8.4, 20.4], [-15.8, 14.5], [-22, 8], [-25.2, 2], [-25.6, -4], [-24.4, -12], [-22.9, -22]],
      },
    },
    lid: { ...I.lid, films: [[14, 61, 32, 24, 2], [1, -14, 60, 68, 3], [0, -67, 60, 18, 2]] },
    battery: { ...I.battery, outline: [[-33.6, -55.4], [27.9, -55.4], [27.9, 18.6], [-33.6, 18.6]], belly: [-2, -18], guard: [-2.4, 19.2, 0, 46] },
    cameras: [
      { ...I.cameras[0], x: -25, y: Y, w: 18.4, h: 18.6, lensR: 7.2 }, { ...I.cameras[1], x: X, y: 67.2, w: 10.4, h: 10 },
      { ...I.cameras[2], x: -17.4, y: 30.2, w: 28.8, h: 14.8, fold: [-7.9, -0.2, 11, 11] }, { ...I.cameras[3], x: -8.3, y: Y, w: 11.2, h: 11.2 },
    ],
    cameraPlate: { ...I.cameraPlate, outline: [[-32.6, 20.8], [-14.6, 20.8], [-13.8, 21.9], [-2.4, 21.9], [-1.6, 23], [-1.6, 55.2], [-14.6, 55.2], [-14.9, 59.6], [-19.6, 60.4], [-19.6, 73.4], [-31.7, 73.4], [-31.7, 66.4, 1.2], [-35, 65.4, 1.2], [-35, 40], [-36, 39], [-36, 26], [-33.4, 25]], field: [-26, 21.6, 6, 0.4] },
    frontCamera: { ...I.frontCamera, y: 72.8, modules: [{ ...I.frontCamera.modules[0], y: 75.6 }] },
    speakers: [
      { // the whole upper cover, open over the lamp and the laser
        ...I.speakers[0], outline: [[-1.9, 59.2, 0.8], [11.2, 59.2, 0.8], [11.4, 60.9, 0.8], [16, 60.9, 0.8], [16.2, 58.8, 0.8], [24.4, 58.8, 0.8], [24.8, 56.4, 0.8], [33, 56.4, 0.8], [33.1, 61.8, 0.8], [35.4, 63.2], [35.4, 72.9], [33, 74, 0.8], [32.8, 76], [29.6, 77.6], [27.6, 77.9], [-26.7, 77.9, 0.8], [-26.7, 75.6, 0.8], [-24.9, 73.5], [-12.6, 73.2], [-4.4, 72.6], [-4.3, 66.3], [-1.3, 66.2, 0.8]],
        mouth: [12.6, 77.7, 6, 0.8], window: [24.7, 70.1, 3.4, 3.4, 'sticker_black'], deep: [[18.4, 69, 20, 11, -2.3]], label: [2.3, 71.9, 4, 4], through: [[-15, 76, 4.4, 1.8]],
        steel: { plates: [[[8, 62.2], [15, 62.2], [17.4, 63.4], [18.6, 64.6], [23.3, 64.6], [25.5, 63.2], [31, 62.9], [31, 71.8], [28.1, 74], [10.3, 74], [8.4, 73], [8.4, 66]]], holes: [[24.7, 70.1, 5.6, 5.6], [17.6, 68, 1.6, 3.2]] },
        aerials: { boxes: [[-1.4, 70, 0.9, 5], [2, 62.6, 6, 0.9], [33.2, 68, 0.9, 5], [-17.6, 74.2, 5, 0.7]], rings: [[-5.8, 76.4], [33, 71.9], [33.4, 64.8]], polys: [] },
      },
      { // the whole lower cover: speaker box on the right under a steel plate
        ...I.speakers[1], outline: [[-34.9, -72.4], [-32.4, -75.6], [-9.8, -75.6, 1], [-8.8, -76.4, 1], [10, -76.4, 1], [10.8, -77.8, 1], [24.7, -77.8, 1], [26, -76], [29.4, -75.6, 1], [29.2, -57.2], [-34.9, -57.2]], mouth: [17.6, -78.2, 11, 0.9], label: [-28.6, -64, 4.2, 4.2],
        window: [17.8, -70.4, 13, 7.4, null], steel: { plates: [[[4.4, -72.3], [9, -72.4], [10.6, -75.2], [25.6, -75.2], [25.6, -61.4], [23.8, -58], [23, -63.3], [2.4, -63.3], [1, -58.2], [-2.4, -58.2], [-2.4, -61], [2.9, -65], [4.4, -66.6]]], holes: [[13.4, -65, 14, 0.4]] },
        aerials: { boxes: [[-8.6, -62, 0.8, 5], [-21, -66.6, 10, 0.8], [27.2, -70, 0.9, 3.4]], rings: [[-12.4, -68.8], [0.9, -68.8], [27.6, -62.4], [-32.8, -68.2]], polys: [] },
      },
    ],
    motor: { ...I.motor, y: -61.8 },
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: -15.4, y: -60.9, n: 62, z: 0.05 }, { joint: 'antenna_low', x: -26.5, y: -62.9, n: 20, a: 90, z: 0.05 }],
      board: {
        ...I.portFlex.board, seed: 98, holes: PORT.map(([x, y]) => ({ x, y, r: 0.75 })),
        outline: [[-35.5, -70.6], [-34.8, -71.5], [-32.1, -71.7], [-31.4, -72.7], [-31, -75.9], [-30, -77.4], [-13.9, -77.4], [-13.6, -75.9], [7.2, -75.9], [8.7, -74.3], [8.7, -67.7], [8.1, -67], [4.3, -66.7], [3.3, -65.6], [-2.9, -65.2], [-3, -59.9], [-5, -59.8], [-5.9, -58.8], [-6.4, -56.8], [-32.3, -56.8], [-32.6, -60.2], [-34.8, -60.6], [-35.5, -61.1]],
        faces: { front: { density: 0.62, keep: [[-5, -77, 5.2, -71.6], [-35.4, -71, -33.4, -61]], chips: [
          { ...part('tuner', -19.8, -67.9, 3.2, 3.8, 'WPR5936'), t: 0.6 }, gold('mic', -7.9, -73.4, 2.6, 3.4, 1), part('gate', -27, -74.1, 1.6, 1.7, 'PM946'), part('switch', -22, -73.6, 1.9, 1.9, 'PM616'), part('motor_driver', -12.3, -71.4, 1.4, 1.7, 'DPS657'), part('guard', -31.1, -66.4, 1.6, 1.3, 'AMP537'), part('guard2', -28.9, -71.5, 1.2, 1.2, 'AMP537'),
          gold('aerial', -30.4, -62.9, 1.2, 1.8), gold('aerial2', -16, -69.1, 1.8, 1.1), ...[[-27.7, -76.6], [-20, -76.6], [-16.2, -76.6], [-11.7, -75]].map(([x, y], i) => gold(`spring${i}`, x, y, 3, 1.1, 1.1)),
        ], coils: [[-10.2, -65.3], [-8.1, -65.3], [-6, -64.9], [-4, -64.9], [3.1, -68.4], [-15.2, -65.8], [-15.2, -64.8]].map(([x, y], i) => ({ x, y, w: i > 4 ? 1.2 : 1.1, h: i > 4 ? 0.6 : 2 })) } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12.8, pts: [[11.5, 26.2, 2.7], [11.5, 24.4, OVER], [10.8, 19, OVER], [7.4, 10, OVER], [2.6, 1, OVER - 0.05], [-1.6, -8, F], [-6.2, -20, F], [-10.6, -32, F], [-13.8, -43, F], [-15.2, -51, F], [-15.4, -56.4, F]], marks: [[8.2, 12.4, 7, 7, OVER + 0.08, 'MAIN \u25b2'], [-3.6, -13, 5, 9, F + 0.08], [-14.8, -48.5, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 5.4, pts: [[-1.6, 31.2, 2.7], [-3, 31.2, OVER], [-5.6, 31, OVER], [-8.6, 29.6, OVER], [-11, 26.2, OVER], [-13.4, 22.8, OVER], [-17, 19.4, OVER], [-20.8, 15.6, OVER], [-24, 11, OVER], [-26.4, 5, F + 0.1], [-27.4, -2, F], [-27.4, -14, F], [-27, -36, F], [-26.6, -50, F], [-26.5, -56.4, F]], marks: [[-27.3, -20, 4.4, 24, F + 0.05]] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 9, to: 50.6, at: [14, 33.6, 45.6] }], penCoil: { ...I.penCoil, x: 32.9, y: 13.8 },
    waves: [{ ...I.waves[0], x: -35.6, y: -24.8 }, { ...I.waves[1], x: 34.5, y: 49.5 }],
    cables: [
      { ...plug('screen', 0, 0), pts: [...plug('screen', 0, 0.5).pts.slice(0, 5), [17.8, -34, F], [19.2, -18, F], [19.2, -6, F], [17.2, 6, F], [15.4, 15, F], [15.2, 20.2, 2.5]] }, { joint: 'port', from: 'port_cable', w: 12.8, pts: [[11.5, 26, 2.7], [11.5, 27.6, 2.1]] }, { joint: 'port_low', from: 'port_cable', w: 12.8, pts: [[-15.4, -56.6, F - 0.05], [-15.4, -57.6, 1.8], [-15.4, -58.7, 1.4]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[-1.8, 31.2, 2.7], [-0.4, 31.2, 2.1]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4.4, pts: [[-26.5, -56.6, F - 0.05], [-26.5, -57.6, 1.8], [-26.5, -59.7, 1.3]] },
      { joint: 'battery', w: 2.4, pts: [[26.2, 16.8, 1.6], [26, 19, 1.95], [25.6, 22, 2.1], [25, 25, 2.1], [24.6, 27.6, 2.02]] }, { joint: 'coil', w: 3.6, pts: [[7.9, 30.6, 3.04], [7.85, 32.6, 2.8], [7.8, 34.6, 2.2]] },
      plug('digitizer', 0, -1.1), { joint: 'stylus', from: 'stylus_coil', w: 3, pts: [[32.2, 24.8, 2.82], [31.4, 28, 2.5], [30.4, 31, 2.2], [30, 33.2, 2.05]] },
      { joint: 'wave_left', from: 'wave_left', w: 2.6, pts: [[-34.5, -12, 1.3], [-33.5, -10.2, 1.9], [-32.5, -5, F], [-31.4, 4, F], [-27.6, 12, F], [-21.5, 17, F], [-13, 19, F], [-4, 19.2, F], [2.2, 19.4, F - 0.1], [5, 20.4, 2.4], [6.1, 22.2, 2.1]] }, { joint: 'wave_right', from: 'wave_right', w: 3, pts: [[33, 41.2, 1.5], [31.2, 41.2, 1.9], [29.2, 41.2, 2.05]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-36.4, 20, -0.6], [-34, 19.8, -1.3], [-28, 19.6, -1.8], [-10, 19.6, -1.9], [-2, 20, -1.9], [1.4, 21.8, -1.9], [4, 24, -1.85]] }, { joint: 'earpiece', w: 2.6, pts: [[31.4, 57, 2.1], [30.2, 55.6, 2.15], [28, 55, 2.1]] },
      { joint: 'front_camera', w: 4, pts: [[0.2, 68.8, 1], [0.9, 66.4, 1.6], [2.2, 63.6, 2.05]] },
      { joint: 'camera_main', w: 5, pts: [[-15.7, 56.4, -2.2], [-9, 57.4, -2.1], [-2.2, 57.4, -2.1]] }, { joint: 'camera_zoom', from: 'rear_camera', w: 7, pts: [[-3, 32, -2.2], [-0.6, 32, -2.1]] }, { joint: 'camera_tele', w: 5, pts: [[-2.6, 48, -2.1], [-0.4, 48, -2.1]] }, { joint: 'camera_wide', w: 4, pts: [[-20, 67.2, -0.6], [-18.6, 67.4, -0.4]] },
    ],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.78, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.5, 2.6, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.78, { under: 0.7 }), ...screws('wave_left', 'wave_left', [[-35.6, -8.2], [-35.6, -41.4]], 3.5, 2),
      { ...I.screws.find((s) => s.id === 'board'), x: -32.9, y: 62.4 }, { ...I.screws.find((s) => s.id === 'board'), x: -33.9, y: 27.6, mm: 3.5 }, ...screws('port', 'port', PORT, 3.5, 0.05, { post: false, mm: 2.2 }),
    ],
    screen: { ...I.screen, driver: { ...I.screen.driver, y: -62.4 }, sensor: { ...I.screen.sensor, y: 74.8 } },
    order: { // the charging cable lies over the screen plug, the lower aerial cable over the left fast-radio aerial's cable
      parts: { ...I.order.parts, wave_left: { under: ['back_glass', 'coil', 'antenna_cable'] } },
      joints: { ...Object.fromEntries(Object.entries(I.order.joints).filter(([k]) => k !== 'locator')), screen: ['back_glass', 'coil', 'port_cable'] },
    },
  },

  board: {
    ...B, seed: 97,
    outline: [[3, 21.4], [28.4, 21.4], [28.4, 31.2], [33.5, 31.2], [35.6, 31.8], [36, 35.8], [33.4, 36.4], [31, 37], [30.4, 38.4], [30.4, 57.8], [21.6, 57.8], [20.2, 60.6], [8.2, 60.7], [6.5, 64.4], [-3.4, 64.6], [-3.4, 67], [-5.6, 67.2], [-5.6, 77.4], [-8.6, 77.4], [-8.8, 74.8], [-9.4, 73.7], [-10.5, 73.2], [-11.7, 73.7], [-12.3, 74.8], [-12.5, 77.4], [-19.4, 77.4], [-19.4, 60.2], [-18.6, 59.3], [-14.6, 59.2], [-13.7, 58.4], [-13.7, 55.3], [-1.3, 55.3], [-1.3, 39], [-2.3, 38], [-2.3, 28.6], [-1, 27.3], [0.6, 27.2], [1.8, 26], [2, 23.2]],
    stack: { ...B.stack, outline: [[3.2, 21.6], [28.2, 21.6], [28.2, 31.6], [29.9, 38.6], [29.9, 54], [27.4, 57], [21.4, 57.2], [19, 60.3], [-1, 60.4], [-1, 38.8], [-2, 37.8], [-2, 28.9], [-0.8, 27.6], [0.8, 27.5], [2.1, 26.2], [2.3, 23.6]] },
    holes: [{ x: 1.7, y: 40.9, r: 1.1 }],
    sockets: [
      { joint: 'port', x: 11.5, y: 30, n: 62 }, { joint: 'screen', x: 15.2, y: 23.9, n: 62 }, { joint: 'antenna', x: 1.2, y: 31.2, n: 20, a: 90 }, { joint: 'wave_left', x: 6.1, y: 24.2, n: 10 }, { joint: 'battery', x: 24.5, y: 29.7, n: 8, W: 2.4, pitch: 0.5 }, { joint: 'stylus', x: 29.9, y: 35.2, n: 10 },
      { joint: 'coil', x: 7.8, y: 37.3, n: 20, a: 90 }, { joint: 'wave_right', x: 27.5, y: 41.2, n: 10, a: 90 }, { joint: 'digitizer', x: 21.8, y: 50.4, n: 46 }, { joint: 'earpiece', x: 25.6, y: 54.9, n: 20 }, { joint: 'front_camera', x: 2.2, y: 61.2, n: 34 },
      { joint: 'camera_wide', side: 'inner', x: -13.2, y: 67.4, n: 34, z: 0.75 }, { joint: 'buttons_right', side: 'under', x: 5.6, y: 24, n: 8 },
      { joint: 'camera_main', side: 'under', x: 3.3, y: 57.4, n: 36 }, { joint: 'camera_tele', side: 'under', x: 1, y: 48, n: 32, a: 90 }, { joint: 'camera_zoom', side: 'under', x: 0.8, y: 32.6, n: 44, a: 90 },
    ],
    faces: {
      front: { // back side: two big shields, plugs along the lower edge, lamp and laser at the top left
        density: 0.92, keep: [[-19.4, 73, -5.6, 77.4], [31.6, 31.2, 36, 36]],
        chips: [
          steel(part('front_end1', 4.8, 47.6, 7.4, 6.2, 'MGW1232', 0.75)), steel(part('front_end2', 4.4, 55, 7.2, 6, 'MGW1232', 0.75)), steel(part('filter', 13.5, 57.6, 3, 2.6, 'MGU298', 0.65)), part('power2', 9.9, 52.4, 1.8, 1.8, 'AMP537'),
          steel(part('front_end3', 15.4, 42.2, 5.6, 5.4, 'FEM8245', 0.75)), steel(part('front_end4', 22, 43.8, 3.6, 5.2, 'FEM5844', 0.75)), part('power1', 23.4, 36.6, 2.6, 2.6, 'PM946'), part('power3', 18.8, 36.4, 2.4, 2.4, 'DPS657'), steel(part('filter2', 14.2, 35.8, 4, 2.2, 'MGU298', 0.65)),
          steel(part('uwb', 13.9, 51.9, 3.6, 3.6, 'TRX546')), { id: 'white', x: 14.2, y: 48.6, w: 1.9, h: 1.9, t: 0.7, finish: 'strip_white', dot: false }, { id: 'pressure', x: 16.8, y: 55.4, w: 1.3, h: 1.4, t: 0.6, finish: 'paper_blue', dot: false }, steel(part('gyro', 19.8, 54.6, 2.4, 1.9, '6AXIS')), part('compass', 18, 58, 1.5, 1.5, '6AXIS'), gold('aerial_can', 20.4, 57, 0.9, 1.4),
          part('side', 29, 50.4, 1, 1.6, 'PM946'), { ...gold('code', 28.5, 47, 2.5, 2.5, 0.06), balls: false }, { ...gold('aerial_can2', 28.4, 38, 1.9, 1.3) }, part('foot1', 32.9, 34.2, 1.1, 1.6, 'DPS657'), part('foot2', 30.6, 32.4, 1.4, 0.8, 'PM616'),
          part('switch', 5.4, 42.2, 1.7, 1.5, 'AMP537'), { id: 'light_white', x: 3.9, y: 36.4, w: 2, h: 2.5, t: 0.7, finish: 'strip_white', dot: false }, { id: 'light_white_eye', x: 3.9, y: 36.9, w: 0.7, h: 0.7, t: 0.04, lift: 0.7, finish: 'sensor_window', dot: false, balls: false }, part('guard', 0.7, 37.4, 1.1, 1.1, 'PM946'),
          gold('mic_can', -15, 75.7, 3.4, 2.6, 0.8), part('light', -17.8, 71, 1.4, 1.4, 'AMP537'), part('light2', -17.9, 68.9, 1.4, 1.7, 'AMP537'), { id: 'light3', x: -15.4, y: 68.5, w: 0.9, h: 1.6, t: 0.6, finish: 'strip_white', dot: false }, gold('aerial_can3', -13.6, 68.1, 1, 0.7), gold('aerial_can4', -3.4, 63.4, 0.9, 1.2, 0.5),
          { id: 'laser', x: -8.7, y: 66.9, w: 6, h: 9.2, t: 1.7, finish: 'port_insert', dot: false }, ...[69.4, 65.2].map((y, i) => ({ id: `laser_eye${i + 1}`, x: -8.3, y, w: 1.2, h: 1.1, t: 0.05, lift: 1.7, finish: 'sensor_window', dot: false, balls: false })),
          { id: 'lamp', x: -8.9, y: 58, w: 5.8, h: 4.4, t: 1.3, finish: 'flash_lens', dot: false, balls: false }, { id: 'foot', x: -3.6, y: 58.7, w: 3.4, h: 5.6, t: 0.4, finish: 'shield_can', dot: false }, { id: 'foot_arm', x: -8, y: 61.2, w: 4.6, h: 0.9, t: 0.4, finish: 'shield_can', dot: false },
          ...[[-15.2, 71.2, 1, 1.4], [-13.4, 71.2, 1, 1.4], [8.9, 59.7, 1, 1.2], [19, 59.4, 1, 1.6]].map(([x, y, w, h], i) => gold(`spring${i}`, x, y, w, h, 0.9)),
        ],
        coils: [...[38.8, 37.2, 35.6].map((y) => ({ x: 5.6, y, w: 0.7, h: 1.1 })), { x: -12.7, y: 58.3, w: 0.8, h: 1.2 }, { x: 12, y: 47.3, w: 0.9, h: 0.7 }],
        cans: [
          can({ id: 'radio2', t: 1.1, pits: [[4.8, 5.3], [3.6, 4.6], [4.8, 3.8], [-1.1, -4.3], [0.2, -5.1], [-3.5, -5.4], [-2.7, -6.6]] }, [[-0.4, 44.4], [4.2, 44.2], [5, 43.5], [10.6, 43.5], [11.2, 44.4], [11.2, 54], [11.9, 54.7], [15.1, 54.7], [15.7, 55.4], [15.7, 59.6], [15, 60.2], [12.5, 60.2], [11.6, 59.4], [11, 58.1], [7.2, 58.1], [6.2, 58.8], [0.2, 58.8], [-0.6, 58], [-0.6, 45]]),
          can({ id: 'radio', t: 1.1, pits: [[0.2, -0.4]] }, [[11, 33.6], [20.4, 33.6], [20.6, 33.1], [26.4, 33.1], [26.9, 33.7], [26.9, 37.2], [25.4, 38.4], [25.4, 47.2], [24.7, 47.9], [17.4, 47.9], [16, 46.4], [11.7, 46.4], [11, 45.7]]),
        ],
      },
      inner: { // between the two boards, upper side
        density: 0.78,
        chips: [
          part('wifi', 5.4, 52.6, 7.4, 7.6, 'STC1A3', 0.62), part('pen', 24.6, 50.6, 4.8, 5, 'DSP843', 0.6), part('nfc', 13.4, 55.4, 4.4, 3.6, 'NFC210', 0.6), part('radio_main', 12.8, 46.4, 5.4, 6.2, 'TRX735', 0.62), part('radio_main2', 19.4, 46.4, 5.4, 6.2, 'TRX735', 0.62),
          part('gate1', 19, 54.4, 3.9, 2.9, 'SPM981 A2'), part('gate2', 7.4, 42.4, 2, 2.6, 'PM946'), part('gate3', 25.6, 43.6, 2.5, 2.5, 'DPS657'), part('gate4', 11.8, 38.4, 3, 2.4, 'PM946'), part('gate5', 5.4, 36, 2.2, 2.2, 'AMP537'), part('gate6', 17.6, 36.8, 3.4, 2.7, 'WPR5936'), part('gate7', 24.4, 36.4, 1.6, 1.6, 'PM616'), part('gate8', 8.6, 28.6, 3, 2.4, 'PM946'), part('gate9', 18.6, 27.6, 3.4, 3.4, 'DSP843'),
          steel({ ...part('motion', -16.2, 62.6, 2.6, 3.2, '6AXIS'), t: 0.9 }), steel(part('pressure', -11.6, 61.8, 2.4, 2.3, '6AXIS', 0.7)), part('camera_power', -7.6, 61, 2.8, 2.8, 'DPS657'), ...[[-17.8, 75.4], [-14, 75.4], [-7.2, 72.4]].map(([x, y], i) => gold(`spring${i}`, x, y, 1, 2, 0.9)),
        ],
        coils: [[21.6, 40.6], [15, 41.4], [18.4, 41.4], [8.8, 33], [12.6, 33.8], [24, 32], [13.6, 28.4], [24.4, 27], [5.6, 45.8]].map(([x, y]) => ({ x, y, w: 2, h: 1.6, t: 0.7 })),
      },
      radio: { // between the two boards, lower side: power supply
        density: 0.95,
        chips: [
          part('supply1', 20.6, 35.6, 5, 5.4, 'PMX65Q', 0.6), part('supply2', 22.8, 49.6, 4.8, 4.6, 'SPM981 A2', 0.6), part('supply3', 9.4, 34.6, 4.6, 4.2, 'SPM981 A2', 0.6), part('buck1', 5, 55, 3.2, 3.4, 'PM946'), part('buck2', 6.2, 48.4, 3.6, 3.6, 'PM946'), part('buck3', 13.6, 43.2, 3.4, 3.6, 'PM946'),
          steel(part('clock', 14, 54, 3.8, 3.7, 'DSP843', 0.6)), part('charge_gate', 14.8, 27, 3, 3.2, 'DPS657'), part('guard', 7.4, 27.8, 2.8, 1.7, 'PM616'), part('amp', 25.6, 44, 3.4, 2.2, 'AMP537'), part('small', 9.8, 53.6, 1.5, 1.7, 'AMP537'), part('sound', 24.6, 27.2, 3, 2.8, 'DSP843'), part('camera_power', 1.6, 57.8, 2.6, 2.1, 'DPS657'),
        ],
        coils: [[16.2, 33], [16.2, 35.4], [16.2, 37.8], [24.8, 33.4], [24.8, 35.8], [16.8, 47.4], [16.8, 49.6], [9.6, 42.2], [9.6, 44.6], [10.4, 48], [10.4, 50.4], [18.4, 53.8], [18.4, 56.2], [19.2, 43.6], [21.6, 43.6], [2, 53.4], [2, 51], [19.2, 27], [19.2, 24.6], [6.2, 40.6]].map(([x, y]) => ({ x, y, w: 1.9, h: 1.7, t: 0.75 })),
      },
      under: { // screen side: processor with the memory on top, storage below it, all under one shield
        density: 0.88, keep: [[-1, 38.6, 3.6, 43]],
        chips: [
          part('processor', 19.6, 47.6, 13.9, 13.8, 'QUORK SD8G3', 0.36), { id: 'ram', slot: 'ram', x: 19.6, y: 47.8, w: 13.2, h: 12.8, t: 0.42, lift: 0.36 }, { id: 'storage', slot: 'storage', x: 20.2, y: 33, w: 13, h: 11, t: 0.72 }, { ...part('power', 8.2, 40.6, 4, 4.4, 'SPM981 A2', 0.6), slot: 'power_chip' }, { ...part('charge', 11.4, 28.6, 2.2, 3.4, 'SCP77 2003'), slot: 'charge_chip' },
          part('radio_fast', 8.6, 50.4, 4.4, 4.6, 'TRX546', 0.6), part('gate1', 7.8, 34.6, 3.3, 3.3, 'PM946'), part('gate2', 9.8, 45.6, 1.8, 1.8, 'DPS657'), part('gate3', 6.4, 45.6, 1.7, 2, 'AMP537'), part('gate4', 7.4, 29.4, 2, 2.2, 'PM616'), part('amp', 11, 56, 1.7, 2.8, 'AMP537'),
          ...[[29, 41], [29, 46], [29, 51]].map(([x, y], i) => gold(`spring${i}`, x, y, 1, 1.9, 0.8)),
        ],
        coils: [{ x: 14.6, y: 56.4, w: 1.8, h: 1.4, t: 0.7 }, { x: 24.6, y: 25, w: 1.8, h: 1.4, t: 0.7 }, { x: 21, y: 25, w: 1.8, h: 1.4, t: 0.7 }, { x: 12, y: 39, w: 1.4, h: 1.8, t: 0.7 }],
        cans: [can({ id: 'shield', slot: 'board_shield', t: 0.95, pits: [[-6, 6], [7, -10]] }, [[10, 23.4], [27.4, 23.4], [27.4, 33.4], [28.2, 38.6], [28.2, 55.4], [20.2, 56.6], [18.6, 58.8], [9.2, 58.8], [9, 54.4], [4.6, 54.2], [4.6, 27.4], [9.2, 27.2]], true)],
      },
    },
    wetSpots: [[11.5, 32.4, 6, 0.4], [23, 31.4, 1.2, 0.8], [30, 45, 0.3, 1.4]], short: { side: 'front', x: 28.4, y: 44.6 }, scrape: [-16, 65, 80, 2.4],
  },
};
