// One mouse button for every repair step. actionFor() says what holding the button on a thing does and with which tool, nextStep() says what
// a helpful friend would tell Joe to do now. Both only read the state. A thing is { slot } | { hole } | { joint } | { port: true } | { button: name }.
import { turnsOf } from './actions.js';
import { buttonsOf, canSwap, covers, heldBy, inPlace, isWhole, leaking, planFor, partName as longName, powerOf, rattling, slotsOfType, tethers, unitIn } from './device.js';
import { fits } from './mechanics.js';

// Short everyday names: the parts list has the exact ones
const NAMES = {
  baffle: 'inner frame', driver: 'speaker driver', board: 'main board', battery: 'battery', foam: 'foam', case: 'case', button_lead: 'button cable', hook: 'metal loop', mic: 'microphone', port_board: 'port board',
  gasket: 'rubber ring', antenna: 'antenna', foot: 'rubber foot', base: 'base', switch_cap: 'switch cap', divider: 'divider', button_strip: 'button strip', button_rubber: 'rubber buttons', port_cover: 'port cover',
  port_seal: 'port seal', strap: 'strap', radiator: 'bass plate', battery_cover: 'battery cover', cap: 'end cap', bottom: 'bottom', battery_bracket: 'battery bracket', top: 'top strip', port_ribbon: 'port ribbon',
  port_module: 'port module', frame: 'inner frame', loop: 'loop', plug_cap: 'screw cap', back: 'back plate', battery_foam: 'foam pad', screw_cap: 'screw cap', grille: 'front grille',
};
export const partName = (plan, slot) => NAMES[plan.parts[slot].type] ?? longName(plan, slot);

const HALF = 0.3; // a clip or glue point under this does not hold; the same number as a screw that counts as loose
const plural = (n, one) => (n === 1 ? `1 ${one}` : `${n} ${one}s`);
export const keyOf = (thing) => Object.entries(thing).map((p) => p.join(' ')).join();

/** The screw that belongs in this empty hole: its own, else one of the same kind that lies on the table. */
function screwFor(r, dev, hole) {
  const { group } = planFor(dev).holes[hole];
  return [`${dev.id}.${hole}`, ...Object.keys(r.screws)].find((id) => { const s = r.screws[id]; return s && s.from === dev.id && ['tray', 'mat', 'hand'].includes(s.where) && s.hole.replace(/_\d+$/, '') === group; }) ?? null;
}
const sticky = (u) => Object.values(u?.buttons ?? {}).includes('sticky');
const wetFor = (r, dev) => Math.ceil(dev.wetUntil - r.now);
const wet = (r, dev) => ({ why: `Still wet inside. Let it dry for ${plural(wetFor(r, dev), 'more minute')}` });

/**
 * flow: 'out' (taking apart) or 'in' (putting together) when the hand is already busy with this thing, else null.
 * -> { action, target, options, tool, bit, screw, flow, verb, name } or { why } or null
 */
