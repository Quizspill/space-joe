# Stage 3: audio gear modeller B

Speakers from the end of the list in `research/devices/bluetooth-speakers.md`, working backwards. Modeller A works from the front.

## Files
- `src/models/speakers/kit-b.js`: my building kit (bent plates with holes, punched metal, cross-head screws, drivers, lint, crust, cracks, glue) and `MATERIALS`, the list of new material ids with their wear stories.
- `src/models/speakers/check-b.mjs`: the shared self-check.
- Per speaker: `<id>.js` (model), `<id>.parts.js` (parts, screws, clips, glue, plugs, mounts, opening order, faults), `<id>.check.mjs` (self-check: `node src/models/speakers/<id>.check.mjs`).

## How to use a model
`buildBigPuck({ colour: 'coal', faults: { port_dirt: true }, portOpen: true })` returns the CONTRACT.md format. All options may be left out.

- **Coordinates:** origin = centre of the speaker, +Y up, +Z front. The scene must lift it by half its height to stand it on a table.
- **Colour versions:** parts in the body colour carry `tint` (see CONTRACT.md) from the device sheet. Materials that need it: `TINTED` in `kit-b.js`.
- **Lighter version:** `buildBigPuck({ detail: 'shelf' })`, same options, for when the speaker is further away than about 0.6 m. It has only what shows from outside. Dents, dirt and other outside damage still show; damage inside or underneath does not. The holes of a metal grille move into the texture `speaker_grille_steel_far`, which must look like `speaker_grille_steel`. No extra download.
- **Boards, batteries, cables, plugs, microphones** come from the boards modeller and sit at the `mounts` points.

## Models

| Speaker | Parts | Triangles, full | Triangles, shelf version | Size (mm) | Sheet size |
|---|---|---|---|---|---|
| Big Puck | 39 | 331,878 | 15,356 | 90.0 x 51.0 x 90.0 | 90 x 51 x 90 |

### Big Puck
Pictures: `stage-3-audio-b/big-puck-*.png` (plain preview colours, not the final textures).

Choices the sheet left open:
- Volume and play buttons are at the front, power and pairing at the back, the port on the right. The pairing sign is our own drawing.
- The bracket screws have no length in the sheet: 6.6 mm, the same as the board screws.
- Screw length counts the head.
- The mesh has 1,141 real holes. It is the heaviest part (about 82,000 triangles).
