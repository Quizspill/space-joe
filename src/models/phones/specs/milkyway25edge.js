// Samwich Milkyway 25 Edge (names.companies.samwich.devices.milkyway25edge): the very thin one of its year. Two lenses and the lamp share one raised pill-shaped island. To save height there is a single board
// instead of two stacked ones, and the charge port is a piece of its own on its own cable, with a small board beside it. All outer faces are measured; what lies under the shields is laid out by us.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as small } from './milkyway25.js';
import { spec as plus } from './milkyway25plus.js';
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const F = 1.64, X = -23.6, I = small.inside, B = small.board, PO = plus.inside.order;
const COIL = [[-11.4, 56.3], [26, 58.2], [-19.5, 29.4], [4.9, 29.3]], EAR = [[-21.8, 73.2], [7.2, 74.5], [29.7, 73.1], [-5.1, 63.6], [4.9, 63.6]];
const LOWER = [[-11.6, -59.1], [32.5, -59.3], [31.7, -71], [8.3, -66.6], [-31, -73.4], [-8.4, -74.5]], PORT = [[-6.8, -69.3], [6.5, -69.3]];
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const open = ['back_glass', 'coil'], low = [...open, 'loudspeaker'];

export const spec = {
  ...small, id: 'milkyway25edge', size: { w: 75.6, h: 158.2, d: 5.8 }, glassIn: 2.25,
  frame: { ...small.frame, flat: 1.8, lip: 2.3, shelf: 1.98 },
  front: { ...small.front, cut: { ...small.front.cut, y: 73.6 } },
  back: { material: 'phone_milkyway25edge_back', curve: 1.2 },
  camera: {
    x: X, y: 51.6, w: 20.4, h: 47, r: 10.2, ramp: 0, high: 1.5, soft: 0.6, foot: 0.4, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark', collar: 0.78,
    lenses: [{ name: 'main', x: X, y: -4.3, r: 8.2, rise: 1.2 }, { name: 'ultrawide', x: X, y: 13.5, r: 8.2, rise: 1.2 }], extras: { flash: { x: X, y: -17.2, r: 2 } },
  },
  sides: {
    ...plus.sides, sim: { ...plus.sides.sim, x: -18, z: 0.3, lift: 0.67 }, meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 9.4, x: [14] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-7.6] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [10.7] }],
    bands: { ...plus.sides.bands, bottom: [-26.2, 26.2] },
  },
  screenMaterial: 'phone_milkyway25edge_screen', batteryMaterial: 'phone_milkyway25edge_battery', boardMaterial: 'phone_milkyway25edge_board',
  colours: Object.fromEntries(Object.entries({ // back glass and island, metal
    jetblack: ['#2b2e35', '#3a3e47', '#22252b'], ice: ['#b9c8d6', '#a9bccd', '#8799aa'], silver: ['#cfd1d3', '#bfc1c4', '#98999c'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: back, metal, band }])),
  variants: plus.variants,

  inside: {
    ...I, z: { plate: [-1.81, -1.69], top: 1.7 }, plateHoles: [[0, 71.2, 8.8, 9.8], [-21.6, -62, 15, 8]], ribs: [[0.7, -56.6, 62, 0.7, 1.9]],
    waves: [{ slot: 'wave_right', x: 32.55, y: 48.6, w: 2.1, h: 23.7, z: [-1.66, 0.8], flat: true }],
    order: {
      parts: { // the port with its long cable lies on the battery, the aerial cable on top of both
        ...Object.fromEntries(Object.entries(PO.parts).filter(([k]) => k !== 'port_cable')), antenna_cable: { under: low, bond: ['tape', 1] }, port: { under: [...low, 'antenna_cable'] }, port_board: { under: low }, battery: { under: [...low, 'antenna_cable', 'port'], bond: ['tape', 4] },
        vibration_motor: { under: low, bond: ['tape', 1] }, sim_reader: { on: 'port_board', under: ['port_board'], bond: ['solder', 4] },
      },
      joints: Object.fromEntries(Object.entries(PO.joints).filter(([k]) => k !== 'camera_tele')),
    },
    coil: {
      x: 0, y: -2.6, r: 22, bracket: {
        ...I.coil.bracket, z: 1.66, sheetZ: 2.05, paperMaterial: 'paper_blue', cuts: [[-7.2, 41.6, 5.4, 15.2]],
        paper: [[-30, -60.5], [-14.4, -60.5], [-14.4, -57], [-8.4, -57], [-8.4, -65.5], [8.1, -65.5], [8.1, -57], [21.9, -57], [21.9, -54.4], [-30, -54.4]],
        plates: [[[-21.4, 27.8], [34, 27.8], [34, 32.5], [28.4, 32.6], [27, 34], [27, 38.8], [30.6, 39.6], [30.6, 43.4], [28.8, 47], [28.8, 50], [27.4, 52], [27.8, 59.8], [24.4, 59.8], [21, 57], [21, 55.4], [-9, 55.4], [-9.6, 57.8], [-13, 57.8], [-13.4, 38], [-19, 36.5], [-21.4, 33]]],
        films: [
          [[-12.6, 28.6], [2.9, 28.6], [2.9, 31.6], [6.9, 31.6], [6.9, 28.6], [33.6, 28.6], [33.6, 32.1], [28.2, 32.1], [26.6, 34], [26.6, 49.8], [23, 54.8], [-3.8, 54.8], [-3.8, 33.4], [-12.6, 33.4]],
        ],
        labels: [['coil_label', [[12.1, 30.3], [17.9, 30.3], [17.9, 33.1], [12.1, 33.1]]]],
        sheet: [[-30.8, -60.9], [-14, -60.9], [-14, -57.4], [-8.8, -57.4], [-8.8, -65.9], [8.5, -65.9], [8.5, -57.4], [22.2, -57.2], [23, -46], [26.6, -34], [28, -16], [30, -3], [29.8, 8], [24, 20], [22.8, 25], [28.3, 25.4], [28.3, 27.4], [-12.6, 27.4], [-12.8, 25.4], [-17, 24], [-22.6, 22.6], [-28.5, 21.5], [-30.8, 18]],
      },
    },
    lid: { ...I.lid, films: [[13, 60, 36, 26, 2], [1, -10, 60, 70, 3], [0, -65, 60, 16, 2]] },
    battery: { ...I.battery, outline: [[-32.8, -55.6], [34.2, -55.6], [34.2, 21.6], [-32.8, 21.6]], z: [-1.67, 1.61], belly: [1, -16], guard: [1.6, 22.8, 0, 30] },
    cameras: [{ ...I.cameras[0], x: -23.2, y: 47.3, w: 16, h: 17.4, z: [-1.6, 1.25], lensR: 6.4 }, { ...I.cameras[1], x: -23.7, y: 65.1, w: 10.4, h: 10, z: [-1.45, 1.05], lensR: 4.2 }],
    cameraPlate: { ...I.cameraPlate, z: 1.35, outline: [[-32.2, 32.8], [-28.7, 32.8], [-28.7, 36.4], [-14, 36.4], [-14, 57.4], [-17.3, 59.4], [-17.3, 71.5], [-31, 71.5], [-31, 62.4], [-33.4, 61.4], [-33.4, 38], [-32.2, 36.4]], field: [-23.6, 57.9, 8, 0.6] },
    frontCamera: { ...I.frontCamera, x: 0, y: 71.5, w: 8, h: 9.6, z: [-1.15], modules: [{ name: 'camera', x: 0, y: 73.6, w: 5.4, h: 4, z: 1.1 }] },
    motor: { print: 'H23 M1', x: -12.8, y: -63.4, w: 7.4, h: 6.6, z: [-1.67, 0.5], face: 0.88 },
    speakers: [
      { // the whole upper cover: a steel strip bridges the front camera, a big steel plate lies over the ear speaker; its right side runs down past the fast-radio aerial
        ...I.speakers[0], z: [1.1, 1.66], outline: [[-13.4, 53], [-9.2, 53], [-8.4, 55.8], [27.6, 55.8], [28.4, 51.6, 1], [30.8, 51.6, 1], [31, 61.4, 0.8], [34.2, 62.6, 0.8], [34.2, 71.5], [31.8, 74.6, 1.4], [27, 76.4, 1], [17.2, 76.4, 0.8], [16.4, 73.6, 0.8], [9.4, 73.6, 0.8], [8.6, 76.2, 0.8], [4.6, 76.2, 0.8], [4.6, 66.6, 0.8], [-4.6, 66.6, 0.8], [-4.6, 76.2, 0.8], [-23.6, 76.2, 1.2], [-23.6, 71.8, 0.8], [-17, 71.6, 0.8], [-17, 61.6, 0.8], [-13.4, 59]],
        mouth: [22, 76.2, 6, 0.6], window: [26.6, 68.3, 2.2, 3.4, 'sticker_black'], deep: [[18.6, 66, 19.6, 11, -1.6]], label: [-10.8, 66.4, 4.2, 4.2], through: [[-10.7, 73.4, 4, 2.6]],
        steel: {
          plates: [[[-4.8, 57.2], [4.8, 57.2], [4.8, 61], [3, 63], [3, 66], [4.8, 68], [4.8, 75.2], [-4.8, 75.2], [-4.8, 68], [-3, 66], [-3, 63], [-4.8, 61]], [[9.2, 57.4], [20, 57.2], [21, 59.2], [25.4, 60.8], [29.4, 60.4], [29.2, 70.5], [27, 72.7], [9.2, 72.7], [8.8, 68], [6.6, 66.4], [7.8, 64.4], [7.8, 58.4]]],
          holes: [[0, 71.6, 2, 2], [26.6, 68.3, 2.8, 4], [14.1, 61, 1.4, 1.4], [19.3, 61, 1.4, 1.4]],
        },
        boxes: [['cable_blue', 6.9, 69.4, 1.8, 3.6, 1.5, 1.62], ['stiffener_steel', 24, 57.2, 2.2, 1, 1.5, 1.62]],
        aerials: { boxes: [[-14.6, 66.4, 0.9, 6], [30.2, 56, 0.9, 6], [32.4, 67, 0.9, 4.4]], rings: [[-10.8, 60.6], [24.6, 58.7]], polys: [] },
      },
      { // the whole lower cover: speaker box at the left bottom corner, steel plates over the port and the plugs of the small board, a gap over the port's shell
        ...I.speakers[1], z: [1.05, 1.68], outline: [[-33.6, -72], [-31.5, -74.8], [-22.6, -74.4, 0.9], [-21.6, -76.4, 0.9], [-5.6, -76.4, 0.9], [-5, -71.5, 1], [4.2, -71.5, 1], [4.8, -76, 0.9], [21, -75.9, 0.9], [22.4, -72.5, 1], [25.4, -72.5, 1], [26.2, -75.3, 0.9], [31.2, -75.2, 1], [34.3, -71], [34.6, -58.8, 1.2], [33.2, -57.1, 1], [-33.2, -57.1, 1], [-34.6, -58.8, 1.2]],
        mouth: [-14, -76.2, 11, 1], window: [-20, -72.6, 9, 1.6, null], deep: [[-20, -70.9, 20, 6.4, -1.6]], contacts: [[27, -71]], label: [31.8, -65, 3.8, 3.8], through: [[7.6, -73.4, 3.2, 2.4]],
        steel: {
          plates: [[[-29.9, -71.2], [-12.8, -71.2], [-12.6, -66], [6.4, -65.8], [6.4, -58.2], [-9.4, -58.2], [-9.8, -61], [-13.4, -61], [-13.8, -58.2], [-29.9, -58.2]], [[-9.4, -70.4], [6.2, -70.4], [6.2, -67.2], [-9.4, -67.2]], [[13, -65.7], [29.6, -65.7], [29.6, -58.7], [13, -58.7]], [[22.8, -72], [29.5, -72], [29.5, -66.9], [22.8, -66.9]]],
          holes: [[-15.6, -64.3, 1.4, 2.6], [16.7, -61.4, 1.4, 1.4], [27.2, -68.6, 1.4, 1.4], [24.8, -70, 1, 1]],
        },
        boxes: [['port_insert', -7.7, -68.8, 1.2, 1.2, 1.7, 1.73], ['speaker_mesh', -32, -66, 2, 3.8, 1.55, 1.64], ['sticker_black', -21.5, -64.6, 5, 5, 1.7, 1.75], ['sticker_black', 23.6, -62.3, 9.6, 4.8, 1.7, 1.75], ['sticker_black', 15.8, -68.2, 8.4, 4.4, 1.55, 1.62]],
        aerials: { boxes: [[13, -74.4, 7, 0.8], [33, -62, 0.8, 4], [-32.4, -61, 0.9, 3]], rings: [[-10, -73.2], [11.4, -71.4], [19, -72.6]], polys: [] },
      },
    ],
    portFlex: {
      ...I.portFlex, own: { x: 0, y: -69.6, w: 9.6, h: 3.9, z: [-1.66, 0.3] },
      sockets: [{ joint: 'port_low', x: 19, y: -62.5, n: 40, z: -0.3 }, { joint: 'antenna_low', x: 26.6, y: -62.2, n: 14, a: 90, z: -0.3 }],
      board: {
        seed: 131, z: [-0.3, -0.75], edge: 'pcb_blue', colour: 'blue', holes: [{ x: 27.2, y: -68.2, r: 0.75 }],
        outline: [[4.8, -75.4], [13.8, -75.4], [15, -74.3], [18.6, -74.3], [20.4, -75], [22.6, -72.5], [25.8, -72.5], [26, -75], [31.1, -75], [31.1, -73.4], [29.8, -72], [30, -70], [31, -68.4], [34, -68.2], [34, -62.6], [31.2, -62.4], [30.2, -61.2], [30.2, -57.6], [6.5, -57.6], [6.5, -64.4], [9.5, -64.4], [9.7, -60, 0.4], [10.9, -60, 0.4], [10.6, -64], [10.2, -68], [8.4, -69.8], [7.4, -71.2], [4.8, -71.6]],
        faces: { front: {
          density: 0.62, chips: [
            gold('mic', 7.4, -73.4, 3.2, 2.4, 0.95), chip('gate', 14.2, -71.8, 1.4, 1.6, 'PM946', 0.5), chip('switch', 24.4, -70, 1.6, 1.7, 'PM616', 0.5), chip('motor_driver', 28.4, -71, 1.4, 1.6, 'DPS657', 0.5), chip('guard', 29.9, -64.3, 1.4, 1.2, 'AMP537', 0.45),
            { id: 'bar', x: 21.4, y: -58.9, w: 13, h: 1.4, t: 0.3, finish: 'stiffener_steel', dot: false, balls: false },
            gold('spring0', 12.4, -65.6, 2.2, 1.1), gold('spring1', 12.4, -67.4, 2.2, 1.1), gold('spring2', 14.6, -66.6, 1.1, 2.2), gold('spring3', 16.2, -66.6, 1.1, 2.2), gold('spring4', 15, -69.5, 2.2, 1.1), gold('spring5', 17.7, -69.5, 2.2, 1.1), gold('spring6', 8, -61.4, 2.2, 1), gold('spring7', 8, -63.1, 2.2, 1),
          ],
          coils: [[12.6, -59.6], [12.6, -62], [18.6, -66.4], [20.2, -66.4]].map(([x, y]) => ({ x, y, w: 1, h: 1.6 })),
        } },
      },
    },
    simReader: { ...I.simReader, x: 19.2, y: -67.6, z: -0.75 },
    leads: [
      { slot: 'port', w: 8.4, pts: [[-0.3, -68, 0.05], [-0.3, -66, 0.4], [-0.3, -62, 0.75], [-0.3, -59, 0.85], [-0.3, -56.8, 1.45], [-0.3, -54.4, F], [-0.2, -44, F], [2, -39.5, F], [8, -36.4, F], [16, -33.4, F], [21.4, -28, F], [23.6, -18, F], [23.8, -4, F], [22, 6, F], [18.4, 14, F], [15.8, 19, F], [14.8, 23.6, F]], marks: [[-0.3, -49, 6, 6, F + 0.08, 'SUB ▼'], [23.7, -8, 6, 6, F + 0.08, 'MAIN ▲']] },
      { slot: 'antenna_cable', w: 4, pts: [[24.2, 26.8, 1.6], [24.6, 24.4, F + 0.16], [27, 20.6, F + 0.16], [31, 11, F + 0.14], [32, 4, F], [32, -22, F], [31, -27, F], [27.4, -38, F], [26.6, -43, F], [26.4, -54, F]], marks: [[32, -9, 3.4, 22, F + 0.05], [26.5, -48.4, 3.4, 9, F + 0.05]] },
    ],
    cables: [
      { joint: 'screen', w: 12, pts: [[-21.6, -61.8, -1.95], [-21.6, -61, -1.2], [-21.6, -59.4, 0.3], [-21.6, -57.6, 1.2], [-21.6, -55.4, F], [-22, -46, F], [-24, -30, F], [-25, -14, F], [-24.4, 0, F], [-21, 8.6, F], [-15, 14.4, F], [-9, 18, F], [-6, 21.6, F], [-5.4, 25, 1.55], [-5.4, 27.4, 1.3]] },
      { joint: 'port', w: 11, pts: [[14.8, 23.4, F], [14.7, 25, 1.55], [14.7, 27.6, 1.3]] },
      { joint: 'port_low', from: 'port', w: 7, pts: [[9.6, -37.4, F - 0.03], [14, -42, F - 0.03], [17, -48, F - 0.03], [18.6, -54.6, F - 0.03], [18.9, -56.8, 1.3], [19, -58.6, 0.85], [19, -60.2, 0.7]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[24.2, 26.6, 1.6], [24.2, 28, 1.3]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[26.4, -54.2, F], [26.4, -56.6, 1.35], [26.6, -58.6, 0.8]] },
      { joint: 'battery', w: 3, pts: [[-28.6, 19.4, F + 0.14], [-22, 19.8, F + 0.14], [-17.6, 21.4, F + 0.1], [-15.7, 24.4, 1.6], [-15.3, 27.6, 1.2]] }, { joint: 'coil', w: 4, pts: [[-7.2, 38, 1.74], [-7.2, 41, 1.6], [-7.2, 43, 1.25]] },
      { joint: 'buttons_right', w: 1.3, pts: [[-34.5, 24.6, -0.6], [-32, 28, -0.9], [-29.8, 31, -1.15], [-28, 31.8, -1.22]] }, { joint: 'earpiece', w: 2.6, pts: [[29.6, 53.4, 1.06], [27.6, 53.3, 1.14], [25.6, 53.3, 1.1]] },
      { joint: 'front_camera', w: 4, pts: [[0, 66.6, 0.4], [0, 64.4, 0.7], [0.1, 62, 0.95]] }, { joint: 'wave_right', from: 'wave_right', w: 3.4, pts: [[31.6, 47.8, 0.86], [30.2, 47.8, 1.05], [28.6, 47.8, 1.06]] },
      { joint: 'camera_main', w: 7, pts: [[-15.6, 48.4, -1.2], [-12.4, 48.4, -1.25]] }, { joint: 'camera_wide', w: 5, pts: [[-18.8, 62.8, -1.1], [-16.4, 63, -1.2]] },
    ],
    screws: [
      ...screws('coil', 'coil', COIL, 2.8, 1.81, { post: false }), ...screws('earpiece', 'earpiece', EAR, 2.8, 1.67, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 2.8, 1.69, { under: 0.7 }),
      ...screws('board', 'board', [[-31.7, 59.6], [-30.5, 34.7]], 2.6, 1.35, { under: 0.45 }), ...screws('port', 'port', PORT, 1.9, 0.45, { post: false }), ...screws('port_board', 'port_board', [[27.2, -68.2]], 1.3, -0.3, { post: false }),
    ],
    screen: { ...plus.inside.screen, z: 1.85 },
  },

  board: {
    ...B, seed: 131, stack: undefined, z: [0.15, -0.4], holes: [{ x: 4.9, y: 63.6, r: 1.2 }, { x: -5.1, y: 63.6, r: 1.2 }],
    outline: [[-18.7, 75.6], [-18.7, 71.6], [-17.1, 71], [-17.1, 59.5], [-10, 59.2], [-8.5, 58], [-8.5, 54.8], [-9.8, 54], [-13, 53.8], [-13.5, 52], [-13.5, 38.5], [-14.5, 37], [-26, 37], [-27.6, 35.5], [-27.6, 29.5], [-26.5, 28.5], [-22, 28.5], [-21.3, 30.2], [-20.2, 30.9], [-18.8, 30.9], [-17.7, 30], [-17.2, 28.2], [2.8, 27.8], [3.2, 29.6], [4.2, 30.7], [5.6, 30.7], [6.6, 29.6], [7, 27.8], [33, 27.8], [34.4, 29.2], [34.4, 33.8], [33, 35], [30.4, 34], [28.6, 34.6], [28.2, 36], [28.7, 37.5], [30, 38.4], [30.2, 42.8], [28.4, 44.6], [28, 50], [26.5, 52], [20.6, 55], [20.5, 59.8], [8, 59.8], [7.3, 64.6], [6, 66], [3.4, 66], [2.2, 65], [-3, 65], [-4.6, 66.8], [-5.6, 72], [-6.2, 75.8]],
    sockets: [
      { joint: 'screen', x: -5.4, y: 30, n: 62 }, { joint: 'port', x: 14.7, y: 30.4, n: 62 }, { joint: 'antenna', x: 24.2, y: 31.2, n: 20, a: 90 }, { joint: 'battery', x: -15.3, y: 30.3, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'coil', x: -7.2, y: 45.7, n: 20, a: 90 },
      { joint: 'earpiece', x: 23.4, y: 53.3, n: 6, a: 90, W: 2.2 }, { joint: 'front_camera', x: 0.2, y: 59.2, n: 34 }, { joint: 'wave_right', x: 26.3, y: 47.8, n: 14, a: 90, W: 2 },
      { joint: 'buttons_right', side: 'under', x: -25.7, y: 32, n: 8, a: 90, W: 2 }, { joint: 'camera_wide', side: 'under', x: -13.4, y: 63, n: 30, a: 90 }, { joint: 'camera_main', side: 'under', x: -9.4, y: 48.4, n: 40, a: 90 },
    ],
    faces: {
      front: { // back side: two stepped shields over the radio and the power parts, plugs along the bottom, the lamp under the cameras
        density: 0.72,
        chips: [
          chip('transceiver', 1.8, 50.2, 5.4, 6, 'TRX735', 0.7), chip('radio_amp', 6.8, 47.6, 2.2, 3.4, 'AMP537'), chip('front_end1', 0.6, 38.6, 6.4, 6, 'WPR5936', 0.75), chip('front_end2', 8.4, 38.6, 6.2, 6, 'WPR5936', 0.75), { ...chip('power', 15.4, 38.8, 5, 5.2, 'SPM981 A2', 0.6), slot: 'power_chip' }, chip('wifi', 16, 47.2, 5.2, 4.6, 'DPS657', 0.7), chip('supply', 21.2, 46.6, 2.4, 3, 'PM946', 0.55),
          gold('mic_can', -10.7, 73.4, 3.6, 2.6), gold('coax', -16.1, 60.7, 1, 1.1, 0.6), { id: 'code', x: -11.4, y: 51.6, w: 2.6, h: 2.6, t: 0.06, finish: 'contact_gold', dot: false, balls: false }, chip('sound', -7.4, 51.6, 2.4, 2.6, 'DSP843'),
          chip('nfc', -8.4, 38, 3.2, 3.8, 'NFC210', 0.7), chip('boost', -11.8, 36.2, 1.2, 1, 'PM616', 0.5), chip('boost2', -14, 33.9, 1, 1.8, 'PM616', 0.5), chip('flash1', -11.6, 33.7, 1, 1, 'PM946', 0.5), chip('flash2', -10, 33.7, 1, 1, 'PM946', 0.5), { id: 'lamp', x: -24, y: 33.4, w: 6, h: 5.1, t: 1, finish: 'flash_lens', balls: false, dot: false },
          chip('switch1', 10.6, 53, 2.6, 2.6, 'TRX546'), tin('can1', 14.2, 54.1, 2, 2.4), tin('can2', 17.2, 53.9, 1.1, 0.9, 0.55), { id: 'pressure', x: 17.2, y: 52.3, w: 1.6, h: 1.1, t: 0.6, finish: 'paper_blue', dot: false }, chip('compass', 19.6, 52.6, 1.5, 0.8, 'PM946', 0.5), gold('pad', 17, 57.4, 1.4, 1.3, 0.5),
          ...[11, 14.4, 19.2].map((x, i) => gold(`spring${i}`, x, 58, 1.1, 2.1)), gold('spring3', -7.2, 57.2, 1.1, 2), gold('spring4', -1.6, 63, 2.2, 1.1),
          { ...tin('uwb', 25.5, 40.6, 2.4, 2.6, 0.8), print: 'TRX546' }, tin('gyro', 28, 40.3, 0.9, 1.7, 0.6), tin('can3', 26, 36.2, 0.9, 1.7, 0.6), tin('can4', 27.6, 31.6, 0.9, 1.6, 0.6), chip('motion', 30.4, 30.8, 2.6, 2.6, '6AXIS', 0.65), chip('hall', 32.8, 30, 1, 1.2, 'PM616', 0.5),
          ...[25.4, 26.4, 27.2].flatMap((x, i) => [43.6, 44.4].map((y, j) => ({ ...gold(`dot${i}${j}`, x, y, 0.4, 0.4, 0.05), balls: false }))),
        ],
        coils: [{ x: -11.6, y: 48.4, w: 1.2, h: 0.8 }, { x: -11.6, y: 46.8, w: 1.2, h: 0.8 }, { x: -11.6, y: 43.4, w: 1, h: 1.6 }, { x: -11.8, y: 40, w: 1, h: 1.6 }, { x: -14, y: 72, w: 1.6, h: 0.8 }, { x: 5.2, y: 35.4, w: 1.6, h: 0.9 }],
        cans: [
          can({ id: 'square', t: 1.05, pits: [[-4, 2.6], [4, -2]] }, [[-4.7, 44.9], [8.6, 44.9], [8.6, 51.2], [7.2, 52.6], [7.2, 55.2], [-3.4, 55.2], [-4.7, 53.6]]),
          can({ id: 'radio', t: 1.1, pits: [[-9, 0], [3, -3], [8.6, 5]] }, [[-4.7, 33.4], [20.8, 33.4], [22, 35.6], [23.5, 39.8], [23.5, 48.6], [21.6, 50.6], [10, 50.6], [10, 44], [-4.7, 44]]),
        ],
      },
      inner: { // screen side: one shield over nearly everything with heat paste showing through its window, camera plugs, light sensor and the ends of the aerials beside it
        density: 0.72,
        chips: [
          { id: 'processor', x: 4.6, y: 46.6, w: 13.4, h: 13.4, t: 0.36, print: 'QUORK SD8E' }, { id: 'ram', slot: 'ram', x: 4.6, y: 46.6, w: 12.8, h: 12.6, t: 0.42, lift: 0.4 }, { id: 'storage', slot: 'storage', x: 18.4, y: 41.4, w: 11, h: 12.4, t: 0.72 }, { ...chip('charge', 12.4, 34, 4.4, 4.2, 'SCP77 2003'), slot: 'charge_chip' },
          chip('supply1', 15, 52.6, 4, 4, 'PM946', 0.55), chip('supply2', 21, 51.4, 3, 3, 'PM616', 0.55), chip('boost', 18.4, 32, 2.6, 2.4, 'DPS657', 0.55), chip('buck', -3.4, 36.6, 3.4, 3.4, 'PM946', 0.55), chip('sound', -9.6, 40.2, 2.8, 2.8, 'DSP843', 0.55), chip('touch', 2.6, 36.2, 2.4, 2.4, 'PM616', 0.5),
          { id: 'light', x: 0.1, y: 62.3, w: 5.6, h: 2.8, t: 0.9, finish: 'sensor_window', dot: false, balls: false }, tin('mic', -16.7, 35, 3.2, 2.2, 0.85), chip('secure', -22.6, 34.4, 2.6, 2.5, 'NFC210'), { ...gold('code1', -23, 30.4, 1.8, 2.2, 0.06), balls: false }, { ...gold('code2', -7.7, 58.4, 1, 1.6, 0.06), balls: false },
          chip('gate1', -15.4, 70.2, 1.2, 1.3, 'PM946', 0.5), chip('gate2', -8, 66.5, 1.4, 1, 'PM616', 0.5), chip('flash_driver', -8.6, 61.8, 2.6, 2.5, 'PM946', 0.6),
          gold('spring0', -7.6, 73.9, 1.1, 2.1), gold('spring1', -17.2, 73.7, 1.1, 2.1), gold('spring2', -10.4, 68.3, 1.1, 2.1), gold('spring3', 4.6, 61.2, 2, 1.1), ...[[-11, 33.6], [-13, 33.4], [-10.2, 30.5], [-12.2, 30.3], [-14.1, 30.3], [-16.1, 30.6]].map(([x, y], i) => gold(`spring${i + 4}`, x, y, 1.1, 2.1)),
        ],
        coils: [{ x: 12.6, y: 56.6, w: 1.9, h: 1.5, t: 0.6 }, { x: 15.4, y: 56.6, w: 1.9, h: 1.5, t: 0.6 }, { x: 22.4, y: 33, w: 1.9, h: 1.5, t: 0.6 }, { x: 22.4, y: 31, w: 1.9, h: 1.5, t: 0.6 }, { x: 6.4, y: 35.6, w: 1.9, h: 1.5, t: 0.6 }],
        cans: [can({ id: 'shield', slot: 'board_shield', t: 1.02, pits: [[8, -11], [-9, -11]], tape: [2.8, 2.6, 20, 20.6, 'strip_white'] }, [[-7.9, 29.2], [1.4, 29.2], [2.4, 31.6], [3.8, 33], [6, 33], [7.4, 31.6], [8.4, 29.2], [26.4, 29.2], [26.4, 49.6], [24.6, 51.6], [19.4, 54.2], [19.2, 58.7], [-6.6, 58.7], [-6.8, 43.6], [-12.3, 43.4], [-12.4, 36.4], [-9.2, 35], [-8, 33]], true)],
      },
    },
    wetSpots: [[14.7, 32.9, 7, 0.3], [-19.4, 33, 1.6, 2], [29.4, 41, 0.6, 2]], short: { side: 'front', x: 24.4, y: 37.4 }, scrape: [-9.6, 48.6, 80, 2.4],
  },
};