export function actionFor(r, dev, thing, T, flow = null) {
  const plan = planFor(dev), way = (under) => { const [by] = covers(dev, under); return by && { why: `The ${partName(plan, by)} is in the way`, by }; };
  if (thing.hole) {
    const h = plan.holes[thing.hole], state = dev.holes[thing.hole], blocked = way(h.under), name = 'the screw';
    if (blocked) return blocked;
    if (state.snapped) return { why: 'A broken screw is stuck in here. It can stay' };
    if (!inPlace(dev, h.part)) return { why: `Put the ${partName(plan, h.part)} back first` };
    if (h.afterBond && dev.slots[h.part].points.some((p) => p > 0.05)) return { why: 'It is buried under a rubbery layer' };
    if (state.screw === null) {
      const screw = screwFor(r, dev, thing.hole);
      return screw ? { action: 'turn', target: { hole: thing.hole }, screw, tool: 'driver', bit: r.screws[screw].drive, flow: 'in', verb: 'Screw in', name } : { why: 'There is no screw for this hole' };
    }
    const screw = r.screws[state.screw], loose = state.strip < 0.5 && (state.turned >= turnsOf(screw, T) - 0.01 || (state.turned === 0 && state.tight < HALF)), to = flow ?? (loose ? 'in' : 'out');
    return { action: 'turn', target: { hole: thing.hole }, tool: 'driver', bit: screw.head >= 0.75 ? 'SL3' : screw.drive, flow: to, verb: to === 'in' ? 'Tighten' : 'Unscrew', name };
  }
  if (thing.joint) {
    const j = plan.joints[thing.joint], state = dev.joints[thing.joint], target = { joint: thing.joint }, ribbon = j.kind === 'ribbon';
    const name = ribbon ? 'the ribbon' : `the ${partName(plan, j.from)} plug`, tool = 'fingers', blocked = way(j.under);
    if (j.kind === 'contacts') {
      const bent = unitIn(r, dev, j.to)?.bent[thing.joint] ?? 0;
      return dev.slots[j.from].state !== 'attached' && (state.crust > HALF || bent > 0.2) ? { action: 'clean', target, tool: bent > 0.2 ? 'toothpick' : 'swab', verb: 'Clean', name: 'the contacts', flow: 'in' } : null;
    }
    if (blocked) return blocked;
    if (j.kind === 'solder') return { why: 'These wires are soldered on' };
    const from = unitIn(r, dev, j.from), to = unitIn(r, dev, j.to);
    if (!from || !to) return { why: 'The other end is not here' };
    if (from.wire !== 'ok') return { why: 'This wire is torn' };
    const seated = state.seat >= T.plug.holds, half = state.seat > 0 && !seated, open = state.latch === 'open';
    if (flow !== 'in' && (flow === 'out' ? state.seat > 0 : seated && !(ribbon && open))) return { ...(ribbon && !open ? { action: 'latch' } : { action: 'unplug', options: { grip: 'plug' } }), target, tool, flow: 'out', verb: 'Unplug', name };
    if (flow === 'out') return null;
    if (state.seat <= 0 && state.crust > HALF) return { action: 'clean', target, tool: 'swab', flow: 'in', verb: 'Clean', name };
    if (from.type === 'battery' && wetFor(r, dev) > 0) return wet(r, dev);
    if ((to.bent[thing.joint] ?? 0) > 0.5) return { why: 'A pin in this socket is bent' };
    const common = { target, tool, flow: 'in', verb: half ? 'Push in' : 'Plug in', name };
    if (state.seat >= 1) return ribbon && open ? { ...common, action: 'latch', verb: 'Lock' } : null;
    return ribbon && !open ? { ...common, action: 'latch' } : { ...common, action: 'plugin' };
  }
  if (thing.port) {
    const u = unitIn(r, dev, plan.port), name = 'the charging port', target = { port: true };
    if (!u || dev.slots[plan.port].state === 'removed') return null;
    if (dev.port.cable) return { do: 'uncable', verb: 'Pull out', name: 'the cable' };
    if (u.dirt >= 0.25) return { action: 'clean', target, tool: 'toothpick', flow: 'in', verb: 'Clean', name };
    if (u.crust > HALF) return { action: 'clean', target, tool: 'swab', flow: 'in', verb: 'Clean', name };
    return wetFor(r, dev) > 0 ? wet(r, dev) : { action: 'cable', target: {}, tool: 'cable', flow: 'in', verb: 'Plug in', name: 'the charging cable' };
  }
  if (thing.button) return wetFor(r, dev) > 0 ? wet(r, dev) : { action: 'button', target: { name: thing.button }, tool: 'fingers', flow: 'in', verb: 'Press', name: thing.button };

  const { slot } = thing, p = plan.parts[slot], s = dev.slots[slot];
  if (!p || s.unit === null || p.on === null) return null;
  const u = unitIn(r, dev, slot), name = `the ${partName(plan, slot)}`, kind = p.bond?.kind, blocked = way(p.under), target = { slot };
  if (blocked) return blocked;
  if (slot === plan.buttons.host && s.state !== 'attached' && sticky(u) && !covers(dev, plan.buttons.under).length) return { action: 'clean', target: { buttons: true }, tool: 'swab', flow: 'in', verb: 'Clean', name: 'the buttons' };
  if (kind === 'solder') return { why: 'It is soldered on. That needs hot air' };
  if (s.state !== 'attached') return { action: 'place', target, tool: 'fingers', flow: 'in', verb: 'Put back', name };
  if (u.grit > HALF) return { action: 'clean', target, tool: 'swab', flow: 'in', verb: 'Clean', name };
  if (flow !== 'out') { // clips and glue that should hold but do not
    const point = s.points.findIndex((x, i) => x < HALF && !s.broken[i]), glue = T.bonds[kind]?.refit === 'glue';
    if (point >= 0) return { action: 'press', target: { slot, point }, options: { glue }, tool: glue ? 'glue' : 'fingers', flow: 'in', verb: glue ? 'Glue down' : 'Press down', name };
    if (flow === 'in') return null;
  }
  const { screws } = heldBy(dev, slot);
  if (screws) return { why: `${plural(screws, 'screw')} still ${screws === 1 ? 'holds' : 'hold'} ${name}` };
  const point = kind === 'fit' ? -1 : s.points.findIndex((x) => x > 0.05);
  if (point >= 0) return { action: 'pry', target: { slot, point }, options: { tool: 'pry_tool' }, tool: 'pry', flow: 'out', verb: 'Pry off', name };
  return { action: 'lift', target, tool: 'fingers', flow: 'out', verb: 'Take out', name };
}

