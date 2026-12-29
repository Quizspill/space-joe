// Shared self-check for the room models (same tests as ../phone.check.mjs, for many parts). Used by the *.check.mjs files.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ROOM_MATERIALS } from './materials.js';

const contract = readFileSync(new URL('../../CONTRACT.md', import.meta.url), 'utf8');
const ids = new Set([...[...contract.matchAll(/^\| `(\w+)` \|/gm)].map((m) => m[1]), ...Object.keys(ROOM_MATERIALS)]);
const sheets = new WeakMap(); // shared shapes are only checked once

function shape(name, { positions: p, normals: n, uvs, indices: ix }, open) {
  const count = p.length / 3;
  assert(p instanceof Float32Array && n instanceof Float32Array && uvs instanceof Float32Array && ix instanceof Uint32Array, name);
  assert(count > 0 && Number.isInteger(count) && ix.length > 0 && ix.length % 3 === 0, `${name}: empty`);
  assert(n.length === p.length && uvs.length === count * 2, name);
  for (const a of [p, n, uvs]) assert(a.every(Number.isFinite), `${name}: NaN or Infinity`);
  assert(ix.every((i) => i < count), `${name}: index out of range`);
  for (let i = 0; i < count; i++) assert(Math.abs(Math.hypot(n[3 * i], n[3 * i + 1], n[3 * i + 2]) - 1) < 1e-3, `${name}: normal not unit length`);
  const weld = new Map(), key = Array.from({ length: count }, (_, i) => {
    const k = [0, 1, 2].map((c) => Math.round(p[3 * i + c] * 1e5)).join();
    if (!weld.has(k)) weld.set(k, weld.size);
    return weld.get(k);
  });
  const edges = new Map();
  let volume = 0, wrong = 0, area = 0;
  for (let f = 0; f < ix.length; f += 3) {
    const t = ix.subarray(f, f + 3), [A, B, C] = [...t].map((i) => [p[3 * i], p[3 * i + 1], p[3 * i + 2]].map((v) => v * 1e3));
    const u = B.map((q, k) => q - A[k]), w = C.map((q, k) => q - A[k]), g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], a = Math.hypot(...g);
    volume += (A[0] * g[0] + A[1] * g[1] + A[2] * g[2]) / 6; area += a;
    if (a > 1e-3 && [0, 1, 2].reduce((s, k) => s + g[k] * (n[3 * t[0] + k] + n[3 * t[1] + k] + n[3 * t[2] + k]), 0) < 0) wrong += a;
    for (let e = 0; e < 3; e++) {
      const i = key[t[e]], j = key[t[(e + 1) % 3]];
      if (i !== j) { const k = i < j ? i * 1e7 + j : j * 1e7 + i; edges.set(k, (edges.get(k) ?? 0) + (i < j ? 1 : -1)); }
    }
  }
  assert(wrong / area < 1e-3, `${name}: ${(100 * wrong / area).toFixed(2)} % of the surface faces the wrong way`);
  if (!open) {
    const bad = [...edges.values()].filter(Boolean).length;
    assert(bad === 0, `${name}: ${bad} open edges`);
    assert(volume > 0, `${name}: inside out`);
  }
}

/** Bounding box (metres) of the parts whose name matches. */
export function boxOf(parts, test = /./) {
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity], hit = parts.filter((q) => test.test(q.name));
  assert(hit.length, `no part matches ${test}`);
  for (const { positions: p, position, rotation: [a, b, c] } of hit) for (let i = 0; i < p.length; i += 3) {
    let [x, y, z] = [p[i], p[i + 1], p[i + 2]];
    [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
    [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)];
    [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)];
    [x, y, z].forEach((v, k) => { lo[k] = Math.min(lo[k], v + position[k]); hi[k] = Math.max(hi[k], v + position[k]); });
  }
  return { lo, hi, size: hi.map((v, k) => v - lo[k]) };
}

