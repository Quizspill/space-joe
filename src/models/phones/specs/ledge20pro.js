// Motormoth Ledge 20 Pro (names.companies.motormoth.devices.ledge20pro): flat screen, soft curved back, a big two-step camera island with a square
// zoom window, no wireless charging. Inside: one dark cover with printed aerials over the board, a wide yellow battery with the main cable under it,
// a lower cover that carries the loudspeaker, and a coin motor in the corner. Glass or blue leather back.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres. Measured in shop photos of the frame, port board, covers and battery.
import { can } from './milkyway22.js';
import { spec as base } from './smallgrain11.js';
import { screws } from './milkyway21.js';
const top = 0.6, LOW = -0.1, PORT = 0.05, U = -2, CX = -25.4;
const COVER = [[-30.6, 69], [32, 74.2], [17.8, 68.3], [-7.5, 57.2], [30.3, 43.7], [-15, 43.7], [13, 40.7], [-31, 20.8], [9.6, 20.3], [31.8, 20.8]], FOOT = [[-33, -59.5], [-10.2, -59.5], [-9.5, -69], [2.4, -68.2], [31.5, -61], [25.5, -75.2]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], tight = (o, r = 0.3) => o.map((p) => [p[0], p[1], r]);
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const lid = ['back_glass'], open = ['back_glass', 'board_cover'], foot = ['back_glass', 'loudspeaker'], loose = [...open, 'loudspeaker'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };
/** Writing in thin strokes, 1.9 mm tall, running upwards from (x, y): each letter is a few bars [left, low, wide, high] in tenths of a millimetre; '=' = two fine lines of small print. */
const BARS = { 0: [[0, 0, 12, 3], [0, 16, 12, 3], [0, 3, 3, 13], [9, 3, 3, 13]], 1: [[3, 0, 3, 19]], 2: [[0, 0, 12, 3], [0, 8, 12, 3], [0, 16, 12, 3], [0, 3, 3, 5], [9, 11, 3, 5]], 5: [[0, 0, 12, 3], [0, 8, 12, 3], [0, 16, 12, 3], [9, 3, 3, 5], [0, 11, 3, 5]], 8: [[0, 0, 12, 3], [0, 16, 12, 3], [0, 3, 3, 13], [9, 3, 3, 13], [3, 8, 6, 3]], M: [[0, 0, 3, 19], [3, 13, 3, 4], [6, 9, 3, 4], [9, 13, 3, 4], [12, 0, 3, 19]], P: [[0, 0, 3, 19], [3, 16, 9, 3], [9, 11, 3, 5], [3, 8, 9, 3]], '|': [[2, 0, 1, 19]], '=': [[0, 11, 40, 1], [0, 6, 46, 1]] };
export const upwards = (x, y, words) => { let at = 0; return [...words].flatMap((l) => { const o = BARS[l].map(([a, b, w, h]) => [x + 0.95 - (b + h / 2) / 10, y + (at + a + w / 2) / 10, h / 10, w / 10]); at += { 1: 9, M: 18, '|': 5 }[l] ?? 15; return o; }); };
const leather = '#24508c';

