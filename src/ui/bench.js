// What Joe sees while walking and at the table: prompts, the red warning tint, the speaker's state and the meter.
import { icon } from './icons.js';
import { esc } from './format.js';
import { createMeterDisplay } from './meter-display.js';
import { openJob, openNotes } from './sheets.js';
import { LIGHTS, SMELLS, SOUNDS } from './words.js';

// Words for the tint, so colour is never the only warning. They name the sign the player can feel, not the damage.
const RISKS = {
  slip: 'The bit is slipping', grind: 'Pressing hard on the screw', snap: 'The screw is giving', crack: 'The plastic is bending',
  overtighten: 'The screw is getting very tight', long_screw: 'This screw goes in too deep', tear: 'A wire is pulling tight',
  bend: 'The plug is going in crooked', puncture: 'The battery is under strain', short: 'Metal is close to the battery contacts',
  wet: 'It is still wet', scratch: 'The tool is scraping', static: 'The air is dry and crackly',
};

export function createBench(root, ui) {
  const { game } = ui, { events } = game;
  root.querySelector('.dusk').insertAdjacentHTML('beforebegin', '<div class="tint"></div>');
  root.querySelector('.hud').insertAdjacentHTML('beforeend', `
    <div class="spot" hidden></div>
    <svg class="ring" viewBox="0 0 48 48" hidden aria-hidden="true"><circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="20" pathLength="100"/></svg>
    <div class="plate next-step" hidden><p data-cue="next" role="status"></p><button class="btn tape" hidden></button></div>
    <div class="cues">
      <p class="cue cue-risk" data-cue="risk" aria-hidden="true"></p>
      <p class="cue" data-cue="say" role="status"></p>
      <p class="cue cue-prompt" data-cue="prompt"></p>
    </div>
    <div class="bench-bar" hidden>
      <button class="btn" data-key="N">${icon('notes')}Repair notes<kbd>N</kbd></button>
      <button class="btn" data-key="J">${icon('job')}Job card<kbd>J</kbd></button>
      <button class="btn" data-key="up">${icon('exit')}Stand up</button>
    </div>
    <div class="bench-state" hidden>
      <div class="plate meter" hidden></div>
      <p class="plate device-state" data-cue="state"></p>
    </div>`);
  const tint = root.querySelector('.tint'), bar = root.querySelector('.bench-bar'), side = root.querySelector('.bench-state'), meterPlate = root.querySelector('.meter');
  const spot = root.querySelector('.spot'), ring = root.querySelector('.ring'), step = root.querySelector('.next-step'), go = step.querySelector('button');
  const $ = Object.fromEntries([...root.querySelectorAll('[data-cue]')].map((el) => [el.dataset.cue, el]));
  const meter = createMeterDisplay();
  meterPlate.append(meter.canvas);
  const put = (el, html) => { if (el.last !== html) { el.last = html; el.innerHTML = html; } };

  const world = () => (game.isPlaying ? game.world : null);
  const atTable = () => world()?.mode === 'bench';
  const device = () => (atTable() ? game.state.repair?.benchDevice ?? null : null);

  function prompt() {
    const w = world(), t = w?.target;
    if (!w) return put($.prompt, '');
    if (t) {
      const what = `<b>${esc(t.verb)}</b>${t.name ? ` ${esc(t.name)}` : ''}`;
      if (!t.ready) return put($.prompt, esc(t.why ?? ''));
      return put($.prompt, w.mode === 'walk' ? `<kbd class="key">E</kbd><span>${what}</span>` : `<span>${what}</span>${t.how ? `<small>${esc(t.how)}</small>` : ''}`);
    }
    put($.prompt, w.mode === 'walk' && !document.pointerLockElement ? 'Click to look around' : '');
  }

  function state() {
    const id = device();
    bar.hidden = !atTable();
    side.hidden = !id;
    for (const b of bar.querySelectorAll('[data-key="N"], [data-key="J"]')) b.hidden = !id;
    if (!id) return;
    const b = game.repair?.behaviour(id);
    put($.state, b ? [LIGHTS[b.light], SOUNDS[b.sound], SMELLS[b.smell]].filter(Boolean).map((t) => `<span>${t}</span>`).join('') : '');
  }

  let fade;
  function say(text, ms = 4500) {
    clearTimeout(fade);
    $.say.textContent = text;
    $.say.classList.add('show');
    fade = setTimeout(() => $.say.classList.remove('show'), ms);
  }

  let shown = 0;
  function feel({ tint: strength = 0, risk = null, say: text, reading = null }) {
    if (Math.abs(strength - shown) > 0.004 || (!strength && shown)) {
      shown = strength;
      tint.style.opacity = strength;
      $.risk.style.opacity = strength && Math.min(1, 0.35 + strength); // as faint as the tint at first, but readable
    }
    if (strength) put($.risk, RISKS[risk] ? `${RISKS[risk]}. Let go!` : '');
    ring.classList.toggle('danger', strength > 0.05);
    if (text) say(text);
    if (meter.show(reading)) meterPlate.hidden = !reading;
  }
  // The next step, a mark on the place to work, and how far the hold is, around the mouse
  let button = null;
  function guide({ say: text, button: next, name, spot: at, ring: turn }) {
    const home = root.getBoundingClientRect(), move = (el, p) => { el.toggleAttribute('hidden', !p); if (p) el.style.transform = `translate(${p.x - home.left}px, ${p.y - home.top}px)`; };
    move(spot, at);
    move(ring, turn);
    if (turn) ring.lastElementChild.style.strokeDasharray = `${100 * Math.min(1, Math.max(0, turn.share))} 100`;
    step.hidden = !text;
    put($.next, esc(text));
    if (button !== next) { button = next; go.hidden = !next; }
    if (next) put(go, next === 'job' ? 'Open the job card' : next.startsWith('browse:') ? `Browse for ${esc(name)}` : next.startsWith('new:') ? `Fit ${esc(name.replace(/^an? /, 'the '))}` : `Get ${esc(name)}`);
  }
  go.addEventListener('click', () => { if (button === 'job') openJob(ui, device()); else if (button?.startsWith('browse:')) ui.browsePart(button.slice(7)); else if (button) events.dispatchEvent(new CustomEvent('fetch', { detail: { id: button } })); go.blur(); });

  const calm = () => { feel({}); clearTimeout(fade); $.say.classList.remove('show'); };

  function refresh() { prompt(); state(); }

  events.addEventListener('targetchange', prompt);
  document.addEventListener('pointerlockchange', prompt);
  events.addEventListener('modechange', () => { calm(); refresh(); });
  events.addEventListener('feel', ({ detail }) => feel(detail));
  events.addEventListener('guide', ({ detail }) => guide(detail));
  events.addEventListener('repair', ({ detail }) => { if (detail.say && !detail.silent) say(detail.say); state(); });
  events.addEventListener('tick', state);
  events.addEventListener('loaded', () => { calm(); refresh(); });

  const run = { N: () => openNotes(ui, device()), J: () => openJob(ui, device()), up: () => game.world.stand() };
  bar.addEventListener('click', (e) => {
    const key = e.target.closest('[data-key]')?.dataset.key;
    if (key) run[key]();
  });
  addEventListener('keydown', (e) => {
    const key = e.key.toUpperCase();
    if ((key !== 'N' && key !== 'J') || e.repeat || e.ctrlKey || e.metaKey || e.altKey || ui.stack.top() || !device()) return;
    e.preventDefault();
    run[key]();
  });
  return {
    refresh, calm, meter,
    /** Shows for a moment how strong the warning gets with this setting. */
    previewTint(setting) {
      tint.animate({ opacity: [0, 0.55 * setting, 0.55 * setting, 0], offset: [0, 0.25, 0.6, 1] }, 1400);
    },
  };
}
