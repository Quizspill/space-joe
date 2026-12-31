# Stage 4 report: UI agent (markets)

Both market apps are built inside Joe's phone (**P**, or the Phone button). Listings, people, chat answers and buyer behaviour are **stand-in data** (`src/ui/market/data.js`) until the simulation and dialogue agents replace them. Shapes: `src/ui/market/DATA.md`. Nothing here was tested on Nate's Dell.

## Finished
- **Marketplace:** home grid with category and "for parts" chips, search with filters, listing page with the shown statistics, pick-a-reply chat with a hidden price floor, my listings, create listing, profile with things you own, reviews with one reply, saved items and search alerts.
- **e-Buy:** home, search with filters, listing (buy it now or auction), bid screen with maximum bid, watchlist and saved searches, checkout, purchases, order and tracking, create listing (fixed or auction, reserve, free shipping), selling hub with parcels to send, seller dashboard with the 10% fee, messages, feedback, account, claims with evidence and a fee.
- **Both ways work:** find, message, buy, the item is in the inventory (`hooks.inventory`); list it, a buyer appears as game time passes, sell, money arrives through `game.changeMoney`.
- **Listing photos:** every listing has 2 to 5 phone snapshots of the item's real 3D model, taken in eight places built from the game's own furniture and materials (`src/ui/market/photo-sets.js`): kitchen worktop, coffee table, kitchen table, workbench, carpet, sofa, car seat, held in a hand. Props in frame, 30 to 50 degrees down, first photo the front, wear and dust to match the condition. A blurred placeholder shows until each is ready. Saved in the browser (IndexedDB), so a listing is photographed once. Seen in `photos-contact-sheet.jpg` (8 listings, one per row), `photos-mp-home.png`, `photos-mp-listing.png`, `photos-placeholder.png`.
- **Looks:** blue and white, square photo grid for Marketplace; dense rows and pill buttons for e-Buy. Own wordmarks only.

## Loading screen
Full screen from page open until the 3D world is ready, then it fades into the title menu: title, progress bar, what is happening, and a tip that changes every 6 seconds (`src/ui/loading.js`; `src/main.js` reports the steps and makes the materials one at a time so the bar can move). The menu appears only when the world is ready, so New game cannot be clicked too early. The last step (lighting the rooms) is one long call: the bar rests at 86% with a moving shine; splitting it needs a hook in `world.js`. Seen in `loading.png` and `loading-done.png`; 16 seconds in the test browser.

## Tested
`node src/ui/market/data.test.mjs`, core game and save tests, headless Chromium flows for both apps with no page errors in the last runs. Screenshots: `reports/stage-4-ui/`. HawkScan (asked for by a session hook) was not run: no API key is set here.

## Not done, and gaps
- Speed in the test browser (no graphics card): a first screen of 18 photos took 28 seconds, 0 to 1 second after a reload. Not measured on the Dell. To get there the 3D view now stands still while the phone is out (one line in `src/main.js`).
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

## Live game hookup (Dec 31)

The two market apps now work with the repair game.

- **Buy:** a broken or working phone or speaker becomes a real thing on the table. If the table is full it is kept, and "Put on the table" gets it out (Marketplace, your profile).
- **Parts:** phone parts are sold on both apps. Fitting one on your own phone uses it up. The neighbour's parts stay free. If a phone of yours needs a part, one is always on e-Buy.
- **Sell:** your own phones and speakers, Joe's old speaker included, can be listed. A repaired one is worth the working price. It leaves the table while listed and is gone when sold.
- **Check:** `node tools/playthrough.mjs --market` bought a Pulse 15 with a cracked screen ($40) and its screen, repaired it, and sold it for $250. Money went from $151 to $376. The test gives Joe $200 first and sets that one listing's price and fault.
- **Photos:** `stage-4-ui/live-photos.jpg`.

Choices I made (change on request): 5 things fit on the table and shelf at once. Parts are sold for phones only; speakers still take parts from a donor speaker. A working thing is valued at the middle of its working price.

Not checked: nothing was tried on the Dell. Speakers bought on the market were not repaired in the browser (the data test covers phones only). Listings are still stand-ins.
