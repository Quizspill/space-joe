// The repair simulation as the rest of the game sees it. How to use it: src/repair/API.md
import { newUnit } from './instance.js';
import { faultTypes } from '../data/devices/bluetooth-speakers.js';
import { rng, clamp01 } from '../materials/tex.js';
import { actions, exchange, findUnit, hurt, misfit, turnsOf } from './actions.js';
import { behaviour, buttonsOf, contact, covers, group, inPlace, isWhole, look, planFor, powerOf, problems, rattling, slotsOfType, tethers, unitIn, works } from './device.js';
import { handDrift, steadinessOf, warningTint } from './gestures.js';
import { buildDevice, faultOptions, neighbourSpeaker, newRepairState, rollDevice, startingJobs } from './instance.js';
import { phones } from '../data/devices/phones.js';
import { sheets } from './mechanics.js';
import { testPoints } from './meter.js';
import { repairTuning } from './tuning.js';

const no = (reason, say) => ({ ok: false, reason, say });
const RISK_FREE = { danger: 0, tint: 0, risk: null, feel: null, progress: 0, drift: { x: 0, y: 0 }, events: [] };

// What can be wrong with a neighbour's phone, and what they say about it. swap: only a new part cures it.
const part = (slot, says, apply = () => {}) => ({ at: slot, says, swap: true, fits: (unit) => !!unit(slot), apply: (dev, unit) => apply(unit(slot)) });
const PHONE_JOBS = {
  swollen_battery: part('battery', ['It does not close properly any more. Is that bad?', 'The back is bulging.'], (u) => Object.assign(u, { swollen: 0.7, health: 0.4 })),
  dead_battery: part('battery', ['It is flat by lunch, even after a whole night on the charger.'], (u) => { u.health = 0.3; }),
  cracked_back: part('back_glass', ['I dropped it on the drive. The back is all cracked.'], (u) => { u.cracks = 2; }),
  cracked_screen: part('screen', ['It slid off the table. The screen is cracked.'], (u) => { u.cracks = 2; }),
  bad_display: part('screen', ['There are lines across the screen since it fell.']),
  dead_display: part('screen', ['It rings, but the screen stays black.']),
  cracked_lens: part('rear_camera', ['My photos have a blur right through them.']),
  blown_speaker: part('loudspeaker', ['Music crackles. It sounds awful.']),
  bad_port: part('port', ['It only charges if I hold the cable just so.']),
  worn_buttons: part('buttons_right', ['The button on the side does nothing.']),
  port_dirt: { at: 'port', says: ['It will not charge. The cable does not go in properly.'], fits: (unit) => !!unit('port'), apply: (dev, unit) => { unit('port').dirt = 0.8; } },
  loose_plug: { at: 'battery', says: ['I dropped it and now it will not switch on.'], fits: () => true, apply: (dev) => { dev.joints.battery.seat = 0.3; } },
};

/** The faults a bought phone of this model can have: [{ type, says, at, swap }]. */
export function phoneFaultsFor(sheet) {
  const r = newRepairState(1), dev = buildDevice(r, 'x', sheet, null, '');
  const unit = (slot) => dev.slots[slot] && r.units[dev.slots[slot].unit];
  return Object.entries(PHONE_JOBS).filter(([, j]) => j.fits(unit)).map(([type, j]) => ({ type, says: j.says[0], at: j.at, swap: !!j.swap }));
}

/** The most a new part can cost on e-Buy, delivery included (src/ui/market/data.js: up to 1.35 times its value, $4 post). */
export const partCeiling = (sheet, slot) => (phones.find((p) => p.id === sheet)?.parts.find((p) => p.id === slot)?.value[1] ?? 0) * 1.35 + 4;

