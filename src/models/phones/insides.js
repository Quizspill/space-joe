// The inside of a phone, built from its spec: chassis, battery, cameras, speaker, vibration motor, charge port, cables, covers, screws and the
// logic board with every chip a repair needs as its own piece. Drawn in phone space (front view), millimetres.
import { UV_TILE_MM } from '../geometry.js';
import { bend, push, blob, noise } from '../speakers/audio-kit.js';
import { FACE, at, pill, unitUV, paneOf, backIn } from './shell.js';
import { boardData, portBoard, portPiece, sideBoard, allSockets } from './board-data.js';
import { atlasOf, printUV } from './prints.js';
import { Kit, Mesh, Path, roundRect, circle, offset, move, roundPoly, brick, tiny, coil, bga, soot, can, socket, press, crustOn, flex, smallScrew, post, finger, crackLines, sliver, impact } from './pieces.js';

// A phone that opens from the back (P.opens === 'back') has its insides facing the back. They are drawn as seen from behind (+x right, +z towards
// the back glass) and then turned over as a whole. Only the screen and the front camera are drawn in the front view.
function turnOver(part) {
  for (const v of [part.positions, part.normals]) for (let i = 0; i < v.length; i += 3) { v[i] = -v[i]; v[i + 2] = -v[i + 2]; }
  return { ...part, position: [-part.position[0], part.position[1], -part.position[2]] };
}
const REST = { position: [0, 0, 0], rotation: [0, 0, 0] };

