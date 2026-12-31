// Motormoth Flourish 27 (names.companies.motormoth.devices.flourish27): the big top phone of late 2026. The back rises over its whole width into a glossy ribbed top with a brushed
// band; three lenses in a row, the folded zoom below, a ring-shaped lamp beside it that belongs to the back and has its own cable. Inside like flourish.js, only thicker: dark cover with
// the coil and a heat sheet, a very big thin battery, one board at the bottom, fifteen screws. Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the
// back). Millimetres. The outside was measured in review photos; the inside follows a written teardown report and the phone before it.
import { can } from './milkyway22.js';
import { spec as base } from './flourish.js';
import { screws } from './milkyway21.js';
const I = base.inside, top = 0.65, LOW = -0.1, PORT = 0.05, U = -1.92, LX = -23.4, RX = -1.3, AX = 20.8, UP = 66.2, DOWN = 45.4;
const COVER = [[30.6, 75.6], [-9.4, 73.4], [-8, 57], [32, 58.8], [9.4, 35.4], [32.4, 31.2], [-32.2, 34.6]], FOOT = [[-11.8, -67.6], [-8.4, -72], [8.4, -72], [1.2, -60], [14.2, -60], [31.6, -72.4]], EARS = [[-32.6, -64.4], [-32.7, -72.2]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], tight = (o, r = 0.3) => o.map((p) => [p[0], p[1], r]);
const gold = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const spring = (id, x, y) => [tin(id, x, y, 1.3, 2.2, 0.7), gold(`${id}_tip`, x, y + 0.5, 0.6, 0.7, 1.1)]; // small steel clip with a gold tip
const open = ['back_glass', 'coil'], foot = ['back_glass', 'lower_cover'], loose = [...open, 'lower_cover'], floor = [...loose, 'battery'], coax = { n: 6, W: 2, coax: true };
const rise = (x, y) => [[x, y - 3.6, U], [x, y - 2.4, U + 0.08], [x, y - 1.7, U + 0.4], [x, y - 1.3, U + 0.9], [x, y - 1, 0.4], [x, y - 0.5, 1.2], [x, y + 0.2, 1.45]]; // end of a cable that climbs onto the main board

