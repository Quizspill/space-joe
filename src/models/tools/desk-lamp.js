// Starting kit: LED desk lamp. Data, joints and limits: desk-lamp.parts.js
import { Mesh, circle, roundRect, move, offset } from '../geometry.js';
import { BASIS, at, rounded, lathe, solid, densify, tube, relaxCable, smoothLine } from './shapes.js';
import { LAMP } from './desk-lamp.parts.js';

const { armLength: ARM, baseDiameter, headDiameter } = LAMP.size, up = BASIS.up, side = BASIS.right; // side: local x = +Y, local y = +Z, local z = +X
const mm = (p) => p.map((v) => v * 1000);
const stadium = (y0, y1, w, r = w / 2) => move(roundRect(y1 - y0, w, r - 0.01, 16), (y0 + y1) / 2, 0); // in the side view, from height y0 to y1

// One half of a joint is a tongue, the other a fork that grips it.
const tongue = (m, y0, y1) => m.setBasis(...side).slab(stadium(y0, y1, 23), -4.4, 4.4, 0.9, { seg: 4 });
function fork(m, y0, y1, bridge) { // bridge = [from, to] height of the solid part between the two ears
  m.setBasis(...side);
  for (const s of [1, -1]) m.slab(stadium(y0, y1, 23), s > 0 ? 4.8 : -9.8, s > 0 ? 9.8 : -4.8, 1, { seg: 4 });
  return m.slab(stadium(bridge[0], bridge[1], 22, 5), -7.5, 7.5, 0.8, { seg: 3 });
}

// Hand knob with six soft lobes on one side, its bolt and a domed nut on the other.
function knob(name) {
  const lobes = densify(rounded(Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, r = i % 2 ? 9.2 : 13; return [r * Math.cos(a), r * Math.sin(a), i % 2 ? 4 : 3.2]; }), { closed: true, seg: 7 }), 1.5);
  const k = solid(new Mesh().setBasis(...side), lobes, [[-2.5, 10], [-1.6, 10, 0.5], [0, 12.5, 2], [0, 19, 2.4], [-2.6, 21, 1], [-2.9, 21]]);
  lathe(k, [[0, 9.85], [5.5, 9.85], [5.5, 12], [0, 12]], { seg: 32 });
  const bolt = lathe(new Mesh().setBasis(...side), [[0, -13.2], [1.8, -13.1, 0.8], [3.3, -11.8, 1.2], [3.5, -10.9, 0.3], [6.2, -10.8, 0.2], [6.2, -9.85, 0.2], [2.4, -9.85], [2.4, 21.3, 0.4], [0, 21.3]], { seg: 32 });
  return [k.part(name, 'abs_charcoal'), bolt.part(`${name}_bolt`, 'steel_polished')];
}

function arm(which) {
  const tubeMesh = lathe(new Mesh().setBasis(...up), [[0, 24], [5.6, 24, 0.4], [5.6, ARM - 36, 0.4], [0, ARM - 36]], { seg: 40 });
  const joints = fork(new Mesh(), -11.5, 27, [13, 38]);
  lathe(joints.setBasis(...up), [[0, 30], [8.4, 30], [8.4, 38, 2], [6.9, 49, 0.8], [5.65, 49], [0, 48]], { seg: 40 });
  tongue(joints, ARM - 38, ARM + 11.5);
  lathe(joints.setBasis(...up), [[0, ARM - 48], [5.65, ARM - 49], [6.9, ARM - 49, 0.8], [8, ARM - 38, 2], [8, ARM - 32, 1], [0, ARM - 32]], { seg: 40 });
  return [tubeMesh.part(`lamp_arm_${which}`, 'paint_lamp'), joints.setBasis().part(`lamp_arm_${which}_ends`, 'abs_charcoal')];
}

