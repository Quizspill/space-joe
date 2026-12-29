# Stage 2 report: Project manager (AGENTS.md C17)

Checked on `claude/stage-2-foundations` (11681a8). Nothing was built, edited or committed except this file.

## 1. Verdict
- Both Stage 2 hand-offs match their briefs (`src/CONTRACT-STAGE2.md`) and follow A8. No correction needs sending back.
- All five test files pass (clock, game, save, format, stats; exit 0).
- **Stage 2 is not finished (A9):** there is no Stage 2 review report, nothing was tested on the Dell, and `origin/main` is still at Stage 1 (34 commits behind). Nate's go-ahead to start Stage 3 applies only after review passes with no issues.
- I did not open the game in a browser or look at the screenshots. Behaviour claims below come from the agents' reports and the tests.

## 2. Hand-off checks

| Agent | Brief | A8 format | Notes |
|---|---|---|---|
| Core systems | Met: clock, 23:00 stop, sleep, calendar, start values, names file, save/export/import/migrations, hook slots, tests | Files, finished, missing, unsure, how to test: all present | Its open items 1 (UI merge), 2 (`resize`) and 3 (duplicate names) are now done in the code. Its item 4 (`FUTURE_HOOKS.md`) is done |
| UI (C5) | Met: style guide, title, HUD, pause, settings, import/export, day end, night, new day | All present ("missing" sits under "Not checked, or needs someone else") | Live 3D with the final version was only partly run, and those pictures were not looked at. Its `index.html` message restyle appears done (not viewed) |

Small deviations, none blocking:
- The no-WebGPU message names Chrome and Edge. A5 says no real brand names in the game. Needs Nate's yes or a reword (Q1).
- `src/data/names.js` TODO comments use old stage numbers (markets "Stage 5", town "Stage 6", shops "Stage 7"). New numbers: 4, 5, 6. Core agent.
- `FUTURE_HOOKS.md` says `electronics_skill` is written by "Skills system (Stage 2+)". No skills agent has run. Lead.
- `UI_STYLE_GUIDE.md` and the UI report mention Stage 5 (markets) and Stage 6 (town). Now 4 and 5. UI agent.

## 3. Loose ends to carry forward

| Item | Owner | When |
|---|---|---|
| Review agent run on Stage 2, then merge to `main` and push | Review, lead | Before Stage 3 builds |
| Dell test of Stage 2, the night scene first; gain of each sharpness step | Nate, C16 | Now |
| Below 4 fps the clock runs slow (0.25 s clamp) | C16 to watch | 3 |
| Driver reset, full disk, unsaved-close prompt, screen reader: not tested | Review | 3 |
| No HawkScan security scan (no API key) | Lead to accept or not | 2 |
| "Go to bed" moves to the bed (`STAGE 3` marks in `src/ui/night.js`, `menus.js`) | Core + UI | 3 |
| Night street drawing redrawn to match Joe's house, later the town; seasonal trees | UI | 3, then 5 |
| Phone frame inner wall removed; rebuild with chassis and insides; never show the phone open until then. The log says Stage 3, but phones are now repaired in Stage 4, so move it | Phone modeller | 4 |
| Phone sizes confirmed by device research; SIM hole lever | Research, phone modeller | 4 |
| Anti-aliasing method not chosen; texture memory (about 107 MB for one phone and mat) | C16, C9, PBR | 3 |
| No contact shading; lamp reflection blotchy on the screen | C9, PBR | 3 |
| C16 written suggestions and replies (C16): none recorded at Stage 1 | C16 | 3 |
| Holidays not stored; event system | C8 | Later |
| Payment app, town, shop, auction, scrapyard names still `null` | Lead/Nate | 4 to 6 |
| Name and logo checks: Mango, ZAPNADA, Owlsburg (Stage 1 N1 to N3) | Nate | Open |
| One save slot | Later | Not scheduled |

## 4. Updated stage plan

Reading used: the old stages 4 and 5 merge into the new Stage 4, so each later stage takes the number one lower than in CLAUDE.md section 6. The lead should correct this if "shifted up by one" meant otherwise.

| Stage | Content | Status |
|---|---|---|
| 1 | Dell test, library choice | Done |
| 2 | Foundations | Built; review and Dell test open |
| 3 | Garage, bench, Tier 1 starting tools, house and bed, first repair device (Tier 1 Bluetooth speakers, real insides): hands-on repair, skippable steps, red warning tint, tired hands | Next |
| 4 | Every repairable model (all tiers) with all variations; Marketplace and e-Buy screens and chat; parts stock, scrapping, tools and tiers. The whole find, buy, repair, sell loop; bought items appear in the garage; no leaving the garage | Planned |
| 5 | Town: layout first, then buildings and street detail; free roam on foot and bike | Planned (needs town name and layout) |
| 6 | Shipping trips, FedUp Express depot, auction house, parts shops | Planned |
| 7 | Remaining jobs in job-file order | Planned |
| 8 | Cross-job links, events and variety, polish, Dell performance pass | Planned |

