// Smallgrain 11 Ultra (names.companies.smallgrain.devices.smallgrain11ultra): ceramic back, a wide black glass island with three big cameras, a long lamp and a
// second small screen. The island comes off with the back. Inside, one black cover with a silver heat plate hides the main board and carries the coil;
// one plastic cover with the loudspeaker in it fills the whole bottom. The charge port hangs on its own wide cable beside a small board.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back). Millimetres. Measured in repair-guide photos.
import { can } from './milkyway22.js';
import { spec as base } from './smallgrain11.js';
import { screws } from './milkyway21.js';
const top = 0.2, LOW = -0.5, PORT = 0, F = 2.28, LX = -18.5, I = base.inside;
const FRAME = [[3.4, 75.4], [-30.7, 71.2], [8.2, 57], [-31.1, 50.6], [31.5, 52.4], [-28.2, 28.6], [29.6, 28.4]], FOOTS = [[31.2, 66.4], [4.9, 28.6]], EARS = [[-7.3, -74.8], [7.1, -74.8]], SHORT = [[8, -59.6], [31.8, -60.2], [30.6, -72.6]], LONG = [...EARS, [-31.6, -59.8], [-31, -72]];
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const gold = (id, x, y, w, h, t = 1) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const glass = ['back_glass'], open = [...glass, 'coil'], foot = [...open, 'loudspeaker'], loose = [...foot, 'screen_cable'];
const wire = (material, pts) => ({ slot: 'antenna_cable', w: 0.72, round: true, material, pts }), coax = { n: 6, W: 2, coax: true };

