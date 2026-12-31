// Mango Pulse 13 mini (names.companies.mango.devices.pulse13bite): the mini of its year. Every size of the model, measured on a straightened repair photo of the real one.
// Views and signs as in pulse15nectar.js. Inside: a narrow main board in the left column that runs on below the SIM reader soldered to it, a straight battery beside it,
// a square vibration motor in the lower left corner, and one steel cover over the two rear cameras. The Pulse 13 is grown from the same base, but has a shorter board and a SIM reader of its own.
import { screwsOf } from '../resize.js';
import { spec as nectar } from './pulse15nectar.js';

const I = nectar.inside, F = nectar.board.faces, NOTCH = 59.6, PH = 'PH000', plate = 1.35, LOW = 7.75; // LOW: how much higher the bottom edge lies than on the Pro
const UPPER = [[-9, 40.6, 1.8, 'TRI0'], [-25, 41, 1.4, PH], [-11.1, 33, 1.2, 'TRI0']], LOWER = [[-20, -13.6, 1.2]], BOARD = [[-25.6, 18], [-25.2, -16]];
const put = (list, at) => list.filter((c) => at[c.id]).map((c) => ({ ...c, x: at[c.id][0], y: at[c.id][1], ...(at[c.id][2] && { print: at[c.id][2] }), ...(at[c.id][3] && { w: at[c.id][3], h: at[c.id][4] }) }));
const low = ([x, y, ...rest]) => [x, y + LOW, ...rest], small = (l, w, h) => l.map(([x, y]) => ({ x, y, w, h, t: 0.72 }));

