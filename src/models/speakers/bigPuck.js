// MehDay Big Puck (names.companies.mehday.devices.bigPuck): shell and driver, built from code. Format: src/CONTRACT.md.
// Board, battery, microphone and cables come from the boards modeller; the places they meet are in bigPuck.parts.js `mounts`.
import { Mesh, Path, circle, offset, move, roundRect } from '../geometry.js';
import { names } from '../../data/names.js';
import { bluetoothSpeakers } from '../../data/devices/bluetooth-speakers.js';
import {
  FACE_UP, arcPts, atDetail, blob, bump, capStrips, crack, crossScrew, crust, dense, driver, lines, lint, perforatedDisc, plainSteel, planar, poly, section, sheet,
  slabStrips, smooth01, stroke, surface, tube, turn, warp, wob,
} from './kit-b.js';
import { screws, faults as FAULTS } from './bigPuck.parts.js';

// Local frame of every part: x = right, y = away from the player, z = up, z = 0 at the table. Model y = z - 25.5.
const LIFT = 25.5, TAU = Math.PI * 2, SEG = 120, R = 45, U = TAU * R;
const PLATE_TOP = 46, LEDGE = 43.2, WALL_IN = 39.4, SWITCH_Z = 29.2, PORT_Z = 28.8;
const rad = (deg) => deg * Math.PI / 180;
const uAt = (deg) => R * (((rad(deg) % TAU) + TAU) % TAU);
const wrap = (d) => d - U * Math.round(d / U); // shortest way round

// ---------- rubber band ----------
// Outside of the band as [radius, height] along the height v (mm from the inner edge underneath to the top rim).
const GROOVE = { z: 28.9, half: 11, deep: 1.3 };
const side = (z) => R - GROOVE.deep * smooth01(1.25 * (1 - Math.abs(z - GROOVE.z) / GROOVE.half));
const BAND = (() => { // sampled once, then read by length
  const pts = [[37.2, 0]];
  for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI / 2; pts.push([41 + 4 * Math.sin(a), 4 - 4 * Math.cos(a)]); }
  for (let z = 5; z <= 46; z += 0.5) pts.push([side(z), z]);
  for (let i = 1; i <= 6; i++) pts.push([R - 0.3 * (i / 6) ** 2, 46 + 2.5 * i / 6]); // leans in a little at the rim
  const s = [0]; pts.forEach((p, i) => i && s.push(s[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1])));
  const len = s.at(-1), step = len / 1600, at = (v) => { let i = 1; while (i < s.length - 1 && s[i] < v) i++; const q = (v - s[i - 1]) / (s[i] - s[i - 1]); return [0, 1].map((k) => pts[i - 1][k] + (pts[i][k] - pts[i - 1][k]) * q); };
  return { len, step, table: Array.from({ length: 1601 }, (_, i) => at(i * step)) };
})();
function bandAt(v) {
  const i = Math.min(1599, Math.max(0, Math.floor(v / BAND.step))), q = v / BAND.step - i, [a, b] = [BAND.table[i], BAND.table[i + 1]]; // runs on straight past the ends
  return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q];
}
const vAtZ = (z) => { let a = 5, b = BAND.len; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (bandAt(m)[1] < z) a = m; else b = m; } return a; };
const bandThick = (z) => (z > 42 ? 2.3 - 1.35 * smooth01((z - 42) / 1.2) : 2.3);
const caseOut = (z) => Math.min(42.7, side(z) - 2.32);

const BUTTONS = [
  { name: 'volume_down', deg: -90 - 16.8, icon: 'minus' }, { name: 'play', deg: -90, icon: 'play' }, { name: 'volume_up', deg: -90 + 16.8, icon: 'plus' },
  { name: 'power', deg: 90 - 11.5, icon: 'power' }, { name: 'bluetooth', deg: 90 + 11.5, icon: 'pair' },
].map((b) => ({ ...b, u: uAt(b.deg) }));
const LIGHTS = [{ name: 'charge', deg: -90 - 8.3 }, { name: 'bluetooth', deg: -90 + 8.3 }].map((l) => ({ ...l, u: uAt(l.deg) }));
const MIC_DEG = 210, MIC_Z = 14.5;
// The band's loose end: hinge at +TAB.hinge along the side, rounded tip on the other side of the port.
const TAB = { tip: -14.5, hinge: 14, half: 9.4, deep: 1.55, gap: 0.22 };
const tabOutline = (grow) => { // rounded tip, straight sides, small corners at the hinge
  const h = TAB.half + grow, r = h, c = 0.9 + grow, x1 = TAB.hinge + grow, out = [];
  const arc = (cx, cy, q, a0, a1, n) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, C = Math.cos(a), S = Math.sin(a); out.push({ x: cx + q * C, y: cy + q * S, nx: C, ny: S }); } };
  arc(x1 - c, -h + c, c, -Math.PI / 2, 0, 6); arc(x1 - c, h - c, c, 0, Math.PI / 2, 6);
  arc(TAB.tip - grow + r, 0, r, Math.PI / 2, Math.PI * 1.5, 24);
  return out;
};

