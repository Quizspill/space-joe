// Title, pause, settings, and the question cards.
import { icon } from './icons.js';
import { esc, money, longDate, savedWhen } from './format.js';

const row = (id, iconName, label, note = '', attrs = '') =>
  `<button class="row" data-do="${id}" ${attrs}>${icon(iconName)}<span>${label}</span><small data-note="${id}">${note}</small></button>`;

const notice = (text) => `<p class="notice">${icon('warn')}<span>${text}</span></p>`;

const savingOff = () => notice('Saving is off, because this browser window blocks storage (private windows do this). You can still play. Use “Export save file” in the pause menu to keep your game.');

/** Shows what came of a row's action, at the end of that row. */
function say(screen, id, text, kind) {
  const el = screen.el.querySelector(`[data-note="${id}"]`);
  el.innerHTML = `${icon(kind === 'bad' ? 'warn' : 'check')}${text}`;
  el.className = kind;
  screen.el.querySelector('.sr').textContent = text;
}
const sayExported = (screen, id, ok) => (ok ? say(screen, id, 'Downloaded', 'good') : say(screen, id, 'Not exported', 'bad'));

/** Runs the button's action once at a time, and shows any crash as a card instead of losing it. */
export function wire(ui, screen, actions) {
  let busy = false;
  screen.el.addEventListener('click', async (e) => {
    const button = e.target.closest('[data-do]');
    if (!button || busy) return;
    busy = true;
    try {
      await actions[button.dataset.do](button);
    } catch (error) {
      console.error(error);
      tell(ui, 'That did not work', 'Your game is still open. Export a save file from the pause menu to be safe, then reload the page.');
    } finally {
      busy = false;
    }
  });
}

/** A card with one question. Answers the chosen button's id; Esc answers `safe`. */
export function ask(ui, { title, body = '', buttons, safe, reason }) {
  return new Promise((resolve) => {
    const answer = (id) => { screen.close(); resolve(id); };
    const screen = ui.stack.push({
      className: 'centre',
      label: title,
      reason,
      html: `<div class="card"><h2>${title}</h2>${body}<div class="buttons">${buttons.map((b) =>
        `<button class="btn ${b.main ? 'tape' : ''}" data-do="${b.id}" ${b.id === safe ? 'data-focus' : ''}>${b.label}</button>`).join('')}</div></div>`,
      onEsc: () => answer(safe),
    });
    screen.el.addEventListener('click', (e) => {
      const button = e.target.closest('[data-do]');
      if (button) answer(button.dataset.do);
    });
  });
}

const tell = (ui, title, text) => ask(ui, { title, body: `<p>${text}</p>`, buttons: [{ id: 'ok', label: 'Close' }], safe: 'ok' });

const facts = (heading, s) => `<div><h3>${heading}</h3><dl class="facts">
  <dt>Day</dt><dd class="num">${Number(s.day)}</dd>
  <dt>Date</dt><dd>${longDate(s.dateISO)}</dd>
  <dt>Money</dt><dd class="num">${money(Number(s.money))}</dd>
  ${s.savedAt ? `<dt>Saved</dt><dd>${esc(savedWhen(s.savedAt))}</dd>` : ''}</dl></div>`;

const current = (game) => ({ day: game.clock.day, dateISO: game.clock.dateISO, money: game.state.money });

function pickFile() {
  return new Promise((resolve) => {
    const input = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,application/json' });
    input.addEventListener('change', () => resolve(input.files[0]));
    input.addEventListener('cancel', () => resolve(null));
    input.click();
  });
}

async function importGame(ui) {
  const { game } = ui;
  for (;;) {
    const file = await pickFile();
    if (!file) return;
    let result = await game.save.readFile(file);
    const mine = game.isPlaying ? current(game) : await game.save.peek();
    if (result.ok && mine) {
      const answer = await ask(ui, {
        title: 'Replace your game?',
        body: `<p>Loading this file replaces the game you have now. This cannot be undone.</p>
          <div class="compare">${facts('Your game now', mine)}${facts('The save file', result.summary)}</div>`,
        buttons: [{ id: 'replace', label: 'Replace and load', main: true }, { id: 'keep', label: 'Keep my game' }],
        safe: 'keep',
      });
      if (answer === 'keep') return;
    }
    if (result.ok) result = await game.save.importFile(file);
    if (result.ok) return ui.enterGame();
    const next = await ask(ui, {
      title: 'This file cannot be loaded',
      body: `<p>${esc(result.reason)}</p><p>${mine ? 'Your own game has not changed.' : 'Nothing has changed.'}</p>`,
      buttons: [{ id: 'again', label: 'Choose another file' }, { id: 'close', label: 'Close' }],
      safe: 'close',
    });
    if (next === 'close') return;
  }
}

