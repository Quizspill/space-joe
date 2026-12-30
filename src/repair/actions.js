// Every hands-on action of the bench view. Each one is { begin(c, target, options), step(c, session, dt, input) }.
// begin returns a session, or { refuse, say, by } when the hand cannot even start. step moves the real state and gives back { feel, progress }.
// `c` is the context made in repair.js: r (state), dev, plan, T (tuning), hand, roll(), risk(), event(), now.
import { clamp01 } from '../materials/tex.js';
import { covers, group, heldBy, inPlace, isLive, partName, planFor, tethers, unitIn, wireWhole } from './device.js';
import { measure } from './meter.js';
import { fits } from './mechanics.js';

const num = (v, fallback = 0) => (Number.isFinite(v) ? v : fallback);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const no = (reason, say, by) => ({ refuse: reason, say, ...(by && { by }) });
const inTheWay = (c, under) => { const by = covers(c.dev, under); return by.length ? no('covered', 'Something is in the way.', by) : null; };
/** A force the hand means to give, with the wobble of a tired hand on it. */
const force = (c, v) => clamp01(num(v) * (1 + c.hand.wobble));

// ---- What goes wrong. Every one of these is called only after c.risk() has warned for a while ----

export const hurt = {
  crack(c, slot, why) {
    const u = unitIn(c.r, c.dev, slot);
    if (!u) return;
    u.cracks++;
    c.damage('part_cracked', slot, `The ${partName(c.plan, slot)} cracks.`, { why });
  },
  pierce(c, slot) {
    const u = unitIn(c.r, c.dev, slot);
    if (!u || u.pierced) return;
    Object.assign(u, { pierced: true, health: 0, charge: 0 });
    c.dev.injury = 'small burn';
    c.damage('battery_punctured', slot, 'The battery hisses, smokes and gets very hot. Joe drops it and burns a finger.');
  },
  short(c) {
    for (const slot of Object.keys(c.plan.parts)) {
      const u = unitIn(c.r, c.dev, slot);
      if (u?.type === 'battery' && c.dev.joints[slot].seat > 0) Object.assign(u, { health: u.health * 0.4, charge: u.charge * 0.5 });
    }
    const board = unitIn(c.r, c.dev, 'board');
    if (board && c.roll() < 0.6) board.dead = true;
    c.dev.on = false;
    c.dev.injury = 'small burn';
    c.damage('battery_short', 'board', 'Sparks! Metal touched the battery contacts. It smells burnt.');
  },
  tear(c, joint) {
    const { from } = c.plan.joints[joint];
    unitIn(c.r, c.dev, from).wire = 'torn';
    c.damage('wire_torn', from, `A wire on the ${partName(c.plan, from)} tears off.`, { joint });
    c.settle();
  },
  bend(c, joint) {
    const board = unitIn(c.r, c.dev, c.plan.joints[joint].to);
    board.bent[joint] = clamp01((board.bent[joint] ?? 0) + 0.6);
    c.damage('pins_bent', c.plan.joints[joint].to, 'A pin in the socket bends over.', { joint });
  },
  port(c) {
    const host = unitIn(c.r, c.dev, c.plan.port);
    host.port = host.port === 'ok' ? 'angle' : 'broken';
    c.damage('port_bent', c.plan.port, 'Something in the charge port bends.');
  },
};

// ---- Screws ----

/** How well a bit holds a screw head, 0 to 1. A flat bit can still be wedged into a stripped head. */
export function bitFit(bit, drive, head, T) {
  if (!bit) return 0;
  if (bit === drive) return 1;
  const F = T.bitFit, family = (d) => d.replace(/\d+$/, ''), sizes = { PH: ['000', '00', '0', '1', '2'], T: ['5', '6', '8'], SL: ['1', '2', '3'], TRI: ['0', '1'], P: ['2'] };
  const a = family(bit), b = family(drive);
  if (a === 'SL') return head >= 0.6 ? F.wedgedFlat : b === 'PH' ? F.flatInCross : 0;
  if (a === b) {
    const step = Math.abs(sizes[a].indexOf(bit.slice(a.length)) - sizes[a].indexOf(drive.slice(a.length)));
    return step === 1 ? F.oneSizeOff : step === 2 ? F.twoSizesOff : 0;
  }
  return a === 'PH' && b === 'T' ? F.crossInStar : a === 'T' && b === 'PH' ? F.starInCross : 0;
}

export const turnsOf = (screw, T) => clamp(screw.mm / T.screw.mmPerTurn, T.screw.minTurns, T.screw.maxTurns);

/** What a slipping screwdriver runs into. */
function slipDamage(c, h, press) {
  if (h.live && isLive(c.r, c.dev, c.T)) hurt.short(c);
  if (press < 0.65) return;
  const near = Object.keys(c.plan.parts).filter((s) => c.plan.parts[s].type === h.near && c.dev.slots[s].unit);
  const slot = near.includes(h.part) ? h.part : near[0];
  if (h.near === 'driver' && slot) {
    unitIn(c.r, c.dev, slot).cone = clamp01(unitIn(c.r, c.dev, slot).cone + 0.5);
    c.damage('cone_torn', slot, 'The screwdriver slips and goes through the cone of the driver.');
  } else if (h.near === 'battery' && slot) hurt.pierce(c, slot);
}