const ICONS = { // raised lines, 0.55 mm wide
  minus: () => [stroke([[-1.7, 0], [1.7, 0]], 0.6)],
  plus: () => { const a = 1.7, w = 0.3; return [poly([[a, -w], [a, w], [w, w], [w, a], [-w, a], [-w, w], [-a, w], [-a, -w], [-w, -w], [-w, -a], [w, -a], [w, -w]])]; },
  play: () => [poly([[-2, -1.45], [0.25, 0], [-2, 1.45]]), stroke([[1.05, -1.3], [1.05, 1.3]], 0.5), stroke([[2.05, -1.3], [2.05, 1.3]], 0.5)],
  power: () => [stroke(arcPts(1.6, Math.PI / 2 + 0.6, Math.PI * 2.5 - 0.6, 24), 0.5), stroke([[0, 0.5], [0, 2.1]], 0.5)],
  // our own pairing sign: a dot between two pairs of waves
  pair: () => [circle(0.45, 20), ...[1.25, 2.2].flatMap((r) => [stroke(arcPts(r, -0.75, 0.75, 10), 0.45), stroke(arcPts(r, Math.PI - 0.75, Math.PI + 0.75, 10), 0.45)])],
};

// Bends flat (u, v, h) onto the band. s = side of the skin: h = 0 outside, -2.3 inside.
function onBand(faults) {
  return ([u, v, h]) => {
    let [r, z] = bandAt(v);
    const [r0, z0] = bandAt(v - 0.6), [r1, z1] = bandAt(v + 0.6), l = Math.hypot(r1 - r0, z1 - z0), nr = (z1 - z0) / l, nz = -(r1 - r0) / l;
    const k = h > 0 ? h : h * bandThick(z) / 2.3;
    if (faults.botched_repair && z > 45.5) for (const [at, w] of [[uAt(201), 2.6], [uAt(208), 1.8], [uAt(335), 2.2]]) { // rubber chewed by a metal tool
      const g = Math.exp(-((wrap(u - at) / w) ** 2)) * smooth01((z - 45.5) / 2); r += g * (0.7 + 0.4 * wob(u * 1.6, z, 5)); z -= g * 1.1;
    }
    const a = u / R;
    return [(r + nr * k) * Math.cos(a), (r + nr * k) * Math.sin(a), z + nz * k];
  };
}