// Each group of parts is modelled round its own joint; poseLamp says where the group goes.
const groups = {
  base() {
    const R = baseDiameter / 2, disc = circle(R, 160), base = new Mesh().setBasis(...up), [, , sz] = mm(LAMP.switch.point), well = move(circle(9.2, 56), 0, -sz);
    solid(base, disc, [[-3, 2], [-1.2, 2, 0.4], [0, 4.5, 1.5], [0, 13, 5], [-9, 19.5, 14], [-14, 20, 2], [-16, 20]], { holes: [offset(well, 0.4)], round: 9 });
    base.setBasis(...at(up, [0, 20, 0])).pocket(well, 0.4, 6);
    lathe(base.setBasis(...up), [[0, 19], [19.5, 19], [19.5, 20.8, 0.6], [17.5, 21.6, 0.4], [0, 21.6]], { seg: 72 }); // collar the post turns on
    const pad = solid(new Mesh().setBasis(...up), circle(R - 4, 128), [[-0.4, 0], [0, 0, 0.3], [0, 2.2], [-0.4, 2.2]]);
    const button = lathe(new Mesh().setBasis(...at(up, [0, 0, sz])), [[0, 15], [8.9, 15], [8.9, 21.2, 0.7], [7.4, 21.7, 0.8], [5, 21.35, 3], [0, 21.3]], { seg: 64 });
    const boot = new Mesh().setBasis(...at(BASIS.back, [0, 7, 0])), n = 5, rings = [];
    for (let i = 0; i < n; i++) { const z = 74.5 + i * 2.2, r = 3.9 - i * 0.25; rings.push([r - 0.7, z, 0.1], [r - 0.7, z + 0.6, 0.1], [r, z + 0.75, 0.3], [r, z + 2, 0.3]); }
    lathe(boot, [[0, 70], [5, 70], [5, 74, 0.6], ...rings, [2, 86], [0, 86]], { seg: 32, round: 3 });
    return [base.setBasis().part('lamp_base', 'paint_lamp'), pad.part('lamp_base_pad', 'rubber_foot'), button.part('switch_button', 'abs_charcoal'), boot.part('cable_boot', 'rubber_foot')];
  },
  swivel() {
    const y = LAMP.joints[1].point[1] * 1000 - LAMP.joints[0].point[1] * 1000;
    const post = lathe(new Mesh().setBasis(...up), [[0, -0.2], [16.5, -0.2, 0.6], [16.5, 4, 1.5], [12.5, 9, 4], [11.5, 14, 2], [0, 14]], { seg: 64 });
    return [tongue(post, 2, y + 11.5).setBasis().part('lamp_post', 'abs_charcoal')];
  },
  shoulder: () => [...arm('lower'), ...knob('knob_shoulder')],
  elbow: () => [...arm('upper'), ...knob('knob_elbow')],
  tilt() {
    const R = headDiameter / 2, top = -30, joint = new Mesh();
    fork(joint, -27, 11.5, [-33, -13]);
    lathe(joint.setBasis(...up), [[0, -33], [17, -33], [17, -29.4, 1], [12, -26.5, 3], [0, -26.5]], { seg: 56 });
    // spun shade: thin metal, two cooling steps on top, rolled rim, white inside
    const shade = lathe(new Mesh().setBasis(...up), [
      [0, top - 3], [R - 14, top - 3, 8], [R - 1.6, top - 15, 6], [R - 1.6, top - 27], [R + 0.2, top - 27.4, 0.5], [R + 0.6, top - 26, 0.6], [R - 0.4, top - 25, 0.4],
      [R - 0.4, top - 14.6, 7], [R - 13.4, top - 1.8, 9], [40, top - 1.6, 0.6], [39, top - 0.6, 0.6], [28, top - 0.6, 0.6], [27, top + 0.4, 0.6], [0, top + 0.4]], { seg: 144, round: 7 });
    const r = R - 2, dome = circle(r, 128), diff = new Mesh().setBasis(...BASIS.down), uv = (x, y) => [x / (2 * r) + 0.5, y / (2 * r) + 0.5];
    solid(diff, dome, [[-0.4, 50], [0, 50.2, 0.2], [0, 52.3, 0.5], [-3, 52.7, 2], [-24, 53.5, 60], [-r + 2, 53.6]], { uv, round: 6 });
    const clips = new Mesh(); // three small retaining clips hold the diffuser
    for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3 + 0.5, c = Math.cos(a), s = Math.sin(a); clips.setBasis([c * (r - 1.6), 0, s * (r - 1.6)], [s, 0, -c], [c, 0, s], [0, -1, 0]).slab(roundRect(7, 4, 0.8, 6), 52.2, 54, 0.4); }
    return [joint.setBasis().part('lamp_head', 'abs_charcoal'), shade.part('lamp_shade', 'paint_lamp'), diff.part('led_diffuser', 'led_diffuser'), clips.setBasis().part('diffuser_clips', 'abs_charcoal'), ...knob('knob_tilt')];
  },
};

