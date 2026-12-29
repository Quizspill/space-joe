// Starting kit: cheap multi-bit precision screwdriver, its 14 bits and their case. Data and hold points: screwdriver.parts.js
import { Mesh, circle, roundRect, move, offset } from '../geometry.js';
import { BASIS, at, rounded, lathe, solid, skin, ngon, densify, knurl } from './shapes.js';
import { DRIVER, BIT, BITS, CASE, WEAR_STATES, tipLoss } from './screwdriver.parts.js';

const TAU = 2 * Math.PI, smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const turned = (basis = BASIS.up) => new Mesh().setBasis(...basis);

export function buildDriver() {
  const parts = [];
  // nose: steel collar with a hex socket, a knurled band and two turned grooves
  const nose = turned(), hex = ngon(DRIVER.bitSocket.hexFlats, 6, 0.25, Math.PI / 6), depth = 9.5, face = circle(3.6, 72), e = 0.3;
  nose.loft(face, { pts: rounded([[0, 0], [0.9, 0.9, 0.25], [0.9, 3.4, 0.15], [0.45, 3.4, 0.1], [0.45, 11.4, 0.1], [0.9, 11.4, 0.15], [0.9, 13, 0.2], [0.3, 13.6, 0.2], [0.3, 17]]).map((p) => ({ d: p.x, z: p.y, nd: p.nx, nz: p.ny })) });
  nose.cap(face, [offset(hex, e)], 0, false).cap(offset(face, 0.3), [], 17);
  nose.loft(hex, { pts: rounded([[0, depth], [0, e], [e, 0]]).map((p) => ({ d: p.x, z: p.y, nd: p.nx, nz: p.ny })) }).cap(hex, [], depth, false);
  knurl(nose, 3.95, 0.42, 3.7, 11.1, 28, 3.5);
  parts.push(nose.part('nose_collar', 'steel_polished'));
  parts.push(lathe(turned(), [[0, 8.5], [1.85, 8.5, 0.15], [1.85, 9.6], [0, 9.6]], { seg: 40 }).part('socket_magnet', 'brass_nickel'));

  // hard plastic core: shows as the front cone, a middle ring and the neck under the cap
  parts.push(lathe(turned(), [[0, 13.8], [4.6, 13.8, 0.3], [4.6, 15.2, 0.4], [5.9, 20.4, 1.2], [5.9, 21.6, 0.2], [5.3, 21.6], [5.3, 91], [6.3, 91, 0.2], [6.3, 94.6, 0.5], [4, 94.6], [4, 95.2], [0, 95.2]], { seg: 72 }).part('handle_core', 'abs_charcoal'));

  // soft grip: waisted, 12 long grooves that fade out at both ends, two raised finger rings
  const radius = (z) => 5.95 + 0.85 * smooth(21, 34, z) - 0.95 * Math.exp(-(((z - 50) / 9) ** 2)) - 0.45 * smooth(76, 91, z)
    + 0.35 * Math.exp(-(((z - 37.5) / 1.1) ** 2)) + 0.35 * Math.exp(-(((z - 34) / 1.1) ** 2));
  const cols = 144, rows = [], hs = [];
  for (let z = 21.7; z < 30; z += 1.2) hs.push(z);
  for (let z = 30; z < 42; z += 0.4) hs.push(z);
  for (let z = 42; z <= 90.9; z += 1.25) hs.push(z);
  hs[hs.length - 1] = 90.9;
  const ring = (z, cut, groove = 1) => Array.from({ length: cols }, (_, i) => {
    const k = ((i % 12) - 6) / 12 * 2.4, fade = Math.min(smooth(41.5, 45, z), 1 - smooth(83, 87, z)) * groove; // k: 0 in the middle of a groove
    const r = radius(z) - cut - 0.55 * fade * smooth(0, 1, 1 - Math.abs(k) / 0.62), a = i / cols * TAU;
    return [r * Math.cos(a), r * Math.sin(a), z];
  });
  const plain = (r, z) => Array.from({ length: cols }, (_, i) => [r * Math.cos(i / cols * TAU), r * Math.sin(i / cols * TAU), z]);
  rows.push(plain(5.35, 21.7), ring(21.7, 0.3), ring(21.8, 0.1), ...hs.slice(1, -1).map((z) => ring(z, 0)), ring(90.75, 0.1), ring(90.9, 0.3), plain(5.35, 90.9));
  parts.push(skin(turned(), rows, { loop: true, crease: 50 }).part('handle_grip', 'rubber_grip'));

  // free-spinning cap: dished for the fingertip, fine ridges round the edge
  const cap = turned(), rim = densify(circle(6.7, 180), 1).map((p, i) => ({ ...p, x: p.x - p.nx * (i % 6 > 2 ? 0.22 : 0), y: p.y - p.ny * (i % 6 > 2 ? 0.22 : 0) }));
  const capRow = (k, z) => rim.map((p) => [p.x * k, p.y * k, z]);
  const dish = [[0.93, 95.4], [0.985, 95.7], [1, 96.2], [1, 102.6], [0.985, 103.6], [0.93, 104.7], [0.85, 105.5], [0.76, 105.9], [0.68, 106], [0.6, 105.85], [0.45, 105.45], [0.25, 105.12], [0.08, 105]];
  skin(cap, dish.map(([k, z]) => capRow(k, z)), { crease: 35 });
  lathe(cap, [[0, 92], [2.4, 92, 0.2], [2.4, 96], [0, 96]], { seg: 24 });
  parts.push(cap.part('swivel_cap', 'abs_charcoal'));
  return { name: 'Multi-bit screwdriver', parts };
}