const turn = {
  begin(c, { hole }) {
    const h = c.plan.holes[hole], state = c.dev.holes[hole];
    if (!h) return no('nothing', 'There is no screw there.');
    const way = inTheWay(c, h.under);
    if (way) return way;
    if (h.afterBond && c.dev.slots[h.part].points.some((p) => p > 0.05)) return no('covered', 'It is buried under a black rubbery layer.', [h.part]);
    if (state.screw === null) return no('empty', state.snapped ? 'The screw is broken off in there.' : 'There is no screw in this hole.');
    if (!c.r.tools.bit) return no('no_bit', 'The screwdriver has no bit in it.');
    if (bitFit(c.r.tools.bit, c.r.screws[state.screw].drive, c.r.screws[state.screw].head, c.T) === 0) return no('wrong_bit', 'This bit does not go into the screw at all.');
    return { hole, wind: 0, peak: 0 };
  },
  step(c, s, dt, input) {
    const { T, r } = c, S = T.screw, h = c.plan.holes[s.hole], state = c.dev.holes[s.hole], screw = r.screws[state.screw];
    if (!screw) return { feel: 'free', progress: 1 };
    const bit = r.tools.bit, tools = r.tools.bits, d = clamp(num(input.turn), -3, 3), speed = Math.abs(d) / dt;
    const press = force(c, input.press), tilt = clamp01(num(input.tilt) + c.hand.tilt), turns = turnsOf(screw, T);
    if (press < 0.05) { s.wind = 0; s.peak = 0; return { feel: null, progress: state.turned / turns }; } // lifted off the screw: backing away is always safe
    const fit = bitFit(bit, screw.drive, screw.head, T), wedged = bit.startsWith('SL') && screw.head >= 0.6;
    const grip = fit * (0.4 + 0.6 * tools[bit]) * (wedged ? 1 : 1 - 0.8 * screw.head) * Math.min(1, press / 0.4) * (1 - 0.5 * tilt) + 0.001;

    // Turning the other way lets the tension out. After a real push that also works a rusty screw loose, little by little.
    if (d !== 0 && Math.sign(d) !== Math.sign(s.wind)) {
      if (s.peak > 0.35 && screw.rust > 0) { screw.rust = Math.max(0, screw.rust - S.rockLoosens); c.event('screw_moves', { hole: s.hole }); }
      else if (s.peak > 0.35 && wedged) state.tight = Math.max(0, state.tight - S.rockWedged); // so a stripped screw is slow work, not a dead end
      s.peak = 0;
      s.wind = 0;
    }
    s.wind += d;
    const out = s.wind > 0;
    const seated = state.turned < 0.25;
    const stiff = () => S.free + (seated ? S.rustGrip * screw.rust : 0) + (out ? (seated ? S.breakLoose * state.tight : 0) : state.turned === 0 ? S.breakLoose * state.tight : 0);
    const need = stiff();
    const drag = S.speedDrag * speed;
    let torque = Math.abs(s.wind) * S.windUp + drag, moved = 0;
    if (torque > need && grip >= need + drag) { // the screw follows the hand
      moved = Math.max(0, Math.abs(s.wind) - need / S.windUp);
      s.wind = Math.sign(s.wind) * (Math.abs(s.wind) - moved);
      torque = Math.abs(s.wind) * S.windUp + drag;
    } else s.wind = Math.sign(s.wind) * Math.min(Math.abs(s.wind), 1.4 * grip / S.windUp); // it does not: the tension stays in the hand
    s.peak = Math.max(s.peak, torque);
    let feel = moved ? 'turning' : d ? 'stuck' : null;

    if (moved && out) {
      state.turned = Math.min(turns, state.turned + moved / (2 * Math.PI));
      state.tight = Math.max(0, state.tight - moved * S.tightPerRadian);
      if (state.turned > 0.25) screw.rust = Math.min(screw.rust, 0.3); // the bond is broken now
    } else if (moved) {
      if (state.turned > 0) state.turned = Math.max(0, state.turned - moved / (2 * Math.PI));
      else {
        const most = state.strip >= 0.5 ? 0.2 : screw.mm < h.mm - S.tooLongMm ? 0.35 : 9;
        const before = state.tight;
        state.tight = Math.min(most, state.tight + moved * S.tightPerRadian);
        if (before < S.snug && state.tight >= S.snug) c.event('screw_tight', { hole: s.hole });
        feel = state.tight >= S.snug ? 'snug' : 'turning';
      }
      // a screw that is too long reaches the far side before its head is down
      const extra = screw.mm - h.mm > S.tooLongMm ? (screw.mm - h.mm) / S.mmPerTurn : 0;
      s.through = extra ? 0.6 + 0.8 * (1 - Math.min(1, state.turned / extra)) : 0;
    }
    tools[bit] = Math.max(0, tools[bit] - Math.abs(d) * S.bitWearTurn * torque / fit);

    const slip = () => {
      s.wind = 0;
      screw.head = clamp01(screw.head + S.slipWear * (0.5 + press) * (fit < 1 ? 1.5 : 1));
      tools[bit] = Math.max(0, tools[bit] - S.bitWearSlip * (fit < 1 ? 2 : 1));
      c.event('slip', { hole: s.hole, say: 'The bit jumps out of the screw head.' });
      if (screw.head >= 1) c.damage('head_stripped', h.part, 'The screw head is stripped round.', { hole: s.hole });
      slipDamage(c, h, press);
    };
    const strain = d || s.wind ? torque / grip : 0;
    // a tired hand can slip a little early, but only where the red tint already shows
    if (c.risk('slip', strain) || (strain > 0.8 && c.roll() < c.hand.slipChance * dt)) slip();
    if (c.risk('grind', d && press > 0.7 ? press / S.pressGrind : 0)) {
      screw.head = clamp01(screw.head + S.slipWear);
      c.event('slip', { hole: s.hole, say: 'Too much pressure: the bit grinds the screw head away.' });
      if (screw.head >= 1) c.damage('head_stripped', h.part, 'The screw head is stripped round.', { hole: s.hole });
    }
    if (h.live && press > 0.65 && isLive(r, c.dev, T)) c.warn('short', 0.7); // one slip from here hits the battery contacts
    if (c.risk('snap', screw.rust > 0.25 || state.tight > 1 ? torque / (S.snapForce * (1 - S.rustWeakens * screw.rust)) : 0)) {
      Object.assign(state, { screw: null, snapped: true, turned: 0, tight: 0 });
      delete r.screws[`${screw.from}.${screw.hole}`];
      c.damage('screw_snapped', h.part, 'The screw snaps. Half of it stays in the hole.', { hole: s.hole });
      return { feel: 'free', progress: 1 };
    }
    if (c.risk('overtighten', !out && state.turned === 0 ? state.tight / S.overTight : 0)) {
      Object.assign(state, { strip: 1, tight: 0.1 });
      const into = c.plan.parts[h.part].on;
      unitIn(r, c.dev, into).cracks++;
      c.damage('overtightened', into, 'The plastic around the screw cracks.', { hole: s.hole });
    }
    if (c.risk('long_screw', !out ? s.through ?? 0 : 0)) {
      s.through = 0;
      const into = h.group === 'board' ? 'board' : c.plan.parts[h.part].on, u = unitIn(r, c.dev, into);
      if (into === 'board') u.dead = true; else u.cracks++;
      state.strip = 1;
      c.damage('long_screw_damage', into, 'The screw is too long. Its tip breaks through on the other side.', { hole: s.hole });
    }
    if (out && moved && state.turned >= turns) {
      Object.assign(state, { screw: null, turned: 0, tight: 0 });
      screw.where = 'hand';
      c.event('screw_out', { hole: s.hole, screw: `${screw.from}.${screw.hole}` });
      return { feel: 'free', progress: 1 };
    }
    return { feel: strain > 0.9 ? 'slipping' : feel, progress: state.turned / turns };
  },
};

