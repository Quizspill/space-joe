// Listing photos: the item's real 3D model, rendered in somebody's home and then roughed up like a phone snapshot.
// Every picture is worked out from the listing (same listing, same pictures) and kept in memory once made.
import * as THREE from 'three';
import { HDRLoader } from '../../../vendor/three/addons/HDRLoader.js';
import { createKit, fixedParts } from '../../world/house-view.js';
import { createHands } from '../../world/hands.js';
import { speakerModels } from '../../world/speaker-models.js';
import { buildMaterials } from '../../materials/library.js';
import { loadHands } from '../../models/characters/index.js';
import { buildLamp } from '../../models/tools/desk-lamp.js';
import { buildMultimeter } from '../../models/tools/multimeter.js';
import { buildDriver } from '../../models/tools/screwdriver.js';
import { buildCharger } from '../../models/tools/charger.js';
import { buildGlue } from '../../models/tools/household.js';
import { rng } from '../../materials/tex.js';

const SIZE = 480;
const PROPS = { deskLamp: buildLamp, multimeter: () => buildMultimeter('off'), screwdriverSet: () => buildDriver(), charger: buildCharger };
/** Plane under the item, what stands behind it, and the colour of the room's light. */
const SCENES = {
  counter: { floor: 'counter_laminate', wall: 'wall_paint_kitchen', light: '#fff1d8' },
  carpet: { floor: 'carpet_beige', wall: 'wall_paint_bedroom', light: '#ffe4bd' },
  desk: { floor: 'wood_oak', wall: 'wall_paint_living', light: '#e8efff', clutter: true },
  carseat: { floor: 'fabric_sofa', wall: 'fabric_sofa', tint: '#a3a7b3', light: '#dbe8ff' },
  hand: { floor: 'carpet_beige', wall: 'wall_paint_living', light: '#fff0dc' },
};
const NAMES = Object.keys(SCENES);

const hash = (text) => [...String(text)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
export const photoCount = (key) => 2 + (hash(key) % 4);

let studio; // one renderer for all photos, made at the first photo

async function createStudio() {
  const renderer = new THREE.WebGPURenderer({ antialias: true });
  await renderer.init();
  renderer.setSize(SIZE, SIZE, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const hdr = await new HDRLoader().loadAsync(new URL('../../../assets/hdri/studio_small_09_1k.hdr', import.meta.url).href);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const scene = new THREE.Scene();
  scene.environment = hdr;
  scene.background = new THREE.Color('#2b2824');
  const key = new THREE.SpotLight('#ffffff', 1, 0, 0.6, 0.8), fill = new THREE.PointLight('#ffffff', 0.15);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.002;
  Object.assign(key.shadow.camera, { near: 0.1, far: 4 });
  fill.position.set(-0.7, 0.4, 0.5);
  scene.add(key, key.target, fill);
  const materials = new Proxy({}, { get: (_, id) => buildMaterials([id])[id] });
  const kit = createKit(materials), lamps = [key, fill];
  return { renderer, scene, kit, lamps, key, camera: new THREE.PerspectiveCamera(48, 1, 0.01, 20), models: new Map(), hands: createHands(await loadHands(), kit, lamps) };
}

/** A flat rectangle as a model part, so it gets the same materials and texture scale as everything else (1 UV = 64 mm). */
function sheet(material, width, depth, tint) {
  const x = width / 2, z = depth / 2, u = width / 0.064, v = depth / 0.064;
  return { material, tint, positions: new Float32Array([-x, 0, -z, x, 0, -z, x, 0, z, -x, 0, z]), normals: new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]), uvs: new Float32Array([0, 0, u, 0, u, v, 0, v]), indices: new Uint32Array([0, 2, 1, 0, 3, 2]) };
}

/** What the listing's condition looks like on the outside. */
function wearOf(condition, faults, random) {
  const level = ['New', 'Used, like new', 'Used, good', 'Used, fair', 'For parts or not working'].indexOf(condition);
  const possible = faults.filter((f) => ['cracked_shell', 'port_dirt', 'corrosion', 'worn_buttons', 'torn_rubber', 'botched', 'swollen_battery'].includes(f));
  const chosen = possible.filter(() => random() < (level === 4 ? 0.45 : level === 3 ? 0.2 : 0));
  return { faults: chosen.sort(), scratches: [0, 2, 10, 30, 50][level] ?? 8, dust: [0, 5, 25, 80, 140][level] ?? 25 };
}

