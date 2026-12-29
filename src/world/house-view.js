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
    /** For a part: its material, its tint, and its own colour per point if it has one (Joe's skin and hair). */
    material({ material: id, tint = '', colors }, lamps) {
      if (!materials[id]) throw new Error(`No material "${id}" in the material library`);
      if (!made.has(lamps)) made.set(lamps, { node: lightsNode(lamps), byId: {} });
      const set = made.get(lamps);
      const key = `${id}${tint}${colors ? ' colours' : ''}`;
      if (!set.byId[key]) {
        set.byId[key] = makeMaterial(materials[id], id, textureFor, tint);
        set.byId[key].lightsNode = set.node;
        set.byId[key].vertexColors = !!colors;
      }
      return set.byId[key];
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
  const add = (geometry, part, order = 0) => {
    const mesh = new THREE.Mesh(geometry, kit.material(part, lamps));
    mesh.name = part.material;
    mesh.castShadow = mesh.receiveShadow = !kit.defs[part.material].transparent;
    mesh.renderOrder = order;
    group.add(mesh);
  };
  for (const part of parts) {
    const own = matrixOf(part);
    for (const place of part.instances ?? [{}]) {
      // Copied first: baking the place in must not change the modeller's own numbers.
      const geometry = kit.geometry({ ...part, positions: part.positions.slice(), normals: part.normals.slice() }).applyMatrix4(matrixOf(place).multiply(own));
      if (glass.has(part)) add(geometry, part, glass.get(part)); // see-through parts keep their own draw order
      else {
        const key = part.material + (part.tint ?? '');
        if (!solid.has(key)) solid.set(key, { part, pieces: [] });
        solid.get(key).pieces.push(geometry);
      }
    }
  }
  for (const { part, pieces } of solid.values()) add(join(pieces), part);
  return group;
}

/** A model to stand in a room. model.far = { parts, beyond }: a lighter version, drawn when the camera is more than `beyond` metres away. */
export function standingModel(model, kit, lamps) {
  const near = fixedParts(model.parts, kit, lamps);
  if (!model.far) return near;
  return new THREE.LOD().addLevel(near, 0).addLevel(fixedParts(model.far.parts, kit, lamps), model.far.beyond, 0.1);
}

function makeLamp({ kind, position, target, color, intensity, distance = 0, angle = 1, penumbra = 0.5, castShadow }) {
  const lamp = kind === 'spot'
    ? new THREE.SpotLight(new THREE.Color(...color), intensity, distance, angle, penumbra)
    : new THREE.PointLight(new THREE.Color(...color), intensity, distance);
  lamp.position.set(...position);
  if (kind === 'spot') {
    lamp.target.position.set(...(target ?? [position[0], 0, position[2]]));
    lamp.castShadow = !!castShadow;
    lamp.shadow.autoUpdate = false; // drawn again only when something in the room moves
    lamp.shadow.needsUpdate = true;
    lamp.shadow.mapSize.set(1024, 1024);
    lamp.shadow.bias = -0.001;
    lamp.shadow.radius = 3;
    Object.assign(lamp.shadow.camera, { near: 0.05, far: distance || 8 });
  }
  return lamp;
}

/** One part as its own mesh, for things that move. */
export function movingPart(part, kit, lamps) {
  const mesh = new THREE.Mesh(kit.geometry(part), kit.material(part, lamps));
  mesh.name = part.name;
  mesh.position.set(...part.position);
  mesh.rotation.set(...part.rotation, 'ZYX'); // X first, then Y, then Z (src/CONTRACT.md)
  mesh.castShadow = mesh.receiveShadow = !kit.defs[part.material].transparent;
  return mesh;
}

const DOOR_SPEED = 4; // radians per second

