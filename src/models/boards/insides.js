// Turns one description (spec) of a speaker's electronics into 3D parts (build) and into data for the repair mechanics (describe).
// Both read the same numbers, so what you see and what you can touch cannot drift apart.
// Millimetres and degrees in here; device space: origin = centre of the speaker's size box, +Y up, +Z front, +X right seen from the front.
//
// spec = {
//   id, name,
//   boards:  [{ unit, sheet, design, layout, at, turn, out, worn, burnt, fixed? }],          out = way the board comes out
//   batteries: [{ unit, sheet, kind: 'pouch' | 'round' | 'custom', at, turn, out, pads, draw?, foam?, ... }],
//   cables:  [{ unit, joint, fam, colours, r, from, to, via, tears?, housing?, sleeve? }],   from/to: { board, ref } plug, { board, pads } or { tags } soldered, { pack }
//   ribbons: [{ unit, joint, n, pts, up, from, to }], extras: [{ unit, sheet, at, turn, draw(k, on), out }],
//   buttons: { ref or 'unit.ref': name }, expect: { net: text }
// }
import { Kit, frame, joinFrames, apply, applyDir, unit as norm, add, circle, curve } from '../components/kit.js';
import { KINDS, itemPads } from '../components/footprints.js';
import { FAMILY, plug, plugWire, crust, ribbon } from '../components/connectors.js';
import { pouch, pcm, pcmPad, foamPad } from '../components/battery.js';
import { wire, sleeve, lanes } from '../components/wire.js';
import { buildPcb } from './pcb.js';

export const FAULTS = ['dead_battery', 'swollen_battery', 'punctured', 'port_dirt', 'bad_port', 'bent_pins', 'loose_plug', 'torn_wire', 'cold_joint', 'worn_buttons', 'corrosion', 'dead_board'];
const RAD = Math.PI / 180, turnOf = ([rx, ry, rz] = [0, 0, 0]) => ({ rx, ry, rz });
const poseOf = (u) => frame(u.at, turnOf(u.turn));
// frame -> the part format's Euler angles (X, then Y, then Z), radians
function eulers({ X, Y, Z }) {
  const s = Math.max(-1, Math.min(1, -X[2]));
  return Math.abs(s) > 0.999999 ? [Math.atan2(-Z[1], Y[1]), Math.asin(s), 0] : [Math.atan2(Y[2], Z[2]), Math.asin(s), Math.atan2(X[1], X[0])];
}
const pose = (F) => ({ position: F.o, rotation: eulers(F) });
const boardOf = (spec, unit) => spec.boards.find((b) => b.unit === unit);
const itemOf = (b, ref) => { const it = b.layout.items.find((q) => q.ref === ref); if (!it) throw new Error(`${b.unit}: no ${ref}`); return it; };
const itemFrame = (b, it, lift = 0) => joinFrames(joinFrames(poseOf(b), frame([it.x, it.y, it.side < 0 ? -b.design.t : 0], it.side < 0 ? { ry: 180, rz: -(it.rot ?? 0) } : { rz: it.rot ?? 0 })), frame([0, 0, lift]));
const plugFrame = (spec, end) => { const b = boardOf(spec, end.board), it = itemOf(b, end.ref); return itemFrame(b, it, FAMILY[KINDS[it.kind].plug.fam].floor); };

