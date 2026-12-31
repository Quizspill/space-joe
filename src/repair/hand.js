// Joe's hand: "the button is held on this thing" becomes the numbers repair.update() wants. The player only holds and lets go.
// One hold does the whole step: prying goes on into lifting. A good steady hand, but it pulls and turns harder as time goes on:
// whoever does not let go when the edge turns red still breaks things. No browser code.
import { planFor, unitIn } from './device.js';
import { actionFor, isDone, progressOf } from './guide.js';

const H = { // START VALUES
  turn: 9, start: 2.2, strained: 0.3, // radians per second: a loose screw, one that has to give first, and one that is about to slip
  rock: 3, letGo: 0.12,               // he turns back a little for this many seconds when he lets go: that works a rusty screw loose
  pry: 0.54, pouch: 0.42, patience: 1.2,          // force on plastic and on a soft battery; seconds before a stuck plug is pulled harder
  pull: 0.5, tug: 0.25,               // on a plug, and how much harder per second once it sticks
  liftMm: 32,                         // millimetres per second
  home: 0.45,                         // seconds until a part is back over its place
  patient: 3,                         // on screws he has this many times longer to let go than the rules give a free hand
  rubMm: 45,                          // cleaning, millimetres per second
  drop: 0.45,                         // seconds for a screw to drop into its hole before it is turned
};

