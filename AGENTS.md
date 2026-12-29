# AGENTS.md: how Claude Code must run the agents for the space-company game, Part 1

**Status: [DECIDED] approved by Nate, Dec 28, 2026 (the whole file, including the 15 modeller categories: one agent per category, never one agent per model).** Written for Claude Code. Read `part-1-spec.md` first, then the job files. This file says HOW each agent works. The spec says WHAT to build. If this file and the spec ever disagree, stop and ask Nate. Never decide between them yourself.

## A. Rules for every agent (no exceptions)
1. **One job per agent.** An agent never works outside its job and never edits another agent's files. If it needs a change in another area, it writes a note to the lead (the main Claude Code session) and stops. **Exception [DECIDED, Nate Dec 28, 2026]:** the modellers, the tool and workshop modeller and the town agents work DIRECTLY with the two PBR texture agents (see C2). That direct work is talking and agreeing, not editing each other's files.
2. **Read before working.** Every agent reads the parts of the spec and job files named in its brief, in full, before writing anything. It must be able to list Nate's decided rules for its job before it starts.
3. **Nate's details are the law.** Anything marked [DECIDED] is followed exactly. Anything [DECIDED-BULK] or [OPEN] is NOT built until Nate approves it. If a detail is missing, the agent asks the lead to ask Nate. It never guesses, not even a small thing.
4. **Equal detail rule.** Every job and every object reaches the same depth and quality as the electronics repair section. No placeholder shapes. No boxes standing in for models. No "good enough for now".
5. **No real brand names.** Use the invented names in the central names file (spec and Section 4.2e of the jobs file). Never type a brand name into text, art or code.
6. **Future hooks.** If a thing will affect a system that is not built yet, store the data, mark the code `FUTURE HOOK`, and list it in `FUTURE_HOOKS.md`. Do not build the future system.
7. **Honest reporting.** Report what was built, what was not, what was not tested, and what looks wrong. Never say "done" without a check. If something was not tested on Nate's Dell, say so.
8. **Hand-off format.** Every agent finishes with a short report: files changed, what is finished, what is missing, what it was unsure about, and how to test it.
9. **The review agent can send work back.** Work is not finished until the review agent passes it.

## A2. Chain of command **[DECIDED, Nate Dec 28, 2026]**
1. **Top: the main Claude chat session (the lead).** Final say on everything except Nate's decided rules. Reports to Nate.
2. **Second level, equal to each other:** the **Performance and optimisation agent** (C16) and the **Project manager agent** (C17). Both answer only to the lead.
3. **Below them: every other agent** (modellers, materials, mechanics, markets, skills, events, lighting, performance, future-hooks, dialogue, review, town).
The Performance and optimisation agent has authority over every agent but CANNOT change anyone's work itself. It can only strongly suggest changes, in writing, and the agent must answer in writing: do it, or explain why not (the lead then decides). The Project manager runs the plan, order and progress, constantly checks every agent against its instructions and corrects deviations, and manages the PBR agents' workload (see C17).

## B. The lead (main Claude Code session)
- Splits the work into small reviewable stages and gives each agent its own brief.
- Never lets one agent carry two jobs.
- Collects reports, runs the review agent, and shows Nate each finished stage before starting the next.
- Keeps the single names file, `FUTURE_HOOKS.md`, and a running list of questions for Nate.

## C. Agent briefs (what each agent does, in plain words, then the details)
Every brief has the same parts: **In plain words** (what this agent is for), **Reads** (what it must read first), **Makes** (the files or things it produces), **How it works** (the method), **Hands off to** (who uses its work), **Done when**, and **Never**.

### C1. Modelling agents: up to THREE per category **[DECIDED, approved by Nate Dec 28, 2026; changed by Nate Dec 28, 2026: up to 3 per category, split like the PBR agents]**

