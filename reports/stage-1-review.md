# Stage 1 review (review agent, C13)

**Verdict: PASS WITH NOTES.** Nothing looks like a placeholder, both libraries do the same work, and the full test runs to the end. Fix finding 1 before trusting the Dell numbers. It is small.

All checks ran on a software (CPU) renderer. Nothing here says how fast the Dell will be, or which library will win there.

## Findings, most serious first

### 1. A graphics reset makes three.js score a fake 60 fps
- **Where:** `src/perf/harness.js:144` (test loop), `src/render/three-scene.js` (`createScene`), `src/render/babylon-scene.js` (`createScene`).
- **What:** if the graphics chip resets during a run, three.js stops drawing but the test keeps counting frames. I simulated a reset in the viewer: three.js went from 4.6 fps to "60.0 fps, 0 draw calls". The speed test uses the same kind of loop and has no check either. Babylon.js restarts itself and carries on, also without the page noticing.
- **Why it matters:** CLAUDE.md section 4 picks the library by frame rate. A reset is most likely in the 49-phone runs, the ones that show spare power. In "View" mode the picture would just freeze with no message.
- **Fix:** both scenes report a lost device, and `render()` then throws, so the run is recorded as failed. Until then: distrust any three.js result showing 0 draw calls. That check misses a reset in only one of a pair's two runs, so also compare the two runs under "Every run".
- **Owner:** rendering agent (scenes), performance agent (harness).

### 2. Nate cannot see the back of the phone in the viewer
- **Where:** `src/perf/harness.js:116` (one phone, always face up), `src/render/shared.js:89`.
- **What:** the camera cannot go under the mat, so the cameras, flash, logo and back glass are never visible in "View with...". They only appear small in the 16 and 49 phone tests. I had to change the page in my own browser to photograph them.
- **Why it matters:** Nate approves each stage by looking (spec section 1, rule 8). Half of the model, including the logo he should judge, is hidden.
- **Fix:** show 2 phones in the viewer (`copies: 2` already gives one face up and one face down), or add a "Turn over" button. The speed test stays as it is.
- **Owner:** performance agent.

### 3. A small lead must not decide the library
- **Where:** `src/render/three-scene.js:65-68`, `src/render/babylon-scene.js:109`.
- **What:** two known differences in work per pixel remain:
  - three.js draws to a high-precision image and then does an extra full-screen pass. Babylon.js does not. This costs three.js, and probably more so in the 4x MSAA row.
  - Babylon.js takes 9 shadow samples per pixel, three.js takes 5. This costs Babylon.js. The render report mentions different shadow filters, but not the sample counts.
- **Why it matters:** the game will probably need its own full-screen anti-aliasing pass (spec section 7 says to avoid MSAA on this chip). Babylon.js would then pay for a pass too.
- **Fix:** no change needed before Nate tests. If the two are within roughly 15 percent (my judgement, not a measured limit), treat it as a tie on speed. Then use least code (153 lines against 184) and load time, or rerun with a full-screen pass in both.
- **Owner:** lead, performance agent.

### 4. The first load time is unfair to three.js
- **Where:** `src/perf/stats.js` (`QUEUE`, `combine`), `src/perf/harness.js:192`.
- **What:** three.js always runs first. On a first visit it also pays for downloading the shared model code and the 1.6 MB lighting photo, and that run is averaged into its load time.
- **Fix:** ignore the load time of the "1 phone, no anti-aliasing" row. Use the other rows, or runs 3 and 4 in the copied list.
- **Owner:** lead, when reading the results.

### 5. Edges are jagged in the viewer
- **Where:** `src/perf/harness.js:116` (`CONFIGS[0]`, anti-aliasing off).
- **What:** the thin bright rims on the frame and lens rings break into dots and dashes. Easy to see in `back.png` and `cameras.png`.
- **Why it matters:** Nate may read it as a poor model (spec section 1, rule 5). The render report already says an anti-aliasing method is still to be chosen.
- **Fix:** tell Nate it is expected in this stage. Choose and measure a method in Stage 2.
- **Owner:** lead, then rendering agent.

### 6. Small quality notes
- **Mat:** looks soft when zoomed right in, while the phone stays sharp. It meets the style guide's 2 texels per mm, but that is the weakest surface in the scene. Look at it again for the Stage 3 bench. Owner: PBR agent.
- **Logo:** very faint from normal distance, and the shape can read as a leaf or a bird rather than a mango. Nate should judge it. Owner: PBR agent.
- **Lenses:** almost pure black from the angles I used. The coloured coating in the style guide barely shows. Owner: PBR agent.
- **Names:** the brand and model names sit in both `src/materials/library.js:7` and `src/models/phone.js:326`. CLAUDE.md section 3 wants one names file, so move them in Stage 2. Owner: lead.

## What I checked and found good
- **Look:** the port with gold contacts, screws, speaker holes, SIM tray, buttons, antenna bands, lens barrels, flash and fine print are all modelled or textured with care. The two libraries look nearly identical.
- **Same workload:** I counted what each library sends to the graphics chip. 16 phones: 1,377 draws and 4,086,114 triangles per frame in both. 49 phones: 4,215 draws and 12,513,720 triangles in both. The page's own counters agree, apart from three.js's extra pass.
- **Tuning:** I found no speed setting used in only one library.
- **Test order:** three, Babylon, Babylon, three in every group, on a fresh page each time, with the same camera path. That is a fair order.
- **Full test:** all 16 runs finished with no failed runs, the results table appeared, and "Copy results" said "Copied!". I used very short runs (0.2 s warm-up, 0.5 s measured), not the real 2 s and 8 s.
- **No WebGPU:** the plain message appears.
- **Paths:** the page works from a `/space-joe/` folder. Viewing with each library made no outside requests and had no missing files. The vendored Babylon file contains some CDN addresses, but nothing here used them.
- **Self-checks:** all four scripts pass.
- **Brands:** a search for common real tech brands found none in the art or page text. "Mango" is the name in Nate's own spec. It is also a real clothing company, so keep it on the legal list.
- **Licences:** three.js (MIT) and Babylon.js (Apache 2.0) are present. The CC0 lighting photo is noted in `DECISIONS_LOG.md` and `src/CONTRACT.md`.
- **[DECIDED] rules:** I found nothing in Stage 1 that breaks one.

## My one change
`TESTING.md`: it said the page reloads "a few times" and takes "about 3 minutes". It reloads 16 times, and measuring alone takes 2 minutes 40 seconds before loading. Button names and steps otherwise match the page.

## Not checked
- The Dell, or any real graphics chip.
- A real graphics reset (only simulated, in the viewer), and what the test does when the window is covered or minimised.
- Whether the live site matches this branch. The address answers and shows the right page title.
- No security scan: there is no HawkScan key here, and I changed only documents.

## Pictures (`reports/stage-1-review/`)
Pairs show three.js left, Babylon.js right.
- `front.png`: the normal viewer.
- `back.png`, `cameras.png`, `logo.png`: phone turned over by a change in my browser only.
- `49-phones.png`: the heaviest test scene.
- `port-three.png`: close-up of the port, three.js only.
- `results-page.png`: layout only. **Ignore its numbers.** My other checks were running at the same time, which made three.js look about 3 times slower at 49 phones. Measured again alone, a frame took about 1.0 s in three.js and 1.2 s in Babylon.js.
