// Mango Slab Pro 11 of 2020 (names.companies.mango.devices.slabpro11a): the strong thin tablet. Flat sides, even border, face reader hidden in the top border, camera plate with two lenses, lamp and
// depth sensor. It opens to the left. The main board stands in the middle between two long cells, with an arm to the cameras; four flat loudspeakers and four small ones fill the corners.
// Measured on a photo of the real one opened, flattened to scale. Millimetres, seen from the front; the camera plate is seen from behind.
import { screwsOf } from '../resize.js';

const top = -0.75, cover = 0.38, PH = 'PH000', L = top + 1.02; // L = height of a flat cable where it reaches its plug
const UPPER = [[-6.4, 98.7], [-9.6, 77.1], [18.4, 77.1]], SENSOR = [[18.4, 98.7], [18.4, 108.9]], LOWER = [[-6.1, -64.4], [20, -64.4], [15.4, -99.4]], BATTERY = [[19.4, -87.6]], CAMERA = [[55.9, 84.3], [71.3, 90.4]], BOARD = [[-9.4, 47], [19.6, 47], [-9.4, -28.6], [19.6, -28.6]];
const open = ['screen'], rows = (from, n, pitch) => Array.from({ length: n }, (_, i) => +(from + i * pitch).toFixed(3)), grille = [rows(31.6, 11, 2.6), rows(-57.6, 11, 2.6)];
const chip = (id, x, y, w, h, t, print, more) => ({ id, x, y, w, h, t, ...(print && { print }), ...more }), bright = (id, x, y, w, h, t) => chip(id, x, y, w, h, t, null, { finish: 'nickel_can', dot: false });
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], mm = (id, part, spots, long) => spots.map(([x, y], i) => ({ id, part, x, y, mm: long[i] ?? long[0], z: cover + 0.15, under: 0.16, drive: PH }));
const comb = (x, y0, n) => Array.from({ length: n }, (_, i) => [x, y0 - i * 4.9, 4.6, 4.2, 1.9, 'port_insert']), wide = (slot, outline, x, y, w) => ({ slot, outline, z: [-2.07, 0.5], track: [x, y, w, 13], vent: [x, y], contacts: [], steel: { plates: [], holes: [] } });
const small = (slot, x0, y0, x1, y1) => ({ slot, nr: '_small', outline: rect(x0, y0, x1, y1), z: [-2.07, 0.3], vent: [(x0 + x1) / 2, (y0 + y1) / 2], contacts: [], steel: { plates: [], holes: [] }, boxes: [['sticker_black', (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.55, y1 - y0 - 1.4, 0.2, 0.36]] });
const wire = (joint, from, pts) => ({ joint, from, w: 1.1, round: true, material: 'strip_white', pts });

export const spec = {
  id: 'slabpro11a', kind: 'tablet',
  size: { w: 178.5, h: 247.6, d: 5.9 }, corner: { r: 14, ramp: 0.1 }, glassIn: 2.25,
  frame: { flat: 2.5, lip: 2.83, inset: 0.35, seat: 0.7, shelf: 2.02, floor: 2.2, wall: 2.5, material: 'phone_frame', back: { flat: 2.4, soft: 0.55 } },
  front: { active: 9, curve: 0.3, cut: { w: 3, h: 3, x: 0, y: 118.6, lens: 0, r: 1.35, border: true }, earpiece: { kind: 'none' } },
  back: { material: 'phone_slabpro11a_back', solid: true, dots: { at: [-4.4, 0, 4.4], y: -107.4, r: 1.6 }, trace: { d: 2.1, w: 1.8, y: 108.4 } },
  camera: {
    x: -69.1, y: 103.4, w: 27.2, h: 27.6, r: 7.8, high: 1.2, soft: 0.4, foot: 0.25, rim: true, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark', lenses: [{ name: 'main', x: -75.5, y: 6.4, r: 5.1 }, { name: 'ultrawide', x: -75.5, y: -6.1, r: 5.1 }],
    extras: { flash: { x: -62.1, y: 8.5, r: 2.2 }, sensor: { x: -62.1, y: 0, r: 3.9 }, mic: { x: -62.1, y: -8.3, r: 0.6 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [], bands: { top: [], left: [], bottom: [], right: [] }, port: { w: 9.04, h: 3.26, deep: 7.2, z: 0 }, inlay: { y: 0, len: 46, w: 3.2 },
    buttons: [{ name: 'button_power', side: 'top', x: 66, y: 123.8, len: 12, w: 2.4, z: 0 }, { name: 'button_volume_up', side: 'right', y: 97.8, len: 10.4, w: 2.2, z: 0 }, { name: 'button_volume_down', side: 'right', y: 85.1, len: 10.4, w: 2.2, z: 0 }],
    meshes: ['bottom', 'top'].flatMap((side) => grille.map((x, i) => ({ name: `speaker_mesh_${side}_${i ? 'left' : 'right'}`, side, r: 0.82, x }))),
  },
  screenMaterial: 'phone_slabpro11a_screen', batteryMaterial: 'phone_slabpro11a_battery', boardMaterial: 'phone_slabpro11a_board',
  variants: [['128', 'STASHA NV-128G'], ['256', 'STASHA NV-256G'], ['512', 'RIMECO NV-512G'], ['1024', 'STASHA NV-1T']].map(([gb, print]) => ({ id: `gb${gb}`, gb: +gb, storage: { print }, ram: { gb: 6, print: 'RIMECO LP4X 3GB' } })),
  colours: { grey: { back: '#66676b', metal: '#66676b', band: '#3c3d40', bump: '#121214' }, silver: { back: '#d9dadc', metal: '#d9dadc', band: '#eef0f1', bump: '#121214' } },

  inside: {
    z: { plate: [-2.28, -2.12], top: 1.85 }, plateMaterial: 'phone_plate', plateHoles: [],
    ribs: [
      ...comb(80.2, 75, 8), ...comb(80.2, -42, 8), [81.6, 2.2, 7, 72, 2.4, 'nickel_can'], [85.2, 2, 1.4, 46, 3, 'port_insert'], [75.4, -104.4, 16, 31, 2.7, 'port_insert'], ...[72, 62, 52, 42].map((y) => [-84.6, y, 3, 8, 0.8, 'nickel_can']),
      [-18.4, -113.6, 3.7, 3, 1.5, 'nickel_can'], [-13.2, -113.6, 3.7, 3, 1.5, 'nickel_can'], [16.8, -113.6, 11, 8.6, 0.5, 'sticker_black'], [-20, -118.4, 11, 3.4, 0.5, 'sticker_black'], [85.8, 91.6, 1.6, 22, 3, 'stiffener_steel'], [80.4, 111.6, 1.8, 9, 2, 'stiffener_steel'],
    ],
    floor: [...[[-66, -30], [-26, -13]].map(([a, b]) => ['strip_white', rect(a, -76, b, -60)]), ['strip_white', rect(-62, -40, -54, 80)], ['strip_white', rect(-26, -40, -18, 80)], ['strip_white', rect(30, -70, 38, 70)], ['strip_white', rect(62, -70, 70, 70)], ['graphite_sheet', rect(-82.4, -31, -67.6, 85)], ['graphite_sheet', rect(-82.4, -91, -67.6, -39)], ['graphite_sheet', rect(-7, -20, 18, 40)]],
    battery: { outline: rect(22.8, -78, 76.8, 78.2), more: rect(-66, -76.8, -12.6, 86.4), r: 1.8, z: [-2.07, 0.25], belly: [50, 0], bellyR: [22, 44], guards: [[49, -84, 0, 48], [-39.4, -83.4, 0, 48]], guardParts: 15, tape: [[49.8, -83.4, 53, 9.6], [-39.3, -82.8, 53, 10.6]] },
    cameras: [{ name: 'main', x: 75.5, y: 109.8, w: 10.2, h: 10.2, z: [-1.95, 1.25], comb: 0, face: 'graphite_sheet', lensR: 4 }, { name: 'ultrawide', x: 75.5, y: 97.3, w: 10.2, h: 10.2, z: [-1.95, 1], comb: 0, face: 'graphite_sheet', lensR: 3.6, cut: 1.4 }], cameraBars: [[69.6, 103.4, 2, 4]],
    lamp: true, flash: { x: 62.1, y: 111.9, w: 5.4, h: 4.6 }, depthSensor: { x: 62.1, y: 102.2, w: 6.6, h: 9.6 },
    frontCamera: { x: -1, y: 116.8, w: 43, h: 7.2, z: [-0.98], modules: [{ name: 'infrared', x: -13, y: 117, w: 7.6, h: 6.4, z: 1.75, window: 4 }, { name: 'camera', x: 0, y: 118.4, w: 5.4, h: 5, z: 1.8 }, { name: 'dots', x: 13.2, y: 117, w: 8.4, h: 6.2, z: 1.7, window: 3 }] },
    speakers: [
      wide('loudspeaker', rect(23.4, -111.6, 65, -92.6), 40, -102, 26), wide('loudspeaker_2', rect(-65.4, -111, -12.4, -91), -43, -101, 26), wide('loudspeaker_3', rect(21.8, 88.4, 57.2, 112), 38.4, 100.4, 25), wide('loudspeaker_4', rect(-65.6, 88, -12.4, 109.8), -42, 100, 26),
      small('loudspeaker', 32, -119.8, 66, -113.4), small('loudspeaker_2', -62, -119.8, -27, -113.4), small('loudspeaker_3', 24, 113.2, 55, 119.2), small('loudspeaker_4', -67, 111.6, -34, 119.2),
    ],
    portFlex: { z: -1.94, outline: [[-8.8, -119.2], [8.8, -119.2], [8.8, -108.2], [-8.8, -108.2]], plates: [[0, -111.6, 15.6, 6.2]], mics: [], tiny: [], sockets: [] },
    waves: [{ slot: 'wave_right', x: 80.8, y: 77.6 + 4.4, w: 5.2, h: 4, z: [-2.07, 0.2] }, { slot: 'wave_left', x: -76, y: 112.4, w: 14, h: 4.4, z: [-2.07, 0.2] }],
    buttonStrips: [
      { slot: 'buttons_right', side: 'right', from: 79.6, to: 103.6, at: [97.8, 85.1], link: [[86, 102.4, 0], [86.1, 109.6, 0], [84.6, 115.5, 0], [80.7, 119.6, 0], [75.3, 121, 0], [72.6, 121, 0]] },
      { slot: 'buttons_right', name: 'button_power_strip', side: 'top', from: -72.6, to: -59.6, at: [-66] },
    ],
    dock: { x: 0, y: -107.4, w: 13, h: 4.6, z: [-2.1, -1.98] }, tornCable: 'touch',
    fingers: [[-86, 20, 0], [-86, -70, 0]], pads: [[-76, 100, 0], [-76, -112, 0], [18.6, 114.6, 0]], antennas: [],
    cables: [
      { joint: 'screen', from: 'screen', w: 9, pts: [[-30, -71.3, 0.62], [-20, -71.3, 0.6], [-9, -71.3, 0.58], [-6, -71.3, 0.45], [-4, -71.3, L]] }, { joint: 'screen_power', from: 'screen', w: 5, pts: [[7.2, -79.5, 0.62], [7.2, -76, 0.6], [9.6, -73.8, 0.5], [11.4, -72.6, L]] },
      { joint: 'touch', from: 'screen', w: 4.4, pts: [[-30, -65.2, 0.62], [-20, -65.2, 0.6], [-8.8, -65.2, 0.58], [-5.6, -65.2, 0.45], [-3.4, -65.2, L]] }, { joint: 'light_sensor', from: 'screen', w: 3.4, pts: [[36, 104.4, 0.72], [27, 104.4, 0.66], [22.6, 104.4, 0.5], [20.8, 104.4, L]] },
      wire('speaker', 'loudspeaker', [[24.4, -98, 0.1], [23, -98.4, 0.2], [22.2, -98.6, 0.2], [21.6, -98.6, L]]), wire('speaker_2', 'loudspeaker_2', [[-13.6, -98, 0.1], [-11.6, -98.2, 0.2], [-9.6, -98.4, 0.2], [-8.6, -98.4, L]]),
      wire('speaker_3', 'loudspeaker_3', [[22.8, 95.4, 0.1], [22, 94.6, 0.2], [21, 94.2, 0.2], [20.2, 94.2, L]]), wire('speaker_4', 'loudspeaker_4', [[-13.6, 95, 0.1], [-11.4, 94.6, 0.2], [-9.6, 94.2, 0.2], [-8.2, 94.2, L]]),
      wire('speaker_5', 'loudspeaker', [[33, -116.6, -0.6], [29.4, -115.4, -1.2], [24.4, -113.6, -1.4], [22.6, -111, -1.1], [22.7, -106, -0.4], [22.4, -103.8, 0.1], [21.6, -103, L]]), wire('speaker_6', 'loudspeaker_2', [[-28, -116.6, -0.6], [-24.4, -113, -1.2], [-12.4, -112, -1.4], [-10.8, -109, -1.2], [-10.8, -105, -0.4], [-10, -103.4, 0.1], [-8.6, -102.9, L]]),
      wire('speaker_7', 'loudspeaker_3', [[25, 115, -0.6], [22.4, 113.6, -0.8], [21.2, 110.6, -1.2], [21.2, 100, -1.2], [21.5, 92, -0.6], [21.2, 90, 0], [20.2, 89.6, L]]), wire('speaker_8', 'loudspeaker_4', [[-35, 114, -0.6], [-31, 112.6, -1], [-14, 111.4, -1.2], [-11.4, 108.4, -1.2], [-10.6, 100, -0.8], [-10.6, 92, -0.2], [-9.6, 89.8, 0.1], [-8.2, 89.6, L]]),
      { joint: 'aerial_right', from: 'wave_right', w: 0.8, round: true, material: 'port_insert', pts: [[78.4, 80.8, -0.6], [74, 79.8, 0], [58, 79.4, 0.5], [30, 79.6, 0.5], [23, 80.4, 0.3], [20.8, 82, -0.3]] },
      { joint: 'aerial_left', from: 'wave_left', w: 0.8, round: true, material: 'port_insert', pts: [[-69.2, 111, -0.8], [-67, 106, -1.2], [-66.8, 92, -1.2], [-65, 87.4, -1], [-40, 87.2, -0.6], [-14, 87.2, -0.4], [-10.2, 85.4, -0.3]] },
      { joint: 'port', w: 9, side: [1, 0, 0], pts: [[1.4, -108.8, -1.2], [1.4, -107.6, -0.6], [1.4, -106.2, 0.05], [1.4, -104.6, L]] }, { joint: 'dock', w: 4, side: [1, 0, 0], pts: [[14.8, -110.4, -2], [14.8, -109, -1.7], [14.8, -107.4, -0.7], [14.8, -105.6, L]] },
      { joint: 'battery', w: 5, pts: [[23.6, -82.6, -0.6], [22.8, -82.6, -0.2], [20.4, -82.6, L]] }, { joint: 'buttons_right', w: 3, side: [0, 1, 0], pts: [[86, 85.2, 0], [83.4, 85.2, 0.15], [80.6, 85.2, L]] },
      { joint: 'camera_main', from: 'rear_camera', w: 6, material: 'graphite_sheet', pts: [[70.4, 108, -0.4], [67, 107.6, 0.2], [63, 104, 0.5], [61.6, 98, 0.5], [62.2, 91, 0.4], [62.2, 88, L]] }, { joint: 'camera_wide', from: 'rear_camera', w: 5, material: 'graphite_sheet', pts: [[75.6, 92.4, -0.4], [75.6, 91, 0], [75.2, 88.6, L]] },
      { joint: 'flash', from: 'lamp', w: 2.6, pts: [[62.1, 109.6, -1.9], [66.2, 107.8, -1.6], [67.8, 104, -1.4], [67.9, 95, -1], [68, 91, -0.3], [68, 88.4, L]] },
      { joint: 'front_camera', w: 4, side: [-1, 0, 0], pts: [[5.5, 115.4, -1.2], [5.5, 113.6, -0.8], [5.5, 112.2, -0.1], [5.5, 110.4, L]] }, { joint: 'infrared', from: 'front_camera', w: 4, pts: [[-9.4, 115, -1.2], [-7.4, 112.8, -0.8], [-4.8, 110.6, 0.1], [-2.6, 107, 0.4], [0.6, 104.6, 0.4], [3, 103.9, L]] }, { joint: 'dot_projector', from: 'front_camera', w: 3.6, pts: [[12.4, 114, -1.2], [12.2, 112.4, -0.8], [12.2, 111, 0.3], [12.2, 107, 0.45], [12.2, 105.9, L]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, material: 'cover_steel', outline: [[-11.2, 75], [20.8, 75], [20.8, 95.8], [15.6, 95.8], [15.6, 110.2], [-3.4, 110.2], [-3.4, 101.2], [-8.6, 101.2], [-8.6, 97], [-11.2, 97]], foam: [[5.5, 108.4, 8, 3], [8, 103.4, 12, 3]] },
      { slot: 'sensor_cover', z: cover, material: 'cover_steel', outline: rect(16, 96.6, 21, 111), foam: [[18.4, 104.4, 3.4, 6]] },
      { slot: 'lower_cover', z: cover, material: 'cover_steel', outline: [[-8, -87], [7, -87], [7, -102], [17.4, -102], [17.4, -94.6], [22.2, -94.6], [22.2, -62.4], [-8, -62.4]], foam: [[-0.6, -71.3, 10, 3], [13.6, -71.3, 10, 3], [-0.6, -65.2, 5, 3]] },
      { slot: 'middle_cover', z: cover - 0.22, material: 'stiffener_steel', outline: rect(13.2, -92.4, 21.2, -77), foam: [[17.4, -82.6, 5, 5]] },
      { slot: 'camera_cover', z: cover, material: 'cover_steel', outline: [[52.6, 81.6], [81.4, 81.6], [81.4, 87.6], [74, 87.6], [74, 92.2], [69.4, 92.2], [69.4, 114.6], [57.8, 114.6], [57.8, 88.2], [52.6, 88.2]], foam: [[61.6, 85.6, 7, 3], [70, 85.6, 7, 3]] },
    ],
    screws: [
      ...mm('cover', 'board_cover', UPPER, [2, 1.2, 1.2]), ...mm('sensor_cover', 'sensor_cover', SENSOR, [2, 1.3]), ...mm('lower_cover', 'lower_cover', LOWER, [1.2]), ...mm('battery', 'middle_cover', BATTERY, [1.8]).map((s) => ({ ...s, z: cover - 0.07 })), ...mm('camera_cover', 'camera_cover', CAMERA, [1.3, 2.8]),
      ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 1.8, z: top, post: false, drive: PH, headR: 0.95 })), ...screwsOf('port', -0.4, [[9.9, -113.2, 1.9], [-9.9, -113.2, 1.9]]), ...screwsOf('front_camera', -0.5, [[-20.6, 115.8, 2.3], [18.6, 115.8, 2.3]]), ...screwsOf('rear_camera', 0.75, [[70.4, 103.5, 2.8]]),
    ],
    screen: {
      z: 0.65, foil: 'strip_white', sheet: rect(-81, -116, 81, 115),
      films: [
        ['sticker_black', rect(-22, 60, 6, 84), 0.02], ['sticker_black', rect(-20, -88, 8, -58), 0.02], ['coil_label', rect(40, 92, 47, 104), 0.02], ['flex_black', rect(-80, -121, 80, -114), 0.05], ['sticker_black', rect(-79, 111, 79, 116), 0.04], ['flex_black', rect(-79, -112, 40, -102), 0.08],
        ['nickel_can', rect(-70, -110.4, -46, -103.6), 0.42], ['sticker_black', rect(-69, -109.6, -47, -104.4), 0.45], ['nickel_can', rect(-24, -110.4, 10, -103.6), 0.42], ['sticker_black', rect(-23, -109.6, -4, -104.4), 0.45], ['flex_black', rect(-34, -103, -24, -60), 0.05], ['flex_black', rect(-34, -78, 12, -74), 0.05], ['flex_black', rect(33, 101, 52, 108), 0.05],
        ...[-74, -40, 40, 74].map((x) => ['tin_plate', rect(x - 2, -117.8, x + 2, -114.8), 0.07]), ...[-54, -46, -30, 30, 46, 54].map((x) => ['tin_plate', rect(x - 2, 112, x + 2, 114.4), 0.07]),
      ],
      driver: { x: 60, y: -107, w: 24, h: 7 }, driverChips: [[-4, 0, 5, 4], [4, 0, 4, 4]], hooks: [], pads: [], sensor: { x: 34, y: 117.4 },
    },
    order: {
      parts: {
        board_cover: { under: open }, sensor_cover: { under: [] }, lower_cover: { under: open }, middle_cover: { under: [...open, 'lower_cover'] }, camera_cover: { under: open }, rear_camera: { under: [...open, 'camera_cover'] }, front_camera: { under: [...open, 'board_cover'] },
        lamp: { under: [...open, 'camera_cover', 'rear_camera'], bond: ['glue', 2] }, dock: { under: [...open, 'port'], bond: ['tape', 1] }, ...Object.fromEntries(['', '_2', '_3', '_4'].map((n) => [`loudspeaker${n}`, { under: open, bond: ['glue', 2] }])), wave_right: { under: open, bond: ['tape', 1] }, wave_left: { under: open, bond: ['tape', 1] }, port: { under: open }, buttons_right: { under: [...open, 'camera_cover'], bond: ['tape', 2] },
        board: { under: [...open, 'board_cover', 'sensor_cover', 'lower_cover', 'middle_cover', 'camera_cover', 'board_shield'], bond: ['glue', 6] }, battery: { under: [...open, 'board'], bond: ['tape', 6] }, board_shield: { on: 'board', under: open, bond: ['solder', 4] },
        ...Object.fromEntries(['ram', 'storage', 'power_chip', 'charge_chip'].map((c) => [c, { on: 'board', under: [...open, 'board_shield'], bond: ['solder', 1] }])),
      },
      joints: {
        screen: ['lower_cover'], screen_power: ['lower_cover'], touch: ['lower_cover'], light_sensor: ['sensor_cover'], ...Object.fromEntries(['', '_2', '_3', '_4', '_5', '_6', '_7', '_8'].map((n) => [`speaker${n}`, open])), aerial_right: open, aerial_left: open, port: open, dock: open, battery: [...open, 'middle_cover'], buttons_right: [...open, 'camera_cover'],
        camera_main: [...open, 'camera_cover'], camera_wide: [...open, 'camera_cover'], flash: [...open, 'camera_cover'], front_camera: [...open, 'board_cover'], infrared: [...open, 'board_cover'], dot_projector: [...open, 'board_cover'],
      },
    },
  },

  board: {
    seed: 111, z: [top, top - 0.75], fold: { y: -20, dx: -38, down: 32 },
    outline: [[-8.2, -105.2], [22, -105.2], [22, -60], [22, 81.2], [81.8, 81.2], [81.8, 88.4], [66, 88.4], [66, 94], [58, 94], [58, 87], [22, 87], [22, 110.6], [-8.4, 110.6], [-8.4, 86], [-11.4, 86], [-11.4, -60], [-8.2, -63]],
    holes: [...UPPER, ...SENSOR, ...LOWER, ...BATTERY, CAMERA[0]].map(([x, y]) => ({ x, y, r: 1.15 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'screen', x: -0.6, y: -71.3, n: 50 }, { joint: 'screen_power', x: 13.6, y: -71.3, n: 46 }, { joint: 'touch', x: -0.7, y: -65.2, n: 20 }, { joint: 'light_sensor', x: 18.4, y: 104.4, n: 20, a: 90 },
      ...[[19.6, -98.6], [-6.6, -98.4], [18.2, 94.2], [-6.2, 94.2], [19.6, -103], [-6.6, -102.9], [18.2, 89.6], [-6.2, 89.6]].map(([x, y], i) => ({ joint: `speaker${i ? `_${i + 1}` : ''}`, x, y, n: 6, a: 90, W: 3, pitch: 0.5 })),
      { joint: 'port', x: 1.4, y: -102, n: 40 }, { joint: 'dock', x: 14.8, y: -103.4, n: 12 }, { joint: 'battery', x: 17.4, y: -82.6, n: 10, a: 90, W: 3, pitch: 0.6 }, { joint: 'buttons_right', x: 78.6, y: 85.2, n: 14, a: 90 },
      { joint: 'camera_main', x: 62.2, y: 85.2, n: 40 }, { joint: 'camera_wide', x: 74.2, y: 85.6, n: 26, a: 90 }, { joint: 'flash', x: 68.4, y: 85.4, n: 26, a: 90 },
      { joint: 'front_camera', x: 5.5, y: 108.4, n: 20 }, { joint: 'infrared', x: 5.5, y: 103.5, n: 20, a: 0 }, { joint: 'dot_projector', x: 12.2, y: 103.5, n: 16 }, { joint: 'aerial_right', x: 18.7, y: 83, coax: true, tail: 0 }, { joint: 'aerial_left', x: -8, y: 83.8, coax: true, tail: 180 },
    ],
    faces: {
      front: {
        density: 0.7, keep: [[13.2, -92.4, 21.2, -77]],
        chips: [
          chip('processor', 1.2, 10, 16, 22, 0.95, null, { finish: 'nickel_can', paste: true }), ...[15.6, 4.4].map((y, i) => chip(`ram${i}`, 14.8, y, 10, 10.4, 0.8, null, { slot: 'ram', nr: i ? '_2' : '' })), chip('storage', -0.6, 34, 14, 12, 0.95, null, { slot: 'storage' }), chip('power', 3, -12, 10, 10, 0.65, 'MGP109A', { slot: 'power_chip' }), chip('charge', 16.6, -10, 5, 6, 0.6, 'CHG2017', { slot: 'charge_chip' }),
          chip('helper', 14, 36, 8, 8, 0.7, 'MGS739'), chip('sound', -5, 54, 6, 6, 0.6, 'AMP537'), chip('sound2', 5, 54, 6, 6, 0.6, 'AMP537'), chip('memory', -5.6, 64, 5, 6, 0.5, 'NOR80'), chip('secure', 15.4, 62, 3, 2.8, 0.5, 'STC1A3'), chip('port', -4.6, -34, 6, 6, 0.6, 'WPR5936'), chip('lamp', 6, -34, 5, 5, 0.6, 'PM946'), chip('lamp2', 6, -44, 5, 5, 0.6, 'PM946'), bright('clock', 15.6, -45, 5, 3.4, 0.8), chip('sense', -4.6, -46, 5, 5, 0.6, 'PM616'), chip('motion', 16, -36, 2.4, 2.6, 0.7, '6AXIS'),
          bright('radio', 1, 90.4, 9.6, 11, 0.95), chip('front_end', 11.6, 92, 6, 8, 0.6, 'FEM5844'), chip('locator', 0, 79.6, 5.6, 4.4, 0.6, 'PM946'), chip('touch', -1.8, -83.6, 8.4, 9.4, 0.6, 'MTC-16'), chip('touch_driver', 7.6, -84, 5, 7, 0.6, 'PM616'), chip('usb', 1.8, -95, 5, 4.6, 0.6, 'WPR5936'), chip('laser', 30, 84.4, 4, 3, 0.6, 'PM616'), chip('laser2', 40, 84.4, 4, 3, 0.6, 'PM946'),
        ],
        coils: [...[-7.4, -3.4, 0.6, 4.6, 8.6, 12.6, 16.6].map((x) => ({ x, y: -20.6, w: 2.6, h: 2.2, t: 0.85 })), ...[-6, -1, 4, 9].map((x) => ({ x, y: 44.4, w: 3.6, h: 3.6, t: 0.95 })), ...[-3.6, -8.4, -13.2].map((y) => ({ x: -7, y, w: 2.6, h: 3, t: 0.85 })), ...[25.4, 35, 45.4].map((x) => ({ x, y: 84.4, w: 2.4, h: 2, t: 0.8 }))],
        cans: [
          { id: 'main', slot: 'board_shield', x: 5.3, y: 6, w: 32.6, h: 129, t: 1.08, outline: [[-16.3, -64.5], [16.3, -64.5], [16.3, 64.5], [-16.3, 64.5]].flatMap((p) => [p]), pits: [[-13, -60], [13, 60]], holes: [], films: [['graphite_sheet', rect(-11.2, -58.8, 21.8, 71)]] },
          { id: 'top', slot: 'board_shield', nr: '_2', x: 6, y: 87.4, w: 20.4, h: 26.4, t: 1.08, films: [['graphite_sheet', rect(-3.4, 75, 15.4, 99.8)]] },
          { id: 'low', slot: 'board_shield', nr: '_3', x: 2.2, y: -83.9, w: 19.6, h: 15.4, t: 1.08, films: [['graphite_sheet', rect(-6.8, -90.8, 11.2, -77)]] }, { id: 'usb', slot: 'board_shield', nr: '_4', x: 1.4, y: -95.4, w: 9, h: 6.6, t: 1.08 }, { id: 'arm', slot: 'board_shield', nr: '_5', x: 35.6, y: 84.3, w: 26.4, h: 4.8, t: 1.08 },
        ],
      },
      inner: { density: 0.25, keep: [], chips: [chip('mem', -4, 40, 4.6, 5, 0.5, 'NOR80'), chip('sense2', 12, -40, 3, 3, 0.45, 'PM616')], coils: [], cans: [{ id: 'low', x: 5, y: 6, w: 22, h: 50, t: 0.6, films: [['graphite_sheet', rect(-4.6, -17.6, 14.6, 29.6)]] }] },
    },
    wet: 'touch', wetSpots: [[-0.7, -68.2, 5, 1.6], [12, -65.4, 6, 1.6], [18.4, 101.4, 1.6, 2]], short: { side: 'front', x: 9.6, y: -66 }, scrape: [10, -75, 20, 5],
  },
};
