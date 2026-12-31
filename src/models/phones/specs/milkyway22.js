// Samwich Milkyway 22 (names.companies.samwich.devices.milkyway22): the small one of its year. Opens from the back, flat glass with the wrap-round camera corner of the
// Milkyway 21, but smaller all round. The main board is two boards on top of each other; the lower one is smaller, with a tongue at its lower left that carries the plug of the side
// keys. The motor sits in the loudspeaker cover, the aerial at the right edge lies flat under the back.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as base, screws } from './milkyway21.js';
const PH = 'PH000', top = 0.65, LOW = -0.5, F = 2.12, I = base.inside;
const COIL = [[-5.85, 47], [25.4, 46.5], [-16, 35.5], [29.3, 30.9], [-26.3, 23.9], [-4.8, 23.4]], COVER = [[-19.4, 67.8], [25.3, 66.8], [-3, 57.2], [-11.9, 51.3]], EAR = [[6.9, 66], [17.1, 66.2]];
const LOWER = [[-30.4, -50], [-5, -49.9], [26.15, -50.2], [7.9, -57], [-29.5, -63.4], [29.6, -62.9], [-9.4, -67]], PORT = [[-7, -61.3], [5.8, -61.4], [25.4, -58.4]];
const open = ['back_glass', 'coil'], deep = [...open, 'board_cover'], low = [...open, 'loudspeaker'];
/** A stepped shield given by its corners on the board (turned: on the side that is seen from the front). */
export const can = (o, pts, turned) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x = (Math.min(...xs) + Math.max(...xs)) / 2, y = (Math.min(...ys) + Math.max(...ys)) / 2, local = pts.map(([u, v]) => [turned ? x - u : u - x, v - y]); return { ...o, x, y, w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), outline: turned ? local.reverse() : local }; };
const RIGHT = [[-7.6, 22.2], [-7.2, 24.3], [-4.9, 25.6], [-2.6, 24.3], [-1.2, 22.2], [26.5, 22.2], [27.6, 23.3], [27.6, 42.9], [26.9, 44.1], [23.8, 44.5], [23.2, 47.7], [-2.7, 47.7], [-3.5, 45.5], [-5.2, 44.8], [-6.9, 45.5], [-7.6, 47.7], [-11.5, 47.7], [-12.9, 46.6], [-12.9, 32.9], [-16, 32.5]];

