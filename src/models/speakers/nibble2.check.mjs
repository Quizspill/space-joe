// Self-check: node src/models/speakers/nibble2.check.mjs
import { buildNibble2 } from './nibble2.js';
import { parts } from './nibble2.parts.js';
import { checkSpeaker } from './check-speaker.mjs';

checkSpeaker(buildNibble2, parts, { core: ['case_rubber'], budget: 250000 });
