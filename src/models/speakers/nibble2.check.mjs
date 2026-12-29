// Self-check: node src/models/speakers/nibble2.check.mjs
import { buildNibble2 } from './nibble2.js';
import { parts } from './nibble2.parts.js';
import { checkSpeaker } from './check-speaker.mjs';

checkSpeaker(buildNibble2, parts, { core: ['case_rubber'], budget: 250000 });
const screw = buildNibble2({ variant: 'board_b' }).parts.find((p) => p.name === 'screw_board');
if (Math.abs(screw.position[0] - 0.007) > 1e-9) throw new Error('board_b: the board screw did not move');
