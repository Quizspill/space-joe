// Wire-to-board connectors, ribbon sockets, USB, jack, card slot, spring contacts, microphone.
// Local frame: x along the pin row, +y = back, mouth or latch side = -y, z up from the board. Real sizes, millimetres.
import { roundRect, circle, offset, move, Path, poly, roundPoly, bend, curve, rng } from './kit.js';
import { joint, fillet } from './passives.js';

// ---------- crimp connectors ----------
// edge = housing width beyond the outer pins, d = depth, h = header height, floor = thickness of the header's bottom,
// pd/ph = plug depth and height, pin = pin size
export const FAMILY = {
  XH: { pitch: 2.5, edge: 2.45, d: 5.75, h: 7.0, floor: 1.0, pd: 4.2, ph: 8.8, pin: 0.64, wire: 0.8 },
  PH: { pitch: 2.0, edge: 1.95, d: 4.5, h: 6.0, floor: 0.9, pd: 3.4, ph: 7.4, pin: 0.5, wire: 0.65 },
  ZH: { pitch: 1.5, edge: 1.5, d: 3.5, h: 4.2, floor: 0.7, pd: 2.4, ph: 5.3, pin: 0.4, wire: 0.5 },
  GH: { pitch: 1.25, edge: 1.5, d: 3.2, h: 4.0, floor: 0.7, pd: 2.1, ph: 5.0, pin: 0.35, wire: 0.45 },
};
export const pinX = (fam, n, i) => (i - (n - 1) / 2) * FAMILY[fam].pitch;

// Header on the board. smd: feet instead of through pins.
export function header(k, { fam = 'PH', n = 2, material = 'connector_white', smd = false, corroded = false } = {}) {
  const f = FAMILY[fam], W = (n - 1) * f.pitch + 2 * f.edge, w = 0.55, a = W / 2, b = f.d / 2, s = Math.min(a - w - 0.35, W * 0.24);
  k.as(`${k.group}_housing`, () => {
    // walls with the wide key slot at the front, and a floor
    const wall = roundPoly([[-s, -b, 0.1], [-s, -b + w, 0.1], [-a + w, -b + w, 0.15], [-a + w, b - w, 0.15], [a - w, b - w, 0.15], [a - w, -b + w, 0.15], [s, -b + w, 0.1], [s, -b, 0.1], [a, -b, 0.2], [a, b, 0.2], [-a, b, 0.2], [-a, -b, 0.2]], 0.1, 2);
    k.m(material).slab(wall, 0.05, f.h, 0.06, { seg: 1 });
    k.box(material, W - 0.1, f.d - 0.1, 0, f.floor, { e: 0.08 });
    for (const x of [-1, 1]) k.box(material, 0.5, 0.5, f.floor, f.h * 0.75, { cx: x * (a - w - 0.1), cy: b - w - 0.15, e: 0.08 }); // guide ribs
  });
  k.as(`${k.group}_pins`, () => {
    const o = roundRect(f.pin, f.pin, 0.06, 2);
    for (let i = 0; i < n; i++) k.in([pinX(fam, n, i), 0.1, 0], {}, () => {
      k.sweep('tin_plate', smd ? bend([[0, b + 1.1, 0.12], [0, 0, 0.12], [0, 0, f.h - 1]], f.pin * 1.8, 5) : [[0, 0, -k.t - 1], [0, 0, f.h - 1.3], [0, 0, f.h - 1]], o, { scale: (t) => (t === 1 ? 0.55 : 1) });
      if (smd) k.in([0, b + 1.1, 0], { rz: 90 }, () => fillet(k, f.pin * 1.4, 0.4, 0.25)); else joint(k, 0, 0, -k.t, -1, { r: 0.65, h: 0.8 });
    });
    if (smd) for (const x of [-1, 1]) k.box('tin_plate', 0.7, 1.8, 0, 0.9, { cx: x * (a + 0.12), e: 0.05 }).in([x * (a + 0.47), 0, 0], { rz: x > 0 ? 0 : 180 }, () => fillet(k, 1.8, 0.5, 0.5));
  });
  if (corroded) k.as(`${k.group}_corrosion`, () => { for (let i = 0; i < n; i++) k.in([pinX(fam, n, i), 0.1, f.floor], {}, () => crust(k, 0.62, f.h * 0.42, 40 + i)); });
}

