// Self-check of the lighter tool versions: node src/models/tools/light.check.mjs
import assert from 'node:assert/strict';
import { checkModel } from './check-model.mjs';
import { toTriangle } from './thin.mjs';
import { light as lighten, lightKey } from './light.js';
import { LIGHT_ERROR_MM as ERROR, LISTS } from './light-data.js';
import { all } from './light.models.mjs';

let full = 0, light = 0, ms = 0, lists = 0, worst = [0, ''];
function check(model) {
  const t = performance.now(), l = lighten(model); ms += performance.now() - t;
  const a = checkModel(model, { quiet: true }), b = checkModel(l, { quiet: true });
  l.parts.forEach((p, i) => {
    assert.equal(LISTS[lightKey(model, p)]?.[0], p.positions.length / 3, `${p.name}: out of date, run light.bake.mjs`); lists++;
    const o = model.parts[i], at = (q, j) => [q[3 * j] * 1e3, q[3 * j + 1] * 1e3, q[3 * j + 2] * 1e3];
    assert.deepEqual([p.name, p.material, p.position, p.rotation], [o.name, o.material, o.position, o.rotation]);
    const T = []; for (let f = 0; f < p.indices.length; f += 3) T.push([0, 1, 2].map((k) => at(p.positions, p.indices[f + k])));
    const n = o.positions.length / 3, step = Math.max(1, Math.floor(n / 100)); // 100 corners of the full part, spread out
    for (let j = 0; j < n; j += step) { const q = at(o.positions, j); let d = Infinity; for (const f of T) d = Math.min(d, toTriangle(q, ...f)[0]); if (d > worst[0]) worst = [d, p.name]; }
  });
  console.log(`${`${model.name} ${model.wear ?? ''}`.padEnd(26)}${String(a.triangles).padStart(7)} -> ${String(b.triangles).padStart(6)}`);
  full += a.triangles; light += b.triangles;
}
all().forEach(check);
assert.equal(lists, Object.keys(LISTS).length, 'left-over lists, run light.bake.mjs');
console.log(`all: ${full} -> ${light} triangles, ${ms.toFixed(0)} ms; largest distance moved ${worst[0].toFixed(3)} mm (${worst[1]})`);
assert(worst[0] <= ERROR + 0.001, 'moved too far');
console.log('OK');