// Where wire i starts at one end of a cable, and the way it leaves
function endOf(spec, end, i, n, loose) {
  if (end.ref) {
    const F = plugFrame(spec, end), { fam } = KINDS[itemOf(boardOf(spec, end.board), end.ref).kind].plug, G = loose ? joinFrames(F, LOOSE) : F, k = end.flip ? n - 1 - i : i;
    return { p: apply(G, plugWire(fam, n, k)), d: applyDir(G, [0, 0, 1]), lead: 2.2 + FAMILY[fam].ph * 0.14 };
  }
  if (end.pads) { const b = boardOf(spec, end.board), it = itemOf(b, end.pads[i]), F = itemFrame(b, it, 0.45); return { p: F.o, d: applyDir(F, norm(end.dir ?? [0, 1, 0.35])), lead: 3, n: applyDir(F, [0, 0, 1]) }; }
  if (end.tags) return { p: end.tags[i], d: norm(end.dir), lead: 3, n: end.normal ?? end.dir };
  const b = spec.batteries.find((q) => q.unit === end.pack), F = poseOf(b);
  return { p: apply(F, b.pads[i]), d: applyDir(F, norm(b.padDir ?? [1, 0, 0])), lead: b.lead ?? 2.5, n: applyDir(F, b.padNormal ?? [0, 0, 1]) };
}
const LOOSE = frame([0.25, 0, 2.1], { rx: 4, ry: -5 }); // a plug that a drop shook half out of its socket
export function routes(spec, c, loose = false) {
  const n = c.colours.length, r = c.r ?? 0.6, mid = c.via?.length ? (c.via.length > 1 ? lanes(c.via, n, c.gap ?? 2.1 * r, c.side ?? [1, 0, 0], c.twist ?? 0.25) : Array.from({ length: n }, (_, i) => [add(c.via[0], (c.side ?? [1, 0, 0]).map((v) => v * (i - (n - 1) / 2) * (c.gap ?? 2.1 * r)))])) : Array(n).fill([]);
  return c.colours.map((colour, i) => {
    const a = endOf(spec, c.from, i, n), b = endOf(spec, c.to, i, n, loose), k = c.cross ? n - 1 - i : i, m = mid[k];
    // when an end has moved (raised board, loose plug) the middle of the cable gives way with it
    const off = [[c.from, a], [c.to, b]].map(([e, q]) => endOf(spec.home ?? spec, e, i, n).p.map((v, x) => q.p[x] - v));
    const bent = m.map((p, j) => { const f = (j + 1) / (m.length + 1); return p.map((v, x) => v + off[0][x] * (1 - f) + off[1][x] * f); });
    return { colour, r, points: [a.p, add(a.p, a.d.map((v) => v * a.lead)), ...bent, add(b.p, b.d.map((v) => v * b.lead)), b.p], a, b };
  });
}

