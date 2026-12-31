// Listing photos: the item's real 3D model, rendered in somebody's home and then roughed up like a phone snapshot.
// Every picture is worked out from the listing (same listing, same pictures) and kept in memory once made.
import * as THREE from 'three';
import { HDRLoader } from '../../../vendor/three/addons/HDRLoader.js';
import { createKit, fixedParts, gameRenderer } from '../../world/house-view.js';
import { createHands } from '../../world/hands.js';
import { speakerModels } from '../../world/speaker-models.js';
import { buildMaterials } from '../../materials/library.js';
import { loadHands } from '../../models/characters/index.js';
import { buildLamp } from '../../models/tools/desk-lamp.js';
import { buildMultimeter } from '../../models/tools/multimeter.js';
import { buildDriver } from '../../models/tools/screwdriver.js';
import { buildCharger } from '../../models/tools/charger.js';
import { rng } from '../../materials/tex.js';
import { SETTINGS, buildSetting } from './photo-sets.js';

const SIZE = 512, VERSION = 'v4'; // change VERSION when the pictures would come out differently
const PROPS = { deskLamp: buildLamp, multimeter: () => buildMultimeter('off'), screwdriverSet: () => buildDriver(), charger: buildCharger };

const hash = (text) => [...String(text)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
export const photoCount = (key) => 2 + (hash(key) % 4);

let studio; // one renderer for all photos, made at the first photo

async function createStudio() {
  const renderer = await gameRenderer.promise; // its textures are only there
  const target = new THREE.CanvasTarget(document.createElement('canvas'));
  target.setPixelRatio(2); // drawn twice as big and shrunk in develop(): smooth edges
  target.setSize(SIZE, SIZE, false);
  const hdr = await new HDRLoader().loadAsync(new URL('../../../assets/hdri/studio_small_09_1k.hdr', import.meta.url).href);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const scene = new THREE.Scene();
  scene.environment = hdr;
  scene.environmentIntensity = 0.55; // low enough that the lamp throws a real shadow
  scene.background = new THREE.Color('#2b2824');
  const key = new THREE.SpotLight('#ffffff', 1, 0, 0.85, 1), fill = new THREE.PointLight('#ffffff', 0.25), rim = new THREE.PointLight('#ffffff', 0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.002;
  key.shadow.radius = 5;
  Object.assign(key.shadow.camera, { near: 0.1, far: 5 });
  scene.add(key, key.target, fill, rim);
  const materials = new Proxy({}, { get: (_, id) => buildMaterials([id])[id] });
  const kit = createKit(materials), lamps = [key, fill, rim];
  return { renderer, target, scene, kit, lamps, key, camera: new THREE.PerspectiveCamera(48, 1, 0.01, 20), models: new Map(), fill, rim, sets: new Map(), items: new Map(), hands: createHands(await loadHands(), kit, lamps) };
}

/** What the listing's condition looks like on the outside. */
function wearOf(condition, faults, random) {
  const level = ['New', 'Used, like new', 'Used, good', 'Used, fair', 'For parts or not working'].indexOf(condition);
  const possible = faults.filter((f) => ['cracked_shell', 'port_dirt', 'corrosion', 'worn_buttons', 'torn_rubber', 'botched', 'swollen_battery'].includes(f));
  const chosen = possible.filter(() => random() < (level === 4 ? 0.45 : level === 3 ? 0.2 : 0));
  return { faults: chosen.sort(), scratches: [0, 2, 10, 30, 50][level] ?? 8, dust: [0, 5, 25, 80, 140][level] ?? 25 };
}

const sliver = new THREE.PlaneGeometry(1, 1), markMaterials = {};
const markMaterial = (color, opacity) => (markMaterials[color] ??= new THREE.MeshStandardMaterial({ color, roughness: 0.7, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide }));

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
    const mesh = new THREE.InstancedMesh(sliver, markMaterial(colour, opacity), count);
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
  const built = model.build({ faults: wear.faults, colour: item.colour });
  return { group: fixedParts(item.kind === 'part' ? built.filter((p) => model.belongs(p)?.slot === item.slot) : built, s.kit, s.lamps), wear };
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

/** The item with its wear, its middle at zero. Kept for the listing's other photos, so it is only built once. */
async function wornItem(s, key, item, condition) {
  const id = `${key}:${item.sheet ?? item.key}:${item.slot}:${item.colour}:${condition}`;
  if (!s.items.has(id)) {
    const { group, wear } = await itemModel(s, item, condition, rng(hash(`${key}:wear`)));
    const layer = marks(group, rng(hash(`${key}:marks`)), wear), box = new THREE.Box3().setFromObject(group), mid = box.getCenter(new THREE.Vector3());
    group.position.sub(mid);
    layer.position.sub(mid);
    if (s.items.size > 20) s.items.clear();
    s.items.set(id, { thing: new THREE.Group().add(group, layer), size: box.getSize(new THREE.Vector3()) });
  }
  return s.items.get(id);
}

/** A room corner to photograph in, built once. `spot` is where the item goes, on top of whatever is there. */
function setting(s, name) {
  if (!s.sets.has(name)) {
    const look = SETTINGS[name], group = buildSetting(name, s.kit, s.lamps);
    group.updateMatrixWorld(true);
    const [x, z] = look.spot, down = new THREE.Raycaster(new THREE.Vector3(x, 1.4, z), new THREE.Vector3(0, -1, 0));
    const hit = down.intersectObject(group)[0];
    s.sets.set(name, { group, spot: new THREE.Vector3(x, hit?.point.y ?? 0, z), light: look.light, exposure: look.exposure ?? 1 });
  }
  return s.sets.get(name);
}

/** How much of the frame the item's box takes up: 1 = edge to edge. */
function framed(camera, box) {
  camera.updateMatrixWorld();
  const lo = new THREE.Vector2(9, 9), hi = new THREE.Vector2(-9, -9), corner = new THREE.Vector3();
  for (let i = 0; i < 8; i++) {
    corner.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).project(camera);
    lo.min(corner);
    hi.max(corner);
  }
  return Math.max(hi.x - lo.x, hi.y - lo.y) / 2;
}

/** The raw 3D picture number n of this listing. */
async function shoot(s, key, { item, condition }, n) {
  const random = rng(hash(`${key}:${n}`)), home = rng(hash(key));
  // one seller's photos are taken in one or two places
  const small = item.kind !== 'thing' || item.key === 'charger';
  const places = Object.keys(SETTINGS).filter((x) => (small || x !== 'hand') && (item.key !== 'deskLamp' || ['coffee', 'table', 'carpet', 'bench'].includes(x)));
  const first = Math.floor(home() * places.length), name = places[(first + (n >= 2 && home() < 0.6 ? 1 : 0)) % places.length];
  const set = setting(s, name), { thing, size } = await wornItem(s, key, item, condition);
  const inHand = name === 'hand', lying = item.kind === 'part' || (item.kind === 'phone' && n === 2) ? true : item.kind === 'speaker' ? n === 3 && random() < 0.5 : item.key === 'multimeter' || item.key === 'screwdriverSet';
  const long = item.key === 'deskLamp' || item.key === 'screwdriverSet'; // shown side-on, long way across the picture
  thing.rotation.set(lying ? -Math.PI / 2 : 0, 0, 0, 'YXZ'); // tipped over first, then turned on the spot
  thing.rotation.y = (long && !lying && size.z > size.x ? Math.PI / 2 : 0) + (long && lying ? Math.PI / 2 : 0) + (random() - 0.5) * 0.3 + (item.kind === 'phone' && n === 1 ? Math.PI - 0.5 : [0, 0.6, -0.8, Math.PI, 1.5][n % 5]); // 0 = the front
  thing.position.set(0, 0, 0);
  thing.updateMatrixWorld(true);
  const at = set.spot.clone().add(new THREE.Vector3((random() - 0.5) * 0.03, inHand ? 0.16 : 0, (random() - 0.5) * 0.03));
  thing.position.set(at.x, at.y - new THREE.Box3().setFromObject(thing).min.y, at.z);
  thing.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(thing), aim = box.getCenter(new THREE.Vector3());

  const stage = new THREE.Group().add(set.group, thing);
  if (inHand) {
    holdOnPalm(s.hands, at);
    stage.add(s.hands.group);
  }
  s.scene.add(stage);
  // a phone held by someone standing or sitting: 30 to 50 degrees down, nearly straight on for the first picture
  const up = 0.55 + random() * 0.3, side = (random() - 0.5) * (n ? 0.9 : 0.35);
  const towards = new THREE.Vector3(Math.sin(side) * Math.cos(up), Math.sin(up), Math.cos(side) * Math.cos(up));
  const fill = 0.48 + random() * 0.18;
  let away = 0.6;
  for (let i = 0; i < 4; i++) {
    s.camera.position.copy(aim).addScaledVector(towards, away);
    s.camera.lookAt(aim);
    away = Math.max(0.12, away * (framed(s.camera, box) / fill));
  }
  s.camera.rotateZ((random() - 0.5) * 0.1); // nobody holds a phone level
  s.camera.rotateX((random() - 0.5) * 0.06); // or quite centres the thing
  s.camera.rotateY((random() - 0.5) * 0.08);
  s.key.color.set(set.light);
  s.key.position.set((random() < 0.5 ? -1 : 1) * (0.35 + random() * 0.5), 0.75 + random() * 0.45, 0.25 + random() * 0.5).add(aim);
  s.key.target.position.copy(aim);
  s.key.target.updateMatrixWorld(true);
  s.key.intensity = 1.8 + random() * 1.4;
  s.fill.position.set(-s.key.position.x, aim.y + 0.5, aim.z + 0.6);
  s.fill.color.set(set.light);
  // black things get more exposure and a light from behind, so their edges read
  const dark = item.kind !== 'thing' && ['coal', 'black', 'midnight'].includes(item.colour ?? 'coal');
  s.rim.position.set(aim.x - towards.x * 0.4, aim.y + 0.35, aim.z - towards.z * 0.4);
  s.rim.intensity = dark ? 0.5 : 0;
  const was = s.renderer.getCanvasTarget(), exposure = s.renderer.toneMappingExposure;
  s.renderer.setCanvasTarget(s.target);
  s.renderer.toneMappingExposure = (0.85 + random() * 0.3) * set.exposure * (dark ? 1.25 : 1);
  s.renderer.updateFrame();
  s.renderer.render(s.scene, s.camera);
  const picture = develop(s.target.domElement, random); // in the same task: a WebGPU canvas is wiped afterwards
  s.renderer.setCanvasTarget(was);
  s.renderer.toneMappingExposure = exposure;
  stage.clear(); // the setting, item and hands are kept for the next picture
  s.scene.remove(stage);
  return picture;
}

/** Makes a clean render look like a phone snapshot: a bit soft, uneven, grainy, sometimes with glare. */
function develop(source, random) {
  const canvas = Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE }), g = canvas.getContext('2d', { willReadFrequently: true });
  g.filter = `blur(${(0.2 + random() * random() * 0.7).toFixed(2)}px) saturate(${0.85 + random() * 0.3}) contrast(${0.9 + random() * 0.2})`;
  g.drawImage(source, 0, 0, SIZE, SIZE);
  g.filter = 'none';
  const paint = (fill, blend) => { g.globalCompositeOperation = blend; g.fillStyle = fill; g.fillRect(0, 0, SIZE, SIZE); g.globalCompositeOperation = 'source-over'; };
  const angle = random() * Math.PI * 2, shade = g.createLinearGradient(256 - Math.cos(angle) * 320, 256 - Math.sin(angle) * 320, 256 + Math.cos(angle) * 320, 256 + Math.sin(angle) * 320);
  shade.addColorStop(0, `rgba(0,0,0,${random() * 0.22})`);
  shade.addColorStop(0.6, 'rgba(0,0,0,0)');
  paint(shade, 'source-over');
  const vignette = g.createRadialGradient(256, 256, 170, 256, 256, 390);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.3)');
  paint(vignette, 'source-over');
  if (random() < 0.25) {
    const x = random() * SIZE, y = random() * SIZE * 0.6, glare = g.createRadialGradient(x, y, 0, x, y, 90 + random() * 120);
    glare.addColorStop(0, 'rgba(255,248,230,0.35)');
    glare.addColorStop(1, 'rgba(255,248,230,0)');
    paint(glare, 'screen');
  }
  const image = g.getImageData(0, 0, SIZE, SIZE), d = image.data, grain = 3 + random() * 5;
  for (let i = 0; i < d.length; i += 4) {
    const noise = (random() - 0.5) * grain;
    d[i] += noise; d[i + 1] += noise; d[i + 2] += noise;
  }
  g.putImageData(image, 0, 0);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
}