function buildBand(put, faults, portOpen, shelf) {
  const bend = onBand(faults), m = new Mesh(), portV = vAtZ(PORT_Z), zTab = portV;
  const recess = dense(move(tabOutline(TAB.gap), U / 2, zTab), 1.2); // the flat plan has the port in the middle: u = angle + half a turn
  const shift = (u) => (u + U / 2) % U; // plan position of an angle position
  const vs = lines(0, BAND.len, 2.4, [{ at: 7, half: 4.5, step: 1 }, { at: BAND.len - 2, half: 2, step: 0.6 }]);
  // seam where the band's two ends meet: a narrow groove above and below the tab
  const seamAt = U / 2 + TAB.hinge + TAB.gap, us = lines(0, U, U / SEG, [], [-0.5, -0.25, 0, 0.25, 0.5].map((d) => seamAt + d));
  const lights = LIGHTS.map((l) => dense(move(circle(0.92, 28), shift(l.u), vAtZ(SWITCH_Z)), 1)), micHole = move(circle(0.55, 20), shift(uAt(MIC_DEG)), vAtZ(MIC_Z));
  const through = shelf ? [] : [...lights, micHole], e = 0.12, t = 2.3, port = dense(move(roundRect(12, 8.4, 2.2, 8), U / 2, portV), 1.1);

  // outside with the recess for the tab, inside with the port opening, walls and the recess floor
  sheetWithRecess(m, { us, vs, t, through, recess, port, deep: TAB.deep, e });
  const seam = (p) => { const d = Math.abs(p[0] - seamAt), inTab = Math.abs(p[1] - zTab) < TAB.half + TAB.gap + 0.05; return p[2] > -0.8 && d < 0.3 && !inTab ? [p[0], p[1], p[2] - 0.7 * smooth01((p[1] - 1.5) / 2) * smooth01((BAND.len - 0.6 - p[1]) / 1.5)] : p; };
  warp(m, (p) => bend(unshift(seam(p))));
  // symbols and the nubs that reach through the case to the switches
  for (const b of BUTTONS) {
    const from = m.p.length / 3, sink = faults.worn_buttons && b.name === 'play' ? 0.75 : 0, high = 1.15 - sink;
    bump(m, b.u, vAtZ(SWITCH_Z), 4.7, high);
    if (!shelf) for (const o of ICONS[b.icon]()) m.slab(move(dense(o, 0.6), b.u, vAtZ(SWITCH_Z)), high - 0.4, high + 0.14, 0.09, { seg: 2 });
    warp(m, bend, from); if (shelf) continue;
    const a = b.u / R, C = Math.cos(a), S = Math.sin(a);
    m.setBasis([41 * C, 41 * S, SWITCH_Z], [-S, C, 0], [0, 0, 1], [C, S, 0]);
    turn(m, [[0, -1.85 - sink], [1.5, -1.85 - sink], [1.9, -1.2 - sink], [1.9, 1.2], [0, 1.2]], 32, { e: 0.25, uv: planar });
    m.setBasis();
  }
  put(m, 'rubber_band', 'soft_rubber', { tint: true });

  // the tab itself; portOpen bends it back around its hinge
  const tab = new Mesh(), outline = tabOutline(0), cuts = lines(TAB.tip, TAB.hinge, 1.6);
  slabStrips(tab, outline, -TAB.deep + 0.1, 0.12, 0.35, cuts);
  // plug on the underside that presses into the port opening, and a grip lip near the tip
  slabStrips(tab, roundRect(11.3, 7.7, 2, 8), -3.6, -TAB.deep + 0.3, 0.4, lines(-5.6, 5.6, 1.6));
  slabStrips(tab, move(roundRect(1.5, 9.5, 0.7, 6), TAB.tip + 3, 0), -0.2, 0.95, 0.45, []);
  const openBy = portOpen ? 1.75 : faults.bad_port ? 0.5 : 0;
  warp(tab, ([x, y, h]) => {
    const [X, Y, H] = [x, y, h];
    if (!openBy) return bend([wrapU(X), zTab + Y, H]);
    // the rubber curls over the first 9 mm from the hinge, the rest stays as moulded
    const s = TAB.hinge - X, curl = 9, k = openBy / curl, q = Math.min(s, curl), th = k * q, base = bend([wrapU(TAB.hinge), zTab + Y, 0]);
    const a = TAB.hinge / R + Math.PI / 2, T = [-Math.cos(a), -Math.sin(a)], N = [Math.sin(a), -Math.cos(a)]; // along the tab, and outward
    const rest = Math.max(0, s - curl), bow = 1 / R; // the tab keeps the curve of the band
    const phi = th - q * bow, along = Math.sin(phi / 2) / (phi / 2 || 1) * q * Math.cos(phi / 2), out = Math.sin(phi / 2) / (phi / 2 || 1) * q * Math.sin(phi / 2);
    const phi2 = phi - rest * bow / 2, p = [along + rest * Math.cos(phi2), out + rest * Math.sin(phi2)], end = phi - rest * bow, n = [-Math.sin(end), Math.cos(end)];
    const f = p[0] + n[0] * H, g = p[1] + n[1] * H;
    return [base[0] + T[0] * f + N[0] * g, base[1] + T[1] * f + N[1] * g, base[2]];
  });
  put(tab, 'port_tab', 'soft_rubber', { tint: true, origin: [R * Math.cos(TAB.hinge / R), R * Math.sin(TAB.hinge / R), PORT_Z] });
}
const wrapU = (u) => ((u % U) + U) % U;
const unshift = ([u, v, h]) => [u - U / 2, v, h];

// Like sheet(), plus one recess with a floor and an opening in that floor.
function sheetWithRecess(m, { us, vs, t, through, recess, port, deep, e }) {
  const breaks = us.filter((u) => Math.abs(u - U / 2) > 6.5 && Math.abs(u - U / 2) < 16), rim = dense(recess, 1.2, breaks);
  sheet(m, { us, vs, t, holes: through, e, extraTop: [offset(rim, e)], extraBottom: [offset(port, e)] });
  m.loft(rim, new Path(e, 0).arc('d', 0, -e, 3).line(0, -deep));
  capStrips(m, rim, -deep, true, breaks, [offset(port, e)]);
  m.loft(port, new Path(e, -deep).arc('d', 0, -deep - e, 3).line(0, -t + e).arc('z', e, -t, 3));
}

// ---------- case ----------
const TOP_DEG = [58, 122, 238, 302], BOARD_DEG = [45, 135, 225, 315];
const at = (r, deg) => [r * Math.cos(rad(deg)), r * Math.sin(rad(deg))];

