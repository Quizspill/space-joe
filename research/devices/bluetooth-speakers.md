# Device research: cheap Bluetooth speakers (Tier 1)

Made by the device research agent (AGENTS.md C18). The same data in code form: `src/data/devices/bluetooth-speakers.js`. All names: `src/data/names.js`.

## How to read this

- Every speaker here is **invented**, but its specs and insides come from a real speaker.
- **UNVERIFIED** means no source confirmed it, or sources disagree. It is an estimate. The reason is listed at the end of each sheet.
- S1, S2 and so on point to the source table at the bottom. That table says which facts each source gave.
- All prices, part values and fault chances are **START VALUES**.
- The first tools are the starting kit: cheap screwdriver set, plastic pry tool, multimeter, desk lamp. "Tier 2" means a soldering iron is needed.
- Real maker names appear in this file only inside web addresses. They appear nowhere in game data (the self-check proves it).

**LEGAL FLAG:** parody names are common in games, but a look-alike design can still raise legal concerns. Claude is not a lawyer. The looks below are written as "inspired by", each with changes of our own. The names were not checked against trademark lists. Nate decides how close to go.

## Chosen counts

10 base models from 5 invented companies, 37 colour versions and 5 inside versions. Years 2015 to 2020. The performance agent (C16) should confirm the count on the Dell.

| Speaker | Year | New | Used, working | Broken | Shape | Faults the starting kit can fix |
|---|---|---|---|---|---|---|
| Jabble Nibble 2 | 2018 | $40 | $15 to $27 | $4 to $10 | 86 x 71.2 x 31.6 mm | 82 in 100 |
| Jabble Dangle 3 | 2018 | $60 | $20 to $35 | $6 to $14 | 97 x 137 x 46 mm | 100 in 100 |
| Hanker Loudbar 2 | 2017 | $50 | $18 to $32 | $6 to $13 | 168 x 56 x 47 mm | 74 in 100 |
| Hanker Loudbar Pint | 2016 | $30 | $11 to $19 | $3 to $7 | 67 x 67 x 67 mm | 77 in 100 |
| Phony Thudling 10 | 2017 | $60 | $18 to $32 | $5 to $12 | 75 x 91 x 75 mm | 75 in 100 |
| Kathumpo Rumble Loaf | 2017 | $36 | $15 to $25 | $4 to $10 | 175 x 60 x 56 mm | 85 in 100 |
| Kathumpo Wedge 3 | 2015 | $30 | $11 to $19 | $3 to $8 | 133 x 66 x 66 mm | 37 in 100 |
| Kathumpo Bruiser II | 2018 | $26 | $11 to $18 | $3 to $8 | 198 x 64 x 51 mm | 80 in 100 |
| MehDay Square Loop | 2018 | $20 | $8 to $15 | $2 to $5 | 79.5 x 79.5 x 35 mm | 69 in 100 |
| MehDay Big Puck | 2020 | $30 | $11 to $19 | $3 to $8 | 90 x 51 x 90 mm | 80 in 100 |

**Good first repairs:** Square Loop (fewest parts), then Nibble 2 and Loudbar Pint. **Bad first repair:** Wedge 3, because its battery is soldered in.

## Faults: what the player sees and how to find the cause

| Fault | What it looks like | Why it happens | How to test |
|---|---|---|---|
| Dead battery | Plays only while plugged in, dies in minutes, or does nothing at all. | Age and many charges, or left empty in a drawer for years. | Multimeter on the battery plug: a full cell is about 4.2 V and a healthy one stays above about 3 V. 0 V can be the safety circuit switched off: try charging it once before calling it dead. |
| Swollen battery | Case seam or grille pushed open, puffy pouch, sometimes a sweet smell. | Gas inside an old, overheated or over-charged pouch cell. | Look and touch gently. Never press, bend, charge or pry under it with metal. |
| Dirt in the charge port | Cable will not push all the way in, or charges only at an angle. | Pocket lint, sand or dried drink packed into the port. | Look into the port under the desk lamp. Clean with a wooden or plastic pick, power off. |
| Broken charge port | No charging light, or it charges only while the cable is held to one side. | Pulled or bent by the cable until the solder joints or pins broke. | Try a known good cable. Then see if the port moves, and measure for about 5 V behind it with the cable in. |
| Plug shaken loose inside | Dead, silent or crackling after a drop. Changes when shaken. | A drop pulled a small plug part of the way out of its socket. | Open it and push each plug home. The fault goes away. |
| Torn wire | No sound or no power, often after someone opened it before. | The front was pulled off too fast, or a wire was pinched in the seam. | Multimeter on continuity from one end of the wire to the other: no beep. |
| Blown driver | Silent, or a harsh scratch and buzz at every volume. | Played at full volume for a long time until the voice coil burnt or came loose. | Unplug it and measure the two terminals: a good driver reads a little under its rated ohms. No reading means a broken coil. |
| Rattling sound | Buzz on bass notes only. | A loose screw or grille, sand on the cone, or a passive radiator coming away from its frame. | Press the grille, then each part, while a bass note plays. The buzz stops when the loose part is held. |
| Worn or stuck buttons | A button needs a hard press, stays down or does nothing. | Sticky dirt under the rubber, or the small click switch on the board is worn out. | Lift the rubber and press the switch itself. If it clicks and works, only the rubber or dirt was at fault. |
| Corroded contacts | Works on and off, or dead. White or green crust on plugs, screws and the port. | Water got in, often through an open port flap or a broken seal. | Look at every plug and the port under the lamp. Keep the power off until it is clean and dry. |
| Dead main board | Good battery and good port, but no light and no sound. | Water, a short, or a failed charging, amplifier or Bluetooth chip. | Battery and driver both measure good and the board still does nothing. |
| Bad seal | Hisses or whistles on bass, or lets water in. | The rubber gasket was pinched, torn or left out by an earlier repair. | Look all the way around the gasket. It must sit in its groove without a gap. |

Battery and driver test numbers: S25, S62, S63. The chance of each fault (in the sheets) is Claude's guess, shaped by which faults the repair pages mention.

## Jabble Nibble 2 (JB-N2)

Sources: specs S1; price S2, S3; insides S4, S5, S6; faults S4, S5, S7.

### Specs

