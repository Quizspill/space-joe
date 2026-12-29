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
| `src/world/ray.js` + test | What the mouse is on. three.js tried every triangle: 68 ms a frame here at the table, now about 6 |
| `tools/playthrough.mjs`, `playthrough-hand.mjs` | Plays whole repairs in a real browser with a scripted mouse. `node tools/playthrough.mjs` = full paid repair of the neighbour's speaker; the options are at the top of the file |
| `src/core/*`, `src/config/start-values.js` | `state.world`, `state.repair`, saving after each important repair moment, START VALUES |

## How to use it
- Walking: WASD or arrows, Shift faster, mouse look, E use. First person (eyes at 1.65 m, a slight head bob that the "reduce motion" setting of the computer switches off). What he carries is in both hands in front of him. V shows Joe from behind. Picture: `stage-3-core/first-person.png`. (Nate's change through the lead; it replaces the camera line in CLAUDE.md, so please log it in `DECISIONS_LOG.md`.)
- Table: click a tool or bit to pick it up, Esc puts it down, Esc again stands up. Left button: hold and move. Right drag: turn the speaker, or the loose part under the mouse. Right click on a loose part: turn it over. Wheel: lean in (needed to notice faults). Move the mouse to the edge: he leans back so that all tools can be reached. Shift: press (push a plug in, press a clip down, lean on the screwdriver). Click the meter while holding the probes: turn the dial.
- Click another speaker on the table to swap it with the one being worked on. With the old part out, click the same part of the donor to use that one.
- Any screw fits any hole, also the donor's: a wrong one is the player's mistake.

## Seen working in the browser (software graphics, mouse moved by a script)
Taking a speaker from the shelf, carrying it, the door refusing with full hands, sitting down with it; prying a clip with the red warning tint; lifting off the caps; taking a bit, turning a screw out; lifting the back plate, which stays on its wires; turning the speaker; the meter reading 2.5 ohm on the driver; saving and reloading in the middle of a repair with every value the same. No console errors.
All four Stage 3 speakers were shown closed and fully apart, and a test compares each with the repair rules, also with every fault.

## Whole repairs, seen working from start to end (`tools/playthrough.mjs`)
The scripted mouse aims, clicks and drags like a player; only the turning of the closed speaker to reach something is set directly.
- Neighbour's job on all four speakers: look it over, open, clean, plugs, ribbon latch, press the clips down, screws back, power button, job card, "Give it back": $25 paid and shown.
- Joe's own speaker on all four: new battery, driver, main board, button strip or gasket from the donor, glue, the charging cable, then kept.
- Faults inside are seen only after opening; a dirty or crusted port is noticed by leaning in and turning the speaker.
- Both main boards of the Nibble 2.

Problems this found, all fixed: a screw could not be tightened in another hole than its own; a half-loose plug could only be pulled; wires and ribbons could not be clicked once bent; the ribbon always tore; plugs were hidden under loose parts; loose parts lay on top of each other; one cap of the Big Puck was invisible but in the way (the job could not be finished); the burnt driver crashed the picture.
Also fixed: New game clicked before the 3D world has loaded.

## Missing
- The hole names on the tape of the screw tray (the tape is blank).
- Joe lying down in bed: the bed works, but without his movement and socks.
- Wires stretch a little when a part is laid beside the speaker.
- The help screen (`src/ui/menus.js`, UI agent) does not list wheel, right drag, right click and Shift at the table yet.
- A worn battery at about a third of its charge does not switch the speaker on after a repair until it is charged. That follows from the repair rules; the repair agent should say if it is meant so.

## Light (`src/world/house-view.js`, picture: `stage-3-core/light.png`)
- The sun shines through the windows of the garage (early afternoon, until the neighbour's house hides it), living room and kitchen, with sharp window patches that move with the clock. The bedroom and bathroom face away from the sun, so they only get sky light.
- Every window also gives soft light from the sky: bluish by day, orange at the end, none at night.
- Bounce: a small panorama from the middle of each room is its soft light and what its mirrors show. It is made again after a light switch and every 20 game minutes, for rooms in view only.
- START VALUES at the top of the file: `REST_LIGHT`, `SKY_LIGHT`, `SUN_LIGHT`.
- Smooth edges (4x MSAA) are on. **All of this makes a frame dearer: on this software renderer about 1.5 times without smooth edges and about 4 times with them. A real graphics chip handles smooth edges far better, but only a test on the Dell can tell.** If it is too slow: first `antialias: true` in `world.js`, then the picture size in the settings.
- A material may use 16 textures and every lamp with a shadow takes one. The most now is 11.

## What is drawn (after Nate's feedback)
- Rooms behind him were already not drawn (door open: 262 draw calls looking at it, 166 with his back to it). New: a room seen through two openings is drawn only if the second one is inside what the first one leaves open.
- At the table the outside, the other rooms and the bounce light are switched off. This saves little, 396 to 388 draw calls: of the rest, about 210 are the shadow of the desk lamp, drawn every frame, and about 95 are the pieces of the speaker (counted before the change).
- From other rooms the tools and speakers on the table are not drawn.
- Mirrors are gone: a cabinet with two doors in the bathroom, framed pictures in the hallway and the bedroom (the bedroom one has not been looked at).
- First person near walls: 64 scripted walks into walls never turned the view and moved it only on the garage step, now softer. The jump Nate saw was not reproduced. Chrome sometimes reports a mouse jump of half a screen while it holds the mouse; one movement now counts for 120 pixels at most.

## Memory
384 MB of textures and shadow maps before the light work, about 430 MB (at a larger window) after it, for the whole house, the tools and three speakers. No second copy stays in normal memory.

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