export async function openTitle(ui) {
  const { game } = ui;
  let problem = '';
  const heard = (e) => { problem = e.detail.reason; };
  game.events.addEventListener('saveerror', heard);
  const saved = await game.save.peek();
  game.events.removeEventListener('saveerror', heard);
  const screen = ui.stack.push({
    className: 'column title-screen',
    label: 'Title screen',
    covers: true,
    reason: 'title',
    html: `<div class="bench">
      <h1>${esc(game.names.game.title)}</h1>
      ${game.save.available === false ? savingOff() : ''}
      ${problem ? `${notice(esc(problem))}<div class="rows">${row('damaged', 'export', 'Export the damaged save')}</div>` : ''}
      ${saved ? `<button class="btn tape continue" data-do="continue" data-focus>${icon('play')}<span>Continue</span><small class="num">Day ${Number(saved.day)}, ${money(Number(saved.money))}</small></button>` : ''}
      ${saved ? '' : `<button class="btn tape continue" data-do="new" data-focus>${icon('play')}<span>New game</span></button>`}
      <nav class="rows">
        ${saved ? row('new', 'plus', 'New game') : ''}
        ${row('import', 'load', 'Import save file')}
        ${row('settings', 'sliders', 'Settings')}
      </nav>
      ${saved ? `<p class="hint">Last saved ${esc(savedWhen(saved.savedAt))}</p>` : ''}
      <p class="sr" role="status"></p>
    </div>`,
  });
  wire(ui, screen, {
    damaged: async () => sayExported(screen, 'damaged', await game.save.exportDamaged()),
    async continue() {
      const loaded = await game.continueGame();
      if (!loaded.ok) return tell(ui, 'Your game could not be opened', esc(loaded.reason));
      ui.enterGame();
      if (loaded.usedBackup && await ask(ui, {
        title: 'An older save was opened',
        reason: 'menu',
        body: '<p>The newest save was damaged, so this is the one before it.</p>',
        buttons: [{ id: 'export', label: 'Export the damaged save' }, { id: 'close', label: 'Close' }],
        safe: 'close',
      }) === 'export') await game.save.exportDamaged();
    },
    async new() {
      const mine = await game.save.peek(); // look again: the browser's storage can fail once and then work
      if (mine && await ask(ui, {
        title: 'Start a new game?',
        body: `<p>There is one save, so a new game replaces this one. To keep it, press Continue and export a save file first.</p>${facts('Your game now', mine)}`,
        buttons: [{ id: 'start', label: 'Replace with a new game', main: true }, { id: 'keep', label: 'Keep my game' }],
        safe: 'keep',
      }) === 'keep') return;
      game.newGame();
      ui.enterGame();
    },
    import: () => importGame(ui),
    settings: () => openSettings(ui),
  });
}

export function openPause(ui) {
  const trouble = () => (ui.hud.saveProblem ? notice(esc(ui.hud.saveProblem)) : '');
  const { game } = ui, { clock } = game;
  const broken = game.save.canExport === false; // a file of this game would be refused when loaded again
  const screen = ui.stack.push({
    className: 'column',
    label: 'Paused',
    covers: true,
    reason: 'menu',
    onEsc: () => screen.close(),
    html: `<div class="bench">
      <header class="now">
        <p class="num now-clock">${clock.timeString()}</p>
        <p><b>${longDate(clock.dateISO)}</b><br><span class="num">Day ${clock.day}, ${money(game.state.money)}</span></p>
      </header>
      <div data-id="trouble">${trouble()}</div>
      <button class="btn tape continue" data-do="resume" data-focus>${icon('play')}<span>Resume</span><small>Esc</small></button>
      <nav class="rows">
        ${row('save', 'save', 'Save now')}
        ${row('export', 'export', 'Export save file', broken ? 'Not possible now' : '', broken ? 'disabled' : '')}
        ${row('import', 'load', 'Import save file')}
        ${row('controls', 'keys', 'Controls')}
        ${row('settings', 'sliders', 'Settings')}
        ${row('quit', 'exit', 'Quit to title')}
      </nav>
      <p class="sr" role="status"></p>
    </div>`,
  });
  wire(ui, screen, {
    resume: () => screen.close(),
    async save() {
      const ok = await game.save.now();
      screen.el.querySelector('[data-id=trouble]').innerHTML = trouble();
      say(screen, 'save', ok ? 'Saved' : 'Not saved', ok ? 'good' : 'bad');
      if (!ok) screen.el.querySelector('.sr').textContent = `Not saved. ${ui.hud.saveProblem}`;
    },
    export: () => sayExported(screen, 'export', game.save.exportFile()),
    import: () => importGame(ui),
    controls: () => openControls(ui),
    settings: () => openSettings(ui),
    async quit() {
      if (!await game.quitToTitle()) {
        const answer = await ask(ui, {
          title: 'Quit without saving?',
          body: `<p>${esc(ui.hud.saveProblem)}</p><p>If you quit now, everything that is not saved is gone.${game.save.canExport === false ? '' : ' Export a save file first to keep it.'}</p>`,
          buttons: [{ id: 'stay', label: 'Keep playing', main: true }, { id: 'quit', label: 'Quit without saving' }],
          safe: 'stay',
        });
        if (answer === 'stay') return;
        await game.quitToTitle({ force: true });
      }
      await ui.showTitle();
    },
  });
}

