# Stage 1 code contract (written by the lead, Dec 29, 2026)

> Update after Stage 1: three.js won on Nate's Dell. Babylon.js and `babylon-scene.js` were removed; the speed check now lives at `bench/index.html` (three.js only). Babylon mentions below are kept as the record of the Stage 1 comparison.

Every Stage 1 agent codes to this file. If you need to change it, write a note to the lead; do not change it yourself.

Plain JavaScript ES modules. No build step. GitHub Pages serves the repo root as-is, so every import path is relative (`./`, `../`) and every file must work from `https://<user>.github.io/space-joe/`.

## Coordinates and units (everyone)
- Metres. Right-handed. +Y is up. Front faces wind counter-clockwise (glTF convention). Normals point outward.
- The phone model is centred on the origin, lying flat on its back is NOT required: the model is built standing in its natural pose (long axis = +Y, screen faces +Z, back faces -Z). The scene code positions it.

## Model format (made by the modeller: `src/models/phone.js`)
```js
export function buildPhone(): {
  name: string,               // display name, invented brand only
  parts: Part[],
}
Part = {
  name: string,               // unique, snake_case, e.g. 'frame', 'screw_bottom_left'
  material: string,           // a material id from the list below
  tint?: '#rrggbb',           // optional colour multiplier on the material's base colour (Stage 3: device colour variants share one texture set)
  positions: Float32Array,    // xyz per vertex, metres, in the part's local space
  normals:   Float32Array,    // xyz per vertex, unit length
  uvs:       Float32Array,    // uv per vertex (see texture rule below)
  indices:   Uint32Array,     // triangles, CCW front faces
  position: [x, y, z],        // part's place in model space (metres)
  rotation: [x, y, z],        // Euler radians, applied in X then Y then Z order
}
```
Every separately removable real part is its own Part (screws, buttons, SIM tray, camera lenses, etc.).

## Material format (made by the PBR agent: `src/materials/library.js`)
```js
export function buildMaterials(): Record<string, MaterialDef>
MaterialDef = {
  baseColor: [r, g, b, a],        // LINEAR factor, multiplies the map
  baseColorMap?: Tex,             // sRGB
  metallic: number, roughness: number,   // factors, multiply the ORM map
  ormMap?: Tex,                   // linear: R = ambient occlusion, G = roughness, B = metalness (glTF packing)
  normalMap?: Tex, normalScale?: number, // linear, tangent space, OpenGL convention (+Y = green up)
  emissive?: [r, g, b], emissiveMap?: Tex, emissiveIntensity?: number, // emissive map is sRGB
  clearcoat?: number, clearcoatRoughness?: number,
  transparent?: boolean, opacity?: number, ior?: number,
  alphaTest?: number,             // cut-out edges (leaves, mesh): pixels with base alpha below this are not drawn; base map alpha is used (Stage 3)
  uvScale?: [su, sv],             // texture repeat; default [1, 1]
  doubleSided?: boolean,
}
Tex = { width, height, data: Uint8Array /* RGBA8 */, colorSpace: 'srgb' | 'linear', wrap: 'repeat' | 'clamp' }
```
**Texture rule:** row 0 of `data` is v = 0. A renderer must upload the bytes WITHOUT flipping, so that uv (u, v) samples `data[row = floor(v*h)][col = floor(u*w)]`. Renderers generate mipmaps.
`buildMaterials()` may be slow the first time (procedural textures); it must not exceed about 2 seconds on a laptop CPU. It may be `async`.

### Material ids (agreed list; modeller and PBR agent may ADD ids together, never rename)
| id | what it is |
|---|---|
| `alu_frame` | anodised, bead-blasted aluminium side frame |
| `glass_back` | frosted matte back glass, tinted; carries the brand logo (back UVs: u = 0..1 left to right seen from behind, v = 0..1 bottom to top, covering the whole back panel) |
| `cover_glass` | front cover glass over the display (thin, glossy, transparent) |
| `display_panel` | the display under the cover glass; emissive lock screen (UVs 0..1 over the active area, v = 0 at the bottom) |
| `display_border` | black ink border band around the active area under the glass |
| `camera_plateau_glass` | the raised glass/metal camera plateau top |
| `lens_ring` | polished steel ring around each camera lens |
| `lens_glass` | camera lens cover glass (dark, coated, slightly blue-purple reflection) |
| `flash_lens` | LED flash diffuser (milky, faceted look) |
| `steel_polished` | polished stainless parts (buttons, small trims) |
| `screw_steel` | pentalobe screw heads |
| `antenna_band` | plastic antenna break lines in the frame |
| `port_metal` | charging port shell inside |
| `port_insert` | plastic tongue inside the charging port |
| `contact_gold` | gold-plated contact pins (charging port contacts; later connectors) (added Dec 29, 2026) |
| `speaker_mesh` | dark fine mesh behind speaker/mic holes |
| `sim_tray` | SIM tray face (same alloy look as frame, slightly different finish) |
| `sensor_window` | dark IR-transparent window (front sensors, rear lidar-style sensor) |
| `antistatic_mat` | the grey-green rubber repair mat the phone sits on (ground; 1 m x 1 m UVs 0..1, repeat allowed) |

## Scene modules (made by the lighting and rendering agent)
`src/render/three-scene.js` and `src/render/babylon-scene.js` each export:
```js
export async function createScene(canvas, {
  model,            // result of buildPhone()
  materials,        // result of buildMaterials()
  hdrUrl,           // 'assets/hdri/studio_small_09_1k.hdr' (CC0, Poly Haven)
  copies = 1,       // how many copies of the phone to show (stress test), laid out in a neat grid on the mat
  renderScale = 1,  // multiplies devicePixelRatio for the drawing buffer
  msaa = 0,         // 0 or 4
}) => Promise<{
  library: 'three' | 'babylon',
  render(timeSeconds),   // draws exactly ONE frame; the camera turntable angle comes from timeSeconds
  resize(scale?),        // call when the canvas size changes; optional render scale 0.25-2 applies live and is kept (Stage 2)
  stats(),               // { drawCalls?, triangles? } if the library can tell
  setOrbit(enabled),     // true = mouse orbit controls, false = turntable driven by render(time)
  dispose(),             // frees everything, so the other library can run next in the same page
}>
```
The scene module never starts its own animation loop. The harness owns the loop.
Libraries are vendored: three.js r188 at `vendor/three/` (import map maps `three` to `vendor/three/three.webgpu.js`; addons in `vendor/three/addons/`), Babylon.js 9.40 at `vendor/babylon/babylon.js` (global `BABYLON`, loaded with a classic script tag) with its shader tools in `vendor/babylon/twgsl/` and `vendor/babylon/glslang/` (pass these local paths so nothing loads from a CDN).

## Harness (made by the performance and optimisation agent)
`index.html` + `src/perf/*`: WebGPU check and plain fallback message, viewing either library, the full speed test, the hidden debug overlay (frame-rate readout), the results screen.
