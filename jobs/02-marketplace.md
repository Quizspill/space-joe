# JOB 2: MARKETPLACE BUYING AND FLIPPING (file 2 of the jobs; read `00-shared-rules.md` first)

## 4. JOB 2: MARKETPLACE BUYING AND FLIPPING

### 4.1 What it is **[DECIDED]**
A Facebook Marketplace-style app. The player buys items cheap and sells them for more, with or without repairing them. It supports every other job (buying broken devices, parts, tools, materials) and is also a job on its own.

### 4.2 The app's screens **[DECIDED, approved by Nate Dec 28, 2026]**
- **Home feed** of listings near the player, with filters (distance, price, category, newest).
- **Search** by keyword.
- **Listing page:** photos (some good, some poor, some misleading), price, description, condition claim, location and distance, time posted, seller profile and rating.
- **Messages:** conversations with sellers and buyers.
- **My listings:** the player's items for sale and their offers.
- **My profile:** ratings, reviews, reputation by category, joined date.
- **Saved items and alerts:** the player can save searches (a skill-level feature).
- **Filters for parts and electronics [DECIDED, Nate Dec 27/28, 2026]:** a filter for "for parts or not working" listings and for electronics, so the player can quickly find items to scrap or harvest for parts. See Section 3.6b.

### 4.2c Two markets **[DECIDED, Nate Dec 28, 2026]**
There are TWO places to buy and sell, not one:
1. **The local marketplace** (Facebook Marketplace style): people in the player's own town. Local pickup and drop-off, face-to-face meetups, branching chat. Everything in Sections 4.2 to 4.8 describes this market.
2. **A national online marketplace** (eBay style): not limited to the player's town. Buyers and sellers are anywhere, so items are SHIPPED. Same hidden-stats idea (Section 4.3b and 3.2b) applies to its sellers and buyers.
**[DECIDED, approved by Nate Dec 28, 2026]** differences: wider buyer pool and rarer items, shipping costs and fees, slower deals (days in transit), different scams (fake tracking, "item not received" claims, return abuse), and no face-to-face inspection, so photos, descriptions and seller ratings matter more. **[DECIDED, Nate Dec 28, 2026]** the national market has BOTH fixed-price listings and auctions; the seller picks per item. **[DECIDED, Nate Dec 28, 2026]** e-Buy fee: the SELLER pays a cut of each completed sale only, with no listing fee, so listing is free and an unsold item costs nothing in fees. **[START VALUE]** about 10 percent of the sale price (the exact number is a tuning value, not yet approved). **[DECIDED, Nate Dec 28, 2026] e-Buy auction rules:** the seller picks the length (1, 3, 5 or 7 game days) and the starting price, and may set a hidden reserve (a minimum; if bids do not reach it the item does not sell). Buyers raise the price in small steps, most bidding happens in the last hour, and rival bidders each have a hidden budget and patience (some drop out early, some push hard at the end). Shady sellers can use fake bids to push a buyer's price up (hidden stat, Section 3.2b). **[DECIDED, Nate Dec 28, 2026] shipping cost:** the seller chooses per listing, either the buyer pays a shown shipping price or the seller offers "free shipping" and builds the cost into the price (free shipping can help an item sell faster but cuts the seller's profit). **[OPEN]** its buyer and seller types. The national market is for BUYING as well as selling: the player can buy rarer parts and devices that are not in the player's town. **[DECIDED, confirmed by Nate Dec 28, 2026]** buying on e-Buy works the other way round from selling: the player pays first, then the seller ships, and the parcel takes days to arrive (the player waits, and can track it). The same hidden-stat sellers (Section 4.4b), scams and shipping risks apply to the player as a buyer. **[DECIDED, Nate Dec 28, 2026] Disputes and refunds on e-Buy:** if a seller scams or misdescribes an item, the buyer can file a dispute and SOMETIMES gets the money back, but it is a GAMBLE: the result depends on the player's evidence (listing, photos, tracking, messages), the seller's hidden stats and the site's rules, and a good case can still lose. The same applies when the player is the seller facing a buyer's claim. **[DECIDED, Nate Dec 28, 2026]** if the seller's reviews show the SAME complaint from earlier buyers (the seller has done it before), the player's dispute is EASIER to win. **[DECIDED, Nate Dec 28, 2026]** how long a dispute takes depends on the case: simple ones with clear evidence are quick, and messy ones (weak evidence, a slippery seller) drag on. **[DECIDED, Nate Dec 28, 2026]** filing a dispute costs a small fee, and LOSING one costs a SMALL reputation hit (the e-Buy reputation only, per Section 4.8). Filing is therefore a real decision, not a free try. **[START VALUE]** the fee size and the reputation hit size. **[DECIDED, Nate Dec 28, 2026]** what decides a dispute is MOSTLY THE PLAYER'S EVIDENCE (listing screenshots, photos, tracking, saved messages): clear proof almost always wins, and the gamble only appears when the evidence is thin or missing. The same applies when the player is the seller defending a buyer's claim: good photos taken before shipping and proof of drop-off protect the seller. **[OPEN]** the exact evidence-to-win numbers (to be set as START VALUES by the build agents and reviewed by Nate).