// ---------- bits ----------
// Cross-section with n wings (cross, tri-wing) or two flat sides (blade). h = half thickness, R = outer radius,
// sharp = how crisp the wing's edges are, front and back of the turn (worn edges round off, the loosening side first).
function wings(n, R, h, sharp, perHalf = 7) {
  const gap = Math.PI / n, edge = Math.min(Math.asin(Math.min(1, h / R)), gap * 0.9), out = [];
  const half = [];
  for (let k = 0; k <= 4; k++) half.push(edge * Math.sin(k / 4 * Math.PI / 2) ** 0.9 * 0.99);
  for (let k = 1; k < perHalf; k++) half.push(edge + (gap - edge) * (k / perHalf) ** 1.8);
  half.push(gap);
  const r = (a, p) => {
    if (a < 1e-9) return R;
    const f1 = h / Math.sin(a), b = 2 * gap - a, f2 = b < Math.PI ? h / Math.sin(b) : 1e9;
    const flank = n === 2 ? f1 : (f1 ** 12 + f2 ** 12) ** (1 / 12); // rounded bottom of the groove between two wings
    return (R ** -p + flank ** -p) ** (-1 / p);
  };
  for (let w = 0; w < n; w++) {
    const c = w * 2 * gap;
    for (let k = half.length - 1; k > 0; k--) out.push([c - half[k], r(half[k], sharp[1])]);
    for (let k = 0; k < half.length - 1; k++) out.push([c + half[k], r(half[k], sharp[0])]);
  }
  return out.map(([a, q]) => [q * Math.cos(a), q * Math.sin(a)]);
}

// Six- or five-lobed star from tangent arcs: A = across the points, B = across the valleys, re = point radius.
function lobes(n, A, B, re) {
  const c1 = A / 2 - re, b = B / 2, q = Math.PI / n, k = Math.cos(q), ri = (c1 * c1 + b * b - 2 * c1 * b * k - re * re) / (2 * re + 2 * c1 * k - 2 * b), c2 = b + ri;
  if (!(ri > 0)) throw new Error('star shape does not close');
  const V = [c2 * Math.cos(q), c2 * Math.sin(q)], meet = Math.atan2(V[1], V[0] - c1), out = []; // the arcs touch on the line between their centres
  const back = Math.atan2(-V[1], c1 - V[0]);
  for (let i = 0; i < n; i++) {
    const t = i * 2 * q, put = (x, y) => out.push([x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]);
    for (let j = -4; j <= 4; j++) put(c1 + re * Math.cos(meet * j / 4), re * Math.sin(meet * j / 4));
    const mid = Math.PI + q, span = back - (mid - TAU);
    for (let j = 1; j <= 5; j++) { const a = mid + span * (1 - j / 3); put(V[0] + ri * Math.cos(a), V[1] + ri * Math.sin(a)); }
  }
  return out;
}

