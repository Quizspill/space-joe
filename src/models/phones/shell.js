// The outside of any phone, built from the numbers in its spec (specs/<id>.js): frame with a real inner wall, front, back, camera housing, sides.
// Format: src/CONTRACT.md, plus `home` on every part: which slot, screw hole or cable of the repair rules it belongs to.
// Millimetres. +Y = top of the phone, +Z = screen side, +X = right side seen from the front. P = spec, q = how finely curves are cut (1 = close up).
import { UV_TILE_MM, Mesh, Path, roundRect, circle, polar, offset, move } from '../geometry.js';
import { roundPoly } from '../components/kit.js';
import { atlasOf, printUV } from './prints.js';

// Single-axis turns only, so the X-then-Y-then-Z order can never be misread. Local +z always points out of the phone.
export const FACE = { right: [0, Math.PI / 2, 0], left: [0, -Math.PI / 2, 0], bottom: [Math.PI / 2, 0, 0], top: [-Math.PI / 2, 0, 0], back: [0, Math.PI, 0] };
const HOLE_E = 0.09;                                // rounded edge of every opening in the frame
const MESH_DEPTH = 0.75;
const UNDER = 0.005, LAP = 0.03;                    // printed layers start UNDER lower and are lapped, so no seam can open
const penShape = ({ w, h }, d = 0) => roundRect(w + 2 * d, h + 2 * d, h * 0.48 + d, 10); // cross-section of the pen in its slot (P.sides.pen)
export const pill = (w, h, n = 16) => roundRect(w, h, Math.min(w, h) / 2, n);
// 0..1 across the part, v = 0 at the bottom
export const unitUV = (w, h, cx = 0, cy = 0) => (x, y) => [(x - cx) / w + 0.5, (y - cy) / h + 0.5];
export const at = (home, parts) => parts.map((p) => ({ ...p, home }));

/** Outline of the glass on the back: the whole back, or a smaller pane let into a metal body (P.back.pane, seen from behind). */
export const paneOf = (P, G = P.frame.seat + 0.03, n = 40) => { const p = P.back.pane; return p ? move(roundRect(p.w, p.h, p.r, n, 0.35), p.x ?? 0, p.y) : offset(roundRect(P.size.w, P.size.h, P.corner.r, n, P.corner.ramp), -G); };
export const backIn = (P) => (P.back.pane ? P.size.d / 2 - P.back.pane.t : P.glassIn); // how deep the inner face of the back glass lies

export function shellTools(P, q = 1) {
  const { w: W, h: H, d: D } = P.size, F = P.frame, G = F.seat + 0.03; // glass panels start this far in from the outer face
  const n = (k, least = 6) => Math.max(least, 2 * Math.round(k * q / 2));
  const body = () => roundRect(W, H, P.corner.r, n(40, 10), P.corner.ramp);
  const sides = [
    { name: 'top', o: [0, H / 2, 0], t: [-1, 0, 0], n: [0, 1, 0] }, { name: 'left', o: [-W / 2, 0, 0], t: [0, -1, 0], n: [-1, 0, 0] },
    { name: 'bottom', o: [0, -H / 2, 0], t: [1, 0, 0], n: [0, -1, 0] }, { name: 'right', o: [W / 2, 0, 0], t: [0, 1, 0], n: [1, 0, 0] },
  ];
  return { W, H, D, F, G, n, body, sides };
}

