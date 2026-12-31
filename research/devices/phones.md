# Device research: phones (Tier 3)

The same data in code form: `src/data/devices/phones.js`. The 3D models' numbers: `src/models/phones/specs/`. All names: `src/data/names.js`.

## How to read this

- Every phone here is **invented**, but its specs and insides come from a real phone.
- **UNVERIFIED** means no source confirmed it. It is an estimate, and the reason is listed with the phone.
- S1, S2 and so on point to the source table. Real maker names appear in this file only inside web addresses. They appear nowhere in game data (the self-check proves it).
- All prices, part values and fault chances are **START VALUES**.
- Screw sizes are length in millimetres. PH000 = tiny cross, TRI0 = three-point, P2 = five-lobe, T3 to T6 = star.

**LEGAL FLAG:** parody names are common in games, but a look-alike design can still raise legal concerns. Claude is not a lawyer. The looks are "inspired by", each with changes of our own. The names were looked up on the web but not checked against trademark lists.

## What was learned about phone insides

- **Screen-first phones:** two five-lobe screws next to the port, glue all around, then the screen swings open like a book. Its cables plug into the main board under a small steel cover with three-point screws (S3).
- **Battery:** held by stretchy strips with black pull tabs. Pull slowly and flat and the strip slides out from under the cell (S4).
- **Main board:** two boards stacked and soldered together with a ring of pads. Outside: storage, sound, screen power, dozens of press plugs. Between the boards: the processor with the memory chip soldered on top, and the main power chip with a ring of power coils. On the lower board: modem and radio chips (S11).
- **What that means for repairs:** the storage and charging chips can be reached with hot air as soon as the board is out. The memory (RAM) and power chips need the two boards split first, so they are the hardest jobs.
- **Storage and RAM versions** differ only in which chip is fitted. The board and the empty pads are the same.

<!-- sheets: written by src/data/devices/phones.sheet.mjs, do not edit by hand -->
## The phones

| Phone | Year | New | Used, working | Broken | Size | Battery | Memory versions |
|---|---|---|---|---|---|---|---|
| Smallgrain 11 Ultra | 2021 | $1199 | $220 to $340 | $55 to $130 | 74.6 x 164.3 x 8.38 mm | 5000 mAh | 256, 256, 512 GB |
| Smallgrain 11 | 2021 | $749 | $150 to $230 | $35 to $85 | 74.6 x 164.3 x 8.06 mm | 4600 mAh | 128, 256, 256 GB |
| Smallgrain 10 Ultra | 2020 | $899 | $190 to $290 | $45 to $110 | 75.1 x 162.4 x 9.5 mm | 4500 mAh | 128, 256, 256, 512 GB |
| Smallgrain 10 Pro | 2020 | $999 | $160 to $250 | $35 to $95 | 74.8 x 162.5 x 9 mm | 4500 mAh | 256, 256, 512 GB |
| Smallgrain 10 | 2020 | $799 | $130 to $210 | $30 to $80 | 74.8 x 162.5 x 9 mm | 4680 mAh | 128, 256, 256 GB |
| Askalot Bitmap 10 Pro XL | 2025 | $1199 | $660 to $860 | $190 to $360 | 76.6 x 162.8 x 8.5 mm | 5200 mAh | 256, 512, 1024 GB |
| Askalot Bitmap 10 Pro | 2025 | $999 | $560 to $740 | $160 to $310 | 72 x 152.8 x 8.5 mm | 4870 mAh | 128, 256, 512, 1024 GB |
| Askalot Bitmap 10 | 2025 | $799 | $430 to $580 | $130 to $240 | 72 x 152.8 x 8.6 mm | 4970 mAh | 128, 256 GB |
| Askalot Bitmap 9 Pro XL | 2024 | $1099 | $460 to $640 | $130 to $250 | 76.6 x 162.8 x 8.5 mm | 5060 mAh | 128, 256, 512, 1024 GB |
| Askalot Bitmap 9 Pro | 2024 | $999 | $420 to $580 | $120 to $230 | 72 x 152.8 x 8.5 mm | 4700 mAh | 128, 256, 512, 1024 GB |
| Askalot Bitmap 9 | 2024 | $799 | $320 to $450 | $95 to $180 | 72 x 152.8 x 8.5 mm | 4700 mAh | 128, 256 GB |
| Askalot Bitmap 8 Pro | 2023 | $999 | $290 to $420 | $85 to $170 | 76.5 x 162.6 x 8.8 mm | 5050 mAh | 128, 256, 512, 1024 GB |
| Askalot Bitmap 8 | 2023 | $699 | $200 to $290 | $60 to $115 | 70.8 x 150.5 x 8.9 mm | 4575 mAh | 128, 256 GB |
| Askalot Bitmap 7 Pro | 2022 | $899 | $190 to $280 | $55 to $110 | 76.6 x 162.9 x 8.9 mm | 5000 mAh | 128, 256, 512 GB |
| Askalot Bitmap 7 | 2022 | $599 | $140 to $210 | $40 to $80 | 73.2 x 155.6 x 8.7 mm | 4355 mAh | 128, 256 GB |
| Askalot Bitmap 6 Pro | 2021 | $899 | $150 to $230 | $45 to $90 | 75.9 x 163.9 x 8.9 mm | 5003 mAh | 128, 256, 512 GB |
| Askalot Bitmap 6 | 2021 | $599 | $110 to $170 | $30 to $65 | 74.8 x 158.6 x 8.9 mm | 4614 mAh | 128, 256 GB |
| Askalot Bitmap 5 | 2020 | $699 | $90 to $140 | $25 to $55 | 70.4 x 144.7 x 8 mm | 4080 mAh | 128 GB |
| Samwich Milkyway 26 Ultra | 2026 | $1300 | $720 to $950 | $190 to $400 | 78.1 x 163.6 x 7.9 mm | 5000 mAh | 256, 512, 1024 GB |
| Samwich Milkyway 26 Plus | 2026 | $1100 | $580 to $760 | $150 to $300 | 75.8 x 158.4 x 7.3 mm | 4900 mAh | 256, 512 GB |
| Samwich Milkyway 26 | 2026 | $900 | $480 to $640 | $130 to $260 | 71.7 x 149.6 x 7.2 mm | 4300 mAh | 128, 256 GB |
| Samwich Milkyway 25 Ultra | 2025 | $1299 | $620 to $860 | $150 to $320 | 77.6 x 162.8 x 8.2 mm | 5000 mAh | 256, 512, 1024 GB |
| Samwich Milkyway 25 Edge | 2025 | $1099 | $430 to $620 | $120 to $240 | 75.6 x 158.2 x 5.8 mm | 3900 mAh | 256, 512 GB |
| Samwich Milkyway 25 Plus | 2025 | $999 | $440 to $620 | $120 to $240 | 75.8 x 158.4 x 7.3 mm | 4900 mAh | 256, 512 GB |
| Samwich Milkyway 25 | 2025 | $799 | $360 to $500 | $100 to $200 | 70.5 x 146.9 x 7.2 mm | 4000 mAh | 128, 256, 512 GB |
| Samwich Milkyway 24 Ultra | 2024 | $1299 | $480 to $680 | $120 to $250 | 79 x 162.3 x 8.6 mm | 5000 mAh | 256, 512, 1024 GB |
| Samwich Milkyway 24 Plus | 2024 | $999 | $330 to $480 | $80 to $175 | 75.9 x 158.5 x 7.7 mm | 4900 mAh | 256, 512 GB |
| Samwich Milkyway 24 | 2024 | $799 | $270 to $400 | $65 to $145 | 70.6 x 147 x 7.6 mm | 4000 mAh | 128, 256, 512 GB |
| Samwich Milkyway 23 Ultra | 2023 | $1199 | $320 to $480 | $80 to $180 | 78.1 x 163.4 x 8.9 mm | 5000 mAh | 256, 512, 1024 GB |
| Samwich Milkyway 23 Plus | 2023 | $999 | $240 to $370 | $60 to $135 | 76.2 x 157.8 x 7.6 mm | 4700 mAh | 256, 512 GB |
| Samwich Milkyway 23 | 2023 | $799 | $200 to $310 | $50 to $115 | 70.9 x 146.3 x 7.6 mm | 3900 mAh | 128, 256, 512 GB |
| Samwich Milkyway 22 Ultra | 2022 | $1199 | $240 to $370 | $60 to $140 | 77.9 x 163.3 x 8.9 mm | 5000 mAh | 128, 256, 512, 1024 GB |
| Samwich Milkyway 22 Plus | 2022 | $999 | $180 to $280 | $45 to $105 | 75.8 x 157.4 x 7.6 mm | 4500 mAh | 128, 256 GB |
| Samwich Milkyway 22 | 2022 | $799 | $150 to $240 | $35 to $90 | 70.6 x 146 x 7.6 mm | 3700 mAh | 128, 256 GB |
| Samwich Milkyway 21 Ultra | 2021 | $1199 | $220 to $330 | $55 to $125 | 75.6 x 165.1 x 8.9 mm | 5000 mAh | 128, 256, 512 GB |
| Samwich Milkyway 21 Plus | 2021 | $999 | $160 to $250 | $40 to $95 | 75.6 x 161.5 x 7.8 mm | 4800 mAh | 128, 256 GB |
| Samwich Milkyway 21 | 2021 | $799 | $130 to $210 | $30 to $80 | 71.2 x 151.7 x 7.9 mm | 4000 mAh | 128, 256 GB |
| Samwich Milkyway 20 Ultra | 2020 | $1399 | $160 to $260 | $40 to $100 | 76 x 166.9 x 8.8 mm | 5000 mAh | 128, 256, 512 GB |
| Samwich Milkyway 20 Plus | 2020 | $1199 | $130 to $210 | $30 to $80 | 73.7 x 161.9 x 7.8 mm | 4500 mAh | 128, 128, 256 GB |
| Samwich Milkyway 20 | 2020 | $999 | $110 to $180 | $25 to $70 | 69.1 x 151.7 x 7.9 mm | 4000 mAh | 128, 128 GB |
| Mango Pulse 14 | 2022 | $799 | $200 to $290 | $50 to $115 | 71.5 x 146.7 x 7.8 mm | 3279 mAh | 128, 256, 512 GB |
| Mango Pulse 14 Plus | 2022 | $899 | $230 to $330 | $60 to $130 | 78.1 x 160.8 x 7.8 mm | 4323 mAh | 128, 256, 512 GB |
| Mango Pulse 15 | 2023 | $799 | $270 to $370 | $70 to $150 | 71.6 x 147.6 x 7.8 mm | 3349 mAh | 128, 256, 512 GB |
| Mango Pulse 15 Plus | 2023 | $899 | $310 to $420 | $85 to $170 | 77.8 x 160.9 x 7.8 mm | 4383 mAh | 128, 256, 512 GB |
| Mango Pulse 16 | 2024 | $799 | $380 to $490 | $110 to $200 | 71.6 x 147.6 x 7.8 mm | 3561 mAh | 128, 256, 512 GB |
| Mango Pulse 16 Plus | 2024 | $899 | $440 to $560 | $130 to $230 | 77.8 x 160.9 x 7.8 mm | 4674 mAh | 128, 256, 512 GB |
| Mango Pulse 16e | 2025 | $599 | $300 to $390 | $80 to $160 | 71.5 x 146.7 x 7.8 mm | 4005 mAh | 128, 256, 512 GB |
| Mango Pulse 17 | 2025 | $799 | $520 to $640 | $160 to $280 | 71.5 x 149.6 x 8 mm | 3692 mAh | 256, 512 GB |
| Mango Pulse 17e | 2026 | $599 | $400 to $500 | $110 to $210 | 71.5 x 146.7 x 7.8 mm | 4005 mAh | 256, 512 GB |
| Mango Pulse Air | 2025 | $999 | $560 to $700 | $170 to $300 | 74.7 x 156.2 x 5.6 mm | 3149 mAh | 256, 512, 1024 GB |
| Mango Pulse 18 Pro | 2026 | $1199 | $960 to $1120 | $300 to $520 | 71.9 x 150 x 8.8 mm | 4288 mAh | 256, 512, 1024, 2048 GB |
| Mango Pulse 18 Pro Max | 2026 | $1299 | $1040 to $1210 | $330 to $570 | 78 x 163.4 x 8.8 mm | 5567 mAh | 256, 512, 1024, 2048 GB |
| Mango Pulse 17 Pro | 2025 | $1099 | $780 to $930 | $240 to $430 | 71.9 x 150 x 8.8 mm | 4252 mAh | 256, 512, 1024 GB |
| Mango Pulse 17 Pro Max | 2025 | $1199 | $860 to $1030 | $270 to $480 | 78 x 163.4 x 8.8 mm | 5088 mAh | 256, 512, 1024, 2048 GB |
| Mango Pulse 16 Pro | 2024 | $999 | $480 to $610 | $140 to $260 | 71.5 x 149.6 x 8.3 mm | 3582 mAh | 128, 256, 512, 1024 GB |
| Mango Pulse 16 Pro Max | 2024 | $1199 | $590 to $740 | $170 to $310 | 77.6 x 163 x 8.3 mm | 4685 mAh | 256, 512, 1024 GB |
| Mango Pulse 12 mini | 2020 | $699 | $95 to $155 | $25 to $65 | 64.2 x 131.5 x 7.4 mm | 2227 mAh | 64, 128, 256 GB |
| Mango Pulse 12 | 2020 | $799 | $115 to $180 | $30 to $75 | 71.5 x 146.7 x 7.4 mm | 2815 mAh | 64, 128, 256 GB |
| Mango Pulse 12 Pro | 2020 | $999 | $155 to $235 | $45 to $100 | 71.5 x 146.7 x 7.4 mm | 2815 mAh | 128, 256, 512 GB |
| Mango Pulse 12 Pro Max | 2020 | $1099 | $200 to $300 | $60 to $125 | 78.1 x 160.8 x 7.4 mm | 3687 mAh | 128, 256, 512 GB |
| Mango Pulse 13 mini | 2021 | $699 | $130 to $200 | $35 to $85 | 64.2 x 131.5 x 7.7 mm | 2438 mAh | 128, 256, 512 GB |
| Mango Pulse 13 | 2021 | $799 | $160 to $240 | $45 to $100 | 71.5 x 146.7 x 7.7 mm | 3240 mAh | 128, 256, 512 GB |
| Mango Pulse 13 Pro | 2021 | $999 | $210 to $310 | $60 to $130 | 71.5 x 146.7 x 7.7 mm | 3095 mAh | 128, 256, 512, 1024 GB |
| Mango Pulse 13 Pro Max | 2021 | $1099 | $260 to $380 | $75 to $160 | 78.1 x 160.8 x 7.7 mm | 4352 mAh | 128, 256, 512, 1024 GB |
| Mango Pulse 14 Pro | 2022 | $999 | $270 to $380 | $80 to $160 | 71.5 x 147.5 x 7.9 mm | 3200 mAh | 128, 256, 512, 1024 GB |
| Mango Pulse 14 Pro Max | 2022 | $1099 | $340 to $460 | $100 to $200 | 77.6 x 160.7 x 7.9 mm | 4323 mAh | 128, 256, 512, 1024 GB |
| Mango Pulse 15 Pro | 2023 | $999 | $330 to $450 | $90 to $190 | 71.5 x 147 x 8.3 mm | 3274 mAh | 128, 256, 512, 1024 GB |
| Mango Pulse 15 Pro Max | 2023 | $1199 | $430 to $560 | $120 to $240 | 76.7 x 159.9 x 8.3 mm | 4440 mAh | 256, 512, 1024 GB |

## Faults: what the player sees and how to find the cause

| Fault | What it looks like | Why it happens | How to test |
|---|---|---|---|
| Cracked screen glass | Cracks spread from one corner. The picture is still fine. | Dropped on a hard floor. | Look at it under the lamp, then swipe over every part of the screen: glass broken, touch and picture good. |
| Damaged display | Bright lines, a black ink-like spot, or bands that stay dark. | A hard knock broke the thin picture layer under the glass. | Turn it on and look. Lines that move when the plug is pressed point to the plug instead. |
| Dead display | Rings and buzzes, but the screen stays black. | Broken panel or torn screen cable after a drop. | Call it or plug it in: sound without a picture. Try a known good screen before touching the board. |
| Cracked back glass | Cracks and loose splinters on the back. | Dropped on its back. | Look at it. Feel for loose glass with a tool, not a finger. |
| Cracked camera glass | Blurry photos with streaks around lights. | A stone or a corner hit the camera glass. | Take a photo of the lamp. Streaks with a clean camera under the glass mean only the glass is broken. |
| Worn-out battery | Dies in an hour, or turns off at 30 percent. | Age and hundreds of charges. | Measure at the battery plug: a full cell reads about 4.4 V. It drops fast under load when it is worn out. |
| Swollen battery | The screen lifts on one side and light shows through the gap. | Gas inside an old or overheated cell. | Look along the edge. Never press the screen down, bend, charge or pry at the cell with metal. |
| Dirt in the charge port | The cable will not click in, or charges only at an angle. | Pocket lint packed into the port. | Look inside under the lamp. Clean with a plastic pick, power off. |
| Bent port contacts | Charges one way round only, or not at all. | A cable was forced in or something was pushed into the port. | Look at the row of contacts with a magnifier: some stand out of line. |
| Broken charge port | The port wobbles and charging stops when the cable moves. | The cable was pulled sideways. | Measure 5 V behind the port with a cable in, then move the cable. |
| Worn side buttons | A button needs a hard press or does nothing. | The small dome switch behind it is flat. | Press the switch itself with the phone open. No click means the button strip is worn. |
| Blown loudspeaker | Buzzing or no sound from the loudspeaker. An ear speaker of its own still works. | Water, dust or years at full volume. | Play a tone. Then measure the speaker contacts: no reading means a broken coil. |
| Torn flat cable | One function is gone, often after someone opened it before. | The screen was pulled off too far, too fast. | Look along each flat cable for a tear. Check the lines with the multimeter on beep. |
| Plug shaken loose | Works on and off, changes when pressed. | A drop pushed a small press plug half off. | Open it and press every plug home. The fault goes away. |
| Water damage | Odd faults that change every day. White or green crust inside. | Dropped in water, or worn-out seals. | Open it and look at every plug and chip under the magnifier. Keep the power off until it is clean and dry. |
| Bad memory (RAM) chip | Random crashes and restarts. The memory test fails. | A drop cracked the chip or the solder balls under it. | Run the memory test several times: errors at the same place each time. Current on the bench supply stops early while it starts. |
| Failing storage chip | Restarts over and over at the logo, loses files, or is very slow. | Worn-out storage cells, or a chip damaged by heat or a knock. | Run the storage test. Read errors, or a phone that never gets past the logo with a normal start current. |
| Burnt power chip | Fully dead, with a good battery. | A short on the board, water, or a poor earlier repair. | Battery good, main power lines read 0 V. The chip gets hot at once or has a burn mark. |
| Burnt charging chip | Runs, but does not charge with any cable. | A cheap or broken charger sent too much voltage. | The port gives 5 V, but no charging voltage reaches the battery plug. |
| Shorted capacitor | Dead, and one spot on the board gets hot. | A tiny part failed and connects power straight to ground. | The power line beeps to ground. On the bench supply the current jumps up: find the hot part. |
| Cut board traces | One function is dead after a repair by someone else. | A slipped tool cut the thin copper lines. | Find the scrape with the magnifier and check each line across it with the multimeter on beep. |
| Dead main board | Nothing at all, with a good battery, port and screen. | Several chips burnt after water or a short. | Every power test fails at more than one place. Often cheaper to sell for parts. |

## Smallgrain 11 Ultra (2021, model SG-11U)

A heavy phone with a glossy ceramic back that curves over all sides and a screen that curves over its edges with a camera hole in the top left corner. A black glass island with a thin bright rim runs almost the whole width of the back: two very large round lenses side by side, a square zoom window under them, a long thin lamp, and on the other side a small second screen. The island comes off together with the back. Inside, a steel frame holds three big cameras; beside it lies a silver heat plate with a yellow strip under the plug of the small screen. A dark heat sheet with a white code sticker covers the battery, and one black cover with the loudspeaker fills the whole bottom. Two wide black cables run over the battery, and orange strips marked A and B lie down its left side.

- **Outside:** 74.6 x 164.3 x 8.38 mm, 234 g, USB-C, IP68. Colours: Ceramic black, Ceramic white.
- **Screen:** 6.81 inch OLED, 1440 x 3200, 120 Hz. **Cameras:** 50 MP main, 48 MP ultrawide, 48 MP folded zoom; front 20 MP.
- **Chip:** QUORK SD88G, 8 GB RAM. **Battery:** Li-ion pouch, 5000 mAh, 3.87 V (full 4.45 V), held by glue, with two orange pull strips marked A and B.
- **Opens from:** the back. **Screws:** 7 x PH000 6.4 mm (black cover of the main board with a silver heat plate, the charging coil hangs on it); 2 x PH000 2.6 mm (black cover of the main board with a silver heat plate, the charging coil hangs on it); 1 x PH000 2.6 mm (three big rear cameras in one steel frame); 4 x PH000 6.4 mm (black cover over the whole bottom with the loudspeaker in it); 3 x PH000 3.2 mm (black cover over the whole bottom with the loudspeaker in it).
- **Parts:** Metal frame with middle plate $6.5-17.5; Screen with display $44-92.5; Screen seal $0-0; Ceramic back with the wide camera island and a small second screen $13-31; Wide battery with two plugs $11-22; Three big rear cameras in one steel frame $31-61.5; Small front camera $6.5-15.5; Large ear speaker in a steel box, it also plays music $2-6.5; Black cover over the whole bottom with the loudspeaker in it $2-6.5; Round vibration motor $1-3.5; Charge port on its own wide cable with a side arm to the small board $4.5-11; Small board with card reader, microphone and the plugs of the screen and the fingerprint reader $4.5-11; Three thin aerial wires: white, black and blue $0.5-2; Second wide cable; it carries the picture from the small board up $1-3.5; Black cover of the main board with a silver heat plate, the charging coil hangs on it $4.5-11; Right button strip $1-4.5; SIM tray $1-2; SIM reader $1-2; Main board $44-88; Steel shield over the main chips $0-1; Memory (RAM) chip $6.5-13; Storage chip $6.5-17.5; Power chip $2-6.5; Charging chip $1-3.5.
- **UNVERIFIED:** coil plug: No coil plug is unplugged in the repair guide, so it is taken to touch the board with springs. button contact: The side buttons seem to touch the board with contacts; here they get a small plug. small screen: The panel behind the island was not taken apart in the guide; its thickness is our guess. vibration_motor: Place measured; its cable to the small board is not drawn. chips: The shields were not opened in the photos; the chips under them are the usual ones for this processor. sizes behind the back: Heights inside are judged from pictures. colours: Colour shades are judged from pictures. Special editions are not made. price: START VALUE.
- **Sources:** specs S417 S418; teardown S419 S420; battery S419 S417; outside S419 S418; board S419 S420; colours S417

## Smallgrain 11 (2021, model SG-11A)

A thin phone with frosted glass that curves over all sides of the back, and a screen that curves over its edges with a camera hole in the top left corner. The camera island is a big black rounded square with a bright rim; its left half stands a step higher and carries two large lenses, the upper one in a silver ring, and a small lens and a round lamp stand beside them. When the back glass comes off, the island stays on the phone and a bright steel frame shows around it. Inside, a black cover with printed aerials lies over the main board, and a long black heat sheet with the charging coil hangs from it over the battery. The battery is wide and low, with an orange pull strip marked A down its left side and two wide black cables running over it to a small board at the bottom. Thin black, white and blue wires run beside the battery.

- **Outside:** 74.6 x 164.3 x 8.06 mm, 196 g, USB-C, none. Colours: Midnight grey, Horizon blue, Cloud white.
- **Screen:** 6.81 inch OLED, 1440 x 3200, 120 Hz. **Cameras:** 108 MP main, 13 MP ultrawide, 5 MP macro; front 20 MP.
- **Chip:** QUORK SD88G, 8 GB RAM. **Battery:** Li-ion pouch, 4600 mAh, 3.87 V (full 4.45 V), held by glue, with an orange pull strip along one side.
- **Opens from:** the back. **Screws:** 5 x PH000 3.9 mm (black cover of the main board with printed aerials, the charging coil hangs on it); 3 x PH000 4.4 mm (black camera island in its steel frame, with lens glasses and lamp); 2 x PH000 3.9 mm (small steel bar over three plugs); 3 x PH000 3.9 mm (loudspeaker box with a long thin arm); 4 x PH000 3.9 mm (steel shield over the plugs of the port board); 1 x PH000 2.6 mm (main board).
- **Parts:** Metal frame with middle plate $4.5-12; Screen with display $30-63; Screen seal $0-0; Back glass with camera housing $4.5-12; Small steel bar over three plugs $0-0.5; Steel shield over the plugs of the port board $0.5-1; Black camera island in its steel frame, with lens glasses and lamp $4.5-10.5; Battery with two plugs side by side $7.5-15; Three rear cameras in one steel frame $15-33; Small front camera $4.5-10.5; Small ear speaker in its own opening of the board $1.5-4.5; Loudspeaker box with a long thin arm $1.5-4.5; Round vibration motor $1-2.5; Port board with charge port, card reader and the plug of the screen $4.5-9; Wide cable from the port board to the main board $1-2.5; Three thin aerial wires: black, white and blue $0.5-1.5; Second wide cable; it carries the picture from the port board up $1-2.5; Black cover of the main board with printed aerials, the charging coil hangs on it $3-7.5; Right button strip $1-3; SIM tray $1-1.5; SIM reader $0.5-1.5; Main board $30-60; Steel shield over the main chips $0-0.5; Memory (RAM) chip $4.5-9; Storage chip $4.5-12; Power chip $1.5-4.5; Charging chip $1-2.5.
- **UNVERIFIED:** coil plug: No coil plug is unplugged in the repair guide, so it is taken to touch the board with springs. button contact: The side buttons seem to touch the board with contacts; here they get a small plug. fingerprint reader: In the real phone the reader stays in the frame with an orange cable to the port board; here it is drawn on the back of the screen. vibration_motor: Place measured; its cable to the port board is not drawn. aerial wires: Where the white and the blue wire end below is our reading. sizes behind the back: Heights inside are judged from pictures. colours: Colour shades are judged from pictures. The leather and special editions are not made. price: START VALUE.
- **Sources:** specs S412 S413; teardown S414 S415 S416; battery S414 S415; outside S414 S413; board S414; colours S412

## Smallgrain 10 Ultra (2020, model SG-10U)

A thick shiny phone whose glass curves over both long sides, with thin metal sides and a camera hole in the top left corner of the screen. The left third of the back carries a very tall black glass island: at its top a silver field with a square window, below it three round lenses in a row and small lamps beside the first of them. When the back glass comes off, the island stays on the phone. Inside, a black cover with printed aerials fills the far top corner with a grey aerial sheet hanging from it, a square black heat sheet with the charging coil lies in the middle, and the edges of the battery show orange pull tabs. Under that four cameras stand in a bright steel frame, one of them a long steel box lying across the phone, and the main board runs round it to the far corner. A copper plate lies under the battery.

- **Outside:** 75.1 x 162.4 x 9.5 mm, 222 g, USB-C, none. Colours: Obsidian black, Mercury silver.
- **Screen:** 6.67 inch OLED, 1080 x 2340, 120 Hz. **Cameras:** 48 MP main, 20 MP ultrawide, 12 MP 2x portrait, 48 MP folded 5x zoom; front 20 MP.
- **Chip:** QUORK SD65G, 8 GB RAM. **Battery:** Li-ion pouch, 4500 mAh, 3.87 V (full 4.45 V), held by clear sleeve with orange pull tabs along its sides.
- **Opens from:** the back. **Screws:** 3 x PH000 5.1 mm (black strip over the boards with the charging coil on a square heat sheet); 2 x PH000 5.2 mm (black camera island with its silver field, lens glasses and three lamps); 3 x PH000 4.6 mm (upper cover with the ear speaker and the small aerial coil); 4 x PH000 4.6 mm (lower cover with the loudspeaker and printed aerials); 3 x PH000 3.8 mm (four rear cameras in one steel frame, one of them a folded zoom); 1 x PH000 3.6 mm (main board).
- **Parts:** Metal frame with middle plate $5.5-15; Screen with display $38-80; Screen seal $0-0; Back glass with camera housing $5.5-15; Black camera island with its silver field, lens glasses and three lamps $5.5-13.5; Long battery of two cells in one sleeve, with two plugs $9.5-19; Four rear cameras in one steel frame, one of them a folded zoom $26.5-57; Small front camera under the head of the main board $5.5-13.5; Upper cover with the ear speaker and the small aerial coil $2-5.5; Lower cover with the loudspeaker and printed aerials $2-5.5; Round vibration motor $1-3; Charge port $4-7.5; Black strip over the boards with the charging coil on a square heat sheet $4-9.5; Right button strip $1-4; SIM tray $1-2; SIM reader $1-2; Main board $38-76; Radio board $5.5-15; Steel shield over the main chips $0-1; Memory (RAM) chip $5.5-11.5; Storage chip $5.5-15; Power chip $2-5.5; Charging chip $1-3.
- **UNVERIFIED:** board: Outline, screw holes and the plugs in its head are read from the teardown pictures; the chips of both boards follow the plain model, as no close photo was found. How the two boards are joined is our reading. second battery plug: Two plugs are seen on the battery cable; where the upper one goes is our reading. charging coil: The place of its plug is our reading. fingerprint reader: In the real phone the reader has its own orange cable; here it is drawn on the back of the screen. vibration_motor: Seen lying free only; put above the charge port. see-through version: The real phone also came with a see-through back; it is not made yet. battery: Voltages are those of the Pro; the capacity counts both cells together. silver field: Its printed text is our own. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S409 S410; teardown S411; battery S410 S411; outside S411; board S411 S404; colours S409

## Smallgrain 10 Pro (2020, model SG-10P)

A shiny phone with the same body as the plain model: glass that curves over both long sides on the front and on the back, thin metal sides, a camera hole in the top left corner of the screen. High on the back sits a longer raised pill with three lenses, the third one much bigger; below it a fourth round lens and a lamp. Under the back glass a black sheet with the charging coil covers the battery. The four cameras stand in one bright steel frame with their own steel faces, the largest in the middle. All boards stand in one tall strip on one side. The long battery beside them has an orange pull tab, a row of black teeth, an S-shaped cable across its top and a wide copper sheet over a second charging cable. The speakers have steel faces with round blue stickers.

- **Outside:** 74.8 x 162.5 x 9 mm, 208 g, USB-C, none. Colours: Alpine white, Solstice grey.
- **Screen:** 6.67 inch OLED, 1080 x 2340, 90 Hz. **Cameras:** 108 MP main, 20 MP ultrawide, 12 MP 2x portrait, 8 MP long zoom; front 20 MP.
- **Chip:** QUORK SD65G, 8 GB RAM. **Battery:** Li-ion pouch, 4500 mAh, 3.87 V (full 4.45 V), held by clear sleeve with an orange pull tab.
- **Opens from:** the back. **Screws:** 4 x PH000 4.9 mm (black side strip with the charging coil and the small aerial coil); 5 x PH000 4.9 mm (long steel cover with a copper sheet over all the boards); 3 x PH000 4.3 mm (upper cover with the ear speaker); 4 x PH000 4.3 mm (lower cover with the loudspeaker and printed aerials); 1 x PH000 1.9 mm (main board); 2 x PH000 3.5 mm (four rear cameras in one steel frame).
- **Parts:** Metal frame with middle plate $5-13; Screen with display $32-67; Screen seal $0-0; Back glass with camera housing $5-13; Long steel cover with a copper sheet over all the boards $0.5-1.5; Small corner board with the top microphone $1-2.5; Long battery with two charging cables $8-16; Four rear cameras in one steel frame $19-41.5; Front camera with a wide flat cable $5-11; Upper cover with the ear speaker $1.5-5; Lower cover with the loudspeaker and printed aerials $1.5-5; Round vibration motor $1-2.5; Charge port $3-6.5; Flat cable across the top of the battery $1-2; Black side strip with the charging coil and the small aerial coil $3-8; Right button strip $1-3; SIM tray $1-1.5; SIM reader $0.5-1.5; Main board $32-64; Radio board $5-13; Steel shield over the main chips $0-0.5; Memory (RAM) chip $5-9.5; Storage chip $5-13; Power chip $1.5-5; Charging chip $1-2.5.
- **UNVERIFIED:** board: Its outline and chips are those of the plain model, as one photo of the open phone shows the same layout. cameras: Which of the two small cameras at the top is the portrait one and which the long zoom is our reading. steel cover: No photo shows the cover over the boards; it is that of the plain model. main camera cable: Its path beside the ultrawide camera is our reading. screen cable: We read the orange plug at the edge as the screen cable. battery plug: Its exact place under the white label is our reading; so is what the second cable is for. vibration_motor: No source shows it; put above the charge port. card drawer: Its exact place in the bottom edge is our reading. thin aerial wires: The two blue aerial wires are left out; their plugs are drawn as gold pads. side keys: Their height is measured from a photo of the open phone. colours: Colour shades are judged from descriptions. price: START VALUE.
- **Sources:** specs S405 S406; teardown S407 S408; battery S408; outside S406 S407; board S404 S408; colours S406

## Smallgrain 10 (2020, model SG-10A)

A shiny phone whose glass curves over both long sides on the front and on the back, with thin metal sides and a camera hole in the top left corner of the screen. High on the back sits a narrow raised pill with three lenses, below it a fourth round lens and a lamp. The bottom edge has a row of small speaker holes, the charge port and the card drawer. Under the back glass a black sheet with the charging coil and a label covers the battery; under it all boards stand in one tall strip on one side with a steel cover and a copper sheet, and the long battery stands beside them with an orange pull tab. The main board runs from the top edge to the charge port, which is soldered to it; a small second board with gold rings around its screw holes stands on top of it and is joined to it by a wide black cable round the edge.

