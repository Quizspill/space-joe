# UI style guide: one look for every screen

Owner: UI agent (AGENTS.md C5). Every screen in the game follows this file. The values live once, as CSS variables at the top of `src/ui/ui.css`. Never type a colour, size or timing that has a variable.

## 1. The idea: Joe's repair bench
The look comes from things on the bench, not from generic "game UI":
- **The green cutting mat** gives the dark green-black panels and the ruler ticks.
- **Kapton tape**, the amber film used inside phones and on spacecraft, is the one accent colour. The main button on a screen is a strip of it, with cut ends. It ties the garage to the space company that comes later.
- **The day ruler** is the signature: the 16 awake hours drawn as a printed ruler from 07 to 23. Use it wherever a whole day is shown. Do not use ruler ticks as plain decoration.

Everything else stays quiet. One tape button per screen, at most.

## 2. Colours
| Variable | Value | Use | Contrast on `--ink-800` |
|---|---|---|---|
| `--ink-900` | `#0b100f` | behind everything, scrims | |
| `--ink-800` | `#131b19` | panels | |
| `--ink-700` | `#1d2825` | controls, rows on hover | |
| `--ink-600` | `#2b3935` | controls on hover | |
| `--line` | `#d6e8e01f` | dividers, panel edge | |
| `--text` | `#eef4f0` | main text | 15.7:1 |
| `--dim` | `#a9bab3` | second-level text | 8.6:1 |
| `--tape` | `#f2a93b` | the main action, focus ring, day ruler | 8.8:1 |
| `--on-tape` | `#1b1204` | text on tape | |
| `--good` | `#7fd6a4` | money in, saved | 10.1:1 |
| `--bad` | `#ff9a7d` | money out, errors | 8.5:1 |

- Text needs at least 4.5:1. Never put `--dim` text straight on the 3D view: give it a panel or a scrim.
- Colour is never the only signal. An error also has an icon and words, a cost also has a minus sign.
- **Pure red is reserved** for the repair view's warning tint (jobs Section 3.8). Menus and errors use `--bad`, never red, so the tint always means "you are about to break something".

## 3. Type
Barlow (SIL Open Font Licence, files in `src/ui/fonts/`, no outside downloads). Segoe UI is the fallback.

| Variable | Size at 1536 wide | Face | Use |
|---|---|---|---|
| `--t-title` | 104 px | Barlow Condensed 600 | game title only |
| `--t-1` | 48 px | Barlow Condensed 600 | clock, big dates |
| `--t-2` | 30 px | Barlow Condensed 600 | screen and dialog headings |
| `--t-3` | 20 px | Barlow 600 or 400 | menu rows, money lines |
| `--t-body` | 17 px | Barlow 400 | body text |
| `--t-small` | 15 px | Barlow 400 | notes and labels. Nothing in the game is smaller |

- All sizes are `rem`. The page scales from 16 px at 1536 wide to 24 px on big monitors, so the layout keeps its shape. It never goes under the size the player set in the browser.
- Sentence case everywhere. No all-caps labels.
- Changing numbers use the `.num` class, which keeps every digit the same width so nothing wobbles.
- Body text is at most 60 characters wide.

## 4. Spacing, corners, depth
- Spacing steps: `--s1` 4, `--s2` 8, `--s3` 12, `--s4` 16, `--s5` 24, `--s6` 40 px.
- Corners: `--r-control` 5 px, `--r-panel` 10 px. Something inside a panel with little padding uses panel corner minus padding.
- Every click target is at least 44 px high.
- A panel has one thin edge (`--line`) and one soft shadow. No glow, no coloured side stripes, no panels inside panels.
- **Never use `backdrop-filter`** (frosted glass) over the 3D view. It re-blurs the picture every frame, which is expensive on the Dell. Use a nearly solid colour.

## 5. Two layers: HUD and menus
**HUD** (in the world, clock running):
- Lives in the corners and leaves the middle free. Time top left, money top right.
- Small solid plates, no headings, no sentences longer than a few words.
- Ignores the mouse, except on its real buttons.
- When another window is in front, a plate at the top says "Paused, click to go on", so a stopped clock never looks like a frozen game.
- **Prompt:** one plate, bottom centre: the key, what it does, what it does it to ("E Sit down at the table"). If it is not possible yet, the reason stands there instead, without the key.
- Changes only when its value changes: the clock once per game minute, money on `moneychange`.

**Menus** (clock stopped):
- **Bench column**: title, pause and settings. A column on the left over a dark fade, with the scene still visible on the right.
- **Sheet**: a paper on the right with the table still visible on the left (repair notes, job card). The key that opened it also closes it.
- **Card**: one decision in the middle (a question, bedtime, the new day). The screen behind goes dark.
- **Full scene**: the night. Covers everything.
- The HUD hides behind the bench column and the full scene, so the same number is never on screen twice.
- Every menu holds a pause reason while it is open: `game.pause(reason)`, then `game.resume(reason)`.

## 6. Building blocks
| Class | What | Rules |
|---|---|---|
| `.btn.tape` | the main action | at most one per screen |
| `.btn` | any other action | |
| `.rows > .row` | menu list entry: icon, label, note on the right | the whole row is clickable |
| `.card` | the centred panel | heading, at most two sentences, then buttons |
| `.choice` | pick one of a few | real radio buttons underneath |
| `.switch` | on or off | a real checkbox underneath |
| `.facts` | label and value lines, like a receipt | values on the right |
| `.tick` | a line the player ticks on the notes sheet | a real checkbox underneath |
| `.note-paper` | somebody's own words | light paper; only for text a person in the game wrote |
| `.notice` | something the player must know, with an icon | plain words, and what to do about it |

