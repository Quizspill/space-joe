// House data for walking, interaction and texturing. Metres, same space as the garage (../garage/garage.parts.js):
// x = 3.6 is the garage's house wall, the street is towards +z, the house floor lies at y = 0.3. Turns are radians about +Y.
const P = Math.PI, Y = 0.3;

/** Rooms, inside faces of the walls. The ceiling is 2.44 m above the floor everywhere.
 * sees = parts of street.js the windows look at; what shows through open passages: PORTALS. */
export const ROOMS = {
  hallway: { x: [3.75, 8.35], z: [1.6, 2.7], y: Y, height: 2.44, sees: [] },
  living: { x: [3.75, 8.35], z: [2.82, 6.5], y: Y, height: 2.44, sees: ['street'] },
  kitchen: { x: [8.47, 11.37], z: [1.6, 6.5], y: Y, height: 2.44, sees: ['street'] },
  bedroom: { x: [3.75, 7.25], z: [-1.9, 1.48], y: Y, height: 2.44, sees: ['backyard'] },
  bathroom: { x: [7.37, 9.07], z: [-0.9, 1.48], y: Y, height: 2.44, sees: ['backyard'] },
};

/** Doors: every listed part has its zero on the hinge line; add `open` (radians) to rotation[1]. stand = where Joe stands on either side.
 * floor = the strip of FLOORS that can only be walked while the door is open; prefix = names of the fixed frame and the leaf together. */
export const DOORS = {
  bedroom: { floor: 'doorway_bedroom', prefix: 'bedroom_door_', parts: ['bedroom_door_leaf', 'bedroom_door_knob'], hinge: [6.278, Y, 1.48], open: -P / 2, between: ['hallway', 'bedroom'], stand: { hallway: [5.9, Y, 1.98], bedroom: [5.75, Y, 0.45] }, width: 0.762 },
  bathroom: { floor: 'doorway_bathroom', prefix: 'bathroom_door_', parts: ['bathroom_door_leaf', 'bathroom_door_knob'], hinge: [7.533, Y, 1.48], open: P / 2, between: ['hallway', 'bathroom'], stand: { hallway: [7.86, Y, 1.98], bathroom: [8.05, Y, 0.55] }, width: 0.66 },
  front: { prefix: 'front_door_', parts: ['front_door_leaf', 'front_door_knob'], hinge: [3.921, Y, 6.5], open: P / 2, between: ['living', 'street'], stand: { living: [4.45, Y, 5.95] }, width: 0.864, locked: 'FUTURE HOOK: stays shut until the town stage' },
};
/** Openings between rooms, for drawing only what can be seen: a door counts as open as soon as it moves. [centre x, z], width. */
export const PORTALS = [
  { rooms: ['garage', 'hallway'], door: 'garage_to_house', at: [3.675, 2.13], width: 0.813 },
  { rooms: ['hallway', 'living'], at: [6.0, 2.76], width: 1.5 }, { rooms: ['hallway', 'kitchen'], at: [8.41, 2.15], width: 0.8 },
  { rooms: ['hallway', 'bedroom'], door: 'bedroom', at: [5.9, 1.54], width: 0.762 }, { rooms: ['hallway', 'bathroom'], door: 'bathroom', at: [7.86, 1.54], width: 0.66 },
];

