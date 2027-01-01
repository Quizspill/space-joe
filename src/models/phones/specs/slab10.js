// Mango Slab 10 (names.companies.mango.devices.slab10): the plain tablet of 2022, new body with flat sides, strong colours and no round key. The touch glass is glued on and opens to the right;
// the picture panel lies under it on ten screws along the long sides. The front camera sits in the middle of the long right side. Two flat cells on four pull-out strips, one long board
// on the right that carries the charge port on its own ribbon. Measured on straight photos of the real one opened. Millimetres, seen from the front; the camera is seen from behind.
import { spec as A } from './slabair4.js';
import { screwsOf } from '../resize.js';

const top = -1.2, cover = -0.07, PH = 'PH000', L = top + 1.02, C = top + 0.35; // L, C: height of a flat cable and of a round aerial plug's wire
const lid = ['screen'], open = ['screen', 'lcd'], LOWER = [[78, -72.4], [76.6, -36.9]], FRONT = [[76.5, -17.9], [76.5, -2.2]], TOUCH = [[76.5, 37.2], [76.5, 55.2]], BATTERY = [[50.8, -71.8]], DOCK = [[51.4, 6.6]], CAMERA = [[67.4, 98]];
const chip = (id, x, y, w, h, t, print, more) => ({ id, x, y, w, h, t, ...(print && { print }), ...more }), bright = (id, x, y, w, h, t) => chip(id, x, y, w, h, t, null, { finish: 'nickel_can', dot: false }), gold = (id, x, y, w, h, t = 0.6) => chip(id, x, y, w, h, t, null, { finish: 'contact_gold', dot: false });
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], mm = (id, part, spots, long) => spots.map(([x, y]) => ({ id, part, x, y, mm: long, z: cover + 0.15, under: 0.16, drive: PH }));
const wire = (joint, from, w, pts, material = 'port_insert') => ({ joint, from, w, round: true, material, pts }), magnet = (x, y, w, h, t = 1.6) => [x, y, w, h, t, 'nickel_can'], plain = { contacts: [], steel: { plates: [], holes: [] } };
const plate = (slot, outline, foam = []) => ({ slot, z: cover, material: 'stiffener_steel', outline, foam });

