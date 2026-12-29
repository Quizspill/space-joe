// Self-check of the Bluetooth speaker data: node src/data/devices/bluetooth-speakers.check.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { names } from '../names.js';
import { bluetoothSpeakers as speakers, faultTypes } from './bluetooth-speakers.js';

// Real makers and product names met during the research. They must never appear in game data.
const FORBIDDEN = ['jbl', 'harman', 'anker', 'soundcore', 'sony', 'srs-xb', 'extra bass', 'tribit', 'xsound', 'stormbox', 'doss', 'e-go',
  'soundbox', 'oontz', 'cambridge', 'heyday', 'target', 'ultimate ears', 'wonderboom', 'logitech', 'bose', 'amazon', 'marshall', 'philips',
  'jabra', 'jlab', 'ifixit', 'ebay', 'beats', 'taotronics', 'techup', 'eono'];
const data = readFileSync(new URL('./bluetooth-speakers.js', import.meta.url), 'utf8');
const namesText = readFileSync(new URL('../names.js', import.meta.url), 'utf8');
const sheet = readFileSync(new URL('../../../research/devices/bluetooth-speakers.md', import.meta.url), 'utf8');
for (const word of FORBIDDEN) {
  const re = new RegExp(`(?<![a-z])${word}(?![a-z])`, 'i'); // whole words, so "Hanker" is not "anker"
  assert(!re.test(data), `real name "${word}" in the speaker data`);
  assert(!re.test(namesText), `real name "${word}" in names.js`);
}

const inRange = (v, lo, hi, what) => assert(typeof v === 'number' && v >= lo && v <= hi, `${what} = ${v}, expected ${lo} to ${hi}`);
const text = (v, what) => assert(typeof v === 'string' && v.length > 0, `${what} must be text`);
const pair = ([lo, hi], min, max, what) => { inRange(lo, min, max, what); inRange(hi, lo, max, what); };
const unique = (list, what) => assert.equal(new Set(list).size, list.length, `${what}: double id`);

inRange(speakers.length, 6, 10, 'base models');
inRange(new Set(speakers.map((s) => s.company)).size, 3, 5, 'companies');
unique(speakers.map((s) => s.id), 'speakers');
unique(speakers.map((s) => `${s.company}.${s.model}`), 'models');
for (const [id, f] of Object.entries(faultTypes)) for (const k of ['label', 'symptom', 'cause', 'test']) text(f[k], `faultTypes.${id}.${k}`);

