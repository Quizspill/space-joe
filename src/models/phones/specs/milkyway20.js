// Samwich Milkyway 20 (names.companies.samwich.devices.milkyway20): the small one of its year. Opens from the back: under the glass a black heat sheet with the
// charging coil, screwed on over the board; two plastic covers with printed aerials; two long flat cables over the battery to a small board with the charge port.
// Views and signs as in pulse15.js (inside and board: seen from BEHIND, +z towards the back glass). Millimetres.
const PH = 'PH000', top = 0.55, F = 2.27; // F = height of the flat cables that lie on the battery
const COIL = [[-6.5, 42.7], [29.7, 44.3], [-27.3, 24.7], [-8.7, 23.4], [29.7, 24.2]], UPPER = [[-23.4, 71.4], [-9.2, 57], [7.6, 61.3], [30.2, 61]], LOWER = [[-27, -67.5], [-6.5, -60.5], [4.5, -59.5], [28.6, -53.8], [28.3, -66.8]];
export const screws = (id, part, list, mm, z, more = {}) => list.map(([x, y]) => ({ id, part, x, y, mm, z, under: 0.15, drive: PH, ...more }));
const open = ['back_glass', 'coil'], deep = [...open, 'board_cover'], low = [...open, 'loudspeaker'];

export const spec = {
  id: 'milkyway20', opens: 'back',
  size: { w: 69.1, h: 151.7, d: 7.9 }, corner: { r: 8, ramp: 0.35 }, glassIn: 3.15,
  frame: { flat: 2.25, lip: 3.3, inset: 0.85, seat: 1, shelf: 2.75, wall: 2.5, material: 'phone_frame_shiny' },
  front: { active: 2.1, curve: 1.8, cut: { w: 4, h: 4, y: 70.7, lens: 0, r: 1.75 }, earpiece: { kind: 'edge', w: 11 } },
  back: { material: 'phone_milkyway20_back', curve: 3 },
  camera: { // tall black glass island, three lenses in a column under it, lamp in the corner
    x: -18.9, y: 52.3, w: 16.5, h: 34, r: 4.6, high: 1.3, soft: 0.35, foot: 0.3, material: 'phone_bump_glass', ringMaterial: 'lens_ring_dark',
    lenses: [{ name: 'main', x: -22.4, y: 0.6, r: 3.7, rise: -0.95 }, { name: 'ultrawide', x: -22.4, y: 12.2, r: 3.6, rise: -0.95 }, { name: 'tele', x: -22.4, y: -12.4, r: 3.7, rise: -0.95 }],
    extras: { flash: { x: -14.2, y: 12.2, r: 1.8 }, mic: { x: -14.2, y: -12.6, r: 0.35 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [],
    buttons: [{ name: 'button_volume', side: 'right', y: 38.8, len: 19, w: 2 }, { name: 'button_power', side: 'right', y: 14, len: 11, w: 2 }],
    sim: { side: 'top', x: -18, len: 17.6, w: 2.4, z: 0.6, lift: 0.6, deep: 25 }, port: { w: 9.04, h: 3.26, deep: 6.9 },
    meshes: [{ name: 'speaker_mesh_bottom', side: 'bottom', r: 0.55, x: [13, 15.1, 17.2, 19.3, 21.4] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.5, x: [-14.5] }, { name: 'mic_mesh_top', side: 'top', r: 0.45, x: [14] }],
    bands: { top: [5.5], left: [-62.6, 62.6], bottom: [-22.9, 22.9], right: [-62.6, 62.6] }, bandW: 1,
  },
  screenMaterial: 'phone_milkyway20_screen', batteryMaterial: 'phone_milkyway20_battery', boardMaterial: 'phone_milkyway20_board',
  variants: [{ id: 'ram8', gb: 128, ram: { gb: 8, print: 'MOLTEN LP5 8GB' } }, { id: 'ram12', gb: 128, ram: { gb: 12, print: 'RIMECO LP5 12GB' }, priceTimes: 1.08 }].map((v) => ({ ...v, storage: { print: 'STASHA NV-128G' } })),
  colours: {
    grey: { back: '#6f7276', bump: '#141416', metal: '#6a6c70', band: '#4f5155' }, blue: { back: '#b9d8ee', bump: '#141416', metal: '#9fc4de', band: '#88aeca' }, pink: { back: '#efc0ca', bump: '#141416', metal: '#e3a4b3', band: '#cd8f9e' },
    white: { back: '#f3f4f5', bump: '#141416', metal: '#dfe2e6', band: '#c6cace' }, red: { back: '#a8101e', bump: '#141416', metal: '#98101c', band: '#7a0d17' },
  },

  inside: {
    z: { plate: [-2.2, -1.95], top: 2.35 }, plateMaterial: 'phone_plate', tornCable: 'buttons_right',
    plateHoles: [[-0.5, 70.4, 9.4, 5], [-18.2, -57.3, 21, 8.4], [0, 58, 5, 2.4, 0.6]], ribs: [[-0.4, -50.1, 60, 0.9, 2.6]],
    coil: {
      x: -3, y: -11, r: 21, bracket: {
        z: 2.18, sheetZ: 2.76, paper: [2.3, 24.6, 37.8, 12.4, -8.7, 23.4], springs: [[-24, 26.6], [-20.6, 26.6]],
        plates: [[[-8.4, 31], [-3, 31], [-3, 26.4], [27.2, 26.4], [27.2, 22.4], [31.4, 22.4], [31.4, 26.2], [29.2, 27.4], [29.2, 40.6], [31.4, 42.6], [31.4, 46], [24.2, 46], [24.2, 47.2], [-3.6, 47.2], [-3.6, 44.6], [-8.4, 44.6]], [[-29.4, 22], [-6.8, 22], [-6.8, 25], [-17, 25.6], [-17, 31.2], [-28, 31.2], [-28, 27], [-29.4, 26.4]]],
        films: [[[-2, 26.4], [28.4, 26.4], [28.4, 40.2], [23.4, 42.4], [23.4, 46.5], [-3, 46.5], [-3, 43], [-4.8, 40.4], [-6.4, 31.4], [-3, 30.6]]],
        sheet: [[-29.4, -49.4], [-3.4, -49.4], [-3.4, -45.6], [17, -45.6], [23.8, -38], [23.8, 12], [21.2, 16], [21.2, 30.4], [-16.8, 30.4], [-16.8, 20.8], [-29.4, 20.8]],
      },
    },
    lid: { plain: true, films: [[8, 58, 44, 20, 2], [1, -8, 56, 78, 3], [0, -61.6, 56, 20, 2]], leads: [], hooks: [] },
    battery: { foil: true, outline: [[-28.8, -48.6], [31.2, -48.6], [31.2, 20.8], [-28.8, 20.8]], r: 2.4, z: [-1.93, 2.2], belly: [1, -12], bellyR: [18, 28], guard: [6, 20.2, 0, 34], tape: [] },
    cameras: [
      { name: 'main', x: -22.4, y: 52.9, w: 14.2, h: 13, z: [-2, 1.9], comb: 0, face: 'shield_can', lensR: 4.6 }, { name: 'ultrawide', x: -22.4, y: 64.5, w: 11, h: 9.6, z: [-1.9, 1.5], comb: 0, print: 'MCM-12U', lensR: 4 },
      { name: 'tele', x: -22.4, y: 39.9, w: 14.2, h: 12.8, z: [-2, 1.9], comb: 0, face: 'shield_can', lensR: 4.6 },
    ],
    cameraPlate: { z: 2.3, outline: [[-30.4, 32.6], [-14.9, 32.6], [-14.9, 60], [-16.7, 61], [-16.7, 67], [-18.6, 69.6], [-26.2, 69.6], [-28.2, 67], [-28.2, 64], [-31.2, 63.8], [-31.2, 60], [-30.4, 59.4]], field: [-22.6, 46.4, 14, 0.5] },
    cameraBars: [],
    frontCamera: { x: 0, y: 69, w: 10.2, h: 8.6, z: [-1.6], modules: [{ name: 'camera', x: 0, y: 70.5, w: 5.4, h: 5.4, z: 1.8 }, { name: 'sensor', x: -3.6, y: 66.4, w: 2.4, h: 2.2, z: 1, window: 1.6 }] },
    speakers: [
      { slot: 'earpiece', outline: [[-6, 48.6], [6, 48.6], [6, 63.4], [-6, 63.4]], z: [-1.55, 1.2], mouth: [0, 63.7, 6, 0.8], vent: [0, 56], contacts: [] },
      { // the whole lower cover: speaker box in the corner, printed aerials on the rest
        slot: 'loudspeaker', outline: [[-31.2, -72.8, 6.4], [31.2, -72.8, 6.4], [31.2, -51.4], [-1, -51.4], [-4.4, -52.4], [-17.6, -52.4], [-21.4, -51.2], [-29.6, -51.2], [-31.2, -53]], z: [1.65, 2.35], mouth: [-17.4, -73, 11, 1.2],
        window: [-22.6, -57.2, 9.6, 7.6], deep: [[-19, -67.4, 13, 9.6, -1.85]], contacts: [[2, -70.4], [22, -70.4]],
        aerials: { boxes: [[-16.6, -63.6, 14, 1], [22, -69.8, 10, 1.1], [0, -70.4, 14, 1.1]], rings: [[-0.8, -57.2], [10.4, -58.4], [11.6, -63.4], [24.8, -62]], polys: [
          [[-14, -55.6], [-3.2, -55.6], [-7.6, -61.8], [-7.6, -63], [2.2, -63], [2.2, -61.4], [-1.8, -61.4], [2.6, -55.4], [2.6, -53.8], [-14, -53.8]],
          [[6.8, -56.4], [12.6, -56.4], [16, -60], [22.6, -60], [26.2, -65], [29.4, -65], [29.4, -56.6], [26, -55.8], [26, -53.4], [6.8, -53.4]]] },
      },
    ],
    motor: { print: 'S50', x: 25.7, y: -60, r: 4.9, z: [-1.93, 1.2] },
    portFlex: {
      z: -0.6, mics: [], plates: [], tiny: [], sockets: [{ joint: 'port_low', x: 8.4, y: -55.2, n: 62, z: -0.2 }, { joint: 'antenna_low', x: 17.9, y: -56.7, n: 20, a: 90, z: -0.2 }],
      board: {
        seed: 58, z: [-0.2, -0.75], edge: 'pcb_blue', colour: 'blue', outline: [[-10.6, -71.6], [26.9, -71.6], [26.9, -66.2], [23, -65.8], [20.4, -63.2], [19.9, -60], [20.6, -57], [23, -54.6], [24.6, -53.9], [24.6, -52.2], [1.6, -52.2], [1.6, -58.7], [-4.4, -59], [-4.4, -61.4], [-7.6, -62.2], [-7.6, -66], [-10.6, -66.4]],
        holes: [[-6.9, -68.2, 0.75], [7.1, -68.2, 0.75], [15.2, -64.1, 0.75], [4.5, -59.6, 1.2]].map(([x, y, r]) => ({ x, y, r })),
        faces: { front: { density: 0.55, keep: [[-5, -72, 5.2, -64.6]], chips: [
          { id: 'tuner', x: 12.8, y: -60.4, w: 3.4, h: 3, t: 0.6, finish: 'shield_can', dot: false }, { id: 'mic', x: 14.4, y: -68, w: 2.6, h: 3.6, t: 1, finish: 'contact_gold', dot: false }, { id: 'gate', x: 18.4, y: -67.6, w: 2.2, h: 2.4, t: 0.5, print: 'PM946' },
          { id: 'switch', x: 22.6, y: -68.6, w: 2, h: 2, t: 0.5, print: 'PM616' }, { id: 'guard', x: 10.2, y: -67.6, w: 1.6, h: 2.2, t: 0.45, print: 'AMP537' },
        ], coils: [{ x: -0.9, y: -62.6, w: 1.2, h: 2 }, { x: 1, y: -62.6, w: 1.2, h: 2 }, { x: 9.2, y: -60.2, w: 1.3, h: 2 }] } },
      },
    },
    leads: [
      { slot: 'port_cable', w: 9, pts: [[14.7, 21.6, 2.05], [14.7, 19, F], [14.2, 8, F], [10, -20, F], [8.6, -36, F], [8.4, -47, F], [8.4, -49.6, 1.9]], marks: [[13.7, 11.4, 6, 6, F + 0.08, 'MAIN \u25b2'], [8.4, -42, 6, 6, F + 0.16, 'SUB \u25bc']] },
      { slot: 'antenna_cable', w: 3.6, pts: [[24, 21.6, 1.9], [24.2, 19, F], [26.6, 13, F], [27.8, 8, F], [27.8, -36, F], [26.4, -41, F], [19.6, -46, F], [18, -48, F], [17.9, -49.6, 1.7]], marks: [[27.8, 0, 2.4, 22, F + 0.05], [27.8, -24, 2.4, 16, F + 0.05]] },
    ],
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 8, to: 47, at: [14, 33, 44.6] }],
    fingers: [[-31.4, -10, 90], [-31.4, -30, 90], [-26, -71.6, 0]], antennas: [],
    cables: [
      { joint: 'screen', w: 10.5, pts: [[-13.1, -54.6, -2.3], [-13, -52.6, -1.6], [-13, -50.6, 0.6], [-13, -49.4, 1.7], [-12.9, -46.6, F], [-12.6, -36, F], [-11.4, -16, F], [-3, 2, F], [0.2, 12, F], [0.8, 19, F], [0.8, 21.8, 1.9]] },
      { joint: 'port', from: 'port_cable', w: 9, pts: [[14.7, 21.4, 2.06], [14.7, 23, 1.6]] }, { joint: 'port_low', from: 'port_cable', w: 9, pts: [[8.4, -49.8, 1.86], [8.4, -52, 1.2]] },
      { joint: 'antenna', from: 'antenna_cable', w: 3.4, pts: [[24, 21.4, 1.92], [24, 22.8, 1.6]] }, { joint: 'antenna_low', from: 'antenna_cable', w: 3.4, pts: [[17.9, -49.8, 1.66], [17.9, -52.6, 1]] },
      { joint: 'battery', w: 4, pts: [[-14.6, 18, 1.2], [-14.6, 21.6, 1.4], [-14.6, 24, 1.44]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-31.6, 28.6, 0], [-30.6, 29.6, 1], [-27.6, 30.2, 1.5]] },
      { joint: 'front_camera', w: 3, pts: [[-4.4, 68.4, 1.1], [-6, 67.4, 1.5]] }, { joint: 'earpiece', w: 2, pts: [[-5.4, 51, 0.9], [-8, 50.8, 1.4]] },
      { joint: 'camera_main', w: 6, pts: [[-21, 34.6, -1.3], [-20.4, 31.6, -1.28]] }, { joint: 'camera_wide', w: 2.4, pts: [[-17, 65.6, -1.2], [-13, 65.8, -1.24]] },
    ],
    covers: [{
      slot: 'board_cover', under: 'coil', z: 1.86, t: 0.45, material: 'port_insert', print: 'UMF20', label: [-11.3, 53, 4.2, 4.2],
      outline: [[-14.2, 40.6], [-10.4, 40.6], [-10.4, 46], [-9, 47.8], [31, 47.8], [31.6, 49.4], [31.6, 72.9, 6.4], [-25.8, 72.9, 1], [-25.8, 70.2], [-16.4, 70.2], [-15.8, 68.6], [-11.4, 68.2], [-11.4, 60], [-14.2, 59.6]],
      aerials: {
        boxes: [[10.4, 60.4, 1, 10.4], [22.7, 57.8, 15.8, 0.9], [21, 54.8, 12.4, 0.9], [15.2, 56.3, 0.9, 3.4], [26.8, 57.4, 0.9, 5.8], [26, 60, 9.4, 0.9], [22, 51.6, 13.4, 0.9], [23.6, 67.4, 0.9, 3.4], [25.2, 69, 4, 0.9]], rings: [[10.4, 70], [10.4, 65.4], [11.6, 55.8], [27.8, 54.2], [27.2, 66.6]],
        polys: [[[-2.2, 51.8], [2.4, 51.8], [3.6, 53], [3.6, 55.3], [10.2, 55.3], [10.2, 56.3], [4.6, 56.3], [4.6, 62.6], [6.6, 64.8], [10.2, 64.8], [10.2, 65.8], [5.6, 65.8], [2.9, 61.4], [2.9, 59.6], [-2.2, 56.6]]],
      },
    }],
    screws: [
      ...screws('coil', 'coil', COIL, 4, 2.33, { post: false }), ...screws('cover', 'board_cover', UPPER, 4, 2.31, { under: 0.45 }), ...screws('loudspeaker', 'loudspeaker', LOWER, 4, 2.33, { under: 0.7 }),
      { id: 'board', part: 'board', x: -29.6, y: 62, mm: 4, z: 2.3, under: 0.45, drive: PH }, { id: 'board', part: 'board', x: -11.2, y: 44.4, mm: 2.6, z: top, drive: PH, post: false }, ...screws('port', 'port', [[-6.9, -68.2], [7.1, -68.2], [15.2, -64.1]], 3.4, -0.2, { post: false, mm: 1.7 }),
    ],
    screen: { z: 2.5, foil: 'phone_copper', sheet: [[-29, -50], [29, -50], [29, 64], [-29, 64]], driver: { x: 18.2, y: -57.3, w: 20, h: 7.8 }, driverChips: [[-6, 0, 6.6, 6.6], [7, -1, 3.2, 2.2]], hooks: [], pads: [[31, 12], [31, -8], [-31, -14], [-31, 20]], sensor: { x: -8, y: 70 } },
    // glued-in layers come out in their own order here: coil plate, lower cover, long cables, battery; the cameras leave the phone on the board
    order: {
      parts: {
        coil: { under: ['back_glass'] }, loudspeaker: { under: open }, port_cable: { under: low, bond: ['tape', 1] }, antenna_cable: { under: low, bond: ['tape', 1] }, battery: { under: [...low, 'port_cable', 'antenna_cable'], bond: ['tape', 4] },
        board: { under: deep }, rear_camera: { on: 'board', under: ['board'] }, front_camera: { under: ['board'] }, earpiece: { under: ['board'], bond: ['tape', 1] }, vibration_motor: { under: low, bond: ['tape', 1] }, port: { under: [...low, 'port_cable', 'antenna_cable'] }, buttons_right: { under: open, bond: ['tape', 1] },
        ram: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] }, storage: { on: 'board', under: ['board', 'board_shield'], bond: ['solder', 1] },
      },
      joints: { screen: open, battery: open, port: open, antenna: open, port_low: low, antenna_low: low, buttons_right: open, front_camera: deep, earpiece: deep, camera_main: ['board'], camera_wide: ['board'] },
    },
    simReader: { x: 18, y: 60.4, w: 24.4, h: 16.2, a: 90, low: true, cards: 2 },
  },

  board: {
    seed: 57, z: [top, -0.15], edge: 'pcb_blue', colour: 'blue',
    outline: [[-25.4, 21.6], [31.5, 21.6], [31.5, 58.9], [28.4, 59.2], [28.4, 62.8], [31.5, 63], [31.5, 73, 6.2], [6.8, 73], [6.8, 63.4], [9.4, 63.2], [9.4, 59.4], [6.8, 59.2], [6.8, 47.8], [-6.8, 47.8], [-6.8, 73], [-16.2, 73], [-16.2, 60.6], [-14.2, 60], [-14.2, 32], [-25.4, 32]],
    holes: [[-6.5, 42.7, 0.75], [29.7, 44.3, 0.75], [-8.7, 23.4, 0.75], [29.7, 24.2, 0.75], [-9.2, 57, 1.2], [-11.2, 44.4, 0.75]].map(([x, y, r]) => ({ x, y, r })),
    sockets: [
      { joint: 'screen', x: 0.8, y: 24.4, n: 62 }, { joint: 'port', x: 14.7, y: 24.4, n: 62 }, { joint: 'antenna', x: 24, y: 25.4, n: 20, a: 90 }, { joint: 'battery', x: -14.6, y: 26.2, n: 8, W: 3, pitch: 0.5 }, { joint: 'buttons_right', x: -23, y: 30, n: 8 },
      { joint: 'front_camera', x: -8.4, y: 66, n: 26, a: 90 }, { joint: 'earpiece', x: -10.6, y: 50.6, n: 10 }, { joint: 'camera_main', side: 'under', x: -19.6, y: 27.6, n: 34 }, { joint: 'camera_wide', side: 'under', x: -10.4, y: 65.8, n: 20, a: 90 },
    ],
    faces: {
      front: {
        density: 0.9,
        chips: [
          { id: 'processor', x: 6.2, y: 38.6, w: 14, h: 13.6, t: 0.5, print: 'QUORK SD65G' }, { id: 'ram', slot: 'ram', x: 6.2, y: 38.6, w: 13.4, h: 12.8, t: 0.6, lift: 0.5 }, { id: 'storage', slot: 'storage', x: 18.6, y: 37.4, w: 8.4, h: 10.8, t: 0.95 },
          { id: 'power', slot: 'power_chip', x: -5.1, y: 35.8, w: 4.6, h: 4.8, t: 0.6, print: 'SPM981 A2' }, { id: 'charge', slot: 'charge_chip', x: -7.4, y: 29.2, w: 3.8, h: 4, t: 0.6, print: 'SCP77 2003' },
          { id: 'lamp', x: -14, y: 64.5, w: 3, h: 3.4, t: 1.5, finish: 'flash_lens', balls: false, dot: false }, { id: 'crystal', x: -12.6, y: 71, w: 2.6, h: 2, t: 0.8, finish: 'shield_can', dot: false }, { id: 'sound', x: -11.6, y: 37.4, w: 3, h: 4.4, t: 0.55, print: 'AMP537' },
          { id: 'transceiver', x: 23.6, y: 55.8, w: 7, h: 8.4, t: 0.65, print: 'TRX735' }, { id: 'front_end1', x: 13.2, y: 66.8, w: 3.4, h: 4.6, t: 0.6, print: 'FEM8245' }, { id: 'front_end2', x: 20.4, y: 66.6, w: 3.2, h: 4.4, t: 0.6, print: 'FEM5844' }, { id: 'aerial1', x: 11.2, y: 70.8, w: 1.8, h: 1.8, t: 0.6, finish: 'contact_gold', dot: false }, { id: 'aerial2', x: 24.4, y: 70, w: 1.8, h: 1.8, t: 0.6, finish: 'contact_gold', dot: false },
          { id: 'motion', x: 28.2, y: 35.4, w: 2.4, h: 3, t: 0.6, print: '6AXIS' }, { id: 'nfc', x: 28.3, y: 30.4, w: 2.8, h: 2.8, t: 0.55, print: 'NFC210' }, { id: 'display_power', x: -21.6, y: 24.8, w: 3, h: 3, t: 0.5, print: 'PM946' },
        ],
        coils: [{ x: -11.6, y: 32.6, w: 1.4, h: 2 }, { x: -9.9, y: 34, w: 1.4, h: 2 }, ...[-4.6, -3.2].map((x) => ({ x, y: 29.4, w: 1.1, h: 2.2 })), { x: 9.6, y: 55.2, w: 1.4, h: 2 }],
        cans: [{ id: 'shield', slot: 'board_shield', x: 11, y: 38.2, w: 27, h: 18, t: 1.4, pits: [[-9.8, 6.2], [-9.4, -0.8], [-6.2, 0.2], [-0.4, -2.6], [0.4, -4.4], [-4.2, -7], [-2, -7.8], [10, 6.4]], outline: [[-12.6, -9.4], [9.4, -9.4], [9.4, -8.6], [13.4, -8.6], [13.4, 6.4], [13, 7.4], [13, 9], [-12.6, 9]] }, { id: 'radio', x: 15.6, y: 55, w: 5.6, h: 11, t: 1.1 }, { id: 'radio2', x: 23, y: 49.6, w: 8, h: 2.4, t: 1 }],
      },
      inner: {
        density: 0.85, keep: [[9.6, 47.8, 26.4, 73]],
        chips: [
          { id: 'modem', x: 2, y: 37.4, w: 11.6, h: 11, t: 0.6, print: 'QUORK SD60M' }, { id: 'radio_power', x: 13, y: 40.4, w: 5, h: 5, t: 0.6, print: 'PMX65Q' }, { id: 'transceiver', x: 20, y: 36, w: 5, h: 4.6, t: 0.6, print: 'TRX546' }, { id: 'codec', x: 13, y: 33.6, w: 4.4, h: 4.2, t: 0.6, print: 'DSP843' },
          { id: 'wifi', x: -10.6, y: 35.4, w: 5, h: 5, t: 0.6, print: 'MGW1232' }, { id: 'wireless', x: -3, y: 24.8, w: 4.4, h: 3.6, t: 0.6, print: 'WPR5936' }, { id: 'secure', x: 28.4, y: 50.4, w: 2.8, h: 3, t: 0.55, print: 'STC1A3' }, { id: 'front_end', x: 20, y: 25, w: 5, h: 3.6, t: 0.6, print: 'FEM8245' },
        ],
        coils: [{ x: 5.4, y: 25, w: 1.7, h: 1.9 }, { x: 7.8, y: 25, w: 1.7, h: 1.9 }], cans: [{ id: 'modem', x: 10.4, y: 37.2, w: 31, h: 15.4, t: 1.1 }],
      },
    },
    wet: 'port', wetSpots: [[14.7, 27.2, 9, 1.4], [-19, 25.6, 3, 4], [27.4, 32.8, 2.6, 1.6]], short: { side: 'front', x: 26.6, y: 44 }, scrape: [-12, 40.6, 80, 4],
  },
};
