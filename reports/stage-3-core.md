# Stage 3 report: core systems agent (the garage, the house and the work table are playable)

Branch: `claude/stage-2-core` (the only branch this session may push to; the lead asked for `claude/stage-3-core`).

## Files
| File | What it does |
|---|---|
| `src/main.js` | Shows the garage and house instead of the Stage 2 backdrop. Textures are made only for what is used |
| `src/world/floor.js` + test | Where Joe can stand, sliding along walls and furniture, keeping the camera inside the walls |
| `src/world/house.js` | Garage, house, street and desk lamp as one list of rooms, doors, lights and things to use |
| `src/world/house-view.js` | Draws the rooms. Rooms that cannot be seen are not drawn; each room is lit only by its own lamps |
| `src/world/joe.js`, `hands.js` | Joe's skeleton and movements; his hands at the table with a grip per tool |
| `src/world/world.js`, `controls.js` | Walking, cameras, doors, switches, bed, carrying, sitting down |
| `src/world/table.js` | The table: speakers, tools, mouse actions, meter, shadows of the desk lamp |
| `src/world/speaker.js`, `bend.js` + test | A speaker in all its loose pieces, placed from the repair state; wires bend with the parts |
| `src/world/speaker-models.js` + test | `readySpeakers` and which model part is which part, screw or plug of the repair rules |
| `src/world/touch.js` + test | Mouse movement to the numbers `repair.update()` wants |
| `src/core/*`, `src/config/start-values.js` | `state.world`, `state.repair`, saving after each important repair moment, START VALUES |

## How to use it
- Walking: WASD or arrows, Shift faster, mouse look, V first or third person, E use.
- Table: click a tool or bit to pick it up, Esc puts it down, Esc again stands up. Left button: hold and move. Right button: turn the speaker. Wheel: lean in. Move the mouse to the edge: he leans back so that all tools can be reached. Shift: press harder. Click the meter while holding the probes: turn the dial.
- Click another speaker on the table to swap it with the one being worked on.

## Seen working in the browser (software graphics, mouse moved by a script)
Taking a speaker from the shelf, carrying it, the door refusing with full hands, sitting down with it; prying a clip with the red warning tint; lifting off the caps; taking a bit, turning a screw out; lifting the back plate, which stays on its wires; turning the speaker; the meter reading 2.5 ohm on the driver; saving and reloading in the middle of a repair with every value the same. No console errors.
All four Stage 3 speakers were shown closed and fully apart, and a test compares each with the repair rules, also with every fault.

## Built, but not seen working yet
Putting parts and screws back, plugs and the ribbon latch, cleaning, glue, the charging cable, buttons, finding faults by looking, the second main board of the Nibble 2 in the picture.

## Missing
- The hole names on the tape of the screw tray (the tape is blank).
- Joe lying down in bed: the bed works, but without his movement and socks.
- Sunbeams through the windows. The view outside, sky and sun follow the clock; indoors only the general brightness does.
- Wires stretch a little when a part is laid beside the speaker.

## Numbers
| View | Draw calls | Triangles |
|---|---|---|
| Walking in the garage | 437 to 507 (was 1,170 before the light versions) | 2.6 to 2.9 million |
| At the table | about 380 | 1.6 million |

Loading took 30 s here on a slow software machine. **The frame rate and loading time on the Dell are not measured.**

## Not checked
The Dell, a real person with a real mouse, HawkScan (no key).

## Decided by me
Leaning back is a switch at the edge of the picture, not a slope (with a slope the tools ran away from the mouse). A plate with parts on it is laid down inside up. Speakers can only be carried inside the garage. At the table only the desk lamp's shadow is redrawn every frame.
