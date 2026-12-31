// Smallgrain 10 Ultra (names.companies.smallgrain.devices.smallgrain10ultra): tall black camera island that stays on the phone when
// the back glass comes off, with a silver field around the window of the folded zoom. Inside, the long main board bends
// round the zoom camera to the far top corner, and a battery of two cells in one sleeve feeds two plugs.
// Views and signs as in smallgrain10.js. Lens, camera and board places measured in the maker's own teardown pictures.
import { can } from './milkyway22.js';
import { spec as base } from './smallgrain10.js';
import { screws } from './milkyway21.js';
const I = base.inside, B = base.board, radio = B.faces.radio, under = B.faces.under, LX = -22.3, top = 1.15, LOW = -0.65, UP = 0.22; // UP: this phone is thicker, its covers sit that much higher
const BRACKET = [[-32.3, -35.6], [-32.3, -53.6], [-16.4, 6]], ISLAND = [[-13.4, 75.3], [-31.8, 6.2]], FRAME = [[-13.2, 22.8], [-32.2, 72.2], [9, 55.4]], EAR = [[5.4, 75.3], [32.4, 69], [32.4, 54.2]], [foot] = I.speakers.slice(1);
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], pick = (list, ...ids) => list.filter((c) => !ids.includes(c.id));
const gold = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print });
const glass = ['back_glass'], island = [...glass, 'camera_cover'], head = [...island, 'earpiece'], open = [...head, 'coil'];
const teeth = (x, y0, y1, w) => Array.from({ length: Math.floor((y1 - y0) / 2.6) }, (_, i) => ['tape_black', box(x - w / 2, y0 + 0.6 + i * 2.6, x + w / 2, y0 + 2.1 + i * 2.6).map((p) => [...p, 0.3]), 3]);

