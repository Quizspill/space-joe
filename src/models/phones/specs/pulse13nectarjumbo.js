// Mango Pulse 13 Nectar Jumbo (names.companies.mango.devices.pulse13nectarjumbo): the big sister of the Pulse 13 Nectar, with the same board and cameras and a much larger battery.
import { spec as small } from './pulse13nectar.js';
import { jumbo } from './pulse15nectarjumbo.js';

const big = jumbo(small, 'pulse13nectarjumbo', 78.1, 160.8, { vibration_motor: [1.8, 1.9] });
export const spec = {
  ...big,
  inside: {
    ...big.inside,
    battery: {
      ...small.inside.battery, outline: [[-34.2, -53.8], [29.6, -53.8], [33.6, -49.8], [33.6, 34], [-6.9, 34], [-6.9, -13], [-34.2, -13]], belly: [13, -8], bellyR: [15, 34],
      strips: [[2, -14, 7, 74, 2, -53.8, -90], [24.5, -14, 7, 74, 24.5, -53.8, -90], [13, -6, 7, 74, 13, 34, 90]], guard: [-8.7, -1, 90, 20], tape: [[13.5, 32.6, 34, 2.4], [11.5, -52.4, 32, 2.4]],
    },
  },
};
