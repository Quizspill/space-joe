# Stage 4 devices: phones

One section per finished model. Pictures are in `reports/stage-4-devices/`.

| Model | Copies the | Look at | Pieces | Triangles close / arm's length / across the room |
|---|---|---|---|---|
| 1. Mango Pulse 15 Nectar | small 2023 top model | `pulse15nectar-*.jpg` | 338 | 521,212 / 275,892 / 19,598 |
| 2. Mango Pulse 15 Nectar Jumbo | big 2023 top model | `pulse15nectarjumbo-*.jpg` | 338 | 522,728 / 277,300 / 19,598 |
| 3. Mango Pulse 15 | 2023 base model | `pulse15-*.jpg` | 348 | 500,436 / 279,416 / 18,056 |
| 4. Mango Pulse 15 Jumbo | big 2023 base model | `pulse15jumbo-*.jpg` | 349 | 503,028 / 282,008 / 18,056 |
| 5. Mango Pulse 14 | 2022 base model | `pulse14-*.jpg` | 348 | 502,224 / 279,924 / 18,696 |
| 6. Mango Pulse 14 Jumbo | big 2022 base model | `pulse14jumbo-*.jpg` | 349 | 504,660 / 282,360 / 18,696 |
| 7. Mango Pulse 16 | 2024 base model | `pulse16-*.jpg` | 353 | 524,556 / 297,484 / 18,520 |
| 8. Mango Pulse 16 Jumbo | big 2024 base model | `pulse16jumbo-*.jpg` | 353 | 525,612 / 298,540 / 18,520 |
| 9. Mango Pulse 16 Slice | cheaper model of early 2025 | `pulse16slice-*.jpg` | 325 | 427,808 / 246,816 / 17,614 |
| 10. Mango Pulse 17 | 2025 base model | `pulse17-*.jpg` | 353 | 524,628 / 297,556 / 18,520 |
| 11. Mango Pulse 17 Slice | cheaper model of early 2026 | `pulse17slice-*.jpg` | 326 | 428,216 / 247,224 / 17,614 |

**Names in this line:** Nectar = the top class, Jumbo = the big size. "Mango Pulse 15" alone is kept for the base model (6 GB). The first phone was called "Pulse 15" before; it always copied the top model with 8 GB.

All phones:

- The Nectars: 4 colours, 8 GB RAM, storage 128, 256, 512 or 1024 GB (the big one starts at 256). Pulse 15: 5 colours, 6 GB RAM, storage 128, 256 or 512 GB. Every size has its own printed storage chip.
- 22 fault looks: cracked screen, back and camera glass, damaged and dead display, worn, swollen and punctured battery, port dirt, bent pins, broken port, worn buttons, blown speaker, torn cable, water damage, bad RAM, bad storage, burnt power and charging chips, shorted capacitor, cut traces, dead board.
- Research: `research/devices/phones.md`. Data: `src/data/devices/phones.js`.

### After the lead's review of phone 1

- The camera bar is gone. The back now has the square island in the top corner with three lenses in a triangle, the lamp above and the depth sensor below the third lens, a small microphone hole, and the logo in the middle. Checked against photos of the real phone.
- Inside, the camera block, main board, battery, ear speaker and side buttons moved to where they are in repair photos of the real phone.
- New middle version (`mid: true`): the same pieces with the same names, without solder crumbs that are smaller than a screen dot at arm's length. 47% fewer triangles; side by side at 37 cm no difference could be seen.
- Textures: the first phone needs 81.6 MB (was 94.2), the second adds only 16.8 MB (was 31.5), because board, chip prints, cables and metals are shared.

### Pulse 15 is built differently

- It opens from the back, like the real one: the back glass comes off first, with the charging coil stuck to its inside. The screen comes off the front on its own, with two small plug covers behind it.
- Two lenses on a diagonal in the square island, lamp top right, microphone bottom left. Ring switch with an orange mark. Metal sides and inner plate in the body colour.
- The Jumbo shares the main board and cameras, but has its own battery, square motor and one long loudspeaker, as in the repair photos.
- The front cut-out of all three phones is now as wide as on the real ones; it was less than half of that.

### Pulse 14 pair

- Own: crisp flat sides, shiny glass back, a notch in the picture, thicker black edges, six colours, older processor and memory chips, smaller battery, own screw lengths, and the old flat charging port ("Pip") with eight springs.
- Shared with the Pulse 15 pair, because the real ones are built almost the same: main board layout, camera housing, covers.

### Pulse 16 pair

- Own: upright camera pill with the lamp beside it in the glass, touch key for the camera, small action button, five strong colours, a wide main board head with a big metal can, slim motor, one large glue sheet under the battery, 8 GB memory chips.

### Pulse 16 Slice

- Own: one big lens standing alone in the glass (no camera island), notch, narrow board along the right edge with its own modem chips, long battery, no ring of magnets, black and white only.

### Pulse 17 and 17 Slice

- Pulse 17: taller and 0.2 mm thicker body, larger picture in thin black edges, two 48 MP cameras, newer processor, five soft colours, 256 or 512 GB. Its insides follow the Pulse 16: for the real one only opening, battery and screen guides exist.
- Pulse 17 Slice: the 16 Slice with a magnet ring in the back, newer processor, soft pink as a third colour.
- Corrected at the same time: the black edge around the picture of the Pulse 15 and 16 pairs is now 3.25 mm (was 2.6), worked out from the real screen size.

### For the repair table

`src/models/phones/repair-plan.js` works it all out from the phone's spec:

- `phoneWorldModel(spec)` gives the same kind of object as `speakerModels[id].load()`: faults, far, build (with `mid`), belongs, up, out, points, joints, wires, holes, port, buttons, test points.
- `repairTable(spec)` gives the same kind of table as one entry in `src/repair/mechanics.js`.

It is **not connected** to the table yet. That needs changes in files other agents own:

1. `mechanics.js` and `speaker-models.js` must take phones as well as speakers.
2. A new bond kind `solder` (chips, SIM reader, radio board), which lets go with hot air.
3. New screwdriver bits are not needed: P2, TRI0 and PH000 exist.
4. The table should build with `mid: true` when the camera is more than `MID_BEYOND` (0.3 m) away, and the full version when it leans in.
5. The faults in `phoneFaultTypes` need repair rules, above all bad RAM and failing storage.

### Decisions (Claude's call, change on request)

- The phone is 8.3 mm thick, not 7.8 mm as in Stage 1. The check showed that the 3274 mAh battery did not fit in the thinner body.
- `src/models/phone.js` (the Stage 1 outside-only phone) stays, because the speed test uses it.
- Phones are tool tier 3 for screens and tier 4 for chip work, as in jobs/01.
- All prices and fault chances are START VALUES.

### Checks

- `node src/models/phones/check.mjs`: passed (closed shapes, every fault, colour and storage size, middle version has the same pieces).
- `node src/data/devices/phones.check.mjs`: passed (no real names, sheet, repair rules and model agree).
- `node src/materials/library.check.mjs`: passed (texture sizes there count every fault at once: 83.9 MB, then 33.6 MB more).

### Not checked

- Which lens sits top left and which beside: from memory, not from a source.
- Speed on the Dell with this full phone open. Only the Stage 1 numbers exist.
- The phone on the real repair table in the game.
- Main board screws: no source showed them, so they are an estimate.
- Thin dashes at the right edge of the screen and small specks appear in the pictures. They seem to come from the software renderer used here; not confirmed on a real graphics chip.
