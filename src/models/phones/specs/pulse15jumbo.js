// Mango Pulse 15 Jumbo (names.companies.mango.devices.pulse15jumbo): the big sister of the Pulse 15. Same main board, camera set and front parts;
// body, battery, screen, loudspeaker, motor, port strip and screw lengths are its own. Same views and signs as in pulse15.js.
import { resize, screwsOf, lengths } from '../resize.js';
import { spec as small } from './pulse15.js';

const { spec: big, cables } = resize(small, 77.8, 160.9), I = big.inside;
export const spec = {
  ...big, id: 'pulse15jumbo', corner: { r: 11, ramp: 0.35 }, back: { material: 'phone_pulse15jumbo_back' }, screenMaterial: 'phone_pulse15jumbo_screen', batteryMaterial: 'phone_pulse15jumbo_battery',
  inside: {
    ...I, lid: { ...I.lid, films: [[-23.1, 38.1, 15, 11], [-4.1, 38.6, 9, 15], [0, -44, 58, 27, 2], [15, -66.6, 28, 12], [-18, -66.6, 22, 12]] },
    battery: {
      ...I.battery, outline: [[-34.1, -57.6], [17.1, -57.6], [17.1, 40.65], [-34.1, 40.65]], belly: [-8.5, -8], bellyR: [17, 34],
      strips: [[-22, -7, 11, 88, -22, 40.65, 90], [4.4, -7, 11, 88, 4.4, 40.65, 90]], guard: [-13, 42.35, 0, 26], tape: [[-22, 39.2, 14, 2.4], [4.4, 39.2, 14, 2.4], [-8.5, -56.4, 46, 2]],
    },
    speakers: [I.speakers[0], { ...I.speakers[1], print: 'MSP-15J', label: [-23, -68.6, 10, 6], outline: [[-35.1, -71, 3], [-29, -77.1, 3], [-10.2, -77.1], [-10.2, -68.2], [19.4, -68.2], [19.4, -61], [-35.1, -61]], mouth: [-15.2, -77.2, 10.4, 1.1], vent: [4, -64.6], contacts: [[-11.8, -73], [-11.8, -71]] }],
    motor: { ...I.motor, print: 'MVB-15J', x: 26.7, y: -50, w: 14.6, h: 14 },
    portFlex: {
      z: -1.78, outline: [[-9.4, -76.4], [30.6, -76.4], [30.6, -69.8], [25.4, -69.8], [25.4, -59.4], [21, -59.4], [21, -69.8], [-9.4, -69.8]], plates: [[0, -72.25, 10.4, 4.2], [16.6, -73, 10, 5]], mics: [[15.6, -73], [24.6, -73]],
      tiny: [[22, -67.6, 90], [22.8, -67.6, 90], [23.6, -67.6, 90], [24.4, -67.6, 90], [27.8, -71.6, 90], [28.6, -71.6, 90], [27.8, -73.6, 90], [28.6, -73.6, 90]], sockets: [{ joint: 'vibration_motor', x: 23.2, y: -63, n: 8, z: -1.62 }],
    },
    cables: cables({
      port: [[27.6, -71.6, -1.56], [29.2, -67.6, -1.5], [29.6, -60, -1.46], [29.6, -43, -1.4], [29.4, -42, -0.6], [29, -40.8, 1.2], [28.2, -39, 2.36], [25.9, -31, 2.42], [25.7, -22, 2.36], [25.7, -19, 1.9]],
      coil: [[14, 9, 2.4], [20.4, 17, 2.4], [22.1, 23, 2.25], [22.1, 25.35, 1.9]], vibration_motor: [[23.2, -56.6, -0.9], [23.2, -60.4, -0.76]],
    }),
    screws: [
      ...lengths(I.screws.filter((s) => !['loudspeaker', 'vibration_motor'].includes(s.id)), { rear_camera: [2.2, 2.2, 2.2], earpiece: [1.6, 1.6, 1.6, 1.6, 1.6] }),
      ...screwsOf('loudspeaker', 0.9, [[-31, -59.4, 2], [12, -59.4, 2], [-34.2, -74, 1.6], [-8.6, -69, 1.6]]), ...screwsOf('vibration_motor', 0.9, [[20.2, -41.4, 1.4], [33.4, -41.4, 1.9], [19.3, -58.4, 1.9], [33.4, -58.4, 2.1]]),
    ],
  },
};
