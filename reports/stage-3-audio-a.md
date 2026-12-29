# Stage 3: audio gear modeller A

Speakers done so far: **Square Loop**. Next: Nibble 2, Loudbar Pint.
The pictures in `stage-3-audio-a/` use plain preview colours. The final look comes from the PBR agents.

## How to use a speaker model (boards modeller, mechanics, rendering)
- `build<Name>({ faults: [...], colour })` returns `{ name, parts, tints }`. `parts` is the CONTRACT.md format.
- `tints` = material id -> hex. **Small addition to the contract:** multiply this over the material's base colour. That is how colour versions work, with no new geometry.
- `<id>.parts.js` holds every position, in **millimetres** in model space. The geometry is built from the same numbers. It has: `screws` (bit, head, length, where the head bears, the way out), `clips`, `parts` (how held, way out, group), `mounts` (places for boards, battery, wires, switches, port), `order`, `faults`, `colours`.
- A cracked shell comes as two parts, for example `body` and `body_crack` (the dark bottom of the split). Always move them together.
- Self-check: `node src/models/speakers/<id>.check.mjs`. Add `1/4` to `4/4` to run quarters side by side.
- `audio-kit.js` holds shared tools (screws, drivers, straps, cracks, dents). Every speaker passes its own sizes and construction.

## Square Loop
| | |
|---|---|
| Parts | 40, each its own model |
| Triangles | about 200,000 healthy, up to about 475,000 with every fault on at once |
| Size | 79.5 x 79.5 x 34.8 mm (sheet: 79.5 x 79.5 x 35) |
| Build time | about 1 s here on an idle machine, 3 to 4 s when busy |

Fault states: swollen battery (bulging back), corrosion, blown driver (dented cap, torn surround), port dirt, bad port (chewed mouth), cracked shell, missing screw, botched repair (pry marks, chewed screw head, old glue). `torn_wire` is listed but shows nothing here: the wire belongs to the boards modeller.

My calls where the sheet is silent or UNVERIFIED: back screws 1.6 x 8 mm, bracket screws 1.0 x 3 mm; the port, light and microphone hole share the top edge with the buttons, because the board stands along that edge; a black dust cloth is glued behind the grille; a rating sticker is on the back.

## New materials for the PBR agents
UVs are real size (1 UV = 64 mm) unless "0..1" is noted. "Tinted" = make it neutral and near white; the colour comes from `tints`.
| id | what it is | wear story |
|---|---|---|
| `matte_abs` (tinted) | cheap matte moulded plastic, fine spark texture | shiny on corners and buttons, grime in the seam, slight yellowing |
| `soft_rubber` (tinted) | soft wrist loop rubber | dust and lint stick to it, shiny at the stud |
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
| `label_mehday_sl1` | rating sticker, 34 x 15 mm, UVs 0..1 | rubbed edges |
| `label_driver_4r3w` | round print on the magnet, 18 mm, UVs 0..1, "4 ohm 3 W" | none |

Reused: `steel_polished`, `screw_steel`.

## Not checked, or worth knowing
- Not run on Nate's Dell. Not run inside the game: no bench scene exists yet.
- With 4x anti-aliasing this software renderer shows tiny white specks where the grille holes sit behind the cloth. With anti-aliasing off they are gone. The performance agent should look at this on the Dell.
- Fit against the real boards and battery is not checked, because those models do not exist yet. Only the reserved space is.
- The names in `label_*` ids need text from `src/data/names.js`.
