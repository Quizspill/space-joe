// Askalot Bitmap 7 (names.companies.askalot.devices.bitmap7): the camera bar is now metal like the frame, with a black glass pill for the two lenses. Opens from the
// front. One black board: a left column with the card reader in the middle, a head around the lower side of the cameras, and an arm under the sound box to the right.
// The charge port is soldered to it. A flat aerial cable lies over the shields up to the fast-radio aerial at the top. Millimetres, seen from the front; the camera bar is seen from behind.
import { screwsOf } from '../resize.js';

const top = 0.3, cover = 2.06, L = 1.84, F = 1.76, BAR = 52.5; // L, F = height of the battery's and the aerial's flat cable over the shields, BAR = middle of the camera bar
const COVER = [[-31.6, 49.3], [-14.8, 49.3], [7.2, 42.3], [12.6, 65.8], [28.1, 65.8], [31.45, 47.6], [-31.6, -14.6], [-18.7, -34.6], [-30.6, -70]], PORT = [[-7.2, -68.6], [7.2, -68.6]], SOUND = [31.4, -62.8], HOLD = [-12.8, 52.3];
const lid = ['screen'], open = ['screen', 'board_cover'], T = (l) => l.map((s) => ({ ...s, drive: 'TRI0' }));

export const spec = {
  id: 'bitmap7',
  size: { w: 73.2, h: 155.6, d: 8.7 }, corner: { r: 8.2, ramp: 0.35 }, glassIn: 3.6,
  frame: { flat: 2.3, lip: 3.7, inset: 0.75, seat: 1, shelf: 3.1, wall: 2.5, material: 'phone_frame' },
  front: { active: 3, curve: 1, cut: { w: 4.4, h: 4.4, x: 0, y: 70.8, lens: 0, r: 1.7 }, earpiece: { kind: 'edge', w: 14 } },
  back: { material: 'phone_bitmap7_back', curve: 0.9, split: [BAR - 10.7, BAR + 10.7] },
  camera: {
    x: 0, y: BAR, w: 73.2, h: 22.6, r: 1.6, ramp: 0, high: 2, soft: 1, hug: true, material: 'phone_frame', ringMaterial: 'lens_ring_dark', pill: { x: -10.9, w: 30, h: 14.4 },
    lenses: [{ name: 'main', x: -18.6, y: 0, r: 5.6, slim: true }, { name: 'ultrawide', x: -3.1, y: 0, r: 4.8, slim: true }], extras: { sensor: { x: 16.4, y: 0, r: 0.9 }, flash: { x: 24.8, y: 0, r: 2.5 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [],
    buttons: [{ name: 'button_power', side: 'right', y: 26.8, len: 9.8, w: 2.1, z: 0.2 }, { name: 'button_volume', side: 'right', y: 1.9, len: 19.6, w: 2.1, z: 0.2 }],
    sim: { side: 'left', y: -25.6, len: 16.4, w: 2.2, z: 0.6, lift: 0.5, deep: 16.6 }, port: { w: 9.04, h: 3.26, deep: 7.2, z: 0.1 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [17.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [-17.4] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [-22.6] }],
    bands: { top: [0], left: [-60, 42, 63], bottom: [8.5], right: [-60, 42, 63] },
  },
  screenMaterial: 'phone_bitmap7_screen', batteryMaterial: 'phone_bitmap7_battery', boardMaterial: 'phone_bitmap7_board',
  variants: [128, 256].map((gb) => ({ id: `gb${gb}`, gb, ram: { gb: 8, print: 'RIMECO LP5 8GB' }, storage: { print: `STASHA NV-${gb}G` } })),
  colours: { black: { back: '#35373a', top: '#35373a', bump: '#0b0b0d', metal: '#3a3b3e', band: '#2c2d2f' }, snow: { back: '#ecece9', top: '#ecece9', bump: '#0b0b0d', metal: '#c3c5c6', band: '#b5b7b8' }, lemon: { back: '#dde2bd', top: '#dde2bd', bump: '#0b0b0d', metal: '#cdb48a', band: '#bda57c' } },

  inside: {
    z: { plate: [-3.27, -2.94], top: 2.75 }, plateMaterial: 'port_insert',
    floor: [['pcb_black', [[-28, 60.4], [-6.4, 60.4], [-6.4, 73], [-28, 73]]], ['strip_white', [[-26, -58], [-10, -58], [-10, -51], [-26, -51]]], ['paper_blue', [[-30, -10], [-22, -10], [-22, 30], [-30, 30]]], ['foam_tape', [[11, -72], [27, -72], [27, -62], [11, -62]]]],
    coil: { x: 6.8, y: -8, r: 22, film: [[-16, -56.4], [32.4, -56.4], [32.4, 36.2], [-16, 36.2]] },
    battery: { outline: [[-16.2, -57], [32.6, -57], [32.6, 36], [-16.2, 36]], r: 2, z: [-2.8, 2.25], belly: [8, -10], bellyR: [18, 32], guard: [8.2, -55, 0, 34], tape: [[8.2, -53.4, 48, 5.6]] },
    cameras: [
      { name: 'main', x: 19.35, y: 52.5, w: 19.8, h: 20.4, z: [-2.4, 2], comb: 0, face: 'foil_slate', lens: [-0.75, 0], lensR: 5 }, { name: 'ultrawide', x: 3.1, y: 52.6, w: 10.4, h: 11.4, z: [-2.4, 1.2], comb: 0, face: 'sticker_black', lens: [0, -0.1], lensR: 4 },
    ],
    cameraBars: [[7, 59.4, 5.6, 1.6], [7.6, 43, 3.4, 2.2], [30.2, 47.6, 2.6, 2.6]],
    flash: { x: -24.8, y: BAR, w: 7, h: 6 },
    frontCamera: { x: 0, y: 70.8, w: 8, h: 7.6, z: [-2.2], modules: [{ name: 'camera', x: 0, y: 70.8, w: 7.4, h: 7, z: 2.2 }] },
    speakers: [
      { slot: 'earpiece', print: 'AVM-7', label: [-26, 57, 7, 5], outline: [[-32.6, 53.7], [-19.2, 53.7], [-19.2, 59.9], [-6.6, 59.9], [-6.6, 72.6], [-28.2, 72.6], [-28.2, 67], [-32.6, 67]], z: [0.95, 1.6], mouth: [-13, 72.9, 12, 1], deep: [[-17.4, 66.6, 20.4, 12, -2.5]], contacts: [[-24.8, 55.4], [-22.6, 55.4]],
        steel: { plates: [[[-31, 55.3], [-20.8, 55.3], [-20.8, 61.5], [-8.2, 61.5], [-8.2, 71], [-26.6, 71], [-26.6, 65.4], [-31, 65.4]]], holes: [[-9.8, 62.8, 1, 1]] }, boxes: [['contact_gold', -26, 69.4, 1.2, 4, 1.6, 1.72]] },
      { slot: 'loudspeaker', print: 'ASP-7', label: [28.6, -66.2, 4, 3.4], outline: [[9.7, -73], [27.6, -73], [27.6, -69], [31.8, -69], [31.8, -65.6], [28.4, -62.2], [28.4, -58.2], [-9, -58.2], [-9, -64.5], [9.7, -64.5]], z: [1.66, 2.36], mouth: [17.4, -73.3, 11, 1.3], vent: [22.6, -68.4], deep: [[18.8, -67.2, 16.8, 10.8, -2.85]], contacts: [[-6, -61], [3, -61]],
        steel: { plates: [[[11.4, -71.4], [17.6, -71.4], [23.6, -65.4], [23.6, -59.8], [-7.4, -59.8], [-7.4, -62.9], [11.4, -62.9]]], holes: [[1.6, -60.9, 0.9, 1.4], [4.4, -61.6, 2, 0.9], [13.6, -63.4, 2.6, 2.6]] }, boxes: [['stiffener_steel', 0, -67.2, 17.6, 6, 2.36, 2.5], ['foam_tape', 21.6, -70.4, 8, 2.8, 2.36, 2.44], ['contact_gold', 13.2, -59, 4, 0.9, 2.36, 2.52]] },
    ],
    motor: { print: 'MVB-12', x: -19, y: -65.4, w: 13.6, h: 6, z: [-2.88, -0.8] },
    portFlex: { z: top, outline: [], plates: [], mics: [], tiny: [], sockets: [], solder: { ears: 'port_strap', earZ: 1.3, block: [10, -66.5, 2.1] } },
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: -13, to: 36.4, at: [26.8, 7.4, -3.6] }], tornCable: 'battery',
    fingers: [[-33.2, 45.4, 90], [33.2, 55, 90], [-33.2, -52, 90], [33.2, -50, 90]], pads: [[-26, 73.9, 0], [28, 73.9, 0], [-29, -73.6, 0], [28, -73.6, 0]], antennas: [],
    leads: [{ slot: 'antenna_cable', w: 4, pts: [[-22.6, -5.4, 1.7], [-23.6, -3.4, F], [-24.8, 0, F], [-25, 8, F], [-25, 30, F], [-24.6, 38, F], [-22.4, 43.4, F], [-17.4, 46, F], [-10, 46.4, F], [0, 46.4, F], [4.6, 47.4, F], [7, 51, F], [7.2, 56, F], [7.2, 66, F], [7.4, 69.4, 1.72]], marks: [[-25, 18, 2.6, 14, F + 0.05]] }],
    cables: [
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[-22.6, -5.6, 1.7], [-22.6, -6.8, 1.45]] },
      { joint: 'screen', w: 12, pts: [[-29.4, 2.2, 2.8], [-26.6, 2.2, 2.7], [-24, 2.2, 1.8]] },
      { joint: 'battery', w: 8, pts: [[-15.6, -52.8, 1.3], [-18.2, -53, 1.76], [-21.8, -51.8, L], [-24.2, -48.2, L], [-24.8, -42, L], [-24.6, -31, L], [-23.4, -23, L], [-22, -18.6, L], [-21.6, -16.8, 1.5]] },
      { joint: 'front_camera', w: 7, material: 'flex_amber', pts: [[-3.4, 71, 1.1], [-5.4, 71, 1.7], [-8.6, 70.4, 1.84], [-11.8, 68.4, 1.86], [-13.6, 65.2, 1.86], [-13.9, 61.6, 1.84], [-13.9, 58.4, 1.5]] },
      { joint: 'camera_main', w: 10, material: 'foil_slate', pts: [[10.2, 53, 1.3], [8.4, 53, 1.42], [0, 53, 1.42], [-4, 53, 1.42]] }, { joint: 'camera_wide', w: 7, material: 'flex_amber', pts: [[0.6, 47.6, 0.9], [-0.2, 45.4, 1.3], [-0.5, 44, 1.5]] },
      { joint: 'coil', w: 6, pts: [[-9.4, 35.8, -2.8], [-9.4, 37, -2.2], [-9.4, 37.2, 0], [-9.4, 37.5, 1.2], [-9.4, 40, 1.55]] },
      { joint: 'buttons_right', w: 1.8, pts: [[33.5, 34.8, 0], [33, 36.1, -0.9], [31.4, 36.9, -1.6], [29.4, 37.1, -1.9], [27.8, 37.9, -1.9], [27, 39.4, -1.8]] },
    ],
    covers: [
      {
        slot: 'board_cover', z: cover, material: 'alu_inner', outline: [[-32.6, -71.8], [-9.8, -71.8], [-9.8, -58], [-16.9, -58], [-16.9, 38.4], [32.9, 38.4], [32.9, 69], [30.8, 71.4], [6.2, 71.4], [6.2, 58.9], [-18.9, 58.9], [-18.9, 53.3], [-32.9, 53.3], [-32.9, -41], [-31, -41], [-31, -62], [-32.6, -62]],
        windows: [[19.4, 52.6, 21, 21.4], [-20.4, 2.6, 5, 17.6], [-29.2, 2, 4.6, 13], [-24.6, -27, 11.6, 8.4], [-25.7, 41.6, 2.8, 2.8], [-23.4, -60.6, 4, 2.4]],
        ridges: [[-24.6, 24, 13, 27], [-23.8, -50.4, 11, 12], [-24.6, -16.4, 9, 7], [-5, 53, 16, 8]], foam: [[-26.4, -67.4, 5, 5]], boxes: [['strip_white', -19.4, -66.6, 4.6, 2.2, cover, cover + 0.04], ['contact_gold', -29.6, 44.4, 1, 4.6, cover, cover + 0.12], ['contact_gold', 31, 43.6, 1, 4, cover, cover + 0.12]],
      },
      { slot: 'middle_cover', z: 1.6, material: 'stiffener_steel', outline: [[5.4, 69], [26.6, 69], [26.6, 73.4], [5.4, 73.4]], ridges: [[9.4, 71.2, 4, 2.2]], boxes: [['stiffener_steel', 14.6, 71.6, 16.6, 3, -1.4, 1.62], ['tape_yellow', 14.6, 73.1, 17, 0.7, -1.6, 1.9]] },
      { slot: 'screen_cover', z: 2.42, material: 'stiffener_steel', outline: [[-22.8, -7.2], [-18, -7.2], [-18, 12], [-22.8, 12]], ridges: [[-20.4, 10, 2.4, 1.6]], foam: [[-20.4, 2, 3, 13]] },
    ],
    screws: [
      ...T(COVER.map(([x, y]) => ({ id: 'cover', part: 'board_cover', x, y, mm: 5.1, z: cover + 0.15, under: 0.16 }))), ...T(PORT.map(([x, y]) => ({ id: 'port_strap', part: 'loudspeaker', x, y, mm: 5.1, z: 2.65 }))), ...T([{ id: 'loudspeaker', part: 'loudspeaker', x: SOUND[0], y: SOUND[1], mm: 5.1, z: 2.1 }]),
      ...T(screwsOf('rear_camera', 1.6, [[4.2, 60.9, 5.1]])), ...T([{ id: 'earpiece', part: 'earpiece', x: -30.7, y: 69.2, mm: 5.1, z: 1.5 }, { id: 'middle_cover', part: 'middle_cover', x: 24.8, y: 71.2, mm: 5.1, z: 1.75, under: 0.16 }, { id: 'board', part: 'board', x: HOLD[0], y: HOLD[1], mm: 5.1, z: top }]),
    ],
    screen: {
      z: 2.86, foil: 'phone_copper', sheet: [[-32.8, -74], [32.8, -74], [32.8, 74], [-32.8, 74]],
      films: [
        ['sticker_black', [[8, 42.2], [30.6, 42.2], [30.6, 64.8], [24, 64.8], [24, 68], [14.8, 68], [14.8, 64.8], [8, 64.8]]], ['flex_black', [[-32.4, -33.4], [-19.4, -33.4], [-19.4, 7.8], [-32.4, 7.8]]], ['phone_copper', [[-31.8, -72], [31.8, -72], [31.8, -39.2], [9.4, -39.2], [8.4, -44], [-13.6, -44], [-20.2, -34.4], [-31.8, -34.4]], 0.08],
        ['pcb_green', [[-8.8, -39.6], [5.6, -39.6], [5.6, -25], [-8.8, -25]], 0.18], ['flex_black', [[-20, -32.6], [-14.6, -32.6], [-9.4, -38.4], [-9.4, -26], [-14.6, -24], [-20, -24]], 0.1], ['strip_white', [[-16, -30.8], [-12, -30.8], [-12, -26.8], [-16, -26.8]], 0.12], ['strip_white', [[-29, -2], [-21, -2], [-21, 6], [-29, 6]], 0.04],
        ['flex_amber', [[-32.4, -33.2], [-25.6, -33.2], [-25.6, -26.4], [-32.4, -26.4]], 0.06], ['sensor_window', [[-7, 59.2], [3.6, 59.2], [3.6, 64.2], [-7, 64.2]], 0.05],
      ],
      driver: { x: -26, y: -15.6, w: 10, h: 12 }, driverChips: [[0, 2, 5, 5.6], [0, -3.6, 3.8, 2.8]], hooks: [], pads: [[-30, 68], [-30, 56], [31, 71], [31, -71]], sensor: { x: -1.6, y: 68 },
    },
    order: {
      parts: {
        screen_cover: { under: lid }, board_cover: { under: [...lid, 'screen_cover', 'loudspeaker'] }, middle_cover: { under: open }, antenna_cable: { under: open }, battery: { under: open, bond: ['tape', 4] }, rear_camera: { under: [...open, 'antenna_cable'] }, earpiece: { under: [...open, 'front_camera'] }, loudspeaker: { under: lid },
        board: { under: [...open, 'battery', 'rear_camera', 'loudspeaker', 'antenna_cable', 'earpiece'] }, front_camera: { under: open, bond: ['tape', 1] }, coil: { under: ['battery'], bond: ['tape', 2] }, buttons_right: { under: ['board'], bond: ['tape', 1] }, port: { on: 'board', under: ['board'], bond: ['solder', 6] }, vibration_motor: { under: ['board'], bond: ['tape', 1] },
      },
      joints: { battery: open, coil: [...open, 'antenna_cable'], buttons_right: ['board'], antenna: open },
    },
    simReader: { x: -24.6, y: -25.6, w: 14.6, h: 14, film: true },
  },

  board: {
    seed: 89, z: [top, top - 0.75],
    outline: [
      [-33.2, -72.4], [-9.6, -72.4], [-9.6, -73.2], [-5.9, -73.2], [-5.9, -65.9], [5.9, -65.9], [5.9, -73.2], [9.3, -73.2], [9.3, -61.4], [29.6, -61.4], [29.6, -72], [33.2, -72], [33.2, -57.9], [-16.4, -57.9], [-16.4, 38.4], [33.2, 38.4], [33.2, 71], [29.7, 71], [29.7, 42], [9.6, 42], [9.6, 45.8], [-2.8, 45.8],
      [-2.8, 59.2], [6, 59.2], [6, 63.4], [-6.6, 63.4], [-6.6, 58.2], [-23.4, 58.2], [-23.4, 56], [-28.6, 56], [-28.6, 71], [-33.2, 71],
    ],
    holes: [...COVER.filter((_, i) => i !== 3 && i !== 4), ...PORT, SOUND, [4.2, 60.9], [-30.7, 69.2], HOLD].map(([x, y]) => ({ x, y, r: 1.05 })),
    sockets: [
      { joint: 'screen', x: -20.5, y: 2.2, n: 64, a: 90 }, { joint: 'battery', x: -21.6, y: -13.8, n: 8, W: 3, pitch: 0.5 }, { joint: 'antenna', x: -22.6, y: -9.4, n: 14 }, { joint: 'front_camera', x: -13.9, y: 55.6, n: 34 }, { joint: 'coil', x: -9.4, y: 42.8, n: 34 }, { joint: 'camera_wide', x: -0.5, y: 41.2, n: 38 }, { joint: 'camera_main', x: -6.8, y: 53, n: 48, a: 90 },
      { joint: 'buttons_right', side: 'under', x: 27, y: 40.8, n: 16 },
    ],
    faces: {
      front: {
        density: 0.76, keep: [[-33, -33.1, -17.4, -18.1], [-6.4, -73.4, 6.6, -65.3], [-9, -61.4, 28.4, -58]],
        chips: [
          { id: 'processor', x: -24.8, y: 31.6, w: 13.4, h: 13, t: 0.5, print: 'CRUNCH G2' }, { id: 'ram', slot: 'ram', x: -24.8, y: 31.6, w: 13, h: 12.6, t: 0.5, lift: 0.52 }, { id: 'storage', slot: 'storage', x: -24.8, y: 18.4, w: 13, h: 10.4, t: 0.95 },
          { id: 'proximity', x: 0.2, y: 61.3, w: 3.6, h: 2.6, t: 1, finish: 'port_insert', dot: false }, { id: 'light', x: -4.4, y: 61, w: 3, h: 3.8, t: 1.2, finish: 'sensor_window', dot: false }, { id: 'motion', x: -5, y: 47.4, w: 2.2, h: 2.4, t: 0.6, print: '6AXIS' }, { id: 'aerial_chip', x: 31.4, y: 43.4, w: 1.8, h: 2.2, t: 0.5, print: 'PM616' }, { id: 'aerial_chip2', x: -31.6, y: 64.8, w: 1.8, h: 1.8, t: 0.5, print: 'PM616' },
          { id: 'spring1', x: -20.6, y: 56.6, w: 1.2, h: 2.2, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'spring2', x: -31.6, y: 45.2, w: 1.2, h: 3, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'coax', x: -17.6, y: 52.4, w: 2.4, h: 3.4, t: 0.8, finish: 'nickel_can', dot: false }, { id: 'coax2', x: 19.4, y: 40, w: 3.4, h: 2, t: 0.8, finish: 'nickel_can', dot: false }, { id: 'coax3', x: 13.2, y: 40, w: 3.4, h: 2, t: 0.8, finish: 'nickel_can', dot: false },
          { id: 'mic', x: -12.4, y: -69.6, w: 2.6, h: 3.4, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'charge_guard', x: -14.6, y: -65.6, w: 2.4, h: 2.4, t: 0.5, print: 'PM946' }, { id: 'low_chip', x: 31.4, y: -67.4, w: 2, h: 2.2, t: 0.5, print: 'PM616' },
        ],
        coils: [{ x: 8, y: -63.4, w: 1.2, h: 1.9 }, { x: 31.4, y: 54, w: 1.1, h: 1.6 }, { x: 31.4, y: 60, w: 1.1, h: 1.6 }],
        cans: [
          { id: 'main', slot: 'board_shield', x: -24.8, y: 26.8, w: 16.4, h: 33, t: 1.3, outline: [[-8.2, -16.5], [8.2, -16.5], [8.2, 14.2], [2.2, 14.2], [0.6, 16.4], [-3.4, 16.4], [-4.6, 14.2], [-8.2, 14.2]], tape: [-0.4, -1.4, 14, 28, 'sticker_black'] },
          { id: 'radio', x: -24.2, y: 48.4, w: 10.4, h: 8, t: 1.1, outline: [[0.4, -4], [5.2, -4], [5.2, 2.6], [3.8, 4], [-5.2, 4], [-5.2, 1], [0.4, 1]], pits: [[-3.8, 2.6], [3.6, -2.4]] }, { id: 'radio2', x: -27.2, y: 46.8, w: 4.2, h: 2.8, t: 1.1, pits: [[1, 0]] },
          { id: 'second', x: -28.2, y: -1.4, w: 9.4, h: 21, t: 1.3, tape: [0, 7.4, 9, 5, 'sticker_black'] }, { id: 'small1', x: -28, y: -15.2, w: 4.4, h: 4.6, t: 1.2, pits: [[1.2, 1.2]] }, { id: 'third', x: -27.8, y: -39, w: 10.2, h: 10.8, t: 1.3, tape: [0, 0, 6.6, 6.4, 'sticker_black'] }, { id: 'small2', x: -19.4, y: -40.4, w: 4.2, h: 6.6, t: 1.2, pits: [[0, 2], [0, -2]] },
          { id: 'fourth', x: -25.8, y: -50, w: 13.4, h: 9.6, t: 1.3, tape: [1, -1, 8, 5.4, 'sticker_black'] }, { id: 'low1', x: -23.6, y: -61, w: 12.6, h: 9.6, t: 1.2, outline: [[-6.3, -1.4], [-3, -4.8], [6.3, -4.8], [6.3, 4.8], [-6.3, 4.8]], pits: [[4, 3]] }, { id: 'low3', x: -8.6, y: -61.4, w: 13.4, h: 5.8, t: 1.2, pits: [[-5, 1.6], [5, -1.6]] },
        ],
      },
      inner: {
        density: 0.8, keep: [[-27, -70, -11, -60.6]],
        chips: [
          { id: 'modem', x: -24.8, y: 29, w: 10.4, h: 10, t: 0.75, print: 'GAB 5G-2' }, { id: 'power', slot: 'power_chip', x: -24.6, y: 5.4, w: 6.6, h: 6.4, t: 0.65, print: 'MGP110A' }, { id: 'power2', x: -29.4, y: -8, w: 5, h: 4.8, t: 0.6, print: 'PM616' }, { id: 'charge', slot: 'charge_chip', x: -24, y: -34.6, w: 4.8, h: 4.4, t: 0.6, print: 'PMX-G1' }, { id: 'wireless_charge', x: -30, y: -40, w: 4, h: 4, t: 0.6, print: 'WPR5936' },
          { id: 'sound', x: -28.6, y: -24, w: 3.4, h: 3.4, t: 0.6, print: 'AMP537' }, { id: 'radio', x: -22, y: 48, w: 4.6, h: 4.2, t: 0.6, print: 'FEM5844' }, { id: 'boot', x: -22, y: -24, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'mic', x: 14, y: 40.2, w: 2.4, h: 1.8, t: 0.8, finish: 'nickel_can', dot: false }, { id: 'front_end', x: 18, y: -59.6, w: 4, h: 2.4, t: 0.6, print: 'FEM5844' }, { id: 'wave', x: -8, y: 51, w: 4.6, h: 4, t: 0.6, print: 'WAVY W6E+' },
        ],
        coils: [...[-29, -26.6, -24.2, -21.8].map((x) => ({ x, y: 11, w: 1.7, h: 1.5, t: 0.72 })), ...[-29, -26.6, -24.2, -21.8].map((x) => ({ x, y: -0.6, w: 1.7, h: 1.5, t: 0.72 })), ...[-27, -24.6].map((x) => ({ x, y: -29, w: 1.7, h: 1.6, t: 0.72 }))],
        cans: [
          { id: 'modem_can', x: -24.8, y: 28, w: 15.6, h: 14, t: 1.2, tape: [0, 0, 12, 10, 'sticker_black'] }, { id: 'radio3', x: -28, y: 47.6, w: 5.6, h: 9, t: 1 }, { id: 'power_can', x: -21.4, y: -9.4, w: 7.6, h: 9.6, t: 1.2, tape: [0, 0, 5.4, 6, 'sticker_black'] },
          { id: 'low1', x: -25.4, y: -50.4, w: 13, h: 10, t: 1.2 }, { id: 'low2', x: -2.4, y: -61.2, w: 13, h: 4.6, t: 1.1, tape: [0, 0, 8, 2.8, 'sticker_black'] },
        ],
      },
    },
    wet: 'battery', wetSpots: [[-19, -10.6, 3, 1.2], [-18.8, -17, 3, 1], [7.6, -61, 1.6, 0.8]], short: { side: 'front', x: -18.6, y: -28.8 }, scrape: [-6, -59.4, 4, 8],
  },
};