/** Scratches and dust lying on the item's own surface: short slivers at random places on its triangles. */
function marks(group, random, { scratches, dust }) {
  const triangles = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  group.updateMatrixWorld(true);
  group.traverse((mesh) => {
    if (!mesh.isMesh || mesh.material.transparent) return;
    const p = mesh.geometry.getAttribute('position'), index = mesh.geometry.index.array;
    for (let i = 0; i < index.length; i += 3) triangles.push([p, index[i], index[i + 1], index[i + 2], mesh.matrixWorld]);
  });
  const layer = new THREE.Group();
  const add = (count, colour, opacity, long, wide) => {
    if (!count || !triangles.length) return;
    const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: colour, roughness: 0.7, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide }), count);
    const dummy = new THREE.Object3D(), normal = new THREE.Vector3(), tri = new THREE.Triangle(a, b, c);
    for (let i = 0; i < count; i++) {
      const [p, x, y, z, m] = triangles[Math.floor(random() * triangles.length)];
      a.fromBufferAttribute(p, x).applyMatrix4(m); b.fromBufferAttribute(p, y).applyMatrix4(m); c.fromBufferAttribute(p, z).applyMatrix4(m);
      tri.getNormal(normal);
      let u = random(), v = random();
      if (u + v > 1) [u, v] = [1 - u, 1 - v];
      dummy.position.copy(a).addScaledVector(b.clone().sub(a), u).addScaledVector(c.clone().sub(a), v).addScaledVector(normal, 0.00015);
      dummy.lookAt(dummy.position.clone().add(normal));
      dummy.rotateZ(random() * Math.PI);
      dummy.scale.set(long * (0.3 + random()), wide, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    layer.add(mesh);
  };
  add(scratches, '#d9d5cc', 0.7, 0.006, 0.00025);
  add(dust, '#b8ad98', 0.6, 0.0009, 0.0006);
  return layer;
}

async function itemModel(s, item, condition, random) {
  if (item.kind === 'thing') {
    const wear = wearOf(condition, [], random);
    return { group: fixedParts(PROPS[item.key]().parts, s.kit, s.lamps), wear };
  }
  if (!s.models.has(item.sheet)) s.models.set(item.sheet, await speakerModels[item.sheet].load());
  const model = s.models.get(item.sheet), wear = wearOf(condition, model.faults, random);
  return { group: fixedParts(model.build({ faults: wear.faults, colour: item.colour }), s.kit, s.lamps), wear };
}

/** Lays the left hand palm up with `spot` resting on it, fingers pointing away and to the right. */
function holdOnPalm(hands, spot) {
  const { group } = hands, up = new THREE.Vector3(0, 1, 0), ahead = new THREE.Vector3(0, 0, 1);
  group.position.set(0, 0, 0);
  group.quaternion.identity();
  hands.hold('l', 'relaxed', new THREE.Vector3(), up, ahead, 0);
  hands.hold('r', 'relaxed', new THREE.Vector3(3, -3, 0), up, ahead, 0); // the other hand stays out of the picture
  group.updateMatrixWorld(true);
  const hand = group.getObjectByName('hand_l'), at = hand.getWorldPosition(new THREE.Vector3()), turn = hand.getWorldQuaternion(new THREE.Quaternion());
  // in the bone's own space the fingers point down -Y and the palm faces -X (src/models/characters/rig.js)
  const fingers = new THREE.Vector3(0, -1, 0).applyQuaternion(turn), palm = new THREE.Vector3(-1, 0, 0).applyQuaternion(turn);
  const centre = at.addScaledVector(fingers, 0.065).addScaledVector(palm, 0.028);
  const basis = (y, z) => new THREE.Matrix4().makeBasis(y.clone().cross(z).normalize(), y, z);
  const to = new THREE.Vector3(0.75, 0, -0.66).normalize(), wanted = basis(to, up.clone()), now = basis(fingers, palm.clone().addScaledVector(fingers, -palm.dot(fingers)).normalize());
  group.quaternion.setFromRotationMatrix(wanted.multiply(now.invert()));
  group.position.copy(spot).sub(centre.applyQuaternion(group.quaternion));
}

