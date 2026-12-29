// node src/ui/meter-display.test.mjs
import assert from 'node:assert/strict';
import { cells } from './meter-display.js';
const read = (text) => { const { minus, digits } = cells(text); return (minus ? '-' : '') + digits.map((d) => d.char + (d.dot ? '.' : '')).join(''); };
assert.equal(read('3.91'), ' 3.91');
assert.equal(read('-0.02'), '- 0.02');
assert.equal(read('−12.5'), '- 12.5');
assert.equal(read('.5'), '  0.5');
assert.equal(read('OL'), '  OL');
assert.equal(read('1.999'), '1.999');
assert.equal(read(''), '    ');
console.log('OK');