export const spec = {
  ...base, id: 'flourish27',
  size: { w: 77, h: 162, d: 7.99 }, corner: { r: 8.4, ramp: 0.2 }, glassIn: 3.2, frame: { ...base.frame, lip: 3.3, shelf: 2.7 }, front: { ...base.front, cut: { ...base.front.cut, x: 0, y: 75.3 } },
  back: { material: 'phone_flourish27_back', curve: 3, hump: [22, 35.4, 3] }, screenMaterial: 'phone_flourish27_screen', batteryMaterial: 'phone_flourish27_battery', boardMaterial: 'phone_flourish27_board',
  camera: { // no housing of its own: the lenses stand in the raised back; the lamp is a bright ring round a dark window
    bare: true, x: 0, y: 55.8, w: 70, h: 44, r: 6, high: 3, material: 'phone_bump_glass', ringMaterial: 'lens_ring',
    pills: [[AX, DOWN - 55.8, 13.6, 13.6, 6.8, 'lens_ring_dark', 0.3], [AX + 1e-3, DOWN - 55.8, 12.8, 12.8, 6.4, 'flash_lens', 0.36], [AX + 2e-3, DOWN - 55.8, 9, 9, 4.5, 'sensor_window', 0.42], [AX + 0.6, DOWN - 53.4, 1.6, 1.6, 0.8, 'lens_glass', 0.45]],
    lenses: [{ name: 'main', x: LX, y: UP - 55.8, r: 8.2, rise: 1.3, eye: 5.2 }, { name: 'ultrawide', x: RX, y: UP - 55.8, r: 8.2, rise: 1.3, eye: 4 }, { name: 'action', x: AX, y: UP - 55.8, r: 8.2, rise: 1.3, eye: 3.4 }, { name: 'tele', x: LX + 0.8, y: DOWN - 55.8, r: 8.2, rise: 1.3, window: [8.4, 8.4] }],
    extras: { flash: { x: AX - 2, y: DOWN - 55.8, r: 0.8, flat: true }, mic: { x: -8, y: DOWN - 55.8, r: 0.4, flat: true } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 36.5, len: 19.4, w: 1.7 }, { name: 'button_power', side: 'right', y: 13.8, len: 10.4, w: 1.7 }, { name: 'button_helper', side: 'left', y: 45, len: 10, w: 1.7 }],
    sim: { ...base.sides.sim, w: 1.8, z: 0, lift: 0.6 }, bands: { top: [-21.5, 18], left: [-55, 33], bottom: [-8, 8], right: [-33, 55] },
  },
  variants: [[12, 256], [12, 512], [16, 512]].map(([r, gb], i) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: `RIMECO LP5X ${r}GB` }, storage: { print: i ? 'RIMECO NV-512G' : 'STASHA NV-256G' }, priceTimes: 1 + i * 0.1 })),
  colours: { smoke: { back: '#3b3936', bump: '#3b3936', metal: '#4a4743', band: '#383633', swap: { lens_ring: ['lens_ring', '#8d8984'] } }, olive: { back: '#4c4e33', bump: '#4c4e33', metal: '#66684a', band: '#55573d', swap: { phone_flourish27_back: ['phone_flourish27_back_two', '#4c4e33'], lens_ring: ['lens_ring', '#b9b58c'] } } },

  inside: {
    ...I, z: { plate: [-2.35, -2.1], top: 2.35 },
    plateHoles: [[0, 75.3, 6.4, 5.2], [-20, -30, 14, 4.4], [8.6, -61.6, 2.8, 4], [14.6, 77, 9, 2]], ribs: [[0, 27.2, 65, 0.4, 0.8], [0, -58.2, 63, 0.4, 1.4]],
    floor: [ // copper heat plate, two shaped glue pads of the battery, foam blocks round the cameras and the board
      ['stiffener_steel', box(-30.6, 60.4, -15.4, 74.8)], ['foil_slate', box(-27.6, 40.4, -4, 50.8)], ['phone_copper', tight(box(6, 38, 27, 56), 0.8)], ['foam_tape', box(9, 57.8, 27, 60.4)], ['foam_tape', tight(box(-11.6, 54.4, -9, 60.4))], ['foam_tape', tight(box(28.8, 44, 31.6, 54))], ['strip_white', box(0.6, 40.6, 4.6, 46)],
      ['phone_copper', tight(box(-21, -54, 3.6, 25), 0.8)],
      ['phone_adhesive', box(-32, -55, -27.4, 25)], ['phone_adhesive', tight([[32, 25], [15.6, 25], [15.6, 12], [5, -8], [5, -55], [32, -55]], 0.5)],
      ['stiffener_steel', box(-25.8, -68.4, -16.4, -59.8)], ['foam_tape', box(-27, -74, -14.4, -70.4)], ['foam_tape', box(-5, -74.8, 5, -71)],
    ],
    coil: {
      x: 0, y: -12, r: 26.4, bracket: { // cover with a window for the big camera, one for the wide one and a long one for the folded zoom and the lamp board; coil sheet with a white label
        ...I.coil.bracket, z: 2.04, sheetZ: 2.8, plates: [[[-34.4, 28], [34.4, 28], [34.4, 74.6], [31.4, 77.6], [-32.6, 77.6], [-34.4, 75.8]]],
        cuts: [[LX, UP, 18.6, 17.6], [RX, UP, 11.2, 10.6], [AX, UP, 10, 9.4], [-15.6, 46.2, 27.6, 15], [11, 45, 9, 5], [-3.4, 33, 5.6, 3]],
        films: [[[17.4, 38], [31, 38], [31, 56.4], [17.4, 56.4]]],
        labels: [
          ['strip_white', box(20.4, 72.6, 27.4, 76)], ['foil_slate', box(-31, 30.4, -26.8, 33.4)], ['stiffener_steel', box(6.6, 74, 18, 76)], ['stiffener_steel', tight([[-33.4, 58], [-32.4, 58], [-32.4, 70], [-33.4, 70]])], ['stiffener_steel', box(7, 63, 13.4, 65.4)],
          ['port_insert', box(-5.4, 57.6, 1, 60)], ['port_insert', box(-24, 30.4, -17, 35)], ['port_insert', box(27.4, 62.4, 32.4, 69)], ['sticker_black', box(12, 30, 26, 35)],
        ],
        sheet: [[-32.4, -39], [-32.4, -47], [-23, -47], [-23, -56], [14, -56], [14, -47], [32.4, -47], [32.4, 24.4], [30.6, 25.2], [30.6, 27.6], [-29, 27.6], [-29, 25.2], [-32.4, 24.4]], paper: box(-5.6, -14, 5.6, -10), paperMaterial: 'strip_white', rings: [[0, -12, 27, 0.9], [0, -12, 11, 0.8]],
      },
    },
    lid: { plain: true, films: [[15, 0, 40, 130, 2], [-20, -28, 24, 90, 2]], leads: [], hooks: [], boxes: [['strip_white', -20, -61, 6, 6, 2.88, 2.94, 0.4], ['foam_tape', 21, 47, 14, 15, 2.5, 2.96, 0.8]] },
    battery: {
      ...I.battery, foil: false, outline: box(-34.3, -58, 34.3, 27), z: [-1.82, 2.4], guard: [0, 27, 0, 48], sheets: [['tape_yellow', box(-24, 18.4, 23, 22), 0], ['sticker_black', box(-24, 22.2, 23, 26), 0], ['tape_yellow', box(-33.8, -57.4, 33.8, -53), 0]],
    },
    cameras: [
      { name: 'main', x: LX, y: UP, w: 17.6, h: 16.4, z: [-1.95, 2.5], comb: 0, lensR: 6.6 }, { name: 'ultrawide', x: RX, y: UP, w: 10.2, h: 9.6, z: [-1.6, 2.4], comb: 0, lensR: 4 }, { name: 'action', x: AX, y: UP, w: 9, h: 8.4, z: [-1.5, 2.4], comb: 0, lensR: 3.4 }, { name: 'tele', x: -15.6, y: DOWN, w: 26, h: 12.6, z: [-1.95, 2.5], comb: 0, face: 'sticker_black', fold: [-7, 0, 10, 10] },
    ],
    frontCamera: { x: 0, y: 75.3, w: 7.4, h: 5.2, z: [-1.85], modules: [{ name: 'camera', x: 0, y: 75.3, w: 6.2, h: 4.7, z: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: box(9.2, 71.8, 27.6, 77), z: [0.5, 1.9], mouth: [14.6, 78.2, 9, 0.7], deep: [[18.4, 74.3, 17, 4, -1.9]], contacts: [], window: [18.4, 74.4, 13, 3.4], windowMaterial: 'nickel_can', boxes: [['shield_can', 18.4, 74.4, 6, 1.4, 1.91, 1.94, 0.6], ['flex_amber', 10.6, 73, 1.8, 1.8, 1.86, 1.93]], aerials: { boxes: [], rings: [], polys: [] } },
      { slot: 'loudspeaker', outline: [[-34.6, -72.4, 3], [-31.4, -77, 3], [-14.4, -77, 1], [-14.4, -58.6, 1], [-34.6, -58.6, 1]], z: [0.9, 1.7], mouth: [-21, -77.8, 13, 1], window: [-23, -67.2, 13, 13], windowMaterial: 'nickel_can', deep: [[-23.2, -67, 16.6, 14, -1.9]], contacts: [], boxes: [['shield_can', -23, -67.2, 1.7, 6, 1.75, 1.78, 0.8], ['tape_red', -16.4, -75, 3, 2.6, 1.6, 1.72], ['flex_amber', -15.4, -61.8, 1.6, 2.6, 1.6, 1.74]], aerials: { boxes: [], rings: [], polys: [] } },
    ],
    motor: { print: 'M50', x: 31.8, y: 68, w: 5.6, h: 8, z: [-1.95, 0.9], face: 0.7 },
    portFlex: { // one long board: port and a steel can on the left, a neck, the card reader on the right
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [{ joint: 'port_low', x: -4.2, y: -61, n: 38, z: PORT }, { joint: 'finger', x: 15.4, y: -62, n: 10, a: 90, z: PORT }, { joint: 'aerial_low1', ...coax, x: 30.6, y: -61.4, z: PORT, tail: 30 }],
      board: {
        seed: 207, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-13.6, -76.6], [30, -76.6], [34.4, -72.4], [34.4, -58.4], [12.6, -58.4], [12.6, -66.6], [2.8, -66.6], [2.8, -58.4], [-9.6, -58.4], [-9.6, -65.6], [-13.6, -65.6]], holes: FOOT.map(([x, y]) => ({ x, y, r: 0.75 })),
        faces: { front: { density: 0.85, keep: [[-5.4, -78, 5.4, -70.6]], chips: [
          chip('port_guard', -5.6, -66, 3, 3, 'SCP77 2003', 0.6), chip('port_switch', -1.4, -66.4, 2.2, 2.2, 'PM946', 0.5), tin('pressure', 0.4, -63.6, 2.6, 2.4, 1), { id: 'pressure_hole', x: 0.4, y: -63.6, w: 0.5, h: 0.5, t: 1.04, finish: 'port_insert', dot: false }, tin('mic', -11.6, -74.4, 2.8, 2.6, 1), { id: 'mic_hole', x: -11.6, y: -74.4, w: 0.5, h: 0.5, t: 1.04, finish: 'port_insert', dot: false },
          ...spring('clip0', -12.4, -70.6), ...spring('clip1', 11.4, -74.6), ...spring('clip2', 33, -65), chip('tuner', 27.6, -70, 2.4, 2.4, 'DPS657', 0.6), chip('reader_guard', 18.6, -66, 2.6, 3.2, 'PM946', 0.6), chip('amp', 23.4, -65.4, 2.8, 2.8, 'AMP537', 0.5), chip('line', 8.6, -68.4, 1.8, 1.6, 'PM616', 0.5), { id: 'code', x: 21, y: -73.4, w: 3.2, h: 3.2, t: 0.3, finish: 'foil_slate', dot: false }, gold('test0', 25.6, -60.6, 1.2, 1.2, 0.3), gold('test1', 20.4, -60.6, 1.2, 1.2, 0.3),
        ], coils: [{ x: 14.4, y: -72, w: 1.4, h: 1 }, { x: 28.6, y: -74.4, w: 1.4, h: 1 }], cans: [] } },
      },
    },
    side: { // tiny aerial board at the right edge
      sockets: [{ joint: 'aerial_1', ...coax, x: 32.4, y: 50.4, z: top }],
      board: {
        seed: 208, z: [top, LOW], edge: 'pcb_black', colour: 'black', outline: [[30.6, 42.6], [34.4, 42.6], [34.4, 56], [30.6, 56]], holes: [],
        faces: { front: { density: 0.7, chips: [tin('side_clip0', 32.4, 54, 1.4, 2.2, 0.7), gold('side_tip0', 32.4, 54.5, 0.7, 0.7, 0.9), tin('side_clip1', 32.4, 44.4, 1.4, 2.2, 0.7), gold('side_tip1', 32.4, 44.9, 0.7, 0.7, 0.9)], coils: [], cans: [] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 11, material: 'flex_black', pts: [...rise(8, 30).reverse(), [8, 22, U], [7.4, 17, U], [4.8, 11, U], [0.6, 3, U], [-2.6, -4, U], [-3.8, -10, U], [-4.2, -16, U], [-4.2, -40, U], [-4.2, -53.4, U], [-4.2, -55.2, U + 0.12], [-4.2, -56, -1.2], [-4.2, -56.4, -0.1], [-4.2, -57, 0.7], [-4.2, -57.7, 0.93]], marks: [[-4.2, -20, 7, 4, U + 0.05, 'MAIN \u25b2'], [-4.2, -46, 7, 4, U + 0.05, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[32.9, 47.4, 1.35], [33.6, 43, 1.2], [34.8, 38, 1], [35.2, 30, 0.8], [35.3, 20, 0.8], [35.3, 0, 0.8], [35.3, -40, 0.8], [35.3, -54, 0.8], [34.4, -56.8, 0.9], [33.2, -58.6, 0.95], [32, -60.2, 0.95]] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 7, to: 47, at: [13.8, 31, 42] }, { slot: 'buttons_left', side: 'right', from: 39, to: 51, at: [45] }],
    fingers: [[34.4, 4, 90], [34.4, -34, 90], [-33.8, 66, -90], [-33.8, 61, -90]],
    cables: [
      { joint: 'screen', w: 10.4, material: 'flex_black', pts: [[-20, -36, -2.5], [-20, -32.6, -2.48], [-20, -31, -2.28], [-20, -29.4, U - 0.02], [-20, -27, U], [-20, -10, U], [-19.4, -4, U], [-17.4, 2, U], [-14, 9, U], [-11.4, 15, U], [-10.6, 20, U], ...rise(-10.6, 30)] },
      { joint: 'finger', from: 'screen', w: 3, material: 'flex_black', pts: [[4, -61.6, -2.5], [6.6, -61.6, -2.5], [7.9, -61.6, -2.3], [8.7, -61.6, -1.5], [9.2, -61.6, -0.5], [10, -61.6, 0.3], [11.2, -61.6, 0.8], [12.6, -61.6, 0.93], [13.8, -61.6, 0.9]] },
      { joint: 'port', from: 'port_cable', w: 9, pts: [[8, 30.3, 1.45], [8, 30.9, 1.49]] }, { joint: 'port_low', from: 'port_cable', w: 9, pts: [[-4.2, -57.8, 0.93], [-4.2, -58.8, 0.9]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[32.8, 47.6, 1.35], [32.6, 48.6, 1.39]] }, { joint: 'aerial_low1', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[31.8, -60.4, 0.95], [31.3, -60.9, 0.87]] },
      ...[['battery', -22], ['battery_2', 20.6]].map(([joint, x], i) => ({ joint, ...(i && { from: 'battery' }), w: 4.4, material: 'flex_amber', pts: [[x, 24.8, 2.46], [x, 26.8, 2.42], [x, 28, 2.1], [x, 29.2, 1.65], [x, 30.6, 1.49]] })),
      { joint: 'flash', from: 'back_glass', w: 3.4, material: 'flex_black', pts: [[15.4, 45, 3.14], [13.8, 45, 3.1], [12.8, 45, 2.9], [12, 45, 2.4], [11.4, 45, 1.8], [10.6, 45, 1.49]] }, { joint: 'buttons_right', w: 1.8, pts: [[-34.6, 36, 0], [-34.2, 35.4, 0.9], [-33.6, 34.4, 1.46], [-33, 33.4, 1.49]] }, { joint: 'buttons_left', w: 1.8, pts: [[34.6, 38.6, 0], [34.2, 38.2, 0.9], [33.6, 37.6, 1.46], [33, 37, 1.49]] },
      { joint: 'front_camera', w: 3, material: 'flex_black', pts: [[6.9, 74.4, 0.2], [6.9, 72, 0.7], [6.9, 67, 1.1], [6.9, 62.4, 1.45], [6.9, 60.8, 1.49]] }, { joint: 'camera_wide', w: 4, material: 'flex_black', pts: [[RX, 61.6, 0], [RX, 61.2, 0.8], [RX, 60.6, 1.4], [RX, 59.8, 1.49]] }, { joint: 'camera_action', from: 'rear_camera', w: 3.4, material: 'flex_black', pts: [[AX, 62.2, 0], [AX, 61.7, 0.8], [AX, 60.9, 1.4], [AX, 60, 1.49]] },
      { joint: 'camera_main', w: 4, material: 'flex_black', pts: [[-15.2, 59.6, 0.3], [-14.4, 59.6, 0.8], [-13, 59.6, 1.45]] }, { joint: 'camera_tele', w: 3, material: 'flex_black', pts: [[-4.4, 50.4, 0.2], [-4.4, 51.2, 0.8], [-4.4, 52.2, 1.4], [-4.4, 53.2, 1.49]] },
    ],
    covers: [
      { slot: 'sensor_cover', z: 0.7, t: 0.5, material: 'pcb_black', outline: tight([[-12.4, 64], [-6.4, 64], [-6.4, 71.2], [-12.4, 71.2]], 0.7), windows: [], sheets: [['contact_gold', tight(box(-12, 67.2, -6.8, 70.8)), 1.2, 1.24], ['port_insert', tight(box(-10.8, 67.7, -8, 70.3)), 1.24, 1.54], ['cable_blue', tight(box(-10.5, 68.9, -8.3, 70), 0.2), 1.54, 1.58], ['strip_white', tight(box(-11.4, 64.6, -9.2, 66.6)), 1.2, 1.54]] },
      { ...I.covers.at(-1), z: 1.75, outline: [[-14, -76.8, 1], [30.6, -76.8, 2.4], [34.6, -72.4, 3], [34.6, -58.2, 1], [-9.8, -58.2, 1], [-9.8, -65.4, 0.6], [-14, -65.4, 0.8]] },
    ],
    screws: [...screws('coil', 'coil', COVER, 4, 2.19, { post: false }), ...screws('lower_cover', 'lower_cover', FOOT, 3.8, 2.06, { under: 0.7, post: false }), ...screws('loudspeaker', 'loudspeaker', EARS, 3.2, 1.71, { under: 0.7, post: false })],
    screen: { ...I.screen, z: 2.5, driver: { x: -20, y: -36.6, w: 13, h: 9 }, sheet: box(-33, -57, 33, 77.4), sensor: { x: -8, y: 77 } },
    order: {
      ...I.order, parts: { ...Object.fromEntries(Object.entries(I.order.parts).filter(([k]) => k !== 'port_board')), sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] }, radio_board: { under: [...open, 'antenna_cable'], bond: ['tape', 1] } },
      joints: { screen: open, finger: foot, port: open, port_low: foot, flash: [], aerial_1: open, aerial_low1: foot, battery: open, battery_2: open, buttons_right: open, buttons_left: open, front_camera: open, camera_main: open, camera_tele: open, camera_wide: open, camera_action: open },
    },
    simReader: { ...I.simReader, x: 23.6, y: -68 },
  },

  board: { // main board right of and below the cameras, laid out by us
    seed: 206, z: [top, LOW], colour: 'black',
    outline: [[-34, 28.6], [34, 28.6], [34, 41.8], [30, 41.8], [30, 56.8], [33.8, 56.8], [33.8, 60.8], [-12.4, 60.8], [-12.4, 53.4], [6.2, 53.4], [6.2, 38.4], [-34, 38.4]],
    openings: [], holes: COVER.slice(2).map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'screen', x: -10.6, y: 32.4, n: 36 }, { joint: 'port', x: 8, y: 32.2, n: 36 }, ...[['battery', -22], ['battery_2', 20.6]].map(([joint, x]) => ({ joint, x, y: 32.6, n: 8, W: 2.6, pitch: 0.5 })), { joint: 'buttons_right', x: -31.8, y: 31.6, n: 6, W: 1.6 }, { joint: 'buttons_left', x: 32, y: 35.4, n: 6, W: 1.6 }, { joint: 'flash', x: 8.4, y: 45, n: 8, a: 90 },
      { joint: 'front_camera', x: 6.9, y: 58.8, n: 12 }, { joint: 'camera_wide', x: RX, y: 57.8, n: 14 }, { joint: 'camera_action', x: AX, y: 58, n: 12 }, { joint: 'camera_main', x: -11, y: 59, n: 6, a: 90 }, { joint: 'camera_tele', x: -4.4, y: 55.2, n: 6 },
    ],
    faces: {
      front: {
        density: 0.8,
        chips: [
          { ...chip('power', 15.4, 50.4, 5.6, 5.6, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 24, 50.4, 5, 5, 'PMX65Q'), chip('codec', 14.6, 42.4, 4, 4, 'DSP843'), chip('charge2', 20.6, 42.4, 4.4, 4.4, 'SCP77 2003'), chip('charge3', 26, 42.4, 4, 4.4, 'WPR5936'), chip('front_amp', 14, 58.4, 4.4, 3, 'FEM8245'), chip('front_amp2', 26.8, 58.4, 3.6, 2.8, 'FEM5844'),
          chip('nfc', 2.4, 35.6, 3.2, 3.2, 'NFC210', 0.6), chip('left_gate', -26.4, 35.6, 2.6, 2.6, 'PM946', 0.5), chip('left_gate2', -4, 35.4, 2.4, 2.4, 'PM616', 0.5), chip('gate', 26.6, 34, 2.6, 2.6, 'DPS657', 0.5), chip('line', -8.6, 54.8, 1.8, 1.8, 'PM946', 0.5), gold('spring0', -16, 36, 2, 1.2), gold('spring1', 9.4, 49.6, 1.2, 2), gold('spring2', 29, 38.4, 1.2, 2), gold('spring3', 10.4, 59, 1.4, 2),
          ...[[-28.4, 30.4], [-16.4, 30], [-3, 30.4], [15.4, 30], [14.6, 36], [28.6, 30.4], [3, 55]].map(([x, y], i) => gold(`test${i}`, x, y, 1.1, 1.1, 0.3)),
        ],
        coils: [{ x: 9, y: 54.4, w: 1.6, h: 1.2 }, { x: 22.6, y: 36.4, w: 1.6, h: 1.2 }, { x: 9, y: 39.6, w: 1.6, h: 1.2 }],
        cans: [can({ id: 'supply', t: 1.3, pits: [[-8, 7.4], [8, 7.4], [8, -7.4], [-8, -7.4]], films: [['phone_copper', box(13, 47.6, 20, 54)], ['sticker_black', box(19, 39.8, 27.6, 45)]] }, [[11.4, 38], [29.2, 38], [29.2, 56], [11.4, 56]])],
      },
      inner: { // screen side: processor with the memory on it over the copper plate of the frame, storage beside it
        density: 0.78,
        chips: [
          chip('processor', 19.6, 47, 13, 13, 'QUORK SD8EE6', 0.45), { ...chip('ram', 19.6, 47, 12, 12, undefined, 0.5), slot: 'ram', lift: 0.45 }, { id: 'storage', slot: 'storage', x: 0.4, y: 33.6, w: 13, h: 9, t: 0.9 }, { ...chip('charge', 20.6, 33, 4.6, 4.6, 'SCP77 2003'), slot: 'charge_chip' }, chip('transceiver', 2, 57.2, 6, 6, 'TRX735'), chip('wifi', 9, 57.6, 4.6, 5, 'MGW1232'), chip('amp', 16.4, 58.4, 4.4, 3.6, 'FEM8245'), chip('amp2', 23.6, 58.4, 4.4, 3.6, 'FEM5844'),
          chip('sound', -26, 33.6, 3.8, 3.4, 'DSP843'), chip('sound_amp', -20.4, 33.4, 2.6, 2.4, 'AMP537', 0.5), chip('secure', -15.4, 33.4, 2.6, 2.6, 'STC1A3', 0.6), chip('camera_power', -4.4, 57.4, 2.6, 3, 'DPS657'), chip('motion', -9.8, 33.4, 2.6, 2.6, '6AXIS', 0.6), chip('gate', 8.6, 50, 2.4, 3, 'PM946', 0.5), chip('gate4', 27, 33, 2.4, 3, 'PM616', 0.5), chip('gate5', 14, 33, 2.4, 3, 'PM616', 0.5),
        ],
        coils: [{ x: 8.8, y: 45.4, w: 1.6, h: 1.8 }, { x: 8.8, y: 41.8, w: 1.6, h: 1.8 }, { x: 28.4, y: 58.6, w: 1.6, h: 1.4 }],
        cans: [can({ id: 'main', slot: 'board_shield', t: 1.3, pits: [[-7.4, 7.4], [7.4, 7.4], [7.4, -7.4], [-7.4, -7.4]], films: [['phone_copper', box(15, 42, 25, 52)]] }, [[11.2, 38.4], [28.6, 38.4], [28.6, 55.8], [11.2, 55.8]], true)],
      },
    },
    wet: 'battery', wetSpots: [[-26, 31, 2, 1], [3, 31, 2, 1], [29, 36, 1.4, 1]], short: { side: 'front', x: 24.6, y: 31 }, scrape: [-28, 32, 28, 2],
  },
};
