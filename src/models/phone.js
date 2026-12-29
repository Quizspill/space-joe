// Mango Pulse 15: outside of a modern flagship-style phone, built entirely from code. Format: src/CONTRACT.md.
// All sizes in millimetres. Model space: +Y = top of the phone, +Z = screen side, +X = right side seen from the front.
import { UV_TILE_MM, Mesh, Path, roundRect, circle, polar, offset, move } from './geometry.js';

const W = 71.5, H = 147, D = 7.8;      // body without the camera plateau
const CORNER_R = 10.5, CORNER_SEG = 40, CORNER_RAMP = 0.35;
const FLAT = 2.85, LIP = 3.35;         // half height of the flat side wall, and of the frame's lip beside the glass
const WALL = 2.5;                      // frame wall thickness
const SEAT = 0.77;                     // glass panels sit this far in from the frame's outer face
const SHELF = 2.7;                     // height of the ledge the glass and display rest on
const GLASS = SEAT + 0.03, GLASS_IN = 3.1;
const HOLE_E = 0.09;                   // rounded edge of every opening in the frame
const PLATEAU_H = 1.7, PLATEAU_Y = 55.25;
const BAND_W = 1.2;

// Single-axis turns only, so the X-then-Y-then-Z order can never be misread. Local +z always points out of the phone.
const FACE_RIGHT = [0, Math.PI / 2, 0], FACE_LEFT = [0, -Math.PI / 2, 0];
const FACE_BOTTOM = [Math.PI / 2, 0, 0], FACE_TOP = [-Math.PI / 2, 0, 0], FACE_BACK = [0, Math.PI, 0];

const body = () => roundRect(W, H, CORNER_R, CORNER_SEG, CORNER_RAMP);
const pill = (w, h, n = 16) => (w > h ? roundRect(w, h, h / 2, n) : roundRect(w, h, w / 2, n));
// 0..1 across the part, v = 0 at the bottom
const unitUV = (w, h, cx = 0, cy = 0) => (x, y) => [(x - cx) / w + 0.5, (y - cy) / h + 0.5];

// ---------- openings in the four sides ----------
// s = mm along the side, counter-clockwise seen from the front, zero at the middle of the side.
const SIDES = [
  { name: 'top', o: [0, H / 2, 0], t: [-1, 0, 0], n: [0, 1, 0], half: W / 2 },
  { name: 'left', o: [-W / 2, 0, 0], t: [0, -1, 0], n: [-1, 0, 0], half: H / 2 },
  { name: 'bottom', o: [0, -H / 2, 0], t: [1, 0, 0], n: [0, -1, 0], half: W / 2 },
  { name: 'right', o: [W / 2, 0, 0], t: [0, 1, 0], n: [1, 0, 0], half: H / 2 },
];
const BANDS = { top: [-19.6], left: [-57, 57], bottom: [-19.6], right: [-57, 57] };

const BUTTONS = [
  { name: 'button_volume_up', side: 'right', y: 39, len: 10.5 },
  { name: 'button_volume_down', side: 'right', y: 26.5, len: 10.5 },
  { name: 'button_power', side: 'right', y: 8, len: 16 },
  { name: 'button_action', side: 'left', y: 37, len: 6.6 },
];
const BUTTON_W = 2.9, BUTTON_R = 1.3, BUTTON_GAP = 0.12;
const SIM = { y: 14, len: 14.8, w: 2.5, gap: 0.06 };
const PORT = { w: 9.04, h: 3.26 };
const SCREW_X = 6.9;
const SPEAKER = { r: 0.62, x: [10.6, 12.5, 14.4, 16.3, 18.2, 20.1] };
const MIC = { r: 0.62, x: [-10.6, -12.5, -14.4, -16.3] };
const TOP_MIC = { r: 0.4, x: [9] };
const MESH_DEPTH = 0.75;

