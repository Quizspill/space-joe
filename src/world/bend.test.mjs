// node src/world/bend.test.mjs
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
registerHooks({ resolve: (name, context, next) => next(name === 'three' ? new URL('../../vendor/three/three.core.js', import.meta.url).href : name, context) });
const { bendable, shareAlong } = await import('./bend.js');
const THREE = await import('three');

const line = [[0, 0, 0], [1, 0, 0], [1, 1, 0]];
assert.equal(shareAlong(line, [0, 0.1, 0]), 0);
assert.equal(shareAlong(line, [0.9, -0.2, 0]), 0.45);
assert.equal(shareAlong(line, [1.1, 2, 0]), 1);

const geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 1, 0]), 3));
geometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1]), 3));
const end = (x) => ({ pos: new THREE.Vector3(x, 0, 0), turn: new THREE.Quaternion() }), bend = bendable([{ geometry }], line), at = () => [...geometry.attributes.position.array];
bend(end(0), end(5));
assert.deepEqual(at(), [0, 0, 0, 6, 1, 0], 'each end stays with its own part');
bend(end(0), end(0));
assert.deepEqual(at(), [0, 0, 0, 1, 1, 0], 'and goes back to exactly its old shape');
console.log('bend: ok');