export const spec = {
  ...base, id: 'ledge20pro',
  size: { w: 76, h: 163, d: 7.99 }, corner: { r: 7, ramp: 0.2 }, glassIn: 3.19,
  frame: { flat: 2.9, lip: 3.29, inset: 0.6, seat: 0.6, shelf: 2.69, wall: 2.5, material: 'phone_frame' },
  front: { active: 1.7, curve: 0.5, cut: { w: 4.4, h: 4.4, x: 0, y: 73.2, lens: 0, r: 2 }, earpiece: { kind: 'edge', w: 11 } },
  back: { material: 'phone_ledge20pro_back', curve: 1.6 }, screenMaterial: 'phone_ledge20pro_screen', batteryMaterial: 'phone_ledge20pro_battery', boardMaterial: 'phone_ledge20pro_board',
  camera: { // rounded plate with a second step on its left half: square window of the folded zoom above two round lenses; lamp and writing on the right
    x: -21.1, y: 53.1, w: 25.6, h: 45.6, r: 5.4, ramp: 0.2, high: 0.9, soft: 0.35, foot: 0.2, material: 'phone_bump_glass', ringMaterial: 'lens_ring',
    pills: [[-25.4, 0, 15.6, 43.6, 4.6, 'phone_bump_glass', 0.55], [-13.4, -13.7, 2.8, 8, 1.4, 'flash_lens', 0.05]], strokesMaterial: 'lens_ring', strokes: upwards(-13.4, 8.4, '108MP|='),
    lenses: [{ name: 'tele', x: -25.6, y: 14.9, box: [10.6, 10.9], r: 5.4, rise: 0.9 }, { name: 'main', x: CX, y: 0.7, r: 5.7, rise: 0.9 }, { name: 'ultrawide', x: CX, y: -13.3, r: 5.5, rise: 0.9 }],
    extras: { flash: { x: -13.4, y: -13.7, r: 1.2, flat: true }, mic: { x: -13.4, y: -4.6, r: 0.7 } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 51, len: 17, w: 1.9 }, { name: 'button_power', side: 'right', y: 28, len: 13, w: 2.1 }, { name: 'button_action', side: 'left', y: 53.7, len: 7.4, w: 1.9 }],
    sim: { side: 'bottom', x: -16, len: 13.4, w: 2.3, z: 0.1, lift: 0.8 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.6, x: [16.6, 18.9, 21.2, 23.5, 25.8, 28.1] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.45, x: [9.2] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [-19] }],
    bands: { top: [-25.4, 25.4], left: [-63, 63], bottom: [-25.4, 12.4], right: [-63, 63] }, bandW: 1,
  },
  variants: [[8, 128], [8, 256], [12, 256]].map(([r, gb]) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: r === 8 ? 'MOLTEN LP5 8GB' : 'RIMECO LP5 12GB' }, storage: { print: `STASHA NV-${gb}G` }, ...(r === 12 && { priceTimes: 1.07 }) })),
  colours: {
    blue: { back: '#15304f', bump: '#193f70', metal: '#1d2836', band: '#18212c' }, white: { back: '#e9edf0', bump: '#c3dbe6', metal: '#b9c3ca', band: '#9ca7ae' },
    leather: { back: leather, bump: '#1d447c', metal: '#1c2c44', band: '#172438', swap: { phone_ledge20pro_back: ['phone_ledge20pro_back_two', leather] } },
  },

  inside: {
    z: { plate: [-2.35, -2.1], top: 2.32 }, plateMaterial: 'alu_inner', tornCable: 'buttons_right',
    plateHoles: [[0, 73.2, 6.4, 6], [23.4, 26.4, 11.6, 4.6], [10.6, 72.6, 8.4, 6.6]], ribs: [[0, -55.9, 64, 0.5, 2.4]],
    floor: [
      ['strip_white', box(-27.8, 61, -7.6, 69.8)], ['phone_copper', box(-9.6, 58.6, -5.8, 66)], ['sticker_black', box(-31, 44, -15.2, 59.2)], ['strip_white', box(-28.2, 33.6, -19, 43.4)], ['strip_white', box(-31.6, 22.6, -23.4, 27.2)], ['port_insert', box(-11.8, 47.8, -7.8, 54.6).map((p) => [...p, 0.8])], ['port_insert', box(-15, 34.6, -11.2, 41.4).map((p) => [...p, 0.8])],
      ['phone_copper', box(-2.4, -21.6, 7.4, 44)], ['phone_copper', [[-0.6, 40], [-0.6, -14], [1.4, -19.6], [3.6, -19.6], [5.8, -14], [5.8, 40, 2], [4, 42], [1.2, 42]], 0.06], ['strip_white', box(4.8, 56, 10.2, 63.8)], ['strip_white', box(11, 45.4, 21, 55.2)], ['strip_white', box(2, 48.2, 7.4, 54.2)],
      ['cable_blue', [[-33, -72.6], [-12, -72.6], [-13, -65], [-10.6, -62], [-11, -57.4], [-31, -57.4], [-35, -60], [-35, -70]]], ['strip_white', box(-28.2, -72, -22.4, -66.6), 0.05], ...[[13.6, 60.4, 3, 3], [20.4, 55, 3, 5.4], [22.6, 65, 6, 2.6], [28, 51.6, 5.8, 2.8], [-8.6, 42.6, 6, 2.8]].map(([x, y, w, h]) => ['foam_tape', box(x - w / 2, y - h / 2, x + w / 2, y + h / 2)]),
    ],
    battery: {
      foil: false, outline: box(-33.4, -54.8, 33.4, 16.8), r: 2, z: [-1.86, 2.24], belly: [0, -20], bellyR: [20, 26], guard: [0, 17, 0, 44], tape: [],
      sheets: [['sticker_black', box(-30, 12.8, 30, 16.2), 0], ['tape_yellow', box(-32.6, -54.2, -30.2, 16.2), 0], ['tape_yellow', box(30.2, -54.2, 32.6, 16.2), 0], ['tape_yellow', box(-30, -54.2, 30, -51.6), 0]],
    },
    cameras: [
      { name: 'tele', x: -18.3, y: 67.4, w: 22, h: 11.4, z: [-2, 2.1], comb: 0, face: 'shield_can', fold: [-7, 0.6, 7.8, 8.6] }, { name: 'main', x: -25.3, y: 53.2, w: 15.6, h: 14.6, z: [-2, 2.1], comb: 0, face: 'shield_can', lensR: 6 }, { name: 'ultrawide', x: CX, y: 39.4, w: 10.8, h: 10.4, z: [-1.5, 2], comb: 0, face: 'shield_can', lensR: 4 },
    ],
    cameraBars: [],
    frontCamera: { x: 0, y: 73.2, w: 7.8, h: 7, z: [-1.65], modules: [{ name: 'camera', x: 0, y: 73.2, w: 6.6, h: 6.2, z: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: box(5.4, 68.6, 15.4, 76.8), z: [0.7, 1.9], mouth: [6, 77.4, 7, 0.7], deep: [[10.6, 72.6, 9.4, 7.4, -1.6]], contacts: [], window: [10.6, 72.6, 7.6, 6], boxes: [['contact_gold', 8.6, 68.9, 1.2, 0.5, 1.88, 1.94], ['contact_gold', 12.6, 68.9, 1.2, 0.5, 1.88, 1.94]], aerials: { boxes: [], rings: [], polys: [] } },
      { // lower cover: the speaker box with its steel plate on the left, printed aerial and sticker on the right
        slot: 'loudspeaker', outline: [[-35.1, -71.6, 3], [-31.4, -77.8, 3], [30.4, -77.8, 3], [35.1, -71.6, 3], [35.1, -57, 1.2], [-35.1, -57, 1.2]], z: [1.75, 2.35], mouth: [-22.4, -78.2, 15, 1], window: [-22.4, -66.6, 17, 13], deep: [[-22.4, -66.8, 21, 15.6, -1.9]], contacts: [[-4.6, -72], [6, -72]],
        boxes: [['port_insert', -12.2, -74.6, 1, 4, 2.3, 2.5], ['port_insert', -9.6, -74.6, 1, 3, 2.3, 2.5], ['strip_white', 16.4, -67.6, 9.4, 7.6, 2.34, 2.4], ['foil_slate', 14.6, -66.6, 3.6, 3.6, 2.38, 2.42], ['foil_slate', 0.4, -61.4, 5, 5, 2.34, 2.37]],
        aerials: { boxes: [[7.6, -66.2, 9.4, 1.3], [11.6, -69.4, 1.3, 7.4], [17, -60.8, 16, 1.4]], rings: [[3.4, -65.6], [27, -64.4], [28.6, -66]], polys: [[[22.4, -68.4], [25.4, -65.6], [28.4, -67.6], [30.8, -70], [30, -74], [28, -76.4], [29.6, -77], [33, -72], [32, -68], [28.4, -63.6], [24.4, -63.6], [21.6, -66.8]]] },
      },
    ],
    motor: { print: 'M50', x: 28.6, y: -69.4, r: 4.1, z: [-2.08, 0.9] },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [{ joint: 'port_low', x: -0.4, y: -59.6, n: 62, z: PORT }, { joint: 'aerial_low1', ...coax, x: 25.6, y: -61.8, z: PORT, tail: 30 }, { joint: 'aerial_low2', ...coax, x: 7.4, y: -64.8, z: PORT, tail: 30 }],
      board: {
        seed: 141, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-11, -77], [8.6, -77], [8.6, -73], [9.5, -72], [9.5, -61.2], [23.2, -61.2], [23.2, -64.6], [25.4, -65], [27.4, -63.8], [29.8, -63.8], [31.8, -65.6], [33.4, -65.6], [33.4, -57.4], [-7.8, -57.4], [-7.8, -60.6], [-9.2, -62], [-9.2, -66.4], [-11.4, -67.6], [-11.4, -71], [-11, -71.4]],
        holes: [[-9.5, -69], [2.4, -68.2], [31.5, -61]].map(([x, y]) => ({ x, y, r: 0.9 })),
        faces: { front: { density: 0.8, keep: [[-5.4, -78, 5.4, -70]], chips: [
          chip('port_guard', -3.4, -65.4, 3.4, 3.4, 'SCP77 2003', 0.5), chip('port_switch', 5.6, -68.2, 2.2, 2.2, 'PM946', 0.5), gold('mic_plate', -8.9, -74.4, 3.4, 4.2, 0.3), { id: 'mic_hole', x: -8.9, y: -74.6, w: 0.7, h: 0.7, t: 0.34, finish: 'port_insert', dot: false }, tin('clip0', -7.4, -63.4, 2.2, 1.1, 0.9), tin('clip1', -7.4, -65, 2.2, 1.1, 0.9), tin('clip2', 2.4, -64.8, 2.6, 1.2, 0.9),
          tin('clip3', 13.4, -58.6, 1.1, 1.8, 0.8), tin('clip4', 14.9, -59.2, 1.8, 1.2, 0.6), { id: 'arm_pad', x: 18.8, y: -59.3, w: 4.4, h: 1.7, t: 0.3, finish: 'strip_white', dot: false }, gold('test0', 8.6, -59.2, 1.1, 1.1, 0.3), chip('tuner', 28.4, -61.8, 1.6, 2, 'PM616', 0.5), tin('clip5', 32.6, -64.2, 1, 1.8, 0.8),
        ], coils: [{ x: 5.4, y: -71.6, w: 1.4, h: 1 }, { x: 7.6, y: -69, w: 1.4, h: 1 }, { x: 7.6, y: -71.4, w: 1.4, h: 1 }], cans: [] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 11.4, pts: [[-18, 25.6, 1.4], [-18, 24.6, 1.3], [-18, 19.6, 1.2], [-18, 18.9, 1.05], [-18, 18.4, 0.4], [-18, 18.05, -0.9], [-18, 17.6, -1.8], [-18, 16, U], [-18, 10, U], [-18, 0, U], [-18, -17, U], [-16, -24, U], [-11, -32, U], [-5, -41, U], [-2, -46, U], [-0.7, -50, U], [-0.4, -53, U], [-0.4, -54.9, -1.8], [-0.4, -55.4, -1], [-0.4, -55.7, 0], [-0.4, -56.2, 0.75], [-0.4, -57.2, 0.92]], marks: [[-18, 6, 8, 4, U + 0.05, 'MAIN \u25b2'], [-1, -47.6, 8, 4, U + 0.05, 'SUB \u25bc']] },
      wire('strip_white', [[32.8, 29.4, 1.3], [34, 27, 1.2], [34.6, 22, 1], [34.7, 14, 0.9], [34.7, -20, 0.9], [34.7, -50, 0.9], [34.5, -54.6, 0.9], [33.4, -56.2, 0.9], [30, -56.6, 0.9], [27.6, -58.4, 0.9]]),
      wire('flex_black', [[32.6, 34.2, 1.3], [34.2, 31, 0.7], [34.7, 24, -0.1], [34.7, 14, -0.2], [34.7, -20, -0.2], [34.7, -50, -0.2], [34.4, -54.8, -0.2], [33, -56.4, -0.1], [28, -56.4, 0], [14, -56.4, 0.3], [11, -57.2, 0.8], [9.8, -60, 0.9]]),
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 21, to: 60, at: [28, 45.4, 56.6] }, { slot: 'buttons_left', side: 'right', from: 48, to: 60, at: [53.7] }],
    fingers: [[34.4, 0, 90], [34.4, -40, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 10.6, side: [1, 0, 0], material: 'flex_black', pts: [[23.4, 26.6, -2.55], [23.4, 24.8, -2.2], [23.4, 23.1, -1.9], [23.4, 21.7, -1.5], [23.4, 20.8, -0.95], [23.4, 20.5, -0.2], [23.4, 20.8, 0.6], [23.4, 21.7, 1.25], [23.4, 23, 1.44]] },
      { joint: 'port', from: 'port_cable', w: 11.4, pts: [[-18, 25.8, 1.4], [-18, 26.8, 1.42]] }, { joint: 'port_low', from: 'port_cable', w: 11.4, pts: [[-0.4, -57.3, 0.92], [-0.4, -58.2, 0.9]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[32.7, 29.6, 1.3], [32.2, 30.6, 1.36]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, pts: [[32.5, 34.4, 1.3], [32.2, 35.2, 1.36]] },
      { joint: 'aerial_low1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[27.5, -58.6, 0.9], [27.1, -59.4, 0.85]] }, { joint: 'aerial_low2', from: 'antenna_cable', w: 0.72, round: true, pts: [[9.7, -60.3, 0.9], [8.9, -62.4, 0.85]] },
      { joint: 'battery', w: 4, material: 'flex_amber', pts: [[13.6, 14.6, 2.3], [13.6, 16.6, 2.26], [13.6, 18.2, 1.9], [13.6, 19.8, 1.5], [13.6, 21.6, 1.42]] },
      { joint: 'flash', from: 'rear_camera', w: 2.4, material: 'flex_amber', pts: [[-13.4, 35.6, 1.95], [-13.4, 34.4, 1.9], [-13, 33, 1.6], [-12, 31.6, 1.45], [-11, 30.6, 1.42]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-35.4, 33.4, 0], [-34.8, 33, 0.9], [-34.2, 31.8, 1.44], [-33.2, 30.4, 1.44]] }, { joint: 'buttons_left', w: 1.8, pts: [[35.4, 52.6, 0], [34.8, 52.2, 0.9], [34.2, 51, 1.44], [33.2, 49.6, 1.44]] },
      { joint: 'front_camera', w: 4.4, material: 'flex_amber', pts: [[1.4, 69.5, 0.3], [1.6, 68.1, 1.1], [1.9, 66.4, 1.5], [2, 64.8, 1.42]] },
      { joint: 'camera_tele', from: 'rear_camera', w: 5, material: 'flex_amber', pts: [[-7.5, 64.2, 0], [-6.7, 64.2, 0.8], [-5.1, 64.2, 1.3]] }, { joint: 'camera_main', w: 5, pts: [[-17.6, 51, 0], [-16.8, 51, 0.8], [-15.2, 51, 1.3]] }, { joint: 'camera_wide', from: 'rear_camera', w: 4, material: 'flex_amber', pts: [[-20.1, 38.4, 0], [-19.3, 38.4, 0.8], [-17.7, 38.4, 1.3]] },
    ],
    covers: [ // one dark cover over the whole board, with silver aerial lines, a heat sheet and the pay-by-touch loop
      {
        slot: 'board_cover', z: 2.12, t: 0.35, material: 'port_insert', outline: [[-35, 19.2], [35, 19.2], [35, 73], [31.4, 77.8], [-31.4, 77.8], [-35, 73]].map((p) => [...p, 2]),
        windows: [[-24.8, 68, 8.4, 10.4, 2], [CX, 53.8, 13.4, 13.4, 3], [CX, 39.8, 12.6, 12.6, 3], [-13.4, 38, 4, 8, 1.4], [0, 73.2, 7, 6.6, 1.4], [13, 25.2, 2.4, 1.6, 0.4], [16.4, 25.2, 2.4, 1.6, 0.4]],
        sheets: [['graphite_sheet', [[-4, 27], [29, 27], [29, 38], [27, 40], [27, 62], [6, 62], [-4, 55]], 2.46, 2.52], ['strip_white', box(8.6, 45.4, 14.6, 50.4).map((p) => [...p, 0.4]), 2.51, 2.55]],
        aerials: { boxes: [[24.4, 75.4, 12, 1.4], [33.6, 60, 1.3, 20], [-20, 76.4, 18, 1.2], [-33.8, 45, 1.2, 22]], rings: [[20.6, 72.6], [30, 66], [-10.4, 74.4]], polys: [[[-33.4, 24], [-28, 22.4], [-12, 22.4], [-10, 25], [-10, 31], [-11.4, 31], [-11.4, 25.6], [-12.6, 23.8], [-27.6, 23.8], [-33.4, 25.6]].map(([x, y]) => [x, y])] },
      },
    ],
    screws: [...screws('board_cover', 'board_cover', COVER, 3.4, 2.48, { under: 0.7, post: false }), ...screws('board', 'board', [[-13, 57.2]], 2.8, top, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 3.4, 2.36, { under: 0.7, post: false })],
    lid: { plain: true, films: [[8, 46, 28, 34, 2], [0, -16, 52, 54, 3], [0, -67, 58, 15, 2]], leads: [], hooks: [] },
    screen: {
      z: 2.5, foil: 'graphite_sheet', sheet: box(-33, -58, 33, 79), driver: { x: 23.4, y: 26.6, w: 13, h: 10 }, driverChips: [[-3, 0, 5, 4], [3.4, 1, 3, 2.2]], hooks: [], pads: [[34, 13], [34, -9], [-34, -15], [-34, 21]], sensor: { x: 6, y: 77.4 },
      films: [['sticker_black', box(-14, -40, 14, -24)], ['phone_copper', box(-10, 36, 8, 58)]],
    },
    order: {
      parts: {
        board_cover: { under: lid }, port_cable: { under: [...loose, 'battery'], bond: ['tape', 1] }, antenna_cable: { under: loose, bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: lid },
        vibration_motor: { under: foot, bond: ['tape', 1] }, port: { under: foot }, rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: [...open, 'rear_camera'] }, buttons_right: { under: open, bond: ['tape', 1] }, buttons_left: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { screen: open, port: open, port_low: foot, aerial_1: open, aerial_2: open, aerial_low1: foot, aerial_low2: foot, battery: open, flash: open, buttons_right: open, buttons_left: open, front_camera: open, camera_main: open, camera_tele: open, camera_wide: open },
    },
    simReader: { x: 16, y: -68, w: 14.4, h: 13.6, a: -90, low: true, z: -0.45 },
  },

  board: { // one board; its left side steps round the three cameras, a notch at the bottom lets the screen cable up
    seed: 140, z: [top, LOW], colour: 'black',
    outline: [[-34, 19], [17, 19], [17, 22], [29.8, 22], [29.8, 19], [34.2, 19], [34.2, 74.6], [31.8, 77], [16.4, 77], [16.4, 67.8], [-5.8, 67.8], [-5.8, 61], [-16.4, 61], [-16.4, 45.2], [-19, 45.2], [-19, 33.4], [-34, 33.4]],
    openings: [],
    holes: [...COVER.slice(1), [-13, 57.2]].map(([x, y]) => ({ x, y, r: 0.85 })),
    sockets: [
      { joint: 'port', x: -18, y: 28.2, n: 62 }, { joint: 'battery', x: 13.6, y: 23.4, n: 8, W: 2.6, pitch: 0.5 }, { joint: 'screen', x: 23.4, y: 25.2, n: 56 }, { joint: 'flash', x: -9.4, y: 29.2, n: 10 }, { joint: 'buttons_right', x: -32, y: 28.2, n: 8, W: 1.8 }, { joint: 'buttons_left', x: 32, y: 47.6, n: 8, W: 1.8 },
      { joint: 'front_camera', x: 2, y: 62.8, n: 20 }, { joint: 'camera_tele', x: -3.2, y: 63.4, n: 18, a: 90 }, { joint: 'camera_main', x: -13.2, y: 51, n: 22, a: 90 }, { joint: 'camera_wide', x: -15.7, y: 38.4, n: 16, a: 90 },
      { joint: 'aerial_1', ...coax, x: 31.8, y: 33, tail: -30 }, { joint: 'aerial_2', ...coax, x: 31.8, y: 37.6, tail: -30 },
    ],
    faces: {
      front: {
        density: 0.8,
        chips: [
          { ...chip('power', -2.4, 45, 5.6, 5.6, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 5.6, 45, 5, 5, 'PMX65Q'), chip('codec', -2.6, 37.6, 4, 4, 'DSP843'), chip('charge2', 5, 36.6, 4.6, 4.6, 'SCP77 2003'), chip('gate', -2, 53, 3, 3, 'PM946', 0.5), chip('gate2', 4.6, 53, 3, 3, 'PM616', 0.5),
          chip('front_end1', 20, 52.4, 7, 7, 'FEM8245', 0.8), chip('front_end2', 20, 60.8, 4, 4, 'FEM5844'), chip('front_end3', 20.6, 37, 6.4, 6, 'FEM8245', 0.8), chip('radio_gate', 27.4, 57.6, 2, 2.6, 'PM946', 0.6), chip('radio_gate2', 27.4, 62, 2, 2.6, 'PM616', 0.6),
          chip('line1', 9.8, 29.4, 3, 2.4, 'PM616', 0.5), chip('line2', 5.6, 29, 2.2, 2.6, 'PM946', 0.5), chip('line3', 1.4, 29, 2.6, 2.2, 'PM946', 0.5), chip('sound_amp', 22, 72.6, 3, 2.6, 'AMP537', 0.5), chip('wifi_gate', 27, 70.4, 2.4, 2.4, 'PM616', 0.6), chip('low0', 0, 22, 3, 2.4, 'PM946', 0.5), chip('low1', -6.4, 22.4, 2.4, 2.4, 'PM616', 0.5), chip('motion', 5.6, 22.4, 2.6, 3, '6AXIS', 0.6),
          tin('mic', -9, 41.4, 3, 3.8, 0.9), gold('spring0', 20.6, 75.4, 2.4, 1.2), gold('spring1', 27, 75.2, 2.2, 1.4), gold('spring2', 32.6, 58, 1.2, 2.4), gold('spring3', 32.6, 66, 1.2, 2.4), gold('spring4', 8.4, 66, 1.4, 1.6, 0.8), gold('spring5', 12.6, 66, 1.4, 1.6, 0.8), tin('clip0', 27.6, 31.6, 1.8, 1.8, 0.9), tin('clip1', -25.4, 21, 1.8, 1.4, 0.9), tin('clip2', -13, 21, 2.6, 1.4, 0.5), gold('pay0', 13.4, 27.2, 1.4, 1, 0.8), gold('pay1', 16, 27.2, 1, 1.4, 0.8), gold('test0', -9.6, 25.6, 1, 1, 0.3), gold('test1', -8.8, 47.4, 1, 1, 0.3), gold('test2', 28, 40, 1, 1, 0.3), gold('test3', 14.8, 64.8, 1, 1, 0.3),
        ],
        coils: [{ x: 11.6, y: 64.2, w: 1.4, h: 1.8 }, { x: 17.8, y: 30, w: 1.8, h: 1.4 }, { x: 21.2, y: 30.4, w: 1.4, h: 1.8 }, { x: -9.8, y: 35, w: 1.8, h: 1.4 }],
        cans: [
          can({ id: 'supply', t: 1.05, pits: [[-7, 10], [6.6, 9], [6.4, -11]], films: [['phone_copper', box(-5, 42, 0.4, 48)], ['graphite_sheet', box(1.6, 40.6, 8.8, 49)]] }, [[-6.6, 32.6], [9.8, 32.6], [9.8, 57.4], [-4.6, 57.4], [-6.6, 55.4]]),
          can({ id: 'radio', t: 1.05, pits: [[-4.4, 7.6], [4.4, -8.4], [-4.4, -4]], films: [['strip_white', box(17, 59.4, 20, 61.6)]] }, [[14.2, 44.4], [25.8, 44.4], [25.8, 62], [23.8, 64], [14.2, 64]]), can({ id: 'radio2', t: 1.05, pits: [[-4, 2.4], [4, -2.4]] }, [[16, 33], [25.4, 33], [25.4, 40.6], [24, 42], [16, 42]]),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage and radio under two big shields
        density: 0.78,
        chips: [
          chip('processor', 3, 49.4, 13.4, 13.4, 'QUORK SD65G', 0.5), { ...chip('ram', 3, 49.4, 12.8, 12.8, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 2.6, y: 34.6, w: 13, h: 11.5, t: 0.95 }, { ...chip('charge', -22, 26.4, 4.6, 4.6, 'SCP77 2003'), slot: 'charge_chip' }, chip('modem', 21.4, 52.4, 9.6, 9.6, 'QUORK SD60M'), chip('transceiver', 21.6, 38.8, 9, 7.4, 'TRX735'), chip('transceiver2', 21.4, 30.6, 5, 5, 'TRX546'), chip('wifi', 20.6, 62, 6.6, 6, 'MGW1232'),
          chip('nfc', -28, 26.4, 4.6, 4.2, 'NFC210'), chip('sound', -15.6, 26.4, 3.8, 4.4, 'DSP843'), chip('sound_amp', -10, 31.4, 2.6, 2.4, 'AMP537', 0.5), chip('secure', -10, 40, 2.8, 3, 'STC1A3', 0.6), chip('rf1', 30.8, 39, 3, 4, 'FEM5844'), chip('rf2', 30.8, 54, 3, 4, 'FEM5844'), chip('camera_power', -9.6, 52.6, 3.2, 3.2, 'DPS657'), chip('top_gate', 24, 73.6, 3.4, 2.6, 'PM946'), chip('low_gate', 0, 22.4, 2.6, 3, 'PM616'),
        ],
        coils: [{ x: -9.8, y: 35.6, w: 1.8, h: 1.6 }, { x: -9.8, y: 46.6, w: 1.8, h: 1.6 }, { x: 13, y: 33.6, w: 1.8, h: 2.2 }, { x: 13, y: 47, w: 1.8, h: 2.2 }, { x: -24.6, y: 21.4, w: 2, h: 1.6 }, { x: 9, y: 61.6, w: 1.6, h: 2 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-7.8, 13.6], [7.8, -13.8]], films: [['phone_copper', box(-4, 43, 10, 56)], ['sticker_black', box(-3, 29.6, 8.2, 39.6)]] }, [[-6.6, 27.2], [11.2, 27.2], [11.2, 57.6], [-5, 57.6], [-6.6, 56]], true),
          can({ id: 'modem', t: 1.35, pits: [[5, 16], [-5, -16]], films: [['phone_copper', box(16.4, 35.4, 26.4, 57)]] }, [[15.4, 27], [27.8, 27], [27.8, 65.8], [15.4, 65.8]], true), can({ id: 'charging', t: 1.2, pits: [[-8.4, 0], [8.4, 0]] }, box(-31, 23.4, -12.4, 29.6), true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[11, 27, 2, 1], [19, 29, 3, 1], [-22, 22.4, 3, 1]], short: { side: 'front', x: 8, y: 29 }, scrape: [-22, 23, 30, 2],
  },
};
