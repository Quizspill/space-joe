// Joe's hands at the table: a grip per tool, and the arm placed so that the tool in the grip is where it has to be.
import * as THREE from 'three';
import { createFigure } from './joe.js';
import { PLACES } from '../models/garage/garage.parts.js';

const TOOLED = /screwdriver|pry|probe/; // grips whose tool decides which way the hand lies
const EASE = 14; // START VALUE: how fast fingers and arms move to a new pose, per second
const matrix = ({ position = [0, 0, 0], rotation = [0, 0, 0, 1] }) => new THREE.Matrix4().compose(new THREE.Vector3(...position), new THREE.Quaternion(...rotation), new THREE.Vector3(1, 1, 1));

/** floor: the height no finger of a working hand goes under (the table top), in the space of `group`'s parent. */
export function createHands(data, kit, lamps, floor = -Infinity) {
  const figure = createFigure(data, kit, lamps), bone = Object.fromEntries(figure.bones.map((b) => [b.name, b]));
  const rest = Object.fromEntries(data.bones.map((b) => [b.name, b]));
  const placed = {};
  /** Elbow to the zero point of what the hand holds. A hand without a socket is placed by its wrist. */
  const reach = (side, grip) => {
    const arm = matrix({ position: rest[`lower_arm_twist_${side}`].position }).multiply(matrix({ position: rest[`hand_${side}`].position }));
    const { socket } = data.grips[grip][side];
    return socket ? arm.multiply(matrix(socket)) : arm;
  };
  const to = new THREE.Matrix4(), pos = new THREE.Vector3(), turn = new THREE.Quaternion(), one = new THREE.Vector3(), arm = new THREE.Vector3(), want = new THREE.Vector3(), quat = new THREE.Quaternion(), next = new THREE.Quaternion();

  /** Moves the arm so that what is in the grip lands on this point with this rotation. The tip stays exactly on the spot, only the fingers are eased. */
  function place(side, grip, point, tool, dt, glide = false, mix = null) {
    const share = placed[side] ? 1 - Math.exp(-EASE * dt) : 1, root = bone[`lower_arm_${side}`];
    let at = point, held = tool;
    if (glide && placed[side]) { // what is in the hand travels to a new place instead of jumping. Eased here and not at the elbow, where the tip would swing wide
      const move = 1 - Math.exp(-EASE * dt);
      to.compose(root.position, root.quaternion, one.set(1, 1, 1)).multiply(reach(side, grip)).decompose(pos, turn, one);
      at = pos.clone().lerp(point, move);
      held = turn.clone().slerp(tool, move);
    }
    to.compose(at, held, new THREE.Vector3(1, 1, 1)).multiply(reach(side, grip).invert()).decompose(root.position, root.quaternion, one);
    placed[side] = true;
    const other = mix && data.grips[mix.to][side].rotations; // fingers part way from this grip to another one
    for (const [name, q] of Object.entries(data.grips[grip][side].rotations)) {
      quat.set(...q);
      if (other?.[name]) quat.slerp(next.set(...other[name]), mix.t);
      bone[name].quaternion.slerp(quat, share);
    }
  }

  const FLESH = 0.011, spot = new THREE.Vector3(); // metres of finger around its bone
  /** How far the lowest joint or fingertip of this hand is under the floor. */
  function under(side) {
    let low = Infinity;
    bone[`lower_arm_${side}`].updateWorldMatrix(true, true);
    bone[`hand_${side}`].traverse((b) => { low = Math.min(low, figure.group.parent.worldToLocal(b.getWorldPosition(spot)).y); });
    return floor + FLESH - low;
  }

  const [HALF_X, , HALF_Z] = PLACES.table.size.map((s) => s / 2), ARM_FLESH = 0.032, wristAt = new THREE.Vector3(), elbowAt = new THREE.Vector3(), lifted = new THREE.Vector3(), swing = new THREE.Quaternion(), axisUp = new THREE.Vector3();
  /** Tips the arm and what it holds about the working point until no part of the forearm is in the table. The point itself does not move. */
  function clearForearm(side, point) {
    const root = bone[`lower_arm_${side}`];
    let angle = 0, worst = null;
    root.updateWorldMatrix(true, true);
    figure.group.parent.worldToLocal(bone[`hand_${side}`].getWorldPosition(wristAt));
    elbowAt.copy(root.position).applyMatrix4(figure.group.matrix);
    for (const t of [0.25, 0.5, 0.75, 1]) {
      spot.lerpVectors(wristAt, elbowAt, t);
      const deficit = floor + ARM_FLESH - spot.y;
      if (deficit <= 0 || Math.abs(spot.x) > HALF_X || Math.abs(spot.z) > HALF_Z) continue;
      spot.sub(point);
      const length = spot.length(), turnBy = Math.asin(Math.min(1, (spot.y + deficit) / length)) - Math.asin(spot.y / length);
      if (turnBy > angle) { angle = turnBy; worst = lifted.copy(spot); }
    }
    if (!worst) return;
    swing.setFromAxisAngle(axisUp.crossVectors(worst, THREE.Object3D.DEFAULT_UP).normalize(), angle);
    root.position.sub(point).applyQuaternion(swing).add(point);
    root.quaternion.premultiply(swing);
  }

  return {
    group: figure.group, place,
    /**
     * point, axis: where the zero point of the tool is and which way its long side (+Y) goes, in the space of `group`'s parent.
     * from: the direction the forearm should come from. Returns the tool's rotation. The tool may turn about its own axis to let the arm come from there.
     * While the arm is still on its way, point and the returned rotation are where the fingers are now, so the tool never leaves the hand.
     */
    hold(side, grip, point, axis, from, dt, mix = null) {
      reach(side, grip).decompose(pos, turn, one);
      arm.set(0, 1, 0).applyQuaternion(turn.invert()); // forearm seen from the tool
      const tool = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis);
      want.copy(from).applyQuaternion(quat.copy(tool).invert());
      const spin = Math.atan2(want.x, want.z) - Math.atan2(arm.x, arm.z);
      tool.multiply(quat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), spin));
      // A bare hand always reaches in from his own side of the table: the grip is turned so that the forearm comes from there
      if (!TOOLED.test(grip)) {
        reach(side, grip).decompose(pos, turn, one);
        tool.premultiply(quat.setFromUnitVectors(arm.set(0, 1, 0).applyQuaternion(turn.invert()).applyQuaternion(tool).normalize(), want.copy(from).normalize()));
      }
      place(side, grip, point, tool, dt, true, mix);
      const deficit = figure.group.parent ? under(side) : 0;
      if (deficit > 0) { bone[`lower_arm_${side}`].position.y += deficit; point.y += deficit; } // the hand, and what it holds, stay above the table
      const root = bone[`lower_arm_${side}`];
      if (figure.group.parent) {
        to.compose(root.position, root.quaternion, one.set(1, 1, 1)).multiply(reach(side, grip)).decompose(pos, turn, one);
        clearForearm(side, pos.clone());
      }
      to.compose(root.position, root.quaternion, one.set(1, 1, 1)).multiply(reach(side, grip)).decompose(point, tool, one);
      return tool;
    },
  };
}
