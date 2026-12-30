// Pictures of a phone model for the reports: node src/models/phones/photo.mjs <out folder> <shots.json>
// shot: { name, id, size: [w, h], options, cam: [x, y, z], look: [x, y, z], fov, hide: [slots], only: [slots], apart: { slot: [dx, dy, dz, turn] }, scale }  (mm, degrees)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url)), [out, list] = process.argv.slice(2), shots = JSON.parse(await readFile(list, 'utf8'));
const server = createServer(async (q, s) => {
  const path = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (path === '/') return s.setHeader('content-type', 'text/html').end('<!doctype html><script type="importmap">{"imports":{"three":"/vendor/three/three.webgpu.js","three/webgpu":"/vendor/three/three.webgpu.js","three/tsl":"/vendor/three/three.tsl.js"}}</script><canvas></canvas>');
  try { s.setHeader('content-type', /js$/.test(path) ? 'text/javascript' : 'application/octet-stream').end(await readFile(join(root, normalize(path)))); } catch { s.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise((ok) => server.once('listening', ok));
const browser = await createRequire(import.meta.url)('playwright').chromium.launch({ args: ['--enable-unsafe-webgpu', '--use-webgpu-adapter=swiftshader', '--enable-features=Vulkan', '--use-vulkan=swiftshader', '--use-angle=swiftshader'] });
try {
  await mkdir(out, { recursive: true });
  const page = await browser.newPage(); page.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.text().slice(0, 300))); page.on('pageerror', (e) => console.log(String(e)));
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  for (const shot of shots) {
    const url = await page.evaluate(async (s) => {
      const THREE = await import('three'), { HDRLoader } = await import('/vendor/three/addons/HDRLoader.js'), { makeTexture, makeMaterial, makeGeometry } = await import('/src/render/three-scene.js'), { eulerToQuat, glassOrder, LOOK } = await import('/src/render/shared.js');
      const { buildMaterials } = await import('/src/materials/library.js'), { buildPhoneModel } = await import('/src/models/phones/phone-model.js'), { spec } = await import(`/src/models/phones/specs/${s.id}.js`);
      const S = (window.stage ??= await (async () => {
        const renderer = new THREE.WebGPURenderer({ canvas: document.querySelector('canvas'), antialias: true, samples: 4 }); await renderer.init(); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
        return { renderer, hdr: Object.assign(await new HDRLoader().loadAsync('/assets/hdri/studio_small_09_1k.hdr'), { mapping: THREE.EquirectangularReflectionMapping }), tex: new Map(), mats: {} };
      })());
      const { parts } = buildPhoneModel(spec, s.options), defs = buildMaterials(parts.map((p) => p.material)), slotOf = (p) => p.home.slot ?? (p.home.hole ? `hole ${p.home.hole}` : `cable ${p.home.joint}`), hit = (l, p) => l?.some((h) => slotOf(p) === h || (h.endsWith('*') && slotOf(p).startsWith(h.slice(0, -1))));
      const missing = [...new Set(parts.map((p) => p.material))].filter((m) => !defs[m]); if (missing.length) throw new Error(`no material: ${missing}`);
      const tex = (t, n) => (t ? S.tex.get(t) ?? S.tex.set(t, makeTexture(t, n)).get(t) : null), scene = new THREE.Scene(); scene.background = new THREE.Color(s.back ?? '#5a5c60'); scene.environment = S.hdr; scene.environmentIntensity = 0.75;
      const sun = new THREE.DirectionalLight(0xffffff, 2.4), look = new THREE.Vector3(...(s.look ?? [0, 0, 0])).multiplyScalar(0.001), cam = new THREE.Vector3(...s.cam).multiplyScalar(0.001), face = Math.sign(s.cam[2]) || 1; sun.position.copy(look).add(new THREE.Vector3(-0.16 * face, 0.22, 0.32 * face)); sun.target.position.copy(look); scene.add(sun, sun.target);
      sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); const R = (s.reach ?? 110) / 1000; Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 0.02, far: 1 }); sun.shadow.bias = -0.0002; sun.shadow.normalBias = 0.00005; sun.shadow.radius = 2;
      const order = glassOrder(parts, defs);
      for (const p of parts) {
        if (hit(s.hide, p) || (s.only && !hit(s.only, p))) continue;
        const def = defs[p.material], m = new THREE.Mesh(makeGeometry(p, def.uvScale), (S.mats[p.material + (p.tint ?? '')] ??= makeMaterial(def, p.material, tex, p.tint))); m.position.set(...p.position); m.quaternion.set(...eulerToQuat(p.rotation)); m.castShadow = m.receiveShadow = !def.transparent; m.renderOrder = order.get(p) ?? 0;
        const key = Object.keys(s.apart ?? {}).find((k) => hit([k], p)); let o = m;
        if (key) { const [x, y, z = 0, turn = 0, cx = 0] = s.apart[key], g = new THREE.Group(), h = new THREE.Group(); g.position.set((x + cx) / 1000, y / 1000, z / 1000); g.rotation.y = turn * Math.PI / 180; h.position.x = -cx / 1000; h.add(m); g.add(h); o = g; }
        scene.add(o);
      }
      const [w, h] = s.size ?? [900, 1200], k = s.scale ?? 2, camera = new THREE.PerspectiveCamera(s.fov ?? 24, w / h, 0.08, 1.5); camera.position.copy(cam); camera.lookAt(look);
      S.renderer.setPixelRatio(1); S.renderer.setSize(w * k, h * k, false); await S.renderer.compileAsync(scene, camera); S.renderer.render(scene, camera); const data = S.renderer.domElement.toDataURL('image/png');
      scene.traverse((o) => o.geometry?.dispose()); return data;
    }, shot);
    await writeFile(join(out, `${shot.name}.png`), Buffer.from(url.split(',')[1], 'base64')); console.log(`${shot.name}.png`);
  }
} finally { await browser.close(); server.close(); }
