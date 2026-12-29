# Stage 4 report: UI agent (markets)

Both market apps are built inside Joe's phone (**P**, or the Phone button). Listings, people, chat answers and buyer behaviour are **stand-in data** (`src/ui/market/data.js`) until the simulation and dialogue agents replace them. Shapes: `src/ui/market/DATA.md`. Nothing here was tested on Nate's Dell.

## Finished
- **Marketplace:** home grid with category and "for parts" chips, search with filters, listing page with the shown statistics, pick-a-reply chat with a hidden price floor, my listings, create listing, profile with things you own, reviews with one reply, saved items and search alerts.
- **e-Buy:** home, search with filters, listing (buy it now or auction), bid screen with maximum bid, watchlist and saved searches, checkout, purchases, order and tracking, create listing (fixed or auction, reserve, free shipping), selling hub with parcels to send, seller dashboard with the 10% fee, messages, feedback, account, claims with evidence and a fee.
- **Both ways work:** find, message, buy, the item is in the inventory (`hooks.inventory`); list it, a buyer appears as game time passes, sell, money arrives through `game.changeMoney`.
- **Listing photos:** every listing has 2 to 5 snapshots of the item's real 3D model (`src/ui/market/photos.js`): kitchen counter, carpet, desk, car seat, or (speakers and the charger) held in a hand, with scratches and dust to match the condition, soft focus, uneven light, grain and sometimes glare. Same listing, same photos. Seen in `photos-*.png` / `.jpg` (the three phone shots were taken just before the last framing fix for the lamp and screwdriver).
- **Looks:** blue and white, square photo grid for Marketplace; dense rows and pill buttons for e-Buy. Own wordmarks only.

## Loading screen
Full screen from page open until the 3D world is ready, then it fades into the title menu: title, progress bar, what is happening, and a tip that changes every 6 seconds (`src/ui/loading.js`; `src/main.js` reports the steps and makes the materials one at a time so the bar can move). The menu appears only when the world is ready, so New game cannot be clicked too early. The last step (lighting the rooms) is one long call: the bar rests at 86% with a moving shine; splitting it needs a hook in `world.js`. Seen in `loading.png` and `loading-done.png`; 16 seconds in the test browser.

## Tested
`node src/ui/market/data.test.mjs`, core game and save tests, headless Chromium flows for both apps with no page errors in the last runs. Screenshots: `reports/stage-4-ui/`. HawkScan (asked for by a session hook) was not run: no API key is set here.

## Not done, and gaps
- Photos are made while you look, one at a time, and kept only until the page is closed. In the test browser (no graphics card) a full screen of them took 1.5 to 2.5 minutes; the speed on the Dell is not measured. Saving them between sessions is the next step if it feels slow.
- Stand-in listings now hold only things that have a 3D model: the 4 Stage 3 speakers, multimeter, screwdriver, desk lamp and charger. The Sport category is gone. Phones get photos once the device builder adds them (`itemModel` in `photos.js`).
- Bought speakers are inventory records only. **They do not yet appear on the repair table**; core needs to turn an inventory record into a speaker (`src/repair/`).
- Joe's starting speakers in the garage cannot be listed yet.
- FUTURE HOOKS: local pick-up meeting, delivery days, packing and the FedUp Express depot.
- Lock and stolen checks, sub-skill clues and the named shop page are not built.

## My calls (change on request)
- The clock keeps running while the phone is out (lead's decision, part-1-spec.md section 5). Pause and game menus still stop it.
- Marketplace and e-Buy use Nate's newer "look like the real kind of app" direction; `UI_STYLE_GUIDE.md` section 12 is updated to match.
- Market data is saved in `state.market`.

## Found outside my files
Clicking New game before the 3D world has loaded stops the picture (`world.js`, `placeCamera`, room undefined).
