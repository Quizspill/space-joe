// Mango Pulse 17 Peel (names.companies.mango.devices.pulse17peel): the very thin one. Opens from the back. Board, camera and the only speaker sit in the top
// third behind a glass bar, a wide battery in a metal can fills the rest. No SIM tray. Views and signs as in pulse15.js. Millimetres.
import { spec as older } from './pulse15.js';
import { screwsOf } from '../resize.js';

const I = older.inside, cover = 1.5, top = 0.35, LX = -21.4, LY = 62.1; // lens position
const COVERS = [[-15.4, 30.6, 1, 'board_cover'], [-25.4, 36, 1.1, 'board_cover'], [-14, 41.6, 3.2, 'board_cover'], [22, 47, 1.1, 'middle_cover'], [22, 35.6, 1.1, 'middle_cover'], [31, 47, 2.8, 'middle_cover']];
const BOARD_SCREWS = [[-30.6, 41.8], [1.2, 29.6], [31, 38], [9, 61.6], [-8.8, 61.6]];
const box = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

export const spec = {
  id: 'pulse17peel', opens: 'back',
  size: { w: 74.7, h: 156.2, d: 5.6 }, corner: { r: 11.4, ramp: 0.35 }, glassIn: 2.1,
  frame: { flat: 1.9, lip: 2.3, inset: 0.45, seat: 0.77, shelf: 1.75, wall: 2.5, material: 'phone_button' }, // polished
  front: { active: 2.55, cut: { w: 20.8, h: 6, y: 69.4, lens: -6.8, sensor: 3.6, r: 1.6 }, earpiece: { kind: 'edge', w: 9 } },
  back: { material: 'phone_pulse17peel_back' },
  camera: { // glass bar across the whole top with one tall lens
    x: 0, y: LY, w: 65, h: 23.4, r: 11.6, ramp: 0, high: 2.5, soft: 1.7, material: 'phone_bump_glass',
    lenses: [{ name: 'main', x: LX, y: 0, r: 7.9, rise: 2.1 }], extras: { flash: { x: 21.2, y: 0, r: 2.6 }, mic: { x: 13.8, y: 0, r: 0.8 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [-6.9, 6.9], screwMm: 4.9,
    buttons: [
      { name: 'button_action', side: 'left', y: 45.8, len: 6.8, w: 2.7 }, { name: 'button_volume_up', side: 'left', y: 31.3, len: 11.2, w: 2.7 }, { name: 'button_volume_down', side: 'left', y: 17.4, len: 11.2, w: 2.7 },
      { name: 'button_power', side: 'right', y: 23.1, len: 17.6, w: 2.7 }, { name: 'button_camera', side: 'right', y: -26, len: 16.4, w: 2.5, high: 0.06 },
    ],
    port: { w: 9.04, h: 3.26, deep: 6.9 },
    meshes: [{ name: 'mic_mesh_bottom', side: 'bottom', r: 0.62, x: [-10.8, -13] }, { name: 'mic_mesh_bottom_2', side: 'bottom', r: 0.62, x: [10.8, 13] }, { name: 'mic_mesh_top', side: 'top', r: 0.4, x: [9] }],
    bands: { top: [-19.6], left: [-61, 61], bottom: [-19.6], right: [-61, 61] },
  },
  screenMaterial: 'phone_pulse17peel_screen', batteryMaterial: 'phone_pulse17peel_battery', boardMaterial: 'phone_pulse17peel_board',
  variants: [{ id: 'gb256', gb: 256, storage: { print: 'STASHA NV-256G' } }, { id: 'gb512', gb: 512, storage: { print: 'RIMECO NV-512G' } }, { id: 'tb1', gb: 1024, storage: { print: 'STASHA NV-1T' } }].map((v) => ({ ...v, ram: { gb: 12, print: 'RIMECO LP5X 12GB' } })),
  colours: {
    black: { back: '#2b2c2e', bump: '#1f2022', metal: '#4a4b4e', band: '#2a2b2d' }, white: { back: '#f7f7f5', bump: '#f0f0ee', metal: '#e4e4e2', band: '#d6d6d2' },
    gold: { back: '#f6f0df', bump: '#efe7d1', metal: '#e6d8b4', band: '#d9cba8' }, blue: { back: '#cfe0ee', bump: '#c3d7e8', metal: '#bccfe0', band: '#afc2d4' },
  },

  inside: {
    z: { plate: [-1.5, -1.3], top: 1.45 }, plateMaterial: 'phone_plate', portUnder: 'battery', // the flat cable of the port runs under the cell
    plateHoles: [[26.6, 42.2, 6.4, 13.2], [0, 69.4, 23, 6.6], [0, -73.1, 9.8, 4.2]], // plug window, front camera, port
    coil: { x: 0, y: -3, r: 21 }, magnets: I.magnets,
    lid: {
      films: [[0, -46, 56, 20, 2], [16, 30.6, 15, 9], [-18, 38, 20, 16], [3, 62, 15, 14]], leads: [{ w: 3.4, pts: [[20, 58.6, 1.72], [16.6, 53, 1.72], [16.2, 42, 1.72], [15, 28, 1.72], [14, 15, 1.6]] }],
      hooks: [[33.9, 34, 0], [33.9, 0, 0], [33.9, -34, 0], [-33.9, 6, 180], [-33.9, -44, 180]],
    },
    battery: { // metal can with a step at the top edge and a tongue at the bottom
      can: true, outline: [[-32, -56], [-24, -56], [-24, -64], [8, -64], [8, -56], [32.2, -56], [32.2, 32.8], [3.8, 32.8], [3.8, 24.6], [-32, 24.6]], r: 1.2, z: [-1.15, 1.4], belly: [0, -16], bellyR: [20, 32],
      strips: [[-21, -12, 12, 72, -28, -56, -90], [21, -12, 12, 72, 21, -56, -90]], guard: [-22, 26, 0, 16], tape: [[18, 31.6, 24, 2], [-8, -63, 24, 1.6]],
    },
    cameras: [{ name: 'main', x: LX, y: LY, w: 18.6, h: 20.4, z: [-1, 1.2], comb: 12, print: 'MCM-48F', lensR: 5.9 }],
    cameraPlate: { z: 1.3, outline: [[-28.5, 51.2], [-14.9, 51.2], [-11.9, 54.2], [-11.9, 70], [-14.9, 73], [-28.3, 73], [-31.3, 70], [-31.3, 54.2]], field: [LX, 53.8, 11, 2.5] },
    cameraBars: [[-18.1, 48.2, 11.4, 3], [-14, 73.2, 2, 1.6]],
    frontCamera: { x: 0, y: 69.4, w: 22, h: 5.4, z: [-1], modules: [{ name: 'camera', x: -6.8, y: 69.4, w: 5.2, h: 5, z: 0.75 }, { name: 'sensor', x: 3.6, y: 69.4, w: 5, h: 4.4, z: 0.95, window: 3 }, { name: 'dots', x: 8.6, y: 69.4, w: 3.6, h: 4.2, z: 0.7 }] },
    speakers: [ // one speaker does both jobs: ear and loud
      { slot: 'loudspeaker', print: 'MSP-17P', label: [21.6, 60.6, 9, 4.5], outline: [[12, 50.8], [29, 50.8], [32.2, 54], [32.2, 67.2], [29, 70.6], [22.4, 73.2], [12, 73.2]], z: [-1.2, 0.95], mouth: [17.4, 74.2, 6, 1], vent: [24, 54.6], contacts: [[14, 54], [14, 56]] },
    ],
    motor: { print: 'MVB-17P', x: 20.4, y: -62.2, w: 19.6, h: 9, z: [-1.2, 1.1] },
    flash: { x: 21.2, y: LY, w: 8, h: 5 },
    portFlex: {
      z: -1.28, outline: [[-12, -70.9], [6, -70.9], [6, -74.6], [27.6, -74.6], [27.6, -69.4], [9.6, -69.4], [9.6, -65.2], [-12, -65.2]],
      plates: [[-4.4, -68, 8, 4.2], [19, -72, 5, 4]], mics: [[13.4, -72], [24.8, -72]],
      tiny: [[1.4, -66.6, 90], [2.2, -66.6, 90], [1.4, -69, 90], [2.2, -69, 90], [9.6, -72, 90], [10.4, -72, 90], [16, -71, 90], [16, -73, 90]], sockets: [{ joint: 'vibration_motor', x: 6.4, y: -67.4, a: 90, n: 8, z: -1.12 }],
    },
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: -34, to: 33, at: [23.1, -26] }, { slot: 'buttons_left', side: 'right', from: 11, to: 50, at: [17.4, 31.3, 45.8] }],
    fingers: [[-33.8, -40, 90], [-33.8, -14, 90], [27, 74.4, 0], [-20, -74.4, 0]], antennas: [[-28.4, -70, 5, 5, -0.5], [30, -70.2, 4, 4.6, -0.5]],
    cables: [
      { joint: 'screen', w: 5, pts: [[8, 40, -1.57], [17, 40, -1.57], [23.4, 40, -1.5]] }, { joint: 'light_sensor', w: 2, pts: [[25.4, 56, -1.5], [26.4, 51.6, -1.54], [26.6, 49.6, -1.5]] },
      { joint: 'battery', w: 3, pts: [[-22, 27, 0.9], [-22, 28.4, 1.2]] },
      { joint: 'port', w: 6, pts: [[-9, -66.4, -1.06], [-9, -63, -1.23], [-9, 22, -1.23], [-9, 25.4, -1], [-9, 26.4, 0.2], [-9, 27.4, 1.16], [-9, 28.6, 1.24]] },
      { joint: 'front_camera', w: 3, pts: [[0.6, 66.6, -0.4], [1.4, 64.8, 0.5], [2.4, 63, 1.16]] },
      { joint: 'camera_main', w: 3.2, pts: [[-18, 51.6, 0.1], [-18, 50, 0.9], [-18, 47, 1.16], [-18, 42.6, 1.25]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-34.5, 32.6, 0.1], [-33.6, 35, 0.9], [-31.8, 36.4, 1.2]] }, { joint: 'buttons_left', w: 1.5, pts: [[34.5, 38.6, 0.1], [33.7, 40.6, 0.9], [31, 42.2, 1.2]] },
      { joint: 'coil', w: 2.6, pts: [[16, 14, 1.52], [24, 25, 1.52], [26.4, 31, 1.46], [26.4, 34, 1.26]] }, { joint: 'vibration_motor', w: 2.4, pts: [[11, -66, -0.7], [8.8, -67.2, -0.3]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, outline: [[-32, 28.4], [-4.4, 28.4], [-4.4, 33.4], [-12.2, 33.4], [-12.2, 43.4], [-32, 43.4]], ridges: [[-22, 40.6, 8, 3.6], [-9.4, 30.8, 7, 3]], foam: [[-18, 39, 4, 1.4], [-22, 30.6, 2.4, 1.4]] },
      { slot: 'middle_cover', z: cover, outline: box(20.4, 32.3, 33.9, 48.7), ridges: [[27, 39.8, 6, 8]], foam: [[26.4, 36.6, 2.4, 1.2], [26.4, 42.6, 2, 1.2]] },
      { slot: 'screen_cover', side: 'screen', z: -1.7, outline: box(22.6, 33, 34.6, 49.4) },
    ],
    screws: [
      ...COVERS.map(([x, y, mm, part]) => ({ id: { board_cover: 'cover', middle_cover: 'middle_cover' }[part], part, x, y, mm, z: cover + 0.15, under: 0.15, drive: mm > 2 ? 'PH000' : 'TRI0' })),
      { ...I.screws.find((s) => s.id === 'screen_cover'), x: 31.6, y: 42.4, mm: 1.1, z: -1.7 },
      ...BOARD_SCREWS.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 1.8, z: top, post: false, drive: 'PH000', headR: 0.95 })),
      ...[[-23.2, 47.8, 2], [-13, 47.8, 2], [-14, 74, 1.8]].map(([x, y, mm]) => ({ id: 'rear_camera', part: 'rear_camera', x, y, mm, z: 0.8, under: 0.25, drive: 'PH000' })),
      ...screwsOf('loudspeaker', 0.3, [[11, 65, 1.4], [25, 73.6, 1.4], [32.4, 69.6, 1.4]]), ...screwsOf('vibration_motor', 0.3, [[31.8, -60, 1.4], [31.8, -65, 1.4]]),
      ...[[7.6, -71.4], [-10.6, -67.2]].map(([x, y]) => ({ id: 'port', part: 'port', x, y, mm: 0.8, z: -0.7, drive: 'PH000', post: false })),
    ],
    screen: {
      z: 1.6, sheet: [[-20, -46], [30, -46], [30, 61], [-20, 61]], driver: { x: 0, y: -58, w: 46, h: 14 }, driverChips: I.screen.driverChips,
      hooks: [[33.9, 32, 0], [33.9, -32, 0], [-33.9, -32, 180], [-33.9, 10, 180]], pads: [[32.6, 12], [32.6, -8], [-31.2, -14], [16, 73.4], [-20, -73.4]], sensor: { x: -24.6, y: 59 },
    },
  },

  board: { // one single board with chips on both faces
    seed: 29, z: [top, top - 0.4], outline: [[-32.6, 27.8], [2.6, 27.8], [2.6, 33.7], [32.8, 33.7], [32.8, 49], [10.4, 49], [10.4, 63.6], [-10.6, 63.6], [-10.6, 44.8], [-32.6, 44.8]],
    holes: [...COVERS.map(([x, y]) => ({ x, y, r: 1.2 })), ...BOARD_SCREWS.map(([x, y]) => ({ x, y, r: 0.75 }))],
    sockets: [
      { joint: 'battery', x: -22, y: 30.6, n: 8, W: 3, pitch: 0.5 }, { joint: 'port', x: -9, y: 30.6, n: 32 }, { joint: 'camera_main', x: -18, y: 39, n: 24 }, { joint: 'buttons_right', x: -29.6, y: 36.6, n: 8 }, { joint: 'front_camera', x: 3, y: 60, n: 20 },
      { joint: 'coil', x: 26.4, y: 36.6, n: 10 }, { joint: 'buttons_left', x: 26.4, y: 42.6, n: 8 }, { joint: 'screen', side: 'under', x: 26.6, y: 40, n: 30, a: 90 }, { joint: 'light_sensor', side: 'under', x: 26.6, y: 47, n: 10 },
    ],
    faces: {
      front: {
        density: 0.92,
        chips: [
          { id: 'storage', slot: 'storage', x: 12.6, y: 41.3, w: 12.4, h: 11.2, t: 0.95 }, { id: 'charge', slot: 'charge_chip', x: -6.6, y: 57.4, w: 5, h: 4.6, t: 0.65, print: 'CHG2017' }, { id: 'amp', x: -7, y: 52.2, w: 3.2, h: 3.2, t: 0.6, print: 'AMP537' },
          { id: 'nfc', x: -2.4, y: 52.2, w: 3.2, h: 3.2, t: 0.6, print: 'NFC210' }, { id: 'motion', x: 2, y: 52.2, w: 2.6, h: 3, t: 0.6, print: '6AXIS' }, { id: 'sound', x: 7, y: 52.6, w: 4.6, h: 4.8, t: 0.65, print: 'DSP843' }, { id: 'secure', x: 7.6, y: 57.4, w: 3.2, h: 2.8, t: 0.55, print: 'STC1A3' },
          { id: 'buck', x: -24.6, y: 41.4, w: 3.4, h: 4, t: 0.55, print: 'PM616' }, { id: 'wireless', x: -2.6, y: 30.7, w: 3.4, h: 4.4, t: 0.6, print: 'WPR5936' },
        ],
        coils: [{ x: -2.2, y: 58.8, w: 1.7, h: 1.9 }, { x: -2.2, y: 56.4, w: 1.7, h: 1.9 }], cans: [{ id: 'modem', x: -2.6, y: 41.2, w: 14, h: 12.6, t: 1, print: 'MGM1901' }],
      },
      inner: {
        density: 0.92,
        chips: [
          { id: 'processor', x: -2, y: 41.8, w: 13.4, h: 13, t: 0.55, print: 'PIT-19' }, { id: 'ram', slot: 'ram', x: -2, y: 41.8, w: 12.6, h: 12.2, t: 0.62, lift: 0.56 }, { id: 'power', slot: 'power_chip', x: 10.8, y: 43.6, w: 7, h: 7, t: 0.65, print: 'MGP109A' },
          { id: 'power2', x: 10, y: 36.8, w: 4.6, h: 4.4, t: 0.6, print: 'MGS739' }, { id: 'boot', x: 15.6, y: 35.8, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'display_power', x: 18, y: 43.4, w: 3.8, h: 3.2, t: 0.55, print: 'PM946' },
          { id: 'transceiver', x: -26, y: 30.8, w: 5, h: 4.6, t: 0.6, print: 'MGT1901' }, { id: 'front_end1', x: -20.2, y: 30.8, w: 4, h: 4.6, t: 0.6, print: 'FEM8245' }, { id: 'front_end2', x: -10.8, y: 30.8, w: 4, h: 4.6, t: 0.6, print: 'FEM5844' }, { id: 'front_end3', x: -4.8, y: 30.8, w: 5, h: 4, t: 0.6, print: 'FEM8245' },
          { id: 'radio_power', x: -14.6, y: 37, w: 5, h: 5, t: 0.6, print: 'PMX65Q' }, { id: 'camera_power', x: -20.8, y: 36.6, w: 4.4, h: 4.2, t: 0.6, print: 'PM616' }, { id: 'light_driver', x: -20.8, y: 41.8, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' }, { id: 'codec', x: -26.4, y: 40.6, w: 4.4, h: 4.2, t: 0.6, print: 'AMP537' },
          { id: 'locator', x: -6, y: 52.6, w: 4.4, h: 4, t: 0.6, print: 'MGU298' },
        ],
        coils: [...[41.4, 43.8, 46.2].flatMap((y) => [{ x: 6, y, w: 2, h: 1.6, t: 0.72 }]), ...[8, 11, 14].map((x) => ({ x, y: 48, w: 2, h: 1.4, t: 0.72 }))], cans: [{ id: 'wifi', x: 3.6, y: 55.8, w: 10, h: 8.6, t: 0.7, print: 'MGW1901' }],
      },
    },
    wet: 'port', wetSpots: [[-14, 34.4, 5, 1.4], [5.6, 49.4, 4, 1], [-2, 54.6, 3, 1]], short: { side: 'front', x: 2.4, y: 55.6 }, scrape: [20, 41, 80, 5],
  },
};
