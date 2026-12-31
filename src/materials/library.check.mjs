// Self-check for the material library. Run from anywhere: node src/materials/library.check.mjs [folder for PNGs]
// Quick run on some groups only: ONLY='pulse14|pulse16nectar$' node src/materials/library.check.mjs. Before a stage report, run it whole.
// Text needs a real browser canvas, so this starts headless Chromium (Playwright) on a private local server.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOOL_MATERIALS } from '../models/tools/materials.js';
import { buildSquareLoop } from '../models/speakers/squareLoop.js';
import { buildNibble2 } from '../models/speakers/nibble2.js';
import { buildBigPuck } from '../models/speakers/bigPuck.js';
import { buildSquareLoopInsides } from '../models/boards/squareLoop.js';
import { buildNibble2Insides } from '../models/boards/nibble2.js';
import * as SL from '../models/speakers/squareLoop.parts.js';
import * as N2 from '../models/speakers/nibble2.parts.js';
import * as BP from '../models/speakers/bigPuck.parts.js';
import * as LP from '../models/speakers/loudbarPint.parts.js';
import { buildLoudbarPint } from '../models/speakers/loudbarPint.js';
import { buildLoudbarPintInsides } from '../models/boards/loudbarPint.js';
import { buildBigPuckInsides } from '../models/boards/bigPuck.js';
import { FAULTS } from '../models/boards/insides.js';
import { buildGarage } from '../models/garage/garage.js';
import { buildHouse } from '../models/house/house.js';
import { buildStreet } from '../models/house/street.js';
import { phones } from '../data/devices/phones.js';
import { buildPhoneModel, phoneFaults } from '../models/phones/phone-model.js';

const root = fileURLToPath(new URL('../../', import.meta.url)), outDir = process.argv[2], only = new RegExp(process.env.ONLY ?? '');
const contract = await readFile(join(root, 'src/CONTRACT.md'), 'utf8');
const ids = [...contract.matchAll(/^\| `([a-z_]+)` \|/gm)].map((m) => m[1]);
if (ids.length < 18) throw new Error(`Only found ${ids.length} material ids in CONTRACT.md`);
const usedBy = (...models) => [...new Set(models.flatMap((m) => m.parts.map((p) => p.material)))];
const speaker = (shell, faults, insides) => usedBy(shell(), ...faults.map((f) => shell({ faults: [f] })), insides(), ...FAULTS.map((f) => insides({ faults: [f] })));
// every material id anywhere inside a model, however its parts are grouped
const roomIds = (o, out = new Set()) => { if (typeof o?.material === 'string') out.add(o.material); else if (o && typeof o === 'object' && !ArrayBuffer.isView(o)) for (const v of Object.values(o)) roomIds(v, out); return [...out]; };
const joeIds = 'skin nail hair eye eye_cornea lash flannel cotton_tee denim canvas_shoe rubber_sole lace eyelet button sock'.split(' '); // the models are binary files: reports/stage-3-joe.md
const groups = {
  phone: ids, tools: Object.keys(TOOL_MATERIALS),
  squareLoop: speaker(buildSquareLoop, Object.keys(SL.parts.faults), buildSquareLoopInsides), nibble2: speaker(buildNibble2, Object.keys(N2.parts.faults), buildNibble2Insides),
  nibble2_board_b: usedBy(buildNibble2Insides({ variant: 'board_b' })),
  bigPuck: speaker(buildBigPuck, Object.keys(BP.faults ?? BP.parts.faults), buildBigPuckInsides), bigPuckFar: usedBy(buildBigPuck({ far: true })),
  loudbarPint: speaker(buildLoudbarPint, Object.keys(LP.parts.faults), buildLoudbarPintInsides),
  joe: joeIds,
  garage: roomIds(buildGarage()),
  house: roomIds(buildHouse()),
  street: roomIds(buildStreet()),
  ...Object.fromEntries(await Promise.all(phones.filter((s) => only.test(s.id)).map(async (s) => { const { spec } = await import(`../models/phones/specs/${s.model}.js`), build = (o) => buildPhoneModel(spec, o); return [s.id, usedBy(build({}), build({ on: true }), build({ far: true }), ...phoneFaults().map((f) => build({ faults: [f], on: true })))]; }))),
};

for (const k of Object.keys(groups)) if (k !== 'phone' && !only.test(k)) delete groups[k];