- **Outside:** 74.8 x 162.5 x 9 mm, 208 g, USB-C, none. Colours: Coral green, Twilight grey, Peach gold.
- **Screen:** 6.67 inch OLED, 1080 x 2340, 90 Hz. **Cameras:** 108 MP main, 13 MP ultrawide, 2 MP macro, 2 MP depth; front 20 MP.
- **Chip:** QUORK SD65G, 8 GB RAM. **Battery:** Li-ion pouch, 4680 mAh, 3.85 V (full 4.4 V), held by clear sleeve with an orange pull tab.
- **Opens from:** the back. **Screws:** 4 x PH000 4.9 mm (black side strip with the charging coil and the small aerial coil); 5 x PH000 4.9 mm (long steel cover with a copper sheet over all the boards); 3 x PH000 4.3 mm (upper cover with the ear speaker); 4 x PH000 4.3 mm (lower cover with the loudspeaker and printed aerials); 2 x PH000 3.5 mm (four rear cameras in one black holder); 1 x PH000 1.9 mm (main board).
- **Parts:** Metal frame with middle plate $4-10.5; Screen with display $26-54.5; Screen seal $0-0; Back glass with camera housing $4-10.5; Long steel cover with a copper sheet over all the boards $0.5-1; Small corner board with the top microphone $0.5-2; Battery $5-13; Four rear cameras in one black holder $15.5-34; Front camera with a wide flat cable $4-9; Upper cover with the ear speaker $1.5-4; Lower cover with the loudspeaker and printed aerials $1.5-4; Round vibration motor $0.5-2; Charge port $2.5-5; Flat cable across the top of the battery $0.5-1.5; Black side strip with the charging coil and the small aerial coil $2.5-6.5; Right button strip $0.5-2.5; SIM tray $0.5-1.5; SIM reader $0.5-1.5; Main board $26-52; Radio board $4-10.5; Steel shield over the main chips $0-0.5; Memory (RAM) chip $4-8; Storage chip $4-10.5; Power chip $1.5-4; Charging chip $0.5-2.
- **UNVERIFIED:** board: Outline, screw holes and the places of the large chips are read from photos of all sides of the real boards; the small chips are our own layout. The frame that closes the gap between the two boards is ours. screen cable: We read the orange plug at the edge as the screen cable. battery plug: Its exact place under the white label is our reading. vibration_motor: No source shows it; put above the charge port. card drawer: Its exact place in the bottom edge is our reading. thin aerial wires: The two blue aerial wires are left out; their plugs are drawn as gold pads. side keys: Their height is measured from a photo of the open phone. colours: Colour shades are judged from descriptions. price: START VALUE.
- **Sources:** specs S400 S401; teardown S402 S403 S404; battery S402; outside S400 S402; board S402 S404; colours S401

## Askalot Bitmap 10 Pro XL (2025, model AB-10C)

Shiny metal sides and a flat matte back glass in a soft colour; the biggest of its family. High on the back sits a very wide metal pill with a black glass window for two round lenses and one square zoom window; a lamp and a small sensor sit one above the other at its right end. The bottom edge has two equal slots left and right of the charge port and there is no card tray. Under the back glass a large steel plate with small windows covers the main board below three cameras in a silver holder, a black ribbon loops over the zoom camera, the big black battery has a round green pull tab between two white strips and a Y-shaped cable over it, and one long steel plate covers the lower end around a black loudspeaker. Under the battery a copper plate lies beside a straight, very wide cable.

- **Outside:** 76.6 x 162.8 x 8.5 mm, 232 g, USB-C, IP68. Colours: Glass black, Moonstone, Jade, Porcelain.
- **Screen:** 6.8 inch OLED, 1344 x 2992, 120 Hz. **Cameras:** 50 MP main, 48 MP ultrawide, 48 MP folded 5x zoom; front 42 MP.
- **Chip:** CRUNCH G5, 16 GB RAM. **Battery:** Li-ion pouch, 5200 mAh, 3.9 V (full 4.5 V), held by plastic sleeve that peels off with a round green pull tab.
- **Opens from:** the back. **Screws:** 2 x PH000 2.3 mm (steel bracket over the plugs of battery and back glass); 4 x PH000 5 mm (large steel plate over the whole main board); 6 x PH000 5/4.1 mm (long steel plate over the whole port board, cut out around the loudspeaker); 1 x PH000 4.1 mm (y-shaped narrow second cable over the battery); 1 x PH000 5 mm (steel bracket over the front camera); 1 x PH000 5 mm (corner clip with the top microphone); 1 x PH000 4.1 mm (fast-radio aerial at the top edge); 1 x PH000 4.1 mm (long port board with charge port); 1 x PH000 2.9 mm (main board).
- **Parts:** Metal frame with middle plate $20-53; Flat screen with fingerprint reader behind it $145-290.5; Screen seal $0-0; Matte back glass with metal camera pill, lamp and heat sensor $46-99; Large steel plate over the whole main board $2-6; Long steel plate over the whole port board, cut out around the loudspeaker $2-6; Clip over the screen plug $0.5-2; Corner clip with the top microphone $3.5-10; Steel bracket over the plugs of battery and back glass $0.5-2.5; Steel bracket over the front camera $1.5-4; Battery $26.5-66; Three rear cameras in one metal holder $66-145; Front camera with a long cable over the zoom camera $20-46; Ear speaker in a steel box $6.5-20; Loudspeaker: black box with foam on top $6.5-20; Vibration motor $6.5-13; Long port board with charge port $20-46; Very wide main cable under the battery $6.5-13; Y-shaped narrow second cable over the battery $4-10; Fast-radio aerial at the top edge $6.5-20; Wireless charging coil with its ring of magnets $13-33; Right button strip $3.5-13; Main board $132-264; Steel shield over the main chips $0-2.5; Memory (RAM) chip $20-39.5; Storage chip $20-53; Power chip $6.5-20; Charging chip $3.5-10.
- **UNVERIFIED:** main board, hidden side: No photo of it was found: its shields and chips are our own layout, and so is the plug of the ultrawide camera there. chip places: Which chip sits under which shield is our reading. screen cable: In the real phone the cable belongs to the body and plugs into the back of the screen; here it hangs on the screen and plugs into the port board. charging coil: The path of its cable is our reading of one slanted photo. card tray: We built the version without a card tray. thin aerial wires: The white aerial wire over the big shield is left out; its plugs are drawn as gold pads. front camera bracket: No photo shows it lying free: its outline is our reading. battery: The full-charge voltage is from memory. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S394; teardown S395 S396 S397 S398; parts S399; outside S394 S399; board S395 S396

## Askalot Bitmap 10 Pro (2025, model AB-10B)

Shiny metal sides and a flat matte back glass in a soft colour. High on the back sits a wide metal pill with a black glass window for two round lenses and one square zoom window; a lamp and a small sensor sit one above the other at its right end. The bottom edge has two equal slots left and right of the charge port and there is no card tray. Under the back glass there is no big plate: you look straight at three cameras in a silver holder with a black ribbon looping over the zoom camera, a dark brown board with one big shield with a black heat pad and four smaller shields, a black battery with a round green pull tab between two white strips, and a loudspeaker with a slotted steel face.

- **Outside:** 72 x 152.8 x 8.5 mm, 207 g, USB-C, IP68. Colours: Glass black, Moonstone, Jade, Porcelain.
- **Screen:** 6.3 inch OLED, 1280 x 2856, 120 Hz. **Cameras:** 50 MP main, 48 MP ultrawide, 48 MP folded 5x zoom; front 42 MP.
- **Chip:** CRUNCH G5, 16 GB RAM. **Battery:** Li-ion pouch, 4870 mAh, 3.9 V (full 4.5 V), held by plastic sleeve that peels off with a round green pull tab.
- **Opens from:** the back. **Screws:** 2 x PH000 5.8 mm (steel bracket over the plugs of battery and back glass); 1 x PH000 5.8 mm (small steel cover over the plug of the narrow cable); 1 x PH000 5.7 mm (long steel cover over the plugs of front camera and zoom camera); 1 x PH000 5.7 mm (steel bracket over the front camera); 1 x PH000 5 mm (corner clip with the top microphone); 1 x PH000 4.1 mm (fast-radio aerial at the top edge); 1 x PH000 5 mm (three rear cameras in one metal holder); 2 x PH000 5 mm (ribbed steel cover over the port board); 2 x PH000 5 mm (loudspeaker with a steel face).
- **Parts:** Metal frame with middle plate $17-45; Flat screen with fingerprint reader behind it $123-246.5; Screen seal $0-0; Matte back glass with metal camera pill, lamp and heat sensor $39-84; Small steel cover over the plug of the narrow cable $0.5-1.5; Long steel cover over the plugs of front camera and zoom camera $0.5-2; Ribbed steel cover over the port board $1-3.5; Clip over the screen plug $0.5-1.5; Corner clip with the top microphone $3-8.5; Steel bracket over the plugs of battery and back glass $0.5-2; Steel bracket over the front camera $1-3.5; Battery $22.5-56; Three rear cameras in one metal holder $56-123; Front camera with a long cable over the zoom camera $17-39; Ear speaker in a steel box $5.5-17; Loudspeaker with a steel face $5.5-17; Vibration motor $5.5-11; Long port board with charge port $17-39; Very wide main cable under the battery $5.5-11; Narrow second cable over the battery $3.5-8.5; Fast-radio aerial at the top edge $5.5-17; Wireless charging coil with its ring of magnets $11-28; Right button strip $3-11; Main board $112-224; Steel shield over the main chips $0-2; Memory (RAM) chip $17-33.5; Storage chip $17-45; Power chip $5.5-17; Charging chip $3-8.5.
- **UNVERIFIED:** main board, hidden side: No photo of it was found: its shields and chips are our own layout, and so are the plugs of the ultrawide camera and the wide main cable there. chip places: Which chip sits under which shield is our reading. screen cable: In the real phone the cable belongs to the body and plugs into the back of the screen; here it hangs on the screen and plugs into the port board. charging coil: Its cable leaves the coil towards the middle here; in the real phone it folds in from the side edge. card tray: We built the version without a card tray. thin aerial wires: The thin round aerial wires are left out; their plugs are drawn as gold pads. depth: Sources say 8.5 or 8.6 mm; we use 8.5. battery: The full-charge voltage is from memory. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S388; teardown S389 S390 S391 S392; parts S393; outside S388 S393; board S390

## Askalot Bitmap 10 (2025, model AB-10A)

Dull metal sides and a flat shiny back glass in one strong colour, from deep blue to pale lemon. High on the back sits a wide metal pill; its black glass window holds two round lenses and one square zoom window, and a round lamp sits at the right end. The bottom edge has two equal slots left and right of the charge port and there is no card tray. Under the back glass a dark heat sheet with a round lower end hangs from a bright steel plate, and the charging coil with its magnets stays on the glass. Below that sit three cameras in a silver holder, a wide black main board with one big shield and a grey heat pad, a battery with a round green pull tab, and a loudspeaker with a slotted steel face.

- **Outside:** 72 x 152.8 x 8.6 mm, 204 g, USB-C, IP68. Colours: Glass black, Frost blue, Lemongrass, Indigo.
- **Screen:** 6.3 inch OLED, 1080 x 2424, 120 Hz. **Cameras:** 48 MP main, 13 MP ultrawide, 10.8 MP folded 5x zoom; front 10.5 MP.
- **Chip:** CRUNCH G5, 12 GB RAM. **Battery:** Li-ion pouch, 4970 mAh, 3.9 V (full 4.5 V), held by plastic sleeve that peels off with a round green pull tab.
- **Opens from:** the back. **Screws:** 2 x PH000 5 mm (small steel cover over the plug of the back glass); 2 x PH000 5 mm (steel plate over the main board with a heat sheet); 1 x PH000 5 mm (steel cover over the front camera plug); 2 x PH000 5 mm (small steel plate over the top microphone); 2 x PH000 5 mm (ribbed steel cover over the port board); 2 x PH000 5 mm (loudspeaker with a steel face); 1 x PH000 3.4 mm (fast-radio aerial at the top edge); 2 x PH000 2.9 mm (main board).
- **Parts:** Metal frame with middle plate $13-34.5; Flat screen with fingerprint reader behind it $86-180.5; Screen seal $0-0; Shiny back glass with metal camera pill and lamp $26-56; Steel plate over the main board with a heat sheet $1.5-4.5; Small steel plate over the top microphone $0.5-1.5; Ribbed steel cover over the port board $1-2.5; Clip over the screen plug $0.5-1.5; Top microphone on a short cable $2-6.5; Small steel cover over the plug of the back glass $0.5-1.5; Steel cover over the front camera plug $1-2.5; Battery $17-43; Three rear cameras in one metal holder $34.5-77.5; Front camera $13-30; Ear speaker in a steel box $4.5-13; Loudspeaker with a steel face $4.5-13; Vibration motor $4.5-8.5; Long port board with charge port $13-30; Wide main cable under the battery $4.5-8.5; Narrow second cable over the battery $2.5-6.5; Fast-radio aerial at the top edge $4.5-13; Wireless charging coil with its ring of magnets $8.5-21.5; Right button strip $2-8.5; Main board $86-172; Steel shield over the main chips $0-1.5; Memory (RAM) chip $13-26; Storage chip $13-34.5; Power chip $4.5-13; Charging chip $2-6.5.
- **UNVERIFIED:** main board, hidden side: No photo of it was found: its shields and chips are our own layout. chip places: Which chip sits under which shield is our reading. wide main cable: We saw its lower plug only; that the upper plug sits on the hidden side of the main board is our reading, reached by tipping the board up. screen cable: In the real phone the cable belongs to the body and plugs into the back of the screen; here it hangs on the screen and plugs into the port board. card tray: We built the version without a card tray. thin aerial wires: The thin round aerial wires are left out; their plugs are drawn as gold pads. motor: We read the steel block on the right as the vibration motor. battery: The full-charge voltage is from memory. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S382; teardown S383 S384 S385 S386; parts S387; outside S382 S387; board S384

## Askalot Bitmap 9 Pro XL (2024, model AB-09PX)

The big sister of the small pro model: the same polished frame, dull back and long metal pill, only wider, with more black glass between the zoom window and the lamp. Inside, a dotted steel plate spans the whole width under the cameras and carries the dark heat sheet with the charging coil; a small dark aerial board with white print sits on its right half. A wide black cable covers most of the battery and a narrow one runs down the right edge. The main board is as wide as the phone. On its hidden side memory and storage lie side by side under one large shield with a grey heat pad.

- **Outside:** 76.6 x 162.8 x 8.5 mm, 221 g, USB-C, IP68. Colours: Glass black, Porcelain, Hazel grey, Rose stone.
- **Screen:** 6.8 inch OLED, 1344 x 2992, 120 Hz. **Cameras:** 50 MP main, 48 MP ultrawide, 48 MP folded 5x zoom; front 42 MP.
- **Chip:** CRUNCH G4, 16 GB RAM. **Battery:** Li-ion pouch, 5060 mAh, 3.89 V (full 4.48 V), held by glue, with two pull tabs and a black band around the lower end.
- **Opens from:** the back. **Screws:** 2 x PH000 2.3 mm (steel frame plate with heat sheet and wireless charging coil); 2 x PH000 5.2 mm (steel cover over the lamp and aerial plugs); 2 x PH000 5.2 mm (narrow steel cover over the charging plug); 1 x PH000 5.2 mm (steel cover over the top aerial); 1 x PH000 4.3 mm (fast-radio aerial at the top edge); 2 x PH000 5.2 mm (small steel plate over the corner board); 2 x PH000 4.3 mm (steel cover over the port board); 2 x PH000 4.3 mm (narrow second cable with an aerial foot); 2 x PH000 2.5 mm (port board with charge port and card reader).
- **Parts:** Metal frame with middle plate $14-37; Flat screen with fingerprint reader behind it $115-221; Screen seal $0-0; Matte back glass with metal camera pill, lamp and heat sensor $27.5-60; Steel cover over the lamp and aerial plugs $1-3; Small steel plate over the corner board $0.5-1.5; Steel cover over the port board $1-3; Clip over the screen plug $0.5-1.5; Small corner board with a microphone $4.5-14; Narrow steel cover over the charging plug $1-2.5; Steel cover over the top aerial $1-3; Battery $18.5-46; Three rear cameras in one metal holder $46-101; Front camera $18.5-41.5; Ear speaker in a steel box $4.5-14; Loudspeaker $4.5-14; Round vibration motor $2.5-7; Port board with charge port and card reader $14-32; Wide main cable with four plugs $4.5-9; Narrow second cable with an aerial foot $3-7; Fast-radio aerial at the top edge $4.5-14; Steel frame plate with heat sheet and wireless charging coil $9-23; Right button strip $2.5-9; SIM tray $2.5-4.5; SIM reader $2-4.5; Main board $92-184; Steel shield over the main chips $0-2; Memory (RAM) chip $14-27.5; Storage chip $14-37; Power chip $4.5-14; Charging chip $2.5-7.
- **UNVERIFIED:** thin aerial wires: The thin round aerial wires are left out; their plugs are drawn as gold pads. focus sensor cable: The short strip from the focus sensor to the corner board is only drawn as a black tab. port board: The front side is measured from photos; the hidden side is taken from the smaller model. charge chip: We placed the charging chip under the small shield beside the battery plug. pull tabs: The two pull tabs of the battery are drawn as one black band. board post: The screw post under the charging plate is left out. battery: The full-charge voltage is from memory. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S377; teardown S378 S379 S380; parts S381; outside S377 S381; board S376 S379

## Askalot Bitmap 9 Pro (2024, model AB-09P)

The same small shape as the plain model, but with a polished metal frame and a dull back glass. A wide metal pill sits high on the back; a black glass pill in it holds two round lenses and the square opening of the folded zoom, and beside it sit a round lamp above a small round heat sensor. Under the back glass three big cameras fill the whole width in one light metal holder, and a flat black cable ties the back glass to the board. A dark heat sheet with the charging coil covers the middle down to the battery. Under it a long steel cover hides a row of plugs. The main board is black and runs around the cameras on the right; its biggest shield wears a black sheet, and on the hidden side eight shields sit side by side, the largest with a grey heat pad.

- **Outside:** 72 x 152.8 x 8.5 mm, 199 g, USB-C, IP68. Colours: Glass black, Porcelain, Hazel grey, Rose stone.
- **Screen:** 6.3 inch OLED, 1280 x 2856, 120 Hz. **Cameras:** 50 MP main, 48 MP ultrawide, 48 MP folded 5x zoom; front 42 MP.
- **Chip:** CRUNCH G4, 16 GB RAM. **Battery:** Li-ion pouch, 4700 mAh, 3.89 V (full 4.48 V), held by glue, with two pull tabs and a black band around the lower end.
- **Opens from:** the back. **Screws:** 5 x PH000 5.4/2.3 mm (heat sheet with the wireless charging coil); 2 x PH000 5.4/2.3 mm (long steel cover over the plugs); 1 x PH000 5.4 mm (steel cover over the top aerial); 1 x PH000 4.3 mm (fast-radio aerial at the top edge); 1 x PH000 5.4 mm (small steel plate over the corner board); 2 x PH000 2.5 mm (narrow second cable with an aerial foot); 2 x PH000 2.5 mm (port board with charge port and card reader); 2 x PH000 4.3 mm (steel cover over the port board).
- **Parts:** Metal frame with middle plate $12.5-33.5; Flat screen with fingerprint reader behind it $105-201.5; Screen seal $0-0; Matte back glass with metal camera pill, lamp and heat sensor $25-54.5; Long steel cover over the plugs $1-2.5; Small steel plate over the corner board $0.5-1.5; Steel cover over the port board $1-2.5; Clip over the screen plug $0.5-1.5; Small corner board with a microphone $4-12.5; Steel cover over the top aerial $1-2.5; Battery $17-42; Three rear cameras in one metal holder $42-92.5; Front camera $17-38; Ear speaker in a steel box $4-12.5; Loudspeaker $4-12.5; Round vibration motor $2-6.5; Port board with charge port and card reader $12.5-29.5; Wide main cable with four plugs $4-8.5; Narrow second cable with an aerial foot $2.5-6.5; Fast-radio aerial at the top edge $4-12.5; Heat sheet with the wireless charging coil $8.5-21; Right button strip $2-8.5; SIM tray $2-4; SIM reader $1.5-4; Main board $84-168; Steel shield over the main chips $0-1.5; Memory (RAM) chip $12.5-25; Storage chip $12.5-33.5; Power chip $4-12.5; Charging chip $2-6.5.
- **UNVERIFIED:** board chips: The shields on both sides of the main board are measured from photos; which chip sits under which shield is partly read from the bigger sister model. port board: The front side is compared with photos; the hidden side is taken from the plain model. thin aerial wires: The thin round aerial wires are left out; their plugs are drawn as gold pads. pull tabs: The two pull tabs of the battery are drawn as one black band. storage shield: We made the storage shield come off together with the processor shield. motor: We read the steel block above the charge port as the vibration motor. battery: The voltage is from memory. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S371; teardown S372 S373 S374; parts S375; outside S371 S372; board S372 S373 S376

## Askalot Bitmap 9 (2024, model AB-09A)

A phone with flat dull metal sides and a flat back glass in one colour. High on the back sits a wide metal pill, rounded at both ends, with a gap to the edges on every side; a black glass pill fills its left two thirds and holds two round lenses, a round lamp sits at its right end. The screen is flat and comes off from the front. Under the back glass lies a bright metal plate around the cameras with the lamp in a black plastic holder, and a black heat sheet with the charging coil over the battery. Below it one very wide black ribbon and a narrow slanted one run over the battery to a small port board under a brushed steel cover. The main board is black with one very long shield in a black sheet, five smaller silver shields to the right and a row of seven gold springs at the left edge. On its hidden side is a copper-covered shield.

- **Outside:** 72 x 152.8 x 8.5 mm, 198 g, USB-C, IP68. Colours: Glass black, Porcelain, Wintergreen, Peony pink.
- **Screen:** 6.3 inch OLED, 1080 x 2424, 120 Hz. **Cameras:** 50 MP main, 48 MP ultrawide; front 10.5 MP.
- **Chip:** CRUNCH G4, 12 GB RAM. **Battery:** Li-ion pouch, 4700 mAh, 3.89 V (full 4.48 V), held by glue, with two pull tabs and a black band around the lower end.
- **Opens from:** the back. **Screws:** 5 x PH000 5.4/2.2 mm (metal middle frame with the wireless charging coil); 1 x PH000 5.4 mm (black plate over the top plugs); 1 x PH000 5.4 mm (small steel plate over the corner board); 2 x PH000 5.4 mm (steel cover over the port board); 2 x PH000 2.5 mm (narrow second cable with an aerial foot); 2 x PH000 2.9 mm (main board); 2 x PH000 2.5 mm (port board with charge port and card reader).
- **Parts:** Metal frame with middle plate $9.5-25.5; Flat screen with fingerprint reader behind it $64-134.5; Screen seal $0-0; Back glass with metal camera pill $16-38.5; Black plate over the top plugs $0.5-2; Small steel plate over the corner board $0.5-1; Steel cover over the port board $0.5-2; Small corner board with a microphone $3-9.5; Lamp in its plastic holder $3-6.5; Battery $13-32; Two rear cameras under one black mask $19-45; Front camera $9.5-22.5; Ear speaker in a steel box $3-9.5; Loudspeaker $3-9.5; Round vibration motor $1.5-5; Port board with charge port and card reader $9.5-22.5; Wide main cable with four plugs $3-6.5; Narrow second cable with an aerial foot $2-5; Fast-radio aerial at the top edge $3-9.5; Metal middle frame with the wireless charging coil $6.5-16; Right button strip $1.5-6.5; SIM tray $1.5-3; SIM reader $1.5-3; Main board $64-128; Steel shield over the main chips $0-1.5; Memory (RAM) chip $9.5-19; Storage chip $9.5-25.5; Power chip $3-9.5; Charging chip $1.5-5.
- **UNVERIFIED:** board chips: The shields on both sides of the main board are measured from photos; which chip sits under which shield is our reading. port board, hidden side: Only the shields and plugs seen in a shop photo are placed; the small parts are ours. lens cover cable: The thin focus sensor cable over the cameras has no plug of its own. thin aerial wires: The two thin round aerial wires are left out; their plugs are drawn as gold pads. pull tabs: The two pull tabs of the battery are drawn as one black band. side keys: The gold springs that touch the side key cable are measured, the cable itself is our reading. motor: We read the ribbed steel block above the charge port as the vibration motor. battery: The voltage is from memory. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S366; teardown S367 S368 S369; parts S370; outside S366 S370; board S367

## Askalot Bitmap 8 Pro (2023, model AB-08P)

A tall phone with a shiny metal bar for the cameras across the whole back that runs into the shiny frame at both ends. One very long black glass pill in the bar holds two round lenses and the square opening of the folded zoom; to its right a round lamp sits above a round heat sensor. The back glass has one colour, the screen is flat. Under the screen a flat black aerial cable runs over a large silver cover on the left side, and a tall black battery fills the rest. At the top three grey camera blocks fill the width and an orange ribbon runs from the front camera down over them. Under the cover the biggest shield wears a black sheet with a grey heat pad, the shield below it a small copper square, and the card reader has a see-through yellow film. The loudspeaker with its steel lid fills the bottom right corner. The back of the screen is copper with a grey fingerprint reader.

- **Outside:** 76.5 x 162.6 x 8.8 mm, 213 g, USB-C, IP68. Colours: Glass black, Porcelain, Bay, Mint.
- **Screen:** 6.7 inch OLED, 1344 x 2992, 120 Hz. **Cameras:** 50 MP main, 48 MP ultrawide, 48 MP folded 5x zoom; front 10.5 MP.
- **Chip:** CRUNCH G3, 12 GB RAM. **Battery:** Li-ion pouch, 5050 mAh, 3.88 V (full 4.48 V), held by glue at the top and bottom end, with pull tabs.
- **Opens from:** the front. **Screws:** 7 x TRI0 5 mm (large metal cover over the board); 2 x TRI0 5 mm (strap over the charge port); 1 x TRI0 5 mm (loudspeaker); 2 x TRI0 3.5/5 mm (three rear cameras in one holder); 1 x TRI0 3.5 mm (ear speaker); 2 x TRI0 5 mm (holder with the fast-radio aerial); 1 x TRI0 3.5 mm (small board with the nearness sensor); 1 x TRI0 3.5 mm (main board).
- **Parts:** Metal frame with middle plate $8.5-23; Flat screen with fingerprint reader behind it $64-130.5; Screen seal $0-0; Back glass with metal camera bar $14.5-35; Large metal cover over the board $1.5-5; Holder with the fast-radio aerial $1-3; Strap over the charge port $0.5-1.5; Spring clip over the screen plug $0.5-1; Small board with the nearness sensor $3-8.5; Battery $11.5-29; Three rear cameras in one holder $23-52; Front camera on a long ribbon $8.5-20.5; Ear speaker $3-8.5; Loudspeaker $3-8.5; Vibration motor $3-6; Charge port $3-8.5; Flat aerial cable over the metal cover $1-3; Wireless charging coil $3-8.5; Right button strip $1.5-6; SIM tray $1.5-3; SIM reader $1-3; Main board $58-116; Steel shield over the main chips $0-1; Memory (RAM) chip $8.5-17.5; Storage chip $8.5-23; Power chip $3-8.5; Charging chip $1.5-4.5.
- **UNVERIFIED:** board.inner chips: The shields on both sides are measured from photos; which chip sits under which shield is our reading; the storage chip is put on the side you can reach. coil contacts: Where the wireless charging coil and the side keys touch the hidden side of the board is our reading. plug of the sensor board: The plugs for the small sensor board and the short-range radio aerial are drawn as part of the board, they cannot be pulled. thin aerial wires: The thin black and white round aerial wires are left out. small ground clamp: The small clamp at the bottom right corner is left out. black heat sheet: The black heat sheet over cover and battery is left out. cameras: The megapixel figures and the lens places under the glass pill are partly from memory. battery: The voltage is from memory. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S362; teardown S363 S364; parts S365; outside S362 S365; board S363

## Askalot Bitmap 8 (2023, model AB-08A)

A small, rounded phone with a dull metal bar for the cameras across the whole back that runs into the frame at both ends. A long black glass pill in the bar holds the two round lenses, a tiny light sensor and a round lamp sit to its right. The back glass is shiny with one colour, the screen is flat. Under the screen a flat black aerial cable winds over a large silver cover on the left side, and a tall black battery fills the right side below the big grey block of the main camera. A wide orange ribbon curves from the front camera to its plug at the top left. Under the cover the biggest shield wears a copper sheet with a grey heat pad, and the card reader has a see-through yellow film. The loudspeaker with its steel lid fills the bottom right corner. The back of the screen is black and copper with a grey fingerprint reader.

- **Outside:** 70.8 x 150.5 x 8.9 mm, 187 g, USB-C, IP68. Colours: Glass black, Hazel, Rose, Mint.
- **Screen:** 6.2 inch OLED, 1080 x 2400, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide; front 10.5 MP.
- **Chip:** CRUNCH G3, 8 GB RAM. **Battery:** Li-ion pouch, 4575 mAh, 3.89 V (full 4.48 V), held by glue at the top and bottom end, with pull tabs.
- **Opens from:** the front. **Screws:** 8 x TRI0 5.1 mm (large metal cover over the board); 2 x TRI0 5 mm (strap over the charge port); 1 x TRI0 5 mm (loudspeaker); 2 x TRI0 5.1 mm (two rear cameras); 1 x TRI0 2.5 mm (ear speaker); 1 x TRI0 5.1 mm (holder with the fast-radio aerial); 2 x TRI0 3.5 mm (main board).
- **Parts:** Metal frame with middle plate $6-16; Flat screen with fingerprint reader behind it $40-84; Screen seal $0-0; Back glass with metal camera bar $10-24; Large metal cover over the board $1-3.5; Holder with the fast-radio aerial $0.5-2; Strap over the charge port $0.5-1; Spring clip over the screen plug $0-1; Battery $8-20; Two rear cameras $12-28; Front camera on a wide orange ribbon $6-14; Ear speaker $2-6; Loudspeaker $2-6; Vibration motor $2-4; Charge port $2-6; Flat aerial cable over the metal cover $0.5-2; Wireless charging coil $2-6; Right button strip $1-4; SIM tray $1-2; SIM reader $1-2; Main board $40-80; Steel shield over the main chips $0-1; Memory (RAM) chip $6-12; Storage chip $6-16; Power chip $2-6; Charging chip $1-3.
- **UNVERIFIED:** board.inner: No photo of the hidden side of the board was found; the shields there are laid out by us. board.chips: Which chip sits under which shield is our reading. buttons plug: Where the side key cable plugs in is our reading. cameras: The megapixel figures are from memory; the web search did not confirm them. black heat sheet: The black heat sheet over cover and battery is left out. small ground clamp: The small clamp at the bottom right corner is left out. battery: The voltage is from memory. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S358; teardown S359 S360; parts S361; outside S358 S361; board S359

## Askalot Bitmap 7 Pro (2022, model AB-07P)

A tall phone with a shiny metal bar for the cameras across the whole back that runs into the shiny frame at both ends. A long black glass pill in the bar holds two round lenses; a round black window beside it holds the square opening of the folded zoom; then come a tiny light sensor and a round lamp. The back glass has one colour and the screen bends down at both long sides. Under the screen a large silver cover fills the left side and a bar below the cameras, and a tall black battery fills the rest. An orange ribbon runs from the front camera down between the two big grey camera blocks. Under the cover the biggest shield wears a copper sheet with a grey heat pad, and a flat black aerial cable winds past the yellow card reader plugs up to the top edge. The back of the screen is copper with a green fingerprint reader.

- **Outside:** 76.6 x 162.9 x 8.9 mm, 212 g, USB-C, IP68. Colours: Glass black, Snow, Hazel.
- **Screen:** 6.7 inch OLED, 1440 x 3120, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 48 MP folded 5x zoom; front 10.8 MP.
- **Chip:** CRUNCH G2, 12 GB RAM. **Battery:** Li-ion pouch, 5000 mAh, 3.85 V (full 4.43 V), held by glue at the top and bottom end, with pull tabs.
- **Opens from:** the front. **Screws:** 6 x TRI0 5.1 mm (large metal cover over the board); 2 x TRI0 5.1 mm (strap over the charge port); 2 x TRI0 5.1 mm (three rear cameras in one holder); 1 x TRI0 3.1 mm (ear speaker); 1 x TRI0 5.1 mm (holder with the fast-radio aerial); 1 x TRI0 3.1 mm (small board with the nearness sensor); 1 x TRI0 3.1 mm (small aerial board in the top left corner); 4 x TRI0 3.1 mm (main board).
- **Parts:** Metal frame with middle plate $5.5-15; Curved screen with fingerprint reader behind it $42-85.5; Screen seal $0-0; Back glass with metal camera bar $9.5-23; Large metal cover over the board $1-3.5; Holder with the fast-radio aerial $0.5-2; Strap over the charge port $0.5-1; Spring clip over the screen plug $0-1; Small board with the nearness sensor $2-5.5; Small aerial board in the top left corner $1-4; Battery $7.5-19; Three rear cameras in one holder $15-34; Front camera on a long ribbon $5.5-13.5; Ear speaker $2-5.5; Loudspeaker $2-5.5; Vibration motor $2-4; Charge port $2-5.5; Flat aerial cable over the shields $0.5-2; Wireless charging coil $2-5.5; Right button strip $1-4; SIM tray $1-2; SIM reader $1-2; Main board $38-76; Steel shield over the main chips $0-1; Memory (RAM) chip $5.5-11.5; Storage chip $5.5-15; Power chip $2-5.5; Charging chip $1-3.
- **UNVERIFIED:** board.inner: No photo of the hidden side of the board was found; the shields there are laid out by us. board.chips: Which chip sits under which shield is our reading. buttons plug: Where the side key cable plugs in is our reading. thin aerial wires: The thin white and black round aerial wires at the top are left out. plug between the cameras: The plug for the small microphone and aerial cable is drawn as part of the board, it cannot be pulled. black heat sheet: The thin black sheet over cover and battery and the clear band on the battery are left out. front camera: The 10.8 MP figure and the 48 MP of the zoom are from memory; the web search did not confirm them. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S354; teardown S355 S356; parts S357; outside S354 S357; board S355

## Askalot Bitmap 7 (2022, model AB-07A)

A square-cut phone with a dull metal bar for the cameras across the whole back that runs into the metal frame at both ends. A long black glass pill in the bar holds the two round lenses; beside it sit a tiny light sensor and a round lamp. The back glass has one colour. The front is flat with a small camera hole in the middle at the top. Under the screen a large silver cover fills the left side and the top and frames the square main camera; an orange ribbon runs from the front camera over the ear speaker, and a steel-topped sound box covers the bottom right and the charge port. Under the cover lie five bright shields, the yellow card reader and a long flat black aerial cable. The back of the screen is copper with crumpled copper tape at the bottom and a green fingerprint reader.

