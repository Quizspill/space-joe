# Stage 1 report: lighting and rendering agent

The same phone scene now runs in three.js r188 and Babylon.js 9.40, both on WebGPU, and the two look nearly identical. **Nothing here says which one is faster on Nate's Dell.** Everything ran on a software (CPU) renderer, so only the Dell test can answer that.

## Files
| File | Lines* | What it is |
|---|---|---|
| `src/render/three-scene.js` | 155 | three.js scene |
| `src/render/babylon-scene.js` | 186 | Babylon.js scene |
| `src/render/shared.js` | 120 | used by both: camera path, light values, grid, how a phone rests on the mat, glass drawing order |
| `src/render/shared.check.mjs` | - | self-check for the shared maths: `node src/render/shared.check.mjs` prints `OK` |
| `reports/stage-1-render/*.png` | - | side-by-side pictures, three.js left, Babylon.js right |

*Not counting blank lines and comments.

## Finished
- Everything in the scene contract: turntable, mouse orbit, copies, `renderScale`, `msaa`, `stats`, `resize`, `dispose`.
- Studio HDRI lighting, one key light with soft shadows, ACES tone mapping, sRGB output, dark grey background.
- The phone rests as a real one would: face up, it leans on its camera bump. The resting position is calculated from the model's own shape.
- See-through glass is drawn from the inside out (inner lenses, then lens covers, then the big glass), the same order in both, so the camera lenses show correctly through their covers.
- three.js stops with an error if it does not get WebGPU, so it cannot silently fall back to WebGL.
- `createScene` draws one frame and waits for the graphics chip before it returns, so set-up work does not leak into the speed test.

## Same work in both
- One phone: 88 draw calls in three.js, 87 in Babylon.js, about 255,385 triangles including the shadow pass. Twelve phones: 1034 and 1033, about 3.06 million. The extra three.js call is its final full-screen pass.
- Each shared texture is uploaded once. With the first version of the materials, both libraries created the same 28 material textures.
- Copies share geometry and materials but are drawn one by one in both. This is on purpose: a real room holds many different objects. Instancing (drawing identical copies in one go) could make identical copies faster in either library and was not tried.

## What each library needed that the other did not
**three.js**
- `frameAutoUpdate = false` plus `updateFrame()` in every `render()`. Without it, a second render within one browser frame skips the shadow pass, which would make three.js look faster than it is.
- A custom fog line, only to copy Babylon's fog curve.

**Babylon.js**
- Triangle direction set by hand, and the HDRI turned 90 degrees.
- Exact sRGB switched on, exposure divided by 0.6, and the background colour tone mapped by hand.
- Diffuse environment light per pixel. Its default is per vertex and ignores normal maps.
- Specular anti-aliasing switched on (three.js always does something similar, see difference 5).
- A separate handle per material for shared normal maps, because Babylon stores normal strength on the texture.
- A larger shadow bias, to remove stripes.
- One private field (`engine._device`) to wait for the graphics chip. A Babylon update could break it.

## Differences that remain
Average difference is 1 to 3 levels out of 255 in five of the seven picture pairs, about 3 in `lens-close-up` and about 5 in `one-phone-lamp-reflection`.
1. **Lamp reflected in the screen glass:** Babylon shows the lamp's grid pattern sharply, three.js blurs it. The grid is really in the HDRI photo, but it looks blotchy at some angles, more so in Babylon. A softer HDRI or slightly rougher glass would hide it. That is a materials choice, so I left it.
2. **Bumps lit at steep angles** are slightly darker in Babylon (its built-in horizon occlusion).
3. **Shadow edges** use a different soft filter in each. three.js adds a little grain.
4. **Different way of finishing a frame:** three.js draws into a high-precision image and then does a full-screen tone-mapping pass. Babylon tone maps inside each material. Both are the library's normal way, but the extra pass may cost three.js time on the Dell. If the game later adds screen effects, Babylon will need such a pass too, so a small Babylon lead could shrink.
5. **Camera lens rings, very close up:** Babylon shows fine dark stripes on the metal, three.js is clean. The cause is Babylon's specular anti-aliasing, which reacts to the bump texture; three.js uses only the smooth shape. Turning it off cleans the rings but breaks up the highlights along the phone's edges, so I left it on. It is not a shadow problem (still there with shadows off). Halving the ring's bump strength made it weaker but not gone.
6. **Lens glass:** three.js shows a faint purple coating tint. In Babylon it is almost black. I did not find out why.
7. **Shadow close to the raised camera parts** is a little weaker in three.js, with faint dots at very close range.

## Tested
- Final pictures use the real phone (`claude/stage-1-model` 6a7b6ca, 47 parts) and real materials (`claude/stage-1-pbr` d2b13d7). Early work used throwaway shapes.
- `lens-close-up` uses a special test camera, closer than the turntable goes, with `msaa` 4. No speckles in the lens glass in either library.
- 1, 2 and 12 copies. No console errors and no requests outside the local server in the final runs.
- Dispose, then the other library in the same page, in both orders. Also orbit, zoom, resize, `msaa` 4 (three.js first) and `renderScale` 0.75 (Babylon first).
- Both "View with" buttons in the real harness page (`index.html`). That check was done before the glass drawing order was added; everything else above was run on the final code. I did not run the full speed test.

## Not checked
- **Nate's Dell, or any real graphics chip:** frame rate, loading time and looks.
- More than 12 copies, and long runs for memory growth.
- **Loading:** Babylon took 13 to 25 s to get ready here and three.js 3 to 5 s, mostly because Babylon filters the HDRI on the graphics chip. A real chip will be far faster, but measure loading on the Dell.

## For the lead
- Edges are jagged with `msaa` 0. The game will need some anti-aliasing, which is not chosen or tested yet.
- There is no contact shading (ambient occlusion) under the phone beyond the key light's shadow.
- Headless Chromium here also needs `--use-vulkan=swiftshader --use-webgpu-adapter=swiftshader`. Without them the graphics device is lost.
- No security scan was run: there is no HawkScan key here, and this is a static page with no server code.

## My choices
- The mat is 1 m for one phone and grows in whole metres for groups, so its edge never shows.
- 28 degree lens. The camera dips to 8 degrees three times per turn.
- Cover glass uses plain fading, as the materials agent asked, because the display already carries the reflection.
