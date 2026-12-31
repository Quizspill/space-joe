// The garage and the house: Joe walking about, the cameras, the things he can use, and drawing it all.
import * as THREE from 'three';
import { color, mix, positionWorldDirection, uniform } from 'three/tsl';
import { HDRLoader } from '../../vendor/three/addons/HDRLoader.js';
import { createKit, createHouseView, gameRenderer } from './house-view.js';
import { createFigure } from './joe.js';
import { createPost } from './post.js';
import { createControls } from './controls.js';
import { createTable, loadSpeakerModels } from './table.js';
import { fits, heightAt, onFloor, openShare, slide, turnTowards } from './floor.js';

const VERBS = { sit: 'Sit down', bed: 'Go to bed', take: 'Pick up', put: 'Put down' };
const SIT = 1.5, PULL_IN = 0.9, CHAIR_OUT = 0.4, EDGE = 0.95; // seconds and metres of Joe's clips (src/models/characters/FORMAT.md)
const LOOK_UP = 1.2, LOOK_DOWN = -1.3; // radians
const EXPOSURE = 1.05, BENCH_EXPOSURE = 0.5; // START VALUES
const CAMERA_ROOM = 0.12; // metres the camera keeps from a wall

export async function createWorld(canvas, { game, house, joe, hands, materials, hdrUrl }) {
  const { walking, camera: cam } = game.config;
  const fx = new URLSearchParams(location.search).get('fx') !== '0';
  const renderer = new THREE.WebGPURenderer({ canvas, antialias: !fx }); // the finishing pass smooths edges itself
  await renderer.init();
  if (!renderer.backend.isWebGPUBackend) {
    renderer.dispose();
    throw new Error('three.js did not get a WebGPU device');
  }
  renderer.frameAutoUpdate = false; // render() starts each frame itself, or shadows and counters go stale
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = EXPOSURE;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(cam.walkFov, 1, 0.02, 200);
  const hdr = await new HDRLoader().loadAsync(hdrUrl);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = hdr;

  // The sky behind the windows: blue by day, orange low down at sunrise and sunset, dark at night.
  const dayAmount = uniform(1), glow = uniform(0), up = positionWorldDirection.y.max(0).pow(0.6);
  const sky = mix(color('#bcd3e6'), color('#3f78bd'), up).mul(dayAmount).add(mix(color('#e8854a'), color('#40304a'), up).mul(glow)).add(mix(color('#0b1220'), color('#03060c'), up));
  scene.backgroundNode = sky;

  const post = fx && createPost(renderer, scene, camera);

  const kit = createKit(materials), view = createHouseView(house, kit, scene, renderer);
  const roomOf = (id) => view.rooms[id]?.room;
  const { spawn, bench } = house;
  const figure = createFigure(joe, kit, view.rooms[spawn.room].lamps);
  scene.add(figure.group);
  view.unseen = figure.group;

  let mode = 'walk', target = null, speed = 0, yaw = 0, pitch = -0.15, back = cam.distance, seat = 0, step = null, holding = null, idle = 0, level = 0; // level: height of the floor under him
  const lightsOn = (id) => saved().lights?.[id] ?? house.rooms.flatMap((r) => r.lights ?? []).find((l) => l.switchId === id)?.on ?? true;
  const saved = () => game.state.world;
  const active = () => game.isPlaying && !game.clock.isPaused;
  const things = new THREE.Group(); // the table's tools and speakers: only drawn when the garage is
  scene.add(things);
  const table = createTable({
    game, kit, scene: things, camera, canvas, hands, lamps: view.rooms.garage.lamps, models: await loadSpeakerModels(),
    bench: Object.assign(bench, { isActive: () => active() && mode === 'bench' && seat >= SIT + PULL_IN }),
    lampOn: () => lightsOn('desk_lamp'), deskLight: view.lampOf('desk_lamp'),
    onChange: () => game.save.now('table'), onMoved: () => view.moved('garage'),
  });

  // Where he can walk, and where the camera can be: it may hang over the furniture, but stays inside the walls.
  let ground, air;
  function plan() {
    const strips = [...house.strips, ...house.doors.filter((d) => view.doors[d.id].open).map((d) => d.floor)];
    ground = { floors: [...house.rooms.flatMap((r) => r.floors), ...strips], blocks: house.rooms.flatMap((r) => r.blocks) };
    air = { floors: ground.floors, blocks: [] };
  }

  /** Puts Joe where the save says. A place that no longer exists (the house was changed) becomes the starting place. */
  let entered = false; // New game can be clicked while the world loads: draw the waiting view until Joe is placed
  function enter() {
    entered = true;
    const w = saved(), isMap = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
    for (const key of ['doors', 'lights']) if (!isMap(w[key])) w[key] = {};
    for (const id of Object.keys(view.doors)) view.setDoor(id, w.doors[id] === true, true);
    view.setLights(w.lights);
    plan();
    if (!roomOf(w.room)?.floors.length || ![w.x, w.z, w.facing].every(Number.isFinite) || !fits(ground, w.x, w.z, walking.bodyRadius * 0.9)) {
      Object.assign(w, { room: spawn.room, x: spawn.stand[0], z: spawn.stand[1], facing: spawn.facing });
    }
    if (w.view !== 'behind') w.view = 'first'; // the game is first person; V shows Joe from behind
    yaw = shown.yaw = w.facing;
    pitch = shown.pitch = -0.15;
    speed = seat = 0;
    step = null;
    view.setChair(0);
    table.enter();
    holding = table.ids().find((id) => w.places[id] === 'hands') ?? null;
    level = heightAt(ground, w.x, w.z);
    back = cam.distance;
    figure.setLamps(view.rooms[w.room].lamps);
    setMode('walk');
    findTarget();
  }

  function setMode(next) {
    if (mode === next) return;
    mode = next;
    if (mode === 'bench') controls.release(); else if (active()) controls.lock();
    game.events.dispatchEvent(new CustomEvent('modechange', { detail: { mode } }));
  }

  // ---- things to use ----
  function describe(t) {
    if (holding && t.kind === 'door') return { ready: false, why: 'Hands full. Put the speaker down first' };
    if (holding && t.kind === 'bed') return { ready: false, why: 'Put the speaker down first' };
    if (t.kind === 'take' && table.inPieces(t.ref)) return { ready: false, why: 'Its parts are still lying on the table' };
    if (t.kind === 'door') return { verb: view.doors[t.ref].open ? 'Close the door' : 'Open the door' };
    if (t.kind === 'switch') return { verb: `Switch the ${t.name ?? 'light'} ${lightsOn(t.ref) ? 'off' : 'on'}` };
    if (t.kind === 'bed' && !game.canSleep) return { ready: false, why: 'Too early for bed' };
    return { verb: VERBS[t.kind], name: t.name };
  }

  /** Speakers to pick up, or places for the one he carries. They stand in the garage; it never leaves the garage in his hands (doors need a hand). */
  function handy() {
    const at = (place) => table.worldPlace(place === 'work' ? 'table_work' : place), one = (id, kind, place, name, ref) => ({ id, kind, ref, name, room: 'garage', position: at(place), stand: [/^shelf|^old/.test(place) ? at(place)[0] : EDGE, at(place)[2]] }); // things on the table are reached from its edge
    if (!holding) return table.ids().map((id) => one(`take_${id}`, 'take', table.placeOf(id), table.label(id), id));
    return ['table', 'shelf', 'old'].map((kind) => table.freePlace(kind)).filter(Boolean).map((place) => one(`put_${place}`, 'put', place, place.startsWith('table') ? 'on the table' : 'on the shelf', place));
  }

  function findTarget() {
    if (mode === 'bench' || step) return; // table.js finds what the mouse is on
    let best = null, score = Infinity;
    if (mode === 'walk' && game.isPlaying) {
      const w = saved(), look = [Math.sin(yaw), Math.cos(yaw)];
      for (const t of [...house.targets, ...handy()]) {
        if (t.room !== w.room) continue;
        const dx = t.position[0] - w.x, dz = t.position[2] - w.z, far = Math.hypot(dx, dz);
        const near = Math.min(far, Math.hypot(t.stand[0] - w.x, t.stand[1] - w.z));
        const ahead = far < 0.15 ? 1 : (dx * look[0] + dz * look[1]) / far;
        if (near > walking.reach || ahead < 0.2) continue;
        const s = near - ahead; // near and in front of him wins
        if (s < score) { score = s; best = t; }
      }
    }
    const next = best && { id: best.id, kind: best.kind, ready: true, why: '', verb: VERBS[best.kind], ...describe(best) };
    if (next?.id === target?.id && next?.verb === target?.verb && next?.name === target?.name && next?.ready === target?.ready) return;
    target = next;
    game.events.dispatchEvent(new CustomEvent('targetchange', { detail: { target } }));
  }

  function use() {
    findTarget();
    if (!target?.ready || !active()) return;
    const t = [...house.targets, ...handy()].find((other) => other.id === target.id), w = saved();
    if (t.kind === 'door') {
      const door = view.doors[t.ref];
      if (door.open) { // never shut it on him
        const shut = { ...ground, floors: ground.floors.filter((f) => f !== door.door.floor) };
        if (!fits(shut, w.x, w.z, walking.bodyRadius * 0.9)) return;
      }
      w.doors[t.ref] = !door.open;
      view.setDoor(t.ref, w.doors[t.ref]);
      plan();
    } else if (t.kind === 'switch') {
      w.lights[t.ref] = !lightsOn(t.ref);
      view.setLights(w.lights);
    } else if (t.kind === 'bed') {
      game.events.dispatchEvent(new CustomEvent('bedtime'));
    } else if (t.kind === 'sit') {
      if (holding && !table.toWork(holding)) return;
      holding = null;
      step = { from: [w.x, w.z, w.facing], share: 0 };
      [w.x, w.z, w.facing] = [...t.stand, t.facing]; // where he stands again afterwards, and where a save made now puts him
      target = null;
      setMode('bench');
      game.save.now('bench');
    } else if (t.kind === 'take') {
      if (game.state.repair.benchDevice === t.ref) game.repair.toBench(null);
      holding = t.ref;
      w.places[holding] = 'hands';
      view.moved('garage');
      game.save.now('table');
    } else if (t.kind === 'put') {
      w.places[holding] = t.ref;
      holding = null;
      view.moved('garage');
      game.save.now('table');
    }
    findTarget();
  }
  function stand() {
    if (mode !== 'bench') return;
    table.drop();
    const w = saved();
    step.from = [w.x, w.z, w.facing];
    yaw = w.facing;
    pitch = -0.3;
    setMode('walk');
    findTarget();
  }

  const controls = createControls(canvas, {
    isActive: () => active() && mode === 'walk' && !step,
    onLook(dx, dy) {
      yaw -= dx * walking.mouseTurn;
      pitch = Math.min(LOOK_UP, Math.max(LOOK_DOWN, pitch - dy * walking.mouseTurn));
    },
    onPress(code) {
      if (code === 'KeyE') use();
      if (code === 'KeyV') {
        saved().view = saved().view === 'first' ? 'behind' : 'first';
        game.events.dispatchEvent(new CustomEvent('viewchange', { detail: { view: saved().view } }));
      }
      if (code === 'ShiftLeft' || code === 'ShiftRight') fast = true;
    },
    onFree: () => game.events.dispatchEvent(new CustomEvent('mousefree')),
  });
  let fast = false;
  addEventListener('keyup', (e) => { if (e.key === 'Shift') fast = false; });
  addEventListener('blur', () => { fast = false; });

  game.events.addEventListener('loaded', enter);
  game.events.addEventListener('stock', () => { if (holding && !table.ids().includes(holding)) holding = null; });
  game.events.addEventListener('newday', findTarget);
  game.events.addEventListener('pausechange', ({ detail }) => {
    if (detail.paused) { controls.release(); speed = 0; }
    else if (mode === 'walk' && game.isPlaying) controls.lock();
  });

  // ---- each frame ----
  function walk(dt) {
    const w = saved(), [right, forward] = controls.direction, moving = right || forward;
    const most = moving ? (fast ? walking.fastSpeed : walking.speed) : 0;
    speed += Math.max(-walking.speedUp * dt, Math.min(walking.speedUp * dt, most - speed));
    if (moving) {
      const s = Math.sin(yaw), c = Math.cos(yaw);
      const dir = [s * forward - c * right, c * forward + s * right];
      const [x, z] = slide(ground, [w.x, w.z], dir.map((v) => v * speed * dt), walking.bodyRadius);
      const went = Math.hypot(x - w.x, z - w.z) / dt;
      if (went < speed * 0.3) speed = went; // against a wall his legs stop too
      [w.x, w.z] = [x, z];
      w.facing = turnTowards(w.facing, Math.atan2(dir[0], dir[1]), walking.turn * dt);
      if (!onFloor(roomOf(w.room), x, z)) {
        const next = house.rooms.find((r) => onFloor(r, x, z));
        if (next) { w.room = next.id; figure.setLamps(view.rooms[next.id].lamps); }
      }
    }
    if (w.view === 'first') w.facing = yaw;
    w.facing = Math.atan2(Math.sin(w.facing), Math.cos(w.facing));
    if (speed > 0.1) figure.play('walk', speed); else figure.play('idle');
  }

  /** Sitting down and standing up. The clips play on the spot: Joe is moved to the chair, then both go to the table together. Standing up is the way back. */
  function seating(dt, floorY) {
    const down = mode === 'bench', pace = dt * cam.sitSpeed;
    if (down && step.share < 1) step.share = Math.min(1, step.share + pace * 1.6);
    else if (down) seat = Math.min(SIT + PULL_IN, seat + pace);
    else if (seat > 0) seat = Math.max(0, seat - pace);
    else step.share = Math.max(0, step.share - pace * 1.6);
    const { share, from: [x, z, facing] } = step, out = CHAIR_OUT * share * (1 - Math.max(0, (seat - SIT) / PULL_IN)), chair = house.seat;
    const turn = Math.atan2(Math.sin(chair.facing - facing), Math.cos(chair.facing - facing));
    figure.group.position.set(x + (chair.at[0] - CHAIR_OUT + out - x) * share, floorY, z + (chair.at[1] - z) * share);
    figure.group.rotation.y = facing + turn * share;
    figure.play(seat === 0 ? 'walk' : down ? (seat < SIT ? 'sit_down' : seat < SIT + PULL_IN ? 'sit_to_table' : 'sit_at_table') : seat > SIT ? 'leave_table' : 'stand_up', seat === 0 ? 1 : cam.sitSpeed);
    view.setChair(out);
    if (seat < SIT + PULL_IN) view.moved('garage');
    if (!down && share === 0) { step = null; findTarget(); }
  }

  const eye = new THREE.Vector3(), aim = new THREE.Vector3(), from = new THREE.Quaternion(), look = new THREE.Matrix4();
  const UP = new THREE.Vector3(0, 1, 0);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let bob = 0;
  const shown = { yaw: 0, pitch: -0.15 }; // the view follows the mouse with a little ease, else it snaps
  function placeCamera(dt) {
    const ease = dt > 0 ? 1 - Math.exp(-cam.lookEase * dt) : 1;
    shown.yaw += Math.atan2(Math.sin(yaw - shown.yaw), Math.cos(yaw - shown.yaw)) * ease;
    shown.pitch += (pitch - shown.pitch) * ease;
    const w = saved(), room = roomOf(w.room), head = figure.eyeHeight;
    level += (heightAt(ground, w.x, w.z) - level) * (1 - Math.exp(-6 * dt)); // up a step in one smooth move
    const floorY = level;
    const first = w.view === 'first', cp = Math.cos(shown.pitch);
    const dir = [Math.sin(shown.yaw) * cp, Math.sin(shown.pitch), Math.cos(shown.yaw) * cp];
    figure.group.position.set(w.x, floorY, w.z);
    figure.group.rotation.y = w.facing;
    if (first) {
      bob += speed * dt * Math.PI / cam.stepLength;
      const sway = calm.matches ? 0 : Math.min(1, speed / walking.speed) * cam.bob, side = Math.cos(bob) * sway * 0.5; // up and down once a step, from side to side once every two
      eye.set(w.x + Math.sin(shown.yaw) * 0.09 - Math.cos(shown.yaw) * side, floorY + cam.eyeHeight - Math.abs(Math.sin(bob)) * sway, w.z + Math.cos(shown.yaw) * 0.09 + Math.sin(shown.yaw) * side);
    } else {
      // Behind him and a little to the right, pulled in at once when a wall is in the way and let out slowly.
      const side = cam.side, at = (d) => [w.x - dir[0] * d - Math.cos(shown.yaw) * side, w.z - dir[2] * d + Math.sin(shown.yaw) * side];
      const [tx, tz] = at(cam.distance), share = openShare(air, [w.x, w.z], [tx, tz], CAMERA_ROOM);
      const reach = Math.max(0.05, share * cam.distance);
      back = Math.min(reach, back + dt * 3);
      const k = back / cam.distance;
      const y = floorY + head - 0.05 - dir[1] * back;
      eye.set(w.x + (tx - w.x) * k, Math.min(room.ceilingY - 0.1, Math.max(floorY + 0.15, y)), w.z + (tz - w.z) * k);
    }
    figure.showHead(!first);
    if (step) seating(dt, floorY);
    const sit = Math.max(0, (seat - SIT) / PULL_IN);
    figure.group.visible = (first ? !step && !holding : back > 0.45) && sit < 0.35;
    aim.set(eye.x + dir[0], eye.y + dir[1], eye.z + dir[2]);
    camera.position.copy(eye);
    camera.up.copy(UP);
    camera.lookAt(aim);

    renderer.toneMappingExposure = EXPOSURE - (EXPOSURE - BENCH_EXPOSURE) * sit; // the eye adjusts to the bright table
    if (sit > 0) { // glide between standing and leaning over the table
      const t = sit * sit * (3 - 2 * sit);
      from.setFromRotationMatrix(look.lookAt(eye.fromArray(bench.eye), aim.fromArray(bench.look), UP));
      camera.position.lerp(eye, t);
      camera.quaternion.slerp(from, t);
      camera.fov = cam.walkFov + (cam.benchFov - cam.walkFov) * t;
      camera.updateProjectionMatrix();
    }
  }

  /** The title screen: a slow look around the garage. */
  function idleCamera(dt) {
    idle += dt;
    const room = roomOf(spawn.room), y = heightAt(room, ...spawn.stand) + 1.5, turn = spawn.facing + Math.sin(idle / 14) * 0.7;
    camera.position.set(spawn.stand[0], y, spawn.stand[1]);
    camera.lookAt(spawn.stand[0] + Math.sin(turn), y - 0.12, spawn.stand[1] + Math.cos(turn));
    figure.group.visible = false;
  }

  /** The wall clocks, the sun and the sky. Indoors the light comes from house-view.js. */
  function daylight() {
    const { clock } = game.state, h = clock.minute / 60;
    const day = Math.min(1, Math.max(0, Math.min((h - 5) / 3, (21.5 - h) / 3)));
    view.setTime(clock.minute);
    scene.environmentIntensity = 0.06 + 0.4 * day;
    dayAmount.value = day;
    glow.value = Math.max(0, 1 - Math.min(Math.abs(h - 5.8), Math.abs(h - 20.8)) / 1.3) * 0.7;
  }

  let scale = game.settings.renderScale, cast = [0, 0, 0]; // cast: where Joe was when the shadows were last drawn
  const world = {
    get target() { return mode === 'bench' ? table.target : target; },
    get mode() { return mode; },
    get view() { return saved().view ?? 'first'; },
    use, stand,
    /** Esc at the table: true if it was used here, so the menu stays shut. */
    onEsc() { if (mode !== 'bench') return false; if (!table.onEsc()) stand(); return true; },
    lost: renderer.backend.device.lost, // resolves if the graphics device goes away; drawing then silently stops
    resize(next) {
      if (typeof next === 'number') scale = next;
      renderer.setPixelRatio(devicePixelRatio * scale);
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
    },
    render(dt) {
      if (!game.isPlaying || !entered) {
        idleCamera(dt);
        things.visible = true;
        view.update(dt, [spawn.room], camera);
      } else {
        if (!active()) dt = 0;
        if (dt > 0) {
          if (mode === 'walk' && !step) { walk(dt); findTarget(); }
          figure.update(dt);
          if (holding) figure.grip('hold_device', 'r');
          if (mode === 'bench' && bench.isActive()) table.lean(dt);
        }
        placeCamera(dt);
        camera.updateMatrixWorld();
        figure.group.updateMatrixWorld();
        table.update(dt, { sitting: mode === 'bench' && bench.isActive(), handAt: holding && figure.bone('hand_r').matrixWorld.clone(), eyes: holding && saved().view === 'first' ? camera : null });
        const { room } = saved(); // behind him the camera can still be in the room he just left
        const behind = house.rooms.find((r) => onFloor({ floors: r.floors, blocks: [] }, camera.position.x, camera.position.z))?.id ?? room;
        // redraw the room's shadows only when Joe has really moved: standing still cost a whole extra drawing of the room
        const { x, z, facing } = saved();
        if (dt > 0 && figure.group.visible && (Math.hypot(x - cast[0], z - cast[1]) > 0.03 || Math.abs(facing - cast[2]) > 0.15) && view.moved(room)) cast = [x, z, facing];
        things.visible = view.update(dt, [room, behind], camera, mode === 'bench' && bench.isActive()).has('garage');
      }
      daylight();
      renderer.updateFrame();
      if (post) post.render(); else renderer.render(scene, camera);
    },
    stats: () => ({ drawCalls: renderer.info.render.drawCalls, triangles: renderer.info.render.triangles, textureMB: Math.round(renderer.info.memory.texturesSize / 1e6) }),
  };

  plan();
  view.setLights({});
  world.resize();
  // Draw every room once now, so opening a door later does not stutter while its materials are prepared.
  const culled = [];
  scene.traverse((o) => { o.visible = true; if (o.isMesh && o.frustumCulled) { o.frustumCulled = false; culled.push(o); } });
  await (post ? post.compile() : renderer.compileAsync(scene, camera));
  // Joe is lit by the lamps of the room he is in, which gives him new materials there: make them all now, not at the first visit.
  for (const { lamps } of Object.values(view.rooms)) {
    figure.setLamps(lamps);
    await (post ? post.compile() : renderer.compileAsync(scene, camera));
  }
  figure.setLamps(view.rooms[spawn.room].lamps);
  // and draw everything once: shapes and pictures go to the graphics chip now, not at the first visit to their room
  renderer.updateFrame();
  if (post) post.render(); else renderer.render(scene, camera);
  for (const mesh of culled) mesh.frustumCulled = true;
  for (const id of [...Object.keys(view.rooms), ...Object.keys(view.rooms)]) view.lookAround(id); // twice, here behind the loading bar: else the second look stutters the first visit
  if (game.isPlaying) enter(); // the player was quicker than the download
  world.render(0);
  await renderer.backend.device.queue.onSubmittedWorkDone();
  gameRenderer.resolve(renderer);
  return world;
}
