// Stage 1 speed test harness. Every screen change is a full page load, so one library never shares a page with the other.
import { LIBS, NAMES, CONFIGS, QUEUE, METRICS, combine, winner, show, countCodeLines, summaryText, frameStats } from './stats.js';

const HDR = 'assets/hdri/studio_small_09_1k.hdr';
const STATE = 'spacejoe-perf-state';
const RESULTS = 'spacejoe-perf-results';
const WARM = 2, MEASURE = 8; // seconds; 16 runs x 10 s plus loading is about 3 minutes

const $ = (id) => document.getElementById(id);
const canvas = $('view'), screenEl = $('screen'), bar = $('bar'), overlay = $('overlay');
const query = new URLSearchParams(location.search);
const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const go = (search) => location.replace(location.pathname + search);
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const nextFrame = () => new Promise((r) => requestAnimationFrame(r));
let gpu = 'unknown';

function panel(html, wide) {
  screenEl.innerHTML = `<section class="panel${wide ? ' wide' : ''}">${html}</section>`;
  screenEl.hidden = false;
}
function on(id, fn) { $(id).addEventListener('click', fn); }

async function findGpu() {
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' });
  if (!adapter) return null;
  const i = adapter.info ?? {};
  return i.description || [i.vendor, i.architecture, i.device].filter(Boolean).join(' ') || 'name not reported by the browser';
}

const screenText = () => `${screen.width} x ${screen.height} (window ${innerWidth} x ${innerHeight})`;

// ---- menu ----
function menu() {
  const last = read(RESULTS);
  panel(`
    <h1>Space game: Dell speed test</h1>
    <p>This page draws the same phone with two 3D libraries and measures which one runs better on this computer.</p>
    <dl>
      <dt>Graphics</dt><dd>${esc(gpu)}</dd>
      <dt>Screen</dt><dd>${screenText()}</dd>
      <dt>Pixel ratio</dt><dd>${devicePixelRatio}</dd>
    </dl>
    <div class="stack">
      <button id="three">View with three.js</button>
      <button id="babylon">View with Babylon.js</button>
      <button id="full" class="primary">Run the full speed test (about 3 minutes)</button>
      ${last ? '<button id="last">Show the last results</button>' : ''}
    </div>
    <p class="note">For the test: plug the laptop in, close other programs and tabs, and leave this window in front without touching it.</p>`);
  on('three', () => go('?view=three'));
  on('babylon', () => go('?view=babylon'));
  on('full', () => startTest(false));
  if (last) on('last', () => go('?results'));
}

function startTest(auto) {
  const seconds = (name, fallback) => Number(query.get(name)) || fallback; // ?warm= &measure= for quick automated checks
  write(STATE, { runs: [], attempts: 0, auto, warm: seconds('warm', WARM), measure: seconds('measure', MEASURE) });
  go('?run');
}

// ---- loading a scene ----
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = Object.assign(document.createElement('script'), { src, onload: resolve });
    s.onerror = () => reject(new Error('could not load ' + src));
    document.head.append(s);
  });
}

async function makeScene(library, { copies, msaa }) {
  if (library === 'babylon') await loadScript('vendor/babylon/babylon.js');
  const [{ buildPhone }, { buildMaterials }, { createScene }] = await Promise.all([
    import('../models/phone.js'), import('../materials/library.js'), import(`../render/${library}-scene.js`),
  ]);
  const start = performance.now();
  const model = buildPhone();
  const materials = await buildMaterials();
  const build = performance.now() - start;
  const scene = await createScene(canvas, { model, materials, hdrUrl: HDR, copies, msaa, renderScale: 1 });
  addEventListener('resize', () => scene.resize());
  return { scene, build };
}

// ---- debug overlay ----
let smooth = 0;
let shownAt = 0;
function updateOverlay(delta, now, library, scene) {
  smooth = smooth ? smooth + (delta - smooth) * 0.05 : delta;
  if (now - shownAt < 250) return;
  shownAt = now;
  const s = scene.stats?.() ?? {};
  overlay.textContent = `${NAMES[library]}
${show(1000 / smooth, 1)} fps   ${show(smooth, 1)} ms
draw calls ${show(s.drawCalls, 0)}
triangles  ${show(s.triangles, 0)}
drawing    ${canvas.width} x ${canvas.height}`;
}
const toggleOverlay = () => { overlay.hidden = !overlay.hidden; };
addEventListener('keydown', (e) => {
  if (e.code !== 'F3' && e.code !== 'Backquote') return;
  e.preventDefault();
  if (!query.has('run')) toggleOverlay(); // stays on during the test
});