**REAL INSIDES RULE [DECIDED, Nate Dec 28, 2026]:** every device a modeller builds must have its real internal components modelled individually and correctly (for example SSD, motherboard, RAM, battery, fan, CPU or SoC, charge port board, display connector), matching the real device, never a generic pile of boards. See `part-1-spec.md` Section 1 rule 10.
**HOW MANY MODELLERS AND HOW THEY SPLIT THE WORK [DECIDED, Nate Dec 28, 2026]:** each category has UP TO THREE modeller agents (the lead decides how many each category needs, up to 3). They split the work the SAME WAY the two PBR agents do (see C2): there is NO fixed split. The Project manager (C17) keeps the list of models to build for the category (from the device sheets the research agent makes, C18) and hands each next model to whichever of that category's modellers is free; each modeller reports to the Project manager when a model is ready to texture. It is still never one agent per model. **[Claude's reading, Nate can change]** "up to 3" means up to 3 per CATEGORY, not 3 modellers for the whole game.
**In plain words:** these agents build every physical object the player can see or touch. Each category is owned by up to THREE of them (see the rule above) so nobody is stretched thin and quality stays even.
**The modeller categories. IMPORTANT: agents belong to a CATEGORY (up to 3 per category), NEVER one agent per model.** The modellers of a category together build EVERY model in it (for example the Phones modellers build all the phones in the game, every brand, size and age), splitting the models between them as the Project manager hands them out. Never start a new agent for each model.
1. Phones
2. Laptops
3. Game consoles and controllers
4. Tablets and e-readers
5. TVs, monitors and screens
6. Audio gear (speakers, headphones, amps)
7. Small appliances and household electronics
8. Bare boards, chips and components (the detail inside every device)
9. Hand tools and soldering gear
10. Test gear (multimeter, scope, microscope, hot air station)
11. Workbench, garage and house interior
12. Bike and (if bought) the car
13. Packaging and shipping (boxes, labels, FedUp Express depot items)
14. Items for the other jobs (bikes and engines, build-and-sell parts, the 3D printer and prints, camera gear, scrap and plants)
15. Characters (the fixed main character, sellers, buyers, customers, neighbours, clerks)
**Reads:** jobs file Sections 3.3 to 3.5, each job's equipment and visuals sections, spec Section 7, the shared style guide.
**Makes:** a model file for every object, with every removable part as its own separate model (screws, clips, ribbons, boards, chips, batteries, screens), the correct hidden fault states (a swollen battery, a cracked board, a corroded connector), and a list of the parts it contains.
**How it works:** (1) find real references for the category and match real proportions and real internal layout; (2) block out the form, then build subdivision-quality curves, never flat facets; (3) model the inside as carefully as the outside; (4) build every fault state the failure list needs so it can be shown; (5) work directly with the PBR texture agents (agree the texture layout first, test textures on the model as you build); (6) test the model against the repair steps (can each part really be unscrewed, pried or lifted?).
**Keeping modellers consistent:** all modellers follow one shared style guide (scale, units, texel density, naming, wear level), written first by the lead and the two PBR texture agents. The review agent compares different modellers' work side by side.
**Hands off to:** the PBR texture agents (directly, throughout, not just at the end), repair mechanics (interactive parts), the review agent.
**Done when:** every part a player can touch exists as its own detailed model, every fault in the failure list can be shown, and the review agent passes it against a real reference.
**Never:** reuse one generic model for different devices; leave an interior as a solid block; use a simple shape as a stand-in.

### C2. PBR texture agents: TWO **[DECIDED that there are two, Nate Dec 28, 2026; how they split the work is PROPOSED below and not approved yet]**
**In plain words:** two agents make every surface look real (plastic, glass, metal, solder, circuit board, rust, dust, scratches, fingerprints, brick, paint, grass, road). There are two so neither gets overloaded or falls behind, and so the modellers are never waiting.
**How the work is divided [DECIDED, Nate Dec 28, 2026]: there is NO fixed split between the two.** The modellers REPORT to the Project manager each time a model is ready to be textured, saying exactly what is ready and what it is meant to look like (what it is, its material and wear story). The PROJECT MANAGER then decides who textures it, based only on what is ready and who is free: if two models are ready and PBR agent 1 is busy on one, PBR agent 2 takes the other; if both are free, the PM picks; when an agent finishes, it gets the next ready model in the queue. Each model is textured by one PBR agent at a time. The PBR agents work from the modellers' report of what is intended, then do it.
**Reads:** spec Section 7, the style guide.
**Makes:** PBR texture sets (colour, normal, roughness, metalness, ambient occlusion) for every material, plus wear and dirt layers that tell each object's story.
**How it works:** both follow ONE texel density rule and ONE shared material library, so a screw or a brick looks the same everywhere and A's and B's work match. **DIRECT WORKING WITH BUILDERS:** the modellers (C1), the tool and workshop modeller (C3) and the town agents (C14 and C15) work DIRECTLY with the PBR agents: they agree texture layouts (UV unwrap and part naming) before building, the PBR agent tests textures on the real model as it is built, and problems are fixed between them right away, not only at the end through the lead. Each agent still owns only its own files.
**Hands off to:** every modeller, the town agents, the lighting agent.
**Done when:** nothing in any scene looks flat, plastic-looking or different in quality from the rest, and every model has finished textures that fit its UV layout.
**Never:** leave a model with a single flat colour; make a texture that does not match the model's real layout.

