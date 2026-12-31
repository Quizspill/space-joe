// Mango Slab Pro 13 of 2020 (names.companies.mango.devices.slabpro13a): the big sister of the Slab Pro 11 of 2020, with the same chips and cameras. Millimetres, seen from the front; every plug, screw and
// chip was read off a photo of the real one lying open, scaled to its true size. New against the small one: round loudspeaker cones, wider cells, a plate of its own over the left speaker plug.
import { screwsOf } from '../resize.js';
import { spec as A } from './slabpro11a.js';

const I = A.inside, top = -0.75, cover = 0.45, PH = 'PH000', L = top + 1.02, W = 0.11, open = ['screen']; // L, W: height of a flat cable and of a thin wire where they reach their plug
const UPPER = [[-7, 113.4], [-7, 124.7], [-10.6, 88.8], [19.4, 88.8]], SENSOR = [[19.4, 113.5], [19.4, 124.7]], LOWER = [[18.6, -120], [-7.6, -69.2], [18.8, -69.2], [-7.7, -99.9], [18.8, -99.9]], LEFT = [[-7.7, -120]], BATTERY = [[17.5, -88.8]];
const CAMERA = [[76.3, 95.2], [86.7, 95.2], [89.8, 107.2], [88.9, 119.6], [86.4, 129.2], [76.8, 129.2]], BOARD = [[-6.8, 33.4], [18.3, 33.6], [-6.9, -25.2], [17.9, -25.2]];
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], mm = (id, part, spots, long, z = cover) => spots.map(([x, y], i) => ({ id, part, x, y, mm: long[i] ?? long[0], z: z + 0.15, under: 0.16, drive: PH }));
const comb = (x, y0, n) => Array.from({ length: n }, (_, i) => [x, y0 - i * 4.9, 4.8, 4.2, 1.9, 'port_insert']), grille = [38, -74.4].map((from) => Array.from({ length: 15 }, (_, i) => +(from + i * 2.6).toFixed(3)));
const plain = { contacts: [], steel: { plates: [], holes: [] } }, wide = (slot, outline, x, y) => ({ slot, outline, z: [-2.07, 0.5], folds: [x, y, 11.6, 10.2, 72], vent: [x, y], ...plain }), wire = (joint, from, pts) => ({ joint, from, w: 0.6, round: true, material: 'strip_white', pts });
const small = (slot, x0, y0, x1, y1) => ({ slot, nr: '_small', outline: rect(x0, y0, x1, y1), z: [-2.07, 0.3], vent: [(x0 + x1) / 2, (y0 + y1) / 2], ...plain, boxes: [['sticker_black', (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.55, y1 - y0 - 1.4, 0.2, 0.36]] });
const chip = (id, x, y, w, h, t, print, more) => ({ id, x, y, w, h, t, ...(print && { print }), ...more }), can = (id, nr, [x0, y0, x1, y1], t, more) => ({ id, slot: 'board_shield', nr, x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, t, ...more });
const shape = (x, y, o) => o.map(([a, b]) => [a - x, b - y]), P = [[18.8, -105.1], [-7.7, -105.1], [19.4, 106.6], [-7, 108.4], [18.8, -115], [-7.7, -115], [19.4, 101.6], [-7, 103.2]]; // plugs of the eight loudspeakers

export const spec = {
  ...A, id: 'slabpro13a', size: { w: 214.9, h: 280.6, d: 5.9 },
  front: { ...A.front, cut: { ...A.front.cut, y: 135.1 } }, back: { material: 'phone_slabpro13a_back', solid: true, dots: { at: [-4.4, 0, 4.4], y: -127.9, r: 1.6 }, trace: { d: 2.1, w: 1.8, y: 125.2 } },
  camera: { ...A.camera, x: -86.8, y: 119.4, lenses: [{ name: 'main', x: -93.2, y: 6.2, r: 5.1 }, { name: 'ultrawide', x: -93.2, y: -5.8, r: 5.1 }], extras: { flash: { x: -79.8, y: 8.5, r: 2.2 }, sensor: { x: -79.8, y: 0, r: 3.9 }, mic: { x: -79.8, y: -8.3, r: 0.6 } } },
  sides: {
    ...A.sides,
    buttons: [{ name: 'button_power', side: 'top', x: 84.4, y: 140.3, len: 12, w: 2.4, z: 0 }, { name: 'button_volume_up', side: 'right', y: 114.3, len: 10.4, w: 2.2, z: 0 }, { name: 'button_volume_down', side: 'right', y: 101.6, len: 10.4, w: 2.2, z: 0 }],
    meshes: ['bottom', 'top'].flatMap((side) => grille.map((x, i) => ({ name: `speaker_mesh_${side}_${i ? 'left' : 'right'}`, side, r: 0.82, x }))),
  },
  screenMaterial: 'phone_slabpro13a_screen', batteryMaterial: 'phone_slabpro13a_battery', boardMaterial: 'phone_slabpro13a_board',

  inside: {
    ...I,
    ribs: [
      ...comb(99.2, 84.6, 7), ...comb(99.2, -45.4, 8), [99, 7, 6.6, 73, 2.4, 'nickel_can'], [103.4, 2, 1.4, 46, 3, 'port_insert'], [92.1, -130.9, 17, 6.4, 2.7, 'port_insert'], ...[67, 58, 49, 40].map((y) => [-102.4, y, 3, 8, 0.8, 'nickel_can']),
      [15.4, -128.8, 7.6, 10.6, 0.5, 'sticker_black'], [-21, -132.6, 19, 5, 0.5, 'sticker_black'], [104, 109, 1.6, 24, 3, 'stiffener_steel'], [98, 128.4, 1.8, 9, 2, 'stiffener_steel'], ...[[97, 106], [100.6, 106], [97, 99.8]].map(([x, y]) => [x, y, 3, 3.4, 0.5, 'nickel_can']),
    ],
    floor: [...[[-80, -40], [-36, -14]].map(([a, b]) => ['strip_white', rect(a, -78, b, -62)]), ...[-76, -26, 30, 80].map((x) => ['strip_white', rect(x, -44, x + 8, 82)]), ['graphite_sheet', rect(-99.4, -42, -86.2, 92)], ['graphite_sheet', rect(-99.4, -95, -86.2, -48)], ['graphite_sheet', rect(-8, -20, 18, 50)]],
    battery: { ...I.battery, outline: rect(22.8, -80, 94.9, 89.3), more: rect(-85.3, -81, -12.7, 89.3), belly: [58, 0], bellyR: [30, 50], guards: [[58.8, -87, 0, 60], [-49, -88, 0, 60]], guardParts: 18, tape: [[58.8, -87, 71, 12.6], [-49, -87.8, 71, 12.8]] },
    cameras: [{ ...I.cameras[0], x: 93.2, y: 125.6 }, { ...I.cameras[1], x: 93.2, y: 113.6 }], cameraBars: [[87, 119.6, 2, 3]], flash: { x: 79.8, y: 127.9, w: 5, h: 4.6 }, depthSensor: { x: 80.4, y: 118.4, w: 6.6, h: 9.6 },
    frontCamera: { x: 0, y: 132.9, w: 45, h: 7, z: [-0.98], modules: [{ name: 'infrared', x: -13.4, y: 134.4, w: 7.6, h: 6.2, z: 1.75, window: 4 }, { name: 'camera', x: 0, y: 134.9, w: 5.4, h: 5, z: 1.8 }, { name: 'dots', x: 14, y: 134.4, w: 8.4, h: 6, z: 1.7, window: 3 }] },
    speakers: [
      wide('loudspeaker', rect(21.8, -127, 101.2, -97), 54.8, -112.2), wide('loudspeaker_2', rect(-85.6, -127, -13.2, -96.3), -51.1, -112.2), wide('loudspeaker_3', rect(22.6, 99, 76.4, 129), 50, 114), wide('loudspeaker_4', rect(-85, 92.6, -12.4, 127), -51.1, 109.5),
      small('loudspeaker', 40, -136, 74.6, -130.4), small('loudspeaker_2', -81.6, -136, -48.5, -130.8), small('loudspeaker_3', 44, 130.4, 69.4, 135.8), small('loudspeaker_4', -79, 131, -49.8, 136.3),
    ],
    portFlex: { ...I.portFlex, outline: [[-8.4, -136], [8.4, -136], [8.4, -125.8], [-8.4, -125.8]], plates: [[0, -129.2, 12.6, 5.6]] },
    waves: [{ slot: 'wave_right', x: 99.2, y: 92, w: 5.2, h: 4, z: [-2.07, 0.2] }, { slot: 'wave_left', x: -94, y: 128.6, w: 14, h: 4.4, z: [-2.07, 0.2] }],
    buttonStrips: [
      { slot: 'buttons_right', side: 'right', from: 96.2, to: 120.2, at: [114.3, 101.6], link: [[104.2, 119, 0], [104.3, 126.4, 0], [102.8, 132.3, 0], [98.9, 136.4, 0], [93.5, 137.8, 0], [91, 137.8, 0]] }, { slot: 'buttons_right', name: 'button_power_strip', side: 'top', from: -91, to: -78, at: [-84.4] },
    ],
    dock: { x: 0, y: -127.9, w: 16, h: 6, z: [-2.1, -1.98] }, fingers: [[-104.2, 20, 0], [-104.2, -70, 0]], pads: [[-92, 116, 0], [-92, -128, 0], [20.4, 131.4, 0]],
    cables: [
      { joint: 'screen', from: 'screen', w: 5, pts: [[-30, -91.7, 0.6], [-18, -91.7, 0.58], [-9, -91.7, 0.36], [-4, -91.7, 0.3], [-1, -91.7, L]] }, { joint: 'screen_power', from: 'screen', w: 5, pts: [[-30, -83.4, 0.6], [-18, -83.4, 0.58], [-9, -83.2, 0.36], [-4, -83, 0.3], [-1, -83, L]] },
      { joint: 'touch', from: 'screen', w: 3.6, pts: [[-30, -74.3, 0.6], [-20, -74.3, 0.58], [-12, -74.3, 0.36], [-9.6, -74.3, 0.3], [-7.4, -74.3, L]] }, { joint: 'touch_2', from: 'screen', w: 2.8, pts: [[-30, -78.4, 0.6], [-20, -78.4, 0.58], [-10, -78.4, 0.36], [0, -78.4, 0.34], [4.4, -78, 0.34], [6.6, -76.6, 0.3], [6.9, -75.2, L]] },
      { joint: 'light_sensor', from: 'screen', w: 3.4, pts: [[36, 119.6, 0.72], [28, 119.6, 0.66], [23.8, 119.6, 0.5], [21.8, 119.6, L]] },
      wire('speaker', 'loudspeaker', [[22.8, -103.6, 0], [22.1, -104.2, 0], [21.4, -104.9, 0.05], [20.6, -105.1, W]]), wire('speaker_2', 'loudspeaker_2', [[-14.2, -104, 0], [-12, -104.6, 0.05], [-10.2, -105.1, 0.05], [-9.4, -105.1, W]]), wire('speaker_3', 'loudspeaker_3', [[23.4, 108, 0], [22.6, 107.4, 0], [21.9, 106.8, 0.05], [21.2, 106.6, W]]), wire('speaker_4', 'loudspeaker_4', [[-13.4, 109.4, 0], [-11.6, 108.9, 0], [-9.6, 108.4, 0.05], [-8.7, 108.4, W]]),
      wire('speaker_5', 'loudspeaker', [[41, -133, -0.6], [34, -129.6, -1], [24, -128.4, -1.2], [21, -126, -1.2], [20.7, -119, -0.6], [21, -116, 0], [20.6, -115, W]]), wire('speaker_6', 'loudspeaker_2', [[-49.4, -133, -0.6], [-32, -128.6, -1.2], [-14, -128.4, -1.4], [-11.6, -124.6, -1.4], [-11.2, -117.4, -0.6], [-10.4, -115.4, 0], [-9.4, -115, W]]),
      wire('speaker_7', 'loudspeaker_3', [[45, 133, -0.6], [32, 130.4, -1], [24, 130, -1], [21.9, 128, -0.4], [21.8, 112, 0], [21.9, 103.4, 0], [21.6, 101.9, 0.05], [21.1, 101.6, W]]), wire('speaker_8', 'loudspeaker_4', [[-50.6, 133.6, -0.6], [-32, 129.4, -1], [-14, 128.6, -1.2], [-11.4, 126, -1], [-11.2, 114, -0.4], [-10.9, 104.8, 0], [-9.6, 103.3, 0.05], [-8.7, 103.2, W]]),
      { joint: 'aerial_right', from: 'wave_right', w: 0.8, round: true, material: 'port_insert', pts: [[96.8, 91.4, -0.6], [93, 90.7, 0], [60, 90.6, 0.3], [30, 90.5, 0.3], [23.6, 91, 0.2], [21.4, 92.2, -0.3]] }, { joint: 'aerial_left', from: 'wave_left', w: 0.8, round: true, material: 'port_insert', pts: [[-87.2, 127.8, -0.8], [-86.3, 122, -1.2], [-86.2, 94, -1.2], [-84, 91, -1], [-50, 91, -0.6], [-15, 91, -0.2], [-10.6, 94, -0.2], [-9, 96.4, -0.3]] },
      { joint: 'port', w: 6, pts: [[-3.6, -126.4, -1.2], [-3.6, -125, -0.7], [-3.6, -123.2, 0.16], [-3.6, -121.6, 0.2], [-2.8, -118.7, 0.2], [-0.7, -116.7, 0.2], [2.4, -115.9, 0.2], [6.6, -115.9, L]] }, { joint: 'dock', w: 4, side: [1, 0, 0], pts: [[13.9, -126.6, -2], [13.9, -125.4, -1.8], [13.9, -124, -0.9], [13.9, -122.6, L - 0.1]] },
      { joint: 'battery', w: 4, pts: [[24, -84, -0.6], [23, -84, -0.2], [19, -84, L]] }, { joint: 'buttons_right', w: 3, side: [0, 1, 0], pts: [[103.8, 97.4, 0], [99, 97.2, 0.2], [93.4, 97.1, L]] },
      { joint: 'camera_main', from: 'rear_camera', w: 6, material: 'graphite_sheet', pts: [[88.1, 124.4, -0.4], [85, 124, 0.1], [81.8, 120.6, 0.3], [80.8, 114, 0.3], [80.8, 107, 0.3], [80.8, 104, L]] }, { joint: 'camera_wide', from: 'rear_camera', w: 5, material: 'graphite_sheet', pts: [[93.2, 108.8, -0.4], [93, 107.4, 0], [91.4, 105.4, L]] },
      { joint: 'flash', from: 'lamp', w: 2.6, pts: [[79.8, 125.6, -1.9], [83.6, 123.8, -1.6], [85.4, 120, -1.4], [85.8, 114.4, -1], [86.2, 111.4, -0.3], [86.5, 106, L]] },
      { joint: 'front_camera', w: 4, side: [-1, 0, 0], pts: [[6.1, 131.6, -0.6], [6.1, 130.2, -0.5], [6.1, 128.8, 0], [6.1, 126.8, L]] }, { joint: 'infrared', from: 'front_camera', w: 4, pts: [[-10, 131.6, -0.6], [-8.4, 129.4, -0.5], [-6, 127.8, 0.1], [-1.6, 123.4, 0.34], [1.4, 120.4, 0.32], [3.6, 118.8, L]] },
      { joint: 'dot_projector', from: 'front_camera', w: 3.4, side: [-1, 0, 0], pts: [[13, 131.8, -0.6], [13, 129.8, -0.5], [13, 128.2, 0.1], [13, 123.2, 0.3], [13, 120.8, L]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, material: 'graphite_sheet', outline: [[-13, 86.6], [21.6, 86.6], [21.6, 111.2], [16.6, 111.2], [16.6, 128.2], [-9.2, 128.2], [-9.2, 115.4], [-13, 115.4]], foam: [[6.1, 124.5, 7, 3], [9.4, 118.6, 14, 3]] },
      { slot: 'sensor_cover', z: cover - 0.07, material: 'cover_steel', outline: rect(17.2, 112, 21.6, 126.4), foam: [[19.4, 119.6, 3.4, 6]] },
      { slot: 'lower_cover', z: cover, material: 'graphite_sheet', outline: [[-12.2, -109], [5.3, -109], [5.3, -122.2], [20.8, -122.2], [20.8, -59.2], [-12.2, -59.2]], foam: [[2.9, -91.7, 14, 3], [2.9, -83, 13, 3], [1, -74.3, 20, 3]] },
      { slot: 'screen_cover', z: cover, material: 'cover_steel', outline: rect(-10.4, -121.8, -5.6, -109.8), foam: [[-7.7, -115, 3, 4]] }, { slot: 'middle_cover', z: 0.16, material: 'stiffener_steel', outline: rect(11.4, -96.4, 19.4, -79.9), foam: [[15.4, -84, 5, 4]] },
      { slot: 'camera_cover', z: cover - 0.07, material: 'cover_steel', outline: [[74.4, 93.2], [92.9, 93.2], [92.9, 99.6], [87.8, 99.6], [87.8, 105.8], [91.2, 105.8], [91.2, 108.4], [87.8, 108.4], [87.8, 118.1], [90.4, 118.1], [90.4, 121.1], [87.8, 121.1], [87.8, 130.8], [75.4, 130.8], [75.4, 127.8], [78.4, 127.8], [78.4, 100.4], [74.4, 100.4]], foam: [[81, 101.7, 8, 3]] },
    ],
    screws: [
      ...mm('cover', 'board_cover', UPPER, [2, 1.1]), ...mm('sensor_cover', 'sensor_cover', SENSOR, [1.8, 2], cover - 0.07), ...mm('lower_cover', 'lower_cover', LOWER, [2, 1.1, 1.1, 1.1, 1.1]), ...mm('screen_cover', 'screen_cover', LEFT, [2]), ...mm('battery', 'middle_cover', BATTERY, [1.7], 0.16), ...mm('camera_cover', 'camera_cover', CAMERA, [1.2, 1.2, 1.8, 2.6, 2.8, 1.2], cover - 0.07),
      ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 1.8, z: top, post: false, drive: PH, headR: 0.95 })), ...screwsOf('port', -0.4, [[8.4, -132.6, 1.6], [-8.4, -132.6, 1.6]]), ...screwsOf('front_camera', -0.5, [[-19.6, 132.2, 2.2], [20.8, 132.2, 2.2]]),
    ],
    screen: {
      z: 0.65, foil: 'alu_inner', sheet: rect(-99, -132.6, 99, 131.8),
      films: [
        ['sticker_black', rect(-15, -72, 12, -34), 0.02], ['sticker_black', rect(-10, 66, 8, 82), 0.02], ['flex_black', rect(-97, -137.6, 97, -130.6), 0.05], ['sticker_black', rect(-96, 128, 96, 133), 0.04], ['flex_black', rect(-34, -128, -18, -70), 0.05], ['flex_black', rect(-94, -128, 60, -118), 0.08], ['flex_black', rect(33, 116, 46, 124), 0.05], ['flex_black', rect(40, 123, 46, 130), 0.05],
        ['nickel_can', rect(-38, -127, 6, -119.4), 0.42], ['sticker_black', rect(-36, -126, -8, -120.4), 0.45], ...[-30, 0].map((x) => ['stiffener_steel', rect(x - 1.6, -125, x + 1.6, -121.8), 0.6]),
        ...[-90, -50, 50, 90].map((x) => ['contact_gold', rect(x - 3, -134.6, x + 3, -131.4), 0.07]), ...[-70, -56, -34, 34, 56, 70].map((x) => ['contact_gold', rect(x - 2, 128.8, x + 2, 131.4), 0.07]),
      ],
      driver: { x: 78, y: -123, w: 24, h: 7 }, driverChips: [[-4, 0, 5, 4], [4, 0, 4, 4]], hooks: [], pads: [], sensor: { x: 34, y: 134.2 },
    },
    order: {
      parts: {
        ...I.order.parts, front_camera: { under: [...open, 'board_cover'] }, screen_cover: { under: open }, port: { under: [...open, 'lower_cover'] }, dock: { under: [...open, 'port', 'lower_cover'], bond: ['tape', 1] }, board: { ...I.order.parts.board, under: [...I.order.parts.board.under, 'screen_cover'] },
        ...Object.fromEntries([['', ['lower_cover']], ['_2', ['lower_cover', 'screen_cover']], ['_3', ['board_cover']], ['_4', ['board_cover']]].map(([n, c]) => [`loudspeaker${n}`, { under: [...open, ...c], bond: ['glue', 2] }])),
      },
      joints: { ...I.order.joints, touch_2: ['lower_cover'], ...Object.fromEntries(P.map((_, i) => [`speaker${i ? `_${i + 1}` : ''}`, [...open, i === 5 ? 'screen_cover' : i % 4 < 2 ? 'lower_cover' : 'board_cover']])), port: [...open, 'lower_cover'], dock: [...open, 'lower_cover'] },
    },
  },

  board: {
    seed: 131, z: [top, top - 0.75], fold: { y: -17, dx: -36, down: 36 },
    outline: [[-9.9, -123.3], [20.6, -123.3], [20.6, -80], [21.6, -62], [21.6, 91.9], [91.6, 91.9], [91.6, 106.4], [85.6, 106.4], [85.6, 111.4], [77.2, 111.4], [77.2, 98.6], [21.6, 98.6], [21.2, 127], [-10, 127], [-10, 100], [-12.2, 88], [-12.2, -60], [-9.9, -66]],
    holes: [...UPPER, ...SENSOR, ...LOWER, ...LEFT, ...BATTERY, CAMERA[0], CAMERA[1]].map(([x, y]) => ({ x, y, r: 1.15 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'screen', x: 2.9, y: -91.7, n: 70 }, { joint: 'screen_power', x: 2.9, y: -83, n: 64 }, { joint: 'touch', x: -4.8, y: -74.3, n: 40 }, { joint: 'touch_2', x: 6.9, y: -74.3, n: 46 }, { joint: 'light_sensor', x: 19.4, y: 119.6, n: 26, a: 90 },
      ...P.map(([x, y], i) => ({ joint: `speaker${i ? `_${i + 1}` : ''}`, x, y, n: 6, a: 90, W: 2.6, pitch: 0.5 })),
      { joint: 'port', x: 8.7, y: -115.9, n: 56, a: 90 }, { joint: 'dock', x: 13.9, y: -120.4, n: 12 }, { joint: 'battery', x: 15.6, y: -84, n: 10, a: 90, W: 3, pitch: 0.6 }, { joint: 'buttons_right', x: 90.6, y: 96.8, n: 16, a: 90 },
      { joint: 'camera_main', x: 80.8, y: 101.7, n: 34 }, { joint: 'camera_wide', x: 90, y: 102.6, n: 26, a: 90 }, { joint: 'flash', x: 86.4, y: 102.7, n: 26, a: 90 },
      { joint: 'front_camera', x: 6.1, y: 124.5, n: 26 }, { joint: 'infrared', x: 6.1, y: 118.7, n: 26 }, { joint: 'dot_projector', x: 13, y: 118.6, n: 20 }, { joint: 'aerial_right', x: 19.2, y: 92.9, coax: true, tail: 0 }, { joint: 'aerial_left', x: -7.2, y: 97, coax: true, tail: 180 },
    ],
    faces: {
      front: {
        density: 0.7, keep: [[11.2, -96.6, 19.6, -79.7]],
        chips: [
          chip('processor', 2.65, 15.2, 14.2, 25, 0.95, null, { finish: 'nickel_can', paste: true }), ...[21.8, 8.8].map((y, i) => chip(`ram${i}`, 14.2, y, 8.2, 12.2, 0.8, null, { slot: 'ram', nr: i ? '_2' : '' })), chip('storage', -0.3, 43.5, 12, 14.4, 0.95, null, { slot: 'storage' }), chip('power', 4, -11.9, 7, 7, 0.65, 'MGP109A', { slot: 'power_chip' }),
          chip('port', -2.1, -35.8, 6, 6, 0.65, 'WPR5936'), chip('charge', -3, -48, 8, 8, 0.6, 'CHG2017', { slot: 'charge_chip' }), chip('helper', 16.4, -10.4, 6.4, 6.4, 0.7, 'MGS739'), chip('memory', 16.8, 42, 4.6, 5, 0.6, 'NOR80'), chip('sound', 6, 58, 6, 6, 0.6, 'AMP537'), chip('sound2', -4, 62, 6, 6, 0.6, 'AMP537'), chip('sense', 14, 58, 5, 5, 0.6, 'PM616'), chip('drive', 7, 74, 6, 7, 0.6, 'PM946'), chip('secure', 11, 44.4, 3, 2.8, 0.5, 'STC1A3'),
          chip('lamp', 7, -42.6, 3.6, 3.6, 0.6, 'PM946'), chip('lamp2', 12, -46, 4, 4, 0.6, 'PM946'), chip('motion', 12, -36.4, 2.4, 2.6, 0.7, '6AXIS'), chip('radio', 1, 104, 9.6, 11, 0.95, null, { finish: 'nickel_can', dot: false }), chip('front_end', 11.4, 104, 6, 8, 0.6, 'FEM5844'), chip('locator', 0, 91.6, 5.6, 4.4, 0.6, 'PM946'), chip('front_end2', 10.4, 91.6, 6, 6, 0.6, 'FEM5844'),
          chip('touch', 0, -104, 8.4, 8.4, 0.6, 'MTC-16'), chip('touch_driver', 10, -103.6, 5, 7, 0.6, 'PM616'), chip('usb', -1, -116, 5, 4.6, 0.55, 'WPR5936'), chip('laser', 32, 95.4, 4, 3, 0.6, 'PM616'), chip('laser2', 46, 95.4, 4, 3, 0.6, 'PM946'), chip('laser3', 60, 95.4, 4, 3, 0.6, 'PM616'), chip('focus', 81.4, 96.2, 4, 4, 0.6, 'PM616'), chip('corner', -3.8, 77.4, 6, 8, 0.6, 'MGS739'), chip('pair', -1.5, 121.4, 3, 5, 0.5, 'PM946'),
        ],
        coils: [...[81.4, 77, 72.6].map((y) => ({ x: 14.2, y, w: 2, h: 3.6, t: 0.9 })), ...[-4.6, -1, 2.6, 6.2].map((x) => ({ x, y: -3.4, w: 2.4, h: 2.4, t: 0.85 })), ...[-8, -11.6, -15.2].map((y) => ({ x: -3, y, w: 2.4, h: 2.4, t: 0.85 })), { x: 8, y: -28.4, w: 2.6, h: 3.4, t: 0.95 }, { x: 13, y: -29, w: 2.6, h: 2.6, t: 0.95 }, ...[9.6, 11.8, 14, 16.2].map((x) => ({ x, y: 34.4, w: 1.8, h: 2.4, t: 0.85 })), ...[6.4, 11.2].map((x) => ({ x, y: -51.6, w: 3, h: 2.6, t: 0.9 })), ...[26, 39, 53, 67].map((x) => ({ x, y: 95.4, w: 2.4, h: 2, t: 0.8 }))],
        cans: [
          can('main', '', [-9.4, -58.6, 21.2, 85.4], 1.08, { outline: shape(5.9, 13.4, [[-9.4, -58.6], [21.2, -58.6], [21.2, 85.4], [1.4, 85.4], [1.4, 69.2], [-9.4, 69.2]]), pits: [[-12.7, -38.6], [12, -38.6]], films: [['graphite_sheet', [[-8.6, -57.6], [20.4, -57.6], [20.4, 84.4], [2.4, 84.4], [2.4, 68.2], [-8.6, 68.2]]]] }),
          can('top', '_2', [-4.8, 86.2, 17, 111.4], 1.08, { films: [['sticker_black', rect(-4, 87, 16.2, 110.6)]] }), can('low', '_3', [-5.4, -121.8, 16.6, -98.3], 0.8, { outline: shape(5.6, -110.05, [[-5.4, -121.8], [4.4, -121.8], [4.4, -109], [12.2, -109], [12.2, -117.6], [16.6, -117.6], [16.6, -98.3], [-5.4, -98.3]]) }),
          can('corner', '_4', [-8.6, 70, 0.8, 85], 0.9, { films: [['sticker_black', rect(-7.8, 70.8, 0, 84.2)]] }), can('arm', '_5', [22.6, 93.1, 73.8, 97.7], 1.08), can('focus', '_6', [78, 92.8, 84.8, 99.4], 1), can('pair', '_7', [-3.8, 117.6, 0.8, 125.4], 0.8, { films: [['sticker_black', rect(-3.4, 118, 0.4, 125)]] }),
        ],
      },
      inner: { density: 0.25, keep: [], chips: [chip('mem', -4, 40, 4.6, 5, 0.5, 'NOR80'), chip('sense2', 12, -40, 3, 3, 0.45, 'PM616')], coils: [], cans: [{ id: 'low', x: 4.6, y: 14, w: 22, h: 56, t: 0.6, films: [['graphite_sheet', rect(-5, -12.4, 14.2, 40.6)]] }] },
    },
    wet: 'touch', wetSpots: [[2.9, -87.4, 7, 1.6], [-4.8, -71.6, 5, 1.4], [19.4, 116.2, 1.4, 2]], short: { side: 'front', x: 8, y: -66 }, scrape: [-1, -96, 16, 3],
  },
};
