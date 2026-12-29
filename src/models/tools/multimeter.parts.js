// Starting kit: cheap manual-range digital multimeter with two probes. Sizes in mm; *points and positions* in METRES.
// Meter space: standing up, +Y = top, +Z = front face, origin = middle of the case. To lie on the table: rotate -90 degrees about X.
const m = (...mm) => mm.map((v) => v / 1000);
const FACE = 12.42; // height of the printed panel

// Selector, clockwise from the top, one click = 18 degrees. value shown = reading rounded to `decimals`, with "1" at
// the far left when it is above max (that is how these meters show over-range).
const pos = [
  ['off', 'OFF', null], ['acv_600', '600', 'V~', 600, 0], ['acv_200', '200', 'V~', 200, 1],
  ['dca_2000u', '2000µ', 'µA', 2000, 0], ['dca_20m', '20m', 'mA', 20, 2], ['dca_200m', '200m', 'mA', 200, 1], ['dca_10', '10A', 'A', 10, 2],
  ['hfe', 'hFE', 'hFE', 1000, 0], ['beep', '•)))', 'Ω', 2000, 0], ['diode', '▶|', 'mV', 2000, 0],
  ['ohm_200', '200', 'Ω', 200, 1], ['ohm_2000', '2000', 'Ω', 2000, 0], ['ohm_20k', '20k', 'kΩ', 20, 2], ['ohm_200k', '200k', 'kΩ', 200, 1], ['ohm_2000k', '2000k', 'kΩ', 2000, 0],
  ['dcv_200m', '200m', 'mV', 200, 1], ['dcv_2000m', '2000m', 'mV', 2000, 0], ['dcv_20', '20', 'V', 20, 2], ['dcv_200', '200', 'V', 200, 1], ['dcv_600', '600', 'V', 600, 0],
];
export const SELECTOR = {
  center: m(0, -3, FACE), axis: [0, 0, 1], clicks: pos.length, parts: ['selector_knob', 'selector_mark'], radiusMm: 19,
  positions: pos.map(([id, label, unit, max, decimals], i) => ({ id, label, unit, max, decimals, angle: -i * 2 * Math.PI / pos.length })), // angle = turn about +Z, radians
};
export const LCD = {
  part: 'lcd_readout', sizeMm: [47, 17], visibleMm: [45.5, 15.5], center: m(0, 43, 10.2), normal: [0, 0, 1], // UV 0..1 over sizeMm, v = 0 at the bottom
  digits: '3 1/2: the left digit is only 1 or blank', digitHeightMm: 12.5, signs: ['-', 'low battery'],
};
export const JACKS = {
  dca10: { label: '10A', color: 'abs_red', point: m(22, -28.5, FACE), axis: [0, 0, -1] },
  vma: { label: 'VΩmA', color: 'abs_red', point: m(22, -40, FACE), axis: [0, 0, -1] }, // red lead for volts, ohms and the beep test
  com: { label: 'COM', color: 'abs_black', point: m(22, -51.5, FACE), axis: [0, 0, -1] },
};
export const HFE = { center: m(-19, -46, FACE), holes: ['E', 'B', 'C', 'E', 'E', 'B', 'C', 'E'] };

