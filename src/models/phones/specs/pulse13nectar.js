// Mango Pulse 13 Nectar (names.companies.mango.devices.pulse13nectar): two years older than the Pulse 15 Nectar. The sound box, motor and port at the bottom are the same
// kind of parts; its own: a notch, a steel cover over all three rear cameras, two covers on a shorter main board, an L-shaped battery and the old Pip port.
// Views and signs as in pulse15nectar.js. Measured on repair photos of the real one.
import { screwsOf, lengths } from '../resize.js';
import { spec as newer } from './pulse15nectar.js';

const I = newer.inside, B = newer.board, NOTCH = 67.2, PH = 'PH000', plate = 1.35;
const LOWER = [[-19.1, 11.2], [-9.4, 12], [-9.4, -15.5]], UPPER = [[-28, 33.8, 1.1, 'TRI0'], [-9.6, 27.6, 1.1, 'TRI0'], [-29.4, 46.6, 1.5, PH], [-5.4, 46.4, 1.8, PH]], BOARD = [[-30.4, 14.6], [-9.4, 23.8]];
const put = (list, at) => list.filter((c) => at[c.id]).map((c) => ({ ...c, x: at[c.id][0], y: at[c.id][1], ...(at[c.id][2] && { print: at[c.id][2] }) }));
const wires = { // points from the part to just before the socket
  screen: [[-31, 0.5, 2.34], [-28.5, 1.6, 2], [-25, 3.4, 1.1], [-21, 5.2, 1.02], [-18, 5.4, 1.05]], light_sensor: [[-28.5, 63, 2.4], [-28.6, 52, 2.3], [-28.4, 45, 2], [-28, 42, 1.5]], battery: [[-5.2, -12.2, 1.02], [-8, -12.2, 1]],
  port: [[0, -58, -2.25], [0, -53, -1.7], [-0.1, -50, 1.4], [-0.5, -47.8, 2.3], [-0.8, -36, 2.32], [-1, -8, 2.32], [-2.2, 2, 2.3], [-5, 5, 2], [-7.4, 5.4, 1.2]], front_camera: [[-4.6, 65, 0.9], [-5, 62, 1.72], [-8, 55, 1.74], [-14, 51, 1.7], [-17, 49.4, 1.4]],
  earpiece: [[-23.6, 53, 0.6], [-23.6, 49.6, 1]], camera_tele: [[14, 61, 0.3], [4, 60.6, 0.5], [-2, 58, 0.8], [-3.6, 53, 1], [-7, 50.4, 1.1], [-11, 49.2, 1.1]], camera_main: [[12, 37, 0.4], [4, 38, 0.6], [-0.6, 40, 0.8], [-2.6, 41, 1]],
  camera_wide: [[0, 43.8, -0.6], [-1, 39, -0.2], [-1.6, 35.6, 0.4], [-2.6, 34.2, 0.8]], buttons_right: [[32.7, 25, 0.5], [31.6, 28.2, 0.9], [18, 28.6, 1.2], [4, 28.6, 1.2], [-3, 28.2, 1.3], [-5, 24, 1.2], [-6.4, 20, 1.2]],
  buttons_left: [[-32.95, 30.4, 0.1], [-32.4, 29, 0.55]], coil: [[-5.4, 6, -2.57], [-5.4, 1, -1.5], [-6, -3, 0.2]],
};

