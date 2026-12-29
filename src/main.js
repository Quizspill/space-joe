// Start-up: checks the browser, builds the game, hands it to the UI and runs the garage and house behind it.
import { config } from './config/start-values.js';
import { names } from './data/names.js';
import { createGame } from './core/game.js';
import { startLoop } from './core/loop.js';
import { createDebugOverlay } from './core/debug-overlay.js';
import { showLoading } from './ui/loading.js';

const $ = (id) => document.getElementById(id);
const canvas = $('view');
document.title = names.game.title;
const loading = showLoading(names.game.title);
loading.progress(0.02, 'Starting');

/** A full-screen message for when the game cannot run. Look: the card in src/ui/ui.css. */
function stop(title, ...lines) {
  loading.done();
  const make = (tag, className, ...children) => {
    const el = Object.assign(document.createElement(tag), { className });
    el.append(...children);
    return el;
  };
  const reload = make('button', 'btn tape', 'Reload this page');
  reload.addEventListener('click', () => location.reload());
  $('message').replaceChildren(make('div', 'card', make('h2', '', title), ...lines.map((line) => make('p', '', line)), make('div', 'buttons', reload)));
  $('message').hidden = false;
  $('ui').hidden = true;
  reload.focus();
}

/** Two open copies would save over each other, so only one tab may run the game. True if this tab may. */
const onlyTab = () => new Promise((resolve) => {
  if (!navigator.locks) return resolve(true);
  navigator.locks.request('space-joe', { ifAvailable: true }, (lock) => {
    resolve(!!lock);
    return lock && new Promise(() => {}); // held until the tab closes
  }).catch(() => resolve(true));
});

/** Every material name in the house's parts, so they can be made one by one with the bar moving. */
function materialsIn(thing, found = new Set(), seen = new Set()) {
  if (!thing || typeof thing !== 'object' || ArrayBuffer.isView(thing) || seen.has(thing)) return found;
  seen.add(thing);
  if (typeof thing.material === 'string') found.add(thing.material);
  for (const value of Object.values(thing)) materialsIn(value, found, seen);
  return found;
}

async function loadWorld(game) {
  let arrived = 0;
  const count = (promise) => promise.then((x) => { loading.progress(0.1 + 0.04 * ++arrived, 'Downloading the game'); return x; });
  const [{ buildHouse }, { loadJoe, loadHands }, { buildMaterials }, { createWorld }] = await Promise.all([
    import('./world/house.js'), import('./models/characters/index.js'), import('./materials/library.js'), import('./world/world.js'),
  ].map(count));
  const [joe, hands] = await Promise.all([loadJoe(), loadHands()].map(count));
  loading.progress(0.36, 'Building the house');
  const breathe = () => new Promise((resolve) => setTimeout(resolve, 0)); // let the bar repaint
  await breathe();
  const house = buildHouse(), ids = [...materialsIn([house, joe, hands])];
  for (const [i, id] of ids.entries()) {
    buildMaterials([id]);
    loading.progress(0.4 + 0.45 * ((i + 1) / ids.length), 'Painting walls, floors and things');
    await breathe();
  }
  loading.progress(0.86, 'Lighting the rooms (the longest step)');
  await breathe();
  const world = await createWorld(canvas, {
    game, house, joe, hands, materials: new Proxy({}, { get: (_, id) => buildMaterials([id])[id] }), hdrUrl: 'assets/hdri/studio_small_09_1k.hdr',
  });
  const resize = () => world.resize(game.settings.renderScale);
  addEventListener('resize', resize);
  game.events.addEventListener('settingchange', resize);
  world.lost?.then((info) => pictureFailed(info.message)); // the graphics driver restarted
  return world;
}

async function start() {
  const adapter = await navigator.gpu?.requestAdapter().catch(() => null);
  if (!adapter) {
    return stop('This browser cannot show the game',
      'The game draws its 3D pictures with a browser feature called WebGPU, and it is missing or switched off here.',
      'Use the newest version of Chrome or Edge on a computer. If you already do, open the browser settings, search for "graphics acceleration", switch it on and restart the browser.');
  }
  if (!await onlyTab()) {
    return stop('The game is already open in another tab',
      'Two open copies would save over each other. Close the other tab first.');
  }

  const game = createGame({ config, names });
  await game.save.peek();
  if (game.save.isNewer) {
    return stop('Reload to get the newest version',
      'Your saved game was made by a newer version of the game than this page. Your save is safe and has not been changed.',
      'If this message comes back after reloading, hold Ctrl and press F5.');
  }
  game.world = null; // the 3D side, once it has loaded
  let smooth = 1000 / 60;

  if (!document.hasFocus()) game.pause('blur');
  addEventListener('blur', () => {
    game.pause('blur');
    if (game.isPlaying) game.save.now('blur');
  });
  addEventListener('focus', () => game.resume('blur'));
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return game.resume('hidden');
    game.pause('hidden');
    if (game.isPlaying) game.save.now('hidden');
  });
  let unsaved = false;
  game.events.addEventListener('saveerror', () => { unsaved = true; });
  game.events.addEventListener('saved', () => { unsaved = false; });
  addEventListener('beforeunload', (e) => {
    if (game.isPlaying && unsaved) e.preventDefault(); // the last save failed: let the browser ask first
  });
  game.events.addEventListener('saved', () => navigator.storage?.persist?.(), { once: true }); // ask the browser not to clear saves

  const [{ mountUI }, { icon }] = await Promise.all([import('./ui/index.js'), import('./ui/icons.js')]);
  $('notice').insertAdjacentHTML('afterbegin', icon('warn'));
  $('ui').inert = true; // nothing under the loading screen can be clicked or typed at
  await mountUI($('ui'), game);
  $('message').hidden = true;
  loading.progress(0.1, 'Downloading the game');

  const updateOverlay = createDebugOverlay($('debug'), { game, canvas, getStats: () => game.world?.stats() });
  startLoop((passed, now) => {
    const seconds = passed / 1000;
    smooth += (passed - smooth) * 0.05;
    game.fps = 1000 / Math.max(smooth, 0.01);
    game.step(seconds);
    try {
      // Behind the phone the picture stands still: nothing there moves, and the listing photos need the graphics chip.
      if (!document.querySelector('.phone-screen')) game.world?.render(Math.min(seconds, config.time.maxStepSeconds));
    } catch (error) {
      game.world = null;
      pictureFailed(error);
    }
    updateOverlay(now);
  });
  const ready = () => {
    loading.progress(1, 'Ready');
    loading.done();
    $('ui').inert = false;
    $('ui').querySelector('.title-screen :is([data-focus], [data-do])')?.focus();
  };
  loadWorld(game).then((world) => { game.world = world; }, pictureFailed).then(ready);
}

function pictureFailed(error) {
  console.error('The 3D picture stopped:', error);
  $('notice').hidden = false;
}

start().catch((error) => {
  console.error(error);
  stop('The game could not start', 'Check your internet connection, then reload.', `Technical detail: ${error.message ?? error}`);
});