export const spec = {
  ...base, id: 'milkyway22', size: { w: 70.6, h: 146, d: 7.6 }, glassIn: 3,
  frame: { ...base.frame, flat: 2.15, lip: 3.15, shelf: 2.6 },
  front: { active: 2.35, curve: 0.7, cut: { w: 3.9, h: 3.9, y: 67.5, lens: 0, r: 1.7 }, earpiece: { kind: 'edge', w: 11 } },
  back: { material: 'phone_milkyway22_back', curve: 3 },
  camera: {
    ...base.camera, x: -25.05, y: 48.5, w: 20.5, h: 49, high: 1.2, wrap: { x: -14.8, y: 24, r: 5 },
    lenses: [{ name: 'main', x: -24, y: -1, r: 4.9, rise: -0.86 }, { name: 'ultrawide', x: -24, y: 13.4, r: 4.9, rise: -0.86 }, { name: 'tele', x: -24, y: -15.4, r: 4.9, rise: -0.86 }],
    extras: { flash: { x: -7.9, y: 13.2, r: 1.9, flat: true }, mic: { x: -7.9, y: 5.1, r: 0.8, flat: true } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 27.2, len: 17.8, w: 2 }, { name: 'button_power', side: 'right', y: 5, len: 10.6, w: 2 }],
    sim: { side: 'bottom', x: -16, len: 13.8, w: 2.4, z: 0.45, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.55, x: [13.4, 15.2, 17, 18.8, 20.6, 22.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-7.7] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [8.5] }],
    bands: { top: [], left: [-59, 59], bottom: [-23.9, 23.9], right: [-59, 59] },
  },
  screenMaterial: 'phone_milkyway22_screen', batteryMaterial: 'phone_milkyway22_battery', boardMaterial: 'phone_milkyway22_board',
  colours: Object.fromEntries(Object.entries({ // back glass, metal
    black: ['#1f2022', '#2b2c2f', '#1b1c1e'], white: ['#eeefef', '#d3d5d8', '#bcbec2'], green: ['#3b4a42', '#33423a', '#25312b'], pink: ['#e9c6b8', '#e0ab95', '#c69280'],
    graphite: ['#54575c', '#4c4f54', '#3a3c40'], sky: ['#b4cddc', '#a3c0d1', '#8caabc'], violet: ['#a9a2c4', '#a096bf', '#877da8'], cream: ['#f0e9d8', '#e0d5bc', '#c8bda4'], purple: ['#c3b5d3', '#b7a5cb', '#9d8bb2'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: '#141416', metal, band }])),

  inside: {
    z: { plate: [-2.1, -1.9], top: 2.2 }, plateMaterial: 'phone_plate', tornCable: 'buttons_right',
    plateHoles: [[0, 65.4, 9.4, 8.6], [-20.4, -53.4, 13, 6.6], [12, 60.6, 5, 1.6, 0.6]], ribs: [[0.9, -47.1, 60, 0.7, 2.4]],
    coil: {
      x: -3, y: -11, r: 23.4, bracket: {
        z: 2.03, sheetZ: 2.61, paper: [[-27.2, -54.4], [-8.6, -54.4], [-8.6, -46.2], [-6.4, -45.2], [-6.4, -44], [-27.2, -44]], paperMaterial: 'paper_blue', filmMaterial: 'paper_blue', springs: [],
        plates: [[[-32, 22.6], [-12.4, 22.6], [-12.4, 24.6], [-8, 24.6], [-7.6, 21.8], [-2.2, 21.8], [-2, 23], [31.4, 23], [31.4, 30.6], [30.6, 32], [26.4, 32.4], [26.4, 34], [27.2, 34.4], [27.2, 38.6], [26, 41], [26, 44], [27.2, 44.6], [27.2, 48.6], [26, 49.7], [23.8, 49.7], [-1.4, 49.7], [-1.6, 48.4], [-3.4, 48.8], [-11.4, 48.8], [-11.4, 45.4], [-9.6, 42.6], [-6.8, 42.4], [-6.8, 31.6], [-11.8, 31.6], [-12, 33.6], [-14.2, 35], [-14.2, 36.8], [-18, 36.8], [-18, 33.2], [-13.6, 31], [-13.6, 28.2], [-14.2, 25.6], [-32, 25.6]]],
        films: [[[-11.8, 23.4], [-7.9, 23.4], [-7.6, 27.4], [-3, 27.4], [-2, 23.4], [23.9, 23.4], [23.9, 42.6], [21.6, 45], [21.4, 47.1], [0.8, 47.1], [0.4, 42], [-1.6, 40.6], [-2.1, 31], [-3.4, 29.7], [-5.8, 29.7], [-7.2, 31], [-11.8, 31]]],
        patches: [[6, 40.9, 7.4, 5.8], [16.6, 40.9, 8.6, 5.8], [5.6, 33.2, 8.6, 5], [16.6, 33.2, 8.6, 5]], sheetHoles: [],
        sheet: [[-28, -54.6], [-8, -54.6], [-8, -46.6], [-6.6, -45.6], [0.8, -45.6], [2.2, -46.8], [2.2, -54.6], [11.8, -54.7], [12.8, -59.8], [22.8, -59.8], [22.8, -50.8], [16.6, -49.2], [16.4, -19], [24.2, -9], [24.2, 20.6], [-19, 20.6], [-24.8, 11.4], [-28, 10]],
      },
    },
    lid: { plain: true, films: [[14, 56, 32, 24, 2], [1, -10, 56, 66, 3], [0, -59, 56, 16, 2]], leads: [], hooks: [] },
    battery: { foil: true, outline: [[-29, -46.2], [31.2, -46.2], [31.2, 20.8], [-29, 20.8]], r: 2, z: [-1.88, 2.09], belly: [1, -13], bellyR: [18, 27], guard: [1.6, 21.4, 0, 30], tape: [] },
    cameras: [
      { name: 'main', x: -24, y: 47.5, w: 14.2, h: 14.6, z: [-1.85, 1.75], comb: 0, face: 'shield_can', lensR: 5.8 }, { name: 'ultrawide', x: -24, y: 61.9, w: 11, h: 10, z: [-1.8, 1.4], comb: 0, print: 'MCM-12U', lensR: 4.2 },
      { name: 'tele', x: -24, y: 33.1, w: 11.6, h: 10.8, z: [-1.85, 1.7], comb: 0, face: 'shield_can', lensR: 4.2 },
    ],
    cameraPlate: { square: true, z: 1.85, outline: [[-32.5, 26], [-17.6, 26], [-17.6, 33], [-14, 33], [-14, 55.8], [-17.6, 56.4], [-17.6, 68.2], [-30.6, 68.2], [-30.6, 62, 0.8], [-32.5, 62, 0.8]], field: [-22, 26.8, 6, 0.8] },
    cameraBars: [],
    frontCamera: { x: 0, y: 64.6, w: 9.2, h: 9.6, z: [-1.6], modules: [{ name: 'camera', x: 0, y: 67.5, w: 5.4, h: 4, z: 1.5 }] },
    speakers: [
      { slot: 'earpiece', outline: [[5.2, 59.6], [18.3, 59.6], [18.3, 70], [5.2, 70]], z: [-1.6, 1.95], mouth: [11.8, 69.7, 6, 0.8], window: [12.4, 64.9, 6.8, 6.4], deep: [[12, 64.8, 7.6, 8, -1.75]], contacts: [] },
      { // the whole lower cover: speaker box and motor on the left under a steel frame, printed aerial lines on the rest
        slot: 'loudspeaker', outline: [[-31.7, -62.8], [-28, -67.6], [-24.8, -67.8, 0.9], [-24.8, -69.6, 0.9], [22.4, -69.6, 1], [24.4, -67.2, 1], [31.7, -65], [31.7, -48.4], [-31.7, -48.4]], z: [1.5, 2.2], mouth: [-17.9, -69.9, 11, 1.2],
        window: [-19.3, -60.1, 10, 3.6], deep: [[-18.4, -59.9, 17, 4.8, -1.8]], contacts: [[2, -67.2], [27, -65.4]], print: 'NA22 D2A', label: [2.7, -59.9, 4.2, 4.2], through: [[-18.6, -65, 9.2, 4.8]],
        aerials: { boxes: [[-19.3, -57, 17, 0.8], [-27, -61, 0.8, 7.6], [-12.2, -62.2, 0.8, 9.6], [-24.8, -64.8, 3.6, 0.8], [17, -64, 12, 1], [23.4, -62, 1, 4], [28.4, -54.6, 1, 9], [25.8, -53, 4.4, 0.9]], rings: [[-6.9, -61.8], [-1.8, -61.5], [21.4, -66.2]], polys: [] },
      },
    ],
    motor: { print: 'H22 M0', x: -18.6, y: -65, w: 8.6, h: 4.2, z: [-1.88, 1.9], face: 0.88 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [{ joint: 'port_low', x: 10.3, y: -50.9, n: 62, z: 0.05 }, { joint: 'antenna_low', x: 20.4, y: -52, n: 20, a: 90, z: 0.05 }],
      board: {
        seed: 78, z: [0.05, -0.5], edge: 'pcb_blue', colour: 'blue', outline: [[-8.5, -69.4], [22, -69.4], [22.8, -67], [29, -66.6], [29, -65.2], [27.5, -64], [27.5, -61.6], [29.4, -59.4], [31.6, -58.8], [31.6, -51.6], [28.4, -51.4], [27, -52.6], [24.4, -52.2], [23.4, -49.4], [22.8, -48.8], [-1.4, -48.8], [-2, -59.4], [-8.6, -59.4]],
        holes: [...PORT.map((p) => [...p, 0.75]), [7.9, -57, 1.2]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.6, keep: [[-5, -70, 5.2, -64.4]], chips: [
          { id: 'tuner', x: 15.9, y: -59.6, w: 3.3, h: 4, t: 0.6, finish: 'shield_can', dot: false }, { id: 'mic', x: 7.8, y: -65.2, w: 2.5, h: 3.4, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: 13.8, y: -64.9, w: 1.9, h: 1.9, t: 0.5, print: 'PM946' }, { id: 'switch', x: 16.9, y: -65.1, w: 1.8, h: 1.8, t: 0.5, print: 'PM616' },
          { id: 'motor_driver', x: 19.7, y: -64.7, w: 2, h: 2.4, t: 0.5, print: 'DPS657' }, { id: 'guard', x: 24.1, y: -63.4, w: 1.7, h: 2, t: 0.45, print: 'AMP537' }, { id: 'guard2', x: 27.4, y: -54.8, w: 1.6, h: 1.6, t: 0.45, print: 'AMP537' }, { id: 'aerial', x: 29.9, y: -57, w: 1.8, h: 2.8, t: 0.9, finish: 'contact_gold', dot: false },
          ...[[12.8, -68.4], [16.6, -68.4], [20.4, -68.4], [27, -65.8]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 2.6, h: 1, t: 1.1, finish: 'contact_gold', dot: false })),
        ], coils: [[0.9, -50.7], [0, -55.2], [1.9, -55.2], [3.7, -56.4], [-4, -60.6]].map(([x, y]) => ({ x, y, w: 1.1, h: 2 })) } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12, pts: [[18.6, 21.6, 1.95], [18.6, 19.4, F], [17.8, 9, F], [15.4, -2, F], [12.8, -14, F], [11.4, -28, F], [10.4, -40, F], [10.3, -46.6, F]], marks: [[17.9, 11.4, 7, 7, F + 0.08, 'MAIN \u25b2'], [12.4, -18, 4, 12, F + 0.08], [10.4, -40, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 4.4, pts: [[28.2, 21.4, 1.85], [28.2, 19, F], [28.6, 14, F], [28.8, 8, F], [28.8, -22, F], [27.6, -28, F], [22.6, -37, F], [20.6, -42, F], [20.4, -46.6, F]], marks: [[28.8, -2, 3.2, 20, F + 0.05]] },
    ],
    waves: [{ slot: 'wave_left', x: -31.6, y: -25.7, w: 1.9, h: 22.6, z: [-1.88, 1.4] }, { slot: 'wave_right', x: 30.1, y: 46, w: 3, h: 23, z: [-1.88, 1.3], flat: true }],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: -1, to: 36, at: [5, 22, 32] }],
    fingers: [[31.7, -14, 90], [31.7, -34, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 12, pts: [[-20.2, -51.8, -2.2], [-20.2, -50.6, -1.4], [-20.2, -49, 0.5], [-20.2, -47.8, 1.6], [-20.2, -46.4, F], [-20.2, -43.6, F], [-19.8, -36, F], [-16.8, -26, F], [-14.6, -14, F], [-12.4, -2, F], [-6, 7, F], [2, 13, F], [5, 19.4, F], [5.3, 21.6, 1.95]] },
      { joint: 'port', from: 'port_cable', w: 12, pts: [[18.6, 21.4, 1.96], [18.6, 23, 1.7]] }, { joint: 'port_low', from: 'port_cable', w: 12, pts: [[10.3, -46.8, F - 0.05], [10.3, -47.8, 1.35], [10.3, -49, 1.15]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[28.2, 21.2, 1.86], [28.2, 22.6, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[20.4, -46.8, F - 0.05], [20.4, -47.8, 1.3], [20.4, -49.4, 1.05]] },
      { joint: 'battery', w: 3.4, pts: [[-19.6, 19.6, 0.2], [-19.4, 22, 1.1], [-18, 24.6, 1.6], [-15, 25.2, 1.7], [-13, 25.2, 1.6]] }, { joint: 'coil', w: 3.8, pts: [[-9.3, 31, 2.1], [-9.3, 33.6, 2], [-9.2, 36, 1.7]] },
      { joint: 'wave_left', from: 'wave_left', w: 3, pts: [[-30.7, -15.4, 1.3], [-29.8, -14.4, 1.9], [-27.4, -11, F], [-25.4, -4, F], [-23.8, 8, F], [-22.4, 17, F], [-19, 24, 1.95], [-15, 28.4, 1.9], [-11.6, 30.9, 1.65]] }, { joint: 'wave_right', from: 'wave_right', w: 3, pts: [[28.6, 36.4, 1.35], [27.4, 36.4, 1.55], [26, 36.4, 1.55]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-32, 17.6, -0.4], [-30.6, 19.4, 0], [-27, 21.6, 0.3], [-23.4, 23, 0.35]] },
      { joint: 'front_camera', w: 4, pts: [[3, 60, 1], [3.3, 58, 1.5]] },
      { joint: 'camera_main', w: 5, pts: [[-16.6, 42.3, -1.6], [-13.4, 42.3, -1.7]] }, { joint: 'camera_tele', w: 5, pts: [[-18.4, 31.8, -1.6], [-13.6, 31.8, -1.7]] }, { joint: 'camera_wide', w: 4, pts: [[-18.6, 61, -0.7], [-16.4, 61, -0.6]] },
    ],
    covers: [{ // black plastic over the top of the main board, with printed aerial lines and a foam ring round the light sensor
      slot: 'board_cover', under: 'coil', z: 1.62, t: 0.5, material: 'port_insert', print: 'NA22 D2A', label: [25.2, 61.8, 4.4, 4.4],
      outline: [[-13.9, 47.8], [-10.2, 47.8], [-9.6, 50.2], [28.8, 50.2], [28.8, 59], [31.6, 59.4], [31.6, 65.6], [29.4, 68.8], [22.8, 69.6], [22.8, 67.4], [18.7, 67.2], [18.7, 59.3], [5, 59.3], [4.8, 69.6], [-23.4, 69.6], [-23.4, 68.2], [-20.8, 65.8], [-16.4, 65.8], [-16.4, 57.2], [-13.9, 56.6]],
      windows: [[-8.9, 67.4, 3.8, 3.2], [-7.9, 61.7, 3.4, 5.6]],
      boxes: [['foam_tape', -7.85, 53.6, 7.4, 7.4, 2.1, 2.55], ['port_insert', -7.85, 53.6, 3.8, 3.8, 2.54, 2.58], ['sensor_window', -7.85, 53.6, 1.2, 1.2, 2.57, 2.6]],
      aerials: {
        boxes: [[-2.2, 61.8, 0.9, 13.4], [-3.3, 68.1, 3, 1], [3.2, 53.2, 10, 1.1], [8.1, 55, 1, 5.4], [6, 57.8, 5, 0.8], [2.6, 66.2, 3.4, 0.9], [18.6, 54.6, 9.4, 7.4], [22.9, 61.4, 0.9, 5.6], [20.6, 58.8, 5, 1], [23.8, 54, 1.6, 2.8], [0.4, 51, 4, 0.7]], rings: [[4.4, 52.2], [21.8, 53], [29.2, 61.4]],
        polys: [[[3.6, 57.4], [4.4, 57.4], [4.4, 61.8], [2.6, 63.9], [2, 63.3], [3.6, 61.4]]],
      },
    }],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.18, { post: false }), ...screws('cover', 'board_cover', COVER, 3.5, 2.12, { under: 0.5 }), ...screws('earpiece', 'earpiece', EAR, 2.9, 1.96, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.18, { under: 0.7 }),
      ...screws('wave_left', 'wave_left', [[-31.6, -10.7], [-31.6, -40.7]], 3.4, 1.6), { id: 'board', part: 'board', x: -30.5, y: 58.8, mm: 3.5, z: 1.85, under: 0.45, drive: PH }, ...screws('port', 'port', PORT, 3.4, 0.05, { post: false, mm: 1.9 }),
    ],
    screen: { z: 2.35, foil: 'phone_copper', sheet: [[-29.6, -48], [29.6, -48], [29.6, 59], [-29.6, 59]], driver: { x: 20.4, y: -54, w: 17, h: 7.6 }, driverChips: [[-4, 0, 6, 6], [5, -1, 3.2, 2.2]], hooks: [], pads: [[31.6, 12], [31.6, -8], [-31.6, -14], [-31.6, 20]], sensor: { x: -8, y: 67 } },
    order: {
      parts: { ...I.order.parts, coil: { under: ['back_glass'] }, board_cover: { under: open }, earpiece: { under: ['board'] }, vibration_motor: { under: low, bond: ['tape', 1] }, board: { under: deep }, wave_left: { under: open }, wave_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] } },
      joints: { screen: open, battery: open, port: open, antenna: open, port_low: low, antenna_low: low, buttons_right: open, coil: ['back_glass'], wave_left: open, wave_right: open, front_camera: deep, camera_main: ['board'], camera_wide: ['board'], camera_tele: ['board'] },
    },
    simReader: { x: 16, y: -61.2, w: 15.4, h: 14, a: -90, low: true, z: -0.5 },
  },

  board: {
    seed: 77, z: [top, 0.35], edge: 'pcb_blue', colour: 'blue',
    outline: [[-16.3, 22.2], [-6.8, 22.2], [-6.4, 24.4], [-4.7, 25.2], [-3, 24.4], [-2.6, 22.2], [31.6, 22.2], [31.6, 28.7], [27.6, 29.7], [27.6, 44.1], [23.9, 44.9], [23.9, 48.6], [28.2, 49.2], [28.2, 58.6], [31.6, 59.2], [31.6, 61.4], [30.6, 65.2], [29.8, 67.9], [27, 67.9], [27, 65], [23.7, 64.8], [23.7, 69.4], [18.8, 69.4], [18.6, 59], [-0.9, 59], [-1.1, 56], [-2.9, 55.2], [-4.8, 56], [-5.6, 57.6], [-5.8, 69.4], [-11.2, 69.4], [-15.1, 69.2], [-17.4, 69.2], [-17.4, 61.1], [-16.1, 60.7], [-16.1, 56.7], [-12.9, 56.7], [-12.9, 53.4], [-10.5, 52.9], [-9.6, 51.3], [-10.5, 49.6], [-12.9, 49.2], [-12.9, 33.2], [-16.3, 32.7]],
    stack: { z: [LOW, -0.8], ring: [[-16, 22.2], ...RIGHT], outline: [[-22.1, 22.2], ...RIGHT, [-16, 25.8], [-22.1, 25.6]] }, // ring: the frame that joins the two boards
    holes: [{ x: -5.85, y: 47, r: 1.1, top: true }],
    sockets: [
      { joint: 'screen', x: 5.3, y: 24.6, n: 62 }, { joint: 'port', x: 18.6, y: 24.6, n: 62 }, { joint: 'antenna', x: 28.2, y: 25.2, n: 20, a: 90 }, { joint: 'battery', x: -10.3, y: 25.2, n: 8, W: 1.6, pitch: 0.45 }, { joint: 'coil', x: -9.2, y: 39.2, n: 20, a: 90 }, { joint: 'wave_left', x: -8.4, y: 30.9, n: 14, a: 90 }, { joint: 'wave_right', x: 23.8, y: 36.4, n: 14, a: 90 },
      { joint: 'front_camera', x: 3.3, y: 55.6, n: 32 }, { joint: 'buttons_right', side: 'low', x: -19.3, y: 23.7, n: 10, z: LOW }, { joint: 'camera_wide', side: 'inner', x: -13.7, y: 61.4, n: 34, a: 90, z: 0.35 },
      { joint: 'camera_main', side: 'under', x: -9.3, y: 42.3, n: 40, a: 90 }, { joint: 'camera_tele', side: 'under', x: -10.2, y: 31.8, n: 40, a: 90 },
    ],
    faces: {
      front: { // back side: radio under two shields, plugs all round
        density: 0.92, keep: [[-17.4, 65, -11, 69.4]],
        chips: [
          { id: 'transceiver', x: -2.8, y: 39.9, w: 5, h: 5.8, t: 0.7, print: 'TRX735' }, { id: 'transceiver2', x: -1.6, y: 31.4, w: 5, h: 5.8, t: 0.7, print: 'TRX735' }, { id: 'front_end1', x: 6, y: 45.4, w: 6.2, h: 7.2, t: 0.75, print: 'FEM8245', finish: 'shield_can' }, { id: 'front_end2', x: 17.2, y: 39.2, w: 5, h: 6, t: 0.75, print: 'FEM5844', finish: 'shield_can' }, { id: 'front_end3', x: 16.6, y: 31.2, w: 7, h: 5.8, t: 0.75, print: 'MGW1232', finish: 'shield_can' },
          { id: 'radio_power', x: 5, y: 32, w: 3, h: 3.6, t: 0.6, print: 'PMX65Q' }, { id: 'filter', x: 10.6, y: 37.4, w: 2.8, h: 2.6, t: 0.6, finish: 'shield_can', dot: false }, { id: 'wifi', x: 15.6, y: 53, w: 6.6, h: 6.6, t: 0.7, print: 'STC1A3' }, { id: 'wifi_amp', x: 18, y: 46.7, w: 3, h: 3.4, t: 0.7, print: 'MGU298' },
          { id: 'side', x: -8.9, y: 44.8, w: 1.8, h: 1.8, t: 0.55, print: 'AMP537' }, { id: 'switch', x: 24, y: 41, w: 2.8, h: 2.5, t: 0.55, print: 'PM616' }, { id: 'gyro', x: 9.6, y: 56.4, w: 1.9, h: 2, t: 0.6, print: '6AXIS' }, { id: 'nfc', x: 21.2, y: 61.2, w: 3.2, h: 2.5, t: 0.6, print: 'NFC210' }, { id: 'aerial_can', x: 24.6, y: 63.2, w: 2.2, h: 2, t: 0.7, finish: 'shield_can', dot: false },
          { id: 'mic_can', x: -8.8, y: 67.5, w: 3.3, h: 2.7, t: 0.8, finish: 'contact_gold', dot: false }, { id: 'lamp', x: -7.9, y: 61.7, w: 2.6, h: 2.6, t: 1.2, finish: 'flash_lens', balls: false, dot: false }, { id: 'light', x: -7.85, y: 53.6, w: 2.4, h: 2.4, t: 0.7, finish: 'sensor_window', balls: false, dot: false }, { id: 'side_can', x: 24.3, y: 32, w: 2, h: 2.6, t: 0.8, finish: 'shield_can', dot: false },
          { id: 'coax', x: -0.6, y: 50, w: 2.1, h: 2.1, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'coax2', x: 26.4, y: 57.4, w: 2.1, h: 2.1, t: 0.7, finish: 'contact_gold', dot: false }, ...[[25.8, 54.4], [25.8, 51.6]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 2.2, h: 1.1, t: 0.9, finish: 'contact_gold', dot: false })), { id: 'button', x: 21.2, y: 67.6, w: 3, h: 2, t: 0.9, finish: 'nickel_can', dot: false },
        ],
        coils: [[-14.6, 63.4], [-14.6, 61.4], [-11.6, 42.2], [-11.6, 39.8], [25.2, 47.2]].slice(0, 4).map(([x, y]) => ({ x, y, w: 1.8, h: 1.1 })),
        cans: [
          can({ id: 'radio', t: 1.1, pits: [[-6, 1.6], [2, -6.4], [4.6, -3.6]] }, [[-5.4, 27.4], [21, 27.4], [21, 43], [10.4, 43], [10.4, 49.6], [1.4, 49.6], [1.4, 47], [-0.6, 45.4], [-0.6, 43.6], [-6, 43.6], [-6, 29.4]]),
          { id: 'radio2', x: 16.1, y: 50.8, w: 9, h: 13, t: 0.85, pits: [[-2, -3], [2, -4]] },
        ],
      },
      inner: { // between the two boards, upper side; the top strip shows past the lower board
        density: 0.6,
        chips: [
          { id: 'charge_gate', x: 9.7, y: 28.6, w: 2.4, h: 2.4, t: 0.6, print: 'PM946' }, { id: 'can1', x: 4.2, y: 52.4, w: 5, h: 3, t: 0.8, finish: 'shield_can', print: 'FEM8245' }, { id: 'can2', x: 12.9, y: 50.8, w: 4.2, h: 3, t: 0.8, finish: 'shield_can', print: 'FEM5844' }, { id: 'mic2', x: -7.3, y: 52.6, w: 2.7, h: 3.2, t: 0.8, finish: 'shield_can', dot: false },
          { id: 'light', x: -8.4, y: 60, w: 2.6, h: 5.6, t: 0.9, finish: 'sensor_window', dot: false, balls: false }, { id: 'gate', x: 2.4, y: 56.4, w: 1.6, h: 1.6, t: 0.5, print: 'PM616' }, ...[[22, 51.4], [19, 51.4], [22, 57], [21.4, 66]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 1.1, h: 2.2, t: 0.9, finish: 'contact_gold', dot: false })),
        ],
        coils: [{ x: 10.4, y: 31.8, w: 2.8, h: 2.2, t: 0.7 }, { x: 13.2, y: 28.4, w: 2.4, h: 2, t: 0.7 }],
      },
      radio: { // between the two boards, lower side: power supply
        density: 0.9, keep: [[4, 25, 16, 32]],
        chips: [
          { id: 'power', slot: 'power_chip', x: -3.6, y: 33.4, w: 5, h: 5.2, t: 0.6, print: 'SPM981 A2' }, { id: 'supply2', x: 18, y: 36.1, w: 4.9, h: 4.9, t: 0.6, print: 'PMX65Q' }, { id: 'supply3', x: 5.1, y: 42.5, w: 3.6, h: 3.6, t: 0.55, print: 'SPM981 A2' }, { id: 'supply4', x: -4.8, y: 40.6, w: 3.2, h: 3.2, t: 0.55, print: 'DPS657' }, { id: 'buck', x: 16.4, y: 43, w: 2.4, h: 2.4, t: 0.5, print: 'PM946' },
          { id: 'motion', x: 23, y: 40.8, w: 2, h: 2.4, t: 0.55, print: '6AXIS' }, { id: 'wireless', x: -9.4, y: 27.8, w: 4, h: 3, t: 0.6, print: 'WPR5936' }, { id: 'sound', x: 2.4, y: 27.6, w: 2.2, h: 2.4, t: 0.5, print: 'DSP843' }, { id: 'amp', x: 19.4, y: 29.2, w: 2.6, h: 2.8, t: 0.55, print: 'AMP537' },
        ],
        coils: [...[[0.6, 43], [0.6, 40.6], [2.6, 38], [5, 38], [11.6, 41], [11.6, 38.6], [11.6, 36], [22.8, 36.6], [22.8, 34], [-7.8, 34.6]].map(([x, y]) => ({ x, y, w: 1.9, h: 1.5, t: 0.6 }))],
      },
      under: { // screen side: processor with the memory on top, storage beside it, all under one stepped shield
        density: 0.88,
        chips: [
          { id: 'processor', x: 6.4, y: 36.8, w: 13.4, h: 13.4, t: 0.36, print: 'QUORK SD8G1' }, { id: 'ram', slot: 'ram', x: 6.4, y: 36.8, w: 12.8, h: 12.6, t: 0.42, lift: 0.36 }, { id: 'storage', slot: 'storage', x: 19.8, y: 35.7, w: 11, h: 12.4, t: 0.72 }, { id: 'charge', slot: 'charge_chip', x: 19.3, y: 25.6, w: 4.4, h: 4.2, t: 0.6, print: 'SCP77 2003' },
          { id: 'radio_front', x: 1.6, y: 26.4, w: 4.8, h: 4.4, t: 0.6, print: 'TRX546' }, { id: 'boost', x: 12.4, y: 25.2, w: 2.8, h: 3, t: 0.55, print: 'DPS657' }, { id: 'sound', x: 7.4, y: 24.8, w: 2, h: 2, t: 0.5, print: 'DSP843' }, { id: 'nfc', x: -4.2, y: 32, w: 3, h: 3, t: 0.55, print: 'NFC210' }, { id: 'touch', x: -3.6, y: 38, w: 2.2, h: 2.2, t: 0.5, print: 'PM946' },
        ],
        coils: [{ x: 8, y: 27.7, w: 3, h: 1.5, t: 0.6 }, { x: 20.2, y: 44.4, w: 1.8, h: 1.6, t: 0.6 }, { x: 17.4, y: 44.4, w: 1.8, h: 1.6, t: 0.6 }, { x: 24.4, y: 25.4, w: 1.6, h: 1.8, t: 0.6 }],
        cans: [can({ id: 'shield', slot: 'board_shield', t: 0.95, pits: [[-6, 6], [7, -8]] }, [[-1.4, 23.2], [26.2, 23.2], [26.2, 42.6], [22.4, 43.4], [22.4, 46.4], [-1.4, 46.4], [-1.4, 43.6], [-5.8, 43], [-6.6, 28], [-1.4, 27]], true)],
      },
    },
    wet: 'port', wetSpots: [[18.6, 27, 7, 0.8], [-12, 27.6, 2.6, 1.6], [25.6, 33.6, 1.4, 3]], short: { side: 'front', x: 25.6, y: 43.4 }, scrape: [-10.6, 35.4, 80, 4],
  },
};
