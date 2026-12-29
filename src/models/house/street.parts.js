// The view outside: data for street.js. Metres, same space as the garage and the house. Nobody walks here in this stage.
// The ground lies 0.15 m below the garage slab, the road 0.45 m below it. The street runs along x.
const P = Math.PI;
export const GROUND = { yard: -0.15, walk: -0.3, road: -0.45 };
/** Strips along the street, front to back (z). Joe's front wall stands at z = 6.66. */
export const STRIPS = { lawn: [6.7, 13], sidewalk: [13, 14.5], verge: [14.5, 16], kerb: [16, 16.15], road: [16.15, 24.15], kerbFar: [24.15, 24.3], vergeFar: [24.3, 25.8], sidewalkFar: [25.8, 27.3], lawnFar: [27.3, 60] };
export const X = [-45, 60]; // length of the modelled street
export const DRIVEWAY = [0.3, 3.3];

/** Houses: zero on the ground in the middle of the front wall, +z = the side with the front door. kind = one of three houses in street.js. */
export const HOUSES = [
  { name: 'neighbour_left', kind: 'gable', siding: 'siding_yellow', at: [-9.6, GROUND.yard, 5.6], turn: 0 },
  { name: 'across_1', kind: 'cape', siding: 'siding_yellow', at: [-22, 0, 34], turn: P }, { name: 'across_2', kind: 'gable', siding: 'siding_white', at: [-7.5, 0, 33.4], turn: P },
  { name: 'across_3', kind: 'ranch', siding: 'brick_red', at: [8.5, 0, 34.6], turn: P }, { name: 'across_4', kind: 'cape', siding: 'siding_blue', at: [24, 0, 33.8], turn: P }, { name: 'across_5', kind: 'gable', siding: 'siding_yellow', at: [38.5, 0, 34], turn: P },
  { name: 'behind_1', kind: 'gable', siding: 'siding_blue', at: [-6, GROUND.yard, -41], turn: P }, { name: 'behind_2', kind: 'ranch', siding: 'siding_white', at: [11, GROUND.yard, -40], turn: P },
];
/** Trees: [x, z, size, turn]. Each is a model of its own (plants.js). */
export const TREES = [[-3.4, 15.2, 1, 0.4], [14.5, 15.3, 1.08, 2.1], [30, 15.2, 0.95, 3.7], [-18, 25.0, 1.05, 1.2], [1.2, 25.1, 0.92, 5.1], [16.8, 25.0, 1.1, 0.9], [33, 25.1, 1, 2.8], [-1.5, -11, 1.15, 4.2], [12.5, -14, 1.25, 1.9], [4.5, -24, 1.2, 0.2]];
/** Shrubs and hedges: [x, z, turn, [width, height, depth] in millimetres]. Each is a model of its own. */
export const SHRUBS = {
  joe: [[5.65, 7.48, 0, [1150, 820, 860]], [6.9, 7.48, 2.2, [980, 980, 840]], [8.1, 7.48, 4.1, [1220, 700, 900]], [9.9, 7.48, 1, [1080, 900, 800]]],
  across: [[20.6, 32.7, 0.3, [1100, 900, 900]], [22.4, 32.7, 2.1, [1350, 760, 950]], [25.6, 32.7, 4.4, [950, 1150, 900]], [27.4, 32.7, 5.2, [1200, 850, 1000]], [-25, 32.7, 1.1, [1400, 1000, 1100]], [-19, 32.7, 3.6, [1000, 720, 900]]],
  back: [[0.4, -17.9, 1, [1250, 950, 950]], [9.6, -17.8, 3, [1050, 1250, 900]]],
};
/** Two hedges of three lengths: across the road, and beside Joe's front lawn. The number before the size is the ground height. */
export const HEDGES = [0, 1, 2].flatMap((i) => [[-12.6 + i * 2.35, 31.2, 0, -0.05, [2430 + i * 20, 1080 + i * 25, 790 + i * 15]], [16.3, 8.2 + i * 2.35, P / 2, -0.18, [2440 - i * 10, 1130 - i * 30, 780 + i * 25]]]);
export const POLES = [[-26, 25.2], [4.5, 25.2], [35, 25.2]]; // utility poles, x and z
export const LAMPS = [[-11, 25.1], [21, 25.1]];

/** Only these need to cast sun shadows: the near street trees, Joe's own shrubs, the neighbour, the back yard trees and fence. The rest shades nothing Joe can see well. */
export const CASTS_SHADOW = /^(maple_(leaves|trunk)|maple_(2|8|9|10)_(leaves|trunk)|shrub(_[234])?_shrub|neighbour_left_(siding|roof_shingles|trim_paint)|fence)/;