export function buildBit(id, wear = 'new') {
  const bit = BITS.find((b) => b.id === id), w = WEAR_STATES.indexOf(wear);
  if (!bit) throw new Error(`unknown bit ${id}`);
  const lost = tipLoss(bit, wear), D = bit.shaft, L = BIT.length, HEX = 16.5, flare = D > 4;
  // local z runs from the butt (0) to the tip (28)
  const m = turned(at(BASIS.down, [0, BIT.seated, 0]));

  // hex shank, both ends turned to a cone so the corners show the usual curved scallops
  const hex = densify(ngon(BIT.hexFlats, 6, 0.12, Math.PI / 6), 0.55), cone = (z) => Math.min(1.72 + z * 1.4, flare ? 9 : 1.72 + (HEX - z) * 1.4);
  const zs = [0, 0.1, 0.2, 0.28, 0.35, 0.42, 8, HEX - 0.42, HEX - 0.35, HEX - 0.28, HEX - 0.2, HEX - 0.1, HEX];
  skin(m, zs.map((z) => hex.map((p) => { const k = Math.min(1, cone(z) / Math.hypot(p.x, p.y)); return [p.x * k, p.y * k, z]; })), { crease: 30 });

  // tip: x = distance back from where the new tip would end
  const rings = [], R = D / 2, put = (x, pts) => rings.unshift(pts.map(([a, b]) => [a, b, L - x]));
  const neck = HEX - 0.6, bodyEnd = L - neck, taper = flare ? 1.5 : 3.2, thick = flare ? 2.2 : 1.95;
  const shaft = (x) => R + (thick - R) * smooth(bodyEnd - taper, bodyEnd - 0.2, x);
  const steps = (a, b, n, bend = 1) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * (i / n) ** bend);
  const circleLike = (pts, r) => pts.map(([a, b]) => { const l = Math.hypot(a, b); return [a / l * r, b / l * r]; });
  if (bit.A) {
    const five = bit.type === 'pentalobe', { A, B } = bit;
    const star = lobes(five ? 5 : 6, A * [1, 0.965, 0.9][w], B * [1, 0.99, 0.97][w], A * (five ? [0.17, 0.18, 0.19] : [0.082, 0.1, 0.13])[w]);
    const straight = A * 1.25, out = A * 0.9, bevel = A * [0.09, 0.13, 0.2][w];
    for (const x of [...steps(0, bevel, 3), ...steps(bevel, straight, 3).slice(1), ...steps(straight, straight + out, 9).slice(1), ...steps(straight + out, bodyEnd, 9).slice(1)]) {
      const f = smooth(straight, straight + out, x), lim = A / 2 - Math.max(0, bevel - (x)) * 0.7;
      put(x < bevel ? x + lost * (1 - x / bevel) : Math.max(x, lost + 0.01), star.map(([a, b]) => {
        const l = Math.hypot(a, b), r = Math.min(l, lim) * (1 - f) + shaft(x) * f; return [a / l * r, b / l * r];
      }));
    }
  } else {
    const flat = bit.type === 'flat', tri = bit.type === 'triwing', n = flat ? 2 : tri ? 3 : 4;
    const blunt = D * (tri ? 0.13 : 0.14), shoulder = D * (tri ? 0.31 : 0.25), slope = Math.tan((tri ? 20 : 13.25) * Math.PI / 180);
    const nose = (shoulder - blunt) * (tri ? 0.6 : 0.8), run = flat ? D * 3.6 : D * (tri ? 1.35 : 1.75);
    const outer = (x) => (flat ? R : x < nose ? blunt + (shoulder - blunt) * x / nose : Math.min(R, shoulder + (x - nose) * slope));
    const thickness = (x) => (flat ? bit.blade / 2 + (R - bit.blade / 2) * smooth(0, 1, x / run) ** 1.25
      : D * (tri ? 0.085 : 0.1) + x * 0.1 + R * (Math.max(0, x - run * 0.55) / (run * 0.45)) ** 2 * 0.75);
    const sharp = [[34, 34], [12, 7], [5, 3.2]][w], corner = D * (flat ? [0.02, 0.1, 0.26] : [0.02, 0.05, 0.11])[w];
    const xs = [...steps(0, corner, 4, 1.6), ...steps(corner, run, 17, 1.25).slice(1), ...steps(run, bodyEnd, 8).slice(1)];
    for (const x of xs) {
      const y = Math.min(x + lost, bodyEnd); // the end wears away, so the tip starts further back
      const cut = x < corner ? corner - Math.sqrt(Math.max(0, corner ** 2 - (corner - x) ** 2)) : 0;
      if (y >= run) { put(y, circleLike(wings(n, R, thickness(run), sharp), shaft(y))); continue; }
      const pts = wings(n, outer(y) - cut, thickness(y), sharp);
      put(y, pts.map(([a, b]) => { const l = Math.hypot(a, b), k = smooth(run * 0.62, run, y), r = l * (1 - k) + R * k; return [a / l * r, b / l * r]; }));
    }
  }
  skin(m, rings, { crease: 32 });

  const mark = turned([[0, BIT.seated - 8.4, 2], [0, -1, 0], [1, 0, 0], [0, 0, 1]]);
  mark.slab(roundRect(11, 1.7, 0.1, 2), -0.05, 0.012, 0.004, { seg: 1, uv: (x, y) => [x / 11 + 0.5, (15.5 - bit.row + y / 1.7) / 16] });
  return { name: `Bit ${bit.mark}`, wear, parts: [m.part(`bit_${id}`, 'steel_crv'), mark.part(`bit_${id}_mark`, 'bit_mark')] };
}

