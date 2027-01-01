// Mango Slab Mini 6 (names.companies.mango.devices.slabmini6): the small tablet of 2021. Flat sides, an even border, all keys on the top edge (the power key is the fingerprint reader), one round
// camera with a lamp under it. It opens to the left. One big cell on pull-out strips, the main board on the right side with an arm along the top and one along the bottom, two loudspeakers with
// square cones. Measured on a photo of the real one opened, scaled to true size. Millimetres, seen from the front; the camera is seen from behind.
import { screwsOf } from '../resize.js';
import { spec as A } from './slabair4.js';

const I = A.inside, top = -0.75, cover = 0.45, PH = 'PH000', L = top + 1.02, W = 0.11, open = ['screen']; // L, W: height of a flat cable and of a thin wire where they reach their plug
const FRONT = [[5.5, 83.1], [5.6, 76.2]], LOWER = [[-7.7, -68], [15.9, -69], [31.5, -69.5], [31.5, -81.5], [9.3, -84.8]], CAMERA = [[45.2, 78.2], [56.3, 56]], BOARD = [[57.2, 47.6], [56.6, -76]];
const rows = (from, n, pitch) => Array.from({ length: n }, (_, i) => +(from + i * pitch).toFixed(3)), grille = { bottom: [rows(15.5, 9, 2.6), rows(-36.3, 9, 2.6)], top: [rows(13, 7, 2.6), rows(-28.6, 7, 2.6)] };
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], mm = (id, part, spots, long) => spots.map(([x, y], i) => ({ id, part, x, y, mm: long[i] ?? long[0], z: cover + 0.15, under: 0.16, drive: PH }));
const magnet = (x, y, w = 3.6, h = 3.6, t = 1.7) => [x, y, w, h, t, 'nickel_can'], wire = (joint, from, w, material, pts) => ({ joint, from, w, round: true, material, pts });
const chip = (id, x, y, w, h, t, print, more) => ({ id, x, y, w, h, t, ...(print && { print }), ...more }), gold = (id, x, y, w, h, t = 0.5) => chip(id, x, y, w, h, t, null, { finish: 'contact_gold', dot: false });
const can = (id, nr, o, film, t = 1.08) => { const u = o.map((p) => p[0]), v = o.map((p) => p[1]), a = Math.min(...u), b = Math.min(...v), c = Math.max(...u), d = Math.max(...v), x = (a + c) / 2, y = (b + d) / 2; return { id, slot: 'board_shield', nr, x, y, w: c - a, h: d - b, t, outline: o.map((p) => [p[0] - x, p[1] - y]), films: [['graphite_sheet', film]] }; };
const plain = { contacts: [], steel: { plates: [], holes: [] } };

