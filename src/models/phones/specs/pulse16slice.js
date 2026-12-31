// Mango Pulse 16 Slice (names.companies.mango.devices.pulse16slice): the cheaper one of its year. The flat-sided body with the notch, one big camera standing
// alone in the back glass, a narrow board along the right edge, a long battery and no magnets in the back. Views and signs as in pulse15.js.
import { resize, screwsOf } from '../resize.js';
import { older } from './pulse14.js';
import { spec as newer } from './pulse15.js';
import { spec as sister } from './pulse16.js';

const base = older(resize(newer, 71.5, 146.7).spec, 'pulse16slice', {}), I = base.inside, B = base.board, cover = 2.1, top = 0.95, LX = -22.8, LY = 59.9;
const COVERS = [[30.3, 43.9, 1.3, 'board_cover'], [20, 43.9, 1, 'board_cover'], [30.4, 38.6, 1, 'middle_cover'], [30.2, -17.5, 1.3, 'lower_cover'], [16.9, -19.5, 1.3, 'lower_cover']];
const BOARD_SCREWS = [[16.9, 29.2], [30.6, 15.6], [30.4, -9.6], [16.9, -28.4], [30.4, -28.4]];
const box = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], buttons = Object.fromEntries(base.sides.buttons.map((b) => [b.name, b]));

