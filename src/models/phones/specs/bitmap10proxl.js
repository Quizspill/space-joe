// Askalot Bitmap 10 Pro XL (names.companies.askalot.devices.bitmap10proxl): outside of the Bitmap 9 Pro XL with the coil on the back glass; a very long shield under one steel plate, a straight wide cable beside a copper heat plate, and one steel plate over the whole lower end.
// The side seen from behind, both big plates and the floor under the battery are measured from flattened photos; the hidden side of the main board is our own layout. Views and signs as in bitmap9.js. Millimetres.
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
import { spec as nine } from './bitmap9proxl.js';
import { spec as base } from './bitmap10pro.js';

const F = 2.74, top = 0.35, B = base.inside, N = nine.inside; // F = height of the narrow cable over the battery
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const arc = (x, y, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [x + r * Math.cos(t), y + r * Math.sin(t)]; });
const lid = ['back_glass'], open = [...lid, 'coil_cover'], wire = [...open, 'board_cover'], low = [...lid, 'lower_cover'], head = [...wire, 'camera_cover'], ends = [...wire, 'lower_cover', 'antenna_cable'];
const { middle_cover, ...parts } = B.order.parts, lens = B.screen; // this model has no middle_cover

export const spec = {
  ...nine, id: 'bitmap10proxl', colours: base.colours,
  back: { material: 'phone_bitmap10proxl_back', curve: 0.8 }, screenMaterial: 'phone_bitmap10proxl_screen', batteryMaterial: 'phone_bitmap10proxl_battery', boardMaterial: 'phone_bitmap10proxl_board',
  variants: base.variants.filter((v) => v.gb > 128), // sold from 256 GB up
  sides: {
    ...nine.sides, sim: undefined, bands: { ...nine.sides.bands, bottom: [8.6] },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 10.4, x: [-17.4, 17.4] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [22] }],
  },

  inside: {
    ...B,
    plateHoles: [[0, 72, 9.4, 11.4], [-25.3, 57, 16.6, 18], [20, -63.2, 14, 5]],
    floor: [['phone_copper', [[-23, -45.8], [8.2, -45.8], [8.2, -6.6], [5.4, -6.6], [5.4, -1.2], [8.2, -1.2], [8.2, 15.4], [-23, 15.4], [-23, -1.4], [-20.2, -1.4], [-20.2, -6.6], [-23, -6.6]]], ['graphite_sheet', [[-16, 26], [-2, 26], [-2, 40], [-16, 40]]], ['sticker_black', [[2, 27], [30, 27], [30, 40], [2, 40]]]],
    flash: N.flash, frontCamera: N.frontCamera, buttonStrips: N.buttonStrips,
    battery: {
      ...B.battery, outline: [[-33.9, -59.3], [34.7, -59.3], [34.7, 16.4], [-33.9, 16.4]], guard: [-8, 16.8, 0, 32], tape: [],
      sheets: [
        ['battery_black', [[-33.4, 13.4], [11.8, 13.4], [11.8, 16], [-33.4, 16]]], ['phone_adhesive', [[-33.6, -57], [34.4, -57], [34.4, 1], [28.8, 1], [26.8, -1], [26.8, -19.4], [22.4, -23.8], [-20.8, -23.8], [-25.2, -19.4], [-25.2, -1.6], [-27.2, 0.4], [-33.6, 0.4]]],
        ['strip_white', [[-33.5, -56.8], [-30.4, -56.8], [-30.4, 0.3], [-33.5, 0.3]]], ['strip_white', [[32, -56.8], [34.5, -56.8], [34.5, 1.4], [32, 1.4]]], ['graphite_sheet', [...arc(-1.4, -48.2, 4.3, 180, 360, 10), ...arc(-1.4, -33.6, 4.3, 0, 180, 10)]],
        ['tape_mint', [[-33.5, -57.4], ...arc(-20.6, -42.3, 15.1, -90, 90, 14), [-33.5, -27.2]]], // round green pull tab; the label ends 2.6 mm higher than on the real cell so our bin sign is not cut: the sleeve under the cell comes off with it
      ],
    },
    cameras: N.cameras,
    cameraPlate: [{ // light metal holder around all three, with ears for the screws of the board cover and a black peg
      square: true, z: 2.25, material: 'alu_inner', field: [-16.45, 53, 1.3, 6],
      outline: [[-34.4, 47.2], [-32.3, 46.4], [-32.3, 41.8], [-28, 41.8], [-27.8, 46.8], [-15.2, 46.8], [-13.6, 48.9], [-7.6, 48.9], [-6.8, 45.2], [-5.2, 44.2], [0.8, 44.6], [1.8, 46.4], [2.4, 48.9], [21.8, 48.9], [22.5, 44.2], [26.9, 44.2], [27.4, 48], [29.2, 49.4], [29.2, 65.4], [21, 65.4], [19.4, 66.4], [-13.2, 66.4], [-14.8, 67.2], [-34.4, 67.2]],
      marks: [['foam_tape', -17.4, 50.6, 2, 3.2, 0.35], ['port_insert', -14, 50.8, 2, 3, 0.3], ['foil_slate', -14.2, 64.6, 1.8, 3.4, 0.3], ['nickel_can', -0.3, 46.7, 2.4, 2.4, 0.2], ['port_insert', -0.3, 46.7, 2, 2, 0.3], ['foil_slate', 4, 65.6, 6, 0.8, 0.12], ['foil_slate', 22, 64.6, 4, 0.7, 0.12], ['port_insert', 28.6, 57, 0.6, 9, 0.12]],
    }],
    waves: N.waves,
    speakers: [
      { ...B.speakers[0], outline: [[-6.2, 67.8], [-6.2, 78.4], [-20, 78.4], [-20, 67.8]], mouth: N.speakers[0].mouth, deep: N.speakers[0].deep, contacts: [[-18.8, 69.8]], boxes: [['speaker_mesh', -9.2, 71.6, 3.6, 3.6, 2.19, 2.27], ['coil_label', -14, 73.8, 4.8, 4.8, 2.19, 2.22], ['strip_white', -13.8, 77.4, 6, 1, 2.19, 2.21], ['nickel_can', -7.6, 75, 1.6, 1.6, 2.19, 2.3]] },
      { slot: 'loudspeaker', outline: [[-30, -78.2], [-9.2, -78.2], [-9.2, -72.2], [-7.8, -70.2], [-7.8, -66.2], [-10.4, -64.2], [-28.6, -64.2], [-30, -65.6]], z: [0.9, 2.1], window: [-19.5, -71, 5, 5, ''], mouth: [-17.4, -78.7, 10.8, 1.2], deep: [[-19.8, -71.2, 19.4, 12.6, -2.6]], contacts: [[-10, -67.4]], boxes: [['foam_tape', -19.5, -71.2, 19.2, 12.4, 2.09, 2.13], ['port_insert', -9, -68.4, 1, 2.6, 2.09, 2.16]] }, // black box, foam on top, no steel of its own
    ],
    motor: { ...B.motor, x: 22.5, y: -71, w: 15, h: 7.6 },
    portFlex: {
      ...B.portFlex,
      sockets: [{ joint: 'port_low', x: 18.6, y: -64.6, n: 60, z: 0.05 }, { joint: 'antenna_low', x: 6.9, y: -67, n: 10, z: 0.05 }, { joint: 'screen', side: 'under', x: 20, y: -63.4, n: 40, z: -0.5 }],
      board: {
        ...B.portFlex.board, seed: 217, holes: [[-32.2, -69.1, 0.95], [-30.3, -62.1, 0.7], [1.1, -62.2, 0.8], [29.8, -63.2, 0.95], [32.2, -69.6, 0.95], [7, -73.1, 0.75], [-7, -73.1, 0.75]].map(([x, y, r]) => ({ x, y, r })),
        outline: [[-34.6, -61.4], [-34.6, -70.6], [-32.8, -74.4], [-30.6, -74.4], [-30.6, -63.8], [-10.2, -63.8], [-7.3, -66], [-7.3, -70.4], [-8.7, -72.4], [-8.7, -78.2], [-5.3, -78.2], [-5.3, -72.1], [5.3, -72.1], [5.3, -78.2], [9, -78.2], [10.2, -76.4], [14.3, -76.2], [14.3, -66.8], [30.4, -66.8], [30.4, -74], [32, -74], [34.8, -70.6], [34.8, -66.8], [31.8, -65], [31.8, -60.8], [10, -60.6], [-33.6, -60.3]],
        faces: {
          front: {
            density: 0.76, keep: [[-34.4, -61.6, -31.8, -60.4], [3.8, -65.2, 9.8, -60.6]],
            chips: [
              gold('mic', 12.9, -74.6, 2.6, 3.4), chip('mic_amp', 9.9, -75, 1.5, 1.9, 'PM946', 0.5), chip('usb_guard', -7.7, -75.6, 1.3, 1.4, 'PM616', 0.5), chip('edge', -32.2, -65.2, 1.7, 2.3, 'PM616', 0.5), chip('sense', 0.4, -70.7, 1.6, 1.2, 'PM616', 0.5), { id: 'code', x: 12.6, y: -68.4, w: 1.9, h: 1.9, t: 0.06, finish: 'phone_copper', dot: false, balls: false },
              { id: 'foam', x: 6.8, y: -62.8, w: 5.4, h: 3.8, t: 0.5, finish: 'sticker_black', dot: false, balls: false }, { id: 'foam2', x: 17.6, y: -61.8, w: 14.4, h: 1.2, t: 0.5, finish: 'sticker_black', dot: false, balls: false }, gold('spring0', -7.1, -77.4, 1.9, 1, 1), gold('spring1', 7.1, -77.4, 1.9, 1, 1), tin('tab0', -28, -62.1, 2.6, 2, 0.8), tin('cap', 2.4, -70.4, 1.8, 1.3, 0.8), ...[[3.8, -66.4], [5, -69.3], [8.2, -69.3]].map(([x, y], i) => ({ ...gold(`pad${i}`, x, y, i ? 1.6 : 0.5, i ? 0.4 : 1.6, 0.06), balls: false })),
            ],
            coils: [{ x: 10.5, y: -67, w: 1.1, h: 0.7 }, { x: 10.5, y: -68.2, w: 1.1, h: 0.7 }, { x: 10.5, y: -69.4, w: 1.1, h: 0.7 }, { x: 12.4, y: -70.6, w: 0.6, h: 1.1 }],
            cans: [can({ id: 'fin', t: 1.2, pits: [[-3.6, 3], [2.4, 0.8]] }, [[-6.8, -71.6], [-3.2, -71.6], [-3.2, -67.9], [1.6, -67.9], [2.3, -67], [2.3, -65.9], [-5.8, -63.2], [-6.8, -63.6]])],
          },
          inner: { density: 0.6, chips: [chip('charge_guard', 0, -66.4, 4.4, 4, 'AMP537', 0.6), chip('screen_power', 25.8, -61.8, 1.6, 1.4, 'PM616', 0.5), gold('spring7', -33.4, -66.4, 1.1, 2.2, 0.8)], cans: [can({ id: 'guard', t: 1.1, pits: [[-4, 2]] }, [[-6.4, -70.4], [5.4, -70.4], [6.6, -68.4], [6.6, -64], [-6.4, -64]], true)] },
        },
      },
    },
    leads: [
      { // the wide main cable runs straight down the floor beside the copper plate
        slot: 'port_cable', w: 14, marks: [], pts: [[17.9, 17.2, -2.46], [17.9, 15.4, -2.56], [17.9, 13, -2.56]],
        sheets: [[-2.56, [[9.8, 16.4], [9.8, -48.6], [11, -51.6], [11, -57.6], [25.8, -57.6], [25.8, -50.6], [24.4, -46], [24.4, 16.4]]]],
      },
      { // the narrow second cable: Y-shaped, one leg to the port board, one to a small foot board
        slot: 'antenna_cable', w: 5, marks: [], pts: [[28.4, 19.6, 1.7], [28.4, 18, 2.3], [28.3, 15.6, F], [27.8, 11, F], [26.6, 5, F], [26, -1, F], [26, -22, F], [25.4, -30, F], [22.8, -37, F], [18.6, -43.8, F], [13, -50.6, F], [9.2, -55, F], [7.4, -58.4, 2.6]],
        branches: [[4.8, [[20.2, -41.6, F], [22.4, -46.4, F], [24.8, -51.4, F], [27, -56, F], [28.4, -59.4, 2.5], [29.2, -61.4, 2.1]]]], sheets: [[2.05, [[27, -65.2], [31.6, -65.4], [35.2, -64.8], [35.2, -61.4], [31.4, -60.6], [26.8, -60.6]]]],
      },
    ],
    cables: [
      { joint: 'port', from: 'port_cable', w: 14, pts: [[17.9, 17.4, -2.45], [17.9, 18.4, -1.7], [17.9, 18.9, -0.3], [17.9, 19.4, 1], [17.9, 20.6, 1.5]] }, { joint: 'port_low', from: 'port_cable', w: 13, pts: [[18.4, -57.6, -2.45], [18.4, -59, -1.8], [18.5, -59.8, -0.4], [18.5, -60.6, 1], [18.6, -62.6, 1.3]] },
      { joint: 'antenna', from: 'antenna_cable', w: 5, pts: [[28.4, 19.8, 1.65], [28.4, 21.4, 1.5]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4.6, pts: [[7.4, -58.6, 2.55], [7.1, -60.6, 2], [6.9, -63, 1.6], [6.9, -65.2, 1.4]] },
      { joint: 'screen', w: 8, pts: [[20, -49, -2.96], [20, -55, -2.94], [20, -59.4, -2.8], [20, -61.6, -2]] }, { joint: 'battery', w: 7.4, pts: [[-18.6, 16, 1.3], [-18.6, 18.4, 1.6], [-18.5, 20.4, 1.65], [-18.5, 22.2, 1.5]] },
      { joint: 'coil', w: 5, pts: [[-13.4, 20, 2.72], [-15.4, 27, 2.72], [-18.8, 33.4, 2.7], [-22.8, 36.6, 2.6], [-26.2, 35.4, 2.4], [-27.8, 32, 2.1], [-28, 29, 1.8], [-28, 26, 1.5]] },
      { joint: 'front_camera', w: 5, pts: [[4.3, 69.4, 1], [6, 69.4, 1.6], [9.4, 69.3, 2.4], [12.4, 68.4, 2.75], [14.8, 66.2, 2.8], [15.6, 62.8, 2.8], [15.4, 58.4, 2.8], [13.8, 55, 2.8], [11, 52.4, 2.8], [8.8, 50.2, 2.76], [7.8, 48.2, 2.5], [7.6, 46.6, 1.9], [7.6, 44.8, 1.5]] },
      { joint: 'wave_top', from: 'wave_top', w: 3, pts: [[26.4, 73, 1.5], [26.2, 71.6, 1.6], [25, 70.4, 1.6], [23, 70, 1.6], [20.6, 69.9, 1.5]] },
      { joint: 'camera_main', w: 4, material: 'flex_black', pts: [[-20.5, 50.2, 2.2], [-20.5, 48, 2.2], [-20.5, 46.2, 1.9], [-20.5, 44.8, 1.45]] }, { joint: 'camera_wide', w: 8, pts: [[-7.1, 51, -1.9], [-7.1, 48.4, -1.85], [-7.1, 46.6, -1.7]] }, { joint: 'camera_tele', w: 8.4, material: 'flex_amber', pts: [[18.2, 51, 1.6], [17.8, 48.8, 1.6], [17.2, 46.8, 1.55], [17, 44.8, 1.45]] },
    ],
    covers: [
      { slot: 'coil_cover', z: 2.2, material: 'stiffener_steel', outline: [[-34, 18], [-30.4, 18], [-28.4, 20.4], [-12.6, 20.4], [-11.8, 19.3], [-6.8, 19.3], [-6.8, 27.4], [-33.2, 27.4], [-33.2, 22], [-34, 21]], ridges: [[-21, 26.2, 22, 1.6]], boxes: [['stiffener_steel', -21, 22.6, 13, 1.4, 2.33, 2.44]] },
      { // steel plate right across the main board; the long shield shows through its windows
        slot: 'board_cover', z: 2.27, material: 'camera_steel', windows: [[7.5, 34, 9.2, 6.6], [-11.2, 41, 9.4, 1.8], [3.8, 41.1, 3.8, 1.9], [19.2, 41.2, 3.8, 1.9]],
        outline: [[-6.2, 19.3], [34.4, 19.3], [34.4, 27.4], [30, 27.4], [28, 29.4], [28, 40.6], [30, 42.6], [33.4, 42.6], [33.4, 45.6], [28.4, 45.8], [26.6, 48], [2.6, 47.6], [1.4, 44.9], [-2, 44.9], [-2.6, 48.2], [-14.4, 48], [-16, 45.6], [-32.8, 45.6], [-32.8, 41.4], [-21.2, 41.4], [-21.2, 28], [-6.2, 28]],
        boxes: [['foam_tape', 2.4, 23.4, 17, 7, 2.4, 2.64], ['camera_steel', 9.2, 45, 10, 3, 2.4, 2.48], ['foil_slate', 2.4, 45.6, 1.6, 3, 2.4, 2.52], ['camera_steel', -12, 38.4, 8.4, 2.4, 2.4, 2.46]], ridges: [],
      },
      { // one long steel plate over the whole lower end, cut out around the loudspeaker
        slot: 'lower_cover', z: 2.32, material: 'stiffener_steel', windows: [],
        outline: [[-33.8, -70.8], [-30.6, -70.8], [-30.6, -66.6], [-28, -63.8], [-10.2, -63.8], [-7.2, -66], [-7.2, -70], [-8.7, -72], [-8.7, -74.8], [30, -74.8], [30.6, -71.4], [34.2, -71.4], [34.6, -67.4], [28.8, -67], [28.4, -64.8], [35.2, -64.8], [35.2, -61.6], [12.8, -61], [12, -61.8], [3.4, -61.8], [2.4, -60.4], [-32, -60.4], [-32.2, -66.6], [-33.8, -67.4]],
        ridges: [[-18, -61.9, 18, 1.6], [20, -62.2, 13, 1.6]], boxes: [['strip_white', 11.9, -73, 2.2, 3.2, 2.46, 2.52], ['stiffener_steel', 22.4, -71, 13.6, 6.4, 2.45, 2.55]],
      },
      { slot: 'sensor_cover', z: 2.2, material: 'stiffener_steel', outline: [[-33.2, 67.6], [-25.8, 67.6], [-25.8, 77.2], [-28.6, 77.2], [-29.2, 73.6], [-30.6, 71], [-33.2, 71]], ridges: [[-27.4, 73, 1.6, 5]], boxes: [['contact_gold', -23.4, 76, 2.6, 3.2, 1.2, 2.1], ['sticker_black', -23.4, 71.6, 3.6, 4.4, 1.7, 1.96], ['nickel_can', -26.8, 69, 0.8, 1.8, 2.34, 2.42]] },
      { slot: 'camera_cover', z: 2.95, material: 'stiffener_steel', outline: [[-4.8, 67.8], [26.4, 67.8], [28.2, 69], [32.2, 69], [32.2, 72.8], [28, 72.8], [26.8, 71.9], [5, 71.9], [4.8, 77.6], [-4.8, 77.6]], boxes: [['sticker_black', 0, 73, 7.8, 8.4, 3.09, 3.15], ['sticker_black', 15.4, 69.9, 18, 3, 3.09, 3.15]], ridges: [] },
      { ...B.covers.find((c) => c.slot === 'screen_cover'), outline: [[14, -65.4], [26, -65.4], [26, -61.2], [14, -61.2]] },
    ],
    screws: [
      ...screws('coil_cover', 'coil_cover', [[-32, 19.8], [-10.3, 21.2]], 2.3, 2.35, { post: false }), ...screws('board_cover', 'board_cover', [[-30.1, 43.5], [-4.6, 46.5], [24.7, 46], [32.7, 24]], 5, 2.42, { post: false }),
      ...screws('lower_cover', 'lower_cover', [[-32.2, -69.1], [-30.3, -62.2], [1.1, -62.2], [7, -73.1], [32.2, -69.6]], 5, 2.47, { post: false }), ...screws('lower_cover', 'lower_cover', [[33.7, -63.3]], 4.1, 2.47, { post: false }), ...screws('antenna_cable', 'antenna_cable', [[29.8, -63.2]], 4.1, 2.12, { under: 0.4 }),
      ...screws('camera_cover', 'camera_cover', [[30.1, 70.9]], 5, 3.1, { post: false }), ...screws('sensor_cover', 'sensor_cover', [[-31.1, 69.2]], 5, 2.35, { post: false }), ...screws('wave_top', 'wave_top', [[28, 67.2]], 4.1, 1.4, { post: false }), ...screws('port', 'port', [[-7, -73.1]], 4.1, 0.05, { post: false }), ...screws('board', 'board', [[-28.9, 21.3]], 2.9, top, { post: false }),
    ],
    screen: {
      ...lens, sheet: N.screen.sheet, pads: N.screen.pads, sensor: N.screen.sensor, driver: { ...lens.driver, y: -62.4 }, films: [
        ['display_steel', [[-34, -76], [34, -76], [34, 76], [-34, 76]]], ['graphite_sheet', [[-28, 66], [-28, -10], [-22, -16], [-22, -34], [20, -34], [20, -2], [29, 6], [29, 66]], 0.05], ['sticker_black', [[-28, 48], [-15, 48], [-15, 64], [-28, 64]], 0.09], ['sticker_black', [[-28, -62], [28, -62], [28, -36], [-28, -36]], 0.05],
        ['flex_black', [[-23, -60], [-15, -60], [-15, -50], [-11, -46], [2, -46], [6, -48], [6, -57], [15, -57], [15, -46], [8, -38], [-15, -38], [-23, -45]], 0.09], ['strip_white', [[2, -65.6], [27, -65.6], [27, -60], [2, -60]], 0.12], ['phone_copper', [[-31, -69.6], [31, -69.6], [31, -66.8], [-31, -66.8]], 0.08], ['coil_label', [[12, 68], [18, 68], [18, 72], [12, 72]], 0.05],
      ],
    },
    order: {
      parts: {
        ...parts, coil_cover: { under: lid }, board_cover: { under: open }, sensor_cover: { under: lid }, camera_cover: { under: lid }, lower_cover: { under: lid }, antenna_cable: { under: [...wire, 'lower_cover'], bond: ['tape', 1] }, battery: { under: ends, bond: ['tape', 4] }, port_cable: { under: [...ends, 'battery'], bond: ['tape', 1] },
        wave_top: { under: [...lid, 'camera_cover'] }, front_camera: { under: head, bond: ['tape', 1] }, rear_camera: { under: [...head, 'sensor_cover', 'front_camera', 'board'] }, board: { under: [...head, 'wave_top', 'antenna_cable'] }, earpiece: { under: [...lid, 'sensor_cover', 'camera_cover'], bond: ['tape', 1] },
        loudspeaker: { under: low, bond: ['tape', 1] }, port: { under: [...low, 'loudspeaker', 'antenna_cable'] }, vibration_motor: { under: [...low, 'port'], bond: ['tape', 1] }, buttons_right: { under: [...wire, 'battery'], bond: ['tape', 1] },
      },
      joints: { port: wire, port_low: low, antenna: wire, antenna_low: low, battery: open, coil: ['coil_cover'], front_camera: head, wave_top: [...lid, 'camera_cover'], camera_main: wire, camera_wide: ['board'], camera_tele: wire, screen: ['screen_cover'] },
    },
  },

  board: {
    seed: 117, z: [top, top - 0.7],
    outline: [
      [-34.2, 17.6], [-29.4, 17.6], [-27.2, 19.6], [-15.4, 19.6], [-14.2, 18.6], [9.2, 18.6], [10.4, 20.3], [24.8, 20.3], [25.8, 17.6], [34.8, 17.6], [34.8, 70], [33.2, 72.8], [28, 76.6], [26.4, 76.6], [26.2, 74.4], [21.8, 73.8], [13.4, 73.8], [11.4, 72.4], [6.2, 71.8], [6.2, 65.7], [29.6, 65.7], [29.6, 50], [27.6, 48.2],
      [6, 48.5], [-11, 48.5], [-13, 46.9], [-27.6, 46.9], [-29.2, 47.5], [-34.8, 47.5], [-34.8, 43.4], [-34.2, 42],
    ],
    holes: [[-32, 19.8, 0.95], [-28.9, 21.3, 0.75], [-10.3, 21.2, 1], [-30.1, 43.5, 1.1], [-4.6, 46.5, 1.1], [24.7, 46, 1.1], [32.7, 24, 1.05], [28, 67.2, 0.8], [30.1, 70.9, 1.05]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'coil', x: -28, y: 24.3, n: 38 }, { joint: 'battery', x: -18.5, y: 24, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'port', x: 17.9, y: 22.6, n: 66 }, { joint: 'antenna', x: 28.4, y: 23, n: 14 }, { joint: 'front_camera', x: 7.6, y: 43.3, n: 34 }, { joint: 'camera_main', x: -20.5, y: 43.3, n: 16 }, { joint: 'camera_tele', x: 17, y: 43.3, n: 46 }, { joint: 'wave_top', x: 19.2, y: 69.9, n: 12, a: 90 },
      { joint: 'camera_wide', side: 'under', x: -7.1, y: 45.3, n: 34 },
    ],
    faces: {
      front: { // one very long shield with black film and a big round heat sheet over nearly everything
        density: 0.76, keep: [[-34, 17.8, -31, 22], [30.4, 58, 34.6, 64]],
        chips: [
          { id: 'processor', x: 8.6, y: 33.2, w: 13.4, h: 13, t: 0.4, print: 'CRUNCH G5' }, { id: 'ram', slot: 'ram', x: 8.6, y: 33.2, w: 12.8, h: 12.4, t: 0.45, lift: 0.42 }, { id: 'storage', slot: 'storage', x: -5, y: 32.6, w: 8.2, h: 10.4, t: 0.9 }, { ...chip('power', -14.6, 34.6, 6.2, 6, 'MGP113A'), slot: 'power_chip' }, chip('power2', -22.4, 34.4, 5.8, 5.6, 'MGP113A'), { ...chip('charge', -29.4, 34, 3.4, 4.8, 'PMX-G1'), slot: 'charge_chip' },
          chip('cpu_power', 17.4, 35, 2, 3.2, 'PM946', 0.5), chip('cpu_power2', 17.4, 30, 2, 2.6, 'PM616', 0.5), chip('front_end', 23.6, 33.4, 5.4, 7, 'TRX735', 0.7), chip('sound', -10, 43.6, 3.4, 2.6, 'DSP843', 0.5), chip('front_end2', 32, 33.2, 3, 4, 'FEM5844', 0.6), chip('front_end3', 31.7, 52, 2, 3.4, 'FEM8245', 0.6), chip('edge', -25.2, 21.4, 2, 2, 'PM616', 0.5), chip('amp', -7, 21.4, 1.8, 2, 'PM946', 0.5), chip('near', 32.6, 20.4, 2, 2, 'PM616', 0.5), chip('lamp', 12.6, 71, 2.2, 1.8, 'PM616', 0.5),
          tin('gyro', -14.3, 23.8, 0.9, 1.8, 0.8), tin('sand', 28.6, 18.9, 1.6, 1.3, 0.8), { id: 'code', x: 0.6, y: 45.6, w: 2, h: 2, t: 0.06, finish: 'phone_copper', dot: false, balls: false },
          gold('coax0', -25.8, 44, 1.8, 1.8, 0.7), gold('coax1', 28.6, 41.4, 1.8, 1.8, 0.7), gold('coax2', 31.4, 44.4, 1.7, 1.7, 0.7), gold('coax3', 31.1, 61.6, 1.7, 1.7, 0.7), gold('spring0', 32, 41, 1, 2.8), gold('spring1', 33.6, 67, 0.8, 2.4), gold('spring2', 9.4, 68, 1.8, 1.2),
        ],
        coils: [{ x: 25.6, y: 24, w: 0.6, h: 1.2 }, { x: 33.6, y: 72, w: 0.6, h: 0.9 }, { x: 14.4, y: 67.4, w: 1.2, h: 0.9 }, { x: 16, y: 72.4, w: 1.2, h: 0.9 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.3, pits: [[27.4, 1.6], [27.4, 0], [27.4, -1.6]], films: [
            ['sticker_black', [[-31.8, 28.4], [-12.4, 28.4], [-12, 24.8], [-9.6, 24.8], [-7.4, 27], [20.2, 27], [20.2, 40.4], [-30.8, 40], [-31.8, 39]]], ['graphite_sheet', arc(9.9, 26, 14.3, 0, 180, 24)],
            ['nickel_can', [[-17, 34.6], [-14.2, 34.6], [-14.2, 40.6], [-17, 40.6]], 0.08], ['nickel_can', [[-10.4, 34.8], [-7.6, 34.8], [-7.6, 40.6], [-10.4, 40.6]], 0.06], ['nickel_can', [[-7.4, 25.8], [-4.8, 25.8], [-4.8, 29.4], [-7.4, 29.4]], 0.04],
          ] }, [[-33, 27.4], [-14, 27.4], [-13.2, 23.8], [-9.6, 23.8], [-8.2, 25.2], [29, 25.2], [29, 37.4], [25, 40.8], [2.6, 41], [0.6, 43], [-4.4, 43.2], [-7, 46.4], [-12.8, 46.4], [-14.8, 44.2], [-17.2, 41.4], [-31.2, 41], [-33, 39.2]]),
          { id: 'bar', x: 2.4, y: 21.7, w: 14, h: 3.4, t: 1.1, tape: [0, 0, 13, 2.6, 'foil_slate', 0.06] }, { id: 'edge', x: 32, y: 32, w: 4.4, h: 11.2, t: 1.2, pits: [[0.2, 3.4], [0.2, -1.6]] },
          can({ id: 'arm', t: 1.15, pits: [[-0.7, 4]] }, [[30.4, 47], [32.6, 46.6], [32.8, 48.8], [34, 50.6], [34, 52.8], [32.8, 54.4], [32.8, 57.2], [30.4, 57.2]]),
        ],
      },
      inner: { // screen side, not measured: modem, radio, charging and sound under their own shields
        density: 0.74,
        chips: [
          chip('modem', -19.4, 34.2, 7.6, 8, 'GAB 5G-4', 0.75), chip('power3', -4.6, 33.4, 5, 5.2, 'MGP113A'), chip('modem_power', -5, 27.6, 4, 3.4, 'PM946', 0.6), chip('radio', 9.8, 35.6, 6.4, 5, 'TRX546', 0.6), chip('front_end', 24.6, 35, 5, 4.6, 'FEM5844'), chip('front_end2', 24.6, 30.8, 4.2, 2.6, 'FEM8245', 0.6), chip('front_end4', 31.8, 34, 3, 3.6, 'FEM5844', 0.6),
          chip('wifi', 18.6, 69.4, 7, 5.4, 'WAVY W6E+', 0.7), chip('near', 31.6, 56, 1.7, 1.9, 'PM616', 0.5), chip('touch', -20.6, 24.4, 2.6, 2.4, 'PM946', 0.5), tin('sand', 23.4, 43, 2.6, 2.4, 0.9), tin('sand2', 6.6, 25, 2.6, 2.4, 0.9), tin('inductor', 10.2, 69.4, 3, 2.4, 1), chip('radio_power', 13, 25, 3, 2.6, 'PM616', 0.5),
          gold('coax0', -29.6, 36.6, 1.7, 1.7, 0.7), gold('coax1', 31.6, 44.6, 1.7, 1.7, 0.7), gold('spring0', -32, 31, 0.9, 2.4), gold('spring1', 32.6, 68, 1.4, 1.8), gold('spring2', 33.6, 61, 0.8, 2.8), gold('spring3', 33.6, 51.4, 0.8, 2.8), gold('spring4', 33.4, 28.4, 0.9, 2.4), ...[[-24.6, 24], [-24.6, 25.6]].map(([x, y], i) => gold(`key_spring${i}`, x, y, 1.7, 0.9, 1)),
        ],
        coils: [[2.6, 25.4], [2.6, 28.2], [2.6, 31], [2.6, 33.8], [-12, 24.6], [-12, 27.2]].map(([x, y]) => ({ x, y, w: 1.5, h: 1.7, t: 0.72 })),
        cans: [
          can({ id: 'modem', t: 1.25, tape: [0, 0, 9.4, 9.4, 'sticker_black'], pits: [[4.6, -5]] }, [[-26, 28], [-13, 28], [-13, 41.6], [-23.4, 41.6], [-26, 39]], true), can({ id: 'power', t: 1.2, pad: [0.6, 0.4, 8, 7, 'foil_slate', 0.1], pits: [[4, 5]] }, [[-10.4, 24.6], [0.6, 24.6], [0.6, 39.4], [-8, 39.4], [-10.4, 37]], true),
          can({ id: 'radio', t: 1.2, pits: [[4.4, -4.2]] }, [[4.6, 30.6], [15.6, 30.6], [15.6, 39], [13.2, 41.4], [4.6, 41.4]], true), can({ id: 'front_end', t: 1.2, tape: [0, 1.4, 5.6, 6, 'sticker_black'], pits: [[2.8, -4.6]] }, [[20.8, 28.8], [28.6, 28.8], [28.6, 39.6], [23.2, 39.6], [20.8, 37]], true),
          can({ id: 'wifi', t: 1.2, tape: [0, 0.4, 8.6, 4, 'sticker_black'], pits: [[4.6, 2.4]] }, [[13.4, 66.3], [22.6, 66.3], [25.6, 68.6], [25.6, 72.9], [13.4, 72.9]], true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-20, 20.8, 5, 0.3], [31.8, 43, 0.5, 1.6], [24.6, 42.4, 1, 0.6]], short: { side: 'front', x: -26.4, y: 31 }, scrape: [14, 46.8, 5, 1.6],
  },
};
