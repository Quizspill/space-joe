// From mouse movement to what the hand does: the numbers that repair.update() wants. Pure functions, no three.js.
// Everything on the screen is { x, y } in pixels, y down.
import { clamp01 } from '../materials/tex.js';
import { circleTurn, leverPull } from '../repair/gestures.js';

const RAD = 180 / Math.PI;
const T = { // START VALUES
  press: 0.55, lean: 0.85,   // on the screwdriver: normal, and leaning on it with Shift
  rub: 0.4, scrub: 0.7,      // cleaning: normal, and with Shift
  straight: 0.35,            // radians the driver may lean before it counts as tilted
  snapMm: 3,                 // a part this close to its seat goes to it
  steadyPx: 220,             // pixels per second at which a probe has no contact any more
  latchPx: 60,               // drag that flips a latch
  buttonPx: 160,             // drag that turns a light press into a hard one
};
/** Angle on the screen of a direction, in degrees, counterclockwise from the right, as leverPull counts. */
export const screenAngle = (d) => Math.atan2(-d.y, d.x) * RAD;

/**
 * act = { action, start, last, now }  mouse positions: button down, the frame before, now
 * see = { at, out, mmPerPx, lean, seat, open } what the picture shows: the point on the screen, the way out as a screen vector (length 1 = seen from the side),
 *        lean = radians between the screw and the view, seat = where the part belongs on the screen, open = the latch is open
 */
export function inputFor({ action, start, last, now }, see, { shift = false, dt = 1 / 60 } = {}) {
  const moved = Math.hypot(now.x - last.x, now.y - last.y), px = Math.hypot(now.x - start.x, now.y - start.y);
  // Looking straight down on a part, its way out is a dot on the screen: then "out" is up the screen.
  const out = Math.hypot(see.out?.x ?? 0, see.out?.y ?? 0) > 0.25 ? see.out : { x: 0, y: -1 }, toward = screenAngle(out);
  const pull = leverPull(start, now, toward), into = leverPull(start, now, toward + 180);
  switch (action) {
    case 'turn': return { turn: circleTurn(see.at, last, now), press: shift ? T.lean : T.press, tilt: clamp01(((see.lean ?? 0) - T.straight) / (Math.PI / 2 - T.straight)) };
    case 'pry': { // angle is counted from the seam, whichever way along it the hand goes
      const a = leverPull(start, now, toward + 90), b = leverPull(start, now, toward - 90);
      return a.angle < b.angle ? a : b;
    }
    case 'lift': {
      const along = Math.max(0, (now.x - start.x) * out.x + (now.y - start.y) * out.y) / Math.hypot(out.x, out.y);
      return { mm: along * see.mmPerPx, pull: pull.force, tilt: px > 40 ? Math.min(90, pull.angle) : 0 };
    }
    case 'place': {
      const offset = Math.hypot(now.x - see.seat.x, now.y - see.seat.y) * see.mmPerPx, home = offset < T.snapMm;
      return { offset: home ? offset * 0.1 : offset, tilt: 1, press: home ? (shift ? 0.8 : 0.45) : 0 };
    }
    case 'unplug': return { pull: pull.force, angle: px > 12 ? pull.angle : 0 };
    case 'plugin': return { push: into.force, angle: px > 12 ? into.angle : 0 };
    case 'latch': { const share = clamp01(px / T.latchPx); return { flip: see.open ? 1 - share : share }; }
    case 'press': case 'rub': return { force: pull.force };
    case 'button': return { force: clamp01(0.5 + px / T.buttonPx) };
    case 'clean': return { mm: moved * see.mmPerPx, force: shift ? T.scrub : T.rub };
    case 'cable': return { push: into.force, side: Math.max(-1, Math.min(1, (px / 200) * Math.sin((screenAngle({ x: now.x - start.x, y: now.y - start.y }) - toward) / RAD))) };
    case 'probe': return { steady: 1 - clamp01(moved / dt / T.steadyPx) };
    default: throw new RangeError(`No such action: ${action}`);
  }
}
