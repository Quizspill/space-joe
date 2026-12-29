// Things Joe brings from the house for repairs: ice-cube tray for screws, toothpick, cotton swab, rubbing alcohol, glue.
// Charger and cable: charger.parts.js. Sizes in mm; *points and positions* in METRES. Hand frames as in screwdriver.parts.js.
const m = (...mm) => mm.map((v) => v / 1000);

// Tray for small ice cubes: standing on the table, +Y up, origin = middle of the underside, long side along X, front = +Z.
// 40 wells, because the speaker with the most screws (Bruiser II) has 35 and each screw's hole must be labelled.
const COLS = 10, ROWS = 4, PITCH = [24, 29.5], RIM_Y = 13, FLOOR_Y = 1.8;
export const TRAY = {
  size: [256, RIM_Y, 126], weightG: 45, cols: COLS, rows: ROWS, pitchMm: PITCH, wellMm: [20, 18.5], floorMm: [11.6, 10.1],
  // Well 0 = front left, then along the row; the next row lies behind. label = its field on the masking tape in front of it.
  wells: Array.from({ length: COLS * ROWS }, (_, i) => {
    const c = i % COLS, r = Math.floor(i / COLS), x = (c - (COLS - 1) / 2) * PITCH[0], z = ((ROWS - 1) / 2 - r) * PITCH[1] - 4.8;
    return { index: i, floor: m(x, FLOOR_Y, z), label: { part: `tray_tape_${r + 1}`, u: (c + 0.5) / COLS, widthU: 1 / COLS, center: m(x, RIM_Y + 0.16, z + PITCH[1] / 2) } };
  }),
  tapeMm: [COLS * PITCH[0], 8.4], fieldMm: [PITCH[0], 8.4],
  grips: { carry: { right: { palm: m(134, 8, 0), palmNormal: [-0.8, 0.6, 0], fingers: [-0.5, -0.85, 0], thumb: [0, 0, -1] }, contacts: { thumb: m(124, 13, 8), index: m(124, 11, -8) } } },
};
// Where the n-th screw of a well lies: { position, turn }. Screws lie flat; turn = angle about +Y. Room for four; a fifth lies where the first does.
export function screwSpot(well, n = 0) {
  const k = n % 4, [x, y, z] = TRAY.wells[well].floor;
  return { position: [x + [0, -0.0035, 0.0035, 0][k], y, z + [0, 0.003, 0.0015, -0.0035][k]], turn: (n * 2.4 + well * 1.7) % (2 * Math.PI) };
}

// Stick tools: origin = working tip, body above it along +Y (like the meter probes).
const pen = (y) => ({ right: { palm: m(36, y + 27, 20), palmNormal: [-0.8, -0.35, -0.48], fingers: [-0.45, -0.75, 0.48], thumb: [-0.4, 0.55, 0.73] } });
export const TOOTHPICK = {
  length: 65, diameter: 2.1, weightG: 0.1, tip: [0, 0, 0], tipAxis: [0, -1, 0], states: ['new', 'used'], // used = soft, bent, dirty point; turn the pick round for the other end
  metal: false, grips: { pen: { ...pen(22), contacts: { index: m(0, 24, 1), thumb: m(1, 26, -0.4), middle: m(-1, 20, -0.4) } } },
};
export const SWAB = {
  length: 74, stickDiameter: 2.4, headMm: [5.2, 14], weightG: 0.25, tip: [0, 0, 0], tipAxis: [0, -1, 0], metal: false,
  ends: { a: { point: [0, 0, 0], axis: [0, -1, 0] }, b: { point: m(0, 74, 0), axis: [0, 1, 0] } },
  states: ['new', 'wet', 'used'], // for each end: dry and clean, soaked in alcohol, dirty and squashed
  grips: { pen: { ...pen(30), contacts: { index: m(0, 32, 1.2), thumb: m(1.1, 34, -0.5), middle: m(-1.1, 28, -0.5) } } },
};

// Bottle: standing, +Y up, origin = middle of the underside, label front = +Z.
export const ALCOHOL = {
  size: [72, 184], volumeMl: 473, weightG: { empty: 38, full: 410 },
  body: { yMm: [18, 128], radiusMm: 36.25 }, mouth: { point: m(0, 171, 0), axis: [0, 1, 0], innerRadiusMm: 9.5 },
  liquid: { part: 'alcohol_liquid', emptyY: 0.0022, fullY: 0.129 }, // height of the surface, metres; level 0..1 runs between them
  cap: { part: 'alcohol_cap', position: m(0, 152, 0), axis: [0, 1, 0], turnsToOpen: 1.5, pitchMm: 4 }, // part zero = middle of the cap's lower rim
  dip: 'A swab goes in through the mouth along -Y. It only reaches the liquid at high levels; when it is lower Joe tips a little into the cap.',
  grips: {
    hold: { left: { palm: m(-46, 75, 0), palmNormal: [1, 0, 0], fingers: [0, 0.1, 0.99], thumb: [0, 0.99, -0.1] }, contacts: { thumb: m(-18, 90, -31), index: m(-6, 100, 35.7), middle: m(-6, 78, 35.7) } },
    cap: { right: { palm: m(22, 214, 14), palmNormal: [-0.5, -0.75, -0.43], fingers: [-0.7, -0.6, 0.38], thumb: [-0.1, -0.5, 0.86] }, contacts: { thumb: m(8, 168, 11.6), index: m(-8, 168, 11.6), middle: m(-14, 168, -2) } },
  },
};

// Glue tube: origin = nozzle tip, body above it along +Y, printed front = +Z.
export const GLUE = {
  length: { full: 118 }, radiusMm: 10.5, volumeMl: 28, tip: [0, 0, 0], tipAxis: [0, -1, 0], nozzleBoreMm: 1.6,
  states: { full: 1, half: 0.5, low: 0.2, empty: 0.02 }, // how much is left; the tail is rolled up further each time
  weightG: { full: 34, empty: 7 },
  cap: { part: 'glue_cap', position: m(0, 12.5, 0), axis: [0, -1, 0], turnsToOpen: 2, pitchMm: 1.5 }, // part zero = middle of the cap's open rim
  squeeze: { point: m(0, 50, 0), axis: [0, 0, 1] }, // thumb on +Z, fingers on -Z
  grips: { squeeze: { right: { palm: m(34, 62, -12), palmNormal: [-0.95, -0.2, 0.25], fingers: [-0.35, -0.35, -0.87], thumb: [0, -0.8, 0.6] }, contacts: { thumb: m(1, 46, 9.5), index: m(0, 40, -9.5), middle: m(0, 56, -9) } } },
};

// Parts tray: an old enamel kitchen tray. +Y up, origin = middle of the underside, long side along X.
export const PARTS_TRAY = {
  size: [250, 24.4, 180], weightG: 310, floor: m(0, 1.2, 0), floorMm: [218, 148], // flat inside; put lifted-out parts at y = floor[1]
  metal: 'steel under glassy enamel: does not conduct, except at the chips on the rim',
  grips: { carry: { right: { palm: m(134, 16, 0), palmNormal: [-0.8, 0.6, 0], fingers: [-0.5, -0.85, 0], thumb: [0, 0, -1] }, contacts: { thumb: m(124, 24, 8), index: m(121, 14, -8) } } },
};
// Tea towel folded in half, spread on the table to work on. +Y up, origin = table surface, middle; fold at the back (-Z).
export const TOWEL = {
  size: [500, 360], weightG: 65, surfaceY: 0.003, flatMm: [270, 210], // the middle is perfectly flat at surfaceY: devices, parts and loose screws lie there
};
