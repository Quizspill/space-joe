import * as THREE from 'three';
import { fog, positionView, uniform } from 'three/tsl';
import { HDRLoader } from '../../vendor/three/addons/HDRLoader.js';
import { OrbitControls } from '../../vendor/three/addons/OrbitControls.js';
import { LOOK, layOut, cameraAt, matGeometry, eulerToQuat, repeatUvs, glassOrder } from './shared.js';

/** normal: keeps only x and y in memory (half the size); three.js works z out again, because a normal is always 1 long. */
export function makeTexture(tex, normal) {
  const data = normal ? new Uint8Array(tex.width * tex.height * 2).map((_, i) => tex.data[(i >> 1) * 4 + (i & 1)]) : tex.data;
  const t = new THREE.DataTexture(data, tex.width, tex.height, normal ? THREE.RGFormat : THREE.RGBAFormat);
  t.colorSpace = tex.colorSpace === 'srgb' ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = tex.wrap === 'clamp' ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = LOOK.anisotropy;
  t.flipY = false;
  t.needsUpdate = true;
  return t;
}

/** tint: '#rrggbb', multiplies the base colour (src/CONTRACT.md). */
export function makeMaterial(def, name, map, tint) {
  const orm = map(def.ormMap);
  const m = new THREE.MeshPhysicalMaterial({
    name,
    color: new THREE.Color(...def.baseColor.slice(0, 3)),
    map: map(def.baseColorMap),
    metalness: def.metallic,
    roughness: def.roughness,
    aoMap: orm, roughnessMap: orm, metalnessMap: orm,
    normalMap: map(def.normalMap, true),
    normalScale: new THREE.Vector2(def.normalScale ?? 1, def.normalScale ?? 1),
    emissive: new THREE.Color(...(def.emissive ?? (def.emissiveMap ? [1, 1, 1] : [0, 0, 0]))),
    emissiveMap: map(def.emissiveMap),
    emissiveIntensity: def.emissiveIntensity ?? 1,
    clearcoat: def.clearcoat ?? 0,
    clearcoatRoughness: def.clearcoatRoughness ?? 0,
    ior: def.ior ?? 1.5,
    side: def.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
  });
  if (def.transparent) {
    m.transparent = true;
    m.depthWrite = false;
    m.opacity = def.baseColor[3] * (def.opacity ?? 1);
  }
  if (def.alphaTest) m.alphaTest = def.alphaTest; // cut-outs (leaves): the map's alpha says where the surface is
  if (tint) m.color.multiply(new THREE.Color(tint));
  return m;
}

export function makeGeometry(part, uvScale) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(part.positions, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(part.normals, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(repeatUvs(part.uvs, uvScale), 2));
  g.setIndex(new THREE.BufferAttribute(part.indices, 1));
  return g;
}

export async function createScene(canvas, { model, materials, hdrUrl, copies = 1, renderScale = 1, msaa = 0 }) {
  const layout = layOut(model, copies);
  const renderer = new THREE.WebGPURenderer({ canvas, antialias: msaa === 4, samples: msaa });
  await renderer.init();
  if (!renderer.backend.isWebGPUBackend) {
    renderer.dispose();
    throw new Error('three.js did not get a WebGPU device');
  }
  renderer.frameAutoUpdate = false; // render() starts each frame itself, or shadows and counters go stale
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = LOOK.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const grey = new THREE.Color().setRGB(LOOK.background, LOOK.background, LOOK.background);
  scene.background = grey;
  // THREE.Fog fades by depth and in a straight line. This copies Babylon: by distance, with its gamma-shaped fade.
  const clear = positionView.length().sub(layout.fogFar).div(layout.fogNear - layout.fogFar).saturate();
  scene.fogNode = fog(uniform(grey), clear.pow(2.2).oneMinus());
  const hdr = await new HDRLoader().loadAsync(hdrUrl);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = hdr;
  scene.environmentIntensity = LOOK.envIntensity;

  const key = new THREE.DirectionalLight(0xffffff, LOOK.keyIntensity);
  key.position.set(...LOOK.toLight).setLength(layout.shadowExtent * 2);
  key.castShadow = true;
  key.shadow.mapSize.set(LOOK.shadowMapSize, LOOK.shadowMapSize);
  key.shadow.radius = 3;
  key.shadow.bias = -0.002;
  const e = layout.shadowExtent;
  Object.assign(key.shadow.camera, { left: -e, right: e, top: e, bottom: -e, near: e * 0.5, far: e * 3.5 });
  scene.add(key);

  const library = {}, textures = new Map();
  const textureFor = (tex, normal) => {
    if (!tex) return null;
    if (!textures.has(tex)) textures.set(tex, makeTexture(tex, normal));
    return textures.get(tex);
  };
  const materialFor = (id, tint = '') => {
    if (!materials[id]) throw new Error(`No material "${id}" in the material library`);
    return (library[id + tint] ??= makeMaterial(materials[id], id, textureFor, tint));
  };

  const mat = new THREE.Mesh(makeGeometry(matGeometry(layout.matSize), materials.antistatic_mat?.uvScale), materialFor('antistatic_mat'));
  mat.receiveShadow = true;
  scene.add(mat);

  const phone = new THREE.Group();
  const order = glassOrder(model.parts, materials);
  for (const part of model.parts) {
    const mesh = new THREE.Mesh(makeGeometry(part, materials[part.material]?.uvScale), materialFor(part.material, part.tint));
    mesh.name = part.name;
    mesh.position.set(...part.position);
    mesh.quaternion.set(...eulerToQuat(part.rotation));
    mesh.castShadow = mesh.receiveShadow = !materials[part.material].transparent;
    mesh.renderOrder = order.get(part) ?? 0;
    phone.add(mesh);
  }
  for (const place of layout.places) {
    const copy = phone.clone(); // shares geometry and materials
    copy.position.set(...place.position);
    copy.quaternion.set(...place.quat);
    scene.add(copy);
  }

  const camera = new THREE.PerspectiveCamera(LOOK.fovDeg, 1, layout.near, layout.far);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(...layout.target);
  controls.minDistance = layout.distance * 0.2;
  controls.maxDistance = layout.distance * 1.5;
  controls.maxPolarAngle = Math.PI / 2 - 0.05;
  controls.enabled = false;

  // scale is optional and stays in force; anything else, such as a resize event, is ignored
  function resize(scale) {
    if (typeof scale === 'number' && scale >= 0.25 && scale <= 2) renderScale = scale;
    renderer.setPixelRatio(devicePixelRatio * renderScale);
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
  }
  function render(timeSeconds) {
    if (controls.enabled) {
      controls.update();
    } else {
      camera.position.set(...cameraAt(timeSeconds, layout));
      camera.lookAt(controls.target);
    }
    renderer.updateFrame();
    renderer.render(scene, camera);
  }
  resize();
  await renderer.compileAsync(scene, camera);
  render(0);
  await renderer.backend.device.queue.onSubmittedWorkDone(); // so uploads and set-up never count as frame time

  return {
    library: 'three',
    lost: renderer.backend.device.lost, // resolves if the graphics device goes away; drawing then silently stops
    render,
    resize,
    stats: () => ({ drawCalls: renderer.info.render.drawCalls, triangles: renderer.info.render.triangles }),
    setOrbit(enabled) { controls.enabled = enabled; },
    dispose() {
      controls.dispose();
      scene.traverse((o) => o.geometry?.dispose());
      for (const thing of [...Object.values(library), ...textures.values()]) thing.dispose();
      key.dispose();
      hdr.dispose();
      renderer.dispose();
    },
  };
}