// Plug with crimped contacts. z = 0 is the header's floor when fully home, wires leave at +z = FAMILY.ph.
export function plug(k, { fam = 'PH', n = 2, material = 'connector_white', corroded = false } = {}) {
  const f = FAMILY[fam], iw = (n - 1) * f.pitch + 2 * (f.edge - 0.55) - 0.12, H = f.ph, y0 = 0.1, front = y0 - f.pd / 2;
  const hole = (i, r) => move(roundRect(r * 2, r * 2, r * 0.4, 4), pinX(fam, n, i), 0), all = [...Array(n).keys()];
  k.as('plug_housing', () => k.in([0, y0, 0], {}, () => {
    const o = roundRect(iw, f.pd, 0.18, 4), m = k.m(material), W0 = f.wire * 0.78, P0 = f.pin * 0.78;
    m.loft(o, new Path(-0.15, 0).arc('d', 0, 0.15, 2).line(0, H - 0.12).arc('z', -0.12, H, 2));
    m.cap(offset(o, -0.12), all.map((i) => offset(hole(i, W0), 0.06)), H, true).cap(offset(o, -0.15), all.map((i) => offset(hole(i, P0), 0.06)), 0, false);
    k.in([0, 0, H], {}, () => { for (const i of all) k.m(material).pocket(hole(i, W0), 0.06, H * 0.3, true); });
    for (const i of all) k.m(material).loft(hole(i, P0), new Path(0, 1.2).line(0, 0.06).arc('z', 0.06, 0, 4)).cap(hole(i, P0), [], 1.2, false);
    k.box(material, iw * 0.42, 0.55, H * 0.12, H - 0.5, { cy: front - y0 - 0.2, e: 0.12 }); // key rib that fills the header's slot
    for (const s of [-1, 1]) k.box(material, iw * 0.5 + 0.05, 0.42, H * 0.82, H - 0.02, { cx: s * iw * 0.24, cy: front - y0 - 0.14, e: 0.1 }); // finger ledge
  }));
  k.as('plug_contacts', () => { for (const i of all) k.in([pinX(fam, n, i), y0, 0], {}, () => {
    k.box('tin_plate', f.pin * 1.7, f.pin * 1.7, 0.35, 1.3, { e: 0.05 }); // mouth of the crimp seen from below
    k.in([0, 0, H * 0.71], {}, () => { // wings folded over the wire
      k.box('tin_plate', f.wire * 0.95, f.wire * 0.95, 0, H * 0.24, { e: 0.08, r: f.wire * 0.3, n: 4 });
    });
    if (corroded) k.in([0, 0, 0.1], { rx: 180 }, () => crust(k, 0.6, 0.35, 70 + i));
  }); });
}
// Where wire i enters the plug, in the plug's frame.
export const plugWire = (fam, n, i) => [pinX(fam, n, i), 0.1, FAMILY[fam].ph * 0.86];