export function createRepair({ game, tuning: T = repairTuning }) {
  let session = null, heldState = null, seconds = 0, judged = new Set(), events = [], strain = {}, shown = { danger: 0, risk: null }, lastReading = null;
  const R = () => game.state.repair;
  const device = (id) => { const all = R()?.devices ?? {}, dev = Object.hasOwn(all, id) && all[id]; if (!dev) throw new RangeError(`No speaker ${id}`); return dev; };
  const gameMinutes = () => (game.clock.day - 1) * 1440 + game.clock.hour * 60 + game.clock.minute;
  const stamp = () => ({ day: game.clock.day, date: game.clock.dateISO, time: game.clock.timeString() });
  /** The next random number. The count is saved, so loading a save does not give a second try with other luck. */
  const roll = () => { const r = R(); return rng((r.seed + r.rolls++ * 0x9e3779b9) >>> 0)(); };
  const event = (type, detail = {}) => {
    const e = { type, ...detail };
    events.push(e);
    game.events.dispatchEvent(new CustomEvent('repair', { detail: e }));
  };

  function hand() {
    const tired = game.clock.tiredness, steadiness = steadinessOf(game.state.hooks.electronics_skill.level, T), calm = 1 - 0.5 * steadiness;
    const wave = Math.sin(seconds * 7.3) * 0.6 + Math.sin(seconds * 17.1 + 2) * 0.4;
    return {
      tired, steadiness,
      wobble: T.hands.tremor * tired * tired * calm * wave,
      tilt: T.hands.tiredTilt * tired * calm,
      slipChance: T.hands.slipsPerMinute / 60 * tired * tired * calm,
      grace: (T.warning.graceSeconds + (T.warning.tiredGraceSeconds - T.warning.graceSeconds) * tired) * (1 + 0.5 * steadiness),
    };
  }

  /** Everything an action needs to know about one speaker, for one frame. */
  function context(dev, dt = 0) {
    const r = R(), plan = planFor(dev), h = hand();
    const show = (risk, danger) => { if (danger > shown.danger) shown = { risk, danger }; };
    const c = {
      r, dev, plan, T, roll, event, hand: h, now: r.now,
      /**
       * The one rule for every mistake: `level` is how much of the limit the hand uses. Over 1 the strain builds up, and only
       * when it stayed there for a moment does the mistake happen (returns true). Until then the player can back off.
       */
      risk(name, level) {
        level = Number.isFinite(level) ? Math.max(0, level) : 0;
        const held = strain[name] ?? 0;
        judged.add(name);
        // half the grace time at most in one frame, so even a slow computer shows the warning first
        strain[name] = level >= 1 ? held + Math.min(dt, h.grace / 2.5) : Math.max(0, held - dt * T.warning.recoverPerSecond);
        if (strain[name] >= h.grace) { show(name, 1); strain[name] = 0; return true; }
        show(name, level < 1 ? 0.85 * level : 0.85 + 0.15 * strain[name] / h.grace);
        return false;
      },
      warn: (name, danger) => show(name, danger),
      damage(type, at, say, more = {}) {
        dev.damage.push({ type, at, minute: Math.round(r.now) });
        event(type, { at, ...(say && { say }), ...more });
      },
      /** After a plug or wire came off: parts that hung on it now lie on the mat. */
      settle() {
        for (const [slot, s] of Object.entries(dev.slots)) {
          if (s.state !== 'loose' || tethers(r, dev, slot).length) continue;
          s.state = 'removed';
          event('part_removed', { slot });
        }
      },
      /** After a plug went in: parts that lay on the mat now hang on the cable. */
      tie(joint) {
        for (let slot of [plan.joints[joint].from, plan.joints[joint].to]) {
          while (inPlace(dev, slot) && plan.parts[slot].on) slot = plan.parts[slot].on;
          if (dev.slots[slot].state === 'removed') dev.slots[slot].state = 'loose';
        }
      },
      /** Something was moved: a soak test starts over, and screws on the bare mat may roll away. */
      moved() {
        dev.soak = 0;
        for (const [id, screw] of Object.entries(r.screws)) {
          if (screw.where !== 'mat' || roll() >= T.lost.rollsAway) continue;
          screw.where = 'lost';
          event('screw_lost', { screw: id, say: 'A screw rolls off the mat and is gone.' });
        }
      },
      points: () => testPoints(r, dev),
      power: () => powerOf(r, dev, T),
      buttons: () => buttonsOf(r, dev, T),
      rattling: () => (behaviour(r, dev, T).sound === 'rattle' ? rattling(r, dev) : []),
      reading: (reading) => { lastReading = { device: dev.id, ...reading }; },
    };
    return c;
  }

  /** What time alone does: batteries, drying glue, static, a soak test. */
  function pass(minutes) {
    const r = R();
    // Static needs dry air, so mostly winter. Touching bare metal lets it off.
    r.static = clamp01(r.static + minutes / T.static.minutesToCharge * (T.static.dry[game.clock.season] ?? 0));
    for (const dev of Object.values(r.devices)) {
      for (const s of Object.values(dev.slots)) if (s.dryAt && r.now >= s.dryAt) {
        s.dryAt = 0;
        s.points = s.points.map((p) => (p > 0.5 ? 0.95 : p)); // the points that got glue
        event('glue_dry', { device: dev.id });
      }
      if (!dev.port.cable) for (const { unit } of Object.values(dev.slots)) if (unit && r.units[unit].heat) r.units[unit].heat = Math.max(0, r.units[unit].heat - minutes / 25);
      if (!dev.on && !dev.port.cable) continue;
      const plan = planFor(dev), before = powerOf(r, dev, T), batteries = slotsOfType(plan, 'battery').map((slot) => ({ slot, u: unitIn(r, dev, slot) })).filter((b) => b.u);
      const hours = minutes / 60;
      for (const { slot, u } of batteries) {
        if (!contact(r, dev, slot, T) || u.pierced) continue;
        if (before.cable && before.board) {
          if (u.asleep) { u.heat += minutes / T.power.wakeMinutes; if (u.heat >= 1) Object.assign(u, { asleep: false, heat: 0, charge: 0.05 }); continue; }
          u.charge = Math.min(1, u.charge + hours / plan.sheet.hours.charge / Math.max(0.2, u.health));
          if (u.swollen > 0.2) { // charging a swollen battery: it warms up, and the tint shows it
            u.heat = clamp01(u.heat + minutes / 25);
            if (u.heat >= 1) {
              Object.assign(u, { pierced: true, health: 0, charge: 0 });
              dev.on = false;
              dev.injury = 'small burn';
              dev.damage.push({ type: 'battery_punctured', at: slot, minute: Math.round(r.now) });
              event('battery_punctured', { at: slot, say: 'The swollen battery got too hot on the charger. It hisses and smokes.' });
            }
          }
        } else if (dev.on) u.charge = Math.max(0, u.charge - hours / plan.sheet.hours.play / Math.max(0.05, u.health));
      }
      if (!dev.on) continue;
      dev.played += minutes;
      const now = powerOf(r, dev, T), best = Math.max(now.cable, now.battery);
      if (!now.board || !best || (best < 1 && dev.played >= T.power.looseShowsAfter)) {
        dev.on = false;
        event('power_off', { device: dev.id, say: 'The speaker cuts out.' });
      } else dev.soak += minutes;
    }
  }

  const bench = () => { const id = R()?.benchDevice ?? null; return id === null ? null : device(id); };
  const reachable = (hole) => { const dev = bench(), h = planFor(dev).holes[hole]; return h && !covers(dev, h.under).length; };

  const repair = {
    tuning: T,

    /** Makes the three speakers of a new game. Call it after game.newGame(). */
    /** sheets: only roll these models (for as long as not every speaker has a 3D model). */
    newGame(seed = 1, { sheets, empty } = {}) {
      const r = newRepairState(seed);
      r.now = gameMinutes();
      if (empty) r.nextTextAt = r.now + 1; // nothing yet: the first job comes as a text
      else startingJobs(r, T, sheets);
      game.state.repair = r;
      session = null; strain = {}; lastReading = null;
      return Object.keys(r.devices);
    },

    /**
     * The neighbour's phone: there is always one to do, on a new game and on an old save, and the next one comes when he has had it back.
     * -> true if a phone arrived just now. sheet and faults are chosen by chance unless given (tests).
     */
    phoneJob(sheet, faults, budget = Infinity) {
      const r = R(), id = 'phone';
      if (!r?.devices || (!sheet && r.devices[id] && r.devices[id].done !== 'return')) return false;
      for (const map of [r.units, r.screws]) for (const key of Object.keys(map)) if (key.startsWith(`${id}.`)) delete map[key]; // the last one is gone
      const random = rng((r.seed ^ 0x2f6b9d) + r.rolls++), pick = (list) => list[Math.floor(random() * list.length)];
      sheet ??= pick(Object.keys(sheets).filter((s) => s.startsWith('phn_')));
      const dev = buildDevice(r, id, sheet, null, pick(sheets[sheet].variants.filter((v) => v.kind === 'colour')).id);
      dev.role = 'customer';
      const unit = (slot) => dev.slots[slot] && r.units[dev.slots[slot].unit];
      const soldered = (slot) => planFor(dev).parts[slot]?.bond?.kind === 'solder'; // no hot air yet: such a part is never the one to swap
      faults ??= [pick(Object.keys(PHONE_JOBS).filter((f) => PHONE_JOBS[f].fits(unit) && !(PHONE_JOBS[f].swap && (soldered(PHONE_JOBS[f].at) || partCeiling(sheet, PHONE_JOBS[f].at) > budget))))];
      for (const type of faults) {
        const { at, swap, apply } = PHONE_JOBS[type];
        apply(dev, unit);
        dev.truth.push({ type, at, ...(swap && { swap }) });
      }
      dev.complaint = pick(PHONE_JOBS[faults[0]]?.says ?? ['']);
      return true;
    },

    // ---- the player's own stock: what was bought on the market and what is sold there ----
    /**
     * A bought phone or speaker as a real device, put away. broken: it has one fault that this game can fix.
     * -> { id, faults } (for a phone: the faults it got, for a speaker: the one rolled).
     */
    stockDevice({ sheet, colour, faults, broken, story = '' }) {
      const r = R();
      if (!r?.devices) return null;
      let n = 1;
      while (r.devices[`b${n}`]) n += 1;
      const id = `b${n}`, random = rng((r.seed ^ 0x51d7) + r.rolls++);
      let dev;
      if (!sheet.startsWith('phn_') && broken) dev = rollDevice(r, random, T, { id, role: 'own', sheet, revision: null, primary: ['kit'] });
      else dev = buildDevice(r, id, sheet, null, colour);
      Object.assign(dev, { role: 'own', colour, stored: true, complaint: String(story) });
      const unit = (slot) => dev.slots[slot] && r.units[dev.slots[slot].unit];
      for (const type of sheet.startsWith('phn_') ? faults ?? [] : []) {
        const { at, swap, apply } = PHONE_JOBS[type];
        apply(dev, unit);
        dev.truth.push({ type, at, ...(swap && { swap }) });
      }
      return { id, faults: dev.truth.map((f) => f.type) };
    },
    /** Does it work and is it all there? What a buyer finds out. */
    appraise(id) {
      const r = R(), dev = device(id);
      return { works: works(r, dev, T), whole: isWhole(dev) && !leftOver(r, dev) };
    },
    /** Puts a device away, or back on the table (stored = false). The table follows the 'stock' event. */
    shelve(id, stored) {
      const r = R(), dev = device(id);
      if (stored && r.benchDevice === id) { repair.release(); repair.unplugCable(); r.benchDevice = null; }
      dev.stored = stored;
      dev.on = false;
      game.events.dispatchEvent(new CustomEvent('stock'));
    },
    /** It was sold: the device, its parts and screws are gone. */
    discard(id) {
      const r = R();
      if (!r?.devices?.[id]) return;
      repair.shelve(id, true);
      for (const slot of Object.values(r.devices[id].slots)) if (slot.unit !== null) delete r.units[slot.unit];
      for (const [key, screw] of Object.entries(r.screws)) if (screw.from === id) delete r.screws[key];
      for (const key of Object.keys(r.units)) if (key.startsWith(`${id}.`) && !Object.values(r.devices).some((d) => d.id !== id && Object.values(d.slots).some((s) => s.unit === key))) delete r.units[key];
      delete r.devices[id];
      delete r.notes[id];
      game.events.dispatchEvent(new CustomEvent('stock'));
    },

    // ---- work: a neighbour texts, Joe says yes, and only then is the thing his to work on ----
    /** Sends a job offer when one is due. A speaker job needs no parts, so there is always a way to earn. */
    checkTexts() {
      const r = R();
      if (!r?.devices || r.text || gameMinutes() < r.nextTextAt) return false;
      const open = Object.values(r.devices).filter((d) => d.role === 'customer' && d.done !== 'return');
      const stuck = open.every((d) => d.id !== 'neighbour' && d.truth.some((f) => f.swap && !repair.ownsPart(f.at, d.id) && partCeiling(d.sheet, f.at) > game.state.money));
      if (open.length && !stuck) return false;
      const random = rng((r.seed ^ 0x7e87) + r.rolls++), first = !game.state.hooks.electronics_skill.repair_history.length;
      const kind = !first && !open.length && random() < T.jobs.phoneShare ? 'phone' : 'speaker';
      const list = game.names.people.first;
      r.text = { kind, from: list[Math.floor(random() * list.length)] };
      event('text', { say: `New text from ${r.text.from}. Press P to read it.` });
      return true;
    },
    /** Says yes to the text: the neighbour drops the thing off. */
    acceptText({ sheets: only } = {}) {
      const r = R(), offer = r?.text;
      if (!offer) return no('none', 'There is no job waiting.');
      r.text = null;
      if (offer.kind === 'phone') {
        const random = rng((r.seed ^ 0x9a11) + r.rolls++), list = phones.map((p) => p.id);
        repair.phoneJob(list[Math.floor(random() * list.length)], undefined, game.state.money);
      } else {
        for (const map of [r.units, r.screws]) for (const key of Object.keys(map)) if (key.startsWith('neighbour.')) delete map[key]; // the last one is gone
        delete r.devices.neighbour;
        delete r.notes.neighbour;
        neighbourSpeaker(r, rng((r.seed ^ 0x3c1) + r.rolls++), T, only);
      }
      event('job_taken', {});
      game.events.dispatchEvent(new CustomEvent('stock'));
      return { ok: true };
    },
    /** Has Joe bought a new one of this part for this phone? -> its place in the inventory, or false. */
    ownsPart(slot, id = R()?.benchDevice) {
      const dev = R()?.devices?.[id], at = dev ? game.state.hooks.inventory.findIndex((i) => i.kind === 'part' && i.sheet === dev.sheet && i.slot === slot && !i.listed) : -1;
      return at < 0 ? false : { at };
    },

    /** A new part out of its box for the one that was taken out of a phone. Every part was bought on the market first. */
    freshPart(slot) {
      const r = R(), dev = bench(), s = dev?.slots[slot];
      if (!s || !dev.sheet.startsWith('phn_') || s.state !== 'removed') return no('nothing', 'Take the old one out first.');
      const owned = repair.ownsPart(slot);
      if (!owned) return no('no_part', 'Buy this part first, on e-Buy (press P).');
      const [item] = game.state.hooks.inventory.splice(owned.at, 1);
      dev.partCost += item.paid ?? 0;
      repair.release();
      const old = r.units[s.unit];
      r.units[s.unit] = newUnit(old.type, old.sheet, old.revision, 'shop');
      s.broken.fill(false);
      dev.truth = dev.truth.filter((f) => !(f.swap && f.at === slot));
      dev.damage = dev.damage.filter((d) => d.at !== slot); // what he broke on the old part left with it
      return { ok: true };
    },

    toBench(id) {
      repair.release();
      if (id !== null && device(id).done && device(id).done !== 'keep' && device(id).done !== 'parts') return no('gone', 'It went back to its owner.');
      if (id !== null && device(id).stored) return no('stored', 'It is put away. Get it out from your things first.');
      R().benchDevice = id;
      return { ok: true };
    },

    // ---- hands ----
    hold(action, target = {}, options = {}) {
      repair.release();
      const dev = bench();
      if (!Object.hasOwn(actions, action)) throw new RangeError(`No action ${action}`);
      if (!dev) return no('empty_bench', 'There is nothing on the table.');
      if (game.clock.isExhausted) return no('too_tired', 'Joe is too tired to work. Time for bed.');
      const started = actions[action].begin(context(dev), target, options);
      if (started.refuse) return { ...no(started.refuse, started.say), ...(started.by && { by: started.by }) };
      heldState = R();
      session = { action, device: dev.id, data: started };
      return { ok: true };
    },
    /** Once per frame while the game runs, in or out of the bench view. input null = hands off. */
    update(dt, input = null) {
      const r = R();
      if (r !== heldState) { repair.release(); heldState = r; lastReading = null; } // another save was loaded: the hand holds nothing of it yet
      if (!r?.devices || !(dt > 0) || game.clock.isPaused) return { ...RISK_FREE, events: events.splice(0) };
      dt = Math.min(dt, game.config?.time?.maxStepSeconds ?? 0.25);
      seconds += dt;
      shown = { danger: 0, risk: null };
      const now = gameMinutes(), minutes = Math.min(5, Math.max(0, now - r.now)); // a night is not a soak test
      r.now = now;
      if (minutes > 0) pass(minutes);
      for (const dev of Object.values(r.devices)) for (const { unit } of dev.port.cable ? Object.values(dev.slots) : []) { // a swollen battery on the charger glows red all the time, hand on it or not
        const u = r.units[unit];
        if (u?.swollen > 0.2 && !u.pierced && u.heat > shown.danger) shown = { risk: 'puncture', danger: u.heat };
      }
      let result = {};
      judged.clear();
      if (session) {
        const dev = device(session.device), c = context(dev, dt), given = input ?? {};
        if (given.patient) c.hand.grace *= given.patient;
        if (Number.isFinite(given.terminalMm) && powerOf(r, dev, T).joined && c.risk('short', given.terminalMm <= 0.5 ? 1.05 : 0.95 * clamp01(1 - given.terminalMm / 12))) {
          hurt.short(c);
        }
        result = actions[session.action].step(c, session.data, dt, given);
        for (const name of Object.keys(strain)) if (!judged.has(name)) strain[name] = Math.max(0, strain[name] - dt * T.warning.recoverPerSecond);
        dev.minutes += dt * (game.config?.time?.gameMinutesPerRealSecond ?? 1);
      }
      const h = hand();
      return {
        feel: null, progress: 0, ...result, danger: Math.min(1, shown.danger), risk: shown.danger > 0.05 ? shown.risk : null,
        tint: warningTint(shown.danger, { steadiness: h.steadiness, tiredness: h.tired, setting: game.settings?.warningTint }, T),
        drift: handDrift(seconds, h.tired, h.steadiness, T), events: events.splice(0),
      };
    },
    release() { session = null; strain = {}; },

    // ---- drag and drop ----
    takeBit(bit) {
      const { tools } = R();
      if (!tools) return no('empty_bench', 'There is nothing on the table.');
      if (bit !== null && !Object.hasOwn(tools.bits, bit)) return no('no_bit', 'This bit is not in the set.');
      tools.bit = bit;
      return { ok: true };
    },
    /** Puts a screw that is out into the tray (it remembers the hole it came from) or down on the bare mat. */
    putScrew(id, where, label = '') {
      const screw = Object.hasOwn(R().screws, id) ? R().screws[id] : null;
      if (!screw || !['tray', 'mat'].includes(where)) throw new RangeError(`Cannot put ${id} on ${where}`);
      if (screw.where === 'hole' || screw.where === 'lost') return no('not_out', 'That screw is not in your hand.');
      screw.where = where;
      if (where === 'tray') screw.label = String(label || screw.label || screw.hole).slice(0, 60);
      return { ok: true };
    },
    /** Sets a screw into a hole by hand. Turning it in is the action `turn`. Any screw goes: the wrong one is the player's mistake. */
    startScrew(id, hole) {
      const dev = bench(), screw = Object.hasOwn(R().screws, id) ? R().screws[id] : null;
      if (!dev || !screw || !Object.hasOwn(dev.holes, hole)) throw new RangeError(`No screw ${id} or hole ${hole}`);
      const state = dev.holes[hole], h = planFor(dev).holes[hole];
      if (screw.where === 'hole' || screw.where === 'lost') return no('not_out', 'That screw is not in your hand.');
      if (state.snapped) return no('snapped', 'A broken screw is stuck in this hole.');
      if (state.screw !== null) return no('full', 'There is already a screw in this hole.');
      if (!inPlace(dev, h.part)) return no('no_part', 'The part that belongs here is not in place.');
      if (!reachable(hole)) return no('covered', 'Something is in the way.');
      Object.assign(state, { screw: id, turned: turnsOf(screw, T), tight: 0 });
      Object.assign(screw, { where: 'hole', rust: 0 });
      return { ok: true };
    },
    /** Puts a part that is out into the parts bin. */
    putAway(unitId) {
      const r = R(), at = findUnit(r, unitId);
      if (!Object.hasOwn(r.units, unitId)) throw new RangeError(`No part ${unitId}`);
      if (at) {
        if (at.dev.slots[at.slot].state !== 'removed') return no('not_out', 'This part is still in the speaker.');
        if (group(at.dev, at.slot).size > 1) return no('holds_parts', 'Something is still fixed to it.');
        at.dev.slots[at.slot].unit = null;
      }
      r.units[unitId].place = 'bin'; // FUTURE HOOK: inventory (Stage 4: stock, selling, scrapping)
      return { ok: true };
    },
    /** Takes a part from another speaker (or the bin) for this slot. It still lies on the mat, so its cables can go on before it is placed. */
    swapIn(slot, unitId) {
      const dev = bench();
      if (!dev) return no('empty_bench', 'There is nothing on the table.');
      const c = context(dev), wrong = misfit(c, slot, unitId);
      if (wrong) return no(wrong.refuse, wrong.say);
      exchange(c, slot, unitId);
      return { ok: true };
    },
    touchMetal() { if (R()?.devices) R().static = 0; },
    unplugCable() {
      const dev = bench();
      if (dev?.port.cable) { dev.port = { cable: false, side: 0 }; event('cable_out'); }
    },

    // ---- looking and testing ----
    /** What the player has found and can see now. */
    look: (id) => look(R(), device(id), T).filter((x) => x.spotted).map(({ spotted, ...x }) => x),
    /** For the 3D view only, never for the screen: the places worth checking with inspect() now. It does not say what is there. */
    placesToInspect: (id) => [...new Set(look(R(), device(id), T).filter((x) => !x.spotted).map((x) => x.where))],
    /**
     * The player looks at a place. facing: 1 = it points straight at the camera, 0 = edge on. light: 0 to 1. mm: distance to the eye.
     * Returns what was found just now. Covered things are never found.
     */
    inspect(id, where, { facing = 0, light = 0, mm = Infinity } = {}) {
      const I = T.inspect, dev = device(id);
      if (!(facing >= I.facing && light >= I.light && mm <= (where === 'port' ? I.portMm : I.mm))) return [];
      const found = look(R(), dev, T).filter((x) => x.where === where && !x.spotted);
      dev.spotted.push(...found.map((x) => x.id));
      return found.map(({ spotted, ...x }) => x);
    },
    behaviour: (id) => behaviour(R(), device(id), T),
    testPoints: (id) => testPoints(R(), device(id)),
    plan: (id) => planFor(device(id)),

    // ---- the notes sheet: only what the player puts on it ----
    notes: {
      get: (id) => { device(id); return R().notes[id]; },
      addSeen(id, lookId) {
        const found = repair.look(id).find((x) => x.id === lookId), { seen } = repair.notes.get(id);
        if (!found) return no('not_seen', 'Joe has not seen that.');
        if (!seen.some((x) => x.id === lookId)) seen.push(found);
        return { ok: true };
      },
      addReading(id) {
        if (lastReading?.device !== id) return no('no_reading', 'The meter shows nothing yet.');
        const { device: _, ...reading } = lastReading;
        repair.notes.get(id).readings.push({ ...reading, ...stamp() });
        return { ok: true };
      },
      addTest(id) {
        const { on, light, sound, buttons } = repair.behaviour(id);
        repair.notes.get(id).tests.push({ on, light, sound, cable: device(id).port.cable, badButtons: device(id).on ? Object.keys(buttons).filter((b) => buttons[b] !== 'ok') : [], ...stamp() });
        return { ok: true };
      },
      /** Crosses out one line. */
      remove(id, list, index) {
        if (!['seen', 'readings', 'tests'].includes(list)) throw new RangeError(`No list ${list} in the notes`);
        const lines = repair.notes.get(id)[list];
        if (!Number.isInteger(index) || index < 0 || index >= lines.length) return no('nothing', 'That line is not there.');
        lines.splice(index, 1);
        return { ok: true };
      },
      setDiagnosis(id, types) {
        if (!Array.isArray(types) || !types.every((t) => Object.hasOwn(faultTypes, t))) throw new RangeError('Unknown fault type');
        repair.notes.get(id).diagnosis = [...new Set(types)];
      },
      setText(id, text) { repair.notes.get(id).text = String(text).slice(0, 2000); },
      /** Plain words about the player's own diagnosis: what it would take. Never whether it is right. */
      advice(id) {
        const dev = device(id);
        return repair.notes.get(id).diagnosis.map((type) => {
          const ways = faultOptions(dev, type).map((o) => o.way), { label } = faultTypes[type];
          const say = !ways.length ? 'This speaker has no part where that could happen.'
            : ways.every((w) => w === 'solder') ? 'This cannot be fixed yet. The wires are soldered, and Joe has no soldering iron. Keep it on the shelf for later.'
              : !ways.includes('kit') ? 'This needs a part from another speaker of the same model.'
                : ways.every((w) => w === 'kit') ? 'This can be fixed with the tools on the table.' : 'This can be fixed by cleaning or seating it again, or else with a part from another speaker.';
          return { type, label, canFixNow: ways.some((w) => w !== 'solder'), say };
        });
      },
    },

    // ---- finishing ----
    /** What Joe can plainly see before he calls it done. */
    finishWarnings(id) {
      const r = R(), dev = device(id), out = [], count = (n, one, many) => out.push(n === 1 ? one : many.replace('#', n));
      const parts = Object.values(dev.slots).filter((s) => s.unit !== null && s.state !== 'attached').length;
      const screws = leftOver(r, dev);
      if (parts) count(parts, 'One part is not back in the speaker.', '# parts are not back in the speaker.');
      if (screws) count(screws, 'There is a screw left over. Something is not back the way it was.', 'There are # screws left over. Something is not back the way it was.');
      if (dev.port.cable) out.push('The charging cable is still in.');
      return out;
    },
    /** how: 'return' (give it back), 'keep' (on the shelf, can be worked on again) or 'parts' (keep it for its parts). */
    finish(id, how) {
      const r = R(), dev = device(id);
      if (!['return', 'keep', 'parts'].includes(how)) throw new RangeError(`Cannot finish with ${how}`);
      if (dev.done === 'return') return no('gone', 'It already went back to its owner.');
      if (how === 'return') {
        if (dev.role !== 'customer') return no('own', 'This one belongs to Joe.');
        if (!isWhole(dev)) return no('open', 'It is still in pieces. Nobody wants it back like that.');
      } else if (dev.role === 'customer') return no('not_yours', 'It is not Joe\'s. It has to go back to its owner.');
      if (R().benchDevice === id) { repair.release(); repair.unplugCable(); }
      const ok = works(r, dev, T), left = problems(r, dev, T), { diagnosis } = r.notes[id], truth = dev.truth.map((f) => f.type);
      const cracked = dev.damage.some((d) => ['part_cracked', 'overtightened', 'long_screw_damage'].includes(d.type));
      const phone = dev.sheet.startsWith('phn_'), paid = how === 'return' && ok ? Math.round((phone ? T.jobs.phonePay : T.jobs.pay) * (cracked ? 1 - T.jobs.damageCut : 1) + dev.partCost) : 0; // the neighbour pays for the part too
      const record = {
        device: dev.sheet, id, role: dev.role, how, ...stamp(), works: ok, faults: truth, diagnosis: [...diagnosis],
        diagnosisRight: truth.length > 0 && truth.every((t) => diagnosis.includes(t)) && diagnosis.every((t) => truth.includes(t)),
        problemsLeft: left.map((p) => p.type), damage: dev.damage.map((d) => d.type), screwsLeftOver: leftOver(r, dev),
        soakTested: dev.soak >= T.jobs.soakGood, minutes: Math.round(dev.minutes), injury: dev.injury, paid,
        // FUTURE HOOK: a speaker that worked on the bench but goes wrong at the customer's (Stage 4: returns and reputation)
        comesBack: how === 'return' && (!ok || left.length > 0),
      };
      dev.done = how;
      if (dev.role === 'customer') r.nextTextAt = gameMinutes() + T.jobs.textAfter;
      dev.on = false;
      if (how === 'return') r.benchDevice = r.benchDevice === id ? null : r.benchDevice;
      game.state.hooks.electronics_skill.repair_history.push(record); // FUTURE HOOK: electronics_skill
      if (paid) game.changeMoney(paid, `${phone ? 'Phone' : 'Speaker'} repair for a neighbour`);
      event('finished', { device: id, record });
      return { ok: true, record };
    },
  };

  /** Screws of this speaker that are not in a hole. Broken ones are gone and do not count. */
  function leftOver(r, dev) {
    return Object.values(r.screws).filter((s) => s.from === dev.id && s.where !== 'hole').length;
  }
  return repair;
}