/** The raw 3D picture number n of this listing. */
async function shoot(s, key, { item, condition }, n) {
  const random = rng(hash(`${key}:${n}`)), home = rng(hash(key));
  // one seller's photos are taken in one or two places
  const held = item.kind === 'speaker' || item.key === 'charger', places = NAMES.filter((x) => (held || x !== 'hand') && (item.key !== 'deskLamp' || x !== 'carseat'));
  const first = Math.floor(home() * places.length), name = places[(first + (n >= 2 && home() < 0.6 ? 1 : 0)) % places.length], look = SCENES[name];
  const stage = new THREE.Group(), { group, wear } = await itemModel(s, item, condition, rng(hash(`${key}:wear`)));
  const thing = new THREE.Group();
  thing.add(group, marks(group, rng(hash(`${key}:marks`)), wear));
  const box = new THREE.Box3().setFromObject(group), mid = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  group.position.sub(mid);
  thing.children[1].position.sub(mid);
  const lying = item.kind === 'speaker' ? n === 2 && random() < 0.6 : item.key !== 'deskLamp' && item.key !== 'charger';
  thing.rotation.order = 'YXZ'; // tipped over first, then turned on the spot
  if (lying) thing.rotation.x = -Math.PI / 2;
  thing.rotation.y = (random() - 0.5) * 0.9 + (n === 3 ? Math.PI : 0); // the fourth picture shows the back
  if (item.key === 'screwdriverSet') thing.rotation.y += Math.PI / 2; // across the picture, not end-on
  thing.updateMatrixWorld(true);
  const placed = new THREE.Box3().setFromObject(thing);
  const radius = Math.max(0.03, size.length() / 2);
  const lift = name === 'hand' ? 0.16 : 0;
  thing.position.y = -placed.min.y + lift;
  stage.add(thing);

  const floor = fixedParts([sheet(look.floor, 7, 7, look.tint)], s.kit, s.lamps);
  floor.rotation.y = random() * 0.6 - 0.3;
  stage.add(floor);
  if (look.wall) {
    const wall = fixedParts([sheet(look.wall, 7, 2.4, look.tint)], s.kit, s.lamps);
    wall.rotation.x = name === 'carseat' ? Math.PI / 2 - 0.3 : Math.PI / 2; // a seat back leans
    wall.position.set(0, name === 'carseat' ? 1.1 : 1.2, -radius - (name === 'carseat' ? 0.45 : 0.22)); // a leaning wall's foot comes 0.35 forward
    stage.add(wall);
  }
  if (look.clutter) {
    for (const [build, x, z] of [[buildCharger, -radius - 0.07, -0.05], [buildGlue, radius + 0.06, -0.09]]) {
      const extra = fixedParts(build().parts, s.kit, s.lamps), b = new THREE.Box3().setFromObject(extra);
      extra.position.set(x, -b.min.y, z);
      extra.rotation.y = random() * 6;
      stage.add(extra);
    }
  }
  if (name === 'hand') holdOnPalm(s.hands, new THREE.Vector3(0, lift, 0));
  if (name === 'hand') stage.add(s.hands.group);

  s.scene.add(stage);
  const side = (random() - 0.5) * 1.6, up = name === 'hand' ? 0.25 + random() * 0.3 : item.key === 'deskLamp' ? 0.15 + random() * 0.3 : 0.45 + random() * 0.6;
  const away = (radius / Math.sin((s.camera.fov * Math.PI) / 360)) * (1.05 + random() * 0.55);
  const aim = new THREE.Vector3((random() - 0.5) * radius * 0.5, lift + size.y * (lying ? 0.15 : 0.45), 0);
  s.camera.position.set(Math.sin(side) * Math.cos(up), Math.sin(up), Math.cos(side) * Math.cos(up)).multiplyScalar(away).add(aim);
  s.camera.lookAt(aim);
  s.camera.rotateZ((random() - 0.5) * 0.14); // nobody holds a phone level
  s.key.color.set(look.light);
  s.key.position.set((random() - 0.5) * 1.6, 0.7 + random() * 0.5, 0.2 + random() * 0.8);
  s.key.target.position.set(0, lift, 0);
  s.key.intensity = 0.8 + random() * 1.4;
  s.key.target.updateMatrixWorld(true);
  s.renderer.toneMappingExposure = 0.75 + random() * 0.45;
  s.renderer.render(s.scene, s.camera);
  const picture = develop(s.renderer.domElement, random); // in the same task: a WebGPU canvas is wiped afterwards
  stage.remove(s.hands.group);
  s.scene.remove(stage);
  stage.traverse((o) => o.geometry?.dispose());
  return picture;
}

