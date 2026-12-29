// The loading screen: up from page open until the 3D world is ready, then it fades into the title menu.
// The page's own card comes and goes under it. Look: .loading in ui.css.

const TIPS = [
  'Press P to get your phone out.',
  'The clock keeps running while you are on your phone.',
  'At the repair table, Esc first puts the tool down, then stands you up.',
  'Look for broken speakers on Marketplace and e-Buy. Fixed ones can be listed again.',
  'e-Buy keeps 10% of what you sell.',
  'On Marketplace you can offer less than the asking price.',
  'The game saves by itself. The pause menu can also export a save file as a backup.',
];

/** progress(0..1, what is happening) only ever moves the bar forward; done() fades the screen away. */
export function showLoading(title) {
  const el = document.createElement('div');
  el.className = 'ui loading';
  el.innerHTML = `<div class="loading-box"><h1></h1>
    <div class="loading-bar" role="progressbar" aria-label="Loading the game" aria-valuemin="0" aria-valuemax="100"><i></i></div>
    <p class="loading-step" role="status"></p><p class="loading-tip"></p></div>`;
  const find = (s) => el.querySelector(s), bar = find('.loading-bar'), tip = find('.loading-tip');
  find('h1').textContent = title;
  let n = Math.floor(Math.random() * TIPS.length), reached = 0;
  const next = () => { tip.textContent = `Tip: ${TIPS[n++ % TIPS.length]}`; };
  next();
  const turn = setInterval(next, 6000);
  document.body.append(el);
  return {
    progress(share, step) {
      reached = Math.max(reached, Math.min(share, 1));
      find('.loading-bar i').style.transform = `scaleX(${reached})`;
      bar.setAttribute('aria-valuenow', Math.round(reached * 100));
      if (step) find('.loading-step').textContent = step;
    },
    done() {
      clearInterval(turn);
      el.classList.add('gone');
      setTimeout(() => el.remove(), 700);
    },
  };
}
