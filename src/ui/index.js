// Every screen in the game. Look and rules: UI_STYLE_GUIDE.md.
import { createStack } from './stack.js';
import { createHud } from './hud.js';
import { openTitle, openPause } from './menus.js';
import { openDayEnd, openNight } from './night.js';

const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('./ui.css', import.meta.url).href;
const styled = new Promise((resolve) => { css.onload = css.onerror = resolve; });
document.head.append(css);

/** Call once, when `game` is complete. Resolves when the title screen is showing. */
export async function mountUI(root, game) {
  await styled;
  root.classList.add('ui');
  const stack = createStack(root, game);
  const ui = {
    game,
    stack,
    enterGame() { ui.hud.show(); stack.clear(); if (game.clock.isExhausted) openDayEnd(ui); },
    async showTitle() { stack.clear(); ui.hud.hide(); await openTitle(ui); },
    sleep: () => openNight(ui),
  };
  ui.hud = createHud(root, game, { onMenu: () => openPause(ui), onBed: ui.sleep });

  game.events.addEventListener('exhausted', () => openDayEnd(ui));
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    if (e.repeat) return;
    if (stack.top()) stack.top().onEsc?.();
    else if (game.isPlaying) openPause(ui);
  });
  await openTitle(ui);
}
