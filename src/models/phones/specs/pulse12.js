// Mango Pulse 12 (names.companies.mango.devices.pulse12): the first one with flat sides. Every size of the model, measured on a straight photo of the real one opened.
// Views and signs as in pulse15nectar.js. Inside: the board starts wide at the top and runs down the left side, the SIM reader is a part of its own below it, a straight battery beside both.
// The ear speaker is screwed to the back of the screen and shares one cable with the light sensor.
import { screwsOf } from '../resize.js';
import { spec as nectar } from './pulse15nectar.js';

const I = nectar.inside, F = nectar.board.faces, NOTCH = 67.4, PH = 'PH000', plate = 1.35;
const UPPER = [[-27.8, 49.2, 1.1], [-6.6, 49.4, 1.4], [-27.8, 37.9, 1.1], [0.6, 38, 1.1]], LOWER = [[-18.6, -1.8, 1.1], [-17.4, -20.9, 1.1]], BOARD = [[-28.9, -13.4], [-14.4, 49.6]];
export const put = (list, at) => list.filter((c) => at[c.id]).map((c) => ({ ...c, x: at[c.id][0], y: at[c.id][1], ...(at[c.id][2] && { print: at[c.id][2] }) }));
const small = (l, w, h) => l.map(([x, y]) => ({ x, y, w, h, t: 0.72 }));

