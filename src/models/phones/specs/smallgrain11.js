// Smallgrain 11 (names.companies.smallgrain.devices.smallgrain11): glass curved over all four edges, a rounded camera island with a second step for the two big
// lenses. Inside it is built like most phones: board at the top with two big openings, battery in the middle, port board below. The screen
// plugs into the port board, so one of the two wide cables carries the picture up. The coil hangs on the black cover of the board.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in repair-guide photos.
import { can } from './milkyway22.js';
import { spec as base } from './smallgrain10.js';
import { screws } from './milkyway21.js';
const top = 0.6, LOW = -0.1, PORT = 0.05, F = 2.12, LX = -19.6;
const COVER = [[20.6, 76], [31.6, 61.2], [31.4, 46.6], [-31.7, 53.6], [-30.3, 27]], ISLAND = [[-31.5, 72.5], [-2.7, 76.3], [-26, 36.3]], BAR = [[-3.4, 26.7], [26, 26.6]], FOOT = [[-32.4, -59.3], [-31.6, -73], [-13, -76.4]], SHIELD = [[-5.1, -65.6], [8, -73.9], [32.6, -61.2], [30.8, -71.4]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const glass = ['back_glass'], island = [...glass, 'camera_cover'], barred = [...glass, 'middle_cover'], open = [...island, 'middle_cover', 'coil'], foot = [...glass, 'lower_cover'], loose = [...open, 'lower_cover', 'port_cable', 'screen_cable'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };

export const spec = {
  ...base, id: 'smallgrain11',
  size: { w: 74.6, h: 164.3, d: 8.06 }, corner: { r: 8.6, ramp: 0.35 }, glassIn: 3.23,
  frame: { ...base.frame, flat: 2.1, lip: 3.33, shelf: 2.73 },
  front: { active: 1.9, curve: 1.8, cut: { w: 4.2, h: 4.2, x: -27.1, y: 74.6, lens: 0, r: 1.8 }, earpiece: { kind: 'edge', w: 13 } },
  back: { material: 'phone_smallgrain11_back', curve: 3 }, screenMaterial: 'phone_smallgrain11_screen', batteryMaterial: 'phone_smallgrain11_battery', boardMaterial: 'phone_smallgrain11_board',
  camera: {
    slot: 'camera_cover', x: -13.2, y: 56.7, w: 32.3, h: 36.3, r: 11, ramp: 0.3, high: 1.1, soft: 0.4, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    pills: [[-19.9, 0, 18.2, 34.6, 9, 'phone_bump_glass', 0.6]], print: [-3.8, 0.4, 6.4, 1.3, '108MP OIS', true],
    lenses: [{ name: 'main', x: LX, y: 7.2, r: 6.6, rise: 0.2 }, { name: 'ultrawide', x: LX, y: -7.9, r: 5, rise: -0.3 }, { name: 'macro', x: -3.8, y: 7.2, r: 2.9, rise: -0.9 }],
    extras: { flash: { x: -3.8, y: -6.5, r: 2.5 } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 32, len: 20.4, w: 1.9 }, { name: 'button_power', side: 'right', y: 10.8, len: 9, w: 1.9 }], sim: { side: 'bottom', x: -18.6, len: 13.8, w: 2.3, z: 0.1, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.55, x: [17.4, 19.2, 21, 22.8, 24.6, 26.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [9.1] }, { name: 'speaker_mesh_top', side: 'top', r: 0.5, x: [-9, -10.8, -12.6] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [14.6] }, { name: 'remote_lamp', side: 'top', r: 1, x: [2.4] }],
    bands: { top: [-1], left: [-66.6, 66.6], bottom: [-10.4], right: [-66.6, 66.6] },
  },
  variants: [[8, 128], [8, 256], [12, 256]].map(([r, gb]) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: r === 8 ? 'MOLTEN LP5 8GB' : 'RIMECO LP5 12GB' }, storage: { print: `STASHA NV-${gb}G` }, ...(r === 12 && { priceTimes: 1.07 }) })),
  colours: { grey: { back: '#3b464c', bump: '#0d0f12', metal: '#4b585f', band: '#343e44' }, blue: { back: '#86a9cb', bump: '#0d0f12', metal: '#7f9fc0', band: '#6484a5' }, white: { back: '#e6e8ec', bump: '#0d0f12', metal: '#c9ced5', band: '#a5abb3' } },

  inside: {
    z: { plate: [-2.25, -2], top: 2.35 }, plateMaterial: 'phone_plate', tornCable: 'buttons_right',
    plateHoles: [[27.1, 74.6, 7, 6], [0, -44.2, 14.8, 17.2], [25, -57.9, 10, 1.3, 0.6], [13.6, 68.6, 10, 7]], ribs: [[0, 24.4, 60, 0.6, 2], [0, -56.9, 40, 0.5, 1.6]],
    floor: [['stiffener_steel', [[-9.6, 27.4], [23.6, 27.4], [23.6, 57.4], [8, 57.4], [8, 54.6], [20.8, 54.6], [20.8, 30.2], [-9.6, 30.2]]]],
    coil: {
      x: 0, y: -10.6, r: 25.4, bracket: { // black cover of the board with printed aerials; a long heat sheet hangs on it and carries the coil
        z: 2.18, sheetZ: 2.66, plateMaterial: 'port_insert', springs: [[-22, 33.4], [30, 34]],
        plates: [[[-33.6, 24.6], [-6.4, 24.6], [-6.4, 22], [-1.3, 24.6], [-1.3, 31.9], [6.6, 31.9], [6.6, 24.6], [33.6, 24.6], [33.6, 72], [29, 78.2], [-28.4, 78.2], [-33.6, 72.6]]],
        cuts: [[[0.2, 42.3], [0.2, 53.4], [1.4, 53.4], [1.4, 69], [-6.4, 69], [-6.4, 74.6], [-29.8, 74.6], [-29.8, 53.4], [-25, 50.8], [-25, 42.3]], [-27.8, 33.6, 1.6, 4]],
        films: [[[7, 30.6], [31.2, 30.6], [31.2, 41.8], [26.4, 41.8], [26.4, 68.2], [7, 68.2]], [[-15.6, 21.4], [-6, 21.4], [-6, 31], [-15.6, 31]]],
        labels: [
          ['stiffener_steel', [[0, 76.6], [7.4, 76.6], [7.4, 74.6], [10.6, 74.6], [10.6, 75.8], [18, 75.8], [18.6, 74.4], [22.8, 74.4], [23.2, 73.6], [28.6, 73.6], [28.6, 76], [22.8, 76.4], [21, 77.6], [18, 77], [7.4, 77.2], [7.4, 77.9], [0, 77.9]]],
          ['stiffener_steel', [[27.2, 46], [28.6, 46], [28.6, 48.8], [30, 48.8], [30, 45.6], [32.8, 45.6], [32.8, 47.8], [31.4, 49.4], [31.4, 51.6], [30.2, 52.4], [30.2, 63], [32.8, 63], [32.8, 67.8], [27.2, 67.8]]],
          ['stiffener_steel', [[-31.4, 25.2], [-18.2, 25.2], [-18.2, 33.2], [-21, 36.2], [-23.6, 36.2], [-24.4, 33.6], [-28.6, 33.6], [-28.6, 36.6], [-31.4, 36.6]]],
        ],
        patches: [[-22.4, 29.6, 4.6, 3.4], ...[59.6, 54.2, 48.4, 43.2, 38].flatMap((y) => [[13, y, 2.8, 2.8], [19.8, y, 2.8, 2.8]]), [26.2, 38, 2.8, 2.8]],
        sheet: [[-29.4, -43.6, 10], [29.4, -43.6, 10], [29.4, 20.6, 1.6], [26, 22.6], [14, 22.6], [13, 21.6], [-5.6, 21.6], [-15.8, 21.6], [-29.4, 20.6, 1.6]], paper: box(-3, -8.6, 3, -2.6), paperMaterial: 'strip_white', dots: [[0, -10.6, 24.6]],
      },
    },
    lid: { plain: true, films: [[17, 57, 32, 40, 2], [0, -8, 60, 72, 3], [0, -65, 58, 22, 2]], leads: [], hooks: [] },
    battery: {
      foil: false, outline: box(-32.4, -56, 32.7, 23.6), r: 2, z: [-1.98, 2], belly: [0, -16], bellyR: [20, 28], guard: [0, 24.2, 0, 44], tape: [],
      sheets: [ // black band over the electronics at the top; the orange strip and the clear sleeve that pull the battery out
        ['sticker_black', box(-31.4, 17, 31.6, 22.6), 0], ['foil_slate', [[26.8, -55], [31.6, -55], [31.6, 16.6], [26.8, 16.6]], 0], ['tape_black', box(28, -52, 30.8, 13), 1],
        ['flex_amber', [[-31.4, -55], [-14.8, -55], [-14.8, -36.4], [-19, -29.4], [-19, -6], [-22.8, 0.6], [-26, 10], [-28.4, 16.4], [-31.4, 16.4]], 1], ['tape_black', [[-30.6, -30.4], [-24.4, -29], [-22.4, -20], [-22.4, -7.2], [-30.6, -7.2]], 2],
      ],
    },
    cameras: [
      { name: 'main', x: -19.4, y: 63.8, w: 18, h: 17.6, z: [-1.4, 2.2], comb: 0, face: 'shield_can', lensR: 8 }, { name: 'ultrawide', x: LX, y: 48.8, w: 9.2, h: 8.6, z: [-0.9, 1.9], comb: 0, face: 'shield_can', lensR: 4.2 }, { name: 'macro', x: -3.4, y: 63.7, w: 8, h: 8.4, z: [-1.4, 1.7], comb: 0, face: 'shield_can', lensR: 3.1 },
    ],
    cameraPlate: { square: true, z: 1.55, material: 'stiffener_steel', outline: [[-25, 43.3], [-14.2, 43.3], [-14.2, 53.3], [-9.2, 53.3], [-9.2, 58.6], [1, 58.6], [1, 68.7], [-9, 68.7], [-9, 73.3], [-29.1, 73.3], [-29.1, 54.3], [-25, 54.3]], field: [-8.9, 63.7, 0.8, 5], marks: [] },
    cameraBars: [],
    frontCamera: { x: -27.1, y: 74.6, w: 8, h: 7, z: [-1.65], modules: [{ name: 'camera', x: -27.1, y: 74.6, w: 6.4, h: 6, z: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: [[7.7, 65], [9, 63.7], [18.6, 63.7], [19.8, 65], [19.8, 72.2], [18.6, 73.4], [9, 73.4], [7.7, 72.2]], z: [0.6, 1.8], mouth: [13.6, 74, 7, 0.7], deep: [[13.6, 68.6, 11, 8.6, -1.4]], contacts: [], window: [13.6, 68.6, 9.4, 7.4], boxes: [['flex_amber', 19.6, 66.4, 1.6, 3, 0.5, 1.6]], aerials: { boxes: [], rings: [], polys: [] } }, // small ear speaker of its own, standing in the second opening of the board
      { // loudspeaker in one corner; its housing runs on under the port shield as a thin arm to the other corner
        slot: 'loudspeaker', outline: [[-33.8, -72.4], [-29.4, -77.7], [26.4, -77.7, 0.95], [29.2, -75.6, 0.95], [29.2, -73.4, 0.95], [26.4, -73.4, 0.95], [24.6, -75, 0.95], [11.6, -75, 0.95], [11.6, -69.9, 0.95], [4.4, -69.9, 0.95], [4.4, -67.8, 0.95], [-9.8, -67.8, 0.95], [-9.8, -58.2], [-33.8, -58.2]], z: [1.42, 2.02], mouth: [-23, -78.2, 11, 1.1],
        window: [-20, -67.6, 15.4, 12.4], deep: [[-20.4, -67.4, 21, 16, -1.85]], contacts: [], print: 'NA21 E1D', label: [-1.4, -72.4, 4.4, 4.4], boxes: [],
        aerials: { boxes: [[-31.4, -70.6, 1.5, 3.4], [-22.6, -76.4, 14, 1.6]], rings: [[-31.4, -69.4], [-16.4, -76.4]], polys: [[[-32.1, -72], [-28.4, -77.2], [-27.4, -75.9], [-30.7, -71.4]]] },
      },
    ],
    motor: { print: 'M50', x: 8.6, y: -64.3, w: 9.8, h: 9.9, z: [-1.98, 1.5], face: 0.7 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [
        { joint: 'port_low', x: -3.1, y: -61, n: 50, z: PORT }, { joint: 'screen', x: 24.9, y: -63.2, n: 40, z: PORT }, { joint: 'link_low', x: 21.6, y: -68.8, n: 66, z: PORT }, { joint: 'aerial_low', ...coax, x: 18.8, y: -72.5, z: PORT, tail: 10 }],
      board: {
        seed: 124, z: [PORT, -0.5], edge: 'pcb_black', colour: 'black', outline: [[-14.8, -77.6], [25.6, -77.6], [31.2, -74], [33.8, -70.4], [33.8, -59.6], [14, -59.6], [14, -69.6], [3.2, -69.6], [3.2, -58.6], [-9.2, -58.6], [-9.2, -67.8], [-7.4, -69.6], [-7.4, -73.4], [-14.8, -74.4]],
        holes: [...SHIELD.map((p) => [...p, 1]), [-13, -76.4, 0.9]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.6, keep: [[-5.4, -78, 5.4, -69.6]], chips: [
          { id: 'finger_plug', x: 17.2, y: -62.4, w: 3.4, h: 4.4, t: 0.9, finish: 'flex_amber', dot: false }, chip('gate', 9.2, -71.4, 2.6, 2, 'PM946', 0.5), chip('switch', 27.4, -72.6, 2.4, 2.4, 'PM616', 0.5), tin('mic', -9, -75.6, 2.8, 2.2, 0.9), gold('coax_spare', 14.4, -72.5, 1.8, 1.8, 0.7), gold('spring0', 12.4, -76.2, 2, 1.2), gold('spring1', 20, -76.3, 2, 1.2), gold('spring2', 1, -64.6, 0.8, 1.8), gold('spring3', -1.2, -64.6, 0.8, 1.8),
        ], coils: [{ x: 23.4, y: -75.6, w: 1.8, h: 1.2 }] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 10.6, pts: [[-21.7, 25.8, 1.66], [-21.7, 23.4, F - 0.04], [-21.6, 16, F], [-20.4, 8, F], [-16.6, -2, F], [-10.6, -16, F], [-5.8, -28, F], [-3.6, -36, F], [-3.1, -46, F], [-3.1, -55.6, F]], marks: [[-21.4, 13, 7, 7, F + 0.08, 'MAIN \u25b2'], [-3.2, -48, 7, 7, F + 0.08, 'SUB \u25bc']] },
      { slot: 'screen_cable', w: 12.4, pts: [[16.8, 25.8, 1.66], [16.8, 23.4, F - 0.04], [16.9, 12, F], [17.6, -2, F], [19.4, -16, F], [20.4, -28, F], [20.6, -44, F], [20.6, -55.6, F]], marks: [[16.9, 13, 7, 7, F + 0.08, 'MAIN \u25b2'], [20.6, -46, 7, 7, F + 0.08, 'SUB \u25bc']] },
      wire('flex_black', [[33.4, 41.2, 1.3], [34, 38, 1.2], [34.2, 30, 1], [34.2, 10, 0.6], [34.2, -20, 0.6], [34.2, -50, 0.6], [34.1, -62, 0.6], [32.8, -67.4, 0.7], [29.4, -71, 0.8], [24, -72.4, 0.8]]),
      wire('strip_white', [[31.8, 36.4, 1.3], [33, 33, 1.2], [33.5, 28, 0.8], [33.6, 10, -0.6], [33.6, -20, -0.6], [33.6, -50, -0.6], [32.8, -55, -0.4], [29, -57, 0.2], [20, -57.2, 0.4], [0, -57.2, 0.4], [-20, -57.2, 0.4], [-30, -57.2, 0.4]]),
      wire('cable_blue', [[29.6, 31.4, 1.3], [31.4, 29, 1.2], [32.4, 26.4, 0.8], [33.8, 20, 0.2], [34.2, 10, -0.3], [34.2, -20, -0.3], [34.2, -50, -0.3], [33.4, -56, 0.2], [29, -57.4, 1.1], [20, -57.4, 1.3], [0, -57.4, 1.3], [-20, -57.4, 1.3], [-29, -57.4, 1.3]]),
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 4, to: 45, at: [10.8, 26, 38] }],
    fingers: [[34.2, 12, 90], [34.2, -45, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 8, material: 'flex_amber', pts: [[25, -57.4, -2.6], [25, -57.8, -1.4], [25, -58.4, -0.1], [25, -59.5, 0.85], [25, -61.2, 1.05]] },
      { joint: 'port', from: 'port_cable', w: 10.6, pts: [[-21.7, 26, 1.6], [-21.7, 27.4, 1.5]] }, { joint: 'port_low', from: 'port_cable', w: 10.6, pts: [[-3.1, -55.8, F - 0.02], [-3.1, -57.2, 1.9], [-3.1, -58.8, 1.4]] },
      { joint: 'link', from: 'screen_cable', w: 12.4, pts: [[16.8, 26, 1.6], [16.8, 27.4, 1.5]] }, { joint: 'link_low', from: 'screen_cable', w: 12.4, pts: [[20.7, -55.8, F - 0.02], [20.9, -58.6, 1.96], [21.2, -62.4, 1.8], [21.5, -65.6, 1.4]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, pts: [[33.3, 41.4, 1.3], [32.6, 42, 1.3]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[31.7, 36.6, 1.3], [31, 37, 1.3]] },
      { joint: 'aerial_3', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[29.5, 31.5, 1.3], [28.6, 32, 1.3]] }, { joint: 'aerial_low', from: 'antenna_cable', w: 0.72, round: true, pts: [[23.8, -72.42, 0.8], [21, -72.5, 0.78]] },
      { joint: 'battery', w: 3.4, pts: [[-18.4, 18.8, 1.9], [-15.6, 19.4, 2.02], [-13.6, 21.4, 2.02], [-12.9, 23.8, 1.85], [-12.9, 25.8, 1.5]] }, { joint: 'battery_2', from: 'battery', w: 3.4, pts: [[9.4, 18.8, 1.9], [5, 19.2, 2.02], [2.6, 21.2, 2.02], [1.8, 23.8, 1.85], [1.8, 25.8, 1.5]] },
      { joint: 'flash', from: 'camera_cover', w: 2.6, material: 'flex_amber', pts: [[4, 40.4, 2.3], [5.6, 38.6, 2.42], [6.8, 36, 2.46], [7.2, 33.2, 2.4], [7.2, 31, 2], [7.2, 29.4, 1.6]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-34.6, 36.6, 0], [-33.8, 36.2, 1.2], [-32.6, 34.6, 1.6], [-31, 33.2, 1.6]] },
      { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[27.1, 70.9, 0.2], [27.1, 69.6, 1], [27.2, 68, 1.5], [27.2, 66.4, 1.5]] },
      { joint: 'camera_main', w: 6, material: 'flex_amber', pts: [[-19.5, 54, -1.3], [-19.5, 50, -1.38], [-19.4, 45.6, -1.38], [-19.3, 42.4, -1.2]] }, { joint: 'camera_wide', w: 5, material: 'flex_amber', pts: [[LX, 43.9, 0.6], [-19.4, 42.8, 1.35]] }, { joint: 'camera_macro', from: 'rear_camera', w: 4, material: 'flex_amber', pts: [[-3.4, 68.2, 0.6], [-3.4, 69.4, 1.35]] },
    ],
    covers: [
      { // steel frame that carries the camera island: a bright rim all around it
        slot: 'camera_cover', z: 2.46, t: 0.4, material: 'stiffener_steel', windows: [[LX, 63.9, 13.6, 13.6], [LX, 48.8, 10, 10], [-3.8, 63.9, 6.4, 6.4]],
        outline: [[-22, 36.4], [-4, 36.4, 8], [5, 46, 8], [5, 68, 8], [-1.1, 75.4], [-1.1, 77.9], [-4.6, 77.9], [-5.4, 76.8], [-22, 76.8, 8], [-29.6, 74.1], [-33, 74.1], [-33, 71], [-31.8, 66], [-31.8, 41], [-27.6, 37.6], [-27.6, 35], [-24.4, 35]],
      },
      { slot: 'middle_cover', z: 2.42, t: 0.2, material: 'stiffener_steel', outline: [[-5, 25.4], [27.6, 25.4], [27.6, 28], [24.2, 28.2], [24.2, 29.8], [-1, 29.8], [-1, 28.2], [-5, 28.2]], sheets: [['sticker_black', box(7.4, 25.7, 24, 29.6), 2.61, 2.64]] }, // bar over the plugs of the second battery cable, the lamp and the screen cable
      { // steel shield over the plugs of the port board
        slot: 'lower_cover', z: 2.1, t: 0.2, material: 'stiffener_steel', print: 'UMF20', label: [16.4, -70.2, 4, 4],
        outline: [[6.2, -75.4], [9.8, -75.4], [9.8, -72.2], [14, -72.2], [14, -74], [32.6, -74], [32.6, -70.6], [34, -69.4], [34, -59], [-9, -59], [-9, -63.4], [-6.8, -64], [-6.8, -67.2], [-3.4, -67.2], [-3.2, -63.6], [3, -63.6], [3, -72.2], [6.2, -72.4]],
        ridges: [[21.4, -65.6, 20, 7], [-3, -61, 9, 2]], sheets: [['strip_white', box(13.4, -72.8, 28.4, -67), 2.3, 2.33]],
      },
    ],
    screws: [
      ...screws('coil', 'coil', COVER, 3.9, 2.33, { post: false }), ...screws('camera_cover', 'camera_cover', ISLAND, 4.4, 2.86, { under: 0.55, post: false }), ...screws('middle_cover', 'middle_cover', BAR, 3.9, 2.62, { post: false }),
      ...screws('loudspeaker', 'loudspeaker', FOOT, 3.9, 2.03, { under: 0.7 }), ...screws('lower_cover', 'lower_cover', SHIELD, 3.9, 2.3, { post: false }), { id: 'board', part: 'board', x: -7.7, y: 56.4, mm: 2.6, z: top, drive: 'PH000', under: 0.35, post: false },
    ],
    screen: {
      z: 2.53, foil: 'phone_copper', sheet: box(-33, -58, 33, 79), driver: { x: -4, y: -64.2, w: 56, h: 11 }, driverChips: [[-20, 0, 6, 5], [-4, 0, 5, 5], [14, 1, 4, 3]], hooks: [], pads: [[34, 12], [34, -9], [-34, -15], [-34, 21]], sensor: { x: 11, y: 77 },
      films: [['sticker_black', box(-7.6, -52.8, 7.4, -35.6)], ['flex_amber', box(-3.8, -50.4, 4, -38.8), 0.02], ['flex_black', box(-29, -79.4, 29.6, -70)], ['flex_amber', box(-5, 67.4, -1.8, 70.6).map((p) => [...p, 0.6])], ['flex_amber', box(-9.8, 66.6, -6.6, 69.8).map((p) => [...p, 0.6])]],
    },
    order: {
      parts: {
        camera_cover: { under: barred }, middle_cover: { under: glass }, coil: { under: [...island, 'middle_cover'] }, lower_cover: { under: glass }, port_cable: { under: [...open, 'lower_cover'] }, screen_cable: { under: [...open, 'lower_cover'] }, antenna_cable: { under: open, bond: ['tape', 1] },
        battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: foot }, vibration_motor: { under: foot, bond: ['tape', 1] }, port: { under: [...foot, 'loudspeaker', 'port_cable', 'screen_cable'] },
        rear_camera: { under: ['board'], bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: [...open, 'port_cable', 'screen_cable'] }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: {
        screen: [...foot, 'screen_cable'], port: open, port_low: foot, link: open, link_low: foot, aerial_1: open, aerial_2: open, aerial_3: open, aerial_low: foot, battery: open, battery_2: barred, flash: barred, buttons_right: open, front_camera: open, camera_main: ['board'], camera_wide: open, camera_macro: open,
      },
    },
    simReader: { x: 18.6, y: -69, w: 15.4, h: 14, a: -90, low: true, z: -0.5 },
  },

  board: {
    seed: 123, z: [top, LOW], colour: 'black',
    outline: [[-31.7, 25.1], [31, 25.1], [31, 28.4], [32.4, 29.8], [33, 34], [33, 68.9], [22.8, 68.9], [22.8, 77.5], [-9, 77.8], [-24.6, 78.1], [-28.6, 77.4], [-32.4, 73.6], [-32.8, 48.6], [-31.7, 47]],
    openings: [ // for the rear cameras, and for the ear speaker
      [[-24.6, 42.4], [-15, 42.4], [-14, 43.6], [-14, 53], [-9, 53.6], [-9, 58.2], [1.3, 58.2], [1.3, 68.9], [-7, 68.9], [-8.9, 70.4], [-8.9, 73.6], [-29.3, 73.6], [-29.3, 53.8], [-24.6, 52.8]],
      [[7.2, 63.2], [20, 63.2], [21.4, 65], [21.4, 67.6], [20, 69], [20, 74], [7.2, 74]],
    ],
    holes: [...COVER, ...ISLAND, ...BAR].map(([x, y]) => ({ x, y, r: 0.85 })),
    sockets: [
      { joint: 'port', x: -21.7, y: 28.4, n: 56 }, { joint: 'battery', x: -12.9, y: 28.3, n: 14, W: 2.8, pitch: 0.5 }, { joint: 'battery_2', x: 1.8, y: 28.3, n: 14, W: 2.8, pitch: 0.5 }, { joint: 'flash', x: 7.2, y: 27.8, n: 14 }, { joint: 'link', x: 16.8, y: 28.2, n: 66 },
      { joint: 'camera_wide', x: -19.3, y: 40.2, n: 32 }, { joint: 'camera_macro', x: -3.4, y: 71.6, n: 28 }, { joint: 'front_camera', x: 27.2, y: 64.8, n: 28 }, { joint: 'buttons_right', x: -29.4, y: 32.9, n: 8, W: 1.8 },
      { joint: 'aerial_1', ...coax, x: 31, y: 42.7, tail: -30 }, { joint: 'aerial_2', ...coax, x: 29.6, y: 37.6, tail: -25 }, { joint: 'aerial_3', ...coax, x: 27.2, y: 32.6, tail: -25 }, { joint: 'camera_main', side: 'under', x: -19.3, y: 39.6, n: 36 },
    ],
    faces: {
      front: { // back of the board: power supply, transmitters and the radio front under three shields, plugs along the lower edge
        density: 0.9,
        chips: [
          { ...chip('power', -2.1, 51.4, 5.4, 5.4, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', -3.1, 35.3, 5.4, 5.2, 'PMX65Q'), chip('power3', 6.6, 38, 4.6, 6.4, 'PM616'), chip('screen_power', -10.8, 45.4, 3.4, 3.4, 'DPS657'), chip('codec', -10.6, 35.2, 3, 4, 'DSP843'),
          chip('front_end1', 18.2, 35.8, 7.2, 8.4, 'FEM8245', 0.8), chip('front_end2', 9.4, 55, 4.4, 3.8, 'FEM5844'), tin('amp1', 6.8, 48.8, 4, 4.8), tin('amp2', 11.2, 46.4, 2.4, 3), tin('amp3', 23.6, 51, 5, 4.4), tin('amp4', 18.8, 45.8, 4.4, 4.2), tin('amp5', 24.6, 46, 4.4, 3.8), chip('tuner', 18, 55.4, 3.4, 4, 'PM946'),
          chip('camera_power', -27.8, 44.6, 2.8, 2.8, 'DPS657', 0.55), chip('gate', -18.4, 33.8, 4, 3.6, 'AMP537', 0.55), chip('nfc_amp', 26.4, 39.6, 2.2, 2.4, 'PM616', 0.5), chip('switch', 24.8, 36.6, 1.6, 2.6, 'PM946', 0.5), tin('filter1', 13.4, 60.7, 1.8, 2.2, 0.5), chip('ear_gate', 2.8, 75.6, 1.6, 2, 'PM616', 0.5), chip('gyro', 9.4, 75.9, 3, 2.4, '6AXIS', 0.6),
          gold('spring0', -20, 75.8, 1.6, 1.2), gold('spring1', -30.8, 60.2, 1, 1.8), gold('spring2', 4.2, 73, 1, 1.8), gold('spring3', 5.8, 73, 1, 1.8), gold('spring4', 3.4, 64.2, 1.2, 2), gold('spring5', 5.6, 64.2, 1.2, 2), gold('spring6', -8.2, 28.9, 1.8, 1.1), gold('spring7', -8.2, 27, 1.8, 1.1), gold('spring8', 31.8, 53, 1.4, 1), gold('spring9', 31.8, 51.2, 1.4, 1), { ...gold('spring10', 32, 33.6, 1, 2.4), finish: 'stiffener_steel' }, { ...gold('spring11', 31.4, 29.8, 1, 2.4), finish: 'stiffener_steel' },
          gold('coax_top', -11.4, 75.9, 1.8, 1.8, 0.6), tin('can_top', -7.2, 75.7, 3, 2, 0.8), gold('coax_left', -30.7, 64.8, 1.8, 1.8, 0.6), gold('coax_low', -28.4, 51.2, 1.8, 1.8, 0.6), gold('coax_r1', 29.8, 57.4, 1.8, 1.8, 0.6), gold('coax_r2', 31.6, 49.9, 1.6, 1.4, 0.6),
        ],
        coils: [{ x: -5.8, y: 41.4, w: 1.6, h: 1.4 }, { x: -3.6, y: 41.4, w: 1.6, h: 1.4 }, ...[49, 51, 53].map((y) => ({ x: 1.6, y, w: 1.2, h: 1.6 })), ...[36.4, 34.2].map((y) => ({ x: 1.4, y, w: 1.4, h: 1.8 })), { x: 9.8, y: 33.2, w: 2, h: 1.6 }, { x: -29.6, y: 47.4, w: 1.8, h: 1.4 }],
        cans: [
          can({ id: 'supply', t: 1.35, pits: [[-10.2, 2.8], [-1.2, -0.2]], films: [['phone_copper', [[-12, 32], [6.6, 32], [6.6, 34.6], [9.4, 34.6], [9.4, 42], [1.4, 42], [1.4, 56], [-3.6, 56], [-5, 53], [-5, 43.6], [-12, 43.6]]], ['sticker_black', box(-2, 31.8, 10.4, 34)]] }, [[-13.1, 31.2], [11.4, 31.2], [11.4, 42.8], [2.8, 43.4], [2.8, 57.2], [-4.2, 57.2], [-6.2, 55], [-9, 50.8], [-13.1, 50]]),
          can({ id: 'middle', t: 1.35, pits: [[-0.1, 0.0], [0.3, 5.0]], films: [['sticker_black', box(4.8, 47, 7, 57)]] }, [[4, 45.4], [6, 43.9], [12.6, 43.9], [13.3, 45], [13.3, 58], [11, 62.1], [7, 62.1], [4, 59.6]]),
          can({ id: 'radio', t: 1.35, pits: [[1.7, 12.5], [4.7, 10.5]], films: [['sticker_black', [[13.6, 32], [21.4, 32], [21.4, 40], [25.6, 44], [25.6, 50], [21.6, 56.6], [14.8, 56.6], [14.8, 45.6], [13.6, 43]]]] }, [[12.6, 31.2], [22.4, 31.2], [22.6, 39.2], [28, 43.8], [28, 61.9], [20.4, 61.9], [19.4, 59.2], [14.8, 58.2], [14.8, 46], [12.6, 43]]),
          { id: 'camera_supply', x: -28, y: 44.6, w: 6.4, h: 8, t: 1.3 }, { id: 'sound', x: -18.4, y: 34, w: 8.4, h: 5.6, t: 1.3 }, { id: 'small', x: 3.4, y: 69, w: 3.6, h: 3.4, t: 1.2 },
        ],
      },
      inner: { // screen side: processor with the memory on it, storage, radio and Wi-Fi under one big shield with a copper sheet
        density: 0.9,
        chips: [
          chip('processor', -3.4, 42.2, 15, 13.2, 'QUORK SD88G', 0.5), { ...chip('ram', -3.4, 42.2, 14.4, 12.6, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 10.3, y: 33.4, w: 12, h: 12.8, t: 0.95 }, { ...chip('charge', -17, 31.6, 4.4, 4.4, 'SCP77 2003'), slot: 'charge_chip' },
          chip('wifi', 13, 57.6, 7.8, 7.6, 'MGW1232', 0.7), chip('transceiver', 13.2, 47.4, 9.6, 7.8, 'TRX735', 0.7), chip('front_end3', 28, 33, 6.4, 6.4, 'FEM8245', 0.8), chip('pump2', 0, 31.6, 4.4, 4.4, 'SCP77 2003'), chip('nfc', -8, 31, 4.6, 4, 'NFC210'), chip('wireless', -6.8, 52.4, 4.4, 4, 'WPR5936'), chip('codec2', 0.2, 52.8, 4, 4.4, 'AMP537'),
          chip('rf1', 26.4, 55.6, 3.4, 3.6, 'FEM5844'), chip('rf2', 23, 51.2, 3.4, 3.4, 'FEM5844'), chip('rf3', 27, 50.4, 3.2, 3.4, 'FEM5844'), tin('rf4', 27, 44.6, 4, 4.6), tin('rf5', 22.4, 44.4, 3, 4), chip('secure', 3.6, 60.4, 3, 3.4, 'STC1A3'), { id: 'light', x: 3.6, y: 65.8, w: 3, h: 4, t: 0.9, finish: 'sensor_window', dot: false, balls: false }, tin('mic', -5.6, 73.5, 1.8, 2.4, 0.8),
          chip('top_gate', 2, 75, 3.4, 3, 'PM946'), chip('corner', 28.6, 64.8, 3.2, 3, 'DPS657'), chip('left_gate', -30, 48.6, 2.6, 3, 'PM616'), chip('left_supply', -28.4, 38.8, 3, 3.4, 'DPS657'), chip('sensor', -29.6, 31.4, 2, 3.4, 'PM616', 0.5),
          ...[49.4, 44.2, 39.4].map((y, i) => gold(`rim${i}`, 31.8, y + 6, 1.2, 1.8, 0.9)), gold('rim3', -31.4, 66, 1, 2, 0.9), ...[-15.4, -23].map((x, i) => gold(`rim_top${i}`, x, 76, 2, 1.2, 0.9)), gold('rim_top2', 12, 76, 2, 1.2, 0.9), gold('rim_top3', 15.4, 76, 2, 1.2, 0.9),
        ],
        coils: [{ x: 18.8, y: 28.2, w: 2.2, h: 2.8 }, { x: 18.8, y: 38.6, w: 2.2, h: 2.4 }, ...[-1.6, 1, 3.4].map((x) => ({ x, y: 27.6, w: 1.4, h: 1.6 })), ...[-10, -12.4].map((x) => ({ x, y: 27.4, w: 1.4, h: 1.6 })), { x: -21.2, y: 28.4, w: 2, h: 2 }, { x: 3.4, y: 55.6, w: 1.4, h: 1.8 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-22.0, -14.2], [22.6, -14.0]], films: [['phone_copper', [[-24, 27], [-8, 27], [-7, 29.6], [8, 29.6], [9.4, 26.8], [21, 26.8], [21, 40.4], [5, 40.6], [4.4, 56], [-4.6, 56], [-11, 50], [-13.4, 38], [-17, 35.4], [-23, 34]]]] }, [[-25.6, 26.4], [-5.8, 26.4], [-5, 29], [-1.6, 29], [-0.8, 26.4], [21.6, 26.4], [21.6, 41], [5.4, 41], [5.4, 57.2], [-4.6, 57.2], [-6, 56], [-10, 53], [-12.6, 50.4], [-13, 39.4], [-15, 36.8], [-21.8, 36], [-24.2, 33], [-25.6, 29]], true),
          can({ id: 'radio', t: 1.35, pits: [[-6.6, 5.9], [-7.6, -8.1]], films: [['phone_copper', [[7, 42.8], [21, 42.8], [21, 58.4], [16.6, 58.4], [16.6, 61.4], [8.8, 61.4], [8.8, 57], [7, 57]]]] }, [[6.4, 42], [30.4, 42], [30.4, 51.6], [29.2, 60.2], [20, 60.2], [19, 62.2], [6.4, 62.2]], true),
          { id: 'amp', x: 27.6, y: 34.4, w: 7.6, h: 11.6, t: 1.35 }, { id: 'corner', x: 28.2, y: 64.6, w: 6.6, h: 4.6, t: 1.2 }, { id: 'top', x: 2, y: 75, w: 5.2, h: 4, t: 1.2 }, { id: 'left', x: -30, y: 48.6, w: 4, h: 4.6, t: 1.2 }, { id: 'left2', x: -28.2, y: 38.8, w: 4.6, h: 5, t: 1.2 },
        ],
      },
    },
    wet: 'battery', wetSpots: [[-12.9, 30.4, 6, 1.2], [26.2, 41.6, 2, 2], [-22, 38, 3, 1]], short: { side: 'front', x: -23, y: 31 }, scrape: [-16, 40.4, 60, 4],
  },
};
