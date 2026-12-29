# Stage 3: bare boards, batteries and connectors (inside the Bluetooth speakers)

Agent: bare boards, chips and components modeller (AGENTS.md C1, category 8). Hand-off report (A8). Millimetres everywhere; model space = centre of the speaker's size box, +Y up, +Z front, +X right seen from the front.

## Files

| File | What |
|---|---|
| `src/models/components/kit.js` | Shape helpers for small parts, on top of `geometry.js` |
| `src/models/components/passives.js, chips.js, connectors.js, switches.js, wire.js, battery.js` | The shared component library, real package sizes, with fault states |
| `src/models/components/footprints.js` | Every component kind: solder pads, room it needs, how to draw it |
| `src/models/components/marks.js` | What is printed on chips, resistors, cans and coils, and where in the atlas |
| `src/models/components/check-parts.mjs, components.check.mjs` | Self-checks |
| `src/models/boards/circuits.js, layout-tool.mjs` | Circuit lists; offline tool that places the small parts and routes every copper track |
| `src/models/boards/pcb.js` | Board + layout -> 3D |
| `src/models/boards/insides.js` | One description per speaker -> 3D parts (`build`) and data (`describe`) |
| `src/models/boards/<id>.design.js` | The board drawing: outline, holes, big parts, nets |
| `src/models/boards/<id>.layout.js` | Made by the tool, do not edit: every part, track and via |
| `src/models/boards/<id>.js` | `build...Insides({ faults, variant, skip })` -> `{ name, parts }` |
| `src/models/boards/<id>.parts.js` | Attachment points for the repair mechanics |
| `src/models/boards/boards.check.mjs` | Self-check of all speakers |

## How to use

```js
import { buildSquareLoopInsides } from './src/models/boards/squareLoop.js';
const { parts } = buildSquareLoopInsides({ faults: ['swollen_battery'] }); // same part format as CONTRACT.md, plus `unit`
```
- `unit` = the removable thing a part belongs to (`main_board`, `battery`, `battery_lead_plug`...). All parts of a unit share one position and rotation, so moving the unit = moving all its parts. Latches and switch plungers have their own origin at their pivot.
- `faults`: dead_battery (looks normal, on purpose), swollen_battery, punctured, port_dirt, bad_port, bent_pins, loose_plug, torn_wire, cold_joint, worn_buttons, corrosion, dead_board. They can be combined.
- `skip`: units to leave out, for example after the battery was taken away.
- Cables are in place in the closed speaker. To animate one, redraw it with `wire()` from `components/wire.js` along moved points: `cables[].wires[].points` in the parts file is the same line.

## Parts files (`<id>.parts.js`)

`units` (position, rotation in radians, way out), `plugs` (position when home, `out` axis, `free` = mm until it is clear, latch, nets, `rest`), `ribbons` (latch part, pivot, axis, open angle), `screws` (board holes), `ports`, `switches` (plunger tip, push direction, travel), `lights`, `testPoints` (net, position, normal, `expect` = what the meter shows on a healthy one), `solder` (hand-soldered joints), `cables` (wire lines), `components` (every part on the board). `joint` uses the ids of `src/repair/mechanics.js`.

## For the PBR agents: painting a board

- The two faces are their own parts (`main_board_board_top`, `_bottom`) with materials `<material>_top` / `_bottom`. UV 0 to 1 covers the outline's bounding box; the bottom face is mirrored in u so print reads the right way round.
- Paint from data, nothing is invented: `design.mask` (colour), `layout.tracks` (net, width, side, points), `layout.vias`, `itemPads(item)` for bare metal pads, `KINDS[kind].court` for the white outlines, `item.ref` for the white names, `design.antenna`, `design.keepout` (no copper pour), `design.print`.
- Chip, resistor, can and coil tops use atlases of 8 x 8 cells, listed in `marks.js`. All part numbers are invented.


## Handover (work stopped here on the lead's order; the remaining insides go to audio modeller A)

### Finished
| Speaker | What | Fit with the shell |
|---|---|---|
| Square Loop | board, battery, 2 cables, all fault states | Rebuilt to the shell's `mounts`; looked at together with the shell on `claude/stage-3-audio-a`: port, light, microphone, buttons, driver tags line up |
| Nibble 2 | both main boards (`board_a`, `board_b`), battery, 2 foams, 2 cables, all fault states | Driver tags at the numbers modeller A gave. Not looked at together with the shell |
| Loudbar Pint | round board, soldered Bluetooth module (`bt_module`, moves with `main_board`), button strip + ribbon, battery, switch cap, 2 cables, fault states | Not looked at together with the shell. Driver tags (21, 13.5, +-3) are my assumption |

