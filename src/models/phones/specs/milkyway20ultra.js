// Samwich Milkyway 20 Ultra (names.companies.samwich.devices.milkyway20ultra): the big one of its year. Built like the Milkyway 20 Plus, but thicker, with a much larger
// camera frame: a folded zoom camera lies on its side next to the main one. Processor and memory sit on the screen side of the board.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as plus } from './milkyway20plus.js';
import { screws } from './milkyway20.js';
const PH = 'PH000', top = 0.95, F = 2.7, I = plus.inside;
const COIL = [[-31.8, 19.2], [0.8, 19], [29.6, 20.2], [29.2, 45.5], [5.5, 40.3]], UPPER = [[-23.1, 77.3], [-1.6, 68.6], [33.7, 65.8], [10.7, 51.9]], LOWER = [[-28.6, -76], [-11, -74.9], [4.2, -68.1], [32.7, -63.6], [29.6, -74.6]], PORT = [[-7, -75.9], [7, -75.9], [15.6, -71.5]];
const open = ['back_glass', 'coil'], deep = [...open, 'board_cover'];

export const spec = {
  ...plus, id: 'milkyway20ultra', size: { w: 76, h: 166.9, d: 8.8 }, glassIn: 3.6,
  frame: { ...plus.frame, flat: 2.6, lip: 3.75, shelf: 3.25 },
  front: { active: 1.95, curve: 1.8, cut: { w: 4.2, h: 4.2, y: 77.9, lens: 0, r: 1.85 }, earpiece: { kind: 'edge', w: 11 } },
  back: { material: 'phone_milkyway20ultra_back', curve: 3 },
  camera: {
    x: -14.1, y: 52.5, w: 33, h: 47, r: 6, high: 2.4, soft: 0.45, foot: 0.3, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    lenses: [{ name: 'main', x: -23.5, y: 2.2, r: 4.4, rise: -0.95 }, { name: 'ultrawide', x: -23.5, y: 16.7, r: 3.7, rise: -0.95 }, { name: 'tele', x: -23.8, y: -13.9, r: 3.8, box: [7.8, 9.6], rise: -0.35 }, { name: 'depth', x: -6.4, y: 2.4, r: 2.7, rise: -0.95 }],
    extras: { flash: { x: -6.25, y: 16.9, r: 2 }, sensor: { x: -6.2, y: 10.8, r: 1.4 }, mic: { x: -13.4, y: 15.8, r: 0.35 } }, print: [-9.4, -16, 14, 3, 'ZOOM 100X'],
  },
  sides: {
    ...plus.sides, buttons: [{ name: 'button_volume', side: 'right', y: 41.7, len: 20, w: 2 }, { name: 'button_power', side: 'right', y: 16.5, len: 11, w: 2 }],
    sim: { side: 'top', x: -21.3, len: 17.6, w: 2.4, z: 0.7, lift: 0.6, deep: 25 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.6, x: [13.6, 15.5, 17.4, 19.3, 21.2, 23.1] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-14.8] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [19] }],
    bands: { top: [-9.6], left: [-69.8, 69.8], bottom: [-24.8, 24.8], right: [-69.8, 69.8] },
  },
  screenMaterial: 'phone_milkyway20ultra_screen', batteryMaterial: 'phone_milkyway20ultra_battery', boardMaterial: 'phone_milkyway20ultra_board',
  variants: [{ ...plus.variants[1], id: 'gb128', priceTimes: undefined }, { ...plus.variants[2], priceTimes: 1.08 }, { id: 'gb512', gb: 512, ram: { gb: 16, print: 'RIMECO LP5 16GB' }, storage: { print: 'RIMECO NV-512G' }, priceTimes: 1.14 }],
  colours: { grey: plus.colours.grey, black: plus.colours.black },

  inside: {
    z: { plate: [-2.7, -2.45], top: 2.8 }, plateMaterial: 'phone_plate', tornCable: 'buttons_right',
    plateHoles: [[0, 77.2, 9, 5], [-18.4, -65, 20, 8], [6.2, 61, 5, 2.4, 0.6]], ribs: [[0.4, -59.9, 66, 0.8, 3]],
    coil: {
      x: -4, y: 1, r: 23, bracket: {
        z: 2.63, sheetZ: 3.16, paper: [[-24, 17.9], [-19.92, 17.9], [-18.41, 18.84], [-16.83, 19.66], [-15.2, 20.37], [-13.52, 20.95], [-11.8, 21.41], [-10.05, 21.74], [-8.28, 21.93], [-6.5, 22.0], [-4.72, 21.93], [-2.95, 21.74], [-1.2, 21.41], [0.52, 20.95], [2.2, 20.37], [3.83, 19.66], [5.41, 18.84], [6.92, 17.9], [9.2, 18.1], [9.2, 23.9], [-24, 24.2]], tag: [-22.2, -24.4, 10.6, 3.4, 'COIL R05'], springs: [[-28.6, 22.6], [29.2, 34]],
        plates: [[[-35, 17.4], [-29.7, 17.4], [-29.7, 18], [-2.4, 18], [-1.4, 17.2], [3, 17.2], [4.2, 18.2], [31.3, 18.2], [31.3, 22.6], [29.4, 23.6], [29.4, 30], [31.2, 31], [31.2, 47.6], [25, 47.6], [25, 56], [12.8, 56], [12.8, 48], [8.9, 47.8], [8.9, 42.6], [2.6, 42.8], [2.6, 37.6], [12.6, 37.6], [12.6, 28.8], [2, 28.6], [-1.6, 26.4], [-14, 26.2], [-28, 25.6], [-28.2, 20.8], [-35, 20.8]]],
        films: [[[12, 19.6], [27.4, 19.6], [27.4, 29], [22.4, 40], [14.2, 40], [14.2, 27.4]]],
        sheet: [[-29.7, -73.2], [-15.4, -73.2], [-15.4, -64.2], [9.2, -64.2], [9.2, -54], [10.8, -51.6], [23, -38.4], [24.8, -34], [24.8, -8], [24.2, 7], [23.4, 18.6], [22.2, 37], [12.8, 37.6], [12.8, 28.6], [2.6, 28.4], [-3, 27.6], [-7, 26.8], [-34.2, 26.8], [-34.4, 7], [-32.6, -28.4], [-32.6, -33.4], [-35, -35], [-35, -53], [-33, -55.2], [-29.7, -60]],
      },
    },
    lid: { plain: true, films: [[10, 66, 44, 22, 2], [1, -8, 62, 72, 3], [0, -68, 60, 20, 2]], leads: [], hooks: [] },
    battery: { foil: true, outline: [[-30.9, -58.6], [32, -58.6], [32, 12], [-30.9, 12]], r: 2.4, z: [-2.43, 2.62], belly: [1, -22], bellyR: [18, 30], guard: [0.6, 13.6, 0, 58], tape: [] },
    cameras: [
      { name: 'main', x: -23.3, y: 54.75, w: 17.4, h: 16.4, z: [-2.5, 2.3], comb: 0, face: 'shield_can', lensR: 6.8 }, { name: 'ultrawide', x: -23.3, y: 69.2, w: 11, h: 10, z: [-2.3, 1.9], comb: 0, print: 'MCM-12U', lensR: 4.5 },
      { name: 'tele', x: -13.9, y: 38.8, w: 29.4, h: 13.4, z: [-2.45, 2.2], comb: 0, face: 'shield_can', fold: [-9.8, 0, 7.6, 10] }, { name: 'depth', x: -5.9, y: 53, w: 9, h: 11.4, z: [-2.4, -1.1], comb: 0, face: 'shield_can', lensR: 3.3, lens: [0.3, 1.9] },
    ],
    cameraPlate: { square: true, z: 2.35, outline: [[-34.4, 28.8], [-1.4, 28.8], [2, 31.4], [2, 45], [0.2, 46.4], [-0.4, 47.4], [-0.4, 59.6], [-13.2, 59.6], [-13.2, 64], [-16.9, 64], [-16.9, 75], [-29.8, 75], [-29.8, 72], [-33.2, 72], [-33.2, 50], [-34.4, 48]], field: [-12.5, 52.4, 2, 9] },
    cameraBars: [],
    frontCamera: { x: 0.4, y: 75.8, w: 10.2, h: 8.6, z: [-2.1], modules: [{ name: 'camera', x: 0, y: 77.6, w: 6.4, h: 6, z: 2.2 }, { name: 'sensor', x: -3.2, y: 72.8, w: 2.4, h: 2.2, z: 1.2, window: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: [[0.2, 55], [12.2, 55], [12.2, 69.6], [0.2, 69.6]], z: [-2.05, 1.6], mouth: [6.2, 69.9, 6, 0.8], vent: [6.2, 61], contacts: [[2.2, 56.4], [10.2, 56.4]] },
      {
        slot: 'loudspeaker', outline: [[-33.4, -79.4, 6.4], [34.2, -79.4, 6.4], [34.2, -60.6], [33, -59.4], [20, -59.4], [18.6, -61], [-31.8, -61], [-33.4, -62.6]], z: [2.1, 2.8], mouth: [-18.4, -80.4, 11, 1.2],
        window: [-21.6, -66.8, 11.4, 6.4], deep: [[-20.6, -74.2, 14, 7, -2.3]], contacts: [[4, -77.4], [20, -77.4]],
        aerials: {
          boxes: [[-11.6, -68.4, 1, 4.8], [-6.8, -66.1, 10.4, 0.9], [14, -65.5, 18, 0.9], [0.6, -70.2, 0.9, 3.4], [-2.2, -71.9, 5.6, 0.9], [8.2, -67, 0.9, 2.2], [8.2, -70.4, 0.9, 2.6], [7, -71.6, 2.8, 0.9], [6.2, -73.7, 0.9, 4.8], [16.4, -75.9, 21.2, 0.9], [26.6, -73.6, 0.9, 5.2], [20, -71.5, 13.8, 0.9], [16, -68.6, 0.9, 6], [-16, -77.4, 17, 0.8], [21.6, -62, 0.9, 1.8]],
          rings: [[0.4, -68.2], [8.2, -68.6], [12.6, -70.6]], polys: [[[-2, -66.5], [5.6, -66.5], [5.6, -65.2], [4.6, -64.9], [-0.8, -64.9], [-2, -65.7]]],
        },
      },
    ],
    motor: { x: 25.4, y: -65.6, w: 10, h: 10, z: [-2.43, 1.55], face: 0.88 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [{ joint: 'port_low', x: 3.1, y: -63.8, n: 66, z: -0.2 }, { joint: 'antenna_low', x: 14.4, y: -64.4, n: 22, z: -0.2 }],
      board: {
        seed: 63, z: [-0.2, -0.75], edge: 'pcb_blue', colour: 'blue', outline: [[-12, -79.4], [28, -79.4], [28, -71.4], [19.8, -71.4], [19.8, -60], [-4.6, -60], [-4.6, -67.4], [-8.2, -67.8], [-8.2, -74.2], [-9.6, -76.6], [-12, -77]],
        holes: [...PORT.map((p) => [...p, 0.75]), [4.2, -68.1, 1.2]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.55, keep: [[-5.2, -80.5, 5.1, -73.6]], chips: [
          { id: 'tuner', x: 14.2, y: -68.1, w: 3.6, h: 2.6, t: 0.6, finish: 'shield_can', dot: false }, { id: 'mic', x: 14.8, y: -75.4, w: 2.6, h: 3.6, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: 19, y: -74.6, w: 2.3, h: 2.3, t: 0.5, print: 'PM946' },
          { id: 'switch', x: 22, y: -74.7, w: 2, h: 2, t: 0.5, print: 'PM616' }, { id: 'guard', x: 10.6, y: -74.6, w: 1.8, h: 2.4, t: 0.45, print: 'AMP537' }, { id: 'motor_driver', x: 25, y: -74.9, w: 2, h: 2, t: 0.5, print: 'DPS657' },
          ...[9.9, 21.6, 25.5].map((x, i) => ({ id: `spring${i}`, x, y: -78.2, w: 2.2, h: 1, t: 1.1, finish: 'contact_gold', dot: false })),
        ], coils: [{ x: -1.2, y: -70.4, w: 1.2, h: 2 }, { x: 1, y: -70.4, w: 1.2, h: 2 }, { x: 8, y: -71.4, w: 1.3, h: 2 }, { x: 10.2, y: -71.4, w: 1.3, h: 2 }] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 14, pts: [[12.2, 16.8, 2.4], [12.1, 14.4, F], [11.4, 11.6, F], [9.6, 8, F], [7.2, 4, F], [6.2, 0, F], [6, -30, F], [5.2, -38, F], [3.7, -48, F], [3.1, -55, F], [3.1, -57.2, F]], marks: [[6.1, -3.6, 9, 9, F + 0.08, 'MAIN \u25b2'], [6, -22, 5, 14, F + 0.08], [4.4, -44, 9, 9, F + 0.14, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 4.8, pts: [[23.6, 17, 2.35], [24.2, 14.6, F], [26.6, 11, F], [28.5, 7, F], [28.6, -6, F], [29.2, -20, F], [29.4, -33, F], [27.2, -41, F], [20, -49.4, F], [16, -53.6, F], [14.6, -56, F], [14.4, -57.2, F]], marks: [[28.4, -2.6, 3, 15, F + 0.05]] },
    ],
    waves: [{ slot: 'wave_left', x: -33.9, y: -17, w: 2, h: 22.6, z: [-2.4, 2] }, { slot: 'wave_right', x: 34, y: 34.5, w: 2, h: 22.6, z: [-2.4, 2] }, { slot: 'wave_top', x: 23.1, y: 70.6, w: 18.4, h: 5.2, z: [top + 0.02, 1.95], flat: true }],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 10, to: 52, at: [16.5, 36, 47.4] }],
    fingers: [[34.4, -8, 90], [34.4, -36, 90], [-26, -79, 0]], antennas: [],
    cables: [
      { joint: 'screen', w: 12, pts: [[-13.4, -65.6, -2.8], [-13.4, -63.6, -1.9], [-13.4, -61.6, 0.4], [-13.4, -59.8, 1.9], [-13.4, -58, F], [-13.4, -44, F], [-13, -33, F], [-11.2, -20, F], [-9.8, -8, F], [-9.3, 2, F], [-9.1, 14.4, F], [-9, 16.8, 2.35]] },
      { joint: 'port', from: 'port_cable', w: 13, pts: [[12.2, 16.6, 2.42], [12.2, 18.4, 2]] }, { joint: 'port_low', from: 'port_cable', w: 13, pts: [[3.1, -57.4, F], [3.1, -59.4, 1.95], [3.1, -60.8, 1.3], [3.1, -62, 1]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[23.6, 16.8, 2.36], [23.6, 18.2, 2]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4.4, pts: [[14.4, -57.4, F], [14.4, -59.4, 1.95], [14.4, -60.8, 1.3], [14.4, -62.4, 1]] },
      { joint: 'battery', w: 5, pts: [[-19.6, 11, 1.4], [-19.6, 14.6, 1.7], [-19.6, 17.4, 1.85]] }, { joint: 'coil', w: 3.6, pts: [[14.4, 33, 3.06], [12.4, 33, 2.9], [10.2, 33, 2.1]] },
      { joint: 'wave_left', from: 'wave_left', w: 3, pts: [[-32.8, -7.4, 1.8], [-31.4, -7.2, 2.4], [-28.4, -6.4, F], [-26.4, -3.6, F], [-25.9, 2, F], [-25.7, 13.4, F], [-25.6, 16.6, 2.4], [-25.4, 21.4, 2.35], [-24, 23.8, 2.32], [-21, 24.7, 2.3], [-14, 24.8, 2.3], [-11.6, 24.8, 2.1]] }, { joint: 'wave_right', from: 'wave_right', w: 3, pts: [[33, 26.2, 1.7], [31.6, 26.2, 2], [30.2, 26.2, 2]] },
      { joint: 'wave_top', from: 'wave_top', w: 2.6, pts: [[17.5, 68.2, 1.4], [17.5, 66, 1.8]] }, { joint: 'buttons_right', w: 1.8, pts: [[-35, 23.2, 0], [-34, 23.4, 1.3], [-32, 24.2, 1.9]] },
      { joint: 'front_camera', w: 4, pts: [[-4.4, 75, 1.4], [-6.4, 74.6, 1.9]] }, { joint: 'camera_main', w: 6, pts: [[-20, 33, -1.7], [-20, 29.4, -1.1]] }, { joint: 'camera_tele', w: 6, pts: [[-6, 33, -1.7], [-6, 29.4, -1.1]] }, { joint: 'camera_wide', w: 2.4, pts: [[-17.8, 70.8, -1.6], [-15, 70.8, -1]] },
      { joint: 'camera_depth', from: 'rear_camera', w: 5, pts: [[-2, 49.8, 1.4], [0.6, 49.8, 1.7], [3, 49.8, 1.9]] },
    ],
    covers: [{
      slot: 'board_cover', under: 'coil', z: 2.31, t: 0.45, material: 'port_insert', print: 'UMF20', label: [-13, 77.6, 3.6, 3.6], windows: [[23.1, 70.6, 19, 5.8]],
      outline: [[2.8, 43.2], [8.6, 43.2], [9.2, 48.2], [13, 48.2], [13, 56.4], [25.4, 56.4], [25.4, 48.2], [31.8, 48.2], [31.8, 51.8], [35, 53], [35, 80, 4], [-26, 80], [-26, 75.6], [-15.6, 75.6], [-15.6, 73.2], [-3, 73.2], [-3, 60.2], [0.2, 60.2], [0.2, 48.4], [2.8, 46]],
      aerials: {
        boxes: [[20.4, 74.4, 13.4, 0.6], [7.8, 73, 1.1, 6], [10.8, 73.8, 1.1, 8.6], [9.3, 69.8, 4.1, 1.2], [4.6, 65.6, 13, 2], [10.6, 61.9, 1, 6.6], [18, 58.9, 14.6, 1], [21.8, 61.4, 1, 5.4], [18.8, 66.6, 10, 0.9], [13.7, 63.9, 0.9, 5.8], [12.9, 60.9, 2, 0.9], [23.5, 65.2, 0.9, 3], [24.6, 60.6, 0.9, 3.8], [28.4, 58, 1, 10.6], [29.8, 53.2, 3, 0.9], [32.4, 59.4, 0.9, 7.6], [33.2, 62.8, 1.6, 0.9], [33.4, 74.4, 0.9, 5.6], [-0.6, 62.5, 3.4, 0.9], [1.1, 60.6, 0.9, 4]],
        rings: [[7, 76.4], [1.6, 65.6], [18, 58.6]], polys: [],
      },
    }],
    screws: [
      ...screws('coil', 'coil', COIL, 3.9, 2.78, { post: false }), ...screws('cover', 'board_cover', UPPER, 3.9, 2.76, { under: 0.45 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.9, 2.78, { under: 0.7 }), ...screws('wave_left', 'wave_left', [[-33.7, -2.2], [-33.7, -31.9]], 3.9, 2.1), ...screws('wave_right', 'wave_right', [[34, 49.4], [34, 19.6]], 3.9, 2.1),
      { id: 'board', part: 'board', x: -31, y: 69.3, mm: 3.9, z: 2.35, under: 0.45, drive: PH }, { id: 'board', part: 'board', x: -30.6, y: 30.4, mm: 3.9, z: 2.35, under: 0.45, drive: PH }, ...screws('port', 'port', PORT, 3.4, -0.2, { post: false, mm: 2.1 }),
    ],
    screen: { z: 3, foil: 'phone_copper', sheet: [[-32, -58], [32, -58], [32, 71], [-32, 71]], driver: { x: 18.4, y: -65, w: 19, h: 7.4 }, driverChips: [[-6, 0, 6.6, 6.2], [6.4, -1, 3.2, 2.2]], hooks: [], pads: [[34, 12], [34, -8], [-34, -14], [-34, 20]], sensor: { x: -8, y: 77 } },
    order: { ...I.order, joints: { ...I.order.joints, camera_depth: deep, camera_tele: ['board'] } },
    simReader: { x: 21.4, y: 64.4, w: 27, h: 16.6, a: 90, low: true, cards: 2 },
  },

  board: {
    seed: 62, z: [top, 0.25], edge: 'pcb_blue', colour: 'blue',
    outline: [[-28.2, 17.4], [-1.4, 17.4], [-1.4, 21.4], [3.2, 21.4], [3.2, 17.4], [28, 17.4], [28, 22.2], [32, 22.2], [32, 43], [27.6, 43], [27.6, 48], [32, 48], [32, 76], [28.4, 80], [14.6, 80], [14.6, 75], [13, 75], [13, 77.4], [7.4, 77.4], [7.4, 70.8], [13.2, 70.4], [13.2, 54.6], [-0.2, 54.6], [-0.2, 59.8], [-3.2, 60.2], [-3.2, 71.4], [-5.6, 72], [-5.6, 80], [-26, 80], [-26, 75.4], [-16.2, 75.4], [-16.2, 65], [-12, 64.6], [-12, 47.8], [2.8, 47.8], [2.8, 28.4], [0.4, 27.6], [-29.2, 27.6], [-32, 26.8], [-32, 22.4], [-28.2, 22]],
    holes: [[5.5, 40.3, 0.75], [10.7, 51.9, 1.2], [-23.1, 77.6, 1.15]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'screen', x: -9, y: 19.9, n: 66 }, { joint: 'port', x: 12.2, y: 19.9, n: 66 }, { joint: 'antenna', x: 23.6, y: 20.6, n: 16, a: 90 }, { joint: 'battery', x: -20.6, y: 19.7, n: 8, W: 3, pitch: 0.5 }, { joint: 'coil', x: 7.5, y: 33, n: 18, a: 90 }, { joint: 'wave_left', x: -9, y: 24.8, n: 22 },
      { joint: 'buttons_right', x: -29.4, y: 24.8, n: 14 }, { joint: 'wave_right', x: 28.8, y: 26.2, n: 18, a: 90 }, { joint: 'front_camera', x: -11.6, y: 74.2, n: 34 }, { joint: 'wave_top', x: 17.5, y: 63.4, n: 22 }, { joint: 'camera_depth', x: 5.8, y: 49.4, n: 22, a: 90 },
      { joint: 'camera_main', side: 'under', x: -20, y: 25, n: 40 }, { joint: 'camera_tele', side: 'under', x: -6, y: 25, n: 40 }, { joint: 'camera_wide', side: 'under', x: -12.4, y: 70.8, n: 30, a: 90 },
    ],
    faces: {
      front: {
        density: 0.9, keep: [[13.4, 67.4, 32.8, 73.8]],
        chips: [
          { id: 'charge_gate', x: -2.8, y: 24, w: 3, h: 4.2, t: 0.6, print: 'SCP77 2003' }, { id: 'sound', x: -25.6, y: 24, w: 2.2, h: 2.4, t: 0.55, print: 'AMP537' }, { id: 'strip', x: -24.6, y: 26.4, w: 6.4, h: 1.3, t: 0.7, finish: 'shield_can', dot: false }, { id: 'converter', x: 7, y: 25.6, w: 3.8, h: 4, t: 0.6, print: 'SPM981 A2' },
          { id: 'lamp', x: -6.25, y: 69.2, w: 3.6, h: 3.6, t: 1.9, finish: 'flash_lens', balls: false, dot: false }, { id: 'mic_can', x: -19.2, y: 77.6, w: 2.4, h: 3.2, t: 0.8, finish: 'shield_can', dot: false },
          { id: 'emitter', x: -7, y: 63.4, w: 6.4, h: 5, t: 1.7, finish: 'shield_can', dot: false, balls: false }, { id: 'emitter_eye', x: -6.2, y: 63.4, w: 2, h: 2.3, t: 0.1, lift: 1.68, finish: 'contact_gold', dot: false, balls: false },
          { id: 'wifi', x: 24.8, y: 60.6, w: 7, h: 9.2, t: 0.8, print: 'MGW1232', finish: 'shield_can' }, { id: 'aerial1', x: 21.4, y: 65.8, w: 2, h: 2, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'front_end1', x: 17.4, y: 58.6, w: 2.8, h: 2.4, t: 0.6, print: 'FEM8245' }, { id: 'front_end2', x: 29.8, y: 58, w: 2.4, h: 2.8, t: 0.6, print: 'FEM5844' },
          ...[[18, 78.6], [24, 78.6], [-14.6, 78.8], [-8.2, 78.8]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 2.2, h: 1.2, t: 1.1, finish: 'contact_gold', dot: false })), { id: 'spring4', x: 9.8, y: 75, w: 1.2, h: 2.2, t: 1.1, finish: 'contact_gold', dot: false },
          { id: 'nfc', x: 30, y: 53, w: 2.6, h: 2.8, t: 0.55, print: 'NFC210' },
        ],
        coils: [...[24.2, 26.6].map((y) => ({ x: 3.6, y, w: 1.9, h: 1.3 })), { x: 10.4, y: 24.6, w: 1.2, h: 2 }, { x: 15.6, y: 24.8, w: 2, h: 1.6 }, { x: 25.8, y: 24.8, w: 2, h: 1.6 }, ...[67.6, 65.2].flatMap((y) => [-14.6, -11.8].map((x) => ({ x, y: y + 1.6, w: 1.9, h: 1.1 })))],
        cans: [
          { id: 'radio', x: 21.1, y: 33.75, w: 19.8, h: 13.9, t: 1.4, pits: [[-5.4, 2.6], [-5.4, -4.8]], outline: [[-9.9, -6.95], [4.5, -6.95], [4.5, -3.4], [9.9, -3.4], [9.9, 6.95], [3.3, 6.95], [0.9, 4.7], [-9.9, 4.7]] },
          { id: 'radio2', x: 17.9, y: 42.5, w: 15, h: 5.8, t: 1.4, pits: [[-4, 0], [3, 0]], outline: [[-7.5, -2.9], [4.6, -2.9], [7.5, -1], [7.5, 2.9], [-7.5, 2.9]] }, { id: 'radio3', x: 20.3, y: 49.6, w: 11, h: 6, t: 1.4, vents: [[-0.24, 0], [0.24, 0]] },
        ],
      },
      inner: { // screen side: processor with the memory on top, storage and modem under one shield
        density: 0.85, keep: [[12, 50, 32, 79]],
        chips: [
          { id: 'processor', x: 19.6, y: 38.2, w: 14.4, h: 14, t: 0.5, print: 'QUORK SD65G' }, { id: 'ram', slot: 'ram', x: 19.6, y: 38.2, w: 13.8, h: 13.2, t: 0.6, lift: 0.5 }, { id: 'storage', slot: 'storage', x: 22.4, y: 24.2, w: 11, h: 11.5, t: 0.95 }, { id: 'modem', x: 10.8, y: 24.2, w: 8.6, h: 10.6, t: 0.6, print: 'QUORK SD60M' },
          { id: 'power', slot: 'power_chip', x: 8.8, y: 34.8, w: 4.6, h: 5.2, t: 0.6, print: 'PMX65Q' }, { id: 'charge', slot: 'charge_chip', x: -23.4, y: 20.2, w: 5.4, h: 3.9, t: 0.6, print: 'SCP77 2003' }, { id: 'transceiver', x: 9.4, y: 41, w: 2.8, h: 2.8, t: 0.6, print: 'TRX546' },
          { id: 'codec', x: -12.4, y: 20, w: 3, h: 3, t: 0.6, print: 'DSP843' }, { id: 'wireless', x: -6.4, y: 20, w: 3, h: 3, t: 0.6, print: 'WPR5936' }, { id: 'camera_power', x: -8, y: 57.4, w: 3.6, h: 3.6, t: 0.6, print: 'DPS657' }, { id: 'secure', x: -4.4, y: 51.6, w: 3, h: 3, t: 0.55, print: 'STC1A3' }, { id: 'light', x: -8.2, y: 77, w: 2.4, h: 4, t: 1, finish: 'sensor_window', dot: false, balls: false },
        ],
        coils: [...[-18, -15.8].map((x) => ({ x, y: 20, w: 1.4, h: 2 })), ...[63, 66, 69].map((y) => ({ x: -8, y, w: 2, h: 1.6 }))], cans: [{ id: 'shield', slot: 'board_shield', x: 17.8, y: 32, w: 26.4, h: 27.6, t: 1.4, outline: [[-13.2, -10.4], [-9.8, -13.8], [9.6, -13.8], [9.6, -9.4], [13.2, -9.4], [13.2, 10], [9.4, 10.6], [9.4, 13.8], [-9.8, 13.8], [-9.8, 6.2], [-13.2, 6.2]], pits: [[-6, 4], [6, -4], [0, 9]] }],
      },
    },
    wet: 'port', wetSpots: [[12.2, 23.4, 9, 1], [-29.4, 22.6, 3, 1.4], [30, 50.4, 2.4, 1.6]], short: { side: 'front', x: 25.6, y: 27.4 }, scrape: [8, 45, 60, 3.4],
  },
};