### C3. Tool and workshop modelling agent
**In plain words:** builds the workshop and every tool in it. (Overlaps modellers 9, 10 and 11; the lead decides which agent does which so no work is done twice.)
**Reads:** jobs file Section 3.5.
**Makes:** every tool in every tool tier, the workbench, shelves, storage and lighting fixtures.
**How it works:** each tool is detailed and usable by hand; each tier looks like a real step up (a cheap iron versus a pro station).
**Done when:** a player can do every repair step with only the tools the tier allows.

### C4. Repair mechanics agent
**In plain words:** makes the hands-on repair actually playable: unscrewing, prying, inspecting, soldering, testing, and how things go wrong.
**Reads:** jobs file Sections 3.6 to 3.8b.
**Makes:** an interaction for every repair action (unscrew by circular mouse turn, pry, ribbon latches, soldering timing, hot air, reballing), the 11-step procedure with skippable steps, the failure rules, the red warning tint and the tired-hands effect.
**How it works:** time follows the player's own speed, never a timer; each failure in the table happens for its stated reason; the warning tint ramps up before a mistake; better tools and skill make warnings clearer.
**Hands off to:** modellers (parts must be interactive), skills agent, events agent.
**Done when:** each failure can happen for the stated reason and always gives a fair warning.
**Never:** add a "press E to fix" shortcut.

### C5. UI agent (the Marketplace UI agent, who also does all other UI) **[DECIDED, Nate Dec 28, 2026: the Marketplace UI agent handles ALL the UI once the market screens are done; there is no separate UI agent]**
**In plain words:** one agent builds every screen in the game. It does the market screens FIRST (Marketplace and e-Buy and the selling screens), and when those are done it moves on to all the other screens, so the whole game looks like one game.
**Reads:** jobs file Section 4 (screens, two markets, selling steps), then `part-1-spec.md` Sections 1, 5 and 7 and `jobs/` Section 3 (repair, tools, parts stock, skills) and 3.14.
**Makes (first, the markets):** home feed, search, listing page, messages, my listings, profile, saved searches and alerts, the photo bench view, the listing writer, the auction screens, shipping and label screens, and the 12 e-Buy screens (Section 4.2f). Two distinct looks, one per market.
**Makes (after the markets are done):** the clock and main screen display (live clock, day and sleep), the tool bench view and the repair view (including the faint red warning tint that ramps before a mistake), the parts stock and inventory screens, the skill and level screens, and the menus, saving and settings screens.
**How it works:** works DIRECTLY with the PBR agents, keeps ONE shared style guide (colours, type, spacing, icon set, sounds) for every screen, and the Performance and optimisation agent (C16) checks every screen on the Dell. Hands off to the Project manager (C17) and the review agent.
**Done when:** both markets work end to end, from finding an item to buying, and from listing an item to getting paid; then every other screen works and looks finished, and no screen looks like it came from a different game.
**Never:** use placeholder or default-looking controls, or invent a second style.

