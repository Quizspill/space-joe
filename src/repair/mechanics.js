// How each speaker is really held together, as data: which part sits on which, what covers what, clips, glue, plugs and wires.
// Taken from the parts, screws and opening steps in src/data/devices/bluetooth-speakers.js. Counts, bits and lengths stay there.
import { bluetoothSpeakers } from '../data/devices/bluetooth-speakers.js';
import { phones } from '../data/devices/phones.js';
import { repairTable } from '../models/phones/repair-plan.js';
import { spec as pulse15 } from '../models/phones/specs/pulse15.js';
import { spec as pulse15jumbo } from '../models/phones/specs/pulse15jumbo.js';

// Phones are only practice pieces for now: their faults have no repair rules yet, so no job ever rolls one.
const PHONE_SPECS = { pulse15, pulse15jumbo };
export const sheets = Object.fromEntries([...bluetoothSpeakers, ...phones.filter((p) => PHONE_SPECS[p.model])].map((s) => [s.id, s]));

/*
 * parts:  id -> { on, under, bond }
 *   on     the part it is fixed to (it moves along when that one is lifted); left out = the body
 *   under  parts that must be lifted away before you can get at it
 *   bond   [kind, points]: clips or glue around it. Kinds are in tuning.js
 * screws: id -> { part, under, near, live, afterBond, inside }
 *   near   what a slipping screwdriver hits; live = close to battery power; afterBond = the part's glue covers the screw
 *   inside holds something shut inside the part, not the part itself
 * joints: id -> { from, to, kind, under, slack }  cables, contacts and soldered wires. slack = millimetres of free cable
 * An id of one unit of several (driver_1) goes before the id of the group (driver).
 */
