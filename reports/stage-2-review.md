# Stage 2 review (review agent, C13)

Reviewed: `claude/stage-2-foundations` at 11681a8. I built none of it.

## Verdict: SEND BACK (small, saving only)
Every item in the contract is there and works, and the screens look finished. But I found two ways a whole saved game can be lost (findings 1 and 2), and closing the tab does not always save (finding 3). `CLAUDE.md` section 4 says Nate must not be able to lose progress. All three are core systems fixes in `src/core/save.js`, `src/core/game.js` and one check in `src/ui/menus.js`. Only those fixes need another look. The rest of the stage passes, and findings 4 to 13 do not have to hold up Stage 3.

## Must fix before Stage 3

**1. One failed read of the browser's storage lets "New game" replace the save without asking.**
- Where: `src/core/save.js:97-101` and `:122`, `src/ui/menus.js:131`.
- Seen: I saved a game with $1,000 and made the storage fail once on the next page load. The title showed "Saving is off" and no Continue. New game asked nothing. Storage then worked again, and after two saves both the save and its backup were the new $100 game. The $1,000 game was gone.
- How likely: rare. It needs a temporary storage error.
- Against: contract "ask before replacing the current game"; `CLAUDE.md` section 4.
- Fix: when `available` is false, look again before New game (and before an import) and ask the usual question if a save turns up. In `write()`, if the first look at the slot happens there and finds a save, do not overwrite it silently.
- Owner: core systems agent, with the UI agent for the question.

**2. The game never checks what it saves, so one wrong value from later code destroys the save and its backup.**
- Where: `src/core/save.js:120-125`. Loading is strict (`src/core/state.js:53-82`), writing is not.
- Seen: I put a plain word into the `inventory` list. Two saves both reported success. After a reload neither could be read, and the title offered only New game.
- How likely: nothing in Stage 2 writes a bad value. Stage 3 starts filling these lists, so this is the moment to close it. Text over 500 characters or a `NaN` would do the same.
- Against: "no data-loss path in saving".
- Fix: run `unpackSave(current, config)` before writing. If it fails, keep the old save, log the error and send `saveerror`. The `saveerror` text needs its own wording, because today it always blames the browser. Add a test.
- Owner: core systems agent.

**3. Closing or reloading the tab does not always save.**
- Where: `src/main.js:65-69`, `src/core/save.js:37`.
- Seen: the save starts as the page closes, but sometimes the page is gone before it finishes. With several browsers running at once, 5 of 8 page exits lost it. On a calmer computer, 1 of 20 did. A log showed the write opened and never completed. I did not test real Chrome on the Dell.
- What is lost: play since the last autosave, at most 2 real minutes. A new game is not saved at all until 09:00, so all of it can go.
- Against: contract "Autosave: ... when the tab is hidden". `reports/stage-2-core.md` says progress survived a reload without a manual save. That is true only most of the time.
- Fix: save right after New game, and also when the window loses focus. From Stage 3, save after each important moment (a sale, a finished repair step). `durability: 'strict'` may slow the last write: with `relaxed` I saw 20 of 20 saved against 19 of 20, too few runs to prove it.
- Owner: core systems agent.

## Should fix, does not hold up Stage 3

**4. A save from a newer version is called "damaged", and an older one opens instead.** `src/core/save.js:105-114`, `src/ui/menus.js:128`. If the browser still holds an old copy of the page, Continue opens the backup and the next save replaces the newer one. The newer one is kept as `slot1_unreadable`, but see finding 5. Harmless while there is only save version 1. Fix it before version 2 exists: on a newer version, stop and say "reload the page". Owner: core systems agent.

**5. "A copy of it is kept" gives the player no way to get the copy.** `src/ui/menus.js:112`, picture 09. Nothing in the game can export `slot1_unreadable`. Add an "Export the damaged save" button. Owner: UI agent, with a small core function.

**6. Two START VALUES are outside the config file.** `src/ui/hud.js:5` has the hours when Joe looks "Getting tired" (21:00) and "Very tired" (22:00) as fixed numbers. `CLAUDE.md` section 3 and the contract want these in `src/config/start-values.js`. I found no others. Owner: UI agent.

**7. Full-screen messages look like a plain web page.** `index.html:17-18`, picture 10: "Loading", "This browser cannot show the game", "The game is already open in another tab". They use the browser's default font and colours, not `UI_STYLE_GUIDE.md`. "Loading" is the first thing Nate sees. "Reload this page" should be a button. Owner: core systems agent, with the UI agent's classes.

**8. Damaged-file messages use code words.** `src/core/state.js:54`, picture 08: `"state.money" is missing or has the wrong kind of value`. The contract asks for plain words. Say "This save file is damaged and cannot be loaded. Try another file." and put the detail in the console. Owner: core systems agent.

**9. `TESTING.md` covers only the Stage 1 speed test.** Nate needs click-by-click steps for the game: New game, Esc, F3, "Jump to 22:55", bed, save, reload, export, import. `CLAUDE.md` sections 2 and 4. Owner: lead.

## Small
**10.** When the window loses focus the clock stops, but nothing says so (picture 11). A beginner may think the game froze. A small "Paused, click to go on" would do. Owner: UI agent.

**11.** The game's own export can in time pass the 5 MB import limit (`src/config/start-values.js:19`). One money change adds about 180 bytes, so roughly 29,000 of them reach it. Stock and repair history will add more. Keep an eye on it from Stage 4. Owner: core systems agent.

