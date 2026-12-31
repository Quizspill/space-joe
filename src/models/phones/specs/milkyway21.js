// Samwich Milkyway 21 (names.companies.samwich.devices.milkyway21): the small one of its year. Opens from the back like the Milkyway 20, but the back is plastic with a
// cut-out corner: a metal camera housing wraps round the phone's edge there. The ear speaker is the whole upper cover, the coil sheet reaches over the loudspeaker,
// and the SIM drawer goes in at the bottom, under the port board.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as base, screws } from './milkyway20.js';
export { screws };
const PH = 'PH000', top = 0.55, F = 2.27, I = base.inside;
const COIL = [[-27.4, 27.2], [-10.3, 45], [18.9, 47.4], [30.2, 28.6], [-7.3, 22.8]], EAR = [[-16.1, 70], [-4.9, 60], [4.3, 60.8], [18.9, 66.4], [-12.1, 52.2], [15.6, 52.8], [25.4, 53.2]];
const LOWER = [[-28.9, -68], [-8.9, -70.1], [-6.9, -60.3], [7.6, -60.5], [28.8, -55.7], [29.6, -65.9]], PORT = [[-6.9, -64.7], [6.8, -64.7], [24.6, -61.7]];
const open = ['back_glass', 'coil'], deep = [...open, 'earpiece'];