- **Outside:** 73.2 x 155.6 x 8.7 mm, 197 g, USB-C, IP68. Colours: Glass black, Snow, Lemon grass.
- **Screen:** 6.3 inch OLED, 1080 x 2400, 90 Hz. **Cameras:** 50 MP main, 12 MP ultrawide; front 10.8 MP.
- **Chip:** CRUNCH G2, 8 GB RAM. **Battery:** Li-ion pouch, 4355 mAh, 3.86 V (full 4.45 V), held by glue at the top and bottom end, with pull tabs.
- **Opens from:** the front. **Screws:** 9 x TRI0 5.1 mm (large metal cover over the board and around the cameras); 2 x TRI0 5.1 mm (loudspeaker with the strap over the charge port); 1 x TRI0 5.1 mm (loudspeaker with the strap over the charge port); 1 x TRI0 5.1 mm (two rear cameras); 1 x TRI0 5.1 mm (ear speaker); 1 x TRI0 5.1 mm (holder with the fast-radio aerial); 1 x TRI0 5.1 mm (main board).
- **Parts:** Metal frame with middle plate $4-11; Screen with fingerprint reader behind it $28-59; Screen seal $0-0; Back glass with metal camera bar $7-17; Large metal cover over the board and around the cameras $1-2.5; Holder with the fast-radio aerial $0.5-1.5; Spring clip over the screen plug $0-0.5; Battery $5.5-14; Two rear cameras $8.5-19.5; Front camera $4-10; Ear speaker $1.5-4; Loudspeaker with the strap over the charge port $1.5-4; Vibration motor $1.5-3; Charge port $1.5-4; Flat aerial cable over the shields $0.5-1.5; Wireless charging coil $1.5-4; Right button strip $0.5-3; SIM tray $0.5-1.5; SIM reader $0.5-1.5; Main board $28-56; Steel shield over the main chips $0-0.5; Memory (RAM) chip $4-8.5; Storage chip $4-11; Power chip $1.5-4; Charging chip $0.5-2.
- **UNVERIFIED:** board.inner: No photo of the hidden side of the board was found; the shields there are laid out by us. board.chips: Which chip sits under which shield is our reading. vibration_motor: Its place under the lower end of the board is a guess. buttons plug: Where the side key cable plugs in is our reading. thin aerial wires: The two thin round aerial wires beside the camera plugs are left out; their small plugs are there. black heat sheets: The thin black sheets over cover and battery are left out. colours: Colour shades are judged from pictures. front camera: The 10.8 MP figure is from memory; the web search did not confirm it. price: START VALUE.
- **Sources:** specs S350; teardown S351 S352; parts S353; outside S350 S353; board S351

## Askalot Bitmap 6 Pro (2021, model AB-06P)

A tall, square-cut phone with a black glass bar for the cameras across the whole back, standing out about two millimetres. The back glass has two colours: a strip above the bar and the big panel below it. Unlike its small sister the frame is shiny and matches the colour, and the screen bends down at both long sides. In the bar sit two round lenses, a square window for the folded zoom, a tiny light sensor and a lamp. Under the screen a long nickel-grey cover runs down the left side and along the bottom, a T-shaped plate lies between the grey zoom camera and the copper-taped main camera, and a tall black battery fills the rest. The fingerprint reader is a green square glued a little askew to the copper back of the screen.

- **Outside:** 75.9 x 163.9 x 8.9 mm, 210 g, USB-C, IP68. Colours: Stormy black, Cloudy white, Sort of sunny.
- **Screen:** 6.71 inch OLED, 1440 x 3120, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 48 MP folded 4x zoom; front 11 MP.
- **Chip:** CRUNCH G1, 12 GB RAM. **Battery:** Li-ion pouch, 5003 mAh, 3.85 V (full 4.43 V), held by glue at the top and bottom end.
- **Opens from:** the front. **Screws:** 5 x TRI0 5.1 mm (long metal cover over the board); 2 x TRI0 5.1 mm (t-shaped plate over the camera plugs); 1 x TRI0 2 mm (small plate over the screen plug); 2 x TRI0 5.1 mm (strap over the charge port); 2 x TRI0 3.3 mm (loudspeaker); 1 x TRI0 3.3 mm (three rear cameras in one holder); 2 x TRI0 3.3 mm (ear speaker over the front camera plug); 1 x TRI0 3.3 mm (metal bar with the fast-radio aerial); 2 x TRI0 3.3 mm (main board).
- **Parts:** Metal frame with middle plate $4.5-12; Curved screen with fingerprint reader behind it $33-67.5; Screen seal $0-0; Two-colour back glass with camera bar $7.5-18; Long metal cover over the board $1-2.5; Metal bar with the fast-radio aerial $0.5-1.5; Strap over the charge port $0.5-1; Small plate over the screen plug $0-0.5; T-shaped plate over the camera plugs $0.5-1; Battery $6-15; Three rear cameras in one holder $12-27; Front camera $4.5-10.5; Ear speaker over the front camera plug $1.5-4.5; Loudspeaker $1.5-4.5; Vibration motor $1.5-3; Charge port $1.5-4.5; Wireless charging coil $1.5-4.5; Right button strip $1-3; SIM tray $1-1.5; SIM reader $0.5-1.5; Main board $30-60; Steel shield over the main chips $0-0.5; Memory (RAM) chip $4.5-9; Storage chip $4.5-12; Power chip $1.5-4.5; Charging chip $1-2.5.
- **UNVERIFIED:** board.inner: No photo of the hidden side of the board was found; the shields there are laid out by us. board.chips: Which chip sits under which shield is our reading. vibration_motor: Its place under the lower end of the board is a guess. sim: The height of the card tray on the left side is judged, not measured. buttons plug: Where the side key cable plugs in is our reading. black heat sheets: The thin black sheets over cameras, cover and battery and the clear band on the battery are left out. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S344; teardown S345 S346 S347 S348; parts S349; outside S344 S349; board S345 S347

## Askalot Bitmap 6 (2021, model AB-06A)

A tall, square-cut phone with a black glass bar for the cameras that runs across the whole back, from one edge to the other, and stands out about two millimetres. The back glass has two colours: a small strip above the bar and the big panel below it. The metal frame is dark and dull on every colour. Two lenses sit on the left of the bar and a lamp on the right. The front is flat with a small camera hole in the middle at the top. Under the screen a long silver-grey cover runs down the left side, a black battery with a yellow taped end lies beside it, and a wide steel-topped sound box fills the bottom around the charge port. The fingerprint reader is a green square glued to the back of the screen.

- **Outside:** 74.8 x 158.6 x 8.9 mm, 207 g, USB-C, IP68. Colours: Stormy black, Pale sea green, Kind of coral.
- **Screen:** 6.4 inch OLED, 1080 x 2400, 90 Hz. **Cameras:** 50 MP main, 12 MP ultrawide; front 8 MP.
- **Chip:** CRUNCH G1, 8 GB RAM. **Battery:** Li-ion pouch, 4614 mAh, 3.86 V (full 4.44 V), held by glue at the top and bottom end.
- **Opens from:** the front. **Screws:** 8 x TRI0 4.8 mm (long metal cover over the board); 1 x TRI0 2.4 mm (long metal cover over the board); 2 x TRI0 4.8 mm (strap over the charge port); 3 x TRI0 4.8 mm (loudspeaker box across the bottom); 2 x TRI0 4.8 mm (rear cameras); 2 x TRI0 3.6 mm (ear speaker); 1 x TRI0 4 mm (metal filler bar at the top).
- **Parts:** Metal frame with middle plate $3.5-9; Screen with fingerprint reader behind it $22-46; Screen seal $0-0; Two-colour back glass with camera bar $5.5-13; Long metal cover over the board $0.5-1.5; Metal filler bar at the top $0-0.5; Strap over the charge port $0-0.5; Battery $4.5-11; Rear cameras $9-20; Front camera $3.5-7.5; Ear speaker $1-3.5; Loudspeaker box across the bottom $1-3.5; Vibration motor $1-2; Charge port $1-3.5; Wireless charging coil $1-3.5; Right button strip $0.5-2; SIM tray $0.5-1; SIM reader $0.5-1; Main board $22-44; Steel shield over the main chips $0-0.5; Memory (RAM) chip $3.5-6.5; Storage chip $3.5-9; Power chip $1-3.5; Charging chip $0.5-1.5.
- **UNVERIFIED:** board.inner: No photo of the hidden side of the board was found; the shields there are laid out by us. board.chips: Which chip sits under which shield is our reading. vibration_motor: Its place under the lower end of the board is read from the shape of the body. buttons plug: Where the side key cable plugs in is our reading. black heat sheets: The thin black sheets over the cover and the battery are left out. camera height: The bar height comes from one published thickness with the bar. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S339; teardown S340 S341 S342; parts S343; outside S339 S343; board S341 S342

## Askalot Bitmap 5 (2020, model AB-05A)

A small, light phone. The body is one piece of metal, painted dull and slightly rough all over, so there is no glass back to break. Two lenses side by side under a black square window in the corner, a lamp above them, and a round dish for the finger in the middle of the back. The front is one flat sheet with an even dark rim and a small camera hole at the top left; there is no slit for the ear speaker. Under the screen a long pale steel cover runs down the left side, and a silver battery with a yellow taped end fills the rest. One C-shaped black board lies around the battery and carries the charge port. The fingerprint reader shows as a yellow disc on a winding amber cable.

- **Outside:** 70.4 x 144.7 x 8 mm, 151 g, USB-C, IP68. Colours: Plain black, Kinda sage.
- **Screen:** 6 inch OLED, 1080 x 2340, 90 Hz. **Cameras:** 12.2 MP main, 16 MP ultrawide; front 8 MP.
- **Chip:** QUORK SD76G, 8 GB RAM. **Battery:** Li-ion pouch, 4080 mAh, 3.87 V (full 4.45 V), held by tape with two pull tabs.
- **Opens from:** the front. **Screws:** 8 x TRI0 4.6 mm (long steel cover); 2 x TRI0 4.6 mm (strap over the charge port); 2 x TRI0 2.9 mm (main board); 1 x TRI0 4.1 mm (rear cameras).
- **Parts:** Painted metal body with camera window $7-18; Screen with display $18-38; Screen seal $0-0; Long steel cover $0.5-1.5; Strap over the charge port $0-0.5; Battery $3.5-9; Rear cameras $7-16; Front camera $2.5-6.5; Ear speaker that shakes the screen $1-2.5; Loudspeaker $1-2.5; Round vibration motor $0.5-1.5; Charge port $1-2.5; Fast-radio aerial, right side, with its long cable $0.5-2; Fast-radio aerial at the top, with its long cable $0.5-2; Wireless charging coil under a black sheet $1-2.5; Fingerprint reader with side key cable $3.5-9; SIM tray $0.5-1; SIM reader $0.5-1; Main board $18-36; Steel shield over the main chips $0-0.5; Memory (RAM) chip $2.5-5.5; Storage chip $2.5-7; Power chip $1-2.5; Charging chip $0.5-1.5.
- **UNVERIFIED:** board.inner: The shields on the back of the board are placed from one slanted photo; what lies under and between them is laid out by us. board.chips: Which chip sits under which shield is our reading. screw at the top left: The board screw and the cover screw there are drawn a little further apart than in the real phone. screen plug clip: The small clip over the screen plug is left out. loudspeaker: How it is held is not described; drawn with light glue. camera height: How far the camera window stands out is judged from pictures. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S336; teardown S337; parts S338; outside S337 S338; board S337 S338

## Samwich Milkyway 26 Ultra (2026, model SW-26C)

The big one of the 2026 family, with a pen in the lower corner: aluminium sides, much rounder corners than the year before, three large lenses on a raised pill and two small rings beside it in the back glass, one of them with a tall narrow window for the distance sensor. Under the back a wide amber cable runs down the left side past the black heat sheet, through which the turns of the coil shimmer in four windows. The battery has two plugs, one amber cable to each side. The lower cover carries one stepped steel plate with two pressed blocks; the upper cover has a small blue window. Every rear camera sits in its own steel housing.

- **Outside:** 78.1 x 163.6 x 7.9 mm, 214 g, USB-C, IP68. Colours: Cobalt violet, Sky blue, Black, White, Silver shadow, Pink gold.
- **Screen:** 6.9 inch OLED, 1440 x 3120, 120 Hz. **Cameras:** 200 MP main, 50 MP ultrawide, 10 MP tele 3x, 50 MP tele 5x; front 12 MP.
- **Chip:** QUORK SD8E, 12 GB RAM. **Battery:** Li-ion pouch, 5000 mAh, 3.9 V (full 4.5 V), held by a wrap with pull tabs.
- **Opens from:** the back. **Screws:** 4 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 5 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 4/3.5 mm (main board); 3 x PH000 1.9 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $21.5-57.5; Screen with display $144-302.5; Screen seal $0-0; Back glass with camera housing $21.5-57.5; Battery $29-72; Rear cameras $57.5-129.5; Front camera $21.5-50.5; Ear speaker $7-21.5; Loudspeaker with the lower cover $7-21.5; Round vibration motor $3.5-11; Small board with the charge port $14.5-36; Long cable to the charge port $3.5-14.5; Long aerial cable $3.5-14.5; Charging coil with its steel plate $7-21.5; Right button strip $3.5-14.5; SIM tray $3.5-7; Pen $21.5-57.5; SIM reader $3-7; Main board $144-288; Radio board $21.5-57.5; Steel shield over the main chips $0-3; Memory (RAM) chip $21.5-43; Storage chip $21.5-57.5; Power chip $7-21.5; Charging chip $3.5-11.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. board.inner: The two faces between the boards are taken over from the Milkyway 25 Ultra; no source shows them. portCable.middle: The cable is seen loose and at both ends; its path under the heat sheet is worked out from that. chip: The real phone has a newer chip of the same maker; ours carries the same label as the 2025 family. memory: The label of the 16 GB memory names the generation before. buttons_right: The real side keys reach the board another way; ours has a small plug. camera height: How far the lens island stands out is judged from pictures. colours: Colour shades are judged from descriptions and pictures. price: START VALUE.
- **Sources:** specs S330; colours S330; battery S332 S334; board S332 S335; portBoard S332; cameras S332 S335; outside S332; teardown S333 S334 S335

## Samwich Milkyway 26 Plus (2026, model SW-26B)

The middle one of the 2026 family: the same flat metal sides and raised pill with three equal dark-ringed lenses as the small one, on a bigger body. Under the back lies a plain dark heat sheet with a deeper black band along its right edge, black film and a small gold label over the main board. The upper cover has a long arm to the corner by the cameras, an eight-sided window for the lamp and a steel plate over the ear speaker. The lower cover carries one large pressed steel plate that runs from the speaker box, around a screw, across the plugs of the port board. Each rear camera sits in its own housing. Two wide black cables and a narrow amber one cross the battery.

- **Outside:** 75.8 x 158.4 x 7.3 mm, 190 g, USB-C, IP68. Colours: Cobalt violet, Sky blue, Black, White, Silver shadow, Pink gold.
- **Screen:** 6.7 inch OLED, 1440 x 3120, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 10 MP tele 3x; front 12 MP.
- **Chip:** QUORK SD8E, 12 GB RAM. **Battery:** Li-ion pouch, 4900 mAh, 3.9 V (full 4.5 V), held by a wrap with pull tabs.
- **Opens from:** the back. **Screws:** 6 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 7 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 1.9 mm (small board with the charge port); 2 x PH000 3.5 mm (main board).
- **Parts:** Metal frame with middle plate $17.5-46.5; Screen with display $116-243.5; Screen seal $0-0; Back glass with camera housing $17.5-46.5; Battery $23-58; Rear cameras $46.5-104.5; Front camera $17.5-40.5; Ear speaker $6-17.5; Loudspeaker with the lower cover $6-17.5; Round vibration motor $3-8.5; Small board with the charge port $11.5-29; Long cable to the charge port $3-11.5; Long aerial cable $3-11.5; Charging coil with its steel plate $6-17.5; Right button strip $3-11.5; SIM tray $3-6; SIM reader $2.5-6; Main board $116-232; Radio board $17.5-46.5; Steel shield over the main chips $0-2.5; Memory (RAM) chip $17.5-35; Storage chip $17.5-46.5; Power chip $6-17.5; Charging chip $3-8.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. board: No source shows this main board. The frame has every screw post where the Milkyway 25 Plus has it and the long cables are the same spare part, so its board is used, without the fast-radio aerial. portBoard.left: The left half is taken over from the Milkyway 25 Plus; the right half and the chips follow a slanted photo. vibration_motor: Taken over from the Milkyway 25 Plus. coil.bottom: The lower end of the heat sheet is placed by the covers around it. chip: The real phone has a newer chip of the same maker; ours carries the same label as the 2025 family. buttons_right: The real side keys touch the board with springs; ours has a small plug. camera height: How far the lens island stands out is judged from pictures. colours: Colour shades are judged from descriptions and pictures. price: START VALUE.
- **Sources:** specs S330; colours S330; battery S331; board S331; portBoard S331; cameras S331; outside S331

## Samwich Milkyway 26 (2026, model SW-26A)

The small one of the 2026 family: flat metal sides with rounder corners, flat glass on both faces, and three equal lenses with dark rings on a raised pill of glass, the lamp beside it. Under the back lie a black heat sheet with four fan-shaped windows that show the copper coil, dark pressed fields below it, and black films with violet-grey aerial strips over the main board. A black upper cover holds the ear speaker under a steel plate, a lower cover carries the loudspeaker and three steel plates. Every rear camera sits in its own housing with its own screws. The main board is two boards on top of each other, with an L-shaped shield on the back. A black charging cable forks to two plugs on the port board, a narrow one feeds the aerials, and a wide flat motor lies in the frame above the port.

- **Outside:** 71.7 x 149.6 x 7.2 mm, 167 g, USB-C, IP68. Colours: Cobalt violet, Sky blue, Black, White, Silver shadow, Pink gold.
- **Screen:** 6.3 inch OLED, 1080 x 2340, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 10 MP tele 3x; front 12 MP.
- **Chip:** QUORK SD8E, 12 GB RAM. **Battery:** Li-ion pouch, 4300 mAh, 3.9 V (full 4.5 V), held by a wrap with pull tabs.
- **Opens from:** the back. **Screws:** 6 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 6 x PH000 3.5 mm (loudspeaker with the lower cover); 3 x PH000 3.5 mm (main board); 2 x PH000 1.9 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $14.5-38.5; Screen with display $96-201.5; Screen seal $0-0; Back glass with camera housing $14.5-38.5; Battery $19-48; Rear cameras $38.5-86.5; Front camera $14.5-33.5; Ear speaker $5-14.5; Loudspeaker with the lower cover $5-14.5; Round vibration motor $2.5-7; Small board with the charge port $9.5-24; Long cable to the charge port $2.5-9.5; Long aerial cable $2.5-9.5; Charging coil with its steel plate $5-14.5; Right button strip $2.5-9.5; SIM tray $2.5-5; SIM reader $2-5; Main board $96-192; Radio board $14.5-38.5; Steel shield over the main chips $0-2; Memory (RAM) chip $14.5-29; Storage chip $14.5-38.5; Power chip $5-14.5; Charging chip $2.5-7.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. board: The back face is measured, apart from a small part of its lower edge that a thumb hides in the photo; the screen side, the chips under the shields and the layout between the two boards are taken over from the Milkyway 25. chip: The real phone has a newer chip of the same maker; ours carries the same label as the 2025 family. cables: Which leg of the forked cable carries what, and where hidden cables run, is our reading. buttons_right: The real side keys touch the board with springs; ours has a small plug. camera height: How far the lens island stands out is judged from pictures. colours: Colour shades are judged from descriptions and pictures. price: START VALUE.
- **Sources:** specs S326 S327; colours S327; battery S329; board S328; portBoard S329; cameras S329; outside S329

## Samwich Milkyway 25 Ultra (2025, model SW-25D)

The big one of the 2025 family: a flat screen with very thin borders, a flat titanium frame and slightly rounded corners. Three big lenses with wide flat black rings stand in a column on the matte back glass, with a smaller lens, the laser window and the lamp beside them. A pen sits in a slot at the bottom. Under the back lie a black film over a steel plate, and a black heat sheet with a small amber sticker over the battery. The main board is two boards on top of each other, with a notch for a screw at its left edge, one stepped shield on the back and one covered with grey heat paste on the screen side. A wide black charging cable, split along its middle, and a narrow blue and amber aerial cable cross the battery.

- **Outside:** 77.6 x 162.8 x 8.2 mm, 218 g, USB-C, IP68. Colours: Titanium black, Titanium grey, Titanium silver blue, Titanium white silver, Titanium jade green, Titanium jet black, Titanium pink gold.
- **Screen:** 6.9 inch OLED, 1440 x 3120, 120 Hz. **Cameras:** 200 MP main, 50 MP ultrawide, 10 MP tele 3x, 50 MP folded tele 5x; front 12 MP.
- **Chip:** QUORK SD8E, 12 GB RAM. **Battery:** Li-ion pouch, 5000 mAh, 3.88 V (full 4.47 V), held by a wrap with pull tabs.
- **Opens from:** the back. **Screws:** 4 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 6 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 4/3.5 mm (main board); 3 x PH000 2 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $18.5-49.5; Screen with display $124-260.5; Screen seal $0-0; Back glass with camera housing $18.5-49.5; Battery $25-62; Rear cameras $49.5-111.5; Front camera $18.5-43.5; Ear speaker $6-18.5; Loudspeaker with the lower cover $6-18.5; Round vibration motor $3-9.5; Small board with the charge port $12.5-31; Long cable to the charge port $3-12.5; Long aerial cable $3-12.5; Fast-radio aerial, right side $3-12.5; Charging coil with its steel plate $6-18.5; Right button strip $3-12.5; SIM tray $3-6; Pen $18.5-49.5; SIM reader $2.5-6; Main board $124-248; Radio board $18.5-49.5; Steel shield over the main chips $0-2.5; Memory (RAM) chip $18.5-37; Storage chip $18.5-49.5; Power chip $6-18.5; Charging chip $3-9.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. vibration_motor: No source shows it; put in a free spot beside the port board. corner radius: The real corners are a little rounder; ours are kept tighter so the pen slot fits beside them. pen: Length, tip and side button are taken over from the Milkyway 24 Ultra. This pen has no radio and no charging coil. wave_right: The screw and bracket that hold this aerial in the real phone are left out. board: All four board faces are measured from photos with the shields off; the small parts between the chips are ours. screen.px: Taken over from the Milkyway 24 Ultra. buttons_right: The real side keys touch the board with springs; ours has a small plug. cables: Where the hidden parts of the cables run is our reading. camera height: How far the lenses stand out is judged from pictures. colours: Colour shades are judged from descriptions and pictures. price: START VALUE.
- **Sources:** specs S318 S319; colours S318; battery S320; board S321 S322; portBoard S323; cameras S324; outside S325

## Samwich Milkyway 25 Edge (2025, model SW-25C)

The very thin one of the 2025 family: less than six millimetres deep, with a shiny metal frame. Two big lenses with wide flat black rings and the lamp share one raised, pill-shaped island in the corner; there is no zoom camera. Inside, a black heat sheet with a blue lower edge covers the battery, and a narrow aerial cable with blue stiffeners runs down beside it. The charge port is a piece of its own: its long black cable climbs over the battery to the main board and sends a side arm to a small blue board next to the port. The main board carries two stepped shields on its back and one shield with a window full of grey heat paste on the screen side.

- **Outside:** 75.6 x 158.2 x 5.8 mm, 163 g, USB-C, IP68. Colours: Jet black, Icy blue, Silver.
- **Screen:** 6.7 inch OLED, 1440 x 3120, 120 Hz. **Cameras:** 200 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** QUORK SD8E, 12 GB RAM. **Battery:** Li-ion pouch, 3900 mAh, 3.9 V (full 4.5 V), held by a wrap with pull tabs.
- **Opens from:** the back. **Screws:** 4 x PH000 2.8 mm (charging coil with its steel plate); 5 x PH000 2.8 mm (ear speaker); 6 x PH000 2.8 mm (loudspeaker with the lower cover); 2 x PH000 2.6 mm (main board); 2 x PH000 1.9 mm (charge port on its own cable); 1 x PH000 1.3 mm (small board beside the charge port).
- **Parts:** Metal frame with middle plate $13-34.5; Screen with display $86-180.5; Screen seal $0-0; Back glass with camera housing $13-34.5; Battery $17-43; Rear cameras $34.5-77.5; Front camera $13-30; Ear speaker $4.5-13; Loudspeaker with the lower cover $4.5-13; Round vibration motor $2-6.5; Charge port on its own cable $8.5-21.5; Small board beside the charge port $4.5-13; Long aerial cable $2-8.5; Fast-radio aerial, right side $2-8.5; Charging coil with its steel plate $4.5-13; Right button strip $2-8.5; SIM tray $2-4.5; SIM reader $1.5-4.5; Main board $86-172; Steel shield over the main chips $0-1.5; Memory (RAM) chip $13-26; Storage chip $13-34.5; Power chip $4.5-13; Charging chip $2-6.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. vibration_motor: We take the small steel can beside the port for the motor; no source names it. board: Both outer faces are measured. That it is a single board, and what lies under the shields, is our reading: no source shows this board opened. wave_right: The screw and bracket that hold this aerial in the real phone are left out. buttons_right: The real side keys touch the board with springs; ours has a small plug. cables: Where the hidden parts of the cables run is our reading. size: The middle plate and the glass are drawn thin so the battery fits; their real thickness is not known. camera height: How far the island and the lenses stand out is judged from pictures. colours: Colour shades are judged from descriptions and pictures. price: START VALUE.
- **Sources:** specs S311 S312; colours S312; battery S313; board S314 S315; portBoard S316; outside S317

## Samwich Milkyway 25 Plus (2025, model SW-25B)

The bigger sister of the Milkyway 25: the same flat, thin body and the same three bare lenses with wide flat black rings. Inside, the black heat sheet reaches far down over the lower cover, and a small aerial for very fast radio stands at the side opposite the cameras. The main board has two screw rings at its upper edge, a long tongue beside the front camera and an ear at the side; its back carries one big stepped shield, its screen side one shield over nearly everything with both big camera plugs beside it.

- **Outside:** 75.8 x 158.4 x 7.3 mm, 190 g, USB-C, IP68. Colours: Navy, Silver shadow, Icy blue, Mint, Pink gold, Coral red, Blue black.
- **Screen:** 6.7 inch OLED, 1440 x 3120, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 10 MP tele 3x; front 12 MP.
- **Chip:** QUORK SD8E, 12 GB RAM. **Battery:** Li-ion pouch, 4900 mAh, 3.88 V (full 4.47 V), held by a wrap with pull tabs.
- **Opens from:** the back. **Screws:** 6 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 7 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.5 mm (main board); 2 x PH000 1.9 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $13-35; Screen with display $88-185; Screen seal $0-0; Back glass with camera housing $13-35; Battery $17.5-44; Rear cameras $35-79; Front camera $13-31; Ear speaker $4.5-13; Loudspeaker with the lower cover $4.5-13; Round vibration motor $2-6.5; Small board with the charge port $9-22; Long cable to the charge port $2-9; Long aerial cable $2-9; Fast-radio aerial, right side $2-9; Charging coil with its steel plate $4.5-13; Right button strip $2-9; SIM tray $2-4.5; SIM reader $2-4.5; Main board $88-176; Radio board $13-35; Steel shield over the main chips $0-2; Memory (RAM) chip $13-26.5; Storage chip $13-35; Power chip $4.5-13; Charging chip $2-6.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. vibration_motor: No source shows it; put in a free spot beside the port board. board: Both outer faces are measured; what lies under the shields and between the two boards is laid out by us with the same kinds of chips as the Milkyway 25, because no source shows this board opened. wave_right: The steel bracket that holds this aerial in the real phone is left out. buttons_right: The real side keys touch the board with springs; ours has a small plug. cables: Where the hidden parts of the charging and screen cables run is our reading. camera height: How far the lenses stand out is judged from pictures. colours: Colour shades are judged from descriptions and pictures. price: START VALUE.
- **Sources:** specs S305 S306; colours S301; battery S307; board S308 S309; portBoard S310; outside S305

## Samwich Milkyway 25 (2025, model SW-25A)

A small, thin and light phone with flat metal sides and nearly flat glass on both faces. There is no camera housing: three round lenses in a column, each with a wide flat black ring, and a small lamp beside them. The bottom edge has one long loudspeaker slot. Under the back lie a black heat sheet and steel plates, a black upper cover with the ear speaker under a stepped steel plate, and a lower cover whose steel plate reaches across the plugs of the port board. The main board is two boards on top of each other: one big stepped shield on the back, one over nearly the whole screen side, with the camera plugs beside it. Two wide black cables and a thin blue-green one cross the battery.

- **Outside:** 70.5 x 146.9 x 7.2 mm, 162 g, USB-C, IP68. Colours: Navy, Silver shadow, Icy blue, Mint, Pink gold, Coral red, Blue black.
- **Screen:** 6.2 inch OLED, 1080 x 2340, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 10 MP tele 3x; front 12 MP.
- **Chip:** QUORK SD8E, 12 GB RAM. **Battery:** Li-ion pouch, 4000 mAh, 3.9 V (full 4.5 V), held by a wrap with pull tabs.
- **Opens from:** the back. **Screws:** 6 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 7 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.5 mm (main board); 2 x PH000 1.9 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $11-29; Screen with display $72-151; Screen seal $0-0; Back glass with camera housing $11-29; Battery $14.5-36; Rear cameras $29-65; Front camera $11-25; Ear speaker $3.5-11; Loudspeaker with the lower cover $3.5-11; Round vibration motor $2-5.5; Small board with the charge port $7-18; Long cable to the charge port $2-7; Long aerial cable $2-7; Charging coil with its steel plate $3.5-11; Right button strip $2-7; SIM tray $2-3.5; SIM reader $1.5-3.5; Main board $72-144; Radio board $11-29; Steel shield over the main chips $0-1.5; Memory (RAM) chip $11-21.5; Storage chip $11-29; Power chip $3.5-11; Charging chip $2-5.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. vibration_motor: No source shows it; put in a free spot beside the port board. board: Both outer faces are measured; what lies under the shields and between the two boards is laid out by us with the same kinds of chips as the Milkyway 24, because no source shows this board opened. no fast-radio aerials: Built like the version for outside the American networks; the American one has small extra aerials at the sides. buttons_right: The real side keys touch the board with springs; ours has a small plug. cables: Where the hidden parts of the charging and screen cables run is our reading. camera height: How far the lenses stand out is judged from pictures. colours: Colour shades other than navy are judged from descriptions and pictures. price: START VALUE.
- **Sources:** specs S301 S302; colours S301 S303; battery S304; board S304; portBoard S304; outside S304

## Samwich Milkyway 24 Ultra (2024, model SW-24C)

A big slab with nearly square corners, a titanium frame and a completely flat screen. There is no camera housing: five round lenses of two sizes stand straight out of the matte back glass, with a small lamp between them. A pen sits in a slot at the bottom, its push button flush with the rim, and the bottom edge has one long loudspeaker slot. Under the back lie a steel plate under one slate-coloured foil with a small amber tag, and a black heat sheet over the battery. The main board is two boards on top of each other and carries two big stepped shields; all four camera plugs sit along one edge underneath. Two cables, one for charging and an amber one for the lower aerial, cross over the others.

- **Outside:** 79 x 162.3 x 8.6 mm, 232 g, USB-C, IP68. Colours: Titanium black, Titanium grey, Titanium violet, Titanium yellow, Titanium blue, Titanium green, Titanium orange.
- **Screen:** 6.8 inch OLED, 1440 x 3120, 120 Hz. **Cameras:** 200 MP main, 12 MP ultrawide, 10 MP tele 3x, 50 MP folded tele 5x; front 12 MP.
- **Chip:** QUORK SD8G3, 12 GB RAM. **Battery:** Li-ion pouch, 5000 mAh, 3.88 V (full 4.47 V), held by strong glue.
- **Opens from:** the back. **Screws:** 4 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 6 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.5 mm (fast-radio aerial, left side); 2 x PH000 3.5 mm (main board); 3 x PH000 2.2 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $14.5-38.5; Screen with display $96-201.5; Screen seal $0-0; Back glass with camera housing $14.5-38.5; Battery $19-48; Rear cameras $38.5-86.5; Front camera $14.5-33.5; Ear speaker $5-14.5; Loudspeaker with the lower cover $5-14.5; Round vibration motor $2.5-7; Small board with the charge port $9.5-24; Long cable to the charge port $2.5-9.5; Long aerial cable $2.5-9.5; Fast-radio aerial, left side $2.5-9.5; Fast-radio aerial, right side $2.5-9.5; Charging coil with its steel plate $5-14.5; Right button strip $2.5-9.5; SIM tray $2.5-5; Pen $14.5-38.5; Charging coil for the pen $2.5-9.5; SIM reader $2-5; Main board $96-192; Radio board $14.5-38.5; Steel shield over the main chips $0-2; Memory (RAM) chip $14.5-29; Storage chip $14.5-38.5; Power chip $5-14.5; Charging chip $2.5-7.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. vibration_motor: No source shows it; put in a free spot beside the port board. battery.fullVolts: Taken over from the Milkyway 22. pen: Slot and tube are taken over from the Milkyway 23 Ultra; length, tip and side button of the pen are judged from pictures. board: Outline, plugs, shields and the parts beside them are measured; what lies under the shields and between the two boards is laid out by us with the same kinds of chips as the Milkyway 23 Ultra, because no source shows this board opened. buttons_right: The real side keys touch the board with springs; ours has a small plug. cables: Where the hidden parts of the charging and screen cables run is our reading. camera height: How far the lenses stand out is judged from pictures. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S294 S295; colours S296; battery S297; board S298 S299; portBoard S300; pen S297

## Samwich Milkyway 24 Plus (2024, model SW-24B)

The Milkyway 24 in a bigger body: flat sides, nearly flat glass on both faces, very thin equal borders and a small round camera hole at the top middle of the screen. Three equal round lenses stand straight out of the matte back glass in a column, with a small lamp beside them. The bottom edge has one long loudspeaker slot. Under the back lies a steel plate under one large pale blue foil with a single small amber tag in its middle, and a black heat sheet that reaches down over the lower cover and is cut away round the aerial cable. The ear speaker is part of the whole upper cover. The main board is two boards on top of each other; two gold screw rings stand side by side at its upper edge, and its big shield has a bulge on one side.

