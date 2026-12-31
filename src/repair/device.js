// Questions about a speaker on the bench: what holds what, what can be reached, how it behaves and what is wrong with it.
// `r` is game.state.repair everywhere. Nothing in here changes it.
import { planOf } from './mechanics.js';

export const planFor = (dev) => planOf(dev.sheet, dev.revision);
export const unitIn = (r, dev, slot) => r.units[dev.slots[slot]?.unit] ?? null;
export const inPlace = (dev, slot) => dev.slots[slot].unit !== null && dev.slots[slot].state === 'attached';
const present = (dev, slot) => dev.slots[slot].unit !== null && dev.slots[slot].state !== 'removed';
export const slotsOfType = (plan, type) => Object.keys(plan.parts).filter((s) => plan.parts[s].type === type);
/** The type of a unit's slot, or a slot name, spelled for a sentence. */
export const partName = (plan, slot) => {
  const p = plan.parts[slot], sheetPart = plan.sheet.parts.find((x) => x.id === p.type);
  return sheetPart.name.replace(/ \(.*\)$/, '').replace(/^[A-Z](?=[a-z ])/, (c) => c.toLowerCase());
};

/** The covers that are still in the way. */
export const covers = (dev, under) => under.filter((slot) => inPlace(dev, slot));

/** The part and everything still fixed to it: it all moves together. */
export function group(dev, slot) {
  const { parts } = planFor(dev), set = new Set([slot]);
  for (let size = 0; size !== set.size;) {
    size = set.size;
    for (const [s, p] of Object.entries(parts)) if (set.has(p.on) && inPlace(dev, s)) set.add(s);
  }
  return set;
}

/** How many screws still hold the part down, and how many clips or glue points. */
export function heldBy(dev, slot) {
  const plan = planFor(dev);
  return {
    screws: Object.keys(plan.holes).filter((h) => plan.holes[h].part === slot && !plan.holes[h].inside && dev.holes[h].screw !== null).length,
    points: dev.slots[slot].points.filter((p) => p > 0.05).length,
  };
}

export const wireWhole = (r, dev, joint) => unitIn(r, dev, planFor(dev).joints[joint].from)?.wire === 'ok';

/** Cables that still tie the part to the rest of the speaker. */
export function tethers(r, dev, slot) {
  const plan = planFor(dev), set = group(dev, slot);
  return Object.entries(plan.joints)
    .filter(([id, j]) => j.kind !== 'contacts' && dev.joints[id].seat > 0 && set.has(j.from) !== set.has(j.to) && wireWhole(r, dev, id))
    .map(([id]) => id);
}

/** How well a joint conducts: 0 = not at all, 0.5 = on and off, 1 = good. */
export function contact(r, dev, joint, T) {
  const j = planFor(dev).joints[joint], state = dev.joints[joint], from = unitIn(r, dev, j.from), to = unitIn(r, dev, j.to);
  const ready = j.kind === 'contacts' ? inPlace : present;
  if (!from || !to || !ready(dev, j.from) || !ready(dev, j.to) || from.wire !== 'ok') return 0;
  const bent = to.bent[joint] ?? 0, seat = j.kind === 'contacts' ? 1 - bent : state.seat;
  if (bent > 0.8 || (j.kind !== 'contacts' && bent > 0.5) || seat < T.plug.touches) return 0;
  return seat < T.plug.holds || state.crust > 0.5 || (j.kind === 'ribbon' && state.latch === 'open') ? 0.5 : 1;
}

const worst = (r, dev, joints, T) => Math.min(1, ...joints.map((id) => contact(r, dev, id, T)));
/** The joints a part's signal goes through on its way to the main board. */
function wayToBoard(plan, slot) {
  if (slot === 'board') return [];
  const ids = Object.keys(plan.joints), touches = (id, s) => plan.joints[id].from === s || plan.joints[id].to === s;
  const direct = ids.filter((id) => touches(id, slot) && touches(id, 'board'));
  const mine = ids.filter((id) => touches(id, slot) && !direct.includes(id) && plan.joints[id].from !== slot); // through one cable part, like a loose ribbon
  return direct.concat(mine.flatMap((id) => { const mid = plan.joints[id].from; return [id, ...ids.filter((x) => x !== id && touches(x, mid) && touches(x, 'board'))]; }));
}

/** Volts of a battery unit at rest, and what is left of them while it has to work. */
export function batteryVolts(unit, plan, T) {
  const cells = plan.sheet.battery.volts / 3.7, p = T.power;
  if (unit.asleep || unit.pierced) return { rest: 0, load: 0, cells };
  const rest = p.cellEmpty + (p.cellFull - p.cellEmpty) * unit.charge;
  return { rest: rest * cells, load: Math.max(0, rest - p.sag * (1 - unit.health)) * cells, cells };
}

