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
