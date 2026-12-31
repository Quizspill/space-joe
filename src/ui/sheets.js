// The two papers on the table: the repair notes the player fills in, and the job card.
import { icon } from './icons.js';
import { capital, esc, money } from './format.js';
import { readingPlace, testWords } from './words.js';
import { ask, wire } from './menus.js';
import { bluetoothSpeakers, faultTypes } from '../data/devices/bluetooth-speakers.js';
import { phones } from '../data/devices/phones.js';

/** "Jabble Nibble 2", "Coal black" for one device on the table. */
export function describe(game, id) {
  const d = game.state.repair.devices[id], sheet = [...bluetoothSpeakers, ...phones].find((s) => s.id === d.sheet);
  return {
    role: d.role,
    name: game.names.companies[sheet.company].devices[sheet.model].name,
    colour: sheet.variants.find((v) => v.id === d.colour)?.label ?? '',
  };
}

const thing = (game, id) => (game.state.repair.devices[id].sheet.startsWith('phn_') ? 'phone' : 'speaker');
const lines = (list) => [list ?? []].flat().filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join('');
const when = ({ day, time }) => `Day ${Number(day)}, ${esc(time)}`;

function openSheet(ui, label, key, html) {
  const screen = ui.stack.push({ className: 'sheet', label, reason: 'menu', onEsc: () => screen.close(), html: `<div class="paper">${html}</div>` });
  screen.el.addEventListener('keydown', (e) => { // the key that opened it also puts it away
    if (e.key.toUpperCase() !== key || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.matches('textarea')) return;
    e.preventDefault();
    e.stopPropagation(); // or the table would open it again
    screen.close();
  });
  return screen;
}

export function openNotes(ui, id) {
  const { notes, look } = ui.game.repair;
  const { name } = describe(ui.game, id);
  const screen = openSheet(ui, 'Repair notes', 'N', `
    <header><h2>Repair notes</h2><p>${esc(name)}</p></header>
    <section><h3>What I can see</h3><div data-list="seen"></div></section>
    <section><h3>Measured</h3><div data-list="readings"></div>
      <button class="btn" data-do="reading">${icon('plus')}Write down the last reading</button></section>
    <section><h3>Tried</h3><div data-list="tests"></div>
      <button class="btn" data-do="test">${icon('plus')}Write down what it does now</button></section>
    <section><h3>What I think is wrong</h3><div class="ticks two" data-list="diagnosis"></div><div data-list="advice"></div></section>
    <section><h3><label for="own-notes">My own notes</label></h3><textarea id="own-notes" rows="4" maxlength="2000" spellcheck="false"></textarea></section>
    <p class="sr" role="status"></p>
    <button class="btn back" data-do="back" data-focus>${icon('back')}Back to the table</button>`);
  const { el } = screen, at = (list) => el.querySelector(`[data-list="${list}"]`);
  const tell = (text) => { el.querySelector('.sr').textContent = text; };
  const tick = (group, value, checked, text) =>
    `<label class="tick"><input type="checkbox" data-group="${group}" value="${esc(value)}" ${checked ? 'checked' : ''}><i>${icon('check')}</i><span>${text}</span></label>`;
  const written = (group, list, text, empty) => (list.length
    ? `<ul class="written">${list.map((entry, i) => `<li><span>${text(entry)}</span><small class="num">${when(entry)}</small><button class="btn cross" data-do="remove" data-group="${group}" data-at="${i}" aria-label="Cross out: ${text(entry).replace(/<[^>]*>/g, '')}">${icon('cross')}</button></li>`).join('')}</ul>`
    : `<p class="empty">${empty}</p>`);

  function seen() {
    const mine = notes.get(id).seen, has = new Set(mine.map((s) => s.id));
    // Only what Joe has really looked at is offered: the sheet must not find things for the player.
    const open = look.call(ui.game.repair, id).filter((s) => !has.has(s.id));
    at('seen').innerHTML = mine.length || open.length
      ? `<div class="ticks">${mine.map((s) => tick('seen', s.id, true, esc(s.say))).join('')}${open.map((s) => tick('seen', s.id, false, esc(s.say))).join('')}</div>`
      : '<p class="empty">Nothing yet. Turn it around under the lamp and look closely.</p>';
  }
  function measured() {
    const n = notes.get(id);
    at('readings').innerHTML = written('readings', n.readings, (r) => `${esc(capital(readingPlace(r)))}: <b class="num">${esc(r.text)} ${esc(r.unit ?? '')}</b>`, 'Nothing measured yet.');
    at('tests').innerHTML = written('tests', n.tests, (t) => esc(testWords(t)), 'Nothing tried yet.');
  }
  function advice() {
    at('advice').innerHTML = notes.advice(id).map(({ type, label, say }) => `<p class="hint"><b>${esc(label)}.</b> ${esc(faultTypes[type].test)} ${esc(say)}</p>`).join('');
  }
  seen();
  measured();
  at('diagnosis').innerHTML = Object.entries(faultTypes).map(([type, f]) => tick('diagnosis', type, notes.get(id).diagnosis.includes(type), esc(f.label))).join('');
  advice();
  const own = el.querySelector('textarea');
  own.value = notes.get(id).text ?? '';
  own.addEventListener('input', () => notes.setText(id, own.value));

  el.addEventListener('change', ({ target }) => {
    if (target.dataset.group === 'seen') {
      if (target.checked) notes.addSeen(id, target.value);
      else notes.remove(id, 'seen', notes.get(id).seen.findIndex((s) => s.id === target.value));
    } else if (target.dataset.group === 'diagnosis') {
      notes.setDiagnosis(id, [...at('diagnosis').querySelectorAll(':checked')].map((i) => i.value));
      advice();
    }
  });
  wire(ui, screen, {
    back: () => screen.close(),
    reading() {
      const { ok, say } = notes.addReading(id);
      measured();
      if (!ok) at('readings').insertAdjacentHTML('beforeend', `<p class="empty bad">${esc(say)}</p>`);
      tell(ok ? 'Written down' : say);
    },
    test() { notes.addTest(id); measured(); tell('Written down'); },
    remove(button) {
      const { group, at: index } = button.dataset;
      notes.remove(id, group, Number(index));
      measured();
      tell('Crossed out');
      (at(group).querySelector('.cross') ?? el.querySelector(`[data-do="${group === 'tests' ? 'test' : 'reading'}"]`)).focus();
    },
  });
}