// ---- Clips, glue and panels ----

/** The force a part stands before it cracks. */
function toughness(c, slot, kind) {
  const u = unitIn(c.r, c.dev, slot), P = c.T.pry;
  if (u.type === 'battery') return P.batteryTough * (u.swollen > 0.2 ? P.swollenTough : 1);
  return (c.T.bonds[kind]?.tough ?? 0.8) * (1 - 0.2 * c.dev.looks.yellowed) * (u.cracks ? 0.92 : 1); // old yellow plastic is brittle
}
const breaks = (c, slot, why) => (unitIn(c.r, c.dev, slot).type === 'battery' ? hurt.pierce(c, slot) : hurt.crack(c, slot, why));
const riskOf = (c, slot) => (unitIn(c.r, c.dev, slot).type === 'battery' ? 'puncture' : 'crack');

const pry = {
  begin(c, { slot, point = 0 }, { tool = 'pry_tool' } = {}) {
    const p = c.plan.parts[slot], s = c.dev.slots[slot];
    if (!p?.bond || !inPlace(c.dev, slot)) return no('nothing', 'There is nothing to pry here.');
    const way = inTheWay(c, p.under);
    if (way) return way;
    if (!(s.points[point] > 0.05)) return no('free', 'It is already loose here.');
    return { slot, point, tool };
  },
  step(c, s, dt, input) {
    const { T } = c, P = T.pry, kind = c.plan.parts[s.slot].bond.kind, b = T.bonds[kind], state = c.dev.slots[s.slot];
    const f = force(c, input.force) * (s.tool === 'fingers' ? P.fingers : 1);
    const off = clamp01(Math.abs(num(input.angle, b.angle) - b.angle) / 45);
    const strength = b.strength * (unitIn(c.r, c.dev, s.slot).type === 'battery' ? P.batteryGlue : 1) * (0.5 + 0.5 * state.points[s.point]), lever = f * (1 - 0.6 * off);
    const stress = f * (1 + P.wrongAngle * off) * (s.tool === 'screwdriver' ? P.metalTool : 1) * (heldBy(c.dev, s.slot).screws ? 1.4 : 1) / toughness(c, s.slot, kind);
    if (!input.gentle && c.risk(riskOf(c, s.slot), stress)) {
      if (b.refit === 'snap' && unitIn(c.r, c.dev, s.slot).type !== 'battery') Object.assign(state.broken, { [s.point]: true });
      state.points[s.point] = 0;
      breaks(c, s.slot, 'pry');
    } else if (s.tool === 'screwdriver' && f > 0.2 && isLive(c.r, c.dev, T) && c.plan.parts[s.slot].under.length) c.warn('short', 0.65);
    let feel = f > 0.1 ? 'flex' : null;
    if (state.points[s.point] > 0 && lever > strength) {
      state.points[s.point] = Math.max(0, state.points[s.point] - dt * b.rate * (lever - strength + 0.15));
      feel = 'giving';
    }
    if (state.points[s.point] <= 0.05) {
      state.points[s.point] = 0;
      if (!s.done) c.event('point_free', { slot: s.slot, point: s.point });
      s.done = true;
      feel = 'free';
    }
    return { feel, progress: 1 - state.points[s.point] };
  },
};