// Screw post: tube with a pilot hole and a rounded top, plus a rib to the wall when `rib` is given.
function post(m, [x, y], r, z0, z1, pilot, rib) {
  const from = m.p.length / 3;
  turn(m, [[0, z0], [r + 0.35, z0], [r, z1 - 0.1], [pilot + 0.25, z1], [pilot, z1 - 0.4], [pilot, z1 - 8], [0, z1 - 8]], 36, { e: 0.25 });
  if (rib) { m.setBasis([0, 0, 0], [rib[0], rib[1], 0], [-rib[1], rib[0], 0], [0, 0, 1]); m.slab(poly([[r - 0.5, -0.7], [rib[2], -0.7], [rib[2], 0.7], [r - 0.5, 0.7]]), z0, z1 - 1.2, 0.2); m.setBasis(); }
  return warp(m, (p) => [p[0] + x, p[1] + y, p[2]], from);
}

function buildCase(put, faults) {
  const m = new Mesh(), RI = 42.6, UI = TAU * RI, uI = (deg) => RI * (((rad(deg) % TAU) + TAU) % TAU), Z0 = 8;
  const us = Array.from({ length: SEG + 1 }, (_, i) => UI * i / SEG), vs = lines(Z0, LEDGE, 3.5);
  const holes = [
    dense(move(roundRect(12.4, 8.8, 2.3, 8), UI / 2, PORT_Z), 1.1),
    ...BUTTONS.map((b) => move(circle(2.4, 36), uI(b.deg + 180), SWITCH_Z)), ...LIGHTS.map((l) => move(circle(0.92, 28), uI(l.deg + 180), SWITCH_Z)),
    move(circle(0.6, 20), uI(MIC_DEG + 180), MIC_Z),
  ];
  const T = 3.2, turned = Math.PI; // the plan starts at the back of the port, so no opening sits on its edge
  sheet(m, { us, vs, t: T, holes, e: 0.12, open: true });
  warp(m, ([u, v, h]) => { const a = u / RI + turned, r = WALL_IN + (caseOut(v) - WALL_IN) * (1 + h / T); return [r * Math.cos(a), r * Math.sin(a), v]; });
  // top edge with the groove for the rubber gasket
  const ring = circle(RI, SEG).map((p) => p), rel = (pts) => { const p = section(pts, { e: 0.2 }); for (const q of p.pts) q.d -= RI; return p; };
  const o = caseOut(LEDGE);
  m.loft(ring, rel([[o, LEDGE], [o - 0.1, LEDGE + 0.12], [41.85, LEDGE + 0.12], [41.85, LEDGE - 1.15], [40.25, LEDGE - 1.15], [40.25, LEDGE + 0.12], [WALL_IN + 0.12, LEDGE + 0.12], [WALL_IN, LEDGE]]));
  // cup below: outside down to the foot, across, and back up the inside from the floor
  m.loft(ring, rel([[36.6, 1.1], [39.6, 1.6], [41.6, 3.2], [caseOut(Z0), 6.2], [caseOut(Z0), Z0]]));
  m.loft(ring, rel([[WALL_IN, Z0], [WALL_IN, 5.6], [38.6, 4.1], [36.6, 3.6]]));
  // cracked: two branches from a chip that broke out of the edge
  const disc = circle(36.6, SEG), split = faults.cracked_shell ? [
    poly([[33.2, -11.6], [34.6, -8.2], [32.9, -5.9], [30.6, -6.6], [29.3, -8.9], [30.9, -11.1]]), crack([[29, -7.3], [27.6, -2], [28.8, 5], [26.4, 12.5], [24, 19.5]], 1, 21), crack([[29.6, -11.4], [27, -15.8], [21.8, -20.5], [12, -28.6]], 0.9, 22),
  ] : [];
  const recessR = 24; // the label's field
  m.cap(disc, split, 3.6, true, planar); m.cap(disc, split, 1.1, false, planar);
  for (const h of split) m.loft(h, new Path(0, 3.6).line(0, 1.1));
  // three raised rings on the underside keep the plastic off the table and hide sink marks
  for (const r of [recessR + 1.5, 31, 35]) turn(m, [[r - 0.45, 1.25], [r - 0.35, 0.75], [r + 0.35, 0.75], [r + 0.45, 1.25]], 120, { closed: true, e: 0.12 });

  for (const d of TOP_DEG) { const [c, s] = at(1, d); post(m, at(34.6, d), 3.2, 3.4, 40.3, 0.95, [c, s, 5.3]); }
  for (const d of BOARD_DEG) { const [c, s] = at(1, d); post(m, at(34, d), 3, 3.4, 26.3, 0.95, [c, s, 5.8]); }
  for (const s of [1, -1]) post(m, [0, 26 * s], 2.9, 3.4, 14.55, 0.95, [0, s, 13.6]);
  // battery bay ribs on the floor
  for (const [x, y, w, h] of [[0, 21.2, 34, 1.2], [0, -21.2, 34, 1.2], [31.2, 0, 1.2, 26], [-31.2, 0, 1.2, 26]]) m.slab(move(dense(roundRect(w, h, 0.45, 4), 40), x, y), 3.5, 8, 0.3);
  // hooks for the bracket's tongues: block on the wall with a slot under its nose
  for (const s of [1, -1]) {
    m.setBasis([s * 36.4, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]);
    m.slab(poly([[-5, 12.6], [5, 12.6], [5, 19.4], [-5, 19.4]]), -1.6, 3.4, 0.3, { holes: [dense(move(roundRect(7.4, 2.4, 0.4, 4), 0, 15.5), 40)] });
  }
  // microphone seat: short collar on the wall
  const [mc, ms] = at(1, MIC_DEG);
  m.setBasis([mc * WALL_IN, ms * WALL_IN, MIC_Z], [ms, -mc, 0], [0, 0, 1], [-mc, -ms, 0]);
  turn(m, [[3.05, -0.6], [4, -0.6], [3.9, 2.2], [3.05, 2.2]], 40, { closed: true, e: 0.2 });
  m.setBasis();
  put(m, 'case_shell', 'matte_abs', { colour: '#26272a' });

  // rubber cord in the groove; worn: squeezed out and torn where it was pinched
  const gasket = new Mesh(), n = 96, bad = faults.worn_seal;
  const spine = Array.from({ length: n + (bad ? 1 : 0) }, (_, i) => {
    const t = i / n, a = bad ? rad(150) + 0.055 + t * (TAU - 0.11) : t * TAU, near = bad ? Math.exp(-((Math.min(t, 1 - t) / 0.035) ** 2)) : 0;
    return [(41.05 + near * (t < 0.5 ? 1.5 : -2.2)) * Math.cos(a), (41.05 + near * (t < 0.5 ? 1.5 : -2.2)) * Math.sin(a), LEDGE - 0.28 + near * (t < 0.5 ? 1.3 : 1.7)];
  });
  tube(gasket, spine, bad ? (t) => 0.78 - 0.22 * Math.exp(-((Math.min(t, 1 - t) / 0.01) ** 2)) : 0.78, { seg: 14, steps: 192, closed: !bad });
  put(gasket, 'gasket', 'rubber_black', { origin: [0, 0, LEDGE] });

  buildLights(put); buildLabel(put);
}

