# Shared art style guide (first version, Stage 1)

Written by the lead; the PBR texture agents own and extend the "Materials" section. Every modeller, PBR agent, workshop agent and town agent follows this file. Change it only through the lead.

## Units, axes, naming
- 1 unit = 1 metre. Right-handed, +Y up. Real-world sizes, measured from real references (never "about right").
- Part names: snake_case, describe the real part (`screw_bottom_left`, `sim_tray`, `battery_connector`). Material ids: snake_case, describe the material (`alu_frame`, `screw_steel`).
- Every part the player could remove, inspect, test, stock or sell is its own part.

## Shape quality
- No flat facets on anything that is round or rounded in real life. Curves are built at subdivision quality: enough segments that no silhouette edge shows a corner at bench distance (about 30 cm away, filling the screen).
- Real bevels on every edge. Nothing in the real world has a perfectly sharp edge; a sharp CG edge looks fake.
- Interiors are modelled as carefully as exteriors (REAL INSIDES RULE, spec Section 1 rule 10).

## Texel density
- Hand-held devices and their parts: target 8 texels per millimetre on the visible surface (a 150 mm phone back gets about 1200 px, so a 1024 or 2048 map).
- Bench and room surfaces: 2 texels per millimetre, tiled.
- Town (later): set by the town agents with the PBR agents, written here before they start.
- Textures are power-of-two sizes. No single material uses more than 2048 x 2048 without the performance agent agreeing.

## Wear level
- Every object tells a story: new items are clean but never perfectly uniform (fine micro-scratches, slight colour variation); used items show wear where hands and tools touch it in real life (corners, edges, screw heads, ports).

## Materials (owned by the PBR agents)
- PBR metal-roughness workflow; ORM packing R = AO, G = roughness, B = metal.
- Colour maps in sRGB; normal, ORM in linear; normal maps OpenGL convention (+Y green up).
- One shared material library (`src/materials/`). A screw looks the same in every device that uses that screw.

### Shared library rules
- All materials live in `src/materials/library.js` and are made by code with the tools in `src/materials/tex.js`. Reuse a material (or its maps with a new colour or roughness factor) before making a new one.
- No material is a single flat colour: each one has at least one texture. The strongest variation belongs in ROUGHNESS, then in the normal, then (least) in colour. New objects: colour varies about 2 to 4 percent.
- Text, logos and drawings use the browser's canvas (browser only). Everything else is plain maths. Noise is always seeded, so every build gives the same picture on the same computer; letter shapes follow the computer's own system font.
- Texture row 0 is the bottom (v = 0). `paint()` already flips canvas drawings.
- Very shallow relief (grain, hairlines) is stored 4 times too steep and used with `normalScale` 0.25 (`FINE`). Stored at true depth it rounds away to nothing in 8 bits.
- Invented brands and text only. Names come from `src/data/names.js` (the one central names file).
- After any change run `node src/materials/library.check.mjs` and look at the pictures.

### How to match these textures (for the next texture agent)
- **Where things go:** one module per group (`tools.js`, `household.js`, `boards.js`, `speakers.js`, `joe.js`), each exporting `{ id: () => material }`. Add yours to `ALL` in `library.js` and its ids to `groups` in `library.check.mjs`, taken from the built models where you can, so a missing id fails the check.
- **Start from `src/materials/surfaces.js`.** Colours are LINEAR, `roughness` is the factor on a map of about 0.8 to 1. These share their maps, so a new colour costs almost no memory:

| Helper | For |
|---|---|
| `paleplastic(rgb, roughness, grain)` | plastic, paint, glazed or enamelled things in pale or bright colours; dirt goes darker |
| `deepplastic(rgb, roughness, grain)` | the same for black and dark colours; dust goes paler |
| `rubber(rgb, roughness)` | rubber and soft skins |
| `metal(rgb, roughness, relief)`, `rusted()`, `platedMetal(plate, core, seed)` | plain metal, rusty metal, plating worn through |
| `cloth(rgb, threads per mm)`, `paper(rgb, roughness)`, `foam(rgb)` | woven cloth, paper and card, foam |
| `hazy(rgb, roughness, opacity)`, `lumps(low, high, seed, fibres)` | clear plastic and glue, dirt, lint and crust |
| `label(...)`, `text(...)` in `speakers.js` | printed labels in millimetres, with wear |