/** Is the action that runs now done? Then the same hold goes on with the next one (pry, then lift), or stops. */
export function isDone(r, dev, { action, target, flow, stuck = 0 }, f) {
  const hole = dev.holes[target.hole], s = dev.slots[target.slot], j = dev.joints[target.joint], u = unitIn(r, dev, planFor(dev).port);
  switch (action) {
    case 'turn': return !hole.screw || (flow === 'in' && hole.turned === 0 && (hole.tight >= 0.6 || (hole.tight > 0.15 && stuck > 0.5)));
    case 'pry': return s.points[target.point] <= 0.05;
    case 'press': return s.points[target.point] >= HALF;
    case 'lift': return s.state !== 'attached';
    case 'place': return s.state === 'attached';
    case 'latch': return (j.latch === 'open') === (flow === 'out' || j.seat < 1);
    case 'unplug': return j.seat <= 0;
    case 'plugin': return j.seat >= 1;
    case 'clean': return target.port ? u.dirt <= 0 && u.crust <= 0 || f.progress >= 1 : f.progress >= 1;
    case 'cable': return dev.port.cable;
    default: return false; // a button is held as long as he likes, and so is a probe
  }
}

/** 0 to 1 over the whole hold, for the ring around the mouse. */
export function progressOf(r, dev, { action, target, flow }, f, T) {
  const s = dev.slots[target.slot], n = s?.points.length;
  if (action === 'turn') { const h = dev.holes[target.hole], screw = r.screws[h.screw]; if (!screw) return 1; const out = h.turned / turnsOf(screw, T); return flow === 'out' ? out : 0.85 * (1 - out) + 0.15 * Math.min(1, h.tight / 0.6); }
  if (action === 'pry') return 0.85 * (1 - s.points.reduce((a, b) => a + b, 0) / n);
  if (action === 'lift') return n ? 0.85 + 0.15 * f.progress : f.progress;
  if (action === 'press') return s.points.filter((p) => p >= HALF).length / n;
  return f.progress ?? 0;
}

// ---- What to do next ----

const good = (u) => u && !u.dead && u.wire === 'ok' && u.coil === 'ok' && u.cone <= 0.3 && u.port === 'ok' && !u.torn && !u.pierced && u.swollen <= 0.2 && u.health >= 0.6
  && !Object.values(u.bent).some((b) => b > 0.5) && !Object.values(u.buttons).includes('dead');

/**
 * The next step for the speaker on the table: { say, and one of
 *   thing (hold the button on it; flow = in or out), wait, bench: id (that speaker goes on the table), swap: { device, slot }, job: true (the job card) }
 */