function buildLights(put, out = 0) {
  for (const l of LIGHTS) {
    const a = rad(l.deg), C = Math.cos(a), S = Math.sin(a), w = new Mesh().setBasis([41 * C, 41 * S, SWITCH_Z], [-S, C, 0], [0, 0, 1], [C, S, 0]);
    turn(w, [[0, -1.9], [1.35, -1.9], [1.35, -1.72], [0.86, -1.7], [0.86, 2.6 + out], [0, 2.75 + out]], 32, { e: 0.12, uv: planar });
    put(w.setBasis(), `light_window_${l.name}`, 'light_pipe', { origin: [41 * C, 41 * S, SWITCH_Z] });
  }
}

function buildLabel(put, seg = 96) {
  const label = new Mesh().setBasis([0, 0, 1.1], [1, 0, 0], [0, -1, 0], [0, 0, -1]);
  label.slab(circle(22, seg), -0.02, 0.14, 0.05, { uv: (x, y) => [x / 44 + 0.5, y / 44 + 0.5] });
  put(label.setBasis(), 'base_label', 'label_mehday_bp1', { origin: [0, 0, 1.1] });
}

// ---------- top: driver plate, plugs, mesh ----------
function buildTop(put, faults) {
  const m = new Mesh(), hole = circle(25.35, 120), cups = TOP_DEG.map((d) => move(circle(3.1, 48), ...at(34.6, d)));
  const e = 0.3, edge = section([[41.9, 43.45], [42.3, 43.8], [42.3, 44.75], [42.72, 45.05], [42.72, 45.35], [42.1, PLATE_TOP]], { e: 0.15 });
  for (const p of edge.pts) p.d -= 42.3;
  m.loft(circle(42.3, SEG), edge);
  const cut = [hole, ...cups];
  m.cap(circle(42.1, SEG), cut.map((h) => offset(h, e)), PLATE_TOP, true, planar); m.cap(circle(41.9, SEG), cut.map((h) => offset(h, e)), 43.45, false, planar);
  for (const h of cut) m.loft(h, new Path(e, PLATE_TOP).arc('d', 0, PLATE_TOP - e, 3).line(0, 43.45 + e).arc('z', e, 43.45, 3));
  // raised lip around the driver, cups for the screws, stiffening ribs and the locating ring that drops into the case
  turn(m, [[27.6, PLATE_TOP - 0.2], [28.6, PLATE_TOP - 0.2], [28.4, PLATE_TOP + 0.75], [27.8, PLATE_TOP + 0.75]], 120, { closed: true, e: 0.18 });
  for (const d of TOP_DEG) {
    const from = m.p.length / 3, [x, y] = at(34.6, d);
    turn(m, [[1.35, 40.4], [4.2, 40.4], [4.2, 43.7], [3.1, 43.7], [3.1, 42.4], [1.35, 42.4]], 48, { closed: true, e: 0.2 });
    warp(m, (p) => [p[0] + x, p[1] + y, p[2]], from);
  }
  for (let i = 0; i < 12; i++) { const a = rad(15 + i * 30); m.setBasis([0, 0, 0], [Math.cos(a), Math.sin(a), 0], [-Math.sin(a), Math.cos(a), 0], [0, 0, 1]).slab(poly([[27.5, -0.5], [38.4, -0.5], [38.4, 0.5], [27.5, 0.5]]), 41.6, 43.6, 0.15); }
  m.setBasis(); turn(m, [[38.2, 41.6], [39.1, 41.6], [39.2, 43.6], [38.2, 43.6]], SEG, { closed: true, e: 0.2 });
  if (faults.botched_repair) warp(m, (p) => { // edge gouged by a screwdriver used as a lever
    const r = Math.hypot(p[0], p[1]); if (r < 40.5 || p[2] < 43) return p;
    let g = 0; for (const [d, w] of [[201, 0.045], [208, 0.03], [335, 0.035]]) { let q = Math.atan2(p[1], p[0]) - rad(d); q -= TAU * Math.round(q / TAU); g += Math.exp(-((q / w) ** 2)); }
    const k = 1 - g * 0.028 * smooth01((r - 40.5) / 1.4); return [p[0] * k, p[1] * k, p[2] + g * 0.5 * smooth01((r - 40.5) / 1.4)];
  });
  put(m, 'driver_plate', 'matte_abs', { colour: '#1b1c1e', origin: [0, 0, 43.45] });

  const spk = { torn: faults.torn_surround, rattle: faults.rattling_surround, blown: faults.blown_driver };
  for (const q of driver({ R: 25.3, cone: 20.4, cap: 8, depth: 25, magnet: 16, faults: spk })) {
    put(q.mesh, `driver_${q.name}`, q.material, { origin: [0, 0, 0], shift: [0, 0, PLATE_TOP - 0.4] });
  }
  put(turn(new Mesh(), [[24.7, PLATE_TOP - 0.1], [27.3, PLATE_TOP - 0.1], [27.3, PLATE_TOP + 0.55], [24.9, PLATE_TOP + 0.55]], 120, { closed: true, e: 0.2, uv: planar }), 'driver_ring', 'gasket_paper', { origin: [0, 0, PLATE_TOP] });

  TOP_DEG.forEach((d, i) => {
    if (faults.worn_seal && i === 2) return;
    const plug = new Mesh(), [x, y] = at(34.6, d);
    turn(plug, [[0, 44.1], [2.75, 44.1], [2.95, 44.4], [2.95, 44.8], [3.16, 45], [2.98, 45.25], [3.0, 45.9], [2.7, 46.25], [1.5, 46.25], [1.3, 45.8], [0, 45.75]], 48, { e: 0.14, uv: planar });
    warp(plug, (p) => [p[0] + x, p[1] + y, p[2]]);
    put(plug, `screw_plug_${i + 1}`, 'rubber_black', { origin: [x, y, 44.1] });
  });

  // mesh top: punched disc, rolled rim, six spring tabs with snap dimples
  const g = new Mesh(), top = 51, t = 0.55, RG = 43.5, RP = 39.6, bend = 3.2;
  perforatedDisc(g, { pitch: 2, hole: 1.4, rings: 19, R: RP, N: SEG, t });
  const roll = (rr, z0) => Array.from({ length: 9 }, (_, i) => { const a = (1 - i / 8) * Math.PI / 2; return [RG - bend + rr * Math.cos(a), z0 + rr * Math.sin(a)]; });
  const skirt = section([[RP, 0], ...roll(bend, -bend), [RG, -5.7]].reverse(), { e: 0.05 }), under = section([[RP, -t], ...roll(bend - t, -bend), [RG - t, -5.7]], { e: 0.05 });
  const lip = section([[RG - t, -5.7], [RG - t + 0.1, -5.9], [RG - 0.1, -5.9], [RG, -5.7]], { e: 0.08 });
  for (const p of [skirt, under, lip]) { for (const q of p.pts) q.d -= RP; g.loft(circle(RP, SEG), p); }
  for (let i = 0; i < 6; i++) {
    const a = rad(30 + i * 60), from = g.p.length / 3, us = lines(-3.6, 3.6, 0.9);
    slabStrips(g, roundRect(7.2, 3.4, 0.7, 6), -0.6, 0, 0.12, us); // x along the rim, y up
    warp(g, ([x, y, h]) => { const q = a + x / RG, bump = 0.55 * Math.exp(-((x / 1.6) ** 2 + ((y + 0.6) / 0.6) ** 2)), r = RG - 0.05 + h - bump; return [r * Math.cos(q), r * Math.sin(q), y - 5.9]; }, from);
  }
  if (faults.dented_grille) warp(g, dent);
  put(g, 'grille', 'speaker_grille_steel', { tint: true, origin: [0, 0, 0], shift: [0, 0, top] });
}

