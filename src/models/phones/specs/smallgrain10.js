// Smallgrain 10 (names.companies.smallgrain.devices.smallgrain10): first phone of its maker here. Glass that curves over both long sides, a narrow camera pill with a fourth
// lens and a lamp under it, and an unusual inside: one long main board runs down one side from the top edge to the
// charge port that is soldered to it, with a small second board on top; the long battery stands beside it.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
import { can } from './milkyway22.js';
import { screws } from './milkyway21.js';
const PH = 'PH000', top = 1.15, LOW = -0.65, F = 2.72, OVER = 2.22; // F = height of the cable on the battery, OVER = of the screen cable on the big shield
const COIL = [[-31.8, 14.6], [-32.5, 0.3], [-32.2, -35.5], [-32.5, -51.6]], COVER = [[-8.4, 64.4], [-14.6, 21.8], [-10.5, -0.5], [-10.5, -32.4], [-10.6, -51]], EAR = [[-19.2, 76.5], [-1.1, 76.4], [31.6, 64.6]], FOOT = [[-30.4, -73.4], [32, -64], [30.8, -73], [8.3, -69]];
const open = ['back_glass', 'coil'], over = [...open, 'board_cover'], ear = [...open, 'earpiece'], deep = [...over, 'earpiece'];
const gold = (id, x, y, w, h, t = 0.9) => ({ id, x, y, w, h, t, finish: 'contact_gold', dot: false }), chip = (id, x, y, w, h, print, t = 0.6) => ({ id, x, y, w, h, t, print }), tin = (id, x, y, w, h, t = 0.7) => ({ id, x, y, w, h, t, finish: 'shield_can', dot: false });
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

