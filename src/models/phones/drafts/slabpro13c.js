// UNFINISHED DRAFT (2027-01-01, work stopped on request): builds without errors, but is not in names.js or the device list, has no textures or data sheet, and nobody has looked at pictures of it yet.
// Mango Slab Pro 13 of 2022 (names.companies.mango.devices.slabpro13c): body, screen, cells and boxes of the 2021 one. New: the second computer chip with faster memory, a stepped shield over it, two small steel
// plates that hold the edges of the main board, other plugs for the upper loudspeakers, dotted steel plates and a bright camera plate with five soft pads. Millimetres, seen from the front, measured on photos.
import { spec as B } from '../specs/slabpro13b.js';
import { spec as S } from '../specs/slabpro11c.js';

const I = B.inside, top = B.board.z[0], cover = 0.45, L = top + 1.02, W = 0.11, F = B.board.faces.front, open = ['screen'], [C0, C1] = [[-10.4, -44.4], [19.4, -40.4]]; // C0, C1: screws of the two plates at the board edges
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], shape = (x, y, o) => o.map(([a, b]) => [+(a - x).toFixed(2), +(b - y).toFixed(2)]);
const plug = { speaker_3: [15.4, 113.9, 0], speaker_4: [-4.4, 117.4, 0], speaker_7: [17.1, 123.4, 0], speaker_8: [0.8, 117.4, 0] }; // x, y, turn
const pts = {
  screen: [[-30, -102.8, 0.6], [-16, -102.8, 0.58], [-11, -102.6, 0.38], [-7.9, -100.4, 0.34], [-7.2, -96.8, 0.34], [-5, -93.8, 0.32], [-2, -93, 0.3], [0.4, -93, L]], screen_power: [[-30, -106.5, 0.6], [-16, -106.5, 0.58], [-9, -106.4, 0.38], [-6, -104.8, 0.34], [-3.2, -102.3, 0.32], [-1, -101.7, 0.3], [0.4, -101.7, L]],
  speaker_3: [[25.6, 109, 0], [24.4, 110, 0], [22, 111.3, 0.05], [19.4, 111.4, 0.05], [17, 111.6, 0.08], [15.6, 112.4, W]], speaker_4: [[-13.6, 117.6, 0], [-12.4, 118.4, 0], [-9.6, 119.5, 0.05], [-6.4, 119.8, 0.08], [-4.8, 118.9, W]],
  speaker_7: [[53, 133, -0.6], [42, 129.4, -1], [26, 128.8, -1], [22, 128.2, -0.6], [18.4, 127, -0.2], [17.2, 125.8, 0], [17.1, 124.9, W]], speaker_8: [[-55, 133, -0.6], [-44, 128.6, -1], [-14, 128.4, -1.2], [-12.05, 126, -1.2], [-12, 118.4, -0.6], [-11, 115.4, -0.1], [-7.4, 114.4, 0.05], [-1.6, 114.4, 0.08], [0.6, 115.8, W]],
};
const up = { processor: 14.6, ram0: 14.6, ram1: 14.6, storage: 14.6, storage_twin: 14.6, power: 14.6, helper: 14.6, sound: 15, sound2: 15, secure: 15 }, at = { sense: [3, -5.6], drive: [13, -4] }, mem = { ram0: 24.8, ram1: 13 };

