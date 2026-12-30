// Mango Pulse 16 (names.companies.mango.devices.pulse16): base model of its year. Opens from the back like the Pulse 15, but with a new inside: wide board
// head beside the cameras, slim motor, one large glue sheet under the battery. Views and signs as in pulse15.js. Millimetres.
import { spec as older } from './pulse15.js';
import { screwsOf } from '../resize.js';

const I = older.inside, cover = 2.1, top = 0.95, LX = -22.8, UP = 60.4, LOW = 43.2; // lens positions
const COVERS = [[-11.2, 50.9, 3.5, 'board_cover'], [30.2, 50.9, 1.4, 'board_cover'], [-11.2, 38.6, 1.4, 'board_cover'], [-0.2, 35.9, 1, 'board_cover'], [30.3, 30.2, 1, 'middle_cover'], [30.3, 24.2, 1, 'middle_cover'], [18.9, -8.8, 1.3, 'lower_cover'], [30.4, -13.4, 1.3, 'lower_cover']];
const BOARD_SCREWS = [[-11, 44.6], [30.7, 40.6], [30.8, 17], [18.7, -14], [18.7, 32]];
const stem = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

export const spec = {
  ...older, id: 'pulse16', back: { material: 'phone_pulse16_back' },
  camera: { // upright pill with two lenses, a microphone between them; the lamp sits in the back glass beside it
    x: LX, y: 51.8, w: 21.4, h: 38.6, r: 10.6, ramp: 0, high: 1.9, material: 'phone_bump_glass',
    lenses: [{ name: 'main', x: LX, y: LOW - 51.8, r: 7.4 }, { name: 'ultrawide', x: LX, y: UP - 51.8, r: 7.4 }], extras: { flash: { x: -6, y: -0.2, r: 2.6, flat: true }, mic: { x: LX + 8.3, y: 0, r: 0.75 } },
  },
  sides: {
    ...older.sides, sim: { ...older.sides.sim, y: -22.4 },
    buttons: [
      { name: 'button_action', side: 'left', y: 42, len: 6.6, w: 2.9 }, ...older.sides.buttons.filter((b) => /volume|power/.test(b.name)),
      { name: 'button_camera', side: 'right', y: -22.9, len: 18, w: 2.7, high: 0.06 }, // touch key, level with the frame
    ],
  },
  screenMaterial: 'phone_pulse16_screen', batteryMaterial: 'phone_pulse16_battery', boardMaterial: 'phone_pulse16_board',
  variants: older.variants.map((v) => ({ ...v, ram: { gb: 8, print: 'RIMECO LP5X 8GB' } })),
  colours: {
    ultramarine: { back: '#8c9ce4', bump: '#5a66cf', metal: '#8494dd', band: '#6b7bc9' }, teal: { back: '#9ccbc4', bump: '#74aba4', metal: '#94c2bb', band: '#7aa8a1' },
    pink: { back: '#eca6d3', bump: '#d97db9', metal: '#e497c6', band: '#cc7cad' }, white: { back: '#f6f6f3', bump: '#e9e9e5', metal: '#e6e6e2', band: '#d2d2cd' }, black: { back: '#3a3c3d', bump: '#232526', metal: '#434546', band: '#2b2d2e' },
  },

  inside: {
    ...I, split: [-13.2, -12.4], plateHoles: [[24.6, 8, 6.4, 9.4], [25, 46.2, 7.4, 5], [0, 66.4, 23, 6.6], [-24, 6, 3, 1.4, 0.6], [-24, -20, 3, 1.4, 0.6]],
    lid: {
      films: [[3, 42, 17, 10], [23, 48, 15, 34], [-22, 24, 16, 9], [0, -42, 52, 20, 2], [14, -60, 26, 12], [-16, -60, 20, 12]], leads: [{ w: 3.4, pts: [[-6, 49, 2.72], [-2, 43, 2.72], [7, 36, 2.72], [12, 24, 2.72], [13, 15, 2.6]] }], hooks: I.lid.hooks,
    },
    battery: { // one glue sheet with a silver tab at the bottom
      outline: [[-31.6, -52], [16.2, -52], [16.2, 31.6], [-31.6, 31.6]], r: 2.2, z: [-1.65, 2.3], belly: [-7.7, -10], bellyR: [15, 30],
      strips: [[-7.7, -10.2, 43, 78, -24, -52, -90]], guard: [-8, 32.55, 0, 26], tape: [[-7.7, 30.2, 38, 2.4], [-7.7, -50.8, 42, 2]],
    },
    cameras: [
      { name: 'main', x: LX, y: LOW, w: 18.4, h: 18, z: [-2.1, 1.65], comb: 12, print: 'MCM-48F', lensR: 5.9 }, { name: 'ultrawide', x: LX, y: UP, w: 13, h: 12.4, z: [-2.1, 0.8], comb: 0, print: 'MCM-12U', lensR: 5.4 },
    ],
    cameraPlate: { z: 2.35, outline: [[-32.4, 33.6], [-13.4, 33.6], [-13.4, 51.4], [-15.8, 53.8], [-15.8, 66], [-18.6, 68.8], [-26.4, 68.8], [-29.4, 65.8], [-29.4, 53.8], [-32.4, 51.4]], field: [LX, 51.7, 12, 2.6] },
    cameraBars: [[LX, 69, 2, 1.6], [-30.4, 55.4, 2, 1.6], [-15, 58.6, 1.8, 1.6]],
    speakers: [
      { ...I.speakers[0], outline: [[10.8, 54.6], [28.8, 54.6], [28.8, 61.6], [24, 69.6], [15.4, 69.6], [15.4, 62.4], [10.8, 62.4]] }, { ...I.speakers[1], print: 'MSP-16' },
    ],
    motor: { print: 'MVB-16', x: 22, y: -47.8, w: 11.6, h: 24.4, z: [-1.3, 1.7] }, flash: { x: -6, y: 51.6, w: 8, h: 5 }, simReader: { x: 24.7, y: -22.4, w: 13.6, h: 14.2 },
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: -28, to: 31, at: [21, -22.9] }, { slot: 'buttons_left', side: 'right', from: 6, to: 47, at: [12.4, 27.2, 42] }],
    fingers: [[-32.3, -33, 90], [-32.3, -44, 90], [23, 70.4, 0], [-26, -70.2, 0]],
    cables: [
      { joint: 'screen', w: 5, pts: [[6, 8, -2.47], [16, 8, -2.47], [21.4, 8, -2.46]] }, { joint: 'light_sensor', w: 2, pts: [[24, 58.5, -2.4], [24.6, 52, -2.42], [25, 49, -2.4]] },
      { joint: 'battery', w: 3, pts: [[15.6, 27.2, 1.5], [18.2, 27.2, 1.82]] },
      { joint: 'port', w: 6, pts: [[21, -64.4, -1.56], [22.2, -61, -1.5], [22.2, -36, -1.46], [22.4, -32.6, -1.1], [22.6, -31.6, 1.2], [23, -29.4, 2.36], [24.2, -22, 2.42], [24.6, -17.6, 2.36], [24.6, -14.6, 1.9]] },
      { joint: 'front_camera', w: 3, pts: [[5, 64.4, 0.8], [5.4, 60, 1.3], [5.9, 56.6, 1.74], [5.9, 53.9, 1.82]] }, { joint: 'earpiece', w: 2.2, pts: [[13.6, 55.6, 0.6], [12.2, 55.4, 1.5], [11.6, 53.9, 1.82]] },
      { joint: 'camera_main', w: 3.2, pts: [[-14.2, 50, 0.4], [-12.6, 54.4, 1.3], [-9.4, 55.8, 1.74], [-7, 53.9, 1.82]] }, { joint: 'camera_wide', w: 2.4, pts: [[-16.6, 61.6, 0.2], [-9, 61, 0.6], [-2.4, 58.8, 1.3], [-0.4, 56.2, 1.72], [-0.4, 53.9, 1.82]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-32.7, 28, 0.5], [-31.9, 31.6, 1.6], [-26, 32.6, 2.3], [-15.6, 32.6, 2.3], [-13, 33.4, 2], [-9.2, 36.4, 1.84]] },
      { joint: 'buttons_left', w: 1.5, pts: [[33, 24.6, 0.1], [32.5, 22.8, 1.3], [31.2, 21.9, 1.75]] }, { joint: 'coil', w: 2.6, pts: [[14, 9, 2.4], [20, 14, 2.4], [25, 19, 2.4], [25.6, 21.4, 2.25], [25.6, 24.1, 1.9]] },
      { joint: 'vibration_motor', w: 2.4, pts: [[16.6, -57.4, -0.9], [14, -57.4, -0.76]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, outline: [[-12.4, 34.2], [1.6, 34.2], [1.6, 38], [-2.6, 38], [-2.6, 47.6], [31.4, 47.6], [31.4, 52.8], [-12.4, 52.8]], ridges: [[14, 50.2, 26, 2.8], [-6.4, 43, 5, 6]], foam: [[5.9, 49.9, 4, 1.4]] },
      { slot: 'middle_cover', z: cover, outline: stem(17.8, 31.7, 22.8, 31.4), ridges: [[23, 27.2, 8, 4]], foam: [[25.6, 27.2, 2.6, 1.2]] },
      { slot: 'lower_cover', z: cover, outline: stem(17.8, 31.7, -14.8, -7.6), ridges: [[24.6, -11.2, 7, 3.4]], foam: [[24.6, -11.4, 5, 1.2]] },
      { slot: 'sensor_cover', side: 'screen', z: -2.6, outline: stem(21, 31.6, 43.8, 48.6) }, { slot: 'screen_cover', side: 'screen', z: -2.6, outline: stem(21.2, 31.6, 3.4, 12.6) },
    ],
    screws: [
      ...COVERS.map(([x, y, mm, part]) => ({ id: { board_cover: 'cover', middle_cover: 'middle_cover', lower_cover: 'lower_cover' }[part], part, x, y, mm, z: cover + 0.15, under: 0.15, drive: part === 'board_cover' && mm > 1 ? 'PH000' : 'TRI0' })),
      { ...I.screws.find((s) => s.id === 'sensor_cover'), y: 46.2 }, { ...I.screws.find((s) => s.id === 'screen_cover'), x: 29.8 },
      ...BOARD_SCREWS.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.9, z: top, post: false, drive: 'PH000', headR: 0.95 })),
      ...[[LX, 70, 2.3, 0.8], [-31.6, 55.4, 4.7, 2.5], [-14, 58.6, 3.2, 1]].map(([x, y, mm, z]) => ({ id: 'rear_camera', part: 'rear_camera', x, y, mm, z, under: 0.25, drive: 'PH000' })),
      ...screwsOf('earpiece', 0.7, [[9.6, 57, 2], [9.4, 61.2, 2], [30, 58.4, 1.4], [14.2, 66, 2], [27.8, 66, 1.4]]), ...screwsOf('loudspeaker', 0.9, [[-28, -54.4, 1.5], [5, -54.4, 1.5], [-31.2, -67.6, 2], [-8.4, -63, 2.9]]),
      ...screwsOf('vibration_motor', 0.9, [[17.4, -34, 1.8], [28, -34, 1.8], [29.2, -44, 2.2], [17.4, -61.4, 1.7]]), ...I.screws.filter((s) => s.id === 'port'),
    ],
  },

  board: {
    seed: 23, z: [top, top - 0.45], stack: { z: [-1, -1.35] }, outline: [[17.4, -30.5], [31.9, -30.5], [31.9, 53], [-12.6, 53], [-12.6, 33.4], [17.4, 33.4]],
    holes: [...COVERS.map(([x, y]) => ({ x, y, r: 1.2 })), ...BOARD_SCREWS.map(([x, y]) => ({ x, y, r: 0.75 }))],
    sockets: [
      { joint: 'camera_main', x: -7, y: 50, n: 24 }, { joint: 'camera_wide', x: -0.4, y: 50, n: 20 }, { joint: 'front_camera', x: 5.9, y: 50, n: 20 }, { joint: 'earpiece', x: 11.6, y: 50, n: 10 }, { joint: 'buttons_right', x: -7, y: 36.6, n: 8 },
      { joint: 'buttons_left', x: 29.4, y: 20.4, n: 8 }, { joint: 'coil', x: 25.6, y: 27.2, n: 10 }, { joint: 'battery', x: 20.2, y: 27.2, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'port', x: 24.6, y: -11.4, n: 32 },
      { joint: 'screen', side: 'under', x: 24.6, y: 8, n: 30, a: 90 }, { joint: 'light_sensor', side: 'under', x: 25, y: 46.2, n: 10 },
    ],
    faces: {
      front: {
        density: 0.92, keep: [[17.4, -30.5, 31.9, -15.6]],
        chips: [
          { id: 'storage', slot: 'storage', x: 24.2, y: 9.8, w: 12.4, h: 11.2, t: 0.95 }, { id: 'charge', slot: 'charge_chip', x: 20.8, y: 0.6, w: 5, h: 4.6, t: 0.65, print: 'CHG2017' }, { id: 'amp', x: 28.8, y: 0.8, w: 3.2, h: 3.2, t: 0.6, print: 'AMP537' },
          { id: 'display_power', x: 20, y: -4.8, w: 3.8, h: 3.2, t: 0.55, print: 'PM946' }, { id: 'sensor_power', x: 24.8, y: -4.6, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' }, { id: 'nfc', x: 29, y: -4.6, w: 3.2, h: 3.2, t: 0.6, print: 'NFC210' },
          { id: 'buck', x: 19.8, y: 19.2, w: 3.4, h: 4, t: 0.55, print: 'PM616' }, { id: 'wireless', x: 24.4, y: 19.2, w: 3.4, h: 4.4, t: 0.6, print: 'WPR5936' }, { id: 'secure', x: 17.6, y: 50.2, w: 3.2, h: 2.8, t: 0.55, print: 'STC1A3' }, { id: 'motion', x: 23, y: 50.2, w: 2.6, h: 3, t: 0.6, print: '6AXIS' },
          { id: 'camera_driver', x: -7, y: 42.4, w: 4.4, h: 4.6, t: 0.65, print: 'DSP843' },
        ],
        coils: [{ x: 25, y: 1.9, w: 1.7, h: 1.9 }, { x: 25, y: -0.6, w: 1.7, h: 1.9 }], cans: [{ id: 'processor', x: 15.9, y: 40.7, w: 25.6, h: 11.6, t: 1, print: 'PIT-18' }],
      },
      inner: {
        density: 0.92,
        chips: [
          { id: 'processor', x: 15, y: 43, w: 13.4, h: 13, t: 0.55, print: 'PIT-18' }, { id: 'ram', slot: 'ram', x: 15, y: 43, w: 12.6, h: 12.2, t: 0.62, lift: 0.56 }, { id: 'power', slot: 'power_chip', x: 0.6, y: 43.6, w: 7, h: 7, t: 0.65, print: 'MGP109A' },
          { id: 'power2', x: 26, y: 42, w: 4.6, h: 4.4, t: 0.6, print: 'MGS739' }, { id: 'boot', x: 26, y: 48, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'front_end', x: 24.6, y: 26.4, w: 4.2, h: 3.6, t: 0.6, print: 'PM946' },
          { id: 'codec', x: 24.6, y: 12, w: 4.4, h: 4.2, t: 0.6, print: 'AMP537' }, { id: 'camera_power', x: -7.6, y: 48.4, w: 4.4, h: 4.2, t: 0.6, print: 'PM616' }, { id: 'light_driver', x: 24.6, y: -5, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' },
        ],
        coils: [...[40.2, 42.6, 45, 47.4].flatMap((y) => [{ x: 6.4, y, w: 2, h: 1.6, t: 0.72 }, { x: -4.4, y: y - 0.6, w: 2, h: 1.6, t: 0.72 }]), ...[-1.8, 0.8, 3.4].map((x) => ({ x, y: 37.6, w: 2, h: 1.6, t: 0.72 })), ...[21.4, 24.6, 27.8].map((x) => ({ x, y: 4.4, w: 2, h: 1.6, t: 0.72 }))],
      },
      radio: {
        density: 0.92, keep: [[8.2, 36.4, 21.8, 49.6]],
        chips: [
          { id: 'modem', x: 24.6, y: 22.6, w: 9.4, h: 9.4, t: 0.62, print: 'QUORK SD71M' }, { id: 'radio_power', x: 24.6, y: 12.6, w: 5, h: 5, t: 0.6, print: 'PMX65Q' }, { id: 'transceiver', x: 24.6, y: 3.6, w: 6, h: 5.4, t: 0.6, print: 'TRX735' }, { id: 'transceiver2', x: -6.6, y: 43, w: 4.6, h: 4.6, t: 0.6, print: 'TRX546' },
          { id: 'front_end1', x: -0.6, y: 43, w: 4, h: 5, t: 0.6, print: 'FEM8245' }, { id: 'front_end2', x: 4.8, y: 43, w: 4, h: 5, t: 0.6, print: 'FEM5844' }, { id: 'locator', x: 24.6, y: -4.2, w: 4.4, h: 4, t: 0.6, print: 'MGU298' }, { id: 'front_end3', x: 24.6, y: -10.4, w: 5, h: 4, t: 0.6, print: 'FEM8245' }, { id: 'sound', x: 26.6, y: 42.6, w: 4.6, h: 4.8, t: 0.65, print: 'DSP843' },
        ],
        cans: [{ id: 'wifi', x: 24.6, y: -20.6, w: 10.4, h: 8, t: 0.7, print: 'MGW1232' }],
      },
    },
    wet: 'port', wetSpots: [[24.6, -15, 6, 1.4], [27, -2.4, 3, 1.6], [20.4, -2.4, 4.4, 1.2]], short: { side: 'front', x: 24.6, y: -7 }, scrape: [23, -2, 76, 5],
  },
};
