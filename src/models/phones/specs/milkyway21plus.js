// Samwich Milkyway 21 Plus (names.companies.samwich.devices.milkyway21plus): the middle one of its year. Built like the Milkyway 21 (wrap-round camera corner, upper cover is
// the ear speaker, SIM drawer at the bottom), but with a glass back, its own board with the processor on the screen side, a square motor, and no side aerials.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as small, screws } from './milkyway21.js';
const PH = 'PH000', top = 0.55, F = 2.27, I = small.inside;
const COIL = [[-12.5, 48.6], [20.9, 51.9], [28.8, 34.4], [-29.6, 31.8], [-9.3, 27]], EAR = [[-18.6, 74.3], [19.1, 72], [-5.2, 65.3], [4.1, 65.4], [-14.4, 56.3], [15.4, 57], [27.8, 57.2]];
const LOWER = [[-31.1, -72.8], [-8.1, -75.2], [-6.9, -65.5], [8.1, -65.8], [31.6, -60.9], [32.3, -71.7]], PORT = [[-7, -69.9], [6.5, -69.9], [26.9, -66.9]];
const open = ['back_glass', 'coil'], deep = [...open, 'earpiece'], keep = (o, ...gone) => Object.fromEntries(Object.entries(o).filter(([k]) => !gone.includes(k)));

