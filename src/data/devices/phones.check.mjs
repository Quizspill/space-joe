// Self-check of the phone data against the 3D specs and names: node src/data/devices/phones.check.mjs
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { names } from '../names.js';
import { phones, phoneFaultTypes } from './phones.js';
import { phoneFaults, buildPhoneModel } from '../../models/phones/phone-model.js';
import { phoneWorldModel, repairTable, slotsOf } from '../../models/phones/repair-plan.js';

// Real makers and product names. They may stand only inside web addresses of the research file.
const FORBIDDEN = ['apple', 'iphone', 'ipad', 'ios', 'samsung', 'galaxy', 'google', 'pixel', 'xiaomi', 'redmi', 'poco', 'motorola', 'moto', 'razr', 'qualcomm', 'snapdragon', 'broadcom', 'cirrus', 'kioxia', 'micron', 'hynix', 'exynos', 'tensor', 'mediatek', 'dimensity', 'skyworks', 'qorvo', 'magsafe', 'gorilla', 'android', 'ifixit', 'gsmarena', 'sandisk', 'murata'];
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8'), specs = readdirSync(new URL('../../models/phones/specs/', import.meta.url)), sheetText = read('../../../research/devices/phones.md');
const texts = { 'phones.js': read('./phones.js'), 'names.js': read('../names.js'), 'textures': read('../../materials/phones.js'), prints: read('../../models/phones/prints.js'), 'research file': sheetText.replace(/https?:\/\/\S+/g, ''), ...Object.fromEntries(specs.map((f) => [f, read(`../../models/phones/specs/${f}`)])) };
for (const [file, t] of Object.entries(texts)) for (const w of FORBIDDEN) assert(!new RegExp(`(?<![a-z])${w}(?![a-z])`, 'i').test(t), `real name "${w}" in ${file}`);

assert.equal(phones.length, specs.length, 'every finished 3D phone or tablet has one sheet');
assert.deepEqual(Object.keys(phoneFaultTypes).filter((k) => k !== 'loose_plug').sort(), phoneFaults().filter((k) => k !== 'punctured').sort(), 'fault types and damage looks differ');
for (const s of phones) {
  const { spec } = await import(`../../models/phones/specs/${s.model}.js`), at = (x) => `${s.id}.${x}`, name = names.companies[s.company]?.devices?.[s.model];
  assert(name?.name && name.short && name.modelNumber, at('name')); assert(sheetText.includes(`${name.name} (`), at('no sheet in the research file'));
  const tablet = s.kind === 'tablet'; for (const [k, lo, hi] of tablet ? [['w', 110, 240], ['h', 180, 340], ['d', 4.5, 30]] : [['w', 55, 85], ['h', 110, 175], ['d', 5, 12]]) assert(s.sizeMm[k] >= lo && s.sizeMm[k] <= hi, at(k));
  const density = s.weightG / (s.sizeMm.w * s.sizeMm.h * s.sizeMm.d / 1000); assert(density > (tablet ? 0.8 : 1.5) && density < 2.7, at(`density ${density}`));
  assert(s.price.broken[0] < s.price.broken[1] && s.price.broken[1] < s.price.usedWorking[1] && s.price.usedWorking[0] < s.price.usedWorking[1] && s.price.usedWorking[1] < s.price.new, at('price order'));
  // up to 1090: silicon-carbon cells of 2025 and 2026 are denser, and our floor plates leave them a little less room than the real ones
  const wh = s.battery.mAh / 1000 * s.battery.volts, areaOf = (a) => Math.abs(a.reduce((n, p, i) => { const q = a[(i + 1) % a.length]; return n + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, more = spec.inside.battery.more ?? [], area = [spec.inside.battery.outline, ...(more[0]?.[0].length ? more : [more])].reduce((n, a) => n + areaOf(a), 0), litres = area * (spec.inside.battery.z[1] - spec.inside.battery.z[0]) / 1e6;
  assert(wh / litres > 380 && wh / litres < 1090, at(`battery ${Math.round(wh / litres)} Wh per litre does not fit its cell`));
  assert(Math.abs(s.faults.reduce((n, f) => n + f.weight, 0) - 100) < 1e-6, at('fault weights')); for (const f of s.faults) assert(phoneFaultTypes[f.type] && f.fix && f.tier >= 1 && f.tier <= 4, at(f.type));
  assert.deepEqual(s.variants.filter((v) => v.kind === 'colour').map((v) => v.id), Object.keys(spec.colours), at('colours')); for (const v of s.variants) if (v.hex) assert.match(v.hex, /^#[0-9a-f]{6}$/);
  assert(s.look.length > 200 && Object.keys(s.sources).length && Object.keys(s.unverified).length, at('look, sources, unverified'));
  for (const group of Object.values(s.sources)) for (const n of group) assert(new RegExp(`^\\| ${n} \\|`, 'm').test(sheetText), at(`source ${n} is not in the research file`));

  // the repair rules, the sheet and the 3D model name the same things
  const T = repairTable(spec), M = phoneWorldModel(spec), parts = M.build({ faults: [], colour: s.variants[0].id }), seen = { slot: new Set(), hole: new Set(), joint: new Set() }, num = (id, n) => (n === 1 ? [id] : Array.from({ length: n }, (_, i) => `${id}_${i + 1}`));
  for (const p of parts) { const [k] = Object.keys(p.home); seen[k].add(p.home[k]); }
  assert.deepEqual([...seen.slot].sort(), s.parts.flatMap((p) => num(p.id, p.count)).sort(), at('parts')); assert.deepEqual([...seen.hole].sort(), s.screws.flatMap((q) => num(q.id, q.count)).sort(), at('screws')); assert.deepEqual([...seen.joint].sort(), Object.keys(T.joints).sort(), at('cables'));
  assert.deepEqual(Object.keys(M.holes).sort(), [...seen.hole].sort()); assert.deepEqual(Object.keys(T.screws).sort(), s.screws.map((q) => q.id).sort()); assert.deepEqual(Object.keys(T.parts).sort(), slotsOf(spec).filter((k) => k !== 'case').sort());
  for (const [id, p] of Object.entries(T.parts)) { assert(p, at(`no rule for ${id}`)); for (const u of [p.on, ...(p.under ?? [])].filter(Boolean)) assert(T.parts[u], at(`${id} lies under unknown ${u}`)); for (const slot of num(id, s.parts.find((q) => q.id === id).count)) if (M.points[slot]) assert.equal(M.points[slot].length, p.bond[1], at(`pry points of ${slot}`)); }
  for (const j of Object.values(T.joints)) assert(T.parts[j.from] && T.parts[j.to], at(`cable ${j.from} to ${j.to}`));
  for (const p of [...Object.values(M.test), ...Object.values(M.joints).map((j) => j.at), ...s.buttons.map((b) => M.buttons[b].at)]) assert(p.length === 3 && p.every(Number.isFinite), at('a point is missing'));
  for (const v of spec.variants) buildPhoneModel(spec, { variant: v.id, far: true });
}
console.log(`phones: ok (${phones.length} models, ${phones.reduce((n, s) => n + s.variants.filter((v) => v.kind === 'colour').length * (1 + s.variants.filter((v) => v.kind === 'revision').length), 0)} versions)`);