const TABLE = {
  spk_nibble2: {
    parts: {
      grille: { bond: ['clips', 8] },
      baffle: { under: ['grille'] },
      driver: { on: 'baffle', under: ['baffle'] },
      board: { under: ['baffle'] },
      battery: { under: ['board'], bond: ['tape', 3] },
      foam_1: { on: 'board', under: ['board'], bond: ['tape', 1] },
      foam_2: { under: ['baffle'], bond: ['tape', 1] },
    },
    screws: {
      front: { part: 'baffle', under: ['grille'] },
      driver: { part: 'driver', under: ['baffle'], near: 'driver' },
      board: { part: 'board', under: ['baffle'], live: true },
    },
    joints: {
      driver: { from: 'driver', to: 'board', kind: 'plug', under: ['baffle'], slack: 45 },
      battery: { from: 'battery', to: 'board', kind: 'plug', under: ['baffle'], slack: 40 },
    },
    port: 'board', buttons: { host: 'board', under: ['board'] },
  },
  spk_dangle3: {
    parts: {
      grille: { bond: ['glue', 8] },
      baffle: { under: ['grille'] },
      driver: { on: 'baffle', under: ['baffle'] },
      button_lead: { on: 'baffle', under: ['baffle'] },
      hook: { under: ['baffle'] },
      board: { under: ['baffle'] },
      mic: { under: ['baffle'], bond: ['glue', 1] },
      battery: { under: ['board'], bond: ['glue', 4] },
      port_board: { under: ['board'], bond: ['resin', 3] },
      gasket: { under: ['baffle'] },
    },
    screws: {
      rim: { part: 'baffle', under: ['grille'] },
      driver: { part: 'driver', under: ['grille'], near: 'driver' },
      board: { part: 'board', under: ['baffle'], live: true },
      port: { part: 'port_board', under: ['board'], near: 'battery', live: true, afterBond: true },
    },
    joints: {
      driver: { from: 'driver', to: 'board', kind: 'plug', under: ['baffle'], slack: 45 },
      button_lead: { from: 'button_lead', to: 'board', kind: 'plug', under: ['baffle'], slack: 45 },
      battery: { from: 'battery', to: 'board', kind: 'plug', under: ['baffle'], slack: 30 },
      port_board: { from: 'port_board', to: 'board', kind: 'plug', under: ['baffle'], slack: 40 },
      mic: { from: 'mic', to: 'board', kind: 'solder', under: ['baffle'], slack: 60 },
    },
    port: 'port_board', buttons: { host: 'button_lead', under: ['grille'] },
    rattle: ['grille'], seal: ['gasket'],
  },
  spk_loudbar2: {
    parts: {
      grille: { bond: ['silicone', 6] },
      baffle: { under: ['grille'], bond: ['fit', 2] },
      gasket: { under: ['baffle'] },
      driver: { under: ['baffle'] },
      antenna: { under: ['baffle'] },
      board: { under: ['baffle', 'driver'] },
      battery: { under: ['board'], bond: ['glue', 4] },
    },
    screws: {
      frame: { part: 'baffle', under: ['grille'], near: 'driver' },
      board: { part: 'board', under: ['baffle', 'driver'], live: true },
    },
    joints: {
      driver: { from: 'driver', to: 'board', kind: 'contacts', under: ['driver'] },
      antenna: { from: 'antenna', to: 'board', kind: 'plug', under: ['baffle'], slack: 30 },
      battery: { from: 'battery', to: 'board', kind: 'plug', under: ['board'], slack: 50 },
    },
    port: 'board', buttons: { host: 'board', under: ['board'] }, seal: ['gasket'],
    oneOf: ['contact_drivers', 'wired_drivers'],
    revisions: {
      contact_drivers: { differs: ['driver', 'board'] },
      wired_drivers: {
        differs: ['driver', 'board'], screwCount: { board: 2 },
        joints: { driver: { from: 'driver', to: 'board', kind: 'plug', under: ['baffle'], slack: 45 } },
      },
    },
  },
  spk_loudbar_pint: {
    parts: {
      foot: { on: 'base', bond: ['glue', 4] },
      base: { bond: ['paste', 4] },
      board: { on: 'base', under: ['base'] },
      switch_cap: { on: 'base', under: ['board'] },
      divider: { under: ['base'], bond: ['clips', 4] },
      battery: { under: ['divider'], bond: ['glue', 2] },
      driver: { under: ['divider', 'battery'] },
      button_strip: { under: ['button_rubber'] },
      button_rubber: { bond: ['fit', 1] },
    },
    screws: {
      base: { part: 'base', under: ['foot'], mm: 8 },
      board: { part: 'board', under: ['base'], live: true, mm: 5 },
      divider: { part: 'divider', under: ['base'], mm: 8 },
      driver: { part: 'driver', under: ['battery', 'divider'], near: 'driver', mm: 6 },
      buttons: { part: 'button_strip', under: ['button_rubber'], mm: 5 },
    },
    joints: {
      battery: { from: 'battery', to: 'board', kind: 'plug', under: ['base'], slack: 45 },
      driver: { from: 'driver', to: 'board', kind: 'plug', under: ['base'], slack: 45 },
      button_strip: { from: 'button_strip', to: 'board', kind: 'ribbon', under: ['base'], slack: 45 },
    },
    port: 'board', buttons: { host: 'button_strip', under: ['button_rubber'], onBoard: ['power (slide switch)'] },
  },
  spk_thudling10: {
    parts: {
      foot: { on: 'base', bond: ['paste', 5] },
      strap: { bond: ['fit', 1] },
      base: {},
      board: { under: ['base'], bond: ['fit', 2] },
      port_cover: { on: 'board', under: ['board'] },
      port_seal: { on: 'board', under: ['board', 'port_cover'], bond: ['glue', 1] },
      battery: { under: ['board'], bond: ['fit', 2] },
      driver: { under: ['board', 'battery'], bond: ['fit', 1] },
    },
    screws: {
      base: { part: 'base', under: ['foot'] },
      board: { part: 'board', under: ['base'], live: true },
      cover: { part: 'port_cover', under: ['board'] },
    },
    joints: {
      battery: { from: 'battery', to: 'board', kind: 'plug', under: ['base'], slack: 45 },
      port_cover: { from: 'port_cover', to: 'board', kind: 'plug', under: ['base'], slack: 20 },
      body_lead: { from: 'case', to: 'board', kind: 'plug', under: ['base'], slack: 40 },
      driver: { from: 'driver', to: 'board', kind: 'plug', under: ['board'], slack: 30 }, // the hidden fourth cable
    },
    port: 'board', buttons: { host: 'board', under: ['board'] }, seal: ['port_seal'],
  },
  spk_rumble_loaf: {
    parts: {
      grille: { bond: ['clips', 8] },
      baffle: { under: ['grille'] },
      radiator: { on: 'baffle', under: ['baffle'], bond: ['glue', 3] },
      driver: { on: 'baffle', under: ['baffle'], bond: ['fit', 1] },
      battery_cover: { under: ['baffle'] },
      battery: { under: ['battery_cover'] },
      board: { under: ['baffle'], bond: ['fit', 2] },
      strap: { bond: ['fit', 1] },
    },
    screws: {
      frame: { part: 'baffle', under: ['grille'], near: 'driver' },
      cover: { part: 'battery_cover', under: ['baffle'], near: 'battery', live: true },
    },
    joints: {
      driver: { from: 'driver', to: 'board', kind: 'plug', under: ['baffle'], slack: 50 },
      battery: { from: 'battery', to: 'board', kind: 'plug', under: ['battery_cover'], slack: 40 },
    },
    port: 'board', buttons: { host: 'board', under: ['board'] },
    rattle: ['screws:frame', 'radiator'], seal: ['radiator'],
    revisions: { early_port: { differs: ['board', 'case'] } },
  },
  spk_wedge3: {
    parts: {
      cap: { bond: ['rubber', 3] },
      bottom: { under: ['cap'], bond: ['fit', 2] },
      battery_bracket: { under: ['bottom'] },
      battery: { under: ['battery_bracket'] },
      grille: { under: ['cap'], bond: ['fit', 3] },
      driver: { under: ['grille'] },
      board: { under: ['cap_2'], bond: ['fit', 1] },
    },
    screws: {
      bottom: { part: 'bottom', under: ['cap'] },
      bracket: { part: 'battery_bracket', under: ['bottom'], near: 'battery', live: true },
      driver: { part: 'driver', under: ['grille'], near: 'driver' },
      board: { part: 'board', under: ['cap_2'], live: true },
    },
    joints: {
      battery: { from: 'battery', to: 'board', kind: 'solder', under: ['bottom'], slack: 40 },
      driver: { from: 'driver', to: 'board', kind: 'solder', under: ['grille'], slack: 35 },
    },
    port: 'board', buttons: { host: 'board', under: ['cap_2'] },
    rattle: ['screws:bottom', 'screws:driver'],
    revisions: { late_port: { differs: ['board', 'case'] } },
  },
  spk_bruiser2: {
    root: 'frame',
    parts: {
      foot: { on: 'grille', bond: ['glue', 5] },
      grille: { bond: ['fit', 2] },
      top: { under: ['grille'] },
      board: { on: 'top', under: ['top'], bond: ['tape', 2] },
      mic: { on: 'top', under: ['top'], bond: ['fit', 1] },
      port_ribbon: { under: ['top'], bond: ['silicone', 1] },
      battery: { under: ['top'], bond: ['fit', 1] },
      port_module: { under: ['grille'] },
      driver: { under: ['grille'] },
      loop: { under: ['port_module'] },
    },
    screws: {
      wrap: { part: 'grille', under: ['foot'] },
      top: { part: 'top', under: ['grille'] },
      board: { part: 'board', under: ['top'], live: true },
      port: { part: 'port_module', under: ['grille'] },
      port_box: { part: 'port_module', under: ['port_module'], inside: true },
      driver: { part: 'driver', under: ['grille'], near: 'driver' },
    },
    joints: {
      battery: { from: 'battery', to: 'board', kind: 'plug', under: ['top'], slack: 45 },
      ribbon_board: { from: 'port_ribbon', to: 'board', kind: 'ribbon', under: ['top'], slack: 45 },
      ribbon_port: { from: 'port_ribbon', to: 'port_module', kind: 'ribbon', under: ['top'], slack: 45 },
      port_power: { from: 'port_module', to: 'board', kind: 'plug', under: ['top'], slack: 45 },
      mic: { from: 'mic', to: 'board', kind: 'solder', under: ['top'], slack: 60 },
      driver: { from: 'driver', to: 'board', kind: 'plug', under: ['top'], slack: 60 }, // soldered at the driver, a plug at the board
    },
    port: 'port_module', buttons: { host: 'board', under: ['board'] },
  },
  spk_square_loop: {
    parts: {
      plug_cap: { on: 'back', bond: ['fit', 1] },
      back: { bond: ['fit', 4] },
      battery: { on: 'back', under: ['back'], bond: ['tape', 1] },
      battery_foam: { on: 'battery', under: ['back'], bond: ['tape', 1] },
      board: { under: ['back'], bond: ['fit', 1] },
      driver: { under: ['back'], bond: ['glue', 2] },
      loop: { bond: ['fit', 1] },
    },
    screws: {
      back: { part: 'back', under: ['plug_cap'], mm: 8 }, // lengths the sheet does not know come from the 3D models
      battery: { part: 'battery', under: ['back'], near: 'battery', live: true, mm: 3 },
    },
    joints: {
      battery: { from: 'battery', to: 'board', kind: 'plug', under: ['back', 'board'], slack: 45 },
      driver: { from: 'driver', to: 'board', kind: 'solder', under: ['back'], slack: 30 },
    },
    port: 'board', buttons: { host: 'board', under: ['board'] },
  },
  spk_big_puck: {
    parts: {
      grille: { bond: ['clips', 6] },
      screw_cap: { on: 'driver', under: ['grille'], bond: ['fit', 1] },
      driver: { under: ['grille'] },
      gasket: { under: ['driver'] },
      board: { under: ['driver'] },
      mic: { under: ['board'], bond: ['glue', 1] },
      battery_bracket: { under: ['board'] },
      battery: { under: ['battery_bracket'] },
    },
    screws: {
      top: { part: 'driver', under: ['screw_cap'], near: 'driver' },
      board: { part: 'board', under: ['driver'], live: true },
      bracket: { part: 'battery_bracket', under: ['board'], near: 'battery', live: true, mm: 6.6 },
    },
    joints: {
      driver: { from: 'driver', to: 'board', kind: 'plug', under: ['driver'], slack: 30 },
      battery: { from: 'battery', to: 'board', kind: 'plug', under: ['board'], slack: 35 },
      mic: { from: 'mic', to: 'board', kind: 'plug', under: ['board'], slack: 35 },
    },
    port: 'board', buttons: { host: 'board', under: ['board'] }, seal: ['gasket', 'screw_cap'],
  },
  ...Object.fromEntries(Object.entries(PHONE_SPECS).map(([model, spec]) => [`phn_mango_${model}`, repairTable(spec)])),
};

