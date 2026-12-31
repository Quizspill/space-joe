// One speaker taken apart into the pieces that can move: every part (slot), every screw, every plug.
// Where a piece is follows from the repair state only, so a loaded save looks exactly like the table that was left.
import * as THREE from 'three';
import { turnsOf } from '../repair/actions.js';
import { repairTuning } from '../repair/tuning.js';
import { bendable } from './bend.js';
import { fixedParts } from './house-view.js';

const PEEL = 0.007; // START VALUE: metres a pried edge stands up
const M = 0.001, FLIGHT = 0.45, HOP = 0.035, FOLLOW = 9; // START VALUES: seconds and metres of a screw's hop between hole and tray; // START VALUE: how fast a piece glides to its new place, per second
const vec = (mm) => new THREE.Vector3(...mm).multiplyScalar(M);
const UP = new THREE.Vector3(0, 1, 0);

/** r = game.state.repair. The damage that shows is built into the model, so it is built again when that changes. */
export function damageOf(r, dev) {
  const faults = new Set((dev.truth ?? []).map((f) => f.type)), units = Object.values(dev.slots).map((s) => r.units[s.unit]).filter(Boolean);
  const own = { swollen_battery: units.some((u) => u.swollen > 0.2), punctured: units.some((u) => u.pierced), cracked_shell: units.some((u) => u.cracks), port_dirt: units.some((u) => u.dirt >= 0.25), corrosion: units.some((u) => u.crust > 0.3), torn_wire: units.some((u) => u.wire === 'torn') };
  for (const [name, on] of Object.entries(own)) if (on) faults.add(name); else faults.delete(name); // repaired damage goes away
  return [...faults].sort();
}

