# Stage 2 report: core systems agent

Branch `claude/stage-2-core`, with `claude/stage-2-foundations` (930adfd) merged in. The API names were agreed with the UI agent.

## Files
| File | What it is |
|---|---|
| `src/config/start-values.js` | every START VALUE Stage 2 needs, each with its source, plus the Part 1 milestone numbers |
| `src/data/names.js` | the one names file. `null` + `TODO` = name still open |
| `src/core/calendar.js` | dates, weekdays, seasons |
| `src/core/clock.js` | the live clock, the 23:00 stop, the night and overnight jobs |
| `src/core/state.js` | the saveable state, all 13 future-hook slots, and the check every loaded state must pass |
| `src/core/save.js`, `migrations.js` | IndexedDB slot, export, import, save versions |
| `src/core/settings.js` | player settings (localStorage, not in the save) |
| `src/core/game.js` | the `game` object |
| `src/core/loop.js`, `debug-overlay.js` | frame loop, F3 overlay |
| `src/main.js`, `index.html` | start-up and the 3D backdrop |
| `src/core/*.test.mjs` | the tests |

## Finished
Everything in the contract's core list. Extras that protect the save:
- **Damaged save:** the previous one is loaded instead, and the damaged one is kept aside as `slot1_unreadable`.
- **One tab only:** a second open tab shows a message, because two tabs would save over each other.
- **Quit when saving is off:** `quitToTitle()` refuses unless forced, and the browser asks before the tab closes.

## The `game` API as built
```js
game = {
  config, names, events, clock,
  state,               // plain JSON-safe object: { clock: { startDate, day, minute }, money, owns, hooks }
  isPlaying,           // false on the title screen (state is then a blank new state, never null)
  canSleep,            // exhausted, or 20:00 or later
  fps,                 // smoothed frame rate
  settings,            // { renderScale: 0.5..1, showFps: boolean }
  setSetting(key, value),            // applies and remembers; throws on a bad value
  newGame(),                         // asks nothing: confirm first if a save exists
  continueGame(),                    // Promise { ok: true, usedBackup } | { ok: false, reason }
  quitToTitle({ force = false }),    // Promise true, or false if saving failed (the game stays open)
  pause(reason), resume(reason),     // same reason twice counts once
  sleep(),             // { day, dateISO, weekday, season, foodCost, foodPaid, money, overnight: [text] }, or null if too early
  changeMoney(amount, reason),       // the only way money changes; false if there is not enough
  step(realSeconds),                 // game loop only
  save: {
    available,         // null until storage was tried, then true or false
    now(reason),       // Promise true | false
    peek(),            // Promise { day, dateISO, money, savedAt } | null
    hasSave(),         // Promise true | false
    loadLatest(),      // same as continueGame()
    exportFile(),      // true | false
    readFile(file),    // Promise { ok: true, summary } | { ok: false, reason }; changes nothing
    importFile(file),  // Promise { ok: true } | { ok: false, reason }; replaces the game
  },
}
clock = { day, hour, minute, weekday, dateISO, season, tiredness, isExhausted, isPaused, timeString(),
          registerOvernight(fn), advance(minutes) /* loop and debug only */, passNight() /* used by game.sleep() */ }
```
| Event | detail |
|---|---|
| `tick` (each game minute), `hour` | `{ day, hour, minute }` |
| `exhausted` | `{ day }`. Does not fire again after loading: check `clock.isExhausted` on `loaded` |
| `newday` | the sleep summary |
| `moneychange` | `{ amount, balance, reason }` |
| `loaded` | `{ source: 'new' \| 'continue' \| 'import' }` |
| `saved` | `{ reason: 'auto' \| 'manual' \| 'sleep' \| 'hidden' \| 'quit' \| 'import', savedAt }` |
| `saveerror` | `{ reason }` in plain words |
| `pausechange` | `{ paused, reasons }` |
| `settingchange` | `{ key, value }` |

`registerOvernight(fn)`: `fn({ from, to })` is asked each night and returns `[{ at, finish }]`, in game minutes since midnight of day 1. All jobs' items finish in time order. Functions cannot be saved, so a job keeps its timers in the state and registers once at start-up.