function sideHoles() {
  const holes = { top: [], left: [], bottom: [], right: [] };
  const add = (side, s, outline, depth) => holes[side].push({ outline: move(outline, s, 0), depth }); // depth 0 = right through
  for (const b of BUTTONS) {
    add(b.side, b.side === 'right' ? b.y : -b.y, roundRect(b.len + 2 * BUTTON_GAP, BUTTON_W + 2 * BUTTON_GAP, BUTTON_R + BUTTON_GAP, 16), 1.25);
  }
  add('left', -SIM.y, pill(SIM.len + 2 * SIM.gap, SIM.w + 2 * SIM.gap, 24), 0);
  add('bottom', 0, pill(PORT.w, PORT.h, 28), 0);
  for (const x of [-SCREW_X, SCREW_X]) add('bottom', x, circle(0.92, 40), 1);
  for (const x of [...SPEAKER.x, ...MIC.x]) add('bottom', x, circle(SPEAKER.r, 32), MESH_DEPTH + 0.1);
  for (const x of TOP_MIC.x) add('top', -x, circle(TOP_MIC.r, 32), MESH_DEPTH + 0.1);
  return holes;
}

// ---------- frame and antenna bands ----------
// Cross-section of the frame wall: d = 0 is the outer face. "rim" is everything except the two flat walls.
const rimPath = (top) => {
  const f = top ? 1 : -1, p = top ? new Path(0, FLAT) : new Path(-WALL, -SHELF + 0.1);
  if (top) {
    p.arc('z', -0.5, LIP, 10).line(-SEAT + 0.05, LIP).arc('d', -SEAT, LIP - 0.05, 3)
      .line(-SEAT, SHELF).line(-WALL + 0.1, SHELF).arc('d', -WALL, SHELF - 0.1, 3);
  } else {
    p.arc('z', -WALL + 0.1, f * SHELF, 3).line(-SEAT, f * SHELF).line(-SEAT, f * (LIP - 0.05))
      .arc('z', -SEAT + 0.05, f * LIP, 3).line(-0.5, f * LIP).arc('d', 0, f * FLAT, 10);
  }
  return p;
};
const RIMS = [rimPath(true), rimPath(false)];
const OUTER = new Path(0, -FLAT).line(0, FLAT);
const INNER = new Path(-WALL, SHELF - 0.1).line(-WALL, -SHELF + 0.1);
const SECTION = [OUTER, RIMS[0], INNER, RIMS[1]].flatMap((p) => p.pts.map(({ d, z }) => ({ x: d, y: z })));

const onSide = (side, s) => ({
  x: side.o[0] + side.t[0] * s, y: side.o[1] + side.t[1] * s, nx: side.n[0], ny: side.n[1],
});
const cutFace = (m, side, s, end) => {
  const p = onSide(side, s);
  m.setBasis([p.x, p.y, 0], side.n, [0, 0, 1], side.t.map((v) => -v)).cap(SECTION, [], 0, !end).setBasis();
};

// Straight run of frame wall from s = a to b, with its openings.
function straight(m, side, a, b, holes, s0) {
  for (const p of RIMS) m.loft([onSide(side, a), onSide(side, b)], p, { open: true, s0 });
  const rect = (h) => [[a, -h], [b, -h], [b, h], [a, h]].map(([x, y]) => ({ x, y }));
  m.setBasis(side.o, side.t, [0, 0, 1], side.n);
  m.cap(rect(FLAT), holes.map((h) => offset(h.outline, HOLE_E)), 0, true, (x, y) => [(s0 + x - a) / UV_TILE_MM, (y + FLAT) / UV_TILE_MM]);
  for (const h of holes) m.pocket(h.outline, HOLE_E, h.depth || WALL, !!h.depth);
  m.cap(rect(SHELF - 0.1), holes.filter((h) => !h.depth).map((h) => h.outline), -WALL, false).setBasis();
}