export function buildInsides(P, { faults = new Set(), variant, mid: coarse = false } = {}) {
  const { w: W, h: H, d: D } = P.size, IN = P.inside, Z = IN.z, has = (f) => faults.has(f), parts = [], BACK = P.opens === 'back', PANE = P.back.pane, SOLID = P.back.solid, FINGER = IN.finger; // PANE: glass let into a metal back, comes off by itself with the coil
  const add = (list, front) => parts.push(...(BACK && !front ? list.map(turnOver) : list));
  const unit = (home, draw, name = home.slot ?? home.hole ?? `${home.joint}_${home.plug ? 'plug' : 'cable'}`, front = false, turn = false) => { const k = Object.assign(new Kit(), { mid: coarse }); draw(k); const list = at(home, k.parts(name, REST)); add(turn ? list.map(turnOver) : list, front); };
  const outer = (d) => offset(roundRect(W, H, P.corner.r, 16, P.corner.ramp), -d);

  const magnets = (k, c, z) => { const { r, n, w } = IN.magnets, m = k.m('nickel_can'); for (let i = 0; i < n; i++) { const a = i / n * 360 + 90; if (Math.abs(a - 270) < 20) continue; brick(m, c.x + r * Math.cos(a * Math.PI / 180), c.y + r * Math.sin(a * Math.PI / 180), w, 2 * Math.PI * r / n - 0.25, z, z + 0.23, a); } brick(m, c.x, c.y - r - 7, 1.8, 8, z, z + 0.23); };
  const lampBoard = (k) => { // back of the little lamp board, with its lamp driver and flat cable
    const { w, h, eyes, print } = IN.flash;
    if (eyes) { // big lamp board with a hole and a foam frame for every lens
      k.m('pcb_black').slab(roundRect(w, h, 1.4, 6), 0, 0.3, 0.03, { seg: 1, holes: eyes.map(([x, y, r]) => move(circle(r + 0.5, 48), x, y)) });
      for (const [x, y, r] of eyes) { k.m('foam_tape').slab(move(roundRect(2 * r + 3.4, 2 * r + 3.4, 1, 6), x, y), 0.29, 0.5, 0.03, { seg: 1, holes: [move(circle(r + 0.7, 48), x, y)] }); k.m('port_insert').slab(move(circle(r + 0.66, 48), x, y), -0.05, 0.42, 0.04, { seg: 1, holes: [move(circle(r, 48), x, y)] }); }
      for (let i = 0; i < 14; i++) k.in([0, 0, 0.3], {}, () => tiny(k, '0201', -w * 0.4 + i * w * 0.06, h * 0.43, 90, i % 3 ? 'cap' : 'res')); for (const s of [1, -1]) k.box('contact_gold', 1.8, 1, 0.29, 0.36, { cx: s * w * 0.3, cy: -h * 0.44, e: 0.02 });
      return;
    }
    k.box('pcb_black', w, h, 0, 0.35, { e: 0.03, r: 0.5 }).box('flex_black', 3, 5, 0.33, 0.45, { cy: -h / 2, e: 0.02 });
    k.in([0, 0, 0.35], {}, () => { bga(k, { w: 2.2, h: 2, t: 0.5, balls: false }); for (let i = 0; i < 6; i++) tiny(k, '0402', (i % 2 ? 1 : -1) * w * 0.3, (i - 2.5) * h * 0.14, 90, i % 3 ? 'cap' : 'res'); });
  };
  const screwTabs = (k, z) => { for (const x of P.sides.screws) k.in([x, -H / 2 + P.frame.wall + 0.3, z / 2 - 0.6], { rx: 90 }, () => { // threaded tabs that the two bottom screws bite into
    k.m('stiffener_steel').slab(roundRect(2.2, z + 1.5, 0.5, 6), -1.7, 0, 0.05, { seg: 1, holes: [move(circle(0.5, 20), 0, 0.6 - z / 2)] });
  }); };

  // ---------- chassis: belongs to the case ----------
  const lamps = (k) => { // lamp of the rear cameras and the depth sensor: part of the body, or (lamp: true) a piece of their own on one cable
    if (IN.depthSensor) k.as('depth_sensor', () => { const { x, y, w, h, z = Z.plate[1] } = IN.depthSensor; k.in([x, y, z], {}, () => {
      if (BACK) { // its face: black window with a sender and a receiver above each other
        k.box('stiffener_steel', w + 5, h - 3, 0, 0.3, { cx: 2, e: 0.04, r: 0.5 }).box('shield_can', w, h, 0.2, 3.5, { e: 0.2, r: 0.8, n: 4 }).box('display_border', w - 2.6, h - 1.4, 3.4, 3.8, { e: 0.08, r: 1.2, n: 4 });
        for (const s of [1, -1]) k.in([0, s * h * 0.2, 3.8], {}, () => k.turn('port_insert', [[0, 0], [1.7, 0], [1.7, 0.25], [1.2, 0.25], [1.1, 0.1], [0, 0.1]], 32).turn('lens_glass', [[0, 0.09], [1.05, 0.09], [1.05, 0.12], [0.6, 0.28], [0, 0.34]], 32));
        k.box('flex_black', 5, 2.4, 0.3, 0.45, { cx: w / 2 + 3, e: 0.02 }); return;
      } // else its back: folded can with a code sticker and its cable
      k.box('port_insert', w - 1, h - 1, -0.02, 0.4, { e: 0.05, r: 0.4 }).box('shield_can', w, h, 0.3, 1.5, { e: 0.15, r: 0.6, n: 4 }).box(atlasOf('MDS-15'), 4, 3.4, 1.49, 1.55, { e: 0.01, r: 0.3, uv: printUV('MDS-15', 4, 3.4) }).box('flex_black', 5, 2.4, 0.25, 0.4, { cx: -w / 2 - 1.6, e: 0.02 });
    }); });
    if (IN.flash && !BACK) k.as('flash_board', () => k.in([IN.flash.x, IN.flash.y, Z.plate[1]], {}, () => lampBoard(k)));
  };
  if (IN.lamp) unit({ slot: 'lamp' }, lamps, 'lamp_body');
  unit({ slot: 'case' }, (k) => {
    const wells = BACK ? IN.plateHoles.map(([x, y, w, h, r = 1]) => move(roundRect(w, h, r, 6), x, y)) : (FINGER ? [move(circle(FINGER.r + 0.1, 48), FINGER.x, FINGER.y)] : []).concat(P.camera.lenses.map((l) => move(circle(l.r - 1.0, 48), -l.x, P.camera.y + (l.y ?? 0)))).concat((IN.plateHoles ?? []).map(([x, y, w, h, r = 1]) => move(roundRect(w, h, r, 6), x, y))), c = !BACK && !PANE && IN.coil;
    const ring = c ? [move(circle(c.r + 0.5, 72), c.x, c.y)] : [];
    k.as('plate', () => {
      const m = k.m(IN.plateMaterial ?? 'alu_inner'), edge = outer(P.frame.wall - 0.15);
      m.slab(edge, Z.plate[0], Z.plate[1], 0.03, { holes: [...wells, ...ring], seg: 1 });
      if (c) m.slab(move(circle(c.r + 0.65, 72), c.x, c.y), Z.plate[0] - 0.02, Z.plate[0] + 0.08, 0.02, { seg: 1 }); // thin floor under the charging coil
      for (const [x, y, w, h, z = 0.5, mat = IN.plateMaterial ?? 'alu_inner'] of IN.ribs ?? []) k.box(mat, w, h, Z.plate[1] - 0.05, Z.plate[1] + z, { cx: x, cy: y, e: 0.08, r: 0.2 });
    });
    // behind the plate: black glue frame for the back glass, a heat-spreading sheet and the ring of magnets around the charging coil
    if (!BACK && !PANE && !SOLID) {
      k.as('back_glue', () => k.m('phone_adhesive').slab(outer(P.frame.wall + 0.3), Z.plate[0] - 0.3, Z.plate[0] + 0.01, 0.03, { seg: 1, holes: [outer(P.frame.wall + 2.6)] }));
      k.as('back_sheet', () => { const y1 = P.camera.y - P.camera.h / 2 - 3, y0 = -H / 2 + P.frame.wall + 6, w = W - 2 * P.frame.wall - 9; k.m('graphite_sheet').slab(move(roundRect(w, y1 - y0, 3, 6), 0, (y0 + y1) / 2), Z.plate[0] - 0.1, Z.plate[0] + 0.01, 0.02, { seg: 1, holes: c ? [move(circle(c.r + 0.2, 72), c.x, c.y)] : [] }); });
      if (IN.magnets) k.as('magnets', () => magnets(k, c, Z.plate[0] - 0.28));
    }
    if (IN.floor) k.as('floor_sheets', () => { for (const [m, o, up = 0] of IN.floor) k.m(m).slab(roundPoly(o, 1.2, 5), Z.plate[1] - 0.01 + up, Z.plate[1] + 0.03 + up, 0.01, { seg: 1 }); }); // sheets and stickers on the floor of the body
    if (IN.backMarks) k.as('back_marks', () => { for (const [x, y, w, h, r = 0.6] of IN.backMarks) k.m('sticker_black').slab(move(roundRect(w, h, r, r > 3 ? 24 : 6), x, y), Z.plate[0] - 0.05, Z.plate[0] + 0.01, 0.02, { seg: 1 }); }); // black field under the charging coil and stickers, seen when the pane is off
    k.as('posts', () => { for (const s of IN.screws) if (s.post !== false && !s.back) k.in([s.x, s.y, 0], {}, () => post(k, s.postR ?? 1.05, Z.plate[1] - 0.05, s.z - (s.under ?? 0.3) - 0.01)); });
    // gold spring fingers around the rim ground the screen; small pads carry the frame's antennas
    k.as('fingers', () => {
      for (const [x, y, a] of IN.fingers ?? []) k.in([x, y, Z.top - 1.05], { rz: a }, () => { k.box('port_insert', 2.6, 1.5, -0.5, 0.02, { e: 0.05, r: 0.2 }); finger(k, 0, { h: 0.75 }); });
      for (const [x, y, a] of IN.pads ?? []) k.in([x, y, Z.plate[1]], { rz: a }, () => k.box('contact_gold', 2.2, 1.1, 0, 0.1, { e: 0.03, r: 0.15 }));
    });
    k.as('antenna', () => { for (const [x, y, w, h, z1] of IN.antennas ?? []) antennaBlock(k, x, y, w, h, Z.plate[1], z1); });
    if (!IN.lamp) lamps(k);
  }, 'chassis');

  // ---------- inside of a back that comes off first: steel sheet with black film, lamp board, screw tabs, hooks and its glue ----------
  if (BACK) unit({ slot: 'back_glass' }, (k) => {
    const L = IN.lid, z = P.glassIn, lens = P.camera.lenses.map((l) => [l.x, P.camera.y + (l.y ?? 0), l.r - 1.2]);
    if (!L.plain) k.as('plate', () => k.m('alu_inner').slab(outer(P.frame.wall + 0.3), z - 0.2, z - 0.06, 0.03, { seg: 1, holes: lens.map(([x, y, r]) => move(circle(r, 48), x, y)) }));
    k.as('film', () => { for (const [x, y, w, h, r = 1] of L.films) k.m('sticker_black').slab(move(roundRect(w, h, r, 6), x, y), z - 0.26, z - 0.19, 0.02, { seg: 1 }); });
    if (!P.camera.slot) k.as('lens_seals', () => { for (const [x, y, r] of lens) k.m('foam_tape').slab(move(circle(r + 1.5, 48), x, y), z - 0.42, z - 0.19, 0.04, { seg: 1, holes: [move(circle(r + 0.1, 48), x, y)] }); });
    if (IN.flash) k.as('flash_board', () => k.in([IN.flash.x, IN.flash.y, z - 0.2], { ry: 180 }, () => lampBoard(k)));
    if (L.boxes) k.as('mounted', () => { for (const [m, x, y, w, h, z0, z1, r = 0.4] of L.boxes) k.box(m, w, h, z0, z1, { cx: x, cy: y, e: 0.04, r }); }); // parts glued to the inside of the back
    k.as('lead', () => { for (const c of L.leads) k.in([0, 0, 0], {}, () => flex(k, c.pts, c.w)); });
    k.as('tabs', () => screwTabs(k, z - 0.1));
    k.as('hooks', () => { for (const [x, y, a] of L.hooks) k.in([x, y, 0], { rz: a }, () => k.strip('stiffener_steel', [[-1.2, z - 0.22], [0.1, z - 0.22], [0.12, z - 1.1], [0.5, z - 1.3]], 3, 0.18, { r: 0.12 })); });
    k.as('glue', () => k.m('phone_adhesive').slab(outer(P.frame.seat + 0.1), P.frame.shelf + 0.01, z - 0.02, 0.02, { seg: 1, holes: [outer(P.frame.wall - 0.1)] }));
  }, 'lid');

  if (PANE) unit({ slot: 'back_glass' }, (k) => k.as('glue', () => k.m('phone_adhesive').slab(offset(paneOf(P), -0.4), -Z.plate[0] + 0.01, backIn(P) - 0.01, 0.02, { seg: 1, holes: [offset(paneOf(P), -2)] })), 'pane_glue', false, true);

  // ---------- wireless charging coil ----------
  if (IN.coil) unit({ slot: 'coil' }, (k) => {
    const { x, y, r, bracket: C } = IN.coil, z = C ? C.sheetZ : BACK ? P.glassIn - 0.62 : PANE ? backIn(P) - 0.32 : Z.plate[0] + 0.08;
    if (C) { // screwed on instead: thin steel plates over the board, a black heat sheet over the battery with the coil under it, a paper label
      const holes = [...IN.screws.filter((s) => s.part === 'coil').map((s) => move(circle(0.75, 16), s.x, s.y)), ...(C.cuts ?? []).map((c) => { const [u, v, w, h] = c; return Array.isArray(u) ? roundPoly(c, 0.8, 4) : move(roundRect(w, h, 0.8, 6), u, v); })], inside = (o) => holes.filter((h) => { const b = [0, 1].map((i) => o.map((p) => p[i])); return h.every((q) => q.x > Math.min(...b[0]) && q.x < Math.max(...b[0]) && q.y > Math.min(...b[1]) && q.y < Math.max(...b[1])); });
      k.as('plates', () => { for (const o of C.plates) k.m(C.plateMaterial ?? 'stiffener_steel').slab(roundPoly(o, 0.5, 4), C.z, C.z + 0.15, 0.04, { seg: 1, holes: inside(o) }); });
      k.as('sheets', () => { k.m('graphite_sheet').slab(roundPoly(C.sheet, 1, 5), z, z + 0.08, 0.02, { seg: 1, holes: (C.sheetHoles ?? []).map((h) => (Array.isArray(h[0]) ? roundPoly(h, 0.8, 4) : move(circle(h[2], 32), h[0], h[1]))) }); for (const o of C.films) k.m(C.filmMaterial ?? 'graphite_sheet').slab(roundPoly(o, 1, 5), C.z + 0.14, C.z + 0.22, 0.02, { seg: 1 }); for (const [i, [m, o]] of (C.labels ?? []).entries()) k.m(m).slab(roundPoly(o, 0.6, 4), C.z + 0.21, C.z + 0.25 + i * 0.006, 0.01, { seg: 1 }); for (const [u, v, w, h] of C.patches ?? []) k.box('graphite_sheet', w, h, C.z + 0.21, C.z + 0.25, { cx: u, cy: v, e: 0.01, r: 0.6 }); });
      if (C.dots) k.as('dots', () => { for (const d of C.dots) k.m('sticker_black').slab(Array.isArray(d[0]) ? roundPoly(d, 1.2, 5) : move(circle(d[2], 40), d[0], d[1]), z + 0.07, z + 0.1, 0.01, { seg: 1 }); });
      if (C.rings) k.as('rings', () => { for (const [u, v, R, w] of C.rings) k.m('graphite_sheet').slab(move(circle(R, coarse ? 40 : 96), u, v), z + 0.07, z + 0.13, 0.03, { seg: 1, holes: [move(circle(R - w, coarse ? 40 : 96), u, v)] }); }); // edges of the coil pressed through the sheet
      if (C.paper) k.as('paper', () => { if (Array.isArray(C.paper[0])) { k.m(C.paperMaterial ?? 'paper_blue').slab(roundPoly(C.paper, 0.4, 3), z + 0.07, z + 0.12, 0.01, { seg: 1 }); if (C.tag) { const [u, v, w, h, print] = C.tag; k.box(atlasOf(print), w, h, z + 0.07, z + 0.12, { cx: u, cy: v, e: 0.01, r: 0.8, uv: (a, b) => printUV(print, w, h)(a - u, b - v) }); } return; } const [px, py, w, h, hx, hy] = C.paper; k.m(C.paperMaterial ?? 'paper_blue').slab(move(roundRect(w, h, 1.6, 6), px, py), z + 0.07, z + 0.12, 0.01, { seg: 1, holes: hx === undefined ? [] : [move(roundRect(4.4, 3, 0.8, 6), hx, hy)] }); });
      if (C.tracks) k.as('tracks', () => { const [r0, r1, n] = C.tracks, w = (r1 - r0) / n, q = coarse ? 32 : 72; for (let i = 0; i < n; i++) k.m('foil_slate').slab(move(circle(r0 + (i + 1) * w - 0.18, q), x, y), z - 0.03, z + 0.03, 0.02, { seg: 1, holes: [move(circle(r0 + i * w, q), x, y)] }); }); // flat copper turns seen through windows in the sheet
      k.as('springs', () => { for (const [u, v] of C.springs) k.in([u, v, C.z], { ry: 180 }, () => finger(k, 90, { h: 0.5, L: 1.8 })); });
    }
    k.in([x, y, z], C ? { rx: 180 } : {}, () => {
      if ((BACK || PANE) && !C) { if (IN.magnets) magnets(k, { x: 0, y: 0 }, 0.02); k.m('sticker_black').slab(circle((IN.magnets?.r ?? r - 0.6) + 1.8, 72), -0.05, 0.02, 0.02, { seg: 1 }); } // stuck to the back glass: magnets and coil under black film
      k.m('flex_black').slab(circle(r, 72), 0, 0.1, 0.02, { seg: 1, uv: (u, v) => [0.5 + u / 200, v / UV_TILE_MM] });
      k.m('ferrite_bead').slab(circle(r - 1, 64), 0.1, 0.2, 0.02, { seg: 1, holes: [circle(r * 0.36, 40)] });
      const pts = [], turns = 9, a0 = r * 0.42, a1 = r - 2.2, N = turns * (coarse ? 24 : 40);
      for (let i = 0; i <= N; i++) { const t = i / N, a = t * turns * 2 * Math.PI, R = a0 + (a1 - a0) * t; pts.push([R * Math.cos(a), R * Math.sin(a), 0.255]); }
      k.sweep('copper_enamel', pts, roundRect(0.1, (a1 - a0) / turns * 0.78, 0.03, 2), { up: [0, 0, 1] });
      k.sweep('copper_enamel', Array.from({ length: 81 }, (_, i) => [Math.cos(i / 80 * 6.1) * (r - 1.2), Math.sin(i / 80 * 6.1) * (r - 1.2), 0.24]), roundRect(0.06, 0.5, 0.02, 2), { up: [0, 0, 1] });
    });
  }, 'coil', false, !!PANE);

  if (IN.coil?.film) unit({ slot: 'coil' }, (k) => k.as('film', () => { const z = Z.plate[0] + 0.39; k.m('sticker_black').slab(roundPoly(IN.coil.film, 1.2, 5), z, z + 0.04, 0.01, { seg: 1 }); for (const [x, y, w, h] of IN.coil.pads ?? []) k.box('contact_gold', w, h, z + 0.03, z + 0.09, { cx: x, cy: y, e: 0.02, r: 0.2 }); }), 'coil'); // black sheet over the coil

  // ---------- battery ----------
  const bat = IN.battery, bx = bat.outline.map((p) => p[0]), by = bat.outline.map((p) => p[1]), mid = bat.belly ?? [(Math.min(...bx) + Math.max(...bx)) / 2, (Math.min(...by) + Math.max(...by)) / 2], reach = bat.bellyR ?? [18, 36];
  unit({ slot: 'battery' }, (k) => {
    const [z0, z1] = bat.z, o = roundPoly(bat.outline, bat.r ?? 2.2, 6), e = bat.can ? 0.4 : Math.min(1.1, (z1 - z0) * 0.3), b = [Math.min(...bx), Math.min(...by), Math.max(...bx), Math.max(...by)];
    k.as('cell', () => k.m(bat.can || bat.foil ? 'shield_can' : 'battery_black').slab(o, z0, z1, e, { seg: 5, uv: (x, y) => [x / UV_TILE_MM, y / UV_TILE_MM] }));
    k.as('label', () => k.m(P.batteryMaterial).slab(offset(o, -e - 0.6), z1 - 0.02, z1 + 0.03, 0.01, { seg: 1, uv: (x, y) => [(x - b[0]) / (b[2] - b[0]), (y - b[1]) / (b[3] - b[1])] }));
    if (bat.more) (Array.isArray(bat.more[0][0]) ? bat.more : [bat.more]).forEach((c, i) => k.as(`cell_${i + 2}`, () => { const q = roundPoly(c, bat.r ?? 2.2, 6), xs = c.map((p) => p[0]), ys = c.map((p) => p[1]), a = Math.min(...xs), b = Math.min(...ys), w = Math.max(...xs) - a, h = Math.max(...ys) - b; k.m('phone_cell').slab(q, z0, z1, e, { seg: 5, uv: (x, y) => [(x - a) / w, (y - b) / (bat.more[0][0].length ? Math.max(h, 2.2 * w) : h)] }); })); // more: a second cell in the same pack, or a list of them
    const lift = (x, y) => Math.exp(-(((x - mid[0]) / reach[0]) ** 2) - ((y - mid[1]) / reach[1]) ** 2);
    if (has('swollen_battery')) for (const { meshes } of k.groups.values()) for (const m of meshes.values()) bend(m, ([x, y, z]) => [0, 0, z > (z0 + z1) / 2 - 0.1 ? 1.2 * lift(x, y) + 0.1 * noise(x * 0.25, y * 0.25) * lift(x, y) : 0], () => 3.2);
    if (has('punctured')) {
      const [x, y] = [mid[0] + 6, mid[1] - 8];
      for (const { meshes } of k.groups.values()) for (const m of meshes.values()) push(m, (p) => { const d = Math.hypot(p[0] - x, p[1] - y); return p[2] > z1 - 0.3 ? -1.4 * Math.exp(-d * d / 0.8) + 0.35 * Math.exp(-((d - 2) ** 2) / 0.5) : 0; }, (p) => (p[2] > z1 - 0.3 ? Math.max(0.35, Math.hypot(p[0] - x, p[1] - y) * 0.5) : 90));
      k.as('burn', () => k.in([x, y, z1 + 0.08], {}, () => soot(k, 6)));
    }
    if (bat.tray) k.as('tray', () => { // steel tray glued to the cell: it is screwed in all around and covers the cameras and the board
      const { outline, z } = bat.tray, m = k.m('cover_steel'); m.slab(roundPoly(outline, 1.2, 5), z[0], z[1], 0.04, { seg: 1, holes: [offset(o, 0.06), ...(bat.tray.windows ?? []).map(([x, y, w, h]) => move(roundRect(w, h, 0.9, 6), x, y))] });
      for (const s of IN.screws.filter((v) => v.part === 'battery')) m.slab(move(circle(1.35, 20), s.x, s.y), s.z - 0.2, s.z, 0.04, { seg: 1, holes: [move(circle(0.72, 14), s.x, s.y)] });
      for (const [x, y, w, h] of bat.tray.ridges ?? []) k.box('cover_steel', w, h, z[1] - 0.01, z[1] + 0.07, { cx: x, cy: y, e: 0.03, r: 0.8, n: 4 });
    });
    if (bat.sheets) k.as('stickers', () => { for (const [i, [m, o, up = i]] of bat.sheets.entries()) k.m(m).slab(roundPoly(o, 1, 5), z1 + 0.02, z1 + 0.07 + up * 0.02, 0.01, { seg: 1 }); });
    k.as('edge_tape', () => { for (const [x, y, w, h, m = 'tape_black'] of bat.tape ?? []) k.box(m, w, h, z1 - 0.01, z1 + 0.06, { cx: x, cy: y, e: 0.015, r: 0.3 }); });
    k.as('guard_board', () => { for (const [x, y, a, L] of bat.guards ?? [bat.guard]) k.in([x, y, 0], { rz: a }, () => { k.box('pcb_black', L, 2.6, z1 - 1.4, z1 - 0.95, { e: 0.03 }); const N = bat.guardParts ?? 6; for (let i = 0; i < N; i++) k.in([0, 0, z1 - 0.95], {}, () => (i % 3 === 1 ? k.in([N > 6 ? (i - N / 2 + 0.4) * L / (N + 1) : 0, 0, 0], {}, () => bga(k, { w: 1.9, h: 1.7, t: 0.5, balls: false })) : tiny(k, '0402', (i - N / 2 + 0.4) * L / (N + 1), 0, 90))); k.box('tape_black', L + 0.4, 3, z1 - 0.4, z1 - 0.34, { e: 0.02 }); }); });
  });
  (bat.strips ?? []).forEach(([x, y, w, h, tx, ty, a], i) => unit({ slot: `battery_strip${bat.strips.length > 1 ? `_${i + 1}` : ''}` }, (k) => { // stretch-release tape under the cell, black pull tab folded up over the edge
    k.box('strip_white', w, h, bat.z[0] - 0.13, bat.z[0] - 0.01, { cx: x, cy: y, e: 0.02, r: 0.5 });
    k.in([tx, ty, 0], { rz: a }, () => { k.strip('tape_black', [[-4, bat.z[0] - 0.07], [0.25, bat.z[0] - 0.07], [0.32, bat.z[1] - 0.8], [0.3, bat.z[1] - 0.2]], 5, 0.09, { r: 0.3 }); });
  }));

  // ---------- cameras ----------
  unit({ slot: 'rear_camera' }, (k) => {
    for (const c of IN.cameras) k.as(c.name, () => {
      const { w, h, z = [Z.plate[1] + 0.05, 1.6] } = c;
      const { x, y } = c;
      k.in([x, y, 0], BACK ? { ry: 180 } : {}, () => { // lens side away from you, or towards you when the back comes off first
        const r0 = c.cut ?? 0.9, corner = c.cut ? 2 : 4; // cut = bevelled corners
        k.box('port_insert', w - 0.7, h - 0.7, z[0], z[0] + 1.2, { e: 0.1, r: Math.max(0.6, r0 - 0.35), n: corner }).box('shield_can', w, h, z[0] + 0.5, z[1] - 0.12, { e: 0.22, r: r0, n: corner, seg: 2 });
        k.box(c.face ?? (c.print ? atlasOf(c.print) : 'sticker_black'), w - 1.6, h - 1.6, z[1] - 0.13, z[1] - 0.03, { e: 0.03, r: Math.max(0.7, r0 - 0.8), n: corner, ...(c.print && !c.face && { uv: printUV(c.print, w - 1.6, h - 1.6) }) });
        for (let i = 0; i < c.comb; i++) k.in([0, 0, 0], { rz: c.combA ?? 0 }, () => { brick(k.m('copper_strand'), (i - (c.comb - 1) / 2) * 1.05, -h / 2 + 1.0, 0.55, 1.1, z[1] - 0.1, z[1]); });
        for (const [u, v] of c.cut ? [] : [[-1, -1], [1, 1]]) k.in([u * (w / 2 - 0.9), v * (h / 2 - 0.9), z[1] - 0.14], {}, () => k.turn('solder', [[0, 0], [0.42, 0], [0.3, 0.12], [0, 0.15]], 10));
        if ((c.lensR || c.fold) && [IN.cameraPlate].flat()[0]?.square) k.box('shield_can', w, h, z[0] - 0.1, z[0] + 0.6, { e: 0.2, r: r0, n: corner, seg: 2 }); // every module shows its own steel face
        if (c.fold) { // folded zoom: a long steel box with a window over the mirror at one end and the picture chip at the other (coordinates seen from behind)
          const [wx, wy, ww, wh] = c.fold, end = z[0] - 0.02, far = wx > 0 ? 1 : -1; k.box('sticker_black', ww + 0.2, wh + 0.2, end - 0.1, end + 0.05, { cx: -wx, cy: wy, e: 0.02, r: 1 }).box('lens_glass', ww - 2.2, wh - 2.4, end - 0.16, end - 0.09, { cx: -wx, cy: wy, e: 0.03, r: 0.6 });
          k.box('port_insert', 2.6, h - 0.4, z[0] - 0.12, z[0] + 0.4, { cx: far * (w / 2 - 1.7), e: 0.08, r: 0.3 }); for (const v of [-0.32, 0.32]) k.box('stiffener_steel', 0.5, 2.2, z[0] - 0.18, z[0] - 0.1, { cx: far * (w / 2 - 1.5), cy: v * h, e: 0.02 });
        }
        if (c.lensR) k.in([c.lens?.[0] ?? 0, c.lens?.[1] ?? 0, 0], {}, () => k.turn('port_insert', [[0, z[0] - 0.5], [c.lensR, z[0] - 0.5], [c.lensR, z[0] + 0.3], [0, z[0] + 0.3]], 40)); // lens: [x, y] from the middle of the module
      });
    });
    for (const plate of [IN.cameraPlate ?? []].flat()) k.as('plate', () => { // one steel housing around all lenses, or one for each, with a pressed-in field
      const { outline, z, field: [x, y, w, h], material = 'camera_steel' } = plate, m = k.m(material), hollow = move(roundRect(w, h, Math.min(1.2, h * 0.4, w * 0.4), 8), x, y), [xs, ys] = [0, 1].map((i) => outline.map((p) => p[i]));
      m.slab(roundPoly(outline, 1.6, 6), z - 0.45, z, 0.12, { seg: 3, holes: [hollow, ...IN.cameras.filter((c) => !Array.isArray(IN.cameraPlate) || (c.x > Math.min(...xs) && c.x < Math.max(...xs) && c.y > Math.min(...ys) && c.y < Math.max(...ys))).map((c) => move(plate.square ? roundRect(c.w + 0.1, c.h + 0.1, 1, 4) : circle(c.lensR + 0.2, 56), c.x, c.y))] }).slab(offset(hollow, 0.1), z - 0.5, z - 0.3, 0.03, { seg: 1 });
      for (const [mat, u, v, a, b, up = 0.05] of plate.marks ?? []) k.box(mat, a, b, z - 0.02, z + up, { cx: u, cy: v, e: 0.02, r: Math.min(0.4, a * 0.4, b * 0.4) }); // foils and small parts on the mask
    });
    k.as('bracket', () => { for (const [x, y, w, h] of IN.cameraBars ?? []) k.box('stiffener_steel', w, h, 0.55, 0.8, { cx: x, cy: y, e: 0.05, r: 0.3 }); for (const s of IN.screws.filter((v) => v.part === 'rear_camera')) k.m('stiffener_steel').slab(move(circle(1.5, 20), s.x, s.y), Math.min(0.55, s.z - 0.25), s.z, 0.04, { seg: 1, holes: [move(circle(0.75, 14), s.x, s.y)] }); });
  }, 'rear_camera_body');
  unit({ slot: 'front_camera' }, (k) => {
    const c = IN.frontCamera;
    k.as('housing', () => k.box('stiffener_steel', c.w, c.h, c.z[0], c.z[0] + 0.35, { cx: c.x, cy: c.y, e: 0.05, r: 0.5 }));
    for (const s of c.modules) k.as(s.name, () => k.in([s.x, s.y, 0], {}, () => {
      k.box('shield_can', s.w, s.h, c.z[0] + 0.3, s.z - 0.35, { e: 0.12, r: 0.4, n: 4 }).box('port_insert', s.w - 0.5, s.h - 0.5, s.z - 0.4, s.z, { e: 0.08, r: 0.4 });
      if (s.window) k.box('sensor_window', s.window, 1.3, s.z - 0.02, s.z + 0.05, { e: 0.02, r: 0.5, uv: unitUV(s.window, 1.3) });
    }));
    if (BACK) k.as('sticker', () => k.box('sticker_black', c.w - 1.2, c.h - 1.2, c.z[0] - 0.05, c.z[0] + 0.01, { cx: c.x, cy: c.y, e: 0.02, r: 0.5 }));
  }, 'front_camera_body', true);

  // ---------- earpiece, loudspeaker, vibration motor ----------
  const aerials = (k, z, { boxes = [], polys = [], rings = [] }) => k.as('aerials', () => { // aerial shapes printed on plastic, with a dimple where the line goes through to the other side
    const m = k.m('aerial_print'); for (const [x, y, w, h] of boxes) m.slab(move(roundRect(w, h, 0.2, 2), x, y), z - 0.01, z + 0.03, 0.008, { seg: 1 }); for (const o of polys) m.slab(roundPoly(o, 0.3, 3), z - 0.01, z + 0.03, 0.008, { seg: 1 });
    for (const [x, y] of rings) k.in([x, y, z], {}, () => k.turn('aerial_print', [[0, 0], [1.2, 0], [1.15, 0.05], [0.62, 0.05], [0.5, 0.02], [0, 0.02]], 24));
  });
  const box = (k, b, material = 'port_insert') => { // moulded sound box with rim, screw ears and a printed code
    const o = roundPoly(b.outline, 1.8, 5), [z0, z1] = b.z, holes = (b.through ?? []).map(([x, y, w, h]) => move(roundRect(w, h, 0.4, 4), x, y)); // through: windows for the lamp under it
    k.as('body', () => { k.m(material).slab(o, z0, z1 - 0.25, 0.15, { seg: 2, holes }).slab(offset(o, -0.7), z1 - 0.3, z1 - 0.1, 0.06, { seg: 1, holes }); });
    if (!b.window) k.as('lid', () => k.m('stiffener_steel').slab(offset(o, -1.5), z1 - 0.12, z1, 0.04, { seg: 1 }));
    else k.as('lid', () => { const [x, y, w, h, plate = 'speaker_plate'] = b.window; for (const [X, Y, u, v, low] of b.deep) k.box(material, u, v, low, z0 + 0.1, { cx: X, cy: Y, e: 0.15, r: 1 }); if (plate) k.m('foam_tape').slab(move(roundRect(w + 2.4, h + 2.4, 1.6, 6), x, y), z1 - 0.12, z1 + 0.06, 0.04, { seg: 1, holes: [move(roundRect(w, h, 0.8, 6), x, y)] }); if (plate) k.box(plate, w + 0.2, h + 0.2, z1 - 0.2, z1 - 0.04, { cx: x, cy: y, e: 0.03, r: 0.8 }); });
    if (b.steel && !b.window) k.as('deep', () => { for (const [X, Y, u, v, low] of b.deep ?? []) k.box(material, u, v, low, z0 + 0.1, { cx: X, cy: Y, e: 0.15, r: 1 }); }); // the sound box reaches down beside the board
    if (b.steel) k.as('steel', () => { for (const s of b.steel.plates) { const xs = s.map((p) => p[0]), ys = s.map((p) => p[1]), cut = b.steel.holes.filter(([x, y]) => x > Math.min(...xs) && x < Math.max(...xs) && y > Math.min(...ys) && y < Math.max(...ys)).map(([x, y, w, h]) => move(roundRect(w, h, Math.min(0.8, h * 0.4, w * 0.4), 6), x, y)); k.m('camera_steel').slab(roundPoly(s, 0.6, 4), z1 - 0.12, z1 + 0.03, 0.03, { seg: 1, holes: cut }); } }); // steel plates let into the plastic
    if (b.boxes) k.as('mounted', () => { for (const [m, x, y, w, h, a, c, r] of b.boxes) k.box(m, w, h, a, c, { cx: x, cy: y, e: r ? 0.01 : 0.04, r: r ?? Math.min(0.6, w * 0.4, h * 0.4), ...(r && { n: 12 }) }); });
    if (b.aerials) aerials(k, z1 - 0.1, b.aerials);
    k.as('ears', () => { for (const s of IN.screws.filter((v) => v.part === b.slot).map((v) => (b.on === 'screen' ? { ...v, x: -v.x, z: -v.z } : v))) k.m('stiffener_steel').slab(move(circle(1.35, 20), s.x, s.y), s.z - 0.3, s.z, 0.05, { seg: 1, holes: [move(circle(0.72, 14), s.x, s.y)] }); });
  };
  const turned = (b) => ({ ...b, outline: b.outline.map(([x, ...r]) => [-x, ...r]).reverse(), z: [-b.z[1], -b.z[0]], mouth: b.mouth && [-b.mouth[0], ...b.mouth.slice(1)], vent: b.vent && [-b.vent[0], b.vent[1]], contacts: b.contacts.map(([x, y]) => [-x, y]) });
  for (const q of IN.speakers) unit({ slot: q.slot }, (k) => k.in([0, 0, 0], q.on === 'screen' ? { ry: 180 } : {}, () => { // on: 'screen' = screwed to the back of the screen, seen from behind
    const b = q.on === 'screen' ? turned(q) : q;
    box(k, b);
    if (b.mouth) k.as('gasket', () => { const [x, y, w, h] = b.mouth; k.m('foam_tape').slab(move(roundRect(w, h, Math.min(0.6, h * 0.45), 4), x, y), (b.deep?.[0][4] ?? b.z[0]) + 0.6, b.z[1] - 0.6, 0.1, { seg: 1 }); });
    if (b.print) k.as('label', () => { const [x, y, w, h] = b.label; k.box(atlasOf(b.print), w, h, b.z[1] - 0.01, b.z[1] + 0.04, { cx: x, cy: y, e: 0.01, r: 0.4, uv: (u, v) => printUV(b.print, w, h)(u - x, v - y) }); });
    if (b.folds) k.as('folds', () => { // round cone in a ring of slanted folds: [x, y, outer radius, inner radius, how many]
      const [x, y, r1, r0, n] = b.folds, z = b.z[1], q = 64, at = (r, a) => [x + r * Math.cos(a), y + r * Math.sin(a)], hole = (r) => move(circle(r, q), x, y); k.m('sticker_black').slab(offset(roundPoly(b.outline, 1.8, 5), -1.2), z - 0.02, z + 0.02, 0.005, { seg: 1, holes: [hole(r1 + 0.9)] }); k.m('port_insert').slab(hole(r1 + 1), z - 0.01, z + 0.16, 0.06, { seg: 2, holes: [hole(r1)] }).slab(hole(r0 - 0.05), z - 0.01, z + 0.14, 0.05, { seg: 2, holes: [] });
      k.m('foil_slate').slab(hole(r1 + 0.05), z - 0.01, z + 0.05, 0.01, { seg: 1, holes: [hole(r0 - 0.1)] }).slab(hole(5.75), z + 0.1, z + 0.16, 0.02, { seg: 1, holes: [hole(5.5)] }); const rib = k.m('alu_inner'); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI, w = 0.3; rib.slab(roundPoly([at(r0, a), at(r1, a + 0.13), at(r1, a + 0.13 + w / r1), at(r0, a + w / r0)], 0.1, 2), z, z + 0.17, 0.05, { seg: 1 }); }
    });
    if (b.track) k.as('cone', () => { const [x, y, w, h, c = h / 2] = b.track, ring = (r) => move(roundRect(w - 2 * r, h - 2 * r, c - r, 20), x, y), z = b.z[1]; k.m('sticker_black').slab(offset(roundPoly(b.outline, 1.8, 5), -1.2), z - 0.02, z + 0.02, 0.005, { seg: 1, holes: [ring(0)] }); k.m('port_insert').slab(ring(0.1), z - 0.01, z + 0.12, 0.06, { seg: 2, holes: [ring(2.2)] }).slab(ring(0.8), z + 0.05, z + 0.2, 0.06, { seg: 2, holes: [ring(1.6)] }).slab(ring(2.6), z - 0.01, z + 0.08, 0.04, { seg: 2 }); }); // flat oval cone (or with corner radius c) with its soft folded rim
    if (b.vent) k.as('vent', () => { const [x, y] = b.vent; k.in([x, y, b.z[1]], {}, () => { k.m('speaker_mesh').slab(roundRect(5, 2.6, 0.8, 6), -0.02, 0.04, 0.01, { seg: 1 }); }); });
    k.as('contacts', () => { for (const [x, y] of b.contacts) k.in([x, y, b.z[0]], { ry: 180 }, () => finger(k, 0, { h: 0.35, L: 1.6 })); });
    if (has('blown_speaker') && b.slot === 'loudspeaker') k.as('burn', () => k.in([(b.vent ?? b.window)[0], (b.vent ?? b.window)[1], b.z[1] + 0.05], {}, () => soot(k, 2.6)));
  }), q.slot && `${q.slot}${q.nr ?? ''}`);
  if (IN.motor) unit({ slot: 'vibration_motor' }, (k) => {
    const m = IN.motor, [z0, z1] = m.z;
    if (m.r) return k.in([m.x, m.y, 0], {}, () => { // round coin motor, glued into the frame
      k.as('case', () => k.m('stiffener_steel').slab(circle(m.r, 64), z0, z1 - 0.12, 0.25, { seg: 3 }).slab(circle(m.r - 0.35, 64), z1 - 0.2, z1, 0.1, { seg: 2 }));
      k.as('label', () => k.m(atlasOf(m.print)).slab(circle(m.r - 0.7, 56), z1 - 0.01, z1 + 0.04, 0.01, { seg: 1, uv: printUV(m.print, 2 * m.r, 2 * m.r) }));
    });
    k.in([m.x, m.y, 0], {}, () => {
      k.as('case', () => { k.box('stiffener_steel', m.w, m.h, z0, z1 - 0.18, { e: 0.12, r: 0.5, n: 4 }).box('stiffener_steel', m.w - 0.5, m.h - 0.5, z1 - 0.2, z1, { e: 0.06, r: 0.4 }); for (const u of [-0.36, -0.12, 0.12, 0.36]) for (const v of [-1, 1]) k.in([u * m.w, v * (m.h / 2 - 0.8), z1], {}, () => k.turn('steel_polished', [[0, 0], [0.32, 0], [0.26, 0.03], [0.12, 0.01], [0, 0.01]], 10)); });
      k.as('label', () => k.box(m.print ? atlasOf(m.print) : 'sticker_black', m.w * (m.face ?? 0.62), m.h * (m.face ?? 0.5), z1 - 0.01, z1 + 0.04, { e: 0.01, r: 0.5, n: 4, ...(m.print && { uv: printUV(m.print, m.w * 0.62, m.h * 0.5) }) }));
    });
    if (m.pads) k.as('pads', () => { for (const [u, w] of m.pads) k.box('foam_tape', w, m.h - 1, z1 - 0.01, z1 + 0.12, { cx: m.x + u, cy: m.y, e: 0.04, r: 0.8 }); });
    k.as('ears', () => { for (const s of IN.screws.filter((v) => v.part === 'vibration_motor')) k.m('stiffener_steel').slab(move(circle(1.35, 20), s.x, s.y), s.z - 0.3, s.z, 0.05, { seg: 1, holes: [move(circle(0.72, 14), s.x, s.y)] }); });
  });

  // ---------- charge port with its flat cable board, microphones ----------
  unit({ slot: 'port' }, (k) => {
    const p = P.sides.port, o = pill(p.w - 0.04, p.h - 0.04, 28), broken = has('bad_port'), y0 = -H / 2, old = p.kind === 'pip', wall = BACK ? 1 : -1, low = wall * (p.h / 2 - 0.5); // old: no tongue, one row of eight springs on the wall towards the back
    k.in([0, y0, p.z ?? 0], { rx: 90, ...(broken && { rz: 3 }) }, () => { // local +z points out of the phone, local y = towards the screen
      if (broken) k.F = { ...k.F, o: [0.35, y0 + 0.45, -0.2] };
      k.as('shell', () => k.m('port_metal').loft(o, new Path(0, -p.deep).line(0, -0.24).arc('z', -0.15, -0.12, 5).arc('d', -0.3, -0.24, 5).line(-0.3, 0.4 - p.deep)).cap(offset(o, -0.3), [], 0.4 - p.deep).cap(o, [], -p.deep, false));
      if (old) k.as('tongue', () => k.m('port_insert').slab(move(roundRect(p.w - 1.4, 0.5, 0.15, 8), 0, low), 0.3 - p.deep, -0.9, 0.08, { seg: 2 }).slab(roundRect(p.w - 1, p.h - 0.7, 0.3, 8), 0.35 - p.deep, 1.1 - p.deep, 0.1, { seg: 2 }));
      else k.as('tongue', () => { const m = k.m('port_insert'); m.slab(roundRect(6.7, 0.7, 0.2, 8), 0.3 - p.deep, -1, 0.12, { seg: 2 }).slab(roundRect(7.4, 1.5, 0.3, 8), 0.35 - p.deep, 1.8 - p.deep, 0.1, { seg: 2 }); });
      k.as('contacts', () => { if (old) for (let i = 0; i < 8; i++) { const bent = has('bent_pins') && i > 3 && i < 6; k.in([(i - 3.5) * 0.74, low - wall * 0.24, -3.4], bent ? { rx: wall * 10, rz: 14 } : {}, () => k.m('contact_gold').setBasis(...frameOf(k, -wall)).slab(roundRect(0.4, 4, 0.08, 2), 0, 0.05, 0.015, { seg: 1 }).slab(move(roundRect(0.4, 0.9, 0.1, 2), 0, 1.5), 0.03, 0.42, 0.08, { seg: 2 })); }
        else for (const f of [1, -1]) for (let i = 0; i < 12; i++) { const bent = has('bent_pins') && f > 0 && i > 6 && i < 10; k.in([(i - 5.5) * 0.5, f * 0.33, -3.4], bent ? { rx: -14, rz: 12 } : {}, () => k.m('contact_gold').setBasis(...frameOf(k, f)).slab(roundRect(0.28, 3.6, 0.06, 2), 0, 0.045, 0.015, { seg: 1 })); } });
      if (has('port_dirt')) k.as('lint', () => { for (let i = 0; i < 7; i++) blob(k.m('port_lint'), [(i - 3) * 1.05, (i % 2 ? 0.9 : -0.85) * (old ? 0.7 : 1), -4.6 + (i * 1.7) % 1.6], [0.95, 0.5, 1.3], i + 2, 0.4, 14); });
      if (has('corrosion')) k.as('crust', () => { for (const s of old ? [-wall] : [-1, 1]) k.in([0, old ? low - wall * 0.26 : s * 0.42, -2.8], { rx: s > 0 ? -90 : 90 }, () => crustOn(k, 5.6, 2.6, 7, 3 + s)); });
    });
    const F = IN.portFlex;
    if (F.own) { // the port is a piece of its own on its own cable: plastic foot behind it under a steel strap with two screw ears
      const { x, y, w, h, z: [z0, z1], ears } = F.own, S = ears ?? IN.screws.filter((s) => s.part === 'port'); // ears: held by the screws of the cover above it
      k.as('foot', () => k.box('port_insert', w, h, z0, z1, { cx: x, cy: y, e: 0.1, r: 0.5 }));
      k.as('strap', () => k.m('stiffener_steel').slab(move(roundRect(Math.abs(S[1].x - S[0].x) + 3, 2.8, 1.35, 8), (S[0].x + S[1].x) / 2, S[0].y), z1 - 0.02, S[0].z, 0.03, { seg: 1, holes: S.map((s) => move(circle(0.72, 14), s.x, s.y)) }));
    }
    if (F.solder) { // the port stands on the main board itself: black block with a steel ear on each side, a label and a red seal ring at its mouth
      const S = IN.screws.filter((s) => s.id === F.solder.ears), top = (p.z ?? 0) + p.h / 2, [w, y1, z1] = F.solder.block, y2 = y0 + P.frame.wall + 0.5;
      k.as('block', () => { k.box('port_insert', w, y1 - y2, top - 0.3, z1, { cy: (y1 + y2) / 2, e: 0.12, r: 0.5, n: 4 }).box('strip_white', w * 0.62, 1.1, z1 - 0.01, z1 + 0.03, { cy: (y1 + y2) / 2 - 0.4, e: 0.01, r: 0.3 }).box('stiffener_steel', w - 0.6, 1.1, z1 - 0.12, z1 + 0.02, { cy: y1 - 0.4, e: 0.02, r: 0.2 }); for (let i = 0; i < 16; i++) brick(k.m('solder'), (i - 7.5) * 0.52, y1 + 0.3, 0.26, 0.7, P.board.z[0], P.board.z[0] + 0.22); });
      k.as('seal', () => k.in([0, y2, p.z ?? 0], { rx: 90 }, () => k.m('tape_red').slab(pill(p.w + 1.3, p.h + 0.9, 28), -0.6, 0.35, 0.12, { seg: 2, holes: [pill(p.w + 0.02, p.h + 0.02, 28)] })));
      k.as('ears', () => { for (const s of S) { const d = Math.sign(s.x), u = [d * w / 2 * 0.96, s.x]; k.m('stiffener_steel').slab(move(roundRect(Math.abs(u[1] - u[0]) + 1.7, 3.2, 0.8, 8), (u[0] + u[1]) / 2 + d * 0.85, s.y), F.solder.earZ, F.solder.earZ + 0.25, 0.04, { seg: 1, holes: [move(circle(0.78, 20), s.x, s.y)] }); } });
      return;
    }
    if (F.board) return k.as('can', () => { k.box('stiffener_steel', p.w + 0.5, 4.4, (p.z ?? 0) * -1 + p.h / 2 - 0.1, -(p.z ?? 0) + p.h / 2 + 0.12, { cy: y0 + p.deep - 1.6, e: 0.06, r: 0.5 }); });
    k.as('flex', () => { k.m('flex_black').slab(roundPoly(F.outline, 0.7, 4), F.z, F.z + 0.16, 0.03, { seg: 1, uv: (x, y) => [0.5 + x / 80, y / UV_TILE_MM] }); });
    k.as('stiffener', () => { for (const [x, y, w, h] of F.plates) k.box('stiffener_steel', w, h, F.z + 0.15, F.z + 0.32, { cx: x, cy: y, e: 0.03, r: 0.4 }); });
    k.as('microphones', () => { for (const [x, y] of F.mics) k.in([x, y, F.z + 0.16], {}, () => { k.box('pcb_black', 3, 2.2, 0, 0.22, { e: 0.03 }).box('nickel_can', 2.7, 1.9, 0.2, 0.95, { e: 0.12, r: 0.35 }); }); });
    k.as('parts', () => k.in([0, 0, F.z + 0.16], {}, () => { F.tiny.forEach(([x, y, a], i) => tiny(k, i % 3 ? '0201' : '0402', x, y, a, i % 4 ? 'cap' : 'res')); for (const s of F.sockets) k.in([s.x, s.y, 0], { rz: s.a ?? 0 }, () => socket(k, s)); }));
    k.as('ears', () => { for (const s of IN.screws.filter((v) => v.part === 'port')) k.m('stiffener_steel').slab(move(circle(1.35, 20), s.x, s.y), s.z - 0.3, s.z, 0.05, { seg: 1, holes: [move(circle(0.72, 14), s.x, s.y)] }); });
  });

  if (P.sides.pen) { // plastic tube that takes the pen, with the flat coil that charges it glued on top
    const { x, z, w, h, len } = P.sides.pen, Q = IN.penCoil, y0 = P.frame.wall - 0.05 - H / 2, y1 = len + 0.6 - H / 2, wall = 0.35;
    unit({ slot: 'case' }, (k) => k.as('pen_tube', () => k.in([-x, y0, -z], { rx: 90 }, () => { const o = roundRect(w + 1.2, h + 2 * wall, 1, 6); k.m('port_insert').slab(o, y0 - y1, 0, 0.05, { seg: 1, holes: [roundRect(w + 0.24, h + 0.24, h * 0.48 + 0.12, 10)] }).slab(o, y0 - y1 - 0.5, y0 - y1 + 0.02, 0.05, { seg: 1 }); })), 'pen_tube');
    if (Q) unit({ slot: 'stylus_coil' }, (k) => { k.as('coil', () => k.box('flex_black', Q.w, Q.h, Q.z, Q.z + 0.12, { cx: Q.x, cy: Q.y, e: 0.02, r: 0.6 })); k.as('film', () => k.box('paper_blue', Q.w - 0.5, Q.h - 0.5, Q.z + 0.1, Q.z + 0.17, { cx: Q.x, cy: Q.y, e: 0.01, r: 0.5 })); });
  }

  // ---------- side buttons: a cable strip along the wall with a dome switch behind every button ----------
  for (const s of IN.buttonStrips) unit({ slot: s.slot }, (k) => {
    const up = s.side === 'top', right = up || s.side === 'right', x = (right ? 1 : -1) * ((up ? H : W) / 2 - P.frame.wall - 0.02); // top: from, to and at count leftwards from the middle
    if (s.link) k.as('link', () => flex(k, s.link, 2.6, { side: [0, 0, 1] })); // piece round the corner to the next strip
    k.in([0, 0, 0], up ? { rz: 90 } : {}, () => k.in([x, 0, 0], { ry: right ? -90 : 90 }, () => { // local z = into the phone, local y = up
      k.as('strip', () => k.box('flex_black', 2.6, s.to - s.from, 0, 0.12, { cy: (s.to + s.from) / 2, e: 0.02, r: 0.4, uv: (u, v) => [u / 2.8 + 0.5, v / UV_TILE_MM] }));
      for (const y of s.at) k.as('switches', () => k.in([0, y, 0.12], {}, () => { k.box('stiffener_steel', 2.7, 5, 0, 0.16, { e: 0.03, r: 0.5 }).box('port_insert', 2.2, 3, 0.15, 0.5, { e: 0.04, r: 0.3 }); k.turn('nickel_can', [[0, 0.5], [0.85, 0.5], [0.8, has('worn_buttons') ? 0.53 : 0.62], [0.4, has('worn_buttons') ? 0.52 : 0.78], [0, has('worn_buttons') ? 0.5 : 0.82]], 20); }));
    }));
  }, s.name);

  if (FINGER) unit({ slot: 'buttons_right' }, (k) => { // back of the fingerprint reader, on one amber cable with the side keys and its own little board
    const { x, y, back, z, flexes, board: b } = FINGER;
    k.as('reader', () => { k.m('port_insert').slab(move(circle(back - 0.3, 64), x, y), z - 0.45, z, 0.04, { seg: 1 }); k.m('tape_yellow').slab(move(circle(back, 72), x, y), z - 0.02, z + 0.14, 0.03, { seg: 1, holes: [move(circle(0.68, 24), x, y)] }); k.m('port_insert').slab(move(circle(0.75, 24), x, y), z - 0.01, z + 0.04, 0.01, { seg: 1 }); for (const [u, v] of [[-3.5, 3.5], [3.5, 3.5], [-3.5, -3.5], [3.5, -3.5]]) k.m('stiffener_steel').slab(move(circle(0.95, 28), x + u, y + v), z + 0.13, z + 0.165, 0.01, { seg: 1 }); });
    k.as('reader_flex', () => { for (const [w, pts] of flexes) flex(k, pts, w, { material: 'flex_amber' }); });
    k.as('reader_board', () => { const o = roundPoly(b.outline, 0.9, 4); k.m('flex_amber').slab(o, b.z, b.z + 0.14, 0.02, { seg: 1, uv: (u, v) => [0.5 + v / 60, u / UV_TILE_MM] });
      for (const [m, u, v, w, h, t] of b.boxes) k.box(m, w, h, b.z + 0.13, b.z + 0.13 + t, { cx: u, cy: v, e: 0.03, r: Math.min(0.5, w * 0.3, h * 0.3) });
      for (const [print, u, v, w, h, t] of b.chips) k.in([u, v, b.z + 0.14], {}, () => bga(k, { w, h, t, print })); for (const [u, v, a] of b.tiny) k.in([0, 0, b.z + 0.14], {}, () => tiny(k, '0201', u, v, a, 'cap')); });
  }, 'reader');

  buildBoard(P, { unit, has, variant });
  if (IN.side) buildBoard(sideBoard(P), { unit, has, variant }, 'radio_board');
  if (IN.portFlex.piece) buildBoard(portPiece(P), { unit, has, variant }, 'port');
  if (IN.portFlex.board) buildBoard(portBoard(P), { unit, has, variant }, IN.portFlex.own || IN.portFlex.split ? 'port_board' : 'port');
  for (const w of IN.waves ?? []) unit({ slot: w.slot }, (k) => { // small aerial for very fast radio: steel box with four patches on its open face; at the rim it stands on edge between two screws, or lies flat on the board
    const [z0, z1] = w.z, long = w.h > w.w, L = Math.max(w.w, w.h), S = Math.min(w.w, w.h), flat = w.flat; k.in([w.x, w.y, 0], { rz: long ? 90 : 0 }, () => {
      k.as('box', () => { k.box(w.material ?? (flat ? 'pcb_green' : 'shield_can'), L, S, z0, z1, { e: 0.08, r: 0.3, n: 4 }); if (!flat) k.box('pcb_green', L - 0.6, 0.3, z0 + 0.3, z1 - 0.3, { cy: (w.x < 0 ? 1 : -1) * (S / 2 + 0.05), e: 0.04 }); });
      if (flat) k.as('patches', () => { for (let i = 0; i < 4; i++) { const u = (i - 1.5) * L * 0.235, r = S * 0.38; k.m(w.material ? 'contact_gold' : 'pcb_black').slab(move(circle(r, 8), u, 0), z1 - 0.01, z1 + 0.03, 0.01, { seg: 1, holes: [move(circle(r * 0.72, 8), u, 0)] }).slab(move(circle(r * 0.5, 8), u, 0), z1 - 0.01, z1 + 0.03, 0.01, { seg: 1 }); } });
      else k.as('ends', () => { for (const s of [1, -1]) k.box(w.material ? 'contact_gold' : 'tape_red', 1, S * 0.8, z1 - 0.05, z1 + 0.06, { cx: s * (L / 2 - 0.7), e: 0.02 }); });
    });
    k.as('ears', () => { for (const s of IN.screws.filter((v) => v.part === w.slot)) { const d = Math.sign(s.y - w.y), y = w.y + d * (L / 2 - 0.4); k.m('stiffener_steel').slab(move(circle(1.35, 20), s.x, s.y), s.z - 0.3, s.z, 0.05, { seg: 1, holes: [move(circle(0.72, 14), s.x, s.y)] }); if (Math.abs(s.y - w.y) > 1) k.box('stiffener_steel', 1.5, Math.abs(s.y - y) - 0.9, s.z - 0.3, s.z - 0.05, { cx: w.x, cy: (y + s.y - d * 0.9) / 2, e: 0.03 }); } });
  });
  for (const [i, c] of (IN.leads ?? []).entries()) unit({ slot: c.slot }, (k) => { // long cables of their own, with a plug at both ends (the plugs are in `cables`)
    k.as('film', () => { flex(k, c.pts, c.w, c); for (const [w, pts] of c.branches ?? []) flex(k, pts, w, c); for (const [z, o, slits = []] of c.sheets ?? []) k.m('flex_black').slab(roundPoly(o, 1.2, 5), z - 0.06, z + 0.06, 0.02, { seg: 1, uv: (u, v) => [0.5 + u / 200, v / UV_TILE_MM], holes: slits.map((s) => roundPoly(s, 0.3, 2)) }); }); k.as('marks', () => { for (const [x, y, w, h, z, print] of c.marks ?? []) k.box(print ? atlasOf(print) : 'cable_blue', w, h, z, z + 0.04, { cx: x, cy: y, e: 0.01, r: 0.2, ...(print && { uv: (u, v) => printUV(print, w, h)(u - x, v - y) }) }); });
  }, IN.leads.slice(0, i).some((q) => q.slot === c.slot) || c.slot === 'port' ? `${c.slot}_${i + 1}` : c.slot);

  if (IN.dock) unit({ slot: 'dock' }, (k) => { const { x, y, w, h, z: [z0, z1] } = IN.dock; k.as('block', () => { k.box('port_insert', w, h, z0, z1, { cx: x, cy: y, e: 0.12, r: 0.5, n: 4 }).box('tape_black', w - 0.6, h - 1.4, z1 - 0.01, z1 + 0.06, { cx: x, cy: y, e: 0.02, r: 0.3 }); for (const d of P.sides.dots?.at ?? []) k.box('contact_gold', 0.5, 2, z0 + 0.6, z1 - 0.6, { cx: x + w / 2 + 0.15, cy: y + d, e: 0.04 }); }); }); // back of the keyboard contacts

  // ---------- cables that plug onto the board ----------
  for (const c of IN.cables) {
    const s = allSockets(P).find((v) => v.joint === c.joint), under = s.side === 'under' || s.side === 'inner', top = s.z ?? (under ? (P.board.stack ?? P.board).z[1] : P.board.z[0]), torn = has('torn_wire') && c.joint === (IN.tornCable ?? 'light_sensor'), end = [s.x, s.y, top + (under ? -0.86 : 0.86)], line = [...c.pts, end];
    unit({ joint: c.joint }, (k) => {
      if (!torn) return flex(k, line, c.w, c);
      const n = Math.max(1, Math.floor(line.length / 2)), a = line[n - 1], b = line[n], cut = a.map((v, i) => v + (b[i] - v) * 0.45), far = a.map((v, i) => v + (b[i] - v) * 0.6);
      flex(k, [...line.slice(0, n), [cut[0], cut[1], cut[2] + 0.35]], c.w, c); flex(k, [[far[0], far[1], far[2] + 0.5], ...line.slice(n)], c.w, c); // torn right across
    });
    unit({ joint: c.joint, plug: true }, (k) => k.in([s.x, s.y, top], { ry: under ? 180 : 0, rz: s.a ?? 0 }, () => press(k, s)));
  }

  // ---------- covers and screws ----------
  for (const c of IN.covers) unit({ slot: c.slot }, (k) => {
    const o = roundPoly(c.outline, 0.8, 4), holes = [...IN.screws.filter((s) => s.part === c.slot && !c.film && (!s.plate || s.plate === c.name)).map((s) => move(circle(0.75, 16), s.x, s.y)), ...(c.windows ?? []).map(([x, y, w, h, r = 0.6]) => move(roundRect(w, h, r, 6), x, y))];
    k.as('plate', () => { const m = k.m(c.material ?? 'cover_steel'); m.slab(o, c.z, c.z + (c.t ?? 0.15), c.t ? 0.12 : 0.03, { seg: c.t ? 2 : 1, holes }); for (const [x, y, w, h] of c.ridges ?? []) k.box(c.material ?? 'cover_steel', w, h, c.z + 0.14, c.z + 0.22, { cx: x, cy: y, e: 0.035, r: 0.7, n: 4 }); });
    if (c.aerials) aerials(k, c.z + c.t, c.aerials);
    if (c.sheets) k.as('sheets', () => { for (const [m, o, z0, z1] of c.sheets) k.m(m).slab(roundPoly(o, 1.2, 5), z0, z1, 0.02, { seg: 1 }); }); // heat sheets of any shape glued onto the plate
    k.as('mounted', () => { for (const [m, x, y, w, h, z0, z1, r = 0.3] of c.boxes ?? []) k.box(m, w, h, z0, z1, { cx: x, cy: y, e: 0.04, r, ...(r > 1 && { n: 12 }) }); }); // boxes: small parts soldered onto a cover that is a board
    if (c.print) k.as('code', () => { const [x, y, w, h] = c.label; k.box(atlasOf(c.print), w, h, c.z + c.t - 0.02, c.z + c.t + 0.02, { cx: x, cy: y, e: 0.005, r: 0.2, uv: (u, v) => printUV(c.print, w, h)(u - x, v - y) }); });
    k.as('foam', () => { for (const [x, y, w, h] of c.foam ?? []) k.box('foam_tape', w, h, c.z - (c.foamT ?? 0.2), c.z + 0.01, { cx: x, cy: y, e: 0.03, r: 0.3 }); });
  }, c.name);
  const count = {};
  for (const s of IN.screws) {
    const n = (count[s.id] = (count[s.id] ?? 0) + 1), many = IN.screws.filter((v) => v.id === s.id).length;
    const hole = many > 1 ? `${s.id}_${n}` : s.id, m = smallScrew({ drive: s.drive, mm: s.mm, headR: s.headR, headH: s.headH, turn: s.x * 1.7 + s.y });
    const part = m.part(`screw_${hole}`, 'screw_steel', { position: s.back ? [-s.x, s.y, -s.z] : [s.x, s.y, s.z] }); // back: goes in from the other side
    add(at({ hole }, [s.back ? turnOver(part) : part]));
  }

  // ---------- back of the screen ----------
  if (P.front.lcd) { // tablet: touch glass on top, the picture panel screwed in under it
    const { z: [z0, z1], w, h, ear, driver: Q, label, tapes } = P.front.lcd, lit = roundRect(...P.front.lit, 0.3, 2), back = P.glassIn - 0.2, T = IN.touch;
    unit({ slot: 'screen' }, (k) => {
      const holes = [move(pill(P.front.cut.w + 0.6, P.front.cut.h + 0.6, 12), P.front.cut.x ?? 0, P.front.cut.y), ...(P.front.home ? [move(circle(P.front.home.r + 0.2, 64), 0, P.front.home.y)] : [])];
      k.as('ink', () => k.m('sticker_black').slab(outer(P.frame.seat + 1.6), back - 0.03, back + 0.01, 0.01, { seg: 1, holes: [offset(lit, 0.8), ...holes] }));
      k.as('lines', () => k.m('phone_copper').slab(offset(lit, 2.2), back - 0.06, back - 0.02, 0.01, { seg: 1, holes: [offset(lit, 1)] })); // where the clear touch lines end
      k.as('mounted', () => { for (const [m, x, y, a, b, t, r = 0.4] of T.boxes) k.box(m, a, b, back - 0.02 - t, back - 0.02, { cx: x, cy: y, e: Math.min(0.05, t * 0.4), r }); });
      k.as('parts', () => { for (const [x, y, n] of T.tiny) k.in([x, y, back - 0.05], { ry: 180 }, () => { for (let i = 0; i < n; i++) tiny(k, '0201', (i - (n - 1) / 2) * 1.1, 0, 90, i % 3 ? 'cap' : 'res'); }); });
    }, 'touch_back');
    if (P.front.home) unit({ slot: 'home_button' }, (k) => k.in([0, P.front.home.y, 0], {}, () => {
      const r = P.front.home.r, top = D / 2 - 1.42; k.as('base', () => k.m('port_insert').slab(circle(r + 0.9, 64), top - 0.35, back - 0.03, 0.06, { seg: 1, holes: [circle(r + 0.1, 64)] }).slab(circle(r + 0.5, 64), top - 0.6, top - 0.3, 0.06, { seg: 1 }));
      k.as('plate', () => k.box('stiffener_steel', 2 * r + 7, 6, top - 0.8, top - 0.58, { e: 0.03, r: 1 }).box('strip_white', 5, 3, top - 0.84, top - 0.78, { e: 0.01, r: 0.3 }));
      k.as('sensor', () => { k.in([0, 0, top - 0.8], { ry: 180 }, () => { for (let i = 0; i < 5; i++) tiny(k, '0201', i - 2, 2.3, 90, 'cap'); }); });
    }), 'home_back');
    unit({ slot: 'lcd' }, (k) => {
      const o = roundRect(w, h, 1, 6);
      k.as('tray', () => k.m('alu_inner').slab(o, z0, z1 - 0.34, 0.15, { seg: 2 }));
      k.as('frame', () => k.m('sticker_black').slab(offset(o, -0.05), z1 - 0.35, z1 + 0.01, 0.03, { seg: 1, holes: [offset(lit, 0.03)] }));
      k.as('ears', () => { for (const s of IN.screws.filter((v) => v.part === 'lcd')) { const beside = Math.abs(s.x) > w / 2, v = beside ? s.x : s.y, e = Math.sign(v) * ((beside ? w : h) / 2 - 1), L = Math.abs(v - e) + 2 * 1.4; k.m('stiffener_steel').slab(move(beside ? roundRect(L, ear, 1.2, 6) : roundRect(ear, L, 1.2, 6), beside ? (v + e) / 2 : s.x, beside ? s.y : (v + e) / 2), s.z - 0.25, s.z, 0.04, { seg: 1, holes: [move(circle(0.78, 20), s.x, s.y)] }); } });
      k.as('tapes', () => { for (const [m, x, y, a, b] of tapes) k.box(m, a, b, z0 - 0.05, z0 + 0.01, { cx: x, cy: y, e: 0.01, r: 0.4 }); });
      k.as('label', () => { const [x, y, a, b, print] = label; k.in([x, y, z0 - 0.04], { ry: 180 }, () => k.box(atlasOf(print), a, b, 0, 0.04, { e: 0.005, r: 0.4, uv: printUV(print, a, b) })); });
      k.as('driver', () => { k.box('pcb_black', Q.w, Q.h, z0 - 0.3, z0, { cx: Q.x, cy: Q.y, e: 0.03, r: 0.5 }); k.in([Q.x, Q.y, z0 - 0.3], { ry: 180 }, () => { // long narrow board that feeds the picture and the lamps behind it
        for (const [u, v, a, b, print] of Q.chips) k.in([-u, v, 0], {}, () => bga(k, { w: a, h: b, t: 0.45, print })); const N = Math.floor((Q.w - 3) / 1.5); for (const v of [1, -1]) for (let i = 0; i < N; i++) { const u = (i - (N - 1) / 2) * 1.5; if (!Q.chips.some(([x, y, a, b]) => Math.abs(x + u) < a / 2 + 0.6 && Math.abs(y - v * Q.h * 0.36) < b / 2 + 0.7)) tiny(k, i % 4 ? '0201' : '0402', u, v * Q.h * 0.36, 90, i % 3 ? 'cap' : 'res'); }
      }); });
    }, 'lcd_body');
  } else unit({ slot: 'screen' }, (k) => {
    const S = IN.screen, plate = outer(P.frame.wall + 0.25), C = P.front.cut, cut = [move(pill(C.w + 0.6, C.h + 0.6, 12), C.x ?? 0, C.y)], z1 = P.frame.shelf + 0.055;
    k.as('plate', () => k.m('display_steel').slab(plate, S.z + 0.12, z1, 0.03, { seg: 1, holes: cut }));
    k.as('graphite', () => k.m(S.foil ?? 'graphite_sheet').slab(roundPoly(S.sheet, 1.2, 4), S.z + 0.02, S.z + 0.13, 0.02, { seg: 1 }));
    if (S.films) k.as('films', () => { for (const [m, o, z = 0] of S.films) k.m(m).slab(roundPoly(o, 1.2, 4), S.z - 0.02 - z, S.z + 0.03, 0.01, { seg: 1 }); }); // further sheets on the back of the screen
    k.as('driver', () => { // folded-under edge of the panel with its driver chip and small parts
      const { x, y, w, h } = S.driver; k.box('flex_black', w, h, S.z - 0.02, S.z + 0.13, { cx: x, cy: y, e: 0.03, r: 0.6, uv: (u, v) => [0.5 + u / 90, v / UV_TILE_MM] });
      k.in([x, y, S.z - 0.02], { ry: 180 }, () => { for (const [u, v, a, b] of S.driverChips) k.in([u, v, 0], {}, () => bga(k, { w: a, h: b, t: 0.32, balls: false, dot: false, finish: 'silicon_die' })); for (let i = 0; i < 16; i++) tiny(k, '0201', -w * 0.38 + i * w * 0.05, h * 0.3, 90, i % 3 ? 'cap' : 'res'); });
    });
    k.as('hooks', () => { for (const [x, y, a] of S.hooks) k.in([x, y, 0], { rz: a }, () => k.strip('stiffener_steel', [[-1.2, S.z + 0.15], [0.1, S.z + 0.15], [0.12, S.z - 0.75], [0.5, S.z - 0.95]], 3, 0.18, { r: 0.12 })); });
    if (!BACK) k.as('tabs', () => screwTabs(k, S.z));
    k.as('contacts', () => { for (const [x, y] of S.pads) k.box('contact_gold', 2.6, 1.5, S.z + 0.09, S.z + 0.14, { cx: x, cy: y, e: 0.02, r: 0.4 }); });
    k.as('light_sensor', () => { const { x, y } = S.sensor; k.in([x, y, S.z + 0.12], { ry: 180 }, () => { k.box('pcb_black', 5.4, 2.6, 0, 0.18, { e: 0.03 }).box('port_insert', 2.4, 1.8, 0.16, 0.5, { e: 0.05 }); }); });
  }, 'screen_back', true);
  return parts;
}
const frameOf = (k, f) => [k.F.o, k.dir([-f, 0, 0]), k.dir([0, 0, 1]), k.dir([0, f, 0])];

