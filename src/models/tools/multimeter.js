// Starting kit: cheap digital multimeter, probes and leads. Data: multimeter.parts.js
import { Mesh, Path, circle, roundRect, move, offset } from '../geometry.js';
import { BASIS, at, rounded, lathe, solid, tube, relaxCable, smoothLine } from './shapes.js';
import { METER, SELECTOR, LCD, JACKS, HFE, PANEL, LEAD } from './multimeter.parts.js';

const [W, H] = METER.size, FACE = SELECTOR.center[2] * 1000, mm = (p) => p.map((v) => v * 1000);
const box = (w, h, x, y, r, n = 8) => move(roundRect(w, h, r, n), x, y);
const path = (pts) => ({ pts: rounded(pts).map((p) => ({ d: p.x, z: p.y, nd: p.nx, nz: p.ny })) });
const unit = (w, h, cx = 0, cy = 0) => (x, y) => [(x - cx) / w + 0.5, (y - cy) / h + 0.5];
const DIAL = mm(SELECTOR.center), WELL = 12.15, HOLE = 0.25;
const COVER = { x: -2, y: -26, w: 36, h: 66 }, BAY = { w: 29, h: 55, y: 3.5, d: 17.6 };

// Cross-head screw, head up along +z, top of the head at z = 0. Matches a PH1 bit.
function screw(m, headR, length) {
  const w = 0.48, s = 1.35, pts = [];
  for (let i = 0; i < 4; i++) { const c = [1, 0, -1, 0][i], k = [0, 1, 0, -1][i]; for (const [x, y, r] of [[w, -w, 0.12], [s, -w, 0.32], [s, w, 0.32]]) pts.push([x * c - y * k, x * k + y * c, r]); }
  const cross = rounded(pts, { closed: true, seg: 3 }), head = circle(headR, 48), e = 0.05;
  m.loft(head, path([[-0.2, -1.5], [0, -1.5, 0.1], [0, -0.45, 0.4], [-0.5, 0, 0.2], [-0.55, 0]])).cap(offset(head, -0.55), [offset(cross, e)], 0).cap(offset(head, -0.2), [], -1.5, false);
  // the recess gets narrower towards the bottom, like the bit
  m.loft(cross, new Path(e, 0).arc('d', 0, -e, 3).line(-0.28, -1.15)).cap(offset(cross, -0.28), [], -1.15);
  const ridge = [[0, -length]]; // coarse self-cutting thread, drawn as rings
  for (let z = -length + 0.3; z < -1.9; z += 0.9) ridge.push([0.95, z, 0.1], [1.35, z + 0.4, 0.05], [0.95, z + 0.8, 0.1]);
  ridge.push([0.95, -1.4], [0, -1.4]);
  return lathe(m, ridge, { seg: 16, round: 1 });
}

