// The end of the day: the bedtime card, the night over the town, and the new day.
import { icon } from './icons.js';
import { esc, money, longDate, capital } from './format.js';
import { ask } from './menus.js';
import { town } from './town.js';

export async function openDayEnd(ui) {
  const { game } = ui;
  game.pause('dayend');
  const answer = await ask(ui, {
    title: `It is ${game.clock.timeString()}`,
    body: `<p>${esc(game.names.character.first)} has been up for ${game.config.time.awakeHours} hours and is too tired to work. Anything on the bench stays there until morning.</p>`,
    buttons: [{ id: 'bed', label: `${icon('bed')}Go to bed`, main: true }, { id: 'later', label: 'Not yet' }], // STAGE 3: move to the bed in the house
    safe: 'later',
  });
  if (answer === 'bed') await openNight(ui);
  game.resume('dayend');
}

export async function openNight(ui) {
  const { game } = ui;
  const from = game.clock.hour;
  const screen = ui.stack.push({
    className: 'night',
    label: 'Night',
    covers: true,
    reason: 'sleep',
    onEsc: () => skip(),
    html: `${town()}<p class="night-clock num" aria-hidden="true">${game.clock.timeString()}</p><p class="night-hint">Press any key to skip</p>`,
  });
  const { el } = screen;
  let hours;
  const skip = () => el.getAnimations({ subtree: true }).forEach((a) => a.finish());
  el.addEventListener('pointerdown', skip);
  el.addEventListener('keydown', skip);
  try {
    const summary = game.sleep();
    // The clock runs through the night's hours while the moon crosses.
    const wake = game.clock.hour, steps = (wake - from + 24) % 24;
    let h = 0;
    hours = setInterval(() => {
      if (++h > steps) return clearInterval(hours);
      el.querySelector('.night-clock').textContent = `${String((from + h) % 24).padStart(2, '0')}:00`;
    }, 3000 / steps);
    await Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished));
    await newDay(el, summary);
  } finally {
    clearInterval(hours);
    screen.close();
  }
}

function newDay(el, s) {
  return new Promise((resolve) => {
    el.removeAttribute('aria-label');
    el.insertAdjacentHTML('beforeend', `<div class="centre morning"><div class="card">
      <h2>${longDate(s.dateISO)}</h2>
      <p class="morning-day">${icon(s.season.toLowerCase())}<span class="num">${capital(s.season)}, day ${s.day}</span></p>
      <dl class="facts">
        <dt>${icon('food')}Food</dt><dd class="num ${s.foodPaid ? 'bad' : ''}">${s.foodPaid ? money(-s.foodCost) : 'Skipped'}</dd>
        <dt class="total">Money</dt><dd class="num total">${money(s.money)}</dd>
      </dl>
      ${s.overnight.map((text) => `<p>${esc(text)}</p>`).join('')}
      ${s.foodPaid ? '' : `<p>There was not enough money for food (${money(s.foodCost)}), so nothing was paid.</p>`}
      <div class="buttons"><button class="btn tape">Start the day</button></div>
    </div></div>`);
    const button = el.querySelector('.btn');
    button.focus({ preventScroll: true });
    button.addEventListener('click', resolve);
  });
}
