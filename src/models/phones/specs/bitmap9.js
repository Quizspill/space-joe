// Askalot Bitmap 9 (names.companies.askalot.devices.bitmap9): flat sides, and the camera bar is now a metal pill of its own on the back glass.
// Opens from the back, but the screen comes off from the front by itself: its cable plugs into the hidden side of the port board through a window in the frame.
// Both sides of the main board, the port board, the covers and the cables are measured from flattened photos. Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';

const F = 2.72, BAR = 52.4, top = 0.35; // F = height of the flat cables over the battery, BAR = middle of the camera pill
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const COIL = [[2, 47.4, 5.4], [29.9, 39.2, 5.4], [30.4, 21.3, 5.4], [-28.2, 22.9, 5.4], [-28.1, 39.5, 2.2]];
const lid = ['back_glass'], open = [...lid, 'board_cover', 'coil'], low = [...open, 'lower_cover'], lead = [...low, 'port_cable'];

export const spec = {
  id: 'bitmap9', opens: 'back',
  size: { w: 72, h: 152.8, d: 8.5 }, corner: { r: 10.6, ramp: 0.35 }, glassIn: 3.42,
  frame: { flat: 3.1, lip: 3.6, inset: 0.75, seat: 1, shelf: 3.1, wall: 2.5, material: 'phone_frame' },
  front: { active: 2.3, curve: 0.6, cut: { w: 4.2, h: 4.2, x: 0, y: 67, lens: 0, r: 1.7 }, earpiece: { kind: 'edge', w: 14 } },
  back: { material: 'phone_bitmap9_back', curve: 0.8 },
  camera: {
    x: 0, y: BAR, w: 66, h: 21.8, r: 10.9, ramp: 0, high: 2.6, soft: 0.8, material: 'phone_frame', ringMaterial: 'lens_ring_dark', pills: [[-12.4, 0, 38, 18.6]],
    lenses: [{ name: 'main', x: -23.1, y: 0, r: 6, slim: true }, { name: 'ultrawide', x: -6.8, y: 0, r: 5.8, slim: true }], extras: { mic: { x: 9.6, y: 0, r: 0.5 }, flash: { x: 19.8, y: 0, r: 2.9 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [], buttons: [{ name: 'button_power', side: 'right', y: 28.6, len: 11.4, w: 2.2 }, { name: 'button_volume', side: 'right', y: 4.6, len: 22.4, w: 2.2 }],
    sim: { side: 'bottom', x: 19.8, len: 14, w: 2.4, z: 0.45, lift: 0.8 }, port: { w: 9.04, h: 3.26, deep: 6.9 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.75, w: 10.6, x: [-16.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [11.2] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [20.4] }],
    bands: { top: [0], left: [-52.1, 60.5], bottom: [8.6], right: [-60.5, 52.1] }, bandW: 1.2,
  },
  screenMaterial: 'phone_bitmap9_screen', batteryMaterial: 'phone_bitmap9_battery', boardMaterial: 'phone_bitmap9_board',
  variants: [128, 256].map((gb) => ({ id: `gb${gb}`, gb, ram: { gb: 12, print: 'RIMECO LP5X 12GB' }, storage: { print: `STASHA NV-${gb}G` } })),
  colours: Object.fromEntries(Object.entries({ // back glass, metal, aerial lines
    black: ['#2c2e31', '#3a3c40', '#2b2d30'], porcelain: ['#eeeae2', '#cfc8bc', '#bdb6aa'], wintergreen: ['#c3d3c3', '#a9bca8', '#97aa97'], peony: ['#f28a93', '#e0737f', '#c9636f'],
  }).map(([k, [back, metal, band]]) => [k, { back, bump: '#0b0b0d', metal, band }])),

  inside: {
    z: { plate: [-2.85, -2.7], top: 2.85 }, plateMaterial: 'phone_plate', plateHoles: [[0, 67, 9.4, 11.4], [-22.6, 52, 16.6, 16.4], [-11.4, -61.4, 7.4, 10.4]], ribs: [], tornCable: 'battery',
    floor: [['phone_copper', [[-28, -44], [28, -44], [28, 10], [-28, 10]]], ['sticker_black', [[-24, 17], [16, 17], [16, 42], [-24, 42]]]],
    coil: {
      x: 0, y: 0, r: 22, bracket: {
        z: 2.62, sheetZ: 3.12, plateMaterial: 'alu_inner', filmMaterial: 'sticker_black', springs: [],
        plates: [
          [[-30, 37.8], [31.5, 37.8], [31.5, 59.6], [30, 60.8], [29, 65.8], [28, 66.8], [20.4, 66.8], [20.4, 61.2], [11.4, 60.6], [2, 59.4], [2, 49.4], [0.3, 49.2], [0.3, 45.2], [-2.8, 44.4], [-9, 43.4], [-11.6, 41.5], [-30, 41.5]],
          [[28.3, 17.4], [32.7, 17.4], [32.7, 32.8], [31.5, 33.4], [31.5, 37.8], [28.3, 37.8]],
          [[-29.8, 21.2], [-24, 21.2], [-24, 28.2], [-29.8, 28.2]],
        ],
        films: [[[-7.7, 38.6], [9.8, 38.6], [9.8, 48.8], [4.6, 48.8], [4.6, 42.8], [-7.7, 42.8]]],
        labels: [['strip_white', [[-19.8, 39.2], [-15.4, 39.2], [-15.4, 41], [-19.8, 41]]], ['foil_slate', [[8.6, 57], [14.4, 57], [14.4, 59], [8.6, 59]]], ['foil_slate', [[16.4, 45.2], [22.4, 45.2], [22.4, 47.2], [16.4, 47.2]]], ['foil_slate', [[25.8, 52], [28.2, 52], [27.6, 58.4], [25.2, 58.2]]]],
        sheet: [[-28, -32], [28.9, -32], [28.9, 17.8], [28.1, 19], [28.1, 38.2], [-27.4, 38.2], [-27.4, 28], [-26, 24.4], [-26, 21], [-31, 19.4], [-31, 14], [-28.6, 0]],
        dots: [[[-3, -4], [3, -4], [3, 2], [-3, 2]]], tag: undefined,
      },
    },
    lid: { plain: true, films: [[1, -10, 56, 66, 3], [6, -61, 44, 14, 2]], leads: [], hooks: [] },
    battery: { outline: [[-31.4, -53.2], [31.4, -53.2], [31.4, 15.6], [-31.4, 15.6]], r: 2.4, z: [-2.66, 2.56], belly: [0, -18], bellyR: [18, 27], guard: [0, 16.4, 0, 30], tape: [[0, -41.2, 62.4, 10.4, 'sticker_black']] },
    cameras: [
      { name: 'main', x: -22.9, y: 52.3, w: 15.4, h: 14.6, z: [-2.6, 1.8], comb: 0, face: 'sticker_black', lens: [-0.2, 0.1], lensR: 5.2 }, { name: 'ultrawide', x: -6.8, y: 52.4, w: 12, h: 12, z: [-2.4, 1.7], comb: 0, face: 'sticker_black', lensR: 5.4 },
    ],
    cameraPlate: { z: 2.32, material: 'port_insert', outline: [[-32, 43.3], [-13.6, 43.3], [-12.4, 44.7], [0, 44.7], [0, 60.4], [-32, 60.4]], field: [-15.2, 46.2, 4.4, 2.2], marks: [['contact_gold', -15.4, 50.8, 2.4, 3.8], ['contact_gold', -23.2, 44.2, 5.6, 0.9], ['contact_gold', -24.6, 59.6, 2.6, 1], ['foil_slate', -15.4, 58.4, 3.4, 2.8], ['pcb_black', -15.2, 46.2, 3.6, 1.6, 0.2], ['strip_white', -12.2, 46.8, 0.6, 0.6, 0.12]] }, cameraBars: [],
    frontCamera: { x: 0, y: 66.2, w: 9, h: 10, z: [-2.1], modules: [{ name: 'camera', x: 0, y: 67, w: 6.6, h: 6.6, z: 1.9 }] },
    waves: [{ slot: 'wave_top', x: 16.4, y: 70.6, w: 22.6, h: 4.6, z: [1.35, 2.5], flat: true, material: 'pcb_black' }],
    speakers: [
      { slot: 'earpiece', outline: [[-6, 61.4], [-6, 73.6], [-20.8, 73.6], [-20.8, 67.6], [-24.4, 61.4]], z: [0.9, 2.1], mouth: [-13.4, 73.8, 12, 1], deep: [[-14.4, 67, 14.6, 10, -2.4]], contacts: [[-22.6, 66]],
        steel: { plates: [], holes: [] }, boxes: [['cable_blue', -9.6, 65.6, 3.4, 3.4, 2.09, 2.14], ['strip_white', -15, 67.4, 5, 4.6, 2.09, 2.12], ['nickel_can', -7.8, 69.8, 2, 2, 2.09, 2.2]] },
      { slot: 'loudspeaker', print: 'ASP-9', label: [21.6, -66.4, 6.4, 6], outline: [[9.7, -73.4], [25.2, -73.4], [32.5, -66.6], [32.5, -59.8], [28.8, -59.6], [25.2, -56.4], [25.2, -53.4], [14.6, -53.4], [14.2, -57.4], [9.9, -57.6]], z: [1.1, 1.9], mouth: [16.4, -73.7, 10.6, 1.2], deep: [[20, -65.4, 17, 12.6, -2.6]], contacts: [[11, -60]],
        window: [30.2, -63.8, 2.2, 2.6, 'speaker_mesh'], boxes: [['strip_white', 12.5, -69.6, 3.6, 5.6, 1.88, 1.96], ['port_insert', 28.1, -60.8, 1, 1, 1.88, 1.92], ['stiffener_steel', 27, -69.2, 1.6, 2.6, 1.88, 1.93]] },
    ],
    motor: { print: 'MVB-9', x: -0.4, y: -58, w: 13.8, h: 7.6, z: [-2.66, 1] },
    portFlex: {
      z: 0.05, mics: [], plates: [], tiny: [], outline: [],
      sockets: [{ joint: 'port_low', x: -20.9, y: -57.4, n: 60, z: 0.05 }, { joint: 'port_usb', x: -7.8, y: -64.6, n: 60, z: 0.05 }, { joint: 'antenna_low', x: 2.2, y: -65, n: 10, z: 0.05 }, { joint: 'screen', side: 'under', x: -10.6, y: -61.4, n: 40, a: 90, z: -0.5 }],
      board: {
        seed: 209, z: [0.05, -0.5], edge: 'pcb_black', holes: [[-30, -67.7, 0.9], [6.8, -67.9, 0.75], [-7.2, -67.9, 0.95]].map(([x, y, r]) => ({ x, y, r })),
        outline: [[-32, -69.4], [-28.8, -70.4], [-24.8, -70.6], [-24.6, -73.4], [-5.2, -73.4], [-5.2, -67], [5.2, -67], [5.2, -73.4], [8.6, -73.4], [9.3, -70], [9.6, -54.2], [7, -54.2], [7, -62.4], [-7.9, -62.4], [-7.9, -54.4], [-14.4, -54.4], [-28.2, -55.4], [-29, -57.4], [-32, -57.6]],
        faces: {
          front: {
            density: 0.76, keep: [[-32, -65.6, -28.6, -57.4]],
            chips: [
              gold('mic', -11.4, -71.7, 3.2, 2.4), chip('mic_amp', -8.2, -70.7, 1.5, 1.5, 'PM946', 0.5), chip('usb_guard', 6.9, -70.6, 1.7, 1.7, 'PM616', 0.5), gold('spring0', -6.9, -72.4, 1.8, 1.1, 1), gold('spring1', 6.9, -72.4, 1.8, 1.1, 1), gold('spring2', -26, -61, 1.6, 1.1), gold('spring3', 8.3, -60.6, 1.1, 2.6), tin('tab0', 8.3, -55.6, 1.6, 2.2, 0.5), tin('tab1', 8.3, -58, 1.6, 1.6, 0.5),
              { id: 'code', x: -30.2, y: -59, w: 2, h: 2, t: 0.06, finish: 'phone_copper', dot: false, balls: false }, chip('driver', -20.4, -64, 4.6, 4.6, 'AMP537'), chip('gate', -17.4, -69, 3, 2.6, 'PM616', 0.5), chip('lift', -10.2, -59.4, 2.6, 3, 'DPS657', 0.6),
            ],
            coils: [[-13.6, -58.2], [-13.6, -61], [-26, -63.8], [-26, -68.8]].map(([x, y]) => ({ x, y, w: 0.9, h: 1.4 })),
            cans: [can({ id: 'big', t: 1.2, pits: [[-1.3, -0.8], [-2.7, -2.9], [3.4, -2.1]] }, [[-24.3, -69.2], [-23.2, -70], [-23.2, -72.8], [-14.2, -72.8], [-13.3, -70.1], [-9.4, -69.6], [-9.4, -67], [-14.8, -66.7], [-14.9, -60], [-24.3, -60]]), can({ id: 'small', t: 1.1, pits: [[1, 1.8]] }, [[-12.4, -61.9], [-8.6, -61.9], [-8.6, -56.9], [-12.4, -56.9]])],
          },
          inner: { density: 0.6, keep: [[-28, -72.6, -12.6, -57]], chips: [chip('screen_power', 8.2, -66, 1.6, 1.6, 'PM616', 0.5), gold('spring4', -26.4, -71, 1.8, 1, 0.8), gold('spring5', -30.4, -61, 1.1, 2.2, 0.8)] },
        },
      },
    },
    simReader: { x: -19.8, y: -64.8, w: 15.4, h: 14, a: -90, low: true, z: -0.5 },
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: -7, to: 36, at: [28.6, 11.6, -2.6] }], fingers: [], antennas: [],
    leads: [
      { // the wide main cable: two plugs at each end, covering most of the battery
        slot: 'port_cable', w: 29.6, marks: [[-11, 6, 6, 6, F + 0.1, 'MAIN ▲']], pts: [[-10.6, 23, 1.9], [-10.6, 20.4, 2.1], [-10.6, 17.4, F], [-10.6, 13.4, F]],
        sheets: [[F, [[-25.4, 14.6], [-31.2, 8.4], [-31.2, -48], [-30, -52.6], [-16.6, -52.6], [-16.4, -49.8], [-12.2, -49.8], [-12, -52.6], [4.6, -52.6], [5.2, -50.2], [12, -43.4], [12, 7.4], [4.2, 14.6]]]],
      },
      { // the narrow second cable, with a foot that is screwed down as an aerial
        slot: 'antenna_cable', w: 4.4, marks: [], pts: [[25.4, 19.2, 1.7], [25.6, 17.6, 2.2], [26, 15.2, F], [27.8, 10.4, F], [29, 5.4, F], [29, -8, F], [29, -24, F], [27.8, -30, F], [24.4, -35.6, F], [18.6, -41.6, F], [12.4, -47.6, F], [9, -51, F], [7.4, -52.8, F]],
        branches: [[4, [[15.6, -44, F], [16.4, -47, F], [16.8, -50, F], [16.9, -52.4, F], [17, -54.6, 2.3], [17, -56.6, 2.05]]]], sheets: [[2.05, [[15, -58.4], [24, -58.4], [29.4, -59.4], [33, -59.2], [33.2, -56.6], [29.4, -52.6], [24.8, -52.8], [24.6, -54.8], [15, -54.8]]]],
      },
    ],
    cables: [
      { joint: 'port', from: 'port_cable', w: 12.4, pts: [[-17.9, 22.6, 1.95], [-17.9, 24, 1.6]] }, { joint: 'port_2', from: 'port_cable', w: 12.4, pts: [[-3, 22.6, 1.95], [-3, 24, 1.6]] },
      { joint: 'port_low', from: 'port_cable', w: 11, pts: [[-22.4, -52.2, F], [-22.2, -53.6, 2.2], [-21.6, -55.2, 1.3]] }, { joint: 'port_usb', from: 'port_cable', w: 11, pts: [[-5.4, -52.2, F], [-5.6, -54, 2.1], [-6, -56.6, 1.6], [-6.8, -60, 1.5], [-7.6, -62.4, 1.2]] },
      { joint: 'antenna', from: 'antenna_cable', w: 4.4, pts: [[25.4, 19, 1.7], [25.4, 20.4, 1.5]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 4, pts: [[7.6, -52.6, F], [6.6, -54.4, 2], [5, -57.4, 1.55], [3.4, -60.4, 1.5], [2.5, -62.6, 1.2]] },
      { joint: 'screen', w: 8, pts: [[-24, -61.4, -2.96], [-18, -61.4, -2.94], [-14, -61.4, -2.7], [-12.6, -61.4, -1.9]] }, { joint: 'battery', w: 3.4, pts: [[10, 15.2, 1.4], [9.8, 17.4, 1.9], [9, 20.2, 1.9], [8.2, 22.6, 1.6]] },
      { joint: 'front_camera', w: 7, pts: [[4.3, 64.4, 0.8], [5.8, 64.4, 1.3], [8.6, 64.3, 1.5], [12.4, 64.3, 1.4]] }, { joint: 'flash', from: 'camera_cover', w: 5, material: 'flex_black', pts: [[9, 53.5, 2.86], [7.2, 53.5, 2.4], [5.6, 53.5, 1.5]] }, { joint: 'wave_top', from: 'wave_top', w: 3, pts: [[25.4, 68.8, 1.5], [25.4, 66.8, 1.6], [25.4, 64.6, 1.4]] },
      { joint: 'camera_main', w: 9, pts: [[-22, 46, -2.1], [-21.6, 43.6, -2.1], [-20.6, 40.6, -1.7]] }, { joint: 'camera_wide', w: 7, pts: [[-1.4, 54.3, -1.9], [1.6, 54.3, -1.7]] },
    ],
    covers: [
      { slot: 'board_cover', z: 2.95, material: 'cover_steel', outline: [[-4.2, 60.7], [10, 60.4], [29.4, 60.4], [29.6, 67], [4.8, 67.2], [4.8, 70.8], [-4.2, 70.8]], ridges: [[7.4, 62, 6, 2], [26.4, 64, 2, 4]], foam: [[14, 64.4, 8, 3]] },
      { slot: 'lower_cover', z: 2.32, material: 'stiffener_steel', outline: [[-30.7, -67], [-25.8, -67.2], [-22.2, -70.8], [-14.8, -70.8], [-12.8, -72.6], [-9.8, -72.6], [-7.8, -70.8], [4.6, -70.8], [4.6, -67.2], [6.4, -65.2], [9.6, -65], [9.7, -57.4], [13.9, -57.2], [13.9, -53.8], [-12.2, -53.8], [-15.6, -53.7], [-16.6, -55], [-30.7, -55]],
        windows: [[-25.9, -63, 2, 2], [6.8, -63, 2, 2], [-7.1, -65.2, 5.6, 1.3]], ridges: [[-23.4, -59.2, 13.6, 1.6], [-3.6, -59, 14, 1.6]] },
      { slot: 'middle_cover', z: 2.02, material: 'stiffener_steel', outline: [[-32.2, 61.9], [-25.4, 61.9], [-25.2, 69.4], [-25.6, 72.4], [-27.7, 72.4], [-28.4, 69.6], [-27.8, 67.2], [-29.4, 64.9], [-32.2, 64.9]], ridges: [[-26.6, 65.4, 1.7, 5]] },
      { slot: 'sensor_cover', z: 0.9, t: 0.75, material: 'pcb_black', outline: [[-32.4, 61.7], [-25, 61.7], [-24.8, 69.3], [-21.6, 69.3], [-21.6, 73.2], [-27.4, 73.2], [-31.2, 70], [-32.4, 67]], boxes: [['contact_gold', -23.3, 71.2, 2.4, 3, 1.64, 2.5], ['aerial_print', -30.6, 67.2, 1.8, 1.8, 1.64, 1.68], ['nickel_can', -27, 64.6, 1.8, 2.6, 1.64, 1.98], ['strip_white', -29.4, 69.4, 0.9, 1.6, 1.64, 1.9]] },
      { slot: 'camera_cover', z: 2.86, t: 0.4, material: 'port_insert', outline: [[2.2, 50], [9.4, 50], [10.6, 48.4], [22, 48], [24.3, 50.4], [24.3, 55.4], [22.4, 57.6], [16.8, 57.4], [14.8, 55.9], [2.2, 55.7]], windows: [[6.4, 54.4, 1.5, 1.5], [14.6, 54.2, 1.5, 1.5]],
        boxes: [['foam_tape', 19.8, 52.6, 7.4, 7.4, 3.2, 3.36, 3.6], ['strip_white', 19.8, 52.6, 5.8, 5.8, 3.3, 3.38, 2.8], ['flash_lens', 19.8, 52.6, 2, 2, 3.36, 3.42], ['pcb_black', 3.7, 52.3, 1.3, 2.4, 3.24, 3.4], ['contact_gold', 5.6, 52.3, 0.8, 1.2, 3.24, 3.3]] },
    ],
    screws: [
      ...COIL.flatMap(([x, y, mm]) => screws('coil', 'coil', [[x, y]], mm, 2.77, { post: false })), ...screws('board_cover', 'board_cover', [[21.5, 64.9]], 5.4, 3.1, { post: false }), ...screws('middle_cover', 'middle_cover', [[-30.6, 63.4]], 5.4, 2.17, { post: false }),
      ...screws('lower_cover', 'lower_cover', [[12.2, -55.4], [-7.2, -67.9]], 5.4, 2.47, { post: false }), ...screws('antenna_cable', 'antenna_cable', [[27, -54.8], [31.2, -57.8]], 2.5, 2.12, { under: 0.4 }),
      ...screws('board', 'board', [[-28.1, 39.5], [28.5, 58.5]], 2.9, top, { post: false }), ...screws('port', 'port', [[6.8, -67.9], [-30, -67.7]], 2.5, 0.05, { post: false }),
    ],
    screen: {
      z: 2.92, foil: 'phone_copper', sheet: [[-32.4, -71.6], [32.4, -71.6], [32.4, 71.6], [-32.4, 71.6]],
      films: [
        ['sticker_black', [[-21, -29], [28, -29], [28, 32], [31, 32], [31, 44], [29, 46], [29, 58], [11, 58], [11, 62], [-24, 62], [-24, 40], [-21, 40]]], ['graphite_sheet', [[13, 56], [28, 56], [28, 70], [13, 70]], 0.05], ['foil_slate', [[-31, 38], [-27, 38], [-27, 60], [-24, 60], [-24, 70], [-31, 70]], 0.03],
        ['graphite_sheet', [[-12, -40], [-1, -40], [-1, -29], [-12, -29]], 0.08], ['flex_amber', [[-2, -37], [6, -37], [6, -44], [14, -52], [14, -56], [8, -56], [8, -53], [0, -45], [-2, -41]].reverse(), 0.05], ['foil_slate', [[19, -50], [27, -50], [27, -41], [19, -41]], 0.03], ['phone_copper', [[-31, -71], [31, -71], [31, -59], [-31, -59]], 0.08],
        ['strip_white', [[4, -60], [10, -60], [10, -54], [4, -54]], 0.12], ['sticker_black', [[-4, -60], [3, -60], [3, -54], [-4, -54]], 0.1],
      ],
      driver: { x: 21.4, y: -61.4, w: 15, h: 7.4 }, driverChips: [[-3.6, 0, 4.6, 4], [3, 0, 3.2, 2.4]], hooks: [], pads: [[-33, 48], [-33, 26], [33, 20], [33, -48]], sensor: { x: -7.4, y: 66 },
    },
    order: {
      parts: {
        board_cover: { under: lid }, coil: { under: [...lid, 'board_cover'] }, camera_cover: { under: [...lid], bond: ['tape', 1] }, middle_cover: { under: lid }, sensor_cover: { under: [...lid, 'middle_cover'], bond: ['tape', 1] }, lower_cover: { under: open }, port_cable: { under: low, bond: ['tape', 1] }, antenna_cable: { under: lead },
        battery: { under: [...lead, 'antenna_cable'], bond: ['tape', 4] }, wave_top: { under: [...lid, 'board_cover'], bond: ['tape', 1] }, board: { under: [...open, 'camera_cover', 'wave_top', 'port_cable'] }, rear_camera: { on: 'board', under: ['board'] }, front_camera: { under: open, bond: ['tape', 1] }, earpiece: { under: [...open, 'middle_cover', 'sensor_cover', 'board'], bond: ['tape', 1] },
        loudspeaker: { under: [...lead, 'antenna_cable'], bond: ['tape', 1] }, port: { under: [...lead, 'antenna_cable', 'battery', 'loudspeaker'] }, vibration_motor: { under: [...lead, 'port'], bond: ['tape', 1] }, buttons_right: { under: [...open, 'battery'], bond: ['tape', 1] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] },
      },
      joints: { port: open, port_2: open, antenna: open, battery: open, front_camera: open, port_low: low, port_usb: low, antenna_low: low, flash: lid, wave_top: [...lid, 'board_cover'], camera_main: ['board'], camera_wide: ['board'], screen: [] },
    },
  },

  board: {
    seed: 109, z: [top, top - 0.7],
    outline: [
      [-31.2, 21], [-25, 20.7], [-24.4, 21.6], [14, 21.6], [14.2, 17.5], [32.6, 17.4], [32.7, 44.4], [31.4, 46.6], [31.3, 55.6], [32.3, 58.4], [32.2, 64.6], [29.6, 68.4], [27, 70.9], [23.2, 70.9], [23, 66.6], [9, 66.6], [8.8, 70.4], [6, 70.4], [5.8, 60], [0.8, 59.9], [0.8, 49.4], [2.6, 49.2], [3.9, 47.6], [2.7, 45.6], [0.8, 45.4], [0, 43.8], [-11.4, 43.8], [-12.6, 41.9], [-32.4, 41.8], [-32.5, 40], [-31.2, 38.2],
    ],
    holes: [[-28.1, 39.5, 1.05], [-28.2, 22.9, 0.95], [28.5, 58.5, 1.05], [29.9, 39.2, 1.3], [30.4, 21.3, 0.95], [30.4, 19, 0.65], [21.5, 64.9, 0.9]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'port', x: -17.9, y: 25.4, n: 66 }, { joint: 'port_2', x: -3, y: 25.4, n: 66 }, { joint: 'battery', x: 7.6, y: 24.9, n: 8, W: 1.8, pitch: 0.45 }, { joint: 'antenna', x: 25.4, y: 22, n: 14 }, { joint: 'front_camera', x: 15.7, y: 64.3, n: 34 }, { joint: 'wave_top', x: 25.4, y: 62.3, n: 10, W: 2 }, { joint: 'flash', x: 3.8, y: 53.5, n: 34, a: 90 },
      { joint: 'camera_main', side: 'under', x: -20, y: 37.7, n: 40 }, { joint: 'camera_wide', side: 'under', x: 4.7, y: 54.3, n: 34, a: 90 },
    ],
    faces: {
      front: {
        density: 0.78, keep: [[-24, 20.6, 0, 23.4]],
        chips: [
          chip('modem', -13.6, 34.6, 9.6, 9.4, 'GAB 5G-4', 0.75), { ...chip('power', -0.6, 35.6, 6.4, 6, 'MGP112A'), slot: 'power_chip' }, chip('supply', 7.8, 36.4, 4.6, 4.6, 'PM946'), chip('supply2', 13.6, 33.4, 4, 3.6, 'PM616', 0.55), chip('boot', -22.2, 33.2, 2.2, 2.6, 'NOR80', 0.5), { ...chip('charge', 18.6, 24.6, 4.6, 4.4, 'PMX-G1'), slot: 'charge_chip' }, chip('wireless_charge', 18.6, 20.4, 3, 2.6, 'WPR5936'),
          chip('radio', 14, 54.6, 6.4, 5.8, 'TRX735', 0.7), chip('radio_front', 10, 48.4, 4.6, 4, 'FEM5844'), chip('front_end', 26, 51.4, 4, 3, 'FEM5844'), chip('front_end2', 23, 43, 4.6, 5, 'WPR5936', 0.7), chip('amp', 23.4, 31.6, 4, 2.8, 'AMP537'), chip('sound', 29.4, 27.4, 2.6, 3, 'DSP843'),
          tin('gyro', 24.2, 36, 2.6, 2.4, 0.8), tin('gyro2', 27.9, 36, 2.2, 2.6, 0.8), tin('sand', 23.6, 27, 2.4, 2, 0.7), tin('sand2', 23.4, 24.2, 1.9, 1.2, 0.5), tin('pressure', -28.4, 26.2, 1.9, 1.9, 0.9),
          ...Array.from({ length: 7 }, (_, i) => gold(`coil_spring${i}`, -28, 28.9 + i * 1.32, 2.3, 0.8, 1)), gold('pad0', 7.4, 69, 2.2, 2.2, 1), gold('pad1', 25.1, 69.2, 2.6, 2.6, 1), gold('coax0', 29, 63.8, 1.6, 1.6, 0.7), gold('coax1', 28.7, 47, 1.6, 1.6, 0.7), gold('coax2', 29.4, 42.6, 1.6, 1.6, 0.7), gold('coax3', 20.4, 36, 1.8, 1.6, 0.7), gold('coax4', 27.9, 55.4, 1.4, 1.3, 0.7), gold('coax5', -23.8, 40.6, 2.4, 1, 0.7),
          { id: 'code', x: 8, y: 64.2, w: 2.2, h: 2.2, t: 0.06, finish: 'phone_copper', dot: false, balls: false },
        ],
        coils: [{ x: 16.4, y: 61.2, w: 1.6, h: 0.9 }, { x: 11.8, y: 61.2, w: 1.6, h: 0.9 }],
        cans: [
          can({ id: 'main', t: 1.35, pits: [[19.6, 6], [-20, -5]], tape: [-1.8, 0, 36, 12, 'sticker_black'] }, [[-23.6, 27.5], [14.2, 27.9], [14.8, 28.9], [18, 29], [18, 42.6], [-7.6, 42.6], [-9.4, 41.1], [-21.4, 41.1], [-24.6, 38], [-24.6, 28.6]]),
          can({ id: 'radio', t: 1.3, tape: [2, 5.6, 9.6, 2.8, 'sticker_black'], pits: [[-6.8, -4], [6.8, 6.6]] }, [[5, 44.4], [12.8, 44.4], [13.6, 45.2], [18, 45.2], [21.2, 50], [21.2, 59.5], [7.2, 59.5], [6.6, 50.4], [5, 49.2]]), can({ id: 'front_end', t: 1.2, pits: [[-1, 3.4]] }, [[22, 49.2], [30.2, 49.2], [30.2, 53], [27, 53.2], [26, 54.8], [26, 57.8], [22, 57.8]]),
          can({ id: 'octagon', t: 1.25, pits: [[3.4, 4.2]] }, [[20.8, 38.1], [26.4, 38.1], [27.2, 39], [27.2, 48.2], [21, 48.2], [18.6, 46.2], [18.6, 40.2]]), can({ id: 'sound', t: 1.2, pits: [[-1, 3], [-1, 1.4], [5.4, 0.8]] }, [[19.6, 29.6], [26, 29.6], [27, 28.6], [27, 24.2], [32, 24.2], [32, 31], [30.4, 32], [30, 33.8], [19.6, 33.8]]),
          can({ id: 'charge', t: 1.3, pits: [[2.4, 4]] }, [[15.3, 18.2], [22, 18.2], [22, 28.1], [15.3, 28.1]]),
        ],
      },
      inner: { // screen side: the processor's shield can be lifted off with hot air
        density: 0.78,
        chips: [
          { id: 'processor', x: -3.4, y: 33, w: 13.6, h: 13.4, t: 0.4, print: 'CRUNCH G4' }, { id: 'ram', slot: 'ram', x: -3.4, y: 33, w: 13, h: 12.6, t: 0.45, lift: 0.42 }, { id: 'storage', slot: 'storage', x: 10.6, y: 33.4, w: 11, h: 12.6, t: 0.9 }, chip('cpu_power', -17.2, 30.6, 4.6, 4.4, 'MGP112A'), chip('cpu_power2', -18.4, 25.2, 3.4, 3.2, 'PM946', 0.55),
          chip('modem_power', 22.4, 50, 5, 5, 'PM946'), chip('radio2', 23, 40.6, 4.6, 4.6, 'TRX546'), chip('wifi', 24.4, 27.4, 6, 5.4, 'WAVY W6E+', 0.7), chip('radio3', 12.6, 48.6, 5, 5, 'FEM8245'), chip('near', 12.6, 58.4, 3.4, 3.6, 'NFC210'), chip('touch', -28.6, 30.2, 2.2, 3, 'PM616', 0.5), chip('charge2', -27.6, 36.6, 1.8, 1.8, 'PM946', 0.5), chip('small1', 25.2, 67.2, 1.6, 1.8, 'PM616', 0.5), chip('small2', 27.6, 63.8, 1.4, 1.6, 'PM946', 0.5),
          { id: 'near_light', x: 7.4, y: 62.3, w: 2.6, h: 5.6, t: 1.1, finish: 'sensor_window', dot: false }, tin('hold', 7.4, 67.2, 2.4, 2.2, 1), ...[[-30, 27.2], [-26.4, 27.2], [-30, 25.4], [-26.4, 25.4]].map(([x, y], i) => gold(`key_spring${i}`, x, y, 2.2, 0.9, 1)), gold('spring0', 31.3, 60.6, 0.9, 2.6), gold('spring1', 31.6, 34, 0.9, 2.6), gold('spring2', 17.6, 65.6, 2.4, 0.9), gold('spring3', 17.6, 63.6, 2.4, 0.9),
        ],
        coils: [[-11.6, 24.6], [-9, 24.6], [-6.4, 24.6], [-3.8, 24.6], [-12.6, 31]].map(([x, y]) => ({ x, y, w: 1.7, h: 1.5, t: 0.72 })),
        cans: [
          can({ id: 'shield', slot: 'board_shield', t: 1.3, tape: [-1.3, 0.4, 17, 15.6, 'foil_slate'], pits: [[17.6, -8.1], [-19.3, 8.4]] }, [[-23.6, 22.5], [13.2, 22.5], [17.6, 22.6], [17.7, 26], [16.6, 30], [16.6, 34], [17.2, 36.4], [17.2, 42.7], [-11.2, 42.7], [-14.6, 39.8], [-14.6, 35.4], [-24.2, 35.4], [-26.4, 33.4], [-26.4, 28.6], [-24.4, 28]], true),
          can({ id: 'copper', t: 1.2, tape: [1.7, 0, 8.2, 18, 'phone_copper'], pits: [[4.4, 9.4]] }, [[18.2, 35.6], [27, 35.6], [27, 46], [30.4, 46.6], [30.4, 56.1], [18, 56.1]], true), can({ id: 'wifi', t: 1.2, tape: [-0.3, -0.2, 8, 9.6, 'sticker_black'], pits: [[3.9, 6.4]] }, [[18.7, 18.6], [28, 18.6], [28.2, 23], [30.2, 24.6], [30.2, 34.3], [17.7, 34.3], [17.6, 31.4], [18.8, 27.6]], true),
          can({ id: 'radio3', t: 1.2, tape: [2, -2.8, 5.6, 4, 'sticker_black'], pits: [[-4.6, 3.5]] }, [[4.8, 44], [17, 44], [17.2, 54.1], [7.9, 54.1], [7.7, 49.8], [4.8, 48.8]], true), can({ id: 'near', t: 1.1, pits: [[1.8, -3.4]] }, [[8, 55.2], [15.6, 55.2], [15.6, 65.6], [11, 65.6], [11, 60.8], [8, 58.8]], true),
          { id: 'tiny', x: 17.9, y: 59.2, w: 3.2, h: 4.8, t: 1 }, can({ id: 'corner', t: 1.1, pits: [[2, 1.3]] }, [[20.2, 57], [26.7, 57], [26.7, 60], [25.4, 62.3], [20.2, 62.3]], true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-17.9, 23.2, 6, 0.3], [30.6, 28.4, 0.5, 2], [10.8, 24.6, 1.2, 1]], short: { side: 'front', x: 10.6, y: 23.4 }, scrape: [-8, 22.6, 4, 9],
  },
};
