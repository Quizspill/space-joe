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
import { covers, inPlace, isWhole, planFor } from '../repair/device.js';
import { keyOf, nextStep, partName } from '../repair/guide.js';
import { createHand } from '../repair/hand.js';
import { castRay } from './ray.js';
import { fixedParts, flattened, movingPart, standingModel } from './house-view.js';
import { createHands } from './hands.js';
import { createSpeaker } from './speaker.js';
import { speakerModels } from './speaker-models.js';

const V = (...a) => new THREE.Vector3(...a), UP = V(0, 1, 0), PI = Math.PI;
const ruleBit = { sl20: 'SL2', sl30: 'SL3', y1: 'TRI1' }, NO_RULE = ['sl15', 'y0', 'p2']; // in the case, but nothing in Stage 3 needs them
const BIT_OF = Object.fromEntries(BITS.filter((b) => !NO_RULE.includes(b.id)).map((b) => [ruleBit[b.id] ?? b.id.toUpperCase(), b.id]));
const DIAL = { off: 'off', volts: 'dcv_20', ohms: 'ohm_200', beep: 'beep' }, MODES = ['volts', 'ohms', 'beep'];
const FREE = ['table_drop_1', 'table_drop_2', 'shelf_drop_1', 'shelf_drop_2', 'old_speaker_box'];
const FIRST_PLACE = { customer: 'table_drop_1', own: 'old_speaker_box', donor: 'shelf_drop_1' };
const FAR = 0.9; // START VALUE: metres from which a closed speaker is drawn as its light model
const NEAR_PX = 18; // START VALUE: how close the cursor must be to a screw, a button or a metal point
// Everything that lies on the table, in the table's space. START VALUES: chosen so that nothing overlaps and small things are close by.
const LAYOUT = { towel: [0, 0.75, 0.12], tray: [0.39, 0.75, -0.09], parts: [0.39, 0.75, -0.25], case: [0.6, 0.75, -0.19], meter: [0.6, 0.75, 0.0], alcohol: [-0.42, 0.75, -0.04], sticks: 0.05, glue: 0.47 };
const STICKS = { pry: 0.29, toothpick: 0.33, swab: 0.36 }; // x of the long thin tools: they lie side by side, tip at the back
const GRIP = { pry: 'pry', toothpick: 'probe', swab: 'probe', glue: 'pinch', cable: 'pinch' };
const NAMES = { driver: 'Screwdriver', pry: 'Pry tool', meter: 'Multimeter', toothpick: 'Toothpick', swab: 'Cotton swab with alcohol', glue: 'Glue', cable: 'Charging cable' };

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

  const hands = createHands(handData, kit, lamps, top);
  frame.add(hands.group);

  // ---------- speakers ----------
  let speakers = {};
  const missing = (id) => !speakers[id];
  /** Sets a device down on a free place. */
  function setDown(id, dev, taken) {
    const w = world();
    if (dev.done === 'return' || dev.stored) return; // the neighbour has it back, or it is put away
    if (!models[dev.sheet]) { console.warn(`No 3D model yet for ${dev.sheet}`); return; }
    speakers[id] = createSpeaker(id, models[dev.sheet].revisions[dev.revision] ?? models[dev.sheet], kit, lamps, R);
    frame.add(speakers[id].root);
    const wanted = R().benchDevice === id ? 'work' : w.places[id];
    const ok = (p) => ['work', 'hands', ...FREE].includes(p) && !taken.has(p);
    w.places[id] = ok(wanted) && (wanted !== 'work' || R().benchDevice === id) ? wanted : [FIRST_PLACE[dev.role], ...FREE].find(ok);
    taken.add(w.places[id]);
    if (!Array.isArray(w.turns[id]) || w.turns[id].length !== 4 || !w.turns[id].every(Number.isFinite) || Math.hypot(...w.turns[id]) < 0.5) w.turns[id] = facingUp(speakers[id]);
  }
  /** The next neighbour's phone takes the place of the one that went back. */
  function arrive() {
    if (speakers.phone) frame.remove(speakers.phone.root);
    delete speakers.phone;
    delete world().places.phone;
    delete world().turns.phone;
    setDown('phone', R().devices.phone, new Set(Object.keys(speakers).map((id) => world().places[id])));
    shapeBits();
  }
  /** Something was bought, sold, put away or got out. */
  function restock() { // something was bought, sold, put away or got out
    const w = world(), devices = R().devices ?? {};
    for (const [id, s] of Object.entries(speakers)) {
      if (devices[id] && !devices[id].stored) continue;
      frame.remove(s.root);
      delete speakers[id];
      filed.delete(id);
      delete w.places[id];
      delete w.turns[id];
    }
    for (const [id, dev] of Object.entries(devices)) if (!speakers[id]) setDown(id, dev, new Set(Object.keys(speakers).map((other) => w.places[other])));
    drop();
    shapeBits();
  }
  game.events.addEventListener('stock', () => { if (game.isPlaying) restock(); });
  /** After a new game or a loaded save. */
  function enter() {
    for (const s of Object.values(speakers)) frame.remove(s.root);
    speakers = {};
    const w = world(), isMap = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
    if (!isMap(w.places)) w.places = {};
    if (!isMap(w.turns)) w.turns = {};
    game.repair.phoneJob(); // a neighbour's phone, also into a save from before there were phones
    const taken = new Set();
    for (const [id, dev] of Object.entries(R().devices ?? {})) setDown(id, dev, taken);
    drop();
    shapeBits();
  }
  /** Turns the speaker so the side `way` looks up. If that would stand it on end, it lies flat with that side towards him instead. */
  function showing(speaker, way) {
    const side = V(...way).normalize(), size = boxOf(speaker).getSize(V()), model = speaker.model;
    const length = (v) => Math.abs(v.x) * size.x + Math.abs(v.y) * size.y + Math.abs(v.z) * size.z;
    const [flat, other] = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)].filter((a) => Math.abs(a.dot(side)) < 0.5).sort((a, b) => length(a) - length(b));
    if (!other || length(side) <= 1.2 * length(flat)) return new THREE.Quaternion().setFromUnitVectors(side, UP);
    if (flat.dot(V(...model.up)) < 0) flat.negate();
    return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(flat.clone().cross(side), flat, side)).invert(); // side -> towards him, flat -> up
  }
  const facingUp = (speaker) => showing(speaker, speaker.model.up).premultiply(new THREE.Quaternion().setFromAxisAngle(UP, speaker.model.spin ?? 0)).toArray();
  const boxOf = (s) => (s.box ??= new THREE.Box3().setFromPoints(Object.values(s.slots).flatMap((p) => [p.box.min, p.box.max])));
  const freePlace = (kind = '') => FREE.find((p) => p.startsWith(kind) && !Object.values(world().places).includes(p));
  /** Where a speaker kept for parts goes: off the table. */
  const partsPlace = () => freePlace('shelf') ?? freePlace('old') ?? freePlace();
  const filed = new Set(); // already put away once; after that the player may fetch it
  const current = () => speakers[R().benchDevice];
  const inPieces = (id) => Object.entries(R().devices[id].slots).some(([slot, s]) => slot !== 'case' && s.state !== 'attached' && s.unit !== null);

  /** Puts a speaker on the work area; the one that was there moves to the back of the table, with its loose parts staying where they lie. */
  function toWork(id) {
    const before = R().benchDevice, w = world();
    const result = game.repair.toBench(id);
    if (!result.ok) { say(result.say); return false; }
    if (before && before !== id && speakers[before]) w.places[before] = (R().devices[before].done === 'parts' ? partsPlace() : freePlace('table') ?? freePlace()) ?? w.places[id];
    w.places[id] = 'work';
    black = null;
    settle = 1;
    onChange();
    return true;
  }

  // ---------- what the mouse is on ----------
  const mouse = { x: 0, y: 0 }, ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), size = () => canvas.getBoundingClientRect();
  const hand = createHand(game.repair, R);
  let metering = false, mode = 0, black = null, probing = false, hit = null, offer = null, down = false, lastThing = null, turning = null, dragging = null, target = null, zoom = 0, reading = null, tinted = false, inspectIn = 0;
  let did = null, step = null, stepKey = '', stepFor = 0, turnedFor = '', shownGuide = '';
  let settle = 0; // seconds until everything that was moved lies still: then the room's other lamps draw their shadows again
  const project = (p) => { const s = size(), v = frame.localToWorld(p.clone()).project(camera); return { x: (v.x + 1) / 2 * s.width + s.left, y: (1 - v.y) / 2 * s.height + s.top }; };
  const toEye = (p) => frame.worldToLocal(camera.position.clone()).sub(p).normalize();
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  function aim() {
    const s = size();
    ndc.set((mouse.x - s.left) / s.width * 2 - 1, 1 - (mouse.y - s.top) / s.height * 2);
    ray.setFromCamera(ndc, camera);
    const inHand = new Set([hands.group, ...(metering ? Object.values(probes).flatMap((p) => [p.group, p.lead]) : []), ...(hand.now ? [tools[hand.now.tool]?.group, cable.group, cable.mesh] : [])]);
    const first = castRay(ray, frame.children.filter((o) => o.visible && !inHand.has(o))).find((h) => (h.object.userData.piece || h.object.userData.tool || h.object.userData.bit));
    const plane = new THREE.Plane(V(0, 1, 0), -(frame.position.y + top)), at = first?.point ?? ray.ray.intersectPlane(plane, V());
    hit = at && { at: frame.worldToLocal(at.clone()), ...first?.object.userData, speaker: first && Object.values(speakers).find((x) => { let o = first.object; while (o && o !== x.root) o = o.parent; return o; }) };
  }

  /** Where a thing is: { piece, at (mm in the model), out }. Things are { slot }, { hole }, { joint }, { port }, { button }: see src/repair/guide.js. */
  function spotOf(c, thing, point) {
    const { model } = c, plan = planFor(R().devices[c.id]);
    if (thing.hole) return { piece: c.slots[plan.holes[thing.hole].part], ...model.holes[thing.hole] };
    if (thing.joint) return { piece: c.plugs[thing.joint] ?? c.plugs[`${thing.joint} wires`] ?? c.slots[plan.joints[thing.joint].from], ...model.joints[thing.joint] };
    if (thing.port) return { piece: c.slots[plan.port] ?? c.slots.case, ...model.port };
    if (thing.button) return { piece: c.slots.case, ...model.buttons[thing.button] };
    const piece = c.slots[thing.slot], out = model.out[thing.slot] ?? model.up;
    return { piece, out, at: point === undefined ? middleOf(piece) : pointsOf(c, thing.slot)[point] ?? middleOf(piece) };
  }
  const placeOnScreen = (c, thing) => { const s = spotOf(c, thing); return project(c.point(s.piece, s.at)); };

  const partLabel = (s, slot) => partName(planFor(R().devices[s.id]), slot);
  /** What the left button does here: { thing, flow, verb, name, tool } to hold, or { verb, name, do() } to click, or { why }. */
  function consider() {
    const c = current();
    if (metering) return measureAt(c);
    // The glowing thing is easy to hit: anywhere near it counts, whatever lies in front of it
    if (c && step?.thing && dist(placeOnScreen(c, step.thing), mouse) < NEAR_PX * 1.6) return offerFor(step.thing, step.flow);
    if (c && step?.swap && speakers[step.swap.device]) {
      const s = speakers[step.swap.device], piece = s.slots[step.swap.slot];
      if (dist(project(s.point(piece, middleOf(piece))), mouse) < NEAR_PX * 1.6) return otherSpeaker(s, c, step.swap.slot);
    }
    if (!hit) return null;
    if (hit.tool === 'meter') return { verb: 'Pick up', name: 'Multimeter', do() { stopHold(); metering = true; } };
    if (hit.tool || hit.bit) return { why: `${NAMES[hit.tool] ?? 'Screwdriver bits'}: Joe picks it up by himself when he needs it` };
    const s = hit.speaker, own = hit.piece?.hole && c && Object.values(R().devices[c.id].holes).some((h) => h.screw === `${s.id}.${hit.piece.hole}`); // the donor's screw in this one is part of this one
    if (s && s !== c && !own) return otherSpeaker(s, c);
    if (!c) return null;
    const dev = R().devices[c.id], plan = planFor(dev);
    const near = (list, limit) => list.map((x) => { const { piece, at, out } = spotOf(c, x.thing); const p = c.point(piece, at); return { ...x, p, px: dist(project(p), mouse), faces: c.direction(piece, out).dot(toEye(p)) }; }).filter((x) => x.px < limit && x.faces > 0.1 && x.p.distanceTo(hit.at) < 0.012).sort((a, b) => a.px - b.px)[0];
    const small = near([
      ...Object.entries(dev.holes).filter(([h, state]) => !covers(dev, plan.holes[h].under).length && inPlace(dev, plan.holes[h].part) && (state.screw || !state.snapped)).map(([hole]) => ({ thing: { hole } })),
      ...(isWhole(dev) ? [{ thing: { port: true } }, ...Object.keys(c.model.buttons).map((button) => ({ thing: { button } }))] : []),
    ], NEAR_PX);
    const piece = hit.piece, thing = small?.thing ?? (piece?.joint ? { joint: piece.joint } : piece?.slot ? { slot: piece.slot } : null);
    return thing && offerFor(thing, step?.thing && keyOf(step.thing) === keyOf(thing) ? step.flow : null);
  }
  const TOOL_WORDS = { driver: 'Screwdriver', pry: 'Pry tool', toothpick: 'Toothpick', swab: 'Cotton swab with alcohol', glue: 'Glue', cable: 'Charging cable', fingers: 'Fingers' };
  function offerFor(thing, flow = null) {
    const what = hand.look(thing, flow);
    if (!what) return null;
    if (what.why) return { why: what.why };
    if (what.do) return { verb: what.verb, name: what.name, do() { hand.start(thing); } };
    return { thing, flow: flow ?? null, action: what.action, verb: what.verb, name: what.name, tool: TOOL_WORDS[what.tool], how: what.action === 'place' ? 'Drag it into the box with the left button' : `Hold the left button · ${TOOL_WORDS[what.tool]}` };
  }
  function otherSpeaker(s, c, slot = hit?.piece?.slot) {
    if (c && slot && R().devices[s.id].slots[slot]?.state === 'removed' && R().devices[c.id].slots[slot] && R().devices[s.id].sheet === R().devices[c.id].sheet) { // a part of the other speaker, for this one
      if (R().devices[c.id].slots[slot].state !== 'removed') return { why: `First take the old ${partLabel(c, slot)} out` };
      return { verb: 'Use this one', name: partLabel(s, slot), how: 'Click', do() {
        const done = game.repair.swapIn(slot, R().devices[s.id].slots[slot].unit);
        if (!done.ok) return say(done.say);
        s.build(); c.build();
        settle = 1;
      } };
    }
    return { verb: 'Put in front of you', name: s.model.label, how: 'Click', do() { toWork(s.id); } };
  }
  function measureAt(c) {
    if (hit?.tool === 'meter') return { verb: 'Turn the dial', name: `to ${MODES[(mode + 1) % MODES.length]}`, how: 'Click. Esc: put the meter down', do() { mode = (mode + 1) % MODES.length; reading = null; } };
    if (!c || !hit) return null;
    const metal = game.repair.testPoints(c.id).map((p) => ({ ...p, piece: c.plugs[c.model.testOn[p.id]] ?? c.slots[p.slot], mm: c.model.test[p.id] })).filter((p) => p.mm && p.piece?.group.visible).map((p) => ({ ...p, px: dist(project(c.point(p.piece, p.mm)), mouse) })).filter((p) => p.px < NEAR_PX * 1.5).sort((a, b) => a.px - b.px)[0];
    if (!metal) return { why: 'The probes need bare metal. Esc: put the meter down' };
    if (!black) return { verb: 'Black probe on', name: metal.say, how: 'Click. Then hold the red probe on a second point', do() { black = { id: metal.id, piece: metal.piece, mm: metal.mm }; } };
    if (black.id === metal.id) return { verb: 'Take the black probe off', name: '', how: 'Click', do() { black = null; } };
    return { probe: { red: metal.id, black: black.id }, verb: 'Red probe on', name: metal.say, how: 'Hold still to read the meter', piece: metal.piece, at: metal.mm };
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

  // ---------- the next step ----------
  const glowing = new THREE.MeshBasicMaterial({ color: '#ffb02e', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  let glow = [], glowOn = null;
  /** The part to work on glows: its own shapes again, see-through and bright. */
  function shine(piece) {
    if (piece !== glowOn) {
      for (const mesh of glow) mesh.removeFromParent();
      glow = [];
      glowOn = piece;
      piece?.group.children.filter((o) => o.isMesh).forEach((o) => {
        const mesh = new THREE.Mesh(o.geometry, glowing);
        mesh.position.copy(o.position); mesh.quaternion.copy(o.quaternion);
        mesh.userData.piece = piece;
        glow.push(mesh);
      });
      if (glow.length) piece.group.add(...glow);
    }
    glowing.opacity = 0.16 + 0.12 * Math.sin(performance.now() / 260);
  }
  /** Turns the speaker (or the loose part) so that the player can see where to work. Once per step: after that it is his. */
  function showSide(c) {
    if (!step?.thing || hand.now || turning || turnedFor === stepKey) return;
    if (stepFor < 0.25) return;
    turnedFor = stepKey;
    const { piece, at, out } = spotOf(c, step.thing), dev = R().devices[c.id], plan = planFor(dev), way = step.thing.joint ? c.model.up : out;
    let slot = step.thing.slot ?? (step.thing.hole ? plan.holes[step.thing.hole].part : step.thing.joint ? plan.joints[step.thing.joint].to : 'case');
    if (dev.slots[slot] && dev.slots[slot].state !== 'attached' && step.thing.slot) return;
    while (dev.slots[slot] && slot !== plan.root && dev.slots[slot].state === 'attached') slot = plan.parts[slot].on;
    const body = c.slots[slot] ?? piece, faces = c.direction(step.thing.joint ? body : piece, way).dot(toEye(c.point(piece, at)));
    if (faces > 0.45) return;
    if (slot === plan.root) { world().turns[c.id] = showing(c, way).toArray(); settle = 1; }
    else if (faces < 0) { const key = `${c.id}.${slot}`; turned.set(key, { ...spots.turned(key), over: !spots.turned(key).over }); settle = 1; }
  }
  let wasLit = false;
  function guide(dt) {
    const c = current();
    step = nextStep(R(), game.repair.tuning);
    const key = step ? JSON.stringify([step.thing, step.bench, step.swap, step.job, step.fresh]) : '';
    const lit = !!c && R().devices[c.id].sheet.startsWith('phn_') && R().devices[c.id].on;
    if (lit && !wasLit) { world().turns[c.id] = showing(c, [0, 0, 1]).toArray(); settle = 1; } // it switched on: its screen turns up
    wasLit = lit;
    stepFor = key === stepKey ? stepFor + dt : 0;
    stepKey = key;
    const on = game.settings.hints && !metering;
    if (!on) step = null;
    if (step && c) showSide(c);
    let piece = null, spot = null;
    if (step && !hand.now) {
      if (step.thing && c) {
        const { thing } = step;
        piece = thing.slot ? c.slots[thing.slot] : thing.hole ? c.screws[thing.hole] : thing.joint ? c.plugs[thing.joint] ?? c.plugs[`${thing.joint} wires`] : null;
        if (thing.hole && R().devices[c.id].holes[thing.hole].screw === null) piece = null;
        spot = placeOnScreen(c, thing);
      } else if (step.swap) { const s = speakers[step.swap.device]; piece = s?.slots[step.swap.slot]; if (piece) spot = project(s.point(piece, middleOf(piece))); }
      else if (step.bench) { const s = speakers[step.bench]; if (s && world().places[step.bench].startsWith('table')) { piece = s.slots.case; spot = project(s.point(piece, middleOf(piece))); } }
    }
    if (dragging) spot = dragging.spot; // the ring marks where to let go
    shine(piece);
    BOX.visible = !!dragging;
    const f = hand.now, ring = f && { ...mouse, share: f.share };
    const detail = { say: step?.say ?? '', button: step?.job ? 'job' : step?.fresh ? `new:${step.fresh}` : step?.bench ? step.bench : null, name: step?.fresh ? step.name : step?.bench ? (R().devices[step.bench].sheet.startsWith('phn_') ? (R().devices[step.bench].role === 'customer' ? 'the neighbour’s phone' : 'your phone') : { customer: 'the neighbour’s speaker', donor: 'the cracked speaker' }[R().devices[step.bench].role] ?? 'Joe’s speaker') : '', spot, ring };
    const text = JSON.stringify(detail);
    if (text !== shownGuide) { shownGuide = text; game.events.dispatchEvent(new CustomEvent('guide', { detail })); }
  }

  // ---------- dragging a part back ----------
  const BOX = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#ffb02e', depthTest: false }));
  BOX.visible = false;
  BOX.renderOrder = 10;
  frame.add(BOX);
  const lifted = new THREE.Plane();
  /** The part follows the mouse just above its place, so that it can be put exactly there. */
  function drag() {
    const s = speakers[dragging.id], home = s.home(dragging.slot, V()), seat = s.seat(dragging.slot), box = s.slots[dragging.slot].box;
    if (!home) return;
    box.getSize(BOX.scale).multiplyScalar(1.08);
    BOX.position.copy(home);
    BOX.quaternion.copy(seat.turn);
    lifted.set(UP, -frame.localToWorld(V(0, home.y + 0.03, 0)).y);
    const s2 = size(), on = ray.setFromCamera(ndc.set((mouse.x - s2.left) / s2.width * 2 - 1, 1 - (mouse.y - s2.top) / s2.height * 2), camera) ?? ray.ray.intersectPlane(lifted, V());
    if (on) dragging.at = frame.worldToLocal(on);
    dragging.spot = project(home);
  }
  function dropPart() {
    const d = dragging;
    dragging = null;
    BOX.visible = false;
    if (d.spot && dist(d.spot, mouse) < NEAR_PX * 2.5) { start(d.offer); if (hand.now) hand.now.at = d.at; }
    else say('Drag it into the box.');
  }

  // ---------- doing it ----------
  function stopHold() {
    down = false;
    dragging = null;
    BOX.visible = false;
    if (probing) game.repair.release();
    probing = false;
    hand.stop();
  }
  /** Lets everything go. */
  function drop() {
    if (game.repair?.toBench) stopHold();
    metering = false;
    black = reading = lastThing = null;
    shine(null);
    shownGuide = '';
    game.events.dispatchEvent(new CustomEvent('guide', { detail: { say: '', button: null, spot: null, ring: null } }));
    setTarget(null);
  }
  function start(o) {
    lastThing = keyOf(o.thing);
    const done = hand.start(o.thing, o.flow);
    if (!done.ok) say(done.say);
  }

  const active = () => bench.isActive();
  const onUI = (e) => e.target instanceof Element && e.target.closest('button, input, textarea, select, a, .screen');
  addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  addEventListener('pointerdown', (e) => {
    if (!active() || onUI(e)) return;
    mouse.x = e.clientX; mouse.y = e.clientY;
    aim();
    if (e.button === 2 || e.button === 1) { turning = { x: mouse.x, y: mouse.y, from: { ...mouse }, part: partUnder() }; return; }
    if (e.button !== 0) return;
    offer = consider();
    if (!offer) return;
    if (offer.why) return say(`${offer.why}.`);
    if (offer.do) { offer.do(); offer = null; onChange(); return; }
    down = true;
    if (offer.action === 'place') { dragging = { offer, id: current().id, slot: offer.thing.slot, from: { ...mouse }, at: null }; return; }
    if (!offer.probe) return start(offer);
    const held = game.repair.hold('probe', offer.probe, { mode: MODES[mode] });
    if (held.ok) probing = { ...offer, last: { ...mouse } }; else say(held.say);
  });
  addEventListener('pointerup', (e) => { if (e.button === 0) { down = false; if (dragging) dropPart(); else if (probing) stopHold(); else hand.letGo(); } else if (turning) {
    const { from, part } = turning;
    if (part && dist(from, mouse) < 5) turned.set(part, { ...spots.turned(part), over: !spots.turned(part).over });
    turning = null;
    settle = 1;
    onChange();
  } });
  addEventListener('blur', () => { if (game.repair) stopHold(); turning = dragging = null; });
  addEventListener('contextmenu', (e) => { if (active() && !onUI(e)) e.preventDefault(); });
  addEventListener('wheel', (e) => { if (active() && !onUI(e)) zoom = Math.min(1, Math.max(-1, zoom - Math.sign(e.deltaY) * 0.15)); }, { passive: true });
  game.events.addEventListener('fetch', ({ detail }) => { if (!active()) return; if (detail.id.startsWith('new:')) { const got = game.repair.freshPart(detail.id.slice(4)); if (!got.ok) say(got.say); for (const s of Object.values(speakers)) s.build(); } else toWork(detail.id); }); // the button in the hint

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
  const AREAS = [ // where to look for a free place: the towel's left side, where he can see it, then the parts tray
    { x: -0.165, z: 0.1, w: 0.14, d: 0.24, y: top + TOWEL.surfaceY },
    { x: LAYOUT.parts[0], z: LAYOUT.parts[2], w: 0.218, d: 0.148, y: LAYOUT.parts[1] + PARTS_TRAY.floor[1] },
  ];
  function layDown(key, size) {
    for (const { x, z, w, d, y } of AREAS) {
      for (let v = z + (d - size.z) / 2; v >= z - (d - size.z) / 2 - 1e-9; v -= 0.005) for (let u = x - (w - size.x) / 2; u <= x + (w - size.x) / 2 + 1e-9; u += 0.005) {
        if ([...laid.values()].every((p) => Math.abs(p.x - u) >= (p.w + size.x) / 2 + GAP || Math.abs(p.z - v) >= (p.d + size.z) / 2 + GAP)) return { x: u, z: v, w: size.x, d: size.z, y };
      }
    }
    return { x: AREAS[0].x, z: AREAS[0].z, w: size.x, d: size.z, y: AREAS[0].y }; // no room left: on top of the others in the tray
  }
  const SIDES = [[1, 0], [0, 1], [-1, 0]], beside = new Map(); // a part on its wires -> right, left or in front of the speaker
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
  const turnBy = new THREE.Quaternion(), scale = V(), carry = { pos: V(), turn: new THREE.Quaternion() };

  /** What he carries, seen through his own eyes: low in front of him, a hand on each side, thumbs on top. */
  const CARRY = V(0, -0.155, -0.42), toTable = new THREE.Matrix4(), rot = new THREE.Quaternion(); // START VALUE: metres right, up and back from his eyes
  function carryInView(s, base, eyes, dt) {
    toTable.copy(frame.matrixWorld).invert().multiply(eyes.matrixWorld).decompose(carry.pos, rot, scale);
    const own = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), 0.35).multiply(new THREE.Quaternion(...facingUp(s))); // its top leans towards him
    const box = new THREE.Box3().setFromPoints(Object.values(s.slots).flatMap((p) => [p.box.min, p.box.max])).applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion(...facingUp(s)))), size = box.getSize(V());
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
      const dev = R().devices[id];
      let at = w.places[id];
      s.root.visible = dev.done !== 'return';
      if (dev.done !== 'parts') filed.delete(id);
      else if (!filed.has(id)) { filed.add(id); if (!at.startsWith('shelf')) { at = w.places[id] = partsPlace() ?? at; settle = 1; } }
      const turn = new THREE.Quaternion(...(at === 'work' ? w.turns[id] : facingUp(s))), base = { pos: V(), turn };
      if (at === 'hands' && eyes) carryInView(s, base, eyes, dt);
      else if (at === 'hands' && handAt) {
        handAt.decompose(carry.pos, carry.turn, scale);
        base.pos.copy(frame.worldToLocal(carry.pos.add(V(0, -0.1, 0.03).applyQuaternion(carry.turn))));
        base.turn.copy(carry.turn).premultiply(frame.quaternion.clone().invert());
      } else {
        const spot = placeAt(at), box = boxOf(s);
        const turned = box.clone().applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(turn));
        base.pos.set(spot.x, spot.y - turned.min.y, spot.z);
      }
      if (dragging?.id === id) drag();
      const held = dragging?.id === id ? { slot: dragging.slot, mm: 0, home: null, at: dragging.at } : hand.now && current() === s ? { slot: hand.now.target.slot, mm: hand.now.action === 'lift' ? hand.now.mm ?? 0 : 0, home: hand.now.action === 'place' ? hand.now.home ?? 0 : null, at: hand.now.at } : null;
      s.place(base, spots, held, at === 'hands' ? 0 : dt, speakers);
      s.distant(!sitting && frame.localToWorld(base.pos).distanceTo(camera.position) > FAR);
    }
    for (const list of [laid, beside, turned]) for (const key of list.keys()) if (!asked.has(key)) list.delete(key);
  }

  const spare = V(), tipAt = V(), tipAxis = V(), side = V(), RIGHT = V(0.3, 0.86, 0.36), eased = { at: RIGHT.clone(), axis: UP.clone() }, ARM = V(0.85, 0.35, 0.5).normalize(), ARM_LEFT = V(-0.85, 0.35, 0.5).normalize(), REST = V(0.35, 0.42, 0.84).normalize(), REST_LEFT = V(-0.45, 0.42, 0.84).normalize();
  const STROKE = 5.5, wrist = V(); // START VALUE: radians of screw turning per stroke of the hand
  let inHand = null, roll = 0, keep = 0; // the tool he used last stays in his hand for a moment
  /** The hand works on what the button is held on, and else rests beside the towel, out of the way. It shakes when he is tired. */
  function placeTools(dt, f) {
    const c = current(), now = hand.now ?? (dragging?.at ? { tool: 'fingers', action: 'place', thing: dragging.offer.thing, target: dragging.offer.thing, seconds: 0 } : null), driver = tools.driver.group, share = dt > 0 ? 1 - Math.exp(-9 * dt) : 1, travel = dt > 0 ? 1 - Math.exp(-12 * dt) : 1, take = dt > 0 ? 1 - Math.exp(-30 * dt) : 1; // START VALUES: how fast the hand and the tools move
    if (now) { inHand = now.tool; keep = 0.35; } else if ((keep -= dt) <= 0) inHand = null;
    if (!now && !inHand && R().tools?.bit) game.repair.takeBit(null);
    const tool = metering ? 'meter' : inHand;
    if (metering && c) { tipAt.copy(offer?.probe ? c.point(offer.piece, offer.at) : hit?.at ?? work); if (!offer?.probe) tipAt.addScaledVector(UP, 0.012); tipAxis.set(0.75, 0.6, 0.28).normalize(); }
    else if (now && c) {
      const { piece, at, out } = spotOf(c, now.thing, now.target.point), away = c.direction(piece, out);
      c.point(piece, at, tipAt);
      tipAxis.set(0.75, 0.6, 0.28).normalize(); // leaning to the right, out of his view
      if (now.action === 'turn' || now.action === 'cable') tipAxis.copy(away);
      else if (now.action === 'clean' || now.action === 'button') tipAxis.set(0.55, 0.45, 0.2).add(away).normalize(); // from the side it faces, so the hand does not cover the spot
      else if (['lift', 'place'].includes(now.action)) { // fingers on its right edge, the hand beside it: else it hides all he does
        const corner = side.set(0, 0, 0);
        let right = -Infinity;
        for (const x of [piece.box.min.x, piece.box.max.x]) for (const y of [piece.box.min.y, piece.box.max.y]) for (const z of [piece.box.min.z, piece.box.max.z]) right = Math.max(right, corner.set(x, y, z).applyQuaternion(piece.turn).x + piece.pos.x);
        tipAt.x = right;
        tipAxis.set(0.85, 0.45, 0.28).normalize();
      } else if (now.action === 'pry') tipAxis.lerp(away, 0.3 + 0.4 * (f?.progress ?? 0)).normalize(); // levers up as the seam opens
      else if (now.action === 'clean') tipAt.addScaledVector(side.set(1, 0, 0).cross(away).cross(away).normalize(), 0.004 * Math.sin(now.seconds * 16)); // rubs to and fro
      if (now.action === 'turn') tipAt.addScaledVector(tipAxis, c.out(now.target.hole) / 1000);
      if (f?.drift && now.action !== 'turn') tipAt.add(side.set(f.drift.x / 1000, 0, f.drift.y / 1000));
    } else if (!inHand) { tipAt.copy(RIGHT); tipAxis.copy(UP); }
    if (now?.action === 'turn' && eased.at.distanceTo(tipAt) < 0.006) eased.at.copy(tipAt); else eased.at.lerp(tipAt, share); // on the screw the tip stays on the screw
    eased.axis.lerp(tipAxis, share).normalize();

    const rest = (group, r) => { group.position.lerp(r.at, travel); group.quaternion.slerp(r.turn, travel); };
    const bitId = BIT_OF[R().tools?.bit] ?? (R().tools?.bit ? Object.keys(bits)[0] : null), // a bit with no model of its own (a phone's P2) still has to fill the gap to the screw
       reach = (28 - 8.5) / 1000; // the bit sticks out of the driver this far
    for (const [id, bit] of Object.entries(bits)) if (id !== bitId) rest(bit.group, { at: side.set(...bit.slot.position).add(caseAt), turn: turnBy.setFromEuler(new THREE.Euler(...bit.slot.rotation, 'ZYX')) });
    if (tool !== 'driver') rest(driver, tools.driver.rest);
    for (const id of ['pry', 'toothpick', 'swab', 'glue']) if (tool !== id) rest(tools[id].group, tools[id].rest);
    const inPort = c && R().devices[c.id].port.cable;
    if (inPort) { const at = c.slots[planFor(R().devices[c.id]).port] ?? c.slots.case; cable.group.position.lerp(c.point(at, c.model.port.at), travel); cable.group.quaternion.slerp(turnBy.setFromUnitVectors(UP, c.direction(at, c.model.port.out)), travel); } else if (tool !== 'cable') rest(cable.group, cable.rest);
    if (tool !== 'meter') for (const p of Object.values(probes)) rest(p.group, p.rest);

    let left = false;
    if (tool === 'driver') {
      const at = eased.at.clone().addScaledVector(eased.axis, bitId ? reach : 0), hole = now?.action === 'turn' && R().devices[c.id].holes[now.target.hole];
      if (hole) roll = (hole.turned - hole.tight) * 2 * PI + Math.sin(now.stuck * 9) * 0.1; // the driver turns with the screw
      // Fingers and wrist turn the handle in one slow stroke and come back quickly. Because it follows the screw, unscrewing strokes the other way round than screwing in
      const turning = now?.action === 'turn', phase = ((roll / STROKE) % 1 + 1) % 1, t = phase < 0.75 ? phase / 0.75 : (1 - phase) / 0.25, ease = t * t * (3 - 2 * t);
      const from = turning ? wrist.copy(ARM).applyAxisAngle(eased.axis, (ease - 0.5) * 0.6) : ARM;
      driver.quaternion.slerp(hands.hold('r', turning ? 'screwdriver_turn_a' : 'screwdriver', at.clone(), eased.axis, from, dt, turning ? { to: 'screwdriver_turn_b', t: ease } : null).multiply(turnBy.setFromAxisAngle(UP, roll)), take);
      driver.position.lerp(at, take);
      // the hand may be held up by the table: the driver still points straight into its screw
      if (turning) driver.quaternion.premultiply(turnBy.setFromUnitVectors(spare.set(0, 1, 0).applyQuaternion(driver.quaternion), eased.axis));
      if (bitId) { bits[bitId].group.position.copy(driver.position); bits[bitId].group.quaternion.copy(driver.quaternion); }
    } else if (GRIP[tool]) {
      const at = eased.at.clone(), turn = hands.hold('r', GRIP[tool], at, eased.axis, ARM, dt), group = tool === 'cable' ? cable.group : tools[tool].group;
      if (!(tool === 'cable' && inPort)) { group.quaternion.slerp(turn, take); group.position.lerp(at, take); }
    } else if (tool === 'meter') {
      const tip = eased.at.clone();
      probes.red.group.quaternion.slerp(hands.hold('r', 'probe', tip, eased.axis, ARM, dt), take);
      probes.red.group.position.lerp(tip, take);
      const at = black ? c.point(black.piece, black.mm) : eased.at.clone().add(V(-0.05, 0.03, 0.02)), lean = V(-0.8, 0.6, -0.1).normalize(); // hand and lead stay left of what he measures
      probes.black.group.quaternion.slerp(hands.hold('l', 'probe', at, lean, ARM_LEFT, dt), take);
      probes.black.group.position.lerp(at, take);
      left = true;
    } else if (tool === 'fingers') {
      hands.hold('r', now && ['button', 'press'].includes(now.action) ? 'press' : 'pinch', eased.at.clone(), eased.axis, ARM, dt); // from the right, so it hides little
    } else hands.hold('r', 'relaxed', eased.at.clone(), REST, UP, dt);
    if (!left) hands.hold('l', 'relaxed', V(-0.3, 0.86, 0.36), REST_LEFT, UP, dt);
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

  const eye = V(), look = V(), view = { x: 0, z: 0 };
  const VIEW = { eye: V(0, 1.08, 0.35), look: V(0, 0.77, 0.1), farEye: V(0.08, 1.38, 0.5), farLook: V(0.08, 0.76, -0.02) }; // START VALUES, table space
  let leaning = 0, toolsLie = false;
  return {
    enter, drop, toWork, freePlace, inPieces, label: (id) => speakers[id]?.model.label, ids: () => Object.keys(speakers), missing,
    get target() { return target; },
    placeOf: (id) => world().places?.[id],
    worldPlace: (id) => POINTS[id].at,
    sit(id) { if (id) return toWork(id); return true; },
    /** Esc: first whatever he holds, then (false) he stands up. */
    onEsc() { if (!hand.now && !metering) return false; drop(); return true; },
    /** Where his eyes are: still, so nothing runs away from the mouse. The wheel leans in towards the mouse, or back to see the whole table. Fills bench.eye and bench.look. */
    lean(dt) {
      const s = size(), k = 1 - Math.exp(-8 * dt), part = (v) => Math.min(0.5, Math.max(-0.5, v - 0.5));
      leaning += (zoom - leaning) * k;
      const near = Math.max(0, leaning), far = Math.max(0, -leaning);
      if (Math.abs(zoom - leaning) > 0.01 && zoom > 0) { view.x += (part((mouse.x - s.left) / s.width) * 0.2 - view.x) * k; view.z += (part((mouse.y - s.top) / s.height) * 0.14 - view.z) * k; }
      const at = work.clone().add(V(view.x * near, 0.02, view.z * near));
      frame.localToWorld(look.copy(VIEW.look).lerp(at, near).lerp(VIEW.farLook, far));
      frame.localToWorld(eye.copy(VIEW.eye).lerp(at.add(V(0, 0.17, 0.1)), near).lerp(VIEW.farEye, far));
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
          if (!hand.now) offer = consider();
          if (down && !hand.now && !probing && offer?.thing && offer.action === did && keyOf(offer.thing) !== lastThing) start(offer); // the button is still down: on to the next screw
          if (hand.now) did = hand.now.action;
          setTarget(hand.now ? { ...hand.now, how: hand.now.tool === 'driver' ? 'Let go when the edge turns red' : '' } : offer);
        }
        if (probing) {
          f = game.repair.update(dt, { steady: 1 - Math.min(1, dist(mouse, probing.last) / dt / 220) });
          probing.last = { ...mouse };
        } else f = hand.update(dt);
        if (sitting) guide(dt);
        if (f.reading) reading = f.reading;
        if (f.events.some((e) => ['part_cracked', 'battery_punctured', 'wire_torn', 'cleaned', 'finished', 'power_on', 'power_off'].includes(e.type))) for (const s of Object.values(speakers)) s.build();
        if (f.events.some((x) => x.type === 'finished') && game.repair.phoneJob()) arrive(); // the next neighbour is at the door
        if (probing || hand.now || f.tint > 0 || tinted) feel({ tint: f.tint, risk: f.risk, reading });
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
