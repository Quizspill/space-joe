// Plays the neighbour's speaker in a real browser the way a player does: read the hint, hold the left button on the glowing place, let go
// when the edge turns red. It gets stuck where a player gets stuck. Needs Playwright with Chromium.
//   node tools/playthrough.mjs                                  the paid repair of the neighbour's speaker
//   node tools/playthrough.mjs --speaker spk_big_puck --games 1,2,3
//   node tools/playthrough.mjs --own                            Joe's own old speaker, with parts from the donor
//   node tools/playthrough.mjs --phone pulse15:cracked_screen           the neighbour's phone job with that fault
//   node tools/playthrough.mjs --market                        buys a broken phone and its part on e-Buy, repairs it, sells it
//   node tools/playthrough.mjs --loop                          a new game: take the texted job, then a phone job whose part is bought on e-Buy
//   node tools/playthrough.mjs --pictures DIR                   also saves pictures
// --games = seeds. Loading takes a minute, a repair 1 to 3.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { execSync } from 'node:child_process';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { phones } from '../src/data/devices/phones.js';

const { values: args } = parseArgs({ options: { speaker: { type: 'string' }, games: { type: 'string', default: '1' }, own: { type: 'boolean', default: false }, phone: { type: 'string' }, both: { type: 'boolean', default: false }, market: { type: 'boolean', default: false }, loop: { type: 'boolean', default: false }, pictures: { type: 'string' } } });
const [model, fault] = args.phone?.split(':') ?? [], phoneJob = model && { id: phones.find((p) => p.model === model).id, fault };
const folder = args.pictures, role = args.market ? 'b1' : args.phone ? 'phone' : args.own ? 'own' : 'neighbour', jobs = args.loop ? [{ seed: 1, role: 'neighbour' }, { seed: 1, role: 'phone' }] : args.games.split(',').flatMap((seed) => (args.both ? [{ seed: Number(seed), role: 'neighbour' }, { seed: Number(seed), role: 'own', carry: true }] : [{ seed: Number(seed), role }]));
const SHEETS = ['spk_square_loop', 'spk_nibble2', 'spk_loudbar_pint', 'spk_big_puck'];
let playwright;
try { playwright = createRequire(import.meta.url)('playwright'); } catch { playwright = createRequire(`${execSync('npm root -g').toString().trim()}/`)('playwright'); }

const root = fileURLToPath(new URL('..', import.meta.url)), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.wasm': 'application/wasm' };
const server = createServer(async (q, s) => {
  const path = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/\/$/, '/index.html');
  try { const body = await readFile(join(root, path)); s.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body); } catch { s.writeHead(404).end(); }
}).listen(0);
await new Promise((r) => server.once('listening', r));

