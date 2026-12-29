# Stage 3 report: tool and workshop modeller (starting tool kit)

## Files changed (all new)
- `src/models/tools/`: `screwdriver`, `spudger`, `multimeter`, `desk-lamp`, each as `.parts.js` (data), `.js` (model) and `.check.mjs` (self-check).
- `src/models/tools/shapes.js` (shared shape helpers), `materials.js` (material list), `check-model.mjs` (shared check).
- `reports/stage-3-tools/` (37 pictures) and this file.

- `light.js`, `light-data.js` (made by a script), `thin.mjs`, `light.models.mjs`, `light.bake.mjs`, `light.check.mjs` (lighter versions).
- `src/data/names.js`: a `tools` section added, nothing else touched.

No other agent's file was changed. `src/models/geometry.js` is only imported.

## Finished
| Tool | Triangles | Size, mm | What moves or changes |
|---|---|---|---|
| Screwdriver, 14 bits, case | 149,718 for the whole set (driver 47,294, case 24,596, each bit 4,032 to 6,672) | driver 106 long, 14.2 wide; bits 28 long, 4 hex; case 140 x 25.6 x 107.4 | Swivel cap, magnet socket, every bit is separate, lid opens on its hinge |
| Plastic pry tool | 16,868 | 139.7 x 8.6 x 5.6 | Bends sideways up to 14 mm |
| Multimeter with 2 probes, plugs, leads | 138,276 (meter 62,644) | 70 x 126 x 25 | 20-click selector, leads follow the hands, battery cover, battery |
| Desk lamp, adapter, cable | 116,096 (lamp 86,068) | base 150, arms 280 each, head 124 | 4 joints: swivel, shoulder, elbow, tilt |

**All four together: 420,958 triangles in full, 146,558 in the lighter version.**

| Tool | Full | Lighter |
|---|---|---|
| Screwdriver set (driver, case, 14 bits) | 149,718 | 47,582 |
| Pry tool | 16,868 | 2,268 |
| Multimeter, 2 probes, 2 plugs, 2 leads | 138,276 | 55,988 |
| Desk lamp, adapter, cable | 116,096 | 40,720 |

### The lighter version
- **What it keeps:** every part, name, pivot, texture layout and corner. Only the triangle list is shorter, so the game keeps one vertex buffer per part and swaps the index buffer.
- **How close it is:** no corner is more than 0.2 mm from the original surface (largest measured: 0.16 mm, on about 100 corners per part), and shading was limited to turning 12 degrees.
- **How to get it:** `light(model)` from `src/models/tools/light.js`. For cables: `buildLead(color, points, true)` and `buildLampCable(ends, { light: true })`.
- **When to use it:** beyond `lightFrom(fovDeg, screenHeightPx)`, where the shape is off by less than half a pixel. On a 960 pixel high view that is 0.77 m at 28 degrees, 0.46 m at 45 and 0.33 m at 60. In my pictures I could not tell them apart at about 0.35 m either (`light-table.png`, `light-case.png`, `light-meter.png`: full left, light right).
- **Cost:** decoding the lists for every tool, bit and wear state took about 100 ms in Node (household items included). `light-data.js` is 2.4 MB (about 1.2 MB zipped).
- **After changing a tool model**, run `node src/models/tools/light.bake.mjs` (about 20 seconds). `light.check.mjs` fails if a corner count changed and the lists are out of date, but it cannot notice every change of shape.

- **Bits:** PH000, PH00, PH0, PH1, PH2, flat 1.5 / 2.0 / 3.0, T5, T6, T8, tri-wing Y0 and Y1, pentalobe P2 (**P2 is included**). That covers every bit the device research asks for.
- **Bit wear:** `new`, `worn`, `rounded`. The shape really changes and the tip gets shorter (`tipPoint` in the data follows it).
- **Pry tool wear:** `new`, `worn`, `nicked`.

