# Decisions log

Every choice Claude made that the spec files did not settle. Format: date, what, why. All are "Claude's call, change on request" unless marked otherwise.

## Stage 1 (Dell test)
- 2026-12-29: Spec files copied into the repo root unchanged (same folder layout as the zip) so every future session reads them. Game code lives in `src/`, libraries in `vendor/`, art files in `assets/`. Claude's call, change on request.
- 2026-12-29: Both candidate libraries are VENDORED (copied into the repo) instead of loaded from a CDN: three.js r188 (MIT licence) and Babylon.js 9.40 (Apache 2.0 licence), plus Babylon's two shader-converter tools. Why: the game then never breaks if a CDN changes or goes down, and no build step is needed. The library that loses the test is deleted from the repo at the start of Stage 2. Claude's call, change on request.
- 2026-12-29: Studio lighting uses one free HDRI, "Studio Small 09" from Poly Haven (CC0 licence: free for any use, no credit needed), 1k size. Claude's call, change on request.
- 2026-12-29: The Stage 1 test model is a modern smartphone (outside only, very detailed) of the invented brand "Mango" (Nate's own example name from AGENTS.md C18). Why: phones are the first repair device (Stage 3), so the test is close to the real load. The full device sheet (research agent) and the real insides come in Stage 3; this test model is not a final game asset until it passes that stage. Claude's call, change on request.
- 2026-12-29: The test page is a developer tool, not a game screen, so the UI agent does not build it in Stage 1; the performance agent does. The UI agent's shared style guide starts with the first game screens. Claude's call, change on request.
- 2026-12-29: The Project manager agent checks the Stage 1 hand-offs against their briefs at the end of the stage (with the review agent), instead of running a task board for a five-task stage. It runs the full plan from Stage 2. Claude's call, change on request.
- 2026-12-29: Subagents run on Opus for demanding work (models, textures, rendering, review) and Sonnet for lighter work (Nate's instruction, Dec 29, 2026). [DECIDED by Nate]
- 2026-12-29: The Opus helpers (modeller, PBR, rendering, later review) run as separate cloud sessions pinned to Opus 5.6, because the in-session helper tool only offered Opus 5.5. Each one works on its own branch (`claude/stage-1-model`, `claude/stage-1-pbr`, `claude/stage-1-render`) and the lead merges them into `claude/stage-1-dell-test`. Lighter helpers (Sonnet 5.6) run inside the lead session. The first three Opus 5.5 helpers were stopped and their half-done files deleted. Claude's call, change on request.
- 2026-12-29: Nate: "whatever happens it just gets pushed and merged to github pages for me to test". Each finished stage is merged into `main` and pushed, so GitHub Pages (main branch, root folder) serves it. [DECIDED by Nate]
- 2026-12-29: Known limit of the Stage 1 phone (modeller report): the inside wall of the frame was removed (hidden faces that caused stray lines). Stage 3 must rebuild it with the real chassis and insides; until then the phone is never shown opened. This is a Stage 3 task, not a future hook (both are Part 1), so it is logged here and not in FUTURE_HOOKS.md. Claude's call, change on request.
- 2026-12-29: The fine print on the phone's back says "Designed by Mango in Owlsburg" and the mat print uses the invented brand "ZAPNADA". These are invented names; they are not the town's name (still to be chosen in the town stage). When the central names file exists (Stage 2), both go into it, and if the town gets a different name the print is updated to match. Claude's call, change on request.
- 2026-12-29: "Least code" on the results screen counts each library's own scene file (three.js 153 lines, Babylon.js 184). The shared helper `src/render/shared.js` (108 lines) is used by both equally, so it is left out of the comparison. Claude's call, change on request.

### LIBRARY DECISION (Stage 1 result, measured on Nate's Dell, 2026-12-29)
**three.js (r188, WebGPU) is the game's rendering library.** Measured on Nate's Dell Inspiron 16 (Intel Gen-12LP, Chrome 159, drawing size 1920 x 1032), 16 runs, each 2 s warm-up + 8 s measured:
| Test | three.js | Babylon.js |
|---|---|---|
| 1 phone, no AA | 60.0 fps (1% low 59.2) | 60.0 fps (1% low 58.8) |
| 1 phone, 4x MSAA | 60.0 (59.2) | 60.0 (59.2) |
| 16 phones (4.1 M triangles) | 60.0 (59.2) | 60.0 (59.2) |
| 49 phones (12.5 M triangles, 4,216 draw calls) | **43.0 (29.9)** | 29.2 (20.0) |
| Load time, 49 phones | 1.67 s | 3.02 s |
| Scene code | **153 lines** | 184 lines |
| Download (compressed) | **0.84 MB** | 2.02 MB |
Both hold the screen's 60 fps cap up to 16 phones; under heavy load three.js is about 47% faster, and it also needs the least code and the smallest download, so it wins on both of Nate's rules (best frame rate, least code). The Dell meets the 30 fps target with a large margin for the bench scene. Babylon.js and its shader tools are removed from the repo at the start of Stage 2 (switching back later would be hard to undo, so tell Nate first). Decided by measurement, per CLAUDE.md section 4.

## Stage 2 (Foundations)
- 2026-12-29: Main character name: **Joe Hartley** ("Joe"), taken from the repo name "space-joe". His look is designed by the characters modeller when he first appears on screen. Claude's call, change on request.
- 2026-12-29: Clock: day starts 07:00, awake hours end 23:00 (16 hours). At 23:00 the clock stops ("too tired") and only going to bed (and later walking) is allowed. Clock pauses in every menu, when the tab is hidden and when the window loses focus. Each step is clamped to 0.25 s so a freeze never jumps time. Claude's call, change on request.
- 2026-12-29: Bed can be used from 20:00 (START VALUE). Until the house exists (Stage 3), "Go to bed" is offered in the day-end prompt and the pause menu. Claude's call, change on request.
- 2026-12-29: Calendar: day 1 = Monday 7 June 2027 (START VALUE), real weekdays, northern-hemisphere meteorological seasons. Holidays come with the event system. Claude's call, change on request.
- 2026-12-29: Food cost ($5 START VALUE) is paid at the start of each day; if Joe has less, it is skipped and noted (no debt, no game over). Claude's call, change on request.
- 2026-12-29: Save: IndexedDB, one slot, saveVersion 1 with a migrations file; autosave on sleep, every 2 game hours, on tab hide and on "Save now"; export and import JSON with checks. Claude's call, change on request.
- 2026-12-29: The game loop, clock, saving, config and names files have no named agent in AGENTS.md, so a "core systems agent" (Opus 5.6) builds them, under the same rules as every agent. Claude's call, change on request.
- 2026-12-29: The UI agent (C5) starts the shared UI style guide and the HUD, title, pause, save and settings screens in Stage 2, because the stage order in CLAUDE.md (newer) needs them before the markets (Stage 5). The market screens remain its first full screen set. Claude's call, change on request.
- 2026-12-29: The speed test moves to `bench/` (three.js only) and stays as the performance agent's measuring tool for the Dell. Claude's call, change on request.
- 2026-12-29: Nate: "whenever the sg 2 is done if no issues start stage 3". When Stage 2 passes review with no issues, it is merged to Pages, reported, and Stage 3 starts without waiting for another yes. [DECIDED by Nate]
- 2026-12-29 (core systems agent's calls, accepted by the lead): working game title "Space Joe" (no file gives a title; Nate may choose another); food is first paid on the morning of day 2; "Quit to title" saves first; only one browser tab can run the game at a time (two would overwrite each other's saves); a damaged save falls back to the previous save and is kept aside, never deleted; the no-WebGPU message names Chrome and Edge as help text. Claude's call, change on request.
- 2026-12-29 (UI agent's calls, accepted by the lead): game UI look is dark repair-mat green with one amber "Kapton tape" accent; typeface Barlow (SIL Open Font Licence, stored in the repo); errors use orange because pure red is kept for the repair warning tint; at 23:00 the prompt's keyboard focus starts on "Not yet" so a stray key cannot send Joe to bed; the street in the night/sleep scene is a drawing, to be redrawn to match Joe's real house (Stage 3) and the town (Stage 6). Claude's call, change on request.