- **Outside:** 75.9 x 158.5 x 7.7 mm, 196 g, USB-C, IP68. Colours: Black, Marble grey, Dark violet, Pale yellow, Jade green, Sapphire blue, Sandstone orange.
- **Screen:** 6.7 inch OLED, 1440 x 3120, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 10 MP tele 3x; front 12 MP.
- **Chip:** QUORK SD8G3, 12 GB RAM. **Battery:** Li-ion pouch, 4900 mAh, 3.88 V (full 4.47 V), held by strong glue.
- **Opens from:** the back. **Screws:** 6 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 7 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.4 mm (fast-radio aerial, left side); 2 x PH000 3.5 mm (main board); 3 x PH000 1.9 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $10-26.5; Screen with display $66-138.5; Screen seal $0-0; Back glass with camera housing $10-26.5; Battery $13-33; Rear cameras $26.5-59.5; Front camera $10-23; Ear speaker $3.5-10; Loudspeaker with the lower cover $3.5-10; Round vibration motor $1.5-5; Small board with the charge port $6.5-16.5; Long cable to the charge port $1.5-6.5; Long aerial cable $1.5-6.5; Fast-radio aerial, left side $1.5-6.5; Fast-radio aerial, right side $1.5-6.5; Charging coil with its steel plate $3.5-10; Right button strip $1.5-6.5; SIM tray $1.5-3.5; SIM reader $1.5-3.5; Main board $66-132; Radio board $10-26.5; Steel shield over the main chips $0-1.5; Memory (RAM) chip $10-20; Storage chip $10-26.5; Power chip $3.5-10; Charging chip $1.5-5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. battery.fullVolts: Taken over from the Milkyway 23. camera height: How far the lenses stand out is judged from pictures. board: Outline, plugs, the big shield and the parts beside it are measured; what lies under the shields and between the two boards is taken over from the Milkyway 23, because no source shows this board opened. vibration_motor: No source shows it; place taken over from the Milkyway 23. buttons_right: The real side keys touch the board with springs; ours has a small plug. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S288 S289; colours S284; battery S290; board S291 S292; portBoard S293

## Samwich Milkyway 24 (2024, model SW-24A)

Small, with flat sides and nearly flat glass on both faces. Very thin, equal borders round the screen and a small round camera hole at its top middle. Three equal round lenses stand straight out of the matte back glass in a column, with a small lamp beside them. The bottom edge has one long loudspeaker slot instead of a row of holes. Under the back lie a steel plate with pale blue foil and four amber windows, and a black heat sheet that is cut away round the aerial cable. The ear speaker is part of the whole upper cover, with black foam over the second microphone. The main board is two boards on top of each other, with a gold screw ring at its upper edge.

- **Outside:** 70.6 x 147 x 7.6 mm, 167 g, USB-C, IP68. Colours: Black, Marble grey, Dark violet, Pale yellow, Jade green, Sapphire blue, Sandstone orange.
- **Screen:** 6.2 inch OLED, 1080 x 2340, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 10 MP tele 3x; front 12 MP.
- **Chip:** QUORK SD8G3, 8 GB RAM. **Battery:** Li-ion pouch, 4000 mAh, 3.88 V (full 4.47 V), held by strong glue.
- **Opens from:** the back. **Screws:** 6 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 7 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.4 mm (fast-radio aerial, left side); 2 x PH000 3.5 mm (main board); 3 x PH000 1.9 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $8-21.5; Screen with display $54-113.5; Screen seal $0-0; Back glass with camera housing $8-21.5; Battery $11-27; Rear cameras $21.5-48.5; Front camera $8-19; Ear speaker $2.5-8; Loudspeaker with the lower cover $2.5-8; Round vibration motor $1.5-4; Small board with the charge port $5.5-13.5; Long cable to the charge port $1.5-5.5; Long aerial cable $1.5-5.5; Fast-radio aerial, left side $1.5-5.5; Fast-radio aerial, right side $1.5-5.5; Charging coil with its steel plate $2.5-8; Right button strip $1.5-5.5; SIM tray $1.5-2.5; SIM reader $1-2.5; Main board $54-108; Radio board $8-21.5; Steel shield over the main chips $0-1; Memory (RAM) chip $8-16; Storage chip $8-21.5; Power chip $2.5-8; Charging chip $1.5-4.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. battery.fullVolts: Taken over from the Milkyway 23. camera height: How far the lenses stand out is judged from pictures. board: Outline, plugs, the big shield and the parts beside it are measured; what lies under the shields and between the two boards is taken over from the Milkyway 23, because no source shows this board opened. vibration_motor: No source shows it; place taken over from the Milkyway 23. buttons_right: The real side keys touch the board with springs; ours has a small plug. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S283 S284; battery S285; board S286; portBoard S287

## Samwich Milkyway 23 Ultra (2023, model SW-23C)

A big slab with nearly square corners. Screen and back glass both bend round the long edges. There is no camera housing: five round lenses of two sizes stand straight out of the matte back glass, with a small lamp between them. A pen sits in a slot at the bottom, its push button flush with the rim. Under the back lie a steel plate with pale blue foil, a black heat sheet over the battery, and a plastic tube for the pen along one edge with the flat coil that charges it. The main board is two boards on top of each other; the ear speaker is part of the whole upper cover, and the laser that measures distance sits on the board itself.

- **Outside:** 78.1 x 163.4 x 8.9 mm, 234 g, USB-C, IP68. Colours: Cream, Dark green, Lavender, Graphite, Lime.
- **Screen:** 6.8 inch OLED, 1440 x 3088, 120 Hz. **Cameras:** 200 MP main, 12 MP ultrawide, 10 MP tele 3x, 10 MP folded tele 10x; front 12 MP.
- **Chip:** QUORK SD8G2, 8 GB RAM. **Battery:** Li-ion pouch, 5000 mAh, 3.88 V (full 4.47 V), held by strong glue.
- **Opens from:** the back. **Screws:** 5 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 6 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.5 mm (fast-radio aerial, left side); 1 x PH000 3.5 mm (main board); 3 x PH000 2.2 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $9.5-25.5; Screen with display $64-134.5; Screen seal $0-0; Back glass with camera housing $9.5-25.5; Battery $13-32; Rear cameras $25.5-57.5; Front camera $9.5-22.5; Ear speaker $3-9.5; Loudspeaker with the lower cover $3-9.5; Round vibration motor $1.5-5; Small board with the charge port $6.5-16; Long cable to the charge port $1.5-6.5; Long aerial cable $1.5-6.5; Fast-radio aerial, left side $1.5-6.5; Fast-radio aerial, right side $1.5-6.5; Charging coil with its steel plate $3-9.5; Right button strip $1.5-6.5; SIM tray $1.5-3; Pen $9.5-25.5; Charging coil for the pen $1.5-6.5; SIM reader $1.5-3; Main board $64-128; Radio board $9.5-25.5; Steel shield over the main chips $0-1.5; Memory (RAM) chip $9.5-19; Storage chip $9.5-25.5; Power chip $3-9.5; Charging chip $1.5-5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. vibration_motor: No source shows it; put in a free spot beside the port board. battery.fullVolts: Taken over from the Milkyway 22. pen: Slot and tube are measured; length, tip and side button of the pen are judged from pictures. chips: Places are measured on photos of the opened board; what the smaller chips do is our reading. camera height: How far the lenses stand out is judged from pictures. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S277 S278; colours S265; battery S279; board S280 S281; portBoard S282; pen S282

## Samwich Milkyway 23 Plus (2023, model SW-23B)

The Milkyway 23 in a bigger body: a flat screen with thin equal borders and a small round camera hole at its top middle, and a flat matte glass back. The camera housing of the year before is gone: three equal round lenses stand straight out of the glass in a column, with a small round lamp beside the top one and a tiny light sensor hole under it. Under the back lies a steel plate under a black sheet that hides a second aerial for finding nearby devices, with an amber cable to its own plug, and below it a black heat sheet that reaches down over the loudspeaker. The ear speaker is part of the whole upper cover. The main board is two boards on top of each other, and the motor lies under the small port board.

- **Outside:** 76.2 x 157.8 x 7.6 mm, 195 g, USB-C, IP68. Colours: Black, Cream, Dark green, Lavender, Graphite, Lime.
- **Screen:** 6.6 inch OLED, 1080 x 2340, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 10 MP tele 3x; front 12 MP.
- **Chip:** QUORK SD8G2, 8 GB RAM. **Battery:** Li-ion pouch, 4700 mAh, 3.88 V (full 4.47 V), held by strong glue.
- **Opens from:** the back. **Screws:** 6 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 7 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.4 mm (fast-radio aerial, left side); 2 x PH000 3.5 mm (main board); 3 x PH000 1.9 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $7-19; Screen with display $48-101; Screen seal $0-0; Back glass with camera housing $7-19; Battery $9.5-24; Rear cameras $19-43; Front camera $7-17; Ear speaker $2.5-7; Loudspeaker with the lower cover $2.5-7; Round vibration motor $1-3.5; Small board with the charge port $5-12; Long cable to the charge port $1-5; Long aerial cable $1-5; Fast-radio aerial, left side $1-5; Fast-radio aerial, right side $1-5; Charging coil with its steel plate $2.5-7; Right button strip $1-5; SIM tray $1-2.5; SIM reader $1-2.5; Main board $48-96; Radio board $7-19; Steel shield over the main chips $0-1; Memory (RAM) chip $7-14.5; Storage chip $7-19; Power chip $2.5-7; Charging chip $1-3.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. battery.fullVolts: Taken over from the Milkyway 22. camera height: How far the lenses stand out is judged from pictures. board: Outline, plugs, the big shield and the parts beside it are measured; what lies under the shields and between the two boards is taken over from the Milkyway 22, because no source shows this board opened. price.new: From one launch article. wave_left: The real side aerial shares the screen cable; ours has a small plug of its own on the main board. vibration_motor: Taken over from the Milkyway 23; no source shows it. buttons_right: The real side keys touch the board with springs; ours has a small plug. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S265 S272; battery S273; board S273 S274; portBoard S275; vibration_motor S276

## Samwich Milkyway 23 (2023, model SW-23A)

Small and flat: a flat screen with thin equal borders and a small round camera hole at its top middle, and a flat matte glass back. The camera housing of the year before is gone: three equal round lenses stand straight out of the glass in a column, with a small round lamp beside the top one and a tiny light sensor hole under it. Under the back lie a steel plate with pale blue foil and four dark pads, and a black heat sheet that reaches down over the loudspeaker. The ear speaker is part of the whole upper cover. The main board is two boards on top of each other, and the motor lies under the small port board.

- **Outside:** 70.9 x 146.3 x 7.6 mm, 168 g, USB-C, IP68. Colours: Black, Cream, Dark green, Lavender, Graphite, Lime.
- **Screen:** 6.1 inch OLED, 1080 x 2340, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 10 MP tele 3x; front 12 MP.
- **Chip:** QUORK SD8G2, 8 GB RAM. **Battery:** Li-ion pouch, 3900 mAh, 3.88 V (full 4.47 V), held by strong glue.
- **Opens from:** the back. **Screws:** 6 x PH000 3.5 mm (charging coil with its steel plate); 5 x PH000 3.5 mm (ear speaker); 7 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.4 mm (fast-radio aerial, left side); 2 x PH000 3.5 mm (main board); 3 x PH000 1.9 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $6-16; Screen with display $40-84; Screen seal $0-0; Back glass with camera housing $6-16; Battery $8-20; Rear cameras $16-36; Front camera $6-14; Ear speaker $2-6; Loudspeaker with the lower cover $2-6; Round vibration motor $1-3; Small board with the charge port $4-10; Long cable to the charge port $1-4; Long aerial cable $1-4; Fast-radio aerial, left side $1-4; Fast-radio aerial, right side $1-4; Charging coil with its steel plate $2-6; Right button strip $1-4; SIM tray $1-2; SIM reader $1-2; Main board $40-80; Radio board $6-16; Steel shield over the main chips $0-1; Memory (RAM) chip $6-12; Storage chip $6-16; Power chip $2-6; Charging chip $1-3.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. battery.fullVolts: Taken over from the Milkyway 22. camera height: How far the lenses stand out is judged from pictures. board: Outline, plugs, the big shield and the parts beside it are measured; what lies under the shields and between the two boards is taken over from the Milkyway 22, because no source shows this board opened. wave_left: The real side aerial shares the screen cable; ours has a small plug of its own on the main board. vibration_motor: Seen under the port board in one photo; exact size and spot are a guess. buttons_right: The real side keys touch the board with springs; ours has a small plug. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S265 S266; battery S267; board S268 S269; portBoard S270; vibration_motor S271

## Samwich Milkyway 22 Ultra (2022, model SW-22C)

A big slab with nearly square corners. Screen and back glass both bend round the long edges. There is no camera housing: five round lenses of two sizes stand straight out of the matte back glass, with a small lamp between them. A pen sits in a slot at the bottom, its push button flush with the rim. Under the back lie a steel plate with pale blue foil, a black heat sheet with eight dark dots, and a plastic tube for the pen along one edge with the flat coil that charges it. The main board is two boards on top of each other; the ear speaker and the motor lie under it.

- **Outside:** 77.9 x 163.3 x 8.9 mm, 228 g, USB-C, IP68. Colours: Black, White, Dark green, Burgundy, Graphite, Sky blue, Red.
- **Screen:** 6.8 inch OLED, 1440 x 3088, 120 Hz. **Cameras:** 108 MP main, 12 MP ultrawide, 10 MP tele 3x, 10 MP folded tele 10x; front 40 MP.
- **Chip:** QUORK SD8G1, 8 GB RAM. **Battery:** Li-ion pouch, 5000 mAh, 3.88 V (full 4.45 V), held by strong glue.
- **Opens from:** the back. **Screws:** 5 x PH000 3.5 mm (charging coil with its steel plate); 3 x PH000 3.5 mm (upper cover with aerials); 6 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.5 mm (fast-radio aerial, left side); 1 x PH000 3.2 mm (ear speaker); 1 x PH000 1.6 mm (round vibration motor); 1 x PH000 3.5 mm (main board); 3 x PH000 2.2 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $7-19; Screen with display $48-101; Screen seal $0-0; Back glass with camera housing $7-19; Upper cover with aerials $1-3.5; Sensor plug cover $0.5-1.5; Battery $9.5-24; Rear cameras $19-43; Front camera $7-17; Ear speaker $2.5-7; Loudspeaker with the lower cover $2.5-7; Round vibration motor $1-3.5; Small board with the charge port $5-12; Long cable to the charge port $1-5; Long aerial cable $1-5; Fast-radio aerial, left side $1-5; Fast-radio aerial, right side $1-5; Charging coil with its steel plate $2.5-7; Right button strip $1-5; SIM tray $1-2.5; Pen $7-19; Charging coil for the pen $1-5; SIM reader $1-2.5; Main board $48-96; Radio board $7-19; Steel shield over the main chips $0-1; Memory (RAM) chip $7-14.5; Storage chip $7-19; Power chip $2.5-7; Charging chip $1-3.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. screws.motor: A small screw of our own; the real motor shares the ear speaker's bracket. battery.fullVolts: Taken over from the Milkyway 21 Ultra. pen: Slot and tube are measured; length, tip and side button of the pen are judged from pictures. chips: Places are measured on photos of the opened board; what the smaller chips do is our reading. camera height: How far the lenses stand out is judged from pictures. colours: Colour shades are judged from pictures. price: START VALUE.
- **Sources:** specs S257 S258; colours S259; battery S260; board S261 S262; portBoard S263; pen S264

## Samwich Milkyway 22 Plus (2022, model SW-22B)

The bigger brother of the Milkyway 22: a flat screen with thin equal borders and a small round camera hole at its top middle, a flat matte glass back with a cut-out corner. The metal camera housing there wraps round the edge into the rim, with three equal lenses in a column; the lamp is a small round lens in the back beside it. Under the back lie steel plates, a dark film with an amber cable for the finder aerial, and a black heat sheet that reaches down over the loudspeaker. The main board is two boards on top of each other, and the motor sits in the loudspeaker cover.

- **Outside:** 75.8 x 157.4 x 7.6 mm, 195 g, USB-C, IP68. Colours: Black, White, Dark green, Pink gold, Graphite, Sky blue, Violet, Cream.
- **Screen:** 6.6 inch OLED, 1080 x 2340, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 10 MP tele 3x; front 10 MP.
- **Chip:** QUORK SD8G1, 8 GB RAM. **Battery:** Li-ion pouch, 4500 mAh, 3.88 V (full 4.47 V), held by strong glue.
- **Opens from:** the back. **Screws:** 6 x PH000 3.5 mm (charging coil with its steel plate); 4 x PH000 3.5 mm (upper cover with aerials); 2 x PH000 2.9 mm (ear speaker); 7 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.5 mm (fast-radio aerial, left side); 1 x PH000 3.5 mm (main board); 3 x PH000 1.9 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $5.5-14.5; Screen with display $36-75.5; Screen seal $0-0; Back glass with camera housing $5.5-14.5; Upper cover with aerials $1-2.5; Battery $7-18; Rear cameras $14.5-32.5; Front camera $5.5-12.5; Ear speaker $2-5.5; Loudspeaker with the lower cover $2-5.5; Round vibration motor $1-2.5; Small board with the charge port $3.5-9; Long cable to the charge port $1-3.5; Long aerial cable $1-3.5; Fast-radio aerial, left side $1-3.5; Fast-radio aerial, right side $1-3.5; Charging coil with its steel plate $2-5.5; Right button strip $1-3.5; SIM tray $1-2; SIM reader $0.5-2; Main board $36-72; Radio board $5.5-14.5; Steel shield over the main chips $0-0.5; Memory (RAM) chip $5.5-11; Storage chip $5.5-14.5; Power chip $2-5.5; Charging chip $1-2.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. camera height: How far the housing stands out is judged from pictures. board: Outline, plugs and the large shield are measured; what lies under the shields and between the two boards is taken over from the Milkyway 22, because no source shows this board opened. front_camera: Place of its plug is a guess. vibration_motor: Our sources say it is built into the loudspeaker cover; its exact spot and that it can be lifted out are our guess. colours: Colour shades are judged from pictures. buttons: Height of the side keys is taken over from the Milkyway 22, moved up with the body. frame: The real rim is cut lower where the camera housing sits; ours runs on under it. The small window for the side aerial in the rim is left out. price: START VALUE.
- **Sources:** specs S252 S253; battery S254; board S255; portBoard S256

## Samwich Milkyway 22 (2022, model SW-22A)

Small, flat and even all round: a flat screen with thin equal borders and a small round camera hole at its top middle, and a flat matte glass back with a cut-out corner. The metal camera housing there wraps round the edge into the rim, with three equal lenses in a column; the lamp is a small round lens in the back beside it, with a tiny light sensor hole under it. Under the back lie a steel plate with pale blue foil and four dark pads, and a black heat sheet that reaches down over the loudspeaker. The main board is two boards on top of each other, and the motor sits in the loudspeaker cover.

- **Outside:** 70.6 x 146 x 7.6 mm, 168 g, USB-C, IP68. Colours: Black, White, Dark green, Pink gold, Graphite, Sky blue, Violet, Cream, Light purple.
- **Screen:** 6.1 inch OLED, 1080 x 2340, 120 Hz. **Cameras:** 50 MP main, 12 MP ultrawide, 10 MP tele 3x; front 10 MP.
- **Chip:** QUORK SD8G1, 8 GB RAM. **Battery:** Li-ion pouch, 3700 mAh, 3.88 V (full 4.47 V), held by strong glue.
- **Opens from:** the back. **Screws:** 6 x PH000 3.5 mm (charging coil with its steel plate); 4 x PH000 3.5 mm (upper cover with aerials); 2 x PH000 2.9 mm (ear speaker); 7 x PH000 3.5 mm (loudspeaker with the lower cover); 2 x PH000 3.4 mm (fast-radio aerial, left side); 1 x PH000 3.5 mm (main board); 3 x PH000 1.9 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $4.5-12; Screen with display $30-63; Screen seal $0-0; Back glass with camera housing $4.5-12; Upper cover with aerials $1-2.5; Battery $6-15; Rear cameras $12-27; Front camera $4.5-10.5; Ear speaker $1.5-4.5; Loudspeaker with the lower cover $1.5-4.5; Round vibration motor $1-2.5; Small board with the charge port $3-7.5; Long cable to the charge port $1-3; Long aerial cable $1-3; Fast-radio aerial, left side $1-3; Fast-radio aerial, right side $1-3; Charging coil with its steel plate $1.5-4.5; Right button strip $1-3; SIM tray $1-1.5; SIM reader $0.5-1.5; Main board $30-60; Radio board $4.5-12; Steel shield over the main chips $0-0.5; Memory (RAM) chip $4.5-9; Storage chip $4.5-12; Power chip $1.5-4.5; Charging chip $1-2.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. screws.wave_left: Length of the side aerial screws is a guess. camera height: How far the housing stands out is judged from pictures. vibration_motor: Our sources say it is built into the loudspeaker cover; its exact spot and that it can be lifted out are our guess. colours: Colour shades are judged from pictures. frame: The real rim is cut lower where the camera housing sits; ours runs on under it. The small window for the side aerial in the rim is left out. price: START VALUE.
- **Sources:** specs S245 S246; board S247 S248; battery S249; portBoard S250; motor S251

## Samwich Milkyway 21 Ultra (2021, model SW-21C)

The biggest of the Milkyway 21 family: a large screen with slightly curved long edges and a small round camera hole at its top middle, matte glass back with a cut-out corner. The metal camera housing there wraps round the edge into the rim and is wide enough for two columns: three equal large lenses, and beside them a smaller lens, the lamp and a dark laser window. Under the back lie a black heat sheet, steel plates with foil and a small green board with the lamp and the laser. The folded zoom camera lies on its side as a long steel box. The main board is two boards on top of each other.

- **Outside:** 75.6 x 165.1 x 8.9 mm, 227 g, USB-C, IP68. Colours: Black, Silver, Titanium grey, Navy blue, Brown.
- **Screen:** 6.8 inch OLED, 1440 x 3200, 120 Hz. **Cameras:** 108 MP main, 12 MP ultrawide, 10 MP tele 3x, 10 MP folded zoom 10x, laser distance meter; front 40 MP.
- **Chip:** QUORK SD88G, 12 GB RAM. **Battery:** Li-ion pouch, 5000 mAh, 3.88 V (full 4.45 V), held by strong glue.
- **Opens from:** the back. **Screws:** 5 x PH000 3.9 mm (charging coil with its steel plate); 4 x PH000 3.9 mm (ear speaker); 4 x PH000 3.9 mm (loudspeaker with the lower cover); 1 x PH000 3.5 mm (main board); 3 x PH000 2.2 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $6.5-17.5; Screen with display $44-92.5; Screen seal $0-0; Back glass with camera housing $6.5-17.5; Sensor plug cover $0.5-1.5; Battery $9-22; Rear cameras $17.5-39.5; Front camera $6.5-15.5; Ear speaker $2-6.5; Loudspeaker with the lower cover $2-6.5; Round vibration motor $1-3.5; Small board with the charge port $4.5-11; Long cable to the charge port $1-4.5; Long aerial cable $1-4.5; Charging coil with its steel plate $2-6.5; Right button strip $1-4.5; SIM tray $1-2; SIM reader $1-2; Main board $44-88; Radio board $6.5-17.5; Steel shield over the main chips $0-1; Memory (RAM) chip $6.5-13; Storage chip $6.5-17.5; Power chip $2-6.5; Charging chip $1-3.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. camera height: How far the housing stands out is judged from pictures. board: Chip positions come from photos of the American version of the board, plugs and shields from the international one; small differences are possible. digitizer: What the wide side cable goes to is read from the pen chip on the board, not from a labelled photo. vibration_motor: Which plug belongs to the motor is a guess. frame: The real rim is cut lower where the camera housing sits; ours runs on under it. price: START VALUE.
- **Sources:** specs S236 S237; board S238 S239; cameras S240; portBoard S241; loudspeaker S242; coil S243; earpiece S244

## Samwich Milkyway 21 Plus (2021, model SW-21B)

The bigger brother of the Milkyway 21: flat screen with a small round camera hole at its top middle, matte glass back with a cut-out corner. A shiny metal camera housing sits there and wraps round the edge into the rim, with three equal lenses in a column; the lamp is a small round lens in the back beside it. Under the back lie a steel plate with foil and a black heat sheet that reaches down over the loudspeaker, which sits in a flat steel box over the screen connector. The whole upper plastic cover is the ear speaker.

- **Outside:** 75.6 x 161.5 x 7.8 mm, 200 g, USB-C, IP68. Colours: Black, Silver, Violet with rose gold metal, Pink, Gold, Red.
- **Screen:** 6.7 inch OLED, 1080 x 2400, 120 Hz. **Cameras:** 12 MP main, 64 MP tele, 12 MP ultrawide; front 10 MP.
- **Chip:** QUORK SD88G, 8 GB RAM. **Battery:** Li-ion pouch, 4800 mAh, 3.88 V (full 4.47 V), held by strong glue.
- **Opens from:** the back. **Screws:** 5 x PH000 3.9 mm (charging coil with its steel plate); 7 x PH000 3.9 mm (ear speaker); 6 x PH000 3.9 mm (loudspeaker with the lower cover); 1 x PH000 3.9 mm (main board); 3 x PH000 2 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $5-13; Screen with display $32-67; Screen seal $0-0; Back glass with camera housing $5-13; Battery $6.5-16; Rear cameras $13-29; Front camera $5-11; Ear speaker $1.5-5; Loudspeaker with the lower cover $1.5-5; Round vibration motor $1-2.5; Small board with the charge port $3-8; Long cable to the charge port $1-3; Long aerial cable $1-3; Charging coil with its steel plate $1.5-5; Right button strip $1-3; SIM tray $1-1.5; SIM reader $0.5-1.5; Main board $32-64; Steel shield over the main chips $0-0.5; Memory (RAM) chip $5-9.5; Storage chip $5-13; Power chip $1.5-5; Charging chip $1-2.5.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. camera height: How far the housing stands out is judged from pictures. ram: Read through a web search summary only. board: Which chips lie under which shield is partly a guess: no source shows this board without its shields. The heat pad on the screen side speaks for the processor being there. frame: The real rim is cut lower where the camera housing sits; ours runs on under it. The small metal bracket at the top right edge of the real one is left out.
- **Sources:** specs S229 S230; board S231 S232; portBoard S233; loudspeaker S234; motor S235

## Samwich Milkyway 21 (2021, model SW-21A)

Small and light, with a flat screen and a small round camera hole at its top middle. The back is matte plastic with a cut-out corner: a shiny metal camera housing sits there and wraps round the edge into the rim, with three equal lenses in a column. The lamp is a small round lens in the back beside it. Under the back lie a steel plate and a black heat sheet that reaches down over the loudspeaker; the whole upper plastic cover is the ear speaker, and the card drawer goes in at the bottom.

- **Outside:** 71.2 x 151.7 x 7.9 mm, 169 g, USB-C, IP68. Colours: Grey, White, Violet with rose gold metal, Pink.
- **Screen:** 6.2 inch OLED, 1080 x 2400, 120 Hz. **Cameras:** 12 MP main, 64 MP tele, 12 MP ultrawide; front 10 MP.
- **Chip:** QUORK SD88G, 8 GB RAM. **Battery:** Li-ion pouch, 4000 mAh, 3.88 V (full 4.47 V), held by strong glue.
- **Opens from:** the back. **Screws:** 5 x PH000 4 mm (charging coil with its steel plate); 7 x PH000 4 mm (ear speaker); 6 x PH000 4 mm (loudspeaker with the lower cover); 2 x PH000 3.4 mm (fast-radio aerial, left side); 1 x PH000 3.4 mm (fast-radio aerial, right side); 1 x PH000 4 mm (main board); 3 x PH000 2 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $4-10.5; Screen with display $26-54.5; Screen seal $0-0; Back glass with camera housing $4-10.5; Battery $5-13; Rear cameras $10.5-23.5; Front camera $4-9; Ear speaker $1.5-4; Loudspeaker with the lower cover $1.5-4; Round vibration motor $0.5-2; Small board with the charge port $2.5-6.5; Long cable to the charge port $0.5-2.5; Long aerial cable $0.5-2.5; Fast-radio aerial, left side $0.5-2.5; Fast-radio aerial, right side $0.5-2.5; Charging coil with its steel plate $1.5-4; Right button strip $0.5-2.5; SIM tray $0.5-1.5; SIM reader $0.5-1.5; Main board $26-52; Steel shield over the main chips $0-0.5; Memory (RAM) chip $4-8; Storage chip $4-10.5; Power chip $1.5-4; Charging chip $0.5-2.
- **UNVERIFIED:** screws.port: Drawn shorter than the real ones because they end in the middle plate. screws.wave_left: Length of the side aerial screws is a guess. screws.wave_right: Length of the side aerial screws is a guess. camera height: How far the housing stands out is judged from pictures. board: Which chips lie under which shield is partly a guess: no source shows this board without its shields. frame: The real rim is cut lower where the camera housing sits; ours runs on under it.
- **Sources:** specs S224 S225; board S226 S227; portBoard S228

## Samwich Milkyway 20 Ultra (2020, model SW-20C)

The biggest and thickest of its year. Glass that curves into a thin polished metal rim, small round camera hole at the top middle of the screen. A very large black glass island on the back stands far out: two round lenses above each other, a square window with a steel frame under them for the folded zoom camera, the words ZOOM 100X, and beside them a lamp, a small sender window and a lens that measures distance. Inside a steel plate with a black heat sheet and the charging coil, two black plastic covers with printed aerials, a wide steel camera frame, a blue main board with its processor on the screen side, and a very big silver battery.

- **Outside:** 76 x 166.9 x 8.8 mm, 222 g, USB-C, IP68. Colours: Grey, Black.
- **Screen:** 6.9 inch OLED, 1440 x 3200, 120 Hz. **Cameras:** 108 MP main, 48 MP folded zoom, 12 MP ultrawide, distance camera; front 40 MP.
- **Chip:** QUORK SD65G, 12 GB RAM. **Battery:** Li-ion pouch, 5000 mAh, 3.86 V (full 4.4 V), held by strong glue.
- **Opens from:** the back. **Screws:** 5 x PH000 3.9 mm (charging coil with its steel plate); 4 x PH000 3.9 mm (upper cover with aerials); 5 x PH000 3.9 mm (loudspeaker with the lower cover); 2 x PH000 3.9 mm (fast-radio aerial, left side); 2 x PH000 3.9 mm (fast-radio aerial, right side); 2 x PH000 3.9 mm (main board); 3 x PH000 2.1 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $5-13; Screen with display $32-67; Screen seal $0-0; Back glass with camera housing $5-13; Upper cover with aerials $1-2.5; Battery $6.5-16; Rear cameras $13-29; Front camera $5-11; Ear speaker $1.5-5; Loudspeaker with the lower cover $1.5-5; Round vibration motor $1-2.5; Small board with the charge port $3-8; Long cable to the charge port $1-3; Long aerial cable $1-3; Fast-radio aerial, left side $1-3; Fast-radio aerial, right side $1-3; Fast-radio aerial on the main board $1-3; Charging coil with its steel plate $1.5-5; Right button strip $1-3; SIM tray $1-1.5; SIM reader $0.5-1.5; Main board $32-64; Steel shield over the main chips $0-0.5; Memory (RAM) chip $5-9.5; Storage chip $5-13; Power chip $1.5-5; Charging chip $1-2.5.
- **UNVERIFIED:** screws.port: The real ones are 3.4 mm long; ours are drawn shorter because they end in the middle plate. screws.wave_left: Length of the side aerial screws is a guess. screws.wave_right: Length of the side aerial screws is a guess. camera height: How far the island stands out is judged from pictures. board: The real board is a stack of two soldered together; ours is one board with parts on both sides. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S219 S220; board S221 S222; portBoard S223

## Samwich Milkyway 20 Plus (2020, model SW-20B)

The bigger brother of the Milkyway 20: slim and shiny, glass that curves into a thin polished metal rim, small round camera hole at the top middle of the screen. The black glass island on the back is wider: three lenses in a column, and next to them a lamp, a small sender window and a fourth lens that measures distance. Under the back glass lie a steel plate with a black heat sheet and the charging coil, two black plastic covers with printed aerials, a blue main board and a big silver battery. Three small aerials for very fast radio sit on both long sides and on top of the main board.

- **Outside:** 73.7 x 161.9 x 7.8 mm, 188 g, USB-C, IP68. Colours: Grey, Black, Sky blue, Deep blue, White, Red.
- **Screen:** 6.7 inch OLED, 1440 x 3200, 120 Hz. **Cameras:** 12 MP main, 64 MP tele, 12 MP ultrawide, distance camera; front 10 MP.
- **Chip:** QUORK SD65G, 8 GB RAM. **Battery:** Li-ion pouch, 4500 mAh, 3.86 V (full 4.4 V), held by strong glue.
- **Opens from:** the back. **Screws:** 6 x PH000 4 mm (charging coil with its steel plate); 3 x PH000 4 mm (upper cover with aerials); 5 x PH000 4 mm (loudspeaker with the lower cover); 2 x PH000 3.4 mm (fast-radio aerial, left side); 2 x PH000 3.4 mm (fast-radio aerial, right side); 2 x PH000 4/2.6 mm (main board); 3 x PH000 1.7 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $4-10.5; Screen with display $26-54.5; Screen seal $0-0; Back glass with camera housing $4-10.5; Upper cover with aerials $0.5-2; Battery $5-13; Rear cameras $10.5-23.5; Front camera $4-9; Ear speaker $1.5-4; Loudspeaker with the lower cover $1.5-4; Round vibration motor $0.5-2; Small board with the charge port $2.5-6.5; Long cable to the charge port $0.5-2.5; Long aerial cable $0.5-2.5; Fast-radio aerial, left side $0.5-2.5; Fast-radio aerial, right side $0.5-2.5; Fast-radio aerial on the main board $0.5-2.5; Charging coil with its steel plate $1.5-4; Right button strip $0.5-2.5; SIM tray $0.5-1.5; SIM reader $0.5-1.5; Main board $26-52; Steel shield over the main chips $0-0.5; Memory (RAM) chip $4-8; Storage chip $4-10.5; Power chip $1.5-4; Charging chip $0.5-2.
- **UNVERIFIED:** screws.port: The real ones are 3.4 mm long; ours are drawn shorter because they end in the middle plate. screws.board: One of the two holds the camera frame, as in the real one. The other is 3.4 mm long in the real one; ours is 2.6 mm so its tip stays in the plate. screws.wave_left: Length of the side aerial screws is a guess. screws.wave_right: Length of the side aerial screws is a guess. camera height: How far the island stands out is judged from pictures. chips: Chips under the steel shield follow the Milkyway 20. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S213 S214; board S215; battery S216; portBoard S217; earSpeaker S218

## Samwich Milkyway 20 (2020, model SW-20A)

