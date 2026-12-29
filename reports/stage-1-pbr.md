# Stage 1 report: PBR texture agent 1

## Files
- `src/materials/library.js`: `buildMaterials()`, all 18 contract materials
- `src/materials/tex.js`: noise, scratches, normal map and canvas helpers
- `src/materials/library.check.mjs`: self-check, can also save every texture as a PNG
- `STYLE_GUIDE.md`: Materials section
- `reports/stage-1-pbr/`: preview pictures

## Finished
- Every contract id has a textured material. No ids added or renamed.
- Colourway: graphite aluminium frame, frosted slate-blue back, polished mango logo, fine print "Designed by Mango in Owlsburg".
- Lock screen: 10:24, date, status bar, flashlight and camera shortcuts, abstract wallpaper.
- Repair mat with 50 mm grid, cm ruler, dust, lint, scuffs and an invented brand, "ZAPNADA".

## Numbers (measured in headless Chromium in the cloud container, NOT on Nate's Dell)
- `buildMaterials()`: about 0.6 s (626 ms first run, then 560 and 604 ms).
- 28 different textures, 80.4 MB as RGBA8. Mipmaps add about a third, so about 107 MB on the graphics chip if each shared texture is uploaded once. The mat is 37.7 MB of the 80.4, the back glass 25.2, the lock screen 8.4.

## Checked
- `library.check.mjs` passes: ids, data lengths, power-of-two sizes, colour spaces, factor ranges, screen the right way up, same result on repeated builds, no normal map that has lost its detail.
- I looked at the textures and at renders with the studio HDRI in three.js (WebGPU, software rendering). Problems found and fixed: grain too coarse, lens pure black, mat blotchy, steel hairlines lost to 8-bit rounding.

## Not checked, or missing
- **Not seen on the real phone model.** `claude/stage-1-model` was not on GitHub when I finished. All previews use spheres, flat panels and simple rings.
- Not tested in Babylon.js, and not on the Dell.
- `lens_ring` lines are only right if u runs around the ring. The other tiling materials need the UV layout below, or an adjusted `uvScale`.
- `port_insert` is plain plastic: no gold contacts are painted, because I do not know whether the model has them as parts.

## For the modeller
I sent the modeller this UV layout (no answer seen): 1 UV unit = 64 mm for tiling materials; u once around for lens rings; flat 0..1 for lens, flash and glass parts. The logo assumes a 71.5 x 147 mm back (`BACK_MM` in `library.js`).

## For the lighting and rendering agent
- Upload each shared `Tex` object once and reuse it. Many materials share maps, some with a different `uvScale`.
- `normalScale` must be applied. Several maps are stored 4 times too steep on purpose (`normalScale` 0.25) and look like hammered metal without it.
- `cover_glass` has opacity 0.06, and normal blending fades its reflections by the same amount. The black ink and the display therefore carry the visible glass reflection themselves (as if bonded to the glass). Do not add a second full-strength reflection on the cover glass.

## Unsure, or decided by me
- Mat: the brief asked for tiling through `uvScale`, but also for 2 texels per mm, a corner print and no visible repetition. Tiling would repeat the corner print, so I used one 2048 map over the whole metre (`uvScale` 1). If memory is tight on the Dell, this is the first place to save.
- System fonts differ, so letter shapes on the Dell will differ slightly from the previews.
- The names "Owlsburg" and "ZAPNADA" were not checked against real companies or trademarks. Both should move to the central names file.
- The logo is a leaning mango with a beak, a stem and a side leaf, drawn to stay clear of real fruit logos. Nate should judge it (AGENTS.md legal flag).

## How to test
1. In the repo folder run `node src/materials/library.check.mjs`. The last line should say `ALL CHECKS PASSED`. It needs Playwright with Chromium, which is already in the cloud container.
2. To see every texture, add a folder name: `node src/materials/library.check.mjs /tmp/textures`.
