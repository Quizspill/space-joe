// node src/repair/jobs.test.mjs    Whole repairs of the starting jobs by a good hand and a clumsy one, and saving halfway
// Other games: node src/repair/jobs.test.mjs FROM TO    (several ranges can run side by side)
import assert from 'node:assert/strict';
import { repairTuning as T } from './tuning.js';
import { bitFit } from './actions.js';
import { covers, isLive } from './device.js';
import { BITS } from './instance.js';
import { checkRepairState } from './save.js';
import { DT, setup } from './robot.mjs';

const FROM = Number(process.argv[2]) || 0, TO = Number(process.argv[3]) || 50, MISTAKES_TO = FROM + Math.ceil((TO - FROM) / 3);
const copy = (x) => JSON.parse(JSON.stringify(x));
const job = (seed, id) => { const s = setup(seed), r = () => s.game.state.repair; s.robot.bench(id); return { ...s, r, dev: () => r().devices[id], unit: (slot) => r().units[r().devices[id].slots[slot].unit] }; };
const dryOut = (t) => { for (let i = 0; i < 2; i++) { t.robot.sleep(); t.robot.frame(null); } }; // glue and washed boards need a night

// ---- A good hand repairs every starting job, with a save and a load in the middle of the work ----
let done = 0, waiting = 0;
for (let seed = FROM; seed < TO; seed++) for (const id of ['neighbour', 'own']) {
  const t = job(seed, id), { game, repair, robot } = t, name = `game ${seed} ${id} ${t.dev().sheet}`;
  const faults = t.dev().truth, needsSolder = faults.some((f) => f.way === 'solder');
  for (const f of faults) if (f.way !== 'solder') robot.fix(f, 'donor');

  for (const place of repair.placesToInspect(id)) repair.inspect(id, place, { facing: 1, light: 1, mm: 100 });
  const saved = checkRepairState(copy(t.r()));
  assert.deepEqual(saved, t.r(), `${name}: a save changes nothing`);
  game.state.repair = saved;
  repair.release();

  repair.notes.setDiagnosis(id, faults.map((f) => f.type));
  if (needsSolder) { // found, but it has to wait: that is a good end of the job too
    const { advice } = repair.notes, wait = faults.find((f) => f.way === 'solder').type;
    assert.ok(advice(id).some((a) => a.type === wait && (!a.canFixNow || /part from another speaker/.test(a.say))), name);
    assert.ok(repair.finish(id, 'keep').record.diagnosisRight, name);
    assert.equal(repair.toBench(id).ok, true, 'it can be picked up again later');
    waiting++;
    continue;
  }
  robot.closeUp();
  dryOut(t);
  robot.wake();
  assert.deepEqual(repair.finishWarnings(id), [], name);
  const before = game.state.money, result = repair.finish(id, id === 'neighbour' ? 'return' : 'keep');
  assert.ok(result.ok, `${name}: ${result.say}`);
  const { record } = result;
  assert.ok(record.works && record.diagnosisRight && !record.comesBack, `${name}: ${record.problemsLeft}`);
  assert.deepEqual([record.damage, record.problemsLeft, record.screwsLeftOver, record.injury], [[], [], 0, null], name);
  assert.equal(record.paid, id === 'neighbour' ? T.jobs.pay : 0);
  assert.equal(game.state.money, before + record.paid);
  assert.deepEqual(game.state.hooks.electronics_skill.repair_history.at(-1), record);
  assert.deepEqual(checkRepairState(copy(t.r())), t.r());
  done++;
}
assert.ok(waiting > 0 || FROM > 0); // rare, so another range may have none

