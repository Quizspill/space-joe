// Makes one real speaker out of a sheet: version, wear, history and hidden faults, all as physical states of its parts.
import { rng } from '../materials/tex.js';
import { fits, planOf, sheets } from './mechanics.js';
import { canSwap, planFor, problems } from './device.js';

export const BITS = ['PH000', 'PH00', 'PH0', 'PH1', 'PH2', 'T5', 'T6', 'T8', 'SL1', 'SL2', 'SL3', 'TRI0', 'TRI1', 'P2']; // the starter set

/** The whole repair state of a new game, before any speaker is in it. */
export const newRepairState = (seed = 1) => ({
  v: 1, seed: seed >>> 0, rolls: 0, now: 0, benchDevice: null, static: 0, text: null, nextTextAt: 0, // text: a job offer waiting on Joe's phone
  devices: {}, units: {}, screws: {}, notes: {},
  tools: { bit: null, bits: Object.fromEntries(BITS.map((b) => [b, 1])), meter: { battery: 0.8, offset: 0.012 } },
});

export const newUnit = (type, sheet, revision, from) => ({
  type, sheet, revision, from, place: 'device', cracks: 0, grit: 0, wire: 'ok', bent: {}, crust: 0,
  health: 1, charge: 0.6, asleep: false, swollen: 0, heat: 0, pierced: false, // batteries
  coil: 'ok', cone: 0,                                                        // drivers
  port: 'ok', dirt: 0, dead: false, buttons: {},                              // boards, port boards, button strips
  torn: false,                                                                // seals
});
export const newScrew = (from, hole, drive, mm) => ({ from, hole, drive, mm, head: 0, rust: 0, where: 'hole', label: '' });
export const newNotes = () => ({ seen: [], readings: [], tests: [], diagnosis: [], text: '' });

/** A flawless speaker with every part and screw in place. Writes its parts and screws into r. */
export function buildDevice(r, id, sheetId, revision, colour) {
  const plan = planOf(sheetId, revision), slots = {}, holes = {}, joints = {};
  for (const [slot, p] of Object.entries(plan.parts)) {
    r.units[`${id}.${slot}`] = newUnit(p.type, sheetId, revision, id);
    const points = p.bond?.points ?? 0;
    slots[slot] = { unit: `${id}.${slot}`, state: 'attached', seat: 1, points: Array(points).fill(0.95), broken: Array(points).fill(false), stale: false, dryAt: 0 };
  }
  for (const [hole, h] of Object.entries(plan.holes)) {
    r.screws[`${id}.${hole}`] = newScrew(id, hole, h.drive, h.mm);
    holes[hole] = { screw: `${id}.${hole}`, turned: 0, tight: 0.7, strip: 0, snapped: false };
  }
  for (const joint of Object.keys(plan.joints)) joints[joint] = { seat: 1, crust: 0, latch: 'shut' };
  r.notes[id] = newNotes();
  return r.devices[id] = {
    id, role: 'own', sheet: sheetId, revision, colour,
    looks: { scratches: 0, dents: 0, dust: 0, stains: 0, yellowed: 0, sticker: false, seed: 0 },
    slots, holes, joints, port: { cable: false, side: 0 }, on: false, wetUntil: 0, played: 0, soak: 0,
    truth: [], complaint: '', missingAtStart: [], spotted: [], damage: [], minutes: 0, injury: null, done: null, stored: false, partCost: 0, // stored: put away, not on the table. partCost: what Joe paid for parts he fitted
  };
}

const JOINTS_THAT_SLIP = ['plug', 'ribbon', 'contacts'];

/**
 * Every way a fault type can be real on this speaker: [{ way, type, at, apply(r, dev, random) }].
 * way: 'kit' = the starting kit and patience are enough, 'donor' = needs a part from a second speaker, 'solder' = needs a soldering iron.
 */
