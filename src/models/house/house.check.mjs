// Self-check of the house: node src/models/house/house.check.mjs (--list prints every part)
import assert from 'node:assert/strict';
import { boxOf, checkParts, near, walkTest } from '../props/check.js';
import { buildGarage } from '../garage/garage.js';
import * as garage from '../garage/garage.parts.js';
import { buildHouse } from './house.js';
import * as data from './house.parts.js';

const t0 = performance.now(), house = buildHouse(), ms = performance.now() - t0, { parts } = house;
// single-sided on purpose: walls, floors, ceilings; the tub and the washbasin are open shells, their undersides are never seen
const rooms = checkParts(house, { open: /_(wall_(x|z)\d|ceiling|floor)$|^(tub|tub_bowl|vanity_top)$/ });

// real sizes (metres), world directions
for (const [test, want, tol, what] of [
  [/^sofa_(?!pillow)/, [0.92, 0.88, 2.14], 0.03, 'sofa'], [/^tv_(body|screen)/, [0.25, 0.62, 0.964], 0.03, 'TV'], [/^coffee_table_/, [0.55, 0.43, 1.1], 0.01, 'coffee table'],
  [/^fridge_(body|doors)/, [0.68, 1.61, 0.76], 0.05, 'fridge'], [/^worktop_window/, [2.896, 0.137, 0.63], 0.01, 'worktop'], [/^toilet_(bowl|tank|seat)/, [0.73, 0.77, 0.46], 0.04, 'toilet'],
  [/^tub$/, [1.7, 0.402, 0.76], 0.01, 'bathtub'], [/^mattress$/, [1.9, 0.205, 1.37], 0.04, 'mattress'], [/^bedroom_door_leaf$/, [0.756, 2.023, 0.036], 0.004, 'bedroom door'],
]) near(boxOf(parts, test).size, want, tol, what);
for (const [room, { x, z, y, height }] of Object.entries(data.ROOMS)) { const c = boxOf(parts, new RegExp(`^${room}_(floor|ceiling)$`)); near([c.lo[1], c.hi[1]], [y, y + height], 1e-6, `${room} height`); near([boxOf(parts, new RegExp(`^${room}_floor$`)).size[0], boxOf(parts, new RegExp(`^${room}_floor$`)).size[2]], [x[1] - x[0], z[1] - z[0]], 1e-4, `${room} floor`); }
for (const p of parts.filter((q) => data.ROOMS[q.room])) { const b = boxOf([p], /./), { x, z, y, height } = data.ROOMS[p.room]; assert(b.lo[0] > x[0] - 0.2 && b.hi[0] < x[1] + 0.2 && b.lo[2] > z[0] - 0.2 && b.hi[2] < z[1] + 0.2 && b.lo[1] > y - 0.021 && b.hi[1] < y + height + 0.06, `${p.name} sticks out of the ${p.room}`); }

const names = new Set(parts.map((p) => p.name)), P = data.POINTS;
for (const n of [...Object.values(data.DOORS).flatMap((d) => d.parts), ...Object.values(P).flatMap((p) => [p.part, p.hour, p.minute, p.display, p.screen].filter(Boolean))]) assert(names.has(n), `no part ${n}`);
for (const d of Object.values(data.DOORS)) { assert(d.locked || data.FLOORS.some((f) => f.name === d.floor)); assert(parts.some((p) => p.name === `${d.prefix}jamb`)); }
for (const p of Object.values(P)) for (const l of p.lights ?? []) assert(data.LIGHTS[l], `no light ${l}`);
for (const [k, d] of Object.entries(data.DOORS)) for (const n of d.parts) { // hinge in the right place, and it swings into the right room
  const part = parts.find((p) => p.name === n); near(part.position, d.hinge, 0.012, `hinge ${n}`);
  const open = boxOf([{ ...part, rotation: [0, part.rotation[1] + d.open, 0] }], /./), into = data.ROOMS[k === 'front' ? 'living' : k]; assert((open.lo[2] + open.hi[2]) / 2 > into.z[0] && (open.lo[2] + open.hi[2]) / 2 < into.z[1], `${n} opens the wrong way`);
}

// Joe can walk from the garage through the house, with every inside door open (open leaves block too)
const leaf = (d) => { const p = parts.find((q) => q.name === d.parts[0]), b = boxOf([{ ...p, rotation: [0, p.rotation[1] + d.open, 0] }], /./); return { polygon: [[b.lo[0], b.lo[2]], [b.hi[0], b.lo[2]], [b.hi[0], b.hi[2]], [b.lo[0], b.hi[2]]] }; };
const goal = (p) => [p[0], p[2]];
walkTest({
  floors: [...garage.FLOORS, ...data.FLOORS], blocks: [...garage.BLOCKS, ...data.BLOCKS, leaf(data.DOORS.bedroom), leaf(data.DOORS.bathroom), { polygon: [[3.75, 2.515], [4.56, 2.515], [4.56, 2.55], [3.75, 2.55]] }], spawn: goal(garage.POINTS.spawn.at),
  goals: Object.fromEntries([...Object.entries(P).filter(([k]) => ['bed_sleep', 'fridge', 'kitchen_sink', 'cooker', 'washbasin', 'toilet', 'wardrobe'].includes(k)).map(([k, p]) => [k, goal(p.at)]), ...Object.entries(data.DOORS).flatMap(([k, d]) => Object.entries(d.stand).map(([r, p]) => [`${k} door, ${r} side`, goal(p)])), ['hallway', goal(garage.DOORS.garage_to_house.stand.hallway)], ['sofa', [4.95, 4.0]], ['kitchen table', [9.6, 2.6]]]),
});
console.log(`${parts.length} parts, built in ${ms.toFixed(0)} ms\nOK`);
