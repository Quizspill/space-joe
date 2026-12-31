// Askalot Bitmap 6 Pro (names.companies.askalot.devices.bitmap6pro): the big sister of bitmap6 with a third, folded zoom camera behind a square window, a screen
// that bends down at both sides and a shiny frame. Opens from the front. One black board: a ring around the cameras, the left side, and along the bottom to the
// charge port, which is soldered to it. The front camera's plug hides under the ear speaker. Millimetres, seen from the front; the camera bar is seen from behind.
import { screwsOf } from '../resize.js';

const top = 0.3, cover = 2.06, L = 1.86, BAR = 53.4; // L = height of the battery's flat cable over the shields, BAR = middle of the camera bar
const COVER = [[-29.2, 41.6], [-11.7, 39.8], [-32.7, -19], [-19.3, -39.6], [-31.6, -68]], CAMS = [[5.1, 61], [30, 40]], PORT = [[-7.4, -73.15], [7.4, -73.15]], SOUND = [[32.6, -64.4], [32.7, -74.2]], HOLD = [[31.2, 67.7], [-29.4, -74.8]];
const lid = ['screen'], open = ['screen', 'board_cover'], T = (l) => l.map((s) => ({ ...s, drive: 'TRI0' }));

export const spec = {
  id: 'bitmap6pro',
  size: { w: 75.9, h: 163.9, d: 8.9 }, corner: { r: 7.2, ramp: 0.35 }, glassIn: 3.7,
  frame: { flat: 2.4, lip: 3.8, inset: 0.75, seat: 1, shelf: 3.2, wall: 2.5, material: 'phone_frame_shiny' },
  front: { active: 2.3, curve: 1.8, cut: { w: 4.4, h: 4.4, x: -0.2, y: 74.9, lens: 0, r: 1.7 }, earpiece: { kind: 'edge', w: 13 } },
  back: { material: 'phone_bitmap6pro_back', curve: 1.1, split: [BAR - 10.6, BAR + 10.6] },
  camera: {
    x: 0, y: BAR, w: 75.9, h: 22.4, r: 1.3, ramp: 0, high: 2.1, soft: 0.8, hug: true, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    lenses: [{ name: 'main', x: -20.6, y: 0, r: 5.6, slim: true }, { name: 'ultrawide', x: -5.8, y: 0, r: 4.6, slim: true }, { name: 'tele', x: 4.9, y: 0, r: 4.2, box: [8.4, 10.8], rise: -0.6 }], extras: { sensor: { x: 15.2, y: 0, r: 0.9 }, flash: { x: 24, y: 0, r: 2.7 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [],
    buttons: [{ name: 'button_power', side: 'right', y: 30, len: 9.6, w: 2.1, z: 0.2 }, { name: 'button_volume', side: 'right', y: 7, len: 19.6, w: 2.1, z: 0.2 }],
    sim: { side: 'left', y: -48.6, len: 16.4, w: 2.2, z: 0.6, lift: 0.5, deep: 16.6 }, port: { w: 9.04, h: 3.26, deep: 7.2, z: 0.1 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [17.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.75, w: 11, x: [-17.4] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [-14] }],
    bands: { top: [-22, 22], left: [-63, 63], bottom: [-26, 26], right: [-63, 63] },
  },
  screenMaterial: 'phone_bitmap6pro_screen', batteryMaterial: 'phone_bitmap6pro_battery', boardMaterial: 'phone_bitmap6pro_board',
  variants: [128, 256, 512].map((gb) => ({ id: `gb${gb}`, gb, ram: { gb: 12, print: 'RIMECO LP5 12GB' }, storage: { print: gb < 512 ? `STASHA NV-${gb}G` : 'RIMECO NV-512G' } })),
  colours: { black: { back: '#3f4345', top: '#7b7f82', bump: '#0c0c0e', metal: '#26272a', band: '#1c1d1f' }, white: { back: '#e6e4df', top: '#c4c3c0', bump: '#0c0c0e', metal: '#c6c5c2', band: '#b9b8b5' }, sunny: { back: '#efe5b2', top: '#f0c47c', bump: '#0c0c0e', metal: '#d6b588', band: '#c7a87c' } },

  inside: {
    z: { plate: [-3.35, -2.98], top: 2.85 }, plateMaterial: 'port_insert',
    floor: [['pcb_black', [[-28, 64.4], [-3, 64.4], [-3, 77], [-28, 77]]], ['strip_white', [[-31.6, 6], [-22.6, 6], [-22.6, 40], [-31.6, 40]]], ['tape_yellow', [[-30.6, -24], [-22.4, -24], [-22.4, 4], [-30.6, 4]]], ['foam_tape', [[11, -77], [29, -77], [29, -64], [11, -64]]]],
    coil: { x: 8, y: -9, r: 22, film: [[-16.7, -61], [32.9, -61], [32.9, 35.8], [-16.7, 35.8]] },
    battery: { outline: [[-16.9, -61.9], [33.1, -61.9], [33.1, 35.4], [-16.9, 35.4]], r: 2, z: [-2.85, 2.3], belly: [8, -12], bellyR: [18, 34], guard: [8.1, -59.9, 0, 34], tape: [[-10, -60.2, 12, 3, 'tape_yellow']] },
    cameras: [
      { name: 'main', x: 20.6, y: 53.3, w: 19.8, h: 19.4, z: [-2.4, 2.1], comb: 0, face: 'phone_copper', lens: [0, 0.1], lensR: 5 }, { name: 'ultrawide', x: 5.8, y: 53.2, w: 8.2, h: 11.4, z: [-2.4, 1.6], comb: 0, face: 'foil_slate', lens: [0, 0.2], lensR: 4 },
      { name: 'tele', x: -14.5, y: 53, w: 31.4, h: 16.6, z: [-2.4, 2.1], comb: 0, face: 'foil_slate', fold: [-9.6, 0.4, 6.2, 8.4] },
    ],
    cameraBars: [[6, 60, 9.4, 1.6], [-29.2, 43.6, 3, 2.4], [30, 43, 2.6, 2]],
    flash: { x: -24, y: BAR, w: 7, h: 6 },
    frontCamera: { x: -0.2, y: 74.9, w: 7, h: 7.4, z: [-2.2], modules: [{ name: 'camera', x: -0.2, y: 74.9, w: 6.6, h: 6.8, z: 2.2 }] },
    speakers: [
      { slot: 'earpiece', print: 'AVM-6', label: [-13, 72, 9, 6], outline: [[-32.6, 61.9], [2.8, 61.9], [2.8, 68.8], [-6.4, 68.8], [-6.4, 77.6], [-26.8, 77.6], [-26.8, 73.8], [-30.6, 73.8], [-32.6, 70]], z: [1.72, 2.36], mouth: [-14, 77.9, 12, 1.1], deep: [[-16.6, 70, 18.6, 13.6, -2.5]], contacts: [[-29.6, 64], [-29.6, 67]],
        steel: { plates: [[[-31, 63.4], [-8, 63.4], [-8, 66.8], [-19.4, 66.8], [-19.4, 74], [-24, 74], [-24, 72.2], [-29.2, 72.2], [-31, 68.6]], [[-6, 65.8], [1.4, 65.8], [1.4, 67.6], [-6, 67.6]]], holes: [[-21.6, 71, 1, 1], [-12, 65.2, 1, 1]] }, boxes: [['foam_tape', -27.6, 64.8, 3.6, 1.8, 2.36, 2.6]] },
      { slot: 'loudspeaker', print: 'ASP-6', label: [25.4, -67, 5.4, 4.6], outline: [[9.7, -78], [30.2, -78], [30.2, -63.6], [9.7, -63.6]], z: [1.66, 2.36], mouth: [18.6, -78.3, 11, 1.3], vent: [17.4, -74.6], deep: [[19.9, -73, 18.8, 9.2, -2.9]], contacts: [[13, -66], [16, -66]],
        steel: { plates: [[[11.2, -76.6], [28.8, -76.6], [28.8, -65], [11.2, -65]]], holes: [[18, -66.6, 1, 1], [21.6, -66.6, 1, 1]] }, boxes: [['foam_tape', 19.6, -70.6, 6, 2.6, 2.36, 2.62]] },
    ],
    motor: { print: 'MVB-12', x: -20, y: -66.6, w: 13.6, h: 6, z: [-2.92, -0.8] },
    portFlex: { z: top, outline: [], plates: [], mics: [], tiny: [], sockets: [], solder: { ears: 'lower_cover', earZ: 1.3, block: [10, -70.65, 2.1] } },
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: -8, to: 35.8, at: [30, 12.2, 1.8] }], tornCable: 'battery',
    fingers: [[-34.6, 53.6, 90], [34.6, 44.4, 90], [-34.6, 72, 90], [34.6, 62, 90], [-34.6, -57, 90]], pads: [[-24, -79.4, 0], [10, -79.6, 0], [26, 79.4, 0]], antennas: [],
    cables: [
      { joint: 'screen', w: 12, pts: [[-30.4, -3.4, 2.9], [-27.6, -3.4, 2.78], [-24.9, -3.4, 1.8]] },
      { joint: 'battery', w: 9, pts: [[-16.2, -57, 1.3], [-18.8, -57.2, 1.76], [-22.6, -55.8, L], [-25.2, -52, L], [-25.8, -46, L], [-25.6, -34, L], [-24.6, -25, L], [-23.6, -21, L], [-23.2, -19.4, 1.5]] },
      { joint: 'front_camera', w: 6, material: 'flex_amber', pts: [[-0.2, 71.8, 0.9], [-0.2, 70.6, 1.4], [-0.2, 69.6, 1.5]] },
      { joint: 'camera_wide', w: 6, material: 'flex_amber', pts: [[7.6, 48, 1.2], [8.2, 45.4, 1.5], [8.2, 42.8, 1.5]] }, { joint: 'camera_main', w: 11, material: 'flex_amber', pts: [[20.8, 44.2, 1.4], [20.8, 42.4, 1.5]] }, { joint: 'camera_tele', w: 7, material: 'flex_amber', pts: [[-20.6, 45.4, 1.2], [-20.4, 43.2, 1.5]] },
      { joint: 'coil', w: 6, pts: [[-1.6, 35.4, -2.8], [-1.6, 36.4, -2.2], [-1.6, 36.5, 0], [-1.6, 36.7, 1.2], [-1.6, 37.6, 1.55]] },
      { joint: 'buttons_right', w: 1.8, pts: [[34.8, 34, 0], [34.3, 35.3, -0.9], [32.6, 36.1, -1.6], [30, 36.3, -1.9], [28, 36.9, -1.9], [27, 38.4, -1.8]] },
    ],
    covers: [
      {
        slot: 'board_cover', z: cover, material: 'shield_can', outline: [[-33.2, -75.8], [-10.4, -75.8], [-10.4, -69.8], [8.9, -69.8], [8.9, -63], [-17.4, -63], [-17.4, 37.9], [-8.9, 37.9], [-8.9, 43.9], [-31.2, 43.9], [-31.2, 36], [-34.2, 36], [-34.2, -30], [-31.4, -30], [-31.4, -54], [-33.2, -54]],
        windows: [[-21.3, -3.4, 5.8, 16.2], [-31.4, -2.8, 3.2, 14.4], [-21.3, -13.6, 3, 1.6], [-21.4, -33.6, 5, 5.4], [-21.7, 29.3, 2.6, 2.6]],
        ridges: [[-26, 20, 13, 10], [-26.6, -26.6, 8.6, 9.6], [-24.4, -50.6, 10, 12], [-2, -66.6, 8, 3.4]], foam: [[-29.4, 34, 2.4, 6.6], [-29, -12, 2.4, 6], [-27.6, -40.6, 6, 2.4], [-28.4, -52.4, 2.4, 6], [-28, -64.6, 2.4, 6], [-3, -66.4, 6, 2.4]],
      },
      { slot: 'camera_cover', z: cover, material: 'alu_inner', outline: [[-8.2, 37.9], [33, 37.9], [33, 43], [9.8, 43], [9.8, 64.6], [1.8, 64.6], [1.8, 43.9], [-8.2, 43.9]], ridges: [[5.8, 41, 9, 5], [5.8, 50, 5.6, 8], [20.4, 40.4, 12, 3]] },
      { slot: 'screen_cover', z: 2.5, material: 'shield_can', outline: [[-24, -11.4], [-18.6, -11.4], [-18.6, 8.2], [-24, 8.2]], ridges: [[-21.3, -3.4, 3.4, 11]] },
      { slot: 'middle_cover', z: 1.7, material: 'stiffener_steel', outline: [[5.4, 71.9], [31.2, 71.9], [31.2, 76.2], [5.4, 76.2]], ridges: [[9.4, 74.1, 5, 2.2], [23, 74.1, 5, 2.2]], boxes: [['stiffener_steel', 16.2, 74.1, 20.6, 3.4, -1.2, 1.72], ['foam_tape', 12.6, 74.1, 6, 3.4, -2.2, -1.18]] },
      { slot: 'lower_cover', z: 2.46, material: 'stiffener_steel', outline: [[-9.4, -74.95], [9.4, -74.95], [9.4, -71.35], [-9.4, -71.35]], ridges: [[0, -73.15, 8.4, 2]] },
    ],
    screws: [
      ...T(COVER.map(([x, y]) => ({ id: 'cover', part: 'board_cover', x, y, mm: 5.1, z: cover + 0.15, under: 0.16 }))), ...T(CAMS.map(([x, y]) => ({ id: 'camera_cover', part: 'camera_cover', x, y, mm: 5.1, z: cover + 0.15, under: 0.16 }))), ...T([{ id: 'screen_cover', part: 'screen_cover', x: -21.3, y: 6.6, mm: 2, z: 2.65, under: 0.16 }]),
      ...T(PORT.map(([x, y]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm: 5.1, z: 2.61, under: 1.35 }))), ...T(SOUND.map(([x, y]) => ({ id: 'loudspeaker', part: 'loudspeaker', x, y, mm: 3.3, z: 2.1 }))),
      ...T(screwsOf('rear_camera', 1.6, [[8.6, 61.6, 3.3]])), ...T(screwsOf('earpiece', 2, [[-32, 75.6, 3.3], [6, 67.6, 3.3]])), ...T([{ id: 'middle_cover', part: 'middle_cover', x: 29.2, y: 74.1, mm: 3.3, z: 1.85, under: 0.16 }]), ...T(HOLD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 3.3, z: top }))),
    ],
    screen: {
      z: 2.95, foil: 'phone_copper', sheet: [[-33.6, -78], [33.6, -78], [33.6, 78], [-33.6, 78]],
      films: [
        ['sticker_black', [[-26.6, 40.8], [28.1, 40.8], [28.1, 65.2], [-29.6, 65.2], [-29.6, 57.4], [-26.6, 57.4]]], ['sticker_black', [[-31.4, -77.6], [31.4, -77.6], [31.4, -58.6], [-31.4, -58.6]]], ['flex_black', [[-32, -58], [-18, -58], [-18, 3.4], [-32, 3.4]]],
        ['pcb_green', [[-5.6, -50.2], [8.5, -47.8], [6.2, -33.3], [-9.1, -35.8]], 0.18], ['flex_black', [[-18.4, -50], [-6.4, -50], [-9.4, -37], [-18.4, -31.4]], 0.08], ['strip_white', [[-15, -43], [-11, -43], [-11, -39], [-15, -39]], 0.1],
        ['shield_can', [[-31, -61.2], [-19.4, -61.2], [-19.4, -42.4], [-31, -42.4]], 0.32], ['flex_amber', [[-31.2, -9.6], [-22.6, -9.6], [-22.6, 2.8], [-31.2, 2.8]], 0.06], ['contact_gold', [[-31.4, -22], [-28.4, -22], [-28.4, -17.4], [-31.4, -17.4]], 0.05], ['contact_gold', [[-31.4, -40.6], [-26.6, -40.6], [-26.6, -37.8], [-31.4, -37.8]], 0.05],
      ],
      driver: { x: -25, y: -28.6, w: 11, h: 13 }, driverChips: [[0, 2, 5.4, 6], [0, -3.8, 4, 3]], hooks: [], pads: [[-31, 66], [-31, 57], [31, 64], [31, 48], [-31, -70], [31, -70]], sensor: { x: 12.8, y: 67.4 },
    },
    order: {
      parts: {
        board_cover: { under: [...lid, 'screen_cover', 'lower_cover'] }, camera_cover: { under: open }, battery: { under: open, bond: ['tape', 4] }, rear_camera: { under: [...open, 'camera_cover'] }, earpiece: { under: lid }, loudspeaker: { under: lid }, board: { under: [...open, 'battery', 'rear_camera', 'loudspeaker', 'front_camera'] }, front_camera: { under: [...lid, 'earpiece'], bond: ['tape', 1] },
        coil: { under: ['battery'], bond: ['tape', 2] }, buttons_right: { under: ['board'], bond: ['tape', 1] }, port: { on: 'board', under: ['board'], bond: ['solder', 6] }, vibration_motor: { under: ['board'], bond: ['tape', 1] },
      },
      joints: { battery: open, coil: [...open, 'camera_cover'], buttons_right: ['board'], front_camera: [...lid, 'earpiece'] },
    },
    simReader: { x: -25.9, y: -48.6, w: 14.6, h: 14, film: true },
  },

  board: {
    seed: 83, z: [top, top - 0.75],
    outline: [
      [-34.4, -76.65], [-9.6, -76.65], [-9.6, -77.45], [-5.9, -77.45], [-5.9, -70.05], [5.9, -70.05], [5.9, -77.45], [9.3, -77.45], [9.3, -67.6], [31, -67.6], [31, -77], [34.4, -77], [34.4, -62.8], [-17.4, -62.8], [-17.4, 37.6], [34.6, 37.6], [34.6, 70.4], [-4.4, 70.4], [-4.4, 64.2], [31.4, 64.2], [31.4, 43.4],
      [-31, 43.4], [-31, 61.4], [-34.6, 61.4], [-34.6, 0],
    ],
    holes: [...COVER, CAMS[1], ...PORT, ...SOUND, ...HOLD].map(([x, y]) => ({ x, y, r: 1.05 })),
    sockets: [
      { joint: 'screen', x: -21.4, y: -3.4, n: 64, a: 90 }, { joint: 'battery', x: -23.1, y: -16.4, n: 8, W: 3, pitch: 0.5 }, { joint: 'front_camera', x: -0.2, y: 67, n: 40 }, { joint: 'coil', x: -1.6, y: 40.2, n: 24 }, { joint: 'camera_wide', x: 8.2, y: 40.2, n: 44 }, { joint: 'camera_main', x: 20.8, y: 39.8, n: 56 }, { joint: 'camera_tele', x: -20.4, y: 40.4, n: 48 },
      { joint: 'buttons_right', side: 'under', x: 27, y: 40.4, n: 20 },
    ],
    faces: {
      front: {
        density: 0.72, keep: [[-34.4, -56, -18.6, -41.2], [-6.4, -77.5, 6.6, -69.4], [9.3, -67.6, 30.4, -63]],
        chips: [
          { id: 'processor', x: -26, y: 28.6, w: 13.4, h: 13, t: 0.5, print: 'CRUNCH G1' }, { id: 'ram', slot: 'ram', x: -26, y: 28.6, w: 13, h: 12.6, t: 0.5, lift: 0.52 }, { id: 'storage', slot: 'storage', x: -26, y: 15.2, w: 13, h: 10.4, t: 0.95 },
          { id: 'nfc', x: -32.6, y: 39, w: 2.4, h: 2.8, t: 0.5, print: 'NFC210' }, { id: 'light', x: 12.8, y: 68.4, w: 4.6, h: 2.6, t: 1.4, finish: 'sensor_window', dot: false }, { id: 'proximity', x: 12.8, y: 65.6, w: 3.4, h: 2, t: 1.1, finish: 'port_insert', dot: false }, { id: 'sensor_can', x: 20.6, y: 67.3, w: 9.8, h: 5.4, t: 1.5, finish: 'nickel_can', dot: false }, { id: 'motion', x: 8, y: 67.4, w: 2.4, h: 2.6, t: 0.6, print: '6AXIS' },
          { id: 'plug_plate', x: -7, y: 40.2, w: 3.2, h: 3.8, t: 1.2, finish: 'nickel_can', dot: false }, { id: 'pressure', x: 13.6, y: 40.4, w: 2.2, h: 2.2, t: 0.7, finish: 'nickel_can', dot: false }, { id: 'touch', x: -28.6, y: -23.4, w: 2.2, h: 2.4, t: 0.5, print: 'PM946' }, { id: 'secure', x: -20, y: -22.6, w: 3, h: 3, t: 0.55, print: 'STC1A3' }, { id: 'aerial_chip', x: 33, y: 55, w: 1.8, h: 2.2, t: 0.5, print: 'PM616' },
          { id: 'nfc_tap', x: -21.4, y: -33.6, w: 4.4, h: 4.6, t: 0.9, finish: 'tape_yellow', dot: false }, { id: 'spring1', x: -32.8, y: 58.6, w: 2.4, h: 1.4, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'spring2', x: 33, y: 62.6, w: 2.2, h: 1.3, t: 0.7, finish: 'contact_gold', dot: false }, { id: 'spring3', x: 33, y: 45.4, w: 2.2, h: 1.3, t: 0.7, finish: 'contact_gold', dot: false },
          { id: 'mic', x: -12.4, y: -73.6, w: 2.6, h: 3.4, t: 0.9, finish: 'contact_gold', dot: false }, { id: 'charge_guard', x: -14.8, y: -70, w: 2.4, h: 2.4, t: 0.5, print: 'PM946' }, { id: 'low_chip', x: 32.7, y: -69.8, w: 2, h: 2.2, t: 0.5, print: 'PM616' },
        ],
        coils: [{ x: 8, y: -72.6, w: 1.2, h: 1.9 }, { x: 33, y: 50.6, w: 1.1, h: 1.6 }, { x: 33, y: 58.4, w: 1.1, h: 1.6 }],
        cans: [
          { id: 'main', slot: 'board_shield', x: -26, y: 23.8, w: 16.4, h: 31, t: 1.3, outline: [[-8.2, -15.5], [8.2, -15.5], [8.2, 12.8], [1.6, 12.8], [0, 15], [-5, 15], [-6.2, 12.8], [-8.2, 12.8]], tape: [0, -4, 11, 11, 'sticker_black'] },
          { id: 'second', x: -29.6, y: -2.8, w: 8.6, h: 20.4, t: 1.3, tape: [0, 6, 6, 5, 'sticker_black'] }, { id: 'small1', x: -28.6, y: -16.2, w: 4.6, h: 4.6, t: 1.2, pits: [[1.4, 1.2]] }, { id: 'left', x: -32.8, y: 49.6, w: 2.8, h: 10, t: 1.1 },
          { id: 'flat', x: -28.6, y: -33.2, w: 9.4, h: 12, t: 1.2, tape: [0, 0, 8, 10, 'sticker_black'] }, { id: 'low1', x: -25.6, y: -59.6, w: 14, h: 5.4, t: 1.2, pits: [[-5, -1]] }, { id: 'low2', x: -23, y: -68, w: 11, h: 7.4, t: 1.2, pits: [[-4, -2]] }, { id: 'low3', x: -4.4, y: -65.8, w: 24, h: 4.6, t: 1.2, pits: [[-10, 0.6], [10, 0.6]] },
        ],
      },
      inner: {
        density: 0.8, keep: [[-28, -72, -12, -61]],
        chips: [
          { id: 'modem', x: -26, y: 27, w: 10.4, h: 10, t: 0.75, print: 'GAB 5G-1' }, { id: 'power', slot: 'power_chip', x: -25.4, y: 5.4, w: 6.6, h: 6.4, t: 0.65, print: 'MGP109A' }, { id: 'power2', x: -30, y: -8, w: 5, h: 4.8, t: 0.6, print: 'PM616' }, { id: 'charge', slot: 'charge_chip', x: -24.4, y: -33.6, w: 4.8, h: 4.4, t: 0.6, print: 'PMX-G1' }, { id: 'wireless_charge', x: -30.6, y: -34, w: 4, h: 4, t: 0.6, print: 'WPR5936' },
          { id: 'sound', x: -28.6, y: -24, w: 3.4, h: 3.4, t: 0.6, print: 'AMP537' }, { id: 'radio', x: -18, y: 40.4, w: 4.6, h: 4.2, t: 0.6, print: 'FEM5844' }, { id: 'boot', x: -23, y: -24, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'mic', x: 14, y: 40.4, w: 2.6, h: 2, t: 0.8, finish: 'nickel_can', dot: false }, { id: 'front_end', x: 18, y: -65.2, w: 4, h: 3, t: 0.6, print: 'FEM5844' }, { id: 'front_end2', x: 26, y: -65.2, w: 2.6, h: 3, t: 0.55, print: 'PM946' }, { id: 'wave', x: 21, y: 67.3, w: 4.6, h: 4, t: 0.6, print: 'WAVY W6E+' },
        ],
        coils: [...[-30, -27.6, -25.2, -22.8].map((x) => ({ x, y: 11, w: 1.7, h: 1.5, t: 0.72 })), ...[-30, -27.6, -25.2, -22.8].map((x) => ({ x, y: -0.6, w: 1.7, h: 1.5, t: 0.72 })), ...[-28, -25.6].map((x) => ({ x, y: -28.6, w: 1.7, h: 1.6, t: 0.72 }))],
        cans: [
          { id: 'modem_can', x: -26, y: 26, w: 15.6, h: 14, t: 1.2, tape: [0, 0, 12, 10, 'sticker_black'] }, { id: 'radio2', x: 5, y: 40.4, w: 11, h: 4.6, t: 1 }, { id: 'power_can', x: -22.4, y: -9.4, w: 8, h: 9.6, t: 1.2, tape: [0, 0, 5.4, 6, 'sticker_black'] },
          { id: 'low1', x: -26.4, y: -51.4, w: 13, h: 10, t: 1.2 }, { id: 'low2', x: -3.4, y: -66, w: 14, h: 5, t: 1.1, tape: [0, 0, 8, 3, 'sticker_black'] },
        ],
      },
    },
    wet: 'battery', wetSpots: [[-22, -13, 4, 1.2], [-20, -10.6, 3, 1], [7.6, -68.6, 1.6, 0.8]], short: { side: 'front', x: -24.4, y: -24.6 }, scrape: [-6, -64.4, 4, 8],
  },
};
