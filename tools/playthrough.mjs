// Plays a whole repair in a real browser with a scripted mouse and checks that it works. For the reviewer; the game itself never loads this.
//
//   node tools/playthrough.mjs                       the full paid repair: look, open, repair, close, give it back, get the money
//   node tools/playthrough.mjs --speaker spk_big_puck --games 1,2,3
//   node tools/playthrough.mjs --own                 Joe's own old speaker, with parts from the donor (kept, not paid)
//   node tools/playthrough.mjs --pictures DIR        also saves pictures (slow without a graphics card)
//
// --games = seeds: the same number gives the same speaker, faults and story. Needs Playwright with Chromium. Ends with exit code 1 if anything failed.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const { values: args } = parseArgs({ options: { speaker: { type: 'string' }, games: { type: 'string', default: '1' }, own: { type: 'boolean', default: false }, pictures: { type: 'string' } } });
const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url)), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const fail = (text) => { console.log(`FAILED ${text}`); process.exitCode = 1; };

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)), file = join(root, path.endsWith('/') ? `${path}index.html` : path);
  try { res.setHeader('content-type', TYPES[extname(file)] ?? 'application/octet-stream'); res.end(await readFile(file)); } catch { res.writeHead(404).end(); }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));

/** The test needs to see inside the game. The game has no door for that, so the served copy of three files gets one here. Every piece of text must be there, or the script is out of date. */
const OPENINGS = {
  'src/main.js': [['game.world = null;', 'game.world = null; window.game = game;']],
  'src/world/world.js': [
    ['stats: () => ({', 'camera, stats: () => ({'],
    ['antialias: true', 'antialias: false'],
    ['      renderer.updateFrame();\n      renderer.render(scene, camera);', '      if (window.NODRAW) { scene.updateMatrixWorld(); return; }\n      renderer.updateFrame();\n      renderer.render(scene, camera);'],
  ],
  'src/world/table.js': [
    ["return { verb: 'Put the screw in this hole'", "return { hole: hole.hole, verb: 'Put the screw in this hole'"],
    ['  const eye = V(), look = V(), home', `  window.T = { leanOf, drop, pointsOf, cable, BIT_OF, meterAt: meter.position, mid: middleOf, project, current, frame, work, bits, tools,
    get speakers() { return speakers; }, get hit() { return hit; }, get offer() { return offer; }, get session() { return session; }, get tool() { return tool; }, get reading() { return reading; } };
  const eye = V(), look = V(), home`],
  ],
};

