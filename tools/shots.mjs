// The same four views of the garage and house every time, to compare the look before and after. Prints draw calls and triangles.
//   node tools/shots.mjs DIR [prefix] [--only=garage_door,living_day,kitchen_night,bench]
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const [dir, prefix = 'shot'] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',');
const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url)), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)), file = join(root, path.endsWith('/') ? `${path}index.html` : path);
  try { res.setHeader('content-type', TYPES[extname(file)] ?? 'application/octet-stream'); res.end(await readFile(file)); } catch { res.writeHead(404).end(); }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
// room, x, z (metres), facing (radians), minute of day. The table comes last: sitting leaves the camera zoomed.
const VIEWS = {
  garage_door: { room: 'garage', x: 3.2, z: 4.9, facing: -2.5, minute: 14 * 60 },
  living_day: { room: 'living', x: 7.1, z: 3.4, facing: -1.25, minute: 12 * 60 },
  kitchen_night: { room: 'kitchen', x: 8.8, z: 2.3, facing: 0.7, minute: 21.5 * 60 },
  bench: { room: 'garage', x: 1.45, z: 2.3, facing: -Math.PI / 2, minute: 14 * 60, sit: true },
};
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({ args: ['--enable-unsafe-webgpu', '--enable-features=Vulkan', '--use-angle=swiftshader', '--use-vulkan=swiftshader', '--use-webgpu-adapter=swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 600 } });
  page.setDefaultTimeout(600_000);
  page.on('pageerror', (e) => console.log(`page error: ${e.message}`));
  page.on('console', (x) => { if (x.type() === 'error' || x.type() === 'warning') console.log(`console: ${x.text().slice(0, 300)}`); });
  // the game has no door for a test to look in, so the served copy gets one
  await page.route('**/src/main.js', async (route) => route.fulfill({ contentType: 'text/javascript', body: (await readFile(join(root, 'src/main.js'), 'utf8')).replace('game.world = null;', 'game.world = null; window.game = game;') }));
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.waitForFunction(() => window.game?.world);
  await page.click('text=New game');
  await page.waitForFunction(() => game.isPlaying);
  await page.addStyleTag({ content: '#ui, .hud { display: none !important }' });
  for (const [name, v] of Object.entries(VIEWS)) {
    if (only && !only.includes(name)) continue;
    await page.evaluate((v) => {
      game.state.clock.minute = v.minute;
      Object.assign(game.state.world, { room: v.room, x: v.x, z: v.z, facing: v.facing, view: 'first', lights: {}, doors: {} });
      game.events.dispatchEvent(new CustomEvent('loaded'));
      if (v.sit) game.world.use();
    }, v);
    await page.waitForTimeout(v.sit ? 45000 : 20000);
    await page.screenshot({ path: join(dir, `${prefix}-${name}.png`) });
    console.log(name, JSON.stringify(await page.evaluate(() => game.world.stats())), await page.evaluate(() => game.world.mode));
  }
} finally { await browser.close(); server.close(); }