export function buildMultimeter(selector = 'off') {
  const parts = [], outer = roundRect(W, H, 7, 20);
  const chosen = SELECTOR.positions.find((p) => p.id === selector);
  if (!chosen) throw new Error(`unknown selector position ${selector}`);

  // ---------- front half ----------
  const jacks = Object.entries(JACKS).map(([id, j]) => ({ id, ...j, o: mm(j.point) })), [hx, hy] = mm(HFE.center);
  const front = new Mesh(), lcdHole = box(51, 20, 0, 43, 1, 8), dial = move(circle(19.4, 120), DIAL[0], DIAL[1]), hfeHole = move(circle(6.4, 56), hx, hy);
  const jackHoles = jacks.map((j) => move(circle(5, 48), j.o[0], j.o[1])), well = offset(outer, -4), e = 0.15;
  front.loft(outer, path([[-6, 7], [-2, 7, 1], [-2, -1], [0, -1, 0.35], [0, 12.5, 2.6], [-4, 12.5, 0.15], [-4, WELL]]));
  front.cap(offset(outer, -6), jackHoles, 7, false).cap(well, [lcdHole, dial, hfeHole, ...jackHoles].map((h) => offset(h, e)), WELL);
  for (const h of jackHoles) front.loft(h, new Path(e, WELL).arc('d', 0, WELL - e, 3).line(0, 7));
  front.setBasis([0, 0, WELL]);
  front.pocket(lcdHole, e, 4.5).pocket(dial, e, 4).pocket(hfeHole, e, 4);
  parts.push(front.setBasis().part('case_front', 'abs_meter'));

  const [pw, ph] = PANEL.size, hole = PANEL.holes;
  parts.push(new Mesh().slab(offset(outer, -4.1), WELL - 0.05, FACE, 0.05, { seg: 2, uv: unit(pw, ph), holes: [box(...hole.lcd.size, ...hole.lcd.center, 1), move(circle(hole.dial.r - HOLE, 120), ...hole.dial.center), move(circle(hole.hfe.r - HOLE, 56), ...hole.hfe.center), ...hole.jacks.map((j) => move(circle(j.r - 0.08, 48), ...j.center))] })
    .part('panel_label', 'meter_panel'));

  // display: LCD glass at the back, black frame, clear window flush with the panel
  const [, ly, lz] = mm(LCD.center), [lw, lh] = LCD.sizeMm, [vw, vh] = LCD.visibleMm;
  parts.push(new Mesh().slab(roundRect(lw, lh, 0.4, 4), -1.1, 0, 0.08, { uv: unit(lw, lh) }).part('lcd_readout', 'lcd_readout', { position: [0, ly, lz] }));
  parts.push(new Mesh().slab(roundRect(50.8, 19.8, 0.9, 6), 0.02, 0.9, 0.12, { holes: [roundRect(vw, vh, 0.6, 6)] }).part('lcd_frame', 'abs_black', { position: [0, ly, lz] }));
  parts.push(new Mesh().slab(roundRect(49.8, 18.8, 0.95, 6), 1.1, FACE - lz - 0.05, 0.12, { uv: unit(49.8, 18.8) }).part('lcd_window', 'acrylic_window', { position: [0, ly, lz] }));

  // selector: disc with a waisted grip bar that ends in a pointer
  const place = { position: DIAL, rotation: [0, 0, chosen.angle] }, knob = new Mesh();
  lathe(knob, [[0, -3.9], [18.9, -3.9, 0.3], [18.9, 0.7, 0.7], [17.6, 1.2, 0.5], [16.9, 0.75, 0.4], [13, 1, 2], [0, 1.4]], { seg: 128 });
  const bar = rounded([[4.7, -16.8, 3], [3.3, 0, 40], [4.6, 12, 4], [0.9, 18.3, 1], [-0.9, 18.3, 1], [-4.6, 12, 4], [-3.3, 0, 40], [-4.7, -16.8, 3]], { closed: true, seg: 9 });
  solid(knob, bar, [[0.5, 0], [0.45, 0.7], [0.15, 1.6, 0.8], [-0.1, 7.75, 0.75], [-0.88, 7.75]]);
  parts.push(knob.part('selector_knob', 'abs_charcoal', place));
  parts.push(new Mesh().slab(move(roundRect(1.1, 10.5, 0.5, 6), 0, 10.6), 7.5, 7.79, 0.04, { seg: 2 }).part('selector_mark', 'paint_white', place));

  // jacks: coloured insert with a plated sleeve down the middle
  for (const j of jacks) {
    const pos = { position: [j.o[0], j.o[1], FACE] };
    parts.push(lathe(new Mesh(), [[0, -14.5], [4.85, -14.5], [4.85, 0.7, 0.3], [3.9, 0.7, 0.3], [3.9, -12.5], [0, -12.5]], { seg: 48 }).part(`jack_${j.id}`, j.color, pos));
    parts.push(lathe(new Mesh(), [[2.05, -12.4], [2.7, -12.4], [2.7, -0.7, 0.15], [2.05, -0.7, 0.2]], { seg: 36, closed: true }).part(`jack_${j.id}_sleeve`, 'brass_nickel', pos));
  }

  // transistor test socket: eight contact holes in two groups, key rib in the middle
  const hfe = new Mesh(), pins = HFE.holes.map((_, i) => { const a = (i < 4 ? 1 : -1) * (0.42 + (i % 4) * 0.76); return move(circle(0.55, 16), 4.1 * Math.sin(a), 4.1 * Math.cos(a)); });
  solid(hfe, circle(6.1, 64), [[-0.2, -4], [0, -4], [0, 0.55, 0.35], [-0.6, 0.55]], { holes: pins.map((p) => offset(p, 0.12)) });
  hfe.setBasis([0, 0, 0.55]); for (const p of pins) hfe.pocket(p, 0.12, 3.2);
  hfe.setBasis().slab(roundRect(0.9, 5.4, 0.4, 4), 0.4, 1, 0.15);
  parts.push(hfe.part('hfe_socket', 'abs_blue', { position: [hx, hy, FACE] }));

  // ---------- back half (seen from behind: x runs the other way) ----------
  const back = new Mesh().setBasis(...BASIS.back), top = 12.5, coverHole = box(COVER.w, COVER.h, -COVER.x, COVER.y, 2, 8), bay = box(BAY.w, BAY.h, -COVER.x, COVER.y + BAY.y, 1.5, 8);
  const screwAt = METER.screws.map((s) => mm(s.point)), wells = [-26, 26].map((x) => move(circle(3.1, 40), x, 52)), boss = move(circle(1.1, 24), -COVER.x, screwAt[0][1]);
  solid(back, outer, [[-1, 1], [0, 1, 0.35], [0, top, 3], [-3.6, top]], { holes: [coverHole, ...wells].map((h) => offset(h, 0.25)) });
  back.setBasis([0, 0, -top], ...BASIS.back.slice(1));
  back.pocket(coverHole, 0.25, 1.9, false).cap(coverHole, [offset(bay, 0.3), offset(boss, 0.1)], -1.9);
  for (const w of wells) back.pocket(w, 0.25, 5.6);
  back.setBasis([0, 0, -top + 1.9], ...BASIS.back.slice(1)).pocket(bay, 0.3, BAY.d - 1.9).pocket(boss, 0.1, 9);
  // four small rubber-like stand-off feet moulded in the corners
  back.setBasis([0, 0, -top], ...BASIS.back.slice(1));
  for (const [x, y] of [[-27, 40], [27, 40], [-27, -52], [27, -52]]) solid(back, move(roundRect(7, 4, 1.6, 8), x, y), [[0.2, -0.3], [0, 0, 0.2], [-0.3, 0.6, 0.35], [-0.9, 0.6]]);
  parts.push(back.setBasis().part('case_back', 'abs_meter'));

  const cover = new Mesh(), sy = screwAt[0][1] - COVER.y, screwHole = move(circle(2.35, 40), 0, sy);
  solid(cover, roundRect(COVER.w - 0.4, COVER.h - 0.4, 1.8, 8), [[-0.2, -1.75], [0, -1.75, 0.2], [0, 0, 0.3], [-0.5, 0]], { holes: [offset(screwHole, 0.2)] });
  cover.pocket(screwHole, 0.2, 1.65);
  for (let i = 0; i < 6; i++) cover.slab(move(roundRect(16 - Math.abs(i - 2.5) * 1.6, 0.9, 0.4, 4), 0, 20 + i * 1.9), -0.1, 0.5, 0.25);
  parts.push(cover.part('battery_cover', 'abs_meter', { position: [COVER.x, COVER.y, -top], rotation: [0, Math.PI, 0] }));
  METER.screws.forEach((s, i) => parts.push(screw(new Mesh(), i ? 2.7 : 2.15, s.lengthMm).part(s.part, 'screw_steel', { position: screwAt[i], rotation: [0, Math.PI, 0] })));

  // 9 V battery with its snap terminals and the clip on two wires
  const by = COVER.y + BAY.y - BAY.h / 2 + 0.6, bz = -10.4 + 8.6, up = BASIS.up, bh = 46.4;
  const jacket = roundRect(26.2, 17, 2.4, 10), battery = new Mesh().setBasis(...up), girth = 2 * (26.2 + 17) - 8 * 2.4 + 2 * Math.PI * 2.4;
  battery.loft(jacket, path([[-0.6, 0], [0, 0, 0.6], [0, bh, 0.6], [-1.1, bh, 0.2], [-1.1, bh - 0.4]]), { uv: (x, y, s, v) => [s / girth, Math.min(1, v / (bh + 1.4))] });
  battery.cap(offset(jacket, -0.6), [], 0, false, () => [0, 0]).cap(offset(jacket, -1.1), [], bh - 0.4, true, () => [0, 1]);
  parts.push(battery.part('battery_9v', 'battery_wrap', { position: [COVER.x, by, bz] }));
  const studs = new Mesh().setBasis(...at(up, [-6.35, bh - 0.5, 0]));
  lathe(studs, [[0, 0], [3.4, 0], [3.4, 0.6, 0.1], [2.5, 0.6, 0.2], [2.9, 1.7, 0.4], [2.9, 2.3, 0.5], [0, 2.3]], { seg: 40 });
  studs.setBasis(...at(up, [6.35, bh - 0.5, 0]));
  solid(studs, rounded(Array.from({ length: 6 }, (_, i) => [4.1 * Math.cos(i * Math.PI / 3), 4.1 * Math.sin(i * Math.PI / 3), 1.7]), { closed: true, seg: 4 }), [[-0.2, 0], [0, 0], [0.1, 0.6, 0.2], [-0.5, 2.2, 0.3], [-1.4, 2.2]]);
  parts.push(studs.part('battery_terminals', 'brass_nickel', { position: [COVER.x, by, bz] }));
  const clip = new Mesh().setBasis(...at(up, [0, bh + 0.4, 0]));
  clip.slab(roundRect(25, 11, 3, 10), 0.1, 3.4, 0.7);
  parts.push(clip.part('battery_clip', 'pvc_lead_black', { position: [COVER.x, by, bz] }));
  for (const [name, dir] of [['red', 1], ['black', -1]]) {
    const line = Array.from({ length: 24 }, (_, i) => { const t = i / 23; return [10.8 + 3 * Math.sin(Math.min(1, 2 * t) * Math.PI / 2), bh + 2 - 24 * t * t, dir * (1.4 + 4 * t)]; });
    parts.push(tube(new Mesh(), line, 0.6, 10).part(`battery_wire_${name}`, `pvc_lead_${name}`, { position: [COVER.x, by, bz] }));
  }
  return { name: 'Digital multimeter', parts };
}