Slim and shiny, with glass that curves into a thin polished metal rim on both long sides. The picture fills nearly the whole front; the front camera is a small round hole at the top middle. On the back a tall black glass island in the corner holds three lenses in a column and a lamp; the company word stands low on the back. Volume and power button on the right, the tray for SIM and memory card in the top edge. It opens from the back: a black heat sheet with the charging coil, two black plastic covers with printed aerials, a blue main board at the top, a big silver battery with three flat cables over it and a small blue board with the charge port at the bottom.

- **Outside:** 69.1 x 151.7 x 7.9 mm, 163 g, USB-C, IP68. Colours: Grey, Sky blue, Pink, White, Red.
- **Screen:** 6.2 inch OLED, 1440 x 3200, 120 Hz. **Cameras:** 12 MP main, 64 MP tele, 12 MP ultrawide; front 10 MP.
- **Chip:** QUORK SD65G, 8 GB RAM. **Battery:** Li-ion pouch, 4000 mAh, 3.86 V (full 4.4 V), held by strong glue.
- **Opens from:** the back. **Screws:** 5 x PH000 4 mm (charging coil with its steel plate); 4 x PH000 4 mm (upper cover with aerials); 5 x PH000 4 mm (loudspeaker with the lower cover); 2 x PH000 4/2.6 mm (main board); 3 x PH000 1.7 mm (small board with the charge port).
- **Parts:** Metal frame with middle plate $3.5-9; Screen with display $22-46; Screen seal $0-0; Back glass with camera housing $3.5-9; Upper cover with aerials $0.5-1.5; Battery $4.5-11; Rear cameras $9-20; Front camera $3.5-7.5; Ear speaker $1-3.5; Loudspeaker with the lower cover $1-3.5; Round vibration motor $0.5-1.5; Small board with the charge port $2-5.5; Long cable to the charge port $0.5-2; Long aerial cable $0.5-2; Charging coil with its steel plate $1-3.5; Right button strip $0.5-2; SIM tray $0.5-1; SIM reader $0.5-1; Main board $22-44; Steel shield over the main chips $0-0.5; Memory (RAM) chip $3.5-6.5; Storage chip $3.5-9; Power chip $1-3.5; Charging chip $0.5-1.5.
- **UNVERIFIED:** screws.port: The real ones are 3.4 mm long; ours are drawn shorter because they end in the middle plate. screws.board: One of the two holds the camera frame, as in the real one. The other is 3 mm long in the real one; ours is 2.6 mm so its tip stays in the plate. camera height: How far the island stands out is judged from pictures. chips: Which chip sits where on the screen side of the board is partly judged from pictures. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S202; board S203; coil S204; loudspeaker S205; portBoard S206; battery S207; cameras S208; earSpeaker S209; frontCamera S210; screen S211; simTray S212

## Mango Pulse 14 (2022, model MP14-A)

Flat metal sides with crisp edges and a shiny glass back in the same colour. A notch hangs into the picture at the top. A square camera island in the top left corner of the back holds two ringed lenses on a diagonal, a round lamp and a microphone. The charging port is the small old flat one. It opens from the back.

- **Outside:** 71.5 x 146.7 x 7.8 mm, 172 g, Pip, IP68. Colours: Midnight, Starlight, Blue, Purple, Red, Yellow.
- **Screen:** 6.1 inch OLED, 1170 x 2532, 60 Hz. **Cameras:** 12 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** PIT-15, 6 GB RAM. **Battery:** Li-ion pouch, 3279 mAh, 3.87 V (full 4.45 V), held by two pull strips.
- **Opens from:** the back. **Screws:** 2 x P2 6.8 mm (back glass with camera housing); 2 x TRI0 1.3 mm (board cover); 1 x TRI0 1 mm (middle cover); 2 x TRI0 1.3 mm (lower cover); 1 x TRI0 0.9 mm (sensor plug cover); 1 x TRI0 0.9 mm (screen plug cover); 5 x PH000 2.9 mm (main board); 3 x PH000 2.1 mm (rear cameras); 5 x PH000 1.4/1.1 mm (ear speaker); 4 x PH000 1.4/1.6 mm (loudspeaker); 3 x PH000 2.1 mm (vibration motor); 2 x PH000 1.5/1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $6-16; Screen with display $40-84; Screen seal $0-0; Back glass with camera housing $6-16; Board cover $0.5-1; Middle cover $0.5-1; Lower cover $0.5-1; Screen plug cover $0.5-1; Sensor plug cover $0.5-1; Battery pull strip x2 $0-0; Battery $8-20; Rear cameras $16-36; Front camera $6-14; Ear speaker $2-6; Loudspeaker $2-6; Vibration motor $2-4; Charge port with cable board $4-10; Wireless charging coil $2-6; Left button strip $1-4; Right button strip $1-4; SIM tray $1-2; SIM reader $1-2; Main board $40-80; Radio board $6-16; Memory (RAM) chip $6-12; Storage chip $6-16; Power chip $2-6; Charging chip $1-3.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs of 3.2 and 3.7 mm; ours are cross screws of 2.9 mm. screws.earpiece: The real one has a sixth screw. screws.loudspeaker: The real one also has a three-point screw of 1.2 mm. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S33; opening S34 S35; battery S36; board S37; cameras S38; speakers S39 S40; motor S40; chips S37

## Mango Pulse 14 Plus (2022, model MP14-J)

Large, with flat metal sides with crisp edges and a shiny glass back in the same colour. A notch hangs into the picture at the top. A square camera island in the top left corner of the back holds two ringed lenses on a diagonal, a round lamp and a microphone. The charging port is the small old flat one. It opens from the back.

- **Outside:** 78.1 x 160.8 x 7.8 mm, 203 g, Pip, IP68. Colours: Midnight, Starlight, Blue, Purple, Red, Yellow.
- **Screen:** 6.7 inch OLED, 1284 x 2778, 60 Hz. **Cameras:** 12 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** PIT-15, 6 GB RAM. **Battery:** Li-ion pouch, 4323 mAh, 3.86 V (full 4.45 V), held by two pull strips.
- **Opens from:** the back. **Screws:** 2 x P2 6.8 mm (back glass with camera housing); 2 x TRI0 1.2 mm (board cover); 1 x TRI0 1 mm (middle cover); 2 x TRI0 1.3 mm (lower cover); 1 x TRI0 1 mm (sensor plug cover); 1 x TRI0 0.8 mm (screen plug cover); 5 x PH000 2.9 mm (main board); 3 x PH000 2.1 mm (rear cameras); 5 x PH000 1.6/1.7 mm (ear speaker); 2 x PH000 1.5/1 mm (charge port with cable board); 4 x PH000 1.5/1.9 mm (loudspeaker); 4 x PH000 1.7/1.4/1.8 mm (vibration motor).
- **Parts:** Metal frame with middle plate $7-18.5; Screen with display $46-96.5; Screen seal $0-0; Back glass with camera housing $7-18.5; Board cover $0.5-1.5; Middle cover $0.5-1.5; Lower cover $0.5-1.5; Screen plug cover $0.5-1.5; Sensor plug cover $0.5-1.5; Battery pull strip x2 $0-0; Battery $9-23; Rear cameras $18.5-41.5; Front camera $7-16; Ear speaker $2.5-7; Loudspeaker $2.5-7; Vibration motor $2.5-4.5; Charge port with cable board $4.5-11.5; Wireless charging coil $2.5-7; Left button strip $1-4.5; Right button strip $1-4.5; SIM tray $1-2.5; SIM reader $1-2.5; Main board $46-92; Radio board $7-18.5; Memory (RAM) chip $7-14; Storage chip $7-18.5; Power chip $2.5-7; Charging chip $1-3.5.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs of 3.2 and 3.7 mm; ours are cross screws of 2.9 mm. screws.earpiece: The real one has eight screws of 1.1 to 2.1 mm. screws.loudspeaker: The real one also has a three-point screw of 1.2 mm. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S41; opening S42 S43; battery S44; board S37; cameras S45; speakers S46 S47; motor S47; chips S37

## Mango Pulse 15 (2023, model MP15-A)

Soft pastel phone with a matte glass back and metal sides in the same colour. A square camera island in the top left corner holds two ringed lenses on a diagonal, a small round lamp and a microphone. Power button on the right; a ring switch with an orange mark, two volume buttons and the SIM tray on the left. It opens from the back: the battery fills the middle, the narrow main board stands on the right, a steel camera housing sits in the corner.

- **Outside:** 71.6 x 147.6 x 7.8 mm, 171 g, USB-C, IP68. Colours: Pink, Yellow, Green, Blue, Black.
- **Screen:** 6.1 inch OLED, 1179 x 2556, 60 Hz. **Cameras:** 48 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** PIT-16, 6 GB RAM. **Battery:** Li-ion pouch, 3349 mAh, 3.87 V (full 4.46 V), held by two pull strips.
- **Opens from:** the back. **Screws:** 2 x P2 7.7 mm (back glass with camera housing); 2 x TRI0 1.3 mm (board cover); 1 x TRI0 0.9 mm (middle cover); 2 x TRI0 1.3 mm (lower cover); 1 x TRI0 0.9 mm (sensor plug cover); 1 x TRI0 0.9 mm (screen plug cover); 5 x PH000 2.9 mm (main board); 3 x PH000 2.3 mm (rear cameras); 5 x PH000 1.6/1.1 mm (ear speaker); 4 x PH000 1.6 mm (loudspeaker); 3 x PH000 1.9 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $8-21.5; Screen with display $54-113.5; Screen seal $0-0; Back glass with camera housing $8-21.5; Board cover $0.5-1.5; Middle cover $0.5-1.5; Lower cover $0.5-1.5; Screen plug cover $0.5-1.5; Sensor plug cover $0.5-1.5; Battery pull strip x2 $0-0; Battery $11-27; Rear cameras $21.5-48.5; Front camera $8-19; Ear speaker $2.5-8; Loudspeaker $2.5-8; Vibration motor $2.5-5.5; Charge port with cable board $5.5-13.5; Wireless charging coil $2.5-8; Left button strip $1.5-5.5; Right button strip $1.5-5.5; SIM tray $1.5-2.5; SIM reader $1-2.5; Main board $54-108; Radio board $8-21.5; Memory (RAM) chip $8-16; Storage chip $8-21.5; Power chip $2.5-8; Charging chip $1.5-4.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs of 2.9, 3.5 and 3.9 mm; ours are cross screws of 2.9 mm. screws.loudspeaker: The real one also has a three-point screw shared with a grounding clip. battery.volts: Usual value for this kind of cell. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S17; opening S18 S19; battery S20; board S21; cameras S22; speakers S21 S23; motor S24; chips S11

## Mango Pulse 15 Plus (2023, model MP15-J)

Large soft pastel phone with a matte glass back and metal sides in the same colour. A square camera island in the top left corner holds two ringed lenses on a diagonal, a small round lamp and a microphone. Power button on the right; a ring switch with an orange mark, two volume buttons and the SIM tray on the left. It opens from the back: the battery fills the middle, the narrow main board stands on the right, a steel camera housing sits in the corner. One long loudspeaker box runs along the bottom, with a square vibration motor above it.

- **Outside:** 77.8 x 160.9 x 7.8 mm, 201 g, USB-C, IP68. Colours: Pink, Yellow, Green, Blue, Black.
- **Screen:** 6.7 inch OLED, 1290 x 2796, 60 Hz. **Cameras:** 48 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** PIT-16, 6 GB RAM. **Battery:** Li-ion pouch, 4383 mAh, 3.87 V (full 4.46 V), held by two pull strips.
- **Opens from:** the back. **Screws:** 2 x P2 7.7 mm (back glass with camera housing); 2 x TRI0 1.3 mm (board cover); 1 x TRI0 0.9 mm (middle cover); 2 x TRI0 1.3 mm (lower cover); 1 x TRI0 0.9 mm (sensor plug cover); 1 x TRI0 0.9 mm (screen plug cover); 5 x PH000 2.9 mm (main board); 3 x PH000 2.2 mm (rear cameras); 5 x PH000 1.6 mm (ear speaker); 2 x PH000 1 mm (charge port with cable board); 4 x PH000 2/1.6 mm (loudspeaker); 4 x PH000 1.4/1.9/2.1 mm (vibration motor).
- **Parts:** Metal frame with middle plate $9.5-25; Screen with display $62-130; Screen seal $0-0; Back glass with camera housing $9.5-25; Board cover $0.5-2; Middle cover $0.5-2; Lower cover $0.5-2; Screen plug cover $0.5-2; Sensor plug cover $0.5-2; Battery pull strip x2 $0-0; Battery $12.5-31; Rear cameras $25-56; Front camera $9.5-21.5; Ear speaker $3-9.5; Loudspeaker $3-9.5; Vibration motor $3-6; Charge port with cable board $6-15.5; Wireless charging coil $3-9.5; Left button strip $1.5-6; Right button strip $1.5-6; SIM tray $1.5-3; SIM reader $1-3; Main board $62-124; Radio board $9.5-25; Memory (RAM) chip $9.5-18.5; Storage chip $9.5-25; Power chip $3-9.5; Charging chip $1.5-4.5.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs of 2.9, 3.5 and 3.9 mm; ours are cross screws of 2.9 mm. screws.loudspeaker: The real one also has a three-point screw shared with a grounding clip. battery.volts: Usual value for this kind of cell. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S25; opening S26 S27; battery S28; board S21; cameras S29; speakers S30 S31; motor S32; chips S11

## Mango Pulse 16 (2024, model MP16-A)

Strong colours: matte glass back, metal sides in the same colour, and a darker upright pill in the top left corner with two ringed lenses above each other. The round lamp sits beside the pill in the glass. Power button and a flat touch key for the camera on the right; a small action button, two volume buttons and the SIM tray on the left. It opens from the back.

- **Outside:** 71.6 x 147.6 x 7.8 mm, 170 g, USB-C, IP68. Colours: Ultramarine, Teal, Pink, White, Black.
- **Screen:** 6.1 inch OLED, 1179 x 2556, 60 Hz. **Cameras:** 48 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** PIT-18, 8 GB RAM. **Battery:** Li-ion pouch, 3561 mAh, 3.87 V (full 4.5 V), held by one glue sheet with a silver tab.
- **Opens from:** the back. **Screws:** 2 x P2 7.7 mm (back glass with camera housing); 4 x PH000 3.5/1.4/1 mm (board cover); 2 x TRI0 1 mm (middle cover); 2 x TRI0 1.3 mm (lower cover); 1 x TRI0 0.9 mm (sensor plug cover); 1 x TRI0 0.9 mm (screen plug cover); 5 x PH000 2.9 mm (main board); 3 x PH000 2.3/4.7/3.2 mm (rear cameras); 5 x PH000 2/1.4 mm (ear speaker); 4 x PH000 1.5/2/2.9 mm (loudspeaker); 4 x PH000 1.8/2.2/1.7 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $11.5-30.5; Screen with display $76-159.5; Screen seal $0-0; Back glass with camera housing $11.5-30.5; Board cover $1-2.5; Middle cover $1-2.5; Lower cover $1-2.5; Screen plug cover $1-2.5; Sensor plug cover $1-2.5; Battery pull strip $0-0; Battery $15-38; Rear cameras $30.5-68.5; Front camera $11.5-26.5; Ear speaker $4-11.5; Loudspeaker $4-11.5; Vibration motor $4-7.5; Charge port with cable board $7.5-19; Wireless charging coil $4-11.5; Left button strip $2-7.5; Right button strip $2-7.5; SIM tray $2-4; SIM reader $1.5-4; Main board $76-152; Radio board $11.5-30.5; Memory (RAM) chip $11.5-23; Storage chip $11.5-30.5; Power chip $4-11.5; Charging chip $2-5.5.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs; ours are cross screws of 2.9 mm. battery.heldBy: The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tab. screws.earpiece: The real one has a sixth screw. sim: Height of the SIM tray on the side is an estimate. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S48; opening S49 S50; battery S51; board S52; cameras S52; speakers S53 S54; motor S55; chips S52

## Mango Pulse 16 Plus (2024, model MP16-J)

Large, in strong colours: matte glass back, metal sides in the same colour, and a darker upright pill in the top left corner with two ringed lenses above each other. The round lamp sits beside the pill in the glass. Power button and a flat touch key for the camera on the right; a small action button, two volume buttons and the SIM tray on the left. It opens from the back.

- **Outside:** 77.8 x 160.9 x 7.8 mm, 199 g, USB-C, IP68. Colours: Ultramarine, Teal, Pink, White, Black.
- **Screen:** 6.7 inch OLED, 1290 x 2796, 60 Hz. **Cameras:** 48 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** PIT-18, 8 GB RAM. **Battery:** Li-ion pouch, 4674 mAh, 3.88 V (full 4.5 V), held by one glue sheet with a silver tab.
- **Opens from:** the back. **Screws:** 2 x P2 7.7 mm (back glass with camera housing); 4 x PH000 3.5/1.4/1 mm (board cover); 2 x TRI0 1.3 mm (middle cover); 2 x TRI0 1.3 mm (lower cover); 1 x TRI0 0.9 mm (sensor plug cover); 1 x TRI0 0.9 mm (screen plug cover); 5 x PH000 2.9 mm (main board); 3 x PH000 2.4/4.7/3.2 mm (rear cameras); 5 x PH000 2.1/1.7/1.35/2 mm (ear speaker); 4 x PH000 1.5/3 mm (loudspeaker); 4 x PH000 1.9/2.1/1.8 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $13-35; Screen with display $88-185; Screen seal $0-0; Back glass with camera housing $13-35; Board cover $1-2.5; Middle cover $1-2.5; Lower cover $1-2.5; Screen plug cover $1-2.5; Sensor plug cover $1-2.5; Battery pull strip $0-0; Battery $17.5-44; Rear cameras $35-79; Front camera $13-31; Ear speaker $4.5-13; Loudspeaker $4.5-13; Vibration motor $4.5-9; Charge port with cable board $9-22; Wireless charging coil $4.5-13; Left button strip $2-9; Right button strip $2-9; SIM tray $2-4.5; SIM reader $2-4.5; Main board $88-176; Radio board $13-35; Memory (RAM) chip $13-26.5; Storage chip $13-35; Power chip $4.5-13; Charging chip $2-6.5.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs; ours are cross screws of 2.9 mm. battery.heldBy: The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tab. screws.earpiece: The real one has seven screws. sim: Height of the SIM tray on the side is an estimate. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S56; opening S57 S58; battery S60; board S52; cameras S59; speakers S60 S61; motor S60; chips S52

## Mango Pulse 16e (2025, model MP16-S)

The plain, cheaper one: black or white, flat metal sides, matte glass back with a single big ringed lens alone in the top left corner, a tiny microphone hole and a small lamp beside it. A notch at the top of the picture. Power button on the right; a small action button, two volume buttons and the SIM tray on the left. It opens from the back: a long battery, a narrow board on the right, one camera in the corner, no ring of magnets.

- **Outside:** 71.5 x 146.7 x 7.8 mm, 167 g, USB-C, IP68. Colours: White, Black.
- **Screen:** 6.1 inch OLED, 1170 x 2532, 60 Hz. **Cameras:** 48 MP main; front 12 MP.
- **Chip:** PIT-18, 8 GB RAM. **Battery:** Li-ion pouch, 4005 mAh, 3.88 V (full 4.5 V), held by one glue sheet with a silver tab.
- **Opens from:** the back. **Screws:** 2 x P2 7.8 mm (back glass with camera housing); 2 x TRI0 1.3/1 mm (board cover); 1 x TRI0 1 mm (middle cover); 2 x TRI0 1.3 mm (lower cover); 1 x TRI0 0.9 mm (sensor plug cover); 1 x TRI0 0.9 mm (screen plug cover); 2 x PH000 1.5/1 mm (charge port with cable board); 5 x PH000 2.4 mm (main board); 3 x PH000 2.3/2.5 mm (rear cameras); 4 x PH000 1.5/1.6 mm (ear speaker); 4 x PH000 1.4/1.7 mm (loudspeaker); 3 x PH000 2.2/2.1 mm (vibration motor).
- **Parts:** Metal frame with middle plate $9-24; Screen with display $60-126; Screen seal $0-0; Back glass with camera housing $9-24; Board cover $0.5-2; Middle cover $0.5-2; Lower cover $0.5-2; Screen plug cover $0.5-2; Sensor plug cover $0.5-2; Battery pull strip $0-0; Battery $12-30; Rear cameras $24-54; Front camera $9-21; Ear speaker $3-9; Loudspeaker $3-9; Vibration motor $3-6; Charge port with cable board $6-15; Wireless charging coil $3-9; Left button strip $1.5-6; Right button strip $1.5-6; SIM tray $1.5-3; SIM reader $1-3; Main board $60-120; Radio board $9-24; Memory (RAM) chip $9-18; Storage chip $9-24; Power chip $3-9; Charging chip $1.5-4.5.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs; ours are cross screws of 2.4 mm. battery.heldBy: The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tab. screws.rear_camera: The real one has a fourth screw for a spacer under the camera cable. screws.loudspeaker: The real one also has a three-point screw. sim: Place of the SIM tray and its reader is an estimate. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S62; opening S63 S64; battery S65; board S66; cameras S66; speakers S67 S68; motor S69

## Mango Pulse 17 (2025, model MP17-A)

Soft colours and a picture that nearly fills the front: matte glass back, metal sides in the same colour, and a darker upright pill in the top left corner with two ringed lenses above each other. The round lamp sits beside the pill in the glass. Power button and a flat touch key for the camera on the right; a small action button, two volume buttons and the SIM tray on the left. It opens from the back.

- **Outside:** 71.5 x 149.6 x 8 mm, 177 g, USB-C, IP68. Colours: Lavender, Mist blue, Sage, White, Black.
- **Screen:** 6.3 inch OLED, 1206 x 2622, 120 Hz. **Cameras:** 48 MP main, 48 MP ultrawide; front 18 MP.
- **Chip:** PIT-19, 8 GB RAM. **Battery:** Li-ion pouch, 3692 mAh, 3.88 V (full 4.5 V), held by one glue sheet with a silver tab.
- **Opens from:** the back. **Screws:** 2 x P2 7.7 mm (back glass with camera housing); 4 x PH000 3.5/1.4/1 mm (board cover); 2 x TRI0 1 mm (middle cover); 2 x TRI0 1.3 mm (lower cover); 1 x TRI0 0.9 mm (sensor plug cover); 1 x TRI0 0.9 mm (screen plug cover); 5 x PH000 2.9 mm (main board); 3 x PH000 2.3/4.7/3.2 mm (rear cameras); 5 x PH000 2/1.4 mm (ear speaker); 4 x PH000 1.5/2/2.9 mm (loudspeaker); 4 x PH000 1.8/2.2/1.7 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $15.5-41.5; Screen with display $104-218.5; Screen seal $0-0; Back glass with camera housing $15.5-41.5; Board cover $1-3; Middle cover $1-3; Lower cover $1-3; Screen plug cover $1-3; Sensor plug cover $1-3; Battery pull strip $0-0; Battery $21-52; Rear cameras $41.5-93.5; Front camera $15.5-36.5; Ear speaker $5-15.5; Loudspeaker $5-15.5; Vibration motor $5-10.5; Charge port with cable board $10.5-26; Wireless charging coil $5-15.5; Left button strip $2.5-10.5; Right button strip $2.5-10.5; SIM tray $2.5-5; SIM reader $2-5; Main board $104-208; Radio board $15.5-41.5; Memory (RAM) chip $15.5-31; Storage chip $15.5-41.5; Power chip $5-15.5; Charging chip $2.5-8.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs; ours are cross screws of 2.9 mm. battery.heldBy: The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tab. screws.earpiece: The real one has a sixth screw. sim: Height of the SIM tray on the side is an estimate. positions: Only the outside, opening, battery and screen guides exist for the real one; the rest is taken over from the year before. price: START VALUE.
- **Sources:** specs S70; opening S71 S72; battery S73; board S52; cameras S52; speakers S53 S54; motor S55; chips S52

## Mango Pulse 17e (2026, model MP17-S)

The plain, cheaper one: soft pink, white or black, flat metal sides, matte glass back with a single big ringed lens alone in the top left corner, a tiny microphone hole and a small lamp beside it. A notch at the top of the picture. Power button on the right; a small action button, two volume buttons and the SIM tray on the left. It opens from the back: a long battery, a narrow board on the right, one camera in the corner, a ring of magnets in the back glass.

- **Outside:** 71.5 x 146.7 x 7.8 mm, 169 g, USB-C, IP68. Colours: Soft pink, White, Black.
- **Screen:** 6.1 inch OLED, 1170 x 2532, 60 Hz. **Cameras:** 48 MP main; front 12 MP.
- **Chip:** PIT-19, 8 GB RAM. **Battery:** Li-ion pouch, 4005 mAh, 3.88 V (full 4.5 V), held by one glue sheet with a silver tab.
- **Opens from:** the back. **Screws:** 2 x P2 7.8 mm (back glass with camera housing); 2 x TRI0 1.3/1 mm (board cover); 1 x TRI0 1 mm (middle cover); 2 x TRI0 1.3 mm (lower cover); 1 x TRI0 0.9 mm (sensor plug cover); 1 x TRI0 0.9 mm (screen plug cover); 2 x PH000 1.5/1 mm (charge port with cable board); 5 x PH000 2.4 mm (main board); 3 x PH000 2.3/2.5 mm (rear cameras); 4 x PH000 1.5/1.6 mm (ear speaker); 4 x PH000 1.4/1.7 mm (loudspeaker); 3 x PH000 2.2/2.1 mm (vibration motor).
- **Parts:** Metal frame with middle plate $12-32; Screen with display $80-168; Screen seal $0-0; Back glass with camera housing $12-32; Board cover $1-2.5; Middle cover $1-2.5; Lower cover $1-2.5; Screen plug cover $1-2.5; Sensor plug cover $1-2.5; Battery pull strip $0-0; Battery $16-40; Rear cameras $32-72; Front camera $12-28; Ear speaker $4-12; Loudspeaker $4-12; Vibration motor $4-8; Charge port with cable board $8-20; Wireless charging coil $4-12; Left button strip $2-8; Right button strip $2-8; SIM tray $2-4; SIM reader $1.5-4; Main board $80-160; Radio board $12-32; Memory (RAM) chip $12-24; Storage chip $12-32; Power chip $4-12; Charging chip $2-6.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs; ours are cross screws of 2.4 mm. battery.heldBy: The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tab. screws.rear_camera: The real one has a fourth screw for a spacer under the camera cable. screws.loudspeaker: The real one also has a three-point screw. sim: Place of the SIM tray and its reader is an estimate. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S74; opening S75 S76; battery S77; board S78; cameras S78; speakers S79 S80; motor S81

## Mango Pulse Air (2025, model MP17-P)

Startlingly thin: 5.6 mm, with polished metal sides that shine like a mirror. A raised glass bar runs across the whole top of the matte back, with one tall ringed lens at its left end and a small microphone hole and lamp at its right end. No SIM tray at all. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left. It opens from the back: board, camera and the only speaker sit in the top third, behind the glass bar; a wide, bare metal battery fills the rest.

- **Outside:** 74.7 x 156.2 x 5.6 mm, 165 g, USB-C, IP68. Colours: Space black, Cloud white, Pale gold, Sky blue.
- **Screen:** 6.5 inch OLED, 1260 x 2736, 120 Hz. **Cameras:** 48 MP main; front 18 MP.
- **Chip:** PIT-19, 12 GB RAM. **Battery:** Li-ion in a flat metal can, 3149 mAh, 3.89 V (full 4.5 V), held by two glue strips with silver tabs.
- **Opens from:** the back. **Screws:** 2 x P2 4.9 mm (back glass with camera housing); 3 x TRI0 1/1.1/3.2 mm (board cover); 3 x TRI0 1.1/2.8 mm (middle cover); 1 x TRI0 1.1 mm (screen plug cover); 5 x PH000 1.8 mm (main board); 3 x PH000 2/1.8 mm (rear cameras); 3 x PH000 1.4 mm (loudspeaker); 2 x PH000 1.4 mm (vibration motor); 2 x PH000 0.8 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $17-45; Screen with display $112-235; Screen seal $0-0; Back glass with camera housing $17-45; Board cover $1-3.5; Middle cover $1-3.5; Screen plug cover $1-3.5; Battery pull strip x2 $0-0; Battery $22.5-56; Rear cameras $45-101; Front camera $17-39; Loudspeaker $5.5-17; Vibration motor $5.5-11; Charge port with cable board $11-28; Wireless charging coil $5.5-17; Left button strip $3-11; Right button strip $3-11; Main board $112-224; Memory (RAM) chip $17-33.5; Storage chip $17-45; Power chip $5.5-17; Charging chip $3-8.5.
- **UNVERIFIED:** positions: Only the back glass, battery and screen guides exist for the real one: what lies under the battery and at the bottom is an estimate. screws.board: Number and length are estimates. screws.rear_camera: Lengths are estimates. screws.loudspeaker: Lengths are estimates. screws.vibration_motor: Lengths are estimates. battery.heldBy: The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tabs. battery.volts: Worked out from the energy printed on it. board: The real one has small extra boards for near-field radio and for the locator; ours has them on the main board. price: START VALUE.
- **Sources:** specs S82; opening S83 S84; battery S85; cameras S85; speakers S85; chips S86

## Mango Pulse 18 Pro (2026, model MP18-N)

A short dark cut-out for the front camera in the screen. A body milled from one piece of matte light metal with softly rounded back edges. A raised camera housing with large round corners runs across the full width of the back and is part of the body: three big ringed lenses with a mechanical iris in the main one, in a triangle on the left, a lamp, a tiny microphone and a dark depth sensor on the right. Below it a separate matte glass pane with the brand mark is let into the metal. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left; no SIM tray. The back pane comes off by itself with the charging coil; everything else is reached from the front, under a big steel battery tray.

- **Outside:** 71.9 x 150 x 8.8 mm, 211 g, USB-C, IP68. Colours: Black, Silver, Glacier blue, Burgundy.
- **Screen:** 6.3 inch OLED, 1206 x 2622, 120 Hz. **Cameras:** 48 MP main, 48 MP ultrawide, 48 MP 4x folded tele; front 18 MP.
- **Chip:** PIT-20N, 12 GB RAM. **Battery:** Li-ion in a steel tray, 4288 mAh, 3.9 V (full 4.5 V), held by thirteen screws.
- **Opens from:** the front. **Screws:** 2 x P2 7.5 mm (screen with display); 13 x PH000 5.7/3.5/3.7 mm (battery in its steel tray); 1 x PH000 1.2 mm (board cover); 1 x PH000 1.2 mm (lower cover); 1 x TRI0 1.2 mm (charging coil plug cover); 2 x PH000 2.6 mm (main board); 3 x PH000 4/4.4 mm (rear cameras); 5 x PH000 2.7/2/1.5 mm (loudspeaker); 2 x PH000 4 mm (vibration motor); 2 x PH000 1.5 mm (charge port with cable board); 3 x PH000 2.2 mm (ear speaker).
- **Parts:** Metal body with camera windows $48-115; Screen with display $192-403; Screen seal $0-0; Back glass pane $19-48; Board cover $2-6; Lower cover $2-6; Charging coil plug cover $2-6; Battery in its steel tray $38.5-96; Rear cameras $77-173; Front camera $29-67; Ear speaker $9.5-29; Loudspeaker $9.5-29; Vibration motor $9.5-19; Charge port with cable board $19-48; Wireless charging coil $9.5-29; Left button strip $5-19; Right button strip $5-19; Main board $192-384; Radio board $29-77; Memory (RAM) chip $29-57.5; Storage chip $29-77; Power chip $9.5-29; Charging chip $5-14.5.
- **UNVERIFIED:** screws.battery: The real ones have a six-lobe head of size 4IP; ours are cross screws. screws.loudspeaker: The real one has a sixth screw in the bottom edge. screws.vibration_motor: The real one also holds an antenna strip and a ground clip with five small screws. screws.port: The real one has about ten small screws; ours has two. screws.board: Length not found; ours are 2.6 mm. insides: Only the battery and glass repairs were documented when this was built; the parts under the tray follow the model of the year before. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S127; opening S128 S129; battery S130

## Mango Pulse 18 Pro Max (2026, model MP18-NJ)

The large one, with a short dark cut-out for the front camera in the screen. A body milled from one piece of matte light metal with softly rounded back edges. A raised camera housing with large round corners runs across the full width of the back and is part of the body: three big ringed lenses with a mechanical iris in the main one, in a triangle on the left, a lamp, a tiny microphone and a dark depth sensor on the right. Below it a separate matte glass pane with the brand mark is let into the metal. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left; no SIM tray. The back pane comes off by itself with the charging coil; everything else is reached from the front, under a big steel battery tray.

- **Outside:** 78 x 163.4 x 8.8 mm, 249 g, USB-C, IP68. Colours: Black, Silver, Glacier blue, Burgundy.
- **Screen:** 6.9 inch OLED, 1320 x 2868, 120 Hz. **Cameras:** 48 MP main, 48 MP ultrawide, 48 MP 4x folded tele; front 18 MP.
- **Chip:** PIT-20N, 12 GB RAM. **Battery:** Li-ion in a steel tray, 5567 mAh, 3.9 V (full 4.5 V), held by fourteen screws.
- **Opens from:** the front. **Screws:** 2 x P2 7.5 mm (screen with display); 14 x PH000 5.7/3.5/3.7 mm (battery in its steel tray); 1 x PH000 1.2 mm (board cover); 1 x PH000 1.2 mm (lower cover); 1 x TRI0 1.2 mm (charging coil plug cover); 2 x PH000 2.6 mm (main board); 3 x PH000 4/4.4 mm (rear cameras); 5 x PH000 2.7/2/1.5 mm (loudspeaker); 2 x PH000 4 mm (vibration motor); 2 x PH000 1.5 mm (charge port with cable board); 3 x PH000 2.4/2.1 mm (ear speaker).
- **Parts:** Metal body with camera windows $52-125; Screen with display $208-437; Screen seal $0-0; Back glass pane $21-52; Board cover $2-6; Lower cover $2-6; Charging coil plug cover $2-6; Battery in its steel tray $41.5-104; Rear cameras $83-187; Front camera $31-73; Ear speaker $10.5-31; Loudspeaker $10.5-31; Vibration motor $10.5-21; Charge port with cable board $21-52; Wireless charging coil $10.5-31; Left button strip $5-21; Right button strip $5-21; Main board $208-416; Radio board $31-83; Memory (RAM) chip $31-62.5; Storage chip $31-83; Power chip $10.5-31; Charging chip $5-15.5.
- **UNVERIFIED:** screws.battery: The real ones have a six-lobe head of size 4IP; ours are cross screws. screws.loudspeaker: The real one has a sixth screw in the bottom edge. screws.vibration_motor: The real one also holds an antenna strip and a ground clip with five small screws. screws.port: The real one has about ten small screws; ours has two. screws.board: Length not found; ours are 2.6 mm. insides: Only the battery and glass repairs were documented when this was built; the parts under the tray follow the model of the year before. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S131; opening S132; battery S133

