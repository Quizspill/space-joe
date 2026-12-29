// Runs inside the page (see playthrough.mjs): a hand on the mouse. It drives the repair robot of src/repair/robot.mjs, but every step is done
// with real pointer events on the real 3D table, so it can only do what a player can: aim, click, drag, turn things.
import * as THREE from 'three';
import { createRobot } from '../src/repair/robot.mjs';
import { inputFor } from '../src/world/touch.js';

const DT = 1 / 30, V = (...a) => new THREE.Vector3(...a), canvas = document.getElementById('view'), { game, T } = window;
const W = innerWidth, H = innerHeight, R = () => game.state.repair;
let m = { x: W / 2, y: H / 2 }, wantPiece = () => null, lastSay = null;
export const counts = {};
const count = (a) => { counts[a] = (counts[a] ?? 0) + 1; };

const fire = (type, x) => canvas.dispatchEvent(new PointerEvent(type, { bubbles: true, clientX: m.x, clientY: m.y, button: 0, ...x }));
/** Leans in to look (true) or back to work (false). */
const lean = (near) => { for (let i = 0; i < 9; i++) canvas.dispatchEvent(new WheelEvent('wheel', { bubbles: true, deltaY: near ? -100 : 100 })); };
let feedback = null;
export function install() {
  const { update } = game.repair;
  game.repair.update = (...a) => (feedback = update.apply(game.repair, a));
  game.events.addEventListener('feel', (e) => { if (e.detail.say) lastSay = e.detail.say; });
}
/** Runs the game n frames ahead without waiting for the clock on the wall. */
export function step(n = 1) {
  for (let i = 0; i < n; i++) { game.step(DT); game.world.render(DT); }
  return feedback;
}
const to = (p) => { m = { x: Math.min(W - 6, Math.max(6, p.x)), y: Math.min(H - 6, Math.max(6, p.y)) }; fire('pointermove'); };
const click = (button = 0) => { fire('pointerdown', { button }); fire('pointerup', { button }); step(2); };
/** Moves to a point on the table that may move in the picture while his head turns. */
function follow(at, n = 14) {
  for (let i = 0; i < n; i++) {
    const p = T.project(at()), far = Math.hypot(p.x - m.x, p.y - m.y);
    to(p);
    step();
    if (i > 3 && far < 0.7) break;
  }
}
const offered = () => `${T.offer?.verb ?? ''} ${T.offer?.name ?? ''} ${T.offer?.why ?? ''}`.trim() || 'nothing';

/** Puts the speakers where they belong and sits Joe down at the table. */
export function sitDown(places) {
  T.drop();
  Object.assign(game.state.world, { room: 'garage', x: 1.45, z: 2.3, facing: -Math.PI / 2, places });
  game.events.dispatchEvent(new CustomEvent('loaded', { detail: {} })); // the world reads the places again and Joe stands
  step(5);
  game.world.use();
  for (let i = 0; i < 300 && !T.hit; i++) step();
  step(60);
}

function wantTool(id) {
  if (T.tool === id) return;
  if (id === null) { T.drop(); step(); return; }
  const lies = (id === 'cable' ? T.cable.rest.at : id === 'meter' ? T.meterAt : T.tools[id].rest.at).clone();
  for (const dz of id === 'cable' || id === 'meter' ? [0, 0.02] : [0.05, 0, 0.02, 0.04, 0.07, 0.1]) {
    follow(() => lies.clone().add(V(0, 0, dz)), 40);
    if (T.offer?.verb === 'Pick up') break;
  }
  click();
  if (T.tool !== id) throw new Error(`cannot pick up ${id}: ${offered()}`);
}

