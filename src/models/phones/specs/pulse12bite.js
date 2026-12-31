// Mango Pulse 12 mini (names.companies.mango.devices.pulse12bite): the first mini. Body of the 13 mini with the flat sides, wide notch and screen-mounted ear speaker of the Pulse 12.
// Every size measured on a straight photo of the real one opened. Inside: the board starts wide at the top and runs down the left side with the SIM reader soldered to its foot.
import { screwsOf } from '../resize.js';
import { spec as nectar } from './pulse15nectar.js';
import { put, spec as big } from './pulse12.js';
import { base as next } from './pulse13bite.js';

const I = next.inside, B = big.inside, F = nectar.board.faces, NOTCH = 59.6, PH = 'PH000', plate = 1.35;
const UPPER = [[-24.2, 38.3, 1], [-23.8, 45.2, 1], [4.6, 41.6, 1], [-8.2, 34.6, 1], [9, 34.6, 1]], LOWER = [[-25, -12.4, 1.25]], BOARD = [[-25.6, 31], [-25.4, -19.6]];
const ROUTES = {
  battery: [[-10.9, -1.2, 1.02], [-12, -1.2, 1]], screen: [[-27.6, -17.6, 2.3], [-24, -17.5, 1.9], [-20, -17.3, 1.2], [-16.2, -16.4, 1.05]],
  port: [[0, -52, -2.25], [0, -49.4, -1.7], [-0.1, -46.4, 1.4], [-0.6, -44.2, 2.3], [-1.8, -38, 2.32], [-4, -22, 2.32], [-6.2, -11, 2.32], [-8.8, -8.6, 2.1], [-10.9, -8.2, 1.3]],
  front_camera: [[-9, 56.6, -1.4], [-9, 53, -0.6], [-9.6, 48.6, 0.3], [-10.8, 45.8, 0.9], [-11, 43.4, 1]], light_sensor: [[-19.4, 50.8, 1.3], [-19.4, 48.6, 1.9], [-19.4, 45.8, 1.7], [-19.4, 43.6, 1.1]],
  camera_main: [[14.2, 38.4, 0.4], [9, 38.2, 0.6], [5, 37.6, 0.8], [2.6, 37.5, 1]], camera_wide: [[15.8, 53, 0.2], [10, 51.6, 0.3], [2.4, 49.6, 0.3], [-1.8, 46.6, 0.5], [-2.4, 43.6, 0.9]],
  buttons_right: [[29, 27, 0.5], [28.2, 30.4, 0.9], [18, 31.3, 1.2], [4, 31.3, 1.2], [-7.4, 31.2, 1.25], [-10, 29.6, 1.25], [-10.8, 27, 1.2]], coil: [[-8.9, 10, -2.57], [-9.2, 15, -1.5], [-9.7, 19.2, 0.2]],
};
const lower = (list) => list.map((c) => ({ ...c, x: c.x - 0.9 }));

