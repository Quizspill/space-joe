// Resistors, capacitors, inductors, crystals, diodes, LEDs. Real package sizes, millimetres.
import { circle, roundRect, poly, offset, Path, bend, curve } from './kit.js';
import { markUV } from './marks.js';

// Concave solder ramp against an end face. Local: face at x = 0, pad runs to x = len; w along y.
export function fillet(k, w, len, h, material = 'solder') {
  const pts = [[0, 0], [len, 0]];
  for (let i = 1; i <= 4; i++) { const t = i / 4; pts.push([len * (1 - t) ** 1.8, h * t ** 1.8]); }
  return k.in([0, w / 2, 0], { rx: 90 }, () => k.prism(material, poly(pts, 50), 0, w));
}

// size: L x W, height, terminal length, for resistors (R) and capacitors (C)
export const CHIP = {
  '0402': { L: 1.0, W: 0.5, hR: 0.35, hC: 0.5, t: 0.25, tR: 0.2 },
  '0603': { L: 1.6, W: 0.8, hR: 0.45, hC: 0.8, t: 0.35, tR: 0.3 },
  '0805': { L: 2.0, W: 1.25, hR: 0.5, hC: 0.85, t: 0.5, tR: 0.4 },
  '1206': { L: 3.2, W: 1.6, hR: 0.55, hC: 1.2, t: 0.5, tR: 0.5 },
};
function ends(k, { L, W }, h, t, pad = 0.28) {
  for (const s of [1, -1]) {
    k.box('tin_plate', t, W, 0.02, h, { cx: s * (L - t) / 2, e: 0.045 });
    k.in([s * (L / 2 - 0.02), 0, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, W * 0.92, pad, h * 0.6));
  }
}
export function resistor(k, size, { mark = '' } = {}) {
  const c = CHIP[size], h = c.hR, w = c.L - 2 * c.tR + 0.1;
  k.box('alumina', c.L - 0.06, c.W - 0.03, 0.03, h - 0.03, { e: 0.02 });
  k.box('resistor_glaze', w, c.W - 0.06, h - 0.05, h - 0.005, { e: 0.015, uv: markUV('resistor_glaze', mark, w, c.W) });
  ends(k, c, h, c.tR);
}
export function capacitor(k, size, { grey = false } = {}) {
  const c = CHIP[size];
  k.box(grey ? 'ceramic_grey' : 'ceramic_tan', c.L - 0.1, c.W - 0.03, 0.03, c.hC - 0.02, { e: 0.05 });
  ends(k, c, c.hC, c.t);
}
export function ferrite(k, size) {
  const c = CHIP[size];
  k.box('ferrite_bead', c.L - 0.1, c.W - 0.03, 0.03, c.hC - 0.02, { e: 0.06 });
  ends(k, c, c.hC, c.t);
}

// Aluminium can on a black base (surface mount). d x h.
export function canCap(k, { d = 6.3, h = 5.4, mark = '100' } = {}) {
  const b = d + 0.3, c = b * 0.16, H = h, base = poly([[-b / 2, -b / 2], [b / 2 - c, -b / 2], [b / 2, -b / 2 + c], [b / 2, b / 2 - c], [b / 2 - c, b / 2], [-b / 2, b / 2]]);
  k.prism('plastic_black', base, 0.1, 0.55).box('plastic_black', b * 0.7, b * 0.7, 0.5, 0.95, { e: 0.1 });
  const r = d / 2;
  k.turn('aluminium_can', [[0, 0.9], [r - 0.3, 0.9], [r - 0.05, 1.0], [r, 1.2], [r, 1.45], [r - 0.25, 1.75], [r - 0.25, 1.95], [r, 2.2], [r, H - 0.35], [r - 0.12, H - 0.1], [r - 0.35, H], [r - 0.55, H - 0.04], [r - 0.6, H - 0.06], [0, H - 0.06]], 48);
  k.m('cap_top').slab(circle(r - 0.5, 48), H - 0.08, H - 0.03, 0.01, { seg: 1, uv: markUV('cap_top', mark, d, d) });
  for (const s of [1, -1]) k.box('tin_plate', d * 0.32, 0.65, 0.02, 0.18, { cx: s * (b / 2 + 0.1), e: 0.04 }).in([s * (b / 2 + 0.1 + d * 0.16), 0, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, 0.9, 0.4, 0.16));
}