const dent = (p) => { const d = (x, y, w) => Math.exp(-((Math.hypot(p[0] - x, p[1] - y) / w) ** 2)); return [p[0], p[1], p[2] - 2.1 * d(17, -15, 9) - 0.9 * d(-22, 10, 6)]; };

// ---------- lighter version: what shows from outside, holes of the mesh in the texture ----------
function buildShelfRest(put, faults) {
  const o = caseOut(8);
  put(turn(new Mesh(), [[0, 1.1], [36.6, 1.1], [39.6, 1.6], [41.6, 3.2], [o, 6.2], [o, 9], [0, 9]], SEG, { uv: planar }), 'case_shell', 'matte_abs', { colour: '#26272a' });
  buildLights(put, 0.1); buildLabel(put, 32);
  const roll = [0, 22.5, 45, 67.5, 90].map((d) => [40.3 + 3.2 * Math.cos(rad(d)), -3.2 + 3.2 * Math.sin(rad(d))]);
  const g = turn(new Mesh(), [[0, -3.5], [42.5, -3.5], [42.5, -5.9], [43.5, -5.9], ...roll, ...[34, 28, 22, 16, 10, 5, 0].map((r) => [r, -1.4])], SEG, { uv: plainSteel });
  turn(g, [[0, -0.6], [39.6, -0.6], ...[39.6, 34, 28, 22, 16, 10, 5, 0].map((r) => [r, 0.01])], SEG, { e: 0.01, uv: planar });
  if (faults.dented_grille) warp(g, dent);
  put(g, 'grille', 'speaker_grille_steel_far', { tint: true, origin: [0, 0, 0], shift: [0, 0, 51] });
  if (faults.worn_buttons) buildGrime(put, faults);
}

