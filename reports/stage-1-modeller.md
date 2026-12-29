# Stage 1 hand-off: phones modelling agent

**Model:** "Mango Pulse 15" (invented brand), outside only, built entirely from code.
**Result:** 47 parts, 139,608 triangles (budget 150,000). Self-check passes.

## Files
- `src/models/phone.js`: the phone. `buildPhone()` returns `{ name, parts }` as in `src/CONTRACT.md`.
- `src/models/geometry.js`: modelling helpers (rounded outlines, swept profiles, flat faces with holes). Meant to be reused by later device models.
- `src/models/phone.check.mjs`: self-check.
- `reports/stage-1-modeller/`: `front.png`, `back.png`, `bottom_edge.png`, `camera.png`, `side_buttons.png`, plus `seam_fix_before_after.png` (top row before, bottom row after). They use the PBR agent's materials (branch `claude/stage-1-pbr`, commit e3db505) in a throwaway three.js viewer, not the final scene.

## How to test
Run `node src/models/phone.check.mjs` from the repo root. It should end with `OK`.
Besides the checks in the brief, it proves every part is a closed surface. The frame and its antenna bands are checked together: sealed everywhere except towards the inside of the phone.

## Sizes
- Body 71.5 x 147 x 7.8 mm (glass to glass). Whole phone 72.34 x 147.00 x 10.55 mm: buttons stand out 0.42 mm on each side, camera plateau 1.7 mm, lens rings 1.05 mm more.
- Corners cut like a 10.5 mm radius, but the curve fades in and out so reflections run through without a visible join.
- Build time in this container: about 205 to 220 ms in Chromium when nothing else runs, up to 310 ms with two browsers at once.

## Finished
- Aluminium frame cut right through by six antenna bands; real wall thickness; rounded edges on every opening.
- Front: cover glass with rolled edge, display, ink border, gasket, pill cut-out with camera and sensor window, earpiece slit with mesh.
- Back: glass panel, raised plateau, three lenses (ring, cover glass, stepped barrel, inner element each), ridged flash, sensor window, mic.
- Sides: power, volume up, volume down, action button; SIM tray with eject hole and its real drawer behind the face.
- Bottom: USB-C style port (shell, tongue, 24 contacts), six speaker holes, four mic holes, two five-lobe screws with threaded shanks.

## Notes for the PBR agent
- One material id added: `contact_gold`, on `port_contacts` (asked for by the lead, material made by the PBR agent). `display_border` (black) is also used for the gasket, the front camera plate and all lens barrels.
- Texture layout (UVs) is settled with the PBR agent: their five-point proposal of Dec 29. Neither side changes it any more:
  - Metals (including `contact_gold`), plastics and mesh: 1 UV unit = 64 mm.
  - `lens_ring`: u once around, v = 0 (inner) to 1 (outer) across the part you can see. The hidden underside runs past 0..1.
  - `lens_glass`, `flash_lens`, `cover_glass`, `display_border`, `camera_plateau_glass`, `sensor_window`: 0..1 across each part.
  - `glass_back`, `display_panel`: as in the contract. The back panel is 69.9 x 145.4 mm, not 71.5 x 147; the logo proportions still look right.
- Back glass: the plateau covers u 0.06 to 0.94, v 0.79 to 0.97. Keep the logo below v 0.79.
- Display: the camera pill covers u 0.43 to 0.57, v 0.96 to 0.99. Keep the clock and status icons clear of it. The ink border hides the outer 0.03 mm.

## Notes for the rendering agent
- `cover_glass` and `lens_glass` are transparent. Turn depth writing off for them and draw in this order: `front_camera_lens` and `lens_*_element`, then `lens_*_glass`, then `cover_glass`. The lens element and its cover glass share one position, so sorting by distance cannot do this.
- Every part turns about one axis only, so the rotation order cannot be misread.
- In this container, the browser flags in my brief lost the GPU device and gave blank pictures. These worked: `--enable-unsafe-webgpu --use-webgpu-adapter=swiftshader --enable-features=Vulkan --use-vulkan=swiftshader --use-angle=swiftshader`. Read the canvas (`toDataURL`) straight after `render()`; a page screenshot came out empty.

