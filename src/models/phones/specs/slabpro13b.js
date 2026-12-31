// Mango Slab Pro 13 of 2021 (names.companies.mango.devices.slabpro13b): a little thicker than the one of 2020, with a brighter screen that has its own dark metal back and its plugs in two places. The inside is
// new: four battery cells joined in the middle, oval loudspeakers, the computer chip in the middle of the long board. Millimetres, seen from the front; read off photos scaled to true size.
import { screwsOf } from '../resize.js';
import { spec as A } from './slabpro13a.js';
import { spec as S } from './slabpro11b.js';

const I = A.inside, top = -0.75, cover = 0.45, PH = 'PH000', L = top + 1.02, W = 0.11, open = ['screen']; // L, W: height of a flat cable and of a thin wire where they reach their plug
const UPPER = [[-7, 123.2], [-7, 112.6], [-10.1, 88.3]], SENSOR = [[21.3, 113.7], [21.3, 123.3]], LOWER = [[-5, -85.4], [4.7, -85.4], [-4.7, -109.2], [16.9, -109.8], [16.9, -121.5]], PLATE = [[5.9, -13.8], [5.9, -31.7]], BATTERY = [[18.9, -21.8]];
const CAMERA = [[86.7, 95.2], [89.8, 107.2], [88.9, 119.6], [86.4, 129.2], [76.8, 129.2]], BOARD = [[-10.4, -44.4], [19.4, -40.4]];
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], mm = (id, part, spots, long, z = cover) => spots.map(([x, y], i) => ({ id, part, x, y, mm: long[i] ?? long[0], z: z + 0.15, under: 0.16, drive: PH }));
const comb = (x, y0, n) => Array.from({ length: n }, (_, i) => [x, y0 - i * 4.9, 4.8, 4.2, 1.9, 'port_insert']), plain = { contacts: [], steel: { plates: [], holes: [] } };
const wide = (slot, outline, x, y) => ({ slot, outline, z: [-2.07, 0.5], track: [x, y, 30.6, 13.4], vent: [x, y], ...plain }), wire = (joint, from, pts) => ({ joint, from, w: 0.6, round: true, material: 'strip_white', pts });
const small = (slot, x0, y0, x1, y1) => ({ slot, nr: '_small', outline: rect(x0, y0, x1, y1), z: [-2.07, 0.3], vent: [(x0 + x1) / 2, (y0 + y1) / 2], ...plain, boxes: [['sticker_black', (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.6, 3, 0.2, 0.36]] });
const chip = (id, x, y, w, h, t, print, more) => ({ id, x, y, w, h, t, ...(print && { print }), ...more }), can = (id, nr, [x0, y0, x1, y1], t, more) => ({ id, slot: 'board_shield', nr, x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, t, ...more });
const shape = (x, y, o) => o.map(([a, b]) => [a - x, b - y]), P = [[22, -112.6], [-7.4, -112.3], [18.2, 110.6], [-8.9, 119.8], [22, -118.4], [-7.4, -116.9], [19.2, 105.6], [-4.6, 116.2]], turned = [0, 1, 4, 5, 6]; // P: plugs of the eight loudspeakers

export const spec = {
  ...A, id: 'slabpro13b', size: { w: 214.9, h: 280.6, d: 6.4 }, frame: { ...A.frame, flat: 2.75, lip: 3.08, back: { flat: 2.65, soft: 0.55 } },
  front: { ...A.front, cut: { ...A.front.cut, w: 3.8, h: 3.8, r: 1.65 } }, back: { ...A.back, material: 'phone_slabpro13b_back' }, screenMaterial: 'phone_slabpro13b_screen', batteryMaterial: 'phone_slabpro13b_battery', boardMaterial: 'phone_slabpro13b_board',
  variants: S.variants, colours: S.colours,

  inside: {
    ...I, z: { plate: [-2.28, -2.12], top: 2.1 },
    ribs: [
      ...comb(100.6, 76, 4), ...comb(100.6, -45, 9), [100.6, 6, 6, 70, 2.4, 'nickel_can'], [104, 6, 1.2, 46, 3, 'port_insert'], [95.4, -114, 14, 22, 2.2, 'port_insert'], [90, -132.4, 20, 4.4, 1, 'port_insert'], ...[112, 98, 88, 58, 48, 38, -88, -98, -110].map((y) => [-102.2, y, 3, 8, 0.8, 'nickel_can']),
      [-33, 133.4, 26, 4.6, 0.7, 'port_insert'], [35, 133.4, 24, 4.6, 0.7, 'port_insert'], [-34, -133.4, 26, 4.4, 0.7, 'port_insert'], [36, -133.4, 26, 4.4, 0.7, 'port_insert'], [12.2, -128.6, 5, 9.6, 0.5, 'sticker_black'], [-19.4, -131, 5, 5, 0.5, 'nickel_can'], [17.6, -131, 4, 3.4, 0.5, 'nickel_can'], [104, 109, 1.6, 24, 3, 'stiffener_steel'], [98, 128.4, 1.8, 9, 2, 'stiffener_steel'], ...[97, 100.6].map((x) => [x, 104, 3, 3.4, 0.5, 'nickel_can']),
    ],
    floor: [
      ...[-78, -30, 32, 80].flatMap((x) => [['strip_white', rect(x, -92, x + 8, -20)], ['strip_white', rect(x, 16, x + 8, 82)]]), ['graphite_sheet', rect(-98.6, -42, -86, 98)], ['graphite_sheet', rect(-98.6, -99, -86, -48)], ['sticker_black', rect(-12.4, -12, 24, 34)],
      ...[[-10.4, 40, -7.8, 84], [19, 40, 21.6, 80], [-6, 85.6, 17, 88.2], [-9.2, -82, -6.6, -56], [19.6, -112, 22.2, -50], [-4, -72.6, 16, -70], [-4, -100.6, 16, -98]].map((r) => ['strip_white', rect(...r)]),
    ],
    battery: {
      ...I.battery, outline: rect(24.4, -99.8, 96, -10.8), more: [rect(24.4, 4.4, 96, 89.3), rect(-84.2, -99.8, -12.8, -10.8), rect(-84.2, 11.6, -12.8, 99.6)], belly: [60, -55], bellyR: [28, 34], guards: [[60, -3.2, 0, 66], [-48.5, 0.4, 0, 66]], guardParts: 21, tape: [[60.2, -3.2, 71.2, 14.6], [-48.5, 0.4, 71.2, 21.8]],
    },
    frontCamera: { x: 0, y: 132.9, w: 45, h: 7, z: [-0.98], modules: [{ name: 'infrared', x: -13.4, y: 134.4, w: 7.6, h: 6.2, z: 1.95, window: 4 }, { name: 'camera', x: 0, y: 134.7, w: 7, h: 5.6, z: 1.85 }, { name: 'dots', x: 14, y: 134.4, w: 8.4, h: 6, z: 1.9, window: 3 }] },
    speakers: [
      wide('loudspeaker', rect(24.8, -127, 86.6, -101.8), 51.1, -115.6), wide('loudspeaker_2', rect(-85, -127, -12.6, -101.8), -53.2, -115.6), wide('loudspeaker_3', rect(24.8, 101.2, 76.4, 127.8), 51, 115.6), wide('loudspeaker_4', rect(-84.6, 101.8, -12.6, 126.8), -52.7, 115.6),
      small('loudspeaker', 53, -136.2, 69, -130), small('loudspeaker_2', -70, -136.2, -53, -130), small('loudspeaker_3', 52, 130.2, 69, 136.2), small('loudspeaker_4', -70, 130, -54, 136.2),
    ],
    waves: [{ slot: 'wave_right', x: 99.2, y: 92, w: 5.2, h: 4, z: [-2.07, 0.2] }, { slot: 'wave_left', x: -84, y: -132, w: 14, h: 4.4, z: [-2.07, 0.2] }],
    cables: [
      ...I.cables.filter((c) => /camera_|flash|buttons|front_camera|infrared|dot_proj/.test(c.joint)).map((c) => ({ ...c, pts: { front_camera: [[7, 131.6, -0.6], [7, 129.8, -0.5], [7, 127.6, 0], [7, 125.1, L]], infrared: [[-10, 131.6, -0.6], [-8.6, 129.2, -0.5], [-6, 127, 0.1], [-1.4, 121.6, 0.34], [2, 118.4, 0.32], [4.5, 117.3, L]], dot_projector: [[13.9, 131.8, -0.6], [13.9, 129.8, -0.5], [13.9, 127.6, 0.1], [13.9, 121.8, 0.3], [13.9, 119.4, L]] }[c.joint] ?? c.pts })),
      { joint: 'screen', from: 'screen', w: 5, pts: [[-30, -93, 0.6], [-18, -93, 0.58], [-9, -93, 0.36], [-3, -93, 0.3], [0.4, -93, L]] }, { joint: 'screen_power', from: 'screen', w: 5, pts: [[-30, -101.7, 0.6], [-18, -101.7, 0.58], [-9, -101.7, 0.36], [-3, -101.7, 0.3], [0.4, -101.7, L]] },
      { joint: 'touch', from: 'screen', w: 3.6, pts: [[-30, 1.6, 0.62], [-16, 1.6, 0.6], [-8.6, 1.2, 0.56], [-5.4, -2.4, 0.54], [-5.2, -8, 0.54], [-5, -14, 0.4], [-3.4, -18.6, 0.32], [0, -19.6, 0.3], [2.4, -19.6, L]] },
      { joint: 'touch_2', from: 'screen', w: 3.6, pts: [[-30, -4, 0.62], [-18, -4, 0.6], [-13, -4.6, 0.56], [-10.2, -8.4, 0.54], [-10, -14, 0.42], [-9.8, -21, 0.32], [-7.8, -25.4, 0.32], [-3.4, -26.5, 0.32], [0.6, -26.5, 0.3], [3, -26.5, L]] },
      { joint: 'light_sensor', from: 'screen', w: 3.4, pts: [[38, 118.5, 0.72], [30, 118.5, 0.66], [25.7, 118.5, 0.5], [23.7, 118.5, L]] },
      wire('speaker', 'loudspeaker', [[25.8, -110.4, 0], [25.2, -111.4, 0], [24.6, -112.3, 0.05], [23.6, -112.6, W]]), wire('speaker_2', 'loudspeaker_2', [[-13.6, -110.4, 0], [-12.2, -111, 0.05], [-10.4, -112.3, 0.05], [-9, -112.3, W]]), wire('speaker_3', 'loudspeaker_3', [[25.6, 109, 0], [24.4, 109.8, 0], [22, 110.6, 0.05], [20, 110.6, W]]), wire('speaker_4', 'loudspeaker_4', [[-13.6, 118.4, 0], [-12.6, 119.2, 0], [-11.8, 119.8, 0.05], [-10.7, 119.8, W]]),
      wire('speaker_5', 'loudspeaker', [[54, -133, -0.6], [44, -129.4, -1], [26, -128.4, -1.2], [24.2, -126, -1.2], [24.1, -121, -0.6], [24.4, -119, 0], [23.6, -118.4, W]]), wire('speaker_6', 'loudspeaker_2', [[-54, -133, -0.6], [-44, -129, -0.6], [-15, -128.4, -0.3], [-11.6, -125.6, -0.2], [-11.2, -118.8, 0], [-10.4, -117.1, 0], [-9, -116.9, W]]),
      wire('speaker_7', 'loudspeaker_3', [[53, 133, -0.6], [42, 129.4, -1], [26, 129, -1], [23.9, 127, -0.6], [23.9, 111, -0.6], [23.9, 107, -0.1], [22.4, 105.7, 0.05], [20.8, 105.6, W]]), wire('speaker_8', 'loudspeaker_4', [[-55, 133, -0.6], [-44, 128.6, -1], [-14, 128.4, -1.2], [-12.05, 126, -1.2], [-12, 118.4, -0.6], [-11.4, 117, 0], [-9.6, 116.2, 0.05], [-6.4, 116.2, W]]),
      { joint: 'aerial_right', from: 'wave_right', w: 0.8, round: true, material: 'port_insert', pts: [[96.8, 91.4, -0.6], [93, 90.7, 0], [60, 90.6, 0.3], [30, 90.5, 0.3], [24, 92, 0.2], [21.6, 95.4, 0], [20.6, 97, -0.3]] },
      { joint: 'aerial_left', from: 'wave_left', w: 0.8, round: true, material: 'port_insert', pts: [[-77.2, -132, -0.8], [-73, -129.4, -1.5], [-50, -128.6, -1.6], [-15, -128.4, -1.6], [-11.4, -125.4, -1.6], [-11.2, -100, -1.4], [-11.2, -74, -1.2], [-10.8, -70, -0.6], [-9.6, -67.6, -0.3]] },
      { joint: 'port', w: 8, side: [1, 0, 0], pts: [[1.9, -126.2, -1.2], [1.9, -124.8, -0.6], [1.9, -122.8, 0.18], [1.9, -114, 0.2], [1.9, -111.4, L]] }, { joint: 'dock', w: 4, side: [1, 0, 0], pts: [[12.2, -126.8, -2], [12.2, -126, -1.8], [12.2, -124.9, -0.9], [12.2, -124, L - 0.1]] }, { joint: 'battery', w: 4, pts: [[25.4, -17, -0.6], [24, -17, -0.2], [19.4, -17, L]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, material: 'graphite_sheet', outline: [[-11.8, 84.4], [22, 84.4], [22, 111.4], [18.6, 111.4], [18.6, 126], [-9.6, 126], [-11.8, 126]], foam: [[7, 122.8, 7, 3], [10, 117.2, 14, 3]] }, { slot: 'sensor_cover', z: cover - 0.07, material: 'cover_steel', outline: rect(19, 111.9, 23.2, 125.2), foam: [[21.3, 118.5, 3.4, 5.6]] },
      { slot: 'lower_cover', z: cover, material: 'graphite_sheet', outline: [[-9.2, -123], [23, -123], [23, -88], [6.7, -88], [6.7, -83.6], [2.8, -83.6], [2.8, -88], [-3, -88], [-3, -83.6], [-7, -83.6], [-7, -88], [-9.2, -88]], foam: [[4.5, -93, 14, 3], [4.5, -101.7, 13, 3], [1.9, -109.2, 7, 3]] },
      { slot: 'screen_cover', z: cover, material: 'stiffener_steel', outline: [[0.8, -29.4], [3.7, -29.4], [3.7, -33.7], [8.1, -33.7], [8.1, -29.4], [12, -29.4], [12, -16.6], [8.1, -16.6], [8.1, -11.8], [3.7, -11.8], [3.7, -16.6], [0.8, -16.6]], foam: [[6.1, -19.6, 9, 3], [6.3, -26.5, 8, 3]] },
      { slot: 'middle_cover', z: 0.16, material: 'stiffener_steel', outline: rect(12.8, -29.2, 20.6, -12.8), foam: [[16, -17, 5, 4]] },
      { slot: 'camera_cover', z: cover - 0.07, material: 'cover_steel', outline: [[84, 93.2], [92.9, 93.2], [92.9, 99.6], [87.8, 99.6], [87.8, 105.8], [91.2, 105.8], [91.2, 108.4], [87.8, 108.4], [87.8, 118.1], [90.4, 118.1], [90.4, 121.1], [87.8, 121.1], [87.8, 130.8], [75.4, 130.8], [75.4, 127.8], [78.4, 127.8], [78.4, 100.4], [84, 100.4]], ridges: [121, 117, 113, 109, 105].map((y) => [80.8, y, 3.8, 3]), foam: [[83, 102, 6, 3]] },
    ],
    screws: [
      ...mm('cover', 'board_cover', UPPER, [1.1, 1, 1.1]), ...mm('sensor_cover', 'sensor_cover', SENSOR, [1.4, 1.8], cover - 0.07), ...mm('lower_cover', 'lower_cover', LOWER, [1.1, 1, 1.1, 1.1, 2]), ...mm('screen_cover', 'screen_cover', PLATE, [1.1, 2]), ...mm('battery', 'middle_cover', BATTERY, [1.7], 0.16), ...mm('camera_cover', 'camera_cover', CAMERA, [1.2, 1.8, 2.6, 2.7, 1.2], cover - 0.07),
      ...BOARD.map(([x, y], i) => ({ id: 'board', part: 'board', x, y, mm: 1 + i / 10, z: top, post: false, drive: PH, headR: 0.95 })), ...screwsOf('port', -0.4, [[8.4, -132.6, 1.8], [-8.4, -132.6, 1.8]]), ...screwsOf('front_camera', -0.5, [[-19.6, 132.2, 2.2], [20.8, 132.2, 2.2]]),
    ],
    screen: {
      z: 0.65, foil: 'sticker_black', sheet: rect(-100, -132.6, 99, 131.8),
      films: [
        ['tape_black', rect(-18, -96, 9, 124), 0.02], ['contact_gold', rect(78, 100, 82, 118), 0.02], ['contact_gold', rect(46, 95, 82, 99), 0.02], ['tape_black', rect(-78, 8, -26, 11), 0.02], ['tape_black', rect(-78, 13, -30, 20), 0.02], ['sticker_black', rect(-96, 128, 96, 133), 0.04], ['flex_black', rect(-100, -137.6, 97, -132), 0.05], ['graphite_sheet', rect(97, -120, 102, 118), 0.06],
        ['flex_black', rect(-93, -126, -78, 108), 0.08], ['nickel_can', rect(-91, 82, -80, 98), 0.36], ['nickel_can', rect(-91, -37, -80, 64), 0.4], ['nickel_can', rect(-91, -84, -80, -57), 0.36], ['stiffener_steel', rect(-84.6, -6, -79.4, 9), 0.55], ['sticker_black', rect(-98, -56, -78, -38), 0.42], ['sticker_black', rect(-98, 65, -78, 81), 0.42],
        ['flex_black', rect(-82, -1.4, -28, 3.6), 0.12], ['flex_black', rect(-36, -6, -28, 0), 0.12], ['flex_black', rect(-82, -110.6, -34, -104.4), 0.12], ['flex_black', rect(-37, -110.6, -26, -90), 0.12], ['flex_black', rect(32, 115, 48, 122), 0.05], ['flex_black', rect(42, 121, 48, 130), 0.05],
        ...[-90, -50, 50, 90].map((x) => ['contact_gold', rect(x - 3, -135.4, x + 3, -132.6), 0.07]), ...[-54, 0, 54].map((x) => ['contact_gold', rect(x - 2, 128.8, x + 2, 131.4), 0.07]),
      ],
      driver: { x: -85.6, y: -104, w: 9, h: 26 }, driverChips: [[0, 5, 5, 4], [0, -4, 4, 5]], hooks: [], pads: [], sensor: { x: 34, y: 134.2 },
    },
    order: { parts: I.order.parts, joints: { ...I.order.joints, touch: ['screen_cover'], touch_2: ['screen_cover'], speaker_6: [...open, 'lower_cover'] } },
  },

  board: {
    seed: 141, z: [top, top - 0.75], fold: { y: -17, dx: -36, down: 36 },
    outline: [[-9.7, -123.3], [23.4, -123.3], [23.4, -84], [22.6, -80], [22.6, 84], [23, 91.9], [91.6, 91.9], [91.6, 106.4], [85.6, 106.4], [85.6, 111.4], [77.2, 111.4], [77.2, 98.6], [23, 98.6], [23, 126.6], [-11.5, 126.6], [-11.5, -62], [-9.7, -64]],
    holes: [...UPPER, ...SENSOR, ...LOWER, ...PLATE, ...BATTERY, CAMERA[0]].map(([x, y]) => ({ x, y, r: 1.15 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'screen', x: 4.5, y: -93, n: 74 }, { joint: 'screen_power', x: 4.5, y: -101.7, n: 68 }, { joint: 'touch', x: 6.1, y: -19.6, n: 50 }, { joint: 'touch_2', x: 6.3, y: -26.5, n: 46 }, { joint: 'light_sensor', x: 21.3, y: 118.5, n: 26, a: 90 },
      ...P.map(([x, y], i) => ({ joint: `speaker${i ? `_${i + 1}` : ''}`, x, y, n: 6, a: turned.includes(i) ? 90 : 0, W: 2.5, pitch: 0.5 })),
      { joint: 'port', x: 1.9, y: -109.2, n: 40 }, { joint: 'dock', x: 12.2, y: -121.8, n: 12 }, { joint: 'battery', x: 16, y: -17, n: 10, a: 90, W: 3, pitch: 0.6 }, ...A.board.sockets.filter((s) => /buttons|camera_main|camera_wide|flash/.test(s.joint)),
      { joint: 'front_camera', x: 7, y: 122.8, n: 26 }, { joint: 'infrared', x: 7, y: 117.2, n: 26 }, { joint: 'dot_projector', x: 13.9, y: 117.2, n: 22 }, { joint: 'aerial_right', x: 19, y: 98, coax: true, tail: 0 }, { joint: 'aerial_left', x: -7.9, y: -66.5, coax: true, tail: 180 },
    ],
    faces: {
      front: {
        density: 0.7, keep: [[12.6, -29.4, 20.8, -12.6]],
        chips: [
          chip('processor', -0.6, 4.4, 18.6, 22.4, 0.95, null, { finish: 'nickel_can', paste: true }), ...[10.2, -1.4].map((y, i) => chip(`ram${i}`, 15.2, y, 11, 10.4, 0.8, null, { slot: 'ram', nr: i ? '_2' : '' })), chip('storage', -2.4, 29, 14, 12, 0.95, null, { slot: 'storage' }), chip('storage_twin', 12.4, 29.6, 6, 7, 0.6, 'NOR80'), chip('power', -1.4, 48.4, 11, 11, 0.65, 'MGP109A', { slot: 'power_chip' }), chip('helper', 12.4, 48.4, 8, 8, 0.7, 'MGS739'),
          chip('sound', -6, 64, 6, 6, 0.6, 'AMP537'), chip('sound2', 4, 64, 6, 6, 0.6, 'AMP537'), chip('secure', 14.4, 64, 3, 2.8, 0.5, 'STC1A3'), chip('sense', -4, 76, 5, 5, 0.6, 'PM616'), chip('drive', 7, 76.6, 6, 7, 0.6, 'PM946'), chip('charge', 0, -42, 6, 6.4, 0.6, 'CHG2017', { slot: 'charge_chip' }), chip('lamp', 9.6, -42, 5, 5, 0.6, 'PM946'), chip('port', 0, -54.6, 6, 6, 0.6, 'WPR5936'),
          chip('driver', 9.4, -53, 4.4, 4.8, 0.6, 'PM616'), chip('driver2', 16.6, -56.4, 4.4, 4.8, 0.6, 'PM616'), chip('motion', 16, -76, 2.4, 2.6, 0.7, '6AXIS'), chip('glow', 2, -73, 7, 7, 0.6, 'AMP537'), chip('glow2', 11.4, -68, 5, 6, 0.6, 'PM946'), chip('radio', 0.4, 103.4, 9.6, 11, 0.7, null, { finish: 'nickel_can', dot: false }), chip('front_end', 11.6, 102.6, 6, 8, 0.6, 'FEM5844'),
          chip('touch', 0.4, -118, 8, 7.4, 0.6, 'MTC-16'), chip('touch_driver', 11.4, -113.6, 4.6, 6, 0.6, 'PM616'), chip('usb', 17.2, -92, 4.4, 4.4, 0.55, 'WPR5936'), chip('usb_power', 17.2, -98.4, 3.6, 3.4, 0.55, 'PM946'), ...[32, 46, 60].map((x, i) => chip(`laser${i || ''}`, x, 95.4, 4, 3, 0.6, i % 2 ? 'PM946' : 'PM616')), chip('focus', 81.4, 95.8, 3.6, 3.6, 0.6, 'PM616'),
        ],
        coils: [...[-8, -4, 0, 4, 8, 12, 16].map((x) => ({ x, y: 38.6, w: 2.6, h: 2.2, t: 0.85 })), ...[-7, -2, 3, 8].map((x) => ({ x, y: 57.4, w: 3.6, h: 3.2, t: 0.95 })), ...[-5, 0, 5, 10].map((x) => ({ x, y: -62.6, w: 3, h: 2.6, t: 0.9 })), ...[26, 39, 53, 67].map((x) => ({ x, y: 95.4, w: 2.4, h: 2, t: 0.8 })), ...[1, 5].map((x) => ({ x, y: 88.6, w: 3, h: 2.4, t: 0.9 }))],
        cans: [
          can('main', '', [-11.1, -10.4, 22.2, 92.8], 1.08, { outline: shape(5.55, 41.2, [[-11.1, -10.4], [22.2, -10.4], [22.2, 82], [17.2, 82], [17.2, 92.8], [-7.8, 92.8], [-7.8, 85.6], [-11.1, 85.6]]), pits: [[-14, -40], [14, -40]], films: [['graphite_sheet', [[-10.3, -9.6], [21.4, -9.6], [21.4, 81.2], [16.4, 81.2], [16.4, 92], [-7, 92], [-7, 84.8], [-10.3, 84.8]]]] }),
          can('top', '_2', [-7.8, 94.2, 16.6, 113.6], 1.08, { outline: shape(4.4, 103.9, [[-7.8, 94.2], [16.6, 94.2], [16.6, 108.6], [11.2, 108.6], [11.2, 113.6], [-4.8, 113.6], [-4.8, 109.4], [-7.8, 109.4]]), films: [['graphite_sheet', [[-7, 95], [15.8, 95], [15.8, 107.8], [10.4, 107.8], [10.4, 112.8], [-4, 112.8], [-4, 108.6], [-7, 108.6]]]] }),
          can('mid', '_3', [-8.4, -86.4, 21.8, -30.2], 1.08, { outline: shape(6.7, -58.3, [[-8.4, -62], [-5, -62], [-5, -83.2], [7, -83.2], [7, -86.4], [21.8, -86.4], [21.8, -49], [16.6, -49], [16.6, -30.2], [8.5, -30.2], [8.5, -34.1], [3.3, -34.1], [3.3, -30.2], [-8.4, -30.2]]), films: [['graphite_sheet', [[-7.6, -61.2], [-4.2, -61.2], [-4.2, -82.4], [7.8, -82.4], [7.8, -85.6], [21, -85.6], [21, -49.8], [15.8, -49.8], [15.8, -34.9], [-7.6, -34.9]]]] }),
          can('low', '_4', [-5.4, -122.6, 20, -111.8], 0.8, { outline: shape(7.3, -117.2, [[-5.4, -122.6], [8.8, -122.6], [8.8, -119.2], [20, -119.2], [20, -111.8], [-5.4, -111.8]]) }), can('usb', '_5', [13.4, -101, 21, -88.6], 0.9, { films: [['graphite_sheet', rect(14, -94.6, 20.4, -89.2)]] }), can('arm', '_6', [24.6, 93.1, 73.8, 97.7], 1.08, { films: Array.from({ length: 9 }, (_, i) => ['tape_black', rect(35 + i * 4.1, 93.4, 38.4 + i * 4.1, 97.4)]) }), can('pair', '_7', [-1.4, 120.8, 2.4, 124.8], 0.8),
        ],
      },
      inner: { density: 0.25, keep: [], chips: [chip('mem', -4, 50, 4.6, 5, 0.5, 'NOR80'), chip('sense2', 12, -40, 3, 3, 0.45, 'PM616')], coils: [], cans: [{ id: 'low', x: 4.6, y: 6, w: 24, h: 40, t: 0.6, films: [['graphite_sheet', rect(-6, -12.4, 15.2, 24.6)]] }] },
    },
    wet: 'touch', wetSpots: [[6.1, -23, 6, 1.6], [4.5, -97.4, 7, 1.8], [21.3, 115, 1.4, 2]], short: { side: 'front', x: 8, y: -86.8 }, scrape: [-3, -97, 12, 3],
  },
};
