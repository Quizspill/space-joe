// MehDay Square Loop: every part, how it is held and where. squareLoop.js builds its geometry from these same numbers,
// so a screw hole can never drift away from its screw. Millimetres, model space: +Y up, +Z = grille side, +X = right.
// Sheet: src/data/devices/bluetooth-speakers.js (spk_square_loop). UNVERIFIED there and set here: screw lengths and heads.
const C = 32.2; // corner screws sit this far from the middle
const corners = [['tl', -C, C], ['tr', C, C], ['bl', -C, -C], ['br', C, -C]];
const back = { drive: 'PH1', headR: 1.9, headH: 1.45, threadR: 0.8, mm: 8, out: [0, 0, -1], holds: 'back_plate', into: 'body', sheetId: 'back' };
const tiny = { drive: 'PH000', headR: 1.0, headH: 0.75, threadR: 0.5, mm: 3, out: [0, 0, 1], into: 'back_plate', hiddenUnder: 'back_plate', sheetId: 'battery' };

export const parts = {
  id: 'spk_square_loop',
  sizeMm: { w: 79.5, h: 79.5, d: 35 }, // without the wrist loop

  // at = where the head bears, out = the way it comes out, turn = how far the maker tightened it (recess angle, radians)
  screws: [
    ...corners.map(([k, x, y], i) => ({ ...back, name: `screw_back_${k}`, at: [x, y, -12.5], hiddenUnder: `plug_cap_${k}`, turn: [0.3, 1.1, 0.75, 0.1][i] })),
    { ...tiny, name: 'screw_battery_left', at: [-29.4, -4, -11.6], holds: 'battery_bracket_left', turn: 0.5 },
    { ...tiny, name: 'screw_battery_right', at: [29.4, -4, -11.6], holds: 'battery_bracket_right', turn: 1.2 },
  ],

  // No snap hooks on this model: the back plate has a tight lip with 8 crush ribs. Pry points: middle of each edge.
  clips: [[0, -37.4], [0, 37.4], [-37.4, 0], [37.4, 0]].map(([x, y], i) => ({
    name: `edge_${['bottom', 'top', 'left', 'right'][i]}`, kind: 'friction_lip', at: [x, y, -17.5], release: [0, 0, -1], pryFrom: [Math.sign(x), Math.sign(y), 0], holds: 'back_plate', into: 'body',
  })),

  // sheetId = part id in the device sheet, group = parts that come out as one piece, lift = way out of the speaker
  parts: [
    ...corners.map(([k]) => ({ name: `plug_cap_${k}`, sheetId: 'plug_cap', kind: 'screw_plug', heldBy: 'tight fit', lift: [0, 0, -1] })),
    { name: 'back_plate', sheetId: 'back', kind: 'shell', heldBy: '4 screws and a tight edge', lift: [0, 0, -1] },
    { name: 'rating_label', sheetId: 'back', group: 'back_plate', kind: 'label', heldBy: 'own glue', lift: [0, 0, -1] },
    { name: 'battery_bracket_left', sheetId: 'battery', kind: 'bracket', heldBy: 'screw_battery_left', lift: [0, 0, 1] },
    { name: 'battery_bracket_right', sheetId: 'battery', kind: 'bracket', heldBy: 'screw_battery_right', lift: [0, 0, 1] },
    { name: 'driver', sheetId: 'driver', group: 'driver', kind: 'driver', heldBy: 'driver_glue; 2 soldered wires', lift: [0, 0, -1],
      pieces: ['basket', 'gasket', 'surround', 'cone', 'dust_cap', 'voice_coil', 'coil_winding', 'spider', 'motor_plates', 'magnet', 'terminal_board', 'terminals', 'leads', 'label'] },
    { name: 'driver_glue', sheetId: 'driver', kind: 'glue_line', heldBy: 'glue between basket and body', lift: [0, 0, -1] },
    { name: 'dust_cloth', sheetId: 'case', group: 'body', kind: 'cloth', heldBy: 'glue behind the grille', lift: [0, 0, -1] },
    ...['power', 'volume_down', 'play', 'volume_up'].map((k) => ({ name: `button_${k}`, sheetId: 'case', group: 'buttons', kind: 'button_cap', heldBy: 'its flange, trapped between the wall and the board', lift: [0, -1, 0] })),
    { name: 'button_web', sheetId: 'case', group: 'buttons', kind: 'button_membrane', heldBy: 'joins the 4 button caps', lift: [0, -1, 0] },
    { name: 'light_pipe', sheetId: 'case', group: 'back_plate', kind: 'light_window', heldBy: 'tight fit in the back plate', lift: [0, 0, -1] },
    { name: 'wrist_loop', sheetId: 'loop', group: 'loop', kind: 'strap', heldBy: 'threaded through the slot, closed by the stud', lift: [-1, 0, 0] },
    { name: 'loop_stud', sheetId: 'loop', group: 'loop', kind: 'stud', heldBy: 'riveted through the strap', lift: [-1, 0, 0] },
    { name: 'body', sheetId: 'case', kind: 'shell', heldBy: 'everything else mounts to it', lift: [0, 0, 1] },
  ],

  // Places for the boards and components modeller. at = middle of the named face, normal = the way that face looks.
  mounts: {
    // Agreed with src/models/boards/squareLoop.js, which builds everything that sits here.
    main_board: { at: [0, 33.5, -3.4], normal: [0, 1, 0], size: [58, 1.6, 22], note: 'lies under the top wall, switches up, parts down. Rails grip the last 1 mm at each end' },
    charge_port: { at: [9, 30.55, -15.5], normal: [0, 0, -1], opening: [8.7, 3.7], note: 'micro-USB mouth, looks out through the back plate' },
    status_led: { at: [17, 31.4, -13.8], normal: [0, 0, -1], note: 'in front of the light pipe in the back plate' },
    switch_power: { at: [-18, 37, -3.4], normal: [0, 1, 0], note: 'top of the click switch: the button pin ends 0.1 mm above it' },
    switch_volume_down: { at: [-6, 37, -3.4], normal: [0, 1, 0] },
    switch_play: { at: [6, 37, -3.4], normal: [0, 1, 0] },
    switch_volume_up: { at: [18, 37, -3.4], normal: [0, 1, 0] },
    battery: { at: [0, -4, -14.7], normal: [0, 0, 1], size: [50, 34, 5], note: 'pouch glued to the back plate, brackets over both short edges' },
    battery_foam: { at: [-3, -4, -9.7], normal: [0, 0, 1], size: [34, 26, 4], note: 'touches the back of the magnet' },
    battery_wires: { note: '2 wires, white plug under the board' },
    driver_wires: { at: [[2.6, 19, 9.2], [-2.6, 19, 9.2]], normal: [0, 1, 0], note: 'solder holes of the driver tags; 2 hair-thin wires, soldered at both ends' },
  },

  // Follows the sheet's 7 steps
  order: [
    { remove: corners.map(([k]) => `plug_cap_${k}`), tool: 'pry' },
    { remove: corners.map(([k]) => `screw_back_${k}`), tool: 'PH1' },
    { remove: ['back_plate', 'rating_label', 'light_pipe'], tool: 'pry', note: 'folds over; the battery cable still joins it' },
    { remove: ['mount:main_board'], tool: 'tweezers', note: 'slides out toward the back, frees the buttons' },
    { remove: ['mount:battery_wires'], tool: 'tweezers' },
    { remove: ['screw_battery_left', 'screw_battery_right', 'battery_bracket_left', 'battery_bracket_right', 'mount:battery', 'mount:battery_foam'], tool: 'PH000' },
    { remove: ['mount:driver_wires', 'driver_glue', 'driver'], tool: 'iron', tier: 2 },
    { remove: ['button_web', 'button_power', 'button_volume_down', 'button_play', 'button_volume_up', 'loop_stud', 'wrist_loop'], tool: 'hands', optional: true },
  ],

  // key = fault switch of buildSquareLoop. The first group uses the fault names from faultTypes in the data file.
  faults: {
    swollen_battery: { changes: ['back_plate', 'battery_bracket_left', 'battery_bracket_right'], how: 'back plate bulges 2.6 mm, its edges stand out of the seam between the screws' },
    corrosion: { changes: ['screws', 'driver_terminals', 'driver_basket', 'driver_motor_plates'], how: 'rusted screws, green-white crust on the driver lugs' },
    blown_driver: { changes: ['driver_dust_cap', 'driver_surround'], how: 'pushed-in dust cap, surround torn along the roll' },
    port_dirt: { adds: ['port_lint'], how: 'lint packed into the port mouth' },
    bad_port: { changes: ['back_plate'], how: 'port mouth chewed out by a cable pulled sideways' },
    torn_wire: { changes: [], how: 'component level: boards modeller; ends at driver_terminals' },
    cracked_shell: { changes: ['body', 'back_plate'], adds: ['body_crack', 'back_plate_crack'], how: 'split from the back rim up the right wall; split from an overtightened corner screw to the edge' },
    missing_screw: { removes: ['screw_back_br', 'plug_cap_br'], how: 'one corner screw and its plug are gone' },
    botched: { changes: ['body', 'back_plate', 'screw_back_tr'], adds: ['old_glue'], how: 'pry gouges along the seam, chewed screw head, dried glue squeezed out of the joint' },
  },

  // Colour versions: multiply these over the (neutral) material textures
  colours: Object.fromEntries(Object.entries({ oat: '#ded3bd', coal: '#26272a', mint: '#a9c9b8', peach: '#e6b09a' }).map(([k, c]) => [k, { matte_abs: c, soft_rubber: c }])),
};