## Missing or waiting on others
1. **`src/ui/index.js`** is the UI agent's. Until it is merged, the page shows "The game could not start".
2. **Render scale while playing** needs `resize(scale = renderScale)` in `src/render/three-scene.js` (asked the lead). Until then it applies after a reload.
3. **Names typed twice:** `src/materials/library.js` (`NAMES`) and `src/models/phone.js` still have their own copies. Their owner should import `src/data/names.js`.
4. **`FUTURE_HOOKS.md`**, column "In code yet?": all 13 slots exist in `src/core/state.js`. `financial_history` and `event_log` are being written; the rest are empty. The lead owns that file, so I did not edit it.

## My choices (for DECISIONS_LOG.md)
- **Game title:** "Space Joe", a working title from the repo name. No file gives a title.
- **Food:** the first $5 is paid on the morning of day 2, not at the start of day 1.
- **Quit to title** saves first.
- **Backdrop:** one turn in 60 s. It turns on the title screen and stands still while paused.
- **F3 overlay** also opens with the key left of 1, as in Stage 1.
- **Browser names:** the no-WebGPU message names Chrome and Edge so the player knows what to install. It is a page message, not game content. Say so if the no-brands rule should cover it.

## Unsure or not checked
- **Not tested on Nate's Dell.** The browser test used a software graphics card (5 fps at 1536 x 960), which says nothing about Dell speed.
- **Below 4 fps the clock runs slow**, because the contract limits each frame to 0.25 s.
- **Blur and hidden tab** were tested by sending those browser events, not by really switching windows.
- **Not triggered in a test:** a graphics driver reset, a full disk, and the browser's question before closing an unsaved game.
- **No security scan:** the HawkScan tool has no API key here.

## How to test
Node: `node src/core/clock.test.mjs`, `node src/core/game.test.mjs`, `node src/core/save.test.mjs`. All pass.

Browser (headless Chromium, served under `/space-joe/`, with a throwaway stand-in for the UI). All passed, with no console errors and no outside requests in the normal run; with storage switched off the console shows the expected "Saving is off" warnings:
- the clock ran at 1.000 game minutes per real second over 10 s
- pause on blur and on hidden tab; hiding the tab saves
- progress survived a page reload without a manual save
- "Jump to 22:55" ran on live to the 23:00 stop; sleep gave day 2, 07:00, $95 and saved
- export then import gave back the identical state; a bad file was refused
- without IndexedDB (missing, and blocked) the game ran, said saving is off, and exported
- second tab and missing WebGPU each show their message

By hand, once the UI is merged: open the page, start a new game, press F3, click "Jump to 22:55" and wait 5 seconds.

Pictures: `reports/stage-2-core/`.

## Fixes after the Stage 2 review (reports/stage-2-review.md)
This section replaces anything above that disagrees with it.
- **#1:** a failed look at the storage is forgotten, so the next write looks again. If that finds a save the player was not shown, nothing is written: `saveerror` explains it, and quitting to the title shows the older save. The title must call `save.peek()` again right before New game (UI agent, `src/ui/menus.js`).
- **#2:** every save must pass the loading check before it is written. If it fails, the good save stays and `saveerror` says so.
- **#3:** the game also saves right after New game and when the window loses focus (`saved` reasons `new` and `blur`). A save that starts while the page closes can still be lost. I could not reproduce the loss: 42 of 42 reloads kept everything, the same for `strict` (21) and `relaxed` (21), so `strict` stays.
- **#4:** a save from a newer version stops the game with a "Reload" card. Nothing is opened or written, not even the backup.
- **#5:** `save.exportDamaged()` downloads the damaged save that was set aside: Promise `true`, or `false` if there is none.
- **#7:** Loading and all full-screen messages use the UI style, with a "Reload this page" button.
- **#8:** damaged files get plain words. The detail goes to the console.
- **#11:** the import limit is 50 MB, about 290,000 money changes. `src/CONTRACT-STAGE2.md` still says 5 MB.
- **#12:** start dates from 2000 to 2100 and at most 36,525 days (100 years) are accepted.
- The browser now asks before closing whenever the last save failed, not only when storage is off.