### 4.2d Shipping **[DECIDED, Nate Dec 28, 2026: shipping IS in Part 1; kept simple like a real small seller]**
Nate's description: the seller packs the item in a box, prints a label, brings it to the game's version of FedEx, and that is done. The player does the same steps a real small seller does:
- Pack the item (box, padding, tape; a hands-on action).
- Get the label (weight and size decide the price; a hands-on step).
- Bring the parcel to the in-game carrier (a FedEx-like company; **[DECIDED]** invented name, **[OPEN]** which name) and hand it over. The player's side then ends.
- **[DECIDED, Nate Dec 28, 2026]** after drop-off things CAN still go wrong, rarely: a parcel can be lost, damaged or late, and a buyer can claim "item not received" or "not as described". Careful packing, insurance and tracking matter. **[OPEN]** the exact odds, whether insurance exists and costs, and how disputes are settled.
- **[DECIDED, Nate Dec 28, 2026]** order of events on a shipped sale: the buyer PAYS FIRST, then the player ships. How long a listing takes to sell varies and depends on the price, description, photos and similar listing quality (the player's listing choices in Section 4.7 steps 2 to 5). **[DECIDED-BULK]** because the money arrives before delivery, a later dispute or lost parcel can claw the money back. **[DECIDED, Nate Dec 28, 2026]** the local market pays AT the meetup (cash or transfer after the buyer inspects the item, see 4.7 step 7), not up front.

### 4.2e Invented brands **[DECIDED, Nate Dec 28, 2026]**
No real brand names appear in the game. Every real-world company is replaced by an invented, parody-style version, the way GTA names its fake brands (for example GTA's Snapmatic stands in for a real photo app). This covers the local marketplace, the national marketplace, the shipping carrier, and every other app, store, phone, console, car or company in the game. Claude Code must not use real brand names in the game's text, logos or models. **[DECIDED, Nate Dec 28, 2026] names:** the local market is called **Marketplace**; the national market is called **e-Buy**; the shipping carrier is called **FedUp Express**. **LEGAL FLAG (Claude is not a lawyer, nothing here is verified):** "e-Buy" is very close to a real brand's name and "FedUp Express" is close to a real carrier's, and "Marketplace" is also the name of a real product's feature. For a private hobby build this is low risk, but if the game is ever published or sold, these may need to change. So Claude Code MUST keep every brand name in ONE central file (a names list) and never hard-code them in text, art or code, so each can be renamed in one place. Applies to the whole game, not just this section. **[OPEN]** names for all other apps, stores and companies (to be chosen later one at a time).

### 4.2f e-Buy app screens **[DECIDED, approved by Nate Dec 28, 2026]**
The e-Buy app has these 12 screens (every one needs a finished, detailed look; see Section 4.13):
1. Home: categories, today's deals, auctions ending soon.
2. Search and filters: price, condition, fixed price or auction, seller rating, shipping cost.
3. Listing page: photos, price or current bid with a countdown, condition claim, shipping cost and delivery estimate, seller profile, questions and answers.
4. Bid screen: place a bid or set a maximum bid.
5. Watchlist and alerts: items and searches the player is following.
6. Checkout: the buyer pays first.
7. My orders and tracking: parcels on the way, with a tracking page.
8. Selling hub: active listings and auctions, sold items, and a to-do list of parcels to pack and ship.
9. Create listing: photos, title, description, fixed price or auction (length, start price, hidden reserve), and who pays shipping.
10. Seller dashboard: the 10% fees, payouts and e-Buy reputation.
11. Messages: text only (Section 4.5).
12. Disputes: file a claim, attach evidence (listing screenshot, photos, tracking, saved messages), see the status, filing fee shown.
Nate saw rough layout sketches of screens 3, 8 and 12 and approved the list ("I like it"). The sketches are NOT final art; the real look is built by the build agents to the detail rules in Section 4.13.

### 4.3 Listing truth **[DECIDED, approved by Nate Dec 28, 2026, with the review addition (item 9, corrected by Nate)]**
Each listing has a hidden truth set. The photos, title and text reflect the seller's type, not the truth. Every item below leaves CLUES the player can find by looking closely at the photos, reading the description, asking questions, or inspecting the item in person; nothing is shown directly.
1. Real condition and real fault (the actual state, which can differ from the claim).
2. Whether the claimed fault is the real fault (for example "won't turn on" may be a dead battery, a bad charge port or a dead board, each a very different repair).
3. Hidden value (what it is worth fixed, and what its parts are worth).
4. Seller honesty (follows the seller type in Section 4.4 and 4.4b).
5. The seller's real lowest price (they refuse to go below it however the player haggles).
6. Missing or swapped parts (for example a cheap replacement screen, or a part already taken out).
7. Photo truth (the photos show the real item, old photos from before it broke, or someone else's photos).
8. Whether the item exists at all (a scam listing with nothing behind it).
9. **Reviews showing the seller has done it before [Nate's addition, corrected by Nate Dec 28, 2026]:** if the seller's reviews (or the reviews of other buyers) show earlier complaints of the SAME problem (for example "item not as described", "empty box", "phone was locked"), that is a pattern. It is a clue for the player BEFORE buying, and it makes a DISPUTE EASIER TO WIN, because the site can see the seller has done it before (Section 4.2d disputes rule: evidence mostly decides, and a seller's pattern of the same complaint counts as extra evidence for the player). Reviews shown on a listing can still be faked, unfair or old (Section 4.3b), so the player reads clues (wording, dates, same complaint repeated). **[OPEN]** how much a pattern shifts a dispute (build agents set a START VALUE; Nate reviews).
**[DECIDED, Nate Dec 28, 2026]** locked and stolen devices ARE in the game (see Section 4.3c).

### 4.3c Locked and stolen devices **[DECIDED, Nate Dec 28, 2026; only the book title, whether a stolen device's motherboard is also bad, and the exact hit sizes remain open]**
- **Locked** means the device is still tied to a previous owner's account, so it looks fine but cannot be used. **Stolen** means the seller had no right to sell it.
- Both can appear at ANY device tier. A phone (or laptop, console and so on) can be locked or stolen whatever tier of device it is. The player can buy them like any other listing.
- **[DECIDED, Nate Dec 28, 2026, corrected by Nate]** locked and stolen devices can be BOUGHT at any tier, but getting past the lock or flag (so the device can be repaired and sold as a normal one) needs EITHER a higher tier OR the matching SUB-SKILL for that problem. Without one of those, the device cannot be fixed and flipped. **[DECIDED, Nate Dec 28, 2026]** the tier is TIER 3 (level 5, [START VALUE] per Section 3.9), OR the player has the "cyber" SUB-SKILL (Nate's words: "the cyber stuff sub skill"), whichever the player gets first. **[DECIDED, Nate Dec 28, 2026]** it IS an ordinary sub-skill: it is the existing "Software and firmware" sub-skill of Section 3.9 (unlocks, flashes, resets), and it levels up like every other sub-skill, by doing. **[DECIDED, Nate Dec 28, 2026]** how the player gets it: BOTH studying and practice (Nate chose option 3): studying (a course or book that costs money and game time) gives the first level, and practice on real devices raises it from there. **[Claude's reading, Nate can change]** studying applies to this sub-skill; whether all sub-skills can be studied is not decided. **[DECIDED, Nate Dec 28, 2026]** there is NO minimum sub-skill level to get past a lock: it can be done whenever, but the Software and firmware sub-skill only STARTS GAINING (xp and levels) once the player has BOUGHT THE BOOK; before that it does not gain at all. **[Claude's reading, Nate can change]** with the book the player can try a lock at any time, and how well it goes depends on the device and the player's hands-on work and current sub-skill level. **[DECIDED, Nate Dec 28, 2026]** the book is sold at the electronics parts shop (on the shelves, a real modelled book) AND as used copies on Marketplace and e-Buy. A second-hand copy can be fake, out of date or missing pages, so the normal seller and listing-truth rules apply (Section 4.3). **[START VALUE]** the new book costs about $35 (a big spend with a $100 start, so it is a real choice); used copies cost less. **[OPEN]** the book's invented title (goes in the central names file, Section 4.2e).
- **[DECIDED, Nate Dec 28, 2026]** a locked or stolen device the player cannot get past can be SCRAPPED FOR PARTS (some money back). Nobody takes a stolen device away. **[DECIDED, Nate Dec 28, 2026, replaces the earlier "no reputation hit"]** a stolen device CAN be bought, but if the player USES it for anything (scrapping it, repairing it, selling it or its parts and so on) it HURTS the player's REPUTATION. Only owning it unused costs no reputation. **[DECIDED, Nate Dec 28, 2026]** ALL the player's reputations take a SMALL hit: Marketplace, e-Buy and repair (customer) reputation (Section 4.8). **[START VALUE]** the size of each hit (small, and larger if the player keeps doing it).
- **[DECIDED, Nate Dec 28, 2026]** when a LOCKED device is scrapped, its MOTHERBOARD is bad (it is still tied to the old owner's account, so it cannot be reused or sold as a working part, like in real life). Only its scrap value (metal, board material) is left. Every other real part (screen, battery, RAM, storage, camera, speaker, charge port, casing and so on) is still good and keeps its normal condition and value (see the REAL INSIDES RULE in Section 3.6b). **[OPEN]** whether a STOLEN device's motherboard is also bad when scrapped.
- **[DECIDED, Nate Dec 28, 2026]** a seller can BLOCK the power-on check (for example "the battery's dead, I'll charge it for you", "just trust me", or rushing the player). How likely this is depends on the seller's hidden stats and type (Sections 3.2b, 4.3b, 4.4), so dishonest or sneaky sellers do it more. It can ALSO happen with sellers who have a good reputation, but less often. A blocked check is a red flag the player has to spot and decide about (refuse, walk away, insist, or buy anyway at a lower price).
- **[Claude's call, Nate can change]** the game keeps "getting past a lock" abstract (a skill-gated hands-on step with no real-world unlocking instructions in the spec).
- **Checking:** at a local meetup (the exchange) the player CAN check the device in person for a lock or a stolen history. On e-Buy the player CANNOT check before buying (shipped, no hands-on inspection), so the player only learns the truth when the parcel arrives.
- **[DECIDED, Nate Dec 28, 2026]** HOW the check works: the player just POWERS THE DEVICE ON. A LOCKED device shows it on the screen (a lock-out screen tied to the previous owner's account, like the real-world one but in the game's invented brand style, Section 4.2e). A STOLEN device shows a message on the screen such as "reported stolen, please return" (wording written by the dialogue agent). The player sees it at the meetup before paying. On e-Buy the player cannot do this before buying; the same screens appear when the parcel arrives and is powered on.
- **[DECIDED, Nate Dec 28, 2026]** e-Buy disputes: if a device arrives locked or stolen and the listing did not say so, the buyer can file a "not as described" dispute, and it follows the normal evidence rule (Section 4.2d): good evidence (a photo of the lock or stolen screen, the listing, the tracking) usually wins. If the seller honestly listed it as locked, stolen or "for parts", there is no valid dispute. A seller whose reviews show the same complaint before makes the dispute easier to win.

### 4.3b Listing statistics **[DECIDED, approved by Nate Dec 27, 2026]**
Every marketplace listing carries statistics. Some are SHOWN to the player and can be faked by the seller. Others are secretly TRUE and the player can only read clues. The gap between shown and true is a core part of the game.

**Shown on the listing (can be faked or manipulated):**
- Trust badge or reliability score (for example "Trusted seller" or "92% reliable"), built from past sales, which can be fake sales
- Sales count and star rating (for example "52 sales, 4.9 stars")
- Member since (account age)
- Reply time (for example "usually replies within 1 hour")
- Price vs market (for example "38% below similar listings")
- Interest level (for example "7 people saved this", "3 messaged today"), which can be faked to create pressure
- Listing age and number of relists
- Price drops (for example "dropped $20 three times")
- Verified photos count
- The seller's other listings (number and what they are)
- Distance and area
- Condition tag (the seller's claim)

**Secretly true about the item and seller (hidden numbers, the player reads clues):**
- Real reliability of the seller (can be far below the badge)
- Fake-sales share (how much of their history is fake or bought)
- Too-good-to-be-true chance (grows as the price falls below real value, never exactly 100 percent)
- Real condition and number of faults
- Genuine vs clone or counterfeit
- Hidden value (rare model, valuable part inside)
- Stolen-goods chance
- Description honesty gap (how far the listing differs from the truth)
- Repair difficulty and whether it is repairable at the player's level
- Whether the item exists at all

**How the gap works:** a badge might say "92% reliable, 52 sales" while the truth is 31% reliable with most sales faked. Clues the player can read include: reviews all posted in a short burst, an account only a few weeks old, no review having a photo, repeated wording, stock photos, pressure to pay first. Higher Trading skill reveals more clues. Some clues can point the wrong way, so the player can be wrong in either direction (trusting a scammer, or walking away from a real bargain).

(The longer list of seller, customer and supplier stats in Section 3.2b is still **[DECIDED-BULK]** and has not been approved yet.)

### 4.4 Local Marketplace seller and buyer types **[DECIDED, approved by Nate Dec 28, 2026; replaces the older 9-type list]**
Each type has its own hidden stats (Section 3.2b), its own chat style (dialogue agent) and its own habits. Two people of the same type are never the same: stats are rolled with variation. Local people are met face to face at pickup.

**SELLERS (when the player buys locally):**
1. Honest and clueless: does not know what is wrong; price may be too high or too low.
2. Honest and desperate: needs cash quickly, accepts low offers, may add extras.
3. Flipper who knows the value: barely negotiates, accurate descriptions.
4. Scammer: stolen photos, vague answers, wants payment first, pushes urgency, wants to move off the app.
5. Hoarder or estate sale: big mixed lots, hidden bargains and junk, will not split items.
6. Shop clearing stock: consistent quality, set prices, bulk.
7. Collector: knows rare items, will not be fooled, may overpay for the right item.
8. Friendly regular: after good dealings gives first pick and tips.
9. Rude or flaky: no-shows, changes price at pickup, haggles in person.
10. Chatty seller: talks for ages, gives free extras if the player listens.
11. Moving-house seller: needs everything gone by a deadline.
12. Divorce or breakup seller: dumps things cheap.
13. Teen seller with a parent present.
14. Elderly seller selling a late relative's tools.
15. Pushy seller: will not let the player inspect properly.
16. Wrong-address seller: moves the meetup to a strange spot.
17. Honest repair-shop owner with unclaimed devices.
18. Neighbour with a "free, come get it" pile.
19. Seller who changes the price at the door.
20. Seller with a hidden gem who does not know it.

**BUYERS (when the player sells locally):**
1. Bargain hunter.
2. Impatient buyer.
3. Picky buyer.
4. Reseller.
5. Collector.
6. Urgent buyer.
7. Scammer: fake payment or bad cheque.
8. No-show.
9. Late buyer.
10. Buyer who haggles in person at the door.
11. Friendly regular.
12. Lowball texter.
13. Buyer who wants a free test or demo for ages.
14. Gift buyer on a deadline.
15. Buyer who brings a friend who knows tech.
16. Parent buying for a kid.
17. Buyer who tries to pay less than agreed at pickup.
18. Complainer who messages afterwards.
19. Repair hobbyist buying for parts.
20. Competitor who copies the player's listing.

**[OPEN]** how often each type shows up; how many types appear together in one game week.

### 4.4b e-Buy seller and buyer types **[DECIDED, approved by Nate Dec 28, 2026; he asked for many types, not 4]**
Each type has its own hidden stats (Section 3.2b), its own chat style (dialogue agent), and its own habits. Two people of the same type are never the same: stats are rolled with variation, and names, photos, writing and prices differ. New types can be added later without changing the rest.

**SELLERS (when the player buys on e-Buy):**
1. **Honest hobbyist:** clears their own stuff, fair prices, basic packing, slow replies.
2. **Professional dealer:** fair but firm prices, fast shipping, good packing, ratings in the thousands, rarely negotiates.
3. **Liquidator:** big mixed lots or "returns pallet" boxes; cheap per item, surprises inside, no testing, no returns.
4. **Estate clearer:** whole collections from a house clearance; often undervalued gems, vague descriptions.
5. **Parts harvester:** sells only for-parts items, honest about faults, sells piece by piece.
6. **Refurbisher:** repairs and resells; fair price, decent test notes, some hide the repair.
7. **Rare-parts collector:** high prices but real value, knowledgeable, picky about buyers.
8. **Overseas bulk seller:** very low price, long shipping time, mixed quality, risk of copies.
9. **Counterfeit seller:** sells fake or clone parts and devices as real; convincing photos, a price that is "too good".
10. **Scammer (empty box):** ships a brick, an empty box, or nothing; fake tracking number.
11. **Bait-and-switch seller:** photos of a good item, ships a worse one.
12. **Shill-bid seller:** fake bidders push auction prices up.
13. **Stolen goods seller:** a good price, a cagey story, no receipts (hidden stat; consequences OPEN, see 3.2b).
14. **Desperate seller:** needs money fast; low price, honest, quick to deal.
15. **Clueless seller:** does not know what they have; sometimes a bargain, sometimes junk.
16. **Over-optimist:** thinks their item is worth far more; high price, stubborn.
17. **Slow shipper:** the item is fine but takes forever to dispatch; tests patience.
18. **Hoarder:** loads of listings, little organisation, treasure and junk together.
19. **Student or teen seller:** small cheap items, quick chats, inconsistent packing.
20. **Repair-shop clearance:** unclaimed customer devices, locked or untested, cheap.

**BUYERS (when the player sells on e-Buy):**
1. **Casual buyer:** buys at the asking price, fast, polite, leaves a fair review.
2. **Bargain hunter:** always offers low, haggles hard, will walk away.
3. **Collector:** pays well for rare or mint items, asks lots of questions, picky about condition.
4. **Reseller:** wants a low price and bulk, buys to flip, may ask for a discount on many items.
5. **Impatient buyer:** wants it shipped now, sends many messages, sensitive to delays.
6. **Picky buyer:** asks for more photos, measurements and serial numbers; may still complain afterwards.
7. **Gift buyer:** needs it by a date, cares about the box and packing.
8. **Repair hobbyist:** buys for-parts items, understands faults, rarely complains.
9. **Return abuser:** buys, uses, then claims "not as described" to get money back.
10. **"Item not received" claimer:** says the parcel never arrived even when it did.
11. **Scammer (fake payment):** fake payment proof, overpay-and-refund, a wrong or risky address.
12. **Sniper bidder:** waits for the last seconds of an auction to bid.
13. **Bidding-war rival:** pushes the price up on a good item, may drop out suddenly.
14. **Non-paying bidder:** wins and never pays; wastes the listing time.
15. **Foreign buyer:** needs long shipping, may ask for customs or odd packaging.
16. **Lowball sniper:** sends offers far under the price to many listings, rarely buys.
17. **Loyal regular:** buys again and again if treated well; asks for first pick.
18. **Complainer:** buys, then complains about small things; may raise a dispute.
19. **Enthusiast reviewer:** leaves detailed, glowing reviews if pleased; raises a seller's reputation.
20. **Competitor seller:** buys the player's item to copy or undercut the listing.

**[OPEN]** (the local Marketplace set is in 4.4, approved); how often each type shows up; how many types appear together in one game week.

### 4.5 Messaging and haggling (how the player plays it) **[DECIDED, approved by Nate Dec 28, 2026, with the two additions below]**
- Conversations are real back-and-forth with typed choices and free selectable phrases, not a slider.
- The player can ask for more photos, a video, a test, the serial number, the history, the reason for sale.
- Sellers react to how the player asks. Rude or lowball openers can end the deal.
- Offers and counteroffers; the seller's real floor is hidden.
- Trading skill improves the player's read on whether a seller is lying or desperate and what the item is really worth.
- Time passes while messages are exchanged (live clock).
- **Added (approved):** chats on e-Buy are text only, because the player never meets those people. Face-to-face chat happens only at local pickup.
- **Added (approved):** the dialogue agent writes the branching chat for both markets (Section 16 and AGENTS.md C12).

### 4.6 Pickup (physical meeting) **[DECIDED, approved by Nate Dec 28, 2026, with the addition below]**
- Arrange a time and place; the player must travel there, which costs game time and money (transport).
- **Added (approved):** meetups happen OUTDOORS in the town: a driveway, the street, the Uptown market square or a parking lot. Buyers can also come to the player's own driveway or garage. A home interior is only entered during an odd job (neighbours' homes, loaded when the job starts). Most town buildings cannot be entered, so a meetup never happens inside one.
- At pickup the player can inspect the item and walk away, renegotiate, or buy.
- Things can go wrong at pickup: the item is worse than described, the seller is late, the seller changes the price, a different item is brought, a no-show.
- **[DECIDED, Nate Dec 28, 2026] Meetup risk: tricks only.** Buyers and sellers can cheat the player, no-show, change the price, bring the wrong item or run a scam. Nobody ever threatens the player, and there is no violence, robbery or fight at meetups.
- **[DECIDED, Nate Dec 28, 2026] Travel:** the player STARTS WITH A BIKE. They can spend money on a car, or just keep biking; the car is an optional purchase, not a forced step. **[DECIDED, approved with Section 4.6]** biking is slow, has a distance limit per trip, carries only small loads, and is affected by weather and tiredness; a car is faster, carries bigger loads (big items, scrap, auction hauls), and costs money to buy, fuel, insure and repair. **[OPEN]** the car's price and type, whether a car can break down or be repaired by the player (link to Job 4), whether buses or walking exist as extra options, and the bike's exact range and load limit.

### 4.7 Selling the player's items **[DECIDED, all 8 steps approved by Nate Dec 28, 2026; the failure table, the time guide and the sub-skills are also approved; only the [OPEN] items at the end of 4.7 remain]**
Selling is a full process like repair, not a button. It applies to everything the player sells: repaired devices, flipped items, parts, things from other jobs (built items, 3D prints, scrap parts). All actions are by hand (mouse/keyboard), steps can be skipped when not needed (skipping carries real risk), time depends on the player's own speed, and all chat is branching (Section 16).

**Step 1: Prepare the item.** **[DECIDED, approved by Nate Dec 28, 2026]**
- Clean it (wipe, polish, remove stickers or dust: a short hands-on action; a cleaner item photographs and sells better).
- Final test, so the player knows its true state. Skipping the test is allowed and risky (a hidden fault becomes a return or a bad review).
- Gather what goes with it: charger, box, cables, manual, receipts. A complete set sells higher; a missing charger lowers the price.
- Factory reset or wipe personal data on devices. Skipping this can leak the customer's data and cause an event.

**Step 2: Work out the price.** **[DECIDED, approved by Nate Dec 28, 2026]**
- The player checks similar listings (sold and active), condition, demand, season and the item's tier. A price-check tool unlocks with Trading skill; beginners compare by hand.
- Decide a listing price, a "lowest I'll accept" price (the player's own floor) and how much room to leave for haggling.
- Too high: no buyers, the listing goes stale. Too low: fast sale, lost profit, attracts resellers and scammers.

**Step 3: Photograph it (3D bench view).** **[DECIDED, approved by Nate Dec 28, 2026]**
- The player sets lighting, background and angle, and takes the photos by hand. Photos can be good, flat, dark or blurry; Photography skill and a better camera or light improve them.
- Include honest photos of flaws, or hide them (angle, lighting, a crop). Hiding is possible and creates a hidden stat that affects disputes (Section 4.3b).
- Photo count and a short video affect trust and response speed.

**Step 4: Write the listing.** **[DECIDED, approved by Nate Dec 28, 2026]**
- Title, description, condition tag, category, price, location, pickup or shipping options, and whether the price is firm or negotiable.
- Honesty level: an honest listing builds trust and sells slower to bargain hunters; an exaggerated listing sells fast and risks disputes and reviews. The listing's SHOWN stats and the TRUE stats can differ, as for every listing (Section 4.3b).
- Optional: a warranty (a few days, a week) raises price and trust but obliges the player to fix or refund.

**Step 5: Publish and wait (game days).** **[DECIDED, approved by Nate Dec 28, 2026]**
- The listing goes live; buyers arrive over game hours and days, not instantly. The player keeps working on other jobs meanwhile.
- Time of day, season, category and how fresh the listing is affect how many messages arrive. The player can bump, relist, lower the price or add photos (small costs or limits apply).

**Step 6: Handle buyers (branching chat).** **[DECIDED, approved by Nate Dec 28, 2026]** Buyer types: bargain hunter, impatient, picky, reseller, urgent, scammer, and a nice regular. Each buyer has hidden stats like sellers (Section 3.2b): real budget, honesty, patience, scam risk, whether they will show up.
- Messages arrive; the player replies with the branching chat (never ends after one exchange).
- Common messages: "Is this still available?", lowball offers, questions about a flaw, requests for a discount or a swap, a "will you ship?" request, an offer to pay by a risky method.
- Scam attempts the player must spot: overpay and refund, fake payment screenshot, a request to move off the app, a fake courier, a stolen payment, a no-show who wastes the player's time.
- The player can accept, counter, decline or ignore. Rude or slow replies lose buyers.

**Step 7: Hand-off and payment.** **[DECIDED, approved by Nate Dec 28, 2026]**
- **Local pickup:** set a time and place (the garage, a public place), then meet face to face (branching chat). The buyer inspects the item and may renegotiate on the spot, claim a new flaw, or walk away. Risk of a no-show, a late buyer or a changed price.
- **Payment:** cash (count it, check for fake notes with skill), an app transfer (check it really arrived, not just a screenshot), or a held payment. **[OPEN]** which payment methods exist in Part 1.
- **Shipping:** **[DECIDED]** shipping is in Part 1 (see 4.2d). Pack it (box, padding, a hands-on packing action; poor packing means damage), print a label, pay postage, drop it off, tracking, lost or damaged parcels. Higher price, wider buyer pool, more dispute risk.
- Hand over the item and the extras. Missing extras or the wrong item hurt the review.

**Step 8: After the sale.** **[DECIDED, approved by Nate Dec 28, 2026]**
- Both sides rate each other. Reviews come from what really happened, with variation in tone and fairness (Section 4.8).
- Returns, refunds and disputes can happen: the buyer says it broke, claims it was not as described, or asks for money back. The player's honesty level, warranty, notes, photos and test records decide who is right. Keeping repair notes and a test record is evidence.
- A device the player repaired can come back with a new fault; fixing it for free, partly refunding, or refusing all have consequences for reputation.
- Record the profit: price, costs (parts, fees, time, transport), and what was learned (price knowledge, buyer contacts).

**How selling goes wrong (and how each one happens): [DECIDED, approved by Nate Dec 28, 2026]**

| Failure | How it happens |
|---|---|
| No buyers | Price too high, poor photos, a thin description, wrong time or season. |
| Sold too cheap | No price research, an impatient seller, a lowball accepted. |
| Scammed | Fake payment proof, overpay and refund, a stolen payment, a fake courier, a bad cheque. |
| No-show or time waste | A buyer with a hidden low reliability stat; poor planning of the meeting. |
| Dispute or return | A hidden fault, an exaggerated listing, a missing accessory, a buyer who lies. |
| Bad review | An unhappy buyer, an unfair buyer, a slow reply, a rude chat. |
| Data leak | The player did not wipe the device before sale (event, reputation hit). |
| Damaged in shipping | Poor packing, rough handling. **[DECIDED: yes, rarely, see 4.2d.]** |
| Tired mistakes | Clumsy photos, wrong price typed, a missed message late in the day. |
The red warning tint ramps up when a conversation or a payment is showing scam signs, or when a price or a listing choice is heading toward a likely loss.

**Time [DECIDED, approved by Nate Dec 28, 2026; the numbers are ROUGH GUIDES ONLY, never hard locks or timers]:** the game clock ticks at the same steady rate (1 real minute = 1 game hour) no matter what the player does, and how many game hours a task takes comes only from how long the player actually takes to do it. The numbers below are only a rough idea of a beginner's range (to help tune the game and to give players a feel), NOT fixed durations. Never force a task to take a set time. (game hours): preparing and cleaning 0.25 to 1, pricing 0.25 to 1, photographing 0.5 to 1.5, writing the listing 0.25 to 0.75, each buyer chat a few minutes to an hour, a pickup including travel 1 to 3, packing and shipping 1 to 2. Waiting for buyers runs in the background over days.

**Sub-skills [DECIDED, approved by Nate Dec 28, 2026] (Trading, shared with Section 4.9):** Pricing (accuracy), Listing quality (photos and wording), Negotiation, Scam spotting, Customer handling (reviews, disputes), Logistics (pickup, packing).

**[DECIDED, Nate Dec 28, 2026] Payment methods:** cash plus app transfers. Local sales are paid in cash or by a payment app (invented name) at the meetup, so fake payment screenshots and bad transfers are possible scams. e-Buy uses its own payment system where the buyer pays first (see 4.2d). **[OPEN]** the payment app's invented name.
**[DECIDED, Nate Dec 28, 2026] How scams are shown:** clues only plus a skill hint. The game never announces a scam; the player reads the signs (a fake-looking screenshot, a rushed seller, a price too good to be true). A higher Trading level makes the clues clearer (for example a faint warning on a suspicious detail), but never states the answer. If the player misses the signs, they lose out.
**[DECIDED, Nate Dec 28, 2026] Seller shop:** the player starts with individual listings only, and a named SHOP page (a shop name, logo and a shelf of items, with reputation built around it) UNLOCKS LATER at a higher Trading level. **[OPEN]** the exact level it unlocks at, its cost (if any), and what the shop page adds beyond listings.

### 4.8 Reputation **[DECIDED, approved by Nate Dec 28, 2026, with the three additions below]**
- Overall rating plus per-category (electronics repair, flipping, tutoring, photography, and so on).
- Reviews are generated from what really happened, with variation in tone, fairness and detail.
- Good reputation: better offers, regulars, more messages, trust. Bad reputation: lowball offers, fewer buyers.
- **Added (approved):** Marketplace (local) and e-Buy each have their OWN separate reputation; a good name in one does not carry to the other.
- **Added (approved):** some buyers leave unfair reviews; the player can reply once to a review, and a good reply can soften it.
- **Added (approved):** high reputation unlocks the seller shop (Section 4.7) and trusted-seller status.

### 4.9 Skill: Trading **[DECIDED, approved by Nate Dec 28, 2026, with the additions below]**
Levels 1 to 10. Unlocks: reading listings, spotting scams, knowing market prices, saved searches and alerts, better haggling, spotting hidden value, bulk deals, regular contacts.
**Added (approved):** tool tiers unlock by level (Section 3.9), the seller shop unlocks at a higher level (4.7), and skills never fade.

### 4.10 Money and economy **[DECIDED, approved by Nate Dec 28, 2026, with the additions below; all numbers are [START VALUE], not final]**
- Item prices vary by season, trend, local demand and supply. Examples: back-to-school boosts laptops and tablets; holidays boost consoles and games; summer lowers heater demand.
- Margins on a flip: 10 to 100 percent, with loss risk.
- The economy shifts over time so the same flip is not always good.
- **Added (approved):** e-Buy takes about 10 percent of each sale ([START VALUE]); prices differ between Marketplace and e-Buy (rare items usually cost more on e-Buy, common items cost less locally).

### 4.11 Events **[DECIDED, approved by Nate Dec 28, 2026, with the additions below]**
Scam attempts, bargain hunters, a model gets recalled or becomes collectible, a price crash, a seller sends a mixed lot with a surprise, a buyer disputes a sale, a regular offers first pick, a competitor undercuts, a seasonal rush, a storm cancels pickups.
**Added (approved):** a parcel lost or delayed, a shipping price rise at FedUp Express, an auction bidding war, a big e-Buy outage.

### 4.12 Links to later **[DECIDED, approved by Nate Dec 28, 2026]**
Store: contacts list with history and trust, price knowledge, reputation by category, supplier relationships. Later: suppliers, part prices, who sells land cheap, investor and press contacts.

### 4.13 Visuals required **[DECIDED, approved by Nate Dec 28, 2026, with the three additions below]**
The full app UI, believable listing photos (varied quality), seller profile pictures and names, the messaging screen, map and distance view, pickup scenes (a street, a driveway, a parking lot) with people, the 3D photo set-up for the player's own listings.
**Added (approved):** the e-Buy site's own look, the FedUp Express depot and parcel labels, and the auction house interior.