// ---- A clumsy hand: does the job, but makes one mistake on the way. Each is warned, noted, and costs what it should ----
const holesOf = (t) => Object.entries(t.repair.plan(t.dev().id).holes).filter(([hole, h]) => t.dev().holes[hole].screw && !h.inside && !h.afterBond && t.dev().slots[h.part].state === 'attached');
const jointsOf = (t) => Object.entries(t.repair.plan(t.dev().id).joints).filter(([id, j]) => j.kind === 'plug' && t.dev().joints[id].seat > 0 && t.unit(j.from)?.wire === 'ok');
const clear = (t, under) => under.forEach(t.robot.open);
const until = (t, type) => (f) => f.events.some((e) => e.type === type);
const mistakes = {
  head_stripped(t) {
    for (const [hole, h] of holesOf(t)) {
      const { drive, head } = t.r().screws[t.dev().holes[hole].screw], bit = BITS.find((b) => bitFit(b, drive, head, T) > 0 && bitFit(b, drive, head, T) < 0.5);
      if (!bit || h.live) continue;
      clear(t, h.under);
      t.repair.takeBit(bit);
      return ['turn', { hole }, {}, { turn: 0.12, press: 0.55, tilt: 0 }];
    }
  },
  screw_snapped(t) {
    const [hole, h] = holesOf(t)[0] ?? [];
    if (!hole) return;
    clear(t, h.under);
    const screw = t.r().screws[t.dev().holes[hole].screw];
    Object.assign(screw, { rust: 0.8, head: 0 }); // a badly rusted one, as in an old speaker
    t.repair.takeBit(screw.drive);
    return ['turn', { hole }, {}, { turn: 0.1, press: 0.6, tilt: 0 }];
  },
  overtightened(t) {
    const [hole, h] = holesOf(t).find(([x]) => t.dev().holes[x].strip < 0.5) ?? [];
    if (!hole) return;
    clear(t, h.under);
    const screw = t.r().screws[t.dev().holes[hole].screw];
    Object.assign(screw, { rust: 0, head: 0 });
    t.repair.takeBit(screw.drive);
    return ['turn', { hole }, {}, { turn: -0.12, press: 0.55, tilt: 0 }];
  },
  part_cracked(t) {
    for (const [slot, p] of Object.entries(t.repair.plan(t.dev().id).parts)) {
      if (!p.bond || t.unit(slot)?.type === 'battery' || t.dev().slots[slot].state !== 'attached') continue;
      const point = t.dev().slots[slot].points.findIndex((x) => x > 0.5);
      if (point < 0) continue;
      clear(t, p.under);
      return ['pry', { slot, point }, {}, { force: 1, angle: 30 }];
    }
  },
  battery_punctured(t) {
    const slot = Object.keys(t.repair.plan(t.dev().id).parts).find((s) => t.unit(s)?.type === 'battery' && t.dev().slots[s].points.some((x) => x > 0.05));
    if (!slot) return;
    clear(t, t.repair.plan(t.dev().id).parts[slot].under);
    return ['pry', { slot, point: t.dev().slots[slot].points.findIndex((x) => x > 0.05) }, { tool: 'screwdriver' }, { force: 0.7, angle: 40 }];
  },
  wire_torn(t) {
    const [joint, j] = jointsOf(t)[0] ?? [];
    if (!joint) return;
    clear(t, j.under);
    return t.dev().joints[joint].seat > 0 ? ['unplug', { joint }, { grip: 'wires' }, { pull: 0.65, angle: 0 }] : undefined;
  },
  pins_bent(t) {
    const [joint, j] = jointsOf(t).find(([id]) => !/^battery/.test(id)) ?? [];
    if (!joint) return;
    clear(t, j.under);
    return t.dev().joints[joint].seat > 0 ? ['unplug', { joint }, {}, { pull: 0.3, angle: 50 }] : undefined;
  },
  battery_short(t) {
    if (!isLive(t.r(), t.dev(), T)) return;
    return ['clean', { port: true }, { tool: 'toothpick' }, { mm: 0, force: 0, terminalMm: 0.2 }];
  },
  port_bent: () => ['clean', { port: true }, { tool: 'screwdriver' }, { mm: 0.1, force: 0.6 }],
  cone_torn(t) {
    const slot = Object.keys(t.repair.plan(t.dev().id).parts).find((s) => t.unit(s)?.type === 'driver');
    clear(t, t.repair.plan(t.dev().id).parts[slot].under);
    return ['clean', { slot }, { tool: 'swab' }, { mm: 3, force: 0.9 }];
  },
  static_zap(t) {
    clear(t, t.repair.plan(t.dev().id).parts.board.under);
    if (t.dev().slots.board.state !== 'attached') return;
    t.r().static = 1; // a dry winter day, half an hour without touching metal
    return ['lift', { slot: 'board' }, {}, { mm: 0, pull: 0.1 }];
  },
};
const cost = { crack: ['part_cracked', 'overtightened'], fatal: ['battery_punctured', 'static_zap'] };
const seen = {};
for (let seed = FROM; seed < MISTAKES_TO; seed++) for (const id of ['neighbour', 'own']) for (const type of Object.keys(mistakes)) {
  const t = job(seed, id), { repair, robot } = t, name = `game ${seed} ${id} ${t.dev().sheet}: ${type}`;
  if (t.dev().truth.some((f) => f.way === 'solder')) continue;
  for (const f of t.dev().truth) robot.fix(f, 'donor');
  if (type === 'battery_short') { robot.closeUp(); dryOut(t); } // sparks need the battery to be plugged in
  const plan = mistakes[type](t);
  if (!plan) continue;                                          // this speaker has nothing to do that to
  const before = robot.log.length;
  robot.act(...plan, until(t, type));
  const { tintBefore, dangerBefore } = robot.log.slice(before).find((x) => x.event.type === type);
  assert.ok(tintBefore > 0 && dangerBefore > 0.85, `${name}: no warning (${tintBefore})`);
  robot.closeUp();
  dryOut(t);
  robot.wake();
  assert.deepEqual(checkRepairState(copy(t.r())), t.r(), name);
  const { record } = repair.finish(id, id === 'neighbour' ? 'return' : 'keep');
  assert.ok(record.damage.includes(type), name);
  if (cost.fatal.includes(type)) assert.ok(!record.works, `${name}: still works`);
  if (id === 'neighbour') {
    assert.equal(record.paid, !record.works ? 0 : record.damage.some((d) => cost.crack.includes(d)) ? Math.round(T.jobs.pay * (1 - T.jobs.damageCut)) : T.jobs.pay, name);
    assert.equal(record.comesBack, !record.works || record.problemsLeft.length > 0);
  }
  seen[type] = (seen[type] ?? 0) + 1;
}
for (const type of Object.keys(mistakes)) assert.ok(seen[type] >= 5, `${type} was tried ${seen[type]} times`);

