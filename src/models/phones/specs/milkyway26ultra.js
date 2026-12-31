// Samwich Milkyway 26 Ultra (names.companies.samwich.devices.milkyway26ultra): thinner, with an aluminium frame and much rounder corners. The three big lenses stand on a raised pill, the small ones beside it in
// the back glass. Inside, two amber battery cables (one to each side), a forked charging cable, a wide motor in the frame, every camera in its own steel housing and a new main board. Every loose part, the back of the
// upper board and the screen side of the lower one are measured from straightened photos; the two faces between the boards are taken over from the 25 Ultra.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as older } from './milkyway25ultra.js';
import { spec as small } from './milkyway26.js';
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const F = 2.36, OVER = 2.52, I = older.inside, B = older.board, X = -24.3, Y = 49.9, SMALL = -6.2, { inner, radio, under } = B.faces;
const COIL = [[29.1, 49.4], [34, 31.7], [-5.9, 39.3], [-6.8, 24]], EAR = [[-22.9, 76], [-9.9, 75.5], [7, 76.2], [5.2, 66.2], [30.2, 74.6]];
const LOWER = [[-32.9, -63.1], [9.9, -62.4], [-33.4, -74], [7.7, -76.9], [28.1, -76.7]], PORT = [[-28.5, -71.8], [-7, -70.5], [6.4, -70.6]];
const gone = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'wave_right')), put = (list, better) => list.map((c) => ({ ...c, ...better[c.id] }));
const gold = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), part = (id, x, y, w, h, print, t = 0.55) => ({ id, x, y, w, h, t, print }), steel = (o) => ({ ...o, finish: 'shield_can' }), flat = (id, x, y, w, h, t, finish) => ({ id, x, y, w, h, t, finish, dot: false, balls: false });
const coil = (w, h, t, list) => list.map(([x, y]) => ({ x, y, w, h, t })), eye = (id, x, y, w, h, lift) => ({ ...flat(id, x, y, w, h, 0.05, 'sensor_window'), lift });
const arc = (r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [r * Math.cos(t), -3.6 + r * Math.sin(t)]; }); // part of a circle around the coil's middle

