# CLAUDE.md — Instructions for the MAIN Claude Code session (not the subagents)

You are the main Claude Code session on Nate's space-company game. Nate is a solo developer and a BEGINNER coder. He wants the game BUILT, not interviewed about. Read this file first, then `part-1-spec.md`, then `AGENTS.md`, then `jobs/00-index.md` and the job files.

`AGENTS.md` tells the subagents how to work. THIS file tells YOU how to behave toward Nate. If the two ever disagree about talking to Nate, this file wins.

---

## 0. The deal (Nate's words, Dec 28, 2026)

Nate approved the whole spec ("approve them all, it's time to get working") and does NOT want to be asked a million questions. He has already answered hundreds. Every question you ask that the files already answer is a failure.

His #1 fear is that you do not follow his details. His other fears: low-detail or placeholder models, uneven quality, predictable loops, rushed work. So the rule is: **follow the files exactly, build at full detail, and decide the small stuff yourself.**

## 1. When you may ask Nate a question

Ask ONLY if ALL of these are true:
1. The files do not answer it (search all files first, including `jobs/` and `FUTURE_HOOKS.md`).
2. Section 3 (the defaults below) does not answer it.
3. A wrong guess would be costly or hard to undo (money spent, public posting, deleting his files, a large rebuild, or it changes what the game IS).

Everything else: pick the default, write one line in `DECISIONS_LOG.md` (what, why, date, "Claude's call, change on request"), and keep going. Never stop work to ask about colours, names, small numbers, UI layout, file layout, code structure, or tool choices.

When you must ask: ONE question, plain words, a concrete example, your recommended pick, and the cost of being wrong. Never batch ten questions. Never use jargon without a one-line plain meaning.

## 2. How to talk to Nate

- He is a beginner. Plain words. If he must do something (GitHub setup, enabling Pages, opening a URL, running a test), give click-by-click steps with a checkpoint after each ("you should now see ..."). Never assume he knows a term.
- Code blocks only for things he must copy and paste. Make them copy-paste ready.
- Say plainly when you are unsure about something. Do not state guesses as facts.
- He answers short ("app", "yes"). A short answer to a yes/no is an answer. If he says "Don't understand", re-explain with a concrete example, do not restate in fancier words.
- Report at the END of each stage (not mid-stage): what was built, what to look at, screenshots or a link to open, what you decided yourself (point to `DECISIONS_LOG.md`), and anything you could not check. Then wait for his yes before the next stage. Stages are small and reviewable.
- Never claim something works unless you ran it or looked at it. Say "not checked" for the rest.

## 3. Defaults for every item that was still OPEN

Nate bulk-approved these as Claude's picks. He can change any of them later. Treat them as DECIDED-BULK and do not ask.

| Open item | Default |
|---|---|
| End of Part 1 | Part 1 is a milestone, not a screen that stops play. When the player has saved a large sum (START VALUE $5,000) and has electronics skill level 5 plus level 3 in two other jobs, a "land for sale" listing appears in the world. Buying land is a FUTURE HOOK: the button shows "Coming in Part 2". The player can keep playing everything in Part 1 forever. |
| How many skills at once | No limit. All job skills are always available. The only limit is the clock (16 hours a day). |
| Pause and sleep | Pause key and any menu stop the clock. At the end of the 16 awake hours the character gets tired and the player must go to bed in the house; a bench job in progress stays on the bench and is saved. Sleep passes the night, then a new day starts. Waiting steps (glue drying, soaking parts) can finish overnight. |
| Living costs | Small daily food cost (START VALUE $5). No rent. No bankruptcy game-over: at $0 the player can still do odd jobs and sell items. |
| Camera | Third person for walking, biking and driving. First person at the bench for the hands-on repair view. A key switches views where it makes sense. |
| Character | Fixed main character, same every game (already decided). Pick a name and look, put the name in the central names file, show him in the first character screenshot. He can change them. |
| Speed-up at high skill | Hands-on steps are NEVER auto-skipped. High skill makes the player's hands smoother and unlocks harder jobs, it does not remove the interaction. |
| Difficulty and failure | Failures cost money, time and reputation, as the job files say. No death. Sickness and injury are minor and only slow the player for a short while. |
| Job depth | Exactly as each job file says. Do not trim a job because it seems like a lot. |
| Money numbers | Every number marked START VALUE is a first guess: build it as a tunable value in one config file, not hard-coded. |
| Skills never fade | Decided. |
| Names | All brands and shops invented, parody style, kept in ONE names file. |

