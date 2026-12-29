// Starting kit: cheap multi-bit screwdriver set. Sizes in mm; every *point and position below is in METRES.
// Driver space: long axis = Y, cap up, bit down. Origin = middle of the nose opening. A bit placed at the origin with
// no rotation is fully seated. Seen from the cap, turning clockwise (tighten) is a NEGATIVE turn about +Y.
const m = (...mm) => mm.map((v) => v / 1000);

export const DRIVER = {
  length: 106, gripDiameter: 14.2, noseDiameter: 9, weightG: 21,
  bitSocket: { point: [0, 0, 0], axis: [0, -1, 0], hexFlats: 4.12, depthMm: 8.5, magnetPoint: m(0, 8.5, 0), magnetHoldN: 2 }, // hold force: START VALUE guess
  swivelCap: { part: 'swivel_cap', point: m(0, 95.4, 0), axis: [0, 1, 0] }, // stays still under the fingertip while the handle turns
  // Hand frames: palm = point the palm faces, fingers = way straight fingers point, thumb = way the thumb side faces.
  // The left hand is the mirror image (x sign flipped). contacts = fingertip pads on the surface.
  grips: {
    precision: { // small screws: fingertip on the cap, thumb and middle finger roll the handle
      right: { palm: m(34, 78, 22), palmNormal: [-0.83, -0.2, -0.52], fingers: [-0.45, -0.55, 0.7], thumb: [0, 0.9, 0.44] },
      contacts: { index: m(0, 106, 0), thumb: m(6.3, 46, 2), middle: m(-6.3, 44, 2), ring: m(-5.6, 30, -2.5) },
    },
    power: { // stuck screws: whole hand round the handle, palm on the cap
      right: { palm: m(12, 92, 8), palmNormal: [-0.5, -0.8, -0.33], fingers: [-0.85, -0.45, 0.27], thumb: [0, -0.9, 0.44] },
      contacts: { thumb: m(4, 38, 5), index: m(-6, 40, 0), middle: m(-6.4, 56, 0) },
    },
  },
};

export const BIT = { length: 28, hexFlats: 4, seated: 8.5 };

// shaft = round part behind the tip, point = where the tip touches the screw (measured from the origin when seated).
// row = line of the bit_mark texture atlas (row 0 = top). mark = what is lettered on the bit.
// PH2 is wider than the shank, so its neck flares out.
const list = [
  { id: 'ph000', type: 'phillips', size: 'PH000', shaft: 1.5 }, { id: 'ph00', type: 'phillips', size: 'PH00', shaft: 2 },
  { id: 'ph0', type: 'phillips', size: 'PH0', shaft: 3 }, { id: 'ph1', type: 'phillips', size: 'PH1', shaft: 4 },
  { id: 'ph2', type: 'phillips', size: 'PH2', shaft: 6 },
  { id: 'sl15', type: 'flat', size: '1.5', shaft: 1.5, blade: 0.25 }, { id: 'sl20', type: 'flat', size: '2.0', shaft: 2, blade: 0.4 },
  { id: 'sl30', type: 'flat', size: '3.0', shaft: 3, blade: 0.5 },
  { id: 't5', type: 'torx', size: 'T5', shaft: 2.1, A: 1.42, B: 1.0 }, { id: 't6', type: 'torx', size: 'T6', shaft: 2.4, A: 1.7, B: 1.21 },
  { id: 't8', type: 'torx', size: 'T8', shaft: 3, A: 2.31, B: 1.65 },
  { id: 'y0', type: 'triwing', size: 'Y0', shaft: 1.9 }, { id: 'y1', type: 'triwing', size: 'Y1', shaft: 2.6 },
  { id: 'p2', type: 'pentalobe', size: 'P2', shaft: 1.6, A: 0.8, B: 0.6 },
];
export const WEAR_STATES = ['new', 'worn', 'rounded'];
// How much of the tip's length is gone in each wear state, mm.
export const tipLoss = (bit, wear) => {
  const w = WEAR_STATES.indexOf(wear);
  if (w < 0) throw new Error(`unknown wear state ${wear}`);
  return [0, 0.03, 0.1][w] * (bit.A ?? bit.shaft);
};
export const BITS = list.map((b, row) => ({
  ...b, row, mark: b.type === 'flat' ? `SL${b.size}` : b.size, tipAxis: [0, -1, 0], weightG: b.id === 'ph2' ? 2.7 : 2.2,
  tipPoint: Object.fromEntries(WEAR_STATES.map((w) => [w, m(0, BIT.seated - BIT.length + tipLoss(b, w), 0)])),
}));

// Case space: lying shut on the table, +Y up, front (latch) = +Z, origin = middle of the underside.
const W = 140, D = 100, DECK = 12.5, PITCH = 15.5;
const slot = (i) => ({ x: (i % 7 - 3) * PITCH - (i % 7 < (i < 7 ? 5 : 3) ? 5 : -5), row: i < 7 ? 0 : 1 }); // a gap splits the groups
export const CASE = {
  size: [W, 25, D], deck: DECK, weightG: 74,
  lid: { point: m(0, 15.2, -52.4), axis: [1, 0, 0], closed: 0, open: -1.95, parts: ['case_lid', 'case_logo'] }, // rotation about X, radians
  latch: { point: m(0, 15, 51.5), pull: [0, 0.5, 0.86] },
  driverBed: { position: m(-53, DECK - 8 + 6.8, 37.5), rotation: [0, 0, -Math.PI / 2] },
  // bit i lies in slot i, size mark up, tip towards the front
  slots: BITS.map((b, i) => { const s = slot(i); return { bit: b.id, position: m(s.x, DECK - 1.2, [8.2, -27.8][s.row] - 6), rotation: [-Math.PI / 2, 0, 0], xMm: s.x, row: s.row }; }),
  // printed strips; text u = middle of each word, 0..1 across the strip (left to right seen from the front)
  labels: [0, 1].map((row) => ({ part: `case_label_${row ? 'back' : 'front'}`, size: [126, 4.6], text: BITS.flatMap((b, i) => (slot(i).row === row ? [{ text: b.mark, u: slot(i).x / 126 + 0.5 }] : [])) })),
};