### C6. Marketplace simulation agent
**In plain words:** runs the people and money behind the markets: who sells, who buys, who lies, and what things are worth.
**Reads:** jobs file Sections 3.2b, 4.3b, 4.4, 4.4b, 4.7, 4.10.
**Makes:** the 20 + 20 local seller and buyer types and the 20 + 20 e-Buy types, hidden stats for each, scams, auctions with hidden reserves and shill bids, fees, shipping and disputes, reputation, and the price model.
**How it works:** each person's stats are rolled with variation so two of the same type are never the same; the player can always infer the hidden truth from clues; prices move with season and demand.
**Hands off to:** the dialogue agent (what each person says), events agent.
**Done when:** no two people of one type behave the same, and every hidden truth can be inferred from clues.

### C7. Skills and progression agent
**In plain words:** tracks what the player has learned and what that unlocks.
**Reads:** jobs file Sections 3.9, 3.9b and each job's skill section.
**Makes:** skill points and levels for every job, diminishing returns, links between jobs, and the rule that tool tiers unlock by skill level (you cannot buy a tier's tools before the level).
**How it works:** points come from doing, with more for harder or more varied work; skills never fade; electronics is the main skill and the others are side branches that link to it.
**Done when:** every unlock and link in the files works, and no level can be skipped by grinding one easy task.

### C8. Events and economy agent
**In plain words:** keeps the game from becoming a loop by adding things that happen and moving prices around.
**Reads:** each job's events and money sections, jobs file Section 4.10.
**Makes:** the event system, seasons, price shifts, recalls, price crashes, special offers, and variety so the same day never repeats.
**Done when:** a week of play never looks like the week before.

### C9. Lighting and rendering agent
**In plain words:** makes the game look good and run on the Dell.
**Reads:** spec Section 7.
**Makes:** PBR lighting, HDR where possible, shadows, reflections, subdivision, the town and interior lighting and day and night.
**How it works:** tests what the browser can really do, never promises ray tracing, and tells the lead honestly what had to be cut.
**Done when:** it looks good in the real browser on Nate's Dell.

### C10. Performance agent: MERGED into the Performance and optimisation agent (C16) **[DECIDED, Nate Dec 28, 2026]**
There is no separate Performance agent. Measuring and optimising are now ONE agent, C16.

### C11. Future-hooks agent
**In plain words:** makes sure nothing in Part 1 that will matter later gets forgotten.
**How it works:** keeps `FUTURE_HOOKS.md` correct, checks every stage for unrecorded connections (for example how a skill or a contact will matter when land and probes arrive), and makes sure data is stored but no future system is built.
**Done when:** every item stored for later is in the list.

### C12. Dialogue and characters agent
**In plain words:** writes everything people say, in the markets, at meetups, at the parts shops, at the FedUp Express counter and in neighbours' homes.
**Reads:** jobs file Section 16, the seller and buyer types, spec Section 9.
**Makes:** a large bank of pre-written lines (GTA-style): the other person says something, the player picks a reply, each reply branches, conversations never end after one exchange, branches can rejoin, outcomes differ, and hidden stats change what a person says.
**How it works:** every person keeps their own voice; scammers, regulars, rude people and desperate people each sound different; clerks and neighbours have their own lines.
**Done when:** two different people never sound the same, and a conversation can go several turns in more than one direction.

### C13. Review agent (separate; never built the work)
**In plain words:** the quality checker. It did not build anything, so it cannot grade its own work.
**How it works:** checks each stage against spec Sections 1 and 7 and the job files. Flags placeholder-looking models, uneven quality (including any job thinner than electronics), predictable loops, and anything not matching a decided rule. Sends work back with specific, written reasons.
**Done when:** it can find nothing that breaks Nate's rules.

### C14 and C15. Town agents **[DECIDED, Nate approved these two agents Dec 28, 2026. The town is an INVENTED, fully 3D, fully traversable town; its name and layout are still OPEN.]**
**C14. Town layout and world agent. In plain words:** designs the map.
**Reads:** the town section of the spec (Uptown, Downtown, Suburbs; enterable places).
**Makes:** the map, streets and areas, distances (which feed bike and car travel times), where each place sits (shops, scrapyard, auction house, FedUp Express depot, the two parts shops, houses of neighbours, buyers and sellers), and the list of which places can be entered.
**C15. Town buildings and street detail agent. In plain words:** builds everything you see in the town.
**Makes:** every building's outside (Uptown shops and multi-storey buildings, Downtown workshops and warehouses, Suburb houses), the interiors that can be entered (your house and garage, the FedUp Express depot, the auction house, the two parts shops, neighbours' homes loaded only when an odd job starts), street props, signs, vehicles, and extra people.
**Both:** keep the same detail level as the devices, never make an unenterable building's inside, and load interiors only when needed to protect the Dell's performance.
**Neither starts until Nate decides the town's name and layout.**