States for every control: rest, hover (one step lighter), pressed (`scale(.98)`), focus (3 px amber ring, 3 px away), switched off (dimmed, with the reason written next to it).

### At the table
- **Red warning tint:** a full-screen layer under the HUD, stronger at the edges. Only its opacity changes. It uses the simulation's `tint` value as it is. The setting goes from faint to strong, never off.
- A few words appear with the tint, as faint as it is ("The bit is slipping"). They name the sign Joe feels, never the damage, so colour is not the only warning.
- **No action button for anything Joe does with his hands.** The HUD only opens papers and stands up. There are no progress bars, checklists of steps or timers.
- The notes sheet never finds a fault for the player: it only offers what Joe has looked at, and never says whether the diagnosis is right. After a job, the card also says only what Joe can know.
- There is no audio yet, so the speaker's light, sound and smell are also written bottom right.
- The meter's LCD is drawn once (`src/ui/meter-display.js`). The 3D meter and the HUD show the same drawing.

## 7. Icons
One set, in `src/ui/icons.js`: 24 x 24 grid, 1.75 line, round ends, no fill, coloured by the text next to them. An icon alone needs an `aria-label`. No emoji and no second icon set.

## 8. Motion
- Only `transform` and `opacity` are animated, so nothing is laid out again.
- `--fast` 120 ms for presses and hover, `--slow` 260 ms for screens. Things slow down as they arrive. Leaving is quicker than arriving.
- Nothing loops or idles on screen. A resting HUD costs nothing.
- The night is the one long moment (about 5 seconds). Any key or click skips it.
- If the computer asks for reduced motion, screens simply appear.

## 9. Sound hooks
No sounds are built yet. When they are, one listener on the UI root plays them from the class that was used, so no screen needs its own sound code:

| Name | When | Found by | Character |
|---|---|---|---|
| `tape` | main button | click on `.btn.tape` | tape pulled off a roll |
| `tick` | button or row | click on `.btn`, `.row` | small screwdriver click |
| `switch` | setting changed | change on `.switch`, `.choice` | toggle switch |
| `open`, `close` | a menu opens or closes | `pausechange` | soft drawer |
| `coin`, `spend` | money goes up or down | `moneychange` | coins, till |
| `error` | something failed | `.notice` appears | dull knock |

## 10. Words
- Plain and short, written for someone who has never played a game like this.
- A button says what happens: "Replace and load", not "OK". The same action keeps the same name everywhere.
- An error says what is wrong and what to do next. It does not apologise.
- Names (Joe, brands, shops, the game itself) come from `src/data/names.js`, never from a UI file.
- Money is `$1,340`, or `$12.50` when there are cents. A cost is `−$5`. Time is 24-hour, `14:05`. Dates are `Monday 7 June`.

## 11. Keyboard and access
- Everything works without a mouse. Up and Down move between items, Tab works too, Enter presses, Esc goes back one step.
- Opening a screen moves the focus into it. Closing puts the focus back. Screens underneath cannot be reached (`inert`).
- When a question could lose progress, the focus starts on the safe answer.
- "Saved" and errors are read out by screen readers (`aria-live`). The clock is not, because it changes every second.
- Check every screen at 1536 x 826 and 1920 x 1080. If a window is short, the column or card scrolls.

## 12. Marketplace, e-Buy and later screens
There is still only one game-wide style. The two markets are **apps on Joe's phone**, and only the inside of the phone screen changes.

- The phone frame, the status bar (the game's clock) and the back button belong to this guide.
- An app sets the attribute `data-app="marketplace"` or `data-app="ebuy"` on its screen. That block may give new values to **only these variables**: the four `--ink` surfaces, `--line`, `--text`, `--dim`, `--tape`, `--on-tape`, `--r-control`, `--r-panel`. Every building block then changes look without new CSS.
- An app may add its own logo and its own layout for a listing.
- An app may not change type, spacing, icons, motion, focus ring size, sound names or the wording rules.

Nate (2026-12-29, newest) wants each app to be instantly recognisable as the kind of app it parodies: Marketplace like a social network's local selling app, e-Buy like the big auction site. Same layout, density, card styles and flows; **invented logos, wordmarks and wording only**, never a real company's name, logo or mark. This replaces the earlier green and violet looks. Apps may also use the system sans-serif.

| | Marketplace (`src/ui/market/market.css`) | e-Buy (`src/ui/ebuy/ebuy.css`) |
|---|---|---|
| Surfaces | white and soft grey | white |
| Accent | bright blue `#1d6ae5` | strong blue `#3555d1` |
| Corners | round | pill buttons, square photos |
| Layout | two-column square photo grid, chat first | dense rows, bids, countdowns, shipping line |

The phone itself is `src/ui/phone.js` and `phone.css`. It opens with **P** or the HUD button, does **not** pause the clock (messaging takes game time, part-1-spec.md section 5), and Esc goes back one step.

Other later screens:
- **Parts stock and skills:** a wide card with `.rows`.
- **Shops and the depot:** their signs belong to the 3D world. Their menus use the bench column.