// Where every joint is for the given angles: { name: { position, rotation } } in metres / radians (CONTRACT order X, then Y),
// plus the light itself: emitter { point, dir }.
export function poseLamp(angles = {}) {
  const pose = { base: { position: [0, 0, 0], rotation: [0, 0, 0] } }, yaw = angles.swivel ?? LAMP.joints[0].rest;
  const turn = ([x, y, z], a) => { const b = y * Math.sin(a) + z * Math.cos(a); return [x * Math.cos(yaw) + b * Math.sin(yaw), y * Math.cos(a) - z * Math.sin(a), b * Math.cos(yaw) - x * Math.sin(yaw)]; };
  let place = [0, 0, 0], pitch = 0;
  for (const j of LAMP.joints) {
    const v = angles[j.name] ?? j.rest;
    if (!(v >= j.min - 1e-6 && v <= j.max + 1e-6)) throw new Error(`${j.name} cannot turn to ${v}`);
    // points are measured from the parent joint, except the shoulder, which is given from the table
    const off = j.name === 'shoulder' ? j.point : turn(j.point, pitch);
    place = j.name === 'swivel' || j.name === 'shoulder' ? [...off] : place.map((c, k) => c + off[k]);
    if (j.name !== 'swivel') pitch += v;
    pose[j.name] = { position: place, rotation: [pitch, yaw, 0] };
  }
  const p = turn(LAMP.emitter.point, pitch);
  return { ...pose, emitter: { point: place.map((c, k) => c + p[k]), dir: turn(LAMP.emitter.dir, pitch) } };
}

export function buildLamp(angles) {
  const pose = poseLamp(angles);
  return { name: 'Desk lamp', parts: Object.entries(groups).flatMap(([g, make]) => make().map((p) => ({ ...p, ...pose[g] }))) };
}
// Which joint carries each part, so the game can move parts without rebuilding them: { lamp_shade: 'tilt', ... }
export const lampJointOf = () => Object.fromEntries(Object.entries(groups).flatMap(([g, make]) => make().map((p) => [p.name, g])));

// Small wall adapter with two flat prongs. Origin = middle of its wall face, prongs along -Z, cable leaves downwards.
export function buildAdapter() {
  const [, cy, cz] = mm(LAMP.plug.cable), body = solid(new Mesh(), roundRect(38, 52, 6, 12), [[-0.6, 0], [0, 0, 0.6], [0, 6, 0.3], [-0.5, 6.4, 0.2], [-0.5, 7, 0.2], [0, 7.4, 0.3], [-1.2, 28, 4], [-5, 28]]);
  const boot = new Mesh().setBasis(...at(BASIS.down, [0, 0, cz])), rings = [];
  for (let i = 0; i < 4; i++) { const z = 26 + i * 2; rings.push([3, z, 0.1], [3, z + 0.6, 0.1], [3.8, z + 0.7, 0.3], [3.7, z + 1.9, 0.3]); }
  lathe(boot, [[0, 20], [4.4, 20], [4.4, 25.8, 0.4], ...rings, [2, -cy], [0, -cy]], { seg: 28, round: 2 });
  const prongs = new Mesh();
  for (const x of [-6.35, 6.35]) prongs.setBasis([x, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]).slab(move(roundRect(6.35, 18.4, 1.2, 8), 0, -7.8), -0.75, 0.75, 0.25, { holes: [move(circle(1.6, 24), 0, -13.4)] });
  return { name: 'Lamp power adapter', parts: [body.part('power_adapter', 'abs_black'), boot.part('power_adapter_boot', 'rubber_foot'), prongs.setBasis().part('power_prongs', 'brass_nickel')] };
}

// Power cable between two scene points in METRES (LAMP.cable at the base, LAMP.plug.cable at the adapter). It does not move, so build it once.
export function buildLampCable(ends, { floor = -Infinity, lengthMm = LAMP.cable.lengthMm, light = false } = {}) {
  const line = relaxCable(null, ends, { length: lengthMm / 1000, radius: LAMP.cable.radiusMm / 1000, floor, nodes: Math.round(lengthMm / 13) });
  return { name: 'Lamp cable', parts: [tube(new Mesh(), smoothLine(line.map(mm), light ? 2 : 6), LAMP.cable.radiusMm, light ? 7 : 16).part('lamp_cable', 'pvc_lead_black')] };
}