export const spec = {
  id: 'slab10', kind: 'tablet',
  size: { w: 179.5, h: 248.6, d: 7 }, corner: { r: 14, ramp: 0.1 }, glassIn: 2.8,
  frame: { ...A.frame, flat: 3, lip: 3.38, shelf: 2.55, floor: 2.75, back: { flat: 2.9, soft: 0.6 } },
  front: {
    active: 10.85, lit: [157.8, 227.05], curve: 0.3, cut: { w: 3, h: 3, x: 84.3, y: 0, lens: 0, r: 1.35, border: true }, earpiece: { kind: 'none' },
    lcd: {
      z: [0.5, 2.4], w: 162.4, h: 232, ear: 4.4, label: [-50, -98, 20, 9, 'LCD-109R'], driver: { x: 6, y: -109.6, w: 108, h: 8, chips: [[-30, 0.4, 9, 3.4, 'TCN-77'], [8, 0.4, 5, 4.6, 'PM946'], [30, 0.4, 4.4, 4.4, 'MGS739']] },
      tapes: [['tape_black', 0, 114.6, 158, 2.4], ['tape_black', -79.8, 0, 2.2, 226], ['tape_black', 79.8, 0, 2.2, 226], ['tape_black', 0, -103, 150, 3], ['sticker_black', -66, -109.6, 24, 8], ['strip_white', -72, 96, 6, 12]],
    },
  },
  back: { material: 'phone_slab10_back', solid: true },
  camera: { ...A.camera },
  sides: {
    ...A.sides, dots: { at: [-4.4, 0, 4.4], r: 1.6, z: 0 }, inlay: undefined,
    buttons: [{ name: 'button_power', side: 'top', x: 67.4, y: 124.3, len: 12.8, w: 2.6, z: 0 }, { name: 'button_volume_up', side: 'right', y: 96, len: 8.6, w: 2.3, z: 0 }, { name: 'button_volume_down', side: 'right', y: 86, len: 8.6, w: 2.3, z: 0 }],
  },
  screenMaterial: 'phone_slab10_screen', batteryMaterial: 'phone_slab10_battery', boardMaterial: 'phone_slab10_board',
  variants: A.variants,
  colours: Object.fromEntries([['blue', '#4c83c9'], ['pink', '#e8808d'], ['yellow', '#efd25c'], ['silver', '#dadcde']].map(([k, c]) => [k, { back: c, metal: c, band: c }])),

  inside: {
    z: { plate: [-2.83, -2.67], top: 2.3 }, plateMaterial: 'phone_plate', plateHoles: [],
    ribs: [
      ...[[28.4, 6.6], [22.4, 4.6], [-20, 4.6], [-26, 5.8], [-31.4, 4.6]].map(([y, h]) => magnet(85.2, y, 2, h, 3.4)), ...[73, 35, -42, -76].map((y) => [-84.4, y, 3.6, 11, 1.6, 'sticker_black']),
      magnet(-17, -106.6, 9, 8.6), magnet(44.4, -102.8, 4.8, 4.6), magnet(50, -102.8, 4.8, 4.6), magnet(55.4, -105, 4.6, 9), magnet(60.8, -105, 4.6, 9), magnet(75.6, -103.2, 10.6, 6),
      ...Array.from({ length: 8 }, (_, i) => [12.4 + i * 4.1, 90, 3.4, 2.8, 1.6, 'tape_black']), [-2.6, 114.4, 8, 3.6, 1.8, 'tape_black'], [-64, -102.4, 24, 1, 0.5, 'phone_plate'], [30, -113, 30, 1, 0.5, 'phone_plate'],
    ],
    floor: [['graphite_sheet', rect(50, -76, 80, 88)], ['graphite_sheet', rect(-70, -74, 30, -6)], ['graphite_sheet', rect(-70, 8, 30, 76)]],
    battery: {
      outline: rect(-79, 1.7, 36.4, 83), more: rect(-79, -81.4, 36.4, 0.3), r: 1.8, z: [-2.4, 0.15], belly: [-21, 42], bellyR: [40, 32], guard: [41.4, 0.8, 90, 162], guardParts: 32, tape: [[37.8, 42.4, 4, 80], [37.8, -40.6, 4, 80], [-78.1, 42.4, 2, 80], [-78.1, -40.6, 2, 80]],
      strips: [60, 22, -17, -55].map((y) => [-36, y, 84, 13, -79.1, y, 180]),
    },
    cameras: [{ name: 'main', x: 75.5, y: 110.7, w: 9.6, h: 9.4, z: [-1.85, 0.25], comb: 0, face: 'graphite_sheet', lensR: 4 }], cameraBars: [],
    frontCamera: { x: 84.3, y: 0, w: 5.2, h: 9, z: [-1.6], modules: [{ name: 'camera', x: 84.3, y: 0, w: 5.2, h: 7.4, z: 1.44 }] },
    speakers: [
      { slot: 'loudspeaker', print: 'MSP-S10', label: [-68, -91, 9, 4.5], outline: rect(-82, -98.8, -2.4, -83.2), z: [-2.6, 0.2], track: [-41.4, -91, 28, 12.8, 4.6], vent: [-41.4, -91], ...plain, boxes: [['tape_black', -57.4, -91, 1.8, 11.6, 0.15, 0.32], ['graphite_sheet', -16, -91, 15, 11.6, 0.15, 0.26]] },
      {
        slot: 'loudspeaker_2', print: 'MSP-S10', label: [-71, 104, 9, 4.5], outline: [[-70, 88.2], [-7, 88.2], [-5.2, 90], [-5.2, 108], [-8.6, 111], [-12, 111.6], [-12, 116], [-84, 116], [-84, 93.6], [-70, 93.6]], z: [-2.6, 0.2], track: [-44.6, 101.6, 28, 13.6, 4.8], vent: [-44.6, 101.6], ...plain,
        boxes: [['tape_black', -61.4, 101.6, 2.6, 14, 0.15, 0.32], ['tape_black', -28, 101.6, 2.6, 13, 0.15, 0.32], ['tape_black', -43, 92.2, 14, 2.2, 0.15, 0.32], ...[-57, -52.6, -48.2, -43.8, -29, -24.6, -20.2].map((x) => ['stiffener_steel', x, 113.6, 3.6, 3, 0.15, 0.34])],
      },
      { slot: 'loudspeaker_2', nr: '_small', outline: rect(9.8, 92.2, 57.6, 116), z: [-2.6, 0.2], vent: [20, 97], ...plain, boxes: [['port_insert', 3.8, 100.2, 12.6, 15.6, -2.4, -0.4], ['graphite_sheet', 33, 102.6, 42, 15, 0.15, 0.26], ...[38, 42.4, 46.8, 51.2, 55].map((x) => ['stiffener_steel', x, 113.6, 3.4, 3, 0.15, 0.34])] },
    ],
    portFlex: {
      z: -2.5, outline: [[-9.2, -119.6], [9.2, -119.6], [9.2, -111.4], [7, -109.8], [7, -103.4], [13.4, -96.4], [70.4, -96.4], [72, -94.8], [72, -78.4], [57.8, -78.4], [57.8, -84.2], [0.4, -84.2], [-1.4, -86], [-1.4, -98], [-7.4, -101], [-7.4, -109.8], [-9.2, -111.4]],
      plates: [[0, -114, 13, 4.2]], mics: [], tiny: [[13.4, -85.6, 90], [13.4, -87.2, 90], [-5.6, -112.8, 0], [5.6, -112.8, 0]], sockets: [{ joint: 'speaker', x: 8, y: -87.4, n: 6, W: 3, pitch: 0.8, a: 90 }],
    },
    waves: [{ slot: 'wave_left', x: -52, y: 119.8, w: 15.6, h: 2.8, z: [-2.6, 0.2], material: 'port_insert' }, { slot: 'wave_top', x: -23.4, y: 119.8, w: 13.6, h: 2.8, z: [-2.6, 0.2], material: 'port_insert' }, { slot: 'wave_right', x: 39.4, y: 119.8, w: 20, h: 2.8, z: [-2.6, 0.2], material: 'port_insert' }],
    buttonStrips: [{ slot: 'buttons_left', side: 'right', from: 78.6, to: 99.6, at: [96, 86] }, { slot: 'buttons_right', side: 'top', from: -76, to: -58.6, at: [-67.4] }],
    dock: { x: -85.2, y: 0, w: 2.6, h: 14, z: [-2.4, 1.6] }, tornCable: 'touch',
    fingers: [[-86.4, 100, 0], [-86.4, -108, 0]], pads: [[-60, -112, 0], [60, -113, 0], [-40, -106, 0]], antennas: [],
    cables: [
      { joint: 'lcd', from: 'lcd', w: 6.4, pts: [[56, -106, 0.18], [56, -101, 0.06], [56.6, -86, 0.04], [59, -76, 0.04], [64, -69, 0.04], [70, -66, 0.04], [74, -65.2, -0.1], [75.5, -65, L]] },
      { joint: 'touch', from: 'screen', w: 5, side: [0, 1, 0], pts: [[84, -48.2, 2.35], [85.4, -48.2, 1.5], [85.2, -48.2, 0.5], [83.4, -48.2, -0.1], [80.7, -48.2, L]] },
      { joint: 'touch_2', from: 'screen', w: 5, side: [0, 1, 0], pts: [[84, 46.2, 2.35], [85.4, 46.2, 1.5], [85.2, 46.2, 0.5], [82.6, 46.2, -0.1], [79.2, 46.2, L]] },
      { joint: 'light_sensor', from: 'screen', w: 3, side: [0, 1, 0], pts: [[84, -13.2, 2.35], [85.4, -13.2, 1.5], [85.2, -13.2, 0.5], [82.6, -13.2, -0.1], [79.4, -13.2, L]] },
      { joint: 'front_camera', w: 3, pts: [[84, -4.2, -1.2], [83.8, -5.6, -1.1], [82.4, -6.8, -0.8], [81, -7, -0.4], [79.4, -7, L]] },
      wire('speaker', 'loudspeaker', 0.9, [[-3.4, -86.8, 0], [-1, -88.6, -0.6], [0.4, -92.4, -1.3], [2, -94, -1.5], [3.6, -92.6, -1.4], [4, -89.4, -1.3], [5.1, -87.4, -1.5]], 'strip_white'),
      wire('speaker_2', 'loudspeaker_2', 1, [[-7, 88.9, 0], [-5, 88, -0.8], [0, 87.1, -1.6], [20, 87, -1.7], [42, 87.2, -1.6], [46, 88.6, -0.9], [48.2, 89.4, -0.3], [49.1, 89.4, L]], 'strip_white'),
      wire('aerial_left', 'wave_left', 0.8, [[-60, 119.4, -1.6], [-64.6, 119.8, -2], [-76, 118.6, -2.1], [-83.6, 113.6, -2.1], [-85.9, 106, -2.1], [-85.9, 92, -2.1], [-83.4, 86.8, -2.1], [-77, 84.9, -2.1], [44, 84.9, -2.1], [48.4, 83.6, -1.4], [50.2, 79.6, -0.6], [50.4, 70, -0.6], [50.4, 60.6, C]]),
      wire('aerial_top', 'wave_top', 0.8, [[-16.4, 119, -1.6], [-11.4, 117.6, -2], [-7.4, 113.6, -2], [-4, 109.6, -2], [-3.9, 94, -2], [-3, 88.6, -2], [0, 86.2, -2], [44, 85.9, -2], [49.4, 85, -1.2], [51.8, 81.6, -0.6], [52.4, 76, -0.6], [52.6, 64, -0.6], [54, 60, -0.6], [56.4, 58.5, -0.6], [58.8, 58.3, C]]),
      wire('aerial_right', 'wave_right', 0.8, [[49.6, 119, -1.6], [55, 118, -2], [58.4, 114.6, -2], [58.9, 108, -2], [58.9, 95, -1.9], [58.4, 92.6, -1], [56.8, 89, -0.3], [54.4, 85, -0.3], [53.7, 79, -0.3], [53.7, 69, -0.2], [55.2, 64.6, -0.1], [58.6, 62.2, -0.1], [63, 61.2, -0.1], [66, 59.4, -0.4], [68.3, 58.3, C]]),
      { joint: 'dock', w: 6, side: [0, 1, 0], pts: [[-84.2, 0.1, -2], [-83, 0.1, -2.4], [-81, 0.1, -2.54], [-70, 0.1, -2.56], [44, 0.1, -2.56], [46.6, 0.1, -2.3], [47.9, 0.1, -1.2], [48.4, 0.1, -0.4], [48.7, 0.1, L]] },
      { joint: 'battery', w: 4, side: [0, 1, 0], pts: [[45, -77, -1], [46.6, -77, -0.7], [50, -77, L]] },
      { joint: 'camera_main', w: 5, material: 'graphite_sheet', pts: [[72, 106.6, -0.6], [72, 104, -0.3], [71.8, 102, L]] },
      { joint: 'buttons_left', w: 2, pts: [[86.4, 98.4, 0], [85.4, 100, -0.2], [83, 100.6, -0.3], [79.5, 100.6, L]] }, { joint: 'buttons_right', w: 3.4, side: [1, 0, 0], pts: [[64.4, 121, 0], [64.4, 119, -0.9], [64.4, 116, -1.2], [64.4, 108.4, -1], [64.4, 106.6, -0.5], [64.4, 105.4, L]] },
    ],
    covers: [
      plate('board_cover', rect(74.2, -20.2, 79.3, 0.1), [[76.7, -13.2, 3, 4], [76.7, -7, 3, 4]]), plate('screen_cover', rect(72.6, 35.7, 81.2, 57.4), [[76.5, 46.2, 4.6, 9]]),
      plate('lower_cover', [[75.3, -74.6], [81.4, -74.6], [81.4, -35], [74.4, -35], [74.4, -56.6], [75.3, -57.6]], [[78.2, -65, 4, 9], [78.2, -48.2, 4, 11]]),
      plate('middle_cover', rect(49.3, -80.6, 57, -63.9), [[52.6, -77, 4, 4], [55, -67, 2.6, 3]]), plate('sensor_cover', rect(49.3, -4.8, 55.6, 11.4), [[51.4, 0.1, 3.4, 6]]),
      { ...plate('camera_cover', rect(60.6, 91.8, 74, 104.2), [[71.7, 95.9, 3, 5], [64, 102.6, 5, 2]]), ridges: [93.6, 102.4].flatMap((y) => [62.6, 67, 71.4].map((x) => [x, y, 3.4, 2.6])) },
    ],
    screws: [
      ...[...[82, 47.4, 13.2, -23, -59.4, -96].map((y) => [-85.2, y, 3.2]), ...[104, 38.4, -38, -103].map((y) => [85.2, y, 3.5])].map(([x, y, long]) => ({ id: 'lcd', part: 'lcd', x, y, mm: long, z: 1.5, under: 0.27, drive: PH, headR: 1.15 })),
      ...mm('cover', 'board_cover', FRONT, 1.1), ...mm('screen_cover', 'screen_cover', TOUCH, 1.1), ...mm('lower_cover', 'lower_cover', LOWER, 1.1), ...mm('battery', 'middle_cover', BATTERY, 1.7), ...mm('sensor_cover', 'sensor_cover', DOCK, 1.7), ...mm('camera_cover', 'camera_cover', CAMERA, 1.7),
      ...screwsOf('port', -1, [[7.2, -117.8, 2], [-7.2, -117.8, 2]]), ...screwsOf('wave_left', 0.2, [[-61.6, 119.8, 2], [-42.4, 119.8, 2]]), ...screwsOf('wave_top', 0.2, [[-32, 119.8, 2], [-14.8, 119.8, 2]]), ...screwsOf('wave_right', 0.2, [[27.6, 119.8, 2], [51.2, 119.8, 2]]),
    ],
    touch: {
      boxes: [
        ...[96, 76, -76, -100].map((y) => ['nickel_can', 84.4, y, 2, 13, 0.7]), ['nickel_can', 84.4, 27, 2, 20, 0.7], ['nickel_can', 84.4, -25, 2, 14, 0.7], ...[100, 62, 30, -32, -64, -100].map((y) => ['nickel_can', -84.2, y, 1.8, 16, 0.7]),
        ['flex_black', 83.6, -13.2, 3, 11, 0.12], ['contact_gold', 84, -12.4, 1.6, 3, 0.4], ['flex_black', 83.6, -48.2, 2.6, 16, 0.12], ['flex_black', 83.6, 46.2, 2.6, 16, 0.12], ['graphite_sheet', -40, 118.4, 60, 3, 0.1], ['graphite_sheet', 40, 118.4, 60, 3, 0.1], ['graphite_sheet', -40, -118.4, 60, 3, 0.1], ['graphite_sheet', 40, -118.4, 60, 3, 0.1],
      ],
      tiny: [[-10, 116.2, 10], [20, 116.2, 10]],
    },
    order: {
      parts: {
        lcd: { under: lid }, board_cover: { under: open }, screen_cover: { under: open }, lower_cover: { under: open }, middle_cover: { under: open }, sensor_cover: { under: open }, camera_cover: { under: open }, rear_camera: { under: [...open, 'camera_cover'], bond: ['glue', 2] }, front_camera: { under: [...open, 'board_cover'], bond: ['tape', 1] },
        dock: { under: [...open, 'battery'], bond: ['tape', 1] }, loudspeaker: { under: open, bond: ['glue', 2] }, loudspeaker_2: { under: [...open, 'wave_left', 'wave_top', 'wave_right'], bond: ['glue', 3] }, wave_left: { under: open }, wave_top: { under: open }, wave_right: { under: open }, port: { under: open, bond: ['solder', 6] },
        buttons_left: { under: open, bond: ['tape', 2] }, buttons_right: { under: [...open, 'camera_cover'], bond: ['tape', 2] },
        board: { under: [...open, 'board_cover', 'screen_cover', 'lower_cover', 'middle_cover', 'sensor_cover', 'camera_cover', 'port'], bond: ['tape', 4] }, battery: { under: [...open, 'middle_cover', 'battery_strip'], bond: ['tape', 1] }, board_shield: { on: 'board', under: open, bond: ['solder', 5] },
        ...Object.fromEntries(['ram', 'storage', 'power_chip', 'charge_chip'].map((c) => [c, { on: 'board', under: [...open, 'board_shield'], bond: ['solder', 1] }])),
      },
      joints: {
        lcd: ['screen', 'lower_cover'], touch: open.concat('lower_cover'), touch_2: open.concat('screen_cover'), light_sensor: open.concat('board_cover'), speaker: open, speaker_2: open, aerial_left: open, aerial_top: open, aerial_right: open, dock: [...open, 'sensor_cover'], battery: [...open, 'middle_cover'],
        buttons_left: open, buttons_right: [...open, 'camera_cover'], camera_main: [...open, 'camera_cover'], front_camera: [...open, 'board_cover'],
      },
    },
  },

  board: {
    seed: 222, z: [top, top - 0.75], fold: { y: 10.8, dx: 36, down: 0.4, pad: 37 },
    outline: [[49, -82], [59, -82], [59, -80], [81.5, -80], [81.5, -4.8], [79.6, -3.2], [79.6, 5.6], [81.5, 7.4], [81.5, 91.4], [74, 91.4], [74, 97.8], [81.5, 97.8], [81.5, 104.2], [60.2, 104.2], [60.2, 91.4], [49, 91.4]],
    holes: [...LOWER, ...FRONT, ...TOUCH, ...BATTERY, ...DOCK, ...CAMERA].map(([x, y]) => ({ x, y, r: 1.15 })),
    sockets: [
      { joint: 'lcd', x: 78.2, y: -65, n: 46, a: 90 }, { joint: 'touch', x: 78, y: -48.2, n: 60, a: 90 }, { joint: 'light_sensor', x: 76.7, y: -13.2, n: 18, a: 90 }, { joint: 'front_camera', x: 76.7, y: -7, n: 16, a: 90 }, { joint: 'touch_2', x: 76.5, y: 46.2, n: 46, a: 90 },
      { joint: 'speaker_2', x: 52, y: 89, n: 6, W: 3, pitch: 0.8, a: 90 }, { joint: 'dock', x: 51.4, y: 0.1, n: 22, a: 90 }, { joint: 'battery', x: 52.8, y: -77, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'camera_main', x: 71.6, y: 99.4, n: 26 }, { joint: 'buttons_right', x: 64, y: 102.6, n: 22 }, { joint: 'buttons_left', x: 76.8, y: 100.8, n: 12, a: 90 },
      { joint: 'aerial_left', x: 50.5, y: 58.3, coax: true, tail: 90 }, { joint: 'aerial_top', x: 60.9, y: 58.3, coax: true, tail: 180 }, { joint: 'aerial_right', x: 70.4, y: 58.3, coax: true, tail: 180 },
    ],
    faces: {
      front: {
        density: 0.74, keep: [[49, -82, 57.4, -63.6], [49, -5, 56, 11.6], [49, 59, 54.6, 91.4]],
        chips: [
          chip('processor', 63.3, -13.7, 15, 13.6, 0.5, 'PIT-14'), chip('ram', 63.3, -13.7, 14.4, 13, 0.42, null, { slot: 'ram', lift: 0.5 }), chip('storage', 64.4, 4.2, 13.6, 10.6, 0.95, null, { slot: 'storage' }), chip('power', 63.5, -28.2, 8.4, 8.4, 0.65, 'MGP109A', { slot: 'power_chip' }),
          chip('charge', 63.6, -65.2, 6.2, 6.2, 0.6, 'CHG2017', { slot: 'charge_chip' }), chip('port', 53.4, -59.8, 4.4, 4.8, 0.6, 'WPR5936'), chip('helper', 58.6, -50.4, 5.2, 4.6, 0.7, 'MGS739'), chip('lamp', 70.4, -61, 3, 3, 0.6, 'PM946'),
          chip('touch', 75.5, 18.6, 8.4, 8.2, 0.7, 'MTC-16'), chip('touch_driver', 75.5, 28.6, 8.2, 8.2, 0.7, 'PM616'), chip('sound', 52.6, 17, 4, 4.4, 0.6, 'AMP537'), chip('motion', 66.2, 29.6, 2.4, 2.6, 0.7, '6AXIS'), chip('secure', 66.4, 18.4, 3, 2.8, 0.5, 'STC1A3'), chip('boot', 52.8, 31, 3, 2.6, 0.5, 'NOR80'),
          bright('radio', 55.9, 42, 9.4, 9.4, 0.95), chip('front_end', 54, 52, 4.4, 3.8, 0.6, 'FEM5844'), chip('locator', 67.4, 42, 3.6, 3.6, 0.6, 'PM946'), bright('clock', 67.6, 50.4, 3, 2.4, 0.8),
          gold('pad_a', 57.7, 71.6, 6, 8, 0.4), gold('pad_b', 57.7, 80, 6, 6.2, 0.4), gold('pad_c', 62.9, 95.6, 4.2, 6.6, 0.4), gold('ground', 75.4, -76.4, 1.4, 1.6, 0.3), gold('ground2', 79.8, 88, 1.4, 1.6, 0.3),
        ],
        coils: [...[-52.6, -47.4].map((y) => ({ x: 65, y, w: 4.4, h: 4.4, t: 0.95 })), { x: 70.6, y: -50.6, w: 3.4, h: 4.4, t: 0.95 }, { x: 58.6, y: -58.2, w: 4, h: 4, t: 0.95 }, ...[52.4, 56.2, 60, 63.8, 67.6].map((x) => ({ x, y: -42.4, w: 2.6, h: 2.2, t: 0.85 })), ...[22.6, 27].flatMap((y) => [57.6, 61.8].map((x) => ({ x, y, w: 3.2, h: 3.2, t: 0.95 }))), ...[53.2, 56.6, 70.6].map((x) => ({ x, y: -23.6, w: 2.4, h: 2, t: 0.85 }))],
        cans: [
          { id: 'low', slot: 'board_shield', nr: '_2', x: 61.6, y: -56.2, w: 23.6, h: 33.6, t: 1.08, outline: [[-11.6, 16.8], [-11.6, -6.6], [-3.7, -6.6], [-3.7, -16.8], [11.6, -16.8], [11.6, 16.8]], films: [['strip_white', [[51, -61.8], [59, -61.8], [59, -72], [72.2, -72], [72.2, -40.4], [51, -40.4]]]] },
          { id: 'main', slot: 'board_shield', x: 61.6, y: -12.9, w: 24, h: 50.6, t: 1.08, outline: [[-12, -25.3], [11.6, -25.3], [11.6, 25.3], [-5, 25.3], [-5, 7], [-12, 7]], pits: [[-8, -20], [6, 12]], films: [['graphite_sheet', [[50.6, -37.2], [72.2, -37.2], [72.2, 11.4], [57.6, 11.4], [57.6, -6.9], [50.6, -6.9]]]] },
          { id: 'inner', slot: 'board_shield', nr: '_3', x: 59.5, y: 24.2, w: 19.8, h: 21.6, t: 1.08 }, { id: 'outer', slot: 'board_shield', nr: '_4', x: 75.5, y: 24, w: 10.6, h: 21.4, t: 1.08 },
          { id: 'radio', slot: 'board_shield', nr: '_5', x: 60.5, y: 46, w: 21.8, h: 19.4, t: 1.08, films: [['graphite_sheet', rect(50.6, 37.3, 70.4, 54.7)]] },
        ],
      },
      inner: {
        density: 0.3, keep: [[56, -82, 73, -74], [49, -4, 54, 4]],
        chips: [chip('sound2', 56, -56, 4, 4, 0.5, 'AMP537'), chip('sense', 74, 60, 3, 3, 0.45, 'PM616'), chip('mem', 54, 70, 4.6, 5, 0.5, 'NOR80')], coils: [{ x: 74, y: 70, w: 2, h: 1.4, t: 0.6 }],
        cans: [{ id: 'low', x: 65, y: -14, w: 26, h: 46, t: 0.5, films: [['graphite_sheet', rect(53, -36, 77, 8)]] }, { id: 'high', x: 62, y: 44, w: 18, h: 18, t: 0.5 }],
      },
    },
    wet: 'touch', wetSpots: [[78, -57, 2, 5], [66, -76, 6, 1.6], [76.4, -28, 2, 4]], short: { side: 'front', x: 62, y: -76.4 }, scrape: [66, -77, 40, 5],
  },
};
