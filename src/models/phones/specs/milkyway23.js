// Samwich Milkyway 23 (names.companies.samwich.devices.milkyway23): the small one of its year. Opens from the back; no camera housing any more, three round lenses stand straight out
// of the flat matte glass. The ear speaker is part of the whole upper cover again, the motor lies under the port board. The main board is two boards on top of each other.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as base, can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const F = 2.12, LOW = -0.5, I = base.inside, X = -23.2;
const COIL = [[-11.7, 47.9], [25, 52.3], [-14.4, 33.5], [-14.4, 23.6], [9.6, 22.4], [29.3, 30.7]], EAR = [[-18.9, 67.3], [7.1, 68.6], [28.1, 66.8], [4.8, 58.4], [-4.3, 57.7]];
const LOWER = [[-30.7, -51], [-4.8, -51.2], [26.4, -51.7], [8.4, -57.3], [-29.4, -64.1], [30.1, -63.4], [-8.9, -67.2]], PORT = [[-6.7, -61.8], [6.8, -61.8], [25.5, -58.8]];
const open = ['back_glass', 'coil'], deep = [...open, 'earpiece'], low = [...open, 'loudspeaker'];
const BOTTOM = [[-7.7, 20.9], [7.2, 20.9], [7.4, 22.8], [8.6, 24.2], [10.8, 24.2], [12, 22.8], [12.2, 20.9]], NOTCH = [[-10.9, 46], [-13.3, 45.6], [-13.3, 36.8], [-10.5, 36], [-10.5, 26.6], [-7.7, 26]];

