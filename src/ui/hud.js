// The in-world display. Touches the page only when a value changes: the clock once per game minute.
import { icon } from './icons.js';
import { money, longDate, capital, dayProgress } from './format.js';

const TIRED = 14 / 16, VERY_TIRED = 15 / 16; // two hours and one hour before the end of the day

export function createHud(root, game, { onMenu, onBed }) {
  const { wakeHour, awakeHours } = game.config.time;
  root.insertAdjacentHTML('beforeend', `
    <div class="dusk"></div>
    <div class="hud" hidden>
      <div class="plate hud-time">
        <div class="hud-clock num" data-id="clock"></div>
        <div class="hud-day"><b data-id="date"></b><span><span data-id="season"></span><span data-id="day"></span></span></div>
        ${ruler(wakeHour, awakeHours)}
        <p class="hud-tired" data-id="tired" role="status"></p>
        <button class="btn tape" data-id="bed" hidden>${icon('bed')}Go to bed</button>
      </div>
      <div class="hud-right">
        <div class="hud-note" data-id="saved" role="status"></div>
        <div class="plate hud-money"><span class="num" data-id="money"></span><i class="num" data-id="delta" aria-hidden="true"></i></div>
        <button class="btn hud-menu" data-id="menu" aria-label="Menu">${icon('menu')}<kbd>Esc</kbd></button>
      </div>
    </div>
    <div class="plate fps num" hidden></div>`);
  const hud = root.querySelector('.hud'), dusk = root.querySelector('.dusk'), fps = root.querySelector('.fps');
  const $ = Object.fromEntries([...hud.querySelectorAll('[data-id]')].map((el) => [el.dataset.id, el]));
  const elapsed = hud.querySelector('.ruler-fill'), pointer = hud.querySelector('.ruler-pointer');
  $.menu.addEventListener('click', onMenu);
  $.bed.addEventListener('click', onBed);

  // A live region speaks each time it is written to, so only write real changes.
  const put = (el, text) => { if (el.textContent !== text) el.textContent = text; };

  function time() {
    const { clock } = game;
    put($.clock, clock.timeString());
    const p = dayProgress(clock.hour, clock.minute, wakeHour, awakeHours);
    elapsed.style.transform = `scaleX(${p})`;
    pointer.style.transform = `translateX(${p * 100}%)`;
    const late = clock.isExhausted || p >= TIRED;
    put($.tired, clock.isExhausted ? 'Too tired to work' : p >= VERY_TIRED ? 'Very tired, bed soon' : late ? 'Getting tired' : '');
    $.bed.hidden = !clock.isExhausted;
    dusk.style.opacity = late ? 0.35 + 0.65 * (p - TIRED) / (1 - TIRED) : 0;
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

  let hide;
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
  game.events.addEventListener('saved', () => note('Saved', 'check'));
  game.events.addEventListener('saveerror', () => note('Saving is off', 'warn', true));
  syncFps();

  return {
    syncFps,
    show() {
      all();
      hud.hidden = false;
      if (game.save.available === false) note('Saving is off', 'warn', true);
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
