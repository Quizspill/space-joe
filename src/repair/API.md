# Repair simulation API (`src/repair/`)

Owner: repair mechanics agent (AGENTS.md C4). For the core systems agent (3D wiring, input, saving), the UI agent (tint, notes, prompts) and the modellers (names).
No browser code in here: it runs in Node too. Status: see the last section.

## 1. Set-up

```js
import { createRepair } from './repair/repair.js';
const repair = createRepair({ game });   // reads game.state, game.clock, game.settings, calls game.changeMoney
repair.newGame(seed);                    // on a new game, AFTER game.newGame(): makes the three speakers. seed: whole number from 0 to 4294967295, random per game
```
- `repair.newGame(seed, { sheets: ['spk_big_puck'] })` rolls only these models, for as long as not every speaker has a 3D model. With one model, all three speakers are that model, and the first two have different colours. The order does not matter. If nothing in the list can be a first repair (or it is empty), it works as if there was no list. The Wedge 3 is never a first repair.
- All state lives in `game.state.repair` (plain JSON). Core adds `repair: {}` to `newState()`; an empty object means "no jobs yet".
- Works before a game exists (`state.repair` is `{}`) and reads `game.state` fresh. After another save is loaded, the hand holds nothing. `newGame(seed)` may also be called after loading an old save whose `repair` is `{}`.
- Where a speaker stands in the room is not kept here: core keeps that. `benchDevice` and `devices[id].done` say what matters to the repair.
- **Loading (trust boundary):** `checkState` calls `checkRepairState(raw)` from `./repair/save.js`. It returns a clean copy or throws an `Error` with the reason; wrap that in `damaged(...)`.
- Every number is in `src/repair/tuning.js`, marked START VALUE. Core: please add `repair: repairTuning` to `src/config/start-values.js` by importing it, so there is still one config object.
- Optional setting: `game.settings.warningTint`, 0.3 to 1 (default 1). Values under 0.3 count as 0.3: the tint is never off.
- `skill` is read from `game.state.hooks.electronics_skill.level` (1 = beginner).

## 2. Names (modellers: please use the same ones)

- **Part:** the id from the device sheet. If the sheet says count 2 or more: `driver_1`, `driver_2`.
- **Screw hole:** screw group id + number: `front_1` to `front_4`. A group of one has no number: `board`.
- **Clip or glue point:** part id + index from 0: `grille` point 0 to 7. How many: `planOf(sheetId, revision).parts[slot].bond.points`.
- **Joint (plug, ribbon, contacts, soldered wire):** ids in `mechanics.js`, for example `battery`, `driver_1`, `ribbon_board`.
- The list for one speaker: `planOf(sheetId, revision)` in `mechanics.js` gives `{ parts, holes, joints, port, buttons }`.
- If a `*.parts.js` file uses other names, map them in the 3D wiring; the simulation keeps the sheet names. Checked against the Big Puck, Square Loop, Nibble 2, Loudbar Pint and Bruiser II shells and the Square Loop, Nibble 2 and Loudbar Pint boards: the counts are the same. Corners named `tl, tr, bl, br` are 1, 2, 3, 4; `left, right` are 1, 2. The board file calls the Pint's button screws `strip_1`, `strip_2`: here `buttons_1`, `buttons_2`. `screw_top_1` = hole `top_1`, `grille_clip_1` = `grille` point 0, `screw_plug_1` = `screw_cap_1`, `driver_plug` = joint `driver`. The `sheet` field of a model part is the part type.

## 3. Hands: every action is a mouse movement

```js
const start = repair.hold(action, target, options);  // mouse button down on something
// start = { ok: true } or { ok: false, reason, by?, say }   e.g. reason 'covered', by ['grille'], say 'Something is in the way.'
const f = repair.update(dtSeconds, input);            // once per frame, also with nothing held (input = null)
repair.release();                                     // mouse button up
```
Call `update(dt, null)` every frame outside the bench view too: batteries charge, glue dries and a playing speaker plays on. While the game is paused it does nothing. Letting go or lifting the tool off is always safe. `f` (feedback) is:

