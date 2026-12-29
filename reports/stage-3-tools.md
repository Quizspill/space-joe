# Stage 3 report: tool and workshop modeller (starting tool kit)

## Files changed (all new)
- `src/models/tools/`: `screwdriver`, `spudger`, `multimeter`, `desk-lamp`, each as `.parts.js` (data), `.js` (model) and `.check.mjs` (self-check).
- `src/models/tools/shapes.js` (shared shape helpers), `materials.js` (material list), `check-model.mjs` (shared check).
- `reports/stage-3-tools/` (22 pictures) and this file.

No file of another agent was changed. `src/models/geometry.js` is only imported.

## Finished
| Tool | Triangles | Size, mm | What moves or changes |
|---|---|---|---|
| Screwdriver, 14 bits, case | 149,718 for the whole set (driver 47,294, case 24,596, each bit 4,032 to 6,672) | driver 106 long, 14.2 wide; bits 28 long, 4 hex; case 140 x 25.6 x 107.4 | Swivel cap, magnet socket, every bit is separate, lid opens on its hinge |
| Plastic pry tool | 16,868 | 139.7 x 8.6 x 5.6 | Bends sideways up to 14 mm |
| Multimeter with 2 probes, plugs, leads | 138,276 (meter 62,644) | 70 x 126 x 25 | 20-click selector, leads follow the hands, battery cover, battery |
| Desk lamp, adapter, cable | 116,096 (lamp 86,068) | base 150, arms 280 each, head 124 | 4 joints: swivel, shoulder, elbow, tilt |

**All four together: 420,958 triangles.** This is a lot for the Dell. The performance agent should measure it. Easy savings that lose no visible detail: do not draw bits while the case lid is away or off screen, and merge the bits in the case into one draw.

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
Reused: `screw_steel`, `steel_polished`. The 23 new ids are in `src/models/tools/materials.js`, each with what it is, its UV type and its wear story. Everything printed on the meter has its exact place in `PANEL.print`. The colours in the pictures are plain previews, **not final art**, and are not in the game code.

## Choices I made
- The 10 A socket on the meter was added, because cheap meters have it.
- The meter's two case screws are marked `locked: true`, because its insides are not built.
- Wear is in the shape for bits and the pry tool. For the meter and lamp it is texture only.

## Missing
- Meter circuit board and fuse. LED board behind the lamp's diffuser.
- No separate opening pick, suction cup or tweezers: not in the brief.
- Final textures (PBR agents) and names. Needed in `src/data/names.js`: the screwdriver set (idea: "TwistBuddy"), meter ("Ohmly"), lamp ("Glowmo"), and a 9 V battery brand. I did not check these ideas against real brands.

## Unsure
- **Sizes confirmed from a source:** bits 28 mm long with a 4 mm hex ([Wiha micro bit](https://digicat.wiha.com/gb/en/tools/bits/wiha-micro-bit/1834/micro-bit-28-mm)), pry tool 139.7 mm long with an 8.38 mm tip ([RS](https://uk.rs-online.com/web/p/esd-tools/7199835)).
- **Not confirmed (general knowledge or guesses):** meter size and range layout, exact tip measurements of every bit type, lamp and case sizes, all weights.
- **START VALUE guesses:** magnet strength (2 N), pry tool creak and snap points (14 and 18 mm), lamp brightness.
- Lead cost was measured in Node in the cloud: about 46 ms for the first pose, then 0.9 ms a frame for one lead, not counting building its mesh. Do the first pose while loading.
- The leads can stretch a little while moving (the check allows 3%). They avoid the table or a height you give them, but not other objects or each other.
- **Not tested:** the Dell, a real graphics chip, the hand poses with real hand models, and the models with real textures.

## How to test
```
for t in screwdriver spudger multimeter desk-lamp; do node src/models/tools/$t.check.mjs; done
```
Each prints its parts, triangles and sizes and ends with `OK`. All four passed on the committed files. They check fields, number ranges, face direction and sizes (within 1 mm). Then look at the pictures in `reports/stage-3-tools/`; each bit picture shows new, worn, rounded from left to right.
