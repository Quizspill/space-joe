// Shared part checks for the tool models (same rules as ../phone.check.mjs). Used by the *.check.mjs files here.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TOOL_MATERIALS } from './materials.js';

const contract = readFileSync(new URL('../../CONTRACT.md', import.meta.url), 'utf8');
const ids = new Set([...[...contract.matchAll(/^\| `(\w+)` \|/gm)].map((m) => m[1]), ...Object.keys(TOOL_MATERIALS)]);

function toModel(part, i) {
  let [x, y, z] = part.positions.subarray(3 * i, 3 * i + 3);
  const [a, b, c] = part.rotation;
  [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
  [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)];
  [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)];
  return [x + part.position[0], y + part.position[1], z + part.position[2]].map((v) => v * 1000);
}
const newBox = () => ({ lo: [Infinity, Infinity, Infinity], hi: [-Infinity, -Infinity, -Infinity] });
const grow = (b, p) => p.forEach((v, k) => { b.lo[k] = Math.min(b.lo[k], v); b.hi[k] = Math.max(b.hi[k], v); });
export const size = (b) => b.hi.map((v, k) => v - b.lo[k]);
export const near = (got, want, tol, what) => got.forEach((v, k) => assert(Math.abs(v - want[k]) <= tol, `${what}: ${got} instead of ${want}`));

// unit: part names whose UVs must cover 0..1. Returns { boxes, total, triangles } in mm.
export function checkModel(model, { unit = [], quiet = false } = {}) {
  assert(model.name && typeof model.name === 'string');
  const names = new Set(), total = newBox(), boxes = {};
  let triangles = 0;
  for (const part of model.parts) {
    const { name, positions: p, normals: n, uvs, indices: ix } = part, count = p.length / 3;
    assert.match(name, /^[a-z0-9_]+$/); assert(!names.has(name), `duplicate name ${name}`); names.add(name);
    assert(ids.has(part.material), `${name}: unknown material ${part.material}`);
    assert(p instanceof Float32Array && n instanceof Float32Array && uvs instanceof Float32Array && ix instanceof Uint32Array, name);
    assert(count > 0 && Number.isInteger(count) && ix.length > 0 && ix.length % 3 === 0, name);
    assert.equal(n.length, p.length, name); assert.equal(uvs.length, count * 2, name);
    for (const a of [p, n, uvs, part.position, part.rotation]) assert(a.every(Number.isFinite), `${name}: NaN or Infinity`);
    assert(part.position.length === 3 && part.rotation.length === 3, name);
    assert(ix.every((i) => i < count), `${name}: index out of range`);
    for (let i = 0; i < count; i++) assert(Math.abs(Math.hypot(n[3 * i], n[3 * i + 1], n[3 * i + 2]) - 1) < 1e-3, `${name}: normal not unit length`);
    const weld = new Map(), id = (i) => { const k = [0, 1, 2].map((c) => Math.round(p[3 * i + c] * 1e7)).join(); if (!weld.has(k)) weld.set(k, weld.size); return weld.get(k); };
    const edges = new Map();
    let volume = 0;
    for (let f = 0; f < ix.length; f += 3) {
      const [a, b, c] = ix.subarray(f, f + 3), v = (i) => [p[3 * i] * 1e3, p[3 * i + 1] * 1e3, p[3 * i + 2] * 1e3];
      const A = v(a), B = v(b), C = v(c), u = B.map((q, k) => q - A[k]), w = C.map((q, k) => q - A[k]);
      const g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], area = Math.hypot(...g);
      volume += (A[0] * g[0] + A[1] * g[1] + A[2] * g[2]) / 6;
      if (area > 1e-5) for (const i of [a, b, c]) assert((g[0] * n[3 * i] + g[1] * n[3 * i + 1] + g[2] * n[3 * i + 2]) / area > 0.3, `${name}: normal disagrees with winding at ${A} (area ${area})`);
      for (const [i, j] of [[a, b], [b, c], [c, a]].map((e) => e.map(id))) if (i !== j) { const k = i < j ? `${i},${j}` : `${j},${i}`; edges.set(k, (edges.get(k) ?? 0) + (i < j ? 1 : -1)); }
    }
    const open = [...edges].filter(([, q]) => q), where = [...weld.keys()];
    assert.equal(open.length, 0, `${name}: ${open.length} open edges, first at ${open[0]?.[0].split(',').map((i) => where[i])}`);
    assert(volume > 0, `${name}: inside out`);
    if (unit.includes(name)) for (const k of [0, 1]) {
      const v = uvs.filter((_, i) => i % 2 === k), lo = Math.min(...v), hi = Math.max(...v);
      assert(Math.abs(lo) < 0.01 && Math.abs(hi - 1) < 0.01, `${name}: UVs must span 0..1, got ${lo}..${hi}`);
    }
    const box = boxes[name] = newBox();
    for (let i = 0; i < count; i++) { const q = toModel(part, i); grow(box, q); grow(total, q); }
    triangles += ix.length / 3;
    if (!quiet) console.log(`${name.padEnd(28)}${part.material.padEnd(22)}${String(ix.length / 3).padStart(6)} tris  ${size(box).map((v) => v.toFixed(1)).join(' x ')} mm`);
  }
  for (const u of unit) assert(names.has(u), `no part ${u}`);
  if (!quiet) console.log(`= ${model.name}: ${model.parts.length} parts, ${triangles} triangles, ${size(total).map((v) => v.toFixed(2)).join(' x ')} mm\n`);
  return { boxes, total, triangles };
}
