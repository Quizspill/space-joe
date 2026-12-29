# Stage 3: audio gear modeller A

Speakers done so far: **Square Loop**, **Nibble 2**, **Loudbar Pint**, **Big Puck** (built by modeller B, brought onto the same conventions). Big Puck also has its insides now. The other six speakers belong to stage 4.
The pictures in `stage-3-audio-a/` use plain preview colours. The final look comes from the PBR agents.

## How to use a speaker model (boards modeller, mechanics, rendering)
- `build<Name>({ faults: [...], colour, far })` returns `{ name, parts }` in the CONTRACT.md format. Colour versions use the per-part `tint`.
- `far: true` gives the light version for shelves and across the room: same outline, outside only, about 5,000 triangles. Of the faults it shows only the ones you can see from a distance (swollen battery, missing flap).
- `<id>.parts.js` holds every position, in **millimetres** in model space. The geometry is built from the same numbers. It has: `screws` (bit, head, length, where the head bears, the way out), `clips`, `parts` (how held, way out, group), `mounts` (places for boards, battery, wires, switches, port), `order`, `faults`, `colours`.
- A cracked shell comes as two parts, for example `body` and `body_crack` (the dark bottom of the split). Always move them together.
- Self-check: `node src/models/speakers/<id>.check.mjs`. Add `1/4` to `4/4` to run quarters side by side.
- `audio-kit.js` holds shared tools (screws, drivers, straps, cracks, dents). Every speaker passes its own sizes and construction.

## Square Loop
| | |
|---|---|
| Parts | 40, each its own model |
| Triangles | 200,598 healthy, about 475,000 with every fault on at once, 5,094 in the light version |
| Size | 79.5 x 79.5 x 34.8 mm (sheet: 79.5 x 79.5 x 35) |
| Build time | about 1 s here on an idle machine, 3 to 4 s when busy |

Fault states: swollen battery (bulging back), corrosion, blown driver (dented cap, torn surround), port dirt, bad port (chewed mouth), cracked shell, missing screw, botched repair (pry marks, chewed screw head, old glue). `torn_wire` is listed but shows nothing here: the wire belongs to the boards modeller.

My calls where the sheet is silent or UNVERIFIED: back screws 1.6 x 8 mm, bracket screws 1.0 x 3 mm; port, light and microphone hole share the top edge with the buttons; a black dust cloth is glued behind the grille; a rating sticker is on the back.

Looked at together with the real board, battery and wires from `claude/stage-3-boards` (dde2363): everything lines up (picture `square-loop-opened`).

## Nibble 2
| | |
|---|---|
| Parts | 36, each its own model |
| Triangles | 244,156 healthy, 4,621 in the light version. The grille (about 550 real holes) and the inner frame take a third |
| Size | 86 x 71.8 x 31.6 mm (sheet: 86 x 71.2 x 31.6; the raised button symbols add 0.6) |

The case is a black plastic shell inside a coloured rubber skin. The flap has plugs for both ports and opens around its own origin. The grille has 8 snap hooks that catch ribs in the shell. The frame has a rubber seal and an oval passive radiator with a weight.

Fault states: port dirt, bad port, blown driver, worn buttons, corrosion, swollen battery (back bulges, grille edge lifts), cracked grille with one hook snapped off, torn rubber rim, missing flap, missing screw, botched repair.

My calls: screw heads 3.8 mm; the driver has a plastic basket with long screw guides, because its 9 mm screws would otherwise come out through the grille; the badge is a raised plate with a printed name. The board screw is 9 mm as in the sheet, so its tip ends only 1 mm before the outside of the back.

Option `variant: 'board_b'` moves the board screw and its post for the later main board.

Looked at together with the real first board from `claude/stage-3-boards` (dde2363): ports, switches, battery and wires line up (picture `nibble-2-opened`). Not looked at with the second board.

## Loudbar Pint
| | |
|---|---|
| Parts | 42, each its own model (17 are real screws) |
| Triangles | 279,370 healthy, 4,653 in the light version. The can with its grille (396 real holes) is a quarter of it |
| Size | 67 x 67 x 67 mm (sheet: the same) |

A round can with a soft top curve and a spiral grille, a coloured ring in the seam, a base with real openings for the slide switch, card, audio jack, charging port and two lights, a rubber foot that hides the base screws, a divider plate with a round passive radiator, a 45 mm driver and a rubber button pill that follows the curve.

Fault states: port dirt, bad port, corrosion, worn buttons, blown driver, cracked base, missing foot, missing screw, botched repair. `torn_wire` is listed but shows nothing here: the wire belongs to the insides.

My calls: all screw lengths and heads (the sheet has none); the divider has a slot on each side for the wires and one in front for the button ribbon; the ring colour per colour version.

Looked at together with its real boards, battery and cables: ports, switches, screws and plugs line up (picture `loudbar-pint-opened`). I moved the driver wires in `src/models/boards/loudbarPint.js` to the real lugs of the driver and led both cables through the divider slots.

## Big Puck: one convention for all speakers
`buildBigPuck({ faults: [...], colour, far, portOpen })` now works like the others, and its `mounts` use the same names and the fields `at` and `normal`. Its light version has 15,356 triangles, more than the others: with fewer, the round edge looked angular.

Renamed material ids (old = new), for the PBR agents:

| old | new |
|---|---|
| `speaker_cone_paper` | `paper_cone` |
| `speaker_surround_rubber` | `rubber_black` |
| `speaker_basket_steel` | `zinc_steel` |
| `magnet_ferrite` | `ferrite` |
| `spider_fabric` | `spider_cloth` |
| `coil_copper` | `copper_winding` |
| `abs_shell` | `matte_abs` |
| `silicone_band` | `soft_rubber` |
| `lint_dirt` | `lint` |
| `corrosion_crust` | `corroded_contact` |
| `screw_rusted` | `screw_steel_rusted` |
| `glue_hot` | `clear_glue` |
| `speaker_label` | `label_mehday_bp1` |

