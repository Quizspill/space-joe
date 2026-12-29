// node src/repair/repair.test.mjs    What can go wrong, and that it always warns first. Whole repairs are in jobs.test.mjs
import assert from 'node:assert/strict';
import { repairTuning as T } from './tuning.js';
import { bitFit } from './actions.js';
import { behaviour, canSwap, contact, isLive, look, problems, tethers, works } from './device.js';
import { circleTurn, handDrift, leverPull, warningTint } from './gestures.js';
import { buildDevice, faultOptions, newRepairState, startingJobs } from './instance.js';
import { measure, testPoints } from './meter.js';
import { fits, planOf, sheets } from './mechanics.js';
import { checkRepairState } from './save.js';
import { DT, setup } from './robot.mjs';

const near = (a, b, d = 1e-9) => assert.ok(Math.abs(a - b) <= d, `${a} is not about ${b}`);

/** A game with one flawless speaker on the table, so each test makes its own trouble. */
function table(sheet, { hour = 8, revision = null } = {}) {
  const s = setup(1, { hour }), r = s.game.state.repair;
  Object.assign(r, { ...newRepairState(1), now: r.now });
  const dev = buildDevice(r, 'own', sheet, revision, 'coal');
  r.benchDevice = 'own';
  const unit = (slot) => r.units[dev.slots[slot].unit];
  return { ...s, r, dev, unit };
}
/** Does one careless thing. The mistake must happen, and the red tint must have been there before it, for more than one frame. */
function mistake(t, type, action, target, options, input, seconds = 20) {
  const start = t.repair.hold(action, target, options);
  assert.ok(start.ok, `${action} refused: ${start.reason}`);
  let red = 0;
  for (let i = 0; i < seconds / DT; i++) {
    const f = t.robot.frame(typeof input === 'function' ? input(i) : input);
    const event = f.events.find((e) => e.type === type);
    if (event) { assert.ok(red >= 3, `${type}: only ${red} red frames before it`); t.repair.release(); return event; }
    if (f.tint > 0) red++;
    assert.ok(f.danger >= 0 && f.danger <= 1 && f.tint >= 0 && f.tint <= 1);
  }
  assert.fail(`${type} never happened`);
}
/** The same hand, but it backs off when it sees red. The mistake must not happen. */
function careful(t, type, action, target, options, input, seconds = 8) {
  assert.ok(t.repair.hold(action, target, options).ok);
  let calm = 0;
  for (let i = 0; i < seconds / DT; i++) {
    const f = t.robot.frame(calm > 0 ? null : typeof input === 'function' ? input(i) : input);
    assert.ok(!f.events.some((e) => e.type === type), `${type} happened although the hand backed off`);
    calm = f.tint > 0.05 ? 20 : calm - 1;
  }
  t.repair.release();
}

// ---- The hand ----
{
  const c = { x: 100, y: 100 };
  near(circleTurn(c, { x: 150, y: 100 }, { x: 100, y: 50 }), Math.PI / 2);     // up from the right = anticlockwise = loosens
  near(circleTurn(c, { x: 150, y: 100 }, { x: 100, y: 150 }), -Math.PI / 2);
  near(circleTurn(c, { x: 50, y: 101 }, { x: 50, y: 99 }), -0.04, 1e-3);       // no jump where the angle wraps around
  assert.equal(circleTurn(c, { x: 101, y: 100 }, { x: 99, y: 100 }), 0, 'the middle of the screw does nothing');
  const pull = leverPull({ x: 0, y: 0 }, { x: 0, y: -110 }, 60);
  near(pull.force, 0.5); near(pull.angle, 30);
  near(handDrift(5, 0, 0, T).x, 0); // a rested hand does not drift
  const widest = (tired) => Math.max(...Array.from({ length: 200 }, (_, i) => Math.abs(handDrift(i / 7, tired, 0, T).x)));
  assert.ok(widest(1) > widest(0.5) && widest(1) <= T.hands.driftMm);
}

// ---- The red tint: later and fainter for a beginner, never gone ----
{
  const tint = (danger, o = {}) => warningTint(danger, o, T);
  assert.equal(tint(0.4), 0);
  assert.ok(tint(0.4, { steadiness: 1 }) > 0, 'an expert sees it earlier');
  assert.ok(tint(0.9, { steadiness: 1 }) > tint(0.9) && tint(0.9) > tint(0.7));
  assert.ok(tint(0.9, { tiredness: 1 }) < tint(0.9), 'harder to notice when tired');
  for (const setting of [0, -5, NaN, 'x', undefined]) assert.ok(tint(0.86, { setting, tiredness: 1 }) > 0.05, 'can never be switched off');
}

