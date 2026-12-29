// WORK IN PROGRESS: the model bruiser2.js does not exist yet, so nothing here has been checked against a shape.
// Kathumpo Bruiser II: every part of the shell and drivers, how it is held, the opening order and what each fault changes.
// Millimetres and unit vectors in model space: origin = centre of the size box, +Y up, +Z = front (drivers), +X = end with the port door.
// bruiser2.js should read its positions from here, so data and shape cannot drift apart. Facts: src/data/devices/bluetooth-speakers.js.

export const DIM = {
  size: [198, 64, 51],
  wrapX: [-81, 87],     // fabric wrap and top strip lie between the two rubber ends
  frameX: [-85, 88.6],
  faceZ: 19,            // front and back face of the frame
  frameY: [-28, 23.5],
  driverX: 52, driverY: -2.25, earAt: 17.2,
};

const { driverX, driverY, earAt, faceZ } = DIM;
const screw = (id, i, position, out, length, head, holds, into, hiddenUnder) => ({
  name: `screw_${id}_${i + 1}`, sheet: id, drive: 'PH00', type: 'pan head, self-tapping', head, headHeight: 1.2, thread: 1.8, length,
  position, out, turnsToLoosen: Math.round((length - 1.2) / 0.7), holds, into, hiddenUnder,
});
const rows = (xs, zs) => zs.flatMap((z) => xs.map((x) => [x, z]));

/** position = middle of the top of the head; out = the way it comes out. */
export const screws = [
  ...rows([-72, -31, 31, 78], [9, -9]).map(([x, z], i) => screw('wrap', i, [x, -31.1, z], [0, -1, 0], 7.9, 3.4, 'grille_core', 'frame', 'foot')),
  ...[...rows([-77, 0, 80], [16.8]), ...rows([-77, -27, 27, 80], [-16.8])].map(([x, z], i) => screw('top', i, [x, 26, z], [0, 1, 0], 8, 3.1, 'top_plate', 'frame', 'grille_core')),
  ...rows([-74, 0, 74], [11, -11]).map(([x, z], i) => screw('board', i, [x, 23.2, z], [0, -1, 0], 7.3, 3.1, 'board', 'top_plate', 'top_plate')),
  ...[1, -1].flatMap((s) => [16.5, -16.5].map((y) => [82, y, s * (faceZ + 1.2)])).map((p, i) => screw('port', i, p, [0, 0, Math.sign(p[2])], 7.8, 3.1, 'port_box', 'frame', 'grille_core')),
  ...[16.5, -16.5].map((y, i) => screw('port_box', i, [68.8, y, 0], [-1, 0, 0], 7.8, 3.1, 'port_lid', 'port_box', 'the port module (from inside)')),
  ...[-1, 1].flatMap((s) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => [s * driverX + a * earAt, driverY + b * earAt, faceZ + 2.07]))
    .map((p, i) => screw('driver', i, p, [0, 0, 1], 9.6, 3.4, i < 4 ? 'driver_1_basket' : 'driver_2_basket', 'frame', 'grille_core')),
];

export const clips = []; // this speaker is held by screws, glue and tight fits only

export const buttons = [{ name: 'power', x: -60, r: 5.2 }, { name: 'volume_down', x: -22, r: 5.2 }, { name: 'play', x: 0, r: 6.2 }, { name: 'volume_up', x: 22, r: 5.2 }]
  .map((b) => ({ ...b, position: [b.x, 32, 0], press: [0, -1, 0], travel: 0.6, part: 'top_skin' }));