for (const s of speakers) {
  const at = (x) => `${s.id}.${x}`;
  const name = names.companies[s.company]?.devices?.[s.model];
  assert(name?.name && name.short && name.modelNumber, at('name is missing in names.js'));
  for (const n of [names.companies[s.company].name, name.short]) {
    assert(!new RegExp(`(?<![A-Za-z])${n}(?![A-Za-z])`).test(data), at(`"${n}" is typed in the data: names belong in names.js`));
  }
  assert(sheet.includes(`${name.name} (`), at('has no sheet in the research file'));

  inRange(s.year, 2010, 2027, at('year'));
  inRange(s.price.new, 10, 100, at('price.new'));
  pair(s.price.usedWorking, 5, 40, at('price.usedWorking')); // jobs/01 section 3.10: repaired Tier 1 items sell for up to $40
  pair(s.price.broken, 2, 15, at('price.broken'));           // same section: broken ones cost $2 to $15
  assert(s.price.broken[1] < s.price.usedWorking[1] && s.price.usedWorking[1] < s.price.new, at('price order'));
  for (const k of ['w', 'h', 'd']) inRange(s.sizeMm[k], 25, 250, at(`sizeMm.${k}`));
  inRange(s.weightG, 80, 700, at('weightG'));
  inRange(s.weightG / (s.sizeMm.w * s.sizeMm.h * s.sizeMm.d / 1000), 0.3, 1.3, at('density in g per cm3'));
  inRange(s.drivers.count, 1, 2, at('drivers.count'));
  inRange(s.drivers.mm, 28, Math.max(s.sizeMm.w, s.sizeMm.d), at('drivers.mm'));
  inRange(s.drivers.ohms, 2, 8, at('drivers.ohms'));
  inRange(s.drivers.wattsEach, 1, 10, at('drivers.wattsEach'));
  inRange(s.passiveRadiators, 0, 2, at('passiveRadiators'));
  text(s.battery.kind, at('battery.kind'));
  text(s.battery.heldBy, at('battery.heldBy'));
  inRange(s.battery.cells, 1, 2, at('battery.cells'));
  inRange(s.battery.wires, 2, 5, at('battery.wires'));
  assert([3.7, 7.4].includes(s.battery.volts), at('battery.volts'));
  // energy in the battery / play time = average power; small speakers use well under 1.5 W at the volume makers test at
  inRange((s.battery.mAh / 1000) * s.battery.volts / s.hours.play, 0.25, 1.5, at('average power in W'));
  inRange(s.hours.charge, 1, 6, at('hours.charge'));
  assert(['micro-USB', 'USB-C'].includes(s.chargePort), at('chargePort'));
  assert(typeof s.auxIn === 'boolean' && typeof s.memoryCard === 'boolean', at('auxIn / memoryCard'));
  assert(/^[45]\.\d$/.test(s.bluetooth), at('bluetooth'));
  assert(s.waterproof === null || /^IPX[4-7]$/.test(s.waterproof), at('waterproof'));
  assert(s.buttons.length >= 3, at('buttons'));
  text(s.led, at('led'));
  assert(s.look.length > 200, at('look is too short for a modeller'));

  unique(s.variants.map((v) => v.id), at('variants'));
  assert(s.variants.filter((v) => v.kind === 'colour').length >= 2 && s.variants[0].kind === 'colour', at('needs at least two colours, colour first'));
  for (const v of s.variants) {
    text(v.label, at(`variants.${v.id}.label`));
    if (v.kind === 'colour') assert(/^#[0-9a-f]{6}$/.test(v.hex), at(`variants.${v.id}.hex`));
    else { assert.equal(v.kind, 'revision', at(`variants.${v.id}.kind`)); text(v.changes, at(`variants.${v.id}.changes`)); }
  }

  const partIds = s.parts.map((p) => p.id), screwIds = s.screws.map((x) => x.id);
  unique(partIds, at('parts'));
  unique(screwIds, at('screws'));
  for (const p of s.parts) {
    for (const k of ['name', 'where', 'heldBy']) text(p[k], at(`parts.${p.id}.${k}`));
    inRange(p.count, 1, 8, at(`parts.${p.id}.count`));
    assert(['plug', 'ribbon', 'soldered', 'contacts', 'none'].includes(p.connection), at(`parts.${p.id}.connection`));
    assert(['keep', 'sell', 'scrap'].includes(p.harvest), at(`parts.${p.id}.harvest`));
    pair(p.value, 0, 20, at(`parts.${p.id}.value`));
  }
  const part = (id) => s.parts.find((p) => p.id === id);
  for (const id of ['battery', 'driver', 'board']) assert(part(id), at(`has no ${id}`));
  assert.equal(part('battery').connection, s.battery.connection, at('battery connection differs between battery and parts'));
  assert.equal(part('driver').count, s.drivers.count, at('driver count'));
  for (const x of s.screws) {
    assert(/^(PH(000|00|0|1|2)|T6)$/.test(x.drive), at(`screws.${x.id}.drive`));
    assert(x.mm === null || (x.mm >= 2 && x.mm <= 15), at(`screws.${x.id}.mm`));
    inRange(x.count, 1, 16, at(`screws.${x.id}.count`));
    text(x.holds, at(`screws.${x.id}.holds`));
    assert(x.hiddenUnder === null || x.hiddenUnder.length > 0, at(`screws.${x.id}.hiddenUnder`));
  }
  for (const [i, st] of s.steps.entries()) {
    text(st.do, at(`steps.${i + 1}.do`));
    text(st.risk, at(`steps.${i + 1}.risk`));
    assert(['hands', 'pry', 'screwdriver', 'tweezers', 'iron'].includes(st.tool), at(`steps.${i + 1}.tool`));
    assert.equal(st.tier, st.tool === 'iron' ? 2 : 1, at(`steps.${i + 1}.tier`));
  }
  // every part and every screw comes out exactly once
  assert.deepEqual(s.steps.flatMap((x) => x.frees).sort(), [...partIds].sort(), at('steps do not free every part exactly once'));
  assert.deepEqual(s.steps.flatMap((x) => x.screws).sort(), [...screwIds].sort(), at('steps do not undo every screw exactly once'));

  unique(s.faults.map((f) => f.type), at('faults'));
  for (const f of s.faults) {
    assert(faultTypes[f.type], at(`unknown fault ${f.type}`));
    assert([1, 2].includes(f.tier), at(`faults.${f.type}.tier`));
    text(f.fix, at(`faults.${f.type}.fix`));
  }
  assert.equal(s.faults.reduce((n, f) => n + f.weight, 0), 100, at('fault weights must add up to 100'));
  assert(s.faults.filter((f) => f.tier === 1).length >= 3, at('needs at least 3 faults the starting kit can fix'));

  for (const [path, why] of Object.entries(s.unverified)) { // each path must point at something real
    text(why, at(`unverified.${path}`));
    let v = s;
    for (const key of path.split('.')) {
      if (key === '*') break;
      v = Array.isArray(v) ? (v === s.steps ? v[key - 1] : v.find((x) => x.id === key)) : v?.[key];
    }
    assert(v !== undefined, at(`unverified path "${path}" does not exist`));
  }
  for (const x of s.screws) assert(x.mm !== null || s.unverified[`screws.${x.id}.mm`] || s.unverified['screws.*.mm'], at(`screws.${x.id}.mm is unknown but not listed`));
  for (const k of ['specs', 'price', 'insides', 'faults']) {
    assert(s.sources[k]?.length, at(`sources.${k}`));
    for (const n of s.sources[k]) assert(sheet.includes(`| ${n} |`), at(`source ${n} is not in the research file`));
  }
}
const fixable = speakers.flatMap((s) => s.faults).reduce((n, f) => n + (f.tier === 1 ? f.weight : 0), 0) / speakers.length;
console.log(`ok: ${speakers.length} speakers, ${speakers.reduce((n, s) => n + s.variants.length, 0)} variants, ${speakers.reduce((n, s) => n + s.parts.length, 0)} parts, ${Math.round(fixable)}% of faults fixable with Tier 1 tools`);