// ---------- ribbon cable socket with a flip latch ----------
export function fpcSocket(k, { n = 6, pitch = 1, open = false, material = 'connector_white' } = {}) {
  const W = (n - 1) * pitch + 5, a = W / 2, D = 5.2, H = 2.4, b = D / 2, slot = (n - 1) * pitch + 2;
  k.as(`${k.group}_housing`, () => {
    // side view with the ribbon slot open to the front (-y)
    const side = roundPoly([[-b, 0], [b - 0.5, 0], [b - 0.5, H - 0.8], [0.4, H - 0.8], [0.4, H - 1.1], [0, 1.15], [0, 0.75], [-b, 0.75]].map(([y, z]) => [y, z]), 0.06, 2);
    k.in(null, { o: [-slot / 2, 0, 0], X: [0, 1, 0], Y: [0, 0, 1], Z: [1, 0, 0] }, () => k.prism(material, side, 0, slot));
    k.box(material, slot + 0.1, 1.7, H - 0.85, H, { cy: 1.2, e: 0.08 });
    for (const s of [-1, 1]) k.box(material, a - slot / 2, D, 0, H, { cx: s * (a + slot / 2) / 2, e: 0.1 }).box('tin_plate', 0.7, 1.6, 0, 0.5, { cx: s * (a + 0.2), cy: 0.6, e: 0.05 });
  });
  k.as(`${k.group}_pins`, () => { for (let i = 0; i < n; i++) k.in([(i - (n - 1) / 2) * pitch, 0, 0], { rz: 90 }, () => {
    k.strip('tin_plate', [[-1.9, 0.98], [0.6, 0.98], [1.9, 0.5], [2.2, 0.1], [3.1, 0.1]], 0.3, 0.15, { r: 0.2 });
    k.in([3.05, 0, 0], {}, () => fillet(k, 0.36, 0.4, 0.2));
  }); });
  // the latch bar turns about its pivot; closed = 0 degrees, open = 100 degrees up
  k.as(`${k.group}_latch`, () => k.in([0, 0.1, H - 0.95], { rx: open ? -100 : 0 }, () => {
    k.box('connector_latch', slot + 1.6, 2.5, 0, 0.85, { cy: -1.35, e: 0.12 }).box('connector_latch', slot * 0.8, 0.35, 0.8, 1.05, { cy: -2.2, e: 0.1 });
  }), [0, 0.1, H - 0.95]);
}
// Flat ribbon along a path. The end strip carries bare tin contacts, with a blue stiffener on the back.
export function ribbon(k, pts, { n = 6, pitch = 1, up = [1, 0, 0], ends = [true, true] } = {}) {
  const w = (n + 1) * pitch, sec = roundRect(w, 0.22, 0.05, 2);
  k.sweep('ribbon_white', pts, sec, { up });
  for (const [on, i, j] of [[ends[0], 0, 1], [ends[1], pts.length - 1, pts.length - 2]]) if (on) {
    const p = pts[i], t = [0, 1, 2].map((c) => pts[j][c] - p[c]), l = Math.hypot(...t), T = t.map((v) => v / l), Y = [up[1] * T[2] - up[2] * T[1], up[2] * T[0] - up[0] * T[2], up[0] * T[1] - up[1] * T[0]];
    // frame: x = across the ribbon, y = along it, z = its face
    const Z = [up[1] * T[2] - up[2] * T[1], up[2] * T[0] - up[0] * T[2], up[0] * T[1] - up[1] * T[0]];
    k.in(p, { o: p, X: up, Y: T, Z }, () => {
      k.box('ribbon_blue', w + 0.02, 5, -0.24, -0.1, { cy: 2.52, e: 0.02 });
      for (let c = 0; c < n; c++) k.box('tin_plate', pitch * 0.6, 3.6, 0.09, 0.14, { cx: (c - (n - 1) / 2) * pitch, cy: 1.82, e: 0.015 });
    });
  }
}