export function faultOptions(dev, type) {
  const plan = planFor(dev), unit = (r, slot) => r.units[dev.slots[slot].unit];
  const slots = (t) => Object.keys(plan.parts).filter((s) => plan.parts[s].type === t);
  const swap = (slot) => (canSwap(plan, slot) ? 'donor' : 'solder');
  const option = (way, at, apply) => ({ way, type, at, apply });
  const between = (random, lo, hi) => lo + (hi - lo) * random();
  // nobody would notice these two: the microphone (calls are not in the game) and the ground lead of the port frame
  const joints = Object.entries(plan.joints).filter(([id]) => id !== 'mic' && id !== 'port_cover');
  switch (type) {
    // two cells side by side share the load and age together, so they go together
    case 'dead_battery': return [option(swap(slots('battery')[0]), slots('battery')[0], (r, d, random) => slots('battery').forEach((s) => Object.assign(unit(r, s), { health: between(random, 0.05, 0.28), charge: between(random, 0.1, 0.9) })))];
    case 'swollen_battery': return slots('battery').map((s) => option(swap(s), s, (r, d, random) => Object.assign(unit(r, s), { health: between(random, 0.05, 0.3), swollen: between(random, 0.5, 1) })));
    case 'port_dirt': return [option('kit', plan.port, (r, d, random) => { unit(r, plan.port).dirt = between(random, 0.5, 1); })];
    case 'bad_port': return [option(swap(plan.port), plan.port, (r, d, random) => { unit(r, plan.port).port = random() < 0.5 ? 'angle' : 'broken'; })];
    case 'loose_plug': return joints.filter(([, j]) => JOINTS_THAT_SLIP.includes(j.kind)).map(([id, j]) => option('kit', id, (r, d, random) => {
      if (j.kind === 'contacts') unit(r, j.to).bent[id] = between(random, 0.7, 0.95);
      else d.joints[id].seat = between(random, 0.1, 0.7);
    }));
    case 'torn_wire': return joints.filter(([, j]) => j.kind !== 'contacts' && j.from !== plan.root).map(([id, j]) => option(j.kind === 'solder' ? 'solder' : swap(j.from), j.from, (r) => { unit(r, j.from).wire = 'torn'; }));
    case 'blown_driver': return slots('driver').map((s) => option(swap(s), s, (r, d, random) => { unit(r, s).coil = random() < 0.6 ? 'open' : 'rubbing'; }));
    case 'rattle': return [
      ...plan.rattle.map((what) => {
        const group = /^screws:(.*)/.exec(what)?.[1];
        if (group) return option('kit', group, (r, d, random) => Object.keys(plan.holes).filter((h) => plan.holes[h].group === group).forEach((h, i) => { if (i % 2 === 0) d.holes[h].tight = between(random, 0, 0.2); }));
        return option('kit', what, (r, d) => { const s = d.slots[what]; s.points = s.points.map((p, i) => (i < s.points.length * 0.7 ? 0 : p)); s.stale = true; });
      }),
      option('kit', 'grille', (r, d, random) => { unit(r, 'grille').grit = between(random, 0.5, 1); }),
    ];
    case 'worn_buttons': {
      const { host } = plan.buttons, set = (value) => (r, d, random) => { const all = plan.sheet.buttons.filter((b) => !plan.buttons.onBoard.includes(b)); unit(r, host).buttons[all[Math.floor(random() * all.length)]] = value; };
      return [option('kit', host, set('sticky')), option(swap(host), host, set('dead'))];
    }
    case 'corrosion': return [option('kit', plan.port, (r, d, random) => {
      unit(r, plan.port).crust = between(random, 0.6, 1);
      const plugs = joints.filter(([, j]) => j.kind !== 'solder');
      d.joints[plugs[Math.floor(random() * plugs.length)][0]].crust = between(random, 0.6, 1);
      for (const h of Object.values(d.holes)) if (h.screw && random() < 0.4) r.screws[h.screw].rust = between(random, 0.3, 0.7);
    })];
    case 'dead_board': return [option(swap('board'), 'board', (r) => { unit(r, 'board').dead = true; })];
    case 'worn_seal': return plan.seal.slice(0, 1).flatMap((s) => (plan.parts[s].bond
      ? [option('kit', s, (r, d) => { d.slots[s].points = d.slots[s].points.map(() => 0.1); d.slots[s].stale = true; })]
      : [option('kit', s, (r, d, random) => { d.slots[s].seat = between(random, 0.3, 0.6); }), option(swap(s), s, (r) => { unit(r, s).torn = true; })]));
    default: throw new RangeError(`Unknown fault ${type}`);
  }
}

/** Picks one by weight. */
function pick(random, list, weight = () => 1) {
  let at = random() * list.reduce((n, x) => n + weight(x), 0);
  return list.find((x) => (at -= weight(x)) < 0) ?? list.at(-1);
}

/** Fault types of the sheet that can be real in one of the wanted ways, with the weight from the sheet. */
const choices = (dev, ways) => sheets[dev.sheet].faults
  .map((f) => ({ type: f.type, weight: f.weight, options: faultOptions(dev, f.type).filter((o) => ways.includes(o.way)) }))
  .filter((f) => f.options.length);

