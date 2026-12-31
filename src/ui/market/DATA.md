# Market data (both apps)

`createMarket(game)` in `data.js` is the only door to market data. The screens never touch `game.state.market` themselves,
so the simulation and dialogue agents can replace the STAND-IN parts (`listing`, `person`, the chat answers in `reply`,
buyer behaviour in `update`) without touching a screen. Tests: `node src/ui/market/data.test.mjs`.

Time is a game minute counted from midnight of day 1 (`now(game)`). Money moves only through `game.changeMoney(amount, reason)`.

Saved in `game.state.market`:

| Field | Record |
|---|---|
| `listings` | `{ id, market: 'marketplace'\|'ebuy', sellerId, title, price, floor (hidden), value (hidden), photos: [url], description, condition, category, item, area, distanceKm, shipping (null local, 0 free), deliveryDays, postedAt, sold, stats: { saves, messaged, views, drops, relists, verified, vsMarket }, questions: [{ q, a }], auction?: { endsAt, bid, bids, rivalMax (hidden), myMax, leading } }` |
| `item` | `{ kind: 'speaker', sheet, colour, name }` or `{ kind: 'thing', key, name }` |
| `people` | sellers and buyers by id: `{ name, hue (avatar), rating, sales, feedback %, since, replyMins, trust, others, reviews: [{ stars, text, daysAgo }] }` |
| `convos` | `{ id, market, side: 'buy'\|'sell', listingId, withId, msgs: [{ from: 'me'\|'them', text, at }], offer, agreed, closed, unread }`. Reply choices: `choices(id)` |
| `orders` | `{ id, market, listingId, sellerId, title, price, shipping, at, status, feedback, dispute?: { evidence, resolvesAt, result } }` |
| `mine` | the player's listings: `{ id, market, itemId, title, price, condition, description, firm, photos, postedAt, status: 'active'\|'sold'\|'ended', views, shipping, shipCost, honest (hidden), nextAt, auction?, soldFor, fee, payout, profit, toShip }` |
| `watch`, `searches` | listing ids; `{ id, market, filters, seenAt }` |
| `rep` | `{ marketplace: { reviews }, ebuy: { reviews } }`, two separate reputations; a review is `{ stars, text, from, at, reply }` |

Bought items go to `game.state.hooks.inventory`: `{ id, kind, sheet?, colour?, key?, name, title, category, condition, paid, from, day, value, listed }`.
Pictures are not part of the game save: `photos.js` renders them from the item's 3D model (`takePhoto(key, { item, condition }, n)`), 2 to 5
per listing, the same every time, in the places of `photo-sets.js`, and keeps them in their own IndexedDB store. Screens put `photo(x)` or `gallery(market, listing)` (parts.js); the
phone fills them in. `item.kind` is `speaker`, `phone` (with `faults`), `part` (with `sheet`, `slot`) or `thing`.
A bought or own phone or speaker is a device in `state.repair.devices` (`item.dev`); `place(itemId)` puts it on the table or away (`stored`).

FUTURE HOOKS in `data.js`: the local pick-up meeting, delivery days on e-Buy, packing and the FedUp Express depot.
The save check keeps `state.market` as it is (unknown keys are kept); the screens escape every text they show.