## Missing or not checked
- **Not tested on Nate's Dell**, on any real GPU, or in Babylon.js.
- No insides (Stage 3). The space behind the frame is empty, but nothing outside shows it.
- Sizes come from general knowledge of phones and USB-C ports, not from a measured reference or device sheet. The Stage 3 device research should confirm them.
- Any hidden wall seen almost edge-on can still leave a stray pixel on this container's software GPU (see the next section). I saw none in the final bench-distance and close-up pictures I looked at.
- The SIM eject hole is a blind hole with a metal floor, so it looks bright when lit straight on. The real one ends at a dark lever, which belongs with the Stage 3 insides.

## The bright dashes and lines at bench distance (fixed)
- **What it was:** neither gaps nor overlapping faces. With flat test colours the picture matched exact ray-traced geometry almost pixel for pixel. The dashes were the hidden inner wall of the frame, just inside the screen edge and almost edge-on to the camera. The line by the top antenna band was the buried cut face between metal and band.
- **Why it showed:** SwiftShader, the software GPU here, places triangle corners to 1/16 of a pixel (4 bits), so it misjudges the depth of edge-on walls. Direct3D GPUs such as the Dell's must use at least 1/256 (8 bits), so I expect the effect to be much smaller there. That is reasoning, not a test on the Dell.
- **Fix:** those faces are gone. The bands are moulded in and share the frame's origin, so the seams match exactly. The frame's inward-facing wall is left out.
- **FUTURE HOOK for Stage 3 (please add to `FUTURE_HOOKS.md`):** build the frame's inner wall together with the real chassis. Until then the frame must not be shown opened. Marked in `src/models/phone.js`.

## My choices where the brief left room
- Wide camera plateau with three lenses in a row, to avoid copying one real phone.
- Volume and power on the right; action button and SIM tray on the left.
- Added beyond the brief: display gasket, a top microphone hole, port contacts.

## Part list
```
frame                       alu_frame              22004 tris
antenna_band_top            antenna_band              66 tris
antenna_band_left_upper     antenna_band              66 tris
antenna_band_left_lower     antenna_band              66 tris
antenna_band_bottom         antenna_band              66 tris
antenna_band_right_lower    antenna_band              66 tris
antenna_band_right_upper    antenna_band              66 tris
cover_glass                 cover_glass             7272 tris
display_panel               display_panel           1048 tris
display_border              display_border          1512 tris
display_gasket              display_border          1312 tris
front_camera_plate          display_border           916 tris
front_sensor_window         sensor_window            260 tris
front_camera_barrel         display_border           892 tris
front_camera_lens           lens_glass              1790 tris
earpiece_mesh               speaker_mesh             796 tris
back_glass                  glass_back              5572 tris
camera_plateau              camera_plateau_glass   13412 tris
lens_main_ring              lens_ring               6496 tris
lens_main_glass             lens_glass              3134 tris
lens_main_barrel            display_border          2684 tris
lens_main_element           lens_glass              1790 tris
lens_ultrawide_ring         lens_ring               6496 tris
lens_ultrawide_glass        lens_glass              3134 tris
lens_ultrawide_barrel       display_border          2684 tris
lens_ultrawide_element      lens_glass              1790 tris
lens_tele_ring              lens_ring               6496 tris
lens_tele_glass             lens_glass              3134 tris
lens_tele_barrel            display_border          2684 tris
lens_tele_element           lens_glass              1790 tris
flash_ring                  lens_ring               2688 tris
flash_lens                  flash_lens              6910 tris
rear_sensor_window          sensor_window           1276 tris
rear_mic_mesh               speaker_mesh             380 tris
button_volume_up            steel_polished          1900 tris
button_volume_down          steel_polished          1900 tris
button_power                steel_polished          1900 tris
button_action               steel_polished          1900 tris
sim_tray                    sim_tray                3392 tris
port_shell                  port_metal              2960 tris
port_tongue                 port_insert             1144 tris
port_contacts               contact_gold            3360 tris
screw_bottom_left           screw_steel             4168 tris
screw_bottom_right          screw_steel             4168 tris
speaker_mesh_bottom         speaker_mesh            1128 tris
mic_mesh_bottom             speaker_mesh             752 tris
mic_mesh_top                speaker_mesh             188 tris
```