### Not done
- **Big Puck**: nothing built. Its numbers are in `mounts` of `src/models/speakers/bigPuck.parts.js` (branch `claude/stage-3-audio-b`). It needs a ring board, battery with bracket foam, microphone cable (plug), driver cable (plug).
- **`src/models/speakers/fit.check.mjs`**: NOT written. Idea: compare the shell's `mounts` with `ports`, `switches`, `lights`, `solder`, `units` of `boards/<id>.parts.js`. The shells of modeller A and B name their mounts differently (`at`/`normal` against `position`/`axis`), so it needs a small name table per speaker.
- Dangle 3, Loudbar 2, Thudling 10, Rumble Loaf, Wedge 3, Bruiser II: nothing built. They need round 18650 packs, which have no finished drawing function yet (`kind` other than `pouch` calls the speaker's own `draw(k, on)`).

### Known weak spots
- Loudbar Pint: on a swollen cell the yellow tape sinks into the pouch and shows a gap (`pouchPack` in `insides.js`). The torn driver wire breaks close to the plug and is hard to see; set `tearAt` on that cable to move it.
- Loudbar Pint: the tool still reports slightly overlapping rooms (card slot and jack, module and capacitor, crystal on the module). Looked at: no parts visibly touching, but I did not measure it.
- Nibble 2: the hole in a punctured cell is hidden under `foam_1` until that is taken off.
- Dead battery looks normal on purpose. Worn buttons are only a switch stuck down.
- Nothing was run in the game itself or on the Dell; only in a throwaway viewer with plain preview colours. Triangles: Square Loop 53,000, Nibble 2 75,000, Loudbar Pint 92,000. The performance agent has not looked at that.

### How to build the next one
1. `<id>.design.js`: outline, holes, big parts `[ref, kind, x, y, turn, nets, { side, opts }]`. Kinds and their pads are in `components/footprints.js`; small parts come from `around()` in `circuits.js`.
2. `node src/models/boards/layout-tool.mjs <id>` places the small parts and routes the copper. Move parts until it says `0 not routed` and `0 small parts without room`. "Overlapping rooms" is a warning.
3. `<id>.js` holds one `spec` (boards, batteries, cables, ribbons, extras, buttons; see the top of `insides.js`), `<id>.parts.js` is the same few lines for every speaker. `spec.id` must be the sheet id without `spk_`.
4. `node src/models/components/components.check.mjs` and `node src/models/boards/boards.check.mjs` (all speakers, or give ids).
   A message "corners shade against their winding" on a wire = it bends too sharply: move its `via` points.

### Materials to texture
| Material ids | What it is | Wear |
|---|---|---|
| `pcb_square_loop`, `pcb_nibble2`, `pcb_nibble2b`, `pcb_loudbar_pint`, `pcb_loudbar_pint_module`, `pcb_loudbar_pint_strip` (each `_top`, `_bottom`), `pcb_fr4`, `mask_green` | printed board faces, bare board edge, small protection board | flux haze round joints, dust along tall parts, brown patch where a chip burnt |
| `solder`, `solder_cold`, `tin_plate`, `contact_gold`, `copper_strand`, `copper_enamel` | joints, legs, contacts, wire strands, coils | bright to dull grey; cold joints grainy; gold rubbed through to nickel |
| `ic_epoxy`, `silicon_die`, `silk_white`, `alumina`, `resistor_glaze`, `ceramic_tan/grey/dark`, `ferrite_bead`, `inductor_ferrite`, `led_epoxy` | chips and small parts (print from `marks.js`) | fine dust, print slightly rubbed |
| `aluminium_can`, `cap_top`, `cap_sleeve_black`, `shield_can`, `nickel_lid`, `nickel_strip`, `nickel_can`, `port_steel`, `switch_steel`, `rusty_steel` | metal cans, strips, ports, switches | fingerprints, scratches in the port mouth, rust specks |
| `plastic_black/white`, `connector_white/red/beige`, `connector_latch`, `switch_plunger`, `insulator_white`, `rubber_black` | plastics | yellowing of white nylon, polish on the switch tip |
| `wire_*`, `ribbon_white`, `ribbon_blue`, `foam_tape`, `foam_black`, `foam_grey`, `felt_black`, `tape_yellow`, `tape_black`, `pouch_foil`, `cell_wrap_blue` | cables, foams, tapes, battery skins | lint on glue edges, crushed foam, creased foil |
| `burn_soot`, `corrosion_green`, `corrosion_white`, `lint` | damage | is the damage itself |

The invented chip codes are in `components/marks.js`, not yet in `src/data/names.js` (not my file).
