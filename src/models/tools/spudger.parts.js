// Starting kit: plastic pry tool (nylon spudger). Sizes in mm; points in METRES.
// Tool space: long axis = Y, flat blade down, faces of the blade look along +Z and -Z.
// Origin = middle of the blade's edge. The other end is a point with a small wire hook on its +X side.
const m = (...mm) => mm.map((v) => v / 1000);

export const SPUDGER = {
  length: 139.7, width: 8.4, thickness: 5.6, weightG: 6, wearStates: ['new', 'worn', 'nicked'],
  blade: { point: [0, 0, 0], into: [0, -1, 0], edgeDir: [1, 0, 0], faceNormal: [0, 0, 1], widthMm: 8.4, edgeMm: 0.4, wedge: 'thickens to 1.5 mm at 8 mm, 5.6 mm at 40 mm' },
  hook: { point: m(0, 139.7, 0), into: [0, 1, 0], notch: m(1.6, 131.6, 0), notchSide: [1, 0, 0] },
  // how the edge is damaged: x across the blade, width, depth of each nick, mm
  nicks: { new: [], worn: [[-1.4, 1.1, 0.1], [2.3, 0.8, 0.08]], nicked: [[-2.7, 0.9, 0.55], [0.5, 1.5, 0.3], [2.9, 0.5, 0.7], [-0.9, 0.45, 0.2]] },
  // Bending (bendSpudger): the hand holds from holdMm up; the tip swings sideways along +Z or -Z.
  flex: { holdMm: 62, maxMm: 14, breaksMm: 18 }, // tip travel where it creaks and where it snaps: START VALUE guesses
  grips: { // palm / fingers / thumb as in screwdriver.parts.js; left hand mirrors x
    pry: { right: { palm: m(26, 92, 18), palmNormal: [-0.8, -0.1, -0.6], fingers: [-0.5, -0.6, 0.62], thumb: [0.1, -0.95, 0.3] }, contacts: { thumb: m(1, 64, 2.8), index: m(0, 58, -2.8), middle: m(-2, 72, -2.8) } },
    hook: { right: { palm: m(26, 48, 18), palmNormal: [-0.8, 0.1, -0.6], fingers: [-0.5, 0.6, 0.62], thumb: [0.1, 0.95, 0.3] }, contacts: { thumb: m(1, 84, 2.8), index: m(0, 90, -2.8), middle: m(-2, 76, -2.8) } },
  },
};