**12.** An edited file can carry a date after the year 9999 and is accepted (`src/core/state.js:88`). Nothing crashed in the question card. I did not play on from it. Limit the year. Owner: core systems agent.

**13.** Stage numbers are out of date since Nate changed Stage 4: the TODO notes in `src/data/names.js:29-47` and `UI_STYLE_GUIDE.md` section 12 still say markets are Stage 5. Owner: lead.

## What I checked myself
Headless Chromium, 1536 x 826 at 1.25, served under `/space-joe/`. **Live 3D:** title, HUD, pause and settings. **The rest ran with the 3D scene blocked on purpose**, because software drawing is too slow to play. That is why some pictures have a dark background and the "3D picture could not be shown" message. That message itself works.

| Check | Result |
|---|---|
| Title, New game, Continue with day and money | works |
| Clock rate | 1.001 game minutes per real second over 10 s |
| Esc pause, and Esc pressed 8 times fast | clock stands still, never stuck |
| 5 second freeze | adds under 0.5 game minutes, no jump |
| F3, Skip 1 hour, Jump to 22:55 | works (can show 22:56 if some seconds of a minute had passed) |
| 23:00 stop, prompt, "Not yet", Go to bed | works, the focus starts on "Not yet" |
| Night, any key skips, new day | day 2, 07:00, $5 food, $95 |
| Not enough money for food | skipped, $3.50 stays, said in plain words |
| Save now, reload 5 times, Continue | works |
| Export, then import with the question | works |
| 15 bad import files (wrong type, wrong shape, damaged date, newer version, over 5 MB, very deep) | all refused with a reason, no crash |
| Quit to title | saves first |
| Picture sharpness while playing | draws 1920, 1536 and 1152 pixels wide |
| Storage blocked | game runs, says saving is off, warns before quitting |
| Damaged newest save, both saves damaged | backup opens; message shown |
| Second tab, no WebGPU | each shows its message |
| Outside requests, missing files | none seen |
| Node tests and checks (8 files) | all pass |

**Rules:** no real brand names in the game's text (Chrome and Edge appear as help text, already logged). Invented names come from `src/data/names.js`; the only copy is the page title in `index.html:6`, which `main.js` replaces. Paths are relative. All 13 hook slots exist and are marked, and no future system is built. I found nothing that breaks a [DECIDED] rule apart from the findings above.

**Quality:** the screens are even with each other and hold up next to the Stage 1 phone. The night and morning street is well made. The backdrop phone's lock screen shows "Tuesday 14 October 10:24" while the game says Monday 7 June. It leaves with the garage in Stage 3, so I would not fix it.

## Not checked
Nate's Dell, real frame rates, real window switching, a full disk, a graphics driver restart, a screen reader, and the browser's own question before closing an unsaved game. The live 3D scene behind the 23:00 card was not looked at. No security scan was run.

## Changed by me
`FUTURE_HOOKS.md`: two wrong line numbers for `game.js` (169 and 96, now 90 and 17). `TESTING.md`: the last line still talked about two libraries. No game code was changed.

---

# Second look (saving fixes)

Reviewed: `claude/stage-2-foundations` at 9af504e.

## Verdict: PASS
All three must-fix findings are fixed, and so are 4 and 5. I repeated my first tests in the browser. Pictures of the new messages: `stage-2-review/12-second-look.png`.

| Finding | What I did | Result |
|---|---|---|
| 1. Storage fails, then New game | Saved a $1,000 game, then made the storage fail 1, 2 or 3 times at the next start | Fixed. After 1 or 2 failures New game asks first. After 3 the new game starts, says it is not saved and why, and never touches the $1,000 save. Quitting to the title shows that save again |
| 2. Wrong value in the state | Word in a list, `NaN` money, text over 500 characters, a function in a list. Two saves each | Fixed. All 8 saves refused with a plain reason, the browser asks before leaving, and the good $1,000 save opens after a reload |
| 3. Save on New game and on losing focus | Looked in the storage right after each. Then changed the money and left the page at once | Fixed. Both save. 7 of 7 closes and 7 of 7 reloads kept the last change, with other browsers running. My first round lost 5 of 8 |
| 4. Newer save version | Put a version 2 save in the main slot, and in the backup slot | Fixed. The game stops with a "Reload" card and changes nothing, also after reloading |
| 5. Damaged save | Exported it from the title and from the "older save" card, then started a new game | Fixed. The file holds the damaged save, and it is still kept after the new game |

Also checked: export, import, the night and the new day still work ($95 on day 2). All 16 bad files I tried are refused in plain words, now including the date after the year 9999. A 51 MB file is refused. The core and UI format tests pass. The "Paused, click to go on" plate shows (finding 10).

## Small notes, nothing to wait for
- **A. A broken game can still be exported.** After a refused save as in finding 2, the quit card says to export a file to keep the game, but that file would be refused on import (`src/core/game.js`, `exportFile`; read in the code, not clicked through). For this one case the card should only say to reload. Owner: UI agent.
- **B. `src/data/names.js` still has the old stage numbers** in its TODO notes (finding 13). Owner: lead.
- **C. A save that starts while the page closes can still be lost in theory**, as the core report says. Saving on losing focus makes it much less likely. From Stage 3, also save after each important moment.

## Not checked
The Dell, real window switching (I sent the browser's own focus events), and live 3D: these runs had the 3D scene blocked, as before. I did not try an import straight after a storage failure. No security scan was run.
