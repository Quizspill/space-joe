// Run: node src/perf/stats.test.mjs
import assert from 'node:assert/strict';
import { frameStats, combine, summaryText, QUEUE } from './stats.js';

const s = frameStats([...Array(98).fill(10), 50, 100]);
assert.equal(s.median, 10);
assert.equal(s.low, 20);
assert.equal(s.worst, 100);
assert.ok(Math.abs(s.fps - 100000 / 1130) < 1e-9);
assert.equal(frameStats([]), null);
assert.equal(combine([{ config: 0, error: 'boom' }], 0).error, 'boom');
assert.equal(QUEUE.length, 8);
assert.match(summaryText({ runs: [{ config: 0, deltas: [10, 10], load: 1000, build: 5 }] }), /Average frames per second \| 100\.0/);
console.log('stats ok');