// ---------- USB ----------
const MICRO = [[-3.75, 2.55, 0.35], [-3.75, 0.95, 0.5], [-2.9, 0.05, 0.45], [2.9, 0.05, 0.45], [3.75, 0.95, 0.5], [3.75, 2.55, 0.35]];
// Folded steel shell: outline in xz, open at the mouth (-y), closed at the back by the plastic body.
function shell(k, material, o, t, front, back, flare = 0) {
  k.in([0, 0, 0], { rx: 90 }, () => { // local z = -y (towards the mouth), local y = z
    const p = new Path(-t, -back + 0.6).line(-t, -back).line(0, -back).line(0, front - flare);
    if (flare) p.arc('z', flare, front, 4).line(flare - t, front).arc('d', -t, front - flare - t * 0.4, 4); else p.arc('z', -t / 2, front + t / 2, 3).arc('d', -t, front, 3);
    k.m(material).loft(o, p.line(-t, -back + 0.6));
  });
}
// micro-USB receptacle. Fault states: broken = levered up with cracked joints, bent = contacts pushed in, dirt = packed lint.
// up = standing on the board with its mouth away from it (see microUsbUp)
export function microUsb(k, { up = false, broken = false, bent = false, dirt = false, corroded = false } = {}) {
  const o = roundPoly([...MICRO].reverse().map(([x, z, r]) => [-x, z, r]), 0.4, 6), g = k.group, tilt = broken ? { rx: 7, rz: 3.5 } : {};
  k.in([broken ? 0.25 : 0, broken ? -0.35 : 0, broken ? 0.25 : 0], tilt, () => {
    k.as(`${g}_shell`, () => {
      shell(k, 'port_steel', o, 0.22, 2.75, 2.3, 0.28);
      for (const s of [-1, 1]) { // side tabs and the two spring windows on top
        if (up) k.box('port_steel', 0.25, 1.8, 0.7, 1.9, { cx: s * 3.72, cy: 2.9, e: 0.05 }); else
        k.box('port_steel', 0.25, 1.4, -0.75, 0.9, { cx: s * 3.72, cy: 1.3, e: 0.05 }).box('port_steel', 0.25, 1.4, -0.75, 0.9, { cx: s * 3.72, cy: -0.9, e: 0.05 });
        k.box('burn_soot', 0.55, 1.5, 2.5, 2.558, { cx: s * 1.7, cy: 0, e: 0.004 }).in([s * 1.7, 0.6, 2.56], { rz: 90 }, () => k.strip('port_steel', [[0, -0.04], [-0.5, 0.05], [-1.3, -0.16]], 0.4, 0.08));
      }
    });
    k.as(`${g}_tongue`, () => {
      k.box('plastic_black', 6.7, 1.0, 0.35, 2.3, { cy: 1.85, e: 0.08 }).box('plastic_black', 3.6, 3.6, 1.45, 2.0, { cy: -0.2, e: 0.1 });
    });
    k.as(`${g}_contacts`, () => { for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.65, off = bent && (i === 0 || i === 1);
      k.in([x, 0, 0], { rz: -90 }, () => k.strip('contact_gold', off ? [[1.75, 1.4], [0.8, 1.34], [0.1, 0.75], [0.5, 0.42]] : [[1.75, 1.42], [0.2, 1.42], [-1.4, 1.4]], 0.26, 0.09));
      const lift = broken && i !== 4 ? 0.22 : 0;
      k.in([x, 2.3, 0], { rz: 90 }, () => k.strip('tin_plate', up ? [[-0.3, 0.55], [0.4, 0.5], [0.68 - lift, 0.2], [0.68 - lift * 1.3, -0.9]] : [[-0.3, 0.55], [0.15, 0.5], [0.35, 0.08 + lift], [1.0, 0.07 + lift * 1.3]], 0.28, 0.12, { r: 0.12 }));
    } });
    if (dirt) k.as(`${g}_lint`, () => lint(k, 6.2, 2.0, 1.25));
    if (corroded) k.as(`${g}_corrosion`, () => { for (const [x, y, z, r] of [[-2.7, -2.5, 1.4, 0.7], [1.1, -2.1, 1.5, 0.85], [2.9, -2.6, 2.2, 0.55], [3.8, 1.2, 0.2, 0.8]]) k.in([x, y, z], { rx: 90 }, () => crust(k, r, r * 0.6, Math.round(100 * r))); });
  });
  if (!up) k.as(`${g}_joints`, () => {
    for (const s of [-1, 1]) for (const y of [1.3, -0.9]) {
      if (broken) crackedPuddle(k, s * 3.95, y, 0.95); else k.in([s * 3.8, y, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, 1.5, 0.85, 0.75));
      joint(k, s * 3.72, y, -k.t, -1, { r: 0.8, h: 0.35 });
    }
    for (let i = 0; i < 5; i++) if (!broken || i === 4) k.in([(i - 2) * 0.65, 3.25, 0], { rz: 90 }, () => fillet(k, 0.34, 0.4, 0.2));
  });
}
export function microUsbUp(k, o = {}) {
  const g = k.group;
  k.in([0, -1.3, 3.05], { rx: -90 }, () => microUsb(k, { ...o, up: true }));
  k.as(`${g}_base`, () => k.box('plastic_black', 6.6, 2.1, 0.02, 0.85, { e: 0.08 }));
  k.as(`${g}_joints`, () => {
    for (const s of [-1, 1]) { if (o.broken) crackedPuddle(k, s * 3.9, 0, 0.95); else k.in([s * 3.8, 0, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, 1.4, 0.85, 0.75)); joint(k, s * 3.72, 0, -k.t, -1, { r: 0.85, h: 0.35 }); }
    for (let i = 0; i < 5; i++) if (!o.broken || i === 4) k.in([(i - 2) * 0.65, -2.15, 0], { rz: -90 }, () => fillet(k, 0.34, 0.4, 0.2));
  });
}
// Solder left behind on the board after a tab tore out of it: a dull ring with a crack.
function crackedPuddle(k, x, y, r) {
  const wob = (a) => 1 + 0.1 * Math.sin(3 * a + x) + 0.06 * Math.sin(8 * a);
  k.in([x, y, 0], {}, () => k.turn('solder_cold', [[0, 0.02], [r, 0.02], [r * 0.9, 0.2], [r * 0.6, 0.42], [r * 0.48, 0.38], [r * 0.4, 0.1], [0, 0.08]], 24, { wob }));
}