/** Where power can come from right now. cable and battery are 0, 0.5 (on and off) or 1. */
export function powerOf(r, dev, T) {
  const plan = planFor(dev), host = unitIn(r, dev, plan.port), board = unitIn(r, dev, 'board');
  let cable = 0;
  if (dev.port.cable && host && present(dev, plan.port)) {
    const held = Math.abs(dev.port.side) > 0.4;
    cable = host.port === 'broken' || host.dirt >= 0.7 ? 0 : (host.port === 'angle' || host.dirt >= 0.4) && !held ? 0 : host.crust > 0.5 ? 0.5 : 1;
    cable = Math.min(cable, worst(r, dev, wayToBoard(plan, plan.port), T));
  }
  let battery = 0, joined = 0;
  for (const slot of slotsOfType(plan, 'battery')) {
    const unit = unitIn(r, dev, slot), c = unit ? contact(r, dev, slot, T) : 0;
    if (!c) continue;
    joined = Math.max(joined, c);
    const v = batteryVolts(unit, plan, T);
    if (unit.charge > 0.02 && v.load / v.cells > T.power.cutOff) battery = Math.max(battery, c);
  }
  return { cable, battery, joined, board: Boolean(board && present(dev, 'board') && !board.dead) };
}

/** True while bare metal in there can spark. */
export function isLive(r, dev, T) {
  const plan = planFor(dev);
  return dev.port.cable || slotsOfType(plan, 'battery').some((slot) => {
    const u = unitIn(r, dev, slot);
    return u && !u.pierced && !u.asleep && u.charge > 0.02 && dev.joints[slot].seat > 0 && wireWhole(r, dev, slot) && present(dev, slot);
  });
}

const grips = (r, dev, hole) => { const h = dev.holes[hole]; return h.screw !== null && h.tight >= 0.3 && h.turned === 0 && h.strip < 0.5; };

/** Parts that buzz along with the bass: [slots]. */
export function rattling(r, dev) {
  const plan = planFor(dev), out = [];
  for (const g of new Set(Object.values(plan.holes).filter((h) => !h.inside).map((h) => h.group))) {
    const all = Object.keys(plan.holes).filter((h) => plan.holes[h].group === g && inPlace(dev, plan.holes[h].part));
    if (all.length && all.filter((h) => grips(r, dev, h)).length / all.length < 0.75) out.push(plan.holes[all[0]].part);
  }
  for (const [slot, p] of Object.entries(plan.parts)) {
    if (!inPlace(dev, slot)) continue;
    const s = dev.slots[slot], unit = unitIn(r, dev, slot);
    const mean = s.points.length ? s.points.reduce((a, b) => a + b, 0) / s.points.length : 1;
    const matters = p.bond && (['clips', 'rubber'].includes(p.bond.kind) || plan.rattle.includes(p.type) || ['grille', 'foot', 'base'].includes(p.type));
    if ((matters && mean < 0.5) || unit.grit > 0.3) out.push(slot);
  }
  return [...new Set(out)];
}

/** Seals that let air (and water) through. */
export const leaking = (r, dev) => planFor(dev).seal.filter((slot) => {
  const s = dev.slots[slot], unit = unitIn(r, dev, slot);
  return !unit || !inPlace(dev, slot) || unit.torn || s.seat < 0.8 || (s.points.length > 0 && Math.min(...s.points) < 0.3);
});

/** Is it closed up, with every part back in its place? */
export const isWhole = (dev) => Object.keys(dev.slots).every((slot) => inPlace(dev, slot));

/** { name: 'ok' | 'sticky' (needs a hard press) | 'flaky' (works on and off) | 'dead' } */
export function buttonsOf(r, dev, T) {
  const plan = planFor(dev), { host } = plan.buttons, unit = unitIn(r, dev, host);
  const joined = unit && present(dev, host) ? worst(r, dev, wayToBoard(plan, host), T) : 0;
  return Object.fromEntries(plan.sheet.buttons.map((name) => [name, plan.buttons.onBoard.includes(name) ? (dev.slots.board.unit && present(dev, 'board') ? 'ok' : 'dead') : !joined ? 'dead' : unit.buttons[name] ?? (joined < 1 ? 'flaky' : 'ok')]));
}

/** On one model the lights hang on a cable of their own. */
const lightJoined = (r, dev, T) => !planFor(dev).joints.body_lead || contact(r, dev, 'body_lead', T) === 1;

