// Garage data for walking, interaction and texturing. Metres, garage space: x = 0 is the outside wall (window side), x = 3.6 the house wall,
// z = 0 the back wall, z = 6.5 the inside of the street wall, y = 0 the slab. The house and the street models use the same space.
// Turns are radians about +Y. garage.js places the models from this file, so points and shapes cannot drift apart.
const P = Math.PI;

export const ROOM = { x: [0, 3.6], z: [0, 6.5], y: 0, height: 2.6, sees: ['side', 'street'] };
export const HOUSE_FLOOR = 0.3; // the house floor is two steps up from the slab

/** Where each group stands. size = [across, height, deep] in its own directions; solid ones block walking. */
export const PLACES = {
  table: { at: [0.375, 0, 2.3], turn: P / 2, size: [1.4, 0.76, 0.7], solid: true },
  chair: { at: [0.93, 0, 2.3], turn: -P / 2, size: [0.5, 0.98, 0.56], solid: true, movable: true },
  shelf_left: { at: [0.68, 0, 0.25], turn: 0, size: [1.21, 1.84, 0.46], solid: true },
  shelf_right: { at: [1.96, 0, 0.25], turn: 0, size: [1.21, 1.84, 0.46], solid: true },
  dustbin: { at: [3.3, 0, 0.32], turn: 0.4, size: [0.52, 0.7, 0.52], solid: true },
  cooler: { at: [0.27, 0, 4.0], turn: P / 2, size: [0.55, 0.36, 0.33], solid: true },
  bucket: { at: [0.24, 0, 3.52], turn: 0.7, size: [0.32, 0.3, 0.32], solid: true },
  ladder: { at: [0.1, 0, 4.78], turn: P / 2, size: [0.5, 1.53, 0.17], solid: true },
  hose: { at: [0.012, 1.95, 5.55], turn: P / 2, size: [0.48, 1.05, 0.2], solid: false },
  tool_rack: { at: [3.6, 0, 5.72], turn: -P / 2, size: [1.45, 1.9, 0.22], solid: true },
  steps: { at: [3.6, 0, 2.13], turn: -P / 2, size: [1.0, 0.3, 0.32], solid: false },
};

// Table points, table space (zero on the floor under the middle, +z = the side Joe sits on, +x = his right hand).
export const TABLE_POINTS = {
  work: [0, 0.75, 0.12],              // middle of the work area: the device on the bench goes here
  lamp_mount: [-0.58, 0.75, -0.22],   // foot of the desk lamp, arm reaching towards +x
  tool_area: [0.42, 0.75, 0.1],       // screwdriver set, pry tool and multimeter lie here
  notes: [-0.38, 0.75, 0.14],         // repair notes sheet
  parts_tray: [0.36, 0.75, -0.2],     // screws and lifted-out parts
  drop_1: [-0.08, 0.75, -0.18],       // an arriving device (largest speaker: 0.2 x 0.14 x 0.09)
  drop_2: [0.14, 0.75, -0.18],
  power_outlets: [-0.27, 0.784, -0.29], // top of the power strip
};
const inRoom = ({ at, turn }, [x, y, z]) => [at[0] + x * Math.cos(turn) + z * Math.sin(turn), at[1] + y, at[2] - x * Math.sin(turn) + z * Math.cos(turn)].map((v) => Math.round(v * 1e4) / 1e4);

