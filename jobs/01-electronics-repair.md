# JOB 1: ELECTRONICS REPAIR (file 1 of the jobs; read `00-shared-rules.md` first)

## 3. JOB 1: ELECTRONICS REPAIR (the starting job, the deepest job)

### 3.1 What it is
The player repairs broken electronics by hand. This is the job the game starts with, and it is the skill that later turns into building rovers and probes. It must feel like real repair work: patient, fiddly and satisfying.

### 3.2 How the player gets work **[DECIDED, approved by Nate Dec 27, 2026, with additions below]**

**Nate's addition [DECIDED]:** These sources also run through the marketplace (buying broken devices, customer requests, donor devices and lots can all show up as marketplace listings or messages). Every seller, customer and source the player deals with has HIDDEN STATS, such as reliability (including a reliability that is based on fake previous sales) and a chance that a listing is "too good to be true." See Section 3.2b for the detailed stat design (the stats list itself is **[DECIDED-BULK]**, Nate asked for "complex stats ideas").

1. **Buy broken devices from the marketplace** cheap, repair them, and sell them working (flipping repair). The player takes the risk.
2. **Take repair requests.** Neighbours, friends and marketplace people message the player: "can you fix my phone?" The player quotes a price, the customer agrees or haggles, and the device is dropped off or picked up.
3. **Parts-donor devices.** Some broken devices are bought only to harvest parts from.
4. **Lots.** Mixed boxes of broken electronics from estate sales or hoarders: cheap, a gamble.
5. **Shop referrals (later).** At higher reputation, a small local shop sends overflow work.

At the very start with $100: the player's first work is a handful of cheap items from the marketplace and one or two friend or neighbour requests. The starting kit is tiny (Section 3.5).

### 3.2b Hidden stats for sellers, customers and sources **[DECIDED, approved by Nate Dec 28, 2026]** (the exact stats started as Claude's ideas; Nate approved them as written)

Every person or source the player deals with has hidden numbers that drive how the deal goes. The player never sees the numbers directly. The player sees CLUES, and skill (Trading, Electronics, Parts knowledge) reveals more clues. Stats can change over time based on what happens.

**Stats on every seller:**
- **Reliability (0 to 100):** how likely they are to show up, answer honestly and deliver what they said.
- **Review authenticity:** the share of their past sales and reviews that are fake, bought, or swapped from another account. A seller with many glowing reviews and a low authenticity stat is a trap. Clues: reviews posted in bursts, generic wording, an account too new for that many sales, reviews with no photos, the same phrases repeated.
- **Too-good-to-be-true chance:** calculated from how far the price sits below the real value. The deeper the discount, the higher the chance of a scam or a trap, but it is never 100 percent: some desperate sellers really do sell cheap.
- **Description honesty:** how far the listing differs from the real item (hidden fault, missing parts, exaggerated condition).
- **Photo authenticity:** stolen or stock photos, photos reused across listings, edited photos.
- **Account history:** age, activity, previous listings, relisted items, location changes, deleted history.
- **Pressure level:** how much the seller pushes urgency, wants payment first, or wants to move the chat off the app.
- **Flexibility and desperation:** their real minimum price and how fast they would drop it.
- **Scam type (if any):** no item exists, item swapped at pickup, deposit scam, fake payment proof, shipping scam, bait and switch, stolen goods.
- **Hidden value awareness:** whether they know what a rare item is really worth.
- **Story consistency:** whether their answers match each other and the photos over several messages. Liars slip.
- **Linked accounts:** some "different" sellers are the same person or ring. Spotting the link (same photos, same wording, same pickup spot) exposes a scam network.
- **Shill and fake-offer behaviour:** sellers who fake competing buyers or fake bids to push the price up.
- **Location drift:** the pickup spot or area changes between messages; a warning sign.
- **Mood and timing:** replies get slower or ruder late at night or on bad days; some people are only reliable in certain moods or hours.
- **Memory of the player:** sellers remember past deals. A seller you burned once raises the price or refuses; a regular you treated well gives first pick.
- **Stolen or illegal goods chance:** a hidden stat that can create trouble for the player if they buy it (a risk the player must learn to spot). **[DECIDED, Nate Dec 28, 2026]** settled by Section 4.3c (locked and stolen devices: a locked or stolen device can be scrapped for parts, only a normal device can be repaired and flipped without getting past the lock, and the buyer can dispute on e-Buy with good evidence).

