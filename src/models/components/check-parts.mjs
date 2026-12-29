// Shared self-check for part lists: fields, closed surfaces, winding, volume. Used by the component and board checks.
import assert from 'node:assert/strict';

// position + rotation (X, then Y, then Z), in millimetres
export function toModel(part, i) {
  let [x, y, z] = part.positions.subarray(3 * i, 3 * i + 3);
  const [a, b, c] = part.rotation;
  [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)];
  [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)];
  return [x + part.position[0], y + part.position[1], z + part.position[2]].map((v) => v * 1000);
}
// Bounding box { lo, hi, size } of parts in model space
export function boxOf(parts) {
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (const p of parts) for (let i = 0; i < p.positions.length / 3; i++) toModel(p, i).forEach((v, k) => { lo[k] = Math.min(lo[k], v); hi[k] = Math.max(hi[k], v); });
  return { lo, hi, size: hi.map((v, k) => v - lo[k]) };
}
// Returns a list of problems (empty = fine)
export function problems(parts) {
  const out = [], names = new Set();
  for (const part of parts) {
    const { name, positions: p, normals: n, uvs, indices: ix } = part, count = p.length / 3, bad = (s) => out.push(`${name}: ${s}`);
    if (!/^[a-z0-9_]+$/.test(name)) bad('name not snake_case');
    if (names.has(name)) bad('duplicate name'); names.add(name);
    if (!(p instanceof Float32Array && n instanceof Float32Array && uvs instanceof Float32Array && ix instanceof Uint32Array)) bad('array types');
    if (!count || ix.length % 3 || n.length !== p.length || uvs.length !== 2 * count || ix.some((i) => i >= count)) bad('array sizes');
    if (![p, n, uvs, part.position, part.rotation].every((a) => a.every(Number.isFinite))) { bad('NaN or Infinity'); continue; }
    let soft = 0;
    for (let i = 0; i < count; i++) if (Math.abs(Math.hypot(n[3 * i], n[3 * i + 1], n[3 * i + 2]) - 1) > 1e-3) soft++;
    if (soft) bad(`${soft} normals not unit length`);
    const weld = new Map(), at = [], id = new Uint32Array(count);
    for (let i = 0; i < count; i++) { const k = [0, 1, 2].map((c) => Math.round(p[3 * i + c] * 1e7)).join(); if (!weld.has(k)) { weld.set(k, weld.size); at.push(k); } id[i] = weld.get(k); }
    const edges = new Map(); let volume = 0, turned = 0, where = '';
    for (let f = 0; f < ix.length; f += 3) {
      const t = [ix[f], ix[f + 1], ix[f + 2]], [A, B, C] = t.map((i) => [p[3 * i] * 1e3, p[3 * i + 1] * 1e3, p[3 * i + 2] * 1e3]);
      const u = B.map((q, k) => q - A[k]), w = C.map((q, k) => q - A[k]), g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], area = Math.hypot(...g);
      volume += (A[0] * g[0] + A[1] * g[1] + A[2] * g[2]) / 6;
      if (area > 1e-5) for (const i of t) if ((g[0] * n[3 * i] + g[1] * n[3 * i + 1] + g[2] * n[3 * i + 2]) / area < 0.3) { turned++; where = A.map((v) => v.toFixed(2)).join(); }
      for (const [i, j] of [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]].map((e) => e.map((q) => id[q]))) if (i !== j) { const k = i < j ? i * 1e7 + j : j * 1e7 + i; edges.set(k, (edges.get(k) ?? 0) + (i < j ? 1 : -1)); }
    }
    if (turned) bad(`${turned} corners shade against their winding, e.g. ${where}`);
    const open = [...edges].filter(([, v]) => v);
    if (open.length) bad(`${open.length} open edges, e.g. ${at[Math.floor(open[0][0] / 1e7)]}`);
    if (!(volume > 0)) bad('inside out');
  }
  return out;
}
export function checkParts(label, parts) { const bad = problems(parts); assert.equal(bad.length, 0, `${label}:\n  ${bad.join('\n  ')}`); }
