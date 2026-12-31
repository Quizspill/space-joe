// Samwich Milkyway 26 (names.companies.samwich.devices.milkyway26): the small one of its year. Its three lenses now stand on a raised pill of glass. Inside, every lens has a housing of its own, the coil shows
// through four windows in the black heat sheet, the charging cable forks to two plugs on the port board, and a wide motor lies in the frame above the port. Every loose part is measured from straightened photos;
// the back of the main board is too. Its other three faces are taken over from the 25 and moved to fit. Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as small } from './milkyway25.js';
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const F = 2.12, X = -21.8, MID = 43.7, PITCH = 14.6, I = small.inside, B = small.board, { front, inner, radio, under } = B.faces;
const put = (list, better) => list.map((c) => ({ ...c, ...better[c.id] }));
const COIL = [[4.4, 24.1], [30.7, 32.2], [-13.8, 25.1], [-14, 34.1], [-10.9, 49], [25.2, 54.4]], EAR = [[-19.3, 69.6], [6.1, 70], [27.6, 68.3], [4.8, 60.1], [-4.4, 59.4]];
const LOWER = [[-29.9, -67.7], [-9.3, -68.3], [-12, -54.1], [7.1, -59.3], [28, -63.9], [28.7, -55.2]], PORT = [[-6.55, -62.4], [6.55, -62.4]];
const BOTTOM = [[-10.2, 23.1], [2.2, 23.1], [2.4, 25], [3.4, 26.2], [5.4, 26.2], [6.4, 25], [6.6, 23.1]];
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), plain = (id, x, y, w, h, finish, t = 0.6) => ({ id, x, y, w, h, t, finish, dot: false });
const fan = (turn) => { // window in the heat sheet: a quarter of the coil without its spokes
  const at = (r, a) => [-0.1 + r * Math.cos((a + turn) * Math.PI / 180), -5.2 + r * Math.sin((a + turn) * Math.PI / 180)];
  return [...Array.from({ length: 13 }, (_, i) => at(18.8, 84 + i * 6)), ...[147, 137, 127, 116, 106, 96].map((a) => at(7.8, a))];
};

