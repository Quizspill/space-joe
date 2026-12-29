# Stage 4 devices: phones

One section per finished model. Pictures are in `reports/stage-4-devices/`.

## 1. Mango Pulse 15 (done)

**Look at:** `pulse15-front.png`, `pulse15-back.png`, `pulse15-open.png`, `pulse15-apart.png`, and the fault pictures `pulse15-faults-front.png`, `pulse15-faults-board.png`, `pulse15-faults-chips.png`, `pulse15-swollen.png`.

- 337 separate pieces, 523,928 triangles close up, 19,598 for the simple version seen from across the room.
- 4 colours and 4 storage sizes (128, 256, 512, 1024 GB, all with 8 GB RAM). Each size has its own printed storage chip.
- 22 fault looks: cracked screen, back and camera glass, damaged and dead display, worn, swollen and punctured battery, port dirt, bent pins, broken port, worn buttons, blown speaker, torn cable, water damage, bad RAM, bad storage, burnt power and charging chips, shorted capacitor, cut traces, dead board.
- Research: `research/devices/phones.md`. Data: `src/data/devices/phones.js`.

### For the repair table

`src/models/phones/repair-plan.js` works it all out from the phone's spec:

- `phoneWorldModel(spec)` gives the same kind of object as `speakerModels[id].load()`: faults, far, build, belongs, up, out, points, joints, wires, holes, port, buttons, test points.
- `repairTable(spec)` gives the same kind of table as one entry in `src/repair/mechanics.js`.

It is **not connected** to the table yet. That needs changes in files other agents own:

1. `mechanics.js` and `speaker-models.js` must take phones as well as speakers.
2. A new bond kind `solder` (chips, SIM reader, radio board), which lets go with hot air.
3. New screwdriver bits are not needed: P2, TRI0 and PH000 exist.
4. The faults in `phoneFaultTypes` need repair rules, above all bad RAM and failing storage.

### Decisions (Claude's call, change on request)

- The phone is 8.3 mm thick, not 7.8 mm as in Stage 1. The check showed that a 3290 mAh battery did not fit in the thinner body.
- `src/models/phone.js` (the Stage 1 outside-only phone) stays, because the speed test uses it.
- Phones are tool tier 3 for screens and tier 4 for chip work, as in jobs/01.
- All prices and fault chances are START VALUES.

### Checks

- `node src/models/phones/check.mjs`: passed (closed shapes, every fault, colour and storage size).
- `node src/data/devices/phones.check.mjs`: passed (no real names, sheet, repair rules and model agree).
- `node src/materials/library.check.mjs`: passed. This phone uses 60 materials, 96.5 MB of textures without smaller copies, counted with every fault at once.

### Not checked

- Speed on the Dell with this full phone open. Only the Stage 1 numbers exist.
- The phone on the real repair table in the game.
- Main board screws: no source showed them, so they are an estimate.
- Thin dashes at the right edge of the screen and small specks appear in the pictures. They seem to come from the software renderer used here; not confirmed on a real graphics chip.
