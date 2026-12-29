// Start-up: checks the browser, builds the game, hands it to the UI and runs the garage and house behind it.
import { config } from './config/start-values.js';
import { names } from './data/names.js';
import { createGame } from './core/game.js';
import { startLoop } from './core/loop.js';
import { createDebugOverlay } from './core/debug-overlay.js';

const $ = (id) => document.getElementById(id);
const canvas = $('view');
document.title = names.game.title;

/** A full-screen message for when the game cannot run. Look: the card in src/ui/ui.css. */
function stop(title, ...lines) {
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

async function loadWorld(game) {
  const [{ buildHouse }, { loadJoe, loadHands }, { buildMaterials }, { createWorld }] = await Promise.all([
    import('./world/house.js'), import('./models/characters/index.js'), import('./materials/library.js'), import('./world/world.js'),
  ]);
  const [joe, hands] = await Promise.all([loadJoe(), loadHands()]);
  const world = await createWorld(canvas, {
    game, house: buildHouse(), joe, hands, materials: new Proxy({}, { get: (_, id) => buildMaterials([id])[id] }), hdrUrl: 'assets/hdri/studio_small_09_1k.hdr',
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
  await mountUI($('ui'), game);
  $('message').hidden = true;

  const updateOverlay = createDebugOverlay($('debug'), { game, canvas, getStats: () => game.world?.stats() });
  startLoop((passed, now) => {
    const seconds = passed / 1000;
    smooth += (passed - smooth) * 0.05;
    game.fps = 1000 / Math.max(smooth, 0.01);
    game.step(seconds);
    try {
      game.world?.render(Math.min(seconds, config.time.maxStepSeconds));
    } catch (error) {
      game.world = null;
      pictureFailed(error);
    }
    updateOverlay(now);
  });
  loadWorld(game).then((world) => { game.world = world; }, pictureFailed);
}

function pictureFailed(error) {
  console.error('The 3D picture stopped:', error);
  $('notice').hidden = false;
}

start().catch((error) => {
  console.error(error);
  stop('The game could not start', 'Check your internet connection, then reload.', `Technical detail: ${error.message ?? error}`);
});