export function nextStep(r, T) {
  const bench = r.benchDevice && r.devices[r.benchDevice], all = Object.values(r.devices).filter((d) => d.done !== 'return' && !d.stored);
  if (!bench && !all.length) return { say: r.text ? 'A neighbour has texted. Press P to read it' : 'Nothing to fix right now. Wait for a text, or press P and buy something broken' };
  if (!bench) { const d = all.find((x) => x.role === 'customer') ?? all.find((x) => x.role === 'own' && !x.done); return d ? { bench: d.id, say: d.sheet.startsWith('phn_') ? (d.role === 'customer' ? 'Now the neighbour’s phone' : 'Now fix your own phone') : d.role === 'customer' ? 'Start with the neighbour’s speaker' : 'Now fix Joe’s own speaker' } : null; }
  if (bench.sheet.startsWith('phn_') && !bench.done) return phoneSteps(r, T, bench).next().value ?? null;
  // the donor is only opened for the part another speaker waits for
  const patient = bench.role === 'donor' ? all.find((d) => d.role !== 'donor' && !d.done && d.sheet === bench.sheet && needsPart(r, d)) ?? null : bench;
  // never a dead end: with nothing left to do here, the next speaker goes on the table
  if (!patient || bench.done) {
    const next = all.find((d) => d.role !== 'donor' && !d.done);
    return next ? { bench: next.id, say: 'Now the next job' } : { say: 'All jobs are done. Press Esc to stand up' };
  }
  return stepsFor(r, T, patient, bench).next().value ?? null;
}

/** The first slot whose part has to be replaced, or null. */
function needsPart(r, dev) {
  return Object.keys(dev.slots).find((slot) => dev.slots[slot].unit && !good(unitIn(r, dev, slot))) ?? null;
}

function* stepsFor(r, T, dev, bench) {
  const slot = needsPart(r, dev), at = bench.id === dev.id;
  if (slot) {
    const plan = planFor(dev), name = partName(plan, slot), mine = dev.slots[slot];
    const donor = Object.values(r.devices).find((d) => d.id !== dev.id && d.done !== 'return' && !d.stored && d.role === 'donor' && d.sheet === dev.sheet && good(unitIn(r, d, slot)) && fits(dev.sheet, plan.parts[slot].type, unitIn(r, d, slot).revision, dev.revision));
    if (!canSwap(plan, slot) || !donor) {
      yield { job: true, say: canSwap(plan, slot) ? `The ${name} is broken and there is no good spare. Open the job card to finish` : `The ${name} is broken and soldered in. Joe has no soldering iron yet. Open the job card and keep it` };
      return;
    }
    if (mine.state !== 'removed') { if (at) yield* take(r, T, dev, slot, `The ${name} is broken. `); else yield { bench: dev.id, say: 'Put the broken speaker back in front of you' }; return; }
    if (donor.slots[slot].state !== 'removed') { if (bench.id === donor.id) yield* take(r, T, donor, slot, `Get the good ${name}. `); else yield { bench: donor.id, say: `The spare ${name} is in the cracked speaker` }; return; }
    if (!at) { yield { bench: dev.id, say: 'Now go back to the broken speaker' }; return; }
    yield { swap: { device: donor.id, slot }, say: `Click the good ${name} to use it here` };
    return;
  }
  if (!at) { yield { bench: dev.id, say: 'Now go back to the other speaker' }; return; }
  yield* repairs(r, T, dev);
  yield* closing(r, T, dev);
  yield* testing(r, T, dev);
}

const reach = function* (r, T, dev, under, why) { for (const slot of under) yield* open(r, T, dev, slot, why); };

/** Off before anything else is touched in there: it cannot spark any more. */
function* batteryOff(r, dev) {
  const plan = planFor(dev);
  for (const slot of slotsOfType(plan, 'battery')) {
    const j = plan.joints[slot];
    if (j.kind === 'plug' && dev.joints[slot].seat > 0 && unitIn(r, dev, slot)?.wire === 'ok' && !covers(dev, j.under).length) yield { thing: { joint: slot }, flow: 'out', say: 'Unplug the battery first, so nothing can spark' };
  }
}

