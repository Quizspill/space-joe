import { LOOK, layOut, cameraAt, matGeometry, eulerToQuat, repeatUvs, glassOrder } from './shared.js';

const VENDOR = new URL('../../vendor/babylon/', import.meta.url).href;

function loadBabylon() {
  if (globalThis.BABYLON) return;
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${VENDOR}babylon.js`;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Could not load babylon.js'));
    document.head.append(script);
  });
}

function makeTexture(tex, scene) {
  const B = BABYLON;
  const t = new B.RawTexture(tex.data, tex.width, tex.height, B.Constants.TEXTUREFORMAT_RGBA, scene,
    true, false, B.Texture.TRILINEAR_SAMPLINGMODE, B.Constants.TEXTURETYPE_UNSIGNED_BYTE, undefined, tex.colorSpace === 'srgb');
  t.gammaSpace = false; // sRGB maps are decoded by the GPU (last argument above)
  t.wrapU = t.wrapV = tex.wrap === 'clamp' ? B.Texture.CLAMP_ADDRESSMODE : B.Texture.WRAP_ADDRESSMODE;
  t.anisotropicFilteringLevel = LOOK.anisotropy;
  return t;
}

function makeMaterial(def, name, map, scene) {
  const B = BABYLON;
  const m = new B.PBRMaterial(name, scene);
  m.albedoColor = new B.Color3(...def.baseColor);
  m.albedoTexture = map(def.baseColorMap);
  m.metallic = def.metallic;
  m.roughness = def.roughness;
  m.metallicTexture = map(def.ormMap);
  m.useAmbientOcclusionFromMetallicTextureRed = true;
  m.useRoughnessFromMetallicTextureAlpha = false;
  m.useRoughnessFromMetallicTextureGreen = true;
  m.useMetallnessFromMetallicTextureBlue = true;
  m.bumpTexture = map(def.normalMap, def.normalScale ?? 1);
  m.emissiveColor = new B.Color3(...(def.emissive ?? (def.emissiveMap ? [1, 1, 1] : [0, 0, 0])));
  m.emissiveTexture = map(def.emissiveMap);
  m.emissiveIntensity = def.emissiveIntensity ?? 1;
  m.clearCoat.isEnabled = def.clearcoat > 0;
  m.clearCoat.intensity = def.clearcoat ?? 0;
  m.clearCoat.roughness = def.clearcoatRoughness ?? 0;
  m.indexOfRefraction = def.ior ?? 1.5;
  m.enableSpecularAntiAliasing = true; // three.js always does this
  m.forceIrradianceInFragment = true; // default is per vertex, which ignores normal maps
  m.sideOrientation = B.Material.CounterClockWiseSideOrientation; // the contract's front faces
  m.backFaceCulling = !def.doubleSided;
  m.twoSidedLighting = !!def.doubleSided;
  if (def.transparent) {
    m.transparencyMode = B.PBRMaterial.PBRMATERIAL_ALPHABLEND;
    m.alpha = def.baseColor[3] * (def.opacity ?? 1);
    m.useRadianceOverAlpha = m.useSpecularOverAlpha = false; // plain fading, like three.js
  }
  return m;
}

function makeMesh(part, name, uvScale, material, scene) {
  const mesh = new BABYLON.Mesh(name, scene);
  const data = new BABYLON.VertexData();
  Object.assign(data, { positions: part.positions, normals: part.normals, uvs: repeatUvs(part.uvs, uvScale), indices: part.indices });
  data.applyToMesh(mesh);
  mesh.material = material;
  return mesh;
}

export async function createScene(canvas, { model, materials, hdrUrl, copies = 1, renderScale = 1, msaa = 0 }) {
  const layout = layOut(model, copies);
  await loadBabylon();
  const B = BABYLON;
  const engine = new B.WebGPUEngine(canvas, { antialias: msaa === 4, useExactSrgbConversions: true });
  await engine.initAsync(
    { jsPath: `${VENDOR}glslang/glslang.js`, wasmPath: `${VENDOR}glslang/glslang.wasm` },
    { jsPath: `${VENDOR}twgsl/twgsl.js`, wasmPath: `${VENDOR}twgsl/twgsl.wasm` },
  );

  const scene = new B.Scene(engine);
  scene.useRightHandedSystem = true;
  const exposure = LOOK.exposure / 0.6;
  scene.imageProcessingConfiguration.toneMappingEnabled = true;
  scene.imageProcessingConfiguration.toneMappingType = B.ImageProcessingConfiguration.TONEMAPPING_ACES;
  scene.imageProcessingConfiguration.exposure = exposure;
  // Babylon does not tone map the clear colour, so do it here (ACES curve for a neutral grey).
  const x = LOOK.background * exposure;
  const mapped = (x * (x + 0.0245786) - 0.000090537) / (x * (0.983729 * x + 0.432951) + 0.238081);
  scene.clearColor = new B.Color4(mapped, mapped, mapped, 1).toGammaSpace(true);
  scene.fogMode = B.Scene.FOGMODE_LINEAR;
  scene.fogColor = new B.Color3(LOOK.background, LOOK.background, LOOK.background).toGammaSpace(true);
  scene.fogStart = layout.fogNear;
  scene.fogEnd = layout.fogFar;
  await new Promise((resolve, reject) => {
    scene.environmentTexture = new B.HDRCubeTexture(hdrUrl, scene, 256, false, true, false, true, resolve,
      (message) => reject(new Error(message ?? `Could not load ${hdrUrl}`)));
  });
  scene.environmentTexture.rotationY = Math.PI / 2; // lines the studio up with three.js
  scene.environmentIntensity = LOOK.envIntensity;

  const e = layout.shadowExtent;
  const toLight = new B.Vector3(...LOOK.toLight).normalize();
  const key = new B.DirectionalLight('key', toLight.negate(), scene);
  key.position = toLight.scale(e * 2);
  key.intensity = LOOK.keyIntensity;
  key.shadowFrustumSize = e * 2;
  key.shadowMinZ = e * 0.5;
  key.shadowMaxZ = e * 3.5;
  const shadows = new B.ShadowGenerator(LOOK.shadowMapSize, key);
  shadows.usePercentageCloserFiltering = true;
  shadows.filteringQuality = B.ShadowGenerator.QUALITY_HIGH;
  shadows.bias = 0.004; // its wider filter needs more than three.js or flat parts get stripes

  const library = {}, textures = new Map();
  const textureFor = (tex, strength) => {
    if (!tex) return null;
    if (!textures.has(tex)) textures.set(tex, makeTexture(tex, scene));
    const shared = textures.get(tex);
    if (strength === undefined) return shared;
    // Babylon keeps normal strength on the texture, so give each material its own handle to the same GPU texture.
    const handle = new B.BaseTexture(scene, shared.getInternalTexture());
    handle.getInternalTexture().incrementReferences();
    handle.wrapU = shared.wrapU;
    handle.wrapV = shared.wrapV;
    handle.anisotropicFilteringLevel = shared.anisotropicFilteringLevel;
    handle.level = strength;
    return handle;
  };
  const materialFor = (id) => {
    if (!materials[id]) throw new Error(`No material "${id}" in the material library`);
    return (library[id] ??= makeMaterial(materials[id], id, textureFor, scene));
  };

  const mat = makeMesh(matGeometry(layout.matSize), 'mat', materials.antistatic_mat?.uvScale, materialFor('antistatic_mat'), scene);
  mat.receiveShadows = true;

  const order = glassOrder(model.parts, materials);
  const phone = model.parts.map((part) => {
    const mesh = makeMesh(part, part.name, materials[part.material]?.uvScale, materialFor(part.material), scene);
    mesh.position.set(...part.position);
    mesh.rotationQuaternion = new B.Quaternion(...eulerToQuat(part.rotation));
    return mesh;
  });
  layout.places.forEach((place, i) => {
    const copy = new B.TransformNode(`phone_${i}`, scene);
    copy.position.set(...place.position);
    copy.rotationQuaternion = new B.Quaternion(...place.quat);
    phone.forEach((source, p) => {
      const mesh = i === 0 ? source : source.clone(source.name); // shares geometry and material
      mesh.parent = copy;
      if (order.has(model.parts[p])) mesh.alphaIndex = order.get(model.parts[p]);
      if (materials[model.parts[p].material].transparent) return;
      mesh.receiveShadows = true;
      shadows.addShadowCaster(mesh);
    });
  });

  const target = new B.Vector3(...layout.target);
  const camera = new B.ArcRotateCamera('camera', 0, 1, layout.distance, target, scene);
  camera.fov = LOOK.fovDeg * (Math.PI / 180);
  camera.minZ = layout.near;
  camera.maxZ = layout.far;
  camera.lowerRadiusLimit = layout.distance * 0.2;
  camera.upperRadiusLimit = layout.distance * 1.5;
  camera.upperBetaLimit = Math.PI / 2 - 0.05;
  camera.wheelDeltaPercentage = 0.01;
  camera.panningSensibility = 5000;
  let orbit = false;
  const position = new B.Vector3();

  function resize() {
    engine.setHardwareScalingLevel(1 / (devicePixelRatio * renderScale));
    engine.resize();
  }
  function render(timeSeconds) {
    if (!orbit) camera.setPosition(position.set(...cameraAt(timeSeconds, layout)));
    engine.beginFrame();
    scene.render();
    engine.endFrame();
  }
  const counters = new B.SceneInstrumentation(scene);
  resize();
  camera.setPosition(position.set(...cameraAt(0, layout)));
  await scene.whenReadyAsync();
  render(0);
  await engine._device.queue.onSubmittedWorkDone(); // so uploads and set-up never count as frame time

  return {
    library: 'babylon',
    render,
    resize,
    stats: () => ({ drawCalls: counters.drawCallsCounter.current, triangles: scene.getActiveIndices() / 3 }),
    setOrbit(enabled) {
      orbit = enabled;
      if (enabled) camera.attachControl(canvas, true);
      else camera.detachControl();
    },
    dispose() {
      counters.dispose();
      scene.dispose();
      engine.dispose();
    },
  };
}
