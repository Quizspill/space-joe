// Phone charger brick and USB cable, for charging and power tests. Sizes in mm; points in METRES.
const m = (...mm) => mm.map((v) => v / 1000);

// Brick: origin = middle of its wall face, prongs go in along -Z, USB socket on the front (+Z), +Y up.
export const CHARGER = {
  size: [30, 42, 27], weightG: 38, output: { volts: 5, amps: 2 },
  socket: { point: m(0, -7, 27), into: [0, 0, -1], depthMm: 11.8 }, // a USB-A plug at this point with its +Y along +Z is fully in
  grips: { hold: { right: { palm: m(38, 0, 16), palmNormal: [-1, 0, 0], fingers: [0, 0, -1], thumb: [0, 1, 0] }, contacts: { thumb: m(0, 21, 14), index: m(0, -21, 14), middle: m(15, -6, 12) } } },
};
// Plugs: origin = middle of the plastic body's front face, where it meets a socket when fully in. Metal shell points along -Y,
// cable leaves along +Y, the wide side lies along X. shellMm = how far the metal goes in.
export const USB = {
  a: { name: 'USB-A', shellMm: 11.8, shellSize: [12, 4.5], bodyMm: [15.6, 7.6, 24], cable: { point: m(0, 33, 0), dir: [0, 1, 0] } },
  micro: { name: 'micro-USB', shellMm: 5, shellSize: [6.85, 1.8], bodyMm: [10.4, 6.4, 19], cable: { point: m(0, 27, 0), dir: [0, 1, 0] } }, // wide side of the metal faces +Z
  c: { name: 'USB-C', shellMm: 6.65, shellSize: [8.25, 2.4], bodyMm: [11.6, 5.6, 20], cable: { point: m(0, 28, 0), dir: [0, 1, 0] } },
};
export const PLUG_FOR = { 'micro-USB': 'micro', 'USB-C': 'c' }; // chargePort in src/data/devices/bluetooth-speakers.js
export const USB_CABLE = { lengthMm: 900, radiusMm: 1.7, weightG: 18, grip: { right: { palm: m(28, 34, 14), palmNormal: [-0.85, -0.2, -0.48], fingers: [-0.45, -0.6, 0.66], thumb: [-0.2, -0.9, 0.38] }, contacts: { thumb: m(0, 11, 3), index: m(0, 11, -3) } } };