function* open(r, T, dev, slot, why = '') {
  const plan = planFor(dev), s = dev.slots[slot], name = partName(plan, slot);
  if (s.unit === null || s.state !== 'attached') return;
  yield* reach(r, T, dev, plan.parts[slot].under, why);
  yield* batteryOff(r, dev);
  const holes = Object.keys(plan.holes).filter((h) => plan.holes[h].part === slot && !plan.holes[h].inside && dev.holes[h].screw !== null);
  for (const hole of holes) {
    yield* reach(r, T, dev, plan.holes[hole].under, why);
    const { rust } = r.screws[dev.holes[hole].screw];
    yield { thing: { hole }, flow: 'out', say: rust > 0.3 && dev.holes[hole].turned < 0.25 ? 'Rusty screw: let go when red, then hold again' : `Unscrew the ${name} (${holes.length} left)` };
  }
  yield { thing: { slot }, flow: 'out', say: plan.parts[slot].bond && plan.parts[slot].bond.kind !== 'fit' ? `Pry off the ${name}` : `Take out the ${name}` };
}

/** Right out, off all its cables. */
function* take(r, T, dev, slot, why) {
  const plan = planFor(dev);
  yield* open(r, T, dev, slot, why);
  for (const joint of tethers(r, dev, slot)) {
    yield* reach(r, T, dev, plan.joints[joint].under, why);
    yield { thing: { joint }, flow: 'out', say: `${why}Unplug the ${partName(plan, plan.joints[joint].from)} ${plan.joints[joint].kind === 'ribbon' ? 'ribbon' : 'plug'}` };
  }
}

/** Everything that is wrong and needs no new part. */
function* repairs(r, T, dev) {
  const plan = planFor(dev), port = unitIn(r, dev, plan.port), u = (slot) => unitIn(r, dev, slot);
  if (port && !dev.port.cable && dev.slots[plan.port].state !== 'removed') {
    if (port.dirt >= 0.25) yield { thing: { port: true }, say: 'The charging port is full of lint. Pick it clean' };
    if (port.crust > HALF) yield { thing: { port: true }, say: 'There is crust in the charging port. Clean it with alcohol' };
  }
  for (const slot of Object.keys(plan.parts)) if (u(slot)?.grit > HALF) { yield* reach(r, T, dev, plan.parts[slot].under, ''); yield { thing: { slot }, say: `There is sand on the ${partName(plan, slot)}. Clean it off` }; }
  if (sticky(u(plan.buttons.host))) {
    const { host, under } = plan.buttons, why = 'A button is sticky inside. ';
    yield* reach(r, T, dev, under, why);
    yield* open(r, T, dev, host, why);
    yield { thing: { slot: host }, say: 'Clean the sticky buttons with alcohol' };
  }
  for (const [joint, j] of Object.entries(plan.joints)) {
    if (!(dev.joints[joint].crust > HALF) || j.kind === 'solder' || !u(j.from) || !u(j.to)) continue;
    yield* reach(r, T, dev, j.under, 'There is rust inside. ');
    if (dev.joints[joint].seat > 0) yield { thing: { joint }, flow: 'out', say: 'Green crust on this plug. Unplug it' };
    yield { thing: { joint }, say: 'Clean the crust off this plug with alcohol' };
  }
  for (const [joint, j] of Object.entries(plan.joints)) {
    if (j.kind === 'contacts') { if ((u(j.to)?.bent[joint] ?? 0) > 0.2) { yield* open(r, T, dev, j.from, 'A contact is pressed flat. '); yield { thing: { joint }, say: 'Bend the flat contact up with the toothpick' }; } continue; }
    const { seat, latch } = dev.joints[joint];
    if (j.kind === 'solder' || !(seat > 0) || (seat >= T.plug.holds && !(j.kind === 'ribbon' && latch === 'open'))) continue;
    yield* reach(r, T, dev, j.under, 'Something is loose inside. ');
    if (u(j.from).type === 'battery' && wetFor(r, dev) > 0) yield drying(r, dev);
    yield { thing: { joint }, flow: 'in', say: `The ${partName(plan, j.from)} plug is half out. Push it in` };
  }
  for (const [hole, h] of Object.entries(plan.holes)) {
    const s = dev.holes[hole];
    if (!s.screw || h.inside || s.turned > 0 || s.tight >= HALF || s.strip >= 0.5 || !inPlace(dev, h.part)) continue;
    yield* reach(r, T, dev, h.under, 'Something rattles inside. ');
    yield { thing: { hole }, flow: 'in', say: 'This screw is loose. Tighten it' };
  }
  for (const slot of new Set([...rattling(r, dev), ...leaking(r, dev)])) {
    const s = dev.slots[slot], name = partName(plan, slot);
    if (!s.unit || !inPlace(dev, slot)) continue;
    const loose = s.points.some((p, i) => p < HALF && !s.broken[i]);
    if (!loose && s.seat >= 0.8) continue;
    yield* reach(r, T, dev, plan.parts[slot].under, `The ${name} is loose. `);
    if (loose) yield { thing: { slot }, flow: 'in', say: T.bonds[plan.parts[slot].bond.kind].refit === 'glue' ? `The ${name} has come loose. Glue it down` : `The ${name} is loose. Press it down` };
    else yield* open(r, T, dev, slot, `The ${name} sits crooked. `);
  }
}
const PHONE_PARTS = {
  back_glass: ['The back glass is cracked. ', 'new back glass'], screen: ['The screen is broken. ', 'new screen'], battery: ['The battery is bad. ', 'new battery'],
  rear_camera: ['The camera lens is cracked. ', 'new camera'], loudspeaker: ['The speaker is blown. ', 'new speaker'], port: ['The charging port is broken. ', 'new charging port'],
  buttons_right: ['The side button is worn out. ', 'new button strip'],
};

