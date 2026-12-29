// Shared self-check for speaker models. Used by <id>.check.mjs. Same tests as ../phone.check.mjs, for every fault state and colour.
import assert from 'node:assert/strict';
import { bluetoothSpeakers, faultTypes } from '../../data/devices/bluetooth-speakers.js';

export function toModel(part, i) { // position + rotation (X, then Y, then Z), in millimetres
  let [x, y, z] = part.positions.subarray(3 * i, 3 * i + 3); const [a, b, c] = part.rotation;
  [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)];
  [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)];
  return [x + part.position[0], y + part.position[1], z + part.position[2]].map((v) => v * 1000);
}
const box = (parts) => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const p of parts) for (let i = 0; i < p.positions.length / 3; i++) toModel(p, i).forEach((v, k) => { lo[k] = Math.min(lo[k], v); hi[k] = Math.max(hi[k], v); }); return { lo, hi }; };

function checkMesh(part, seams) {
  const { name, positions: p, normals: n, uvs, indices: ix } = part, count = p.length / 3;
  assert(p instanceof Float32Array && n instanceof Float32Array && uvs instanceof Float32Array && ix instanceof Uint32Array, name);
  assert(count > 0 && ix.length > 0 && ix.length % 3 === 0 && n.length === p.length && uvs.length === count * 2, name);
  for (const a of [p, n, uvs, part.position, part.rotation]) assert(a.every(Number.isFinite), `${name}: NaN or Infinity`);
  for (let i = 0; i < count; i++) assert(Math.abs(Math.hypot(n[3 * i], n[3 * i + 1], n[3 * i + 2]) - 1) < 1e-3, `${name}: normal not unit length`);
  const weld = new Map(), id = (i) => { const k = [0, 1, 2].map((c) => Math.round(p[3 * i + c] * 1e6)).join(); if (!weld.has(k)) weld.set(k, weld.size); return weld.get(k); };
  const edges = new Map(); let volume = 0, bad = 0, first = null;
  for (let f = 0; f < ix.length; f += 3) {
    const t = ix.subarray(f, f + 3), [A, B, C] = [...t].map((i) => [p[3 * i] * 1e3, p[3 * i + 1] * 1e3, p[3 * i + 2] * 1e3]);
    const u = B.map((q, k) => q - A[k]), w = C.map((q, k) => q - A[k]), g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], area = Math.hypot(...g);
    volume += (A[0] * g[0] + A[1] * g[1] + A[2] * g[2]) / 6;
    if (area > 1e-3) for (const i of t) if ((g[0] * n[3 * i] + g[1] * n[3 * i + 1] + g[2] * n[3 * i + 2]) / area < 0.1) { bad++; first ??= A; }
    const e = [...t].map(id);
    for (const [i, j] of [[e[0], e[1]], [e[1], e[2]], [e[2], e[0]]]) if (i !== j) { const k = i < j ? `${i},${j}` : `${j},${i}`; edges.set(k, (edges.get(k) ?? 0) + (i < j ? 1 : -1)); }
  }
  // loose fibres and glue lumps fold over themselves on purpose; elsewhere a few hair-thin crack-tip triangles are allowed
  assert(/^(port_lint|old_glue)$/.test(name) || bad <= ix.length * 0.004, `${name}: ${bad} normals disagree with their triangles, first at ${first}`);
  const at = [...weld.keys()], open = [...edges].filter(([, k]) => k);
  if (seams) { for (const [k, v] of open) { const [a, b] = k.split(',').map((i) => at[i]), q = a < b ? `${a}|${b}` : `${b}|${a}`; seams.set(q, (seams.get(q) ?? 0) + (a < b ? v : -v)); } }
  else { assert.equal(open.length, 0, `${name}: ${open.length} open edges, e.g. ${open[0]?.[0].split(',').map((i) => at[i])}`); assert(volume > 0, `${name}: inside out`); }
}

