// Smallgrain 13 Ultra (names.companies.smallgrain.devices.smallgrain13ultra): the camera phone of the line, with a soft leather-like back that slopes up to a huge round black
// camera island with a gold edge and four cameras. Inside: the biggest camera and the wide one share one steel housing that fills a window in the board; the two zoom cameras ride
// on top of the board's shield. Outside, cover, coil, battery and bottom were measured in press pictures of an opened phone; the board under the cameras is judged.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back). Millimetres.
import { can } from './milkyway22.js';
import { LETTERS } from './smallgrain12.js';
import { spec as base } from './smallgrain13pro.js';
import { spec as small } from './smallgrain14.js';
import { screws } from './milkyway21.js';
const top = 0.6, LOW = -0.1, F = 2.36, G = 2.48, CY = 44.2, MX = -11.8, WX = -15.9, TX = 11.2, ZX = 6.6, I = base.inside;
const COVER = [[-28.4, 72.6], [-12, 73.6], [28.8, 73], [30.4, 47.4], [-28.6, 43.4], [-30, 29.4], [3.4, 67], [-9.8, 26.2], [29.8, 25.4]], EARS = [[-7.2, -74.4], [7, -74.4]], BLACK = [[-31.2, -61.4], [-31, -75], ...EARS], SILVER = [[9.8, -60.4], [26.2, -60.6], [28.9, -74.4]], BLUE = [[-8.4, -66.2]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], r = (o, k) => o.map((q) => [...q, k]);
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const glass = ['back_glass'], open = [...glass, 'coil'], cables = [...open, 'loudspeaker', 'screen_cable'], loose = [...cables, 'port_board', 'port'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };
const arc = (a, b, R, y) => Array.from({ length: 13 }, (_, i) => { const t = (a + (b - a) * i / 12) * Math.PI / 180; return [R * Math.cos(t), y + R * Math.sin(t), 0.6]; });