export const spec = {
  ...base, back: { material: 'phone_pulse16slice_back', curve: 0.45 },
  camera: { // no island: one ringed lens on its own foot, microphone and lamp in the glass beside it
    x: LX, y: LY, w: 16, h: 16, r: 8, ramp: 0, soft: 0.3, high: 1.35, material: 'phone_bump_glass',
    lenses: [{ name: 'main', x: LX, y: 0, r: 7.4 }], extras: { flash: { x: -6.2, y: 0, r: 1.9, flat: true }, mic: { x: -11.6, y: 0, r: 0.7, flat: true } },
  },
  sides: {
    ...base.sides, screwMm: 7.8, port: newer.sides.port, sim: { ...base.sides.sim, y: -39 },
    buttons: [{ ...buttons.button_volume_up, name: 'button_action', y: 42.4, len: 6.6 }, buttons.button_volume_up, buttons.button_volume_down, buttons.button_power],
  },
  boardMaterial: 'phone_pulse16slice_board', variants: sister.variants,
  colours: { white: { back: '#f6f6f4', bump: '#dcdcd9', metal: '#e4e4e1', band: '#d3d3cf' }, black: { back: '#35373a', bump: '#292b2d', metal: '#3c3f42', band: '#2a2c2e' } },

  inside: {
    ...I, magnets: undefined,
    lid: { ...I.lid, films: [[-21, 35, 15, 26], [23.4, 38, 14, 34], [0, -42, 52, 20, 2], [14, -60, 26, 12], [-16, -60, 20, 12]], leads: [{ w: 3.4, pts: [[-6.2, 57.2, 2.72], [-4, 48, 2.72], [5, 36, 2.72], [11, 24, 2.72], [13, 15, 2.6]] }] },
    battery: {
      ...I.battery, outline: box(-30.8, 14, -51.5, 46.4), belly: [-8.4, -4], bellyR: [15, 34],
      strips: [[-8.4, -3, 40, 92, -24, -51.5, -90]], guard: [-8, 47.3, 0, 26], tape: [[-8.4, 45, 36, 2.4], [-8.4, -50.2, 40, 2]],
    },
    cameras: [{ name: 'main', x: LX, y: LY, w: 13.6, h: 13.6, z: [-2.1, 1.65], comb: 12, print: 'MCM-48S', lensR: 5.9 }],
    cameraPlate: { z: 2.35, outline: box(-30, -15.6, 49.3, 67.2), field: [LX, 51.5, 9, 2.6] }, cameraBars: [[LX, 67.9, 2, 1.6], [-15, 64, 1.8, 1.6], [-15, 52, 1.8, 1.6]],
    speakers: I.speakers.map((s) => (s.print ? { ...s, print: 'MSP-16S' } : s)), motor: { ...I.motor, print: 'MVB-16S' }, flash: { x: -6.2, y: LY, w: 8, h: 5 }, simReader: { ...I.simReader, y: -39 },
    buttonStrips: [I.buttonStrips[0], { slot: 'buttons_left', side: 'right', from: 6, to: 46, at: [buttons.button_volume_down.y, buttons.button_volume_up.y, 42.4] }],
    cables: [
      ...I.cables.filter((c) => ['screen', 'light_sensor', 'port', 'vibration_motor'].includes(c.joint)), { joint: 'battery', w: 3, pts: [[13.6, -14, 1.5], [15.6, -14, 1.82]] },
      { joint: 'front_camera', w: 3, pts: [[5, 65.6, 0.4], [6.4, 59, 1.4], [9, 55, 2], [15, 53.6, 2.05], [21, 53.6, 2], [22.6, 51.3, 1.82]] }, { joint: 'earpiece', w: 2.2, pts: [[28, 53.6, 1.2], [28, 52.6, 1.6], [28, 51.3, 1.82]] },
      { joint: 'camera_main', w: 3, pts: [[-16.4, 57, 0.4], [-11, 53, 1.3], [0, 50.6, 1.7], [12, 50.4, 1.7], [16.2, 48.4, 1.7], [17, 45.4, 1.75], [18.4, 43.4, 1.8], [19, 42.5, 1.82]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-32.7, 28, 0.5], [-31.9, 44.4, 1.6], [-26, 47.4, 2.3], [0, 47.6, 2.4], [10, 47, 2.45], [13.2, 43.6, 2.45], [13.4, 37, 2.45], [13.8, 34.2, 2.4], [15.4, 33.4, 1.84]] },
      { joint: 'buttons_left', w: 1.5, pts: [[33, 38, 0.1], [32.4, 36.4, 1.3], [30.8, 35.6, 1.75]] }, { joint: 'coil', w: 2.6, pts: [[14, 9, 2.4], [20, 18, 2.4], [24, 26, 2.4], [24, 28, 2.25], [24, 30.3, 1.9]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, outline: box(18.8, 31.4, 42.7, 50.2), ridges: [[25, 47, 9, 3]], foam: [[22.6, 47.4, 4, 1.4]] },
      { slot: 'middle_cover', z: cover, outline: [[15.8, 30.9], [27.2, 30.9], [27.2, 36.6], [31.6, 36.6], [31.6, 40.8], [15.8, 40.8]], ridges: [[22, 36, 8, 3.6]], foam: [[24, 33.4, 2.6, 1.2]] },
      { ...I.covers.find((c) => c.slot === 'lower_cover'), outline: [[15.6, -24.4], [31.7, -24.4], [31.7, -15.6], [27.6, -15.6], [27.6, -11.6], [15.6, -11.6]] }, ...I.covers.filter((c) => c.side === 'screen'),
    ],
    screws: [
      ...COVERS.map(([x, y, mm, part]) => ({ id: { board_cover: 'cover', middle_cover: 'middle_cover', lower_cover: 'lower_cover' }[part], part, x, y, mm, z: cover + 0.15, under: 0.15, drive: 'TRI0' })), ...I.screws.filter((s) => ['sensor_cover', 'screen_cover', 'port'].includes(s.id)),
      ...BOARD_SCREWS.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.4, z: top, post: false, drive: 'PH000', headR: 0.95 })),
      ...[[LX, 68.8, 2.3], [-14.1, 64, 2.3], [-14.1, 52, 2.5]].map(([x, y, mm]) => ({ id: 'rear_camera', part: 'rear_camera', x, y, mm, z: 0.8, under: 0.25, drive: 'PH000' })),
      ...screwsOf('earpiece', 0.7, [[9.6, 56, 1.5], [30, 58, 1.5], [14.2, 65.5, 1.5], [27.8, 65.5, 1.6]]), ...screwsOf('loudspeaker', 0.9, [[-28, -54, 1.4], [5, -54, 1.7], [-31.2, -67.2, 1.4], [-8.4, -62.6, 1.7]]), ...screwsOf('vibration_motor', 0.9, [[16.8, -47.9, 2.2], [29.6, -47.9, 2.2], [30, -62, 2.1]]),
    ],
  },

  board: {
    ...B, seed: 29, outline: box(15.2, 31.9, -30.5, 50.6), holes: [...COVERS.map(([x, y]) => ({ x, y, r: 1.2 })), ...BOARD_SCREWS.map(([x, y]) => ({ x, y, r: 0.75 }))],
    sockets: [
      { joint: 'front_camera', x: 22.6, y: 47.4, n: 20 }, { joint: 'earpiece', x: 28, y: 47.4, n: 10 }, { joint: 'camera_main', x: 19, y: 38.6, n: 24 }, { joint: 'buttons_right', x: 17.6, y: 33.4, n: 8 }, { joint: 'buttons_left', x: 29.4, y: 33.4, n: 8 },
      { joint: 'coil', x: 24, y: 33.4, n: 10 }, { joint: 'battery', x: 17.6, y: -14, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'port', x: 22.6, y: -22.4, n: 32 }, ...B.sockets.filter((s) => s.side === 'under'),
    ],
    faces: {
      front: {
        density: 0.92, keep: [],
        chips: [
          { id: 'storage', slot: 'storage', x: 23.2, y: 21.4, w: 12.4, h: 11.2, t: 0.95 }, { id: 'charge', slot: 'charge_chip', x: 19, y: -0.6, w: 5, h: 4.6, t: 0.65, print: 'CHG2017' }, { id: 'amp', x: 25.4, y: -0.4, w: 3.2, h: 3.2, t: 0.6, print: 'AMP537' }, { id: 'nfc', x: 29.2, y: -0.4, w: 3.2, h: 3.2, t: 0.6, print: 'NFC210' },
          { id: 'display_power', x: 18.4, y: -6.2, w: 3.8, h: 3.4, t: 0.55, print: 'PM946' }, { id: 'sensor_power', x: 22.6, y: -6.2, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' }, { id: 'motion', x: 26.2, y: -6.2, w: 2.6, h: 3, t: 0.6, print: '6AXIS' },
        ],
        coils: [{ x: 22.6, y: 0.7, w: 1.7, h: 1.9 }, { x: 22.6, y: -1.8, w: 1.7, h: 1.9 }], cans: [{ id: 'processor', x: 22.6, y: 8.4, w: 13.2, h: 11.4, t: 1, print: 'PIT-18' }],
      },
      inner: {
        density: 0.92,
        chips: [
          { id: 'processor', x: 23.2, y: 7.6, w: 12.8, h: 12.8, t: 0.55, print: 'PIT-18' }, { id: 'ram', slot: 'ram', x: 23.2, y: 7.6, w: 12, h: 12, t: 0.62, lift: 0.56 }, { id: 'power', slot: 'power_chip', x: 23.6, y: 22.4, w: 7, h: 7, t: 0.65, print: 'MGP109A' },
          { id: 'power2', x: 20.6, y: 37, w: 4.6, h: 4.4, t: 0.6, print: 'MGS739' }, { id: 'boot', x: 27, y: 35.6, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'front_end', x: 24.8, y: 43.6, w: 4.2, h: 3.6, t: 0.6, print: 'PM946' },
          { id: 'codec', x: 23.4, y: -14, w: 4.4, h: 4.2, t: 0.6, print: 'AMP537' }, { id: 'sound', x: 23.4, y: -22, w: 4.6, h: 4.8, t: 0.65, print: 'DSP843' }, { id: 'light_driver', x: 19.6, y: -4.6, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' }, { id: 'buck', x: 25, y: -4.6, w: 3.4, h: 4, t: 0.55, print: 'PM616' },
        ],
        coils: [...[18.4, 20.9, 23.4, 25.9].flatMap((y) => [{ x: 18.2, y, w: 2, h: 1.6, t: 0.72 }, { x: 29, y, w: 2, h: 1.6, t: 0.72 }]), ...[20.8, 23.6, 26.4].map((x) => ({ x, y: 28.6, w: 2, h: 1.6, t: 0.72 }))],
      },
      radio: {
        density: 0.92, keep: [[16.7, 1, 29.7, 14.2]],
        chips: [
          { id: 'modem', x: 23.4, y: 23.4, w: 9.6, h: 9.6, t: 0.62, print: 'MGC4020' }, { id: 'radio_power', x: 19.4, y: 34.4, w: 4.6, h: 4.8, t: 0.6, print: 'MGC4080' }, { id: 'transceiver', x: 26, y: 34, w: 6, h: 5.4, t: 0.6, print: 'TRX735' }, { id: 'transceiver2', x: 24.8, y: 42, w: 4.6, h: 4.6, t: 0.6, print: 'TRX546' },
          { id: 'front_end1', x: 20.4, y: 47.8, w: 5, h: 3.8, t: 0.6, print: 'FEM8245' }, { id: 'front_end2', x: 26.6, y: 47.8, w: 5, h: 3.8, t: 0.6, print: 'FEM5844' }, { id: 'locator', x: 22.6, y: -5, w: 4.4, h: 4, t: 0.6, print: 'MGU298' }, { id: 'front_end3', x: 23.4, y: -14, w: 5, h: 4, t: 0.6, print: 'FEM8245' },
        ],
        cans: [{ id: 'wifi', x: 23.6, y: -23.6, w: 10.6, h: 7, t: 0.7, print: 'MGW1232' }],
      },
    },
    wet: 'port', wetSpots: [[22, -26.4, 7, 1.6], [28.6, -5, 1.4, 3], [18, -9, 5, 1.2]], short: { side: 'front', x: 24.6, y: -9.6 }, scrape: [22.4, -8, 76, 6],
  },
};