export function build(spec, { faults = [], skip = [] } = {}) {
  const bad = faults.find((f) => !FAULTS.includes(f));
  if (bad) throw new Error(`${spec.id}: unknown fault ${bad}`);
  const on = (f) => faults.includes(f), push = (b) => (on('swollen_battery') && b.swollenLift ? { ...b, at: add(b.at, b.swollenLift) } : b); // a swollen cell pushes the board up
  spec = { ...spec, home: spec, boards: spec.boards.map(push) };
  const parts = [], fitted = (u) => !skip.includes(u);
  const own = [0, 0, 0], home = { position: own, rotation: own };

  for (const b of spec.boards) if (fitted(b.unit)) {
    const k = new Kit(b.design.t), broken = {};
    for (const it of b.layout.items) {
      const f = broken[it.ref] = {}, K = it.kind;
      if (it.ref.startsWith('USB')) Object.assign(f, on('port_dirt') && { dirt: true }, on('bad_port') && { broken: true }, on('bent_pins') && { bent: true });
      if (on('corrosion') && (it.ref.startsWith('USB') || K === 'jack' || KINDS[K].plug)) f.corroded = true;
      if (on('worn_buttons') && it.ref === b.worn) f.worn = true;
      if (on('dead_board') && it.ref === b.burnt) f.burnt = true;
    }
    buildPcb(k, b.design, b.layout, { faults: broken, skip: b.skip });
    if (on('dead_board') && b.burnt) { // scorched ring around the failed chip
      const it = itemOf(b, b.burnt), [w, h] = KINDS[it.kind].court, R = Math.min(w, h) * 0.62;
      k.as('soot', () => k.in([it.x, it.y, it.side < 0 ? -b.design.t : 0], it.side < 0 ? { ry: 180 } : {}, () => k.turn('burn_soot', [[0, 0.004], [R, 0.004], [R * 0.8, 0.02], [0, 0.03]], 48, { hard: 60, wob: (a, z) => 1 + 0.14 * Math.sin(3 * a + 1) + 0.07 * Math.sin(8 * a) })));
    }
    if (on('corrosion')) k.as('corrosion', () => b.layout.items.filter((it, i) => !KINDS[it.kind].own && i % 7 === 3).slice(0, 6).forEach((it, i) => { const p = itemPads(it)[0]; k.in([p.x, p.y, it.side < 0 ? -b.design.t : 0.02], it.side < 0 ? { ry: 180 } : {}, () => crust(k, 0.75 + 0.15 * (i % 3), 0.55, 90 + i)); }));
    b.more?.(k, on);
    parts.push(...k.parts(b.unit, pose(poseOf(b))));
  }

  for (const b of spec.batteries) if (fitted(b.unit)) {
    const k = new Kit(), out = b.kind === 'pouch' ? pouchPack(k, b, on) : b.draw(k, on);
    parts.push(...k.parts(b.unit, pose(poseOf(b))));
    if (b.foam && fitted(b.foam.unit)) {
      const f = new Kit(); foamPad(f, b.foam.w, b.foam.h, b.foam.t, b.foam.material);
      parts.push(...f.parts(b.foam.unit, pose(joinFrames(poseOf(b), frame([b.foam.x ?? 0, b.foam.y ?? 0, out.top(b.foam.x ?? 0, b.foam.y ?? 0) - 0.15])))));
    }
  }

  for (const c of spec.cables) if (fitted(c.unit)) {
    const k = new Kit(), loose = on('loose_plug') && c.shakes, cold = on('cold_joint') && c.cold, R = routes(spec, c, loose);
    R.forEach(({ colour, r, points, a, b }, i) => {
      const soldered = [c.from, c.to].map((e) => !e.ref);
      k.as(`wire_${i + 1}`, () => wire(k, points, { colour, r, bare: [soldered[0] ? 1.3 : 0, soldered[1] ? 1.3 : 0], torn: on('torn_wire') && c.tears === i ? c.tearAt ?? 0.72 : null }));
      for (const [e, q] of [[c.from, a], [c.to, b]]) if (!e.ref) k.as(`joint_${e === c.from ? 'a' : 'b'}${i + 1}`, () => blob(k, q, cold && i === 0 && e === c.from));
      if (on('corrosion') && c.from.pack && i === 0) k.as('corrosion', () => k.in(null, aim(a.p, a.n), () => crust(k, 1.3, 0.9, 31)));
    });
    if (c.sleeve) k.as('sleeve', () => sleeve(k, c.sleeve.pts, c.sleeve.r, c.sleeve.material));
    if (c.tape) k.as('tape', () => c.tape(k));
    parts.push(...k.parts(c.unit, home));
    for (const [side, e] of [['plug', c.to], ['far_plug', c.from]]) if (e.ref) {
      const { fam, n } = KINDS[itemOf(boardOf(spec, e.board), e.ref).kind].plug, p = new Kit(), F = plugFrame(spec, e);
      plug(p, { fam, n, material: c.housing, corroded: on('corrosion') });
      parts.push(...p.parts(`${c.unit}_${side}`, pose(loose && side === 'plug' ? joinFrames(F, LOOSE) : F)));
    }
  }
  for (const c of spec.ribbons ?? []) if (fitted(c.unit)) { const k = new Kit(); k.as('tape', () => ribbon(k, curve(c.pts, 0.8), { n: c.n, pitch: c.pitch ?? 1, up: c.up, ends: c.ends.map((e) => !e.soldered) })); c.more?.(k, on); parts.push(...k.parts(c.unit, home)); }
  for (const e of spec.extras ?? []) if (fitted(e.unit)) { const k = new Kit(e.t); e.draw(k, on); parts.push(...k.parts(e.unit, pose(poseOf(e)))); }
  // "unit_plug_plug_housing" -> "unit_plug_housing"
  return { name: `${spec.id}_insides`, parts: parts.map((p) => ({ ...p, name: p.name.replace('_plug_plug_', '_plug_') })) };
}

