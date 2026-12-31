// Builds the house for three.js. One group per room, so a room that cannot be seen costs nothing.
import * as THREE from 'three';
import { lights as lightsNode, pmremTexture, saturation } from 'three/tsl';
import { eulerToQuat, glassOrder } from '../render/shared.js';
import { makeGeometry, makeMaterial, makeTexture } from '../render/three-scene.js';
import { roomShade } from './room-ao.js';
import { ALL, visibleRooms } from './floor.js';

const SMALL = 256 * 256 * 4; // bytes
/** Shares one GPU copy of every texture between all materials. kit.material(id, lamps) is lit by those lamps only. */
// One copy of every texture for all kits. Its pixels are dropped once on the graphics chip, so whoever draws it must use the same renderer.
const textures = new Map();
/** The game's renderer, for the listing photos (src/ui/market/photos.js). */
export const gameRenderer = Promise.withResolvers();

export function createKit(materials) {
  const made = new Map();
  const textureFor = (tex, normal) => {
    if (!tex) return null;
    if (!textures.has(tex)) {
      const t = makeTexture(tex, normal);
      if (normal) tex.data = null; // only the two-channel copy is still needed
      if (tex.data === null || tex.data.length > SMALL) t.onUpdate = () => { t.image.data = tex.data = null; }; // on the graphics chip now: the copy in normal memory can go. Small ones stay: a later material may be painted from them (the burnt cone from the paper)
      textures.set(tex, t);
    }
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
        if (lamps.shade) set.byId[key].aoNode = lamps.shade;
        // Light that comes back from the walls of its own room. Mirrors and metal show it as it is; on the rest the colours are softer, or an oak floor makes the ceiling red.
        set.byId[key].envMap = lamps.around ?? null; // without it three.js dims the light with the brightness outside
        if (lamps.around) set.byId[key].envNode = materials[id].metallic > 0.5 ? pmremTexture(lamps.around) : saturation(pmremTexture(lamps.around), 0.45); // START VALUE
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

const CELL = 2; // metres
const SHADOW_GAP_MS = 250;
/** One mesh per material for things that never move apart. part.instances = [{ position, rotation }] repeats a part. */
export function fixedParts(parts, kit, lamps, cell = 0) {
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
        let key = part.material + (part.tint ?? '');
        if (cell) { // rooms: joined per material AND per block, so frustum culling can skip the blocks behind the camera
          geometry.computeBoundingBox();
          const mid = geometry.boundingBox.getCenter(new THREE.Vector3());
          key += ` ${Math.floor(mid.x / cell)} ${Math.floor(mid.z / cell)}`;
        }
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

/** Everything in `objects` as it stands now, in its lightest version, with one draw call per material: for a table full of things seen from across the room. */
export function flattened(objects, frame) {
  const group = new THREE.Group(), sorts = new Map(), back = frame.matrixWorld.clone().invert();
  for (const object of objects) {
    object.updateWorldMatrix(true, true);
    (object.isLOD ? object.levels.at(-1).object : object).traverse((mesh) => {
      if (!mesh.isMesh) return;
      const key = `${mesh.material.uuid} ${mesh.renderOrder}`;
      if (!sorts.has(key)) sorts.set(key, { mesh, pieces: [] });
      sorts.get(key).pieces.push(mesh.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(back, mesh.matrixWorld)));
    });
  }
  for (const { mesh, pieces } of sorts.values()) {
    const joined = new THREE.Mesh(join(pieces), mesh.material);
    Object.assign(joined, { castShadow: mesh.castShadow, receiveShadow: mesh.receiveShadow, renderOrder: mesh.renderOrder });
    group.add(joined);
  }
  return group;
}

const SUN_LAYER = 2; // only what stands in a room casts its shadow in a sunbeam
/** The sun through the windows of one room. A light of its own, because its shadow must be far sharper than that of the whole street. */
function makeSunbeam({ middle, size }) {
  const beam = new THREE.DirectionalLight(0xffffff, 0), { shadow } = beam, reach = Math.hypot(...size) / 2;
  beam.target.position.set(...middle);
  beam.castShadow = true;
  shadow.autoUpdate = false;
  shadow.mapSize.set(1024, 1024);
  shadow.bias = -0.0005;
  shadow.normalBias = 0.01;
  shadow.radius = 2;
  shadow.camera.layers.set(SUN_LAYER);
  Object.assign(shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 40 });
  return beam;
}
/** An unseen box around a room with holes for its windows. The walls are thin and have seams, and the sun would shine through those. */
function makeDarkBox({ middle, size: [w, h, d], out, holes }) {
  const box = new THREE.Group(), turn = Math.atan2(out[0], out[2]), black = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), GAP = 0.03, side = 0.5;
  const front = new THREE.Shape([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => new THREE.Vector2(x * (w / 2 + side), y * (h / 2 + side))));
  for (const { at, opening: [a, b] } of holes) {
    const x = (at[0] - middle[0]) * Math.cos(turn) - (at[2] - middle[2]) * Math.sin(turn), y = at[1] - middle[1];
    front.holes.push(new THREE.Path([[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([i, j]) => new THREE.Vector2(x + i * a / 2, y + j * b / 2))));
  }
  const add = (geometry, x, y, z) => { const mesh = new THREE.Mesh(geometry, black); mesh.position.set(x, y, z); mesh.castShadow = true; mesh.layers.set(SUN_LAYER); box.add(mesh); };
  add(new THREE.ShapeGeometry(front), 0, 0, d / 2 + GAP);
  add(new THREE.BoxGeometry(w + side, 0.05, d + side), 0, h / 2 + GAP + 0.03, -side / 2 + GAP);
  for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.05, h + side, d + side), s * (w / 2 + GAP + 0.1), 0, -side / 2 + GAP);
  box.position.set(...middle);
  box.rotation.y = turn;
  return box;
}
const SKY_BACK = 1.3; // metres outside the glass: nearer, and it burns out whatever stands under the window
/** The bright sky outside a window: wide and soft, strongest near the window. */
function makeSkylight({ position, out }) {
  const sky = new THREE.SpotLight(0xffffff, 0, 0, 1.35, 1);
  sky.position.set(...position.map((v, i) => v + out[i] * SKY_BACK + (i === 1 ? 0.45 : 0)));
  sky.target.position.set(...position.map((v, i) => v - out[i] - (i === 1 ? 0.45 : 0)));
  return sky;
}

