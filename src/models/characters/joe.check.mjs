// Checks the finished files: node src/models/characters/joe.check.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { unpack } from './pack.js';
import { V } from './sculpt.js';
import { Q } from './rig.js';

const load = (f) => unpack(readFileSync(new URL(f, import.meta.url)));
const joe = await load('./joe.bin'), hands = await load('./joe-hands.bin');
const near = (v, want, by, what) => assert.ok(Math.abs(v - want) <= by, `${what}: ${v}, should be ${want} +- ${by}`);

function place(m, turns = {}, moves = {}) { // world place of every bone
  const out = [];
  m.bones.forEach((b, i) => { const p = out[b.parent], at = moves[b.name] ?? b.position, q = turns[b.name] ?? b.rotation; out[i] = p ? { at: V.add(p.at, Q.rot(p.q, at)), q: Q.mul(p.q, q) } : { at, q }; });
  return Object.fromEntries(m.bones.map((b, i) => [b.name, out[i]]));
}
const box = (parts) => { const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const p of parts) p.positions.forEach((v, i) => { lo[i % 3] = Math.min(lo[i % 3], v); hi[i % 3] = Math.max(hi[i % 3], v); }); return { lo, hi }; };

for (const m of [joe, hands]) {
  const names = m.bones.map((b) => b.name);
  assert.equal(new Set(names).size, names.length); assert.equal(new Set(m.parts.map((p) => p.name)).size, m.parts.length);
  m.bones.forEach((b, i) => { assert.ok(b.parent < i, `${b.name}: parent must come first`); near(Math.hypot(...b.rotation), 1, 1e-6, b.name); });
  for (const p of m.parts) {
    const n = p.positions.length / 3; let facing = 0;
    assert.match(p.name, /^[a-z0-9_]+$/); assert.match(p.material, /^[a-z0-9_]+$/);
    for (const [k, w, Kind] of [['positions', 3, Float32Array], ['normals', 3, Float32Array], ['uvs', 2, Float32Array], ['colors', 3, Float32Array], ['skinWeights', 4, Float32Array], ['skinIndices', 4, Uint16Array]]) {
      if (k === 'colors' && !p[k]) continue;
      assert.ok(p[k] instanceof Kind, `${p.name}.${k}`); assert.equal(p[k].length, n * w, `${p.name}.${k}`); assert.ok(p[k].every(Number.isFinite), `${p.name}.${k}`);
    }
    assert.ok(p.indices instanceof Uint32Array && p.indices.length % 3 === 0 && p.indices.every((i) => i < n), `${p.name}.indices`);
    assert.ok(p.skinIndices.every((i) => i < names.length), `${p.name}: bone index`);
    for (let i = 0; i < n; i++) {
      near(Math.hypot(...p.normals.subarray(3 * i, 3 * i + 3)), 1, 1e-3, `${p.name} normal`);
      near(p.skinWeights.subarray(4 * i, 4 * i + 4).reduce((a, b) => a + b), 1, 1e-5, `${p.name} weights`);
    }
    for (let t = 0; t < p.indices.length; t += 3) {
      const [a, b, c] = [0, 1, 2].map((k) => [...p.positions.subarray(3 * p.indices[t + k], 3 * p.indices[t + k] + 3)]);
      if (V.dot(V.cross(V.sub(b, a), V.sub(c, a)), p.normals.subarray(3 * p.indices[t], 3 * p.indices[t] + 3)) >= 0) facing++;
    }
    assert.ok(facing * 3 / p.indices.length > 0.94, `${p.name}: only ${(facing * 300 / p.indices.length).toFixed(1)} % of the triangles face out`);
  }
  for (const [g, sides] of Object.entries(m.grips)) for (const s of ['l', 'r']) {
    assert.equal(Object.keys(sides[s].rotations).length, 15, g);
    for (const [b, q] of Object.entries(sides[s].rotations)) { assert.ok(names.includes(b)); near(Math.hypot(...q), 1, 1e-4, `${g} ${b}`); }
    if (sides[s].socket) assert.ok(names.includes(sides[s].socket.bone));
  }
  for (const c of m.clips) for (const t of c.tracks) {
    const v = t.rotations ?? t.positions, w = t.rotations ? 4 : 3, L = t.times.length;
    assert.ok(names.includes(t.bone), t.bone); assert.equal(v.length, L * w); assert.ok(v.every(Number.isFinite));
    assert.ok(t.times[0] === 0 && t.times.every((x, i) => !i || x > t.times[i - 1])); near(t.times[L - 1], c.duration, 1e-3, `${c.name} ${t.bone} end`);
    if (w === 4) for (let i = 0; i < v.length; i += 4) near(Math.hypot(...v.slice(i, i + 4)), 1, 1e-3, `${c.name} ${t.bone}`);
    if (c.loop) { const a = v.slice(0, w), b = v.slice(-w), d = Math.abs(a.reduce((s, x, i) => s + x * b[i], 0)); w === 4 ? near(d, 1, 1e-4, `${c.name} ${t.bone} loop`) : a.forEach((x, i) => near(x, b[i], 1e-3, `${c.name} loop`)); }
  }
}