export const spec = {
  ...base, id: 'smallgrain10ultra',
  size: { w: 75.1, h: 162.4, d: 9.5 }, glassIn: 3.95, frame: { ...base.frame, flat: 2.6, lip: 4.05, shelf: 3.45 },
  front: { ...base.front, cut: { ...base.front.cut, x: -26.5, y: 74.8 } },
  back: { ...base.back, material: 'phone_smallgrain10ultra_back' }, screenMaterial: 'phone_smallgrain10ultra_screen', batteryMaterial: 'phone_smallgrain10ultra_battery', boardMaterial: 'phone_smallgrain10ultra_board',
  camera: {
    slot: 'camera_cover', x: -18.8, y: 40.9, w: 22, h: 63, r: 5.6, ramp: 0.2, high: 2.1, soft: 0.5, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    pills: [[-19, 23.4, 20, 14, 5, 'lens_ring']], print: [-12.4, 3.4, 6.6, 1.3, 'ZOOM 120X'],
    lenses: [{ name: 'zoom', x: -22.2, y: 23.4, box: [10.2, 11.2], r: 5, rise: -0.4 }, { name: 'tele', x: LX, y: 9.2, r: 4, rise: -0.9 }, { name: 'main', x: LX, y: -7, r: 5, rise: -0.9 }, { name: 'ultrawide', x: LX, y: -24, r: 4.3, rise: -0.9 }],
    extras: { flash: { x: -12.4, y: 10.9, r: 1.15, also: [-3.2] } },
  },
  sides: { ...base.sides, meshes: [...base.sides.meshes.slice(0, 2), { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [-10] }, { name: 'remote_lamp', side: 'top', r: 1, x: [2.4] }] },
  variants: [[8, 128], [8, 256], [12, 256], [16, 512]].map(([r, gb]) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: r === 8 ? 'MOLTEN LP5 8GB' : `RIMECO LP5 ${r}GB` }, storage: { print: gb === 512 ? 'RIMECO NV-512G' : `STASHA NV-${gb}G` }, ...(r > 8 && { priceTimes: r > 12 ? 1.2 : 1.07 }) })),
  colours: { black: { back: '#16171a', bump: '#0c0d0f', metal: '#3a3d42', band: '#26282c' }, silver: { back: '#c4c8ce', bump: '#0c0d0f', metal: '#b4b9c0', band: '#949aa2' } },

  inside: {
    ...I,
    z: { plate: [-2.95, -2.7], top: 3.05 },
    plateHoles: [[26.5, 74.8, 7, 6], [-34.1, -43.4, 1.4, 9.4, 0.6], [-11, 64.4, 35, 15], [25.6, 63.6, 6.4, 5.6], [0, -47, 14.8, 19.4], [-23.6, -44, 13, 20]], ribs: [[-7.9, 17, 0.7, 48, 3.6], [-7.9, -40, 0.7, 30, 3.6]],
    floor: [['phone_copper', [[0.2, -29.6], [10.6, -29.6], [10.6, -19.2], [27.4, -19.2], [27.4, 21], [0.2, 21], [0.2, 8.4, 4], [-6.6, 5], [-6.6, -29.6]]]], // copper vapour chamber under the battery
    coil: {
      x: 0.7, y: -15.4, r: 22.8, bracket: { // black strip with a printed steel aerial over the boards, square heat sheet with the coil, thinner sheets above and below it
        z: 2.72, sheetZ: 3.4, plateMaterial: 'port_insert', filmMaterial: 'sticker_black', springs: [],
        plates: [[[-34.4, -57.4], [-9.2, -57.4], [-9.2, 3.4], [-13.6, 3.4], [-13.6, 8.4], [-19.2, 8.4], [-19.2, 3.4], [-34.4, 3.4]]], cuts: [[-31, -8, 3.4, 7]],
        films: [box(-4, 8, 28.4, 49.6), [[-26, -61], [20, -61], [20, -76], [28, -76], [28, -43], [-26, -43]]],
        labels: [['stiffener_steel', [[-34, -42.3], [-28, -42.3], [-28, -20], [-29.6, -18], [-29.6, -12.6], [-34, -12.6]]]], patches: [],
        sheet: [[-26.4, -45.2, 5], [27.8, -45.2, 5], [27.8, 11.2, 5], [-5, 11.2], [-12, 8.6], [-26.4, 7.6, 3]], paper: box(-2.4, -18.4, 3.8, -12.2), paperMaterial: 'strip_white', dots: [[0.7, -15.4, 22.6]],
      },
    },
    lid: { plain: true, films: [[14, 60, 34, 26, 2], [2, -23, 58, 60, 3], [0, -68, 58, 18, 2]], leads: [], hooks: [] },
    battery: {
      foil: true, outline: box(-6.9, -61.4, 34.2, 50.6), r: 2.4, z: [-2.68, 2.62], belly: [14, -26], bellyR: [14, 18], guard: [13.6, -61.8, 180, 30], tape: [],
      sheets: [ // two cells: a wide black band covers the electronics between them; pull tabs along both sides
        ['sticker_black', box(-6.4, -16, 33.7, 4), 0],
        ['foil_slate', box(-6.4, 5, -3.4, 44), 0], ['foil_slate', box(-6.4, -56, -3.4, -17), 0], ['foil_slate', box(28.8, 32, 33.7, 44), 0], ['foil_slate', box(28.8, -56, 33.7, -46), 0], ['flex_amber', box(28.8, 4.6, 33.7, 34), 1], ['flex_amber', box(28.8, -47, 33.7, -16.8), 1],
        ...teeth(-4.9, 5, 44, 1.6), ...teeth(-4.9, -56, -17, 1.6), ...teeth(30.2, 5, 44, 1.2), ...teeth(32.4, 5, 44, 1.2), ...teeth(30.2, -56, -17, 1.2), ...teeth(32.4, -56, -17, 1.2),
      ],
    },
    cameras: [
      { name: 'zoom', x: -10.6, y: 64.1, w: 33.8, h: 13.4, z: [-2.6, 2.1], comb: 0, face: 'shield_can', fold: [-11.6, 0.1, 7.6, 10.4] }, { name: 'tele', x: LX, y: 49.9, w: 11.2, h: 11.2, z: [-2.6, 2.1], comb: 0, face: 'shield_can', lensR: 4.2 },
      { name: 'main', x: LX, y: 34, w: 18.2, h: 18.2, z: [-2.66, 2.5], comb: 0, face: 'shield_can', lensR: 6.8 }, { name: 'ultrawide', x: LX, y: 17.4, w: 11.8, h: 11.2, z: [-2.5, 2.1], comb: 0, face: 'shield_can', lensR: 4.8 },
    ],
    cameraPlate: { // steel frame round all four, with a long arm under the zoom camera and one down the strip of the board
      z: 1.9, square: true, material: 'stiffener_steel', field: [-13, 11.4, 0.8, 4], marks: [['strip_white', -10, 38, 2.4, 9, 0.12], ['strip_white', -10, 29, 2.4, 6, 0.12]],
      outline: [[-29.6, 10.2], [-18.4, 10.2], [-18.4, 4.2], [-14.4, 4.2], [-14.4, 8.6], [-8.9, 8.6], [-8.9, 53.6], [11.2, 53.6], [11.2, 57.4], [7.6, 57.4], [7.6, 72], [-34, 72.8 - 0.4], [-34, 62], [-31, 60], [-31, 44.6], [-32.6, 43.6], [-32.6, 23.6], [-29.6, 22]],
    },
    frontCamera: { x: -26.5, y: 74.8, w: 8, h: 6.8, z: [-2.35], modules: [{ name: 'camera', x: -26.5, y: 74.8, w: 6.4, h: 6, z: 1.7 }] },
    speakers: [
      { // black cover across the far top corner, with the ear speaker and printed aerials; the small aerial coil hangs on it
        ...I.speakers[0], outline: [[-7.2, 52, 0.8], [33.4, 52, 1], [33.4, 73, 3], [28.6, 78.2, 2], [-10.8, 78.2, 1], [-10.8, 73.4, 0.8], [-7.2, 73.4, 0.8]], z: [2.27, 2.86], mouth: [11, 77.4, 12, 0.8], deep: [[12, 64, 15, 9, 1.1]], contacts: [[16, 75.4], [30, 60]],
        steel: undefined, window: [12, 64, 8, 5, ''], label: [2.4, 68.4, 4, 4], boxes: [['sticker_black', 12, 63.2, 18.4, 7.4, 2.84, 2.92], ['flex_amber', 20.4, 75.6, 2.6, 2.6, 2.84, 2.9, 1.3], ['flash_lens', -7, 76.6, 1.6, 1.2, 2.84, 2.9]],
        aerials: { boxes: [[13.4, 71.4, 11, 2.4], [15.2, 74.8, 1.2, 5], [18, 75.6, 1, 3.6], [24, 68.9, 1, 4], [28.6, 68, 3.4, 3.4]], rings: [], polys: [[[17.6, 73.4], [22.6, 73.4], [28.6, 67.4], [29.8, 68.4], [23.2, 74.6], [17.6, 74.6]]] },
      },
      { // lower cover: loudspeaker in one corner, printed aerials
        ...foot, z: [foot.z[0] + UP, foot.z[1] + UP], window: [21, -69.4, 16.2, 10.6, ''], boxes: [],
        aerials: { boxes: [[1.4, -69.6, 19, 8.2], [-28.6, -67, 6.6, 2.6], [-31, -69, 1.8, 6.6], [-24.6, -72.6, 14, 1.8], [-16.6, -71.2, 3.6, 4.6], [9, -76, 34, 1.4]], rings: [[1, -75], [-2.4, -75]], polys: [[[25.4, -76.7], [31.4, -71.6], [30.6, -70.4], [24.6, -75.3]]] },
      },
    ],
    leads: [],
    fingers: [[34.2, -20, 90], [34.2, 30, 90]],
    cables: [
      I.cables.find((c) => c.joint === 'screen'),
      { joint: 'battery', w: 6, pts: [[-6.7, -9, 2.5], [-9.4, -9, 2.48], [-15, -9.4, 2.46], [-19.4, -11.6, 2.46], [-21.7, -16, 2.46], [-22, -26, 2.46], [-21.8, -34, 2.46], [-20.4, -39.2, 2.46], [-17.4, -42.2, 2.4], [-14.4, -43, 2.2]] },
      { joint: 'battery_2', from: 'battery', w: 4, pts: [[-11.1, -7.2, 2.5], [-11.5, -5.6, 2.46], [-11.6, -3.8, 2.34], [-11.7, -2.2, 2.16]] },
      { joint: 'coil', w: 5, pts: [[-25.4, -8, 3.32], [-27.8, -8, 3.3], [-29.6, -8, 3.1], [-30.6, -8, 2.7], [-31, -8, 2.3]] }, { joint: 'buttons_right', w: 1.8, pts: [[-35.3, 11, 0], [-34.7, 8.4, 1.2], [-34.3, 4.8, 1.9], [-33.4, 2.6, 2.1], [-32.4, 1.4, 2.15]] },
      { joint: 'front_camera', w: 5, material: 'flex_amber', pts: [[26.5, 71.6, -2.2], [26.4, 69.6, -2.3], [26.2, 67.4, -2.2], [26, 65.6, -1.98]] },
      { joint: 'camera_zoom', from: 'rear_camera', w: 5, material: 'flex_amber', pts: [[6.4, 62.2, 0.7], [9.6, 62.1, 0.8], [13, 61.2, 0.8], [15.6, 59.2, 0.75], [16.6, 57, 0.45]] }, { joint: 'camera_tele', w: 5, material: 'flex_amber', pts: [[-16.8, 48.6, 0], [-14, 48.6, 0.35]] },
      { joint: 'camera_main', w: 5, material: 'flex_amber', pts: [[-16.4, 16.1, 0], [-13.8, 16.1, 0.35]] }, { joint: 'camera_wide', w: 6, material: 'flex_amber', pts: [[-22.8, 12.2, -1.2], [-23, 11, -0.8], [-23.4, 9.8, 0], [-23.6, 8.6, 0.25]] },
      { joint: 'flash', from: 'camera_cover', w: 2.6, pts: [[-20.4, 10.4, 2.5], [-20.3, 7.6, 2.1], [-20, 5.2, 1.1], [-19.8, 3.6, 0.4]] },
    ],
    covers: [
      { // holder of the island: black plate with a hole for every lens, screwed down above and below
        slot: 'camera_cover', z: 2.7, t: 0.4, material: 'port_insert', windows: [[-22.2, 64.3, 9, 10], [LX, 50.1, 8, 8], [LX, 33.9, 9.6, 9.6], [LX, 16.9, 8.6, 8.6]],
        outline: [[-29.4, 9.6], [-8, 9.6], [-8, 72.2], [-11.2, 72.2], [-11.2, 77.2], [-15.6, 77.2], [-15.6, 72.2], [-29.4, 72.2], [-29.4, 12.6], [-34, 12.6], [-34, 4.4], [-29.4, 4.4]], sheets: [['sticker_black', box(-15.4, 14, -9, 44), 3.09, 3.12]],
      },
      { slot: 'earpiece', film: true, z: 3.42, t: 0.08, material: 'sticker_black', outline: [[-3.6, 16.8, 3], [28.6, 16.8, 3], [28.6, 59, 3], [-3.6, 59, 3]], windows: [[9, 55.4, 2.8, 2.8]], sheets: [['foil_slate', [[-1.6, 19, 2.4], [26.6, 19, 2.4], [26.6, 52, 2.4], [-1.6, 52, 2.4]], 3.49, 3.51]] }, // black sheet with the small aerial coil in it
    ],
    screws: [
      ...screws('coil', 'coil', BRACKET, 5.1, 2.87, { post: false }), ...screws('camera_cover', 'camera_cover', ISLAND, 5.2, 3.1, { under: 0.55 }), ...screws('earpiece', 'earpiece', EAR, 4.6, 2.87, { under: 0.7 }),
      ...screws('loudspeaker', 'loudspeaker', [[-30.4, -73.4], [32, -64], [30.8, -73], [8.3, -69]], 4.6, foot.z[1] + UP + 0.01, { under: 0.7 }), ...screws('camera', 'rear_camera', FRAME, 3.8, 1.9, { under: 0.45 }), { id: 'board', part: 'board', x: -11.2, y: -53.4, mm: 3.6, z: top, drive: 'PH000', under: 0.35 },
    ],
    screen: {
      ...I.screen, z: 3.25, sheet: box(-34, -62, 34, 78), sensor: { x: -25, y: 66 }, driver: { x: 23.4, y: -46, w: 11, h: 32 }, driverChips: [[-1.4, 8, 5, 6], [1, -2, 4, 4], [-1.6, -10, 3, 3]],
      films: [['sticker_black', [[-10, -58, 2], [9, -58, 2], [9, -36, 2], [3, -36], [3, -28, 3], [-2, -21, 3], [-21.4, -21], [-21.4, -4, 3], [-29.4, -4, 3], [-29.4, -29], [-5, -29, 3], [-4, -36], [-10, -36, 2]].map(([x, y, r]) => [-x, y, r]).reverse()], ['flex_black', box(-29, -79, 29, -63)], ['strip_white', box(20.6, -66, 26.6, -59.6), 0.05]], // fingerprint reader with its cable, and the folded foot of the panel
    },
    order: {
      parts: {
        camera_cover: { under: glass }, earpiece: { under: island }, coil: { under: head }, loudspeaker: { under: ['back_glass', 'coil'] }, battery: { under: open, bond: ['tape', 4] }, rear_camera: { under: open }, front_camera: { under: ['board'], bond: ['tape', 1] }, board: { under: [...open, 'loudspeaker', 'rear_camera'] },
        port: I.order.parts.port, vibration_motor: { under: ['back_glass', 'coil', 'loudspeaker'], bond: ['tape', 1] }, buttons_right: { under: open, bond: ['tape', 1] }, ram: I.order.parts.ram, storage: I.order.parts.storage,
      },
      joints: { screen: open, battery: open, battery_2: open, coil: head, flash: glass, buttons_right: open, front_camera: ['board'], camera_zoom: head, camera_tele: island, camera_main: island, camera_wide: island },
    },
    simReader: I.simReader,
  },

  board: {
    ...B, seed: 122,
    outline: [[-28.8, -56.4], [-8.8, -56.4], [-8.8, -38], [-13, -36.6], [-13.8, -31.6], [-11.8, -27], [-8.8, -21], [-8.8, 2], [-15, 2], [-15, -2.6], [-28.8, -2.6], [-28.8, 3.4], [-34.2, 3.4], [-34.2, -12.6], [-29.8, -13.8], [-28.8, -33]],
    stack: { z: B.stack.z, outline: [
      [-34.4, -71], [-31.6, -75.4], [-28, -77.4], [-5.6, -77.4], [-5.6, -72.8], [5.6, -72.8], [5.6, -77.4], [10, -77.4], [10, -67], [-8.8, -67], [-8.8, 52.2], [34, 52.2], [34, 70.9], [22, 70.9], [22, 77.4], [-15.8, 77.4], [-15.8, 73.2], [8.6, 73.2], [8.6, 58.2], [6.4, 56.2], [-14.4, 56.2], [-14.4, 8.6],
      [-34.4, 8.6], [-34.4, -37.6], [-32.7, -39], [-32.7, -47.8], [-34.4, -49.2]] },
    holes: [{ x: -11.2, y: -53.4, r: 1.1 }, ...[...BRACKET, ...ISLAND, FRAME[2], ...EAR, [-30.4, -73.4], [8.3, -69], [-11, -34.6]].map(([x, y]) => ({ x, y, r: 1.05, low: true }))],
    sockets: [
      B.sockets.find((s) => s.joint === 'screen'), { joint: 'battery', x: -11.8, y: -43.2, n: 8, W: 3, pitch: 0.5, a: 90 }, { joint: 'battery_2', x: -11.7, y: 0, n: 8, W: 2.4, pitch: 0.5 }, { joint: 'coil', x: -31.4, y: -8, n: 14, a: 90 }, { joint: 'buttons_right', x: -31.4, y: 0.6, n: 8 },
      { joint: 'front_camera', side: 'under', x: 26, y: 63, n: 24 }, { joint: 'camera_zoom', side: 'low', x: 16.8, y: 54.4, n: 30, z: LOW }, { joint: 'camera_tele', side: 'low', x: -11.4, y: 48.6, n: 24, a: 90, z: LOW }, { joint: 'camera_main', side: 'low', x: -11.4, y: 16.1, n: 24, a: 90, z: LOW }, { joint: 'camera_wide', side: 'low', x: -23.8, y: 6.4, n: 26, z: LOW }, { joint: 'flash', side: 'low', x: -19.6, y: 1.2, n: 12, z: LOW },
    ],
    faces: {
      front: { // back of the upper board: one long stepped shield, half covered by a black sheet, chips around it
        density: 0.9,
        chips: [
          chip('nfc', -20.8, -9, 4, 4.4, 'NFC210'), chip('receiver', -20.8, -17, 4.8, 4.8, 'WPR5936'), chip('pump1', -24, -26, 4.4, 4.2, 'SCP77 2003'), chip('pump2', -18, -26, 4.4, 4.2, 'SCP77 2003'), chip('screen_power', -22.2, -42.6, 3.6, 3.2, 'DPS657'), chip('codec', -23.8, -50.4, 4, 4, 'DSP843'), chip('gate', -16.6, -48.6, 2.4, 2.8, 'PM946', 0.55), chip('gate2', -16.6, -53, 2.8, 2.4, 'PM616', 0.55), chip('switch', -11, -13.4, 2.8, 2.8, 'PM616', 0.55),
          ...[-34.6, -37].map((y, i) => gold(`spring${i}`, -25.6 + i * 5, -36, 2, 1.4)), gold('coax0', -33, -3.2, 1.8, 1.8),
        ],
        coils: [...[-17, -19.6].map((y) => ({ x: -10.6, y, w: 1.4, h: 1.8 })), { x: -11, y: -40.2 + 1.2, w: 1.8, h: 1.2 }],
        cans: [
          can({ id: 'charging', t: 0.95, pits: [[6, 10], [-6, -11]], films: [['graphite_sheet', box(-26.6, -20, -19.4, -6.4)]] }, [[-27.6, -31.6], [-15.4, -31.6], [-15.4, -26], [-13.4, -22], [-13.4, -4.2], [-27.6, -4.2]]),
          { id: 'sound', x: -23, y: -46.8, w: 8.6, h: 13.6, t: 0.95 },
        ],
      },
      inner: B.faces.inner,
      radio: { // back of the main board: radio under one shield at the lower end, power supply under the upper board, plugs along the strip, zoom and front camera plugs in the head
        density: 0.9,
        chips: [
          ...pick(radio.chips, 'front_end1', 'front_end2', 'lamp_pad', 'lamp', 'camera_power', 'secure', 'spring0', 'spring1', 'spring2', 'spring3', 'coax0', 'spring4', 'spring5', 'spring6', 'coax2', 'coax3', 'coax4', 'wifi', 'front_end5', 'front_end6', 'codec'),
          chip('front_end1', -28.6, -64, 6, 6, 'FEM8245'), chip('front_end2', -18.4, -66.4, 6.4, 6, 'FEM8245'), chip('wifi', -24.6, -9, 6.6, 7.4, 'MGW1232'), chip('front_end5', -17, -8, 3.4, 3.4, 'FEM5844'),
          chip('secure', -13, 5, 2, 2, 'STC1A3', 0.55), chip('camera_gate2', -11.4, 40, 2.6, 2.8, 'PM946', 0.55), chip('camera_power', 2.6, 54.4, 2.6, 2.6, 'DPS657', 0.55), chip('head_gate', 24, 54.6, 2.6, 2.4, 'PM616', 0.55), chip('ear_amp', 23.4, 68, 3, 3, 'AMP537', 0.55), chip('lamp', 28.6, 67.6, 2.2, 2.4, 'DPS657', 0.55), gold('coax5', 27.4, 54.4, 1.4, 2), gold('coax6', 29.6, 54.4, 1.4, 2),
          gold('spring10', 14.6, 75.6, 1.2, 2), gold('spring11', 17, 75.6, 1.2, 2), gold('spring12', 32.6, 60.4, 1.6, 1.4), { id: 'mic_top', x: 10.4, y: 75.4, w: 4.4, h: 2.8, t: 1.1, finish: 'shield_can', dot: false }, { ...gold('coax7', -8.6, 75.3, 3.4, 2.4), }, chip('strip', -2.4, 75.3, 4.6, 2.4, 'PM946', 0.55),
        ],
        coils: [...radio.coils.slice(0, 4), { x: -11.2, y: 28.4, w: 1.4, h: 1.8 }, ...[-1.6, -4.6].map((x) => ({ x, y: 54.2, w: 1.8, h: 1.4 }))],
        cans: [
          can({ id: 'radio', t: 1.15, pits: [[-8, 5], [7, -6]], films: [] }, [[-33, -70.4], [-28.2, -70.4], [-26.8, -74.4], [-12, -74.4], [-12, -58.4], [-33, -58.4]]), { id: 'head', x: 14.6, y: 65.4, w: 10.6, h: 13.4, t: 1.1 },
          { id: 'front_plug', x: 26, y: 61.6, w: 7, h: 9, t: 1.1, films: [['phone_copper', [[23.4, 57.6], [28.6, 57.6], [29, 61], [29, 65.6], [24.4, 65.6], [23.4, 62]]]] },
        ],
      },
      under: {
        ...under,
        chips: [...pick(under.chips, 'link_plug', 'link_film', 'bar', 'camera_supply', 'light', 'head_gate', 'sound', 'charge', 'power'), { ...under.chips.find((c) => c.id === 'charge'), y: 4 }, { ...under.chips.find((c) => c.id === 'power'), x: -21, y: 3 },
          { id: 'bar', x: -11.4, y: 34, w: 2.8, h: 30, t: 1.05, finish: 'shield_can', dot: false }, chip('sound', -11.8, 12.6, 2.6, 3, 'AMP537', 0.55), chip('head_supply', 14, 68, 3.4, 3.4, 'DPS657'), chip('head_radio', 14.6, 61.4, 4.4, 5, 'FEM8245'), chip('light', 4, 75.3, 3, 2.4, 'AMP537', 0.55)],
        coils: [...[-40, -42.6].map((y) => ({ x: -19, y, w: 1.8, h: 1.4 })), { x: -28.6 - 1, y: 0.6, w: 1.6, h: 1.3 }],
        cans: [under.cans[0], under.cans[1], { id: 'charging', x: -23.4, y: 3.6, w: 10.4, h: 6.6, t: 1.1 }],
      },
    },
    wet: 'battery', wetSpots: [[-13, -9.6, 2, 2], [-26, -34.4, 3, 1.4], [-12, -48, 2.4, 1.4]], short: { side: 'front', x: -11, y: -10.4 }, scrape: [-24, -54.6, 18, 2],
  },
};
