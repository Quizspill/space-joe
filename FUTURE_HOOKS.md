# Future hooks

Connection points for systems that are not in the game yet (spec Section 8). Store the data now, mark the code `FUTURE HOOK`, build nothing for later parts. Never remove or rename a hook without telling Nate.

| Hook name | Description | Written now by | Read later by | In code yet? |
|---|---|---|---|---|
| electronics_skill | Electronics skill levels and repair history | Skills system (Stage 2+) | Probe and rover reliability, circuits (Part 3-4) | Slot only (`src/core/state.js:6`), written from a later stage |
| printing_skill | 3D printing skill level, items made | 3D printing job | Part quality, prototype speed | Slot only (`src/core/state.js:7`), written from a later stage |
| social_audience | Audience size and history | Content creation job | Crowdfunding, investor interest | Slot only (`src/core/state.js:8`), written from a later stage |
| photo_skill | Photography/video skill level, portfolio | Photography job | Probe cameras, press coverage | Slot only (`src/core/state.js:9`), written from a later stage |
| teaching_reputation | Science/tutoring reputation and history | Tutoring job | University partners, investor trust | Slot only (`src/core/state.js:10`), written from a later stage |
| reputation_by_category | Reputation scores per category | Marketplace reputation | Investor trust, hiring, supplier prices | Slot only (`src/core/state.js:11`), written from a later stage |
| financial_history | Money, loans, debts history | Money system | How investors see you | Slot in state.hooks.financial_history (`src/core/state.js:12`); written by Stage 2, every money change (`src/core/game.js:169`) |
| market_contacts | Marketplace contact list with history | Marketplace sim | Future suppliers and part prices | Slot only (`src/core/state.js:13`), written from a later stage |
| tools_owned | Tool list and condition | Tools system | Later lab and build abilities | Slot only (`src/core/state.js:14`), written from a later stage |
| inventory | Parts and items made | Parts stock | Later probe and rover parts | Slot only (`src/core/state.js:15`), written from a later stage |
| event_log | Dated event history | Event system | News investors read | Slot in state.hooks.event_log (`src/core/state.js:16`); written by Stage 2: new game, day start, sleep (`src/core/game.js:96`) |
| local_contacts | Local contacts and helpers (person records) | Odd jobs and town | Cheap land (Part 2), future engineers | Slot only (`src/core/state.js:17`), written from a later stage |
| land_for_sale | Part 1 milestone listing ($5,000 START VALUE, electronics 5, two other jobs at 3) | Milestone check | Buying land (Part 2) | Slot only (`src/core/state.js:18`), written from the milestone check (stage not set); target numbers in `src/config/start-values.js:22` |

Stage 1 adds no hooks (it is a rendering test only).

## Stored by Stage 2 outside `state.hooks`

| Item | What is stored | Where | Note |
|---|---|---|---|
| `bike_and_house` | Joe owns the bike and the house | `state.owns`, `src/core/state.js:25` | Bike used in the town stage, house and garage from Stage 3 |
| `save_slots` | One save slot (`slot1`), plus the previous and unreadable copies | `src/core/save.js:7` | More slots would be more keys in the same store |

Holidays are not stored yet: the calendar (`src/core/calendar.js`) has weekdays and seasons only. Holidays come with the event system (`DECISIONS_LOG.md`).

## Planned hooks (no data slot yet)

From `jobs/` "To the future (store now)" lines and Section 15. The stage that builds the job adds the slot in `state.hooks` (with a save version step, see `src/core/migrations.js`), then moves the row to the table above. Names are written in code marks here so the slot check in `src/core/game.test.mjs` skips them.

| Hook name | Data to store | Written later by | Read later by |
|---|---|---|---|
| `electronics_history` | Devices repaired, success and failure counts, parts knowledge, discoveries, locked and stolen device history, Software and firmware sub-skill and book owned, electronics customer, Marketplace and e-Buy reputations (job 3.13) | Electronics repair job | Rover and probe circuits, sensors, power; suppliers and investors |
| `price_knowledge` | What things are worth, supplier relationships | Marketplace and trading job | Part prices, suppliers, cheap land and equipment |
| `community_standing` | Local reputation, who knows the player, reliability | Odd jobs | Cheap land offers, first helpers, investors, community support |
| `mechanical_skill` | Skill level, repair history, motor and drive experience | Bike and small engine repair job | Rover drive systems, motors, gears, wheels |
| `making_skill` | Skill level, products made, sales history, prototype experience | Build and sell job | Prototyping rover and probe parts, fixtures, enclosures |
| `printing_details` | Printer level, material knowledge (adds to printing_skill) | 3D printing job | Rover bodies, mounts, probe housings, test fixtures |
| `software_skill` | Skill level, projects done, clients | Freelance websites and apps job | Flight software, ground control tools, company website |
| `teaching_contacts` | Families, schools, teachers (adds to teaching_reputation) | Tutoring job | University partners, recruiting interns and staff |
| `photo_gear` | Gear (adds to photo_skill) | Photography and video job | Probe and rover cameras, press and investor material |
| `content_library` | Engagement, content library, reputation (adds to social_audience) | Content creation job | Crowdfunding, hiring, investor and press attention |
| `dealer_network` | Contacts, knowledge of values, dealer network | Garage sales and auctions job | Rare parts and equipment, cheap land and tool offers |
| `material_knowledge` | Metal, material, plant and soil knowledge; supplier and buyer contacts | Scrap and produce job | Material sourcing, life support and farming for colonies |