const press = {
  begin(c, { slot, point = 0 }, { glue = false } = {}) {
    const p = c.plan.parts[slot];
    if (!p?.bond || !inPlace(c.dev, slot)) return no('nothing', 'There is nothing to press together here.');
    const way = inTheWay(c, p.under);
    if (way) return way;
    if (c.dev.slots[slot].broken[point]) return no('broken', 'This clip is broken off. It will not hold any more.');
    return { slot, point, glue, t: 0 };
  },
  step(c, s, dt, input) {
    const { T } = c, b = T.bonds[c.plan.parts[s.slot].bond.kind], state = c.dev.slots[s.slot], f = force(c, input.force);
    if (c.risk(riskOf(c, s.slot), f / (T.pry.pressTooHard * toughness(c, s.slot, 'fit') / 0.8))) breaks(c, s.slot, 'press');
    const glued = b.refit === 'glue', enough = f > (glued ? 0.2 : 0.4);
    if (enough) s.t += dt;
    if (enough && s.t > 0.3 && !s.done) {
      s.done = true;
      const holds = !glued ? 0.95 : s.glue ? T.pry.wetGlueHolds : state.stale ? 0.1 : T.pry.oldGlueHolds;
      state.points[s.point] = Math.max(state.points[s.point], holds);
      if (glued && s.glue) { state.dryAt = c.now + T.pry.glueDryMinutes; state.stale = false; }
      c.event('point_held', { slot: s.slot, point: s.point });
    }
    return { feel: s.done ? 'snug' : enough ? 'giving' : null, progress: s.done ? 1 : clamp01(s.t / 0.3) };
  },
};

// ---- Lifting parts out and putting them back ----

const isBoard = (u) => 'board' === u.type || u.type === 'port_board' || u.type === 'port_module';

/** Static: silent, but the tint shows it building up while a hand is on a board. */
function touchBoard(c, slot) {
  const u = unitIn(c.r, c.dev, slot), charge = c.r.static;
  if (!u || !isBoard(u)) return;
  if (c.risk('static', charge / c.T.static.zapAt)) {
    c.r.static = 0;
    u.dead = u.type === 'board' ? true : u.dead;
    if (u.type !== 'board') u.port = 'broken';
    c.damage('static_zap', slot, '', { silent: true });
  }
}

const lift = {
  begin(c, { slot }) {
    const p = c.plan.parts[slot], s = c.dev.slots[slot];
    if (!p || s.unit === null || p.on === null) return no('nothing', 'That does not come out.');
    if (s.state === 'removed') return no('free', 'It is already out.');
    const way = inTheWay(c, p.under);
    return way ?? { slot };
  },
  step(c, s, dt, input) {
    const { T, dev } = c, L = T.lift, state = dev.slots[s.slot], unit = unitIn(c.r, dev, s.slot), bond = c.plan.parts[s.slot].bond;
    const pull = force(c, input.pull), tilt = num(input.tilt), mm = Math.max(0, num(input.mm));
    touchBoard(c, s.slot);
    if (state.state === 'attached') {
      const held = heldBy(dev, s.slot), gentle = held.points && ['fit', 'rubber'].includes(bond.kind);
      if (held.screws || (held.points && !gentle)) { // something still holds it
        if (c.risk(riskOf(c, s.slot), pull / L.forceLimit)) {
          if (!held.screws) state.points = state.points.map((p) => (p > 0.05 ? 0 : p));
          breaks(c, s.slot, 'pull');
        }
        return { feel: 'tug', progress: 0 };
      }
      if (held.points) { // a tight fit: wiggle it out, straight
        if (c.risk('crack', Math.max(pull / 0.8, pull > 0.3 ? tilt / L.jamTilt : 0))) {
          if (s.slot === c.plan.port || (isBoard(unit) && s.slot === 'board')) hurt.port(c); else hurt.crack(c, s.slot, 'jam');
        }
        if (pull > 0.25) state.points = state.points.map((p) => Math.max(0, p - dt * 2.5 * pull));
        return { feel: 'giving', progress: 1 - Math.max(...state.points) };
      }
    }
    const cables = tethers(c.r, dev, s.slot);
    if (cables.length) {
      const tightest = cables.reduce((a, b) => (c.plan.joints[a].slack <= c.plan.joints[b].slack ? a : b));
      const stretch = mm / c.plan.joints[tightest].slack;
      if (c.risk('tear', stretch / L.tearStretch)) hurt.tear(c, tightest);
      else if (stretch > 0.8) s.tug = true;
    }
    if (mm >= L.clearMm && state.state === 'attached') {
      const seat = Object.entries(c.plan.joints).filter(([, j]) => j.kind === 'contacts' && (j.from === s.slot || j.to === s.slot));
      for (const [id] of seat) dev.joints[id].seat = 0;
      state.state = 'loose';
      c.moved();
      c.event('part_loose', { slot: s.slot });
      c.settle();
    }
    return { feel: cables.length && mm > 0.8 * Math.min(...cables.map((id) => c.plan.joints[id].slack)) ? 'tug' : 'clear', progress: clamp01(mm / L.clearMm) };
  },
};

