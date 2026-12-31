// Smallgrain 17 Ultra (names.companies.smallgrain.devices.smallgrain17ultra): the camera phone of 2026. One flat black glass in a tall round metal ring; four thin rings show in it, two wide ones and two
// small ones. Three cameras only: the fourth ring is an ornament. Round plus and minus buttons. Inside: the long zoom lies across the top, the big main camera under it, a square battery with two halves.
// Built on the Smallgrain 17. Cameras, plugs, screws and the bottom half were measured in the maker's straight see-through picture; frame, cover, coil and battery in shop photos flattened by their screws.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back). Millimetres.
import { can } from './milkyway22.js';
import { LETTERS } from './smallgrain12.js';
import { spec as older } from './smallgrain15ultra.js';
import { spec as base } from './smallgrain17.js';
import { screws } from './milkyway21.js';
const I = base.inside, U = -2.03, CY = 45.8, MX = -9, WX = 8.9, LY = 27.4, ZX = -14.2, ZY = 51.6, PORT = 0.05;
const COVER = [[-30.5, 72.5], [-13.5, 72], [8.2, 70], [30.3, 72.3], [24.8, 62.5], [31.6, 39], [9.7, 36.5], [-26.8, 39.5], [-31.5, 13], [1.3, 12.4], [4.8, 17], [32.4, 13.4]], FOOT = [[-9.6, -64], [5.9, -64.4], [-12, -71.4], [-33.2, -71.6]], EDGE = [[31, -64.4], [27, -76.2]], EARS = [[-6.4, -75.3], [6.4, -75.3]];
const ccw = (o) => (o.reduce((s, [x, y], i) => { const [u, v] = o.at(i - 1); return s + u * y - x * v; }, 0) > 0 ? o : o.toReversed()), box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], r = (o, k) => ccw(o).map((q) => [q[0], q[1], k]), round = (x, y, R) => r(box(x - R, y - R, x + R, y + R), R * 0.98);
const eight = (x, y, R, c) => [[x - R + c, y - R], [x + R - c, y - R], [x + R, y - R + c], [x + R, y + R - c], [x + R - c, y + R], [x - R + c, y + R], [x - R, y + R - c], [x - R, y - R + c]]; // cut corners
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false }), part = (id, x, y, w, h, t, finish) => ({ id, x, y, w, h, t, finish, dot: false, balls: false });
const glass = ['back_glass'], open = [...glass, 'coil'], foot = [...glass, 'sensor_cover', 'loudspeaker'], loose = [...open, 'sensor_cover', 'loudspeaker'];
const down = (x) => [[x, 11, 1.55], [x, 9.6, 1.45], [x, 9.1, 0.8], [x, 8.85, -0.4], [x, 8.6, -1.5], [x, 6.7, U]], up = (x) => [[x, -59.6, U + 0.1], [x, -60.35, -1.2], [x, -60.75, 0.1], [x, -61.2, 0.95]]; // tongues of the wide cable: over the end of the main board, and up at the bottom of the battery
const ring = (a, b, R, X, Y, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [X + R * Math.cos(t), Y + R * Math.sin(t)]; });