// ---- What finishing refuses ----
{
  const t = job(3, 'neighbour'), { repair } = t;
  assert.equal(repair.finish('neighbour', 'keep').reason, 'not_yours');
  assert.equal(repair.finish('own', 'return').reason, 'own');
  const slot = Object.keys(repair.plan('neighbour').parts).find((s) => repair.plan('neighbour').parts[s].bond && !repair.plan('neighbour').parts[s].under.length);
  t.robot.open(slot);
  assert.equal(repair.finish('neighbour', 'return').reason, 'open');
  assert.ok(repair.finishWarnings('neighbour').length);
  const u = job(3, 'neighbour'); // given back without doing anything: no money, and it comes back
  const { record } = u.repair.finish('neighbour', 'return');
  assert.deepEqual([record.works, record.paid, record.comesBack, record.diagnosisRight], [false, 0, true, false]);
  assert.equal(u.repair.toBench('neighbour').reason, 'gone');
  assert.equal(u.repair.finish('neighbour', 'return').reason, 'gone');
}

// ---- Luck is part of the save: loading does not give another try ----
{
  const run = (reload) => { const t = job(8, 'own'); if (reload) t.game.state.repair = checkRepairState(copy(t.r())); for (const f of t.dev().truth) if (f.way !== 'solder') t.robot.fix(f, 'donor'); return t.r(); };
  assert.deepEqual(run(true), run(false));
}

// ---- A damaged or changed save is refused with a clear reason ----
{
  assert.deepEqual(checkRepairState({}), {});
  const good = copy(job(5, 'own').r()), dev = 'own', slot = Object.keys(good.devices.own.slots)[0], hole = Object.keys(good.devices.own.holes).find((h) => good.devices.own.holes[h].screw);
  const breakIt = {
    'no object': () => null, 'a list': () => [], 'wrong version': (s) => { s.v = 99; }, 'no units': (s) => { delete s.units; },
    'unknown model': (s) => { s.devices[dev].sheet = 'constructor'; }, 'unknown revision': (s) => { s.devices[dev].revision = 'x'; },
    'missing slot': (s) => { delete s.devices[dev].slots[slot]; }, 'unknown unit': (s) => { s.devices[dev].slots[slot].unit = 'toString'; },
    'one part in two places': (s) => { s.devices.donor.slots[slot].unit = s.devices[dev].slots[slot].unit; },
    'one screw in two holes': (s) => { const h = Object.keys(s.devices.donor.holes)[0]; s.devices.donor.holes[h].screw = s.devices[dev].holes[hole].screw; },
    'a screw nowhere': (s) => { s.devices[dev].holes[hole].screw = null; },
    'text for a number': (s) => { s.now = '5'; }, 'an endless number': (s) => { s.devices[dev].holes[hole].tight = 1e99; },
    'an unknown bit': (s) => { s.tools.bit = '<b>'; }, 'a strange id': (s) => { s.devices['<img>'] = s.devices[dev]; },
    'a wrong state': (s) => { s.devices[dev].slots[slot].state = 'flying'; }, 'a wrong bench': (s) => { s.benchDevice = 'nobody'; },
    'a wrong ending': (s) => { s.devices[dev].done = 'sold'; }, 'bad notes': (s) => { s.notes[dev].seen = 'x'; },
  };
  for (const [what, change] of Object.entries(breakIt)) {
    const s = copy(good), out = change(s);
    assert.throws(() => checkRepairState(out === undefined ? s : out), /^Error: repair: "/, what);
  }
  assert.equal(checkRepairState({ ...copy(good), extra: 1 }).extra, undefined, 'unknown fields are dropped');
}
console.log(`ok: ${done} whole repairs and ${waiting} that wait for a soldering iron; mistakes: ${Object.entries(seen).map(([k, n]) => `${k} ${n}`).join(', ')}`);
