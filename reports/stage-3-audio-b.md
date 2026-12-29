# Stage 3: audio gear modeller B

Speakers from the end of the list in `research/devices/bluetooth-speakers.md`, working backwards. Modeller A works from the front.

## Files
- `src/models/speakers/kit-b.js`: my building kit (bent plates with holes, punched metal, cross-head screws, drivers, lint, crust, cracks, glue) and `MATERIALS`, the list of new material ids with their wear stories.
- `src/models/speakers/check-b.mjs`: the shared self-check.
- Per speaker: `<id>.js` (model), `<id>.parts.js` (parts, screws, clips, glue, plugs, mounts, opening order, faults), `<id>.check.mjs` (self-check: `node src/models/speakers/<id>.check.mjs`).

## How to use a model
`buildBigPuck({ colour: 'coal', faults: ['port_dirt'], portOpen: true })` returns the CONTRACT.md format. All options may be left out.

- **Coordinates:** origin = centre of the speaker, +Y up, +Z front. The scene must lift it by half its height to stand it on a table.
- **Colour versions:** parts in the body colour carry `tint` (see CONTRACT.md) from the device sheet. Materials that need it: `TINTED` in `kit-b.js`.
- **Lighter version:** `buildBigPuck({ far: true })`, same options, for when the speaker is further away than about 0.6 m. It has only what shows from outside. Dents, dirt and other outside damage still show; damage inside or underneath does not. The holes of a metal grille move into the texture `speaker_grille_steel_far`, which must look like `speaker_grille_steel`. No extra download.
- **Boards, batteries, cables, plugs, microphones** come from the boards modeller and sit at the `mounts` points.

## Models

| Speaker | Parts | Triangles, full | Triangles, far version | Size (mm) | Sheet size |
|---|---|---|---|---|---|
| Big Puck | 39 | 331,878 | 15,356 | 90.0 x 51.0 x 90.0 | 90 x 51 x 90 |

### Big Puck
Pictures: `stage-3-audio-b/big-puck-*.png` (plain preview colours, not the final textures).

Choices the sheet left open:
- Volume and play buttons are at the front, power and pairing at the back, the port on the right. The pairing sign is our own drawing.
- The bracket screws have no length in the sheet: 6.6 mm, the same as the board screws.
- Screw length counts the head.
- The mesh has 1,141 real holes. It is the heaviest part (about 82,000 triangles).

Not checked: fit with the real board and battery, speed on the Dell, final textures.

> Update by modeller A: options, material ids and mount names below now follow one convention for all speakers. The old ids and their new names are in `stage-3-audio-a.md`.

## Handover (stopped by the lead to save usage)
- **Finished:** Big Puck, full and far version.
- **Not built:** Bruiser II, Wedge 3, Rumble Loaf, Thudling 10. Modeller A takes these over.
- **Bruiser II, started:** only `bruiser2.parts.js` (layout, screws, mounts, order, faults). There is no model, so nothing in it has been checked against a shape. The boards modeller got these mounts by message, with two older values: light ring radius 8.2 (now 7.4) and driver terminals y -22.65, z 16 (now y -22.1, z 12). The file is right.
- **Kit pieces written for Bruiser II, never used or looked at yet:** `track`, `plate` (punched, bendable), `radiator`, `fray`, and `ears` on `driver`. `rubberRoll` and `atDetail` are used by Big Puck and work. A carry strap still needs a helper.
- **Far version pattern:** see `buildShelfRest` in `bigPuck.js`; `check-b.mjs` checks it (at most 16,000 triangles).
- **Materials:** all new ids with their wear stories are in `MATERIALS` in `kit-b.js`. `speaker_grille_fabric`, `webbing`, `thread_nylon` and `glue_residue` are listed for Bruiser II and no model uses them yet.

How to test: `node src/models/speakers/bigPuck.check.mjs` (about 12 seconds, ends with OK).