function buildFrame() {
  const outline = body(), k = CORNER_SEG + 1, holes = sideHoles(), m = new Mesh(), parts = [];
  let s0 = 0;
  // Around the phone: corner, side, corner, side... Each antenna band cuts the metal right through, like the real thing.
  SIDES.forEach((side, i) => {
    const corner = outline.slice(i * k, (i + 1) * k);
    for (const p of [OUTER, RIMS[0], INNER, RIMS[1]]) m.loft(corner, p, { open: true, s0 });
    for (let j = 1; j < corner.length; j++) s0 += Math.hypot(corner[j].x - corner[j - 1].x, corner[j].y - corner[j - 1].y);
    const last = corner.at(-1), end = (last.x - side.o[0]) * side.t[0] + (last.y - side.o[1]) * side.t[1];
    let a = end;
    const run = (b) => {
      straight(m, side, a, b, holes[side.name].filter((h) => h.outline[0].x > a && h.outline[0].x < b), s0);
      s0 += b - a;
    };
    BANDS[side.name].forEach((s, j) => {
      run(s - BAND_W / 2); cutFace(m, side, s - BAND_W / 2, true);
      const band = new Mesh();
      straight(band, side, s - BAND_W / 2, s + BAND_W / 2, [], 0);
      cutFace(band, side, s - BAND_W / 2, false); cutFace(band, side, s + BAND_W / 2, true);
      const c = onSide(side, s);
      parts.push(band.part(`antenna_band_${side.name}${BANDS[side.name].length > 1 ? (j ^ (side.name === 'left') ? '_upper' : '_lower') : ''}`,
        'antenna_band', { origin: [c.x, c.y, 0] }));
      a = s + BAND_W / 2; s0 += BAND_W; cutFace(m, side, a, false);
    });
    run(-end);
  });
  return [m.part('frame', 'alu_frame'), ...parts];
}

// ---------- front ----------
// Edge of the front glass: follows the frame, with a shallow notch at the top that leaves room for the earpiece.
function frontOutline() {
  const depth = 0.45, half = 6.6, run = 2.4, o = offset(body(), -GLASS), y0 = H / 2 - GLASS, notch = [], n = 24;
  for (const side of [1, -1]) for (let i = 0; i <= n; i++) {
    const t = side > 0 ? i / n : 1 - i / n;
    const f = depth * t * t * t * (t * (6 * t - 15) + 10);
    const slope = -side * depth * 30 * t * t * (1 - t) * (1 - t) / run, l = Math.hypot(slope, 1);
    notch.push({ x: side * (half - run * t), y: y0 - f, nx: slope / l, ny: 1 / l });
  }
  o.splice(CORNER_SEG + 1, 0, ...notch);
  return o;
}

const ACTIVE = 2.25;                                  // display starts this far in from the frame's outer face
const ACTIVE_W = W - 2 * ACTIVE, ACTIVE_H = H - 2 * ACTIVE;
const CUTOUT = { w: 9, h: 3.5, y: 67.6, lens: 2.65, sensor: -2.1 };
const INK = 3.085, UNDER = 0.005, LAP = 0.03;          // top of the ink; layers below it start UNDER lower and are lapped, so no seam can open

