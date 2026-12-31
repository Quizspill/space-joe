// Mango Pulse 17 Nectar (names.companies.mango.devices.pulse17nectar): the top model of its year, in a body milled from one piece of light metal.
// The back is metal too, with a glass pane let into it that comes off by itself. Inside, the battery sits in a big screwed steel tray that also covers
// the cameras and the board. Opens from the front. Millimetres, phone space seen from the front; camera housing and pane are seen from behind.
import { spec as nectar } from './pulse15nectar.js';
import { spec as sister } from './pulse16nectar.js';
import { screwsOf } from '../resize.js';

const I = nectar.inside, PH = 'PH000', seat = 2.05, board = 0.25, cover = 1.45;
const TRAY = [ // x, y, length: one of 7.5 and one of 5.9 reach into the camera housing, the rest stand around the edge
  [-28.9, 46.6, 7.5], [3.5, 37.9, 5.9], [-28.9, 25.7, 3.4], [29.2, 20.6, 2.3], ...[[32.3, 50.4], [32.3, 9.3], [32.3, 0.7], [32.3, -35], [32.3, -47.6], [-32.3, 1.8], [-32.3, -2.9], [-32.3, -24], [-32.3, -44.4], [-32.3, -33.5]].map((p) => [...p, 3.7]),
];
const COVERS = [[-29.8, 33.4, 1.4, 'board_cover'], [-18.6, 22, 1.3, 'lower_cover']], BOARD_SCREWS = [[-14, 37.8], [29.2, 26.9]];

