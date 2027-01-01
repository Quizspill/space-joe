// Mango Slab Pro 11 of 2022 (names.companies.mango.devices.slabpro11c): body, cells, loudspeakers and plates of the 2021 one. New: the second computer chip with faster memory, one plug more for the touch
// layer, a bare silver back on the screen and a bright camera plate with a dark film and three soft pads. Millimetres, seen from the front, measured on photos of the real one.
import { spec as B } from './slabpro11b.js';

const I = B.inside, top = B.board.z[0], L = top + 1.02, F = B.board.faces.front, open = ['screen', 'lower_cover'];
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], left = { screen: 1.6, screen_power: 1.1, battery: 0.9 }; // left: how far a plug moved to the left
const moved = { touch: { y: -65.5, x: -1.2 }, processor: { w: 19.4, h: 23 } };

export const spec = {
  ...B, id: 'slabpro11c',
  back: { ...B.back, material: 'phone_slabpro11c_back' }, screenMaterial: 'phone_slabpro11c_screen', batteryMaterial: 'phone_slabpro11c_battery', boardMaterial: 'phone_slabpro11c_board',
  variants: B.variants.map((v) => ({ ...v, ram: { ...v.ram, print: v.ram.gb === 8 ? 'RIMECO LP5 4GB' : 'RIMECO LP5 8GB' } })),
  colours: { grey: { ...B.colours.grey, back: '#66676c', metal: '#66676c' }, silver: B.colours.silver },
  inside: {
    ...I, waves: I.waves.map((w) => ({ ...w, material: 'port_insert' })),
    cables: [
      ...I.cables.map((c) => (left[c.joint] ? { ...c, pts: c.pts.map(([x, ...r]) => [x > (c.joint === 'battery' ? 19 : 0) ? +(x - left[c.joint]).toFixed(2) : x, ...r]) } : c.joint === 'touch' ? { ...c, pts: [[-30, -65.5, 0.6], [-14, -65.5, 0.58], [-6.6, -65.5, 0.36], [-4.2, -65.5, L]] } : c)),
      { joint: 'touch_2', from: 'screen', w: 1.8, pts: [[-30, -60.3, 0.6], [-14, -60.3, 0.56], [-6, -60.3, 0.38], [3, -60.3, 0.36], [5.8, -60.5, 0.36], [7.7, -61.2, 0.35], [8.5, -62.2, 0.31], [8.6, -63, L]] },
    ],
    covers: I.covers.map((c) => (c.slot === 'middle_cover' ? { ...c, outline: rect(12.5, -93.2, 20.6, -76.5), foam: [[16.4, -80.4, 5, 4]] }
      : c.slot === 'camera_cover' ? { ...c, material: 'stiffener_steel', ridges: [], sheets: [['graphite_sheet', [[58.8, 90.4], [71.8, 90.4], [71.8, 103.8], [67.2, 103.8], [67.2, 112.6], [58.8, 112.6]], 0.52, 0.57], ...[102.6, 98.6, 94.6].map((y) => ['foam_tape', rect(58.9, y - 1.7, 63.5, y + 1.7), 0.56, 0.72])] } : c)),
    screws: I.screws.map((s) => (s.part === 'middle_cover' ? { ...s, x: 18.7 } : s)),
    screen: {
      ...I.screen, foil: 'shield_can',
      films: [
        ['graphite_sheet', rect(-11.5, -109.6, 22, -64), 0.04], ['graphite_sheet', rect(-8.7, 75, 24, 92), 0.04], ['contact_gold', rect(62, 92, 67, 108), 0.02], ['contact_gold', rect(29, 86, 49, 91.6), 0.02], ['coil_label', rect(68, -110, 78, -100), 0.02], ['sticker_black', rect(-79, 111, 79, 116), 0.04], ['flex_black', rect(-9, 106, 25, 110), 0.06],
        ...[77, 32, -36, -58].map((x) => ['contact_gold', rect(x - 2.4, -117.8, x + 2.4, -114.8), 0.07]), ['contact_gold', rect(-25, -118, -13, -114), 0.07], ...[32, -29].map((x) => ['contact_gold', rect(x - 2.4, 114.4, x + 2.4, 117), 0.07]),
        ['flex_black', rect(-79, -113.6, 40, -110.8), 0.05], ['flex_black', rect(-60, -88, -14, -80), 0.05], ['flex_black', rect(-60, -68, -14, -59), 0.05],
      ],
    },
    order: { ...I.order, joints: { ...I.order.joints, touch_2: open } },
  },
  board: {
    ...B.board, seed: 122, holes: B.board.holes.map((h) => (h.x === 19.9 ? { ...h, x: 18.7 } : h)),
    sockets: [...B.board.sockets.map((s) => (left[s.joint] ? { ...s, x: s.x - left[s.joint], ...(s.joint !== 'battery' && { y: -71.6 }) } : s.joint === 'touch' ? { ...s, ...moved.touch } : s)), { joint: 'touch_2', x: 8.6, y: -65.5, n: 50 }],
    faces: {
      ...B.board.faces,
      front: {
        ...F, keep: [[12.3, -93.4, 20.8, -76.3]],
        chips: [...F.chips.map((c) => (c.id === 'processor' ? { ...c, ...moved.processor, x: -0.8 } : c.id === 'ram0' ? { ...c, y: 20 } : c.id === 'ram1' ? { ...c, y: 7.8 } : c)), { id: 'clip', x: 18.4, y: -96.6, w: 3.8, h: 5, t: 0.7, finish: 'nickel_can', dot: false }],
        cans: F.cans.map((c) => (c.id === 'low' ? { ...c, x: 1.8, w: 20.2, h: 13.2, y: -83.2, films: [['graphite_sheet', rect(-7.6, -89.2, 11.2, -77.2)]] } : c)),
      },
    },
  },
};
