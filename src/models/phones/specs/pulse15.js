// Mango Pulse 15 (names.companies.mango.devices.pulse15): the base model of its year. Opens from the back.
// Shell numbers: seen from the front (+x right, +y top). Everything under `inside` and `board`: seen from BEHIND, +z towards the back glass, because that
// is how you look into it; only screen and frontCamera stay in the front view. Millimetres.
const PH = 'PH000', cover = 2.1, top = 0.95;
const COVERS = [[29.6, 45.2, 1.3, 'board_cover'], [13.2, 37.4, 1.3, 'board_cover'], [29.8, 21.8, 0.9, 'middle_cover'], [30.2, -17.5, 1.3, 'lower_cover'], [16.6, -19.5, 1.3, 'lower_cover']];
const BOARD_SCREWS = [[3.4, 45.2], [30.5, 36.6], [30.4, 4.6], [16.3, -27.4], [30.4, -27.4]];

export const spec = {
  id: 'pulse15', opens: 'back',
  size: { w: 71.6, h: 147.6, d: 7.8 }, corner: { r: 10.5, ramp: 0.35 }, glassIn: 3.1,
  frame: { flat: 2.85, lip: 3.35, inset: 0.5, seat: 0.77, shelf: 2.7, wall: 2.5, material: 'phone_frame' },
  front: { active: 3.25, cut: { w: 20.4, h: 6, y: 66.6, lens: 6.8, sensor: -3.6, r: 1.6 }, earpiece: { kind: 'edge', w: 9 } },
  back: { material: 'phone_pulse15_back' },
  camera: { // square island in the top corner: two lenses on a diagonal, lamp and microphone in the free corners
    x: -16.4, y: 55.2, w: 32, h: 33, r: 10, high: 1.6, material: 'phone_bump_glass',
    lenses: [{ name: 'main', x: -9.7, y: -6.9, r: 7 }, { name: 'ultrawide', x: -22.7, y: 6.2, r: 7 }],
    extras: { flash: { x: -7.6, y: 6.6, r: 2.4 }, mic: { x: -24.8, y: -7.6, r: 0.75 } },
  },
  sides: {
    buttonMaterial: 'phone_button', screws: [-6.9, 6.9], screwMm: 7.7,
    buttons: [
      { name: 'button_silent', kind: 'switch', side: 'left', y: 43, len: 6, w: 2.9 }, { name: 'button_volume_up', side: 'left', y: 27.2, len: 11, w: 2.9 },
      { name: 'button_volume_down', side: 'left', y: 12.4, len: 11, w: 2.9 }, { name: 'button_power', side: 'right', y: 21, len: 18, w: 2.9 },
    ],
    sim: { side: 'left', y: -36.6, len: 14.8, w: 2.5, z: -0.8, lift: -0.85, deep: 15.2 }, port: { w: 9.04, h: 3.26, deep: 6.9 },
    meshes: [
      { name: 'speaker_mesh_bottom', side: 'bottom', r: 0.62, x: [10.8, 13, 15.2, 17.4, 19.6] }, { name: 'mic_mesh_bottom', side: 'bottom', r: 0.62, x: [-10.8, -13, -15.2] },
      { name: 'mic_mesh_top', side: 'top', r: 0.4, x: [9] },
    ],
    bands: { top: [-19.6], left: [-57, 57], bottom: [-19.6], right: [-57, 57] },
  },
  screenMaterial: 'phone_pulse15_screen', batteryMaterial: 'phone_pulse15_battery', boardMaterial: 'phone_pulse15_board',
  variants: [
    { id: 'gb128', gb: 128, storage: { print: 'STASHA NV-128G' } }, { id: 'gb256', gb: 256, storage: { print: 'STASHA NV-256G' } }, { id: 'gb512', gb: 512, storage: { print: 'RIMECO NV-512G' } },
  ].map((v) => ({ ...v, ram: { gb: 6, print: 'RIMECO LP5 6GB' } })),
  colours: {
    pink: { back: '#efc6cb', bump: '#e6b0b7', metal: '#eec0c6', band: '#e3adb4' },
    yellow: { back: '#efe6bd', bump: '#e6d99c', metal: '#ece0ae', band: '#ddcf97' },
    green: { back: '#d3dfc8', bump: '#c0d0b2', metal: '#cbd9be', band: '#b5c6a6' },
    blue: { back: '#d2dde4', bump: '#bccbd5', metal: '#c8d5de', band: '#b1c1cc' },
    black: { back: '#3b3e41', bump: '#2a2d30', metal: '#4a4d51', band: '#303336' },
  },

  inside: {
    z: { plate: [-2.1, -1.8], top: 2.35 }, plateMaterial: 'phone_plate',
    plateHoles: [[20.6, 8, 6.4, 9.4], [25, 42.2, 7.4, 5], [0, 66.4, 23, 6.6], [-20, 0, 3, 1.4, 0.6], [-20, -20, 3, 1.4, 0.6]], // plug windows, front camera, two tape slots
    coil: { x: 0, y: -3, r: 21 }, magnets: { r: 23.6, n: 36, w: 3 },
    lid: {
      films: [[-20, 31.5, 15, 11], [-1, 32, 9, 15], [0, -42, 52, 20, 2], [14, -60, 26, 12], [-16, -60, 20, 12]], leads: [{ w: 3.4, pts: [[-7.6, 58, 2.72], [6, 51, 2.72], [10, 38, 2.72], [12, 24, 2.72], [13, 15, 2.6]] }],
      hooks: [[32.3, 40, 0], [32.3, 8, 0], [32.3, -22, 0], [-32.3, 4, 180], [-32.3, -36, 180]],
    },
    battery: {
      outline: [[-31, -52], [14, -52], [14, 34], [-31, 34]], r: 2.2, z: [-1.65, 2.3], belly: [-8.5, -9], bellyR: [15, 30],
      strips: [[-19.8, -8, 10, 78, -19.8, 34, 90], [2.8, -8, 10, 78, 2.8, 34, 90]], guard: [-13, 35.7, 0, 26], tape: [[-19.8, 32.6, 12, 2.4], [2.8, 32.6, 12, 2.4], [-8.5, -50.8, 40, 2]],
    },
    cameras: [ // x, y of the lenses; depths count from the lens side, which faces you
      { name: 'main', x: -9.7, y: 48.3, w: 19.6, h: 20.2, z: [-2.1, 1.65], comb: 12, print: 'MCM-48B', lensR: 5.6 }, { name: 'ultrawide', x: -22.7, y: 61.4, w: 11.4, h: 10.6, z: [-2.1, 0.8], comb: 0, print: 'MCM-12U', lensR: 4.5 },
    ],
    cameraPlate: { z: 2.35, outline: [[-28.6, 37.8], [0.6, 37.8], [0.6, 59.2], [-16.4, 59.2], [-16.4, 66.9], [-28.6, 66.9]], field: [-24, 46.8, 7, 15.4] },
    cameraBars: [[-22.2, 67.6, 2, 2], [1.2, 49.4, 2, 2], [-28, 39.6, 1.6, 2]],
    frontCamera: { x: 0, y: 66.4, w: 22, h: 5.4, z: [-1.2], modules: [{ name: 'camera', x: 6.8, y: 66.4, w: 5.2, h: 5, z: 1.75 }, { name: 'sensor', x: -3.6, y: 66.4, w: 5, h: 4.4, z: 1.95, window: 3 }, { name: 'dots', x: -8.6, y: 66.4, w: 3.6, h: 4.2, z: 1.7 }] },
    speakers: [
      { slot: 'earpiece', outline: [[10.8, 52.4], [28.8, 52.4], [28.8, 61.6], [24, 69.6], [15.4, 69.6], [15.4, 62.4], [10.8, 62.4]], z: [-1.7, 1.5], mouth: [18.6, 70.2, 4, 0.9], vent: [20, 65.6], contacts: [] },
      { slot: 'loudspeaker', print: 'MSP-15B', label: [-21, -62.6, 9, 4.5], outline: [[-32, -64.6, 3], [-26, -70.4, 3], [-9.9, -70.4], [-9.9, -61.6], [8, -61.6], [8, -55.7], [-32, -55.7]], z: [-1.4, 1.7], mouth: [-15.2, -70.5, 10.4, 1.1], vent: [-2, -58.6], contacts: [[-11.6, -66.5], [-11.6, -64.6]] },
    ],
    motor: { print: 'MVB-15B', x: 23.4, y: -55.2, w: 14.6, h: 11.4, z: [-1.3, 1.7] },
    flash: { x: -7.6, y: 61.8, w: 9, h: 5 }, simReader: { x: 23.3, y: -36.6, w: 16, h: 14.4 },
    portFlex: {
      z: -1.78, outline: [[-9.4, -69.8], [27, -69.8], [27, -63.2], [14.7, -63.2], [14.7, -53.6], [9.2, -53.6], [9.2, -63.2], [-9.4, -63.2]],
      plates: [[0, -65.6, 10.4, 4.2], [14.6, -66.4, 9, 5]], mics: [[13.6, -66.4], [21.6, -66.4]],
      tiny: [[10.2, -61.6, 90], [11, -61.6, 90], [11.8, -61.6, 90], [12.6, -61.6, 90], [24.6, -65, 90], [25.4, -65, 90], [24.6, -67, 90], [25.4, -67, 90]], sockets: [{ joint: 'vibration_motor', x: 11.9, y: -57.4, a: 90, n: 8, z: -1.62 }],
    },
    buttonStrips: [{ slot: 'buttons_right', side: 'left', from: 12, to: 31, at: [21] }, { slot: 'buttons_left', side: 'right', from: 6, to: 47, at: [12.4, 27.2, 43] }],
    fingers: [[-32.3, -5, 90], [-32.3, -25, 90], [-32.3, -42, 90], [23, 70.4, 0], [-26, -70.2, 0]], antennas: [[29.4, -67, 5, 5.4, -1.1], [31, 56, 3, 6.4, -0.9]],
    cables: [
      { joint: 'screen', w: 5, pts: [[4, 8, -2.47], [12, 8, -2.47], [17.4, 8, -2.46]] }, { joint: 'light_sensor', w: 2, pts: [[24, 54.5, -2.4], [24.6, 48, -2.42], [25, 45, -2.4]] },
      { joint: 'battery', w: 3, pts: [[13.2, -14, 1.5], [15.2, -14, 1.82]] },
      { joint: 'port', w: 6, pts: [[21, -64.4, -1.56], [22.3, -60.6, -1.5], [22.6, -52, -1.46], [22.6, -48.5, -1.1], [22.6, -47.5, 1.2], [22.6, -45.8, 2.36], [22.6, -36, 2.42], [22.6, -28.6, 2.36], [22.6, -25.6, 1.9]] },
      { joint: 'front_camera', w: 3, pts: [[5, 64.4, 0.8], [6, 58, 1.2], [6.8, 52.2, 1.62], [12, 48.8, 1.72], [19, 47.8, 1.8], [21, 45.4, 1.84]] },
      { joint: 'earpiece', w: 2.2, pts: [[26.4, 53, 0.6], [26.4, 49.6, 1.55], [26, 45.4, 1.82]] },
      { joint: 'camera_main', w: 3.2, pts: [[-0.2, 44, 0.4], [2.6, 46, 1.62], [6.4, 47, 1.76], [8.5, 45.4, 1.82]] },
      { joint: 'camera_wide', w: 2.4, pts: [[-16.6, 61.4, 0.2], [-8, 60.7, 0.3], [1, 57, 0.6], [5.4, 53, 1], [10, 50.6, 1.3], [14.4, 48.6, 1.66], [15, 45.4, 1.82]] },
      { joint: 'buttons_right', w: 1.8, pts: [[-32.7, 30, 0.5], [-31.9, 34, 1.6], [-26, 35.7, 2.36], [-4, 35.7, 2.36], [2, 36.4, 2.1], [6.6, 37.5, 1.84]] },
      { joint: 'buttons_left', w: 1.5, pts: [[33, 38, 0.1], [32.4, 35.4, 1.3], [31, 34.2, 1.75]] },
      { joint: 'coil', w: 2.6, pts: [[14, 9, 2.4], [18.4, 13, 2.4], [19, 16.4, 2.25], [19, 18.7, 1.9]] },
      { joint: 'vibration_motor', w: 2.4, pts: [[16.4, -57.4, -0.9], [14, -57.4, -0.76]] },
    ],
    covers: [
      { slot: 'board_cover', z: cover, outline: [[2, 39.6], [11, 39.6], [11, 36], [15.6, 36], [15.6, 39.4], [31.4, 39.4], [31.4, 46.8], [5.4, 46.8], [5.4, 43.2], [2, 43.2]], ridges: [[18, 42.6, 16, 3.4]], foam: [[21, 41.5, 4, 1.4]] },
      { slot: 'middle_cover', z: cover, outline: [[15, 19.4], [31.6, 19.4], [31.6, 24.2], [15, 24.2]], ridges: [[20.4, 21.8, 8, 2.8]], foam: [[19, 21.8, 2.6, 1.2]] },
      { slot: 'lower_cover', z: cover, outline: [[15, -24.4], [31.7, -24.4], [31.7, -15.6], [27.6, -15.6], [27.6, -11.6], [15, -11.6]], ridges: [[22.6, -15.2, 7, 4.6]], foam: [[22.5, -22.4, 5, 1.2], [17.2, -14, 1.4, 2.4]] },
      { slot: 'sensor_cover', side: 'screen', z: -2.6, outline: [[21, 39.8], [31.6, 39.8], [31.6, 44.6], [21, 44.6]] }, { slot: 'screen_cover', side: 'screen', z: -2.6, outline: [[17.2, 3.4], [27.6, 3.4], [27.6, 12.6], [17.2, 12.6]] },
    ],
    screws: [
      ...COVERS.map(([x, y, mm, part]) => ({ id: { board_cover: 'cover', middle_cover: 'middle_cover', lower_cover: 'lower_cover' }[part], part, x, y, mm, z: cover + 0.15, under: 0.15, drive: 'TRI0' })),
      { id: 'sensor_cover', part: 'sensor_cover', x: 30.2, y: 42.2, mm: 0.9, z: -2.6, back: true, headH: 0.2, drive: 'TRI0' }, { id: 'screen_cover', part: 'screen_cover', x: 25.6, y: 8, mm: 0.9, z: -2.6, back: true, headH: 0.2, drive: 'TRI0' },
      ...BOARD_SCREWS.map(([x, y]) => ({ id: 'board', part: 'board', x, y, mm: 2.9, z: top, post: false, drive: PH, headR: 0.95 })),
      ...[[-22.2, 68.4], [2.2, 49.4], [-29.4, 39.6]].map(([x, y]) => ({ id: 'rear_camera', part: 'rear_camera', x, y, mm: 2.3, z: 0.8, under: 0.25, drive: PH })),
      ...[[9.6, 55.6, 1.6], [30, 58.4, 1.6], [14.2, 66, 1.6], [27.8, 66, 1.1], [19, 51.2, 1.1]].map(([x, y, mm]) => ({ id: 'earpiece', part: 'earpiece', x, y, mm, z: 0.7, drive: PH })),
      ...[[-28, -54.4], [5, -54.4], [-31.2, -67.6], [-8.4, -63]].map(([x, y]) => ({ id: 'loudspeaker', part: 'loudspeaker', x, y, mm: 1.6, z: 0.9, drive: PH })),
      ...[[16.8, -48.3], [29.6, -48.3], [30, -62.4]].map(([x, y]) => ({ id: 'vibration_motor', part: 'vibration_motor', x, y, mm: 1.9, z: 0.9, drive: PH })),
      ...[[7.6, -67.4], [0, -62.8]].map(([x, y]) => ({ id: 'port', part: 'port', x, y, mm: 1, z: -1.2, drive: PH, post: false })),
    ],
    screen: {
      z: 2.5, sheet: [[-15.6, -42], [28, -42], [28, 57], [-15.6, 57]], driver: { x: 0, y: -53, w: 46, h: 15 }, driverChips: [[0, -2.5, 12, 2.2], [-14, -2, 4, 3.4], [13, -2.3, 3, 3]],
      hooks: [[32.4, 30, 0], [32.4, -30, 0], [-32.4, -30, 180], [-32.4, 28, 180]], pads: [[31, 12], [31, -8], [-29.6, -14], [16, 69], [-20, -69]], sensor: { x: -24, y: 56 },
    },
  },

  board: {
    seed: 17, z: [top, top - 0.45], stack: { z: [-1, -1.35] },
    outline: [[14.5, -46.5], [31.9, -46.5], [31.9, 47.4], [1.8, 47.4], [1.8, 35.5], [14.5, 35.5]],
    holes: [...COVERS.map(([x, y]) => ({ x, y, r: 1.2 })), ...BOARD_SCREWS.map(([x, y]) => ({ x, y, r: 0.75 }))],
    sockets: [
      { joint: 'camera_main', x: 8.5, y: 41.5, n: 24 }, { joint: 'camera_wide', x: 15, y: 41.5, n: 20 }, { joint: 'front_camera', x: 21, y: 41.5, n: 20 }, { joint: 'earpiece', x: 26, y: 41.5, n: 10 },
      { joint: 'buttons_right', x: 8.8, y: 37.7, n: 8 }, { joint: 'buttons_left', x: 29.6, y: 32, n: 8 }, { joint: 'coil', x: 19, y: 21.8, n: 10 }, { joint: 'battery', x: 17.2, y: -14, n: 8, a: 90, W: 3, pitch: 0.5 }, { joint: 'port', x: 22.6, y: -22.4, n: 32 },
      { joint: 'screen', side: 'under', x: 20.6, y: 8, n: 30, a: 90 }, { joint: 'light_sensor', side: 'under', x: 25, y: 42.2, n: 10 },
    ],
    faces: {
      front: {
        density: 0.92, keep: [[14.5, -46.5, 31.9, -29]],
        chips: [
          { id: 'storage', slot: 'storage', x: 22, y: 12.2, w: 12.4, h: 11.2, t: 0.95 }, { id: 'charge', slot: 'charge_chip', x: 18.6, y: 2.4, w: 5, h: 4.6, t: 0.65, print: 'CHG2017' }, { id: 'amp', x: 27, y: -0.4, w: 3.2, h: 3.2, t: 0.6, print: 'AMP537' },
          { id: 'nfc', x: 28.4, y: -5, w: 3.4, h: 3.4, t: 0.6, print: 'NFC210' }, { id: 'display_power', x: 18.2, y: -4, w: 3.8, h: 3.4, t: 0.55, print: 'PM946' }, { id: 'sensor_power', x: 23.4, y: -4.6, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' },
          { id: 'motion', x: 29.4, y: -10, w: 2.6, h: 3, t: 0.6, print: '6AXIS' }, { id: 'secure', x: 18.6, y: -8.8, w: 3.2, h: 2.8, t: 0.55, print: 'STC1A3' }, { id: 'sound', x: 23.4, y: -14.8, w: 4.6, h: 4.8, t: 0.65, print: 'DSP843' },
          { id: 'buck', x: 17.4, y: 27, w: 3.4, h: 4, t: 0.55, print: 'PM616' }, { id: 'wireless', x: 24.4, y: 26.8, w: 3.4, h: 4.6, t: 0.6, print: 'WPR5936' },
        ],
        coils: [{ x: 23, y: 3.8, w: 1.7, h: 1.9 }, { x: 23, y: 1.4, w: 1.7, h: 1.9 }, { x: 25.4, y: 3.8, w: 1.7, h: 1.9 }, { x: 20.8, y: 28.4, w: 1.6, h: 1.5 }],
        cans: [{ id: 'radio', x: 21, y: 33.4, w: 11, h: 5.6, t: 1 }],
      },
      inner: {
        density: 0.92,
        chips: [
          { id: 'processor', x: 23.2, y: -4.2, w: 12.8, h: 13, t: 0.55, print: 'PIT-16' }, { id: 'ram', slot: 'ram', x: 23.2, y: -4.2, w: 12, h: 12.2, t: 0.62, lift: 0.56 }, { id: 'power', slot: 'power_chip', x: 23.2, y: 12.4, w: 7, h: 7, t: 0.65, print: 'MGP109A' },
          { id: 'power2', x: 20.6, y: 26, w: 4.6, h: 4.4, t: 0.6, print: 'MGS739' }, { id: 'boot', x: 26.8, y: 26.6, w: 2.6, h: 2.2, t: 0.5, print: 'NOR80' }, { id: 'front_end', x: 22, y: 33.4, w: 4.2, h: 3.6, t: 0.6, print: 'PM946' },
          { id: 'codec', x: 23.4, y: -19, w: 4.4, h: 4.2, t: 0.6, print: 'AMP537' }, { id: 'camera_power', x: 9, y: 41.4, w: 4.4, h: 4.2, t: 0.6, print: 'PM616' }, { id: 'light_driver', x: 17.4, y: 41.6, w: 3.4, h: 3.4, t: 0.55, print: 'DPS657' },
        ],
        coils: [...[8.4, 10.9, 13.4, 15.9].flatMap((y) => [{ x: 17.8, y, w: 2, h: 1.6, t: 0.72 }, { x: 28.6, y, w: 2, h: 1.6, t: 0.72 }]), ...[20.4, 23.2, 26].map((x) => ({ x, y: 18.6, w: 2, h: 1.6, t: 0.72 })), ...[13, 22].map((x) => ({ x, y: 43.6, w: 2, h: 1.6, t: 0.72 }))],
      },
      radio: {
        density: 0.92, keep: [[16.7, -10.8, 29.7, 2.4]],
        chips: [
          { id: 'modem', x: 23.2, y: 12.2, w: 9.6, h: 9.6, t: 0.62, print: 'QUORK SD70M' }, { id: 'radio_power', x: 21, y: 24, w: 5, h: 5, t: 0.6, print: 'PMX65Q' }, { id: 'transceiver', x: 22, y: 32.6, w: 6, h: 5.4, t: 0.6, print: 'TRX735' }, { id: 'transceiver2', x: 9, y: 41.4, w: 4.6, h: 4.6, t: 0.6, print: 'TRX546' },
          { id: 'front_end1', x: 14.8, y: 42.2, w: 4, h: 5, t: 0.6, print: 'FEM8245' }, { id: 'front_end2', x: 21, y: 42.2, w: 4, h: 5, t: 0.6, print: 'FEM5844' }, { id: 'locator', x: 22.6, y: -15, w: 4.4, h: 4, t: 0.6, print: 'MGU298' }, { id: 'front_end3', x: 23.4, y: -22.4, w: 5, h: 4, t: 0.6, print: 'FEM8245' },
        ],
        cans: [{ id: 'wifi', x: 23.2, y: -36.6, w: 11, h: 7, t: 0.7, print: 'MGW1232' }],
      },
    },
    wet: 'port', wetSpots: [[22, -25.8, 7, 1.6], [26.6, -12, 4, 2.4], [18, -0.8, 5, 1.5]], short: { side: 'front', x: 26.4, y: -9.4 }, scrape: [21.4, -7, 76, 6],
  },
};