function antennaBlock(k, x, y, w, h, z0, z1) {
  k.box('port_insert', w, h, z0, z1, { cx: x, cy: y, e: 0.12, r: 0.6 });
  const n = 5, step = (w - 1.6) / n, m = k.m('contact_gold'); // printed zigzag aerial
  for (let i = 0; i <= n; i++) { const u = x - w / 2 + 0.8 + i * step; brick(m, u, y, 0.45, h * 0.6, z1 - 0.02, z1 + 0.03); if (i < n) brick(m, u + step / 2, y + (i % 2 ? 1 : -1) * h * 0.27, step + 0.2, 0.45, z1 - 0.02, z1 + 0.034); }
}

// ---------- logic board ----------
function buildBoard(P, { unit, has, variant }, slot = 'board') {
  const B = P.board, data = boardData(P);
  const drill = (low) => B.holes.filter((h) => !(low ? h.top : h.low)).map((h) => move(circle(h.r, 28), h.x, h.y)).concat((B.openings ?? []).map((o) => roundPoly(o, 0.8, 4))), spare = P.variants.find((v) => v.id === variant) ?? P.variants[0];
  const pcb = (k, zTop, zLow, up, down, { outline, bounds: [x0, y0, x1, y1] } = data) => {
    const holes = drill(outline === data.lower.outline && outline !== data.outline); // top: a hole through the upper board only, low: through the lower one only
    if (B.fold) { const low = outline.filter((p) => p.y < B.fold.y).map((p) => p.x - B.fold.dx); if (Math.min(...low) < x0 || Math.max(...low) > x1) throw new Error('board fold: the lower part leaves the picture'); }
    const uv = (x, y) => [(x - x0) / (x1 - x0), (y - y0) / (y1 - y0)], back = (x, y) => [(x1 - x) / (x1 - x0), (y - y0) / (y1 - y0)];
    k.m(B.edge ?? 'pcb_black').slab(outline, zLow, zTop, 0.02, { holes, seg: 1 });
    if (B.fold) { // a very long board: its lower part has its picture beside the upper part, so the print stays sharp
      const { y: cut, dx, down: d } = B.fold, H = y1 - cut, halves = [1, -1].map((s) => offset(outline, -0.02).flatMap((p, i, all) => { const q = all[(i + 1) % all.length], out = s * (p.y - cut) >= 0 ? [p] : []; if ((p.y - cut) * (q.y - cut) < 0) { const x = p.x + (q.x - p.x) * (cut - p.y) / (q.y - p.y), e = [{ ...p, x, y: cut + s * 0.02 }, { ...p, x: x - p.nx * 0.02, y: cut, nx: 0, ny: -s }]; out.push(...(out.length ? e : e.reverse())); } return out; }));
      halves.forEach((o, low) => { const own = holes.filter((h) => (h[0].y < cut) === !!low).map((h) => offset(h, 0.02)), v = (y) => (low ? H - d - (cut - y) : y - cut) / H, s = low ? dx : 0;
        k.m(up).slab(o, zTop - 0.01, zTop + 0.006, 0.003, { holes: own, uv: (x, y) => [(x - x0 - s) / (x1 - x0), v(y)] }); k.m(down).slab(o, zLow - 0.006, zLow + 0.01, 0.003, { holes: own, uv: (x, y) => [(x1 - x + s) / (x1 - x0), v(y)] }); });
      return;
    }
    k.m(up).slab(offset(outline, -0.02), zTop - 0.01, zTop + 0.006, 0.003, { holes: holes.map((h) => offset(h, 0.02)), uv });
    k.m(down).slab(offset(outline, -0.02), zLow - 0.006, zLow + 0.01, 0.003, { holes: holes.map((h) => offset(h, 0.02)), uv: back });
  };
  /** Everything on one face, in a frame whose +z points away from the board. Chips with their own slot become their own piece. */
  const face = (side, z, home) => {
    const f = data.faces[side], down = side === 'inner' || side === 'under', on = (k, x, y, a, fn) => k.in([x, y, z], down ? { ry: 180, rz: a } : { rz: a }, fn);
    unit(home, (k) => {
      k.as(`${side}_small`, () => k.in([0, 0, z], down ? { ry: 180 } : {}, () => { for (const [size, x, y, a, kind] of f.tiny) tiny(k, size, down ? -x : x, y, a, kind); }));
      k.as(`${side}_coils`, () => { for (const c of f.coils ?? []) on(k, c.x, c.y, 0, () => coil(k, 0, 0, c.a, [c.w, c.h, c.t])); });
      k.as(`${side}_sockets`, () => { for (const s of f.sockets) on(k, s.x, s.y, s.a ?? 0, () => socket(k, { ...s, crust: has('corrosion') && s.joint === B.wet })); });
      for (const c of f.chips.filter((v) => !v.slot)) k.as(`${side}_chip_${c.id}`, () => on(k, c.x, c.y, c.a ?? 0, () => k.in([0, 0, c.lift ?? 0], {}, () => {
        bga(k, c); if (c.paste) k.m('heat_paste').slab(roundPoly(Array.from({ length: 20 }, (_, i) => { const a = i / 20 * 2 * Math.PI, q = (0.36 + 0.05 * noise(i * 1.7 + 3)) / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) ** 0.7; return [c.w * q * Math.cos(a), c.h * q * Math.sin(a)]; }), 1.5, 4), c.t - 0.01, c.t + 0.09, 0.05, { seg: 2 }); // smeared grey paste that leads the heat into the shield
      })));
      if (has('corrosion') && side === 'front') k.as('crust', () => { for (const [x, y, w, h] of B.wetSpots ?? []) k.in([x, y, z], {}, () => crustOn(k, w, h, 40, Math.round(w * 7))); });
      if (has('damaged_traces') && side === 'front' && B.scrape) k.as('scrape', () => k.in([0, 0, z + 0.006], {}, () => { // a slipped tool cut through the lacquer and the copper lines under it
        const [x, y, a, L] = B.scrape; k.in([x, y, 0], { rz: a }, () => {
          for (const [v, w, l] of [[0, 0.5, L], [0.42, 0.22, L * 0.7], [-0.4, 0.16, L * 0.45]]) sliver(k.m('copper_strand'), Array.from({ length: 12 }, (_, i) => [-L / 2 + l * i / 11, v + 0.1 * noise(i * 0.7 + v * 9)]), w, 0.012, -0.004);
          for (let i = 0; i < 6; i++) brick(k.m('pcb_fr4_bare'), -L / 2 + 0.9 + i * L / 8, 0.02, 0.24, 0.55, 0, 0.02, 12); // gaps where the lines are gone
        });
      }));
      if (has('shorted_capacitor') && side === B.short?.side) k.as('short', () => on(k, B.short.x, B.short.y, 0, () => { soot(k, 1.5); k.box('burn_soot', 0.95, 0.5, 0, 0.42, { e: 0.1 }); blob(k.m('solder'), [0.62, 0.1, 0.1], [0.24, 0.2, 0.18], 4, 0.3, 10); }));
    }, slot === 'board' ? home.slot : `${slot}_parts`);
    for (const c of f.chips.filter((v) => v.slot)) unit({ slot: c.slot }, (k) => {
      const memory = c.slot === 'storage' ? spare.storage : c.slot === 'ram' ? spare.ram : null;
      on(k, c.x, c.y, c.a ?? 0, () => k.in([0, 0, c.lift ?? 0], {}, () => bga(k, { ...c, print: memory?.print ?? c.print, damage: damageFor(c.slot, has) })));
    }, `chip_${c.slot}${c.nr ?? ''}`);
    for (const c of f.cans ?? []) unit(c.slot ? { slot: c.slot } : home, (k) => { on(k, c.x, c.y, 0, () => can(k, c)); if (c.tape) k.as('tape', () => on(k, c.x, c.y, 0, () => { for (const [x, y, w, h, m = 'coil_label', up = 0.05] of [c.tape, c.pad].filter(Boolean)) k.box(m, w, h, c.t - 0.01, c.t + up, { cx: x, cy: y, e: 0.01, r: 0.4 }); })); if (c.films) k.as('films', () => on(k, 0, 0, 0, () => { for (const [i, [m, o, t = 0.05]] of c.films.entries()) k.m(m).slab(roundPoly(down ? o.map(([x, ...q]) => [-x, ...q]).reverse() : o, 0.8, 5), c.t - 0.01, c.t + t + i * 0.02, 0.01, { seg: 1 }); })); }, c.slot ? c.slot + (c.nr ?? '') : `${side}_can_${c.id}`); // nr: a second lid that comes off with the first
  };
  const stack = B.stack, rings = (k, { z: [z0, z1] }, holes) => k.as('rings', () => { for (const h of holes) for (const z of [z0, z1 - 0.05]) k.m('contact_gold').slab(move(circle(h.r + 0.55, 28), h.x, h.y), z, z + 0.05, 0.015, { seg: 1, holes: [move(circle(h.r + 0.02, 28), h.x, h.y)] }); });
  unit({ slot }, (k) => {
    k.as('pcb', () => pcb(k, B.z[0], B.z[1], `${P.boardMaterial}_front`, B.faces.inner ? `${P.boardMaterial}_inner` : B.edge));
    rings(k, B, B.holes.filter((h) => !h.low));
    if (has('dead_board') && B.short) k.as('scorch', () => k.in([B.short.x + 3, B.short.y + 2, B.z[0] + 0.01], {}, () => soot(k, 4.2)));
  }, slot === 'board' ? slot : `${slot}_board`);
  face('front', B.z[0], { slot });
  if (slot !== 'board') { if (B.faces.inner) face('inner', B.z[1], { slot }); return; }
  face('inner', B.z[1], { slot });
  if (stack) {
    unit({ slot: 'radio_board' }, (k) => {
      k.as('pcb', () => pcb(k, stack.z[0], stack.z[1], `${P.boardMaterial}_radio`, `${P.boardMaterial}_under`, data.lower));
      if (B.holes.some((h) => h.low)) rings(k, stack, B.holes.filter((h) => h.low));
      k.as('wall', () => k.m('pcb_black').slab(offset(data.ring, -0.25), stack.z[0], B.z[1], 0.02, { seg: 1, holes: [inset(stack.ring ?? B.outline, 1.45)] })); // frame that joins the two boards
    });
    face('radio', stack.z[0], { slot: 'radio_board' }); if (data.faces.under) face('under', stack.z[1], { slot: 'radio_board' }); // under: the screen side
  }
  if (P.sides.sim) unit({ slot: 'sim_reader' }, (k) => { // own: a part of its own on a foot, held by screws, instead of soldered to the board
    const { x, y, w, h, own, a = 0, low, cards = 1, z: at0 } = P.inside.simReader, z = at0 ?? (low ? B.z[1] : B.z[0]), tray = (P.sides.sim.z + P.sides.sim.lift) * (P.opens === 'back' ? -1 : 1), t = low ? z - tray + 0.55 : tray + 0.55 - z; // low: under the board; a: turned; cards: a second row of contacts; z: under another board than the main one
    if (own) k.as('foot', () => { const low = P.inside.z.plate[1]; k.box('port_insert', w - 0.6, h - 0.6, low + 0.02, z + 0.02, { cx: x, cy: y, e: 0.08, r: 0.4 }); for (const s of P.inside.screws.filter((v) => v.part === 'sim_reader')) { const u = Math.max(x - w / 2 + 1, Math.min(x + w / 2 - 1, s.x)), v = Math.max(y - h / 2 + 1, Math.min(y + h / 2 - 1, s.y)); k.box('stiffener_steel', Math.abs(s.x - u) + 2, Math.abs(s.y - v) + 2, s.z - 0.25, s.z - 0.02, { cx: (s.x + u) / 2, cy: (s.y + v) / 2, e: 0.03, r: 0.8, n: 4 }); } });
    k.in([x, y, z], low ? { ry: 180, rz: a } : { rz: a }, () => {
      k.as('base', () => { k.box('port_insert', w - 0.4, h - 0.4, 0, 0.28, { e: 0.04 }); for (const c of cards > 1 ? [-5.6, 5.4] : [0]) for (let i = 0; i < 3; i++) for (const s of [1, -1]) k.in([c + s * 2.6 + 1, (i - 1) * 2.54, 0.24], {}, () => finger(k, s > 0 ? 0 : 180, { h: 0.2, L: 2, w: 0.7 })); });
      k.as('cage', () => {
        const m = k.m('stiffener_steel'), o = roundRect(w, h, 0.3, 2);
        k.m('stiffener_steel').slab(o, t - 0.02, t + 0.12, 0.03, { seg: 1, holes: [move(roundRect(w * 0.42, 1.6, 0.6, 4), 1, h * 0.28), move(roundRect(w * 0.42, 1.6, 0.6, 4), 1, -h * 0.28)] });
        for (const s of [1, -1]) k.box('stiffener_steel', w, 0.15, 0, t, { cy: s * (h / 2 - 0.08), e: 0.03 }); k.box('stiffener_steel', 0.15, h, 0, t, { cx: w / 2 - 0.08, e: 0.03 });
        for (const u of [-0.4, 0, 0.4]) for (const s of [1, -1]) brick(k.m('solder'), u * w, s * (h / 2 + 0.12), 1.4, 0.34, 0, 0.2);
      });
      if (P.inside.simReader.film) k.as('film', () => k.box('tape_yellow', w * 0.62, h - 0.6, t + 0.11, t + 0.15, { cx: w * 0.17, e: 0.01, r: 0.4 }));
      k.as('lever', () => k.box('stiffener_steel', 0.9, h - 2, 0.3, 0.7, { cx: w / 2 - 1, e: 0.05, r: 0.3 }));
    });
  });
}
// Outline pulled inwards by d with fresh corners (offset() alone would fold the small ones over)
function inset(pts, d) {
  const n = pts.length, edge = (i) => { const a = pts[i % n], b = pts[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return { p: [a[0] - u[1] * d, a[1] + u[0] * d], u }; };
  return roundPoly(pts.map((_, i) => { const a = edge(i + n - 1), b = edge(i), c = a.u[0] * b.u[1] - a.u[1] * b.u[0], t = ((b.p[0] - a.p[0]) * b.u[1] - (b.p[1] - a.p[1]) * b.u[0]) / c; return [a.p[0] + a.u[0] * t, a.p[1] + a.u[1] * t]; }), 0.4, 3);
}
const damageFor = (slot, has) => ({ ram: has('bad_ram') && 'cracked', storage: has('bad_storage') && 'chipped', power_chip: has('burnt_power_chip') && 'burnt', charge_chip: has('burnt_charge_chip') && 'burnt' })[slot] || undefined;

/** Splits in the glass, as their own parts that go along with the pane. */
export function glassCracks(P, faults) {
  const { w: W, h: H, d: D } = P.size, g = P.frame.seat + 1.2, w = W - 2 * g, h = H - 2 * g, r = P.corner.r - 0.5, pane = P.back.pane, out = [];
  if (faults.has('cracked_screen')) out.push(...at({ slot: 'screen' }, [impact(new Mesh(), W * 0.27, -H * 0.31, w, h, r, 21).part('cover_glass_crack', 'glass_crack', { position: [0, 0, D / 2] })]));
  if (faults.has('cracked_back') && !P.back.solid) out.push(...at({ slot: 'back_glass' }, [(pane ? impact(new Mesh(), W * 0.24, -pane.h * 0.3, pane.w - 2, pane.h - 2, pane.r - 1, 33) : impact(new Mesh(), W * 0.24, -H * 0.28, w, h, r, 33)).part('back_glass_crack', 'glass_crack', { position: [0, pane?.y ?? 0, -D / 2], rotation: FACE.back })]));
  if (faults.has('cracked_lens')) { const l = P.camera.lenses[0], R = l.r - 1.2; out.push(...at({ slot: pane || P.back.solid ? 'case' : 'back_glass' }, [impact(new Mesh(), R * 0.35, -R * 0.3, 2 * R, 2 * R, R, 5).part('lens_crack', 'glass_crack', { position: [-l.x, P.camera.y + (l.y ?? 0), -D / 2 - P.camera.high - (l.rise ?? 0) - 0.72], rotation: FACE.back })])); }
  return out;
}