export const spec = {
  ...base, id: 'smallgrain17ultra',
  size: { w: 77.6, h: 162.9, d: 8.29 }, glassIn: 3.345,
  frame: { ...base.frame, lip: 3.445, shelf: 2.845 },
  front: { ...base.front, cut: { ...base.front.cut, y: 74 } },
  back: { material: 'phone_smallgrain17ultra_back', curve: 1.6, dome: { r: 29.5, reach: 5, high: 1.9 } }, screenMaterial: 'phone_smallgrain17ultra_screen', batteryMaterial: 'phone_smallgrain17ultra_battery', boardMaterial: 'phone_smallgrain17ultra_board',
  camera: { // from the back upwards: ring with a ribbed edge, a thin line (red on the black one), smooth ring, one flat glass over everything; top left on the back a small red bar beside the word
    ...older.camera, x: 0, y: CY, w: 55.2, h: 55.2, r: 27.6, high: 5.75, soft: 0.6, ringMaterial: 'lens_ring_dark', knurl: [29.25, -3.9, -2.4, 'phone_plate'], strokesMaterial: 'nickel_can', strokesZ: 0.06, strokes: LETTERS(-0.2, -7, 1.3),
    pills: [[0, 0, 58.6, 58.6, 29.3, 'cover_steel', -2, -2.4], [1e-3, 0, 58.4, 58.4, 29.2, 'phone_plate', -2.38, -5.3], [2e-3, 0, 57.4, 57.4, 28.7, 'phone_plate', -0.35, -2.02],
      [14.1, 5.7, 17.8, 17.8, 8.9, 'lens_ring_dark', 0.02], [14.101, 5.7, 17.3, 17.3, 8.65, 'phone_bump_glass', 0.045], [14.102, 5.7, 5.4, 5.4, 2.7, 'lens_ring_dark', 0.055],
      ...[-2, 1.7].flatMap((x) => [[x, 20.8, 2.8, 2.8, 1.4, 'lens_ring', 0.03], [x + 1e-3, 20.8, 2.2, 2.2, 1.1, 'flash_lens', 0.05]]), [-27.3, 25.2, 1.1, 5.9, 0.2, 'tape_red', -5.7, -5.95]],
    lenses: [{ name: 'main', x: MX, y: LY - CY, r: 5.35, rise: -0.75 }, { name: 'ultrawide', x: WX, y: LY - CY, r: 5.35, rise: -0.75 }, { name: 'zoom', x: ZX, y: ZY - CY, r: 8.9, window: [5.8, 7.8], rise: -0.75 }],
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume_up', side: 'right', y: 40.6, len: 4.4, w: 4.4 }, { name: 'button_volume_down', side: 'right', y: 30.2, len: 4.4, w: 4.4 }, { name: 'button_power', side: 'right', y: 17.4, len: 9.4, w: 3.4 }], sim: { ...base.sides.sim, x: -18.3, len: 14.2 },
    meshes: base.sides.meshes.map((m) => ({ ...m, ...{ speaker_mesh_bottom: { r: 0.85, x: [9.3, 11.9, 14.5, 17.1, 19.7, 22.3, 24.9] }, mic_mesh_bottom: { x: [-9.1] }, speaker_mesh_top: { r: 0.6, x: [-7.6, -9.8, -12] }, mic_mesh_top: { x: [19] } }[m.name] })), bands: { top: [-16, 16], left: [-40.2, 46.6], bottom: [-6.6, 6.5], right: [-40.2, 46.6] },
  },
  colours: { // swap: other materials for parts of the back, by colour
    black: { back: '#4b4c50', bump: '#0b0c0e', metal: '#4a4b50', band: '#36373b', swap: { cover_steel: ['lens_ring', '#d3281c'] } }, white: { back: '#ecebe8', bump: '#0b0c0e', metal: '#d3d3d2', band: '#b4b4b2', swap: { cover_steel: ['phone_plate', '#d3d3d2'] } },
    green: { back: '#274a3f', bump: '#0b0c0e', metal: '#3b574e', band: '#2e463f', swap: { cover_steel: ['phone_plate', '#3b574e'], phone_smallgrain17ultra_back: ['phone_smallgrain17ultra_back_two', '#ffffff'] } },
  },

  inside: {
    ...I, z: { plate: [-2.42, -2.17], top: 2.46 },
    plateHoles: [[0, 74, 7, 5.4], [-1.7, -60.85, 9.6, 1.2, 0.5], [-9.7, -69.4, 1.2, 3.6, 0.5]], ribs: [[-19, 8.6, 26, 0.4, 1.2], [22, 8.6, 20, 0.4, 1.2], [-24, -60.7, 16, 0.4, 1.4], [18, -60.7, 16, 0.4, 0.4]],
    floor: [ // milled floor in the colour of the frame: dark soft pads under the two big cameras, foam frame round the bright pad of the processor, red foam blocks, code stickers, printed white lines
      ['stiffener_steel', r(box(-21.4, 40, 21.6, 60.4), 1.4)], ['graphite_sheet', r([[-20.8, 41.2], [12.4, 41.2], [13.4, 42], [20, 42], [20, 57.3], [-20.8, 57.3]], 0.8), 0.04], ['nickel_can', r([[-11.4, 61.2], [6.6, 61.2], [6.6, 63.2], [-2, 63.4], [-11.4, 62.4]], 0.3)], ['strip_white', r(box(-10, 57.9, 6.6, 58.4), 0.2), 0.05],
      ['stiffener_steel', r(box(-21.8, 15.6, 3.6, 37), 0.9)], ['graphite_sheet', r([[-20.4, 15.8], [2.4, 15.8], [3.2, 20], [3.2, 31], [2.6, 36.6], [-20, 36.6], [-20.8, 31]], 0.7), 0.04],
      ...[[4.2, 17.6, 0.3, 15.4], [7, 17.6, 0.3, 15.4], [4.2, 32.8, 5, 0.3], [4.2, 29.8, 5, 0.3], [4.2, 26.8, 5, 0.3], [4.2, 23.8, 5, 0.3], [4.2, 20.6, 5, 0.3]].map(([x, y, w, h]) => ['strip_white', r(box(x, y, x + w, y + h), 0.1)]),
      ['foam_tape', r([[9.3, 15.8], [11.2, 15.8], [11.2, 34.4], [27.8, 34.4], [27.8, 15.8], [29.8, 15.8], [29.8, 30.2], [29.2, 30.6], [29.2, 36.6], [11, 36.6], [10.6, 33.4], [9.3, 33]], 0.3)], ['stiffener_steel', r(box(11.5, 16, 27.5, 34.1), 0.7)], ['alu_inner', r(box(12.8, 17.4, 26.4, 33), 0.7), 0.04], ['foam_tape', r([[31.5, 14.2], [33, 14.2], [33.8, 16], [33.8, 28], [31.5, 28]], 0.4)], ...[32.2, 27.6, 18.4, 14.4].map((y) => ['phone_copper', round(30.6, y, 0.7)]),
      ['strip_white', r(box(27, 60, 33.2, 68.4), 1.2)], ['tape_red', r(box(27.4, 60.5, 32.8, 68), 1), 0.03], ['strip_white', r(box(-29.8, 60.2, -25.4, 66.4), 1)], ['tape_red', r(box(-29.4, 60.6, -25.8, 66), 0.8), 0.03], ['tape_red', r(box(2, 66.7, 4.8, 70.3), 0.3)], ['sticker_black', round(3.5, 68.3, 0.9), 0.03],
      ['alu_inner', r(box(-27.6, 66.4, -21, 73), 0.7)], ['phone_copper', round(-24.2, 68.6, 1.8), 0.03], ['strip_white', r(box(-19.8, 65.8, -15.2, 70.4), 0.2)], ['steel_dots', r(box(-19.4, 66.2, -15.8, 70), 0.1), 0.03], ['strip_white', r(box(23.2, 45.4, 30, 52.6), 0.2)], ['steel_dots', r(box(25, 47.4, 29, 51.6), 0.1), 0.03], ['strip_white', r(box(-30.2, 22.4, -26, 27), 0.2)], ['steel_dots', r(box(-29.8, 22.8, -26.4, 26.6), 0.1), 0.03],
      ['strip_white', r(box(-19.4, 72, -18, 74.4), 0.2)], ['strip_white', r(box(6.4, 72, 8, 74.4), 0.2)], ['strip_white', round(26.3, 68.7, 1.3)], ['cover_steel', round(-8.4, 73.6, 2)], ['sensor_window', round(-8.4, 73.6, 0.9), 0.03], ['sticker_black', r(box(11, 69.6, 19, 74.2), 0.8)], ['nickel_can', r(box(10.8, 75.8, 23.6, 76.3), 0.2)],
      ...[[-32.5, 55], [-30.4, 44.7], [-30.4, 41.3], [-30.5, 18.5], [-25.2, 15], [34, 51.4], [34, 48.4], [34, 44], [34, 35.5]].map(([x, y]) => ['contact_gold', r(box(x - 0.7, y - 0.9, x + 0.7, y + 0.9), 0.2)]), ...[[-29, 59], [-28, 50.4], [-25.6, 34], [-24, 30.4], [-24.2, 21], [29.7, 56.8], [27.8, 42]].map(([x, y]) => ['strip_white', r(box(x - 1, y - 1.2, x + 1, y + 1.2), 0.4)]), ['strip_white', r([[-30, 47.4], [-28, 47.4], [-28, 42.4], [-27.4, 42.4], [-27.4, 48], [-29.4, 48], [-29.4, 51.6], [-30, 51.6]], 0.15)],
      ['strip_white', r(box(-12, 10.6, -1.6, 11.7), 0.2)], ...Array.from({ length: 8 }, (_, i) => ['phone_plate', r(box(-11.2 + i * 1.2, 10.9, -10.6 + i * 1.2, 11.4), 0.1), 0.03]), ['strip_white', r(box(10.6, 13.1, 14.6, 15.1), 0.2)], ['strip_white', r(box(22.6, 13.1, 27.8, 15.4), 0.2)],
      ['glue_dots_grey', r([[-30, -60], [-10.6, -60], [-10.6, -53.2], [-19.8, -53], [-22.6, -50], [-22.2, 4.4], [-29.8, 4.4], [-29.8, -10.4], [-32.6, -11.6], [-32.8, -40], [-30, -40.6]], 0.6)], ['glue_dots_grey', r([[19.8, -59.8], [32.3, -59.6], [32.3, 4], [23.8, 4], [23.4, -50.6], [19.8, -53.4]], 0.6)],
      ['stiffener_steel', r([[-22, -49.6], [-19.4, -52.4], [-8, -52.6], [-8, -54.6], [9.8, -54.6], [10.2, -53.2], [19.4, -53.2], [22.8, -49.4], [23.2, 7.2], [-21.8, 7.2]], 0.7)], ['alu_inner', r([[-21, -49], [-19, -51.4], [19, -51.4], [21.8, -48.8], [22.2, 6.4], [-20.8, 6.4]], 0.9), 0.03], ['graphite_sheet', r([[6, 6.8], [22, 6.8], [22, 4], [20, 3.4], [6, 3.8]], 0.4), 0.06], ['graphite_sheet', r(box(-20, 5, -13.6, 6.8), 0.3), 0.06],
      ['sticker_black', r(box(-6.2, -14.8, 1.8, -7.2), 0.2), 0.05], ...[[-5, -8.4], [0.6, -8.4], [0.6, -13.6]].flatMap(([x, y]) => [['alu_inner', r(box(x - 0.85, y - 0.85, x + 0.85, y + 0.85), 0.1), 0.07], ['sticker_black', r(box(x - 0.45, y - 0.45, x + 0.45, y + 0.45), 0.1), 0.09]]), ['alu_inner', r(box(-3.2, -13.8, -2.2, -8), 0.1), 0.07], ['alu_inner', r(box(-5.6, -13.6, -3.8, -11), 0.1), 0.07], ['sticker_black', r(box(-6.6, -17, 2, -16), 0.1), 0.05],
      ['strip_white', r(box(-10.2, -58.8, -8.2, -54.2), 0.3)], ['cable_blue', r(box(26.8, -59.4, 30.4, -56.6), 0.3), 0.03], ['sticker_black', r(box(-29.6, -72, -15.6, -65.4), 0.8)], ['flex_amber', r(box(3.6, -72, 7.4, -66.4), 0.5)], ['strip_white', r(box(-34.6, -70, -32.2, -66.4), 0.4)],
    ],
    coil: {
      x: -2, y: -17, r: 22.2, bracket: { // cover of the board: one window for the zoom, one for the two others, a bar with a screw between them; foam pads, silver aerial plates, two steel bridges over the battery plugs
        z: 2.25, sheetZ: 2.875, plateMaterial: 'port_insert', filmMaterial: 'graphite_sheet', springs: [[-22.6, 13], [-27, 45]],
        plates: [[[-33.6, 10], [33.8, 10], [34.6, 12], [34.6, 61], [34, 69], [32.6, 74.4], [29.2, 77.4], [-28.4, 77.4], [-32.4, 74.6], [-35, 69.6], [-35.6, 66], [-35.6, 47], [-34, 46], [-34, 12]]],
        cuts: [r(box(-23.2, 39.7, 22.8, 64.2), 1), [[-23.2, 15.4], [2.8, 15.4], [2.8, 20.6], [15.8, 20.6], [15.8, 34.2], [3.2, 34.2], [3.2, 37.6], [-23.2, 37.6]]],
        films: [box(-21, 70.2, -16.8, 74), box(-10.8, 69, -7.2, 76.4), box(-4.6, 69.8, 5.4, 77), box(24, 47.4, 29.6, 60.2), box(-28.6, 24.2, -24.2, 34), box(28.8, 29.8, 33.4, 34), box(-19.6, 10.8, -14.4, 14.6), box(-7.6, 10.8, -2.4, 14.6), box(16.2, 14.8, 21.8, 19.4), box(17, 21, 22, 25)].map((o) => r(o, 0.4)),
        labels: [['port_insert', r([[8.8, 66], [24.6, 66], [24.6, 77], [10.2, 77], [10.2, 73.6], [8.8, 73]], 0.6)], ['stiffener_steel', r(box(11.4, 73, 12.2, 74.6), 0.2), 0.08], ['alu_inner', r([[28.2, 63.4], [30.8, 63.4], [32, 66], [33.8, 68.6], [33, 72], [31.4, 69.6], [28.4, 71]], 0.4)], ['alu_inner', r([[30.8, 15.8], [34, 15.8], [34, 37.6], [31.4, 36.8]], 0.3)], ['alu_inner', r([[-31.8, 16], [-29.4, 16], [-29.6, 24], [-31.8, 24.6]], 0.3)], ['alu_inner', r([[-31.8, 27], [-29.2, 27], [-28.8, 34], [-30.6, 38.6], [-31.8, 38.6]], 0.3)], ['alu_inner', r([[-32.6, 45], [-29.6, 45], [-28.6, 52], [-27.2, 58.6], [-30, 59.6], [-32.6, 59.6]], 0.3)],
          ['stiffener_steel', r(box(-25.2, 11.4, -11.8, 14.3), 0.4)], ['stiffener_steel', r(box(-10, 11.4, -1, 14.3), 0.4)], ['stiffener_steel', r(box(17.2, 11.4, 23.6, 19), 0.6)], ['strip_white', r(box(12.6, 34.8, 15.2, 35.3), 0.2)], ['strip_white', r(box(16.4, 32.6, 20, 33.2), 0.2)]],
        patches: [[-26.9, 47, 2, 1.4], [-26.9, 44.8, 2, 1.4], [32, 21.6, 1.4, 1.4], [30.4, 17.2, 1.4, 1.4], [-32.4, 48, 1.4, 1.4], [30.4, 74.6, 1.4, 1.4], [-24.4, 75.2, 1.4, 1.4]],
        sheet: ccw([[-26, 13.6, 0.8], [-26, -5.6, 0.8], [-28, -6.6, 1], ...ring(196, 332, 26.4, -2, -17, 16).map((q) => [...q, 0.6]), [21.6, -18, 3], [21, -4, 3], [21.8, 6, 1], [21.8, 13.6, 0.8]]),
        paper: box(-4.6, -19.6, 0.6, -14.4), paperMaterial: 'sticker_black', dots: [[23.6, 5, 1.2]], rings: [[-2, -17, 22.4, 0.7], [-2, -17, 11, 0.6]],
      },
    },
    lid: { plain: true, films: [[-1, -14, 52, 52, 3], [0, -66, 60, 18, 2]], leads: [], hooks: [], boxes: [['stiffener_steel', 0, CY, 58, 58, 3.045, 3.165, 28.9], ['strip_white', -2, -17, 6, 6, 3.045, 3.105], ['foam_tape', 2, 8, 40, 4, 3.045, 3.145], ['foam_tape', -4, -65, 22, 6, 3.045, 3.145]] },
    battery: {
      ...I.battery, outline: box(-34.8, -60.2, 34, 7), z: [-1.95, 2.71], guard: [0, 6.9, 0, 40],
      sheets: [ // groove between the two halves (below the label only), black band and yellow tape over the electronics, an orange dotted pull strip with a dark tab on both sides
        ['tape_black', r(box(-1.8, -58.6, 1.8, -50.6), 0.6), 0], ['foil_slate', r(box(-0.3, -58, 0.3, -51.2), 0.15), 1], ['sticker_black', box(-33.6, 2, 33, 6.4), 0],
        ...[-1, 1].flatMap((s) => { const m = (o) => (s > 0 ? o : o.map(([x, y]) => [-x - 0.8, y])); return [
          ['glue_dots_amber', r(m([[17, -48], [26, -48], [28.4, -50.8], [28.4, -57.8], [33.2, -57.8], [33.2, 5.6], [29.8, 5.6], [29.4, 2], [23.8, -6], [23.8, -28], [17, -35]]), 0.7), 1], ['sticker_black', r(m(box(28.2, -29, 31.8, -7)), 0.3), 2], ['flex_amber', r(m(box(28.6, -28.6, 31.4, -7.4)), 0.3), 3],
          ...[[31, 2.4], [30, -17.4], [22.2, -37.4]].flatMap(([x, y]) => [['strip_white', r(m(box(x - 1.4, y - 1.4, x + 1.4, y + 1.4)), 1.37), 4], ['flex_amber', r(m(box(x - 1.15, y - 1.15, x + 1.15, y + 1.15)), 1.12), 5]]), ...[[29.6, -37], [30.4, -43], [31, -49]].flatMap(([x, y]) => [['strip_white', r(m(box(x - 2, y - 2.2, x + 2, y + 2.2)), 0.4), 4], ['glue_dots_amber', r(m(box(x - 1.7, y - 1.9, x + 1.7, y + 1.9)), 0.3), 5]]), ['strip_white', r(m(box(19, -41.4, 25.4, -40.8)), 0.2), 4], ['strip_white', r(m(box(19, -43.4, 24, -42.8)), 0.2), 4],
        ]; }),
        ['tape_yellow', r([[-12.4, 1.2], [21, 1.2], [21, 5], [-22, 5], [-22, 3.6], [-14.4, 3]], 0.5), 2],
      ],
    },
    cameras: [
      { name: 'main', x: MX, y: 26.5, w: 22.4, h: 21.8, z: [-2.67, 2.02], comb: 0, face: 'shield_can', lensR: 8.4 }, { name: 'ultrawide', x: WX, y: LY, w: 12.6, h: 12.8, z: [-2.67, -1.62], comb: 0, face: 'shield_can', lensR: 5.4 },
      { name: 'zoom', x: 0.3, y: 51.8, w: 43, h: 23.4, z: [-2.67, 2.02], comb: 0, face: 'shield_can', fold: [ZX - 0.3, 0, 9.6, 11.8] },
    ],
    cameraPlate: [], frontCamera: { ...I.frontCamera, y: 74, w: 8.4, h: 8, modules: [{ name: 'camera', x: 0, y: 74, w: 6.4, h: 6.2, z: 1.5 }] },
    speakers: [
      { ...I.speakers[0], outline: r(box(11.6, 67, 25, 77.2), 0.8), z: [0.7, 2.1], mouth: [14, 77.8, 5, 0.6], deep: [[18.3, 72, 12, 9, -1.9]], window: [18.3, 72.2, 9, 6.4], boxes: [['tape_mint', 18.3, 72.2, 12.4, 9.2, 2.08, 2.13], ['foil_slate', 18.3, 72.2, 9, 6.2, 2.12, 2.16], ['flex_amber', 24, 67.8, 1.8, 1.2, 2.08, 2.16]] }, // steel box with a green film
      { // loudspeaker in the corner with an arm along the battery; its arm holds the plug of the screen down
        ...I.speakers[1], outline: [[-35.4, -70, 1], [-33, -74.6, 1], [-29.6, -77.4, 1], [-13.4, -77.4, 1], [-13.4, -73.6, 1], [-10, -73.6, 1], [-10, -68.6, 0.8], [8.2, -68.6, 1], [8.2, -61.7, 1], [-35.4, -61.7, 1]], z: [1.72, 2.32], mouth: [-16.8, -77.9, 16, 1], window: [-22.4, -68.6, 13, 9], deep: [[-22.4, -69, 16.4, 12.6, -2.05], [-31.8, -67, 2.4, 6, -2.05]], label: [-13.4, -65.4, 3.4, 3],
        boxes: [['stiffener_steel', -22.4, -65.6, 15.6, 5.6, 2.28, 2.36], ['stiffener_steel', -22.4, -73.4, 13.4, 2.6, 2.28, 2.36], ['port_insert', -31.8, -66.4, 3, 6, 2.3, 2.42], ['foam_tape', -1.8, -65, 8.4, 5, 2.3, 2.4], ['cable_blue', -6.3, -65, 1.4, 1.4, 2.3, 2.36], ['strip_white', -22.4, -76.4, 14, 0.4, 2.3, 2.35], ['port_insert', -11.4, -67.2, 1.2, 2, 2.3, 2.4]],
        aerials: { boxes: [[-22, -76.9, 10, 0.5]], rings: [], polys: [] },
      },
    ],
    motor: { ...I.motor, x: 29.1, y: -70.3, w: 8.2, h: 7.4 },
    simReader: { ...I.simReader, x: 17.8, y: -70 },
    portFlex: {
      ...I.portFlex, sockets: [{ joint: 'screen', x: -1.7, y: -65.6, n: 46, z: PORT }, { joint: 'port_low', x: 13.6, y: -65.6, n: 46, z: PORT }, { joint: 'link_low', x: 23.4, y: -65.6, n: 30, z: PORT }, { joint: 'finger', x: -5.8, y: -69.4, n: 6, a: 90, z: PORT }, { joint: 'aerial_low', x: 34, y: -64.4, n: 6, W: 1.6, z: PORT }],
      board: { // small board along the battery with an arm into the corner; card reader on its hidden side
        ...I.portFlex.board, seed: 180, outline: [[-8.6, -77.2], [-4.9, -77.2], [-4.9, -72.6], [4.9, -72.6], [4.9, -77.2], [21, -77.2], [23.8, -76.2], [23.8, -67.2], [35.4, -67.2], [35.4, -61.6], [-7.8, -61.6], [-7.8, -67], [-8.6, -67.8]], holes: [...EARS, FOOT[1], EDGE[0]].map(([x, y]) => ({ x, y, r: 0.85 })),
        faces: { front: {
          density: 0.85, keep: [[-4.9, -78.6, 4.9, -72.6]], chips: [chip('gate', 8.8, -70.3, 1.8, 2.6, 'PM946', 0.7), part('bridge', -1, -70.4, 6, 2.6, 0.7, 'port_insert'), chip('switch', 6.8, -68.8, 1.2, 1.4, 'PM616', 0.5), tin('mic', 9, -74, 2.4, 2, 0.9), chip('codec', 22.4, -72.4, 2, 3.4, 'DSP843', 0.6), chip('guard', 27, -64.4, 2, 1.6, 'AMP537', 0.45), gold('spring0', 11.4, -76.4, 1.8, 1), gold('spring1', 15, -76.4, 1.8, 1), gold('spring2', -7.8, -72.4, 1, 1.6), chip('fuse', 22.2, -76, 1.6, 1.2, 'PM946', 0.45)],
          coils: [{ x: 28.2, y: -66.4, w: 1.2, h: 0.9 }, { x: 7.4, y: -72.4, w: 0.9, h: 1.2 }], cans: [can({ id: 'boost', t: 1.1, pits: [[-3.4, 1.6], [2.6, -1.8]] }, [[11, -75], [17.4, -76], [21, -75.6], [20.4, -74.4], [20.6, -69.6], [19.4, -67.8], [11, -67.8]])],
        } },
      },
    },
    leads: [ // wide cable under the battery, two plugs at each end; a thin amber aerial cable down the side
      { slot: 'port_cable', w: 20, pts: [[2.4, -4, U - 0.03], [4, -16, U - 0.03], [7.4, -29, U - 0.03], [11.4, -40, U - 0.03], [14.4, -49, U - 0.03]], marks: [[5, -20, 9, 4, U + 0.05, 'MAIN ▲']] },
      { slot: 'port_cable', w: 8.8, pts: [...down(-5.2), [-5, 4, U], [-4.4, 0, U], [-3.4, -5, U], [-2.4, -9, U]], marks: [] }, { slot: 'port_cable', w: 8.8, pts: [...down(9.4), [9.2, 4, U], [8.8, 0, U], [8, -5, U], [7.8, -9, U]], marks: [] },
      { slot: 'port_cable', w: 8.8, pts: [[10.6, -46, U], [12.4, -50.6, U], [13.4, -54.6, U], [13.6, -57.6, U], ...up(13.6), [13.6, -61.8, 1.2]], marks: [] }, { slot: 'port_cable', w: 6, pts: [[18.8, -46, U], [21.4, -50.6, U], [23.1, -54.6, U], [23.4, -57.6, U], ...up(23.4), [23.4, -61.8, 1.2]], marks: [] },
      { slot: 'antenna_cable', w: 1.8, material: 'flex_amber', pts: [[33.6, 44.2, 1.45], [34.6, 43.4, 1.3], [35.3, 41.6, 1], [35.6, 39, 0.7], [35.7, 35, 0.5], [35.7, 10, 0.4], [35.7, -20, 0.4], [35.7, -52, 0.4], [35.6, -56, 0.6], [35.1, -58.8, 0.95], [34.3, -60.8, 1.1]], marks: [] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 8, to: 46, at: [17.4, 30.2, 40.6] }],
    cables: [
      { joint: 'screen', w: 8, material: 'flex_amber', pts: [[-1.7, -60.85, -2.85], [-1.7, -60.87, -1.4], [-1.7, -60.95, -0.1], [-1.7, -61.4, 0.75], [-1.7, -62.4, 1.02], [-1.7, -63.4, 1.04]] }, { joint: 'finger', from: 'screen', w: 2.4, material: 'flex_amber', pts: [[-9.7, -69.4, -2.85], [-9.65, -69.4, -1.4], [-9.55, -69.4, -0.1], [-9.15, -69.4, 0.75], [-8.1, -69.4, 1.02]] },
      { joint: 'port', from: 'port_cable', w: 8.8, pts: [[-5.2, 11.2, 1.55], [-5.2, 12.8, 1.52]] }, { joint: 'link', from: 'port_cable', w: 8.8, pts: [[9.4, 11.2, 1.55], [9.4, 12.8, 1.52]] }, { joint: 'port_low', from: 'port_cable', w: 8.8, pts: [[13.6, -62, 1.18], [13.6, -63.3, 1.08]] }, { joint: 'link_low', from: 'port_cable', w: 6, pts: [[23.4, -62, 1.18], [23.4, -63.3, 1.08]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 1.8, material: 'flex_amber', pts: [[33.4, 44.3, 1.46], [32.6, 44.6, 1.5]] }, { joint: 'aerial_low', from: 'antenna_cable', w: 1.8, material: 'flex_amber', pts: [[34.2, -61, 1.1], [34, -62.6, 1.04]] },
      { joint: 'battery', w: 4, pts: [[-14.6, 5.6, 2.8], [-14.6, 6.9, 2.6], [-14.6, 8.4, 2.02], [-14.6, 10, 1.62], [-14.6, 11.8, 1.55]] }, { joint: 'battery_2', from: 'battery', w: 4, pts: [[18.5, 5.6, 2.8], [18.5, 6.9, 2.6], [18.5, 8.4, 2.02], [18.5, 10, 1.62], [18.5, 11.8, 1.55]] },
      { joint: 'flash', from: 'coil', w: 4.4, pts: [[27.4, 24, 2.1], [28.4, 24, 1.95], [29.4, 24, 1.65]] }, { joint: 'buttons_right', w: 1.6, pts: [[-36.4, 10.7, 0], [-36, 10.7, 0.9], [-35.2, 10.7, 1.4], [-33, 10.7, 1.52], [-30.2, 10.7, 1.5]] },
      { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[-4.6, 72.4, 0.3], [-5.05, 72.4, 1], [-5.9, 72.4, 1.42]] },
      { joint: 'camera_main', w: 7, material: 'flex_amber', pts: [[2.6, 26, 0.9], [3.4, 26, 1.35], [4.4, 26, 1.4]] }, { joint: 'camera_wide', w: 6.4, material: 'flex_amber', pts: [[15.6, 28.4, 1.9], [16.4, 28.4, 1.8], [17.4, 28.4, 1.56]] }, { joint: 'camera_zoom', from: 'rear_camera', w: 7, material: 'flex_amber', pts: [[22.2, 52, 0.9], [23, 52, 1.4], [24.2, 52, 1.52]] },
    ],
    covers: [ // coloured seals on the cameras, then the lamp cable on top of the cover, and the small aerial board in the corner
      { slot: 'rear_camera', name: 'seal_main', z: 2.73, t: 0.1, material: 'cable_blue', outline: r(eight(MX, LY, 9.9, 3.6), 0.6), windows: [[MX, LY, 17, 17, 8.4]] }, { slot: 'rear_camera', name: 'seal_wide', z: 2.73, t: 0.1, material: 'tape_red', outline: r(eight(WX, LY, 6.2, 2), 0.5), windows: [[WX, LY, 11, 11, 5.4]] },
      { slot: 'rear_camera', name: 'seal_zoom', z: 2.73, t: 0.1, material: 'cable_blue', outline: r([[ZX - 5.9, ZY - 6.6], [ZX - 2, ZY - 6.6], [ZX - 2, ZY - 7.6], [ZX + 1, ZY - 7.6], [ZX + 1, ZY - 6.6], [ZX + 5.9, ZY - 6.6], [ZX + 5.9, ZY + 6.9], [ZX - 5.9, ZY + 6.9]], 0.4), windows: [[ZX, ZY + 0.2, 10, 11.6, 1.2]] },
      { // lamp and sensors at the top, a cable round the island, colour sensor beside the wide camera
        slot: 'coil', name: 'lamp_cable', z: 2.6, t: 0.14, film: true, material: 'flex_black', outline: r([[-4.8, 64.6], [7.6, 64.6], ...ring(44, -34, 26.4, 0, CY), [21.9, 22], [27.6, 22], [27.6, 26], [24, 26], ...ring(-34, 46, 28.4, 0, CY), [9.6, 68.6], [-4.8, 68.6]], 0.12),
        sheets: [['strip_white', r(box(-4.2, 64.9, 4, 68.3), 1.2), 2.74, 2.82], ['flash_lens', round(-2, 66.6, 1.2), 2.82, 2.86], ['flash_lens', round(1.7, 66.6, 1.2), 2.82, 2.86], ['sensor_window', r(box(5, 65.4, 6.8, 67.6), 0.3), 2.74, 2.84]],
      },
      { slot: 'coil', name: 'sensor_board', z: 2.6, t: 0.2, film: true, material: 'pcb_black', outline: r([[16.2, 28.6], [19.6, 28.6], [19.6, 37], [18.6, 38], [16.2, 38]], 0.4), sheets: [['port_insert', r(box(16.5, 29.2, 19.3, 36.4), 0.5), 2.8, 2.86], ['sensor_window', r(box(17, 33.9, 18.8, 35.7), 0.2), 2.86, 2.89], ['sensor_window', r(box(17, 30, 18.8, 31.8), 0.2), 2.86, 2.89]] },
      { slot: 'sensor_cover', z: 2.3, t: 0.25, material: 'pcb_black', outline: r([[28.6, -61.8], [28.6, -66], [33.6, -66.2], [33.8, -70.6], [32.4, -73.4], [29.6, -74.6], [25.2, -74.6], [24.8, -77.6], [30, -77.2], [33.4, -74.8], [35.6, -71], [35.9, -61.8]], 0.5), boxes: [['nickel_can', 33.4, -63.6, 1.8, 1.8, 2.54, 2.74], ['strip_white', 34.7, -67.6, 1, 1.8, 2.54, 2.66], ['cable_blue', 34.6, -70.2, 0.9, 1.2, 2.54, 2.64], ['strip_white', 30.6, -76, 0.9, 0.9, 2.54, 2.62]] },
    ],
    screws: [...screws('coil', 'coil', COVER, 4.2, 2.4, { post: false }), ...screws('loudspeaker', 'loudspeaker', FOOT, 3.6, 2.33, { under: 0.7, post: false }), ...screws('sensor_cover', 'sensor_cover', EDGE, 3.6, 2.55, { post: false }), ...screws('port', 'port', EARS, 3.4, 0.05, { post: false })],
    screen: { ...I.screen, z: 2.645, driver: { ...I.screen.driver, y: -55 }, films: [['flex_black', box(-29, -78, 29, -61.6)], ['sticker_black', r(box(-7, -72, 3.6, -62.4), 0.4), 0.02], ['flex_amber', r(box(-5.8, -70, 2.4, -62.8), 0.4), 0.04]], sensor: { x: 11, y: 76.6 }, sheet: box(-34, -53, 34, 77) },
    order: {
      parts: {
        coil: { under: glass }, sensor_cover: { under: glass }, loudspeaker: { under: glass }, port_cable: { under: [...loose, 'battery'], bond: ['tape', 1] }, antenna_cable: { under: loose, bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, vibration_motor: { under: foot, bond: ['tape', 1] }, port: { under: foot },
        rear_camera: { under: open, bond: ['tape', 1] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: open }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port', under: ['port'], bond: ['solder', 4] }, ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { screen: foot, finger: foot, port_low: glass, link_low: glass, aerial_low: [...glass, 'sensor_cover'], aerial_1: open, port: open, link: open, battery: open, battery_2: open, flash: glass, buttons_right: open, front_camera: open, camera_main: open, camera_wide: open, camera_zoom: open },
    },
  },

  board: { // edge and plugs from the maker's see-through picture, the cover and the pads of the frame; the screen side is judged
    ...base.board, seed: 179, colour: 'black',
    outline: [[-33.6, 9.6], [34, 9.6], [34.6, 11], [34.6, 69.4], [33, 74.2], [29.4, 77.4], [26.4, 77.4], [26.4, 65.8], [10.6, 65.8], [10.6, 77.4], [5.6, 77.4], [5.6, 68.2], [-5, 68.2], [-5, 77.4], [-28.6, 77.4], [-32.4, 74.6], [-33.8, 70.4], [-33.8, 65.4], [22.8, 65.4], [22.8, 39.2], [3.2, 39.2], [3.2, 15.3], [-33.6, 15.3]],
    openings: [], holes: COVER.filter(([x, y]) => !(x < -20 && y > 30 && y < 60)).map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'port', x: -5.2, y: 13.9, n: 44 }, { joint: 'link', x: 9.4, y: 13.9, n: 44 }, { joint: 'battery', x: -14.6, y: 13.9, n: 12, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: 18.5, y: 13.9, n: 12, W: 2.6, pitch: 0.5 }, { joint: 'flash', x: 31.4, y: 24, n: 26, a: 90 }, { joint: 'buttons_right', x: -28.2, y: 11, n: 6, W: 1.6, a: 90 },
      { joint: 'camera_main', x: 6.6, y: 26, n: 38, a: 90 }, { joint: 'camera_wide', x: 19.6, y: 28.4, n: 40, a: 90 }, { joint: 'camera_zoom', x: 26.4, y: 52, n: 40, a: 90 }, { joint: 'front_camera', x: -8.1, y: 72.4, n: 30, a: 90 }, { joint: 'aerial_1', x: 30.4, y: 44.6, n: 6, W: 1.6, a: 90 },
    ],
    faces: {
      front: { // back of the board: tall shield beside the zoom, shields and a big chip in the lower corner, small radio parts along the top
        density: 0.95,
        chips: [
          { ...chip('power', 27.2, 33, 4.2, 4.6, 'SPM981 A2'), slot: 'power_chip' }, { ...chip('charge', 12.6, 29.8, 6, 5.4, 'SCP77 2003'), slot: 'charge_chip' }, chip('charge2', 12.6, 23.4, 5.2, 5, 'SCP77 2003'), chip('radio_power', 25.6, 23.2, 5, 4.6, 'PMX65Q'), chip('front_end', 31.4, 56.6, 4, 5, 'FEM8245', 0.8), chip('front_end2', -22.4, 70, 5, 3.4, 'FEM5844', 0.8),
          chip('codec', 27.4, 16.2, 3.8, 3.8, 'DSP843'), chip('wireless', 18.4, 36.4, 4.6, 3.8, 'WPR5936'), chip('gyro', 14, 36.4, 2, 2, 'STC1A3', 0.8), chip('sense', 6.2, 36.4, 2, 2.6, '6AXIS', 0.8), chip('sound', 25.4, 40.8, 2.4, 1.8, 'AMP537', 0.6), chip('sound2', 28.4, 41, 1.8, 1.8, 'AMP537', 0.5), chip('top_ic', -17.4, 74.4, 3.4, 3, 'MGW1232', 0.7), chip('gate', -26.4, 75.4, 2, 1.4, 'PM946', 0.5), chip('gate2', -21.4, 75.6, 1.8, 1.4, 'PM616', 0.5), chip('gate3', -11.4, 75.6, 2.2, 1.4, 'PM946', 0.5),
          chip('gate4', 8, 74.8, 2.4, 2.4, 'DPS657', 0.6), chip('gate5', 24.9, 47, 1.6, 2, 'PM946', 0.5), chip('gate6', 32.6, 30, 1.4, 2.4, 'PM616', 0.5), chip('gate7', -22.4, 12.2, 2.4, 3, 'DPS657', 0.6), chip('guard', 25, 12, 1.6, 1.6, 'AMP537', 0.5), chip('guard2', 28.4, 12, 1.4, 1.2, 'AMP537', 0.5), chip('nfc_amp', 30, 19.6, 1.6, 2.2, 'AMP537', 0.5), chip('wifi2', -26.4, 67, 2.4, 1.8, 'FEM5844', 0.6),
          tin('box1', 26.8, 68.2, 2, 1.4, 0.9), tin('box2', 26.8, 66.4, 2, 1.4, 0.9), tin('mic', 8, 67.2, 1.6, 1.4, 0.8), part('code', 12.6, 37.6, 1.6, 1.6, 0.1, 'strip_white'), part('pad', 29.4, 74.8, 2.4, 1.6, 0.12, 'nickel_can'), part('tag', 33.2, 47.6, 1.4, 2.4, 0.8, 'strip_white'),
          gold('coax_spare0', 27.4, 44.2, 1.4, 1.4, 0.6), gold('coax_spare1', 32, 74, 1.3, 1.3, 0.6), ...[[33.6, 52], [33.6, 42.2], [33.4, 35], [33.4, 18.4], [33.2, 67], [-32.6, 68], [-30.2, 75.4], [-24, 75.6], [-14.2, 75.8], [-7.2, 76.2], [7, 76.4], [-19.6, 11], [31, 11]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.1, 1.3)),
        ],
        coils: [{ x: 21.6, y: 33.6, w: 1.2, h: 1.6 }, { x: 24.4, y: 43.4, w: 1.2, h: 1 }, { x: -15.6, y: 67, w: 1.4, h: 1 }, { x: 0, y: 66.8, w: 1.4, h: 1 }, { x: 33, y: 71, w: 1, h: 1.4 }],
        cans: [
          can({ id: 'radio', t: 1.1, pits: [[1.4, 5.2], [-1.4, -5.2]], films: [['graphite_sheet', r(box(29.4, 51.4, 33.6, 62), 0.5)]] }, box(28.9, 50.2, 34.1, 63.4)), can({ id: 'power', t: 1.1, pits: [[-1.7, 3.6], [1.7, -3.6]], films: [['phone_copper', r(box(25.4, 30, 29.2, 36), 0.4)]] }, [[24.7, 28.6], [29.8, 28.6], [29.8, 36.4], [28.8, 37.8], [24.7, 37.8]]),
          can({ id: 'big', t: 1.1, pits: [[-3, 2.6], [3, -2.6]], films: [['graphite_sheet', r(box(22.6, 20, 28.8, 26.4), 0.5)]] }, box(22, 19.4, 29.4, 27)), can({ id: 'charge', t: 0.9, pits: [[-3, 5.4], [3, -5.4]] }, box(8.8, 19.8, 17, 33.4)), can({ id: 'corner', t: 1.1, pits: [[-5, 1.4]], films: [['phone_copper', r(box(-25.6, 68.6, -18.6, 72), 0.4)]] }, box(-28.4, 67.9, -15.8, 72.6)),
        ],
      },
      inner: { // screen side: processor with the memory on it over the bright pad of the frame, storage above it, radio parts along the top
        density: 0.85,
        chips: [
          chip('processor', 20.4, 26.8, 13.6, 12.8, 'QUORK SD8E5', 0.5), { ...chip('ram', 20.4, 26.8, 13, 12.2, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 28.7, y: 50.2, w: 8.6, h: 12, t: 0.95 }, chip('power2', 14.6, 35.2, 3, 1.6, 'PM616', 0.5), chip('power3', 25.8, 35, 4, 1.8, 'PM616', 0.5), chip('power4', 13.2, 12.6, 5, 3.6, 'PMX65Q'), chip('power5', 21.4, 12.6, 5, 3.6, 'PMX65Q'), chip('codec2', 27.6, 12.6, 3, 3.4, 'DSP843'),
          chip('transceiver', 30.4, 64, 5.4, 6, 'TRX735', 0.7), chip('wifi', -24.8, 70.4, 5, 5, 'MGW1232', 0.7), chip('transceiver2', -19, 70.4, 4, 5, 'TRX546', 0.7), chip('front_end3', -24.6, 12.4, 4, 3.2, 'FEM5844'), chip('nfc', -18.6, 12.4, 3, 2.8, 'NFC210', 0.6), chip('sound3', -12.6, 12.4, 2.4, 2.4, 'AMP537'), chip('screen_power', -6, 12.4, 4, 2.6, 'DPS657'), chip('gate0', 7.2, 30, 2.4, 3, 'DPS657', 0.6), chip('gate1', 6.6, 22, 2, 2.4, 'PM946', 0.6), chip('gate2', 8, 74, 2.4, 2.4, 'STC1A3', 0.5), chip('gate3', -10.4, 73.6, 2.4, 3, 'PM946', 0.6), chip('gate4', 27, 41, 3, 2, 'DPS657', 0.6), tin('mic', -10.6, 69, 2.4, 1.8, 0.9),
          ...[[-26, 76.2], [-20, 76.2], [-15, 76.2], [28.4, 75.6]].map(([x, y], i) => gold(`rim${i}`, x, y, 1.6, 1.1, 0.9)), ...[[33.6, 41.6], [33.6, 34], [33.6, 24], [33.6, 17.4], [33.8, 72]].map(([x, y], i) => gold(`rim${i + 4}`, x, y, 0.8, 1.5, 0.9)),
        ],
        coils: [{ x: 6, y: 19.6, w: 1, h: 1.2 }, { x: 24.6, y: 41, w: 1.2, h: 1 }, { x: -7, y: 70.4, w: 1, h: 1.4 }, { x: 0, y: 66.8, w: 1.4, h: 1 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-7.6, 8.4], [7.6, -8.4]], films: [['phone_copper', r(box(12.8, 18, 28.4, 34.4), 0.6)], ['graphite_sheet', r(box(14.4, 20.4, 26.6, 32.6), 1), 0.06]] }, box(12, 16.4, 29.4, 37.2), true),
          can({ id: 'storage', t: 1.35, pits: [[-3.6, 5.4], [3.6, -5.4]], films: [['graphite_sheet', r(box(24.6, 44.6, 32.8, 56), 0.6)]] }, box(23.4, 43, 34, 57.4), true), can({ id: 'radio', t: 1.35, pits: [[-2, 4]], films: [['phone_copper', r(box(27.8, 60.2, 33, 68), 0.5)]] }, box(27, 59, 34, 69.6), true),
          can({ id: 'top', t: 1.35, pits: [[5.2, 2]], films: [['phone_copper', r(box(-27.4, 67.8, -17.6, 73.2), 0.5)]] }, box(-28.4, 66.8, -16.2, 74.4), true), can({ id: 'low', t: 1.35, pits: [[7.6, -1]] }, box(9.8, 10.2, 29.9, 15.2), true), can({ id: 'low2', t: 1.35, pits: [[6, 1]] }, box(-28.6, 10.3, -10.4, 14.6), true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-14.6, 11, 4, 0.6], [26.4, 47, 2, 1], [6.6, 20.6, 2, 0.8]], short: { side: 'front', x: 31.6, y: 28.6 }, scrape: [16, 37.6, 10, 2.4],
  },
};
