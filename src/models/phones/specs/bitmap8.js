// Askalot Bitmap 8 (names.companies.askalot.devices.bitmap8): smaller and rounder than bitmap7, with a longer glass pill in the metal camera bar and a flat screen.
// Opens from the front. One black board: a wide head beside the cameras, a left column with the card reader, a thin arm under the cameras and one along the bottom,
// with the charge port soldered to it. The flat aerial cable lies on top of the big metal cover and has to come off first. Millimetres, seen from the front; the camera bar is seen from behind.
import { screwsOf } from '../resize.js';

const top = 0.3, cover = 2.06, L = 1.84, F = 2.36, BAR = 52.9; // L = height of the battery's flat cable over the shields, F = of the aerial cable over the cover, BAR = middle of the camera bar
const COVER = [[-27.1, 66], [-30.6, 59.3], [-9.1, 56.4], [-30.1, 44.8], [-29.4, 37.8], [5.6, 41.2], [-31, -24.3], [-31, -62.4]], PORT = [[-7, -66.05], [7, -66.05]], HOLD = [[-15.7, 48.1], [-17.4, -43.2]];
const lid = ['screen'], open = ['screen', 'board_cover'], T = (l) => l.map((s) => ({ ...s, drive: 'TRI0' }));

export const spec = {
  id: 'bitmap8',
  size: { w: 70.8, h: 150.5, d: 8.9 }, corner: { r: 10.2, ramp: 0.35 }, glassIn: 3.6,
  frame: { flat: 2.4, lip: 3.8, inset: 0.75, seat: 1, shelf: 3.1, wall: 2.5, material: 'phone_frame' },
  front: { active: 2.6, curve: 1, cut: { w: 4.2, h: 4.2, x: 0, y: 67.4, lens: 0, r: 1.6 }, earpiece: { kind: 'edge', w: 14 } },
  back: { material: 'phone_bitmap8_back', curve: 1.2, split: [BAR - 10.3, BAR + 8.5] },
  camera: {
    x: 0, y: BAR, w: 70.8, h: 21.8, r: 1.8, ramp: 0, high: 2.2, soft: 1.1, hug: true, material: 'phone_frame', ringMaterial: 'lens_ring_dark', pills: [[-9.2, 0, 31.6, 14.6]],
    lenses: [{ name: 'main', x: -17.6, y: 0, r: 5.8, slim: true }, { name: 'ultrawide', x: -0.8, y: 0, r: 5, slim: true }], extras: { sensor: { x: 16.8, y: 0, r: 0.9 }, flash: { x: 23.4, y: 0, r: 2.5 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [],
    buttons: [{ name: 'button_power', side: 'right', y: 29.5, len: 9.8, w: 2.1, z: 0.2 }, { name: 'button_volume', side: 'right', y: 6.9, len: 20, w: 2.1, z: 0.2 }],
    sim: { side: 'left', y: -34.8, len: 16.4, w: 2.2, z: 0.6, lift: 0.5, deep: 16.4 }, port: { w: 9.04, h: 3.26, deep: 7.2, z: 0.1 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 9.4, x: [16.2] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.75, w: 9.4, x: [-16.2] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [-20.6] }],
    bands: { top: [0], left: [-59.8, -40.6, 59.6], bottom: [7.6], right: [-59.6, 40.6, 59.8] },
  },
  screenMaterial: 'phone_bitmap8_screen', batteryMaterial: 'phone_bitmap8_battery', boardMaterial: 'phone_bitmap8_board',
  variants: [128, 256].map((gb) => ({ id: `gb${gb}`, gb, ram: { gb: 8, print: 'RIMECO LP5X 8GB' }, storage: { print: `STASHA NV-${gb}G` } })),
  colours: { black: { back: '#333538', top: '#333538', bump: '#0b0b0d', metal: '#37393c', band: '#292a2d' }, hazel: { back: '#a3a89d', top: '#a3a89d', bump: '#0b0b0d', metal: '#878c87', band: '#787d78' }, rose: { back: '#efd3c9', top: '#efd3c9', bump: '#0b0b0d', metal: '#dbb5a3', band: '#cca694' }, mint: { back: '#d3e8db', top: '#d3e8db', bump: '#0b0b0d', metal: '#b7cdc0', band: '#a8beb1' } },

  inside: {
    z: { plate: [-3.35, -3], top: 2.75 }, plateMaterial: 'port_insert', ribs: [[-20.4, -71, 13, 1.9, 3.2]],
    floor: [['strip_white', [[-10, -51], [16, -51], [16, -45], [-10, -45]]], ['paper_blue', [[-14, 26], [28, 26], [28, 34], [-14, 34]]], ['foam_tape', [[10, -69], [26, -69], [26, -60], [10, -60]]], ['phone_copper', [[-30.6, 2], [-17, 2], [-17, 26], [-30.6, 26]]]],
    coil: { x: 7.4, y: -4, r: 20, film: [[-14.4, -44], [29, -44], [29, 25.6], [-14.4, 25.6]] },
    battery: { outline: [[-14.8, -52.2], [29.8, -52.2], [29.8, 35.4], [-14.8, 35.4]], r: 2, z: [-2.9, 2.3], belly: [7.5, -8], bellyR: [17, 32], guard: [7.5, -50.2, 0, 34], tape: [[7.5, -48.8, 44, 5.8], [7.5, -18.6, 44.2, 16.6, 'sticker_black']] },
    cameras: [
      { name: 'main', x: 17.7, y: 53.1, w: 19.8, h: 18.6, z: [-2.4, 2], comb: 0, face: 'foil_slate', lens: [-0.1, -0.2], lensR: 5.2 }, { name: 'ultrawide', x: 0.8, y: 53, w: 10.8, h: 11.4, z: [-2.4, 1.2], comb: 0, face: 'sticker_black', lens: [0, -0.1], lensR: 4.2 },
    ],
    cameraBars: [[12.2, 63.2, 4, 2.4], [28.6, 47.6, 2.6, 4]],
    flash: { x: -23.4, y: BAR, w: 6.4, h: 5.6 },
    frontCamera: { x: 0, y: 67.4, w: 8, h: 7.6, z: [-2.2], modules: [{ name: 'camera', x: 0, y: 67.4, w: 7.4, h: 7, z: 2.2 }] },
    speakers: [
      { slot: 'earpiece', print: 'AVM-8', label: [-11, 68.6, 6, 3], outline: [[-22.7, 58.2], [-6.6, 58.2], [-6.6, 70.8], [-24.8, 70.8], [-24.8, 63.4]], z: [0.95, 1.6], mouth: [-13, 71.1, 12, 1], deep: [[-14.4, 64.6, 14.6, 11.6, -2.5]], contacts: [[-23.4, 65], [-23.4, 68]],
        steel: { plates: [[[-20.8, 59.8], [-8.2, 59.8], [-8.2, 69.2], [-20.8, 69.2]]], holes: [[-18.6, 67.4, 1.2, 1.2]] }, boxes: [['contact_gold', -23.2, 66.4, 1, 3.6, 1.6, 1.72]] },
      { slot: 'loudspeaker', print: 'ASP-8', label: [16, -64, 6.4, 6], outline: [[9.4, -70.4], [25.4, -70.4], [30.8, -66.4], [30.8, -62.2], [26.9, -62.2], [26.9, -58.1], [5.4, -58.1], [5.4, -62.3], [9.4, -62.3]], z: [1.66, 2.36], mouth: [16.2, -70.7, 9.4, 1.3], vent: [23.6, -66.4], deep: [[17.8, -64.6, 17, 10.6, -2.85]], contacts: [[11, -68.6], [18, -59.2]],
        steel: { plates: [[[11.4, -68.8], [24.6, -68.8], [25.2, -68.2], [25.2, -59.7], [11.4, -59.7]]], holes: [[12.6, -66.8, 1.4, 3]] }, boxes: [['foam_tape', 7.4, -60.2, 2.6, 2.8, 2.36, 2.6], ['contact_gold', 27.6, -64.4, 1, 3, 2.36, 2.5], ['contact_gold', 20.4, -59.8, 4, 0.9, 2.36, 2.5]] },
    ],
    motor: { print: 'MVB-12', x: -21.2, y: -66.2, w: 14, h: 7, z: [-2.92, 1.2] },
    portFlex: { z: top, outline: [], plates: [], mics: [], tiny: [], sockets: [], solder: { ears: 'lower_cover', earZ: 1.3, block: [10, -63.95, 2.1] } },
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: -9, to: 35.8, at: [29.5, 12.2, 1.6] }], tornCable: 'battery',
    fingers: [[-32, 50, 90], [32, 21, 90], [-32, -48, 90], [32, -50, 90]], pads: [[-23, 72.4, 0], [24, 72.4, 0], [-24, -71.9, 0], [24, -71.9, 0]], antennas: [],
    leads: [{ slot: 'antenna_cable', w: 5, pts: [[-22, -19.2, 1.6], [-23.1, -19.1, 2.1], [-24.6, -18.2, F], [-26.4, -15.6, F], [-26.8, -11, F], [-26.8, -2, F], [-26.8, 8, F], [-25.4, 13.4, F], [-21.6, 18.4, F], [-18.8, 23.4, F], [-18.1, 29, F], [-18, 36, F], [-17, 41, F], [-13.6, 44.6, F], [-8, 46, F], [-2.4, 47.6, F], [1.8, 51.4, F], [4.2, 56.4, F], [5, 61.4, F], [5.2, 66, 2]], marks: [[-26.8, -2, 3, 4, F + 0.05]] }],
    cables: [
      { joint: 'antenna', from: 'antenna_cable', w: 4, pts: [[-21.8, -19.2, 1.6], [-20.8, -19.2, 1.45]] },
      { joint: 'screen', w: 12, pts: [[-27.8, -8.2, 2.8], [-25, -8.2, 2.74], [-22.2, -8.2, 1.8]] },
      { joint: 'battery', w: 7, pts: [[-14.2, -48.4, 1.3], [-16.8, -48.5, 1.76], [-20.4, -47.6, L], [-23, -44.6, L], [-23.5, -39.6, L], [-23.2, -33.4, L], [-21.8, -30, L], [-20.2, -28, L], [-19.6, -26.5, 1.5]] },
      { joint: 'front_camera', w: 7, material: 'flex_amber', pts: [[-3.4, 67.2, 1.1], [-5.4, 67.2, 1.7], [-9, 67, 1.84], [-13.4, 65.8, 1.86], [-17, 63, 1.86], [-18.5, 59.4, 1.86], [-18.6, 56.6, 1.8], [-18.6, 54.8, 1.5]] },
      { joint: 'camera_main', w: 11, pts: [[8, 47.4, 1.3], [6, 47, 1.42], [0, 45, 1.42], [-6, 44, 1.42], [-8.2, 43.9, 1.42]] }, { joint: 'camera_wide', w: 7, material: 'flex_amber', pts: [[-1, 47.4, 0.7], [-1.2, 45.4, 1.1], [-1.4, 43.4, 1.2]] },
      { joint: 'coil', w: 5, pts: [[13, 35, -2.8], [13, 36.2, -2.2], [13, 36.4, 0], [13, 36.7, 1.2], [13, 38.2, 1.5]] },
      { joint: 'buttons_right', w: 1.8, pts: [[32.2, 34, 0], [31.7, 35.3, -0.9], [30, 36.1, -1.6], [27.6, 36.3, -1.9], [26, 36.9, -1.9], [25, 38.2, -1.8]] },
    ],
    covers: [
      {
        slot: 'board_cover', z: cover, material: 'alu_inner', outline: [[-32.4, -64.6], [-29.4, -64.6], [-29.4, -69.6], [-9.8, -69.6], [-9.8, -62.9], [3.8, -62.9], [3.8, -57.6], [-15.4, -57.6], [-15.4, 38.4], [8, 38.4], [8, 43.4], [5.2, 43.4], [5.2, 63.4], [-5.2, 63.4], [-5.2, 57.9], [-10.8, 57.9], [-10.8, 55.8], [-28.4, 55.8], [-28.4, 61.6], [-25.2, 64.2], [-25.2, 67.7], [-28.8, 67.7], [-32.4, 61.2]],
        windows: [[-10.3, 51.6, 9.2, 6.4], [-18.8, 47.2, 3.4, 3.4], [-29.7, -7.8, 3.2, 14], [-20.3, -10.2, 8.2, 23], [-21.2, -37.6, 5.6, 6.2], [-19, -63.4, 2.6, 2.6]],
        ridges: [[-23.4, 24, 12, 18], [-23, -47.6, 12, 14], [-13.4, -60.3, 5.4, 2.6], [0, 58.6, 8, 7], [-26.4, 47, 4, 10]], foam: [[-29.2, 52.6, 2.4, 5], [-29, 28, 2.4, 6], [-29, -40, 2.4, 6], [-29, -54, 2.4, 6]],
        boxes: [['strip_white', -23.8, -29.8, 4.6, 4.6, cover + 0.14, cover + 0.18], ['sticker_black', -16.6, 43.2, 4.6, 5, cover + 0.14, cover + 0.18], ['contact_gold', -29, 28.8, 1.2, 3.6, cover + 0.14, cover + 0.3], ['contact_gold', -28.4, -40.4, 3.6, 1, cover + 0.14, cover + 0.3], ['contact_gold', -25.4, -61.2, 3.6, 1, cover + 0.14, cover + 0.3], ['contact_gold', -2, -61, 3.6, 1, cover + 0.14, cover + 0.3]],
      },
      { slot: 'middle_cover', z: 1.86, material: 'alu_inner', outline: [[17.4, 39.4], [28.4, 39.4], [31.6, 44], [31.6, 67.2], [30, 69.6], [5.6, 69.6], [5.6, 63], [28.2, 63], [28.2, 41.9], [17.4, 41.9]], ridges: [[18, 67.6, 9, 2.4]], windows: [[12.2, 64.8, 1.5, 1.5], [29.7, 47.6, 1.5, 1.5]],
        boxes: [['stiffener_steel', 16, 68.4, 21, 2.2, -1.4, 1.88], ['tape_yellow', 16, 70, 22, 0.7, -1.6, 2.1], ['contact_gold', 12.4, 67.8, 4, 0.9, 2, 2.14], ['contact_gold', 24.4, 67.8, 4, 0.9, 2, 2.14], ['contact_gold', 29.6, 43.6, 0.9, 3, 2, 2.14]] },
      { slot: 'screen_cover', z: 2.42, material: 'stiffener_steel', outline: [[-21.2, -16.4], [-16.2, -16.4], [-16.2, 3.2], [-21.2, 3.2]], ridges: [[-18.7, -7.6, 1.6, 13], [-18.7, 1.4, 2.6, 1.6]], foam: [[-18.7, -7.4, 3, 11]] },
      { slot: 'lower_cover', z: 2.46, material: 'stiffener_steel', outline: [[-9, -67.85], [9, -67.85], [9, -64.25], [-9, -64.25]], ridges: [[0, -66.05, 8.4, 2]] },
    ],
    screws: [
      ...T(COVER.map(([x, y]) => ({ id: 'cover', part: 'board_cover', x, y, mm: 5.1, z: cover + 0.15, under: 0.16 }))), ...T(PORT.map(([x, y]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm: 5, z: 2.61, under: 1.35 }))), ...T([{ id: 'loudspeaker', part: 'loudspeaker', x: 29.4, y: -60, mm: 5, z: 2.1 }]),
      ...T(screwsOf('rear_camera', 2.32, [[12.2, 64.8, 5.1], [29.7, 47.6, 5.1]])), ...T([{ id: 'earpiece', part: 'earpiece', x: -24.4, y: 59.6, mm: 2.5, z: 1.5 }, { id: 'middle_cover', part: 'middle_cover', x: 27.6, y: 64.9, mm: 5.1, z: 2.01, under: 0.16 }]), ...T(HOLD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 3.5, z: top }))),
    ],
    screen: {
      z: 2.86, foil: 'phone_copper', sheet: [[-31.6, -70.4], [31.6, -70.4], [31.6, 70.4], [-31.6, 70.4]],
      films: [
        ['sticker_black', [[-27, -47], [28.6, -47], [28.6, 61], [7, 61], [7, 68.6], [-27, 68.6]]], ['foil_slate', [[8, 44], [28, 44], [28, 65], [8, 65]], 0.05], ['sticker_black', [[11, 48], [25, 48], [25, 61], [11, 61]], 0.08], ['flex_black', [[-31, -36], [-18.6, -36], [-18.6, 0.6], [-31, 0.6]], 0.03],
        ['phone_copper', [[-18, -47.4], [8.6, -47.4], [8.6, -20.6], [-18, -20.6]], 0.04], ['phone_copper', [[-30, -70], [30, -70], [30, -48], [-30, -48]], 0.09], ['graphite_sheet', [[-9.4, -38.6], [6.2, -38.6], [6.2, -23], [-9.4, -23]], 0.2], ['flex_black', [[-20, -36], [-9, -36], [-9, -28], [-20, -28]], 0.1], ['strip_white', [[-14.8, -34], [-10.8, -34], [-10.8, -30], [-14.8, -30]], 0.12],
        ['shield_can', [[-30.6, -54.6], [-19.6, -54.6], [-19.6, -37.4], [-30.6, -37.4]], 0.32], ['flex_amber', [[-31, -15], [-25.6, -15], [-25.6, -1.6], [-31, -1.6]], 0.06], ['strip_white', [[-23.6, -20.6], [-19.6, -20.6], [-19.6, -14], [-23.6, -14]], 0.05],
      ],
      driver: { x: -24.8, y: -26, w: 10, h: 12 }, driverChips: [[0, 2, 5, 5.6], [0, -3.6, 3.8, 2.8]], hooks: [], pads: [[-29.6, 50], [-29.6, 36], [30.2, 30], [30.2, -30]], sensor: { x: -10.4, y: 51.6 },
    },
    order: {
      parts: {
        screen_cover: { under: lid }, lower_cover: { under: lid }, antenna_cable: { under: lid, bond: ['tape', 1] }, board_cover: { under: [...lid, 'screen_cover', 'lower_cover', 'antenna_cable'] }, loudspeaker: { under: [...lid, 'lower_cover'] }, battery: { under: open, bond: ['tape', 4] }, rear_camera: { under: open }, middle_cover: { under: [...open, 'rear_camera'] },
        front_camera: { under: open, bond: ['tape', 1] }, earpiece: { under: [...open, 'front_camera'] }, board: { under: [...open, 'battery', 'rear_camera', 'loudspeaker', 'earpiece'] }, coil: { under: ['battery'], bond: ['tape', 2] }, buttons_right: { under: ['board'], bond: ['tape', 1] },
        port: { on: 'board', under: ['board'], bond: ['solder', 6] }, vibration_motor: { under: ['board'], bond: ['tape', 1] },
      },
      joints: { battery: open, coil: open, buttons_right: ['board'], antenna: lid },
    },
    simReader: { x: -23.7, y: -34.8, w: 14.4, h: 12.8, film: true },
  },

  board: {
    seed: 101, z: [top, top - 0.75],
    outline: [
      [-32.6, -66.4], [-30.6, -70.2], [-29, -70.2], [-29, -62.2], [-13.6, -62.2], [-13.6, -70.65], [-5.9, -70.65], [-5.9, -63.35], [5.9, -63.35], [5.9, -70.65], [8.5, -70.65], [8.5, -57.8], [27.8, -57.8], [27.8, -62], [32.4, -62], [32.4, -52.7], [-15.4, -52.7], [-15.4, 37.4], [31.4, 37.4], [31.4, 43.2], [-5.8, 43.2],
      [-5.8, 57.9], [-28.3, 57.9], [-28.3, 62.6], [-25.4, 64.4], [-25.4, 67.6], [-29.2, 67.6], [-32.6, 61.2],
    ],
    holes: [...COVER, ...PORT, [29.4, -60], ...HOLD].map(([x, y]) => ({ x, y, r: 1.05 })),
    sockets: [
      { joint: 'screen', x: -18.7, y: -8.2, n: 64, a: 90 }, { joint: 'battery', x: -19.6, y: -23.9, n: 8, W: 3, pitch: 0.5 }, { joint: 'antenna', x: -18.7, y: -19.2, n: 14, a: 90 }, { joint: 'front_camera', x: -18.6, y: 52.5, n: 34 }, { joint: 'coil', x: 13, y: 40.4, n: 14 }, { joint: 'camera_wide', x: -1.4, y: 40.7, n: 40 }, { joint: 'camera_main', x: -10.9, y: 43.8, n: 52, a: 90 },
      { joint: 'buttons_right', side: 'under', x: 25, y: 40.4, n: 16 },
    ],
    faces: {
      front: {
        density: 0.76, keep: [[-32.6, -41.4, -16.2, -28.2], [-6.4, -70.7, 6.6, -62.8], [8.4, -57.8, 27.4, -54]],
        chips: [
          { id: 'processor', x: -24.2, y: 21.4, w: 13.4, h: 13, t: 0.5, print: 'CRUNCH G3' }, { id: 'ram', slot: 'ram', x: -24.2, y: 21.4, w: 13, h: 12.6, t: 0.5, lift: 0.52 }, { id: 'storage', slot: 'storage', x: -24.2, y: 8.2, w: 13, h: 10.4, t: 0.95 },
          { id: 'side_plug', x: -25.2, y: 52, w: 3.6, h: 8, t: 1.15, finish: 'nickel_can', dot: false }, { id: 'proximity', x: -12.6, y: 52, w: 4, h: 3, t: 1.1, finish: 'sensor_window', dot: false }, { id: 'light', x: -8.4, y: 51.8, w: 3.2, h: 5, t: 1.4, finish: 'port_insert', dot: false }, { id: 'pressure', x: -20.6, y: 41.6, w: 1.8, h: 1.8, t: 0.8, finish: 'nickel_can', dot: false },
          { id: 'spring1', x: -30, y: 41.4, w: 1.1, h: 2.2, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'spring2', x: -31, y: 34, w: 1.1, h: 2.2, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'spring3', x: -12.6, y: -63.6, w: 1, h: 2.4, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'aerial_chip', x: -31, y: 54, w: 1.8, h: 2.2, t: 0.5, print: 'PM616' },
          { id: 'mic', x: -11.8, y: -68.4, w: 2.4, h: 3.4, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'low_chip', x: -30.8, y: -66.2, w: 1.8, h: 2, t: 0.5, print: 'PM946' }, { id: 'low_chip2', x: 30.4, y: -55.4, w: 2, h: 2.2, t: 0.5, print: 'PM616' },
        ],
        coils: [{ x: 7.2, y: -61.2, w: 1.1, h: 1.6 }, { x: 18.6, y: 40.4, w: 1.6, h: 1.1 }, { x: 22, y: 40.4, w: 1.6, h: 1.1 }],
        cans: [
          { id: 'main', slot: 'board_shield', x: -24.1, y: 19.4, w: 15.8, h: 39.4, t: 1.3, outline: [[-7.9, -17.4], [1.6, -17.4], [2.8, -19.7], [7.9, -19.7], [7.9, 19.7], [1.6, 19.7], [1.6, 13.4], [-5.6, 13.4], [-7.9, 11.2]], tape: [0, -5.4, 15.6, 23.6, 'phone_copper'], pad: [-0.4, -6.6, 9.6, 12.8, 'foil_slate', 0.14] },
          { id: 'plug_can', x: -25.4, y: 35.4, w: 4, h: 3.6, t: 1.1, pits: [[-1, 0.8]] }, { id: 'radio', x: -23.4, y: 43, w: 7.6, h: 9.6, t: 1.1, outline: [[-3.8, -4.8], [0.4, -4.8], [0.4, -0.6], [3.8, 2.4], [3.8, 4.8], [1.4, 4.8], [-0.4, 3.2], [-3.8, 3.2]], pits: [[2.6, 3.6], [-0.6, -3.6]] },
          { id: 'second', x: -27, y: -9.4, w: 10.2, h: 21.6, t: 1.3, outline: [[-1.2, -10.8], [3.6, -10.8], [5.1, -9.2], [5.1, 9.4], [3.6, 10.8], [-5.1, 10.8], [-5.1, -9], [-1.2, -9]], tape: [-1.6, 7.6, 5.6, 5.4, 'phone_copper'], pits: [[0.6, -9.6]] }, { id: 'small1', x: -25.8, y: -24.2, w: 5, h: 5.8, t: 1.2, pits: [[-1.4, 2]] },
          { id: 'third', x: -25.6, y: -46.2, w: 10.6, h: 8.2, t: 1.3, pits: [[-4.4, 3.2], [-4.4, -3.2]] }, { id: 'fourth', x: -21.3, y: -53.7, w: 15.6, h: 15.4, t: 1.3, outline: [[-7.8, -7.7], [7.8, -7.7], [7.8, 0.4], [5.2, 0.4], [5.2, 7.7], [1.6, 7.7], [1.6, 2.6], [-7.8, 2.6]], pits: [[3.4, 6], [1, 0], [1, -5]] },
          { id: 'low2', x: -2.7, y: -59.4, w: 17.6, h: 9, t: 1.2, outline: [[-8.8, -4.5], [-6.2, -4.5], [-2.8, -2], [8.8, -2], [8.8, 2], [-8.8, 2]], pits: [[-7.4, -3], [7.4, -0.8]] },
        ],
      },
      inner: {
        density: 0.8, keep: [[-29.2, -70.4, -13.2, -61.8]],
        chips: [
          { id: 'modem', x: -24.2, y: 27.4, w: 10.4, h: 10, t: 0.75, print: 'GAB 5G-3' }, { id: 'power', slot: 'power_chip', x: -24, y: 5, w: 6.6, h: 6.4, t: 0.65, print: 'MGP111A' }, { id: 'power2', x: -28.6, y: -9, w: 5, h: 4.8, t: 0.6, print: 'PM616' }, { id: 'charge', slot: 'charge_chip', x: -22.4, y: -34, w: 4.8, h: 4.4, t: 0.6, print: 'PMX-G1' }, { id: 'wireless_charge', x: -28.4, y: -37, w: 4, h: 4, t: 0.6, print: 'WPR5936' },
          { id: 'sound', x: -27, y: -30, w: 3.4, h: 3.4, t: 0.6, print: 'AMP537' }, { id: 'radio', x: -13, y: 51.6, w: 4.6, h: 4.2, t: 0.6, print: 'FEM5844' }, { id: 'boot', x: -21, y: -27.6, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'front_end', x: 14, y: -55.2, w: 4, h: 3, t: 0.6, print: 'FEM5844' }, { id: 'wave', x: -22.6, y: 51.6, w: 4.6, h: 4, t: 0.6, print: 'WAVY W6E+' },
        ],
        coils: [...[-28.4, -26, -23.6, -21.2].map((x) => ({ x, y: 10.6, w: 1.7, h: 1.5, t: 0.72 })), ...[-28.4, -26, -23.6, -21.2].map((x) => ({ x, y: -1.4, w: 1.7, h: 1.5, t: 0.72 }))],
        cans: [
          { id: 'modem_can', x: -24.2, y: 26.4, w: 15, h: 14, t: 1.2, tape: [0, 0, 12, 10, 'sticker_black'] }, { id: 'radio2', x: 5, y: 40.3, w: 9, h: 4.4, t: 1 }, { id: 'power_can', x: -20.4, y: -12.4, w: 7.6, h: 9.6, t: 1.2, tape: [0, 0, 5.4, 6, 'sticker_black'] },
          { id: 'low1', x: -24.4, y: -53, w: 13, h: 10, t: 1.2 }, { id: 'low2', x: -3, y: -58, w: 13, h: 5, t: 1.1, tape: [0, 0, 8, 3, 'sticker_black'] },
        ],
      },
    },
    wet: 'battery', wetSpots: [[-17, -28, 1.6, 1], [-17.6, -21, 2, 0.8], [7.2, -68.6, 1.2, 0.8]], short: { side: 'front', x: -18.6, y: -40.4 }, scrape: [-6, -55, 4, 8],
  },
};
