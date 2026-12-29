// Self-check: node src/models/speakers/bigPuck.check.mjs
import { bluetoothSpeakers } from '../../data/devices/bluetooth-speakers.js';
import { buildBigPuck } from './bigPuck.js';
import * as data from './bigPuck.parts.js';
import { checkSpeaker } from './check-b.mjs';

checkSpeaker({ build: buildBigPuck, sheet: bluetoothSpeakers.find((s) => s.model === 'bigPuck'), data, whole: [90, 51, 90] });
