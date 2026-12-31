// Mango Pulse 16 Nectar Jumbo (names.companies.mango.devices.pulse16nectarjumbo): the big sister of the Pulse 16 Nectar. Same main board, cameras and front parts;
// body, battery (a black pouch, not a metal can), screen, speakers, motor and screw lengths are its own. Same views and signs as in pulse15.js.
import { resize, lengths } from '../resize.js';
import { spec as small } from './pulse16nectar.js';

const { spec: big } = resize(small, 77.6, 163), I = big.inside;
export const spec = {
  ...big, id: 'pulse16nectarjumbo', front: { ...big.front, active: 2.356 }, back: { material: 'phone_pulse16nectarjumbo_back' }, screenMaterial: 'phone_pulse16nectarjumbo_screen', batteryMaterial: 'phone_pulse16nectarjumbo_battery',
  variants: small.variants.filter((v) => v.gb > 128),
  inside: {
    ...I, battery: { ...I.battery, can: undefined, outline: I.battery.outline.map(([x, y]) => [x, y < -30 && y > -50 ? -22.7 : y]) }, // the foot reaches up to the board
    speakers: [I.speakers[0], { ...I.speakers[1], print: 'MSP-16NJ' }], motor: { ...I.motor, print: 'MVB-16NJ' },
    screws: lengths(I.screws, { cover: [1.3, 1.3, 1, 1], lower_cover: [1.3, 1, 1.3], rear_camera: [2.9, 2.9], earpiece: [2.4, 1.6, 1.3, 1.3, 1.3], loudspeaker: [1.7, 2.9, 1.5, 1.3], vibration_motor: [2.1, 1.3] }),
  },
};
