# Stage 3 hand-off: device research agent

**Result:** 10 invented Bluetooth speakers from 5 invented companies, with 37 colour versions and 5 inside versions, each based on a real speaker. Self-check passes.

## Files
- `research/devices/bluetooth-speakers.md`: the readable sheets, with sources and realism checks.
- `src/data/devices/bluetooth-speakers.js`: the same data for the game (`bluetoothSpeakers`, `faultTypes`).
- `src/data/devices/bluetooth-speakers.check.mjs`: self-check.
- `src/data/names.js`: 5 companies and 10 models added. Nothing old was changed.

## How to test
Run `node src/data/devices/bluetooth-speakers.check.mjs` from the repo root. It should print a line that starts with `ok:`.
It checks required fields, names, sane numbers, that taking a speaker apart frees every part and screw exactly once, and that no real maker name is in the game data.

## Finished
- Specs, versions, look, real insides, screws, opening steps with risks, faults, repairs and part values for all 10.
- Every estimate is listed under `unverified` in the data, with the reason, and marked UNVERIFIED in the sheets.

## For the other agents
- **Best first models:** Square Loop (fewest parts), then Nibble 2 and Loudbar Pint. All three open with the starting kit. The Square Loop's driver is soldered, so it stays in until Tier 2.
- **Not as a first repair:** Wedge 3. Its battery is soldered, so the starting kit can open, clean and diagnose it but not replace the battery.
- **The starting screwdriver set needs these bits:** PH000, PH00, PH0, PH1, PH2 and T6 star. Without T6, the Nibble 2 cannot be opened.
- **Tweezers** are Tier 1 but not in the starting kit. Those steps also work with fingers or the pry tool, with more risk.
- **Performance agent (C16):** please confirm that 10 base models fit the Dell.

## Unsure
- No complete teardown was found for some deep parts: battery and driver of the Thudling 10, main board of the Rumble Loaf, battery of the Big Puck. Those steps are marked.
- The Big Puck is the weakest sheet: weight, battery size, driver size and price are estimates, and its listed size did not fit the photos.
- Second-hand prices are Claude's estimates. Very few real sales were found.
- Fault chances are guesses. No source gives real numbers.
- Some web pages were read only through search results, not opened. The source table says which.

## Decisions for the log (Claude's call, change on request)
- 10 base models, 5 companies.
- The cheapest speakers sell used for $8 to $19, partly under the $15 to $40 in `jobs/01-electronics-repair.md` Section 3.10, because they cost only $20 to $30 new.
- Real maker names are in the research file only inside source web addresses, and in the check file's forbidden list. If GitHub Pages serves the whole repo, those files can be opened by anyone.

## Legal flag
The names are parody and the looks are "inspired by". Claude is not a lawyer, and the names were not checked against trademark lists. Nate decides how close to go. "Hanker" and "Phony" are the closest to real names.

## Not done
- No security scan: this is fixed data with no web address to scan, and no scan key is set.
