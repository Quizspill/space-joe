// Mango Slab Air 4 (names.companies.mango.devices.slabair4): the thin tablet of 2020 with flat sides and a screen that nearly fills the front. Glass, touch layer and picture are one piece,
// glued on; it opens like a book to the right. No round key: the fingerprint reader is the long power key on the top edge. Two flat cells, one long board on the right side with an arm
// along the top, loudspeakers at both ends. Measured on straight photos of the real one opened. Millimetres, seen from the front; the camera is seen from behind.
import { screwsOf } from '../resize.js';

const top = -0.75, cover = 0.38, PH = 'PH000', L = top + 1.02; // L = height of a flat cable where it reaches its plug
const FRONT = [[2.7, 99.4]], SHOW = [[76.2, -41.6]], TOUCH = [[75.4, 55.4], [75.4, 39]], BATTERY = [[50.8, -69.4]], CAMERA = [[63.4, 98.4]], BOARD = [[77.6, -78.6], [44.6, 88.3]];
const open = ['screen'], rows = (from, n, pitch) => Array.from({ length: n }, (_, i) => +(from + i * pitch).toFixed(3)), grille = [rows(31.6, 11, 2.6), rows(-57.6, 11, 2.6)];
const chip = (id, x, y, w, h, t, print, more) => ({ id, x, y, w, h, t, ...(print && { print }), ...more }), bright = (id, x, y, w, h, t) => chip(id, x, y, w, h, t, null, { finish: 'nickel_can', dot: false }), gold = (id, x, y, w, h, t = 0.6) => chip(id, x, y, w, h, t, null, { finish: 'contact_gold', dot: false });
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], mm = (id, part, spots, long) => spots.map(([x, y]) => ({ id, part, x, y, mm: long, z: cover + 0.15, under: 0.16, drive: PH }));
const block = (x, y, w = 3.4, h = 3.1, t = 1.5) => [x, y, w, h, t, 'nickel_can']; // small magnets on the floor that hold a folding cover

