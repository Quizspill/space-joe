// Self-check: node src/models/speakers/squareLoop.check.mjs
import { buildSquareLoop } from './squareLoop.js';
import { parts } from './squareLoop.parts.js';
import { checkSpeaker } from './check-speaker.mjs';

checkSpeaker(buildSquareLoop, parts, { core: ['body', 'back_plate'], budget: 220000 });