/** Where a unit lies now, or null if it is not in any speaker. */
export function findUnit(r, id) {
  for (const dev of Object.values(r.devices)) for (const [slot, s] of Object.entries(dev.slots)) if (s.unit === id) return { dev, slot };
  return null;
}

/** Trades the contents of a slot, with everything fixed to it, for the same part of another speaker. */
function trade(r, a, slotA, b, slotB) {
  const swap = (x, y, key) => { const t = x[key]; x[key] = y[key]; y[key] = t; };
  const child = [...group(b, slotB)].filter((s) => s !== slotB);
  const own = [...group(a, slotA)].filter((s) => s !== slotA);
  for (const key of ['unit', 'points', 'broken', 'stale', 'dryAt']) {
    const t = a.slots[slotA][key]; a.slots[slotA][key] = b.slots[slotB][key]; b.slots[slotB][key] = t;
  }
  const plan = planFor(a);
  for (const s of new Set([...child, ...own])) {
    swap(a.slots, b.slots, s);
    for (const [hole, h] of Object.entries(plan.holes)) if (h.part === s && b.holes[hole]) swap(a.holes, b.holes, hole);
  }
}

/** Can this unit go into this slot? null if so. */
export function misfit(c, slot, id) {
  const { r, dev } = c, p = c.plan.parts[slot], s = dev.slots[slot], u = Object.hasOwn(r.units, id ?? '') ? r.units[id] : null;
  if (!p || p.on === null || !u) return no('nothing', 'There is nothing to put there.');
  if (inPlace(dev, slot)) return no('full', 'There is already a part there.');
  if (u.type !== p.type || u.sheet !== dev.sheet || !fits(dev.sheet, u.type, u.revision, dev.revision)) return no('does_not_fit', 'This part does not fit here.');
  if (id === s.unit) return null;
  const at = findUnit(r, id);
  if (at && at.dev.slots[at.slot].state !== 'removed') return no('not_out', 'That part is still inside a speaker.');
  if (s.unit !== null && s.state !== 'removed') return no('full', 'The old part still hangs in there on its cable.');
  return null;
}

/** Makes another unit the part of this slot. It still lies on the mat. The old one changes places with it. */
export function exchange(c, slot, id) {
  const { r, dev } = c, state = dev.slots[slot], at = findUnit(r, id);
  if (state.unit === id) return;
  if (at) trade(r, dev, slot, at.dev, at.slot);
  else {
    if (state.unit) r.units[state.unit].place = 'mat';
    Object.assign(state, { unit: id, points: state.points.map(() => 0), broken: state.broken.map(() => false), stale: false, dryAt: 0 });
    r.units[id].place = 'device';
  }
  state.state = 'removed';
}

