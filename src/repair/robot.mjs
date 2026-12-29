// A scripted hand for the tests. It only uses the public API with mouse-like input, so what it can do, a player can do.
import { createGame } from '../core/game.js';
import { config } from '../config/start-values.js';
import { names } from '../data/names.js';
import { createRepair } from './repair.js';

export const DT = 1 / 30;
const storage = { read: async () => ({}), write: async () => {} };

export function setup(seed, { hour = 8 } = {}) {
  const game = createGame({ config, names, storage });
  game.newGame();
  game.state.clock.minute = hour * 60;
  const repair = createRepair({ game });
  repair.newGame(seed);
  return { game, repair, robot: createRobot(game, repair) };
}

export function createRobot(game, repair) {
  const log = []; // every frame that had an event: { event, tintBefore }
  let tintSeen = 0, dangerSeen = 0;
  const R = () => game.state.repair, dev = () => R().devices[R().benchDevice], plan = () => repair.plan(dev().id);
  const frame = (input) => {
    game.step(DT);
    if (game.clock.isExhausted) robot.sleep(); // the job stays on the table overnight
    const f = repair.update(DT, input);
    for (const event of f.events) log.push({ event, tintBefore: tintSeen, dangerBefore: dangerSeen });
    tintSeen = Math.max(tintSeen, f.tint);
    dangerSeen = Math.max(dangerSeen, f.danger);
    return f;
  };
  const robot = {
    log, frame,
    /** Holds something and feeds it input until `done(feedback)` or the time is up. Returns the last feedback. */
    act(action, target, options, input, done, seconds = 20) {
      tintSeen = 0; dangerSeen = 0;
      const start = repair.hold(action, target, options);
      if (!start.ok) throw new Error(`${dev()?.sheet}: ${action} ${JSON.stringify(target)} refused: ${start.reason} ${start.by ?? ''}`);
      let f = null;
      for (let i = 0; i < seconds / DT; i++) {
        f = frame(typeof input === 'function' ? input(f, i) : input);
        if (done?.(f)) { repair.release(); return f; }
      }
      repair.release();
      if (done) throw new Error(`${dev().sheet}: ${action} ${JSON.stringify(target)} never got done (${f.feel}, ${f.risk} ${f.danger.toFixed(2)})`);
      return f;
    },
    sleep() {
      game.clock.passNight();
    },
    bench(id) { repair.toBench(id); },

    // ---- a good hand: slow, straight, right bit, backs off when the picture turns red ----
    unscrew(hole) {
      const screw = R().screws[dev().holes[hole].screw];
      repair.takeBit(screw.head >= 0.75 ? 'SL3' : screw.drive);
      let back = 0, tries = 0;
      robot.act('turn', { hole }, {}, (f) => {
        if (back > 0) back--; else if (f && f.danger > 0.82) { back = 4; tries++; }
        return { turn: back ? -0.05 : tries > 3 ? 0.03 : 0.12, press: 0.55, tilt: 0 };
      }, () => dev().holes[hole].screw === null, 90);
      repair.putScrew(`${screw.from}.${screw.hole}`, 'tray');
    },
    screwIn(hole) {
      const { screws } = R(), group = plan().holes[hole].group;
      const id = [`${dev().id}.${hole}`, ...Object.keys(screws)].find((s) => screws[s] && ['tray', 'mat'].includes(screws[s].where) && screws[s].hole.replace(/_\d+$/, '') === group && screws[s].from === dev().id);
      if (!id) return;
      const put = repair.startScrew(id, hole);
      if (!put.ok) throw new Error(`${dev().sheet} ${hole}: ${put.reason}`);
      robot.tighten(hole);
    },
    tighten(hole) {
      const state = dev().holes[hole];
      const screw = R().screws[state.screw];
      if (state.strip >= 0.5 || state.tight >= 0.6) return;
      repair.takeBit(screw.head >= 0.75 ? 'SL3' : screw.drive);
      robot.act('turn', { hole }, {}, { turn: -0.12, press: 0.55, tilt: 0 }, () => state.tight >= 0.6, 60);
    },
    freePoints(slot) {
      const { bond } = plan().parts[slot], s = dev().slots[slot];
      if (!bond) return;
      const { angle } = repair.tuning.bonds[bond.kind], pouch = R().units[s.unit].type === 'battery';
      s.points.forEach((p, point) => {
        if (p > 0.05) robot.act('pry', { slot, point }, { tool: 'pry_tool' }, (f) => ({ force: pouch ? (f?.danger > 0.75 ? 0.36 : 0.42) : f?.danger > 0.72 ? 0.45 : 0.56, angle }), () => s.points[point] <= 0.05, 60);
      });
    },
    /** Gets a part out of the way: everything over it, its screws, its clips, then lift. */
    open(slot) {
      const p = plan(), s = dev().slots[slot];
      if (s.unit === null || s.state !== 'attached') return;
      p.parts[slot].under.forEach(robot.open);
      robot.batteryOff();
      for (const [hole, h] of Object.entries(p.holes)) {
        if (h.part !== slot || h.inside || dev().holes[hole].screw === null) continue;
        if (h.afterBond) robot.freePoints(slot);
        h.under.forEach(robot.open);
        robot.unscrew(hole);
      }
      if (p.parts[slot].bond && p.parts[slot].bond.kind !== 'fit') robot.freePoints(slot);
      robot.act('lift', { slot }, {}, (f, i) => ({ pull: 0.4, tilt: 0, mm: s.points.some((x) => x > 0.05) ? 0 : Math.min(14, i * 0.5) }), () => s.state !== 'attached');
    },
    /** Pulls the battery plugs as soon as they can be reached. */
    batteryOff() {
      for (const [id, j] of Object.entries(plan().joints)) {
        if (/^battery/.test(id) && j.kind !== 'solder' && dev().joints[id].seat > 0 && j.under.every((u) => dev().slots[u].state !== 'attached')) robot.unplug(id);
      }
    },
    unplug(joint) {
      const j = plan().joints[joint], state = dev().joints[joint];
      if (state.seat <= 0 || R().units[dev().slots[j.from].unit]?.wire !== 'ok') return;
      j.under.forEach(robot.open);
      if (state.seat <= 0) return;
      if (j.kind === 'ribbon') robot.act('latch', { joint }, {}, { flip: 1 }, () => state.latch === 'open');
      robot.act('unplug', { joint }, { grip: 'plug' }, { pull: 0.5, angle: 3 }, () => state.seat <= 0);
    },
    plug(joint) {
      const j = plan().joints[joint], state = dev().joints[joint];
      if (j.kind === 'solder' || j.kind === 'contacts' || state.seat >= 1 || !dev().slots[j.from].unit || !dev().slots[j.to].unit || R().units[dev().slots[j.from].unit].wire !== 'ok' || R().units[dev().slots[j.to].unit].bent[joint] > 0.5) return;
      if (R().units[dev().slots[j.from].unit].type === 'battery' && dev().wetUntil > R().now) { robot.sleep(); frame(null); }
      if (j.kind === 'ribbon') robot.act('latch', { joint }, {}, { flip: 1 }, () => state.latch === 'open');
      robot.act('plugin', { joint }, {}, { push: 0.6, angle: 2 }, () => state.seat >= 1);
      if (j.kind === 'ribbon') robot.act('latch', { joint }, {}, { flip: 0 }, () => state.latch === 'shut');
    },
    /** Takes a part right out, off all its cables. */
    take(slot) {
      robot.open(slot);
      for (const [id, j] of Object.entries(plan().joints)) if ((j.from === slot || j.to === slot) && j.kind !== 'solder' && j.kind !== 'contacts') robot.unplug(id);
      if (dev().slots[slot].state !== 'removed') throw new Error(`${dev().sheet}: ${slot} is still ${dev().slots[slot].state}`);
    },
    put(slot, unit) {
      robot.act('place', { slot }, unit ? { unit } : {}, { offset: 0.3, tilt: 1, press: 0.45 }, () => dev().slots[slot].state === 'attached');
    },
    glueDown(slot) {
      const s = dev().slots[slot], { bond } = plan().parts[slot];
      if (!bond) return;
      const pouch = R().units[s.unit].type === 'battery';
      s.points.forEach((p, point) => { if (p < 0.5 && !s.broken[point]) robot.act('press', { slot, point }, { glue: true }, { force: pouch ? 0.3 : 0.55 }, (f) => f.feel === 'snug'); });
    },
    /** Puts everything back, inside first. */
    closeUp() {
      const p = plan(), busy = new Set();
      const under = (slot) => {
        for (const h of Object.values(p.holes)) if (h.under.includes(slot) && h.part !== slot) close(h.part); // its screws sit under this one
        for (const s of Object.keys(p.parts)) if (p.parts[s].under.includes(slot) && dev().slots[s].state !== 'attached') close(s);
        for (const [id, j] of Object.entries(p.joints)) if (j.under.includes(slot)) robot.plug(id);
        for (const [hole, h] of Object.entries(p.holes)) if (h.under.includes(slot)) screwDown(hole);
      };
      const screwDown = (hole) => {
        const h = p.holes[hole], state = dev().holes[hole];
        if (dev().slots[h.part].state !== 'attached' || h.under.some((u) => dev().slots[u].state === 'attached')) return;
        if (state.screw === null && !state.snapped) robot.screwIn(hole); else if (state.screw && state.tight < 0.3 && !(h.afterBond && dev().slots[h.part].points.some((x) => x > 0.05))) robot.tighten(hole);
      };
      const close = (slot) => {
        if (busy.has(slot) || dev().slots[slot].state === 'attached' || dev().slots[slot].unit === null) return;
        busy.add(slot);
        under(slot);
        robot.put(slot);
        for (const hole of Object.keys(p.holes)) if (p.holes[hole].part === slot) screwDown(hole);
        robot.glueDown(slot);
      };
      Object.keys(p.parts).forEach(close);
    },
    /** Plugs the charging cable in for a while, for a battery that sleeps. */
    wake() {
      const asleep = () => Object.values(dev().slots).some((s) => s.unit && R().units[s.unit].asleep);
      if (!asleep()) return;
      robot.act('cable', {}, {}, { push: 0.6 }, () => dev().port.cable);
      for (let i = 0; i < 20 / DT && asleep(); i++) frame(null);
      repair.unplugCable();
    },
    rubClean(target, tool, done) { robot.act('clean', target, { tool }, { mm: 6, force: 0.4 }, done, 60); },

    /** Fixes one real fault the way the sheet says. Parts come from `donor`. */
    fix({ type, at }, donor) {
      const p = plan(), d = dev(), unit = (slot) => R().units[d.slots[slot].unit];
      const swap = (slot) => {
        const mine = d.id;
        robot.take(slot);
        robot.bench(donor);
        robot.take(slot);
        const { unit: id } = R().devices[donor].slots[slot];
        robot.bench(mine);
        const swapped = repair.swapIn(slot, id);
        if (!swapped.ok) throw new Error(`${dev().sheet}: ${slot} ${swapped.reason}`);
      };
      const joint = p.joints[at];
      if (type === 'port_dirt') robot.rubClean({ port: true }, 'toothpick', () => unit(p.port).dirt <= 0);
      else if (type === 'loose_plug' && joint.kind === 'contacts') { robot.open(joint.from); robot.rubClean({ joint: at }, 'toothpick', () => !unit(joint.to).bent[at]); } else if (type === 'loose_plug') { joint.under.forEach(robot.open); if (d.joints[at].seat > 0) robot.plug(at); } else if (type === 'corrosion' && joint && at !== p.port) corroded(at);
      else if (type === 'corrosion') {
        if (unit(p.port).crust > 0) robot.rubClean({ port: true }, 'swab', () => unit(p.port).crust <= 0);
        for (const id of Object.keys(p.joints)) if (d.joints[id].crust > 0.3) corroded(id);
      } else if (type === 'worn_buttons' && Object.values(unit(p.buttons.host).buttons).includes('sticky')) { p.buttons.under.forEach(robot.open); robot.batteryOff(); robot.rubClean({ buttons: true }, 'swab', () => !Object.values(unit(p.buttons.host).buttons).includes('sticky')); } else if (type === 'rattle' && unit('grille').grit > 0.3) robot.rubClean({ slot: 'grille' }, 'swab', () => unit('grille').grit <= 0);
      else if ((type === 'rattle' || type === 'worn_seal') && p.parts[at]?.bond) { p.parts[at].under.forEach(robot.open); if (d.slots[at].state === 'attached') robot.glueDown(at); } else if (type === 'rattle') {
        for (const [hole, h] of Object.entries(p.holes)) if (h.group === at && d.holes[hole].screw) { h.under.forEach(robot.open); robot.tighten(hole); }
      } else if (type === 'worn_seal' && !unit(at).torn) { p.parts[at].under.forEach(robot.open); robot.open(at); robot.put(at); } else if (type === 'dead_battery') Object.keys(p.parts).filter((x) => p.parts[x].type === 'battery' && unit(x).health < 0.6).forEach(swap);
      else swap(at);
      function corroded(id) {
        const j = p.joints[id];
        j.under.forEach(robot.open);
        if (j.kind === 'contacts') robot.open(j.from); else robot.unplug(id);
        robot.rubClean({ joint: id }, 'swab', () => d.joints[id].crust <= 0);
      }
    },
  };
  return robot;
}
