// Trust boundary: checks the repair part of a save. A file can be changed by hand, so nothing in it is believed.
import { BITS, buildDevice, newNotes, newRepairState, newScrew, newUnit } from './instance.js';
import { planOf, sheets } from './mechanics.js';

const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
const bad = (path) => { throw new Error(`repair: "${path}" is missing or has the wrong kind of value`); };
const ID = /^[A-Za-z][A-Za-z0-9_]{0,39}$/, PART_ID = /^[A-Za-z][A-Za-z0-9_]{0,39}\.[a-z0-9_]{1,40}$/;
// Words that only make sense as one of these. Everything else that is text is only ever shown, never used.
const WORDS = {
  wire: ['ok', 'torn'], coil: ['ok', 'open', 'rubbing'], port: ['ok', 'angle', 'broken'], latch: ['shut', 'open'],
  state: ['attached', 'loose', 'removed'], role: ['customer', 'own', 'donor'],
  drive: BITS, bit: BITS,
};

/** Copies `value`, field by field after `model`. Fields the save does not have yet get the model's value; unknown ones are dropped. */
function like(model, value, path) {
  const key = path.split('.').pop();
  if (Array.isArray(model)) {
    if (!Array.isArray(value) || value.length !== model.length) bad(path);
    return value.map((v, i) => like(model[i], v, `${path}.${i}`));
  }
  if (isObject(model)) {
    if (!isObject(value)) bad(path);
    return Object.fromEntries(Object.keys(model).map((k) => [k, Object.hasOwn(value, k) ? like(model[k], value[k], `${path}.${k}`) : model[k]]));
  }
  if (typeof value !== typeof model) bad(path);
  if (typeof value === 'number' && !(Number.isFinite(value) && Math.abs(value) <= 1e9)) bad(path);
  if (typeof value === 'string' && (value.length > 500 || (Object.hasOwn(WORDS, key) && !WORDS[key].includes(value)))) bad(path);
  return value;
}
const textOrNull = (v, path) => (v === null ? null : like('', v, path));
const idOrNull = (v, map, path) => (v === null || (typeof v === 'string' && Object.hasOwn(map, v)) ? v : bad(path));
/** A free list or map that is only read back and shown: plain values only, a few levels deep. */
function plain(v, path, depth = 0) {
  if (v === null || typeof v === 'boolean' || (typeof v === 'number' && Number.isFinite(v)) || (typeof v === 'string' && v.length <= 2000)) return v;
  if (depth > 3 || typeof v !== 'object') bad(path);
  if (Array.isArray(v)) return v.length <= 5000 ? v.map((x) => plain(x, path, depth + 1)) : bad(path);
  return Object.fromEntries(Object.entries(v).filter(([k]) => k !== '__proto__').map(([k, x]) => [k, plain(x, path, depth + 1)]));
}
const entries = (v, id, path) => (isObject(v) ? Object.entries(v).map(([k, x]) => (id.test(k) && isObject(x) ? [k, x] : bad(`${path}.${k}`))) : bad(path));
const share = (v, path) => (Number.isFinite(v) && v >= 0 && v <= 1 ? v : bad(path));

