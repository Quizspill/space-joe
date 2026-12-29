// Shared self-check for the speakers of modeller B. Each <id>.check.mjs calls checkSpeaker().
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MATERIALS, TINTED } from './kit-b.js';

const contract = readFileSync(new URL('../../CONTRACT.md', import.meta.url), 'utf8');
const ids = new Set([...contract.matchAll(/^\| `(\w+)` \|/gm)].map((m) => m[1]).concat(Object.keys(MATERIALS)));

export function toModel(part, i) { // millimetres
  let [x, y, z] = part.positions.subarray(3 * i, 3 * i + 3);
  const [a, b, c] = part.rotation;
  [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)];
  [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)];
  return [x, y, z].map((v, k) => (v + part.position[k]) * 1000);
}
const newBox = () => ({ lo: [Infinity, Infinity, Infinity], hi: [-Infinity, -Infinity, -Infinity] });
const grow = (b, p) => p.forEach((v, k) => { b.lo[k] = Math.min(b.lo[k], v); b.hi[k] = Math.max(b.hi[k], v); });

const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const sameShape = (a, b) => a.material === b.material && a.tint === b.tint && same(a.positions, b.positions) && same(a.indices, b.indices);

/** Returns { errors, triangles, total, boxes }. Every part: valid data, closed surface, outward normals. */
export function checkModel(model, known = new Map()) { // known: parts already checked, by name
  const errors = [], names = new Set(), total = newBox(), boxes = {}, counts = {};
  // damaged parts may fold over themselves a little, loose dirt as it likes; sound parts may not
  let triangles = 0; const bent = known.size ? -0.25 : 0, dirt = /^(lint_dirt|corrosion_crust|sticky_grime|glue_hot)$/;
  const bad = (name, what) => errors.push(`${name}: ${what}`);
  for (const part of model.parts) {
    if (known.has(part.name) && sameShape(known.get(part.name), part)) continue;
    const { name, positions: p, normals: n, uvs, indices: ix } = part, count = p.length / 3;
    if (!/^[a-z0-9_]+$/.test(name) || names.has(name)) bad(name, 'bad or double name'); names.add(name);
    if (!ids.has(part.material)) bad(name, `unknown material ${part.material}`);
    if (TINTED.has(part.material) !== !!part.tint) bad(name, 'tint missing or not expected');
    if (n.length !== p.length || uvs.length !== count * 2 || !ix.length) bad(name, 'array sizes');
    if (![p, n, uvs, part.position, part.rotation].every((a) => a.every(Number.isFinite))) { bad(name, 'NaN'); continue; }
    let unit = 0; for (let i = 0; i < count; i++) if (Math.abs(Math.hypot(n[3 * i], n[3 * i + 1], n[3 * i + 2]) - 1) > 1e-3) unit++;
    if (unit) bad(name, `${unit} normals not unit length`);
    const weld = new Map(), at = new Int32Array(count);
    for (let i = 0; i < count; i++) { const k = `${Math.round(p[3 * i] * 1e6)},${Math.round(p[3 * i + 1] * 1e6)},${Math.round(p[3 * i + 2] * 1e6)}`; if (!weld.has(k)) weld.set(k, weld.size); at[i] = weld.get(k); }
    const edges = new Map(), keys = [...weld.keys()];
    const limit = dirt.test(part.material) ? -2 : bent;
    let volume = 0, flipped = 0, where = '';
    for (let f = 0; f < ix.length; f += 3) {
      const t = [ix[f], ix[f + 1], ix[f + 2]], [A, B, C] = t.map((i) => [p[3 * i] * 1e3, p[3 * i + 1] * 1e3, p[3 * i + 2] * 1e3]);
      const u = B.map((q, k) => q - A[k]), w = C.map((q, k) => q - A[k]), g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      volume += (A[0] * g[0] + A[1] * g[1] + A[2] * g[2]) / 6;
      const area = Math.hypot(...g);
      if (area > 1e-3) for (const i of t) if ((g[0] * n[3 * i] + g[1] * n[3 * i + 1] + g[2] * n[3 * i + 2]) / area < limit) { flipped++; where ||= A.map((v) => v.toFixed(2)).join(); }
      for (const [a, b] of [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]]) { const i = at[a], j = at[b]; if (i !== j) { const k = i < j ? i * 1e7 + j : j * 1e7 + i; edges.set(k, (edges.get(k) ?? 0) + (i < j ? 1 : -1)); } }
    }
    const open = [...edges].filter(([, q]) => q);
    if (open.length) bad(name, `${open.length} open edges, e.g. at ${keys[Math.floor(open[0][0] / 1e7)]} um/1000`);
    if (flipped) bad(name, `${flipped} corners with a normal against the winding, e.g. at ${where}`);
    if (volume <= 0) bad(name, 'inside out');
    const box = boxes[name] = newBox();
    for (let i = 0; i < count; i++) { const q = toModel(part, i); grow(box, q); grow(total, q); }
    counts[name] = [part.material, ix.length / 3]; triangles += ix.length / 3;
  }
  return { errors, triangles, total, boxes, counts, names };
}

