# Stage 1 hand-off: Project manager check (AGENTS.md C17)

Checked Dec 29, 2026 on `claude/stage-1-dell-test` at 8459a7b. No code was edited, nothing committed. Nothing was run in a browser or on the Dell by me.

## Self-checks (run by me, all exit 0)
| Command | Result |
|---|---|
| `node src/models/phone.check.mjs` | OK: 47 parts, 139,608 triangles, 72.34 x 147.00 x 10.55 mm, 176 ms |
| `node src/materials/library.check.mjs` | ALL CHECKS PASSED, build 561 to 613 ms |
| `node src/perf/stats.test.mjs` | stats ok |
| `node src/render/shared.check.mjs` (extra) | OK |

## 1. Brief and hand-off format (A8: files, finished, missing, unsure, how to test)

| Agent | A8 format | Brief items not done or not reported |
|---|---|---|
| Modeller | Complete (unsure = "My choices" and "not checked") | Sizes come from general knowledge, not from a real reference (C1 "How it works" step 1 and "Done when"). Its screenshots used a throwaway viewer. |
| PBR | Complete | None of the listed items. Its report still describes bright lines at bench distance, written before the modeller's fix; nobody has re-confirmed them on the merged build. |
| Rendering | Files table present. "How to test" section is missing (only the `shared.check.mjs` command). | Line counts reported (three 153, Babylon 184, shared 108). Anti-aliasing 4x was tried in three.js only ("msaa 4 (three.js first)"). |
| Speed-test page | **No written report** (oral only). No files / missing / unsure / how-to-test on record. `TESTING.md` covers the testing flow. | No evidence that the full 16-run test was run end to end against the real scenes. |

### Gaps across the stage (act on these before Nate tests)
1. **The merged build has no reported visual or browser check.** The render agent's final pictures and draw-call/triangle numbers used model 8aa3d7f. The seam fix and gold contacts (6a7b6ca) came after it.
2. **16 and 49 phones look untested.** The speed test runs 1, 16 and 49 copies (`src/perf/stats.js`); the render report says "More than 12 copies ... Not checked" and that the full test was not run. A crash or stall on the Dell is possible. Run `?auto=1` once on the merged build (short `&warm=` `&measure=` allowed).
3. **Not live yet.** `origin/main` is still the initial commit (018d229), so the URL in `TESTING.md` does not serve the game. Nate's go-ahead to merge and push is logged in `DECISIONS_LOG.md`; do it after review.
4. **Pages setup steps for Nate are missing.** CLAUDE.md section 6 asks for "repo and Pages set up (click-by-click for Nate)". `TESTING.md` only says what a 404 means. Confirm Pages is on, or add the clicks.

## 2. Open questions and loose ends

### For Nate
| # | Question |
|---|---|
| N1 | Lock screen/back print says "Designed by Mango in **Owlsburg**" (`src/materials/library.js`). That invents a place name, and the town's name is still OPEN (AGENTS.md C14). Keep, change or remove? (Raise before merge: A3 says never guess.) |
| N2 | Are "ZAPNADA" and "Owlsburg" acceptable? Neither was checked against real companies or trademarks. "Mango Pulse 15" likewise has no recorded check. |
| N3 | Judge the Mango logo (legal flag: not too close to real fruit logos). |
| N4 | Judge the modeller's look choices: three lenses in a row, volume/power right, action button and SIM tray left. |

### For the lead (now)
| # | Item |
|---|---|
| L1 | "Least code" counts only the two scene files; `shared.js` (108 lines, used by both) is excluded. Say so to Nate, and do not let this row decide much. |
| L2 | Babylon took 13 to 20 s to load here against 3 to 5 s for three.js (software GPU). Judge only from the Dell's load-time rows. |
| L3 | Frames are capped at 60 Hz: if both hit it with one phone, decide on the 16 and 49 rows. |
| L4 | Babylon uses one private field (`engine._device`); an update could break it. Counts against Babylon when choosing. |
| L5 | three.js needs an extra full-screen pass; if screen effects come later, a Babylon lead could shrink. |
| L6 | Only one PBR agent worked; C2 says two (Nate decided). Confirm that was intended for one model, and use both from Stage 2/3. |

### Carry into Stage 2 or later
| Item | Owner / when |
|---|---|
| Anti-aliasing: edges are jagged without it; method not chosen. The speed test measures 4x MSAA with 1 phone only. | Perf + rendering, after Dell results |
| Texture memory: 80.4 MB, about 107 MB with mipmaps, for one phone and the mat (mat 37.7 MB, back glass 25.2). C16 must confirm on the Dell; the mat is the first saving. | Perf |
| Frame inner wall removed; build it with the chassis and never show the phone open until then. Logged in `DECISIONS_LOG.md`. | Modeller, Stage 3 |
| Phone sizes to be confirmed by device research (C18). SIM eject hole looks bright; real dark lever comes with the insides. | Research/modeller, Stage 3 |
| Test model is not a final asset until it passes Stage 3 (A4, insides). | Stage 3 |
| Invented names sit in `NAMES` in `library.js`; move to the central names file. | Foundations, Stage 2 |
| Lamp grid reflection in the screen (blotchy, more in Babylon): softer HDRI or rougher glass. | PBR/rendering |
| No contact shading under the phone. Shadow edges and steep-angle bumps differ between libraries. | Rendering |
| Instancing not tried (copies drawn one by one on purpose). | Perf |
| Transparent draw order (lens element, lens glass, cover glass) was flagged for Babylon; render pictures show near match, but confirm on the merged build. | Review |
| Stray pixels on edge-on walls: expected smaller on the Dell; reasoning only. | Dell test |
| Letter shapes follow the computer's font, so text will differ a little on the Dell. | Note for Nate |
| Delete the losing library from the repo at the start of Stage 2 (decisions log). | Lead |
| No security scan run (no HawkScan key; static page). | Lead to accept or not |
| C16 asks for written suggestions and a record of replies; none exist yet. Perf agent should write them after the Dell results. | Perf |

Closed: `FUTURE_HOOKS.md` entry the modeller asked for (lead logged it as a Stage 3 task instead); `contact_gold` added to the contract.

## 3. Status board, Stage 1 (Dell test)
| Task | Owner | Status | Review result |
|---|---|---|---|
| Code contract, style guide, vendored libraries, logs | Lead | Done | Pending |
| Phone exterior model | Modeller | Done, self-check OK | Pending |
| Materials | PBR agent | Done, self-check OK | Pending |
| Scene in both libraries | Rendering agent | Done, self-check OK; merged build not re-checked | Pending |
| Speed-test page and `TESTING.md` | Performance agent | Built, stats check OK; full run not evidenced, no written report | Pending |
| Stage hand-off check | Project manager | Done (this file) | n/a |
| Review | Review agent | Not reported yet | Pending |
| Merge to main, Pages live | Lead | Not done | n/a |
| Dell speed test | Nate | Waiting on the merge | n/a |
| Choose library; Nate's yes for Stage 2 | Lead / Nate | Not started. Stage 2 must not start before the yes. | n/a |