/** Aims at get() until the game offers what is wanted: straight at it, then all over the piece, then with the part or the speaker turned another way. */
function aimAt(get, out, wanted, what) {
  const c = T.current(), { turns } = game.state.world;
  const tryHere = () => {
    follow(get);
    if (wanted(T.offer)) return true;
    const piece = wantPiece();
    if (!piece?.group.visible) return false;
    const { min, max } = piece.box, ps = [];
    for (const x of [min.x, max.x]) for (const y of [min.y, max.y]) for (const z of [min.z, max.z]) ps.push(T.project(c.point(piece, [x * 1000, y * 1000, z * 1000])));
    const xs = ps.map((p) => p.x), ys = ps.map((p) => p.y), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    for (let i = 0.5; i < 9; i++) for (let j = 0.5; j < 9; j++) { to({ x: x0 + w * i / 9, y: y0 + h * j / 9 }); step(); if (wanted(T.offer)) return true; }
    return false;
  };
  if (tryHere()) return;

  const lying = () => { follow(get); const { piece, speaker } = T.hit ?? {}; return piece?.slot && speaker.carrier(piece.slot) !== 'case'; };
  const over = () => { if (lying()) { click(2); count('turn a part over'); step(20); } };
  const spin = () => {
    if (!lying()) return;
    const { x, y } = m, way = x < W / 2 ? 1 : -1;
    fire('pointerdown', { button: 2 });
    for (let i = 1; i <= 16; i++) { to({ x: x + 10 * i * way, y }); step(); }
    fire('pointerup', { button: 2 });
    count('turn a part');
    step(20);
  };
  if (lying()) for (const turn of [over, over, spin, spin, spin, spin, over, spin, spin, spin]) { turn(); if (tryHere()) return; }

  // Shortcut: sets the turn that dragging with the right button would give. lookOver() below does the dragging itself.
  const eye = T.frame.worldToLocal(game.world.camera.position.clone()).sub(T.work).normalize(), first = turns[c.id];
  const ways = [eye, V(0, 1, 0), V(0.4, 1, 0.5), V(-0.4, 1, 0.5), V(0, 0.4, 1), V(0.8, 0.6, 0.3), V(-0.8, 0.6, 0.3), V(0, 1, -0.6), V(1, 0.1, 0.3), V(-1, 0.1, 0.3), V(0, -0.2, 1), V(0, -1, 0.3)].map((d) => d.normalize());
  const seen = new Set();
  for (const angle of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) for (const way of ways) {
    turns[c.id] = new THREE.Quaternion().setFromUnitVectors(V(...out).normalize(), way).premultiply(new THREE.Quaternion().setFromAxisAngle(way, angle)).toArray();
    step(12);
    if (tryHere()) return;
    seen.add(offered());
  }
  turns[c.id] = first;
  step(4);
  throw new Error(`cannot reach ${what}. The game offered: ${[...seen].join(' / ')}`);
}

const screwPiece = (id) => { const k = id.lastIndexOf('.'); return T.speakers[id.slice(0, k)].screws[id.slice(k + 1)]; };
/** Where to point for a target of the repair rules: { piece, mm on it, out = the way it faces, look = the piece to see }. */
function spotOf(c, action, t) {
  const { model } = c, plan = game.repair.plan(c.id), port = { piece: c.slots[plan.port] ?? c.slots.case, mm: model.port.at, out: model.port.out };
  if (t.hole) return { piece: c.slots[plan.holes[t.hole].part], mm: model.holes[t.hole].at, out: model.holes[t.hole].out, look: screwPiece(R().devices[c.id].holes[t.hole].screw) };
  if (action === 'latch') { const bar = c.plugs[`${t.joint} latch`]; return { piece: bar, mm: bar.latch.pivot, out: model.joints[t.joint].out }; }
  if (t.joint) return { piece: c.plugs[t.joint] ?? c.plugs[`${t.joint} wires`] ?? c.slots[plan.joints[t.joint].from], mm: model.joints[t.joint].at, out: model.joints[t.joint].out };
  if (t.name) return { piece: c.slots.case, mm: model.buttons[t.name].at, out: model.buttons[t.name].out };
  if (t.buttons) { const [b] = Object.values(model.buttons); return { piece: c.slots.case, mm: b.at, out: b.out }; }
  if (!t.slot) return port;
  const piece = c.slots[t.slot];
  return { piece, mm: t.point === undefined ? T.mid(piece) : T.pointsOf(c, t.slot)[t.point], out: model.out[t.slot] ?? model.up };
}
const TOOL = { turn: 'driver', pry: 'pry', cable: 'cable' };

