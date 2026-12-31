// Smallgrain 17 (names.companies.smallgrain.devices.smallgrain17): small flat phone; the camera island has the colour of the back and swells out of it, with four tall equal rings on a flat plate.
// Built on the Smallgrain 15. The board, the bottom half and the plugs were measured in the maker's straight see-through picture; the frame, the cover and the battery pocket in shop photos,
// flattened by their screw holes. New here: ear speaker as a big box in a gap of the board, a narrow bar over the aerial plugs, front camera plug on the hidden side, a very dense battery.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND). Millimetres.
import { can } from './milkyway22.js';
import { LETTERS } from './smallgrain12.js';
import { spec as base } from './smallgrain15.js';
import { screws } from './milkyway21.js';
const I = base.inside, U = -2, CX = -9.6, CY = 49.1, LX = -19.35, RX = 0.2, UP = 9.85, DOWN = -9.85, LAMP = CY + DOWN;
const COVER = [[-24.8, 70.5], [-11, 70.4], [5.9, 63.2], [24.9, 70.4], [-30.3, 55.7], [-6.9, 51.2], [-28.7, 36.3], [-6, 35], [13.5, 34.6]], BAR = [[30.6, 48.7], [28.2, 35]], FOOT = [[-6.1, -69.7], [6.6, -69.6], [-4, -58.4], [-29.8, -66]], EDGE = [[25.6, -58.2], [25.6, -69.9]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], r = (o, k) => o.map((q) => [q[0], q[1], k]), round = (x, y, R) => r(box(x - R, y - R, x + R, y + R), R * 0.98);
const eight = (x, y, R, c) => [[x - R + c, y - R], [x + R - c, y - R], [x + R, y - R + c], [x + R, y + R - c], [x + R - c, y + R], [x - R + c, y + R], [x - R, y + R - c], [x - R, y - R + c]]; // cut corners
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const glass = ['back_glass'], open = [...glass, 'middle_cover', 'coil'], foot = [...glass, 'sensor_cover', 'loudspeaker'], loose = [...open, 'sensor_cover', 'loudspeaker'], coax = { n: 6, W: 2, coax: true };
const wire = (material, pts, w = 0.72) => ({ slot: 'antenna_cable', w, round: true, material, pts }), climb = (x) => [[x, -52, U], [x, -54.2, -1.85], [x, -55.2, -0.9], [x, -55.6, 0.3], [x, -56, 1.05]]; // a tongue of the wide cable steps up between battery and small board
const MAIN = [[-31.6, 32.8], [-26, 32.8], [-26, 46], [-12.4, 46], [-12.4, 32.8], [32, 32.8], [32.2, 66.4], [26.4, 72.2], [19.4, 72.2], [19.4, 55.2], [7.5, 55.2], [7.5, 64.6], [-5.4, 64.6], [-5.4, 72.4], [-26.8, 72.4], [-32.2, 67], [-32.2, 47], [-31.6, 45]];

