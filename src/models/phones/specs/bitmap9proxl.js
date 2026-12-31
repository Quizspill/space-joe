// Askalot Bitmap 9 Pro XL (names.companies.askalot.devices.bitmap9proxl): the Bitmap 9 Pro grown to 6.8 inches, with a steel frame plate over the whole upper half and a wider main board of its own.
// Every plate, plug, shield and screw is measured from straight photos of both ends; the chips are read from photos of the bare board. Views and signs as in bitmap9.js. Millimetres.
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
import { spec as base } from './bitmap9pro.js';

const F = 2.72, BAR = 57, top = 0.35, B = base.inside, DOWN = -5; // DOWN = how much lower the lower end sits than in the smaller models
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const low1 = (pts) => pts.map(([x, y, ...r]) => [x, y + DOWN, ...r]), lid = ['back_glass'], open = [...lid, 'board_cover', 'coil_cover', 'coil'], low = [...open, 'lower_cover'], lead = [...low, 'port_cable'], head = [...lid, 'camera_cover'];

export const spec = {
  ...base, id: 'bitmap9proxl',
  size: { w: 76.6, h: 162.8, d: 8.5 }, corner: { r: 11.4, ramp: 0.35 },
  front: { ...base.front, cut: { ...base.front.cut, y: 72 }, earpiece: { kind: 'edge', w: 15 } }, back: { material: 'phone_bitmap9proxl_back', curve: 0.8 },
  camera: {
    ...base.camera, y: BAR, w: 71, h: 22.6, r: 11.3, pills: [[-7.2, 0, 53.4, 19.4]],
    lenses: [{ name: 'main', x: -25.2, y: 0, r: 6.2, slim: true }, { name: 'ultrawide', x: -8.75, y: -0.2, r: 6, slim: true }, { name: 'tele', x: 4.5, y: 0, r: 4, box: [7.8, 9.8], rise: -0.6 }], extras: { flash: { x: 25.9, y: 4.5, r: 2.6 }, sensor: { x: 25.9, y: -4.5, r: 2.4 } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_power', side: 'right', y: 31.9, len: 11.4, w: 2.2 }, { name: 'button_volume', side: 'right', y: 8.1, len: 22, w: 2.2 }], sim: { ...base.sides.sim, x: 19.8 }, bands: { top: [0], left: [-57.6, 65.4], bottom: [8.5], right: [-65.4, 57.6] },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 10.8, x: [-17.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [11.6] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [22] }],
  },
  screenMaterial: 'phone_bitmap9proxl_screen', batteryMaterial: 'phone_bitmap9proxl_battery', boardMaterial: 'phone_bitmap9proxl_board',

  inside: {
    ...B,
    plateHoles: [[0, 72, 9.4, 11.4], [-25.3, 57, 16.6, 18], [-11.4, -66.4, 7.4, 10.4]],
    floor: [['phone_copper', [[-26, -46], [24, -46], [24, 9], [-26, 9]]], ['foil_slate', [[-19, 27], [-4, 27], [-4, 41], [-19, 41]]], ['graphite_sheet', [[0, 22], [32, 22], [32, 38], [0, 38]]], ['strip_white', [[8, -40], [13, -40], [13, -35], [8, -35]]]],
    flash: { x: 25.9, y: BAR, w: 8.4, h: 15.4, eyes: [[0, 4.5, 2.1], [0, -4.5, 1.9]] },
    coil: {
      x: 0, y: -4, r: 23, bracket: {
        z: 2.62, sheetZ: 3.12, plateMaterial: 'shield_can', filmMaterial: 'sticker_black', springs: [],
        plates: [
          [[-33, 34.6], [-28.8, 34.6], [-28.6, 35.2], [11, 35.2], [11, 41.6], [1.8, 43.9], [1.8, 47.6], [-5.2, 47.6], [-5.4, 44.2], [-10.8, 44.2], [-11.2, 47.6], [-14.6, 47.6], [-15, 44.6], [-23, 44.8], [-23.4, 46.4], [-33, 46.4]],
          [[29.3, 18.8], [34.9, 18.8], [34.9, 28.6], [29.3, 28.6]], [[10.2, 23.8], [15, 23.8], [15, 28.6], [10.2, 28.6]],
          [[11.2, 35.2], [18.4, 28.6], [34.9, 28.6], [34.9, 46.6], [23.8, 46.6], [23.6, 47.8], [20.2, 47.8], [20, 42], [11.2, 41.4]],
          [[-33, 18.2], [-26.8, 18.2], [-26.8, 22.6], [-33, 22.6]],
        ],
        films: [[[20.3, 30.6], [31.4, 30.6], [31.4, 41.2], [20.3, 41.2]], [[15.6, 35.6], [20.2, 35.6], [20.2, 39.6], [15.6, 39.6]]],
        labels: [['strip_white', [[29.4, 43.8], [33.8, 43.8], [33.8, 45.8], [29.4, 45.8]]], ['foil_slate', [[-27, 43.2], [-24.4, 43.2], [-24.4, 45.8], [-27, 45.8]]]],
        sheet: [[-29.6, -33], [29, -33], [29.2, 0], [29.2, 28.8], [18.3, 28.8], [11.2, 35.4], [-27.8, 35.4], [-27.8, 22.8], [-26.2, 18.2], [-32.4, 16.6], [-32.6, 8.4], [-29.8, -2.5]], sheetHoles: [[12.6, 26.2, 2.1]], dots: [], tag: undefined,
      },
    },
    lid: { plain: true, films: [[2, -14, 62, 64, 3], [8, -66, 42, 14, 2], [-24, 38, 8, 6, 1]], leads: [], hooks: [] },
    battery: { outline: [[-33.6, -58.1], [33.8, -58.1], [33.8, 13.9], [-33.6, 13.9]], r: 2.4, z: [-2.66, 2.56], belly: [0, -22], bellyR: [19, 28], guard: [0, 14.8, 0, 32], tape: [[0, -45.6, 67, 12.8, 'sticker_black']] },
    cameras: [
      { name: 'main', x: -25.4, y: 57, w: 15.4, h: 16.8, z: [-2.6, 1.8], comb: 0, face: 'sticker_black', lens: [0.2, 0], lensR: 6.8 }, { name: 'ultrawide', x: -8.75, y: 56.8, w: 13, h: 13.4, z: [-2.4, 1.7], comb: 0, face: 'sticker_black', lens: [0, 0], lensR: 6.4 },
      { name: 'tele', x: 12.9, y: 56.8, w: 28, h: 14.4, z: [-2.45, 1.8], comb: 0, face: 'sticker_black', fold: [-8.4, 0.1, 8.4, 11.2] },
    ],
    cameraPlate: [{
      square: true, z: 2.25, material: 'alu_inner', field: [-8.75, 48.8, 5, 1.1],
      outline: [[-34.4, 49], [-32.6, 46.6], [-32.2, 43.2], [-28.2, 43.2], [-27.6, 47], [-15.6, 47.2], [-14.8, 45.2], [-11.2, 45.2], [-10.4, 47.4], [-3, 47.6], [-2.2, 45], [1.8, 45], [2.6, 47.6], [19.2, 47.6], [20, 44.2], [23.8, 44.2], [24.6, 47.4], [27.9, 47.8], [27.9, 64.6], [-13.4, 64.6], [-15, 66.6], [-30, 66.6], [-30.4, 70.2], [-34, 70.2], [-34.4, 66]],
      marks: [['port_insert', -18.4, 49.6, 7.2, 3.4, 0.35], ['cable_blue', -20.8, 49.9, 0.9, 1.1, 0.4], ['foil_slate', -18.4, 49.7, 2, 2, 0.4], ['strip_white', -18, 49.7, 0.4, 2, 0.42], ['contact_gold', -16.2, 49.8, 0.7, 0.8, 0.4], ['port_insert', -18.2, 62.6, 5, 5.6, 0.2], ['strip_white', -18.2, 62.4, 1.8, 1.8, 0.24], ['port_insert', -18, 55.6, 2.4, 8.6, 0.14],
        ...[0, 1, 2].flatMap((i) => [0, 1].map((j) => ['strip_white', -18.8 + i * 0.8, 52.2 + j * 0.8, 0.5, 0.6, 0.3])), ['contact_gold', -34, 57, 0.5, 7, 0.12], ['foil_slate', 12.6, 62.6, 2.8, 5, 0.12]],
    }],
    frontCamera: { ...B.frontCamera, y: 71.2, modules: [{ name: 'camera', x: 0, y: 72, w: 6.6, h: 6.6, z: 1.9 }] },
    waves: [{ slot: 'wave_top', x: 17.6, y: 75, w: 21.6, h: 5.4, z: [1.35, 2.5], flat: true, material: 'pcb_black' }],
    speakers: [
      { ...B.speakers[0], outline: [[-5.8, 66.8], [-5.8, 78.4], [-20.6, 78.4], [-20.6, 73], [-19, 69.6], [-19, 66.8]], mouth: [-13, 78.8, 12, 1], deep: [[-12.6, 72.8, 11.6, 9.4, -2.4]], contacts: [[-17.4, 69]], boxes: [['cable_blue', -9, 70.6, 3.8, 3.8, 2.09, 2.16, 1.8], ['strip_white', -14.4, 72.6, 5.2, 5, 2.09, 2.12], ['strip_white', -13, 77, 8.4, 1.3, 2.09, 2.11]] },
      { ...B.speakers[1], label: [23.6, -71.6, 6.4, 6], outline: [[10.5, -78.3], [27.6, -78.3], [35.2, -71.2], [35.3, -64.8], [25.6, -64.6], [21.8, -61.6], [21.8, -58.8], [15.2, -58.8], [14.6, -62.6], [10.5, -63]], mouth: [17.6, -78.7, 11.6, 1.2], deep: [[21.4, -70.4, 18.4, 13.6, -2.6]], contacts: [[12, -65]], window: [31.9, -70.1, 2.2, 2.6, 'speaker_mesh'], boxes: [['strip_white', 13.3, -73.2, 3.6, 7.7, 1.88, 1.96], ['port_insert', 30, -66, 1, 1, 1.88, 1.92]] },
    ],
    motor: { ...B.motor, x: -0.8, y: -62.5, pads: [] },
    portFlex: {
      ...B.portFlex,
      sockets: [{ joint: 'port_low', x: -21.7, y: -61.2, n: 60, z: 0.05 }, { joint: 'port_usb', x: -7.6, y: -69, n: 60, z: 0.05 }, { joint: 'antenna_low', x: 2.8, y: -70.2, n: 10, z: 0.05 }, { joint: 'screen', side: 'under', x: -10.6, y: -66.4, n: 40, a: 90, z: -0.5 }],
      board: {
        ...B.portFlex.board, seed: 211, holes: [[-32.4, -72.1, 0.9], [7.3, -73, 0.75], [-6.8, -72.9, 0.95], [12.7, -60.2, 0.95]].map(([x, y, r]) => ({ x, y, r })),
        outline: [[-34.4, -73.2], [-32.4, -75.2], [-25.8, -75.4], [-25.4, -78.5], [-5.2, -78.5], [-5.2, -72], [5.2, -72], [5.2, -78.5], [8.8, -78.5], [9.8, -75.6], [9.8, -62.4], [14.2, -62.2], [14.2, -58.5], [6.6, -58.5], [6.6, -67.2], [-8.4, -67.2], [-8.4, -58.5], [-34.4, -58.5]],
        faces: {
          front: {
            density: 0.76, keep: [[-34.4, -71, -30.4, -58.6]],
            chips: [
              gold('mic', -11.6, -77, 3.2, 2.4), chip('mic_amp', -7.8, -76, 1.4, 1.8, 'PM946', 0.5), chip('usb_guard', 6.9, -76, 1.7, 1.7, 'PM616', 0.5), gold('spring0', -6.8, -77.7, 1.8, 1, 1), gold('spring1', 7.2, -77.7, 1.8, 1, 1), gold('spring2', -27.5, -65.4, 2, 1.1), gold('spring3', 8.2, -65.6, 1.1, 2.6), tin('tab0', 8.3, -59.8, 1.6, 2, 0.5), tin('tab1', 8.3, -62.4, 1.6, 1.6, 0.5), tin('rail', -22, -58.9, 12, 0.6, 0.8),
              { id: 'code', x: -32.4, y: -61.6, w: 2.6, h: 2.8, t: 0.06, finish: 'phone_copper', dot: false, balls: false }, { id: 'peg', x: -27.4, y: -63, w: 1.3, h: 1.6, t: 0.3, finish: 'port_insert', dot: false, balls: false }, chip('driver', -21.4, -67.4, 4.6, 4.6, 'AMP537'), chip('gate', -18.4, -73.8, 3, 2.6, 'PM616', 0.5), chip('lift', -11.2, -64, 2.4, 3, 'DPS657', 0.6),
            ],
            coils: [[-28, -67.2], [-28.2, -69.2], [-28, -72.2], [-28.1, -74.2], [7.6, -70.8]].map(([x, y]) => ({ x, y, w: 1.2, h: 0.8 })),
            cans: [can({ id: 'big', t: 1.2, pits: [[-1.4, -0.9], [-2.9, -3.1], [3.9, -2.5]] }, [[-26.4, -73.8], [-24.8, -75], [-24.6, -78], [-14.8, -78], [-14, -75.4], [-9.2, -75], [-9.2, -72], [-15.4, -71.6], [-15.6, -63.8], [-26.4, -63.8]]), can({ id: 'small', t: 1.1, pits: [[1, 1.6]] }, [[-13.2, -66.6], [-9.2, -66.6], [-9.2, -61.4], [-13.2, -61.4]])],
          },
          inner: { density: 0.6, keep: [[-29, -77.6, -12.4, -62]], chips: [chip('screen_power', 8.4, -70, 1.6, 1.6, 'PM616', 0.5), gold('spring4', -31.6, -63, 1.8, 1, 0.8), gold('spring5', -32.4, -66, 1.1, 2.2, 0.8)] },
        },
      },
    },
    simReader: { ...B.simReader, x: -19.8, y: -69.8 },
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: -4, to: 39.5, at: [31.9, 14.6, -2.6] }],
    leads: [
      { ...B.leads[0], marks: [[-12, 4, 6, 6, F + 0.1, 'MAIN ▲']], pts: [[-12.2, 22, 1.6], [-12.2, 19.8, 1.7], [-12.2, 17, 1.9], [-12.2, 13.8, F], [-12.2, 11.4, F]], sheets: [[F, [[-27, 13.4], [-31, 8.9], [-31, -57.4], [-16.4, -57.4], [-16.2, -54.4], [-12, -54.4], [-11.8, -57.4], [5.2, -57.4], [5.4, -54.6], [13.2, -48.6], [13.2, 13.4]]]] },
      { slot: 'antenna_cable', w: 4.6, marks: [], pts: [[26.8, 18, 1.6], [26.8, 16.2, 2.1], [27, 14, F], [29, 10.4, F], [31.4, 6.6, F], [31.6, -4, F], [31.6, -28, F], [31.4, -38, F], [28.4, -43.4, F], [21.4, -47, F], [14, -50.4, F], [9.4, -53.2, F], [8.1, -56.4, F]],
        branches: [[4.8, [[23.6, -46.4, F], [24, -49.4, F], [24.2, -52.4, F], [24.2, -55.6, F], [24.2, -58, 2.35], [24.2, -60.4, 2.05]]]], sheets: [[2.05, [[22, -63.8], [33.4, -63.8], [35.4, -62.8], [35.2, -59.8], [31.2, -58.5], [22, -59.4]]]] },
    ],
    cables: [
      { joint: 'port', from: 'port_cable', w: 13.6, pts: [[-19.5, 20.6, 1.7], [-19.5, 23, 1.55]] }, { joint: 'port_2', from: 'port_cable', w: 13.6, pts: [[-4.4, 20.6, 1.7], [-4.4, 23, 1.55]] },
      { joint: 'port_low', from: 'port_cable', w: 12, pts: [[-23.4, -57, F], [-23, -58.2, 2.2], [-22.4, -59.4, 1.3]] }, { joint: 'port_usb', from: 'port_cable', w: 12, pts: [[-4.8, -57, F], [-5, -58.8, 2.1], [-5.6, -61.4, 1.6], [-6.6, -64.6, 1.5], [-7.4, -67, 1.2]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4.6, pts: [[26.8, 18, 1.6], [26.9, 20.2, 1.5]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[8, -56, F], [7.6, -58.4, 2], [6.4, -61.6, 1.55], [4.6, -65.2, 1.5], [3.3, -68, 1.2]] },
      { joint: 'screen', w: 8, pts: low1([[-24, -61.4, -2.96], [-18, -61.4, -2.94], [-14, -61.4, -2.7], [-12.6, -61.4, -1.9]]) }, { joint: 'battery', w: 5.6, pts: [[9.4, 13.8, 1.3], [9.3, 16.4, 1.6], [8.4, 20, 1.65], [7.2, 22.8, 1.55]] },
      { joint: 'front_camera', w: 7, pts: [[4.3, 69.2, 0.8], [5.8, 69.1, 1.2], [8.6, 69, 1.25], [12.2, 68.8, 1.3]] }, { joint: 'wave_top', from: 'wave_top', w: 4.6, pts: [[26.6, 73, 1.5], [27, 70.6, 1.6], [28.8, 66.4, 1.6], [30.2, 63.2, 1.45]] },
      { joint: 'flash', from: 'back_glass', w: 5, material: 'flex_black', pts: [[21.4, 54, 2.95], [17, 52.6, 2.9], [13.4, 50.6, 2.8], [11.8, 48.4, 2.5], [11.6, 46.8, 1.6]] }, { joint: 'camera_depth', from: 'rear_camera', w: 5.8, material: 'flex_black', pts: [[-18.6, 48, 2.35], [-18.6, 46.6, 2.3], [-18.6, 45.2, 1.4]] },
      { joint: 'coil', w: 6, material: 'flex_black', pts: [[-27.6, 28.6, 2.86], [-28.8, 28.6, 2.7], [-30, 28.6, 1.9], [-30.9, 28.6, 1.4]] }, { joint: 'coil_2', from: 'coil', w: 3, material: 'flex_black', pts: [[17.4, 40.6, 2.86], [17.4, 42.4, 2.7], [17.2, 43.8, 1.9], [17.1, 44.8, 1.4]] },
      { joint: 'camera_main', w: 7, pts: [[-24.6, 50, -2.1], [-24.6, 44, -2.1], [-26, 39.4, -2.05], [-28.4, 37.2, -1.95], [-29.8, 36.7, -1.7]] }, { joint: 'camera_wide', w: 8, pts: [[-7.1, 51, -1.9], [-7.1, 48.4, -1.85], [-7.1, 46.6, -1.7]] }, { joint: 'camera_tele', w: 8, pts: [[15.2, 51, -1.9], [15.2, 48, -1.85], [15.2, 46.6, -1.7]] },
    ],
    covers: [
      { slot: 'board_cover', z: 2.95, material: 'stiffener_steel', outline: [[-10, 44.4], [4, 44.2], [5, 43.2], [19.6, 43.4], [23.8, 43.9], [23.8, 47.9], [20, 47.9], [19.4, 46.8], [4.6, 46.8], [2, 48.3], [-2.4, 48.3], [-10, 47.2]], ridges: [[-5.8, 45.8, 6, 1.6], [12.4, 45, 12, 1.6]] },
      { slot: 'coil_cover', z: 2.95, material: 'stiffener_steel', outline: [[-33, 18.2], [-26.8, 18.2], [-26.8, 22.4], [-29, 24.6], [-29, 40.4], [-28, 42.8], [-28, 46.9], [-32.4, 46.9], [-33, 43]], ridges: [[-31, 34, 1.7, 8]] },
      { slot: 'camera_cover', z: 2.95, material: 'stiffener_steel', outline: [[-3.8, 65.6], [22.4, 65.4], [22.8, 64], [27.6, 64], [28.6, 60.2], [33.6, 60.2], [33.6, 63.8], [32.4, 66], [32.4, 72], [28.4, 72.2], [20.8, 71.7], [8.4, 71.7], [5.4, 73.4], [5.4, 77.8], [-3.8, 77.8]], boxes: [['sticker_black', 0.8, 72, 8, 10.6, 3.09, 3.15], ['sticker_black', 13, 68.3, 15.6, 5, 3.09, 3.15]], ridges: [[28.6, 68.6, 1.8, 4]] },
      { slot: 'screen_cover', side: 'screen', z: -2.6, material: 'stiffener_steel', outline: low1([[-13.6, -65.8], [-8.2, -65.8], [-8.2, -57], [-13.6, -57]]), ridges: [] },
      { slot: 'lower_cover', z: 2.32, material: 'stiffener_steel', outline: [[-33, -62.6], [-31.4, -68.8], [-22.9, -71.2], [-22.4, -74], [-17.2, -74.2], [-14, -77.8], [-9.6, -77.8], [-6, -76], [-3.4, -74.6], [5.4, -74.6], [6.8, -71.4], [9.7, -71], [10.2, -62], [14.3, -62], [14.3, -58.7], [-12.2, -58.7], [-16.2, -58.6], [-17, -59.8], [-30.8, -59.8], [-31, -62.6]],
        windows: [[-24.4, -68, 2.2, 2.2], [5.7, -63.2, 2.2, 2.2], [-6.8, -70.4, 5.8, 1.3]], ridges: [[-23.8, -64, 13, 1.6], [-4, -64, 13, 1.6]] },
      { slot: 'middle_cover', z: 2.02, material: 'stiffener_steel', outline: [[-34, 66.9], [-24.8, 66.9], [-24.8, 77.2], [-28.4, 77.2], [-28.6, 72.6], [-30.6, 70.4], [-34, 70.4]], ridges: [[-26.6, 70.6, 1.7, 4.6]] },
      { slot: 'sensor_cover', z: 0.9, t: 0.75, material: 'pcb_black', outline: [[-34.2, 66.8], [-21.6, 66.8], [-21.6, 77.8], [-28.6, 77.8], [-32.4, 75], [-34.2, 71.4]], boxes: [['contact_gold', -23.2, 75.4, 2.6, 3.4, 1.64, 2.5], ['strip_white', -32.4, 72, 1.6, 0.7, 1.64, 1.68], ['nickel_can', -23, 67.9, 2, 1.8, 1.64, 1.98], ['flex_black', -23.2, 71.2, 2.4, 4.6, 1.64, 1.86], ['nickel_can', -30.8, 73.9, 3, 3, 1.64, 2, 1.5], ['foil_slate', -30.8, 73.9, 1.2, 1.2, 2, 2.03, 0.6]] },
    ],
    screws: [
      ...screws('coil', 'coil', [[12.6, 26.2]], 2.3, 2.77, { post: false }), ...screws('coil', 'coil', [[32.4, 20.5]], 2.3, 2.77, { post: false }), ...screws('board_cover', 'board_cover', [[-0.2, 46.6], [21.9, 46]], 5.2, 3.1, { post: false }), ...screws('coil_cover', 'coil_cover', [[-30.2, 44.8], [-29.2, 20.3]], 5.2, 3.1, { post: false }),
      ...screws('camera_cover', 'camera_cover', [[24.7, 65.9]], 5.2, 3.1, { post: false }), ...screws('wave_top', 'wave_top', [[7.7, 70.2]], 4.3, 1.4, { post: false }), ...screws('middle_cover', 'middle_cover', [[-26.7, 75.4], [-32.2, 68.6]], 5.2, 2.17, { post: false }),
      ...screws('lower_cover', 'lower_cover', [[12.7, -60.2], [-6.8, -72.9]], 4.3, 2.47, { post: false }), ...screws('antenna_cable', 'antenna_cable', [[29.2, -60.6], [33.4, -62]], 4.3, 2.12, { under: 0.4 }), ...screws('port', 'port', [[7.3, -73], [-32.4, -72.1]], 2.5, 0.05, { post: false }),
    ],
    screen: {
      z: 2.92, foil: 'phone_copper', sheet: [[-34.6, -76.6], [34.6, -76.6], [34.6, 76.6], [-34.6, 76.6]],
      films: [
        ['sticker_black', [[-31, -21], [30, -21], [30, 30], [33, 32], [33, 64], [-8, 64], [-8, 46], [-31, 42]]], ['graphite_sheet', [[-32, 48], [-15, 48], [-15, 65], [-32, 65]], 0.05], ['foil_slate', [[29.6, 32], [33.8, 32], [33.8, 61], [31.6, 62], [29.6, 58]], 0.13], ['aerial_print', [[8, 65.6], [14, 65.6], [14, 69.4], [8, 69.4]], 0.05],
        ['flex_amber', [[-22, -56], [-16, -56], [-16, -48], [-10, -40], [-10, -31], [-13, -26], [-20, -26], [-25, -32], [-21, -36], [-16, -34], [-22, -44]], 0.12], ['sticker_black', [[-8, -40], [4, -40], [4, -29], [-8, -29]], 0.08], ['foil_slate', [[-32, -47], [-24, -47], [-24, -35], [-32, -35]], 0.04], ['foil_slate', [[25, -56], [31, -56], [31, -49], [25, -49]], 0.04], ['phone_copper', [[-33, -76], [33, -76], [33, -64], [-33, -64]], 0.08],
        ['strip_white', [[4, -65], [10, -65], [10, -59], [4, -59]], 0.12], ['foil_slate', [[-4, -65], [3, -65], [3, -59], [-4, -59]], 0.1],
      ],
      driver: { ...B.screen.driver, y: -66.4 }, driverChips: B.screen.driverChips, hooks: [], pads: [[-35.2, 52], [-35.2, 28], [35.2, 22], [35.2, -52]], sensor: { x: -7.4, y: 71 },
    },
    order: {
      parts: {
        ...B.order.parts, board_cover: { under: [] }, coil_cover: { under: lid }, coil: { under: [...lid, 'board_cover', 'coil_cover'], bond: ['tape', 1] }, camera_cover: { under: lid }, screen_cover: { under: [] }, wave_top: { under: head }, front_camera: { under: head, bond: ['tape', 1] }, lower_cover: { under: open },
        port_cable: { under: low, bond: ['tape', 1] }, antenna_cable: { under: lead }, battery: { under: [...lead, 'antenna_cable'], bond: ['tape', 4] }, board: { under: [...open, 'camera_cover', 'wave_top', 'port_cable', 'middle_cover'] }, loudspeaker: { under: [...lead, 'antenna_cable'], bond: ['tape', 1] },
        port: { under: [...lead, 'antenna_cable', 'battery', 'loudspeaker'] }, vibration_motor: { under: [...lead, 'port'], bond: ['tape', 1] }, buttons_right: { under: [...open, 'battery'], bond: ['tape', 1] }, earpiece: { under: [...open, 'camera_cover', 'middle_cover', 'sensor_cover', 'board'], bond: ['tape', 1] },
      },
      joints: { port: open, port_2: open, antenna: open, battery: open, front_camera: head, port_low: low, port_usb: low, antenna_low: low, flash: ['board_cover'], coil: [...lid, 'coil_cover'], coil_2: [...lid, 'board_cover'], wave_top: head, camera_depth: open, camera_main: ['board'], camera_wide: ['board'], camera_tele: ['board'], screen: ['screen_cover'] },
    },
  },

  board: {
    seed: 111, z: [top, top - 0.7],
    outline: [
      [-34, 18.2], [-27.8, 18.2], [-26.4, 20.4], [2.8, 20.4], [4, 21.7], [15, 21.7], [15.9, 17.8], [35.2, 17.8], [35.2, 34.2], [34.1, 35.2], [34.1, 36.8], [35.2, 37.8], [34.8, 53.8], [33.6, 55.2], [33.6, 58.6], [34.8, 59.8], [34.8, 70], [33.2, 72.4], [28, 76.6], [26.4, 76.6], [26.2, 74.4], [21.8, 73.8], [13.4, 73.8], [11.4, 72.4], [6, 71.8], [5.9, 66.6], [5.3, 64.4], [26.2, 63.8], [26.8, 62.8], [26.8, 48.6], [25.8, 47.5],
      [13.6, 48], [5.4, 49.1], [-11.2, 49.2], [-11.8, 46.4], [-14, 46.4], [-27.4, 46.6], [-29, 47.4], [-35, 47.4], [-35, 43.4], [-34, 41.8],
    ],
    holes: [[-30.2, 44.8, 1.1], [-0.2, 46.7, 1.05], [21.8, 46, 1.1], [-29, 20.3, 1.1], [33.2, 20.2, 1], [24.6, 65.9, 1], [7.7, 70.2, 0.85]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'port', x: -19.5, y: 24.4, n: 66 }, { joint: 'port_2', x: -4.4, y: 24.4, n: 66 }, { joint: 'battery', x: 7, y: 24.6, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'antenna', x: 27, y: 21.9, n: 14 }, { joint: 'front_camera', x: 15.6, y: 68.6, n: 34 }, { joint: 'wave_top', x: 30.4, y: 61.5, n: 10, W: 2 }, { joint: 'flash', x: 11.6, y: 45.2, n: 14 }, { joint: 'coil_2', x: 17, y: 46, n: 8, W: 2 },
      { joint: 'camera_depth', x: -18.6, y: 43.6, n: 20 }, { joint: 'coil', x: -31.9, y: 28.6, n: 20, a: 90 },
      { joint: 'camera_main', side: 'under', x: -31.1, y: 36.7, n: 36, a: 90 }, { joint: 'camera_wide', side: 'under', x: -7.1, y: 45.3, n: 34 }, { joint: 'camera_tele', side: 'under', x: 15.2, y: 45.3, n: 34 },
    ],
    faces: {
      front: {
        density: 0.76, keep: [[-34, 18.4, -26.4, 22.6], [11.4, 21.8, 15, 27]],
        chips: [
          { ...chip('power', -24.7, 35.1, 6.4, 6.2, 'MGP112A'), slot: 'power_chip' }, chip('power2', 1.4, 34.5, 6.2, 6.2, 'MGP112A'), chip('lamp', -6.4, 43.2, 2.3, 2.4, 'PM616', 0.5), chip('modem_power', 23.6, 36.8, 5.6, 5.8, 'PM946', 0.6), { ...chip('charge', 12.2, 30.8, 2.4, 3.4, 'PMX-G1'), slot: 'charge_chip' }, chip('sensor', 5.9, 46.4, 2.8, 2.6, 'DSP843', 0.7),
          chip('front_end', 19, 26.4, 6.4, 8, 'TRX735', 0.7), chip('amp', 24, 28.8, 1.5, 2.6, 'PM616', 0.5), chip('amp2', 27.4, 28.8, 1.5, 2.6, 'PM616', 0.5), chip('front_end2', 32.4, 30.8, 3.6, 3.6, 'FEM5844'), chip('front_end3', 32.4, 25.4, 3.6, 3.6, 'FEM5844'), chip('sound', 31.4, 52.4, 3.4, 4, 'AMP537'), chip('sound2', 28.9, 52.4, 1.2, 1.5, 'PM616', 0.5), chip('radio_front', 11.3, 65.7, 2.2, 1.6, 'PM946', 0.5),
          tin('gyro', 30.8, 38.4, 2.4, 2, 0.8), tin('gyro2', 30.7, 35.3, 2.2, 2.4, 0.8), tin('pressure', 17.7, 18.9, 1.8, 1.4, 0.9), tin('gyro3', 22.5, 19, 2.6, 1.6, 0.8), { id: 'pad', x: -32.1, y: 23.8, w: 3.2, h: 2.4, t: 1.4, finish: 'sticker_black', dot: false, balls: false }, { id: 'patch', x: 26.4, y: 73.2, w: 3.6, h: 1.9, t: 0.06, finish: 'phone_copper', dot: false, balls: false },
          gold('coax0', -26.7, 44.9, 1.8, 1.8, 0.7), gold('coax1', 7.5, 65.8, 1.7, 1.4, 0.7), gold('coax2', 30.4, 70.4, 1.8, 1.8, 0.7), gold('coax3', 28.6, 58.2, 1.7, 1.7, 0.7), gold('coax4', 32.4, 45.8, 1.3, 1.3, 0.7), gold('coax5', 30.4, 42.2, 1.8, 1.8, 0.7), ...[[-7.4, 47.6, 2.6], [-12.4, 43.8, 1.5], [6.2, 43.9, 2.4]].map(([x, y, w], i) => tin(`clip${i}`, x, y, w, 0.7, 1)),
        ],
        coils: [[-27.3, 40.2], [-25.7, 40.4], [-24.1, 40.4], [-22.5, 40.4], [-26.8, 30], [-25.2, 30], [-23.6, 30], [-22, 30], [-30.2, 34.8], [-4, 35.8], [-4, 33.6], [0.6, 29.4], [2.2, 29.4], [6.2, 35.8], [18.8, 36.6], [18.8, 34.8], [22, 32.8], [24.4, 32.8]].map(([x, y]) => ({ x, y, w: 1.3, h: 1.5, t: 0.72 })),
        cans: [
          can({ id: 'main', t: 1.35, pits: [[19.6, -5.6], [-15.2, -8.2]], tape: [-0.6, -1.6, 37, 12, 'sticker_black'] }, [[-32.6, 32.4], [-29.6, 31.8], [-27.6, 27.1], [2.8, 27.1], [5.4, 28.3], [9.8, 28.3], [9.8, 34.8], [11.3, 37.2], [11.3, 42.4], [-1.4, 42.6], [-5.2, 46.2], [-8.2, 46.2], [-11.4, 41.6], [-30, 41.6], [-32.6, 40]]),
          can({ id: 'modem_power', t: 1.3, pits: [[-6.8, 4.2], [6.4, -4.4]] }, [[12.9, 34.6], [15, 32.6], [28.6, 32.3], [28.6, 40.4], [26.2, 42.6], [12.9, 42.4]]), { id: 'charge', x: 12.2, y: 30.9, w: 3.6, h: 5.8, t: 1.2, pits: [[-0.5, 2]] },
          can({ id: 'front_end', t: 1.3, pits: [[-2.9, 3.9]] }, [[15.3, 22.8], [16.8, 20.6], [21.4, 20.6], [23.4, 22.6], [22, 26], [22, 31], [15.3, 31]]), can({ id: 'front_end2', t: 1.25, pits: [[-1.6, 1.4], [0.4, 1.4], [-1.6, -0.4], [0.4, -0.4]] }, [[22.9, 26.2], [29.8, 26], [29.8, 23], [34.7, 23], [34.7, 33.4], [30, 33.4], [30, 31], [22.9, 31]]),
          can({ id: 'sound', t: 1.2, pits: [[1.6, 2.6]], tape: [-1, 1.2, 4, 1.6, 'foil_slate'] }, [[27.2, 50.4], [28.4, 47.8], [34.3, 47.8], [34.3, 53.4], [32.8, 55.5], [27.2, 55.5]]), { id: 'radio_front', x: 11.9, y: 65.7, w: 4.8, h: 2.7, t: 1.05 }, can({ id: 'foot', t: 1.35 }, [[13, 22.4], [14.8, 22.4], [14.8, 27.4], [11.2, 27.4], [11.2, 25]]),
        ],
      },
      inner: { // screen side: processor and storage lie side by side under one big shield that can be lifted off with hot air
        density: 0.76,
        chips: [
          { id: 'processor', x: -11.4, y: 34.7, w: 14.4, h: 14.4, t: 0.4, print: 'CRUNCH G4' }, { id: 'ram', slot: 'ram', x: -11.4, y: 34.7, w: 13.8, h: 13.4, t: 0.45, lift: 0.42 }, { id: 'storage', slot: 'storage', x: 3.5, y: 36, w: 12.4, h: 10.8, t: 0.9 }, chip('cpu_power', 3.1, 26.5, 4.6, 4, 'PM946'), chip('cpu_power2', -16, 24.2, 4.4, 4.6, 'PM616', 0.55), chip('codec', -28, 29.2, 3.8, 3.6, 'DSP843', 0.6), chip('guard', -18, 44, 3.2, 3.2, 'MGS742', 0.55), chip('usb_power', -23.2, 23.2, 3.4, 2.4, 'PM946', 0.55), chip('lamp2', 5.6, 45.8, 1.9, 1.7, 'PM616', 0.5),
          chip('modem', 16.7, 37.2, 8.6, 7.8, 'GAB 5G-4', 0.75), chip('radio', 18.4, 27, 7.4, 7.8, 'TRX546', 0.7), chip('radio_power', 20, 20, 1.4, 2, 'PM616', 0.5), chip('front_end', 28.9, 33.2, 6, 6, 'FEM5844', 0.7), chip('front_end2', 27.7, 25.1, 6.4, 6.6, 'FEM8245', 0.7), chip('front_end3', 28, 40.9, 4.2, 3, 'FEM8245', 0.6), chip('wifi', 18.3, 69.2, 7, 7.6, 'WAVY W6E+', 0.7), chip('wifi_amp', 24.2, 71, 1.5, 2, 'PM946', 0.5),
          chip('uwb', 28.4, 70.6, 2.2, 2.2, 'WPR5936', 0.6), chip('near', 30.4, 66.8, 1.6, 1.6, 'NFC210', 0.5), chip('touch', -24.6, 42.4, 1.4, 1.4, 'PM616', 0.5), tin('sand', 28.8, 57.8, 1.8, 1.7, 0.8), tin('inductor', 11.9, 70.2, 2.8, 2.8, 1), { id: 'near_light', x: 9.2, y: 66.6, w: 5.8, h: 2.6, t: 1.1, finish: 'sensor_window', dot: false }, { id: 'near_hood', x: 6, y: 66.6, w: 0.4, h: 2.6, t: 1.3, finish: 'port_insert', dot: false, balls: false },
          ...[26.6, 25.2, 23.8, 22.4].map((y, i) => gold(`key_spring${i}`, -32.2, y, 2.4, 0.9, 1)), gold('spring0', 29.8, 73.6, 1.2, 1.8), gold('spring1', 33.9, 66, 0.8, 3.2), gold('spring2', 29.8, 62.6, 2.2, 1), gold('spring3', 33.9, 51.6, 0.8, 3.2), gold('spring4', 34.2, 39.4, 0.8, 2.8), gold('spring5', -33.4, 43.2, 1, 2), gold('coax0', -24.6, 45.4, 1.4, 1.4, 0.7), { id: 'foam', x: 33.6, y: 45, w: 1.8, h: 3, t: 1.2, finish: 'sticker_black', dot: false, balls: false }, { id: 'code', x: 28.8, y: 45.8, w: 2.6, h: 2.6, t: 0.06, finish: 'phone_copper', dot: false, balls: false },
        ],
        coils: [[-22, 37.4], [-9.8, 23.9], [-7.4, 24.3], [-5.4, 24.3], [2.6, 43], [8.4, 43.2], [-23.6, 30], [-22, 30], [-23.6, 27.6], [-22, 27.6]].map(([x, y]) => ({ x, y, w: 1.3, h: 1.6, t: 0.72 })),
        cans: [
          can({ id: 'shield', slot: 'board_shield', t: 1.3, tape: [-1.4, 0, 21, 16, 'sticker_black', 0.05], pad: [-0.6, 0, 14.4, 13, 'foil_slate', 0.12], pits: [[-17, 10.4]] }, [[-33.2, 28], [-30.4, 27], [-30.4, 23.6], [-26.4, 21], [2, 21], [3.2, 22.3], [11.5, 22.3], [11.5, 32.2], [10.3, 33.6], [10.3, 42.4], [9.4, 48], [1.8, 48], [0.2, 45], [-3, 42.9], [-11.6, 42.9], [-15.2, 46], [-20.6, 46], [-21.8, 44.4], [-21.8, 41], [-26.6, 41], [-27.8, 39.6], [-27.8, 34], [-29, 32.4], [-33.2, 32]], true),
          can({ id: 'modem', t: 1.25, tape: [-3.6, 2.2, 4, 4, 'sticker_black'], pits: [[4.8, 3.8]] }, [[11.2, 33.2], [23.4, 33.2], [23.4, 38], [22.2, 39.4], [22.2, 42.6], [11.2, 42.6]], true), can({ id: 'radio', t: 1.25, pits: [[4.6, 5.6], [4.6, 4.2]] }, [[12.3, 22.4], [15.6, 22], [16.4, 18.5], [23.5, 18.5], [23.5, 32], [12.3, 32]], true),
          can({ id: 'front_end', t: 1.25, tape: [0.4, 0.4, 7, 14, 'sticker_black'], pits: [[1.6, -8.4]] }, [[24.3, 19.4], [29.2, 19.2], [33.3, 23.4], [33.3, 31.2], [32.2, 33], [32.2, 38.2], [25.2, 38.2], [24.3, 35]], true), { id: 'front_end3', x: 27.6, y: 41, w: 7.8, h: 4.4, t: 1.15, tape: [0, 0, 4, 3, 'sticker_black'], pits: [[-3, -1.4]] },
          { id: 'arm', x: 29.4, y: 54.4, w: 4.6, h: 11.4, t: 1.15, tape: [0, 2.6, 4, 5, 'phone_copper'] }, can({ id: 'wifi', t: 1.2, tape: [2.6, 0.2, 6.6, 8.4, 'phone_copper'], pits: [[-5.4, 3.6]] }, [[13.6, 64.6], [21.8, 64.6], [22.8, 67.6], [25.8, 69], [25.8, 73.4], [13.8, 73.4], [13.8, 68]], true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-19.5, 22.6, 6, 0.3], [31.4, 40.6, 0.8, 0.6], [10.6, 23.6, 0.8, 1]], short: { side: 'front', x: 10.6, y: 24.4 }, scrape: [-6, 22, 6, 9],
  },
};