// ---------- case ----------
export function buildCase() {
  const parts = [], [W, , D] = CASE.size, deck = CASE.deck, wall = 1.6, outer = roundRect(W, D, 7, 20), up = BASIS.up;
  const base = turned();
  // pockets in the deck, seen from above: x to the right, y to the back
  const comb = (row) => { // one row of bit slots joined by a finger trench
    const bits = CASE.slots.filter((s) => s.row === row), y0 = [-22.6, 13.4][row], y1 = y0 + 30, t0 = y0 + 9.5, t1 = y0 + 18.5, pts = [];
    const half = (s) => (s.bit === 'ph2' ? 3.4 : 2.45);
    for (const s of bits) pts.push([s.xMm - half(s), t0, 0.5], [s.xMm - half(s), y0, 0.8], [s.xMm + half(s), y0, 0.8], [s.xMm + half(s), t0, 0.5]);
    for (const s of bits.toReversed()) pts.push([s.xMm + half(s), t1, 0.5], [s.xMm + half(s), y1, 0.8], [s.xMm - half(s), y1, 0.8], [s.xMm - half(s), t1, 0.5]);
    return rounded(pts, { closed: true, seg: 4 });
  };
  const by = -37.5, x0 = -53.8; // driver bed follows the tool: nose, handle, finger scoop, cap
  const side = [[x0, 4.9, 1], [x0 + 17, 4.9, 2], [x0 + 24, 7.5, 3], [-14, 7.5, 3], [-9, 10.2, 5], [17, 10.2, 5], [22, 7.5, 3], [x0 + 107.6, 7.5, 1.5]];
  const bed = rounded([...side.map(([x, y, r]) => [x, by - y, r]), ...side.toReversed().map(([x, y, r]) => [x, by + y, r])], { closed: true, seg: 6 });
  const pockets = [{ o: comb(0), d: 3.2 }, { o: comb(1), d: 3.2 }, { o: bed, d: 8 }], edge = 0.45;
  solid(base, outer, [[-3, 0], [-0.4, 0, 1], [0, 15, 0.5], [-wall, 15, 0.4], [-wall, deck]], { holes: pockets.map((p) => offset(p.o, edge)) });
  base.setBasis(...at(up, [0, deck, 0]));
  for (const p of pockets) base.pocket(p.o, edge, p.d);
  // hinge knuckles at the back, latch catch at the front
  const [, hy, hz] = CASE.lid.point.map((v) => v * 1000);
  const knuckles = (mesh, xs, y) => { for (const [a, b] of xs) {
    mesh.setBasis(...at(BASIS.right, [(a + b) / 2, hy, hz])); solid(mesh, circle(2.6, 32), [[-0.3, -(b - a) / 2 + 0], [0, -(b - a) / 2 + 0.3, 0.1], [0, (b - a) / 2 - 0.3, 0.1], [-0.3, (b - a) / 2]]);
    mesh.setBasis(...at(BASIS.right, [(a + b) / 2, y, hz + 1.4])); mesh.slab(roundRect(3.2, 2.6, 0.4, 4), -(b - a) / 2 + 0.05, (b - a) / 2 - 0.05, 0.25);
  } };
  knuckles(base, [[-46, -36], [-23.8, -13.8], [13.8, 23.8], [36, 46]], hy - 2);
  base.setBasis(...at(up, [0, 0, 0])); base.setBasis([0, 11, D / 2 - 0.3], [1, 0, 0], [0, 1, 0], [0, 0, 1]).slab(roundRect(20, 1.6, 0.6, 4), -0.5, 1.1, 0.4);
  parts.push(base.setBasis().part('case_base', 'abs_charcoal'));
  for (const [i, l] of CASE.labels.entries()) {
    const [w, h] = l.size;
    parts.push(turned(at(up, [0, deck, [-10.4, -46][i]])).slab(roundRect(w, h, 0.6, 4), -0.1, 0.04, 0.02, { seg: 1, uv: (x, y) => [x / w + 0.5, y / h + 0.5] }).part(l.part, l.part === 'case_label_back' ? 'case_label_back' : 'case_label'));
  }
  parts.push(turned(at(BASIS.right, [0, hy, hz])).setBasis([0, hy, hz], ...BASIS.right.slice(1)).slab(circle(0.9, 24), -45, 46.3, 0.2).part('case_hinge_pin', 'screw_steel'));

  // lid: a thin clear shell, modelled shut. Its zero sits on the hinge, so it opens by turning about X.
  const lid = turned();
  solid(lid, outer, [[-wall - 2.4, 23.4], [-wall, 23.4, 1.5], [-wall, 15.15, 0.2], [0, 15.15, 0.4], [-0.4, 25, 2.2], [-3.2, 25]]);
  solid(lid, roundRect(W - 22, D - 24, 5, 16), [[0.4, 24.6], [0.4, 25.05], [-0.3, 25.5, 0.4], [-1.4, 25.5]]); // raised panel on top
  knuckles(lid, [[-35.7, -24.1], [-13.5, 13.5], [24.1, 35.7]], hy + 2.2);
  // latch: a springy tongue that hooks under the catch
  lid.setBasis([0, 0, 0], ...BASIS.right.slice(1));
  const z = D / 2, hook = rounded([[7.6, z + 0.2, 0.3], [9.8, z + 0.2, 0.3], [10.1, z + 1.1, 0.3], [16.4, z + 1.1, 0.5], [17, z - 0.4, 0.2], [19.8, z - 0.4, 0.2], [19, z + 2, 1.2], [8.4, z + 2.4, 1]], { closed: true, seg: 4 });
  lid.slab(hook, -11, 11, 0.12);
  const [ox, oy, oz] = CASE.lid.point.map((v) => v * 1000);
  parts.push(lid.setBasis().part('case_lid', 'ps_smoke_clear', { origin: [ox, oy, oz] }));
  parts.push(turned(at(up, [0, 25.5, 18])).slab(roundRect(58, 15, 2, 8), -0.05, 0.06, 0.03, { seg: 1, uv: (x, y) => [x / 58 + 0.5, y / 15 + 0.5] }).setBasis().part('case_logo', 'case_logo', { origin: [ox, oy, oz] }));
  return { name: 'Screwdriver bit case', parts };
}