export const spec = {
  ...base, id: 'smallgrain17',
  size: { w: 71.8, h: 151.1, d: 8.06 },
  frame: { ...base.frame, material: 'phone_frame' },
  front: { ...base.front, cut: { ...base.front.cut, y: 68.8 } },
  back: { material: 'phone_smallgrain17_back', curve: 1.6 }, screenMaterial: 'phone_smallgrain17_screen', batteryMaterial: 'phone_smallgrain17_battery', boardMaterial: 'phone_smallgrain17_board',
  camera: { // soft foot in the colour of the back, flat plate of the same glass, four tall metal rings; the fourth holds the lamp and the sensors
    ...base.camera, x: CX, y: CY, w: 43.6, h: 44.4, r: 12, high: 1.4, soft: 0.9, foot: 1.1, ringMaterial: 'phone_plate', strokesZ: 0.67, strokes: LETTERS(CX, 0.4, 1),
    pills: [[CX, 0, 40.6, 40.8, 10.4, 'phone_bump_glass', 0.65], [RX, DOWN, 16.1, 16.1, 8.05, 'phone_plate', 2.12], [RX + 1e-3, DOWN, 14.6, 14.6, 7.3, 'sensor_window', 2.15], [RX, DOWN, 3.6, 3.6, 1.8, 'lens_ring', 2.17], [RX + 1e-3, DOWN, 3, 3, 1.5, 'flash_lens', 2.2], [RX, DOWN - 4.4, 1.1, 1.1, 0.55, 'speaker_mesh', 2.17], ...[[-1.6, 4], [1.6, 4], [-3.6, -2], [3.6, -2]].map(([x, y], i) => [RX + x + (i + 2) * 1e-3, DOWN + y, 2, 2, 1, 'lens_ring_dark', 2.17])],
    lenses: [{ name: 'main', x: LX, y: UP, r: 8.05, eye: 4.7, rise: 1.48 }, { name: 'tele', x: LX, y: DOWN, r: 8.05, eye: 3.9, rise: 1.48 }, { name: 'ultrawide', x: RX, y: UP, r: 8.05, eye: 2.9, rise: 1.48 }],
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 30.9, len: 20.8, w: 2 }, { name: 'button_power', side: 'right', y: 8.9, len: 10.9, w: 2 }], sim: { ...base.sides.sim, x: -17.2 },
    meshes: base.sides.meshes.map((m) => ({ ...m, x: { speaker_mesh_bottom: [10.4, 12.8, 15.2, 17.6, 20, 22.4], mic_mesh_bottom: [-8.6], speaker_mesh_top: [-7.6, -9.4, -11.2], mic_mesh_top: [17] }[m.name] ?? m.x })), bands: { top: [-14, 14], left: [-37, 47.4], bottom: [-6.6, 6.6], right: [-37, 47.4] },
  },
  colours: { black: { back: '#46484b', bump: '#46484b', metal: '#55575b', band: '#47494d' }, blue: { back: '#c9d9ea', bump: '#c9d9ea', metal: '#b4c6da', band: '#9fb0c3' }, green: { back: '#3f6257', bump: '#3f6257', metal: '#466b5f', band: '#365349' }, pink: { back: '#f0d9d8', bump: '#f0d9d8', metal: '#e3c5c4', band: '#cbafae' } },

  inside: {
    ...I, plateMaterial: 'phone_plate',
    plateHoles: [[0, 68.8, 7, 5.4], [-12, -62.4, 1.3, 14, 0.5], [13.2, 66, 9.6, 8.6]], ribs: [[-19, 32.2, 13, 0.4, 0.8], [6, -55.6, 8, 0.4, -1]],
    floor: [ // milled floor in the colour of the frame: dark pads under the cameras, steel pad under the processor, printed white frames, a big pale heat plate under the battery
      ['sticker_black', r(box(-27.6, 51.4, -10.8, 67.4), 0.8)], ['strip_white', r(box(-10.6, 54.8, -9.8, 65.6), 0.3)], ['sticker_black', r(box(-24.8, 41.4, -13.6, 45.2), 0.6)], ['strip_white', r(box(-23, 34.4, -15.4, 38.4), 0.5)], ...[[-21.6, 37], [-21.6, 35.6], [-19.2, 36.4], [-16.8, 37], [-16.8, 35.6]].map(([x, y]) => ['sticker_black', r(box(x - 0.6, y - 0.5, x + 0.6, y + 0.5), 0.1), 0.03]), ['tape_red', r(box(-12, 35.4, -7, 39.4), 0.3)],
      ['nickel_can', r(box(0.4, 42.4, 19.4, 54), 1.2)], ['stiffener_steel', r(box(1.6, 43.4, 18.2, 53), 0.9), 0.04], ...[[21.4, 43.2, 27.8, 49.2], [21.6, 51.4, 25.8, 54.8], [-4.8, 43.6, -0.4, 47.2]].flatMap(([a, b, c, d]) => [['strip_white', r(box(a, b, c, d), 0.1)], ['pcb_black', r(box(a + 0.25, b + 0.25, c - 0.25, d - 0.25), 0.1), 0.02]]),
      ['sticker_black', r(box(-6, 59.4, 7, 64.8), 0.6)], ['strip_white', r([[21.2, 57.4], [23.4, 58.2], [26.6, 59.4], [27.6, 62], [26.4, 64.6], [23.4, 65], [21.8, 66.4], [20.8, 65.8], [20.8, 58]], 0.3)], ['phone_copper', round(24.4, 61.8, 1.9), 0.03], ['strip_white', r(box(27.8, 53, 28.8, 57.2), 0.45)], ['cable_blue', round(-13.8, 70.4, 1.3)], ['tape_red', r(box(-6.4, 67.6, -4.6, 70.4), 0.4)],
      ['strip_white', r([[-31, 51], [-29.6, 52.4], [-29, 54.4], [-29, 57], [-31.4, 57]], 0.4)], ['contact_gold', r(box(-31.6, 58, -30.2, 59.6), 0.2)],
      ['foil_slate', r([[-30.4, -54], [-17.4, -54], [-17.4, -50.4], [-19.4, -49], [-19.4, -35], [-23.4, -26.6], [-23.4, 13], [-22, 17.8], [-15, 24], [-30.4, 24]], 0.4)], ['foil_slate', r([[24.4, -51.8], [25.6, -51.8], [25.6, -33.6], [26.4, -32.6], [30.4, -32.6], [30.4, 24], [23, 24], [22.4, 18], [22.4, -28.6], [20.6, -35], [20.6, -43], [24.4, -48.4]], 0.4)],
      ['nickel_can', r([[-18.4, -49.6], [-4.6, -49.8], [-3, -51.6], [3, -51.8], [4, -50.4], [5.6, -51.8], [11.4, -51.8], [12.4, -50.4], [13.6, -51.8], [18.8, -52], [19.4, -44], [21.6, -36], [21.8, -28], [21.8, 28], [-9.4, 28], [-13.6, 24], [-21.4, 17.4], [-22.8, 13], [-22.8, -26.6], [-18.8, -35]], 0.6), 0.1],
      ['foil_slate', r([[-17.4, -48.4], [18.2, -48.4], [18.2, -43.6], [20.6, -35.6], [20.8, 27], [-9, 27], [-20.6, 16.6], [-21.8, 12.6], [-21.8, -26.4], [-17.8, -34.8]], 0.6), 0.11], ['nickel_can', r([[-17.1, -48.1], [17.9, -48.1], [17.9, -43.4], [20.3, -35.4], [20.5, 26.7], [-8.8, 26.7], [-20.3, 16.4], [-21.5, 12.4], [-21.5, -26.3], [-17.5, -34.6]], 0.6), 0.13], // pressed line along its rim
      ['foil_slate', r(box(-12.7, -38, -11.7, 11), 0.2), 0.15], ['sticker_black', r(box(-9.4, -12.6, -2.4, -5.6), 0.2), 0.15], ...[[-8.2, -6.8], [-3.6, -6.8], [-8.2, -11.4]].flatMap(([x, y]) => [['nickel_can', r(box(x - 0.8, y - 0.8, x + 0.8, y + 0.8), 0.1), 0.17], ['sticker_black', r(box(x - 0.45, y - 0.45, x + 0.45, y + 0.45), 0.1), 0.19]]), ['nickel_can', r(box(-6.4, -11.6, -5.6, -7.2), 0.1), 0.17], ['nickel_can', r(box(-4.6, -11.8, -3, -9.2), 0.1), 0.17], ['sticker_black', r(box(-9.6, -14.6, -2, -13.8), 0.1), 0.15],
    ],
    coil: {
      x: -1, y: 4.5, r: 25.4, bracket: { // cover of the board: window per camera, a slit for the plug of the lamp, speckled foam pads, small steel plates; the coil sheet has a long tail down one side
        z: 2.16, sheetZ: 2.76, plateMaterial: 'port_insert', filmMaterial: 'graphite_sheet', springs: [[29.2, 57.4], [-15, 71]],
        plates: [[[-31.4, 31.6], [32, 31.6], [32.2, 66], [25.6, 72.4], [-26, 72.8], [-32, 67.6], [-32, 46.6], [-31.4, 45]]],
        cuts: [r(box(-28.6, 50.2, -9.8, 68.4), 0.8), r(box(-25.8, 33, -12.6, 46), 0.8), r([[-3.9, 54.8], [2.4, 54.8], [4.3, 56.8], [4.3, 63.2], [-3.9, 63.2]], 0.6), r(box(4.6, 39.2, 12.4, 42.8), 0.5)],
        films: [box(-11.4, 36.6, -8, 44.6), box(-4.4, 33.2, 11.6, 38.2), box(15.6, 33.4, 24, 37.2), box(-4.8, 49.6, 0.4, 52.8), [[7.4, 56], [10.6, 56], [10.6, 64.4], [17.2, 64.4], [17.2, 69.8], [7.4, 69.8]], box(12.6, 50.6, 15.6, 53.8)].map((o) => r(o, 0.4)),
        labels: [['sticker_black', r(box(11, 55.6, 17, 63.8), 0.4)], ['sticker_black', r(box(-4.4, 65.6, 4.4, 71.4), 0.8)], ['sticker_black', r([[0.6, 44.4], [23, 44.4], [23, 60], [18.4, 60], [18.4, 49.4], [0.6, 49.4]], 0.6)], ['stiffener_steel', r(box(-7.6, 45, -4.9, 47), 0.3)], ['stiffener_steel', r(box(17.4, 61.8, 20, 64), 0.3)], ['stiffener_steel', r(box(18.4, 68, 20.2, 69.8), 0.3)], ['stiffener_steel', r(box(25.4, 45, 26.8, 48.2), 0.3)], ['strip_white', r(box(12.8, 64.8, 16.6, 65.3), 0.2)]],
        patches: [[-29.2, 39.7, 2.6, 1.8], [27.4, 67, 1.6, 1.3], [25.6, 39.6, 1.8, 1.3], [25.6, 38, 1.8, 1.3]],
        sheet: [[-29.6, -57.6, 0.8], [-8, -57.6, 0.8], [-8, -42.4, 0.8], [5.6, -42, 0.8], [5.6, -22.8, 0.8], [17, -22.8, 8], [28.4, -14, 9], [29.4, 32.4, 0.8], [-29.6, 32.4, 0.8]], paper: box(-3.4, 2.2, 1.4, 7), paperMaterial: 'sticker_black', dots: [], rings: [[-1, 4.5, 25.8, 0.6], [-1, 4.5, 10, 0.5]],
      },
    },
    lid: { ...I.lid, films: [[1, 2, 54, 50, 3], [0, -40, 52, 26, 3], [0, -62, 50, 12, 2]], boxes: [['stiffener_steel', CX, CY, 41, 41.4, 2.92, 3.04, 10], ['sticker_black', -1, 4.5, 12, 12, 2.96, 3, 2], ['strip_white', -1, 4.5, 5, 5, 2.99, 3.03], ...[[-24, 22], [-24, 4], [-24, -14], [22, 22], [22, 4], [22, -14]].map(([x, y]) => ['sticker_black', x, y, 6, 6, 2.96, 3, 2.9])] },
    battery: {
      ...I.battery, outline: box(-31.8, -54.8, 31.4, 31.2), z: [-1.94, 2.6], guard: [0, 31.1, 0, 40],
      sheets: [ // groove between the two halves, black band and yellow tape over the electronics, an orange dotted pull strip on both sides with a dark tab in it, white pull marks
        ...[[-53, -45]].flatMap(([a, b]) => [['tape_black', r(box(-1.6, a, 1.4, b), 0.6), 0], ['foil_slate', r(box(-0.4, a + 0.6, 0, b - 0.6), 0.15), 1]]), ['sticker_black', box(-30.8, 26, 30.6, 30.6), 0],
        ...[-1, 1].flatMap((s) => { const m = (o) => (s > 0 ? o : o.map(([x, y]) => [-x, y]).reverse()); return [
          ['glue_dots_amber', r(m([[13.6, -45], [23, -45], [23, -48.6], [30.4, -50.4], [30.4, 25], [27, 25], [24.4, 21.6], [15.6, 17], [15.6, 7.4], [18, 4], [18, -18], [13.6, -22]]), 0.6), 1], ['sticker_black', r(m(box(23.4, -20, 28.6, 6)), 0.3), 2], ['flex_amber', r(m(box(23.8, -19.6, 28.2, 5.6)), 0.3), 3],
          ...[[25.8, -7], [25.6, 13.6], [20.4, -26]].flatMap(([x, y]) => [['strip_white', round(s * x, y, 1.3), 4], ['flex_amber', round(s * x, y, 1.05), 5]]), ...[[24.6, -29.4], [26, -35], [24.8, -40.6]].flatMap(([x, y]) => [['strip_white', r(m(box(x - 2.2, y - 2.2, x + 2.2, y + 2.2)), 0.4), 4], ['glue_dots_amber', r(m(box(x - 1.9, y - 1.9, x + 1.9, y + 1.9)), 0.3), 5]]),
        ]; }),
        ['tape_yellow', r(box(-14, 24.6, 13.6, 28.8), 0.8), 2], ['flex_amber', r(box(-14, 28, -10.4, 30.4), 0.3), 3], ['flex_amber', r(box(10.4, 28, 13.6, 30.4), 0.3), 3],
      ],
    },
    cameras: [
      { name: 'main', x: LX, y: 59.1, w: 17.4, h: 16.8, z: [-1.8, 2.1], comb: 0, face: 'shield_can', lensR: 6.6 }, { name: 'tele', x: LX, y: LAMP, w: 12.2, h: 12.2, z: [-1.7, 1.9], comb: 0, face: 'shield_can', lensR: 5.4 }, { name: 'ultrawide', x: RX, y: 59, w: 7.6, h: 7.8, z: [-2.1, -0.72], comb: 0, face: 'port_insert', lensR: 3.6 },
    ],
    frontCamera: { ...I.frontCamera, y: 68.8, modules: [{ name: 'camera', x: 0, y: 68.8, w: 6, h: 5.8, z: 1.5 }] },
    speakers: [
      { ...I.speakers[0], outline: r(box(7.9, 56, 18.6, 70.8), 0.8), z: [0.6, 2], mouth: [10.8, 71.6, 4.8, 0.7], deep: [[13.2, 64.6, 9.4, 11, -1.8]], window: [13.2, 63, 7.6, 9], boxes: [['tape_yellow', 13.2, 63.6, 10, 13.4, 1.98, 2.03], ['tape_red', 13, 63.6, 8.2, 10.8, 2.02, 2.08], ['flex_amber', 14.8, 56.3, 2.6, 1.2, 1.98, 2.06]] }, // big steel box with a red film and a yellow rim
      { // black housing over the whole bottom: a steel plate over the loudspeaker, aerial lines running lengthwise over the small board
        ...I.speakers[1], outline: [[-32.6, -69], [-29.2, -72.4], [28, -72.4], [32, -69], [32.4, -57], [31, -55.4], [-32.6, -55.4]], mouth: [-17, -72.7, 14, 1], window: [-20.2, -63.4, 11, 7], deep: [[-20.2, -63, 14.4, 11, -1.95]], label: [-8.6, -62.4, 3.4, 3.4],
        boxes: [['stiffener_steel', -20, -63.4, 15, 10.6, 2.2, 2.3], ...[[9.4, -57.2, 23, 0.6], [11.4, -65.4, 22, 0.6], [11.4, -67.2, 22, 0.6], [-1.4, -61.4, 0.6, 6.4], [22.8, -61, 0.6, 5.6], [9.6, -61, 0.5, 5.6]].map(([x, y, w, h]) => ['stiffener_steel', x, y, w, h, 2.2, 2.29]), ...[[1, -60], [6, -60], [1, -63], [6, -63], [13, -59], [19, -59], [13, -63.4], [19, -63.4]].map(([x, y]) => ['strip_white', x, y, 0.8, 0.8, 2.2, 2.26])],
        aerials: { boxes: [[14, -71.4, 14, 0.8], [-18, -71.4, 12, 0.8]], rings: [], polys: [] },
      },
    ],
    motor: { ...I.motor, x: 28.2, y: -64, w: 7, h: 7.4 },
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'port_low', x: 3.6, y: -63.6, n: 50, z: 0.05 }, { joint: 'link_low', x: 16.2, y: -60.6, n: 60, z: 0.05 }, { joint: 'screen', x: -8.2, y: -64.9, n: 32, a: 90, z: 0.05 }, { joint: 'finger', x: -8.2, y: -58.3, n: 10, a: 90, z: 0.05 }, { joint: 'aerial_low', ...coax, x: 16.4, y: -69.2, z: 0.05, tail: 90 }],
      board: {
        ...I.portFlex.board, seed: 178, outline: [[-10.4, -72.2], [27.4, -72.2], [27.4, -68.2], [23.8, -67.6], [23.8, -60.4], [31.8, -60.4], [31.8, -56.5], [-10.4, -56.5]], holes: [...FOOT.slice(0, 3), ...EDGE].map(([x, y]) => ({ x, y, r: 0.85 })),
        faces: { front: { density: 0.8, keep: [[-4.9, -73.6, 4.9, -68.2]], chips: [chip('fuse', 20.9, -64.4, 3.4, 2.2, 'AMP537', 0.7), chip('charge_gate', -3.8, -61.6, 2.4, 2.6, 'PM946', 0.7), chip('charge_gate2', -3.8, -64.8, 2.4, 2.8, 'PM946', 0.7), chip('switch', 2, -67.1, 2, 1.6, 'PM616', 0.5), chip('switch2', 8.2, -66.8, 2.8, 1.8, 'DPS657', 0.6), tin('mic', 10.4, -70.4, 3, 2, 0.9), chip('guard', 13.2, -68.4, 1.2, 1.8, 'PM616', 0.5), chip('gate', 12, -65, 1.6, 1.2, 'PM946', 0.45), gold('spring0', 29, -58.4, 1.2, 2), gold('spring1', 30.8, -58.4, 1, 2), gold('spring2', 13.6, -71.4, 2, 1), gold('spring3', -9.6, -70.8, 1, 1.6)], coils: [{ x: 12.6, y: -63.4, w: 1.2, h: 0.9 }, { x: 19.6, y: -68.6, w: 1.2, h: 0.9 }], cans: [] } },
      },
    },
    leads: [ // one wide cable under the battery; two tongues at each end, one of the upper ones goes under the board
      { slot: 'port_cable', w: 21, pts: [[14.6, 22, U - 0.03], [14, 12, U - 0.03], [12.4, -4, U - 0.03], [11, -20, U - 0.03], [10.2, -34, U - 0.03], [10, -46, U - 0.03]], marks: [] },
      { slot: 'port_cable', w: 9.4, pts: [[20.5, 33.6, 1.55], [20.5, 33, 1.45], [20.5, 32.5, 0.8], [20.5, 32.2, -0.4], [20.5, 31.9, -1.5], [20.5, 30, U], [20.4, 26, U], [19.8, 20, U]], marks: [] }, { slot: 'port_cable', w: 9.4, pts: [[9.6, 31, U], [9.6, 26, U], [9.4, 20, U]], marks: [] },
      { slot: 'port_cable', w: 10, pts: [[5.4, -40, U], [4.6, -45, U], [3.7, -49.6, U], ...climb(3.6), [3.6, -57, 1.4], [3.6, -58.4, 1.45], [3.6, -59.6, 1.42]], marks: [] }, { slot: 'port_cable', w: 10.6, pts: [[15, -40, U], [15.6, -45, U], [16.1, -49.6, U], ...climb(16.2), [16.2, -57, 1.35]], marks: [] },
      wire('cable_blue', [[30.5, 43.8, 1.5], [30.6, 42, 1.1], [31.2, 38, 0.95], [32, 34, 0.9], [32.4, 30, 0.6], [32.4, 22, 0.4], [32.4, -44, 0.4], [32.4, -50, 0.5], [32, -53.4, 0.7], [31, -56.4, 0.9], [29.6, -59.6, 0.95], [27, -61.8, 0.95], [23, -62.5, 0.9], [18.6, -62.6, 0.9], [16.9, -63.6, 0.9], [16.4, -66.4, 0.88]], 0.5),
      wire('flex_black', [[29, 41.4, 1.45], [29.7, 39, 1.55], [30.7, 36.4, 1.6], [31.6, 33.4, 1.5], [32.2, 30.4, 1.45], [32.4, 26, 1.4], [32.4, 20, 1.3], [32.4, -44, 1.3], [32.3, -48.6, 1.5], [31.7, -52, 2], [30.7, -54.6, 2.6], [29.9, -56.6, 2.85], [29.5, -59, 2.92], [29.4, -61.4, 2.86]], 0.6),
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 4, to: 53, at: [8.9, 25.6, 36.2] }],
    cables: [
      { joint: 'screen', w: 7, material: 'flex_amber', pts: [[-12.05, -64.9, -2.75], [-12, -64.9, -1.4], [-11.9, -64.9, -0.1], [-11.5, -64.9, 0.75], [-10.5, -64.9, 1.02]] }, { joint: 'finger', from: 'screen', w: 3, material: 'flex_amber', pts: [[-12.05, -58.3, -2.75], [-12, -58.3, -1.4], [-11.9, -58.3, -0.1], [-11.5, -58.3, 0.75], [-10.5, -58.3, 1.02]] },
      { joint: 'port', from: 'port_cable', w: 9.4, pts: [[20.5, 33.8, 1.55], [20.5, 34.4, 1.52]] }, { joint: 'link', from: 'port_cable', w: 9.4, pts: [[9.6, 31.2, -1.98], [9.6, 32.4, -1.8], [9.6, 33.8, -1.6]] }, { joint: 'port_low', from: 'port_cable', w: 10, pts: [[3.6, -59.8, 1.42], [3.6, -61.5, 1.2]] }, { joint: 'link_low', from: 'port_cable', w: 10.6, pts: [[16.2, -57.2, 1.35], [16.2, -58.4, 1.12]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.5, round: true, material: 'cable_blue', pts: [[30.5, 44, 1.48], [30.5, 44.8, 1.35]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.6, round: true, pts: [[28.9, 41.6, 1.45], [28.6, 42.2, 1.35]] }, { joint: 'aerial_low', from: 'antenna_cable', w: 0.5, round: true, material: 'cable_blue', pts: [[16.4, -66.6, 0.88], [16.4, -68, 0.78]] },
      { joint: 'battery', w: 4.6, pts: [[-0.9, 28.2, 2.67], [-0.9, 29.8, 2.67], [-0.9, 30.9, 2.55], [-0.9, 31.8, 2.2], [-0.9, 33.7, 1.62]] }, { joint: 'battery_2', from: 'battery', w: 4.6, pts: [[7.2, 28.2, 2.67], [7.2, 29.8, 2.67], [7.2, 30.9, 2.55], [7.2, 31.8, 2.2], [7.2, 33.7, 1.62]] },
      { joint: 'flash', from: 'coil', w: 2.2, pts: [[2.6, 41, 2.52], [4, 41, 2.4], [5, 41, 1.95], [5.8, 41, 1.65]] }, { joint: 'buttons_right', w: 1.8, pts: [[-33.6, 51.4, 0], [-33.2, 51.4, 0.9], [-32.6, 51.4, 1.45], [-31.8, 51.4, 1.6]] },
      { joint: 'front_camera', w: 5, material: 'flex_black', pts: [[0.4, 65.6, -1.2], [0.4, 64.8, -1.6], [0.4, 63.6, -1.66], [0.4, 62.6, -1.6]] },
      { joint: 'camera_main', w: 7.4, material: 'flex_black', pts: [[-10.2, 58.8, 0.9], [-9.2, 58.8, 1.4], [-8, 58.8, 1.52]] }, { joint: 'camera_tele', w: 7, material: 'flex_black', pts: [[-12.9, 39.6, 0.9], [-12, 39.6, 1.4], [-10.8, 39.6, 1.52]] }, { joint: 'camera_wide', w: 5, material: 'flex_amber', pts: [[-1.4, 54.8, 1.1], [-1.4, 54.1, 1.45], [-1.4, 53.3, 1.52]] },
    ],
    covers: [
      { slot: 'rear_camera', name: 'seal_main', z: 2.64, t: 0.1, material: 'tape_mint', outline: eight(LX, 59.1, 7.9, 3), windows: [[LX, 59.1, 13.2, 13.2, 5.8]] }, { slot: 'rear_camera', name: 'seal_tele', z: 2.44, t: 0.1, material: 'tape_red', outline: eight(LX, LAMP, 5.9, 2), windows: [[LX, LAMP, 10.8, 10.8, 5]] }, { slot: 'rear_camera', name: 'seal_wide', z: 2.5, t: 0.1, material: 'tape_yellow', outline: round(RX, 59, 3.8), windows: [[RX, 59, 6.6, 6.6, 3.2]] },
      { // lamp with the sensors round it, on a small round board on the cover
        slot: 'coil', name: 'lamp_board', z: 2.56, t: 0.18, film: true, material: 'pcb_black', outline: r([[-3.6, 35.4], [-1.6, 34.4], [2.2, 34.4], [4.1, 36], [4.1, 44], [3, 45.2], [-2.6, 45.2], [-4.2, 43.6], [-4.2, 36.6]], 0.6),
        sheets: [['strip_white', round(RX, LAMP, 2.1), 2.74, 2.86], ['flash_lens', round(RX, LAMP, 1.3), 2.86, 2.92], ...[[-1.4, 43.4], [1.8, 43.4]].flatMap(([x, y]) => [['stiffener_steel', round(x, y, 1.2), 2.74, 2.84], ['sensor_window', round(x, y, 0.8), 2.84, 2.9]]), ['stiffener_steel', round(0.2, 35.9, 1), 2.74, 2.82], ['sticker_black', r(box(-3.6, 36.4, -2.2, 38.4), 0.2), 2.74, 2.86], ['sensor_window', r(box(-3.9, 40.2, -2.4, 42), 0.2), 2.74, 2.88], ['tape_red', r(box(2.6, 36.8, 3.8, 38), 0.2), 2.74, 2.8], ['cable_blue', r(box(2.7, 38.6, 3.8, 39.6), 0.2), 2.74, 2.78]],
      },
      { slot: 'middle_cover', z: 2.4, t: 0.5, material: 'port_insert', outline: r([[26.2, 33.4], [29.2, 32.9], [30, 34.6], [30.7, 38], [32, 45], [32.6, 49.4], [31.8, 50.7], [29.4, 50.7], [28.6, 48.8], [27.8, 45], [27, 40], [26, 35]], 0.6), sheets: [['sticker_black', r(box(29.2, 45, 30.8, 46.6), 0.7), 2.9, 2.96], ['stiffener_steel', r(box(28, 41.8, 29.2, 43), 0.2), 2.9, 2.93]] }, // narrow bar that keeps the aerial plugs down
      { slot: 'sensor_cover', z: 2.3, t: 0.25, material: 'pcb_black', outline: r([[23.8, -71.6], [27.4, -71.6], [29.8, -69.6], [31.6, -65], [32.3, -59], [32.3, -56.2], [23.8, -56.2], [23.8, -60], [27.6, -61], [27.6, -67.4], [23.8, -68]], 0.5), boxes: [['nickel_can', 29.4, -62, 1.8, 1.8, 2.54, 2.74], ['foil_slate', 29.4, -65.2, 2.2, 2.2, 2.54, 2.6], ['strip_white', 30.6, -58.6, 0.9, 1.2, 2.54, 2.62]] },
    ],
    screws: [...screws('coil', 'coil', COVER, 4, 2.31, { post: false }), ...screws('middle_cover', 'middle_cover', BAR, 4.6, 2.9, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 3.4, 2.25, { under: 0.7, post: false }), ...screws('sensor_cover', 'sensor_cover', EDGE, 3.6, 2.55, { post: false })],
    order: {
      parts: { ...I.order.parts, front_camera: { under: [...open, 'board'], bond: ['tape', 1] }, vibration_motor: { under: foot, bond: ['tape', 1] } },
      joints: { ...Object.fromEntries(Object.entries(I.order.joints).filter(([k]) => k !== 'aerial_3' && k !== 'aerial_4')), link: ['board'], front_camera: ['board'] },
    },
    simReader: { ...I.simReader, x: 16.6 },
  },

  board: { // back of the board traced from the maker's see-through picture; the screen side is judged, its processor sits over the steel pad of the frame
    ...base.board, seed: 171, outline: MAIN, openings: [r(box(-28.7, 50, -9.9, 68.6), 0.8)], holes: [...COVER, ...BAR].map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'port', x: 20.5, y: 36, n: 40 }, { joint: 'link', x: 9.6, y: 36, n: 40, side: 'under' }, { joint: 'battery', x: -0.9, y: 35.7, n: 14, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: 7.2, y: 35.7, n: 14, W: 2.6, pitch: 0.5 }, { joint: 'flash', x: 9.3, y: 41, n: 20 },
      { joint: 'camera_main', x: -6.1, y: 58.8, n: 40, a: 90 }, { joint: 'camera_tele', x: -8.9, y: 39.6, n: 38, a: 90 }, { joint: 'camera_wide', x: -1.4, y: 51.3, n: 24 }, { joint: 'front_camera', x: 0.4, y: 60.4, n: 26, side: 'under' }, { joint: 'buttons_right', x: -30.4, y: 51.4, n: 8, W: 1.6, a: 90 },
      { joint: 'aerial_1', ...coax, x: 30.5, y: 46, tail: -90 }, { joint: 'aerial_2', ...coax, x: 28.2, y: 43.6, tail: -70 },
    ],
    faces: {
      front: {
        density: 0.95,
        chips: [
          { ...chip('power', 21.2, 41.4, 5, 4.6, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 20.4, 46.8, 4, 2.8, 'PMX65Q'), { ...chip('charge', 9.4, 47.6, 6, 5.4, 'SCP77 2003'), slot: 'charge_chip' }, chip('charge2', 14.4, 41.6, 3, 5, 'SCP77 2003'), chip('wireless', 6.4, 51.6, 4, 2.4, 'WPR5936'), chip('codec2', 1.2, 46.6, 3.4, 2, 'DSP843'),
          chip('radio_power', 23, 53.2, 5, 3.6, 'PMX65Q'), chip('front_end', 24, 58.4, 5, 4, 'FEM8245', 0.8), chip('front_end2', 24.4, 63, 4.4, 3, 'FEM5844', 0.7),
          { id: 'ear_plug', x: 15, y: 52.2, w: 3.2, h: 3, t: 0.9, finish: 'port_insert', dot: false }, { id: 'shield_block', x: -6.2, y: 47, w: 6, h: 3.4, t: 1.1, finish: 'port_insert', dot: false }, chip('sound', -5.4, 38.8, 1.4, 4, 'AMP537', 0.7), chip('sound2', -4.8, 43, 2, 2, 'AMP537', 0.6), chip('gyro', 24.9, 47.9, 1.9, 2, 'STC1A3', 0.8), chip('sense', 27.3, 47.2, 1.3, 3, '6AXIS', 0.8),
          tin('coil_box', 30.4, 59.2, 2, 2, 0.9), tin('coil_box2', 29.5, 54.8, 1.8, 1.4, 0.8), tin('top_box', -14.6, 70.9, 3, 1.9, 0.9), tin('top_box2', 20.8, 70.2, 1.5, 2, 0.8), tin('top_box3', 22.6, 70.2, 1.4, 1.4, 0.7), { id: 'hall', x: 27.3, y: 41, w: 1.4, h: 1.3, t: 0.9, finish: 'strip_white', dot: false }, { id: 'hall2', x: 6, y: 58.8, w: 1.1, h: 1.2, t: 0.9, finish: 'strip_white', dot: false }, { id: 'corner_pad', x: 29, y: 67.4, w: 2.4, h: 2, t: 0.12, finish: 'nickel_can', dot: false, balls: false },
          chip('amp', -20.4, 71, 1.8, 1.6, 'AMP537', 0.6), chip('amp2', -17.8, 71, 1.4, 1.6, 'AMP537', 0.6), chip('gate', -31, 62, 1, 3.4, 'PM946', 0.6), chip('gate2', -29.4, 42.6, 2.4, 2, 'PM616', 0.6), chip('nfc_amp', 5.6, 57, 1.4, 1.2, 'AMP537', 0.5), chip('guard', 31, 38.6, 1, 2, 'PM946', 0.6), { id: 'dot', x: 26, y: 36.2, w: 0.9, h: 0.9, t: 0.2, finish: 'contact_gold', dot: false, balls: false }, { id: 'dot2', x: 15.6, y: 35.4, w: 0.8, h: 0.8, t: 0.2, finish: 'contact_gold', dot: false, balls: false },
          gold('spring0', 27.3, 39.2, 2, 1), gold('spring1', 27.3, 37.7, 2, 1), gold('spring2', -31.2, 59, 1, 1.4), gold('spring3', -22.4, 71.4, 1.4, 1), gold('spring4', -8, 70.6, 1.4, 1.4), gold('spring5', -29.4, 39.6, 2, 1.2), gold('spring6', 27.6, 69.6, 1.2, 1.2), gold('coax_spare', 30.6, 52.1, 1.4, 1.4, 0.6), gold('spring7', 31.2, 63.8, 1, 1.5),
        ],
        coils: [{ x: 31.2, y: 56.8, w: 0.9, h: 1.2 }, { x: -30.8, y: 48, w: 1.2, h: 1 }, { x: 5.8, y: 60.4, w: 0.9, h: 0.9 }, { x: 26.2, y: 45, w: 1, h: 1 }],
        cans: [
          can({ id: 'middle', t: 0.9, pits: [[-1.6, 5.6], [-0.8, 4.4], [0.4, 4.4], [6.8, -6.4]] }, [[13.4, 37.4], [15.4, 37.4], [16.6, 38.6], [16.6, 49.4], [13.4, 49.6], [12.4, 50.6], [12, 53.9], [3.4, 53.9], [3.2, 49.6], [2, 48.6], [-1.6, 48.2], [-1.6, 45.2], [3.6, 45], [4.6, 43.7], [12.7, 43.7], [12.7, 38]]),
          can({ id: 'radio', t: 0.9, pits: [[-1.8, 4.8], [2.9, 4.8], [-4.7, -7.4], [-3.6, -7.4]] }, [[18.2, 50.2], [26.4, 50.2], [27, 51.4], [27, 55.6], [28.6, 57], [29, 65.2], [26.2, 66], [25.6, 68], [19.9, 68], [19.9, 54.6], [18.2, 53]]),
          can({ id: 'power', t: 0.9, pits: [[-1.2, -1.9]] }, [[17.6, 38.4], [25, 38.4], [25, 43.6], [23.4, 45.2], [23.4, 49], [17.6, 49]]),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage and radio chips under one big shield, small shields round it
        density: 0.85,
        chips: [
          chip('processor', 7.6, 46.8, 13.6, 12.8, 'QUORK SD8E5', 0.5), { ...chip('ram', 7.6, 46.8, 13, 12.2, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 21.6, y: 46.4, w: 11.5, h: 11, t: 0.95 }, chip('power3', -2.4, 43, 4, 4, 'PMX65Q'), chip('power4', -2.4, 48.4, 4, 4, 'PM616'),
          chip('transceiver', 24.4, 58, 6, 6, 'TRX735', 0.7), chip('wifi', 25, 63.6, 5, 3.4, 'MGW1232', 0.7), chip('sound3', 18, 35.8, 2.4, 3, 'AMP537'), chip('nfc', 22.4, 35.8, 2.6, 2.6, 'NFC210'), chip('screen_power', -1.4, 36, 3, 2.6, 'DPS657'), chip('codec', -8.9, 40, 3.6, 5, 'DSP843'),
          chip('front_end3', -29, 42.4, 2.2, 3, 'FEM5844'), chip('gate1', -7.6, 57, 1.6, 1.6, 'PM946', 0.5), chip('gate2', 5.6, 57.6, 1.6, 1.6, 'PM946', 0.5), chip('amp3', -10.6, 71.9, 1, 0.8, 'AMP537', 0.4), chip('amp4', 21.4, 70.6, 1.8, 1.4, 'AMP537', 0.6), { id: 'light', x: 31, y: 41.6, w: 1.2, h: 1.4, t: 0.9, finish: 'strip_white', dot: false }, chip('gate3', 30.8, 53.4, 1.1, 1.8, 'PM946', 0.5),
          ...[[-28, 69.4], [-8, 70.8], [28.4, 69], [22, 68.6]].map(([x, y], i) => gold(`rim${i}`, x, y, 1.6, 1.1, 0.9)), ...[[-31.2, 58.6], [31.2, 63.6], [31.2, 58.2], [31, 38]].map(([x, y], i) => gold(`rim${i + 4}`, x, y, 0.9, 1.5, 0.9)),
        ],
        coils: [{ x: 24.4, y: 71, w: 1, h: 0.8 }, { x: -8.6, y: 45, w: 1.2, h: 0.9 }, { x: 5.8, y: 60, w: 1, h: 1 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-14, 12.4], [13.4, -12], [-6, -12], [-15, 4]], films: [['phone_copper', r([[-4.4, 39.6], [28, 39.6], [28, 65], [20.8, 65], [20.8, 53.4], [-4.4, 53.4]], 0.5)], ['graphite_sheet', r(box(1.2, 40.8, 14, 52.8), 1), 0.06], ['graphite_sheet', r(box(16.4, 41.4, 26.8, 51.4), 0.8), 0.06], ['foil_slate', r(box(21.6, 55, 27, 61), 0.6), 0.06]] },
            [[-5, 39], [28.7, 39], [28.7, 65.8], [20.2, 65.8], [20.2, 54], [-5, 54]], true),
          can({ id: 'low', t: 1.35, pits: [[1.2, 0.8]] }, box(16, 33.6, 25.8, 38), true), can({ id: 'low2', t: 1.35, pits: [[0.6, 0.6]] }, box(-3.8, 34, 1, 38), true), can({ id: 'corner', t: 1.35, pits: [[0, 1.4]] }, box(-31, 39.6, -27, 45), true), can({ id: 'top', t: 1.35, pits: [[-2, 0]] }, box(-21.6, 69.9, -14, 71.8), true), can({ id: 'side', t: 1.35, pits: [[0, 1.2]] }, box(-31.6, 60.6, -29.3, 65.6), true),
        ],
      },
    },
    wetSpots: [[-0.9, 38, 4, 0.8], [30.4, 42, 1.4, 1], [-6.4, 53, 1, 1.4]], short: { side: 'front', x: -3, y: 40.6 }, scrape: [6, 48, 40, 4],
  },
};