export const spec = {
  ...small, id: 'milkyway26', size: { w: 71.7, h: 149.6, d: 7.2 }, corner: { r: 8.6, ramp: 0.35 },
  front: { ...small.front, cut: { ...small.front.cut, y: 69.4 } },
  back: { material: 'phone_milkyway26_back', curve: 1.2 },
  camera: {
    x: X, y: MID, w: 17.6, h: 46.2, r: 8.8, ramp: 0, high: 1.5, soft: 0.6, foot: 0.4, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark', collar: 0.78,
    lenses: [{ name: 'main', x: X, y: 0, r: 6.6, rise: 1 }, { name: 'ultrawide', x: X, y: PITCH, r: 6.6, rise: 1 }, { name: 'tele', x: X, y: -PITCH, r: 6.6, rise: 1 }],
    extras: { flash: { x: -6, y: 7.5, r: 2, flat: true } },
  },
  sides: {
    ...small.sides, buttons: [{ name: 'button_volume', side: 'right', y: 39, len: 19.6, w: 2 }, { name: 'button_power', side: 'right', y: 12.8, len: 11.6, w: 2 }],
    bands: { top: [-13.4], left: [-62.4, 62.4], bottom: [-23.9, 23.9], right: [-62.4, 62.4] },
  },
  screenMaterial: 'phone_milkyway26_screen', batteryMaterial: 'phone_milkyway26_battery', boardMaterial: 'phone_milkyway26_board',
  colours: Object.fromEntries(Object.entries({ // back glass, camera pill, metal
    violet: ['#4a5078', '#4d537c', '#55537c', '#3b3a5c'], sky: ['#bcd0e0', '#c2d5e4', '#adc2d3', '#8b9fb1'], black: ['#2a2b2e', '#2d2e31', '#2f3034', '#1d1e21'],
    white: ['#eceae6', '#efedea', '#d3d2cf', '#aeadab'], silver: ['#c4c6c9', '#c9cbce', '#b3b6ba', '#8f9297'], pinkgold: ['#e2c4b8', '#e6cabf', '#d5b0a3', '#b38f83'],
  }).map(([k, [back, bump, metal, band]]) => [k, { back, bump, metal, band }])),
  variants: [[256, 'STASHA NV-256G'], [512, 'RIMECO NV-512G']].map(([gb, print], i) => ({ ...small.variants[Math.min(i, small.variants.length - 1)], storage: { gb, print } })),

  inside: {
    ...I, plateHoles: [[0.4, 67, 9.6, 9.8], [-20.4, -57, 15, 7.6], [16.2, 61, 5.4, 5.2, 1], [8.8, 59.2, 3.6, 2.2, 1]], ribs: [[-0.9, -51, 60, 0.7, 2.4]],
    order: { ...I.order, joints: { ...I.order.joints, port_usb: I.order.joints.port_low } },
    coil: {
      x: -0.1, y: -5.2, r: 21, bracket: {
        ...I.coil.bracket, paperMaterial: 'contact_gold', filmMaterial: 'sticker_black', tracks: [7, 19.6, 13], paper: [[-8, 25.5], [0.2, 25.5], [0.2, 26.9], [-8, 26.9]],
        plates: [[[-15.6, 23.3], [-11.1, 23.3], [-11.1, 27.2], [2.2, 27.2], [2.2, 22.4], [6.6, 22.4], [6.6, 27.2], [23.9, 27.2], [23.9, 24.2], [31.6, 24.4], [31.6, 29.3], [32.4, 30.2], [32.4, 34], [28.9, 34.4], [28.9, 48.6], [26.6, 51.4], [28, 52.6], [28, 56.2], [23, 56.2], [23, 53.4], [20, 53.4], [19.4, 49.4], [-8, 49.4], [-8.6, 51], [-12.7, 51], [-12.7, 47], [-8, 46.8], [-8, 45], [-11.1, 45], [-11.1, 35.9], [-15.6, 35.9]]],
        cuts: [[21.4, 42.8, 7.8, 9.6]],
        films: [
          [[-7.8, 27.9], [19.4, 28.1], [19.4, 33], [17.3, 37.6], [17.1, 47.8], [-7.3, 47.8]],
          [[0.3, 48], [28.6, 48.1], [25.5, 51.5], [22.2, 53.3], [20, 53.8], [19.8, 63.7], [7.6, 63.7], [7.4, 58.6], [6.4, 57.4], [-0.3, 56.8]],
        ],
        labels: [['foil_slate', [[-10.9, 27.5], [-8, 27.7], [-7.8, 44.8], [-10.5, 44.8]]], ['foil_slate', [[24.1, 24.5], [31.4, 24.7], [31.4, 29], [28.3, 29.3], [27.4, 31.4], [27.7, 34.4], [28.7, 35.4], [28.7, 47.8], [25.9, 47.8], [25.8, 38], [24.1, 37]]]],
        sheet: [[-30, -53.6], [-6.5, -53.8], [-4.7, -56], [-4.5, -59.9], [5.2, -59.9], [5.7, -57], [11, -57], [12, -59.3], [26.8, -59.9], [26.7, -31.5], [25.6, -26.4], [25.7, 16.2], [24.9, 18.3], [24.8, 23.8], [23.8, 24.8], [23.8, 37.4], [19.6, 37.4], [19.4, 27.6], [-11, 27.5], [-11, 22.3], [-19.5, 18.2], [-26, 16.6, 6], [-30.3, 11, 6]],
        sheetHoles: [[[1.9, 21.4], [7.1, 21.4], [7.1, 26.2], [1.9, 26.2]], ...[0, 90, 180, 270].map(fan)],
        dots: [ // darker fields pressed into the sheet below the coil
          [[-27.2, -50.8], [-22.9, -50.8], [-22.9, -18.8], [-27.2, -18.8]], [[-17.3, -50.3], [-6.5, -50.9], [-2.2, -42.2], [-2.2, -29], [-8.6, -27.2], [-15.2, -23.6], [-17.2, -24.9]],
          [[2.1, -34.6], [4.8, -35.6], [11.2, -31], [18.9, -28.7], [18.9, -22.8], [16.4, -22.4], [9.7, -27.2], [2.2, -28.7]], [[-1.6, -51], [18.9, -51], [18.9, -34], [16.4, -34], [7.7, -39.4], [0.6, -45.7]],
        ],
      },
    },
    lid: { ...I.lid, films: [[14, 56, 32, 24, 2], [1, -10, 56, 66, 3], [0, -61, 56, 16, 2]] },
    battery: { ...I.battery, outline: [[-32.3, -50.2], [30.5, -50.2], [30.5, 20.8], [-32.3, 20.8]], z: [-2.08, 2.13], belly: [0, -14], guard: [-1, 21.7, 0, 30] },
    cameras: [{ ...I.cameras[0], x: X, y: MID, w: 14.8, h: 13.8 }, { ...I.cameras[1], x: X, y: MID + PITCH, w: 11, h: 9.6 }, { ...I.cameras[2], x: X, y: MID - PITCH, w: 11.4, h: 10 }],
    cameraPlate: [
      { square: true, z: 1.85, outline: [[-30.4, 36.2], [-12.5, 36.2], [-12.5, 49.8], [-14.2, 52.6], [-27.8, 52.6], [-28.4, 54.4], [-32, 54.4], [-32, 50.6], [-30.4, 49.6]], field: [-22, 51.5, 5, 0.5] },
      { square: true, z: 1.85, outline: [[-28.7, 52.8, 1], [-14.8, 52.8, 1], [-14.8, 63.8, 0.6], [-16.7, 64, 0.6], [-16.7, 67.3], [-20.6, 67.3], [-21.4, 64.4], [-26.6, 64.4], [-28.7, 63]], field: [-21.8, 64, 5, 0.3] },
      { square: true, z: 1.85, material: 'port_insert', outline: [[-31.4, 22.4], [-12.6, 22.4], [-12.6, 26.6], [-15.4, 27.8], [-15.4, 35.8], [-32, 35.8]], field: [-22, 35, 5, 0.4] },
    ],
    frontCamera: { ...I.frontCamera, y: 67.3, modules: I.frontCamera.modules.map((m) => ({ ...m, y: 69.4 })) },
    motor: { print: 'H23 M1', x: -0.4, y: -57.4, w: 15.2, h: 6.8, z: [-2.08, -0.9], face: 0.34, pads: [[-5.7, 2.8], [5.7, 2.8]] },
    buttonStrips: [{ ...I.buttonStrips[0], from: 6, to: 49.8, at: [12.8, 34, 44] }],
    speakers: [
      { // the whole upper cover: ear speaker under a steel plate at the right, a window for the lamp, an arm down to the coil's screw
        ...I.speakers[0], outline: [[-23.3, 69.5, 0.9], [-21.8, 69.2, 0.9], [-20.1, 67.3, 0.8], [-16, 67.2, 0.8], [-13.9, 65.4, 0.8], [-13.9, 62.4, 0.8], [-15.7, 61.2, 0.8], [-15.7, 56.6, 0.8], [-13.2, 55.4, 0.8], [-13.2, 46.4, 0.8], [-8.6, 46.4, 0.8], [-8.3, 48.5, 1], [-0.1, 48.5, 1], [0.2, 51.9, 0.8], [19.2, 51.9, 0.8], [20.2, 54.6, 0.8], [29.2, 54.6, 0.8], [29.2, 46.7, 0.8], [32, 46.7, 0.8], [32.7, 60.4, 0.8], [32.4, 66.6, 0.8], [30.6, 67.6, 0.8], [29.4, 70.2, 1], [24.9, 71, 0.8], [24, 72.2, 0.8], [13.6, 72.2, 0.8], [13.4, 69.2, 0.6], [8.6, 69.2, 0.6], [7.6, 71.9, 0.8], [-23.3, 71.8, 0.9]],
        mouth: [17.8, 72, 6, 0.8], window: [25.6, 60.9, 3, 4, 'sticker_black'], deep: [[17.4, 62.2, 19, 9.6, -1.95]], label: [-8.6, 60, 4.2, 4.2], through: [[-10.8, 70.2, 3.4, 0.9], [-6, 52.8, 6.2, 5.6], [10, 54.6, 1.5, 1.6]],
        steel: { plates: [[[7, 66.6], [7.4, 58], [8, 57.1], [28.7, 57.4], [27.6, 66.2], [25.5, 68], [15.1, 68], [14.4, 67.4], [8.4, 67.4]]], holes: [[25.6, 60.9, 4, 5], [21.4, 65.4, 2.4, 1.4], [10.8, 60.5, 2.4, 1.4]] },
        boxes: [['stiffener_steel', 21.4, 65.4, 2, 1, 2, 2.12], ['stiffener_steel', 10.8, 60.5, 2, 1, 2, 2.12], ['shield_can', -10.6, 50.6, 1.6, 1.6, 2.1, 2.16], ['stiffener_steel', 19.2, 55, 0.9, 0.9, 2.1, 2.2]],
        aerials: { boxes: [[30.8, 57, 0.8, 4], [31.4, 63, 0.8, 5]], rings: [[-14, 69], [1.4, 65], [21.6, 70.4]], polys: [] },
      },
      { // the whole lower cover: speaker box at the left under pressed steel, a steel plate over the port board's plugs, a third one at the right
        ...I.speakers[1], outline: [[-33.8, -56.4, 1], [-33.2, -65.5, 1.2], [-31.2, -69], [-29.4, -69.6, 1], [-27.6, -68.6, 0.8], [-24.3, -68.6, 0.8], [-23.8, -70.1, 0.8], [-7.4, -70.2, 1], [-7, -68.5, 0.8], [4.4, -68.5, 0.8], [5, -69.5, 0.8], [9.2, -69.5, 0.8], [9.6, -67.7, 0.8], [27.6, -67.7, 1], [29.2, -66.8, 1], [30.3, -62.3], [30.7, -53.8, 1], [29.4, -52.5, 1], [10.8, -52.9, 0.8], [2.3, -52.9, 0.8], [2.2, -54.1, 0.5], [-6.3, -54.1, 0.5], [-6.5, -53, 0.8], [-13.6, -52, 0.8], [-31.2, -51.9, 1], [-33.6, -53.4, 1]],
        mouth: [-16.8, -70.4, 11, 1.2], window: [-23.4, -61.4, 9, 3.6, null], deep: [[-23.4, -64.2, 16, 6, -1.95]], contacts: [[26, -65]], label: [18.4, -63.8, 4, 4], through: [[-1.2, -66.4, 5.4, 0.9], [7, -66.1, 4, 2.4]],
        steel: {
          plates: [
            [[-31.5, -56.6], [-31.5, -64.6], [-30.2, -65.9], [-24.7, -66], [-24, -67.5], [-14.1, -67.5], [-12.9, -66.6], [-12.6, -62.7], [-15.2, -62.4], [-15.1, -57.2], [-14.3, -55.8], [-30.7, -55.8]],
            [[-14.1, -60.8], [-9, -60.8], [-8, -59.7], [-5.6, -59.7], [-4.7, -61.2], [-3.2, -61.2], [-3, -59.4], [0.9, -59.4], [1.2, -61.2], [5, -61.2], [4.6, -60], [3, -59.8], [3, -57.8], [5.6, -57.3], [5.8, -55], [-6.4, -55], [-8.4, -57.4], [-14.1, -57.4]],
            [[10.5, -60.1], [15.8, -60.1], [16.4, -59.3], [20.3, -59.4], [21.6, -61], [26.6, -61], [26.6, -54.2], [10.5, -54.2], [10.5, -56.4], [9.2, -57.6]],
          ],
          holes: [[-2.8, -57, 1, 1], [0.5, -57, 1, 1], [13.9, -56.8, 1.2, 1.2], [23.8, -56.8, 1.4, 1.4]],
        },
        boxes: [['stiffener_steel', -23, -61.4, 11.2, 4.8, 2.1, 2.3], ['aerial_print', -2.8, -57, 0.9, 0.9, 2, 2.12], ['aerial_print', 0.5, -57, 0.9, 0.9, 2, 2.12]],
        aerials: { boxes: [], rings: [[-31.6, -54.8], [20.6, -62.4], [-6, -66.4]], polys: [] },
      },
    ],
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: 14.2, y: -57, n: 62, z: 0.05 }, { joint: 'port_usb', x: 0, y: -62.2, n: 34, z: 0.05 }, { joint: 'antenna_low', x: 21.7, y: -57.9, n: 20, a: 90, z: 0.05 }],
      board: {
        ...I.portFlex.board, seed: 126, outline: [[-10.1, -64.4, 0.6], [-8.6, -64.6, 0.6], [-8.1, -66.2, 0.6], [-5.4, -66.4], [-4.4, -67.9, 0.6], [8.9, -68.6, 0.8], [11.9, -68.8, 0.8], [13.1, -69.6, 0.8], [23.6, -69.6, 0.6], [23.4, -66.3, 0.6], [25.6, -66.3, 0.6], [26.4, -67.8, 0.6], [30.2, -67.8, 0.6], [30.4, -66.2, 0.6], [28.6, -65.9, 0.8], [26.4, -64.4, 0.8], [26.4, -63, 0.6], [30, -62.6, 0.6], [28.4, -58.8, 0.8], [26.9, -57.9, 0.6], [24.8, -57.9, 0.6], [23.2, -55.4], [22.1, -54.5], [3.9, -54.3], [5.5, -60.8, 0.6], [-10.4, -60.8, 0.6]],
        holes: [...PORT.map((p) => [...p, 0.75]), [7.1, -59.1, 0.9]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { ...I.portFlex.board.faces.front, keep: [], chips: [
          { id: 'tuner', x: 20.4, y: -65.6, w: 1.9, h: 1.9, t: 0.6, print: 'WPR5936' }, { id: 'gate', x: 14.8, y: -65.6, w: 1.5, h: 1.5, t: 0.5, print: 'PM946' }, { id: 'switch', x: 24, y: -64.4, w: 1.6, h: 1.6, t: 0.5, print: 'PM616' },
          { id: 'motor_driver', x: -7.2, y: -64.3, w: 1.6, h: 1.4, t: 0.5, print: 'DPS657' }, { id: 'guard', x: 25.6, y: -60, w: 1.6, h: 1.6, t: 0.5, print: 'AMP537' }, gold('mic', 9.9, -65.4, 2.8, 3, 0.9),
          ...[[14.8, -68.2], [18.4, -68.2], [22, -68.2], [28.2, -67]].map(([x, y], i) => gold(`spring${i}`, x, y, 2.8, 1.1)), gold('clip0', 5.6, -56, 1.1, 2), gold('clip1', 7.4, -56, 1.1, 2), gold('clip2', -9.3, -62.6, 1.1, 2),
        ], coils: [[11.1, -60.4], [12.5, -60.4], [13.9, -60.4], [16.4, -60.8]].map(([x, y]) => ({ x, y, w: 0.9, h: 1.5 })) } },
      },
    },
    leads: [
      { // the charging cable: its left half turns off to the plug beside the port
        ...I.leads[0], w: 10.4, marks: [[14, 10.4, 7, 7, F + 0.08, 'MAIN ▲'], [14.1, -43, 7, 7, F + 0.08, 'SUB ▼']], pts: [[14.6, 22.4, 1.95], [14.6, 20.2, F], [14.6, 12, F], [14, 2, F], [12.8, -9, F], [12.2, -20, F], [13.2, -33, F], [14.2, -43, F], [14.2, -52.2, F]],
        sheets: [[F + 0.1, [[8, -6], [6.8, -14], [3.2, -23], [-2, -30], [-3.4, -36], [-3.4, -52.4], [3.4, -52.4], [3.4, -38], [5, -33], [9.4, -26], [12, -18], [12, -6]]]],
      },
      { ...I.leads[1], w: 3.2, material: 'coil_label', pts: [[24.3, 22.7, 1.85], [24.3, 20.6, F], [24.3, 14, F], [26.4, 6, F], [26.4, -28, F], [25.4, -36, F], [22.4, -44, F], [21.7, -52.2, F]], marks: [] },
    ],
    cables: [
      { ...I.cables[0], pts: [[-20.4, -57, -2.3], [-20.4, -56, -1.5], [-20.4, -54, 0.5], [-20.4, -52.2, 1.6], [-20.4, -50.6, F], [-20.3, -47, F], [-20, -40, F], [-17.6, -30, F], [-14.6, -19, F], [-12.7, -9, F], [-12.2, 0, F], [-10.6, 7, F], [-7.6, 13, F], [-5.2, 17.4, F], [-4.4, 20.4, F], [-4.2, 22.5, 1.95]] },
      { ...I.cables.find((c) => c.joint === 'port'), w: 10.4, pts: [[14.6, 22.2, 1.96], [14.6, 23.8, 1.7]] }, { joint: 'port_low', from: 'port_cable', w: 10.4, pts: [[14.2, -52.4, F - 0.05], [14.2, -53.6, 1.35], [14.2, -55, 1.15]] },
      { joint: 'port_usb', from: 'port_cable', w: 6.6, pts: [[0, -52.2, F + 0.04], [0, -54, 1.6], [0, -57, 1.2], [0, -60.2, 1.1]] },
      { joint: 'antenna', from: 'antenna_cable', w: 3.2, material: 'coil_label', pts: [[24.3, 22.5, 1.86], [24.3, 24.1, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 3.2, material: 'coil_label', pts: [[21.7, -52.4, F - 0.05], [21.7, -53.4, 1.4], [21.7, -55, 1.1]] },
      { joint: 'battery', w: 3, pts: [[14, 19.1, F + 0.14], [20, 19.1, F + 0.14], [25.6, 19.4, F + 0.14], [28.4, 20.6, 2.18], [29.5, 22.6, 2.1], [29.6, 25.2, 1.7]] }, { joint: 'coil', w: 3.8, pts: [[21.8, 36.6, 2.5], [22.2, 38, 2.35], [22.5, 39.8, 1.85]] },
      ...I.cables.filter((c) => c.joint === 'buttons_right'), { joint: 'earpiece', w: 3, pts: [[28.8, 50.6, 1.5], [26.6, 50.2, 1.6], [24.2, 49.9, 1.6]] },
      { joint: 'front_camera', w: 5, pts: [[0.9, 62.4, 1], [1.6, 59.4, 1.4], [2.8, 55.4, 1.6], [3.2, 53.6, 1.55]] },
      { joint: 'camera_main', w: 5, pts: [[-15.6, 39.6, -1.7], [-12.4, 39.6, -1.7]] }, { joint: 'camera_tele', w: 5, pts: [[-17.2, 29.8, -1.7], [-13.4, 29.8, -1.7]] }, { joint: 'camera_wide', w: 4, pts: [[-17.4, 59, -0.7], [-15.6, 59, -0.6]] },
    ],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.31, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.5, 2.16, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.18, { under: 0.7 }),
      ...screws('board', 'board', [[-30.2, 52.6], [-18.6, 65.5], [-30.2, 34.2]], 3.5, 1.85, { under: 0.45 }), ...screws('port', 'port', PORT, 3.4, 0.05, { post: false, mm: 1.9 }),
    ],
    screen: { ...I.screen, sheet: [[-30, -51], [30, -51], [30, 60.6], [-30, 60.6]], driver: { ...I.screen.driver, y: -58.4 }, sensor: { x: -8, y: 68.8 } }, simReader: { ...I.simReader, y: -63.2 },
  },

  board: {
    ...B, seed: 126, holes: [{ x: -3.2, y: 56.4, r: 0.9, top: true }],
    outline: [...BOTTOM, [32.2, 23.3], [32.4, 29.6], [29.4, 29.9], [29.8, 41.7], [29.2, 45], [25.3, 50.6], [24.6, 52.6], [7.6, 52.8], [7.1, 56], [4.8, 57.1], [-0.9, 57.9], [-5, 58.4], [-5, 67], [-15.6, 66.8], [-15.6, 62], [-14.2, 59], [-14.2, 53], [-12, 51.6], [-9, 51], [-9, 46.8], [-12.2, 46.4], [-12.2, 36.2], [-11.3, 34.6], [-11.3, 32.4], [-12.8, 31.2], [-12.8, 28.4], [-10.8, 26.2]],
    stack: { ...B.stack, outline: [...BOTTOM, [28.6, 23.4], [28.6, 42.4], [25.6, 47], [23.6, 50.6], [23, 52.3], [-5.6, 52.3], [-8.6, 50], [-8.6, 46], [-11.2, 45.4], [-11.2, 36.8], [-10.6, 34.8], [-10.6, 32], [-11.6, 30.8], [-11.6, 28.6], [-10, 26.4]], ring: [[-10, 23.4], [28.6, 23.4], [28.6, 42.4], [23, 52.3], [-5.6, 52.3], [-8.6, 49], [-10.4, 45], [-10.8, 28]] },
    sockets: [
      { joint: 'screen', x: -4.2, y: 25.2, n: 62 }, { joint: 'port', x: 14.6, y: 25.5, n: 62 }, { joint: 'antenna', x: 24.3, y: 27.1, n: 20, a: 90 }, { joint: 'battery', x: 29.6, y: 27.3, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'coil', x: 22.6, y: 42.6, n: 20, a: 90 },
      { joint: 'earpiece', x: 22.1, y: 49.7, n: 16, a: 90 }, { joint: 'front_camera', x: 3.4, y: 51.6, n: 34 }, { joint: 'buttons_right', side: 'under', x: -4.8, y: 24.8, n: 10 }, { joint: 'camera_wide', side: 'inner', x: -13, y: 59, n: 30, a: 90, z: 0.35 },
      { joint: 'camera_main', side: 'under', x: -9.8, y: 39.6, n: 34, a: 90 }, { joint: 'camera_tele', side: 'under', x: -9.6, y: 29.8, n: 34, a: 90 },
    ],
    faces: {
      front: { // back side: an L-shaped shield with a second one in its corner, plugs along the bottom and the right, the lamp under its window
        ...front, keep: [[-15.7, 57.4, -11.6, 64], [-12.6, 28.8, -9.4, 32]],
        chips: [
          ...put(front.chips.slice(0, 9), {
            transceiver: { x: -5.4, y: 33.2 }, transceiver2: { x: 0.8, y: 33.2 }, front_end3: { x: 8, y: 32.4 }, radio_power: { x: 14, y: 32.2 }, filter: { x: 18.6, y: 32.4 }, front_end2: { x: 11, y: 41.4 }, front_end1: { x: -5.2, y: 42.2, h: 5.2 }, wifi: { x: 2.4, y: 43 }, wifi_amp: { x: 3.4, y: 47.4, w: 2.4, h: 1.8 },
          }),
          { id: 'nfc', x: 17.6, y: 44.3, w: 3.5, h: 3.5, t: 0.7, print: 'NFC210' }, { id: 'boost', x: 17.8, y: 39.5, w: 2.9, h: 2.6, t: 0.7, print: 'DPS657' }, { id: 'motion', x: 27.4, y: 42.8, w: 2.4, h: 2.3, t: 0.65, print: '6AXIS' }, { id: 'uwb', x: 10.8, y: 49.2, w: 2.3, h: 2.3, t: 0.7, print: 'TRX546' },
          { id: 'gate', x: 13.4, y: 49.2, w: 1.3, h: 1.4, t: 0.5, print: 'PM946' }, { id: 'flash_driver', x: -10.4, y: 37.4, w: 1.2, h: 1.4, t: 0.5, print: 'PM616' }, plain('clock', 16, 48.9, 2.4, 1.6, 'aerial_print', 0.5), plain('pressure', 13.1, 47.1, 1.6, 1, 'paper_blue', 0.5),
          plain('gyro', 20.6, 37.6, 1.8, 2, 'shield_can', 0.7), plain('sand', 24.6, 31, 1.9, 1.3, 'aerial_print', 0.6), plain('sand2', 24.6, 32.8, 1.6, 0.9, 'shield_can', 0.6), plain('sand3', 25.2, 46.4, 1.5, 0.9, 'shield_can', 0.6), plain('tall', 28.4, 31.4, 0.8, 1.3, 'strip_white', 0.7),
          { id: 'empty', x: 26, y: 35.4, w: 2.3, h: 2.9, t: 0.06, finish: 'strip_white', dot: false, balls: false }, { id: 'code', x: -11, y: 30.4, w: 2.4, h: 2.4, t: 0.06, finish: 'contact_gold', dot: false, balls: false }, gold('coax', -11.2, 43.1, 0.9, 1.2, 0.7),
          gold('mic_can', -9.6, 64.4, 2.4, 3), { id: 'lamp', x: -5.4, y: 51.2, w: 5, h: 4.8, t: 1, finish: 'flash_lens', balls: false, dot: false }, plain('cap', -1.4, 51.7, 0.8, 1.6, 'aerial_print', 0.7), plain('cap2', 7.6, 47.4, 0.8, 1.3, 'strip_white', 0.7),
          gold('spring0', 10.1, 51.6, 1.1, 1.6, 0.95), plain('spring1', 14.7, 51.2, 1.1, 2, 'strip_white', 0.9), plain('spring2', 17, 51.2, 1.1, 2, 'strip_white', 0.9), plain('spring3', 29.8, 24.6, 2.4, 0.8, 'strip_white', 0.7),
          ...[-12, -11.2].map((x, i) => ({ ...gold(`pad${i}`, x + 0.6, 59.6, 0.5, 0.7, 0.05), balls: false })), ...[2, 2.7, 3.4, 4.1].flatMap((x, i) => [55.2, 55.8].map((y, j) => ({ ...gold(`dot${i}${j}`, x - 0.6, y, 0.35, 0.35, 0.05), balls: false }))),
        ],
        coils: [{ x: 24.6, y: 38.6, w: 1, h: 0.8 }, { x: 26.6, y: 39.6, w: 0.9, h: 0.7 }, { x: 24.8, y: 44.6, w: 0.8, h: 0.6 }],
        cans: [
          can({ id: 'radio', t: 1.1, pits: [[9.6, -1.6], [-2, -3]] }, [[-9, 28.5], [20.9, 28.5], [22.7, 30.3], [22.5, 35.4], [19.6, 35.8], [18.4, 36.8], [15.3, 37.2], [15, 45.8], [6.7, 45.8], [6.5, 39.6], [4.8, 38], [-8.4, 37.9]]),
          can({ id: 'radio2', t: 1.1, pits: [[1, -0.6]] }, [[-11.4, 38.7], [2.3, 38.7], [4.2, 39.4], [5.7, 40.2], [5.7, 49.3], [1.4, 49.3], [0.8, 47.3], [-6.6, 47.1], [-7.6, 45.2], [-9.7, 44.7], [-9.9, 41.4], [-11.4, 41.1]]),
        ],
      },
      inner: { ...inner, chips: [ // between the two boards, upper side; the tongue at the top left and the strip with the light sensor stand free on the screen side
        ...put(inner.chips.filter((c) => /^(charge_gate|can)/.test(c.id)), { can1: { y: 49.4 }, can2: { y: 49.4 } }), { id: 'mic2', x: -8, y: 61.6, w: 2.4, h: 2.6, t: 0.8, finish: 'shield_can', dot: false }, { id: 'light', x: 2.2, y: 54.6, w: 5.4, h: 2.4, t: 0.9, finish: 'sensor_window', dot: false, balls: false },
        { id: 'gate', x: -13.6, y: 64.8, w: 1.6, h: 1.6, t: 0.5, print: 'PM616' }, { id: 'lamp_driver', x: -8, y: 56.8, w: 2, h: 2, t: 0.55, print: 'PM946' }, { id: 'sound', x: -10.6, y: 53.8, w: 2.4, h: 2.4, t: 0.6, print: 'DSP843' }, ...[[-7.2, 65.4], [30.8, 26.6]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.1, 2.1)),
      ] },
      radio: { ...radio, keep: [[1.4, 23.4, 7.4, 27.6]], chips: put(radio.chips, { wireless: { x: -6.8, y: 29.6 }, sound: { x: 0.4, y: 29.4 }, power: { y: 34.6 } }) },
      under: { // screen side: one shield over nearly the whole lower board, the camera plugs beside it
        ...under, chips: [...put(under.chips.filter((c) => c.id !== 'code' && !c.id.startsWith('spring')), { radio_front: { x: 11.6, y: 27, h: 4 }, boost: { x: 15.4, y: 27 }, charge: { x: 19.4, y: 27 }, nfc: { x: -4, y: 34 } }), gold('code', -7, 47.6, 1.6, 2.4, 0.06)].map((c) => (c.id === 'code' ? { ...c, balls: false } : c)),
        cans: [can({ id: 'shield', slot: 'board_shield', t: 0.95, pits: [[-8, 8], [9, -6]] }, [[7.6, 24.2], [28, 24.2], [28, 42.2], [25, 46.6], [22.8, 51.6], [-4.4, 51.6], [-5.8, 50.2], [-6.6, 44], [-6.6, 29.6], [-0.8, 28.8], [0.4, 27.6], [6.4, 27.4]], true)],
      },
    },
    wetSpots: [[14.6, 28, 7, 0.3], [-10.2, 33, 0.8, 0.8], [28.6, 38, 0.5, 2]], short: { side: 'front', x: 25.6, y: 48 }, scrape: [-12, 38, 80, 2.4],
  },
};
