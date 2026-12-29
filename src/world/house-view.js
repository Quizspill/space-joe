// Builds the house for three.js. One group per room, so a room that cannot be seen costs nothing.
import * as THREE from 'three';
import { lights as lightsNode } from 'three/tsl';
import { eulerToQuat, glassOrder } from '../render/shared.js';
import { makeGeometry, makeMaterial, makeTexture } from '../render/three-scene.js';

/** Shares one GPU copy of every texture between all materials. kit.material(id, lamps) is lit by those lamps only. */
export function createKit(materials) {
  const textures = new Map(), made = new Map();
  const textureFor = (tex) => {
    if (!tex) return null;
    if (!textures.has(tex)) textures.set(tex, makeTexture(tex));
    return textures.get(tex);
  };
  return {
    defs: materials,
    material(id, lamps) {
      if (!materials[id]) throw new Error(`No material "${id}" in the material library`);
      if (!made.has(lamps)) made.set(lamps, { node: lightsNode(lamps), byId: {} });
      const set = made.get(lamps);
      if (!set.byId[id]) {
        set.byId[id] = makeMaterial(materials[id], id, textureFor);
        set.byId[id].lightsNode = set.node;
      }
      return set.byId[id];
    },
    geometry: (part) => makeGeometry(part, materials[part.material]?.uvScale),
  };
}

const matrixOf = ({ position = [0, 0, 0], rotation = [0, 0, 0] }) => new THREE.Matrix4()
  .compose(new THREE.Vector3(...position), new THREE.Quaternion(...eulerToQuat(rotation)), new THREE.Vector3(1, 1, 1));

/** Joins geometries, each already in place, into one: one draw call instead of hundreds. */
function join(pieces) {
  const count = (key) => pieces.reduce((sum, g) => sum + g.getAttribute(key).array.length, 0);
  const joined = new THREE.BufferGeometry();
  for (const [key, size] of [['position', 3], ['normal', 3], ['uv', 2]]) {
    const all = new Float32Array(count(key));
    let at = 0;
    for (const g of pieces) { all.set(g.getAttribute(key).array, at); at += g.getAttribute(key).array.length; }
    joined.setAttribute(key, new THREE.BufferAttribute(all, size));
  }
  const index = new Uint32Array(pieces.reduce((sum, g) => sum + g.index.count, 0));
  let at = 0, first = 0;
  for (const g of pieces) {
    for (const i of g.index.array) index[at++] = i + first;
    first += g.getAttribute('position').count;
  }
  return joined.setIndex(new THREE.BufferAttribute(index, 1));
}

/** One mesh per material for things that never move apart. part.instances = [{ position, rotation }] repeats a part. */
export function fixedParts(parts, kit, lamps) {
  const group = new THREE.Group(), solid = new Map(), glass = glassOrder(parts, kit.defs);
  const add = (geometry, id, order = 0) => {
    const mesh = new THREE.Mesh(geometry, kit.material(id, lamps));
    mesh.name = id;
    mesh.castShadow = mesh.receiveShadow = !kit.defs[id].transparent;
    mesh.renderOrder = order;
    group.add(mesh);
  };
  for (const part of parts) {
    const own = matrixOf(part);
    for (const place of part.instances ?? [{}]) {
      // Copied first: baking the place in must not change the modeller's own numbers.
      const geometry = kit.geometry({ ...part, positions: part.positions.slice(), normals: part.normals.slice() }).applyMatrix4(matrixOf(place).multiply(own));
      if (glass.has(part)) add(geometry, part.material, glass.get(part)); // see-through parts keep their own draw order
      else solid.set(part.material, [...(solid.get(part.material) ?? []), geometry]);
    }
  }
  for (const [id, pieces] of solid) add(join(pieces), id);
  return group;
}

function makeLamp({ kind, position, target, color, intensity, distance = 0, angle = 1, penumbra = 0.5, castShadow }) {
  const lamp = kind === 'spot'
    ? new THREE.SpotLight(new THREE.Color(...color), intensity, distance, angle, penumbra)
    : new THREE.PointLight(new THREE.Color(...color), intensity, distance);
  lamp.position.set(...position);
  if (kind === 'spot') {
    lamp.target.position.set(...(target ?? [position[0], 0, position[2]]));
    lamp.castShadow = !!castShadow;
    lamp.shadow.mapSize.set(1024, 1024);
    lamp.shadow.bias = -0.001;
    lamp.shadow.radius = 3;
    Object.assign(lamp.shadow.camera, { near: 0.05, far: distance || 8 });
  }
  return lamp;
}

const DOOR_SPEED = 4; // radians per second

export function createHouseView(house, kit, scene) {
  const lamps = [], rooms = {}, doors = {};
  const root = new THREE.Group();
  scene.add(root);
  for (const room of house.rooms) {
    const own = (room.lights ?? []).map((light) => {
      const lamp = makeLamp(light);
      root.add(lamp);
      if (lamp.target) root.add(lamp.target);
      lamps.push({ lamp, light });
      return lamp;
    });
    rooms[room.id] = { room, lamps: own, group: fixedParts(room.parts, kit, own) };
    root.add(rooms[room.id].group);
  }
  for (const door of house.doors) {
    const both = door.rooms.flatMap((id) => rooms[id].lamps); // seen from both sides
    const group = fixedParts(door.parts, kit, both);
    group.position.set(...door.hinge);
    root.add(group);
    doors[door.id] = { door, group, angle: 0, open: false };
  }
  root.updateMatrixWorld(true);

  const view = {
    rooms, doors, root,
    /** `now`: at once, without the swing (after loading). */
    setDoor(id, open, now) { doors[id].open = open; if (now) doors[id].angle = open ? 1 : 0; },
    /** on: { switchId: boolean }. A switch that was never touched leaves its lamps as the modeller set them. */
    setLights(on) {
      // Brightness 0, not hidden: a changed number of lights would make the browser rebuild every material and stutter.
      for (const { lamp, light } of lamps) lamp.intensity = (on[light.switchId] ?? light.on ?? true) ? light.intensity : 0;
    },
    /** Swings the doors and hides the rooms that cannot be seen from `roomId`. */
    update(dt, roomId) {
      for (const d of Object.values(doors)) {
        const size = Math.abs(d.door.openAngle) || 1, to = d.open ? 1 : 0, most = (dt * DOOR_SPEED) / size;
        d.angle += Math.min(most, Math.max(-most, to - d.angle));
        d.group.rotation.y = d.angle * d.door.openAngle;
      }
      const seen = visibleRooms(house, roomId, (id) => doors[id].angle > 0);
      for (const [id, { group }] of Object.entries(rooms)) group.visible = seen.has(id);
      for (const { door, group } of Object.values(doors)) group.visible = door.rooms.some((id) => seen.has(id));
    },
  };
  return view;
}

/** The room itself, everything behind open doors, and what their windows look out on. */
export function visibleRooms(house, roomId, isOpen) {
  const seen = new Set([roomId]);
  for (const id of seen) { // a Set visits what is added during the loop
    for (const door of house.doors) if (door.rooms.includes(id) && isOpen(door.id)) door.rooms.forEach((next) => seen.add(next));
  }
  for (const id of [...seen]) house.rooms.find((room) => room.id === id)?.sees?.forEach((next) => seen.add(next));
  return seen;
}
