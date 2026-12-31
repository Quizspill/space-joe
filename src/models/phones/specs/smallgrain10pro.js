// Smallgrain 10 Pro (names.companies.smallgrain.devices.smallgrain10pro): the Smallgrain 10 body with better cameras. The large
// main camera sits third in the pill, all four stand in one steel frame, and the battery has a second charging cable
// under a wide copper sheet. Views and signs as in smallgrain10.js.
import { spec as base } from './smallgrain10.js';
import { screws } from './milkyway21.js';
const I = base.inside, B = base.board, LX = -23.6, F = 2.76;
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const out = ['camera_main', 'camera_depth', 'camera_macro', 'camera_wide', 'antenna'], gone = (list) => list.filter((c) => !out.includes(c.joint));
const [ear, foot] = I.speakers, over = ['back_glass', 'coil', 'board_cover'], radio = B.faces.radio;
const { camera_depth, camera_macro, ...joints } = I.order.joints;
const cameras = [['tele', 69, 4.1], ['zoom', 55.7, 3.9], ['main', 39.2, 5.4]]; // as seen from behind, from the top: portrait, long zoom, main

export const spec = {
  ...base, id: 'smallgrain10pro',
  back: { ...base.back, material: 'phone_smallgrain10pro_back' }, screenMaterial: 'phone_smallgrain10pro_screen', batteryMaterial: 'phone_smallgrain10pro_battery', boardMaterial: 'phone_smallgrain10pro_board',
  camera: {
    ...base.camera, x: LX, y: 54.1, w: 12.7, h: 42.2, r: 6.3,
    lenses: [...cameras.map(([name, y, r]) => ({ name, x: LX, y: y - 54.1, r, rise: -0.9, ...(name !== 'main' && { slim: true }) })), { name: 'ultrawide', x: LX, y: -30.8, r: 5.2, flat: true }],
    extras: { flash: { x: -23.2, y: -41.3, r: 2.4, flat: true } },
  },
  variants: [[8, 256], [12, 256], [12, 512]].map(([r, gb]) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: r === 8 ? 'MOLTEN LP5 8GB' : 'RIMECO LP5 12GB' }, storage: { print: gb === 512 ? 'RIMECO NV-512G' : 'STASHA NV-256G' }, ...(r === 12 && { priceTimes: 1.07 }) })),
  colours: { white: { back: '#e9ebee', bump: '#101113', metal: '#c3cad2', band: '#a3aab2' }, grey: { back: '#3d444d', bump: '#101113', metal: '#59626c', band: '#424a53' } },

  inside: {
    ...I,
    battery: {
      ...I.battery,
      sheets: [
        ['foil_slate', [[27.8, -50], [33.4, -50], [33.4, 56], [23.4, 56], [23.4, 42], [27.8, 34]]],
        ...Array.from({ length: 45 }, (_, i) => ['tape_black', box(28.6, -46.8 + i * 2.28, 33, -45.4 + i * 2.28).map((p) => [...p, 0.4]), 1]),
        ['flex_amber', [[-6, -48.5], [3, -48.5], [7.4, -4], [7.4, 27], [10.7, 35], [10.7, 56], [-6, 56]], 2],
        ['phone_copper', [[-6.4, -10], [-3.4, -10], [0.6, -43.4], [25.6, -43.4], [20.4, -7], [18, -3.6], [-6.4, -3.6]], 4], // sheet over the second charging cable, black at its foot
        ['sticker_black', [[0.6, -43], [0, -52], [-2, -54.4], [-6.4, -54.4], [-6.4, -59], [24, -59], [26.6, -55], [25.6, -43]], 5],
      ],
    },
    cameras: [
      { name: 'tele', x: LX, y: 68.4, w: 12.9, h: 10.6, z: [-2.4, 2.1], comb: 0, face: 'shield_can', lensR: 4.6 }, { name: 'zoom', x: LX, y: 55.7, w: 10.6, h: 11, z: [-2.4, 2.1], comb: 0, face: 'shield_can', lensR: 4.2 },
      { name: 'main', x: LX, y: 39.2, w: 18.6, h: 18.6, z: [-2.42, 2.4], comb: 0, face: 'shield_can', lensR: 7.2 }, { name: 'ultrawide', x: LX, y: 23.3, w: 9.4, h: 9.2, z: [-2.2, 2], comb: 0, print: 'MCM-12U', lensR: 4.2 },
    ],
    cameraPlate: { // steel frame; its tongue clamps the plugs of ultrawide and lamp and carries the lamp
      z: 1.9, square: true, material: 'stiffener_steel', field: [-31.2, 25, 3.4, 4.6], marks: [['flash_lens', -23.2, 12.8, 4.4, 4.4, 0.6]],
      outline: [[-28, 9.8], [-18.8, 9.8], [-18.8, 17.4], [-13.2, 24.4], [-13.2, 49.5, 0.8], [-16.1, 49.5, 0.8], [-16.1, 74.6], [-31.2, 74.6], [-31.2, 49.5, 0.8], [-34.2, 49.5, 0.8], [-34.2, 17.6], [-28, 17.6]],
    },
    speakers: [
      { ...ear, outline: [[-4, 62.4, 0.8], [33.2, 62.4, 1], [33.2, 73.4, 3], [28.6, 78.4, 2], [-15.4, 78.4, 1], [-15.4, 67.2, 0.8], [-4, 67.2, 0.8]], label: [23.6, 67.2, 4.6, 5], steel: { ...ear.steel, holes: [] }, boxes: [...ear.boxes, ['cable_blue', 6.3, 68.6, 4.6, 4.6, 2.72, 2.8, 2.3]] },
      { ...foot, boxes: [...foot.boxes, ['cable_blue', 25.6, -67, 4.4, 4.4, 2.74, 2.82, 2.2]] },
    ],
    leads: [{ slot: 'antenna_cable', w: 3.6, pts: [[-8.2, 47.5, 1.6], [-7.4, 47.5, 2.3], [-5.6, 47.4, F], [0, 47.6, F], [5, 49.3, F], [9.6, 53, F], [13.4, 56, F], [17.6, 57.2, F], [21, 57.7, F], [23, 59, F], [23.4, 61, 2.5]], marks: [[17.8, 57.3, 4.4, 1.4, F + 0.07]] }],
    cables: [
      ...gone(I.cables).filter((c) => c.joint !== 'antenna_low'),
      { joint: 'antenna', from: 'antenna_cable', w: 3.6, pts: [[-8.4, 47.5, 1.45], [-9.4, 47.5, 0.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 3.6, pts: [[23.4, 61.2, 2.42], [24, 62.6, 1.5]] },
      { joint: 'battery_2', from: 'battery', w: 5, material: 'phone_copper', pts: [[-5.2, -6.2, 2.78], [-6.6, -6.2, 2.7], [-7.6, -6.2, 2.42], [-8.7, -6.2, 2.2], [-10.4, -6.2, 2.16], [-11.8, -6.2, 2.14]] },
      { joint: 'camera_tele', w: 5, pts: [[-17.2, 70.6, 0], [-14.6, 70.8, 0.35]] }, { joint: 'camera_zoom', from: 'rear_camera', w: 5, material: 'flex_amber', pts: [[-18.4, 56.3, 0], [-15, 56.3, 0.35]] },
      { joint: 'camera_main', w: 3.2, material: 'flex_amber', pts: [[-17.6, 30, -1.9], [-17.6, 25, -1.9], [-17.4, 20.6, -1.7], [-16.8, 18.6, -1], [-15.6, 17.5, -0.1], [-14, 17.2, 0.35]] },
      { joint: 'camera_wide', w: 4, material: 'flex_amber', pts: [[-23.9, 19.2, -1.1], [-24.1, 17.4, -0.7], [-24.4, 15.4, 0], [-24.6, 13.6, 0.25]] },
    ],
    screws: [...I.screws.filter((s) => s.part !== 'rear_camera' && !(s.part === 'earpiece' && s.x < -10)), ...screws('earpiece', 'earpiece', [[-13.4, 76.4]], 4.3, 2.69, { under: 0.7 }), ...screws('camera', 'rear_camera', [[-31.6, 20.2], [-15.2, 27]], 3.5, 1.9, { under: 0.45 })],
    order: { parts: I.order.parts, joints: { ...joints, battery_2: over, camera_tele: over, camera_zoom: over } },
  },
  board: {
    ...B, seed: 121,
    sockets: [...gone(B.sockets), { joint: 'battery_2', x: -13.2, y: -6.2, n: 8, W: 3, pitch: 0.5, a: 90 }, ...[['camera_tele', 71, 26], ['camera_zoom', 56.3, 20], ['antenna', 47.5, 14], ['camera_main', 17.2, 24]].map(([joint, y, n]) => ({ joint, side: 'low', x: -11.2, y, n, a: 90, z: -0.65 })), B.sockets.find((s) => s.joint === 'camera_wide')],
    faces: {
      ...B.faces, front: { ...B.faces.front, chips: B.faces.front.chips.filter((c) => c.id !== 'switch') },
      radio: { ...radio, chips: radio.chips.filter((c) => c.id !== 'lamp_pad'), coils: [...radio.coils.filter((c) => c.y !== 19.4), ...[36, 39.4].map((y) => ({ x: -11.2, y, w: 1.4, h: 1.8 }))] },
    },
  },
};