export const spec = {
  ...base, id: 'milkyway21', size: { w: 71.2, h: 151.7, d: 7.9 },
  frame: { ...base.frame },
  front: { active: 2.35, curve: 0.7, cut: { w: 3.9, h: 3.9, y: 70.5, lens: 0, r: 1.7 }, earpiece: { kind: 'edge', w: 11 } },
  back: { material: 'phone_milkyway21_back', curve: 3 },
  camera: { // metal housing on the corner, three lenses in a column, lamp in the back beside it
    x: -24.5, y: 52.5, w: 22.2, h: 46.7, r: 5, high: 1.2, soft: 0.5, wrap: { x: -13.4, y: 29.2, r: 5 }, material: 'phone_frame_shiny', ringMaterial: 'lens_ring_dark',
    lenses: [{ name: 'main', x: -22.8, y: -0.8, r: 4.7, rise: -0.86 }, { name: 'ultrawide', x: -22.8, y: 12.1, r: 4.7, rise: -0.86 }, { name: 'tele', x: -22.8, y: -13.7, r: 4.7, rise: -0.86 }],
    extras: { flash: { x: -8.7, y: 12.1, r: 1.9, flat: true } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 42, len: 19, w: 2 }, { name: 'button_power', side: 'right', y: 13.4, len: 10, w: 2 }],
    sim: { side: 'bottom', x: -15.4, len: 15.2, w: 2.4, z: 0.45, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.6, x: [13.2, 15.2, 17.2, 19.2, 21.2] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-6.3] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [9] }],
    bands: { top: [], left: [-61.8, -35.2, 61.8], bottom: [-24, 24], right: [-61.8, 61.8] },
  },
  screenMaterial: 'phone_milkyway21_screen', batteryMaterial: 'phone_milkyway21_battery', boardMaterial: 'phone_milkyway21_board',
  variants: [{ id: 'gb128', gb: 128, storage: { print: 'STASHA NV-128G' } }, { id: 'gb256', gb: 256, storage: { print: 'STASHA NV-256G' }, priceTimes: 1.07 }].map((v) => ({ ...v, ram: { gb: 8, print: 'MOLTEN LP5 8GB' } })),
  colours: {
    grey: { back: '#54565f', bump: '#141416', metal: '#5a5c66', band: '#43454d' }, white: { back: '#eceef0', bump: '#141416', metal: '#cfd2d8', band: '#b9bcc2' },
    violet: { back: '#a79fc4', bump: '#141416', metal: '#d8ab94', band: '#bd927c' }, pink: { back: '#ecccc6', bump: '#141416', metal: '#dba99b', band: '#c18f82' },
  },

  inside: {
    z: { plate: [-2.2, -1.95], top: 2.35 }, plateMaterial: 'phone_plate', tornCable: 'buttons_right',
    plateHoles: [[-0.3, 68.6, 9.4, 8.6], [-21, -57.6, 17, 8.4], [12, 62, 5, 2.4, 0.6]], ribs: [[0.6, -50.6, 60, 0.7, 2.6]],
    coil: {
      x: -3, y: -12, r: 24, bracket: {
        z: 2.18, sheetZ: 2.76, paper: [[14, -28.4], [21.4, -28.4], [21.4, -25], [14, -25]], paperMaterial: 'sticker_black', springs: [[-17, 24], [-14.6, 24]],
        plates: [[[-29.6, 25.2], [-26.8, 25], [-26.4, 22.4], [-25, 22.4], [-24.6, 27.4], [-20, 27.4], [-20, 21.6], [-13.4, 21.6], [-13.4, 23.4], [-10, 23.4], [-9.8, 20.4], [-4.8, 20.4], [-4.6, 23.4], [22.8, 23.4], [22.8, 21.8], [28, 21.8], [28, 26.4], [31.8, 26.6], [31.8, 30.6], [28, 30.8], [28.2, 37.6], [26.2, 38.6], [26.2, 50], [24.4, 50], [21.6, 49.4], [16.6, 49.4], [16, 48.6], [8.4, 48.6], [8, 49.6], [6, 49.6], [5.6, 48.6], [1.8, 48.6], [1.4, 49.8], [-1.6, 49.8], [-1.8, 48.4], [-3.6, 47.4], [-6, 46.4], [-7.4, 47], [-12.6, 47], [-12.6, 41], [-10.4, 40], [-11, 36], [-13, 35.6], [-13.4, 29.6], [-29.6, 29.6]]],
        films: [], sheetHoles: [[-7.3, 22.8, 2.5]],
        sheet: [[-29.2, -64.4], [-11.6, -64.4], [-11.6, -56.6], [1.4, -56.6], [1.4, -50.4], [16.8, -50.4], [16.8, -45.6], [24.4, -37.8], [22.6, 21.4], [22.4, 25.8], [25.4, 28], [25.4, 33], [27.2, 36], [24.4, 37.8], [24.4, 42.6], [16.4, 43.6], [15, 46], [8.8, 46], [8, 47.4], [-0.8, 47.4], [-1.4, 44.8], [-6, 43], [-9.8, 39.4], [-10, 36.4], [-12.6, 34.6], [-13.2, 21.8], [-20.2, 21.8], [-20.2, 27], [-24.2, 27], [-24.8, 21], [-29.2, 19.6]],
      },
    },
    lid: { plain: true, films: [[10, 58, 38, 22, 2], [1, -10, 56, 70, 3], [0, -62, 56, 18, 2]], leads: [], hooks: [] },
    battery: { foil: true, outline: [[-29.4, -49.7], [31, -49.7], [31, 19.9], [-29.4, 19.9]], r: 2.4, z: [-1.93, 2.2], belly: [1, -14], bellyR: [18, 28], guard: [2, 20.6, 0, 40], tape: [] },
    cameras: [
      { name: 'main', x: -22.8, y: 51.8, w: 14, h: 12.8, z: [-2, 1.9], comb: 0, face: 'shield_can', lensR: 5.3 }, { name: 'ultrawide', x: -22.8, y: 64.7, w: 11, h: 10, z: [-1.9, 1.5], comb: 0, print: 'MCM-12U', lensR: 4.2 },
      { name: 'tele', x: -22.8, y: 38.6, w: 14, h: 12.8, z: [-2, 1.9], comb: 0, face: 'shield_can', lensR: 5.3 },
    ],
    cameraPlate: { square: true, z: 2.05, outline: [[-31.4, 29.8], [-13.6, 29.8], [-13.6, 59], [-16.4, 61.4], [-16.4, 71.2], [-29.2, 71.2], [-29.2, 63.8, 1], [-31.4, 63.8, 1]], field: [-22, 31, 9, 0.8] },
    cameraBars: [],
    frontCamera: { x: -0.3, y: 68, w: 8.6, h: 8, z: [-1.6], modules: [{ name: 'camera', x: 0, y: 70.5, w: 5.4, h: 5, z: 1.8 }] },
    speakers: [
      { // the whole upper cover: ear speaker box in its pocket, printed aerials on the rest
        slot: 'earpiece', outline: [[-13.4, 48.8], [-4, 48.8, 1], [-4, 51, 1], [29.6, 51], [29.6, 68.8], [16.4, 68.8, 1.6], [16.4, 72.4, 1.6], [-18, 72.4], [-18, 68.2, 1], [-15.8, 68.2, 1], [-15.8, 60.2, 1], [-13.4, 60.2, 1]],
        z: [1.62, 2.3], mouth: [10, 72.2, 6, 0.8], window: [-7.8, 54, 3.4, 4, 'sensor_window'], deep: [[12, 63, 11, 13, -1.85]], contacts: [], print: 'NA21 E1D', label: [23.6, 64.4, 5.4, 5.4], through: [[-8.6, 65, 2.6, 5.4]],
        aerials: {
          boxes: [[-9.6, 70.4, 7, 1], [-1.9, 60.2, 0.7, 8.4], [5.4, 56.4, 6.6, 1.7], [28.4, 64.6, 2, 6.2], [4.8, 54.3, 7.4, 0.8], [4.8, 51.8, 7.4, 0.8], ...[1.5, 4.2, 8.1].map((x) => [x, 53, 0.8, 3.2])], rings: [[-1.2, 52.9], [20, 55.4], [-13.2, 65.3]],
          polys: [[[6.2, 62.2], [10, 62.2], [10, 63.6], [7.6, 63.6], [7.6, 66.5], [6.2, 66.5]], [[8.6, 64.6], [10.8, 64.6], [18.4, 55.8], [19, 54.6], [19, 51.4], [22.8, 51.4], [22.8, 52.4], [24.2, 53.6], [24.2, 55.2], [23, 55.2], [21.8, 53.4], [20.8, 53.6], [21, 56.6], [19.4, 56.8], [11.6, 65.7], [8.6, 65.7]], [[1.4, 53.4], [1.4, 54.6], [-0.6, 56], [-2.2, 56], [-2.2, 55.4], [0.4, 53.4]]],
        },
      },
      { // the whole lower cover: speaker box in the corner under the coil sheet, printed aerials on the rest
        slot: 'loudspeaker', outline: [[-31.8, -72, 5], [9.6, -72, 1.1], [9.6, -69.6, 1.1], [31.8, -69.6], [31.8, -52], [1.4, -52, 1], [1.4, -54.2, 1], [-31.8, -54.2]], z: [1.65, 2.35], mouth: [-17.2, -72.8, 11, 1.2],
        window: [-20.7, -59.6, 9.4, 4.6], deep: [[-20.4, -67, 12.6, 9, -1.85]], contacts: [[1, -69.4], [27, -67]],
        aerials: { boxes: [[11.6, -55.3, 20, 2.8], [-18, -70.3, 13, 0.8], [-24.6, -69, 0.8, 2.6], [20.9, -67.8, 1.9, 1.9]], rings: [[24.6, -53.5], [24.6, -57.2], [9.5, -63.8], [12.7, -63.8], [-2.2, -65.9]], polys: [
          [[-3.2, -62.8], [-3.2, -57.4], [-4.2, -57.4], [-4.2, -62.8], [-8.8, -62.8], [-8.8, -66.6], [-10.6, -67.7], [-19.6, -67.7], [-19.6, -68.4], [-6.2, -68.4], [-6.2, -68.6], [0.8, -68.6], [0.8, -65.2], [25.2, -65.2], [26, -63.4], [29.2, -63.2], [29.2, -61.2], [28.3, -61.2], [28.3, -62.1], [10, -62.1], [8.4, -62.8]],
          [[15.2, -59.8], [26.2, -59.8], [26.2, -52.4], [23.3, -52.4], [23.3, -58.3], [15.2, -58.3]]] },
      },
    ],
    motor: { print: 'M50', x: 24.2, y: 62, r: 4.9, z: [-1.93, 1.3] },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [{ joint: 'port_low', x: 10.8, y: -55, n: 62, z: 0.05 }, { joint: 'antenna_low', x: 19.8, y: -57.6, n: 20, a: 90, z: 0.05 }],
      board: {
        seed: 68, z: [0.05, -0.5], edge: 'pcb_blue', colour: 'blue', outline: [[-12.6, -72.2], [22.2, -72.2], [22.8, -70.4], [27.6, -70], [27.6, -52.2], [3.4, -52.2], [3.2, -58.4], [-2.6, -59], [-4, -60.4], [-4.2, -62], [-8.8, -62.8], [-9.4, -66], [-12.6, -67.4]],
        holes: [...PORT.map((p) => [...p, 0.75]), [-8.9, -70.1, 1.2], [7.6, -60.5, 1.2]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.55, keep: [[-5, -73, 5.2, -67.2]], chips: [
          { id: 'tuner', x: 14.3, y: -61, w: 2.6, h: 3.6, t: 0.6, finish: 'shield_can', dot: false }, { id: 'mic', x: 7.9, y: -68.3, w: 2.5, h: 3.4, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: 19.4, y: -67.8, w: 1.8, h: 2.6, t: 0.5, print: 'PM946' },
          { id: 'switch', x: 13, y: -69, w: 2, h: 2, t: 0.5, print: 'PM616' }, { id: 'guard', x: 16.6, y: -69, w: 1.6, h: 2, t: 0.45, print: 'AMP537' }, { id: 'motor_driver', x: 24.6, y: -66.7, w: 1.8, h: 2.2, t: 0.5, print: 'DPS657' },
          ...[12.4, 16.3, 20.1].map((x, i) => ({ id: `spring${i}`, x, y: -71.3, w: 2.6, h: 1, t: 1.1, finish: 'contact_gold', dot: false })),
        ], coils: [{ x: -0.9, y: -62.5, w: 1.2, h: 2 }, { x: 1.1, y: -62.5, w: 1.2, h: 2 }, { x: 12.8, y: -64.9, w: 1.1, h: 2 }] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12, pts: [[17, 21.4, 2.05], [17, 18.8, F], [16.4, 8, F], [14.4, -2, F], [12.4, -14, F], [11.6, -30, F], [10.8, -44, F], [10.8, -50.6, F]], marks: [[16.4, 11.4, 7, 7, F + 0.08, 'MAIN \u25b2'], [12, -20, 4, 12, F + 0.08], [10.8, -42, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 4.4, pts: [[25.8, 21.4, 1.9], [25.8, 18.8, F], [27.4, 15, F], [29, 11, F], [29.2, 6, F], [29.2, -34, F], [27.6, -38.6, F], [21.4, -44.6, F], [19.8, -47.4, F], [19.8, -50.6, F]], marks: [[29.2, -2, 3, 20, F + 0.05], [29.2, -28, 3, 14, F + 0.05]] },
    ],
    waves: [{ slot: 'wave_left', x: -31.8, y: -19.6, w: 1.9, h: 22.6, z: [-1.93, 1.5] }, { slot: 'wave_right', x: 31.3, y: 43.4, w: 1.9, h: 22.6, z: [-1.93, 1.5] }],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 8, to: 51, at: [13.4, 36, 48] }],
    fingers: [[31.6, -14, 90], [31.6, -34, 90], [-27, -72, 0]], antennas: [],
    cables: [
      { joint: 'screen', w: 12, pts: [[-20.8, -55.4, -2.3], [-20.8, -54, -1.5], [-20.8, -52.4, 0.6], [-20.8, -51.2, 1.8], [-20.8, -49.8, F], [-20.8, -47, F], [-20.6, -40, F], [-17.6, -32, F], [-14, -26, F], [-13.2, -18, F], [-12.6, -4, F], [-7, 6, F], [0.6, 12, F], [3.1, 18.8, F], [3.2, 21.6, 1.9]] },
      { joint: 'port', from: 'port_cable', w: 12, pts: [[17, 21.2, 2.06], [17, 22.8, 1.6]] }, { joint: 'port_low', from: 'port_cable', w: 12, pts: [[10.8, -50.8, F - 0.05], [10.8, -51.7, 1.45], [10.8, -53, 1.2]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[25.8, 21.2, 1.92], [25.8, 22.6, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[19.8, -50.8, F - 0.05], [19.8, -51.7, 1.45], [19.8, -54, 1.1]] },
      { joint: 'battery', w: 4, pts: [[-16.6, 18.4, 1.2], [-16.6, 20.8, 1.4], [-16.6, 22.8, 1.44]] }, { joint: 'coil', w: 3.4, pts: [[-13, 25, 2.1], [-12.4, 26.6, 1.8]] },
      { joint: 'wave_left', from: 'wave_left', w: 3, pts: [[-30.9, -9, 1.5], [-29.8, -8, 2.2], [-27.4, -5, F], [-24.6, 0, F], [-21.8, 8, F], [-21.2, 18.4, F], [-21.2, 22, 1.7]] }, { joint: 'wave_right', from: 'wave_right', w: 3, pts: [[30.4, 41, 1.3], [28.6, 41, 1.6], [27, 41, 1.6]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-32.4, 21, 0], [-31, 21.2, 1], [-28.6, 21.6, 1.5], [-25.6, 22, 1.6]] },
      { joint: 'front_camera', w: 4, pts: [[-0.6, 64.4, 1.1], [-0.6, 61, 1.5]] }, { joint: 'earpiece', w: 2.4, pts: [[10.8, 52, 1.6], [10.8, 50, 1.5]] },
      { joint: 'camera_main', w: 6, pts: [[-21, 32, -1.3], [-20.4, 29, -1.28]] }, { joint: 'camera_wide', w: 2.4, pts: [[-17.2, 64.4, -1.2], [-14.6, 64.4, -1.24]] },
    ],
    covers: [],
    screws: [
      ...screws('coil', 'coil', COIL, 4, 2.33, { post: false }), ...screws('earpiece', 'earpiece', EAR, 4, 2.31, { under: 0.7 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 4, 2.33, { under: 0.7 }),
      ...screws('wave_left', 'wave_left', [[-31.8, -4.8], [-31.8, -34.4]], 3.4, 1.7), ...screws('wave_right', 'wave_right', [[31.3, 58.2]], 3.4, 1.7), { id: 'board', part: 'board', x: -29.6, y: 61.6, mm: 4, z: 2.05, under: 0.45, drive: PH }, ...screws('port', 'port', PORT, 3.4, 0.05, { post: false, mm: 2 }),
    ],
    screen: { z: 2.5, foil: 'phone_copper', sheet: [[-30, -51], [30, -51], [30, 62], [-30, 62]], driver: { x: 21, y: -57.6, w: 16, h: 7.8 }, driverChips: [[-4, 0, 6, 6], [5, -1, 3.2, 2.2]], hooks: [], pads: [[32, 12], [32, -8], [-32, -14], [-32, 20]], sensor: { x: -8, y: 70 } },
    order: { // the port board holds the card reader; the cameras leave the phone on the main board
      parts: { ...I.order.parts, coil: { under: ['back_glass'] }, earpiece: { under: open }, vibration_motor: { under: deep, bond: ['tape', 1] }, board: { under: deep }, wave_left: { under: open }, wave_right: { under: open }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] } },
      joints: { ...I.order.joints, coil: ['back_glass'], wave_left: open, wave_right: open, earpiece: open, front_camera: deep },
    },
    simReader: { x: 15.4, y: -64, w: 15.4, h: 14, a: -90, low: true, z: -0.5 },
  },

  board: {
    seed: 66, z: [top, -0.15], edge: 'pcb_blue', colour: 'blue',
    outline: [[-31, 23], [-27, 22.6], [-25.4, 21.7], [-10, 21.7], [-9.6, 23.6], [-8.4, 25], [-6.2, 25], [-5, 23.6], [-4.6, 21.7], [30, 21.7], [30, 27], [28, 27.4], [28, 50], [27, 52], [27, 55.4], [17.4, 55.4], [17.4, 50.8], [13.6, 50.8], [13.6, 53.8], [4.8, 53.8], [4.8, 58.4], [3, 62], [-3.4, 62], [-3.4, 59.4], [-4.6, 57.6], [-6.6, 58], [-7, 60.4], [-6.4, 63], [-6.4, 72], [-12.4, 72], [-15.8, 67], [-15.8, 60], [-13, 58], [-13, 29.4], [-24.6, 29.4], [-26.4, 26.4], [-31, 26.2]],
    holes: [[-10.3, 45, 1.1], [18.9, 47.4, 1.1]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'screen', x: 3.2, y: 24.3, n: 62 }, { joint: 'port', x: 17, y: 24.3, n: 62 }, { joint: 'antenna', x: 25.8, y: 25.2, n: 20, a: 90 }, { joint: 'battery', x: -16.6, y: 25.2, n: 12, W: 3, pitch: 0.5, a: 90 }, { joint: 'coil', x: -11.6, y: 28.4, n: 10, a: 90 }, { joint: 'wave_left', x: -21.2, y: 25.4, n: 18, a: 90 },
      { joint: 'buttons_right', x: -24.4, y: 24.2, n: 10, a: 90 }, { joint: 'wave_right', x: 24.9, y: 41.2, n: 18, a: 90 }, { joint: 'front_camera', x: -0.6, y: 56, n: 26, a: 90 }, { joint: 'earpiece', x: 10.8, y: 48, n: 10 },
      { joint: 'camera_main', side: 'under', x: -20, y: 25.2, n: 34 }, { joint: 'camera_wide', side: 'under', x: -11.6, y: 64.4, n: 20, a: 90 },
    ],
    faces: {
      front: {
        density: 0.9,
        chips: [
          { id: 'processor', x: 12, y: 34.8, w: 14, h: 13.4, t: 0.5, print: 'QUORK SD88G' }, { id: 'ram', slot: 'ram', x: 12, y: 34.8, w: 13.4, h: 12.6, t: 0.6, lift: 0.5 }, { id: 'storage', slot: 'storage', x: -0.4, y: 38, w: 8.4, h: 10.8, t: 0.95 },
          { id: 'power', slot: 'power_chip', x: 5, y: 48, w: 4, h: 3.2, t: 0.6, print: 'SPM981 A2' }, { id: 'charge', slot: 'charge_chip', x: 15.2, y: 43.7, w: 2.6, h: 3.6, t: 0.6, print: 'SCP77 2003' }, { id: 'sound', x: 0, y: 48.2, w: 3.2, h: 3.4, t: 0.55, print: 'DSP843' },
          { id: 'lamp', x: -8.7, y: 64.6, w: 3.4, h: 3.8, t: 1.5, finish: 'flash_lens', balls: false, dot: false }, { id: 'mic_can', x: -8.9, y: 69.8, w: 3.2, h: 2.4, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'camera_power', x: -9.7, y: 58.2, w: 2.6, h: 3, t: 0.6, print: 'PM946' },
          { id: 'gyro', x: -4, y: 43.4, w: 2, h: 2.6, t: 0.7, print: '6AXIS' }, { id: 'aerial1', x: -4.8, y: 47.2, w: 2.2, h: 2.2, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'aerial2', x: -6, y: 28.4, w: 2.2, h: 2.2, t: 0.7, finish: 'contact_gold', dot: false },
          { id: 'transceiver', x: 25.9, y: 35.6, w: 2.8, h: 2.6, t: 0.6, print: 'TRX546' }, { id: 'switch', x: 23.2, y: 31.8, w: 1.9, h: 2.4, t: 0.55, print: 'PM616' }, { id: 'nfc', x: 23.8, y: 46.4, w: 2.6, h: 2.8, t: 0.55, print: 'NFC210' },
          { id: 'spring0', x: 19.8, y: 53.2, w: 1.1, h: 2.2, t: 1, finish: 'contact_gold', dot: false }, { id: 'spring1', x: 22.4, y: 53.2, w: 1.1, h: 2.2, t: 1, finish: 'contact_gold', dot: false }, { id: 'spring2', x: 3.4, y: 51.6, w: 1.1, h: 2.2, t: 1, finish: 'contact_gold', dot: false },
        ],
        coils: [{ x: -11.8, y: 39.6, w: 1.2, h: 2.2 }, ...[44.2, 42.6].map((y) => ({ x: 18.9, y: y - 0.6, w: 1.9, h: 1.1 })), ...[51.4, 52.8].map((y) => ({ x: -4.2, y, w: 1.8, h: 1 })), { x: 26, y: 30.4, w: 1.4, h: 2 }],
        cans: [{ id: 'shield', slot: 'board_shield', x: 5.9, y: 34.6, w: 31.8, h: 15.6, t: 1.4, pits: [[0, 2], [8, -0.4], [-4.8, 6.4]], outline: [[-9.3, -7.8], [15.9, -7.8], [15.9, 6.6], [8.2, 6.6], [7.6, 7.8], [-8.6, 7.8], [-8.6, 6.6], [-15.9, 6.6], [-15.9, -3], [-9.8, -3.2]] }],
      },
      inner: {
        density: 0.85, keep: [[-16.4, 49.4, -13, 72]],
        chips: [
          { id: 'modem_power', x: 0, y: 40.6, w: 6, h: 6, t: 0.6, print: 'PMX65Q' }, { id: 'radio', x: 9.4, y: 40.4, w: 6.4, h: 6, t: 0.6, print: 'TRX735' }, { id: 'codec', x: -7, y: 38, w: 4.4, h: 4.2, t: 0.6, print: 'DSP843' }, { id: 'amp1', x: 0.4, y: 31.4, w: 5, h: 4, t: 0.6, print: 'FEM8245' }, { id: 'amp2', x: 10, y: 31, w: 4, h: 4.6, t: 0.6, print: 'FEM5844' },
          { id: 'wifi', x: 21.4, y: 38.4, w: 9, h: 7.4, t: 0.9, print: 'MGW1232', finish: 'shield_can' }, { id: 'wireless', x: 20, y: 28.6, w: 4.4, h: 3.6, t: 0.6, print: 'WPR5936' }, { id: 'secure', x: 1.6, y: 54.6, w: 2.8, h: 3, t: 0.55, print: 'STC1A3' }, { id: 'light', x: -9.2, y: 58, w: 2.4, h: 4.6, t: 0.9, finish: 'sensor_window', dot: false, balls: false }, { id: 'mic_can', x: -9.6, y: 52, w: 2, h: 3, t: 0.8, finish: 'shield_can', dot: false },
        ],
        coils: [{ x: 9.6, y: 51.6, w: 2, h: 1.4 }, { x: 23.6, y: 45, w: 2.2, h: 1.3 }], cans: [{ id: 'modem', x: 3.2, y: 36, w: 25.4, h: 19, t: 1.1 }],
      },
    },
    wet: 'port', wetSpots: [[17, 27.2, 8, 1.4], [-20, 24, 3, 3], [25.6, 38, 2.4, 1.4]], short: { side: 'front', x: 23.4, y: 36.2 }, scrape: [-11.8, 35.4, 80, 4],
  },
};