- **Detail:** hand-held things 8 texels per mm, circuit boards about 24 on the top and 12 on the bottom, labels 25 to 40, cloth 8. Rooms are seen from 0.5 m or more: 1 to 2 per mm is enough, 4 on the table top. Use 512 px for tiling maps and 1024 only for one-off pictures; ORM maps can be half the size of the colour map.
- **Repeats show.** No single stain, chip or cloud in a tile that repeats many times over one surface. Large soft marks need a large tile (`uvScale` below 1; 0.25 = 256 mm).
- **Colour is strong here:** the light and tone mapping make mid colours brighter and more vivid than the number suggests. Pick them a little darker and greyer, then look at the real model.
- **Tinted parts:** keep the material near 0.9 grey; the part's `tint` gives the colour.
- **Wear:** faint enough that every printed name stays readable.
- **Roughness:** glossy plastic 0.24, satin plastic 0.4 to 0.5, matte plastic 0.6 to 0.7, rubber 0.9, cloth and paper 0.9 to 1, brushed or plated metal 0.4 to 0.55, solder 0.3, wet enamel 0.16. Skin 0.56.

### UV layouts and texel density
| Surface | UVs | Texels per mm |
|---|---|---|
| Tiling metals and plastics | real size: 1 UV unit = 64 mm (uv = mm / 64) | 8 (256 px map, `uvScale` 2) |
| Bead-blasted aluminium | real size, `uvScale` 2 | 16 (beads are too fine to show at 8) |
| Phone back glass | 0..1 over the whole back panel, seen from behind | about 14 (sharp enough for the 1.5 mm fine print) |
| Screen picture | 0..1 over the active area | about 15 |
| Finger-mark map on clean glass | 0..1 over the part; use `uvScale` below 1 on parts smaller than a phone face, so prints keep their real size | about 7 |
| Small dark sensor windows | 0..1, `uvScale` 0.06, 0.03 (a small piece of the finger-mark map) | about 7 |
| Turned rings | u 0..1 once around, v across the profile, `uvScale` 3, 0.5 (keep the first number whole, or a seam shows) | about 15 on a 16 mm ring, finer on small ones |
| Lens and flash | flat 0..1, centre at 0.5, 0.5 | 20 or more |
| Speaker mesh | real size, `uvScale` 32: one tile = 2 mm = 8 wires (0.25 mm apart) | 64 (tiny shared map) |
| Bench mat | 0..1 over 1 m, one map, never repeated | 2 |

### Reference values (base colours are LINEAR, final roughness = factor x map, measured over the middle 98 percent of the texture)
| Material | Base colour | Metal | Final roughness |
|---|---|---|---|
| Anodised graphite aluminium, bead-blasted | 0.235, 0.24, 0.255 | 1 | 0.34 to 0.41 |
| Same alloy, smoother (SIM tray) | 0.25, 0.255, 0.27 | 1 | 0.29 to 0.35 |
| Polished stainless steel | 0.56, 0.555, 0.545 | 1 | 0.13 to 0.17 |
| Lathe-turned steel ring | 0.56, 0.565, 0.58 | 1 | 0.15 to 0.25 |
| Screw steel | 0.50, 0.495, 0.485 | 1 | 0.22 to 0.30 |
| Stamped port steel | 0.42, 0.415, 0.405 | 1 | 0.29 to 0.39 |
| Gold-plated contacts | 0.94, 0.66, 0.29 | 1 | 0.21 to 0.28 |
| Clean gloss glass (over black or a colour) | the layer behind it | 0 | 0.05 clean, up to 0.14 in finger marks |
| Frosted tinted glass (slate blue) | sRGB 86, 104, 127 | 0 | 0.46 to 0.52, polished logo 0.09 |
| Black ink, display off | 0.004 | 0 | as gloss glass |
| Coated camera glass, see-through (opacity 0.3, clearcoat 1) | sRGB 78, 44, 112 centre to 36, 68, 84 rim | 0.95 | 0.05 to 0.07 |
| Matte moulded plastic, frame colour | 0.115, 0.118, 0.127 | 0 | 0.48 to 0.57 |
| Matte black plastic | 0.012 | 0 | 0.50 to 0.59 |
| ESD rubber mat, grey-green | sRGB 85, 105, 94 | 0 | 0.75 to 0.89, a little lower in tool scuffs |

Never use pure black or white as a base colour (keep solid surfaces between 0.004 and 0.9 linear). Index of refraction is 1.5 for glass.
A lit screen uses emissive 1.3 times its picture, so white on the screen is a little brighter than white paper in studio light.
