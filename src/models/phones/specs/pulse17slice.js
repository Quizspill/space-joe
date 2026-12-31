// Mango Pulse 17 Slice (names.companies.mango.devices.pulse17slice): the Pulse 16 Slice one year on: a ring of magnets in the back, a newer processor, more storage.
import { spec as older } from './pulse16slice.js';
import { spec as sister } from './pulse16.js';

const chips = (list) => list.map((c) => (c.id === 'processor' ? { ...c, print: 'PIT-19' } : c)), I = older.inside, F = older.board.faces;
export const spec = {
  ...older, id: 'pulse17slice', back: { ...older.back, material: 'phone_pulse17slice_back' }, screenMaterial: 'phone_pulse17slice_screen', batteryMaterial: 'phone_pulse17slice_battery',
  variants: older.variants.filter((v) => v.gb > 128), colours: { pink: { back: '#f3dcdc', bump: '#e2c3c4', metal: '#ead0d0', band: '#dbbcbd' }, ...older.colours },
  inside: { ...I, magnets: sister.inside.magnets },
  board: { ...older.board, faces: { ...F, front: { ...F.front, cans: chips(F.front.cans) }, inner: { ...F.inner, chips: chips(F.inner.chips) } } },
};
