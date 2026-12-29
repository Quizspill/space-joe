// The work table: the speakers, the tools and Joe's hands, and the mouse that moves them.
// It shows game.state.repair and never changes it: every change goes through the actions in src/repair/API.md.
import * as THREE from 'three';
import { TABLE_POINTS, PLACES, POINTS } from '../models/garage/garage.parts.js';
import { buildBit, buildCase, buildDriver } from '../models/tools/screwdriver.js';
import { BITS, CASE } from '../models/tools/screwdriver.parts.js';
import { buildSpudger } from '../models/tools/spudger.js';
import { buildLead, buildMultimeter, buildPlug, buildProbe, leadPoints } from '../models/tools/multimeter.js';
import { JACKS, METER, PLUG, PROBE, SELECTOR } from '../models/tools/multimeter.parts.js';
import { light, lightFrom } from '../models/tools/light.js';
import { createMeterDisplay } from '../ui/meter-display.js';
import { planFor } from '../repair/device.js';
import { fixedParts, movingPart, standingModel } from './house-view.js';
import { createHands } from './hands.js';
import { createSpeaker } from './speaker.js';
import { inputFor } from './touch.js';
import { speakerModels } from './speaker-models.js';

const V = (...a) => new THREE.Vector3(...a), UP = V(0, 1, 0), PI = Math.PI;
const ruleBit = { sl20: 'SL2', sl30: 'SL3', y1: 'TRI1' }, NO_RULE = ['sl15', 'y0', 'p2']; // in the case, but nothing in Stage 3 needs them
const BIT_OF = Object.fromEntries(BITS.filter((b) => !NO_RULE.includes(b.id)).map((b) => [ruleBit[b.id] ?? b.id.toUpperCase(), b.id]));
const DIAL = { off: 'off', volts: 'dcv_20', ohms: 'ohm_200', beep: 'beep' }, MODES = ['volts', 'ohms', 'beep'];
const FREE = ['table_drop_1', 'table_drop_2', 'shelf_drop_1', 'shelf_drop_2', 'old_speaker_box'];
const FIRST_PLACE = { customer: 'table_drop_1', own: 'old_speaker_box', donor: 'shelf_drop_1' };
const NEAR_PX = 16, SPOT_MM = 6; // START VALUES: how close the cursor must be to a screw, a button or a metal point
const GRIP = { driver: 'screwdriver', pry: 'pry', meter: 'probe' };
const NAMES = { driver: 'Screwdriver', pry: 'Pry tool', meter: 'Multimeter' };
const short = (text) => text.replace(/[(,;].*$/, '').trim();

/** Loads the models the game's speakers need. A speaker without a finished model is left out (readySpeakers keeps those out of new games). */
export async function loadSpeakerModels(ids = Object.keys(speakerModels)) {
  return Object.fromEntries(await Promise.all(ids.filter((id) => speakerModels[id]).map(async (id) => [id, { ...await speakerModels[id].load(), label: speakerModels[id].label, plan: planFor }])));
}

export function createTable({ game, kit, lamps, scene, camera, canvas, bench, hands: handData, models, lampOn, onChange }) {
  const R = () => game.state.repair, world = () => game.state.world;
  const frame = new THREE.Group(); // the table's own space: x right, y up, z towards Joe, zero on the floor under its middle
  frame.position.set(...PLACES.table.at);
  frame.rotation.y = PLACES.table.turn;
  scene.add(frame);
  frame.updateMatrixWorld(true);
  const local = (p) => frame.worldToLocal(V(...p)), work = V(...TABLE_POINTS.work), top = work.y;
  const placeAt = (id) => (id === 'work' ? work.clone() : local(POINTS[id].at));

  // ---------- tools ----------
  const far = lightFrom(game.config.camera.benchFov, 960);
  const put = (build, at, rotation = [0, 0, 0]) => {
    const full = build(), group = standingModel({ parts: full.parts, far: { parts: light(full).parts, beyond: far } }, kit, lamps);
    group.position.set(...at);
    group.rotation.set(...rotation, 'ZYX');
    frame.add(group);
    return group;
  };
  const tag = (group, data) => { group.traverse((o) => Object.assign(o.userData, data)); return group; };
  const [ax, , az] = TABLE_POINTS.tool_area, caseAt = V(ax - 0.02, top, az - 0.02);
  const lid = new THREE.Group(), closed = buildCase(), isLid = (p) => CASE.lid.parts.includes(p.name);
  put(() => ({ ...closed, parts: closed.parts.filter((p) => !isLid(p)) }), caseAt.toArray());
  lid.position.set(...CASE.lid.point).add(caseAt);
  lid.rotation.x = CASE.lid.open;
  lid.add(fixedParts(closed.parts.filter(isLid).map((p) => ({ ...p, position: p.position.map((v, i) => v - CASE.lid.point[i]) })), kit, lamps));
  frame.add(lid);

  const bits = {};
  for (const slot of CASE.slots) bits[slot.bit] = { slot, wear: null, group: null };
  const wearOf = (id) => { const w = R().tools?.bits?.[ruleBit[id] ?? id.toUpperCase()] ?? 1; return w > 0.66 ? 'new' : w > 0.33 ? 'worn' : 'rounded'; };
  function shapeBits() {
    for (const [id, bit] of Object.entries(bits)) {
      const wear = wearOf(id);
      if (bit.wear === wear) continue;
      if (bit.group) frame.remove(bit.group);
      Object.assign(bit, { wear, group: tag(put(() => buildBit(id, wear), [0, 0, 0]), { bit: id }) });
    }
  }
  shapeBits();

  const tools = {
    driver: { group: tag(put(buildDriver, [0, 0, 0]), { tool: 'driver' }), rest: { at: V(...CASE.driverBed.position).add(caseAt), turn: new THREE.Quaternion().setFromEuler(new THREE.Euler(...CASE.driverBed.rotation, 'ZYX')) } },
    pry: { group: tag(put(() => buildSpudger('new'), [0, 0, 0]), { tool: 'pry' }), rest: { at: V(ax - 0.12, top + 0.0028, az + 0.09), turn: new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, 0, 0.12, 'ZYX')) } },
  };

  // The meter lies on its back. Its dial, probes, leads and display are moved here.
  const display = createMeterDisplay(), lcd = new THREE.CanvasTexture(display.canvas);
  lcd.colorSpace = THREE.SRGBColorSpace;
  const meter = new THREE.Group(), dial = new THREE.Group(), body = buildMultimeter('off');
  meter.position.set(ax + 0.17, top + METER.size[2] / 2000, az + 0.02);
  meter.rotation.x = -PI / 2;
  meter.add(tag(fixedParts(body.parts.filter((p) => p.name !== 'lcd_readout' && !SELECTOR.parts.includes(p.name)), kit, lamps), { tool: 'meter' }), dial);
  for (const part of body.parts.filter((p) => SELECTOR.parts.includes(p.name))) dial.add(tag(movingPart({ ...part, position: [0, 0, 0] }, kit, lamps), { tool: 'meter' }));
  dial.position.set(...SELECTOR.center);
  const readout = movingPart(body.parts.find((p) => p.name === 'lcd_readout'), kit, lamps);
  readout.material = readout.material.clone();
  Object.assign(readout.material, { map: lcd, lightsNode: readout.material.lightsNode });
  meter.add(readout);
  frame.add(meter);
  meter.updateMatrixWorld(true);
  const inFrame = (p) => frame.worldToLocal(meter.localToWorld(V(...p)));
  const probes = Object.fromEntries([['black', JACKS.com, 0.03], ['red', JACKS.vma, 0.055]].map(([color, jack, x], i) => {
    const plug = fixedParts(buildPlug(color).parts, kit, lamps);
    plug.position.set(...jack.point);
    meter.add(plug);
    const rest = { at: V(ax + 0.17 + x + 0.01, top + 0.005, az + 0.1), turn: new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI / 2, 0, 0.1 * i, 'ZYX')) };
    const jackEnd = inFrame([jack.point[0], jack.point[1], jack.point[2] + PLUG.cable.point[2]]);
    return [color, { group: tag(put(() => buildProbe(color), [0, 0, 0]), { tool: 'meter' }), rest, jackEnd, jackDir: frame.worldToLocal(meter.localToWorld(V(0, 0, 1))).sub(frame.worldToLocal(meter.localToWorld(V()))).normalize(), lead: null, line: null, last: V() }];
  }));
  function drawLead(color) {
    const p = probes[color], { group } = p, end = V(...PROBE.cable.point).applyQuaternion(group.quaternion).add(group.position);
    if (p.lead && p.last.distanceTo(end) < 0.0005) return;
    p.last.copy(end);
    p.line = leadPoints({ from: p.jackEnd.toArray(), fromDir: p.jackDir.toArray(), to: end.toArray(), toDir: V(...PROBE.cable.dir).applyQuaternion(group.quaternion).toArray() }, { floor: (x, z) => (Math.abs(x) < PLACES.table.size[0] / 2 && Math.abs(z) < PLACES.table.size[2] / 2 ? top : 0), previous: p.line });
    const [part] = buildLead(color, p.line, true).parts, geometry = kit.geometry(part);
    if (p.lead) { p.lead.geometry.dispose(); p.lead.geometry = geometry; } else { p.lead = movingPart(part, kit, lamps); p.lead.position.set(0, 0, 0); p.lead.frustumCulled = false; frame.add(p.lead); }
  }

  const hands = createHands(handData, kit, lamps);
  frame.add(hands.group);

  // ---------- speakers ----------
  let speakers = {};
  const missing = (id) => !speakers[id];
  /** After a new game or a loaded save. */
  function enter() {
    for (const s of Object.values(speakers)) frame.remove(s.root);
    speakers = {};
    const w = world(), isMap = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
    if (!isMap(w.places)) w.places = {};
    if (!isMap(w.turns)) w.turns = {};
    const taken = new Set();
    for (const [id, dev] of Object.entries(R().devices ?? {})) {
      if (dev.done === 'return') continue; // the neighbour has it back
      if (!models[dev.sheet]) { console.warn(`No 3D model yet for ${dev.sheet}`); continue; }
      speakers[id] = createSpeaker(id, models[dev.sheet], kit, lamps, R);
      frame.add(speakers[id].root);
      const wanted = R().benchDevice === id ? 'work' : w.places[id];
      const ok = (p) => ['work', 'hands', ...FREE].includes(p) && !taken.has(p);
      w.places[id] = ok(wanted) && (wanted !== 'work' || R().benchDevice === id) ? wanted : [FIRST_PLACE[dev.role], ...FREE].find(ok);
      taken.add(w.places[id]);
      if (!Array.isArray(w.turns[id]) || w.turns[id].length !== 4 || !w.turns[id].every(Number.isFinite) || Math.hypot(...w.turns[id]) < 0.5) w.turns[id] = facingUp(models[dev.sheet]);
    }
    drop();
    shapeBits();
  }
  const facingUp = (model) => new THREE.Quaternion().setFromUnitVectors(V(...model.up).normalize(), UP).toArray();
  const freePlace = (kind = '') => FREE.find((p) => p.startsWith(kind) && !Object.values(world().places).includes(p));
  const current = () => speakers[R().benchDevice];
  const inPieces = (id) => Object.entries(R().devices[id].slots).some(([slot, s]) => slot !== 'case' && s.state !== 'attached' && s.unit !== null);

  /** Puts a speaker on the work area; the one that was there moves to the back of the table, with its loose parts staying where they lie. */
  function toWork(id) {
    const before = R().benchDevice, w = world();
    const result = game.repair.toBench(id);
    if (!result.ok) { say(result.say); return false; }
    if (before && before !== id && speakers[before]) w.places[before] = freePlace('table') ?? freePlace() ?? w.places[id];
    w.places[id] = 'work';
    hands3D.black = null;
    onChange();
    return true;
  }

  // ---------- what the mouse is on ----------
  const mouse = { x: 0, y: 0 }, ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), size = () => canvas.getBoundingClientRect();
  let tool = null, mode = 0, carried = null, hit = null, offer = null, session = null, turning = null, shift = false, target = null, zoom = 0, reading = null, tinted = false, inspectIn = 0;
  const hands3D = { black: null };
  const project = (p) => { const s = size(), v = frame.localToWorld(p.clone()).project(camera); return { x: (v.x + 1) / 2 * s.width + s.left, y: (1 - v.y) / 2 * s.height + s.top }; };
  const projectDir = (p, d) => { const a = project(p), b = project(p.clone().addScaledVector(d, 0.01)), scale = 0.01 / (mmPerPx(p) / 1000); return { x: (b.x - a.x) / scale, y: (b.y - a.y) / scale }; };
  const mmPerPx = (p) => frame.localToWorld(p.clone()).distanceTo(camera.position) * 2000 * Math.tan(camera.fov * PI / 360) / size().height;
  const toEye = (p) => frame.worldToLocal(camera.position.clone()).sub(p).normalize();
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const visible = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };

  function aim() {
    const s = size();
    ndc.set((mouse.x - s.left) / s.width * 2 - 1, 1 - (mouse.y - s.top) / s.height * 2);
    ray.setFromCamera(ndc, camera);
    // shortcut: three.js tests every triangle of what the mouse is over, one ray a frame. Add a simple shape per part if the Dell feels it.
    const held = tool === 'driver' ? tools.driver.group : tool === 'pry' ? tools.pry.group : null, inHand = tool === 'driver' ? bits[BIT_OF[R().tools.bit]]?.group : null;
    const things = frame.children.filter((o) => o.visible && o !== hands.group && o !== held && o !== inHand && !(tool === 'meter' && Object.values(probes).some((p) => p.group === o || p.lead === o)));
    const first = ray.intersectObjects(things, true).find((h) => visible(h.object) && (h.object.userData.piece || h.object.userData.tool || h.object.userData.bit));
    const plane = new THREE.Plane(V(0, 1, 0), -(frame.position.y + top)), onTable = ray.ray.intersectPlane(plane, V());
    const at = first?.point ?? onTable;
    hit = at && { at: frame.worldToLocal(at.clone()), ...first?.object.userData, speaker: first && Object.values(speakers).find((s) => { let o = first.object; while (o && o !== s.root) o = o.parent; return o; }) };
  }

  const partLabel = (s, slot) => { const plan = planFor(R().devices[s.id]), part = plan.sheet.parts.find((p) => p.id === plan.parts[slot].type); return part ? short(part.name) : slot; };
  /** What a click would do here with the tool in the hand: { action, target, options, verb, name, how, piece, at, out } or { do() } or { why }. */
  function consider() {
    if (!hit) return null;
    if (hit.bit && !carried) {
      const id = ruleBit[hit.bit] ?? hit.bit.toUpperCase(), { mark } = BITS.find((b) => b.id === hit.bit);
      if (NO_RULE.includes(hit.bit)) return { why: `${mark} bit: fits nothing here` };
      return { verb: 'Take the bit', name: mark, do() { if (game.repair.takeBit(id).ok) take('driver'); } };
    }
    if (hit.tool && !carried) {
      if (hit.tool === 'meter' && tool === 'meter') return { verb: 'Turn the dial', name: `to ${MODES[(mode + 1) % MODES.length]}`, do() { mode = (mode + 1) % MODES.length; reading = null; } };
      if (hit.tool !== tool) return { verb: 'Pick up', name: NAMES[hit.tool], do() { take(hit.tool); } };
    }
    const s = hit.speaker, c = current();
    if (s && s !== c) return { verb: 'Put on the work area', name: s.model.label, do() { toWork(s.id); } };
    if (!c) return null;
    const dev = R().devices[c.id], plan = planFor(dev), model = c.model;
    const best = (list, limit = NEAR_PX) => list.map((x) => ({ ...x, px: dist(project(x.at), mouse) })).filter((x) => x.px < limit && x.at.distanceTo(hit.at) < SPOT_MM / 1000 + 0.004).sort((a, b) => a.px - b.px)[0];

    if (carried) { // a screw between the fingers
      const hole = best(Object.entries(model.holes).filter(([h]) => dev.holes[h] && dev.holes[h].screw === null && c.slots[plan.holes[h].part]).map(([h, m]) => ({ hole: h, at: c.point(c.slots[plan.holes[h].part], m.at) })));
      const id = carried;
      if (hole) return { verb: 'Put the screw in this hole', name: '', do() { const done = game.repair.startScrew(id, hole.hole); if (done.ok) carried = null; else say(done.say); } };
      return { verb: 'Lay the screw down', name: '', do() { game.repair.putScrew(id, hit.at.x > 0.2 && hit.at.z < 0 ? 'tray' : 'mat'); carried = null; } };
    }
    if (tool === 'driver') {
      const hole = best(Object.entries(c.screws).filter(([h, p]) => p.group.visible && dev.holes[h]?.screw).map(([h, p]) => ({ hole: h, piece: p, at: c.point(c.slots[plan.holes[h].part], model.holes[h].at) })));
      if (!hole) return hit.piece?.slot ? { why: 'The screwdriver needs a screw' } : null;
      return { action: 'turn', target: { hole: hole.hole }, verb: 'Turn', name: 'the screw', how: 'Hold and move the mouse in a circle. Left loosens, right tightens. Shift: lean on it', piece: c.slots[plan.holes[hole.hole].part], at: model.holes[hole.hole].at, out: model.holes[hole.hole].out };
    }
    if (tool === 'meter') {
      const metal = best(game.repair.testPoints(c.id).filter((p) => model.test[p.id] && c.slots[p.slot]).map((p) => ({ ...p, piece: c.slots[p.slot], mm: model.test[p.id], at: c.point(c.slots[p.slot], model.test[p.id]) })), NEAR_PX * 1.5);
      if (!metal) return hit.piece ? { why: 'The probes need bare metal' } : null;
      if (!hands3D.black) return { verb: 'Black probe on', name: metal.say, how: 'Then hold the red probe on a second point', do() { hands3D.black = { id: metal.id, piece: metal.piece, mm: metal.mm }; } };
      if (hands3D.black.id === metal.id) return { verb: 'Take the black probe off', name: '', do() { hands3D.black = null; } };
      return { action: 'probe', target: { red: metal.id, black: hands3D.black.id }, options: { mode: MODES[mode] }, verb: 'Red probe on', name: metal.say, how: 'Hold still to read the meter', piece: metal.piece, at: metal.mm, out: model.up };
    }
    const piece = hit.piece;
    if (!piece) return null;
    if (piece.hole) {
      const screwId = `${c.id}.${piece.hole}`, { where } = R().screws[screwId] ?? {};
      if (where === 'tray' || where === 'mat') return tool ? { why: 'Put the tool down first' } : { verb: 'Pick up', name: 'the screw', do() { carried = screwId; } };
      return { why: 'This needs the screwdriver' };
    }
    if (tool === 'pry') {
      const { slot } = piece;
      if (!slot || !plan.parts[slot].bond) return { why: 'Nothing to pry here' };
      const list = dev.slots[slot].points.map((_, i) => model.points[slot]?.[i] ?? middleOf(piece)), near = list.map((mm, i) => ({ i, mm, far: c.point(piece, mm).distanceTo(hit.at) })).sort((a, b) => a.far - b.far)[0];
      return { action: 'pry', target: { slot, point: near.i }, options: { tool: 'pry_tool' }, verb: 'Pry', name: partLabel(c, slot), how: 'Hold and lever along the seam, a little outwards. Gently', piece, at: near.mm, out: model.out[slot] ?? model.up };
    }
    if (piece.joint) {
      const j = plan.joints[piece.joint], state = dev.joints[piece.joint], m = model.joints[piece.joint], from = c.slots[j.from];
      const common = { piece, at: m.at, out: m.out };
      if (j.kind === 'solder') return { why: 'These wires are soldered on' };
      if (j.kind === 'ribbon' && (state.latch === 'shut' || state.seat >= 1 || state.seat <= 0) && shift) return { action: 'latch', target: { joint: piece.joint }, verb: 'Flip', name: 'the latch', how: 'Hold and drag', ...common };
      if (state.seat > 0) return { action: 'unplug', target: { joint: piece.joint }, options: { grip: piece.plug ? 'plug' : 'wires' }, verb: 'Pull', name: piece.plug ? 'the plug' : 'the wires', how: 'Hold and pull straight out', ...common };
      if (from) return { action: 'plugin', target: { joint: piece.joint }, verb: 'Push in', name: 'the plug', how: 'Hold and push straight in', ...common };
    }
    const { slot } = piece;
    if (!slot) return null;
    const buttons = best(Object.entries(model.buttons).map(([name, b]) => ({ name, at: c.point(c.slots.case, b.at), b })));
    if (buttons && dev.slots.case && slot !== 'back') return { action: 'button', target: { name: buttons.name }, verb: 'Press', name: buttons.name, how: 'Hold and drag to press harder', piece: c.slots.case, at: buttons.b.at, out: buttons.b.out };
    const common = { piece, at: middleOf(piece), out: model.out[slot] ?? model.up }, name = partLabel(c, slot);
    if (dev.slots[slot].state === 'removed' || dev.slots[slot].state === 'loose') return { action: 'place', target: { slot }, verb: 'Put back', name, how: 'Hold and move it to its place', ...common };
    if (shift) return { action: 'rub', target: { slot }, verb: 'Press on', name, how: 'Hold and drag to press harder', ...common };
    if (slot === 'case') return null;
    return { action: 'lift', target: { slot }, verb: 'Lift out', name, how: 'Hold and pull it straight out. Watch for wires', ...common };
  }
  const middleOf = (piece) => piece.middle ??= piece.box.getCenter(V()).multiplyScalar(1000).toArray();

  function setTarget(next) {
    const to = next && { id: `table_${next.action ?? 'do'}`, kind: 'table', ready: !next.why, why: next.why ?? '', verb: next.verb ?? '', name: next.name ?? '', how: next.how ?? '' };
    if (JSON.stringify(to) === JSON.stringify(target)) return;
    target = to;
    game.events.dispatchEvent(new CustomEvent('targetchange', { detail: { target } }));
  }
  const feel = (detail) => game.events.dispatchEvent(new CustomEvent('feel', { detail }));
  const say = (text) => { if (text) feel({ say: text, reading }); };

  // ---------- doing it ----------
  function take(next) {
    stopHold();
    if (next !== 'driver') game.repair.takeBit(null);
    hands3D.black = null;
    reading = null;
    tool = next;
    if (tool !== 'meter') feel({});
  }
  /** Lets everything go. */
  function drop() {
    stopHold();
    if (tool === 'driver') game.repair?.takeBit(null);
    tool = carried = reading = null;
    hands3D.black = null;
    setTarget(null);
  }
  function stopHold() {
    if (!session) return;
    session = null;
    game.repair.release();
  }
  function see(o) {
    const c = current(), at = c.point(o.piece, o.at), out = c.direction(o.piece, o.out), dev = R().devices[c.id];
    const j = o.target.joint && dev.joints[o.target.joint], home = o.action === 'place' && c.slots.case;
    return { at: project(at), out: projectDir(at, out), mmPerPx: mmPerPx(at), lean: out.angleTo(toEye(at)), open: j?.latch === 'open', seat: home ? project(c.point(home, o.at)) : null };
  }

  const active = () => bench.isActive();
  const onUI = (e) => e.target instanceof Element && e.target.closest('button, input, textarea, select, a, .screen');
  addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  addEventListener('pointerdown', (e) => {
    if (!active() || onUI(e)) return;
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (e.button === 2 || e.button === 1) { turning = { x: mouse.x, y: mouse.y }; return; }
    if (e.button !== 0) return;
    aim();
    offer = consider();
    if (!offer || offer.why) return;
    if (offer.do) { offer.do(); onChange(); return; }
    // The screw on the magnet of the bit has to go somewhere before the next one
    for (const [id, s] of Object.entries(R().screws)) if (s.where === 'hand') game.repair.putScrew(id, 'tray');
    const start = game.repair.hold(offer.action, offer.target, offer.options);
    if (!start.ok) { say(start.say); return; }
    const at = { x: mouse.x, y: mouse.y }, first = see(offer);
    session = { ...offer, start: at, last: at, seen: first };
  });
  addEventListener('pointerup', (e) => { if (e.button === 0) stopHold(); else if (turning) { turning = null; onChange(); } });
  addEventListener('blur', () => { stopHold(); turning = null; shift = false; });
  addEventListener('keydown', (e) => { if (e.key === 'Shift') shift = true; });
  addEventListener('keyup', (e) => { if (e.key === 'Shift') shift = false; });
  addEventListener('contextmenu', (e) => { if (active() && !onUI(e)) e.preventDefault(); });
  addEventListener('wheel', (e) => { if (active() && !onUI(e)) zoom = Math.min(1, Math.max(0, zoom - Math.sign(e.deltaY) * 0.12)); }, { passive: true });

  // ---------- each frame ----------
  const spots = (() => {
    let base = 0;
    const cells = (i) => V(-0.15 - (i % 3) * 0.095, top, 0.24 - Math.floor(i / 3) * 0.095);
    const tray = V(...TABLE_POINTS.parts_tray);
    return { reset() { base = 0; }, next(n) { base += n; }, part: (_, i) => cells(base + i), screw: (i, where) => V((where === 'tray' ? tray.x : 0.16) + (i % 6) * 0.014 - 0.03, top, (where === 'tray' ? tray.z : 0.0) + Math.floor(i / 6) * 0.014) };
  })();
  const turnBy = new THREE.Quaternion(), axis = V(), carry = { pos: V(), turn: new THREE.Quaternion() };

  /** handAt: world matrix of Joe's right hand, for a speaker he carries. */
  function placeSpeakers(dt, handAt) {
    spots.reset();
    const w = world();
    for (const [id, s] of Object.entries(speakers)) {
      const dev = R().devices[id], at = w.places[id];
      s.root.visible = dev.done !== 'return';
      const turn = new THREE.Quaternion(...(at === 'work' ? w.turns[id] : facingUp(s.model))), base = { pos: V(), turn };
      if (at === 'hands' && handAt) {
        handAt.decompose(carry.pos, carry.turn, axis);
        base.pos.copy(frame.worldToLocal(carry.pos.add(V(0, -0.1, 0.03).applyQuaternion(carry.turn))));
        base.turn.copy(carry.turn).premultiply(frame.quaternion.clone().invert());
      } else {
        const spot = placeAt(at), box = s.box ??= new THREE.Box3().setFromPoints(Object.values(s.slots).flatMap((p) => [p.box.min, p.box.max]));
        const turned = box.clone().applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(turn));
        base.pos.set(spot.x, spot.y - turned.min.y, spot.z);
      }
      const held = session && current() === s && ['lift', 'unplug', 'plugin'].includes(session.action) ? { ...session.target, mm: session.mm ?? 0 } : null;
      s.place(base, spots, held, at === 'hands' ? 0 : dt);
      spots.next(Object.entries(dev.slots).filter(([slot, x]) => slot !== 'case' && x.state !== 'attached' && x.unit !== null).length);
    }
  }

  const tipAt = V(), tipAxis = V(), eased = { at: V(0.1, 0.9, 0.2), axis: UP.clone() }, ARM = V(0.45, 0.25, 0.85).normalize(), ARM_LEFT = V(-0.45, 0.25, 0.85).normalize(), REST = V(0.35, 0.42, 0.84).normalize(), REST_LEFT = V(-0.45, 0.3, 0.84).normalize();
  /** The tool in the hand follows the mouse, stands on what it works on, and shakes when he is tired. */
  function placeTools(dt, f) {
    const c = current(), focus = session ?? (offer?.action ? offer : null), driver = tools.driver.group;
    const share = dt > 0 ? 1 - Math.exp(-18 * dt) : 1;
    tipAt.copy(hit?.at ?? work);
    tipAxis.set(0.25, 0.8, 0.55).normalize();
    if (focus && c) {
      if (focus.action !== 'place' && focus.action !== 'clean') c.point(focus.piece, focus.at, tipAt);
      const out = c.direction(focus.piece, focus.out);
      if (focus.action === 'turn') tipAxis.copy(out);
      else if (focus.action === 'pry') tipAxis.lerp(out, 0.3).normalize();
      if (session?.action === 'pry' && f) tipAxis.addScaledVector(out, (f.progress ?? 0) * 0.4).normalize(); // levers up as the seam opens
    } else tipAt.addScaledVector(UP, 0.012);
    if (f?.drift) tipAt.add(axis.set(f.drift.x / 1000, 0, f.drift.y / 1000));
    if (c && session?.action === 'turn') tipAt.addScaledVector(tipAxis, c.out(session.target.hole) / 1000);
    eased.at.lerp(tipAt, share);
    eased.axis.lerp(tipAxis, share).normalize();

    const rest = (group, r) => { group.position.copy(r.at); group.quaternion.copy(r.turn); };
    const bitId = BIT_OF[R().tools?.bit] ?? null, reach = (28 - 8.5) / 1000; // the bit sticks out of the driver this far
    for (const [id, bit] of Object.entries(bits)) if (id !== bitId) rest(bit.group, { at: axis.set(...bit.slot.position).add(caseAt), turn: turnBy.setFromEuler(new THREE.Euler(...bit.slot.rotation, 'ZYX')) });
    if (tool !== 'driver') rest(driver, tools.driver.rest);
    if (tool !== 'pry') rest(tools.pry.group, tools.pry.rest);
    if (tool !== 'meter') for (const p of Object.values(probes)) rest(p.group, p.rest);

    let left = false;
    if (tool === 'driver') {
      const at = eased.at.clone().addScaledVector(eased.axis, bitId ? reach : 0);
      if (session) session.roll = (session.roll ?? 0) + (session.input?.turn ?? 0);
      const grip = session && Math.sin((session.roll ?? 0) * 4) > 0 ? 'screwdriver_turn_a' : session ? 'screwdriver_turn_b' : GRIP.driver;
      driver.quaternion.copy(hands.hold('r', grip, at, eased.axis, ARM, dt));
      if (session) driver.quaternion.multiply(turnBy.setFromAxisAngle(UP, session.roll ?? 0));
      driver.position.copy(at);
      if (bitId) { bits[bitId].group.position.copy(at); bits[bitId].group.quaternion.copy(driver.quaternion); }
    } else if (tool === 'pry') {
      tools.pry.group.quaternion.copy(hands.hold('r', GRIP.pry, eased.at, eased.axis, ARM, dt));
      tools.pry.group.position.copy(eased.at);
    } else if (tool === 'meter') {
      probes.red.group.quaternion.copy(hands.hold('r', GRIP.meter, eased.at, eased.axis, ARM, dt));
      probes.red.group.position.copy(eased.at);
      const at = hands3D.black ? c.point(hands3D.black.piece, hands3D.black.mm) : eased.at.clone().add(V(-0.05, 0.03, 0.02)), lean = V(-0.35, 0.8, 0.45).normalize();
      probes.black.group.quaternion.copy(hands.hold('l', GRIP.meter, at, lean, ARM_LEFT, dt));
      probes.black.group.position.copy(at);
      left = true;
    } else {
      const pressing = session && ['button', 'rub', 'press'].includes(session.action), pinching = carried || (session && !pressing);
      const out = pressing && c ? c.direction(session.piece, session.out) : eased.axis;
      if (pressing || pinching) hands.hold('r', pressing ? 'press' : 'pinch', eased.at, out, ARM, dt);
      else hands.hold('r', 'relaxed', eased.at.clone().addScaledVector(REST, 0.19), REST, UP, dt); // an empty hand is placed by its wrist
    }
    if (carried) {
      const [id, hole] = [carried.slice(0, carried.lastIndexOf('.')), carried.slice(carried.lastIndexOf('.') + 1)], piece = speakers[id]?.screws[hole], h = speakers[id]?.model.holes[hole];
      if (piece) {
        piece.group.visible = true;
        piece.group.quaternion.setFromUnitVectors(axis.set(...h.out), UP);
        piece.group.position.copy(eased.at).sub(V(...h.at).multiplyScalar(0.001).applyQuaternion(piece.group.quaternion));
      }
    }
    if (!left) hands.hold('l', 'relaxed', V(-0.15, top + 0.06, 0.24), REST_LEFT, UP, dt);
    dial.rotation.z = SELECTOR.positions.find((p) => p.id === (tool === 'meter' ? DIAL[MODES[mode]] : DIAL.off)).angle;
    for (const color of Object.keys(probes)) drawLead(color);
    if (display.show(tool === 'meter' ? reading ?? { text: '', unit: '', beep: false } : null)) lcd.needsUpdate = true;
  }

  /** While he turns the speaker he finds what faces him in good light. The player gets no hint; found things appear in the notes. */
  function inspect(dt) {
    const c = current();
    if ((inspectIn -= dt) > 0 || !c) return;
    inspectIn = 0.25;
    const dev = R().devices[c.id], plan = planFor(dev), lamp = lampOn(), lampAt = local(bench.lamp.point);
    for (const where of game.repair.placesToInspect(c.id)) {
      const m = where === 'port' ? { piece: c.slots[plan.port], ...c.model.port } : c.model.holes[where] ? { piece: c.slots[plan.holes[where].part], ...c.model.holes[where] }
        : { piece: c.slots[where] ?? c.slots.case, at: c.model.points[where]?.[0] ?? middleOf(c.slots[where] ?? c.slots.case), out: c.model.out[where] ?? c.model.up };
      if (!m.piece?.group.visible) continue;
      const at = c.point(m.piece, m.at), out = c.direction(m.piece, m.out), eye = toEye(at), mm = frame.localToWorld(at.clone()).distanceTo(camera.position) * 1000;
      let facing = out.dot(eye);
      if (facing > 0) {
        ray.set(camera.position, frame.localToWorld(at.clone()).sub(camera.position).normalize());
        const first = ray.intersectObject(c.root, true).find((h) => visible(h.object));
        if (first && first.distance * 1000 < mm - 8 && first.object.userData.piece !== m.piece) facing = 0;
      }
      const shine = lamp ? Math.max(0, out.dot(lampAt.clone().sub(at).normalize())) : 0;
      if (game.repair.inspect(c.id, where, { facing, light: Math.min(1, 0.25 + 0.9 * shine), mm }).length) game.save.now('repair');
    }
  }

  const eye = V(), look = V(), home = { eye: V(...bench.eye), look: V(...bench.look) }, view = { x: 0, z: 0 };
  return {
    enter, drop, toWork, freePlace, inPieces, label: (id) => speakers[id]?.model.label, ids: () => Object.keys(speakers), missing,
    get target() { return target; },
    placeOf: (id) => world().places?.[id],
    worldPlace: (id) => POINTS[id].at,
    sit(id) { if (id) return toWork(id); return true; },
    /** Esc: first whatever he holds, then (false) he stands up. */
    onEsc() { if (!session && !tool && !carried) return false; drop(); return true; },
    /** Where his eyes are: leaning in with the wheel, and turning his head towards the mouse. Fills bench.eye and bench.look. */
    lean(dt) {
      const s = size(), k = 1 - Math.exp(-5 * dt), still = session || turning;
      if (!still) { view.x += (((mouse.x - s.left) / s.width - 0.5) * 0.62 - view.x) * k; view.z += (((mouse.y - s.top) / s.height - 0.5) * 0.24 - view.z) * k; }
      const near = zoom * (hit?.speaker || session || current() ? 1 : 0.5);
      look.copy(home.look).add(V(0, 0, 0)).lerp(frame.localToWorld(work.clone().add(V(0, 0.02, 0))), near);
      const side = V(1, 0, 0).applyQuaternion(frame.quaternion), front = V(0, 0, 1).applyQuaternion(frame.quaternion), turn = 1 - 0.75 * near;
      eye.copy(home.eye).lerp(frame.localToWorld(work.clone().add(V(0, 0.15, 0.09))), near);
      look.addScaledVector(side, view.x * turn).addScaledVector(front, view.z * turn);
      eye.addScaledVector(side, view.x * turn * 0.35);
      eye.toArray(bench.eye);
      look.toArray(bench.look);
    },
    update(dt, { sitting, handAt }) {
      const playing = game.isPlaying && !!game.repair;
      if (!playing) { hands.group.visible = false; for (const s of Object.values(speakers)) s.root.visible = false; return; }
      hands.group.visible = sitting;
      let f = null;
      if (dt > 0) {
        if (sitting) {
          if (turning && current()) { // the right button turns the speaker like a ball in the hand
            const w = world(), id = current().id, dx = mouse.x - turning.x, dy = mouse.y - turning.y, right = V(1, 0, 0).applyQuaternion(camera.quaternion).applyQuaternion(frame.quaternion.clone().invert());
            const q = new THREE.Quaternion(...w.turns[id]);
            q.premultiply(turnBy.setFromAxisAngle(right, dy * 0.008)).premultiply(turnBy.setFromAxisAngle(UP, dx * 0.008)).normalize();
            w.turns[id] = q.toArray();
            turning = { x: mouse.x, y: mouse.y };
          }
          aim();
          if (!session) offer = consider();
          setTarget(session ?? offer);
        }
        let input = null;
        if (session && !current()) stopHold();
        if (session) {
          const now = { x: mouse.x, y: mouse.y };
          session.seen = see(session);
          input = session.input = inputFor({ action: session.action, start: session.start, last: session.last, now }, session.seen, { shift, dt });
          session.mm = session.action === 'lift' ? input.mm : 0;
          session.last = now;
          if (tool === 'driver') { // metal near the bare battery contacts sparks
            const c = current(), board = c.slots.board ?? c.slots.case;
            input.terminalMm = Math.min(...c.model.contacts.map((mm) => c.point(board, mm).distanceTo(eased.at))) * 1000;
          }
        }
        f = game.repair.update(dt, input);
        if (f.reading) reading = f.reading;
        if (f.events.some((e) => ['part_cracked', 'battery_punctured', 'wire_torn', 'cleaned', 'finished'].includes(e.type))) for (const s of Object.values(speakers)) s.build();
        if (session && f.events.some((e) => ['screw_out', 'part_loose', 'part_removed', 'part_placed', 'unplugged', 'plugged', 'part_cracked'].includes(e.type))) stopHold();
        if (session || f.tint > 0 || tinted) feel({ tint: f.tint, risk: f.risk, reading });
        tinted = f.tint > 0;
        if (sitting) inspect(dt);
        shapeBits();
      }
      placeSpeakers(dt, handAt);
      placeTools(dt, f);
    },
  };
}