const place = {
  begin(c, { slot }, { unit } = {}) {
    const id = unit ?? c.dev.slots[slot]?.unit;
    return misfit(c, slot, id) ?? inTheWay(c, c.plan.parts[slot].under) ?? { slot, unit: id, t: 0 };
  },
  step(c, s, dt, input) {
    const { r, dev, T } = c, P = T.place, state = dev.slots[s.slot];
    if (s.done) return { feel: 'snug', progress: 1 };
    const u = r.units[s.unit], seal = c.plan.seal.includes(s.slot) && !c.plan.parts[s.slot].bond;
    const offset = Math.abs(num(input.offset, 99)), tilt = Math.abs(num(input.tilt)), f = force(c, input.press);
    const room = seal ? 3 : 1; // a soft ring goes in crooked without a fight: only looking shows it
    const straight = offset < P.offsetMm * room && tilt < P.tiltDeg * room;
    if (state.unit === s.unit) touchBoard(c, s.slot);
    if (c.risk(u.type === 'battery' ? 'puncture' : 'bend', straight ? f / P.tooHard * (u.type === 'battery' ? 1.3 : 1) : f / 0.5)) {
      const springs = Object.entries(c.plan.joints).find(([, j]) => j.kind === 'contacts' && j.from === s.slot);
      if (u.type === 'battery') Object.assign(u, { pierced: true, health: 0, charge: 0 }), dev.injury = 'small burn', c.damage('battery_punctured', s.slot, 'The battery gets squashed, hisses and smokes.');
      else if (springs) hurt.bend(c, springs[0]);
      else { u.cracks++; c.damage('part_cracked', s.slot, `The ${partName(c.plan, s.slot)} cracks.`, { why: 'press' }); }
    }
    if (!straight || f < P.press) { s.t = 0; return { feel: straight ? 'free' : f > 0.1 ? 'blocked' : 'free', progress: 0 }; }
    s.t += dt;
    if (s.t < 0.25) return { feel: 'giving', progress: s.t / 0.25 };
    exchange(c, s.slot, s.unit);
    if (c.plan.parts[s.slot].bond?.kind === 'fit') state.points = state.points.map((p, i) => (state.broken[i] ? 0 : 0.95)); // pushed home
    Object.assign(state, { state: 'attached', seat: seal ? clamp01(1.05 - offset / 5 - tilt / 60) : 1 });
    for (const [id, j] of Object.entries(c.plan.joints)) if (j.kind === 'contacts' && j.from === s.slot) dev.joints[id].seat = 1;
    s.done = true;
    c.moved();
    c.event('part_placed', { slot: s.slot, unit: s.unit });
    return { feel: 'snug', progress: 1 };
  },
};

// ---- Plugs ----

const jointStart = (c, joint) => {
  const j = c.plan.joints[joint];
  if (!j) return no('nothing', 'There is no plug there.');
  const way = inTheWay(c, j.under);
  if (way) return way;
  if (j.kind === 'solder') return no('soldered', 'These wires are soldered on. That needs a soldering iron.');
  if (j.kind === 'contacts') return no('no_plug', 'There is no plug: metal springs touch when the part sits in place.');
  return null;
};
const bothThere = (c, j) => [j.from, j.to].every((s) => c.dev.slots[s].unit);

const latch = {
  begin(c, { joint }) {
    if (c.plan.joints[joint]?.kind !== 'ribbon') return no('no_latch', 'This plug has no latch.');
    return jointStart(c, joint) ?? { joint };
  },
  step(c, s, dt, input) {
    const state = c.dev.joints[s.joint], flip = clamp01(num(input.flip, state.latch === 'open' ? 1 : 0));
    if (flip > 0.7) state.latch = 'open'; else if (flip < 0.3) state.latch = 'shut';
    return { feel: 'giving', progress: flip };
  },
};

const unplug = {
  begin(c, { joint }, { grip = 'plug' } = {}) {
    const refused = jointStart(c, joint);
    if (refused) return refused;
    if (c.dev.joints[joint].seat <= 0 || !wireWhole(c.r, c.dev, joint)) return no('out', 'This plug is already out.');
    return { joint, grip };
  },
  step(c, s, dt, input) {
    const P = c.T.plug, j = c.plan.joints[s.joint], state = c.dev.joints[s.joint], pull = force(c, input.pull), angle = Math.abs(num(input.angle));
    if (state.seat <= 0) return { feel: 'free', progress: 1 };
    const locked = j.kind === 'ribbon' && state.latch === 'shut';
    if (c.risk('tear', pull * (s.grip === 'wires' ? P.wiresHurt : 1) * (locked ? P.latchShut : 1) * (1 + 0.4 * state.crust) / 0.9)) { hurt.tear(c, s.joint); return { feel: 'free', progress: 1 }; }
    if (c.risk('bend', pull > 0.15 ? angle / P.badAngle * (0.5 + 0.8 * pull) : 0)) hurt.bend(c, s.joint);
    if (!locked && pull > P.hold) state.seat = Math.max(0, state.seat - dt * P.rate * (pull - P.hold + 0.2));
    if (state.seat <= 0) { c.event('unplugged', { joint: s.joint }); c.moved(); c.settle(); }
    return { feel: locked ? 'tug' : pull > P.hold ? 'giving' : 'tug', progress: 1 - state.seat };
  },
};

