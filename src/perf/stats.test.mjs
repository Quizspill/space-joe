// Run: node src/perf/stats.test.mjs
import assert from 'node:assert/strict';
import { frameStats, combine, winner, countCodeLines, QUEUE } from './stats.js';

const s = frameStats([...Array(98).fill(10), 50, 100]);
assert.equal(s.median, 10);
assert.equal(s.low, 20);
assert.equal(s.worst, 100);
assert.ok(Math.abs(s.fps - 100000 / 1130) < 1e-9);
assert.equal(frameStats([]), null);
assert.equal(combine([{ config: 0, library: 'three', error: 'boom' }], 0, 'three').error, 'boom');
assert.equal(winner(60, 59.5, 1), null);
assert.equal(winner(60, 30, 1), 0);
assert.equal(winner(5, 2, -1), 1);
assert.equal(countCodeLines("/** a\n * b\n */\n\n// c\nconst a = '*/*'; // d\n  /* e */\nx();"), 2);
assert.equal(QUEUE.length, 16);
console.log('stats ok');