## Mango Pulse 17 Pro (2025, model MP17-N)

A body milled from one piece of matte light metal with softly rounded back edges. A raised camera housing with large round corners runs across the full width of the back and is part of the body: three big ringed lenses in a triangle on the left, a lamp, a tiny microphone and a dark depth sensor on the right. Below it a separate matte glass pane with the brand mark is let into the metal. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left; no SIM tray. The back pane comes off by itself with the charging coil; everything else is reached from the front, under a big steel battery tray.

- **Outside:** 71.9 x 150 x 8.8 mm, 206 g, USB-C, IP68. Colours: Silver, Bright orange, Deep blue.
- **Screen:** 6.3 inch OLED, 1206 x 2622, 120 Hz. **Cameras:** 48 MP main, 48 MP ultrawide, 48 MP 4x folded tele; front 18 MP.
- **Chip:** PIT-19N, 12 GB RAM. **Battery:** Li-ion in a steel tray, 4252 mAh, 3.9 V (full 4.5 V), held by fourteen screws.
- **Opens from:** the front. **Screws:** 2 x P2 7.5 mm (screen with display); 14 x PH000 7.5/5.9/3.4/2.3/3.7 mm (battery in its steel tray); 1 x PH000 1.4 mm (board cover); 1 x PH000 1.3 mm (lower cover); 1 x TRI0 1 mm (charging coil plug cover); 2 x PH000 2.6 mm (main board); 3 x PH000 4/4.4 mm (rear cameras); 3 x PH000 2.2 mm (ear speaker); 5 x PH000 2.7/2/1.5 mm (loudspeaker); 2 x PH000 4 mm (vibration motor); 2 x PH000 1.5 mm (charge port with cable board).
- **Parts:** Metal body with camera windows $39-93.5; Screen with display $156-327.5; Screen seal $0-0; Back glass pane $15.5-39; Board cover $1.5-4.5; Lower cover $1.5-4.5; Charging coil plug cover $1.5-4.5; Battery in its steel tray $31-78; Rear cameras $62.5-140.5; Front camera $23.5-54.5; Ear speaker $8-23.5; Loudspeaker $8-23.5; Vibration motor $8-15.5; Charge port with cable board $15.5-39; Wireless charging coil $8-23.5; Left button strip $4-15.5; Right button strip $4-15.5; Main board $156-312; Radio board $23.5-62.5; Memory (RAM) chip $23.5-47; Storage chip $23.5-62.5; Power chip $8-23.5; Charging chip $4-11.5.
- **UNVERIFIED:** screws.battery: The real ones have a six-lobe head of size 4IP; ours are cross screws. screws.loudspeaker: The real one has a sixth screw in the bottom edge. screws.vibration_motor: The real one also holds an antenna strip and a ground clip with five small screws. screws.port: The real one has about ten small screws; ours has two. screws.board: Length not found; ours are 2.6 mm. covers: The real one has four more small plug covers with one screw each. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S107; opening S108 S110; battery S109; board S111; cameras S112 S113; speakers S114 S115; motor S116; port S117; chips S118

## Mango Pulse 17 Pro Max (2025, model MP17-NJ)

The large one: a body milled from one piece of matte light metal with softly rounded back edges. A raised camera housing with large round corners runs across the full width of the back and is part of the body: three big ringed lenses in a triangle on the left, a lamp, a tiny microphone and a dark depth sensor on the right. Below it a separate matte glass pane with the brand mark is let into the metal. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left; no SIM tray. The back pane comes off by itself with the charging coil; everything else is reached from the front, under a big steel battery tray.

- **Outside:** 78 x 163.4 x 8.8 mm, 233 g, USB-C, IP68. Colours: Silver, Bright orange, Deep blue.
- **Screen:** 6.9 inch OLED, 1320 x 2868, 120 Hz. **Cameras:** 48 MP main, 48 MP ultrawide, 48 MP 4x folded tele; front 18 MP.
- **Chip:** PIT-19N, 12 GB RAM. **Battery:** Li-ion in a steel tray, 5088 mAh, 3.9 V (full 4.5 V), held by fifteen screws.
- **Opens from:** the front. **Screws:** 2 x P2 7.5 mm (screen with display); 15 x PH000 7.5/5.9/3.5/2.4/3.7 mm (battery in its steel tray); 1 x PH000 1.2 mm (board cover); 1 x PH000 1.2 mm (lower cover); 1 x TRI0 1 mm (charging coil plug cover); 2 x PH000 2.6 mm (main board); 3 x PH000 4/4.4 mm (rear cameras); 3 x PH000 2.4/2.1 mm (ear speaker); 5 x PH000 2.7/2/1.5 mm (loudspeaker); 2 x PH000 4 mm (vibration motor); 2 x PH000 1.5 mm (charge port with cable board).
- **Parts:** Metal body with camera windows $43-103; Screen with display $172-361; Screen seal $0-0; Back glass pane $17-43; Board cover $1.5-5; Lower cover $1.5-5; Charging coil plug cover $1.5-5; Battery in its steel tray $34.5-86; Rear cameras $69-155; Front camera $26-60; Ear speaker $8.5-26; Loudspeaker $8.5-26; Vibration motor $8.5-17; Charge port with cable board $17-43; Wireless charging coil $8.5-26; Left button strip $4.5-17; Right button strip $4.5-17; Main board $172-344; Radio board $26-69; Memory (RAM) chip $26-51.5; Storage chip $26-69; Power chip $8.5-26; Charging chip $4.5-13.
- **UNVERIFIED:** screws.battery: The real ones have a six-lobe head of size 4IP; ours are cross screws. screws.loudspeaker: The real one has a sixth screw in the bottom edge. screws.vibration_motor: The real one also holds an antenna strip and a ground clip with five small screws. screws.port: The real one has about ten small screws; ours has two. screws.board: Length not found; ours are 2.6 mm. covers: The real one has four more small plug covers with one screw each. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S119; battery S120; board S121; cameras S122; speakers S123 S124; motor S125; port S126

## Mango Pulse 16 Pro (2024, model MP16-N)

Flat screen in very thin black edges, flat matte metal sides, matte glass back in the same quiet colour. A raised square camera island in the top left corner: two big ringed lenses above each other, the third beside them, a lamp above it and a dark depth sensor below it. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left; no SIM tray. It opens from the back: a pale steel block holds all three cameras, a tall board runs down the right side and the battery has a foot under it.

- **Outside:** 71.5 x 149.6 x 8.3 mm, 199 g, USB-C, IP68. Colours: Coal black, Chalk white, Raw metal, Dune.
- **Screen:** 6.3 inch OLED, 1206 x 2622, 120 Hz. **Cameras:** 48 MP main, 48 MP ultrawide, 12 MP 5x folded tele; front 12 MP.
- **Chip:** PIT-18N, 8 GB RAM. **Battery:** Li-ion in a metal can, L-shaped, 3582 mAh, 3.88 V (full 4.5 V), held by three pull strips.
- **Opens from:** the back. **Screws:** 2 x P2 7.4 mm (back glass with camera housing); 4 x TRI0 1.2/1.6/1 mm (board cover); 3 x TRI0 1.2/1 mm (lower cover); 1 x TRI0 1.3 mm (sensor plug cover); 1 x TRI0 1.3 mm (screen plug cover); 4 x PH000 2.9 mm (main board); 2 x PH000 2.9/3.8 mm (rear cameras); 5 x PH000 1.8/1.2 mm (ear speaker); 4 x PH000 1.6/2/1.3 mm (loudspeaker); 2 x PH000 1.9/1.7 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $14.5-38.5; Screen with display $96-201.5; Screen seal $0-0; Back glass with camera housing $14.5-38.5; Board cover $1-3; Lower cover $1-3; Screen plug cover $1-3; Sensor plug cover $1-3; Battery pull strip x3 $0-0; Battery $19-48; Rear cameras $38.5-86.5; Front camera $14.5-33.5; Ear speaker $5-14.5; Loudspeaker $5-14.5; Vibration motor $5-9.5; Charge port with cable board $9.5-24; Wireless charging coil $5-14.5; Left button strip $2.5-9.5; Right button strip $2.5-9.5; Main board $96-192; Radio board $14.5-38.5; Memory (RAM) chip $14.5-29; Storage chip $14.5-38.5; Power chip $5-14.5; Charging chip $2.5-7.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs of 3.4 to 4.5 mm; ours are cross screws of 2.9 mm. screws.earpiece: The real one has a sixth screw. screws.vibration_motor: The real one also has a steel cover with three screws. depthSensor: In the real one it comes out by itself with two screws; in ours it stays in the frame. positions: Measured from repair photos, about 1 mm accurate. price: START VALUE.
- **Sources:** specs S87; opening S88 S89; battery S90; board S91; cameras S92; speakers S90 S91; motor S90

## Mango Pulse 16 Pro Max (2024, model MP16-NJ)

The Pulse 16 Pro grown by 6 mm in width and 13 mm in height: the same very thin black edges, flat matte metal sides, quiet matte glass back and square island with three big ringed lenses. The touch key for the camera sits low on the right side. Inside, the battery is a black pouch here instead of a metal can, with a taller foot that reaches up to the same narrow main board.

- **Outside:** 77.6 x 163 x 8.3 mm, 227 g, USB-C, IP68. Colours: Coal black, Chalk white, Raw metal, Dune.
- **Screen:** 6.9 inch OLED, 1320 x 2868, 120 Hz. **Cameras:** 48 MP main, 48 MP ultrawide, 12 MP 5x folded tele; front 12 MP.
- **Chip:** PIT-18N, 8 GB RAM. **Battery:** Li-ion pouch, L-shaped, 4685 mAh, 3.88 V (full 4.5 V), held by three pull strips.
- **Opens from:** the back. **Screws:** 2 x P2 7.4 mm (back glass with camera housing); 4 x TRI0 1.3/1 mm (board cover); 3 x TRI0 1.3/1 mm (lower cover); 1 x TRI0 1.3 mm (sensor plug cover); 1 x TRI0 1.3 mm (screen plug cover); 4 x PH000 2.9 mm (main board); 2 x PH000 2.9 mm (rear cameras); 5 x PH000 2.4/1.6/1.3 mm (ear speaker); 4 x PH000 1.7/2.9/1.5/1.3 mm (loudspeaker); 2 x PH000 2.1/1.3 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $17.5-47; Screen with display $118-248; Screen seal $0-0; Back glass with camera housing $17.5-47; Board cover $1-3.5; Lower cover $1-3.5; Screen plug cover $1-3.5; Sensor plug cover $1-3.5; Battery pull strip x3 $0-0; Battery $23.5-59; Rear cameras $47-106; Front camera $17.5-41.5; Ear speaker $6-17.5; Loudspeaker $6-17.5; Vibration motor $6-12; Charge port with cable board $12-29.5; Wireless charging coil $6-17.5; Left button strip $3-12; Right button strip $3-12; Main board $118-236; Radio board $17.5-47; Memory (RAM) chip $17.5-35.5; Storage chip $17.5-47; Power chip $6-17.5; Charging chip $3-9.
- **UNVERIFIED:** screws.board: The real ones are hexagon standoffs of 3.4 to 4.5 mm; ours are cross screws of 2.9 mm. screws.loudspeaker: One of the real ones is a 4.1 mm hexagon standoff; ours is a 2.9 mm cross screw. screws.earpiece: The real one has a sixth screw. positions: Same places as in the smaller phone, moved with the edges. price: START VALUE.
- **Sources:** specs S93; opening S94; battery S95; board S96; cameras S97; speakers S95 S96; motor S95

## Mango Pulse 12 mini (2020, model MP12-B)

The first small one, easy to hold in one hand. Flat matte metal sides with crisp edges and a glossy glass back in the same colour. A wide black notch at the top of the screen with the ear speaker slit in its middle and the front camera beside it. A raised square island in the top left corner with two ringed lenses one above the other. A silent switch and two volume buttons on the left with the SIM tray low below them, the power button on the right, the old narrow port at the bottom. It opens from the front.

- **Outside:** 64.2 x 131.5 x 7.4 mm, 135 g, Pip, IP68. Colours: Black, White, Red, Green, Blue, Purple.
- **Screen:** 5.4 inch OLED, 1080 x 2340, 60 Hz. **Cameras:** 12 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** PIT-14, 4 GB RAM. **Battery:** Li-ion pouch, 2227 mAh, 3.85 V (full 4.45 V), held by five pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 6.7 mm (screen with display); 5 x TRI0 1 mm (board cover); 1 x TRI0 1.25 mm (lower cover); 2 x PH000 1.6 mm (steel cover over the rear cameras); 2 x PH000 2.6 mm (main board); 4 x PH000 1.6/1.8/1.1 mm (ear speaker with light sensor, on the back of the screen); 4 x PH000 1.5 mm (loudspeaker); 2 x PH000 1 mm (charge port with cable board); 3 x PH000 1.3/2.1/1.6 mm (vibration motor).
- **Parts:** Metal frame with middle plate $3-7.5; Screen with display $19-40; Screen seal $0-0; Back glass with camera housing $3-7.5; Board cover $0-0.5; Lower cover $0-0.5; Steel cover over the rear cameras $0-0.5; Battery pull strip x5 $0-0; Battery $4-9.5; Rear cameras $7.5-17; Front camera $3-6.5; Ear speaker with light sensor, on the back of the screen $1-3; Loudspeaker $1-3; Vibration motor $1-2; Charge port with cable board $2-5; Wireless charging coil $1-3; Left button strip $0.5-2; Right button strip $0.5-2; SIM tray $0.5-1; SIM reader $0.5-1; Main board $19-38; Radio board $3-7.5; Memory (RAM) chip $3-5.5; Storage chip $3-7.5; Power chip $1-3; Charging chip $0.5-1.5.
- **UNVERIFIED:** screws.board: No source gave their length. screws.vibration_motor: The real one also has a 3 mm hexagon standoff. battery.fullVolts: Usual value for this kind of cell. price: START VALUE.
- **Sources:** specs S192; opening S193; battery S194 S201; cover S194; earSpeaker S195; frontCamera S196; speakers S197; cameras S198; simReader S200; motor S199; positions S200 S201

## Mango Pulse 12 (2020, model MP12-A)

Flat matte metal sides with crisp edges and a glossy glass back in the same colour. A wide black notch at the top of the screen with the ear speaker slit in its middle and the front camera beside it. A raised square island in the top left corner with two ringed lenses one above the other. A silent switch and two volume buttons on the left with the SIM tray low below them, the power button on the right, the old narrow port at the bottom. It opens from the front.

- **Outside:** 71.5 x 146.7 x 7.4 mm, 164 g, Pip, IP68. Colours: Black, White, Red, Green, Blue, Purple.
- **Screen:** 6.1 inch OLED, 1170 x 2532, 60 Hz. **Cameras:** 12 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** PIT-14, 4 GB RAM. **Battery:** Li-ion pouch, 2815 mAh, 3.83 V (full 4.4 V), held by four pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 6.75 mm (screen with display); 4 x TRI0 1.1/1.4 mm (board cover); 2 x TRI0 1.1 mm (lower cover); 5 x TRI0 1.6/1.7 mm (steel cover over the rear cameras); 2 x PH000 2.6 mm (main board); 4 x PH000 1.4/1.7/1.2 mm (ear speaker with light sensor, on the back of the screen); 4 x PH000 1.6 mm (loudspeaker); 3 x PH000 2.8/1.8 mm (vibration motor); 3 x TRI0 1.4/1.1 mm (sim reader); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $3.5-9; Screen with display $23-48.5; Screen seal $0-0; Back glass with camera housing $3.5-9; Board cover $0-0.5; Lower cover $0-0.5; Steel cover over the rear cameras $0-0.5; Battery pull strip x4 $0-0; Battery $4.5-11.5; Rear cameras $9-20.5; Front camera $3.5-8; Ear speaker with light sensor, on the back of the screen $1-3.5; Loudspeaker $1-3.5; Vibration motor $1-2.5; Charge port with cable board $2.5-6; Wireless charging coil $1-3.5; Left button strip $0.5-2.5; Right button strip $0.5-2.5; SIM tray $0.5-1; SIM reader $0.5-1; Main board $23-46; Radio board $3.5-9; Memory (RAM) chip $3.5-7; Storage chip $3.5-9; Power chip $1-3.5; Charging chip $0.5-1.5.
- **UNVERIFIED:** screws.board: No source gave their length. screws.sim_reader: The real one also has a 2.8 mm hexagon standoff and a small cover over its plug. screws.vibration_motor: Two of the real ones are hexagon standoffs. battery.fullVolts: Usual value for this kind of cell. price: START VALUE.
- **Sources:** specs S163; opening S164; battery S165; cover S165; earSpeaker S164 S166; frontCamera S167; speakers S168; cameras S169 S172; simReader S170; motor S171; positions S172

## Mango Pulse 12 Pro (2020, model MP12-N)

Flat sides of polished steel with crisp edges and a matte glass back in the same colour. A wide black notch at the top of the screen with the ear speaker slit in its middle and the front camera beside it. A raised square island in the top left corner with three ringed lenses, a lamp and a dark depth sensor. A silent switch and two volume buttons on the left with the SIM tray low below them, the power button on the right, the old narrow port at the bottom. It opens from the front.

- **Outside:** 71.5 x 146.7 x 7.4 mm, 189 g, Pip, IP68. Colours: Graphite, Silver, Gold, Ocean blue.
- **Screen:** 6.1 inch OLED, 1170 x 2532, 60 Hz. **Cameras:** 12 MP main, 12 MP ultrawide, 12 MP 2x tele; front 12 MP.
- **Chip:** PIT-14, 6 GB RAM. **Battery:** Li-ion pouch, 2815 mAh, 3.83 V (full 4.4 V), held by four pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 6.75 mm (screen with display); 4 x TRI0 1.1/1.4 mm (board cover); 2 x TRI0 1.1 mm (lower cover); 2 x PH000 2.6 mm (main board); 4 x PH000 1.4/1.7/1.2 mm (ear speaker with light sensor, on the back of the screen); 4 x PH000 1.6 mm (loudspeaker); 3 x PH000 2.8/1.8 mm (vibration motor); 3 x TRI0 1.4/1.1 mm (sim reader); 2 x PH000 1 mm (charge port with cable board); 4 x TRI0 1.6/1.4 mm (steel cover over the rear cameras).
- **Parts:** Metal frame with middle plate $4.5-12.5; Screen with display $31-65; Screen seal $0-0; Back glass with camera housing $4.5-12.5; Board cover $0.5-1; Lower cover $0.5-1; Steel cover over the rear cameras $0.5-1; Battery pull strip x4 $0-0; Battery $6-15.5; Rear cameras $12.5-28; Front camera $4.5-11; Ear speaker with light sensor, on the back of the screen $1.5-4.5; Loudspeaker $1.5-4.5; Vibration motor $1.5-3; Charge port with cable board $3-8; Wireless charging coil $1.5-4.5; Left button strip $1-3; Right button strip $1-3; SIM tray $1-1.5; SIM reader $0.5-1.5; Main board $31-62; Radio board $4.5-12.5; Memory (RAM) chip $4.5-9.5; Storage chip $4.5-12.5; Power chip $1.5-4.5; Charging chip $1-2.5.
- **UNVERIFIED:** screws.board: No source gave their length. screws.sim_reader: The real one also has a 2.8 mm hexagon standoff and a small cover over its plug. screws.vibration_motor: Two of the real ones are hexagon standoffs. battery.fullVolts: Usual value for this kind of cell. price: START VALUE.
- **Sources:** specs S173; opening S174; battery S175; cover S175; earSpeaker S176; frontCamera S177; speakers S178; cameras S179; simReader S180; motor S181; positions S172

## Mango Pulse 12 Pro Max (2020, model MP12-NJ)

The large and heavy one. Flat sides of polished steel with crisp edges and a matte glass back in the same colour. A wide black notch at the top of the screen with the ear speaker slit in its middle and the front camera beside it. A raised square island in the top left corner with three ringed lenses, a lamp and a dark depth sensor. A silent switch and two volume buttons on the left with the SIM tray low below them, the power button on the right, the old narrow port at the bottom. It opens from the front.

- **Outside:** 78.1 x 160.8 x 7.4 mm, 228 g, Pip, IP68. Colours: Graphite, Silver, Gold, Ocean blue.
- **Screen:** 6.7 inch OLED, 1284 x 2778, 60 Hz. **Cameras:** 12 MP main, 12 MP ultrawide, 12 MP 2.5x tele; front 12 MP.
- **Chip:** PIT-14, 6 GB RAM. **Battery:** Li-ion pouch, L-shaped, 3687 mAh, 3.83 V (full 4.45 V), held by four pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 6.7 mm (screen with display); 4 x TRI0 1.1 mm (board cover); 4 x TRI0 1.1 mm (lower cover); 5 x TRI0 1.5 mm (steel cover over the rear cameras); 2 x PH000 2.6 mm (main board); 4 x PH000 1.3/1.8/1.1 mm (ear speaker with light sensor, on the back of the screen); 4 x PH000 1.4 mm (loudspeaker); 3 x PH000 2.8/1.4 mm (vibration motor); 2 x TRI0 1.1/3.8 mm (sim reader); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $6-16; Screen with display $40-84; Screen seal $0-0; Back glass with camera housing $6-16; Board cover $0.5-1; Lower cover $0.5-1; Steel cover over the rear cameras $0.5-1; Battery pull strip x4 $0-0; Battery $8-20; Rear cameras $16-36; Front camera $6-14; Ear speaker with light sensor, on the back of the screen $2-6; Loudspeaker $2-6; Vibration motor $2-4; Charge port with cable board $4-10; Wireless charging coil $2-6; Left button strip $1-4; Right button strip $1-4; SIM tray $1-2; SIM reader $1-2; Main board $40-80; Radio board $6-16; Memory (RAM) chip $6-12; Storage chip $6-16; Power chip $2-6; Charging chip $1-3.
- **UNVERIFIED:** screws.board: No source gave their length. screws.sim_reader: The long one of the real pair is a hexagon standoff. screws.vibration_motor: Two of the real ones are hexagon standoffs, and it sits under a small plastic cover. price: START VALUE.
- **Sources:** specs S182; opening S183; battery S184 S191; cover S184; earSpeaker S185; frontCamera S186; speakers S187; cameras S188; simReader S189; motor S190; positions S191; board S191

## Mango Pulse 13 mini (2021, model MP13-B)

The small one: hardly bigger than a playing card case. Flat matte metal sides with crisp edges and a glossy glass back in the same colour. A black notch at the top of the screen holds the front camera. A raised square island in the top left corner with two ringed lenses set on a diagonal. A silent switch, two volume buttons and the SIM tray on the left, the power button on the right, the old narrow port at the bottom. It opens from the front.

- **Outside:** 64.2 x 131.5 x 7.7 mm, 141 g, Pip, IP68. Colours: Midnight, Starlight, Blue, Pink, Red, Green.
- **Screen:** 5.4 inch OLED, 1080 x 2340, 60 Hz. **Cameras:** 12 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** PIT-15, 4 GB RAM. **Battery:** Li-ion pouch, 2438 mAh, 3.84 V (full 4.45 V), held by three pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 6.8 mm (screen with display); 3 x TRI0 1.8/1.4/1.2 mm (board cover); 1 x TRI0 1.2 mm (lower cover); 3 x PH000 1.7 mm (steel cover over the rear cameras); 2 x PH000 2.6 mm (main board); 2 x PH000 1.4 mm (ear speaker); 4 x PH000 1.5 mm (loudspeaker); 3 x PH000 1.5/2.1/1.9 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $4-10.5; Screen with display $26-54.5; Screen seal $0-0; Back glass with camera housing $4-10.5; Board cover $0.5-1; Lower cover $0.5-1; Steel cover over the rear cameras $0.5-1; Battery pull strip x3 $0-0; Battery $5-13; Rear cameras $10.5-23.5; Front camera $4-9; Ear speaker $1.5-4; Loudspeaker $1.5-4; Vibration motor $1.5-2.5; Charge port with cable board $2.5-6.5; Wireless charging coil $1.5-4; Left button strip $0.5-2.5; Right button strip $0.5-2.5; SIM tray $0.5-1.5; SIM reader $0.5-1.5; Main board $26-52; Radio board $4-10.5; Memory (RAM) chip $4-8; Storage chip $4-10.5; Power chip $1.5-4; Charging chip $0.5-2.
- **UNVERIFIED:** screws.board: No source gave their length. screws.earpiece: No source gave their length. screws.camera_cover: Lengths taken from the full-size model of the same year. screws.vibration_motor: The real one also has a 3 mm hexagon standoff. battery.fullVolts: Usual value for this kind of cell. price: START VALUE.
- **Sources:** specs S150; opening S152; battery S151; cover S151 S153; motor S153; speakers S154; sensors S155; cameras S156; simReader S151; positions S151

## Mango Pulse 13 (2021, model MP13-A)

Flat matte metal sides with crisp edges and a glossy glass back in the same colour. A black notch at the top of the screen holds the front camera. A raised square island in the top left corner with two ringed lenses set on a diagonal. A silent switch, two volume buttons and the SIM tray on the left, the power button on the right, the old narrow port at the bottom. It opens from the front.

- **Outside:** 71.5 x 146.7 x 7.7 mm, 174 g, Pip, IP68. Colours: Midnight, Starlight, Blue, Pink, Red, Green.
- **Screen:** 6.1 inch OLED, 1170 x 2532, 60 Hz. **Cameras:** 12 MP main, 12 MP ultrawide; front 12 MP.
- **Chip:** PIT-15, 4 GB RAM. **Battery:** Li-ion pouch, 3240 mAh, 3.84 V (full 4.45 V), held by three pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 6.8 mm (screen with display); 3 x TRI0 1.8/1.7/1.3 mm (board cover); 1 x TRI0 1.3 mm (lower cover); 3 x PH000 1.7 mm (steel cover over the rear cameras); 2 x PH000 2.6 mm (main board); 2 x PH000 1.4 mm (ear speaker); 4 x PH000 1.7 mm (loudspeaker); 3 x PH000 2.2 mm (vibration motor); 2 x PH000 1.2/3.2 mm (sim reader); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $5-13; Screen with display $32-67; Screen seal $0-0; Back glass with camera housing $5-13; Board cover $0.5-1; Lower cover $0.5-1; Steel cover over the rear cameras $0.5-1; Battery pull strip x3 $0-0; Battery $6.5-16; Rear cameras $13-29; Front camera $5-11; Ear speaker $1.5-5; Loudspeaker $1.5-5; Vibration motor $1.5-3; Charge port with cable board $3-8; Wireless charging coil $1.5-5; Left button strip $1-3; Right button strip $1-3; SIM tray $1-1.5; SIM reader $0.5-1.5; Main board $32-64; Radio board $5-13; Memory (RAM) chip $5-9.5; Storage chip $5-13; Power chip $1.5-5; Charging chip $1-2.5.
- **UNVERIFIED:** screws.board: No source gave their length. screws.earpiece: No source gave their length. screws.vibration_motor: The real one has a small bracket over two of these screws. battery.fullVolts: Usual value for this kind of cell. price: START VALUE.
- **Sources:** specs S158; opening S159; battery S160; cover S156 S160; motor S161; speakers S162; cameras S156; simReader S157

## Mango Pulse 13 Pro (2021, model MP13-N)

Sides of polished steel with crisp flat edges and a matte glass back in the same colour. A black notch at the top of the screen holds the front camera. A raised square island with three big ringed lenses in the top left corner. A silent switch, two volume buttons and the SIM tray on the left, the power button on the right, the old narrow port at the bottom. It opens from the front.

- **Outside:** 71.5 x 146.7 x 7.7 mm, 204 g, Pip, IP68. Colours: Graphite, Gold, Silver, Lake blue, Pine green.
- **Screen:** 6.1 inch OLED, 1170 x 2532, 120 Hz. **Cameras:** 12 MP main, 12 MP ultrawide, 12 MP 3x tele; front 12 MP.
- **Chip:** PIT-15, 6 GB RAM. **Battery:** Li-ion pouch, L-shaped, 3095 mAh, 3.84 V (full 4.45 V), held by three pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 6.8 mm (screen with display); 4 x TRI0 1.1/1.5/1.8 mm (board cover); 3 x TRI0 1.3 mm (lower cover); 5 x TRI0 1.4/1.3/1.6 mm (steel cover over the rear cameras); 2 x PH000 2.6 mm (main board); 2 x PH000 1.5 mm (ear speaker); 4 x PH000 1.5 mm (loudspeaker); 2 x PH000 1.8/2.1 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $6.5-17; Screen with display $42-88; Screen seal $0-0; Back glass with camera housing $6.5-17; Board cover $0.5-1.5; Lower cover $0.5-1.5; Steel cover over the rear cameras $0.5-1.5; Battery pull strip x3 $0-0; Battery $8.5-21; Rear cameras $17-38; Front camera $6.5-14.5; Ear speaker $2-6.5; Loudspeaker $2-6.5; Vibration motor $2-4; Charge port with cable board $4-10.5; Wireless charging coil $2-6.5; Left button strip $1-4; Right button strip $1-4; SIM tray $1-2; SIM reader $1-2; Main board $42-84; Radio board $6.5-17; Memory (RAM) chip $6.5-12.5; Storage chip $6.5-17; Power chip $2-6.5; Charging chip $1-3.
- **UNVERIFIED:** screws.board: No source gave their length. screws.earpiece: No source gave their length. screws.vibration_motor: The real one also has a 2.8 mm hexagon standoff. battery.fullVolts: Usual value for this kind of cell. price: START VALUE.
- **Sources:** specs S134; opening S135; battery S136; cover S135 S136; cameras S137 S138; speakers S139; motor S140; board S141 S142; positions S142

## Mango Pulse 13 Pro Max (2021, model MP13-NJ)

The large and heavy one. Sides of polished steel with crisp flat edges and a matte glass back in the same colour. A black notch at the top of the screen holds the front camera. A raised square island with three big ringed lenses in the top left corner. A silent switch, two volume buttons and the SIM tray on the left, the power button on the right, the old narrow port at the bottom. It opens from the front.

- **Outside:** 78.1 x 160.8 x 7.7 mm, 240 g, Pip, IP68. Colours: Graphite, Gold, Silver, Lake blue, Pine green.
- **Screen:** 6.7 inch OLED, 1284 x 2778, 120 Hz. **Cameras:** 12 MP main, 12 MP ultrawide, 12 MP 3x tele; front 12 MP.
- **Chip:** PIT-15, 6 GB RAM. **Battery:** Li-ion pouch, L-shaped, 4352 mAh, 3.85 V (full 4.45 V), held by three pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 6.8 mm (screen with display); 4 x TRI0 1.1/1.5/1.8 mm (board cover); 3 x TRI0 1.3 mm (lower cover); 5 x TRI0 1.4/1.3/1.6 mm (steel cover over the rear cameras); 2 x PH000 2.6 mm (main board); 2 x PH000 1.5 mm (ear speaker); 4 x PH000 1.5 mm (loudspeaker); 2 x PH000 1.8/1.9 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $8-21; Screen with display $52-109; Screen seal $0-0; Back glass with camera housing $8-21; Board cover $0.5-1.5; Lower cover $0.5-1.5; Steel cover over the rear cameras $0.5-1.5; Battery pull strip x3 $0-0; Battery $10.5-26; Rear cameras $21-47; Front camera $8-18; Ear speaker $2.5-8; Loudspeaker $2.5-8; Vibration motor $2.5-5; Charge port with cable board $5-13; Wireless charging coil $2.5-8; Left button strip $1.5-5; Right button strip $1.5-5; SIM tray $1.5-2.5; SIM reader $1-2.5; Main board $52-104; Radio board $8-21; Memory (RAM) chip $8-15.5; Storage chip $8-21; Power chip $2.5-8; Charging chip $1.5-4.
- **UNVERIFIED:** screws.board: No source gave their length. screws.earpiece: No source gave their length. screws.vibration_motor: The real one also has a 2.9 mm hexagon standoff. battery.fullVolts: Usual value for this kind of cell. price: START VALUE.
- **Sources:** specs S143; opening S144; battery S145; cover S145; cameras S146 S147; speakers S148; motor S149

## Mango Pulse 14 Pro (2022, model MP14-N)

Sides of polished steel that mirror the room, with crisp flat edges, and a matte glass back in the same colour. A pill-shaped cut in a screen with even black edges. A raised square island with three big ringed lenses in the top left corner. A silent switch, two volume buttons and the SIM tray on the left, the power button on the right, the old narrow port at the bottom. It opens from the front.

- **Outside:** 71.5 x 147.5 x 7.9 mm, 206 g, Pip, IP68. Colours: Night black, Silver, Gold, Plum.
- **Screen:** 6.1 inch OLED, 1179 x 2556, 120 Hz. **Cameras:** 48 MP main, 12 MP ultrawide, 12 MP 3x tele; front 12 MP.
- **Chip:** PIT-16, 6 GB RAM. **Battery:** Li-ion pouch, L-shaped, 3200 mAh, 3.87 V (full 4.46 V), held by three pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 6.8 mm (screen with display); 6 x TRI0 1.6/1.3 mm (board cover); 2 x PH000 2.6 mm (main board); 3 x PH000 1.5/1.7 mm (rear cameras); 2 x PH000 1.6 mm (ear speaker); 4 x PH000 1.5 mm (loudspeaker); 2 x PH000 1.8/2.1 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $8-21.5; Screen with display $54-113.5; Screen seal $0-0; Back glass with camera housing $8-21.5; Board cover $0.5-1.5; Battery pull strip x3 $0-0; Battery $11-27; Rear cameras $21.5-48.5; Front camera $8-19; Ear speaker $2.5-8; Loudspeaker $2.5-8; Vibration motor $2.5-5.5; Charge port with cable board $5.5-13.5; Wireless charging coil $2.5-8; Left button strip $1.5-5.5; Right button strip $1.5-5.5; SIM tray $1.5-2.5; SIM reader $1-2.5; Main board $54-108; Radio board $8-21.5; Memory (RAM) chip $8-16; Storage chip $8-21.5; Power chip $2.5-8; Charging chip $1.5-4.
- **UNVERIFIED:** screws.board: No source gave their length. screws.cover: The real one has eight (1.3 to 1.9 mm); ours has six. screws.vibration_motor: The real one also has a 2.9 mm hexagon standoff. battery.fullVolts: Usual value for this kind of cell. cameras: Which lens sits top left and which beside is from memory, not from a source. positions: Inside places are those of the next year's phone, checked by eye against repair photos. price: START VALUE.
- **Sources:** specs S98; opening S99 S100; battery S99; cover S99; cameras S101; speakers S99 S102; motor S99

