// Samwich Milkyway 22 Plus (names.companies.samwich.devices.milkyway22plus): the Milkyway 22 in a bigger body, with a larger main board of its own and a second aerial on the coil sheet
// that finds nearby devices (plug `locator`).
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as small, can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const F = 2.12, I = small.inside, B = small.board, open = ['back_glass', 'coil'], UP = 5.7; // UP: how much higher the top edge lies than on the small one
const shift = (list, dx, dy, better = {}) => list.map((c) => ({ ...c, x: c.x + dx, y: c.y + dy, ...better[c.id] }));
const COIL = [[-8.35, 52.6], [28, 48.9], [-18.2, 40.9], [32, 36.2], [-28.6, 29.4], [-7.4, 29.2]], COVER = [[-22.1, 73.5], [25.6, 72.5], [-3.7, 63.5], [-14.5, 56.9]], EAR = [[6.9, 71.7], [17.1, 71.9]];
const LOWER = [[-33, -55.5], [-5.2, -55.5], [27.4, -56.2], [7.9, -62.9], [-31.5, -69.8], [31.9, -69.5], [-9.1, -73]], PORT = [[-7.2, -67.5], [6.3, -67.6], [26.4, -64.9]];
const RIGHT = [[-10, 27.8], [-9.6, 30], [-7.4, 31.2], [-5.2, 30], [-4.6, 27.8], [27.8, 27.8], [29, 28.8], [29, 45.2], [25.2, 46.4], [24.6, 54], [-4.6, 54], [-5.4, 50.2], [-14.6, 50.2], [-15.8, 49], [-15.8, 38.6], [-18.6, 38.2]];