export function createHouseView(house, kit, scene) {
  const lamps = [], rooms = {}, doors = {}, moving = {};
  const movers = new Set([...house.levers.map((l) => l.part), ...house.clocks.flatMap((c) => [c.hour, c.minute])]);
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
    rooms[room.id] = { room, lamps: own, group: fixedParts(room.parts.filter((p) => !movers.has(p.name)), kit, own) };
    for (const part of room.parts) if (movers.has(part.name)) rooms[room.id].group.add(moving[part.name] = movingPart(part, kit, own));
    root.add(rooms[room.id].group);
  }
  for (const door of house.doors) {
    const both = door.rooms.flatMap((id) => rooms[id].lamps); // seen from both sides
    const group = fixedParts(door.parts, kit, both);
    group.position.set(...door.hinge);
    root.add(group);
    doors[door.id] = { door, group, angle: 0, open: false };
  }
  const frames = house.frames.map((f) => ({ rooms: f.rooms, group: fixedParts(f.parts, kit, f.rooms.flatMap((id) => rooms[id].lamps)) }));
  root.add(...frames.map((f) => f.group));
  root.updateMatrixWorld(true);

  // What a door or passage leaves open, as a box: only when the camera sees that box can it see the next room.
  const ways = [...house.passages, ...house.doors].map(({ id, rooms: beside, polygon }) => ({
    door: id, rooms: beside,
    box: new THREE.Box3().setFromPoints(polygon.flatMap(([x, z]) => [new THREE.Vector3(x, 0, z), new THREE.Vector3(x, 2.6, z)])).expandByScalar(0.05),
  }));
  const frustum = new THREE.Frustum(), clip = new THREE.Matrix4();

  const view = {
    rooms, doors, root,
    /** The shadows in this room are out of date. */
    moved(roomId) { for (const lamp of rooms[roomId].lamps) if (lamp.shadow && lamp.intensity > 0) lamp.shadow.needsUpdate = true; },
    /** `now`: at once, without the swing (after loading). */
    setDoor(id, open, now) { doors[id].open = open; if (now) doors[id].angle = open ? 1 : 0; },
    /** on: { switchId: boolean }. A switch that was never touched leaves its lamps as the modeller set them. */
    setLights(on) {
      // Brightness 0, not hidden: a changed number of lights would make the browser rebuild every material and stutter.
      for (const { lamp, light } of lamps) lamp.intensity = (on[light.switchId] ?? light.on ?? true) ? light.intensity : 0;
      for (const id of Object.keys(rooms)) view.moved(id);
      for (const l of house.levers) moving[l.part].rotation.x = (on[l.switchId] ?? true) ? l.on : l.off;
    },
    /** The clocks on the walls show the game's time. */
    setTime(minute) {
      for (const c of house.clocks) {
        moving[c.hour].rotation.z = -(minute / 720) * 2 * Math.PI;
        moving[c.minute].rotation.z = -(minute / 60) * 2 * Math.PI;
      }
    },
    /** Swings the doors and hides the rooms that the camera cannot see. from: rooms that the camera and Joe are in. */
    update(dt, from, camera) {
      for (const d of Object.values(doors)) {
        const size = Math.abs(d.door.openAngle) || 1, to = d.open ? 1 : 0, most = (dt * DOOR_SPEED) / size;
        if (d.angle === to && d.group.rotation.y === to * d.door.openAngle) continue;
        d.door.rooms.forEach(view.moved);
        d.angle += Math.min(most, Math.max(-most, to - d.angle));
        d.group.rotation.y = d.angle * d.door.openAngle;
      }
      camera.updateMatrixWorld();
      frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse), camera.coordinateSystem);
      const open = ways.filter((w) => (!w.door || doors[w.door].angle > 0) && frustum.intersectsBox(w.box)).map((w) => w.rooms);
      const seen = visibleRooms(house, from, open);
      for (const [id, { group }] of Object.entries(rooms)) group.visible = seen.has(id);
      for (const { door, group } of Object.values(doors)) group.visible = door.rooms.some((id) => seen.has(id));
      for (const { rooms: beside, group } of frames) group.visible = beside.some((id) => seen.has(id));
    },
  };
  return view;
}

/** The rooms themselves, everything behind the open ways, and what their windows look out on. */
export function visibleRooms(house, from, open) {
  const seen = new Set(from);
  for (const id of seen) { // a Set visits what is added during the loop
    for (const way of open) if (way.includes(id)) way.forEach((next) => seen.add(next));
  }
  for (const id of [...seen]) house.rooms.find((room) => room.id === id)?.sees?.forEach((next) => seen.add(next));
  return seen;
}