/** Where the mouse has to go so that the hand does what the robot wants: tried out with the game's own sum (touch.js). */
function mouseFor(action, want, s, start, turned, i) {
  const see = s.seen;
  if (action === 'turn') return { x: see.at.x + 40 * Math.cos(turned), y: see.at.y + 40 * Math.sin(turned) };
  if (action === 'place') return see.seat;
  if (action === 'clean') return { x: start.x + (i % 2 ? 1 : -1) * Math.min(25, 3 / see.mmPerPx), y: start.y };
  if (action === 'button') return start;
  const skip = action !== 'lift' ? '' : want.mm > 0 ? 'pull' : 'mm';
  let best = Infinity, at = start;
  for (let r = 0; r <= 230; r += 6) for (let k = 0; k < 36; k++) {
    const now = { x: start.x + r * Math.cos(k * Math.PI / 18), y: start.y + r * Math.sin(k * Math.PI / 18) };
    if (now.x < 6 || now.y < 6 || now.x > W - 6 || now.y > H - 6) continue;
    const got = inputFor({ action, start: s.start, last: s.last, now }, see, { dt: DT });
    let off = 0;
    for (const [key, v] of Object.entries(want)) if (got[key] !== undefined && key !== skip) off += Math.abs(got[key] - v) / (key === 'angle' || key === 'tilt' ? 40 : key === 'mm' ? 6 : 0.3);
    if (off < best) { best = off; at = now; }
  }
  return at;
}

/** The repair rules as the robot knows them, with the mouse in between. */
function byHand(real) {
  const mine = {
    update: () => step(),
    putScrew() {}, // the next click puts it in the tray by itself
    takeBit(bit) {
      if (R().tools.bit === bit && T.tool === 'driver') return;
      follow(() => T.bits[T.BIT_OF[bit]].group.position.clone(), 40);
      click();
      if (R().tools.bit !== bit) throw new Error(`cannot take bit ${bit}: ${offered()}`);
    },
    startScrew(id, hole) {
      wantTool(null);
      if (R().screws[id].where === 'hand') real.putScrew(id, 'tray');
      step(20);
      const c = T.current(), piece = screwPiece(id), h = c.model.holes[id.slice(id.lastIndexOf('.') + 1)], to = c.model.holes[hole], part = () => c.slots[real.plan(c.id).holes[hole].part];
      follow(() => piece.group.position.clone().add(V(...h.at).multiplyScalar(0.001).applyQuaternion(piece.group.quaternion)), 40);
      if (T.offer?.name !== 'the screw') throw new Error(`cannot pick up screw ${id}: ${offered()}`);
      click();
      wantPiece = part;
      aimAt(() => c.point(part(), to.at), to.out, (o) => o?.hole === hole, `hole ${hole} with a screw`);
      click();
      count('put a screw in its hole');
      return { ok: R().devices[c.id].holes[hole].screw === id, reason: lastSay };
    },
    toBench(id) {
      if (R().benchDevice === id) return { ok: true };
      wantTool(null);
      const s = T.speakers[id];
      step(20);
      follow(() => s.point(s.slots.case, T.mid(s.slots.case)), 60);
      if (T.offer?.verb !== 'Put on the work area') throw new Error(`cannot fetch ${id}: ${offered()}`);
      click();
      step(30);
      count('fetch a speaker');
      return { ok: R().benchDevice === id };
    },
    swapIn(slot, unit) {
      wantTool(null);
      step(30);
      const s = Object.values(T.speakers).find((x) => R().devices[x.id].slots[slot]?.unit === unit), { min, max } = s.slots[slot].box;
      for (let n = 0; n < 80 && T.offer?.verb !== 'Use this one'; n++) {
        follow(() => s.point(s.slots[slot], ['x', 'y', 'z'].map((a, i) => 1000 * (min[a] + (max[a] - min[a]) * (n ? ((n * [7, 5, 3][i]) % 9 + 0.5) / 9 : 0.5)))), n ? 12 : 60);
      }
      if (T.offer?.verb !== 'Use this one') return { ok: false, reason: offered() };
      click();
      step(10);
      count('use the other part');
      return { ok: R().devices[R().benchDevice].slots[slot].unit === unit, reason: lastSay };
    },
    unplugCable() {
      const c = T.current();
      follow(() => c.point(c.slots.case, T.mid(c.slots.case)));
      click();
      if (R().devices[c.id].port.cable) throw new Error(`the cable stays in: ${offered()}`);
    },
  };
  return new Proxy(real, { get: (_, k) => mine[k] ?? (typeof real[k] === 'function' ? real[k].bind(real) : real[k]) });
}

