// Motormoth Ledge 60 Pro (names.companies.motormoth.devices.ledge60pro): woven or soft leather-like back that swells softly under four equal rings (three lenses, one with the lamp
// and a sensor); a key on each side. Inside: dark cover with the coil sheet; large silver battery with black ends between two shaped glue pads; an amber main cable with two plugs at the top and
// three at the bottom; port board and a round-cornered card reader board. Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back).
// Millimetres. Measured in shop photos of the backs, screen, glue sheets, battery, cables, port board, card reader board and speakers; the frame and main board were not seen.
import { can } from './milkyway22.js';
import { spec as base } from './ledge50ultra.js';
import { screws } from './milkyway21.js';
const I = base.inside, top = 0.7, LOW = -0.02, PORT = 0.05, U = -1.98, LX = -21.6, RX = -1.8;
const COVER = [[-30.8, 56.4], [-9.6, 75.4], [29.3, 73], [-10.7, 55.6], [29.4, 60.6], [7.6, 60.6], [31, 43], [-30.6, 38], [0.6, 33], [30.8, 33]], FOOT = [[-11, -69.6], [-8.2, -71.8], [8.3, -71.8], [14, -60.6], [14, -64.4], [31.3, -72.4]], EARS = [[-31.1, -64.4], [-31.2, -72.2]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], tight = (o, r = 0.3) => o.map((p) => [p[0], p[1], r]);
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const spring = (id, x, y) => [tin(id, x, y, 1.3, 2.2, 0.7), gold(`${id}_tip`, x, y + 0.5, 0.6, 0.7, 1.1)]; // small steel clip with a gold tip
const open = ['back_glass', 'coil'], foot = ['back_glass', 'lower_cover'], loose = [...open, 'lower_cover'], floor = [...loose, 'battery'], coax = { n: 6, W: 2, coax: true };
const low = (x, y) => [[x, y + 5.4, U], [x, y + 3.4, -2], [x, y + 2.6, -1.2], [x, y + 2.2, -0.2], [x, y + 1.6, 0.7], [x, y + 0.9, 0.93]];