export const spec = {
  ...B, id: 'slabpro13c',
  back: { ...B.back, material: 'phone_slabpro13c_back' }, screenMaterial: 'phone_slabpro13c_screen', batteryMaterial: 'phone_slabpro13c_battery', boardMaterial: 'phone_slabpro13c_board',
  variants: S.variants, colours: S.colours,
  inside: {
    ...I, waves: I.waves.map((w) => ({ ...w, material: 'port_insert' })),
    cables: I.cables.map((c) => (pts[c.joint] ? { ...c, pts: pts[c.joint], ...(/screen/.test(c.joint) && { w: 3.2 }) } : c)),
    covers: [
      ...I.covers.map((c) => (/lower|screen_/.test(c.slot) ? { ...c, material: 'cover_steel' } : c.slot === 'camera_cover' ? { ...c, material: 'stiffener_steel', ridges: [], sheets: [['graphite_sheet', rect(82.2, 97.4, 87.2, 127.4), 0.52, 0.57], ...[121, 117, 113, 109, 105].map((y) => ['foam_tape', rect(78.9, y - 1.6, 81.8, y + 1.6), 0.52, 0.68])] } : c)),
      { slot: 'side_cover', name: 'side_cover_left', z: -0.3, material: 'graphite_sheet', outline: rect(-12.2, -61, -8.8, -42), foam: [[-10.4, -54, 2, 9]] }, { slot: 'side_cover', name: 'side_cover_right', z: 0.1, material: 'graphite_sheet', outline: rect(17, -49.4, 22.3, -30.4), foam: [[19.4, -35, 3, 5], [19.4, -46, 3, 4]] },
    ],
    screws: I.screws.map((s) => (s.id !== 'board' ? s : { id: 'side_cover', part: 'side_cover', drive: s.drive, under: 0.16, ...(s.x < 0 ? { x: C0[0], y: C0[1], mm: 1, z: -0.15, plate: 'side_cover_left' } : { x: C1[0], y: C1[1], mm: 1.1, z: 0.25, plate: 'side_cover_right' }) })),
    order: { ...I.order, parts: { ...I.order.parts, board: { ...I.order.parts.board, under: [...new Set([...(I.order.parts.board?.under ?? [...open, 'board_cover']), 'side_cover'])] } } },
  },
  board: {
    ...B.board, seed: 142,
    sockets: B.board.sockets.map((s) => (plug[s.joint] ? { ...s, x: plug[s.joint][0], y: plug[s.joint][1], a: plug[s.joint][2] } : s)),
    faces: {
      ...B.board.faces,
      front: {
        ...F,
        chips: [...F.chips.map((c) => (at[c.id] ? { ...c, x: at[c.id][0], y: at[c.id][1] } : up[c.id] ? { ...c, y: mem[c.id] ?? c.y + up[c.id], ...(c.id === 'processor' && { w: 19, h: 22.8 }) } : c)), { id: 'earth', x: -7, y: -78, w: 3.4, h: 9.8, t: 0.3, finish: 'contact_gold', dot: false }, { id: 'earth2', x: 4, y: -88.4, w: 10.8, h: 2.2, t: 0.3, finish: 'contact_gold', dot: false }],
        coils: F.coils.map((c) => (c.y > 30 && c.y < 60 ? { ...c, y: c.y + 14.6 } : c)),
        cans: F.cans.flatMap((c) => (c.id === 'main' ? [{ ...c, x: 5.55, y: 38.8, h: 108, pits: [[-14, -28], [14, -32]], outline: shape(5.55, 38.8, [[-11.1, 6.2], [-1.8, 6.2], [-1.8, -15.2], [2.9, -15.2], [2.9, -12], [8.9, -12], [8.9, -15.2], [11.6, -15.2], [11.6, -10.4], [18.4, -10.4], [18.4, 2.4], [22.2, 2.4], [22.2, 82], [17.2, 82], [17.2, 92.8], [-7.8, 92.8], [-7.8, 85.6], [-11.1, 85.6]]), films: [['graphite_sheet', [[-10.3, 7], [-1, 7], [-1, -11.2], [10.8, -11.2], [10.8, -9.6], [17.6, -9.6], [17.6, 3.2], [21.4, 3.2], [21.4, 81.2], [16.4, 81.2], [16.4, 92], [-7, 92], [-7, 84.8], [-10.3, 84.8]]]] }]
          : c.id === 'low' ? [{ id: 'low', slot: c.slot, nr: c.nr, x: 1, y: -117.9, w: 12.4, h: 9, t: 0.8 }, { id: 'low2', slot: c.slot, nr: '_8', x: 13.3, y: -113.7, w: 11.6, h: 11.4, t: 0.8, outline: shape(13.3, -113.7, [[7.7, -119.4], [19.1, -119.4], [19.1, -112.2], [14.6, -112.2], [14.6, -108], [7.7, -108]]), films: [['graphite_sheet', [[8.5, -118.6], [18.3, -118.6], [18.3, -113], [13.8, -113], [13.8, -108.8], [8.5, -108.8]]]] }] : [c])),
      },
    },
  },
};