export function usbC(k, { broken = false, bent = false, dirt = false, corroded = false } = {}) {
  const o = roundRect(8.94, 3.16, 1.57, 16), g = k.group;
  k.in([0, broken ? -0.4 : 0, broken ? 0.3 : 0], broken ? { rx: 6, rz: -4 } : {}, () => {
    k.as(`${g}_shell`, () => {
      shell(k, 'port_steel', move(o, 0, 1.6), 0.28, 3.65, 3.6);
      for (const s of [-1, 1]) k.box('port_steel', 0.3, 1.1, -0.8, 1.2, { cx: s * 4.4, cy: 1.9, e: 0.05 }).box('port_steel', 0.3, 1.8, -0.8, 1.2, { cx: s * 4.4, cy: -2.1, e: 0.05 });
    });
    k.as(`${g}_tongue`, () => k.box('plastic_black', 8.2, 1.4, 0.35, 2.85, { cy: 2.7, e: 0.1, r: 0.68, n: 6 }).box('plastic_black', 6.7, 5.4, 1.25, 1.95, { cy: -0.4, e: 0.12 }).box('plastic_black', 7.3, 1.3, 0.95, 2.25, { cy: 1.6, e: 0.1 }));
    k.as(`${g}_contacts`, () => {
      for (const f of [0, 1]) for (let i = 0; i < 12; i++) if (!(bent && f && i > 7 && i < 10)) k.box('contact_gold', 0.28, 3.4, f ? 1.93 : 1.23, f ? 1.98 : 1.28, { cx: (i - 5.5) * 0.5, cy: -1.1, e: 0.02 });
      if (bent) for (const i of [8, 9]) k.in([(i - 5.5) * 0.5, 0.6, 0], { rz: -90 }, () => k.strip('contact_gold', [[0, 1.98], [1.2, 2.02], [1.9, 2.5], [2.6, 2.3]], 0.26, 0.07));
      for (let i = 0; i < 12; i++) k.in([(i - 5.5) * 0.5, 3.3, 0], { rz: 90 }, () => k.strip('tin_plate', [[-0.2, 0.6], [0.2, 0.5], [0.35, broken ? 0.3 : 0.07], [0.95, broken ? 0.32 : 0.07]], 0.26, 0.12, { r: 0.12 }));
    });
    if (dirt) k.as(`${g}_lint`, () => k.in([0, -2, 0.3], {}, () => lint(k, 7, 2.1, 1.3)));
    if (corroded) k.as(`${g}_corrosion`, () => { for (const [x, y, z, r] of [[-3, -3.3, 1.6, 0.7], [1.4, -3.1, 1.7, 0.8], [3.5, -3.5, 1.1, 0.5]]) k.in([x, y, z], { rx: 90 }, () => crust(k, r, r * 0.6, Math.round(100 * r))); });
  });
  k.as(`${g}_joints`, () => {
    for (const s of [-1, 1]) for (const y of [1.9, -2.1]) { if (broken) crackedPuddle(k, s * 4.6, y, 0.9); else k.in([s * 4.5, y, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, 1.5, 0.7, 0.7)); joint(k, s * 4.4, y, -k.t, -1, { r: 0.75, h: 0.35 }); }
    if (!broken) for (let i = 0; i < 12; i++) k.in([(i - 5.5) * 0.5, 4.2, 0], { rz: 90 }, () => fillet(k, 0.3, 0.35, 0.2));
  });
}

