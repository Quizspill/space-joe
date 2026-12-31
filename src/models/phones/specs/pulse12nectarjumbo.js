// Mango Pulse 12 Pro Max (names.companies.mango.devices.pulse12nectarjumbo): the big one of its year. Unlike its sisters it has a short main board of its own with the SIM reader halfway down
// and an L-shaped battery that runs on below it. Every size measured on a straight photo of the real one opened.
import { screwsOf } from '../resize.js';
import { spec as nectar } from './pulse15nectar.js';
import { put } from './pulse12.js';
import { spec as small } from './pulse12nectar.js';

const I = small.inside, F = nectar.board.faces, DY = 7.05, NOTCH = 74.45, PH = 'PH000', plate = 1.35, up = ([x, y, ...r]) => [x, y + DY, ...r], down = ([x, y, ...r]) => [x, y - DY, ...r];
const UPPER = [[-31.4, 55.4, 1.1], [-17, 52.7, 1.1], [-14.6, 39.9, 1.1], [1, 40, 1.1]], LOWER = [[-17.4, 24.6, 1.1], [-26.4, 15.6, 1.1], [-31.9, 3.2, 1.1], [-17.3, 3.2, 1.1]], BOARD = [[-32.3, 26], [-7.6, 47]];
const coils = (l, w, h) => l.map(([x, y]) => ({ x, y, w, h, t: 0.72 }));