/** core = part names that make up the size in the sheet; budget = triangles for the healthy speaker. */
export function checkSpeaker(build, P, { core, budget }) {
  const sheet = bluetoothSpeakers.find((s) => s.id === P.id); assert(sheet, P.id);
  const t0 = performance.now(), model = build(), ms = performance.now() - t0, tris = (m) => m.parts.reduce((s, p) => s + p.indices.length / 3, 0);
  const names = (m) => m.parts.map((p) => p.name), listed = new Set();
  for (const p of P.parts) { const pre = p.pieces ? p.pieces.map((k) => `${p.name}_${k}`) : [p.name]; for (const n of pre) { assert(!listed.has(n), `listed twice: ${n}`); listed.add(n); } }
  for (const s of P.screws) listed.add(s.name);
  assert.equal(new Set(names(model)).size, model.parts.length, 'duplicate part name');
  assert.deepEqual([...listed].sort(), names(model).sort(), 'parts file and model list different parts');

  // against the device sheet: size, screws, parts, colours, faults
  const b = box(model.parts.filter((p) => core.includes(p.name))), size = b.hi.map((v, k) => v - b.lo[k]);
  [sheet.sizeMm.w, sheet.sizeMm.h, sheet.sizeMm.d].forEach((v, k) => assert(Math.abs(size[k] - v) <= 1, `size ${size} instead of ${v}`));
  for (const s of sheet.screws) {
    const mine = P.screws.filter((q) => q.sheetId === s.id);
    assert.equal(mine.length, s.count, `screws ${s.id}`); assert(mine.every((q) => q.drive === s.drive && (s.mm === null || q.mm === s.mm)), `screw type ${s.id}`);
  }
  assert.equal(P.screws.length, sheet.screws.reduce((n, s) => n + s.count, 0));
  for (const s of sheet.parts) assert(P.parts.some((p) => p.sheetId === s.id) || P.mounts[s.id === 'board' ? 'main_board' : s.id], `sheet part ${s.id} has no model and no mount`);
  const colours = sheet.variants.filter((v) => v.kind === 'colour');
  assert.deepEqual(Object.keys(P.colours), colours.map((v) => v.id)); for (const v of colours) assert(Object.values(P.colours[v.id]).includes(v.hex), v.id);
  for (const k of Object.keys(faultTypes)) if (sheet.faults.some((q) => q.type === k)) assert(P.faults[k] || ['dead_battery', 'loose_plug', 'dead_board'].includes(k), `fault ${k} cannot be shown or explained`);
  for (const c of Object.keys(P.colours)) for (const p of build({ colour: c, far: true }).parts) assert.equal(p.tint, P.colours[c][p.material], `${c}: tint of ${p.name}`);
  // the light version: same outline, a small share of the triangles (its open faces are never seen from behind)
  const light = build({ far: true }), all = box(light.parts), full = box(model.parts);
  [...all.lo, ...all.hi].forEach((v, k) => assert(Math.abs(v - [...full.lo, ...full.hi][k]) < 0.6, `far version ends at ${v}, axis ${k}`));
  assert(tris(light) < 12000, `far version has ${tris(light)} triangles`);
  for (const p of light.parts) checkMesh(p, new Map());
  // taking apart: everything that is listed for removal exists, nothing is removed before what hides it
  const gone = [], groups = new Set(P.parts.flatMap((p) => [p.name, p.group]));
  for (const step of P.order) for (const r of step.remove) { assert(r.startsWith('mount:') ? P.mounts[r.slice(6)] : groups.has(r) || listed.has(r), `order: no part ${r}`); gone.push(r); }
  for (const s of P.screws) { assert(gone.includes(s.name), `${s.name} is never undone`); if (s.hiddenUnder) assert(gone.indexOf(s.hiddenUnder) >= 0 && gone.indexOf(s.hiddenUnder) < gone.indexOf(s.name), `${s.name} is undone before ${s.hiddenUnder} is off`); }

  const run = (label, options) => {
    const m = build(options), seams = new Map();
    for (const p of m.parts) checkMesh(p, m.parts.some((q) => q.name === `${p.name}_crack`) || p.name.endsWith('_crack') ? seams : null);
    assert([...seams.values()].every((v) => v === 0), `${label}: crack leaves the shell open`);
    console.log(`${label.padEnd(18)}${String(m.parts.length).padStart(4)} parts ${String(tris(m)).padStart(8)} triangles`);
    return m;
  };
  run('healthy');
  // optional argument "2/3" = only the second third of the fault states, so the parts can run side by side
  const [part, of] = (process.argv[2] ?? '1/1').split('/').map(Number);
  for (const [k, how] of Object.entries(P.faults).filter((_, i) => i % of === part - 1)) {
    const m = run(k, { faults: [k] }), have = new Set(names(m));
    for (const n of how.adds ?? []) assert(have.has(n), `${k} should add ${n}`);
    for (const n of how.removes ?? []) assert(!have.has(n), `${k} should remove ${n}`);
  }
  if (part === of) run('all faults', { faults: Object.keys(P.faults) });
  assert(tris(model) <= budget, `${tris(model)} triangles is over ${budget}`);
  console.log([...new Set(model.parts.map((p) => p.material))].sort().join(' '));
  console.log(`\n${model.name}: ${model.parts.length} parts, ${tris(model)} triangles (far ${tris(light)}), built in ${ms.toFixed(0)} ms, size ${size.map((v) => v.toFixed(2)).join(' x ')} mm\nOK`);
}
