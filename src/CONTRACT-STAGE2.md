# Stage 2 code contract: Foundations (written by the lead, Dec 29, 2026)

Every Stage 2 agent codes to this file and to `src/CONTRACT.md` (Stage 1, still valid). Change it only through the lead.
Plain JavaScript ES modules, no build step, relative paths only (GitHub Pages serves the repo root at https://quizspill.github.io/space-joe/). Rendering library: three.js r188 WebGPU (decided in Stage 1; Babylon is removed).

## What Stage 2 delivers (what Nate will see)
1. A title screen: game title, **New game**, **Continue** (only when a save exists, shows day and money), **Import save file**, **Settings**.
2. In game: the Stage 1 phone-on-mat studio scene as the backdrop (the garage comes in Stage 3), with the HUD: live clock, weekday and date, season, day number, money.
3. The live clock running: 1 real second = 1 game minute (1 real minute = 1 game hour). The day starts at 07:00 and the 16 awake hours end at 23:00.
4. **Esc** pauses (and every menu pauses). Pause menu: Resume, Save now, Export save file, Import save file, Settings, Quit to title.
5. The end of the day: at 23:00 the character is too tired to keep working; a calm prompt tells the player to go to bed. Until the house exists (Stage 3), "Go to bed" is offered in that prompt and in the pause menu (marked in code `STAGE 3: move to the bed in the house`). Sleep passes the night with a short, well-made transition and shows a "new day" summary (day number, date, food cost paid, money).
6. Saving: automatic, plus export and import of a save file.
7. Hidden debug overlay (F3, as in Stage 1) with frame rate plus debug-only time controls (skip 1 hour, jump to 22:55) so the day end can be tested without waiting 16 minutes. These never appear outside the debug overlay.

## Rules decided for Stage 2 (CLAUDE.md section 3 defaults; details are Claude's calls, logged in DECISIONS_LOG.md)
- The clock ticks at one steady rate whenever the game is not paused. Time costs are never fixed per action.
- Paused when: the pause menu or any menu or screen is open, the browser tab is hidden, or the window loses focus. A long frame (tab switch, freeze) never makes time jump: clamp each step to 0.25 real seconds.
- 23:00: the clock stops at 23:00 ("too tired"). Nothing that needs work can start (the API reports `isExhausted`). Walking and going to bed still work (later stages).
- Tiredness for tired hands (Stage 3): `clock.tiredness` = hours awake / 16, from 0 at 07:00 to 1 at 23:00. Stored, not yet used. Skills never fade; sleep resets tiredness.
- Sleep: the night passes to 07:00 the next day. Overnight processes registered by later jobs (glue drying, soaking) are completed in game-time order (`clock.registerOvernight(fn)`); none exist yet. The food cost (START VALUE $5) is paid at the start of each new day; money may go to $0 and stay there (no debt, no game over; if the player cannot pay, the cost is skipped and noted in the day summary).
- Calendar: real weekdays and real seasons (northern hemisphere, meteorological: Dec-Feb winter, Mar-May spring, Jun-Aug summer, Sep-Nov autumn). Day 1 = Monday 7 June 2027 (START VALUE in config). Holidays are a FUTURE event-system item for later stages: store the date so they can be added.
- Starting state: the fixed main character **Joe Hartley** ("Joe"; name in the names file), $100 (START VALUE), day 1, 07:00, owns a bike (FUTURE: used in the town stage) and the house with the garage (later stages). Nothing else yet.

## Files and owners
| Path | Owner |
|---|---|
| `src/config/start-values.js` | core agent: EVERY START VALUE number in the game lives here (one object, commented, each marked START VALUE), incl. Part 1 milestone ($5,000; electronics 5; two other jobs at 3), food cost, start money, start date, wake hour, awake hours, autosave interval |
| `src/data/names.js` | core agent: the ONE central names file for every invented name (character, brands such as Mango and ZAPNADA, places such as Owlsburg, shops, apps such as Marketplace and e-Buy, carrier FedUp Express). Later agents add to it, never elsewhere |
| `src/core/*` | core agent: game state, clock and calendar, game loop, save system, event bus, future-hook data slots |
| `src/main.js`, root `index.html` | core agent: start-up, wiring core + UI + the three.js backdrop |
| `src/ui/*`, `UI_STYLE_GUIDE.md` | UI agent (AGENTS.md C5): all screens and the HUD, and the shared UI style guide every later screen follows |
| `src/render/three-scene.js`, `shared.js` | unchanged; used as the backdrop through its Stage 1 interface |

## Interfaces
```js
// src/main.js creates one `game` object and passes it to the UI:
game = {
  state,                 // the whole saveable state (plain JSON-safe object)
  clock,                 // see below
  events,                // EventTarget: 'tick', 'hour', 'exhausted', 'newday', 'moneychange', 'saved', 'loaded', 'pausechange'
  save: { now(), exportFile(), importFile(file), hasSave(), loadLatest() },
  newGame(), continueGame(), quitToTitle(),
  pause(reason), resume(reason),     // reasons stack: the clock runs only when no reason is held
  sleep(),               // valid when exhausted or after 20:00 (START VALUE); returns the day summary
  config, names,
}
clock: { day, hour, minute, weekday, dateISO, season, tiredness, isExhausted, isPaused, timeString() /* "14:05" */ }
// UI entry point (owned by the UI agent):
export function mountUI(rootElement, game)   // src/ui/index.js
```

## Saving
- IndexedDB database `space-joe`, store `saves`, key `slot1` (one slot in Part 1; a FUTURE note allows more).
- Saved object: `{ saveVersion: 1, savedAt, gameVersion, state }`. `saveVersion` starts at 1 and NEVER changes without a migration function in `src/core/migrations.js` (CLAUDE.md: changing the save format after saves exist is hard to undo, so tell Nate first).
- Autosave: on sleep (new day), every 2 game hours (START VALUE), when the tab is hidden, and from "Save now". Show a small "Saved" note.
- Export: downloads `space-joe-save-day-<N>.json` (pretty JSON). Import (trust boundary): reject files over 50 MB (raised from 5 MB after the Stage 2 review, so long games still import), non-JSON, wrong shape, unknown future saveVersion, or values of the wrong type; show a plain-words reason; never crash; ask before replacing the current game.
- If IndexedDB is unavailable (private mode), the game still runs, and the UI says saving is off and export still works.

## Future hooks
`state.hooks` holds a named slot for every row in FUTURE_HOOKS.md (financial history, event log, contacts, reputation by category, inventory, tools owned, skills and repair history, audience, portfolio, teaching reputation, local contacts, land_for_sale milestone). Stage 2 fills only what it can: `financial_history` (every money change with date and reason) and `event_log` (dated entries: new game, day start, sleep). Code marked `// FUTURE HOOK: <name>`. Nothing for later parts is built.

## Tests (required)
Node tests runnable with `node src/core/<name>.test.mjs`: clock maths (minute stepping, 23:00 stop, sleep to 07:00, weekday and season across month and year ends, tiredness), pause reasons, food cost and $0 rule, save round trip through export/import (JSON), import rejection cases, migrations stub.