/** Where furniture stands. size = [across, height, deep] in its own directions; wall = zero is at its back, not its middle. */
export const PLACES = {
  hall_table: { room: 'hallway', at: [4.95, Y, 1.6], turn: 0, size: [0.8, 0.78, 0.27], wall: true },
  sofa: { room: 'living', at: [3.77, Y, 4.0], turn: P / 2, size: [2.15, 0.9, 0.93], wall: true },
  coffee_table: { room: 'living', at: [5.5, Y, 4.0], turn: P / 2, size: [1.1, 0.43, 0.55] },
  tv_bench: { room: 'living', at: [8.33, Y, 4.0], turn: -P / 2, size: [1.32, 0.48, 0.43], wall: true },
  armchair: { room: 'living', at: [7.62, Y, 6.08], turn: -2.36, size: [0.99, 0.9, 0.93], wall: true },
  bookcase: { room: 'living', at: [7.85, Y, 2.82], turn: 0, size: [0.816, 1.53, 0.29], wall: true },
  floor_lamp: { room: 'living', at: [4.02, Y, 5.33], turn: 0, size: [0.42, 1.55, 0.42] },
  plant: { room: 'living', at: [8.06, Y, 5.0], turn: 0.4, size: [0.34, 1.1, 0.34] },
  kitchen_sink_run: { room: 'kitchen', at: [9.92, Y, 6.5], turn: P, size: [2.9, 0.92, 0.64], wall: true },
  cooker: { room: 'kitchen', at: [11.37, Y, 5.491], turn: -P / 2, size: [0.762, 1.1, 0.7], wall: true },
  kitchen_side_run: { room: 'kitchen', at: [11.37, Y, 4.805], turn: -P / 2, size: [0.61, 0.92, 0.64], wall: true },
  fridge: { room: 'kitchen', at: [11.37, Y, 4.09], turn: -P / 2, size: [0.76, 1.7, 0.74], wall: true },
  kitchen_table: { room: 'kitchen', at: [10.4, Y, 2.62], turn: 0, size: [0.95, 0.75, 0.95] },
  kitchen_chair_1: { room: 'kitchen', at: [10.4, Y, 3.2], turn: P, size: [0.5, 0.98, 0.56] },
  kitchen_chair_2: { room: 'kitchen', at: [10.4, Y, 2.05], turn: 0, size: [0.5, 0.98, 0.56] },
  pedal_bin: { room: 'kitchen', at: [8.67, Y, 5.62], turn: P / 2, size: [0.3, 0.64, 0.35] },
  bathtub: { room: 'bathroom', at: [8.22, Y, -0.9], turn: 0, size: [1.7, 0.41, 0.76], wall: true },
  toilet: { room: 'bathroom', at: [9.07, Y, 0.35], turn: -P / 2, size: [0.45, 0.77, 0.71], wall: true },
  vanity: { room: 'bathroom', at: [9.07, Y, 1.16], turn: -P / 2, size: [0.62, 0.93, 0.5], wall: true },
  bed: { room: 'bedroom', at: [3.76, Y, -0.56], turn: P / 2, size: [1.5, 1.0, 2.05], wall: true },
  nightstand: { room: 'bedroom', at: [3.77, Y, 0.5], turn: P / 2, size: [0.47, 0.56, 0.4], wall: true },
  dresser: { room: 'bedroom', at: [7.23, Y, -0.35], turn: -P / 2, size: [0.94, 0.82, 0.49], wall: true },
  telescope: { room: 'bedroom', at: [6.62, Y, -1.35], turn: P + 0.35, size: [0.8, 1.7, 0.8] },
  laundry: { room: 'bedroom', at: [6.98, Y, 0.95], turn: P / 2, size: [0.51, 0.36, 0.38] },
};
const at = (name, [x, y, z]) => { const { at: o, turn } = PLACES[name]; return [o[0] + x * Math.cos(turn) + z * Math.sin(turn), o[1] + y, o[2] - x * Math.sin(turn) + z * Math.cos(turn)].map((v) => Math.round(v * 1e4) / 1e4); };