| Field | Meaning |
|---|---|
| `danger` | 0 to 1: how close the hand is to a mistake. At 1 it happens. Every failure stays above 0.85 for a short moment first |
| `tint` | 0 to 1: strength of the red screen tint, with skill, tiredness and the setting worked in. UI: use this, not `danger` |
| `risk` | which mistake is near: `slip`, `grind`, `snap`, `crack`, `overtighten`, `long_screw`, `tear`, `bend`, `puncture`, `short`, `static`, `wet`, `scratch` or null |
| `feel` | what the hand feels: `free`, `turning`, `stuck`, `slipping`, `snug`, `flex`, `giving`, `tug`, `clear`, `blocked` or null |
| `progress` | 0 to 1 of this one action (a screw's way out, a clip, a plug). For animation, not for a progress bar |
| `drift` | `{ x, y }` in millimetres at the tool tip: tired hands. Add it to the drawn hand and tool |
| `events` | list of `{ type, ... , say }` that happened in this frame (section 5) |

### Actions
All forces are 0 to 1. `hand.js` makes these numbers from "the button is held on this thing", and `guide.js` says what the button does there (`actionFor`) and what to do next (`nextStep`).

| Action | Target | Options | Input each frame |
|---|---|---|---|
| `turn` | `{ hole }` | uses the bit in hand | `turn` radians this frame (+ loosens, - tightens), `press` 0-1 (good: about 0.55), `tilt` 0-1 (0 = straight) |
| `pry` | `{ slot, point }` | `tool`: `pry_tool`, `fingers`, `screwdriver` | `force`, `angle` degrees between tool and seam |
| `press` | `{ slot, point }` | `glue: true` = with glue from the house | `force` |
| `lift` | `{ slot }` | | `mm` lifted from its seat, `pull` 0-1, `tilt` degrees |
| `place` | `{ slot }` | `unit`: which part to put in (default: its own) | `offset` mm from its seat, `tilt` degrees, `press` 0-1 |
| `latch` | `{ joint }` | | `flip` 0-1 (1 = open, 0 = shut) |
| `unplug` | `{ joint }` | `grip`: `plug` or `wires` | `pull`, `angle` degrees off straight |
| `plugin` | `{ joint }` | | `push`, `angle` |
| `clean` | `{ port: true }`, `{ joint }`, `{ buttons: true }` or `{ slot }` | `tool`: `toothpick`, `swab` (with rubbing alcohol), `screwdriver` | `mm` stroked this frame, `force` |
| `probe` | `{ red, black }` test points (null = in the air) | `mode`: `volts`, `ohms`, `beep` | `steady` 0-1 (how still the probes are held); `f.reading` = `{ text, unit, beep }` |
| `cable` | `{}` | | `push`, `side` -1 to 1 (cable held to one side). It stays in after release; `unplugCable()` pulls it |
| `button` | `{ name }` from the sheet's `buttons` | | `force` |
| `rub` | `{ slot }` | | `force`: press on a part while it plays, to find a rattle; `f.rattleStops` is true while the noise stops |

Extra input for every action: `terminalMm` = distance from a METAL tool tip to the battery's bare contacts, if one is being held near them. This drives the spark warning.

### Quick placements (drag and drop, not gestures)
`takeBit(bit)` (`BITS` in `instance.js`; `SL1` is the 1.5 mm flat one, `TRI0` and `TRI1` are Y0 and Y1, `P2` is the five-point star), `putScrew(screwId, 'tray' | 'mat', label?)`, `startScrew(screwId, hole)`, `putAway(unitId)` (parts bin), `swapIn(slot, unitId)`, `touchMetal()` (lets static off), `toBench(deviceId)`. Each returns `{ ok: true }` or `{ ok: false, reason, say }`.

**A part from the donor:** take it out of the donor, put the other speaker back on the table (`toBench`), then `swapIn(slot, unitId)`. The old part of that slot has to be out. The two units change places, with the parts fixed to them. The new part still lies on the mat: put its plugs on first if they will be hidden, then `place`. `place` with option `unit` does both at once. Reasons for a refusal: `full`, `does_not_fit`, `not_out`, `nothing`.

### What is left on screen
`repair.look(deviceId)` lists what the player has FOUND and can see now: `[{ id, where, say }]`. It gives nothing away: a fault is in it only after the player really looked at that spot. `where` is a part, a screw hole, a joint, `port` or `buttons`.

**Finding things (3D wiring):** while the player turns the speaker around, call `repair.inspect(deviceId, where, { facing, light, mm })` for the places in `repair.placesToInspect(deviceId)`.
- `facing`: dot product of the spot's outward direction and the direction to the camera (1 = straight at the camera). 0 or less if another object hides the spot.
- `light`: 0 to 1, how well the lamp reaches it. `mm`: distance from the camera to the spot, in game millimetres.
- It returns what was found just now, `[]` if nothing. The limits are `tuning.inspect`; the charge port needs a closer look. Covered things are never found. Found things are saved in `devices[id].spotted`.
- Never show `placesToInspect` on the screen.

`repair.testPoints(deviceId)` lists the points the probes can reach right now.

## 4. State the 3D view reads (never write it)

```js
const r = game.state.repair;
r.benchDevice                       // device id or null
r.devices[id] = {
  id, role: 'customer' | 'own' | 'donor', sheet, revision, colour,
  looks: { scratches, dents, dust, stains, yellowed, sticker, seed },          // 0-1 each: for the materials
  slots:  { battery: { unit, state: 'attached' | 'loose' | 'removed', seat, points: [0-1], broken: [bool] } },
  holes:  { front_1: { screw, turned, tight, strip, snapped } },         // turned: 0 = fully in; strip over 0.5: does not hold
  joints: { battery: { seat, crust, latch: 'shut' | 'open' } },                 // seat 1 = home, 0 = out
  port: { cable: bool, side }, on,
}
r.units[uid]  = { type, from, cracks, wire: 'ok' | 'torn', ... }                // the real part, wherever it is now
r.screws[id]  = { drive, mm, head, rust, where: 'hole' | 'hand' | 'tray' | 'mat' | 'lost', label }  // head 0 = new, 1 = stripped
r.tools       = { bit, bits: { PH0: 1 }, meter }                                // 1 = new, 0 = worn out
```
A `loose` part is lifted aside and still hangs on a cable. A `removed` part lies on the mat; parts fixed to it moved with it.

## 5. Events
`feedback.events`, and also `game.events` as a CustomEvent `repair` with the same object in `detail`. `say` is one plain sentence the UI may show.

`screw_moves` (a stuck screw gives a little), `screw_out`, `screw_tight`, `slip`, `head_stripped`, `screw_snapped`, `overtightened`, `long_screw_damage`, `screw_lost`, `point_free`, `point_held`, `part_loose`, `part_removed`, `part_placed`, `part_cracked`, `wire_torn`, `unplugged`, `plugged`, `pins_bent`, `port_bent`, `battery_short`, `battery_punctured`, `static_zap` (never shown to the player: it has `silent: true`), `cone_torn`, `cleaned`, `glue_dry`, `cable_in`, `cable_out`, `power_on`, `power_off`, `button`, `finished`.

## 6. Testing the speaker
`repair.behaviour(deviceId)` = what the player can see and hear now: `{ on, light, sound, charging, smell, buttons }`.
- `light`: `off`, `charging`, `charging_flicker`, `full`, `low`, `on`.
- `sound`: `none`, `clean`, `quiet`, `scratchy`, `crackle`, `rattle`, `hiss`. Stage 3 has no audio: show it as moving cone and a caption.
- `smell`: null, `sweet` (a badly swollen battery) or `burnt` (a pierced one).
- `buttons`: per button `ok`, `sticky` (needs a hard press), `flaky` (works now and then) or `dead`.
- The power button is the one whose name starts with `power` (`power (slide switch)`, `power/Bluetooth`).
- Soak test: leave it playing. `update` moves it on with the game clock; weak batteries and half-loose plugs show up after a while. Nothing tells the player how long to wait.

## 7. Repair notes
`repair.notes.get(deviceId)` = `{ seen: [], readings: [], tests: [], diagnosis: [], text }`. The player fills it in:
`addSeen(deviceId, lookId)` (only things that `look` lists), `addReading(deviceId)` (writes down what the meter shows now), `addTest(deviceId)` (what the speaker does now), `setDiagnosis(deviceId, faultTypeIds)`, `setText(deviceId, text)`, `remove(deviceId, 'seen' | 'readings' | 'tests', index)`.
`notes.advice(deviceId)` gives plain words about the player's OWN diagnosis, for example that it needs a soldering iron and should be kept. It never says whether the diagnosis is right.

## 8. Finishing
`repair.finish(deviceId, 'return' | 'keep' | 'parts')` returns the result record, or `{ ok: false, say }`. It writes to `hooks.electronics_skill.repair_history` and, for the paid job, calls `game.changeMoney`.
`repair.finishWarnings(deviceId)` = what Joe can plainly see first (screws left over, parts left on the mat).

## 9. Status
Finished for Stage 3. Tests, from the project folder: `node src/repair/repair.test.mjs` (every rule) and `node src/repair/jobs.test.mjs` (whole repairs). `robot.mjs` is the scripted hand of the tests and shows how each action is used.
