// The live clock. The saved part is state.clock = { startDate, day, minute }, minute counted from midnight (may be a fraction).
import { addDays, weekdayOf, seasonOf } from './calendar.js';

const DAY = 24 * 60;

/** getState() returns the current game state; emit(type, detail) sends an event; isPaused() tells if any pause reason is held. */
export function createClock({ config, getState, emit, isPaused }) {
  const { wakeHour, awakeHours } = config.time;
  const wake = wakeHour * 60, end = wake + awakeHours * 60;
  const providers = new Set();
  const now = () => getState().clock;

  const clock = {
    get day() { return now().day; },
    get hour() { return Math.floor(now().minute / 60); },
    get minute() { return Math.floor(now().minute) % 60; },
    get dateISO() { return addDays(now().startDate, now().day - 1); },
    get weekday() { return weekdayOf(clock.dateISO); },
    get season() { return seasonOf(clock.dateISO); },
    /** 0 at waking, 1 when the awake hours are used up. For tired hands (Stage 3). */
    get tiredness() { return Math.min(1, Math.max(0, (now().minute - wake) / (end - wake))); },
    get isExhausted() { return now().minute >= end; },
    get isPaused() { return isPaused(); },
    timeString: () => [clock.hour, clock.minute].map((n) => String(n).padStart(2, '0')).join(':'),

    /** Moves time on, stopping when the awake hours end. Only the game loop and the debug overlay call this. */
    advance(minutes) {
      if (!(minutes > 0) || clock.isExhausted) return;
      const c = now(), target = Math.min(c.minute + minutes, end);
      while (Math.floor(c.minute) < Math.floor(target)) {
        c.minute = Math.floor(c.minute) + 1;
        const detail = { day: clock.day, hour: clock.hour, minute: clock.minute };
        emit('tick', detail);
        if (clock.minute === 0) emit('hour', detail);
      }
      c.minute = target;
      if (clock.isExhausted) emit('exhausted', { day: clock.day });
    },

    /**
     * For things that finish while Joe sleeps (glue drying, parts soaking).
     * fn({ from, to }) is asked every night and returns [{ at, finish }] for whatever ends in that time.
     * Times are game minutes since midnight of day 1. finish() runs with the clock set to `at`, earliest first
     * over all jobs, and may return a line of text for the new-day summary.
     * Functions cannot be saved: a job keeps its timers in the state and registers once at start-up.
     * Returns a function that unregisters it.
     */
    registerOvernight(fn) {
      providers.add(fn);
      return () => providers.delete(fn);
    },

    /** Passes the night to waking time the next day. game.sleep() is the public way in. Returns the overnight texts. */
    passNight() {
      const c = now(), base = (c.day - 1) * DAY, nextDay = c.day + 1;
      const from = base + c.minute, to = base + DAY + wake;
      // One broken job must never stop the night from passing.
      const attempt = (fn) => { try { return fn(); } catch (error) { console.error('Overnight step failed', error); } };
      const done = [...providers].flatMap((fn) => attempt(() => fn({ from, to })) ?? [])
        .filter((p) => p.at >= from && p.at <= to).sort((a, b) => a.at - b.at);
      const texts = [];
      for (const { at, finish } of done) {
        c.day = Math.floor(at / DAY) + 1;
        c.minute = at % DAY;
        const text = attempt(finish);
        if (text) texts.push(text);
      }
      c.day = nextDay;
      c.minute = wake;
      return texts;
    },
  };
  return clock;
}