const plugin = {
  begin(c, { joint }) {
    const refused = jointStart(c, joint);
    if (refused) return refused;
    const j = c.plan.joints[joint];
    if (!bothThere(c, j)) return no('out_of_reach', 'The other part is not there.');
    if (!wireWhole(c.r, c.dev, joint)) return no('torn', 'The wire is torn. That needs a soldering iron, or a part with a whole cable.');
    if (j.kind === 'ribbon' && c.dev.joints[joint].latch === 'shut' && c.dev.joints[joint].seat < c.T.plug.holds) return no('latched', 'The little latch is shut. The ribbon cannot go in.');
    return { joint };
  },
  step(c, s, dt, input) {
    const P = c.T.plug, j = c.plan.joints[s.joint], state = c.dev.joints[s.joint], push = force(c, input.push), angle = Math.abs(num(input.angle));
    const bent = unitIn(c.r, c.dev, j.to).bent[s.joint] ?? 0;
    if (c.risk('bend', state.seat < 1 ? push * angle / (P.badAngle * 0.45) : push / 0.95)) { hurt.bend(c, s.joint); state.seat = 0; c.settle(); }
    if (unitIn(c.r, c.dev, j.from).type === 'battery' && c.dev.wetUntil > c.now && push > 0.1) {
      if (c.risk('wet', 0.7 + push)) hurt.short(c);
      return { feel: 'giving', progress: state.seat };
    }
    if (push > P.pushNeeded && angle < P.badAngle && bent <= 0.5 && state.seat < 1) {
      state.seat = Math.min(1, state.seat + dt * P.rate * (push - P.pushNeeded + 0.25));
      c.tie(s.joint);
      if (state.seat >= 1) { c.event('plugged', { joint: s.joint }); c.moved(); }
    }
    return { feel: state.seat >= 1 ? 'snug' : bent > 0.5 ? 'blocked' : 'giving', progress: state.seat };
  },
};

// ---- Cleaning ----

const clean = {
  begin(c, target, { tool = 'toothpick' } = {}) {
    if (target.port) {
      if (c.dev.port.cable) return no('cable', 'The cable is in the way.');
      if (!unitIn(c.r, c.dev, c.plan.port)) return no('nothing', 'There is no port.');
      return { what: 'port', tool };
    }
    if (target.joint) {
      const j = c.plan.joints[target.joint], way = j && inTheWay(c, j.under);
      if (!j || !bothThere(c, j)) return no('nothing', 'There is nothing to clean.');
      if (way) return way;
      if (j.kind !== 'contacts' && c.dev.joints[target.joint].seat > 0 && j.kind !== 'solder') return no('plugged', 'Pull the plug out first: the dirt sits inside.');
      if (j.kind === 'contacts' && c.dev.slots[j.from].state === 'attached') return no('covered', 'Something is in the way.', [j.from]);
      return { what: 'joint', joint: target.joint, tool };
    }
    if (target.buttons) return inTheWay(c, c.plan.buttons.under) ?? (unitIn(c.r, c.dev, c.plan.buttons.host) ? { what: 'buttons', tool, done: 0 } : no('nothing', 'There are no buttons here.'));
    const p = c.plan.parts[target.slot];
    if (!p || !unitIn(c.r, c.dev, target.slot)) return no('nothing', 'There is nothing to clean.');
    return (inPlace(c.dev, target.slot) && inTheWay(c, p.under)) || { what: 'slot', slot: target.slot, tool };
  },
  step(c, s, dt, input) {
    const C = c.T.clean, f = force(c, input.force), metal = s.tool === 'screwdriver';
    const work = Math.min(Math.abs(num(input.mm)), 40) / C.strokesMm * (f < 0.15 ? 0 : 0.6 + f);
    if (metal && s.what !== 'slot' && isLive(c.r, c.dev, c.T) && c.risk('short', 0.7 + f * 0.8)) hurt.short(c);
    if (s.what === 'port') {
      if (c.risk('bend', f * (metal ? 1.8 : 1) / C.portBend)) hurt.port(c);
      const u = unitIn(c.r, c.dev, c.plan.port), swab = s.tool === 'swab', before = u.crust;
      u.dirt = Math.max(0, u.dirt - work * (swab ? 0.4 : 1));
      u.crust = Math.max(0, u.crust - work * (swab ? 1 : 0.3));
      wet(c, s, swab, before);
      return clear(c, s, Math.max(u.dirt, u.crust), 'port');
    }
    if (s.what === 'joint') {
      const state = c.dev.joints[s.joint], j = c.plan.joints[s.joint], to = unitIn(c.r, c.dev, j.to), before = state.crust;
      if (j.kind === 'contacts' && s.tool === 'toothpick' && to.bent[s.joint]) { // coax the flat spring back up
        if (c.risk('bend', f / 0.7)) hurt.bend(c, s.joint);
        to.bent[s.joint] = Math.max(0, to.bent[s.joint] - work);
      }
      if (c.risk('scratch', f * (metal ? 1.8 : 1) / 0.9)) hurt.bend(c, s.joint);
      state.crust = Math.max(0, state.crust - work * (s.tool === 'swab' ? 1 : 0.3));
      wet(c, s, s.tool === 'swab', before);
      return clear(c, s, Math.max(state.crust, j.kind === 'contacts' ? to.bent[s.joint] ?? 0 : 0), s.joint);
    }
    if (s.what === 'buttons') {
      const u = unitIn(c.r, c.dev, c.plan.buttons.host);
      s.done = Math.min(1, s.done + work * (s.tool === 'swab' ? 1 : 0.5));
      wet(c, s, s.tool === 'swab', 0);
      if (s.done >= 1) for (const name of Object.keys(u.buttons)) if (u.buttons[name] === 'sticky') u.buttons[name] = 'ok';
      return clear(c, s, 1 - s.done, 'buttons');
    }
    const u = unitIn(c.r, c.dev, s.slot);
    if (u.type === 'driver' && c.risk('scratch', f / 0.6)) { u.cone = clamp01(u.cone + 0.5); c.damage('cone_torn', s.slot, 'The cone of the driver tears.'); }
    u.grit = Math.max(0, u.grit - work);
    return clear(c, s, u.grit, s.slot);
  },
};
/** Alcohol dries fast. Washed-off rust and salt need a whole night. */
function wet(c, s, swab, crustBefore) {
  if (swab) c.dev.wetUntil = Math.max(c.dev.wetUntil, c.now + (crustBefore > 0 ? c.T.clean.dryMinutes : c.T.clean.alcoholDryMinutes));
}
function clear(c, s, left, where) {
  s.most = Math.max(s.most ?? 0, left);
  if (left <= 0 && !s.told) { s.told = true; if (s.most > 0) c.event('cleaned', { where }); }
  return { feel: left > 0 ? 'giving' : 'clear', progress: s.most ? 1 - left / s.most : 1 };
}