/** Makes a clean render look like a phone snapshot: a bit soft, uneven, grainy, sometimes with glare. */
function develop(source, random) {
  const canvas = Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE }), g = canvas.getContext('2d', { willReadFrequently: true });
  g.filter = `blur(${(0.3 + random() * random() * 1.6).toFixed(2)}px) saturate(${0.85 + random() * 0.3}) contrast(${0.9 + random() * 0.2})`;
  g.drawImage(source, 0, 0, SIZE, SIZE);
  g.filter = 'none';
  const paint = (fill, blend) => { g.globalCompositeOperation = blend; g.fillStyle = fill; g.fillRect(0, 0, SIZE, SIZE); g.globalCompositeOperation = 'source-over'; };
  const angle = random() * Math.PI * 2, shade = g.createLinearGradient(240 - Math.cos(angle) * 300, 240 - Math.sin(angle) * 300, 240 + Math.cos(angle) * 300, 240 + Math.sin(angle) * 300);
  shade.addColorStop(0, `rgba(0,0,0,${random() * 0.35})`);
  shade.addColorStop(0.6, 'rgba(0,0,0,0)');
  paint(shade, 'source-over');
  const vignette = g.createRadialGradient(240, 240, 150, 240, 240, 360);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.3)');
  paint(vignette, 'source-over');
  if (random() < 0.35) {
    const x = random() * SIZE, y = random() * SIZE * 0.6, glare = g.createRadialGradient(x, y, 0, x, y, 90 + random() * 120);
    glare.addColorStop(0, 'rgba(255,248,230,0.55)');
    glare.addColorStop(1, 'rgba(255,248,230,0)');
    paint(glare, 'screen');
  }
  const image = g.getImageData(0, 0, SIZE, SIZE), d = image.data, grain = 8 + random() * 14;
  for (let i = 0; i < d.length; i += 4) {
    const noise = (random() - 0.5) * grain;
    d[i] += noise; d[i + 1] += noise; d[i + 2] += noise;
  }
  g.putImageData(image, 0, 0);
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(URL.createObjectURL(blob)), 'image/jpeg', 0.82));
}

const done = new Map(), wanted = new Map();
let busy = false;

/** The photo's address if it is made already. */
export const readyPhoto = (key, n) => done.get(`${key}:${n}`);

/** Resolves to the address of photo n of the thing { item, condition }. Pictures are made one at a time, newest request first. */
export function takePhoto(key, subject, n) {
  const id = `${key}:${n}`;
  if (done.has(id)) return Promise.resolve(done.get(id));
  let job = wanted.get(id);
  if (!job) {
    job = { key, subject, n };
    job.promise = new Promise((resolve) => { job.resolve = resolve; });
  }
  wanted.delete(id);
  wanted.set(id, job); // to the back of the line, which is served first
  work();
  return job.promise;
}

async function work() {
  if (busy) return;
  busy = true;
  while (wanted.size) {
    const [id, job] = [...wanted].at(-1);
    try {
      studio ??= createStudio();
      const url = await shoot(await studio, job.key, job.subject, job.n);
      done.set(id, url);
      job.resolve(url);
    } catch (error) {
      console.warn('Listing photo failed', error);
      job.resolve(null); // the slot stays
    }
    wanted.delete(id);
    await new Promise((resolve) => setTimeout(resolve, 0)); // the game gets a frame in between
  }
  busy = false;
}