export const spec = {
  ...small, id: 'milkyway21plus', size: { w: 75.6, h: 161.5, d: 7.8 },
  front: { active: 2.32, curve: 0.7, cut: { w: 3.9, h: 3.9, y: 75.4, lens: 0, r: 1.7 }, earpiece: { kind: 'edge', w: 11 } },
  back: { material: 'phone_milkyway21plus_back', curve: 3 },
  camera: {
    ...small.camera, x: -26.6, y: 56.9, w: 22.4, h: 47.7, wrap: { x: -15.4, y: 33, r: 5 },
    lenses: [{ name: 'main', x: -25, y: -1.1, r: 4.7, rise: -0.86 }, { name: 'ultrawide', x: -25, y: 12.2, r: 4.7, rise: -0.86 }, { name: 'tele', x: -25, y: -14.3, r: 4.7, rise: -0.86 }],
    extras: { flash: { x: -10.1, y: 12, r: 1.9, flat: true } },
  },
  sides: {
    ...small.sides, buttons: [{ name: 'button_volume', side: 'right', y: 46.7, len: 19, w: 2 }, { name: 'button_power', side: 'right', y: 18.4, len: 10, w: 2 }],
    sim: { side: 'bottom', x: -16.4, len: 15.2, w: 2.4, z: 0.45, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.6, x: [15.3, 17.3, 19.3, 21.3, 23.3] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-7.4] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [9.4] }],
    bands: { top: [], left: [-66.7, 41, 66.7], bottom: [-25.5, 25.5], right: [-66.7, 66.7] },
  },
  screenMaterial: 'phone_milkyway21plus_screen', batteryMaterial: 'phone_milkyway21plus_battery', boardMaterial: 'phone_milkyway21plus_board',
  variants: small.variants.map((v) => (v.priceTimes ? { ...v, priceTimes: 1.05 } : v)),
  colours: {
    black: { back: '#1b1c1f', bump: '#141416', metal: '#232427', band: '#101113' }, silver: { back: '#d5d8de', bump: '#141416', metal: '#c3c7cd', band: '#a9adb3' }, violet: small.colours.violet,
    pink: small.colours.pink, gold: { back: '#e2cdb0', bump: '#141416', metal: '#d3b58c', band: '#b99b72' }, red: { back: '#a3262f', bump: '#141416', metal: '#8d2029', band: '#6f1820' },
  },

  inside: {
    z: { plate: [-2.2, -1.95], top: 2.35 }, plateMaterial: 'phone_plate', tornCable: 'buttons_right',
    plateHoles: [[-0.4, 73.5, 9.4, 8.6], [-20.9, -62.9, 17, 11], [11.6, 67, 5, 2.4, 0.6]], ribs: [[0.6, -56.1, 64, 0.7, 2.6]],
    coil: {
      x: -3, y: -14, r: 25, bracket: {
        z: 2.18, sheetZ: 2.76, paper: [[14.6, -31.4], [22, -31.4], [22, -28], [14.6, -28]], paperMaterial: 'sticker_black', springs: [[-6, 52.4], [7.4, 52.4]],
        plates: [[[-30, 26], [-16.8, 26], [-16.8, 28.6], [-12.8, 28.6], [-12.8, 25.4], [-5.4, 25.4], [-5.4, 26.8], [30, 26.8], [30, 32], [31, 34], [31, 36.4], [26.6, 37.6], [20.8, 38.4], [19.6, 40.6], [20.8, 43.4], [28.2, 43.4], [28.2, 53.2], [16.8, 53.2], [16.4, 51.6], [-4.6, 51.6], [-5.6, 50.4], [-14.8, 50.4], [-14.8, 46.2], [-7, 44.6], [-7, 34], [-12, 33], [-14.4, 31.6], [-27.2, 31.6], [-27.6, 33.8], [-31.8, 33.8], [-31.8, 30], [-30, 28]]],
        films: [[[-5.2, 27.4], [24.6, 27.4], [24.6, 37], [13.4, 37], [13.4, 38.8], [18.2, 38.8], [18.2, 42], [9.6, 42], [9.6, 50.8], [-4.4, 50.8]], [[10.4, 42.9], [18.8, 42.9], [21.4, 45], [21.4, 48.4], [17.4, 49.4], [15.8, 50.8], [10.4, 50.8]]], sheetHoles: [],
        sheet: [[-30.6, -69.4], [-13, -69.4], [-13, -61.4], [1.4, -61.4], [1.4, -55], [17.6, -55], [17.6, -49.6], [25.6, -41], [23, 20], [22.4, 25], [-11.2, 25], [-11.2, 21.2, 0.6], [-12.8, 21.2, 0.6], [-12.8, 28.8], [-9, 32], [-7.6, 35], [-7.6, 43.8], [-12, 43.8], [-12, 34.6], [-14.4, 32], [-17, 28.4], [-17, 19.8], [-27, 19.4], [-30.6, 16.4]],
      },
    },
    lid: { plain: true, films: [[8, 63, 44, 22, 2], [1, -12, 60, 76, 3], [0, -67, 60, 18, 2]], leads: [], hooks: [] },
    battery: { foil: true, outline: [[-31.2, -55.3], [33.2, -55.3], [33.2, 22.7], [-31.2, 22.7]], r: 2.4, z: [-1.93, 2.2], belly: [1, -16], bellyR: [19, 31], guard: [1.6, 23.2, 0, 42], tape: [] },
    cameras: [
      { name: 'main', x: -25, y: 55.8, w: 14, h: 12.7, z: [-2, 1.9], comb: 0, face: 'shield_can', lensR: 5.3 }, { name: 'ultrawide', x: -25, y: 69, w: 9.2, h: 8.6, z: [-1.9, 1.5], comb: 0, print: 'MCM-12U', lensR: 4.2 },
      { name: 'tele', x: -25, y: 42.6, w: 14, h: 12.7, z: [-2, 1.9], comb: 0, face: 'shield_can', lensR: 5.3 },
    ],
    cameraPlate: { square: true, z: 2.05, outline: [[-33.4, 33.7], [-15.9, 33.7], [-15.9, 63.4], [-18.9, 65.4], [-18.9, 72.2], [-21.4, 74.9], [-31.2, 74.9], [-31.2, 68.2, 1], [-33.4, 68.2, 1]], field: [-24, 34.95, 9, 0.7] },
    cameraBars: [],
    frontCamera: { x: -0.4, y: 72.9, w: 8.6, h: 8, z: [-1.6], modules: [{ name: 'camera', x: 0, y: 75.4, w: 5.4, h: 5, z: 1.8 }] },
    speakers: [
      { // the whole upper cover: ear speaker box in its pocket, printed aerials on the rest
        slot: 'earpiece', outline: [[-15.2, 50.9], [-5, 50.9, 1.2], [-5, 53.5, 1.2], [31.8, 53.5], [31.8, 73.6], [16, 73.6, 1.6], [16, 77, 1.6], [-20.4, 77, 1.2], [-20.4, 74.4, 1.2], [-17.8, 71.4, 1], [-17.8, 65, 1], [-15.2, 62.6, 1]],
        z: [1.62, 2.3], mouth: [10, 76.8, 6, 0.8], deep: [[11.6, 66, 10.6, 13.6, -1.85]], window: [-8.7, 58.5, 3, 3, 'port_insert'], contacts: [], print: 'NA21 E1D', label: [28, 70.2, 5.4, 5.4], through: [[-10.1, 68.8, 5, 7.2]],
        aerials: {
          boxes: [[-9, 73.2, 9.6, 1], [-5.3, 70.5, 3, 4.4], [-2.1, 65.6, 1, 15.2], [-1.1, 72.8, 1.1, 0.8], [-0.1, 65, 1, 16], [4.6, 62.3, 8.4, 1], [4.6, 57, 8.4, 0.9], [3.9, 59.6, 1.1, 4.4], [7.8, 59.6, 2, 4.4], [3.9, 55.4, 1.1, 2.2],
            [7.3, 71.6, 1, 7], [9.4, 67.6, 5.2, 0.9], [11.5, 64.1, 1, 6], [15.6, 60.6, 9.2, 0.9], [14.1, 71.4, 1, 3.8], [18.2, 69, 9.2, 0.9], [22.4, 70.8, 0.9, 2.6], [18.1, 64.8, 4.2, 7.4], [23.4, 63, 6.2, 1.1], [20, 57.4, 1, 5.4]],
          rings: [[-3.2, 56], [21.8, 60.6]],
          polys: [[[-13.8, 67.6], [-13.8, 73.7], [-15.6, 73.7], [-17, 72], [-17, 69.2], [-15.6, 67.6]], [[22.2, 54.6], [23.2, 54.6], [23.2, 57.6], [24.6, 57.6], [26.8, 60], [29, 60.1], [29, 61.1], [26.4, 61], [24.2, 58.7], [22.2, 58.7]]],
        },
      },
      { // the whole lower cover: flat steel box over the screen connector, printed aerials on the rest
        slot: 'loudspeaker', outline: [[-33.8, -77, 5], [9.4, -77, 1.3], [9.4, -74.2, 1.3], [33.8, -74.2], [33.8, -57.3], [-10, -57.3, 1.1], [-10, -59.6, 1.1], [-33.8, -59.6]], z: [1.65, 2.35], mouth: [-19.3, -77.8, 12, 1.2],
        window: [-20.8, -65.6, 17.4, 9.8], deep: [[-21, -72.6, 13, 6.4, -1.85]], contacts: [[1.6, -71.6], [28.4, -71]],
        aerials: {
          boxes: [[23.1, -74.2 + 1.9, 1.9, 1.9], [-11.6, -74.6, 0.8, 3], [-20.4, -71.6, 17, 0.7], [-18, -73.4, 21, 0.8]], rings: [[27.4, -59.2], [27.4, -62], [11.8, -68.7], [14.6, -67.4], [31.6, -66.2]],
          polys: [[[0, -58.7], [0, -68.4], [-3.6, -68.4], [-3.6, -70], [1.8, -70], [1.8, -63.3], [25.4, -63.3], [25.4, -66.7], [12, -66.7], [11.6, -68], [9.4, -68.6], [9.4, -70], [12.6, -70], [13.4, -70.7], [20.4, -70.7], [20.4, -69.8], [29.6, -69.8], [29.6, -58.7]], [[-9, -68], [-9, -71.4], [-12, -71.4], [-12, -72.6], [-7.4, -72.6], [-7.4, -70.6], [-5.4, -70.6], [-5.4, -68]]],
        },
      },
    ],
    motor: { x: 23.4, y: 64.2, w: 10, h: 8.4, z: [-1.93, 1.3], face: 0.88 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [{ joint: 'port_low', x: 10.7, y: -60.6, n: 62, z: 0.05 }, { joint: 'antenna_low', x: 19.8, y: -61, n: 20, a: 90, z: 0.05 }],
      board: {
        seed: 71, z: [0.05, -0.5], edge: 'pcb_blue', colour: 'blue', outline: [[-12.8, -77], [22.4, -77], [23.4, -75], [29.6, -74.8], [30.4, -70], [33.4, -69.2], [33.4, -63.2], [30.4, -62.6], [30.4, -57.4], [2.2, -57.4], [1.4, -62.8], [0, -64.8], [-4.2, -64.8], [-5.4, -67], [-9.4, -68.8], [-9.4, -72.2], [-12.8, -72.2]],
        holes: [...PORT.map((p) => [...p, 0.75]), [-8.1, -75.2, 1.2], [8.1, -65.8, 1.2]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.55, keep: [[-5, -78, 5.2, -72.2]], chips: [
          { id: 'tuner', x: 15.2, y: -66, w: 2.8, h: 3.8, t: 0.6, finish: 'shield_can', dot: false }, { id: 'mic', x: 8, y: -73.4, w: 2.5, h: 3.6, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: 12.8, y: -73.4, w: 1.8, h: 2.4, t: 0.5, print: 'PM946' },
          { id: 'switch', x: 16.6, y: -73.2, w: 2, h: 2, t: 0.5, print: 'PM616' }, { id: 'guard', x: 19.4, y: -73.4, w: 1.6, h: 2.4, t: 0.45, print: 'AMP537' }, { id: 'motor_driver', x: 25.2, y: -72.2, w: 1.8, h: 2.2, t: 0.5, print: 'DPS657' },
          ...[[12.5, -76.1], [16.4, -76.1], [20.2, -76.1], [27.4, -73.8], [26.4, -58.8], [26.4, -61.8]].map(([x, y], i) => ({ id: `spring${i}`, x, y, w: 2.4, h: 1, t: 1.1, finish: 'contact_gold', dot: false })),
        ], coils: [{ x: -2.4, y: -67.2, w: 1.2, h: 2 }, { x: -0.3, y: -67.2, w: 1.2, h: 2 }, { x: 11.8, y: -66, w: 1.1, h: 2 }, { x: 11.8, y: -70, w: 1.2, h: 2.1 }] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 12.6, pts: [[15.5, 24.6, 2.05], [15.5, 22, F], [15, 10, F], [13.6, -2, F], [11.8, -14, F], [10.8, -30, F], [10.6, -46, F], [10.6, -56, F]], marks: [[15.2, 15, 7, 7, F + 0.08, 'MAIN \u25b2'], [11.8, -14, 5, 9, F + 0.08], [10.6, -49, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 4.6, pts: [[25.5, 24.6, 1.9], [25.5, 22, F], [26.6, 18, F], [28.6, 13, F], [29.4, 8, F], [29.4, -29, F], [28, -35, F], [24.6, -41, F], [21, -45.4, F], [19.8, -49.4, F], [19.8, -56, F]], marks: [[29.4, -6, 3, 22, F + 0.05]] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 13, to: 56, at: [18.4, 40.7, 52.7] }],
    fingers: [[33.6, -10, 90], [33.6, -38, 90], [33.8, 69.6, 90], [-29, -77, 0]], antennas: [],
    cables: [
      { joint: 'screen', w: 12, pts: [[-21.5, -61.2, -2.3], [-21.5, -59.8, -1.5], [-21.5, -58.4, 0.6], [-21.5, -57.2, 1.8], [-21.5, -55.6, F], [-21.5, -52, F], [-21, -43, F], [-18.4, -35, F], [-15, -28, F], [-13.6, -19, F], [-13.2, -4, F], [-9, 6, F], [-2, 13.2, F], [1.2, 20, F], [1.4, 24.8, 1.9]] },
      { joint: 'port', from: 'port_cable', w: 12.6, pts: [[15.5, 24.4, 2.06], [15.5, 26, 1.6]] }, { joint: 'port_low', from: 'port_cable', w: 12.6, pts: [[10.6, -56.2, F - 0.05], [10.6, -57.1, 1.45], [10.6, -58.6, 1.2]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[25.5, 24.4, 1.92], [25.5, 25.4, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[19.8, -56.2, F - 0.05], [19.8, -57.1, 1.45], [19.8, -58, 1.1]] },
      { joint: 'battery', w: 4, pts: [[-17, 20.9, 1.2], [-17, 24.2, 1.4], [-17, 26.6, 1.44]] }, { joint: 'coil', w: 3.4, pts: [[-9.9, 35.2, 2.1], [-10, 36.8, 1.8]] }, { joint: 'vibration_motor', w: 2.6, pts: [[26.5, 60.4, 1], [26.5, 57, 1.4], [26.5, 55, 1.5]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-34.6, 23.2, 0], [-33.2, 23.4, 1], [-30.8, 23.6, 1.5], [-28, 24.2, 1.6]] },
      { joint: 'front_camera', w: 4, pts: [[-0.5, 69.2, 1.1], [-0.5, 64.8, 1.5]] }, { joint: 'earpiece', w: 2.4, pts: [[10.7, 55.6, 1.6], [10.7, 53.9, 1.5]] },
      { joint: 'camera_main', w: 6, pts: [[-22.6, 36, -1.3], [-22.2, 33, -1.28]] }, { joint: 'camera_wide', w: 2.4, pts: [[-19.4, 69, -1.2], [-16.6, 69, -1.24]] },
    ],
    covers: [],
    screws: [
      ...screws('coil', 'coil', COIL, 3.9, 2.33, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.9, 2.31, { under: 0.7 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.9, 2.33, { under: 0.7 }),
      { id: 'board', part: 'board', x: -31.5, y: 66, mm: 3.9, z: 2.05, under: 0.45, drive: PH }, ...screws('port', 'port', PORT, 3.4, 0.05, { post: false, mm: 2 }),
    ],
    screen: { z: 2.5, foil: 'phone_copper', sheet: [[-32, -55], [32, -55], [32, 66], [-32, 66]], driver: { x: 20.9, y: -62.9, w: 16, h: 10.4 }, driverChips: [[-4, 1, 6, 6], [5, 0, 3.2, 2.2]], hooks: [], pads: [[34, 13], [34, -9], [-34, -15], [-34, 21]], sensor: { x: -8.6, y: 74.9 } },
    order: {
      parts: keep(I.order.parts, 'wave_left', 'wave_right'),
      joints: { ...keep(I.order.joints, 'wave_left', 'wave_right'), vibration_motor: deep },
    },
    simReader: { x: 16.4, y: -68.9, w: 15.4, h: 14, a: -90, low: true, z: -0.5 },
  },

  board: {
    seed: 70, z: [top, -0.15], edge: 'pcb_blue', colour: 'blue',
    outline: [[-32.4, 27], [-28.6, 27], [-28, 25.2], [-11.4, 25.2], [-11.4, 28.7], [-7.2, 28.7], [-7.2, 25.2], [30.4, 25.2], [30.4, 32.2], [26.8, 32.2], [26.8, 36.5], [30.4, 36.5], [30.4, 54.6], [26.4, 54.6], [26.4, 57.8], [17, 57.8], [17, 55.4], [13.8, 55.4], [13.8, 57.8], [5.5, 57.8], [5.5, 63.4], [2.4, 63.4], [2.4, 65.2], [-3.4, 65.2], [-3.4, 63.4], [-6.7, 63.4], [-6.7, 75.4], [-15, 75.4], [-17.4, 72], [-17.4, 63.4], [-15, 63.4], [-15, 58.2], [-12.6, 58.2], [-12.6, 54.4], [-15, 54.4], [-15, 33.4], [-27, 33.4], [-28.6, 30], [-32.4, 30]],
    holes: [[-12.5, 48.6, 1.1], [20.9, 51.9, 1.1]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'screen', x: 1.3, y: 27.5, n: 62 }, { joint: 'port', x: 15.5, y: 27.4, n: 60 }, { joint: 'antenna', x: 25.5, y: 27.8, n: 20, a: 90 }, { joint: 'battery', x: -17, y: 28.8, n: 8, W: 3, pitch: 0.5 }, { joint: 'coil', x: -10.2, y: 40.2, n: 22, a: 90 },
      { joint: 'buttons_right', x: -26.4, y: 27.4, n: 10, a: 90 }, { joint: 'vibration_motor', x: 26.5, y: 51.4, n: 18, a: 90 }, { joint: 'front_camera', x: -0.5, y: 59.6, n: 34, a: 90 }, { joint: 'earpiece', x: 10.7, y: 51.9, n: 10 },
      { joint: 'camera_main', side: 'under', x: -21.6, y: 29.2, n: 40 }, { joint: 'camera_wide', side: 'under', x: -13.6, y: 69, n: 20, a: 90 },
    ],
    faces: {
      front: { // back side: one shield over the storage and the power chips, the rest is radio, charging coil supply and lamp
        density: 0.9,
        chips: [
          { id: 'storage', slot: 'storage', x: 0.6, y: 37.4, w: 10.4, h: 12.6, t: 0.95 }, { id: 'power', slot: 'power_chip', x: 10.4, y: 43.6, w: 4.6, h: 5.2, t: 0.6, print: 'PMX65Q' }, { id: 'charge', slot: 'charge_chip', x: 14.4, y: 35.6, w: 5.4, h: 3.9, t: 0.6, print: 'SCP77 2003' }, { id: 'power2', x: 9, y: 35.4, w: 3, h: 3.4, t: 0.6, print: 'SPM981 A2' },
          { id: 'coil_supply', x: 1.4, y: 49.6, w: 3.8, h: 3.8, t: 0.6, print: 'WPR5936' }, { id: 'lamp', x: -10.1, y: 68.9, w: 3.4, h: 3.8, t: 1.5, finish: 'flash_lens', balls: false, dot: false }, { id: 'mic_can', x: -9.4, y: 73.8, w: 3.2, h: 2.4, t: 0.9, finish: 'contact_gold', dot: false },
          { id: 'coax1', x: -8.1, y: 46.7, w: 2.2, h: 2.2, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'coax2', x: -7.4, y: 31.8, w: 2.2, h: 2.2, t: 0.7, finish: 'contact_gold', dot: false },
          { id: 'near', x: 18.2, y: 46.3, w: 4, h: 3.2, t: 0.6, print: 'NFC210' }, { id: 'radio', x: 17.9, y: 42.4, w: 3.4, h: 2.6, t: 0.7, print: 'MGW1232', finish: 'shield_can' }, { id: 'radio2', x: 21.9, y: 35.5, w: 3, h: 2.6, t: 0.7, print: 'FEM8245', finish: 'shield_can' }, { id: 'air', x: 23.4, y: 43.5, w: 2.1, h: 2.5, t: 0.9, finish: 'shield_can', dot: false },
          { id: 'switch', x: 21.9, y: 39.8, w: 1.8, h: 2, t: 0.55, print: 'PM616' }, { id: 'uwb', x: 27.2, y: 44.6, w: 2.4, h: 3.2, t: 0.6, print: 'TRX546' }, { id: 'side', x: -23, y: 28.6, w: 2, h: 3.4, t: 0.55, print: 'AMP537' }, { id: 'coilcan', x: -16.8, y: 32.4, w: 2.2, h: 1.4, t: 0.8, finish: 'shield_can', dot: false },
          { id: 'spring0', x: 19.8, y: 56, w: 1.1, h: 2.2, t: 1, finish: 'contact_gold', dot: false }, { id: 'spring1', x: 3.8, y: 55.2, w: 1.1, h: 2.2, t: 1, finish: 'contact_gold', dot: false }, { id: 'spring2', x: -31, y: 28.3, w: 1.6, h: 1.9, t: 1, finish: 'contact_gold', dot: false },
        ],
        coils: [...[[-3.4, 51.6], [-1.8, 48.8], [4.2, 51.6], [5.8, 51.6], [4.2, 48.9]].map(([x, y]) => ({ x, y, w: 1.2, h: 2.2 })), { x: -13.4, y: 31.4, w: 1.2, h: 2.4 }, { x: 23.6, y: 32.8, w: 1.6, h: 0.9 }, { x: 21.2, y: 31.2, w: 1.3, h: 1.9 }, ...[70, 68.6].map((y) => ({ x: -16.1, y, w: 1, h: 1 }))],
        cans: [{ id: 'shield', slot: 'board_shield', x: 7.2, y: 40, w: 25, h: 19.6, t: 1.4, pits: [[-1.8, 3.9], [-0.9, 1.9], [3.4, -0.1], [5.9, -0.8]], outline: [[-12.5, -9.8], [12.5, -9.8], [12.5, -1], [8.3, -1], [8.3, 9.8], [-1.8, 9.8], [-1.8, 6], [-12.5, 6]] }],
      },
      inner: { // screen side: processor with the memory on top under the big shield with its heat pad
        density: 0.85, keep: [[-18, 54, -15, 75]],
        chips: [
          { id: 'processor', x: 4.4, y: 41, w: 14, h: 13.4, t: 0.5, print: 'QUORK SD88G' }, { id: 'ram', slot: 'ram', x: 4.4, y: 41, w: 13.4, h: 12.6, t: 0.6, lift: 0.5 }, { id: 'modem_power', x: -6.4, y: 40, w: 4.4, h: 4.6, t: 0.6, print: 'SPM981 A2' }, { id: 'radio', x: 0.4, y: 31, w: 6.4, h: 4.6, t: 0.6, print: 'TRX735' }, { id: 'codec', x: 9, y: 31, w: 4.4, h: 4.2, t: 0.6, print: 'DSP843' },
          { id: 'wifi', x: 21.4, y: 41.4, w: 8.4, h: 7.4, t: 0.9, print: 'MGW1232', finish: 'shield_can' }, { id: 'amp', x: 24.6, y: 30, w: 4, h: 5, t: 0.8, print: 'FEM5844', finish: 'shield_can' }, { id: 'amp2', x: 19.4, y: 33.4, w: 3.6, h: 4, t: 0.6, print: 'FEM8245' },
          { id: 'secure', x: 1.8, y: 60.2, w: 2.8, h: 3, t: 0.55, print: 'STC1A3' }, { id: 'light', x: -9.2, y: 63, w: 2.4, h: 4.6, t: 0.9, finish: 'sensor_window', dot: false, balls: false }, { id: 'mic_can', x: -9.6, y: 56.6, w: 2, h: 3, t: 0.8, finish: 'shield_can', dot: false },
        ],
        coils: [{ x: 9.6, y: 54.6, w: 2, h: 1.4 }, { x: 23.6, y: 47.4, w: 2.2, h: 1.3 }, { x: -4.4, y: 57.4, w: 2, h: 1.6 }], cans: [{ id: 'modem', x: 2.6, y: 39, w: 25.4, h: 22, t: 1.4 }],
      },
    },
    wet: 'port', wetSpots: [[15.5, 30, 8, 1.2], [-20, 31, 3, 2], [25.6, 38.4, 2.4, 1.4]], short: { side: 'front', x: 21.9, y: 37.6 }, scrape: [-12, 36, 80, 4],
  },
};
