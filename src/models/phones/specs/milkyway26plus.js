// Samwich Milkyway 26 Plus (names.companies.samwich.devices.milkyway26plus): the Milkyway 26 in a bigger body. Photos of its frame show every screw where the 25 Plus has it, and the two wide cables are the
// same spare part, so the main board is the one of the 25 Plus, here in the version without the fast-radio aerial. New and measured from straightened photos: back, three camera housings, coil with its
// heat sheet, both covers, right half of the port board. Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { spec as body } from './milkyway25plus.js';
import { spec as sister } from './milkyway26.js';
import { screws } from './milkyway21.js';
const X = -25, MID = 49.6, PITCH = 17.1, I = body.inside, N = sister.inside, B = body.board, W = 'wave_right';
const without = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== W)), put = (list, better) => list.map((c) => ({ ...c, ...better[c.id] }));
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false });
const port = I.portFlex.board;

export const spec = {
  ...body, id: 'milkyway26plus', corner: { r: 8.8, ramp: 0.35 },
  back: { ...sister.back, material: 'phone_milkyway26plus_back' },
  camera: { ...sister.camera, x: X, y: MID, h: 2 * PITCH + 17, lenses: sister.camera.lenses.map((l) => ({ ...l, x: X, y: Math.sign(l.y) * PITCH })), extras: { flash: { x: -8.4, y: 8.4, r: 2, flat: true } } },
  screenMaterial: 'phone_milkyway26plus_screen', batteryMaterial: 'phone_milkyway26plus_battery', boardMaterial: 'phone_milkyway26plus_board',
  colours: sister.colours,

  inside: {
    ...I, waves: [], order: { ...I.order, parts: without(I.order.parts), joints: without(I.order.joints) },
    coil: {
      ...I.coil, bracket: {
        ...I.coil.bracket, paper: undefined, filmMaterial: 'sticker_black',
        films: [
          [[-13.3, 27.6], [4.7, 27.6], [4.7, 33.6], [10, 33.6], [10, 27.6], [31.9, 27.8], [31.9, 32.4], [29.2, 34.4], [28.4, 53.4], [25.4, 54.4], [24.6, 56.8], [-0.4, 56.8], [-1.6, 53.9], [-4.8, 53.6], [-6, 51.2], [-6, 41.6], [-8.8, 41.8], [-8.8, 50.2], [-12.6, 50.2], [-12.6, 38.6], [-10.6, 37.2], [-4.8, 37], [-8, 31.8], [-13.3, 31.2]],
          [[-0.3, 57.1], [20.4, 57.1], [21, 60], [22.2, 60.6], [22, 65.6], [8, 66.2], [7.4, 62.2], [-0.3, 62]],
        ],
        labels: [['coil_label', [[16, 31.2], [21.9, 31.2], [21.9, 34], [16, 34]]]],
        sheet: [[-27.6, -63.8], [-8.2, -63.8], [-7.8, -56.6], [3.2, -56], [3.4, -61.2], [13.4, -61.2], [14, -63.6], [24.6, -63.6], [25.2, -42.4], [31.6, -38, 5], [33.4, -31, 5], [33.4, 19.4], [32, 22.6], [32, 26.9], [10, 26.9], [10, 24.6], [4.8, 24.6], [4.8, 26.9], [-12.6, 26.9], [-19.5, 22.6], [-27.6, 21.6, 5], [-31.8, 17, 5], [-32.2, -55.8], [-28.2, -56.4]],
        dots: [[[18.4, -54.4], [24.4, -54.4], [24.8, -42.2], [31.2, -37.6, 5], [33, -30.6, 5], [33, 19.2], [31.7, 22.4], [31.7, 26.4], [26.6, 26.4], [25.6, 24], [26.8, 17], [28, -20], [27.8, -28, 5], [20, -34.6, 5], [18.4, -40, 4]]], // the darker band along the edge
      },
    },
    cameras: [{ ...N.cameras[0], x: X, y: MID }, { ...N.cameras[1], x: X, y: MID + PITCH, w: 10.4 }, { ...N.cameras[2], x: X, y: MID - PITCH }],
    cameraPlate: [
      { ...N.cameraPlate[0], outline: [[-33.2, 41.8], [-16.6, 41.8], [-16.6, 55.4], [-18.4, 58.6], [-30.4, 58.6], [-31, 59.6, 0.8], [-31, 62.6, 1], [-33.8, 62.6, 1], [-33.8, 58, 0.8]], field: [-24.6, 57.6, 5, 0.5] },
      { ...N.cameraPlate[1], outline: [[-30.8, 61.3, 1], [-17.4, 61.3], [-17.4, 72.6], [-30.8, 72.6]], field: [-24, 72, 5, 0.3] },
      { ...N.cameraPlate[2], outline: [[-33.4, 26.8], [-14.6, 26.8], [-14.6, 31.4], [-17.6, 33], [-17.6, 39], [-30, 39, 0.6], [-30, 40.9, 0.9], [-33.4, 40.9, 1]], field: [-24.6, 38.3, 5, 0.4] },
    ],
    speakers: [
      { // the whole upper cover: ear speaker under a stepped steel plate at the right, an eight-sided window for the lamp, a long arm to the top left corner
        ...I.speakers[0], outline: [[-24.6, 72.8, 1], [-22.6, 71.3, 1], [-18.6, 71.2], [-15.2, 68.4, 1], [-15.2, 66, 1], [-17, 64.4, 1], [-17, 60.4, 1], [-15.4, 59.2, 1], [-15.2, 52, 0.8], [-11.6, 52, 0.8], [-10.8, 53.4, 0.6], [-2.4, 53.6, 1], [-1.6, 56.8, 1], [19.4, 56.9, 1], [20, 55.6, 0.8], [25.2, 55.6, 0.8], [26, 54.1, 0.8], [30.8, 54.1, 0.8], [31, 63, 0.8], [33.6, 63.2, 0.8], [33.9, 70.6, 1], [31.6, 73.4], [26.8, 76.3], [14.6, 76.4, 0.8], [14.1, 72.8, 0.8], [8.7, 72.7, 0.8], [7.6, 76.2, 1], [-7.8, 75.9, 0.8], [-8.2, 72.4, 0.8], [-12.2, 72.4, 0.8], [-12.4, 75.9, 1], [-24.6, 75.9, 1]],
        mouth: [20, 76.2, 6, 0.8], window: [25.4, 65.1, 2.8, 3.8, 'sticker_black'], deep: [[18.4, 65.6, 19, 10, -2]], label: [-8.4, 68, 4.2, 4.2], through: [[-8, 58.1, 6.6, 5.2], [8.7, 58.8, 3, 1.4], [11.8, 58.8, 1.4, 1.3]],
        steel: { plates: [[[7.1, 60.4], [27.8, 60.4], [28, 67.5], [26.9, 68], [25.9, 71.2], [7.8, 71], [7.2, 68.2], [7.7, 66.8], [7.1, 65.6]]], holes: [[25.4, 65.1, 4.2, 5.2], [22.1, 69.4, 2.8, 1.8], [11.1, 64.1, 2.8, 1.8]] },
        boxes: [['stiffener_steel', 22.1, 69.4, 2.4, 1.4, 2, 2.12], ['stiffener_steel', 11.1, 64.1, 2.4, 1.4, 2, 2.12]],
        aerials: { boxes: [[32.6, 67.4, 0.9, 5], [-2.8, 70.6, 0.9, 4]], rings: [[-14.4, 72.2], [-13.6, 62.4], [23.8, 73.8]], polys: [] },
      },
      { // the whole lower cover: a big pressed steel plate over the speaker box runs on, past the middle screw, over the plugs of the port board
        ...I.speakers[1], outline: [[-34.6, -68.2], [-29.4, -73.2], [-25.6, -75, 1], [-23, -76.4, 1], [-6.8, -76.4, 1], [-5.8, -74.7, 0.8], [4.8, -74.7, 0.8], [6, -75.9, 0.8], [10.6, -75.9, 0.8], [11.4, -74.1, 0.8], [24.4, -73.6, 1], [26.2, -72.2, 1], [32, -72.2], [34.2, -69.8], [34.2, -59.6], [31.6, -56.9], [-34.6, -56.9]],
        window: [-17.6, -69.3, 9, 3.8, null], deep: [[-18.4, -69.2, 17, 6.4, -2]], label: [28.6, -64.8, 3.6, 3.6], through: [[0.9, -71.9, 5.2, 1.1], [7.6, -72.2, 2.2, 3]],
        steel: {
          plates: [[
            [-28.3, -57.9], [-28.3, -65.2], [-27.2, -65.6], [-27.1, -71.4], [-26.2, -72], [-23.8, -74], [-21.2, -74.6], [-10.2, -74.5], [-9.6, -71.6], [-9.4, -69.5], [-4.3, -69.4], [-4.3, -67.1], [-9.6, -66.9], [-9.6, -64.1], [-1.6, -64], [-1, -60], [1.8, -59.9], [2.8, -62.3], [11.4, -62.4], [17, -62.8], [17.8, -64.6], [23, -64.6], [24.1, -63.6], [24.1, -57.9],
            [-2.6, -57.9], [-3, -59.6], [-4.4, -60.6], [-6.2, -60.6], [-7.4, -59.6], [-7.8, -57.9],
          ]],
          holes: [[-17.7, -64.7, 11.4, 1], [-5.7, -68.2, 1.3, 1.3], [18.9, -60.2, 1.3, 1.3], [-1.3, -58.8, 0.6, 1], [0.7, -58.8, 1.1, 0.9]],
        },
        boxes: [['stiffener_steel', -17.6, -69.3, 8.2, 3.8, 2.1, 2.34]],
        aerials: { boxes: [[17, -70.6, 8, 0.8], [31.8, -64.6, 0.9, 6], [-32.8, -64, 0.8, 4]], rings: [[20.8, -66.2], [-31.6, -63.8], [-3, -71.4]], polys: [] },
      },
    ],
    portFlex: {
      ...I.portFlex, sockets: I.portFlex.sockets.map((s) => (s.joint === 'antenna_low' ? { ...s, x: 19.6, y: -60.4 } : s)),
      board: {
        ...port, seed: 127, outline: [[-6.7, -75, 1], [5.6, -75, 1], [10, -75.6], [21.8, -75.6], [23.6, -73.6], [30.4, -73.2, 0.8], [32.8, -71.6, 0.8], [32.8, -70, 0.8], [30.6, -68.2, 0.8], [30.6, -66.2, 0.6], [33.8, -66.2, 0.8], [33.8, -63.6, 0.8], [30.8, -59, 0.8], [26.6, -59.2, 0.8], [25.4, -60.4, 0.8], [23.6, -60.2, 0.8], [22.5, -56.9, 0.8], [-2.6, -56.9], [-2.1, -58], [-2.1, -64.8], [-3.2, -65.8], [-8.4, -66], [-8.4, -70], [-6.7, -71.4]],
        faces: { front: { ...port.faces.front, chips: [...put(port.faces.front.chips, {
          tuner: { x: 16.6, y: -65.8, w: 2.6 }, mic: { x: 7, y: -71.6, w: 2.8 }, gate: { x: 12.2, y: -72 }, switch: { x: 19.2, y: -71.4 }, motor_driver: { x: 25.2, y: -68.2, w: 1.4, h: 1.7 }, guard: { x: 26, y: -62.4, w: 1.7, h: 1.5 }, guard2: { x: 28.2, y: -63 },
          spring0: { x: 11.8 }, spring1: { x: 16.2 }, spring2: { x: 20.6 }, spring3: { x: 28.8, y: -71.6 },
        }), gold('clip0', 0.4, -63.6, 1, 2), gold('clip1', 2, -64.6, 1, 2), gold('clip2', 4.6, -63.8, 1, 2), gold('clip3', -4.2, -67.4, 1, 2)], coils: [[1, -61.2], [2.8, -61.8], [4.6, -61.4], [2.6, -67.4], [12, -67.4], [22, -65.2]].map(([x, y]) => ({ x, y, w: 1, h: 1.7 })) } },
      },
    },
    leads: [I.leads[0], { ...I.leads[1], w: 3.6, material: 'coil_label', marks: [], pts: [...I.leads[1].pts.slice(0, 5), [28, -24, 2.12], [22, -37, 2.12], [20, -43, 2.12], [19.6, -55.4, 2.12]] }],
    cables: I.cables.filter((c) => c.joint !== W).map((c) => (c.joint === 'antenna_low' ? { ...c, w: 3.6, material: 'coil_label', pts: c.pts.map(([, y, z]) => [19.6, y, z]) } : c.joint === 'antenna' ? { ...c, w: 3.6, material: 'coil_label' } : c)),
    screws: [...I.screws.filter((s) => s.part !== 'board'), ...screws('board', 'board', [[-32.3, 61.1], [-32, 38.9]], 3.5, 1.85, { under: 0.45 })],
  },

  board: {
    ...B, seed: 126, sockets: B.sockets.filter((s) => s.joint !== W),
    faces: { ...B.faces, front: { ...B.faces.front, chips: put(B.faces.front.chips, { lamp: { x: -8.8, w: 5.6 } }) } },
  },
};
