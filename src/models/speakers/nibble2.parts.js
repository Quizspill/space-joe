// Jabble Nibble 2: every part, how it is held and where. nibble2.js builds its geometry from these same numbers.
// Millimetres, model space: +Y up, +Z = grille side, +X = right seen from the front.
// Sheet: src/data/devices/bluetooth-speakers.js (spk_nibble2). Screw heads are not in the sheet and are set here.
const X = 35.6, Y = 28.2; // corner screws
const DX = -17, EAR = 15.8; // driver centre, its four ears
const BOARD_SCREW = { board_a: [21, 26, -5.8], board_b: [7, 26.6, -5.8] }; // the later board has its screw elsewhere
const t6 = { drive: 'T6', headR: 1.9, headH: 1.35, threadR: 0.85, mm: 9 };
const corners = [['tl', -1, 1], ['tr', 1, 1], ['bl', -1, -1], ['br', 1, -1]];
const flat = { kind: 'snap_hook', release: [0, 0, 1], holds: 'grille', into: 'case_shell' };
// at = the holding face of the hook, out = the wall it catches in, along = place on that wall
const clip = (name, out, along) => ({ ...flat, name: `clip_${name}`, out, along, at: [out[0] * 39.8 + (out[0] ? 0 : along), out[1] * 32.4 + (out[1] ? 0 : along), 11.5], pryFrom: out });