export function buildShell(P, { q = 1, on = false, faults = new Set() } = {}) {
  const { W, H, D, F, G, n, body, sides } = shellTools(P, q), GLASS_IN = P.glassIn, S = P.sides;
  const round = (r, k) => circle(r, n(k, 8)), slot = (w, h, k = 16) => pill(w, h, n(k, 4));

  // The rounded corner beside the pen (front view: bottom left): its height above the lower edge and its normal at x. A pen close to the corner has a slot and a button that follow this curve.
  const CORNER = body().slice(body().length / 2, body().length * 3 / 4);
  function cornerAt(x) {
    if (x >= CORNER.at(-1).x) return { up: 0, nx: 0, ny: -1 };
    const i = CORNER.findIndex((p) => p.x >= x), [a, b] = [CORNER[i - 1], CORNER[i]], f = (x - a.x) / (b.x - a.x), nx = a.nx + (b.nx - a.nx) * f, ny = a.ny + (b.ny - a.ny) * f, l = Math.hypot(nx, ny);
    return { up: a.y + (b.y - a.y) * f + H / 2, nx: nx / l, ny: ny / l };
  }

  // ---------- openings in the four sides: s = mm along the side, counter-clockwise seen from the front, zero at its middle ----------
  function sideHoles() {
    const holes = { top: [], left: [], bottom: [], right: [] };
    const add = (side, s, outline, depth, z = 0, bore = 0) => holes[side].push({ outline: move(outline, s, z), s, z, depth, bore }); // depth 0 = right through; bore = narrower hole on through the wall
    for (const d of S.dots?.at ?? []) add('left', -d, round(S.dots.r, 40), 0.35, S.dots.z);
    for (const b of S.buttons) add(b.side, b.side === 'right' ? b.y : b.side === 'top' ? -b.x : -b.y, roundRect(b.len + 0.24, b.w + 0.24, b.w * 0.45 + 0.12, n(16, 4)), 1.25, b.z ?? 0);
    if (S.sim) add(S.sim.side, S.sim.side === 'right' ? S.sim.y : S.sim.side === 'left' ? -S.sim.y : S.sim.side === 'top' ? -S.sim.x : S.sim.x, slot(S.sim.len + 0.12, S.sim.w + 0.12, 24), 0, S.sim.z);
    add('bottom', 0, slot(S.port.w, S.port.h, 28), 0, S.port.z ?? 0);
    if (S.pen) add('bottom', S.pen.x, penShape(S.pen, 0.12), 0, S.pen.z);
    if (S.jack) add(S.jack.side ?? 'bottom', S.jack.x, round(S.jack.r ?? 1.85, 48), 0, S.jack.z ?? 0);
    for (const x of S.screws) add('bottom', x, round(0.92, 40), 1, 0, 0.6);
    for (const { side, r, w, x, z = 0 } of S.meshes) for (const c of x) add(side, side === 'top' ? -c : c, w ? slot(w, 2 * r, 24) : round(r, 32), // w = one long slot instead of round holes
      MESH_DEPTH + 0.1, z);
    return holes;
  }

  // ---------- frame and antenna bands ----------
  // Cross-section of the frame wall: d = 0 is the outer face, "rim" is the edge, lip and glass ledge.
  const { flat: FLAT, lip: LIP, inset: IN, seat: SEAT, shelf: SHELF, wall: WALL, floor: FLOOR = SHELF } = F; // floor: how deep the body is hollowed out towards the back
  // A metal back (F.back) has its own rounding there: the rim ends in the plane of the back, where the case back carries on.
  const Z0 = -(F.back?.flat ?? FLAT), rimPath = (top) => {
    const f = top ? 1 : -1, p = top ? new Path(0, FLAT) : new Path(-WALL, -FLOOR);
    if (!top && F.back) return p.line(-F.back.soft, -FLOOR).line(-F.back.soft, -D / 2).arc('d', 0, Z0, n(18, 4));
    if (top) p.arc('z', -IN, LIP, n(10, 3)).line(-SEAT + 0.05, LIP).arc('d', -SEAT, LIP - 0.05, 3).line(-SEAT, SHELF).line(-WALL, SHELF);
    else p.line(-SEAT, f * SHELF).line(-SEAT, f * (LIP - 0.05)).arc('z', -SEAT + 0.05, f * LIP, 3).line(-IN, f * LIP).arc('d', 0, f * FLAT, n(10, 3));
    return p;
  };
  const RIMS = [rimPath(true), rimPath(false)], OUTER = new Path(0, Z0).line(0, FLAT), INNER = new Path(-WALL, SHELF).line(-WALL, -FLOOR);
  const onSide = (side, s) => ({ x: side.o[0] + side.t[0] * s, y: side.o[1] + side.t[1] * s, nx: side.n[0], ny: side.n[1] });

  // Straight run of frame wall from s = a to b, with its openings.
  function straight(m, side, a, b, holes, s0, steps = []) { // steps: extra cuts between a and b, for a run that is bent afterwards
    for (const p of RIMS) m.loft([a, ...steps, b].map((s) => onSide(side, s)), p, { open: true, s0 });
    const rect = (h, low = -h) => [...[a, ...steps, b].map((s) => [s, low]), ...[b, ...steps.toReversed(), a].map((s) => [s, h])].map(([x, y]) => ({ x, y })), uv = (x, y) => [(s0 + x - a) / UV_TILE_MM, (y + FLAT) / UV_TILE_MM];
    m.setBasis(side.o, side.t, [0, 0, 1], side.n);
    m.cap(rect(FLAT, Z0), holes.map((h) => offset(h.outline, HOLE_E)), 0, true, uv);
    const bores = [];
    for (const h of holes) {
      m.pocket(h.outline, HOLE_E, h.depth || WALL, !!h.depth && !h.bore);
      if (!h.depth) bores.push(h.outline);
      else if (h.bore) { // screw seat with the narrower threaded hole behind it
        const c = move(round(h.bore, 32), h.s, h.z);
        m.cap(h.outline, [c], -h.depth).loft(c, new Path(0, -h.depth).line(0, -WALL));
        bores.push(c);
      }
    }
    m.cap(rect(SHELF, -FLOOR), bores, -WALL, false, uv);
    m.setBasis();
  }

  function buildFrame() {
    const outline = body(), k = outline.length / 4, holes = sideHoles(), m = new Mesh(), parts = [];
    let s0 = 0;
    // Around the phone: corner, side, corner, side... Each antenna band cuts the metal right through, like the real thing.
    // Bands are moulded in and never come out, so the buried faces where metal meets band are left out: frame plus bands
    // together form one sealed surface. All of them share one origin, so the seams match exactly.
    sides.forEach((side, i) => {
      let corner = outline.slice(i * k, (i + 1) * k);
      const pen = side.name === 'bottom' && S.pen && S.pen.x - S.pen.w / 2 - 0.7 < corner.at(-1).x ? [-1, 1].map((d) => S.pen.x + d * (S.pen.w / 2 + 0.7)) : null, whole = corner; // the pen's slot reaches into the corner
      if (pen) { const c = cornerAt(pen[0]); corner = [...corner.filter((p) => p.x < pen[0]), { x: pen[0], y: c.up - H / 2, nx: c.nx, ny: c.ny }]; }
      for (const p of [OUTER, ...RIMS, INNER]) m.loft(corner, p, { open: true, s0 });
      for (let j = 1; j < corner.length; j++) s0 += Math.hypot(corner[j].x - corner[j - 1].x, corner[j].y - corner[j - 1].y);
      const last = whole.at(-1), end = (last.x - side.o[0]) * side.t[0] + (last.y - side.o[1]) * side.t[1], bands = S.bands[side.name] ?? [];
      let a = end;
      if (pen) { // a flat run with the slot, bent round the corner
        const flat = new Mesh(), base = m.p.length / 3, stop = Math.max(pen[1], whole.at(-1).x), steps = whole.map((p) => p.x).filter((x) => x > pen[0] + 1e-6 && x < stop - 1e-6);
        straight(flat, side, pen[0], stop, holes.bottom.filter((h) => h.s === S.pen.x), s0, steps);
        for (let j = 0; j < flat.p.length; j += 3) if (flat.p[j] < whole.at(-1).x) {
          const c = cornerAt(flat.p[j]), depth = flat.p[j + 1] + H / 2, [u, v] = [flat.n[j], flat.n[j + 1]];
          flat.p[j] -= c.nx * depth; flat.p[j + 1] = c.up - H / 2 - c.ny * depth; flat.n[j] = -c.ny * u - c.nx * v; flat.n[j + 1] = c.nx * u - c.ny * v;
        }
        for (const q of ['p', 'n', 't']) for (const v of flat[q]) m[q].push(v);
        for (const v of flat.i) m.i.push(v + base);
        a = stop; s0 += stop - pen[0];
      }
      const run = (b) => { straight(m, side, a, b, holes[side.name].filter((h) => h.outline[0].x > a && h.outline[0].x < b), s0); s0 += b - a; };
      bands.forEach((s, j) => {
        const w = S.bandW ?? 1.2;
        run(s - w / 2);
        const band = new Mesh();
        straight(band, side, s - w / 2, s + w / 2, [], 0);
        parts.push(band.part(`antenna_band_${side.name}${bands.length > 1 ? (bands.length > 2 ? `_${j + 1}` : (j ^ (side.name === 'left') ? '_upper' : '_lower')) : ''}`, 'phone_band'));
        a = s + w / 2; s0 += w;
      });
      run(-end);
    });
    return [m.part('frame', F.material), ...parts];
  }

  // ---------- front ----------
  // Edge of the front glass: follows the frame, with a shallow notch at the top that leaves room for the earpiece.
  function frontOutline() {
    const E = P.front.earpiece, o = offset(body(), -G);
    if (E?.kind !== 'edge') return o;
    const depth = 0.45, run = Math.max(2.4, (P.front.curve ?? 0) * 1.2), half = E.w / 2 + run - 0.3, y0 = H / 2 - G, notch = [], N = n(24, 4);
    for (const side of [1, -1]) for (let i = 0; i <= N; i++) {
      const t = side > 0 ? i / N : 1 - i / N, f = depth * t * t * t * (t * (6 * t - 15) + 10);
      const slope = -side * depth * 30 * t * t * (1 - t) * (1 - t) / run, l = Math.hypot(slope, 1);
      notch.push({ x: side * (half - run * t), y: y0 - f, nx: slope / l, ny: 1 / l });
    }
    o.splice(o.length / 4, 0, ...notch);
    return o;
  }

  // Lit area with a notch hanging down from its top edge.
  function notched(outline, { w, h, r }) {
    const y0 = outline[outline.length / 4].y, f = 1.2, N = n(16, 4), half = [], arc = (cx, cy, R, a, b, out) => { for (let i = 0; i <= N; i++) { const t = (a + (b - a) * i / N) * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); half.push({ x: cx + R * c, y: cy + R * s, nx: out * c, ny: out * s }); } };
    arc(w / 2 + f, y0 - f, f, 90, 180, 1); arc(w / 2 - r, y0 - h + r, r, 0, -90, -1);
    return outline.toSpliced(outline.length / 4, 0, ...half, ...half.toReversed().map((p) => ({ ...p, x: -p.x, nx: -p.nx })));
  }

  function buildFront() {
    const { active: A, cut: C, earpiece: E } = P.front, edge = frontOutline(), X = P.front.lcd, home = P.front.home, FACE_M = P.front.faceMaterial ?? 'display_border', active = X ? roundRect(...P.front.lit, 0.3, 2) : C.notch ? notched(offset(body(), -A), C.notch) : offset(body(), -A), parts = [], TOP = D / 2, dome0 = P.front.curve ?? 1.1, gz = TOP - dome0 * 0.41;
    const uv = unitUV(W - 2 * G, H - 2 * G), INK = GLASS_IN - 0.015, SHELF_UP = SHELF, lay = F.shelf + 0.05;
    const glass = new Mesh();
    glass.loft(edge, new Path(-0.05, GLASS_IN).arc('d', 0, GLASS_IN + 0.05, 3).line(0, gz).arc('z', -dome0, TOP, n(12, 4)), { uv });
    const slit = E?.kind === 'slit' ? [move(slot(E.w, E.h, n(24, 6)), E.x ?? 0, E.y)] : []; // ear speaker slit cut through the glass, inside the notch
    const cuts = home ? [...slit, move(round(home.r + 0.06, 96), 0, home.y)] : slit; // a round key sits in the glass
    glass.cap(offset(edge, -dome0), cuts, TOP, true, uv).cap(offset(edge, -0.05), cuts, GLASS_IN, false, uv);
    for (const s of cuts) glass.loft(s, new Path(0, TOP).line(0, GLASS_IN));
    parts.push(glass.part('cover_glass', 'cover_glass', { origin: [0, 0, GLASS_IN] }));

    for (const s of slit) parts.push(new Mesh().slab(offset(move(s, -(E.x ?? 0), -E.y), -0.02), 0, 0.2, 0.03).part('earpiece_mesh', 'speaker_mesh', { position: [E.x ?? 0, E.y, GLASS_IN + 0.1] }));
    const cut = move(slot(C.w, C.h, 24), C.x ?? 0, C.y);
    const panel = new Mesh().slab(active, X ? X.z[1] - 0.3 : lay, X ? X.z[1] : INK - UNDER, 0.004, { holes: C.notch || C.border || X ? [] : [cut], uv: X ? unitUV(...P.front.lit) : unitUV(W - 2 * A, H - 2 * A) })
      .part('display_panel', on ? P.screenMaterial : 'display_off', { origin: [0, 0, X ? X.z[1] - 0.3 : lay] }); // lcd: the picture is a part of its own under the glass, with a little air between them
    if (!X) parts.push(panel);
    parts.push(new Mesh().slab(offset(edge, -0.06), INK - 0.185, INK, 0.004, { holes: [offset(active, X ? 0.7 : -LAP), ...(C.notch || C.border || X ? [cut] : []), ...(home ? [move(round(home.r + 0.02, 96), 0, home.y)] : [])], uv }).part('display_border', FACE_M, { origin: [0, 0, INK - 0.185] }));

    // front camera island: black plate with an opening for the camera and one for the sensors
    const o = [C.x ?? 0, C.y, INK], r = C.r ?? 1.28, lensHole = move(round(r, 64), C.lens ?? 0, 0), sensors = C.sensor === undefined ? [] : [move(slot(3.4, 1.5), C.sensor, 0)];
    parts.push(new Mesh().slab(offset(slot(C.w, C.h, 24), LAP), -0.3, 0, 0.004, { holes: [lensHole, ...sensors].map((h) => offset(h, -LAP)), uv: unitUV(C.w + 2 * LAP, C.h + 2 * LAP) }).part('front_camera_plate', 'display_border', { position: o }));
    if (sensors.length) parts.push(new Mesh().slab(slot(3.4, 1.5), -0.3, -UNDER, 0.004, { uv: unitUV(3.4, 1.5) }).part('front_sensor_window', 'sensor_window', { position: [o[0] + C.sensor, C.y, INK] }));
    const cam = { position: [o[0] + (C.lens ?? 0), C.y, INK] }, k = r / 1.28;
    // camera barrel: a stepped cup, so nothing behind it can be seen
    const barrel = [new Mesh().loft(round(r, 64), new Path(0, -1.3).line(0, -0.31).line(-0.2 * k, -0.31).line(-0.4 * k, -0.4).line(-0.4 * k, -0.5).line(-0.5 * k, -0.5).line(-0.5 * k, -0.8), { uv: unitUV(2 * r, 2 * r) })
      .cap(round(r - 0.5 * k, 64), [], -0.8, true, unitUV(2 * r, 2 * r)).cap(round(r, 64), [], -1.3, false, unitUV(2 * r, 2 * r)).part('front_camera_barrel', 'display_border', cam),
    dome(r * 0.6, -0.8, -0.62, 0.17, 64).part('front_camera_lens', 'lens_glass', cam)];
    const rest = [], key = [];
    if (home) { // round key with a shallow dish and a fine bright rim that reads fingerprints
      const r = home.r - 0.52, pose = { position: [0, home.y, TOP] }, m = new Mesh().loft(round(r, 96), new Path(-0.02, -1.4).line(0, -1.38).line(0, -0.1).curve((v) => [-v * (r - 0.1), -0.1 - 0.3 * Math.sin(v * Math.PI / 2)], n(14, 4))).cap(round(0.1, 96), [], -0.4).cap(round(r - 0.02, 96), [], -1.4, false);
      key.push(m.part('home_key', FACE_M, pose), ring(home.r - 0.02, 96, new Path(0, -1.2).line(0, -0.1), (p) => p.arc('z', -0.05, -0.05, 3).line(-0.43, -0.05).arc('d', -0.48, -0.1, 3), (p) => p.line(-0.48, -1.2).line(0, -1.2)).part('home_ring', 'phone_button', pose));
    }
    if (E?.kind === 'edge') rest.push(new Mesh().slab(slot(E.w, 0.42, 12), 2.89, 3.2, 0.03).part('earpiece_mesh', 'speaker_mesh', { origin: [0, 0, 3.2], position: [0, H / 2 - SEAT - 0.225, SHELF_UP + 0.5] }));
    // black adhesive gasket on the frame's ledge: seals the glass and darkens the gap around it
    const seal = new Mesh().slab(offset(body(), -SEAT - 0.01), SHELF, INK - 0.195, 0.004, { holes: [offset(body(), -WALL + 0.3)], uv }).part('display_gasket', 'phone_adhesive', { origin: [0, 0, SHELF] });
    return [...at({ slot: 'screen' }, parts), ...(X ? at({ slot: 'lcd' }, [panel]) : []), ...at({ slot: 'home_button' }, key), ...at({ slot: 'front_camera' }, barrel), ...at({ slot: 'case' }, rest), ...at({ slot: 'screen_seal' }, [seal])];
  }

  // Glass disc with a gently domed top: z0 = underside, z1 = top at the rim.
  function dome(r, z0, z1, rise, seg) {
    const e = 0.04, m = new Mesh(), uv = unitUV(2 * r, 2 * r);
    m.loft(round(r, seg), new Path(-e, z0).arc('d', 0, z0 + e, 2).line(0, z1 - e).arc('z', -e, z1, 3)
      .curve((t) => { const p = (1 - t) * (r - e); return [p - r, z1 + rise * (1 - (p / (r - e)) ** 2)]; }, n(8, 2)), { uv });
    return m.cap(round(r - e, seg), [], z0, false, uv);
  }
  // Metal ring. UVs: u = once around, v = 0 (inner) to 1 (outer) over the part you can see, so machining lines run around it.
  function ring(r, seg, path, visible, hidden) {
    const from = path.length, to = visible(path).length, N = n(seg, 8), around = 2 * r * N * Math.sin(Math.PI / N);
    return new Mesh().loft(round(r, seg), hidden(path), { uv: (x, y, s, v) => [s / around, (to - v) / (to - from)] });
  }

  // Solid with a cut-in corner: frameArc runs along the phone's edge (profile A), inner is the cut's edge with straight walls, both counter-clockwise.
  // The two flat walls where the cut meets the phone's edge show the profile A.
  function wrapped(frameArc, inner, A, z0, z1, uv, tops = [], lows = []) {
    const m = new Mesh().loft(frameArc, A, { open: true, uv }).loft(inner, new Path(0, z0).line(0, z1), { open: true, uv });
    for (const [p, q, s] of [[frameArc[0], inner.at(-1), 1], [frameArc.at(-1), inner[0], -1]]) {
      const u = [p.nx * s, p.ny * s], far = (q.x - p.x) * u[0] + (q.y - p.y) * u[1], edge = A.pts.map((a) => ({ x: s * a.d, y: a.z })), ends = [{ x: far, y: z0 }, { x: far, y: z1 }];
      m.setBasis([p.x, p.y, 0], [...u, 0], [0, 0, 1], [u[1], -u[0], 0]).cap(s > 0 ? [ends[0], ...edge, ends[1]] : [...ends, ...edge.reverse()], [], 0, true, (a) => uv(p.x + u[0] * a, p.y + u[1] * a)).setBasis();
    }
    const loop = (a) => [...offset(frameArc, a.d), ...inner];
    return m.cap(loop(A.pts.at(-1)), tops, z1, true, uv).cap(loop(A.pts[0]), lows, z0, false, uv);
  }
  // Camera corner that wraps round the phone's edge (P.camera.wrap: right edge x, lower edge y, radius r, seen from behind): its own outline, or the back panel's around it.
  function wrapArcs({ x, y, r }, g, gap) {
    const o = offset(body(), -g), k = o.length / 4, N = n(24, 4), bend = (R, a, b, s) => Array.from({ length: N + 1 }, (_, i) => { const t = (a + (b - a) * i / N) * Math.PI / 180, c = Math.cos(t), v = Math.sin(t); return { x: x - r + R * c, y: y + r + R * v, nx: s * c, ny: s * v }; });
    return gap === undefined ? [[{ x, y: H / 2 - g, nx: 0, ny: 1 }, ...o.slice(k, 2 * k), { x: g - W / 2, y, nx: -1, ny: 0 }], bend(r, -90, 0, 1)]
      : [[{ x: g - W / 2, y: y - gap, nx: -1, ny: 0 }, ...o.slice(2 * k), ...o.slice(0, k), { x: x + gap, y: H / 2 - g, nx: 0, ny: 1 }], bend(r + gap, 0, -90, -1)];
  }

  // ---------- back ----------
  // Back parts are turned to face -Z, so in their own space +x runs left to right as seen from behind.
  function buildBack() {
    const C = P.camera, parts = [], barrels = [], pane = P.back.pane, metal = [], panel = paneOf(P, G, n(40, 10)), pw = pane?.w ?? W - 2 * G, ph = pane?.h ?? H - 2 * G, IN = backIn(P);
    const uv = unitUV(pw, ph, pane?.x ?? 0, pane?.y ?? 0), tile = (x, y) => [x / UV_TILE_MM, y / UV_TILE_MM], t = D / 2 - IN, soft = P.back.curve ?? 1.3; // panel origin = its inner face
    const form = (l, d, seg) => (l.box ? roundRect(l.box[0] + 2 * d, l.box[1] + 2 * d, (l.corner ?? 2.4) + d, n(10, 4)) : round(l.r + d, seg)); // box: [w, h] = square window of a folded zoom lens, corner = its rounding
    const wrap = C.wrap, through = C.lenses.map((l) => ({ l, hole: move(form(l, -1.22, 96), l.x, C.y + (l.y ?? 0)) })), X = C.extras ?? {}, split = P.back.split, holes = pane || split ? [] : [...(wrap ? [] : C.slot ? [move(roundRect(C.w + 0.16, C.h + 0.16, C.r + 0.08, n(40, 6), C.ramp ?? 0.35), C.x ?? 0, C.y)] : through.map((h) => h.hole)), ...[[X.flash, 0.3], [X.mic, 0]].filter(([o]) => o?.flat).map(([o, gap]) => move(round(o.r + gap, 96), o.x, C.y + o.y))]; // flat: sits in the back glass, outside the island
    const bulge = P.back.dome && { x: C.x ?? 0, y: C.y, ...P.back.dome }, inPane = bulge && offset(panel, -soft), reachOf = (u, v) => { // dome: { r, reach, high }: the back swells up all round a round island; reachOf: how far the slope runs in this direction
      let L = Infinity; inPane.forEach((a, i) => { const b = inPane[(i + 1) % inPane.length], ex = b.x - a.x, ey = b.y - a.y, d = u * ey - v * ex; if (Math.abs(d) < 1e-9) return; const l = ((a.x - bulge.x) * ey - (a.y - bulge.y) * ex) / d, k = ((a.x - bulge.x) * v - (a.y - bulge.y) * u) / d; if (l > 0 && k > -1e-6 && k < 1 + 1e-6) L = Math.min(L, l); });
      return Math.min(bulge.reach, L - bulge.r - 0.2);
    }, swell = (x, y) => { const a = x - bulge.x, b = y - bulge.y, d = Math.hypot(a, b), k = d <= bulge.r ? 0 : Math.min(1, (d - bulge.r) / reachOf(a / d, b / d)); return bulge.high * (1 - k * k * (3 - 2 * k)); };
    const hump = P.back.hump, levels = hump ? Array.from({ length: n(16, 5) + 1 }, (_, i) => hump[0] + (hump[1] - hump[0]) * i / n(16, 5)) : []; // hump: [from y, to y, height]: the back slopes up towards the camera
    const bent = hump ? panel.flatMap((p, i) => { const o = panel[(i + 1) % panel.length]; return Math.abs(p.x - o.x) < 1e-6 && Math.abs(p.y - o.y) > hump[1] - hump[0] ? [p, ...(o.y > p.y ? levels : levels.toReversed()).map((y) => ({ ...p, y }))] : [p]; }) : panel;
    const side = new Path(-0.05, 0).arc('d', 0, 0.05, 3).line(0, t * 0.44).arc('z', -soft, t, n(12, 4)), back = wrap ? wrapped(...wrapArcs(wrap, G, 0.07), side, 0, t, uv, holes, holes) : new Mesh().loft(bent, side, { uv }), face = offset(bent, -soft);
    if (!wrap && !hump && !bulge) back.cap(face, holes, t, true, uv);
    if (bulge) { // top of the swelling, its slope in rings, and the flat rest
      const N = n(96, 32), K = n(12, 4), rings = Array.from({ length: K + 1 }, (_, i) => Array.from({ length: N }, (_, j) => { const a = j / N * 2 * Math.PI, u = Math.cos(a), v = Math.sin(a), d = bulge.r + reachOf(u, v) * i / K; return { x: bulge.x + u * d, y: bulge.y + v * d, nx: u, ny: v }; }));
      back.cap(rings[0], holes, t, true, uv).cap(face, [rings[K]], t, true, uv); for (let i = 1; i <= K; i++) back.cap(rings[i], [rings[i - 1]], t, true, uv);
    }
    if (hump) { // above, below, and the slope between them in strips
      back.cap(face.filter((p) => p.y >= hump[1]), holes, t, true, uv).cap(face.filter((p) => p.y <= hump[0]), [], t, true, uv);
      for (let i = 1; i < levels.length; i++) back.cap([[-1, 1], [1, 1], [1, 0], [-1, 0]].map(([s, k]) => face.find((p) => p.y === levels[i - k] && p.x * s > 0)), [], t, true, uv);
    }
    if (!wrap) back.cap(offset(bent, -0.05), holes, 0, false, uv);
    for (const h of holes) back.loft(h, new Path(0, t).line(0, 0), { uv });
    if (hump) for (let j = 0; j < back.p.length; j += 3) {
      const [y0, y1, high] = hump, k = Math.max(0, Math.min(1, (back.p[j + 1] - y0) / (y1 - y0))), w = back.p[j + 2] / t, N = [back.n[j], back.n[j + 1] - w * high * 6 * k * (1 - k) / (y1 - y0) * back.n[j + 2], back.n[j + 2]], l = Math.hypot(...N);
      back.p[j + 2] += w * high * k * k * (3 - 2 * k); N.forEach((v, i) => { back.n[j + i] = v / l; });
    }
    if (bulge) for (let j = 0; j < back.p.length; j += 3) {
      const x = back.p[j], y = back.p[j + 1], w = back.p[j + 2] / t, e = 0.05, z = back.n[j + 2], N = [back.n[j] - w * z * (swell(x + e, y) - swell(x - e, y)) / (2 * e), back.n[j + 1] - w * z * (swell(x, y + e) - swell(x, y - e)) / (2 * e), z], l = Math.hypot(...N);
      back.p[j + 2] += w * swell(x, y); N.forEach((v, i) => { back.n[j + i] = v / l; });
    }
    const cut = (o, y, up) => { const i = o.findIndex((p, j) => (up ? p.y > y && o.at(j - 1).y <= y : p.y < y && o.at(j - 1).y >= y)), l = [...o.slice(i), ...o.slice(0, i)].filter((p) => (up ? p.y > y : p.y < y)); return [{ x: l[0].x, y, nx: Math.sign(l[0].nx), ny: 0 }, ...l, { x: l.at(-1).x, y, nx: Math.sign(l.at(-1).nx), ny: 0 }]; }; // the part of a panel above or below a straight line
    const pieceOf = (o, z0, z1, p, d0, d1) => { // open: the straight cut edge gets its own flat wall
      const m = new Mesh().loft(o, p, { open: true, uv }).cap(offset(o, d1), [], z1, true, uv).cap(offset(o, d0), [], z0, false, uv), end = (q) => p.pts.map((v) => ({ x: Math.abs(q.x) + v.d, y: v.z })), f = Math.sign(o.at(-1).x);
      return m.setBasis([0, o[0].y, 0], [-f, 0, 0], [0, 0, 1], [0, f, 0]).cap([...end(o[0]), ...end(o.at(-1)).reverse().map((v) => ({ x: -v.x, y: v.y }))], [], 0).setBasis();
    };
    const solid = P.back.solid, finger = P.inside.finger; // solid: the whole body with its back is one painted piece, no glass comes off; finger: a round fingerprint reader in a hole of that back
    if (solid) {
      metal.push(new Mesh().slab(offset(body(), -F.back.soft), FLOOR + 0.1 - D / 2, 0, 0.004, { holes: [...through.map((h) => h.hole), ...(X.mic?.flat ? [move(round(X.mic.r, 32), X.mic.x, C.y + X.mic.y)] : []), ...(X.flash?.flat ? [move(round(X.flash.r + 0.3, 96), X.flash.x, C.y + X.flash.y)] : []), ...(finger ? [move(round(finger.r, 96), -finger.x, finger.y)] : []), ...(P.back.dots?.at ?? []).map((x) => move(round(P.back.dots.r, 40), x, P.back.dots.y))], uv }).part('case_back', P.back.material, { position: [0, 0, -D / 2], rotation: FACE.back }));
      if (P.back.trace) { const { d, w, y } = P.back.trace, m = new Mesh(); // aerial line let into the back, following the rounded corners
        for (const s of [1, -1]) { const line = (e) => { const o = offset(body(), -e), i = o.findIndex((p, j) => p.y * s > y && o.at(j - 1).y * s <= y); const c = [...o.slice(i), ...o.slice(0, i)].filter((p) => p.y * s > y), end = (p) => ({ ...p, y: p.y - s * 0.02, nx: 0, ny: -s, end: true }); return [end(c[0]), ...c, end(c.at(-1))]; }; const o = line(d), q = line(d + w).reverse().map((p) => (p.end ? p : { ...p, nx: -p.nx, ny: -p.ny })); m.slab([...o, ...q], -0.1, 0.012, 0.004, { seg: 1 }); }
        parts.push(...at({ slot: 'case' }, [m.part('back_trace', 'phone_band', { position: [0, 0, -D / 2], rotation: FACE.back })])); }
      if (P.back.dots) { const { at: spots, y, r } = P.back.dots, m = new Mesh(); for (const x of spots) m.slab(move(round(r - 0.03, 40), x, y), -0.3, -0.03, 0.06, { seg: 2 }); parts.push(...at({ slot: 'dock' }, [m.part('dock_dots', 'contact_gold', { position: [0, 0, -D / 2], rotation: FACE.back })])); }
      if (finger) { // shallow dish with a fine bright rim
        const r = finger.r - 0.06, m = new Mesh(), pose = { position: [finger.x, finger.y, -D / 2], rotation: FACE.back };
        m.loft(round(r - 0.24, 96), new Path(-0.02, -1.1).line(0, -1.08).line(0, -0.12).curve((v) => [-v * (r - 0.3), -0.12 - 0.42 * Math.sin(v * Math.PI / 2)], n(14, 4))).cap(round(0.06, 96), [], -0.54).cap(round(r - 0.26, 96), [], -1.1, false);
        parts.push(m.part('finger_dish', F.material, pose), ring(r, 96, new Path(0, -1).line(0, -0.1), (p) => p.arc('z', -0.05, -0.05, 3).line(-0.17, -0.05).arc('d', -0.22, -0.1, 3), (p) => p.line(-0.22, -1).line(0, -1)).part('finger_ring', 'phone_button', pose));
      }
    } else if (split) for (const [y, up, name, m] of [[split[0], false, 'back_glass', P.back.material], [split[1], true, 'back_glass_top', 'phone_back_top']]) { // two glass panels, one below and one above a camera bar that runs from edge to edge
      parts.push(pieceOf(cut(panel, y, up), 0, t, side, -0.05, -soft).part(name, m, { position: [0, 0, -IN], rotation: FACE.back }), pieceOf(cut(offset(panel, -0.5), y, up), -0.02, 0.004, new Path(0, -0.02).line(0, 0.004), 0, 0).part(`${name}_ink`, 'sticker_black', { position: [0, 0, -IN], rotation: FACE.back }));
    } else parts.push(back.part('back_glass', P.back.material, { position: [0, 0, -IN], rotation: FACE.back }));
    if (pane) metal.push(new Mesh().slab(offset(body(), -F.back.soft), F.shelf + 0.1 - D / 2, 0, 0.004, { holes: [offset(panel, 0.07), ...through.map((h) => h.hole)], uv: tile }).part('case_back', F.material, { position: [0, 0, -D / 2], rotation: FACE.back })); // the metal around the pane and under the cameras

    const wide = holes.map((h) => offset(h, 0.02));
    if (!solid && !split) parts.push((wrap ? holes.reduce((m, h) => m.loft(offset(h, 0.02), new Path(0, 0.004).line(0, -0.02), { uv: tile }), wrapped(...wrapArcs(wrap, G + 0.5, 0.5), new Path(0, -0.02).line(0, 0.004), -0.02, 0.004, tile, wide, wide)) : new Mesh().slab(offset(panel, -0.5), -0.02, 0.004, 0.004, { holes: wide, uv: tile })).part('back_glass_ink', 'sticker_black', { position: [0, 0, -IN], rotation: FACE.back })); // black print on the inside

    const HI = C.high, top = -D / 2 - HI, edge = C.soft ?? 0.75, place = (x, y, flat) => ({ position: [-x, C.y + y, flat ? -D / 2 : top], rotation: FACE.back }); // origin on the bump's top face
    const onIsland = C.lenses.filter((l) => !l.flat); // flat: the lens stands in the back glass beside the island
    const shape = move(roundRect(C.w, C.h, C.r, n(40, 6), C.ramp ?? 0.35), C.x ?? 0, 0), wells = [
      ...onIsland.map((l) => ({ outline: move(form(l, 0.05, 112), l.x, l.y ?? 0), depth: HI - 0.25, l })),
      ...(X.flash && !X.flash.flat ? [0, ...(X.flash.also ?? [])].map((dy) => ({ outline: move(round(X.flash.r + 0.3, 96), X.flash.x, X.flash.y + dy), depth: 0.8 })) : []),
      ...(X.sensor ? [{ outline: move(round(X.sensor.r + 0.05, 80), X.sensor.x, X.sensor.y), depth: 0.8 }] : []),
      ...(X.mic && !X.mic.flat ? [{ outline: move(round(X.mic.r, 32), X.mic.x, X.mic.y), depth: 0.6 }] : []),
    ], topUV = pane || wrap ? tile : unitUV(C.w + 0.7, C.h + 0.7, C.x ?? 0), foot = C.foot ?? 0.35, own = pane || solid ? metal : C.slot ? [] : parts; // slot: the housing is a part of its own that stays when the back glass comes off; foot: radius of the hollow where the housing rises from the back
    const base = (C.slot ? new Path(0, -HI - t).line(0, -edge) : new Path(foot, -HI - 0.1).line(foot, -HI).arc('d', 0, -HI + foot, n(pane || solid ? 12 : 6, 2)).line(0, -edge)).arc('z', -edge, 0, n(12, 4)), LIP = F.lip - D / 2 - HI + 0.04, LOW = wrap || C.slot ? -HI - t : C.hug ? LIP : -HI - 0.1; // hug: a bar as wide as the phone whose short ends come down over the frame's rounded lip
    const rim = -D / 2 - HI + 0.04, hug = new Path(-G, LOW).line(-G, F.lip + rim).line(-F.inset, F.lip + rim).arc('d', 0, F.flat + rim, n(10, 3)).line(0, -edge).arc('z', -edge, 0, n(12, 4)); // wrapped: the edge lies on the frame's rounded lip, a plug fits inside it
    const over = new Path(-F.inset, LIP).arc('d', 0, F.flat - F.lip + LIP, n(10, 3)).line(0, -edge).arc('z', -edge, 0, n(12, 4));
    const bores = onIsland.map((l) => move(form(l, -1.22, 96), l.x, l.y ?? 0));
    if (C.rim) metal.push(new Mesh().slab(offset(shape, 0.5), -HI - 0.1, -0.12, 0.14, { seg: 3, holes: [offset(shape, -0.03)] }).part('camera_rim', 'phone_button', place(0, 0))); // bright metal ring around the glass
    const mouths = wells.map((h) => offset(h.outline, 0.06)), bump = wrap ? wrapped(...wrapArcs(wrap, 0).map((o) => move(o, 0, -C.y)), hug, LOW, 0, topUV, mouths, bores) : new Mesh().loft(shape, C.hug ? over : base, { uv: topUV });
    if (C.hug) for (let j = 0; j < bump.p.length; j += 3) if (bump.p[j + 2] < LIP) { // only the ends reach down, the long sides stop in the glass
      const s = Math.max(0.04, Math.min(1, (Math.abs(bump.p[j]) - W / 2 + F.inset) / F.inset)), N = [bump.n[j], bump.n[j + 1], bump.n[j + 2] / s], l = Math.hypot(...N);
      bump.p[j + 2] = LIP + (bump.p[j + 2] - LIP) * s; N.forEach((v, i) => { bump.n[j + i] = v / l; });
    }
    if (!wrap && !C.bare) bump.cap(offset(shape, -edge), mouths, 0, true, topUV).cap(offset(shape, C.hug ? -F.inset : C.slot ? 0 : foot), bores, LOW, false, topUV);
    if (!C.bare) wells.forEach((h, i) => {
      bump.pocket(h.outline, 0.06, h.depth, !h.l, topUV);
      if (h.l) bump.cap(h.outline, [bores[i]], -h.depth, true, topUV).loft(bores[i], new Path(0, -h.depth).line(0, LOW), { uv: topUV });
    });
    if (!C.bare) own.push(bump.part('camera_plateau', C.material, place(0, 0))); // bare: no housing, every lens stands in the back glass by itself (high: 0)
    for (const [x, y, w, h, r = h / 2, m = 'phone_bump_glass', up = 0.025, z = -0.02] of (C.pills ?? []).filter((p) => q > 0.2 || p[3] > 2)) own.push(new Mesh().slab(move(Array.isArray(r) ? roundPoly(r, 0.1, 5) : roundRect(w, h, r, n(48, h < 9 ? 4 : 8)), x, y), z, up, up < 0 ? Math.min(0.35, (up - z) * 0.4) : Math.min(0.35, up * 0.8), { seg: up > 0.1 ? (q > 0.2 ? 4 : 2) : 1, holes: onIsland.filter((l) => (q > 0.2 || up > -1) && Math.abs(l.x - x) < w / 2 && Math.abs((l.y ?? 0) - y) < h / 2).map((l) => move(form(l, 0.03, 112), l.x, l.y ?? 0)), uv: tile }).part(C.pills.length > 1 ? `plateau_pill_${C.pills.findIndex((q) => q[0] === x && q[1] === y && q[2] === w) + 1}` : 'plateau_pill', m, place(0, 0))); // black glass windows over the lenses in a metal bar
    if (C.knurl) { const [r, z0, z1, m = 'lens_ring_dark'] = C.knurl, N = q > 0.2 ? 216 : 12; own.push(new Mesh().slab(Array.from({ length: 2 * N }, (_, i) => { const a = i / N * Math.PI, R = r + (i % 2 ? 0.16 : 0); return { x: (C.x ?? 0) + R * Math.cos(a), y: R * Math.sin(a), nx: Math.cos(a), ny: Math.sin(a) }; }), z0, z1, 0.05, { seg: 1, holes: [move(round(r - 0.6, 96), C.x ?? 0, 0)], uv: tile }).part('plateau_knurl', m, place(0, 0))); } // ribbed ring round the island: [radius, from, to, material]
    if (C.mini) { const { x, y, w, h } = C.mini; own.push(new Mesh().slab(roundRect(w, h, 1.6, 8), -0.02, 0.012, 0.01, { seg: 1, uv: unitUV(w, h) }).part('rear_screen', on ? `phone_${P.id}_mini` : 'display_off', place(x, y))); } // second small screen under the glass of the island
    if (C.line) own.push(new Mesh().slab(offset(shape, foot + C.line), -0.02, 0.012, 0.004, { seg: 1, holes: [offset(shape, foot - 0.12)], uv: topUV }).part('plateau_line', 'phone_band', place(0, 0, true))); // antenna gap around the foot of the housing

    for (const l of C.lenses) {
      const rise = l.rise ?? 0, high = l.flat ? 0 : HI, pose = place(l.x, l.y ?? 0, l.flat), K = C.collar ?? 0, R = l.r - K, dz = high + rise - 1.7 + 1.42 + (C.bare || l.flat ? 0.35 : 0); pose.position[2] -= rise; // K: extra width of the flat ring; dz = depth of the ring's foot; rise: a taller lens
      if (l.slim) { // lens under a flush window: only a thin dark edge shows, the barrel sits deeper
        own.push(new Mesh().slab(round(l.r, 112), -0.24, 0.015, 0.012, { seg: 1, holes: [round(R - 1.2, 96)], uv: tile }).part(`lens_${l.name}_ring`, l.ring ?? C.ringMaterial ?? 'lens_ring', pose), new Mesh().slab(round(R - 1.19, 96), -0.2, 0.003, 0.01, { uv: unitUV(2 * R, 2 * R) }).part(`lens_${l.name}_glass`, 'lens_glass', pose));
        pose.position[2] += 0.56;
      }
      if (l.box) { // steel frame, flat glass, a dark shaft and at its foot the slanted mirror that sends the light sideways
        const [w, h] = l.box.map((v) => v - 2.5), o = form(l, 0, 0), low = -high - rise - 1.3, shaft = form(l, -1.27, 0), uv = unitUV(w, h);
        own.push(new Mesh().slab(o, -dz, 0.62, 0.22, { seg: n(8, 2), holes: [form(l, -1.24, 0)], uv: tile }).part(`lens_${l.name}_ring`, l.ring ?? C.ringMaterial ?? 'lens_ring', pose));
        own.push(new Mesh().slab(offset(shaft, 0.01), 0.3, 0.45, 0.04, { seg: 1, uv }).part(`lens_${l.name}_glass`, 'lens_glass', pose));
        barrels.push(new Mesh().loft(shaft, new Path(0, low).line(0, 0.24).arc('z', -0.05, 0.28, 2).line(-0.5, 0.28).line(-0.5, -0.4).line(-0.8, -0.4).line(-0.8, low + 0.2), { uv }).cap(offset(shaft, -0.8), [], low + 0.2, true, uv).cap(shaft, [], low, false, uv).part(`lens_${l.name}_barrel`, 'display_border', pose));
        const a = w / 2 - 0.9, z0 = low + 0.35, z1 = -0.7, L = Math.hypot(2 * a, z1 - z0), c = 2 * a / L, s = (z1 - z0) / L;
        barrels.push(new Mesh().setBasis([0, 0, (z0 + z1) / 2], [c, 0, s], [0, 1, 0], [-s, 0, c]).slab(roundRect(L, h - 1.8, 0.2, 2), -0.1, 0, 0.02, { seg: 1, uv }).setBasis().part(`lens_${l.name}_element`, 'lens_glass', pose));
        continue;
      }
      if (!l.slim) own.push(ring(l.r, 112, new Path(-0.04, -dz).arc('d', 0, -dz + 0.04, 2).line(0, 0), (p) => p.line(0, 0.75).arc('z', -0.32, 1.05, n(10, 3))
        .line(-0.6 - K, 1.05).arc('d', -0.95 - K, 0.68, n(10, 3)).line(-0.95 - K, 0.35).line(-1.25 - K, 0.35), (p) => p.line(-1.25 - K, -dz).line(-0.04, -dz)).part(`lens_${l.name}_ring`, l.ring ?? C.ringMaterial ?? 'lens_ring', pose));
      if (l.dark) { // a sensor behind it, no camera; window: only this [w, h] of the glass is clear, the rest is printed grey
        const pane = round(R - 0.97, 96), uv = unitUV(2 * R, 2 * R), eye = l.window && roundRect(l.window[0], l.window[1], l.window[0] / 2, n(24, 6));
        own.push(new Mesh().slab(pane, 0.3, 0.6, 0.04, { uv, holes: eye ? [eye] : [] }).part(`lens_${l.name}_glass`, eye ? 'foil_slate' : 'sensor_window', pose));
        if (eye) own.push(new Mesh().slab(offset(eye, 0.02), 0.28, 0.57, 0.03, { uv }).part(`lens_${l.name}_window`, 'sensor_window', pose));
        continue;
      }
      if (!l.slim) own.push(dome(R - 0.97, 0.37, 0.62, 0.16, 112).part(`lens_${l.name}_glass`, 'lens_glass', pose));
      if (l.window) { // folded zoom behind a round glass: a square shaft with the slanted mirror at its foot
        const [w, h] = l.window, r = R - 1.27, low = -high - rise - 1.3, mouth = roundRect(w, h, 0.6, n(8, 2)), uv = unitUV(2 * r, 2 * r), a = w / 2 - 0.15, z0 = low + 0.4, z1 = -0.3, L = Math.hypot(2 * a, z1 - z0), c = 2 * a / L, d = (z1 - z0) / L;
        barrels.push(new Mesh().loft(round(r, 96), new Path(0, low).line(0, 0.27).arc('z', -0.05, 0.32, 3), { uv }).cap(offset(round(r, 96), -0.05), [mouth], 0.32, true, uv).loft(mouth, new Path(0, 0.32).line(0, low + 0.2), { uv }).cap(mouth, [], low + 0.2, true, uv).cap(round(r, 96), [], low, false, uv).part(`lens_${l.name}_barrel`, 'display_border', pose));
        barrels.push(new Mesh().setBasis([0, 0, (z0 + z1) / 2], [c, 0, d], [0, 1, 0], [-d, 0, c]).slab(roundRect(L, h - 0.3, 0.2, 2), -0.1, 0, 0.02, { seg: 1, uv }).setBasis().part(`lens_${l.name}_element`, 'lens_glass', pose));
        continue;
      }
      // black barrel with light-trap steps, closed at the bottom: it is the snout of the camera under it
      const r = l.eye ?? R - 1.27; // eye: a small camera under a wide ring, the glass round it is black
      if (l.eye) own.push(new Mesh().slab(round(R - 1.26, 96), 0.2, 0.33, 0.03, { seg: 1, holes: [round(r + 0.03, 96)], uv: unitUV(2 * R, 2 * R) }).part(`lens_${l.name}_mask`, 'display_border', pose));
      const step = (k) => -r * k, barrel = new Path(0, -high - rise - 1.3).line(0, 0.27).arc('z', -0.05, 0.32, 3).line(step(0.12), 0.32).line(step(0.2), 0.05);
      for (const [k, z] of [[0.2, -0.1], [0.27, -0.1], [0.27, -0.25], [0.34, -0.25], [0.34, -0.4], [0.41, -0.4], [0.41, -1]]) barrel.line(step(k), z);
      barrels.push(new Mesh().loft(round(r, 96), barrel, { uv: unitUV(2 * r, 2 * r) })
        .cap(round(r * 0.59, 96), [], -1, true, unitUV(2 * r, 2 * r)).cap(round(r, 96), [], -high - rise - 1.3, false, unitUV(2 * r, 2 * r)).part(`lens_${l.name}_barrel`, 'display_border', pose));
      barrels.push(dome(r * 0.59 - 0.02, -1, -0.75, 0.35, 64).part(`lens_${l.name}_element`, 'lens_glass', pose));
    }
    if (C.strokes && q > 0.2) { const m = new Mesh(); for (const [x, y, w, h] of C.strokes) m.slab(move(roundRect(w, h, 0.04, 2), x, y), (C.strokesZ ?? 0) - 0.01, (C.strokesZ ?? 0) + 0.008, 0.002, { seg: 1, uv: tile }); own.push(m.part('plateau_letters', C.strokesMaterial ?? 'lens_ring_dark', place(0, 0))); } // letters printed straight on the island, stroke by stroke
    if (C.print) { const [x, y, w, h, label, up, z = 0] = C.print, m = new Mesh().slab(roundRect(w, h, 0.2, 2), z - 0.01, z + 0.006, 0.002, { seg: 1, uv: printUV(label, w, h) });
      if (up) for (const q of [m.p, m.n]) for (let j = 0; j < q.length; j += 3) [q[j], q[j + 1]] = [-q[j + 1], q[j]]; // up: the line of print runs upwards
      own.push(Object.assign(m.part('plateau_print', atlasOf(label), place(x, y)), { tint: '#5a5a5a' })); } // dark, so only the letters show on the black glass
    if (X.flash) for (const [i, dy] of [0, ...(X.flash.also ?? [])].entries()) { // also: more lamps above or below the first; thin steel trim around a diffuser with moulded concentric ridges
      const R = X.flash.r, pose = place(X.flash.x, X.flash.y + dy, X.flash.flat), flashUV = unitUV(2 * R, 2 * R), nth = i ? `_${i + 1}` : '';
      own.push(ring(R + 0.27, 96, new Path(0, -0.78).line(0, 0), (p) => p.arc('z', -0.12, 0.12, 5).arc('d', -0.25, -0.02, 5).line(-0.25, -0.1), (p) => p.line(-0.25, -0.78).line(0, -0.78)).part(`flash_ring${nth}`, 'lens_ring', pose));
      own.push(new Mesh().loft(round(R, 72), new Path(-0.04, -0.7).arc('d', 0, -0.66, 2).line(0, -0.1).arc('z', -0.06, -0.04, 3)
        .curve((v) => [-0.06 - v * (R - 0.06), -0.04 - 0.035 * (1 - Math.cos(v * 12 * Math.PI))], n(42, 6)), { uv: flashUV }).cap(round(R - 0.04, 72), [], -0.7, false, flashUV).part(`flash_lens${nth}`, 'flash_lens', pose));
    }
    if (X.sensor) own.push(new Mesh().slab(round(X.sensor.r, 80), -0.75, -0.02, 0.05, { uv: unitUV(2 * X.sensor.r, 2 * X.sensor.r) }).part('rear_sensor_window', 'sensor_window', place(X.sensor.x, X.sensor.y)));
    if (X.mic) own.push(new Mesh().slab(round(X.mic.r - 0.01, 24), -0.58, -0.4, 0.02).part('rear_mic_mesh', 'speaker_mesh', place(X.mic.x, X.mic.y, X.mic.flat)));
    return [...at({ slot: solid ? 'buttons_right' : 'back_glass' }, parts), ...(C.slot ? at({ slot: C.slot }, own) : []), ...at({ slot: 'case' }, metal), ...at({ slot: 'rear_camera' }, barrels)];
  }

  // ---------- sides ----------
  function buildSides() {
    const parts = [];
    for (const b of S.buttons) {
      if (b.kind === 'switch') { // ring switch: a lever in a longer hole, orange showing beside it
        const right = b.side === 'right', pose = { position: [right ? W / 2 : -W / 2, b.y, b.z ?? 0], rotation: right ? FACE.right : FACE.left }, side = (right ? -1 : 1) * b.w * 0.17, lever = move(roundRect(b.w * 0.62, b.len, b.w * 0.24, n(12, 4)), side, 0);
        parts.push(...at({ slot: 'case' }, [new Mesh().slab(roundRect(b.w, b.len, b.w * 0.45, n(16, 4)), -1.2, -1.02, 0.03, { seg: 1 }).part(`${b.name}_floor`, 'switch_orange', pose),
          new Mesh().loft(lever, new Path(-0.05, -1.04).arc('d', 0, -0.99, 2).line(0, 0.2).arc('z', -0.3, 0.5, n(8, 3))).cap(offset(lever, -0.3), [], 0.5).cap(offset(lever, -0.05), [], -1.04, false).part(b.name, S.buttonMaterial, pose)]));
        continue;
      }
      const right = b.side === 'right', up = b.side === 'top', o = up ? roundRect(b.len, b.w, b.w * 0.45, n(16, 4)) : roundRect(b.w, b.len, b.w * 0.45, n(16, 4)), high = b.high ?? 0.42;
      parts.push(...at({ slot: 'case' }, [new Mesh().loft(o, new Path(-0.05, -1.2).arc('d', 0, -1.15, 2).line(0, high - 0.3).arc('z', -0.5, high, n(10, 3)))
        .cap(offset(o, -0.5), [], high).cap(offset(o, -0.05), [], -1.2, false).part(b.name, S.buttonMaterial, up ? { position: [b.x, H / 2, b.z ?? 0], rotation: FACE.top } : { position: [right ? W / 2 : -W / 2, b.y, b.z ?? 0], rotation: right ? FACE.right : FACE.left })]));
    }
    if (S.inlay) { const { y, len, w, z = 0 } = S.inlay; parts.push(...at({ slot: 'case' }, [new Mesh().slab(roundRect(w, len, w / 2, n(24, 6)), -0.1, 0.012, 0.01, { seg: 1 }).part('side_inlay', 'phone_band', { position: [W / 2, y, z], rotation: FACE.right })])); } // smooth strip where a pencil sticks and charges
    if (S.dots) { const { at: spots, r, z } = S.dots, m = new Mesh(); for (const d of spots) m.slab(move(round(r - 0.03, 40), 0, d), -0.3, -0.02, 0.06, { seg: 2 }); parts.push(...at({ slot: 'dock' }, [m.part('dock_dots', 'contact_gold', { position: [-W / 2, 0, z], rotation: FACE.left })])); } // round contacts for a clip-on keyboard
    if (S.sim) { // SIM tray: outer face with its eject hole, and the real drawer behind it with the opening for the card
      const { len, w, side, y, z, lift = 0, deep = 17.6 } = S.sim, up = side === 'top' || side === 'bottom', eject = up ? move(round(0.45, 40), -len / 2 + 1.7, 0) : move(round(0.45, 40), 0, -len / 2 + 1.7), face = up ? roundRect(len, w, w / 2, n(24, 4)) : roundRect(w, len, w / 2, n(24, 4)), tray = new Mesh();
      tray.loft(face, new Path(-0.05, -2.3).arc('d', 0, -2.25, 2).line(0, -0.1).arc('z', -0.1, 0, n(5, 2)));
      tray.cap(offset(face, -0.1), [offset(eject, 0.06)], 0).cap(offset(face, -0.05), [], -2.3, false).pocket(eject, 0.06, 2.1);
      if (q > 0.2) tray.setBasis([up ? 0 : side === 'right' ? -lift : lift, side === 'top' ? -lift : up ? lift : 0, -2.2 - deep / 2], up ? [1, 0, 0] : [0, 1, 0], [0, 0, 1], up ? [0, -1, 0] : [1, 0, 0]).slab(roundRect(13.4, deep, 0.8, 8), -0.4, 0.4, 0.06, { holes: deep > 22 ? [move(roundRect(10.8, 11.2, 0.6, 8), 0, 4.6), move(roundRect(10.8, 8.6, 0.6, 8), 0, -6.4)] : [move(roundRect(9, 12.5, 0.7, 8), 0, 0.8 - (deep - 12.5) / 2)] }).setBasis(); // lift = the drawer sits off-centre, above or below the board; not seen on the far version
      const pose = { left: { position: [-W / 2, y, z], rotation: FACE.left }, right: { position: [W / 2, y, z], rotation: FACE.right }, top: { position: [S.sim.x, H / 2, z], rotation: FACE.top }, bottom: { position: [S.sim.x, -H / 2, z], rotation: FACE.bottom } }[side];
      parts.push(...at({ slot: 'sim_tray' }, [tray.part('sim_tray', 'phone_tray', pose)]));
    }
    if (S.pen) { // the pen in its slot: push button flush with the rim, flat body with a side button, tapered tip
      const { x, z, w, h, len } = S.pen, pose = { position: [x, -H / 2, z], rotation: FACE.bottom }, o = penShape(S.pen), cap = penShape(S.pen, -0.12), nib = round(0.75, 32), stem = round(1.3, 32), body = new Mesh(), tip = new Mesh(), button = new Mesh();
      button.loft(cap, new Path(-0.1, -3.4).line(0, -3.3).line(0, -0.3).arc('z', -0.3, 0, n(8, 2))).cap(offset(cap, -0.3), [], 0).cap(offset(cap, -0.1), [], -3.4, false);
      for (let j = 0; j < button.p.length; j += 3) if (button.p[j + 2] > -1) { // its end follows the corner of the phone
        const c = cornerAt(x + button.p[j]), N = [button.n[j] - c.nx / c.ny * button.n[j + 2], button.n[j + 1], button.n[j + 2]], l = Math.hypot(...N);
        button.p[j + 2] -= c.up; N.forEach((v, i) => { button.n[j + i] = v / l; });
      }
      if (q > 0.2) {
        body.loft(o, new Path(-1.75, 5 - len).line(-1.2, 8 - len).line(-0.5, 12 - len).line(0, 17 - len).line(0, -4.6).arc('z', -0.3, -4.3, 4)).cap(offset(o, -0.3), [], -4.3).cap(offset(o, -1.75), [], 5 - len, false);
        body.loft(stem, new Path(0, -4.4).line(0, -3.3)).cap(stem, [], -3.3).cap(stem, [], -4.4, false);
        tip.loft(nib, new Path(-0.45, -len).line(-0.2, 0.25 - len).line(0, 1 - len).line(0, 5.4 - len)).cap(nib, [], 5.4 - len).cap(offset(nib, -0.45), [], -len, false);
        button.setBasis([0, h / 2 - 0.15, 31 - len], [1, 0, 0], [0, 0, -1], [0, 1, 0]).slab(roundRect(2, 14, 0.9, 10), 0, 0.3, 0.12, { seg: 3 }).setBasis();
        parts.push(...at({ slot: 'stylus' }, [body.part('stylus_body', 'port_insert', pose), tip.part('stylus_tip', 'sticker_black', pose)]));
      }
      parts.push(...at({ slot: 'stylus' }, [button.part('stylus_buttons', S.buttonMaterial, pose)]));
    }
    S.screws.forEach((x, i) => parts.push(...at({ hole: `bottom_${i + 1}` }, [pentalobe(0.4 + i * 0.65, S.screwMm ?? 4).part(`screw_bottom_${i + 1}`, 'screw_steel', { position: [x, -H / 2, 0], rotation: FACE.bottom })])));
    for (const { name, side, r, w, x, z = 0 } of S.meshes) {
      const m = new Mesh(), mid = (x[0] + x.at(-1)) / 2;
      for (const c of q < 0.2 && x.length > 12 ? [] : x) m.slab(move(w ? slot(w - 0.01, 2 * r - 0.01, 24) : round(r - 0.005, 24), c - mid, 0), -MESH_DEPTH - 0.09, -MESH_DEPTH + 0.1, 0.02, { seg: 1 });
      if (q < 0.2 && x.length > 12) m.slab(slot(x.at(-1) - x[0] + 2 * r, 2 * r, 8), -MESH_DEPTH - 0.09, -MESH_DEPTH + 0.1, 0.02, { seg: 1 }); // seen from afar: one strip behind a long row of holes
      parts.push(...at({ slot: 'case' }, [m.part(name, 'speaker_mesh', { position: [mid, side === 'top' ? H / 2 : -H / 2, z], rotation: FACE[side] })]));
    }
    if (S.jack?.len) { // headphone jack: black block with a real bore, a bright lip and two springs in it
      const { x, r = 1.85, z = 0, len, w, h, side = 'bottom' } = S.jack, z1 = -WALL - 0.04, m = new Mesh(), lip = new Mesh(), gold = new Mesh(), pose = { position: [side === 'top' ? -x : x, side === 'top' ? H / 2 : -H / 2, z], rotation: FACE[side] };
      m.slab(roundRect(w, h, 0.6, n(8, 4)), z1 - len, z1, 0.15, { holes: [round(r, 48)] }).slab(round(r + 0.3, 48), z1 - len - 0.3, z1 - len + 0.4, 0.05, { seg: 1 });
      lip.slab(round(r + 0.25, 48), z1 - 0.6, z1 + 0.02, 0.04, { seg: 1, holes: [round(r - 0.1, 48)] });
      for (const f of [-1, 1]) gold.slab(move(roundRect(0.9, 0.7, 0.2, 4), 0, f * (r - 0.15)), z1 - len * (0.55 + 0.15 * f), z1 - len * (0.25 + 0.15 * f), 0.05, { seg: 1 });
      parts.push(...at({ slot: S.jack.slot ?? 'sensor_cover' }, [m.part('jack_body', 'port_insert', pose), lip.part('jack_lip', 'nickel_can', pose), gold.part('jack_springs', 'contact_gold', pose)]));
    }
    return parts;
  }

  // Five-lobe (pentalobe) screw, 1.7 mm head, with a real thread. turn = how far this one was tightened.
  function pentalobe(turn, mm) {
    const c = 0.27, rl = 0.19, fifth = 2 * Math.PI / 5;
    const lobes = (a) => { const f = ((a + fifth / 2) % fifth + fifth) % fifth - fifth / 2; return c * Math.cos(f) + Math.sqrt(rl * rl - (c * Math.sin(f)) ** 2); };
    // averaging over a few degrees rounds the points between the lobes, as a real cutting tool does
    const radius = (a) => { let s = 0, w = 0; for (let i = -6; i <= 6; i++) { const g = Math.exp(-i * i / 12); s += g * lobes(a - turn + i * 0.025); w += g; } return s / w; };
    const recess = polar(radius, n(100, 20)), head = round(0.85, 64), e = 0.02;
    const m = new Mesh().loft(head, new Path(0, -0.95).line(0, -0.42).arc('z', -0.14, -0.26, n(6, 2)));
    m.cap(offset(head, -0.14), [offset(recess, e)], -0.26).cap(head, [], -0.95, false).loft(recess, new Path(e, -0.26).arc('d', 0, -0.26 - e, 3).line(0, -0.66)).cap(recess, [], -0.66);
    return thread(m, -mm, -0.9, 0.42, 0.13, n(16, 6), n(60, 6));
  }
  return [...at({ slot: 'case' }, buildFrame()), ...buildFront(), ...buildBack(), ...buildSides()];
}