// ---- viewing ----
async function view(library) {
  panel(`<h1>Loading ${NAMES[library]}…</h1><p>Building the phone and its materials.</p>`);
  bar.innerHTML = `<span>${NAMES[library]}: drag to turn, scroll to zoom</span><button id="stats">Frame rate (F3)</button><button id="back">Back</button>`;
  bar.hidden = false;
  on('stats', toggleOverlay);
  on('back', () => go(''));
  try {
    const { scene } = await makeScene(library, CONFIGS[0]);
    scene.setOrbit(true);
    screenEl.hidden = true;
    let last = performance.now();
    const frame = (now) => {
      scene.render(now / 1000);
      updateOverlay(Math.max(now - last, 0.01), now, library, scene);
      last = now;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  } catch (error) {
    console.error(error);
    bar.hidden = true;
    panel(`<h1>${NAMES[library]} could not start</h1><p>${esc(error.message ?? error)}</p><button id="home">Back</button>`);
    on('home', () => go(''));
  }
}

// ---- speed test ----
async function measure(scene, library, warm, seconds) {
  scene.setOrbit(false);
  const deltas = [];
  let start, last;
  for (;;) {
    const now = await nextFrame();
    start ??= now;
    const t = (now - start) / 1000;
    scene.render(t);
    if (last !== undefined) {
      updateOverlay(now - last, now, library, scene);
      if (t > warm) deltas.push(Math.round((now - last) * 100) / 100);
    }
    last = now;
    if (t >= warm + seconds && deltas.length) return deltas;
  }
}

async function runOne() {
  const state = read(STATE);
  if (!state || state.runs.length >= QUEUE.length) return go('');
  const index = state.runs.length;
  const { config, library } = QUEUE[index];
  const run = { config, library };
  bar.innerHTML = `<span>Test ${index + 1} of ${QUEUE.length}: ${NAMES[library]}, ${CONFIGS[config].label}. Please do not touch.</span><button id="cancel">Stop test</button>`;
  bar.hidden = false;
  on('cancel', () => { localStorage.removeItem(STATE); go(''); });
  screenEl.hidden = true;

  // A minimised or covered window stops drawing, which would ruin the numbers: redo this run when it is back.
  const redoWhenVisible = () => {
    const redo = () => { if (!document.hidden) { write(STATE, { ...state, attempts: 0 }); location.reload(); } };
    document.addEventListener('visibilitychange', redo);
    redo();
  };
  let hidden = document.hidden;
  document.addEventListener('visibilitychange', () => { if (document.hidden && !hidden) { hidden = true; redoWhenVisible(); } });
  if (hidden) return redoWhenVisible();

  state.attempts += 1;
  write(STATE, state);
  try {
    if (state.attempts > 2) throw new Error('the page stopped twice during this run');
    overlay.hidden = false;
    overlay.textContent = `${NAMES[library]}\nloading…`;
    const work = (async () => {
      const { scene, build } = await makeScene(library, CONFIGS[config]);
      scene.render(0);
      await nextFrame();
      return { scene, build, load: performance.now() };
    })();
    let timer;
    const tooSlow = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('loading took over 2 minutes')), 120000); });
    const { scene, build, load } = await Promise.race([work, tooSlow]);
    clearTimeout(timer);
    run.build = build;
    run.load = load;
    run.deltas = await measure(scene, library, state.warm, state.measure);
    Object.assign(run, scene.stats?.() ?? {});
    run.buffer = `${canvas.width} x ${canvas.height}`;
    const files = performance.getEntriesByType('resource').filter((e) => e.name.includes(`/vendor/${library}/`));
    run.bytes = files.reduce((n, e) => n + e.decodedBodySize, 0);
    run.packed = files.reduce((n, e) => n + e.encodedBodySize, 0);
  } catch (error) {
    console.error(error);
    run.error = String(error.message ?? error);
  }
  if (hidden) return; // the redo handler owns this run
  state.runs.push(run);
  state.attempts = 0;
  write(STATE, state);
  if (state.runs.length < QUEUE.length) return go('?run');
  write(RESULTS, {
    date: new Date().toISOString(), gpu, userAgent: navigator.userAgent,
    screen: screenText(), dpr: devicePixelRatio, warm: state.warm, measure: state.measure, runs: state.runs,
  });
  localStorage.removeItem(STATE);
  go(state.auto ? '?results&auto=1' : '?results');
}

