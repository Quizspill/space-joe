// Askalot Bitmap 10 Pro (names.companies.askalot.devices.bitmap10pro): outside of the Bitmap 9 Pro, lower half, coil on the back glass and long narrow cable of the Bitmap 10; a main board that runs around the three cameras with its processor under a shield you can see.
// The side seen from behind and the wide cable under the battery are measured from flattened photos; the hidden side of the main board is our own layout. Views and signs as in bitmap9.js. Millimetres.
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
import { spec as nine } from './bitmap9pro.js';
import { spec as base } from './bitmap10.js';

const F = 2.74, BAR = 52, top = 0.35, B = base.inside, N = nine.inside; // F = height of the narrow cable over the battery, BAR = middle of the cameras
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const arc = (x, y, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [x + r * Math.cos(t), y + r * Math.sin(t)]; });
const lid = ['back_glass'], open = [...lid, 'coil_cover'], wire = [...open, 'board_cover'], low = [...lid, 'lower_cover'], front = [...lid, 'middle_cover'], head = [...front, 'camera_cover'], ends = [...wire, 'lower_cover', 'antenna_cable'];
const cover = (slot) => B.covers.find((c) => c.slot === slot), cable = (joint) => B.cables.find((c) => c.joint === joint);

export const spec = {
  ...nine, id: 'bitmap10pro', sides: { ...base.sides, bands: nine.sides.bands },
  back: { material: 'phone_bitmap10pro_back', curve: 0.8 }, screenMaterial: 'phone_bitmap10pro_screen', batteryMaterial: 'phone_bitmap10pro_battery', boardMaterial: 'phone_bitmap10pro_board',
  colours: Object.fromEntries(Object.entries({ // back glass, metal, aerial lines
    black: ['#34363a', '#3b3d42', '#2a2c30'], moonstone: ['#7d8794', '#8b96a4', '#6d7886'], jade: ['#d3dcbc', '#d9c795', '#bfae7e'], porcelain: ['#ece7dc', '#d9c9a6', '#c2b28f'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: '#0b0b0d', metal, band }])),

  inside: {
    ...B,
    plateHoles: [[0, 67, 9.4, 11.4], [-23.3, BAR, 16.4, 16], [19.4, -58.4, 14, 5]], floor: [['graphite_sheet', [[-16, 23], [-2, 23], [-2, 36.6], [-16, 36.6]]], ['sticker_black', [[2, 24], [30, 24], [30, 36], [2, 36]]], ['foil_slate', [[-22, 14.4], [-12.6, 14.4], [-12.6, 19.4], [-22, 19.4]]]],
    flash: N.flash,
    battery: {
      ...B.battery, outline: [[-32.2, -53.8], [32.2, -53.8], [32.2, 15.2], [-32.2, 15.2]], guard: [2, 15.8, 0, 30], tape: [],
      sheets: [
        ['battery_black', [[-26, 12], [14.4, 12], [14.4, 19.2], [-26, 19.2]]], ['phone_adhesive', [[-32, -53.4], [32, -53.4], [32, 3], [26.8, 3], [26.8, -25], [24.4, -27.4], [-24.4, -27.4], [-26.4, -25], [-26.4, 3], [-32, 3]]],
        ['strip_white', [[-31.8, -53], [-28.8, -53], [-28.8, 3], [-31.8, 3]]], ['strip_white', [[29.2, -53.4], [31.8, -53.4], [31.8, 2.6], [29.2, 2.6]]], ['graphite_sheet', [...arc(-0.7, -46.8, 4.6, 180, 360, 10), ...arc(-0.7, -34.6, 4.6, 0, 180, 10)]],
        ['tape_mint', [[-31.8, -53], ...arc(-19, -40, 13, -90, 90, 14), [-31.8, -27]]], // round green pull tab: the sleeve under the cell comes off with it
      ],
    },
    cameras: [
      N.cameras[0], { ...N.cameras[1], x: -6.8, lens: [0, 0] },
      { ...N.cameras[2], x: 14.8, w: 28.6, h: 14, fold: [-9.4, 0, 8.4, 10.6] },
    ],
    cameraPlate: [{ // light metal holder around all three, with ears for the screws of the covers and one screw of its own
      square: true, z: 2.25, material: 'alu_inner', field: [31.2, 52, 1.8, 13],
      outline: [[-32.7, 43.4], [-31, 40], [-31, 35.2], [-26, 35.2], [-26, 41], [-13.4, 41], [-12.4, 43.2], [-5, 43], [-4.6, 40], [-3.4, 38.9], [1.4, 39.2], [2.4, 40.4], [3, 43], [25, 43], [25.6, 36], [30.2, 36], [30.2, 39.6], [33, 39.6], [33, 64.6], [27.6, 64.6], [27, 62], [25.4, 60.6], [-13, 60.6], [-14.2, 61.5], [-32.7, 61.5]],
      marks: [['foam_tape', -16.2, 44.6, 2.6, 3.6, 0.35], ['port_insert', -11.6, 45.6, 2.4, 2, 0.3], ['foil_slate', -13, 58.4, 2.2, 1.8, 0.3], ['nickel_can', 0.6, 40.9, 1.9, 1.9, 0.2], ['port_insert', 0.6, 40.9, 0.9, 0.9, 0.26], ['port_insert', -15.4, 53, 1.4, 6, 0.14], ['foil_slate', -4, 59.8, 3.4, 0.9, 0.12], ['port_insert', 31.4, 40.4, 0.5, 1.2, 0.05]],
    }],
    waves: [{ slot: 'wave_top', x: 17.3, y: 70.3, w: 24, h: 3.4, z: [1.35, 2.5], flat: true, material: 'pcb_black' }],
    speakers: [
      { ...B.speakers[0], outline: [[-6.3, 62.5], [-6.3, 73.6], [-20.6, 73.6], [-20.6, 62.5]], contacts: [[-19.4, 64.6]], boxes: [['speaker_mesh', -9.3, 66, 3.6, 3.6, 2.19, 2.27], ['coil_label', -14.4, 68, 4.8, 4.8, 2.19, 2.22], ['strip_white', -14.4, 72, 6.4, 1.2, 2.19, 2.21], ['nickel_can', -7.4, 69.8, 1.4, 1.4, 2.19, 2.3]] },
      B.speakers[1],
    ],
    leads: [
      { // the wide main cable on the floor under the battery: it swings to the middle to leave room for the coil of the screen
        slot: 'port_cable', w: 10.8, marks: [], pts: [[20.4, 15.4, -2.46], [20.4, 13.4, -2.56], [20.4, 11, -2.56]],
        sheets: [[-2.56, [[13, 14.4], [12.6, 3], [11, 0.6], [5.4, -4], [3.8, -6.6], [3.6, -44], [5.2, -48], [11, -51], [12.8, -52.6], [26.4, -52.6], [26.2, -47], [23.8, -43.6], [21.2, -41.4], [20.8, -11], [23, -8], [27, -4.4], [28.2, 0], [28.2, 14.4]]]],
      },
      { ...B.leads[1], pts: [[25.2, 18.6, 1.7], [25.2, 17, 2.4], [25.4, 14.6, F], [26.4, 10, F], [27.6, 5.6, F], [28.2, 0, F], ...B.leads[1].pts.slice(7).map(([x, y, z]) => [x, y, z === 2.7 ? F : z])] },
    ],
    cables: [
      { joint: 'port', from: 'port_cable', w: 10.8, pts: [[20.4, 15.6, -2.45], [20.4, 17.6, -2.3], [20.4, 19.4, -1.75], [20.4, 20.8, -1.7]] }, { ...cable('port_low'), pts: [[18.6, -53.3, -2.4], [18.6, -54.4, -1.6], [18.7, -54.9, -0.2], [18.9, -56, 1.2], [19.2, -57.6, 1.3]] },
      { joint: 'antenna', from: 'antenna_cable', w: 5, pts: [[25.2, 18.8, 1.65], [25.2, 20.2, 1.5]] }, cable('antenna_low'), cable('screen'),
      { joint: 'battery', w: 7, pts: [[-19.8, 14.6, 1.3], [-19.8, 17.4, 1.6], [-19.9, 20, 1.65], [-20, 22.2, 1.5]] }, { joint: 'coil', w: 7, pts: [[-9.6, 11, 2.72], [-10, 17.6, 2.7], [-11, 22.4, 2.15], [-13.2, 27.2, 2.05], [-16.4, 30.4, 2.05], [-18.6, 31.2, 1.95], [-20.2, 31.3, 1.6]] },
      { joint: 'front_camera', w: 4.8, pts: [[4.3, 63.6, 1], [6, 63.6, 1.6], [9.4, 63.5, 2.4], [12.4, 62.6, 2.75], [14.8, 60.4, 2.8], [15.6, 57, 2.8], [15.4, 53, 2.8], [13.8, 49.6, 2.8], [11, 47, 2.8], [8.8, 44.8, 2.76], [7.7, 42.6, 2.5], [7.5, 41, 1.9], [7.5, 39.2, 1.5]] },
      { joint: 'wave_top', from: 'wave_top', w: 3, pts: [[26, 69, 1.5], [25.9, 67, 1.6], [25, 64.8, 1.6], [23.6, 63.4, 1.6], [22, 63, 1.5]] },
      { joint: 'camera_main', w: 3.8, material: 'flex_black', pts: [[-22.9, 44.6, 2.2], [-22.9, 42.2, 2.2], [-22.9, 40.2, 1.9], [-22.9, 38.8, 1.45]] }, { joint: 'camera_wide', w: 8, pts: [[-4.4, 46.4, -1.9], [-4.4, 43.8, -1.85], [-4.4, 42, -1.7]] }, { joint: 'camera_tele', w: 8.4, material: 'flex_amber', pts: [[20, 45.6, 1.6], [19.6, 43.2, 1.6], [19.1, 41, 1.55], [18.9, 39, 1.45]] },
    ],
    covers: [
      { slot: 'coil_cover', z: 2.5, material: 'stiffener_steel', outline: [[-30.7, 19.2], [-26.2, 19.2], [-24.4, 20.8], [-17, 20.8], [-17, 27], [-19.4, 28.8], [-19.4, 36.4], [-25.8, 36.4], [-26.2, 39.6], [-30.7, 39.6], [-30.7, 35.4], [-24.4, 35], [-24.4, 24.4], [-30.7, 24]], ridges: [[-21.8, 28.4, 1.8, 9]], boxes: [['foil_slate', -21, 23, 5.6, 2.6, 2.64, 2.72]] },
      { slot: 'board_cover', z: 2.3, material: 'stiffener_steel', outline: [[19, 19.4], [21, 18.8], [28.2, 18.8], [29, 19.4], [32.8, 19.4], [32.8, 23.6], [29, 23.6], [28.2, 24.6], [21.4, 24.6], [20.6, 23], [19, 22.6]], ridges: [[24.8, 21.6, 4.6, 3]] },
      cover('lower_cover'),
      { slot: 'middle_cover', z: 2.35, material: 'stiffener_steel', outline: [[1.5, 35.7], [24.6, 35.7], [25.6, 36.3], [30.1, 36.3], [30.1, 40.8], [25.6, 40.8], [24.6, 41.3], [1.5, 41.3]], ridges: [[7.2, 38.4, 9, 3.4], [18.6, 38.4, 9.4, 3.4]] },
      { slot: 'sensor_cover', z: 2.2, material: 'stiffener_steel', outline: [[-32.8, 61.6], [-26, 61.8], [-26, 69.6], [-26.4, 72], [-28, 72.8], [-29, 71.6], [-29, 68.6], [-30.4, 66.2], [-32.8, 65.4]], ridges: [[-27.6, 68.2, 1.6, 5]], boxes: [['sticker_black', -23.4, 67, 4, 5.4, 1.7, 1.96], ['sticker_black', -24.8, 64.6, 2.6, 2, 1.7, 1.96], ['contact_gold', -23.6, 71.4, 2.5, 3.4, 1.2, 2.1], ['nickel_can', -26.8, 64, 0.8, 2.2, 2.34, 2.42]] },
      { slot: 'camera_cover', z: 2.95, material: 'stiffener_steel', outline: [[-4.6, 61.4], [10.6, 61.4], [11.2, 61.7], [32, 61], [32, 65.2], [29.4, 67.6], [5, 67.6], [4.6, 72.8], [-4.6, 72.8]], boxes: [['sticker_black', 0, 67.4, 7.6, 9.6, 3.09, 3.15], ['sticker_black', 15.8, 64.6, 21.6, 4.6, 3.09, 3.15]], ridges: [] },
      cover('screen_cover'),
    ],
    screws: [
      ...screws('coil_cover', 'coil_cover', [[-28.4, 21.4], [-28.5, 37.4]], 5.8, 2.65, { post: false }), ...screws('board_cover', 'board_cover', [[31, 21.4]], 5.8, 2.45, { post: false }), ...screws('middle_cover', 'middle_cover', [[27.9, 38.4]], 5.7, 2.5, { post: false }), ...screws('camera_cover', 'camera_cover', [[29.7, 62.9]], 5.7, 3.1, { post: false }),
      ...screws('sensor_cover', 'sensor_cover', [[-30.9, 63.4]], 5, 2.35, { post: false }), ...screws('wave_top', 'wave_top', [[8.1, 64.7]], 4.1, 1.4, { post: false }), ...screws('rear_camera', 'rear_camera', [[-2.3, 41.1]], 5, 2.4, { post: false }), ...B.screws.filter((s) => ['lower_cover', 'loudspeaker'].includes(s.part)),
    ],
    screen: {
      ...B.screen, films: [
        ['display_steel', [[-32, -72], [32, -72], [32, 72], [-32, 72]]], ['graphite_sheet', [[-26, 62], [-26, -8], [-21, -13], [-21, -30], [18, -30], [18, 0], [27, 6], [27, 62]], 0.05], ['sticker_black', [[-27, 44], [-14, 44], [-14, 58], [-27, 58]], 0.09], ['sticker_black', [[-26, -58], [26, -58], [26, -32], [-26, -32]], 0.05],
        ['flex_black', [[-22, -56], [-14, -56], [-14, -46], [-10, -42], [2, -42], [6, -44], [6, -53], [14, -53], [14, -42], [8, -34], [-14, -34], [-22, -41]], 0.09], ['strip_white', [[2, -61], [26, -61], [26, -55.6], [2, -55.6]], 0.12], ['phone_copper', [[-29, -64.8], [29, -64.8], [29, -62.2], [-29, -62.2]], 0.08], ['coil_label', [[12, 65], [18, 65], [18, 69], [12, 69]], 0.05],
      ],
    },
    order: {
      parts: {
        ...B.order.parts, coil_cover: { under: lid }, board_cover: { under: lid }, middle_cover: { under: lid }, sensor_cover: { under: lid }, camera_cover: { under: front }, antenna_cable: { under: [...wire, 'lower_cover'], bond: ['tape', 1] }, battery: { under: ends, bond: ['tape', 4] },
        port_cable: { under: [...ends, 'battery', 'board'], bond: ['tape', 1] }, wave_top: { under: [...head, 'front_camera'] }, front_camera: { under: head, bond: ['tape', 1] }, rear_camera: { under: [...open, 'middle_cover', 'camera_cover', 'sensor_cover', 'front_camera', 'board'] },
        board: { under: [...wire, 'middle_cover', 'camera_cover', 'wave_top', 'antenna_cable'] }, earpiece: { under: [...lid, 'sensor_cover', 'middle_cover', 'camera_cover'], bond: ['tape', 1] }, buttons_right: { under: [...wire, 'battery'], bond: ['tape', 1] },
      },
      joints: { port: ['board'], port_low: low, antenna: [...lid, 'board_cover'], antenna_low: low, battery: open, coil: ['coil_cover'], front_camera: head, wave_top: [...head, 'front_camera'], camera_main: open, camera_wide: ['board'], camera_tele: front, screen: ['screen_cover'] },
    },
  },

  board: {
    seed: 116, z: [top, top - 0.7],
    outline: [
      [-32.4, 15.7], [-25.4, 15.7], [-24.6, 19.5], [13.6, 19.5], [14.6, 17.2], [18.6, 17.2], [19.6, 15.7], [32.5, 15.7], [32.5, 45], [32.2, 64.4], [31.4, 68], [28, 71.8], [8.4, 71.8], [8, 67.2], [5.8, 66.8], [5.8, 60.6], [28.2, 60.6], [28.2, 43], [16, 42.6],
      [0, 42.6], [-13, 42.6], [-15.4, 40.6], [-32.9, 40.6], [-32.9, 36],
    ],
    holes: [[-28.4, 21.4, 1.1], [-28.5, 37.4, 1.1], [-2.3, 41.1, 0.95], [27.9, 38.4, 1.1], [29.7, 62.9, 1.05], [31, 21.4, 0.95], [8.1, 64.7, 0.8], [30.6, 17.6, 0.6]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'coil', x: -21.9, y: 31.3, n: 30, a: 90 }, { joint: 'battery', x: -20, y: 24, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'antenna', x: 25.2, y: 21.7, n: 14 }, { joint: 'front_camera', x: 7.5, y: 37.5, n: 34 }, { joint: 'camera_main', x: -22.9, y: 37.3, n: 16 }, { joint: 'camera_tele', x: 18.8, y: 37.5, n: 46 }, { joint: 'wave_top', x: 20.6, y: 63, n: 12, a: 90 },
      { joint: 'camera_wide', side: 'under', x: -4.4, y: 40.4, n: 34 }, { joint: 'port', side: 'under', x: 20.4, y: 22.4, n: 60 },
    ],
    faces: {
      front: {
        density: 0.76, keep: [[-32, 16, -26, 23], [28, 16, 32.4, 20]],
        chips: [
          { id: 'processor', x: -7.4, y: 27, w: 13.4, h: 12.4, t: 0.4, print: 'CRUNCH G5' }, { id: 'ram', slot: 'ram', x: -7.4, y: 27, w: 12.8, h: 11.8, t: 0.45, lift: 0.42 }, { id: 'storage', slot: 'storage', x: 5.4, y: 25, w: 6.4, h: 8.4, t: 0.9 }, chip('cpu_power', -16.2, 33.4, 2, 3.2, 'PM946', 0.5), chip('cpu_power2', -15.9, 37.1, 2, 1.8, 'PM616', 0.5),
          { ...chip('power', 17.9, 30.4, 6.2, 6, 'MGP113A'), slot: 'power_chip' }, chip('power2', 13.8, 24, 5.6, 5.6, 'MGP113A'), { ...chip('charge', -27.4, 29.6, 3, 4.6, 'PMX-G1'), slot: 'charge_chip' }, chip('sound', 8.6, 31.7, 5.4, 1.8, 'DSP843', 0.5), chip('front_end', 25.4, 30.4, 3.6, 4, 'TRX735', 0.7), chip('front_end2', 29.7, 26.6, 3.4, 3, 'FEM5844', 0.6), chip('near', 12.6, 70, 2.4, 1.8, 'PM616', 0.5),
          tin('cushion0', -19.3, 37.7, 2.2, 3, 0.9), tin('cushion1', -15.6, 23, 1.7, 2.8, 0.9), tin('cushion2', -0.6, 37.3, 2.6, 2.2, 0.9), tin('cushion3', 20.7, 22, 1.8, 2.6, 0.9), tin('radio_a', 25.8, 34.8, 2.4, 1.9, 0.7), tin('radio_b', 29.7, 34, 2, 2.6, 0.7), tin('radio_c', 24.7, 25.4, 1.9, 1.7, 0.7), tin('radio_d', 31.2, 31, 1.1, 0.9, 0.6),
          { id: 'code', x: -6.2, y: 37.7, w: 2.4, h: 2.4, t: 0.06, finish: 'phone_copper', dot: false, balls: false },
          gold('coax0', -9.1, 40.2, 1.8, 1.8, 0.7), gold('coax1', 31.4, 40.6, 1.4, 1.4, 0.7), gold('coax2', 30.4, 66.8, 1.7, 1.7, 0.7), gold('coax3', 7.6, 61.6, 1.8, 1.3, 0.7), gold('spring0', 31.3, 57, 0.8, 1.8), gold('spring1', 31.3, 49, 0.8, 1.8),
        ],
        coils: [{ x: 17.4, y: 62.6, w: 1.2, h: 0.9 }, { x: 17.4, y: 64, w: 1.2, h: 0.9 }, { x: 26.6, y: 62.4, w: 0.6, h: 1.4 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.3, tape: [0.55, -2.55, 16.2, 12.4, 'sticker_black', 0.05], pits: [[8.8, 5.2], [-8.8, 1.8]] }, [[-18.7, 29.6], [-16.8, 28.4], [-16.2, 25.4], [-13.4, 23.4], [-13.2, 20.8], [-11.6, 20.2], [1.2, 20.2], [1.2, 29.4], [2.6, 30.8], [2.6, 35.6], [-13.6, 35.6], [-14, 38.7], [-17.8, 38.7], [-18, 35.4], [-18.7, 34.4]]),
          { id: 'store', slot: 'board_shield', nr: 2, x: 5.4, y: 25, w: 7.6, h: 9.6, t: 1.25, pits: [[-2.9, 3.9], [2.9, -3.9], [1.9, 2.6]] }, { id: 'charge', x: -27.4, y: 29.6, w: 4.5, h: 10.6, t: 1.2, pits: [[1.2, 4.3], [1.2, 0.8], [1.2, -0.5]] },
          can({ id: 'sound', t: 1.15, pits: [[-3.2, 1]] }, [[4.6, 30.4], [13, 30.4], [13, 33.4], [8.4, 33.4], [7, 34.4], [4.6, 34.4]]),
          can({ id: 'power', t: 1.25, pits: [[-5.6, 1], [-5.6, -5.6], [5.6, 6.8], [-1.2, 6.6]] }, [[9.5, 20], [13.6, 20], [14.8, 18.6], [18, 18.6], [19, 20.2], [19, 23.8], [20.6, 25.6], [22.6, 25.8], [22.6, 35], [13.5, 35], [13.5, 30], [9.5, 29.7]]),
          can({ id: 'front_end', t: 1.2, tape: [2.4, -1.6, 3, 4, 'nickel_can', 0.08], pits: [[-3.3, 3.1], [-3.3, 0.9]] }, [[23.2, 27.4], [26.4, 27.2], [27.4, 24.4], [32.2, 24.4], [32.2, 29.2], [28, 29.6], [28, 33.4], [23.2, 33.4]]),
        ],
      },
      inner: { // screen side, not measured: modem, radio, charging and sound under their own shields
        density: 0.74,
        chips: [
          chip('modem', -19.4, 31.6, 7.6, 8, 'GAB 5G-4', 0.75), chip('power3', -4.6, 30.4, 5, 5.2, 'MGP113A'), chip('modem_power', -5, 24.6, 4, 3.4, 'PM946', 0.6), chip('radio', 9.8, 33.6, 6.4, 5, 'TRX546', 0.6), chip('front_end', 24.6, 32, 5, 4.6, 'FEM5844'), chip('front_end2', 24.6, 27.8, 4.2, 2.6, 'FEM8245', 0.6),
          chip('wifi', 18.8, 65.2, 7, 6.8, 'WAVY W6E+', 0.7), chip('near', 26.4, 66.4, 1.7, 1.9, 'PM616', 0.5), chip('touch', -20.6, 23, 2.6, 2.4, 'PM946', 0.5), tin('sand', 23.4, 40, 2.6, 2.4, 0.9), tin('sand2', 6.6, 24.6, 2.6, 2.4, 0.9), tin('inductor', 10.9, 69.4, 3, 2.4, 1),
          gold('coax0', -29.6, 32.6, 1.7, 1.7, 0.7), gold('coax1', 30.8, 41.6, 1.7, 1.7, 0.7), gold('spring0', -31, 28, 0.9, 2.4), gold('spring1', 28.2, 69.4, 1.8, 1.4), gold('spring2', 31, 57, 0.8, 2.8), gold('spring3', 31.2, 48.4, 0.8, 2.8), gold('spring4', 31, 26.4, 0.9, 2.4), ...[[-24, 21.6], [-24, 23.2]].map(([x, y], i) => gold(`key_spring${i}`, x, y, 1.7, 0.9, 1)),
        ],
        coils: [[2.6, 23.4], [2.6, 26.2], [2.6, 29], [2.6, 31.8]].map(([x, y]) => ({ x, y, w: 1.5, h: 1.7, t: 0.72 })),
        cans: [
          can({ id: 'modem', t: 1.25, tape: [0, 0, 9.4, 9.4, 'sticker_black'], pits: [[4.6, -5]] }, [[-26, 25.4], [-13, 25.4], [-13, 39], [-23.4, 39], [-26, 36.4]], true), can({ id: 'power', t: 1.2, pad: [0.6, 0.4, 8, 7, 'foil_slate', 0.1], pits: [[4, 5]] }, [[-10.4, 21.6], [0.6, 21.6], [0.6, 36.4], [-8, 36.4], [-10.4, 34]], true),
          can({ id: 'radio', t: 1.2, pits: [[4.4, -4.2]] }, [[4.6, 28.6], [15.6, 28.6], [15.6, 37], [13.2, 39.4], [4.6, 39.4]], true), can({ id: 'front_end', t: 1.2, tape: [0, 1.4, 5.6, 6, 'sticker_black'], pits: [[2.8, -4.6]] }, [[20.8, 25.8], [28.6, 25.8], [28.6, 36.6], [23.2, 36.6], [20.8, 34]], true),
          can({ id: 'wifi', t: 1.2, tape: [0.2, -1.3, 8.6, 4.8, 'sticker_black'], pits: [[4.6, 2.9]] }, [[14.4, 61.4], [21, 61.4], [21.2, 62.8], [22.6, 63.9], [24.8, 64], [24.8, 70], [13, 70], [13, 65.6], [14.4, 64]], true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-20, 22.4, 6, 0.3], [31.6, 38.6, 0.5, 2], [11.4, 34.6, 1, 0.6]], short: { side: 'front', x: 21.3, y: 24.2 }, scrape: [12, 41.1, 5, 1.8],
  },
};