export const spec = {
  ...small, id: 'milkyway22plus', size: { w: 75.8, h: 157.4, d: 7.6 },
  front: { ...small.front, cut: { ...small.front.cut, y: 73.2 } },
  back: { ...small.back, material: 'phone_milkyway22plus_back' },
  camera: {
    ...small.camera, x: -27.5, y: 54.15, w: 20.8, h: 49.1, wrap: { x: -17.1, y: 29.6, r: 5 },
    lenses: [{ name: 'main', x: -26.3, y: -1.2, r: 4.9, rise: -0.86 }, { name: 'ultrawide', x: -26.3, y: 13.1, r: 4.9, rise: -0.86 }, { name: 'tele', x: -26.3, y: -15.4, r: 4.9, rise: -0.86 }],
    extras: { flash: { x: -10.2, y: 12.9, r: 1.9, flat: true } },
  },
  sides: {
    ...small.sides, buttons: [{ name: 'button_volume', side: 'right', y: 31.8, len: 17.8, w: 2 }, { name: 'button_power', side: 'right', y: 9.6, len: 10.6, w: 2 }],
    bands: { top: [], left: [-64.7, 64.7], bottom: [-25.6, 25.6], right: [-64.7, 64.7] },
  },
  screenMaterial: 'phone_milkyway22plus_screen', batteryMaterial: 'phone_milkyway22plus_battery', boardMaterial: 'phone_milkyway22plus_board',
  colours: Object.fromEntries(Object.entries(small.colours).filter(([k]) => k !== 'purple')),

  inside: {
    ...I,
    plateHoles: [[0, 71.1, 9.4, 8.6], [-20.4, -59.2, 13, 6.6], [12, 66.3, 5, 1.6, 0.6]], ribs: [[0.9, -52.6, 64, 0.7, 2.4]],
    coil: {
      x: -4, y: -13, r: 25, bracket: {
        z: 2.03, sheetZ: 2.61, paper: [[-6, -14.4], [-2, -14.4], [-2, -11.6], [-6, -11.6]], paperMaterial: 'sticker_black', springs: [], cuts: [[20.6, 46.1, 7.4, 7.2]],
        plates: [
          [[-9.8, 27.4], [-5, 27.4], [-4.6, 28.4], [24.2, 28.4], [24.2, 27.2], [30.5, 27.2], [33.6, 29], [33.6, 37.8], [31.2, 38.4], [29.4, 39.8], [29.4, 50.4], [26.8, 51], [26.8, 52.6], [19.2, 52.8], [18.4, 55.2], [7.6, 55.4], [7, 57.8], [-4.8, 57.8], [-4.8, 54.2], [-9.8, 54.2], [-9.8, 51.2], [-7.4, 48.6], [-7.4, 38.2], [-4.8, 37.6], [-4.8, 31.2], [-9.8, 31.2]],
          [[-30.4, 28], [-14.8, 28], [-12.4, 33.4], [-12.4, 38.8], [-13.8, 39], [-13.8, 42.6], [-19.8, 42.6], [-19.8, 32], [-21, 31], [-30.4, 31]],
        ],
        films: [[[-4.6, 30.3], [25.2, 30.3], [25.2, 42.1], [15.6, 42.1], [15.6, 47.6], [6.8, 47.6], [6.8, 57.6], [-4.6, 57.6]]], sheetHoles: [],
        sheet: [[-31, -52.6], [-28.6, -54.6], [-28.6, -60.8], [-8.8, -60.8], [-8.6, -54], [-7, -53], [-0.6, -53], [0.4, -60.6], [12.6, -60.7], [13.4, -65.6], [21.2, -65.6], [21.2, -55.2], [14.8, -54.4], [14.8, -42], [23.8, -20], [23.8, 26.6], [-15, 26.6], [-20, 25.2], [-27.8, 16.4], [-31, 14]],
      },
    },
    lid: { plain: true, films: [[14, 60, 34, 26, 2], [1, -10, 60, 72, 3], [0, -65, 60, 16, 2]], leads: [], hooks: [] },
    battery: { ...I.battery, outline: [[-31.6, -51.7], [33.4, -51.7], [33.4, 26.4], [-31.6, 26.4]], belly: [1, -13], bellyR: [19, 30], guard: [0.9, 27, 0, 32] },
    cameras: [
      { ...I.cameras[0], x: -26.2, y: 52.9 }, { ...I.cameras[1], x: -26.3, y: 67.2 }, { ...I.cameras[2], x: -26.3, y: 38.7 },
    ],
    cameraPlate: { ...I.cameraPlate, outline: [[-34.8, 31.4], [-19.9, 31.4], [-19.9, 38.9], [-16.7, 38.9], [-16.7, 61.4], [-19.9, 62], [-19.9, 73.7], [-32.9, 73.7], [-32.9, 67.6, 0.8], [-34.8, 67.6, 0.8]], field: [-26, 32.2, 6, 0.8] },
    frontCamera: { ...I.frontCamera, y: 64.6 + UP, modules: I.frontCamera.modules.map((m) => ({ ...m, y: m.y + UP })) },
    speakers: [
      { ...I.speakers[0], outline: I.speakers[0].outline.map(([x, y]) => [x, y + UP]), mouth: [11.8, 69.7 + UP, 6, 0.8], window: [12.4, 64.9 + UP, 6.8, 6.4], deep: [[12, 64.8 + UP, 7.6, 8, -1.75]] },
      {
        ...I.speakers[1], outline: [[-34.2, -68.5], [-30.5, -73.2], [-26, -73.4, 0.9], [-26, -75.3, 0.9], [22.4, -75.3, 1], [24.4, -72.9, 1], [34.2, -70.8], [34.2, -53.9], [-34.2, -53.9]], mouth: [-18, -75.6, 11, 1.2], window: [-19.5, -66.3, 10, 3.6], deep: [[-18.6, -66.1, 17, 4.8, -1.8]], contacts: [[2, -72.8], [28, -71]],
        print: 'NA22 D2A', label: [26.8, -61.9, 4.2, 4.2], through: [[-18.7, -71.2, 9.2, 4.8]],
        aerials: { boxes: [[-19.3, -63.2, 17, 0.8], [-27, -67.2, 0.8, 7.6], [-12, -68.4, 0.8, 9.6], [-24.9, -71, 3.6, 0.8], [17, -70.4, 12, 1], [23.4, -68.4, 1, 4], [30.8, -60.6, 1, 9], [28.6, -57.6, 4.4, 0.9]], rings: [[-7, -68], [-1.9, -67.5], [17.6, -68.4]], polys: [] },
      },
    ],
    motor: { ...I.motor, x: -18.7, y: -71.2 },
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: 7.3, y: -56.6, n: 62, z: 0.05 }, { joint: 'antenna_low', x: 18.2, y: -57.8, n: 20, a: 90, z: 0.05 }],
      board: {
        ...I.portFlex.board, seed: 81, outline: [[-8.6, -75.1], [21.8, -75.1], [22.6, -72.9], [28.4, -72.8], [29.8, -70.7], [29.4, -68], [30.6, -66.9], [33.8, -66.6], [33.8, -56.8], [29.8, -56.8], [28.6, -58.8], [26, -58.8], [24.8, -56], [24.4, -54.2], [-1.8, -54.2], [-2.2, -65.5], [-8.9, -65.5]],
        holes: [...PORT.map((p) => [...p, 0.75]), [7.9, -62.9, 1.2]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.6, keep: [[-5, -76, 5.2, -70.2]], chips: [
          { id: 'tuner', x: 14.1, y: -65.3, w: 3.3, h: 4, t: 0.6, finish: 'shield_can', dot: false }, { id: 'mic', x: 7.7, y: -71.4, w: 2.5, h: 3.4, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: 12.5, y: -71, w: 1.9, h: 1.9, t: 0.5, print: 'PM946' }, { id: 'switch', x: 15.9, y: -70.9, w: 1.8, h: 1.8, t: 0.5, print: 'PM616' },
          { id: 'motor_driver', x: 19.4, y: -71.2, w: 2, h: 2.4, t: 0.5, print: 'DPS657' }, { id: 'guard', x: 23.8, y: -69.3, w: 1.7, h: 2, t: 0.45, print: 'AMP537' }, { id: 'guard2', x: 28.3, y: -61.9, w: 1.6, h: 1.6, t: 0.45, print: 'AMP537' }, { id: 'aerial', x: 32, y: -63.4, w: 1.8, h: 2.8, t: 0.9, finish: 'contact_gold', dot: false },
          ...[[12.2, -74], [16.2, -74], [19.9, -74], [27, -72]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 2.6, h: 1, t: 1.1, finish: 'contact_gold', dot: false })),
        ], coils: [[-0.5, -61.5], [1.6, -61.5], [3.3, -62.7], [-4, -67.2], [12, -65.3]].map(([x, y]) => ({ x, y, w: 1.1, h: 2 })) } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12, pts: [[17.15, 27.2, 1.95], [17.15, 25, F], [16.6, 14, F], [14.2, 2, F], [11, -11, F], [9, -26, F], [7.6, -40, F], [7.3, -52.1, F]], marks: [[16.7, 16.6, 7, 7, F + 0.08, 'MAIN \u25b2'], [10.4, -16, 4, 12, F + 0.08], [7.6, -44, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 4.4, pts: [[27.9, 27, 1.85], [27.9, 24.6, F], [28.6, 19, F], [29.2, 12, F], [29.2, -26, F], [28, -32, F], [21.4, -42, F], [18.6, -47, F], [18.2, -52.1, F]], marks: [[29.2, -4, 3.2, 24, F + 0.05]] },
    ],
    waves: [{ slot: 'wave_left', x: -34.3, y: -25.7, w: 1.9, h: 22.6, z: [-1.88, 1.4] }, { slot: 'wave_right', x: 32.8, y: 51, w: 3, h: 23, z: [-1.88, 1.3], flat: true }],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 3.6, to: 40.6, at: [9.6, 26.6, 36.6] }],
    fingers: [[34.3, -16, 90], [34.3, -38, 90]],
    cables: [
      { joint: 'screen', w: 12, pts: [[-20.4, -57.5, -2.2], [-20.4, -56.3, -1.4], [-20.4, -54.6, 0.5], [-20.4, -53.3, 1.6], [-20.4, -51.9, F], [-20.4, -49, F], [-20.2, -40, F], [-17.8, -30, F], [-16, -18, F], [-14.6, -4, F], [-9, 7, F], [-1, 14, F], [2.4, 21, F], [2.85, 27.2, 1.95]] },
      { joint: 'port', from: 'port_cable', w: 12, pts: [[17.15, 27, 1.96], [17.15, 28.6, 1.7]] }, { joint: 'port_low', from: 'port_cable', w: 12, pts: [[7.3, -52.3, F - 0.05], [7.3, -53.3, 1.35], [7.3, -54.7, 1.15]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[27.9, 26.8, 1.86], [27.9, 28.6, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[18.2, -52.3, F - 0.05], [18.2, -53.3, 1.3], [18.2, -55.2, 1.05]] },
      { joint: 'battery', w: 3.4, pts: [[-22, 25.2, 0.2], [-21.8, 27.6, 1.1], [-20.4, 29.8, 1.6], [-17, 30.3, 1.7], [-14.4, 30.3, 1.6]] }, { joint: 'coil', w: 3.8, pts: [[-10.2, 34.6, 2.4], [-10.2, 38.2, 2.1], [-10, 41.2, 1.7]] }, { joint: 'locator', from: 'coil', w: 4, pts: [[15.4, 45.9, 2.24], [18, 45.9, 2.2], [20, 45.9, 1.75]] },
      { joint: 'wave_left', from: 'wave_left', w: 3, pts: [[-33.4, -15.4, 1.3], [-32.5, -14.4, 1.9], [-30, -11, F], [-28, -4, F], [-26.6, 10, F], [-25, 22, F], [-21.4, 29.4, 1.95], [-17.4, 34, 1.9], [-14, 36.6, 1.65]] }, { joint: 'wave_right', from: 'wave_right', w: 3, pts: [[31.3, 41.7, 1.35], [30, 41.7, 1.55], [28.6, 41.7, 1.55]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-34.8, 23.2, -0.4], [-33.2, 25, 0], [-29.6, 27.2, 0.3], [-26, 29, 0.35]] },
      { joint: 'front_camera', w: 4, pts: [[2.9, 65.8, 1], [3.1, 63.8, 1.5]] },
      { joint: 'camera_main', w: 5, pts: [[-18.8, 45.6, -1.6], [-15.6, 45.6, -1.7]] }, { joint: 'camera_tele', w: 5, pts: [[-20.4, 36, -1.6], [-15.4, 36, -1.7]] }, { joint: 'camera_wide', w: 4, pts: [[-21, 66.7, -0.7], [-18.8, 66.7, -0.6]] },
    ],
    covers: [{
      slot: 'board_cover', under: 'coil', z: 1.62, t: 0.5, material: 'port_insert', print: 'NA22 D2A', label: [-1.4, 70, 5, 5],
      outline: [[-16.4, 54.8], [-10.8, 54.8], [-5.6, 59], [9, 59], [10.4, 56.4], [18.4, 56.4], [19.8, 53.8], [31, 53.8], [31, 63.4], [34, 64.4], [34, 71.4], [31.4, 74.6], [22.8, 75.3], [22.8, 73.1], [18.7, 72.9], [18.7, 65], [5, 65], [4.8, 75.3], [-26, 75.3], [-26, 73.9], [-23.4, 71.5], [-18.9, 71.5], [-18.9, 62], [-16.4, 61.6]],
      windows: [[-9.2, 73.1, 3.8, 3.2], [-10.2, 67, 4.8, 6], [-16.4, 68.4, 2.6, 5]],
      aerials: {
        boxes: [[4.1, 71.4, 0.7, 5], [5.4, 64.5, 0.7, 0.7], [10.6, 64.4, 9.4, 0.6], [5.4, 60, 13, 0.7], [-0.8, 61.6, 0.7, 3.8], [8.4, 62, 7, 0.7], [5.2, 61.1, 0.7, 2.4], [11.7, 61.1, 0.7, 2.4], [28.4, 61.9, 1.8, 0.8], [28.4, 55.6, 1.8, 0.8]], rings: [[29.5, 61.9], [29.5, 55.6], [-12.4, 58.6]],
        polys: [[[22.5, 55.2], [27.5, 55.2], [27.5, 66.2], [25.8, 69.1], [19.6, 69.1], [19.6, 64.2], [15.4, 64.2], [15.4, 60.8], [19.7, 59]]],
      },
    }],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.18, { post: false }), ...screws('cover', 'board_cover', COVER, 3.5, 2.12, { under: 0.5 }), ...screws('earpiece', 'earpiece', EAR, 2.9, 1.96, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.18, { under: 0.7 }),
      ...screws('wave_left', 'wave_left', [[-34.3, -10.7], [-34.3, -40.7]], 3.5, 1.6), { ...I.screws.find((s) => s.id === 'board'), x: -32.8, y: 64.3 }, ...screws('port', 'port', PORT, 3.4, 0.05, { post: false, mm: 1.9 }),
    ],
    screen: { ...I.screen, sheet: [[-32, -53.6], [32, -53.6], [32, 64.6], [-32, 64.6]], driver: { x: 20.6, y: -59.8, w: 17, h: 7.6 }, pads: [[34, 14], [34, -8], [-34, -16], [-34, 22]], sensor: { x: -8, y: 72.6 } },
    order: { ...I.order, joints: { ...I.order.joints, locator: ['back_glass'] } },
    simReader: { ...I.simReader, y: -67.2 },
  },

  board: {
    ...B, seed: 80,
    outline: [[-18.7, 27.8], [-10, 27.8], [-9.6, 30], [-7.4, 31.2], [-5.2, 30], [-4.6, 27.8], [33.8, 27.8], [33.8, 33.4], [30.6, 34.4], [29.6, 36], [29.6, 45.6], [25.4, 46.8], [25.4, 51], [30.8, 51.8], [30.8, 63.6], [33.4, 64.4], [33.4, 68], [32, 71], [31.2, 73.5], [27.6, 73.5], [27.6, 70.6], [23.7, 70.4], [23.7, 75.1], [18.8, 75.1], [18.6, 64.7], [-1.2, 64.7], [-1.6, 62], [-3.6, 61.2], [-5.4, 62.2], [-5.6, 64.4], [-5.8, 75.1], [-12, 75.1], [-15.4, 74.9], [-19.3, 74.9], [-19.3, 62], [-15.8, 61.4], [-15.8, 59.2], [-13, 58.6], [-12, 56.9], [-13, 55.2], [-15.8, 54.4], [-15.8, 38.8], [-18.7, 38.3]],
    stack: { z: B.stack.z, ring: [[-18.6, 27.8], ...RIGHT], outline: [[-24.6, 27.8], ...RIGHT, [-18.6, 31.6], [-24.6, 31.4]] },
    holes: [{ x: -8.35, y: 52.6, r: 1.1, top: true }],
    sockets: [
      { joint: 'screen', x: 2.85, y: 30.2, n: 62 }, { joint: 'port', x: 17.15, y: 30.2, n: 62 }, { joint: 'antenna', x: 27.9, y: 31.2, n: 20, a: 90 }, { joint: 'battery', x: -11.8, y: 30.3, n: 8, W: 1.6, pitch: 0.45 }, { joint: 'coil', x: -10, y: 44.5, n: 20, a: 90 }, { joint: 'locator', x: 22.1, y: 45.9, n: 20, a: 90 }, { joint: 'wave_left', x: -11, y: 36.6, n: 14, a: 90 }, { joint: 'wave_right', x: 26.3, y: 41.7, n: 14, a: 90 },
      { joint: 'front_camera', x: 3.2, y: 61.4, n: 32 }, { joint: 'buttons_right', side: 'low', x: -21.8, y: 29.6, n: 10, z: B.stack.z[0] }, { joint: 'camera_wide', side: 'inner', x: -16.1, y: 67.1, n: 34, a: 90, z: B.z[1] },
      { joint: 'camera_main', side: 'under', x: -11.8, y: 45.6, n: 26, a: 90 }, { joint: 'camera_tele', side: 'under', x: -11.8, y: 36, n: 40, a: 90 },
    ],
    faces: {
      front: {
        ...B.faces.front, keep: [[-19.3, 71.8, -12, 75.1]],
        chips: shift(B.faces.front.chips.filter((c) => !['light'].includes(c.id)), 0, 5.6, {
          front_end1: { x: 5.6, y: 51.2 }, front_end2: { x: 12.8, y: 45.6 }, filter: { x: 6.4, y: 43.6 }, transceiver: { x: -3.6 }, transceiver2: { x: -2.6, y: 37 }, wifi: { x: 18.6, y: 59.9 }, wifi_amp: { x: 21.4, y: 54.9 }, side: { x: -12, y: 49.6 }, switch: { x: 22, y: 50.4 }, gyro: { x: 9.6, y: 61.8 }, nfc: { x: 21.2, y: 67.2 }, aerial_can: { x: 25.8, y: 68.6 },
          mic_can: { x: -9.2, y: 73.1 }, lamp: { x: -10.2, y: 67.1 }, side_can: { x: 27, y: 37.6, w: 2.5, h: 2.2 }, coax: { x: -2.6, y: 59.4 }, coax2: { x: 29.4, y: 66.1 }, spring0: { x: 28.4, y: 60 }, spring1: { x: 28.4, y: 56.6 }, button: { x: 21.2, y: 73.4 },
        }),
        coils: [[-16.9, 69.8], [-16.9, 67.8], [-13.4, 46.6], [-13.4, 44]].map(([x, y]) => ({ x, y, w: 1.8, h: 1.1 })),
        cans: [
          can({ id: 'radio', t: 1.1, pits: [[-11.4, 9.6], [2, -8], [-6.6, -3.2], [5, -5.6]] }, [[-6, 32.6], [23.2, 32.6], [23.2, 41.4], [17.2, 42], [17.2, 51.6], [13.4, 52.2], [12, 54.6], [8, 55], [5.4, 57], [-3.8, 57.4], [-4, 51], [-7.2, 47.7], [-7.2, 38.5]]),
          { id: 'radio2', x: 18.9, y: 59, w: 9.4, h: 11, t: 0.85, pits: [[-2, -4]] },
        ],
      },
      inner: { ...B.faces.inner, chips: shift(B.faces.inner.chips, 0.6, 5.9, { mic2: { x: -8.6, y: 58.4 }, light: { x: -8.6, y: 66 }, can1: { x: 4.4, y: 58.2 }, can2: { x: 13.4, y: 58.2 } }), coils: shift(B.faces.inner.coils, 0.6, 5.6) },
      radio: { ...B.faces.radio, keep: [[5, 30.6, 17, 37.6]], chips: shift(B.faces.radio.chips, 1, 5.6, { wireless: { x: -12.4, y: 35 } }), coils: shift(B.faces.radio.coils, 1, 5.6) },
      under: {
        ...B.faces.under, chips: shift(B.faces.under.chips, 1, 5.6), coils: shift(B.faces.under.coils, 1, 5.6), cans: B.faces.under.cans.map((c) => ({ ...c, x: c.x + 1, y: c.y + 5.6 })),
      },
    },
    wetSpots: [[17, 32.4, 6, 0.6], [-14.2, 33.6, 2.6, 1.6], [26.6, 35, 1.4, 1.4]], short: { side: 'front', x: 24.6, y: 41.4 }, scrape: [-12.4, 40.4, 80, 4],
  },
};