export const spec = {
  id: 'smallgrain10', opens: 'back',
  size: { w: 74.8, h: 162.5, d: 9 }, corner: { r: 8.4, ramp: 0.35 }, glassIn: 3.7,
  frame: { flat: 2.4, lip: 3.8, inset: 0.85, seat: 1, shelf: 3.2, wall: 2.5, material: 'phone_frame_shiny' },
  front: { active: 2.1, curve: 1.8, cut: { w: 4.2, h: 4.2, x: -24.6, y: 75.2, lens: 0, r: 1.8 }, earpiece: { kind: 'edge', w: 13 } },
  back: { material: 'phone_smallgrain10_back', curve: 3 },
  camera: { // narrow pill with three lenses; the fourth lens and the lamp stand in the glass below it
    x: -23.7, y: 54, w: 12, h: 39.4, r: 5.95, ramp: 0, high: 1.35, soft: 0.4, foot: 0.3, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    lenses: [{ name: 'main', x: -23.7, y: 14.1, r: 4.7, rise: -0.9 }, { name: 'depth', x: -23.7, y: 0.2, r: 3.7, slim: true, rise: -0.9 }, { name: 'macro', x: -23.7, y: -13.2, r: 3.7, slim: true, rise: -0.9 }, { name: 'ultrawide', x: -23.6, y: -28, r: 4.9, flat: true }],
    extras: { flash: { x: -23.2, y: -38.4, r: 2.4, flat: true } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [],
    buttons: [{ name: 'button_volume', side: 'right', y: 40.4, len: 22, w: 2 }, { name: 'button_power', side: 'right', y: 17.6, len: 11.6, w: 2 }],
    sim: { side: 'bottom', x: 19.6, len: 15.2, w: 2.4, z: 0.95, lift: 0.8 }, port: { w: 9.04, h: 3.26, deep: 6.9 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.6, x: [-12.4, -14.6, -16.8, -19, -21.2, -23.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-8.4] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [-17] }, { name: 'remote_lamp', side: 'top', r: 1, x: [6.4] }],
    bands: { top: [], left: [-66.6, 66.6], bottom: [], right: [-66.6, 66.6] }, bandW: 1,
  },
  screenMaterial: 'phone_smallgrain10_screen', batteryMaterial: 'phone_smallgrain10_battery', boardMaterial: 'phone_smallgrain10_board',
  variants: [[8, 128], [8, 256], [12, 256]].map(([r, gb]) => ({ id: `ram${r}gb${gb}`, gb, ram: { gb: r, print: r === 8 ? 'MOLTEN LP5 8GB' : 'RIMECO LP5 12GB' }, storage: { print: gb === 128 ? 'STASHA NV-128G' : 'STASHA NV-256G' }, ...(r === 12 && { priceTimes: 1.07 }) })),
  colours: { green: { back: '#12463f', bump: '#101113', metal: '#2f6d63', band: '#23554d' }, grey: { back: '#4a5058', bump: '#101113', metal: '#5f666e', band: '#474d54' }, peach: { back: '#e9b9a0', bump: '#141416', metal: '#dba68a', band: '#c08d73' } },

  inside: {
    z: { plate: [-2.7, -2.45], top: 2.8 }, plateMaterial: 'phone_plate', tornCable: 'buttons_right',
    plateHoles: [[24.6, 75.2, 7, 6], [-34.1, -43.4, 1.4, 9.4, 0.6]], ribs: [[-7.9, 24, 0.7, 62, 3.6], [-7.9, -40, 0.7, 30, 3.6]],
    coil: {
      x: 2.8, y: -2.6, r: 23.6, bracket: { // black plastic strip down the side of the board, heat sheet with the coil, a thinner sheet above it with the small aerial coil
        z: 2.7, sheetZ: 3.16, plateMaterial: 'port_insert', filmMaterial: 'sticker_black', springs: [],
        plates: [[[-34.4, -60.4], [-27.9, -60.4], [-27.9, 6.4], [-30, 8.4], [-30, 17], [-34.4, 17]]], cuts: [[-30.7, -10.6, 3.4, 7]],
        films: [[[-11, 29.4], [28, 29.4], [28, 55.8], [19.7, 55.8], [19.7, 74], [5.4, 74], [5.4, 55.8], [-11, 55.8]], [[-25, -60], [13.4, -60], [13.4, -75], [28, -75], [28, -43.4], [-25, -43.4]]],
        labels: [['strip_white', box(6.2, 66, 18.6, 72)], ['stiffener_steel', [[-34, -30], [-29.4, -30], [-29.4, -12.4], [-34, -12.4], [-34, -14.6], [-31.4, -14.6], [-31.4, -19], [-34, -19]]]],
        patches: [[8.5, 53.4, 35, 1.4], [8.5, 31.8, 35, 1.4], [-8.4, 42.6, 1.4, 20], [25.4, 42.6, 1.4, 20], [8.5, 50.8, 29.6, 1.4], [8.5, 34.4, 29.6, 1.4], [-5.8, 42.6, 1.4, 14.8], [22.8, 42.6, 1.4, 14.8]],
        sheet: [[-26, -42], [29.4, -42], [29.4, 27.6], [-11.6, 27.6], [-12, 23.4], [-15.6, 21.6], [-15.6, 12.4], [-18, 8.4], [-26, 8.4]], paper: box(-1.2, -5.6, 5.2, 0.8), paperMaterial: 'strip_white', dots: [[2.8, -2.6, 23.4]],
      },
    },
    lid: { plain: true, films: [[4, 58, 40, 24, 2], [2, -8, 60, 70, 3], [0, -67, 58, 18, 2]], leads: [], hooks: [] },
    battery: {
      foil: true, outline: box(-6.9, -59.5, 33.6, 60.2), r: 2.4, z: [-2.43, 2.6], belly: [14, 0], bellyR: [14, 32], guard: [13, -59.9, 180, 30], tape: [],
      sheets: [ // clear sleeve edge with black teeth, and the orange tab that pulls the battery out
        ['foil_slate', [[28, -50], [33.2, -50], [33.2, 53], [24.6, 53], [24.6, 40], [28.4, 34], [28.4, -34]]],
        ...Array.from({ length: 24 }, (_, i) => ['tape_black', box(28.7, -47.6 + i * 4, 32.4, -44.8 + i * 4), 1]),
        ['flex_amber', [[-6, -50], [9, -50], [11.4, -46], [11.4, -34], [8.4, -22], [8.4, 24], [11, 36], [11, 50], [8, 54], [-6, 54]], 2],
      ],
    },
    cameras: [
      { name: 'main', x: -23.7, y: 68.1, w: 13.2, h: 12, z: [-2.5, 2.3], comb: 0, face: 'shield_can', lensR: 5.4 }, { name: 'depth', x: -23.7, y: 54.2, w: 9.4, h: 8.8, z: [-1.6, 1.9], comb: 0, face: 'shield_can', lensR: 3.6 },
      { name: 'macro', x: -23.7, y: 40.8, w: 9.4, h: 8.8, z: [-1.6, 1.9], comb: 0, face: 'shield_can', lensR: 3.6 }, { name: 'ultrawide', x: -23.6, y: 26, w: 11.6, h: 10.6, z: [-2.2, 2], comb: 0, print: 'MCM-12U', lensR: 4.6 },
    ],
    cameraPlate: { z: 2.36, material: 'port_insert', outline: [[-28.4, 9.6], [-18.8, 9.6], [-18.8, 13], [-17.2, 16], [-17.2, 24.8], [-13.6, 24.8], [-13.6, 28.4], [-17.2, 28.4], [-17.2, 74.2], [-30.6, 74.2], [-30.6, 44], [-34.2, 44], [-34.2, 39.8], [-30.6, 39.8], [-30.6, 20], [-28.4, 16.8]], field: [-23.7, 33.6, 8, 1.8], marks: [['flash_lens', -23.2, 15.6, 4.4, 4.4, 0.4]] },
    cameraBars: [],
    frontCamera: { x: -24.6, y: 75.2, w: 8, h: 6.8, z: [-2.1], modules: [{ name: 'camera', x: -24.6, y: 75.2, w: 6.4, h: 6, z: 1.9 }] },
    speakers: [
      { // the whole upper cover: ear speaker under a steel plate, a second steel plate over the small board, printed aerials
        slot: 'earpiece', outline: [[-4, 62.4, 0.8], [33.2, 62.4, 1], [33.2, 73.4, 3], [28.6, 78.4, 2], [-21.4, 78.4, 1], [-21.4, 74.6, 0.8], [-15.6, 74.6, 0.8], [-15.6, 67.2, 0.8], [-4, 67.2, 0.8]], z: [2.07, 2.68], mouth: [11, 77.6, 12, 0.8], deep: [[11, 70.4, 14.4, 10.6, -1.3]], contacts: [[-6, 74], [28, 74]],
        steel: { plates: [box(2, 63.4, 19.6, 75.6), box(20.4, 63.4, 27.6, 70.6)], holes: [[5.7, 67, 4.6, 4.6]] }, window: [11, 70, 8, 6, ''], print: 'NA21 E1D', label: [12.6, 71.6, 5, 5], boxes: [['flash_lens', -6.4, 77, 1.6, 1.2, 2.66, 2.72]],
        aerials: { boxes: [[-14.2, 71, 1.8, 6.6], [-10, 74.6, 8, 1.2], [-0.4, 70.6, 1.6, 6.8]], rings: [[-7.6, 73.6], [-5, 73.6]], polys: [] },
      },
      { // the whole lower cover: steel-faced speaker box in one corner, printed aerials on the rest
        slot: 'loudspeaker', outline: [[-33.8, -71.6, 3], [-30.6, -76, 2], [-26, -77.9, 2], [23, -77.9, 2], [28.4, -76.2, 2], [33.6, -71.4, 3], [33.6, -61.4], [-33.8, -61.4]], z: [2.1, 2.7], mouth: [18, -78, 13, 1.2], window: [21, -69.4, 16.2, 10.6], deep: [[20.6, -70.4, 16, 12, -2.3]], contacts: [[-20, -64], [0.6, -76]],
        boxes: [['flex_amber', -7.6, -72.2, 2.6, 2.6, 2.6, 2.74]],
        aerials: { boxes: [[-2.6, -64.7, 29, 1.2], [2, -63, 19.8, 1.6], [3.6, -68.6, 5.4, 6], [-3.8, -69, 1.5, 7], [-6.2, -66.6, 4.4, 1], [-14.8, -69.8, 1.5, 7], [-9.8, -69.8, 1.5, 5.4], [-12.2, -66.9, 6.4, 1.2], [-12.4, -72.8, 6.4, 1.2]], rings: [[-12.8, -74.8], [-10.2, -74.8], [-3.8, -73.6], [-1, -73.6]], polys: [] },
      },
    ],
    motor: { x: 0.8, y: -64.2, w: 16.4, h: 4.4, z: [-2.43, 1.9], face: 0.88 },
    portFlex: { z: LOW, outline: [], plates: [], mics: [], tiny: [], sockets: [], solder: { ears: 'none', earZ: 1.3, block: [10, -69.4, 1.95] } },
    leads: [
      { slot: 'antenna_cable', w: 3.6, pts: [[-8.2, 57.4, 1.6], [-7.4, 57.5, 2.3], [-5.6, 57.6, F], [2, 57.8, F], [10, 58.2, F], [17, 58.4, F], [21, 59.2, F], [23, 60.6, 2.5]], marks: [[14, 58.3, 6, 1.4, F + 0.07]] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 10, to: 52, at: [17.6, 34.4, 46.4] }],
    fingers: [[-26, 77.6, 0], [34, -20, 90], [34, 30, 90]], antennas: [],
    cables: [
      { joint: 'screen', w: 8, material: 'flex_amber', pts: [[-34.25, -43.4, -2.95], [-34.15, -43.4, -1.6], [-33.9, -43.4, -0.5], [-33.1, -43.4, 0.15], [-32, -43.4, 0.24]] },
      { joint: 'link', from: 'radio_board', w: 8, pts: [[-7.9, -13, -1.8], [-8, -13, -0.9], [-8.2, -13, 0.4], [-8.8, -13, 1.6], [-10, -13, 2.14], [-11.6, -13.3, OVER], [-14.8, -15.2, OVER], [-17.4, -18.6, OVER], [-19, -23, OVER], [-19.6, -26.8, 2.18]] },
      { joint: 'antenna', from: 'antenna_cable', w: 3.6, pts: [[-8.4, 57.4, 1.45], [-9.4, 57.4, 0.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 3.6, pts: [[23.2, 60.8, 2.42], [24, 62.4, 1.5]] },
      { joint: 'battery', w: 4, pts: [[-6.6, -56.4, 1.4], [-8.4, -56.6, 1.7], [-14, -57, 1.75], [-19, -56, 1.75], [-22.6, -52.6, 1.75], [-23, -48, 1.75], [-21, -44.2, 1.6], [-17, -42.6, 1]] },
      { joint: 'coil', w: 5, pts: [[-25.4, -10.6, 3.1], [-27.8, -10.6, 3.08], [-29.6, -10.6, 2.9], [-30.5, -10.6, 2], [-30.8, -10.6, 1]] }, { joint: 'buttons_right', w: 1.8, pts: [[-35.2, 11, 0], [-34, 10.6, 1.4], [-31.4, 9, 2.1], [-29.2, 5.6, 2.2]] },
      { joint: 'front_camera', w: 5, pts: [[20.6, 73.4, -2], [17, 72.6, -2.05], [9, 70.4, -2.05], [5, 69.9, -1.95], [2, 69.8, -1.88]] },
      { joint: 'camera_main', w: 5, pts: [[-17.4, 71, 0], [-14.6, 71, 0.35]] }, { joint: 'camera_depth', from: 'rear_camera', w: 3, pts: [[-19.2, 53, 0], [-15, 53, 0.35]] }, { joint: 'camera_macro', from: 'rear_camera', w: 3, pts: [[-19.2, 41, 0], [-15, 41, 0.35]] },
      { joint: 'flash', from: 'rear_camera', w: 2.6, material: 'flex_amber', pts: [[-23.2, 11, 1.9], [-23.5, 8.8, 1.5], [-25, 7, 0.9], [-27.4, 6.4, 0.45]] },
      { joint: 'camera_wide', w: 4, material: 'flex_amber', pts: [[-23.6, 21, -1.1], [-24, 18.6, -0.8], [-24.4, 15.8, -0.1], [-24.6, 13.6, 0.25]] },
    ],
    covers: [
      { // steel plate with a black plastic foot over the whole strip of boards
        slot: 'board_cover', under: 'coil', z: 2.3, t: 0.3, material: 'stiffener_steel', print: 'UMF20', label: [-23.4, 5, 3.4, 3.4],
        outline: [[-27.4, -60.2], [-15, -60.2], [-15, -53.6], [-8.6, -53.6], [-8.6, 61.6], [-5, 61.6], [-5, 66.6], [-14.8, 66.6], [-14.8, 60], [-13, 58.6], [-13, 24.2], [-16.6, 24.2], [-16.6, 19.4], [-14.6, 19.4], [-14.6, 8.2], [-27.4, 8.2]],
        boxes: [['nickel_can', -19, 0, 6.6, 3.2, 2.58, 2.68, 0.8]],
        sheets: [['port_insert', [[-27, -59.8], [-15.4, -59.8], [-15.4, -48], [-21, -47], [-27, -35]], 2.59, 2.64], ['phone_copper', [[-26.4, -33.2], [-13.4, -33.2], [-13.4, -8.2], [-26.4, -8.2]], 2.59, 2.64]],
      },
      { // small board with the top microphone and the plug of the long cable
        slot: 'sensor_cover', z: -0.5, t: 0.5, material: 'pcb_black', outline: [[20.8, 63.2], [33.2, 63.2], [33.2, 74.4], [29.8, 74.4], [29.8, 71.4], [20.8, 71.4]],
        boxes: [['nickel_can', 24, 69.6, 5.6, 2.2, 0, 1.1, 0.8], ['port_insert', 24, 65.6, 4.6, 2.6, 0, 0.5, 0.4], ['contact_gold', 31.4, 72.4, 2, 1.8, 0, 0.9, 0.2], ['contact_gold', 31.4, 68.6, 2, 1.8, 0, 0.9, 0.2], ['port_insert', 28.6, 69.4, 1.6, 2, 0, 0.5, 0.2], ['strip_white', 28.8, 65.4, 2, 2, 0, 0.03, 0.1]],
      },
    ],
    screws: [
      ...screws('coil', 'coil', COIL, 4.9, 2.85, { post: false }), ...screws('cover', 'board_cover', COVER, 4.9, 2.6, { under: 0.3 }), ...screws('earpiece', 'earpiece', EAR, 4.3, 2.69, { under: 0.7 }), ...screws('loudspeaker', 'loudspeaker', FOOT, 4.3, 2.71, { under: 0.7 }),
      ...screws('camera', 'rear_camera', [[-31.8, 41.8], [-15, 26.6]], 3.5, 2.36, { under: 0.45 }), { id: 'board', part: 'board', x: -1.4, y: 64.6, mm: 1.9, z: LOW, drive: PH, post: false },
    ],
    screen: { z: 3, foil: 'phone_copper', sheet: box(-32, -56, 32, 66), driver: { x: 22, y: -43.4, w: 14, h: 11 }, driverChips: [[-3, 0, 5, 5], [3.4, 1, 3, 2.2]], hooks: [], pads: [[34, 13], [34, -9], [-34, -15], [-34, 21]], sensor: { x: 6, y: 76 } },
    order: {
      parts: {
        coil: { under: ['back_glass'] }, board_cover: { under: open }, earpiece: { under: open }, loudspeaker: { under: open }, sensor_cover: { under: ear, bond: ['tape', 1] }, antenna_cable: { under: ear, bond: ['tape', 1] }, battery: { under: [...ear, 'antenna_cable'], bond: ['tape', 4] },
        rear_camera: { under: over }, front_camera: { under: ['board'], bond: ['tape', 1] }, board: { under: [...deep, 'loudspeaker', 'rear_camera'] }, port: { on: 'radio_board', under: ['board'], bond: ['solder', 1] }, vibration_motor: { under: [...open, 'loudspeaker'], bond: ['tape', 1] }, buttons_right: { under: over, bond: ['tape', 1] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { coil: ['back_glass'], screen: over, battery: over, link: over, antenna: deep, antenna_low: ear, buttons_right: open, front_camera: ['board'], camera_main: over, camera_depth: over, camera_macro: over, camera_wide: over, flash: over },
    },
    simReader: { x: -19.6, y: -69.6, w: 15.4, h: 14, a: -90, low: true, z: -1 },
  },

  board: { // a small board for wireless charging and the screen's power stands on the long main board; processor, memory and storage are on the screen side of the main board
    seed: 120, z: [top, 0.75], colour: 'black',
    outline: [[-34.4, -37.4], [-8.8, -37.4], [-8.8, -28.6], [-10.6, -27], [-10.6, -7.4], [-8.8, -6], [-8.8, 3.4], [-34.4, 3.4], [-34.4, -5.6], [-29.4, -7], [-28.4, -28.4], [-34.4, -29.8]],
    stack: { z: [LOW, -1], outline: [
      [-34.4, -71], [-31.6, -75.4], [-28, -77.4], [-5.6, -77.4], [-5.6, -72.8], [5.6, -72.8], [5.6, -77.4], [10, -77.4], [10, -67], [-8.8, -67], [-8.8, -22], [-10.4, -20], [-10.4, -8], [-8.8, -6], [-8.8, 62.4], [1, 62.4], [1, 77.6], [-13.4, 77.6], [-13.4, 13.6], [-29.6, 13.6],
      [-29.6, 16.6], [-34, 16.6], [-34.4, 12], [-34.4, -37.6], [-32.7, -39], [-32.7, -47.8], [-34.4, -49.2]] },
    holes: [...[COIL[1], COIL[2], COVER[3]].map(([x, y]) => ({ x, y, r: 1.1 })), { x: COVER[2][0], y: COVER[2][1], r: 1 }, ...[COIL[0], COIL[3], COVER[4], FOOT[0], FOOT[3]].map(([x, y]) => ({ x, y, r: 1.05, low: true })), { x: -6.4, y: 70.2, r: 1.8, low: true }],
    sockets: [
      { joint: 'link', x: -19.8, y: -31.4, n: 30 }, { joint: 'coil', x: -31, y: -10.6, n: 14, a: 90, side: 'low', z: LOW }, { joint: 'buttons_right', x: -28.2, y: 1.2, n: 8 }, { joint: 'screen', side: 'low', x: -30, y: -43.4, n: 22, a: 90, z: LOW }, { joint: 'battery', side: 'low', x: -11.4, y: -42.4, n: 8, W: 3, pitch: 0.5, a: 90, z: LOW },
      { joint: 'antenna', side: 'low', x: -11.2, y: 57.4, n: 14, a: 90, z: LOW }, { joint: 'front_camera', side: 'under', x: -1.2, y: 69.8, n: 24, a: 90 }, { joint: 'camera_main', side: 'low', x: -11, y: 71, n: 26, a: 90, z: LOW },
      { joint: 'camera_depth', side: 'low', x: -11.4, y: 48.4, n: 12, a: 90, z: LOW }, { joint: 'camera_macro', side: 'low', x: -11.4, y: 38, n: 12, a: 90, z: LOW }, { joint: 'flash', side: 'low', x: -30.6, y: 6.4, n: 12, z: LOW }, { joint: 'camera_wide', side: 'low', x: -24.6, y: 10.4, n: 18, z: LOW }, { joint: 'antenna_low', side: 'small', x: 24, y: 65.6, n: 8, z: 0.03 },
    ],
    faces: {
      front: { // back of the small board: tall stepped shield with copper on it, springs down the left
        density: 0.9,
        chips: [
          chip('nfc', -20.8, -2.4, 4, 4.4, 'NFC210'), chip('receiver', -21.4, -12, 4.6, 4.6, 'WPR5936'), chip('coil_supply', -22, -18.8, 4.4, 4.2, 'SCP77 2003'), chip('screen_power', -22.2, -24.6, 3.6, 3.2, 'DPS657'), chip('gate', -12.6, -24, 2.4, 2.8, 'PM946', 0.55), chip('switch', -13.2, -5.6, 2.8, 2.8, 'PM616', 0.55),
          ...[-1.8, -3.8, -6.4, -8.4].map((y, i) => gold(`spring${i}`, -26.7, y - 0.6, 2, 1.4)),
        ],
        coils: [...[-3.4, -5, -6.6].map((y) => ({ x: -16.2, y, w: 1.6, h: 1.1 })), { x: -12.6, y: -28.2, w: 1.3, h: 1.8 }],
        cans: [
          can({ id: 'charging', t: 0.95, pits: [[0.4, 12.4], [-1.6, -6]], films: [['phone_copper', box(-24, -10.6, -18.4, -4.6)], ['phone_copper', [[-24.6, -26.6], [-21, -26.6], [-21, -12], [-24.6, -12]]]] }, [[-26.8, -27.6], [-18, -27.6], [-17, -16], [-17, -8.4], [-17.8, -7], [-17.8, 2.6], [-24.4, 2.6], [-24.4, -11], [-26.8, -11.6]]),
          { id: 'corner', x: -31.4, y: -3.2, w: 5.2, h: 3, t: 0.95 },
        ],
      },
      inner: { density: 0.75, chips: [chip('touch', -20.6, -12, 4.6, 4.6, 'DSP843', 0.55), chip('buck', -24.6, -22, 3, 3, 'DPS657', 0.55), chip('gate', -14.4, -22, 2.6, 2.8, 'PM946', 0.55)], coils: [{ x: -14.4, y: -14.4, w: 2, h: 1.4 }, { x: -25, y: -16, w: 2, h: 1.4 }] },
      radio: { // back of the main board: radio at the lower end under a shield with a black heat sheet, power supply under the small board, plugs along the strip
        density: 0.9, keep: [[-34.4, 11.8, -12, 17]],
        chips: [
          chip('front_end1', -29.4, -65.8, 6, 6, 'FEM8245'), chip('front_end2', -19.6, -65.4, 6.4, 6, 'FEM8245'), tin('front_end3', -24, -55, 3.4, 4), chip('radio_gate', -17.6, -50.6, 3, 3, 'PM946', 0.55), chip('front_end4', -20.4, -44.6, 4.6, 3.4, 'FEM5844'),
          tin('amp1', -26.6, -34.4, 3.8, 4.6), tin('amp2', -21.4, -34.2, 4, 4.8), tin('amp3', -16.2, -34, 4, 4.6), chip('supply1', -25, -18.6, 5, 5, 'SPM981 A2'), chip('supply2', -14.4, -17, 3.6, 5, 'PMX65Q'), chip('codec', -27, -26, 3.2, 3.6, 'DSP843', 0.55), chip('wifi', -24.8, 2.8, 6.6, 7.4, 'MGW1232'), chip('front_end5', -17, 1.6, 3.4, 3.4, 'FEM5844'), chip('front_end6', -17, 7.4, 3.4, 3.4, 'FEM5844'),
          gold('coax0', -32.2, -17.4, 2, 2, 0.7), gold('spring4', -32.4, -14.6, 2, 1.4), gold('spring5', -32.4, -23.6, 2, 1.4), gold('spring6', -32.4, -26, 2, 1.4), gold('coax1', -30, -57.2, 2, 2, 0.7), gold('coax2', -11, -46.6, 2, 2, 0.7), gold('coax4', -10.4, 3.6, 1.8, 1.8, 0.7),
          tin('mic_can', -11, 23.8, 3, 4.4, 1.1), gold('lamp_pad', -11.2, 15, 2.6, 2.8, 0.5), chip('lamp', -11, 10, 2.4, 2.4, 'DPS657', 0.55), chip('camera_gate', -11, 31.6, 2.8, 3.4, 'PM946', 0.55), chip('camera_power', -4, 73.8, 2.6, 2.6, 'DPS657', 0.55), chip('secure', -3, 66.6, 2.2, 2.4, 'STC1A3', 0.55),
          ...[-6.6, -4.4].map((x, i) => gold(`spring${i}`, x, 76.4, 1.2, 1.6)), ...[-7.4, -5.4].map((x, i) => gold(`spring${i + 2}`, x, 64.6, 1.2, 1.8)), ...[-9, -3.4, 7.2].map((x, i) => gold(`spring${i + 7}`, x, x > 0 ? -74.4 : -70, 1.4, 2.2, 1.1)), chip('port_guard', 2.8, -69.4, 2.4, 2.6, 'AMP537', 0.55),
        ],
        coils: [...[-22.6, -18.6, -14.6, -10.6].map((y) => ({ x: -19.4, y, w: 1.8, h: 2, t: 0.7 })), { x: -11.2, y: 28.4, w: 1.4, h: 1.8 }, { x: -11.2, y: 19.4, w: 1.4, h: 1.8 }],
        cans: [can({ id: 'radio', t: 1.15, pits: [[-7, -13], [6, 12]], films: [['graphite_sheet', [[-24.6, -69.8], [-13.6, -69.8], [-13.6, -58], [-15.2, -56], [-15.2, -39.8], [-24.6, -39.8]]]] }, [[-33, -70.6], [-12.6, -70.6], [-12.6, -57], [-14.4, -55], [-14.4, -39], [-25.6, -39], [-25.6, -59.4], [-33, -60.6]])],
      },
      under: { // screen side, laid out after a photo: card reader, radio chip, modem, storage, processor with the memory on top, charging chips; a long steel bar stiffens the strip
        density: 0.88, keep: [[-28.4, -78, -11, -60]],
        chips: [
          chip('processor', -21.4, -8, 12.8, 13.8, 'QUORK SD65G', 0.5), { id: 'ram', slot: 'ram', x: -21.4, y: -8, w: 12.2, h: 13, t: 0.6, lift: 0.5 }, { id: 'storage', slot: 'storage', x: -26.2, y: -23.4, w: 11.4, h: 12.4, t: 0.95 }, chip('modem', -15.8, -23.4, 8, 9, 'QUORK SD60M'),
          chip('transceiver', -24.6, -46.4, 7, 9, 'TRX735'), chip('radio_power', -15.6, -36.4, 4.4, 4.4, 'PMX65Q'), { ...chip('charge', -25.4, 7, 5, 5, 'SCP77 2003'), slot: 'charge_chip' }, { ...chip('power', -18, 7, 4, 4.4, 'SPM981 A2'), slot: 'power_chip' }, chip('sound', -13.6, 10.4, 2.6, 3, 'AMP537', 0.55),
          chip('motion', -23, -37.6, 2.6, 3, '6AXIS', 0.55), chip('tracker1', -28, -36.4, 3, 3, 'PM946', 0.55), chip('tracker2', -31, -66, 3.4, 4, 'PM946', 0.55), chip('tracker3', -31, -58.6, 3, 3, 'PM616', 0.55), chip('front_end7', -14.6, -46, 3.6, 5, 'FEM8245'), chip('front_end8', -14.6, -54.6, 3.6, 4, 'FEM5844'),
          { ...tin('link_plug', -11.8, -13, 2.6, 8.4, 0.8), finish: 'nickel_can' }, { ...tin('link_film', -9.2, -13, 2.4, 8, 0.8), finish: 'flex_black', balls: false }, tin('bar', -11, 41, 2.8, 46, 1.05), chip('camera_supply', -9.8, 73, 3.2, 3.2, 'DPS657'), chip('light', -3.4, 75.4, 2.6, 2.2, 'AMP537', 0.55), chip('head_gate', -9.8, 66, 2.4, 2.6, 'PM616', 0.55),
        ],
        coils: [...[-31.4, -29.4].map((x) => ({ x, y: 5.4, w: 1.3, h: 1.9 })), ...[-40, -42.6].map((y) => ({ x: -19, y, w: 1.8, h: 1.4 }))],
        cans: [
          can({ id: 'shield', slot: 'board_shield', t: 1.35, pits: [[-5, 10], [4, -12]] }, [[-32.8, -30.6], [-11.2, -30.6], [-11.2, -18.4], [-14, -17], [-14, -0.4], [-28.8, -0.4], [-28.8, -15.6], [-32.8, -16.8]], true),
          { id: 'transceiver', x: -24.6, y: -46.4, w: 8.6, h: 10.8, t: 1.1 }, { id: 'charging', x: -21.6, y: 7, w: 14, h: 7.4, t: 1.1 },
        ],
      },
    },
    wet: 'link', wetSpots: [[-13, -9.6, 2, 2], [-30, -33.4, 3, 1.4], [-12.6, -34, 2.4, 1.4]], short: { side: 'front', x: -13, y: -35.4 }, scrape: [-25, -34.6, 20, 2],
  },
};
