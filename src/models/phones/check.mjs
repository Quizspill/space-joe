// Self-check of every phone model: node src/models/phones/check.mjs [id]
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { buildPhoneModel, phoneFaults } from './phone-model.js';

function meshProblems({ name, positions: p, normals: n, uvs, indices: ix }, seams) {
  const count = p.length / 3, out = [];
  assert(count > 0 && ix.length % 3 === 0 && n.length === p.length && uvs.length === count * 2 && p.every(Number.isFinite) && n.every(Number.isFinite) && uvs.every(Number.isFinite), `${name}: broken arrays`);
  for (let i = 0; i < count; i++) if (Math.abs(Math.hypot(n[3 * i], n[3 * i + 1], n[3 * i + 2]) - 1) > 2e-3) { out.push('normal not unit length'); break; }
  const weld = new Map(), id = (i) => { const k = `${Math.round(p[3 * i] * 1e6)},${Math.round(p[3 * i + 1] * 1e6)},${Math.round(p[3 * i + 2] * 1e6)}`; let v = weld.get(k); if (v === undefined) weld.set(k, v = weld.size); return v; };
  const edges = new Map(); let volume = 0, bad = 0, first;
  for (let f = 0; f < ix.length; f += 3) {
    const t = [ix[f], ix[f + 1], ix[f + 2]], [A, B, C] = t.map((i) => [p[3 * i] * 1e3, p[3 * i + 1] * 1e3, p[3 * i + 2] * 1e3]), u = B.map((q, k) => q - A[k]), w = C.map((q, k) => q - A[k]), g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], area = Math.hypot(...g);
    volume += (A[0] * g[0] + A[1] * g[1] + A[2] * g[2]) / 6;
    if (area > 1e-3) for (const i of t) if ((g[0] * n[3 * i] + g[1] * n[3 * i + 1] + g[2] * n[3 * i + 2]) / area < 0.1) { bad++; first ??= A; }
    const e = t.map(id); for (const [i, j] of [[e[0], e[1]], [e[1], e[2]], [e[2], e[0]]]) if (i !== j) { const k = i < j ? `${i}_${j}` : `${j}_${i}`; edges.set(k, (edges.get(k) ?? 0) + (i < j ? 1 : -1)); }
  }
  const open = [...edges].filter(([, k]) => k), at = [...weld.keys()];
  if (seams) for (const [k, v] of open) { const [a, b] = k.split('_').map((i) => at[i]), q = a < b ? `${a}|${b}` : `${b}|${a}`; seams.set(q, (seams.get(q) ?? 0) + (a < b ? v : -v)); }
  else if (open.length) out.push(`${open.length} open edges at ${at[open[0][0].split('_')[0]]}`);
  if (!seams && volume <= 0) out.push('inside out');
  if (bad > 6 + ix.length * 0.004) out.push(`${bad} normals disagree, first at ${first}`);
  return out;
}
const tris = (m) => m.parts.reduce((s, p) => s + p.indices.length / 3, 0);
const only = process.argv[2];
for (const file of readdirSync(new URL('specs/', import.meta.url)).filter((f) => !only || f === `${only}.js`)) {
  const { spec: P } = await import(`./specs/${file}`), problems = [];
  const run = (label, options) => {
    const m = buildPhoneModel(P, options), seams = new Map(), names = new Set();
    for (const p of m.parts) {
      if (names.has(p.name)) problems.push(`${label}: name used twice: ${p.name}`); names.add(p.name);
      if (!p.home || !(p.home.slot || p.home.hole || p.home.joint)) problems.push(`${label}: ${p.name} belongs nowhere`);
      for (const q of meshProblems(p, /^(frame|antenna_band_\w+)$/.test(p.name) ? seams : null)) problems.push(`${label}: ${p.name}: ${q}`);
    }
    if ([...seams.values()].some(Boolean)) problems.push(`${label}: frame is not sealed`);
    return m;
  };
  const m = run('healthy'), box = [[1e9, 1e9, 1e9], [-1e9, -1e9, -1e9]];
  for (const p of m.parts.filter((q) => /^(frame|cover_glass|back_glass)$/.test(q.name))) for (let i = 0; i < p.positions.length; i += 3) for (let k = 0; k < 3; k++) { const v = (p.positions[i + k] * (p.rotation[1] && k !== 1 ? -1 : 1) + p.position[k]) * 1000; box[0][k] = Math.min(box[0][k], v); box[1][k] = Math.max(box[1][k], v); }
  [P.size.w, P.size.h, P.size.d + (P.back.hump?.[2] ?? P.back.dome?.high ?? 0)].forEach((v, k) => assert(Math.abs(box[1][k] - box[0][k] - v) < 0.05, `${P.id}: size ${box[1][k] - box[0][k]} instead of ${v}`));
  const tray = m.parts.find((p) => p.name === 'sim_tray'), sim = P.sides.sim;
  if (tray) { // the drawer lies where the card reader waits for it, not at the height of the board
    const [a, b] = tray.rotation, v = tray.positions, zs = []; for (let i = 0; i < v.length; i += 3) if (v[i + 2] < -0.004) zs.push((a ? v[i + 1] * Math.sin(a) : -v[i] * Math.sin(b)) * 1000 + sim.z);
    const mid = (Math.min(...zs) + Math.max(...zs)) / 2; if (Math.abs(mid - sim.z - (sim.lift ?? 0)) > 0.01) problems.push(`SIM drawer at ${mid}, its reader at ${sim.z + (sim.lift ?? 0)}`);
  }
  for (const f of phoneFaults()) run(f, { faults: [f] });
  const mid = run('mid', { mid: true }), all = new Map(m.parts.map((p) => [p.name, JSON.stringify(p.home)])); // the lighter pieces must be able to stand in for the full ones
  for (const p of mid.parts) if (all.get(p.name) !== JSON.stringify(p.home)) problems.push(`mid: ${p.name} is not in the full version`);
  if (tris(mid) > tris(m) * 0.6) problems.push(`mid version has ${tris(mid)} triangles`);
  const far = run('far', { far: true }); if (tris(far) > 20000) problems.push(`far version has ${tris(far)} triangles`);
  const slots = new Set(m.parts.map((p) => p.home.slot ?? p.home.hole ?? p.home.joint));
  for (const s of ['case', 'screen', ...(P.back.solid ? [] : ['back_glass']), 'battery', 'board', 'port', 'ram', 'storage', 'power_chip', 'charge_chip', 'rear_camera', 'front_camera']) if (!slots.has(s)) problems.push(`no part ${s}`);
  // every cable ends in a socket, and every variant shows its own chips
  for (const c of P.inside.cables) if (!slots.has(c.joint)) problems.push(`no cable ${c.joint}`);
  for (const v of P.variants) for (const c of Object.keys(P.colours)) if (!buildPhoneModel(P, { variant: v.id, colour: c, far: true }).parts.some((p) => p.tint === P.colours[c].back)) problems.push(`colour ${c} does not show`);
  console.log(`${P.id}: ${m.parts.length} parts, ${tris(m)} triangles, mid ${tris(mid)}, far ${tris(far)}`);
  problems.slice(0, 40).forEach((q) => console.log('  ' + q));
  if (problems.length) process.exitCode = 1;
}