/** Named places where the board, battery, port module, microphone and cables (boards modeller) meet the shell. */
export const mounts = {
  board_centre: { position: [0, 25, 0], axis: [0, 1, 0], size: [156, 1.2, 27.6], note: 'middle of its thickness; parts under it at most 4 mm high for |x| 30 to 76 (drivers), 14 mm in the middle' },
  ...Object.fromEntries(rows([-74, 0, 74], [11, -11]).map(([x, z], i) => [`board_boss_${i + 1}`, { position: [x, 25.7, z], axis: [0, -1, 0] }])),
  ...Object.fromEntries(buttons.map((b) => [`switch_${b.name}`, { position: [b.x, 28.5, 0], axis: [0, 1, 0] }])),
  light_ring: { position: [0, 28.4, 0], axis: [0, 1, 0], radius: 7.4 },
  battery_centre: { position: [0, 0, 0], axis: [1, 0, 0], diameter: 18.6, length: 66 },
  mic_seat: { position: [40, 26.6, 0], axis: [0, 1, 0], diameter: 6 },
  port_centre: { position: [90, 0, 0], axis: [1, 0, 0], inside: [18.4, 26.4, 18.4], note: 'box inside from x 70.2 to 88.6; mouths: USB-C y +8, jack y 0, card slot y -8.5' },
  ribbon_slot: { position: [70, 11, 0], axis: [-1, 0, 0], size: [12, 2] },
  ...Object.fromEntries([-1, 1].flatMap((s) => [1, -1].map((q) => [`driver_${s < 0 ? 1 : 2}_terminal_${q > 0 ? 'plus' : 'minus'}`, { position: [s * driverX + q * 3.4, driverY - 19.85, faceZ - 7], axis: [0, -1, 0] }]))),
};

/** sheet = the part of the device sheet this belongs to (scrapping and stock use that id). */
export const parts = [
  { name: 'foot', sheet: 'foot', what: 'long rubber pad with grip bars, dimples over the screw heads', heldBy: ['foot_glue'], release: [0, -1, 0] },
  { name: 'foot_glue', sheet: 'grille', what: 'film of contact glue left on the wrap', heldBy: ['sticks to grille_core'] },
  { name: 'fabric', sheet: 'grille', what: 'rough woven cloth round front and back', heldBy: ['glued over grille_core'] },
  { name: 'grille_core', sheet: 'grille', what: 'stiff plastic wrap with punched front and back', heldBy: ['screw_wrap_1..8'], release: [0, -1, 0] },
  { name: 'top_skin', sheet: 'top', what: 'one-piece rubber strip with four buttons', heldBy: ['glued on top_plate'] },
  { name: 'light_ring', sheet: 'top', what: 'milky ring round the big button', heldBy: ['pressed into top_plate'] },
  { name: 'top_plate', sheet: 'top', what: 'plastic strip with seven ears and six board posts', heldBy: ['screw_top_1..7'], release: [0, 1, 0] },
  { name: 'mic_cup', sheet: 'top', what: 'rubber cup for the microphone', heldBy: ['pressed onto top_plate'] },
  { name: 'port_box, port_lid', sheet: 'port_module', what: 'plastic box round the port board', heldBy: ['screw_port_1..4', 'screw_port_box_1..2 close it'], release: [-1, 0, 0] },
  { name: 'driver_1_*, driver_2_*', sheet: 'driver', what: 'surround, cone, dust_cap, coil_former, voice_coil, spider, basket, front_plate, magnet, back_plate, terminal_strip, terminals, leads, terminal_solder', heldBy: ['screw_driver_1..4 (left)', 'screw_driver_5..8 (right)'], release: [0, 0, 1] },
  { name: 'frame', sheet: 'frame', what: 'inner tub with battery cradle and all screw posts', heldBy: ['everything else mounts to it'] },
  { name: 'radiator_surround, radiator_plate, radiator_weight', sheet: 'frame', what: 'long oval passive radiator facing the back', heldBy: ['glued into the frame'] },
  { name: 'end_cap_left, end_cap_right', sheet: 'frame', what: 'thick rubber ends with raised corner bumpers', heldBy: ['glued over the ends of the frame'] },
  { name: 'port_door', sheet: 'frame', what: 'thick rubber door over the ports', heldBy: ['hinge at its back edge', 'plug on its inside is a press fit'], release: [1, 0, 0] },
  { name: 'loop, loop_stitches', sheet: 'loop', what: 'wide strap with a stitched edge', heldBy: ['loop_pins'] },
  { name: 'loop_pins', sheet: 'loop', what: 'two steel pins through the strap ends', heldBy: ['clamped behind the end wall of the frame'], release: [0, 0, 1] },
];

