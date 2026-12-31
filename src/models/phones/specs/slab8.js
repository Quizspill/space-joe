// Mango Slab 8 (names.companies.mango.devices.slab8): the plain 2020 tablet. Body milled from one piece of aluminium, so no back comes off. Opens from the front: the touch glass with the
// round key is glued on, the picture panel lies under it on four screws. Two flat cells fill the middle; one long narrow board runs down the right side with a thin arm along the top.
// Every size measured on an X-ray and on straight photos of the real one opened. Millimetres, seen from the front; the camera is seen from behind.
import { screwsOf } from '../resize.js';

const top = -1.3, cover = -0.17, PH = 'PH000', L = top + 1.02; // L = height of a flat cable where it reaches its plug
const STRIP = [[-8.3, 105.1], [37.1, 105.1], [66.1, 105.1]], BRACKET = [[56.6, -57], [75.2, -60.7], [75.2, -39.6]], BOARD = [[73, -76.9], [57.5, 104.9]], BATTERY = [[59, 50.4]];
const lid = ['screen'], open = ['screen', 'lcd'];
const rows = (from, n, pitch) => Array.from({ length: n }, (_, i) => +(from + i * pitch).toFixed(3)), grille = [rows(13.2, 20, 1.65), rows(-44.55, 20, 1.65)];
const chip = (id, x, y, w, h, t, print, more) => ({ id, x, y, w, h, t, ...(print && { print }), ...more }), bright = (id, x, y, w, h, t) => chip(id, x, y, w, h, t, null, { finish: 'nickel_can', dot: false }), gold = (id, x, y, w, h, t = 0.6) => chip(id, x, y, w, h, t, null, { finish: 'contact_gold', dot: false });