const sw = (name, a, turn, lights) => ({ at: a, turn, part: `${name}_lever`, on: -0.35, off: 0.35, lights });
export const POINTS = {
  bed_sleep: { at: [4.75, Y, 0.55], turn: -2.5, what: 'stand here to go to bed: the sleep action' },
  bed_lie: { at: at('bed', [-0.33, 0.66, 1.15]), turn: P / 2, head: at('bed', [-0.33, 0.76, 0.34]), what: 'middle of a lying Joe, head towards x = 3.76' },
  bed_sit: { at: at('bed', [-0.62, 0.6, 1.0]), turn: 0, what: 'hips of Joe sitting on the edge of the bed' },
  alarm_clock: { at: at('nightstand', [0.1, 0.56, 0.24]), turn: P / 2, display: 'alarm_time' },
  sofa_seat: { at: at('sofa', [0, 0.47, 0.6]), turn: P / 2, what: 'hips of a seated Joe, facing the TV' },
  armchair_seat: { at: at('armchair', [0, 0.47, 0.6]), turn: -2.36 },
  tv: { at: at('tv_bench', [0, 0.83, 0.2]), turn: -P / 2, screen: 'tv_screen', what: 'middle of the screen' },
  kitchen_seat_1: { at: at('kitchen_chair_1', [0, 0.45, 0]), turn: P }, kitchen_seat_2: { at: at('kitchen_chair_2', [0, 0.45, 0]), turn: 0 },
  fridge: { at: [10.25, Y, 4.09], turn: P / 2, what: 'stand here to eat (daily food)' },
  kitchen_sink: { at: [9.92, Y, 5.55], turn: 0 }, cooker: { at: [10.35, Y, 5.3], turn: P / 2 },
  washbasin: { at: [8.25, Y, 1.0], turn: P / 2 }, toilet: { at: [8.12, Y, 0.35], turn: P / 2 },
  wardrobe: { at: [4.85, Y, 0.95], turn: 0, what: 'closet doors' },
  hall_table_top: { at: at('hall_table', [-0.12, 0.781, 0.14]), turn: 0, what: 'letters, keys' },
  coffee_table_top: { at: at('coffee_table', [0, 0.431, 0]), turn: 0 }, kitchen_table_top: { at: at('kitchen_table', [0, 0.746, 0]), turn: 0 },
  kitchen_clock: { at: [10.6, Y + 1.95, 1.6], turn: 0, hour: 'kitchen_clock_hand_hour', minute: 'kitchen_clock_hand_minute', what: 'set rotation[2] = -angle of each hand' },
  thermostat: { at: [7.05, Y + 1.5, 2.7], turn: P },
  switch_hall: sw('switch_hall', [4.35, Y + 1.2, 1.6], 0, ['hall']),
  switch_living: sw('switch_living', [5.0, Y + 1.2, 6.5], P, ['living']),
  switch_kitchen: sw('switch_kitchen', [8.47, Y + 1.2, 2.78], P / 2, ['kitchen']),
  switch_bathroom: sw('switch_bathroom', [8.36, Y + 1.2, 1.48], P, ['bathroom', 'bathroom_mirror']),
  switch_bedroom: sw('switch_bedroom', [5.36, Y + 1.2, 1.48], P, ['bedroom']),
};
/** Real light should come from here. Lamps with `glow` parts show where the bulb is. */
export const LIGHTS = {
  hall: { at: [6.0, 2.6, 2.15], room: 'hallway' }, living: { at: [6.1, 2.6, 4.5], room: 'living' }, kitchen: { at: [9.9, 2.6, 4.3], room: 'kitchen' },
  bathroom: { at: [8.1, 2.6, 0.6], room: 'bathroom' }, bathroom_mirror: { at: [8.95, 2.33, 1.16], room: 'bathroom' }, bedroom: { at: [5.6, 2.6, -0.3], room: 'bedroom' },
  floor_lamp: { at: [4.02, 1.65, 5.33], room: 'living', switchedAt: 'floor_lamp' }, bedside: { at: at('nightstand', [-0.08, 0.92, 0.2]), room: 'bedroom', switchedAt: 'nightstand' },
};
/** Windows (middle of the opening) and what they look at. */
export const WINDOWS = [
  { room: 'living', at: [5.9, 1.73, 6.5], view: 'street' }, { room: 'living', at: [7.1, 1.73, 6.5], view: 'street' }, { room: 'kitchen', at: [9.92, 1.87, 6.5], view: 'street' },
  { room: 'bedroom', at: [5.4, 1.73, -1.9], view: 'backyard' }, { room: 'bathroom', at: [8.22, 1.9, -0.9], view: 'frosted' },
];

/** Walking: rooms and the thresholds between them, all at y = 0.3. */
const rect = (x, z) => [[x[0], z[0]], [x[1], z[0]], [x[1], z[1]], [x[0], z[1]]];
export const FLOORS = [
  ...Object.entries(ROOMS).map(([name, r]) => ({ name, y: Y, polygon: rect(r.x, r.z) })),
  { name: 'hall_living', y: Y, polygon: rect([5.25, 6.75], [2.69, 2.83]) }, { name: 'hall_kitchen', y: Y, polygon: rect([8.34, 8.48], [1.75, 2.55]) },
  { name: 'doorway_bedroom', y: Y, polygon: rect([5.519, 6.281], [1.47, 1.61]), door: 'bedroom' }, { name: 'doorway_bathroom', y: Y, polygon: rect([7.53, 8.19], [1.47, 1.61]), door: 'bathroom' },
];
export const BLOCKS = Object.entries(PLACES).map(([name, { room, size: [w, h, d], wall }]) => {
  const z = wall ? [0, d] : [-d / 2, d / 2];
  return { name, room, height: h, polygon: [[-w / 2, z[0]], [w / 2, z[0]], [w / 2, z[1]], [-w / 2, z[1]]].map(([x, q]) => { const p = at(name, [x, 0, q]); return [p[0], p[2]]; }) };
}).concat([{ name: 'kitchen_corner', room: 'kitchen', height: 0.92, polygon: rect([10.73, 11.37], [5.87, 6.5]) }, { name: 'closet', room: 'bedroom', height: 2.1, polygon: rect([3.93, 5.27], [1.42, 1.48]) }]);

/** Pictures for the `print_art` atlas, 2 x 2 cells, [column, row], row 0 = bottom. No brands, no real people. */
export const PRINTS = { '0,0': 'night sky with a planet and a small rocket, 1970s poster style (over the bed)', '1,0': 'pine forest and a lake in the morning', '0,1': 'plain drawing of a bicycle, ink on cream', '1,1': 'mountain road in summer (kitchen calendar)' };
