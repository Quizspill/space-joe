// Samwich Milkyway 20 Plus (names.companies.samwich.devices.milkyway20plus): the middle one of its year. Built like the Milkyway 20 and taken apart in the same order, but with
// its own board, a fourth camera that measures distance, a coil with a plug, and three small aerials for very fast radio (both long sides and the top).
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as small, screws } from './milkyway20.js';
const PH = 'PH000', top = 0.55, F = 2.27, I = small.inside;
const COIL = [[-30.2, 25.2], [-8.7, 24.9], [29.7, 25.2], [28.7, 43.5], [10.2, 53.9], [-13, 39.7]], UPPER = [[-21.8, 75.6], [-5.8, 66], [32.3, 67.4]], LOWER = [[-29.1, -72.7], [-6.7, -65.3], [4.3, -64.6], [27.7, -60.2], [30.6, -72.8]];
const open = ['back_glass', 'coil'], deep = [...open, 'board_cover'];

export const spec = {
  ...small, id: 'milkyway20plus', size: { w: 73.7, h: 161.9, d: 7.8 }, glassIn: 3.1,
  frame: { ...small.frame, flat: 2.2, lip: 3.25 },
  front: { active: 1.93, curve: 1.8, cut: { w: 4, h: 4, y: 75.8, lens: 0, r: 1.75 }, earpiece: { kind: 'edge', w: 11 } },
  back: { material: 'phone_milkyway20plus_back', curve: 3 },
  camera: {
    x: -18.4, y: 56.6, w: 24.8, h: 37.6, r: 5, high: 1.3, soft: 0.35, foot: 0.3, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    lenses: [{ name: 'main', x: -24.4, y: 0.8, r: 3.7, rise: -0.95 }, { name: 'ultrawide', x: -24.4, y: 13.2, r: 3.6, rise: -0.95 }, { name: 'tele', x: -24.4, y: -12.3, r: 3.7, rise: -0.95 }, { name: 'depth', x: -13.2, y: 0.8, r: 2.7, rise: -0.95 }],
    extras: { flash: { x: -13.2, y: 13.4, r: 1.8 }, sensor: { x: -13.2, y: 8.2, r: 1.4 }, mic: { x: -13.2, y: -12.3, r: 0.35 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [],
    buttons: [{ name: 'button_volume', side: 'right', y: 42.4, len: 19, w: 2 }, { name: 'button_power', side: 'right', y: 17.4, len: 11, w: 2 }],
    sim: { side: 'top', x: -19.5, len: 17.6, w: 2.4, z: 0.6, lift: 0.6, deep: 25 }, port: { w: 9.04, h: 3.26, deep: 6.9 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.55, x: [13.4, 15, 16.6, 18.2, 19.8, 21.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-14.5] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [13] }],
    bands: { top: [-9.6], left: [-67.7, 67.7], bottom: [-24.2, 24.2], right: [-67.7, 67.7] }, bandW: 1,
  },
  screenMaterial: 'phone_milkyway20plus_screen', batteryMaterial: 'phone_milkyway20plus_battery', boardMaterial: 'phone_milkyway20plus_board',
  variants: [{ ...small.variants[0] }, { ...small.variants[1] }, { id: 'gb256', gb: 256, ram: { gb: 12, print: 'RIMECO LP5 12GB' }, storage: { print: 'STASHA NV-256G' }, priceTimes: 1.16 }],
  colours: {
    grey: small.colours.grey, black: { back: '#1d1e21', bump: '#101012', metal: '#2a2b2e', band: '#1c1d1f' }, blue: small.colours.blue, deepblue: { back: '#2438b8', bump: '#141416', metal: '#2b46c8', band: '#1f349c' }, white: small.colours.white, red: small.colours.red,
  },

  inside: {
    z: I.z, plateMaterial: 'phone_plate', tornCable: 'buttons_right',
    plateHoles: [[-0.5, 75.5, 9.4, 5], [-18.4, -64.8, 21, 8.4], [2.3, 61, 5, 2.4, 0.6]], ribs: [[0.4, -59.9, 64, 0.8, 2.6]],
    coil: {
      x: -0.4, y: -18, r: 21, bracket: {
        z: 2.18, sheetZ: 2.71, paper: [-21.8, 29.8, 8.6, 8.4], paperMaterial: 'coil_label', springs: [[-29, 28.6], [29.6, 40.2]],
        plates: [[[-31.8, 23.6], [-16, 23.6], [-16, 26.6], [-11, 26.6], [-11, 23.2], [20.2, 23.2], [20.2, 29.4], [27, 29.4], [27, 23.6], [31.3, 23.6], [31.3, 27.4], [28, 30.6], [28, 37], [30.6, 39], [30.6, 45.4], [27, 45.4], [27, 52.6], [12.4, 52.6], [12.4, 55.8], [8, 55.8], [8, 53.2], [-3.4, 53.2], [-3.4, 47.2], [-2.2, 46.2], [-2.2, 42], [-3.6, 39.4], [-7, 38.6], [-9.6, 38.2], [-9.6, 42.2], [-16, 42.2], [-16, 35.6], [-27.6, 35.6], [-28.4, 31], [-31.8, 30]]],
        films: [[[-15.4, 27.4], [-6, 27.4], [-6, 24], [18.4, 24], [18.4, 27.4], [26.4, 31.6], [26.4, 48.4], [22.8, 51.4], [-2.6, 51.4], [-2.6, 47.8], [-1.4, 46.6], [-1.4, 41.4], [-4.6, 36.6], [-15.4, 35.4]], [[-4.2, 28.8], [14, 28.8], [16.6, 34.6], [22.6, 37], [22.6, 48], [3.8, 48], [3.4, 40], [0, 35], [-4.2, 33]]],
        sheet: [[-29.6, -70], [-11.2, -70], [-11.2, -63.4], [1, -63.4], [1, -60.2], [14.8, -59.4], [14.8, -44], [22.8, -34], [23.2, 8], [20.6, 16], [20.4, 22], [-21.4, 22], [-22.2, 8], [-22.2, -8], [-24.8, -15], [-24.8, -36], [-28, -40], [-32.8, -40.8], [-32.8, -54.8], [-29.6, -56]],
      },
    },
    lid: { plain: true, films: [[8, 62, 42, 22, 2], [1, -8, 60, 84, 3], [0, -66.6, 60, 20, 2]], leads: [], hooks: [] },
    battery: { foil: true, outline: [[-30.7, -58.6], [32.2, -58.6], [32.2, 16.8], [-30.7, 16.8]], r: 2.4, z: [-1.93, 2.2], belly: [1, -20], bellyR: [18, 30], guard: [2, 18.2, 0, 50], tape: [] },
    cameras: [
      { name: 'main', x: -24.4, y: 57.4, w: 13.6, h: 12.6, z: [-2, 1.9], comb: 0, face: 'shield_can', lensR: 5.2 }, { name: 'ultrawide', x: -24.4, y: 69.8, w: 10.4, h: 8.6, z: [-1.9, 1.5], comb: 0, print: 'MCM-12U', lensR: 4.2 },
      { name: 'tele', x: -24.4, y: 44.3, w: 13.6, h: 12.6, z: [-2, 1.9], comb: 0, face: 'shield_can', lensR: 5.2 }, { name: 'depth', x: -12.9, y: 57, w: 8.4, h: 9.6, z: [-1.6, 1.3], comb: 0, face: 'shield_can', lensR: 3.2 },
    ],
    cameraPlate: { square: true, z: 1.9, outline: [[-33.2, 37], [-16.8, 37], [-16.8, 51.2], [-8, 51.2], [-8, 62.6], [-15.4, 62.6], [-18.6, 65.4], [-18.6, 74.5], [-23.4, 74.5], [-25.4, 76], [-30.6, 76], [-30.6, 69.4], [-33.2, 67]], field: [-32.2, 50.6, 0.7, 20] },
    cameraBars: [],
    frontCamera: { x: 0, y: 74.1, w: 10.2, h: 8.6, z: [-1.6], modules: [{ name: 'camera', x: 0, y: 75.6, w: 5.4, h: 5.4, z: 1.8 }, { name: 'sensor', x: -3.6, y: 71.5, w: 2.4, h: 2.2, z: 1, window: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: [[-3.8, 53.4], [8.4, 53.4], [8.4, 67.6], [-3.8, 67.6]], z: [-1.85, 1.2], mouth: [2.3, 67.9, 6, 0.8], vent: [2.3, 60.6], contacts: [[-1.6, 55], [6.2, 55]] },
      {
        slot: 'loudspeaker', outline: [[-32.2, -76.9, 6.4], [33.2, -76.9, 6.4], [33.2, -60], [31.9, -58.7], [21.6, -58.7], [20.4, -60.6], [-30.8, -60.6], [-32.2, -62]], z: [1.65, 2.35], mouth: [-17.4, -78, 11, 1.2],
        window: [-20.3, -65.4, 11, 6.4], deep: [[-20, -72.6, 14, 7, -1.85]], contacts: [[4, -75.2], [20, -75.2]],
        aerials: {
          boxes: [[23.4, -65.6, 13.6, 1.2], [-3, -65.4, 1, 3.4], [-5.8, -68.8, 9, 1], [9.4, -67.6, 18.4, 0.8], [9.4, -70.4, 18.4, 0.8], [18.4, -69, 0.9, 3.4], [0.2, -69, 0.9, 3.4]], rings: [[23.8, -60.4], [12.4, -64.6], [-0.4, -67], [6.4, -68.4]],
          polys: [[[1.4, -62.8], [17.2, -62.8], [19.4, -64.2], [30, -64.2], [30, -62.2], [22.4, -62.2], [21.4, -61.4], [1.4, -61.4]]],
        },
      },
    ],
    motor: { x: 26.7, y: -67.4, w: 10, h: 8.6, z: [-1.93, 1.2], face: 0.88 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [{ joint: 'port_low', x: 8.2, y: -63.1, n: 66, z: -0.2 }, { joint: 'antenna_low', x: 17.9, y: -64.7, n: 20, a: 90, z: -0.2 }],
      board: {
        seed: 61, z: [-0.2, -0.75], edge: 'pcb_blue', colour: 'blue', outline: [[-11.2, -77.4], [26.4, -77.4], [28.4, -75.4], [28.4, -72.8], [21, -72.8], [21, -62.6], [24.4, -62.4], [24.4, -60.4], [0.6, -60.4], [0.6, -65.4], [-8.2, -65.6], [-8.2, -72.2], [-11.2, -73.2]],
        holes: [[-6.9, -74.3, 0.75], [6.8, -74.3, 0.75], [15.2, -70.5, 0.75], [4.3, -66.9, 1.2], [-6.7, -67.4, 0.9]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.55, keep: [[-5.2, -78, 5.1, -71.4]], chips: [
          { id: 'tuner', x: 13.2, y: -66.6, w: 3.4, h: 2.6, t: 0.6, finish: 'shield_can', dot: false }, { id: 'mic', x: 14.6, y: -74, w: 2.6, h: 3.6, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: 17.8, y: -73.8, w: 2.3, h: 2.3, t: 0.5, print: 'PM946' },
          { id: 'switch', x: 24.6, y: -74.6, w: 2, h: 2, t: 0.5, print: 'PM616' }, { id: 'guard', x: 10, y: -73.8, w: 1.6, h: 2.2, t: 0.45, print: 'AMP537' }, ...[9.8, 20, 24.8].map((x, i) => ({ id: `spring${i}`, x, y: -76.6, w: 2.2, h: 1, t: 1.1, finish: 'contact_gold', dot: false })),
        ], coils: [{ x: -0.5, y: -69.8, w: 1.2, h: 2 }, { x: 2, y: -69.8, w: 1.2, h: 2 }, { x: 9.8, y: -67, w: 1.3, h: 2 }] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12, pts: [[14.2, 22.6, 2.05], [14.2, 20, F], [14.1, 6, F], [13.8, -10, F], [13, -22, F], [9.8, -34, F], [8.4, -43, F], [8.2, -52, F], [8.2, -57.2, F]], marks: [[14.1, 13.4, 9, 9, F + 0.08, 'MAIN \u25b2'], [8.3, -46, 9, 9, F + 0.14, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 3.6, pts: [[23.6, 22.8, 1.9], [23.7, 20, F], [26, 13, F], [27.9, 6, F], [28.2, -4, F], [28, -30, F], [26, -36, F], [20, -44, F], [18.2, -49, F], [17.9, -54, F], [17.9, -57.2, F]], marks: [[28.2, -8, 2.4, 20, F + 0.05]] },
    ],
    waves: [{ slot: 'wave_left', x: -32.8, y: -22.2, w: 2, h: 23, z: [-1.9, 1.6] }, { slot: 'wave_right', x: 32.9, y: 40.6, w: 2, h: 23, z: [-1.9, 1.6] }, { slot: 'wave_top', x: 20.3, y: 69.5, w: 18.4, h: 6.6, z: [top + 0.02, 1.5], flat: true }],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 11, to: 52, at: [17.4, 36.6, 48.2] }],
    fingers: [[33.2, -8, 90], [33.2, -36, 90], [-26, -76.7, 0]], antennas: [],
    cables: [
      { joint: 'screen', w: 11, pts: [[-14, -63.2, -2.3], [-14, -61.6, -1.5], [-14, -60, 0.6], [-14, -58.8, 1.8], [-14, -57.2, F], [-14, -54, F], [-13.6, -44, F], [-10.6, -35, F], [-4, -25, F], [-1.2, -16, F], [-0.4, -4, F], [0, 10, F], [0.1, 20, F], [0.1, 22.8, 1.9]] },
      { joint: 'port', from: 'port_cable', w: 12, pts: [[14.2, 22.4, 2.06], [14.2, 24.4, 1.6]] }, { joint: 'port_low', from: 'port_cable', w: 12, pts: [[8.2, -57.4, F], [8.2, -58.9, 1.7], [8.2, -60.2, 1.2], [8.2, -61.4, 1]] },
      { joint: 'antenna', from: 'antenna_cable', w: 3.4, pts: [[23.6, 22.6, 1.92], [23.6, 24.4, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 3.4, pts: [[17.9, -57.4, F], [17.9, -58.9, 1.7], [17.9, -60.4, 1.1], [17.9, -61.6, 0.95]] },
      { joint: 'battery', w: 3.4, pts: [[-14.8, 15.6, 1.2], [-14.8, 20, 1.4], [-14.8, 25.4, 1.44]] }, { joint: 'coil', w: 3, pts: [[-19.6, 21.4, 2.62], [-19.6, 24, 2], [-19.6, 26, 1.6]] },
      { joint: 'wave_left', from: 'wave_left', w: 3, pts: [[-31.6, -13.6, 1.3], [-30.4, -13, 1.9], [-28.8, -10.4, F], [-28.2, -5, F], [-28, 4, F], [-26.4, 12, F], [-24.8, 18, F], [-24.6, 23, F], [-24.6, 25.4, 1.7]] }, { joint: 'wave_right', from: 'wave_right', w: 3, pts: [[31.8, 33, 1.2], [30.4, 33, 1.5], [28.8, 33, 1.5]] },
      { joint: 'wave_top', from: 'wave_top', w: 2.6, pts: [[13.7, 66.6, 1], [13.7, 64.6, 1.3]] }, { joint: 'buttons_right', w: 1.8, pts: [[-33.8, 31.8, 0], [-32.6, 32.4, 1], [-29.6, 33.2, 1.5]] },
      { joint: 'front_camera', w: 4, pts: [[-4.4, 73, 1.1], [-6, 72, 1.5]] }, { joint: 'camera_main', w: 6, pts: [[-23.4, 38.6, -1.3], [-22.8, 34.6, -1.28]] }, { joint: 'camera_wide', w: 2.4, pts: [[-19, 71.4, -1.2], [-15, 71.6, -1.24]] },
      { joint: 'camera_depth', from: 'rear_camera', w: 4, pts: [[-13, 52.6, -1.1], [-12.8, 49.6, -1.2]] },
    ],
    covers: [{
      slot: 'board_cover', under: 'coil', z: 1.86, t: 0.45, material: 'port_insert', print: 'UMF20', label: [-6.2, 50.4, 3.6, 3.6], windows: [[20.3, 69.5, 19, 7.2]],
      outline: [[-16.2, 43.4], [-9.2, 43.4], [-3.8, 48.8], [-3.8, 53.8], [7.4, 53.8], [7.4, 56.4], [13, 56.4], [13, 53.4], [27.6, 53.4], [27.6, 46.6], [30.6, 46.6], [30.6, 57.6], [33.8, 58.8], [33.8, 77.2, 4], [-23.4, 77.2], [-23.4, 74.2], [-10.4, 74.2], [-10.4, 62.6], [-7.4, 62.4], [-7.4, 50.8], [-16.2, 50.8]],
      aerials: {
        boxes: [[15, 64.4, 15, 0.6], [-6, 63.4, 6.4, 0.9], [-2.7, 66.6, 0.9, 7.2], [1, 69.8, 8.2, 0.9], [2.8, 67.6, 9.6, 0.9], [7.4, 69.2, 0.9, 3], [4.4, 59.6, 0.9, 5.6], [10.4, 62, 13, 0.9], [16.6, 59.4, 0.9, 5.4], [8, 57.6, 8, 0.8], [25.2, 61.2, 8, 0.9], [20.4, 59.6, 0.9, 3.8], [24.8, 58, 9.4, 0.8], [25.4, 63.2, 6, 0.8], [31.8, 72.2, 0.8, 3.4]],
        rings: [[7.6, 71.2], [16.6, 56], [12.6, 58], [29.4, 61.2]], polys: [],
      },
    }],
    screws: [
      ...screws('coil', 'coil', COIL, 4, 2.33, { post: false }), ...screws('cover', 'board_cover', UPPER, 4, 2.31, { under: 0.45 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 4, 2.33, { under: 0.7 }), ...screws('wave_left', 'wave_left', [[-32.9, -7.3], [-32.9, -37.2]], 3.4, 1.7), ...screws('wave_right', 'wave_right', [[32.9, 55.5], [33, 25.6]], 3.4, 1.7),
      { id: 'board', part: 'board', x: -31.3, y: 66.8, mm: 4, z: 1.9, under: 0.45, drive: PH }, { id: 'board', part: 'board', x: -29.4, y: 29, mm: 2.6, z: top, drive: PH, post: false }, ...screws('port', 'port', [[-6.9, -74.3], [6.8, -74.3], [15.2, -70.5]], 3.4, -0.2, { post: false, mm: 1.7 }),
    ],
    screen: { z: 2.5, foil: 'phone_copper', sheet: [[-31, -56], [31, -56], [31, 69], [-31, 69]], driver: { x: 18.4, y: -64.8, w: 20, h: 7.8 }, driverChips: [[-6, 0, 6.6, 6.6], [7, -1, 3.2, 2.2]], hooks: [], pads: [[33, 12], [33, -8], [-33, -14], [-33, 20]], sensor: { x: -8, y: 75 } },
    order: {
      parts: { ...I.order.parts, wave_left: { under: open }, wave_right: { under: open }, wave_top: { on: 'board', under: deep, bond: ['tape', 1] } },
      joints: { ...Object.fromEntries(Object.entries(I.order.joints).filter(([k]) => k !== 'earpiece')), battery: ['back_glass'], coil: ['back_glass'], wave_left: open, wave_right: open, wave_top: deep, camera_depth: ['board'] },
    },
    simReader: { x: 19.5, y: 64.5, w: 24.4, h: 16.2, a: 90, low: true, cards: 2 },
  },

  board: {
    seed: 60, z: [top, -0.15], edge: 'pcb_blue', colour: 'blue',
    outline: [[-28.4, 23.4], [-11.4, 23.4], [-11.4, 27.4], [-6.2, 27.4], [-6.2, 23.4], [27.2, 23.4], [27.2, 27.8], [31, 27.8], [31, 69.8], [33.4, 69.8], [33.4, 74.2], [30.4, 77.2], [14, 77.2], [14, 74.6], [10.6, 74.6], [10.6, 77.2], [6.6, 77.2], [6.6, 69], [9.6, 68.6], [9.6, 56.4], [12, 55.8], [12, 51.8], [-4.8, 51.8], [-4.8, 63.8], [-7.6, 64.2], [-7.6, 68], [-5.8, 68.4], [-5.8, 77.4], [-18.4, 77.4], [-18.4, 62.4], [-7.8, 62.4], [-7.8, 51], [-16.4, 51], [-16.4, 36.2], [-30.8, 36.2], [-30.8, 27.2], [-28.4, 27.2]],
    holes: [[-13, 39.7, 0.75], [-29.4, 29, 0.75], [28.7, 43.5, 0.75]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'screen', x: 0.1, y: 25.9, n: 66 }, { joint: 'port', x: 14.2, y: 25.9, n: 66 }, { joint: 'antenna', x: 23.6, y: 27.2, n: 20, a: 90 }, { joint: 'battery', x: -14.8, y: 29.6, n: 8, W: 3, pitch: 0.5 }, { joint: 'coil', x: -19.6, y: 28.4, n: 16, a: 90 }, { joint: 'wave_left', x: -24.6, y: 28.4, n: 20, a: 90 },
      { joint: 'buttons_right', x: -26, y: 33.4, n: 10 }, { joint: 'wave_right', x: 26.9, y: 33, n: 18, a: 90 }, { joint: 'front_camera', x: -8.4, y: 71.2, n: 34, a: 90 }, { joint: 'wave_top', x: 13.7, y: 61.4, n: 14 },
      { joint: 'camera_main', side: 'under', x: -21.6, y: 30.6, n: 40 }, { joint: 'camera_wide', side: 'under', x: -11.6, y: 71.8, n: 20, a: 90 }, { joint: 'camera_depth', side: 'under', x: -12.6, y: 46.6, n: 20 },
    ],
    faces: {
      front: {
        density: 0.9, keep: [[10.4, 65.8, 30.2, 73.4]],
        chips: [
          { id: 'processor', x: 4.8, y: 38, w: 14, h: 13.6, t: 0.5, print: 'QUORK SD65G' }, { id: 'ram', slot: 'ram', x: 4.8, y: 38, w: 13.4, h: 12.8, t: 0.6, lift: 0.5 }, { id: 'storage', slot: 'storage', x: 17.6, y: 37.4, w: 8.4, h: 10.8, t: 0.95 },
          { id: 'power', slot: 'power_chip', x: -5, y: 38, w: 3.4, h: 3.2, t: 0.6, print: 'SPM981 A2' }, { id: 'charge', slot: 'charge_chip', x: -8.4, y: 32.8, w: 3, h: 4, t: 0.6, print: 'SCP77 2003' }, { id: 'memory_power', x: 10, y: 48, w: 3.6, h: 2.6, t: 0.55, print: 'PM616' },
          { id: 'lamp', x: -13.6, y: 70, w: 3, h: 3.6, t: 1.5, finish: 'flash_lens', balls: false, dot: false }, { id: 'mic_can', x: -13, y: 74.8, w: 3.2, h: 2.2, t: 0.8, finish: 'shield_can', dot: false },
          { id: 'emitter', x: -13.6, y: 65, w: 6, h: 4.2, t: 1.5, finish: 'shield_can', dot: false, balls: false }, { id: 'emitter_eye', x: -13.2, y: 65, w: 2, h: 2.3, t: 0.1, lift: 1.48, finish: 'contact_gold', dot: false, balls: false },
          { id: 'compass', x: 2.6, y: 49.2, w: 2.4, h: 2, t: 0.55, print: '6AXIS' }, { id: 'sound', x: -14.2, y: 33.7, w: 2.4, h: 2, t: 0.55, print: 'AMP537' }, { id: 'transceiver', x: 17, y: 53, w: 3.8, h: 3, t: 0.65, finish: 'shield_can', dot: false },
          { id: 'front_end1', x: 14.6, y: 57.8, w: 2.6, h: 2.2, t: 0.6, print: 'FEM8245' }, { id: 'front_end2', x: 19, y: 58, w: 2.2, h: 2.6, t: 0.6, print: 'FEM5844' }, { id: 'aerial1', x: 18.6, y: 63.4, w: 2, h: 2, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'aerial2', x: 27.6, y: 63.4, w: 2, h: 2, t: 0.7, finish: 'contact_gold', dot: false },
          ...[[16.8, 76.2], [22.6, 76.2], [-16.6, 76.4], [-7.4, 76.4]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 2.2, h: 1.2, t: 1.1, finish: 'contact_gold', dot: false })),
          { id: 'motion', x: 27.4, y: 48, w: 2.4, h: 3, t: 0.6, print: '6AXIS' }, { id: 'nfc', x: 28.4, y: 38.6, w: 2.8, h: 2.8, t: 0.55, print: 'NFC210' }, { id: 'display_power', x: -13.4, y: 46.2, w: 2.6, h: 2.6, t: 0.5, print: 'PM946' },
        ],
        coils: [...[31.4, 33.2, 35].map((y) => ({ x: -4.8, y, w: 2.2, h: 1.3 })), ...[-12.2, -10.8].map((x) => ({ x, y: 37, w: 1.1, h: 2 })), { x: 15.4, y: 48, w: 1.4, h: 2 }],
        cans: [{ id: 'shield', slot: 'board_shield', x: 10.8, y: 39.6, w: 27, h: 21.6, t: 1.4, pits: [[-10.8, 5.2], [-9.2, -5.4], [-7.6, -4.6], [-6.4, -6.6], [-5.6, -8.4], [7.6, -8.6], [6.2, 8], [6.8, 6.2], [8, 4.4], [9.8, 5]], outline: [[-13.4, -10.7], [9.6, -10.7], [13.4, -8.4], [13.4, 10.7], [-5.4, 10.7], [-6.4, 8.2], [-13, 8.2], [-13.4, 3.6]] }, { id: 'radio', x: 26, y: 56.6, w: 8.4, h: 9, t: 1.1 }],
      },
      inner: {
        density: 0.85, keep: [[11, 52, 28, 77]],
        chips: [
          { id: 'modem', x: 2, y: 38, w: 11.6, h: 11, t: 0.6, print: 'QUORK SD60M' }, { id: 'radio_power', x: 13, y: 42, w: 5, h: 5, t: 0.6, print: 'PMX65Q' }, { id: 'transceiver', x: 20, y: 37, w: 5, h: 4.6, t: 0.6, print: 'TRX546' }, { id: 'codec', x: 13, y: 34, w: 4.4, h: 4.2, t: 0.6, print: 'DSP843' },
          { id: 'wifi', x: -10, y: 33.6, w: 5, h: 5, t: 0.6, print: 'MGW1232' }, { id: 'wireless', x: -8.4, y: 39.6, w: 3.6, h: 3.6, t: 0.6, print: 'WPR5936' }, { id: 'secure', x: 29.2, y: 47, w: 2.6, h: 3, t: 0.55, print: 'STC1A3' },
        ],
        coils: [{ x: -14.6, y: 31, w: 1.7, h: 1.9 }, { x: -14.6, y: 33.6, w: 1.7, h: 1.9 }], cans: [{ id: 'modem', x: 11, y: 37.8, w: 31, h: 24, t: 1.1 }],
      },
    },
    wet: 'port', wetSpots: [[14.2, 28.2, 9, 1], [-26, 30.6, 3, 2], [28.6, 35.6, 2.4, 1.6]], short: { side: 'front', x: 27, y: 36.6 }, scrape: [-14, 43, 60, 3.4],
  },
};