function buildFront() {
  const edge = frontOutline(), active = offset(body(), -ACTIVE), parts = [];
  const uv = unitUV(W - 2 * GLASS, H - 2 * GLASS);

  const glass = new Mesh();
  glass.loft(edge, new Path(-0.05, GLASS_IN).arc('d', 0, GLASS_IN + 0.05, 3).line(0, 3.45).arc('z', -1.1, D / 2, 12), { uv });
  glass.cap(offset(edge, -1.1), [], D / 2, true, uv).cap(offset(edge, -0.05), [], GLASS_IN, false, uv);
  parts.push(glass.part('cover_glass', 'cover_glass', { origin: [0, 0, GLASS_IN] }));

  const cut = move(pill(CUTOUT.w, CUTOUT.h, 24), 0, CUTOUT.y);
  parts.push(new Mesh().slab(active, 2.75, INK - UNDER, 0, { holes: [cut], uv: unitUV(ACTIVE_W, ACTIVE_H) })
    .part('display_panel', 'display_panel', { origin: [0, 0, 2.75] }));
  parts.push(new Mesh().slab(offset(edge, -0.06), 2.9, INK, 0, { holes: [offset(active, -LAP)], uv })
    .part('display_border', 'display_border', { origin: [0, 0, 2.9] }));
  // black adhesive gasket on the frame's ledge: seals the glass and darkens the gap around it
  parts.push(new Mesh().slab(offset(body(), -SEAT - 0.01), SHELF, 2.89, 0, { holes: [offset(body(), -2.2)], uv })
    .part('display_gasket', 'display_border', { origin: [0, 0, SHELF] }));

  // front camera island: black plate with an opening for the camera and one for the sensors
  const o = [0, CUTOUT.y, INK];
  const lensHole = move(circle(1.28, 64), CUTOUT.lens, 0), sensorHole = move(pill(3.4, 1.5), CUTOUT.sensor, 0);
  parts.push(new Mesh().slab(offset(pill(CUTOUT.w, CUTOUT.h, 24), LAP), -0.3, 0, 0, { holes: [lensHole, sensorHole].map((h) => offset(h, -LAP)), uv: unitUV(CUTOUT.w + 2 * LAP, CUTOUT.h + 2 * LAP) })
    .part('front_camera_plate', 'display_border', { position: o }));
  parts.push(new Mesh().slab(pill(3.4, 1.5), -0.3, -UNDER, 0, { uv: unitUV(3.4, 1.5) })
    .part('front_sensor_window', 'sensor_window', { position: [CUTOUT.sensor, CUTOUT.y, INK] }));
  const at = { position: [CUTOUT.lens, CUTOUT.y, INK] };
  // camera barrel: a stepped cup, so nothing behind it can be seen
  parts.push(new Mesh().loft(circle(1.28, 64), new Path(0, -1.3).line(0, -UNDER).line(-0.2, -UNDER)
    .line(-0.4, -0.25).line(-0.4, -0.33).line(-0.5, -0.33).line(-0.5, -0.8), { uv: unitUV(2.56, 2.56) })
    .cap(circle(0.78, 64), [], -0.8, true, unitUV(2.56, 2.56)).cap(circle(1.28, 64), [], -1.3, false, unitUV(2.56, 2.56)).part('front_camera_barrel', 'display_border', at));
  parts.push(dome(0.77, -0.8, -0.55, 0.22, 64).part('front_camera_lens', 'lens_glass', at));

  parts.push(new Mesh().slab(pill(9, 0.42, 12), 2.89, 3.2, 0.03)
    .part('earpiece_mesh', 'speaker_mesh', { origin: [0, 0, 3.2], position: [0, H / 2 - SEAT - 0.225, 3.2] }));
  return parts;
}

// Glass disc with a gently domed top: z0 = underside, z1 = top at the rim.
function dome(r, z0, z1, rise, seg) {
  const e = 0.04, m = new Mesh(), uv = unitUV(2 * r, 2 * r);
  m.loft(circle(r, seg), new Path(-e, z0).arc('d', 0, z0 + e, 2).line(0, z1 - e).arc('z', -e, z1, 3)
    .curve((t) => { const q = (1 - t) * (r - e); return [q - r, z1 + rise * (1 - (q / (r - e)) ** 2)]; }, 8), { uv });
  return m.cap(circle(r - e, seg), [], z0, false, uv);
}

// Metal ring. UVs: u = once around, v = 0 (inner) to 1 (outer) over the part you can see, so machining lines run around it.
function ring(r, seg, path, visible, hidden) {
  const from = path.length, to = visible(path).length, around = 2 * r * seg * Math.sin(Math.PI / seg);
  return new Mesh().loft(circle(r, seg), hidden(path), { uv: (x, y, s, v) => [s / around, (to - v) / (to - from)] });
}

// ---------- back ----------
// Back parts are turned to face -Z, so in their own space +x runs left to right as seen from behind.
const LENSES = [
  { name: 'main', x: -20.5, r: 8 }, { name: 'ultrawide', x: -2.5, r: 8 }, { name: 'tele', x: 12.6, r: 6 },
];
const MODULES_X = 23.4, FLASH = { r: 2.6, y: 5 }, SENSOR = { r: 2.1, y: -5.2 }, BACK_MIC = { r: 0.35, y: 0.1 };