export const spec = {
  ...small, id: 'pulse12nectarjumbo', size: { w: 78.1, h: 160.8, d: 7.4 }, corner: { r: 11, ramp: 0.35 }, back: { material: 'phone_pulse12nectarjumbo_back' },
  front: { ...small.front, cut: { ...small.front.cut, y: NOTCH }, earpiece: { ...small.front.earpiece, y: NOTCH + 0.5 } },
  camera: {
    x: -18.5, y: 58.7, w: 33, h: 35, r: 9.4, high: 1.5, material: 'phone_bump_glass',
    lenses: [{ name: 'main', x: -26.4, y: -9.1, r: 6.8 }, { name: 'tele', x: -26.4, y: 8.5, r: 6.8 }, { name: 'ultrawide', x: -10.6, y: -0.4, r: 6.8 }],
    extras: { flash: { x: -10.6, y: 11.7, r: 2.9 }, sensor: { x: -10.6, y: -12.7, r: 2.9 }, mic: { x: -4.9, y: -9.1, r: 0.4 } },
  },
  sides: {
    ...small.sides, screwMm: 6.7, sim: { ...small.sides.sim, y: -9 }, bands: { top: [-19.6], left: [-64, 64], bottom: [-19.6], right: [-64, 64] },
    buttons: small.sides.buttons.map((b) => ({ ...b, y: { button_silent: 47.8, button_volume_up: 32.6, button_volume_down: 20, button_power: 27.4 }[b.name] })),
  },
  screenMaterial: 'phone_pulse12nectarjumbo_screen', batteryMaterial: 'phone_pulse12nectarjumbo_battery', boardMaterial: 'phone_pulse12nectarjumbo_board',

  inside: {
    ...I,
    battery: {
      ...I.battery, outline: [[-28.6, -53.5], [33, -53.5], [33, 34], [-12, 34], [-12, -18.6], [-28.6, -18.6]], belly: [12, -8], bellyR: [15, 34],
      strips: [[-20.4, -36, 9, 30, -20.4, -53.5, -90], [-1.6, -10, 8, 78, -1.6, -53.5, -90], [22.6, -10, 8, 78, 22.6, -53.5, -90], [10.4, -10, 8, 78, 10.4, 34, 90]], guard: [-13.7, 18, 90, 20], tape: [[10.4, 32.6, 34, 2.4], [2, -52.1, 40, 2.4]],
    },
    cameras: [
      { name: 'main', x: 26.4, y: 49.6, w: 14.2, h: 15, z: [-2.55, 1.7], comb: 10, lens: [0, 0], lensR: 5.6 }, { name: 'tele', x: 26.4, y: 66.8, w: 11, h: 10, z: [-2.55, 1.5], comb: 0, lens: [0, 0.4], lensR: 4 },
      { name: 'ultrawide', x: 10.6, y: 58.3, w: 11, h: 11, z: [-2.55, 1.2], comb: 0, lens: [0, 0], lensR: 3.7 },
    ],
    cameraBars: [[17.4, 61.4, 8, 1]], flash: { x: 10.6, y: 67.2, w: 6, h: 4 }, depthSensor: { x: 10.6, y: 46, w: 6, h: 7 },
    frontCamera: { ...I.frontCamera, y: I.frontCamera.y + DY, modules: I.frontCamera.modules.map((m) => ({ ...m, y: NOTCH })) },
    speakers: [
      { ...I.speakers[0], outline: [[-35.3, 60.4], [4.4, 60.4], [4.4, 69], [-19.2, 69], [-19.2, 73.6], [-29.3, 73.6], [-35.3, 67.6]], mouth: up(I.speakers[0].mouth), vent: up(I.speakers[0].vent) },
      { slot: 'loudspeaker', print: 'MSP-12J', label: [20.4, -68, 10, 5], outline: [[10.6, -77], [29.4, -77, 3], [35.2, -71.2, 3], [35.2, -58.2], [10.6, -58.2]], z: I.speakers[1].z, mouth: [16, -77.1, 11, 1.1], vent: [26.4, -62.4], contacts: [[12.2, -73.2], [12.2, -71.3]] },
    ],
    motor: { print: 'MVB-12J', x: -16.4, y: -62.4, w: 19, h: 12, z: I.motor.z }, simReader: { x: -27, y: -9, w: 17, h: 15.6, own: true },
    portFlex: { ...I.portFlex, ...Object.fromEntries(['outline', 'plates', 'mics', 'tiny'].map((k) => [k, I.portFlex[k].map(down)])), sockets: I.portFlex.sockets.map((s) => ({ ...s, y: s.y - DY })) },
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: 18, to: 37, at: [27.4] }, { slot: 'buttons_left', side: 'left', from: 13, to: 51, at: [20, 32.6, 47.8] }],
    fingers: [[35.75, 14, 90], [35.75, 2, 90], [35.75, -22, 90], [35.75, -46, 90], [1.6, 77.05, 0], [-24, -77.05, 0]], antennas: [[-28.6, -73, 8, 4.8, 0.2], [-28.4, 67.4, 10, 13, 0.2]],
    cables: [
      { joint: 'screen', w: 4, pts: [[-34.7, 9, 2.3], [-31.6, 9.1, 1.9], [-27.6, 9.3, 1.3], [-23.8, 9.4, 1.05]] }, { joint: 'light_sensor', w: 3, pts: [[-26, 61.6, 1.3], [-26, 59.4, 1.9], [-26, 57.4, 1.7], [-26, 55.4, 1.1]] },
      { joint: 'battery', w: 3, pts: [[-13.5, 18.6, 1.02], [-14.7, 18.6, 1]] }, { joint: 'port', w: 6, pts: [[0, -63.05, -2.25], [0, -60.25, -1.7], [-0.2, -57.5, 1.4], [-0.8, -55, 2.3], [-2.4, -46, 2.32], [-4, -24, 2.32], [-4.8, -4, 2.32], [-6.6, 5, 2.32], [-10.4, 9, 2.2], [-14.8, 9.6, 1.3]] },
      { joint: 'front_camera', w: 4, pts: [[-9, 71.4, -1.4], [-9, 68, -0.6], [-9.6, 64, 0.3], [-10.4, 60.4, 0.9], [-10.6, 57.8, 1]] }, { joint: 'camera_main', w: 3.2, pts: [[18.8, 47, 0.4], [11, 47, 0.6], [4.8, 47, 0.8], [2, 47, 1]] },
      { joint: 'camera_wide', w: 3.2, pts: [[5.6, 60.8, 0.2], [2.4, 61.2, 0.3], [-1.2, 60.2, 0.5], [-2.2, 57.6, 0.9]] },
      { joint: 'buttons_right', w: 1.8, pts: [[35.9, 33.6, 0.5], [35.1, 35.6, 0.9], [20, 36, 1.2], [2, 36, 1.2], [-9.4, 35.8, 1.25], [-12.4, 34.6, 1.25], [-14.6, 32.8, 1.2]] }, { joint: 'buttons_left', w: 1.5, pts: [[-36.2, 38.6, 0.1], [-35.5, 37.2, 0.4], [-34.2, 36.2, 0.7]] },
      { joint: 'coil', w: 2, pts: [[-13, 12.4, -2.57], [-13.3, 20, -1.6], [-13.6, 25, -0.6], [-14.4, 28.4, 0.2]] }, { joint: 'vibration_motor', w: 2.4, pts: [[-7, -63, -1.5], [-5.4, -63.05, -1.45]] }, { joint: 'sim_reader', w: 3, pts: [[-24.6, -1.4, 0.5], [-24.6, 0.9, 1]] },
    ],
    covers: [
      { slot: 'board_cover', z: plate, outline: [[-32.9, 50.2], [-4.4, 50.2], [-4.4, 42.2], [-16.4, 42.2], [-16.4, 38], [2.7, 38], [2.7, 58.2], [-32.9, 58.2]], ridges: [[-8, 54.6, 12, 2]], foam: [[-26, 53, 8, 3], [-1, 47, 3, 7]] },
      { slot: 'lower_cover', z: plate, outline: [[-33.3, 1], [-15.4, 1], [-15.4, 26.2], [-19.4, 26.2], [-19.4, 17.6], [-28.4, 17.6], [-28.4, 13.6], [-23, 13.6], [-23, 5.4], [-33.3, 5.4]], ridges: [[-19.2, 9.4, 3, 7]], foam: [[-20.6, 9.4, 2, 7], [-17.4, 18, 2, 5]] },
      { slot: 'camera_cover', z: 1.95, outline: [[3.8, 38.2], [34.2, 38.2], [34.2, 60.4], [33, 62.8], [33, 74.4], [18.4, 74.4], [18.4, 69.2], [3.8, 69.2]], ridges: [[26, 50, 11, 15]], foam: [[24, 48, 10, 6], [26, 67, 7, 5], [10.6, 58, 6, 6]] },
    ],
    screws: [
      ...UPPER.map(([x, y, mm]) => ({ id: 'cover', part: 'board_cover', x, y, mm, z: plate + 0.15, under: 0.15, drive: 'TRI0' })), ...LOWER.map(([x, y, mm]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm, z: plate + 0.15, under: 0.15, drive: 'TRI0' })),
      ...[[5.4, 66.8], [17.65, 56], [5.4, 50.6], [17.2, 40.4], [20, 72.9]].map(([x, y]) => ({ id: 'camera_cover', part: 'camera_cover', x, y, mm: 1.5, z: 2.1, under: 0.15, drive: 'TRI0' })),
      ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.6, z: 0, post: false, drive: PH, headR: 0.95 })),
      ...[[-33.6, 70.6, 1.3, PH], [-33.9, 62.4, 1.3, PH], [5.6, 67.4, 1.8, 'TRI0'], [-17.6, 70.4, 1.1, 'TRI0']].map(([x, y, mm, drive]) => ({ id: 'earpiece', part: 'earpiece', back: true, x, y, mm, z: 2.65 - mm, drive })),
      ...screwsOf('loudspeaker', 1.1, [[12.6, -56.6, 1.4], [31.6, -56.6, 1.4], [33.3, -73.2, 1.4], [9.2, -65.6, 1.4]]), ...screwsOf('vibration_motor', 0.9, [[-27.4, -58.8, 2.8], [-27.4, -66.4, 2.8], [-22.4, -70, 1.4]]),
      ...screwsOf('sim_reader', 0.7, [[-16.6, -4, 1.1], [-16.6, -14, 3.8]]).map((s) => ({ ...s, drive: 'TRI0' })), ...I.screws.filter((s) => s.id === 'port').map((s) => ({ ...s, y: s.y - DY })),
    ],
    screen: { ...I.screen, sheet: [[-30, -68], [31, -68], [31, 59], [-30, 59]], driver: { ...I.screen.driver, x: 14 }, hooks: [[35.7, 1, 0], [35.7, -18, 0], [-4, 77.1, 90], [24.6, 75.2, 45]], pads: [[34.3, 14], [34.3, 2], [34.3, -22], [34.3, -46], [-24, -75.8]], sensor: { x: 10.4, y: 68 } },
  },

  board: {
    seed: 121, z: [0, -0.45], stack: { z: [-1.95, -2.3] }, outline: [[-33.8, 0.6], [-15.2, 0.6], [-15.2, 37.6], [3, 37.6], [3, 58.8], [-33.8, 58.8]],
    holes: [...UPPER, ...LOWER].map(([x, y]) => ({ x, y, r: 1.2 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'light_sensor', x: -26, y: 53, n: 24 }, { joint: 'front_camera', x: -10.6, y: 55, n: 24 }, { joint: 'camera_wide', x: -2.2, y: 55, n: 24 }, { joint: 'camera_main', x: -0.8, y: 47, n: 24, a: 90 },
      { joint: 'buttons_right', x: -16.8, y: 32.4, n: 8, a: 90 }, { joint: 'buttons_left', x: -32.4, y: 36, n: 8, a: 90 }, { joint: 'coil', x: -16.8, y: 28.4, n: 8, a: 90 },
      { joint: 'port', x: -17.4, y: 9.6, n: 32, a: 90 }, { joint: 'battery', x: -17.4, y: 18.6, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'screen', x: -21, y: 9.4, n: 30, a: 90 }, { joint: 'sim_reader', x: -24.6, y: 3, n: 10 },
    ],
    faces: {
      front: {
        density: 0.92, chips: put(F.front.chips, { storage: [-24.8, 33.6], charge: [-30.4, 45.6], sound: [-24.8, 45.6], amp: [-29.4, 22.6], secure: [-24.8, 22.8], nfc: [-31.4, 18.4], sensor_power: [-31.4, 11.2], buck: [-26.8, 9.6], motion: [-20.2, 40.4], wireless: [-20, 46.6], display_power: [-20.8, 22] }),
        coils: coils([[-31.6, 41], [-29.4, 41], [-27.2, 41]], 1.7, 1.9), cans: [{ ...F.front.cans[0], x: -11.6, y: 46, w: 5.6, h: 5.6 }],
      },
      inner: {
        density: 0.92, chips: put(F.inner.chips, { processor: [-24.6, 38, 'PIT-14'], ram: [-24.6, 38], power: [-25, 24], power2: [-10.4, 53], boot: [-20.4, 48.2], front_end: [-26, 51.4], codec: [-26.4, 8.6] }).concat({ id: 'camera_power', x: -2.4, y: 52.6, w: 4.4, h: 4.2, t: 0.6, print: 'PM616' }),
        coils: coils([...[20, 22.6, 27.8].flatMap((y) => [[-30.2, y], [-20, y]]), [-10, 42], [-7.2, 42], [-4.4, 42]], 2, 1.6),
      },
      radio: {
        density: 0.92, keep: [[-31.6, 31.3, -17.6, 44.7]], chips: put(F.radio.chips, { modem: [-24.8, 24, 'QUORK SD55M'], radio_power: [-21, 10], transceiver: [-24.6, 52.4], transceiver2: [-9.4, 53], front_end1: [-2.4, 53], front_end2: [-2.4, 45.6], front_end3: [-28.4, 10], locator: [-12.6, 43.6] }),
        cans: [{ ...F.radio.cans[0], x: -24.6, y: 4, w: 8, h: 4.4 }],
      },
    },
    wet: 'port', wetSpots: [[-26, 5.8, 3, 1.4], [-26.8, 26.4, 5, 1], [-24.6, 41, 5, 1]], short: { side: 'front', x: -24, y: 26 }, scrape: [-29, 14, 24, 5],
  },
};