export const spec = {
  id: 'pulse17nectar',
  size: { w: 71.9, h: 150, d: 8.8 }, corner: { r: 11.4, ramp: 0.35 }, glassIn: 3.6,
  frame: { flat: 3.35, lip: 3.85, inset: 0.5, seat: 0.77, shelf: 3.2, wall: 2.5, material: 'phone_frame', back: { flat: 2, soft: 3 } }, // back: straight side down to here, then rounded over into the back
  front: { ...sister.front, active: 2.65, cut: { ...sister.front.cut, y: 68.5 } }, back: { material: 'phone_pulse17nectar_back', pane: { w: 64.4, h: 97.6, y: -22.8, r: 8.6, t: 0.8 } },
  camera: { // across the full width, part of the body
    x: 0, y: 51.3, w: 63.4, h: 38.8, r: 12.5, high: 2.2, foot: 0.7, line: 0.6, material: 'phone_frame', ringMaterial: 'phone_frame',
    lenses: [{ name: 'ultrawide', x: -21.2, y: 8.9, r: 8 }, { name: 'tele', x: -21.2, y: -9.4, r: 8 }, { name: 'main', x: -3.8, y: -0.3, r: 8 }],
    extras: { flash: { x: 22.4, y: 9.4, r: 3.1 }, sensor: { x: 22.3, y: -10, r: 3.4 }, mic: { x: 22.4, y: -0.2, r: 0.4 } },
  },
  sides: {
    ...sister.sides, screwMm: 7.5, bands: { top: [], left: [-58, 58], bottom: [], right: [-58, 58] },
    meshes: [
      { name: 'speaker_mesh_bottom', side: 'bottom', r: 0.62, x: [-10.6, -12.5, -14.4, -16.3, -18.2] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.62, x: [10.6, 12.5, 14.4, 16.3, 18.2] }, { name: 'mic_mesh_top', side: 'top', r: 0.4, x: [9] },
    ],
  },
  screenMaterial: 'phone_pulse17nectar_screen', batteryMaterial: 'phone_pulse17nectar_battery', boardMaterial: 'phone_pulse17nectar_board',
  variants: nectar.variants.filter((v) => v.gb > 128).map((v) => ({ ...v, ram: { gb: 12, print: 'RIMECO LP5X 12GB' } })),
  colours: {
    silver: { back: '#f1f1ef', bump: '#e2e2df', metal: '#e3e3e0', band: '#cfcfcb' }, orange: { back: '#ee8d50', bump: '#d9702f', metal: '#e57a35', band: '#c96a30' }, deepblue: { back: '#333a4e', bump: '#30374a', metal: '#434a60', band: '#4b5269' },
  },

  inside: {
    z: { plate: [-3, -2.6], top: 2.65 }, coil: { x: 0, y: 1, r: 21 }, magnets: I.magnets, plateMaterial: 'phone_plate', plateHoles: [[22, 23, 7.6, 4.6, 0.8], [-22.3, 41.3, 9.6, 8, 1], [0, -65.6, 11, 4, 0.8]],
    backMarks: [[0, 1, 46, 46, 23], [-1, -38, 5, 14], [17, -62, 5, 7]],
    battery: {
      outline: [[-14, -55.2], [30.4, -55.2], [30.4, 12], [-30.6, 12], [-30.6, -45], [-14, -45]], r: 2.2, z: [-2.36, 2.4], belly: [3, -20], bellyR: [20, 26], guard: [-20, 10.4, 0, 14], tape: [[6, 10.8, 40, 2]],
      tray: {
        z: [1.85, seat], ridges: [[2, 57, 24, 5], [-1, 27, 22, 9], [22, 39, 14, 16]],
        outline: [[-15.2, -56.4], [33, -56.4], [33, 52.6], [13.4, 52.6], [13.4, 61.6], [-16.6, 61.6], [-16.6, 48.6], [-30.8, 48.6], [-30.8, 44.8], [-16.6, 44.8], [-16.6, 27.6], [-30.8, 27.6], [-30.8, 24], [-16.6, 24], [-16.6, 13.6], [-33, 13.6], [-33, -46.2], [-15.2, -46.2]],
      },
    },
    cameras: [
      { name: 'main', x: 1.6, y: 52.4, w: 19.4, h: 17, z: [-2.55, 1.7], comb: 0, face: 'foam_tape', lensR: 6.6, lens: [2.2, -1.4] }, { name: 'tele', x: 21.6, y: 43.6, w: 20, h: 17.6, z: [-2.55, 1.3], comb: 0, print: 'MCM-48T', lensR: 6.6, lens: [-0.4, -1.7] }, // folded long-reach camera with a prism
      { name: 'ultrawide', x: 21.2, y: 60.2, w: 13.8, h: 13.8, cut: 3, z: [-2.55, 1.5], comb: 0, print: 'MCM-48V', lensR: 6.6 },
    ],
    cameraBars: [[20.2, 68.2, 2.4, 2.4], [27, 33.8, 2.6, 2.2], [-9.2, 45.2, 2.6, 1.8]], depthSensor: { x: -22.3, y: 41.3, w: 9, h: 7.4, z: -4.3 },
    frontCamera: { ...sister.inside.frontCamera, y: 67.2, w: 24, h: 7.4, z: [-2.45], modules: [{ name: 'camera', x: 7, y: 67.6, w: 8.6, h: 6, z: 2 }, { name: 'sensor', x: -4.6, y: 67.6, w: 11, h: 5.4, z: 2.1, window: 3 }] },
    speakers: [
      { slot: 'earpiece', outline: [[-27, 46], [-13.6, 46], [-13.6, 49.6], [-9.6, 49.6], [-9.6, 61], [-13.6, 61], [-13.6, 68.6], [-22.4, 68.6], [-27, 64]], z: [-1.6, 1.5], mouth: [-18.4, 69, 4.4, 0.9], vent: [-20, 57], contacts: [] },
      { slot: 'loudspeaker', print: 'MSP-17N', label: [-4.6, -60.9, 4.6, 4.4], outline: [[-22, -70.8], [-6.8, -70.8], [-6.8, -63.8], [4.6, -63.8], [4.6, -58], [-15.8, -58], [-15.8, -47.6], [-31, -47.6], [-31, -64]], z: [-2, 1.6], mouth: [-14.4, -70.9, 11, 1.1], vent: [-23.6, -57], contacts: [[-26, -66], [-24, -66]] },
    ],
    motor: { print: 'MVB-17N', x: 16.4, y: -60.8, w: 20, h: 7.8, z: [-2.3, 1.6] }, flash: { x: -22.4, y: 60.7, w: 9, h: 5 },
    portFlex: {
      z: -2.55, outline: [[-13, -69.6], [20, -69.6], [20, -65.6], [6.4, -65.6], [6.4, -62], [-6.4, -62], [-6.4, -65.6], [-13, -65.6]], plates: [[0, -65.2, 10.4, 4.4], [15, -67.6, 5, 3.4]], mics: [[15, -67.4]],
      tiny: [[-3.6, -62.6, 0], [-2.4, -62.6, 0], [-1.2, -62.6, 0], [1.2, -62.6, 0], [2.4, -62.6, 0], [3.6, -62.6, 0], [-8.6, -67, 90], [-9.4, -67, 90], [-10.2, -67, 90]], sockets: [{ joint: 'vibration_motor', x: 10.8, y: -67.4, n: 8, z: -2.39 }],
    },
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: -30, to: 30, at: [19.4, -24] }, { slot: 'buttons_left', side: 'left', from: 7, to: 48, at: [13.4, 28.2, 43] }],
    fingers: [[32.6, 32, 90], [32.6, -12, 90], [-32.6, 6.5, 90], [-32.6, -14, 90], [14, 71.6, 0], [-24, -71.6, 0], [22, -71.4, 0]], pads: [], antennas: [[28.6, -64.6, 3, 8, 0.4]],
    cables: [
      { joint: 'screen', w: 5, pts: [[-4, 11, 2.6], [-14, 16, 2.56], [-20, 22, 2.5], [-22.8, 26.4, 2.3], [-23.2, 29, 1.5]] }, { joint: 'light_sensor', w: 2, pts: [[-28.5, 64, 2.65], [-28.6, 52, 2.5], [-25, 43, 2.3], [-21.4, 38.4, 1.5]] },
      { joint: 'battery', w: 3, pts: [[-20, 11.4, 1.6], [-20.2, 14, 1.7], [-20.3, 16.4, 1.4]] },
      { joint: 'port', w: 5, pts: [[-11, -66.6, -2.32], [-16, -60, -2.4], [-22, -44, -2.47], [-26, -10, -2.47], [-27.4, 10, -2.47], [-27.5, 12.8, -2.2], [-27.5, 13.6, -0.5], [-27.5, 13.8, 0.9], [-27.5, 15.8, 1.3]] },
      { joint: 'front_camera', w: 2.4, pts: [[-11, 65, 0.4], [-11.6, 62.6, 1], [-11.6, 61.4, 1.66], [-14, 52, 1.68], [-17.4, 45.4, 1.66], [-19.4, 43, 1.4]] }, { joint: 'earpiece', w: 2.2, pts: [[-25.6, 46.6, 0.6], [-26.2, 44.6, 1.1], [-26.5, 42.6, 1.2]] },
      { joint: 'camera_main', w: 4.4, pts: [[-1, 44.4, 0.6], [-2.2, 42, 1], [-3.4, 39.6, 1.25]] }, { joint: 'camera_tele', w: 3, pts: [[15.4, 35.4, 0.4], [15.4, 32, 0.8], [15.4, 28.6, 1.25]] }, { joint: 'camera_wide', w: 3, pts: [[21.6, 54, 0.8], [21.6, 52.4, 1.4], [21.6, 36, 1.42], [21.6, 31, 1.4], [21.5, 28.4, 1.3]] },
      { joint: 'buttons_right', w: 1.6, pts: [[33.1, 12, 0.1], [32.4, 13.4, 0.8], [28, 16.6, 1], [20, 17.4, 1.2], [15.6, 19.6, 1.3]] }, { joint: 'buttons_left', w: 1.5, pts: [[-33.1, 38, 0.1], [-32.4, 37.9, 0.8]] },
      { joint: 'coil', w: 3, pts: [[8, 12, -3.34], [14, 17, -3.4], [19.4, 21, -3.36], [21.4, 22.6, -3.05]] }, { joint: 'vibration_motor', w: 2.4, pts: [[10.8, -64.4, -1.4], [10.8, -65.6, -1.36]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, outline: [[-31.2, 28.8], [-17.4, 28.8], [-17.4, 43], [-31.2, 43]], ridges: [[-22.6, 31.2, 8, 3.4], [-21, 40.4, 6, 3.4]], foam: [[-23.2, 31.2, 5, 1.6], [-20.6, 41, 4, 1.4]] },
      { slot: 'lower_cover', z: cover, outline: [[-31.2, 15.6], [-16.9, 15.6], [-16.9, 23.6], [-23, 23.6], [-23, 20.8], [-31.2, 20.8]], ridges: [[-27.4, 18.2, 5, 3]], foam: [[-27.5, 18, 5, 1.4], [-20.4, 18.2, 2.4, 1.4]] },
      { slot: 'coil_cover', under: 'back_glass', z: -3.1, outline: [[18.6, 20.8], [28.6, 20.8], [28.6, 25.2], [18.6, 25.2]] },
    ],
    screws: [
      ...TRAY.map(([x, y, mm]) => ({ id: 'battery', part: 'battery', x, y, mm, z: seat, postR: 0.8, drive: PH, headR: 0.8, headH: 0.3 })),
      ...COVERS.map(([x, y, mm, part]) => ({ id: part, part, x, y, mm, z: cover + 0.15, under: 0.15, drive: PH })), { id: 'coil_cover', part: 'coil_cover', back: true, x: 26.8, y: 23, mm: 1, z: -3.1, drive: 'TRI0', headH: 0.3 },
      ...BOARD_SCREWS.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.6, z: board, post: false, drive: PH, headR: 0.95 })),
      ...[[20.2, 69.6, 4], [27, 32.4, 4], [-9.9, 44.9, 4.4]].map(([x, y, mm]) => ({ id: 'rear_camera', part: 'rear_camera', x, y, mm, z: 0.8, under: 0.25, drive: PH })),
      ...screwsOf('earpiece', 0.8, [[-15.6, 70.2, 2.2], [-28.4, 61.6, 2.2], [-12, 47.7, 2.2]]), ...screwsOf('loudspeaker', 1.1, [[-14.4, -50, 2.7], [3.4, -56.9, 2.7], [-28.8, -66.2, 2], [-5.4, -65.4, 1.5], [-31.4, -49.4, 1.5]]),
      ...screwsOf('vibration_motor', 0.9, [[27.6, -58.6, 4], [27.6, -63.4, 4]]), ...[[7.2, -67.4], [18.7, -67.4]].map(([x, y]) => ({ id: 'port', part: 'port', x, y, mm: 1.5, z: -1.95, drive: PH, post: false })),
    ],
    screen: {
      ...I.screen, z: 2.7, sheet: [[-27, -63], [28, -63], [28, 59], [-27, 59]], hooks: [[32.6, 1, 0], [32.6, -18, 0], [9.5, 71.6, 90], [-29.5, 61.6, 135]], pads: [[31, 32], [31, -12], [-31, 6.5], [-31, -14], [14, 70.2], [-24, -70.2], [22, -70]], sensor: { x: -28.4, y: 65 },
    },
  },

  board: {
    seed: 37, z: [board, board - 0.45], stack: { z: [-1.7, -2.05] }, outline: [[-31.5, 15], [0, 15], [0, 18.2], [31.3, 18.2], [31.3, 28.6], [5.7, 28.6], [5.7, 39.7], [-16.3, 39.7], [-16.3, 43.4], [-31.5, 43.4]],
    holes: [...TRAY.slice(1, 4).map(([x, y]) => ({ x, y, r: 1.15 })), ...COVERS.map(([x, y]) => ({ x, y, r: 1.2 })), ...BOARD_SCREWS.map(([x, y]) => ({ x, y, r: 0.75 }))],
    sockets: [
      { joint: 'earpiece', x: -26.6, y: 41, n: 10 }, { joint: 'front_camera', x: -20.6, y: 41, n: 24 }, { joint: 'light_sensor', x: -20.6, y: 36.6, n: 10 }, { joint: 'buttons_left', x: -29.6, y: 38, n: 8, a: 90 }, { joint: 'screen', x: -23.2, y: 31.2, n: 30 },
      { joint: 'port', x: -27.5, y: 18, n: 32 }, { joint: 'battery', x: -20.4, y: 18, n: 8, W: 3, pitch: 0.5 }, { joint: 'camera_main', x: -4, y: 37.6, n: 30 }, { joint: 'camera_tele', x: 15.4, y: 26.4, n: 20 }, { joint: 'camera_wide', x: 21.4, y: 26.4, n: 20 }, { joint: 'buttons_right', x: 15.4, y: 21, n: 10 },
      { joint: 'coil', side: 'under', x: 22, y: 23, n: 10 },
    ],
    faces: {
      front: {
        density: 0.92,
        chips: [
          { id: 'storage', slot: 'storage', x: 6.4, y: 23.4, w: 12.4, h: 9, t: 0.95 }, { id: 'charge', slot: 'charge_chip', x: -20.4, y: 26, w: 5, h: 4, t: 0.65, print: 'CHG2017' }, { id: 'nfc', x: -25.4, y: 26, w: 3, h: 3.2, t: 0.6, print: 'NFC210' }, { id: 'display_power', x: -25.4, y: 36.4, w: 3.8, h: 3.2, t: 0.55, print: 'PM946' },
          { id: 'amp', x: 2.6, y: 32.4, w: 3.2, h: 3.2, t: 0.6, print: 'AMP537' }, { id: 'motion', x: 0.6, y: 36.2, w: 2.6, h: 3, t: 0.6, print: '6AXIS' }, { id: 'wireless', x: 24.6, y: 20.8, w: 3.4, h: 3.6, t: 0.6, print: 'WPR5936' }, { id: 'secure', x: 20, y: 21, w: 3.2, h: 2.8, t: 0.55, print: 'STC1A3' }, { id: 'sensor_power', x: -10.2, y: 37.6, w: 3, h: 2.8, t: 0.55, print: 'DPS657' },
        ],
        coils: [{ x: -17.4, y: 31, w: 1.5, h: 1.6 }, { x: -17.4, y: 33.4, w: 1.5, h: 1.6 }], cans: [{ id: 'processor', x: -8.2, y: 26, w: 14.6, h: 18.6, t: 1, print: 'PIT-19N' }],
      },
      inner: {
        density: 0.92,
        chips: [
          { id: 'processor', x: -7, y: 27, w: 13.4, h: 13, t: 0.55, print: 'PIT-19N' }, { id: 'ram', slot: 'ram', x: -7, y: 27, w: 12.4, h: 12.2, t: 0.62, lift: 0.56 }, { id: 'power', slot: 'power_chip', x: -21, y: 30.6, w: 7, h: 7, t: 0.65, print: 'MGP109A' }, { id: 'power2', x: -21, y: 38.4, w: 4.6, h: 4.4, t: 0.6, print: 'MGS739' },
          { id: 'codec', x: -23.2, y: 19.4, w: 4.4, h: 4.2, t: 0.6, print: 'AMP537' }, { id: 'boot', x: -27.5, y: 19.6, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'front_end', x: -26.6, y: 38, w: 3.6, h: 4.2, t: 0.6, print: 'PM946' }, { id: 'sensor_power', x: 11, y: 23.4, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' }, { id: 'buck', x: 17, y: 23.4, w: 3.4, h: 4, t: 0.55, print: 'PM616' }, { id: 'amp', x: 2.6, y: 23.2, w: 3.2, h: 3.2, t: 0.6, print: 'AMP537' },
        ],
        coils: [...[28, 30.4, 32.8].flatMap((y) => [{ x: -26.4, y, w: 2, h: 1.6, t: 0.72 }, { x: -15.8, y, w: 1.6, h: 1.6, t: 0.72 }]), ...[-24, -21.2, -18.4].map((x) => ({ x, y: 25, w: 2, h: 1.6, t: 0.72 })), ...[-10, -7, -4, -1].map((x) => ({ x, y: 35.4, w: 2, h: 1.4, t: 0.72 })), ...[22, 24.6].map((x) => ({ x, y: 23.4, w: 1.8, h: 1.6, t: 0.72 }))],
      },
      radio: {
        density: 0.92, keep: [[-13.8, 20.4, -0.2, 33.6]],
        chips: [
          { id: 'modem', x: -21.6, y: 21.8, w: 9.4, h: 9.4, t: 0.62, print: 'QUORK SD71M' }, { id: 'transceiver', x: -22, y: 31.6, w: 6, h: 5.4, t: 0.6, print: 'TRX735' }, { id: 'radio_power', x: -26, y: 38, w: 5, h: 5, t: 0.6, print: 'PMX65Q' }, { id: 'transceiver2', x: -20.6, y: 38, w: 4.4, h: 4.6, t: 0.6, print: 'TRX546' },
          { id: 'front_end1', x: 1.4, y: 34.8, w: 4, h: 5, t: 0.6, print: 'FEM8245' }, { id: 'front_end2', x: -8, y: 36, w: 5, h: 3.4, t: 0.6, print: 'FEM5844' }, { id: 'front_end3', x: 4.4, y: 23.4, w: 4, h: 5, t: 0.6, print: 'FEM8245' }, { id: 'locator', x: 24.6, y: 23.4, w: 3.8, h: 4, t: 0.6, print: 'MGU298' },
        ],
        cans: [{ id: 'wifi', x: 15, y: 23.4, w: 12, h: 6, t: 0.7, print: 'MGW1232' }],
      },
    },
    wet: 'port', wetSpots: [[-27.4, 21.6, 6, 1.2], [15.4, 23.6, 6, 1], [-22, 34, 6, 1.4]], short: { side: 'front', x: -16.4, y: 36.2 }, scrape: [-22, 23.6, 4, 7],
  },
};