// ---- Bits and screws ----
{
  assert.equal(bitFit('T6', 'T6', 0, T), 1);
  assert.ok(bitFit('PH0', 'PH1', 0, T) > bitFit('PH00', 'PH1', 0, T));
  assert.equal(bitFit('TRI1', 'PH1', 0, T), 0);
  assert.equal(bitFit(null, 'PH1', 0, T), 0);
  assert.equal(bitFit('SL3', 'T6', 0, T), 0);
  assert.ok(bitFit('SL3', 'T6', 1, T) > 0, 'a flat bit can be wedged into a stripped head');

  const t = table('spk_nibble2');
  t.robot.open('grille');
  assert.equal(t.repair.hold('turn', { hole: 'board' }).reason, 'covered');
  t.repair.takeBit(null);
  assert.equal(t.repair.hold('turn', { hole: 'front_1' }).reason, 'no_bit');
  t.repair.takeBit('TRI1');
  assert.equal(t.repair.hold('turn', { hole: 'front_1' }).reason, 'wrong_bit');
  t.robot.unscrew('front_1');
  assert.equal(t.r.screws['own.front_1'].where, 'tray');
  assert.equal(t.r.screws['own.front_1'].label, 'front_1', 'the tray remembers where it came from');
  assert.ok(t.r.screws['own.front_1'].head < 0.05 && t.r.tools.bits.T6 > 0.95, 'a careful hand hardly wears anything');

  // wrong bit: slips again and again until the head is round
  t.repair.takeBit('PH0');
  mistake(t, 'slip', 'turn', { hole: 'front_2' }, {}, { turn: 0.12, press: 0.55, tilt: 0 });
  mistake(t, 'head_stripped', 'turn', { hole: 'front_2' }, {}, { turn: 0.12, press: 0.55, tilt: 0 }, 60);
  assert.equal(t.r.screws['own.front_2'].head, 1);
  assert.ok(t.r.tools.bits.PH0 < 0.9, 'the soft bit suffers too');
  assert.ok(look(t.r, t.dev, T).some((x) => x.id === 'stripped:front_2'));
  t.robot.unscrew('front_2'); // with the flat bit

  // right bit, far too much pressure
  t.repair.takeBit('T6');
  careful(t, 'slip', 'turn', { hole: 'front_3' }, {}, { turn: 0.02, press: 1, tilt: 0 });
  mistake(t, 'slip', 'turn', { hole: 'front_3' }, {}, { turn: 0.02, press: 1, tilt: 0 });
  assert.ok(t.r.screws['own.front_3'].head > 0.2);

  // a worn-out bit slips where a good one holds
  t.r.tools.bits.T6 = 0;
  t.r.screws['own.front_4'].head = 0.3;
  mistake(t, 'slip', 'turn', { hole: 'front_4' }, {}, { turn: 0.12, press: 0.55, tilt: 0.2 });
}
{ // a rusted screw: force snaps it, rocking it back and forth gets it out
  const rusty = () => { const t = table('spk_nibble2'); t.robot.open('grille'); t.r.screws['own.front_1'].rust = 0.7; t.repair.takeBit('T6'); return t; };
  const t = rusty();
  mistake(t, 'screw_snapped', 'turn', { hole: 'front_1' }, {}, { turn: 0.1, press: 0.6, tilt: 0 });
  assert.ok(t.dev.holes.front_1.snapped && t.dev.holes.front_1.screw === null);
  assert.equal(t.repair.startScrew.call(null, 'own.front_2', 'front_1').ok, false);
  const u = rusty();
  u.robot.unscrew('front_1');
  assert.ok(!u.dev.holes.front_1.snapped && !u.dev.damage.length);
}

// ---- Putting screws back ----
{
  const t = table('spk_square_loop');
  for (let i = 1; i <= 4; i++) t.robot.open(`plug_cap_${i}`);
  t.robot.unscrew('back_1');
  t.repair.startScrew('own.back_1', 'back_1');
  careful(t, 'overtightened', 'turn', { hole: 'back_1' }, {}, { turn: -0.12, press: 0.55, tilt: 0 }, 15);
  assert.ok(t.dev.holes.back_1.tight > T.screw.snug);
  mistake(t, 'overtightened', 'turn', { hole: 'back_1' }, {}, { turn: -0.12, press: 0.55, tilt: 0 });
  assert.equal(t.unit('case').cracks, 1);
  assert.ok(t.dev.holes.back_1.strip >= 0.5);
}
{ // a longer screw from somewhere else goes in, and pushes through
  const t = table('spk_wedge3');
  t.robot.open('cap_2'); t.robot.open('bottom');
  t.robot.unscrew('board_1');
  t.repair.startScrew('own.bottom_1', 'board_1');
  mistake(t, 'long_screw_damage', 'turn', { hole: 'board_1' }, {}, { turn: -0.12, press: 0.55, tilt: 0 }, 60);
  assert.ok(t.unit('board').dead);
  // a short one in a long hole never gets tight, so it rattles later
  t.repair.startScrew('own.board_1', 'bottom_1');
  assert.equal(t.repair.startScrew('own.board_1', 'bottom_1').ok, false, 'the part is not in place');
}
{ // screws that lie on the bare mat can roll away, the ones in the tray never do
  const lost = (where) => {
    const t = table('spk_rumble_loaf');
    t.robot.open('grille');
    for (let i = 1; i <= 14; i++) { t.robot.unscrew(`frame_${i}`); t.repair.putScrew(`own.frame_${i}`, where); }
    t.robot.open('baffle'); t.robot.open('board');
    t.robot.closeUp();
    return { count: Object.values(t.r.screws).filter((s) => s.where === 'lost').length, warnings: t.repair.finishWarnings('own') };
  };
  const mat = lost('mat');
  assert.ok(mat.count > 0);
  assert.ok(mat.warnings.some((w) => /left over/.test(w)));
  assert.deepEqual(lost('tray'), { count: 0, warnings: [] });
}