export function player() {
  const real = game.repair, robot = createRobot(game, byHand(real));
  robot.act = (action, target, options = {}, input, done, seconds = 20) => {
    const tool = action === 'clean' ? options.tool : options.glue ? 'glue' : TOOL[action] ?? null;
    if (tool !== 'driver') wantTool(tool);
    const c = T.current(), spot = spotOf(c, action, target), what = `${action} ${JSON.stringify(target)}`;
    const shift = (action === 'press' && !options.glue) || action === 'rub' || (action === 'plugin' && R().devices[c.id].joints[target.joint].seat > 0);
    const key = (type) => dispatchEvent(new KeyboardEvent(type, { key: 'Shift' }));
    const wanted = (o) => o?.action === action && Object.entries(target).every(([k, v]) => o.target[k] === v)
      && (o.options?.grip ?? 'plug') === 'plug' // never by the wires
      && (action !== 'turn' || T.leanOf(c, o.piece, c.point(o.piece, o.at), c.direction(o.piece, o.out)) < 0.45); // and straight onto the screw
    wantPiece = () => spot.look ?? spot.piece;
    if (shift) key('keydown');
    try {
      step(8);
      aimAt(() => c.point(spot.piece, spot.mm), spot.out, wanted, what);
      lastSay = null;
      fire('pointerdown');
      if (!T.session) throw new Error(`${what} refused: ${lastSay}`);
      const start = { ...m };
      let f = null, turned = 0;
      for (let i = 0; i < seconds / DT && T.session; i++) {
        const want = typeof input === 'function' ? input(f, i) : input;
        turned -= want.turn ?? 0;
        to(mouseFor(action, want, T.session, start, turned, i));
        f = step();
        if (done?.(f)) break;
      }
      fire('pointerup');
      step(2);
      if (done && !done(f ?? {})) throw new Error(`${what} does not get done: ${f?.feel}, ${f?.risk} ${f?.danger?.toFixed(2)}. ${lastSay ?? ''}`);
      count(action);
      return f;
    } finally { if (shift) key('keyup'); }
  };
  return robot;
}

/** Leans in and turns the speaker all the way round with the right button. Returns what Joe noticed. */
export function lookOver() {
  const c = T.current(), centre = () => c.point(c.slots.case, T.mid(c.slots.case));
  wantTool(null);
  lean(true);
  const turn = (dx, dy) => { // a quarter turn in small steps, as slowly as somebody who is looking for something
    follow(centre);
    const { x, y } = m;
    fire('pointerdown', { button: 2 });
    for (let i = 1; i <= 20; i++) { to({ x: x + dx * 9.8 * i, y: y + dy * 9.8 * i }); step(5); }
    fire('pointerup', { button: 2 });
    step(10);
  };
  step(60);
  for (const [dx, dy] of [[0, 1], [0, 1], [0, 1], [0, 1], [1, 0], [0, 1], [0, 1], [0, 1], [0, 1]]) turn(dx, dy);
  lean(false);
  step(60);
  return game.repair.look(c.id).map((x) => x.say ?? x.type ?? x.where);
}

/** Holds the two probes of the meter on two points of bare metal and reads it. */
export function measure() {
  const c = T.current(), points = game.repair.testPoints(c.id).filter((p) => c.model.test[p.id]).map((p) => ({ ...p, piece: c.plugs[c.model.testOn[p.id]] ?? c.slots[p.slot], mm: c.model.test[p.id] })).filter((p) => p.piece?.group.visible);
  wantTool('meter');
  const on = [];
  for (const p of points) {
    wantPiece = () => null;
    try { aimAt(() => c.point(p.piece, p.mm), c.model.up, (o) => ['Black probe on', 'Red probe on'].includes(o?.verb) && o.name === p.say, p.say); } catch { continue; } // still covered
    on.push(p.say);
    if (on.length === 1) { click(); continue; }
    fire('pointerdown');
    step(40);
    const reading = T.reading && `${T.reading.text} ${T.reading.unit}`;
    fire('pointerup');
    count('measure');
    return `${on.join(' to ')}: ${reading}`;
  }
  return null;
}