export const spec = {
  ...older, id: 'milkyway26ultra', size: { w: 78.1, h: 163.6, d: 7.9 }, corner: { r: 8, ramp: 0.3 }, glassIn: 3.25,
  frame: { ...small.frame, flat: 2.5, lip: 3.45, shelf: 2.95 },
  front: { ...older.front, active: 1.9, cut: { ...older.front.cut, y: 76.3 } },
  back: { material: 'phone_milkyway26ultra_back', curve: 1.1 },
  camera: {
    x: X, y: Y, w: 21, h: 57.8, r: 10.5, ramp: 0, high: 1.6, soft: 0.6, foot: 0.4, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark', collar: 0.78,
    lenses: [
      { name: 'main', x: X, y: 0, r: 8, rise: 1 }, { name: 'ultrawide', x: X, y: 18.4, r: 8, rise: 1 }, { name: 'zoom', x: X, y: -18.4, r: 8, rise: 1 },
      { name: 'tele', x: SMALL, y: -1.4, r: 4.7, rise: 0.65, flat: true }, { name: 'laser', x: SMALL, y: 18.5, r: 4.9, rise: 0.65, flat: true, dark: true, window: [3, 5] },
    ],
    extras: { flash: { x: SMALL, y: 8.4, r: 1.9, flat: true } },
  },
  sides: { ...older.sides, buttonMaterial: small.sides.buttonMaterial, pen: { ...older.sides.pen, x: -32.4, h: 4.15 }, bands: { top: [-12], left: [-66, 66], bottom: [-25.2, 25.2], right: [-66, 66] } },
  screenMaterial: 'phone_milkyway26ultra_screen', batteryMaterial: 'phone_milkyway26ultra_battery', boardMaterial: 'phone_milkyway26ultra_board', colours: small.colours,
  variants: older.variants.map((v, i) => ({ ...v, priceTimes: [1, 1.15, 1.38][i], ...(i === 2 && { ram: { gb: 16, print: 'RIMECO LP5 16GB' } }) })),

  inside: {
    ...I, z: { plate: [-2.35, -2.11], top: 2.45 }, plateHoles: [[0, 73.6, 9.4, 10.4], [17.4, -65.8, 17, 8.4], [32.8, 55.2, 1.8, 8, 0.6]], ribs: [[-3, -59, 56, 0.7, 2.6]], waves: undefined,
    coil: {
      x: 0, y: -3.6, r: 21, bracket: {
        ...I.coil.bracket, z: 2.3, sheetZ: 2.9, filmMaterial: 'sticker_black', paperMaterial: 'contact_gold', tracks: [8.6, 18.8, 11], paper: [[17.6, 10.6], [18.6, 9.8], [21.6, 9.8], [22.6, 10.6], [22.6, 12], [21.6, 12.8], [18.6, 12.8], [17.6, 12]],
        plates: [[[-8.8, 21.4], [26.6, 21], [27, 29.4], [35.2, 29.4], [35.2, 34.2], [31.4, 34.6], [31.4, 59.4], [26.6, 59.4], [26.4, 56], [11.4, 55.6], [11.4, 57.9], [6.4, 57.9], [4.9, 56.6], [4.9, 42.2], [0.4, 40.9], [-7.6, 40.9], [-7.6, 36.2], [-5.6, 35.4], [-5.6, 27], [-8.8, 26.2]]],
        films: [[[-4, 21.6], [26.2, 21.4], [26.6, 29.6], [29.8, 30.4], [29.9, 46], [28, 47], [26.6, 49], [26.3, 56], [26.4, 66.2], [24.8, 67.6], [24.6, 71.8], [11.6, 72], [11.3, 57.4], [10.4, 55.2], [7, 54.6], [6.8, 42.4], [5.8, 40.4], [-1.4, 40.2], [-1.8, 36], [-4.6, 34.4], [-4.8, 25.6]]],
        labels: [], cuts: [],
        sheet: [[-23.4, -69.6], [-13.4, -69.6], [-13.2, -66.2], [-11.4, -64.6], [-6.4, -64.6], [-4.4, -67], [23.4, -66.6], [23.6, -60.6], [26.7, -59], [26.7, -43.6], [28, -42.2], [34.1, -42.2], [34.1, -17.5], [27.8, -17.4], [26.9, -16.2], [26.9, 3], [28.2, 4.2], [34.8, 4.4], [35.2, 27.4], [30, 27.4], [29.8, 15.8, 0.6], [27.4, 15.8, 0.6], [27.2, 20.4], [-12, 20.6], [-23.9, 9.4], [-23.9, -60]],
        sheetHoles: [ // over a screw of the lower cover, then four windows through which the coil shows
          [9.9, -62.4, 2.7], [[-5, 3.8], ...arc(18.6, 106, 156, 6)], [[0.8, 3.8], ...arc(18.6, 24, 86, 7)],
          [...arc(18.6, 168, 268, 10), ...arc(9, 266, 168, 7)], [...arc(18.6, 282, 372, 9), ...arc(9, 366, 288, 6)],
        ],
        dots: [ // darker fields pressed into the sheet below the coil
          [[-19.2, -38.6], [-0.2, -38.6], [-0.2, -27.1], [-6, -26.3], [-12, -23.8], [-19.2, -17.6]], [[3.8, -38.4], [22.8, -38.4], [22.8, -12], [17, -19.8], [10, -24.9], [3.8, -26.8]], [[-19.2, -56.6], [22.8, -56.6], [22.8, -42.6], [-19.2, -42.6]],
        ],
      },
    },
    lid: { ...I.lid, films: [[14, 60, 32, 24, 2], [1, -14, 60, 68, 3], [0, -67, 60, 18, 2]] },
    battery: { ...I.battery, outline: [[-34.5, -58], [29.2, -58], [29.2, 19.8], [-34.5, 19.8]], z: [-2.1, 2.29], belly: [-2, -19], guard: [-2.6, 20.3, 0, 46] },
    cameras: [
      { ...I.cameras[0], x: -24.4, y: 49, w: 18.4, h: 18.4, lensR: 7.3, z: [-2.15, 1.95] }, { ...I.cameras[1], x: -24.6, y: 67.8, w: 11.8, h: 12, lensR: 4.8, z: [-1.95, 1.6] },
      { ...I.cameras[2], x: -20.8, y: 30.8, w: 22.2, h: 14.6, fold: [-3.5, 0.7, 11.4, 11.4], z: [-2.1, 1.85] }, { ...I.cameras[3], x: -6.6, y: 48.4, w: 10.6, h: 10.6, z: [-2.05, 1.6] },
    ],
    cameraPlate: [ // one steel housing for each camera
      { square: true, z: 2.05, outline: [[-35.4, 39.5], [-14.2, 39.5], [-14.2, 58.4, 1], [-17.4, 60.4, 1], [-31.4, 60.4, 0.6], [-31.4, 64, 1], [-35.4, 64, 1]], field: [-23.6, 59.4, 8, 0.6] },
      { square: true, z: 2.05, outline: [[-31.1, 60.8, 1], [-17.8, 60.8, 1], [-17.8, 75.2, 1], [-31.1, 75.2, 1]], field: [-24.6, 74.6, 6, 0.3] },
      { square: true, z: 2.05, outline: [[-8.7, 36.8, 1.2], [-2.4, 36.8, 1.2], [-2.4, 42, 0.6], [-0.4, 42.2, 0.6], [-0.4, 54.6, 1], [-12.8, 54.6, 1], [-12.8, 42.2, 0.6], [-8.7, 41.6, 0.6]], field: [-5.6, 42.2, 4, 0.4] },
      { square: true, z: 2.05, outline: [[-32.6, 22], [-9, 22, 1], [-9, 39.1, 1], [-35.4, 39.1], [-35.4, 34.4], [-32.6, 33.6]], field: [-21, 38.7, 5, 0.3] },
    ],
    frontCamera: { ...I.frontCamera, y: 73.6, z: [-1.8], modules: [{ ...I.frontCamera.modules[0], y: 76.3, z: 1.7 }] },
    speakers: [
      { // the whole upper cover, open over the laser and the lamp, with a small blue window; its right arm shares a screw with the coil's steel
        ...I.speakers[0], z: [1.72, 2.28], outline: [[-1, 60, 0.8], [0.2, 58.6, 0.8], [15.8, 57.8, 0.8], [15.9, 61, 0.8], [26.4, 61, 0.8], [26.4, 46.7, 1], [32.4, 46.7, 1], [33, 62.4, 0.8], [34.4, 63.4, 0.8], [34.3, 71.9, 1], [32.6, 73.4, 0.6], [32.5, 76.6, 1], [27.4, 77.9, 1], [16.6, 78, 0.8], [16.4, 76, 0.6], [9.2, 76, 0.8], [7.6, 78.5, 1], [-12.2, 78.5, 0.8], [-12.6, 77, 0.4], [-16.4, 77, 0.4], [-16.8, 78.7, 0.8], [-27.4, 78.7, 1], [-27.4, 76.4, 0.8], [-25, 76, 0.6], [-24.6, 74, 0.8], [-19, 73.8, 1], [-17.4, 72.4, 0.8], [-3.6, 71.8, 1], [-3.4, 66.6, 0.8], [1, 66.4, 0.6], [1, 63, 0.8], [-1, 62, 0.8]],
        mouth: [21.6, 78.3, 6, 0.8], window: [26.2, 69.4, 2.8, 4, 'sticker_black'], deep: [[18.4, 69, 19, 11, -1.95]], label: [2.6, 62.6, 4, 4], through: [[29.1, 49.4, 2.6, 2.4], [8.2, 60.4, 1.6, 1.4]],
        steel: { plates: [[[7.4, 61.9], [29.6, 61.9], [30.7, 63.2], [30.6, 72], [27.8, 73], [24, 73.5], [19, 73.6], [7.4, 73], [7.2, 68.6], [8.2, 66.4], [7.4, 64.2]]], holes: [[26.2, 69.4, 4, 5], [20.8, 69.2, 1.6, 3], [12.8, 69, 1.2, 1.2]] },
        boxes: [['paper_blue', 4.8, 71.7, 1.4, 1.8, 2.26, 2.31], ['stiffener_steel', 20.8, 69.2, 1.3, 2.6, 2.1, 2.24]],
        aerials: { boxes: [[33.6, 68, 0.6, 5], [-6, 74.4, 6, 0.4]], rings: [[-19.2, 76.4], [-1.4, 75.2], [31.2, 60.4]], polys: [] },
      },
      { // the whole lower cover: speaker box at the right under one stepped steel plate that runs to the left over the port board's plugs
        ...I.speakers[1], z: [1.82, 2.46], outline: [[-35.4, -75, 1], [-33, -76.2, 1], [-22.9, -76.2, 0.8], [-22.4, -77.8, 0.8], [-7, -77.8, 0.8], [-6.4, -76.4, 0.8], [4.9, -76.4, 0.8], [5.2, -78.8, 0.8], [30, -78.8, 1], [30, -62.4, 1], [27.4, -60.9, 1], [13, -59.9, 1], [6.8, -59.9, 1], [5.6, -60.7, 0.8], [-34.8, -61.2, 1]],
        mouth: [17.6, -79.2, 11, 0.8], label: [-21.4, -71.8, 4, 3], contacts: [[-31.8, -67.4]], window: [18, -70, 13, 7, null], deep: [[18, -71.6, 14, 7.6, -1.95]],
        steel: { plates: [[[-4, -71.6], [0.4, -72.2], [9, -72.3], [9.3, -74.6], [10.6, -76], [25.6, -76], [27.7, -74.2], [27.8, -65], [26.2, -64.8], [26, -62], [12.8, -61.8], [12.4, -64.4], [11, -65.4], [8.8, -65.4], [7.4, -64.4], [7, -62.8], [-3.4, -62.8], [-4, -66.8]]], holes: [[14.6, -70.2, 2.4, 5.2], [21.4, -70.2, 2.4, 5.2]] },
        boxes: [['stiffener_steel', 14.6, -70.2, 2, 4.8, 2.3, 2.42], ['stiffener_steel', 21.4, -70.2, 2, 4.8, 2.3, 2.42]],
        aerials: { boxes: [[-34.4, -68, 0.6, 5], [-14, -75, 12, 0.6]], rings: [[-33.6, -66.8], [-30.6, -73.4], [-11.6, -65]], polys: [] },
      },
    ],
    motor: { print: 'H23 M1', x: 1.9, y: -63.7, w: 13.4, h: 6.4, z: [-2.09, -0.75], face: 0.34, pads: [[-4.9, 2.4], [4.9, 2.4]] },
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: -18.7, y: -65.1, n: 46, z: 0.05 }, { joint: 'antenna_low', x: -18.9, y: -69.9, n: 16, z: 0.05 }, { joint: 'port_usb', x: -0.4, y: -70.5, n: 34, z: 0.05 }],
      board: {
        ...I.portFlex.board, seed: 128, holes: [...PORT.map((p) => [...p, 0.75]), [-8.5, -67.6, 0.8]].map(([x, y, r]) => ({ x, y, r })),
        outline: [[-34.6, -70.6], [-33.9, -71.7], [-31.9, -71.9], [-31.5, -74.6], [-30.4, -75.6], [-23.2, -75.4], [-22.4, -76.2], [-9, -76.2], [-7.4, -75.6], [6.9, -75.5], [7.7, -73.6], [9.5, -69], [8.8, -68.1], [-5.4, -68.1], [-5.2, -60.9], [-6, -60.2], [-28.8, -60.2], [-30.9, -61.6], [-31, -65.4], [-34, -65.5], [-34.6, -66.2]],
        faces: { front: { density: 0.55, keep: [[-5, -77, 5.2, -72.6], [-34.6, -72, -33, -65.4], [-28, -63.4, -12, -61]], chips: [
          { ...part('tuner', -27.5, -67.2, 3.2, 3.2, 'WPR5936'), t: 0.6 }, part('guard', -32.2, -69, 1.5, 1.5, 'AMP537'), part('motor_driver', -24.6, -73, 1.7, 1.8, 'DPS657'), part('gate', -19.4, -73.3, 2, 1.8, 'PM946'), part('switch', -15, -73.6, 1.8, 1.7, 'PM616'), part('guard2', 6, -73.1, 1.7, 1.5, 'AMP537'),
          gold('mic', -9.4, -74, 2.5, 3.2, 0.9), flat('white', -27, -64.4, 1.7, 1.1, 0.6, 'strip_white'), flat('white2', -30.4, -67.9, 0.8, 1.5, 0.6, 'strip_white'),
          ...[[-28.1, -74.8], [-21, -75.4], [-17.6, -75.4], [-14, -75.4]].map(([x, y], i) => gold(`spring${i}`, x, y, 2.6, 1.1, 1.1)), ...[[-13.9, -69], [-12, -69], [-10.5, -64.6]].map(([x, y], i) => gold(`contact${i}`, x, y, 1.1, 2.6, 0.9)),
        ], coils: coil(0.7, 1.1, 0.5, [[-26.8, -63], [-9, -62.4], [-7.6, -62.4], [-23.4, -70.4]]) } },
      },
    },
    leads: [
      { // forked: a wide leg to the port board's big plug, a second one across the motor to the plug beside the port
        slot: 'port_cable', w: 12, pts: [[12, 28.4, 2.04], [12, 25.8, 2.1], [12, 23.6, 2.2], [12, 21.6, 2.36], [12, 19.8, OVER - 0.03], [11.8, 18, OVER]],
        sheets: [[OVER, [[-24, -58.4], [-13.4, -58.4, 0.6], [-13, -54], [-11.8, -48], [-11.8, 6, 0.3], [-10.9, 6, 0.3], [-10.9, -39], [-8.8, -45], [-4.7, -51], [-4.6, -58.4, 0.6], [3.6, -58.4], [3.6, -50], [0.4, -42], [-1, -36], [-1, -6], [0.2, 0], [4, 5], [9, 9.4], [14, 13], [17.4, 17], [18, 20.6], [2, 20.6], [-5, 18.4], [-11, 15.4], [-17, 10.6], [-20.6, 5], [-22.2, -1], [-22.6, -14], [-24, -26]]]],
        marks: [[2.4, 14, 7, 7, OVER + 0.08, 'MAIN \u25b2'], [-6, -14, 4.4, 14, OVER + 0.08], [-18, -44, 7, 7, OVER + 0.08, 'SUB \u25bc']],
      },
      { slot: 'antenna_cable', w: 4.6, material: 'coil_label', pts: [[-7, 31.8, 2.4], [-8.6, 31.9, F], [-10.6, 31.8, F], [-12.8, 30.6, F], [-14.2, 28, F], [-15.4, 25.4, F], [-18, 22.4, F], [-21.6, 19.2, F], [-25, 15.6, F], [-27.2, 11.8, F], [-27.8, 7.4, F], [-27.9, 2, F], [-27.9, -50, F], [-27.9, -58.4, F]], marks: [] },
    ],
    cables: [
      { joint: 'screen', w: 12.4, pts: [[17.4, -65.6, -2.55], [17.4, -64.6, -1.6], [17.4, -63.4, 0.2], [17.4, -61.8, 1.4], [17.4, -59.2, F], [17.4, -34, F], [18.6, -25, F], [19.6, -17, F], [19.4, -8, F], [17.8, 0, F], [16, 7, F], [15, 12, F], [14.4, 16, F - 0.04], [14.4, 19.4, 2.2], [14.4, 22.1, 1.94]] },
      { joint: 'port', from: 'port_cable', w: 12, pts: [[12, 28.6, 2], [12, 29.4, 1.85]] }, { joint: 'port_low', from: 'port_cable', w: 10, pts: [[-18.7, -58.2, OVER - 0.03], [-18.7, -59.2, 1.8], [-18.7, -60.8, 1.2], [-18.7, -63.1, 1]] },
      { joint: 'port_usb', from: 'port_cable', w: 8, pts: [[-0.4, -58.2, OVER - 0.03], [-0.4, -60, 1.6], [-0.4, -63, 1], [-0.4, -68.5, 1]] },
      { joint: 'antenna', from: 'antenna_cable', w: 3.8, material: 'coil_label', pts: [[-6.8, 31.8, 2.36], [-4.9, 32.1, 1.88]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 3.6, material: 'coil_label', pts: [[-27.9, -58.2, F - 0.03], [-27.9, -59.6, 1.7], [-27.9, -62.4, 1.3], [-27.6, -66.4, 1.25], [-26, -69, 1.2], [-23.6, -69.9, 1.1], [-21.6, -69.9, 1]] },
      { joint: 'battery', w: 3, material: 'coil_label', pts: [[27.4, 17.4, 1.5], [27.2, 19.4, 1.8], [26, 22.2, 1.9], [24.6, 24.4, 1.9], [24.1, 26.4, 1.84]] }, { joint: 'battery_2', from: 'battery', w: 3, material: 'coil_label', pts: [[-16, 17.4, F - 0.04], [-10, 17.6, F - 0.04], [-4, 18, F - 0.04], [-0.4, 19.4, 2.2], [0.9, 22, 1.95], [0.9, 25.1, 1.84]] },
      { joint: 'coil', w: 3, pts: [[3.2, 46.8, 2.42], [3.2, 49.8, 2.28], [3.3, 53, 1.98]] }, { ...I.cables.find((c) => c.joint === 'digitizer'), material: 'coil_label', pts: [[32.8, 55.4, -2.6], [32.6, 55.4, -1.2], [32.3, 55.4, 0.2], [31.6, 55.4, 1.3], [30.4, 55.4, 1.75], [28.6, 55.4, 1.85]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-36.2, 22, -0.6], [-34.4, 21.2, -1.2], [-28, 20.8, -1.6], [-10, 20.8, -1.7], [-2, 21, -1.7], [1.6, 22.4, -1.7], [2.6, 24.6, -1.65]] }, { joint: 'earpiece', w: 2.8, material: 'coil_label', pts: [[30.6, 62.2, 1.8], [29, 61, 1.85], [26.8, 60, 1.85]] },
      { joint: 'front_camera', w: 4, pts: [[0.2, 69.4, 0.8], [0.9, 67, 1.5], [2.8, 64, 1.8]] },
      { joint: 'camera_main', w: 5, pts: [[-15.4, 56.6, -1.85], [-9.6, 57.8, -1.8], [-4, 58.4, -1.8]] }, { joint: 'camera_zoom', from: 'rear_camera', w: 6.6, pts: [[-9.6, 33.6, -1.9], [-6, 34.2, -1.8], [-2.6, 34.4, -1.8]] }, { joint: 'camera_tele', w: 5, pts: [[-1.6, 50.4, -1.8], [1.6, 51.4, -1.8], [4.7, 52.1, -1.8]] }, { joint: 'camera_wide', w: 4, pts: [[-19, 68, -0.7], [-17.2, 68, -0.5]] },
    ],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.45, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.5, 2.28, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.46, { under: 0.7 }),
      ...[[-33.3, 62, 4], [-33.6, 36.7, 3.5]].map(([x, y, mm]) => ({ ...I.screws.find((s) => s.id === 'board'), x, y, mm, z: 2.05 })), ...screws('port', 'port', PORT, 3.4, 0.05, { post: false, mm: 1.9 }),
    ],
    screen: { ...I.screen, z: 2.65, driver: { ...I.screen.driver, x: -17.4, y: -65.8 }, sensor: { ...I.screen.sensor, y: 75.4 } }, simReader: { ...I.simReader, y: -70.2 },
    order: { parts: gone(I.order.parts), joints: { ...gone(I.order.joints), battery_2: I.order.joints.battery, port_usb: I.order.joints.port_low } },
  },

  board: {
    ...B, seed: 127, z: [0.9, 0.55], holes: [],
    outline: [[-3.4, 21.6], [27.8, 21.3], [30, 23.2], [30, 30], [32.6, 30.2, 0.6], [33.4, 33.6, 0.6], [36.8, 33.8], [36.8, 36.4], [30.8, 36.8], [30.6, 43], [32.1, 43.8], [32.1, 46.6], [31.2, 47.4], [28, 48, 0.6], [27.8, 50.8, 0.6], [29.8, 52.8], [29.7, 57], [28.4, 58.2], [28.2, 61.3], [8.6, 61.6], [7.3, 63], [6.8, 64.6], [-2.4, 64.7], [-3, 71.8], [-4.8, 73.5], [-4.9, 77.9], [-8.2, 77.9], [-8.5, 75], [-9.2, 74], [-10.6, 74], [-11.3, 75], [-11.6, 77.9], [-18.4, 77.9], [-18.4, 74.9], [-16.5, 73.8], [-16.8, 60.6], [-15.8, 59.4], [-13, 59.2], [-12, 57], [-10.6, 55.9], [1.3, 55.4], [1.3, 42], [-1.7, 41.6], [-1.9, 37.4], [-6.6, 36.6], [-8, 35.2], [-8, 27.2], [-5, 26.6], [-4.4, 24.8]],
    stack: { z: [-0.52, -0.86], ring: [[-2.4, 22.8], [27, 23.2], [29.2, 25.6], [29.6, 44], [27.4, 48.4], [27.2, 60.6], [3.2, 60.6], [3.2, 41.6], [-0.4, 41], [-0.6, 36.4], [-6.8, 35.4], [-6.8, 27.6], [-3.4, 26.4]], outline: [[-3.2, 21.9], [27.4, 22.2], [29.8, 24.6], [30, 32.4], [32.4, 32.9], [33, 34.2], [32.6, 36.4], [30.7, 37], [30.5, 45.6], [30.8, 46.8], [28, 48.2, 0.6], [27.8, 50.8, 0.6], [28.6, 53.4], [28.1, 61.1], [8.6, 61.4], [7.2, 62.8], [6.6, 64.4], [-2.6, 64.4], [-3.4, 57.4], [-2.6, 56.5], [2.2, 56.3], [2.2, 42.6], [-1.2, 42], [-1.6, 37.8], [-6, 37], [-7.8, 35.2], [-7.8, 27.4], [-4.8, 26.6], [-4.2, 24.6]] },
    sockets: [
      { joint: 'port', x: 12, y: 30.6, n: 62 }, { joint: 'screen', x: 14.4, y: 24.5, n: 62 }, { joint: 'antenna', x: -3.3, y: 32.1, n: 20, a: 90 }, { joint: 'battery', x: 24.1, y: 28.5, n: 8, W: 2.4, pitch: 0.5 }, { joint: 'battery_2', x: 0.9, y: 27.2, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'coil', x: 3.4, y: 56, n: 20, a: 90 },
      { joint: 'digitizer', x: 22.6, y: 55.4, n: 46 }, { joint: 'earpiece', x: 24.2, y: 59.8, n: 20 }, { joint: 'front_camera', x: 3.2, y: 61.3, n: 34 }, { joint: 'camera_wide', side: 'inner', x: -13.9, y: 68, n: 34, a: 90, z: 0.55 }, { joint: 'buttons_right', side: 'under', x: 4.2, y: 26.6, n: 8 },
      { joint: 'camera_main', side: 'under', x: 1, y: 58.6, n: 40 }, { joint: 'camera_tele', side: 'under', x: 7.5, y: 52.1, n: 36, a: 90 }, { joint: 'camera_zoom', side: 'under', x: 0.9, y: 34.4, n: 42, a: 90 },
    ],
    faces: {
      front: { // back side: one stepped shield, plugs all around it, laser and lamp on the arm at the top left
        density: 0.95, keep: [[-18.4, 73, -4.8, 77.9], [31.6, 32, 36.8, 36.6], [-16.8, 59, -10, 68], [-8, 26.6, -5, 36.6]],
        chips: [
          steel(part('front_end1', 7.4, 46.2, 5.2, 6.4, 'MGW1232', 0.75)), steel(part('front_end2', 15.1, 45.2, 7.4, 6.6, 'MGU298', 0.75)), steel(part('front_end3', 21.2, 45.2, 3.2, 5, 'FEM5844', 0.75)), steel(part('front_end4', 7.7, 38.1, 7.4, 6.4, 'STC1A3', 0.75)), steel(part('front_end5', 15.4, 37, 3.4, 5.6, 'FEM8245', 0.75)), flat('filter', 24.8, 45.4, 2, 4.2, 0.75, 'aerial_print'),
          part('wifi', 9.6, 55, 6, 2.8, 'TRX546'), part('gate1', 15, 55.8, 2.4, 2.4, 'DSP843'), part('gate2', 15, 51.2, 2.6, 2.2, 'DSP843'), part('gate3', 21, 38.4, 2, 2, 'PM946'), flat('blue1', 19.8, 41, 1, 0.8, 0.5, 'paper_blue'),
          flat('light_white', 0.6, 39.6, 2.1, 2.7, 0.8, 'strip_white'), eye('light_white_eye', 0.6, 40.4, 0.6, 0.6, 0.8), flat('mic2', 28, 40, 2.2, 3, 0.8, 'shield_can'), eye('mic2_eye', 28, 40.6, 0.6, 0.6, 0.8),
          ...[8.9, 12, 14.7].map((x, i) => flat(`spring${i}`, x, 60.2, 1.1, 2.2, 0.9, 'strip_white')), gold('aerial_can', 18.4, 60.2, 2.4, 2.2), gold('aerial_can2', -3.7, 27.2, 1.2, 1.4), gold('aerial_can3', 9.1, 27, 1.7, 1.4), gold('aerial_can4', 28.6, 29.8, 0.9, 1.2),
          part('compass', 35.2, 35.1, 2, 1.8, '6AXIS'), flat('white', 31.4, 35, 0.8, 1.4, 0.6, 'strip_white'), part('power1', 27.4, 33.6, 2.3, 2, 'PM946'), flat('nut', 30, 45.2, 2.6, 2.6, 0.9, 'shield_can'), eye('nut_eye', 30, 45.2, 1.5, 1.5, 0.9), flat('white2', 24, 51.8, 1.1, 1.7, 0.6, 'strip_white'), flat('blue2', 20, 51.6, 1.5, 1.4, 0.5, 'paper_blue'), part('guard', 27, 51.9, 1.2, 1.4, 'AMP537'),
          gold('mic_can', -14, 76.2, 3.5, 2.5, 0.8), part('light', -14.2, 71, 1.7, 1.8, 'AMP537'), gold('spot', -15.8, 69.6, 0.9, 1.5, 0.6), gold('spot2', -11.2, 67, 0.8, 1.4, 0.6), { ...gold('code', -10.4, 58.9, 2.4, 2.5, 0.06), balls: false },
          { id: 'laser', x: -5.6, y: 68.6, w: 3.8, h: 6.8, t: 1.5, finish: 'shield_can', dot: false }, ...[70.4, 66.6].map((y, i) => eye(`laser_eye${i + 1}`, -5.6, y, 1.1, 1, 1.5)), { id: 'foot', x: -5.6, y: 64.1, w: 3.8, h: 1.8, t: 0.5, finish: 'port_insert', dot: false }, flat('lamp_foot', -5, 62.4, 4.4, 1.1, 0.5, 'strip_white'), flat('lamp', -5.2, 58.7, 5.8, 5.4, 1.2, 'flash_lens'),
          flat('sand', 23, 32.3, 1, 1.4, 0.6, 'strip_white'), flat('tall', 19.4, 29.8, 0.6, 3.4, 0.4, 'strip_white'),
        ],
        coils: [...coil(0.8, 1.2, 0.5, [[-1.2, 58], [-0.1, 58], [1, 57.6]]), ...coil(1, 1.7, 0.6, [[1, 32.6], [1, 30.2], [25.4, 51.4], [28.6, 53.9]])],
        cans: [can({ id: 'radio', t: 1.1, pits: [[-1, 9.6], [-1.6, 6.2], [0.7, 3.6], [-1.1, 2.6]], tape: [-8, 0.9, 2.4, 5.4, 'strip_white'] }, [[3.8, 33.1], [23.6, 33.1], [24.6, 34], [24.6, 41.6], [26.6, 43.4], [26.4, 48.3], [19.3, 48.7], [16.8, 53], [16.6, 57.5], [6.2, 57.7], [6, 51], [4.2, 48.6], [4.2, 45.4], [2.6, 43.6], [2.6, 34.4]])],
      },
      inner: { ...inner, chips: put(inner.chips, { mic: { x: -14 }, nfc: { x: -9.6 }, spring0: { x: -17.2 }, spring2: { x: 35, y: 35.1 }, gate5: { x: -10.4, y: 71.8 } }) },
      radio, // between the two boards, lower side: power supply
      under: { // screen side: processor with the memory on top, storage above it, all under one shield; three camera plugs on a strip beside it
        density: 0.9, keep: [[-7.8, 27, -4.6, 36], [2.2, 42, 4, 46]],
        chips: [
          part('processor', 21, 41.4, 15.4, 14.2, 'QUORK SD8E', 0.36), { id: 'ram', slot: 'ram', x: 21, y: 41.4, w: 13.2, h: 13.4, t: 0.42, lift: 0.36 }, { id: 'storage', slot: 'storage', x: 20.4, y: 54.4, w: 9.4, h: 10.4, t: 0.72 }, { ...part('power', 9.2, 36.2, 2.2, 2, 'PM946', 0.6), slot: 'power_chip' }, { ...part('charge', 12.2, 30, 4.4, 4.6, 'SCP77 2003'), slot: 'charge_chip' },
          part('charge2', 22.6, 29.6, 4, 4.6, 'SPM981 A2', 0.6), part('amp', 17.4, 32.2, 2, 1.8, 'AMP537'), part('gate1', 10.8, 43.4, 1.6, 2, 'PM616'), { id: 'ear_light', x: 3.2, y: 62.7, w: 5.6, h: 2, t: 1, finish: 'port_insert', dot: false }, eye('ear_light_eye', 1.8, 62.7, 1, 1, 1),
          ...[[-0.6, 23.8, 1.1, 2.4], [1.6, 23.8, 1.1, 2.4], [6, 23.9, 1.1, 2.2], [29.2, 26.6, 0.9, 2], [1, 41, 2.6, 0.9], [31.6, 34.8, 0.9, 2.2], [-4.2, 28.6, 0.8, 2.8]].map(([x, y, w, h], i) => flat(`spring${i}`, x, y, w, h, 0.8, 'strip_white')), gold('pad', -3.8, 35.2, 2.2, 1.8, 0.4),
        ],
        coils: [...coil(0.9, 1.4, 0.6, [[13.4, 57], [14.7, 57], [13.4, 54.8], [14.7, 54.8], [13.6, 52], [14.8, 52], [10.4, 40.6], [11.8, 40.6], [17, 29.4], [18.4, 29.4], [17, 27], [18.4, 27]]), ...coil(1.8, 1.2, 0.7, [[26.6, 31], [26.6, 29.2], [26.6, 27.4]])],
        cans: [can({ id: 'shield', slot: 'board_shield', t: 0.95, pits: [[-6.6, 15.6]], tape: [0, 1.4, 14, 24, 'strip_white'] }, [[9.2, 23.8], [27, 24.2], [28.2, 26], [28.4, 33], [29.4, 34.4], [29.6, 45.4], [27.2, 47.6], [26.8, 59.8], [12, 60.2], [11, 59.2], [11, 49], [10, 47.4], [5.6, 46.8], [4.6, 45.6], [4.6, 32.6], [7, 31.4], [7.8, 30], [8, 25]], true)],
      },
    },
    wetSpots: [[12, 32.8, 6, 0.3], [24.1, 30.4, 1.2, 0.5], [28, 47, 0.6, 0.8]], short: { side: 'front', x: 27.4, y: 47 }, scrape: [-14, 62.6, 80, 2.4],
  },
};