**Stats on every customer or buyer (for repair requests and the player's own sales):**
- **Reliability:** shows up, pays on time, keeps their word.
- **Honesty about the device:** how accurate their story of the fault is.
- **Dispute chance:** how likely they are to complain, demand a refund, or leave a bad review.
- **Payment risk:** chance of fake or reversed payment.
- **Patience and budget:** how much haggling and delay they accept.

**Stats on parts suppliers and donor sources:**
- **Fake or clone chance, defect rate and shipping reliability.**

**How the stats work:**
- Stats are rolled from the seller's type (see Section 4.4) with random variation, so two sellers of the same type are not the same.
- Clues the player can read: account age, review count and wording, photo quality, how the seller writes, response speed, pressure, price compared to market, and whether the story matches the photos.
- Skill reveals more: higher Trading skill shows more clues and sharper warnings. Higher Parts knowledge reveals fake-part signs.
- Stats change: good dealings raise a seller's trust with the player; a scam attempt that fails may make the seller change accounts; reputations shift over time.
- The player can be wrong either way: trusting a scammer or walking away from a genuine bargain.

### 3.3 Device list: what can be repaired, by tier **[DECIDED, approved by Nate Dec 27, 2026, with Tier 4 to be given more detail]**

Each device is a detailed 3D model, inside and out, with its own real-looking parts. Devices are invented brands and models (see the spec's open decision on real vs invented names), but they must behave like real hardware.

**Tier 1: unlocked at the start (low risk, simple faults)**
- Wired headphones and earbuds (broken cable, dead driver, bad jack)
- Phone chargers, USB cables, power adapters (frayed cable, broken plug, dead adapter)
- TV and game remotes (dead buttons, battery corrosion, cracked board)
- Simple game controllers (stick drift, worn buttons, broken trigger)
- Small desk fans and lamps (switch, motor, wiring)
- Basic bluetooth speakers (battery, charge port, dead driver)

**Tier 2: needs a better kit (medium risk)**
- Older smartphones (cracked screen, dead battery, bad charge port, broken buttons, speaker and mic faults)
- Tablets (screen, battery, charge port)
- Game controllers with batteries and rumble motors
- Handheld game consoles (buttons, screens, battery, hinge and cable damage)
- Monitors and small TVs (backlight, power board, input board)
- RC toys and basic drones (motor, battery, esc, props, controller)
- Smart speakers and small appliances

**Tier 3: needs a serious kit (high risk, high reward)**
- Laptops (hinge, screen, battery, keyboard, fan, ram and storage, charge port, motherboard faults)
- Home game consoles (HDMI port, fan, power, overheating, disc drive, board faults)
- Newer phones with glued and fragile designs
- Desktop PCs (power supply, fans, drives, boards)
- Drones with cameras and gimbals
- Audio gear (amps, mixers, receivers)

**Tier 4: expert level (board-level and rare)**
- Dead motherboards (short circuits, dead chips, trace repair)
- Water-damaged devices (corrosion cleaning, ultrasonic cleaning, board repair)
- Rare and collectible electronics (old consoles, vintage audio, rare handhelds)
- Devices with software locks and firmware faults
- Small industrial and hobby electronics (sensor boards, microcontroller boards, power modules)

**Tier 4 detail [DECIDED, approved by Nate Dec 27, 2026]** (the open question on stolen or locked devices in 4D is still OPEN)

Tier 4 is where the player works on the board itself. Everything here is hands-on, with no shortcuts. Tools needed: a good soldering station with temperature control, hot air station, flux, solder wick and paste, fine tweezers, a microscope or magnifier, a multimeter, a bench power supply with current limit, an ultrasonic cleaner, isopropyl alcohol, a lab-style workspace. Each tool is unlocked by buying it, and lower-quality versions make Tier 4 work harder.

*4A. Dead motherboards (short circuits, dead chips, trace repair)*
- Diagnose: visual inspection under magnification for burnt parts, cracks, lifted pads; then multimeter checks (continuity, resistance to ground on each power rail, diode mode); then the bench power supply with a current limit to see where current is going. A rail that draws too much current means a short; the player finds which part is shorted.
- Finding a shorted part: inject a small current and look for the part that heats up first (hands-on cue: the player watches it, with a thermal-style view if they own a thermal camera tool; without that tool, they use isopropyl alcohol and watch which part dries first).
- Repairs: remove the shorted capacitor with hot air, clean the pads, fit a new one; replace a dead chip (hot air removal, pad cleaning, solder paste, reflow); repair broken traces by scraping the coating, soldering a thin jumper wire, and covering it; **reballing IS included in Part 1 [DECIDED, Nate Dec 28, 2026]**: lift a BGA chip with hot air (heat profile and preheat matter), clean old solder off the chip and pads with braid and flux, hold the chip in a stencil, apply paste or balls, reflow so the balls form, then place the chip back and reflow again. How it fails (each must be possible): overheating lifts pads or kills the chip, a bridged or missing ball leaves a dead connection, a misaligned chip, a warped board, popcorning from moisture, and tired hands. It needs tool tier 4 and a high Micro-soldering level. The red tint ramps up as the heat nears damage. The steps can be skipped only if not needed (a chip that needs no lifting).
- Failure modes: lifting pads, overheating and warping the board, bridging pins, installing the wrong part, damaging neighbouring parts with hot air.

*4B. Water-damaged devices (corrosion cleaning, ultrasonic cleaning, board repair)*
- Order of work: power stays OFF, open the device, remove the battery, photograph and inspect the corrosion (green or white crust on pads and chip pins), disassemble to bare board, clean in the ultrasonic cleaner with isopropyl alcohol, scrub with a brush, dry fully, then inspect again.
- Corrosion can eat traces and pads, so after cleaning the player finds what is damaged (broken traces, missing pads, failed parts) and repairs them as in 4A.
- Time matters: older damage is worse. The hidden stat for damage level and speed of damage getting worse (from the item stats) decides how much is savable.
- Failure modes: powering it on too early, cleaning too gently or too harshly, missing hidden corrosion under chips, putting it back together before it is fully dry.

*4C. Rare and collectible electronics (old consoles, vintage audio, rare handhelds)*
- Parts are scarce and some are no longer made, so the player must find donor boards, salvage parts, or substitute compatible ones.
- Old technology: through-hole parts, old capacitors that leak and damage the board, belts and rollers that perish, dry joints, and yellowed plastic. Capacitor replacement (recapping) is a major job.
- Value depends on originality: replacing parts with non-original ones can lower collector value. The player chooses between a perfect-working repair and keeping it original.
- Fake and clone risk is highest here (see the hidden stats).

*4D. Devices with software locks and firmware faults*
- Player works on a connected laptop with simple tools: reading a chip, flashing firmware, resetting a lock, restoring from a backup. Hands-on, not a menu: the player connects the programmer clip to the chip, follows the right pins, runs the process, and checks the result.
- Risks: bricking the device with a bad flash, corrupting data, and customers' data privacy (the player is expected to leave customer data alone; a reputation penalty applies if they snoop). **[DECIDED: see Section 4.3c for locked and stolen devices.]**

*4E. Small industrial and hobby electronics (sensor boards, microcontroller boards, power modules)*
- The faults are electrical and the device is often undocumented: the player reads markings on chips, finds a datasheet (in-game reference), and traces the circuit to find the fault.
- Power module faults (dead regulators, blown fuses, failed MOSFETs), sensor faults (drifted, dead), microcontroller faults (dead pins, corrupted program).
- This tier is the bridge toward later rover and probe electronics (see Section 3.13, links to later).

### 3.4 Every item has hidden truth **[DECIDED, approved by Nate Dec 27, 2026]**
The item shows only a surface. The truth is hidden until the player inspects, tests or opens it:
- **The real fault** (what is actually broken). It may not match what the seller or customer said.
- **A second fault.** Many items have one more problem found only mid-repair.
- **Part condition.** Screws rusted, adhesive aged, cables brittle, battery swollen, solder joints cracked.
- **Hidden value.** A rare model, a valuable chip, a premium part, a collector's edition.
- **Repairability.** Some items cannot be fixed at the player's skill or with their tools. Some cannot be fixed at all.
- **Previous repair damage.** Stripped screws, glue, wrong parts, bad solder, missing parts.
- **Water or heat damage** that spreads after repair.
- **Counterfeit parts** inside (cheap clones).
- **Data or locks** that block the device even if it is physically fixed.

### 3.5 Tools and the workspace **[DECIDED, approved by Nate Dec 27, 2026]** (the reballing conflict is now resolved: reballing is IN Part 1)

**Where the player works [DECIDED, Nate Dec 27, 2026]:** the player works in a GARAGE. The house is accessible too (the player can walk between garage and house). This is the main workspace for repair; workspace upgrades (lighting, desk, bench, shelving, ventilation, clean area) are made to the garage.

**RESOLVED (Nate, Dec 28, 2026): reballing is IN Part 1.** The Tier 4 repair detail in 3.3 now includes it, so the tool tier 4 list below stays as written.

Starting kit (the character has this at the start, it is tiny): one small multi-bit screwdriver set (cheap, soft metal, strips screws), a plastic pry tool, a cheap multimeter, a desk lamp and a table.

**Tool tiers (each is a detailed 3D model that can wear or break):**

| Tier | Tools |
|---|---|
| 1 starter | basic screwdriver set, plastic spudger, tweezers, cheap multimeter, small magnetic tray, tape and labels |
| 2 hobbyist | precision screwdriver set, metal spudgers and picks, suction cup, heat gun or heating pad, better multimeter, entry soldering iron, solder, flux, solder wick, third-hand stand, anti-static mat and wrist strap |
| 3 serious | temperature-controlled soldering station, hot air rework station, bench power supply, magnifier lamp or headset, ultrasonic cleaner, ESD-safe tweezer set, parts organiser, thermal paste and cleaning supplies |
| 4 pro | stereo microscope, thermal camera, oscilloscope, reballing and BGA tools, UV curing lamp, precision micro-soldering tips, board holder, fume extractor, fully ESD-safe bench |

Workspace upgrades: better lighting, a bigger desk, a proper bench, shelving and parts storage, ventilation, a clean area for sensitive work. A poor workspace makes mistakes more likely (lost screws, static, bad light). A good workspace makes work calmer.

Tool rules:
- Each tool has a condition. Cheap tools wear out, strip screws, and slip.
- Soldering tips oxidise and need cleaning and tinning.
- Some tools need consumables (solder, flux, wick, isopropyl alcohol, thermal paste, tape, glue, replacement tips).
- Some work is impossible without the right tool. Some can be done with the wrong tool, at a high risk of damage.

### 3.6 THE FULL HANDS-ON REPAIR PROCEDURE **[DECIDED, approved by Nate Dec 27/28, 2026, with the additions below]**

**Nate's addition 1: STEPS CAN BE SKIPPED [DECIDED].** The 11 steps below are the full menu, not a forced checklist. The player does only the steps a job needs. Example: a phone that comes in with a cracked screen does not need the battery checked. The game must never force the player through steps that make no sense for the job.
- **[DECIDED, approved Dec 28, 2026] how skipping works:** there is no skip button. The player simply does not do a step, and the game allows it. A step that was skipped can cost the player if something there was actually wrong (for example a hidden second fault, Section 3.4, is only found by looking). So skipping is a choice with a real risk, and it is how experienced players work faster. Which steps a job needs depends on the device and the fault. Tier 1 items need few steps, Tier 4 items need many.

**Nate's addition 2: PARTS STOCKPILE AND SCRAPPING [DECIDED].** See Section 3.6b below.

The exact steps below are **[DECIDED-BULK]** except that the repair is hands-on, complicated, and has no fix button (which is DECIDED).

The player does every step by hand in a detailed 3D bench view. There is no "fix" button. The sequence below is the full flow for a real repair. Simple Tier 1 items skip some steps. Tier 3 and 4 items add more.

**Step 1: Intake and first look (outside inspection)**
- Rotate and inspect the device in the hand: cracks, dents, swelling, missing screws, tamper marks, liquid indicators, burnt smell, pry marks.
- Read the listing or the customer's story and compare it to the real device.
- Check ports for lint, corrosion, bent pins.
- Note serial and model for part matching.
- Photograph it (used later for proof and for listings).

**Step 2: Power and function test (safe testing)**
- Try a known-good charger or power source; watch for charging signs, heat, smoke.
- Try buttons, screen, sound, camera, ports, wireless.
- Use the multimeter on accessible points (battery voltage, charger output).
- A bad battery or a shorted board can be dangerous; unsafe testing is a mistake that can cause damage or injury.
- Write down what works and what doesn't (a repair notes sheet the player fills in; it reduces mistakes later).

**Step 3: Prepare the bench**
- Lay out a mat, label cups or trays for screws, set up lighting, put on the wrist strap, disconnect all power sources.
- Choose tools. Choosing wrong tools has consequences (stripped screws, scratches).

**Step 4: Disassembly**
- Remove screws in the right spots. Different screw types and lengths; losing or mixing them causes problems later.
- Release clips, adhesive, gaskets. Heat softens adhesive; too much heat damages parts.
- Pry panels with the right tool and angle; too much force cracks cases and screens.
- Disconnect battery first, always. Skipping this risks shorts.
- Unlatch ribbon cables (flip-up latches, slide latches, pull-tab types). Pulling instead of unlatching tears the ribbon.
- Lift out parts in the correct order. The order is learned, not shown.
- Track every screw, shield and cable. The bench view keeps positions; the player places them back.

**Step 5: Internal inspection**
- Look at the board with the lamp, magnifier or microscope: burnt parts, corrosion, bent pins, cracked solder joints, swollen capacitors, damaged traces, liquid residue, glue, wrong parts, previous repair marks.
- Smell and feel for heat damage (careful).
- Better tools reveal more (a microscope reveals cracked joints; a thermal camera shows hot spots).

**Step 6: Diagnosis**
- Use the multimeter: continuity, voltage, resistance, short checks.
- Compare to expected readings. Readings are variable and sometimes misleading.
- Use the bench power supply (Tier 3) to power the board safely and watch current draw.
- Narrow the fault: power path, charging circuit, display connector, audio chip, battery, firmware, mechanical damage.
- The player forms a diagnosis and commits to a repair plan. A wrong diagnosis wastes time and parts and can cause more damage.

**Step 7: Parts**
- Decide what is needed: screen, battery, connector, chip, cable, button, motor, board, fan, case.
- Source it: from the marketplace (new, used, clone), from donor devices, from supplier listings, or from the parts bin.
- Parts have quality grades: genuine, high-quality clone, cheap clone, used, damaged. Quality affects reliability, resale value and failure rate.
- Parts take time to arrive (days). While waiting, the player does other jobs. **[DECIDED-BULK]**

**Step 8: Repair work**
Depending on the fault, the player performs:
- **Swap parts:** align, seat and connect a new screen, battery, port or cable. Misaligned connectors bend pins.
- **Clean:** isopropyl alcohol, brush, ultrasonic cleaner for corrosion. Soaking, scrubbing and drying are timed steps.
- **Soldering:** heat the iron to the right temperature, tin the tip, add flux, heat the joint, add solder, avoid bridging pads, avoid lifting pads. Cold joints, bridges, lifted pads and burnt boards are real failures.
- **Desoldering:** use wick or a pump, hot air for multi-pin parts, preheat the board, control temperature and time. Too hot or too long kills chips and lifts pads.
- **Trace repair (Tier 4):** expose the copper, bridge a broken trace with fine wire, protect it.
- **Chip replacement (Tier 4):** remove and place small chips with hot air, align under magnification, reflow carefully.
- **Mechanical repair:** fix hinges, glue cracks, replace buttons, repair cases, realign parts.
- **Firmware or software fix:** connect to a computer, flash firmware, reset, unlock. This is a hands-on interface task, not a button.

**Step 9: Reassembly**
- Reconnect parts in reverse order. Ribbon cables must seat flat. Gaskets and adhesive have to be replaced or re-applied. Screws go to the right holes. Over-tightening cracks plastic.
- Leftover screws mean something is wrong.

**Step 10: Testing**
- Power on and test every function again, including the one that was broken and everything near it.
- Soak test: leave it running; heat problems and intermittent faults show up here.
- A "repaired" device can still fail the soak test and need rework.

**Step 11: Finishing**
- Clean the device, replace damaged cosmetic parts, photograph it again.
- Decide: sell it, return it to the customer, or keep it for parts.
- Fill in or update the repair notes.

**Variable time:** the time for each step comes from what the player actually does, not a timer. Fumbling costs minutes. A good hand is faster. Waiting for adhesive to cure, parts to arrive, or a device to dry are separate waits.

### 3.6b Parts stockpile, scrapping, and buying for parts **[DECIDED, approved by Nate Dec 28, 2026, including the details]**

**Decided by Nate:**
- The player can STOCKPILE parts (keep a parts stock in the garage).
- The player can BUY electronics only to scrap them for parts.
- The player can scrap devices that cannot be flipped (too broken, not worth repairing, or not repairable at their level).
- The marketplace has a FILTER for "for parts" listings and for electronics, so the player can find parts-only items fast.
- **[DECIDED, Nate Dec 28, 2026]** scrapped parts can be SOLD or KEPT in the stockpile (the player's choice for each part). This also applies to parts from locked or stolen devices (Section 4.3c).
- **[DECIDED, Nate Dec 28, 2026] REAL INSIDES RULE:** the insides of every device must be REAL components that match the real device (SSD, motherboard, RAM, battery, fan, CPU or SoC, charge port board, display connector and so on), not a generic pile of motherboards. See Section 1 rule 10 of `part-1-spec.md`. Each part scrapped or repaired is one of these real parts.

**Details (approved by Nate Dec 28, 2026):**
- Scrapping is hands-on, like repair: the player disassembles the device and decides which parts to harvest. Each harvested part has its own condition (good, worn, damaged) and is tested before it goes into stock.
- The garage has parts storage (shelving, bins, labelled drawers). Storage space is limited and can be upgraded (ties to workspace upgrades, Section 3.5). Parts can be lost, mixed up, or damaged by static, moisture or bad storage.
- Stock is shown in a parts inventory with each part's type, model it fits, condition, and where it came from.
- A scrapped device may also give leftover scrap value (metal, boards) that can be sold to the scrap job (Section 14).
- Hidden-truth rule still applies: a donor device may have hidden damage, fake parts, or rare valuable parts (Section 3.4). The player finds out when scrapping.
- Marketplace filters: "for parts or not working", device category, tier, and fault type. Listings for parts-only items are often cheaper and more honest about being broken (but seller stats still apply, Section 3.2b).

### 3.6c How the player physically does each action (INTERACTIVE) **[DECIDED, approved by Nate Dec 28, 2026, including the controls below]**

**Decided by Nate:** repair must be interactive. Every physical action is something the player does with the mouse and keyboard in the bench view, with unscrewing given as the example. No action is a button press or a menu.

**Controls (approved by Nate Dec 28, 2026; PC mouse and keyboard; gamepad is not decided):**
- **Unscrewing / screwing:** pick the right bit from the tool tray, move the driver onto the screw head, hold the mouse button and turn the mouse in a circle to rotate it. The bit must match the screw (Phillips, Torx, pentalobe, and so on). Wrong bit or too much downward pressure strips the head. Rusted or glued screws resist and need more careful force. Each screw that comes out is placed in the labelled tray by the player, and the tray remembers where it came from.
- **Prying panels and clips:** slide the spudger into the seam and lever it. Too much force or the wrong angle cracks the case.
- **Lifting out parts:** grab with the mouse, lift straight, watch for cables still attached.
- **Ribbon cable latches:** flip or slide the latch first, then pull the cable out gently. Pulling without unlatching tears it.
- **Soldering:** hold the iron on the pad and the wire together, feed solder at the right moment, then release. Time on the joint and temperature decide whether it is a clean joint, a cold joint, a bridge or a lifted pad.
- **Desoldering:** place wick or the hot air nozzle, heat, and lift the part when the joint is molten, not before.
- **Multimeter:** move the probes to points on the board and read the display.
- **Inspection:** move the camera and use a magnifier or microscope to look closer.
- **Reassembly:** place parts and screws back by hand, seat connectors flat, tighten screws by turning, not over-tightening.

**[OPEN]** gamepad support, camera controls, how precise the mouse work must feel on a laptop trackpad (the Dell), and whether there are accessibility options for people who can't do fine mouse movement.

### 3.7 Time: it depends on the player's own speed **[DECIDED, Nate Dec 28, 2026]**

**Rule:** there are NO fixed repair timers. How long any job takes depends entirely on how fast the player actually does it, step by step, with their own hands in the bench view. A fast, skilled player finishes sooner. A slow or careless one takes longer. Game time passes at the live clock rate (1 real minute = 1 game hour) while the player works. The numbers below are NOT timers and the game must not enforce them. They are only rough expected ranges for a beginner, used by the builder to check that jobs feel balanced and by the economy to set pay (Section 3.10).

Rough expected beginner ranges (**[START VALUE]**, tuning guide only; game hours = real minutes of play):
- Replace a broken headphone cable or charger plug: 3 to 8
- Fix a controller stick drift: 4 to 9
- Replace a phone battery: 6 to 12
- Replace a cracked phone screen: 8 to 16
- Fix a charge port by soldering: 10 to 20
- Diagnose a dead laptop: 6 to 14 (before any fix)
- Replace a laptop screen or keyboard: 10 to 20
- Board-level repair of a dead phone or console: 20 to 60, possibly across several days
An expert doing the same jobs takes a fraction of this because they make fewer mistakes and know the sequence.

### 3.8 What can go wrong (full list) **[DECIDED, approved by Nate Dec 28, 2026; how each happens is in 3.8b]**
- Strip a screw head; snap a screw in the hole.
- Crack a screen or case during removal.
- Tear a ribbon cable; bend connector pins.
- Short a battery (sparks, heat, damage). A punctured or swollen battery is a serious hazard.
- Static discharge kills a chip silently.
- Lift a solder pad or burn a trace.
- Cold solder joint that looks fine and fails later.
- Solder bridge that shorts the board.
- Overheat a chip, plastic, or a screen.
- Lose or mix up screws; reassemble wrongly.
- Install a fake or bad part.
- Misdiagnose and replace the wrong part.
- Device works on the bench and fails again at the customer.
- Tired mistakes late in the day (the clock matters).
- Burns and cuts from tools (a minor health effect; see the spec's open question about injuries).
- Customer complaints, returns, bad reviews.

### 3.8b HOW each failure happens **[DECIDED, approved by Nate Dec 28, 2026, including the mechanics below and the additions after the table]**

**Core rule (PROPOSED):** failures are caused by what the player actually does with the interactive controls (Section 3.6c) plus the hidden condition of the item (Section 3.4) plus the tools, workspace and tiredness. They are NOT random pop-ups. Where chance is used, the player's actions and the item's hidden condition change the odds, and the player can see the warning signs (resistance, sound, heat, smell, a small crack line) before it goes wrong when their skill and tools allow.

| Failure | How it happens |
|---|---|
| Strip a screw head | Wrong bit size or type, too much downward pressure, or turning with a worn cheap bit. A rusted or glued screw raises the risk. Signs: the bit slips and the head shows a rounded edge. |
| Snap a screw in the hole | Forcing a seized or rusted screw past its resistance. The driver "gives" before it snaps if the player is watching. |
| Crack a screen or case | Prying with too much force, the wrong angle, a metal tool on plastic, or skipping the heat step on glued panels. The spudger flexes and a crack line appears before it breaks. |
| Tear a ribbon cable / bend pins | Pulling a cable without unlatching it, or pushing a connector in at an angle. |
| Short a battery | Skipping the battery disconnect, touching a metal tool across terminals, or puncturing a swollen battery while prying. Sparks, heat and a smell warn the player first. |
| Static kills a chip | Working without the wrist strap or anti-static mat, in a dry season, on a carpet. Silent: the player only finds out at the test. |
| Lift a pad / burn a trace | Too much heat or time on one joint, pulling a part before the solder is molten, or scraping with force. |
| Cold solder joint | Too little heat, moving the part while it cools, or no flux. Looks fine, fails later (found in the soak test or by the customer). |
| Solder bridge | Too much solder or a dragged tip across close pins. Visible under magnification. |
| Overheat a chip, plastic or screen | Holding the heat gun or iron too long or too close, or using too high a temperature. Plastic warps, screens discolour. |
| Lose or mix up screws, reassemble wrongly | Not using the labelled tray, or putting screws in the wrong holes. A leftover or wrong-length screw can crack the board or case. |
| Install a fake or bad part | Buying a cheap clone or an unverified used part (part quality grades, Section 3.6 step 7) and not testing it. |
| Misdiagnose, replace the wrong part | Skipping diagnosis steps, trusting a misleading reading, or believing the customer's story. |
| Works on the bench, fails at the customer | Skipping the soak test, a cold joint, a marginal part, or a hidden second fault. |
| Tired mistakes late in the day | The longer the player has been awake, the shakier hand control becomes (for example slight cursor drift and more slips), and warning signs are harder to notice. Sleep resets it. |
| Burns and cuts from tools | Touching a hot iron or hot air nozzle, or a slipping blade or driver. A minor health effect. **[OPEN: how far injuries go.]** |
| Customer complaints, returns, bad reviews | Result of any failure above that reaches the customer, plus late delivery or a poor quote. Affects reputation (Section 3.9 and Section 16). |

**Nate's additions [DECIDED, Dec 28, 2026]:**
- Yes to tired hands: late in the day the player's hand control gets shakier (see the "Tired mistakes" row).
- **RED WARNING TINT:** before a mistake is about to happen, a faint red tint ramps up on the screen (a visual warning), getting stronger the closer the player is to the problem (for example more force on a screw, more heat on a joint, more pressure while prying). It gives the player a chance to back off. **[OPEN]** whether the tint strength depends on skill or tools (for example it could be fainter or later for a beginner), whether it can be turned off in settings, whether it applies to every failure or only physical ones, and how it looks on the Dell without hurting performance.

**Making failures fair (PROPOSED):** the player always gets a chance to notice (resistance, a sound, a smell, heat, a small crack line, a flickering reading). Better tools and higher skill make the warning signs clearer. A failure should feel like the player's own mistake or a hidden fault they could have caught, not bad luck.

### 3.9 Skill tree and levels **[DECIDED, approved by Nate Dec 28, 2026]** (skills do NOT fade: decided)
Main skill: **Electronics repair.** Sub-skills improve separately:

| Sub-skill | What improves |
|---|---|
| Disassembly | Fewer broken clips, cracked cases and torn ribbons; faster safe opening |
| Diagnosis | Better readings, fewer wrong guesses, ability to spot likely faults from photos |
| Soldering | Cleaner joints, fewer lifted pads, faster work |
| Micro-soldering | Tiny parts and chip work (unlocks Tier 4) |
| Parts knowledge | Spotting fake parts, finding cheaper sources, matching parts |
| Software and firmware | Unlocks, flashes, resets |
| Testing and quality | Catching hidden faults before they return |

Levels 1 to 10 for the main skill:
- 1 to 2: Tier 1 devices, basic tools, simple jobs.
- 3 to 4: Tier 2 devices; simple soldering; ability to read better test results.
- 5 to 6: Tier 3 devices; hot air work; better diagnosis; some board-level work.
- 7 to 8: Tier 4 repairs begin; micro-soldering; chip replacement.
- 9 to 10: Expert: rare devices, difficult faults, near-zero mistakes with the right tools.

Points come from doing, with more from harder and more varied jobs. Repeating the same easy repair gives less each time (diminishing returns). A big jump comes from solving something you couldn't before.
**[DECIDED, Nate Dec 28, 2026] Level gating:** the player cannot BUY the tools of a tier until they reach the matching skill level (tool tier 1 from the start, tool tier 2 at level 3, tier 3 at level 5, tier 4 at level 7; these level numbers follow the table above and are [START VALUE]). So the gate is on buying tools and equipment, not on taking jobs: the player can still attempt any job, but without the tools it will be very hard or impossible. Nate's words: "they cant buy them untill that tier." **[OPEN]** whether the same gate applies to buying tier 3 and tier 4 devices to repair, and to the other jobs' equipment tiers (my proposal: yes, each job's equipment tiers unlock by that job's skill level).
**[DECIDED, Nate Dec 28, 2026]** Skills do NOT fade. Points and levels, once earned, stay forever. Rust or a lack of recent practice is not modelled. This applies to every job.

### 3.9b How the skills fit together: electronics is the MAIN skill, the other jobs are SIDE BRANCHES **[DECIDED, approved by Nate Dec 28, 2026, including the links below]**

**EQUAL DETAIL RULE [DECIDED, Nate Dec 28, 2026]:** Nate approved the side branches only on the condition that every side-branch job gets AS MUCH attention to detail as the main skill (electronics repair). "Side branch" describes how the skills are connected. It never means a thinner, lower-quality or placeholder job. Every job (Sections 4 to 14) must reach the same depth as Section 3: a full hands-on interactive procedure, hidden truth about items and people, a complete list of how things go wrong and how each happens, tools and equipment tiers, time that depends on the player's speed, a skill tree with levels, money, events, variety, and visuals. Each job's models, textures and interactions meet the same quality bar. **Current status (honest):** Sections 5 to 14 are much thinner than Section 3 right now, so they must be expanded one job at a time with Nate's approval, in the same way Section 3 was. Nothing in Sections 5 to 14 is final until that is done.

**Decided by Nate:**
- Electronics repair is the MAIN skill (the trunk of the skill tree).
- The skills from the other jobs (odd jobs, bike and small engine repair, building and selling things, 3D printing, freelance websites and apps, tutoring, photography and video, content creation, garage sales and auctions, scrap, marketplace trading) are SIDE BRANCHES off it.
- The branches LINK to electronics and to each other somehow, as an extra OPTIONAL add-on: the player can ignore a link and still play, but using it gives something extra.

**Links (approved by Nate Dec 28, 2026; "optional add-on" means a link adds a bonus and never blocks progress):**
- **3D printing → electronics:** print custom cases, brackets and replacement plastic parts, so some repairs need fewer bought parts.
- **Freelance coding → electronics:** helps with firmware and software fixes (the Software and firmware sub-skill).
- **Photography and video → marketplace:** better listing photos help sales and trust.
- **Content creation and social media → marketplace and reputation:** a following brings customers and repair requests.
- **Tutoring → electronics:** teaching reinforces knowledge, a small boost to diagnosis learning, and may attract students.
- **Bike and small engine repair → electronics:** mechanical skill helps with hinges, motors, fans and drones, and later with rovers.
- **Build and sell small things → electronics:** soldering and circuit work shared between both.
- **Marketplace trading → electronics:** better spotting of good deals and fake parts (shares with the Parts knowledge sub-skill).
- **Scrap and produce → electronics:** better scrapping yields and parts knowledge.
- **Garage sales and auctions → marketplace and electronics:** finding lots and rare items cheaply.
- **Odd jobs → mostly money and contacts,** a looser link.
Links also feed the future (Section 15), for example electronics plus bike and engine repair later helps with building rovers.

**[OPEN]** how many side branches can be advanced at once; whether a link is a small permanent bonus, a new option unlocked, or a faster learning rate; whether each branch has its own levels 1 to 10 like the main skill; and whether the tree is shown to the player as a visual tree or a list.

### 3.10 Money (**[START VALUE]**) **[DECIDED, approved by Nate Dec 28, 2026, with the three additions at the end; all numbers are START VALUES]**
- Cheap broken Tier 1 items: buy $2 to $15, sell repaired $15 to $40.
- Broken phones: buy $20 to $80, parts $10 to $50, sell repaired $70 to $250.
- Broken consoles and laptops: buy $40 to $200, parts $20 to $100, sell repaired $120 to $500.
- Customer repair jobs: the player quotes a price; customers haggle; typical $15 to $120 for simple jobs.
- Rare items: occasionally worth many times the purchase price.
- Tools and parts are real expenses. Tool upgrades are the main way the player grows.
- Failures lose money: wasted parts, ruined devices, refunds.
- **[Nate's additions, approved]** e-Buy takes a 10% cut of every e-Buy sale and shipping costs the player money (Sections 4.2c, 4.2d). The Software and firmware book costs about $35 new (Section 4.3c). A locked or stolen device the player cannot get past is a partial loss: only parts money comes back, and a locked motherboard is worth scrap value only.

### 3.11 Job events specific to repair **[DECIDED, approved by Nate Dec 28, 2026, as listed]**
- A customer brings a device with a story that doesn't match the fault.
- A rare chip or collectible is discovered inside a junk device.
- A battery swells during work.
- A shipping delay on a needed part.
- A customer brings a second, harder device after a good first repair.
- A rival offers cheaper repairs in the same area.
- A school or small business asks for bulk repairs.
- A device comes back with a new problem.
- A tool breaks mid-repair.
- A power outage during testing.
- The soldering iron dies before a job.
- A flawed batch of clone parts is discovered.
- A friend lends or sells a tool cheap.
- **[Added, approved by Nate Dec 28, 2026]** A locked device turns up inside a lot (a bulk batch) the player bought.
- **[Added]** The player powers a device on at a meetup and it shows the "reported stolen, please return" screen.
- **[Added]** A seller blocks the power-on check and the player has to decide whether to walk away (Section 4.3c).
- **[Added]** A used copy of the Software and firmware book turns out to be fake, out of date or missing pages.

### 3.12 Variety (what stops repair from being a loop) **[DECIDED, approved by Nate Dec 28, 2026, with the five additions (items 6 to 10) at the end]**
- Each device generates its fault from many combinations (primary fault, secondary fault, part condition, previous repair damage, hidden value).
- Different device models have different layouts, screws, adhesives and cable types, so the hands-on steps differ.
- Customers differ in budget, honesty and patience.
- Parts quality and supply change.
- The player's growing toolkit changes what is possible.
- **[Added, approved]** MANY base models per category: invented companies and generations from the device research agent (AGENTS.md C18), with realistic specs, so the same few devices do not repeat.
- **[Added, approved]** VARIANTS of a base model: different storage, RAM, colours and revisions that share internals where the real devices do.
- **[Added, approved]** PER-UNIT wear and history: scratches, dents, stickers, stains, yellowed plastic, a repaired-before screw head and so on, drawn on top of the base texture so one model looks different every time.
- **[Added, approved]** PER-UNIT internal differences: board revision, an SSD instead of a hard drive, swapped aftermarket parts, missing screws, corrosion, dust, signs of a bad previous repair (the REAL INSIDES RULE still applies).
- **[Added, approved]** LOCKED and STOLEN devices are a trap the power-on check can reveal (Section 4.3c).

### 3.13 Links to later (future hooks) **[DECIDED, approved by Nate Dec 28, 2026, with the three additions at the end]**
Store: electronics skill and sub-skill levels, repair history, devices repaired, success and failure counts, parts knowledge, tools owned and their condition, notable discoveries, customer reputation in electronics. These later become: probe and rover circuit quality and reliability, sensor and power system quality, and trust with suppliers. **[Added, approved]** Also stored: the player's history with locked and stolen devices (including any reputation hits), the Software and firmware sub-skill and whether the player owns the book, and the player's Marketplace and e-Buy reputations, which also carry over to suppliers and investors. All of this is a FUTURE HOOK: store the data now, mark the code `FUTURE HOOK`, list it in `FUTURE_HOOKS.md`, and build nothing that uses it yet.

### 3.14 Visuals required **[DECIDED, approved by Nate Dec 28, 2026, with the six additions at the end]**
Every device above in detail, inside and out (casings, screens, boards, chips, connectors, screws, adhesives, batteries, cables, shields). Every tool above. The bench, the lamp, the mat, the parts trays. Burnt, corroded and damaged states. Solder joints that look right and wrong. Smoke, sparks, heat shimmer where relevant. Hands or tool contact that reads clearly.
**[Added, approved]**
1. Each device's real internal components, modelled individually (REAL INSIDES RULE), never a generic pile of boards.
2. Per-unit wear: scratches, dents, stickers, stains and yellowed plastic.
3. The lock-out screen and the "reported stolen, please return" screen, in invented brand styling.
4. A realistic Software and firmware book on the parts shop shelf.
5. Parts storage: shelving, bins and labelled drawers.
6. Devices from the invented companies, with shapes and layouts that really differ from each other.