Each stage ends with Nate's yes (Stage 3 starts automatically after a clean Stage 2 review).

Stage 4 is very large. I suggest the lead splits it into reviewable sub-stages: 4a models and variations by tier, 4b parts, scrapping, tools and skill gating, 4c markets and chat, 4d the joined loop. Stage 4 shipping of sales (e-Buy costs, labels) also needs a ruling, since the depot trip is Stage 6 (Q9).

## 5. Stage 3 task list, in order

| # | Task (one agent each) | Needs | Done when |
|---|---|---|---|
| 0 | Review agent passes Stage 2; merge and push | none | No open issues |
| 1 | Device research (C18, already running): Tier 1 speaker sheets with variants, internals, connector types, fault list, sources, counts and realism checks | none | Sheets delivered to PM; names added to the names file |
| 2 | Lead: `src/CONTRACT-STAGE3.md` (file owners, part naming, scene and interaction interfaces, speaker arrival, parts supply, save changes). Questions Q2 to Q8 answered first | 1 | Contract written |
| 3 | PBR agents 1 and 2 with lead: extend `STYLE_GUIDE.md` for speakers, tools, room | 1 | Modellers have UV and texel rules |
| 4a | Audio gear modeller(s), category 6: speaker shells, grilles, membranes, drivers, passive radiators, fault states | 1, 3 | Every touchable part is its own model |
| 4b | Boards and components modeller(s), category 8: main board, charge port board, battery, connectors, screws | 1, 3; agree fit with 4a | Real insides match the sheets |
| 4c | Hand tools modeller, category 9 (with C3): screwdriver set and bits, pry tool | 3 | C3 and category 9 get a non-overlapping list from the lead |
| 4d | Multimeter: category 10 (test gear) or C3, lead picks | 3 | Readable display, probes |
| 4e | Workbench, garage, house, bed, lamp, table: category 11. No C15 work (town name still open) | 2, 3 | Garage and house are walkable |
| 5 | PBR 1 and 2 texture from the PM queue as each model is reported ready (no fixed split; one agent per model) | 4a to 4e, continuous | Every model textured |
| 6 | Core systems agent: walking and camera, garage/house/bed, speaker spawn, tiredness feed, save migration | 2 | Tests pass; can start beside task 4 |
| 7 | Repair mechanics (C4): screws, clips, pry, unplug, lift, test with multimeter, replace, reassemble; no skip button; failures, red tint, tired hands | 2, 6; early work on part names, final on 4a to 4d | Each Stage 3 failure can happen, with a warning first |
| 8 | UI agent (C5): bench view screens, repair notes sheet, tool picker, red tint overlay, sleep at the bed; redraw night street | 2, 7 interface | Matches style guide |
| 9 | Lighting and rendering (C9): garage, house, lamp, night and day | 4e, 5 | Looks right on the Dell |
| 10 | Performance and optimisation (C16): measure bench and garage, written suggestions and replies | From task 4 onward | Dell result recorded |
| 11 | Future-hooks (C11): repair history, devices repaired, tools owned and condition, discoveries | 6, 7 | `FUTURE_HOOKS.md` correct |
| 12 | Review agent (C13), then PM stage report | All | Passed; merge and push |

Characters modeller (category 15): only if Joe's hands are shown (Q7). Dialogue, market, events, skills agents: not in Stage 3 as planned (Q8).

Critical path: 1, 2, 3, 4a/4b, 5, 7, 12. Task 1 is running ahead of the Stage 2 sign-off; it is research only, so no conflict unless the lead reads A2/C17 "no stage starts early" strictly.

## 6. Open questions

For Nate:
- **Q1.** May the no-WebGPU help message name Chrome and Edge?
- **Q4.** Speaker repairs need replacement parts, and parts stock is Stage 4. Where do they come from in Stage 3, and do they cost money?
- **Q5.** There is no market in Stage 3. How does a broken speaker arrive, what happens after the repair, and is money paid?
- **Q6.** The starting kit (3.5) has no tweezers, magnetic tray or tape, but the Tier 1 tool table does. Does Joe start with them? (The lost-screw failure depends on the tray.)
- **Q7.** Show Joe's hands, or only the tools touching the device (3.14 allows "hands or tool contact")?
- **Q9.** In Stage 4, how are sales shipped while Joe cannot leave the garage?
- **Q10.** Red tint (still [OPEN] in 3.8b): does strength depend on skill or tools, can it be turned off, which failures use it? Also how far injuries go.

For the lead (ask Nate if unsure):
- **Q2.** The starting kit has no soldering iron (Tier 2). Speaker charge ports and drivers are often soldered. Research must pick plug-in designs where truthful, or mark those faults as not fixable until Stage 4.
- **Q3.** New repair state changes the save format after saves exist. CLAUDE.md says tell Nate first; add a migration.
- **Q8.** No agent owns walking/camera controls or sound (warning signs include sound). I assigned walking to core; sound needs an owner. Skills (C7) is absent, so tint clarity cannot vary with skill yet.
