# Stage 3 report: Joe Hartley and his hands (characters modeller)

## How he looks (so Nate can change it)
Man in his mid 20s, 1.77 m without shoes, lean, ordinary build. Oval face, straight nose, strong jaw, light stubble, hazel eyes. Short brown hair with an uneven fringe, combed to his right.
Flannel shirt, open at the neck, dark green and navy check with cream and rust lines, sleeves rolled to the elbow, chest pocket, over a grey T-shirt. Worn blue jeans with a few oil marks. Charcoal canvas shoes with off-white rubber soles and laces; off-white socks for bed.
Easy to change: every colour, the clothes' fit, hair length, eye colour. More work: a different face or body.

Pictures are in `reports/stage-3-joe/`. **Colours and the check pattern in them are plain previews; the texture agents still have to make the real materials.**

## Files (all new)
- `src/models/characters/`: `index.js` (load this), `joe.bin`, `joe-hands.bin`, `FORMAT.md` (how to use it), `joe.check.mjs`, and the generators (`joe.js`, `head.js`, `clothes.js`, `hand.js`, `hands.js`, `poses.js`, `grips.js`, `solve-grips.mjs`, `clips.js`, `rig.js`, `sculpt.js`, `pack.js`, `bake.mjs`).
- `reports/stage-3-joe.md`, `reports/stage-3-joe/*.png`. No other file was changed.

## Finished
- Joe: 202,284 triangles in 35 parts (8,000 of them socks and about 38,000 shoes; only one set shows), 58 bones. Real parts: eyes with clear cornea, lids that close, lashes, hair locks, buttons, laces, eyelets, soles, nails.
- First-person hands: 115,440 triangles for both, 36 bones, creases, knuckles, veins, separate nails, rolled sleeve ends.
- 12 body movements, and a finger roll for the screwdriver.
- 14 hand poses. Screwdriver, pry tool, probe and meter knob were fitted to the real models on `claude/stage-3-tools` and looked at with them in the hand.

## Self-check
`node src/models/characters/joe.check.mjs`: passes. Fields, weights, bone numbers, triangle direction, grips, clips and loops; height 1.774 m, hand 194 mm, planted foot slides 0.002 m/s.
Every picture was rendered in Chromium on a software graphics card and looked at.

## Materials for the PBR agents
UV: 1 unit = 64 mm, unless said. `colors` on the parts multiply the base colour, so keep textures even and do not paint blush, lip colour or fold shade.

| Id | What it is | Wear story |
|---|---|---|
| `skin` | Light, slightly tanned skin; pores, fine lines. The FACE uses UV 0..1 = front view, 200 x 256 mm; hands and arms use the 64 mm scale | Rougher, dry knuckles; faint oil in the creases of fingers and nail folds; small healed nick on the hand |
| `nail` | Short fingernails, satin | Slight ridges, a thin dark line of grease at the edge |
| `hair` | Medium brown hair, strands along V (hair, locks, eyebrows) | A little dull, slightly lighter at the tips |
| `eye` | Eyeball, UV 0..1, pupil in the middle, iris edge at radius 0.24; hazel iris | Fine red veins at the corners |
| `eye_cornea` | Clear wet shell over the eye, no texture | None |
| `lash` | Near-black eyelashes | None |
| `flannel` | Brushed cotton check: dark green ground, navy bands, cream and rust lines, about 64 mm repeat | Washed out on the edges, pilling at the elbows and hem |
| `cotton_tee` | Grey jersey, fine knit, ribbed look at the neck | Washed thin, slightly faded |
| `denim` | Indigo twill, diagonal weave, orange-tan stitching | Faded thighs and knees, rubbed hems and pocket edges, some old oil |
| `canvas_shoe` | Charcoal plain-weave canvas | Dust, bent lines over the toes, faded toe cap |
| `rubber_sole` | Off-white rubber | Yellowed, scuffed sides, grey dirt in the tread |
| `lace` | Flat off-white cotton braid | Grey where they pass the eyelets |
| `eyelet` | Small nickel-plated metal ring | Dull, plating rubbed on the rim |
| `button` | Dark brown plastic shirt button | Fine scratches, shiny middle |
| `sock` | Off-white cotton rib knit | Greyed sole, thin heel |

## Decided here (change on request)
- The finished shapes are stored in two files (3.7 MB together) because working them out takes about 45 s. The site still needs no build step.
- Clip heights: seat 0.45 m, table 0.75 m, mattress 0.58 m; walking 1.25 m/s (START VALUES).
- Added beyond the brief: power grip for stuck screws, hook end of the pry tool, meter knob, reach.

## Missing or not certain
- **Not run in the game and not measured on the Dell.** 202,000 triangles is small next to Stage 1's 4.1 million, but bones moving that many points has not been measured there.
- Chair, table and bed heights come from the room model's data. The movements were not played inside the room model itself, so check that he meets the chair and the bed.
- For `sit_down` the chair must first stand about 0.4 m out from the table; the room places it pushed in. Core agent, see FORMAT.md.
- No faces (smile, frown) and no talking. No tired-hands shake: the repair agent can add a small movement to the hand bones.
- `hold_device` fits things about 50 to 60 mm thick; thicker speakers need two flat hands or a new grip.
- The lamp grips in the tools file have no matching pose yet; `pinch` or `relaxed` come closest.
- In `screwdriver` the driver points a little up past the palm, so the wrist must be bent back about 20 to 40 degrees to stand it upright on a screw.
- Clothes follow the bones; they do not swing like real cloth.

## How to test
1. `node src/models/characters/joe.check.mjs` prints `ok`.
2. In the game: walk Joe in third person, then look at the feet, elbows and knees.