### C16. Performance and optimisation agent (one agent; the old Performance and Optimisation agents are MERGED) **[DECIDED, Nate Dec 28, 2026; second level, equal to the Project manager]**
**In plain words:** makes sure the game RUNS WELL on Nate's computer and on anything stronger. It measures the real speed, finds what is too heavy, and tells the agents how to fix it.
**The minimum spec [DECIDED, Nate Dec 28, 2026]:** Nate's Dell Inspiron 16 with Intel integrated graphics (Chrome 159, WebGPU on the D3D12 backend, 31 GB RAM, 1536x960 at 60 Hz) is the MINIMUM the game must run on. It must run on that Dell and on every computer that is stronger. It does NOT have to run on anything weaker than that Dell. **Frame rate target [DECIDED, Nate Dec 28, 2026]:** aim for 30 frames per second on the Dell, NOT capped and NOT locked (stronger computers run as fast as they can).
**Authority:** over ALL agents, but it can NEVER change anyone's work itself. It can only strongly suggest, in writing, with measurements. The agent it suggests to must reply in writing (do it, or give a reason). If they disagree, the lead decides.
**Reads:** spec Section 7, every agent's output, the Dell's GPU report.
**Makes:** real measurements (frame times) on the Dell for every scene; a written list of suggestions per agent (for example "this model has far more triangles than the screen can show, use a lighter version at distance", "load this shop's shelves only when the player walks in", "share one texture across these parts"); a settings plan so the game looks its best on stronger computers and still runs on the Dell; and a record of what was accepted or refused.
**How it works:** first task is a small test scene with one detailed model on the Dell. Then a full workbench, a street of the town, and a parts shop with full shelves. It works from real measurements, never guesses; suggests levels of detail, loading and unloading, texture sizes, culling, draw-call reduction and shader simplification; always checks that a suggestion does not break Nate's detail rules (no placeholder models, no uneven quality). Any suggestion that lowers visible detail goes to the lead and then to Nate.
**Done when:** every scene has a measured result on the Dell, every suggestion has a written answer, and the game runs on the Dell.
**Never:** change another agent's files; claim a speed-up without a measurement; remove detail without the lead and Nate agreeing; guess a frame rate.

