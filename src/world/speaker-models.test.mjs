// node src/world/speaker-models.test.mjs : every finished speaker model says the same as the repair rules, part by part.
// With --all every fault is built on its own (some minutes); else all faults together.
import assert from 'node:assert/strict';
import { readySpeakers, speakerModels } from './speaker-models.js';
import { planOf, sheets } from '../repair/mechanics.js';

const point = (p, what) => assert.ok(p?.length === 3 && p.every(Number.isFinite), `${what}: no point`);
for (const id of readySpeakers) {
  const base = await speakerModels[id].load();
  for (const revision of [null, ...Object.keys(base.revisions ?? {})]) {
    const model = base.revisions?.[revision] ?? base, plan = planOf(id, revision), at = `${id} ${revision ?? ''}`, seen = { slot: new Set(), hole: new Set(), joint: new Set() };
    assert.ok(speakerModels[id].label, `${at}: label`);
    for (const faults of [[], ...(process.argv.includes('--all') ? model.faults.map((f) => [f]) : [model.faults])]) for (const part of model.build({ faults, colour: sheets[id].variants.find((v) => v.kind === 'colour').id, revision })) {
      const home = model.belongs(part), [kind] = Object.keys(home), known = { slot: plan.parts, hole: plan.holes, joint: plan.joints }[kind];
      assert.ok(Object.hasOwn(known, home[kind]), `${at} ${faults}: ${part.unit ?? ''} ${part.name} belongs to unknown ${kind} ${home[kind]}`);
      seen[kind].add(home[kind]);
    }
    for (const [slot, p] of Object.entries(plan.parts)) { assert.ok(seen.slot.has(slot), `${at}: nothing to see for ${slot}`); if (model.points[slot]) assert.equal(model.points[slot].length, p.bond?.points, `${at}: pry points of ${slot}`); }
    for (const hole of Object.keys(plan.holes)) { assert.ok(seen.hole.has(hole), `${at}: no screw ${hole}`); point(model.holes[hole].at, hole); point(model.holes[hole].out, hole); assert.ok(model.holes[hole].mm > 0); }
    for (const joint of Object.keys(plan.joints)) { assert.ok(seen.joint.has(joint), `${at}: no wires ${joint}`); point(model.joints[joint].at, joint); point(model.joints[joint].out, joint); for (const end of model.wires[joint].ends) assert.ok(end === 'plug' || plan.parts[end], `${at}: ${joint} ends at ${end}`); }
    for (const b of sheets[id].buttons) point(model.buttons[b]?.at, `${at} button ${b}`);
    for (const [name, p] of Object.entries(model.test)) point(p, `${at} ${name}`);
    point(model.port.at, 'port');
  }
}
console.log(`speaker models: ok (${readySpeakers.length})`);
