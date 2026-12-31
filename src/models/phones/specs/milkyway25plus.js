// Samwich Milkyway 25 Plus (names.companies.samwich.devices.milkyway25plus): the Milkyway 25 in a bigger body with a board of its own. This is the version for the American networks: one small aerial
// for very fast radio on the side opposite the cameras, held by its own steel bracket. All outer faces are measured; the chips under the shields are taken over from the 25 and moved to this board.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as small } from './milkyway25.js';
import { spec as older } from './milkyway24plus.js';
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const F = 2.12, X = -25, I = small.inside, O = older.inside, B = small.board, { front, inner, radio, under } = B.faces;
const put = (list, better) => list.map((c) => ({ ...c, ...better[c.id] })), shift = (list, dx, dy) => list.map((c) => ({ ...c, x: c.x + dx, y: c.y + dy })), oneWave = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'wave_left'));
const COIL = [[-12.9, 54], [22.5, 57.8], [-16.3, 39.4], [-16.2, 29.8], [7.4, 28.3], [31.7, 36.2]], EAR = [[-20.7, 73.3], [7.1, 74.6], [29.3, 73.1], [5, 64.7], [-4.2, 64.6]];
const LOWER = [[-32.6, -58.9], [-5.3, -58.5], [27.7, -58.9], [8.7, -64.7], [-31.2, -70.8], [32.2, -70.5], [-8, -74.6]], PORT = [[-6.6, -67.8], [6.9, -67.9]];
const BOTTOM = [[-12.6, 26.9], [4.8, 26.9], [5.1, 28.4], [6.3, 30], [8.5, 30], [9.7, 28.4], [10, 26.9]];
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false });

