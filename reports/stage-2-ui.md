# Stage 2 report: UI agent

The style guide and every Stage 2 screen are built, and they work on top of the core agent's branch (`claude/stage-2-core`, 0f2cac4). **Nothing here was tested on Nate's Dell.**

## Files
| File | What it is |
|---|---|
| `UI_STYLE_GUIDE.md` | the one style for every screen, including how Marketplace and e-Buy fit in later (section 12) |
| `src/ui/index.js` | `mountUI(root, game)`, the Esc key, wiring |
| `src/ui/stack.js` | the pile of open screens: focus, arrow keys, pause reasons |
| `src/ui/hud.js` | clock, date, season, day ruler, money, saved note, tired cue, frame rate |
| `src/ui/menus.js` | title, pause, settings, import and export, question cards |
| `src/ui/night.js`, `town.js` | bedtime card, the night, the new day, and the drawn street behind it |
| `src/ui/format.js`, `format.test.mjs` | money, dates and times as text, with a test |
| `src/ui/icons.js`, `ui.css`, `fonts/` | icon set, all styling, the Barlow typeface (3 files, 66 KB, SIL Open Font Licence, licence text included) |
| `reports/stage-2-ui/*.png` | a picture of every screen |

## Finished
- **Title:** New game, Continue (day and money), Import save file, Settings. Asks before replacing a save.
- **HUD:** everything in the brief, plus a "day ruler" that shows how much of the 16 hours is gone. From 21:00 it says "Getting tired", from 22:00 "Very tired, bed soon", and the screen edges darken slowly.
- **Pause (Esc or the menu button):** all items in the contract, plus "Go to bed" from 20:00.
- **Import:** a bad file gets a plain reason. A good file shows both games side by side before anything is replaced.
- **Day end and sleep:** the 23:00 card, a night of about 5 seconds over Joe's street (any key skips it), then the new-day card with food and money.
- **Settings:** picture sharpness (3 steps) and show frame rate. Nothing else, because nothing else works yet.
- **Trouble cases:** saving switched off, quitting without a save, the newest save damaged, every save damaged.

## Tested
All in headless Chromium with a software graphics renderer.
- The full flow with the real core code: new game, save, export, bad import, good import (kept and replaced), late evening, "Not yet", sleep, new day, no money for food, quit, continue. Also Esc pressed quickly six times, with no stuck pause.
- Keyboard: arrows, Tab, Enter and Esc, and focus going back to where it was.
- Sizes 1536 x 826 at 1.25, 1920 x 1080, and a short 1536 x 600 window. Reduced motion too.
- **Cost during play:** in 5 seconds, 6 small layout updates, about 1 ms of layout and 11 ms of style work in total. The page changes once per game minute, not per frame.
- `node src/ui/format.test.mjs` prints `OK`.

**About the pictures:** they use one real frame of the 3D scene as a still background, because live 3D is very slow on this computer. An earlier full run with the live scene worked, on the core agent's first version. With the final version, live 3D only got part of the way (title, HUD, day end, pause) before my time limit. There were no errors up to there, but I did not look at those pictures. Except for the night and new-day pictures, they are cut to 256 colours to stay under about 400 KB, so any banding is from that.

## Not checked, or needs someone else
1. **The Dell.** Please look at the night scene there first: it is the heaviest thing in the UI. Under heavy load here it took up to 10 seconds instead of 5.
2. **Picture sharpness** now applies live. Checked with the real 3D scene in a 640-wide window: it draws 640, 512 and 384 pixels wide on Sharp, Balanced and Fast. What each step gains on the Dell is not measured.
3. **The "3D picture could not be shown" message** belongs to the core agent (`index.html`), looks unlike the rest, and covers the bottom left corner where the frame rate sits. I suggest they use the UI colours and move it to the bottom centre.
4. A screen reader was not tried. The labels are in place.
5. The HawkScan security scan was not run: it needs an API key this session does not have. All text from save files is escaped before it is shown.

## My calls (for DECISIONS_LOG.md)
- Look: dark mat green with one amber accent taken from Kapton tape, which is used in phones and on spacecraft. Typeface Barlow, stored in the repo.
- Pure red is kept for the repair warning tint, so errors are orange.
- At 23:00 the keyboard starts on "Not yet", so a key pressed while working cannot send Joe to bed by accident. "Go to bed" then stays in the HUD.
- The street in the night picture is a drawing, not the real town. It should be redrawn to match Joe's real house in Stage 3 and the town in Stage 5. It always shows summer trees; seasons can be added then.
- The market colours in the style guide are directions only. Exact values come in Stage 4.

## Fixed after the lead's review
- The big-city skyline behind Joe's street is gone. Behind the houses there are now wooded hills, 2 to 4 storey brick buildings, a church steeple and a water tower (part-1-spec.md section 9, item 7).
- The new-day card has a small, clean shadow. The streaks were the old wide shadow lying over the bright gaps between the skyscrapers, made worse by the 256-colour picture. The night screen has no card and no such shadow.
- The sun moved out from behind the card.

## Fixed after the Stage 2 review (on top of core eb10abc)
- **#1:** New game looks at the storage again before it starts, so a one-time storage failure can no longer skip the "replace your save?" question.
- **#5:** "Export the damaged save" is on the title under the damaged notice, and on the "An older save was opened" card.
- **#6:** the tired hours come from `config.time.tiredFromHour` and `veryTiredFromHour`.
- **#10:** a plate at the top says "Paused, click to go on" when another window is in front.
- **#13:** stage numbers corrected in `UI_STYLE_GUIDE.md` and here.
- Saving can now fail for several reasons, so the HUD says "Not saved", and the pause menu and the quit card give the reason in plain words. The "Saved" note stays quiet for the automatic saves at New game and when the window loses focus.
- **Tested:** the whole flow above again with the real core code, headless, still backdrop. New checks: the damaged-save download on the title, storage failing at start-up and then working, a broken game state that cannot be saved, the plate shown, hidden under menus and gone on return, and the tired texts at 20:58, 21:00, 21:58 and 22:00. The button on the older-save card was looked at but not clicked. Pictures 16 to 20 are new, 22 and 23 are added.

## How to see it
Merge `claude/stage-2-core` and `claude/stage-2-ui`, serve the repo root, open the page. Press F3 for "Jump to 22:55" to see the day end.