export const spec = {
  id: 'slabair4', kind: 'tablet',
  size: { w: 178.5, h: 247.6, d: 6.1 }, corner: { r: 14, ramp: 0.1 }, glassIn: 2.35,
  frame: { flat: 2.6, lip: 2.93, inset: 0.35, seat: 0.7, shelf: 2.12, floor: 2.3, wall: 2.5, material: 'phone_frame', back: { flat: 2.5, soft: 0.55 } },
  front: { active: 10.3, curve: 0.3, cut: { w: 3, h: 3, x: 0, y: 118.5, lens: 0, r: 1.35, border: true }, earpiece: { kind: 'none' } },
  back: { material: 'phone_slabair4_back', solid: true, dots: { at: [-4.4, 0, 4.4], y: -107.4, r: 1.6 } },
  camera: { x: -75.5, y: 110.7, w: 12, h: 12, r: 6, high: 0.85, soft: 0.35, foot: 0.25, ramp: 0, material: 'phone_frame', ringMaterial: 'lens_ring_dark', lenses: [{ name: 'main', x: -75.5, y: 0, r: 5, slim: true }], extras: { mic: { x: -63.4, y: 0, r: 0.55, flat: true } } },
  sides: {
    buttonMaterial: 'phone_button', screws: [], bands: { top: [], left: [], bottom: [], right: [] }, port: { w: 9.04, h: 3.26, deep: 7.2, z: 0 }, inlay: { y: 0, len: 46, w: 3.2 },
    buttons: [{ name: 'button_power', side: 'top', x: 66.2, y: 123.8, len: 12.8, w: 2.5, z: 0 }, { name: 'button_volume_up', side: 'right', y: 97.4, len: 8.6, w: 2.2, z: 0 }, { name: 'button_volume_down', side: 'right', y: 87.4, len: 8.6, w: 2.2, z: 0 }],
    meshes: ['bottom', 'top'].flatMap((side) => grille.map((x, i) => ({ name: `speaker_mesh_${side}_${i ? 'left' : 'right'}`, side, r: 0.82, x }))),
  },
  screenMaterial: 'phone_slabair4_screen', batteryMaterial: 'phone_slabair4_battery', boardMaterial: 'phone_slabair4_board',
  variants: [64, 256].map((gb) => ({ id: `gb${gb}`, gb, storage: { print: `STASHA NV-${gb === 64 ? '064' : gb}G` }, ram: { gb: 4, print: 'RIMECO LP4X 4GB' } })),
  colours: Object.fromEntries([['grey', '#6d6e73'], ['silver', '#d9dadc'], ['rosegold', '#e3c4bb'], ['green', '#c3d3bd'], ['skyblue', '#a9c0d4']].map(([k, c]) => [k, { back: c, metal: c, band: c }])),

  inside: {
    z: { plate: [-2.38, -2.22], top: 1.95 }, plateMaterial: 'phone_plate', plateHoles: [],
    ribs: [
      ...[27.7, 32.4, 37.2, 41.8, 46.4].flatMap((x) => [block(x, 108.6), block(-x, 113.4, 3.4, 2)]), ...[31, 36.4, 41.6, 47.2, 52.4].map((x) => block(x, 94.2)), block(27.7, 98.4),
      ...[-97, -101.8, -106.6].flatMap((y) => [block(29.6, y, 6, 3.1), block(58, y)]), ...[69.8, 74, 78.2].map((x) => block(x, -106.6)), ...[-51, -56, -61, -66].flatMap((x) => [block(x, -92), block(x, -98)]), ...[-54, -60, -66].map((x) => block(x, 96)),
      ...[24, -24, 40, -40].map((x) => block(x, -112.6, 8, 2.6, 1.2)), [85.1, 0, 2.2, 40, 3.2, 'nickel_can'], ...[-70, -52, 36, 54].map((y) => [85.4, y, 1.6, 12, 2.8, 'nickel_can']), ...[-80, -62, -44, 44, 62, 80].map((y) => [-85.4, y, 1.6, 12, 2.8, 'nickel_can']),
    ],
    floor: [...[-70, -42, -14, 14].map((x) => ['strip_white', rect(x, -78, x + 9, 80)]), ['graphite_sheet', rect(49, -60, 78, 80)]],
    battery: { outline: rect(-82.5, 1.7, 36.6, 83.8), more: rect(-82.5, -81.9, 36.6, 0.2), r: 1.8, z: [-2.17, 0.3], belly: [-23, 43], bellyR: [40, 32], guard: [41.2, 1, 90, 162], guardParts: 32, tape: [[38, 42.8, 4, 81], [38, -40.9, 4, 81], [-81.6, 42.8, 2, 81], [-81.6, -40.9, 2, 81]] },
    cameras: [{ name: 'main', x: 75.5, y: 110.7, w: 9.6, h: 9.4, z: [-1.4, 1], comb: 0, face: 'graphite_sheet', lensR: 4 }], cameraBars: [],
    frontCamera: { x: 0, y: 118, w: 13, h: 5.6, z: [-1.6], modules: [{ name: 'camera', x: 0, y: 118.4, w: 5.4, h: 5, z: 1.9 }] },
    speakers: [
      { slot: 'loudspeaker', print: 'MSP-SA4', label: [-36, -91.4, 12, 6], outline: rect(-46, -99, -6.2, -84), z: [-2.17, 0.6], vent: [-20, -91.4], contacts: [], steel: { plates: [], holes: [] }, boxes: [['nickel_can', -12.4, -91.4, 8, 10, 0.5, 0.66]] },
      { slot: 'loudspeaker_2', print: 'MSP-SA4', label: [-36, 98.4, 12, 6], outline: rect(-46, 87, -6.2, 109.8), z: [-2.17, 0.6], vent: [-20, 98.4], contacts: [], steel: { plates: [], holes: [] }, boxes: [['nickel_can', -12.4, 98.4, 8, 14, 0.5, 0.66]] },
    ],
    portFlex: {
      z: -2.04, outline: [[-9.2, -119.4], [9.2, -119.4], [9.2, -111], [22.6, -108], [22.6, -93], [62, -93], [66, -89], [66, -78], [50, -78], [50, -84.4], [-3, -84.4], [-4.6, -86], [-4.6, -104], [-9.2, -111]],
      plates: [[0, -113.4, 10, 3.4], [15, -100, 9, 9], [34, -88.6, 14, 6], [58, -87, 8, 5]], mics: [[44.6, -88.6]], tiny: [[3, -98, 0], [3, -99.4, 0], [3, -100.8, 0], [6, -98, 0], [6, -99.4, 0], [6, -100.8, 0], [49, -87.6, 90], [50.4, -87.6, 90]], sockets: [],
    },
    waves: [{ slot: 'wave_right', x: 44.4, y: 116, w: 26, h: 4.4, z: [-2.17, 0.2] }, { slot: 'wave_left', x: -44.4, y: 118, w: 26, h: 4.4, z: [-2.17, 0.2] }],
    buttonStrips: [
      { slot: 'buttons_right', side: 'right', from: 82, to: 103.4, at: [97.4, 87.4], link: [[86.1, 102, 0], [86.2, 109.6, 0], [84.7, 115.5, 0], [80.8, 119.6, 0], [75.4, 121, 0], [73, 121, 0]] },
      { slot: 'buttons_right', name: 'button_power_strip', side: 'top', from: -73, to: -59.4, at: [-66.2] },
    ],
    dock: { x: 0, y: -107.4, w: 13, h: 4.6, z: [-2.2, -2.08] }, tornCable: 'touch',
    fingers: [[-86, 70, 0], [-86, -70, 0]], pads: [[-70, 112, 0], [-70, -112, 0], [64, -112, 0], [20, 100, 0]], antennas: [],
    cables: [
      { joint: 'screen', w: 5, side: [0, 1, 0], pts: [[84.4, -51.8, 0.72], [85.6, -51.8, 0.4], [85.2, -51.8, 0], [82.6, -51.8, 0], [78.9, -51.8, L]] },
      { joint: 'screen_power', from: 'screen', w: 5, side: [0, 1, 0], pts: [[84.4, -65.6, 0.72], [85.6, -65.6, 0.4], [85.2, -65.6, 0], [82.6, -65.6, 0], [78.9, -65.6, L]] },
      { joint: 'touch', from: 'screen', w: 5, side: [0, 1, 0], pts: [[84.4, 47.2, 0.72], [85.6, 47.2, 0.4], [85.2, 47.2, 0], [82.6, 47.2, 0], [78.1, 47.2, L]] },
      { joint: 'speaker', from: 'loudspeaker', w: 1.4, round: true, material: 'port_insert', pts: [[-7, -86, -0.8], [-3, -84.6, -1.2], [4, -83.6, -1.3], [40, -83.6, -1.3], [54, -83.2, -0.9], [58.4, -81.4, -0.2], [59.6, -78.6, L]] },
      { joint: 'speaker_2', from: 'loudspeaker_2', w: 1.4, round: true, material: 'port_insert', pts: [[-7, 90, -0.4], [-5.4, 91, -0.2], [-4.6, 92.6, 0], [-3.6, 93.4, L]] },
      { joint: 'aerial_right', from: 'wave_right', w: 0.8, round: true, material: 'port_insert', pts: [[56, 113.4, -1], [57, 109, -1.6], [57.2, 98, -1.6], [57.2, 94, -0.9], [57.2, 91.2, -0.4]] },
      { joint: 'aerial_left', from: 'wave_left', w: 0.8, round: true, material: 'port_insert', pts: [[-33, 115.4, -1], [-28, 112, -1.9], [-9, 111.4, -1.9], [-5.6, 109, -1.8], [-5.2, 104, -1.8], [-5.2, 92, -1.7], [-5, 89.4, -0.8], [-4.2, 88.2, -0.4]] },
      { joint: 'dock', w: 3, pts: [[7, -107.4, -2.1], [14, -109, -2.1], [26, -109.8, -2.1], [46, -109.8, -2.1], [51.6, -108, -2.1], [53.4, -103, -2.1], [54, -97, -2.1], [57.6, -92.4, -2.1], [64.4, -90, -1.9], [66.4, -85.6, -1.4], [66.4, -82, -0.5], [66.4, -79.8, L]] },
      { joint: 'battery', w: 4, pts: [[44.4, -76.2, -0.8], [46, -76.2, -0.5], [48.4, -76.2, L]] }, { joint: 'buttons_right', w: 2.6, pts: [[85.4, 88.3, 0], [80, 88.3, 0], [75.6, 88.3, L]] },
      { joint: 'camera_main', w: 5, material: 'graphite_sheet', pts: [[71.4, 106.6, -0.3], [71.4, 104.9, 0]] }, { joint: 'front_camera', w: 4, pts: [[5, 115.6, -1.2], [5, 112.6, -0.6], [5, 108, L]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, material: 'stiffener_steel', outline: rect(-3.2, 96.4, 9, 107.4), foam: [[4.6, 104.4, 7, 3]] },
      { slot: 'screen_cover', z: cover, material: 'stiffener_steel', outline: rect(71.6, 36.6, 79.6, 57.8), foam: [[75.4, 47.2, 5, 9]] },
      { slot: 'lower_cover', z: cover, material: 'stiffener_steel', outline: rect(72.6, -72.6, 79.8, -38.6), foam: [[76.2, -51.8, 4.6, 9], [76.2, -65.6, 4.6, 7]] },
      { slot: 'middle_cover', z: cover, material: 'stiffener_steel', outline: rect(47, -80.8, 54.8, -65), foam: [[51, -76.2, 5, 5]] },
      { slot: 'camera_cover', z: cover, material: 'stiffener_steel', outline: rect(60.4, 92.6, 74.8, 104), foam: [[71, 101.6, 6, 3]] },
    ],
    screws: [
      ...mm('cover', 'board_cover', FRONT, 1.2), ...mm('screen_cover', 'screen_cover', TOUCH, 1.1), ...mm('lower_cover', 'lower_cover', SHOW, 1.5), ...mm('battery', 'middle_cover', BATTERY, 1.8), ...mm('camera_cover', 'camera_cover', CAMERA, 1.8),
      ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 1.4, z: top, post: false, drive: PH, headR: 0.95 })), ...screwsOf('port', -0.5, [[7.2, -117.6, 2], [-7.2, -117.6, 2]]),
    ],
    screen: {
      z: 0.75, foil: 'strip_white', sheet: rect(-80, -115, 80, 115),
      films: [
        ['sticker_black', rect(30, -42, 58, 42), 0.02], ['sticker_black', rect(66, -58, 74, 104), 0.02], ['coil_label', rect(46, 45, 57, 50), 0.02], ['flex_black', rect(-77, -112, 77, -98), 0.1], ['flex_black', rect(-79, -120, 79, -113), 0.05], ['sticker_black', rect(-78, 112, 78, 116), 0.05],
        ['nickel_can', rect(28, -106, 44, -101), 0.45], ['nickel_can', rect(-12, -108, 24, -100.6), 0.45], ['sticker_black', rect(9, -107.4, 23.4, -101.2), 0.48], ['nickel_can', rect(-62, -107, -28, -100.6), 0.45], ['sticker_black', rect(-61.4, -106.4, -30, -101.2), 0.48],
        ['flex_black', rect(46, -99, 56, -76), 0.05], ['flex_black', rect(46, -76, 80, -66), 0.05], ['flex_black', rect(72, -58, 82, -44), 0.08], ['flex_black', rect(74, 36, 82, 58), 0.08], ...[-76, -40, 40, 76].map((x) => ['tin_plate', rect(x - 2, -117.6, x + 2, -114.4), 0.07]), ...[-50, -44, -30, 30, 44, 50].map((x) => ['tin_plate', rect(x - 2, 112.8, x + 2, 115.2), 0.07]),
      ],
      driver: { x: 62, y: -105, w: 22, h: 7 }, driverChips: [[-4, 0, 5, 4], [4, 0, 4, 4]], hooks: [], pads: [], sensor: { x: 22, y: 118 },
    },
    order: {
      parts: {
        board_cover: { under: open }, screen_cover: { under: open }, lower_cover: { under: open }, middle_cover: { under: open }, camera_cover: { under: open }, rear_camera: { under: [...open, 'camera_cover'], bond: ['glue', 2] }, front_camera: { under: [...open, 'board_cover'], bond: ['tape', 1] },
        dock: { under: [...open, 'port'], bond: ['tape', 1] }, loudspeaker: { under: open, bond: ['glue', 2] }, loudspeaker_2: { under: open, bond: ['glue', 2] }, wave_right: { under: open, bond: ['tape', 1] }, wave_left: { under: open, bond: ['tape', 1] }, port: { under: open, bond: ['solder', 6] }, buttons_right: { under: open, bond: ['tape', 2] },
        board: { under: [...open, 'board_cover', 'screen_cover', 'lower_cover', 'middle_cover', 'camera_cover', 'port'], bond: ['tape', 4] }, battery: { under: [...open, 'middle_cover'], bond: ['tape', 8] }, board_shield: { on: 'board', under: open, bond: ['solder', 4] },
        ...Object.fromEntries(['ram', 'storage', 'power_chip', 'charge_chip'].map((c) => [c, { on: 'board', under: [...open, 'board_shield'], bond: ['solder', 1] }])),
      },
      joints: { screen: ['lower_cover'], screen_power: ['lower_cover'], touch: ['screen_cover'], speaker: open, speaker_2: open, aerial_right: open, aerial_left: open, dock: open, battery: [...open, 'middle_cover'], buttons_right: open, camera_main: [...open, 'camera_cover'], front_camera: [...open, 'board_cover'] },
    },
  },

  board: {
    seed: 214, z: [top, top - 0.75], fold: { y: 1, dx: 38, down: 24.8 },
    outline: [[46.7, -82], [80.8, -82], [80.8, 85.6], [75, 85.6], [75, 104.6], [59.6, 104.6], [59.6, 91], [9.8, 91], [9.8, 109.8], [-4, 109.8], [-4, 85.6], [46.7, 85.6]],
    holes: [...FRONT, ...SHOW, ...TOUCH, ...BATTERY, ...CAMERA].map(([x, y]) => ({ x, y, r: 1.15 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'screen', x: 76.2, y: -51.8, n: 50, a: 90 }, { joint: 'screen_power', x: 76.2, y: -65.6, n: 40, a: 90 }, { joint: 'touch', x: 75.4, y: 47.2, n: 50, a: 90 }, { joint: 'speaker', x: 59.6, y: -75.6, n: 6, W: 3, pitch: 0.8 }, { joint: 'speaker_2', x: -0.7, y: 93.4, n: 6, W: 3, pitch: 0.8, a: 90 },
      { joint: 'dock', x: 66.4, y: -76.8, n: 16 }, { joint: 'battery', x: 51.2, y: -76.2, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'buttons_right', x: 72.8, y: 88.3, n: 14, a: 90 }, { joint: 'camera_main', x: 71.2, y: 101.6, n: 30 }, { joint: 'front_camera', x: 5, y: 104.8, n: 30 },
      { joint: 'aerial_right', x: 57.2, y: 89, coax: true, tail: 90 }, { joint: 'aerial_left', x: -2.2, y: 88.2, coax: true, tail: 180 },
    ],
    faces: {
      front: {
        density: 0.72, keep: [[46.7, -82, 55.2, -64.6]],
        chips: [
          chip('processor', 64.4, 8, 14.6, 14, 0.5, 'PIT-14'), chip('ram', 64.4, 8, 14, 13.4, 0.42, null, { slot: 'ram', lift: 0.5 }), chip('storage', 57, -21, 14.4, 16, 0.95, null, { slot: 'storage' }), chip('power', 73, -13.4, 9.6, 9.6, 0.65, 'MGP109A', { slot: 'power_chip' }),
          chip('charge', 72.4, -28, 5, 5, 0.6, 'CHG2017', { slot: 'charge_chip' }), chip('helper', 53.6, 26, 8.4, 8.4, 0.7, 'MGS739'), chip('touch', 59.6, 46, 8.4, 10, 0.6, 'MTC-16'), chip('touch_driver', 51, 48, 5, 7, 0.6, 'PM616'), chip('sound', 66, 27, 5.4, 6, 0.6, 'AMP537'),
          bright('radio', 56.4, 72.6, 11.6, 10.4, 0.95), chip('front_end', 69, 74.6, 7, 8.4, 0.6, 'FEM5844'), chip('locator', 70, 65, 5.6, 4.4, 0.6, 'PM946'), chip('port', 59.4, -50, 6, 6, 0.6, 'WPR5936'), chip('lamp', 67.6, -50, 5, 5, 0.6, 'PM946'), chip('secure', 50, 12, 3, 2.8, 0.5, 'STC1A3'), chip('boot', 76.4, 24, 3, 2.6, 0.5, 'NOR80'), chip('motion', 76, 14, 2.4, 2.6, 0.7, '6AXIS'),
          bright('clock', 51.4, -45, 3.4, 5, 0.8), gold('spring_a', 25, 88.3, 2.2, 1.6), gold('spring_b', 36, 88.3, 2.2, 1.6), gold('ground', 78.4, -35.6, 1.4, 1.6, 0.3), gold('ground2', 71.6, -79.4, 2.4, 1.6, 0.3), gold('plug_a', 5.4, 94.4, 4.6, 3.6, 0.5), gold('plug_b', 64, 88.4, 5, 3.4, 0.5),
        ],
        coils: [...[52, 56, 60, 64, 68, 72, 76].map((x) => ({ x, y: -3.2, w: 2.6, h: 2.2, t: 0.85 })), ...[-22.4, -26.4, -30.4].map((y) => ({ x: 77.4, y, w: 2.5, h: 2, t: 0.85 })), ...[50.6, 56.2].map((x) => ({ x, y: 36, w: 4.6, h: 4.6, t: 0.95 })), { x: 67.4, y: 36, w: 4, h: 4, t: 0.95 }],
        cans: [
          { id: 'top', slot: 'board_shield', nr: '_2', x: 62.6, y: 71.9, w: 30.6, h: 26.6, t: 1.08, films: [['graphite_sheet', rect(48.4, 59.8, 76.8, 84)]] },
          { id: 'main', slot: 'board_shield', x: 63.8, y: 9.7, w: 33, h: 96, t: 1.08, outline: [[-16.5, -44], [16, -44], [16, 25], [6, 25], [6, 48], [-16.5, 48]], pits: [[-13, -40], [12, 20]], films: [['graphite_sheet', [[48.5, -33.2], [78.6, -33.2], [78.6, 33.6], [68.8, 33.6], [68.8, 56.6], [48.5, 56.6]]]] },
          { id: 'low', slot: 'board_shield', nr: '_3', x: 59.4, y: -52.6, w: 24.2, h: 34, t: 1.08, outline: [[-12, 17], [-12, -10.6], [-3.4, -10.6], [-3.4, -17], [12.4, -17], [12.4, 17]], films: [['graphite_sheet', [[48.6, -62], [57.2, -62], [57.2, -68.4], [70.6, -68.4], [70.6, -36.8], [48.6, -36.8]]]] },
        ],
      },
      inner: {
        density: 0.3, keep: [[49, -82, 67, -76]],
        chips: [chip('sound2', 52, -56, 4, 4, 0.5, 'AMP537'), chip('sense', 74, 60, 3, 3, 0.45, 'PM616'), chip('mem', 54, 66, 4.6, 5, 0.5, 'NOR80')], coils: [{ x: 74, y: 70, w: 2, h: 1.4, t: 0.6 }],
        cans: [{ id: 'low', x: 63.6, y: 2, w: 28, h: 62, t: 0.6, films: [['graphite_sheet', rect(51, -27.6, 76, 31.6)]] }, { id: 'high', x: 64, y: 74, w: 14, h: 14, t: 0.6 }],
      },
    },
    wet: 'touch', wetSpots: [[75.4, 40.6, 2, 5], [62, -72, 6, 1.6], [76, -59.4, 4, 1.4]], short: { side: 'front', x: 57, y: -78.6 }, scrape: [70, -76, 40, 5],
  },
};