| | |
|---|---|
| Released | 2018 |
| Price new | $40 (START VALUE) |
| Second-hand | working $15 to $27, broken $4 to $10 (START VALUES, Claude's estimate) |
| Size (width, height, depth) | 86 x 71.2 x 31.6 mm |
| Weight | 184 g |
| Drivers | 1 x 40 mm, 3 W each, 4 ohms **UNVERIFIED** |
| Passive radiators | 1 |
| Battery | lithium pouch, 3.7 V, 730 mAh, 1 cell |
| Battery to board | plugs in, 2 wires; held by sticky tape to the case floor |
| Ports | micro-USB, audio jack |
| Bluetooth | 4.1 |
| Play / charge time | 5 h / 2.5 h |
| Water protection | IPX7 |
| Buttons | power, Bluetooth, volume down, volume up, play/pause |
| Lights | one small white and blue light behind the grille, top centre **UNVERIFIED** |

### Look (for the modeller)

A palm-sized brick with soft, rounded corners, a little wider than tall and as thick as two fingers. The sides and back are one piece of matte rubber. The whole front is a flat perforated metal-look plastic grille set 1 mm inside the rubber rim. Five raised button symbols moulded into the top edge. A thin rubber flap on the right side covers the charge port and the audio jack. Our own look: wave-shaped rows of holes in the grille and a small raised name badge low on the left, not a big printed logo across the front.

### Versions

- Colour: Coal black `#1d1e20`
- Colour: Pool blue `#2c62a8`
- Colour: Brick red `#b3322c`
- Colour: Mint `#8fcdbb`
- Colour: Sand `#cbb48a`
- Inside version: **Second main board**. A later main board with a different layout. The two boards do not fit each other, so check the board before buying a donor.

### Real insides

| Part | Count | Where | Held by | Joined to the board | Scrapping | Value each |
|---|---|---|---|---|---|---|
| Front grille | 1 | whole front face | clips around the edge | not joined | keep as a spare | $1 to $3 |
| Inner front frame with passive radiator | 1 | directly behind the grille; oval radiator beside the driver | 4 corner screws | not joined | keep as a spare | $1 to $3 |
| 40 mm driver | 1 | on the back of the inner frame, left half | 4 screws | plug | worth selling | $2 to $5 |
| Main board (Bluetooth, amplifier, charging, port, jack, 5 click switches) | 1 | L shape: a strip along the top edge for the buttons and a wider part down the right side | 1 screw and slots in the case | plug | worth selling | $8 to $14 |
| 730 mAh pouch battery | 1 | flat on the case floor under the wide part of the board | sticky tape | plug | keep as a spare | $3 to $6 |
| Foam pads | 2 | between the board and the battery, and along the bottom wall | own glue | not joined | scrap | $0 |
| Rubber-covered case with port flap | 1 | back and sides | everything else mounts to it | not joined | scrap | $0 to $1 |

### Screws

| Count | Bit | Length | Holds | Hidden under |
|---|---|---|---|---|
| 4 | T6 star | 9 mm | inner front frame to case | the front grille |
| 4 | T6 star **UNVERIFIED** | 9 mm | driver to inner frame | the inner frame (from behind) |
| 1 **UNVERIFIED** | T6 star | 9 mm | main board to case | the inner frame |

### Taking it apart

1. Start at a corner. Work the pry tool along the rim and pop the grille clips one at a time. *(pry tool)*  
   Can go wrong: Rushing snaps clips or creases the grille, and the rubber rim tears.
2. Undo the 4 corner screws. *(screwdriver)*  
   Can go wrong: They are star screws: a cross bit rounds them off.
3. Lift the inner frame a little and fold it open like a book. *(hands)*  
   Can go wrong: The driver wires are short. Pulling tears them off the driver.
4. Pull the driver plug straight out of the board, then undo the 4 driver screws. *(tweezers or fingers)*  
   Can go wrong: Pulling the wires instead of the plug. A slipping driver can go through the cone.
5. Pull the battery plug. *(tweezers or fingers)*  
   Can go wrong: Do this before touching the board: metal across the plug makes sparks.
6. Undo the board screw and tilt the board out, port side last. *(screwdriver)*  
   Can go wrong: Forcing it bends the port or cracks the thin button strip.
7. Slide the pry tool under the battery and peel it off its tape. *(pry tool)*  
   Can go wrong: Bending or stabbing the pouch can start a fire.

### Common faults

| Chance | Fault | Tools | Repair |
|---|---|---|---|
| 30 in 100 | Dead battery | starting kit | Unplug it, peel it off, tape in a new one. |
| 15 in 100 | Dirt in the charge port | starting kit | Clean the port. |
| 18 in 100 | Broken charge port | Tier 2 | Solder a new port. Tier 1 way: swap in a matching donor main board, everything on it unplugs. |
| 10 in 100 | Blown driver | starting kit | Swap the driver: 1 plug, 4 screws. |
| 8 in 100 | Worn or stuck buttons | starting kit | Clean under the rubber. A dead switch needs Tier 2 or a donor board. |
| 8 in 100 | Corroded contacts | starting kit | Clean the plugs and port and dry it for a night. Eaten board tracks need a donor board. |
| 6 in 100 | Swollen battery | starting kit | Lift it out slowly with plastic only and fit a new one. |
| 5 in 100 | Plug shaken loose inside | starting kit | Push the plug home. |

### Not verified, and why

- `drivers.ohms`: not in the sources; 4 ohms is usual for this size
- `parts.driver.where`: left or right half depends on which way the speaker is held in the photos
- `screws.driver.drive`: one guide says star screws for the front, another says cross screws; the older generation uses star screws everywhere
- `screws.board.count`: one screw can be seen in the photos and the older generation has one, but no guide lists it
- `led`: the light can be seen in photos; its colours are not stated

## Jabble Dangle 3 (JB-D3)

Sources: specs S8, S9; price S2; insides S10, S11, S12, S13; faults S14, S11.

### Specs

| | |
|---|---|
| Released | 2018 |
| Price new | $60 (START VALUE) |
| Second-hand | working $20 to $35, broken $6 to $14 (START VALUES, Claude's estimate) |
| Size (width, height, depth) | 97 x 137 x 46 mm |
| Weight | 220 g |
| Drivers | 1 x 40 mm, 3.3 W each, 4 ohms **UNVERIFIED** |
| Passive radiators | 1 |
| Battery | lithium pouch, 3.7 V, 1000 mAh, 1 cell |
| Battery to board | plugs in, 4 wires **UNVERIFIED**; held by strong glue to the case floor |
| Ports | micro-USB, audio jack |
| Bluetooth | 4.1 |
| Play / charge time | 10 h / 3 h |
| Water protection | IPX7 |
| Buttons | power, Bluetooth, volume down, play/pause, volume up **UNVERIFIED** |
| Lights | one white light on top |

### Look (for the modeller)

A thick round puck, domed at the front, with a metal carabiner loop that runs all the way around the body and forms a hook at the top. The front is tightly woven fabric over a stiff dome. Minus, play and plus symbols are printed high on the fabric and press through it. The back is soft rubber with a shallow ring. A rubber flap at the bottom covers the port and jack. Our own look: a square-shouldered hook with a coloured gate, a two-tone fabric weave and a small woven side tag for the name, not a bright rectangle badge.

### Versions

- Colour: Slate grey `#7d8288`
- Colour: Coal black `#202124`
- Colour: Deep blue `#1f4e7a`
- Colour: Blush pink `#d9a3a5`
- Colour: Ember red `#a92f2a`

### Real insides

| Part | Count | Where | Held by | Joined to the board | Scrapping | Value each |
|---|---|---|---|---|---|---|
| Fabric front dome | 1 | whole front | strong glue around the edge | not joined | keep as a spare | $2 to $4 |
| Inner front frame with oval passive radiator and 3 button posts | 1 | under the fabric dome | 5 rim screws | not joined | keep as a spare | $2 to $4 |
| 40 mm driver with long magnet | 1 | on the inner frame, beside the radiator; its magnet sits in a round hole in the board | 2 screws | plug | worth selling | $3 to $6 |
| Button cable, 4 wires in foam | 1 | from the front buttons to the board | its plug | plug | keep as a spare | $1 to $2 |
| Metal carabiner loop | 1 | around the body, between front and back | pinched between the two halves; tabs allow one direction only | not joined | worth selling | $3 to $6 |
| Round main board with a hole for the magnet | 1 | middle layer | 4 screws | plug | worth selling | $9 to $15 |
| Microphone on thin wires | 1 | side wall | glue | soldered | scrap | $0 to $1 |
| 1000 mAh pouch battery | 1 | flat on the case floor under the board | strong glue | plug | keep as a spare | $4 to $7 |
| Port board (charge port and jack, in 2 pieces) | 1 | bottom edge, beside the battery | 3 screws under black rubbery sealing resin | plug | worth selling | $3 to $6 |
| Round rubber gasket | 1 | in a groove around the back shell | its groove | not joined | keep as a spare | $0 to $1 |
| Back shell with port flap | 1 | back | everything else mounts to it | not joined | scrap | $0 to $1 |

### Screws

| Count | Bit | Length | Holds | Hidden under |
|---|---|---|---|---|
| 5 | cross PH1 | 6.3 mm | front frame to back shell | the glued fabric dome |
| 2 | cross PH2 | 6.3 mm | driver to front frame | the fabric dome |
| 4 | cross PH1 | **UNVERIFIED** | main board to back shell | the front frame |
| 3 | cross PH0 | **UNVERIFIED** | port board to back shell | black sealing resin |

### Taking it apart

1. Work the pry tool around the whole edge of the fabric dome until the glue lets go. *(pry tool)*  
   Can go wrong: The glue is strong. Lifting one side too far kinks the dome. Mild heat makes it easier.
2. Undo the 5 rim screws. *(screwdriver)*  
   Can go wrong: The two middle screws beside the driver are not rim screws. Leave them.
3. Lift the front frame and fold it aside. *(hands)*  
   Can go wrong: Two short cables still join the halves. The gasket can fall out of its groove.
4. Pull the driver plug and the button plug. *(tweezers or fingers)*  
   Can go wrong: Pull straight up on the plug, not the wires.
5. Undo the 2 driver screws and lift the driver out. *(screwdriver)*  
   Can go wrong: These need a bigger cross bit. A small bit strips them.
6. Lift the metal loop off. *(hands)*  
   Can go wrong: It goes back one way only. Forcing it bends the tabs.
7. Pull the battery plug and the port board plug. *(tweezers or fingers)*  
   Can go wrong: Battery wires are short and the plug is close to other metal parts.
8. Undo the 4 board screws and lay the board to the side. *(screwdriver)*  
   Can go wrong: The microphone is still joined by two hair-thin soldered wires.
9. Work the pry tool around the battery, a little on each side, until the glue lets go. *(pry tool)*  
   Can go wrong: Strong glue. Bending the pouch can start a fire.
10. Peel the black resin off the port board, undo its 3 screws and lift it out. *(pry tool)*  
   Can go wrong: Slow work beside the battery: take the battery out first. The seal is gone afterwards.

### Common faults

| Chance | Fault | Tools | Repair |
|---|---|---|---|
| 28 in 100 | Dead battery | starting kit | Unplug it, free it from the glue, stick in a new one. |
| 14 in 100 | Dirt in the charge port | starting kit | Clean the port. |
| 16 in 100 | Broken charge port | starting kit | Swap the whole port board: it plugs in, but the resin must be peeled off first. Soldering a new port on needs Tier 2. |
| 10 in 100 | Rattling sound | starting kit | Refit the fabric dome: its glue has let go on one side. |
| 9 in 100 | Blown driver | starting kit | Swap the driver: 1 plug, 2 screws. |
| 10 in 100 | Corroded contacts | starting kit | Clean the plugs, dry for a night, check the gasket. |
| 5 in 100 | Bad seal | starting kit | Seat the gasket again or use one from a donor. |
| 5 in 100 | Dead main board | starting kit | Swap in a donor board. The microphone wires need Tier 2, or the microphone is left out. |
| 3 in 100 | Plug shaken loose inside | starting kit | Push the plug home. |

### Not verified, and why

- `drivers.ohms`: not in the sources; 4 ohms is usual for this size
- `battery.wires`: a plug with red, black and yellow wires can be seen; four wires is read from photos
- `buttons`: the three front symbols can be seen; power and Bluetooth on the side are from the same product family
- `parts.port_board.name`: the guide says the board is in 2 parts and shows the charge port on one; the jack on the other is an inference
- `screws.board.mm`: length not given
- `screws.port.mm`: length not given

## Hanker Loudbar 2 (HK-LB2)

Sources: specs S15, S16; price S17; insides S18, S19; faults S20, S15.

### Specs

| | |
|---|---|
| Released | 2017 |
| Price new | $50 (START VALUE) |
| Second-hand | working $18 to $32, broken $6 to $13 (START VALUES, Claude's estimate) |
| Size (width, height, depth) | 168 x 56 x 47 mm |
| Weight | 357 g |
| Drivers | 2 x 38 mm **UNVERIFIED**, 6 W each, 4 ohms **UNVERIFIED** |
| Passive radiators | 1 |
| Battery | 18650 cylinders, 7.4 V, 2600 mAh **UNVERIFIED**, 2 cells |
| Battery to board | plugs in, 5 wires **UNVERIFIED**; held by strong glue and foam strips |
| Ports | micro-USB, audio jack |
| Bluetooth | 5.0 **UNVERIFIED** |
| Play / charge time | 24 h / 3 h |
| Water protection | IPX7 |
| Buttons | power, volume down, play/pause, volume up, Bluetooth **UNVERIFIED** |
| Lights | small light on the top edge beside the buttons **UNVERIFIED** |

### Look (for the modeller)

A plain, neat bar: a long box with small rounded edges, the length of a hand and three fingers high. The body is one piece of matte soft-touch rubber. The front is a thin, flat metal grille with very fine holes, set flush in a thin rim. Five raised rubber symbols in a row on top, tiny feet under it, port and jack under a rubber flap on the right end. Our own look: ribbed ends, and the name small in the lower right corner of the grille, not large in the middle.

### Versions

- Colour: Matte black `#1b1c1e`
- Colour: Navy blue `#26406b`
- Colour: Cherry red `#a5262c`
- Inside version: **Contact-pin drivers**. The drivers have no wires. Metal prongs on them press on spring contacts on the board, so they must sit in exactly the right place. One board screw.
- Inside version: **Wired drivers**. The drivers have wires to the board, and the board has 2 screws.

### Real insides

| Part | Count | Where | Held by | Joined to the board | Scrapping | Value each |
|---|---|---|---|---|---|---|
| Metal front grille | 1 | whole front | a thin line of silicone | not joined | keep as a spare | $2 to $4 |
| Driver frame with rectangular passive radiator | 1 | behind the grille; radiator in the middle | 8 screws | not joined | keep as a spare | $2 to $4 |
| Rubber gasket | 1 | around the driver frame | its groove | not joined | keep as a spare | $0 to $1 |
| 38 mm driver | 2 | one at each end of the frame | pinched under the driver frame | spring contacts (or plug, by version) | worth selling | $3 to $6 |
| Bluetooth antenna lead | 1 | left end of the board | push-on connector | plug | keep as a spare | $1 to $2 |
| Long main board (Bluetooth module, amplifier, charging, port, jack, 5 click switches) | 1 | middle layer, along the full length, switches along its top edge | 1 screw and slots | plug | worth selling | $9 to $16 |
| Battery pack of two 18650 cells | 1 | middle of the case floor, behind the board | strong glue and foam strips | plug | worth selling | $6 to $11 |
| Rubber-covered case with port flap | 1 | back, top, bottom and ends | everything else mounts to it | not joined | scrap | $0 to $1 |

### Screws

| Count | Bit | Length | Holds | Hidden under |
|---|---|---|---|---|
| 8 | cross PH1 | 10 mm | driver frame to case | the front grille |
| 1 | cross PH1 | 10 mm | main board to case | the driver frame |

### Taking it apart

1. Slide the pry tool into the seam and lift the grille a little at a time on all sides. *(pry tool)*  
   Can go wrong: The thin metal bends easily. A creased grille lowers the price.
2. Undo the 8 screws around the drivers. *(screwdriver)*  
   Can go wrong: A bit one size too small strips them.
3. Lift the driver frame out with the pry tool. *(pry tool)*  
   Can go wrong: Nicking the gasket ends the water protection.
4. Lift out both drivers. *(hands)*  
   Can go wrong: Contact-pin version: bent spring contacts mean no sound later. Wired version: unplug first.
5. Pull the antenna lead up off the board. *(tweezers or fingers)*  
   Can go wrong: Forgetting it tears the lead, and Bluetooth then reaches only a metre.
6. Undo the board screw and flip the board up. *(screwdriver)*  
   Can go wrong: The battery cable is short and still plugged in underneath.
7. Pull the battery plug from the board. *(tweezers or fingers)*  
   Can go wrong: This pack is 7.4 V: twice the spark of a small speaker.
8. Work the plastic pry tool under the battery pack until the glue lets go. *(pry tool)*  
   Can go wrong: It is glued hard. Metal tools can pierce a cell.

### Common faults

| Chance | Fault | Tools | Repair |
|---|---|---|---|
| 28 in 100 | Dead battery | starting kit | Swap the whole pack: it plugs in. Building a pack from loose cells needs Tier 2 and more. |
| 14 in 100 | Dirt in the charge port | starting kit | Clean the port. |
| 18 in 100 | Broken charge port | Tier 2 | Solder a new port. Tier 1 way: donor main board. |
| 13 in 100 | Blown driver | starting kit | Contact-pin version: lift the old one out and drop the new one in. Check which version it is first. |
| 8 in 100 | Plug shaken loose inside | starting kit | Bend the spring contact back up gently, or seat the plug. |
| 8 in 100 | Worn or stuck buttons | Tier 2 | Solder a new click switch. Cleaning alone is Tier 1. |
| 6 in 100 | Corroded contacts | starting kit | Clean the contacts and dry for a night. |
| 5 in 100 | Dead main board | starting kit | Donor main board. |

### Not verified, and why

- `drivers.ohms`: not in the sources; 4 ohms is usual for this size
- `drivers.mm`: the manual says 1.5 inch (38 mm); one shop says 60 mm, which cannot fit two in this case beside a radiator
- `bluetooth`: sources disagree: 4.0 in one listing, 5.0 in the manual; probably an early and a late version
- `battery.mAh`: sold as 5200 mAh, which counts both cells side by side at 3.7 V; wired in a row as the guide says, it is 2600 mAh at 7.4 V. Same energy
- `battery.wires`: counted from a photo of the plug
- `buttons`: five symbols can be seen; their order is not stated
- `led`: position not stated

## Hanker Loudbar Pint (HK-LP1)

Sources: specs S21, S22; price S23; insides S24; faults S24, S25.

### Specs

| | |
|---|---|
| Released | 2016 **UNVERIFIED** |
| Price new | $30 (START VALUE) |
| Second-hand | working $11 to $19, broken $3 to $7 (START VALUES, Claude's estimate) |
| Size (width, height, depth) | 67 x 67 x 67 mm |
| Weight | 215 g |
| Drivers | 1 x 45 mm **UNVERIFIED**, 5 W each, 4 ohms **UNVERIFIED** |
| Passive radiators | 1 |
| Battery | lithium pouch, 3.7 V, 1800 mAh **UNVERIFIED**, 1 cell |
| Battery to board | plugs in, 2 wires; held by glue on one face, to the back of the driver |
| Ports | micro-USB, audio jack, memory card slot |
| Bluetooth | 4.0 **UNVERIFIED** |
| Play / charge time | 15 h / 4 h **UNVERIFIED** |
| Water protection | none |
| Buttons | power (slide switch), volume up, play/pause, volume down |
| Lights | two tiny lights (white and blue) near the ports |

### Look (for the modeller)

A small metal-look can, as wide as it is tall, with a big soft curve at the top edge. The body is smooth satin-painted plastic. The top is a flat round grille of small holes, set in a thin groove. A tall, narrow rubber pill with plus, play and minus runs down the front. A thin seam near the bottom shows where the base comes off. Slide switch, card slot, jack and charge port sit in a row in the base, at the back. Our own look: a spiral hole pattern, and a coloured ring in the seam.

### Versions

- Colour: Satin black `#232427`
- Colour: Metal red `#9c2630`
- Colour: Ice blue `#6fa3c7`
- Colour: Soft gold `#bfa477`

### Real insides

| Part | Count | Where | Held by | Joined to the board | Scrapping | Value each |
|---|---|---|---|---|---|---|
| Round rubber foot | 1 | under the base, hides the screws | glue | not joined | keep as a spare | $0 to $1 |
| Base shell | 1 | bottom | 3 screws and sealing paste | not joined | scrap | $0 to $1 |
| Round main board (Bluetooth module on top, port, jack, card slot, slide switch) | 1 | inside the base | 4 screws | plug | worth selling | $5 to $9 |
| Loose cap of the slide switch | 1 | between the board and the base wall | nothing: it falls out | not joined | keep as a spare | $0 to $1 |
| Inner divider with round passive radiator | 1 | above the board, faces down | 4 screws and side clips | not joined | keep as a spare | $1 to $3 |
| Pouch battery | 1 | between the divider and the driver magnet | glue | plug | keep as a spare | $4 to $7 |
| Driver, faces up | 1 | top of the can | 2 screws | plug | worth selling | $3 to $5 |
| Button strip with flat ribbon | 1 | behind the rubber pill on the front | 2 screws under the rubber pill | ribbon in a latch | keep as a spare | $1 to $3 |
| Rubber button pill | 1 | front | pushed into its slot | not joined | keep as a spare | $0 to $1 |
| Can body with top grille | 1 | outside | everything else mounts to it | not joined | scrap | $0 to $1 |

### Screws

| Count | Bit | Length | Holds | Hidden under |
|---|---|---|---|---|
| 3 | cross PH1 **UNVERIFIED** | **UNVERIFIED** | base to can | the glued rubber foot |
| 4 | cross PH0 **UNVERIFIED** | **UNVERIFIED** | main board to base | the base |
| 4 | cross PH1 **UNVERIFIED** | **UNVERIFIED** | divider to can | the base |
| 2 | cross PH1 **UNVERIFIED** | **UNVERIFIED** | driver to can | the battery and divider |
| 2 | cross PH0 **UNVERIFIED** | **UNVERIFIED** | button strip to can | the rubber button pill |

### Taking it apart

1. Peel the rubber foot off the bottom. *(pry tool)*  
   Can go wrong: It is glued. Pulling fast stretches it and it never sits flat again.
2. Undo the 3 screws under it. *(screwdriver)*  
   Can go wrong: Glue left in the heads makes the bit slip.
3. Work the pry tool along the seam and open the base a finger wide. *(pry tool)*  
   Can go wrong: Three cables join the base to the can, stuck down with paste. Pulling tears them.
4. Pull the red battery plug and the white driver plug, then flip the ribbon latch and slide the ribbon out. *(tweezers or fingers)*  
   Can go wrong: A ribbon pulled without opening the latch tears.
5. Undo the 4 board screws and lift the board out of the base. *(screwdriver)*  
   Can go wrong: The slide switch cap drops out and is easy to lose.
6. Undo the 4 divider screws and lift the divider, starting opposite the ribbon. *(screwdriver)*  
   Can go wrong: The ribbon passes through the divider. Pushing a finger on the radiator tears it.
7. Pull the battery up off its glue. *(hands)*  
   Can go wrong: Pull slowly and flat. Do not fold the pouch.
8. Undo the 2 driver screws and lift the driver out. *(screwdriver)*  
   Can go wrong: The magnet pulls the screwdriver sideways.
9. Pull out the rubber pill and undo the 2 screws behind it. *(pry tool)*  
   Can go wrong: Scratching the paint around the slot.

### Common faults

| Chance | Fault | Tools | Repair |
|---|---|---|---|
| 28 in 100 | Dead battery | starting kit | Unplug it, pull it off its glue, stick in a new one. |
| 13 in 100 | Dirt in the charge port | starting kit | Clean the port. |
| 17 in 100 | Broken charge port | Tier 2 | Solder a new port. Tier 1 way: donor main board. |
| 14 in 100 | Corroded contacts | starting kit | It has no water protection at all. Clean every plug and dry for a night. |
| 9 in 100 | Worn or stuck buttons | starting kit | Swap the button strip: one ribbon, 2 screws. |
| 8 in 100 | Blown driver | starting kit | Swap the driver: 1 plug, 2 screws. |
| 6 in 100 | Torn wire | Tier 2 | Solder the wire back. A part from a donor with its own cable is the Tier 1 way. |
| 5 in 100 | Plug shaken loose inside | starting kit | Push the plug home. |

### Not verified, and why

- `year`: one board is dated October 2016; one country lists sales from 2018
- `drivers.mm`: not in the sources; estimated from the size of the can
- `drivers.ohms`: not in the sources
- `battery.mAh`: no source confirmed it; 1800 fits the size and the 15 hours claimed
- `bluetooth`: not confirmed by a source
- `hours.charge`: not in the sources
- `screws.*.drive`: the guide lists PH0 and PH1 bits but not which screw takes which
- `screws.*.mm`: lengths not given
- `variants.*`: only black was seen in the sources; the other colours are ours

## Phony Thudling 10 (PH-T10)

Sources: specs S26, S27, S28; price S29; insides S30, S31; faults S30, S25.

### Specs

| | |
|---|---|
| Released | 2017 |
| Price new | $60 (START VALUE) |
| Second-hand | working $18 to $32, broken $5 to $12 (START VALUES, Claude's estimate) |
| Size (width, height, depth) | 75 x 91 x 75 mm |
| Weight | 260 g |
| Drivers | 1 x 46 mm, 5 W each **UNVERIFIED**, 4 ohms **UNVERIFIED** |
| Passive radiators | 1 |
| Battery | lithium pouch, 3.7 V, 1400 mAh **UNVERIFIED**, 1 cell |
| Battery to board | plugs in, 3 wires **UNVERIFIED**; held by its place under the main board **UNVERIFIED** |
| Ports | micro-USB, audio jack |
| Bluetooth | 4.2 |
| Play / charge time | 16 h / 4 h **UNVERIFIED** |
| Water protection | IPX5 |
| Buttons | power/Bluetooth, volume down, volume up, play/pause/call **UNVERIFIED** |
| Lights | small lights on the lower rim beside the button symbols **UNVERIFIED** |

### Look (for the modeller)

A short, solid cylinder like a stubby drinking glass, the same width all the way up. The sides are one thick sleeve of matte rubber. The top is a slightly sunken round mesh over the driver. At the bottom is a flexible black ring with long curved slots that let the bass out under the speaker. Button symbols are moulded low on the rubber near the base, and a rubber door at the back covers the port and jack. A thin cord strap with a rubber ring hangs from the side. Our own look: shallow vertical flutes in the rubber, and the name moulded sideways near the top in the same colour.

### Versions

- Colour: Black `#1c1c1e`
- Colour: White `#e4e2dc`
- Colour: Blue `#2f5f9e`
- Colour: Orange red `#c8452b`
- Colour: Green `#6d8f5a`

### Real insides

| Part | Count | Where | Held by | Joined to the board | Scrapping | Value each |
|---|---|---|---|---|---|---|
| Flexible slotted foot ring | 1 | underside, hides the screws | glue paste | not joined | keep as a spare | $1 to $2 |
| Base with round passive radiator | 1 | bottom; the radiator faces down | 4 screws | not joined | keep as a spare | $2 to $4 |
| White plastic frame with the microphone | 1 | around the edge of the main board | 2 screws from under the board | plug | keep as a spare | $1 to $2 |
| Sticky seal around the ports | 1 | between the ports and the rubber wall | its own glue | not joined | keep as a spare | $0 to $1 |
| Round main board (Bluetooth module, amplifier, charging, port, jack, click switches) | 1 | above the base, fits very tightly | 3 screws | plug | worth selling | $8 to $14 |
| 1400 mAh pouch battery | 1 | above the board, under the driver | its holder | plug | keep as a spare | $5 to $9 |
| 46 mm driver, faces up | 1 | top | its inner holder | plug | worth selling | $4 to $7 |
| Cord strap with rubber ring | 1 | side | looped through a bar | not joined | keep as a spare | $1 to $2 |
| Rubber sleeve body with top mesh and port door | 1 | outside | everything else mounts to it | not joined | scrap | $0 to $1 |

### Screws

| Count | Bit | Length | Holds | Hidden under |
|---|---|---|---|---|
| 4 | cross PH1 | 8 mm | base to body | the glued foot ring |
| 3 | cross PH1 | 8 mm | main board to body | the base |
| 2 | cross PH1 | 8 mm | white frame to main board | the main board (from below) |

### Taking it apart

1. Turn it upside down and peel off the foot ring. *(pry tool)*  
   Can go wrong: White paste sticks to everything. A stretched ring lets the speaker wobble.
2. Undo the 4 base screws and lift the base out by its slots. *(screwdriver)*  
   Can go wrong: Do not push on the round radiator in the middle: it tears.
3. Undo the 3 board screws. *(screwdriver)*  
   Can go wrong: They sit deep. A dropped screw hides in the housing.
4. Pull the 3 plugs on top of the board. *(tweezers or fingers)*  
   Can go wrong: Two are very small. Hold the plug, not the wires.
5. Squeeze the body beside the ports and rock the board up on one side. *(hands)*  
   Can go wrong: Very tight. A fourth cable is still plugged in underneath and rips if the board jumps out.
6. Reach under the board and pull the fourth plug. *(tweezers or fingers)*  
   Can go wrong: Little room. Metal tweezers can touch battery contacts.
7. If the board needs work: undo 2 screws, lift off the white frame and peel the port seal off in one piece. *(screwdriver)*  
   Can go wrong: A torn seal ends the water protection.
8. Ease the battery out of its place. *(pry tool)* **UNVERIFIED**  
   Can go wrong: It is at the bottom of a deep cup, so it is hard to see what the tool is touching.
9. Lift out the driver. *(hands)* **UNVERIFIED**  
   Can go wrong: Fingers on the cone dent it.

### Common faults

| Chance | Fault | Tools | Repair |
|---|---|---|---|
| 27 in 100 | Dead battery | starting kit | Take the board out and swap the battery. It plugs in. |
| 13 in 100 | Dirt in the charge port | starting kit | Clean the port. |
| 17 in 100 | Broken charge port | Tier 2 | Solder a new port. Tier 1 way: donor main board. |
| 8 in 100 | Plug shaken loose inside | starting kit | Push all four plugs home. |
| 9 in 100 | Worn or stuck buttons | starting kit | Clean between the rubber and the switches. A dead switch needs Tier 2. |
| 10 in 100 | Corroded contacts | starting kit | Clean the plugs and dry for a night. |
| 8 in 100 | Blown driver | starting kit | Swap the driver. It is the last part out, so everything must come apart. |
| 8 in 100 | Torn wire | Tier 2 | Solder the hidden fourth cable back. Common after someone pulled the board too fast. |

### Not verified, and why

- `drivers.ohms`: not in the sources
- `drivers.wattsEach`: one shop title says 10 W, which is not explained; 5 W fits the driver size
- `battery.mAh`: from replacement batteries sold for it; the original label was not seen
- `battery.wires`: taken from the next generation of the same family
- `battery.heldBy`: no guide opens it this far
- `parts.battery.where`: from the next generation of the same family
- `parts.driver.heldBy`: no guide opens it this far; the next generation uses 4 metal slots on a white holder
- `parts.port_cover.name`: the microphone in the frame is from the next generation; wires on the frame can be seen here
- `steps.8`: battery removal is not in the guide for this model
- `steps.9`: driver removal is not in the guide for this model
- `hours.charge`: not in the sources
- `variants.*`: four colour names are ours; black, blue, orange red, white and green units were listed for sale
- `buttons`: symbols can be seen near the base; the exact set is not stated
- `led`: not in the sources

## Kathumpo Rumble Loaf (KT-RL1)

Sources: specs S32, S33, S34, S35; price S32; insides S36, S37, S38; faults S39, S38.

### Specs

| | |
|---|---|
| Released | 2017 |
| Price new | $36 (START VALUE) |
| Second-hand | working $15 to $25, broken $4 to $10 (START VALUES, Claude's estimate) |
| Size (width, height, depth) | 175 x 60 x 56 mm |
| Weight | 380 g **UNVERIFIED** |
| Drivers | 2 x 40 mm **UNVERIFIED**, 6 W each **UNVERIFIED**, 4 ohms **UNVERIFIED** |
| Passive radiators | 1 |
| Battery | 18650 cylinders, 3.7 V, 4000 mAh **UNVERIFIED**, 2 cells |
| Battery to board | plugs in, 3 wires **UNVERIFIED**; held by a screwed plastic cover, each cell in a foam sleeve |
| Ports | USB-C, audio jack |
| Bluetooth | 5.0 |
| Play / charge time | 24 h / 5 h |
| Water protection | IPX7 |
| Buttons | power, Bluetooth, volume down, play/pause, volume up |
| Lights | small light beside the top buttons **UNVERIFIED** |

### Look (for the modeller)

A long, soft loaf with fully round ends, like a big glasses case lying on its side. The body is matte rubber all around. The front grille is a stretched oval of fine metal mesh, slightly domed, sitting inside a rubber lip. Raised buttons sit along the top. A rubber flap at the back covers the charge port and jack, and a cord strap hangs from one end. Our own look: a diagonal mesh pattern, a flat stripe along the top for the buttons, and the name pressed into the rubber at one end.

### Versions

- Colour: Black `#202124`
- Colour: Dusk blue `#39577f`
- Inside version: **Early version**. Micro-USB charge port and Bluetooth 4.2 in place of USB-C and 5.0. The main boards cannot be mixed: the port sits in a different hole.

### Real insides

| Part | Count | Where | Held by | Joined to the board | Scrapping | Value each |
|---|---|---|---|---|---|---|
| Oval mesh grille | 1 | whole front | clips and a tight rubber lip | not joined | keep as a spare | $2 to $4 |
| Driver frame | 1 | behind the grille | 14 screws | not joined | keep as a spare | $1 to $3 |
| Oval passive radiator | 1 | middle of the driver frame | pushed and glued into the frame | not joined | keep as a spare | $2 to $3 |
| 40 mm driver | 2 | one at each end of the frame | the driver frame | plug | worth selling | $3 to $5 |
| Battery cover | 1 | inside, over the two cells | screws on its sides | not joined | scrap | $0 to $1 |
| 18650 cell in a foam sleeve, with its own cable | 2 | side by side along the back wall | the battery cover | plug | worth selling | $3 to $5 |
| Narrow main board (Bluetooth, amplifier, charging, port, jack) | 1 | standing along one long side of the case | slots in the case | plug | worth selling | $8 to $13 |
| Cord strap | 1 | one end | looped through a bar | not joined | keep as a spare | $0 to $1 |
| Rubber-covered case with port flap | 1 | outside | everything else mounts to it | not joined | scrap | $0 to $1 |

### Screws

| Count | Bit | Length | Holds | Hidden under |
|---|---|---|---|---|
| 14 | cross PH00 | **UNVERIFIED** | driver frame to case | the front grille |
| 2 **UNVERIFIED** | cross PH00 | **UNVERIFIED** | battery cover to case | the driver frame |

### Taking it apart

1. Push the pry tool into the seam at one round end and work around until the grille lets go. *(pry tool)*  
   Can go wrong: The rubber lip tears if the tool goes too deep.
2. Undo the 14 small screws around the edge. *(screwdriver)*  
   Can go wrong: Fourteen chances to strip one with a soft bit. Count them into the tray.
3. Lift the driver frame and pull the two driver plugs. *(tweezers or fingers)*  
   Can go wrong: Both cables are short. Pulling the frame away tears them.
4. If the radiator is damaged, push it out of the frame from behind. *(pry tool)*  
   Can go wrong: Every time it is removed the water seal gets worse.
5. Undo the battery cover screws and lift the cover. *(screwdriver)*  
   Can go wrong: A screw dropped here can land across the battery plugs.
6. Pull both battery plugs, then slide out the two cells. *(tweezers or fingers)*  
   Can go wrong: Replace both cells together: one old and one new cell wear each other out.
7. Slide the main board out of its slots. *(hands)* **UNVERIFIED**  
   Can go wrong: The port and jack stick through the wall. Ease that side out first.

### Common faults

| Chance | Fault | Tools | Repair |
|---|---|---|---|
| 28 in 100 | Dead battery | starting kit | Swap both cells. Each has its own plug. |
| 13 in 100 | Dirt in the charge port | starting kit | Clean the port. |
| 15 in 100 | Broken charge port | Tier 2 | Solder a new port. Tier 1 way: donor board of the same version. |
| 12 in 100 | Rattling sound | starting kit | Tighten the frame screws, or push in a new passive radiator. |
| 11 in 100 | Blown driver | starting kit | Swap the bad driver. It plugs in. |
| 8 in 100 | Worn or stuck buttons | starting kit | Clean under the rubber. A dead switch needs Tier 2. |
| 7 in 100 | Corroded contacts | starting kit | Clean the plugs and dry for a night. |
| 6 in 100 | Bad seal | starting kit | Seat the frame and radiator again and tighten all 14 screws evenly. |

### Not verified, and why

- `weightG`: sources disagree: about 380 g in several, 510 g in two reviews
- `drivers.mm`: reviews say 40 mm, one shop says 45 mm
- `drivers.ohms`: not in the sources
- `drivers.wattsEach`: early version 12 W in total, later version sold as 16 W in total
- `battery.mAh`: from the maker's European page; some listings differ
- `battery.volts`: two separate plugs suggest the cells work side by side at 3.7 V; not stated
- `battery.wires`: counted from a photo
- `screws.frame.mm`: length not given
- `screws.cover.mm`: length not given
- `screws.cover.count`: the guide says the sides are screwed; two screws can be seen on the table
- `parts.driver.heldBy`: separate driver screws can be seen but are not counted in the guide
- `parts.board.heldBy`: board removal is not in the guides
- `steps.7`: board removal is not in the guides
- `led`: position not stated

## Kathumpo Wedge 3 (KT-W3)

Sources: specs S40, S41, S42; price S41; insides S43, S44, S45; faults S46, S43.

### Specs

| | |
|---|---|
| Released | 2015 |
| Price new | $30 (START VALUE) |
| Second-hand | working $11 to $19, broken $3 to $8 (START VALUES, Claude's estimate) |
| Size (width, height, depth) | 133 x 66 x 66 mm **UNVERIFIED** |
| Weight | 260 g **UNVERIFIED** |
| Drivers | 2 x 45 mm **UNVERIFIED**, 5 W each, 4 ohms **UNVERIFIED** |
| Passive radiators | 1 |
| Battery | 18650 cylinder, 3.7 V, 2200 mAh, 1 cell |
| Battery to board | **soldered**, 2 wires; held by a plastic bracket with 2 screws, cell wrapped in foam |
| Ports | micro-USB, audio jack |
| Bluetooth | 4.2 **UNVERIFIED** |
| Play / charge time | 8 h **UNVERIFIED** / 5 h |
| Water protection | IPX5 |
| Buttons | power, Bluetooth, volume down, play/pause, volume up |
| Lights | one blue light at the button end **UNVERIFIED** |

### Look (for the modeller)

A three-sided bar, like a long wedge of cheese lying flat, with rounded edges. The two sloping sides are one bent sheet of fine ribbed metal grille. Both ends are thick black rubber caps shaped like rounded triangles. The button symbols are pressed into the right cap, and a small rubber door hides the port and jack. The flat bottom has a field of small holes over the bass radiator. Our own look: round holes in the bottom, a wavy rib pattern on the grille and coloured end caps on some versions.

### Versions

- Colour: Black `#1e1f21`
- Colour: Red `#a82a2a`
- Colour: Pink `#d06a8c`
- Colour: Grey `#8a8d91`
- Inside version: **Late version**. USB-C charge port and up to 14 hours of play. A different main board.

### Real insides

| Part | Count | Where | Held by | Joined to the board | Scrapping | Value each |
|---|---|---|---|---|---|---|
| Rubber end cap | 2 | one on each end; the right one has the button symbols | stretched over the end | not joined | keep as a spare | $1 to $2 |
| Bottom panel with passive radiator | 1 | flat underside | 4 screws and a tight fit | not joined | keep as a spare | $1 to $3 |
| Battery bracket | 1 | inside, over the battery | 2 screws | not joined | scrap | $0 |
| 18650 cell in blue wrap and foam | 1 | along the bottom front, beside the driver magnets | the bracket | soldered | keep as a spare | $3 to $5 |
| Bent metal grille | 1 | both sloping sides | edges and end caps | not joined | keep as a spare | $1 to $3 |
| Driver | 2 | side by side behind the front slope | 4 screws each | soldered | worth selling | $2 to $5 |
| Triangular main board (Bluetooth, amplifier, charging, port, jack, click switches, microphone) | 1 | standing in the right end, under the button cap | 3 screws | soldered | worth selling | $5 to $9 |
| Inner body with a wall around the sound box | 1 | inside | everything else mounts to it | not joined | scrap | $0 to $1 |

### Screws

| Count | Bit | Length | Holds | Hidden under |
|---|---|---|---|---|
| 4 | cross PH0 | 11.7 mm | bottom panel to body | the rubber end caps |
| 2 **UNVERIFIED** | cross PH0 | 11.7 mm | battery bracket to body | the bottom panel |
| 8 | cross PH0 | 5.25 mm | drivers to body, 4 each | the metal grille |
| 3 | cross PH0 | 3.6 mm | main board to body | the right end cap |

### Taking it apart

1. Lift one corner of each rubber end cap with the pry tool and roll it off. *(pry tool)*  
   Can go wrong: Old rubber splits at the corners.
2. Undo the 4 bottom screws, 2 at each end. *(screwdriver)*  
   Can go wrong: Long screws: keep turning until they are fully out.
3. Pry one corner of the bottom panel and lift it off. *(pry tool)*  
   Can go wrong: The radiator is part of this panel. A slip goes straight through it.
4. Undo the 2 bracket screws and lift the bracket off the battery. *(screwdriver)*  
   Can go wrong: The battery is still live and now loose on its wires.
5. Unsolder the two battery wires from the board. *(soldering iron, **Tier 2**)*  
   Can go wrong: One wire at a time. If both touch, they spark and burn.
6. Pry off the front grille and undo the 8 driver screws. *(pry tool)*  
   Can go wrong: The bent metal springs back and creases.
7. Unsolder the wires on each driver. *(soldering iron, **Tier 2**)*  
   Can go wrong: Mark plus and minus: swapped wires make weak bass.
8. Undo the 3 board screws and pry the board out at the middle of one side. *(screwdriver)*  
   Can go wrong: The board is thin and the jack catches on the wall.

### Common faults

| Chance | Fault | Tools | Repair |
|---|---|---|---|
| 30 in 100 | Dead battery | Tier 2 | Solder in a new cell. Not possible with the starting kit. |
| 16 in 100 | Dirt in the charge port | starting kit | Clean the port. |
| 17 in 100 | Broken charge port | Tier 2 | Solder a new port. |
| 10 in 100 | Torn wire | Tier 2 | Solder the wire back on. |
| 9 in 100 | Rattling sound | starting kit | Tighten the bottom and driver screws, or fit a donor bottom panel. |
| 7 in 100 | Worn or stuck buttons | starting kit | Roll off the cap and clean the switches: no other part has to come out. |
| 6 in 100 | Blown driver | Tier 2 | Solder in a new driver. |
| 5 in 100 | Corroded contacts | starting kit | Clean the board and dry for a night. |

### Not verified, and why

- `weightG`: the source says just over 9 ounces
- `sizeMm.d`: taken equal to the height, as the end is a near equal-sided triangle
- `drivers.mm`: a reviewer's own estimate; the maker does not say
- `drivers.ohms`: one spec list says 8 ohms, others say nothing; 4 ohms suits 5 W from a small amplifier
- `bluetooth`: sources give different versions for different years
- `hours.play`: sources say 7, 8 and (later version) 14 hours
- `screws.bracket.count`: the guide text says 2 on each side; its photo shows 2 in total
- `led`: a blue light is mentioned; its place is not exact

## Kathumpo Bruiser II (KT-B2)

Sources: specs S47, S48; price S49; insides S50, S51, S52, S53, S54; faults S51, S53, S25.

### Specs

| | |
|---|---|
| Released | 2018 **UNVERIFIED** |
| Price new | $26 **UNVERIFIED** (START VALUE) |
| Second-hand | working $11 to $18, broken $3 to $8 (START VALUES, Claude's estimate) |
| Size (width, height, depth) | 198 x 64 x 51 mm |
| Weight | 400 g |
| Drivers | 2 x 45 mm **UNVERIFIED**, 6 W each, 4 ohms **UNVERIFIED** |
| Passive radiators | 1 **UNVERIFIED** |
| Battery | 18650 cylinder, 3.7 V, 2200 mAh, 1 cell |
| Battery to board | plugs in, 2 wires **UNVERIFIED**; held by a cradle in the middle of the frame |
| Ports | USB-C, audio jack, memory card slot |
| Bluetooth | 4.1 |
| Play / charge time | 12 h / 3 h |
| Water protection | IPX6 |
| Buttons | power, volume down, play/pause (large, ringed), volume up **UNVERIFIED** |
| Lights | light ring around the large middle button **UNVERIFIED** |

### Look (for the modeller)

The tough one: a long, thick brick with chunky rounded corners and heavy rubber ends. Rough woven fabric over a stiff grille wraps the front, back and edges. The top is a rubber strip with round buttons, the big ringed one in the middle. A wide fabric loop hangs from one end. The other end has a thick rubber door with the USB-C port, jack and card slot behind it. The bottom is a long rubber pad. Our own look: raised corner bumpers with diagonal grip lines and a stitched edge on the loop.

### Versions

- Colour: Black `#1f2022`
- Colour: Storm grey `#74797e`
- Colour: Green camouflage `#59633f`

### Real insides

| Part | Count | Where | Held by | Joined to the board | Scrapping | Value each |
|---|---|---|---|---|---|---|
| Long rubber bottom pad | 1 | underside, hides the screws | glue | not joined | keep as a spare | $0 to $1 |
| Fabric-covered grille wrap | 1 | front, back and bottom | 8 screws | not joined | keep as a spare | $2 to $4 |
| Top strip with rubber buttons | 1 | top | 7 screws | not joined | keep as a spare | $1 to $2 |
| Long main board (Bluetooth, amplifier, charging, click switches) | 1 | under the top strip, screwed to it | 6 screws and sticky strips | plug | worth selling | $7 to $11 |
| Microphone on thin wires | 1 | top strip | a rubber cup | soldered | scrap | $0 to $1 |
| Wide white ribbon cable | 1 | from the board to the port end | its sockets and a blob of silicone | ribbon in a latch | keep as a spare | $1 to $2 |
| 18650 cell with cable | 1 | middle of the frame, between the drivers | cradle | plug | worth selling | $3 to $6 |
| Port module (USB-C, jack and card slot on a small board in a plastic box) | 1 | inside the end with the rubber door | 4 screws; its box has 2 more | ribbon in a latch | worth selling | $3 to $6 |
| Driver | 2 | one near each end, facing front | 4 screws each | soldered | worth selling | $3 to $5 |
| Inner frame with long oval passive radiator | 1 | inside; the radiator faces the back | everything mounts to it | not joined | scrap | $0 to $2 |
| Fabric carry loop | 1 | one end | pinned to the frame | not joined | keep as a spare | $0 to $1 |

### Screws

| Count | Bit | Length | Holds | Hidden under |
|---|---|---|---|---|
| 8 | cross PH00 | 7.9 mm | grille wrap to frame | the glued bottom pad |
| 7 | cross PH00 | 8 mm | top strip to frame | the grille wrap |
| 6 | cross PH00 | 7.3 mm | main board to top strip | the top strip |
| 4 | cross PH00 | 7.8 mm | port module to frame | the grille wrap |
| 2 | cross PH00 | 7.8 mm | port box closed | the port module (from inside) |
| 8 | cross PH00 | 9.6 mm | drivers to frame, 4 each | the grille wrap |

### Taking it apart

1. Peel the long rubber pad off the bottom. *(pry tool)*  
   Can go wrong: It stretches. Pull low and slow.
2. Undo the 8 screws under it and pull the grille wrap apart at the sides to slide it off. *(screwdriver)*  
   Can go wrong: Spreading it too wide cracks the plastic under the fabric.
3. Undo the 7 top strip screws and tip the strip open. *(screwdriver)*  
   Can go wrong: Five cables still join it to the body.
4. Pull the battery plug first, then the other plugs and the wide white ribbon. *(tweezers or fingers)*  
   Can go wrong: The plugs look alike: label them with tape. The ribbon tears if pulled at an angle.
5. Lift the battery out of its cradle. *(pry tool)*  
   Can go wrong: The cable is routed through a foam tube. Do not cut it.
6. Undo the 6 board screws and lift the board off the top strip. *(screwdriver)*  
   Can go wrong: The microphone hangs on two hair-thin soldered wires.
7. Undo the 4 screws at the port end and pull the module out. *(screwdriver)*  
   Can go wrong: Its cables are set in silicone. Pull the box, not the cables.
8. To reach the port itself: undo the 2 box screws and unsolder the port. *(soldering iron, **Tier 2**)*  
   Can go wrong: More than 10 seconds of heat lifts the pads.
9. Undo the 4 screws of each driver, flip it up and unsolder its 2 wires. *(soldering iron, **Tier 2**)*  
   Can go wrong: A slipping driver goes through the cone.

### Common faults

| Chance | Fault | Tools | Repair |
|---|---|---|---|
| 26 in 100 | Dead battery | starting kit | Swap the cell with its cable. It plugs in. |
| 14 in 100 | Dirt in the charge port | starting kit | Clean the port. |
| 16 in 100 | Broken charge port | starting kit | Swap the whole port module from a donor. Soldering only the port needs Tier 2. |
| 9 in 100 | Plug shaken loose inside | starting kit | Push all plugs and the ribbon home. |
| 11 in 100 | Worn or stuck buttons | Tier 2 | Solder a new click switch. Cleaning alone is Tier 1. |
| 9 in 100 | Blown driver | Tier 2 | Solder in a new driver. |
| 9 in 100 | Corroded contacts | starting kit | The port door was left open in the rain. Clean and dry for a night. |
| 6 in 100 | Dead main board | starting kit | Donor main board: everything but the microphone unplugs. |

### Not verified, and why

- `year`: one shop lists it from April 2018; it may be older
- `price.new`: only average and used prices of about $20 were found; the launch price is a guess
- `drivers.mm`: not in the sources; estimated from photos
- `drivers.ohms`: not in the sources
- `battery.wires`: from photos
- `passiveRadiators`: one is stated in shop texts
- `led`: a ring around the middle button can be seen; that it lights up is a guess
- `buttons`: the source says power, volume and play/pause; where Bluetooth pairing is, is not stated
- `parts.battery.connection`: the guide says unplug or unsolder; the photos show plugs
- `variants.*`: black and grey are listed; the camouflage version is ours

## MehDay Square Loop (MD-SL1)

Sources: specs S55, S56, S58; price S55; insides S56; faults S58, S25.

### Specs

| | |
|---|---|
| Released | 2018 |
| Price new | $20 (START VALUE) |
| Second-hand | working $8 to $15, broken $2 to $5 (START VALUES, Claude's estimate) |
| Size (width, height, depth) | 79.5 x 79.5 x 35 mm |
| Weight | 150 g **UNVERIFIED** |
| Drivers | 1 x 40 mm **UNVERIFIED**, 3 W each, 4 ohms |
| Passive radiators | 0 |
| Battery | lithium pouch, 3.7 V, 800 mAh, 1 cell |
| Battery to board | plugs in, 2 wires; held by two small brackets and a little glue, foam pad on top |
| Ports | micro-USB **UNVERIFIED** |
| Bluetooth | 5.0 **UNVERIFIED** |
| Play / charge time | 6 h / 2.5 h **UNVERIFIED** |
| Water protection | none **UNVERIFIED** |
| Buttons | power, volume down, play/pause, volume up **UNVERIFIED** |
| Lights | one tiny light by the charge port **UNVERIFIED** |

### Look (for the modeller)

A small square tile with rounded corners, cheap but cute. Plain matte plastic body in one soft colour, with a soft rubber wrist loop in the same colour threaded through a slot in one side and closed with a metal stud. The front is a square grille. The back is a flat plate with four small round plugs in the corners that hide the screws. Four flat buttons in a row on one edge. Our own look: a grille of short dashes and slightly raised corners.

### Versions

- Colour: Oat white `#ded3bd`
- Colour: Black `#26272a`
- Colour: Dusty mint `#a9c9b8`
- Colour: Peach `#e6b09a`

### Real insides

| Part | Count | Where | Held by | Joined to the board | Scrapping | Value each |
|---|---|---|---|---|---|---|
| Round screw plug | 4 | back plate corners | tight fit | not joined | keep as a spare | $0 to $1 |
| Back plate | 1 | back; the battery is on its inside | 4 screws and a tight edge | not joined | scrap | $0 to $1 |
| 800 mAh pouch battery in blue wrap | 1 | inside of the back plate | 2 bracket screws and a little glue | plug | keep as a spare | $2 to $5 |
| Black foam pad | 1 | on the battery, presses against the driver | its own glue | not joined | scrap | $0 |
| Small blue main board (Bluetooth, amplifier, charging, port, switches, microphone) | 1 | standing in a slot along one edge | the slot only | plug | worth selling | $3 to $6 |
| Driver, marked 4 ohms 3 W | 1 | middle of the front, facing forward | glue | soldered | keep as a spare | $1 to $3 |
| Rubber wrist loop with metal stud | 1 | one side | threaded through a slot | not joined | keep as a spare | $0 to $1 |
| Body with front grille | 1 | front and sides | everything else mounts to it | not joined | scrap | $0 to $1 |

### Screws

| Count | Bit | Length | Holds | Hidden under |
|---|---|---|---|---|
| 4 | cross PH1 | **UNVERIFIED** | back plate to body | the four round plugs |
| 2 | cross PH000 | **UNVERIFIED** | battery brackets to back plate | the back plate |

### Taking it apart

1. Pick the 4 round plugs out of the back. *(pry tool)*  
   Can go wrong: They fly off and get lost. The edges mark easily.
2. Undo the 4 screws. *(screwdriver)*  
   Can go wrong: Soft screws in soft plastic: overtightening later strips the holes.
3. Pry the back plate up and fold it over. *(pry tool)*  
   Can go wrong: The battery hangs on the plate by its short cable.
4. Slide the board up out of its slot, holding it in the middle. *(tweezers or fingers)*  
   Can go wrong: The driver wires are as thin as hair and soldered.
5. Pull the white battery plug from the board. *(pry tool)*  
   Can go wrong: Lift the plug evenly, then finish with fingers.
6. Undo the 2 bracket screws and lift the battery off the plate. *(screwdriver)*  
   Can go wrong: Tiny screws need the smallest cross bit.
7. Unsolder the 2 driver wires to free the board and the driver. *(soldering iron, **Tier 2**)*  
   Can go wrong: Too much heat lifts the pads of this cheap board.

### Common faults

| Chance | Fault | Tools | Repair |
|---|---|---|---|
| 34 in 100 | Dead battery | starting kit | Swap the battery: 1 plug, 2 tiny screws. |
| 16 in 100 | Dirt in the charge port | starting kit | Clean the port. |
| 16 in 100 | Broken charge port | Tier 2 | Solder a new port. |
| 8 in 100 | Swollen battery | starting kit | The back plate bulges. Lift the battery off with plastic only and fit a new one. |
| 10 in 100 | Torn wire | Tier 2 | Solder the thin driver wire back on. |
| 8 in 100 | Corroded contacts | starting kit | Clean and dry for a night. The seal is only good for splashes. |
| 5 in 100 | Blown driver | Tier 2 | Solder in a new driver. |
| 3 in 100 | Plug shaken loose inside | starting kit | Push the battery plug home. |

### Not verified, and why

- `weightG`: not in the sources; estimated from size and parts
- `drivers.mm`: estimated from photos
- `bluetooth`: not in the sources
- `hours.charge`: from a later model of the same family
- `auxIn`: no jack can be seen on the board
- `waterproof`: called water and sweat resistant, with no rating
- `buttons`: the board shows a row of switches; the exact set is not stated
- `led`: not in the sources
- `parts.driver.heldBy`: no guide removes it
- `parts.driver.connection`: thin bare wires run from the driver to the board in the photos
- `screws.back.mm`: the guide says 1.6 mm, which looks like the thread width, not the length
- `screws.battery.mm`: length not given
- `variants.*`: only the white one was seen in the sources; the other colours are ours

## MehDay Big Puck (MD-BP1)

Sources: specs S59; price S57; insides S60; faults S61, S60.

### Specs

| | |
|---|---|
| Released | 2020 |
| Price new | $30 **UNVERIFIED** (START VALUE) |
| Second-hand | working $11 to $19, broken $3 to $8 (START VALUES, Claude's estimate) |
| Size (width, height, depth) | 90 x 51 x 90 mm **UNVERIFIED** |
| Weight | 280 g **UNVERIFIED** |
| Drivers | 1 x 52 mm **UNVERIFIED**, 5 W each **UNVERIFIED**, 4 ohms **UNVERIFIED** |
| Passive radiators | 0 **UNVERIFIED** |
| Battery | lithium pouch, 3.7 V, 2000 mAh **UNVERIFIED**, 1 cell |
| Battery to board | plugs in, 2 wires; held by a black plastic cross bracket, foam pad on top |
| Ports | micro-USB **UNVERIFIED** |
| Bluetooth | 5.0 **UNVERIFIED** |
| Play / charge time | 8 h / 3 h **UNVERIFIED** |
| Water protection | IPX7 |
| Buttons | power, Bluetooth, volume down, play/pause, volume up |
| Lights | charge and Bluetooth lights between the volume buttons |

### Look (for the modeller)

A thick round puck that lies flat and plays upward, like a hockey puck twice as high. The whole top is a round, flat metal mesh in the body colour. The side is one smooth rubber band whose two ends overlap: one end forms a rounded tab that lifts to show the charge port. Two buttons in the middle of the band, three on the other side, all as soft bumps. Our own look: a shallow finger groove all around the band and a mesh with rings of holes.

### Versions

- Colour: Fog grey `#cfd0ce`
- Colour: Black `#232427`

### Real insides

| Part | Count | Where | Held by | Joined to the board | Scrapping | Value each |
|---|---|---|---|---|---|---|
| Round metal mesh top | 1 | whole top | clips | not joined | keep as a spare | $1 to $3 |
| Rubber screw plug | 4 | in the driver plate, over the screws | tight fit; keeps water out | not joined | keep as a spare | $0 to $1 |
| Driver built into the black top plate | 1 | under the mesh, faces up | 4 screws | plug | worth selling | $3 to $6 |
| Round rubber gasket | 1 | in a groove around the case edge | its groove | not joined | keep as a spare | $0 to $1 |
| Round blue main board with a large hole for the driver | 1 | under the driver plate; port and switches on its edge | 4 screws | plug | worth selling | $5 to $9 |
| Microphone on a 2-wire cable | 1 | side wall | glue | plug | keep as a spare | $0 to $1 |
| Black cross bracket | 1 | over the battery | screws to the case floor | not joined | scrap | $0 |
| Pouch battery with yellow tape | 1 | flat on the case floor | the cross bracket | plug | keep as a spare | $4 to $7 |
| Case with rubber band and port tab | 1 | sides and bottom | everything else mounts to it | not joined | scrap | $0 to $1 |

### Screws

| Count | Bit | Length | Holds | Hidden under |
|---|---|---|---|---|
| 4 | cross PH1 **UNVERIFIED** | 8.9 mm | driver plate to case | the mesh top and four rubber plugs |
| 4 | cross PH1 **UNVERIFIED** | 6.6 mm | main board to case | the driver plate |
| 2 **UNVERIFIED** | cross PH1 | **UNVERIFIED** | battery bracket to case | the main board |

### Taking it apart

1. Hold it down and push the pry tool into the seam until the mesh top pops up. *(pry tool)*  
   Can go wrong: The mesh dents if it is levered from one spot.
2. Pick out the 4 rubber plugs. *(tweezers or fingers)*  
   Can go wrong: Without all four plugs back in, it is no longer waterproof.
3. Undo the 4 screws and lift the driver plate. *(screwdriver)*  
   Can go wrong: The driver cable is short. Do not yank.
4. Pull the driver plug. *(tweezers or fingers)*  
   Can go wrong: Pull in the direction the wires run.
5. Undo the 4 board screws and lift the board a little. *(screwdriver)*  
   Can go wrong: Two cables hold it from below.
6. Pull the battery plug and the microphone plug. *(tweezers or fingers)*  
   Can go wrong: The two plugs look the same. Label them.
7. Undo the bracket and lift out the battery. *(screwdriver)* **UNVERIFIED**  
   Can go wrong: A slip with the screwdriver goes into the pouch.

### Common faults

| Chance | Fault | Tools | Repair |
|---|---|---|---|
| 32 in 100 | Dead battery | starting kit | Swap the battery. It plugs in. |
| 14 in 100 | Dirt in the charge port | starting kit | Clean the port. |
| 20 in 100 | Broken charge port | Tier 2 | Solder a new port. Tier 1 way: donor main board, everything unplugs. |
| 10 in 100 | Worn or stuck buttons | starting kit | Clean behind the rubber band. A dead switch needs Tier 2 or a donor board. |
| 9 in 100 | Blown driver | starting kit | Swap the whole driver plate: 1 plug, 4 screws. |
| 6 in 100 | Bad seal | starting kit | Seat the gasket and all four plugs. |
| 5 in 100 | Corroded contacts | starting kit | Clean the plugs and dry for a night. |
| 4 in 100 | Plug shaken loose inside | starting kit | Push the plug home. |

### Not verified, and why

- `sizeMm.w`: the source says 6 inches, which does not fit the photos; about 90 mm measured against the charge port in a photo
- `sizeMm.d`: same as the width
- `weightG`: not in the sources; estimated
- `price.new`: not in the sources; set between the brand's $20 and $60 models
- `drivers.mm`: estimated from photos
- `drivers.ohms`: not in the sources
- `drivers.wattsEach`: the shop says 3 to 5 W for the family
- `passiveRadiators`: none can be seen
- `battery.mAh`: not in the sources; estimated from its size and 8 hours of play
- `bluetooth`: not in the sources
- `hours.charge`: from another model of the same family
- `auxIn`: none mentioned
- `parts.mic.name`: the second cable is not named in the guide; a microphone is the likely part
- `screws.top.drive`: cross screws, size not stated
- `screws.board.drive`: cross screws, size not stated
- `screws.bracket.count`: one screw can be seen; two are assumed
- `screws.bracket.mm`: length not given
- `steps.7`: battery removal is not in the guide that was read; the bracket can be seen in the photos

## Realism checks

Checked by `node src/data/devices/bluetooth-speakers.check.mjs` for every speaker:

- Battery energy divided by play time gives a believable power (0.25 to 1.5 W).
- Weight fits the size (0.3 to 1.3 g per cubic cm of its box).
- Broken costs less than used, used less than new, all inside the money ranges of `jobs/01-electronics-repair.md` Section 3.10. The cheapest speakers sell below that section's $15, because they cost only $20 to $30 new.
- The driver fits in the case.
- Taking it apart frees every part and undoes every screw exactly once.
- Fault chances add up to 100, and each speaker has at least 3 faults the starting kit can fix.
- No real maker or product name is in the game data.

Checked by hand: Bluetooth version and port type fit the years. Two sheets describe a later production run than the release year: Loudbar 2 (Bluetooth 5.0) and Rumble Loaf (USB-C, Bluetooth 5.0). The early run of the Rumble Loaf is listed as a version.

## Sources

Looked up in December 2026. "Guide" means a public step-by-step repair guide with photos. Details marked as seen in photos were read from those photos.

| No. | What it is | Address | Facts taken from it |
|---|---|---|---|
| S1 | Maker spec sheet (PDF) | https://ch.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw28f379bc/pdfs/JBL_GO2_Spec_Sheet_English.pdf | size, weight, driver, watts, battery, charge and play time, Bluetooth, IP rating |
| S2 | News report of the launch | https://www.phonearena.com/news/JBL-announces-water-resistant-bluetooth-speakers-ces_id101409 | launch prices of Nibble 2 and Dangle 3 |
| S3 | Search over used listings (several). Links seen but not opened one by one | https://www.ebay.com/itm/316526020002 | used and refurbished asking prices $20 to $30; one main board sold for $15.57, seller warned that boards differ |
| S4 | Battery guide | https://www.ifixit.com/api/2.0/guides/208682 | opening order, front screws, battery plug and tape |
| S5 | Driver guide | https://www.ifixit.com/api/2.0/guides/212602 | driver screws and plug |
| S6 | Grille guide | https://www.ifixit.com/api/2.0/guides/212598 | grille clips |
| S7 | Device page | https://www.ifixit.com/api/2.0/wikis/CATEGORY/JBL%20Go%202 | release year, buttons, port flap, colours |
| S8 | Device page | https://www.ifixit.com/api/2.0/wikis/CATEGORY/jbl%20clip%203 | release year, size, weight, driver, watts, battery, times, Bluetooth, IP rating |
| S9 | Maker datasheet at a parts shop | https://www.farnell.com/datasheets/3296179.pdf | same specs, second source |
| S10 | Battery guide | https://www.ifixit.com/api/2.0/guides/149545 | dome glue, rim screws, plugs, board screws, battery glue |
| S11 | Port guide | https://www.ifixit.com/api/2.0/guides/206872 | port board, resin, 3 screws |
| S12 | Driver guide | https://www.ifixit.com/api/2.0/guides/149489 | 2 driver screws |
| S13 | Clip guide | https://www.ifixit.com/api/2.0/guides/149544 | metal loop, one direction only |
| S14 | Troubleshooting page | https://www.ifixit.com/api/2.0/wikis/WIKI/jbl%20clip%203%20Troubleshooting | dirt in port, worn battery, loose grille, broken loop, light, power button |
| S15 | Device page and its troubleshooting page | https://www.ifixit.com/api/2.0/wikis/CATEGORY/Anker%20SoundCore%202 | release date, size, weight, colours, IP rating, glued battery, soldered port and buttons, faults |
| S16 | Owner manual (seen through search, page not opened) | https://device.report/anker/soundcore-2 | size 168 x 47 x 56 mm, 1.5 inch drivers, charge time, Bluetooth 5 |
| S17 | Review | https://www.whathifi.com/reviews/anker-soundcore-2 | price when tested |
| S18 | Battery guide | https://www.ifixit.com/api/2.0/guides/140279 | grille, 8 screws, gasket, contact drivers, antenna, board screw, battery pack 2 x 18650 2600 mAh in a row |
| S19 | Driver guide | https://www.ifixit.com/api/2.0/guides/140278 | driver mounting and versions |
| S20 | Guides for the generation before | https://www.ifixit.com/api/2.0/guides/131081 | how the older version differs |
| S21 | Shop article with own measurements | https://ichioshi.smt.docomo.ne.jp/articles/limited/25907 | size 67 mm, weight 215 g |
| S22 | Owner manual (seen through search, page not opened) | https://device.report/manual/2354793 | 15 hours, ports, card slot, not waterproof |
| S23 | Shop listing (seen through search) | https://www.newegg.com/soundcore-mini-black/p/2MA-014H-00082 | price |
| S24 | Full teardown guide | https://www.ifixit.com/api/2.0/guides/135586 | every opening step, screw counts, plugs, ribbon, board date |
| S25 | General repair guides: click switch swap, and how to measure a driver | https://www.ifixit.com/api/2.0/guides/186706 and https://www.sweetwater.com/sweetcare/articles/how-to-test-a-speaker/ | switch wear, driver resistance test |
| S26 | Maker store page | https://store.sony.co.th/blogs/1618222678051_14259394838563/1618222678051_specifications | size, weight, 46 mm driver, Bluetooth, IP rating, radiator |
| S27 | Price site with specs | https://kakaku.com/item/K0000960379/spec/ | release date |
| S28 | Replacement battery shop | https://www.battery.uk.com/UK-Battery-Ltd-Sony-SRS-XB10-Compatible-Replacement-Battery-CS-SRX100SL.html | battery 3.7 V 1400 mAh |
| S29 | Review | https://techgearlab.com/reviews/audio/bluetooth-speaker/sony-xb10 | list price $60 |
| S30 | Main board guide | https://www.ifixit.com/api/2.0/guides/164450 | foot ring, screws, 4 plugs, tight board, white frame, port seal |
| S31 | Guide for the next generation | https://www.ifixit.com/api/2.0/guides/167621 | battery and driver below the board (used as a stand-in, marked unverified) |
| S32 | Review | https://www.whathifi.com/reviews/tribit-xsound-go | size, 510 g, price when tested |
| S33 | Maker page (Europe) | https://eu.tribit.com/products/tribit-xsound-go-bluetooth-speakers | battery 4000 mAh, charge 5 h |
| S34 | Review | https://m.techgearlab.com/reviews/audio/bluetooth-speaker/tribit-xsound-go | measured play time, micro-USB on the early version |
| S35 | Review | https://kit.honestjohn.co.uk/reviews/review-tribit-xsound-go | weight 380 g |
| S36 | Battery guide | https://www.ifixit.com/api/2.0/guides/168382 | 14 screws, 2 battery plugs, cover |
| S37 | Driver guide | https://www.ifixit.com/api/2.0/guides/167587 | driver plugs |
| S38 | Radiator guide | https://www.ifixit.com/api/2.0/guides/168522 | radiator pushes out of the frame |
| S39 | Troubleshooting page | https://www.ifixit.com/api/2.0/wikis/WIKI/%22Tribit_XSound_Go_Troubleshooting%22 | worn battery, sticky buttons, torn driver, radiator rattle |
| S40 | Device page | https://www.ifixit.com/api/2.0/wikis/CATEGORY/OontZ%20Angle%203 | year, 10 W, IP rating, buttons |
| S41 | Review | https://www.androidcentral.com/oontz-angle-3-bluetooth-speaker-review | size, weight just over 9 oz, driver estimate, price |
| S42 | Maker page for the late version | https://www.theoontz.com/pages/oontz-angle-3-gen-4 | USB-C, 14 hours |
| S43 | Battery guide | https://www.ifixit.com/api/2.0/guides/61254 | end caps, bottom screws, bracket, soldered battery |
| S44 | Main board guide | https://www.ifixit.com/api/2.0/guides/61272 | 3 board screws |
| S45 | Driver guide | https://www.ifixit.com/api/2.0/guides/61267 | grille, 8 driver screws, soldered wires |
| S46 | Troubleshooting page | https://www.ifixit.com/api/2.0/wikis/WIKI/OontZ%20Angle%203%20Troubleshooting | battery, port and sound faults |
| S47 | Owner manual | https://www.manualslib.com/manual/3712802/Doss-E-Go-Ii.html | USB-C, 12 h, 3 h charge, buttons |
| S48 | Device page | https://www.ifixit.com/api/2.0/wikis/CATEGORY/Doss%20E-GO%20II | size, weight 400 g, battery 3.7 V 2200 mAh |
| S49 | Used listing and a price site (seen through search) | https://www.ebay.com/itm/255879200364 | about $20 |
| S50 | Battery guide | https://www.ifixit.com/api/2.0/guides/186084 | bottom pad, wrap, top strip, battery |
| S51 | Port guide | https://www.ifixit.com/api/2.0/guides/186087 | port module, ribbon, silicone |
| S52 | Button guide | https://www.ifixit.com/api/2.0/guides/184972 | board on the top strip, click switches |
| S53 | Driver guide | https://www.ifixit.com/api/2.0/guides/186079 | 4 screws each, soldered |
| S54 | Main board guide | https://www.ifixit.com/api/2.0/guides/186642 | plugs and ribbon |
| S55 | Shop page | https://target.com/p/heyday-8482-small-portable-bluetooth-speaker-with-loop-stone-white/-/A-82803084 | price $19.99, square shape with loop, colour |
| S56 | Battery guide | https://www.ifixit.com/api/2.0/guides/155129 | plugs, screws, battery label 800 mAh, driver marking, board |
| S57 | Brand price range on shop pages (seen through search) | https://www.target.com/p/portable-bluetooth-speaker-heyday-s/-/A-95051990 | $20 to $60 range of the brand; exact old price of these two models not confirmed |
| S58 | Device page | https://www.ifixit.com/api/2.0/wikis/CATEGORY/Heyday%20Wireless%20Bluetooth%20Speaker%209979 | year, size, 6 h play time, water and sweat resistant |
| S59 | Device page | https://www.ifixit.com/api/2.0/wikis/CATEGORY/Heyday%20Wireless%20Speaker%208125 | listed size, buttons, lights, IP rating, 8 hours |
| S60 | Main board guide | https://www.ifixit.com/api/2.0/guides/158379 | mesh, plugs, screws, board, board date |
| S61 | Troubleshooting page | https://www.ifixit.com/api/2.0/wikis/WIKI/Heyday%20Wireless%20Speaker%208125%20Troubleshooting | battery, port and button faults |
| S62 | Battery safety circuit notes | https://applied-ee.github.io/embedded/docs/power-battery/li-ion-integration/protection-circuits-and-pcms/ | a protected cell can read 0 V and not be dead |
| S63 | Electronics blog | https://community.element14.com/members-area/personalblogs/b/michael-wylie-s-blog/posts/batteries-die-or-do-they | the same, tested on real cells |