// ---------- audio jack, card slot ----------
export function jack35(k, { corroded = false } = {}) {
  const g = k.group;
  k.as(`${g}_body`, () => {
    const W = 6, L = 11.5, H = 5, bore = move(circle(1.8, 32), 0, 2.5), snout = move(circle(2.25, 40), 0, 2.5), ring = (o, d) => offset(o, d);
    k.in([0, -L / 2 + 0.2, 0], { rx: 90 }, () => { // local z points out of the mouth
      const face = move(roundRect(W, H - 0.1, 0.25, 4), 0, H / 2 + 0.05), m = k.m('plastic_black');
      m.loft(face, new Path(-0.1, -L).arc('d', 0, -L + 0.1, 2).line(0, -0.1).arc('z', -0.1, 0, 2)).cap(offset(face, -0.1), [], -L, false);
      m.cap(offset(face, -0.1), [ring(snout, -0.01)], 0);
      m.loft(snout, new Path(-0.01, 0).line(-0.01, 1.85).arc('z', -0.16, 2, 3)).cap(ring(snout, -0.16), [ring(bore, 0.2)], 2);
      m.loft(bore, new Path(0.2, 2).arc('d', 0, 1.8, 3).line(0, -8.8)).cap(bore, [], -8.8);
      // contact springs show inside the bore
      for (const [a, z] of [[90, -2.2], [-90, -4.4], [0, -6.4]]) k.in([0, 2.5, z], { rz: a }, () => k.strip('contact_gold', [[1.85, 1.2], [1.4, 0], [1.85, -1.2]], 1.0, 0.1));
    });
  });
  k.as(`${g}_pins`, () => { for (const [x, y] of [[-3, -3.2], [-3, 1.2], [3, -1], [3, 3.6]]) k.in([x, y, 0], { rz: x < 0 ? 180 : 0 }, () => {
    k.strip('tin_plate', [[-0.6, 2.4], [0.1, 2.4], [0.1, 0.1], [0.95, 0.1]], 1.2, 0.2);
    k.in([0.95, 0, 0], {}, () => fillet(k, 1.3, 0.45, 0.25));
    if (corroded) k.in([0.5, 0, 0.1], {}, () => crust(k, 0.8, 0.5, 7));
  }); });
}
export function cardSlot(k) {
  const g = k.group, W = 14, D = 14.6;
  k.as(`${g}_frame`, () => { k.box('plastic_black', W - 0.6, D - 0.6, 0, 0.45, { e: 0.05 }).box('plastic_black', W - 1, 1.2, 0.3, 1.5, { cy: D / 2 - 1, e: 0.1 }); for (const s of [-1, 1]) k.box('plastic_black', 0.7, D - 1, 0.3, 1.45, { cx: s * (W / 2 - 0.6), e: 0.08 }); });
  k.as(`${g}_cover`, () => {
    const o = roundPoly([[-7, 7.3], [-7, -6.1], [-5.8, -7.3], [2.6, -7.3], [3.3, -6.4], [5.4, -6.4], [6.1, -7.3], [7, -7.3], [7, 7.3]], 0.3, 3);
    const win = [roundPoly([[-5.4, 1.2], [-3.8, 1.2], [-3.8, 5.2], [-5.4, 5.2]], 0.3, 3), roundPoly([[3, 3.6], [5.4, 3.6], [5.4, 4.8], [3, 4.8]], 0.3, 3), move(roundRect(1.1, 3.2, 0.4, 4), 0.5, -3)];
    k.m('port_steel').slab(o, 1.45, 1.67, 0.05, { holes: win, seg: 1 });
    for (const s of [-1, 1]) k.box('port_steel', 0.2, 10.5, 0.15, 1.6, { cx: s * 6.88, cy: 0.6, e: 0.04 });
    k.in([0.5, -1.9, 1.56], { rz: 90 }, () => k.strip('port_steel', [[0, 0], [-1.6, 0.1], [-2.6, -0.35]], 0.7, 0.16)); // card brake spring
    for (const s of [-1, 1]) for (const y of [5.6, -4.8]) k.box('port_steel', 0.9, 1.3, 0, 0.2, { cx: s * 7.3, cy: y, e: 0.04 }).in([s * 7.75, y, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, 1.3, 0.45, 0.22));
  });
  k.as(`${g}_contacts`, () => { for (let i = 0; i < 8; i++) k.in([(i - 3.5) * 1.1 - 0.6, 0, 0], { rz: 90 }, () => {
    k.strip('contact_gold', [[-1.2, 0.95], [0.2, 1.1], [4.5, 0.5]], 0.45, 0.1);
    k.strip('tin_plate', [[6.6, 0.1], [7.9, 0.1]], 0.5, 0.15).in([7.85, 0, 0], {}, () => fillet(k, 0.55, 0.4, 0.2));
  }); });
}