export const spec = {
  ...base, id: 'milkyway23', size: { w: 70.9, h: 146.3, d: 7.6 },
  front: { ...base.front, cut: { w: 3.9, h: 3.9, y: 67.6, lens: 0, r: 1.7 } },
  back: { material: 'phone_milkyway23_back', curve: 2.5 },
  camera: {
    bare: true, x: X, y: 44.2, w: 20, h: 46, r: 6, high: 0, material: 'phone_bump_glass', ringMaterial: 'phone_frame_shiny',
    lenses: [{ name: 'main', x: X, y: 0, r: 6, rise: 0.5 }, { name: 'ultrawide', x: X, y: 16.6, r: 6, rise: 0.5 }, { name: 'tele', x: X, y: -16.6, r: 6, rise: 0.5 }],
    extras: { flash: { x: -9, y: 16.4, r: 1.9, flat: true }, mic: { x: -10.2, y: 9.5, r: 0.8, flat: true } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 36, len: 19.8, w: 2 }, { name: 'button_power', side: 'right', y: 11.2, len: 10.8, w: 2 }],
    sim: { side: 'bottom', x: -16, len: 13.8, w: 2.4, z: 0.45, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.55, x: [13.4, 15.2, 17, 18.8, 20.6, 22.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-7.9] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [10.4] }],
    bands: { top: [-9.6], left: [-59, 59], bottom: [-23.9, 23.9], right: [-59, 59] },
  },
  screenMaterial: 'phone_milkyway23_screen', batteryMaterial: 'phone_milkyway23_battery', boardMaterial: 'phone_milkyway23_board',
  variants: [{ id: 'gb128', gb: 128, storage: { print: 'STASHA NV-128G' } }, { id: 'gb256', gb: 256, storage: { print: 'STASHA NV-256G' }, priceTimes: 1.07 }, { id: 'gb512', gb: 512, storage: { print: 'RIMECO NV-512G' }, priceTimes: 1.2 }].map((v) => ({ ...v, ram: { gb: 8, print: 'RIMECO LP5X 8GB' } })),
  colours: Object.fromEntries(Object.entries({ // back glass, metal
    black: ['#222326', '#2e2f33', '#1d1e21'], cream: ['#f0e8da', '#e6dac2', '#cbbea4'], green: ['#46524b', '#3d4942', '#2c3630'], lavender: ['#d9cfe0', '#cbbdd6', '#afa0bc'], graphite: ['#54575c', '#4c4f54', '#3a3c40'], lime: ['#dfe6b4', '#d0d99c', '#b2bb80'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: '#141416', metal, band }])),

  inside: {
    ...I, z: { plate: [-2.25, -2.05], top: 2.2 }, plateHoles: [[0, 65.4, 9.4, 9], [-20.4, -54.6, 15, 8], [18, 61, 5, 5.6, 1]], ribs: [[0.9, -48.6, 60, 0.7, 2.4]],
    coil: {
      x: 0.5, y: -14, r: 22, bracket: {
        z: 2.16, sheetZ: 2.61, paperMaterial: 'paper_blue', filmMaterial: 'paper_blue', springs: [], sheetHoles: [], tag: [-18.8, -23.6, 5.8, 3, 'COIL R05'],
        paper: [[-27.8, -55.2], [-8.4, -55.2], [-8.4, -49.4], [-6.4, -47.6], [-2.4, -47.6], [-2.4, -43.5], [-27.8, -43.5]],
        plates: [[[-16.2, 21.4], [-5.6, 21.4], [-5.6, 23.2], [7.2, 23.2], [7.2, 20.6], [12, 20.6], [12, 23.2], [31.4, 23.2], [31.4, 33.6], [26.8, 33.6], [27.6, 42], [27.2, 54], [22.8, 54], [22.4, 48], [-9.4, 47.6], [-9.8, 49.6], [-13.4, 49.6], [-13.4, 44.4], [-6.8, 44.4], [-5.4, 43], [-5.4, 34.8], [-6.8, 33.4], [-10.4, 33.4], [-11.8, 35.5], [-16.2, 35.5]]],
        films: [
          [[-10.4, 28.8], [-6.6, 28.8], [-5.3, 27.6], [-5.3, 23.3], [6.9, 23.3], [6.9, 26], [12.4, 26], [12.4, 23.3], [31.2, 23.3], [31.2, 25.8], [27.2, 28], [26.3, 30], [26.3, 33], [27.2, 38], [26.6, 44.6], [23.2, 45.4], [21.6, 47], [5, 47], [1, 45], [-3.4, 44.5], [-4.9, 43], [-4.9, 34.6], [-2, 34], [-2, 32.4], [-10.4, 32.4]],
          [[7.8, 48.2], [21.8, 48.2], [21.8, 52.4], [20.4, 53.6], [20.4, 58], [19.2, 61.9], [7.8, 61.9]],
        ],
        patches: [[5, 40.4, 11.6, 5.8], [18.4, 40.4, 10.6, 5.8], [6.6, 32.8, 8.8, 5], [18, 32.8, 9.6, 5]],
        sheet: [[-28.1, -55.5], [-8, -55.5], [-8, -49], [-6.2, -47.2], [0.4, -47], [2, -48.6], [2, -55.6], [13.2, -55.6], [13.2, -60.4], [23, -60.4], [23, -49.8], [16.4, -49.8], [16.4, -41], [17.6, -35], [23.6, -24], [23.6, -8], [24.6, -1], [24.6, 15.4], [31, 15.4], [31, 23.8], [12.4, 23.8], [12.4, 20.2], [6.8, 20.2], [6.8, 23.8], [-5.4, 23.8], [-7, 20.4], [-12, 16.8], [-20, 10], [-22.4, 4], [-22.4, -11], [-24.4, -14], [-28.1, -16.4]],
      },
    },
    lid: { plain: true, films: [[14, 56, 32, 24, 2], [1, -10, 56, 66, 3], [0, -59, 56, 16, 2]], leads: [], hooks: [] },
    battery: { ...I.battery, outline: [[-29.2, -47.8], [31.8, -47.8], [31.8, 19.3], [-29.2, 19.3]], z: [-2.03, 2.09], belly: [1, -14] },
    cameras: [
      { name: 'main', x: X + 0.3, y: 44.2, w: 14.8, h: 14.8, z: [-1.95, 1.75], comb: 0, face: 'shield_can', lensR: 6 }, { name: 'ultrawide', x: X, y: 60.8, w: 10.8, h: 9.6, z: [-1.8, 1.4], comb: 0, print: 'MCM-12U', lensR: 4.2 },
      { name: 'tele', x: X, y: 27.6, w: 11.8, h: 11.6, z: [-1.95, 1.7], comb: 0, face: 'shield_can', lensR: 4 },
    ],
    cameraPlate: { square: true, z: 1.85, outline: [[-29.8, 20.9], [-12.9, 20.9], [-12.9, 25.2], [-15.7, 27.8], [-15.7, 34.4], [-14.2, 36.4], [-14.2, 53.2], [-15.8, 55.4], [-15.8, 66.5], [-29.4, 66.5], [-29.4, 58.8], [-31.8, 56.4], [-31.8, 32.4], [-29.8, 30.2]], field: [-23.6, 35.1, 6, 0.6] },
    frontCamera: { x: 0, y: 65.4, w: 8.6, h: 9, z: [-1.6], modules: [{ name: 'camera', x: 0, y: 67.6, w: 5.4, h: 4, z: 1.45 }] },
    speakers: [
      { // the whole upper cover: ear speaker under a steel plate, windows for microphone, lamp and light sensor
        slot: 'earpiece', outline: [[-13.4, 45], [-9.6, 45], [-9, 47.4], [-6, 48.8], [17.6, 48.8], [17.6, 54], [22.6, 54], [23.4, 50.3, 1], [27.4, 50.3, 1], [27.4, 45.8, 0.8], [29.6, 45.8, 0.8], [29.6, 57.6, 1], [32, 57.6, 1], [32, 65.4], [29.6, 69.2, 1], [26, 70, 1], [-22.2, 70, 0.8], [-22.2, 67.6, 0.8], [-20.6, 65.8, 0.8], [-15, 65.6, 1], [-15, 52, 0.8], [-13.4, 50.4, 0.8]],
        z: [1.55, 2.15], mouth: [11.8, 69.8, 6, 0.8], window: [22, 61.9, 3.4, 3.4, 'sticker_black'], deep: [[17.2, 61.2, 19.6, 11.4, -1.95]], contacts: [], print: 'NA23 A32', label: [1.2, 51.7, 4.2, 4.2],
        through: [[-10.4, 67.4, 4.4, 3.2], [-9.2, 60.6, 6.6, 5.6], [-3.6, 52.6, 3.6, 3.6]],
        steel: { plates: [[[6.6, 54.7], [27.8, 54.7], [27.8, 61.6], [26, 63], [26, 65.9], [14, 65.9], [12.2, 67.4], [8.4, 67.4], [6.6, 65.4]]], holes: [[22, 61.9, 5.8, 5.8]] },
        boxes: [['strip_white', 0.2, 64.4, 7.8, 5.6, 2.1, 2.18], ['foam_tape', -10.2, 53.9, 7.4, 6.8, 2.1, 2.62], ['port_insert', -10.2, 53.7, 3.8, 3.8, 2.6, 2.65], ['sensor_window', -10.2, 53.7, 1.2, 1.2, 2.64, 2.67]],
        aerials: { boxes: [[-2, 62.4, 0.9, 8], [30.4, 61, 0.9, 5]], rings: [[0, 58], [28.4, 62.7], [4.5, 52.6]], polys: [] },
      },
      { // the whole lower cover: speaker box on the left under a cut steel plate
        slot: 'loudspeaker', outline: [[-32, -62.6], [-28.4, -67.6], [-24.8, -67.8, 0.9], [-24.8, -69.8, 0.9], [8.6, -69.8, 1], [10.8, -67.6, 1], [25, -67.6], [32, -65.2], [32, -49.2], [-32, -49.2]], z: [1.5, 2.2], mouth: [-17.9, -70.1, 11, 1.2],
        window: [-19.2, -63.4, 9, 3.4], deep: [[-18.6, -63.4, 16, 5.4, -1.95]], contacts: [[27, -65.6]], print: 'NA23 A32', label: [2.1, -60.4, 4, 4], through: [[8.1, -65.8, 2.8, 3.6]],
        steel: { plates: [[[-28.2, -62.6], [-24, -67.2], [-11.6, -67.2], [-11.6, -63.6], [-5, -63.6], [-5, -60.2], [-7.6, -59.8], [-7.6, -57.2], [-0.8, -57.2], [-0.8, -53], [-28.2, -53]]], holes: [[-19.2, -63.4, 11.4, 5.4], [-19, -57.7, 10.4, 1.1], [-10.2, -59.2, 2.8, 4]] },
        aerials: { boxes: [[17, -64.4, 9, 0.8], [28.6, -57, 0.9, 7], [13, -61.6, 1, 4]], rings: [[-3.2, -62], [23.6, -62.2], [3.4, -66.4]], polys: [] },
      },
    ],
    motor: { print: 'H23 M1', x: 17.5, y: -51.8, w: 9, h: 4.6, z: [-2.03, -0.66], face: 0.88 },
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: 10.4, y: -52.6, n: 62, z: 0.05 }, { joint: 'antenna_low', x: 20.3, y: -54, n: 20, a: 90, z: 0.05 }],
      board: {
        seed: 88, z: [0.05, -0.5], edge: 'pcb_blue', colour: 'blue', outline: [[-8.5, -69.4], [22.2, -69.4], [23, -67.4], [29.4, -67], [29.4, -65.6], [27.6, -64], [27.6, -62], [29.4, -61], [31.4, -60.6], [31.4, -53.2], [26.6, -53.4], [24.6, -53], [23.8, -49.4], [-1, -49.4], [-1.7, -51], [-1.8, -59.4], [-8.5, -59.8]],
        holes: [...PORT.map((p) => [...p, 0.75]), [8.4, -57.3, 1.7]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.62, keep: [[-5, -70, 5.2, -64.4]], chips: [
          { id: 'tuner', x: 15.8, y: -60, w: 3, h: 3.9, t: 0.6, print: 'WPR5936' }, { id: 'mic', x: 7.9, y: -65.8, w: 2.6, h: 3.4, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: 13.8, y: -65.2, w: 1.8, h: 1.7, t: 0.5, print: 'PM946' }, { id: 'switch', x: 19.5, y: -64.8, w: 2.1, h: 1.9, t: 0.5, print: 'PM616' },
          { id: 'motor_driver', x: 23.9, y: -63.9, w: 1.7, h: 1.8, t: 0.5, print: 'DPS657' }, { id: 'guard', x: 23.4, y: -61.3, w: 1.4, h: 1.2, t: 0.45, print: 'AMP537' }, { id: 'guard2', x: 27.1, y: -56, w: 1.6, h: 1.6, t: 0.45, print: 'AMP537' },
          ...[[12.7, -68.5], [16.5, -68.5], [20.2, -68.5], [27, -66.4]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 2.8, h: 1.1, t: 1.1, finish: 'contact_gold', dot: false })),
        ], coils: [[0, -56.6], [1.9, -56.6], [3.8, -57.7], [-3.8, -61.4], [13.2, -60.8], [25, -54.8]].map(([x, y]) => ({ x, y, w: 1.1, h: 2 })) } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12, pts: [[19.5, 20.3, 1.95], [19.5, 18.2, F], [18.6, 8, F], [16.2, -4, F], [13.4, -18, F], [11.6, -32, F], [10.6, -42, F], [10.4, -48.4, F]], marks: [[18.7, 10.4, 7, 7, F + 0.08, 'MAIN \u25b2'], [13, -20, 4, 12, F + 0.08], [10.7, -41.5, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 4.8, pts: [[29.1, 20.2, 1.85], [29.1, 18, F], [28.7, 14, F], [28.6, 8, F], [28.6, -21, F], [27.4, -27, F], [22.4, -36, F], [20.6, -41, F], [20.3, -48.4, F]], marks: [[28.6, -4, 3.6, 24, F + 0.05]] },
    ],
    waves: [{ slot: 'wave_left', x: -31.5, y: -24.2, w: 1.9, h: 24, z: [-2.03, 1.4] }, { slot: 'wave_right', x: 30.6, y: 45.2, w: 3.2, h: 23.2, z: [-2.03, 1.3], flat: true }],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 4.6, to: 47, at: [11.2, 31, 41] }],
    cables: [
      { joint: 'screen', w: 12, pts: [[-20, -54.4, -2.3], [-20, -53.2, -1.5], [-20, -51.4, 0.5], [-20, -50, 1.6], [-20, -48.4, F], [-20, -45, F], [-20.2, -36, F], [-20, -22, F], [-18.6, -10, F], [-14, 1, F], [-7, 8.6, F], [-1.6, 15, F], [-0.4, 18.4, F], [-0.3, 20.4, 1.95]] },
      { joint: 'port', from: 'port_cable', w: 12, pts: [[19.5, 20.1, 1.96], [19.5, 21.7, 1.7]] }, { joint: 'port_low', from: 'port_cable', w: 12, pts: [[10.4, -48.6, F - 0.05], [10.4, -49.5, 1.35], [10.4, -50.7, 1.15]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[29.1, 20, 1.86], [29.1, 21.6, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[20.3, -48.6, F - 0.05], [20.3, -49.5, 1.3], [20.3, -51.2, 1.05]] },
      { joint: 'battery', w: 2.4, pts: [[-26.6, 17.5, F + 0.14], [-20, 17.7, F + 0.14], [-14.6, 18.2, F + 0.14], [-11.3, 19.8, 2.1], [-9.8, 22.6, 1.95], [-9.2, 26, 1.8], [-8.6, 29.8, 1.65]] }, { joint: 'coil', w: 4, pts: [[-9.3, 32.6, 2.24], [-9.3, 35, 2.1], [-9.3, 37, 1.75]] },
      { joint: 'wave_left', from: 'wave_left', w: 2, pts: [[-30.6, -13, 1.3], [-29.6, -12, 1.9], [-27.4, -8, F], [-26.2, 0, F], [-23, 7.4, F], [-17, 13, F], [-13, 17.4, F], [-12, 21, 1.98], [-11.9, 29.6, 1.9], [-10.8, 33, 1.7]] }, { joint: 'wave_right', from: 'wave_right', w: 3, pts: [[29, 36.4, 1.35], [27.8, 36.4, 1.55], [26.2, 36.4, 1.55]] },
      { joint: 'buttons_right', w: 1.3, pts: [[-32, 20, -0.6], [-28, 20.1, -1.1], [-20, 20.1, -1.5], [-12, 20.4, -1.66], [-7.4, 22.4, -1.66]] }, { joint: 'earpiece', w: 2.6, pts: [[25.4, 48.4, 1.52], [23.8, 48.6, 1.6], [22.2, 49, 1.6]] },
      { joint: 'front_camera', w: 4, pts: [[0.4, 60.8, 1], [1, 58, 1.4], [2.1, 55.4, 1.55]] },
      { joint: 'camera_main', w: 5, pts: [[-16.2, 41.4, -1.7], [-13, 41.4, -1.7]] }, { joint: 'camera_tele', w: 5, pts: [[-17.6, 31.6, -1.7], [-13, 31.6, -1.7]] }, { joint: 'camera_wide', w: 4, pts: [[-17.9, 60.6, -0.7], [-14.6, 60.6, -0.6]] },
    ],
    covers: [],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.31, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.5, 2.16, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.18, { under: 0.7 }), ...screws('wave_left', 'wave_left', [[-31.5, -7.4], [-31.5, -41]], 3.4, 1.6),
      ...screws('board', 'board', [[-29.8, 55.2], [-30.2, 34.2]], 3.5, 1.85, { under: 0.45 }), ...screws('port', 'port', PORT, 3.5, 0.05, { post: false, mm: 1.9 }),
    ],
    screen: { ...I.screen, sheet: [[-29.6, -49], [29.6, -49], [29.6, 59], [-29.6, 59]], driver: { x: 20.4, y: -56, w: 17, h: 7.4 }, sensor: { x: -8, y: 67 } },
    order: { // cameras leave the phone on the main board, the motor lies under the port board
      parts: { ...I.order.parts, coil: { under: ['back_glass'] }, earpiece: { under: open }, vibration_motor: { under: [...low, 'port'], bond: ['tape', 1] }, board: { under: deep }, wave_left: { under: open }, wave_right: { under: open, bond: ['tape', 1] } },
      joints: { screen: open, battery: open, port: open, antenna: open, port_low: low, antenna_low: low, buttons_right: ['board'], coil: ['back_glass'], earpiece: open, wave_left: open, wave_right: open, front_camera: deep, camera_main: ['board'], camera_wide: ['board'], camera_tele: ['board'] },
    },
    simReader: { ...I.simReader, x: 16.4, y: -61.6 },
  },

  board: {
    seed: 87, z: [0.65, 0.35], edge: 'pcb_blue', colour: 'blue',
    outline: [...BOTTOM, [31.8, 20.9], [31.8, 28.2], [28, 28.6], [27, 30.6], [27, 34], [27.8, 42], [25.9, 47], [25.7, 50.4], [23.8, 51.4], [22.8, 53.4], [7.8, 53.4], [6, 55.4], [5.2, 57.2], [3, 58.9], [-1.6, 58.9], [-5.8, 61.2], [-6.2, 69.4], [-17, 69.4], [-17, 65], [-14.9, 64.4], [-14.9, 56], [-12.6, 53.6], [-12.4, 50], [-10.9, 49.8], [-10, 48.6], [-10, 47.2], ...NOTCH],
    stack: { z: [LOW, -0.8], outline: [...BOTTOM, [26.8, 20.9], [27, 42.4], [25, 46.6], [22.4, 47.8], [22.4, 52], [-1.8, 52], [-2.6, 49.6], [-6.4, 48], [-7.4, 45.6], ...NOTCH.slice(1)] },
    holes: [],
    sockets: [
      { joint: 'screen', x: -0.3, y: 23.3, n: 62 }, { joint: 'port', x: 19.5, y: 23.3, n: 62 }, { joint: 'antenna', x: 29.1, y: 24.6, n: 20, a: 90 }, { joint: 'battery', x: -8.4, y: 31.2, n: 8, W: 1.6, pitch: 0.45 }, { joint: 'coil', x: -9.3, y: 39.7, n: 14, a: 90 }, { joint: 'wave_left', x: -9.4, y: 34.6, n: 8, a: 90 },
      { joint: 'wave_right', x: 24, y: 36.4, n: 14, a: 90 }, { joint: 'earpiece', x: 20.1, y: 49.5, n: 20, a: 90 }, { joint: 'front_camera', x: 2.3, y: 53.1, n: 34 }, { joint: 'buttons_right', side: 'under', x: -4.8, y: 23.4, n: 10 }, { joint: 'camera_wide', side: 'inner', x: -11.8, y: 60.6, n: 30, a: 90, z: 0.35 },
      { joint: 'camera_main', side: 'under', x: -10, y: 41.4, n: 34, a: 90 }, { joint: 'camera_tele', side: 'under', x: -8.6, y: 31.6, n: 34, a: 90 },
    ],
    faces: {
      front: { // back side: radio under one big shield, plugs all round
        density: 0.92, keep: [[-17, 64.8, -12.8, 69.4]],
        chips: [
          { id: 'transceiver', x: -2.6, y: 39.6, w: 5, h: 5.8, t: 0.7, print: 'TRX735' }, { id: 'transceiver2', x: -1.6, y: 30.8, w: 4.8, h: 5.8, t: 0.7, print: 'TRX735' }, { id: 'front_end1', x: 5, y: 44.4, w: 6, h: 6.4, t: 0.75, print: 'FEM8245', finish: 'shield_can' }, { id: 'front_end2', x: 17.2, y: 38, w: 5, h: 6, t: 0.75, print: 'FEM5844', finish: 'shield_can' },
          { id: 'front_end3', x: 16, y: 30.2, w: 7, h: 5.8, t: 0.75, print: 'MGW1232', finish: 'shield_can' }, { id: 'radio_power', x: 5, y: 31, w: 3, h: 3.6, t: 0.6, print: 'PMX65Q' }, { id: 'filter', x: 9.4, y: 36.8, w: 2.8, h: 2.6, t: 0.6, finish: 'shield_can', dot: false }, { id: 'wifi', x: 11.8, y: 44, w: 5.2, h: 5.2, t: 0.7, print: 'STC1A3' }, { id: 'wifi_amp', x: 18, y: 43.4, w: 3, h: 2.8, t: 0.7, print: 'MGU298' },
          { id: 'side', x: -7.2, y: 46.4, w: 2.1, h: 2.1, t: 0.55, print: 'AMP537' }, { id: 'switch', x: 23.6, y: 41.4, w: 3, h: 2.6, t: 0.55, print: 'PM616' }, { id: 'nfc', x: 23, y: 32, w: 2.4, h: 2.9, t: 0.6, finish: 'shield_can', print: 'NFC210' }, { id: 'gyro', x: 22.8, y: 45.4, w: 1.6, h: 1.3, t: 0.6, print: '6AXIS' }, { id: 'aerial_can', x: 14.3, y: 48.6, w: 2.1, h: 2.4, t: 0.7, finish: 'contact_gold', dot: false },
          { id: 'aerial_can2', x: 23.3, y: 26.8, w: 2, h: 2.5, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'gate', x: 25.6, y: 26.8, w: 1.2, h: 1.5, t: 0.55, print: 'PM946' }, { id: 'sound1', x: -4.2, y: 50.8, w: 1.4, h: 1.5, t: 0.5, print: 'DSP843' }, { id: 'sound2', x: -2.3, y: 50.8, w: 1.4, h: 1.5, t: 0.5, print: 'DPS657' }, { id: 'flash_driver', x: -3.8, y: 53.6, w: 2, h: 1.6, t: 0.55, finish: 'strip_white', dot: false },
          { id: 'mic_can', x: -10.4, y: 67.4, w: 3.4, h: 2.6, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'lamp', x: -9.4, y: 60.6, w: 5.8, h: 4.6, t: 1, finish: 'flash_lens', balls: false, dot: false }, { id: 'light', x: -10.2, y: 53.8, w: 2, h: 2, t: 0.7, finish: 'sensor_window', balls: false, dot: false }, { id: 'coax', x: -12.6, y: 42.4, w: 0.9, h: 1.4, t: 0.7, finish: 'contact_gold', dot: false },
          ...[[9, 51.9], [12.4, 51.4], [15.8, 51.4]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 1.1, h: 2.1, t: 0.95, finish: 'contact_gold', dot: false })),
        ],
        coils: [...[-10.8, -9.4, -8].map((x) => ({ x, y: 64.4, w: 0.9, h: 1.5 })), { x: 24.9, y: 45, w: 1.1, h: 1.6 }, { x: 26.7, y: 41, w: 0.8, h: 1.4 }, { x: -11.6, y: 38.2, w: 1, h: 0.8 }],
        cans: [can({ id: 'radio', t: 1.1, pits: [[-11.6, 2.4], [-9.7, 3.4], [-3.4, 1.8], [4, 4], [5, 6]], tape: [-10, -7.4, 7.4, 9.2] }, [[-5.4, 26], [21.3, 26], [21.3, 46.2], [12.6, 46.6], [11, 48.4], [10.8, 50.6], [-0.8, 50.6], [-1.6, 47.8], [-5.4, 47.2], [-6.7, 44.8], [-6.7, 34.8], [-5.4, 33.4]])],
      },
      inner: { // between the two boards, upper side; the tongue at the top left stands free
        density: 0.6,
        chips: [
          { id: 'charge_gate', x: 9.7, y: 28, w: 2.4, h: 2.4, t: 0.6, print: 'PM946' }, { id: 'can1', x: 4.2, y: 49.4, w: 5, h: 3, t: 0.65, finish: 'shield_can', print: 'FEM8245' }, { id: 'can2', x: 12.9, y: 49.4, w: 4.2, h: 3, t: 0.65, finish: 'shield_can', print: 'FEM5844' }, { id: 'mic2', x: -7.3, y: 52.8, w: 2.7, h: 3.2, t: 0.8, finish: 'shield_can', dot: false },
          { id: 'light', x: -8, y: 60, w: 2.6, h: 5.6, t: 0.9, finish: 'sensor_window', dot: false, balls: false }, { id: 'gate', x: 2.4, y: 56, w: 1.6, h: 1.6, t: 0.5, print: 'PM616' }, ...[[24.2, 49.4], [-14.6, 67.2], [-9, 67.2]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 1.1, h: 2.2, t: 0.9, finish: 'contact_gold', dot: false })),
        ],
        coils: [{ x: 10.4, y: 31.4, w: 2.8, h: 2.2, t: 0.7 }, { x: 13.4, y: 28, w: 2.4, h: 2, t: 0.7 }],
      },
      radio: { // between the two boards, lower side: power supply
        density: 0.9, keep: [[4, 25, 16, 32]],
        chips: [
          { id: 'power', slot: 'power_chip', x: -3.4, y: 32.4, w: 5, h: 5.2, t: 0.6, print: 'SPM981 A2' }, { id: 'supply2', x: 18, y: 35.4, w: 4.9, h: 4.9, t: 0.6, print: 'PMX65Q' }, { id: 'supply3', x: 5.1, y: 42, w: 3.6, h: 3.6, t: 0.55, print: 'SPM981 A2' }, { id: 'supply4', x: -4.6, y: 40, w: 3.2, h: 3.2, t: 0.55, print: 'DPS657' }, { id: 'buck', x: 16.4, y: 42.4, w: 2.4, h: 2.4, t: 0.5, print: 'PM946' },
          { id: 'motion', x: 23, y: 40.2, w: 2, h: 2.4, t: 0.55, print: '6AXIS' }, { id: 'wireless', x: -8, y: 28, w: 3.6, h: 2.8, t: 0.6, print: 'WPR5936' }, { id: 'sound', x: 1.8, y: 27, w: 2.2, h: 2.4, t: 0.5, print: 'DSP843' }, { id: 'amp', x: 19.4, y: 28.6, w: 2.6, h: 2.8, t: 0.55, print: 'AMP537' },
        ],
        coils: [...[[0.6, 42.4], [0.6, 40], [2.6, 37.4], [5, 37.4], [11.6, 40.4], [11.6, 38], [11.6, 35.4], [22.8, 36], [22.8, 33.4], [-8, 34.6], [-8, 37]].map(([x, y]) => ({ x, y, w: 1.9, h: 1.5, t: 0.6 }))],
      },
      under: { // screen side: processor with the memory on top, storage beside it, all under one shield with a round bite for the screw
        density: 0.88,
        chips: [
          { id: 'processor', x: 6.4, y: 36, w: 13.4, h: 13.4, t: 0.36, print: 'QUORK SD8G2' }, { id: 'ram', slot: 'ram', x: 6.4, y: 36, w: 12.8, h: 12.6, t: 0.42, lift: 0.36 }, { id: 'storage', slot: 'storage', x: 19.6, y: 35.6, w: 11, h: 12.4, t: 0.72 }, { id: 'charge', slot: 'charge_chip', x: 18.8, y: 25.4, w: 4.4, h: 4.2, t: 0.6, print: 'SCP77 2003' },
          { id: 'radio_front', x: 1.8, y: 25.6, w: 4.6, h: 4.4, t: 0.6, print: 'TRX546' }, { id: 'boost', x: 14.8, y: 25.6, w: 2.2, h: 2.8, t: 0.55, print: 'DPS657' }, { id: 'nfc', x: -3.8, y: 31.4, w: 2.8, h: 2.8, t: 0.55, print: 'NFC210' }, { id: 'touch', x: -3.4, y: 37.4, w: 2.2, h: 2.2, t: 0.5, print: 'PM946' }, { id: 'sound', x: 4, y: 46, w: 2.8, h: 2.8, t: 0.55, print: 'DSP843' }, { id: 'supply', x: 12.4, y: 46.2, w: 3.4, h: 3, t: 0.55, print: 'PMX65Q' },
        ],
        coils: [{ x: 20.2, y: 44, w: 1.8, h: 1.6, t: 0.6 }, { x: 17.4, y: 44, w: 1.8, h: 1.6, t: 0.6 }, { x: 23.6, y: 25, w: 1.6, h: 1.8, t: 0.6 }, { x: 8, y: 46, w: 1.8, h: 1.6, t: 0.6 }],
        cans: [can({ id: 'shield', slot: 'board_shield', t: 0.95, pits: [[-6, 6], [7, -5]] }, [[-1.6, 22.2], [5.4, 22.2], [6.4, 24.6], [8, 26], [11.4, 26], [13, 24.6], [14, 22.2], [25.8, 22.2], [25.8, 43.6], [21.6, 46.4], [21.6, 50.4], [-0.8, 50.4], [-1.6, 46.8], [-5.6, 44.6], [-6.4, 29], [-1.6, 27]], true)],
      },
    },
    wet: 'port', wetSpots: [[19.5, 26, 7, 0.6], [-9.4, 28.6, 1, 1], [26, 33.6, 0.8, 3]], short: { side: 'front', x: 25.6, y: 43.2 }, scrape: [-12, 37.4, 80, 2.4],
  },
};