/** What anyone can see, hear and smell. */
export function behaviour(r, dev, T) {
  const plan = planFor(dev), power = powerOf(r, dev, T), on = dev.on && power.board && (power.cable > 0 || power.battery > 0);
  const batteries = slotsOfType(plan, 'battery').map((s) => unitIn(r, dev, s)).filter(Boolean);
  const charge = Math.max(0, ...batteries.map((b) => b.charge));
  const ledDead = !lightJoined(r, dev, T);
  let light = 'off';
  if (power.board && !ledDead) {
    if (power.cable === 0.5) light = 'charging_flicker';
    else if (power.cable) light = power.joined && charge > 0.98 ? 'full' : 'charging';
    else if (on) light = charge < 0.15 ? 'low' : 'on';
  }
  let sound = 'none';
  if (on) {
    const each = slotsOfType(plan, 'driver').map((slot) => {
      const u = unitIn(r, dev, slot), c = u ? contact(r, dev, slot, T) : 0;
      return !c || u.coil === 'open' ? 'none' : u.coil === 'rubbing' || u.cone > 0.3 ? 'scratchy' : c < 1 ? 'crackle' : 'clean';
    });
    const has = (s) => each.includes(s);
    if (has('scratchy')) sound = 'scratchy';
    else if (has('crackle') || (plan.joints.antenna && contact(r, dev, 'antenna', T) < 1 && !has('none'))) sound = 'crackle';
    else if (each.every((s) => s === 'none')) sound = 'none';
    else if (has('none')) sound = 'quiet';
    else if (rattling(r, dev).length) sound = 'rattle';
    else if (isWhole(dev) && leaking(r, dev).length) sound = 'hiss';
    else sound = 'clean';
  }
  const smell = batteries.some((b) => b.pierced) ? 'burnt' : batteries.some((b) => b.swollen > 0.6) ? 'sweet' : null;
  return { on, light, sound, charging: power.cable > 0 && power.board && power.joined > 0, smell, buttons: buttonsOf(r, dev, T) };
}

/** Everything that is really wrong, as [{ type, at }]. `type` is a key of faultTypes, or one of the last three below. Never show this list. */
export function problems(r, dev, T) {
  const plan = planFor(dev), out = [], add = (type, at) => out.push({ type, at });
  for (const slot of Object.keys(plan.parts)) {
    const u = unitIn(r, dev, slot), type = plan.parts[slot].type;
    if (!u || dev.slots[slot].state === 'removed') { add('missing_part', slot); continue; }
    if (type === 'battery') { if (u.swollen > 0.2) add('swollen_battery', slot); else if (u.health < T.power.goodHealth || u.pierced) add('dead_battery', slot); }
    if (type === 'driver' && (u.coil !== 'ok' || u.cone > 0.3)) add('blown_driver', slot);
    if (slot === plan.port) {
      if (u.dirt >= 0.4) add('port_dirt', slot);
      if (u.port !== 'ok') add('bad_port', slot);
      if (u.crust > 0.3) add('corrosion', slot);
    }
    if (u.dead) add('dead_board', slot);
    if (slot === plan.buttons.host && Object.values(u.buttons).some((b) => b !== 'ok')) add('worn_buttons', slot);
    if (u.wire !== 'ok') add('torn_wire', slot);
  }
  for (const [id, j] of Object.entries(plan.joints)) {
    if (!present(dev, j.from) || !present(dev, j.to) || !wireWhole(r, dev, id)) continue;
    const bent = unitIn(r, dev, j.to)?.bent[id] ?? 0;
    if (dev.joints[id].crust > 0.3) add('corrosion', id);
    if (j.kind === 'contacts' ? bent > 0.2 : dev.joints[id].seat < T.plug.holds || (j.kind === 'ribbon' && dev.joints[id].latch === 'open')) add('loose_plug', id);
    else if (bent > 0.5) add('bent_pins', id);
  }
  for (const slot of rattling(r, dev)) add('rattle', slot);
  for (const slot of leaking(r, dev)) if (present(dev, slot) || !dev.slots[slot].unit) add('worn_seal', slot);
  if (dev.wetUntil > r.now) add('still_wet', dev.id);
  return out;
}

/** Does every function work, the way a customer would check it: battery, charging, sound, every button? */
export function works(r, dev, T) {
  const whole = isWhole(dev), test = { ...dev, port: { cable: true, side: 0 } }, power = powerOf(r, test, T), plan = planFor(dev);
  const batteryRuns = slotsOfType(plan, 'battery').every((s) => { const u = unitIn(r, dev, s); return u && contact(r, dev, s, T) === 1 && u.health >= T.power.goodHealth && !u.asleep && u.swollen <= 0.2; });
  const sound = plan.sheet.id.startsWith('phn_') ? 'clean' : behaviour(r, { ...test, on: true }, T).sound; // shortcut: a phone's speakers are not judged until it has sound faults
  return whole && !dev.truth.some((f) => f.swap) && power.board && power.cable === 1 && batteryRuns && sound === 'clean' && lightJoined(r, dev, T) && Object.values(buttonsOf(r, dev, T)).every((b) => b === 'ok');
}