function buildBack() {
  const parts = [], panel = offset(body(), -GLASS), pw = W - 2 * GLASS, ph = H - 2 * GLASS;
  const uv = unitUV(pw, ph), t = D / 2 - GLASS_IN; // panel origin = its inner face
  const back = new Mesh().loft(panel, new Path(-0.05, 0).arc('d', 0, 0.05, 3).line(0, 0.35).arc('z', -1.3, t, 12), { uv });
  back.cap(offset(panel, -1.3), [], t, true, uv).cap(offset(panel, -0.05), [], 0, false, uv);
  parts.push(back.part('back_glass', 'glass_back', { position: [0, 0, -GLASS_IN], rotation: FACE_BACK }));

  const top = -D / 2 - PLATEAU_H;
  const place = (x, y) => ({ position: [-x, PLATEAU_Y + y, top], rotation: FACE_BACK }); // origin on the plateau's top face

  const shape = roundRect(61, 24.5, 9.25, 40, CORNER_RAMP), holes = [
    ...LENSES.map((l) => ({ outline: move(circle(l.r + 0.05, 112), l.x, 0), depth: 1.45 })),
    { outline: move(circle(FLASH.r + 0.3, 96), MODULES_X, FLASH.y), depth: 0.8 },
    { outline: move(circle(SENSOR.r + 0.05, 80), MODULES_X, SENSOR.y), depth: 0.8 },
    { outline: move(circle(BACK_MIC.r, 32), MODULES_X, BACK_MIC.y), depth: 0.6 },
  ];
  const topUV = unitUV(61.7, 25.2); // plateau including its base fillet
  const plateau = new Mesh().loft(shape, new Path(0.35, -PLATEAU_H - 0.1).line(0.35, -PLATEAU_H).arc('d', 0, -PLATEAU_H + 0.35, 6)
    .line(0, -0.75).arc('z', -0.75, 0, 12), { uv: topUV });
  plateau.cap(offset(shape, -0.75), holes.map((h) => offset(h.outline, 0.06)), 0, true, topUV).cap(offset(shape, 0.35), [], -PLATEAU_H - 0.1, false, topUV);
  for (const h of holes) plateau.pocket(h.outline, 0.06, h.depth, true, topUV);
  parts.push(plateau.part('camera_plateau', 'camera_plateau_glass', place(0, 0)));

  for (const l of LENSES) {
    const at = place(l.x, 0), R = l.r;
    parts.push(ring(R, 112, new Path(-0.04, -1.42).arc('d', 0, -1.38, 2).line(0, 0), (p) => p.line(0, 0.75).arc('z', -0.32, 1.05, 10)
      .line(-0.6, 1.05).arc('d', -0.95, 0.68, 10).line(-0.95, 0.35).line(-1.25, 0.35), (p) => p.line(-1.25, -1.42).line(-0.04, -1.42))
      .part(`lens_${l.name}_ring`, 'lens_ring', at));
    parts.push(dome(R - 0.97, 0.37, 0.62, 0.16, 112).part(`lens_${l.name}_glass`, 'lens_glass', at));
    // black barrel with light-trap steps, closed at the bottom
    const r = R - 1.27, step = (k) => -r * k;
    const barrel = new Path(0, -1.42).line(0, 0.27).arc('z', -0.05, 0.32, 3).line(step(0.12), 0.32).line(step(0.2), 0.05);
    for (const [k, z] of [[0.2, -0.1], [0.27, -0.1], [0.27, -0.25], [0.34, -0.25], [0.34, -0.4], [0.41, -0.4], [0.41, -1]]) barrel.line(step(k), z);
    parts.push(new Mesh().loft(circle(r, 96), barrel, { uv: unitUV(2 * r, 2 * r) })
      .cap(circle(r * 0.59, 96), [], -1, true, unitUV(2 * r, 2 * r)).cap(circle(r, 96), [], -1.42, false, unitUV(2 * r, 2 * r))
      .part(`lens_${l.name}_barrel`, 'display_border', at));
    parts.push(dome(r * 0.59 - 0.02, -1, -0.75, 0.35, 64).part(`lens_${l.name}_element`, 'lens_glass', at));
  }

  // flash: thin steel trim around a diffuser with moulded concentric ridges
  const flash = place(MODULES_X, FLASH.y), R = FLASH.r;
  parts.push(ring(R + 0.27, 96, new Path(0, -0.78).line(0, 0), (p) => p.arc('z', -0.12, 0.12, 5).arc('d', -0.25, -0.02, 5)
    .line(-0.25, -0.1), (p) => p.line(-0.25, -0.78).line(0, -0.78)).part('flash_ring', 'lens_ring', flash));
  const flashUV = unitUV(2 * R, 2 * R);
  parts.push(new Mesh().loft(circle(R, 72), new Path(-0.04, -0.7).arc('d', 0, -0.66, 2).line(0, -0.1).arc('z', -0.06, -0.04, 3)
    .curve((t) => [-0.06 - t * (R - 0.06), -0.04 - 0.035 * (1 - Math.cos(t * 12 * Math.PI))], 42), { uv: flashUV })
    .cap(circle(R - 0.04, 72), [], -0.7, false, flashUV).part('flash_lens', 'flash_lens', flash));
  parts.push(new Mesh().slab(circle(SENSOR.r, 80), -0.75, -0.02, 0.05, { uv: unitUV(2 * SENSOR.r, 2 * SENSOR.r) })
    .part('rear_sensor_window', 'sensor_window', place(MODULES_X, SENSOR.y)));
  parts.push(new Mesh().slab(circle(BACK_MIC.r - 0.01, 24), -0.58, -0.4, 0.02).part('rear_mic_mesh', 'speaker_mesh', place(MODULES_X, BACK_MIC.y)));
  return parts;
}