// Finished pictures are saved in the browser, so a listing is only ever photographed once. Without storage they live until the page closes.
const request = (r) => new Promise((resolve, reject) => { r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); });
let database;
async function store(mode) {
  database ??= new Promise((resolve, reject) => {
    const open = indexedDB.open('space-joe-photos', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('photos');
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });
  return (await database).transaction('photos', mode).objectStore('photos');
}
const kept = async (id) => request((await store('readonly')).get(id)).catch(() => null);
async function keep(id, blob) {
  try {
    const photos = await store('readwrite');
    // shortcut: old listings are never removed one by one; past 600 pictures (about 30 MB) the lot is cleared
    if (await request(photos.count()) > 600) await request((await store('readwrite')).clear());
    await request((await store('readwrite')).put(blob, id));
  } catch (error) {
    console.warn('Listing photo not saved', error);
  }
}

const done = new Map(), wanted = new Map(), asked = new Map();
let busy = false;
const idOf = (key, { item, condition }, n) => [VERSION, key, item.sheet ?? item.key, item.slot ?? '', item.colour ?? '', condition, n].join(':');

/** The photo's address if it is at hand already. */
export const readyPhoto = (key, subject, n) => done.get(idOf(key, subject, n));

/** Resolves to the address of photo n of the thing { item, condition }: saved before, or made now (one at a time, newest first). */
export function takePhoto(key, subject, n) {
  const id = idOf(key, subject, n);
  if (done.has(id)) return Promise.resolve(done.get(id));
  if (!asked.has(id)) asked.set(id, kept(id).then((blob) => (blob ? remember(id, blob) : queue(id, key, subject, n))));
  else if (wanted.has(id)) { const job = wanted.get(id); wanted.delete(id); wanted.set(id, job); work(); } // asked again: to the front
  return asked.get(id);
}

function remember(id, blob) {
  done.set(id, URL.createObjectURL(blob));
  return done.get(id);
}

function queue(id, key, subject, n) {
  return new Promise((resolve) => {
    wanted.set(id, { key, subject, n, resolve });
    work();
  });
}

async function work() {
  if (busy) return;
  busy = true;
  // only with the phone out: behind it the game stands still, and in play each picture would be a stutter
  while (wanted.size && document.querySelector('.phone-screen')) {
    const [id, job] = [...wanted].at(-1);
    try {
      studio ??= createStudio();
      const blob = await shoot(await studio, job.key, job.subject, job.n);
      keep(id, blob);
      job.resolve(remember(id, blob));
    } catch (error) {
      console.warn('Listing photo failed', error);
      asked.delete(id);
      job.resolve(null); // the placeholder stays
    }
    wanted.delete(id);
    await new Promise((resolve) => setTimeout(resolve, 0)); // the game gets a frame in between
  }
  busy = false;
}