Kept, because my speakers have nothing that looks the same: `speaker_grille_steel`, `speaker_grille_steel_far`, `speaker_cone_scorched`, `gasket_paper` (black, mine is brown), `solder_joint`, `screw_black`, `sticky_grime`. They are described in `MATERIALS` in `kit-b.js`.

## Big Puck insides (`src/models/boards/bigPuck*.js`)
Built with the library of the boards modeller: 142 parts, 71,368 triangles, 24 test points, 6 hand-soldered joints, 3 plugs.
- A blue ring board around the magnet, with four open slots for the tall screw posts. The driver plug is on top; the battery and microphone plugs hang underneath and look the same, as the sheet warns.
- A flat 56 x 38 x 8.5 mm pouch battery under the cross bracket with a foam pad, and a microphone capsule in its seat in the wall.
- All fault states of the library work.

Changes to the shell so that it fits: the four driver plate posts moved 4 degrees away from the buttons (their old place left no room for the side switches), the microphone hole moved 8 degrees away from a board post, and the listed switch and light places now match the real rubber pins and windows. Modeller B's older pictures show the posts at the old place.

My calls: battery size, chips and the voltage booster; the sheet does not give them. New material ids: `pcb_big_puck_top`, `pcb_big_puck_bottom` (printed blue board, UVs 0..1).

Pictures: `big-puck-insides`, `big-puck-board`.

## Shared fit check
`node src/models/speakers/fit.check.mjs` (5 seconds) checks all four speakers: ports, switches, lights, board screws and driver wires of the insides against the `mounts` of the shell. It also shoots a line out of every switch and port at the real shape, so a wrong number in a list cannot hide an error. It found that the button pins of Loudbar Pint poked 0.4 mm into the switches; that is fixed. It does not test whether other parts, such as wires and posts, touch each other: I only looked at that in pictures.

## New materials for the PBR agents
UVs are real size (1 UV = 64 mm) unless "0..1" is noted. "Tinted" = make it neutral and near white; the colour comes from the part's `tint`.
| id | what it is | wear story |
|---|---|---|
| `matte_abs` (tinted) | cheap matte moulded plastic, fine spark texture | shiny on corners and buttons, grime in the seam, slight yellowing |
| `soft_rubber` (tinted) | soft wrist loop rubber | dust and lint stick to it, shiny at the stud |
| `metal_look_abs` (tinted) | plastic painted to look like metal, slight sparkle | paint rubbed off hole edges and rim |
| `accent_abs` (tinted) | smooth coloured plastic ring in the seam | grime in the groove |
| `rubber_black` | black butyl rubber: driver rolls, seals | dust, greyish bloom |
| `adhesive_tape` | white double-sided foam tape | dirt at the edges |
| `label_jabble_badge` | name badge, 17 x 6 mm, UVs 0..1 | rubbed high spots |
| `label_jabble_jbn2` | rating text on the back, 32 x 13 mm, UVs 0..1 | half rubbed off |
| `black_abs` | plain black inside plastic | clean, faint mould marks |
| `crack_dark` | the inside of a crack | near black, rough, no shine |
| `speaker_cloth` | thin black acoustic cloth | dust on the front side |
| `foam_black`, `foam_surround` | closed-cell foam; thin foam roll of a driver | foam crumbles and greys with age |
| `paper_cone`, `paper_gasket` | pressed black paper; brown fibre ring | dust, slight fading |
| `basket_steel`, `zinc_steel`, `corroded_steel` | stamped steel; yellowish zinc plate; the same rusted | fingerprints; rust spreading from edges |
| `ferrite` | dark grey ceramic magnet | tiny chips, iron dust |
| `kapton_former`, `copper_winding`, `spider_cloth` | amber coil tube; lacquered copper wire; yellow resin cloth | burnt brown if blown |
| `phenolic_board`, `tinned_terminal`, `corroded_contact`, `tinsel_lead` | brown board; tinned lug with solder; green-white crust; braided copper lead | flux stains |
| `screw_steel_rusted` | rusted version of `screw_steel` | orange-brown, pitted |
| `light_pipe`, `clear_glue`, `old_glue`, `lint` | milky clear plastic; hot glue; yellowed dried glue; grey-blue pocket fluff | none |
| `label_mehday_bp1` | round rating label of Big Puck, 44 mm, UVs 0..1 | rubbed edges |
| `label_mehday_sl1` | rating sticker, 34 x 15 mm, UVs 0..1 | rubbed edges |
| `label_driver_4r3w` | round print on the magnet, 18 mm, UVs 0..1, "4 ohm 3 W" | none |

Reused: `steel_polished`, `screw_steel`.

## Not checked, or worth knowing
- Not run on Nate's Dell. Not run inside the game: no bench scene exists yet.
- With 4x anti-aliasing this software renderer shows tiny white specks where the grille holes sit behind the cloth. With anti-aliasing off they are gone. The performance agent should look at this on the Dell.
- Rows of tiny light dots along straight edges of Nibble 2 (rubber body) and Square Loop (body), seen in the project's own scene. I found no fault in the models: every edge of both bodies is shared exactly by its two faces, and there are no needle-thin faces. The dots stay the same with the shadow off or the relief texture off. The likely cause is the software graphics of our test machines dropping pixels; that is not proven. **Look for them on the Dell.** If they show there, it needs a new look. I changed nothing for this.
- The names in `label_*` ids need text from `src/data/names.js`.