// Radial electrolytic with a printed sleeve, standing on its leads. lying: tipped over on +y, leads bent down.
export function radialCap(k, { d = 6.3, h = 11, lead = 2.5, lying = false, sleeve = 'cap_sleeve_black' } = {}) {
  const r = d / 2, body = () => {
    k.turn(sleeve, [[r - 0.9, 0], [r - 0.25, 0], [r, 0.25], [r, 1.5], [r - 0.3, 1.85], [r - 0.3, 2.1], [r, 2.45], [r, h - 0.3], [r - 0.2, h], [r - 0.75, h], [r - 0.75, h - 0.1], [r - 0.9, h - 0.1], [r - 0.9, 0]], 48, { uv: (x, y, u, v) => [u, v / (h + d)] });
    // the top is scored so it opens before it bursts
    const v = r - 0.8, cut = [];
    k.turn('aluminium_can', [[0, h - 0.4], [v + 0.02, h - 0.4], [v + 0.02, h - 0.1], [v - 0.1, h - 0.06], [0, h - 0.06]], 48);
    for (const a of [0, 90]) k.in([0, 0, h - 0.06], { rz: a + 45 }, () => k.box('burn_soot', v * 1.5, 0.12, -0.02, 0.012, { e: 0.005 }));
    k.turn('rubber_black', [[0, 0.15], [r - 0.88, 0.15], [r - 0.88, 0.5], [0, 0.5]], 32);
  };
  const s = lead / 2, w = circle(0.25, 10);
  if (!lying) {
    k.in([0, 0, 0.1], {}, body);
    for (const x of [s, -s]) { k.sweep('tin_plate', [[x, 0, 0.4], [x, 0, -k.t - 0.8]], w); joint(k, x, 0, -k.t); }
  } else {
    k.in([0, 1.6, r], { rx: -90 }, body);
    for (const x of [s, -s]) { k.sweep('tin_plate', bend([[x, 1.9, r], [x, 0, r], [x, 0, -k.t - 0.8]], 0.7, 5), w); joint(k, x, 0, 0, 1); }
  }
}

// Through-hole joint: a small shiny volcano around a lead. z = the board face it sits on, dir -1 = under the board.
export function joint(k, x, y, z, dir = -1, { r = 0.75, h = 0.9, material = 'solder' } = {}) {
  k.in([x, y, z], dir < 0 ? { rx: 180 } : {}, () => k.turn(material, [[0, -0.05], [r, -0.05], [r, 0.03], [r * 0.72, h * 0.2], [r * 0.5, h * 0.5], [r * 0.38, h * 0.85], [r * 0.2, h], [0, h]], 16, { hard: 60 }));
}

export function inductor(k, { a = 4, h = 2, mark = '4R7' } = {}) {
  const uv = markUV('inductor_ferrite', mark, a, a);
  k.m('inductor_ferrite').slab(roundRect(a, a, a * 0.09, 4), 0.12, h, 0.12, { uv });
  for (const s of [1, -1]) k.box('tin_plate', a * 0.24, a * 0.5, 0.01, 0.2, { cx: s * a * 0.42, e: 0.03 }).in([s * a * 0.54, 0, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, a * 0.5, 0.35, 0.22));
}