// ---- Prying ----
{
  const t = table('spk_nibble2'), good = { force: 0.55, angle: 30 };
  const f = t.robot.act('pry', { slot: 'grille', point: 0 }, {}, good, () => t.dev.slots.grille.points[0] === 0);
  assert.ok(f.danger < 0.85 && !t.unit('grille').cracks);
  careful(t, 'part_cracked', 'pry', { slot: 'grille', point: 1 }, {}, { force: 1, angle: 30 });
  t.dev.slots.grille.points[1] = 0.95;
  mistake(t, 'part_cracked', 'pry', { slot: 'grille', point: 1 }, {}, { force: 1, angle: 30 });            // too much force
  mistake(t, 'part_cracked', 'pry', { slot: 'grille', point: 2 }, {}, { force: 0.55, angle: 85 });         // the wrong angle
  mistake(t, 'part_cracked', 'pry', { slot: 'grille', point: 3 }, { tool: 'screwdriver' }, { ...good, force: 0.6 }); // metal on plastic
  assert.deepEqual(t.dev.slots.grille.broken.slice(0, 4), [false, true, true, true]);
  assert.equal(t.repair.hold('press', { slot: 'grille', point: 1 }).reason, 'broken');
  mistake(t, 'part_cracked', 'lift', { slot: 'grille' }, {}, { pull: 0.9, mm: 0 });                         // yanked off with clips still on
}
{ // the battery: gentle works, force punctures it, and a swollen one sooner
  const open = () => { const t = table('spk_nibble2'); t.robot.take('board'); return t; };
  const t = open();
  t.robot.take('battery');
  assert.ok(!t.unit('battery').pierced);
  const u = open();
  mistake(u, 'battery_punctured', 'pry', { slot: 'battery', point: 0 }, {}, { force: 0.75, angle: 10 });
  assert.ok(u.unit('battery').pierced && u.dev.injury);
  assert.equal(u.repair.behaviour('own').smell, 'burnt');
  const v = open(), w = open();
  w.unit('battery').swollen = 0.8;
  const danger = (x) => { x.repair.hold('pry', { slot: 'battery', point: 0 }); return x.robot.frame({ force: 0.35, angle: 10 }).danger; };
  assert.ok(danger(w) > danger(v));
}

// ---- Cables ----
{
  const t = table('spk_nibble2');
  t.robot.open('grille');
  for (let i = 1; i <= 4; i++) t.robot.unscrew(`front_${i}`);
  t.robot.act('lift', { slot: 'baffle' }, {}, (f, i) => ({ mm: Math.min(20, i), pull: 0.3 }), () => t.dev.slots.baffle.state === 'loose');
  assert.deepEqual(tethers(t.r, t.dev, 'baffle'), ['driver'], 'it still hangs on the driver cable');
  careful(t, 'wire_torn', 'lift', { slot: 'baffle' }, {}, (i) => ({ mm: i, pull: 0.3 }), 1.4);
  mistake(t, 'wire_torn', 'lift', { slot: 'baffle' }, {}, (i) => ({ mm: i * 2, pull: 0.3 }));
  assert.equal(t.unit('driver').wire, 'torn');
  assert.equal(t.dev.slots.baffle.state, 'removed');
  assert.ok(problems(t.r, t.dev, T).some((p) => p.type === 'torn_wire'));

  mistake(t, 'wire_torn', 'unplug', { joint: 'battery' }, { grip: 'wires' }, { pull: 0.65, angle: 0 });
  assert.equal(t.repair.hold('plugin', { joint: 'battery' }).reason, 'torn');
}
{ // pulling or pushing a plug at an angle bends its pins
  const t = table('spk_nibble2');
  t.robot.open('baffle');
  t.dev.joints.battery.seat = 1;
  mistake(t, 'pins_bent', 'unplug', { joint: 'battery' }, {}, (i) => ({ pull: 0.3, angle: 50 }));
  assert.equal(contact(t.r, t.dev, 'battery', T), 0);
  t.unit('board').bent = {};
  t.dev.joints.battery.seat = 0;
  mistake(t, 'pins_bent', 'plugin', { joint: 'battery' }, {}, { push: 0.7, angle: 20 });
}
{ // a ribbon: latch first
  const t = table('spk_loudbar_pint');
  t.robot.open('base');
  t.dev.joints.button_strip.seat = 1;
  mistake(t, 'wire_torn', 'unplug', { joint: 'button_strip' }, {}, { pull: 0.5, angle: 0 });
  const u = table('spk_loudbar_pint');
  u.robot.open('base');
  u.robot.unplug('button_strip');
  assert.equal(u.unit('button_strip').wire, 'ok');
  u.robot.act('latch', { joint: 'button_strip' }, {}, { flip: 0 }, () => u.dev.joints.button_strip.latch === 'shut');
  assert.equal(u.repair.hold('plugin', { joint: 'button_strip' }).reason, 'latched');
}

