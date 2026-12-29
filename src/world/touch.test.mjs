// node src/world/touch.test.mjs
import assert from 'node:assert/strict';
import { inputFor } from './touch.js';

const p = (x, y) => ({ x, y }), act = (action, start, now, last = start) => ({ action, start, now, last });
const see = { at: p(100, 100), out: p(0, -1), mmPerPx: 0.1, lean: 0 };
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} is not ${b}`);

// a quarter circle anticlockwise loosens (+), clockwise tightens (-)
near(inputFor(act('turn', p(200, 100), p(100, 0)), see).turn, Math.PI / 2);
near(inputFor(act('turn', p(100, 0), p(200, 100)), see).turn, -Math.PI / 2);
assert.equal(inputFor(act('turn', p(200, 100), p(200, 100)), see).tilt, 0);
assert.equal(inputFor(act('turn', p(200, 100), p(200, 100)), { ...see, lean: Math.PI / 2 }).tilt, 1);
// lifting: only the way out counts, pulling sideways tilts it
near(inputFor(act('lift', p(0, 0), p(0, -50)), see).mm, 5);
near(inputFor(act('lift', p(0, 0), p(0, 50)), see).mm, 0);
near(inputFor(act('lift', p(0, 0), p(50, -50)), see).tilt, 45);
near(inputFor(act('lift', p(0, 0), p(0, -50)), { ...see, out: p(0.02, 0) }).mm, 5); // seen from above
// prying: 30 degrees from the seam on either side
for (const side of [1, -1]) near(inputFor(act('pry', p(0, 0), p(side * Math.cos(Math.PI / 6) * 100, -50)), see).angle, 30);
// a part snaps home when it is close, and is not pressed before that
assert.deepEqual(inputFor(act('place', p(0, 0), p(200, 100)), { ...see, seat: p(100, 100) }), { offset: 10, tilt: 1, press: 0 });
near(inputFor(act('place', p(0, 0), p(110, 100)), { ...see, seat: p(100, 100) }).offset, 0.1);
// plugs: straight out, straight in
near(inputFor(act('unplug', p(0, 0), p(0, -110)), see).pull, 0.5);
near(inputFor(act('unplug', p(0, 0), p(0, -110)), see).angle, 0);
near(inputFor(act('plugin', p(0, 0), p(0, 110)), see).angle, 0);
assert.equal(inputFor(act('latch', p(0, 0), p(0, -90)), see).flip, 1);
assert.equal(inputFor(act('latch', p(0, 0), p(0, -90)), { ...see, open: true }).flip, 0);
assert.equal(inputFor(act('probe', p(0, 0), p(0, 0)), see).steady, 1);
assert.throws(() => inputFor(act('jump', p(0, 0), p(0, 0)), see), RangeError);
console.log('touch: ok');