export const parts = {
  id: 'spk_nibble2',
  sizeMm: { w: 86, h: 71.2, d: 31.6 },

  // at = where the head bears, out = the way it comes out, turn = how far the maker tightened it
  screws: [
    ...corners.map(([k, x, y], i) => ({ ...t6, name: `screw_front_${k}`, at: [x * X, y * Y, 11.4], out: [0, 0, 1], holds: 'baffle', into: 'case_shell', hiddenUnder: 'grille', sheetId: 'front', turn: [0.2, 0.8, 0.5, 1.0][i] })),
    ...corners.map(([k, x, y], i) => ({ ...t6, name: `screw_driver_${k}`, at: [DX + x * EAR, y * EAR, 3.3], out: [0, 0, -1], holds: 'driver', into: 'baffle', hiddenUnder: 'baffle', sheetId: 'driver', turn: [0.6, 0.1, 0.9, 0.4][i] })),
    { ...t6, name: 'screw_board', at: BOARD_SCREW.board_a, out: [0, 0, 1], holds: 'mount:main_board', into: 'case_shell', hiddenUnder: 'baffle', sheetId: 'board', turn: 0.7 },
  ],

  variants: { board_b: { screw_board: BOARD_SCREW.board_b } },

  clips: [
    clip('top_left', [0, 1, 0], -18), clip('top_right', [0, 1, 0], 18),
    clip('bottom_left', [0, -1, 0], -18), clip('bottom_right', [0, -1, 0], 18),
    clip('left_upper', [-1, 0, 0], 11), clip('left_lower', [-1, 0, 0], -11), clip('right_upper', [1, 0, 0], 11), clip('right_lower', [1, 0, 0], -11),
  ],

  // sheetId = part id in the device sheet, group = parts that come out as one piece, lift = way out of the speaker
  parts: [
    { name: 'grille', sheetId: 'grille', group: 'grille', kind: 'grille', heldBy: '8 snap hooks around the edge', lift: [0, 0, 1] },
    { name: 'name_badge', sheetId: 'grille', group: 'grille', kind: 'label', heldBy: 'moulded onto the grille', lift: [0, 0, 1] },
    { name: 'baffle', sheetId: 'baffle', group: 'baffle', kind: 'frame', heldBy: '4 corner screws', lift: [0, 0, 1] },
    { name: 'frame_seal', sheetId: 'baffle', group: 'baffle', kind: 'gasket', heldBy: 'stretched into the groove around the frame', lift: [0, 0, 1] },
    { name: 'light_pipe', sheetId: 'baffle', group: 'baffle', kind: 'light_window', heldBy: 'tight fit in the frame', lift: [0, 0, 1] },
    { name: 'passive', sheetId: 'baffle', group: 'baffle', kind: 'passive_radiator', heldBy: 'glued behind the oval opening of the frame', lift: [0, 0, 1], pieces: ['surround', 'plate', 'weight'] },
    { name: 'driver', sheetId: 'driver', group: 'driver', kind: 'driver', heldBy: '4 screws from behind; plug on the board', lift: [0, 0, -1],
      pieces: ['basket', 'gasket', 'surround', 'cone', 'dust_cap', 'voice_coil', 'coil_winding', 'spider', 'motor_plates', 'magnet', 'terminal_board', 'terminals', 'leads', 'label'] },
    { name: 'battery_tape', sheetId: 'battery', kind: 'tape', heldBy: 'sticks the pouch to the case floor', lift: [0, 0, 1] },
    { name: 'port_flap', sheetId: 'case', group: 'case', kind: 'port_cover', heldBy: 'rubber anchor pulled through a slot in the shell; opens around its own origin (z axis)', lift: [1, 0, 0] },
    { name: 'case_shell', sheetId: 'case', group: 'case', kind: 'shell', heldBy: 'everything else mounts to it', lift: [0, 0, -1] },
    { name: 'case_rubber', sheetId: 'case', group: 'case', kind: 'shell', heldBy: 'moulded onto the shell, never comes off', lift: [0, 0, -1] },
    { name: 'rating_label', sheetId: 'case', group: 'case', kind: 'label', heldBy: 'own glue', lift: [0, 0, -1] },
  ],

  // Places for the boards and components modeller. at = middle of the named face, normal = the way that face looks.
  mounts: {
    // Agreed with the boards modeller, who builds everything that sits here.
    // The finished insides are in src/models/boards/nibble2.js; the shell is built around them.
    main_board: { at: [2, 24.5, -5.8], normal: [0, 0, 1], thick: 1.2, note: 'L shape, component side to the grille: strip x -34..38, y 19..30, wide part x 3..38, y -23..30. The screw towers of the frame end above it' },
    charge_port: { at: [39.1, -3, -4.5], normal: [1, 0, 0], opening: [8.8, 3.8], note: 'micro-USB mouth' },
    audio_jack: { at: [39.5, -14, -3.3], normal: [1, 0, 0], opening: [6, 6], note: '3.5 mm jack' },
    status_led: { at: [0, 22, -5], normal: [0, 0, 1], note: 'white and blue, under the light pipe' },
    ...Object.fromEntries([['power', -28], ['bluetooth', -14], ['volume_down', 0], ['volume_up', 14], ['play', 28]].map(([k, x]) => [`switch_${k}`, { at: [x, 31.6, -4.05], normal: [0, 1, 0], note: 'side-push click switch on the top edge; the rubber pin ends 0.1 mm above it' }])),
    battery: { at: [20.5, -8, -13.3], normal: [0, 0, 1], size: [34, 40, 5], note: 'pouch on tape on the case floor' },
    foam: { at: [18, -32, -4], normal: [0, 1, 0], note: 'both pads: on the battery, and along the bottom wall' },
    battery_wires: { note: '2 wires, white plug' },
    driver_wires: { at: [[-14.4, 19, 3.8], [-19.6, 19, 3.8]], normal: [0, 1, 0], slackMm: 45, note: 'solder holes of the driver tags; 2 short wires, white plug on the board' },
  },

  // Follows the sheet's 7 steps
  order: [
    { remove: ['grille'], tool: 'pry', note: 'one hook at a time, start at a corner' },
    { remove: corners.map(([k]) => `screw_front_${k}`), tool: 'T6' },
    { remove: ['baffle'], tool: 'hands', note: 'folds open like a book; the driver comes with it on short wires' },
    { remove: ['mount:driver_wires', ...corners.map(([k]) => `screw_driver_${k}`), 'driver'], tool: 'T6' },
    { remove: ['mount:battery_wires'], tool: 'tweezers' },
    { remove: ['screw_board', 'mount:main_board', 'mount:foam'], tool: 'T6', note: 'tilt the board out, port side last' },
    { remove: ['mount:battery', 'battery_tape'], tool: 'pry' },
    { remove: ['port_flap'], tool: 'hands', optional: true },
  ],

  // key = fault switch of buildNibble2. The first group uses the fault names from faultTypes in the data file.
  faults: {
    port_dirt: { adds: ['port_lint'], how: 'lint packed into the port mouth, seen when the flap is open' },
    bad_port: { changes: ['case_shell'], how: 'port mouth chewed out by a cable pulled sideways' },
    blown_driver: { changes: ['driver_dust_cap', 'driver_surround'], how: 'pushed-in dust cap, surround torn along the roll' },
    worn_buttons: { changes: ['case_rubber'], how: 'play and volume up worn nearly flat, play sunk into the edge' },
    corrosion: { changes: ['screws', 'driver_terminals', 'driver_motor_plates'], how: 'rusted screws, green-white crust on the driver lugs' },
    swollen_battery: { changes: ['case_rubber', 'case_shell', 'grille'], how: 'back bulges 1.8 mm, right edge of the grille is pushed out of the rim' },
    cracked_shell: { changes: ['grille'], adds: ['grille_crack'], how: 'grille split from the right edge, the lower right hook snapped off' },
    torn_rubber: { changes: ['case_rubber'], adds: ['case_rubber_crack'], how: 'rubber rim torn through at the top left, black shell shows' },
    missing_flap: { removes: ['port_flap'], how: 'port flap ripped off, bare ports' },
    missing_screw: { removes: ['screw_front_br'], how: 'one corner screw is gone' },
    botched: { changes: ['case_rubber', 'grille', 'screw_front_tr'], adds: ['old_glue'], how: 'pry gouges in rim and grille edge, chewed star screw, dried glue around the frame' },
  },

  // Colour versions: multiply these over the (neutral) material textures
  colours: Object.fromEntries(Object.entries({ coal: '#1d1e20', pool: '#2c62a8', brick: '#b3322c', mint: '#8fcdbb', sand: '#cbb48a' }).map(([k, c]) => [k, { soft_rubber: c, metal_look_abs: c }])),
};