// Open drum coil: ferrite core with copper turns.
export function drumCoil(k, { d = 6, h = 4 } = {}) {
  const r = d / 2, pts = [], n = 7;
  k.turn('ferrite_bead', [[0, 0.1], [r - 0.1, 0.1], [r, 0.2], [r, 0.75], [r - 0.1, 0.85], [r * 0.5, 0.85], [r * 0.5, h - 0.8], [r - 0.1, h - 0.8], [r, h - 0.7], [r, h - 0.1], [r - 0.1, h], [0, h]], 40);
  const turns = Math.floor((h - 1.75) / 0.32);
  for (let i = 0; i <= turns * 20; i++) { const a = i / 20 * 2 * Math.PI, q = r * 0.86; pts.push([q * Math.cos(a), q * Math.sin(a), 1.05 + (i / 20) * 0.32]); }
  k.sweep('copper_enamel', pts, circle(0.16, n));
  for (const s of [1, -1]) k.box('tin_plate', 1.1, 1.6, 0.01, 0.3, { cx: s * (r - 0.2), e: 0.05 }).in([s * (r + 0.33), 0, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, 1.6, 0.4, 0.25));
}
// Ring coil standing on edge, thick enamelled wire (sound filter).
export function toroid(k, { d = 9, t = 4, turns = 14 } = {}) {
  const R = d / 2 - 1.5, a = 1.2, H = d / 2 + 0.7, pts = [], N = turns * 14;
  k.in([0, 0, H], { rx: 90 }, () => {
    const o = circle(R + a, 48);
    k.m('ferrite_bead').loft(o, new Path(-0.2, -t / 2 + 0.5).arc('d', 0, -t / 2 + 0.7, 3).line(0, t / 2 - 0.7).arc('z', -0.2, t / 2 - 0.5, 3).line(-2 * a + 0.2, t / 2 - 0.5).arc('d', -2 * a, t / 2 - 0.7, 3).line(-2 * a, -t / 2 + 0.7).arc('z', -2 * a + 0.2, -t / 2 + 0.5, 3).line(-0.2, -t / 2 + 0.5));
    for (let i = 0; i <= N; i++) {
      const f = i / N, A = -Math.PI / 2 + 0.35 + f * (2 * Math.PI - 0.7), q = f * turns * 2 * Math.PI, c = Math.cos(q), s = Math.sin(q);
      const p = 1 / Math.max(Math.abs(c), Math.abs(s)) ** 0.4, rr = R + (a + 0.35) * c * p, z = (t / 2 - 0.1) * s * p;
      pts.push([rr * Math.cos(A), rr * Math.sin(A), z]);
    }
    k.sweep('copper_enamel', curve([[1.5, -H - 1.6, 0], [1.6, -H + 0.5, -0.9], ...pts.filter((_, i) => i % 2 === 0 && i > 11 && i < N - 11), [-1.3, -H + 0.6, 0.9], [-1.5, -H - 1.6, 0]], 0.35), circle(0.27, 8));
  });
  for (const x of [1.5, -1.5]) joint(k, x, 0, 0, 1, { r: 0.9, h: 0.5 });
}

// Ceramic crystal, 3.2 x 2.5, welded metal lid
export function crystal3225(k) {
  k.box('ceramic_dark', 3.2, 2.5, 0.05, 0.45, { e: 0.05, r: 0.2 }).box('nickel_lid', 2.75, 2.05, 0.44, 0.75, { e: 0.07, r: 0.3 });
  for (const x of [1, -1]) for (const y of [1, -1]) k.box('contact_gold', 0.75, 0.7, 0.0, 0.14, { cx: x * 1.25, cy: y * 0.93, e: 0.02 }).in([x * 1.6, y * 0.9, 0], { rz: x > 0 ? 0 : 180 }, () => fillet(k, 0.7, 0.3, 0.18));
}
// Low metal crystal can lying flat, wide type with two bent feet (or two leads)
export function crystalCan(k) {
  const pill = roundRect(11, 4.6, 2.29, 12), cap = roundRect(10.2, 3.8, 1.89, 12);
  k.box('plastic_black', 11.4, 4.7, 0.05, 0.6, { e: 0.08, r: 0.6 });
  k.m('nickel_lid').slab(pill, 0.6, 1.0, 0.08, { seg: 2 }).loft(cap, new Path(0, 0.9).line(0, 3.0).arc('z', -0.5, 3.5, 5)).cap(offset(cap, -0.5), [], 3.5).cap(cap, [], 0.9, false);
  for (const s of [1, -1]) k.strip('tin_plate', [[s * 4.5, 0.12], [s * 6.6, 0.12]], 0.8, 0.2).in([s * 6.6, 0, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, 0.9, 0.4, 0.2));
}
// Thin watch crystal cylinder lying down
export function crystalCylinder(k) {
  k.in([0, 0.6, 1.05], { rx: -90 }, () => k.turn('nickel_lid', [[0, 0], [0.8, 0], [0.95, 0.1], [0.95, 0.35], [1, 0.4], [1, 5.8], [0.85, 6], [0, 6]], 24));
  for (const s of [1, -1]) k.sweep('tin_plate', bend([[s * 0.35, 0.8, 1.05], [s * 0.35, -0.4, 1.05], [s * 0.6, -1.6, 0.15], [s * 0.6, -2.8, 0.15]], 0.5, 4), circle(0.14, 8)).in([s * 0.6, -2.2, 0], {}, () => k.box('solder', 0.8, 1.5, 0, 0.35, { e: 0.17 }));
}