export const spec = {
  ...newer, id: 'pulse13nectar', size: { w: 71.5, h: 146.7, d: 7.7 }, glassIn: 3.25,
  frame: { ...newer.frame, flat: 3.33, lip: 3.57, inset: 0.24, shelf: 2.85, material: 'phone_button' }, back: { material: 'phone_pulse13nectar_back' },
  front: { ...newer.front, active: 3.45, cut: { w: 25, h: 4.7, y: NOTCH, lens: -9.7, sensor: 3.2, r: 1.5, notch: { w: 26.8, h: 5.7, r: 3.2 } } },
  camera: {
    x: -15.1, y: 51.9, w: 37.4, h: 39, r: 9.5, high: 1.5, material: 'phone_bump_glass',
    lenses: [{ name: 'main', x: -22.5, y: -9.7, r: 7.3 }, { name: 'tele', x: -22.5, y: 8.1, r: 7.3 }, { name: 'ultrawide', x: -5.7, y: -0.8, r: 7.3 }],
    extras: { flash: { x: -5.7, y: 12.2, r: 2.9 }, sensor: { x: -5.7, y: -13.7, r: 2.9 }, mic: { x: -0.2, y: -10.7, r: 0.35 } },
  },
  sides: {
    ...newer.sides, screwMm: 6.8, port: { kind: 'pip', w: 7.7, h: 2.6, deep: 7.2 }, sim: { ...newer.sides.sim, y: -9.9 },
    buttons: [{ name: 'button_silent', kind: 'switch', side: 'left', y: 42.5, len: 6, w: 2.9 }, { name: 'button_volume_up', side: 'left', y: 28.8, len: 10.5, w: 2.9 }, { name: 'button_volume_down', side: 'left', y: 14.4, len: 10.5, w: 2.9 }, newer.sides.buttons[3]],
  },
  screenMaterial: 'phone_pulse13nectar_screen', batteryMaterial: 'phone_pulse13nectar_battery', boardMaterial: 'phone_pulse13nectar_board',
  variants: newer.variants.map((v) => ({ ...v, ram: { gb: 6, print: 'RIMECO LP4X 6GB' } })),
  colours: {
    graphite: { back: '#4a4946', bump: '#3b3a38', metal: '#5a5854', band: '#3a3936' }, gold: { back: '#f2dfc2', bump: '#e4cfae', metal: '#edcf9d', band: '#d6bc8d' }, silver: { back: '#eff0ee', bump: '#e0e2e0', metal: '#e8e8e6', band: '#cdcecb' },
    lakeblue: { back: '#7d9abb', bump: '#6c89aa', metal: '#8fa9c6', band: '#6d87a3' }, pinegreen: { back: '#55604f', bump: '#434d3f', metal: '#6b7664', band: '#465041' },
  },

  inside: {
    ...I,
    battery: {
      ...I.battery, outline: [[-31, -47], [26.4, -47], [30.4, -43], [30.4, 27.2], [-3.6, 27.2], [-3.6, -20], [-31, -20]], belly: [13, -7], strips: [[1.5, -14, 7, 62, 1.5, -47, -90], [21.5, -14, 7, 62, 21.5, -47, -90], [12, -6, 7, 62, 12, 27.2, 90]],
      guard: [-5.4, -8, 90, 20], tape: [[13.5, 25.8, 30, 2.4], [11.5, -45.6, 28, 2.4]],
    },
    cameras: [
      { name: 'main', x: 21.8, y: 42.2, w: 18.4, h: 18.2, z: [-2.55, 1.7], comb: 12, lens: [0.7, 0], lensR: 6 }, { name: 'tele', x: 22.5, y: 60, w: 15.6, h: 15.4, cut: 3, z: [-2.55, 1.3], comb: 0, lensR: 6 },
      { name: 'ultrawide', x: 5.7, y: 51.1, w: 14.4, h: 14.4, cut: 1, z: [-2.55, 1.2], comb: 0, lensR: 6 },
    ],
    cameraBars: [[22.4, 51.8, 16, 0.9]], depthSensor: { x: 5.7, y: 38.2, w: 9, h: 7.4 }, flash: { x: 5.7, y: 64.1, w: 9, h: 5 },
    frontCamera: { x: 0.2, y: NOTCH, w: 27, h: 5, z: [-2.45], modules: [{ name: 'camera', x: -9.7, y: NOTCH, w: 6.6, h: 6.2, z: 1.75 }, { name: 'sensor', x: 3.2, y: NOTCH, w: 5, h: 5.4, z: 1.95, window: 3 }, { name: 'dots', x: 9.6, y: NOTCH, w: 6.4, h: 5.6, z: 1.8, window: 2.4 }] },
    speakers: [
      { ...I.speakers[0], outline: [[-28.4, 52], [-6.4, 52], [-6.4, 59], [-10, 62.8], [-14.4, 62.8], [-14.4, 70.2], [-25, 70.2], [-28.4, 65]], mouth: [-18, 70.2, 5, 0.9], vent: [-20, 66] },
      { ...I.speakers[1], print: 'MSP-13N' },
    ],
    motor: { ...I.motor, print: 'MVB-13N' }, simReader: { ...I.simReader, y: -9.9 }, buttonStrips: [I.buttonStrips[0], { ...I.buttonStrips[1], at: [14.4, 28.8, 42.5] }],
    cables: I.cables.map((c) => ({ ...c, pts: wires[c.joint] ?? c.pts })),
    covers: [
      { slot: 'board_cover', z: plate, outline: [[-12.5, 25.8], [-7.6, 25.8], [-7.6, 30.4], [-3.6, 30.4], [-3.6, 48.4], [-31.6, 48.4], [-31.6, 31.6], [-26, 31.6], [-26, 38.6], [-12.5, 38.6]], ridges: [[-20, 43.4, 13, 6], [-8.4, 36.6, 5, 9]], foam: [[-17, 46.2, 5, 1.6], [-5.6, 38, 1.6, 5]] },
      { slot: 'lower_cover', z: plate, outline: [[-14.8, -17.2], [-7.6, -17.2], [-7.6, 13.6], [-20.8, 13.6], [-20.8, 0], [-14.8, 0]], ridges: [[-13, 5.4, 9, 8], [-11.2, -7, 4.6, 6]], foam: [[-15.2, 5.4, 2, 5], [-10, 5.4, 2, 5]] },
      { slot: 'camera_cover', z: 1.95, outline: [[-1.9, 29.4], [31.6, 29.4], [31.6, 54], [29.8, 58], [29.8, 68], [15.4, 68], [15.4, 60.2], [3.4, 60.2], [-1.9, 54.8]], ridges: [[22, 42.6, 15, 14]], foam: [[21.8, 47, 10, 4], [22, 60, 9, 6], [5, 52, 7, 6]] },
    ],
    screws: [
      ...UPPER.map(([x, y, mm, drive]) => ({ id: 'cover', part: 'board_cover', x, y, mm, z: plate + 0.15, under: 0.15, drive })), ...LOWER.map(([x, y]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm: 1.3, z: plate + 0.15, under: 0.15, drive: 'TRI0' })),
      ...[[-0.6, 45, 1.4, 'TRI0'], [0.95, 31.7, 1.4, 'TRI0'], [30.6, 31.2, 1.4, 'TRI0'], [11.4, 42, 1.3, 'TRI0'], [22.4, 66.6, 1.6, PH]].map(([x, y, mm, drive]) => ({ id: 'camera_cover', part: 'camera_cover', x, y, mm, z: 2.1, under: 0.15, drive, ...(y > 60 && { post: false }) })),
      ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.6, z: 0, post: false, drive: PH, headR: 0.95 })), ...screwsOf('earpiece', 0.8, [[-29.6, 66.8, 1.5], [-30, 53.6, 1.5]]),
      ...lengths(I.screws.filter((s) => ['loudspeaker', 'vibration_motor', 'port'].includes(s.id)), { loudspeaker: [1.5, 1.5, 1.5, 1.5], vibration_motor: [1.8, 2.1] }),
    ],
  },

  board: {
    ...B, seed: 23, outline: [[-32.2, -18.6], [-7.2, -18.6], [-7.2, 29.5], [-3.2, 29.5], [-3.2, 48.6], [-32.2, 48.6], [-32.2, 12.5], [-30.4, 12.5], [-30.4, 4.7], [-32.2, 4.7]],
    holes: [...LOWER, ...UPPER].map(([x, y]) => ({ x, y, r: 1.2 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'front_camera', x: -17, y: 46.4, n: 24 }, { joint: 'camera_tele', x: -11, y: 46.4, n: 20 }, { joint: 'earpiece', x: -23.6, y: 46.4, n: 10 }, { joint: 'light_sensor', x: -28, y: 39, n: 10, a: 90 }, { joint: 'camera_main', x: -5.6, y: 41, n: 24, a: 90 }, { joint: 'camera_wide', x: -5.6, y: 34.2, n: 24, a: 90 },
      { joint: 'buttons_right', x: -9.4, y: 20, n: 8, a: 90 }, { joint: 'coil', x: -9.4, y: -4.6, n: 8, a: 90 }, { joint: 'buttons_left', x: -29.4, y: 27.4, n: 8, a: 90 }, { joint: 'screen', x: -15.2, y: 5.4, n: 30, a: 90 }, { joint: 'battery', x: -11, y: -11.4, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'port', x: -10, y: 5.4, n: 32, a: 90 },
    ],
    faces: {
      front: {
        density: 0.92, keep: [[-32.2, -18.6, -15.5, -2.2]],
        chips: put(B.faces.front.chips, { storage: [-19.6, 36.2], charge: [-21.6, 25.4], amp: [-13.6, 24.6], nfc: [-29.4, 18.6], display_power: [-27.6, 10.4], sensor_power: [-23.4, 10.4], motion: [-28, 5.8], secure: [-24, 2.4], sound: [-14.6, 18], buck: [-12.9, -3.2], wireless: [-13.2, 0.9] }).filter((c) => c.id !== 'wireless'),
        coils: [[-17.4, 27.4], [-17.4, 25], [-17.4, 22.6], [-24.9, 21.4]].map(([x, y]) => ({ x, y, w: 1.7, h: 1.9 })), cans: [{ ...B.faces.front.cans[0], x: -22.6, y: 17 }],
      },
      inner: {
        density: 0.92, chips: put(B.faces.inner.chips, { processor: [-18.5, 19, 'PIT-15'], ram: [-18.5, 19], power: [-19.6, 4], power2: [-20.4, 30.6], boot: [-12.9, 30.6], front_end: [-21, 40], codec: [-20, -12] }),
        coils: [...[-1, 1.5, 4, 6.5, 9].flatMap((y) => [[-25.2, y], [-14, y]]), [-24.4, 10.8], [-26, -13.5], [-14.8, -13.5]].map(([x, y]) => ({ x, y, w: 2, h: 1.6, t: 0.72 })),
      },
      radio: {
        density: 0.92, keep: [[-25.4, 12.3, -11.6, 25.7]],
        chips: put(B.faces.radio.chips, { modem: [-19.6, 4, 'QUORK SD60M'], radio_power: [-22, 31], transceiver: [-20.4, 40.1], transceiver2: [-12.6, 39.3], front_end1: [-26.6, 41.6], front_end2: [-26.6, 9.6], locator: [-14.2, -14.6], front_end3: [-23.6, -15], front_end4: [-11.4, 4] }),
        cans: [{ ...B.faces.radio.cans[0], y: -6.6 }],
      },
    },
    wetSpots: [[-12.6, 0.6, 6, 1.2], [-22, 13.4, 6, 1.2], [-13.6, 11, 5, 1.6]], short: { side: 'front', x: -17.4, y: 20.2 }, scrape: [-17.4, 22, 24, 6],
  },
};