/** Can the part be swapped without a soldering iron? */
export function canSwap(plan, slot) {
  const mine = new Set([slot]);
  for (let size = 0; size !== mine.size;) { size = mine.size; for (const [s, p] of Object.entries(plan.parts)) if (mine.has(p.on)) mine.add(s); }
  return !Object.values(plan.joints).some((j) => j.kind === 'solder' && mine.has(j.from) !== mine.has(j.to));
}

/** What can be seen from here, with nothing lifted that is not lifted: [{ id, where, say }]. Only looking finds a hidden fault. */
export function look(r, dev, T) {
  const plan = planFor(dev), out = [], add = (id, where, say) => out.push({ id: `${id}:${where}`, where, say });
  const seen = (slot) => dev.slots[slot].unit !== null && (dev.slots[slot].state !== 'attached' || !covers(dev, plan.parts[slot].under).length);
  for (const slot of Object.keys(plan.parts)) {
    const u = unitIn(r, dev, slot), name = partName(plan, slot);
    if (slot === plan.port && u && dev.slots[slot].state !== 'removed') { // the port is open to the outside
      if (u.dirt >= 0.25) add('dirt', 'port', 'There is lint packed into the charge port.');
      if (u.crust > 0.3) add('crust', 'port', 'There is a green and white crust in the charge port.');
      if (u.port !== 'ok') add('port_moves', 'port', 'The charge port sits crooked and moves a little.');
    }
    if (u?.swollen > 0.2 && !seen(slot)) add('bulge', slot, 'The case bulges. Something inside is pushing it open.');
    if (!u || !seen(slot)) continue;
    const s = dev.slots[slot];
    if (u.cracks) add('crack', slot, `There is a crack in the ${name}.`);
    if (u.swollen > 0.2) add('swollen', slot, 'The battery is puffed up like a small pillow.');
    if (u.pierced) add('burnt', slot, 'The battery is burnt and leaking.');
    if (u.wire !== 'ok') add('torn', slot, `A wire on the ${name} is torn.`);
    if (u.torn) add('torn_seal', slot, `The ${name} is torn.`);
    if (u.cone > 0.3) add('cone', slot, 'There is a hole in the cone of the driver.');
    if (u.grit > 0.3) add('grit', slot, `There is sand on the ${name}.`);
    if (s.state === 'attached' && s.points.length && s.points.some((p) => p < 0.3)) add('gap', slot, `The ${name} does not sit flush everywhere.`);
    if (s.state === 'attached' && s.seat < 0.8) add('crooked', slot, `The ${name} is pinched and does not lie flat.`);
  }
  for (const [id, h] of Object.entries(plan.holes)) {
    if (covers(dev, h.under).length || dev.slots[h.part].state !== 'attached' || (h.afterBond && dev.slots[h.part].points.some((p) => p > 0.05))) continue;
    const hole = dev.holes[id], screw = r.screws[hole.screw];
    if (hole.snapped) add('snapped', id, 'A broken screw is stuck in its hole.');
    else if (!screw) add('no_screw', id, 'A screw is missing here.');
    else if (screw.head >= 1) add('stripped', id, 'The head of this screw is stripped round.');
    else if (screw.head > 0.2) add('worn_head', id, 'This screw head is chewed up. Someone has been in here before.');
    if (screw && screw.rust > 0.3) add('rust', id, 'This screw is rusty.');
    if (screw && hole.turned === 0 && hole.tight < 0.3) add('loose_screw', id, 'This screw is loose.');
    if (hole.strip > 0.5) add('strip', id, 'The thread in this hole is worn out.');
  }
  for (const [id, j] of Object.entries(plan.joints)) {
    if (covers(dev, j.under).length || !present(dev, j.from) || !present(dev, j.to)) continue;
    const s = dev.joints[id];
    if (s.crust > 0.3) add('crust', id, 'There is a green and white crust on this plug.');
    if (j.kind !== 'contacts' && s.seat > 0 && s.seat < T.plug.holds) add('half_out', id, 'This plug is not pushed all the way in.');
    if ((unitIn(r, dev, j.to)?.bent[id] ?? 0) > 0.2) add('bent', id, j.kind === 'contacts' ? 'A spring contact is pressed flat.' : 'A pin in this socket is bent.');
  }
  if (plan.buttons.host in dev.slots && !covers(dev, plan.buttons.under).length
    && Object.values(unitIn(r, dev, plan.buttons.host)?.buttons ?? {}).includes('sticky')) add('sticky', 'buttons', 'There is sticky dirt around the button switches.');
  return out.map((x) => ({ ...x, spotted: dev.spotted.includes(x.id) }));
}