// ---------- bracket, screws, dirt ----------
function buildGrime(put, faults) {
  const m = new Mesh(), B = BUTTONS[1];
  for (let i = 0; i < 7; i++) { const a = i * 0.62 + 0.5 * wob(i, 5, 2) + 0.3, q = 5 + 1.1 * Math.abs(wob(i, 2, 3)); blob(m, 1.2 + 0.7 * Math.abs(wob(i, 4, 1)), 0.32, 40 + i, { x: q * Math.cos(a), y: q * Math.sin(a), rough: 0.25, seg: 18, rings: 6 }); }
  const bend = onBand(faults); warp(m, ([x, y, h]) => bend([B.u + x, vAtZ(SWITCH_Z) + y, h]));
  put(m, 'button_grime', 'sticky_grime', { origin: [0, -44, SWITCH_Z] });
}

function buildInside(put, faults) {
  const b = new Mesh(), z0 = 14.6, z1 = 16.2, w = 4.6, a = 33.4, c = 29.6;
  const cross = dense(poly([[a, -w], [a, w], [w + 3, w], [w, w + 3], [w, c], [-w, c], [-w, w + 3], [-w - 3, w], [-a, w], [-a, -w], [-w - 3, -w], [-w, -w - 3], [-w, -c], [w, -c], [w, -w - 3], [w + 3, -w]]), 60);
  const holes = [move(circle(1.35, 32), 0, 26), move(circle(1.35, 32), 0, -26), circle(4.2, 48)];
  b.slab(cross, z0, z1, 0.35, { holes });
  for (const s of [1, -1]) b.slab(move(roundRect(6, 6.6, 0.8, 6), s * 35.4, 0), z0 + 0.1, z1 - 0.2, 0.25); // tongues for the wall hooks
  for (const [x, y, l, h] of [[0, 3.4, 60, 0.9], [0, -3.4, 60, 0.9]]) b.slab(move(roundRect(l, h, 0.4, 4), x, y), z1 - 0.2, z1 + 1.0, 0.2); // stiffening ribs
  put(b, 'battery_bracket', 'matte_abs', { colour: '#1b1c1e', origin: [0, 0, z0] });

  screws.forEach((s, i) => {
    if (faults.missing_screw && s.name === 'screw_top_4') return;
    const [x, y, z] = s.position, rusty = faults.corrosion && /top_2|board_2|board_3/.test(s.name);
    put(crossScrew({ bit: s.drive, len: s.length, head: s.head, shank: s.thread, turn: i * 1.37, stripped: faults.botched_repair && s.name === 'screw_top_1' }),
      s.name, rusty ? 'screw_steel_rusted' : 'screw_black', { origin: [0, 0, 0], shift: [x, -z, y + LIFT] });
  });

  if (faults.port_dirt) put(lint(8.5, 5.6, 4.5, 5), 'port_lint', 'lint', { origin: [0, 0, 0], shift: [42.4, 0, PORT_Z], rotation: [0, Math.PI / 2, 0] });
  if (faults.worn_buttons) buildGrime(put, faults);
  if (faults.corrosion) {
    const m = new Mesh();
    for (const n of ['screw_top_2', 'screw_board_2', 'screw_board_3']) { const { position: [x, y, z] } = screws.find((s) => s.name === n); crust(m, 2.3, 0.55, 60 + m.p.length % 97, [x, -z, y + LIFT]); }
    for (const s of [1, -1]) { m.setBasis([s * 3.4, -23.75, 40.2], [1, 0, 0], [0, 0, 1], [0, -1, 0]); crust(m, 1.6, 0.8, 80 + s); m.setBasis(); }
    put(m, 'corrosion_deposits', 'corroded_contact', { origin: [0, 0, PLATE_TOP] });
  }
  if (faults.botched_repair) { // someone sealed it with a glue gun
    const m = new Mesh();
    tube(m, Array.from({ length: 13 }, (_, i) => { const a = rad(196 + i * 2.6); return [(40.6 + 0.5 * wob(i, 1, 2)) * Math.cos(a), (40.6 + 0.5 * wob(i, 1, 2)) * Math.sin(a), PLATE_TOP + 0.1 + 0.2 * wob(i, 3, 1)]; }), (t, a) => 1.15 * (1 + 0.3 * wob(t * 14, Math.cos(a), 7)), { seg: 16, steps: 80 });
    tube(m, [[-37, -16, 46.4], [-31, -13, 46.8], [-24, -14.5, 47.4], [-17, -11, 48.2]], 0.13, { seg: 6, steps: 30 }); // the string every glue gun leaves
    put(m, 'botched_glue', 'clear_glue', { origin: at(40.6, 212).concat(PLATE_TOP) });
  }
}