export function createSpeaker(id, model, kit, lamps, state) {
  const root = new THREE.Group(), slots = {}, screws = {}, plugs = {};
  let built = null;
  const dev = () => state().devices[id];

  function build() {
    const faults = damageOf(state(), dev()).filter((f) => model.faults.includes(f)), lit = dev().on && dev().sheet.startsWith('phn_'), key = `${faults}${lit}`;
    if (key === built) return;
    built = key;
    for (const piece of pieces()) { root.remove(piece.group); piece.group.traverse((o) => o.geometry?.dispose()); }
    const lists = new Map();
    const sort = (list, keep = () => true) => {
      const had = new Set(lists.keys());
      for (const part of list) {
        const home = model.belongs(part), at = home.slot ? `slot ${home.slot}` : home.hole ? `hole ${home.hole}` : `joint ${home.joint} ${home.plug ? 'plug' : home.latch ? 'latch' : ''}`;
        if (!keep(home) || had.has(at)) continue;
        if (!lists.has(at)) lists.set(at, { home, parts: [] });
        lists.get(at).parts.push(part);
      }
    };
    const looks = { colour: dev().colour, revision: dev().revision };
    sort(model.build({ faults, on: lit, ...looks }));
    // A damaged model may leave a cap or a screw out that the rules still have in place. Unseen it could never be taken out, so it comes from the whole model.
    const lost = Object.keys(model.plan(dev()).parts).filter((slot) => !lists.has(`slot ${slot}`)), lostHoles = Object.keys(model.plan(dev()).holes).filter((hole) => !lists.has(`hole ${hole}`));
    if (lost.length + lostHoles.length) sort(model.build({ faults: [], ...looks }), (home) => lost.includes(home.slot) || lostHoles.includes(home.hole));
    for (const { home, parts } of lists.values()) {
      const piece = { ...home, group: fixedParts(parts, kit, lamps), box: new THREE.Box3(), pos: new THREE.Vector3(), turn: new THREE.Quaternion(), fresh: true };
      piece.box.setFromObject(piece.group);
      piece.group.traverse((o) => { o.userData.piece = piece; });
      root.add(piece.group);
      if (home.joint && !home.plug && !home.latch) piece.bend = bendable([...piece.group.children], (model.wires[home.joint].lines ?? [model.wires[home.joint].line]).map((line) => line.map((p) => p.map((v) => v * M))));
      if (home.slot) slots[home.slot] = piece;
      else if (home.hole) screws[home.hole] = piece;
      else plugs[`${home.joint}${home.plug ? '' : home.latch ? ' latch' : ' wires'}`] = piece;
    }
  }
  const pieces = () => [...Object.values(slots), ...Object.values(screws), ...Object.values(plugs)];

  const goal = { pos: new THREE.Vector3(), turn: new THREE.Quaternion() }, own = new THREE.Quaternion(), shift = new THREE.Vector3();
  const flat = {}; // slot -> how it lies on the mat, its way out looking up
  const lying = (slot, side) => flat[`${slot} ${side}`] ??= new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(...(model.out[slot] ?? model.up)).normalize().multiplyScalar(side), UP);

  /** The part that carries this one: itself, what it is fixed to, or in the end the case. */
  function carrier(d, slot) {
    const { parts } = model.plan(d);
    while (slot && slot !== 'case' && d.slots[slot].state === 'attached') slot = parts[slot].on;
    return slot;
  }
  /** 1 = lies the way it came out, -1 = turned over: the side with the most sockets up, else a plate with parts on it inside up. */
  function restingSide(d, slot) {
    const plan = model.plan(d), out = new THREE.Vector3(...(model.out[slot] ?? model.up));
    const sockets = Object.entries(plan.joints).filter(([, j]) => j.to === slot && j.kind !== 'solder').reduce((sum, [joint]) => sum + Math.round(out.dot(new THREE.Vector3(...model.joints[joint].out))), 0);
    if (sockets) return Math.sign(sockets);
    return Object.entries(plan.parts).some(([x, p]) => p.on === slot && d.slots[x]?.state === 'attached') ? -1 : 1;
  }
  /**
   * Places every piece. base = { pos, turn } of the closed speaker. spots = where loose things lie: { turned(key) by the player: { over, spin }, part(key, size), near(key, size, box of the speaker) still on its wires, screw(i) } -> Vector3 (their underside).
   * others = every speaker by id: a screw of the donor can sit in a hole of this one.
   * held = { slot, mm, home } the part the hand is moving now: how far out, or how much of the way back in (0 to 1, else null).
   */
  function place(base, spots, held, dt, others = {}) {
    const d = dev(), r = state(), poses = {}, share = dt > 0 ? 1 - Math.exp(-FOLLOW * dt) : 1;
    const settle = (piece, visible, firm = false) => { // firm: no easing. A turning screw eased in position and turn apart would circle round
      piece.group.visible = visible;
      if (!visible) { piece.fresh = true; return; }
      if (piece.flying > 0) { // a screw on its way between hole and tray hops over instead of going through things
        piece.flying -= dt > 0 ? dt : FLIGHT;
        const t = Math.min(1, 1 - piece.flying / FLIGHT);
        piece.pos.lerpVectors(piece.from, goal.pos, t).y += Math.sin(Math.PI * t) * HOP;
        piece.turn.slerpQuaternions(piece.spun, goal.turn, t);
        piece.group.position.copy(piece.pos);
        piece.group.quaternion.copy(piece.turn);
        return;
      }
      if (piece.fresh) { piece.pos.copy(goal.pos); piece.turn.copy(goal.turn); piece.fresh = false; }
      piece.pos.lerp(goal.pos, firm ? 1 : share);
      piece.turn.slerp(goal.turn, firm ? 1 : share);
      piece.group.position.copy(piece.pos);
      piece.group.quaternion.copy(piece.turn);
    };
    /** Where a part is pried loose it stands up off its seat: that side rises, so the tool visibly opens the seam. */
    function peel(slot, s, pose) {
      const open = s.points.map((v) => Math.max(0, 1 - v / 0.9)), mean = open.reduce((a, b) => a + b, 0) / open.length;
      if (s.state !== 'attached' || !(mean > 0.06)) return; // as built a part holds at 0.95
      const out = new THREE.Vector3(...(model.out[slot] ?? model.up)).normalize(), middle = slots[slot].box.getCenter(new THREE.Vector3()), to = new THREE.Vector3();
      pointsOf(slot).forEach((p, i) => to.addScaledVector(vec(p).sub(middle), open[i]));
      to.addScaledVector(out, -to.dot(out));
      const size = slots[slot].box.getSize(new THREE.Vector3()), q = new THREE.Quaternion();
      let rise = mean * PEEL; // metres the middle comes up
      if (s.points.length > 1 && to.lengthSq() > 1e-10) { // one edge up, the edge across from it stays on its seat
        to.normalize();
        const across = Math.abs(to.x) * size.x + Math.abs(to.y) * size.y + Math.abs(to.z) * size.z, edge = PEEL * Math.min(1, 2 * Math.max(...open));
        q.setFromAxisAngle(to.clone().cross(out).normalize(), Math.atan(edge / across));
        rise += edge / 2;
      }
      pose.pos.add(middle.clone().sub(middle.clone().applyQuaternion(q)).addScaledVector(out, rise).applyQuaternion(pose.turn));
      pose.turn.multiply(q);
    }
    /** Where the whole model would have to be so that this part is in its place. */
    const poseOf = (slot) => {
      if (poses[slot]) return poses[slot];
      const s = d.slots[slot], on = model.plan(d).parts[slot]?.on, pose = { pos: new THREE.Vector3(), turn: new THREE.Quaternion() };
      if (slot === 'case' || (s.state === 'attached' && on && d.slots[on])) {
        const from = slot === 'case' ? base : poseOf(on);
        pose.pos.copy(from.pos); pose.turn.copy(from.turn);
        if (slot !== 'case') peel(slot, s, pose);
        if (held?.slot === slot) pose.pos.add(shift.set(...(model.out[slot] ?? model.up)).multiplyScalar(held.mm * M).applyQuaternion(from.turn));
      } else { // lying on the mat: middle of its box over the spot, resting on its lowest point
        const key = `${id}.${slot}`;
        const { over, spin } = spots.turned(key);
        pose.turn.copy(lying(slot, restingSide(d, slot) * (over ? -1 : 1))).premultiply(own.setFromAxisAngle(UP, spin)); // not turned along with the speaker
        const box = slots[slot].box.clone().applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(pose.turn)), size = box.getSize(shift);
        const spot = s.unit === null ? base.pos : s.state === 'removed' ? spots.part(key, size) : spots.near(key, size, slots.case.box.clone().applyMatrix4(new THREE.Matrix4().compose(base.pos, base.turn, new THREE.Vector3(1, 1, 1))));
        pose.pos.set(spot.x - (box.min.x + box.max.x) / 2, spot.y - box.min.y, spot.z - (box.min.z + box.max.z) / 2);
        if (held?.slot === slot && held.at) pose.pos.copy(held.at).sub(box.getCenter(shift)); // where the player drags it, or let it go
        if (held?.slot === slot && held.home !== null && d.slots[on]) { // on its way back in, over the edge and down
          const home = poseOf(on), t = held.home * held.home * (3 - 2 * held.home);
          pose.pos.lerp(shift.copy(home.pos), t).add(shift.set(0, Math.sin(Math.PI * t) * 0.03, 0));
          pose.turn.slerp(home.turn, t);
        }
      }
      return (poses[slot] = pose);
    };
    for (const [slot, piece] of Object.entries(slots)) {
      if (!d.slots[slot]) { piece.group.visible = false; continue; }
      const pose = poseOf(slot);
      goal.pos.copy(pose.pos); goal.turn.copy(pose.turn);
      settle(piece, d.slots[slot].unit !== null);
    }
    last = poses;
    const loose = Object.entries(r.screws).filter(([, s]) => s.where === 'tray' || s.where === 'mat').map(([key]) => key);
    const intoHole = (screwId, h, inHole) => { // h: the screw's own hole in its own model
      const screw = r.screws[screwId], there = model.holes[inHole], pose = poseOf(model.plan(d).holes[inHole].part);
      const turns = d.holes[inHole].turned / turnsOf(screw, repairTuning) * h.mm; // mm it has come out
      own.setFromAxisAngle(shift.set(...there.out), d.holes[inHole].turned * Math.PI * 2);
      goal.turn.setFromUnitVectors(shift.set(...h.out).normalize(), new THREE.Vector3(...there.out).normalize()).premultiply(own).premultiply(pose.turn);
      goal.pos.copy(vec(there.at).add(shift.set(...there.out).multiplyScalar(turns * M))).applyQuaternion(pose.turn).add(pose.pos).sub(vec(h.at).applyQuaternion(goal.turn));
    };
    for (const [hole, { screw }] of Object.entries(d.holes)) {
      const at = screw?.lastIndexOf('.'), from = screw && others[screw.slice(0, at)], home = screw?.slice(at + 1);
      if (!from || from.id === id) continue;
      intoHole(screw, from.model.holes[home], hole);
      settle(from.screws[home], true, true);
    }
    for (const [hole, piece] of Object.entries(screws)) {
      const screwId = `${id}.${hole}`, screw = r.screws[screwId], h = model.holes[hole];
      if (!screw || screw.where === 'lost' || screw.where === 'hand') { piece.group.visible = false; continue; } // in the hand: table.js draws it there
      if (piece.where && piece.where !== screw.where && !piece.fresh) Object.assign(piece, { flying: FLIGHT, from: piece.pos.clone(), spun: piece.turn.clone() });
      piece.where = screw.where;
      if (screw.where === 'hole') {
        const inHole = Object.keys(d.holes).find((x) => d.holes[x].screw === screwId);
        if (!inHole) continue; // in another speaker, which places it
        intoHole(screwId, h, inHole);
      } else { // on its side in the tray or on the mat
        goal.turn.setFromUnitVectors(shift.set(...h.out), new THREE.Vector3(1, 0, 0));
        const box = piece.box.clone().applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(goal.turn)), spot = spots.screw(loose.indexOf(screwId), screw.where);
        goal.pos.set(spot.x - (box.min.x + box.max.x) / 2, spot.y - box.min.y, spot.z - (box.min.z + box.max.z) / 2);
      }
      settle(piece, true, screw.where === 'hole');
    }
    const shell = slots.case.box.clone().applyMatrix4(new THREE.Matrix4().compose(poseOf('case').pos, poseOf('case').turn, new THREE.Vector3(1, 1, 1)));
    const rim = { top: shell.max.y + 0.006, floor: shell.min.y + 0.002 };
    for (const [key, piece] of Object.entries(plugs).sort(([, a], [, b]) => !!b.plug - !!a.plug)) { // plugs first: the wires follow them
      const [joint] = key.split(' '), j = d.joints[joint], from = poseOf(model.plan(d).joints[joint].from), to = poseOf(model.plan(d).joints[joint].to);
      const end = piece.plug && j.seat > 0 ? to : from, out = (1 - j.seat) * model.joints[joint].free ;
      goal.turn.copy(end.turn);
      goal.pos.copy(end.pos);
      if (piece.plug && j.seat === 0 && carrier(d, model.plan(d).joints[joint].from) !== 'case') { // its part lies on the table: the plug lies on top of the pile, or it would be buried in there
        const put = (b, pose) => b.clone().applyMatrix4(new THREE.Matrix4().compose(pose.pos, pose.turn, new THREE.Vector3(1, 1, 1)));
        const { from: slot } = model.plan(d).joints[joint], pile = carrier(d, slot), mine = put(piece.box, goal);
        const top = Math.max(...Object.keys(slots).filter((x) => d.slots[x] && d.slots[x].unit !== null && carrier(d, x) === pile).map((x) => put(slots[x].box, poseOf(x)).max.y));
        goal.pos.add(put(slots[slot].box, from).getCenter(shift).sub(mine.getCenter(new THREE.Vector3())).setY(top - mine.min.y));
      } else if (piece.plug) goal.pos.add(shift.set(...model.joints[joint].out).multiplyScalar(out * M).applyQuaternion(end.turn));
      if (piece.latch) { // the flip bar on the board that locks the ribbon
        const { pivot, axis, openDegrees } = piece.latch;
        own.setFromAxisAngle(shift.set(...axis), j.latch === 'open' ? openDegrees * Math.PI / 180 : 0);
        goal.turn.copy(to.turn).multiply(own);
        goal.pos.copy(vec(pivot)).sub(vec(pivot).applyQuaternion(own)).applyQuaternion(to.turn).add(to.pos);
        settle(piece, r.units[d.slots[model.plan(d).joints[joint].to].unit] !== undefined);
        continue;
      }
      const there = r.units[d.slots[model.plan(d).joints[joint].from].unit] !== undefined;
      if (piece.plug) { settle(piece, there); continue; }
      const poseAt = (slot) => (slot === 'plug' ? plugs[`${joint}`] : slots[slot]), [first, end2] = model.wires[joint].ends.map(poseAt), last = j.seat > 0 || model.wires[joint].ends[1] === 'plug' ? end2 : first; // a ribbon that is out goes along with its own part
      piece.group.visible = there;
      piece.bend(first, last, rim, dt);
      piece.pos.copy(last.pos); // for point(): the joint is at the far end
      piece.turn.copy(last.turn);
    }
  }

  /** Where the middle of this part is when it is back in its place. */
  function home(slot, target) {
    const pose = last[model.plan(dev()).parts[slot].on];
    return pose && slots[slot].box.getCenter(target).applyQuaternion(pose.turn).add(pose.pos);
  }
  /** The pose of that place, for the box that shows it. */
  const seat = (slot) => last[model.plan(dev()).parts[slot].on];

  /** Where a clip or a glued spot is. Without a list from the modeller they lie evenly around the edge of the part. */
  function pointsOf(slot) {
    const n = dev().slots[slot].points.length, known = model.points[slot], piece = slots[slot];
    const middle = piece.box.getCenter(new THREE.Vector3()).multiplyScalar(1 / M);
    if (known?.length === n) return known;
    if (n === 1) return [middle.toArray()];
    if (piece.ring?.length === n) return piece.ring;
    const half = piece.box.getSize(new THREE.Vector3()).multiplyScalar(0.5 / M), out = new THREE.Vector3(...(model.out[slot] ?? model.up)).normalize();
    const a = new THREE.Vector3(Math.abs(out.x) > 0.6 ? 0 : 1, 0, Math.abs(out.x) > 0.6 ? 1 : 0), b = out.clone().cross(a), reach = (d) => Math.abs(d.x) * half.x + Math.abs(d.y) * half.y + Math.abs(d.z) * half.z;
    return (piece.ring = Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n * 2 * Math.PI; return middle.clone().addScaledVector(a, Math.cos(t) * reach(a)).addScaledVector(b, Math.sin(t) * reach(b)).addScaledVector(out, reach(out)).toArray(); }));
  }

  let last = {};
  build();
  let far = null;
  return {
    /** Across the room a closed speaker is one light model. One that is open always shows all its pieces. */
    distant(on) {
      const d = dev(), closed = Object.values(d.slots).every((s) => s.state === 'attached' && s.unit !== null);
      if (on && closed && !far) root.add(far = fixedParts(model.far({ colour: d.colour }), kit, lamps));
      const show = on && closed;
      if (far) { far.visible = show; far.position.copy(slots.case.pos); far.quaternion.copy(slots.case.turn); }
      if (show) for (const piece of pieces()) piece.group.visible = false;
    },
    id, root, model, slots, screws, plugs, build, place, home, seat, pointsOf, carrier: (slot) => carrier(dev(), slot),
    /** How far the screw in this hole has come out, in mm. */
    out(hole) { const h = dev().holes[hole], screw = state().screws[h.screw]; return screw ? h.turned / turnsOf(screw, repairTuning) * model.holes[hole].mm : 0; },
    /** A model point (mm) of a piece, where it is now, in the table's space. */
    point(piece, mm, target = new THREE.Vector3()) { return target.copy(vec(mm)).applyQuaternion(piece.turn).add(piece.pos); },
    direction: (piece, v, target = new THREE.Vector3()) => target.set(...v).applyQuaternion(piece.turn).normalize(),
  };
}