## Mango Pulse 14 Pro Max (2022, model MP14-NJ)

The Pulse 14 Pro grown by 6 mm in width and 13 mm in height, and clearly heavy in the hand at 240 g because of its polished steel sides. Same three lenses, silent switch, old port and pill-shaped cut in the screen. Inside, a much larger battery fills the extra room next to the same narrow main board.

- **Outside:** 77.6 x 160.7 x 7.9 mm, 240 g, Pip, IP68. Colours: Night black, Silver, Gold, Plum.
- **Screen:** 6.7 inch OLED, 1290 x 2796, 120 Hz. **Cameras:** 48 MP main, 12 MP ultrawide, 12 MP 3x tele; front 12 MP.
- **Chip:** PIT-16, 6 GB RAM. **Battery:** Li-ion pouch, L-shaped, 4323 mAh, 3.86 V (full 4.46 V), held by three pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 6.8 mm (screen with display); 6 x TRI0 1.6/1.3 mm (board cover); 2 x PH000 2.6 mm (main board); 3 x PH000 1.5/1.7 mm (rear cameras); 2 x PH000 1.6 mm (ear speaker); 4 x PH000 1.5 mm (loudspeaker); 2 x PH000 1.8/2.3 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $10-27; Screen with display $68-143; Screen seal $0-0; Back glass with camera housing $10-27; Board cover $0.5-2; Battery pull strip x3 $0-0; Battery $13.5-34; Rear cameras $27-61; Front camera $10-24; Ear speaker $3.5-10; Loudspeaker $3.5-10; Vibration motor $3.5-7; Charge port with cable board $7-17; Wireless charging coil $3.5-10; Left button strip $1.5-7; Right button strip $1.5-7; SIM tray $1.5-3.5; SIM reader $1.5-3.5; Main board $68-136; Radio board $10-27; Memory (RAM) chip $10-20.5; Storage chip $10-27; Power chip $3.5-10; Charging chip $1.5-5.
- **UNVERIFIED:** screws.board: No source gave their length. screws.cover: The real one has eight (1.3 to 1.9 mm); ours has six. screws.vibration_motor: The real one also has a 2.9 mm hexagon standoff. battery.fullVolts: Taken from the smaller phone. price: START VALUE.
- **Sources:** specs S103; battery S104; cover S104; speakers S104 S105; cameras S106; motor S104

## Mango Pulse 15 Pro (2023, model MP15-N)

Flat screen and flat matte metal sides with round corners. Matte glass back in one soft colour with a shiny mango mark in the middle. A raised square camera island in the top left corner with three big ringed lenses in a triangle, a round lamp above the third one and a dark depth sensor below it. Power button on the right; a short action button, two volume buttons and the SIM tray on the left.

- **Outside:** 71.5 x 147 x 8.3 mm, 184 g, USB-C, IP68. Colours: Blue, Black, White, Sand.
- **Screen:** 6.4 inch OLED, 1206 x 2622, 120 Hz. **Cameras:** 48 MP main, 12 MP ultrawide, 12 MP 3x tele; front 12 MP.
- **Chip:** PIT-17, 8 GB RAM. **Battery:** Li-ion pouch, L-shaped, 3274 mAh, 3.88 V (full 4.48 V), held by three pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 7 mm (screen with display); 6 x TRI0 1.6/1.3 mm (board cover); 2 x PH000 2.6 mm (main board); 3 x PH000 3.2/3.6/2.8 mm (rear cameras); 2 x PH000 2 mm (ear speaker); 4 x PH000 2/2.7 mm (loudspeaker); 2 x PH000 2 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $10-26.5; Screen with display $66-138.5; Screen seal $0-0; Back glass with camera housing $10-26.5; Board cover $0.5-2; Battery pull strip x3 $0-0; Battery $13-33; Rear cameras $26.5-59.5; Front camera $10-23; Ear speaker $3.5-10; Loudspeaker $3.5-10; Vibration motor $3.5-6.5; Charge port with cable board $6.5-16.5; Wireless charging coil $3.5-10; Left button strip $1.5-6.5; Right button strip $1.5-6.5; SIM tray $1.5-3.5; SIM reader $1.5-3.5; Main board $66-132; Radio board $10-26.5; Memory (RAM) chip $10-20; Storage chip $10-26.5; Power chip $3.5-10; Charging chip $1.5-5.
- **UNVERIFIED:** sizeMm: Own body, between two real sizes of the same family. screws.board: No source showed the board screws. weightG: Scaled from the real phone to our size. battery.volts: Usual value for this kind of cell. cameras: Which lens sits top left and which beside is from memory, not from a source. price: START VALUE.
- **Sources:** specs S1; opening S3 S4; battery S1 S4; cameras S1 S7 S8; speakers S5 S9; motor S6; chips S11; back S10

## Mango Pulse 15 Pro Max (2023, model MP15-NJ)

The Pulse 15 Pro grown by 5 mm in width and 13 mm in height, with the same flat matte metal sides and matte glass back. The same square camera island sits in the top left corner, but a folded long-reach camera sits behind the upper lens. Inside, a much larger battery fills the extra room next to the same narrow main board.

- **Outside:** 76.7 x 159.9 x 8.3 mm, 221 g, USB-C, IP68. Colours: Blue, Black, White, Sand.
- **Screen:** 6.9 inch OLED, 1290 x 2796, 120 Hz. **Cameras:** 48 MP main, 12 MP ultrawide, 12 MP 5x folded tele; front 12 MP.
- **Chip:** PIT-17, 8 GB RAM. **Battery:** Li-ion pouch, L-shaped, 4440 mAh, 3.88 V (full 4.48 V), held by three pull strips.
- **Opens from:** the front. **Screws:** 2 x P2 7.2 mm (screen with display); 6 x TRI0 1.5/2.1 mm (board cover); 2 x PH000 2.6 mm (main board); 3 x PH000 3.2/3.7/2.8 mm (rear cameras); 2 x PH000 1.8/2.4 mm (ear speaker); 4 x PH000 2.1/2.9 mm (loudspeaker); 2 x PH000 2.9 mm (vibration motor); 2 x PH000 1 mm (charge port with cable board).
- **Parts:** Metal frame with middle plate $13-34.5; Screen with display $86-180.5; Screen seal $0-0; Back glass with camera housing $13-34.5; Board cover $1-2.5; Battery pull strip x3 $0-0; Battery $17-43; Rear cameras $34.5-77.5; Front camera $13-30; Ear speaker $4.5-13; Loudspeaker $4.5-13; Vibration motor $4.5-8.5; Charge port with cable board $8.5-21.5; Wireless charging coil $4.5-13; Left button strip $2-8.5; Right button strip $2-8.5; SIM tray $2-4.5; SIM reader $1.5-4.5; Main board $86-172; Radio board $13-34.5; Memory (RAM) chip $13-26; Storage chip $13-34.5; Power chip $4.5-13; Charging chip $2-6.5.
- **UNVERIFIED:** screws.board: No source gave their length. screws.vibration_motor: The real one has one cross screw (2.9 mm) and one hexagon standoff (3.8 mm); ours has two cross screws. battery.volts: Taken from the smaller phone. price: START VALUE.
- **Sources:** specs S12; battery S12 S13; cover S14; speakers S14 S15; cameras S16; motor S13; chips S11

<!-- /sheets -->

## Sources