export const spec = {
  ...next, id: 'pulse12bite', size: { w: 64.2, h: 131.5, d: 7.4 }, glassIn: big.glassIn, frame: big.frame, back: { material: 'phone_pulse12bite_back', curve: 0.45 },
  front: { ...big.front, active: 3.3, cut: { ...big.front.cut, w: 31.4, y: NOTCH, notch: { ...big.front.cut.notch, w: 33.2 } }, earpiece: { ...big.front.earpiece, y: NOTCH + 0.5 } },
  camera: { ...big.camera, x: -12.95, y: 46.1, lenses: big.camera.lenses.map((l) => ({ ...l, x: l.x + 3.65 })), extras: { flash: { x: -7.05, y: 0.2, r: 2.6 }, mic: { x: -7.05, y: 7.8, r: 0.9 } } },
  sides: { ...next.sides, screwMm: 6.7, sim: { ...next.sides.sim, y: -30 } },
  screenMaterial: 'phone_pulse12bite_screen', batteryMaterial: 'phone_pulse12bite_battery', boardMaterial: 'phone_pulse12bite_board', variants: big.variants, colours: big.colours,

  inside: {
    ...I, z: B.z, simReader: { x: -19.6, y: -30, w: 16.4, h: 15.4 },
    battery: {
      ...I.battery, outline: [[-9.3, -43], [26, -43], [26, 29.6], [-9.3, 29.6]], belly: [9, -7], bellyR: [15, 30], guard: [-10.4, -26, 90, 20], tape: [[8.4, 28.2, 28, 2.4], [8.4, -41.6, 28, 2.4]],
      strips: [[-4, -24, 7, 34, -4, -43, -90], [8.4, -24, 11, 34, 8.4, -43, -90], [20.8, -24, 7, 34, 20.8, -43, -90], [-1, 12, 9, 32, -1, 29.6, 90], [17.6, 12, 9, 32, 17.6, 29.6, 90]],
    },
    cameras: [{ ...B.cameras[0], x: 20.9, y: 39.9, w: 13.4, h: 14.6, lens: [-1.35, -0.8] }, { ...B.cameras[1], x: 21, y: 53.6, w: 11, lens: [-1.45, -0.5] }], cameraBars: [[13, 48.6, 5, 1]], flash: { x: 7.05, y: 46.3, w: 6, h: 4.6 },
    frontCamera: { ...B.frontCamera, y: NOTCH - 0.8, modules: B.frontCamera.modules.map((m) => ({ ...m, y: NOTCH })) },
    speakers: [
      { ...B.speakers[0], outline: [[-28.4, 45.6], [4.4, 45.6], [4.4, 54.2], [-17, 54.2], [-17, 58.8], [-22.4, 58.8], [-28.4, 52.8]], mouth: [-1, 54.2, 9, 0.8], vent: [-10, 49.8] },
      { ...I.speakers[1], print: 'MSP-12' },
    ],
    motor: { ...I.motor, print: 'MVB-12', x: -19, y: -48.4, w: 15, h: 10 }, antennas: [[-23.4, -58.7, 5.4, 4, 0.2], [-22.6, 53.4, 7.4, 11.6, 0.2]],
    cables: I.cables.filter((c) => c.joint !== 'sim_reader' && c.joint !== 'earpiece').map((c) => ({ ...c, w: { light_sensor: 3, front_camera: 4, camera_wide: 3.2 }[c.joint] ?? c.w, pts: ROUTES[c.joint] ?? c.pts })),
    covers: [
      { slot: 'board_cover', z: plate, outline: [[-26.4, 36.6], [-11, 36.6], [-11, 32.8], [10.8, 32.8], [10.8, 39], [7, 39], [7, 43.4], [-17.2, 43.4], [-17.2, 46.8], [-26.4, 46.8]], ridges: [[-10, 40, 16, 1.8], [1, 35, 9, 1.8]], foam: [[-14, 41, 8, 2], [-1, 36, 6, 2]] },
      { slot: 'lower_cover', z: plate, outline: [[-17.6, -21.6], [-11.2, -21.6], [-11.2, 1.8], [-17, 1.8], [-17, -5], [-26.6, -5], [-26.6, -14.4], [-17.6, -14.4]], ridges: [[-14.2, -9, 3, 12]], foam: [[-13.4, -16, 2, 5], [-13.4, -2, 2, 4]] },
      { slot: 'camera_cover', z: 1.95, outline: [[11, 32.5], [28.2, 32.5], [28.2, 47.6], [27, 49], [27, 59], [22.6, 59], [22.6, 62], [19.2, 62], [19.2, 59], [16.2, 59], [16.2, 47.6], [11, 47.6]], ridges: [[21, 40, 11, 12], [21.6, 53.4, 7, 7]], foam: [[21, 42, 10, 5], [21, 54, 7, 5]] },
    ],
    screws: [
      ...UPPER.map(([x, y, mm]) => ({ id: 'cover', part: 'board_cover', x, y, mm, z: plate + 0.15, under: 0.15, drive: 'TRI0' })), ...LOWER.map(([x, y, mm]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm, z: plate + 0.15, under: 0.15, drive: 'TRI0' })),
      ...[[12.4, 34], [20.9, 60.9]].map(([x, y]) => ({ id: 'camera_cover', part: 'camera_cover', x, y, mm: 1.6, z: 2.1, under: 0.15, drive: PH })), ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.6, z: 0, post: false, drive: PH, headR: 0.95 })),
      ...[[-26.8, 55.8, 1.6, PH], [-27, 47.6, 1.6, PH], [5.6, 52.6, 1.8, 'TRI0'], [-15.4, 55.6, 1.1, 'TRI0']].map(([x, y, mm, drive]) => ({ id: 'earpiece', part: 'earpiece', back: true, x, y, mm, z: 2.65 - mm, drive })),
      ...I.screws.filter((s) => s.id === 'loudspeaker' || s.id === 'port'), ...screwsOf('vibration_motor', 0.9, [[-25, -41, 1.3], [-12.8, -41, 2.1], [-18.4, -55, 1.6]]),
    ],
    screen: { ...I.screen, sheet: [[-23.4, -54], [24.4, -54], [24.4, 44.4], [-23.4, 44.4]], sensor: { x: 10.4, y: 53.2 } },
  },

  board: {
    ...next.board, seed: 122, outline: [[-27.4, -37.9], [-11, -37.9], [-11, 32.6], [11, 32.6], [11, 43.6], [-27.4, 43.6]],
    holes: [...UPPER.filter(([, y]) => y < 44), ...LOWER].map(([x, y]) => ({ x, y, r: 1.2 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'light_sensor', x: -19.4, y: 41.2, n: 24 }, { joint: 'front_camera', x: -11, y: 41, n: 24 }, { joint: 'camera_wide', x: -2.4, y: 41.4, n: 24 }, { joint: 'camera_main', x: -2.2, y: 37.5, n: 24 },
      { joint: 'buttons_right', x: -12.6, y: 26.4, n: 8, a: 90 }, { joint: 'coil', x: -12.6, y: 20.2, n: 8, a: 90 }, { joint: 'buttons_left', x: -24.6, y: -8, n: 8, a: 90 },
      { joint: 'battery', x: -13.4, y: -1.2, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'port', x: -13.4, y: -8.2, n: 32, a: 90 }, { joint: 'screen', x: -13.4, y: -16.2, n: 30, a: 90 },
    ],
    faces: {
      front: {
        density: 0.92, keep: [[-28, -37.7, -11.2, -22.2]], chips: put(F.front.chips, { storage: [-20.6, 24.6], charge: [-23.4, 14.6], sound: [-15.4, 14.8], amp: [-13.6, 10.4], secure: [-17.6, 10.6], nfc: [-24.2, 7.6], sensor_power: [-24.6, 1], buck: [-19.4, -2.2], motion: [-18.4, -11.4], wireless: [-18.6, -7.4], display_power: [-20.4, -19] }),
        coils: next.board.faces.front.coils.map((c) => ({ ...c, x: c.x - 0.8 })), cans: lower(next.board.faces.front.cans),
      },
      inner: {
        density: 0.92, chips: put(F.inner.chips, { processor: [-19, 12, 'PIT-14'], ram: [-19, 12], power: [-19, -4.6], power2: [-19, 23.6], boot: [-13.8, 23.6], front_end: [-18.6, 36.6], codec: [-16, -17.6] }).concat({ id: 'camera_power', x: -2.4, y: 38, w: 4.4, h: 4.2, t: 0.6, print: 'PM616' }),
        coils: lower(next.board.faces.inner.coils),
      },
      radio: {
        density: 0.92, keep: [[-26, 5.3, -12, 18.7]], chips: put(F.radio.chips, { modem: [-19, -4.6, 'QUORK SD55M'], radio_power: [-19.4, 23], transceiver: [-18.4, 37], transceiver2: [-3, 38], front_end1: [-24.4, 28], front_end2: [-13.6, 28], front_end3: [-24.4, -14.6], locator: [-13.8, -18.8] }),
        cans: lower(next.board.faces.radio.cans),
      },
    },
    wetSpots: next.board.wetSpots.map(([x, ...r]) => [x - 0.8, ...r]),
  },
};