// ---- Sparks, water, static ----
{
  const t = table('spk_nibble2');
  t.robot.open('grille');
  t.repair.takeBit('T6');
  for (let i = 1; i <= 4; i++) t.robot.unscrew(`front_${i}`);
  t.robot.act('lift', { slot: 'baffle' }, {}, { mm: 14, pull: 0.3 }, () => t.dev.slots.baffle.state === 'loose'); // the battery is still plugged in or not?
  t.dev.joints.battery.seat = 1;
  const touch = (i) => ({ turn: 0, press: 0, terminalMm: Math.max(0, 14 - i / 4) }); // the tool wanders closer
  careful(t, 'battery_short', 'turn', { hole: 'board' }, {}, touch, 1.8);
  mistake(t, 'battery_short', 'turn', { hole: 'board' }, {}, touch);
  assert.ok(t.dev.injury && t.unit('battery').health < 0.6);

  const u = table('spk_nibble2');
  u.robot.open('baffle');
  assert.ok(isLive(u.r, u.dev, T));
  u.robot.batteryOff();
  assert.ok(!isLive(u.r, u.dev, T), 'no power once the battery plug is out');
  u.repair.hold('turn', { hole: 'board' });
  for (let i = 0; i < 90; i++) assert.equal(u.robot.frame({ turn: 0, press: 0, terminalMm: 0 }).danger, 0, 'no sparks without power');

  // a slip next to a live plug
  const v = table('spk_nibble2');
  v.robot.open('baffle');
  v.dev.joints.battery.seat = 1;
  v.repair.takeBit('PH0');
  mistake(v, 'battery_short', 'turn', { hole: 'board' }, {}, { turn: 0.12, press: 0.55, tilt: 0 });
}
{ // a slip with too much pressure goes through the cone
  const t = table('spk_dangle3');
  t.robot.open('grille');
  t.repair.takeBit('PH1');
  mistake(t, 'cone_torn', 'turn', { hole: 'driver_1' }, {}, { turn: 0.12, press: 0.72, tilt: 0 });
  t.dev.on = true;
  t.dev.joints.driver.seat = 1;
  assert.equal(t.repair.behaviour('own').sound, 'scratchy');
}
{ // still wet from cleaning: wait a night, or it shorts
  const t = table('spk_nibble2');
  t.unit('board').crust = 0.8;
  t.robot.rubClean({ port: true }, 'swab', () => t.unit('board').crust === 0);
  mistake(t, 'battery_short', 'cable', {}, {}, { push: 0.7 });
  const u = table('spk_nibble2');
  u.unit('board').crust = 0.8;
  u.robot.rubClean({ port: true }, 'swab', () => u.unit('board').crust === 0);
  assert.ok(problems(u.r, u.dev, T).some((p) => p.type === 'still_wet'));
  u.robot.sleep(); u.robot.frame(null);
  u.robot.act('cable', {}, {}, { push: 0.7 }, () => u.dev.port.cable);
  assert.ok(works(u.r, u.dev, T));
}
{ // static: only in dry air, warned by the tint, but nobody tells the player that it happened
  const zap = (month, touch) => {
    const t = table('spk_nibble2');
    t.game.state.clock.startDate = `2027-${month}-07`;
    t.robot.open('baffle');
    for (let i = 0; i < 40 / DT; i++) { t.robot.frame(null); if (touch) t.repair.touchMetal(); }
    t.repair.takeBit('T6');
    t.robot.unscrew('board');
    if (touch) t.repair.touchMetal();
    return t;
  };
  const winter = zap('01');
  const event = mistake(winter, 'static_zap', 'lift', { slot: 'board' }, {}, { mm: 1, pull: 0.3 });
  assert.ok(event.silent && !event.say && winter.unit('board').dead);
  for (const t of [zap('06'), zap('01', true)]) { t.robot.open('board'); assert.ok(!t.unit('board').dead); }
}
{ // the charge port
  const t = table('spk_nibble2');
  t.unit('board').dirt = 0.9;
  assert.equal(t.robot.act('cable', {}, {}, { push: 0.5 }, null, 1).feel, 'blocked');
  mistake(t, 'port_bent', 'cable', {}, {}, { push: 0.95 });
  assert.equal(t.unit('board').port, 'angle');
  mistake(t, 'port_bent', 'clean', { port: true }, { tool: 'screwdriver' }, { mm: 0.1, force: 0.6 });
  assert.equal(t.unit('board').port, 'broken');
}
{ // charging a swollen battery gets it hot: the tint shows it without any hand on it
  const t = table('spk_nibble2');
  t.unit('battery').swollen = 0.8;
  t.dev.port.cable = true;
  let red = 0, vented = false;
  for (let i = 0; i < 40 / DT && !vented; i++) { const f = t.robot.frame(null); if (f.tint > 0) red++; vented = f.events.some((e) => e.type === 'battery_punctured'); }
  assert.ok(vented && red > 60);
}

