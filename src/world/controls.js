// Keyboard and mouse while walking. Listens to the whole window, because the UI layer lies over the 3D picture.
const MOVE = {
  KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1],
  KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0],
};
const onControl = (e) => e.target instanceof Element && e.target.closest('button, input, textarea, select, a, .screen');

/**
 * isActive(): is Joe walking right now? onPress(code): any other key. onLook(dx, dy): mouse movement in pixels.
 * onFree(): the browser gave the mouse back (Esc), not us.
 */
const MOST = 120, calm = (v) => Math.max(-MOST, Math.min(MOST, v)); // pixels at once: Chrome sometimes reports a jump of half the screen while it holds the mouse, and he would suddenly look at the ground
export function createControls(canvas, { isActive, onPress, onLook, onFree }) {
  const held = new Set();
  const locked = () => document.pointerLockElement === canvas;
  let releasing = false;

  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || onControl(e) || !isActive()) return;
    if (MOVE[e.code]) { held.add(e.code); e.preventDefault(); } // arrows would scroll
    else if (!e.repeat) onPress(e.code);
  });
  addEventListener('keyup', (e) => held.delete(e.code));
  addEventListener('blur', () => held.clear());
  addEventListener('pointerdown', (e) => { if (!onControl(e) && isActive()) controls.lock(); });
  // Without a lock (refused, or a touchpad user who never clicked) dragging still looks around.
  addEventListener('pointermove', (e) => { if (isActive() && (locked() || e.buttons & 1)) onLook(calm(e.movementX), calm(e.movementY)); });
  document.addEventListener('pointerlockchange', () => {
    if (locked()) return;
    held.clear();
    if (!releasing && isActive()) onFree();
    releasing = false;
  });

  const controls = {
    /** Chrome allows this only shortly after a click or key press, and not right after Esc: then the next click does it. */
    // Raw movement: no Windows acceleration, and none of Chrome's sudden jumps. Plain lock where the system cannot do that.
    lock() { if (!locked()) Promise.resolve(canvas.requestPointerLock?.({ unadjustedMovement: true })).catch((e) => e.name === 'NotSupportedError' && canvas.requestPointerLock()).catch(() => {}); },
    release() {
      held.clear();
      if (locked()) { releasing = true; document.exitPointerLock(); }
    },
    get isLocked() { return locked(); },
    /** Wanted direction seen from the camera: [right, forward], length 0 or 1. */
    get direction() {
      const sum = [...held].reduce(([x, y], code) => [x + MOVE[code][0], y + MOVE[code][1]], [0, 0]).map(Math.sign);
      const length = Math.hypot(...sum) || 1;
      return sum.map((v) => v / length);
    },
  };
  return controls;
}