/** A neighbour's phone: a new part for each bad one (out of its box, no donor needed), then the same as a speaker. */
function* phoneSteps(r, T, dev) {
  for (const [slot, [why, fresh]] of Object.entries(PHONE_PARTS)) {
    const u = unitIn(r, dev, slot);
    if (!u || (good(u) && !u.cracks && !dev.truth.some((f) => f.swap && f.at === slot))) continue;
    if (dev.slots[slot].state !== 'removed') yield* take(r, T, dev, slot, why);
    else yield { fresh: slot, name: `a ${fresh}`, say: `The old one is out. Now get a ${fresh}` };
  }
  yield* repairs(r, T, dev);
  yield* closing(r, T, dev);
  yield* testing(r, T, dev);
}

const drying = (r, dev) => ({ wait: true, say: `Let the alcohol dry: ${plural(wetFor(r, dev), 'more minute')}` });

/** Everything back, inside first. */
function* closing(r, T, dev) {
  const plan = planFor(dev), busy = new Set(), u = (slot) => unitIn(r, dev, slot);
  function* screwDown(hole) {
    const h = plan.holes[hole], s = dev.holes[hole];
    if (!inPlace(dev, h.part) || h.inside || s.snapped || h.under.some((x) => inPlace(dev, x))) return;
    if (!unscrewed(hole)) return;
    const left = Object.keys(plan.holes).filter((x) => plan.holes[x].part === h.part && !plan.holes[x].inside && unscrewed(x)).length;
    yield { thing: { hole }, flow: 'in', say: `Screw the ${partName(plan, h.part)} back on (${left} left)` };
  }
  function unscrewed(hole) {
    const s = dev.holes[hole];
    return !s.snapped && (s.screw === null ? !!screwFor(r, dev, hole) : s.turned > 0 || (s.tight < HALF && s.strip < 0.5));
  }
  function* plugIn(joint) {
    const j = plan.joints[joint], s = dev.joints[joint];
    if (['solder', 'contacts'].includes(j.kind) || !u(j.from) || !u(j.to) || u(j.from).wire !== 'ok' || (u(j.to).bent[joint] ?? 0) > 0.5 || (s.seat >= 1 && s.latch === 'shut') || (s.seat >= T.plug.holds && j.kind !== 'ribbon')) return;
    yield* reach(r, T, dev, j.under, 'A plug was forgotten. ');
    if (u(j.from).type === 'battery' && wetFor(r, dev) > 0) yield drying(r, dev);
    yield { thing: { joint }, flow: 'in', say: `Plug the ${partName(plan, j.from)} back in` };
  }
  function* close(slot) {
    if (busy.has(slot) || inPlace(dev, slot) || !u(slot)) return;
    busy.add(slot);
    for (const h of Object.values(plan.holes)) if (h.under.includes(slot) && h.part !== slot) yield* close(h.part); // its screws sit under this one
    for (const s of Object.keys(plan.parts)) if (plan.parts[s].under.includes(slot)) yield* close(s);
    for (const [joint, j] of Object.entries(plan.joints)) if (j.under.includes(slot)) yield* plugIn(joint);
    for (const hole of Object.keys(plan.holes)) if (plan.holes[hole].under.includes(slot)) yield* screwDown(hole);
    yield* reach(r, T, dev, plan.parts[slot].under, 'Something was put back too early. ');
    for (const [joint, j] of Object.entries(plan.joints)) if (j.onLid === slot) yield* plugIn(joint);
    yield { thing: { slot }, flow: 'in', say: `Drag the ${partName(plan, slot)} back into the box` };
  }
  // knocked loose and then covered: before anything else goes back, or the lid would come off and on in turns
  for (const [hole, h] of Object.entries(plan.holes)) if (!h.inside && inPlace(dev, h.part) && h.under.some((x) => inPlace(dev, x)) && unscrewed(hole)) { yield* reach(r, T, dev, h.under, 'A screw is loose underneath. '); yield* screwDown(hole); }
  for (const slot of Object.keys(plan.parts)) yield* close(slot);
  for (const joint of Object.keys(plan.joints)) yield* plugIn(joint);
  // screws of what is already in place go in last: a plug forgotten under it must not be screwed over and opened again in turns
  for (const slot of Object.keys(plan.parts)) if (inPlace(dev, slot)) for (const hole of Object.keys(plan.holes)) if (plan.holes[hole].part === slot) yield* screwDown(hole);
  for (const [hole, h] of Object.entries(plan.holes)) if (dev.holes[hole].screw === null && !dev.holes[hole].snapped && !h.inside && screwFor(r, dev, hole)) { yield* reach(r, T, dev, h.under, 'A screw was forgotten. '); yield* screwDown(hole); }
}