/** Never the same type twice, and never two faults on the same part: one would hide behind the other for good. */
function addFault(r, dev, random, ways) {
  const types = dev.truth.map((f) => f.type), taken = dev.truth.map((f) => f.at);
  const list = choices(dev, ways).filter((f) => !types.includes(f.type))
    .map((f) => ({ ...f, options: f.options.filter((o) => !taken.includes(o.at)) })).filter((f) => f.options.length);
  if (!list.length) return null;
  const { options } = pick(random, list, (f) => f.weight), o = pick(random, options);
  o.apply(r, dev, random);
  const fault = { type: o.type, at: o.at, way: o.way };
  dev.truth.push(fault);
  return fault;
}

/** Wear, dirt and traces of an earlier repair: no speaker looks or feels like the last one. */
function addHistory(r, dev, random, T) {
  const age = random();
  Object.assign(dev.looks, { scratches: age * random(), dents: age * random() ** 2, dust: random(), stains: random() ** 3, yellowed: age * random(), sticker: random() < 0.15, seed: Math.floor(random() * 1e6) });
  const plan = planFor(dev), opened = random() < T.jobs.openedBefore, groups = {};
  for (const [id, h] of Object.entries(dev.holes)) {
    const screw = r.screws[h.screw];
    h.tight = Math.min(h.tight, 0.5 + 0.35 * random()); // keeps the loose screws of a rattle fault loose
    screw.rust = h.tight < 0.3 ? 0 : Math.max(screw.rust, 0.15 * age * random()); // a screw that rattles is not rusted in
    screw.head = opened ? 0.45 * random() : 0.08 * random();
    (groups[plan.holes[id].group] ??= []).push(id);
  }
  for (const slot of Object.keys(plan.parts)) {
    const u = r.units[dev.slots[slot].unit];
    if (u.type === 'battery' && u.health === 1) Object.assign(u, { health: 0.92 - 0.2 * age, charge: 0.3 + 0.5 * random() });
    if (slot === plan.port && !u.dirt) u.dirt = 0.2 * random();
  }
  if (opened) { // whoever was in here before lost a screw, but never so many that it falls apart
    const big = Object.values(groups).filter((g) => g.length >= 4 && g.every((id) => dev.holes[id].tight >= 0.3));
    if (big.length && random() < 0.6) {
      const id = pick(random, pick(random, big));
      delete r.screws[dev.holes[id].screw];
      dev.holes[id].screw = null;
      dev.missingAtStart.push(id);
    }
  }
}

// What the neighbour writes about it. It describes what a person notices, never the cause.
const STORIES = {
  dead_battery: ['It only plays while it is plugged in.', 'It dies after a few minutes, even after a whole night on the charger.'],
  swollen_battery: ['It does not close properly any more and it will not play for long.', 'The back is bulging. Is that bad?'],
  port_dirt: ['The charging cable keeps falling out.', 'It will not charge any more. The cable does not go in properly.'],
  bad_port: ['It only charges if I hold the cable to one side.', 'No light when I plug it in.'],
  loose_plug: ['I dropped it and now it does not work properly.', 'It cuts out when I shake it.'],
  torn_wire: ['My cousin opened it once. It has never worked since.', 'It just went quiet one day.'],
  blown_driver: ['It sounds horrible, like tearing paper.', 'The light comes on, but I hear nothing.'],
  rattle: ['It buzzes as soon as there is some bass.', 'Something inside is rattling.'],
  worn_buttons: ['One of the buttons does not do anything unless I press really hard.', 'A button is stuck. I think someone spilled a drink on it.'],
  corrosion: ['It was out in the rain. Now it works one day and not the next.', 'It fell in the pool. I dried it, but it is acting up.'],
  dead_board: ['Completely dead. No light, nothing.', 'It stopped in the middle of a song and never came back.'],
  worn_seal: ['It makes a hissing noise on the low notes.', 'It whistles when I turn it up.'],
};

/** One speaker with a history and hidden faults. */
export function rollDevice(r, random, T, { id, role, sheet, revision, primary, second = [], secondChance = T.jobs.secondFault }) {
  const colour = pick(random, sheets[sheet].variants.filter((v) => v.kind === 'colour')).id;
  const dev = buildDevice(r, id, sheet, revision, colour);
  dev.role = role;
  dev.looks.scratches = random();
  const first = addFault(r, dev, random, primary);
  if (second.length && random() < secondChance) addFault(r, dev, random, second);
  addHistory(r, dev, random, T);
  const lie = random() < T.jobs.wrongStory;
  const type = lie ? pick(random, sheets[sheet].faults.filter((f) => f.type !== first.type)).type : first.type;
  dev.complaint = pick(random, STORIES[type]);
  return dev;
}