// ---------- sides ----------
function buildSides() {
  const parts = [];
  for (const b of BUTTONS) {
    const right = b.side === 'right', o = roundRect(BUTTON_W, b.len, BUTTON_R, 16);
    parts.push(new Mesh().loft(o, new Path(-0.05, -1.2).arc('d', 0, -1.15, 2).line(0, 0.12).arc('z', -0.5, 0.42, 10))
      .cap(offset(o, -0.5), [], 0.42).cap(offset(o, -0.05), [], -1.2, false)
      .part(b.name, 'steel_polished', { position: [right ? W / 2 : -W / 2, b.y, 0], rotation: right ? FACE_RIGHT : FACE_LEFT }));
  }

  // SIM tray: outer face with its eject hole, and the real drawer behind it with the opening for the card
  const eject = move(circle(0.45, 40), 0, -5.7), face = pill(SIM.w, SIM.len, 24), tray = new Mesh();
  tray.loft(face, new Path(-0.05, -2.3).arc('d', 0, -2.25, 2).line(0, -0.1).arc('z', -0.1, 0, 5));
  tray.cap(offset(face, -0.1), [offset(eject, 0.06)], 0).cap(offset(face, -0.05), [], -2.3, false).pocket(eject, 0.06, 2.1);
  tray.setBasis([0, 0, -11], [0, 1, 0], [0, 0, 1], [1, 0, 0])
    .slab(roundRect(13.4, 17.6, 0.8, 8), -0.4, 0.4, 0.06, { holes: [move(roundRect(9, 12.5, 0.7, 8), 0, -1.2)] }).setBasis();
  parts.push(tray.part('sim_tray', 'sim_tray', { position: [-W / 2, SIM.y, 0], rotation: FACE_LEFT }));

  // charging port: metal shell, plastic tongue, 24 contacts
  const at = (x) => ({ position: [x, -H / 2, 0], rotation: FACE_BOTTOM });
  const shell = pill(PORT.w - 0.04, PORT.h - 0.04, 28), t = 0.3;
  parts.push(new Mesh().loft(shell, new Path(0, -6.9).line(0, -0.24).arc('z', -t / 2, -0.12, 5).arc('d', -t, -0.24, 5).line(-t, -6.5))
    .cap(offset(shell, -t), [], -6.5).cap(shell, [], -6.9, false).part('port_shell', 'port_metal', at(0)));
  parts.push(new Mesh().slab(roundRect(6.7, 0.7, 0.2, 8), -6.6, -1, 0.12).slab(roundRect(7.4, 1.5, 0.3, 8), -6.55, -5.1, 0.1)
    .part('port_tongue', 'port_insert', at(0)));
  const contacts = new Mesh();
  for (const f of [1, -1]) for (let i = 0; i < 12; i++) {
    contacts.setBasis([(i - 5.5) * 0.5, f * 0.33, -3.4], [-f, 0, 0], [0, 0, 1], [0, f, 0]).slab(roundRect(0.28, 3.6, 0.06, 2), 0, 0.045, 0.015, { seg: 2 });
  }
  parts.push(contacts.setBasis().part('port_contacts', 'port_metal', at(0)));

  parts.push(buildScrew(0.4).part('screw_bottom_left', 'screw_steel', at(-SCREW_X)));
  parts.push(buildScrew(1.05).part('screw_bottom_right', 'screw_steel', at(SCREW_X)));

  const mesh = (name, { r, x }, pos, y) => {
    const m = new Mesh(), mid = (x[0] + x.at(-1)) / 2;
    for (const c of x) m.slab(move(circle(r - 0.005, 24), c - mid, 0), -MESH_DEPTH - 0.09, -MESH_DEPTH + 0.1, 0.02, { seg: 1 });
    parts.push(m.part(name, 'speaker_mesh', { position: [mid, y, 0], rotation: pos }));
  };
  mesh('speaker_mesh_bottom', SPEAKER, FACE_BOTTOM, -H / 2);
  mesh('mic_mesh_bottom', MIC, FACE_BOTTOM, -H / 2);
  mesh('mic_mesh_top', TOP_MIC, FACE_TOP, H / 2);
  return parts;
}

