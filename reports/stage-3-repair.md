# Stage 3 hand-off: repair mechanics agent (C4)

**Result:** the hands-on repair works as a simulation for all 10 speakers. A scripted hand repaired every starting job in 650 new games without a failure, using only mouse-like input. Nobody has played it yet: it is not wired to the 3D view, and nothing was run in a browser or on Nate's Dell.

## Files (all in `src/repair/`, nothing else was changed)
- `API.md`: how the core systems agent, the UI agent and the modellers use it. **Start here.**
- `repair.js`: the public API. `actions.js`: every hand movement and mistake. `device.js`: what a speaker is, does and shows. `meter.js`: the multimeter. `instance.js`: rolls the starting speakers. `mechanics.js`: how the 10 speakers are held together. `gestures.js`: mouse positions to turns and pulls, tired drift, red tint. `save.js`: checks a loaded save. `tuning.js`: every number (START VALUES).
- `repair.test.mjs`, `jobs.test.mjs`, `robot.mjs`: tests and the scripted hand.

## How to test
From the project folder:
- `node src/repair/repair.test.mjs` (under 5 seconds) should print `ok: repair rules`.
- `node src/repair/jobs.test.mjs` (about 10 seconds) should print a line that starts with `ok: 96 whole repairs`.
- Other games: `node src/repair/jobs.test.mjs 50 250`.

## Finished and tested
- **Starting jobs:** a neighbour's speaker (paid, $25), Joe's own speaker (another model) and a cracked donor of Joe's model. Model, version, colour, wear, hidden faults, the neighbour's story, a lost screw and an earlier bad repair are rolled. 600 games gave more than 540 different pairs of jobs, with 9 models and all 12 fault types.
- **Always fixable:** the paid job only gets faults that need no spare part. Joe's own needs a part from the donor. In about 1 game in 15 Joe's own also has a fault that needs a soldering iron. The notes then say in plain words that it has to wait, and he can keep it.
- **Actions:** turn, pry, press, lift, place, ribbon latch, unplug, plug in, clean, multimeter, cable, buttons, rubbing out a rattle, part swap. Any order that physically works. No fix button and no timers.
- **Mistakes, each with a red warning first:** slipping and stripping, grinding, snapped screw, cracked part, overtightening, too long a screw, torn wire, bent pins, bent port, pierced battery, sparks, wet board, torn cone, static, swollen battery on the charger. In the large run 11 of them were made about 3,500 times inside whole repairs, and every one showed the tint first. The others are tested one by one. A screw rolling off the bare mat has no tint: it is luck, and the tray prevents it.
- **Backing off always works.** Lifting the tool or letting go stops the danger.
- **Tired hands:** drift, wobble, less time to react, a fainter tint and more slips.
- **Red tint:** later and fainter for a beginner, never gone, and the setting cannot go below 0.3.
- **Meter readings that mislead:** a dead battery that looks good at rest, a good one that reads 0 V until it is charged once, a driver measured while plugged in, a weak battery in the meter, shaky probes.
- **Notes, result record, pay:** the record goes to the repair history (FUTURE HOOK: electronics_skill). A crack costs 40% of the pay. A speaker that does not work earns nothing.
- **Saving:** a job saved halfway loads exactly the same and can be finished. 19 kinds of damaged save are refused with a reason. It also survives the game's own save file, and the core tests still pass.

## What the tests found (fixed)
- A tight screw with a fully stripped head could never come out. Now a flat bit, rocked back and forth, slowly gets it.
- Lifting the screwdriver under tension counted as a slip.
- Plugging the cable into a wet board connected at once, without a warning or a short.
- The tint of a hot battery flashed once a second instead of glowing.
- A save with a worn button that works now and then would have been refused.

## Added after agreeing with the core and UI agents
- **Hidden faults are found only by looking (lead's decision):** `look()` and the notes know a fault only after `repair.inspect(...)` found it: facing the camera, lit, close enough (closer for the port) and not covered.
- `newGame(seed, { sheets })` rolls only speakers that have a 3D model. One model is enough, order does not matter, and a list with nothing usable counts as no list.
- Three more bits, to match the modelled bit case: 1.5 mm flat, Y0 and P2. No Stage 3 speaker needs them.
- Every seed up to 4294967295 can now be saved; before, large ones could not.
- `notes.remove(...)`: crossing out a line.
- The repair code is safe on the title screen, with old saves, and when another save is loaded in the middle of an action.
- **Fixed:** the power button of the Loudbar Pint and the Thudling 10 did nothing, because their sheets give it a longer name. Now tested on all 10 speakers. The Pint's power switch sits on its board, so it also works with the button ribbon out.

## Missing
- **Re-gluing a foam ring** (named in the contract, item 5). The sheets have no such fault: a torn driver is swapped for the donor's. The lead decided to leave it out.
- Broken microphones are not modelled, and look-alike plugs cannot go into the wrong socket.
- Sound: Stage 3 has none, so the API gives words (`scratchy`, `rattle`) to show.
- FUTURE HOOKs only: parts bin (Stage 4 stock), and speakers that come back from the customer.

## Requests to others
- **Core:** add `repair: {}` to `newState()`, call `repair.newGame(seed)` after `game.newGame()`, call `checkRepairState` when loading, call `update` every frame, and add `repair: repairTuning` to `src/config/start-values.js`.
- **UI:** use `tint`, not `danger`. Add a tint setting from 0.3 to 1. Never show `static_zap`.
- **Modellers:** compared so far: shells of the Big Puck, Square Loop, Nibble 2, Loudbar Pint and Bruiser II, boards of the Square Loop, Nibble 2 and Loudbar Pint. Still to compare: the Big Puck's board. The name rule is in `API.md` section 2.
  - Changed on my side: Square Loop back plate has 4 press-fit edges (was 3) and screws of 8 and 3 mm, Big Puck bracket screws are 6.6 mm (the sheets give no length).
  - Bruiser II: I had left out one of the five cables and had the drivers soldered to the board. The sheet and the model say all five unplug at the board. So a driver can now be swapped together with its cable, without an iron, although the sheet lists "solder in a new driver" as Tier 2.

## Claude's calls, change on request (for the decisions log)
- The Wedge 3 is left out of the starting jobs, because its battery is soldered. It can still be taken apart.
- Glue, toothpicks, cotton swabs, rubbing alcohol and a screw tray come from the house.
- Static does its damage silently, but the tint shows it building up. It only happens in dry air, mostly in winter.
- A customer's speaker cannot be kept.
- Glue and a washed board need a night to dry.

## Unsure
- **Feel:** forces, angles and the time to react (0.45 seconds rested, 0.25 when tired) are first guesses. Only a person with a mouse can judge them.
- **Length:** the scripted hand needs about 100 game minutes of hands-on time per job, under 2 real minutes. It already knows the fault, so a real player will take much longer. The job file's rough guide is 3 to 8 game hours.
- How much stronger or weaker parts are than each other is my estimate. The sheets give no numbers for that.
- **HawkScan was not run:** there is no API key, and these files have no web page or server to scan.
