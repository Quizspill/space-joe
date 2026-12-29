// Hanker Loudbar Pint: every part, how it is held and where. loudbarPint.js builds its geometry from these same numbers.
// Millimetres, model space: +Y up, +Z = front (button pill), +X = right seen from the front.
// Sheet: src/data/devices/bluetooth-speakers.js (spk_loudbar_pint). Screw lengths and heads are not in the sheet and are set here.
const at = (r, deg, y) => [r * Math.sin(deg * Math.PI / 180), y, -r * Math.cos(deg * Math.PI / 180)]; // degrees from straight back, + towards +X
const big = { drive: 'PH1', headR: 1.9, headH: 1.4, threadR: 0.8 }, small = { drive: 'PH0', headR: 1.45, headH: 1.05, threadR: 0.6 };
const row = (id, list, rest) => list.map(([p, turn], i) => ({ ...rest, name: `screw_${id}_${i + 1}`, sheetId: id, at: p, turn }));

export const parts = {
  id: 'spk_loudbar_pint',
  sizeMm: { w: 67, h: 67, d: 67 },

  // at = where the head bears, out = the way it comes out, turn = how far the maker tightened it
  screws: [
    ...row('base', [[at(29.95, 180, -30.9), 0.3], [at(29.95, 105, -30.9), 0.9], [at(29.95, -105, -30.9), 0.1]], { ...big, headR: 1.6, mm: 8, out: [0, -1, 0], holds: 'base', into: 'case', hiddenUnder: 'foot' }),
    ...row('board', [[[24, -25.8, 2], 0.5], [[-24, -25.8, 2], 1.1], [[13, -25.8, 20.5], 0.2], [[-13, -25.8, 20.5], 0.8]], { ...small, mm: 5, out: [0, 1, 0], holds: 'mount:main_board', into: 'base', hiddenUnder: 'base' }),
    ...row('divider', [[at(27.5, 28, -12.4), 0.7], [at(27.5, -28, -12.4), 0.2], [at(27.5, 152, -12.4), 1.0], [at(27.5, -152, -12.4), 0.4]], { ...big, mm: 8, out: [0, -1, 0], holds: 'divider', into: 'case', hiddenUnder: 'base' }),
    ...row('driver', [[[25, 25.6, 0], 0.6], [[-25, 25.6, 0], 0.1]], { ...big, mm: 6, out: [0, -1, 0], holds: 'driver', into: 'case', hiddenUnder: 'divider' }),
    ...row('buttons', [[[0, 12, 28], 0.4], [[0, 0, 28], 0.9]], { ...small, mm: 5, out: [0, 0, 1], holds: 'mount:button_strip', into: 'case', hiddenUnder: 'button_rubber' }),
  ],

  // Snap hooks on the edge of the divider, caught by ribs on the can wall. at = the holding face
  clips: [75, 105, -75, -105].map((deg, i) => ({ name: `clip_divider_${i + 1}`, kind: 'snap_hook', angle: deg, at: at(30.6, deg, -8.7), out: at(1, deg, 0), release: [0, -1, 0], pryFrom: at(1, deg, 0), holds: 'divider', into: 'case' })),

  // sheetId = part id in the device sheet, group = parts that come out as one piece, lift = way out of the speaker
  parts: [
    { name: 'foot', sheetId: 'foot', kind: 'foot', heldBy: 'glue', lift: [0, -1, 0] },
    { name: 'foot_glue', sheetId: 'foot', group: 'foot', kind: 'glue_line', heldBy: 'sticks the foot to the base', lift: [0, -1, 0] },
    { name: 'base', sheetId: 'base', group: 'base', kind: 'shell', heldBy: '3 screws and sealing paste', lift: [0, -1, 0] },
    { name: 'light_pipes', sheetId: 'base', group: 'base', kind: 'light_window', heldBy: 'tight fit in the base wall', lift: [0, -1, 0] },
    { name: 'seal_paste', sheetId: 'base', kind: 'glue_line', heldBy: 'soft paste between base, ring and can', lift: [0, -1, 0] },
    { name: 'seam_ring', sheetId: 'base', kind: 'trim', heldBy: 'clamped between base and can', lift: [0, -1, 0] },
    { name: 'divider', sheetId: 'divider', group: 'divider', kind: 'frame', heldBy: '4 screws and 4 side clips', lift: [0, -1, 0] },
    { name: 'passive', sheetId: 'divider', group: 'divider', kind: 'passive_radiator', heldBy: 'glued under the round opening of the divider', lift: [0, -1, 0], pieces: ['surround', 'plate', 'weight'] },
    { name: 'driver', sheetId: 'driver', group: 'driver', kind: 'driver', heldBy: '2 screws from below; plug on the board', lift: [0, -1, 0],
      pieces: ['basket', 'gasket', 'surround', 'cone', 'dust_cap', 'voice_coil', 'coil_winding', 'spider', 'motor_plates', 'magnet', 'terminal_board', 'terminals', 'leads'] },
    { name: 'button_rubber', sheetId: 'button_rubber', kind: 'button_membrane', heldBy: 'its thin edge, pushed behind the slot in the can', lift: [0, 0, 1] },
    { name: 'dust_cloth', sheetId: 'case', group: 'case', kind: 'cloth', heldBy: 'glue under the grille', lift: [0, 1, 0] },
    { name: 'grille', sheetId: 'case', group: 'case', kind: 'grille', heldBy: 'pressed into its seat, never comes off', lift: [0, 1, 0] },
    { name: 'case', sheetId: 'case', group: 'case', kind: 'shell', heldBy: 'everything else mounts to it', lift: [0, 1, 0] },
  ],

  // Agreed with the boards modeller, who builds everything that sits here. at = middle of the named face, normal = the way it looks.
  mounts: {
    main_board: { at: [0, -25.8, 0], normal: [0, 1, 0], diameter: 58, thick: 1.2, note: 'round, component side up; keep up to y -14.5 clear' },
    switch_cap: { at: at(33.5, -60, -24.05), normal: at(1, -60, 0), opening: [6.2, 2.9], note: 'slot for the nub of the loose slide switch cap, 2 mm of travel' },
    card_slot: { at: at(30, -22.5, -24.85), normal: at(1, -22.5, 0), opening: [12.6, 2] },
    audio_jack: { at: at(30, 20.5, -23.3), normal: at(1, 20.5, 0), opening: [6, 6] },
    charge_port: { at: at(30, 44.5, -24.5), normal: at(1, 44.5, 0), opening: [8.8, 3.8], note: 'micro-USB mouth' },
    status_led_1: { at: at(30, 63.5, -23.7), normal: at(1, 63.5, 0), note: 'white' },
    status_led_2: { at: at(30, 78.5, -23.7), normal: at(1, 78.5, 0), note: 'blue' },
    battery: { at: [0, -4, 0], normal: [0, 1, 0], size: [50, 34, 10], note: 'middle of the pack; its top is glued to the back of the magnet at y 1.1' },
    button_strip: { at: [0, 6, 28], normal: [0, 0, 1], size: [8, 36, 1], note: 'front face; lies on two posts in a pocket of the can, ribbon leaves at the bottom through the front slot of the divider' },
    ...Object.fromEntries([['volume_up', 18], ['play', 6], ['volume_down', -6]].map(([k, y]) => [`switch_${k}`, { at: [0, y, 30.5], normal: [0, 0, 1], note: 'top of the click switch; the rubber pin ends 0.1 mm in front of it' }])),
    battery_wires: { note: '2 wires, red plug; through the left slot of the divider' },
    driver_wires: { at: [[2.6, 21.9, -21.1], [-2.6, 21.9, -21.1]], normal: [0, 0, -1], slackMm: 45, note: 'solder holes of the driver tags; 2 wires, white plug, through the right slot of the divider' },
  },

  // Follows the sheet's 9 steps
  order: [
    { remove: ['foot', 'foot_glue'], tool: 'pry' },
    { remove: ['screw_base_1', 'screw_base_2', 'screw_base_3'], tool: 'PH1' },
    { remove: ['base', 'seal_paste', 'seam_ring'], tool: 'pry', note: 'opens a finger wide, three cables still join it to the can' },
    { remove: ['mount:battery_wires', 'mount:driver_wires', 'mount:button_strip'], tool: 'tweezers', note: 'plugs, and the ribbon out of its latch' },
    { remove: ['screw_board_1', 'screw_board_2', 'screw_board_3', 'screw_board_4', 'mount:main_board', 'mount:switch_cap'], tool: 'PH0' },
    { remove: ['screw_divider_1', 'screw_divider_2', 'screw_divider_3', 'screw_divider_4', 'divider'], tool: 'PH1' },
    { remove: ['mount:battery'], tool: 'hands' },
    { remove: ['screw_driver_1', 'screw_driver_2', 'driver'], tool: 'PH1' },
    { remove: ['button_rubber', 'screw_buttons_1', 'screw_buttons_2'], tool: 'pry' },
  ],

  // key = fault switch of buildLoudbarPint. The first group uses the fault names from faultTypes in the data file.
  faults: {
    port_dirt: { adds: ['port_lint'], how: 'lint packed into the port mouth' },
    bad_port: { changes: ['base'], how: 'port mouth chewed out by a cable pulled sideways' },
    corrosion: { changes: ['screws', 'driver_terminals', 'driver_basket', 'driver_motor_plates'], how: 'rusted screws, green-white crust on the driver lugs' },
    worn_buttons: { changes: ['button_rubber'], how: 'plus worn nearly flat, play sunk into the pill' },
    blown_driver: { changes: ['driver_dust_cap', 'driver_surround'], how: 'pushed-in dust cap, surround torn along the roll' },
    torn_wire: { changes: [], how: 'component level: boards modeller; ends at driver_terminals' },
    cracked_shell: { changes: ['base'], adds: ['base_crack'], how: 'base split at the front from the seam down, after a fall' },
    missing_foot: { removes: ['foot'], how: 'rubber foot gone, bare screws and a ring of old glue' },
    missing_screw: { removes: ['screw_base_2'], how: 'one base screw is gone' },
    botched: { changes: ['base', 'screw_base_1'], adds: ['old_glue'], how: 'pry gouges along the seam, chewed screw head, dried glue squeezed out of the seam' },
  },

  // Colour versions: multiply these over the (neutral) material textures. The ring in the seam has its own colour.
  colours: Object.fromEntries([['coal', '#232427', '#e0702c'], ['cola', '#9c2630', '#e9c9a0'], ['ice', '#6fa3c7', '#f2f2ee'], ['gold', '#bfa477', '#7a2f2a']].map(([k, body, ring]) => [k, { metal_look_abs: body, accent_abs: ring }])),
};
