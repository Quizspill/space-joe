# Stage 1 report: PBR texture agent 1

Updated after tuning on the real phone model (`claude/stage-1-model`, commit 8aa3d7f).

## Files
- `src/materials/library.js`: `buildMaterials()`, all 18 contract materials plus `contact_gold`
- `src/materials/tex.js`: noise, scratches, normal map and canvas helpers
- `src/materials/library.check.mjs`: self-check, can also save every texture as a PNG
- `STYLE_GUIDE.md`: Materials section
- `reports/stage-1-pbr/`: preview pictures

## Finished
- Every contract id has a textured material. One id added (`contact_gold`), none renamed.
- Colourway: graphite aluminium frame, frosted slate-blue back, polished mango logo, fine print "Designed by Mango in Owlsburg".
- Lock screen: 10:24, date, status bar, flashlight and camera shortcuts, abstract wallpaper.
- Repair mat with 50 mm grid, cm ruler, dust, lint, scuffs and an invented brand, "ZAPNADA".

## Numbers (measured in headless Chromium in the cloud container, NOT on Nate's Dell)
- `buildMaterials()`: about 0.6 s (first run 0.61 to 0.74 s over several checks, repeats 0.55 to 0.67 s).
- 28 different textures, 80.4 MB as RGBA8. Mipmaps add about a third, so about 107 MB on the graphics chip if each shared texture is uploaded once. The mat is 37.7 MB of the 80.4, the back glass 25.2, the lock screen 8.4.

## Checked
- `library.check.mjs` passes: ids, data lengths, power-of-two sizes, colour spaces, factor ranges, screen the right way up, same result on repeated builds, no normal map that has lost its detail.
- I looked at the textures and at renders with the studio HDRI in three.js (WebGPU, software rendering). Problems found and fixed: grain too coarse, lens pure black, mat blotchy, steel hairlines lost to 8-bit rounding.
- The same on the real phone model, front, back, cameras, side, top, port and lying on the mat. Fixed there: a possible seam in the finger-mark map, lens colours too loud, frame grain too coarse, streaks on the camera plateau.

## Not checked, or missing
- Not tested in Babylon.js, on a real graphics chip or on the Dell. The previews are my own three.js page, not the lighting agent's scene.
- **Thin bright lines and dots** show beside the antenna bands and along the screen edge at bench distance (see `phone-on-mat.png`). They look like tiny gaps or depth errors at part edges, not textures, but I did not trace the cause. The modeller reports similar stray pixels.
- `contact_gold` (gold-plated port contacts) is a new id, agreed with the modeller and approved by the lead. The id table in `src/CONTRACT.md` is the lead's file and does not list it yet, so the self-check tests its values but not that it exists.
- `lens_glass` is see-through on the lead's request, so the modelled barrels and inner lenses show. Cover and inner lens share this material and sit at the same part position, so a renderer that sorts by position cannot tell which is in front. Safest: draw transparent parts without writing depth, inner lens first. In three.js the default settings gave the same picture from the one angle I compared. Babylon.js needs a look.

## UV layout
The modeller uses the layout I proposed: 1 UV unit = 64 mm for tiling metals, plastics, screws and mesh; u once around for lens rings; 0..1 for back, screen, glass parts, lenses, flash and sensors. The logo is drawn for the real 69.9 x 145.4 mm panel and sits at v 0.45 to 0.55, below the plateau. Clock and status icons stay clear of the camera pill.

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
