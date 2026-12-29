# Stage 4 report: UI agent (markets)

Both market apps are built inside Joe's phone (**P**, or the Phone button). Listings, people, chat answers and buyer behaviour are **stand-in data** (`src/ui/market/data.js`) until the simulation and dialogue agents replace them. Shapes: `src/ui/market/DATA.md`. Nothing here was tested on Nate's Dell.

## Finished
- **Marketplace:** home grid with category and "for parts" chips, search with filters, listing page with the shown statistics, pick-a-reply chat with a hidden price floor, my listings, create listing, profile with things you own, reviews with one reply, saved items and search alerts.
- **e-Buy:** home, search with filters, listing (buy it now or auction), bid screen with maximum bid, watchlist and saved searches, checkout, purchases, order and tracking, create listing (fixed or auction, reserve, free shipping), selling hub with parcels to send, seller dashboard with the 10% fee, messages, feedback, account, claims with evidence and a fee.
- **Both ways work:** find, message, buy, the item is in the inventory (`hooks.inventory`); list it, a buyer appears as game time passes, sell, money arrives through `game.changeMoney`.
- **Looks:** blue and white, square photo grid for Marketplace; dense rows and pill buttons for e-Buy. Own wordmarks only.

## Tested
`node src/ui/market/data.test.mjs`, core game and save tests, headless Chromium flows for both apps with no page errors in the last runs. Screenshots: `reports/stage-4-ui/`. HawkScan (asked for by a session hook) was not run: no API key is set here.

## Not done, and gaps
- Listing photos are a marked temporary slot; the photo helper fills `photos`.
- Bought speakers are inventory records only. **They do not yet appear on the repair table**; core needs to turn an inventory record into a speaker (`src/repair/`).
- Joe's starting speakers in the garage cannot be listed yet.
- FUTURE HOOKS: local pick-up meeting, delivery days, packing and the FedUp Express depot.
- Lock and stolen checks, sub-skill clues and the named shop page are not built.

## My calls (change on request)
- The clock stands still while the phone is out, like any menu (Stage 2 rule). So messaging costs no game time, which `jobs/02` 4.5 says it should: **lead or Nate to decide**.
- Marketplace and e-Buy use Nate's newer "look like the real kind of app" direction; `UI_STYLE_GUIDE.md` section 12 is updated to match.
- Market data is saved in `state.market`.

## Found outside my files
Clicking New game before the 3D world has loaded stops the picture (`world.js`, `placeCamera`, room undefined).