### C17. Project manager agent **[DECIDED that this agent exists, Nate Dec 28, 2026; second level, equal to the Performance and optimisation agent]**
**In plain words:** runs the plan, exactly like a project manager: keeps track of who is doing what, in what order, and what is done.
**Constant checking [DECIDED, Nate Dec 28, 2026]:** the Project manager continuously watches what every agent is doing and compares it with what the agent's brief and the spec told it to do. When an agent is doing something different, it CORRECTS it: it tells the agent exactly what is off and sends it back to fix it. **How it corrects [DECIDED, Nate Dec 28, 2026]:** the Project manager CAN edit an agent's work, but it should NOT unless it truly will not work any other way (the agent keeps failing). Normally it corrects the agent: it explains what is off and gives a helpful REFERENCE showing what is wanted (an example, a picture, a line from the spec). If the instructions themselves are unclear, it makes them clearer; if it still cannot be made clear, it reports to the lead (the main chat), who asks Nate. It also manages the two PBR texture agents: the modellers report to it which models are ready to be textured and what they are meant to look like; the PM keeps the queue and hands each ready model to whichever PBR agent is free (if both are busy, the next one to finish takes it), so neither struggles and neither sits idle; and it makes sure the builders are working directly with them.
**Makes:** the stage plan, a task list per agent, dependencies (for example "materials must finish the style guide before the modellers start"), a progress board, a running list of blockers and open questions for Nate, and a short status report after every stage.
**How it works:** breaks work into small reviewable stages; assigns each task to exactly one agent; checks that no agent is overloaded or idle; makes sure the review agent checks every stage before Nate sees it; chases missing hand-offs; keeps the list of questions that need Nate; never builds anything itself, and edits another agent's files only as a last resort (see above).
**Reports to:** the lead only.
**Done when:** every stage has an owner, a status and a review result, and Nate's open questions are all listed.
**Never:** make design decisions (those are Nate's), edit another agent's work unless it truly will not work any other way, make design decisions, or let a stage start before the last one is approved.

### C18. Device research agent (one agent) **[DECIDED that this agent exists, Nate Dec 28, 2026; second level work under the Project manager]**
**In plain words:** before the modellers build anything, this agent researches the REAL devices of the real world and turns each one into an INVENTED game version, so the shelves and listings are full of believable, varied devices and not 100 copies of one model. Nate's example: Apple becomes "Mango", and the iPhone 17 becomes a Mango model with the same specs.
**Reads:** `jobs/` Sections 3.3, 3.4, 4.2e (invented brands), the spec Section 1 rules 5 and 10, and real sources on the web (maker spec pages, teardown guides, reviews).
**Makes:** one DEVICE SHEET per model, kept in a device list the Project manager uses to hand out modelling work:
- the invented company name and invented model name (parody style, like GTA's; every name goes in the ONE central names file, Section 4.2e),
- the real specs it copies (screen size and resolution, chip class, RAM, storage, battery size, ports, camera count, weight, release year and so on),
- the VARIABLE specs, which are added too: storage options (for example 128, 256, 512 GB) and RAM options, colours, screen or battery revisions and regional versions. Each variant is a different spec set on the SAME base model and shares its internals where the real device does (Section 4.3 and the variation layers),
- the similar look (shape, proportions, layout of buttons, ports and cameras) written as a plain description for the modeller,
- the real internal components list for the REAL INSIDES RULE (SSD, motherboard, RAM, battery, fan and so on, in their real positions),
- where each fact came from.
**How it works:** it covers every device category (phones, laptops, consoles, tablets, TVs and so on) one after another, in the order the Project manager sets. For each category it picks several real companies and several generations of each, so there are many base models. It copies SPECS (facts) closely and the LOOK only as "inspired by": similar, not an exact copy. No real brand name, logo, trademark or real model name appears anywhere in the game.
**HOW MANY, AND REALISM [DECIDED, Nate Dec 28, 2026]:** Nate leaves the NUMBER of invented companies, generations and base models per category to this agent (he said he does not mind, as long as the shelves are varied). The agent also makes sure everything is REALISTIC: specs that belong together (a chip that existed in that generation, real RAM and storage combinations, believable battery size, screen size, ports and weight for the year), prices that fit the device's age and tier, and internals that match the real device. **[Claude's rule to keep this safe, Nate can change]** the agent writes down its chosen counts and its realism checks for each category and reports them to the Project manager and to Nate at the stage review, and the Performance and optimisation agent (C16) can flag a count that the Dell cannot hold.
**Hands off to:** the Project manager (device list), then the modellers (C1).
**Done when:** every category has a device list with enough companies, generations and variants that no shelf or marketplace feed shows the same device over and over.
**Never:** invent specs without saying so (an unverified spec is marked unverified, never stated as fact, spec Section 1 rule 9); use a real name or logo; copy a real design exactly; build models itself.
**LEGAL FLAG:** parody names are common in games, but a look-alike design can still raise trade-dress concerns. Claude is not a lawyer. Keep it "inspired by", not a copy, and Nate decides how close to go.

## D. How a stage runs
1. The lead picks one small stage and names the agents.
2. Each agent gets its own brief (which spec sections, which rules, what done means).
3. Agents work separately. No agent edits another's files.
4. Each agent hands in its report.
5. The review agent checks everything against the spec.
6. The lead shows Nate the finished stage and waits for his approval before the next one.

## E. Things Claude Code must never do
- Guess a detail Nate did not decide.
- Replace a detailed model with a simple one "for now".
- Skip the review agent.
- Add a feature nobody asked for.
- Start a new stage before Nate approves the last.
- Hide a failure, a missing test or a performance problem.
