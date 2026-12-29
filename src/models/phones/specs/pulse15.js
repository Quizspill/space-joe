// Mango Pulse 15 (names.companies.mango.devices.pulse15). Every size of the model: read by shell.js, insides.js and the painted textures.
// Millimetres, phone space seen from the front (+x right, +y top, +z screen side). Camera housing coordinates are seen from behind.
const cover = 1.35, SCREWS = [ // six three-point screws hold the board cover: four long, two short
  [-29.6, 29.5, 1.6], [-16.5, 23.1, 1.3], [-9.3, 5.4, 1.6], [-30.2, -3.5, 1.3], [-30.1, -28.6, 1.6], [-9.3, -20, 1.6],
];
const BOARD_SCREWS = [[-29.3, 39.4], [-9.4, -11.6]];
const PH = 'PH000';

export const spec = {
  id: 'pulse15',
  size: { w: 71.5, h: 147, d: 8.3 }, corner: { r: 10.5, ramp: 0.35 }, glassIn: 3.35,
  frame: { flat: 3.1, lip: 3.6, inset: 0.5, seat: 0.77, shelf: 2.95, wall: 2.5, material: 'phone_frame' },
  front: { active: 2.25, cut: { w: 9, h: 3.5, y: 67.6, lens: 2.65, sensor: -2.1 }, earpiece: { kind: 'edge', w: 9 } },
  back: { material: 'phone_pulse15_back' },
  camera: {
    w: 63.5, h: 27.5, r: 8, y: 55.25, high: 1.7, material: 'phone_bump_glass',
    lenses: [{ name: 'main', x: -20.5, r: 8 }, { name: 'ultrawide', x: -2.5, r: 8 }, { name: 'tele', x: 12.6, r: 6 }],
    extras: { flash: { x: 23.4, y: 5, r: 2.6 }, sensor: { x: 23.4, y: -5.2, r: 2.1 }, mic: { x: 23.4, y: 0.1, r: 0.35 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [-6.9, 6.9], screwMm: 4,
    buttons: [
      { name: 'button_volume_up', side: 'right', y: 39, len: 10.5, w: 2.9 }, { name: 'button_volume_down', side: 'right', y: 26.5, len: 10.5, w: 2.9 },
      { name: 'button_power', side: 'right', y: 8, len: 16, w: 2.9 }, { name: 'button_action', side: 'left', y: 37, len: 6.6, w: 2.9 },
    ],
    sim: { side: 'left', y: 14, len: 14.8, w: 2.5, z: 0, lift: 0.85, deep: 15.2 }, port: { w: 9.04, h: 3.26, deep: 6.9 },
    meshes: [
      { name: 'speaker_mesh_bottom', side: 'bottom', r: 0.62, x: [10.6, 12.5, 14.4, 16.3, 18.2, 20.1] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.62, x: [-10.6, -12.5, -14.4, -16.3] },
      { name: 'mic_mesh_top', side: 'top', r: 0.4, x: [9] },
    ],
    bands: { top: [-19.6], left: [-57, 57], bottom: [-19.6], right: [-57, 57] },
  },
  screenMaterial: 'phone_pulse15_screen', batteryMaterial: 'phone_pulse15_battery', boardMaterial: 'phone_pulse15_board',
  variants: [
    { id: 'gb128', gb: 128, storage: { print: 'STASHA NV-128G' } }, { id: 'gb256', gb: 256, storage: { print: 'STASHA NV-256G' } },
    { id: 'gb512', gb: 512, storage: { print: 'RIMECO NV-512G' } }, { id: 'gb1024', gb: 1024, storage: { print: 'STASHA NV-1T' } },
  ].map((v) => ({ ...v, ram: { gb: 8, print: 'RIMECO LP5X 8GB' } })),
  // tints that multiply the light base materials
  colours: {
    blue: { back: '#576980', bump: '#465569', metal: '#a2a4aa', band: '#65696f' },
    black: { back: '#303133', bump: '#222324', metal: '#656567', band: '#353536' },
    white: { back: '#e7e6e1', bump: '#d4d3ce', metal: '#efedea', band: '#cecdc8' },
    sand: { back: '#ada190', bump: '#95897a', metal: '#cbbfad', band: '#a29789' },
  },

  inside: {
    z: { plate: [-3, -2.6], top: 2.4 }, coil: { x: 0, y: -3, r: 21 }, magnets: { r: 23.6, n: 36, w: 3 },
    battery: {
      outline: [[-31, -47], [30.4, -47], [30.4, 42], [-3.4, 42], [-3.4, -35.5], [-31, -35.5]], r: 2.2, z: [-2.45, 2.15], belly: [13, -2], bellyR: [13, 34],
      strips: [[1.5, -8, 7, 70, 1.5, -47, -90], [23, -8, 7, 70, 23, -47, -90], [12, 4, 7, 70, 12, 42, 90]], guard: [-5.2, -18, 90, 26],
      tape: [[13.5, 40.6, 30, 2.4], [13.5, -45.6, 32, 2.4]],
    },
    cameras: [
      { name: 'main', x: 20.5, y: 55.25, w: 19, h: 19, z: [-2.55, 1.9], comb: 14, print: 'MCM-48W', lensR: 6.6 }, { name: 'ultrawide', x: 2.5, y: 55.25, w: 15.4, h: 15.5, z: [-2.55, 1.2], comb: 11, print: 'MCM-12U', lensR: 6.6 },
      { name: 'tele', x: -12.6, y: 55.25, w: 12.6, h: 15, z: [-2.55, 1.2], comb: 9, print: 'MCM-12T', lensR: 4.6 },
    ],
    cameraBars: [[9.3, 45.2, 44.6, 1.6], [20.5, 65.6, 4, 2.4]],
    frontCamera: { x: 0, y: 67.2, w: 13, h: 5.6, z: [-2.45], modules: [{ name: 'camera', x: 2.65, y: 67.6, w: 4.4, h: 4.4, z: 1.75 }, { name: 'sensor', x: -2.1, y: 67.6, w: 4.6, h: 4, z: 1.95, window: 3 }] },
    speakers: [
      { slot: 'earpiece', outline: [[-26.4, 64.9], [-7, 64.9], [-7, 70.4], [-24.6, 70.4]], z: [-2.45, 1.6], mouth: [-10, 70.4, 5, 0.9], vent: [-18, 67.7], contacts: [] },
      { slot: 'loudspeaker', print: 'MSP-15', label: [17.6, -62.6, 10, 5], outline: [[8, -70.3], [26, -70.3, 3], [32, -64, 3], [32, -49.6], [8, -49.6]], z: [-2, 1.6], mouth: [15.4, -70.4, 11, 1.1], vent: [22, -56], contacts: [[9.6, -66.5], [9.6, -64.6]] },
    ],
    motor: { print: 'MVB-15', x: -18, y: -56, w: 22, h: 11, z: [-2.45, 1.6] },
    flash: { x: -23.4, y: 55.25, w: 6.6, h: 11 }, simReader: { x: -23.9, y: 14, w: 16.6, h: 14.4 },
    portFlex: {
      z: -2.55, outline: [[-20, -69.5], [11.5, -69.5], [11.5, -63.4], [6, -63.4], [6, -49.4], [-6, -49.4], [-6, -62.4], [-20, -62.4]],
      plates: [[0, -65.4, 10.4, 4.4], [-14.4, -66, 9, 5]], mics: [[-13.5, -66.2]],
      tiny: [[3.6, -56, 90], [4.4, -56, 90], [3.6, -54, 90], [4.4, -54, 90], [2.6, -59.6, 0], [3.8, -59.6, 0], [4.9, -59.6, 0], [-8.6, -63.6, 0]], sockets: [{ joint: 'vibration_motor', x: -2.2, y: -56, a: 90, n: 8, z: -2.39 }],
    },
    buttonStrips: [{ slot: 'buttons_right', side: 'right', from: 2, to: 44, at: [8, 26.5, 39] }, { slot: 'buttons_left', side: 'left', from: 25, to: 41, at: [37] }],
    fingers: [[32.45, 32.8, 90], [32.45, 17.5, 90], [32.45, -8, 90], [32.45, -28, 90], [32.45, -42, 90], [14, 70.1, 0], [-24, -70.1, 0]],
    pads: [[29, 68, 0], [-30, 46, 90]], antennas: [[-30, 54, 4.2, 11, 0.4], [26, 68.2, 6, 3.4, 0.8], [-26.3, -66, 8, 4.8, 0.2]],
    ribs: [[-20, -33.8, 20, 0.7, 1.4], [10, -48.4, 8, 0.6, 1.2]],
    // cables: points from the part to just before the socket; they end on the plug by themselves
    cables: [
      { joint: 'screen', w: 5, pts: [[-4, -10, 2.34], [-14, -10, 2.1], [-19.6, -10, 1.72], [-23.6, -10, 1.05]] },
      { joint: 'light_sensor', w: 2, pts: [[-28.5, 63, 2.4], [-28.6, 52, 2.1], [-27.2, 44.4, 1.55]] },
      { joint: 'battery', w: 3, pts: [[-4.6, -26, 1.02], [-7, -26.6, 1.0]] },
      { joint: 'port', w: 6, pts: [[0, -58, -2.25], [0, -53, -1.7], [-0.1, -50, 1.4], [-0.5, -47.8, 2.3], [-1.6, -45.4, 2.32], [-6, -41.4, 2.31], [-13.4, -38.2, 2.31], [-17.4, -34.2, 1.9], [-18, -31.4, 1.0]] },
      { joint: 'front_camera', w: 3, pts: [[-4.4, 65, 1.2], [-5.7, 58, 1.34], [-5.8, 48, 1.34], [-9, 43.6, 1.3]] },
      { joint: 'earpiece', w: 2.2, pts: [[-20.4, 65.6, 0.6], [-20.4, 60, 0.9], [-20.4, 49, 1.0], [-20.6, 43.6, 1.05]] },
      { joint: 'camera_tele', w: 3.4, pts: [[-14.6, 48.3, 0.2], [-15.2, 44.4, 0.45], [-16, 41.8, 0.8]] },
      { joint: 'camera_main', w: 3.2, pts: [[14, 46.2, 0.2], [7, 43.7, 0.2], [-3, 42.9, 0.5], [-5.4, 39, 0.9], [-6, 34.4, 1.0]] },
      { joint: 'camera_wide', w: 2.6, pts: [[1, 48, -0.8], [-1.4, 44.2, -0.7], [-4.8, 40, -0.5], [-5.4, 31, 0.2], [-6, 26.8, 0.8]] },
      { joint: 'buttons_right', w: 1.8, pts: [[32.7, 41.5, 0.5], [31, 43.4, 0.95], [18, 43.6, 1.3], [-2.6, 43.4, 1.32], [-5, 37, 1.34], [-5.4, 23, 1.25]] },
      { joint: 'buttons_left', w: 1.5, pts: [[-32.95, 28, 0.1], [-32.4, 26.2, 0.55]] },
      { joint: 'coil', w: 2, pts: [[-5.4, 2, -2.57], [-5.4, 7, -1.5], [-6, 11.4, 0.2]] },
      { joint: 'vibration_motor', w: 2.4, pts: [[-7.8, -56, -1.5], [-5.4, -56, -1.45]] },
    ],
    covers: [{
      slot: 'board_cover', z: cover, outline: [[-31.9, -30.4], [-7.5, -30.4], [-7.5, 41], [-31, 41], [-31, 22.1], [-14.9, 22.1], [-14.9, 6.2], [-31.9, 6.2], [-31.9, -5.3], [-19, -5.3], [-19, -15], [-31.9, -15]],
      ridges: [[-20.5, 31, 13, 9], [-14, -9, 7, 8], [-22, -21.5, 11, 8]], foam: [[-16.3, 38.7, 5, 1.6], [-18, -28.4, 6, 2], [-10.2, -26.6, 2, 3]],
    }],
    screws: [
      ...SCREWS.map(([x, y, mm]) => ({ id: 'cover', part: 'board_cover', x, y, mm, z: cover + 0.15, under: 0.15, drive: 'TRI0' })),
      ...BOARD_SCREWS.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.6, z: 0, post: false, drive: PH, headR: 0.95 })),
      ...[[31.5, 46.2, 3.2], [20.5, 67.4, 3.6], [-12.6, 45.6, 2.8]].map(([x, y, mm]) => ({ id: 'rear_camera', part: 'rear_camera', x, y, mm, z: 0.8, under: 0.25, drive: PH })),
      ...[[-27.1, 66.3, 2], [-23.8, 64, 2]].map(([x, y, mm]) => ({ id: 'earpiece', part: 'earpiece', x, y, mm, z: 0.8, drive: PH })),
      ...[[10, -49, 2], [28.6, -49, 2.7], [30.4, -66.2, 2], [7.4, -60, 2]].map(([x, y, mm]) => ({ id: 'loudspeaker', part: 'loudspeaker', x, y, mm, z: 1.1, drive: PH })),
      ...[[-30.2, -53, 2], [-22, -49.4, 2]].map(([x, y, mm]) => ({ id: 'vibration_motor', part: 'vibration_motor', x, y, mm, z: 0.9, drive: PH })),
      ...[[-8.4, -67, 1], [0, -61.6, 1]].map(([x, y, mm]) => ({ id: 'port', part: 'port', x, y, mm, z: -1.95, drive: PH, post: false })),
    ],
    screen: {
      z: 2.45, sheet: [[-27, -62], [28, -62], [28, 57], [-27, 57]], driver: { x: 12, y: -20, w: 34, h: 14 }, driverChips: [[0, -2.5, 12, 2.2], [-12, -2, 4, 3.4], [11, -2.3, 3, 3]],
      hooks: [[32.4, 1, 0], [32.4, -18, 0], [9.5, 70.2, 90], [-29.5, 60, 135]], pads: [[31, 32.8], [31, 17.5], [31, -8], [31, -28], [31, -42], [14, 68.8], [-24, -68.8]], sensor: { x: -28.4, y: 64.2 },
    },
  },

  board: {
    seed: 15, z: [0, -0.45], stack: { z: [-1.95, -2.3] },
    outline: [[-32.2, -32], [-7.2, -32], [-7.2, 41.5], [-32.2, 41.5], [-32.2, -16.6], [-30.4, -16.6], [-30.4, -24.4], [-32.2, -24.4]],
    holes: [...SCREWS.map(([x, y]) => ({ x, y, r: 1.2 })), ...BOARD_SCREWS.map(([x, y]) => ({ x, y, r: 0.75 }))],
    sockets: [
      { joint: 'front_camera', x: -10.4, y: 38.7, n: 24 }, { joint: 'camera_tele', x: -16.3, y: 38.7, n: 20 }, { joint: 'earpiece', x: -20.8, y: 38.7, n: 10 }, { joint: 'light_sensor', x: -25.4, y: 38.7, n: 10 },
      { joint: 'camera_main', x: -9.5, y: 33.2, n: 24, a: 90 }, { joint: 'camera_wide', x: -9.5, y: 26.4, n: 24, a: 90 }, { joint: 'buttons_right', x: -9.5, y: 19.4, n: 10, a: 90 }, { joint: 'coil', x: -9.5, y: 12.4, n: 8, a: 90 },
      { joint: 'buttons_left', x: -29.4, y: 25, n: 8, a: 90 }, { joint: 'screen', x: -28, y: -10, n: 30, a: 90 }, { joint: 'battery', x: -10.4, y: -27, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'port', x: -18, y: -28.6, n: 32 },
    ],
    faces: {
      front: {
        density: 0.92, keep: [[-32.2, 6.7, -15.5, 21.3]],
        chips: [
          { id: 'storage', slot: 'storage', x: -20.6, y: 31, w: 12.4, h: 11.2, t: 0.95 }, { id: 'charge', slot: 'charge_chip', x: -21.6, y: 1.5, w: 5, h: 4.6, t: 0.65, print: 'CHG2017' },
          { id: 'amp', x: -13.7, y: 1.2, w: 3.2, h: 3.2, t: 0.6, print: 'AMP537' }, { id: 'nfc', x: -28, y: 1.6, w: 3.4, h: 3.4, t: 0.6, print: 'NFC210' }, { id: 'display_power', x: -21.8, y: -7.6, w: 3.8, h: 3.4, t: 0.55, print: 'PM946' },
          { id: 'sensor_power', x: -14.6, y: -7, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' }, { id: 'motion', x: -14.4, y: -13.4, w: 2.6, h: 3, t: 0.6, print: '6AXIS' }, { id: 'secure', x: -20.6, y: -13, w: 3.2, h: 2.8, t: 0.55, print: 'STC1A3' },
          { id: 'sound', x: -14.2, y: -20.2, w: 4.6, h: 4.8, t: 0.65, print: 'DSP843' }, { id: 'buck', x: -13.3, y: 17, w: 3.4, h: 4, t: 0.55, print: 'PM616' }, { id: 'wireless', x: -13.3, y: 10.6, w: 3.4, h: 4.6, t: 0.6, print: 'WPR5936' },
        ],
        coils: [{ x: -17.5, y: 4.4, w: 1.7, h: 1.9 }, { x: -17.5, y: 2, w: 1.7, h: 1.9 }, { x: -17.5, y: -0.4, w: 1.7, h: 1.9 }, { x: -24.9, y: -7.6, w: 1.6, h: 1.5 }],
        cans: [{ id: 'radio', x: -23.4, y: -21.6, w: 9, h: 7, t: 1.1 }],
      },
      inner: {
        density: 0.92,
        chips: [
          { id: 'processor', x: -18.5, y: -7, w: 13.4, h: 13, t: 0.55, print: 'PIT-17' }, { id: 'ram', slot: 'ram', x: -18.5, y: -7, w: 12.4, h: 12.2, t: 0.62, lift: 0.56 },
          { id: 'power', slot: 'power_chip', x: -19.6, y: 9.6, w: 7, h: 7, t: 0.65, print: 'MGP109A' }, { id: 'power2', x: -20.4, y: 21.6, w: 4.6, h: 4.4, t: 0.6, print: 'MGS739' }, { id: 'boot', x: -12.2, y: 18.6, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' },
          { id: 'front_end', x: -21, y: 31.4, w: 4.2, h: 3.6, t: 0.6, print: 'PM946' }, { id: 'codec', x: -20, y: -21.6, w: 4.4, h: 4.2, t: 0.6, print: 'AMP537' },
        ],
        coils: [...[4.6, 7.1, 9.6, 12.1, 14.6].flatMap((y) => [{ x: -25.2, y, w: 2, h: 1.6, t: 0.72 }, { x: -14, y, w: 2, h: 1.6, t: 0.72 }]), ...[-24.4, -21.6, -18.8].map((x) => ({ x, y: 16.2, w: 2, h: 1.6, t: 0.72 })), ...[-25.4, -14.8].map((x) => ({ x, y: -22, w: 2, h: 1.6, t: 0.72 }))],
      },
      radio: {
        density: 0.92, keep: [[-25.4, -13.7, -11.6, -0.3]],
        chips: [
          { id: 'modem', x: -19.6, y: 9.6, w: 9.6, h: 9.6, t: 0.62, print: 'QUORK SD70M' }, { id: 'radio_power', x: -22, y: 21.4, w: 5, h: 5, t: 0.6, print: 'PMX65Q' }, { id: 'transceiver', x: -20.4, y: 31.6, w: 6, h: 5.4, t: 0.6, print: 'TRX735' },
          { id: 'transceiver2', x: -12.6, y: 30.8, w: 4.6, h: 4.6, t: 0.6, print: 'TRX546' }, { id: 'front_end1', x: -26.6, y: 33, w: 4, h: 5, t: 0.6, print: 'FEM8245' }, { id: 'front_end2', x: -27.4, y: 10, w: 4, h: 5, t: 0.6, print: 'FEM5844' },
          { id: 'locator', x: -13.8, y: -27.2, w: 4.4, h: 4, t: 0.6, print: 'MGU298' }, { id: 'front_end3', x: -23.6, y: -27.4, w: 5, h: 4, t: 0.6, print: 'FEM8245' }, { id: 'front_end4', x: -11.4, y: 9.6, w: 3.4, h: 5, t: 0.6, print: 'FEM5844' },
        ],
        cans: [{ id: 'wifi', x: -19.4, y: -20, w: 11, h: 7, t: 0.7, print: 'MGW1232' }],
      },
    },
    wet: 'port', wetSpots: [[-18, -25.6, 9, 2], [-12, -15.6, 5, 2.4], [-24, -1.6, 6, 1.5]], short: { side: 'front', x: -11.6, y: -3.4 }, scrape: [-17.8, -4.6, 24, 6],
  },
};
