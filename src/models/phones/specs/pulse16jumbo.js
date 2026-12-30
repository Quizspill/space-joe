// Mango Pulse 16 Jumbo (names.companies.mango.devices.pulse16jumbo): the big sister of the Pulse 16. Same main board, cameras and front parts;
// body, battery, screen, loudspeaker, motor and screw lengths are its own. Same views and signs as in pulse15.js.
import { resize, lengths } from '../resize.js';
import { spec as small } from './pulse16.js';

const { spec: big } = resize(small, 77.8, 160.9), I = big.inside;
export const spec = {
  ...big, id: 'pulse16jumbo', corner: { r: 11, ramp: 0.35 }, back: { material: 'phone_pulse16jumbo_back' }, screenMaterial: 'phone_pulse16jumbo_screen', batteryMaterial: 'phone_pulse16jumbo_battery',
  inside: {
    ...I, speakers: [I.speakers[0], { ...I.speakers[1], print: 'MSP-16J' }], motor: { ...I.motor, print: 'MVB-16J' },
    screws: lengths(I.screws, { middle_cover: [1.3, 1.3], rear_camera: [2.4, 4.7, 3.2], earpiece: [2.1, 1.7, 1.35, 2, 1.7], loudspeaker: [1.5, 1.5, 1.5, 3], vibration_motor: [1.9, 1.9, 2.1, 1.8] }),
  },
};