const revisionOf = (random, sheet) => {
  const list = sheets[sheet].variants.filter((v) => v.kind === 'revision').map((v) => v.id), { oneOf } = planOf(sheet);
  return oneOf ? pick(random, oneOf) : list.length && random() < 0.35 ? pick(random, list) : null;
};

// The researcher's advice: these three are the best first repairs. The Wedge 3 is not one: its battery is soldered in.
const EASY = { spk_square_loop: 3, spk_nibble2: 3, spk_loudbar_pint: 2 };
const FIRST = Object.keys(sheets).filter((id) => id.startsWith('spk_') && id !== 'spk_wedge3');

/** A neighbour's speaker: only faults that need no spare part, so it can always be finished. */
export function neighbourSpeaker(r, random, T, only = FIRST) {
  const listed = FIRST.filter((id) => only.includes(id)), models = listed.length ? listed : FIRST;
  const sheet = pick(random, models, (id) => EASY[id] ?? 1);
  return rollDevice(r, random, T, { id: 'neighbour', role: 'customer', sheet, revision: revisionOf(random, sheet), primary: ['kit'], second: ['kit'] });
}

/**
 * The three speakers a new game starts with (src/CONTRACT-STAGE3.md, item 4):
 *   neighbour  a paid job. Only faults that need no spare part, so it can always be finished
 *   own        Joe's old speaker, another model. Its fault needs a part from the donor. Sometimes a second one has to wait for a soldering iron
 *   donor      the same model as Joe's, cracked, with a good copy of the part that is needed
 */
export function startingJobs(r, T, only = FIRST) {
  const listed = FIRST.filter((id) => only.includes(id)), models = listed.length ? listed : FIRST; // a new game always starts
  const random = rng(r.seed ^ 0x5bd1e995), weight = (id) => EASY[id] ?? 1;
  const jobSheet = pick(random, models, weight);
  rollDevice(r, random, T, { id: 'neighbour', role: 'customer', sheet: jobSheet, revision: revisionOf(random, jobSheet), primary: ['kit'], second: ['kit'] });

  const ownSheet = pick(random, models.length > 1 ? models.filter((id) => id !== jobSheet) : models, weight), revision = revisionOf(random, ownSheet);
  const own = rollDevice(r, random, T, { id: 'own', role: 'own', sheet: ownSheet, revision, primary: ['donor'], second: ['kit'] });
  const colours = sheets[ownSheet].variants.filter((v) => v.kind === 'colour' && v.id !== r.devices.neighbour.colour);
  if (ownSheet === jobSheet && own.colour === r.devices.neighbour.colour && colours.length) own.colour = pick(random, colours).id; // so the two can be told apart
  if (random() < T.jobs.needsSolder) addFault(r, own, random, ['solder']);

  const [need] = own.truth, needed = planFor(own).parts[need.at].type;
  let donorRevision = revisionOf(random, ownSheet);
  if (!fits(ownSheet, needed, revision, donorRevision)) donorRevision = revision;
  const donor = rollDevice(r, random, T, { id: 'donor', role: 'donor', sheet: ownSheet, revision: donorRevision, primary: ['kit'] });
  const plan = planFor(donor);
  const shell = pick(random, Object.keys(plan.parts).filter((s) => ['grille', 'case', 'back', 'base', 'baffle', 'frame', 'top'].includes(plan.parts[s].type) && plan.parts[s].type !== needed));
  r.units[donor.slots[shell].unit].cracks = 1 + Math.floor(random() * 3);
  // the part that is needed is a good one, whatever else is wrong with the donor
  for (const s of Object.keys(plan.parts).filter((x) => plan.parts[x].type === needed)) {
    const u = r.units[donor.slots[s].unit];
    Object.assign(u, { crust: 0, bent: {}, buttons: {}, dirt: Math.min(u.dirt, 0.2) });
    if (needed === 'battery') Object.assign(u, { health: 0.75 + 0.2 * random(), charge: 0.35 + 0.35 * random() });
  }
  // one cell left lying for long: its safety circuit is off, so the meter shows 0 V. Charging it once wakes it up
  if (needed === 'battery' && random() < T.jobs.sleepingBattery) Object.assign(r.units[donor.slots[need.at]?.unit ?? donor.slots.battery.unit], { asleep: true, charge: 0 });
  const wrong = problems(r, donor, T).map((p) => p.type);
  donor.truth = donor.truth.filter((f) => wrong.includes(f.type));
  return ['neighbour', 'own', 'donor'];
}