const browser = await playwright.chromium.launch({ args: ['--enable-unsafe-webgpu', '--enable-features=Vulkan', '--use-angle=swiftshader', '--use-vulkan=swiftshader', '--use-webgpu-adapter=swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } }), problems = [], sleep = (ms) => new Promise((r) => setTimeout(r, ms));
page.on('pageerror', (e) => problems.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text().slice(0, 300)); });
// Without a graphics card a picture takes a second: only draw for a screenshot, and let the test reach the game.
const patch = (file, from, to) => page.route(`**/${file}`, async (r) => {
  const res = await r.fetch(), body = await res.text();
  if (!body.includes(from)) throw new Error(`playthrough: ${file} changed, "${from}" is gone`);
  await r.fulfill({ response: res, body: body.replace(from, to) });
});
await patch('src/main.js', 'game.world = null;', 'globalThis.game = game; game.world = null;');
await patch('src/world/world.js', 'if (post) post.render(); else renderer.render(scene, camera);', 'if (globalThis.__draw !== false) { if (post) post.render(); else renderer.render(scene, camera); globalThis.__drawn = (globalThis.__drawn ?? 0) + 1; }');
await page.addInitScript(() => { globalThis.__draw = false; localStorage.setItem('space-joe-settings', '{"renderScale":0.5}'); });
// How high the lowest finger joint of Joe's hands is above the table top, in metres: under zero it is inside the table.
const HANDS = 'const hands = createHands(handData, kit, lamps, top);';
await patch('src/world/table.js', HANDS, `${HANDS} globalThis.__low = () => { let low = 1; const v = new THREE.Vector3(), w = new THREE.Vector3(), at = (b, o) => frame.worldToLocal(b.getWorldPosition(o)); hands.group.updateWorldMatrix(true, true); hands.group.traverse((b) => { if (!b.isBone) return; if (!/arm/.test(b.name)) low = Math.min(low, at(b, v).y - top); if (/^hand_/.test(b.name)) { const elbow = hands.group.getObjectByName(b.name.replace('hand', 'lower_arm')); at(b, v); at(elbow, w); for (let t = 0; t <= 1; t += 0.1) { const p = v.clone().lerp(w, t); if (Math.abs(p.x) < 0.7 && Math.abs(p.z) < 0.35) low = Math.min(low, p.y - top - 0.02); } } }); return low; }; globalThis.__tip = () => { const n = hand.now; if (n?.action !== 'turn' || n.seconds < 1.2) return null; const c = current(), s = spotOf(c, n.thing), head = c.point(s.piece, s.at).addScaledVector(c.direction(s.piece, s.out), c.out(n.target.hole) / 1000); return V(0, -0.0195, 0).applyQuaternion(tools.driver.group.quaternion).add(tools.driver.group.position).distanceTo(head); };`);
let shots = 0, lowest = 1, offTip = 0;
async function shot(name, { seed, role }) {
  if (!folder) return;
  const n = await page.evaluate(() => { globalThis.__draw = true; return globalThis.__drawn ?? 0; });
  await page.waitForFunction((from) => globalThis.__drawn > from + 1, n, { timeout: 60000 });
  await page.evaluate(() => { globalThis.__draw = false; });
  await page.screenshot({ path: join(folder, `${seed}-${role}-${String(++shots).padStart(2, '0')}-${name}.jpg`), type: 'jpeg', quality: 70 });
}
const read = () => page.evaluate(() => {
  const box = document.querySelector('.next-step'), button = box.querySelector('button'), mark = document.querySelector('.spot'), r = mark.getBoundingClientRect();
  return { say: box.hidden ? '' : box.querySelector('p').innerText, button: box.hidden || button.hidden ? '' : button.innerText, spot: mark.hasAttribute('hidden') ? null : { x: r.x + r.width / 2, y: r.y + r.height / 2 },
    prompt: document.querySelector('[data-cue=prompt]').innerText, holding: !document.querySelector('.ring').hasAttribute('hidden'), red: Number(document.querySelector('.tint').style.opacity), paper: !!document.querySelector('.paper') };
});

let start = Date.now(), failed = 0;
const note = (text) => console.log(`${String(Math.round((Date.now() - start) / 1000)).padStart(3)} s  ${text}`);

await page.goto(`http://localhost:${server.address().port}/`);
await page.waitForFunction(() => globalThis.game?.world, null, { timeout: 200000 });
await page.click('[data-do=new]:visible', { timeout: 30000 });
await page.waitForFunction(() => globalThis.game.isPlaying);

// ---- the phone in his pocket: clicks as a player, but straight to the screen wanted ----
const goTo = (view, arg = '') => page.evaluate(([view, arg]) => { const b = document.createElement('button'); b.dataset.go = view; b.dataset.arg = arg; document.querySelector('.phone').append(b); b.click(); b.remove(); }, [view, arg]);
const openEbuy = async () => { await page.keyboard.press('KeyP'); await page.click('.phone [data-do=open][data-arg=ebuy]'); };
/** A broken phone (cracked screen) and the screen for it, both bought at the checkout. */
async function buy() {
  await openEbuy();
  const id = await page.evaluate(() => {
    const m = globalThis.game.state.market, l = m.listings.find((x) => x.market === 'ebuy' && !x.sold && !x.auction);
    Object.assign(l, { title: 'Mango Pulse 15, Black', item: { kind: 'phone', sheet: 'phn_mango_pulse15', colour: 'black', faults: ['cracked_screen'], name: 'Mango Pulse 15, Black' }, condition: 'For parts or not working', price: 40, value: 110 });
    globalThis.game.changeMoney(200, 'playthrough');
    return l.id;
  });
  const pay = async (listing) => { await goTo('checkout', listing); await page.click('.phone [data-do=buy]'); await sleep(600); };
  await pay(id);
  await pay(await page.evaluate(() => globalThis.game.state.market.listings.find((x) => !x.sold && x.item.kind === 'part' && x.item.sheet === 'phn_mango_pulse15' && x.item.slot === 'screen').id));
  if (folder) await page.screenshot({ path: join(folder, 'market-bought.jpg'), type: 'jpeg', quality: 70 });
  await page.click('.phone [data-do=close]');
  note(await page.evaluate(() => `bought: $${globalThis.game.state.money} left, ${globalThis.game.state.hooks.inventory.map((i) => `${i.kind} ${i.title}`).join('; ')}`));
}
/** Lists the repaired phone on e-Buy and waits for the buyer. */
async function sell(id, seed) {
  await page.evaluate(() => { if (globalThis.game.world.mode === 'bench') globalThis.game.world.stand(); });
  await sleep(1500); // the job card is still leaving
  await openEbuy();
  await goTo('sell');
  await page.click(`.phone [data-do=pick][data-arg="${await page.evaluate((id) => globalThis.game.state.hooks.inventory.find((i) => i.dev === id).id, id)}"]`);
  await page.fill('.phone [name=price]', '250');
  if (folder) await page.screenshot({ path: join(folder, 'market-selling.jpg'), type: 'jpeg', quality: 70 });
  await page.click('.phone [data-form=publish] button.btn');
  await sleep(600);
  const before = await page.evaluate(() => globalThis.game.state.money);
  await page.click('.phone [data-do=close]');
  for (let i = 0; i < 9; i++) await page.evaluate(() => globalThis.game.clock.advance(30)); // a buyer comes within 4 game hours
  await openEbuy(); // the market catches up when the phone comes out
  await sleep(600);
  const after = await page.evaluate((id) => ({ money: globalThis.game.state.money, left: !!globalThis.game.state.repair.devices[id], listing: globalThis.game.state.market.mine[0] }), id);
  await page.click('.phone [data-do=close]');
  note(`sold: ${after.listing.status} for $${after.listing.soldFor}, $${before} -> $${after.money}`);
  await shot('sold', { seed, role: id });
  return after.money > before && !after.left ? '' : 'The phone did not sell';
}

/** e-Buy is open on the part he needs: pick the first one and pay, as a player does. */
async function buyPart() {
  // whatever the Browse button showed: the first of those listings with a fixed price
  await goTo('checkout', await page.evaluate(() => [...document.querySelectorAll('.phone [data-go=item]')].map((e) => e.dataset.arg).find((id) => !globalThis.game.state.market.listings.find((l) => l.id === id).auction)));
  if (folder) await page.screenshot({ path: join(folder, 'loop-buy.jpg'), type: 'jpeg', quality: 70 }); // the 3D picture stands still behind the phone
  await page.click('.phone [data-do=buy]');
  await sleep(600);
  await page.click('.phone [data-do=close]');
  note(await page.evaluate(() => `bought: $${globalThis.game.state.money} left`));
  await page.waitForFunction(() => document.querySelector('.next-step button').innerText.startsWith('Fit'), null, { timeout: 30000 });
}
/** The text on Joe's phone, answered as a player does. The phone job is fixed to one whose part must be bought. */
async function takeJob(role) {
  await page.evaluate(() => { if (globalThis.game.world.mode === 'bench') globalThis.game.world.stand(); });
  if (role === 'phone') await page.evaluate(() => { const r = globalThis.game.state.repair; r.text = { kind: 'phone', from: 'Dana' }; });
  await page.waitForFunction(() => globalThis.game.state.repair.text, null, { timeout: 90000 });
  await sleep(1500);
  await page.keyboard.press('KeyP');
  await page.click('.phone [data-do=open][data-arg=texts]');
  if (folder) await page.screenshot({ path: join(folder, `loop-text-${role}.jpg`), type: 'jpeg', quality: 70 });
  await page.click('.phone [data-do=take]');
  await sleep(600);
  if (role === 'phone') await page.evaluate(() => { const g = globalThis.game; g.repair.phoneJob('phn_mango_pulse13', ['dead_battery']); g.events.dispatchEvent(new CustomEvent('stock')); });
  await page.click('.phone [data-do=close]');
}

/** -> '' or where he got stuck */
async function play({ seed, role, carry }) { // carry: straight on from the game before, as a player would
  if (args.loop) {
    await page.evaluate(() => Object.assign(globalThis.game.state.world, { x: 1.45, z: 2.3, facing: -Math.PI / 2 }));
    note(await page.evaluate(() => `$${globalThis.game.state.money}, on the table: ${Object.keys(globalThis.game.state.repair.devices).join() || 'nothing'}`));
    await takeJob(role);
  } else if (!carry) {
  for (let i = 0; i < 4 && await page.locator('.screen').count(); i++) await page.keyboard.press('Escape'); // a game that got stuck may have left a paper open
  await page.evaluate(() => { const g = globalThis.game; if (g.world.mode === 'bench') g.world.stand(); });
  await sleep(800);
  await page.evaluate(({ seed, sheets, role, phone }) => {
    const { game } = globalThis, w = game.state.world;
    Object.assign(w, { turns: {}, places: {}, x: 1.45, z: 2.3, facing: -Math.PI / 2 }); // in front of the table
    game.repair.newGame(seed, { sheets });
    if (role === 'own') game.state.repair.devices.neighbour.done = 'return';
    if (phone) game.repair.phoneJob(phone.id, phone.fault ? [phone.fault] : undefined);
    game.events.dispatchEvent(new CustomEvent('loaded'));
  }, { seed, sheets: args.speaker ? [args.speaker] : SHEETS, role, phone: phoneJob });
  await sleep(500);
  if (args.market) await buy();
  }
  if (args.phone) await page.evaluate(() => globalThis.game.changeMoney(900, 'playthrough')); // for whatever part the chosen fault needs
  if (args.loop || !carry) {
  for (let i = 0; i < 6 && await page.evaluate(() => globalThis.game.world.mode !== 'bench'); i++) { await page.keyboard.press('KeyE'); await sleep(3000); }
  await page.waitForFunction(() => globalThis.game.world.mode === 'bench', null, { timeout: 30000 });
  await sleep(1800);
  if (args.phone) await shot('table', { seed, role });
  // the neighbour's phone is on the table too: take up the one to repair, as a click on it does
  if (args.phone || args.loop || role !== 'neighbour') { await page.evaluate((id) => globalThis.game.events.dispatchEvent(new CustomEvent('fetch', { detail: { id } })), role); await sleep(2500); }
  }
  note(await page.evaluate((r) => { const d = globalThis.game.state.repair.devices[r]; return `${d.sheet}: ${(d.truth ?? []).map((t) => t.type).join(', ')}`; }, role));

  const before = await page.evaluate(() => globalThis.game.state.money);
  let stuck = '', last = '', tries = 0, waits = 0, done = false;
  while (!done && !stuck) {
    const s = await read();
    if (s.say !== last) { note(s.say + (s.button ? `  [${s.button}]` : '')); last = s.say; tries = 0; waits = 0; await sleep(350); await shot('step', { seed, role }); }
    if (s.button.startsWith('Open')) { await page.click('.next-step button'); done = true; }
    else if (s.button.startsWith('Browse')) { await page.click('.next-step button'); await sleep(800); await buyPart(); }
    else if (s.button) { await page.click('.next-step button'); await sleep(600); }
    else if (/^Let the alcohol|on the cable/.test(s.say)) await sleep(400);
    else if (!s.spot) { await sleep(150); if (++waits < 80) continue; } // waiting for something to settle is not a try
    else {
      const { spot } = await read(); // it may have turned
      if (!spot) continue;
      await page.mouse.move(spot.x, spot.y, { steps: 5 });
      await sleep(60);
      await page.mouse.down();
      await sleep(tries === 0 && folder ? 500 : 120); // for a picture: the hand has arrived
      if (tries === 0) await shot('hold', { seed, role });
      let now = await read();
      if (/^Drag /.test(s.say)) { // drag it into the box: the ring jumps to the box once the part is picked up
        for (const from = Date.now(); Date.now() - from < 5000 && !(now.spot && Math.hypot(now.spot.x - spot.x, now.spot.y - spot.y) > 30); ) { await sleep(100); now = await read(); }
        if (!now.spot) { await page.mouse.up(); continue; }
        await page.mouse.move(now.spot.x, now.spot.y, { steps: 8 });
        await sleep(900);
        if (tries === 0) await shot('drag', { seed, role });
        await page.mouse.up();
        await sleep(900);
        if (++tries > 12) stuck = `${s.say} | drag does not put it back`;
        continue;
      }
      lowest = Math.min(lowest, await page.evaluate(() => globalThis.__low()));
      for (const from = Date.now(); now.holding && now.red < 0.25 && Date.now() - from < (/Press the power/.test(s.say) ? 2500 : 12000);) { await sleep(40); now = await read(); offTip = Math.max(offTip, await page.evaluate(() => globalThis.__tip()) ?? 0); }
      await page.mouse.up();
      await sleep(now.red >= 0.25 ? 350 : 80);
    }
    if (++tries > 12) stuck = `${s.say} | at ${JSON.stringify(s.spot)} is ${await page.evaluate((p) => p && document.elementFromPoint(p.x, p.y)?.outerHTML.slice(0, 120), s.spot)} | under the mouse: ${s.prompt} | screen: ${(await page.evaluate(() => [...document.querySelectorAll('.screen')].map((x) => x.innerText).join(' + '))).slice(0, 300)}`;
    if (Date.now() - start > 600000) stuck = `Too slow at: ${s.say}`;
  }
  note(`screwdriver tip at most ${(offTip * 1000).toFixed(1)} mm off the screw`);
  note(`lowest finger joint: ${Math.round(lowest * 1000)} mm above the table`);
  if (lowest < 0) stuck = 'A hand went into the table';
  if (done && !stuck) {
    await sleep(300); await shot('card', { seed, role });
    const card = await page.innerText('.paper');
    note(card.replace(/\n+/g, ' / '));
    const on = await page.evaluate((id) => globalThis.game.state.repair.devices[id].on, role);
    await page.click(`.paper [data-do=${role === 'neighbour' || role === 'phone' ? 'return' : 'keep'}]`);
    await page.click('[data-do=yes]:visible');
    await sleep(400);
    note((await page.evaluate(() => `$${globalThis.game.state.money}. ${[...document.querySelectorAll('.screen')].at(-1)?.innerText ?? ''}`)).replace(/\n+/g, ' / '));
    await shot('after', { seed, role });
    await page.click('[data-do=close]:visible');
    const money = await page.evaluate(() => globalThis.game.state.money);
    if (role === 'neighbour' && money <= before) stuck = 'The neighbour did not pay';
    const record = await page.evaluate(() => globalThis.game.state.hooks.electronics_skill.repair_history.at(-1));
    note(`works ${record.works}, faults left ${record.problemsLeft.join() || 'none'}, damage ${record.damage.join() || 'none'}, paid $${record.paid}, switched on: ${on}`);
    if (!record.works || record.problemsLeft.length || record.damage.length || !on) stuck = 'The repair was not clean';
  }
  if (args.market && !stuck) stuck = await sell(role, seed);
  if (stuck) await shot('stuck', { seed, role }).catch(() => {});
  return stuck;
}

for (const job of jobs) {
  start = Date.now();
  const stuck = await play(job).catch((e) => e.message);
  if (stuck || problems.length) { failed += 1; console.error(`STUCK ${job.seed}:${job.role}: ${stuck}\n${problems.splice(0).join('\n')}`); } else console.log(`played ${job.seed}:${job.role} in ${Math.round((Date.now() - start) / 1000)} s\n`);
}
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