/** Returns a clean copy of state.repair, or throws an Error that names the bad part. {} (no jobs yet) stays {}. */
export function checkRepairState(raw) {
  if (!isObject(raw)) bad('state');
  if (!Object.keys(raw).length) return {};
  const base = newRepairState();
  if (raw.v !== base.v) bad('v');
  const { bit } = isObject(raw.tools) ? raw.tools : bad('tools');
  const r = { ...base, ...like({ rolls: 0, now: 0, static: 0, nextTextAt: 0 }, raw, 'state') };
  r.tools = { ...like({ bits: base.tools.bits, meter: base.tools.meter }, raw.tools, 'tools'), bit: bit === null || BITS.includes(bit) ? bit : bad('tools.bit') };
  r.seed = Number.isInteger(raw.seed) && raw.seed >= 0 && raw.seed <= 0xffffffff ? raw.seed : bad('state.seed');
  if (r.rolls < 0 || !Number.isInteger(r.rolls)) bad('rolls');
  const t = raw.text ?? null;
  r.text = t === null ? null : ['speaker', 'phone'].includes(t.kind) && typeof t.from === 'string' ? { kind: t.kind, from: t.from.slice(0, 40) } : bad('text');

  const revisionOf = (sheet, revision, path) => {
    if (!Object.hasOwn(sheets, sheet)) bad(`${path}.sheet`);
    return revision === null || sheets[sheet].variants.some((v) => v.kind === 'revision' && v.id === revision) ? revision : bad(`${path}.revision`);
  };
  for (const [id, u] of entries(raw.units, PART_ID, 'units')) {
    const path = `units.${id}`, revision = revisionOf(u.sheet, u.revision ?? null, path);
    if (!sheets[u.sheet].parts.some((p) => p.id === u.type)) bad(`${path}.type`);
    const { bent = {}, buttons = {}, revision: _, ...rest } = u;
    const { bent: b, buttons: n, revision: v, ...model } = newUnit(u.type, u.sheet, null, '');
    const joints = Object.keys(planOf(u.sheet, revision).joints);
    r.units[id] = {
      ...like(model, rest, path), revision,
      bent: Object.fromEntries((isObject(bent) ? Object.entries(bent) : bad(`${path}.bent`)).map(([k, x]) => [joints.includes(k) ? k : bad(`${path}.bent`), share(x, `${path}.bent`)])),
      buttons: Object.fromEntries((isObject(buttons) ? Object.entries(buttons) : bad(`${path}.buttons`))
        .map(([k, x]) => [sheets[u.sheet].buttons.includes(k) ? k : bad(`${path}.buttons`), ['ok', 'sticky', 'flaky', 'dead'].includes(x) ? x : bad(`${path}.buttons`)])),
    };
    if (!['device', 'mat', 'bin'].includes(r.units[id].place)) bad(`${path}.place`);
    for (const k of ['health', 'charge', 'crust', 'dirt', 'swollen', 'cone', 'grit']) share(r.units[id][k], `${path}.${k}`);
  }
  for (const [id, s] of entries(raw.screws, PART_ID, 'screws')) {
    r.screws[id] = like(newScrew('', '', 'PH0', 5), s, `screws.${id}`);
    if (!['hole', 'hand', 'tray', 'mat', 'lost'].includes(r.screws[id].where) || !(r.screws[id].mm > 0)) bad(`screws.${id}.where`);
    if (id !== `${r.screws[id].from}.${r.screws[id].hole}`) bad(`screws.${id}`);
    share(r.screws[id].head, `screws.${id}.head`);
  }
  const usedUnits = new Set(), usedScrews = new Set();
  const once = (id, used, path) => { if (id !== null && used.has(id)) bad(path); used.add(id); return id; };
  for (const [id, d] of entries(raw.devices, ID, 'devices')) {
    const path = `devices.${id}`, revision = revisionOf(d.sheet, d.revision ?? null, path), scratch = newRepairState();
    const model = buildDevice(scratch, id, d.sheet, revision, 'coal'), slots = {}, holes = {};
    if (!isObject(d.slots) || !isObject(d.holes)) bad(path);
    for (const [slot, m] of Object.entries(model.slots)) {
      const s = d.slots[slot] ?? bad(`${path}.${slot}`), { unit, ...rest } = m;
      slots[slot] = { ...like(rest, s, `${path}.${slot}`), unit: once(idOrNull(s.unit, r.units, `${path}.${slot}.unit`), usedUnits, `${path}.${slot}.unit`) };
      if (slots[slot].unit !== null && r.units[slots[slot].unit].type !== planOf(d.sheet, revision).parts[slot].type) bad(`${path}.${slot}.unit`);
    }
    for (const [hole, m] of Object.entries(model.holes)) {
      const h = d.holes[hole] ?? bad(`${path}.${hole}`), { screw, ...rest } = m;
      holes[hole] = { ...like(rest, h, `${path}.${hole}`), screw: once(idOrNull(h.screw, r.screws, `${path}.${hole}.screw`), usedScrews, `${path}.${hole}.screw`) };
    }
    const { slots: _s, holes: _h, truth: _t, damage: _d, missingAtStart: _m, spotted: _p, injury: _i, done: _o, revision: _r, id: _id, ...simple } = model;
    const list = (key) => (Array.isArray(d[key]) ? plain(d[key], `${path}.${key}`) : bad(`${path}.${key}`));
    r.devices[id] = {
      id, ...like(simple, d, path), revision, slots, holes, truth: list('truth'), damage: list('damage'), missingAtStart: list('missingAtStart'),
      spotted: d.spotted === undefined ? [] : list('spotted').map((x) => textOrNull(x, `${path}.spotted`) ?? bad(`${path}.spotted`)),
      injury: textOrNull(d.injury ?? null, `${path}.injury`),
      done: [null, 'return', 'keep', 'parts'].includes(d.done ?? null) ? d.done ?? null : bad(`${path}.done`),
    };
    if (!r.devices[id].truth.every((f) => isObject(f) && typeof f.type === 'string') || !r.devices[id].damage.every((x) => isObject(x) && typeof x.type === 'string')) bad(path);
    const n = (isObject(raw.notes) && Object.hasOwn(raw.notes, id) && raw.notes[id]) || newNotes();
    const sheet = {};
    for (const key of ['seen', 'readings', 'tests', 'diagnosis']) sheet[key] = Array.isArray(n[key]) ? plain(n[key], `notes.${id}.${key}`) : bad(`notes.${id}.${key}`);
    r.notes[id] = { ...sheet, text: typeof n.text === 'string' ? n.text.slice(0, 2000) : bad(`notes.${id}.text`) };
  }
  for (const [id, s] of Object.entries(r.screws)) if ((s.where === 'hole') !== usedScrews.has(id)) bad(`screws.${id}.where`);
  r.benchDevice = idOrNull(raw.benchDevice ?? null, r.devices, 'benchDevice');
  return r;
}