// What the texture agents print on meter_panel. x, y in mm from the panel's middle; panel uv = (x / w + 0.5, y / h + 0.5).
const ring = (r, i) => { const a = Math.PI / 2 - i * 2 * Math.PI / pos.length; return [r * Math.cos(a), -3 + r * Math.sin(a)]; };
export const PANEL = {
  part: 'panel_label', size: [61.8, 117.8],
  holes: { lcd: { center: [0, 43], size: [50, 19] }, dial: { center: [0, -3], r: 19.4 }, jacks: Object.values(JACKS).map((j) => ({ center: j.point.slice(0, 2).map((v) => v * 1000), r: 5 })), hfe: { center: [-19, -46], r: 6.4 } },
  print: [
    ...pos.map(([, label], i) => ({ text: label, at: ring(23.6, i), heightMm: 2.1 })),
    ...pos.map((_, i) => ({ tick: true, from: ring(19.9, i), to: ring(21.2, i), widthMm: 0.35 })),
    ...[['V~', 1, 2], ['A⎓', 3, 5], ['Ω', 10, 14], ['V⎓', 15, 19]].map(([text, from, to]) => ({ text, at: ring(28, (from + to) / 2), heightMm: 3, arc: { r: 26.2, from: -from * 18, to: -to * 18 } })), // arc angles in degrees from the top, clockwise = minus
    { brand: true, at: [-14, 29.5], heightMm: 3.4 }, { model: true, at: [18, 29.5], heightMm: 2.6 },
    ...Object.values(JACKS).map((j) => ({ text: j.label, at: [12.2, j.point[1] * 1000], heightMm: 2.4 })),
    { text: 'FUSED 200mA MAX', at: [9.6, -45.6], heightMm: 1.2 }, { text: 'UNFUSED 10A MAX 10s', at: [8.6, -33], heightMm: 1.2 }, { text: '600V MAX', at: [22, -57.6], heightMm: 1.3 },
    { text: 'NPN', at: [-26.6, -38.4], heightMm: 1.6 }, { text: 'PNP', at: [-11.4, -38.4], heightMm: 1.6 }, { text: 'hFE', at: [-19, -54.6], heightMm: 1.8 },
  ],
};
export const METER = {
  size: [70, 126, 25], weightG: 142, batteryCover: { part: 'battery_cover', liftDir: [0, 0, -1], screw: 'battery_screw' },
  screws: [ // axis = the way the screwdriver points
    { part: 'battery_screw', type: 'PH1', lengthMm: 8, point: m(-2, -55.5, -12.2), axis: [0, 0, 1] },
    { part: 'case_screw_left', type: 'PH1', lengthMm: 10, point: m(-26, 52, -7.4), axis: [0, 0, 1], locked: true }, // the insides are not built: do not let these out yet
    { part: 'case_screw_right', type: 'PH1', lengthMm: 10, point: m(26, 52, -7.4), axis: [0, 0, 1], locked: true },
  ],
  grips: {
    turnSelector: { right: { palm: m(45, -45, 55), palmNormal: [-0.45, 0.35, -0.82], fingers: [-0.55, 0.6, -0.58], thumb: [-0.55, -0.6, 0.58] }, contacts: { thumb: m(4, -10, FACE + 5), index: m(-4, 3, FACE + 5) } }, // the knob turns the contacts with it
    hold: { left: { palm: m(-20, -20, -22), palmNormal: [0, 0, 1], fingers: [0.9, 0.42, 0], thumb: [-0.42, 0.9, 0] }, contacts: { thumb: m(-35, 10, 4), index: m(35, 25, -4), middle: m(35, 5, -4), ring: m(35, -15, -4) } },
  },
};

// Probe space: origin = the needle's point, body above it along +Y. Plug space: origin = panel face, pin towards -Z.
export const PROBE = {
  length: 121, tip: [0, 0, 0], tipAxis: [0, -1, 0], bareMetalMm: 17, needleMm: 2, weightG: 11, cable: { point: m(0, 121, 0), dir: [0, 1, 0] },
  grips: { pen: { right: { palm: m(38, 72, 20), palmNormal: [-0.8, -0.35, -0.48], fingers: [-0.45, -0.75, 0.48], thumb: [-0.4, 0.55, 0.73] }, contacts: { index: m(0, 47, 4.4), thumb: m(3.9, 51, -2), middle: m(-3.9, 44, -2) } } },
};
export const PLUG = { pinMm: [4, 11], outMm: 40, cable: { point: m(0, 0, 40), dir: [0, 0, 1] } };
export const LEAD = { lengthMm: 760, radiusMm: 1.35, minBendMm: 12, weightG: 14 };
