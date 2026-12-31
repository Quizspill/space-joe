// Which finished 3D model belongs to which speaker sheet, and which model part is which part, screw or plug of the repair rules.
// Points in millimetres in the model's own space. A new speaker = one entry here; add its id to readySpeakers when shell and insides fit.
import { names } from '../data/names.js';

/** Sheet ids whose shell AND insides are finished and fit together. Only these can turn up in a new game. */
export const readySpeakers = ['spk_square_loop', 'spk_nibble2', 'spk_loudbar_pint', 'spk_big_puck'];

const between = (p, axis, mm) => [1, -1].map((s) => p.map((v, k) => v + axis[k] * s * mm));

const UP = [0, 1, 0], DOWN = [0, -1, 0], FRONT = [0, 0, 1];
const BUTTONS = { power: 'switch_power', Bluetooth: 'switch_bluetooth', 'volume down': 'switch_volume_down', 'volume up': 'switch_volume_up', 'play/pause': 'switch_play', 'power (slide switch)': 'switch_cap' };
const isPiece = (name, of) => name === of || name.startsWith(`${of}_`); // cone and basket belong to `driver`

/**
 * What the shell and the electronics modellers' parts files say, in the words of the repair rules.
 * shell, inner: their parts files. build: the two model functions. slotOf(name): the slot of a shell part. up, out: see spk_square_loop.
 */
function fitted({ shell, inner, build, insides, FAULTS, slotOf, up, out }) {
  const count = {}, screws = shell.screws.map((s) => { const kind = s.sheetId ?? s.sheet; return { ...s, kind, n: (count[kind] = (count[kind] ?? 0) + 1) }; });
  const holeOf = (s) => (count[s.kind] > 1 ? `${s.kind}_${s.n}` : s.kind), test = (name) => inner.testPoints.find((t) => t.name === name).position;
  const pins = ['battery_lead_plug_pin_1', 'battery_lead_plug_pin_2'].map(test), points = {};
  for (const c of shell.clips) (points[c.holds ?? c.on] ??= []).push(c.pry?.at ?? c.at ?? c.position);
  const joints = Object.fromEntries(inner.plugs.map((p) => [p.joint, { at: p.position, out: p.out, free: p.free }]));
  const wires = Object.fromEntries(inner.cables.map((c) => [c.joint, { ends: [c.joint, 'plug'], line: c.wires[0].points, lines: c.wires.map((w) => w.points) }])), latches = {};
  for (const r of inner.ribbons ?? []) {
    const end = r.ends.find((e) => e.latch);
    joints[r.joint] = { at: end.position, out: end.out, free: 4 };
    wires[r.joint] = { ends: [r.joint, 'board'], line: r.points };
    latches[end.latch.part] = { joint: r.joint, latch: end.latch };
  }
  return {
    faults: [...new Set([...Object.keys(shell.faults), ...FAULTS])],
    far: ({ colour }) => build({ colour, far: true }).parts,
    build: ({ faults, colour, revision }) => [
      ...build({ colour, faults: faults.filter((f) => shell.faults[f]), ...(revision && { variant: revision }) }).parts,
      ...insides({ faults: faults.filter((f) => FAULTS.includes(f)), ...(revision && { variant: revision }) }).parts,
    ],
    belongs({ name, unit }) {
      if (latches[name]) return latches[name];
      const lead = /^(.+)_(?:lead|ribbon)(_plug)?$/.exec(unit ?? '');
      if (lead) return { joint: lead[1] === 'button' ? 'button_strip' : lead[1], ...(lead[2] && { plug: true }) };
      if (unit) return { slot: { main_board: 'board', bt_module: 'board', battery_foam: 'battery' }[unit] ?? unit };
      const screw = screws.find((s) => isPiece(name, s.name));
      return screw ? { hole: holeOf(screw) } : { slot: slotOf(name) };
    },
    up, out, points, joints, wires,
    holes: Object.fromEntries(screws.map((s) => [holeOf(s), { at: s.at ?? s.position, out: s.out, mm: s.mm ?? s.length }])),
    port: { at: shell.mounts.charge_port.at, out: shell.mounts.charge_port.normal },
    buttons: Object.fromEntries(Object.entries(BUTTONS).filter(([, m]) => shell.mounts[m]).map(([id, m]) => [id, { at: shell.mounts[m].at, out: shell.mounts[m].normal }])),
    testOn: { 'battery+': 'battery', 'battery-': 'battery' }, contacts: pins,
    test: {
      'battery+': pins[0], 'battery-': pins[1], 'board.battery+': test('main_board_cn1_pin_1'), 'board.battery-': test('main_board_cn1_pin_2'),
      'driver:a': test('driver_lead_joint_a1'), 'driver:b': test('driver_lead_joint_a2'), 'port+': test('charge_plus'), 'port-': test('charge_minus'),
    },
  };
}
/** The slot of a shell part, from the modeller's own list of parts. */
const slotFrom = (list) => (name) => list.find((p) => isPiece(name, p.name))?.sheetId ?? 'case';

