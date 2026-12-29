# PART 1 JOBS: INDEX (companion to part-1-spec.md)

This file is PART OF the Part 1 spec. The jobs are the center of Part 1. Read `part-1-spec.md` first for the rules, then read this file completely. Nothing in this file overrides the rules in the spec.

LABELS: **[DECIDED]** Nate said it, build it exactly. **[DECIDED-BULK]** Claude's detailed design built from Nate's decisions. Nate has NOT approved it; show him and get his yes before building. **[OPEN]** Not decided, ASK NATE. **[START VALUE]** A starting number to tune in testing; it is not final.

---

**LAYOUT [DECIDED, Nate Dec 28, 2026: one file per job plus a short index].** The jobs are split into one file each. Section numbers are UNCHANGED, so a reference like "Section 3.6" or "Section 4.3c" means the same thing as before. Every agent reads `00-shared-rules.md` first, then ONLY its own job file(s).

| Section | File |
|---|---|
| 0 and 2 (shared rules, shared structure) | `jobs/00-shared-rules.md` |
| 3 Job 1 Electronics repair | `jobs/01-electronics-repair.md` |
| 4 Job 2 Marketplace (Marketplace, e-Buy, shipping, selling, reputation, disputes) | `jobs/02-marketplace.md` |
| 5 Job 3 Odd jobs for neighbours | `jobs/03-odd-jobs.md` |
| 6 Job 4 Bike and small engine repair | `jobs/04-bike-and-small-engine.md` |
| 7 Job 5 Build and sell small things | `jobs/05-build-and-sell-small-things.md` |
| 8 Job 6 3D printing | `jobs/06-3d-printing.md` |
| 9 Job 7 Freelance websites and apps | `jobs/07-freelance-websites-and-apps.md` |
| 10 Job 8 Tutoring | `jobs/08-tutoring.md` |
| 11 Job 9 Photography and video | `jobs/09-photography-and-video.md` |
| 12 Job 10 Content creation and social media | `jobs/10-content-creation-and-social-media.md` |
| 13 Job 11 Garage sales and auctions | `jobs/11-garage-sales-and-auctions.md` |
| 14 Job 12 Scrap and produce | `jobs/12-scrap-and-produce.md` |
| 15 and 16 (links to the later game, systems across all jobs) | `jobs/13-links-and-cross-job-systems.md` |
| 17 and 18 (how Part 1 ends, what to ask Nate) | `jobs/14-end-of-part-1-and-questions.md` |

STATUS: Jobs 1 and 2 (files 01 and 02) are reviewed and approved by Nate item by item (the `[OPEN]` items inside them are still open). Jobs 3 to 12 (files 03 to 12) are the expanded drafts and are `[DECIDED-BULK]`, not yet approved; they are being gone through with Nate one item at a time.

---

## 1. ALL JOBS AT A GLANCE

| # | Job | Type | Main skill | How the player does it |
|---|---|---|---|---|
| 1 | Electronics repair | Hands-on | Electronics repair | Full hands-on bench repair (deepest job) |
| 2 | Marketplace buying and flipping | Trading | Trading | Messages, haggling, inspection, listings |
| 3 | Odd jobs for neighbours | Hands-on / local | Odd jobs | Short physical tasks around the neighbourhood |
| 4 | Bike and small engine repair | Hands-on | Mechanical repair | Hands-on mechanical repair at the bench or outside |
| 5 | Build and sell small things | Hands-on | Making | Design, make and sell items |
| 6 | 3D printing | Hands-on / making | 3D printing | Model, slice, print, finish, sell |
| 7 | Freelance websites and apps | Online | Software | Take a client brief and build it |
| 8 | Tutoring | People | Teaching | Run sessions with students |
| 9 | Photography and video | Creative | Photography | Go to locations, shoot, edit, deliver |
| 10 | Content creation and social media | Creative | Social media | Make posts and videos, grow an audience |
| 11 | Garage sales and auctions | Trading | Trading | Judge items fast, bid, win or lose |
| 12 | Scrap and produce | Local | Scavenging | Collect, sort, grade, sell |
| 13 | ~~Part-time job~~ | REMOVED by Nate Dec 28, 2026 | | There are no part-time jobs in the game |

Everything below describes each job in the same order and with the same headings so nothing is skipped.


## Label legend (added Dec 28, 2026)
- **[DECIDED]** = Nate approved this item by itself, one at a time. Highest authority.
- **[DECIDED-BULK]** = Nate said "approve them all" without reading each item. Treat it as approved, build it, but if it conflicts with an item-by-item [DECIDED] item, the item-by-item one wins. If a bulk item looks thin, vague or wrong, build it to the Equal Detail Rule anyway and list it in the stage report.
- **[OPEN]** = nobody has answered it. Do NOT ask Nate. Follow the rules in CLAUDE.md (defaults and the decisions log).
