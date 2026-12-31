// Mango Slab Pro 11 of 2021 (names.companies.mango.devices.slabpro11b): body, cells and loudspeakers of the 2020 one. New: the computer chip on a redrawn main board, one big steel plate over all plugs at
// the bottom and one at the top, a charge port with a wide three-strip cable, a wide front camera and six screws in the camera plate. Millimetres, seen from the front, measured on photos of the real one.
import { screwsOf } from '../resize.js';
import { spec as A } from './slabpro11a.js';

const I = A.inside, top = A.board.z[0], cover = 0.45, PH = 'PH000', L = top + 1.02, F = A.board.faces.front, open = ['screen'];
const UPPER = [[-7.7, 107.2], [-7.7, 96.6], [-11.3, 71.5]], SENSOR = [[18.3, 96.4], [18.3, 107]], LOWER = [[-5.7, -64.3], [20.4, -64.3], [-5.7, -92.5], [20.4, -101], [15.8, -107.8]], BATTERY = [[19.9, -85.4]], CAMERA = [[56.4, 114.1], [68.8, 114.1], [70.6, 103.4], [71.3, 91], [55.9, 84.4], [83.9, 84.3]], BOARD = [[-9.8, 47], [19.8, 47], [-9.8, -28.6], [19.8, -28.6]];
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], mm = (id, part, spots, long, z = cover) => spots.map(([x, y], i) => ({ id, part, x, y, mm: long[i] ?? long[0], z: z + 0.15, under: 0.16, drive: PH }));
const chip = (id, x, y, w, h, t, print, more) => ({ id, x, y, w, h, t, ...(print && { print }), ...more }), wire = (joint, from, pts) => ({ joint, from, w: 0.6, round: true, material: 'strip_white', pts });
const P = [[20, -105.4], [-6.7, -98.2], [13.4, 97.3], [-7.2, 101.4], [20, -109], [-5.9, -103.6], [13.4, 106.8], [-2, 101.4]], turned = [1, 5], W = 0.11; // P: plugs of the eight loudspeakers, W: height of a thin wire at its plug
const pts = {
  screen: [[-30, -85, 0.6], [-14, -85, 0.58], [-4, -83.6, 0.36], [0.6, -78.6, 0.3], [0.6, -74.2, 0.28], [0.6, -72.4, L]], screen_power: [[-30, -91.8, 0.6], [-14, -91.8, 0.58], [-6, -91.8, 0.38], [6, -91.4, 0.38], [12, -88, 0.38], [13.8, -82, 0.38], [13.8, -76, 0.36], [13.8, -73.6, 0.28], [13.8, -72.4, L]],
  touch: [[-30, -65, 0.6], [-14, -65, 0.58], [-6, -65, 0.36], [-3.6, -65, L]], light_sensor: [[36, 101.8, 0.72], [27, 101.8, 0.66], [22.6, 101.8, 0.5], [20.6, 101.8, L]],
};