export const speakerModels = {
  ...Object.fromEntries(['mango', 'samwich'].flatMap((maker) => Object.entries(names.companies[maker].devices).map(([model, named]) => [`phn_${maker}_${model}`, {
    label: named.short,
    async load() {
      const [{ phoneWorldModel }, { spec }] = await Promise.all([import('../models/phones/repair-plan.js'), import(`../models/phones/specs/${model}.js`)]);
      const world = phoneWorldModel(spec); // mid: without solder crumbs too small to see, half the triangles
      return { ...world, build: (o) => world.build({ ...o, mid: true }), revisions: {}, spin: world.up[2] < 0 ? Math.PI : 0 }; // a phone that lies on its face has to be turned round // the bottom edge, with its two screws, towards him
    },
  }]))),
  spk_nibble2: {
    label: names.companies.jabble.devices.nibble2.short,
    async load() {
      const [{ buildNibble2 }, { parts: shell }, { buildNibble2Insides }, { FAULTS }, inner] = await Promise.all([
        import('../models/speakers/nibble2.js'), import('../models/speakers/nibble2.parts.js'), import('../models/boards/nibble2.js'), import('../models/boards/insides.js'), import('../models/boards/nibble2.parts.js'),
      ]);
      const make = (parts, screwBoard) => fitted({
        shell: { ...shell, screws: shell.screws.map((s) => (s.name === 'screw_board' && screwBoard ? { ...s, at: screwBoard } : s)) }, inner: parts,
        build: buildNibble2, insides: buildNibble2Insides, FAULTS, slotOf: slotFrom(shell.parts), up: FRONT,
        out: { driver: [0, 0, -1], foam_2: UP, case: FRONT },
      });
      return { ...make(inner), revisions: { board_b: make(inner.revisions.board_b, shell.variants.board_b.screw_board) } };
    },
  },
  spk_loudbar_pint: {
    label: names.companies.hanker.devices.loudbarPint.short,
    async load() {
      const [{ buildLoudbarPint }, { parts: shell }, { buildLoudbarPintInsides }, { FAULTS }, inner] = await Promise.all([
        import('../models/speakers/loudbarPint.js'), import('../models/speakers/loudbarPint.parts.js'), import('../models/boards/loudbarPint.js'), import('../models/boards/insides.js'), import('../models/boards/loudbarPint.parts.js'),
      ]);
      return fitted({ shell, inner, build: buildLoudbarPint, insides: buildLoudbarPintInsides, FAULTS, slotOf: slotFrom(shell.parts), up: DOWN, out: { board: UP, switch_cap: UP, button_strip: FRONT, button_rubber: FRONT } });
    },
  },
  spk_big_puck: {
    label: names.companies.mehday.devices.bigPuck.short,
    async load() {
      const [{ buildBigPuck }, shell, { buildBigPuckInsides }, { FAULTS }, inner] = await Promise.all([
        import('../models/speakers/bigPuck.js'), import('../models/speakers/bigPuck.parts.js'), import('../models/boards/bigPuck.js'), import('../models/boards/insides.js'), import('../models/boards/bigPuck.parts.js'),
      ]);
      const slotOf = (name) => name.replace(/^screw_plug_(\d).*/, 'screw_cap_$1').replace(/^driver_.*/, 'driver');
      return fitted({ shell, inner, build: buildBigPuck, insides: buildBigPuckInsides, FAULTS, slotOf: (name) => (/^(screw_cap_\d|driver|grille|gasket|battery_bracket)$/.test(slotOf(name)) ? slotOf(name) : 'case'), up: UP, out: {} });
    },
  },
  spk_square_loop: {
    label: names.companies.mehday.devices.squareLoop.short,
    async load() {
      const [{ buildSquareLoop }, { parts: shell }, { buildSquareLoopInsides }, { FAULTS }, inner] = await Promise.all([
        import('../models/speakers/squareLoop.js'), import('../models/speakers/squareLoop.parts.js'), import('../models/boards/squareLoop.js'),
        import('../models/boards/insides.js'), import('../models/boards/squareLoop.parts.js'),
      ]);
      const corner = Object.fromEntries(['tl', 'tr', 'bl', 'br'].map((k, i) => [k, i + 1])), BACK = [0, 0, -1];
      const plug = inner.plugs.find((p) => p.joint === 'battery'), solder = (joint) => inner.solder.filter((s) => s.joint === joint).map((s) => s.position);
      const line = (joint) => inner.cables.find((c) => c.joint === joint).wires[0].points;
      const pins = between(plug.position, [1, 0, 0], plug.pitch / 2), port = ['charge_plus', 'charge_minus'].map((n) => inner.testPoints.find((t) => t.name === n).position);
      const terminals = solder('driver').slice(-2);
      return {
        faults: [...new Set([...Object.keys(shell.faults), ...FAULTS])],
        far: ({ colour }) => buildSquareLoop({ colour, far: true }).parts, // closed, seen from across the room
        build({ faults, colour }) {
          const outer = buildSquareLoop({ colour, faults: faults.filter((f) => shell.faults[f]) });
          const inside = buildSquareLoopInsides({ faults: faults.filter((f) => FAULTS.includes(f)), skip: ['battery_foam'] }); // the shell has the foam pad
          return [...outer.parts, ...inside.parts];
        },
        /** -> { slot } | { hole } | { joint, plug: true for the plug itself } */
        belongs({ name, unit }) {
          if (unit === 'battery_lead_plug') return { joint: 'battery', plug: true };
          if (unit === 'battery_lead' || unit === 'driver_lead') return { joint: unit.slice(0, -5) };
          if (unit) return { slot: unit === 'main_board' ? 'board' : unit };
          const at = name.split('_').at(-1);
          if (name.startsWith('screw_back')) return { hole: `back_${corner[at]}` };
          if (name.startsWith('screw_battery')) return { hole: at === 'left' ? 'battery_1' : 'battery_2' };
          if (name.startsWith('plug_cap')) return { slot: `plug_cap_${corner[at]}` };
          if (name.startsWith('battery_bracket')) return { slot: 'battery' };
          if (name === 'foam_pad') return { slot: 'battery_foam' };
          if (/^(back_plate|rating_label|old_glue)/.test(name)) return { slot: 'back' };
          if (name.startsWith('driver')) return { slot: 'driver' };
          return { slot: /loop/.test(name) ? 'loop' : 'case' };
        },
        up: BACK, // the side that looks up when it is put down for work
        out: { back: BACK, board: BACK, battery: [0, 0, 1], battery_foam: [0, 0, 1], driver: BACK, loop: [-1, 0, 0], case: BACK, ...Object.fromEntries([1, 2, 3, 4].map((i) => [`plug_cap_${i}`, BACK])) },
        holes: Object.fromEntries(shell.screws.map((s, i) => [i < 4 ? `back_${i + 1}` : `battery_${i - 3}`, { at: s.at, out: s.out, mm: s.mm }])),
        points: { back: shell.clips.map((c) => c.at) }, // a part without its own list is pried at its middle
        joints: { battery: { at: plug.position, out: plug.out, free: plug.free }, driver: { at: terminals[0], out: BACK, free: 4 } },
        // what each end of a wire is fixed to, along its line
        wires: { battery: { ends: ['battery', 'plug'], line: line('battery') }, driver: { ends: ['board', 'driver'], line: line('driver') } },
        port: { at: shell.mounts.charge_port.at, out: shell.mounts.charge_port.normal },
        buttons: Object.fromEntries([['power', 'power'], ['volume down', 'volume_down'], ['play/pause', 'play'], ['volume up', 'volume_up']].map(([id, k]) => [id, { at: shell.mounts[`switch_${k}`].at, out: [0, 1, 0] }])),
        testOn: { 'battery+': 'battery', 'battery-': 'battery' }, // test points that go along with a plug, not with the part
        contacts: pins, // on the battery's plug: bare battery metal: a metal tool near it shorts it
        test: { 'battery+': pins[0], 'battery-': pins[1], 'board.battery+': pins[0], 'board.battery-': pins[1], 'driver:a': terminals[0], 'driver:b': terminals[1], 'port+': port[0], 'port-': port[1] },
      };
    },
  },
};