// ---- Testing ----

const probe = {
  begin: (c, { red = null, black = null } = {}, { mode = 'volts' } = {}) => ({ red, black, mode }),
  step(c, s, dt, input) {
    const steady = clamp01(num(input.steady, 1) - Math.abs(c.hand.wobble));
    s.wait = (s.wait ?? 0) - dt;
    if (s.wait <= 0) { // a cheap meter shows a new number about three times a second
      s.wait = 0.35;
      const reach = new Set(c.points().map((p) => p.id)), at = (id) => (reach.has(id) ? id : null);
      s.reading = measure({ r: c.r, dev: c.dev, T: c.T, mode: s.mode, red: at(s.red), black: at(s.black), steady, noise: c.roll() * 2 - 1 });
      c.reading({ mode: s.mode, red: s.red, black: s.black, ...s.reading });
    }
    return { feel: null, progress: 0, reading: s.reading };
  },
};

const cable = {
  begin: (c) => (unitIn(c.r, c.dev, c.plan.port) && c.dev.slots[c.plan.port].state !== 'removed' ? {} : no('nothing', 'There is no port to plug into.')),
  step(c, s, dt, input) {
    const { dev, T } = c, push = force(c, input.push), host = unitIn(c.r, dev, c.plan.port);
    dev.port.side = clamp(num(input.side), -1, 1);
    if (dev.port.cable) {
      if (c.risk('bend', Math.abs(dev.port.side) > 0.8 ? 0.6 + push : 0)) hurt.port(c);
      return { feel: 'snug', progress: 1 };
    }
    if (dev.wetUntil > c.now && push > 0.1) { // still wet inside: the tint comes up as the plug goes in, and then it shorts
      if (c.risk('wet', 0.7 + push)) hurt.short(c);
      return { feel: 'giving', progress: 0.3 };
    }
    if (host.dirt >= 0.7) { // the lint stops the plug
      if (c.risk('bend', push / 0.8)) hurt.port(c);
      return { feel: 'blocked', progress: 0.5 };
    }
    if (push > 0.35) { dev.port.cable = true; c.event('cable_in'); }
    return { feel: dev.port.cable ? 'snug' : 'free', progress: clamp01(push / 0.35) };
  },
};

const button = {
  begin(c, { name }) {
    if (!c.plan.sheet.buttons.includes(name)) return no('nothing', 'There is no such button.');
    return { name, power: /^power/.test(name) }; // some sheets say 'power (slide switch)' or 'power/Bluetooth'
  },
  step(c, s, dt, input) {
    const { dev } = c, f = force(c, input.force), state = c.buttons()[s.name];
    const works = state === 'ok' ? f > 0.25 : state === 'sticky' ? f > 0.75 : state === 'flaky' ? f > 0.25 && c.roll() < 0.05 : false;
    const power = c.power(), can = power.board && (power.cable > 0 || power.battery > 0);
    if (s.power && f > 0.25 && dev.wetUntil > c.now && power.joined && c.risk('wet', 0.5 + f)) hurt.short(c);
    if (works && !s.down) {
      s.down = true;
      if (s.power && can) { dev.on = !dev.on; dev.played = 0; c.event(dev.on ? 'power_on' : 'power_off'); }
      else c.event('button', { name: s.name });
    }
    return { feel: s.down ? 'giving' : state === 'sticky' ? 'stuck' : null, progress: f };
  },
};

const rub = {
  begin: (c, { slot }) => (c.dev.slots[slot]?.unit ? { slot } : no('nothing', 'There is nothing there.')),
  step(c, s, dt, input) {
    const noisy = c.rattling();
    return { feel: null, progress: 0, rattleStops: num(input.force) > 0.2 && noisy.length === 1 && noisy[0] === s.slot };
  },
};

export const actions = { turn, pry, press, lift, place, latch, unplug, plugin, clean, probe, cable, button, rub };