export const spec = {
  id: 'slabmini6', kind: 'tablet',
  size: { w: 134.8, h: 195.4, d: 6.3 }, corner: { r: 11.6, ramp: 0.1 }, glassIn: 2.45,
  frame: { ...A.frame, flat: 2.7, lip: 3.03, shelf: 2.22, back: { flat: 2.6, soft: 0.55 } },
  front: { active: 9.4, curve: 0.3, cut: { w: 3.6, h: 3.6, x: 0, y: 92.5, lens: 0, r: 1.55, border: true }, earpiece: { kind: 'none' } },
  back: { material: 'phone_slabmini6_back', solid: true, trace: { d: 2.1, w: 1.6, y: 84.4 } },
  camera: { x: -55.3, y: 85, w: 12.2, h: 12.2, r: 6.1, high: 0.9, soft: 0.35, foot: 0.25, ramp: 0, material: 'phone_frame', ringMaterial: 'lens_ring_dark', lenses: [{ name: 'main', x: -55.3, y: 0, r: 5.1, slim: true }], extras: { mic: { x: -55.3, y: -9.9, r: 0.5, flat: true }, flash: { x: -55.3, y: -15.2, r: 1.9, flat: true } } },
  sides: {
    ...A.sides, inlay: { y: -8, len: 40, w: 3.2 },
    buttons: [{ name: 'button_power', side: 'top', x: 46, y: 97.7, len: 14.6, w: 2.5, z: 0 }, ...[['up', -46.6], ['down', -36.8]].map(([k, x]) => ({ name: `button_volume_${k}`, side: 'top', x, y: 97.7, len: 8.8, w: 2.2, z: 0 }))],
    meshes: ['bottom', 'top'].flatMap((side) => grille[side].map((x, i) => ({ name: `speaker_mesh_${side}_${i ? 'left' : 'right'}`, side, r: 0.82, x }))),
  },
  screenMaterial: 'phone_slabmini6_screen', batteryMaterial: 'phone_slabmini6_battery', boardMaterial: 'phone_slabmini6_board',
  variants: A.variants,
  colours: Object.fromEntries([['grey', '#6b6c71'], ['pink', '#e8cdc7'], ['purple', '#b9b5d3'], ['starlight', '#e6dfd3']].map(([k, c]) => [k, { back: c, metal: c, band: c }])),

  inside: {
    z: { plate: [-2.38, -2.22], top: 2.05 }, plateMaterial: 'phone_plate', plateHoles: [],
    ribs: [
      ...[75.6, 72].flatMap((y) => [magnet(-57.4, y, 2.7, 2.4), magnet(-60.8, y, 2.7, 2.4)]), ...[66.5, 61.7, 57, 1, -12, -16.8, -43.5, -48, -58.3, -63.2].map((y) => magnet(-61.4, y)), magnet(-61.4, -74.6, 3.6, 2.2), magnet(-56.2, -74.6, 6, 2.2),
      [-53.4, 73.2, 3.2, 6.2, 1.2, 'port_insert'], [-55.8, 66, 5, 5, 0.8, 'port_insert'], // soft pads beside the top loudspeaker
      [61.3, 61, 2.2, 32, 2.6, 'stiffener_steel'], [63.6, 61, 1.8, 33, 1.7, 'port_insert'], ...[29.6, 24.6, -20.4, -25.4].map((y) => magnet(63.2, y, 2.6, 4.2)), [61.6, -6, 3, 24, 0.7, 'graphite_sheet'],
      [-56.2, 83, 8.6, 9.6, 0.5, 'pcb_black'], [-55, 87.6, 2.4, 2.4, 0.9, 'stiffener_steel'], [-52.8, 85.2, 2, 2, 0.9, 'stiffener_steel'], [-59.4, 86.4, 1, 3, 0.8, 'nickel_can'], [-53.6, 82.4, 2.4, 1.6, 0.8, 'nickel_can'], [-58, 81.6, 2, 1.2, 0.9, 'contact_gold'],
      [19.6, 88.6, 10, 4.6, 0.5, 'pcb_black'], [19.6, 88.4, 2, 3.6, 1.2, 'contact_gold'], [16.4, 88.6, 1, 2.6, 0.8, 'nickel_can'], [22.6, 88, 1, 1.4, 0.8, 'nickel_can'], [20, 93.4, 4.8, 3.2, 2.6, 'port_insert'], [10, 88, 5.4, 3, 0.3, 'stiffener_steel'], [36, 88, 4.6, 3, 0.3, 'stiffener_steel'],
      [-45, -90.4, 10, 3.6, 0.6, 'port_insert'], [-24.6, -91, 8, 2.6, 0.4, 'stiffener_steel'], [-12.4, -89.8, 4, 2.2, 0.7, 'stiffener_steel'], [33, -91.4, 42, 3.4, 0.5, 'pcb_black'], [57, -87, 5, 8, 0.5, 'pcb_black'], ...[14.6, 17, 19.4].map((x) => [x, -91.2, 1.2, 1, 0.8, 'nickel_can']), [27, -91.2, 1.4, 1.6, 0.9, 'contact_gold'], [49.6, -91.2, 1.4, 1.6, 0.9, 'contact_gold'],
      [57.4, -84.6, 1.6, 1, 0.8, 'nickel_can'], [57.4, -87.4, 1.6, 1, 0.8, 'nickel_can'], ...[-56.5, -61, -58].map((x, i) => [x, [-88, -87.6, -84.6][i], 2, 2, 0.5, 'stiffener_steel']),
    ],
    floor: [['graphite_sheet', rect(32.4, -60, 57.4, 66)]],
    battery: { outline: rect(-50.3, -58.8, 30, 67.2), r: 1.8, z: [-2.05, 0.4], belly: [-10, 4], bellyR: [26, 36], strips: [56, 36.6, -22.4, -41.4].map((y) => [-11, y, 72, 8, -50.4, y, 180]), guard: [-13.4, -61.6, 0, 64], guardParts: 21, tape: [[-13.5, -61.5, 67, 6.2], [-49.4, 4, 1.6, 124], [29.1, 4, 1.6, 124]] },
    cameras: [{ name: 'main', x: 55.3, y: 85, w: 9.6, h: 9.4, z: [-1.4, 1.1], comb: 0, face: 'graphite_sheet', lensR: 4 }], cameraBars: [], lamp: true, flash: { x: 55.3, y: 69.8, w: 5.6, h: 4.4 },
    frontCamera: { x: 0, y: 92.6, w: 9.4, h: 6.6, z: [-1.6], modules: [{ name: 'camera', x: 0, y: 92.5, w: 7, h: 5.8, z: 2 }] },
    speakers: [
      { slot: 'loudspeaker', print: 'MSP-SM6', label: [-47.6, -76, 5.4, 2.7], outline: rect(-51.8, -87.2, -15.2, -65.2), z: [-2.17, 0.6], track: [-33.6, -78, 22.6, 13.8, 3.8], vent: [-33.6, -78.8], ...plain },
      { slot: 'loudspeaker_2', print: 'MSP-SM6', label: [-41.8, 78.6, 9, 4.5], outline: rect(-50.4, 70.1, -2.6, 86.8), z: [-2.17, 0.6], track: [-19.5, 78.4, 22.6, 13.4, 3.8], vent: [-19.5, 78.4], ...plain, boxes: [['port_insert', -5.4, 74, 4, 6.6, 0.5, 0.72]] },
    ],
    portFlex: { z: -1.94, outline: [[-9.8, -96], [9.8, -96], [9.8, -88], [-9.8, -88]], plates: [[0, -90.6, 13, 4.4]], mics: [[-14.4, -93]], tiny: [], sockets: [] },
    waves: [{ slot: 'wave_left', x: -18.4, y: 90.2, w: 23, h: 3.8, z: [-2.17, -1.6], flat: true, material: 'pcb_black' }, { slot: 'wave_top', x: 32.6, y: 93, w: 13, h: 3, z: [-2.17, -1.6], flat: true, material: 'pcb_black' }],
    buttonStrips: [{ slot: 'buttons_left', side: 'top', from: 31.6, to: 51.8, at: [36.8, 46.6] }, { slot: 'buttons_right', side: 'top', from: -53.4, to: -38.6, at: [-46] }],
    tornCable: 'touch', fingers: [[-64.4, 40, 0], [-64.4, -30, 0]], pads: [[10, 91.6, 0], [36, 90.4, 0], [-28, -91, 0]], antennas: [],
    cables: [
      { joint: 'screen', from: 'screen', w: 4.4, side: [1, 0, 0], pts: [[20.8, -60.4, 0.66], [20.8, -63, 0.6], [20.8, -66, 0.42], [20.8, -71, 0.36], [20.8, -73, L]] }, { joint: 'touch', from: 'screen', w: 4.4, side: [1, 0, 0], pts: [[25.6, -60.4, 0.66], [25.6, -63, 0.6], [25.6, -66, 0.42], [25.6, -77, 0.36], [25.6, -79.4, L]] },
      wire('speaker', 'loudspeaker', 0.8, 'strip_white', [[-16, -83.4, 0], [-14.6, -82.6, 0], [-13.6, -80.4, 0.05], [-13.4, -76, 0.05], [-13.3, -72.6, 0.05], [-12.8, -70, W]]), wire('speaker_2', 'loudspeaker_2', 0.8, 'port_insert', [[-3.4, 73, 0], [-1.2, 72.6, -0.2], [2, 71.2, -0.6], [14, 70.9, -0.8], [22.6, 71, -0.6], [24.8, 72, -0.2], [25.2, 74, 0], [25.2, 75, W]]),
      wire('aerial_left', 'wave_left', 1, 'port_insert', [[-7.6, 90, -1.5], [-5.6, 88.8, -1.8], [4, 87.6, -1.6], [9.4, 87, -0.6], [12, 85.6, 0], [12.8, 83, 0], [12.9, 77, 0], [13.4, 74, -0.1], [15.4, 72.4, -0.2], [20, 72.3, -0.3], [25, 72.4, -1], [28.6, 71, -0.6], [30.4, 69.4, -0.4]]),
      wire('aerial_right', 'wave_top', 1, 'port_insert', [[29.4, 91.8, -1.5], [28.8, 89.6, -1.5], [29.2, 87.2, -0.6], [29.6, 85.6, 0], [30, 80, 0], [30, 75.4, 0], [30.8, 72, 0.1], [33, 69.8, 0.1], [34.8, 68.4, -0.2]]),
      { joint: 'port', w: 10, side: [1, 0, 0], pts: [[-0.5, -88.6, -1.5], [-0.5, -87.6, -1.3], [-0.5, -86.6, -0.4], [-0.5, -85.2, 0.18], [-0.5, -83, 0.42], [-0.5, -73, 0.42], [-0.5, -70.8, L]] }, { joint: 'battery', w: 4, pts: [[25.8, -58, -0.6], [25.8, -60.6, -0.8], [25.4, -63.4, -0.6], [24.4, -65.4, 0.1], [23.7, -66.6, L]] },
      { joint: 'camera_main', w: 5, side: [1, 0, 0], pts: [[56, 81, -0.3], [56, 79.6, 0], [56, 70, 0.1], [56, 67, 0.2], [56, 65, L]] }, { joint: 'flash', from: 'lamp', w: 2.6, side: [1, 0, 0], pts: [[50.9, 71.6, -1.95], [50.9, 70, -1.9], [50.9, 69, -1.4], [50.9, 68, -0.2], [50.9, 65, L]] },
      { joint: 'front_camera', w: 5, side: [1, 0, 0], pts: [[1, 90.4, -1.2], [1, 88, -1], [1, 86.6, -0.4], [1, 85, 0.1], [1, 83.4, L]] }, { joint: 'buttons_left', w: 2, pts: [[-32.6, 94.6, 0], [-29.6, 94, -0.2], [-8, 93.8, -0.4], [-6.4, 92, -0.4], [-5.9, 89.4, -0.3], [-3.6, 88.1, -0.1], [3.4, 87.9, 0.1], [8, 87.2, 0.2], [8.6, 84.6, 0.3], [8.4, 81.4, 0.3], [7.4, 79.7, L]] },
      { joint: 'buttons_right', w: 3, pts: [[43.4, 94.4, 0], [42.6, 91.6, -0.3], [41.2, 88.6, -0.2], [41, 86.6, 0.1], [41, 85, L]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, material: 'stiffener_steel', outline: [[-1.7, 74.4], [11.7, 74.4], [11.7, 82], [8.8, 85.3], [-1.7, 85.3]], foam: [[1, 79.7, 3, 6]] }, { slot: 'lower_cover', z: cover, material: 'stiffener_steel', outline: [[5.4, -87], [33.5, -87], [33.5, -66.3], [-9.9, -66.3], [-9.9, -70.9], [5.4, -70.9]], foam: [[24.7, -74.6, 13, 3], [23.7, -81.2, 11, 3]] },
      { slot: 'camera_cover', z: cover, material: 'stiffener_steel', outline: [[54.3, 54], [58.7, 54], [58.7, 78.4], [50, 78.4], [50, 80.3], [43.4, 80.3], [43.4, 65.2], [48, 65.2], [48, 57.4], [54.3, 57.4]], foam: [[56, 61.4, 3, 6], [51, 61.4, 3, 6]] },
    ],
    screws: [
      ...mm('cover', 'board_cover', FRONT, [1.2]), ...mm('lower_cover', 'lower_cover', LOWER, [1.2]), ...mm('camera_cover', 'camera_cover', CAMERA, [1.2]), ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 1.4, z: top, post: false, drive: PH, headR: 0.95 })), ...screwsOf('port', -0.5, [[8.4, -91.8, 1.7], [-8.4, -91.8, 1.7]]),
    ],
    screen: {
      z: 0.85, foil: 'shield_can', sheet: rect(-62, -92.6, 61.6, 92.6),
      films: [
        ['graphite_sheet', [[31.4, -87.6], [55, -87.6], [55, -79.6], [45.2, -79.6], [45.2, -58.2], [57.6, -58.2], [57.6, 77.6], [47.6, 77.6], [47.6, 84.6], [-1.4, 84.6], [-1.4, 71.6], [31.4, 71.6]], 0.02], ['graphite_sheet', rect(6.2, -88.2, 31, -70.6), 0.02], ['graphite_sheet', rect(-10.8, -85.6, 5.8, -73.2), 0.02], ['sticker_black', rect(40.8, 85.4, 51, 92.4), 0.03],
        ['contact_gold', rect(4.6, 87.8, 40.4, 92.4), 0.03], ['contact_gold', rect(-50, 87.8, -4.8, 92.4), 0.03], ['contact_gold', rect(9.6, -92.8, 51, -88.8), 0.03], ['contact_gold', rect(-49, -92.8, -8, -88.8), 0.03], ['contact_gold', rect(-59.8, 82.6, -55, 90), 0.02], ['contact_gold', rect(-57.6, -90, -53.8, -86), 0.02], ['tape_black', rect(-48, -81, -40, -73), 0.02],
        ['flex_black', rect(-62.4, -86, -53.6, 80), 0.08], ['nickel_can', rect(-60.2, 11.6, -54.2, 72.4), 0.36], ['nickel_can', rect(-62.2, 22, -58.4, 44), 0.36], ['sticker_black', rect(-59.6, 46, -54.8, 71.8), 0.39], ['sticker_black', rect(-60.2, -63, -54.2, 10), 0.34], ['nickel_can', rect(-62.8, -41, -60, -20), 0.36],
        ['flex_black', rect(-55, -67.8, 24, -60.6), 0.1], ['flex_black', rect(18.2, -67, 28.2, -59.8), 0.12],
      ],
      driver: { x: -57.8, y: -76, w: 7.6, h: 17 }, driverChips: [[0, 3, 4, 4], [0, -4, 3.4, 3]], hooks: [], pads: [], sensor: { x: 45.4, y: 93.4 },
    },
    order: {
      parts: {
        board_cover: { under: open }, lower_cover: { under: open }, camera_cover: { under: open }, rear_camera: { under: [...open, 'camera_cover'], bond: ['glue', 2] }, lamp: { under: [...open, 'camera_cover', 'rear_camera'], bond: ['tape', 1] }, front_camera: { under: [...open, 'board_cover'], bond: ['tape', 1] },
        loudspeaker: { under: open, bond: ['glue', 2] }, loudspeaker_2: { under: open, bond: ['glue', 2] }, wave_left: { under: open, bond: ['tape', 1] }, wave_top: { under: open, bond: ['tape', 1] }, port: { under: open }, buttons_left: { under: [...open, 'board_cover'], bond: ['tape', 2] }, buttons_right: { under: open, bond: ['tape', 2] },
        board: { under: [...open, 'board_cover', 'lower_cover', 'camera_cover'], bond: ['tape', 3] }, battery: { under: [...open, 'lower_cover', 'battery_strip'], bond: ['tape', 1] }, board_shield: { on: 'board', under: open, bond: ['solder', 4] },
        ...Object.fromEntries(['ram', 'storage', 'power_chip', 'charge_chip'].map((c) => [c, { on: 'board', under: [...open, 'board_shield'], bond: ['solder', 1] }])),
      },
      joints: { screen: ['lower_cover'], touch: ['lower_cover'], speaker: open, speaker_2: open, aerial_right: open, aerial_left: open, port: [...open, 'lower_cover'], battery: [...open, 'lower_cover'], camera_main: [...open, 'camera_cover'], flash: [...open, 'camera_cover'], front_camera: [...open, 'board_cover'], buttons_left: [...open, 'board_cover'], buttons_right: open },
    },
  },

  board: {
    seed: 621, z: [top, top - 0.75], fold: { y: -12, dx: 43.6, down: 11.6, pad: 43.6 }, // pad: the picture is that much wider on the left, so the lower half has room beside the upper one
    outline: [[33, -87.6], [49.4, -87.6], [52.4, -84.6], [52.4, -78], [59, -78], [59, 68], [48, 68], [48, 86], [-1.8, 86], [-1.8, 74.8], [30.7, 74.8], [30.7, -64.8], [-14.6, -64.8], [-14.6, -80], [-12.4, -86.6], [33, -86.6]],
    holes: [...FRONT, ...LOWER, ...CAMERA].map(([x, y]) => ({ x, y, r: 1.15 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'screen', x: 20.8, y: -74.6, n: 60 }, { joint: 'touch', x: 25.6, y: -81.2, n: 46 }, { joint: 'speaker', x: -12.4, y: -68.2, n: 6, W: 2.5, pitch: 0.5 }, { joint: 'speaker_2', x: 25.2, y: 77, n: 6, W: 2.5, pitch: 0.5 }, { joint: 'port', x: -0.5, y: -68.6, n: 40 }, { joint: 'battery', x: 23.7, y: -68.4, n: 10, W: 3, pitch: 0.6 },
      { joint: 'camera_main', x: 56, y: 61.4, n: 24, a: 90 }, { joint: 'flash', x: 50.9, y: 61.4, n: 22, a: 90 }, { joint: 'front_camera', x: 1, y: 79.7, n: 24, a: 90 }, { joint: 'buttons_left', x: 5.6, y: 79.7, n: 10 }, { joint: 'buttons_right', x: 41, y: 83, n: 14 },
      { joint: 'aerial_left', x: 32.4, y: 67, coax: true, tail: 120 }, { joint: 'aerial_right', x: 36.8, y: 66.6, coax: true, tail: 130 },
    ],
    faces: {
      front: {
        density: 0.72, keep: [],
        chips: [
          chip('processor', 45, 12, 14.6, 14, 0.5, 'PIT-15'), chip('ram', 45, 12, 14, 13.4, 0.42, null, { slot: 'ram', lift: 0.5 }), chip('storage', 47, -20, 12.6, 14.4, 0.95, null, { slot: 'storage' }), chip('power', 38, -39.6, 9.6, 9.6, 0.65, 'MGP109A', { slot: 'power_chip' }), chip('helper', 51.6, -39.6, 8, 8, 0.7, 'MGS739'),
          chip('radio', 38, 54.6, 10.6, 10, 0.95, null, { finish: 'nickel_can', dot: false }), chip('front_end', 50.4, 50, 6, 6, 0.6, 'FEM5844'), chip('touch', 37, 38, 8.4, 8, 0.6, 'MTC-16'), chip('sound', 49, 37.6, 5.4, 6, 0.6, 'AMP537'), chip('secure', 35, 20, 3, 2.8, 0.5, 'STC1A3'), chip('boot', 55.6, 20, 2.6, 3, 0.5, 'NOR80'), chip('motion', 35, 8, 2.4, 2.6, 0.7, '6AXIS'), chip('mem', 36, -18, 4.6, 5, 0.5, 'NOR80'),
          chip('locator', 37.2, 75, 6.6, 5.6, 0.6, 'PM946'), chip('sound2', 38.4, -57, 6, 6, 0.6, 'AMP537'), chip('lamp', 48, -55, 5, 5, 0.6, 'PM946'), chip('sense', 55, -55, 3.4, 3.4, 0.5, 'PM616'), chip('driver', 39, -72, 6, 6, 0.6, 'PM616'), chip('driver2', 42, -82.6, 5, 5, 0.6, 'PM946'),
          chip('port', -7, -77, 5.4, 6, 0.6, 'WPR5936'), chip('charge', 4, -77, 5, 5, 0.6, 'CHG2017', { slot: 'charge_chip' }), chip('usb_power', 9.7, -69.4, 4.4, 3.4, 0.5, 'PM946'), chip('current', 20, 77.4, 4.4, 2.2, 0.6, null, { finish: 'nickel_can', dot: false }), gold('ground', 45.4, 84.6, 2.4, 1.2, 0.3), gold('reader_a', 48, -66, 1.6, 0.9, 0.3), gold('reader_b', 48, -69, 1.6, 0.9, 0.3), gold('reader_c', 55, -66, 1.6, 0.9, 0.3), gold('reader_d', 55, -69, 1.6, 0.9, 0.3),
        ],
        coils: [...[34, 38, 42, 46, 50, 54].map((x) => ({ x, y: 0.6, w: 2.6, h: 2.2, t: 0.85 })), ...[34, 38, 42, 46, 50, 54].map((x) => ({ x, y: 25, w: 2.6, h: 2.2, t: 0.85 })), ...[-46.6].flatMap((y) => [36, 41, 46, 51].map((x) => ({ x, y, w: 3.4, h: 3, t: 0.95 }))), ...[36, 41].map((x) => ({ x, y: -30.6, w: 3, h: 2.6, t: 0.9 })), ...[-1.4, 9.6, 13.6].map((x) => ({ x, y: -78, w: 2.4, h: 3, t: 0.75 }))],
        cans: [
          can('high', '_2', [[31.3, 30], [55, 30], [55, 53.4], [47.6, 53.4], [47.6, 64.4], [31.3, 64.4]], [[32, 30.7], [54.3, 30.7], [54.3, 52.7], [46.9, 52.7], [46.9, 63.7], [32, 63.7]]), can('main', '', rect(31.3, -49.4, 58.4, 29.4), rect(32, -48.7, 57.7, 28.7)),
          can('low', '_3', [[33.8, -86.9], [49, -86.9], [51.7, -84.3], [51.7, -78.6], [44.8, -78.6], [44.8, -60.4], [58.4, -60.4], [58.4, -50], [31.3, -50], [31.3, -65.4], [33.8, -65.4]], [[34.5, -86.2], [48.7, -86.2], [51, -84], [51, -79.3], [44.1, -79.3], [44.1, -59.7], [57.7, -59.7], [57.7, -50.7], [32, -50.7], [32, -64.7], [34.5, -64.7]]),
          can('radio', '_4', [[31.3, 69.4], [42.6, 69.4], [42.6, 80.2], [31.3, 80.2]], rect(32, 70.1, 41.9, 79.5)), can('usb', '_5', [[-11, -82.6], [15.8, -82.6], [15.8, -72], [13.4, -72], [13.4, -66.4], [6.6, -66.4], [6.6, -72.4], [-11, -72.4]], [[-10.3, -81.9], [15.1, -81.9], [15.1, -72.7], [12.7, -72.7], [12.7, -67.1], [7.3, -67.1], [7.3, -73.1], [-10.3, -73.1]], 0.95),
        ],
      },
      inner: { density: 0.28, keep: [], chips: [chip('mem2', 50, 40, 4.6, 5, 0.5, 'NOR80'), chip('sense2', 40, -56, 3, 3, 0.45, 'PM616')], coils: [], cans: [{ id: 'low', x: 45, y: 2, w: 23, h: 54, t: 0.6, films: [['graphite_sheet', rect(34.6, -24, 55.4, 28)]] }] },
    },
    wet: 'touch', wetSpots: [[21, -77.8, 7, 1.6], [24, -71.6, 6, 1.4], [40, 80.9, 3, 0.8]], short: { side: 'front', x: 18.6, y: -84.4 }, scrape: [22, -78, 8, 4],
  },
};