function* testing(r, T, dev) {
  const plan = planFor(dev);
  if (!isWhole(dev)) { yield { job: true, say: 'A part is missing. Open the job card to finish' }; return; }
  const asleep = slotsOfType(plan, 'battery').some((s) => unitIn(r, dev, s).asleep), now = powerOf(r, dev, T);
  const flat = !dev.on && now.board && now.joined > 0 && now.battery === 0; // a worn battery low on charge cannot start the speaker
  if (asleep || flat) {
    const why = asleep ? 'The battery is fast asleep' : 'The battery is too flat to switch on';
    yield dev.port.cable ? { wait: true, say: `${why}. Give it a moment on the cable` } : { thing: { port: true }, say: `${why}. Plug in the charging cable` };
    return;
  }
  if (dev.port.cable) yield { thing: { port: true }, say: 'Pull the charging cable out again' };
  const power = powerOf(r, dev, T), name = plan.sheet.buttons.find((b) => /^power/.test(b));
  if (!dev.on && power.board && power.battery > 0 && ['ok', 'sticky'].includes(buttonsOf(r, dev, T)[name])) {
    if (wetFor(r, dev) > 0) yield drying(r, dev);
    yield { thing: { button: name }, say: 'All closed up. Press the power button to test it' };
  }
  yield { job: true, say: dev.role === 'customer' ? 'It is ready! Open the job card and give it back' : 'It is ready! Open the job card and keep it' };
}

