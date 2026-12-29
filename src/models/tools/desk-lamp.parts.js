// Starting kit: cheap LED desk lamp with two arms and friction joints. Sizes in mm; points in METRES.
// Lamp space: standing on the table, +Y up, arms swing in the Y-Z plane, front (towards the player) = +Z,
// origin = middle of the base's underside.
const m = (...mm) => mm.map((v) => v / 1000);
const ARM = 280, SHOULDER = 52;

export const LAMP = {
  size: { baseDiameter: 150, armLength: ARM, headDiameter: 124 }, weightG: 1050, // 800 g of it is the steel plate in the base
  // Angles in radians. swivel turns the post about +Y. The others turn about the lamp's own X axis; plus leans towards
  // the front. Each one is measured from the part before it (0 = straight on).
  joints: [
    { name: 'swivel', part: 'lamp_post', parent: null, point: m(0, 22, 0), axis: [0, 1, 0], min: -2.8, max: 2.8, rest: 0 },
    { name: 'shoulder', part: 'lamp_arm_lower', parent: 'swivel', point: m(0, SHOULDER, 0), axis: [1, 0, 0], min: -0.75, max: 1.0, rest: -0.35 },
    { name: 'elbow', part: 'lamp_arm_upper', parent: 'shoulder', point: m(0, ARM, 0), axis: [1, 0, 0], min: -2.2, max: 2.2, rest: 1.95 },
    { name: 'tilt', part: 'lamp_head', parent: 'elbow', point: m(0, ARM, 0), axis: [1, 0, 0], min: -2.5, max: -0.6, rest: -1.45 },
  ],
  // in the head's own space (poseLamp gives them in lamp space)
  emitter: { part: 'led_diffuser', point: m(0, -53.5, 0), dir: [0, -1, 0], radiusM: 0.054, beamDeg: 120, lumens: 420, kelvin: 4000 },
  switch: { part: 'switch_button', point: m(0, 21.6, 46), axis: [0, -1, 0], travelMm: 1.2 },
  cable: { point: m(0, 7, -86), dir: [0, 0, -1], radiusMm: 1.9, lengthMm: 1500 },
  plug: { part: 'power_adapter', cable: m(0, -34, 16), cableDir: [0, -1, 0], wall: 'origin = middle of the wall face, prongs go in along -Z' },
  grips: { // where a hand holds to move it; contacts are in the named part's own space
    head: { part: 'lamp_head', right: { palm: m(80, -40, 25), palmNormal: [-0.95, 0.1, -0.28], fingers: [-0.27, 0.05, 0.96], thumb: [0.1, 1, 0] }, contacts: { thumb: m(54, -33, 14), index: m(45, -50, 42) } },
    arm: { part: 'lamp_arm_upper', right: { palm: m(28, 150, 8), palmNormal: [-0.96, 0, -0.27], fingers: [-0.27, 0, 0.96], thumb: [0, 1, 0] }, contacts: { thumb: m(1, 165, -5.5), index: m(-4, 160, 4), middle: m(-4, 145, 4) } },
  },
};