export const spec = {
  id: 'pulse12', size: { w: 71.5, h: 146.7, d: 7.4 }, corner: { r: 10.5, ramp: 0.35 }, glassIn: 3.1,
  frame: { ...nectar.frame, flat: 3.18, lip: 3.42, inset: 0.24, shelf: 2.7 }, back: { material: 'phone_pulse12_back', curve: 0.45 },
  front: { active: 3.45, curve: 0.45, cut: { w: 33, h: 4.4, y: NOTCH, lens: 7.4, sensor: -13.6, r: 1.5, notch: { w: 34.8, h: 5.2, r: 3.4 } }, earpiece: { kind: 'slit', w: 9, h: 0.95, y: NOTCH + 0.5 } },
  camera: { // two lenses above each other
    x: -16.6, y: 53.7, w: 28.4, h: 30, r: 8, high: 1.3, material: 'phone_bump_glass',
    lenses: [{ name: 'main', x: -23.2, y: -7, r: 6 }, { name: 'ultrawide', x: -23.2, y: 7, r: 6 }], extras: { flash: { x: -10.7, y: 0.2, r: 2.6 }, mic: { x: -10.7, y: 7.8, r: 0.9 } },
  },
  sides: {
    ...nectar.sides, screwMm: 6.75, port: { kind: 'pip', w: 7.7, h: 2.6, deep: 7.2 }, sim: { ...nectar.sides.sim, y: -37.6 },
    buttons: [
      { name: 'button_silent', kind: 'switch', side: 'left', y: 47, len: 5.8, w: 2.9 }, { name: 'button_volume_up', side: 'left', y: 34, len: 10, w: 2.9 }, { name: 'button_volume_down', side: 'left', y: 21.4, len: 10, w: 2.9 },
      { name: 'button_power', side: 'right', y: 26.8, len: 17, w: 2.9 },
    ],
  },
  screenMaterial: 'phone_pulse12_screen', batteryMaterial: 'phone_pulse12_battery', boardMaterial: 'phone_pulse12_board',
  variants: [64, 128, 256].map((gb) => ({ id: `gb${gb}`, gb, storage: { print: `STASHA NV-${gb === 64 ? '064' : gb}G` }, ram: { gb: 4, print: 'RIMECO LP4X 4GB' } })),
  colours: {
    black: { back: '#26252b', bump: '#2e2d34', metal: '#34333a', band: '#232228' }, white: { back: '#f6f3ef', bump: '#ebe8e3', metal: '#e4e3e0', band: '#d0cfcc' }, red: { back: '#c4242b', bump: '#b32a30', metal: '#c2202c', band: '#9f1a24' },
    green: { back: '#d5edd3', bump: '#c8e2c6', metal: '#c3dfc4', band: '#aecbb0' }, blue: { back: '#0b3a60', bump: '#17466c', metal: '#1c4a74', band: '#153a5c' }, purple: { back: '#bab3dc', bump: '#aca4d2', metal: '#b0a8d6', band: '#9a92c2' },
  },

  inside: {
    z: I.z, coil: { x: 0, y: -2, r: 21 }, magnets: I.magnets,
    battery: {
      outline: [[-11.9, -45.8], [30.2, -45.8], [30.2, 33.8], [-11.9, 33.8]], r: 2.4, z: I.battery.z, belly: [10, -7], bellyR: [16, 32],
      strips: [[-2.4, -24, 9, 38, -2.4, -45.8, -90], [20.6, -24, 9, 38, 20.6, -45.8, -90], [-2.4, 14, 9, 36, -2.4, 33.8, 90], [20.6, 14, 9, 36, 20.6, 33.8, 90]], guard: [-13.6, -16.4, 90, 20], tape: [[9.2, 32.4, 34, 2.4], [9.2, -44.4, 34, 2.4]],
    },
    cameras: [
      { name: 'main', x: 23.4, y: 46.7, w: 14.4, h: 15, z: [-2.55, 1.6], comb: 10, lens: [-0.2, 0], lensR: 5 }, { name: 'ultrawide', x: 23.4, y: 60.9, w: 11.4, h: 10.4, z: [-2.55, 1.2], comb: 0, lens: [-0.2, -0.2], lensR: 3.7 },
    ],
    cameraBars: [[14.4, 53.2, 6, 1]], flash: { x: 10.7, y: 53.9, w: 6.4, h: 5 },
    frontCamera: { x: -1.6, y: 66.6, w: 35.4, h: 4.6, z: [-2.45], modules: [{ name: 'sensor', x: -13.6, y: NOTCH, w: 8.6, h: 7, z: 1.8, window: 3 }, { name: 'camera', x: 7.4, y: NOTCH, w: 7.4, h: 7.6, z: 1.75 }, { name: 'dots', x: 13.8, y: NOTCH, w: 4.8, h: 7, z: 1.6, window: 2.4 }] },
    speakers: [
      { slot: 'earpiece', on: 'screen', outline: [[-32, 53.4], [4.4, 53.4], [4.4, 62], [-19.2, 62], [-19.2, 66.6], [-26, 66.6], [-32, 60.6]], z: [0.9, 2.42], mouth: [-1, 62, 9, 0.8], vent: [-10, 57.6], contacts: [] },
      { slot: 'loudspeaker', print: 'MSP-12', label: [18.4, -61, 10, 5], outline: [[10.6, -69.9], [26.6, -69.9, 3], [32, -64.4, 3], [32, -52.6], [10.6, -52.6]], z: I.speakers[1].z, mouth: [16, -70, 11, 1.1], vent: [24, -56.4], contacts: [[12.2, -66.2], [12.2, -64.3]] },
    ],
    motor: { print: 'MVB-12', x: -18.4, y: -56.2, w: 22.4, h: 10.6, z: [-2.45, 1.6] }, simReader: { x: -23.7, y: -37.6, w: 17, h: 15.8, own: true }, portFlex: I.portFlex,
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: 17, to: 36, at: [26.8] }, { slot: 'buttons_left', side: 'left', from: 14, to: 50, at: [21.4, 34, 47] }],
    fingers: [[32.45, 14, 90], [32.45, 2, 90], [32.45, -22, 90], [32.45, -42, 90], [1.6, 70, 0], [-24, -70, 0]], pads: [], antennas: [[-26.3, -66, 8, 4.8, 0.2], [-25.4, 60.4, 9.6, 13, 0.2]],
    cables: [
      { joint: 'screen', w: 4, pts: [[-31.4, -9.6, 2.3], [-28.4, -9.5, 1.9], [-25.4, -9.3, 1.3], [-23.6, -9.2, 1.05]] }, { joint: 'light_sensor', w: 3, pts: [[-24, 54.6, 1.3], [-24, 52.4, 1.9], [-23.9, 49.6, 1.7], [-23.8, 47.4, 1.1]] },
      { joint: 'battery', w: 3, pts: [[-13.5, -16.2, 1.02], [-14.7, -16.2, 1]] }, { joint: 'port', w: 6, pts: [[0, -56, -2.25], [0, -53.2, -1.7], [-0.2, -50.4, 1.4], [-0.8, -48, 2.3], [-2.4, -40, 2.32], [-5.6, -22, 2.32], [-8.6, -10, 2.32], [-12, -7.6, 2.1], [-14.8, -7.2, 1.3]] },
      { joint: 'front_camera', w: 4, pts: [[-9, 64.4, -1.4], [-9, 61, -0.6], [-9.6, 56, 0.3], [-10.8, 52.6, 0.9], [-11.2, 48.6, 1]] }, { joint: 'camera_main', w: 3.2, pts: [[16.2, 44.4, 0.4], [10, 43.4, 0.6], [4.4, 42.8, 0.8], [2, 42.8, 1]] },
      { joint: 'camera_wide', w: 3.2, pts: [[17.8, 60.4, 0.2], [12, 58.6, 0.3], [4, 57, 0.3], [-1, 53.6, 0.5], [-2.2, 49.6, 0.9]] },
      { joint: 'buttons_right', w: 1.8, pts: [[32.6, 33.2, 0.5], [31.8, 35.2, 0.9], [18, 35.6, 1.2], [2, 35.6, 1.2], [-9.4, 35.4, 1.25], [-12.4, 34, 1.25], [-14.6, 32.2, 1.2]] }, { joint: 'buttons_left', w: 1.5, pts: [[-32.9, 31, 0.1], [-32.2, 29.6, 0.4], [-31, 28.6, 0.7]] },
      { joint: 'coil', w: 2, pts: [[-13.2, 12, -2.57], [-13.4, 9, -1.5], [-14.4, 6, 0.2]] }, { joint: 'vibration_motor', w: 2.4, pts: [[-7.4, -56, -1.5], [-5.4, -56, -1.45]] }, { joint: 'sim_reader', w: 3, pts: [[-24.8, -30, 0.5], [-24.8, -24.6, 1.2], [-24.8, -22.6, 1.1]] },
    ],
    covers: [
      { slot: 'board_cover', z: plate, outline: [[-29.8, 36.4], [2.8, 36.4], [2.8, 51], [-29.8, 51]], ridges: [[-12, 43.6, 14, 1.8], [-23.4, 45, 5, 5]], foam: [[-20, 45.4, 8, 3], [-3, 43, 4, 8]] },
      { slot: 'lower_cover', z: plate, outline: [[-22.8, -22.4], [-15.4, -22.4], [-15.4, 0], [-22.8, 0]], ridges: [[-19.2, -11, 3, 10]], foam: [[-20.6, -9, 2, 7], [-17.4, -9, 2, 7]] },
      { slot: 'camera_cover', z: 1.95, outline: [[3.4, 36.7], [30.8, 36.7], [30.8, 57], [29.4, 60], [29.4, 68], [17.4, 68], [17.4, 61], [7, 61], [7, 58.8], [3.4, 58.8]], ridges: [[22.8, 46.7, 13, 14]], foam: [[21, 46, 10, 6], [23, 61, 7, 5]] },
    ],
    screws: [
      ...UPPER.map(([x, y, mm]) => ({ id: 'cover', part: 'board_cover', x, y, mm, z: plate + 0.15, under: 0.15, drive: 'TRI0' })), ...LOWER.map(([x, y, mm]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm, z: plate + 0.15, under: 0.15, drive: 'TRI0' })),
      ...[[5.2, 56.8], [14, 50.4], [14, 38.6], [5, 38.4]].map(([x, y]) => ({ id: 'camera_cover', part: 'camera_cover', x, y, mm: 1.6, z: 2.1, under: 0.15, drive: 'TRI0' })), { id: 'camera_cover', part: 'camera_cover', x: 19, y: 66.4, mm: 1.7, z: 2.1, under: 0.15, drive: PH },
      ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.6, z: 0, post: false, drive: PH, headR: 0.95 })),
      ...[[-30.4, 63.6, 1.4, PH], [-30.6, 55.4, 1.4, PH], [5.6, 60.4, 1.7, 'TRI0'], [-17.6, 63.4, 1.2, 'TRI0']].map(([x, y, mm, drive]) => ({ id: 'earpiece', part: 'earpiece', back: true, x, y, mm, z: 2.65 - mm, drive })),
      ...screwsOf('loudspeaker', 1.1, [[12.6, -51, 1.6], [28.6, -51, 1.6], [30.2, -65.8, 1.6], [9.2, -58.6, 1.6]]), ...screwsOf('vibration_motor', 0.9, [[-28.4, -49.4, 2.8], [-15, -49.4, 2.8], [-22.4, -63, 1.8]]),
      ...screwsOf('sim_reader', 0.7, [[-30.6, -28, 1.4], [-17, -28, 1.4], [-22.6, -47, 1.1]]).map((s) => ({ ...s, drive: 'TRI0' })), ...I.screws.filter((s) => s.id === 'port'),
    ],
    screen: { ...I.screen, sheet: [[-27, -62], [28, -62], [28, 52], [-27, 52]], hooks: [[32.4, 1, 0], [32.4, -18, 0], [-4, 70.1, 90], [22, 68.4, 45]], pads: [[31, 14], [31, 2], [31, -22], [31, -42], [-24, -68.8]], sensor: { x: 10.4, y: 61 } },
  },

  board: {
    seed: 12, z: [0, -0.45], stack: { z: [-1.95, -2.3] }, outline: [[-30.8, -23.6], [-15.2, -23.6], [-15.2, 36], [3, 36], [3, 51.6], [-30.8, 51.6]],
    holes: [...UPPER, ...LOWER].map(([x, y]) => ({ x, y, r: 1.2 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'light_sensor', x: -23.8, y: 45, n: 24 }, { joint: 'front_camera', x: -11.2, y: 45.8, n: 24 }, { joint: 'camera_wide', x: -2.2, y: 47, n: 24 }, { joint: 'camera_main', x: -0.8, y: 42.8, n: 24, a: 90 },
      { joint: 'buttons_right', x: -16.8, y: 31.6, n: 8, a: 90 }, { joint: 'buttons_left', x: -29.2, y: 28.4, n: 8, a: 90 }, { joint: 'coil', x: -16.8, y: 5.8, n: 8, a: 90 },
      { joint: 'port', x: -17.4, y: -7.2, n: 32, a: 90 }, { joint: 'battery', x: -17.4, y: -16.2, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'screen', x: -20.8, y: -9.2, n: 30, a: 90 }, { joint: 'sim_reader', x: -24.8, y: -20.4, n: 10 },
    ],
    faces: {
      front: {
        density: 0.92, chips: put(F.front.chips, { storage: [-23.6, 20.2], charge: [-26.8, 10.6], sound: [-20.6, 10.6], amp: [-28.2, 3.6], secure: [-24, 3.6], nfc: [-28.4, -1.2], sensor_power: [-24.4, -1.4], buck: [-28.4, -6.6], motion: [-28.6, -18.6], wireless: [-23.4, 31.4], display_power: [-18, 47.6] }),
        coils: small([[-20.4, 5], [-20.4, 2.6], [-28.6, 33.4]], 1.7, 1.9), cans: [{ ...F.front.cans[0], x: -14.6, y: 40.4, w: 9, h: 5.6 }],
      },
      inner: {
        density: 0.92, chips: put(F.inner.chips, { processor: [-23, 22, 'PIT-14'], ram: [-23, 22], power: [-23, 3.4], power2: [-23, -10], boot: [-18.4, -15.6], front_end: [-23.6, 41], codec: [-22.4, -19] }).concat({ id: 'camera_power', x: -3.4, y: 43.6, w: 4.4, h: 4.2, t: 0.6, print: 'PM616' }),
        coils: small([...[-2, 0.6, 3.2, 5.8, 8.4].flatMap((y) => [[-28.6, y], [-17.4, y]]), [-25.6, 11.2], [-23, 11.2], [-20.4, 11.2]], 2, 1.6),
      },
      radio: {
        density: 0.92, keep: [[-30, 15.3, -16, 28.7]], chips: put(F.radio.chips, { modem: [-23, 4.6, 'QUORK SD55M'], radio_power: [-23, -6.4], transceiver: [-20.6, 43.6], transceiver2: [-4.4, 43.4], front_end1: [-12.4, 43.6], front_end2: [-26.6, 33.4], front_end3: [-19.6, 32.6], locator: [-19.8, -17.2] }),
        cans: [{ ...F.radio.cans[0], x: -24, y: -12.6, w: 8, h: 5 }],
      },
    },
    wet: 'port', wetSpots: [[-20.6, -3, 3, 2.4], [-26.4, 7, 5, 1.4], [-23, 13.6, 6, 1]], short: { side: 'front', x: -20.4, y: 0.4 }, scrape: [-24, -4.6, 24, 5],
  },
};