const browser = await chromium.launch({ args: ['--enable-unsafe-webgpu', '--enable-features=Vulkan', '--use-angle=swiftshader', '--use-vulkan=swiftshader', '--use-webgpu-adapter=swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 750 } });
  page.setDefaultTimeout(300_000);
  page.on('pageerror', (e) => fail(`page error: ${e.message}`));
  page.on('console', (x) => { if (x.type() === 'error') fail(`console: ${x.text()}`); });
  for (const [file, changes] of Object.entries(OPENINGS)) {
    let body = await readFile(join(root, file), 'utf8');
    for (const [from, to] of changes) { if (!body.includes(from)) throw new Error(`${file} has changed: "${from.trim()}" is not there any more`); body = body.replace(from, () => to); }
    await page.route(`**/${file}`, (route) => route.fulfill({ contentType: 'text/javascript', body }));
  }
  const picture = async (name) => {
    if (!args.pictures) return;
    await page.evaluate(() => { window.NODRAW = false; });
    await page.waitForTimeout(8000);
    await page.screenshot({ path: join(args.pictures, `${name}.png`) });
    await page.evaluate(() => { window.NODRAW = true; });
  };

  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.waitForFunction(() => window.game?.world);
  await page.evaluate(() => { window.NODRAW = true; });
  await page.click('text=New game');
  await page.waitForFunction(() => game.isPlaying);
  await page.evaluate(async () => { window.hand = await import('/tools/playthrough-hand.mjs'); window.ready = (await import('/src/world/speaker-models.js')).readySpeakers; hand.install(); });

  const id = args.own ? 'own' : 'neighbour';
  for (const seed of args.games.split(',').map(Number)) {
    const run = (what, ...rest) => page.evaluate(what, ...rest);
    const about = await run(({ seed, id, speaker }) => {
      game.repair.newGame(seed, { sheets: speaker ? [speaker] : ready });
      hand.sitDown({ neighbour: 'old_speaker_box', own: 'old_speaker_box', donor: 'table_drop_2', [id]: 'table_drop_1' });
      for (const k in hand.counts) delete hand.counts[k];
      window.robot = hand.player();
      const dev = game.state.repair.devices[id];
      robot.bench(id);
      return { sheet: dev.sheet, complaint: dev.complaint, faults: dev.truth, money: game.state.money };
    }, { seed, id, speaker: args.speaker });
    console.log(`\nGame ${seed}: ${about.sheet}, "${[about.complaint].flat().join(' ')}"\n  real faults: ${about.faults.map((f) => `${f.type} (${f.at})`).join(', ')}`);
    await picture(`${seed}-1-before`);
    try {
      console.log(`  noticed by turning it round: ${(await run(() => hand.lookOver())).join('; ') || 'nothing'}`);
      await run((faults) => { for (const f of faults) if (f.way !== 'solder') robot.fix(f, 'donor'); }, about.faults);
      await picture(`${seed}-2-open`);
      const reading = await run(() => hand.measure());
      if (reading) console.log(`  measured: ${reading}`);
      await run(() => { robot.closeUp(); for (let i = 0; i < 2; i++) { robot.sleep(); hand.step(2); } robot.wake(); });
      const on = await run((id) => { // does it switch on?
        const dev = game.state.repair.devices[id], [name] = Object.keys(T.current().model.buttons).filter((b) => /^power/.test(b)), before = dev.on;
        robot.act('button', { name }, {}, { force: 0.6 }, () => dev.on !== before, 3);
        return dev.on;
      }, id).catch((e) => e.message.split('\n')[0]);
      console.log(`  power button pressed: ${on === true ? 'it is on' : on === false ? 'it is off' : on}`);
      console.log(`  done by mouse: ${await run(() => Object.entries(hand.counts).map(([k, n]) => `${k} ${n}`).join(', '))}`);
    } catch (e) {
      fail(e.message.split('\n').slice(0, 2).join(' '));
      await picture(`${seed}-failed`);
      continue;
    }
    // Handing it over on the job card, as a player does
    await run(() => { T.drop(); hand.step(3); });
    await page.keyboard.press('j');
    await page.click(`[data-do="${args.own ? 'keep' : 'return'}"]`);
    await page.locator('.screen').last().getByText(args.own ? 'Keep it' : 'Give it back', { exact: true }).last().click();
    await page.locator('.screen').last().getByText(args.own ? 'Put away' : 'Handed over').waitFor();
    await picture(`${seed}-3-handed-over`);
    const { record, money } = await run(() => ({ record: game.state.hooks.electronics_skill.repair_history.at(-1), money: game.state.money }));
    await page.locator('.screen').last().getByText('Close', { exact: true }).last().click();
    const solder = about.faults.some((f) => f.way === 'solder'), good = solder || (record.works && !record.problemsLeft.length && !record.damage.length && (args.own || (record.paid > 0 && money === about.money + record.paid)));
    console.log(`  ${args.own ? 'kept' : 'handed over'}: works ${record.works}, faults left ${record.problemsLeft.join() || 'none'}, damage ${record.damage.join() || 'none'}, paid $${record.paid}, money $${about.money} -> $${money}`);
    if (good) console.log('  OK'); else fail(`game ${seed}`);
  }
} catch (e) { fail(e.stack); } finally { await browser.close(); server.close(); }
