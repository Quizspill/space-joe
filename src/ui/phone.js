// Joe's phone: the frame, the status bar, the back stack and the two market apps inside it. Look: phone.css and each app's CSS.
import { icon } from './icons.js';
import { money } from './format.js';
import { wire } from './menus.js';
import { photoKey } from './market/parts.js';
import { readyPhoto, takePhoto } from './market/photos.js';
import { marketplace } from './market/app.js';
import { ebuy } from './ebuy/app.js';
import { texts } from './texts.js';

const APPS = { texts, marketplace, ebuy };
for (const href of ['phone.css', 'market/market.css', 'ebuy/ebuy.css']) {
  if (typeof document !== 'undefined') document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL(`./${href}`, import.meta.url).href }));
}

/** show: { app, view, filters } to open straight on a page. */
export function openPhone(ui, market, show) {
  market.update();
  document.exitPointerLock?.(); // walking holds the mouse; the phone needs it
  const { game } = ui;
  let app = null; // null = the phone's home screen
  const trail = [{ view: 'home' }];
  const local = { texts: {}, marketplace: {}, ebuy: {} }; // what each app remembers while the phone is out: filters, drafts
  const screen = ui.stack.push({
    className: 'phone-screen', label: 'Phone', covers: true, onEsc: () => back(),
    html: `<div class="phone">
      <div class="status"><button class="icon-btn" data-do="back" aria-label="Back">${icon('back')}</button><span class="num" data-id="time"></span><span class="num" data-id="money"></span><button class="icon-btn" data-do="close" aria-label="Put the phone away">${icon('cross')}</button></div>
      <div class="app"></div>
      <p class="toast" role="status"></p>
    </div>`,
  });
  const el = screen.el.querySelector('.app'), toastEl = screen.el.querySelector('.toast');
  let hide;
  const ctx = {
    ui, game, market,
    get local() { return local[app]; },
    toast(text, bad) {
      clearTimeout(hide);
      toastEl.textContent = text;
      toastEl.className = `toast show ${bad ? 'bad' : ''}`;
      hide = setTimeout(() => toastEl.classList.remove('show'), 2400);
    },
    /** Shows why a market action failed, or `done`. Returns true if it worked. */
    check(result, done) { if (!result.ok) ctx.toast(result.say, true); else if (done) ctx.toast(done); return result.ok; },
    go(view, arg, replace) {
      if (replace) trail.pop();
      trail.push({ view, arg });
      render(true);
    },
    home(view) { trail.length = 0; trail.push({ view }); render(true); },
    render: () => render(false),
  };

  function back() {
    if (trail.length > 1) trail.pop();
    else if (app) app = null;
    else return screen.close();
    render(true);
  }

  /** Puts the pictures into their slots, now if they are made, else as they arrive. */
  function fillPhotos() {
    for (const slot of [...el.querySelectorAll('[data-photo]')].reverse()) { // the last asked for is made first: top of the page
      const id = slot.dataset.photo, n = Number(slot.dataset.n);
      const x = market.listing(id) ?? market.mine(id) ?? market.inventory().find((i) => i.id === id);
      const item = x?.item ?? (x?.kind ? x : null);
      if (!item) continue;
      const key = photoKey(market, x), show = (url) => {
        if (!url || !slot.isConnected) return;
        slot.replaceWith(Object.assign(document.createElement('img'), { src: url, className: slot.className.replace('slot', ''), alt: slot.getAttribute('aria-label') }));
      };
      const subject = { item, condition: x.was ?? x.condition };
      if (readyPhoto(key, subject, n)) show(readyPhoto(key, subject, n));
      else takePhoto(key, subject, n).then(show);
    }
  }

  function status() {
    screen.el.querySelector('[data-id=time]').textContent = game.clock.timeString();
    screen.el.querySelector('[data-id=money]').textContent = money(game.state.money);
  }
  const tick = () => (screen.el.isConnected ? status() : game.events.removeEventListener('tick', tick));
  game.events.addEventListener('tick', tick);
  /** Something arrived while the phone is out. A page with a form is left alone, so nothing typed is lost. */
  screen.refresh = () => { if (!el.querySelector('form')) render(false); };

  function render(moved) {
    status();
    const phone = screen.el.querySelector('.phone'), body = el.querySelector('.body'), scroll = body?.scrollTop ?? 0;
    const focused = el.contains(document.activeElement) ? document.activeElement.getAttribute('data-key') ?? document.activeElement.outerHTML.split('>')[0] : null;
    if (app) phone.dataset.app = app; else delete phone.dataset.app;
    if (!app) {
      el.innerHTML = `<div class="springboard">${Object.entries(APPS).map(([id, a]) => `<button class="app-icon ${id}" data-do="open" data-arg="${id}"><span aria-hidden="true">${a.mark}</span>${a.title(game)}${(a.unread?.(game) ?? market.unread(id)) ? `<i>${a.unread?.(game) ?? market.unread(id)}</i>` : ''}</button>`).join('')}</div>`;
    } else {
      const a = APPS[app], { view, arg } = trail.at(-1), v = a.views[view](ctx, arg);
      el.innerHTML = `<header class="bar">${v.header ?? `<h2>${v.title}</h2>`}</header>
        <div class="body">${v.body}</div>
        <nav class="tabs" aria-label="${a.title(game)}">${a.tabs.map((t) => `<button data-do="tab" data-arg="${t.view}" ${t.view === view ? 'aria-current="page"' : ''}>${icon(t.icon)}<span>${t.label}</span>${t.view === 'inbox' && market.unread(app) ? `<i>${market.unread(app)}</i>` : ''}</button>`).join('')}</nav>`;
    }
    fillPhotos();
    const next = el.querySelector('.body');
    if (next && !moved) next.scrollTop = scroll;
    // keep the keyboard where it was, or give it something sensible
    const again = focused && !moved && [...el.querySelectorAll('button, input, select, textarea')].find((x) => (x.getAttribute('data-key') ?? x.outerHTML.split('>')[0]) === focused);
    (again || el.querySelector('[data-focus]') || el.querySelector('.body button, .body input, button'))?.focus({ preventScroll: true });
  }

  const actions = {
    back,
    close: () => screen.close(),
    open(_, id) { app = id; ctx.home('home'); },
    tab(_, view) { ctx.home(view); },
  };
  wire(ui, screen, new Proxy({}, {
    get: (_, name) => (button) => {
      const fn = actions[name] ?? APPS[app]?.actions[name];
      fn(ctx, button.dataset.arg);
      if (!['back', 'close', 'open', 'tab'].includes(name)) render(false);
    },
  }));
  screen.el.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) ctx.go(go.dataset.go, go.dataset.arg);
  });
  screen.el.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    APPS[app].actions[form.dataset.form](ctx, Object.fromEntries(new FormData(form)), form.dataset.arg);
    render(false);
  });
  if (show) { app = show.app; local[app].filters = show.filters; ctx.home(show.view); } else render(true);
  return screen;
}
