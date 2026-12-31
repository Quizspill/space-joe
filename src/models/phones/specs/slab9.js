// Mango Slab 9 (names.companies.mango.devices.slab9): the plain tablet of 2021. Same body, glass, picture panel, battery and loudspeakers as the Slab 8. New: a stronger processor, twice the
// storage, a big wide front camera in a black holder, a second light sensor beside the headphone jack, and a shorter board with a long window under the steel strip.
import { spec as S8 } from './slab8.js';

const I = S8.inside, F = S8.board.faces.front, moved = { helper: [60.6, -9, 7.6, 7.6], charge: [79.6, -8.6, 4.4, 4.4], radio: [76.2, -68.3, 10.4, 9.6] };
const front = F.chips.filter((c) => !['front_end', 'locator', 'sound', 'motion', 'touch', 'processor'].includes(c.id)).map((c) => (moved[c.id] ? { ...c, x: moved[c.id][0], y: moved[c.id][1], w: moved[c.id][2], h: moved[c.id][3] } : c.id === 'power' ? { ...c, x: 70.6, w: 8.8, h: 8.8 } : c));

export const spec = {
  ...S8, id: 'slab9',
  front: { ...S8.front, cut: { ...S8.front.cut, w: 3.8, h: 3.8, r: 1.65 } }, back: { ...S8.back, material: 'phone_slab9_back' }, screenMaterial: 'phone_slab9_screen', batteryMaterial: 'phone_slab9_battery', boardMaterial: 'phone_slab9_board',
  variants: [64, 256].map((gb) => ({ id: `gb${gb}`, gb, storage: { print: `STASHA NV-${gb === 64 ? '064' : gb}G` }, ram: { gb: 3, print: 'RIMECO LP4X 3GB' } })),
  colours: { grey: S8.colours.grey, silver: S8.colours.silver },
  inside: {
    ...I, frontCamera: { x: 0, y: 115.3, w: 20, h: 8.8, z: [-1.6], modules: [{ name: 'camera', x: 0, y: 115, w: 8, h: 7.8, z: 1.9 }, { name: 'sensor', x: 6.6, y: 115.3, w: 3, h: 3.4, z: 0.6, window: 1.8 }] },
    pads: [[-48, 112, 0], [-34, 112, 0], [40, 112, 0], [56, 112, 0]],
    cables: I.cables.map((c) => (c.joint === 'front_camera' ? { ...c, w: 4.6 } : c)),
    covers: [...I.covers, { slot: 'sensor_cover', z: 0.7, t: 0.4, material: 'flex_black', outline: [[-66, 113], [-56.4, 113], [-56.4, 118.4], [-60.6, 118.4], [-60.6, 121], [-66, 121]], windows: [], sheets: [['strip_white', [[-64.8, 117], [-62.2, 117], [-62.2, 119.8], [-64.8, 119.8]], 1.1, 1.42], ['stiffener_steel', [[-60, 114], [-57.4, 114], [-57.4, 117.2], [-60, 117.2]], 1.1, 1.24]] }],
    screws: I.screws.map((s) => (s.part === 'lcd' ? { ...s, mm: 4.2 } : s.part === 'jack' ? { ...s, x: -67.6, y: 111.6, mm: 3.3 } : s.part === 'port' && s.mm === 2.2 ? { ...s, mm: 1.8 } : s)),
    order: { ...I.order, parts: { ...I.order.parts, sensor_cover: { under: ['screen', 'lcd'], bond: ['tape', 1] } } },
  },
  board: {
    ...S8.board, seed: 209, openings: [[[57.4, 57.4], [74.8, 57.4], [74.8, 99.8], [57.4, 99.8]]],
    faces: {
      front: {
        ...F, density: 0.72, coils: F.coils.filter((c) => !(c.x === 59.4 || (c.x === 79.6 && c.y < -4))),
        chips: [
          ...front.filter((c) => !/^spring_b$/.test(c.id)), { ...F.chips.find((c) => c.id === 'processor'), print: 'PIT-13' }, { ...F.chips.find((c) => c.id === 'touch'), print: 'MTC-16' },
          { id: 'sound', x: 60.6, y: 18, w: 4.4, h: 5.6, t: 0.6, print: 'AMP537' }, { id: 'motion', x: 60, y: 10.6, w: 2.4, h: 2.6, t: 0.7, print: '6AXIS' },
        ],
        cans: [{ id: 'main', slot: 'board_shield', x: 69.2, y: 8.4, w: 26.8, h: 88.2, t: 1.08, outline: [[-13.3, -44.1], [13.3, -44.1], [13.3, 44.1], [-4.6, 44.1], [-4.6, 27.6], [-13.3, 27.6]], pits: [[-10, -40], [10, 30]], films: [['graphite_sheet', [[57, -34.4], [81.3, -34.4], [81.3, 51.2], [65.8, 51.2], [65.8, 34.8], [57, 34.8]]]] }],
      },
      inner: { ...S8.board.faces.inner, chips: S8.board.faces.inner.chips.filter((c) => c.id !== 'mem'), cans: S8.board.faces.inner.cans.slice(0, 1) },
    },
  },
};