// ---- Tired hands ----
{
  const run = (hour) => {
    const t = table('spk_nibble2', { hour });
    t.robot.open('grille');
    t.r.screws['own.front_1'].head = 0.6;
    t.repair.takeBit('T6');
    let slips = 0, drift = 0, seconds = null;
    for (let i = 0; i < 25 / DT; i++) {
      if (t.dev.holes.front_1.screw && i % 90 === 0) { t.repair.hold('turn', { hole: 'front_1' }); t.dev.holes.front_1.tight = 0.85; t.dev.holes.front_1.turned = 0; t.r.screws['own.front_1'].head = 0.7; }
      const f = t.robot.frame({ turn: i % 90 < 6 ? 0.11 : 0, press: 0.6, tilt: 0 });
      slips += f.events.filter((e) => e.type === 'slip').length;
      if (slips && seconds === null) seconds = i * DT;
      drift = Math.max(drift, Math.abs(f.drift.x));
    }
    return { slips, drift };
  };
  const morning = run(8), night = run(22);
  assert.ok(night.drift > 0.5 && morning.drift < 0.05);
  assert.ok(night.slips > morning.slips, `slips: ${morning.slips} in the morning, ${night.slips} at night`);
  const t = table('spk_nibble2');
  t.game.state.clock.minute = 23 * 60;
  assert.equal(t.repair.hold('lift', { slot: 'grille' }).reason, 'too_tired');
  // no time and no work while the game is paused
  const p = table('spk_nibble2');
  p.dev.on = true;
  const { charge } = p.unit('battery');
  p.game.pause('menu');
  for (let i = 0; i < 100; i++) p.repair.update(DT, null);
  assert.equal(p.unit('battery').charge, charge);
}
{ // skill makes the hand calmer and the warning earlier, it skips nothing
  const t = table('spk_nibble2');
  const see = () => { t.repair.hold('pry', { slot: 'grille', point: 0 }); return t.robot.frame({ force: 0.5, angle: 30 }).tint; };
  assert.equal(see(), 0);
  t.game.state.hooks.electronics_skill.level = 10;
  assert.ok(see() > 0);
}

// ---- The multimeter ----
{
  const t = table('spk_nibble2'), { r, dev } = t;
  const m = (mode, red, black, o = {}) => measure({ r, dev, T, mode, red, black, ...o });
  assert.deepEqual(testPoints(r, dev), [], 'nothing to measure on a closed speaker');
  t.robot.open('baffle');
  const ids = testPoints(r, dev).map((p) => p.id);
  assert.ok(ids.includes('battery+') && ids.includes('driver:a') && ids.includes('port+'));

  t.unit('battery').charge = 1;
  near(Number(m('volts', 'battery+', 'battery-').text), 4.2, 0.07);
  near(Number(m('volts', 'battery-', 'battery+').text), -4.2, 0.07);                     // probes swapped
  Object.assign(t.unit('battery'), { charge: 0.7, health: 0.1 });
  assert.ok(Number(m('volts', 'battery+', 'battery-').text) > 3.7, 'misleading: a dead battery looks fine at rest');
  t.unit('battery').asleep = true;
  near(Number(m('volts', 'battery+', 'battery-').text), 0, 0.02);                        // misleading: 0 V, but only asleep
  Object.assign(t.unit('battery'), { asleep: false, health: 1, charge: 1 });
  r.tools.meter.battery = 0.1;
  assert.ok(Number(m('volts', 'battery+', 'battery-').text) > 4.4, 'a weak battery in the meter reads high');
  r.tools.meter.battery = 0.8;
  assert.ok(Math.abs(Number(m('volts', 'battery+', 'driver:a').text)) < 0.1);
  assert.equal(m('volts', 'battery+', null).beep, false);

  t.dev.joints.driver.seat = 0;
  near(Number(m('ohms', 'driver:a', 'driver:b').text), 3.8, 0.2);                        // a 4 ohm driver reads a little less, plus the leads
  assert.ok(m('beep', 'driver:a', 'driver:b').beep, 'misleading: it also beeps through a good coil');
  const alone = Number(m('ohms', 'driver:a', 'driver:b').text);
  t.dev.joints.driver.seat = 1; t.dev.slots.baffle.state = 'loose';
  assert.ok(Number(m('ohms', 'driver:a', 'driver:b').text) < alone - 0.5, 'misleading while it is still plugged in');
  t.dev.joints.driver.seat = 0;
  t.unit('driver').coil = 'rubbing';
  near(Number(m('ohms', 'driver:a', 'driver:b').text), alone, 0.01);                     // misleading: only the ear finds this one
  t.unit('driver').coil = 'open';
  assert.equal(m('ohms', 'driver:a', 'driver:b').text, 'OL');
  t.unit('driver').coil = 'ok';
  assert.ok(m('beep', 'driver.plug:a', 'driver:a').beep);
  t.unit('driver').wire = 'torn';
  assert.deepEqual(m('beep', 'driver.plug:a', 'driver:a'), { text: 'OL', unit: 'Ω', beep: false });
  assert.equal(m('ohms', 'battery+', 'battery-').text, 'OL');

  const spread = (steady) => { const v = Array.from({ length: 21 }, (_, i) => Number(m('volts', 'battery+', 'battery-', { steady, noise: i / 10 - 1 }).text)); return Math.max(...v) - Math.min(...v); };
  assert.ok(spread(0.2) > spread(1) + 1, 'shaky probes make the numbers jump');

  // 5 volts behind the port, through the real action. Then into the notes
  const u = table('spk_nibble2');
  u.robot.open('board');
  u.dev.port.cable = true;
  const f = u.robot.act('probe', { red: 'port+', black: 'port-' }, { mode: 'volts' }, { steady: 1 }, null, 1);
  near(Number(f.reading.text), 5.1, 0.1);
  assert.ok(u.repair.notes.addReading('own').ok);
  assert.equal(u.repair.notes.get('own').readings[0].text, f.reading.text);
}

