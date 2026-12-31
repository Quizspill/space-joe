// Askalot Bitmap 5 (names.companies.askalot.devices.bitmap5): small phone with a body milled from one piece of light metal and painted all over, so no
// back comes off. Opens from the front. A long steel cover and one C-shaped board run around the battery; the charge port is soldered to that board and the
// fingerprint reader sits in the back, on one amber cable with the side keys. Millimetres, seen from the front; the camera window is seen from behind.
import { screwsOf } from '../resize.js';

const top = 0.2, cover = 1.85, L = 1.66; // L = height of the flat cable that runs over the shields
const COVER = [[-20.4, 65.3], [3.6, 62.9], [29.4, 64.6], [-18.2, 43.6], [-30.4, 12.9], [-30.6, -20.5], [-31, -39.9], [-28.4, -64.8]], PORT = [[-7.3, -63.3], [7.4, -63.3]], BOARD = [[-23.2, 61.4], [31, -48.4]];
const lid = ['screen'], open = ['screen', 'board_cover'], deep = [...open, 'lower_cover', 'battery', 'wave_top', 'wave_right'];

export const spec = {
  id: 'bitmap5',
  size: { w: 70.4, h: 144.7, d: 8 }, corner: { r: 9.6, ramp: 0.35 }, glassIn: 3.25,
  frame: { flat: 2.1, lip: 3.3, inset: 0.75, seat: 1, shelf: 2.75, wall: 2.5, material: 'phone_resin', back: { flat: 1.8, soft: 3.4 } },
  front: { active: 3.2, curve: 1.2, cut: { w: 4.6, h: 4.6, x: -27.6, y: 64.4, lens: 0, r: 1.8 }, earpiece: { kind: 'none' } }, // no slit: the ear speaker shakes the screen itself
  back: { material: 'phone_bitmap5_back', solid: true },
  camera: {
    x: -16.8, y: 54, w: 23.2, h: 23.2, r: 6, high: 0.6, soft: 0.3, foot: 0.25, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    lenses: [{ name: 'main', x: -10.3, y: 0, r: 4, slim: true }, { name: 'ultrawide', x: -23.3, y: 0, r: 3.7, slim: true }],
    extras: { flash: { x: -16.8, y: 7, r: 1.8 }, sensor: { x: -16.8, y: -5.6, r: 0.8 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [],
    buttons: [{ name: 'button_power', side: 'right', y: 33, len: 9.6, w: 1.9, z: 0.1 }, { name: 'button_volume', side: 'right', y: 8, len: 20, w: 1.9, z: 0.1 }],
    sim: { side: 'left', y: -30.5, len: 15.4, w: 2, z: 0.4, lift: 0.6, deep: 16.4 }, port: { w: 9.04, h: 3.26, deep: 7.2, z: 0.1 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 9, x: [16.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.75, w: 9, x: [-16.4] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [12.6] }],
    bands: { top: [], left: [], bottom: [], right: [] },
  },
  screenMaterial: 'phone_bitmap5_screen', batteryMaterial: 'phone_bitmap5_battery', boardMaterial: 'phone_bitmap5_board',
  variants: [{ id: 'gb128', gb: 128, ram: { gb: 8, print: 'RIMECO LP4X 8GB' }, storage: { print: 'STASHA NV-128G' } }],
  colours: { black: { back: '#303133', bump: '#101012', metal: '#303133', band: '#303133' }, sage: { back: '#a9bdae', bump: '#1c2420', metal: '#a9bdae', band: '#a9bdae' } },

  inside: {
    z: { plate: [-2.86, -2.5], top: 2.4 },
    ribs: [...Array.from({ length: 21 }, (_, i) => [-13 + i * 2.05, 43.6, 0.5, 5.6, 0.07]), ...Array.from({ length: 21 }, (_, i) => [-12 + i * 2.05, -41.6, 0.5, 7, 0.07])], // cutter marks left in the floor
    floor: [['strip_white', [[-6, -64], [4, -64], [4, -58.4], [-6, -58.4]]], ['graphite_sheet', [[-31, -50], [-18, -50], [-18, 40], [-31, 40]]]],
    coil: { x: 6.6, y: -4, r: 21, film: [[-14.8, -32.4], [29.4, -32.4], [29.4, 29], [9.6, 29], [9.6, 23.4], [-10, 23.4], [-10.2, 28.6], [-14.5, 28.6], [-14.5, 1.4], [-29.4, 1.4], [-29.4, -9.6], [-14.8, -9.6]], pads: [[-26.6, -0.6, 3.4, 1.9], [-26.6, -3, 3.4, 1.9], [-26.6, -5.4, 3.4, 1.9], [-26.6, -7.8, 3.4, 1.9]] },
    finger: { // r = opening in the back, back = the yellow disc inside
      x: 0, y: 32.5, r: 5, back: 7.9, z: -2.4,
      flexes: [
        [3, [[-6, 32.9, -2.38], [-12, 32.9, -2.4], [-16.6, 33.4, -2.4], [-19.6, 36, -2.4], [-19.8, 39.6, -2.4], [-17.6, 43, -2.4], [-14.6, 45.6, -2.36], [-13.4, 48.6, -2.3]]],
        [2, [[6, 32.7, -2.38], [15, 32.7, -2.4], [21.6, 32.6, -2.4], [23.6, 31, -2.4], [24.6, 29, -2.4], [26.6, 28.6, -2.4], [28, 30.6, -2.4], [28.2, 36, -2.4], [29.4, 38.4, -2.36], [31.2, 38.9, -2], [32.2, 38.9, -1.4]]],
      ],
      board: {
        z: -2.36, outline: [[-16.4, 46.6], [-6.6, 46.6], [-6, 48.2], [-3.6, 49.4], [-3.4, 51.8], [-0.4, 52], [-0.4, 60], [-8.8, 60], [-8.8, 55.2], [-16.4, 55]], tiny: [[-7.6, 51.4, 90], [-7.6, 49.8, 90], [-7.6, 48.2, 90]], chips: [['AFR-5', -11, 49.8, 4.6, 5.2, 0.9]],
        boxes: [['strip_white', -5.8, 55.4, 3.8, 3.8, 0.05], ['foam_tape', 0.2, 56, 2, 8, 0.5], ['stiffener_steel', -15.2, 50.8, 1.8, 7.4, 0.2], ['contact_gold', -7.9, 58.8, 1.5, 1.4, 0.05], ['tin_plate', -5.2, 59, 1, 1, 0.08], ['tin_plate', -5.2, 50.4, 1, 1, 0.08]],
      },
    },
    battery: { foil: true, outline: [[-13.2, -46.6], [29.6, -46.6], [29.6, 47.2], [-13.2, 47.2]], r: 2, z: [-2.4, 2.2], belly: [8, 2], bellyR: [16, 30], guard: [8.2, -44.6, 0, 34], tape: [[8.2, -44.2, 42, 4.4, 'tape_yellow']] },
    cameras: [
      { name: 'main', x: 10.3, y: 54, w: 13, h: 12.4, z: [-1.86, 1.9], comb: 0, face: 'graphite_sheet', lensR: 4.6 }, { name: 'ultrawide', x: 23.4, y: 54, w: 12, h: 12.4, z: [-1.86, 1.7], comb: 0, face: 'graphite_sheet', lensR: 4.4 },
    ],
    cameraBars: [[2.8, 49.7, 3, 2.6]],
    flash: { x: 16.9, y: 54, w: 25.6, h: 13.6, eyes: [[-6.6, 0, 3], [6.4, 0, 2.9]] },
    frontCamera: { x: -27.8, y: 63.6, w: 6.2, h: 8.4, z: [-2.2], modules: [{ name: 'camera', x: -27.6, y: 64.4, w: 5.8, h: 5.8, z: 1.9 }] },
    speakers: [
      { slot: 'earpiece', on: 'screen', outline: [[-15, 47.8], [0.6, 47.8], [0.6, 60.2], [-15, 60.2]], z: [0.9, 2.42], window: [7.2, 54, 11.4, 5.4, 'cable_blue'], deep: [], steel: { plates: [[[1, 49.4], [13.4, 49.4], [13.4, 50.8], [1, 50.8]], [[1, 57.2], [13.4, 57.2], [13.4, 58.6], [1, 58.6]]], holes: [] }, contacts: [] },
      { slot: 'loudspeaker', print: 'ASP-5', label: [15.6, -63.6, 7, 6.4], outline: [[9.8, -68.9], [28.6, -68.9], [32.4, -65], [32.4, -54.6], [31, -53], [9.8, -53]], z: [-2.4, 1.9], mouth: [16.4, -69.1, 9, 1.2], vent: [28.4, -58.6], contacts: [[30, -55]] },
    ],
    motor: { print: 'AVM-5', x: -26.6, y: -57.8, r: 4.9, z: [-2.45, 0.7] },
    portFlex: { z: top, outline: [], plates: [], mics: [], tiny: [], sockets: [], solder: { ears: 'lower_cover', earZ: 1.2, block: [9.9, -61.6, 2.1] } },
    waves: [{ slot: 'wave_top', x: -4.8, y: 68.7, w: 24, h: 2, z: [-2.3, 1.7] }, { slot: 'wave_right', x: 31.6, y: -17, w: 1.9, h: 24, z: [-2.3, 1.7] }],
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: -4, to: 40, at: [33, 15, 1] }], tornCable: 'wave_top',
    fingers: [[-32.3, 50, 90], [-32.3, 27, 90], [32.4, 58, 90], [32.4, -44, 90]], pads: [[-24, -70, 0], [8, -70.6, 0], [26, 70, 0]], antennas: [],
    cables: [
      { joint: 'screen', w: 9.4, material: 'flex_amber', pts: [[-28, -2.4, 2.44], [-25.4, -2.4, 2.36], [-23, -2.4, 1.6]] },
      { joint: 'battery', w: 4.6, pts: [[-12.4, -44.4, 1.1], [-16, -45.4, 1.6], [-21, -45, 1.72], [-24.6, -42, 1.76], [-25.7, -36, 1.76], [-25.7, -24, 1.74], [-25.7, -20.4, 1.3]] },
      { joint: 'wave_right', from: 'wave_right', w: 4.2, pts: [[30.8, -29.4, -1.8], [30.2, -32.4, -2.3], [27, -36, -2.4], [20, -37.2, -2.4], [0, -37.2, -2.4], [-9, -38, -2.4], [-12.6, -39.6, -2.2], [-14, -39.8, -1.2], [-14.3, -39.8, 0.4], [-15.2, -39.7, 1.4], [-17, -38, 1.74], [-17.8, -34, 1.78], [-17.9, -25, 1.74], [-17.9, -20.8, 1.3]] },
      { joint: 'wave_top', from: 'wave_top', w: 4.6, pts: [[-12, 67.2, -1.9], [-12, 65, -2.2], [-12, 61.6, -2.2], [-12.5, 59.4, -1.3], [-14.2, 57.4, 0.6], [-17.4, 56.4, 1.5], [-21.4, 55, L], [-25, 51, L], [-26.4, 46, L], [-25.4, 41, L], [-21, 37, L], [-18.6, 33, L], [-18.4, 17, L], [-20.6, 12.6, L], [-25.4, 8.6, L], [-26.6, 4, L], [-26.6, -3.4, L], [-26.2, -7.6, L], [-24.2, -11.2, 1.62], [-21.6, -12.5, 1.36]] },
      { joint: 'buttons_right', w: 7, material: 'flex_amber', pts: [[-15.4, 50.8, -2.2], [-17.4, 50.8, -1.9]] }, { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[-27.8, 60, -1.9], [-28, 57.4, -1.7]] },
      { joint: 'camera_main', w: 8.6, material: 'graphite_sheet', pts: [[10.4, 59.8, 1.6], [10.5, 62.6, 1.5]] }, { joint: 'camera_wide', w: 7.6, material: 'graphite_sheet', pts: [[22.8, 59.8, 1.5], [22, 62.8, 1.5]] },
    ],
    covers: [
      {
        slot: 'board_cover', z: cover, material: 'alu_inner', outline: [[-32.2, -65.6], [-30.6, -67.6], [-9.7, -67.6], [-9.7, -59.9], [8.8, -59.9], [8.8, -53.4], [-15.6, -53.4], [-15.6, 45.6], [-16.9, 47], [-16.9, 61], [31.2, 61], [31.2, 67], [30, 68.2], [-23.8, 68.2], [-23.8, 59.2], [-32.2, 59.2]],
        windows: [[-20.4, -1.7, 6.8, 16.4], [-23.6, -43.6, 11.4, 16.8], [-19.8, 48.6, 4.2, 5], [-2.8, 64.8, 9, 4.6]], ridges: [[-24.4, 28, 13, 22], [-27.4, -30.6, 7, 6], [-3, -56.6, 14, 3.6], [14.6, 64.8, 14, 4]],
        boxes: [['graphite_sheet', -30, 51.4, 2, 6.6, cover + 0.14, cover + 0.34], ['graphite_sheet', -30, 23, 2, 8.6, cover + 0.14, cover + 0.34], ['graphite_sheet', -30.6, -60.6, 1.8, 5, cover + 0.14, cover + 0.34], ['graphite_sheet', 1.8, -56, 6, 1.8, cover + 0.14, cover + 0.34], ['graphite_sheet', 11, 65.6, 5.6, 2, cover + 0.14, cover + 0.34], ['graphite_sheet', 22.8, 67, 5.6, 1.6, cover + 0.14, cover + 0.34], ['strip_white', -14.2, -65.2, 5, 1.7, cover + 0.14, cover + 0.18]],
        foam: [[-24, 28, 9, 9], [10.5, 65, 6, 1.6], [22, 65.3, 6, 1.6]],
      },
      { slot: 'lower_cover', z: 2.12, material: 'stiffener_steel', outline: [[-9.2, -65], [9.2, -65], [9.2, -61.7], [-9.2, -61.7]], ridges: [[0, -63.3, 8, 1.8]] },
    ],
    screws: [
      ...COVER.map(([x, y]) => ({ id: 'cover', part: 'board_cover', x, y, mm: 4.6, z: cover + 0.15, under: 0.16, drive: 'TRI0' })), ...PORT.map(([x, y]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm: 4.6, z: 2.27, under: 1.1, drive: 'TRI0' })),
      ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.9, z: top, post: false, drive: 'TRI0' })), ...screwsOf('rear_camera', 1, [[1.9, 49.7, 4.1]]).map((s) => ({ ...s, drive: 'TRI0' })),
    ],
    screen: {
      z: 2.5, foil: 'phone_copper', sheet: [[-31, -68], [31, -68], [31, 68], [-31, 68]],
      films: [['cable_blue', [[-13.4, -51], [31, -51], [31, 45.4], [-13.4, 45.4]]], ['flex_black', [[-27.6, -69], [27.6, -69], [28.6, -55.6], [-14.8, -55.6], [-14.8, -17], [-27, -17], [-27, -50], [-28.6, -56]]], ['strip_white', [[21, -49.6], [30, -49.6], [30, -16], [21, -16]], 0.02], ['foam_tape', [[2, 47.6], [28, 47.6], [28, 60], [2, 60]], 0.1], ['stiffener_steel', [[-24, 47], [-15.4, 47], [-15.4, 60.6], [-24, 60.6]], 0.02], ['cable_blue', [[-13, 62], [27, 62], [31, 58], [31, 65], [28, 68], [-13, 68]]], ['coil_label', [[-25.6, -15.6], [-17.8, -15.6], [-17.8, 11], [-25.6, 11]], 0.04]],
      driver: { x: -21, y: -45.6, w: 11.4, h: 16.4 }, driverChips: [[0, 3, 8.8, 7], [0, -5, 5.6, 4.6]], hooks: [], pads: [[-19.6, 58], [-19.6, 55.4]], sensor: { x: -2.6, y: 64.8 },
    },
    order: {
      parts: {
        board_cover: { under: lid }, battery: { under: open, bond: ['tape', 4] }, rear_camera: { under: open }, wave_top: { under: open, bond: ['tape', 1] }, wave_right: { under: [...open, 'battery'], bond: ['tape', 1] }, board: { under: [...deep, 'rear_camera'] }, front_camera: { under: ['board'], bond: ['tape', 1] },
        coil: { under: ['board', 'battery'], bond: ['tape', 2] }, buttons_right: { under: ['board', 'battery'], bond: ['tape', 2] }, port: { on: 'board', under: ['board'], bond: ['solder', 6] }, loudspeaker: { under: open, bond: ['tape', 1] }, vibration_motor: { under: ['board'], bond: ['tape', 1] },
        board_shield: { on: 'board', under: ['board'], bond: ['solder', 4] }, ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { battery: open, wave_top: open, wave_right: [...open, 'battery'], buttons_right: ['board'], front_camera: ['board'] },
    },
    simReader: { x: -25, y: -30.5, w: 13.4, h: 15, film: true },
  },

  board: {
    seed: 71, z: [top, top - 0.75],
    outline: [
      [-32.4, 56.6], [-32.4, -52.6], [-25, -52.6], [-21.8, -54.2], [-20.8, -57.6], [-21.6, -61], [-24.2, -62.9], [-30.8, -62.9], [-30.8, -66.4], [-27, -69], [-22.8, -69], [-22.4, -66.6], [-9.7, -66.6], [-9.4, -69], [-5.7, -69], [-5.7, -61.2], [5.8, -61.2], [5.8, -69], [9.3, -69], [9.3, -52.4],
      [32.6, -52.4], [32.6, -46], [29.4, -46], [28.6, -47.8], [-14.4, -47.8], [-15.3, -47], [-15.3, 45.6], [-17, 46.6], [-17, 61.2], [0.8, 61.2], [1.6, 60.6], [6, 60.6], [6.8, 61.2], [26.6, 61.2], [28, 60], [28.4, 57.2], [31.2, 57.2], [32, 62], [31.2, 66], [29, 67.4], [-24.6, 67.4], [-24.6, 56.6],
    ],
    holes: [...COVER.map(([x, y]) => ({ x, y, r: 1.15 })), ...PORT.map(([x, y]) => ({ x, y, r: 1.15 })), ...BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))],
    sockets: [
      { joint: 'screen', x: -19.3, y: -2.4, n: 56, a: 90 }, { joint: 'battery', x: -25.7, y: -17.2, n: 8, W: 3, pitch: 0.5 }, { joint: 'wave_right', x: -17.9, y: -18, n: 16 }, { joint: 'wave_top', x: -19.4, y: -12.6, n: 14, a: 90 }, { joint: 'camera_main', x: 10.5, y: 64.9, n: 40 }, { joint: 'camera_wide', x: 21.6, y: 64.9, n: 40 },
      { joint: 'buttons_right', side: 'under', x: -20.4, y: 50.8, n: 34, a: 90 }, { joint: 'front_camera', side: 'under', x: -28.2, y: 53.8, n: 26 },
    ],
    faces: {
      front: {
        density: 0.72, keep: [[-32.4, -38.6, -18, -22.6], [-14.6, -52.4, 28, -47.6], [-6.4, -69, 6.6, -60.6]],
        chips: [
          { id: 'processor', x: -24, y: 33, w: 12.6, h: 12.4, t: 0.5, print: 'QUORK SD76G' }, { id: 'ram', slot: 'ram', x: -24, y: 33, w: 12.2, h: 12, t: 0.5, lift: 0.52 }, { id: 'storage', slot: 'storage', x: -24, y: 20.8, w: 12.4, h: 9.4, t: 0.95 },
          { id: 'touch', x: -22, y: 3.6, w: 2.1, h: 2.4, t: 0.5, print: 'PM946' }, { id: 'battery_gauge', x: -30.6, y: -14.4, w: 2.8, h: 3, t: 0.55, print: 'PM616' }, { id: 'nfc', x: -30.4, y: 45.6, w: 2.4, h: 2.6, t: 0.5, print: 'NFC210' }, { id: 'proximity', x: -6.4, y: 64.6, w: 2, h: 2, t: 0.5, finish: 'contact_gold', dot: false },
          { id: 'light', x: -2.2, y: 64.6, w: 3.4, h: 2.4, t: 0.8, finish: 'sensor_window', dot: false }, { id: 'motion', x: -16.4, y: 64.4, w: 2, h: 2.2, t: 0.55, print: '6AXIS' }, { id: 'mic', x: -11.4, y: -63.8, w: 2.6, h: 3.4, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'pressure', x: -14.4, y: -62.6, w: 2, h: 2.4, t: 0.6, finish: 'nickel_can', dot: false }, { id: 'filter', x: -25, y: -40.4, w: 2, h: 2.4, t: 0.5, finish: 'nickel_can', dot: false },
          { id: 'spring1', x: -19, y: 48.8, w: 3.4, h: 1.2, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'spring2', x: -19, y: 46.7, w: 3.4, h: 1.2, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'motor_a', x: -19.2, y: -55.8, w: 1, h: 2.2, t: 0.6, finish: 'contact_gold', dot: false }, { id: 'motor_b', x: -19.4, y: -59.8, w: 1, h: 2, t: 0.6, finish: 'contact_gold', dot: false },
        ],
        coils: [{ x: 7.6, y: -59, w: 1.2, h: 1.9 }, { x: 5.8, y: -59, w: 1.1, h: 1.6 }],
        cans: [
          { id: 'main', slot: 'board_shield', x: -24, y: 27.7, w: 15.6, h: 24.2, t: 1.3, print: 'QUORK SD76G' },
          { id: 'power', x: -24, y: 0, w: 15, h: 23.8, t: 1.3, outline: [[-7.6, -11.6], [0.2, -11.6], [0.2, 6.4], [7.4, 6.4], [7.4, 12.2], [-2.4, 12.2], [-2.4, 10.2], [-7.6, 10.2]], pits: [[-6, -9], [5.6, 8]] },
          { id: 'radio_top', x: -28.6, y: 51.8, w: 6, h: 7.4, t: 1.2 }, { id: 'radio1', x: -26.6, y: -47.4, w: 5.8, h: 8.4, t: 1.25 }, { id: 'radio2', x: -20.2, y: -48.6, w: 5.6, h: 7, t: 1.25 }, { id: 'radio3', x: -20.4, y: -42, w: 5.2, h: 5, t: 1.25 },
          { id: 'low1', x: -15.6, y: -56.4, w: 4.6, h: 6.8, t: 1.25 }, { id: 'low2', x: -9, y: -56.4, w: 7.8, h: 6.6, t: 1.25 }, { id: 'low3', x: 2, y: -55.5, w: 13.2, h: 4.8, t: 1.25 }, { id: 'low4', x: -17.4, y: -63, w: 3, h: 3.8, t: 1.1 },
        ],
      },
      inner: {
        density: 0.8, keep: [[-14.6, -52.4, 28, -47.6]],
        chips: [
          { id: 'power', slot: 'power_chip', x: -20.4, y: 3.4, w: 6.4, h: 6.2, t: 0.65, print: 'MGP109A' }, { id: 'charge', slot: 'charge_chip', x: -20.6, y: -27.6, w: 4.6, h: 4.2, t: 0.6, print: 'CHG2017' }, { id: 'wireless', x: -28, y: -33.6, w: 3.6, h: 3.8, t: 0.6, print: 'WPR5936' }, { id: 'sound', x: -27.6, y: -13.6, w: 3.4, h: 3.4, t: 0.6, print: 'AMP537' },
          { id: 'secure', x: -20, y: -3.2, w: 3, h: 2.8, t: 0.55, print: 'STC1A3' }, { id: 'boot', x: -25.6, y: -26.4, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'mic', x: -14.4, y: -65, w: 2.6, h: 2, t: 0.8, finish: 'nickel_can', dot: false }, { id: 'front_end', x: 13.4, y: 64.6, w: 4, h: 3, t: 0.6, print: 'FEM5844' }, { id: 'front_end2', x: 27, y: -50, w: 2.6, h: 3, t: 0.55, print: 'PM946' },
        ],
        coils: [...[-24.6, -22.4, -20.2, -18].map((x) => ({ x, y: 8.4, w: 1.6, h: 1.4, t: 0.72 })), ...[-24.6, -22.4].map((x) => ({ x, y: -30.6, w: 1.7, h: 1.6, t: 0.72 })), { x: 18.4, y: 64.6, w: 1.2, h: 1.9 }, { x: 20.4, y: 64.6, w: 1.2, h: 1.9 }],
        cans: [
          { id: 'big', x: -23.9, y: 26, w: 15, h: 30, t: 1.2, outline: [[-7.6, -15.4], [3, -15.4], [3, -10], [7.6, -10], [7.6, 14.4], [-7.6, 14.4]], pits: [[-5.4, 11], [5, -7]] }, { id: 'radio', x: -28.4, y: 1.6, w: 6, h: 9.6, t: 1.2 }, { id: 'modem', x: -21.6, y: -15.4, w: 8, h: 11.4, t: 1.2, tape: [0, 0, 5.6, 6, 'sticker_black'] },
          { id: 'small1', x: -20.6, y: -35.4, w: 7, h: 7.6, t: 1.1 }, { id: 'small2', x: -28, y: 47.4, w: 7, h: 5.4, t: 1.1 }, { id: 'low', x: -22, y: -46.2, w: 11, h: 9.4, t: 1.2 }, { id: 'low_a', x: -13.4, y: -56.8, w: 8, h: 6.6, t: 1.2, tape: [0, 0, 5.4, 4.8, 'sticker_black'] }, { id: 'low_b', x: -4.4, y: -55.6, w: 7.6, h: 5.2, t: 1.2 }, { id: 'low_c', x: 4.4, y: -55.6, w: 7.6, h: 5.2, t: 1.2, tape: [0, 0, 5.2, 3.6, 'sticker_black'] },
          { id: 'strip', x: 18.4, y: -50.1, w: 11, h: 2.8, t: 1 }, { id: 'top', x: -6.4, y: 64.4, w: 9, h: 3.4, t: 1 },
        ],
      },
    },
    wet: 'battery', wetSpots: [[-24.4, -20.6, 5, 1.2], [-20, -10.2, 5, 1], [2, -52.8, 6, 0.8]], short: { side: 'front', x: -28.8, y: -10.2 }, scrape: [-6, -49.8, 4, 8],
  },
};