/**
 * @param {object} [o]
 * @param {string} [o.colour] id of a colour version in the device sheet; default = the first one
 * @param {string[]} [o.faults] any of the names listed in bigPuck.parts.js
 * @param {boolean} [o.portOpen] rubber tab bent back
 * @param {boolean} [o.far] true = lighter version without insides, for further away than about 0.6 m
 */
export function buildBigPuck({ colour, faults = [], portOpen = false, far = false } = {}) {
  const sheetData = bluetoothSpeakers.find((s) => s.model === 'bigPuck'), version = colour ? sheetData.variants.find((v) => v.id === colour) : sheetData.variants[0];
  if (!version) throw new Error(`bigPuck: no colour "${colour}"`);
  for (const f of faults) if (!FAULTS[f]) throw new Error(`bigPuck: no fault "${f}"`);
  faults = Object.fromEntries(faults.map((f) => [f, true])); // switches for the code above
  const parts = [], put = (mesh, name, material, { tint = false, colour: fixed, origin = [0, 0, 0], shift = origin, rotation = FACE_UP } = {}) => {
    const part = mesh.part(name, material, { origin, position: [shift[0], shift[2] - LIFT, -shift[1]], rotation });
    if (tint || fixed) part.tint = fixed ?? version.hex;
    parts.push(part);
  };
  if (far) atDetail(2.5, () => { buildBand(put, faults, portOpen, true); buildShelfRest(put, faults); });
  else { buildBand(put, faults, portOpen); buildCase(put, faults); buildTop(put, faults); buildInside(put, faults); }
  return { name: names.companies.mehday.devices.bigPuck.name, parts };
}