/** Checks every part; open = names of surfaces that are single-sided on purpose. Returns counts per room. */
export function checkParts(model, { open = /^$/, list = process.argv.includes('--list') } = {}) {
  const names = new Set(), rooms = {};
  assert.equal(typeof model.name, 'string');
  for (const part of model.parts) {
    assert.match(part.name, /^[a-z0-9_]+$/); assert(!names.has(part.name), `duplicate name ${part.name}`); names.add(part.name);
    assert(ids.has(part.material), `${part.name}: unknown material ${part.material}`);
    assert(part.position.length === 3 && part.rotation.length === 3 && [...part.position, ...part.rotation].every(Number.isFinite), `${part.name}: bad place`);
    if (!sheets.has(part.positions)) { shape(part.name, part, open.test(part.name)); sheets.set(part.positions, 1); }
    const r = rooms[part.room ?? 'model'] ??= { parts: 0, triangles: 0, shapes: new Set(), kB: 0, materials: new Set() };
    r.parts++; r.triangles += part.indices.length / 3; r.materials.add(part.material);
    if (!r.shapes.has(part.positions)) { r.shapes.add(part.positions); r.kB += (part.positions.length * 32 / 3 + part.indices.length * 4) / 1024; }
    if (list) console.log(`${part.name.padEnd(36)}${part.material.padEnd(20)}${String(part.indices.length / 3).padStart(7)}`);
  }
  console.log(`\n${model.name}`);
  for (const [r, q] of Object.entries(rooms)) console.log(`${r.padEnd(14)}${String(q.parts).padStart(5)} parts ${String(q.shapes.size).padStart(4)} shapes ${String(q.materials.size).padStart(3)} materials ${String(q.triangles).padStart(8)} triangles ${String(Math.round(q.kB)).padStart(6)} kB`);
  return rooms;
}

export const near = (got, want, tol, what) => assert(got.every((v, k) => want[k] === null || Math.abs(v - want[k]) <= tol), `${what}: ${got.map((v) => v.toFixed(3))} instead of ${want}`);

/**
 * Walking test: spreads from the spawn point over a 5 cm grid for a body of the given radius, and proves that every
 * goal can be reached. floors = [{ polygon }], blocks = [{ polygon }], both [x, z] corner lists in metres.
 */
export function walkTest({ floors, blocks, spawn, goals, radius = 0.22 }) {
  const inside = ([x, z], poly) => poly.reduce((c, [ax, az], i) => { const [bx, bz] = poly[(i + 1) % poly.length]; return (az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax ? !c : c; }, false);
  const gap = ([x, z], poly) => Math.min(...poly.map(([ax, az], i) => { const [bx, bz] = poly[(i + 1) % poly.length], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); return Math.hypot(ax + t * dx - x, az + t * dz - z); }));
  const ring = Array.from({ length: 12 }, (_, i) => [radius * Math.cos(i * Math.PI / 6), radius * Math.sin(i * Math.PI / 6)]);
  const free = (p) => ring.every(([a, b]) => floors.some((f) => inside([p[0] + a, p[1] + b], f.polygon))) && blocks.every((b) => !inside(p, b.polygon) && gap(p, b.polygon) >= radius);
  const step = 0.05, cell = (p) => p.map((v) => Math.round(v / step)), seen = new Set([cell(spawn).join()]), todo = [cell(spawn)];
  assert(free(spawn), 'the spawn point is blocked');
  while (todo.length) {
    const [i, j] = todo.pop();
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = [i + a, j + b], k = q.join(); if (!seen.has(k) && free(q.map((v) => v * step))) { seen.add(k); todo.push(q); } }
  }
  for (const [name, p] of Object.entries(goals)) assert(seen.has(cell(p).join()), `cannot walk to ${name} at ${p}`);
  console.log(`walking: ${Object.keys(goals).length} goals reached, ${(seen.size * step * step).toFixed(1)} m2 of free floor`);
}