export const connectors = [
  { name: 'battery_plug', joins: ['battery', 'board'], owner: 'boards modeller' },
  { name: 'driver_1_plug', joins: ['driver_1_terminals', 'board'], owner: 'boards modeller' },
  { name: 'driver_2_plug', joins: ['driver_2_terminals', 'board'], owner: 'boards modeller' },
  { name: 'port_ribbon', joins: ['port_module', 'board'], owner: 'boards modeller' },
  { name: 'port_power_plug', joins: ['port_module', 'board'], owner: 'boards modeller' },
];

export const glue = [
  { name: 'foot_glue', between: ['foot', 'grille_core'], strength: 'peels off with a pry tool, can be stuck back' },
  { name: 'fabric_glue', between: ['fabric', 'grille_core'], strength: 'strong, not opened in a normal repair' },
  { name: 'end_glue', between: ['end_cap_left', 'end_cap_right', 'frame'], strength: 'strong, not opened in a normal repair' },
  { name: 'port_silicone', between: ['port_box', 'cables'], strength: 'soft blob, owner boards modeller' },
];

const all = (id, n) => Array.from({ length: n }, (_, i) => `screw_${id}_${i + 1}`);
/** Same order as `steps` in the device sheet: what each step undoes and frees. */
export const order = [
  { undo: ['foot_glue'], frees: ['foot'] },
  { undo: all('wrap', 8), frees: ['grille_core', 'fabric'] },
  { undo: all('top', 7), frees: ['top_plate'], stillJoinedBy: connectors.map((c) => c.name) },
  { undo: connectors.map((c) => c.name), frees: ['port_ribbon', 'top_plate', 'top_skin', 'light_ring', 'mic_cup'] },
  { undo: [], frees: ['battery'] },
  { undo: all('board', 6), frees: ['board'] },
  { undo: all('port', 4), frees: ['port_box', 'port_lid', 'loop_pins', 'loop', 'loop_stitches'] },
  { undo: all('port_box', 2), frees: ['port_lid'] },
  { undo: all('driver', 8), frees: ['driver_1_*', 'driver_2_*'] },
];

/** Fault switches of buildBruiser2({ faults }). shows = what changes in the shell model. */
export const faults = {
  dead_battery: { shows: [], owner: 'boards modeller (battery)' },
  port_dirt: { shows: ['port_lint'] },
  bad_port: { shows: ['port_door'], note: 'door worn, no longer stays shut; the broken port itself is on the port board (boards modeller)' },
  loose_plug: { shows: [], owner: 'boards modeller (plugs)' },
  worn_buttons: { shows: ['top_skin', 'button_grime'], note: 'the big button stays pressed in, dried drink around it' },
  blown_driver: { shows: ['surround', 'cone', 'dust_cap', 'coil_former', 'voice_coil'].map((n) => `driver_1_${n}`), note: 'scorched, sits crooked, dust cap dented' },
  corrosion: { shows: ['port_door', 'corrosion_deposits', 'screw_port_1', 'screw_port_2', 'screw_port_box_2', 'screw_top_3'], note: 'port door hangs open, green crust around the ports and rust near them' },
  dead_board: { shows: [], owner: 'boards modeller (board)' },
  // general condition and earlier damage (jobs/01 sections 3.4, 3.6, 3.14)
  cracked_shell: { shows: ['grille_core'], note: 'the wrap was spread too wide: crack from its front edge, only seen with the cloth or the wrap off' },
  torn_fabric: { shows: ['fabric', 'torn_threads'], note: 'tear at the front near the right end, plastic shows through' },
  torn_surround: { shows: ['driver_2_surround'] },
  rattling_surround: { shows: ['radiator_surround'], note: 'the radiator rubber came unglued from the frame over a short stretch' },
  missing_screw: { shows: ['screw_wrap_6'] },
  botched_repair: { shows: ['foot', 'screw_wrap_2', 'botched_glue'], note: 'pad stuck back crooked with hot glue, one corner curls up; one screw head rounded out' },
};
