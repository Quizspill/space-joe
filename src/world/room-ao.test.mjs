import assert from 'node:assert/strict';
import { register } from 'node:module';
// three is only needed to draw; the shading itself is plain numbers
register(`data:text/javascript,export const resolve = (s, c, n) => s.startsWith('three') ? { url: 'data:text/javascript,export const float=0,materialAO=0,max=0,min=0,mix=0,positionWorld=0,smoothstep=0,texture=0,vec2=0', shortCircuit: true } : n(s, c);`);
const { apart, footprints } = await import('./room-ao.js');

const block = [[1, 1], [2, 1], [2, 2], [1, 2]];
assert.equal(apart(block, 1.5, 1.5), 0);
assert.ok(Math.abs(apart(block, 2.5, 1.5) - 0.5) < 1e-9);
const { data, width } = footprints([block], [0, 0], [4, 4]);
const at = (x, z) => data[Math.floor(z / 4 * width) * width + Math.floor(x / 4 * width)];
assert.equal(at(3.5, 3.5), 255); // open floor
assert.ok(at(1.5, 1.5) < 120); // under the furniture
assert.ok(at(2.1, 1.5) > at(1.5, 1.5) && at(2.1, 1.5) < 255); // soft edge
console.log('room-ao ok');
