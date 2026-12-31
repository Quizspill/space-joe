// Mango Pulse 14 Nectar Jumbo (names.companies.mango.devices.pulse14nectarjumbo): the big sister of the Pulse 14 Nectar, with the same cameras and main board.
import { jumbo } from './pulse15nectarjumbo.js';
import { spec as small } from './pulse14nectar.js';

const big = jumbo(small, 'pulse14nectarjumbo', 77.6, 160.7, { vibration_motor: [1.8, 2.3] }), I = big.inside;
export const spec = {
  ...big, front: { ...big.front, active: 3.185 }, variants: small.variants,
  inside: { ...I, speakers: I.speakers.map((s) => (s.print ? { ...s, print: 'MSP-14NJ' } : s)), motor: { ...I.motor, print: 'MVB-14NJ' } },
};
