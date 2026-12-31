// Every screen in the game. Look and rules: UI_STYLE_GUIDE.md.
import { createStack } from './stack.js';
import { createHud } from './hud.js';
import { openTitle, openPause } from './menus.js';
import { openDayEnd, openNight } from './night.js';
import { createBench } from './bench.js';
import { openPhone } from './phone.js';
import { createMarket } from './market/data.js';

const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('./ui.css', import.meta.url).href;
const styled = new Promise((resolve) => { css.onload = css.onerror = resolve; });
document.head.append(css);

/** Call once, when `game` is complete. Resolves when the title screen is showing. */
export async function mountUI(root, game) {
  await styled;
  root.classList.add('ui', 'over-view');
  const stack = createStack(root, game);
  const market = createMarket(game);
  let phone; // the last phone screen opened
  const ui = {
    game,
    stack,
    market,
    phone() { if (game.isPlaying && !stack.top()) phone = openPhone(ui, market); },
    /** From the repair table: e-Buy, open on the new part that is needed. */
    browsePart(slot) {
      const r = game.state.repair, sheet = r.devices[r.benchDevice]?.sheet;
      if (sheet && !stack.top()) phone = openPhone(ui, market, { app: 'ebuy', view: 'results', filters: market.needPart(sheet, slot) });
    },
    enterGame() { ui.hud.show(); stack.clear(); ui.bench.refresh(); moveMarkets(); if (game.clock.isExhausted) openDayEnd(ui); },
    async showTitle() { stack.clear(); ui.hud.hide(); ui.bench.calm(); await openTitle(ui); },
  };
  ui.hud = createHud(root, game, { onMenu: () => openPause(ui), onPhone: () => ui.phone() });
  ui.bench = createBench(root, ui);

  const badge = () => ui.hud.unread(market.unread() + (game.state.repair?.text ? 1 : 0));
  // Buyers arrive and auctions end while the clock runs.
  function moveMarkets() {
    if (!game.isPlaying) return;
    if (market.update()) phone?.refresh();
    badge();
  }
  for (const type of ['tick', 'newday']) game.events.addEventListener(type, moveMarkets);
  addEventListener('keydown', (e) => {
    if (e.code === 'KeyP' && !e.repeat && !e.target.matches?.('input, textarea, select')) {
      if (stack.top()?.el.classList.contains('phone-screen')) stack.top().close();
      else ui.phone();
    }
  });
  game.events.addEventListener('pausechange', () => game.isPlaying && badge());
  game.events.addEventListener('repair', ({ detail }) => { if (detail.type === 'text') { badge(); phone?.refresh(); } });
  game.events.addEventListener('exhausted', () => openDayEnd(ui));
  game.events.addEventListener('bedtime', () => openNight(ui)); // Joe used his bed in the house
  // While Joe walks, the first Esc only frees the mouse and never arrives here as a key.
  game.events.addEventListener('mousefree', () => { if (game.isPlaying && !stack.top()) openPause(ui); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    if (e.repeat) return;
    if (stack.top()) stack.top().onEsc?.();
    else if (game.isPlaying && !game.world?.onEsc()) openPause(ui); // at the table Esc first puts the tool down, then stands up
  });
  await openTitle(ui);
}
