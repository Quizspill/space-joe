// Samwich Milkyway 24 (names.companies.samwich.devices.milkyway24): the small one of its year. Flat sides with nearly flat glass on both faces, one long loudspeaker slot instead of holes, three
// bare lenses. Inside it follows the Milkyway 23; the outer faces of the boards are measured, the hidden ones are taken over from the 23 (moved to this board's place).
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as small } from './milkyway23.js';
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const F = 2.12, X = -23, I = small.inside, B = small.board, DX = -0.2, UP = 1; // DX, UP: how the measured board lies against the 23's
const shift = (list, better = {}, dx = DX, dy = UP) => list.map((c) => ({ ...c, x: c.x + dx, y: c.y + dy, ...better[c.id] }));
const COIL = [[-11.5, 48.6], [24.8, 53.1], [-14.3, 34.2], [-14.3, 24.3], [9.6, 23.2], [28.9, 31.6]], EAR = [[-18.9, 68], [7, 69.2], [28.1, 67.6], [4.7, 59.2], [-4.3, 58.2]];
const LOWER = [[-30.4, -50.8], [-4.6, -50.8], [26.4, -50.8], [8.5, -57.8], [-29.4, -64.6], [30, -64.1], [-7.9, -67.8]], PORT = [[-6.5, -62.2], [7, -62.2], [25.6, -59.7]];
const open = ['back_glass', 'coil'];
const BOTTOM = [[-9.6, 21.9], [7, 21.9], [7.2, 23.8], [8.4, 25.2], [10.8, 25.2], [12, 23.8], [12.2, 21.9]];

