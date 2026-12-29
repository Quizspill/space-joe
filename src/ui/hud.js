// The in-world display. Touches the page only when a value changes: the clock once per game minute.
import { icon } from './icons.js';
import { money, longDate, capital, dayProgress } from './format.js';

export function createHud(root, game, { onMenu, onPhone }) {
  const { wakeHour, awakeHours, tiredFromHour, veryTiredFromHour } = game.config.time;
  const tiredAt = dayProgress(tiredFromHour, 0, wakeHour, awakeHours);
  root.insertAdjacentHTML('beforeend', `
    <div class="dusk"></div>
    <div class="hud" hidden>
      <div class="plate hud-time">
        <div class="hud-clock num" data-id="clock"></div>
        <div class="hud-day"><b data-id="date"></b><span><span data-id="season"></span><span data-id="day"></span></span></div>
        ${ruler(wakeHour, awakeHours)}
        <p class="hud-tired" data-id="tired" role="status"></p>
      </div>
      <div class="plate hud-paused" data-id="paused" role="status"></div>
      <div class="hud-right">
        <div class="hud-note" data-id="saved" role="status"></div>
        <div class="plate hud-money"><span class="num" data-id="money"></span><i class="num" data-id="delta" aria-hidden="true"></i></div>
        <button class="btn hud-menu" data-id="phone">${icon('phone')}Phone<b data-id="unread"></b><kbd>P</kbd></button>
        <button class="btn hud-menu" data-id="menu" aria-label="Menu">${icon('menu')}<kbd>Esc</kbd></button>
      </div>
    </div>
    <div class="plate fps num" hidden></div>`);
  const hud = root.querySelector('.hud'), dusk = root.querySelector('.dusk'), fps = root.querySelector('.fps');
  const $ = Object.fromEntries([...hud.querySelectorAll('[data-id]')].map((el) => [el.dataset.id, el]));
  const elapsed = hud.querySelector('.ruler-fill'), pointer = hud.querySelector('.ruler-pointer');
  $.menu.addEventListener('click', onMenu);
  $.phone.addEventListener('click', onPhone);

  // A live region speaks each time it is written to, so only write real changes.
  const put = (el, text) => { if (el.textContent !== text) el.textContent = text; };

  function time() {
    const { clock } = game;
    put($.clock, clock.timeString());
    const p = dayProgress(clock.hour, clock.minute, wakeHour, awakeHours);
    elapsed.style.transform = `scaleX(${p})`;
    pointer.style.transform = `translateX(${p * 100}%)`;
    const late = clock.isExhausted || clock.hour >= tiredFromHour;
    put($.tired, clock.isExhausted ? 'Too tired to work, time for bed' : clock.hour >= veryTiredFromHour ? 'Very tired, bed soon' : late ? 'Getting tired' : '');
    dusk.style.opacity = late ? 0.35 + 0.65 * (p - tiredAt) / (1 - tiredAt) : 0;
  }

  let shown = 0;
  function cash(animate) {
    const now = game.state.money, change = now - shown;
    shown = now;
    put($.money, money(now));
    if (!animate || !change || hud.hidden) return;
    $.delta.textContent = `${change > 0 ? '+' : ''}${money(change)}`;
    $.delta.className = `num ${change > 0 ? 'good' : 'bad'}`;
    $.delta.animate({ opacity: [0, 1, 1, 0], transform: ['translateY(-.5rem)', 'none', 'none', 'translateY(.25rem)'], offset: [0, 0.1, 0.8, 1] }, 2400);
  }

  function all() {
    const { clock } = game;
    put($.date, longDate(clock.dateISO));
    $.season.innerHTML = `${icon(clock.season.toLowerCase())}${capital(clock.season)}`;
    put($.day, `Day ${clock.day}`);
    time();
    cash(false);
  }

  let hide, problem = ''; // why the last save failed, until one works again
  function note(text, iconName, stay) {
    clearTimeout(hide);
    $.saved.innerHTML = `${icon(iconName)}<span></span>`;
    $.saved.lastChild.textContent = text;
    $.saved.classList.toggle('bad', iconName === 'warn');
    $.saved.classList.add('show');
    if (!stay) hide = setTimeout(() => $.saved.classList.remove('show'), 2200);
  }

  let counter;
  function syncFps() {
    const { showFps } = game.settings;
    clearInterval(counter);
    fps.hidden = !showFps;
    if (!showFps) return;
    const read = () => put(fps, `${Math.round(game.fps)} fps`);
    read();
    counter = setInterval(read, 500);
  }

  game.events.addEventListener('tick', time);
  game.events.addEventListener('exhausted', time);
  game.events.addEventListener('newday', all);
  game.events.addEventListener('loaded', all);
  game.events.addEventListener('moneychange', () => cash(true));
  game.events.addEventListener('saved', ({ detail }) => {
    problem = '';
    if (detail.reason === 'new' || detail.reason === 'blur') $.saved.classList.remove('show'); // nothing the player did or waits for
    else note('Saved', 'check');
  });
  game.events.addEventListener('saveerror', ({ detail }) => {
    problem = detail.reason;
    note('Not saved', 'warn', true);
  });
  // Another window is in front, so the clock stands still. A click anywhere brings the focus, and the game, back.
  game.events.addEventListener('pausechange', ({ detail }) => {
    $.paused.innerHTML = detail.reasons.includes('blur') ? `${icon('pause')}Paused, click to go on` : '';
  });
  syncFps();

  return {
    syncFps,
    unread(n) { put($.unread, n ? String(n) : ''); },
    get saveProblem() { return problem; },
    show() {
      all();
      hud.hidden = false;
      if (problem) note('Not saved', 'warn', true);
      else $.saved.classList.remove('show');
    },
    hide() { hud.hidden = true; dusk.style.opacity = 0; },
  };
}

/** The waking day as a printed ruler: a tick per hour, a number every four. */
function ruler(wakeHour, awakeHours) {
  let ticks = '', numbers = '';
  for (let h = 0; h <= awakeHours; h++) {
    const x = (h / awakeHours) * 320, big = h % 4 === 0;
    ticks += `M${x} 0v${big ? 9 : 5}`;
    if (big) numbers += `<span style="left:${(h / awakeHours) * 100}%">${String((wakeHour + h) % 24).padStart(2, '0')}</span>`;
  }
  return `<div class="ruler" aria-hidden="true">
    <div class="ruler-track"><div class="ruler-fill"></div></div>
    <svg viewBox="-1 0 322 10"><path d="${ticks}"/></svg>
    <div class="ruler-pointer"></div>
    <div class="ruler-numbers num">${numbers}</div>
  </div>`;
}
