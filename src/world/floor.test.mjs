// node src/world/floor.test.mjs
import assert from 'node:assert/strict';
import { fits, heightAt, inPolygon, openShare, slide, turnTowards, visibleRooms } from './floor.js';

const box = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const garage = box(0, 0, 4, 3), hall = box(4.1, 0, 6, 3), doorway = box(4, 1, 4.1, 1.9);
const on = (...polygons) => ({ floors: polygons.map((polygon) => ({ y: 0, polygon })), blocks: [] });
const near = (a, b) => assert.ok(Math.abs(a - b) < 0.06, `${a} is not about ${b}`);

assert.ok(inPolygon(garage, 1, 1) && !inPolygon(garage, 5, 1));
assert.ok(fits(on(garage), 1, 1, 0.25) && !fits(on(garage), 0.1, 1, 0.25));

// Straight into a wall stops at the body's radius; at an angle he slides along it
near(slide(on(garage), [2, 1.5], [9, 0], 0.25)[0], 3.75);
{ const [x, z] = slide(on(garage), [3.7, 0.5], [1, 1], 0.25); near(x, 3.75); assert.ok(z > 1.2); }
// One huge step, from a frozen frame, does not jump the wall into the next room
assert.ok(slide(on(garage, hall), [2, 0.5], [3, 0], 0.25)[0] < 4);
// The door strip joins the two rooms, but only where the door is
assert.ok(slide(on(garage, hall, doorway), [3, 1.45], [2, 0], 0.25)[0] > 4.9);
assert.ok(slide(on(garage, hall, doorway), [3, 0.4], [2, 0], 0.25)[0] < 4);
// Two halves of one floor that share an edge are one floor
near(slide(on(box(0, 0, 2, 3), box(2, 0, 4, 3)), [1, 1], [2, 0], 0.25)[0], 3);
// A table corner pokes into the way: he goes round it
{ const [x] = slide(on(box(0, 0, 4, 1), box(0, 1, 1.5, 3)), [1, 2], [2, -2.5], 0.25); assert.ok(x > 1.3); }
// Furniture blocks, and a step on the floor lifts him
const furnished = { floors: [{ y: 0, polygon: garage }, { y: 0.15, polygon: box(3, 1, 4, 2) }], blocks: [box(1.8, 0, 2.2, 1.5)] };
near(slide(furnished, [1, 0.6], [2, 0], 0.25)[0], 1.55);
assert.equal(heightAt(furnished, 1, 1), 0);
assert.equal(heightAt(furnished, 3.5, 1.5), 0.15);
// Not moving, and standing on a spot that does not fit, never gives NaN
assert.deepEqual(slide(on(garage), [1, 1], [0, 0], 0.25), [1, 1]);
assert.deepEqual(slide(on(garage), [9, 9], [0.1, 0], 0.25), [9, 9]);

near(openShare(on(garage), [2, 1.5], [6, 1.5], 0.15), 0.46);
assert.equal(openShare(on(garage), [2, 1.5], [3, 1.5], 0.15), 1);

assert.ok(Math.abs(turnTowards(3, -3, 0.1) - 3.1) < 1e-9, 'the short way round');
assert.equal(turnTowards(0, 0.05, 0.1), 0.05);
// which rooms can be seen
const see = (from, ways) => [...visibleRooms(from, ways)].sort().join();
const doorA = { rooms: ['garage', 'hall'], part: [-0.5, 0, -1, 1] }, doorB = { rooms: ['hall', 'bath'], part: [-0.2, 0.4, -1, 1] };
const street = { rooms: ['bath', 'street'], oneWay: true, part: [-1, 1, -1, 1] };
assert.equal(see(['garage'], [doorA, doorB, street]), 'bath,garage,hall,street');
assert.equal(see(['garage'], [doorA, { ...doorB, part: [0.1, 0.4, -1, 1] }, street]), 'garage,hall', 'the second door is beside what the first one shows');
assert.equal(see(['garage'], [{ ...doorA, part: null }, doorB]), 'garage', 'behind him');
assert.equal(see(['street'], [street]), 'street', 'a window shows nothing from outside');
assert.equal(see(['bath'], [{ rooms: doorA.rooms }, { rooms: doorB.rooms }]), 'bath,garage,hall', 'no picture: everything that is open');
console.log('floor: ok');
