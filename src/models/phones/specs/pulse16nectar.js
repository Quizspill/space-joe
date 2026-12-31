// Mango Pulse 16 Nectar (names.companies.mango.devices.pulse16nectar): the top model of its year. Opens from the back: a steel camera block with three lenses,
// a tall board in two layers down the right side, an L-shaped battery. The version without a SIM tray. Views and signs as in pulse15.js. Millimetres.
import { spec as base } from './pulse15.js';
import { spec as sister } from './pulse16.js';
import { spec as nectar } from './pulse15nectar.js';
import { screwsOf } from '../resize.js';

const I = base.inside, cover = 2.1, top = 0.95, box = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], dn = ([x, y, ...rest]) => [x, y - 1, ...rest], P = I.portFlex, L = I.speakers[1];
const COVERS = [[11.6, 37, 1.2, 'board_cover'], [29.6, 37, 1.6, 'board_cover'], [11.5, 16.6, 1, 'board_cover'], [29.4, 8.4, 1, 'board_cover'], [28.6, 2, 1.2, 'lower_cover'], [22, -14.2, 1, 'lower_cover'], [19, -21.6, 1.2, 'lower_cover']];
const BOARD_SCREWS = [[11.2, -11.6], [30, 20.6], [30.2, -11.6], [21.6, 34.6]];