function makeLamp({ kind, position, target, color, intensity, distance = 0, shadowReach = distance || 8, angle = 1, penumbra = 0.5, castShadow, ...light }) {
  if (kind === 'sun') return makeSunbeam(light);
  if (kind === 'sky') return makeSkylight({ position, ...light });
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
    Object.assign(lamp.shadow.camera, { near: 0.05, far: shadowReach });
    lamp.shadow.normalBias = 0.003; // else slanting surfaces like fingers get stripes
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

const REST_LIGHT = 0.05, SKY_LIGHT = 6, SUN_LIGHT = 4; // START VALUES
const DOOR_SPEED = 4; // radians per second

export function createHouseView(house, kit, scene, renderer) {
  const lamps = [], rooms = {}, doors = {}, moving = {};
  const movers = new Set([...house.levers.map((l) => l.part), ...house.clocks.flatMap((c) => [c.hour, c.minute]), ...house.seat.chair]);
  const root = new THREE.Group();
  scene.add(root);
  const pmrem = new THREE.PMREMGenerator(renderer), empty = new THREE.Scene();
  for (const room of house.rooms) {
    const own = (room.lights ?? []).map((light) => {
      const lamp = makeLamp(light);
      root.add(lamp);
      if (lamp.target) root.add(lamp.target);
      lamps.push({ lamp, light });
      return lamp;
    });
    // The rest of the light in the dark: what eyes that are used to it still see.
    const rest = new THREE.HemisphereLight(0x9fb4d8, 0x4a4038, REST_LIGHT);
    root.add(rest);
    own.push(rest);
    const around = pmrem.fromScene(empty, 0, 0.1, 1);
    own.around = around.texture;
    own.shade = roomShade(room);
    rooms[room.id] = { room, around, stale: 0, lamps: own, group: fixedParts(room.parts.filter((p) => !movers.has(p.name)), kit, own, CELL) };
    for (const part of room.parts) if (movers.has(part.name)) rooms[room.id].group.add(moving[part.name] = movingPart(part, kit, own));
    rooms[room.id].group.traverse((o) => o.layers.enable(SUN_LAYER));
    root.add(rooms[room.id].group);
    for (const light of room.lights ?? []) if (light.kind === 'sun') rooms[room.id].group.add(makeDarkBox(light));
  }
  const lampsOf = (ids) => Object.assign(ids.flatMap((id) => rooms[id].lamps), { around: rooms[ids[0]].around.texture });
  for (const door of house.doors) {
    const both = lampsOf(door.rooms); // seen from both sides
    const group = fixedParts(door.parts, kit, both);
    group.position.set(...door.hinge);
    root.add(group);
    doors[door.id] = { door, group, angle: 0, open: false };
  }
  // Two rooms at most: every lamp with a shadow takes one of the 16 textures that a material may use.
  const frames = house.frames.map((f) => ({ rooms: f.rooms, group: fixedParts(f.parts, kit, lampsOf(f.rooms.slice(0, 2))) }));
  root.add(...frames.map((f) => f.group));
  // The sun lights only what is outside. Its shadow is one picture of the whole street, drawn again when the sun has moved on.
  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.castShadow = true;
  sun.shadow.autoUpdate = false;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.05;
  Object.assign(sun.shadow.camera, { left: -65, right: 65, top: 55, bottom: -55, near: 1, far: 220 });
  sun.target.position.set(7, 0, 5);
  root.add(sun, sun.target);
  const views = Object.fromEntries([...house.outside].map(([id, parts]) => [id, fixedParts(parts, kit, [sun], CELL * 4)]));
  root.add(...Object.values(views));
  let sunMinute = -Infinity, lookMinute = -Infinity, beamWait = 0;
  const show = (seen, all) => {
    for (const [id, group] of Object.entries(views)) group.visible = seen.has(id) || all;
    for (const [id, { group }] of Object.entries(rooms)) group.visible = seen.has(id);
    for (const { door, group } of Object.values(doors)) group.visible = door.rooms.some((id) => seen.has(id));
    for (const { rooms: beside, group } of frames) group.visible = beside.some((id) => seen.has(id));
  };
  root.updateMatrixWorld(true);

  // What a door or passage leaves open, as a box: only when the camera sees that box can it see the next room.
  const ways = [...house.passages, ...house.doors].map(({ id, rooms: beside, polygon }) => ({
    door: id, rooms: beside,
    box: new THREE.Box3().setFromPoints(polygon.flatMap(([x, z]) => [new THREE.Vector3(x, 0, z), new THREE.Vector3(x, 2.6, z)])).expandByScalar(0.05),
  }));
  const windows = house.windows.map(({ rooms: between, min, max }) => ({ rooms: between, oneWay: true, box: new THREE.Box3(new THREE.Vector3(...min), new THREE.Vector3(...max)) }));
  const shift = new THREE.Vector3(), corner = new THREE.Vector4(), clip = new THREE.Matrix4();
  /** Where an opening is in the picture: [left, right, bottom, top], the whole picture being -1 to 1. Null: not in it. */
  function inPicture({ min, max }) {
    const xs = [], ys = [];
    let behind = 0;
    for (let i = 0; i < 8; i++) {
      corner.set(i & 1 ? max.x : min.x, i & 2 ? max.y : min.y, i & 4 ? max.z : min.z, 1).applyMatrix4(clip);
      if (corner.w < 0.02) { behind++; continue; }
      xs.push(corner.x / corner.w);
      ys.push(corner.y / corner.w);
    }
    return behind === 8 ? null : behind ? ALL : [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; // standing in the doorway: it may fill the picture
  }

  const openings = () => [...ways, ...windows].filter((w) => !w.door || doors[w.door].angle > 0);
  const view = {
    rooms, doors, root,
    /** The shadows in this room are out of date. */
    moved(roomId, now_ = false) {
      const now = performance.now(), room = rooms[roomId];
      if (!now_ && now - (room.shadowAt ?? -1e9) < SHADOW_GAP_MS) return false; // each shadow redraws the whole room: a few times a second is plenty
      room.shadowAt = now;
      for (const lamp of room.lamps) {
        if (!lamp.castShadow || !(lamp.intensity > 0)) continue;
        if (lamp.isDirectionalLight) { if (beamWait > 0) continue; beamWait = 0.1; } // a sunbeam may lag a little: that saves drawing the room once more per frame
        lamp.shadow.needsUpdate = true;
      }
      return true;
    },
    /** Looks around from the middle of the room: this picture is the soft light in the room and what its mirrors and metal show. */
    lookAround(roomId) {
      const { room, around } = rooms[roomId], [xs, zs] = [0, 1].map((k) => room.floors[0].polygon.map((p) => p[k])), mid = (l) => (Math.min(...l) + Math.max(...l)) / 2;
      show(visibleRooms([roomId], openings()), false);
      renderer.updateFrame();
      const { unseen } = view, was = unseen?.visible; // Joe is not part of the room: in the picture he would ghost in its reflections
      if (unseen) unseen.visible = false;
      pmrem.fromScene(scene, 0, 0.05, 150, { position: new THREE.Vector3(mid(xs), room.ceilingY - 1.15, mid(zs)), renderTarget: around });
      if (unseen) unseen.visible = was;
      rooms[roomId].stale--;
    },
    /** The light that hangs on this switch. */
    lampOf: (switchId) => lamps.find((l) => l.light.switchId === switchId).lamp,
    /** `now`: at once, without the swing (after loading). */
    setDoor(id, open, now) { doors[id].open = open; if (now) doors[id].angle = open ? 1 : 0; },
    /** Pulls the chair out from the table, in metres. */
    setChair(out) { for (const name of house.seat.chair) moving[name].position.x = house.seat.at[0] + out; },
    /** on: { switchId: boolean }. A switch that was never touched leaves its lamps as the modeller set them. */
    setLights(on) {
      // Brightness 0, not hidden: a changed number of lights would make the browser rebuild every material and stutter.
      let changed = false;
      for (const { lamp, light } of lamps) if (light.switchId) {
        const want = (on[light.switchId] ?? light.on ?? true) ? light.intensity : 0;
        if (lamp.intensity !== want) { lamp.intensity = want; changed = true; }
      }
      // entering a game with the lights as they were must not redraw every room
      if (changed || rooms[house.spawn.room].stale === undefined) for (const id of Object.keys(rooms)) { view.moved(id, true); rooms[id].stale = 2; } // twice: light goes from wall to wall
      for (const l of house.levers) moving[l.part].rotation.x = (on[l.switchId] ?? true) ? l.on : l.off;
    },
    /** The clocks on the walls show the game's time, and the sun goes from the left end of the street to the right. */
    setTime(minute) {
      if (Math.abs(minute - sunMinute) >= 10) { // each step redraws the sun's shadows
        sunMinute = minute;
        const arc = Math.min(Math.PI - 0.06, Math.max(0.06, ((minute / 60 - 5.5) / 15.5) * Math.PI)), low = 1 - Math.sin(arc); // START VALUE: up from 5:30 to 21:00
        const day = Math.min(1, Math.max(0, Math.min(minute / 60 - 5.25, 21.25 - minute / 60)));
        sun.position.set(Math.cos(arc), Math.sin(arc) * 1.1, 0.55).multiplyScalar(100).add(sun.target.position);
        sun.color.setRGB(1, 0.95 - 0.35 * low ** 3, 0.88 - 0.6 * low ** 2);
        sun.intensity = 3.2 * day; // START VALUE
        sun.shadow.needsUpdate = true;
        const toSun = sun.position.clone().sub(sun.target.position).normalize();
        for (const { lamp, light } of lamps) {
          if (light.kind === 'sky') {
            lamp.color.setRGB(0.78 + 0.22 * low ** 2, 0.88 - 0.12 * low ** 3, 1 - 0.45 * low ** 3);
            lamp.intensity = SKY_LIGHT * day;
          }
          if (light.kind === 'sun') {
            const clear = light.slope ? THREE.MathUtils.smoothstep(toSun.y / Math.max(0.01, Math.abs(toSun.x)), light.slope, light.slope + 0.4) : 1;
            lamp.position.copy(lamp.target.position).addScaledVector(toSun, 20);
            lamp.color.copy(sun.color);
            lamp.intensity = toSun.dot(shift.set(...light.out)) > 0.02 ? SUN_LIGHT * day * clear : 0;
            lamp.shadow.needsUpdate = lamp.intensity > 0;
          }
        }
        if (Math.abs(minute - lookMinute) >= 60) { lookMinute = minute; for (const r of Object.values(rooms)) r.stale = Math.max(r.stale, 1); }
      }
      for (const c of house.clocks) {
        moving[c.hour].rotation.z = -(minute / 720) * 2 * Math.PI;
        moving[c.minute].rotation.z = -(minute / 60) * 2 * Math.PI;
      }
    },
    /** Swings the doors and hides the rooms that the camera cannot see. from: rooms that the camera and Joe are in. atTable: he looks down at the table, so nothing beyond the garage is drawn or lit again. Returns the rooms seen. */
    update(dt, from, camera, atTable) {
      beamWait -= dt;
      for (const d of Object.values(doors)) {
        const size = Math.abs(d.door.openAngle) || 1, to = d.open ? 1 : 0, most = (dt * DOOR_SPEED) / size;
        if (d.angle === to && d.group.rotation.y === to * d.door.openAngle) continue;
        d.door.rooms.forEach((id) => view.moved(id, true));
        d.angle += Math.min(most, Math.max(-most, to - d.angle));
        d.group.rotation.y = d.angle * d.door.openAngle;
      }
      camera.updateMatrixWorld();
      clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      const seen = atTable ? new Set(from) : visibleRooms(from, openings().map((w) => ({ ...w, part: inPicture(w.box) })));
      const out = Object.keys(views).some((id) => seen.has(id));
      const old = !atTable && Object.keys(rooms).find((id) => seen.has(id) && rooms[id].stale > 0);
      if (old) view.lookAround(old); // one a frame
      show(seen, out && sun.shadow.needsUpdate); // the shadow needs all of the street once
      return seen;
    },
  };
  return view;
}