const SHARPNESS = [
  { value: 1, label: 'Sharp', text: 'Full detail. The best picture.' },
  { value: 0.8, label: 'Balanced', text: 'A little softer and easier for the computer.' },
  { value: 0.6, label: 'Fast', text: 'Softer edges and the smoothest movement.' },
];

const WARNING = [ // the repair rules never let it go under 0.3: the warning can be faint, never off
  { value: 0.3, label: 'Faint', text: 'The red edge is easy to miss.' },
  { value: 0.65, label: 'Medium', text: 'The red edge is softer.' },
  { value: 1, label: 'Strong', text: 'The red edge is as clear as Joe’s skill allows.' },
];

const nearest = (options, value) => options.reduce((a, b) => (Math.abs(b.value - value) < Math.abs(a.value - value) ? b : a));

function choice(key, legend, options, value) {
  const now = nearest(options, value);
  return `<fieldset class="choice" data-setting="${key}">
    <legend>${legend}</legend>
    <div>${options.map((o, i) => `<label><input type="radio" name="${key}" value="${i}" ${o === now ? 'checked' : ''}><span>${o.label}</span></label>`).join('')}</div>
    <p>${now.text}</p>
  </fieldset>`;
}

function openSettings(ui) {
  const { game } = ui, choices = { renderScale: SHARPNESS, warningTint: WARNING };
  const screen = ui.stack.push({
    className: 'column',
    label: 'Settings',
    covers: true,
    onEsc: () => screen.close(),
    html: `<div class="bench">
      <h2>Settings</h2>
      ${choice('renderScale', 'Picture sharpness', SHARPNESS, game.settings.renderScale)}
      ${choice('warningTint', 'Red warning before a mistake', WARNING, game.settings.warningTint)}
      <label class="switch">
        <span><b>Hints at the table</b><small>Says what to do next, and the part to work on glows.</small></span>
        <input type="checkbox" role="switch" data-setting="hints" ${game.settings.hints ? 'checked' : ''}><i></i>
      </label>
      <label class="switch">
        <span><b>Show frame rate</b><small>Pictures drawn per second. 30 or more feels smooth.</small></span>
        <input type="checkbox" role="switch" data-setting="showFps" ${game.settings.showFps ? 'checked' : ''}><i></i>
      </label>
      <button class="btn back" data-do="back">${icon('back')}Back</button>
    </div>`,
  });
  screen.el.querySelector(':checked').focus({ preventScroll: true });
  screen.el.addEventListener('change', ({ target }) => {
    if (target.type !== 'radio') {
      game.setSetting(target.dataset.setting, target.checked);
      return ui.hud.syncFps();
    }
    const box = target.closest('fieldset'), key = box.dataset.setting, option = choices[key][target.value];
    game.setSetting(key, option.value);
    box.querySelector('p').textContent = option.text;
    if (key === 'warningTint') ui.bench.previewTint(option.value);
  });
  wire(ui, screen, { back: () => screen.close() });
}

const CONTROLS = [
  ['Walking', [['W A S D', 'Walk'], ['Shift', 'Walk faster'], ['Mouse', 'Look around'], ['E', 'Use what is in front of you'], ['V', 'See Joe, or see through his eyes'], ['Esc', 'Menu']]],
  ['At the table', [
    ['Left button', 'Hold it on a screw, a plug or a part. Joe takes the right tool and does the rest'],
    ['Drag', 'A part that goes back: drag it into the orange box'],
    ['Red edge', 'Something is about to break. Let go, then hold again'],
    ['Right button', 'Hold and move to turn the speaker or a loose part. Click a loose part to turn it over'],
    ['Wheel', 'Lean in, or lean back to see the whole table'],
    ['Meter', 'Click it. Click a black probe point, then hold the red probe on another'],
    ['N, J', 'Repair notes, job card'],
    ['Esc', 'Put the meter down, then stand up'],
  ]],
];

function openControls(ui) {
  const screen = ui.stack.push({
    className: 'column wide',
    label: 'Controls',
    covers: true,
    onEsc: () => screen.close(),
    html: `<div class="bench">
      <h2>Controls</h2>
      <div class="halves">${CONTROLS.map(([title, list]) => `<section><h3>${title}</h3><dl class="controls">${list.map(([key, what]) => `<dt>${key}</dt><dd>${what}</dd>`).join('')}</dl></section>`).join('')}</div>
      <button class="btn back" data-do="back" data-focus>${icon('back')}Back</button>
    </div>`,
  });
  wire(ui, screen, { back: () => screen.close() });
}
