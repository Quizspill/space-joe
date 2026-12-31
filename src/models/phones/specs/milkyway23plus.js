// Samwich Milkyway 23 Plus (names.companies.samwich.devices.milkyway23plus): the Milkyway 23 in a bigger body. Its main board is the small one's with a bigger foot and room for a second
// aerial on the coil sheet that finds nearby devices (plug `locator`).
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as small } from './milkyway23.js';
import { screws } from './milkyway21.js';
const F = 2.12, X = -25.9, I = small.inside, B = small.board, DX = -2.3, UP = 5.6; // DX, UP: how the measured board lies against the small one's
const at = (pts, dx, dy) => pts.map(([x, y, ...rest]) => [x + dx, y + dy, ...rest]), shift = (list, better = {}, dx = DX, dy = UP) => list.map((c) => ({ ...c, x: c.x + dx, y: c.y + dy, ...better[c.id] }));
const COIL = [[-14.5, 53.8], [22, 58.2], [-17.1, 39.4], [-17.2, 29.6], [6.8, 28], [31.6, 36.5]], EAR = [[-21.5, 73.2], [7, 74], [29.4, 72.9], [-4.2, 63.9], [4.9, 63.9]];
const LOWER = [[-32.7, -56.8], [-4.9, -56.8], [27.6, -57.5], [8.2, -63.2], [-31.3, -69.8], [32, -69.6], [-9.1, -73.1]], PORT = [[-7, -67.6], [6.6, -67.6], [26.5, -64.8]];
const BOTTOM = [[5.1, 26.5], [5.3, 28.4], [6.5, 29.8], [8.5, 29.8], [9.7, 28.4], [9.9, 26.5]];