export const POINTS = {
  spawn: { at: [1.95, 0, 3.3], turn: -2.2, what: 'Joe starts a new game here, looking at the table' },
  table: { at: [1.45, 0, 2.3], turn: -P / 2, what: 'stand here to sit down at the table' },
  chair_seat: { at: [0.93, 0.45, 2.3], turn: -P / 2, what: 'hips of a seated Joe, facing the table' },
  bench_eye: { at: [0.8, 1.2, 2.3], look: [0.47, 0.76, 2.3], what: 'eyes for the first-person bench view' },
  ...Object.fromEntries(Object.entries(TABLE_POINTS).map(([k, p]) => [`table_${k}`, { at: inRoom(PLACES.table, p), turn: PLACES.table.turn }])),
  shelf_drop_1: { at: [2.3, 0.976, 0.27], turn: 0, what: 'free spot on the right shelf for a device' },
  shelf_drop_2: { at: [2.05, 0.976, 0.27], turn: 0, what: 'free spot on the right shelf for a device' },
  old_speaker_box: { at: [1.66, 0.978, 0.25], turn: 0, inside: [0.33, 0.2, 0.26], what: "inside of the open box: Joe's own old speaker starts here" },
  cable_tub: { at: [2.28, 0.57, 0.25], turn: 0, what: 'tub of old cables' },
  bike_hook: { at: [3.42, 1.96, 4.3], turn: -P / 2, what: 'the front wheel rim hangs here, bike upright against the wall' },
  light_switch: { at: [3.6, 1.42, 1.5], turn: -P / 2, part: 'light_switch_lever', on: -0.35, off: 0.35, lights: ['ceiling_light', 'opener_light'] },
  garage_door_button: { at: [3.6, 1.42, 1.34], turn: -P / 2, part: 'door_button' },
  breaker_panel: { at: [3.6, 1.45, 3.35], turn: -P / 2 },
  wall_clock: { at: [2.98, 2.05, 0], turn: 0, hour: 'wall_clock_hand_hour', minute: 'wall_clock_hand_minute', what: 'set rotation[2] = -angle of each hand' },
  window: { at: [0, 1.6, 2.3], turn: P / 2 },
};
/** Light sources: where real light should come from. */
export const LIGHTS = {
  ceiling_light: { at: [1.35, 2.47, 2.0], size: [1.2, 0.1], what: 'two 1.2 m tubes along x, cool white' },
  opener_light: { at: [1.8, 2.24, 3.02], what: 'bulb of the door opener, warm white' },
};

/** Doors: every listed part has its zero on the hinge line; add `open` (radians) to rotation[1]. */
export const DOORS = {
  garage_to_house: { floor: 'doorway', prefix: 'house_door_', parts: ['house_door_leaf', 'house_door_knob'], hinge: [3.75, 0.3, 2.5335], open: P / 2, between: ['garage', 'hallway'], stand: { garage: [3.05, 0, 2.13], hallway: [4.75, 0.3, 2.13] }, width: 0.813 },
};
/** Sectional door: section k (0 = bottom) slides along `path` (z, y of the roller line). FUTURE HOOK: town stage opens it. */
export const GARAGE_DOOR = {
  sections: ['garage_door_section_1', 'garage_door_section_2', 'garage_door_section_3', 'garage_door_section_4'], sectionHeight: 0.533, opening: { x: [0.58, 3.02], y: [0, 2.13] },
  path: { x: 1.8, z: 6.44, bendCentre: [6.13, 2.0], radius: 0.31, railHeight: 2.31, railEnd: 3.6 }, handle: [1.8, 0.62, 6.44],
};

/** Walking. Heights differ, so each floor has its y; step from one to the next. */
export const FLOORS = [
  { name: 'slab', y: 0, polygon: [[0, 0], [3.6, 0], [3.6, 6.5], [0, 6.5]] },
  { name: 'step', y: 0.15, polygon: [[3.28, 1.63], [3.6, 1.63], [3.6, 2.63], [3.28, 2.63]] },
  { name: 'doorway', y: 0.3, polygon: [[3.59, 1.7235], [3.76, 1.7235], [3.76, 2.5365], [3.59, 2.5365]] },
];
export const BLOCKS = Object.entries(PLACES).filter(([, p]) => p.solid).map(([name, p]) => {
  const [w, h, d] = p.size, polygon = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([x, z]) => { const q = inRoom(p, [x, 0, z]); return [q[0], q[2]]; });
  if (name === 'tool_rack') return { name, height: h, polygon: [[3.38, 4.99], [3.6, 4.99], [3.6, 6.45], [3.38, 6.45]] };
  return { name, height: h, polygon, ...(p.movable && { movable: true }) };
});

/** Texts for the `box_labels` atlas: 4 x 4 cells, cell 0 = bottom left, 3 = bottom right, 4 = the row above. No brands. */
export const LABELS = [
  'XMAS LIGHTS', "JOE'S OLD STUFF", 'CABLES (MISC)', 'CAMPING',
  'BOOKS / SCHOOL', 'KITCHEN - KEEP', 'TOOLS?', 'WINTER',
  'paint can: INTERIOR EGGSHELL, "Cream" (label wraps round the can)', 'paint can: CEILING FLAT WHITE', 'paint can: EXTERIOR, "Porch Grey"', 'breaker list (handwritten: kitchen, bath, garage ...)',
  'kitchen wall calendar, June', 'cereal and food packet fronts', 'flour / sugar / coffee canister labels', 'medicine and shampoo labels',
];
