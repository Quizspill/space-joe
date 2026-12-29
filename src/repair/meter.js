// The cheap multimeter: probes on two points in, a reading out. Pure: the same call always gives the same answer.
import { batteryVolts, contact, covers, planFor, powerOf, slotsOfType, unitIn, wireWhole } from './device.js';

/**
 * Points the probes can touch right now: [{ id, slot, say }].
 *   battery+ battery-          the battery's own plug (battery_1+ and so on with two of them)
 *   board.battery+ / -         the battery socket on the board
 *   driver:a driver:b          the two terminals of a driver
 *   driver.plug:a / :b         the plug at the other end of its wires
 *   port+ port-                behind the charge port
 */
export function testPoints(r, dev) {
  const plan = planFor(dev), out = [], open = (under) => !covers(dev, under).length;
  const add = (slot, say, ...ids) => ids.forEach((id) => out.push({ id, slot, say }));
  for (const slot of slotsOfType(plan, 'battery')) {
    if (!unitIn(r, dev, slot)) continue;
    if (open(plan.joints[slot].under)) {
      add(slot, 'battery plug', `${slot}+`, `${slot}-`);
      if (dev.slots.board.unit) add('board', 'battery socket on the board', `board.${slot}+`, `board.${slot}-`);
    }
  }
  for (const slot of slotsOfType(plan, 'driver')) {
    if (!unitIn(r, dev, slot)) continue;
    if (dev.slots[slot].state !== 'attached' || open(plan.joints[slot].under)) add(slot, 'driver terminals', `${slot}:a`, `${slot}:b`);
    if (plan.joints[slot].kind === 'plug' && open(plan.joints[slot].under)) add(slot, 'driver plug', `${slot}.plug:a`, `${slot}.plug:b`);
  }
  const host = dev.slots[plan.port];
  if (host.unit && (host.state !== 'attached' || open(plan.parts[plan.port].under))) add(plan.port, 'behind the charge port', 'port+', 'port-');
  return out;
}

const OPEN = { text: 'OL', unit: '', beep: false };

/**
 * mode: 'volts' | 'ohms' | 'beep'. red and black: point ids or null (in the air). steady: 0 to 1, how still the probes are held.
 * noise: -1 to 1, a new number for every reading. Returns { text, unit, beep }.
 * It can mislead, like the real thing: a tired battery shows good volts at rest, a sleeping one shows 0, a driver measured while
 * it is plugged in reads too low, a scratching driver reads fine, and "beep" also beeps through a good driver.
 */
export function measure({ r, dev, T, mode, red, black, steady = 1, noise = 0 }) {
  const plan = planFor(dev), meter = r.tools.meter;
  const slipped = steady < 0.4 && noise > steady * 2 - 1; // the probe keeps losing the contact
  const touching = red && black && red !== black && !slipped;
  if (mode === 'volts') {
    const at = (id) => { // { net, volts }: volts only compare inside the same net
      if (!touching || !id) return null;
      const [, socket, slot, sign] = /^(board\.)?(battery(?:_\d)?)([+-])$/.exec(id) ?? [];
      if (slot) {
        const battery = unitIn(r, dev, slot), rest = battery ? batteryVolts(battery, plan, T).rest : 0;
        const joined = contact(r, dev, slot, T) > 0, power = powerOf(r, dev, T);
        const wire = battery && wireWhole(r, dev, slot);
        const charger = power.cable && power.board ? 4.12 * plan.sheet.battery.volts / 3.7 : 0;
        const volts = socket ? (joined ? rest : charger) : wire ? rest : 0;
        return { net: slot, volts: sign === '+' ? volts : 0 };
      }
      if (id.startsWith('port')) return { net: 'port', volts: id === 'port+' && powerOf(r, dev, T).cable ? T.power.usb : 0 };
      return { net: id.split(/[:.]/)[0], volts: 0 };
    };
    const a = at(red), b = at(black);
    // different nets have no common ground here, so the meter only shows a little ghost voltage
    let volts = a && b && a.net === b.net ? a.volts - b.volts : 0.03 * Math.abs(noise);
    if (meter.battery < 0.2) volts *= 1.08; // an old battery in the meter makes it read high
    volts = volts * (1 + meter.offset) + 0.01 * noise * (1 + 4 * (1 - steady));
    return { text: volts.toFixed(2).replace('-0.00', '0.00'), unit: 'V', beep: false };
  }
  const ohms = touching ? resistance(r, dev, plan, T, red, black, noise) : Infinity;
  if (!(ohms < 2000)) return { ...OPEN, unit: 'Ω' };
  const shown = Math.max(0, ohms + 0.3 + 0.1 * noise + (1 - steady) * Math.abs(noise) * 2); // 0.3 is the meter's own leads
  return { text: shown.toFixed(1), unit: 'Ω', beep: mode === 'beep' && shown < 30 };
}

function resistance(r, dev, plan, T, red, black, noise) {
  const parse = (id) => { const m = /^(driver(?:_\d)?)(\.plug)?:([ab])$/.exec(id); return m && { slot: m[1], plug: Boolean(m[2]), side: m[3] }; };
  const p = parse(red), q = parse(black);
  if (!p || !q || p.slot !== q.slot) return Infinity; // ohms on a battery or a live board tell nothing: the meter shows OL
  const unit = unitIn(r, dev, p.slot), joined = contact(r, dev, p.slot, T) > 0;
  const wire = unit.wire !== 'ok' ? Infinity : dev.joints[p.slot].crust > 0.5 ? 60 + 55 * noise : 0.1;
  const coil = unit.coil === 'open' ? Infinity : plan.sheet.drivers.ohms * 0.88;
  if (p.side === q.side) return p.plug === q.plug ? 0 : wire; // along one wire
  const path = coil + (p.plug ? wire : 0) + (q.plug ? wire : 0);
  return joined ? 1 / (1 / path + 1 / 6) : path; // still plugged in: the amplifier chip joins in and pulls it down
}
