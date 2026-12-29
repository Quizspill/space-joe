// node src/ui/words.test.mjs
import assert from 'node:assert/strict';
import { readingPlace, testWords } from './words.js';
assert.equal(readingPlace({ red: 'battery+', black: 'battery-' }), 'battery plug');
assert.equal(readingPlace({ red: 'board.battery_2+', black: 'board.battery_2-' }), 'battery 2 socket');
assert.equal(readingPlace({ red: 'driver_1:a', black: 'driver_1.plug:a' }), 'driver 1 terminals to driver 1 plug');
assert.equal(readingPlace({ red: 'port+', black: null }), 'charge port to nothing');
assert.equal(readingPlace({ red: null, black: null }), 'in the air');
assert.equal(testWords({ light: 'on', sound: 'rattle', cable: false, badButtons: ['volume up'] }), 'Cable out. Light on. Buzzes on low notes. Not right: volume up');
console.log('OK');
