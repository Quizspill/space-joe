// node src/ui/format.test.mjs
import assert from 'node:assert/strict';
import { esc, money, longDate, savedWhen, dayProgress } from './format.js';

assert.equal(money(0), '$0');
assert.equal(money(1340), '$1,340');
assert.equal(money(12.5), '$12.50');
assert.equal(money(0.1 + 0.2), '$0.30');
assert.equal(money(-5), '−$5');
assert.equal(money(-0.001), '$0');
assert.equal(longDate('2027-06-07'), 'Monday 7 June');
assert.equal(longDate('2028-02-29'), 'Tuesday 29 February');
assert.equal(esc('<img src="x">'), '&#60;img src=&#34;x&#34;&#62;');
const now = new Date(2027, 0, 3, 22, 0);
assert.equal(savedWhen(new Date(2027, 0, 3, 21, 40), now), 'today at 21:40');
assert.equal(savedWhen(new Date(2026, 11, 29, 9, 5), now), '29 December 2026 at 09:05');
assert.equal(savedWhen('nonsense', now), '');
assert.equal(dayProgress(7, 0, 7, 16), 0);
assert.equal(dayProgress(15, 0, 7, 16), 0.5);
assert.equal(dayProgress(23, 0, 7, 16), 1);
console.log('OK');