// ---- Playing it: what each fault looks and sounds like ----
{
  const t = table('spk_nibble2'), see = () => t.repair.behaviour('own');
  t.robot.act('button', { name: 'power' }, {}, { force: 0.5 }, () => t.dev.on);
  assert.deepEqual([see().light, see().sound, see().charging], ['on', 'clean', false]);
  t.unit('driver').coil = 'open'; assert.equal(see().sound, 'none');
  t.unit('driver').coil = 'rubbing'; assert.equal(see().sound, 'scratchy');
  t.unit('driver').coil = 'ok';
  t.dev.joints.driver.seat = 0.5; assert.equal(see().sound, 'crackle');
  t.dev.joints.driver.seat = 1;
  t.unit('grille').grit = 0.8; assert.equal(see().sound, 'rattle');
  assert.ok(t.robot.act('rub', { slot: 'grille' }, {}, { force: 0.5 }, null, 0.2).rattleStops);
  assert.ok(!t.robot.act('rub', { slot: 'case' }, {}, { force: 0.5 }, null, 0.2).rattleStops);
  t.unit('grille').grit = 0;
  t.unit('battery').health = 0.1; assert.equal(see().on, false);
  t.dev.port.cable = true; assert.equal(see().on, true, 'plays only while plugged in');
  t.unit('board').dead = true; assert.deepEqual([see().on, see().light], [false, 'off']);

  const b = table('spk_nibble2');
  b.unit('board').buttons = { power: 'sticky' };
  assert.equal(b.robot.act('button', { name: 'power' }, {}, { force: 0.5 }, null, 1).feel, 'stuck');
  b.robot.act('button', { name: 'power' }, {}, { force: 0.9 }, () => b.dev.on);
  assert.ok(!works(b.r, b.dev, T));

  // a half-loose plug plays for a while and then cuts out: that is what a soak test is for
  const s = table('spk_nibble2');
  s.dev.joints.battery.seat = 0.6;
  s.dev.on = true;
  let minutes = 0;
  while (s.dev.on && minutes < 60) { s.robot.frame(null); minutes += DT; }
  near(minutes, T.power.looseShowsAfter, 2);
  // a battery whose safety circuit sleeps wakes up on the cable
  const z = table('spk_nibble2');
  Object.assign(z.unit('battery'), { asleep: true, charge: 0 });
  z.dev.port.cable = true;
  for (let i = 0; i < 6 / DT; i++) z.robot.frame(null);
  assert.ok(!z.unit('battery').asleep && z.unit('battery').charge > 0);
}

// ---- Every speaker: flawless when new, and the ways to repair agree with the research sheets ----
for (const [id, sheet] of Object.entries(sheets)) {
  for (const revision of [null, ...sheet.variants.filter((v) => v.kind === 'revision').map((v) => v.id)]) {
    const r = newRepairState(1), dev = buildDevice(r, 'x', id, revision, 'coal'), plan = planOf(id, revision);
    assert.deepEqual(problems(r, dev, T), [], id);
    assert.ok(works(r, dev, T), id);
    assert.deepEqual(look(r, dev, T), [], id);
    assert.equal(Object.keys(plan.parts).length, sheet.parts.reduce((n, p) => n + p.count, 0));
    for (const { type, tier } of sheet.faults) {
      const ways = faultOptions(dev, type).map((o) => o.way);
      assert.ok(ways.length, `${id} ${type}`);
      // the sheet lets a dead board be swapped "without the microphone": here that waits for the soldering iron
      if (tier === 1 && !(type === 'dead_board' && !canSwap(plan, 'board'))) assert.ok(ways.some((w) => w !== 'solder'), `${id}: ${type} should be fixable now`);
    }
  }
}
{ // five cables join the top of the Bruiser II to its body. All unplug, and the port needs both of its own
  const t = table('spk_bruiser2');
  t.robot.open('top');
  t.dev.joints.battery.seat = 1;
  assert.deepEqual(tethers(t.r, t.dev, 'top').sort(), ['battery', 'driver_1', 'driver_2', 'port_power', 'ribbon_board']);
  for (const joint of ['port_power', 'ribbon_board', 'ribbon_port']) {
    const u = table('spk_bruiser2');
    u.dev.joints[joint].seat = 0;
    assert.ok(!works(u.r, u.dev, T), joint);
  }
}
for (const id of Object.keys(sheets)) { // every speaker goes on and off with its own power button
  const t = table(id), name = sheets[id].buttons.find((b) => b.startsWith('power'));
  t.robot.act('button', { name }, {}, { force: 0.5 }, () => t.dev.on);
  assert.equal(t.repair.behaviour('own').sound, 'clean', id);
  t.robot.act('button', { name }, {}, { force: 0.5 }, () => !t.dev.on);
}
{ // the Loudbar Pint: with the button ribbon out it still goes on, because the power switch sits on the board
  const t = table('spk_loudbar_pint');
  t.dev.joints.button_strip.seat = 0;
  assert.deepEqual(t.repair.behaviour('own').buttons, { 'power (slide switch)': 'ok', 'volume up': 'dead', 'play/pause': 'dead', 'volume down': 'dead' });
  assert.ok(!works(t.r, t.dev, T));
}
{ // the Square Loop has two lengths of screw: a back screw is too long for the battery bracket
  const { holes } = planOf('spk_square_loop');
  assert.ok(holes.back_1.mm - holes.battery_1.mm > T.screw.tooLongMm);
}
assert.ok(fits('spk_nibble2', 'battery', null, 'board_b') && !fits('spk_nibble2', 'board', null, 'board_b'));