export const spec = {
  ...small, id: 'milkyway23plus', size: { w: 76.2, h: 157.8, d: 7.6 },
  front: { ...small.front, cut: { ...small.front.cut, y: 73.3 } },
  back: { ...small.back, material: 'phone_milkyway23plus_back' },
  camera: { ...small.camera, x: X, y: 50.2, lenses: small.camera.lenses.map((l) => ({ ...l, x: X })), extras: { flash: { ...small.camera.extras.flash, x: -11.9 }, mic: { ...small.camera.extras.mic, x: -12.8 } } },
  sides: {
    ...small.sides, buttons: [{ name: 'button_volume', side: 'right', y: 41.9, len: 19.8, w: 2 }, { name: 'button_power', side: 'right', y: 17.1, len: 10.8, w: 2 }],
    bands: { top: [-8.6], left: [-65, 65], bottom: [-25.5, 25.5], right: [-65, 65] },
  },
  screenMaterial: 'phone_milkyway23plus_screen', batteryMaterial: 'phone_milkyway23plus_battery', boardMaterial: 'phone_milkyway23plus_board',
  variants: small.variants.slice(1).map((v, i) => ({ ...v, priceTimes: [1, 1.12][i] })),

  inside: {
    ...I, plateHoles: [[0, 71.2, 9.4, 9], [-20.6, -60.4, 15, 8], [19.6, 66, 5, 5.6, 1]], ribs: [[0.9, -54.4, 64, 0.7, 2.4]],
    coil: {
      x: -3, y: -14, r: 25, bracket: {
        z: 2.16, sheetZ: 2.61, springs: [], sheetHoles: [], tag: [-15.8, -21.6, 5.2, 2.7, 'COIL R05'], cuts: [[21.5, 43.3, 6.2, 7.6]],
        paperMaterial: 'graphite_sheet', paper: [[-30.2, -55.2], [-26.8, -56.2], [-26.8, -61.4], [-8, -61.4], [-8, -55.2], [-4.4, -55.2], [-4.4, -47.6], [-30.2, -47.6]],
        plates: [[[-18.8, 27.3], [4.3, 27.3], [4.3, 25.6], [9.4, 25.6], [9.4, 27.3], [25, 27.3], [25.4, 26.2], [33.6, 26.2], [33.8, 34], [33.4, 38.4], [29.4, 39], [29, 41], [29, 50.6], [30.8, 52.4], [30.8, 59.6], [27.6, 59.6], [27.2, 56.2], [24.5, 56.4], [24.5, 60], [19.5, 60], [19.4, 56], [-6.4, 55.8], [-6.8, 57], [-8.4, 57], [-8.6, 55.4], [-16.2, 55.4], [-16.2, 50.3], [-9.2, 50], [-9, 41], [-8.3, 39.6], [-8.3, 35.2], [-13.8, 34.8], [-14.7, 37], [-14.7, 41.4], [-18.8, 41.4]]],
        films: [[[-8.1, 27.6], [4, 27.6], [4.2, 30.6], [9.4, 30.6], [9.6, 27.6], [24.3, 27.6], [24.3, 38.4], [17.8, 39.2], [17.8, 47.7], [27, 47.7], [27, 55.2], [-8.1, 55.2]]],
        labels: [
          ['coil_label', [[-5.6, 39.4], [3, 39.4], [3, 42.1], [-5.6, 42.1]]], ['paper_blue', [[26.3, 27.2], [31.6, 27.2], [31.7, 32.4], [29.4, 34.4], [28, 37], [26.3, 37]]],
          ['paper_blue', [[11, 54.8], [20, 54.8], [20, 59], [21, 60.3], [24.6, 60.3], [25, 56.6], [27.5, 56.6], [27.5, 63.9], [21.6, 64], [19.8, 65.8], [19.4, 67.9], [11, 67.9]]],
        ],
        sheet: [[-30.7, -62], [-7.6, -62], [-7.4, -56], [-5.8, -54.8], [1.4, -54.8], [2.2, -56.4], [2.2, -61.2], [13.4, -61.2], [13.6, -66.2], [23, -66.2], [23, -55.9], [16.9, -55.6], [16.9, -39.4], [24.8, -17], [24.8, 26.8], [10, 26.8, 0.4], [9.8, 25.2, 0.4], [4, 25.2, 0.4], [3.8, 26.8, 0.4], [-14, 26.8], [-14.6, 24.6], [-20.2, 22.8], [-22, 20.2], [-27.8, 20], [-30.8, 17.2], [-30.8, -7.2], [-25.1, -7.5], [-25.1, -15.1], [-30.7, -15.3]],
      },
    },
    lid: { plain: true, films: [[14, 61, 34, 25, 2], [1, -10, 60, 72, 3], [0, -65, 60, 16, 2]], leads: [], hooks: [] },
    battery: { ...I.battery, outline: [[-32, -53.4], [34.2, -53.4], [34.2, 24.4], [-32, 24.4]], belly: [1, -14], bellyR: [19, 30] },
    cameras: [{ ...I.cameras[0], x: X + 0.8, y: 50.2, w: 15.4 }, { ...I.cameras[1], x: X, y: 66.8 }, { ...I.cameras[2], x: X, y: 33.6 }],
    cameraPlate: { ...I.cameraPlate, outline: at(I.cameraPlate.outline, -2.7, 6), field: [X - 0.4, 41.1, 6, 0.6] },
    frontCamera: { ...I.frontCamera, y: 71.1, modules: I.frontCamera.modules.map((m) => ({ ...m, y: 73.3 })) },
    speakers: [
      {
        ...I.speakers[0], outline: [[-16.4, 50.4], [-11.9, 50.4], [-9.8, 52.3], [-9.4, 56.3], [17.8, 56.3], [18.8, 57.4, 0.8], [18.8, 60.5, 0.8], [25, 60.5, 0.8], [25, 57.4, 0.8], [26, 56.3], [32.2, 56.3, 0.8], [32.2, 63.2, 1], [34.6, 63.2, 1], [34.6, 70.8], [32.2, 74.8, 1], [28.4, 75.7, 1], [-25, 75.7, 0.8], [-25, 73.4, 0.8], [-23.4, 71.4, 0.8], [-17.5, 71.2, 1], [-17.5, 57, 0.8], [-16.4, 55.6, 0.8]],
        mouth: [11.8, 75.5, 6, 0.8], window: [23.1, 67.7, 3.4, 3.4, 'sticker_black'], deep: [[18.8, 67, 21, 11.4, -1.95]], label: [1.6, 59.3, 4.2, 4.2], through: [[-10.3, 73.1, 4.4, 3.2], [-12.1, 66.5, 6.6, 5.6], [-6.1, 59.7, 3.6, 3.6]],
        steel: { plates: [[[7.9, 61], [30, 61], [30, 68.1], [27.4, 68.6], [27.2, 72.3], [9, 72.3], [6.9, 71.4], [6.9, 69.4], [7.9, 69.2]]], holes: [[23.1, 67.7, 5.8, 5.8]] },
        boxes: [['strip_white', 0, 70.5, 7.9, 5.6, 2.1, 2.18], ['foam_tape', -13, 60, 7.8, 7, 2.1, 2.62], ['port_insert', -12.8, 59.7, 3.8, 3.8, 2.6, 2.65], ['sensor_window', -12.8, 59.7, 1.2, 1.2, 2.64, 2.67]],
        aerials: { boxes: [[-5.4, 68.4, 0.9, 6], [33, 66.6, 0.9, 5], [30.4, 58.4, 0.9, 3]], rings: [[-5.6, 67.6], [31, 68.4], [10, 58.6]], polys: [] },
      },
      {
        ...I.speakers[1], outline: [[-34.7, -68.2], [-31.1, -73.3], [-26, -73.5, 0.9], [-26, -75.5, 0.9], [8.6, -75.5, 1], [10.8, -73.3, 1], [27.7, -73.3], [34.7, -70.9], [34.7, -55], [-34.7, -55]], mouth: [-17.9, -75.8, 11, 1.2],
        window: [-19.2, -69.2, 9, 3.4], deep: [[-18.6, -69.2, 16, 5.4, -1.95]], contacts: [[27.4, -71.4]], label: [2.1, -66.2, 4, 4], through: [[7.8, -71.5, 2.8, 3.6]],
        steel: { plates: I.speakers[1].steel.plates.map((o) => at(o, 0, -5.8)), holes: at(I.speakers[1].steel.holes, 0, -5.8) },
        aerials: { boxes: [[17, -70.2, 9, 0.8], [31.4, -63.2, 0.9, 8], [13, -67.4, 1, 4], [-31.4, -63, 0.9, 7]], rings: [[-3.2, -67.8], [23.6, -68], [3.4, -72.2]], polys: [] },
      },
    ],
    motor: { ...I.motor, y: -57.8 },
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: 9.25, y: -58.5, n: 62, z: 0.05 }, { joint: 'antenna_low', x: 20.2, y: -59.6, n: 20, a: 90, z: 0.05 }],
      board: {
        ...I.portFlex.board, seed: 90, outline: [[-8.6, -75.3], [22.4, -75.3], [23, -73.3], [30.6, -73.2], [30.8, -71.6], [29.4, -69.8], [29.6, -68.2], [31, -67.2], [34.2, -66.6], [34.2, -58.6], [29.4, -58.8], [26.6, -59.4], [25.2, -57.6], [24.6, -55.2], [-2.2, -55.2], [-2.2, -65.4], [-8.6, -65.8]],
        holes: [...PORT.map((p) => [...p, 0.75]), [8.2, -63.2, 1.7]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { ...I.portFlex.board.faces.front, keep: [[-5, -76, 5.2, -70.3]], chips: shift(I.portFlex.board.faces.front.chips, { gate: { x: 12.5, y: -71.6 }, switch: { x: 19.4, y: -71 }, motor_driver: { x: 24.4, y: -69.8 }, guard: { x: 22.8, y: -67.1 }, guard2: { x: 28.4, y: -61.8 }, spring3: { x: 27.3, y: -72.2 } }, -0.2, -5.8), coils: [[-0.4, -62.7], [1.6, -63.7], [3.6, -63.7], [-3.7, -67], [13.3, -67], [25.7, -61]].map(([x, y]) => ({ x, y, w: 1.1, h: 2 })) } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12, pts: [[18.4, 25.7, 1.95], [18.4, 23.6, F], [17.6, 12, F], [15, -2, F], [12.2, -18, F], [10.4, -34, F], [9.5, -46, F], [9.25, -54.3, F]], marks: [[17.7, 15.6, 7, 7, F + 0.08, 'MAIN \u25b2'], [12, -20, 4, 12, F + 0.08], [9.5, -47, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 5.4, pts: [[29.2, 25.6, 1.85], [29.2, 23.4, F], [29.2, 19, F], [29.2, 12, F], [29.2, -16, F], [28.2, -22, F], [22.4, -34.6, F], [20.8, -40, F], [20.3, -54.1, F]], marks: [[29.2, -2, 4.6, 34, F + 0.05]] },
    ],
    waves: [{ ...I.waves[0], x: -34.2, y: -24 }, { ...I.waves[1], x: 33.3, y: 50.7 }],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 10.5, to: 52.9, at: [17.1, 36.9, 46.9] }],
    cables: [
      { joint: 'screen', w: 12, pts: [[-20.4, -60.2, -2.3], [-20.4, -59, -1.5], [-20.4, -57.2, 0.5], [-20.4, -55.8, 1.6], [-20.4, -54.2, F], [-20.4, -51, F], [-20.6, -40, F], [-20.4, -24, F], [-19, -10, F], [-14.6, 3, F], [-8.4, 12, F], [-3.8, 19, F], [-2.8, 24, F], [-2.7, 26, 1.95]] },
      { joint: 'port', from: 'port_cable', w: 12, pts: [[18.4, 25.5, 1.96], [18.4, 27.1, 1.7]] }, { joint: 'port_low', from: 'port_cable', w: 12, pts: [[9.25, -54.5, F - 0.05], [9.25, -55.4, 1.35], [9.25, -56.6, 1.15]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[29.2, 25.4, 1.86], [29.2, 27, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[20.3, -54.3, F - 0.05], [20.3, -55.2, 1.3], [20.2, -56.8, 1.05]] },
      { joint: 'battery', w: 2.4, pts: at(I.cables.find((c) => c.joint === 'battery').pts, -2.3, 5.2) }, { joint: 'coil', w: 4, pts: [[-11.7, 38.2, 2.24], [-11.7, 40.6, 2.1], [-11.7, 42.6, 1.75]] }, { joint: 'locator', from: 'coil', w: 4, pts: [[13.2, 43.3, 2.44], [17.4, 43.3, 2.4], [19.6, 43.3, 2.1], [20.8, 43.3, 1.75]] },
      { joint: 'wave_left', from: 'wave_left', w: 2, pts: [[-33.3, -12.8, 1.3], [-32.3, -11.8, 1.9], [-30, -10.6, F], [-28.2, -8, F], [-27.6, 2, F], [-25.4, 12, F], [-20, 19, F], [-15.4, 23.2, F], [-13.4, 26, 1.98], [-12.6, 28.4, 1.7]] },
      { joint: 'wave_right', from: 'wave_right', w: 3, pts: [[31.7, 41.9, 1.35], [30.8, 41.9, 1.55], [29.4, 41.9, 1.55]] },
      { joint: 'buttons_right', w: 1.3, pts: [[-34.7, 25.6, -0.6], [-30.6, 25.7, -1.1], [-22.3, 25.7, -1.5], [-14.3, 26, -1.66], [-9.7, 28, -1.66]] }, { joint: 'earpiece', w: 2.6, pts: [[29, 58.4, 1.5], [28.9, 56, 1.56], [28.2, 53.9, 1.6], [26.4, 52.9, 1.6]] },
      { joint: 'front_camera', w: 4, pts: [[0.6, 66.5, 1], [1.2, 63.8, 1.4], [2.6, 61.5, 1.55]] },
      ...['camera_main', 'camera_tele', 'camera_wide'].map((j) => { const c = I.cables.find((v) => v.joint === j); return { ...c, pts: at(c.pts, -2.3, j === 'camera_wide' ? 5.8 : 5.6).map((q, i) => (i ? q : [q[0] - 0.4, ...q.slice(1)])) }; }),
    ],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.31, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.5, 2.16, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.18, { under: 0.7 }), ...screws('wave_left', 'wave_left', [[-34.2, -7.2], [-34.2, -40.8]], 3.4, 1.6),
      ...screws('board', 'board', [[-32.4, 61.2], [-32.9, 40.2]], 3.5, 1.85, { under: 0.45 }), ...screws('port', 'port', PORT, 3.5, 0.05, { post: false, mm: 1.9 }),
    ],
    screen: { ...I.screen, sheet: [[-32.2, -54.6], [32.2, -54.6], [32.2, 64.6], [-32.2, 64.6]], driver: { x: 20.8, y: -61.8, w: 17, h: 7.4 }, sensor: { x: -8, y: 72.6 } },
    order: { ...I.order, joints: { ...I.order.joints, locator: ['back_glass'] } },
    simReader: { ...I.simReader, y: -67.4 },
  },

  board: {
    ...B, seed: 89,
    outline: [
      [-13.4, 26.5], ...BOTTOM, [33.8, 26.5], [33.8, 34.8], [30.6, 36], [29.4, 38], [29.2, 44.6], [30.6, 46], [30.6, 50], [28, 50.6], [27.1, 52], [27.1, 56.6], [24.4, 56.6], [23.6, 55.7], [20.4, 55.7], [19.6, 56.8], [19.4, 59], [8.4, 59], [6.9, 60.4], [6.9, 64.4], [5.8, 65.8], [4.2, 65.8], [2.7, 64], [2.2, 61.4], [-1.6, 61.4], [-2.1, 64], [-3.2, 65.8], [-5.4, 66], [-5.8, 74.4], [-6.6, 75.2],
      [-19.3, 75.2], [-19.2, 70.4], [-17.8, 69.6], [-17.8, 63], [-15.2, 58.6], [-15, 55.4], [-13.2, 55.3], [-12.2, 53.6], [-13.2, 51.9], [-15.7, 51.5], [-15.8, 41.8], [-15, 40.8], [-15, 37.4], [-15.9, 36.4], [-15.9, 33], [-13.8, 31.4],
    ],
    stack: { ...B.stack, outline: [[-10, 26.5], ...BOTTOM, [24.5, 26.5], [24.7, 48], [22.7, 52.2], [19.2, 53.4], [19.2, 57.6], [-4.1, 57.6], [-4.9, 55.2], [-8.7, 53.6], [-9.7, 51.2], [-15.6, 51.2], [-15.6, 42.4], [-12.8, 41.6], [-12.8, 32.2], [-10, 31.6]] },
    holes: [[-4.2, 63.9], [4.9, 63.9]].map(([x, y]) => ({ x, y, r: 1.1, top: true })),
    sockets: [
      { joint: 'screen', x: -2.7, y: 28.9, n: 62 }, { joint: 'port', x: 18.4, y: 28.7, n: 62 }, { joint: 'antenna', x: 29.2, y: 30, n: 20, a: 90 }, { joint: 'battery', x: -10.7, y: 37, n: 8, W: 1.6, pitch: 0.45 }, { joint: 'coil', x: -11.7, y: 45.3, n: 14, a: 90 }, { joint: 'locator', x: 22.4, y: 43.3, n: 20, a: 90 }, { joint: 'wave_left', x: -11.8, y: 30.2, n: 8, a: 90 },
      { joint: 'wave_right', x: 27.4, y: 41.9, n: 14, a: 90 }, { joint: 'earpiece', x: 23.8, y: 52.9, n: 20 }, { joint: 'front_camera', x: 2.85, y: 59.2, n: 34 }, ...['buttons_right', 'camera_wide', 'camera_main', 'camera_tele'].map((j) => { const s = B.sockets.find((v) => v.joint === j); return { ...s, x: s.x + DX, y: s.y + UP }; }),
    ],
    faces: {
      front: {
        ...B.faces.front, keep: [[-19.3, 70.6, -13, 75.2]],
        chips: [...shift(B.faces.front.chips, {
          switch: { x: 26.8, y: 46.9 }, nfc: { x: 21.2, y: 37.4 }, gyro: { x: 21.6, y: 48.2 }, aerial_can: { x: 14.6, y: 53.9 }, aerial_can2: { x: 21.1, y: 32.7 }, gate: { x: 24.3, y: 32 }, side: { x: -13.2, y: 41, w: 1.5, h: 1.6 }, sound1: { x: -3.9, y: 60 }, sound2: { x: -3, y: 57.9 }, flash_driver: { x: -12.5, y: 70.1, w: 1.3, h: 1.4, finish: undefined, print: 'DPS657' },
          mic_can: { x: -10.2, y: 73.1 }, lamp: { x: -12, y: 66.3 }, light: { x: -12.8, y: 59.6 }, coax: { x: -14.9, y: 48.1 }, spring1: { x: 14.3, y: 57.4 }, spring2: { x: 17.4, y: 57.4 },
        }), { id: 'gate2', x: 26.6, y: 35.8, w: 2.2, h: 2.2, t: 0.55, print: 'PM946' }, { id: 'crystal', x: 27, y: 38.4, w: 1.4, h: 1.2, t: 0.5, finish: 'shield_can', dot: false }],
        coils: [{ x: -8, y: 68.6, w: 0.9, h: 1.5 }, { x: -6.9, y: 68.2, w: 0.9, h: 1.5 }, { x: 23.9, y: 48.9, w: 1.6, h: 0.9 }, { x: 25.7, y: 49.6, w: 0.8, h: 1.2 }, { x: -14, y: 34.8, w: 1, h: 0.8 }],
        cans: B.faces.front.cans.map((c) => ({ ...c, x: c.x + DX, y: c.y + UP })),
      },
      ...Object.fromEntries(['inner', 'radio', 'under'].map((f) => { const o = B.faces[f]; return [f, { ...o, chips: shift(o.chips), coils: shift(o.coils), ...(o.keep && { keep: o.keep.map(([a, b, c, d]) => [a + DX, b + UP, c + DX, d + UP]) }), ...(o.cans && { cans: shift(o.cans) }) }]; })),
    },
    wetSpots: [[18, 31.4, 7, 0.6], [-13.4, 33.4, 1, 1], [26, 38.6, 0.8, 1]], short: { side: 'front', x: 24.6, y: 45.8 }, scrape: [-14, 43, 80, 2.4],
  },
};
