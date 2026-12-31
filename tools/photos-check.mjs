// Every listing photo really appears once the garage has loaded: Marketplace, e-Buy, and the inventory (sell page).
//   node tools/photos-check.mjs [DIR for screenshots]
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { execSync } from 'node:child_process';
import { extname, join } from 'node:path';
import { tmpdir } from 'node:os';
const playwright = createRequire(`${execSync('npm root -g').toString().trim()}/`)('playwright');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.wasm': 'application/wasm' };
const server = createServer(async (q, s) => {
  const path = new URL(q.url, 'http://x').pathname.replace(/\/$/, '/index.html');
  try { const body = await readFile(join(process.cwd(), path)); s.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body); } catch { s.writeHead(404).end(); }
}).listen(0);
await new Promise((r) => server.once('listening', r));
const browser = await playwright.chromium.launch({ args: ['--enable-unsafe-webgpu', '--enable-features=Vulkan', '--use-angle=swiftshader', '--use-vulkan=swiftshader', '--use-webgpu-adapter=swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } }), problems = [];
page.on('pageerror', (e) => problems.push(e.message));
page.on('console', (m) => { if (m.type() === 'error' || /photo/i.test(m.text())) problems.push(m.text().slice(0, 300)); });
const patch = (file, from, to) => page.route(`**/${file}`, async (r) => { const res = await r.fetch(), body = await res.text(); if (!body.includes(from)) throw new Error(`${file}: "${from}" is gone`); await r.fulfill({ response: res, body: body.replace(from, to) }); });
await patch('src/main.js', 'game.world = null;', 'globalThis.game = game; game.world = null;');
await page.addInitScript(() => localStorage.setItem('space-joe-settings', '{"renderScale":0.5}'));
await page.goto(`http://localhost:${server.address().port}/`);
await page.waitForFunction(() => globalThis.game?.world, null, { timeout: 500000, polling: 2000 });
await page.click('[data-do=new]:visible', { timeout: 60000 });
await page.waitForFunction(() => globalThis.game.isPlaying, null, { timeout: 60000, polling: 500 });
await new Promise((r) => setTimeout(r, 3000)); // the garage has been drawn, texture data is freed
const goTo = (view) => page.evaluate((view) => { const b = document.createElement('button'); b.dataset.go = view; document.querySelector('.phone').append(b); b.click(); b.remove(); }, view);
const count = () => page.evaluate(() => { const all = [...document.querySelectorAll('.phone img, .phone .photo')]; const img = [...document.querySelectorAll('.phone img')]; return { slots: document.querySelectorAll('.phone [data-photo]').length || all.length, filled: img.filter((i) => i.naturalWidth > 0).length }; });
async function check(name, open) {
  await open();
  let c;
  for (let i = 0; i < 120; i++) { await new Promise((r) => setTimeout(r, 3000)); c = await count(); if (c.slots && c.filled >= Math.min(c.slots, 6)) break; }
  console.log(name, JSON.stringify(c));
  await page.screenshot({ path: `${process.argv[2] ?? tmpdir()}/photos-${name}.jpg`, type: 'jpeg', quality: 70, timeout: 120000 });
  return c.filled > 0;
}
const app = (id) => async () => { await page.keyboard.press('KeyP'); await page.click(`.phone [data-do=open][data-arg=${id}]`, { timeout: 120000 }); };
let ok = await check('marketplace', app('marketplace'));
await page.click('.phone [data-do=close]', { timeout: 120000 });
ok = await check('ebuy', app('ebuy')) && ok;
await page.evaluate(() => { const g = globalThis.game; g.state.hooks.inventory.push({ id: 'x1', kind: 'part', sheet: 'phn_mango_pulse15', slot: 'screen', title: 'New screen', paid: 10, listed: null }); });
ok = await check('inventory', () => goTo('sell')) && ok;
console.log('problems:', problems.slice(0, 8));
console.log(ok ? 'photos: ok' : 'photos: MISSING');
await browser.close(); server.close(); process.exit(ok ? 0 : 1);