// Threaded shank as its own closed shape from z0 up to z1 (z1 lies inside the head).
export function thread(m, z0, z1, core, tooth, N, rows, pitch = 0.3) {
  const base = m.p.length / 3, r = (a, z) => {
    const k = z / pitch - a / (2 * Math.PI), saw = 1 - Math.abs(2 * (k - Math.floor(k)) - 1);
    return core + tooth * saw * Math.max(0, Math.min(1, (z - z0) / 0.3, (z1 - z) / 0.3)) - core * 0.28 * Math.max(0, 1 - (z - z0) / 0.25);
  };
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= N; i++) {
    const a = i / N * 2 * Math.PI, z = z0 + (z1 - z0) * j / rows, R = r(a, z), h = 0.02, C = Math.cos(a), S = Math.sin(a);
    const rz = (r(a, z + h) - r(a, z - h)) / (2 * h), ra = (r(a + h, z) - r(a - h, z)) / (2 * h) / R, l = Math.hypot(1, rz, ra);
    m.vert(R * C, R * S, z, (C + ra * S) / l, (S - ra * C) / l, -rz / l, [a * 0.5 / UV_TILE_MM, z / UV_TILE_MM]);
    if (i < N && j < rows) { const g = base + j * (N + 1) + i; m.tri(g, g + 1, g + N + 2); m.tri(g, g + N + 2, g + N + 1); }
  }
  const end = (z) => Array.from({ length: N }, (_, i) => { const a = i / N * 2 * Math.PI, R = r(a, z); return { x: R * Math.cos(a), y: R * Math.sin(a) }; });
  return m.cap(end(z0), [], z0, false).cap(end(z1), [], z1);
}