// ---- The three speakers of a new game ----
{
  const seen = { model: new Set(), fault: new Set(), story: new Set(), game: new Set() };
  let solder = 0, opened = 0, second = 0;
  const games = 600;
  for (let seed = 0; seed < games; seed++) {
    const r = newRepairState(seed);
    startingJobs(r, T);
    const { neighbour, own, donor } = r.devices;
    assert.ok(neighbour.truth.length && neighbour.truth.every((f) => f.way === 'kit'), 'the paid job never needs a part');
    assert.equal(own.sheet, donor.sheet);
    assert.notEqual(own.sheet, neighbour.sheet);
    assert.equal(own.truth[0].way, 'donor');
    const { type } = planOf(own.sheet, own.revision).parts[own.truth[0].at];
    assert.ok(fits(own.sheet, type, own.revision, donor.revision), 'the donor part fits');
    assert.ok(Object.values(donor.slots).some((s) => r.units[s.unit].cracks), 'the donor is cracked');
    for (const dev of [neighbour, own]) {
      assert.ok(!works(r, dev, T), `${seed} ${dev.id}: the fault can be noticed`);
      const real = problems(r, dev, T).map((p) => p.type);
      for (const f of dev.truth) assert.ok(real.includes(f.type));
      assert.ok(dev.missingAtStart.length <= 1);
      seen.model.add(dev.sheet); dev.truth.forEach((f) => seen.fault.add(f.type)); seen.story.add(dev.complaint);
    }
    solder += own.truth.some((f) => f.way === 'solder'); opened += neighbour.missingAtStart.length; second += neighbour.truth.length > 1;
    seen.game.add([neighbour, own].map((d) => `${d.sheet}${d.revision}${d.colour}${d.truth.map((f) => f.type + f.at)}`).join());
    if (seed < 40) { // the same seed gives the same game
      const again = newRepairState(seed);
      startingJobs(again, T);
      assert.deepEqual(again, r);
    }
  }
  assert.equal(seen.model.size, 9);
  assert.equal(seen.fault.size, 12);
  assert.ok(seen.story.size > 20 && seen.game.size > games * 0.9, `${seen.game.size} different games of ${games}`);
  for (const [n, chance] of [[solder, T.jobs.needsSolder], [second, T.jobs.secondFault]]) assert.ok(n > 0 && n / games < chance * 1.4);
  assert.ok(opened > 0);
}

// ---- Hidden faults are found only by looking, and notes hold only what the player saw ----
{
  const t = table('spk_nibble2');
  t.dev.joints.battery.crust = 0.8;
  t.unit('battery').swollen = 0.7;
  const close = { facing: 1, light: 1, mm: 100 }, all = () => look(t.r, t.dev, T).map((x) => x.id);
  t.unit('board').dirt = 0.8;
  assert.deepEqual(all().sort(), ['bulge:battery', 'dirt:port']);
  assert.deepEqual(t.repair.look('own'), [], 'look() gives nothing away before the player has looked');
  assert.deepEqual(t.repair.placesToInspect('own').sort(), ['battery', 'port']);
  // each thing that keeps an eye from seeing it: wrong side, no light, too far, no view at all
  for (const view of [{ ...close, facing: 0.2 }, { ...close, facing: -1 }, { ...close, light: 0.1 }, { ...close, mm: 200 }, { ...close, mm: NaN }, {}, undefined]) assert.deepEqual(t.repair.inspect('own', 'port', view), []);
  assert.deepEqual(t.repair.look('own'), []);
  assert.deepEqual(t.repair.inspect('own', 'port', close).map((x) => x.id), ['dirt:port']);
  assert.deepEqual(t.repair.inspect('own', 'port', close), [], 'found once');
  assert.deepEqual(t.repair.look('own').map((x) => x.id), ['dirt:port'], 'only the port was looked at');
  assert.equal(t.repair.notes.addSeen('own', 'bulge:battery').ok, false, 'the notes give nothing away either');
  t.unit('battery').swollen = 0;
  assert.ok(!all().includes('crust:battery'));
  t.robot.open('baffle');
  assert.ok(all().includes('crust:battery'), 'in reach now');
  assert.equal(t.repair.notes.addSeen('own', 'crust:battery').ok, false, 'but nobody has looked there yet');
  t.repair.inspect('own', 'battery', { facing: 0.8, light: 0.6, mm: 200 });
  assert.ok(t.dev.spotted.includes('crust:battery'));
  t.repair.notes.addSeen('own', 'crust:battery'); t.repair.notes.addSeen('own', 'crust:battery');
  assert.equal(t.repair.notes.get('own').seen.length, 1);
  assert.equal(t.repair.notes.remove('own', 'seen', 1).ok, false);
  assert.ok(t.repair.notes.remove('own', 'seen', 0).ok);
  assert.equal(t.repair.notes.get('own').seen.length, 0);
  assert.throws(() => t.repair.notes.remove('own', 'diagnosis', 0));
  t.repair.notes.setDiagnosis('own', ['swollen_battery', 'port_dirt', 'port_dirt']);
  assert.deepEqual(t.repair.notes.advice('own').map((a) => a.canFixNow), [true, true]);
  assert.throws(() => t.repair.notes.setDiagnosis('own', ['__proto__']));
  const w = table('spk_wedge3');
  w.repair.notes.setDiagnosis('own', ['dead_battery']);
  assert.match(w.repair.notes.advice('own')[0].say, /cannot be fixed yet.*soldering iron.*Keep it/);
  assert.equal(w.repair.notes.advice('own')[0].canFixNow, false);
}