export const spec = {
  ...base, id: 'smallgrain11ultra',
  size: { w: 74.6, h: 164.3, d: 8.38 }, glassIn: 3.39,
  frame: { ...base.frame, flat: 2.2, lip: 3.49, shelf: 2.89 },
  back: { material: 'phone_smallgrain11ultra_back', curve: 3 }, screenMaterial: 'phone_smallgrain11ultra_screen', batteryMaterial: 'phone_smallgrain11ultra_battery', boardMaterial: 'phone_smallgrain11ultra_board',
  camera: {
    x: -0.2, y: 54, w: 58.5, h: 39.4, r: 7.4, ramp: 0.3, high: 3, soft: 0.4, line: 0.35, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    pills: [[-10.5, 0.2, 32.6, 34.2, 5, 'sticker_black', 0.03], [-10.5, 8.8, 32.4, 16.9, 5, 'phone_bump_glass', 0.3], [8, 8.8, 2.4, 8.5, 1.2, 'flash_lens', 0.04]], print: [-6.4, -8.4, 9, 1.8, 'ZOOM 120X', false, 0.034], mini: { x: 21.2, y: 1, w: 11.4, h: 26 },
    lenses: [{ name: 'main', x: LX, y: 8.8, r: 6.1, slim: true, rise: 0.3 }, { name: 'ultrawide', x: -1.3, y: 8.8, r: 6.1, slim: true, rise: 0.3 }, { name: 'zoom', x: -18.2, y: -8.5, r: 4, box: [7.2, 9.6], rise: -0.6 }], extras: {},
  },
  variants: [[8, 256], [12, 256], [12, 512]].map(([r, gb]) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: r === 8 ? 'MOLTEN LP5 8GB' : 'RIMECO LP5 12GB' }, storage: { print: gb === 512 ? 'RIMECO NV-512G' : 'STASHA NV-256G' }, ...(r === 12 && { priceTimes: gb === 512 ? 1.15 : 1.05 }) })),
  colours: { black: { back: '#17181b', bump: '#08090b', metal: '#3a3c40', band: '#26282b' }, white: { back: '#f1f0ec', bump: '#08090b', metal: '#d3d4d6', band: '#b2b4b7' } },

  inside: {
    ...I,
    z: { plate: [-2.41, -2.16], top: 2.5 }, tornCable: 'buttons_right',
    plateHoles: [[27.1, 74.6, 7, 6], [-7.3, -64.8, 1.8, 7, 0.8], [25, -57.3, 10, 1.3, 0.6], [16.8, 70, 9, 12]], ribs: [[0, 25.4, 60, 0.6, 1.8], [-13, -56.6, 34, 0.5, 1.3]],
    floor: [ // copper pad under the processor between dark foam, a black sheet under the main camera, two glue sheets and a yellow strip under the battery
      ['phone_copper', box(4, 30, 22.4, 48.6)], ['sticker_black', box(-30, 51, -10, 72)], ['sticker_black', box(-1.5, -19, 25, 12)], ['sticker_black', box(-1.5, -50, 25, -21.4)], ['tape_yellow', box(-28, -53, -17, 12)], ['stiffener_steel', box(-30, -72.6, -22, -69.6)],
    ],
    coil: {
      x: 0.8, y: -8.6, r: 25.4, bracket: { // black cover of the board with a silver heat plate; the heat sheet over the battery hangs on it and carries the coil
        z: 2.3, sheetZ: 2.8, plateMaterial: 'port_insert', filmMaterial: 'stiffener_steel', springs: [[-26.4, 32.2], [31, 44.6]],
        plates: [[[-31.4, 26.2], [31.6, 26.2], [31.8, 31], [33.2, 36], [33.2, 68.6], [31.8, 72.6], [28.2, 76.8], [-25.8, 77.4], [-30.6, 75.4], [-33, 71], [-33, 45.8], [-31.4, 44]]],
        cuts: [[[-28.2, 37.2], [12.2, 37.2], [12.2, 54], [6.2, 54], [6.2, 71.8], [-5, 71.8], [-5, 74.6], [-28.2, 74.6]], [18.3, 60, 12.8, 6.8]],
        films: [
          [[13.4, 33], [26.4, 33], [29.2, 37], [29.2, 72], [23, 72], [23, 76], [11.2, 76], [11.2, 64.2], [25.6, 64.2], [25.6, 55.8], [13.4, 55.8]], [[-28.4, 30.6], [-17, 30.6], [-17, 33], [12.6, 33], [12.6, 36.2], [-28.4, 36.2]],
        ],
        labels: [['sticker_black', box(-16.4, 26.8, 25.4, 32.4)], ['tape_yellow', box(13.8, 53.6, 23, 55.4)]],
        patches: [...[67.6, 63.4, 59.6, 48.4, 43.6].map((y) => [28.6, y, 2, 2.8]), ...[-26, -20, -12.2, -4.2].map((x) => [x, 34.9, 3.8, 2.4]), [16.8, 69, 3.4, 3.4], [22.2, 45.6, 3.4, 3.4], [22.2, 39.6, 3.4, 3.4]],
        sheet: [[-28.6, -42.8, 4], [-13, -42.8], [-12.6, -47], [-4.6, -54.8], [10.6, -54.8], [10.6, -61.4], [17, -61.4], [17, -54.8], [18.4, -54], [22.4, -42.8], [29.4, -42.4, 4], [29.4, 23.6, 3], [25.4, 25.8], [-16.4, 25.8], [-28.6, 23.6, 3]], paper: box(-1.8, -9, 4.2, -3), paperMaterial: 'strip_white', dots: [],
      },
    },
    lid: { plain: true, films: [[20.4, 55, 15.4, 38, 2], [0, -8, 60, 74, 3], [0, -65, 58, 22, 2]], leads: [], hooks: [], boxes: [['stiffener_steel', 21.2, 55, 11.8, 26.4, 2.86, 3.14, 1], ['stiffener_steel', 8, 62.8, 4.4, 10.4, 2.9, 3.36, 0.6], ['flex_black', 21.2, 46, 7, 5, 2.78, 2.88]] },
    battery: {
      foil: false, outline: box(-32, -55.6, 32.4, 25), r: 2, z: [-2.12, 2.1], belly: [0, -16], bellyR: [20, 28], guard: [0, 25.6, 0, 40], tape: [],
      sheets: [ // black band over the electronics at the top; orange pull strips A and B, and the clear ribbed sleeve on the other side
        ['sticker_black', box(-31, 18.6, 31.2, 24.2), 0], ['flex_amber', [[-31.2, -30.6], [-22.8, -30.6], [-22.8, -9.4], [-26, -7.4], [-31.2, -7.4]], 0], ['tape_black', box(-29.8, -29, -24.6, -10), 1], ['flex_amber', [[-31.2, -6.4], [-20, -8.2], [-16, -7], [-16, 9], [-18, 12.2], [-26.2, 12.2], [-28.4, 17.4], [-31.2, 17.4]], 1],
        ['foil_slate', box(26.8, -54, 31.8, 17.6), 0], ...Array.from({ length: 25 }, (_, i) => ['tape_black', box(27.4, -52.6 + i * 2.75, 31.2, -51.2 + i * 2.75).map((q) => [...q, 0.3]), 1]),
      ],
    },
    cameras: [ // the main camera's cable runs under the board; the long zoom camera lies on top of it
      { name: 'main', x: -18.5, y: 62.8, w: 20.6, h: 20.2, z: [-2.35, 2.1], comb: 0, face: 'shield_can', lensR: 8.4 }, { name: 'ultrawide', x: -1.3, y: 63, w: 12.8, h: 13, z: [-2.35, 2.1], comb: 0, face: 'shield_can', lensR: 6 },
      { name: 'zoom', x: -6, y: 45.2, w: 34.4, h: 14.2, z: [-2.35, -0.35], comb: 0, face: 'shield_can', fold: [-12.2, 0.1, 7.4, 10.4] },
    ],
    cameraPlate: { square: true, z: 2.5, material: 'stiffener_steel', outline: [[-26.6, 37.8], [11.6, 37.8], [11.6, 53.2], [5.6, 53.2], [5.6, 70.6], [-7.6, 70.6], [-7.6, 73.6], [-29.4, 73.6], [-29.4, 52.2], [-26.6, 52.2]].map((q) => [...q, 0.6]), field: [-25.6, 45.2, 0.7, 8], marks: [] },
    cameraBars: [[4.8, 34.6, 4.2, 6.4]],
    frontCamera: { x: -27.1, y: 74.6, w: 8, h: 7, z: [-1.65], modules: [{ name: 'camera', x: -27.1, y: 74.6, w: 6.4, h: 6, z: 1.7 }] },
    speakers: [
      { slot: 'earpiece', outline: box(11.6, 62.6, 22.2, 76.8), z: [0.5, 1.6], mouth: [16.8, 77.4, 7, 0.7], deep: [[16.9, 69.8, 9.8, 13.2, -1.9]], contacts: [], window: [16.9, 72.4, 8.6, 7], boxes: [], aerials: { boxes: [], rings: [], polys: [] } }, // big ear speaker in its steel box, in a corner cut out of the board
      { // one plastic cover over the whole bottom; the loudspeaker hangs in its left half under a steel-rimmed lid
        slot: 'loudspeaker', outline: [[-33.6, -57.4], [33.4, -57.4], [33.8, -61], [33.8, -68], [32.8, -72.8], [29.6, -76.2], [25, -77.4], [9, -77.4], [6.6, -76.6], [-6.4, -76.6], [-8.8, -77.7], [-28.6, -77.7], [-32.4, -73.8], [-33.6, -69]].reverse(), z: [1.75, 2.35], mouth: [-21.2, -78.2, 11, 1.1],
        window: [-17, -65.4, 18.4, 12.6], deep: [[-19, -64.4, 20, 9, -2.1]], contacts: [], print: 'NA21 E1D', label: [20.4, -60.6, 4, 4], boxes: [['graphite_sheet', -17, -65.4, 16.4, 10.6, 2.34, 2.42], ['stiffener_steel', 21, -69.4, 11, 5.4, 2.34, 2.38]],
        aerials: { boxes: [[-19.6, -76.4, 14, 1.2], [18, -76.2, 12, 1], [32.6, -65, 0.9, 5]], rings: [[14.4, -73], [26, -73]], polys: [] },
      },
    ],
    motor: { print: 'M50', x: 0.3, y: -64.4, w: 9.8, h: 9.6, z: [-2.14, 0.9], face: 0.7 },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], own: { x: 0, y: -71.7, w: 11, h: 3, z: [-2.1, -0.7], ears: [{ x: -6, y: -71.7, z: -0.55 }, { x: 6, y: -71.7, z: -0.55 }] },
      sockets: [
        { joint: 'port_low', x: 14.2, y: -61.1, n: 38, z: PORT }, { joint: 'screen', x: 25.1, y: -61.5, n: 42, z: PORT }, { joint: 'finger', x: 8, y: -64.8, n: 16, a: 90, z: PORT }, { joint: 'link_low', x: 22.9, y: -66.7, n: 62, z: PORT }, { joint: 'aerial_low', ...coax, x: 23, y: -73.3, z: PORT, tail: 30 }],
      board: { // small board with the card reader under it; a thin arm runs over the port to the microphone
        seed: 128, z: [PORT, -0.45], edge: 'pcb_black', colour: 'black',
        outline: [[5.8, -70.1], [-5.4, -70.1], [-6.7, -70.5], [-8.1, -73], [-9.4, -74.1], [-13.5, -74.3], [-13.3, -77.6], [-6.7, -77.6], [-5.4, -76.6], [-5.3, -73.3], [5.2, -73.3], [5.3, -77], [6.9, -77.6], [9.1, -77.6], [9.8, -77.6], [25.4, -77.6], [26.7, -76.9], [29.9, -76.7], [32.5, -74.6], [33.5, -71.6], [33.8, -68.1], [33.9, -59.1], [31.7, -58.5], [9.7, -58.5], [9.5, -57.6], [5.8, -57.6]],
        holes: [...SHORT, ...EARS].map(([x, y]) => ({ x, y, r: 0.85 })),
        faces: { front: {
          density: 0.75, chips: [
            chip('boost', 12.9, -69.8, 3.4, 3.4, 'PM946', 0.5), chip('motor_driver', 13.4, -65.6, 2.6, 2, 'DPS657', 0.5), chip('gate', 11.8, -74.5, 1.6, 1.4, 'PM616', 0.5), chip('switch', 19.3, -73.9, 1.8, 1.6, 'PM946', 0.5), chip('guard', 18.1, -70.9, 2, 1.2, 'AMP537', 0.5), chip('gate2', 16.8, -63.6, 1.1, 1.4, 'PM616', 0.5), tin('mic', -11.1, -76.1, 3.6, 2.4, 0.9),
            gold('spring0', -3.3, -72.3, 2, 1.2, 1), gold('spring1', -0.5, -72.3, 2, 1.2, 1), gold('spring2', 9.4, -76.6, 1.4, 1.4, 1), gold('spring3', 15, -76.9, 1.6, 1, 1), gold('spring4', 20.6, -76.9, 1.6, 1, 1), gold('spring5', 31.8, -66, 1, 1.6, 1), gold('spring6', 30.8, -69.3, 2.2, 1, 1), { id: 'water_mark', x: 2.9, y: -71.7, w: 2.4, h: 2.4, t: 0.12, finish: 'phone_copper', dot: false, balls: false },
          ],
          coils: [{ x: 7.5, y: -69.8, w: 1.6, h: 2 }, { x: 9.1, y: -70.5, w: 1.2, h: 1.6 }],
          cans: [can({ id: 'boost', t: 1.1, pits: [[-0.3, -3], [-0.3, -1.4]] }, [[15.2, -72], [15.2, -64.1], [11.5, -64.1], [11.3, -66.9], [9.9, -68.1], [6.3, -68.6], [6.3, -72]])],
        } },
      },
    },
    leads: [
      { slot: 'port', w: 9.6, pts: [[0.3, -69.85, -0.4], [0.3, -69.7, 0.4], [0.3, -68.6, 1], [0.3, -66, 1.1], [0.3, -60.6, 1.1], [0.3, -58.6, 1.2], [0.3, -57, 1.55], [0.3, -55.8, 2.05], [0.2, -54, F], [-0.2, -50, F], [-2.2, -43, F], [-4.8, -36, F], [-6, -29, F], [-6.2, -16, F], [-6.2, 4, F], [-6.2, 23.4, F]], marks: [[-6.2, 9, 7, 7, F + 0.08, 'MAIN \u25b2'], [0, -51, 6, 6, F + 0.08, 'SUB \u25bc']] },
      { slot: 'screen_cable', w: 12.8, pts: [[20.4, 23.4, F], [20.2, 14, F], [19.7, 2, F], [19.6, -20, F], [19.9, -31, F], [21.6, -39, F], [23.4, -46, F], [23.9, -54, F]], marks: [[20, 9, 7, 7, F + 0.08, 'MAIN \u25b2'], [23.4, -48, 7, 7, F + 0.08, 'SUB \u25bc']] },
      wire('strip_white', [[33.2, 39.4, 0.9], [34, 36, 0.8], [34.2, 30, 0.7], [34.2, 10, 0.6], [34.2, -20, 0.6], [34.2, -50, 0.6], [34.1, -62, 0.6], [32.8, -67.4, 0.8], [30, -70.6, 0.9], [26.4, -72.6, 0.8]]),
      wire('flex_black', [[31.6, 34.6, 0.9], [33, 31.6, 0.8], [33.6, 27, 0.4], [33.7, 10, -0.6], [33.7, -20, -0.6], [33.7, -48, -0.6], [33.8, -53, 0.2], [33.4, -56.4, 1.2]]),
      wire('cable_blue', [[-29.4, 30.8, 0.9], [-31.6, 29.4, 0.8], [-33, 26.6, 0.4], [-33.7, 20, -0.2], [-33.7, 0, -0.6], [-33.7, -30, -0.6], [-33.7, -48, -0.4], [-33.6, -53, 0.4], [-33, -56.4, 1.2]]),
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 4, to: 45, at: [10.8, 26, 38] }],
    fingers: [[34.2, 60, 90], [-34.2, 60, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 8, material: 'flex_amber', pts: [[25, -56.9, -2.8], [25, -57.2, -1.6], [25, -57.7, -0.3], [25, -58.6, 0.7], [25, -59.8, 1]] },
      { joint: 'finger', from: 'screen', w: 3.4, material: 'flex_amber', pts: [[-7.4, -64.8, -2.8], [-7.3, -64.8, -1.4], [-7.1, -64.8, 0.2], [-6.4, -64.8, 1.1], [-4.8, -64.8, 1.42], [-2, -64.8, 1.46], [3, -64.8, 1.46], [5.6, -64.8, 1.3]] },
      { joint: 'port', w: 9.6, pts: [[-6.2, 23.6, F], [-6.2, 25, 1.85], [-6.2, 26.4, 1.3]] }, { joint: 'port_low', from: 'port', w: 6.6, pts: [[1, -45.6, F - 0.03], [6, -46.6, F - 0.03], [10.6, -48.6, F - 0.03], [13.4, -51.6, F - 0.03], [14.2, -54.4, F - 0.05], [14.2, -56, 1.9], [14.2, -57.4, 1.3], [14.2, -59.2, 1.02]] },
      { joint: 'link', from: 'screen_cable', w: 12.8, pts: [[20.5, 23.6, F], [20.7, 25, 1.85], [20.8, 26.4, 1.3]] }, { joint: 'link_low', from: 'screen_cable', w: 12.8, pts: [[23.9, -54.2, F], [23.8, -55.8, 2], [23.6, -57.4, 1.56], [23.4, -60.6, 1.42], [23.1, -64, 1.2]] },
      { joint: 'aerial_1', from: 'antenna_cable', w: 0.72, round: true, material: 'cable_blue', pts: [[-29.3, 30.9, 0.9], [-28.6, 31.1, 0.9]] }, { joint: 'aerial_2', from: 'antenna_cable', w: 0.72, round: true, pts: [[31.5, 34.8, 0.9], [30.6, 35.4, 0.9]] },
      { joint: 'aerial_3', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[33.1, 39.6, 0.9], [32.4, 40.4, 0.9]] }, { joint: 'aerial_low', from: 'antenna_cable', w: 0.72, round: true, material: 'strip_white', pts: [[26.2, -72.65, 0.8], [24.8, -73, 0.74]] },
      { joint: 'battery', w: 3.4, pts: [[-26, 21.6, F], [-20.4, 21.6, F], [-17.4, 22.2, F], [-16.1, 23.8, 2.1], [-15.9, 25.2, 1.7], [-15.9, 26.4, 1.25]] }, { joint: 'battery_2', from: 'battery', w: 3.4, pts: [[15, 20.6, 2.2], [11.6, 21, 2.2], [9.9, 22.4, 2.2], [9.5, 24, 2.05], [9.5, 25.2, 1.7], [9.5, 26.4, 1.25]] },
      { joint: 'rear_screen', from: 'back_glass', w: 7, pts: [[20.4, 47, 2.82], [20, 50, 2.84], [19.4, 53.6, 2.84], [18.8, 56.8, 2.7], [18.3, 57.9, 2.1], [18, 58.6, 1.5]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-34.6, 36.8, 0], [-33.6, 36.8, 0.8], [-32, 36.8, 1.15], [-30, 36.8, 1.15]] },
      { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[27.1, 71, 0.3], [27.1, 70, 0.9], [27.2, 68.6, 1.12]] },
      { joint: 'camera_main', w: 7, material: 'flex_amber', pts: [[-20.5, 53, -1.7], [-20.6, 50, -1.86], [-21, 44, -1.86], [-21.6, 37, -1.86], [-21.9, 32, -1.84], [-21.9, 30, -1.6]] }, { joint: 'camera_wide', w: 5, material: 'flex_amber', pts: [[5, 63, 0.7], [6.4, 63, 1.02]] }, { joint: 'camera_tele', w: 8, material: 'flex_amber', pts: [[11.1, 44.6, 0.7], [11.8, 44.6, 0.98]] },
    ],
    covers: [],
    screws: [
      ...screws('coil', 'coil', FRAME, 6.4, 2.45, { post: false }), ...screws('coil_short', 'coil', FOOTS, 2.6, 2.45, { post: false }), ...screws('rear_camera', 'rear_camera', [[-3.9, 55.2]], 2.6, 2.5, { post: false }),
      ...screws('loudspeaker', 'loudspeaker', LONG, 6.4, 2.36, { under: 0.7 }), ...screws('loudspeaker_short', 'loudspeaker', SHORT, 3.2, 2.36, { under: 0.7, post: false }),
    ],
    screen: { ...I.screen, z: 2.69 },
    order: {
      parts: {
        coil: { under: glass }, screen_cable: { under: foot }, antenna_cable: { under: open, bond: ['tape', 1] }, battery: { under: loose, bond: ['tape', 4] }, earpiece: { under: open, bond: ['tape', 1] }, loudspeaker: { under: open }, vibration_motor: { under: [...foot, 'port'], bond: ['tape', 1] },
        port: { under: [...foot, 'port_board'] }, port_board: { under: [...foot, 'screen_cable'] }, rear_camera: { under: ['board'] }, front_camera: { under: open, bond: ['tape', 1] }, board: { under: [...open, 'screen_cable'] }, buttons_right: { under: open, bond: ['tape', 1] }, sim_reader: { on: 'port_board', under: ['port_board'], bond: ['solder', 4] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: {
        screen: [...foot, 'screen_cable'], finger: foot, port: open, port_low: foot, link: open, link_low: foot, aerial_1: open, aerial_2: open, aerial_3: open, aerial_low: foot, battery: open, battery_2: open, rear_screen: [], buttons_right: open, front_camera: open, camera_main: ['board'], camera_wide: open, camera_tele: open,
      },
    },
    simReader: { x: 20.6, y: -69, w: 15.4, h: 14, a: -90, low: true, z: -0.45 },
  },

  board: {
    seed: 127, z: [top, LOW], colour: 'black',
    outline: [[-30.7, 25.6], [31, 25.6], [32.6, 27], [33, 30], [33, 66.8], [31, 68], [30.3, 69.4], [22.9, 69.4], [22.9, 61.8, 0.6], [10.6, 61.8, 0.6], [10.6, 77.6], [-25.8, 77.8], [-30.3, 75.6], [-33.2, 71], [-33.2, 46.4], [-30.8, 45.8]],
    openings: [ // for the two big rear cameras; the long zoom camera lies on top of the board
      [[-29.1, 52.6], [-7, 52.6], [-5.8, 56], [5.4, 56], [5.4, 71.6], [-6.2, 71.6], [-7.2, 73.6], [-29.1, 73.6]],
    ],
    holes: [...FRAME, ...FOOTS].map(([x, y]) => ({ x, y, r: 0.85 })),
    sockets: [
      { joint: 'port', x: -6.2, y: 28, n: 62 }, { joint: 'battery', x: -15.9, y: 28, n: 14, W: 2.8, pitch: 0.5 }, { joint: 'battery_2', x: 9.5, y: 28.1, n: 14, W: 2.8, pitch: 0.5 }, { joint: 'link', x: 20.8, y: 28, n: 62 },
      { joint: 'camera_wide', x: 8.5, y: 63, n: 36, a: 90 }, { joint: 'camera_tele', x: 13.8, y: 44.7, n: 48, a: 90 }, { joint: 'rear_screen', x: 17.9, y: 59, n: 44 }, { joint: 'front_camera', x: 27.2, y: 66.6, n: 26 }, { joint: 'buttons_right', x: -28.1, y: 36.9, n: 8, W: 1.8 },
      { joint: 'aerial_1', ...coax, x: -27, y: 31.4, tail: 200 }, { joint: 'aerial_2', ...coax, x: 29.2, y: 36.4, tail: -30 }, { joint: 'aerial_3', ...coax, x: 31.2, y: 41.6, tail: -60 }, { joint: 'camera_main', side: 'under', x: -21.9, y: 28.1, n: 38 },
    ],
    faces: {
      front: { // back of the board: power supply and radio under three shields, plugs along the lower edge
        density: 0.9, keep: [[-23.4, 37, 10.8, 51.6]],
        chips: [
          { ...chip('power', 21.7, 46.4, 5.4, 5.4, 'SPM981 A2'), slot: 'power_chip' }, chip('power2', 20.4, 52.6, 4.6, 4.4, 'PMX65Q'), chip('power3', 26.6, 54.4, 3.6, 5, 'PM616'), chip('screen_power', 26.4, 59.6, 3.6, 3, 'DPS657'), chip('codec', 25.6, 43, 3, 4.6, 'DSP843'),
          { ...chip('charge', 15.7, 34.2, 5, 4.8, 'SCP77 2003'), slot: 'charge_chip' }, chip('wireless', 21.1, 34.2, 4.2, 4.4, 'WPR5936'), chip('sound', -20, 33.2, 3.6, 2.8, 'AMP537'), chip('sound2', -14, 33.2, 3.6, 2.8, 'AMP537'), chip('front_end', -6.8, 33.2, 4.4, 2.8, 'FEM5844'),
          chip('gate', 15.3, 54.4, 2, 2.4, 'PM946', 0.5), tin('crystal', 12.5, 53.4, 2.2, 1.8, 0.5), chip('nfc_amp', 29.3, 45.2, 1.9, 2.1, 'PM616', 0.5), chip('switch', 7.4, 71, 2.8, 2.2, 'PM946', 0.5), chip('guard', 8.9, 74.4, 1.4, 2, 'PM616', 0.5), tin('mic', -1.9, 76, 2.7, 1.9, 0.9), { id: 'lamp', x: -8.1, y: 77, w: 2.6, h: 1.2, t: 0.8, finish: 'flash_lens', dot: false, balls: false }, { id: 'light', x: 31.4, y: 59.4, w: 2, h: 2.6, t: 0.9, finish: 'strip_white', dot: false },
          gold('spring0', -17.7, 76.4, 1.4, 1.8, 1), gold('spring1', -15.3, 76.4, 1.4, 1.8, 1), gold('spring2', 8.9, 76.6, 1.3, 1.4, 1), gold('spring3', 30.7, 63, 1.2, 2, 1), gold('spring4', 32, 62.4, 1.1, 2, 1), gold('spring5', -23.7, 29.4, 1, 1.8, 1), gold('spring6', -23.9, 26.8, 1.6, 1, 1), gold('spring7', 29.9, 31, 1, 1.8, 1), gold('spring8', -32.2, 58.6, 1, 1.6, 1),
          gold('coax_l1', -31.4, 61.5, 1.8, 1.8, 0.6), gold('coax_l2', -31.4, 54, 1.8, 1.8, 0.6), gold('coax_l3', -31.2, 67, 1.2, 1.2, 0.6), gold('coax_r1', 31.8, 55.9, 1.6, 1.8, 0.6), gold('coax_r2', 32, 47, 1.4, 1.4, 0.6), gold('coax_r3', 25.8, 32.4, 1.4, 1.4, 0.6), gold('coax_m', 11.5, 56, 1.4, 1.4, 0.6), gold('coax_t', 26.2, 63.2, 1.4, 1.4, 0.6), tin('button_can', 11.7, 58.8, 1.2, 2.6, 0.7),
        ],
        coils: [{ x: 20, y: 42, w: 2.4, h: 2 }, { x: 22.7, y: 42, w: 2, h: 1.6 }, { x: 18, y: 49.6, w: 1.6, h: 2 }, { x: 26.2, y: 49.2, w: 1.8, h: 1.8 }, { x: -2.5, y: 33, w: 1.6, h: 1.4 }, { x: 18.4, y: 31.4, w: 1.6, h: 1.4 }, { x: 30.1, y: 50.4, w: 1.2, h: 0.9 }, { x: 28.7, y: 41.8, w: 0.9, h: 1.4 }],
        cans: [
          can({ id: 'power', t: 1.35, pits: [[-4.5, -2.1], [2.9, -2.1]] }, [[17, 39], [27.8, 39], [28.1, 41], [28.1, 47.4], [29.7, 49], [29.9, 60], [29.5, 61.9], [23.7, 61.9], [23.3, 58], [22.3, 56.7], [17.5, 56.7], [16.4, 55], [16, 44], [16, 40]]), can({ id: 'charge', t: 1.35, pits: [[4.8, 0.6]] }, [[14.4, 30], [22.7, 30], [24.1, 31.3], [24.1, 38.2], [12.1, 38.2], [11.1, 37], [11.1, 31.6], [13.1, 31.4]]),
          can({ id: 'sound', t: 0.95, pits: [[-9.5, 0.7]] }, [[-23.9, 31], [-0.2, 31], [1.2, 32], [1.2, 33], [-1.7, 35.2], [-24.1, 35.2]]),
        ],
      },
      inner: { // screen side: processor with the memory on it, storage and radio under one big shield with a copper sheet
        density: 0.9,
        chips: [
          chip('processor', 16.4, 37.7, 15, 14, 'QUORK SD88G', 0.5), { ...chip('ram', 16.4, 37.7, 14.4, 13.2, undefined), slot: 'ram', lift: 0.5 }, { id: 'storage', slot: 'storage', x: -6.4, y: 39.1, w: 12, h: 13, t: 0.95 },
          chip('power4', 5, 42.3, 4.6, 4.6, 'PMX65Q'), chip('power5', -2.6, 28.7, 4.4, 3.4, 'PM616'), chip('power6', -9.2, 28.7, 4.4, 3.4, 'DPS657'), chip('nfc', 22.1, 27.7, 4, 2.6, 'NFC210'),
          chip('transceiver', 19.3, 55.8, 9.4, 8, 'TRX735', 0.7), chip('wifi', 12.6, 57.2, 3.6, 6.4, 'MGW1232', 0.7), chip('front_end3', 5.4, 52, 4, 2.6, 'FEM5844'), chip('front_end4', 7.7, 61, 2.8, 2.6, 'FEM5844'), chip('front_end5', 25.9, 65.7, 4.4, 4.4, 'FEM8245', 0.8), tin('rf1', 27.8, 56.8, 1.8, 5, 0.7),
          chip('rf2', 29.7, 47, 4.6, 4.4, 'FEM8245', 0.8), chip('rf3', 29.9, 33.9, 4.2, 5, 'FEM8245', 0.8), chip('charger2', -19.6, 36, 6, 6, 'SCP77 2003'), chip('charger3', -19.6, 44.3, 5, 4.4, 'SCP77 2003'), tin('rf4', -1.2, 51.6, 3, 2.8, 0.7),
          { id: 'focus', x: 7.9, y: 67.5, w: 2.4, h: 3.4, t: 1, finish: 'sensor_window', dot: false, balls: false }, tin('mic', -28.6, 40.2, 2.3, 1.8, 0.8), tin('filter', -28.8, 36, 2, 2.4, 0.7), chip('gyro', -28.6, 31, 2.6, 3.2, '6AXIS'), chip('secure', 30.9, 61.4, 1.8, 1.8, 'STC1A3', 0.5), chip('gate1', 29.5, 41.2, 1.6, 1.4, 'PM946', 0.5), chip('gate2', 28, 41.2, 1.4, 1.4, 'PM616', 0.5), chip('gate3', 28, 39.1, 1.3, 1.3, 'PM946', 0.5),
          gold('rim0', 31.6, 64.7, 1, 1.4, 0.9), gold('rim1', 31.6, 58.9, 1.2, 1.4, 0.9), gold('rim2', 31.6, 41.8, 1.4, 1.2, 0.9), gold('rim3', 31.6, 38.5, 1.4, 1.2, 0.9), gold('rim4', 7.9, 74.5, 1.8, 1.2, 0.9), gold('rim5', 7.9, 72.7, 1.8, 1.2, 0.9), gold('rim6', -7.1, 76, 1.6, 1, 0.9), gold('rim7', -30.3, 58.5, 1.2, 2, 0.9), gold('rim8', -29.7, 43.3, 1.5, 1, 0.9), gold('rim9', -20.6, 76.6, 2, 1.1, 0.9),
        ],
        coils: [{ x: 5.6, y: 47.5, w: 1.8, h: 1.4 }, { x: 3.1, y: 47.5, w: 1.8, h: 1.4 }, { x: 5.6, y: 71.4, w: 1.4, h: 1 }, { x: 5.6, y: 74.3, w: 1.4, h: 1 }, { x: -17.7, y: 49.5, w: 2, h: 1.4 }, { x: -22.5, y: 49.5, w: 2, h: 1.4 }],
        cans: [
          can({ id: 'main', slot: 'board_shield', t: 1.35, pits: [[-18.4, -9.8], [18.1, -9.6]], films: [['phone_copper', [[25.3, 47.5], [-13.2, 47.5], [-13, 26.7], [-0.1, 26.7], [0.7, 31.7], [7.9, 31.2], [8.1, 26.7], [25.3, 26.7]]], ['graphite_sheet', [[-0.7, 31.9], [-2, 33.9], [-3.1, 30.8], [-5.4, 33.1], [-9.2, 33.3], [-9.8, 30.8], [-7.3, 27.3], [-0.7, 27.3]]]] }, [[26.4, 48.5], [-14.3, 48.5], [-14.1, 25.6], [1, 25.6], [1.4, 28.7], [2.2, 30.5], [5.5, 30.5], [6.4, 28.7], [6.7, 25.6], [26.4, 25.6]], true),
          can({ id: 'radio', t: 1.35, pits: [[-9.9, -5.4], [10.2, -4.6]], films: [['phone_copper', [[24.6, 60.8], [11.3, 60.8], [10.5, 62.2], [7.9, 62.2], [7.9, 60.4], [10, 59.3], [10, 54.7], [8.4, 51], [24.6, 51]]]] }, [[25.3, 61.6], [11.5, 61.6], [10.7, 63.5], [5.4, 63.1], [5.9, 59.3], [9.2, 58.7], [9.2, 55.2], [8.3, 54.1], [3.1, 54.1], [2.2, 53.7], [2.2, 50.2], [25.3, 50.2]], true),
          can({ id: 'corner', t: 1.35, pits: [[0, 5.9]] }, [[29.1, 68.8], [22.6, 68.8], [22.6, 62.5], [26.2, 62.5], [26.2, 51.6], [29.1, 51.6]], true),
          can({ id: 'charge', t: 1.35, pits: [[-3.7, 8.1]], films: [['phone_copper', [[-17, 49.5], [-25.1, 49.5], [-25.1, 32.1], [-17, 32.1]]]] }, [[-16, 50.6], [-26.1, 50.6], [-26.1, 31], [-16, 31]], true),
          can({ id: 'edge1', t: 1.35, pits: [[-0.2, 1.6]] }, [[32.5, 50], [27.8, 50], [26.8, 49.3], [26.8, 43.5], [32.5, 43.9]], true), can({ id: 'edge2', t: 1.35, pits: [[1.2, 2]] }, [[32.5, 35.6], [31.8, 37.1], [27.2, 37.1], [27.2, 30.2], [32.5, 30.2]], true), can({ id: 'middle', t: 1.35, pits: [[1.3, -1.1]] }, [[1.2, 54.3], [-2.2, 54.3], [-3.7, 51.2], [-3.7, 50], [1.2, 50]], true),
        ],
      },
    },
    wet: 'battery', wetSpots: [[-15.9, 30.4, 6, 1.2], [31, 49, 2, 2], [-31, 57, 1.6, 2]], short: { side: 'front', x: -22.7, y: 27.4 }, scrape: [11.6, 50.4, 60, 4],
  },
};