/** build = the model function, sheet = its entry in the device data, data = its .parts.js. whole = expected outer size in mm. */
export function checkSpeaker({ build, sheet, data, whole, budget = 340000, shelfBudget = 16000 }) {
  const t0 = performance.now(), model = build(), ms = performance.now() - t0, r = checkModel(model);
  for (const [name, [material, tris]] of Object.entries(r.counts)) console.log(`${name.padEnd(28)}${material.padEnd(26)}${String(tris).padStart(7)} tris`);
  const size = r.total.hi.map((v, k) => v - r.total.lo[k]), problems = [...r.errors];
  size.forEach((v, k) => { if (Math.abs(v - whole[k]) > 1) problems.push(`size ${size.map((q) => q.toFixed(2))} instead of ${whole}`); });
  if (r.triangles > budget) problems.push(`${r.triangles} triangles is over ${budget}`);
  const base = new Map(model.parts.map((p) => [p.name, p]));
  // parts list against the model and the device sheet
  for (const s of data.screws) {
    const p = base.get(s.name); if (!p) { problems.push(`${s.name} is not in the model`); continue; }
    if (p.position.some((v, k) => Math.abs(v * 1000 - s.position[k]) > 0.01)) problems.push(`${s.name}: model and parts list disagree on its place`);
  }
  for (const s of sheet.screws) {
    const mine = data.screws.filter((q) => q.sheet === s.id);
    if (mine.length !== s.count || mine.some((q) => q.drive !== s.drive || (s.mm && Math.abs(q.length - s.mm) > 0.01))) problems.push(`screws "${s.id}" do not match the sheet`);
  }
  for (const f of sheet.faults) if (!data.faults[f.type]) problems.push(`fault ${f.type} of the sheet has no entry`);
  if (data.order.length !== sheet.steps.length) problems.push('opening order does not have the same steps as the sheet');
  for (const v of sheet.variants.filter((q) => q.kind === 'colour')) if (!build({ colour: v.id }).parts.some((p) => p.tint === v.hex)) problems.push(`colour ${v.id} changes nothing`);
  // every fault switch really changes exactly the parts it names, and stays a sound model
  assert(!r.errors.length, `\n${r.errors.join('\n')}`);
  for (const [f, info] of Object.entries(data.faults)) {
    const m = build({ faults: { [f]: true } }), q = checkModel(m, base), now = new Map(m.parts.map((p) => [p.name, p]));
    problems.push(...q.errors.map((e) => `[${f}] ${e}`));
    const changed = [...new Set([...base.keys(), ...now.keys()])].filter((n) => { const a = base.get(n), b = now.get(n); return !a || !b || !sameShape(a, b); });
    if ([...changed].sort().join() !== [...info.shows].sort().join()) problems.push(`[${f}] changes ${changed} but the list says ${info.shows}`);
  }
  // lighter version: sound, same size, same parts' names, light in every state
  const light = build({ detail: 'shelf' }), l = checkModel(light), lightBase = new Map(light.parts.map((p) => [p.name, p]));
  problems.push(...l.errors.map((e) => `[shelf] ${e}`), ...light.parts.filter((p) => !base.has(p.name)).map((p) => `[shelf] ${p.name} is not in the full model`));
  l.total.hi.forEach((v, k) => { if (Math.abs(v - r.total.hi[k]) > 0.5 || Math.abs(l.total.lo[k] - r.total.lo[k]) > 0.5) problems.push(`[shelf] outline differs from the full model: ${l.total.lo} .. ${l.total.hi}`); });
  let most = l.triangles;
  for (const f of Object.keys(data.faults)) {
    const m = build({ detail: 'shelf', faults: { [f]: true } }), tris = m.parts.reduce((s, p) => s + p.indices.length / 3, 0); most = Math.max(most, tris);
    problems.push(...checkModel(m, lightBase).errors.map((e) => `[shelf ${f}] ${e}`));
  }
  if (most > shelfBudget) problems.push(`[shelf] ${most} triangles is over ${shelfBudget}`);
  console.log(`\nshelf version: ${light.parts.length} parts, ${l.triangles} triangles (at most ${most} with a fault)`);
  console.log(`${model.name}: ${model.parts.length} parts, ${r.triangles} triangles, built in ${ms.toFixed(0)} ms, ${size.map((v) => v.toFixed(2)).join(' x ')} mm`);
  assert(!problems.length, `\n${[...new Set(problems)].join('\n')}`);
  console.log('OK');
}
