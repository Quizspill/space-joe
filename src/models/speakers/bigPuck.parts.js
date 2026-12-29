// MehDay Big Puck: every part of the shell and driver, how it is held, the opening order and what each fault changes.
// Millimetres and unit vectors in model space: origin = centre of the speaker, +Y up, +Z = front (volume buttons), +X = port side.
// The model (bigPuck.js) reads its positions from here, so data and shape cannot drift apart. Facts: src/data/devices/bluetooth-speakers.js.

const polarXZ = (r, deg, y) => [r * Math.cos(deg * Math.PI / 180), y, -r * Math.sin(deg * Math.PI / 180)]; // 0 = +X, 90 = back
const round = (p) => p.map((v) => Math.round(v * 1000) / 1000);

export const DIM = {
  size: [90, 51, 90],
  wallInside: 39.4,   // nothing on the board may reach further out
  floor: -21.9,       // top of the case floor
  plateTop: 20.5,     // top of the black driver plate
  portY: 3.3, switchY: 3.7,
};

const TOP_ANGLES = [62, 118, 242, 298], BOARD_ANGLES = [45, 135, 225, 315];
const screw = (id, i, position, length, head, thread, holds, into, hiddenUnder) => ({
  name: `screw_${id}_${i + 1}`, sheet: id, drive: 'PH1', type: 'pan head, self-tapping', head, thread, length,
  position: round(position), out: [0, 1, 0], turnsToLoosen: Math.round((length - 1.5) / 0.85), holds, into, hiddenUnder,
});

export const screws = [
  ...TOP_ANGLES.map((a, i) => screw('top', i, polarXZ(34.6, a, 18.4), 8.9, 4, 2.3, 'driver_plate', 'case_shell', `screw_plug_${i + 1}`)),
  ...BOARD_ANGLES.map((a, i) => screw('board', i, polarXZ(34, a, 3.5), 6.6, 4, 2.3, 'board', 'case_shell', 'driver_plate')),
  // length is not in the sheet: 6.6 mm, the same screw as the board (the length that fits the post)
  ...[1, -1].map((s, i) => screw('bracket', i, [0, -7.8, 26 * s], 6.6, 4, 2.3, 'battery_bracket', 'case_shell', 'board')),
];

export const clips = Array.from({ length: 6 }, (_, i) => ({
  name: `grille_clip_${i + 1}`, on: 'grille', into: 'driver_plate', kind: 'dimple on a spring tab that snaps under the ridge on the edge of the driver plate',
  position: round(polarXZ(42.7, 30 + i * 60, 18.6)), release: [0, 1, 0],
  pry: { at: round(polarXZ(43.7, 30 + i * 60, 23.6)), direction: [0, 1, 0], note: 'pry tool goes into the seam between mesh rim and rubber band' },
}));

export const buttons = [
  { name: 'volume_down', x: -13, side: 'front' }, { name: 'play', x: 0, side: 'front' }, { name: 'volume_up', x: 13, side: 'front' },
  { name: 'power', x: 9, side: 'back' }, { name: 'bluetooth', x: -9, side: 'back' },
].map((b) => {
  const z = Math.sqrt(45 ** 2 - b.x ** 2) * (b.side === 'front' ? 1 : -1);
  return { ...b, position: round([b.x, DIM.switchY, z]), press: round([-b.x / 45, 0, -z / 45]), travel: 0.6, part: 'rubber_band' };
});

/** Named places where the board, battery, microphone and cables (boards modeller) meet the shell. */
export const mounts = {
  board_boss_1: { position: round(polarXZ(34, 45, 0.8)), axis: [0, 1, 0] }, board_boss_2: { position: round(polarXZ(34, 135, 0.8)), axis: [0, 1, 0] },
  board_boss_3: { position: round(polarXZ(34, 225, 0.8)), axis: [0, 1, 0] }, board_boss_4: { position: round(polarXZ(34, 315, 0.8)), axis: [0, 1, 0] },
  board_centre: { position: [0, 0.8, 0], axis: [0, 1, 0], outerDiameter: 77, holeDiameter: 40, thickness: 1.2 },
  battery_floor: { position: [0, DIM.floor, 0], axis: [0, 1, 0], space: [60, 11, 40] },
  port_centre: { position: [38.8, DIM.portY, 0], axis: [1, 0, 0], opening: [12, 8.4] },
  mic_seat: { position: round(polarXZ(38.2, 218, -11)), axis: round(polarXZ(1, 218, 0)), diameter: 6 },
  light_charge: { position: round([-6.5, DIM.switchY, 38.4]), axis: [0, 0, 1] },
  light_bluetooth: { position: round([6.5, DIM.switchY, 38.4]), axis: [0, 0, 1] },
  switch_volume_down: { position: round([-13, DIM.switchY, Math.sqrt(38.9 ** 2 - 169)]), axis: [0, 0, 1] },
  switch_play: { position: [0, DIM.switchY, 38.9], axis: [0, 0, 1] },
  switch_volume_up: { position: round([13, DIM.switchY, Math.sqrt(38.9 ** 2 - 169)]), axis: [0, 0, 1] },
  switch_power: { position: round([9, DIM.switchY, -Math.sqrt(38.9 ** 2 - 81)]), axis: [0, 0, -1] },
  switch_bluetooth: { position: round([-9, DIM.switchY, -Math.sqrt(38.9 ** 2 - 81)]), axis: [0, 0, -1] },
  driver_terminal_plus: { position: [3.4, 13.7, 23.3], axis: [0, 0, 1] },
  driver_terminal_minus: { position: [-3.4, 13.7, 23.3], axis: [0, 0, 1] },
};