// sizes of a real man: 1.78 m tall (hair on top, 24 mm of sole below), hand about 19 cm long and 9 cm wide
const skull = box(joe.parts.filter((p) => p.name === 'head')), all = box(joe.parts);
near(skull.hi[1] - 0.024, 1.78, 0.02, 'height without shoes'); near(all.lo[1], 0, 0.004, 'sole on the floor');
const rest = place(hands), skin = hands.parts.find((p) => p.name === 'hand_l'), wrist = rest.hand_l.at;
const length = wrist[1] - box([skin]).lo[1]; near(length, 0.19, 0.012, 'hand length');
const clip = (n) => joe.clips.find((c) => c.name === n);
for (const n of ['idle', 'walk', 'reach', 'sit_down', 'sit_idle', 'stand_up', 'get_into_bed', 'sleep', 'get_out_of_bed']) assert.ok(clip(n), n);

// walking: the foot that is on the floor must stand still when Joe moves at walk.speed
const walk = clip('walk'), at = (t) => {
  const turns = {}, moves = {};
  for (const k of walk.tracks) { let i = 0; while (i < k.times.length - 2 && t >= k.times[i + 1]) i++; const v = k.rotations ?? k.positions, w = k.rotations ? 4 : 3, f = (t - k.times[i]) / (k.times[i + 1] - k.times[i]); let q = v.slice(i * w, i * w + w).map((x, j) => x + (v[(i + 1) * w + j] - x) * f); if (w === 4) { const l = Math.hypot(...q); q = q.map((x) => x / l); turns[k.bone] = q; } else moves[k.bone] = q; }
  return place(joe, turns, moves);
};
let slide = 0, low = 1;
for (let f = 0.12; f < 0.32; f += 0.02) { const a = at(f * walk.duration).foot_l.at, b = at((f + 0.02) * walk.duration).foot_l.at; slide = Math.max(slide, Math.abs((b[2] - a[2]) / (0.02 * walk.duration) + walk.speed)); low = Math.min(low, a[1]); }
assert.ok(slide < 0.08, `foot slides ${slide.toFixed(3)} m/s`);

const count = (m) => m.parts.reduce((s, p) => s + p.indices.length / 3, 0);
console.log(`ok. Joe: ${count(joe)} triangles, ${joe.parts.length} parts, ${joe.bones.length} bones, ${joe.clips.length} clips; hands: ${count(hands)} triangles, ${hands.parts.length} parts, ${hands.bones.length} bones. Height ${(skull.hi[1] - 0.024).toFixed(3)} m, hand ${(length * 1000).toFixed(0)} mm, foot slide ${slide.toFixed(3)} m/s, eyes at ${place(joe).eye_l.at[1].toFixed(3)} m.`);