const server = createServer(async (q, s) => {
  const path = new URL(q.url, 'http://x').pathname;
  if (path === '/') return s.setHeader('content-type', 'text/html').end('<!doctype html>');
  try {
    const body = await readFile(join(root, normalize(path)));
    s.setHeader('content-type', path.endsWith('js') ? 'text/javascript' : 'application/octet-stream').end(body);
  } catch { s.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise((ok) => server.once('listening', ok));
const browser = await createRequire(import.meta.url)('playwright').chromium.launch();
try {
  const page = await browser.newPage();
  const fresh = () => page.goto(`http://127.0.0.1:${server.address().port}/`);
  const hashes = () => page.evaluate(async (ids) => { // every texture's bytes, hashed
    const { buildMaterials } = await import('/src/materials/library.js'), out = {};
    for (const [id, m] of Object.entries(buildMaterials(ids))) for (const [k, t] of Object.entries(m)) if (k.endsWith('Map')) out[`${id}.${k}`] = [...new Uint32Array(await crypto.subtle.digest('SHA-256', t.data))].join();
    return out;
  }, Object.values(groups).flat());
  await fresh(); const first = await hashes(); await fresh(); // a new page builds everything again
  const result = await page.evaluate(async ([groups, png]) => {
    const { buildMaterials } = await import('/src/materials/library.js');
    const mats = {}, sizes = [], counted = new Set();
    for (const [name, ids] of Object.entries(groups)) {
      const t = performance.now(), got = buildMaterials(ids), ms = Math.round(performance.now() - t); let bytes = 0;
      for (const m of Object.values(got)) for (const t of Object.values(m)) if (t?.data && !counted.has(t)) { counted.add(t); bytes += t.data.length; }
      sizes.push(`${name}: ${Object.keys(got).length} materials, ${(bytes / 1e6).toFixed(1)} MB, ${ms} ms`); Object.assign(mats, got);
    }
    const bad = [], seen = new Map(), images = {};
    const ok = (test, text) => { if (!test) bad.push(text); };
    const unit = (n) => typeof n === 'number' && n >= 0 && n <= 1, pow2 = (n) => n > 0 && (n & (n - 1)) === 0;
    for (const id of Object.values(groups).flat()) ok(mats[id], `${id}: missing`);
    for (const [id, m] of Object.entries(mats)) {
      ok(m.baseColor?.length === 4 && m.baseColor.every(unit), `${id}: baseColor`);
      ok(unit(m.metallic) && unit(m.roughness), `${id}: metallic/roughness`);
      for (const k of ['opacity', 'clearcoat', 'clearcoatRoughness']) ok(m[k] === undefined || unit(m[k]), `${id}: ${k}`);
      ok(!m.emissive || (m.emissive.length === 3 && m.emissive.every(unit) && m.emissiveIntensity > 0), `${id}: emissive`);
      ok(!m.uvScale || (m.uvScale.length === 2 && m.uvScale.every((n) => n > 0)), `${id}: uvScale`);
      ok(m.ior === undefined || (m.ior >= 1 && m.ior <= 2.5), `${id}: ior`);
      const maps = Object.entries(m).filter(([k]) => k.endsWith('Map'));
      ok(maps.length > 0 || ['eye_cornea', 'lash', 'alcohol_clear'].includes(id), `${id}: flat, no texture at all`); // clear or hair-thin: nothing to see
      for (const [k, t] of maps) {
        const name = `${id}.${k}`;
        ok(t.data instanceof Uint8Array && t.data.length === t.width * t.height * 4, `${name}: data length`);
        ok(pow2(t.width) && pow2(t.height) && t.width <= 2048 && t.height <= 2048, `${name}: size ${t.width}x${t.height}`);
        ok(t.colorSpace === (k === 'baseColorMap' || k === 'emissiveMap' ? 'srgb' : 'linear'), `${name}: colorSpace`);
        ok(t.wrap === 'repeat' || t.wrap === 'clamp', `${name}: wrap`);
        if (k === 'normalMap') {
          let z = 255, sum = 0;
          for (let i = 0; i < t.data.length; i += 4) { z = Math.min(z, t.data[i + 2]); sum += (t.data[i] - 127.5) ** 2 + (t.data[i + 1] - 127.5) ** 2; }
          ok(z >= 128, `${name}: normal points inward`);
          ok(Math.sqrt(sum / (t.data.length / 4)) > 1.5, `${name}: flat, detail lost in 8 bits`);
        }
        if (!seen.has(t)) seen.set(t, name);
      }
    }
    // Row order: the clock (upper part of the screen) must be stored in the upper v half.
    const s = mats.display_panel.emissiveMap, white = (v) => { let n = 0; const y = Math.floor(v * s.height); for (let x = 0; x < s.width; x++) if (s.data[(y * s.width + x) * 4 + 2] > 250) n++; return n; };
    ok(white(1 - 180 / 845) > 60 && white(180 / 845) < 5, 'display_panel: upside down');
    let bytes = 0; const list = [];
    for (const [t, name] of seen) {
      bytes += t.data.length; list.push(`${name} ${t.width}x${t.height}`);
      if (!png) continue;
      const c = new OffscreenCanvas(t.width, t.height), g = c.getContext('2d'), row = t.width * 4, d = new Uint8ClampedArray(t.data.length);
      for (let y = 0; y < t.height; y++) d.set(t.data.subarray(y * row, (y + 1) * row), (t.height - 1 - y) * row);
      g.putImageData(new ImageData(d, t.width, t.height), 0, 0);
      const b = new Uint8Array(await (await c.convertToBlob()).arrayBuffer()); let str = '';
      for (let i = 0; i < b.length; i += 32768) str += String.fromCharCode(...b.subarray(i, i + 32768));
      images[name] = btoa(str);
    }
    return { bad, sizes, bytes, list, images, count: Object.keys(mats).length };
  }, [groups, !!outDir]);
  for (const [name, hash] of Object.entries(await hashes())) if (hash !== first[name]) result.bad.push(`${name}: differs between two builds`);
  if (outDir) { await mkdir(outDir, { recursive: true }); for (const [n, b] of Object.entries(result.images)) await writeFile(join(outDir, `${n}.png`), Buffer.from(b, 'base64')); }
  console.log(`${result.count} materials, ${result.list.length} textures, ${(result.bytes / 1e6).toFixed(1)} MB (without mipmaps)`);
  console.log(result.list.join('\n'));
  console.log(result.sizes.join('\n'));
  console.log(result.bad.length ? `FAILED:\n${result.bad.join('\n')}` : 'ALL CHECKS PASSED');
  process.exitCode = result.bad.length ? 1 : 0;
} finally { await browser.close(); server.close(); }
