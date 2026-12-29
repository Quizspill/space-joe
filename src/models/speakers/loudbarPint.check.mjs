// Self-check: node src/models/speakers/loudbarPint.check.mjs
import { buildLoudbarPint } from './loudbarPint.js';
import { parts } from './loudbarPint.parts.js';
import { checkSpeaker } from './check-speaker.mjs';

checkSpeaker(buildLoudbarPint, parts, { core: ['case', 'base', 'foot'], budget: 285000 });
