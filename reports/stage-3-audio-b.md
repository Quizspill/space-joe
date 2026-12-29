# Stage 3: audio gear modeller B

Speakers from the end of the list in `research/devices/bluetooth-speakers.md`, working backwards. Modeller A works from the front.

## Files
- `src/models/speakers/kit-b.js`: my building kit (bent plates with holes, punched metal, cross-head screws, drivers, lint, crust, cracks, glue) and `MATERIALS`, the list of new material ids with their wear stories.
- `src/models/speakers/check-b.mjs`: the shared self-check.
- Per speaker: `<id>.js` (model), `<id>.parts.js` (parts, screws, clips, glue, plugs, mounts, opening order, faults), `<id>.check.mjs` (self-check: `node src/models/speakers/<id>.check.mjs`).

## How to use a model
`buildBigPuck({ colour: 'coal', faults: { port_dirt: true }, portOpen: true })` returns the CONTRACT.md format. All options may be left out.

- **Coordinates:** origin = centre of the speaker, +Y up, +Z front. The scene must lift it by half its height to stand it on a table.
- **REQUEST TO THE LEAD, contract addition:** parts in the body colour carry one extra field, `tint: '#rrggbb'` (sRGB), taken from the device sheet. It multiplies the base colour of a neutral material, so all colours share one texture set. The renderer ignores it today, so colours only show once one line is added there. Materials that need it: `speaker_grille_steel`, `silicone_band`, `abs_shell`.
- **Boards, batteries, cables, plugs, microphones** come from the boards modeller and sit at the `mounts` points.

## Models

| Speaker | Parts | Triangles | Size (mm) | Sheet size |
|---|---|---|---|---|
| Big Puck | 39 | 331,878 | 90.0 x 51.0 x 90.0 | 90 x 51 x 90 |

### Big Puck
Pictures: `stage-3-audio-b/big-puck-*.png` (plain preview colours, not the final textures).

Choices the sheet left open:
- Volume and play buttons are at the front, power and pairing at the back, the port on the right. The pairing sign is our own drawing.
- The bracket screws have no length in the sheet: 6.6 mm, the same as the board screws.
- Screw length counts the head.
- The mesh has 1,141 real holes. It is the heaviest part (about 82,000 triangles).
