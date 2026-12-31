// Mango Pulse 18 Nectar Jumbo (names.companies.mango.devices.pulse18nectarjumbo): the big sister of the Pulse 18 Nectar, grown like the pair before it.
import { spec as small } from './pulse18nectar.js';
import { grow, edge } from './pulse17nectarjumbo.js';

export const spec = grow(small, 'pulse18nectarjumbo', {
  rim: edge([[1, 62], [1, 13.9], [1, -4.7], [1, -42.3], [1, -54.6], [-1, 57.5], [-1, 7.3], [-1, 0.2], [-1, -4.5], [-1, -27.4], [-1, -51]]), ridges: [[4, 63.7, 24, 5], [-3, 37.7, 24, 9], [24.6, 47.7, 14, 16]],
  mm: { battery: [5.7, 3.5, 3.5], earpiece: [2.4, 2.4, 2.1] }, prints: ['MSP-18NJ', 'MVB-18NJ'],
});