export const spec = {
  ...small, id: 'milkyway25plus', size: { w: 75.8, h: 158.4, d: 7.3 }, glassIn: 2.85,
  front: { ...small.front, cut: { ...small.front.cut, y: 73.7 } },
  back: { ...small.back, material: 'phone_milkyway25plus_back' },
  camera: { ...small.camera, x: X, y: 49.6, lenses: small.camera.lenses.map((l) => ({ ...l, x: X, y: Math.sign(l.y) * 17.1, r: 7.6 })), extras: { flash: { x: -10, y: 8.7, r: 2, flat: true } } },
  sides: older.sides,
  screenMaterial: 'phone_milkyway25plus_screen', batteryMaterial: 'phone_milkyway25plus_battery', boardMaterial: 'phone_milkyway25plus_board',
  variants: small.variants.slice(1).map((v, i) => ({ ...v, priceTimes: [1, 1.12][i] })),

  inside: {
    ...I, z: { plate: [-2.25, -2.12], top: 2.2 }, plateHoles: [[0, 71.8, 9.4, 9.2], [-20.6, -61.4, 15, 8], [19.4, 67, 5.8, 5.2, 1], [10.6, 65.6, 3.8, 2.2, 1]], ribs: [[0.9, -56, 64, 0.7, 2.4]],
    order: { ...O.order, parts: oneWave(O.order.parts), joints: oneWave(O.order.joints) },
    coil: {
      x: 1, y: -3.5, r: 24, bracket: {
        ...I.coil.bracket, paper: [[-26.6, -63.4], [-8.6, -63.4], [-8.6, -55.8], [-26.6, -55.8]],
        plates: [[[-18.2, 27.6], [-13.2, 27.6], [-12.4, 26.9], [5.1, 26.9], [5.1, 25.4], [9.7, 25.4], [9.7, 26.9], [32.4, 26.9], [34, 30], [34, 38], [28.4, 38.2], [28.4, 52.4], [29.4, 53.4], [29.4, 58.2], [24.8, 58.6], [24.6, 60], [20.6, 60], [20.2, 56.4], [-1, 56.4], [-2, 58.2], [-4.4, 58.2], [-5, 55.8], [-7.8, 53.6], [-10.9, 53.4], [-11, 55.8], [-15, 55.8], [-15, 50.6], [-8, 50.2], [-7.8, 41], [-9, 38.4], [-12.8, 38.4], [-13.4, 41.2], [-18.2, 41.2]]],
        films: [
          [[-12.2, 27.2], [4.9, 27.2], [4.9, 32.6], [9.9, 32.6], [9.9, 27.2], [31.8, 27.2], [31.8, 31.6], [28.2, 33.8], [28.2, 50], [27.4, 56.2], [-0.8, 56.2], [-1.4, 53.8], [-5.6, 50.6], [-6.4, 47], [-5.8, 42], [-4.6, 40], [-4.6, 36], [-7.4, 31.2], [-12.2, 30.6]],
          [[-0.8, 56.5], [20, 56.5], [20.4, 60.2], [24.8, 60.2], [25, 58.4], [27.4, 58.4], [27.2, 62.6], [23, 63.6], [21, 66], [19.4, 67.4], [8.2, 67.4], [7.4, 63.4], [0.4, 62.4], [-0.8, 61.2]],
        ],
        labels: [['coil_label', [[16, 30], [21.8, 30], [21.8, 32.8], [16, 32.8]]]],
        sheet: [[-26.9, -63.8], [-8.2, -63.8], [-7.8, -56.7], [2.3, -56.7], [2.9, -61.2], [12.2, -61.4], [13.2, -64.3], [23.8, -64.3], [24, -42], [31.5, -20], [31.5, 26.9], [10, 26.9], [10, 25], [4.8, 25], [4.8, 26.9], [-12.6, 26.9], [-18, 24.2], [-22, 22.4], [-28, 21.3], [-31.2, 18], [-31.6, -54.8], [-30, -56.6], [-27.4, -57.6]],
      },
    },
    lid: { ...I.lid, films: O.lid.films },
    battery: { ...I.battery, outline: [[-32.6, -55.2], [34.4, -55.2], [34.4, 22.8], [-32.6, 22.8]], z: [-2.1, 2.09], belly: [1, -16], guard: [1.6, 24, 0, 30] },
    cameras: [{ ...I.cameras[0], x: X + 0.2, y: 49.6 }, { ...I.cameras[1], x: X, y: 66.8 }, { ...I.cameras[2], x: X, y: 32.6 }],
    cameraPlate: { ...I.cameraPlate, outline: [[-31.8, 25.4], [-14.4, 25.4], [-14.4, 31.6], [-17.4, 33.6], [-17.4, 40.6], [-16.4, 41.6], [-16.4, 57.8], [-17, 60.6], [-17, 71.8], [-18.4, 72.8], [-31.8, 72.8], [-31.8, 65], [-34, 62.8], [-34, 36.6], [-31.8, 34.4]], field: [-24.2, 40.7, 8, 0.6] },
    frontCamera: O.frontCamera, motor: { ...O.motor, z: [-2.1, -0.66] },
    speakers: [
      { // the whole upper cover: ear speaker under a stepped steel plate, windows for microphone and lamp; its right arm covers the fast-radio aerial
        ...I.speakers[0], outline: [[-15.5, 50.6], [-10, 50.6], [-9.2, 52.8], [-6.6, 53.8], [-3.8, 55.4], [-2.2, 57.2], [19.6, 57.2], [20.4, 55.2], [25.6, 55], [26.6, 53.8, 1], [30, 53.6, 1], [30.4, 48.2, 0.8], [34.5, 48.2, 0.8], [34.5, 70, 1], [32, 73.6], [28, 76.1, 1], [25, 76.6], [13.4, 76.6, 1], [12, 76, 1], [-22.6, 76, 0.8], [-22.6, 72.4, 0.8], [-17.2, 71.2, 1], [-17, 62.8, 0.8], [-15.5, 60.4, 0.8]],
        mouth: [17, 76.4, 6, 0.8], window: [22.7, 68.5, 3.4, 3.4, 'sticker_black'], deep: [[17.8, 67.2, 19.6, 11.4, -2]], label: [0.4, 69, 4.2, 4.2], through: [[-10.7, 73.8, 4.2, 2], [-9.6, 58.2, 7, 5.8]],
        steel: { plates: [[[8.2, 61.2], [21, 61], [22.4, 60.4], [27.8, 60.6], [27.8, 68], [26.2, 70.2], [26, 72.4], [15, 72.4], [13.2, 73.6], [9.4, 73.6], [7.4, 71.8], [7.4, 68.6], [8.2, 67.6]]], holes: [[22.7, 68.5, 5.6, 5.6], [16.5, 67.6, 1.4, 3.2]] },
        boxes: [['foam_tape', -9.8, 66.6, 7, 7, 2.1, 2.3], ['sticker_black', -9.8, 66.6, 4, 4, 2.28, 2.32], ['stiffener_steel', 9.6, 59, 1.6, 1.6, 2.1, 2.2]],
        aerials: { boxes: [[-3.4, 71.4, 0.9, 5], [32.4, 55, 1.8, 11], [33, 67.6, 0.9, 4.4]], rings: [[-15, 61.6], [29.6, 62.2], [22.3, 57.8]], polys: [] },
      },
      { // the whole lower cover: one pressed steel plate reaches from the speaker box across the plugs of the port board
        ...I.speakers[1], outline: O.speakers[1].outline.map(([x, y, ...r]) => [x, y === -56.4 ? -56.8 : y, ...r]),
        mouth: [-15.6, -76.5, 11, 1.2], window: [-18.4, -70.1, 9, 3.8, null], deep: [[-18.4, -69.2, 17, 6.4, -2]], contacts: [[27, -70.6]], label: [27.6, -64.6, 4, 4], through: [[8, -71.8, 2.8, 3.6]],
        steel: { plates: [[[-29.1, -66], [-28, -66.4], [-28, -71.4], [-25, -73.8], [-21.4, -74.3], [-10.8, -74.3], [-10.4, -70], [-4.8, -69.8], [-4.8, -67.6], [-10.2, -67.2], [-10.2, -64.8], [-2, -64.4], [-1.6, -60.2], [1.6, -60.2], [2.6, -62.2], [12.4, -62.6], [13.2, -65], [23.8, -65], [23.8, -57.8], [-2.6, -57.8], [-3.2, -60.6], [-7.4, -60.6], [-8, -57.8], [-29.1, -57.8]]], holes: [[-18.6, -65.4, 12, 1.4], [-6.7, -68.7, 1, 1]] },
        boxes: [['stiffener_steel', -18.4, -70.1, 8.8, 4, 2.1, 2.34], ['stiffener_steel', 0.2, -72.2, 5.8, 1.1, 2.1, 2.26]],
        aerials: { boxes: [[16.4, -70.8, 8, 0.8], [32.6, -63, 0.9, 6], [-32.6, -65, 0.8, 3]], rings: [[20.8, -67.2], [-32, -62.6], [31.6, -66.8]], polys: [] },
      },
    ],
    portFlex: {
      ...O.portFlex, sockets: [{ joint: 'port_low', x: 10.4, y: -60.2, n: 62, z: 0.05 }, { joint: 'antenna_low', x: 20.9, y: -60.9, n: 20, a: 90, z: 0.05 }],
      board: {
        ...O.portFlex.board, seed: 100, outline: O.portFlex.board.outline.map(([x, y, ...r]) => [x, y === -56.4 ? -56.9 : y, ...r]), holes: [...PORT.map((p) => [...p, 0.75]), [8.6, -64.6, 1.8]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { ...O.portFlex.board.faces.front, chips: put(O.portFlex.board.faces.front.chips, { tuner: { x: 16.7, y: -67.6, h: 3 }, switch: { x: 19.1, y: -72 }, motor_driver: { x: 24.6, y: -70.6 }, guard: { x: 13.5, y: -68.3 }, guard2: { x: 28.6, y: -63.6 } }),
          coils: [[0, -64.2], [1.8, -65.2], [3.8, -65.2], [-0.2, -61.8], [-3.6, -67.4], [2, -67.5], [2.1, -63.2], [27.4, -62]].map(([x, y]) => ({ x, y, w: 1.1, h: 2 })) } },
      },
    },
    leads: [
      { ...O.leads[0], pts: [[18.2, 26.6, 1.95], [18.2, 24.4, F], [17.8, 14, F], [16, 2, F], [13.4, -13, F], [11.6, -28, F], [10.6, -42, F], [10.4, -55.4, F]] },
      { ...O.leads[1], pts: [[28.9, 26.6, 1.85], [28.9, 24.4, F], [29.2, 18, F], [29.4, 10, F], [29.4, -17, F], [28.4, -23, F], [23, -36, F], [21.2, -42, F], [20.9, -55.4, F]] },
    ],
    waves: [{ ...O.waves[1], x: 33.2, y: 52, z: [-2.1, 1.3] }],
    buttonStrips: O.buttonStrips,
    cables: [
      { joint: 'screen', w: 12, pts: [[-20.6, -61.2, -2.33], [-20.6, -60, -1.5], [-20.6, -58.2, 0.5], [-20.6, -56.8, 1.6], [-20.6, -55, F], [-20.8, -46, F], [-20.2, -34, F], [-18.6, -20, F], [-17.2, -8, F], [-15.4, 3, F], [-10.6, 11, F], [-4.8, 17.2, F], [-2.8, 21.4, F], [-2.4, 24.4, F], [-2.4, 26.6, 1.95]] },
      { joint: 'port', from: 'port_cable', w: 12, pts: [[18.2, 26.4, 1.96], [18.2, 28, 1.7]] }, { joint: 'port_low', from: 'port_cable', w: 12, pts: [[10.4, -55.6, F - 0.05], [10.4, -56.6, 1.35], [10.4, -58.2, 1.15]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[28.9, 26.4, 1.86], [28.9, 28, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[20.9, -55.6, F - 0.05], [20.9, -56.6, 1.3], [20.9, -58.2, 1.05]] },
      { joint: 'battery', w: 3, pts: [[-28.4, 21.2, F + 0.14], [-22, 21.4, F + 0.14], [-15.6, 21.8, F + 0.14], [-12.2, 23.4, 2.16], [-10.8, 26.6, 2.12], [-10, 31, 2], [-9.4, 36, 1.65]] }, { joint: 'coil', w: 4, pts: [[-11, 39, 2.24], [-11, 41.4, 2.1], [-11, 43.4, 1.75]] },
      { joint: 'wave_right', from: 'wave_right', w: 3.6, pts: [[31.6, 45, 1.35], [30.4, 45, 1.55], [29, 45, 1.55]] },
      { joint: 'buttons_right', w: 1.3, pts: [[-34.6, 24.6, -0.6], [-30.4, 24.7, -1.1], [-22, 24.7, -1.5], [-14.6, 25, -1.66], [-10.8, 27, -1.66]] }, { joint: 'earpiece', w: 2.6, pts: [[28.6, 50.4, 1.52], [27, 50.6, 1.6], [25.6, 51, 1.6]] },
      { joint: 'front_camera', w: 4, pts: [[0.4, 67.1, 1], [1.1, 64.8, 1.4], [2.3, 62.2, 1.55]] },
      { joint: 'camera_main', w: 5, pts: [[-17.6, 46.9, -1.7], [-13.4, 46.9, -1.7]] }, { joint: 'camera_tele', w: 5, pts: [[-19.4, 37, -1.7], [-14, 37, -1.7]] }, { joint: 'camera_wide', w: 4, pts: [[-19.4, 66.6, -0.7], [-17.2, 66.6, -0.6]] },
    ],
    screws: [
      ...screws('coil', 'coil', COIL, 3.5, 2.31, { post: false }), ...screws('earpiece', 'earpiece', EAR, 3.5, 2.16, { under: 0.6 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 3.5, 2.18, { under: 0.7 }),
      ...screws('board', 'board', [[-31.3, 61.2], [-32, 38.9]], 3.5, 1.85, { under: 0.45 }), ...screws('port', 'port', PORT, 3.5, 0.05, { post: false, mm: 1.9 }),
    ],
    screen: { ...O.screen, z: 2.32 }, simReader: O.simReader,
  },

  board: {
    ...B, seed: 99, holes: [{ x: EAR[3][0], y: EAR[3][1], r: 1, top: true }, { x: EAR[4][0], y: EAR[4][1], r: 1, top: true }],
    outline: [...BOTTOM, [32.6, 26.9], [34, 28.2], [34, 33.6], [30.8, 33.8], [29.6, 35], [29.6, 41.8], [30.8, 43.2], [30.8, 51.2], [26.4, 51.8], [26, 55.2], [22.4, 56.2], [19.6, 59.8], [8, 60], [6.6, 61.2], [6.8, 65], [5.8, 66.4], [4, 66.4], [2.8, 65.4], [-2.2, 65.4], [-3.4, 66.4], [-6.2, 66.4], [-6.2, 75], [-7, 75.7], [-18.3, 75.7], [-18.3, 64.2], [-16.8, 62.4], [-15.2, 60.2], [-15.2, 55.7], [-12.4, 55.5], [-11.4, 54.4], [-11.4, 52.9], [-12.4, 52], [-15.2, 51.8], [-15.2, 42.4], [-14, 41.2], [-14, 37.8], [-15.4, 37.2], [-15.4, 34], [-13.2, 31.6]],
    stack: { ...B.stack, outline: [...BOTTOM, [25.4, 26.9], [25.4, 50], [22.8, 52], [22.6, 55.6], [20.2, 58.7], [5.4, 58.9], [-9.4, 58.9], [-10.8, 56.4], [-10.8, 51.4], [-13.4, 51], [-13.4, 32.4], [-12.4, 31]] },
    sockets: [
      { joint: 'screen', x: -2.3, y: 29.3, n: 62 }, { joint: 'port', x: 18.2, y: 29.2, n: 62 }, { joint: 'antenna', x: 28.9, y: 30.4, n: 20, a: 90 }, { joint: 'battery', x: -9.2, y: 38, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'coil', x: -11, y: 46.3, n: 20, a: 90 }, { joint: 'wave_right', x: 27.4, y: 45, n: 14, a: 90 },
      { joint: 'earpiece', x: 23.3, y: 51.1, n: 20, a: 90 }, { joint: 'front_camera', x: 2.4, y: 59.9, n: 34 }, { joint: 'buttons_right', side: 'under', x: -9.4, y: 28.6, n: 10 }, { joint: 'camera_wide', side: 'inner', x: -14.7, y: 66.6, n: 30, a: 90, z: 0.35 },
      { joint: 'camera_main', side: 'under', x: -10.5, y: 46.6, n: 34, a: 90 }, { joint: 'camera_tele', side: 'under', x: -11.1, y: 37, n: 34, a: 90 },
    ],
    faces: {
      front: { // back side: radio under one big shield with a bay at the top right, plugs all round
        ...front, keep: [[-18.4, 61, -12.6, 75], [-15.4, 33.6, -12, 37.4]],
        chips: [
          ...shift(front.chips.slice(0, 9), 0, 6), // under the shield, taken over
          { id: 'nfc', x: -6.6, y: 51, w: 3.3, h: 3.8, t: 0.7, print: 'NFC210' }, { id: 'boost', x: -9.8, y: 42.1, w: 2.4, h: 2.6, t: 0.7, print: 'DPS657' }, { id: 'flash_driver', x: -8.7, y: 34.2, w: 2, h: 1.3, t: 0.55, print: 'PM616' },
          { id: 'aerial_can2', x: 13.6, y: 55.2, w: 2, h: 2.6, t: 0.7, finish: 'strip_white', dot: false }, { id: 'pressure', x: 15.9, y: 54.8, w: 1.2, h: 1.6, t: 0.6, finish: 'paper_blue', dot: false }, { id: 'gate', x: 17.4, y: 53.4, w: 0.8, h: 1.2, t: 0.5, print: 'PM946' }, { id: 'aerial_can3', x: 19.3, y: 53.1, w: 1.6, h: 1, t: 0.6, finish: 'strip_white', dot: false },
          { id: 'compass', x: 23.3, y: 46.4, w: 1, h: 1, t: 0.5, print: 'PM946' }, { id: 'switch', x: 23.3, y: 44.3, w: 1.1, h: 0.8, t: 0.5, print: 'PM946' }, { id: 'aerial_can4', x: 23.6, y: 39.8, w: 1.3, h: 2, t: 0.6, finish: 'strip_white', dot: false }, { id: 'uwb', x: 23.3, y: 35.8, w: 2.8, h: 2.6, t: 0.8, print: 'TRX546', finish: 'shield_can' },
          { id: 'code', x: -13.7, y: 35.6, w: 2.7, h: 2.8, t: 0.06, finish: 'contact_gold', dot: false, balls: false }, gold('coax', -14.4, 48.6, 0.9, 1.2, 0.7), gold('coax2', 28.5, 40, 0.9, 1.3, 0.7), gold('mic_can', -10.7, 74.1, 3.4, 2.4), { id: 'lamp', x: -9.6, y: 58.2, w: 6.1, h: 5, t: 1, finish: 'flash_lens', balls: false, dot: false },
          gold('spring0', 10.2, 58.6, 2.1, 1.1, 0.95), gold('spring1', 14, 58.2, 1.1, 2.1, 0.95), gold('spring2', 17.3, 58, 1.1, 2.1, 0.95),
          ...[25.4, 26.4, 27.4].flatMap((x, i) => [42, 41, 39.6].map((y, j) => ({ ...gold(`pad${i}${j}`, x, y, 0.5, 0.5, 0.05), balls: false }))), ...[22.2, 23.2, 24.2, 25.2].flatMap((x, i) => [33.4, 32.6].map((y, j) => ({ ...gold(`dot${i}${j}`, x, y, 0.4, 0.4, 0.05), balls: false }))),
        ],
        coils: [{ x: -4.4, y: 51.6, w: 0.6, h: 1.1 }, { x: -4.5, y: 50, w: 0.6, h: 1.1 }, { x: -13.3, y: 47.4, w: 1, h: 0.8 }, { x: -13.3, y: 46.2, w: 1, h: 0.8 }, { x: -13.3, y: 45, w: 1, h: 0.8 }, { x: -5.9, y: 60.1, w: 1.1, h: 0.8 }, { x: -7.2, y: 32.4, w: 0.7, h: 1 }, { x: -6.1, y: 32.6, w: 0.7, h: 1.1 }],
        cans: [can({ id: 'radio', t: 1.1, pits: [[-0.1, 10.6], [1, 9.4], [0.2, 8.4], [5.4, 6], [1.7, 4.5], [2.6, 2.7], [-4.2, 0.9], [-9.1, -0.4], [-11.6, -1.2]], tape: [-9.8, -7.3, 5.8, 8.8] }, [[-4.4, 32.2], [19.8, 32.2], [21, 34], [21, 37], [22.2, 38.4], [22.2, 46.6], [20.8, 48], [20.8, 51.8], [13, 52], [11.6, 53.4], [11.6, 56.6], [-2.4, 56.6], [-3.9, 53.6], [-3.9, 48], [-5, 46.6], [-6.8, 46.2], [-6.8, 41.4], [-5.6, 40]])],
      },
      inner: { // between the two boards, upper side; the tongue, the strip with the light sensor and the right ear stand free on the screen side
        ...inner, coils: shift(inner.coils, -2, 5.6), chips: [
          ...shift(inner.chips.filter((c) => /^(charge_gate|can)/.test(c.id)), -2, 4.8), { id: 'mic2', x: -9.8, y: 66.5, w: 2.4, h: 3.2, t: 0.8, finish: 'shield_can', dot: false }, { id: 'light', x: 0.1, y: 62.9, w: 5.6, h: 3, t: 0.9, finish: 'sensor_window', dot: false, balls: false },
          { id: 'gate', x: -15.6, y: 71.9, w: 1.3, h: 1.4, t: 0.5, print: 'PM616' }, { id: 'lamp_driver', x: -8.8, y: 61.6, w: 2.6, h: 2.6, t: 0.55, print: 'PM946' }, { id: 'sound', x: -12.5, y: 58.6, w: 2.4, h: 2.6, t: 0.6, print: 'DSP843' }, { id: 'drive', x: -5.7, y: 61.2, w: 1, h: 1.6, t: 0.5, print: 'PM616' },
          { id: 'air', x: 27.2, y: 39.8, w: 1.7, h: 1.9, t: 0.7, finish: 'shield_can', dot: false }, { id: 'motion', x: 27.4, y: 36.4, w: 2.4, h: 3.1, t: 0.65, print: '6AXIS' }, { ...gold('code2', 27.8, 47.4, 2.4, 2.6, 0.06), balls: false },
          ...[[-17, 74.2], [-7.6, 74.2], [-11.2, 70], [4.4, 62], [24.4, 53.6], [29.8, 45], [32.8, 31.2], [31.6, 28.4]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.1, 2)),
        ],
      },
      radio: { ...radio, keep: radio.keep.map(([a, b, c, d]) => [a - 2.2, b + 4.9, c - 2.2, d + 4.9]), chips: shift(radio.chips, -2, 5.6), coils: shift(radio.coils, -2, 5.6) }, // between the two boards, lower side
      under: { // screen side: one shield over nearly the whole lower board, the camera plugs beside it
        ...under, coils: shift(under.coils, -2, 5.6), chips: [...shift(under.chips.filter((c) => !/^(spring|code)/.test(c.id)), -2, 5.6), ...[[-3.6, 32.8], [-5.8, 32.8], [-6, 29.6], [-4, 29.6]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.1, 2)), gold('spring4', 23.2, 51, 0.9, 1.6), { ...gold('code', -9.7, 54.6, 1.5, 2.6, 0.06), balls: false }],
        cans: [can({ id: 'shield', slot: 'board_shield', t: 0.95, pits: [[-7, 8], [9, -6]] }, [[-1.8, 27.4], [3.4, 27.4], [4.8, 29.9], [6.2, 31.2], [9.4, 31.2], [11, 30], [12.8, 27.4], [24.3, 27.4], [24.3, 49.2], [21.2, 50.4], [20.4, 54.6], [18.8, 58.2], [-7.2, 58.2], [-8.4, 56.6], [-8.8, 48], [-8.8, 35.2], [-2.6, 34.8]], true)],
      },
    },
    wetSpots: [[18.2, 31.8, 7, 0.3], [-11.6, 34.4, 0.8, 0.8], [25.4, 37, 0.5, 2]], short: { side: 'front', x: 25.6, y: 47.6 }, scrape: [-13.6, 43.6, 80, 2.4],
  },
};