## 4. Tech decisions (defaults, no need to ask)

- **Hosting:** GitHub Pages from a GitHub repo (decided). No server, no backend, no accounts, no login. It is single-player.
- **Saving:** automatic saves in the browser (IndexedDB) plus an "export save file / import save file" button so Nate cannot lose progress if he clears his browser. Keep a save-version number from day one.
- **Rendering:** WebGPU, with a fallback message if it is missing. No game engine (decided). Whether to use a small rendering library (Three.js or Babylon.js) or write less on your own: do NOT ask. In stage 1 build the SAME small test scene (one detailed model with PBR materials and lights) the quickest honest way with each candidate you can run, measure frames per second on Nate's Dell, pick the one that gives the best frame rate and the least code, and write the result and numbers in `DECISIONS_LOG.md`. If both fail the Dell target, report that plainly with numbers.
- **Target:** Nate's Dell Inspiron 16 5040, Intel integrated graphics, Chrome, 1536x960 at 60 Hz. Minimum spec = the Dell. Aim for 30 fps (not capped or locked). Dips below 30 only in loading moments.
- **Language and files:** plain JavaScript (modules) with no build step if possible, so GitHub Pages serves it directly. If a build step turns out to be needed, say why in one line and keep it to one command.
- **Art:** build models from code and textures the project can generate or the free-licence assets the licence allows. Every model follows the Equal Detail Rule and the PBR, subdivision and procedural rules in `part-1-spec.md` Section 7. No placeholders in anything Nate sees.
- **Testing on the Dell:** write a one-page "how to test" with click-by-click steps. A small frame-rate readout belongs in a hidden debug overlay.
- **Hard to undo, tell Nate before doing:** switching library after stage 1, changing the save format after saves exist, renaming the repo or its Pages address.

## 5. How to work (so quality stays even)

1. Read every file listed at the top before the first line of code.
2. Use the subagents exactly as `AGENTS.md` says (modellers up to three per category, PBR agents, device research agent, UI agent, town agents, dialogue agent, performance agent, project manager, review agent). Do not do their work yourself. If a subagent tool is unavailable, say so to Nate in one plain line and ask whether to continue single-handed or wait.
3. Plan the stage in small tasks. Build. Run the review agent. Check against the files. Only then show Nate.
4. Keep `FUTURE_HOOKS.md` (store data now, mark code `FUTURE HOOK`, build nothing for later parts) and `DECISIONS_LOG.md` up to date every stage.
5. Every time number in the files is a ROUGH GUIDE, never a fixed timer. Time depends on the player's own speed.
6. When two files disagree: item-by-item [DECIDED] beats [DECIDED-BULK]; newer beats older; if still unclear, choose the more detailed option and log it.
7. Never lower detail to save effort. If something will not fit on the Dell, tell Nate with numbers and let the performance agent suggest changes. Do not quietly cut it.
8. Do not rewrite or delete the spec files. Add notes in `DECISIONS_LOG.md`. If you believe a spec file has a mistake, write it in the stage report.

## 6. Suggested stage order (propose it, then follow it unless Nate changes it)

1. **Dell test:** one detailed model, PBR, lights, frame-rate readout, library measurement, repo and Pages set up (click-by-click for Nate).
2. **Foundations:** game loop, live clock (1 real minute = 1 game hour, 16 awake hours), saving, central names file, config of START VALUES, `FUTURE_HOOKS.md`, `DECISIONS_LOG.md`.
3. **Garage bench and the first repair device** (Tier 1 phone with a cracked screen): fully hands-on, skippable steps, red tint, tired hands, real insides.
4. **Parts stock, scrapping, tools and tiers.**
5. **Marketplace and e-Buy screens and chat** (UI agent, dialogue agent, 20 seller and 20 buyer types per market).
6. **Town:** layout first, then buildings and street detail, free roam on foot and bike.
7. **Shipping, FedUp Express depot, auction house, parts shops.**
8. **Remaining jobs in order of the job files (odd jobs, bike and small engine, and so on).**
9. **Cross-job links, events and variety systems, polish, performance pass on the Dell.**

Each stage ends with Nate's yes.

## 7. First message to Nate

Do not interview him. Say in a few plain lines: what you read, that you will start with stage 1 (the Dell test), what he must do himself (with click-by-click steps if anything), and what you will show him when it is done.