// ---- Bad input never breaks the state ----
{
  const t = table('spk_nibble2');
  for (const [action, target] of [['turn', { hole: 'front_1' }], ['pry', { slot: 'grille', point: 0 }], ['cable', {}], ['button', { name: 'power' }], ['probe', {}], ['clean', { port: true }]]) {
    if (action === 'turn') { t.robot.open('grille'); t.repair.takeBit('T6'); }
    if (action === 'pry') { t.dev.slots.grille.state = 'attached'; t.dev.slots.grille.points[0] = 0.9; }
    assert.ok(t.repair.hold(action, target).ok, action);
    for (const input of [{}, null, { turn: NaN, press: Infinity, force: 'x', angle: -1e9, mm: NaN, push: -3 }]) t.robot.frame(input);
  }
  assert.throws(() => t.repair.hold('constructor', {}));
  assert.doesNotThrow(() => checkRepairState(JSON.parse(JSON.stringify(t.r))));
}

{ // a covered place is not found, however closely the player looks
  const t = table('spk_nibble2');
  t.dev.joints.battery.crust = 0.8;
  assert.deepEqual(t.repair.inspect('own', 'battery', { facing: 1, light: 1, mm: 50 }), []);
}
{ // only the speakers that have a model yet, and every whole seed can be saved
  for (const sheets of [['spk_big_puck'], ['spk_big_puck', 'spk_nibble2']]) for (let seed = 0; seed < 100; seed++) {
    const r = newRepairState(seed);
    startingJobs(r, T, sheets);
    assert.ok(Object.values(r.devices).every((d) => sheets.includes(d.sheet)));
    assert.ok(['neighbour', 'own'].every((id) => !works(r, r.devices[id], T)));
  }
  const { repair, game } = setup(1), before = game.state.repair;
  for (const sheets of [[], ['spk_wedge3'], ['x']]) { repair.newGame(1, { sheets }); assert.deepEqual(game.state.repair, before, 'nothing usable in the list: as if there was none'); }
  const roll = (sheets) => { repair.newGame(9, { sheets }); return game.state.repair; };
  assert.deepEqual(roll(['spk_big_puck', 'spk_nibble2']), roll(['spk_nibble2', 'spk_big_puck']), 'the order of the list does not matter');
  for (const sheet of Object.keys(sheets).filter((x) => x !== 'spk_wedge3')) { // any single finished model is enough
    for (let seed = 0; seed < 20; seed++) {
      repair.newGame(seed, { sheets: [sheet] });
      const { neighbour, own, donor } = game.state.repair.devices;
      assert.deepEqual([neighbour.sheet, own.sheet, donor.sheet], [sheet, sheet, sheet]);
      if (sheets[sheet].variants.filter((v) => v.kind === 'colour').length > 1) assert.notEqual(neighbour.colour, own.colour);
    }
  }
  for (const seed of [0, 1e9 + 1, 2 ** 32 - 1]) { repair.newGame(seed); assert.equal(checkRepairState(JSON.parse(JSON.stringify(game.state.repair))).seed, seed); }
  for (const seed of [-1, 2 ** 32, 1.5, null]) assert.throws(() => checkRepairState({ ...game.state.repair, seed }));
}

// ---- The title screen (no job yet), an old save without repair jobs, and loading another save in the middle of an action ----
{
  const t = table('spk_nibble2');
  t.robot.open('baffle');
  assert.ok(t.repair.hold('lift', { slot: 'board' }).ok);
  t.game.state.repair = {};
  assert.equal(t.robot.frame({ mm: 5, pull: 0.9 }).danger, 0);
  assert.equal(t.repair.hold('lift', { slot: 'board' }).reason, 'empty_bench');
  assert.equal(t.repair.swapIn('board', 'x').reason, 'empty_bench');
  t.repair.unplugCable();
  t.repair.touchMetal();
  assert.equal(t.repair.takeBit('T6').ok, false);
  assert.deepEqual(checkRepairState(t.game.state.repair), {});
  assert.throws(() => t.repair.look('own'), RangeError);
  t.repair.newGame(7);
  assert.equal(Object.keys(t.game.state.repair.devices).length, 3);

  const u = table('spk_nibble2');
  u.robot.open('grille');
  u.repair.takeBit('T6');
  assert.ok(u.repair.hold('turn', { hole: 'front_1' }).ok);
  const other = setup(3).game.state.repair;
  u.game.state.repair = other;
  const before = JSON.stringify(other.devices);
  u.robot.frame({ turn: 1, press: 0.6 });
  assert.equal(JSON.stringify(other.devices), before, 'the old hand touches nothing in the loaded game');
}
console.log('ok: repair rules');