// ---- results ----
const codeLines = () => Promise.all(LIBS.map(async (l) => {
  const r = await fetch(`src/render/${l}-scene.js`);
  return r.ok ? countCodeLines(await r.text()) : null;
}));

async function results() {
  const data = read(RESULTS);
  if (!data) return go('');
  const code = await codeLines().catch(() => [null, null]);
  const size = (key) => LIBS.map((l) => {
    const n = data.runs.find((r) => r.library === l && r[key])?.[key];
    return n ? n / 1e6 : null;
  });
  const extras = [
    ['Least code (lines in the scene file)', code, 0],
    ['Library files loaded (MB)', size('bytes'), 2],
    ['Library download as sent (MB)', size('packed'), 2],
  ];
  const cells = (values, digits, dir) => {
    const win = winner(values[0], values[1], dir);
    return values.map((v, i) => `<td${win === i ? ' class="win"' : ''}>${show(v, digits)}</td>`).join('');
  };
  const group = (label) => `<tr class="group"><th colspan="3">${label}</th></tr>`;
  const errors = new Set();
  let rows = '';
  CONFIGS.forEach((c, i) => {
    const pair = LIBS.map((l) => combine(data.runs, i, l));
    pair.forEach((p, j) => { if (p.error) errors.add(`${NAMES[LIBS[j]]}, ${c.label}: ${p.error}`); });
    rows += group(c.label) + METRICS.map(([key, label, digits, dir]) =>
      `<tr><td>${label}</td>${cells(pair.map((p) => p[key]), digits, dir)}</tr>`).join('');
  });
  rows += group('Code and download') + extras.map(([label, values, digits]) =>
    `<tr><td>${label}</td>${cells(values, digits, -1)}</tr>`).join('');

  panel(`
    <h1>Speed test results</h1>
    <p>Green marks the better library in each row. No green means they are about the same.</p>
    <div class="row">
      <button id="copy" class="primary">Copy results</button>
      <button id="again">Run again</button>
      <button id="home">Start screen</button>
      <span id="copied" class="ok" role="status"></span>
    </div>
    <p class="note">The browser never draws faster than the screen refreshes (60 per second on the Dell), so if both libraries reach that with 1 phone, compare the 16 and 49 phone rows to see which has more power to spare.</p>
    ${errors.size ? `<p role="alert">Some runs failed: ${[...errors].map(esc).join('; ')}</p>` : ''}
    <table><thead><tr><th>Measure</th><th>three.js</th><th>Babylon.js</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="note">${esc(data.gpu)} · ${esc(data.screen)} · pixel ratio ${esc(data.dpr)} · ${esc(new Date(data.date).toLocaleString())}</p>`, true);

  const text = summaryText(data, extras.map(([label, values, digits]) => [label, values.map((v) => show(v, digits))]));
  on('copy', async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = Object.assign(document.createElement('textarea'), { value: text });
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      if (!ok) { $('copied').textContent = 'Copy failed'; return; }
    }
    $('copied').textContent = 'Copied!';
  });
  on('again', () => startTest(false));
  on('home', () => go(''));
  window.__results = {
    ...data, text, code,
    summary: CONFIGS.map((c, i) => ({ ...c, ...Object.fromEntries(LIBS.map((l) => [l, combine(data.runs, i, l)])) })),
    perRun: data.runs.map((r) => ({ library: r.library, config: r.config, error: r.error, ...(r.deltas && frameStats(r.deltas)) })),
  };
}

// ---- start ----
async function start() {
  if (query.has('results')) return results(); // readable even without WebGPU
  gpu = await findGpu().catch(() => null);
  if (!gpu) {
    panel(`
      <h1>This browser cannot run the 3D test</h1>
      <p>It needs WebGPU (the browser's way of using the graphics chip), and none is available here.</p>
      <p>What to do:<br>1. Use an up-to-date <b>Chrome</b> or <b>Edge</b>, then reload this page.<br>
      2. If it still fails, type <b>chrome://gpu</b> in the address bar (edge://gpu in Edge) and look for <b>"WebGPU: Hardware accelerated"</b>.</p>`);
    return;
  }
  if (query.has('run')) return runOne();
  if (query.has('auto')) return startTest(true);
  const library = query.get('view');
  return LIBS.includes(library) ? view(library) : menu();
}
start();
