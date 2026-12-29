// Self-check of the garage: node src/models/garage/garage.check.mjs (--list prints every part)
import assert from 'node:assert/strict';
import { boxOf, checkParts, near, walkTest } from '../props/check.js';
import { buildGarage } from './garage.js';
import * as data from './garage.parts.js';

const t0 = performance.now(), garage = buildGarage(), ms = performance.now() - t0, { parts } = garage;
// single-sided on purpose: wall, floor and ceiling faces, flat pictures, rolled tracks and can labels (their backs are never seen)
const rooms = checkParts(garage, { open: /^(wall_(x|z)\d|ceiling|floor|floor_stains|garage_door_tracks|.*_slots|paint_\d_label)$/ });

near(boxOf(parts, /^table_/).size, [0.7, 0.75, 1.4], 0.003, 'table');
near(boxOf(parts, /^chair_/).size, [0.5, 0.95, 0.5], 0.08, 'chair');
near(boxOf(parts, /^garage_door_section/).size, [2.434, 2.131, 0.047], 0.004, 'garage door');
near(boxOf(parts, /^house_door_leaf/).size, [0.036, 2.023, 0.807], 0.004, 'house door');
near(boxOf(parts, /^shelf_left_/).size, [1.206, 1.83, 0.456], 0.006, 'shelf');
near(boxOf(parts, /^ceiling$/).size, [3.7, 0, 6.6], 1e-6, 'ceiling'); // 50 mm lap over every wall
near(boxOf(parts, /^ceiling$/).lo, [-0.05, 2.6, -0.05], 1e-6, 'ceiling height');

const prefixes = { hose: /^hose/, ladder: /^ladder/, steps: /^step_/, tool_rack: /^(rack|broom|spade|snow|rake)_/ };
for (const [name, { at, turn, size: [w, h, d] }] of Object.entries(data.PLACES)) { // every group stays inside the footprint used for walking
  const b = boxOf(parts, prefixes[name] ?? new RegExp(`^${name}_`)), c = Math.abs(Math.cos(turn)), s = Math.abs(Math.sin(turn));
  if (['steps', 'tool_rack'].includes(name)) continue; // stand against the wall: zero is at their back
  assert(b.size[0] <= w * c + d * s + 0.012 && b.size[2] <= w * s + d * c + 0.012 && b.size[1] <= h + 0.02, `${name}: ${b.size} does not fit ${[w, h, d]} at ${at}`);
}
const names = new Set(parts.map((p) => p.name)), P = data.POINTS;
for (const n of [...Object.values(data.DOORS).flatMap((d) => d.parts), ...data.GARAGE_DOOR.sections, P.light_switch.part, P.garage_door_button.part, P.wall_clock.hour, P.wall_clock.minute]) assert(names.has(n), `no part ${n}`);
for (const n of data.DOORS.garage_to_house.parts) near(parts.find((p) => p.name === n).position, data.DOORS.garage_to_house.hinge, 0.012, `hinge of ${n}`);
near(boxOf(parts, /^bike_hook$/).lo, [3.38, 1.95, 4.29], 0.02, 'bike hook');
assert.equal(data.LABELS.length, 16);

// (the way through the house door is tested in ../house/house.check.mjs)
walkTest({ floors: data.FLOORS, blocks: data.BLOCKS, spawn: [P.spawn.at[0], P.spawn.at[2]], goals: Object.fromEntries([['table', P.table.at], ['house door', data.DOORS.garage_to_house.stand.garage], ['light switch', [3.3, 0, 1.42]], ['shelves', [1.9, 0, 0.8]], ['breaker panel', [3.2, 0, 3.35]], ['bike hook', [3.1, 0, 4.3]], ['garage door', [1.8, 0, 6.1]]].map(([k, p]) => [k, [p[0], p[2]]])) });
assert(rooms.garage.triangles < 400000, 'over budget');
console.log(`${parts.length} parts, built in ${ms.toFixed(0)} ms\nOK`);