const CHOICES = {
  return: { label: 'Give it back', title: 'Give it back now?', text: 'The neighbour gets the speaker the way it is on the table now.' },
  keep: { label: 'Keep it', title: 'Keep this speaker?', text: 'It goes on the shelf the way it is now. Joe can work on it again later.' },
  parts: { label: 'Keep it for parts', title: 'Keep it for parts?', text: 'It stays in the garage, and its parts can be used in other repairs.' },
};
const ABOUT = {
  customer: 'A neighbour left this on the table with a note.',
  own: 'Joe’s own old speaker.',
  donor: 'A cracked speaker of the same model. Its parts can go into another one.',
};
/** Only what Joe can know: a fault he missed stays hidden here. */
function outcome({ how, works, paid, damage, device }) {
  const word = device.startsWith('phn_') ? 'phone' : 'speaker';
  if (how !== 'return') return lines(how === 'keep' ? `The ${word} is on the shelf.` : `The ${word} is with the parts now.`);
  if (!works) return lines('It still does not work right, so the neighbour does not pay.');
  const cut = damage.some((d) => ['part_cracked', 'overtightened', 'long_screw_damage'].includes(d));
  return `${lines(cut ? [`The ${word} works again.`, 'The case has new damage, so the neighbour pays less.'] : `The ${word} works again. The neighbour is happy.`)}
    <dl class="facts"><dt>Paid</dt><dd class="num good">${money(paid)}</dd></dl>`;
}
const OFFERED = { customer: ['return'], own: ['keep', 'parts'], donor: ['parts', 'keep'] };

export function openJob(ui, id) {
  const { game } = ui, { repair } = game;
  const { role, name, colour } = describe(game, id), story = game.state.repair.devices[id].complaint;
  const screen = openSheet(ui, 'Job card', 'J', `
    <header><h2>${esc(name)}</h2><p>${esc(colour)}</p></header>
    <p>${(/^b\d+$/.test(id) ? 'Something of Joe’s own, bought second-hand.' : ABOUT[role]).replace('speaker', thing(game, id))}</p>
    ${role !== 'donor' && story ? `<blockquote class="note-paper">${lines(story)}</blockquote>` : ''}
    ${role === 'customer' ? `<dl class="facts"><dt>Pays when it works</dt><dd class="num good">${money(thing(game, id) === 'phone' ? repair.tuning.jobs.phonePay : repair.tuning.jobs.pay)}</dd></dl>` : ''}
    <div class="buttons">${OFFERED[role].map((o) => `<button class="btn" data-do="${o}">${CHOICES[o].label}</button>`).join('')}</div>
    <p class="sr" role="status"></p>
    <button class="btn back" data-do="back" data-focus>${icon('back')}Back to the table</button>`);

  async function finish(how) {
    const warnings = repair.finishWarnings(id), word = thing(game, id);
    const choice = Object.fromEntries(Object.entries(CHOICES[how]).map(([k, v]) => [k, v.replace('speaker', word)]));
    if (await ask(ui, {
      title: choice.title,
      body: `<p>${choice.text}</p>${warnings.length ? `<ul class="warnings">${warnings.map((w) => `<li>${icon('warn')}<span>${esc(w)}</span></li>`).join('')}</ul>` : ''}`,
      buttons: [{ id: 'yes', label: choice.label, main: true }, { id: 'no', label: 'Not yet' }],
      safe: 'no',
    }) === 'no') return;
    const result = repair.finish(id, how);
    if (result.ok) screen.close();
    await ask(ui, {
      title: !result.ok ? 'Not possible yet' : how === 'return' ? 'Handed over' : 'Put away',
      reason: 'menu',
      body: result.ok ? outcome(result.record) : lines(result.say),
      buttons: [{ id: 'close', label: 'Close' }],
      safe: 'close',
    });
    ui.bench.refresh();
  }
  wire(ui, screen, { back: () => screen.close(), return: () => finish('return'), keep: () => finish('keep'), parts: () => finish('parts') });
}