export const spec = {
  ...base, id: 'ledge60pro',
  size: { w: 73.1, h: 160.7, d: 8.2 }, glassIn: 3.3, frame: { ...base.frame, lip: 3.4, shelf: 2.8 }, front: { ...base.front, cut: { ...base.front.cut, x: 0, y: 75 } },
  back: { material: 'phone_ledge60pro_back', curve: 3 }, screenMaterial: 'phone_ledge60pro_screen', batteryMaterial: 'phone_ledge60pro_battery', boardMaterial: 'phone_ledge60pro_board',
  camera: { // the back swells out softly; four equal rings stand on it, the fourth holds the lamp and a sensor window
    x: -11.6, y: 57.4, w: 42.4, h: 41, r: 8, ramp: 0.3, high: 1.2, soft: 1.1, foot: 1.6, material: 'phone_weave', ringMaterial: 'lens_ring_dark',
    pills: [[RX, -9.8, 14.8, 14.8, 7.4, 'lens_ring_dark', 1.1], [RX + 1e-3, -9.8, 13.2, 13.2, 6.6, 'sensor_window', 1.14], [RX - 1.6, -9.8, 2.6, 7, 1.3, 'flash_lens', 1.18], [RX + 2.6, -8, 2.4, 2.4, 1.2, 'lens_glass', 1.17]],
    lenses: [{ name: 'main', x: LX, y: 10.2, r: 7.4, rise: 1.1, eye: 4.6 }, { name: 'ultrawide', x: LX, y: -9.8, r: 7.4, rise: 1.1, eye: 3.8 }, { name: 'tele', x: RX, y: 10.2, r: 7.4, rise: 1.1, eye: 3.2 }],
    extras: { flash: { x: RX - 1.6, y: -9.8, r: 1, flat: true }, mic: { x: 7.4, y: 0, r: 0.4 } },
  },
  sides: {
    ...base.sides, buttons: [{ name: 'button_volume', side: 'right', y: 40, len: 17, w: 1.8 }, { name: 'button_power', side: 'right', y: 18.6, len: 10, w: 1.8 }, { name: 'button_helper', side: 'left', y: 44.4, len: 10, w: 1.8 }],
    bands: { top: [-21.8, 21.5], left: [-36, 54], bottom: [-7, 7], right: [-36, 54] },
  },
  variants: [[8, 256], [12, 256], [12, 512], [16, 512]].map(([r, gb], i) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: `RIMECO LP5X ${r}GB` }, storage: { print: gb === 256 ? 'STASHA NV-256G' : 'RIMECO NV-512G' }, priceTimes: 1 + i * 0.07 })),
  colours: {
    blue: { back: '#2b45d6', bump: '#2b45d6', metal: '#3c55c8', band: '#3247b0' }, grey: { back: '#8b9488', bump: '#8b9488', metal: '#8a9187', band: '#777e75' },
    grape: { back: '#6d2a66', bump: '#6d2a66', metal: '#713a6c', band: '#5e2f5a', swap: { phone_ledge60pro_back: ['phone_ledge60pro_back_two', '#6d2a66'], phone_weave: ['phone_bump_glass', '#6d2a66'] } },
  },

  inside: {
    ...I, z: { plate: [-2.37, -2.12], top: 2.42 },
    plateHoles: [[0, 75, 6.4, 5.6], [-10, -30, 14, 4.4], [-10.9, -65.2, 2.8, 4], [11.4, 76.6, 8.2, 2]], ribs: [[0, 29.6, 62, 0.4, 1.2], [0, -57.6, 60, 0.4, 2]],
    floor: [ // copper heat plate, two shaped glue pads of the battery with a clear lane for the cables between them, foam blocks round the cameras and the board
      ['stiffener_steel', box(-28.4, 60.8, -14.8, 74.4)], ['stiffener_steel', box(-26, 43.4, -17.2, 51.8)], ['phone_copper', tight(box(4, 40, 24, 58), 0.8)], ['foam_tape', box(9.2, 60.4, 27, 63)], ['foam_tape', tight(box(-11.6, 42, -9, 50))], ['foam_tape', tight(box(26.4, 46, 29, 56))], ['foam_tape', tight(box(24, 31.4, 28.6, 33.8))], ['strip_white', box(-5.6, 40, -0.6, 45)], ['foil_slate', box(-26, 32.4, -20, 37)],
      ['phone_copper', tight([[-17, -24.6], [20.4, -24.6], [20.4, 26.8], [-17, 26.8]], 0.8)],
      ['phone_adhesive', tight([[-29.6, 26], [-29.6, -53.6], [-9, -53.6], [-9, -36.4], [-24.4, -36.4], [-24.4, -29.4], [-22.4, -28.6], [-22.4, -13], [-18.6, -8], [-18.6, 12.6], [-22, 17.6], [-22, 24], [-25, 24], [-25, 26]], 0.5)],
      ['phone_adhesive', tight([[29.4, 26], [24.8, 26], [24.8, 23.4], [22.2, 23.4], [22.2, -7], [21, -8.6], [26.4, -36], [26.4, -52], [29.4, -52]], 0.5)],
      ['stiffener_steel', box(-1, -52, 7.4, -47.6)], ['stiffener_steel', box(-23.8, -68.4, -14.6, -59.4)], ['foam_tape', box(-25.6, -73.6, -13, -70)], ['foam_tape', box(-5, -74.2, 5, -70.4)], ['stiffener_steel', box(15.6, -69.6, 24.4, -60)],
    ],
    coil: {
      x: 0, y: -6, r: 26.4, bracket: {
        ...I.coil.bracket, z: 2.14, sheetZ: 2.8, plates: [[[-32.8, 30], [32.8, 30], [32.8, 72.8], [29.2, 76.8], [-29.2, 76.8], [-32.8, 72.8]]],
        cuts: [[LX, 67.6, 16.6, 16.4], [LX, 47.6, 12, 11.2], [RX, 67.6, 9.8, 8.6], [RX - 1.6, 47.6, 4.6, 8.6], [30.4, 53.6, 2.4, 6]],
        films: [[[9, 35], [26, 35], [26, 37], [28.2, 39], [28.2, 55], [25.4, 57.8], [9, 57.8]]],
        labels: [
          ['strip_white', box(9.6, 65.4, 16.6, 72)], ['stiffener_steel', tight([[13, 74.6], [26, 74.6], [26, 71], [27, 71], [27, 75.9], [13, 75.9]], 0.2)], ['stiffener_steel', tight([[19, 63.6], [25.6, 63.6], [25.6, 69], [22, 69], [22, 72.4], [19, 72.4]])], ['stiffener_steel', tight([[-32, 41], [-30.8, 41], [-30.8, 52], [-32, 52]])],
          ['port_insert', box(-13, 58.4, -7, 62)], ['stiffener_steel', box(-25, 31.4, -17, 33.8)], ['strip_white', box(-14.6, 33.8, -10.4, 37.4)], ['sticker_black', box(3, 39.6, 7, 46)], ['tape_mint', box(-22, 35.6, -17, 39)],
        ],
        sheet: [[-31.4, -55.6], [31.4, -55.6], [31.4, 25], [29.6, 25.8], [29.6, 29.4], [-25, 29.4], [-25, 25.8], [-31.4, 25]], paper: box(-3.4, -9.4, 3.4, -2.6), rings: [[0, -6, 27, 0.9], [0, -6, 10.6, 0.8]],
      },
    },
    lid: { plain: true, films: [[14, 0, 40, 130, 2], [-20, -28, 22, 90, 2]], leads: [], hooks: [], boxes: [['strip_white', -20, -61, 6, 6, 2.9, 2.96, 0.4], ['foam_tape', 17, 46, 14, 16, 2.6, 3.04, 0.8]] },
    battery: {
      ...I.battery, foil: true, outline: box(-32.1, -56, 32.1, 28.8), z: [-1.82, 2.2], guard: [0, 29.2, 0, 46], sheets: [['sticker_black', box(-24, 24.6, 22, 28.2), 0], ['sticker_black', box(-31.6, -55.4, 31.6, -50), 0]],
    },
    cameraPlate: [],
    cameras: [
      { name: 'main', x: LX, y: 67.6, w: 15.6, h: 15.2, z: [-1.95, 2.45], comb: 0, lensR: 6 }, { name: 'ultrawide', x: LX, y: 47.6, w: 10.8, h: 10, z: [-1.6, 2.35], comb: 0, lensR: 4.2 }, { name: 'tele', x: RX, y: 67.6, w: 8.8, h: 7.8, z: [-1.9, 2.3], comb: 0, lensR: 3.3 },
    ],
    frontCamera: { x: 0, y: 75, w: 7.4, h: 6, z: [-1.85], modules: [{ name: 'camera', x: 0, y: 75, w: 6.2, h: 5.4, z: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: box(7, 64.8, 23, 76.4), z: [0.5, 1.9], mouth: [12.4, 77.4, 8, 0.7], deep: [[15, 70.6, 14.6, 10.4, -1.85]], contacts: [], window: [15, 70.6, 13, 8.6], windowMaterial: 'nickel_can', boxes: [...[[12.2, 72.4], [17.8, 72.4], [12.2, 68.8], [17.8, 68.8]].map(([x, y]) => ['speaker_mesh', x, y, 4.6, 2.8, 1.9, 1.98]), ['flex_amber', 21.8, 66.4, 1.6, 2, 1.88, 1.94]], aerials: { boxes: [], rings: [], polys: [] } },
      { slot: 'loudspeaker', outline: [[-33, -72.4, 3], [-30, -76.6, 3], [-13.4, -76.6, 1], [-13.4, -57.9, 1], [-33, -57.9, 1]], z: [1, 1.8], mouth: [-19.8, -77.2, 13, 1], window: [-21.8, -66.8, 13, 13], windowMaterial: 'nickel_can', deep: [[-22, -66.6, 16.6, 14, -1.92]], contacts: [], boxes: [['port_insert', -26, -71, 2.8, 2.8, 1.84, 1.9, 1.4], ['tape_red', -15.4, -74.6, 3, 2.6, 1.7, 1.82], ['foil_slate', -18, -61.8, 3.4, 2, 1.84, 1.88], ['flex_amber', -14.4, -61.4, 1.6, 2.6, 1.7, 1.84]], aerials: { boxes: [], rings: [], polys: [] } },
    ],
    motor: { print: 'M50', x: 28.2, y: 66.6, w: 6.4, h: 7.2, z: [-2.02, 0.9], face: 0.7 },
    portFlex: {
      ...I.portFlex,
      piece: { // wide board with the port: steel can and three spring contacts at the top right, more springs around the port, microphone
        sockets: [{ joint: 'port_low', x: 0.4, y: -65.4, n: 24, z: PORT }, { joint: 'port_low2', x: 8.6, y: -60.8, n: 24, z: PORT }, { joint: 'finger', x: -5.2, y: -65.6, n: 10, a: 90, z: PORT }],
        board: {
          seed: 192, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black', outline: [[-12.6, -76.4], [13.6, -76.4], [13.6, -67.8], [12, -66.6], [12, -58.6], [3.6, -58.6], [3.6, -63.4], [-7, -63.4], [-7, -67.6], [-12.6, -67.6]], holes: [[-11, -69.6, 0.7], [-8.2, -71.8, 0.7], [8.3, -71.8, 0.7]].map(([x, y, r]) => ({ x, y, r })),
          faces: { front: { density: 0.8, keep: [[-5.4, -78, 5.4, -70.4]], chips: [
            chip('port_guard', 8.6, -66.4, 3.2, 3.2, 'SCP77 2003', 0.6), tin('mic', -10.8, -74.4, 2.8, 2.6, 1), { id: 'mic_hole', x: -10.8, y: -74.4, w: 0.5, h: 0.5, t: 1.04, finish: 'port_insert', dot: false },
            ...spring('clip0', -7.2, -75), ...spring('clip1', 11.4, -74.8), chip('port_switch', 11.6, -70, 1.8, 1.8, 'PM946', 0.5), chip('line', -9.8, -71.6, 1.6, 1.6, 'PM616', 0.5),
          ], coils: [{ x: 6.6, y: -69.4, w: 1.2, h: 1 }], cans: [] } },
        },
      },
    },
    leads: [ // amber main cable: a wide and a narrow plug at the top, three at the bottom
      { slot: 'port_cable', w: 11, material: 'flex_amber', pts: [[13, 31.8, 1.5], [13, 31.2, 1.35], [13, 30.7, 0.5], [13, 30.3, -0.7], [13, 29.8, -1.7], [13, 28.8, U + 0.06], [13, 27, U], [13, 10, U], [13, -14, U], [11.8, -20, U], [8.4, -27, U], [7, -32, U], [7, -45, U]], marks: [[13, 14, 7, 4, U + 0.05, 'MAIN \u25b2'], [7, -38, 7, 4, U + 0.05, 'SUB \u25bc']] },
      { slot: 'port_cable', w: 4, material: 'flex_amber', pts: [[4, 31.8, 1.5], [4, 31.2, 1.35], [4, 30.7, 0.5], [4, 30.3, -0.7], [4, 29.8, -1.7], [4, 28.8, U + 0.06], [4, 27, U], [4, 24, U], [5.2, 18, U], [8, 11, U], [9.4, 6, U]] },
      { slot: 'port_cable', w: 5.2, material: 'flex_amber', pts: [[4.2, -41, U], [3.6, -45, U], [1.2, -49.4, U], [0.4, -52.6, U], [0.4, -56, U], ...low(0.4, -62.8)] }, { slot: 'port_cable', w: 5.2, material: 'flex_amber', pts: [[9.6, -41, U], [9.4, -45, U], [8.8, -49, U], [8.6, -51.6, U], ...low(8.6, -58.2).slice(1)] },
      { slot: 'port_cable', w: 4.8, material: 'flex_amber', pts: [[9.8, -34, U], [10.8, -37, U], [13, -40.4, U], [16.8, -44, U], [19.3, -47, U], [20.3, -50.6, U], [20.3, -53, U], ...low(20.3, -58.2).slice(1)] },
      { slot: 'antenna_cable', w: 0.72, round: true, material: 'flex_black', pts: [[31.4, 46.6, 1.4], [32.4, 40, 1.3], [32.8, 34, 1.2], [32.9, 20, 1.2], [32.9, 0, 1.2], [32.9, -40, 1.2], [32.9, -54, 1.2], [31.8, -56.8, 1.3], [28.6, -58.4, 1.3], [27.8, -61, 1.3], [27.2, -64, 1.2], [26.4, -65, 1.1]] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 12, to: 50, at: [18.6, 34.6, 45.4] }, { slot: 'buttons_left', side: 'right', from: 38, to: 51, at: [44.4] }],
    fingers: [[32.7, 4, 90], [32.7, -34, 90], [-32, 66, -90], [-32, 61, -90]],
    cables: [
      { joint: 'screen', w: 10.4, material: 'flex_amber', pts: [[-9, -36, -2.55], [-9, -32.6, -2.52], [-9, -31, -2.3], [-9, -29.4, U - 0.02], [-9, -27, U], [-9, 10, U], [-9, 28.2, U], [-9, 29.4, U + 0.1], [-9, 30.1, -1.6], [-9, 30.4, -0.5], [-9, 30.6, 0.7], [-9, 31.2, 1.4], [-9, 32, 1.54]] },
      { joint: 'finger', from: 'screen', w: 3, material: 'flex_black', pts: [[-16, -65.2, -2.55], [-13, -65.2, -2.55], [-11.6, -65.2, -2.35], [-10.9, -65.2, -1.6], [-10.6, -65.2, -0.6], [-10, -65.2, 0.3], [-9, -65.2, 0.8], [-7.8, -65.2, 0.93], [-6.8, -65.2, 0.9]] },
      { joint: 'port', from: 'port_cable', w: 9, material: 'flex_amber', pts: [[13, 31.9, 1.5], [13, 32.5, 1.54]] }, { joint: 'port_b', from: 'port_cable', w: 3.6, material: 'flex_amber', pts: [[4, 31.9, 1.5], [4, 32.5, 1.54]] },
      ...[['port_low', 0.4, -62.8], ['port_low2', 8.6, -58.2], ['sim_low', 20.3, -58.2]].map(([joint, x, y]) => ({ joint, from: 'port_cable', w: 5, material: 'flex_amber', pts: [[x, y + 0.8, 0.93], [x, y - 0.4, 0.9]] })),
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, pts: [[31.3, 46.8, 1.4], [30.9, 47.8, 1.44]] }, { joint: 'aerial_low1', from: 'antenna_cable', w: 0.72, round: true, pts: [[26.2, -65.1, 1.1], [25.4, -65.6, 0.87]] },
      { joint: 'battery', w: 4.4, material: 'flex_black', pts: [[-20.6, 26.8, 2.1], [-20.6, 28.8, 2.1], [-20.6, 30.2, 1.9], [-20.6, 31.6, 1.6], [-20.6, 33, 1.52]] },
      { joint: 'light_sensor', from: 'sensor_cover', w: 1.8, material: 'flex_black', pts: [[-8.2, 65.8, 0.9], [-8, 64.8, 1.3], [-7.9, 63.4, 1.54]] }, { joint: 'buttons_right', w: 1.8, pts: [[-32.8, 38.6, 0], [-32.4, 38.2, 1.1], [-31.8, 37.4, 1.52], [-31.2, 36.6, 1.54]] }, { joint: 'buttons_left', w: 1.8, pts: [[32.8, 40.4, 0], [32.4, 39.8, 1.1], [31.8, 38.8, 1.52], [31.2, 38, 1.54]] },
      { joint: 'front_camera', w: 3, material: 'flex_black', pts: [[4.4, 73, 0.4], [4.4, 71, 0.8], [4.4, 67, 1.2], [4.4, 64, 1.5], [4.4, 62.4, 1.54]] }, { joint: 'camera_tele', w: 4, material: 'flex_black', pts: [[RX, 63.6, 0], [RX, 63.1, 0.9], [RX, 62.2, 1.48], [RX, 61, 1.54]] },
      { joint: 'camera_main', w: 3.4, material: 'flex_black', pts: [[-14.8, 61.4, 0.6], [-14, 61.4, 1], [-13, 61.4, 1.5]] }, { joint: 'camera_wide', w: 4.4, material: 'flex_black', pts: [[-16.2, 47.6, 0], [-15.6, 47.6, 0.6], [-14.6, 47.6, 1.2], [-13.4, 47.6, 1.5]] },
    ],
    covers: [
      { slot: 'sensor_cover', z: 0.86, t: 0.14, film: true, material: 'flex_black', outline: tight(box(-12.4, 65.4, -7.2, 72.4), 0.6), windows: [], sheets: [['strip_white', tight(box(-11.8, 69.4, -7.8, 71.8)), 1, 1.3], ['strip_white', tight(box(-11.8, 65.9, -7.8, 68.1)), 1, 1.3]] },
      { ...I.covers[1], outline: [[-12.8, -76.6, 1], [30.2, -76.6, 2.4], [33, -72.4, 3], [33, -58.2, 1], [-3.4, -58.2, 1], [-3.4, -62.8, 0.6], [-12.8, -62.8, 0.8]] },
    ],
    screws: [...screws('coil', 'coil', COVER, 4.2, 2.29, { post: false }), ...screws('lower_cover', 'lower_cover', FOOT, 4, 2.16, { under: 0.7, post: false }), ...screws('loudspeaker', 'loudspeaker', EARS, 3.4, 1.81, { under: 0.7, post: false })],
    screen: { ...I.screen, z: 2.6, driver: { x: -9, y: -36.6, w: 13, h: 9 }, sheet: box(-31, -57, 31, 76.8), sensor: { x: -8, y: 76 } },
    order: { ...I.order, joints: { screen: open, finger: foot, port: open, port_b: open, port_low: foot, port_low2: foot, sim_low: foot, light_sensor: open, aerial_1: open, aerial_low1: foot, battery: open, buttons_right: open, buttons_left: open, front_camera: open, camera_main: open, camera_tele: open, camera_wide: open } },
  },

  board: { // main board right of and below the cameras, laid out by us
    seed: 190, z: [top, LOW], colour: 'black',
    outline: [[-32.4, 30.4], [32.4, 30.4], [32.4, 62.8], [-6.4, 62.8], [-6.4, 64.8], [-12.4, 64.8], [-12.4, 40.6], [-32.4, 40.6]],
    openings: [], holes: COVER.slice(3).map(([x, y]) => ({ x, y, r: 0.85 })),
    sockets: [
      { joint: 'screen', x: -9, y: 34.2, n: 36 }, { joint: 'port', x: 13, y: 34.6, n: 40 }, { joint: 'port_b', x: 4, y: 34.6, n: 12 }, { joint: 'battery', x: -20.6, y: 35, n: 8, W: 2.6, pitch: 0.5 }, { joint: 'buttons_right', x: -30.4, y: 35, n: 6, W: 1.6 }, { joint: 'buttons_left', x: 30.4, y: 36.6, n: 6, W: 1.6 }, { joint: 'light_sensor', x: -7.9, y: 61.4, n: 4 },
      { joint: 'front_camera', x: 4.4, y: 60.4, n: 12 }, { joint: 'camera_tele', x: RX, y: 59, n: 18 }, { joint: 'camera_main', x: -11, y: 61.4, n: 10, a: 90 }, { joint: 'camera_wide', x: -11.2, y: 47.6, n: 18, a: 90 }, { joint: 'aerial_1', ...coax, x: 30.6, y: 48.6, tail: -30 },
    ],
    faces: {
      front: {
        density: 0.8,
        chips: [
          { ...chip('power', 11, 53, 5.6, 5.6, 'PM946'), slot: 'power_chip' }, chip('power2', 20, 53, 5, 5, 'PM616'), chip('codec', 11, 44, 4, 4, 'DSP843'), chip('charge2', 18.4, 44, 4.6, 4.6, 'SCP77 2003'), chip('charge3', 24, 44, 4, 4.6, 'WPR5936'), chip('front_amp', 14, 60.4, 4.4, 3, 'FEM8245'), chip('front_amp2', 21, 60.4, 4, 3, 'FEM5844'),
          chip('left_gate', -26, 35, 1.8, 1.8, 'PM946', 0.5), chip('nfc', -3.4, 43, 3.6, 3.6, 'NFC210', 0.6), chip('left_gate3', -3.6, 50.4, 3, 3, 'DPS657', 0.5), chip('gate', 1.6, 47, 2.4, 2.4, 'PM616', 0.5), chip('line', 25.6, 60.4, 2, 2, 'PM946', 0.5), gold('spring0', -15.6, 38.4, 1.2, 2, 0.9), gold('spring1', 30.4, 54, 1.4, 2, 0.9), gold('spring2', 22, 34, 1.2, 2, 0.9), gold('spring3', 10.4, 60.8, 1.4, 2.4, 0.9),
          tin('clip0', -27, 38.4, 1.8, 0.9, 0.8), ...[[-20, 39], [-6, 39], [1, 39], [26, 34], [30.6, 40.4], [-6.6, 46]].map(([x, y], i) => gold(`test${i}`, x, y, 1.1, 1.1, 0.3)),
        ],
        coils: [{ x: 2, y: 52.6, w: 1.6, h: 2 }, { x: -0.6, y: 53.6, w: 1.6, h: 1.2 }, { x: 24, y: 36.4, w: 1.6, h: 1.2 }],
        cans: [can({ id: 'supply', t: 1.3, pits: [[-9, 8], [9, 8], [9, -8], [-9, -8]], films: [['phone_copper', box(8, 49.6, 16, 56)], ['sticker_black', box(15, 41, 24, 47)]] }, [[5.6, 39.4], [27.4, 39.4], [27.4, 58.2], [5.6, 58.2]])],
      },
      inner: { // screen side: processor with the memory on it over the copper plate of the frame, storage beside it
        density: 0.78,
        chips: [
          chip('processor', 15, 48.6, 12.6, 12.6, 'MEDLEY T8350X', 0.5), { ...chip('ram', 15, 48.6, 12, 12, undefined, 0.6), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: -1.8, y: 47, w: 9.6, h: 13, t: 0.95 }, { ...chip('charge', 21.6, 34.8, 4.6, 4.6, 'SCP77 2003'), slot: 'charge_chip' }, chip('transceiver', 12, 60, 5, 4, 'MEDLEY R6195'), chip('wifi', 19, 60, 4.6, 4, 'MEDLEY W6639'), chip('amp', -2, 58.8, 4.6, 4.4, 'FEM8245'), chip('amp2', 29.6, 54, 4, 5, 'FEM5844'),
          chip('sound', -24, 36, 3.8, 3.4, 'DSP843'), chip('sound_amp', -18, 35.6, 2.6, 2.4, 'AMP537', 0.5), chip('secure', -12, 35, 2.6, 2.6, 'STC1A3', 0.6), chip('camera_power', -7.4, 59.6, 2.6, 3, 'DPS657'), chip('camera_gate', -9.6, 50, 2.6, 2.6, 'PM616', 0.5), chip('motion', 12, 35, 2.6, 2.6, '6AXIS', 0.6), chip('gate', -9.4, 44, 2.4, 2.4, 'PM946', 0.5), chip('left_gate', -5.6, 35, 3, 3, 'PM946', 0.5), chip('gate4', 28.8, 40, 2.4, 3, 'PM616', 0.5),
        ],
        coils: [{ x: 6, y: 35, w: 1.8, h: 1.6 }, { x: 16.6, y: 35, w: 1.8, h: 1.6 }, { x: -9.6, y: 39.6, w: 2, h: 1.6 }, { x: 29.4, y: 47.4, w: 2, h: 1.6 }],
        cans: [can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-8.6, 7.6], [8.6, 7.6], [8.6, -7.6], [-8.6, -7.6]], films: [['phone_copper', box(10, 44, 20, 53)]] }, [[4.8, 39.8], [25.8, 39.8], [25.8, 57.2], [4.8, 57.2]], true)],
      },
    },
    wet: 'battery', wetSpots: [[-24, 33, 2, 1], [8, 33, 2, 1], [28, 38, 1.4, 1]], short: { side: 'front', x: 25.4, y: 34.4 }, scrape: [-28, 34, 28, 2],
  },
};
