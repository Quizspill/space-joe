// Self-check of the phone model: node src/models/phone.check.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildPhone } from './phone.js';

const t0 = performance.now(), phone = buildPhone(), ms = performance.now() - t0;
const contract = readFileSync(new URL('../CONTRACT.md', import.meta.url), 'utf8');
const ids = new Set([...contract.matchAll(/^\| `(\w+)` \|/gm)].map((m) => m[1]));
assert(ids.size > 10, 'could not read the material list from CONTRACT.md');
ids.add('contact_gold'); // added Dec 29, 2026 by the lead, with the PBR agent
// these parts have buried faces that are shaded like the surface next to them on purpose (see geometry.js slab)
const BURIED = /^(display_panel|display_border|display_gasket|front_camera_plate|front_sensor_window)$/;

// position + rotation (X, then Y, then Z), in millimetres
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
const size = (b) => b.hi.map((v, k) => v - b.lo[k]);

assert.equal(typeof phone.name, 'string');
const names = new Set(), total = newBox(), boxes = {};
let triangles = 0;
const seams = []; // open edges of the frame and its moulded-in bands: they must close each other, or face the inside
for (const part of phone.parts) {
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

  // closed surface (every edge used once each way), winding agrees with the normals, positive volume
  const weld = new Map(), id = (i) => {
    const k = [0, 1, 2].map((c) => Math.round(p[3 * i + c] * 1e7)).join();
    if (!weld.has(k)) weld.set(k, weld.size);
    return weld.get(k);
  };
  const edges = new Map();
  let volume = 0;
  for (let f = 0; f < ix.length; f += 3) {
    const [a, b, c] = ix.subarray(f, f + 3), v = (i) => [p[3 * i] * 1e3, p[3 * i + 1] * 1e3, p[3 * i + 2] * 1e3];
    const A = v(a), B = v(b), C = v(c), u = B.map((q, k) => q - A[k]), w = C.map((q, k) => q - A[k]);
    const g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    volume += (A[0] * g[0] + A[1] * g[1] + A[2] * g[2]) / 6;
    const area = Math.hypot(...g);
    if (area > 1e-6) for (const i of [a, b, c]) {
      assert((g[0] * n[3 * i] + g[1] * n[3 * i + 1] + g[2] * n[3 * i + 2]) / area > (BURIED.test(name) ? -0.01 : 0.3), `${name}: normal disagrees with winding at ${A}`);
    }
    for (const [i, j] of [[a, b], [b, c], [c, a]].map((e) => e.map(id))) if (i !== j) {
      const k = i < j ? `${i},${j}` : `${j},${i}`;
      edges.set(k, (edges.get(k) ?? 0) + (i < j ? 1 : -1));
    }
  }
  const open = [...edges].filter(([, n]) => n), at = [...weld.keys()];
  if (/^(frame|antenna_band_\w+)$/.test(name)) for (const [k, n] of open) seams.push([k.split(',').map((i) => at[i]), n]);
  else assert.equal(open.length, 0, `${name}: ${open.length} open edges`);
  assert(volume > 0, `${name}: inside out`);

  const box = boxes[name] = newBox();
  for (let i = 0; i < count; i++) { const q = toModel(part, i); grow(box, q); grow(total, q); }
  triangles += ix.length / 3;
  console.log(`${name.padEnd(28)}${part.material.padEnd(22)}${String(ix.length / 3).padStart(6)} tris`);
}

const near = (got, want, tol, what) => got.forEach((v, k) => assert(Math.abs(v - want[k]) <= tol, `${what}: ${got} instead of ${want}`));
const sealed = new Map();
for (const [[a, b], n] of seams) { const k = a < b ? `${a}|${b}` : `${b}|${a}`; sealed.set(k, (sealed.get(k) ?? 0) + (a < b ? n : -n)); }
const inside = (key) => key.split('|').every((p) => { const [x, y] = p.split(',').map((v) => Math.abs(v) / 1e4); return x <= 71.5 / 2 - 2.49 && y <= 147 / 2 - 2.49; });
assert(seams.length > 0 && [...sealed].every(([k, n]) => n === 0 || inside(k)), 'the frame has an opening that is not on its inner side');
near(size(boxes.frame), [71.5, 147, 6.7], 0.01, 'frame size');
near([boxes.cover_glass.hi[2] - boxes.back_glass.lo[2]], [7.8], 0.01, 'thickness glass to glass');
near(size(total), [72.34, 147, 10.55], 0.01, 'whole phone'); // buttons stand out 0.42 a side, camera 1.7 + 1.05
assert(triangles <= 150000, `${triangles} triangles is over budget`);
const uvOf = (name) => phone.parts.find((q) => q.name === name).uvs;
const span01 = new Set(['glass_back', 'display_panel', 'lens_glass', 'flash_lens', 'cover_glass', 'display_border', 'camera_plateau_glass', 'sensor_window']);
for (const { name, material } of phone.parts) for (const k of [0, 1]) {
  if (!span01.has(material) && !(material === 'lens_ring' && k === 0)) continue;
  const v = uvOf(name).filter((_, i) => i % 2 === k), lo = Math.min(...v), hi = Math.max(...v);
  assert(Math.abs(lo) < 3e-3 && Math.abs(hi - 1) < 3e-3, `${name}: UVs must span 0..1, got ${lo}..${hi}`);
}
console.log(`\n${phone.name}: ${phone.parts.length} parts, ${triangles} triangles, built in ${ms.toFixed(0)} ms`);
console.log(`bounding box ${size(total).map((v) => v.toFixed(2)).join(' x ')} mm\nOK`);
