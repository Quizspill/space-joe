// The work table: the speakers, the tools and Joe's hands, and the mouse that moves them.
// It shows game.state.repair and never changes it: every change goes through the actions in src/repair/API.md.
import * as THREE from 'three';
import { TABLE_POINTS, PLACES, POINTS } from '../models/garage/garage.parts.js';
import { buildBit, buildCase, buildDriver } from '../models/tools/screwdriver.js';
import { BITS, CASE } from '../models/tools/screwdriver.parts.js';
import { buildSpudger } from '../models/tools/spudger.js';
import { buildLead, buildMultimeter, buildPlug, buildProbe, leadPoints } from '../models/tools/multimeter.js';
import { JACKS, METER, PLUG, PROBE, SELECTOR } from '../models/tools/multimeter.parts.js';
import { buildAlcohol, buildGlue, buildPartsTray, buildSwab, buildToothpick, buildTowel, buildTray } from '../models/tools/household.js';
import { PARTS_TRAY, screwSpot, TOWEL } from '../models/tools/household.parts.js';
import { buildCharger, buildUsbCable, buildUsbPlug, usbCablePoints } from '../models/tools/charger.js';
import { CHARGER, PLUG_FOR, USB } from '../models/tools/charger.parts.js';
import { light, lightFrom } from '../models/tools/light.js';
import { createMeterDisplay } from '../ui/meter-display.js';
import { planFor } from '../repair/device.js';
import { castRay } from './ray.js';
import { fixedParts, flattened, movingPart, standingModel } from './house-view.js';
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
const FAR = 0.9; // START VALUE: metres from which a closed speaker is drawn as its light model
const NEAR_PX = 16, SPOT_MM = 6; // START VALUES: how close the cursor must be to a screw, a button or a metal point
// Everything that lies on the table, in the table's space. START VALUES: chosen so that nothing overlaps and small things are close by.
const LAYOUT = { towel: [0, 0.75, 0.12], tray: [0.39, 0.75, -0.09], parts: [0.39, 0.75, -0.25], case: [0.6, 0.75, -0.19], meter: [0.6, 0.75, 0.0], alcohol: [-0.42, 0.75, -0.04], sticks: 0.05, glue: 0.47 };
const STICKS = { pry: 0.29, toothpick: 0.33, swab: 0.36 }; // x of the long thin tools: they lie side by side, tip at the back
const GRIP = { pry: 'pry', toothpick: 'probe', swab: 'probe', glue: 'pinch', cable: 'pinch' };
const NAMES = { driver: 'Screwdriver', pry: 'Pry tool', meter: 'Multimeter', toothpick: 'Toothpick', swab: 'Cotton swab with alcohol', glue: 'Glue', cable: 'Charging cable' };
const short = (text) => text.replace(/[(,;].*$/, '').trim();

/** Loads the models the game's speakers need. A speaker without a finished model is left out (readySpeakers keeps those out of new games). */
export async function loadSpeakerModels(ids = Object.keys(speakerModels)) {
  return Object.fromEntries(await Promise.all(ids.filter((id) => speakerModels[id]).map(async (id) => {
    const model = await speakerModels[id].load(), more = { label: speakerModels[id].label, plan: planFor };
    return [id, { ...model, ...more, revisions: Object.fromEntries(Object.entries(model.revisions ?? {}).map(([k, m]) => [k, { ...m, ...more }])) }];
  })));
}

export function createTable({ game, kit, lamps, scene, camera, canvas, bench, hands: handData, models, lampOn, deskLight, onChange, onMoved }) {
  const R = () => game.state.repair, world = () => game.state.world;
  const frame = new THREE.Group(); // the table's own space: x right, y up, z towards Joe, zero on the floor under its middle
  frame.position.set(...PLACES.table.at);
  frame.rotation.y = PLACES.table.turn;
  scene.add(frame);
  frame.updateMatrixWorld(true);
  const local = (p) => frame.worldToLocal(V(...p)), work = V(...TABLE_POINTS.work).add(V(0, TOWEL.surfaceY, 0)), top = TABLE_POINTS.work[1];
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
  const caseAt = V(...LAYOUT.case);
  put(buildTowel, LAYOUT.towel);
  put(buildTray, LAYOUT.tray);
  put(buildPartsTray, LAYOUT.parts);
  put(() => buildAlcohol(0.8), LAYOUT.alcohol);
  const lid = new THREE.Group(), closed = buildCase(), isLid = (p) => CASE.lid.parts.includes(p.name);
  put(() => ({ ...closed, parts: closed.parts.filter((p) => !isLid(p)) }), caseAt.toArray());
  lid.position.set(...CASE.lid.point).add(caseAt);
  lid.rotation.x = CASE.lid.open;
  lid.add(fixedParts(closed.parts.filter(isLid).map((p) => ({ ...p, position: p.position.map((v, i) => v - CASE.lid.point[i]) })), kit, lamps));
  frame.add(lid);

  let afar = null, things = null; // see acrossTheRoom
  const bits = {};
  for (const slot of CASE.slots) bits[slot.bit] = { slot, wear: null, group: null };
  const wearOf = (id) => { const w = R().tools?.bits?.[ruleBit[id] ?? id.toUpperCase()] ?? 1; return w > 0.66 ? 'new' : w > 0.33 ? 'worn' : 'rounded'; };
  function shapeBits() {
    for (const [id, bit] of Object.entries(bits)) {
      const wear = wearOf(id);
      if (bit.wear === wear) continue;
      if (bit.group) { frame.remove(bit.group); if (things) things = things.filter((o) => o !== bit.group); }
      Object.assign(bit, { wear, group: tag(put(() => buildBit(id, wear), [0, 0, 0]), { bit: id }) });
      if (things) { things.push(bit.group); bit.group.visible = !afar.visible; }
    }
  }
  shapeBits();

  const LYING = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), PI / 2); // tip at the back, handle towards Joe
  const tools = {
    driver: { group: tag(put(buildDriver, [0, 0, 0]), { tool: 'driver' }), rest: { at: V(...CASE.driverBed.position).add(caseAt), turn: new THREE.Quaternion().setFromEuler(new THREE.Euler(...CASE.driverBed.rotation, 'ZYX')) } },
    ...Object.fromEntries([['pry', () => buildSpudger('new'), 0.0028], ['toothpick', () => buildToothpick('new'), 0.0011], ['swab', () => buildSwab('wet', 'new'), 0.0026]].map(([id, build, y]) =>
      [id, { group: tag(put(build, [0, 0, 0]), { tool: id }), rest: { at: V(STICKS[id], top + y, LAYOUT.sticks), turn: LYING } }])),
    glue: { group: tag(put(() => buildGlue('full'), [0, 0, 0]), { tool: 'glue' }), rest: { at: V(LAYOUT.glue, top + 0.0105, LAYOUT.sticks), turn: LYING } },
  };

  // The meter lies on its back. Its dial, probes, leads and display are moved here.
  const display = createMeterDisplay(), lcd = new THREE.CanvasTexture(display.canvas);
  lcd.colorSpace = THREE.SRGBColorSpace;
  const meter = new THREE.Group(), dial = new THREE.Group(), body = buildMultimeter('off');
  meter.position.set(LAYOUT.meter[0], top + METER.size[2] / 2000, LAYOUT.meter[2]);
  meter.rotation.x = -PI / 2;
  meter.add(tag(fixedParts(body.parts.filter((p) => p.name !== 'lcd_readout' && !SELECTOR.parts.includes(p.name)), kit, lamps), { tool: 'meter' }), dial);
  for (const part of body.parts.filter((p) => SELECTOR.parts.includes(p.name))) dial.add(tag(movingPart({ ...part, position: [0, 0, 0] }, kit, lamps), { tool: 'meter' }));
  dial.position.set(...SELECTOR.center);
  const readout = movingPart(body.parts.find((p) => p.name === 'lcd_readout'), kit, lamps);
  readout.material = Object.assign(readout.material.clone(), { map: lcd, lightsNode: readout.material.lightsNode }); // clone() forgets which lamps light it
  meter.add(readout);
  frame.add(meter);
  meter.updateMatrixWorld(true);
  const inFrame = (p) => frame.worldToLocal(meter.localToWorld(V(...p)));
  const probes = Object.fromEntries([['black', JACKS.com, 0.4], ['red', JACKS.vma, 0.43]].map(([color, jack, x]) => {
    const plug = fixedParts(buildPlug(color).parts, kit, lamps);
    plug.position.set(...jack.point);
    meter.add(plug);
    const rest = { at: V(x, top + 0.005, LAYOUT.sticks), turn: LYING };
    const jackEnd = inFrame([jack.point[0], jack.point[1], jack.point[2] + PLUG.cable.point[2]]);
    return [color, { group: tag(put(() => buildProbe(color), [0, 0, 0]), { tool: 'meter' }), rest, jackEnd, jackDir: frame.worldToLocal(meter.localToWorld(V(0, 0, 1))).sub(frame.worldToLocal(meter.localToWorld(V()))).normalize(), lead: null, line: null, last: V() }];
  }));
  const onFloor = (x, z) => (Math.abs(x) < PLACES.table.size[0] / 2 && Math.abs(z) < PLACES.table.size[2] / 2 ? top : 0); // a lead can hang over the edge
  /** A cable that moves gets a new shape in the same mesh. */
  function redraw(mesh, part) {
    const geometry = kit.geometry(part);
    if (mesh) { mesh.geometry.dispose(); mesh.geometry = geometry; return mesh; }
    const made = movingPart(part, kit, lamps);
    made.position.set(0, 0, 0);
    made.frustumCulled = false;
    frame.add(made);
    return made;
  }
  function drawLead(color) {
    const p = probes[color], { group } = p, end = V(...PROBE.cable.point).applyQuaternion(group.quaternion).add(group.position);
    if (p.lead && p.last.distanceTo(end) < 0.0005) return;
    p.last.copy(end);
    p.line = leadPoints({ from: p.jackEnd.toArray(), fromDir: p.jackDir.toArray(), to: end.toArray(), toDir: V(...PROBE.cable.dir).applyQuaternion(group.quaternion).toArray() }, { floor: onFloor, previous: p.line });
    p.lead = redraw(p.lead, buildLead(color, p.line, true).parts[0]);
  }

  // Phone charger in the power strip next to the lamp, and its cable. The small plug fits the speaker on the table; the cable stays in when he lets go.
  const outlet = V(...TABLE_POINTS.power_outlets).add(V(-0.05, 0, 0)), brick = put(buildCharger, outlet.toArray(), [-PI / 2, 0, 0]); // START VALUE: the outlet beside the lamp's
  brick.updateMatrix();
  const socket = V(...CHARGER.socket.point).applyMatrix4(brick.matrix), plugA = put(() => buildUsbPlug('a'), [0, 0, 0]);
  plugA.quaternion.setFromUnitVectors(UP, V(...CHARGER.socket.into).negate().applyQuaternion(brick.quaternion));
  plugA.position.copy(socket);
  const usbEnd = V(...USB.a.cable.point).applyQuaternion(plugA.quaternion).add(plugA.position), usbDir = UP.clone().applyQuaternion(plugA.quaternion);
  const cable = { group: new THREE.Group(), ends: {}, kind: 'micro', mesh: null, line: null, last: V(), rest: { at: V(-0.33, top + 0.0035, -0.02), turn: new THREE.Quaternion().setFromEuler(new THREE.Euler(PI / 2, 0, PI, 'ZYX')) } };
  for (const kind of new Set(Object.values(PLUG_FOR))) { cable.ends[kind] = tag(fixedParts(buildUsbPlug(kind).parts, kit, lamps), { tool: 'cable' }); cable.group.add(cable.ends[kind]); }
  frame.add(cable.group);
  function drawCable() {
    for (const [kind, end] of Object.entries(cable.ends)) end.visible = kind === cable.kind;
    const { group } = cable, end = V(...USB[cable.kind].cable.point).applyQuaternion(group.quaternion).add(group.position);
    if (cable.mesh && cable.last.distanceTo(end) < 0.0005) return;
    cable.last.copy(end);
    cable.line = usbCablePoints({ from: usbEnd.toArray(), fromDir: usbDir.toArray(), to: end.toArray(), toDir: UP.clone().applyQuaternion(group.quaternion).toArray() }, { floor: onFloor, previous: cable.line });
    cable.mesh = redraw(cable.mesh, buildUsbCable(cable.line, true).parts[0]);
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
      speakers[id] = createSpeaker(id, models[dev.sheet].revisions[dev.revision] ?? models[dev.sheet], kit, lamps, R);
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
    settle = 1;
    onChange();
    return true;
  }

  // ---------- what the mouse is on ----------
  const mouse = { x: 0, y: 0 }, ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), size = () => canvas.getBoundingClientRect();
  let tool = null, mode = 0, carried = null, hit = null, offer = null, session = null, turning = null, shift = false, target = null, zoom = 0, reading = null, tinted = false, inspectIn = 0;
  const hands3D = { black: null };
  let settle = 0; // seconds until everything that was moved lies still: then the room's other lamps draw their shadows again
  const project = (p) => { const s = size(), v = frame.localToWorld(p.clone()).project(camera); return { x: (v.x + 1) / 2 * s.width + s.left, y: (1 - v.y) / 2 * s.height + s.top }; };
  const projectDir = (p, d) => { const a = project(p), b = project(p.clone().addScaledVector(d, 0.01)), scale = 0.01 / (mmPerPx(p) / 1000); return { x: (b.x - a.x) / scale, y: (b.y - a.y) / scale }; };
  const mmPerPx = (p) => frame.localToWorld(p.clone()).distanceTo(camera.position) * 2000 * Math.tan(camera.fov * PI / 360) / size().height;
  const toEye = (p) => frame.worldToLocal(camera.position.clone()).sub(p).normalize();
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  function aim() {
    const s = size();
    ndc.set((mouse.x - s.left) / s.width * 2 - 1, 1 - (mouse.y - s.top) / s.height * 2);
    ray.setFromCamera(ndc, camera);
    const held = tool === 'cable' ? cable.group : tools[tool]?.group, inHand = tool === 'driver' ? bits[BIT_OF[R().tools.bit]]?.group : null;
    const things = frame.children.filter((o) => o.visible && o !== hands.group && o !== held && o !== inHand && !(tool === 'meter' && Object.values(probes).some((p) => p.group === o || p.lead === o)) && !(tool === 'cable' && o === cable.mesh));
    const first = castRay(ray, things).find((h) => (h.object.userData.piece || h.object.userData.tool || h.object.userData.bit));
    const plane = new THREE.Plane(V(0, 1, 0), -(frame.position.y + top)), onTable = ray.ray.intersectPlane(plane, V());
    const at = first?.point ?? onTable;
    const small = first || !at ? null : [...Object.entries(bits).map(([bit, b]) => ({ bit, at: b.group.position })), ...[['pry', tools.pry], ['toothpick', tools.toothpick], ['swab', tools.swab], ['meter', probes.red], ['meter', probes.black]].flatMap(([id, t]) => [0.02, 0.05, 0.08].map((z) => ({ tool: id, at: t.rest.at.clone().add(V(0, 0, z)) })))]
      .filter((x) => x.tool !== tool && x.bit !== BIT_OF[R().tools?.bit]).map((x) => ({ ...x, px: dist(project(x.at), mouse) })).filter((x) => x.px < NEAR_PX).sort((a, b) => a.px - b.px)[0]; // thin things are hard to hit exactly
    hit = at && { at: frame.worldToLocal(at.clone()), ...first?.object.userData, ...(small && { bit: small.bit, tool: small.tool }), speaker: first && Object.values(speakers).find((s) => { let o = first.object; while (o && o !== s.root) o = o.parent; return o; }) };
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
    const c = current(), screwId = hit.piece?.hole && `${hit.speaker.id}.${hit.piece.hole}`; // named after the speaker and hole it came from
    const s = screwId && c && Object.values(R().devices[c.id].holes).some((h) => h.screw === screwId) ? c : hit.speaker; // the donor's screw in this one is part of this one
    if (c && screwId && !carried && ['tray', 'mat'].includes(R().screws[screwId]?.where)) return tool ? { why: 'Put the tool down first' } : { verb: 'Pick up', name: 'the screw', do() { carried = screwId; } };
    const spare = s && c && s !== c && hit.piece?.slot;
    if (spare && R().devices[s.id].slots[spare]?.state === 'removed' && R().devices[c.id].slots[spare] && R().devices[s.id].sheet === R().devices[c.id].sheet) { // a part of the other speaker, for this one
      const name = partLabel(s, spare), mine = R().devices[c.id].slots[spare];
      if (mine.state !== 'removed') return { why: `First take the old ${name} out` };
      return { verb: 'Use this one', name, how: 'The two parts change places', do() {
        const done = game.repair.swapIn(spare, R().devices[s.id].slots[spare].unit);
        if (!done.ok) return say(done.say);
        s.build(); c.build();
        settle = 1;
      } };
    }
    if (s && s !== c) return { verb: 'Put on the work area', name: s.model.label, do() { toWork(s.id); } };
    if (!c) return null;
    const dev = R().devices[c.id], plan = planFor(dev), model = c.model;
    cable.kind = PLUG_FOR[plan.sheet.chargePort] ?? cable.kind;
    const best = (list, limit = NEAR_PX) => list.map((x) => ({ ...x, px: dist(project(x.at), mouse) })).filter((x) => x.px < limit && x.at.distanceTo(hit.at) < SPOT_MM / 1000 + 0.004).sort((a, b) => a.px - b.px)[0];

    if (carried) { // a screw between the fingers
      const hole = best(Object.entries(model.holes).filter(([h]) => dev.holes[h] && dev.holes[h].screw === null && c.slots[plan.holes[h].part]).map(([h, m]) => ({ hole: h, at: c.point(c.slots[plan.holes[h].part], m.at) })));
      const id = carried;
      if (hole) return { verb: 'Put the screw in this hole', name: '', do() { const done = game.repair.startScrew(id, hole.hole); if (done.ok) carried = null; else say(done.say); } };
      return { verb: 'Lay the screw down', name: '', do() { game.repair.putScrew(id, Math.abs(hit.at.x - LAYOUT.tray[0]) < 0.14 && Math.abs(hit.at.z - LAYOUT.tray[2]) < 0.07 ? 'tray' : 'mat'); carried = null; } };
    }
    if (tool === 'driver') {
      const hole = best(Object.entries(dev.holes).filter(([, h]) => h.screw && screwPiece(h.screw)?.group.visible).map(([h]) => ({ hole: h, at: c.point(c.slots[plan.holes[h].part], model.holes[h].at) })));
      if (!hole) return hit.piece?.slot ? { why: 'The screwdriver needs a screw' } : null;
      return { action: 'turn', target: { hole: hole.hole }, verb: 'Turn', name: 'the screw', how: 'Hold and move the mouse in a circle. Left loosens, right tightens. Shift: lean on it', piece: c.slots[plan.holes[hole.hole].part], at: model.holes[hole.hole].at, out: model.holes[hole.hole].out };
    }
    if (tool === 'meter') {
      const metal = best(game.repair.testPoints(c.id).map((p) => ({ ...p, piece: c.plugs[model.testOn[p.id]] ?? c.slots[p.slot], mm: model.test[p.id] })).filter((p) => p.mm && p.piece?.group.visible).map((p) => ({ ...p, at: c.point(p.piece, p.mm) })), NEAR_PX * 1.5);
      if (!metal) return hit.piece ? { why: 'The probes need bare metal' } : null;
      if (!hands3D.black) return { verb: 'Black probe on', name: metal.say, how: 'Then hold the red probe on a second point', do() { hands3D.black = { id: metal.id, piece: metal.piece, mm: metal.mm }; } };
      if (hands3D.black.id === metal.id) return { verb: 'Take the black probe off', name: '', do() { hands3D.black = null; } };
      return { action: 'probe', target: { red: metal.id, black: hands3D.black.id }, options: { mode: MODES[mode] }, verb: 'Red probe on', name: metal.say, how: 'Hold still to read the meter', piece: metal.piece, at: metal.mm, out: model.up };
    }
    const port = best([{ piece: c.slots[plan.port] ?? c.slots.case, at: c.point(c.slots[plan.port] ?? c.slots.case, model.port.at) }], NEAR_PX * 1.5), portAt = port && { piece: port.piece, at: model.port.at, out: model.port.out };
    if (tool === 'cable') {
      if (dev.port.cable) return { verb: 'Pull out', name: 'the cable', do() { game.repair.unplugCable(); } };
      return port ? { action: 'cable', target: {}, verb: 'Push in', name: 'the cable', how: 'Hold and push straight in', ...portAt } : hit.piece ? { why: 'The cable goes into the charging port' } : null;
    }
    const piece = hit.piece;
    if (!piece) return null;
    if (tool === 'toothpick' || tool === 'swab') {
      const common = { action: 'clean', options: { tool }, verb: 'Clean', how: 'Hold and rub back and forth. Shift: rub harder' };
      if (port) return { ...common, target: { port: true }, name: 'the charging port', ...portAt };
      if (piece.joint) return { ...common, target: { joint: piece.joint }, name: 'the contacts', piece, at: model.joints[piece.joint].at, out: model.joints[piece.joint].out };
      const button = c.slots.case && best(Object.values(model.buttons).map((b) => ({ b, at: c.point(c.slots.case, b.at) })));
      if (button) return { ...common, target: { buttons: true }, name: 'the buttons', piece: c.slots.case, at: button.b.at, out: button.b.out };
      return piece.slot ? { ...common, target: { slot: piece.slot }, name: partLabel(c, piece.slot), piece, at: middleOf(piece), out: model.out[piece.slot] ?? model.up } : { why: 'Nothing to clean here' };
    }
    if (piece.hole) return { why: 'This needs the screwdriver' };
    if (tool === 'pry' || tool === 'glue') {
      const { slot } = piece;
      if (!slot || !plan.parts[slot].bond) return { why: tool === 'pry' ? 'Nothing to pry here' : 'No glue goes here' };
      const near = nearestPoint(c, piece, slot);
      if (tool === 'glue') return { action: 'press', target: { slot, point: near.i }, options: { glue: true }, verb: 'Glue and press', name: partLabel(c, slot), how: 'Hold and drag to press harder. Then let it dry', piece, at: near.mm, out: model.out[slot] ?? model.up };
      return { action: 'pry', target: { slot, point: near.i }, options: { tool: 'pry_tool' }, verb: 'Pry', name: partLabel(c, slot), how: 'Hold and lever along the seam, a little outwards. Gently', piece, at: near.mm, out: model.out[slot] ?? model.up };
    }
    if (piece.joint) {
      const j = plan.joints[piece.joint], state = dev.joints[piece.joint], m = model.joints[piece.joint], from = c.slots[j.from];
      const common = { piece, at: m.at, out: m.out };
      if (j.kind === 'solder') return { why: 'These wires are soldered on' };
      if (piece.latch) return { action: 'latch', target: { joint: piece.joint }, verb: 'Flip', name: 'the latch', how: 'Hold and drag', piece, at: piece.latch.pivot, out: m.out };
      if (state.seat > 0 && !shift) return { action: 'unplug', target: { joint: piece.joint }, options: { grip: piece.plug || j.kind === 'ribbon' ? 'plug' : 'wires' }, verb: 'Pull', name: piece.plug ? 'the plug' : j.kind === 'ribbon' ? 'the ribbon' : 'the wires', how: 'Hold and pull straight out. Shift: push it in', ...common };
      if (from) return { action: 'plugin', target: { joint: piece.joint }, verb: 'Push in', name: j.kind === 'ribbon' ? 'the ribbon' : 'the plug', how: 'Hold and push straight in', ...common };
    }
    const { slot } = piece;
    if (!slot) return null;
    const buttons = best(Object.entries(model.buttons).map(([name, b]) => ({ name, at: c.point(c.slots.case, b.at), b })).filter((x) => c.direction(c.slots.case, x.b.out).dot(toEye(x.at)) > 0)); // only from outside; the bare strip or board behind them is lifted instead
    if (buttons && dev.slots.case && slot !== 'back' && slot !== plan.buttons?.host) return { action: 'button', target: { name: buttons.name }, verb: 'Press', name: buttons.name, how: 'Hold and drag to press harder', piece: c.slots.case, at: buttons.b.at, out: buttons.b.out };
    const common = { piece, at: middleOf(piece), out: model.out[slot] ?? model.up }, name = partLabel(c, slot);
    if (dev.slots[slot].state === 'removed' || dev.slots[slot].state === 'loose') return { action: 'place', target: { slot }, verb: 'Put back', name, how: 'Hold and move it to its place. Right drag turns it, right click turns it over', ...common };
    if (shift && plan.parts[slot].bond) { // pressing a clip or a glued edge back down
      const near = nearestPoint(c, piece, slot);
      return { action: 'press', target: { slot, point: near.i }, verb: 'Press down', name, how: 'Hold and drag to press harder', piece, at: near.mm, out: common.out };
    }
    if (shift) return { action: 'rub', target: { slot }, verb: 'Press on', name, how: 'Hold and drag to press harder', ...common };
    if (slot === 'case') return null;
    return { action: 'lift', target: { slot }, verb: 'Lift out', name, how: 'Hold and pull it straight out. Watch for wires', ...common };
  }
  /** Where a clip or a glued spot is. Without a list from the modeller they lie evenly around the edge of the part. */
  function pointsOf(c, slot) {
    const n = R().devices[c.id].slots[slot].points.length, known = c.model.points[slot], piece = c.slots[slot];
    if (known?.length === n) return known;
    if (n === 1) return [middleOf(piece)];
    if (piece.ring?.length === n) return piece.ring;
    const middle = V(...middleOf(piece)), half = piece.box.getSize(V()).multiplyScalar(500), out = V(...(c.model.out[slot] ?? c.model.up)).normalize();
    const a = V(Math.abs(out.x) > 0.6 ? 0 : 1, 0, Math.abs(out.x) > 0.6 ? 1 : 0), b = out.clone().cross(a), reach = (d) => Math.abs(d.x) * half.x + Math.abs(d.y) * half.y + Math.abs(d.z) * half.z;
    return (piece.ring = Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n * 2 * PI; return middle.clone().addScaledVector(a, Math.cos(t) * reach(a)).addScaledVector(b, Math.sin(t) * reach(b)).addScaledVector(out, reach(out)).toArray(); }));
  }
  const nearestPoint = (c, piece, slot) => pointsOf(c, slot).map((mm, i) => ({ i, mm, far: c.point(piece, mm).distanceTo(hit.at) })).sort((a, b) => a.far - b.far)[0];
  const screwPiece = (id) => { const at = id.lastIndexOf('.'); return speakers[id.slice(0, at)]?.screws[id.slice(at + 1)]; };
  /** The part under the mouse that lies on the table, or the one it is fixed to: 'speaker.slot'. */
  const partUnder = () => { const { speaker, piece } = hit ?? {}; const slot = piece?.slot && speaker.carrier(piece.slot); return slot && slot !== 'case' ? `${speaker.id}.${slot}` : null; };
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
  /** How crooked he looks down on a screw, in radians. A part that lies on the table cannot be turned towards him, so there the hand goes straight to it. */
  function leanOf(c, piece, at, out) {
    return c.carrier(piece.slot) === 'case' ? out.angleTo(toEye(at)) : 0;
  }
  function see(o) {
    const c = current(), at = c.point(o.piece, o.at), out = c.direction(o.piece, o.out), dev = R().devices[c.id];
    const j = o.target.joint && dev.joints[o.target.joint], home = o.action === 'place' && c.slots.case;
    return { at: project(at), out: projectDir(at, out), mmPerPx: mmPerPx(at), lean: leanOf(c, o.piece, at, out), open: j?.latch === 'open', seat: home ? project(c.point(home, o.at)) : null };
  }

  const active = () => bench.isActive();
  const onUI = (e) => e.target instanceof Element && e.target.closest('button, input, textarea, select, a, .screen');
  addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  addEventListener('pointerdown', (e) => {
    if (!active() || onUI(e)) return;
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (e.button === 2 || e.button === 1) { aim(); turning = { x: mouse.x, y: mouse.y, from: { ...mouse }, part: partUnder() }; return; }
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
  addEventListener('pointerup', (e) => { if (e.button === 0) stopHold(); else if (turning) {
    const { from, part } = turning;
    if (part && dist(from, mouse) < 5) turned.set(part, { ...spots.turned(part), over: !spots.turned(part).over });
    turning = null;
    settle = 1;
    onChange();
  } });
  addEventListener('blur', () => { stopHold(); turning = null; shift = false; });
  addEventListener('keydown', (e) => { if (e.key === 'Shift') shift = true; });
  addEventListener('keyup', (e) => { if (e.key === 'Shift') shift = false; });
  addEventListener('contextmenu', (e) => { if (active() && !onUI(e)) e.preventDefault(); });
  addEventListener('wheel', (e) => { if (active() && !onUI(e)) zoom = Math.min(1, Math.max(0, zoom - Math.sign(e.deltaY) * 0.12)); }, { passive: true });

  // ---------- from across the room ----------
  function acrossTheRoom(on) {
    if (on && !afar) { // the first time everything lies in its place
      const own = new Set([hands.group, slab, cable.group, cable.mesh, ...Object.values(probes).map((p) => p.lead), ...Object.values(speakers).map((s) => s.root)]);
      things = frame.children.filter((o) => !own.has(o));
      frame.add(afar = flattened(things, frame));
    }
    if (!afar || afar.visible === on && things[0].visible === !on) return;
    afar.visible = on;
    for (const o of things) o.visible = !on;
  }

  // ---------- shadows ----------
  // While he works the desk lamp's shadow is drawn every frame, but only of what lies on the table (layer 1), not of the whole garage.
  // A plain box that only the shadow sees stands in for the table top, so the floor below stays dark.
  const slab = new THREE.Mesh(new THREE.BoxGeometry(PLACES.table.size[0], 0.02, PLACES.table.size[2]), new THREE.MeshBasicMaterial());
  slab.position.y = top - 0.012;
  slab.castShadow = true;
  slab.layers.set(1);
  frame.add(slab);
  let wasSitting = false, lampShadowAt = 0;
  function shadows(sitting) {
    if (sitting) frame.traverse((o) => { if (o !== slab) o.layers.enable(1); });
    if (sitting !== wasSitting) { deskLight.shadow.camera.layers.set(sitting ? 1 : 0); wasSitting = sitting; onMoved(); }
    const now = performance.now(); // the lamp's shadow redraws the whole table: 10 times a second is smooth enough for hands and parts
    if (sitting && deskLight.intensity > 0 && now - lampShadowAt > 100) { deskLight.shadow.needsUpdate = true; lampShadowAt = now; }
  }

  // ---------- each frame ----------
  // Where loose things lie: big parts in the parts tray, more on the towel's left side; screws in the wells of the ice tray, or on the towel
  // A part keeps its place until it goes back in: laid = part -> { x, z, w, d, y }, asked = the parts that lie there this frame
  const laid = new Map(), asked = new Set(), GAP = 0.006;
  const AREAS = [ // where to look for a free place: the parts tray, the towel's left side, then further left
    { x: LAYOUT.parts[0], z: LAYOUT.parts[2], w: 0.218, d: 0.148, y: LAYOUT.parts[1] + PARTS_TRAY.floor[1] },
    { x: -0.235, z: 0.125, w: 0.175, d: 0.35, y: top + TOWEL.surfaceY },
  ];
  function layDown(key, size) {
    for (const { x, z, w, d, y } of AREAS) {
      for (let v = z + (d - size.z) / 2; v >= z - (d - size.z) / 2 - 1e-9; v -= 0.005) for (let u = x - (w - size.x) / 2; u <= x + (w - size.x) / 2 + 1e-9; u += 0.005) {
        if ([...laid.values()].every((p) => Math.abs(p.x - u) >= (p.w + size.x) / 2 + GAP || Math.abs(p.z - v) >= (p.d + size.z) / 2 + GAP)) return { x: u, z: v, w: size.x, d: size.z, y };
      }
    }
    return { x: AREAS[0].x, z: AREAS[0].z, w: size.x, d: size.z, y: AREAS[0].y }; // no room left: on top of the others in the tray
  }
  const SIDES = [[1, 0], [-1, 0], [0, 1]], beside = new Map(); // a part on its wires -> right, left or in front of the speaker
  const turned = new Map(), AS_IT_CAME = { over: false, spin: 0 }; // parts the player turned to see their other side
  const spots = {
    turned: (key) => turned.get(key) ?? AS_IT_CAME,
    part(key, size) {
      asked.add(key);
      if (!laid.has(key)) laid.set(key, layDown(key, size));
      const { x, y, z } = laid.get(key);
      return V(x, y, z);
    },
    near(key, size, box) { // close by: the wires are short
      asked.add(key);
      const mine = key.slice(0, key.indexOf('.')), taken = [...beside].filter(([k]) => k !== key && k.startsWith(`${mine}.`)).map(([, side]) => side);
      if (!beside.has(key)) beside.set(key, [0, 1, 2].find((side) => !taken.includes(side)) ?? 0);
      const [x, z] = SIDES[beside.get(key)], c = box.getCenter(V());
      return V(c.x + x * ((box.max.x - box.min.x + size.x) / 2 + GAP), box.min.y, c.z + z * ((box.max.z - box.min.z + size.z) / 2 + GAP));
    },
    screw(i, where) {
      if (where === 'tray') return V(...LAYOUT.tray).add(V(...screwSpot(i % 40).position));
      return V(0.15 + (i % 5) * 0.012, top + TOWEL.surfaceY, 0.2 + Math.floor(i / 5) * 0.012);
    },
  };
  const turnBy = new THREE.Quaternion(), axis = V(), carry = { pos: V(), turn: new THREE.Quaternion() };

  /** What he carries, seen through his own eyes: low in front of him, a hand on each side, thumbs on top. */
  const CARRY = V(0, -0.155, -0.42), toTable = new THREE.Matrix4(), rot = new THREE.Quaternion(); // START VALUE: metres right, up and back from his eyes
  function carryInView(s, base, eyes, dt) {
    toTable.copy(frame.matrixWorld).invert().multiply(eyes.matrixWorld).decompose(carry.pos, rot, axis);
    const own = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), 0.35).multiply(new THREE.Quaternion(...facingUp(s.model))); // its top leans towards him
    const box = new THREE.Box3().setFromPoints(Object.values(s.slots).flatMap((p) => [p.box.min, p.box.max])).applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion(...facingUp(s.model)))), size = box.getSize(V());
    base.turn.copy(rot).multiply(own);
    base.pos.copy(CARRY).sub(box.getCenter(V()).applyAxisAngle(V(1, 0, 0), 0.35)).applyMatrix4(toTable);
    for (const [side, x] of [['r', 1], ['l', -1]]) {
      const back = V(0.8 * x, -0.42, 0.42).normalize(), thumb = V(0, 1, 0.35).addScaledVector(back, -V(0, 1, 0.35).dot(back)).normalize(); // towards his elbow; the side the thumb is on
      const grip = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(back.clone().cross(thumb), back, thumb));
      const at = V(x * (size.x / 2 - 0.02), size.y / 2 - 0.03, 0).applyAxisAngle(V(1, 0, 0), 0.35).add(CARRY).applyMatrix4(toTable);
      hands.place(side, 'hold_device', at, rot.clone().multiply(grip), dt);
    }
  }

  /** handAt: world matrix of Joe's right hand, for a speaker he carries. */
  function placeSpeakers(dt, handAt, sitting, eyes) {
    asked.clear();
    const w = world();
    for (const [id, s] of Object.entries(speakers)) {
      const dev = R().devices[id], at = w.places[id];
      s.root.visible = dev.done !== 'return';
      const turn = new THREE.Quaternion(...(at === 'work' ? w.turns[id] : facingUp(s.model))), base = { pos: V(), turn };
      if (at === 'hands' && eyes) carryInView(s, base, eyes, dt);
      else if (at === 'hands' && handAt) {
        handAt.decompose(carry.pos, carry.turn, axis);
        base.pos.copy(frame.worldToLocal(carry.pos.add(V(0, -0.1, 0.03).applyQuaternion(carry.turn))));
        base.turn.copy(carry.turn).premultiply(frame.quaternion.clone().invert());
      } else {
        const spot = placeAt(at), box = s.box ??= new THREE.Box3().setFromPoints(Object.values(s.slots).flatMap((p) => [p.box.min, p.box.max]));
        const turned = box.clone().applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(turn));
        base.pos.set(spot.x, spot.y - turned.min.y, spot.z);
      }
      const held = session && current() === s && ['lift', 'unplug', 'plugin'].includes(session.action) ? { ...session.target, mm: session.mm ?? 0 } : null;
      s.place(base, spots, held, at === 'hands' ? 0 : dt, speakers);
      s.distant(!sitting && frame.localToWorld(base.pos).distanceTo(camera.position) > FAR);
    }
    for (const list of [laid, beside, turned]) for (const key of list.keys()) if (!asked.has(key)) list.delete(key);
  }

  const tipAt = V(), tipAxis = V(), eased = { at: V(0.1, 0.9, 0.2), axis: UP.clone() }, ARM = V(0.85, 0.2, 0.5).normalize(), ARM_LEFT = V(-0.85, 0.2, 0.5).normalize(), REST = V(0.35, 0.42, 0.84).normalize(), REST_LEFT = V(-0.45, 0.3, 0.84).normalize();
  /** The tool in the hand follows the mouse, stands on what it works on, and shakes when he is tired. */
  function placeTools(dt, f) {
    const c = current(), focus = session ?? (offer?.action ? offer : null), driver = tools.driver.group;
    const share = dt > 0 ? 1 - Math.exp(-18 * dt) : 1;
    tipAt.copy(hit?.at ?? work);
    tipAxis.set(0.75, 0.6, 0.28).normalize(); // leaning to the right, out of his view
    if (focus && c) {
      if (focus.action !== 'place' && !(focus.action === 'clean' && session)) c.point(focus.piece, focus.at, tipAt);
      const out = c.direction(focus.piece, focus.out);
      if (focus.action === 'turn' || focus.action === 'cable') tipAxis.copy(out);
      else if (!tool && ['lift', 'place'].includes(focus.action)) { // fingers on its right edge, the hand beside it: else it hides all he does
        const corner = axis.set(0, 0, 0);
        let right = -Infinity;
        for (const x of [focus.piece.box.min.x, focus.piece.box.max.x]) for (const y of [focus.piece.box.min.y, focus.piece.box.max.y]) for (const z of [focus.piece.box.min.z, focus.piece.box.max.z]) right = Math.max(right, corner.set(x, y, z).applyQuaternion(focus.piece.turn).x + focus.piece.pos.x);
        tipAt.x = right;
        tipAxis.set(0.85, 0.45, 0.28).normalize();
      }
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
    for (const id of ['pry', 'toothpick', 'swab', 'glue']) if (tool !== id) rest(tools[id].group, tools[id].rest);
    const inPort = c && R().devices[c.id].port.cable;
    if (inPort) { const at = c.slots[planFor(R().devices[c.id]).port] ?? c.slots.case; cable.group.position.copy(c.point(at, c.model.port.at)); cable.group.quaternion.setFromUnitVectors(UP, c.direction(at, c.model.port.out)); } else if (tool !== 'cable') rest(cable.group, cable.rest);
    if (tool !== 'meter') for (const p of Object.values(probes)) rest(p.group, p.rest);

    let left = false;
    if (tool === 'driver') {
      const at = eased.at.clone().addScaledVector(eased.axis, bitId ? reach : 0);
      if (session) session.roll = (session.roll ?? 0) + (session.input?.turn ?? 0);
      const grip = session && Math.sin((session.roll ?? 0) * 4) > 0 ? 'screwdriver_turn_a' : session ? 'screwdriver_turn_b' : 'screwdriver';
      driver.quaternion.copy(hands.hold('r', grip, at, eased.axis, ARM, dt));
      if (session) driver.quaternion.multiply(turnBy.setFromAxisAngle(UP, session.roll ?? 0));
      driver.position.copy(at);
      if (bitId) { bits[bitId].group.position.copy(at); bits[bitId].group.quaternion.copy(driver.quaternion); }
    } else if (GRIP[tool]) {
      const turn = hands.hold('r', GRIP[tool], eased.at, eased.axis, ARM, dt), group = tool === 'cable' ? cable.group : tools[tool].group;
      if (!(tool === 'cable' && inPort)) { group.quaternion.copy(turn); group.position.copy(eased.at); }
    } else if (tool === 'meter') {
      probes.red.group.quaternion.copy(hands.hold('r', 'probe', eased.at, eased.axis, ARM, dt));
      probes.red.group.position.copy(eased.at);
      const at = hands3D.black ? c.point(hands3D.black.piece, hands3D.black.mm) : eased.at.clone().add(V(-0.05, 0.03, 0.02)), lean = V(-0.8, 0.6, -0.1).normalize(); // hand and lead stay left of what he measures
      probes.black.group.quaternion.copy(hands.hold('l', 'probe', at, lean, ARM_LEFT, dt));
      probes.black.group.position.copy(at);
      left = true;
    } else {
      const pressing = session && ['button', 'rub', 'press'].includes(session.action), pinching = carried || (session && !pressing);
      const out = pressing && c ? c.direction(session.piece, session.out) : eased.axis;
      if (pressing || pinching) hands.hold('r', pressing ? 'press' : 'pinch', eased.at, out, ARM, dt);
      else { // an empty hand is placed by its wrist, and stays near him: the model ends at the elbow, which must not come into view
        const { x, z } = eased.at;
        hands.hold('r', 'relaxed', V(Math.min(0.3, Math.max(0, x)), eased.at.y, Math.min(0.3, Math.max(0.16, z))).addScaledVector(REST, 0.19), REST, UP, dt);
      }
    }
    const held = carried ?? Object.keys(R().screws).find((id) => R().screws[id].where === 'hand'); // between his fingers, or on the magnetic bit it came out with
    if (held && (carried || tool === 'driver')) {
      const [id, hole] = [held.slice(0, held.lastIndexOf('.')), held.slice(held.lastIndexOf('.') + 1)], piece = speakers[id]?.screws[hole], h = speakers[id]?.model.holes[hole];
      if (piece) {
        piece.group.visible = true;
        piece.group.quaternion.setFromUnitVectors(axis.set(...h.out), carried ? UP : eased.axis);
        piece.group.position.copy(eased.at).sub(V(...h.at).multiplyScalar(0.001).applyQuaternion(piece.group.quaternion));
      }
    }
    if (!left) hands.hold('l', 'relaxed', V(-0.2, top + 0.05, 0.27), REST_LEFT, UP, dt);
    dial.rotation.z = SELECTOR.positions.find((p) => p.id === (tool === 'meter' ? DIAL[MODES[mode]] : DIAL.off)).angle;
    for (const color of Object.keys(probes)) drawLead(color);
    drawCable();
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
        const first = castRay(ray, [c.root])[0];
        if (first && first.distance * 1000 < mm - 8 && first.object.userData.piece !== m.piece) facing = 0;
      }
      const shine = lamp ? Math.max(0, out.dot(lampAt.clone().sub(at).normalize())) : 0;
      if (game.repair.inspect(c.id, where, { facing, light: Math.min(1, 0.25 + 0.9 * shine), mm }).length) game.save.now('repair');
    }
  }

  const eye = V(), look = V(), home = { eye: V(...bench.eye), look: V(...bench.look) }, view = { x: 0, z: 0 };
  let leaning = 0, away = false, toolsLie = false;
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
      const s = size(), k = 1 - Math.exp(-5 * dt), still = session || turning, part = (v) => Math.min(0.5, Math.max(-0.5, v - 0.5));
      if (!still) { view.x += (part((mouse.x - s.left) / s.width) * 0.62 - view.x) * k; view.z += (part((mouse.y - s.top) / s.height) * 0.24 - view.z) * k; }
      // Leaning in to see small things. When the mouse goes to the edge he leans back so every tool can be reached, and in again once it is back over the work.
      // On purpose a switch, not a slope: with a slope the tools run away from the mouse.
      const x = (mouse.x - s.left) / s.width, y = (mouse.y - s.top) / s.height;
      if (!still && (Math.abs(x - 0.5) > 0.36 || y < 0.14)) away = true;
      else if (still || (hit && Math.abs(hit.at.x - work.x) < 0.17 && Math.abs(hit.at.z - work.z) < 0.12)) away = false;
      leaning += ((away ? 0 : zoom) - leaning) * k;
      const near = leaning;
      look.copy(home.look).add(V(0, 0, 0)).lerp(frame.localToWorld(work.clone().add(V(0, 0.02, 0))), near);
      const side = V(1, 0, 0).applyQuaternion(frame.quaternion), front = V(0, 0, 1).applyQuaternion(frame.quaternion), turn = 1 - 0.75 * near;
      eye.copy(home.eye).lerp(frame.localToWorld(work.clone().add(V(0, 0.15, 0.09))), near);
      look.addScaledVector(side, view.x * turn).addScaledVector(front, view.z * turn);
      eye.addScaledVector(side, view.x * turn * 0.35);
      eye.toArray(bench.eye);
      look.toArray(bench.look);
    },
    update(dt, { sitting, handAt, eyes }) {
      const playing = game.isPlaying && !!game.repair;
      if (!playing) { hands.group.visible = false; for (const s of Object.values(speakers)) s.root.visible = false; return; }
      hands.group.visible = sitting || !!eyes;
      let f = null;
      if (dt > 0) {
        if (sitting) {
          if (turning?.part) { // a part that lies on the table turns where it lies
            const { over, spin } = spots.turned(turning.part);
            if (dist(turning.from, mouse) >= 5) turned.set(turning.part, { over, spin: spin + (mouse.x - turning.x) * 0.01 });
            Object.assign(turning, { x: mouse.x, y: mouse.y });
          } else if (turning && current()) { // the right button turns the speaker like a ball in the hand
            const w = world(), id = current().id, dx = mouse.x - turning.x, dy = mouse.y - turning.y, right = V(1, 0, 0).applyQuaternion(camera.quaternion).applyQuaternion(frame.quaternion.clone().invert());
            const q = new THREE.Quaternion(...w.turns[id]);
            q.premultiply(turnBy.setFromAxisAngle(right, dy * 0.008)).premultiply(turnBy.setFromAxisAngle(UP, dx * 0.008)).normalize();
            w.turns[id] = q.toArray();
            Object.assign(turning, { x: mouse.x, y: mouse.y });
            settle = 1;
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
            const c = current(), plug = c.plugs.battery;
            input.terminalMm = Math.min(...c.model.contacts.map((mm) => c.point(plug, mm).distanceTo(eased.at))) * 1000;
          }
        }
        f = game.repair.update(dt, input);
        if (f.reading) reading = f.reading;
        if (f.events.some((e) => ['part_cracked', 'battery_punctured', 'wire_torn', 'cleaned', 'finished'].includes(e.type))) for (const s of Object.values(speakers)) s.build();
        if (session && f.events.some((e) => ['screw_out', 'part_loose', 'part_removed', 'part_placed', 'unplugged', 'plugged', 'part_cracked', 'wire_torn', 'battery_punctured', 'cable_in'].includes(e.type))) stopHold(); // one mistake is one mistake: it does not go on tearing
        if (session || f.tint > 0 || tinted) feel({ tint: f.tint, risk: f.risk, reading });
        tinted = f.tint > 0;
        if (sitting) inspect(dt);
        shapeBits();
      }
      if (f?.events.length) settle = 1;
      if (settle > 0 && (settle -= dt) <= 0) onMoved();
      placeSpeakers(dt, handAt, sitting, eyes);
      if (!eyes || !toolsLie) placeTools(dt, f); // his hands are full: the tools stay where they lie
      toolsLie = true;
      acrossTheRoom(!sitting);
      shadows(sitting);
    },
  };
}
