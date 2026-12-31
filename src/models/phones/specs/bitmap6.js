// Askalot Bitmap 6 (names.companies.askalot.devices.bitmap6): the first one with the black glass camera bar across the whole back, and two colours of back glass, one above
// the bar and one below. Opens from the front. One black board runs from the cameras down the left side and under the sound box to the charge port, which is
// soldered to it. The fingerprint reader looks through the screen and is glued to its back. Millimetres, seen from the front; the camera bar is seen from behind.
import { screwsOf } from '../resize.js';

const top = 0.3, cover = 2.06, L = 1.86, BAR = 60.2; // L = height of the battery's flat cable over the shields, BAR = middle of the camera bar
const COVER = [[-30.9, 67.3], [-3.1, 57.1], [10.9, 47], [31.6, 45.2], [-18.7, 39.5], [-32.2, 34.5], [-32.2, -27.7], [-18.7, -50.2]], SHORT = [-18.7, -17.9], PORT = [[-7.4, -70.5], [7.4, -70.5]], SOUND = [[32.2, -56.6], [-30.5, -71.2], [29.7, -72.3]];
const lid = ['screen'], open = ['screen', 'board_cover'], T = (l) => l.map((s) => ({ ...s, drive: 'TRI0' }));

export const spec = {
  id: 'bitmap6',
  size: { w: 74.8, h: 158.6, d: 8.9 }, corner: { r: 7.2, ramp: 0.35 }, glassIn: 3.7,
  frame: { flat: 2.4, lip: 3.8, inset: 0.75, seat: 1, shelf: 3.2, wall: 2.5, material: 'phone_frame' },
  front: { active: 3.2, curve: 1.2, cut: { w: 4.4, h: 4.4, x: 0, y: 70.6, lens: 0, r: 1.7 }, earpiece: { kind: 'edge', w: 15 } },
  back: { material: 'phone_bitmap6_back', curve: 0.9, split: [BAR - 10.6, BAR + 10.6] },
  camera: {
    x: 0, y: BAR, w: 74.8, h: 22.4, r: 1.3, ramp: 0, high: 2.1, soft: 0.8, hug: true, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    lenses: [{ name: 'main', x: -19.6, y: 0, r: 5.6, slim: true }, { name: 'ultrawide', x: -5, y: 0, r: 4.6, slim: true }], extras: { flash: { x: 24.7, y: 0, r: 2.5 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [],
    buttons: [{ name: 'button_power', side: 'right', y: 34.4, len: 9.6, w: 2.1, z: 0.2 }, { name: 'button_volume', side: 'right', y: 11.8, len: 19.4, w: 2.1, z: 0.2 }],
    sim: { side: 'left', y: -37.6, len: 16.4, w: 2.2, z: 0.6, lift: 0.5, deep: 16.6 }, port: { w: 9.04, h: 3.26, deep: 7.2, z: 0.1 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [17.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [-17.4] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [-14] }],
    bands: { top: [-22, 22], left: [-60, 60], bottom: [-26, 26], right: [-60, 60] },
  },
  screenMaterial: 'phone_bitmap6_screen', batteryMaterial: 'phone_bitmap6_battery', boardMaterial: 'phone_bitmap6_board',
  variants: [128, 256].map((gb) => ({ id: `gb${gb}`, gb, ram: { gb: 8, print: 'RIMECO LP5 8GB' }, storage: { print: `STASHA NV-${gb}G` } })),
  colours: { black: { back: '#43474a', top: '#75797c', bump: '#0c0c0e', metal: '#232426', band: '#191a1b' }, seafoam: { back: '#c3cec8', top: '#cfe08e', bump: '#0c0c0e', metal: '#232426', band: '#191a1b' }, coral: { back: '#f0c3b4', top: '#e8694c', bump: '#0c0c0e', metal: '#232426', band: '#191a1b' } },

  inside: {
    z: { plate: [-3.35, -2.98], top: 2.85 }, plateMaterial: 'port_insert',
    floor: [['pcb_black', [[-29, 47.6], [-1.6, 47.6], [-1.6, 65], [-29, 65]]], ['strip_white', [[-29.6, 6], [-20.6, 6], [-20.6, 38], [-29.6, 38]]], ['paper_blue', [[13, -70], [19, -70], [19, -64], [13, -64]]]],
    coil: { x: 6, y: -6, r: 22, film: [[-15.6, -54], [31, -54], [31, 41], [-15.6, 41]] },
    battery: { outline: [[-15.7, -55], [31.4, -55], [31.4, 39.7], [-15.7, 39.7]], r: 2, z: [-2.85, 2.3], belly: [8, -8], bellyR: [17, 32], guard: [7.8, -53, 0, 34], tape: [[7.8, -52.7, 46.4, 4, 'tape_yellow']] },
    cameras: [
      { name: 'main', x: 20.2, y: 58.4, w: 19.6, h: 19, z: [-2.4, 2.1], comb: 0, face: 'foil_slate', lens: [-0.6, 1.8], lensR: 5 }, { name: 'ultrawide', x: 4.9, y: 57.6, w: 9.2, h: 15.6, z: [-2.4, 1.6], comb: 0, face: 'foil_slate', lens: [0.1, 2.6], lensR: 4 },
    ],
    cameraBars: [[8.4, 66.4, 4, 1.8]],
    flash: { x: -24.7, y: BAR, w: 7, h: 6 },
    frontCamera: { x: 0, y: 70.6, w: 7, h: 7.4, z: [-2.2], modules: [{ name: 'camera', x: 0, y: 70.6, w: 6.6, h: 6.8, z: 2.2 }] },
    speakers: [
      { slot: 'earpiece', print: 'AVM-6', label: [-16.4, 68, 8, 6], outline: [[-28.2, 58.7], [-10, 58.7], [-10, 62.4], [-5.9, 62.4], [-5.9, 73.6], [-24.5, 73.6], [-24.5, 69], [-28.2, 69]], z: [-2.5, 1.4], mouth: [-14, 73.9, 9, 1], steel: { plates: [[[-21, 60.4], [-11.4, 60.4], [-11.4, 63], [-7.4, 63], [-7.4, 72], [-23, 72], [-23, 66.6], [-21, 64.6]]], holes: [] }, contacts: [[-24.6, 61.4], [-22.6, 61.4]] },
      {
        slot: 'loudspeaker', print: 'ASP-6', label: [-27, -62.8, 5.6, 5], outline: [[-33.2, -69], [-28.4, -69], [-28.4, -72.9], [-9.7, -72.9], [-9.7, -66], [9.7, -66], [9.7, -74.6], [27.6, -74.6], [27.6, -70.4], [32.8, -70.4], [32.8, -60.4], [29.6, -56.7], [-11.6, -56.7], [-14.8, -59.6], [-33.2, -59.6]], z: [1.66, 2.36],
        mouth: [17.4, -74.9, 11, 1.3], vent: [19.6, -70.6], deep: [[19.4, -67.6, 16.4, 11, -2.9]], contacts: [[-12, -61], [-20, -70]], boxes: [['strip_white', 20, -65.4, 4.4, 1.8, 2.36, 2.41], ['contact_gold', -9.6, -59, 6, 2.4, 2.36, 2.6], ['contact_gold', -16, -70.6, 6, 2.2, 2.36, 2.6]],
        steel: { plates: [[[-31.6, -67.6], [-26.8, -67.6], [-26.8, -71.4], [-11.2, -71.4], [-11.2, -64.6], [11.2, -64.6], [11.2, -73.2], [23.4, -73.2], [23.4, -66.4], [18, -66.4], [18, -58.2], [-12.6, -58.2], [-12.6, -61], [-23, -61], [-23, -65.6], [-31.6, -65.6]], [[24, -69], [31.2, -69], [31.2, -60.4], [28.8, -60.4], [28.8, -58.2], [18.6, -58.2], [18.6, -65.8], [24, -65.8]]], holes: [[24.6, -60.6, 0.9, 2.6], [27, -62.8, 2.6, 0.9]] },
      },
    ],
    motor: { print: 'MVB-12', x: -20, y: -62.4, w: 13.6, h: 6, z: [-2.92, -0.8] },
    portFlex: { z: top, outline: [], plates: [], mics: [], tiny: [], sockets: [], solder: { ears: 'lower_cover', earZ: 1.3, block: [10, -68, 2.1] } },
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: -2, to: 41, at: [34.4, 17, 6.6] }], tornCable: 'battery',
    fingers: [[-34, 57.6, 90], [34, 52, 90], [-34, -49, 90], [-34, 20, 90]], pads: [[-24, -76.8, 0], [10, -77, 0], [26, 76.8, 0]], antennas: [],
    cables: [
      { joint: 'screen', w: 12, pts: [[-28.8, -8.6, 2.9], [-26, -8.6, 2.78], [-23.4, -8.6, 1.8]] },
      { joint: 'battery', w: 5, pts: [[-15, -52.2, 1.3], [-18.4, -52.8, 1.76], [-22, -51.8, L], [-24.6, -48.4, L], [-25, -42, L], [-24.8, -30, L], [-24.6, -24.8, 1.5]] },
      { joint: 'front_camera', w: 4.4, material: 'flex_amber', pts: [[-3, 71.2, 1], [-5.4, 71, 1.6], [-8, 69.8, 1.7], [-9.4, 67, 1.72], [-9.6, 62, 1.72], [-9.6, 57.6, 1.68], [-9.6, 55.6, 1.5]] },
      { joint: 'camera_wide', w: 5.6, material: 'flex_amber', pts: [[4.4, 50.6, 1.2], [3.6, 47.4, 1.45]] }, { joint: 'camera_main', w: 9, material: 'foil_slate', pts: [[20.4, 49.6, 1.7], [20.2, 47.8, 1.5]] },
      { joint: 'coil', w: 6, pts: [[-10.4, 40.6, -2.8], [-10.4, 41.3, -2.2], [-10.4, 41.4, 0], [-10.4, 41.8, 1.2], [-10.4, 42.8, 1.55]] },
      { joint: 'buttons_right', w: 1.8, pts: [[34.3, 39, 0], [33.6, 40, -0.9], [31, 40.6, -1.7], [28.2, 41, -1.9], [27, 42, -1.9], [27, 43, -1.8]] },
    ],
    covers: [
      {
        slot: 'board_cover', z: cover, material: 'alu_inner', outline: [[-33.8, -59.2], [-16.9, -59.2], [-16.9, 43], [33.4, 43], [33.4, 46.5], [13.4, 46.5, 0.4], [13.4, 48.6, 0.5], [9.7, 48.6], [9.7, 62], [1.2, 62], [1.2, 58.9], [-5.2, 58.9, 0.5], [-5.2, 57.6, 0.5], [-28.7, 57.6], [-28.7, 69.4], [-33.4, 69.4], [-33.8, 61]],
        windows: [[-29.6, -8.5, 5.8, 13.4], [-21.7, -7.8, 7.2, 17.2], [-24.3, -31.8, 11.4, 5], [-25.7, 45.6, 2.8, 2.8]],
        ridges: [...[-26.4, -23, -19.6, -16.2].flatMap((x) => [[x, 55.4, 2.7, 2.7], [x, 52, 2.7, 2.7]]), [-25.7, 12.4, 11, 14], [2.4, 50, 9, 6]], foam: [[-26.6, 24, 9, 8], [-10, 45.4, 6, 3], [20, 45, 8, 2]],
        boxes: [['foam_tape', -25.4, -40.2, 11.2, 4.4, cover + 0.14, cover + 0.6], ['foam_tape', -25.6, -52.4, 7.6, 9.4, cover + 0.14, cover + 0.6]],
      },
      { slot: 'middle_cover', z: 1.7, material: 'stiffener_steel', outline: [[4.9, 70.8], [27, 70.8, 0.5], [27, 71.9, 0.5], [31, 71.9], [31, 75.1], [4.9, 75.1]], ridges: [[8.6, 73, 5, 2.2], [22.6, 73, 5, 2.2]], boxes: [['stiffener_steel', 15.6, 73, 20.6, 3.2, -1.2, 1.72], ['foam_tape', 12, 73, 6, 3.4, -2.2, -1.18]] },
      { slot: 'lower_cover', z: 2.46, material: 'stiffener_steel', outline: [[-9.4, -72.3], [9.4, -72.3], [9.4, -68.7], [-9.4, -68.7]], ridges: [[0, -70.5, 8.4, 2]] },
    ],
    screws: [
      ...T(COVER.map(([x, y]) => ({ id: 'cover', part: 'board_cover', x, y, mm: 4.8, z: cover + 0.15, under: 0.16 }))), ...T([{ id: 'cover_short', part: 'board_cover', x: SHORT[0], y: SHORT[1], mm: 2.4, z: cover + 0.15, under: 0.16 }]),
      ...T(PORT.map(([x, y]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm: 4.8, z: 2.61, under: 1.35 }))), ...T(SOUND.map(([x, y]) => ({ id: 'loudspeaker', part: 'loudspeaker', x, y, mm: 4.8, z: 2.1 }))),
      ...T(screwsOf('rear_camera', 1.6, [[30.5, 70, 4.8], [6, 67.6, 4.8]])), ...T(screwsOf('earpiece', 1.4, [[-27, 71.4, 3.6], [-7.7, 59.5, 3.6]])), ...T([{ id: 'middle_cover', part: 'middle_cover', x: 29.2, y: 73.5, mm: 4, z: 1.85, under: 0.16 }]),
    ],
    screen: {
      z: 2.95, foil: 'phone_copper', sheet: [[-33.6, -75.4], [33.6, -75.4], [33.6, 75.4], [-33.6, 75.4]],
      films: [
        ['cable_blue', [[10.5, -37], [33, -37], [33, 72.6], [6, 72.6], [6, 61], [-4.6, 61], [-4.6, 72.6], [-32.4, 72.6], [-32.4, -0.6], [-13.6, -0.6], [-13.6, -24.7], [10.5, -24.7]]], ['flex_black', [[-32.6, -74.8], [32.6, -74.8], [32.6, -39.6], [9.8, -39.6], [9.8, -45], [-9.8, -45], [-17.6, -37], [-17.6, -21.6], [-32, -21.6], [-32.6, -40]]],
        ['pcb_green', [[-7.8, -43], [7.6, -43], [7.6, -27.4], [-7.8, -27.4]], 0.18], ['flex_black', [[-19, -36], [-7.6, -36], [-7.6, -28.8], [-19, -28.8]], 0.08], ['strip_white', [[-14.6, -34.8], [-10.8, -34.8], [-10.8, -31], [-14.6, -31]], 0.1], ['strip_white', [[-20.8, 22], [-11.4, 22], [-11.4, 55.8], [-20.8, 55.8]], 0.03], ['strip_white', [[-31.8, 22], [-22.4, 22], [-22.4, 55.8], [-31.8, 55.8]], 0.03],
        ['flex_amber', [[-29.6, -19.4], [-21, -19.4], [-21, -1.4], [-29.6, -1.4]], 0.06], ['foam_tape', [[-22, 3], [-15, 3], [-15, 17], [-22, 17]], 0.1],
      ],
      driver: { x: -25, y: -30.4, w: 11, h: 13 }, driverChips: [[0, 2, 5.4, 6], [0, -3.8, 4, 3]], hooks: [], pads: [[-30, 66], [-30, 63]], sensor: { x: -3, y: 62.4 },
    },
    order: {
      parts: {
        board_cover: { under: lid }, battery: { under: open, bond: ['tape', 4] }, rear_camera: { under: open }, earpiece: { under: [...open, 'front_camera'] }, loudspeaker: { under: [...open, 'lower_cover'] }, board: { under: [...open, 'lower_cover', 'battery', 'rear_camera', 'loudspeaker'] }, front_camera: { under: open, bond: ['tape', 1] },
        coil: { under: ['battery'], bond: ['tape', 2] }, buttons_right: { under: ['board'], bond: ['tape', 1] }, port: { on: 'board', under: ['board'], bond: ['solder', 6] }, vibration_motor: { under: ['board'], bond: ['tape', 1] },
      },
      joints: { battery: open, coil: open, buttons_right: ['board'] },
    },
    simReader: { x: -25.3, y: -37.6, w: 14.6, h: 14, film: true },
  },

  board: {
    seed: 83, z: [top, top - 0.75],
    outline: [
      [-34, -74], [-9.6, -74], [-9.6, -74.8], [-5.9, -74.8], [-5.9, -67.4], [5.9, -67.4], [5.9, -74.8], [9.3, -74.8], [9.3, -61.6], [30.4, -61.6], [30.4, -57], [-16.2, -57], [-16.2, 42.2], [34, 42.2], [34, 72.6], [28.8, 72.6], [28.8, 48.4], [-0.8, 48.4], [-0.8, 66.2], [-5.6, 66.2], [-5.6, 60.8], [-6.4, 57.4],
      [-13.8, 57.4], [-13.8, 50.4], [-28.4, 50.4], [-28.4, 72], [-34, 72],
    ],
    holes: [...COVER, SHORT, ...PORT, SOUND[1], [30.5, 70]].map(([x, y]) => ({ x, y, r: 1.05 })),
    sockets: [
      { joint: 'screen', x: -19.9, y: -8.6, n: 64, a: 90 }, { joint: 'battery', x: -24.6, y: -21.8, n: 8, W: 3, pitch: 0.5 }, { joint: 'front_camera', x: -9.6, y: 52.7, n: 36 }, { joint: 'coil', x: -10.4, y: 45.4, n: 40 }, { joint: 'camera_wide', x: 3.4, y: 44.8, n: 44 }, { joint: 'camera_main', x: 20, y: 45, n: 56 },
      { joint: 'buttons_right', side: 'under', x: 27, y: 45.4, n: 20 },
    ],
    faces: {
      front: {
        density: 0.72, keep: [[-33, -45, -17.4, -30.2], [-6.4, -74.8, 6.6, -66.8], [12, -61.6, 28, -57]],
        chips: [
          { id: 'processor', x: -25, y: 24.6, w: 13.4, h: 13, t: 0.5, print: 'CRUNCH G1' }, { id: 'ram', slot: 'ram', x: -25, y: 24.6, w: 13, h: 12.6, t: 0.5, lift: 0.52 }, { id: 'storage', slot: 'storage', x: -25, y: 11.6, w: 13, h: 10.4, t: 0.95 },
          { id: 'wireless', x: -24.2, y: 38.2, w: 7.4, h: 9.6, t: 1, print: 'WAVY W6E+', finish: 'nickel_can' }, { id: 'nfc', x: -31.4, y: 61.6, w: 2.6, h: 2.8, t: 0.5, print: 'NFC210' }, { id: 'light', x: -3.2, y: 63.4, w: 3.8, h: 3, t: 0.9, finish: 'sensor_window', dot: false }, { id: 'proximity', x: -3.2, y: 60.4, w: 3, h: 1.8, t: 0.8, finish: 'port_insert', dot: false },
          { id: 'pressure', x: -14.6, y: 45.4, w: 2.2, h: 2.2, t: 0.7, finish: 'nickel_can', dot: false }, { id: 'motion', x: -4.4, y: 47.4, w: 2.4, h: 2.6, t: 0.6, print: '6AXIS' }, { id: 'touch', x: -27, y: -27.2, w: 2.2, h: 2.4, t: 0.5, print: 'PM946' }, { id: 'secure', x: -30.4, y: -20.6, w: 3, h: 3, t: 0.55, print: 'STC1A3' }, { id: 'aerial_chip', x: 31.4, y: 58.4, w: 2, h: 2.2, t: 0.5, print: 'PM616' },
          { id: 'spring1', x: -19.8, y: 48, w: 2.2, h: 1.6, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'spring2', x: -31.4, y: 53.4, w: 2.4, h: 1.4, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'spring3', x: -31.6, y: 57, w: 3, h: 1.2, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'mic', x: -12.4, y: -70.6, w: 2.6, h: 3.4, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'charge_guard', x: -21.4, y: -69.4, w: 2.4, h: 2.4, t: 0.5, print: 'PM946' }, { id: 'pad', x: -17, y: -69.4, w: 2.6, h: 1.8, t: 0.4, finish: 'contact_gold', dot: false },
        ],
        coils: [{ x: 7.6, y: -64, w: 1.2, h: 1.9 }, { x: 31.4, y: 63.4, w: 1.1, h: 1.6 }, { x: 31.4, y: 55, w: 1.1, h: 1.6 }],
        cans: [
          { id: 'main', slot: 'board_shield', x: -25, y: 18, w: 16.4, h: 27.6, t: 1.3, outline: [[-8.2, -13.8], [8.2, -13.8], [8.2, 15], [4.4, 15], [3.2, 13.8], [-8.2, 13.8]], tape: [1.4, -2.6, 12.6, 20, 'sticker_black'] },
          { id: 'second', x: -28.2, y: -7.2, w: 10.6, h: 20, t: 1.3, tape: [0, 0, 9.4, 18.6, 'sticker_black'] },
          { id: 'top_left', x: -29, y: 43, w: 9, h: 12.6, t: 1.3, outline: [[-4.5, -6.3], [-0.6, -6.3], [-0.6, 3], [4.5, 3], [4.5, 6.3], [-4.5, 6.3]], pits: [[-3, 4.6]] }, { id: 'small1', x: -19.2, y: -24.8, w: 4.6, h: 6, t: 1.2, pits: [[1.4, 2]] },
          { id: 'flat', x: -27.4, y: -50.4, w: 12, h: 7.8, t: 1.2, tape: [0, 0, 11, 6.8, 'sticker_black'] }, { id: 'low1', x: -27, y: -61.2, w: 12, h: 7.6, t: 1.2, pits: [[-4, -2]] }, { id: 'low2', x: -17.6, y: -61, w: 5.2, h: 6.6, t: 1.2, pits: [[0, 2]] }, { id: 'low3', x: -4.6, y: -61, w: 18.4, h: 6, t: 1.2, outline: [[-9.2, -3], [-1, -3], [-0.4, -1.6], [9.2, -1.6], [9.2, 3], [-9.2, 3]], pits: [[-7, 1], [7, 1]] },
        ],
      },
      inner: {
        density: 0.8, keep: [[-26, -74, -13, -58.4]],
        chips: [
          { id: 'modem', x: -25, y: 27, w: 10.4, h: 10, t: 0.75, print: 'GAB 5G-1' }, { id: 'power', slot: 'power_chip', x: -24.4, y: 5.4, w: 6.6, h: 6.4, t: 0.65, print: 'MGP109A' }, { id: 'power2', x: -29.4, y: -8, w: 5, h: 4.8, t: 0.6, print: 'PM616' }, { id: 'charge', slot: 'charge_chip', x: -22, y: -33.6, w: 4.8, h: 4.4, t: 0.6, print: 'PMX-G1' }, { id: 'wireless_charge', x: -30, y: -34, w: 4, h: 4, t: 0.6, print: 'WPR5936' },
          { id: 'sound', x: -29.8, y: -18.6, w: 3.4, h: 3.4, t: 0.6, print: 'AMP537' }, { id: 'radio', x: -9, y: 46.6, w: 4.6, h: 4.4, t: 0.6, print: 'FEM5844' }, { id: 'boot', x: -22, y: -22, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'mic', x: 14, y: 45.4, w: 2.6, h: 2, t: 0.8, finish: 'nickel_can', dot: false }, { id: 'front_end', x: 18, y: -59.2, w: 4, h: 3, t: 0.6, print: 'FEM5844' }, { id: 'front_end2', x: 26, y: -59.2, w: 2.6, h: 3, t: 0.55, print: 'PM946' },
        ],
        coils: [...[-29, -26.6, -24.2, -21.8].map((x) => ({ x, y: 11, w: 1.7, h: 1.5, t: 0.72 })), ...[-29, -26.6, -24.2, -21.8].map((x) => ({ x, y: -0.6, w: 1.7, h: 1.5, t: 0.72 })), ...[-27, -24.6].map((x) => ({ x, y: -28.6, w: 1.7, h: 1.6, t: 0.72 }))],
        cans: [
          { id: 'modem_can', x: -25, y: 26, w: 15.6, h: 14, t: 1.2, tape: [0, 0, 12, 10, 'sticker_black'] }, { id: 'radio_can', x: -28.6, y: 43, w: 9, h: 10, t: 1.1 }, { id: 'radio2', x: 5, y: 45.2, w: 9, h: 5, t: 1 }, { id: 'power_can', x: -21.6, y: -10, w: 8, h: 9.6, t: 1.2, tape: [0, 0, 5.4, 6, 'sticker_black'] },
          { id: 'low1', x: -26, y: -49.8, w: 11, h: 9, t: 1.2 }, { id: 'low2', x: -5, y: -61.6, w: 13, h: 7, t: 1.1, tape: [0, 0, 8, 4.6, 'sticker_black'] },
        ],
      },
    },
    wet: 'battery', wetSpots: [[-22, -18.6, 4, 1.2], [-20, -15.8, 4, 1], [6, -65, 5, 0.8]], short: { side: 'front', x: -28.4, y: -24.6 }, scrape: [-6, -58.6, 4, 8],
  },
};