// Soft sleeve that keeps the cable from kinking: rings that get thinner towards the cable.
const relief = (z0, z1, r0, r1, n) => Array.from({ length: n }, (_, i) => {
  const s = (z1 - z0) / n, z = z0 + i * s, r = r0 + (r1 - r0) * i / n;
  return [[r - 0.45, z, 0.1], [r - 0.45, z + s * 0.3, 0.1], [r, z + s * 0.36, 0.25], [r - 0.05, z + s * 0.98, 0.25]];
}).flat();

export function buildProbe(color) {
  const up = BASIS.up, body = new Mesh().setBasis(...up), ribs = [];
  for (let i = 0; i < 9; i++) ribs.push([3.75, 40 + i * 2.7, 0.4], [4.35, 40.7 + i * 2.7, 0.45], [4.35, 41.7 + i * 2.7, 0.45], [3.75, 42.4 + i * 2.7, 0.4]);
  lathe(body, [[0, 17], [1.6, 17, 0.3], [2.5, 18.2, 1], [3.1, 32, 2], [3.9, 34.2, 0.6], [7.8, 34.9, 0.7], [7.9, 36.4, 0.7], [4.4, 37.6, 1.2], ...ribs, [4.7, 70, 40], [4.6, 92, 60], [3.7, 104, 2], ...relief(104.6, 121, 3, 2.2, 6), [1.2, 121], [0, 121]], { seg: 44, round: 2 });
  const needle = lathe(new Mesh().setBasis(...up), [[0, 0], [0.08, 0.02, 0.05], [1, 4.6, 1.5], [1, 19], [0, 19]], { seg: 32 });
  return { name: `Probe, ${color}`, parts: [body.part(`probe_${color}`, `abs_${color}`), needle.part(`probe_${color}_tip`, 'steel_polished')] };
}

