// Askalot Bitmap 10 (names.companies.askalot.devices.bitmap10): body and screen of the Bitmap 9, but three cameras, a shiny back, and the charging coil with its ring of magnets now sits on the back glass.
// One wide main board runs underneath the cameras and has every plug on the side you see; the wide main cable lies hidden under the battery. No card tray: this is the version that only works with a built-in card.
// Everything seen from behind is measured from flattened photos; the hidden side of the main board is our own layout. Views and signs as in bitmap9.js. Millimetres.
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
import { spec as base } from './bitmap9.js';

const F = 2.7, BAR = 51.4, top = -0.35, B = base.inside; // F = height of the narrow cable over the battery, BAR = middle of the camera pill, top = the board lies deep, below the cameras
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const lid = ['back_glass'], open = [...lid, 'coil_cover', 'board_cover'], low = [...lid, 'lower_cover'], head = [...lid, 'camera_cover'], ends = [...open, 'lower_cover', 'antenna_cable'];
const arc = (x, y, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [x + r * Math.cos(t), y + r * Math.sin(t)]; });

export const spec = {
  ...base, id: 'bitmap10', size: { ...base.size, d: 8.6 }, glassIn: 3.47,
  back: { material: 'phone_bitmap10_back', curve: 0.8 },
  camera: {
    ...base.camera, y: BAR, pills: [[-8.8, 0, 45.4, 18.8]],
    lenses: [{ name: 'main', x: -21.6, y: 0, r: 6, slim: true }, { name: 'ultrawide', x: -3, y: 0, r: 5.8, slim: true }, { name: 'tele', x: 9.4, y: 0, r: 4, box: [7, 8.6], rise: -0.6 }], extras: { flash: { x: 22.4, y: 0, r: 2.7 } },
  },
  sides: {
    ...base.sides, sim: undefined, bands: { top: [0], left: [-60.5, 51.6], bottom: [8.6], right: [-60.5, 51.6] },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 9.2, x: [-16.9, 16.9] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [19.6] }],
  },
  screenMaterial: 'phone_bitmap10_screen', batteryMaterial: 'phone_bitmap10_battery', boardMaterial: 'phone_bitmap10_board',
  colours: Object.fromEntries(Object.entries({ // back glass, metal, aerial lines
    black: ['#2b2c2f', '#43464a', '#33363a'], frost: ['#d3daf2', '#a9b3d3', '#97a1c2'], lemongrass: ['#e6f0a2', '#bcc58c', '#a9b27c'], indigo: ['#3f63d8', '#4a63b4', '#3d539b'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: '#0b0b0d', metal, band }])),

  inside: {
    ...B,
    plateHoles: [[0, 67, 9.4, 11.4], [19.4, -58.4, 14, 5]], floor: [['sticker_black', [[-26, 22], [24, 22], [24, 56], [-26, 56]]], ['sticker_black', [[-10, -30], [4, -30], [4, 14], [-10, 14]]]],
    coil: { x: 0, y: 0, r: 21 }, magnets: { r: 23.6, n: 36, w: 3 }, flash: { x: 22.4, y: BAR, w: 8, h: 14.6, eyes: [[0, 0, 2.1]] },
    lid: { plain: true, films: [[0, -10, 58, 62, 3], [0, 66.6, 44, 7, 3], [-6, 31, 48, 12, 2], [-23, -52, 7, 7, 1]], leads: [], hooks: [] },
    battery: {
      outline: [[-32.2, -53.8], [32.2, -53.8], [32.2, 17.8], [-32.2, 17.8]], r: 2.4, z: [-2.42, 2.52], belly: [0, -18], bellyR: [18, 28], guard: [2, 18.4, 0, 30],
      tape: [[-31, -24.6, 2.2, 57, 'strip_white'], [30.9, -24.6, 2.2, 57, 'strip_white'], [-8, 17, 47, 3.4, 'sticker_black']],
      sheets: [['tape_mint', [[-31.4, -52.6], ...arc(-19.6, -39.3, 13.3, -90, 90, 14), [-31.4, -26]]]], // round green pull tab: the sleeve under the cell comes off with it
    },
    cameras: [
      { name: 'main', x: -22, y: BAR, w: 14.6, h: 14.8, z: [-2.6, 0.2], comb: 0, face: 'sticker_black', lens: [-0.4, 0], lensR: 5.6 }, { name: 'ultrawide', x: -3, y: BAR, w: 12.8, h: 13.4, z: [-2.4, 0.15], comb: 0, face: 'sticker_black', lensR: 5.9 },
      { name: 'tele', x: 16.2, y: BAR, w: 24, h: 12.8, z: [-2.45, 0.2], comb: 0, face: 'sticker_black', fold: [-6.6, 0, 8, 9.4] },
    ],
    cameraPlate: [{ // light metal holder around all three
      square: true, z: 2.25, material: 'alu_inner', field: [-12.1, 50.4, 3.6, 8],
      outline: [[-31.4, 45.8], [-29.4, 43.2], [-13.6, 43.2], [-11.4, 44.2], [3, 44.2], [5.2, 43], [29.4, 43], [31.4, 45.4], [31.4, 53], [29.6, 55], [29.6, 59.6], [-6, 59.6], [-9, 60.8], [-20, 60.8], [-22.6, 59.8], [-30, 59.8], [-31.4, 57.6]],
      marks: [['foam_tape', -12.1, 51.2, 3.4, 6, 0.1], ['port_insert', -12.1, 46, 3.2, 2, 0.3], ['foil_slate', -12, 57, 3.8, 1.8, 0.2], ['foil_slate', 14.6, 44, 3, 1, 0.12], ['foil_slate', -25, 44, 3, 0.9, 0.12], ['nickel_can', 29.6, 50, 1, 5, 0.14], ['strip_white', -14.4, 58.8, 0.9, 0.7, 0.12]],
    }],
    waves: [{ slot: 'wave_top', x: 17, y: 70.6, w: 23, h: 3.8, z: [1.35, 2.5], flat: true, material: 'pcb_black' }],
    speakers: [
      { slot: 'earpiece', outline: [[-7, 61.6], [-6.2, 63], [-6.2, 73.4], [-20, 73.4], [-20, 69.4], [-23.6, 66.6], [-23.6, 62.6], [-12, 62.6], [-10.6, 61.6]].slice(1), z: [0.9, 2.2], mouth: [-13, 73.8, 12, 1], deep: [[-13.4, 67.6, 12.6, 9, -2.4]], contacts: [[-22, 64.6]],
        steel: { plates: [], holes: [] }, boxes: [['speaker_mesh', -9.2, 65.8, 3.6, 3.6, 2.19, 2.27], ['coil_label', -14.4, 68, 4.6, 4.6, 2.19, 2.22], ['strip_white', -14.4, 71.8, 6.4, 1.2, 2.19, 2.21], ['nickel_can', -21.4, 65, 2, 2, 2.19, 2.24], ['nickel_can', -7.4, 69.8, 1.4, 1.4, 2.19, 2.3]] },
      { slot: 'loudspeaker', print: 'ASP-10', window: [-18, -65, 5, 5, ''], label: [-13.6, -69.4, 5.6, 3.6], outline: [[-25.4, -72.8], [-5.4, -72.8], [-5.4, -65.9], [3.6, -65.8], [3.6, -55.8], [-26.2, -55.8], [-26.8, -59.4], [-30, -60.2], [-33, -59.6], [-33, -66], [-31.4, -68]], z: [1.1, 1.9], mouth: [-16.9, -73.5, 9.6, 1.2], deep: [[-20, -66.4, 17.6, 12, -2.6]], contacts: [[-8, -61.6], [-9.2, -61.6]],
        steel: { plates: [[[-25, -72], [-10.4, -72], [-10.4, -65], [2.6, -65], [2.6, -56.6], [-15, -56.6], [-15.6, -58.8], [-20.4, -58.8], [-21, -56.8], [-25.6, -56.8], [-26, -60.4], [-28.6, -61], [-28.6, -64.8], [-30.4, -66.6]]], holes: [[-23.2, -60.2, 2.8, 1.4], [-18.4, -60.2, 3.2, 1.4], [-13.4, -60.2, 3.2, 1.4], [-26.4, -63.2, 1.4, 2], [-26.4, -67, 1.4, 2.4], [-10.6, -62.8, 1.4, 1.8], [-7.6, -60.6, 2, 2], [-3.4, -62.4, 1.8, 0.9]] },
        boxes: [['coil_label', -22, -69.4, 4.6, 4.2, 1.92, 1.96], ['port_insert', -31.2, -62.6, 1.2, 4, 1.88, 1.93]] },
    ],
    motor: { print: 'MVB-10', x: 20.2, y: -66, w: 15, h: 7.6, z: [-2.66, 1] },
    portFlex: {
      ...B.portFlex,
      sockets: [{ joint: 'port_low', x: 19.4, y: -59.4, n: 60, z: 0.05 }, { joint: 'antenna_low', x: 7.6, y: -61.4, n: 10, z: 0.05 }, { joint: 'screen', side: 'under', x: 19.4, y: -58.6, n: 40, z: -0.5 }],
      board: {
        seed: 215, z: [0.05, -0.5], edge: 'pcb_black', holes: [[-28.6, -57.9, 0.95], [-7.1, -67.7, 0.95], [7.1, -67.8, 0.95], [29.9, -63.7, 0.95]].map(([x, y, r]) => ({ x, y, r })),
        outline: [[-33, -57.4], [-33, -66.4], [-30.7, -68.6], [-30.7, -61], [-26.6, -60.8], [-24.4, -59], [-9.8, -59], [-9.8, -73], [-5.2, -73], [-5.2, -67.2], [5.2, -67.2], [5.2, -73], [12.4, -72.6], [12.2, -61.8], [27.8, -61.8], [27.8, -65.8], [32, -65.8], [32.2, -57.6], [29.4, -55.7], [-29.8, -55.6]],
        faces: {
          front: {
            density: 0.7, keep: [[-9.4, -59, 4, -56]],
            chips: [
              gold('mic', 11.2, -70.4, 2.6, 3.4), chip('mic_amp', 10.6, -66.4, 1.8, 2, 'PM946', 0.5), chip('usb_guard', -7.4, -70.8, 1.4, 1.7, 'PM616', 0.5), chip('edge', -31.9, -61.6, 1.3, 1.7, 'PM616', 0.5), { id: 'code', x: 6.8, y: -65.2, w: 2.3, h: 1.8, t: 0.06, finish: 'phone_copper', dot: false, balls: false },
              gold('spring0', -8.7, -64.2, 1, 2.6, 1), gold('spring1', -7.3, -64.2, 1, 2.6, 1), gold('spring2', -3, -61.6, 0.8, 2.8, 0.9), gold('spring3', -2, -63, 0.8, 2.8, 0.9), gold('spring4', -20.8, -57.6, 3, 0.7), gold('spring5', -7, -72.4, 1.9, 1, 1), gold('spring6', 7.4, -72.2, 1.9, 1, 1),
              ...[-4.2, 0, 4.2].map((x, i) => ({ ...gold(`pad${i}`, x, -66.6, 1.6, 0.6, 0.06), balls: false })), tin('tab0', 27.9, -58.2, 0.9, 1.2, 0.5), tin('tab1', 29.8, -58.2, 0.7, 1.4, 0.5),
            ],
            coils: [{ x: 28.8, y: -59.8, w: 1.2, h: 0.9 }], cans: [],
          },
          inner: { density: 0.6, chips: [chip('charge_guard', 0, -61.4, 4.4, 4, 'AMP537', 0.6), chip('screen_power', 24.6, -57.4, 1.6, 1.6, 'PM616', 0.5), gold('spring7', -31.8, -64.4, 1.1, 2.2, 0.8)], cans: [can({ id: 'guard', t: 1.1, pits: [[-4, 2]] }, [[-6.6, -65.4], [5.4, -65.4], [6.6, -63.4], [6.6, -57.4], [-5.4, -57.4], [-6.6, -59.2]], true)] },
        },
      },
    },
    simReader: undefined,
    leads: [
      { // the wide main cable, glued to the floor under the battery
        slot: 'port_cable', w: 10.8, marks: [], pts: [[18.6, -53.4, -2.4], [18.6, -50, -2.56], [18.4, -36, -2.56], [15, -26, -2.56], [10.8, -16, -2.56], [10, -6, -2.56], [10, 15.6, -2.56], [10, 19, -2.46]],
      },
      { // the narrow second cable, over the battery
        slot: 'antenna_cable', w: 5, marks: [], pts: [[23.9, 26.6, 1.7], [23.9, 24.6, 2.3], [23.9, 21.6, F], [24.2, 18, F], [26, 13, F], [27.6, 8, F], [28.2, 2, F], [28.2, -14, F], [28.2, -27, F], [26.6, -33, F], [21.6, -39.4, F], [14.8, -45.4, F], [11, -50, F], [9.8, -54, 2.55]],
      },
    ],
    cables: [
      { joint: 'port', from: 'port_cable', w: 10.8, pts: [[10, 19.2, -2.45], [10, 21.4, -2.3]] }, { joint: 'port_low', from: 'port_cable', w: 10.8, pts: [[18.6, -53.3, -2.4], [18.6, -54.4, -1.6], [18.7, -54.9, -0.2], [18.9, -56, 1.2], [19.2, -57.6, 1.3]] },
      { joint: 'antenna', from: 'antenna_cable', w: 5, pts: [[23.9, 26.8, 1.65], [23.9, 28.4, 0.9]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4.6, pts: [[9.8, -54.2, 2.5], [9.3, -56.4, 1.9], [8.4, -59, 1.4]] },
      { joint: 'screen', w: 8, pts: [[19.4, -44, -2.96], [19.4, -50, -2.94], [19.4, -54.6, -2.8], [19.4, -56.8, -2]] }, { joint: 'battery', w: 3.6, pts: [[-18.6, 17.4, 1.5], [-18.6, 20.4, 1.6], [-19, 23.8, 1.5], [-21.2, 26.8, 1.5], [-24.6, 28, 1.3], [-27, 28.1, 0.8]] },
      { joint: 'coil', w: 4.6, pts: [[-15, 18.6, 2.72], [-18.4, 26, 2.72], [-21.4, 32, 2.7], [-24.2, 34.8, 2.6], [-26, 35.2, 1.8], [-27, 35.2, 0.9]] }, { joint: 'mic', from: 'sensor_cover', w: 2.6, pts: [[-24.4, 70.4, 1.15], [-26, 68, 1.1], [-26.8, 65.4, 0.9], [-26.8, 63.6, 0.75]] },
      { joint: 'front_camera', w: 6, pts: [[4.3, 65.4, 0.8], [6.4, 65.3, 1.1], [14, 65, 1.1], [22, 64.6, 1.1], [26.6, 64.4, 0.9]] }, { joint: 'wave_top', from: 'wave_top', w: 4, pts: [[13.4, 68.8, 1.5], [13.4, 66.8, 1.55], [13.4, 64.4, 0.9]] },
      { joint: 'camera_main', w: 8.4, material: 'flex_amber', pts: [[-19.2, 45.6, 0.4], [-19.2, 43.2, 0.75], [-19.1, 40.8, 0.75]] }, { joint: 'camera_wide', w: 7, material: 'flex_amber', pts: [[-5, 46.4, 0.4], [-5.2, 44.8, 0.75], [-5.4, 43.2, 0.75]] }, { joint: 'camera_tele', w: 7.4, material: 'flex_amber', pts: [[11.4, 46, 0.4], [11.2, 43.6, 0.75], [10.4, 41.6, 0.75]] },
    ],
    covers: [
      { // steel plate right across the main board, with the heat sheet that lies on the battery
        slot: 'board_cover', z: 2.3, material: 'camera_steel', windows: [[-30.9, 43, 2.4, 2.4], [-29.8, 22, 2.4, 2.4]],
        outline: [[-31.7, 20], [19.4, 20], [20.4, 24.6], [26.8, 24.6], [28.4, 20.4], [32.7, 20.4], [32.7, 43], [28.6, 43], [27, 42], [5, 42], [2.8, 42.9], [-11.6, 42.9], [-14, 41.4], [-25, 41.4], [-28.6, 42.4], [-28.8, 45.4], [-33, 45.4], [-33, 40.2], [-24.8, 40.2], [-24.8, 30.6], [-31.7, 30.6]],
        sheets: [['graphite_sheet', [[-26, 21], [-26, 2], ...arc(0, -1, 25.4, 183, 357, 24), [25.4, 4], [19.2, 15], [19.2, 24.8], [27, 25], [27, 34.4], [25.6, 39.4], [22, 41], [-18, 41], [-21.6, 38.8], [-22.6, 35], [-22.6, 29.4], [-26, 29.2]], 2.58, 2.66]],
        boxes: [...[[-15.3, 10.4], [-4.8, 11.2], [16.4, 10.4], [24.2, 9.6]].map(([x, h]) => ['camera_steel', x, 41.6 - h / 2, 0.9, h, 2.44, 2.72]), ['foil_slate', -26.4, 41.8, 2, 1, 2.44, 2.56]],
      },
      { slot: 'coil_cover', z: 2.62, material: 'stiffener_steel', outline: [[-32, 20], [-27.6, 20], [-27.6, 30.2], [-25.6, 31], [-25.6, 39.6], [-28.6, 41], [-28.6, 45.2], [-33.2, 45.2], [-33.2, 40.6], [-32, 39.4]], ridges: [[-28.8, 35.2, 4.6, 6.4]] },
      { slot: 'lower_cover', z: 2.32, material: 'stiffener_steel', outline: [[4.2, -65.4], [4.8, -69.6], [9.2, -69.8], [9.4, -71.6], [12, -71.6], [12.4, -69.8], [27.6, -69.8], [28.2, -66.6], [31.2, -66.4], [31.2, -60.6], [28.8, -59.6], [28.8, -56], [4.2, -56]], boxes: [['strip_white', 10.7, -68.8, 2, 4.4, 2.46, 2.52]], ridges: [[16.6, -57.4, 22, 1.7], [20.4, -61.9, 14.6, 1.7], [5.8, -61, 1.7, 7]] },
      { slot: 'middle_cover', z: 2.4, material: 'stiffener_steel', outline: [[-33, 55], [-29.4, 55], [-28.8, 59.8], [-24.9, 60], [-24.9, 68.4], [-21.4, 69], [-21.4, 73.2], [-25.4, 73.2], [-28.6, 72.2], [-29.4, 69], [-27.6, 66.8], [-27.6, 64.4], [-32.2, 64], [-32.6, 60]], ridges: [[-23.2, 71.2, 2.4, 3]], boxes: [['foil_slate', -27, 61.6, 2.8, 2.6, 2.54, 2.7]] },
      { slot: 'sensor_cover', z: 1, t: 0.3, material: 'pcb_black', outline: [[-26, 70.4], [-21.6, 70.4], [-21.6, 74], [-26, 74]], boxes: [['contact_gold', -23.6, 72.2, 2.6, 3, 1.28, 2.1], ['nickel_can', -25.4, 72.8, 0.7, 0.9, 1.28, 1.5]] },
      { slot: 'camera_cover', z: 2.95, material: 'stiffener_steel', outline: [[-4.4, 61], [3, 61], [4.6, 59.8], [28.2, 59.8], [28.8, 54.6], [32.3, 54.6], [32.3, 62], [29.6, 63.4], [29.4, 66.8], [5.4, 66.8], [4.4, 69], [4.4, 72.6], [-4.4, 72.6]], boxes: [['sticker_black', 0, 67.2, 7.4, 9.6, 3.09, 3.15], ['sticker_black', 14.6, 63.4, 22, 5.2, 3.09, 3.15], ['foil_slate', 28, 61.4, 2.4, 2.2, 3.09, 3.24]], ridges: [[30.6, 59.4, 2, 1.7]] },
      { slot: 'screen_cover', side: 'screen', z: -2.6, material: 'stiffener_steel', outline: [[13.4, -60.6], [25.4, -60.6], [25.4, -56.4], [13.4, -56.4]], ridges: [] },
    ],
    screws: [
      ...screws('coil_cover', 'coil_cover', [[-30.9, 43], [-29.8, 22]], 5, 2.77, { post: false }), ...screws('board_cover', 'board_cover', [[30.8, 41.3], [30.9, 22.2]], 5, 2.45, { post: false }), ...screws('camera_cover', 'camera_cover', [[30.6, 56.1]], 5, 3.1, { post: false }),
      ...screws('middle_cover', 'middle_cover', [[-27.4, 70.2], [-30.9, 56.8]], 5, 2.55, { post: false }), ...screws('lower_cover', 'lower_cover', [[7.1, -67.8], [29.9, -63.7]], 5, 2.47, { post: false }), ...screws('loudspeaker', 'loudspeaker', [[-28.6, -57.9], [-7.1, -67.7]], 5, 2, { post: false }),
      ...screws('wave_top', 'wave_top', [[28.6, 68.4]], 3.4, 1.4), ...screws('board', 'board', [[-27.2, 21.5], [-11.1, 58.5]], 2.9, top, { post: false }),
    ],
    screen: {
      ...B.screen, films: [
        ['sticker_black', [[-27, -26], [27, -26], [27, 60], [-27, 60]]], ['sticker_black', [[-22, -53], [-8, -53], [-8, -45], [1, -40], [6, -44], [12, -42], [12, -31], [4, -29], [-6, -36], [-14, -39], [-22, -39]], 0.06], ['graphite_sheet', [[2, -38], [12, -38], [12, -27], [2, -27]], 0.1],
        ['strip_white', [[-29, -70.6], [29, -70.6], [29, -64.6], [-29, -64.6]], 0.03], ['strip_white', [[2, -58], [26, -58], [26, -49], [2, -49]], 0.04], ['coil_label', [[21, -57], [25, -57], [25, -53], [21, -53]], 0.07],
      ],
      driver: { x: -14, y: -57.6, w: 17, h: 6.6 },
    },
    order: {
      parts: {
        coil_cover: { under: lid }, board_cover: { under: [...lid, 'coil_cover'] }, lower_cover: { under: lid }, middle_cover: { under: lid }, sensor_cover: { under: [...lid, 'middle_cover'], bond: ['tape', 1] }, camera_cover: { under: lid }, screen_cover: { under: [] },
        antenna_cable: { under: [...open, 'lower_cover'], bond: ['tape', 1] }, battery: { under: ends, bond: ['tape', 4] }, port_cable: { under: [...ends, 'battery', 'board'], bond: ['tape', 1] }, wave_top: { under: head }, front_camera: { under: head, bond: ['tape', 1] }, rear_camera: { under: [...open, 'camera_cover', 'middle_cover'] },
        board: { under: [...open, 'camera_cover', 'middle_cover', 'antenna_cable', 'rear_camera'] }, earpiece: { under: [...lid, 'middle_cover', 'sensor_cover', 'camera_cover'], bond: ['tape', 1] }, loudspeaker: { under: lid }, port: { under: [...low, 'loudspeaker', 'antenna_cable'] }, vibration_motor: { under: [...low, 'port'], bond: ['tape', 1] }, buttons_right: { under: [...open, 'battery'], bond: ['tape', 1] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, power_chip: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { port: [...open, 'rear_camera'], port_low: low, antenna: open, antenna_low: low, battery: open, coil: ['coil_cover'], mic: [...lid, 'middle_cover'], front_camera: head, wave_top: head, camera_main: open, camera_wide: open, camera_tele: open, screen: ['screen_cover'] },
    },
  },

  board: {
    seed: 114, z: [top, top - 0.7],
    outline: [[-33, 19.2], [33, 19.2], [33, 45], [31.4, 47], [31.4, 53.4], [32.8, 55], [32.8, 65.6], [30.6, 67.4], [5.6, 67.4], [5.6, 60], [-24.6, 60], [-24.6, 66], [-26.6, 67.8], [-30, 67.8], [-32.8, 65], [-32.8, 55], [-31.6, 53.4], [-31.6, 47], [-33, 45]],
    holes: [[-30.9, 43, 1.05], [-29.8, 22, 0.95], [-27.2, 21.5, 0.75], [-30.9, 56.8, 1.05], [-11.1, 58.5, 0.75], [30.6, 56.1, 1.05], [30.8, 41.3, 1.05], [30.9, 22.2, 0.95]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'coil', x: -28.2, y: 35.2, n: 34, a: 90 }, { joint: 'battery', x: -29.6, y: 27.6, n: 8, a: 90, W: 1.8, pitch: 0.45 }, { joint: 'antenna', x: 23.9, y: 30, n: 14 }, { joint: 'front_camera', x: 29.4, y: 64.2, n: 28, a: 90 }, { joint: 'wave_top', x: 13.4, y: 61.8, n: 12 }, { joint: 'mic', x: -26.8, y: 62, n: 8 },
      { joint: 'camera_main', x: -19.1, y: 38.7, n: 44 }, { joint: 'camera_wide', x: -5.4, y: 41.2, n: 40 }, { joint: 'camera_tele', x: 10.2, y: 39.8, n: 50 }, { joint: 'port', side: 'under', x: 10, y: 23.6, n: 60 },
    ],
    faces: {
      front: { // the side you see: processor, memory, storage and the main power chip share one big shield
        density: 0.72, keep: [[-32.6, 31, -30.2, 40], [-10, 45, 10, 57], [26, 44, 31, 50]],
        chips: [
          { id: 'processor', x: -6, y: 29.4, w: 13.4, h: 12.8, t: 0.4, print: 'CRUNCH G5' }, { id: 'ram', slot: 'ram', x: -6, y: 29.4, w: 12.8, h: 12, t: 0.45, lift: 0.42 }, { id: 'storage', slot: 'storage', x: 7.8, y: 29.4, w: 8.2, h: 9.4, t: 0.9 }, { ...chip('power', -19.6, 32.4, 5.8, 5.6, 'MGP113A'), slot: 'power_chip' }, chip('cpu_power', 13.3, 33.8, 1.8, 3, 'PM946', 0.5), chip('guard', -17.2, 25.4, 3, 3, 'MGS742', 0.55),
          chip('front_end', 18.2, 27.2, 3.8, 5.6, 'TRX735', 0.7), chip('front_end2', 23.9, 23.6, 4, 3.2, 'FEM5844', 0.6), chip('front_end3', 27.2, 35.2, 3.8, 4, 'FEM8245', 0.6), chip('sound', 19.1, 39.7, 3.6, 2, 'DSP843', 0.5), chip('lamp', 12.6, 57.6, 2, 2, 'PM616', 0.5),
          tin('pressure', -25.2, 41.4, 1.8, 2.2, 0.8), tin('radio_a', 19.6, 33.4, 2.4, 1.9, 0.7), tin('radio_b', 22.6, 33.5, 1.9, 1.4, 0.7), tin('radio_c', 22, 36.6, 2, 2.6, 0.7), tin('radio_d', 26.8, 40, 2, 2.6, 0.7), { id: 'patch', x: -31.4, y: 35.4, w: 2, h: 6.8, t: 0.5, finish: 'sticker_black', dot: false, balls: false },
          gold('coax0', 17.6, 36.6, 1.5, 1.5, 0.7), gold('coax1', 23.9, 39.8, 1.4, 1.4, 0.7), gold('coax2', -30.8, 61.6, 1.7, 1.7, 0.7), gold('coax3', -11.1, 53.8, 1.8, 1.8, 0.7), gold('coax4', 29.6, 52.2, 1.8, 1.8, 0.7), gold('spring0', -30.6, 48.6, 1, 2.2), gold('spring1', 28.8, 47.4, 1, 2.2), gold('spring2', -31, 64.2, 2.2, 1.2), ...Array.from({ length: 7 }, (_, i) => ({ ...gold(`pad${i}`, 16.6 + i * 0.9, 59.2, 0.5, 0.8, 0.06), balls: false })),
        ],
        coils: [{ x: 19.4, y: 61.8, w: 0.6, h: 1.5 }, { x: 22.4, y: 59.4, w: 0.6, h: 1.5 }, { x: -14, y: 38.6, w: 1, h: 0.9 }],
        cans: [
          can({ id: 'shield', slot: 'board_shield', t: 1.3, tape: [0, 0.6, 38.4, 11.6, 'sticker_black', 0.05], pad: [-0.8, 0.2, 15.4, 12.6, 'foil_slate', 0.5], pits: [[-18.4, -8.2]] }, [[-25.4, 23.6], [-24.4, 19.8], [-18.6, 19.8], [-17, 22.2], [15.2, 22.2], [15.2, 37.6], [2.6, 37.6], [0.6, 39], [-11.4, 39], [-13.4, 36.7], [-25.4, 36.7]]),
          { id: 'front_end', x: 18.2, y: 26.4, w: 5.2, h: 10.2, t: 1.2, pits: [[-0.6, 1], [1.2, 1], [1.5, 4.2]] }, { id: 'front_end2', x: 23.9, y: 23.7, w: 5.4, h: 4.8, t: 1.15, pits: [[-1.6, 1.4]] }, { id: 'sound', x: 19.1, y: 39.7, w: 5.2, h: 3.6, t: 1.15, pits: [[-1.4, -0.5]] },
          can({ id: 'front_end3', t: 1.2, pits: [[-2.4, 4.6], [-0.2, -4.4]] }, [[27, 26.7], [32, 26.7], [32, 31.6], [30, 32.8], [30, 38], [24.6, 38], [24.6, 32.6], [27, 31.4]]),
        ],
      },
      inner: { // screen side, not measured: modem, radio, charging and sound under their own shields
        density: 0.72,
        chips: [
          chip('modem', -19.4, 32.6, 7.6, 8, 'GAB 5G-4', 0.75), { ...chip('charge', -6.4, 36.4, 4.6, 4.4, 'PMX-G1'), slot: 'charge_chip' }, chip('power2', 0, 35.8, 5, 5.2, 'MGP113A'), chip('radio', 11.8, 35.8, 6.4, 5, 'TRX546', 0.6), chip('front_end', 24, 32, 5, 4.6, 'FEM5844'), chip('front_end2', 24, 41.6, 4.2, 5, 'FEM8245'),
          chip('wifi', 17, 58.4, 7, 6.8, 'WAVY W6E+', 0.7), chip('sound', -20.4, 50.6, 4.4, 4, 'DSP843', 0.55), chip('touch', -13.6, 50.6, 2.6, 2.4, 'PM946', 0.5), chip('near', 0, 52, 2.2, 2, 'PM616', 0.5), chip('modem_power', 6, 50.4, 4, 4, 'PM946', 0.6), tin('sand', -4.6, 47.4, 2.6, 2.4, 0.9), tin('inductor', 25.4, 57, 3, 2.8, 1),
          gold('coax0', -29, 38.6, 1.7, 1.7, 0.7), gold('coax1', 29.6, 47.2, 1.7, 1.7, 0.7), gold('spring0', -30.8, 49.6, 0.9, 2.4), gold('spring1', -30, 63.4, 1.8, 1.4), gold('spring2', 30.6, 60.8, 0.9, 2.4), gold('spring3', 31.4, 34, 0.9, 2.4), gold('spring4', -31.4, 30, 0.9, 2.4), ...[[-24, 21.4], [-21.6, 21.4]].map(([x, y], i) => gold(`key_spring${i}`, x, y, 1.7, 0.9, 1)),
        ],
        coils: [[-10.6, 47.6], [-8.6, 47.6], [-10.6, 50.6], [-8.6, 50.6], [10.8, 48.6], [10.8, 51.4]].map(([x, y]) => ({ x, y, w: 1.5, h: 1.7, t: 0.72 })),
        cans: [
          can({ id: 'modem', t: 1.25, tape: [0, 0, 9.4, 9.4, 'sticker_black'], pits: [[4.6, -5]] }, [[-26, 26.4], [-13, 26.4], [-13, 40.6], [-23.4, 40.6], [-26, 38]], true), can({ id: 'power', t: 1.2, pad: [0.6, 0.4, 8, 7, 'foil_slate', 0.1], pits: [[5.4, 4.6]] }, [[-11, 30], [4, 30], [4, 41.8], [-8.6, 41.8], [-11, 39.4]], true),
          can({ id: 'radio', t: 1.2, pits: [[4.4, -4.2]] }, [[5.8, 30], [18.4, 30], [18.4, 39.6], [16, 41.8], [5.8, 41.8]], true), can({ id: 'front_end', t: 1.2, tape: [0, 3, 5.6, 9, 'sticker_black'], pits: [[2.8, -8.6]] }, [[20.2, 26.6], [28.2, 26.6], [28.2, 47.4], [22.6, 47.4], [20.2, 44.8]], true),
          can({ id: 'wifi', t: 1.2, tape: [0, 0, 8.4, 6.4, 'sticker_black'], pits: [[4.6, 3.6]] }, [[10.8, 52.6], [23.2, 52.6], [23.2, 64], [13, 64], [10.8, 61.8]], true), { id: 'sound', x: -18.4, y: 50.6, w: 13.6, h: 8.4, t: 1.15, pits: [[5.6, 3]] },
        ],
      },
    },
    wet: 'battery', wetSpots: [[-19, 37.1, 6, 0.3], [29.2, 38.6, 0.5, 2], [13.4, 41.6, 1, 0.6]], short: { side: 'front', x: 21.6, y: 27.6 }, scrape: [21, 44.4, 5, 2],
  },
};