export const spec = {
  ...small, id: 'milkyway24', size: { w: 70.6, h: 147, d: 7.6 },
  frame: { ...small.frame, flat: 2.7 },
  front: { ...small.front, active: 1.9, curve: 0.5, cut: { ...small.front.cut, y: 68 } },
  back: { material: 'phone_milkyway24_back', curve: 1.2 },
  camera: {
    ...small.camera, x: X, y: 45, lenses: small.camera.lenses.map((l) => ({ ...l, x: X, y: Math.sign(l.y) * 16.2, r: 6.2 })),
    extras: { flash: { x: -8.7, y: 8, r: 1.9, flat: true }, mic: { x: -8.9, y: 16, r: 0.8, flat: true } },
  },
  sides: {
    ...small.sides, buttons: [{ name: 'button_volume', side: 'right', y: 36.6, len: 19.6, w: 2 }, { name: 'button_power', side: 'right', y: 11.6, len: 10.8, w: 2 }],
    sim: { ...small.sides.sim, x: -15.9, len: 13.9 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 9.4, x: [18] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-7.6] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [10.3] }],
    bands: { top: [-8.7], left: [-61.3, 61.3], bottom: [-23.9, 23.9], right: [-61.3, 61.3] },
  },
  screenMaterial: 'phone_milkyway24_screen', batteryMaterial: 'phone_milkyway24_battery', boardMaterial: 'phone_milkyway24_board',
  colours: Object.fromEntries(Object.entries({ // back glass, metal
    black: ['#27282b', '#303135', '#1f2023'], grey: ['#b3b1ae', '#a8a6a3', '#8b8987'], violet: ['#5b5773', '#525069', '#3b394e'], yellow: ['#f1e2b4', '#e6d49f', '#c8b57d'], green: ['#c4d6c9', '#b3c8b9', '#93a99a'], sapphire: ['#455c80', '#3d5273', '#2b3b55'], orange: ['#eab58e', '#dfa479', '#bd845c'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: '#141416', metal, band }])),

  inside: {
    ...I, plateHoles: [[0, 66, 9.4, 9.2], [-20.4, -55.6, 15, 8], [18.6, 61, 5.8, 5.2, 1], [11.4, 59.4, 3.8, 2.2, 1]], ribs: [[0.9, -48.5, 60, 0.7, 2.4]],
    coil: {
      x: -1.4, y: -14, r: 23, bracket: {
        ...I.coil.bracket, tag: undefined, paper: [[-26.4, -56.2], [-8.1, -56.2], [-8.1, -48.2], [-26.4, -48.2]],
        plates: [[[-16.2, 22.4], [-5.4, 22.4], [-5.4, 23.4], [7.4, 23.4], [7.4, 21.5], [11.8, 21.5], [11.8, 23.4], [31.2, 23.4], [31.2, 33.4], [26.6, 33.6], [27.3, 42], [27.2, 54.8], [22.8, 54.8], [22.4, 48.6], [-1.8, 48.6], [-2, 49.4], [-7.4, 49.4], [-9.8, 50.5], [-13.3, 50.5], [-13.3, 45.5], [-6.8, 45.3], [-5.4, 44], [-5.4, 35.8], [-6.8, 34.7], [-10.4, 34.7], [-11.8, 36.2], [-16.2, 36.2]]],
        films: [
          [[-5.2, 23.6], [6.9, 23.6], [6.9, 27], [12.3, 27], [12.3, 23.6], [31, 23.6], [31, 27.4], [28.6, 28.4], [26.2, 30.4], [26.2, 34.6], [27, 36], [27, 46.1], [26.1, 47], [20.6, 47], [18.4, 45.1], [13.4, 45.1], [11.2, 47], [-2.8, 47], [-5, 45.6], [-5, 36.6], [-3, 36.2], [-3, 34.2], [-10.3, 34.2], [-10.3, 30.4], [-5.2, 29.8]],
          [[-1.6, 47.3], [11.4, 47.3], [13.6, 45.4], [18.2, 45.4], [20.4, 47.3], [26, 47.3], [26, 51], [23.4, 51.2], [22.4, 54], [19.6, 55], [20.4, 57], [20.4, 60.5], [7.8, 60.5], [7.7, 57.6], [1, 53.8], [-0.7, 51.8]],
        ],
        patches: undefined, labels: [[5.1, 40.8, 10.7, 5.6], [18.2, 40.4, 11.2, 4.6], [5.6, 33.4, 9.6, 5], [17.6, 33.4, 10, 5]].map(([x, y, w, h]) => ['coil_label', [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]]]), // amber windows
        sheet: [[-26.7, -56.5], [-7.8, -56.5], [-7.8, -48], [-6.4, -47], [-4.2, -45.9], [-0.8, -45.7], [1.4, -46.8], [2.8, -49], [2.8, -55.4], [12, -55.4], [13.4, -58.6], [22.8, -58.6], [22.8, -44.4], [21.6, -42.8], [17.6, -42.3], [16.8, -41], [16.8, -36.6], [23, -26], [24, -22], [24, 15.6], [31, 15.6], [31, 23.4], [12.2, 23.4], [12.2, 21], [7, 21], [7, 23.4], [-5, 23.4], [-6.4, 22], [-14, 20.6], [-20, 18], [-25, 14.6], [-27.5, 12], [-27.5, -44.4], [-26.7, -46.6]],
      },
    },
    lid: { ...I.lid, films: [[14, 56, 32, 24, 2], [1, -10, 56, 66, 3], [0, -60, 56, 16, 2]] },
    battery: { ...I.battery, outline: [[-29.6, -47.7], [31.9, -47.7], [31.9, 20.5], [-29.6, 20.5]], belly: [1, -14] },
    cameras: [{ ...I.cameras[0], x: X + 0.2, y: 45 }, { ...I.cameras[1], x: X, y: 61.2, w: 11.4 }, { ...I.cameras[2], x: X, y: 28.8 }],
    cameraPlate: { ...I.cameraPlate, outline: [[-29.6, 21.4], [-12.8, 21.4], [-12.8, 25.9], [-16, 28.2], [-16, 35.2], [-14, 37.2], [-14, 53.6], [-15.4, 55.8], [-15.4, 67.2], [-29.4, 67.2], [-29.4, 59.2], [-31.8, 57], [-31.8, 33], [-29.6, 30.8]], field: [-22, 36.3, 8, 0.6] },
    frontCamera: { ...I.frontCamera, y: 66, modules: [{ ...I.frontCamera.modules[0], y: 68 }] },
    speakers: [
      { // the whole upper cover: ear speaker under a steel plate, windows for microphone and lamp, dark foam over the second microphone
        ...I.speakers[0], outline: [[-13.4, 45.6], [-9.6, 45.6], [-9, 48.2], [-5.4, 49.2], [13.4, 49.2, 1], [13.6, 53.6, 1], [22.6, 53.6], [23.2, 51, 1], [27.2, 51, 1], [27.2, 46.6, 0.8], [29.4, 46.6, 0.8], [29.4, 58.2, 1], [32, 58.4, 1], [32, 65.6], [30.6, 69, 1], [27, 70.3, 1], [25, 71], [12.4, 71, 1], [11.6, 70.4, 1], [-22.2, 70.4, 0.8], [-22.2, 68.4, 0.8], [-20.6, 66.8, 0.8], [-15, 66.4, 1], [-15, 52.8, 0.8], [-13.4, 51.2, 0.8]],
        mouth: [15.2, 70.8, 6, 0.8], window: [22.2, 62.8, 3.4, 3.4, 'sticker_black'], deep: [[17.2, 61.8, 19.6, 11.4, -1.95]], label: [3, 54.6, 4.2, 4.2], through: [[-10.3, 68.2, 4.4, 2.6], [-8.6, 53, 6.8, 5.8]],
        steel: { plates: [[[6.8, 56.6], [8, 55.4], [27.6, 55.4], [27.6, 61.9], [25.9, 63.6], [25.9, 66.4], [24.4, 67], [13, 67], [11.8, 68.1], [8.8, 68.1], [6.8, 66.2]]], holes: [[22.2, 62.8, 5.6, 5.6], [16, 60.2, 1.4, 4.2]] },
        boxes: [['foam_tape', -8.8, 61.1, 8.2, 9, 2.1, 2.3], ['sticker_black', -8.8, 61.1, 1, 1, 2.28, 2.32], ['stiffener_steel', 16.2, 53.9, 2.4, 0.9, 2.1, 2.2], ['sticker_black', -1.2, 67.4, 5, 4, 2.1, 2.18]],
        aerials: { boxes: [[-3.4, 65, 0.9, 7], [30.4, 62, 0.9, 5], [8.8, 53.2, 1.8, 0.9]], rings: [[-3.4, 60.9], [28.8, 63.8]], polys: [] },
      },
      { // the whole lower cover: speaker box on the left under a pressed steel plate
        ...I.speakers[1], outline: [[-32, -63.4], [-28.4, -68.4], [-23.4, -69, 1], [-22.6, -70.5, 0.9], [-6, -70.5, 1], [-5.2, -69.4, 1], [9.6, -69.4, 1], [10.8, -68, 1], [22.4, -68, 1], [23.6, -66.8, 1], [32, -66.4], [32, -49.2], [-32, -49.2]],
        mouth: [-15.6, -70.7, 11, 1.2], window: [-17.9, -62.4, 9, 3.4, null], deep: [[-17.6, -63, 17, 6.4, -1.95]], contacts: [[27, -65]], label: [0.6, -59.8, 4, 4], through: [[8.1, -66.2, 2.8, 3.6]],
        steel: { plates: [[[-28.2, -57.4], [-27, -58], [-27, -62.4], [-26, -66], [-20, -69], [-10.4, -69], [-10.2, -64.2], [-4.6, -64], [-4.6, -61.4], [-5.8, -60.9], [-5.8, -58.4], [-2.2, -58], [-2.2, -55.5], [1.4, -55.3], [1.4, -53.7], [-1.2, -53.4], [-1.4, -52.6], [-28.2, -52.6]], [[15, -56.8], [23.8, -56.8], [23.8, -52], [15, -52]]], holes: [[-18.2, -57.8, 10.6, 1.4], [-7.8, -60, 2.2, 3.4]] },
        boxes: [['stiffener_steel', -17.9, -62.4, 8.6, 3.7, 2.1, 2.34], ['stiffener_steel', 0.3, -66.3, 5.8, 1.1, 2.1, 2.26]],
        aerials: { boxes: [[17, -62.8, 9, 0.8], [30, -57, 0.9, 7], [-31, -57, 0.8, 3]], rings: [[-3.3, -62.6], [10.4, -61.6], [-29.7, -57.2], [26.6, -57.8]], polys: [] },
      },
    ],
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: 10.4, y: -52.7, n: 62, z: 0.05 }, { joint: 'antenna_low', x: 20.2, y: -54, n: 20, a: 90, z: 0.05 }],
      board: {
        ...I.portFlex.board, seed: 94, outline: [[-6, -69.4, 1], [6, -69.4, 1], [10.2, -69.9], [22, -69.9], [22.8, -67.7], [30, -67.7], [30, -66], [28.2, -64.8], [28.2, -62.8], [29.4, -62], [31.2, -61.8], [31.2, -54.8], [30.4, -52.2], [29.2, -52], [28, -53.3], [26, -53.3], [24.6, -51.8], [24.4, -49], [-0.4, -49], [-1.3, -50.2], [-1.3, -59.2], [-2.4, -60.1], [-8.2, -60.3], [-8.2, -65], [-6, -66.4]],
        holes: [...PORT.map((p) => [...p, 0.75]), [8.4, -57.7, 1.8]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.62, keep: [[-5, -70, 5.2, -65]], chips: shift(I.portFlex.board.faces.front.chips, {
          tuner: { y: -60.3 }, mic: { x: 8.1, y: -66.2 }, gate: { x: 13.5, y: -66.9 }, switch: { x: 19.2, y: -66.4 }, motor_driver: { x: 23.5, y: -64.7 }, guard: { x: 23.4, y: -62.1 }, guard2: { x: 27.1, y: -56.7 },
          spring0: { x: 12.8, y: -69.1 }, spring1: { x: 16.6, y: -69.1 }, spring2: { x: 20, y: -69.1 }, spring3: { x: 26.9, y: -67 },
        }), coils: [[1.2, -51.6], [0.1, -57.5], [2.1, -57.5], [3.8, -58.5], [-3.2, -61.7], [5.7, -57.2], [25.4, -55.4], [13.3, -61.5]].map(([x, y]) => ({ x, y, w: 1.1, h: 2 })) } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12, pts: [[19.4, 21.2, 1.95], [19.4, 19.1, F], [18.6, 8, F], [16.2, -4, F], [13.4, -18, F], [11.6, -32, F], [10.6, -42, F], [10.4, -48.4, F]], marks: I.leads[0].marks },
      { slot: 'antenna_cable', w: 5.4, pts: [[28.7, 20.9, 1.85], [28.7, 18.8, F], [28.6, 14, F], [28.6, 8, F], [28.6, -19, F], [27.6, -26, F], [22.6, -35, F], [20.7, -40, F], [20.2, -48.4, F]], marks: [[28.6, -4, 4.2, 26, F + 0.05]] },
    ],
    waves: [{ ...I.waves[0], y: -23.8 }, { ...I.waves[1], y: 45.6 }],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 4.6, to: 48, at: [11.6, 31.6, 41.6] }],
    cables: [
      { ...I.cables[0], pts: [[-20, -55.4, -2.3], [-20, -54.2, -1.5], [-20, -52, 0.5], [-20, -50.2, 1.6], ...I.cables[0].pts.slice(4, -3), [-1.6, 15.6, F], [-0.5, 19.2, F], [-0.4, 21.3, 1.95]] },
      { joint: 'port', from: 'port_cable', w: 12, pts: [[19.4, 21, 1.96], [19.4, 22.6, 1.7]] }, { joint: 'port_low', from: 'port_cable', w: 12, pts: [[10.4, -48.6, F - 0.05], [10.4, -49.5, 1.35], [10.4, -50.8, 1.15]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[28.7, 20.7, 1.86], [28.7, 22.3, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[20.2, -48.6, F - 0.05], [20.2, -49.5, 1.3], [20.2, -51.2, 1.05]] },
      { joint: 'battery', w: 3, pts: [[-26.6, 18.4, F + 0.14], [-20, 18.6, F + 0.14], [-14.6, 19, F + 0.14], [-11.2, 20.8, 2.16], [-9.6, 23.8, 2.12], [-8.8, 27, 2], [-8.3, 30.4, 1.65]] }, { joint: 'coil', w: 4, pts: [[-9.3, 33.4, 2.24], [-9.3, 35.6, 2.1], [-9.3, 37.6, 1.75]] },
      { joint: 'wave_left', from: 'wave_left', w: 2.4, pts: [[-30.6, -13, 1.3], [-29.6, -12, 1.9], [-27.4, -8, F], [-26.2, 0, F], [-23, 7.4, F], [-17, 13.6, F], [-12.6, 18.2, F], [-10.4, 21, 1.85], [-9.8, 22.8, 1.6]] }, { joint: 'wave_right', from: 'wave_right', w: 3.6, pts: [[29, 36.9, 1.35], [27.6, 36.9, 1.55], [25, 36.9, 1.55]] },
      { joint: 'buttons_right', w: 1.3, pts: [[-32, 21, -0.6], [-28, 21.1, -1.1], [-20, 21.1, -1.5], [-12, 21.4, -1.66], [-7.6, 23.4, -1.66]] }, { joint: 'earpiece', w: 2.6, pts: [[26, 49.4, 1.52], [24.4, 49.6, 1.6], [22.6, 50, 1.6]] },
      { joint: 'front_camera', w: 4, pts: [[0.4, 61.4, 1], [1, 59, 1.4], [2.2, 56.6, 1.55]] },
      { joint: 'camera_main', w: 5, pts: [[-16.2, 42.4, -1.7], [-13, 42.4, -1.7]] }, { joint: 'camera_tele', w: 5, pts: [[-17.6, 32.6, -1.7], [-13, 32.6, -1.7]] }, { joint: 'camera_wide', w: 4, pts: [[-17.7, 61.6, -0.7], [-14.6, 61.6, -0.6]] },
    ],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.31, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.5, 2.16, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.18, { under: 0.7 }), ...screws('wave_left', 'wave_left', [[-31.5, -7], [-31.5, -40.6]], 3.4, 1.6),
      ...screws('board', 'board', [[-29.6, 55.7], [-30.2, 35]], 3.5, 1.85, { under: 0.45 }), ...screws('port', 'port', PORT, 3.4, 0.05, { post: false, mm: 1.9 }),
    ],
    screen: { ...I.screen, sheet: [[-29.6, -49.4], [29.6, -49.4], [29.6, 59.4], [-29.6, 59.4]], driver: { x: 20.4, y: -57, w: 17, h: 7.4 }, sensor: { x: -8, y: 67.4 } },
    simReader: { ...I.simReader, x: 17, y: -62 },
  },

  board: {
    ...B, seed: 93, holes: [{ x: EAR[4][0], y: EAR[4][1], r: 1, top: true }],
    outline: [...BOTTOM, [31.8, 21.9], [31.8, 29.2], [28.6, 29.6], [27, 31.4], [27, 35], [27.8, 39.6], [27.8, 44.6], [25.9, 48], [25.7, 51.2], [24, 51.9], [23, 54.2], [7, 54.2], [6, 57], [3.2, 59.4], [-2.2, 59.6], [-4.4, 61.4], [-5.2, 63.2], [-6.4, 69.9], [-16.8, 69.9], [-16.8, 66], [-14.9, 65.4], [-14.9, 58], [-13.3, 56], [-13.3, 50.9], [-10.9, 50.8], [-9.9, 49.6], [-9.9, 47.7], [-10.8, 46.6], [-13.3, 46.5], [-13.3, 37], [-12.2, 35.6], [-12.2, 32.4], [-13.7, 31.8], [-13.7, 28.4]],
    stack: { ...B.stack, outline: [...BOTTOM, [26.4, 21.9], [26.6, 43.4], [24.6, 47.6], [22.2, 48.8], [22.2, 53], [-2, 53], [-2.8, 50.6], [-6.6, 49], [-7.6, 46.3], [-13.1, 46.3], [-13.1, 37.8], [-10.8, 37], [-10.8, 27]] },
    sockets: [
      { joint: 'screen', x: -0.4, y: 24.2, n: 62 }, { joint: 'port', x: 19.4, y: 24.2, n: 62 }, { joint: 'antenna', x: 28.8, y: 25.3, n: 20, a: 90 }, { joint: 'battery', x: -8.2, y: 32, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'coil', x: -9.3, y: 40.4, n: 20, a: 90 }, { joint: 'wave_left', x: -9.4, y: 25.4, n: 10, a: 90 },
      { joint: 'wave_right', x: 23, y: 36.9, n: 14, a: 90 }, { joint: 'earpiece', x: 20.3, y: 50.2, n: 20, a: 90 }, { joint: 'front_camera', x: 2.4, y: 54.2, n: 34 }, { joint: 'buttons_right', side: 'under', x: -5, y: 24.4, n: 10 }, { joint: 'camera_wide', side: 'inner', x: -11.8, y: 61.6, n: 30, a: 90, z: 0.35 },
      { joint: 'camera_main', side: 'under', x: -10, y: 42.4, n: 34, a: 90 }, { joint: 'camera_tele', side: 'under', x: -8.6, y: 32.6, n: 34, a: 90 },
    ],
    faces: {
      front: { // back side: radio under one big shield with a bay at the top right, plugs all round
        ...B.faces.front, keep: [[-16.9, 65.2, -6, 70], [-13.6, 28.4, -10.4, 32]],
        chips: [
          ...shift(B.faces.front.chips.slice(0, 9), { front_end1: { y: 45.2 }, wifi: { x: 11.7, y: 41.6 }, wifi_amp: { x: 18.4, y: 43.8 }, front_end2: { x: 17.6 } }), // under the shield, taken over
          { id: 'nfc', x: -6.1, y: 45.9, w: 3.4, h: 3.8, t: 0.7, print: 'NFC210' }, { id: 'flash_driver', x: -3.2, y: 52, w: 1.6, h: 1.4, t: 0.5, print: 'PM616' }, { id: 'aerial_can', x: 11.6, y: 47, w: 2.6, h: 2, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'pressure', x: 22.7, y: 46.3, w: 1.4, h: 1.1, t: 0.6, finish: 'paper_blue', dot: false },
          { id: 'compass', x: 22.9, y: 44.3, w: 1.8, h: 2, t: 0.6, print: '6AXIS' }, { id: 'gyro', x: 23.5, y: 41.6, w: 2.8, h: 2.5, t: 0.65, print: '6AXIS' }, { id: 'gate', x: 26.7, y: 41.4, w: 1, h: 1.6, t: 0.5, print: 'PM946' }, { id: 'aerial_can2', x: 25.6, y: 43.8, w: 1.5, h: 0.9, t: 0.6, finish: 'contact_gold', dot: false },
          { id: 'uwb', x: 24.1, y: 32.9, w: 3.2, h: 2.6, t: 0.7, print: 'TRX546', finish: 'shield_can' }, { id: 'aerial_can3', x: 23.2, y: 27.4, w: 2.5, h: 2, t: 0.7, finish: 'strip_white', dot: false }, { id: 'code', x: -12.1, y: 30.4, w: 2.4, h: 2.8, t: 0.06, finish: 'contact_gold', dot: false, balls: false }, { id: 'coax', x: -12.6, y: 43.1, w: 0.8, h: 1.3, t: 0.7, finish: 'contact_gold', dot: false },
          { id: 'mic_can', x: -10.3, y: 68.2, w: 3.4, h: 2.4, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'lamp', x: -8.6, y: 53, w: 5.8, h: 5, t: 1, finish: 'flash_lens', balls: false, dot: false }, { id: 'coax2', x: -12.7, y: 61.7, w: 1.8, h: 0.9, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'aerial_can4', x: 15.1, y: 52.8, w: 1, h: 0.7, t: 0.5, finish: 'contact_gold', dot: false },
          ...[[9.2, 52.4], [11.8, 52.4], [11.8, 49.6], [-3.5, 54.4]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 1.1, h: 2.1, t: 0.95, finish: 'contact_gold', dot: false })),
          ...[14.6, 15.9, 17.2].flatMap((x, i) => [48.9, 50.2, 51.5].map((y, j) => ({ id: `pad${i}${j}`, x, y, w: 0.8, h: 0.8, t: 0.05, finish: 'contact_gold', dot: false, balls: false }))),
        ],
        coils: [{ x: -7.4, y: 49, w: 0.7, h: 1 }, { x: -4, y: 48.2, w: 0.6, h: 0.9 }, { x: -11.8, y: 40.2, w: 1, h: 0.8 }, { x: 25.2, y: 46.4, w: 1, h: 1.2 }, { x: -6.4, y: 43.2, w: 0.8, h: 0.6 }],
        cans: [can({ id: 'radio', t: 1.1, pits: [[3.5, 4.3], [2.7, 2.8], [-3.4, 0.7], [-8.4, -0.8], [-11, -1.6]], tape: [-9, -7.6, 5.8, 8.6] }, [[-5, 27], [21.1, 27], [21.1, 46.6], [14.8, 46.6], [13.6, 45.4], [10, 45.4], [9, 46.4], [9, 50.2], [8, 51.4], [-1.8, 51.4], [-2.9, 48.6], [-3.3, 43], [-4.4, 41.4], [-6.4, 40.6], [-6.4, 35.6], [-5, 34.4]])],
      },
      ...Object.fromEntries(['inner', 'radio', 'under'].map((f) => { const o = B.faces[f]; return [f, { ...o, chips: shift(o.chips, f === 'under' ? { processor: { print: 'QUORK SD8G3' } } : f === 'inner' ? { mic2: { x: -8.8, y: 62.2 }, light: { x: -7.6, y: 53.6, h: 4.6 } } : {}), coils: shift(o.coils), ...(o.keep && { keep: o.keep.map(([a, b, c, d]) => [a + DX, b + UP, c + DX, d + UP]) }), ...(o.cans && { cans: shift(o.cans) }) }]; })),
    },
    wetSpots: [[19.4, 26.7, 7, 0.4], [-9.4, 28.6, 1, 0.8], [26, 34.4, 0.7, 2]], short: { side: 'front', x: 25.4, y: 45.4 }, scrape: [-12, 37.6, 80, 2.4],
  },
};