## How to use them
| Need | Call or data |
|---|---|
| Driver, bit, case | `buildDriver()`, `buildBit('ph00', 'worn')`, `buildCase()` |
| Bit in the driver | Bit at the driver's origin with no rotation is seated. `DRIVER.bitSocket`, `BITS[].tipPoint`, `tipAxis` |
| Pry tool | `buildSpudger(wear)`, then `bendSpudger(rest, tipMm, out)` each frame |
| Meter | `buildMultimeter('dcv_20')`, `SELECTOR.positions`, `LCD`, `JACKS`, `buildProbe('red')`, `buildPlug('red')`. Probe origin = needle point |
| Leads | `leadPoints(ends, { floor, previous })`, then `buildLead(color, points)` |
| Lamp | `buildLamp(angles)`, `poseLamp(angles)` (also gives the light's point and direction), `lampJointOf()`, `buildAdapter()`, `buildLampCable(ends)` |
| Hand poses | `grips` in each data file, written for the right hand (meter `hold` is for the left). Mirror x for the other hand |

- The game draws the reading on `lcd_readout` (UV 0..1).
- `ps_smoke_clear` (case lid) and `acrylic_window` (meter) must be see-through.

## Materials
Reused: `screw_steel`, `steel_polished`, `contact_gold`. The new ids (23 for the kit, 22 for the household items) are in `src/models/tools/materials.js`, each with what it is, its UV type and its wear story. Everything printed on the meter has its exact place in `PANEL.print`. The colours in the pictures are plain previews, **not final art**, and are not in the game code.

## Choices I made
- The 10 A socket on the meter was added, because cheap meters have it.
- The meter's two case screws are marked `locked: true`, because its insides are not built.
- Wear is in the shape for bits and the pry tool. For the meter and lamp it is texture only.

## Missing
- Meter circuit board and fuse. LED board behind the lamp's diffuser.
- No separate opening pick, suction cup or tweezers: not in the brief.
- Final textures (PBR agents).

## Names added
In `src/data/names.js`, section `tools`: Stripwell (screwdriver set, pry stick), Ohmly (multimeter), Glowmo (lamp), Fizzlecell (9 V battery). A web search for each brand name found no brand with that name. That is not a trademark check. "TwistBuddy" was dropped because "Best Buddy Tools" is real.

## Unsure
- **Sizes confirmed from a source:** bits 28 mm long with a 4 mm hex ([Wiha micro bit](https://digicat.wiha.com/gb/en/tools/bits/wiha-micro-bit/1834/micro-bit-28-mm)), pry tool 139.7 mm long with an 8.38 mm tip ([RS](https://uk.rs-online.com/web/p/esd-tools/7199835)).
- **Not confirmed (general knowledge or guesses):** meter size and range layout, exact tip measurements of every bit type, lamp and case sizes, all weights.
- **START VALUE guesses:** magnet strength (2 N), pry tool creak and snap points (14 and 18 mm), lamp brightness.
- Lead cost was measured in Node in the cloud: about 46 ms for the first pose, then 0.9 ms a frame for one lead, not counting building its mesh. Do the first pose while loading.
- The leads can stretch a little while moving (the check allows 3%). They avoid the table or a height you give them, but not other objects or each other.
- **Not tested:** the Dell, a real graphics chip, the hand poses with real hand models, and the models with real textures.

## How to test
```
for t in screwdriver spudger multimeter desk-lamp household charger light; do node src/models/tools/$t.check.mjs; done
```
Each prints its parts, triangles and sizes and ends with `OK`. All seven passed on the committed files. They check fields, number ranges, face direction and sizes (within 1 mm). Then look at the pictures in `reports/stage-3-tools/`; each bit picture shows new, worn, rounded from left to right.

# Household items (second job)

Files: `household.parts.js`, `household.js`, `household.check.mjs`, `charger.parts.js`, `charger.js`, `charger.check.mjs`, all in `src/models/tools/`. Names, materials and lighter versions were added to the existing files. Pictures: `reports/stage-3-tools/household-*.png`.

| Item (id used by the repair code or suggested) | Build | Full | Lighter | States |
|---|---|---|---|---|
| Ice cube tray for screws (`screw_tray`) | `buildTray()` | 39,740 | 20,046 | 40 wells |
| Tray for removed parts | `buildPartsTray()` | 11,396 | 3,376 | none |
| Tea towel to work on | `buildTowel()` | 46,700 | 6,326 | none |
| Toothpick (`toothpick`) | `buildToothpick('new')` | 3,192 | 454 to 662 | new, used (soft, bent, dirty point) |
| Cotton swab (`swab`) | `buildSwab('used', 'new')` | about 9,400 | about 2,700 | each end on its own: new, wet, used |
| Rubbing alcohol (`alcohol`) | `buildAlcohol(level)` | 33,944 | 12,900 | any level from 0 to 1 |
| Glue tube (`glue`) | `buildGlue('half')` | 25,024 | 5,384 to 7,334 | full, half, low, empty (rolled up from the end) |
| Charger brick | `buildCharger()` | 8,420 | 3,232 | none |
| USB plugs (`charge_cable`) | `buildUsbPlug('a')`, `'micro'`, `'c'` | 9,676 to 14,600 | 3,978 to 6,452 | none |
| USB cable, 0.9 m | `usbCablePoints(ends)`, `buildUsbCable(points, light)` | 7,980 | 864 | follows the hands |

## Using them
- **Screws:** `TRAY.wells[i].floor` is the middle of a well. `screwSpot(well, n)` gives a position and turn for each screw. The Bruiser II needs 35 separate wells; there are 40.
- **Labels:** every well has its own field on the masking tape in front of it: `wells[i].label` (`part`, `u`, `widthU`, `center`), 24 x 8.4 mm. The game must write the text there; the tape is blank now.
- **Swab, toothpick, glue:** the origin is the working tip and the body stands above it. Finger points are in `grips`.
- **Alcohol:** `ALCOHOL.mouth` is the opening. The cap is its own part. The label covers only the front, so the level shows from the back and sides. The liquid surface is level only while the bottle stands upright.
- **Cable:** `PLUG_FOR[speaker.chargePort]` gives the right plug. It is one cable model with a USB-A plug at the wall end and either a micro-USB or a USB-C plug at the other end, so in the story Joe has two cables. The early Rumble Loaf and the late Wedge 3 have the other port type (see their `variants`).
- **Towel:** the middle 270 x 210 mm is flat at `TOWEL.surfaceY` (3 mm above the table), so devices must stand 3 mm higher.
- **A table layout that fits without overlaps between these items** (table space, metres): towel [0, 0.75, 0.12], screw tray [0.39, 0.75, -0.09], parts tray [0.39, 0.75, -0.25]. Not checked against the screwdriver case and meter in the tool area.

## Names added
Dabwell (rubbing alcohol), Clingleton (glue), Hanker Trickle 10 (charger, the game's existing Hanker company). A web search for Dabwell and Clingleton found no brand with that name; that is not a trademark check, and "Trickle 10" was not searched. "Gloopert" was dropped because a craft glue called Glubert exists.

## Choices I made
- The first tray had 14 deep wells. It became 40 shallow ones because each screw needs its own label and must be visible from Joe's seat.
- The parts tray is white enamel with a blue rim, the towel a checked tea towel folded in half.

## Missing and unsure
- No box for the toothpicks or swabs, no drop of glue, and no pouring liquid.
- Sizes are general knowledge, not looked up. Weights are guesses.
- The two small plugs were compared with the speaker sockets by their cross-section numbers only. They were not placed together in a scene.
- In the lighter version the alcohol uses one triangle list for every level; only the full level was measured for accuracy.
- Not tested: the Dell, a real graphics chip, real hand models, final textures.