const aim = (p, n) => { const Z = norm(n), h = Math.abs(Z[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], X = norm([h[1] * Z[2] - h[2] * Z[1], h[2] * Z[0] - h[0] * Z[2], h[0] * Z[1] - h[1] * Z[0]]); return { o: p, X, Y: [Z[1] * X[2] - Z[2] * X[1], Z[2] * X[0] - Z[0] * X[2], Z[0] * X[1] - Z[1] * X[0]], Z }; };
// Hand-soldered wire end: a domed blob on the pad. cold = grey, lumpy, with a ring crack so the wire only touches.
function blob(k, { p, n }, cold) {
  k.in(null, aim(add(p, n.map((v) => -0.45 * v)), n), () => (cold
    ? k.turn('solder_cold', [[0, 0], [0.95, 0], [0.98, 0.35], [0.8, 0.75], [0.62, 0.95], [0.55, 0.62], [0.42, 0.58], [0.4, 1.0], [0.2, 1.15], [0, 1.15]], 22, { wob: (a, z) => 1 + 0.1 * Math.sin(3 * a) + 0.05 * Math.sin(7 * a) })
    : k.turn('solder', [[0, 0], [1.05, 0], [1.02, 0.12], [0.88, 0.42], [0.66, 0.72], [0.36, 0.92], [0, 1.0]], 22, { hard: 60, wob: (a) => 1 + 0.05 * Math.sin(2 * a + 1) })));
}

// Pouch cell with its protection board at the wire end, tab foil and a strip of yellow tape over half of it.
function pouchPack(k, b, on) {
  const { L, W, T } = b, body = L - 4.4, x0 = -2.2;
  let P;
  k.as('cell', () => k.in([x0, 0, 0], {}, () => { P = pouch(k, { L: body, W, T, wrap: b.wrap, swell: on('swollen_battery') ? b.swell ?? T * 1.1 : 0, dent: on('punctured') ? 0.8 : 0, puncture: on('punctured') }); }));
  const top = (x, y) => P.top(Math.max(-body / 2, Math.min(body / 2, x - x0)), y), zp = T / 2 - 0.2, w = W - 2.5, X = L / 2 - 2.1, edge = x0 + body / 2;
  k.as('guard_board', () => k.in([X, 0, zp], { rz: 90 }, () => pcm(k, { W: w, pads: b.pads.length })));
  // the tape hugs the cell, drops over its end onto the chips and folds under the little board
  const down = [[edge - 0.2, zp + 1.5], [X - 1.3, zp + 1.32], [X + 1.4, zp + 1.3], [X + 1.95, zp + 0.9], [X + 2.0, zp - 0.75]], lie = 26;
  k.as('tape', () => k.sheet('tape_yellow', (u, v) => {
    const i = Math.round(u * (lie + down.length - 1)), y = -W * 0.16 + (v - 0.5) * W * 0.5;
    if (i >= lie) return [down[i - lie][0], y, down[i - lie][1]];
    const x = edge - 7 + i / lie * 6.6; return [x, y, Math.max(top(x, y) + 0.13, i === lie - 1 ? zp + 1.7 : 0)];
  }, lie + down.length - 1, 20, 0.07));
  if (on('corrosion')) k.as('corrosion', () => k.in([X, W * 0.36, zp + 0.1], {}, () => crust(k, 1.2, 0.7, 12)));
  return { top };
}
// Wire pads on the protection board of a pouch pack, in the pack's frame
export const packPads = (L, W, T, n) => Array.from({ length: n }, (_, i) => { const [x, y, z] = pcmPad(W - 2.5, i, n); return [L / 2 - 2.1 - y, x, T / 2 - 0.2 + z + 0.45]; });

// ---------- the same facts as data ----------
const r3 = (p) => p.map((v) => +v.toFixed(3) + 0);
export function describe(spec) {
  const units = [], plugs = [], testPoints = [], solder = [], ports = [], switches = [], lights = [], screws = [], components = {};
  const unitData = (u) => ({ unit: u.unit, sheet: u.sheet, position: r3(u.at), rotation: r3((u.turn ?? [0, 0, 0]).map((v) => v * RAD)), out: u.out, ...(u.heldBy && { heldBy: u.heldBy }), ...(u.fixedTo && { fixedTo: u.fixedTo }) });
  for (const b of spec.boards) {
    const F = poseOf(b), at = (p) => r3(apply(F, p)), N = (s) => r3(applyDir(F, [0, 0, s]));
    units.push({ ...unitData(b), size: b.design.size, thickness: b.design.t });
    b.design.holes.filter((h) => h.screw).forEach((h, i) => screws.push({ unit: b.unit, name: `${h.screw}_${i + 1}`, position: at([h.x, h.y, (b.screwSide ?? 1) > 0 ? 0 : -b.design.t]), out: N(b.screwSide ?? 1), hole: 2 * h.r }));
    components[b.unit] = b.layout.items.map((it) => ({ ref: it.ref, kind: it.kind, position: at([it.x, it.y, it.side < 0 ? -b.design.t : 0]), normal: N(it.side), nets: it.nets }));
    for (const it of b.layout.items) {
      const G = itemFrame(b, it), dir = (d) => r3(applyDir(G, d)), pt = (p) => r3(apply(G, p)), K = KINDS[it.kind];
      if (it.kind === 'tp') testPoints.push({ name: `${b.unit}_${it.ref.toLowerCase()}`, unit: b.unit, net: it.nets[0], position: pt([0, 0, 0.02]), normal: dir([0, 0, 1]), size: 1.2 });
      if (K.plug) for (let i = 0; i < K.plug.n; i++) testPoints.push({ name: `${b.unit}_${it.ref.toLowerCase()}_pin_${i + 1}`, unit: b.unit, net: it.nets[i], position: pt([(i - (K.plug.n - 1) / 2) * FAMILY[K.plug.fam].pitch, 0.1, FAMILY[K.plug.fam].h - 1]), normal: dir([0, 0, 1]), size: FAMILY[K.plug.fam].pin, needs: 'plug pulled out' });
      if (KINDS[it.kind].prefix === 'USB') {
        const c = it.kind === 'usbc', up = it.kind === 'microusbv';
        ports.push({ name: 'charge_port', unit: b.unit, ref: it.ref, kind: c ? 'USB-C' : 'micro-USB', mouth: pt(up ? [0, 0, 5.8] : [0, c ? -3.65 : -2.75, c ? 1.6 : 1.3]), out: dir(up ? [0, 0, 1] : [0, -1, 0]), opening: c ? [8.4, 2.6] : [7.1, 2.1] });
        testPoints.push({ name: 'charge_plus', unit: b.unit, net: 'VBUS', position: pt([c ? -2.25 : -1.3, c ? 4.1 : up ? -2.1 : 3.2, 0.15]), normal: dir([0, 0, 1]), size: 0.4 }, { name: 'charge_minus', unit: b.unit, net: 'GND', position: pt([c ? -4.6 : -4, c ? 1.9 : up ? 0 : 1.3, 0.6]), normal: dir([0, 0, 1]), size: 1.4 });
      }
      if (it.kind === 'jack') ports.push({ name: 'aux_jack', unit: b.unit, ref: it.ref, kind: '3.5 mm jack', mouth: pt([0, -7.55, 2.5]), out: dir([0, -1, 0]), opening: [3.6, 3.6] });
      if (it.kind === 'card') ports.push({ name: 'card_slot', unit: b.unit, ref: it.ref, kind: 'memory card', mouth: pt([0, -7.3, 0.95]), out: dir([0, -1, 0]), opening: [11.2, 1] });
      const button = spec.buttons?.[`${b.unit}.${it.ref}`] ?? spec.buttons?.[it.ref];
      if (button) { const side = it.kind === 'tactside' || it.kind === 'slide'; switches.push({ name: button, unit: b.unit, ref: it.ref, position: pt(side ? [0, it.kind === 'slide' ? -4.25 : -2.9, 1.75] : [0, 0, { tact6: 4.3, tact45: 3.5, tactlow: it.opts?.H ?? 2.5 }[it.kind]]), push: dir(side ? [0, 1, 0] : [0, 0, -1]), travel: it.kind === 'slide' ? 2 : 0.3 }); }
      if (it.ref.startsWith('LED')) lights.push({ name: it.ref.toLowerCase(), unit: b.unit, position: pt(it.kind === 'led3' ? [0, -5.8, 2.1] : [0, 0, it.kind === 'led3up' ? 8.8 : 0.7]), out: dir(it.kind === 'led3' ? [0, -1, 0] : [0, 0, 1]) });
    }
  }
  for (const b of spec.batteries) { units.push({ ...unitData(b), size: b.size ?? [b.L, b.W, b.T] }); if (b.foam) units.push({ unit: b.foam.unit, sheet: b.foam.sheet, on: b.unit, size: [b.foam.w, b.foam.h, b.foam.t] }); }
  for (const e of spec.extras ?? []) units.push(unitData(e));
  const cables = spec.cables.map((c) => {
    for (const [side, e] of [['plug', c.to], ['far_plug', c.from]]) if (e.ref) {
      const it = itemOf(boardOf(spec, e.board), e.ref), { fam, n } = KINDS[it.kind].plug, F = plugFrame(spec, e);
      for (let i = 0; i < n; i++) testPoints.push({ name: `${c.unit}_${side}_pin_${i + 1}`, unit: `${c.unit}_${side}`, net: it.nets[i], position: r3(apply(F, [(i - (n - 1) / 2) * FAMILY[fam].pitch, 0.1, 0.3])), normal: r3(applyDir(F, [0, 0, -1])), size: FAMILY[fam].pin * 1.7, needs: 'plug pulled out' });
      plugs.push({ joint: c.joint, unit: `${c.unit}_${side}`, socket: `${e.board}.${e.ref}`, family: fam, pins: n, pitch: FAMILY[fam].pitch, position: r3(F.o), rotation: eulers(F).map((v) => +v.toFixed(5)), out: r3(applyDir(F, [0, 0, 1])), free: FAMILY[fam].h, latch: 'friction only', nets: it.nets.slice(0, n), rest: r3(add(F.o, applyDir(F, [0, 0, FAMILY[fam].h + 6]))) });
    }
    const R = routes(spec, c);
    R.forEach(({ a, b, colour }, i) => { for (const [e, q, s] of [[c.from, a, 'a'], [c.to, b, 'b']]) if (!e.ref) { const net = e.nets?.[i] ?? (e.pads ? itemOf(boardOf(spec, e.board), e.pads[i]).nets[0] : c.nets?.[i]); solder.push({ joint: c.joint, name: `${c.unit}_joint_${s}${i + 1}`, wire: colour, net, position: r3(q.p), normal: r3(q.n) }); testPoints.push({ name: `${c.unit}_joint_${s}${i + 1}`, unit: c.unit, net, position: r3(add(q.p, q.n.map((v) => v * 0.5))), normal: r3(q.n), size: 1.8 }); } });
    return { unit: c.unit, joint: c.joint, sheet: c.sheet, wires: R.map((w) => ({ colour: w.colour, r: w.r, points: w.points.map(r3) })), tears: c.tears ?? null };
  });
  const ribbons = (spec.ribbons ?? []).map((c) => ({ unit: c.unit, joint: c.joint, sheet: c.sheet, ways: c.n, points: c.pts.map(r3), ends: c.ends }));
  for (const c of ribbons) for (const e of c.ends ?? []) if (e.ref && !e.soldered) { const b = boardOf(spec, e.board), G = itemFrame(b, itemOf(b, e.ref)); e.socket = `${e.board}.${e.ref}`; e.position = r3(apply(G, [0, -2, 1])); e.out = r3(applyDir(G, [0, -1, 0])); e.latch = { part: `${e.board}_${e.ref.toLowerCase()}_latch`, pivot: r3(apply(G, [0, 0.1, 1.45])), axis: r3(applyDir(G, [1, 0, 0])), openDegrees: -100, kind: 'flip bar' }; }
  for (const t of testPoints) t.expect = spec.expect?.[t.net] ?? EXPECT[t.net] ?? null;
  return { device: spec.id, units, plugs, cables, ribbons, screws, ports, switches, lights, testPoints, solder, components };
}
// What a multimeter shows against GND on a healthy speaker
const EXPECT = {
  GND: 'zero point: hold the black probe here', VBAT: '3.7 to 4.2 V with a charged battery plugged in', VBUS: 'about 5 V with a charging cable in, else 0 V', VDDIO: 'about 3.1 V while switched on',
  BATP: '3.7 to 4.2 V with a charged battery plugged in, also while switched off', SPKP: 'driver plus: about 4 ohms to driver minus with the board side open', SPKN: 'driver minus', PVDD: 'battery voltage, or about 5 V on boards with a booster', MICP: 'about 2 V while switched on',
};
export { circle };