// Spring contact for a driver without wires. bent = flattened, no longer touches.
export function springContact(k, { bent = false } = {}) {
  k.box('contact_gold', 2.4, 3.2, 0, 0.2, { e: 0.04 });
  k.strip('contact_gold', bent ? [[1.0, 0.15], [1.35, 0.5], [0.4, 0.9], [-1.2, 0.8], [-1.6, 0.45]] : [[1.0, 0.15], [1.45, 1.0], [1.1, 3.1], [0.1, 4.0], [-1.0, 3.2], [-1.3, 2.4]], 2.2, 0.18, { r: 0.7, seg: 5 });
  for (const s of [-1, 1]) k.in([s * 1.2, 0, 0], { rz: s > 0 ? 0 : 180 }, () => fillet(k, 3, 0.5, 0.25));
}

// Electret microphone capsule, sound hole on top under a felt disc
export function micCapsule(k, { d = 6, h = 2.7 } = {}) {
  const r = d / 2;
  k.turn('aluminium_can', [[0, 0.1], [r - 0.35, 0.1], [r - 0.3, 0], [r - 0.1, 0], [r, 0.12], [r, h - 0.2], [r - 0.2, h], [r - 0.85, h], [r - 0.85, h - 0.2], [0, h - 0.2]], 40);
  k.turn('felt_black', [[0, h - 0.25], [r - 0.4, h - 0.02], [r - 0.45, h + 0.25], [r - 0.7, h + 0.32], [0, h + 0.34]], 32);
  k.turn('pcb_fr4', [[0, -0.05], [r - 0.36, -0.05], [r - 0.36, 0.12], [0, 0.12]], 32);
  for (const s of [-1, 1]) k.in([s * 1.1, 0, -0.03], { rx: 180 }, () => k.turn('solder', [[0, 0], [0.7, 0], [0.6, 0.25], [0.3, 0.42], [0, 0.46]], 16));
}

// ---------- dirt and corrosion ----------
// White-green crystals grown on metal: many small lumps, never one smooth blob.
export function crust(k, r, h, seed) {
  const q = rng(seed + 1000), n = 9;
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.283 + q(), d = i ? r * (0.35 + 0.6 * q()) : 0, s = r * (0.28 + 0.3 * q()), H = h * (0.4 + 0.6 * q()), p = q() * 6;
    k.in([d * Math.cos(a), d * Math.sin(a), 0], { rz: q() * 90 }, () => k.turn(i % 3 ? 'corrosion_green' : 'corrosion_white', [[0, -0.04], [s, -0.04], [s * 0.95, H * 0.35], [s * 0.6, H * 0.8], [s * 0.25, H], [0, H * 0.97]], 9, { hard: 25, wob: (t, z) => 1 + 0.22 * Math.sin(3 * t + p) + 0.14 * Math.sin(5 * t + p * 2 + z * 6) }));
  }
}
// Pocket lint pressed into a port: a felted plug with loose fibres sticking out of the mouth.
export function lint(k, w, h, z) {
  const q = rng(5), y0 = -1.3;
  for (let i = 0; i < 8; i++) { const x = (i / 7 - 0.5) * w * 0.82; k.in([x, y0 + 0.5 * q(), z + (q() - 0.6) * 0.4], { rx: 90, rz: q() * 30 }, () => k.turn('lint', [[0, -0.7], [0.45, -0.5], [0.62, 0], [0.5, 0.55], [0.25, 0.8 + 0.2 * q()], [0, 1.05]], 9, { hard: 70, wob: (a, t) => 1 + 0.1 * Math.sin(3 * a + i + t) })); }
  for (let i = 0; i < 34; i++) {
    const x = (q() - 0.5) * w * 0.9, s = z + (q() - 0.5) * h * 0.55, l = 0.7 + q() * 1.5;
    k.sweep('lint', curve([[x, y0 + 0.2, s], [x + (q() - 0.5) * 0.8, y0 - l * 0.5, s + (q() - 0.4) * 0.5], [x + (q() - 0.5) * 2.2, y0 - l, s + (q() - 0.45) * 1.0]], 0.3), circle(0.025 + 0.015 * q(), 4));
  }
}
