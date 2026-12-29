// The pile of open screens. Only the top one can be used; the ones below are inert.
const FOCUSABLE = 'button:not(:disabled), input:not(:disabled), textarea';

export function createStack(root, game) {
  const open = [];
  const top = () => open.at(-1);

  function sync() {
    const last = open.length - 1;
    let hidden = false;
    for (let i = last; i >= 0; i--) {
      open[i].el.inert = i !== last;
      open[i].el.classList.toggle('covered', hidden);
      hidden ||= open[i].covers;
    }
    root.classList.toggle('has-screen', last >= 0);
    root.classList.toggle('hud-hidden', hidden);
  }

  /** covers: hides what is below. reason: pause reason held while open. onEsc: what Esc does here. */
  function push({ className, label, html, covers = false, reason, onEsc }) {
    const el = document.createElement('section');
    el.className = `screen ${className}`;
    el.tabIndex = -1;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', label);
    el.innerHTML = html;
    const screen = { el, covers, reason, onEsc, back: document.activeElement };
    screen.close = () => close(screen);
    if (reason) game.pause(reason);
    root.append(el);
    open.push(screen);
    sync();
    (el.querySelector('[data-focus]') ?? el.querySelector(FOCUSABLE) ?? el).focus({ preventScroll: true });
    return screen;
  }

  function close(screen) {
    const at = open.indexOf(screen);
    if (at < 0) return;
    open.splice(at, 1);
    screen.el.inert = true;
    screen.el.classList.add('leaving');
    screen.el.animate({ opacity: [1, 0] }, { duration: 120, fill: 'forwards' }).finished.then(() => screen.el.remove(), () => screen.el.remove());
    sync();
    if (at === open.length && screen.back?.isConnected) screen.back.focus({ preventScroll: true });
    if (screen.reason) game.resume(screen.reason);
  }

  root.addEventListener('keydown', (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step || !top() || e.target.matches('[type=radio], textarea')) return; // these use the arrows themselves
    const items = [...top().el.querySelectorAll(FOCUSABLE)].filter((i) => i.type !== 'radio' || i.checked);
    if (!items.length) return;
    e.preventDefault();
    const at = items.indexOf(document.activeElement);
    items[at < 0 ? 0 : (at + step + items.length) % items.length].focus();
  });

  return { push, top, clear() { while (open.length) close(top()); } };
}