/** sheet = the part of the device sheet this belongs to (scrapping and stock use that id). */
export const parts = [
  { name: 'grille', sheet: 'grille', what: 'round punched steel top, rolled rim, 6 spring tabs', heldBy: ['grille_clip_1..6'] },
  { name: 'screw_plug_1..4', sheet: 'screw_cap', what: 'rubber plug with a grip ridge', heldBy: ['tight fit in the driver plate'], release: [0, 1, 0] },
  { name: 'driver_plate', sheet: 'driver', what: 'black top plate with four screw cups', heldBy: ['screw_top_1..4'] },
  { name: 'driver_ring', sheet: 'driver', what: 'pressed card ring over the edge of the driver', heldBy: ['glue'] },
  { name: 'driver_*', sheet: 'driver', what: 'surround, cone, dust_cap, coil_former, voice_coil, spider, basket, front_plate, magnet, back_plate, terminal_strip, terminals, leads, terminal_solder', heldBy: ['glued into driver_plate; comes out with it'] },
  { name: 'gasket', sheet: 'gasket', what: 'round rubber cord', heldBy: ['groove in the top edge of the case'] },
  { name: 'battery_bracket', sheet: 'battery_bracket', what: 'black cross with two screw ears and two hooked tongues', heldBy: ['screw_bracket_1..2', 'tongues under the two wall hooks at +X and -X'], release: [0, 1, 0] },
  { name: 'case_shell', sheet: 'case', what: 'cup with posts, gasket groove, port, switch and light openings', heldBy: ['everything else mounts to it'] },
  { name: 'rubber_band', sheet: 'case', what: 'one-piece rubber skin with five button bumps', heldBy: ['glue', 'stretched over the case'] },
  { name: 'port_tab', sheet: 'case', what: 'rounded end of the band, lifts to show the charge port', heldBy: ['hinge at its back end', 'press fit'], release: [1, 0, 0] },
  { name: 'light_window_charge, light_window_bluetooth', sheet: 'case', what: 'milky light windows', heldBy: ['moulded in'] },
  { name: 'base_label', sheet: 'case', what: 'rating label under the speaker', heldBy: ['glue'] },
];

export const connectors = [
  { name: 'driver_plug', joins: ['driver_terminals', 'board'], owner: 'boards modeller' },
  { name: 'battery_plug', joins: ['battery', 'board'], owner: 'boards modeller' },
  { name: 'mic_plug', joins: ['mic', 'board'], owner: 'boards modeller' },
];

export const glue = [
  { name: 'band_glue', between: ['rubber_band', 'case_shell'], strength: 'strong, not opened in a normal repair' },
  { name: 'ring_glue', between: ['driver_ring', 'driver_plate'], strength: 'strong' },
];

/** Same order as `steps` in the device sheet: what each step undoes and frees. */
export const order = [
  { undo: clips.map((c) => c.name), frees: ['grille'] },
  { undo: [], frees: [1, 2, 3, 4].map((i) => `screw_plug_${i}`) },
  { undo: [1, 2, 3, 4].map((i) => `screw_top_${i}`), frees: ['driver_plate'], stillJoinedBy: ['driver_plug'], alsoLoose: ['gasket'] },
  { undo: ['driver_plug'], frees: ['driver_plate'] },
  { undo: [1, 2, 3, 4].map((i) => `screw_board_${i}`), frees: [], stillJoinedBy: ['battery_plug', 'mic_plug'] },
  { undo: ['battery_plug', 'mic_plug'], frees: ['board'] },
  { undo: ['screw_bracket_1', 'screw_bracket_2'], frees: ['battery_bracket', 'battery'] },
];

/** Fault switches of buildBigPuck({ faults }). shows = what changes in the shell model. */
export const faults = {
  dead_battery: { shows: [], owner: 'boards modeller (battery)' },
  port_dirt: { shows: ['port_lint'] },
  bad_port: { shows: ['port_tab'], note: 'tab worn and left bent open; the broken port itself is on the board (boards modeller)' },
  worn_buttons: { shows: ['rubber_band', 'button_grime'], note: 'the play bump stays pressed in, dried drink around it' },
  blown_driver: { shows: ['driver_surround', 'driver_cone', 'driver_dust_cap', 'driver_coil_former', 'driver_voice_coil'], note: 'scorched, sits crooked, dust cap dented' },
  worn_seal: { shows: ['gasket', 'screw_plug_3'], note: 'gasket pinched out of its groove at the left back; plug 3 is missing' },
  corrosion: { shows: ['corrosion_deposits', 'screw_top_2', 'screw_board_2', 'screw_board_3'] },
  loose_plug: { shows: [], owner: 'boards modeller (plugs)' },
  // general condition and earlier damage (jobs/01 sections 3.4, 3.6, 3.14)
  cracked_shell: { shows: ['case_shell'], note: 'crack from the edge of the base inward' },
  dented_grille: { shows: ['grille'] },
  torn_surround: { shows: ['driver_surround'] },
  rattling_surround: { shows: ['driver_surround'], note: 'roll come unglued from the frame over a short stretch' },
  missing_screw: { shows: ['screw_top_4'], note: 'left out, with its plug still in place' },
  botched_repair: { shows: ['rubber_band', 'driver_plate', 'screw_top_1', 'botched_glue'], note: 'pry marks in the seam, rounded screw head, hot glue over the gasket' },
};
