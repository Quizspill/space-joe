# Stage 3 report: UI agent (first milestone)

The screens for walking and for the repair table are built. They run on the real repair simulation (`src/repair`, 63234ca). **The 3D world was a stand-in in my tests**, because the core agent's table wiring is not finished yet. Nothing here was tested on Nate's Dell.

## Finished
- **Prompts:** what E does ("Sit down at the table"), or why it is not possible yet ("Too early for bed"). At the table: what is under the cursor and the hand movement for it.
- **Red warning tint:** full screen, driven by the simulation's `tint`, with a few words that are as faint as the tint.
- **Repair notes (N):** what Joe can see, readings, tests, his diagnosis and free text. Anything can be crossed out.
- **Job card (J):** the neighbour's note, the pay, and giving it back, keeping it or keeping it for parts. Leftover screws and loose parts are named before the player decides.
- **Meter display:** an LCD drawing for the 3D meter (`createMeterDisplay()` in `src/ui/meter-display.js`, canvas for the `lcd_readout` part) and a readable copy in the HUD.
- **Speaker state in words:** light, sound and smell, because there is no audio.
- **Settings:** red warning faint, medium or strong, never off, with a short preview.
- **Controls** in the pause menu: every key and every hand movement.
- **Bed:** "Go to bed" is gone from the HUD, the pause menu and the 23:00 card. The night now starts when Joe uses his bed (`bedtime`).
- **Stage 2 review, note A:** a game that could not be loaded again can no longer be exported, and the quit card does not suggest it.

## Tested
Headless Chromium, a still picture as the 3D scene.
- New: prompts, clicks reaching the 3D view, the freed mouse opening the pause menu, tint and words, meter plate, notes with a real probe reading, typing N in the text field, crossing out, Esc putting a tool down before standing up, the job card, handing back an unrepaired speaker (no pay), keeping Joe's own.
- All Stage 2 flows again.
- `node src/ui/format.test.mjs`, `meter-display.test.mjs` and `words.test.mjs` print `OK`.

## Not finished or not checked
1. **The real 3D table.** `game.repair`, `feel` and the prompt under the cursor come from the core agent.
2. **`notes.remove`** (crossing out) is not in the repair code yet. I asked for it; my test used a stand-in. Until it lands, crossing something out shows the "That did not work" card, and unticking something seen is not remembered.
3. **The notes sheet can give a fault away.** The simulation lists dirt in the port before the player has turned the speaker around. My sheet hides anything marked `spotted: false`; I asked the repair and core agents to add that mark.
4. A successful, paid repair was not played through in the browser.
5. The words in Controls describe the planned hand movements. Check them when the table wiring is done.
6. The Dell, a screen reader, and HawkScan (no API key).

## My calls (for DECISIONS_LOG.md)
- N and J open and close the papers. Both stop the clock, like every menu.
- Ticking a diagnosis shows how to check for it. The sheet never says whether it is right.
- After handing a speaker back, the card does not reveal a fault Joe missed.