export const spec = {
  ...base, id: 'smallgrain13ultra',
  size: { w: 74.64, h: 163.18, d: 9.06 }, corner: { r: 8.6, ramp: 0.3 }, glassIn: 3.73,
  frame: { ...base.frame, material: 'phone_frame', flat: 2.6, lip: 3.83, shelf: 3.23 },
  back: { material: 'phone_smallgrain13ultra_back', curve: 1.6, hump: [-3, 17, 1.2] }, screenMaterial: 'phone_smallgrain13ultra_screen', batteryMaterial: 'phone_smallgrain13ultra_battery', boardMaterial: 'phone_smallgrain13ultra_board',
  camera: { // flat round glass on a thin gold ring; the lenses hardly stand out
    ...base.camera, x: 0, y: CY, w: 55, h: 55, r: 27.5, ramp: 0, high: 4.3, soft: 0.9, line: undefined, strokesMaterial: 'lens_ring', strokes: LETTERS(1.2, -3.4, 1.25), ringMaterial: 'lens_ring_dark',
    pills: [[0, 0, 55.5, 55.5, 27.75, 'contact_gold', -1.15, -1.75], [-2.1, -18.6, 3, 3, 1.5, 'flash_lens', 0.03], [2.1, -18.6, 3, 3, 1.5, 'flash_lens', 0.03], [6.8, -18.4, 2.2, 2.2, 1.1, 'sensor_window', 0.03]],
    lenses: [{ name: 'main', x: MX, y: 12.2, r: 7.6, rise: -0.75 }, { name: 'tele', x: TX, y: 12.7, r: 5.8, rise: -0.6 }, { name: 'ultrawide', x: WX, y: -7.4, r: 5.7, rise: -0.6 }, { name: 'zoom', x: 15.6, y: -7, r: 5.8, window: [5, 6.6], rise: -0.6 }],
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 27.8, len: 19.6, w: 1.9 }, { name: 'button_power', side: 'right', y: 6.6, len: 9.8, w: 1.9 }],
    meshes: [...base.sides.meshes.slice(0, 2), { name: 'speaker_mesh_top', side: 'top', r: 0.8, x: [-9.7, -12.3, -14.9, -17.5] }, { name: 'mic_mesh_top', side: 'top', r: 0.55, x: [17] }, { name: 'remote_lamp', side: 'top', r: 0.8, x: [9.2] }],
    bands: { top: [-22, 22], left: [-47.5, 47.5], bottom: [24.8], right: [-47.5, 47.5] },
  },
  variants: small.variants.slice(1).map(({ priceTimes, ram, ...v }, i) => ({ ...v, ram, priceTimes: [1, 1.08, 1.2][i] })),
  colours: { black: { back: '#212224', bump: '#0f1012', metal: '#2c2d30', band: '#1d1e21' }, green: { back: '#5c6656', bump: '#0f1110', metal: '#7d8a78', band: '#626d5e' }, white: { back: '#e9e6df', bump: '#111214', metal: '#cfcfcb', band: '#b0b0ac' } },

  inside: {
    ...I, z: { plate: [-2.78, -2.54], top: 2.5 }, plateMaterial: 'phone_plate',
    plateHoles: [[0, 74.6, 7, 5.4], [33.45, -66.6, 1.2, 9.6, 0.5], [-10.2, -62, 1.3, 5, 0.6], [14.6, 70.6, 10, 8.6]], ribs: [[-14, 22.6, 30, 0.4, 1.2], [-20, -57.8, 20, 0.4, 1]],
    floor: [ // body-coloured metal; a silver plate with an engraved square under the cameras, grey paste where the processor sits, a wide dark heat sheet under the battery
      ['stiffener_steel', r(box(-24.6, 30.4, 0.4, 69), 1.4)], ['alu_inner', r(box(-17, 46, -7, 56), 1), 0.03], ['stiffener_steel', r(box(-15.8, 47.2, -8.2, 54.8), 0.8), 0.06], ['alu_inner', r(box(-14, 49, -10, 53), 0.6), 0.09],
      ['foam_tape', r([[2.2, 30.6], [31.4, 30.6], [31.4, 45], [27.4, 46.6], [27.4, 49.6], [20, 49.6], [20, 57.4], [2.2, 57.4], [2.2, 55.4], [18, 55.4], [18, 47.6], [25.4, 47.6], [25.4, 45], [29.4, 43.6], [29.4, 32.6], [2.2, 32.6]], 0.4)], ['graphite_sheet', r([[4, 35], [10, 34], [16.4, 35.4], [16, 45.6], [9, 46.4], [4, 44]], 1)],
      ['port_insert', r(box(8, 60, 21, 64.6), 0.8)], ['port_insert', r([[-32, 31], [-26.6, 31], [-26.6, 41], [-28, 42.4], [-32, 42.4]], 0.6)], ['port_insert', r(box(-32, 58, -27, 66), 0.6)],
      ['graphite_sheet', r([[-22, -52], [20, -52], [20, -20], [24, -15], [24, 6], [16, 16], [-14, 16], [-22, 8]], 2)], ['sticker_black', r(box(25.4, -40, 29.4, -18), 0.8)], ['sticker_black', r(box(-29.4, -36, -24.4, -4), 0.8)], ['strip_white', r(box(-1.6, -6, 1.6, -2.8), 0.4), 0.04],
      ['port_insert', r(box(-14, -72, -9, -60), 0.6)], ['port_insert', r(box(13, -76, 30, -64), 1)],
    ],
    coil: {
      x: 0, y: -16.3, r: 25, bracket: {
        z: 2.22, sheetZ: 2.96, plateMaterial: 'port_insert', filmMaterial: 'stiffener_steel', springs: [[27.6, 43], [23.4, 70]],
        plates: [[[-32.4, 22.6], [32.8, 22.6], [33.4, 24], [33.4, 70], [29, 76.8], [-26.8, 76.8], [-32.4, 71.6]]],
        cuts: [[[-23.8, 29.3], [21.4, 29.3], [21.4, 45.6], [19.2, 47.4], [19.2, 64.9], [2.8, 64.9], [-2, 69.5], [-24.8, 69.5], [-24.8, 43.4], [-23.8, 42.4]], box(20.6, 25.4, 26.6, 28.4)],
        films: [box(-31.4, 54.4, -26.4, 65.8), box(26.8, 54.6, 31.8, 71), box(27, 39.4, 31, 41.8), box(-22.2, 23.4, -14.8, 28.4), box(10.8, 23.4, 18, 28.4), box(4.4, 74.4, 26, 76.1), box(-6.8, 70.2, -4.2, 72.8), box(-30.8, 23.6, -24.8, 26.8)].map((o) => r(o, 0.3)),
        labels: [['sticker_black', r([[6.2, 65.8], [19.8, 65.8], [19.8, 47.8], [24.8, 47.8], [24.8, 51], [26, 51.6], [26, 73.4], [6.2, 73.4]], 0.6)], ['foil_slate', r(box(-23, 71, -19, 75), 0.3)], ['foil_slate', r(box(-31, 33.6, -26.8, 37.8), 0.3)], ['graphite_sheet', r(box(-25, 75, -13.6, 76.4), 0.4)]],
        patches: [[-31, 48.6, 1.4, 1.4], [-31, 51.4, 1.4, 1.4], [23.4, 38.4, 1.4, 1.4], [23.4, 43.8, 1.4, 1.4], [23.4, 33, 1.4, 1.4], [-15, 72, 1.4, 1.4]],
        sheet: [...arc(-117, -180, 29.5, -16.3), [-29.4, -10, 0.6], [-27.7, 2.4, 1], [-27.7, 22, 1], [23.4, 22, 1], [23.4, 2.4, 1], ...arc(38, -62, 29.5, -16.3), [10.6, -50, 1], [5.4, -58, 0.6], [4.8, -66.6, 0.6], [-1.2, -66.6, 0.6], [-1.8, -58, 0.6], [-10, -50, 1]].reverse(), paper: box(-3, -19.4, 3, -13.4), paperMaterial: 'strip_white', dots: [[16, 11.4, 1]], rings: [[0, -16.3, 25.2, 0.7], [0, -16.3, 13.7, 0.6], [0, -45.6, 1, 0.4]],
      },
    },
    lid: { plain: true, films: [[2, -10, 50, 60, 3], [0, -62, 60, 20, 2]], leads: [], hooks: [], boxes: [['foam_tape', 0, 12, 44, 8, 3.4, 3.52], ['strip_white', 20, -28, 7, 7, 3.42, 3.48], ['foam_tape', 4, -62, 30, 14, 3.4, 3.52], ['foam_tape', -16, 74.6, 20, 2.4, 3.4, 3.52]] },
    battery: {
      foil: false, outline: box(-31.6, -57, 31.7, 21.4), r: 2, z: [-2.36, 2.12], belly: [0, -18], bellyR: [19, 30], guard: [0, 21.4, 0, 40], tape: [],
      sheets: [ // black band over the electronics; wide dotted orange strip marked A on one side, clear ribbed sleeve on the other, white straps across both
        ['sticker_black', box(-30.8, 14.8, 31, 20.8), 0], ['glue_dots_amber', r([[-31, -56], [-20, -56], [-16.6, -51], [-16.6, -38], [-21, -30], [-23, -14], [-23, 6], [-25.4, 14], [-31, 14]], 0.8), 0], ['flex_amber', r(box(-31, -55.4, -28.2, 13.4), 0.4), 1],
        ['foil_slate', box(22.8, -55.6, 31.2, 14.2), 0], ...Array.from({ length: 16 }, (_, i) => ['tape_black', r(box(23.8, -54.2 + i * 4.24, 30.4, -51 + i * 4.24), 0.4), 1]),
        ...[-36.5, -27.7, -11.4, -2, 6.4].flatMap((y) => [['strip_white', r(box(24.4, y, 31, y + 4), 0.3), 2], ['strip_white', r(box(-31, y, -24.4, y + 4), 0.3), 2]]),
      ],
    },
    cameras: [
      { name: 'main', x: MX, y: 56.4, w: 21.4, h: 22.4, z: [-2.9, 2.5], comb: 0, face: 'shield_can', lensR: 6.2 }, { name: 'ultrawide', x: WX, y: 36.9, w: 11.4, h: 11.4, z: [-2.9, 2.5], comb: 0, face: 'shield_can', lensR: 4.3 },
      { name: 'tele', x: TX, y: 57, w: 14.6, h: 14.5, z: [-3.4, -2.02], comb: 0, face: 'shield_can', lensR: 4.4 }, { name: 'zoom', x: ZX, y: 37.4, w: 28.4, h: 14.6, z: [-3.4, -2.02], comb: 0, face: 'shield_can', fold: [8.8, 0.2, 7.4, 10.4] },
    ],
    cameraPlate: [{ square: true, z: 2.85, material: 'stiffener_steel', outline: r([[-22.6, 30.3], [-9.2, 30.3], [-9.2, 43.9], [0.3, 43.9], [0.3, 67], [-1, 68.8], [-23.9, 68.8], [-23.9, 43.9], [-22.6, 43.4]], 0.6), field: [-16, 43.85, 6, 0.8], marks: [] }],
    frontCamera: { x: 0, y: 75, w: 7.6, h: 6.6, z: [-1.95], modules: [{ name: 'camera', x: 0, y: 75, w: 6, h: 5.6, z: 1.6 }] },
    speakers: [
      { // ear speaker beside the zoom camera, under a black film; it also plays music
        slot: 'earpiece', outline: box(9, 66.2, 20.6, 77), z: [0.6, 1.8], mouth: [14.6, 78.6, 9.4, 0.7], deep: [[14.6, 71, 10.6, 9.2, -2.2]], contacts: [], window: [14.6, 71.4, 8.6, 6], boxes: [['foil_slate', 14.6, 68, 9, 1.4, 1.78, 1.86], ['cable_blue', 14.6, 75.8, 9, 0.7, 1.78, 1.86], ['flex_amber', 12, 65.7, 3, 0.8, 0.9, 1.1]], aerials: { boxes: [], rings: [], polys: [] },
      },
      { // three black housings side by side: loudspeaker, port, card reader
        ...I.speakers[1], deep: I.speakers[1].deep.map((d) => [...d.slice(0, 4), -2.3]), window: [-15, -65.8, 5, 8], label: [22, -67.4, 4, 4],
        boxes: [['strip_white', -28.6, -68.6, 1, 11, 2.24, 2.32], ['strip_white', -21, -74.4, 14.4, 1, 2.24, 2.32], ['stiffener_steel', -23.4, -65.6, 9, 13, 2.24, 2.3], ['sticker_black', -8.95, -67.4, 0.5, 19, 2.24, 2.3], ['sticker_black', 9.15, -67.4, 0.5, 11, 2.24, 2.3], ['port_insert', 1.4, -70.2, 11, 8.6, 2.24, 2.36], ['graphite_sheet', 1.4, -73.4, 9, 1.6, 2.36, 2.4], ['port_insert', 14.6, -60.4, 5.6, 2, 2.24, 2.32], ['port_insert', 28.4, -67.4, 3.4, 6.4, 2.24, 2.32], ['stiffener_steel', 12.4, -74.6, 2.4, 0.8, 2.24, 2.3]],
        aerials: { boxes: [[-19, -76.8, 12, 0.9], [18, -76.8, 9, 0.9]], rings: [], polys: [] },
      },
    ],
    motor: { ...I.motor, z: [-2.5, 0.6] },
    portFlex: { ...I.portFlex, board: { ...I.portFlex.board, seed: 140 } },
    leads: [
      { slot: 'port', w: 10.4, pts: [...I.leads[0].pts.slice(0, -2), [9.9, -2, F], [10.2, 3, F], [11.2, 7, F], [13, 11, F], [14, 14.6, F], [14.4, 19, F]], marks: [] },
      { ...I.leads[1], pts: [[13.6, -33, F - 0.05], [13.7, -24, F - 0.05], [13.7, -14, F - 0.05], [13.7, -6, F - 0.05], [13.4, 1, F - 0.05]], marks: [[8, -26, 7, 4, F + 0.06, 'MAIN \u25b2']] }, I.leads[2],
      { slot: 'screen_cable', w: 9, pts: [[-18.6, 22, 2.1], [-18.6, 20.4, 2.4], [-18.5, 18.4, G], [-17.8, 15.6, G], [-16.2, 13.4, G], [-13.6, 12, G], [-10.4, 11.6, G], [5, 11.6, G], [9.4, 11.2, G], [13, 9.6, G], [15.6, 6.8, G], [16.6, 3, G], [16.8, -2, G], [16.8, -36, G], [17.2, -44, G], [18.4, -50, G], [19.4, -53.8, G], [20.2, -56, 2.3], [20.5, -57.6, 1.95], [20.7, -59.4, 1.55], [20.8, -63, 1.48], [20.8, -65.4, 1.4]], marks: [[-6, 11.6, 6, 5, G + 0.08, 'MAIN \u25b2'], [17, -46, 6, 5, G + 0.08, 'SUB \u25bc']] }, // long flat hook: along the top of the battery, then down its side
      wire('strip_white', [[30.6, 33, 1.5], [31.8, 31.8, 1.7], [32.9, 29.6, 1.7], [33.8, 26, 1.5], ...I.leads[4].pts.slice(4)]), wire('flex_black', [[30.1, 41.2, 1.45], [31.2, 39.2, 1.4], [32.2, 36.6, 1.4], [32.6, 34.2, 1.4], ...I.leads[5].pts.slice(4)]),
    ],
    cables: [
      ...I.cables.filter((c) => ['screen', 'finger'].includes(c.joint)).map((c) => ({ ...c, pts: [[...c.pts[0].slice(0, 2), -3.2], ...c.pts.slice(1)] })), ...I.cables.filter((c) => ['port_low', 'link_low', 'aerial_low', 'front_camera'].includes(c.joint)),
      { joint: 'port', w: 10.4, pts: [[14.4, 19.4, F], [14.4, 21.4, 2.25], [14.4, 23.2, 1.9], [14.4, 24.8, 1.52]] }, { joint: 'link', from: 'screen_cable', w: 9, pts: [[-18.6, 22.2, 2.1], [-18.6, 23.8, 1.8], [-18.6, 25.2, 1.52]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, pts: [[30, 41.35, 1.45], [29.6, 41.7, 1.33]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[30.5, 33.05, 1.5], [29.8, 33.2, 1.35]] },
      { joint: 'battery', w: 3.4, pts: [[-28, 18, 2.24], [-11, 18, 2.24], [-6.4, 18.5, 2.24], [-4.8, 19.9, 2.2], [-4.3, 22, 1.95], [-4.2, 24.2, 1.62]] }, { joint: 'battery_2', from: 'battery', w: 3.4, pts: [[13.4, 18, 2.24], [8.8, 18, 2.24], [5.8, 18.5, 2.24], [4.7, 19.9, 2.2], [4.5, 22, 1.95], [4.4, 24.2, 1.62]] },
      { joint: 'flash', from: 'coil', w: 2.2, pts: [[8.6, 23.9, 2.52], [17.4, 23.9, 2.52], [20.4, 23.7, 2.52], [22.4, 23.6, 2.52], [23.4, 24.3, 2.52], [23.7, 25.3, 2.35], [23.7, 26.3, 1.95]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-34.9, 25.8, 0], [-34.5, 25.8, 0.9], [-33.7, 25.8, 1.45], [-32.2, 25.8, 1.6]] },
      { joint: 'camera_main', w: 8, material: 'phone_copper', pts: [[-24.3, 50.2, 0.9], [-25.2, 50.2, 1.4], [-26.5, 50.2, 1.52]] }, { joint: 'camera_wide', w: 7, material: 'flex_amber', pts: [[-22.9, 36.4, 0.9], [-24, 36.4, 1.4], [-25.7, 36.4, 1.52]] },
      { joint: 'camera_tele', w: 7, material: 'flex_amber', pts: [[18.4, 55, 2.3], [19.4, 55, 2.15], [20.2, 55, 1.8], [21, 55, 1.55]] }, { joint: 'camera_zoom', from: 'rear_camera', w: 7, material: 'phone_copper', pts: [[20.7, 37, 2.3], [21.9, 37, 2.15], [22.8, 37, 1.8], [23.7, 37, 1.55]] },
    ],
    covers: [
      { ...I.covers[0] },
      { slot: 'coil', z: 3.06, t: 0.05, film: true, material: 'sticker_black', outline: r([[-24.4, -48.4], [-24.4, -73], [-7.4, -73], [-7.4, -53], [-10.4, -48.4]], 0.8), sheets: [['tape_black', r(box(-23.6, -56, -8.4, -53.6), 0.4), 3.1, 3.13], ['tape_black', r(box(-23.6, -61.6, -8.4, -59.6), 0.4), 3.1, 3.13]] }, // loose shiny heat film over the loudspeaker
      { slot: 'coil', name: 'sensor_flex', z: 3.6, t: 0.05, film: true, material: 'flex_black', outline: r([[0.7, 61], [0.7, 46.2], [6.4, 45.8], [2.6, 30], [5.8, 30], [9.8, 45.4], [18.6, 45.4], [18.6, 49], [3.4, 49], [3.4, 61]], 0.6), sheets: [['strip_white', r(box(-2.6, 70, 5, 73.6), 0.5), 2.38, 2.7], ['sticker_black', r(box(-1.8, 70.5, 4.2, 73.1), 0.3), 2.7, 2.75], ['sensor_window', r(box(-0.2, 70.9, 2.6, 72.7), 0.3), 2.75, 2.8], ['strip_white', r(box(11, 46.4, 17.4, 47), 0.2), 3.64, 3.67], ['strip_white', r(box(12, 47.4, 17.4, 48), 0.2), 3.64, 3.67], ['contact_gold', r(box(1.6, 57, 2.4, 57.8), 0.3), 3.64, 3.67]] }, // thin cable from the light sensor to the lamp, across the cameras
      { slot: 'coil', name: 'lamp_board', z: 3.1, t: 0.2, film: true, material: 'port_insert', outline: r([[-5.6, 21], [-4, 18.6], [7, 18.6], [9.6, 20.8], [9.6, 28.9], [-5.6, 28.9]], 0.8), sheets: [['strip_white', r(box(-5, 23.2, 5, 28.6), 2.6), 3.3, 3.4], ['foil_slate', r(box(4.8, 23.4, 9, 28.4), 0.5), 3.3, 3.36], ['flash_lens', r(box(-3.4, 24.6, -0.8, 27.2), 1.2), 3.4, 3.44], ['flash_lens', r(box(0.8, 24.6, 3.4, 27.2), 1.2), 3.4, 3.44], ['sensor_window', r(box(5.8, 25, 7.8, 27.8), 0.3), 3.36, 3.42]] }, // lamp with two lights and a flicker sensor
    ],
    screws: [...screws('coil', 'coil', COVER, 5.2, 2.37, { post: false }), ...screws('loudspeaker', 'loudspeaker', [...BLACK, ...BLUE], 3.4, 2.27, { under: 0.7, post: false }), ...screws('loudspeaker_silver', 'loudspeaker', SILVER, 3, 2.27, { under: 0.7, post: false })],
    screen: { ...I.screen, z: 3.03 },
    order: {
      ...I.order, parts: { ...I.order.parts, vibration_motor: { under: loose, bond: ['tape', 1] } },
      joints: { ...Object.fromEntries(Object.entries(I.order.joints).filter(([k]) => !['aerial_3', 'aerial_4'].includes(k))), camera_zoom: open },
    },
  },

  board: {
    seed: 139, z: [top, LOW], colour: 'black',
    outline: [[-31.2, 23.4], [32.8, 23.4], [33.5, 25], [33.5, 70], [29, 77], [21.2, 77.2], [21.2, 65.8], [8.4, 65.8], [8.4, 77.2], [5.2, 77.2], [5.2, 71.6], [-3.6, 71.6], [-3.6, 77.2], [-27.6, 77.2], [-32, 73.2], [-32, 24.4]],
    openings: [r([[-23.2, 29.4], [1.2, 29.4], [1.2, 69.2], [-24.6, 69.2], [-24.6, 43.2], [-23.2, 42.8]], 0.6)],
    holes: COVER.map(([x, y]) => ({ x, y, r: 0.8 })),
    sockets: [
      { joint: 'port', x: 14.4, y: 26.4, n: 62 }, { joint: 'link', x: -18.6, y: 26.8, n: 60 }, { joint: 'battery', x: -4.2, y: 26.4, n: 12, W: 2.6, pitch: 0.5 }, { joint: 'battery_2', x: 4.4, y: 26.4, n: 14, W: 2.6, pitch: 0.5 }, { joint: 'flash', x: 23.7, y: 27.9, n: 20 }, { joint: 'buttons_right', x: -30, y: 25.8, n: 8, W: 1.6, a: 90 },
      { joint: 'camera_main', x: -28.3, y: 50.2, n: 46, a: 90 }, { joint: 'camera_wide', x: -27.5, y: 36.4, n: 40, a: 90 }, { joint: 'camera_tele', x: 22.8, y: 55, n: 40, a: 90 }, { joint: 'camera_zoom', x: 25.5, y: 37, n: 40, a: 90 }, { joint: 'front_camera', x: -6.4, y: 74, n: 24, a: 90 },
      { joint: 'aerial_1', ...coax, x: 28.9, y: 42.1, tail: -40 }, { joint: 'aerial_2', ...coax, x: 29, y: 33.3, tail: 0 },
    ],
    faces: {
      front: { // back of the board: one long shield carries the two zoom cameras; two radio shields beside them, one with a dotted steel sheet
        density: 0.9,
        chips: [
          { ...chip('power', 6.4, 59.4, 5.4, 5.4, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 13.4, 59.6, 5.2, 5.2, 'PMX65Q'), chip('power3', 5.6, 53, 4.4, 4, 'PM616'), { ...chip('charge', 12.6, 52.6, 6, 5.4, 'SCP77 2003'), slot: 'charge_chip' }, chip('charge2', 7, 43.4, 5.2, 5, 'SCP77 2003'), chip('charge3', 13.6, 43.4, 5.2, 5, 'SCP77 2003'), chip('wireless', 6, 35, 5, 5, 'WPR5936'), chip('codec2', 13.4, 35, 5, 5, 'DSP843'),
          chip('front_end', 28.4, 55.6, 5, 5, 'FEM8245', 0.8), chip('front_end2', 26.4, 66.4, 4, 4, 'FEM5844'), chip('sound', 23.4, 47, 1.8, 2, 'AMP537', 0.5), chip('sound2', 26.6, 46.8, 1.8, 1.6, 'AMP537', 0.5), chip('nfc_amp', 24, 74, 1.8, 2, 'AMP537', 0.5), chip('switch', 31.6, 36.6, 1.4, 1.6, 'PM616', 0.5), chip('gate', -17.6, 73.8, 1.6, 1.6, 'PM946', 0.45), chip('gyro', -30, 69.2, 1.6, 2, 'STC1A3', 0.8), chip('guard', -26.4, 44.4, 1, 1, 'PM946', 0.45),
          { id: 'hall', x: -29.6, y: 32, w: 1.6, h: 1.2, t: 0.9, finish: 'strip_white', dot: false }, { id: 'light', x: 26.6, y: 74.4, w: 1.6, h: 1.8, t: 0.9, finish: 'strip_white', dot: false }, tin('mic', -21, 73.6, 2.4, 3.6, 0.9), tin('small0', -14.8, 74.2, 1.6, 1.8, 0.6),
          ...[[-24, 75.4], [-9.4, 75.4], [6.8, 75.4], [22.8, 71.6]].map(([x, y], i) => gold(`spring${i}`, x, y, 1.5, 2)), ...[[32.6, 66], [32.6, 63], [32.6, 57], [32.6, 54], [31.8, 30.2], [-31.2, 40], [-31.2, 45.4], [26.8, 24.4]].map(([x, y], i) => gold(`spring${i + 4}`, x, y, 1.1, 1.4)),
          ...[[-26, 71.4], [6.8, 68.2], [-30.6, 55.6], [19.6, 63.8], [32.2, 50.4], [24.8, 30.6]].map(([x, y], i) => gold(`coax_spare${i}`, x, y, 1.3, 1.3, 0.6)),
        ],
        coils: [{ x: -26.8, y: 68.8, w: 1.4, h: 1 }, { x: 20.8, y: 48.2, w: 1.2, h: 1.6 }, { x: -8.8, y: 72.4, w: 1, h: 1.4 }, { x: 28, y: 28.6, w: 1.4, h: 1 }],
        cans: [
          can({ id: 'power', t: 1.35, pits: [[-6.4, 14], [5, 13.6], [-6.6, -14.4], [6.6, -13.6], [0, 1.6]] }, [[2.2, 30], [20.2, 30], [20.2, 46.6], [18.8, 47.8], [18.8, 64.4], [5.6, 64.4], [2.2, 63.4]]),
          can({ id: 'radio', t: 1.35, pits: [[-2.4, 3.6], [2.2, -3.4]] }, [[25.2, 50.2], [31.6, 50.2], [31.6, 60.4], [25.2, 60.4]]), can({ id: 'radio2', t: 1.35, pits: [[2.8, 2.8]], films: [['steel_dots', r(box(23.2, 62.3, 30.6, 69.8), 0.4)]] }, [[22.6, 61.8], [31.4, 61.8], [31.4, 69.4], [29.8, 70.4], [22.6, 70.4]]),
          can({ id: 'corner', t: 1.35, pits: [[-1.2, -3.2]] }, box(-31.4, 57.2, -26.2, 66.6)),
        ],
      },
      inner: { // screen side: processor with the memory on it and storage under one big copper-covered shield, radio parts above it
        density: 0.85,
        chips: [
          chip('processor', 10.4, 38.4, 14, 13, 'QUORK SD8G2', 0.5), { ...chip('ram', 10.4, 38.4, 13.4, 12.4, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: 24.6, y: 38, w: 11, h: 11.5, t: 0.95 }, chip('power4', 6, 52, 4.6, 4.6, 'PMX65Q'), chip('power5', 12.4, 52, 4.4, 4, 'PM616'), chip('codec', 16.6, 47.6, 3, 2, 'DSP843'), chip('screen_power', 5.6, 61.6, 4, 2.6, 'DPS657'),
          chip('transceiver', 26.4, 56, 6.4, 6.4, 'TRX735', 0.7), chip('wifi', 27, 66.4, 5, 4, 'MGW1232', 0.7), chip('front_end3', 14.4, 61.6, 5, 3, 'FEM5844'), chip('front_end4', -28.6, 51.6, 3, 5, 'FEM8245', 0.6), chip('nfc', -28.8, 63, 2.6, 3, 'NFC210', 0.6),
          { id: 'seal', x: -6.4, y: 74, w: 3.4, h: 4.4, t: 0.7, finish: 'tape_red', dot: false, balls: false }, { id: 'light_sensor', x: -6.4, y: 74, w: 2, h: 3.2, t: 1.1, finish: 'sensor_window', dot: false }, chip('secure', 23.4, 73.6, 1.8, 1.8, 'STC1A3', 0.5), chip('amp', -14, 26.4, 2.4, 2.6, 'AMP537', 0.6), { id: 'switch_block', x: -20, y: 26.4, w: 4.6, h: 2.6, t: 0.9, finish: 'port_insert', dot: false }, chip('gate1', -5, 26.4, 1.4, 1.6, 'PM946', 0.5), chip('gate2', 10, 26.4, 2, 1.8, 'PM616', 0.5), chip('gate3', 20, 26.4, 2, 2, 'DPS657', 0.5),
          ...[[-23, 75], [-16, 75], [6.8, 75], [26, 75]].map(([x, y], i) => gold(`rim${i}`, x, y, 1.2, 1.8, 0.9)), ...[[32.6, 66], [32.6, 58], [32.6, 53.6], [32, 26.4], [-31, 34], [-31, 38.6], [-28.6, 26.4]].map(([x, y], i) => gold(`rim${i + 4}`, x, y, 1, 1.7, 0.9)),
        ],
        coils: [{ x: 1.6, y: 26.4, w: 1.6, h: 1 }, { x: 25, y: 26.4, w: 1, h: 1 }, { x: 6.8, y: 69.6, w: 1, h: 1.4 }, { x: -19.4, y: 72, w: 1.2, h: 1 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[13.4, 12.6], [13, -11.4], [1.6, 8.2]], films: [['phone_copper', r([[3.2, 31], [30.6, 31], [30.6, 44.2], [26.8, 45.6], [26.8, 49], [19, 49], [19, 56.6], [3.2, 56.6]], 0.6)], ['graphite_sheet', r([[5, 34], [15, 33.4], [16, 42.6], [5.6, 43.4]], 1), 0.06]] }, [[2.4, 30.2], [31.4, 30.2], [31.4, 44.8], [27.6, 46.2], [27.6, 49.8], [19.8, 49.8], [19.8, 57.4], [2.4, 57.4]], true),
          can({ id: 'low', t: 1.35, pits: [[6, 0.8]] }, box(2.4, 58.8, 19.8, 64.6), true), can({ id: 'radio', t: 1.35, pits: [[-4, 3.8], [4, -3.8]], films: [['phone_copper', box(22.4, 52.2, 30.4, 60)]] }, box(21.4, 51.2, 31.4, 61), true), can({ id: 'radio2', t: 1.35, pits: [[-3.6, 3]] }, box(22.6, 62.4, 31.4, 70.8), true),
          can({ id: 'side', t: 1.35, pits: [[0, -4]] }, box(-31.2, 46, -26, 57), true), can({ id: 'side2', t: 1.35, pits: [[0, 4.6]], films: [['phone_copper', box(-30.6, 58.8, -26.6, 66)]] }, box(-31.2, 58.2, -26, 70.2), true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-4.2, 28.2, 4, 0.8], [27, 46, 2, 1.4], [-26.6, 42.4, 1, 1.4]], short: { side: 'front', x: 21.4, y: 60 }, scrape: [-6, 62, 64, 4],
  },
};
