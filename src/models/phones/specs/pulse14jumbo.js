// Mango Pulse 14 Jumbo (names.companies.mango.devices.pulse14jumbo): the body and insides of the Pulse 15 Jumbo with everything that makes a phone a Pulse 14.
import { resize } from '../resize.js';
import { older } from './pulse14.js';
import { spec as newer } from './pulse15jumbo.js';

export const spec = older(resize(newer, 78.1, 160.8).spec, 'pulse14jumbo', { cover: [1.2, 1.2], sensor_cover: [1], screen_cover: [0.8], earpiece: [1.6, 1.6, 1.6, 1.7, 1.7], loudspeaker: [1.5, 1.5, 1.5, 1.9], vibration_motor: [1.7, 1.7, 1.4, 1.8] });
