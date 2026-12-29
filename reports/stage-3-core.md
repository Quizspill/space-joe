# Stage 3 report: core systems agent (first milestone: walking)

Branch: `claude/stage-2-core` (the only branch this session may push to; the lead asked for `claude/stage-3-core`).

## Files
| File | What it does |
|---|---|
| `src/world/floor.js` + `floor.test.mjs` | Where Joe can stand, sliding along walls and furniture, steps, keeping the camera inside the walls |
| `src/world/house.js` | Turns the room modeller's data (`garage.parts.js`) into rooms, doors, lights and things to use |
| `src/world/house-view.js` | Draws the rooms. Fixed parts of one material become one draw call. Rooms that cannot be seen are not drawn. Each room is lit only by its own lamps |
| `src/world/joe.js` | Joe's skeleton, skin and movements in three.js |
| `src/world/controls.js` | Keys and mouse while walking |
| `src/world/world.js` | Joe, the cameras, sitting down, using things, drawing |
| `src/core/state.js`, `game.js`, `settings.js` | `state.world` (place, view, doors, lights), `save.canExport`, setting `warningTint` |
| `src/config/start-values.js` | `walking` and `camera` START VALUES |
| `src/render/three-scene.js` | `export` on three functions, and part tints, both with the lead's yes |

## Finished
- Walking in the real garage: WASD or arrows, Shift = faster, mouse look, V = third or first person, E = use.
- Light switch (the lever moves), wall clock shows game time, sitting down and standing up, saving and loading of place, view, doors and lights.
- Doors and the bed rule (from 20:00) work in a test house; the real house rooms are not built yet, so in the garage the door to the house stays shut.

- Part tints (`tint: '#rrggbb'`): one material per material and tint, textures shared.
- Lighter far-away models: a model may carry `far: { parts, beyond }` (`beyond` in metres). `standingModel()` in `house-view.js` switches by distance. Ready, but no model offers one yet.

## Missing
- **`src/main.js` is not switched over yet.** The page still shows the phone backdrop. The switch is ready and tested here (`reports/stage-3-core/main-switch.patch`); it goes in when Joe's body and the garage textures exist, so that nobody sees placeholders.
- The table: speakers, tools, hands, mouse actions, `game.repair`, carrying the three speakers, saving after each repair moment. Waits for `repair.js`, the speaker models and the tools.
- House rooms, bed and street: wait for the models.
- Daylight is only a general brightness by time of day. No sun beams through the window yet.

## Checked
Node tests: clock, game, save, floor. In Chromium with a software graphics driver: walking to every place above, walls and closed doors hold, a door never shuts on Joe, pausing stops him, reload keeps his place, no console errors. The speed check page still draws the phone with 88 draw calls and 255,385 triangles, as in Stage 1. The garage drew with 66 to 75 draw calls and about 0.5 million triangles, shadow pass included.

Those browser runs used flat colours from the texture brief and a box figure for Joe, both only in the test. The door, bed and reload runs used a test house in the same data format.

## Not checked
Nate's Dell and any real frame rate, the real Joe, a real mouse, HawkScan (no key).

## Decided by me
Lamps at zero brightness instead of hidden (no stutter at a light switch); a saved place that no longer fits the house becomes the starting place instead of a damaged save.