export function createHand(repair, state) {
  let now = null, last = null;
  const going = {}; // 'speaker.hole or slot' -> 'in' or 'out': which way it was last moved
  const keyFor = (thing) => `${R().benchDevice}.${thing.hole ?? thing.slot}`;
  /** A screw or a part that is half way keeps its direction: it must not come out again on the way in, or be glued back down half way off. */
  const ongoing = (thing, flow) => {
    const d = dev(), h = thing.hole && d.holes[thing.hole], p = thing.slot && d.slots[thing.slot];
    const half = h ? h.screw && h.turned > 0 : p && p.state === 'attached' && p.points.some((x) => x < 0.5) && going[keyFor(thing)] === 'out';
    return flow ?? (half ? going[keyFor(thing)] : null);
  };
  const R = state, dev = () => R().devices[R().benchDevice];

  /** hold = the action that runs, with seconds = how long it has run. f = the feedback of the frame before. */
  function inputFor(hold, d, f, dt) {
    const { action, flow, seconds: t, target } = hold, harder = Math.max(0, t - H.patience), slot = d.slots[target.slot], T = repair.tuning;
    const pouch = slot && unitIn(R(), d, target.slot)?.type === 'battery';
    switch (action) {
      case 'turn': {
        const { turned } = d.holes[target.hole], way = flow === 'in' ? -1 : 1, danger = ['slip', 'snap'].includes(f?.risk) ? f.danger : 0;
        const speed = danger > 0.78 ? H.strained : (flow === 'in' ? turned > 0 : turned > 0.25) ? H.turn : H.start;
        const held = hold.seconds < (hold.wait ?? 0); // the screw is still dropping into its hole
        return { turn: held ? 0 : (hold.letGo > 0 ? (flow === 'in' ? 0 : -H.rock) : speed) * way * dt, press: 0.55, tilt: 0, patient: H.patient };
      }
      case 'pry': return { gentle: true, force: pouch ? H.pouch : H.pry, angle: T.bonds[planFor(d).parts[target.slot].bond.kind].angle }; // one button cannot ease off a little, so prying never breaks
      case 'press': return { force: pouch ? 0.3 : 0.55 };
      case 'lift': hold.mm = slot.points.some((p) => p > 0.05) ? 0 : (hold.mm ?? 0) + dt * H.liftMm; return { pull: 0.45, tilt: 0, mm: hold.mm };
      case 'place': hold.home = Math.min(1, t / H.home); return { offset: hold.home < 1 ? 40 * (1 - hold.home) : 0.3, tilt: 1, press: hold.home < 1 ? 0 : 0.45 };
      case 'latch': return { flip: flow === 'out' || d.joints[target.joint].seat < 1 ? 1 : 0 };
      case 'unplug': return { pull: H.pull + harder * H.tug, angle: 3, patient: H.patient };
      case 'plugin': return { push: 0.6, angle: 2 };
      case 'clean': return { mm: H.rubMm * dt, force: 0.4 };
      case 'cable': return { push: 0.6, side: 0 };
      case 'button': return { force: Math.min(0.9, 0.5 + t) };
      default: throw new RangeError(`No such action: ${action}`);
    }
  }

  function begin(thing, next) {
    if (next.action === 'turn') {
      repair.touchMetal(); // the screwdriver lets static off
      repair.takeBit(next.bit);
      if (next.screw) { const put = repair.startScrew(next.screw, thing.hole); if (!put.ok) return put; }
    }
    const start = repair.hold(next.action, next.target, next.options);
    if (start.ok && (thing.hole || thing.slot)) going[keyFor(thing)] = next.flow;
    if (start.ok) now = { ...next, thing, wait: next.screw ? H.drop : 0, seconds: 0, stuck: 0, letGo: 0, share: now?.share ?? 0, was: null };
    return start;
  }
  const stop = () => { now = null; last = null; repair.release(); };
  /** The screw that just came out goes into the tray. */
  const tidy = () => { for (const [id, s] of Object.entries(R()?.screws ?? {})) if (s.where === 'hand') repair.putScrew(id, 'tray'); };

  return {
    /** What the hand does now: { action, target, tool, flow, thing, share (0 to 1 of the whole step), mm, home } or null. */
    get now() { return now; },
    look: (thing, flow) => (dev() ? actionFor(R(), dev(), thing, repair.tuning, ongoing(thing, flow)) : null),
    /** The button goes down. -> { ok } or { ok: false, say } */
    start(thing, flow) {
      stop();
      const next = actionFor(R(), dev(), thing, repair.tuning, ongoing(thing, flow));
      if (!next) return { ok: false, say: '' };
      if (next.why) return { ok: false, say: `${next.why}.` };
      if (next.do) { repair.unplugCable(); return { ok: true }; }
      return begin(thing, next);
    },
    letGo() { if (now?.action === 'turn') now.letGo = H.letGo; else stop(); },
    stop,
    /** Once per frame, also with nothing held. Returns the feedback of repair.update(). */
    update(dt) {
      if (now && !dev()) stop();
      if (!now || !(dt > 0)) return repair.update(dt, null);
      const d = dev(), hold = now, letting = hold.letGo > 0;
      const f = last = repair.update(dt, inputFor(hold, d, last, dt));
      hold.seconds += dt;
      const s = d.holes[hold.target.hole], was = s && `${s.turned} ${s.tight}`;
      hold.stuck = was === hold.was ? hold.stuck + dt : 0;
      hold.was = was;
      if (now !== hold) return f;
      if (f.events.some((e) => ['slip', 'screw_snapped', 'part_cracked', 'battery_punctured', 'wire_torn', 'pins_bent', 'battery_short', 'static_zap'].includes(e.type))) { stop(); tidy(); return f; } // one mistake is one mistake
      if (letting) { if ((hold.letGo -= dt) <= 0) { stop(); tidy(); } return f; }
      hold.share = Math.max(hold.share, progressOf(R(), d, hold, f, repair.tuning));
      if (!isDone(R(), d, hold, f)) return f;
      const next = ['pry', 'press', 'place', 'latch', 'plugin'].includes(hold.action) ? actionFor(R(), d, hold.thing, repair.tuning, hold.flow) : null;
      tidy();
      if (hold.action === 'place') hold.share = 0.5;
      if (!next?.action || next.flow !== hold.flow || !begin(hold.thing, next).ok) stop();
      return f;
    },
  };
}
