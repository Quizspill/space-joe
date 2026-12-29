// Which finished 3D model belongs to which speaker sheet, and which model part is which part, screw or plug of the repair rules.
// Points in millimetres in the model's own space. A new speaker = one entry here; add its id to readySpeakers when shell and insides fit.
import { names } from '../data/names.js';

/** Sheet ids whose shell AND insides are finished and fit together. Only these can turn up in a new game. */
export const readySpeakers = [];

const between = (p, axis, mm) => [1, -1].map((s) => p.map((v, k) => v + axis[k] * s * mm));

export const speakerModels = {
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
