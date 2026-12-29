// Self-check of every speaker's electronics: node src/models/boards/boards.check.mjs [id ...]
// Closed solids in every fault state, real board sizes, no short circuits in the copper, every part and point inside the speaker.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { problems, boxOf } from '../components/check-parts.mjs';
import { KINDS, itemPads } from '../components/footprints.js';
import { FAULTS } from './insides.js';
import { outlineOf } from './pcb.js';
import * as sheets from '../../data/devices/bluetooth-speakers.js';

const speakers = Object.values(sheets).find(Array.isArray), here = new URL('.', import.meta.url);
const ids = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(here).filter((f) => f.endsWith('.parts.js')).map((f) => f.slice(0, -9));
const inside = (o, x, y) => { let c = false; for (let i = 0, j = o.length - 1; i < o.length; j = i++) if ((o[i].y > y) !== (o[j].y > y) && x < (o[j].x - o[i].x) * (y - o[i].y) / (o[j].y - o[i].y) + o[i].x) c = !c; return c; };
const gap = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0; return Math.hypot(a[0] + t * dx - p[0], a[1] + t * dy - p[1]); };
const cross = (a, b, c, d) => { const s = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return s(a, b, c) * s(a, b, d) < 0 && s(c, d, a) * s(c, d, b) < 0; };

for (const id of ids) {
  const model = await import(`./${id}.js`), data = await import(`./${id}.parts.js`), { spec } = model, make = Object.values(model).find((v) => typeof v === 'function'), bad = [];
  const sheet = speakers.find((s) => s.id === `spk_${spec.id}`);
  assert(sheet, `${id}: no device sheet spk_${spec.id}`);
  const has = new Set(sheet.parts.map((p) => p.id));
  for (const u of [...data.units, ...data.cables]) if (!has.has(u.sheet)) bad.push(`${u.unit}: the sheet has no part ${u.sheet}`);
  let healthy;
  const variants = [{}, ...(model.VARIANTS ?? []).map((variant) => ({ variant }))];
  for (const v of variants) for (const faults of [[], ...FAULTS.map((f) => [f]), FAULTS]) {
    const { parts } = make({ faults, ...v });
    bad.push(...problems(parts).map((s) => `${faults.length > 1 ? 'all faults' : faults[0] ?? 'healthy'} ${v.variant ?? ''}: ${s}`));
    if (!faults.length && !v.variant) healthy = parts;
  }
  const half = [sheet.sizeMm.w, sheet.sizeMm.h, sheet.sizeMm.d].map((s) => s / 2), all = boxOf(healthy);
  if (all.hi.some((h, k) => h > half[k] + 0.01) || all.lo.some((l, k) => l < -half[k] - 0.01)) bad.push(`sticks out of the speaker: ${all.lo.map((n) => n.toFixed(1))} .. ${all.hi.map((n) => n.toFixed(1))}, half size ${half}`);
  for (const b of Object.values(model.specs ?? { spec }).flatMap((s) => s.boards)) {
    const { design, layout } = b, o = outlineOf(design), size = [0, 1].map((k) => { const l = o.map((p) => (k ? p.y : p.x)); return Math.max(...l) - Math.min(...l); });
    size.forEach((s, k) => { if (Math.abs(s - design.size[k]) > 1) bad.push(`${b.unit}: ${s.toFixed(1)} mm instead of ${design.size[k]}`); });
    const pads = layout.items.flatMap((it) => itemPads(it).map((p, i) => ({ ...p, n: it.nets[i] ?? 'GND', ref: it.ref })));
    for (const p of pads) if (!inside(o, p.x, p.y)) bad.push(`${b.unit} ${p.ref}: pad outside the board`);
    for (const it of layout.items) if (spec.boards.includes(b) && KINDS[it.kind].own && !healthy.some((p) => p.unit === b.unit && p.name.startsWith(`${b.unit}_${it.ref.toLowerCase()}`)) && !KINDS[it.kind].bare && !b.skip?.includes(it.ref)) bad.push(`${b.unit}: ${it.ref} is not in the model`);
    // copper: tracks of different nets never touch each other or a foreign pad
    const segs = layout.tracks.flatMap((t) => Array.from({ length: t.p.length / 2 - 1 }, (_, i) => ({ n: t.n, s: t.s, w: t.w, a: t.p.slice(2 * i, 2 * i + 2), b: t.p.slice(2 * i + 2, 2 * i + 4) })));
    for (let i = 0; i < segs.length; i++) for (let j = 0; j < i; j++) { const p = segs[i], q = segs[j]; if (p.n !== q.n && p.s === q.s && (cross(p.a, p.b, q.a, q.b) || Math.min(gap(p.a, q.a, q.b), gap(p.b, q.a, q.b), gap(q.a, p.a, p.b), gap(q.b, p.a, p.b)) < 0.19)) bad.push(`${b.unit}: ${p.n} touches ${q.n} near ${p.a}`); }
    for (const v of layout.vias) for (const p of segs) if (p.n !== v[2] && gap(v, p.a, p.b) < 0.29) bad.push(`${b.unit}: via of ${v[2]} touches ${p.n} near ${v}`);
  }
  const loose = JSON.stringify(data, (k, v) => (typeof v === 'number' && !Number.isFinite(v) ? 'NOT A NUMBER' : v));
  if (loose.includes('NOT A NUMBER')) bad.push('a number in the parts file is broken');
  for (const [list, need] of [['plugs', ['position', 'out', 'rest', 'joint']], ['testPoints', ['position', 'normal', 'net', 'expect']], ['ports', ['mouth', 'out']], ['switches', ['position', 'push']], ['solder', ['position', 'normal', 'net']], ['units', ['unit', 'sheet']]]) for (const q of data[list]) for (const n of need) if (q[n] === undefined || q[n] === null) bad.push(`${list} ${q.name ?? q.unit}: ${n} is missing`);
  if (data.switches.length + (spec.elsewhere ?? 0) !== sheet.buttons.length) bad.push(`${data.switches.length} switches for ${sheet.buttons.length} buttons`);
  assert.equal(bad.length, 0, `${id}: ${bad.length} problems\n  ${[...new Set(bad)].slice(0, 40).join('\n  ')}`);
  console.log(`${id}: ${healthy.length} parts, ${healthy.reduce((s, p) => s + p.indices.length / 3, 0)} triangles, ${data.testPoints.length} test points, ${data.solder.length} hand-soldered joints, ${data.plugs.length} plugs: ok`);
}