// Moulded diode with folded leads (SMA), and the small SOD-123
export function diode(k, { L = 4.3, W = 2.6, h = 2.2, lw = 1.4 } = {}) {
  const o = roundRect(L, W, 0.16, 2), m = h / 2;
  k.m('ic_epoxy').loft(o, new Path(-0.12, 0.1).line(0, m).line(-0.12, h), { uv: () => [0.06, 0.06] }).cap(offset(o, -0.12), [], h, true, () => [0.06, 0.06]).cap(offset(o, -0.12), [], 0.1, false, () => [0.06, 0.06]);
  k.box('silk_white', 0.45, W - 0.3, h - 0.02, h + 0.008, { cx: -L / 2 + 0.75, e: 0.004 });
  for (const s of [1, -1]) k.strip('tin_plate', [[s * (L / 2 - 0.2), m], [s * (L / 2 + 0.16), m], [s * (L / 2 + 0.16), 0.12], [s * (L / 2 - 0.9), 0.12]], lw, 0.2).in([s * (L / 2 + 0.24), 0, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, lw, 0.45, 0.6));
}
export const sod123 = (k) => diode(k, { L: 2.7, W: 1.6, h: 1.1, lw: 0.6 });

// Chip LED: white base, clear dome
export function led(k, size = '0603') {
  const c = CHIP[size];
  k.box('plastic_white', c.L, c.W, 0.02, 0.3, { e: 0.03 }).box('led_epoxy', c.L * 0.68, c.W, 0.28, c.W * 0.85, { e: 0.08 });
  for (const s of [1, -1]) k.box('contact_gold', c.L * 0.16, c.W, 0.01, 0.34, { cx: s * c.L * 0.43, e: 0.02 }).in([s * c.L * 0.5, 0, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, c.W * 0.9, 0.3, 0.28));
}
// 3 mm round LED on bent leads, pointing to -y over the board edge (or straight up)
export function led3(k, { up = false, reach = 4 } = {}) {
  const lens = () => {
    k.turn('led_epoxy', [[0, 0], [1.9, 0], [1.9, 1], [1.5, 1], [1.5, 3.3], [1.42, 3.85], [1.2, 4.3], [0.85, 4.65], [0.45, 4.8], [0, 4.85]], 32, { hard: 50 });
    k.box('tin_plate', 0.9, 0.5, 0.9, 2.2, { cx: -0.55, e: 0.05 }).box('tin_plate', 0.35, 0.4, 0.9, 2.1, { cx: 0.6, e: 0.05 });
  };
  k.in(up ? [0, 0, 4] : [0, -1, 2.1], up ? {} : { rx: 90 }, lens);
  for (const x of [1.27, -1.27]) {
    k.sweep('tin_plate', up ? [[x, 0, 4.1], [x, 0, -2.2]] : bend([[x, -1.1, 2.1], [x, reach - 1, 2.1], [x, reach - 1, -2.2]], 0.8, 5), roundRect(0.45, 0.45, 0.05, 2));
    joint(k, x, up ? 0 : reach - 1, 0, 1, { h: 0.7 });
  }
}
