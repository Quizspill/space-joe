// Samwich Milkyway 25 (names.companies.samwich.devices.milkyway25): the small one of its year, thinner than the 24, with a wide flat black ring round every lens. Inside, a new board: the screen side
// is nearly all one shield, the light sensor sits on the upper board. Both outer faces are measured; the chips under the shields and between the boards are taken over from the 24 and moved to fit.
// This is the version sold outside the American networks: no small aerials for very fast radio. Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as small } from './milkyway24.js';
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const F = 2.12, X = -22.65, I = small.inside, B = small.board, { front, inner, radio, under } = B.faces;
const put = (list, better) => list.map((c) => ({ ...c, ...better[c.id] })), noWaves = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith('wave_')));
const COIL = [[-11.4, 48.2], [24.8, 52.5], [-14.2, 33.6], [-14.2, 23.6], [9.6, 22.5], [29, 30.3]], EAR = [[-18.8, 67.8], [7.2, 69], [27.5, 66.7], [4.8, 58.9], [-4.2, 58]];
const LOWER = [[-30.5, -51.7], [-4.7, -51.3], [26.2, -52], [8.3, -57.8], [-29.7, -64], [29.9, -63.8], [-8, -68.4]], PORT = [[-6.6, -61.9], [6.8, -61.9]];
const BOTTOM = [[-9.8, 21.9], [7, 21.9], [7.2, 23.8], [8.4, 25.1], [10.8, 25.1], [12, 23.8], [12.2, 21.9]];
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false });

