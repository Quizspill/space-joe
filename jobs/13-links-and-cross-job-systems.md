# HOW EVERY JOB LINKS TO THE LATER GAME AND SYSTEMS THAT CUT ACROSS ALL JOBS (Sections 15 and 16)

## 15. HOW EVERY JOB LINKS TO THE LATER GAME (hooks, in one place) **[DECIDED-BULK]**

| Job | Later it affects |
|---|---|
| Electronics repair | Rover and probe circuits, sensor and power system quality, reliability |
| Marketplace and trading | Part prices, suppliers, who sells land and equipment cheap |
| Odd jobs | Local contacts, cheap land offers, first helpers, community support |
| Bike and small engine repair | Rover drive systems, motors, gears, wheels |
| Build and sell | Prototyping, building parts |
| 3D printing | Rover bodies, mounts, probe housings, test fixtures |
| Freelance software | Flight software, ground control tools, company website |
| Tutoring | University partners, science credibility, recruiting |
| Photography and video | Probe and rover cameras, press and investor material |
| Content creation | Crowdfunding, hiring, investor attention |
| Garage sales and auctions | Rare parts and equipment sources |
| Scrap and produce | Low-cost materials and parts |

Rule from the spec: if a job's data will later affect a system that is not in the game yet, store the data now, mark the code `FUTURE HOOK`, and list it in `FUTURE_HOOKS.md`.

## 16. SYSTEMS THAT CUT ACROSS ALL JOBS **[DECIDED-BULK]**

- **Time:** one live clock (1 real minute = 1 game hour, 16 awake hours). Jobs compete for the same hours. **[OPEN]** pause behaviour, what happens if the day ends mid-task, sleep.
- **Money:** a single bank balance. Income, costs, tool purchases, parts, transport, taxes (**[OPEN]**), living costs (**[OPEN]**).
- **Skills:** each job has its own skill; shared sub-skills help several jobs (for example, soldering helps repair and making). **[OPEN]** how many can be worked on at once.
- **Reputation:** overall and by category, seen in the marketplace profile.
- **Contacts:** every person met is remembered (sellers, customers, neighbours, students, clients), with trust and history.
- **Chatting: marketplace messages AND face to face at pickup [DECIDED, Nate Dec 27, 2026]:** the player chats with sellers, buyers and customers in two places: by message on the marketplace, and in person at the pickup (the physical meeting, Section 4.6). Style is GTA-6-like with many pre-written responses: the other person says a line and the player picks from short replies.
  - **BRANCHING [DECIDED, Nate Dec 27, 2026]:** a conversation must NOT end after one exchange. Every reply the player picks leads to its own follow-up, so each reply opens a branch with more responses, and the other person answers differently depending on what was picked. Nate wants "a bunch of responses" and "branches for each."
  - A dedicated AGENT writes and manages all of this dialogue (see the spec's agent list). This connects to Section 4.5 (messaging and haggling) and Section 4.6 (pickup).
  - **[DECIDED-BULK]** Branch design: each conversation has several turns (not one), 2 to 4 reply choices per turn where the situation needs it, branches can rejoin later so the writing stays manageable, different branches end in different outcomes (deal, haggle, walk away, scam revealed, new job offer), and the other person's hidden stats (Section 3.2b) change which lines they say and how they react.
  - **[OPEN]** how many turns deep a typical conversation goes, how many lines per person, and whether replies change price, trust or scam outcomes.
- **Tools and workspace:** one shared collection; upgrades unlock work in several jobs.
- **Transport:** how the player reaches pickups and jobs. **[OPEN]**
- **Helpers:** the first person who works for the player is hired inside Part 1 once money allows. **[OPEN]** how many helpers and how deep this goes in Part 1.
- **Events:** a daily event system that draws from all jobs, weighted by season, skills, reputation, money, recent history and what the player has been doing. Events chain; cooldowns stop repeats.
