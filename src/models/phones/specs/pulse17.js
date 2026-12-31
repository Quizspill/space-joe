// Mango Pulse 17 (names.companies.mango.devices.pulse17): the body plan of the Pulse 16 made taller, with a larger screen in thinner edges, two 48 MP cameras
// and a newer processor. Views and signs as in pulse15.js.
import { resize } from '../resize.js';
import { spec as older } from './pulse16.js';

const { spec: S } = resize(older, 71.5, 149.6), chips = (list) => list.map((c) => (c.id === 'processor' ? { ...c, print: 'PIT-19' } : c)), I = S.inside, F = S.board.faces;
export const spec = {
  ...S, id: 'pulse17', size: { ...S.size, d: 8 }, corner: { r: 11.4, ramp: 0.35 }, front: { ...S.front, active: 2.45 }, back: { material: 'phone_pulse17_back' }, screenMaterial: 'phone_pulse17_screen', batteryMaterial: 'phone_pulse17_battery',
  variants: S.variants.filter((v) => v.gb > 128),
  colours: {
    lavender: { back: '#e6daee', bump: '#cdb6de', metal: '#cbbad8', band: '#b8a5c8' }, blue: { back: '#96b0d4', bump: '#6f8fbe', metal: '#8ba7cd', band: '#7690b5' }, sage: { back: '#a9ba8b', bump: '#8aa066', metal: '#9fb180', band: '#889a6b' },
    white: { back: '#f6f6f4', bump: '#e9e9e6', metal: '#e6e6e2', band: '#d2d2cd' }, black: { back: '#38393b', bump: '#232527', metal: '#424447', band: '#2b2c2e' },
  },
  inside: { ...I, cameras: I.cameras.map((c) => (c.name === 'ultrawide' ? { ...c, print: 'MCM-48V' } : c)) },
  board: { ...S.board, faces: { ...F, front: { ...F.front, cans: chips(F.front.cans) }, inner: { ...F.inner, chips: chips(F.inner.chips) } } },
};