export const spec = {
  ...small, id: 'milkyway25', size: { w: 70.5, h: 146.9, d: 7.2 }, glassIn: 2.8,
  frame: { ...small.frame, flat: 2.5, lip: 2.95, shelf: 2.45 },
  back: { material: 'phone_milkyway25_back', curve: 1.2 },
  camera: {
    ...small.camera, x: X, y: 44.85, collar: 0.78, ringMaterial: 'lens_ring_dark', lenses: small.camera.lenses.map((l) => ({ ...l, x: X, y: Math.sign(l.y) * 16.2, r: 7.3, rise: 0.7 })),
    extras: { flash: { x: -8.6, y: 7.95, r: 2, flat: true } },
  },
  screenMaterial: 'phone_milkyway25_screen', batteryMaterial: 'phone_milkyway25_battery', boardMaterial: 'phone_milkyway25_board',
  colours: Object.fromEntries(Object.entries({ // back glass, metal
    navy: ['#2f3a5c', '#33406a', '#232c4a'], silver: ['#c9ccd0', '#b9bcc1', '#95989d'], ice: ['#c3d3e2', '#b4c5d6', '#92a3b5'], mint: ['#cfe3d6', '#bdd4c5', '#9bb3a4'], rose: ['#e3c5bd', '#d8b3aa', '#b8938a'], coral: ['#c8503f', '#bb4938', '#933426'], blueblack: ['#25282f', '#2c3038', '#1b1e24'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: '#141416', metal, band }])),
  variants: small.variants.map((v) => ({ ...v, ram: { gb: 12, print: 'RIMECO LP5X 12GB' } })),

  inside: {
    ...I, z: { plate: [-2.2, -2.08], top: 2.2 }, plateHoles: [[0.4, 65.6, 9.4, 9.8], [-20.5, -55.4, 15, 8], [18.4, 60.9, 6, 5.4, 1], [11, 59.3, 3.9, 2.2, 1]], ribs: [[0.8, -48.9, 60, 0.7, 2.4]],
    waves: [], order: { ...I.order, parts: noWaves(I.order.parts), joints: noWaves(I.order.joints) },
    coil: {
      x: 1.2, y: -11, r: 23, bracket: {
        ...I.coil.bracket, filmMaterial: 'graphite_sheet', paperMaterial: 'graphite_sheet', paper: [[-1.4, -55.2], [11.8, -55.2], [12.4, -58.8], [22, -58.8], [22, -47.4], [-1.4, -47.4]],
        plates: [[[-15.8, 21.9], [-10.6, 21.9], [-10.4, 23.4], [7.3, 23.4], [7.3, 21], [11.9, 21], [11.9, 23.4], [30.8, 23.4], [30.8, 32], [26.4, 32.4], [27, 35], [27, 54], [22.8, 54], [22.4, 50.2], [-4.8, 50.2], [-5.2, 48.9], [-9.4, 48.9], [-9.8, 49.8], [-13.2, 49.8], [-13.2, 45.6], [-7, 44.9], [-5.4, 43.4], [-5.4, 36], [-6.4, 32.6], [-10.2, 32.6], [-11, 35.4], [-15.8, 35.4]]],
        films: [
          [[-9.8, 23.6], [6.9, 23.6], [6.9, 27], [12.3, 27], [12.3, 23.6], [30.6, 23.6], [30.6, 27.4], [28.6, 28], [26.2, 29.6], [26.2, 34], [26.9, 35], [26.9, 44.6], [-1.8, 44.6], [-2.6, 40], [-2.6, 32], [-10.1, 31.8]],
          [[-1.2, 44.9], [26.9, 44.9], [26.6, 49.4], [21.6, 49.8], [19, 52], [19, 54.4], [20.2, 55.8], [20.2, 61.4], [9.2, 61.4], [8, 60], [6.8, 57], [0, 56], [-1.2, 54.4]],
        ],
        labels: [['coil_label', [[16.2, 25.3], [21.2, 25.3], [21.2, 28.1], [16.2, 28.1]]]],
        sheet: [[-26, -49.6], [-1.8, -49.6], [-1.3, -55.6], [6, -55.8], [11.6, -56.4], [12.2, -59.2], [22.3, -59.2], [22.3, -45.9], [23.6, -42.6], [29, -39.4], [31, -35.4], [31, 23.4], [12.2, 23.4], [12.2, 20.6], [7, 20.6], [7, 23.4], [-10, 23.4], [-13, 20.6], [-18, 17.6], [-26.4, 16.2], [-28.9, 13.6], [-28.9, -30.6]],
      },
    },
    lid: { ...I.lid, films: [[14, 55, 32, 24, 2], [1, -10, 56, 66, 3], [0, -60, 56, 16, 2]] },
    battery: { ...I.battery, outline: [[-30.3, -48.3], [31.5, -48.3], [31.5, 20.2], [-30.3, 20.2]], z: [-2.06, 2.09], belly: [1, -14] },
    cameras: [{ ...I.cameras[0], x: X + 0.2, y: 44.85, w: 15.2, h: 15.2 }, { ...I.cameras[1], x: X, y: 61.05, w: 11.6, h: 10 }, { ...I.cameras[2], x: X, y: 28.6, w: 12, h: 11.4 }],
    cameraPlate: { ...I.cameraPlate, outline: [[-29.4, 21.2], [-12.4, 21.2], [-12.4, 25.7], [-15.8, 27.6], [-15.8, 35], [-13.8, 37], [-13.8, 53.4], [-15.2, 55.6], [-15.2, 66], [-16.6, 67.2], [-29.2, 67.2], [-29.2, 58.6], [-31.6, 56.8], [-31.6, 32.8], [-29.4, 30.6]], field: [-21.8, 36.2, 8, 0.6] },
    frontCamera: { ...I.frontCamera, x: 0.4, h: 9.6 },
    motor: { ...I.motor, z: [-2.06, -0.66] },
    speakers: [
      { // the whole upper cover: ear speaker under a steel plate, windows for microphone and lamp; its right arm carries an aerial block
        ...I.speakers[0], outline: [[-13.7, 45.4], [-9.7, 45.4], [-9, 47.8], [-3.6, 48.4], [-2.6, 49.6], [1.8, 50], [7.8, 49.4], [17, 49.4, 1], [18, 52.8, 1], [22.4, 53], [23, 50.6, 1], [27.4, 50.4, 1], [27.8, 46, 0.8], [29.4, 43, 0.8], [32.2, 43, 0.8], [32.2, 65.4], [30.6, 68.8, 1], [27, 70.2, 1], [25, 70.9], [12.4, 70.9, 1], [11.6, 70.3, 1], [-20.6, 70.3, 0.8], [-20.6, 66.8, 0.8], [-15, 66, 1], [-14.6, 57, 0.8], [-13.7, 55.4, 0.8]],
        mouth: [15.2, 70.7, 6, 0.8], window: [22.2, 62.2, 3.4, 3.4, 'sticker_black'], deep: [[17.2, 61, 19.6, 11.4, -1.95]], label: [4.6, 53.4, 4.2, 4.2], through: [[-9.9, 68, 4.2, 2.2], [-7.9, 52.7, 6.8, 5.8]],
        steel: { plates: [[[6.8, 59.8], [7.4, 55.4], [9, 54.8], [27.4, 55.2], [27.4, 62], [25.8, 64], [25.8, 66.3], [13, 66.4], [11.8, 67.5], [9.4, 67.5], [6.8, 65.6]]], holes: [[22.2, 62.2, 5.6, 5.6]] },
        boxes: [['foam_tape', -8.6, 61.2, 7.2, 7.4, 2.1, 2.3], ['sticker_black', -8.6, 61, 4, 4, 2.28, 2.32], ['stiffener_steel', 9.4, 52.8, 1.6, 1.8, 2.1, 2.2], ['stiffener_steel', 17.6, 53.8, 2.4, 1.2, 2.1, 2.2]],
        aerials: { boxes: [[-2.6, 65, 0.9, 7], [30.8, 50, 1.6, 11], [30.6, 62, 0.9, 5]], rings: [[-6, 67.4], [28.6, 63], [24.8, 52.4]], polys: [] },
      },
      { // the whole lower cover: speaker box on the left; one pressed steel plate reaches from there across the plugs of the port board
        ...I.speakers[1], outline: [[-32, -63.4], [-28.4, -68.2], [-24.4, -69, 1], [-23.6, -70.4, 0.9], [-6, -70.4, 1], [-5.2, -69.2, 1], [9.6, -69.2, 1], [10.8, -68, 1], [22.4, -68, 1], [23.6, -66.8, 1], [32, -66.2], [32, -49.8], [-32.4, -49.8]],
        mouth: [-15.6, -70.6, 11, 1.2], window: [-18.2, -62.5, 9, 3.6, null], deep: [[-17.6, -62.6, 17, 6.2, -1.95]], contacts: [[27, -65]], label: [26.4, -58.4, 4, 4], through: [[8, -66.1, 2.8, 3.6]],
        steel: { plates: [[[-28.2, -57.2], [-27, -58], [-27, -65.6], [-23.8, -68.3], [-10.6, -68.3], [-10.4, -63.6], [-4.8, -63.2], [-4.8, -60.2], [-6, -59.6], [-6, -57.8], [-2.4, -57.4], [-2.2, -55.4], [16.4, -55.6], [17, -58.2], [23.6, -58.2], [23.6, -51.4], [3.6, -50.8], [2.4, -52.4], [-2, -53.4], [-6.2, -53.8], [-7.4, -52.6], [-7.6, -50.6], [-28.2, -50.6]]], holes: [[-18.4, -58.2, 10.8, 1.4], [-7.8, -58.6, 1.8, 2.4], [13.5, -53.2, 1.6, 1.6]] },
        boxes: [['stiffener_steel', -18.2, -62.5, 8.6, 4, 2.1, 2.34], ['stiffener_steel', 0, -65.7, 5.8, 1.1, 2.1, 2.26]],
        aerials: { boxes: [[16.8, -65, 8.4, 0.8], [30, -57, 0.9, 7], [12, -57.4, 0.8, 2]], rings: [[-6.6, -61.4], [19.8, -61.7], [29.2, -59.4], [-30, -59]], polys: [] },
      },
    ],
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: 10.4, y: -53.4, n: 62, z: 0.05 }, { joint: 'antenna_low', x: 20.2, y: -54.7, n: 20, a: 90, z: 0.05 }],
      board: {
        ...I.portFlex.board, seed: 98, outline: [[-6, -69.2, 1], [6, -69.2, 1], [10.2, -69.9], [22, -69.9], [22.8, -67.7], [30.4, -67.6], [30.4, -65.8], [28.2, -64.8], [28.2, -62.6], [29.4, -61.8], [31.2, -61.6], [31.2, -55.4], [30.2, -53.4], [27.8, -54], [25.2, -54], [24.4, -52.8], [24.2, -49.6], [-0.2, -49.6], [-1.3, -50.8], [-1.3, -58.9], [-2.4, -59.8], [-8.4, -59.9], [-8.4, -65], [-6, -66.4]],
        holes: [...PORT.map((p) => [...p, 0.75]), [8.3, -57.7, 1.8]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { ...I.portFlex.board.faces.front, chips: put(I.portFlex.board.faces.front.chips, {
          tuner: { x: 16, y: -61.1, h: 3.3 }, mic: { x: 8, y: -66.1 }, gate: { x: 14, y: -66.8 }, switch: { x: 18.8, y: -66.2 }, motor_driver: { x: 23.7, y: -64.3 }, guard: { x: 23.1, y: -61.6 }, guard2: { x: 27.4, y: -57 }, spring3: { x: 26.7, y: -66.7 },
        }), coils: [[0, -57.4], [1.9, -57.4], [3.5, -58.4], [-3.3, -61.7], [3, -60.7], [5.4, -57.2], [26, -55.6], [13.1, -61.4]].map(([x, y]) => ({ x, y, w: 1.1, h: 2 })) } },
      },
    },
    leads: [
      { ...I.leads[0], pts: [[19.4, 21.2, 1.95], [19.4, 19.1, F], [18.9, 10, F], [17.4, -6, F], [14.6, -20, F], [12.3, -30, F], [10.7, -40, F], [10.4, -48.8, F]] },
      { ...I.leads[1], pts: [[28.9, 20.9, 1.85], [28.9, 18.8, F], [28.9, 14, F], [28.9, -27, F], [27.8, -32, F], [23, -37, F], [20.8, -41, F], [20.2, -48.8, F]], marks: [[28.9, -4, 4.2, 26, F + 0.05]] },
    ],
    cables: [
      { ...I.cables[0], pts: [[-20.4, -55.2, -2.3], [-20.4, -54.2, -1.5], [-20.4, -52, 0.5], [-20.4, -50.2, 1.6], [-20.4, -48.6, F], [-20.3, -45, F], [-20, -38, F], [-17.6, -29, F], [-14.6, -19, F], [-12.7, -9, F], [-12.2, 0, F], [-9.6, 7, F], [-5, 12.6, F], [-1.4, 16.6, F], [-0.3, 19.4, F], [-0.2, 21.3, 1.95]] },
      ...I.cables.filter((c) => c.joint === 'port'), { joint: 'port_low', from: 'port_cable', w: 12, pts: [[10.4, -49, F - 0.05], [10.4, -50, 1.35], [10.4, -51.4, 1.15]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[28.9, 20.7, 1.86], [28.9, 22.3, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[20.2, -49, F - 0.05], [20.2, -50, 1.3], [20.2, -51.8, 1.05]] },
      { joint: 'battery', w: 3, pts: [[-26.6, 18.4, F + 0.14], [-20, 18.5, F + 0.14], [-13.6, 18.6, F + 0.14], [-10.4, 20, 2.16], [-8.8, 22.6, 2.12], [-8.2, 25.2, 2], [-7.9, 28, 1.65]] }, { joint: 'coil', w: 4, pts: [[-9, 33, 2.24], [-9, 35.4, 2.1], [-9, 37.4, 1.75]] },
      ...I.cables.filter((c) => c.joint === 'buttons_right'), { joint: 'earpiece', w: 2.6, pts: [[26, 48.8, 1.52], [24.4, 49, 1.6], [22.6, 49.4, 1.6]] },
      { joint: 'front_camera', w: 4, pts: [[0.8, 61, 1], [1.4, 59, 1.4], [2.5, 57, 1.55]] },
      { joint: 'camera_main', w: 5, pts: [[-15.6, 40.4, -1.7], [-11.6, 40.4, -1.7]] }, { joint: 'camera_tele', w: 5, pts: [[-17.2, 30.4, -1.7], [-12.4, 30.4, -1.7]] }, { joint: 'camera_wide', w: 4, pts: [[-17.4, 60.4, -0.7], [-15.4, 60.4, -0.6]] },
    ],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.31, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.5, 2.16, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.18, { under: 0.7 }),
      ...screws('board', 'board', [[-29.4, 55.2], [-29.9, 34.4]], 3.5, 1.85, { under: 0.45 }), ...screws('port', 'port', PORT, 3.4, 0.05, { post: false, mm: 1.9 }),
    ],
    screen: { ...I.screen, z: 2.27 },
  },

  board: {
    ...B, seed: 97, holes: [{ x: EAR[4][0], y: EAR[4][1], r: 1, top: true }],
    outline: [...BOTTOM, [31.8, 21.9], [31.8, 28.8], [28.4, 29.4], [26.8, 31.2], [26.8, 38.2], [28, 39.8], [28, 43.4], [25.8, 47.6], [23.4, 53.4], [8, 53.8], [6.4, 56.6], [3.4, 57.8], [2.4, 59.6], [-2.4, 59.8], [-4.2, 61.4], [-5.2, 63.2], [-6.4, 69.6], [-16.6, 69.6], [-16.6, 66], [-14.8, 65.4], [-14.8, 58.2], [-13.3, 56.4], [-13.2, 50.9], [-10.7, 50.6], [-9.7, 49.4], [-9.7, 47.4], [-10.7, 46.4], [-13.1, 46.3], [-13.1, 37.2], [-12.2, 35.8], [-12.2, 32.6], [-13.6, 31.8], [-13.6, 28.4]],
    stack: { ...B.stack, outline: [...BOTTOM, [26.6, 21.9], [26.6, 43.8], [23.6, 45.2], [22.6, 48.6], [21.8, 53.2], [8, 53.4], [-5.8, 53.4], [-8.8, 50.6], [-9.2, 46.4], [-11.4, 45.6], [-11.4, 26.6]] },
    sockets: [
      { joint: 'screen', x: -0.2, y: 24, n: 62 }, { joint: 'port', x: 19.4, y: 24, n: 62 }, { joint: 'antenna', x: 28.8, y: 25.2, n: 20, a: 90 }, { joint: 'battery', x: -7.9, y: 29.6, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'coil', x: -9, y: 40.2, n: 20, a: 90 },
      { joint: 'earpiece', x: 20.3, y: 49.6, n: 20, a: 90 }, { joint: 'front_camera', x: 2.7, y: 54.8, n: 34 }, { joint: 'buttons_right', side: 'under', x: -4.8, y: 24.4, n: 10 }, { joint: 'camera_wide', side: 'inner', x: -12.9, y: 60.4, n: 30, a: 90, z: 0.35 },
      { joint: 'camera_main', side: 'under', x: -8.7, y: 40.4, n: 34, a: 90 }, { joint: 'camera_tele', side: 'under', x: -9.5, y: 30.4, n: 34, a: 90 },
    ],
    faces: {
      front: { // back side: radio under one big shield, plugs along the bottom, the front camera's plug above it
        ...front, keep: [[-16.7, 58.4, -11.4, 65.6], [-13.7, 28.4, -10.2, 32]],
        chips: [
          ...front.chips.slice(0, 9), // under the shield, taken over
          { id: 'nfc', x: -5.7, y: 45.8, w: 4.2, h: 4.2, t: 0.7, print: 'NFC210' }, { id: 'boost', x: -8, y: 35.7, w: 2.4, h: 2.6, t: 0.7, print: 'DPS657' }, { id: 'flash_driver', x: -7.8, y: 33.1, w: 1.6, h: 0.9, t: 0.5, print: 'PM616' },
          gold('aerial_can', 13.1, 47.9, 1.4, 1.4, 0.7), { id: 'aerial_can2', x: 15.5, y: 48.2, w: 2.4, h: 2.1, t: 0.7, finish: 'strip_white', dot: false }, gold('aerial_can3', 23.8, 45.6, 1.5, 0.9, 0.6), { id: 'pressure', x: 22.3, y: 43.9, w: 1.1, h: 1.5, t: 0.6, finish: 'paper_blue', dot: false },
          { id: 'compass', x: 23.7, y: 42.7, w: 0.9, h: 1.2, t: 0.5, print: 'PM946' }, { id: 'gate', x: 25.3, y: 43.9, w: 1.1, h: 0.8, t: 0.5, print: 'PM946' }, { id: 'uwb', x: 24.1, y: 36, w: 2.9, h: 2.5, t: 0.8, print: 'TRX546', finish: 'shield_can' }, { id: 'gyro', x: 24.2, y: 33, w: 1.9, h: 1.9, t: 0.7, finish: 'shield_can', dot: false },
          { id: 'motion', x: 24.2, y: 30.5, w: 3, h: 2.6, t: 0.65, print: '6AXIS' }, { id: 'aerial_can4', x: 24.7, y: 27.4, w: 1.3, h: 1.9, t: 0.6, finish: 'strip_white', dot: false }, { id: 'code', x: -11.9, y: 30.2, w: 2.5, h: 2.6, t: 0.06, finish: 'contact_gold', dot: false, balls: false }, gold('coax', -12.3, 42.4, 0.9, 1.2, 0.7),
          gold('mic_can', -9.9, 68, 3.4, 2.5), { id: 'lamp', x: -7.9, y: 52.7, w: 6, h: 5.1, t: 1, finish: 'flash_lens', balls: false, dot: false },
          ...[[9.6, 51.7], [12.2, 51.6], [15.4, 51.6]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.1, 2.1, 0.95)),
          ...[23.4, 24.4, 25.4].map((x, i) => ({ ...gold(`pad${i}`, x, 40.4, 0.5, 0.5, 0.05), balls: false })), ...[26.7, 27.4].flatMap((x, i) => [40.2, 41, 41.8].map((y, j) => ({ ...gold(`dot${i}${j}`, x, y, 0.4, 0.4, 0.05), balls: false }))),
        ],
        coils: [{ x: -5.6, y: 43, w: 1.2, h: 0.8 }, { x: -3.6, y: 43, w: 1, h: 0.8 }, { x: -2.9, y: 47.2, w: 0.6, h: 0.9 }, { x: -2.9, y: 45.4, w: 0.6, h: 0.9 }, { x: -11.8, y: 40.2, w: 1, h: 0.8 }, { x: 26.2, y: 42.9, w: 0.8, h: 0.5 }],
        cans: [can({ id: 'radio', t: 1.1, pits: [[3.4, 6.2], [2.6, 3.6], [-3.4, 1.5], [-8.3, 0], [-10.8, -1]], tape: [-9.2, -7.1, 5.8, 8.6] }, [[-4.4, 26.5], [21, 26.5], [21, 31.6], [21.6, 33], [21.6, 37], [21, 38.4], [21, 46.4], [12, 46.6], [11, 49], [9.6, 50.4], [-0.6, 50.4], [-1.8, 48.8], [-2, 43], [-3.2, 41.6], [-6.2, 41.2], [-6.2, 35], [-4.4, 33.2]])],
      },
      inner: { // between the two boards, upper side; the tongue at the top left and the strip with the light sensor stand free on the screen side
        ...inner, chips: [
          ...inner.chips.filter((c) => /^(charge_gate|can)/.test(c.id)), { id: 'mic2', x: -8, y: 61.2, w: 2.4, h: 2.6, t: 0.8, finish: 'shield_can', dot: false }, { id: 'light', x: 0.1, y: 56.3, w: 5.8, h: 2.8, t: 0.9, finish: 'sensor_window', dot: false, balls: false },
          { id: 'gate', x: -14.4, y: 66.4, w: 1.6, h: 1.6, t: 0.5, print: 'PM616' }, { id: 'lamp_driver', x: -8, y: 56.8, w: 2, h: 2, t: 0.55, print: 'PM946' }, { id: 'sound', x: -10.8, y: 53, w: 2.5, h: 2.5, t: 0.6, print: 'DSP843' },
          ...[[-7.6, 68.2], [4.7, 56], [30.4, 27], [28.2, 24]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.1, 2.1)),
        ],
      },
      radio: { ...radio, chips: put(radio.chips, { wireless: { x: -8 } }) }, // between the two boards, lower side
      under: { // screen side: one shield over nearly the whole lower board, the camera plugs beside it
        ...under, chips: [...put(under.chips, { processor: { print: 'QUORK SD8E' }, radio_front: { x: 3.4, y: 26.4, w: 4.2 }, nfc: { x: -4, y: 33 } }), ...[[-3.9, 27.1], [-1.9, 27.1], [-6.9, 27.1]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.1, 2)), { ...gold('code', -7.6, 48, 1.8, 2.6, 0.06), balls: false }],
        cans: [can({ id: 'shield', slot: 'board_shield', t: 0.95, pits: [[-8, 8], [9, -6]] }, [[0.4, 22.3], [5, 22.3], [6.6, 24.8], [8.2, 26], [11.2, 26], [12.8, 24.6], [14.4, 22.3], [26.1, 22.3], [26.1, 43.4], [23.2, 44.6], [22.2, 48.4], [21.4, 52.8], [-4.6, 52.8], [-5.8, 51.4], [-6.6, 44], [-6.6, 29.2], [-0.8, 28.8]], true)],
      },
    },
    wetSpots: [[19.4, 26.6, 7, 0.3], [-10.2, 28, 0.8, 0.8], [26, 34, 0.5, 2]], short: { side: 'front', x: 25.4, y: 45.2 }, scrape: [-12, 38, 80, 2.4],
  },
};
