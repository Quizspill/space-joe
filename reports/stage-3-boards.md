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

