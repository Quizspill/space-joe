// Mango Slab Air 5 (names.companies.mango.devices.slabair5): the thin tablet of 2022. Same body, glass, battery and boxes as the Slab Air 4. New: the big computer chip under a bright lid with
// two memory chips beside it, a wide front camera, and other colours.
import { spec as A4 } from './slabair4.js';

const I = A4.inside, F = A4.board.faces.front, moved = { motion: [76.6, 29.4], secure: [49.6, -9.4] };

export const spec = {
  ...A4, id: 'slabair5',
  front: { ...A4.front, cut: { ...A4.front.cut, w: 3.8, h: 3.8, r: 1.65 } }, back: { ...A4.back, material: 'phone_slabair5_back' }, screenMaterial: 'phone_slabair5_screen', batteryMaterial: 'phone_slabair5_battery', boardMaterial: 'phone_slabair5_board',
  variants: A4.variants.map((v) => ({ ...v, ram: { gb: 8, print: 'RIMECO LP4X 4GB' } })),
  colours: Object.fromEntries([['grey', '#6a6b70'], ['starlight', '#e6dfd3'], ['pink', '#e6d0d0'], ['purple', '#c9c4dc'], ['blue', '#7f9cbb']].map(([k, c]) => [k, { back: c, metal: c, band: c }])),
  inside: { ...I, frontCamera: { ...I.frontCamera, w: 15, h: 6.6, modules: [{ name: 'camera', x: 0, y: 118.4, w: 7, h: 6, z: 1.9 }] } },
  board: {
    ...A4.board, seed: 222,
    faces: {
      ...A4.board.faces,
      front: {
        ...F, chips: [
          ...F.chips.filter((c) => !['processor', 'ram'].includes(c.id)).map((c) => (moved[c.id] ? { ...c, x: moved[c.id][0], y: moved[c.id][1] } : c)),
          { id: 'processor', x: 57.4, y: 9.4, w: 18, h: 21.6, t: 0.95, finish: 'nickel_can', paste: true }, ...[14.8, 3.6].map((y, i) => ({ id: `ram${i}`, slot: 'ram', nr: i ? '_2' : '', x: 72.6, y, w: 11, h: 10.2, t: 0.8 })),
        ],
      },
    },
  },
};