export const spec = {
  id: 'slab8', kind: 'tablet',
  size: { w: 174.1, h: 250.6, d: 7.5 }, corner: { r: 10.4, ramp: 0.1 }, glassIn: 3,
  frame: { flat: 2.6, lip: 3.35, inset: 0.6, seat: 0.95, shelf: 2.45, floor: 3, wall: 2.5, material: 'phone_frame', back: { flat: 1.9, soft: 4.6 } },
  front: {
    active: 9.3, lit: [155.52, 207.36], curve: 0.3, faceMaterial: 'phone_face', cut: { w: 3, h: 3, x: 0, y: 115, lens: 0, r: 1.3 }, earpiece: { kind: 'none' }, home: { r: 5.45, y: -115.4 },
    lcd: {
      z: [0.5, 2.55], w: 161, h: 213.6, ear: 4.4, label: [-44, -86, 26, 12, 'LCD-102R'], driver: { x: 0, y: -101.4, w: 116, h: 8, chips: [[-34, 0.6, 9, 3.4, 'TCN-77'], [8, 0.4, 5, 4.6, 'PM946'], [31, 0.4, 4.4, 4.4, 'MGS739']] },
      tapes: [['tape_black', 0, 105.4, 158, 2.2], ['tape_black', -79, 0, 2.4, 208], ['tape_black', 79, 0, 2.4, 208], ['tape_black', 0, -94.6, 158, 2], ['strip_white', 20, -86, 30, 8]],
    },
  },
  back: { material: 'phone_slab8_back', solid: true },
  camera: { x: -73, y: 114, w: 12, h: 12, r: 4.5, high: 0, bare: true, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark', lenses: [{ name: 'main', x: -73, y: 0, r: 4.2, slim: true }], extras: { mic: { x: 0, y: 5.6, r: 0.5, flat: true } } },
  sides: {
    buttonMaterial: 'phone_button', screws: [], bands: { top: [], left: [], bottom: [], right: [] }, port: { kind: 'pip', w: 7.7, h: 2.6, deep: 7.2, z: 0.3 },
    buttons: [{ name: 'button_power', side: 'top', x: 68.9, y: 125.3, len: 10.4, w: 2.1, z: 0.4 }, { name: 'button_volume_up', side: 'right', y: 98.3, len: 10.4, w: 2.1, z: 0.4 }, { name: 'button_volume_down', side: 'right', y: 85.6, len: 10.4, w: 2.1, z: 0.4 }],
    jack: { side: 'top', slot: 'jack', x: 72, z: 0.3, r: 1.8, len: 11.6, w: 6.2, h: 4.8 }, dots: { at: [-3.95, 0, 3.95], r: 1.35, z: 0.3 },
    meshes: grille.flatMap((x, i) => [1.35, -0.75].map((z, j) => ({ name: `speaker_mesh_${i ? 'left' : 'right'}_${j + 1}`, side: 'bottom', r: 0.52, x, z }))),
  },
  screenMaterial: 'phone_slab8_screen', batteryMaterial: 'phone_slab8_battery', boardMaterial: 'phone_slab8_board',
  variants: [32, 128].map((gb) => ({ id: `gb${gb}`, gb, storage: { print: `STASHA NV-${gb === 32 ? '032' : gb}G` }, ram: { gb: 3, print: 'RIMECO LP4X 3GB' } })),
  colours: { grey: { back: '#74757a', metal: '#7b7c81', face: '#0b0b0c', band: '#74757a' }, silver: { back: '#d5d6d8', metal: '#dcdddf', face: '#f6f6f5', band: '#d5d6d8' }, gold: { back: '#dfc4b1', metal: '#e6cbb8', face: '#f6f6f5', band: '#dfc4b1' } },

  inside: {
    z: { plate: [-3.08, -2.9], top: 2.3 }, plateMaterial: 'phone_plate', plateHoles: [],
    ribs: [[78, -88, 8, 0.9, 0.35], [58, -30, 6, 0.9, 0.3], [58, 20, 6, 0.9, 0.3], [70, -6, 0.9, 18, 0.3], [70, 60, 0.9, 16, 0.3], [-80, 60, 0.9, 40, 0.5], [-80, -52, 0.9, 40, 0.5]],
    floor: [['strip_white', [[-74, -88], [-66, -88], [-66, 98], [-74, 98]]], ['strip_white', [[37, -88], [45, -88], [45, 98], [37, 98]]], ['strip_white', [[-64, 0], [35, 0], [35, 9], [-64, 9]]], ['graphite_sheet', [[-60, 14], [30, 14], [30, 90], [-60, 90]]], ['graphite_sheet', [[-60, -80], [30, -80], [30, -8], [-60, -8]]]],
    battery: { outline: [[-75.6, 6.3], [46.2, 6.3], [46.2, 99.3], [-75.6, 99.3]], more: [[-75.6, -89], [46.2, -89], [46.2, 4.2], [-75.6, 4.2]], r: 1.8, z: [-2.85, 0.2], belly: [-14, 53], bellyR: [42, 34], guard: [51.4, 29.6, 90, 138], guardParts: 27, tape: [[47.6, 52.8, 4, 92], [47.6, -42.4, 4, 92], [-74.6, 52.8, 2, 92], [-74.6, -42.4, 2, 92]] },
    cameras: [{ name: 'main', x: 73, y: 114, w: 9.4, h: 9, z: [-1.55, 1.3], comb: 0, face: 'graphite_sheet', lensR: 3.4 }], cameraBars: [],
    frontCamera: { x: 0, y: 115.4, w: 13.6, h: 7, z: [-1.6], modules: [{ name: 'camera', x: 0, y: 115, w: 6, h: 5.8, z: 1.62 }, { name: 'sensor', x: 5, y: 115.4, w: 3, h: 3.4, z: 0.6, window: 1.8 }] },
    speakers: [
      { slot: 'loudspeaker', print: 'MSP-S8', label: [34, -117, 12, 6], outline: [[11.6, -122.5], [72, -122.5], [76, -118.8], [76, -111.4], [11.6, -111.4]], z: [-2.85, 1.7], mouth: [29, -122.7, 32, 1.1], vent: [54, -117], contacts: [], steel: { plates: [], holes: [] }, boxes: [['nickel_can', 20.5, -117, 11, 6.6, 1.5, 1.76], ['aerial_print', 66, -114, 8, 2, 1.55, 1.62]] },
      { slot: 'loudspeaker_2', print: 'MSP-S8', label: [-34, -117, 12, 6], outline: [[-72, -122.5], [-11.6, -122.5], [-11.6, -111.4], [-76, -111.4], [-76, -118.8]], z: [-2.85, 1.7], mouth: [-29, -122.7, 32, 1.1], vent: [-54, -117], contacts: [], steel: { plates: [], holes: [] }, boxes: [['nickel_can', -20.5, -117, 11, 6.6, 1.5, 1.76], ['aerial_print', -66, -114, 8, 2, 1.55, 1.62]] },
    ],
    portFlex: {
      z: -2.72, outline: [[-9.4, -118.6], [9.4, -118.6], [9.4, -112.8], [5, -110], [5, -107.6], [58, -107.6], [61.6, -104], [61.6, -70], [55.6, -70], [55.6, -96], [52.6, -99.4], [-5, -99.4], [-5, -110], [-9.4, -112.8]],
      plates: [[0, -115.4, 8, 3.4], [15, -103.6, 8, 5], [44, -103.6, 9, 5], [58.6, -86, 4, 12]], mics: [[26, -103.4]], tiny: [[32, -102, 0], [32, -103.4, 0], [32, -104.8, 0], [35, -102, 0], [35, -103.4, 0], [35, -104.8, 0], [58.6, -76, 90], [57.2, -76, 90]], sockets: [],
    },
    buttonStrips: [
      { slot: 'buttons_right', side: 'right', from: 65.6, to: 104, at: [98.3, 85.6], link: [[84.1, 102.6, 0.1], [84, 108, 0.1], [82.4, 115, 0.1], [79, 119.8, 0.1], [73.6, 122.1, 0.1], [70, 122.4, 0.1]] },
      { slot: 'buttons_right', name: 'button_power_strip', side: 'top', from: -75, to: -62.8, at: [-68.9] },
    ],
    dock: { x: -82.6, y: 0, w: 3, h: 14, z: [-2.6, 1.7] }, tornCable: 'home_button',
    fingers: [[-83.4, 70, 0], [-83.4, -70, 0]], pads: [[-60, 112, 0], [-40, 112, 0], [40, 112, 0], [56, 112, 0]], antennas: [],
    cables: [
      { joint: 'lcd', from: 'lcd', w: 6.4, material: 'flex_amber', pts: [[50, -98.6, 0.18], [50, -94, 0.06], [50, -66, 0.02], [50.6, -59.6, -0.04], [53, -54.6, -0.1], [56.4, -52.4, -0.2]] },
      { joint: 'touch', from: 'screen', w: 4.4, side: [0, 1, 0], pts: [[81.4, -54.1, 2.55], [82.8, -54.1, 1.8], [82.6, -54.1, 0.8], [80.6, -54.1, 0.1], [77.4, -54.1, L + 0.04]] },
      { joint: 'touch_2', from: 'screen', w: 4.4, side: [0, 1, 0], pts: [[81.4, -45.2, 2.55], [82.8, -45.2, 1.8], [82.6, -45.2, 0.8], [80.6, -45.2, 0.1], [77.4, -45.2, L + 0.04]] },
      { joint: 'home_button', from: 'home_button', w: 2.2, pts: [[8.4, -113, 1.45], [12, -110.6, 1.4], [18, -109.7, 1.36], [54, -109.7, 1.32], [60.6, -108.8, 0.9], [63.6, -106.2, 0], [64.6, -101, -0.6], [64.4, -92, -0.9], [62.2, -84, -0.8], [61.2, -79, L]] },
      { joint: 'speaker', from: 'loudspeaker', w: 3, pts: [[68, -110.8, -0.8], [68, -106, -1], [68, -86, -0.9], [67.9, -80, L]] },
      { joint: 'aerial_right', from: 'loudspeaker', w: 0.8, round: true, material: 'port_insert', pts: [[76.2, -112.6, -0.9], [79.4, -108, -1.6], [81.4, -100, -1.8], [81.4, -86, -1.2]] },
      { joint: 'aerial_left', from: 'loudspeaker_2', w: 0.8, round: true, material: 'port_insert', pts: [[-70, -111, -1], [-68, -108, -1.8], [-60, -107, -2], [50, -107, -2], [66, -106, -2], [74, -99, -1.9], [77, -90, -1.4], [77, -84, -0.9]] },
      { joint: 'dock', from: 'dock', w: 1, round: true, material: 'port_insert', pts: [[-81, -5, -1], [-79.6, -10, -1.9], [-79, -20, -2], [-79, -84, -2], [-76, -90.6, -2], [-69, -92.6, -2], [42, -92.6, -2], [50.6, -89.6, -2], [53.6, -82, -2], [53.6, -54, -1.8], [54.6, -46.6, -0.9], [57, -43.6, L]] },
      { joint: 'battery', w: 3, pts: [[52, 46, -0.9], [54, 46, -0.7], [56, 46, L]] }, { joint: 'buttons_right', w: 2.6, pts: [[84, 70.4, 0.1], [83.4, 70.4, -0.1], [82.4, 70.4, L]] },
      { joint: 'camera_main', w: 5, material: 'graphite_sheet', pts: [[72.6, 110.2, -0.6], [72.6, 108.4, -0.5]] }, { joint: 'front_camera', w: 3.6, pts: [[4.6, 112.6, -1.2], [4.6, 110, -0.8], [4.6, 107.6, L]] },
      { joint: 'jack', from: 'jack', w: 1.8, pts: [[-69, 112, -1.4], [-64, 110.6, -2.2], [-56, 110.2, -2.4], [-14, 110.2, -2.2], [-6.4, 110, -1.4], [-3, 108.8, -0.7], [-2.2, 107.2, L]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, material: 'stiffener_steel', outline: [[-14, 101.4], [78.6, 101.4], [78.6, 109], [-14, 109]], ridges: [[14, 105.2, 30, 2], [51, 105.2, 16, 2]], foam: [[3, 105.2, 9, 3]] },
      { slot: 'lower_cover', z: cover, material: 'stiffener_steel', outline: [[54.4, -59.2], [72.8, -59.2], [72.8, -63], [77.6, -63], [77.6, -37.2], [72.6, -37.2], [72.6, -41.6], [66.4, -41.6], [66.4, -47.4], [54.4, -47.4]], ridges: [[70.6, -50, 6, 2], [60, -53, 5, 2]], foam: [[70, -53, 6, 2]] },
      { slot: 'middle_cover', z: cover, material: 'stiffener_steel', outline: [[55.8, 42.4], [62, 42.4], [62, 52.6], [55.8, 52.6]] },
    ],
    screws: [
      ...[[-80.7, -112.6], [80.7, -112.6], [-80.7, 109.7], [80.7, 109.7]].map(([x, y]) => ({ id: 'lcd', part: 'lcd', x, y, mm: 4.3, z: 1.5, under: 0.27, drive: PH, headR: 1.15 })),
      ...STRIP.map(([x, y]) => ({ id: 'cover', part: 'board_cover', x, y, mm: 1.4, z: cover + 0.15, under: 0.16, drive: PH })), ...BRACKET.map(([x, y]) => ({ id: 'lower_cover', part: 'lower_cover', x, y, mm: 1.4, z: cover + 0.15, under: 0.16, drive: PH })),
      ...BATTERY.map(([x, y]) => ({ id: 'battery', part: 'middle_cover', x, y, mm: 2.3, z: cover + 0.15, under: 0.16, drive: PH })), ...BOARD.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 1.9, z: top, post: false, drive: PH, headR: 0.95 })),
      ...screwsOf('loudspeaker', 0.5, [[14.6, -110, 2.3], [73, -110, 2.3]]), ...screwsOf('loudspeaker_2', 0.5, [[-14.6, -110, 2.3], [-73, -110, 2.3]]), ...screwsOf('port', -1.2, [[7.4, -116.8, 2.2], [-7.4, -116.8, 2.2]]), ...screwsOf('jack', -0.6, [[-66.8, 115, 4.2]]),
    ],
    touch: {
      boxes: [
        ['graphite_sheet', -40, 114.6, 64, 11.6, 0.12, 1.4], ['graphite_sheet', 40, 114.6, 64, 11.6, 0.12, 1.4], ['graphite_sheet', -46, -115.4, 60, 11, 0.12, 1.4], ['graphite_sheet', 46, -115.4, 60, 11, 0.12, 1.4],
        ...[...rows(-95, 7, 12.6), ...rows(20, 7, 12.6)].map((y) => ['nickel_can', -82.4, y, 2, 11.6, 0.9]), ...[-92, -79.4, 20, 32.6, 45.2].map((y) => ['nickel_can', 82.4, y, 2, 11.6, 0.9]), // magnets that hold a folding cover
        ['flex_black', 81.6, -49.6, 2.6, 16, 0.12], ['flex_black', 0, 108.8, 150, 2.4, 0.1], ['strip_white', -20, -112, 4, 2.4, 0.16],
      ],
      tiny: [[-10, 108.8, 14], [20, 108.8, 12]],
    },
    order: {
      parts: {
        home_button: { on: 'screen', under: lid, bond: ['glue', 3] }, lcd: { under: lid }, board_cover: { under: open }, lower_cover: { under: open }, middle_cover: { under: open }, rear_camera: { under: [...open, 'board_cover'] }, front_camera: { under: [...open, 'board_cover'], bond: ['tape', 1] },
        jack: { under: [...open, 'board_cover'] }, dock: { under: open, bond: ['tape', 1] }, loudspeaker: { under: open }, loudspeaker_2: { under: open }, port: { under: [...open, 'loudspeaker', 'loudspeaker_2'], bond: ['solder', 6] }, buttons_right: { under: open, bond: ['tape', 2] },
        board: { under: [...open, 'board_cover', 'lower_cover', 'middle_cover', 'port'] }, battery: { under: [...open, 'middle_cover', 'board'], bond: ['tape', 6] }, board_shield: { on: 'board', under: open, bond: ['solder', 4] }, ...Object.fromEntries(['ram', 'storage', 'power_chip', 'charge_chip'].map((c) => [c, { on: 'board', under: [...open, 'board_shield'], bond: ['solder', 1] }])),
      },
      joints: { lcd: ['lower_cover'], touch: ['lower_cover'], touch_2: ['lower_cover'], home_button: open, speaker: open, aerial_right: open, aerial_left: open, dock: open, battery: [...open, 'middle_cover'], buttons_right: open, camera_main: [...open, 'board_cover'], front_camera: [...open, 'board_cover'], jack: [...open, 'board_cover'] },
    },
  },

  board: {
    seed: 208, fold: { y: 10.2, dx: 38, down: 7.4 }, z: [top, top - 0.75],
    outline: [[55.4, -79.8], [83, -79.8], [83, 53], [77.6, 53], [77.6, 56.6], [83, 56.6], [83, 73], [77.6, 73], [77.6, 108.2], [-11.8, 108.2], [-11.8, 102], [52, 102], [55.4, 98.6]],
    holes: [...STRIP, ...BRACKET, ...BATTERY].map(([x, y]) => ({ x, y, r: 1.15 })).concat(BOARD.map(([x, y]) => ({ x, y, r: 0.75 }))),
    sockets: [
      { joint: 'lcd', x: 61.4, y: -52.2, n: 40, a: 90 }, { joint: 'touch', x: 71.7, y: -54.1, n: 38 }, { joint: 'touch_2', x: 71.7, y: -45.2, n: 38 }, { joint: 'home_button', x: 60.8, y: -75.3, n: 20 }, { joint: 'speaker', x: 67.8, y: -76.8, n: 12 },
      { joint: 'aerial_left', x: 77, y: -78.1, coax: true, tail: -90 }, { joint: 'aerial_right', x: 81.3, y: -78.1, coax: true, tail: -90 }, { joint: 'dock', x: 60.3, y: -43.2, n: 8, W: 3, pitch: 0.5 }, { joint: 'battery', x: 58.9, y: 46, n: 8, a: 90, W: 3, pitch: 0.5 },
      { joint: 'buttons_right', x: 80.2, y: 70.4, n: 16, a: 90 }, { joint: 'camera_main', x: 72.6, y: 105.1, n: 26 }, { joint: 'front_camera', x: 4.6, y: 104.9, n: 26 }, { joint: 'jack', x: -2.2, y: 104.9, n: 20 },
    ],
    faces: {
      front: {
        density: 0.7, keep: [[55.6, 36.6, 64.4, 55.2]],
        chips: [
          chip('processor', 70.7, 16.5, 15.4, 15.4, 0.5, 'PIT-12'), chip('ram', 70.7, 16.5, 14.6, 14.6, 0.45, null, { slot: 'ram', lift: 0.5 }), chip('storage', 73, 41.8, 14.4, 16, 0.95, null, { slot: 'storage' }),
          chip('power', 69.1, -5.6, 9.6, 9.6, 0.65, 'MGP109A', { slot: 'power_chip' }), chip('touch', 77.4, -29.2, 7.8, 9.6, 0.6, 'MTC-15'), chip('touch_driver', 68, -29.2, 8.6, 7.6, 0.6, 'PM616'), bright('radio', 76.2, -68.3, 10.4, 9.6, 0.95), bright('clock', 67, -66, 4.4, 6, 0.9),
          chip('helper', 70.4, 62, 9.6, 9.6, 0.7, 'MGS739'), chip('charge', 61, 68, 5, 5, 0.6, 'CHG2017', { slot: 'charge_chip' }), chip('front_end', 62.4, 88, 7, 8.4, 0.6, 'FEM5844'), chip('locator', 72, 92, 4.4, 5.6, 0.6, 'PM946'), chip('sound', 72, 81, 6, 5.6, 0.6, 'AMP537'), chip('motion', 60, 78, 2.4, 2.6, 0.7, '6AXIS'), chip('secure', 58.6, 29, 2.8, 3, 0.5, 'STC1A3'), chip('boot', 79.4, 28.4, 3, 2.6, 0.5, 'NOR80'),
          gold('spring_a', 45, 105, 1.6, 2.2), gold('spring_b', 56.4, 100.6, 1.6, 1.6), gold('ground', 81, 59, 1.4, 1.6, 0.3), gold('ground2', 57.4, -68, 1.6, 2.4, 0.3),
        ],
        coils: [...[-26.1, -17.9].map((y) => ({ x: 59.8, y, w: 5.4, h: 5.4, t: 0.95 })), { x: 69.4, y: -17.6, w: 5, h: 5, t: 0.95 }, { x: 78, y: -17.8, w: 4, h: 4, t: 0.95 }, ...[-9.6, -6.4, -3.2, 0].flatMap((y) => [59.4, 79.6].map((x) => ({ x, y, w: 2.5, h: 2, t: 0.85 }))), ...[58, 61, 64, 67, 70, 73, 76, 79].map((x) => ({ x, y: 4.2, w: 2.2, h: 2, t: 0.85 }))],
        cans: [
          { id: 'main', slot: 'board_shield', x: 69.2, y: 18.8, w: 26.8, h: 109, t: 1.08, outline: [[-13.3, -54.4], [13.3, -54.4], [13.3, 33.6], [7.9, 33.6], [7.9, 54.4], [-13.3, 54.4], [-13.3, 37], [-4.6, 37], [-4.6, 17.2], [-13.3, 17.2]], pits: [[-10, -50], [10, 28]], films: [['graphite_sheet', [[57, -34.4], [81.3, -34.4], [81.3, 51.2], [76, 51.2], [76, 72], [57, 72], [57, 57], [65.8, 57], [65.8, 34.8], [57, 34.8]]]] },
          { id: 'top', slot: 'board_shield', nr: '_2', x: 66.5, y: 87.4, w: 21, h: 25, t: 1.08, films: [['graphite_sheet', [[57.2, 76], [75.8, 76], [75.8, 98.8], [57.2, 98.8]]]] },
        ],
      },
      inner: {
        density: 0.34, keep: [[55, -80, 62, -69]],
        chips: [chip('sound2', 66, -34, 4, 4, 0.55, 'AMP537'), chip('lamp', 72, -48, 3.6, 3.6, 0.55, 'PM946'), chip('sense', 70, 30, 3, 3, 0.5, 'PM616'), chip('port', 62, -60, 4, 4, 0.55, 'WPR5936'), chip('mem', 68, 62, 4.6, 5, 0.6, 'NOR80')],
        coils: [{ x: 76, y: -48, w: 2, h: 1.6, t: 0.72 }, { x: 62, y: -48, w: 2, h: 1.6, t: 0.72 }], cans: [{ id: 'low', x: 69.2, y: -2, w: 24, h: 50, t: 0.95, pits: [[-9, 20], [8, -18]], outline: [[-12, -25], [12, -25], [12, 25], [-12, 25]], films: [['graphite_sheet', [[58.6, -25.6], [79.8, -25.6], [79.8, 21.6], [58.6, 21.6]]]] }, { id: 'high', x: 67, y: 86, w: 18, h: 20, t: 0.95 }],
      },
    },
    wet: 'touch', wetSpots: [[71.7, -49.6, 9, 1.4], [60, -48, 4, 1], [66, -72, 6, 1.6]], short: { side: 'front', x: 58, y: -63.6 }, scrape: [64, -60.6, 40, 6],
  },
};
