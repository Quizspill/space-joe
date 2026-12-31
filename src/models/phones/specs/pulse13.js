// Mango Pulse 13 (names.companies.mango.devices.pulse13): the everyday model of its year. The Pulse 13 mini in full size: same main board layout and small parts, own SIM reader, body, battery, screen and screw lengths.
import { base as small } from './pulse13bite.js';
import { jumbo } from './pulse15nectarjumbo.js';

// The longer body leaves room below the board: vibration motor and loudspeaker are taller, the SIM reader sits lower.
const MOTOR = [[-29.2, -42.9], [-15.6, -42.9], [-26, -59.1]], SIM = [[-31.75, -21.9], [-21, -41.4]], LOUD = [[14.2, -48.4], [30, -48.4]];
const CABLE = { vibration_motor: [[-14.65, -52, -1.5], [-10, -55.4, -1.48], [-5.4, -55.85, -1.45]], sim_reader: [[-21, -24.5, 0.5], [-21, -20, 1.2], [-21, -13.4, 1]] };
const big = jumbo(small, 'pulse13', 71.5, 146.7, { cover: [1.8, 1.7, 1.3], lower_cover: [1.3], loudspeaker: [1.7, 1.7, 1.7, 1.7], vibration_motor: [2.2, 2.2, 2.2], sim_reader: [1.2, 3.2] }, [-42.5, 2.4]);
const I = big.inside, count = {}, move = (s, to, n = count[s.id] = (count[s.id] ?? -1) + 1) => (to?.[n] ? { ...s, x: to[n][0], y: to[n][1] } : s);
export const spec = {
  ...big, front: { ...big.front, active: 3.45 }, sides: { ...big.sides, sim: { ...big.sides.sim, y: -32 }, bands: { top: [-19.6], left: [-57, 57], bottom: [-19.6], right: [-57, 57] } },
  inside: {
    ...I, motor: { ...I.motor, y: -51, h: 13 }, simReader: { ...I.simReader, y: -32 }, cables: I.cables.map((c) => ({ ...c, pts: CABLE[c.joint] ?? c.pts })),
    speakers: I.speakers.map((s) => (s.slot === 'loudspeaker' ? { ...s, outline: s.outline.map(([x, y, ...r]) => [x, y > -55 ? -49.8 : y, ...r]), vent: [23.6, -54] } : s)),
    screws: I.screws.map((s) => move(s, { vibration_motor: MOTOR, sim_reader: SIM, loudspeaker: LOUD }[s.id])),
    battery: {
      ...small.inside.battery, outline: [[-10.2, -46.4], [30.8, -46.4], [30.8, 36.8], [-10.2, 36.8]], belly: [10, -7], bellyR: [16, 34],
      strips: [[-1, -9, 7, 66, -1, -46.4, -90], [21.6, -9, 7, 66, 21.6, -46.4, -90], [10.3, -4, 7, 66, 10.3, 36.8, 90]], guard: [-12, -5.4, 90, 26], tape: [[10.3, 35.4, 34, 2.4], [10.3, -45, 34, 2.4]],
    },
  },
};