const numbered = (id, count) => (count === 1 ? [id] : Array.from({ length: count }, (_, i) => `${id}_${i + 1}`));
const cache = new Map();

/**
 * The full build plan of one model and inside version, with every single part, screw hole and cable listed:
 * { sheet, root, parts: { slot: { type, on, under, bond } }, holes: { hole: { group, part, drive, mm, ... } }, joints, port, buttons }
 */
export function planOf(sheetId, revision = null) {
  const key = `${sheetId}/${revision}`;
  if (cache.has(key)) return cache.get(key);
  const sheet = sheets[sheetId], base = Object.hasOwn(TABLE, sheetId) && TABLE[sheetId];
  if (!base) throw new RangeError(`Unknown speaker ${sheetId}`);
  const change = base.revisions?.[revision] ?? {};
  if (revision && !base.revisions?.[revision]) return planOf(sheetId); // a version that only changes one part inside, or an unknown one
  const root = base.root ?? 'case';
  const slotsOf = Object.fromEntries(sheet.parts.map((p) => [p.id, numbered(p.id, p.count)]));
  const slots = (ids = []) => ids.flatMap((id) => slotsOf[id] ?? [id]);

  const parts = {};
  for (const { id } of sheet.parts) for (const slot of slotsOf[id]) {
    const p = base.parts[slot] ?? base.parts[id] ?? {};
    parts[slot] = { type: id, on: slot === root ? null : p.on ?? root, under: slots(p.under), bond: p.bond ? { kind: p.bond[0], points: p.bond[1] } : null };
  }
  const holes = {};
  for (const { id, drive, mm, count } of sheet.screws) {
    const { part, under, ...rest } = base.screws[id], owners = slotsOf[part];
    const all = numbered(id, change.screwCount?.[id] ?? count);
    all.forEach((hole, i) => {
      holes[hole] = { group: id, part: owners[Math.floor(i / (all.length / owners.length))], under: slots(under), drive, mm: mm ?? 6, near: null, live: false, afterBond: false, inside: false, ...rest };
    });
  }
  const joints = {};
  for (const [id, j] of Object.entries({ ...base.joints, ...change.joints })) {
    const many = slotsOf[j.from];
    many.forEach((from, i) => {
      // a driver on spring contacts lies on the board itself, so only its own driver has to be out of the way
      const under = j.kind === 'contacts' ? [from] : slots(j.under);
      joints[many.length === 1 ? id : `${id}_${i + 1}`] = { slack: 0, ...j, from, under };
    });
  }
  const plan = {
    sheet, root, parts, holes, joints, port: base.port,
    buttons: { host: base.buttons.host, under: slots(base.buttons.under), onBoard: base.buttons.onBoard ?? [] },
    rattle: base.rattle ?? [], seal: slots(base.seal),
    oneOf: base.oneOf ?? null,
  };
  cache.set(key, plan);
  return plan;
}

/** Do two versions of the same model take the same part? */
export function fits(sheetId, type, revisionA, revisionB) {
  if (revisionA === revisionB) return true;
  // board_b of the first speaker changes the board and nothing else, so it needs no table entry
  const differs = (r) => (r ? TABLE[sheetId].revisions?.[r]?.differs ?? ['board'] : []);
  return !differs(revisionA).includes(type) && !differs(revisionB).includes(type);
}