| Nr | What it gave | Address |
|---|---|---|
| S1 | size, weight, screen, chip, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_15_pro-12557.php |
| S2 | same, for the plain model a year later (thickness, 170 g class) | https://www.gsmarena.com/apple_iphone_16-13317.php |
| S3 | opening, screen cables, cover screws (1.3 and 1.6 mm) | https://www.ifixit.com/Guide/Guide/166303 |
| S4 | battery strips, battery plug | https://www.ifixit.com/Guide/Guide/166394 |
| S5 | loudspeaker and its four screws (2.0 and 2.7 mm) | https://www.ifixit.com/Guide/Guide/166372 |
| S6 | vibration motor and its two screws (2.0 mm) | https://www.ifixit.com/Guide/Guide/168185 |
| S7 | rear cameras, three plugs, screws (2.8, 3.2, 3.8 mm) | https://www.ifixit.com/Guide/iPhone+15+Pro+Rear+Cameras+Replacement/166366 |
| S8 | front camera | https://www.ifixit.com/Guide/iPhone+15+Pro+Front+Camera+Assembly+Replacement/166370 |
| S9 | ear speaker | https://www.ifixit.com/Guide/iPhone+15+Pro+Earpiece+Speaker+Replacement/166369 |
| S10 | back glass | https://www.ifixit.com/Guide/Guide/166397 |
| S11 | every chip on the board, which side it is on | https://www.ifixit.com/Teardown/iPhone+15+Pro+Max+Chip+ID/165320 |
| S12 | size, weight, screen, memory versions, battery, cameras, colours (big model) | https://www.gsmarena.com/apple_iphone_15_pro_max-12548.php |
| S13 | big model: three battery strips, motor screws | https://www.ifixit.com/Guide/Guide/166239 |
| S14 | big model: six cover screws (five 1.5, one 2.1 mm), loudspeaker screws (three 2.1, one 2.9 mm) | https://www.ifixit.com/Guide/Guide/168184 |
| S15 | big model: ear speaker screws (1.8 and 2.4 mm) | https://www.ifixit.com/Guide/Guide/166238 |
| S16 | big model: rear cameras, screws (3.2, 2.8, 3.7 mm) | https://www.ifixit.com/Guide/Guide/166241 |
| S17 | base model: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_15-12559.php |
| S18 | base model: back glass comes off first, what sits on its inside | https://www.ifixit.com/Guide/Guide/165686 |
| S19 | base model: screen, its two plug covers and their screws (0.9 mm) | https://www.ifixit.com/Guide/Guide/165669 |
| S20 | base model: battery, two pull strips, plug covers | https://www.ifixit.com/Guide/Guide/165733 |
| S21 | base model: main board, five standoff screws, ear speaker screws (two 1.1, three 1.6 mm) | https://www.ifixit.com/Guide/Guide/165728 |
| S22 | base model: rear cameras, three screws of 2.3 mm | https://www.ifixit.com/Guide/Guide/165721 |
| S23 | base model: loudspeaker | https://www.ifixit.com/Guide/Guide/165724 |
| S24 | base model: vibration motor, three screws of 1.9 mm | https://www.ifixit.com/Guide/Guide/165723 |
| S25 | big base model: size, weight, screen, battery, colours | https://www.gsmarena.com/apple_iphone_15_plus-12558.php |
| S26 | big base model: back glass and its inside | https://www.ifixit.com/Guide/Guide/166834 |
| S27 | big base model: screen and its plug covers | https://www.ifixit.com/Guide/Guide/166783 |
| S28 | big base model: battery, layout of the insides | https://www.ifixit.com/Guide/Guide/166864 |
| S29 | big base model: rear cameras, three screws of 2.2 mm | https://www.ifixit.com/Guide/Guide/166857 |
| S30 | big base model: ear speaker, screws of 1.6 and 1.3 mm | https://www.ifixit.com/Guide/Guide/166855 |
| S31 | big base model: long loudspeaker, two screws of 1.6 and two of 2.0 mm | https://www.ifixit.com/Guide/Guide/166860 |
| S32 | big base model: vibration motor, screws of 1.4, 1.9, 1.9 and 2.1 mm | https://www.ifixit.com/Guide/Guide/166856 |
| S33 | base model of 2022: size, weight, screen, memory versions, battery, colours | https://www.gsmarena.com/apple_iphone_14-11861.php |
| S34 | base model of 2022: back glass, bottom screws of 6.8 mm, plug covers | https://www.ifixit.com/Guide/Guide/153210 |
| S35 | base model of 2022: screen, sensor bracket | https://www.ifixit.com/Guide/Guide/152975 |
| S36 | base model of 2022: battery, layout of the insides | https://www.ifixit.com/Guide/Guide/152966 |
| S37 | base model of 2022: main board, five standoff screws, plug covers of 0.9 mm | https://www.ifixit.com/Guide/Guide/154852 |
| S38 | base model of 2022: rear cameras, three screws of 2.1 mm | https://www.ifixit.com/Guide/Guide/153351 |
| S39 | base model of 2022: ear speaker, screws of 1.4 and 1.1 mm | https://www.ifixit.com/Guide/Guide/153349 |
| S40 | base model of 2022: loudspeaker and vibration motor, screws of 1.2 to 2.1 mm | https://www.ifixit.com/Guide/Guide/152976 |
| S41 | big base model of 2022: size, weight, screen, battery, colours | https://www.gsmarena.com/apple_iphone_14_plus-11862.php |
| S42 | big base model of 2022: back glass and its inside | https://www.ifixit.com/Guide/Guide/153340 |
| S43 | big base model of 2022: screen, plug covers of 0.8 and 1.0 mm | https://www.ifixit.com/Guide/Guide/153338 |
| S44 | big base model of 2022: battery, layout of the insides | https://www.ifixit.com/Guide/Guide/153339 |
| S45 | big base model of 2022: rear cameras, three screws of 2.1 mm | https://www.ifixit.com/Guide/Guide/153343 |
| S46 | big base model of 2022: ear speaker, eight screws | https://www.ifixit.com/Guide/Guide/153341 |
| S47 | big base model of 2022: loudspeaker and vibration motor, screws of 1.2 to 1.9 mm | https://www.ifixit.com/Guide/Guide/153355 |
| S48 | base model of 2024: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_16-13317.php |
| S49 | base model of 2024: back glass, plug cover with two screws of 1.0 mm | https://www.ifixit.com/Guide/Guide/177281 |
| S50 | base model of 2024: screen and its plug covers | https://www.ifixit.com/Guide/Guide/177288 |
| S51 | base model of 2024: battery and its glue that lets go with current | https://www.ifixit.com/Guide/Guide/177286 |
| S52 | base model of 2024: rear cameras (screws of 2.3, 4.7 and 3.2 mm), board head and its cover | https://www.ifixit.com/Guide/Guide/177395 |
| S53 | base model of 2024: ear speaker, six screws of 1.4 and 2.0 mm | https://www.ifixit.com/Guide/Guide/177490 |
| S54 | base model of 2024: loudspeaker, five screws of 1.2 to 2.9 mm | https://www.ifixit.com/Guide/Guide/177494 |
| S55 | base model of 2024: slim vibration motor and its bracket | https://www.ifixit.com/Guide/Guide/177450 |
| S56 | big base model of 2024: size, weight, screen, memory versions, battery, colours | https://www.gsmarena.com/apple_iphone_16_plus-13316.php |
| S57 | big base model of 2024: back glass, plug cover with two screws of 1.3 mm | https://www.ifixit.com/Guide/Guide/177496 |
| S58 | big base model of 2024: screen and its plug covers | https://www.ifixit.com/Guide/Guide/177847 |
| S59 | big base model of 2024: rear cameras, screws of 2.4, 4.7 and 3.2 mm | https://www.ifixit.com/Guide/Guide/177502 |
| S60 | big base model of 2024: loudspeaker, motor bracket, battery outline | https://www.ifixit.com/Guide/Guide/177500 |
| S61 | big base model of 2024: ear speaker, seven screws of 1.35 to 2.1 mm | https://www.ifixit.com/Guide/Guide/177955 |
| S62 | cheaper model of 2025: size, weight, screen, memory versions, battery, camera, colours | https://www.gsmarena.com/apple_iphone_16e-13395.php |
| S63 | cheaper model of 2025: back glass and its inside, plug covers with screws of 1.0 and 1.3 mm | https://www.ifixit.com/Guide/Guide/186613 |
| S64 | cheaper model of 2025: screen and its plug covers | https://www.ifixit.com/Guide/Guide/186614 |
| S65 | cheaper model of 2025: battery and its silver tab | https://www.ifixit.com/Guide/Guide/186615 |
| S66 | cheaper model of 2025: rear camera, board top, screws of 2.3 and 2.5 mm | https://www.ifixit.com/Guide/Guide/186671 |
| S67 | cheaper model of 2025: ear speaker, screws of 1.1 to 1.6 mm | https://www.ifixit.com/Guide/Guide/186616 |
| S68 | cheaper model of 2025: loudspeaker, screws of 1.3 to 1.7 mm | https://www.ifixit.com/Guide/Guide/186618 |
| S69 | cheaper model of 2025: vibration motor, screws of 2.1 and 2.2 mm | https://www.ifixit.com/Guide/Guide/186673 |
| S70 | base model of 2025: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_17-14050.php |
| S71 | base model of 2025: back glass, plug cover | https://www.ifixit.com/Guide/Guide/196399 |
| S72 | base model of 2025: screen, plug covers with screws of 0.9 mm | https://www.ifixit.com/Guide/Guide/196400 |
| S73 | base model of 2025: battery | https://www.ifixit.com/Guide/Guide/196398 |
| S74 | cheaper model of 2026: size, weight, memory versions, colours | https://www.gsmarena.com/apple_iphone_17e-14487.php |
| S75 | cheaper model of 2026: back glass, plug covers | https://www.ifixit.com/Guide/Guide/212406 |
| S76 | cheaper model of 2026: screen | https://www.ifixit.com/Guide/Guide/212404 |
| S77 | cheaper model of 2026: battery | https://www.ifixit.com/Guide/Guide/212408 |
| S78 | cheaper model of 2026: rear camera, board top | https://www.ifixit.com/Guide/Guide/212446 |
| S79 | cheaper model of 2026: ear speaker | https://www.ifixit.com/Guide/Guide/212434 |
| S80 | cheaper model of 2026: loudspeaker | https://www.ifixit.com/Guide/Guide/212443 |
| S81 | cheaper model of 2026: vibration motor | https://www.ifixit.com/Guide/Guide/212447 |
| S82 | thin model of 2025: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_17_air-13502.php |
| S83 | thin model of 2025: back glass, two plug covers and their screws | https://www.ifixit.com/Guide/Guide/196411 |
| S84 | thin model of 2025: screen, plug cover on the screen side | https://www.ifixit.com/Guide/Guide/196410 |
| S85 | thin model of 2025: battery, camera, speaker, board top | https://www.ifixit.com/Guide/Guide/196436 |
| S86 | thin model of 2025: chips | https://www.ifixit.com/Guide/Guide/195913 |
| S87 | top model of 2024: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_16_pro-13315.php |
| S88 | top model of 2024: back glass | https://www.ifixit.com/Guide/Guide/179754 |
| S89 | top model of 2024: screen, plug covers on the screen side | https://www.ifixit.com/Guide/Guide/180298 |
| S90 | top model of 2024: battery, both plug covers, loudspeaker, motor, their screws | https://www.ifixit.com/Guide/Guide/180299 |
| S91 | top model of 2024: board, ear speaker | https://www.ifixit.com/Guide/Guide/180260 |
| S92 | top model of 2024: rear cameras, depth sensor | https://www.ifixit.com/Guide/Guide/179999 |
| S93 | big top model of 2024: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_16_pro_max-13123.php |
| S94 | big top model of 2024: back glass, both plug covers | https://www.ifixit.com/Guide/Guide/178619 |
| S95 | big top model of 2024: battery, loudspeaker, motor | https://www.ifixit.com/Guide/Guide/178831 |
| S96 | big top model of 2024: board, ear speaker | https://www.ifixit.com/Guide/Guide/178681 |
| S97 | big top model of 2024: rear cameras, depth sensor | https://www.ifixit.com/Guide/Guide/178663 |
| S98 | top model of 2022: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_14_pro-11860.php |
| S99 | top model of 2022: battery, board cover, loudspeaker, motor, their screws | https://www.ifixit.com/Guide/Guide/152973 |
| S100 | top model of 2022: screen | https://www.ifixit.com/Guide/Guide/152972 |
| S101 | top model of 2022: rear cameras | https://www.ifixit.com/Guide/Guide/153347 |
| S102 | top model of 2022: ear speaker | https://www.ifixit.com/Guide/Guide/153345 |
| S103 | big top model of 2022: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_14_pro_max-11773.php |
| S104 | big top model of 2022: battery, board cover, loudspeaker, motor | https://www.ifixit.com/Guide/Guide/153006 |
| S105 | big top model of 2022: ear speaker | https://www.ifixit.com/Guide/Guide/153336 |
| S106 | big top model of 2022: rear cameras | https://www.ifixit.com/Guide/Guide/153334 |
| S107 | top model of 2025: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_17_pro-14049.php |
| S108 | top model of 2025: back glass pane, coil plug cover | https://www.ifixit.com/Guide/Guide/199457 |
| S109 | top model of 2025: battery tray and its screws | https://www.ifixit.com/Guide/Guide/199458 |
| S110 | top model of 2025: screen | https://www.ifixit.com/Guide/Guide/199459 |
| S111 | top model of 2025: board | https://www.ifixit.com/Guide/Guide/207488 |
| S112 | top model of 2025: front camera | https://www.ifixit.com/Guide/Guide/207490 |
| S113 | top model of 2025: rear cameras | https://www.ifixit.com/Guide/Guide/207381 |
| S114 | top model of 2025: ear speaker | https://www.ifixit.com/Guide/Guide/207493 |
| S115 | top model of 2025: loudspeaker | https://www.ifixit.com/Guide/Guide/207494 |
| S116 | top model of 2025: motor | https://www.ifixit.com/Guide/Guide/207495 |
| S117 | top model of 2025: charge port | https://www.ifixit.com/Guide/Guide/207498 |
| S118 | top model of 2025: chips | https://www.ifixit.com/Guide/Guide/196117 |
| S119 | big top model of 2025: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_17_pro_max-13964.php |
| S120 | big top model of 2025: battery tray and its screws | https://www.ifixit.com/Guide/Guide/198146 |
| S121 | big top model of 2025: board | https://www.ifixit.com/Guide/Guide/206492 |
| S122 | big top model of 2025: rear cameras | https://www.ifixit.com/Guide/Guide/206027 |
| S123 | big top model of 2025: ear speaker | https://www.ifixit.com/Guide/Guide/206223 |
| S124 | big top model of 2025: loudspeaker | https://www.ifixit.com/Guide/Guide/206233 |
| S125 | big top model of 2025: motor | https://www.ifixit.com/Guide/Guide/206250 |
| S126 | big top model of 2025: charge port | https://www.ifixit.com/Guide/Guide/206397 |
| S127 | top model of 2026: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_18_pro-14934.php |
| S128 | top model of 2026: screen | https://www.ifixit.com/Guide/Guide/240028 |
| S129 | top model of 2026: back glass pane, coil plug cover | https://www.ifixit.com/Guide/Guide/240030 |
| S130 | top model of 2026: battery tray and its screws | https://www.ifixit.com/Guide/Guide/240027 |
| S131 | big top model of 2026: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_18_pro_max-14716.php |
| S132 | big top model of 2026: screen | https://www.ifixit.com/Guide/Guide/238624 |
| S133 | big top model of 2026: battery tray and its screws | https://www.ifixit.com/Guide/Guide/238626 |
| S134 | smaller top model of 2021: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_13_pro-11102.php |
| S135 | smaller top model of 2021: screen | https://www.ifixit.com/Guide/Guide/146552 |
| S136 | smaller top model of 2021: battery | https://www.ifixit.com/Guide/Guide/146608 |
| S137 | smaller top model of 2021: rear cameras | https://www.ifixit.com/Guide/Guide/146603 |
| S138 | smaller top model of 2021: depth sensor | https://www.ifixit.com/Guide/Guide/146605 |
| S139 | smaller top model of 2021: loudspeaker | https://www.ifixit.com/Guide/Guide/146598 |
| S140 | smaller top model of 2021: vibration motor | https://www.ifixit.com/Guide/Guide/146600 |
| S141 | smaller top model of 2021: chips on the board | https://www.ifixit.com/Teardown/Teardown/144928 |
| S142 | smaller top model of 2021: photo of the opened phone, measured | https://www.ifixit.com/Teardown/Teardown/145019 |
| S143 | big top model of 2021: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_13_pro_max-11089.php |
| S144 | big top model of 2021: screen | https://www.ifixit.com/Guide/Guide/146566 |
| S145 | big top model of 2021: battery | https://www.ifixit.com/Guide/Guide/146610 |
| S146 | big top model of 2021: rear cameras | https://www.ifixit.com/Guide/Guide/146604 |
| S147 | big top model of 2021: depth sensor | https://www.ifixit.com/Guide/Guide/146607 |
| S148 | big top model of 2021: loudspeaker | https://www.ifixit.com/Guide/Guide/146599 |
| S149 | big top model of 2021: vibration motor | https://www.ifixit.com/Guide/Guide/146601 |
| S150 | mini model of 2021: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_13_mini-11104.php |
| S151 | mini model of 2021: battery, and a photo of the opened phone, measured | https://www.ifixit.com/Guide/Guide/145508 |
| S152 | mini model of 2021: screen | https://www.ifixit.com/Guide/Guide/145507 |
| S153 | mini model of 2021: vibration motor and covers | https://www.ifixit.com/Guide/Guide/145506 |
| S154 | mini model of 2021: loudspeaker | https://www.ifixit.com/Guide/Guide/145630 |
| S155 | mini model of 2021: front sensors | https://www.ifixit.com/Guide/Guide/145628 |
| S156 | full-size model of 2021: rear cameras and their cover | https://www.ifixit.com/Guide/Guide/146278 |
| S157 | full-size model of 2021: SIM reader | https://www.ifixit.com/Guide/Guide/146282 |
| S158 | full-size model of 2021: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_13-11103.php |
| S159 | full-size model of 2021: screen | https://www.ifixit.com/Guide/Guide/145897 |
| S160 | full-size model of 2021: battery and its cover | https://www.ifixit.com/Guide/Guide/145896 |
| S161 | full-size model of 2021: vibration motor | https://www.ifixit.com/Guide/Guide/146281 |
| S162 | full-size model of 2021: loudspeaker | https://www.ifixit.com/Guide/Guide/146277 |
| S163 | full-size model of 2020: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_12-10509.php |
| S164 | full-size model of 2020: screen | https://www.ifixit.com/Guide/Guide/140572 |
| S165 | full-size model of 2020: battery and covers | https://www.ifixit.com/Guide/Guide/140588 |
| S166 | full-size model of 2020: ear speaker and front sensors | https://www.ifixit.com/Guide/Guide/140573 |
| S167 | full-size model of 2020: front cameras | https://www.ifixit.com/Guide/Guide/140582 |
| S168 | full-size model of 2020: loudspeaker | https://www.ifixit.com/Guide/Guide/140581 |
| S169 | full-size model of 2020: rear cameras | https://www.ifixit.com/Guide/Guide/140583 |
| S170 | full-size model of 2020: SIM reader | https://www.ifixit.com/Guide/Guide/140584 |
| S171 | full-size model of 2020: vibration motor | https://www.ifixit.com/Guide/Guide/140585 |
| S172 | full-size model of 2020 and its top version: straight photo of both opened phones, measured | https://www.ifixit.com/Teardown/Teardown/137669 |
| S173 | top model of 2020: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_12_pro-10508.php |
| S174 | top model of 2020: screen | https://www.ifixit.com/Guide/Guide/140593 |
| S175 | top model of 2020: battery and covers | https://www.ifixit.com/Guide/Guide/140611 |
| S176 | top model of 2020: ear speaker and front sensors | https://www.ifixit.com/Guide/Guide/140594 |
| S177 | top model of 2020: front cameras | https://www.ifixit.com/Guide/Guide/140596 |
| S178 | top model of 2020: loudspeaker | https://www.ifixit.com/Guide/Guide/140595 |
| S179 | top model of 2020: rear cameras | https://www.ifixit.com/Guide/Guide/140597 |
| S180 | top model of 2020: SIM reader | https://www.ifixit.com/Guide/Guide/140609 |
| S181 | top model of 2020: vibration motor | https://www.ifixit.com/Guide/Guide/140610 |
| S182 | big top model of 2020: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_12_pro_max-10237.php |
| S183 | big top model of 2020: screen | https://www.ifixit.com/Guide/Guide/141654 |
| S184 | big top model of 2020: battery and covers | https://www.ifixit.com/Guide/Guide/141661 |
| S185 | big top model of 2020: ear speaker and front sensors | https://www.ifixit.com/Guide/Guide/141653 |
| S186 | big top model of 2020: front cameras | https://www.ifixit.com/Guide/Guide/141656 |
| S187 | big top model of 2020: loudspeaker | https://www.ifixit.com/Guide/Guide/141658 |
| S188 | big top model of 2020: rear cameras | https://www.ifixit.com/Guide/Guide/141657 |
| S189 | big top model of 2020: SIM reader | https://www.ifixit.com/Guide/Guide/141659 |
| S190 | big top model of 2020: vibration motor | https://www.ifixit.com/Guide/Guide/141660 |
| S191 | big top model of 2020: straight photos of the opened phone, its board and its battery, measured | https://www.ifixit.com/Teardown/Teardown/138640 |
| S192 | mini model of 2020: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/apple_iphone_12_mini-10510.php |
| S193 | mini model of 2020: screen | https://www.ifixit.com/Guide/Guide/140482 |
| S194 | mini model of 2020: battery and covers | https://www.ifixit.com/Guide/Guide/139693 |
| S195 | mini model of 2020: ear speaker and front sensors | https://www.ifixit.com/Guide/Guide/139975 |
| S196 | mini model of 2020: front cameras | https://www.ifixit.com/Guide/Guide/140334 |
| S197 | mini model of 2020: loudspeaker | https://www.ifixit.com/Guide/Guide/140107 |
| S198 | mini model of 2020: rear cameras | https://www.ifixit.com/Guide/Guide/140333 |
| S199 | mini model of 2020: vibration motor | https://www.ifixit.com/Guide/Guide/139696 |
| S200 | mini model of 2020: straight photo of the opened phone, measured | https://www.ifixit.com/Teardown/Teardown/138505 |
| S201 | big top model of 2020: photo of its board and battery next to those of the others | https://www.ifixit.com/Teardown/Teardown/138640 |
| S202 | small top model of 2020 from the big rival: size, weight, screen, memory versions, battery, cameras, colours | https://www.gsmarena.com/samsung_galaxy_s20-10081.php |
| S203 | small top model of 2020 from the big rival: board, covers and cables, step by step; two straight photos, measured | https://www.ifixit.com/Guide/Guide/136953 |
| S204 | small top model of 2020 from the big rival: charging coil and heat sheet | https://www.ifixit.com/Guide/Guide/136932 |
| S205 | small top model of 2020 from the big rival: loudspeaker and lower cover | https://www.ifixit.com/Guide/Guide/136937 |
| S206 | small top model of 2020 from the big rival: port board; straight photo, measured | https://www.ifixit.com/Guide/Guide/151721 |
| S207 | small top model of 2020 from the big rival: battery | https://www.ifixit.com/Guide/Guide/137077 |
| S208 | small top model of 2020 from the big rival: rear cameras | https://www.ifixit.com/Guide/Guide/136951 |
| S209 | small top model of 2020 from the big rival: ear speaker, SIM tray | https://www.ifixit.com/Guide/Guide/136954 |
| S210 | small top model of 2020 from the big rival: front camera | https://www.ifixit.com/Guide/Guide/136956 |
| S211 | small top model of 2020 from the big rival: screen and the back of the display | https://www.ifixit.com/Guide/Guide/138829 |
| S212 | small top model of 2020 from the big rival: SIM and memory card tray | https://www.ifixit.com/Guide/Guide/136928 |
| S213 | middle top model of 2020 from the big rival: size, weight, screen, distance camera, colours; read through a web search | https://www.samsung.com/us/mobile/galaxy-s20-5g/specs/.html |
| S214 | middle top model of 2020 from the big rival: memory versions, battery; read through a web search | https://m.gsmarena.com/samsung_galaxy_s20+_5g-10041.php |
| S215 | middle top model of 2020 from the big rival: board, covers, cables and fast-radio aerials, step by step; two straight photos, measured | https://www.ifixit.com/Guide/Guide/136353 |
| S216 | middle top model of 2020 from the big rival: battery | https://www.ifixit.com/Guide/Guide/136348 |
| S217 | middle top model of 2020 from the big rival: port board; three straight photos, measured | https://www.ifixit.com/Guide/Guide/151723 |
| S218 | middle top model of 2020 from the big rival: ear speaker | https://www.ifixit.com/Guide/Guide/136354 |
| S219 | big top model of 2020 from the big rival: size, weight, battery; read through a web search | https://m.gsmarena.com/samsung_galaxy_s20_ultra_5g-10040.php |
| S220 | big top model of 2020 from the big rival: cameras, screen, memory versions; read through a web search | https://androidauthority.com/samsung-galaxy-s20-specs-1075697 |
| S221 | big top model of 2020 from the big rival: board, covers, cables and fast-radio aerials, step by step; four straight photos, measured | https://www.ifixit.com/Guide/Guide/135444 |
| S222 | big top model of 2020 from the big rival: teardown: chips on both sides of the board, folded zoom camera, battery | https://www.ifixit.com/Teardown/Teardown/131607 |
| S223 | big top model of 2020 from the big rival: port board; three straight photos, measured | https://www.ifixit.com/Guide/Guide/151725 |
| S224 | small top model of 2021 from the big rival: size, weight, screen, battery, colours; read through a web search | https://m.gsmarena.com/samsung_galaxy_s21_5g-10626.php |
| S225 | small top model of 2021 from the big rival: memory and cameras; read through a web search | https://www.androidauthority.com/samsung-galaxy-s21-specs-1188268/ |
| S226 | small top model of 2021 from the big rival: board, covers, cables and screws, step by step; three straight photos, measured | https://www.ifixit.com/Guide/Guide/148811 |
| S227 | small top model of 2021 from the big rival: cameras on the board, seen from both sides | https://www.ifixit.com/Guide/Guide/148779 |
| S228 | small top model of 2021 from the big rival: port board, loudspeaker cover; three straight photos, measured | https://www.ifixit.com/Guide/Guide/151727 |
| S229 | middle top model of 2021 from the big rival: size, weight, battery, storage; read through a web search | https://www.samsung.com/us/app/smartphones/galaxy-s21-5g/models |
| S230 | middle top model of 2021 from the big rival: colours, screen; read through a web search | https://m.gsmarena.com/samsung_galaxy_s21+_5g-10625.php |
| S231 | middle top model of 2021 from the big rival: board, covers, cables and screws, step by step; three straight photos, measured | https://www.ifixit.com/Guide/Guide/149370 |
| S232 | middle top model of 2021 from the big rival: cameras, seen from both sides | https://www.ifixit.com/Guide/Guide/149371 |
| S233 | middle top model of 2021 from the big rival: port board, cables, card drawer; one straight photo, measured | https://www.ifixit.com/Guide/Guide/149373 |
| S234 | middle top model of 2021 from the big rival: loudspeaker cover; one straight photo, measured | https://www.ifixit.com/Guide/Guide/148577 |
| S235 | middle top model of 2021 from the big rival: motor | https://www.ifixit.com/Guide/Guide/149372 |
| S236 | large top model of 2021 from the big rival: size, weight, screen, battery, storage; read through a web search | https://www.samsung.com/us/app/smartphones/galaxy-s21-ultra-5g/models |
| S237 | large top model of 2021 from the big rival: colours, cameras, memory; read through a web search | https://m.gsmarena.com/samsung_galaxy_s21_ultra_5g-10596.php |
| S238 | large top model of 2021 from the big rival: both boards from all sides, chips named | https://www.ifixit.com/Guide/Guide/141188 |
| S239 | large top model of 2021 from the big rival: board and cameras in the phone, plugs, screws; straight photo, measured | https://www.ifixit.com/Guide/Guide/149716 |
| S240 | large top model of 2021 from the big rival: camera modules on the board, seen from both sides | https://www.ifixit.com/Guide/Guide/149717 |
| S241 | large top model of 2021 from the big rival: port board, cables, card drawer; straight photo, measured | https://www.ifixit.com/Guide/Guide/149529 |
| S242 | large top model of 2021 from the big rival: loudspeaker cover, battery; straight photo, measured | https://www.ifixit.com/Guide/Guide/148256 |
| S243 | large top model of 2021 from the big rival: coil plates and foil; straight photo, measured | https://www.ifixit.com/Guide/Guide/148252 |
| S244 | large top model of 2021 from the big rival: ear speaker cover; straight photo, measured | https://www.ifixit.com/Guide/Guide/149527 |
| S245 | small top model of 2022 from the big rival: size, screen, memory, colours | https://www.gsmarena.com/samsung_galaxy_s22_5g-11253.php |
| S246 | small top model of 2022 from the big rival: rated battery size, cameras, weight | https://www.samsung.com/sa_en/support/mobile-devices/enjoy-the-epic-standard-of-smartphone-experiences-with-the-galaxy-s22-series/ |
| S247 | small top model of 2022 from the big rival: both boards from both sides, chips named | https://www.ifixit.com/Guide/Guide/148072 |
| S248 | small top model of 2022 from the big rival: upper cover, main board, ear speaker; straight photos, measured | https://www.ifixit.com/Guide/Guide/155628 |
| S249 | small top model of 2022 from the big rival: coil plates, battery, plugs; straight photos, measured | https://www.ifixit.com/Guide/Guide/163932 |
| S250 | small top model of 2022 from the big rival: port board, card drawer; straight photo, measured | https://www.ifixit.com/Guide/Guide/155381 |
| S251 | small top model of 2022 from the big rival: the motor is part of the loudspeaker unit | https://www.ifixit.com/News/57567/galaxy-s22-teardowns-apple-is-making-samsung-sweat |
| S252 | middle top model of 2022 from the big rival: size, screen, battery, colours | https://www.gsmarena.com/samsung_galaxy_s22+_5g-11252.php |
| S253 | middle top model of 2022 from the big rival: size, weight, memory | https://www.phonearena.com/phones/Samsung-Galaxy-S22+_id11762 |
| S254 | middle top model of 2022 from the big rival: coil plates, loudspeaker, battery; straight photos, measured | https://www.ifixit.com/Guide/Guide/163953 |
| S255 | middle top model of 2022 from the big rival: upper cover, main board, cameras; straight photos, measured | https://www.ifixit.com/Guide/Guide/155215 |
| S256 | middle top model of 2022 from the big rival: port board, card drawer; straight photo, measured | https://www.ifixit.com/Guide/Guide/155212 |
| S257 | big top model of 2022 from the big rival: size, screen, battery, memory | https://www.gsmarena.com/samsung_galaxy_s22_ultra_5g-11251.php |
| S258 | big top model of 2022 from the big rival: size, weight, cameras | https://www.phonearena.com/phones/Samsung-Galaxy-S22-Ultra_id11761 |
| S259 | big top model of 2022 from the big rival: the colours sold in the maker's own web shop | https://news.samsung.com/global/introducing-the-galaxy-s22-series-online-exclusive-colors |
| S260 | big top model of 2022 from the big rival: coil plates, battery, cables; straight photos, measured | https://www.ifixit.com/Guide/Guide/163948 |
| S261 | big top model of 2022 from the big rival: upper cover, main board, ear speaker and motor; straight photos, measured | https://www.ifixit.com/Guide/Guide/155139 |
| S262 | big top model of 2022 from the big rival: chips on the opened main board; straight photos, measured | https://www.ifixit.com/Guide/Guide/148073 |
| S263 | big top model of 2022 from the big rival: port board, lower cover; straight photo, measured | https://www.ifixit.com/Guide/Guide/155136 |
| S264 | big top model of 2022 from the big rival: the pen and its slot | https://www.ifixit.com/Guide/Guide/155108 |
| S265 | small top model of 2023 from the big rival: size, weight, screen, battery | https://www.samsung.com/global/galaxy/galaxy-s23/specs/ |
| S266 | small top model of 2023 from the big rival: memory, colours, battery | https://www.gsmarena.com/samsung_galaxy_s23-12082.php |
| S267 | small top model of 2023 from the big rival: coil plates, loudspeaker, battery; straight photos, measured | https://www.ifixit.com/Guide/Guide/173901 |
| S268 | small top model of 2023 from the big rival: upper cover with ear speaker, main board; straight photos, measured | https://www.ifixit.com/Guide/Guide/173909 |
| S269 | small top model of 2023 from the big rival: cameras and their plugs on the hidden side of the board | https://www.ifixit.com/Guide/Guide/174169 |
| S270 | small top model of 2023 from the big rival: port board; straight photo, measured | https://www.ifixit.com/Guide/Guide/173907 |
| S271 | small top model of 2023 from the big rival: all parts laid out, motor in the frame | https://www.ifixit.com/Teardown/Teardown/158006 |
| S272 | large top model of 2023 from the big rival: price and memory at launch | https://www.droid-life.com/?p=292084 |
| S273 | large top model of 2023 from the big rival: coil sheet, upper cover, main board; straight photos, measured | https://www.ifixit.com/Guide/Guide/177890 |
| S274 | large top model of 2023 from the big rival: the three cameras and their plugs | https://www.ifixit.com/Guide/Guide/177892 |
| S275 | large top model of 2023 from the big rival: port board; straight photo, measured | https://www.ifixit.com/Guide/Guide/177895 |
| S276 | large top model of 2023 from the big rival: order of taking apart | https://www.ifixit.com/Teardown/Teardown/158094 |
| S277 | big top model of 2023 from the big rival: size, screen, battery, memory | https://www.gsmarena.com/samsung_galaxy_s23_ultra-12024.php |
| S278 | big top model of 2023 from the big rival: size, weight, price | https://www.tomsguide.com/news/samsung-galaxy-s23-ultra-specs |
| S279 | big top model of 2023 from the big rival: coil plates, lower cover, battery; straight photos, measured | https://www.ifixit.com/Guide/Guide/173949 |
| S280 | big top model of 2023 from the big rival: upper cover and main board; straight photos, measured | https://www.ifixit.com/Guide/Guide/161196 |
| S281 | big top model of 2023 from the big rival: all four faces of the opened board, chips named | https://www.ifixit.com/Guide/Guide/158052 |
| S282 | big top model of 2023 from the big rival: port board, pen slot; straight photo, measured | https://www.ifixit.com/Guide/Guide/161197 |
| S283 | small top model of 2024 from the big rival: size, screen, battery, memory, colours; read through a web search | https://www.gsmarena.com/samsung_galaxy_s24-12773.php |
| S284 | small top model of 2024 from the big rival: price, which colours are web-shop only | https://www.techradar.com/news/samsung-galaxy-s24 |
| S285 | small top model of 2024 from the big rival: coil plates, heat sheet, lower cover; straight photo, measured | https://www.ifixit.com/Guide/Guide/175583 |
| S286 | small top model of 2024 from the big rival: upper cover, cameras, main board; straight photos, measured | https://www.ifixit.com/Guide/Guide/175127 |
| S287 | small top model of 2024 from the big rival: port board, screen plug, battery; straight photo, measured | https://www.ifixit.com/Guide/Guide/175097 |
| S288 | plus-size top model of 2024 from the big rival: size, screen, battery, memory; read through a web search | https://www.gsmarena.com/samsung_galaxy_s24+-12772.php |
| S289 | plus-size top model of 2024 from the big rival: weight, price; read through a web search | https://www.phonearena.com/phones/Samsung-Galaxy-S24+_id12114 |
| S290 | plus-size top model of 2024 from the big rival: coil plate, heat sheet, lower cover, battery; straight photo, measured | https://www.ifixit.com/Guide/Guide/175190 |
| S291 | plus-size top model of 2024 from the big rival: upper cover, cameras, main board in the phone; straight photos, measured | https://www.ifixit.com/Guide/Guide/175301 |
| S292 | plus-size top model of 2024 from the big rival: main board alone; photo, measured | https://www.ifixit.com/Guide/Guide/175308 |
| S293 | plus-size top model of 2024 from the big rival: port board, screen plug; straight photo, measured | https://www.ifixit.com/Guide/Guide/175295 |
| S294 | big top model of 2024 from the big rival: size, screen, battery, cameras, memory; read through a web search | https://www.gsmarena.com/samsung_galaxy_s24_ultra-12771.php |
| S295 | big top model of 2024 from the big rival: weight, titanium frame, memory, price; read through a web search | https://techradar.com/phones/samsung-galaxy-phones/samsung-galaxy-s24-ultra-specs |
| S296 | big top model of 2024 from the big rival: colours; read through a web search | https://www.tomsguide.com/news/samsung-galaxy-s24-ultra |
| S297 | big top model of 2024 from the big rival: coil plate, heat sheet, lower cover, cable plugs; straight photos, measured | https://www.ifixit.com/Guide/Guide/175800 |
| S298 | big top model of 2024 from the big rival: upper cover, laser, shields; straight photo, measured | https://www.ifixit.com/Guide/Guide/175776 |
| S299 | big top model of 2024 from the big rival: main board, cameras and their plugs; photos, measured | https://www.ifixit.com/Guide/Guide/175785 |
| S300 | big top model of 2024 from the big rival: port board; straight photo, measured | https://www.ifixit.com/Guide/Guide/175780 |
| S301 | small top model of 2025 from the big rival: size, weight, screen, battery, cameras, memory, colours; read through a web search | https://www.gsmarena.com/samsung_galaxy_s25-13610.php |
| S302 | small top model of 2025 from the big rival: price; read through a web search | https://www.phonearena.com/galaxy-s25-release-date-price-features-news |
| S303 | small top model of 2025 from the big rival: colours, price; read through a web search | https://digitaltrends.com/mobile/samsung-galaxy-s25-review |
| S304 | small top model of 2025 from the big rival: back, lenses, coil plate, covers, cables, battery label, both outer faces of the main board, port board; straight photos, measured | https://vrm24.com/instructions/how-to-disassemble-samsung-galaxy-s25-sm-s931/ |
| S305 | plus-size top model of 2025 from the big rival: size, weight, screen, battery, cameras, memory; read through a web search | https://www.gsmarena.com/samsung_galaxy_s25+-13609.php |
| S306 | plus-size top model of 2025 from the big rival: price per version; read through a web search | https://www.phonearena.com/phones/Samsung-Galaxy-S25+_id12342 |
| S307 | plus-size top model of 2025 from the big rival: coil plate, heat sheet, both covers, battery label; straight photos, measured | https://www.ifixit.com/Guide/Guide/205871 |
| S308 | plus-size top model of 2025 from the big rival: upper cover, shield, plugs, both faces of the main board; photos, straightened and measured | https://www.ifixit.com/Guide/Guide/205867 |
| S309 | plus-size top model of 2025 from the big rival: cameras and their plugs; photos, measured | https://www.ifixit.com/Guide/Guide/205870 |
| S310 | plus-size top model of 2025 from the big rival: port board; straight photo, measured | https://www.ifixit.com/Guide/Guide/205800 |
| S311 | very thin model of 2025 from the big rival: size, weight, screen, battery, cameras, memory; read through a web search | https://www.gsmarena.com/samsung_galaxy_s25_edge-13506.php |
| S312 | very thin model of 2025 from the big rival: price per version, colours; read through a web search | https://www.gsmarena.com/here_is_the_samsung_galaxy_s25_edge_pricing_breakdown-news-67752.php |
| S313 | very thin model of 2025 from the big rival: coil plate, heat sheet, covers, battery label, long cables; photos, straightened and measured | https://www.ifixit.com/Guide/Guide/190026 |
| S314 | very thin model of 2025 from the big rival: upper cover, shields, plugs, both faces of the main board; photos, straightened and measured | https://www.ifixit.com/Guide/Guide/190069 |
| S315 | very thin model of 2025 from the big rival: cameras and their plugs; photos, measured | https://www.ifixit.com/Guide/Guide/190077 |
| S316 | very thin model of 2025 from the big rival: separate charge port and the small board; photos, straightened and measured | https://www.ifixit.com/Guide/Guide/190083 |
| S317 | very thin model of 2025 from the big rival: outside, camera island; photos | https://www.ifixit.com/Guide/Guide/190024 |
| S318 | big pen model of 2025 from the big rival: size, weight, memory, cameras, battery, colours; read through a web search | https://www.samsung.com/nz/smartphones/galaxy-s25-ultra/specs/ |
| S319 | big pen model of 2025 from the big rival: price per version, working memory; read through a web search | https://www.techradar.com/phones/samsung-galaxy-phones/samsung-galaxy-s25-ultra-price |
| S320 | big pen model of 2025 from the big rival: battery label with volts, coil plug, wrap; photos | https://www.ifixit.com/Guide/Guide/204790 |
| S321 | big pen model of 2025 from the big rival: coil plate, heat sheet, covers, long cables, shields, plugs; photos, straightened and measured | https://www.ifixit.com/Guide/Guide/204794 |
| S322 | big pen model of 2025 from the big rival: four faces of the main board with the shields off, chip list; photos, straightened and measured | https://www.ifixit.com/Guide/Guide/181690 |
| S323 | big pen model of 2025 from the big rival: port board, bottom edge; photos, straightened and measured | https://www.ifixit.com/Guide/Guide/204766 |
| S324 | big pen model of 2025 from the big rival: four cameras and their plugs; photos | https://www.ifixit.com/Guide/Guide/204797 |
| S325 | big pen model of 2025 from the big rival: back cover; photos | https://www.ifixit.com/Guide/Guide/204688 |
| S326 | small top model of 2026 from the big rival: size, weight, price, battery, cameras, compared with its two bigger sisters; read through a web search | https://www.engadget.com/mobile/smartphones/samsung-galaxy-s26-vs-s26-vs-s26-ultra-comparing-the-three-new-phones-181047172.html |
| S327 | small top model of 2026 from the big rival: spec sheet, memory, colours; read through a web search | https://fi.google.com/about/phones/samsung-galaxy-s26-specs |
| S328 | small top model of 2026 from the big rival: back face of the main board; photo, straightened and measured | https://www.notebookcheck.net/The-Galaxy-S26-might-be-more-repairable-than-iPhone-17-shows-YouTube-teardown.1256905.0.html |
| S329 | small top model of 2026 from the big rival: spare parts one by one: coil with heat sheet, both covers, port board, cables, cameras, battery label, frame, back cover; photos, straightened and measured | https://2repair.parts/category/samsung-sm-s942-galaxy-s26-2080 |
| S330 | middle top model of 2026 from the big rival: size, weight, price, battery, screen, cameras, colours; read through a web search | https://www.engadget.com/mobile/smartphones/samsung-galaxy-s26-vs-s26-vs-s26-ultra-comparing-the-three-new-phones-181047172.html |
| S331 | middle top model of 2026 from the big rival: spare parts one by one: frame, coil with heat sheet, both covers, port board, cables, cameras, battery, back cover; photos, straightened and measured | https://2repair.parts/category/samsung-sm-s947-galaxy-s26-plus-2079 |
| S332 | largest top model of 2026 from the big rival: spare parts one by one: frame, coil with heat sheet, both covers, port board, cables, cameras, battery, motor, back cover; photos, straightened and measured | https://2repair.parts/product/samsung-sm-s948-galaxy-s26-ultra-rear-nfc-wireless-charging-antenna-50376 |
| S333 | largest top model of 2026 from the big rival: teardown: order of taking apart, battery wrap, repair score | https://www.ifixit.com/News/116328 |
| S334 | largest top model of 2026 from the big rival: teardown: two battery cables of 30 W each, battery label, battery and board from behind; stills | https://9to5google.com/2026/03/24/galaxy-s26-ultra-teardown-easy-battery-repairs-parts/ |
| S335 | largest top model of 2026 from the big rival: teardown: all parts from above, main board from both sides | https://www.phonerepairguru.com/news/68cifi6wxndxpwqy4rkddervtaxfw2 |
| S336 | small top model of 2020 from the search company: size, weight, screen, battery, cameras, memory, colours; read through a web search | https://www.gsmarena.com/google_pixel_5-10386.php |
| S337 | small top model of 2020 from the search company: main board repair guide: order of taking apart, all screws with lengths, photos from above, straightened and measured | https://www.ifixit.com/Guide/Google+Pixel+5+Motherboard+Replacement/140529 |
| S338 | small top model of 2020 from the search company: spare parts one by one: body, board from both sides, fingerprint reader with cable, cameras, screen from behind, loudspeaker, battery, aerials; photos | https://2repair.parts/ |
| S339 | top model of 2021 from the search company: size, weight, screen, battery, cameras, memory; read through a web search | https://www.gsmarena.com/google_pixel_6-11037.php |
| S340 | top model of 2021 from the search company: battery repair guide: order of taking apart, cover screws, photos from above, measured | https://www.ifixit.com/Guide/Google+Pixel+6+Battery+Replacement/148798 |
| S341 | top model of 2021 from the search company: loudspeaker repair guide: screws and the board under the sound box | https://www.ifixit.com/Guide/Google+Pixel+6+Loudspeaker+Replacement/148961 |
| S342 | top model of 2021 from the search company: rear camera repair guide: screws, plugs and the top of the board | https://www.ifixit.com/Guide/Google+Pixel+6+Rear+Camera+Replacement/148959 |
| S343 | top model of 2021 from the search company: spare parts one by one: body with back glass, screen from behind, cover, cameras, loudspeaker, battery; photos | https://2repair.parts/category/google-pixel-6-907 |
| S344 | big top model of 2021 from the search company: size, weight, screen, battery, cameras, memory; read through a web search | https://www.gsmarena.com/google_pixel_6_pro-10918.php |
| S345 | big top model of 2021 from the search company: battery repair guide: order of taking apart, cover screws, screen from behind, photos from above, measured | https://www.ifixit.com/Guide/Google+Pixel+6+Pro+Battery+Replacement/148769 |
| S346 | big top model of 2021 from the search company: ear speaker repair guide: screws, and the front camera plug under it | https://www.ifixit.com/Guide/Google+Pixel+6+Pro+Earpiece+Speaker+Replacement/148962 |
| S347 | big top model of 2021 from the search company: rear camera repair guide: plate over the plugs, screws, the top of the board | https://www.ifixit.com/Guide/Google+Pixel+6+Pro+Rear+Camera+Replacement/148964 |
| S348 | big top model of 2021 from the search company: front camera repair guide: its place and plug | https://www.ifixit.com/Guide/Google+Pixel+6+Pro+Front+Camera+Replacement/148963 |
| S349 | big top model of 2021 from the search company: spare parts one by one: body with back glass, screen from behind, cover, cameras, ear speaker, battery; photos | https://2repair.parts/product/google-pixel-6-pro-back-battery-cover-sorta-sunny-25761 |
| S350 | top model of 2022 from the search company: size, weight, screen, battery, cameras, memory; read through a web search | https://www.gsmarena.com/google_pixel_7-11903.php |
| S351 | top model of 2022 from the search company: main board repair guide: the whole order of taking apart, every screw, the board alone, card reader; photos measured | https://www.ifixit.com/Guide/Google+Pixel+7+Motherboard+Replacement/154683 |
| S352 | top model of 2022 from the search company: metal cover repair guide: nine screws and the clip over the screen plug | https://www.ifixit.com/Guide/Google+Pixel+7+Midframe+Replacement/154674 |
| S353 | top model of 2022 from the search company: spare parts one by one: body with back glass, screen from behind, cover, cameras, both speakers, card tray, battery; photos | https://2repair.parts/product/google-pixel-7-back-battery-cover-lemongrass-green-28827 |
| S354 | big top model of 2022 from the search company: size, weight, screen, battery, cameras, memory; read through a web search | https://www.gsmarena.com/google_pixel_7_pro-11908.php |
| S355 | big top model of 2022 from the search company: main board repair guide: the whole order of taking apart, every screw, photos from above with and without the cover, measured | https://www.ifixit.com/Guide/Google+Pixel+7+Pro+Motherboard+Replacement/154523 |
| S356 | big top model of 2022 from the search company: loudspeaker repair guide: glued in, comes out after the main board | https://www.ifixit.com/Guide/Google+Pixel+7+Pro+Loudspeaker+Replacement/154522 |
| S357 | big top model of 2022 from the search company: spare parts one by one: body with back glass, screen from behind, cameras, both speakers, two small top boards, battery; photos | https://2repair.parts/product/google-pixel-7-pro-back-battery-cover-hazel-grey-28838 |
| S358 | small top model of 2023 from the search company: size, weight, screen, battery, memory, colours; read through a web search | https://www.gsmarena.com/google_pixel_8-12546.php |
| S359 | small top model of 2023 from the search company: main board repair guide: the whole order of taking apart, every screw, photos from above with and without the cover, measured | https://www.ifixit.com/Guide/Google+Pixel+8+Logic+Board+Replacement/166181 |
| S360 | small top model of 2023 from the search company: ear speaker repair guide: its screw and plug | https://www.ifixit.com/Guide/Google+Pixel+8+Earpiece+Speaker+Replacement/166196 |
| S361 | small top model of 2023 from the search company: spare parts one by one: body with back glass, screen from behind, cameras, both speakers, screen clip, battery; photos | https://2repair.parts/product/google-pixel-8-back-battery-cover-hazel |
| S362 | big top model of 2023 from the search company: size, weight, screen, battery, cameras, memory, colours; read through a web search | https://www.gsmarena.com/google_pixel_8_pro-12545.php |
| S363 | big top model of 2023 from the search company: main board repair guide: the whole order of taking apart, every screw, the board from both sides; photos measured | https://www.ifixit.com/Guide/Google+Pixel+8+Pro+Logic+Board+Replacement/165775 |
| S364 | big top model of 2023 from the search company: ear speaker repair guide: its screw | https://www.ifixit.com/Guide/Google+Pixel+8+Pro+Earpiece+Speaker+Replacement/165771 |
| S365 | big top model of 2023 from the search company: spare parts one by one: body with back glass, screen from behind, cameras, both speakers, metal cover, small boards, battery; photos | https://2repair.parts/product/google-pixel-8-pro-main-shield-31467 |
| S366 | base model of 2024 from the search company: size, weight, screen, battery, cameras, memory, colours; read through a web search | https://m.gsmarena.com/google_pixel_9-13219.php |
| S367 | base model of 2024 from the search company: main board repair guide: the whole order of taking apart, every screw, the board from both sides; photos measured | https://www.ifixit.com/Guide/Google+Pixel+9+Motherboard+Replacement/175936 |
| S368 | base model of 2024 from the search company: battery repair guide: covers, both long cables, port board and lower end; photos measured | https://www.ifixit.com/Guide/Google+Pixel+9+Battery+Replacement/175889 |
| S369 | base model of 2024 from the search company: screen repair guide: the screen comes off from the front, its plug sits on the hidden side of the port board | https://www.ifixit.com/Guide/Google+Pixel+9+Screen+Replacement/175887 |
| S370 | base model of 2024 from the search company: spare parts one by one: back glass, body, port board from both sides, cables, cameras, lamp, corner board; photos | https://2repair.parts/product/google-pixel-9-charging-port-flex-sim-card-reader-40727 |
| S371 | smaller pro model of 2024 from the search company: size, weight, screen, battery, cameras, memory, colours; read through a web search | https://store.google.com/gb/product/pixel_9_pro_specs?hl=en-UK |
| S372 | smaller pro model of 2024 from the search company: battery repair guide: the whole order of taking apart, every screw, straight views of the upper and lower end; photos measured | https://www.ifixit.com/Guide/Google+Pixel+9+Pro+Battery+Replacement/176343 |
| S373 | smaller pro model of 2024 from the search company: rear camera repair guide: main board from both sides, the three camera plugs; photos measured | https://www.ifixit.com/Guide/Google+Pixel+9+Pro+Rear+Cameras+Replacement/175813 |
| S374 | smaller pro model of 2024 from the search company: screen repair guide: the screen comes off from the front, a small bracket holds its plug | https://www.ifixit.com/Guide/Google+Pixel+9+Pro+Screen+Replacement/176109 |
| S375 | smaller pro model of 2024 from the search company: spare parts one by one: back glass, body, port board, cables, cameras, screen; photos | https://2repair.parts/product/google-pixel-9-pro-charging-port-flex-sim-card-reader-40725 |
| S376 | smaller pro model of 2024 from the search company: chip photos of the bigger sister model: which chip sits where | https://www.ifixit.com/Guide/Google+Pixel+9+Pro+XL+Chip+ID/176196 |
| S377 | larger pro model of 2024 from the search company: size, weight, screen, battery, cameras, memory, colours; read through a web search | https://store.google.com/us/product/pixel_9_pro_specs |
| S378 | larger pro model of 2024 from the search company: battery repair guide: the whole order of taking apart, every screw, straight views of both ends; photos measured | https://www.ifixit.com/Guide/Google+Pixel+9+Pro+XL+Battery+Replacement/175932 |
| S379 | larger pro model of 2024 from the search company: rear camera repair guide: upper end, main board, camera plugs on the hidden side; photos measured | https://www.ifixit.com/Guide/Google+Pixel+9+Pro+XL+Rear+Cameras+Replacement/175703 |
| S380 | larger pro model of 2024 from the search company: screen repair guide: back of the screen, bracket over its plug | https://www.ifixit.com/Guide/Google+Pixel+9+Pro+XL+Screen+Replacement/176564 |
| S381 | larger pro model of 2024 from the search company: spare parts one by one: back glass, body, port board, corner board, cables, battery, screen; photos | https://2repair.parts/category/google-pixel-9-pro-xl-1701 |
| S382 | small model of 2025 from the search company: size, weight, screen, battery, cameras, memory, colours; read through a web search | https://store.google.com/gb/product/pixel_10_specs?hl=en-gb |
| S383 | small model of 2025 from the search company: battery repair guide: the whole order of taking apart, every screw, straight views of both ends; photos measured | https://www.ifixit.com/Guide/Google+Pixel+10+Battery+Replacement/196783 |
| S384 | small model of 2025 from the search company: rear camera repair guide: camera plugs and the main board under the cameras; photos measured | https://www.ifixit.com/Guide/Google+Pixel+10+Rear+Cameras+Replacement/196809 |
| S385 | small model of 2025 from the search company: port board repair guide: port board, its plugs and the motor; photos measured | https://www.ifixit.com/Guide/Google+Pixel+10+USB-C+Board+Replacement/196813 |
| S386 | small model of 2025 from the search company: screen repair guide: back of the screen, clip over its plug | https://www.ifixit.com/Guide/Google+Pixel+10+Screen+Replacement/196282 |
| S387 | small model of 2025 from the search company: spare parts one by one: back glass, body, port board, cables, covers, loudspeaker, battery, screen; photos | https://2repair.parts/category/google-pixel-10-1970 |
| S388 | pro model of 2025 from the search company: size, weight, screen, battery, cameras, memory, colours; read through a web search | https://store.google.com/my/product/pixel_10_pro_specs?hl=en |
| S389 | pro model of 2025 from the search company: battery repair guide: order of taking apart, screws, battery, wide cable under it; photos measured | https://www.ifixit.com/Guide/Google+Pixel+10+Pro+Battery+Replacement/199638 |
| S390 | pro model of 2025 from the search company: fast-radio aerial repair guide: main board, cameras, front camera bracket; photos measured | https://www.ifixit.com/Guide/Google+Pixel+10+Pro+mmWave+Antenna+Removal/199540 |
| S391 | pro model of 2025 from the search company: port board repair guide: port board, its plugs and the motor | https://www.ifixit.com/Guide/Google+Pixel+10+Pro+USB-C+Board+Replacement/199644 |
| S392 | pro model of 2025 from the search company: screen repair guide: back of the screen and its cable | https://www.ifixit.com/Guide/Google+Pixel+10+Pro+Screen+Replacement/199628 |
| S393 | pro model of 2025 from the search company: spare parts one by one; photos | https://2repair.parts/category/google-pixel-10-pro-1971 |
| S394 | large pro model of 2025 from the search company: size, weight, screen, battery, cameras, memory, colours; read through a web search | https://store.google.com/gb/product/pixel_10_pro_specs?hl=en-gb |
| S395 | large pro model of 2025 from the search company: battery repair guide: order of taking apart, screws, both steel plates, battery, copper plate and wide cable under it; photos measured | https://www.ifixit.com/Guide/Google+Pixel+10+Pro+XL+Battery+Replacement/201029 |
| S396 | large pro model of 2025 from the search company: front camera repair guide: main board, cameras and their plugs; photos measured | https://www.ifixit.com/Guide/Google+Pixel+10+Pro+XL+Front+Camera+Removal/200817 |
| S397 | large pro model of 2025 from the search company: port board repair guide: port board, its plugs, loudspeaker and motor; photos measured | https://www.ifixit.com/Guide/Google+Pixel+10+Pro+XL+USB-C+Board+Removal/200912 |
| S398 | large pro model of 2025 from the search company: screen repair guide: back of the screen and its cable | https://www.ifixit.com/Guide/Google+Pixel+10+Pro+XL+Screen+Replacement/200994 |
| S399 | large pro model of 2025 from the search company: spare parts one by one; photos | https://2repair.parts/category/google-pixel-10-pro-xl-1972 |
| S400 | top model of 2020 from the small-grain company: size, weight, screen, battery, cameras, memory; read through a web search | https://www.gsmarena.com/xiaomi_mi_10_5g-10082.php |
| S401 | top model of 2020 from the small-grain company: colours, memory; read through a web search | https://www.xda-developers.com/xiaomi-mi-10-5g-108mp-camera-snapdragon-865-ad-free-miui-india-launch/ |
| S402 | top model of 2020 from the small-grain company: battery repair guide: order of taking apart, screws, coil, covers, main board, battery; photos measured | https://www.ifixit.com/Guide/Xiaomi+Mi+10+Battery+Replacement/136404 |
| S403 | top model of 2020 from the small-grain company: back glass repair guide; photos | https://www.ifixit.com/Guide/Xiaomi+Mi+10+Rear+Glass+Replacement/136405 |
| S404 | top model of 2020 from the small-grain company: chip photos of both sides of the main board and of the small board; measured | https://www.techinsights.com/blog/xiaomi-mi-10-teardown-analysis |
| S405 | Pro model of 2020 from the small-grain company: size, weight, screen, battery, cameras, memory; read through a web search | https://m.gsmarena.com/xiaomi_mi_10_pro_5g-10055.php |
| S406 | Pro model of 2020 from the small-grain company: review: colours, cameras; read through a web search | https://www.tomsguide.com/au/reviews/xiaomi-mi-10-pro-5g |
| S407 | Pro model of 2020 from the small-grain company: photo of all parts laid out; measured | https://www.gizguide.com/2020/02/xiaomi-mi-10-pro-official-teardown.html |
| S408 | Pro model of 2020 from the small-grain company: photo of the open phone from behind, battery label; measured | https://www.notebookcheck.net/Xiaomi-Mi-10-Pro-teardown-pics-and-benchmarks-pop-up-online.454236.0.html |
| S409 | Ultra model of 2020 from the small-grain company: size, weight, cameras, colours, memory; read through a web search | https://m.gsmarena.com/xiaomi_mi_10_ultra-10361.php |
| S410 | Ultra model of 2020 from the small-grain company: split battery, charging; read through a web search | https://9to5google.com/2020/08/12/xiaomi-mi-10-ultra-goes-official-w-120x-ai-zoom-120hz-display-120w-charging/ |
| S411 | Ultra model of 2020 from the small-grain company: pictures from the maker's own teardown: all parts laid out, the open phone, the cameras; measured | https://www.gizchina.com/xiaomi/xiaomi-shows-off-mi-10-ultra-internals-through-an-official-teardown-video |
| S412 | First phone of 2021 from the small-grain company: size, weight, colours, memory; read through a web search | https://www.mi.com/global/product/mi-11/specs |
| S413 | First phone of 2021 from the small-grain company: size, cameras, battery; read through a web search | https://m.gsmarena.com/xiaomi_mi_11-10656.php |
| S414 | First phone of 2021 from the small-grain company: teardown: all parts, both sides of the board, chips; measured | https://www.ifixit.com/Teardown/Xiaomi+Mi+11+Teardown/141047 |
| S415 | First phone of 2021 from the small-grain company: battery guide: covers, screws with lengths, both battery plugs; measured | https://www.ifixit.com/Guide/Mi+11+Battery+Replacement/146370 |
| S416 | First phone of 2021 from the small-grain company: screen guide: the screen plugs into the port board; measured | https://www.ifixit.com/Guide/Mi+11+Screen+Replacement/146410 |
| S417 | Big-camera phone of 2021 from the small-grain company: size, weight, colours, memory; read through a web search | https://www.mi.com/global/product/mi-11-ultra/specs/ |
| S418 | Big-camera phone of 2021 from the small-grain company: size, cameras, second screen, battery; read through a web search | https://m.gsmarena.com/xiaomi_mi_11_ultra-10737.php |
| S419 | Big-camera phone of 2021 from the small-grain company: step-by-step repair guide: outside, all parts, screws, both sides of the board; measured | https://vrm24.com/instructions/how-to-disassemble-xiaomi-mi-11-ultra |
| S420 | Big-camera phone of 2021 from the small-grain company: teardown news: cooling, cameras; read through a web search | https://www.notebookcheck.net/Xiaomi-Mi-11-Ultra-teardown-reveals-its-elaborate-cooling-system-and-the-giant-ISOCELL-GN2-camera-system.530557.0.html |
