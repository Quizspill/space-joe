// Joe's hands at the table: a grip per tool, and the arm placed so that the tool in the grip is where it has to be.
import * as THREE from 'three';
import { createFigure } from './joe.js';

const EASE = 14; // START VALUE: how fast fingers and arms move to a new pose, per second
const matrix = ({ position = [0, 0, 0], rotation = [0, 0, 0, 1] }) => new THREE.Matrix4().compose(new THREE.Vector3(...position), new THREE.Quaternion(...rotation), new THREE.Vector3(1, 1, 1));

export function createHands(data, kit, lamps) {
  const figure = createFigure(data, kit, lamps), bone = Object.fromEntries(figure.bones.map((b) => [b.name, b]));
  const rest = Object.fromEntries(data.bones.map((b) => [b.name, b]));
  const sides = Object.fromEntries(['l', 'r'].map((side) => [side, { grip: null, pos: new THREE.Vector3(), turn: new THREE.Quaternion(), placed: false }]));
  /** Elbow to the zero point of what the hand holds. A hand without a socket is placed by its wrist. */
  const reach = (side, grip) => {
    const arm = matrix({ position: rest[`lower_arm_twist_${side}`].position }).multiply(matrix({ position: rest[`hand_${side}`].position }));
    const { socket } = data.grips[grip][side];
    return socket ? arm.multiply(matrix(socket)) : arm;
  };
  const to = new THREE.Matrix4(), pos = new THREE.Vector3(), turn = new THREE.Quaternion(), one = new THREE.Vector3(), arm = new THREE.Vector3(), want = new THREE.Vector3(), quat = new THREE.Quaternion();

  return {
    group: figure.group,
    /**
     * point, axis: where the zero point of the tool is and which way its long side (+Y) goes, in the space of `group`'s parent.
     * from: the direction the forearm should come from. Returns the tool's rotation. The tool may turn about its own axis to let the arm come from there.
     */
    hold(side, grip, point, axis, from, dt) {
      const s = sides[side], held = reach(side, grip), share = s.placed && dt >= 0 ? 1 - Math.exp(-EASE * dt) : 1;
      held.decompose(pos, turn, one);
      arm.set(0, 1, 0).applyQuaternion(turn.invert()); // forearm seen from the tool
      const tool = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis);
      want.copy(from).applyQuaternion(quat.copy(tool).invert());
      const spin = Math.atan2(want.x, want.z) - Math.atan2(arm.x, arm.z);
      tool.multiply(quat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), spin));
      to.compose(point, tool, new THREE.Vector3(1, 1, 1)).multiply(held.invert()).decompose(pos, turn, one);
      if (!s.placed) { s.pos.copy(pos); s.turn.copy(turn); s.placed = true; }
      s.pos.copy(pos); // the tip stays exactly on the spot, only the turn is eased
      s.turn.copy(turn);
      const root = bone[`lower_arm_${side}`];
      root.position.copy(s.pos);
      root.quaternion.copy(s.turn);
      for (const [name, q] of Object.entries(data.grips[grip][side].rotations)) bone[name].quaternion.slerp(quat.set(...q), share);
      return tool;
    },
  };
}