export const spec = {
  id: 'pulse16nectar', opens: 'back',
  size: { w: 71.5, h: 149.6, d: 8.3 }, corner: { r: 11.4, ramp: 0.35 }, glassIn: 3.35, frame: nectar.frame,
  front: { active: 2.45, cut: { w: 20.8, h: 6, y: 68.3, lens: 7, sensor: -3.6, r: 1.6 }, earpiece: { kind: 'edge', w: 9 } }, back: { material: 'phone_pulse16nectar_back' },
  camera: {
    ...nectar.camera, x: -12.75, y: 51.3, high: 1.9,
    lenses: [{ name: 'main', x: -21.9, y: -10, r: 8 }, { name: 'ultrawide', x: -21.9, y: 9.9, r: 8 }, { name: 'tele', x: -3.7, y: 0.4, r: 8 }], extras: { flash: { x: -3.8, y: 13.9, r: 2.8 }, sensor: { x: -3.8, y: -13.8, r: 3.1 }, mic: { x: 2.4, y: -10.5, r: 0.45 } },
  },
  sides: {
    ...base.sides, screwMm: 7.4, sim: undefined,
    buttons: [
      { name: 'button_action', side: 'left', y: 43, len: 6.6, w: 2.9 }, { name: 'button_volume_up', side: 'left', y: 28.2, len: 11, w: 2.9 }, { name: 'button_volume_down', side: 'left', y: 13.4, len: 11, w: 2.9 },
      { name: 'button_power', side: 'right', y: 19.4, len: 17.6, w: 2.9 }, { name: 'button_camera', side: 'right', y: -24, len: 17.6, w: 2.7, high: 0.06 },
    ],
    bands: { top: [-19.6], left: [-58, 58], bottom: [-19.6], right: [-58, 58] },
  },
  screenMaterial: 'phone_pulse16nectar_screen', batteryMaterial: 'phone_pulse16nectar_battery', boardMaterial: 'phone_pulse16nectar_board', variants: nectar.variants,
  colours: {
    black: { back: '#38393a', bump: '#262728', metal: '#5a5a5b', band: '#303031' }, white: { back: '#f2f1ee', bump: '#e4e3df', metal: '#dcdad5', band: '#c9c7c1' },
    natural: { back: '#c0b9ab', bump: '#aca596', metal: '#b9b1a3', band: '#a09889' }, dune: { back: '#cfb497', bump: '#bb9f82', metal: '#c3a283', band: '#ab8c6e' },
  },

  inside: {
    z: I.z, split: [10, 14], plateMaterial: 'phone_plate', plateHoles: [[14, -13.8, 6.4, 9.4], [21, 30, 7.4, 5], [0, 68.3, 23, 6.6], [-24, 6, 3, 1.4, 0.6], [-24, -20, 3, 1.4, 0.6]],
    coil: { x: 0, y: -3, r: 21 }, magnets: I.magnets,
    lid: {
      films: [[21, 44, 20, 46, 2], [-3, 26, 24, 9], [0, -42, 54, 20, 2], [14, -61, 26, 12], [-16, -61, 20, 12]], leads: [{ w: 3.4, pts: [[-3.8, 62.4, 2.97], [6, 57, 2.97], [11.4, 42, 2.97], [12.6, 26, 2.97], [13, 15, 2.85]] }], hooks: I.lid.hooks,
    },
    battery: { // metal can on three pull strips with black tabs at the bottom
      can: true, outline: [[-31.8, -53.4], [26, -53.4], [26, -29.4], [9, -29.4], [9, 27], [-31.8, 27]], r: 2.2, z: [-1.65, 2.55], belly: [-11.4, -10], bellyR: [14, 30],
      strips: [-23.6, -11, 1.6].map((x) => [x, -13, 8, 74, x, -53.4, -90]), guard: [17, -27.9, 0, 15], tape: [[-11, 25.8, 34, 2], [-3, -52.2, 50, 2]],
    },
    cameras: [
      { name: 'main', x: -21.9, y: 41.3, w: 20.2, h: 19.6, z: [-2.35, 1.65], comb: 14, print: 'MCM-48W', lensR: 6.6 }, { name: 'ultrawide', x: -21.9, y: 61.2, w: 14.6, h: 13.6, z: [-2.35, 0.9], comb: 0, print: 'MCM-48U', lensR: 6.6 },
      { name: 'tele', x: -3.7, y: 51.7, w: 24, h: 17.4, z: [-2.35, 1.5], comb: 0, print: 'MCM-12P', lensR: 6.6 }, // folded long-reach camera with a prism
    ],
    cameraPlate: { z: 2.6, outline: [[-32.2, 29.6], [-9, 29.6], [-9, 41.4], [13.4, 41.4], [13.4, 61.2], [-12.2, 61.2], [-16.8, 68.8], [-26.8, 68.8], [-30, 65.6], [-30, 53.4], [-32.2, 51.2]], field: [-20.8, 32, 17.4, 2.5] },
    cameraBars: [[-30.4, 55.2, 2.4, 1.8], [11.6, 62.2, 2, 1.8]], depthSensor: { x: -3.8, y: 36, w: 9.4, h: 9.2 },
    frontCamera: { ...I.frontCamera, y: 68.3, modules: I.frontCamera.modules.map((m) => ({ ...m, y: 68.3, ...(m.name === 'camera' && { x: 7 }) })) },
    speakers: [
      { slot: 'earpiece', outline: [[15.4, 44], [31.4, 44], [31.4, 62.4], [27.4, 66.8], [22.4, 68], [20.4, 71], [15.4, 71]], z: [-1.7, 1.7], mouth: [17.6, 71.6, 3.6, 0.9], vent: [23, 60], contacts: [] },
      { ...L, print: 'MSP-16N', label: dn(L.label), outline: L.outline.map(dn), mouth: dn(L.mouth), vent: dn(L.vent), contacts: L.contacts.map(dn) },
    ],
    motor: { print: 'MVB-16N', x: 20.2, y: -60.4, w: 12.8, h: 11.6, z: [-1.3, 1.7] }, flash: { x: -3.8, y: 65.2, w: 8, h: 5 },
    portFlex: { ...P, outline: P.outline.map(dn), plates: P.plates.map(dn), mics: P.mics.map(dn), tiny: P.tiny.map(dn), sockets: P.sockets.map((s) => ({ ...s, y: s.y - 1 })) },
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: -31, to: 30, at: [19.4, -24] }, { slot: 'buttons_left', side: 'right', from: 7, to: 48, at: [13.4, 28.2, 43] }],
    fingers: [[-32.3, -36, 90], [-32.3, -46, 90], [24, 71.4, 0], [-26, -71.2, 0]], antennas: [],
    cables: [
      { joint: 'screen', w: 5, pts: [[-2, -13.8, -2.47], [6, -13.8, -2.47], [10.8, -13.8, -2.46]] }, { joint: 'light_sensor', w: 2, pts: [[24, 55, -2.4], [23, 42, -2.42], [21.2, 33.4, -2.4]] },
      { joint: 'battery', w: 3, pts: [[13, -27.2, 1.5], [13, -25.4, 1.9], [13, -23.4, 1.86]] },
      { joint: 'port', w: 3.6, pts: [[25.6, -67.6, -1.56], [29, -66.4, -1.5], [31.1, -61, -1.46], [31.2, -34, -1.44], [31.1, -28.4, -1], [31, -27.1, 1], [30.4, -25.6, 1.9], [29, -22.6, 1.92]] },
      { joint: 'front_camera', w: 1.6, pts: [[10.4, 67.2, 0.4], [13.8, 66.4, 0.9], [14.4, 63, 1.2], [14.4, 48, 1.4], [14.9, 42, 1.6], [16.2, 39, 1.9]] }, { joint: 'earpiece', w: 2.2, pts: [[24.6, 44.6, 0.6], [24.6, 41.2, 1.5], [24.6, 39, 1.84]] },
      { joint: 'camera_tele', w: 2.4, pts: [[8.4, 42, 0.1], [8.8, 36, 0.7], [11, 32, 1.7], [14.2, 30, 1.88]] }, { joint: 'camera_main', w: 3.2, pts: [[-6, 31, -0.3], [1.4, 30.4, -0.3], [6.4, 29.8, 0.6], [10.6, 27, 1.7], [14, 25, 1.88]] },
      { joint: 'camera_wide', w: 2.4, pts: [[-6, 29.2, -1.2], [2.4, 28.8, -1], [7.4, 28.8, 0.2], [9.8, 27, 1.5], [12, 22.8, 1.98], [14.2, 20.2, 1.9]] },
      { joint: 'buttons_right', w: 1.6, pts: [[-32.7, 26, 0.5], [-32.4, 28, 1.6], [-28, 28.3, 2.2], [0, 28.3, 2.2], [7.4, 28, 2.2], [10.4, 25.4, 2.04], [12, 23.4, 2]] }, { joint: 'buttons_left', w: 1.5, pts: [[33, 19.4, 0.1], [32.5, 17.6, 1.3], [31.2, 16, 1.75]] },
      { joint: 'coil', w: 2.6, pts: [[16, 10, 2.66], [26, 13.6, 2.6], [30.4, 19, 2.5], [30.2, 23.4, 2.2], [28, 26.4, 1.95]] }, { joint: 'vibration_motor', w: 2.4, pts: [[16.4, -58.4, -0.9], [14, -58.4, -0.76]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, outline: [[10.1, 14.3], [21.6, 14.3], [21.6, 6.4], [31.4, 6.4], [31.4, 17.8], [27, 17.8], [27, 27.4], [31.4, 27.4], [31.4, 38.8], [10.1, 38.8]], ridges: [[15.8, 21.6, 9, 11], [26.2, 11.6, 5, 5]], foam: [[16.6, 35.6, 4, 1.4], [17.6, 24.8, 4.4, 1.4]] },
      { slot: 'lower_cover', z: cover, outline: [[10.1, -25], [31.4, -25], [31.4, 4.2], [23.6, 4.2], [23.6, -11.6], [10.1, -11.6]], ridges: [[27.4, -5, 5, 8], [15.6, -15.6, 7, 4]], foam: [[28.2, -17.6, 1.4, 5], [13, -21.2, 2.6, 1.4]] },
      { slot: 'sensor_cover', side: 'screen', z: -2.6, outline: box(17, 29.4, 27.4, 32.6) }, { slot: 'screen_cover', side: 'screen', z: -2.6, outline: box(10.4, 22.4, -19, -8.6) },
    ],
    screws: [
      ...COVERS.map(([x, y, mm, part]) => ({ id: part === 'board_cover' ? 'cover' : part, part, x, y, mm, z: cover + 0.15, under: 0.15, drive: 'TRI0' })),
      { ...I.screws.find((s) => s.id === 'sensor_cover'), x: 27.6, y: 30, mm: 1.3 }, { ...I.screws.find((s) => s.id === 'screen_cover'), x: 20.4, y: -13.8, mm: 1.3 },
      ...BOARD_SCREWS.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.9, z: top, post: false, drive: 'PH000', headR: 0.95 })),
      ...[[-31.4, 55.2, 2.9, 0.9], [12, 63, 3.8, 1.8]].map(([x, y, mm, z]) => ({ id: 'rear_camera', part: 'rear_camera', x, y, mm, z, under: 0.25, drive: 'PH000' })),
      ...screwsOf('earpiece', 0.7, [[17.6, 42.4, 1.8], [29.4, 42.4, 1.8], [29.6, 67.8, 1.2], [24.4, 70.4, 1.2], [32, 53, 1.2]]), ...screwsOf('loudspeaker', 0.9, [[-28, -55.4, 1.6], [5, -55.4, 2], [-31.2, -68.6, 1.6], [-8.4, -64, 1.3]]),
      ...screwsOf('vibration_motor', 0.9, [[28, -56.8, 1.9], [28, -63.8, 1.7]]), ...I.screws.filter((s) => s.id === 'port').map((s) => ({ ...s, y: s.y - 1 })),
    ],
    screen: { ...I.screen, z: 2.75, sheet: [[-8.6, -42], [28, -42], [28, 58], [-8.6, 58]], driver: { ...I.screen.driver, y: -54 }, sensor: { x: -24, y: 57 } },
  },

  board: {
    seed: 31, z: [top, top - 0.45], stack: { z: [-1, -1.35] }, outline: box(9.8, 31.7, -26, 39.2),
    holes: [...COVERS.map(([x, y]) => ({ x, y, r: 1.2 })), ...BOARD_SCREWS.map(([x, y]) => ({ x, y, r: 0.75 }))],
    sockets: [
      { joint: 'front_camera', x: 16.6, y: 35.6, n: 20 }, { joint: 'earpiece', x: 25.2, y: 35.6, n: 10 }, { joint: 'camera_tele', x: 17.6, y: 30, n: 20 }, { joint: 'camera_main', x: 17.6, y: 24.8, n: 24 }, { joint: 'camera_wide', x: 17.6, y: 19.8, n: 20 },
      { joint: 'coil', x: 25.2, y: 29.6, n: 10 }, { joint: 'buttons_right', x: 12.4, y: 21, n: 8, a: 90 }, { joint: 'buttons_left', x: 28.8, y: 15, n: 8 }, { joint: 'battery', x: 13, y: -21.2, n: 8, W: 3, pitch: 0.5 }, { joint: 'port', x: 28.2, y: -17.6, n: 32, a: 90 },
      { joint: 'screen', side: 'under', x: 14, y: -13.8, n: 30, a: 90 }, { joint: 'light_sensor', side: 'under', x: 21, y: 30, n: 10 },
    ],
    faces: {
      front: {
        density: 0.92,
        chips: [
          { id: 'storage', slot: 'storage', x: 17, y: 7.2, w: 12.4, h: 11.2, t: 0.95 }, { id: 'charge', slot: 'charge_chip', x: 27.4, y: -2.6, w: 5, h: 4.6, t: 0.65, print: 'CHG2017' }, { id: 'nfc', x: 25.6, y: 5.6, w: 3, h: 3.2, t: 0.6, print: 'NFC210' },
          { id: 'display_power', x: 28.6, y: -7.8, w: 3.8, h: 3.2, t: 0.55, print: 'PM946' }, { id: 'wireless', x: 24.2, y: 24.2, w: 3.4, h: 4.4, t: 0.6, print: 'WPR5936' }, { id: 'buck', x: 24.4, y: 18.4, w: 3.4, h: 4, t: 0.55, print: 'PM616' },
          { id: 'secure', x: 29.4, y: 25, w: 3.2, h: 2.8, t: 0.55, print: 'STC1A3' }, { id: 'motion', x: 29.6, y: 29, w: 2.6, h: 3, t: 0.6, print: '6AXIS' }, { id: 'amp', x: 29.4, y: 32.8, w: 3.2, h: 3.2, t: 0.6, print: 'AMP537' },
          { id: 'sound', x: 15.6, y: -14.8, w: 4.6, h: 4.8, t: 0.65, print: 'DSP843' }, { id: 'sensor_power', x: 20.2, y: -17.6, w: 3.2, h: 3.4, t: 0.55, print: 'DPS657' },
        ],
        coils: [{ x: 25, y: -7, w: 1.7, h: 1.9 }, { x: 25, y: -9.6, w: 1.7, h: 1.9 }], cans: [{ id: 'processor', x: 16.8, y: -5, w: 12.6, h: 8.6, t: 1, print: 'PIT-18N' }],
      },
      inner: {
        density: 0.92,
        chips: [
          { id: 'processor', x: 19.6, y: 4, w: 13.6, h: 13.4, t: 0.55, print: 'PIT-18N' }, { id: 'ram', slot: 'ram', x: 19.6, y: 4, w: 12.6, h: 12.2, t: 0.62, lift: 0.56 }, { id: 'power', slot: 'power_chip', x: 20.4, y: 19.8, w: 7, h: 7, t: 0.65, print: 'MGP109A' },
          { id: 'power2', x: 19.4, y: 29.6, w: 4.6, h: 4.4, t: 0.6, print: 'MGS739' }, { id: 'boot', x: 25, y: 29.8, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'front_end', x: 26, y: 34.6, w: 4.2, h: 3.6, t: 0.6, print: 'PM946' }, { id: 'light_driver', x: 17.4, y: 34.8, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' },
          { id: 'camera_power', x: 13.9, y: 27.2, w: 4.2, h: 4.2, t: 0.6, print: 'PM616' }, { id: 'codec', x: 16, y: -8, w: 4.4, h: 4.2, t: 0.6, print: 'AMP537' }, { id: 'front_end2', x: 23, y: -8, w: 4.2, h: 3.6, t: 0.6, print: 'PM946' }, { id: 'sensor_power', x: 25.6, y: -18.4, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' }, { id: 'amp', x: 14.8, y: -17.4, w: 3.2, h: 3.2, t: 0.6, print: 'AMP537' },
        ],
        coils: [...[16.6, 19, 21.4, 23.8].flatMap((y) => [{ x: 15.4, y, w: 2, h: 1.6, t: 0.72 }, { x: 25.6, y, w: 2, h: 1.6, t: 0.72 }]), ...[17.8, 20.6, 23.4].map((x) => ({ x, y: 25.4, w: 2, h: 1.6, t: 0.72 })), ...[15, 18, 21, 24].map((x) => ({ x, y: -4.4, w: 2, h: 1.4, t: 0.72 }))],
      },
      radio: {
        density: 0.92, keep: [[12.6, -3, 26.6, 11]],
        chips: [
          { id: 'modem', x: 20.4, y: 20, w: 9.4, h: 9.4, t: 0.62, print: 'QUORK SD71M' }, { id: 'radio_power', x: 16, y: 29.4, w: 5, h: 5, t: 0.6, print: 'PMX65Q' }, { id: 'transceiver', x: 24.4, y: 29.6, w: 6, h: 5.4, t: 0.6, print: 'TRX735' }, { id: 'transceiver2', x: 17, y: 34.8, w: 4.6, h: 4.4, t: 0.6, print: 'TRX546' },
          { id: 'front_end1', x: 28, y: -6, w: 3.4, h: 5, t: 0.6, print: 'FEM8245' }, { id: 'front_end2', x: 28, y: 13.6, w: 3.4, h: 5, t: 0.6, print: 'FEM5844' }, { id: 'front_end3', x: 25.6, y: -18.6, w: 5, h: 4, t: 0.6, print: 'FEM8245' }, { id: 'locator', x: 14.6, y: -18, w: 4.4, h: 4, t: 0.6, print: 'MGU298' },
        ],
        cans: [{ id: 'wifi', x: 19.6, y: -8.2, w: 11, h: 7, t: 0.7, print: 'MGW1232' }],
      },
    },
    wet: 'port', wetSpots: [[24.6, -21, 3, 4], [15, -10.6, 6, 1], [26.6, 11.6, 5, 1.2]], short: { side: 'front', x: 23.6, y: -21 }, scrape: [24.4, 1, 80, 5],
  },
};
