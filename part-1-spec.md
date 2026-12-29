# Space Exploration Game: PART 1 SPEC (for Claude Code)

Read all of this before doing anything. It is the single source of truth for Part 1.
Owner: Nate, solo developer. His exact words outrank your own ideas.

**COMPANION FILES: the `jobs/` folder is PART OF THIS SPEC and holds the full detail of every job, one file per job plus an index (`jobs/00-index.md` says which file holds which section; section numbers are unchanged). The jobs are the center of Part 1. Read `jobs/00-index.md` and `jobs/00-shared-rules.md` after this file, then the job files for your own work. If the two ever disagree, stop and ask Nate.**

LABELS: **[DECIDED]** Nate said it, build it exactly. **[DECIDED-BULK]** Claude's idea, get Nate's yes first. **[OPEN]** Not decided, ASK NATE.

---

## 1. RULES (most important)

1. **[DECIDED]** Follow Nate's asks exactly. Never deviate. If unclear, STOP AND ASK. No guessing, even small things.
2. **[DECIDED]** Time is NOT a constraint. Work as long as it takes. Never rush or cut corners to finish faster.
3. **[DECIDED]** USE AGENTS for lots of things (see Section 6). Do not do everything yourself. Don't stretch one agent across too many jobs.
4. **[DECIDED]** Do NOT choose the tech stack, libraries, file layout or art approach without asking Nate first. Offer options with trade-offs and wait.
5. **[DECIDED]** No rushed or placeholder visuals. A box for a spaceship or a "glorified hexagon" is a failure. All models and screens must be detailed and equally good in quality. No part looks great while another looks bad.
6. **[DECIDED]** No predictable loop. Many different outcomes must be possible.
7. **[DECIDED]** No "press next when you have enough money" progress.
8. Build in small stages. Show each one and get Nate's approval before the next.
9. If you are unsure, say so. Never state a guess as a fact.
10. **[DECIDED, Nate Dec 28, 2026]** REAL INSIDES RULE: the inside of every device must be made of REAL, correct, individually modelled components that match the real device (for example an SSD, a motherboard, RAM, a battery, a fan, a CPU or SoC, a charge port board, a display connector), NOT a generic pile of boards. A phone, a laptop and a console each have their own correct set of parts, in the right places, with the right connectors and screws. Every internal part is a real model that can be removed, inspected, tested, kept in stock or sold. Parts must be recognisable to someone who has opened that kind of device. Applies to all device categories (and to the equipment in the other jobs).
11. **[DECIDED, Nate Dec 28, 2026]** FREE ROAM: the game is free roam. The player can walk, bike or drive anywhere in the whole town whenever they like, in the open, and chooses for themselves what to do next (which job, which market, when to sleep). There is no fixed order and no forced path. Time keeps passing while the player roams (live clock). **[Claude's reading, Nate can change]** buildings that are visual only stay closed (spec Section 3); the enterable places are open to walk into. **[DECIDED, Nate Dec 28, 2026]** the WHOLE town is open from the very first minute (Uptown, Downtown and the Suburbs); nothing is locked or unlocked later.

---

## 2. THE WHOLE GAME (context only)

**[DECIDED]** A single-player, never-ending, unpredictable space-company game with huge variety (Nate's comparison: how diverse and eventful GTA 6 is). No late game, no ending.

The arc, in order (Part 1 is only step 1):
1. Start with $100 in ordinary life. Earn money by repairing things, using a marketplace, and building skills. **<- PART 1**
2. Buy land, build a site, gain investors.
3. Turn electronics skill into rovers and probes.
4. Build a probe by assembling detailed parts. Send it to Mars to collect real evidence on whether it is habitable. Results depend on launch timing and alignment, distance, storms, and which instruments you built in (full or partial data). Investors can back you or pull out; if they do, you do other work (like Moon missions).
5. Colonise, build without humans, expand. Telescopes, fuel sources, other worlds, other stars. All worlds are REAL, based on real planetary data.
6. While a probe travels, the player keeps playing and handles other things.

---

## 3. FIXED FACTS

- **[DECIDED]** Single-player. PC. Test machine: Dell Inspiron 16, Intel integrated graphics (exact specs not verified, test early).
- **[DECIDED]** No game engine. A GitHub repo running on GitHub Pages (browser).
- **[DECIDED]** Same main character every game. **[OPEN]** name, look, background, starting location.

---

## 4. WHAT PART 1 IS

**[DECIDED]** Part 1 = the early game from $100 up to the END of repairing and the early money-making, **just BEFORE buying land.** Land, building a site, investors, rovers, probes and space are NOT in Part 1.

Part 1 must still be built so those later parts plug in (Section 8).

### 4.1 Start
- **[DECIDED]** Fixed character, $100, ordinary life, not in space. First activity is repairing things (electronics first).
- **[OPEN]** Living costs (rent, food) or none? What else does the character own at the start?

### 4.2 Money paths
**[DECIDED]** ALL are available; repair is the start. Every one of them is a skill (Section 4.5). The full, very detailed design of every job is in the `jobs/` folder (`jobs/00-index.md`). The 12 jobs are (the part-time job was removed by Nate, Dec 28, 2026): electronics repair, marketplace buying and flipping, odd jobs, bike and small engine repair, build and sell small things, 3D printing, freelance websites and apps, tutoring, photography and video, content creation and social media, garage sales and auctions, scrap and produce.

### 4.3 Repair (the main path) **[DECIDED-BULK]** detail
- Devices: phones, tablets, laptops, consoles, controllers, headphones, speakers, small appliances, drones, RC toys, chargers, monitors. Later bikes, engines, tools.
- Every item has hidden truths: the real fault, other worn parts, a hidden value, whether it is repairable, whether someone already botched a repair.
- Flow: inspect, test, open up (a detailed 3D view of real-looking internals: screws, clips, cables, shields, batteries), diagnose, source parts, repair, retest, then sell or keep for parts.
- Things go wrong: torn cables, stripped screws, cracked screens, static damage, fake parts, battery puncture, tired mistakes, returns.
- Tools unlock work: basic screwdrivers, spudgers, tweezers, multimeter, soldering iron, hot air station, microscope, bench power supply, oscilloscope, anti-static mat. Each is a detailed model. Tools can wear or break.
- **[DECIDED]** Repair is FULLY HANDS-ON and COMPLICATED (Nate's words: "hands on unscrewing, inspecting, removing, resoldering, etc, I want it complicated"). The player physically does each step: unscrewing, inspecting, removing parts, resoldering, and so on. NOT a menu, NOT skill checks, NOT a "press E to fix" button.
- **[DECIDED]** Repairs take VARIABLE time. How long a repair takes depends on what the player actually does and how well it goes, never a fixed cost. There is NO "press E to fix, costs 3 game hours."
- **[OPEN]** Whether routine repairs can ever be sped up at high skill, or always stay hands-on. ASK NATE.

### 4.4 Marketplace (Facebook Marketplace-style) **[DECIDED]** it exists; details **[DECIDED-BULK]**
- Listings with photos, price, description, seller profile, distance. Claims may not match the real item.
- Seller types: honest and clueless, desperate, flipper, scammer, hoarder or estate sale, shop clearing stock, collector, friendly regular.
- Messages and haggling with real back-and-forth, asking for more photos or tests, arranging pickups.
- Wrong: scams, no-shows, wrong item, outbid, disputes. Right: hidden bargains, rare parts, regulars, collectors who overpay.
- Selling: post your own listing, set price and honesty. Buyers vary by season, week and price.
- Reputation: a visible profile, rated per category and overall, from what actually happened.

### 4.5 Skills **[DECIDED]**
- Every activity is a skill. Doing it earns points. Points help on future things and carry forward.
- You can work on more than one skill. **[OPEN]** How many at once, and what stops maxing everything (options: limited time or energy per day, a few focus slots, or no limit with something else making choices matter).
- **[DECIDED-BULK]** Levels unlock jobs, tools and information. Repeating easy jobs gives diminishing points (prevents a loop).

### 4.6 Events and variety **[DECIDED]** that it must vary; method **[DECIDED-BULK]**
- A daily event system, weighted by season, skills, reputation, money and history. Events can chain and have lasting consequences. Cooldowns stop repeats.
- Categories: marketplace, work, money, people, world (weather, holidays, news), opportunities.
- Prices and demand shift with seasons and trends.

### 4.7 How Part 1 ends **[DECIDED]** boundary
The player reaches the end of the repair and money-making stage, with skills, tools, money and contacts built up, ready for land (Part 2). **[OPEN]** what exactly marks that moment. ASK NATE.

---

## 5. TIME
**[DECIDED]** Time is not a constraint on BUILDING the game (work as long as it takes).

**[DECIDED]** How in-game time works (Nate's choice, Dec 27, 2026): a LIVE CLOCK.
- 1 real minute = 1 game hour.
- A day has 16 hours of being awake and working. That is 16 real minutes of play. Then the character sleeps and a new day starts.
- The clock is live and variable. Time passes based on what the player is actually doing (for example, while unscrewing, soldering, driving or messaging). It does NOT work as fixed time costs for button presses.
- There is a calendar of days. **[DECIDED-BULK]** with real seasons and holidays (affects what sells).

**[DECIDED, Nate Dec 28, 2026] EVERY time number in every job file is a ROUGH GUIDE ONLY, never a hard lock or a fixed timer.** The clock ticks at the same steady rate always; how long any task takes comes only from how long the player takes to do it. Claude Code must never turn a time guide into a fixed duration.

**[OPEN]** ASK NATE: does the clock pause in menus, the phone or inventory? What happens if the 16 hours run out in the middle of a repair? How long is sleep, and does sleep cost anything or recover anything?

---

**EQUAL DETAIL RULE [DECIDED, Nate Dec 28, 2026]:** every job and every skill branch gets the same depth of detail and the same quality bar as electronics repair. Electronics is the MAIN skill and the other jobs are side branches only in how they connect, never in how much care they get. The review agent (Section 6) must send back any job that is thinner, less interactive, or lower quality than the main skill. See `jobs/` Section 3.9b.

---

## 6. AGENTS (Nate wants agents used for a bunch of things)

**[DECIDED]** Use agents. Don't stretch any agent thin. Give each agent ONE focused job and the relevant parts of this file.

**[DECIDED-BULK]** Agent jobs for Part 1 (confirm the list with Nate):
1. **Device modelling agents [DECIDED, Nate Dec 28, 2026]:** detailed models of phones, laptops, consoles and so on, inside and out (real insides, Section 1 rule 10). UP TO THREE agents per device category, splitting the work like the PBR agents (the Project manager hands each next model to whichever is free). Never one agent per model.
2. **PBR texture agents (TWO) [DECIDED, Nate Dec 28, 2026]:** PBR texture sets, consistent quality and texel density across everything. Builders (modellers, workshop and town agents) work DIRECTLY with them. There is no fixed split: modellers report which models are ready to be textured and what they should look like, and the Project manager hands each ready model to whichever PBR agent is free.
3. **Tool and workshop modelling agent:** all tools, the workbench, the room.
4. **Repair mechanics agent:** inspect, open, diagnose, repair flow and failures.
5. **UI agent (the Marketplace UI agent) [DECIDED, Nate Dec 28, 2026]:** builds the market screens first (Marketplace, e-Buy, listings, messages, selling), then ALL the other screens (clock, repair and bench views, parts stock, skills, menus, saving, settings). One agent, one shared style guide. See `AGENTS.md` C5.
6. **Marketplace simulation agent:** sellers, buyers, haggling, scams, pricing, reputation.
7. **Skills and progression agent:** skill points, levels, unlocks, diminishing returns.
8. **Events and economy agent:** the event system, seasons, price shifts, variety.
9. **Lighting and rendering agent:** HDR, shadows, reflections, performance.
10. **Performance agent: MERGED into the Performance and optimisation agent (14) [DECIDED, Nate Dec 28, 2026].**
11. **Future-hooks agent:** keeps `FUTURE_HOOKS.md` correct.
12. **Dialogue and characters agent [DECIDED that this agent exists, Nate Dec 27, 2026]:** writes and manages all chat, on the marketplace and face to face at pickup: the other person says a line, the player picks a reply, and each reply branches into its own follow-up (conversations never end after one exchange), with a large bank of pre-written responses (GTA-6 style). Keeps every person's voice consistent, avoids repeated lines, and makes tone match the hidden seller and customer stats.
13. **Review agent (separate, did not build the work):** checks every stage against Section 1 and Section 7 before Nate sees it. Looks for placeholder-looking models, uneven quality (including any job that is less detailed than electronics repair), loops, and anything that doesn't match this file.

14. **Performance and optimisation agent (one agent) [DECIDED, Nate Dec 28, 2026]:** measures and optimises so the game runs on Nate's Dell, which is the MINIMUM it must run on, and on everything stronger. Has authority over ALL agents but cannot change their work; it can only strongly suggest in writing, and the agent must answer in writing. Second level, equal to the Project manager.
15. **Project manager agent [DECIDED, Nate Dec 28, 2026]:** runs the plan, order and progress, and keeps the list of open questions for Nate, constantly checks every agent against its instructions and corrects deviations, and manages the PBR agents' workload. Never builds anything. Second level, equal to the Performance and optimisation agent.
**Chain of command [DECIDED]:** the main Claude chat session (the lead) is on top; the Performance and optimisation agent and the Project manager are below it and equal to each other; every other agent is below them. Full details are in `AGENTS.md`.

16. **Device research agent (one agent) [DECIDED, Nate Dec 28, 2026]:** researches real phone, laptop, console and other device makers and models and makes invented versions (Apple becomes "Mango" and so on) with the same specs, a similar look, and the variable specs (storage, RAM, colours) added. See `AGENTS.md` C18.
17. (Merged into item 5, Nate Dec 28, 2026: there is no separate UI agent.)

Also, modeller agents are never one per model (see `AGENTS.md`, approved).

Rules: no agent works outside its job. Agents that make visuals follow the same quality bar. The review agent can send work back.

---

## 7. GRAPHICS (Nate's list)

**[DECIDED, Nate Dec 28, 2026] MINIMUM SPEC:** Nate's Dell Inspiron 16 (Intel integrated graphics, details in the CHECKED block below) is the MINIMUM the game must run on. It must run on that Dell and on every computer stronger than it. It does not have to run on anything weaker. Every graphics and scene decision is judged against this.

**[DECIDED, Nate Dec 28, 2026] FRAME RATE TARGET:** aim for 30 frames per second on the Dell. The frame rate is NOT capped and NOT locked: on stronger computers it simply runs as fast as it can, and the game never forces a limit. 30 is the aim on the minimum computer, not a ceiling. **[DECIDED, Nate Dec 28, 2026]** dips below 30 are allowed ONLY during loading moments (for example walking into a shop or a neighbour's home); during normal play the Dell must hold about 30. The Performance and optimisation agent reports every dip.

**[DECIDED]** Detailed, consistent, "not GTA 6 level, but not potato." Must run well on Intel integrated graphics.

| Feature | Nate's ask |
|---|---|
| PBR textures | Wanted |
| Subdivision surfaces | Wanted |
| Ray tracing | **If possible** |
| Procedural terrain | Wanted **for times it's needed** |
| HDR lighting | **If possible** |

**CHECKED on Nate's real Dell (Chrome GPU report, Dec 28, 2026):**
- WebGPU is available and hardware accelerated on the Intel integrated graphics (Intel Gen 12, D3D12 backend). No discrete GPU. 31 GB RAM, 12 threads, display 1536x960 at 1.25 scale, 60 Hz.
- Supported: BC texture compression, 16-bit shader math, subgroups, timestamp queries (usable for speed measurement).
- The WebGPU feature list has NO ray tracing feature. Chrome reports MSAA as slow on this Intel GPU and caps it at 4x, so use another anti-aliasing method (Claude's reading, not tested).
- The display reports standard (SDR) output, 8 bits per colour: HDR lighting can be calculated in-game, but true HDR screen output is not available on this display setting.
- NOT yet measured: real frame rate for a detailed scene. First task for Claude Code is a small test scene with one detailed model.

**Claude's UNVERIFIED understanding (the items not covered by the check above), check on the real Dell:**
- I believe browsers don't give real-time hardware ray tracing, and Intel integrated graphics would struggle with software ray tracing. Alternatives to look into: baked ray-traced lighting, light probes, reflections tricks, or a slow high-quality render mode.
- I believe subdivision may have to happen when models are made, not live.
- HDR lighting inside the game is expected to work. True HDR output to the screen may not.
- **If it can't all fit, DO NOT quietly cut anything.** Show Nate the trade-offs and let him choose.

**Quality check before showing any stage:** Does anything look like a placeholder? Is every object as good as the best object? Does it run well on the Dell? Does it match Nate's words? Does it avoid repeating the same outcome?

---

## 8. FUTURE HOOKS

**[DECIDED]** If something in Part 1 will later affect a system that isn't in the game yet, build the connection point now, mark it `FUTURE HOOK` in the code, and list it in `FUTURE_HOOKS.md`. Do NOT build the future system. Store the data and leave a clean named place for it.

**[DECIDED-BULK]** Known hooks:

| Part 1 thing | Will later affect | Store now |
|---|---|---|
| Electronics skill | Probe and rover reliability, circuits | Skill levels, repair history |
| 3D printing skill | Part quality, prototype speed | Skill level, items made |
| Social media audience | Crowdfunding, investor interest | Audience size and history |
| Photography/video skill | Probe cameras, press coverage | Skill level, portfolio |
| Science/tutoring reputation | University partners, investor trust | Reputation and history |
| Reputation by category | Investor trust, hiring, supplier prices | Scores per category |
| Money, loans, debts | How investors see you | Financial history |
| Marketplace contacts | Future suppliers and part prices | Contact list with history |
| Tools owned | Later lab and build abilities | Tool list and condition |
| Parts and items made | Later probe and rover parts | Inventory |
| Event log | News investors read | Dated event history |
| Local contacts and helpers | Cheap land (Part 2), future engineers | Person records |

Rules: each hook has a name, description, who writes it now, who reads it later. Never remove or rename a hook without telling Nate. Add new hooks the moment a new link is thought of, and tell Nate.

---

## 9. OPEN DECISIONS (UPDATE Dec 28, 2026: do NOT ask Nate. Nate approved everything in bulk. Use the defaults in CLAUDE.md Section 3 and 4 and log each in DECISIONS_LOG.md.)

1. What marks the end of Part 1.
2. How many skills at once.
3. Time details: pause behavior, what happens when the 16 hours run out mid-repair, sleep. (Core time rules are DECIDED.)
4. Living costs and starting items.
5. Main view and camera.
6. Character name, look, background, starting location.
7. Real or invented places, businesses and brand names. **[DECIDED, Nate Dec 28, 2026]** Brand names and businesses are INVENTED, parody-style like GTA (for example Snapmatic). No real brands anywhere in the game. Real PLANETS and real space data are still used. **[DECIDED, Nate Dec 28, 2026] The town is an INVENTED town (not a real place), fully 3D modelled, and fully traversable (the player can go everywhere in it). Businesses and brands inside it stay invented.** **[DECIDED, Nate Dec 28, 2026] Size and structure:** between a small town and a medium one, with THREE areas, going outward: **Uptown** (the market and shopping area: town-style buildings and shops, some multi-storey; Nate's reference is a small upstate New York town like Owego, used only for the FEEL, not copied), **Downtown** (NOT a real big-city downtown: a middle zone, a gap between the market buildings and the suburbs), and the **Suburbs** (where the player lives in the game, with the garage and house). **[DECIDED, approved by Nate Dec 28, 2026]** Downtown is a mixed transition zone with small workshops, a scrapyard, small warehouses, apartments, corner shops and the FedUp Express depot. **[DECIDED, Nate Dec 28, 2026] Interiors:** most buildings in Uptown, Downtown and the Suburbs are visual only, with no interior. These places CAN be entered: (1) the player's own house including the garage workshop (jobs file Section 3.5), (2) the **FedUp Express** depot, (3) the **auction house**, and (4) **neighbours' homes**, but a neighbour's interior is only built and shown when an odd job there STARTS (load on demand, so it costs nothing the rest of the time), and (5) the **parts shops** (they have interiors, so the player can browse and buy parts in person as well as through the two markets). **[DECIDED, Nate Dec 28, 2026]** In a parts shop the player WALKS THE SHELVES: browses the real shelves, picks parts by hand and pays at a counter. Every part on a shelf must be a real detailed model, not a picture or a name in a list. **[DECIDED, Nate Dec 28, 2026] There are TWO parts shops:** an **electronics parts shop** (phone, laptop, console and tablet parts, components, chips, boards) and a **hardware shop** (tools, screws, and bike and small-engine parts). **[OPEN]** their invented names, what each shelf holds, prices, stock changes, **[DECIDED, Nate Dec 28, 2026]** the player can talk to the clerk at the counter with branching chat (advice such as "will this part fit?", haggling, special orders, tips), using the same dialogue system as the markets; the dialogue agent writes it. Each clerk has their own voice. The **scrapyard** is an OUTDOOR yard the player walks around (scrap piles, a scale, a buyer at a window), with no interior. **[OPEN]** whether any other building can be entered (everything not listed is visual only); how each job that was written as happening inside a building will work, one at a time. **[OPEN]** the town's name; exactly what is in each area (shops, scrapyard, auction house, repair-parts shops, workplaces for the part-time job, where sellers and buyers live); how far apart the areas are; how the player gets between them (bike, later car; see jobs file Section 4.6); and how it is built.
8. Whether routine repairs can ever be sped up at high skill. (Repair being fully hands-on is DECIDED.)
9. How deep each non-repair path goes.
10. Difficulty and failure (bankruptcy, sickness, risk in pickups).
11. Tech stack, libraries, file layout, art approach, how to test on the Dell.
12. Saving progress.

---

## 10. HOW TO START

1. Read this whole file.
2. Read CLAUDE.md first. Use its defaults for open decisions. Do NOT interview Nate.
3. Tech choices: follow CLAUDE.md Section 4.
4. Agent list: approved (AGENTS.md).
5. Propose small stages (CLAUDE.md Section 6). Wait for his yes after each.
6. Run the review agent before showing anything. Keep `FUTURE_HOOKS.md` updated.