export const spec = {
  ...A, id: 'slabpro11b',
  front: { ...A.front, cut: { ...A.front.cut, w: 3.8, h: 3.8, r: 1.65 } }, back: { ...A.back, material: 'phone_slabpro11b_back' }, screenMaterial: 'phone_slabpro11b_screen', batteryMaterial: 'phone_slabpro11b_battery', boardMaterial: 'phone_slabpro11b_board',
  variants: [...A.variants, { id: 'gb2048', gb: 2048, storage: { print: 'STASHA NV-2T' } }].map((v) => ({ ...v, ram: v.gb < 1024 ? { gb: 8, print: 'RIMECO LP4X 4GB' } : { gb: 16, print: 'RIMECO LP4X 8GB' } })),
  colours: { grey: { ...A.colours.grey, back: '#6b6c71', metal: '#6b6c71' }, silver: A.colours.silver },
  inside: {
    ...I,
    frontCamera: { x: -1, y: 116.4, w: 49, h: 6.8, z: [-0.98], modules: [{ name: 'infrared', x: -15.4, y: 118, w: 8, h: 6, z: 1.75, window: 4 }, { name: 'camera', x: -0.6, y: 118.2, w: 7, h: 6, z: 1.9 }, { name: 'dots', x: 13.8, y: 118, w: 8, h: 5.4, z: 1.7, window: 3 }] },
    portFlex: { ...I.portFlex, outline: [[-8.4, -119.2], [8.4, -119.2], [8.4, -109], [-8.4, -109]], plates: [[0, -112.4, 12.6, 5.6]] },
    cables: [
      ...I.cables.filter((c) => !/speaker|dock|front_camera|infrared|dot_proj/.test(c.joint)).map((c) => (c.joint === 'port' ? { ...c, w: 8.4, pts: [[1.4, -109.4, -1.2], [1.4, -108.2, -0.6], [1.4, -106.4, 0.18], [1.4, -98, 0.2], [1.4, -95.4, L]] } : c.joint === 'battery' ? { ...c, w: 4, pts: [[24, -80, -0.6], [23.2, -80, -0.2], [20.4, -80, L]] } : { ...c, ...(c.joint === 'screen' && { w: 7.6 }), pts: pts[c.joint] ?? c.pts })),
      wire('speaker', 'loudspeaker', [[24.4, -104, 0], [23.4, -104.8, 0], [22.6, -105.4, 0.05], [21.8, -105.4, W]]), wire('speaker_2', 'loudspeaker_2', [[-13.6, -98, 0], [-11.6, -98.1, 0.05], [-9.4, -98.2, 0.05], [-8.2, -98.2, W]]),
      wire('speaker_3', 'loudspeaker_3', [[22.8, 94.4, 0], [21, 93.8, 0], [17, 94, 0], [15.6, 95.4, 0], [15.2, 97.2, W]]), wire('speaker_4', 'loudspeaker_4', [[-13.6, 98.6, 0], [-12, 99, 0], [-11, 100.6, 0.02], [-9, 101.4, W]]),
      wire('speaker_5', 'loudspeaker', [[33, -116.6, -0.6], [29, -115, -1], [25, -112.6, -0.8], [23.2, -110, -0.2], [22.8, -109.2, 0.05], [21.8, -109, W]]), wire('speaker_6', 'loudspeaker_2', [[-28, -116.6, -0.6], [-24.4, -113, -1.2], [-12.4, -112, -1.4], [-10.8, -109, -1.2], [-10.4, -105.4, -0.2], [-9, -103.7, 0.05], [-7.4, -103.6, W]]),
      wire('speaker_7', 'loudspeaker_3', [[25, 115, -0.6], [22.4, 113.6, -0.8], [18, 112.6, -0.8], [15.8, 111.6, -0.3], [15.6, 108.4, 0], [15.2, 107, W]]), wire('speaker_8', 'loudspeaker_4', [[-35, 114, -0.6], [-31, 112.6, -1], [-14, 111.4, -1.2], [-11, 109.4, -0.6], [-10.6, 105.4, 0], [-8, 104, 0], [-4.4, 103.6, 0], [-3.6, 102, 0.08]]),
      { joint: 'dock', w: 4, side: [1, 0, 0], pts: [[12.2, -110.8, -2], [12.2, -110.2, -1.8], [12.2, -109.6, -1.2], [12.2, -108.4, L - 0.1]] },
      { joint: 'front_camera', w: 4, side: [-1, 0, 0], pts: [[4.5, 114.8, -0.6], [4.5, 112.6, -0.5], [4.5, 111, 0], [4.5, 109, L]] }, { joint: 'infrared', from: 'front_camera', w: 4, pts: [[-10, 114.8, -0.6], [-8.4, 112.4, -0.5], [-6, 110.8, 0.1], [-3, 106.4, 0.34], [-0.4, 103.2, 0.32], [1.8, 101.4, L]] },
      { joint: 'dot_projector', from: 'front_camera', w: 3.2, side: [-1, 0, 0], pts: [[11.4, 114.6, -0.6], [11.4, 112.4, -0.5], [11.4, 110.6, 0.1], [11.4, 106, 0.3], [11.4, 103.4, L]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, material: 'graphite_sheet', outline: [[-13, 69.6], [22.4, 69.6], [22.4, 94.6], [15.4, 94.6], [15.4, 109.6], [-9.8, 109.6], [-9.8, 98.4], [-13, 98.4]], foam: [[4.5, 106.8, 7, 3], [8, 101.2, 12, 3]] },
      { slot: 'sensor_cover', z: cover - 0.07, material: 'cover_steel', outline: rect(15.9, 95, 20.9, 108.8), foam: [[18.3, 101.8, 3.4, 6]] },
      { slot: 'lower_cover', z: cover, material: 'graphite_sheet', outline: [[-10.4, -72.4], [-8.2, -72.4], [-8.2, -106.4], [10, -106.4], [10, -109.9], [22.6, -109.9], [22.6, -96.6], [21, -96.6], [21, -91], [22.6, -91], [22.6, -80.4], [24.2, -80.4], [24.2, -59.4], [-10.4, -59.4]], foam: [[7, -71.2, 26, 3], [4, -65, 17, 3], [1.4, -93, 8, 3]] },
      { slot: 'middle_cover', z: 0.16, material: 'stiffener_steel', outline: rect(13.2, -92.6, 21.6, -76.2), foam: [[17.4, -80.4, 5, 4]] },
      { slot: 'camera_cover', z: cover - 0.07, material: 'cover_steel', outline: [[54.4, 82], [85.2, 82], [85.2, 86.2], [81.2, 86.2], [81.2, 84.4], [75.4, 84.4], [75.4, 88.6], [72.8, 88.6], [72.8, 104.8], [70, 104.8], [70, 115.6], [55, 115.6], [55, 112.8], [57.8, 112.8], [57.8, 89], [54.4, 89]], ridges: [102.6, 98.6, 94.6].map((y) => [61, y, 5, 3.2]), foam: [[62, 85.6, 7, 3]] },
    ],
    screws: [
      ...mm('cover', 'board_cover', UPPER, [1.2]), ...mm('sensor_cover', 'sensor_cover', SENSOR, [2, 1.3], cover - 0.07), ...mm('lower_cover', 'lower_cover', LOWER, [2, 2, 1.3]), ...mm('battery', 'middle_cover', BATTERY, [1.8], 0.16), ...mm('camera_cover', 'camera_cover', CAMERA, [1.3, 2, 2, 1.8, 1.3, 1.5], cover - 0.07),
      ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 1.8, z: top, post: false, drive: PH, headR: 0.95 })), ...screwsOf('port', -0.4, [[8.4, -115.6, 1.9], [-8.4, -115.6, 1.9]]), ...screwsOf('front_camera', -0.5, [[-22.6, 115.2, 2.1], [20.6, 115.2, 2.1]]),
    ],
    screen: {
      ...I.screen, foil: 'alu_inner',
      films: [
        ['sticker_black', rect(-10, 58, 6, 70), 0.02], ['sticker_black', rect(-13, -68, 11, -36), 0.02], ['coil_label', rect(-70, 60, -56, 64), 0.02], ['coil_label', rect(-62, 84, -47, 88), 0.02], ['sticker_black', rect(-79, 103, -71, 111), 0.02], ['flex_black', rect(-80, -121, 80, -114), 0.05], ['sticker_black', rect(-79, 111, 79, 116), 0.04], ['flex_black', rect(-79, -112, 40, -102), 0.08],
        ['graphite_sheet', rect(-56, -110.6, 10, -103.4), 0.1], ['flex_black', rect(-34, -103, -24, -60), 0.05], ['flex_black', rect(-34, -94.6, -14, -80.8), 0.05], ['flex_black', rect(33, 98, 52, 106), 0.05], ['flex_black', rect(45.6, 105, 52, 113), 0.05],
        ...[-74, -40, 40, 74].map((x) => ['contact_gold', rect(x - 3, -117.8, x + 3, -114.8), 0.07]), ...[-54, -46, -30, 30, 46, 54].map((x) => ['contact_gold', rect(x - 2, 112, x + 2, 114.4), 0.07]),
      ],
    },
    order: {
      parts: { ...I.order.parts, front_camera: { under: [...open, 'board_cover'] }, port: { under: [...open, 'lower_cover'] }, dock: { under: [...open, 'port', 'lower_cover'], bond: ['tape', 1] }, ...Object.fromEntries([['', 'lower'], ['_2', 'lower'], ['_3', 'board'], ['_4', 'board']].map(([n, c]) => [`loudspeaker${n}`, { under: [...open, `${c}_cover`], bond: ['glue', 2] }])) },
      joints: { ...I.order.joints, ...Object.fromEntries(P.map((_, i) => [`speaker${i ? `_${i + 1}` : ''}`, [...open, i % 4 < 2 ? 'lower_cover' : 'board_cover']])), port: [...open, 'lower_cover'], dock: [...open, 'lower_cover'] },
    },
  },

  board: {
    ...A.board, seed: 121,
    outline: [[-8.2, -106.8], [9.4, -106.8], [9.4, -109.9], [22.5, -109.9], [22.5, -60], [22.5, 81.2], [81.8, 81.2], [81.8, 88.4], [66, 88.4], [66, 94], [58, 94], [58, 87], [21, 87], [21, 109.9], [-9.4, 109.9], [-9.4, 86], [-12.7, 86], [-12.7, -60], [-8.2, -65]],
    holes: [...UPPER, ...SENSOR, ...LOWER, ...BATTERY, CAMERA[4]].map(([x, y]) => ({ x, y, r: 1.15 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'screen', x: 0.6, y: -71.2, n: 64 }, { joint: 'screen_power', x: 14, y: -71.2, n: 56 }, { joint: 'touch', x: -0.6, y: -65, n: 24 }, { joint: 'light_sensor', x: 18.3, y: 101.8, n: 24, a: 90 },
      ...P.map(([x, y], i) => ({ joint: `speaker${i ? `_${i + 1}` : ''}`, x, y, n: 6, a: turned.includes(i) ? 90 : 0, W: 2.4, pitch: 0.5 })),
      { joint: 'port', x: 1.4, y: -92.9, n: 40 }, { joint: 'dock', x: 12.2, y: -106.3, n: 12 }, { joint: 'battery', x: 17.2, y: -80, n: 10, a: 90, W: 3, pitch: 0.6 }, ...A.board.sockets.filter((s) => /buttons|camera_main|camera_wide|flash/.test(s.joint)),
      { joint: 'front_camera', x: 4.5, y: 106.8, n: 24 }, { joint: 'infrared', x: 4.5, y: 101.4, n: 24 }, { joint: 'dot_projector', x: 11.4, y: 101.4, n: 20 }, { joint: 'aerial_right', x: 19.6, y: 83, coax: true, tail: 0 }, { joint: 'aerial_left', x: -10.4, y: 83.8, coax: true, tail: 180 },
    ],
    faces: {
      front: {
        density: 0.7, keep: [[13, -92.8, 21.8, -76]],
        chips: [
          chip('processor', -0.6, 14, 18.6, 22.4, 0.95, null, { finish: 'nickel_can', paste: true }), ...[19.8, 8.2].map((y, i) => chip(`ram${i}`, 15.2, y, 11, 10.4, 0.8, null, { slot: 'ram', nr: i ? '_2' : '' })), chip('storage', -2.4, 36.6, 14, 12, 0.95, null, { slot: 'storage' }), chip('storage_twin', 12.4, 37.4, 6, 7, 0.6, 'NOR80'),
          chip('power', 2, -12, 11, 11, 0.65, 'MGP109A', { slot: 'power_chip' }), chip('charge', 0.4, -47.6, 6, 6.4, 0.6, 'CHG2017', { slot: 'charge_chip' }), chip('helper', 14, -11, 8, 8, 0.7, 'MGS739'), chip('sound', -6, 56, 6, 6, 0.6, 'AMP537'), chip('sound2', 4, 56, 6, 6, 0.6, 'AMP537'), chip('secure', 14.4, 60, 3, 2.8, 0.5, 'STC1A3'),
          chip('port', -5, -34, 6, 6, 0.6, 'WPR5936'), chip('lamp', 6, -34, 5, 5, 0.6, 'PM946'), chip('driver', 9.4, -43.6, 4.4, 4.8, 0.6, 'PM616'), chip('driver2', 9.4, -50.6, 4.4, 4.8, 0.6, 'PM616'), chip('motion', 16, -36, 2.4, 2.6, 0.7, '6AXIS'),
          chip('radio', 0.4, 89.6, 9.6, 11, 0.7, null, { finish: 'nickel_can', dot: false }), chip('front_end', 11, 89, 6, 8, 0.6, 'FEM5844'), chip('locator', 0, 77.6, 5.6, 4.4, 0.6, 'PM946'), chip('touch', -1.4, -82.4, 9, 9.4, 0.6, 'MTC-16'), chip('touch_driver', 8, -82.6, 5, 7, 0.6, 'PM616'), chip('usb', 1.8, -102.2, 5, 4.6, 0.55, 'WPR5936'), chip('usb_power', 12.4, -98.4, 4.6, 5, 0.55, 'PM946'),
          chip('laser', 30, 84.4, 4, 3, 0.6, 'PM616'), chip('laser2', 40, 84.4, 4, 3, 0.6, 'PM946'),
        ],
        coils: [...[-8, -4, 0, 4, 8, 12, 16].map((x) => ({ x, y: -20.8, w: 2.6, h: 2.2, t: 0.85 })), ...[-7, -2, 3, 8].map((x) => ({ x, y: 46.6, w: 3.6, h: 3.6, t: 0.95 })), ...[-5.4, -10, -14.6].map((y) => ({ x: -8, y, w: 2.6, h: 3, t: 0.85 })), ...[25.4, 35, 45.4].map((x) => ({ x, y: 84.4, w: 2.4, h: 2, t: 0.8 }))],
        cans: [
          { ...F.cans[0], x: 4.9, w: 33.6, films: [['graphite_sheet', rect(-12.2, -58.8, 22, 71)]] }, { id: 'top', slot: 'board_shield', nr: '_2', x: 4.4, y: 85, w: 24.6, h: 22.4, t: 1.08, films: [['graphite_sheet', rect(-7, 74.8, 15.8, 95.4)]] },
          { id: 'low', slot: 'board_shield', nr: '_3', x: 2.4, y: -82.6, w: 20.4, h: 13.6, t: 0.8, films: [['graphite_sheet', rect(-7.2, -88.8, 12, -76.4)]] }, { id: 'usb', slot: 'board_shield', nr: '_4', x: 1.8, y: -102.2, w: 11.4, h: 8.6, t: 0.8 }, { id: 'side', slot: 'board_shield', nr: '_5', x: 12.4, y: -98.2, w: 8.8, h: 10.6, t: 0.8, films: [['graphite_sheet', rect(8.6, -102.9, 16.2, -93.5)]] },
          { id: 'arm', slot: 'board_shield', nr: '_6', x: 35.6, y: 84.3, w: 26.4, h: 4.8, t: 1.08 },
        ],
      },
      inner: A.board.faces.inner,
    },
    wetSpots: [[-0.6, -67.8, 6, 1.6], [13.4, -67.6, 6, 1.6], [18.3, 98.6, 1.6, 2]], short: { side: 'front', x: 9.6, y: -68 }, scrape: [8, -74.6, 20, 5],
  },
};