export function buildPlug(color) {
  const body = new Mesh(), ribs = [];
  for (let i = 0; i < 6; i++) ribs.push([4.7, 5 + i * 2.6, 0.35], [5.3, 5.7 + i * 2.6, 0.4], [5.3, 6.7 + i * 2.6, 0.4], [4.7, 7.4 + i * 2.6, 0.35]);
  lathe(body, [[0, 0.8], [5.2, 0.8, 0.4], [5.3, 3.8, 0.8], ...ribs, [4.9, 22, 1.5], [3.6, 26, 1.2], ...relief(26.4, 40, 3, 2.2, 5), [1.2, 40], [0, 40]], { seg: 40, round: 2 });
  lathe(body, [[2.95, -10.5], [3.7, -10.5, 0.2], [3.7, 1], [2.95, 1]], { seg: 40, closed: true });
  const pin = new Mesh();
  lathe(pin, [[0, -11], [1.5, -11, 0.5], [1.75, -9.6, 0.5], [1.95, -7.6, 1.5], [1.95, -4.4, 1.5], [1.75, -2.6, 1], [1.75, 1.2], [0, 1.2]], { seg: 32 });
  return { name: `Plug, ${color}`, parts: [body.part(`plug_${color}`, `abs_${color}`), pin.part(`plug_${color}_pin`, 'brass_nickel')] };
}

// The path of a lead between a plug and a probe, in METRES. ends = { from, fromDir, to, toDir } (the two `cable` points,
// moved into the scene). floor = height of the table, or (x, z) => height to lie over the meter too. Every frame: pass the last result as `previous`.
export const leadPoints = (ends, { floor = -Infinity, previous = null } = {}) => relaxCable(previous, ends, { length: LEAD.lengthMm / 1000, radius: LEAD.radiusMm / 1000, floor, iterations: previous ? 5 : 500 });

// The lead itself. Always the same number of points and triangles, so positions and normals can be copied over each frame.
// light: fewer triangles, for when the leads are not close up.
export const buildLead = (color, points, light = false) => ({ name: `Lead, ${color}`, parts: [tube(new Mesh(), smoothLine(points.map(mm), light ? 1 : 3), LEAD.radiusMm, light ? 6 : 12).part(`lead_${color}`, `pvc_lead_${color}`)] });