// Five-lobe (pentalobe) screw, 1.7 mm head, with a real thread. turn = how far this one was tightened.
function buildScrew(turn) {
  const c = 0.27, rl = 0.19, fifth = 2 * Math.PI / 5;
  const lobes = (a) => { const f = ((a + fifth / 2) % fifth + fifth) % fifth - fifth / 2; return c * Math.cos(f) + Math.sqrt(rl * rl - (c * Math.sin(f)) ** 2); };
  // averaging over a few degrees rounds the points between the lobes, as a real cutting tool does
  const radius = (a) => { let s = 0, w = 0; for (let i = -6; i <= 6; i++) { const g = Math.exp(-i * i / 12); s += g * lobes(a - turn + i * 0.025); w += g; } return s / w; };
  const recess = polar(radius, 120), head = circle(0.85, 64), e = 0.02;
  const m = new Mesh().loft(head, new Path(0, -0.95).line(0, -0.42).arc('z', -0.14, -0.26, 6));
  m.cap(offset(head, -0.14), [offset(recess, e)], -0.26).cap(head, [], -0.95, false);
  m.loft(recess, new Path(e, -0.26).arc('d', 0, -0.26 - e, 3).line(0, -0.66)).cap(recess, [], -0.66);

  // threaded shank, a separate closed shape that starts inside the head
  const z0 = -4, z1 = -0.9, pitch = 0.3, n = 16, rows = 60, base = m.p.length / 3;
  const r = (a, z) => {
    const q = z / pitch - a / (2 * Math.PI), saw = 1 - Math.abs(2 * (q - Math.floor(q)) - 1);
    return 0.42 + 0.13 * saw * Math.min(1, (z - z0) / 0.3, (z1 - z) / 0.3) - 0.12 * Math.max(0, 1 - (z - z0) / 0.25);
  };
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= n; i++) {
    const a = i / n * 2 * Math.PI, z = z0 + (z1 - z0) * j / rows, R = r(a, z), h = 0.02, C = Math.cos(a), S = Math.sin(a);
    const rz = (r(a, z + h) - r(a, z - h)) / (2 * h), ra = (r(a + h, z) - r(a - h, z)) / (2 * h) / R, l = Math.hypot(1, rz, ra);
    m.vert(R * C, R * S, z, (C + ra * S) / l, (S - ra * C) / l, -rz / l, [a * 0.5 / UV_TILE_MM, z / UV_TILE_MM]);
    if (i < n && j < rows) { const q = base + j * (n + 1) + i; m.tri(q, q + 1, q + n + 2); m.tri(q, q + n + 2, q + n + 1); }
  }
  return m.cap(circle(r(0, z0), n), [], z0, false).cap(circle(r(0, z1), n), [], z1);
}

export function buildPhone() {
  return { name: 'Mango Pulse 15', parts: [...buildFrame(), ...buildFront(), ...buildBack(), ...buildSides()] };
}
