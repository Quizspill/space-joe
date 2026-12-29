// Self-check of the street: node src/models/house/street.check.mjs (--list prints every part)
import assert from 'node:assert/strict';
import { boxOf, checkParts, near } from '../props/check.js';
import { buildStreet } from './street.js';
import { CASTS_SHADOW, HOUSES, STRIPS } from './street.parts.js';
import { ROOM } from '../garage/garage.parts.js';
import { ROOMS } from './house.parts.js';

const t0 = performance.now(), street = buildStreet(), ms = performance.now() - t0, { parts } = street;
// single-sided on purpose: leaves and grass (two-sided material), lawns and road, lapped boards, slats and shingles (closed by the walls behind them)
const OPEN = /leaves$|grass$|lawn$|_road$|siding$|roof_shingles$|shutter$|paper_white$/;
const rooms = checkParts(street, { open: OPEN });
near(boxOf(parts, /^street_road$/).size, [null, null, STRIPS.road[1] - STRIPS.road[0]], 0.01, 'road');
near(boxOf(parts, /^utility_pole$/).size, [null, 9.8, 2.5], 0.1, 'utility pole');
near(boxOf(parts, /^hydrant_/).size, [0.42, 0.73, 0.42], 0.1, 'hydrant');
near(boxOf(parts, /^mailbox_mail/).size, [0.2, 1.63, 0.6], 0.1, 'mailbox');
const maple = boxOf(parts, /^maple_/); assert(maple.size[1] > 6.5 && maple.size[1] < 11, `maple ${maple.size}`);
for (const h of HOUSES) { const b = boxOf(parts, new RegExp(`^${h.name}_`)); assert(b.size[1] > 4 && b.size[1] < 11 && b.size[0] < 16 && b.size[2] < 17, `${h.name} ${b.size}`); }
for (const p of parts.filter((q) => !/lawn|grass|wire/.test(q.name))) { const b = boxOf([p], /./); assert(!(b.hi[0] > 0 && b.lo[0] < 11.5 && b.hi[2] > 0.1 && b.lo[2] < 6.6), `${p.name} stands inside Joe's house`); }
for (const r of [ROOM, ...Object.values(ROOMS)].flatMap((q) => q.sees)) assert(rooms[r], `no part of the view ${r}`);
assert(rooms.street.triangles < 95000 && rooms.backyard.triangles < 85000, 'the light street got heavy');
assert(parts.some((p) => CASTS_SHADOW.test(p.name)));
const full = checkParts(buildStreet({ full: true }), { open: OPEN }); assert(full.street.triangles > 400000);
console.log(`${parts.length} parts, built in ${ms.toFixed(0)} ms\nOK`);