export const base = {
  id: 'pulse13bite', size: { w: 64.2, h: 131.5, d: 7.7 }, corner: { r: 10.5, ramp: 0.35 }, glassIn: 3.25,
  frame: { ...nectar.frame, flat: 3.33, lip: 3.57, inset: 0.24, shelf: 2.85 }, back: { material: 'phone_pulse13bite_back', curve: 0.45 },
  front: { ...nectar.front, active: 3.3, curve: 0.45, cut: { w: 25, h: 4.7, y: NOTCH, lens: -9.7, sensor: 3.2, r: 1.5, notch: { w: 26.8, h: 5.7, r: 3.2 } } },
  camera: { // two lenses on a diagonal
    x: -15.75, y: 49, w: 29.9, h: 29.7, r: 8.8, high: 1.4, material: 'phone_bump_glass',
    lenses: [{ name: 'main', x: -9.5, y: -6.4, r: 6.5 }, { name: 'ultrawide', x: -21.7, y: 5.8, r: 6.5 }], extras: { flash: { x: -7.5, y: 7.4, r: 2.4 }, mic: { x: -22.9, y: -7.8, r: 0.6 } },
  },
  sides: {
    ...nectar.sides, screwMm: 6.8, port: { kind: 'pip', w: 7.7, h: 2.6, deep: 7.2 }, sim: { ...nectar.sides.sim, y: -30.7 }, bands: { top: [-17.2], left: [-49.4, 49.4], bottom: [-17.2], right: [-49.4, 49.4] },
    meshes: nectar.sides.meshes.map((m) => ({ ...m, x: { speaker_mesh_bottom: [9.7, 11.6, 13.5, 15.4], mic_mesh_bottom: [-10.6, -12.5] }[m.name] ?? m.x })),
    buttons: [
      { name: 'button_silent', kind: 'switch', side: 'left', y: 40, len: 5.6, w: 2.9 }, { name: 'button_volume_up', side: 'left', y: 28.4, len: 9.8, w: 2.9 }, { name: 'button_volume_down', side: 'left', y: 16.2, len: 9.8, w: 2.9 },
      { name: 'button_power', side: 'right', y: 21, len: 16, w: 2.9 },
    ],
  },
  screenMaterial: 'phone_pulse13bite_screen', batteryMaterial: 'phone_pulse13bite_battery', boardMaterial: 'phone_pulse13_board',
  variants: nectar.variants.slice(0, 3).map((v) => ({ ...v, ram: { gb: 4, print: 'RIMECO LP4X 4GB' } })),
  colours: {
    midnight: { back: '#1c222a', bump: '#262d36', metal: '#2a3038', band: '#1b2026' }, starlight: { back: '#f4f0e8', bump: '#ebe6db', metal: '#e6dfd1', band: '#d6cfbf' }, blue: { back: '#2d6285', bump: '#4a7698', metal: '#4b7ea3', band: '#3a6787' },
    pink: { back: '#f3d5cf', bump: '#ecc8c1', metal: '#ebcbc4', band: '#dbb6ae' }, red: { back: '#b10a16', bump: '#9c1a24', metal: '#b5162a', band: '#930d1c' }, green: { back: '#38503f', bump: '#48604e', metal: '#4b6351', band: '#36493b' },
  },

  inside: {
    z: I.z, coil: { x: 0, y: -3, r: 21 }, magnets: I.magnets,
    battery: {
      outline: [[-6.6, -43.4], [27.2, -43.4], [27.2, 29.2], [-6.6, 29.2]], r: 2.4, z: I.battery.z, belly: [10, -7], bellyR: [14, 30],
      strips: [[1, -9, 6, 58, 1, -43.4, -90], [19.6, -9, 6, 58, 19.6, -43.4, -90], [10.3, -4, 6, 58, 10.3, 29.2, 90]], guard: [-8.4, -13, 90, 26], tape: [[10.3, 27.8, 28, 2.4], [10.3, -42, 28, 2.4]],
    },
    cameras: [
      { name: 'main', x: 9.3, y: 42.4, w: 16.6, h: 16.6, z: [-2.55, 1.7], comb: 11, lens: [0.2, 0.2], lensR: 5.4 }, { name: 'ultrawide', x: 21.2, y: 55.4, w: 9.6, h: 8.4, z: [-2.55, 1.2], comb: 0, lens: [0.5, -0.6], lensR: 3.7 },
    ],
    cameraBars: [[13, 51, 6, 1]], flash: { x: 7.5, y: 54.8, w: 8, h: 4.4 },
    frontCamera: { x: 0.2, y: NOTCH, w: 27, h: 5, z: [-2.45], modules: [{ name: 'camera', x: -9.7, y: NOTCH, w: 6.8, h: 6.2, z: 1.75 }, { name: 'sensor', x: 3.2, y: NOTCH, w: 5, h: 5.4, z: 1.95, window: 3 }, { name: 'dots', x: 9.6, y: NOTCH, w: 6.4, h: 5.6, z: 1.8, window: 2.4 }] },
    speakers: [
      { slot: 'earpiece', outline: [[-26, 44.2], [-2.8, 44.2], [-2.8, 51.6], [-6.6, 55.6], [-14, 55.6], [-14, 62.6], [-22, 62.6], [-26, 58.4]], z: [-2.45, 1.6], mouth: [-17.4, 62.6, 5, 0.9], vent: [-18, 58.6], contacts: [] },
      { slot: 'loudspeaker', print: 'MSP-13', label: [17, -55, 10, 5], outline: [[8.4, -62.6], [22.6, -62.6, 3], [28.6, -56.8, 3], [28.6, -47], [8.4, -47]], z: I.speakers[1].z, mouth: [15, -62.7, 11, 1.1], vent: [20, -51], contacts: [[10, -58.8], [10, -56.9]] },
    ],
    motor: { print: 'MVB-13', x: -18.7, y: -48.7, w: 15.6, h: 9.4, z: [-2.45, 1.7] }, simReader: { x: -19.8, y: -30.7, w: 16.8, h: 15.6, own: true },
    portFlex: { ...I.portFlex, outline: I.portFlex.outline.map(low).map(([x, y]) => [x, Math.min(y, -45.6)]), plates: I.portFlex.plates.map(low), mics: I.portFlex.mics.map(low), tiny: I.portFlex.tiny.map(low), sockets: I.portFlex.sockets.map((s) => ({ ...s, y: s.y + LOW })) },
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: 12, to: 30, at: [21] }, { slot: 'buttons_left', side: 'left', from: 9, to: 43, at: [16.2, 28.4, 40] }],
    fingers: [[28.8, 24, 90], [28.8, 2, 90], [28.8, -22, 90], [12, 62.35, 0], [-20, -62.35, 0]], pads: [], antennas: [[-23.4, -58.7, 5.4, 4, 0.2]],
    cables: [
      { joint: 'screen', w: 4, pts: [[-27.6, -17.6, 2.3], [-24, -17.5, 1.9], [-19, -17.3, 1.2], [-15.2, -16.4, 1.05]] }, { joint: 'light_sensor', w: 2, pts: [[-24.8, 55, 2.4], [-25.4, 46, 2.3], [-24.6, 40, 2], [-22.8, 36.2, 1.5]] },
      { joint: 'battery', w: 3, pts: [[-8.2, -1.2, 1.02], [-9.8, -1.2, 1]] }, { joint: 'port', w: 6, pts: [[0, -52, -2.25], [0, -49.4, -1.7], [-0.1, -46.4, 1.4], [-0.5, -44.2, 2.3], [-1.4, -38, 2.32], [-3, -22, 2.32], [-4.6, -11, 2.32], [-7.6, -8.6, 2.1], [-9.8, -8.2, 1.3]] },
      { joint: 'front_camera', w: 3, pts: [[-4.6, 57.4, 0.9], [-4.6, 54, 1.74], [-6.6, 49, 1.74], [-11, 44.6, 1.6], [-13.6, 41.8, 1.4]] }, { joint: 'earpiece', w: 2.2, pts: [[-20.6, 45.2, 0.6], [-20.6, 42.2, 1]] },
      { joint: 'camera_main', w: 3.2, pts: [[1.2, 39.4, 0.4], [-0.6, 39.2, 0.8], [-2, 39, 1]] }, { joint: 'camera_wide', w: 1.8, pts: [[16.6, 53, 0.2], [6, 52.4, 0.4], [0.4, 50, 0.5], [-0.8, 46, 0.4], [-0.8, 38, 0.2], [-1, 34.6, 0.5], [-2, 33.4, 0.8]] },
      { joint: 'buttons_right', w: 1.8, pts: [[29, 27, 0.5], [28.2, 30.4, 0.9], [18, 31, 1.2], [4, 31, 1.2], [-6.4, 30.9, 1.25], [-9, 29.2, 1.25], [-9.8, 26.8, 1.2]] }, { joint: 'buttons_left', w: 1.5, pts: [[-29.3, -5, 0.1], [-28.6, -6.6, 0.4], [-27, -7.8, 0.8]] },
      { joint: 'coil', w: 2, pts: [[-7.8, 10, -2.57], [-8, 15, -1.5], [-8.6, 19.2, 0.2]] }, { joint: 'vibration_motor', w: 2.4, pts: [[-11, -48.4, -1.5], [-5.4, -48.25, -1.45]] }, { joint: 'sim_reader', w: 3, pts: [[-17.4, -23.2, 0.5], [-17.4, -21, 1]] },
    ],
    covers: [
      { slot: 'board_cover', z: plate, outline: [[-12.8, 31], [-3, 31], [-3, 42.4], [-26.8, 42.4], [-26.8, 36.2], [-12.8, 36.2]], ridges: [[-17, 39.4, 9, 3.4], [-5.6, 36, 3.4, 8]], foam: [[-13.6, 38.6, 5, 1.6], [-4.8, 39, 1.6, 4]] },
      { slot: 'lower_cover', z: plate, outline: [[-15, -20.2], [-10.4, -20.2], [-10.4, 1.8], [-15, 1.8], [-15, -11.6], [-21.8, -11.6], [-21.8, -15.4], [-15, -15.4]], ridges: [[-12.7, -8.2, 3, 8]], foam: [[-12.4, -16, 2, 5], [-12.4, -1.2, 2, 3.4]] },
      { slot: 'camera_cover', z: 1.95, outline: [[-0.4, 32.4], [26, 32.4], [26, 62.2], [15.3, 62.2], [15.3, 52.2], [-0.4, 52.2]], ridges: [[7.4, 42.4, 11, 15]], foam: [[9, 46, 10, 4], [21, 55, 7, 5]] },
    ],
    screws: [
      ...UPPER.map(([x, y, mm, drive]) => ({ id: 'cover', part: 'board_cover', x, y, mm, z: plate + 0.15, under: 0.15, drive })), ...LOWER.map(([x, y, mm]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm, z: plate + 0.15, under: 0.15, drive: 'TRI0' })),
      ...[[18.9, 45.5], [18.9, 37.3], [20.1, 60.9]].map(([x, y]) => ({ id: 'camera_cover', part: 'camera_cover', x, y, mm: 1.7, z: 2.1, under: 0.15, drive: PH })),
      ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.6, z: 0, post: false, drive: PH, headR: 0.95 })), ...screwsOf('earpiece', 0.8, [[-27.3, 55, 1.4], [-27.4, 46.8, 1.4]]),
      ...screwsOf('loudspeaker', 1.1, [[10.6, -45.4, 1.5], [26.4, -45.4, 1.5], [26.75, -58.45, 1.5], [7, -52.4, 1.5]]), ...screwsOf('vibration_motor', 0.9, [[-25.6, -42.6, 1.5], [-11.9, -42.6, 2.1], [-22.4, -55, 1.9]]),
      ...screwsOf('sim_reader', 0.7, [[-28.1, -20.6, 1.2], [-19.6, -40, 3]]), ...I.screws.filter((s) => s.id === 'port').map((s) => ({ ...s, y: s.y + LOW })),
    ],
    screen: {
      z: 2.45, sheet: [[-23.4, -54], [24.4, -54], [24.4, 49], [-23.4, 49]], driver: { x: 9, y: 2, w: 30, h: 13 }, driverChips: [[0, -2.5, 11, 2.2], [-11, -2, 4, 3.4], [10, -2.3, 3, 3]],
      hooks: [[28.8, 3, 0], [28.8, -16, 0], [8, 62.45, 90], [-26, 52.3, 135]], pads: [[27.35, 24], [27.35, 2], [27.35, -22], [12, 61], [-20, -61]], sensor: { x: -24.8, y: 56.4 },
    },
  },

  board: {
    seed: 13, z: [0, -0.45], stack: { z: [-1.95, -2.3] }, outline: [[-27, -21.8], [-10, -21.8], [-10, 30.4], [-2.2, 30.4], [-2.2, 42.8], [-27, 42.8], [-27, 10], [-25.2, 10], [-25.2, 2], [-27, 2]],
    holes: [...UPPER, ...LOWER].map(([x, y]) => ({ x, y, r: 1.2 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'front_camera', x: -13.6, y: 38.6, n: 24 }, { joint: 'earpiece', x: -20.6, y: 39, n: 10 }, { joint: 'light_sensor', x: -22.4, y: 33, n: 10 }, { joint: 'camera_main', x: -4.8, y: 39, n: 24, a: 90 }, { joint: 'camera_wide', x: -4.8, y: 33.4, n: 24, a: 90 },
      { joint: 'buttons_right', x: -11.6, y: 26.4, n: 8, a: 90 }, { joint: 'coil', x: -11.6, y: 20.2, n: 8, a: 90 }, { joint: 'buttons_left', x: -24.6, y: -8, n: 8, a: 90 }, { joint: 'sim_reader', x: -17.4, y: -19, n: 10 },
      { joint: 'battery', x: -12.4, y: -1.2, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'port', x: -12.4, y: -8.2, n: 32, a: 90 }, { joint: 'screen', x: -12.4, y: -16.2, n: 30, a: 90 },
    ],
    faces: {
      front: {
        density: 0.92, chips: put(F.front.chips, { storage: [-19.6, 24.6], charge: [-22.6, 14.6], sound: [-14.6, 14.8], amp: [-12.6, 10.4], secure: [-16.6, 10.6], nfc: [-23.4, 7.6], sensor_power: [-24, 0], buck: [-18.6, -2.2], motion: [-20.6, -7.4], wireless: [-17, -7.8], display_power: [-22.6, -18.6] }),
        coils: small([[-18.6, 16.5], [-18.6, 14.1], [-21.4, -1.2]], 1.7, 1.9), cans: [{ ...F.front.cans[0], x: -17, y: 5.2 }],
      },
      inner: {
        density: 0.92, chips: put(F.inner.chips, { processor: [-18, 12, 'PIT-15'], ram: [-18, 12], power: [-18, -4.6], power2: [-18, 23.6], boot: [-12.8, 23.6], front_end: [-18.6, 35.6], codec: [-15, -17.6] }).concat({ id: 'camera_power', x: -6.4, y: 36.4, w: 4.4, h: 4.2, t: 0.6, print: 'PM616' }),
        coils: small([...[-9, -6.5, -4, -1.5, 1].flatMap((y) => [[-23.4, y], [-12.6, y]]), [-20.6, 2.6], [-18, 2.6], [-15.4, 2.6]], 2, 1.6),
      },
      radio: {
        density: 0.92, keep: [[-25, 5.3, -11, 18.7]], chips: put(F.radio.chips, { modem: [-18, -4.6, 'QUORK SD60M'], radio_power: [-18.4, 23], transceiver: [-18.4, 36], transceiver2: [-6.4, 36.4], front_end1: [-24.4, 28.4], front_end2: [-12.6, 28], front_end3: [-23.9, -11.8], locator: [-12.8, -18.8] }),
        cans: [{ ...F.radio.cans[0], x: -14.6, y: -12.6, w: 8, h: 5.6 }],
      },
    },
    wet: 'port', wetSpots: [[-15.4, -4, 3, 2.4], [-22, 3.4, 5, 1.4], [-19, 18.2, 6, 1]], short: { side: 'front', x: -15.4, y: 1 }, scrape: [-22, -4.6, 24, 5],
  },
};

const inside = base.inside, board = base.board, own = (list, key = 'joint') => list.filter((o) => o[key] !== 'sim_reader');
export const spec = {
  ...base, boardMaterial: 'phone_pulse13bite_board',
  inside: { ...inside, simReader: { x: -19, y: -30.7, w: 16.8, h: 15.6 }, cables: own(inside.cables), screws: own(inside.screws, 'id') },
  board: {
    ...board, outline: board.outline.map(([x, y]) => [x, y === -21.8 ? -39.2 : y]), sockets: own(board.sockets),
    faces: { ...board.faces, front: { ...board.faces.front, keep: [[-27.6, -38.8, -10.4, -22.6]] } },
  },
};
