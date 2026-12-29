# Stage 3 report: garage, house and the view outside

Workbench, garage and house interior modeller (AGENTS.md C1, category 11). Branch `claude/stage-3-room`.

**In short:** Joe's garage, all five house rooms, and a 3D street, side yard and back yard behind the windows are built from code. All three self-checks pass. The colours in the pictures are plain preview colours: the real textures still have to be made. **Nothing has been run on the Dell or on any real graphics card**, so the frame rate is unknown.

Pictures: `reports/stage-3-room/` (15 PNG files, one or more per room, taken at eye height).

## Files (all new)

| Files | What |
|---|---|
| `src/models/garage/garage.js`, `garage.parts.js`, `garage.check.mjs` | Garage, its data, its self-check |
| `src/models/house/house.js`, `house.parts.js`, `house.check.mjs` | The five rooms put together, data, self-check |
| `src/models/house/kitchen.js`, `living.js`, `bathroom.js`, `bedroom.js` | Furniture and fittings (`living.js` also has the hallway things) |
| `src/models/house/street.js`, `street.parts.js`, `street.check.mjs` | Street, side yard, back yard |
| `src/models/props/` | Shared shapes: `kit.js`, `building.js` (walls, doors, windows, switches), `furniture.js` (table, chair, lamp shades, books), `storage.js` (shelves, boxes, tools), `materials.js` (texture brief), `check.js` |

## Finished

- **Garage:** cracked slab, stud walls, sectional door with tracks, rollers, springs and opener, tube light, outlets, breaker panel (its door is ajar on purpose), window, steps and door into the house, two full shelves, bike hook, garden tools.
- **Starting table:** a plain old kitchen table, a chair and a power strip. The lamp is not here (tool modeller); its mount point is.
- **House:** hallway, living room, kitchen, bathroom, Joe's bedroom with the bed. Doors to the bedroom, bathroom and garage open. The front door stays shut until the town stage.
- **Outside:** five houses across the road in three designs, a neighbour beside the garage, two houses behind the back fence, trees with single leaves, lawns with grass blades near the windows, road, pavements, driveway, power lines.

## Triangles and memory

| Room tag | Parts | Materials | Triangles | Data |
|---|---|---|---|---|
| garage | 186 | 31 | 240,384 | 8.6 MB |
| doors, garage model | 7 | 4 | 10,276 | 0.4 MB |
| hallway | 53 | 22 | 62,664 | 2.2 MB |
| living | 80 | 28 | 122,324 | 4.1 MB |
| kitchen | 127 | 29 | 162,574 | 5.3 MB |
| bedroom | 64 | 26 | 99,542 | 3.2 MB |
| bathroom | 52 | 21 | 61,808 | 2.1 MB |
| doors, house model | 25 | 3 | 30,056 | 1.2 MB |
| shell (roof deck) | 1 | 1 | 44 | 0 |
| street | 192 | 30 | 298,550 | 23.1 MB |
| side | 21 | 17 | 35,290 | 2.0 MB |
| backyard | 83 | 21 | 92,368 | 6.5 MB |

Data counts shared shapes once per tag. Merging copies them, so merged data is larger.

Rough worst case: standing in the living room with hallway, kitchen, doors and street all drawn is about 675,000 triangles, before shadows (470,000 before the plants were rebuilt).

### Light street (default) and full street

`buildStreet()` gives the light version for looking out of the windows. `buildStreet({ full: true })` gives the first, full version (street 917,342 triangles, back yard 309,542) for the town stage, when Joe walks up to these houses.

The lead asked for this for the Dell. **It is less detailed outside, so Nate should know:** boards, bricks and shingles are flat faces, edges have no bevels, there is less grass, and two trees far behind the houses are gone. Outlines, windows, porches and colours are the same. The neighbour's house beside the garage keeps full detail, because its wall is 6 m from the window.

### Trees, shrubs and hedges (`plants.js`, rebuilt on Nate's two rules)

- **No copies:** all 24 trees, 12 shrubs and 6 hedges have their own seed, size, branching, lean and crown. Trees use six growth forms, some with a sawn-off limb. The self-check fails if two plants share a shape.
- **Solid, no leaf pictures:** stems, limbs, twigs, and folded leaf blades whose outline is modelled (maple leaves with five points near, three further away, simple folded blades far off or in the shade). The blades have a fold but no thickness of their own. Colour comes only from the middle of the `leaves` picture, so its cut-out edge is never used, and the check proves that.
- **Cost: the street went from 92,682 to 298,550 triangles, about twice the hoped-for 150,000.** The back yard went from 38,638 to 92,368. Of the street, trees are 162,638, hedges 52,050, shrubs 38,090, and everything else is 45,772 as before. The first try, 258,194, had thin crowns and see-through hedges. Building it all takes about 1.6 s on our test machine (0.5 s before, measured once each). **Not measured on the Dell.**
- If the Dell cannot hold it: the numbers per distance are in the `TREE`, `SHRUB` and `HEDGE` tables at one place each.
- For the texture agent: `leaves` still has `alphaTest`, which these plants do not need. A version without it should draw faster. The house plant still uses the cut-out.
- Not changed: grass is modelled blades, but its two patches are still repeated. The same goes for houses of one kind, lamps, poles and fence panels.

**Textures must now carry the small detail outside:** clapboard laps every 102 mm, shingle courses every 143 mm (both across V), and brick joints.

**Sun shadows:** only parts matching `CASTS_SHADOW` in `street.parts.js` need to cast them (near trees, Joe's shrubs, the neighbour, back yard trees and fence). Everything else outside may skip it.

## Data for the game (same layout in `garage.parts.js` and `house.parts.js`)

One shared space in metres: x = 0 garage window wall, x = 3.6 house wall, street towards +z, garage slab y = 0, house floor y = 0.3.

- `ROOM` / `ROOMS`: bounds, floor height, ceiling height, and `sees`: the outside tags its windows look at (`street`, `side`, `backyard`).
- `FLOORS`, `BLOCKS`: walkable areas and furniture footprints. `PLACES`: where each piece stands.
- `DOORS`: `parts` (zero on the hinge; add `open` to `rotation[1]`), `between`, `stand` for both sides, `prefix` (all parts of that door set), `floor` (its strip in `FLOORS`). Strips are `doorway_bedroom` and `doorway_bathroom`; the garage one is still called `doorway`, because the core already reads that name.
- `PORTALS`: openings between rooms. Hallway-living and hallway-kitchen have no door, so those rooms are always visible to each other.
- `POINTS`, garage: spawn, table, chair seat, `bench_eye`, `table_work`, `table_lamp_mount`, `table_tool_area`, `table_notes`, `table_parts_tray`, `table_drop_1`, `table_drop_2`, `shelf_drop_1`, `shelf_drop_2`, `old_speaker_box`, bike hook, light switch, door button, breaker panel, wall clock.
- `POINTS`, house: `bed_sleep` (the sleep action), `bed_lie`, `bed_sit`, alarm clock, sofa, armchair and kitchen seats, TV, fridge, sink, cooker, washbasin, toilet, wardrobe, table tops, kitchen clock, thermostat, five light switches with the `lights` they drive.
- `LIGHTS`: where each lamp's light comes from. `LABELS` and `PRINTS`: what the label and picture sheets must show.

## My own decisions

- Rooms are a modest one-floor house: hallway 4.6 x 1.1 m, living room 4.6 x 3.7 m, kitchen 2.9 x 4.9 m, bedroom 3.5 x 3.4 m, bathroom 1.7 x 2.4 m.
- Joe's bedroom has a telescope, a model rocket and a space poster, as a quiet hint at the later parts.
- No cars on the street: vehicles are another category. The sky is not a model; the scene background must supply it.
- Trees far behind the houses use fewer, larger leaves. Four shades of green, because each shade is one more draw call.
- Walls of the houses across the road that no window can show have no windows of their own (light version).

## Missing

- Textures for every material in the table below.
- The desk lamp, tools and speakers (other modellers).
- Outside walls and roof of Joe's own house: they cannot be seen from inside. The town stage needs them.

## Unsure

- **Speed on the Dell.** Not measured. Merge fixed parts by material and draw only what `sees` and `PORTALS` allow.
- **Thin bright lines in some wall corners** appear in the pictures. I think they come from my preview's coarse sun shadow (28 m wide, large bias), not from gaps in the walls, but I did not prove it. Look for them in the game.
- Glass and the floor stains are see-through and must be drawn after solid parts.
- The bathroom mirror only shows a blurry reflection unless the renderer adds a real one.

## How to test

```
node src/models/garage/garage.check.mjs
node src/models/house/house.check.mjs
node src/models/house/street.check.mjs
```

Each must end with `OK`. They check part fields, number ranges, that surfaces face outwards, real sizes, hinge positions, that the bedroom, bathroom and front doors swing into the right room, and that Joe can walk from the garage to the bed, fridge, sink, cooker, washbasin and toilet with the doors open. Add `--list` to print every part.

## Not checked

- The Dell, any real graphics card, and frame rate.
- The house and street inside the real game (pictures come from a throwaway viewer on a software renderer).
- How the rooms look with real textures.
- Security scan (HawkScan): not run, there is no key here and these files are only shapes.

## New material ids

Preview colours and roughness are in `src/models/props/materials.js`. Tiling materials: 1 UV unit = 64 mm, wood grain along U. `steel_polished` and `screw_steel` are reused from Stage 1. `plastic_clear` is listed in that file but no model uses it: do not texture it.

| Id | What | Wear | Used in |
|---|---|---|---|
| `concrete_floor` | garage slab, steel-trowelled concrete, decades old | worn smoother and darker down the middle, fine hairlines, dust in the pores, pale salt bloom near the door | garage |
| `concrete_rough` | formed foundation wall, driveway, pavements, kerbs | form lines, small air holes, damp darker at the bottom | garage, street |
| `floor_stains` | stain pictures lying on the slab, 0..1, atlas 2 x 2 from bottom left: old engine oil, drip trail, rust ring, paint spots | soaked in, soft edges | garage |
| `drywall_garage` | garage drywall, one thin coat of old white paint | tape seams and screw rows show through every 1220 mm, scuffs up to 1 m high | garage |
| `wall_paint_living` | warm cream eggshell wall paint, roller texture (living room, hallway) | faint hand marks near doors and switches | house |
| `wall_paint_kitchen` | pale yellow satin wall paint | slightly shinier where it was wiped | house |
| `wall_paint_bath` | pale sea-green satin wall paint | light water marks low down | house |
| `wall_paint_bedroom` | dusty blue matt wall paint | a few filled nail holes, tape marks | house |
| `ceiling_paint` | flat white ceiling paint with light stipple | very faint yellowing | house |
| `trim_paint` | white semi-gloss brush paint on doors, casings, skirting | brush lines, chips on door edges, dust line on top edges | garage, house, street |
| `oak_floor` | 57 mm red-oak strip floor, boards along U | dull walking path, tiny dents, darker gaps | house |
| `vinyl_floor` | sheet vinyl with 229 mm stone tile pattern | worn in front of the sink, scuffs | house |
| `tile_floor` | 51 mm white mosaic floor tile with grey grout | grout darker near the tub | house |
| `tile_wall` | 108 mm glossy white wall tile with pale grout | light lime marks, grout slightly yellow low down | house |
| `carpet_beige` | cut-pile bedroom carpet | flattened path from door to bed | house |
| `rug_woven` | flat-woven wool rug, 0..1 over the rug, bordered pattern, rust red and navy | faded, fluff caught in the weave | house |
| `mat_coir` | coir door mat | trodden flat in the middle | house |
| `stud_wood` | construction pine: studs, plates, joists | aged orange-brown, knots, pencil marks, grade stamps without real names | garage |
| `sheathing_board` | inside of the pine board sheathing between studs, 184 mm boards along U | dusty, old nail stains | garage, house |
| `pine_worn` | Joe's table top: old varnished pine | varnish gone at the front edge, knife marks, one mug ring, screwdriver scratches, a faint burn | garage |
| `paint_wood_grey` | old grey-green furniture paint on the table frame and chair | rubbed to bare wood on edges, stretchers and seat front | garage |
| `wood_oak` | honey oak: kitchen cabinets, bedroom furniture | darker by the handles | house |
| `wood_walnut` | dark walnut veneer: living-room furniture, frames | fine scratches, mug ring on the coffee table | house, street |
| `wood_handle` | ash tool handles, broom sticks | grey and polished where hands grip | garage |
| `counter_laminate` | speckled grey-beige laminate worktop | fine knife marks near the sink, dull patch | house |
| `steel_galv` | galvanised steel: door tracks, conduit, bin | zinc spangle, white bloom, grease by the rollers | garage, house, street |
| `steel_dark` | oiled dark steel: springs, tool blades, hooks | light surface rust, bright rub marks | garage, house, street |
| `shelf_steel` | grey hammered enamel on steel shelving and breaker panel | scratched shelf edges, rust at bolt holes | garage, street |
| `door_steel` | embossed white-painted steel: garage door, fire door | dusty, small dents, rust specks on the bottom section | garage, street |
| `brass_worn` | lacquered brass knobs, hinges, sash locks | polished on the grip, dark in corners | garage, house, street |
| `enamel_white` | white appliance enamel and enamelled tub | fine scratches, a chip or two | house |
| `steel_brushed` | brushed stainless: sink, toaster, kettle; brush lines along U | fine swirls, water spots | garage, house |
| `plastic_white` | white moulded plastic: outlets, switches, power strip | slight yellowing | garage, house, street |
| `plastic_black` | black moulded plastic | dust, fine scuffs | garage, house, street |
| `plastic_red` | red polyethylene: fuel can, handles | sun-faded, scuffed | garage, house, street |
| `plastic_blue` | blue polyethylene: storage tubs, cooler | scuffed corners | garage, house |
| `plastic_green` | green vinyl: garden hose, watering can | chalky sun fade | garage |
| `plastic_orange` | orange plastic: extension cord, bucket | dirty scuffs | garage, house |
| `rubber_black` | black rubber: seals, wheels, cables, feet | grey dust, cracked surface | garage, house, street |
| `cardboard` | brown corrugated cardboard | crushed corners, soft creases, a damp mark | garage |
| `packing_tape` | brown packing tape | wrinkles, dust on the edges | garage |
| `paper_white` | plain paper: note pad, magazines, lamp shades, toilet roll | edges slightly yellow | garage, house, street |
| `box_labels` | label atlas 4 x 4, 0..1; texts in garage.parts.js LABELS | marker pen on masking tape or paper, corners lifting | garage, house |
| `print_art` | picture atlas 2 x 2, 0..1; subjects in house.parts.js PRINTS | slight fading | house |
| `book_covers` | cloth and card book covers, atlas 8 x 1 of plain colours with spine lines, 0..1 | rubbed corners | house |
| `porcelain` | glazed white porcelain: toilet, basin, mugs | very clean gloss, faint lime line | house, street |
| `glass_window` | clear window glass | dusty corners, a few drops | garage, house |
| `glass_frosted` | obscured bathroom glass | none | house, street |
| `mirror_glass` | silvered mirror | dark spots at the lower edge | house |
| `screen_off` | switched-off TV and oven glass | dust film, a wipe mark | house |
| `led_display` | small lit display atlas 2 x 2, 0..1: 7:00 clock green, 7:00 clock red, power light green, power light orange | none | house |
| `lamp_glow` | lit lamp glass and tubes; the light switch turns its glow on and off | none | garage, house, street |
| `soap_green` | green soap, sponge, shampoo | wet edges | house |
| `fabric_sofa` | grey-green woven sofa cloth | pilled seats, shiny arm fronts | house |
| `fabric_bedding` | navy cotton duvet cover with thin stripe along U | soft creases, washed out | house |
| `fabric_sheet` | white cotton: sheet, pillow cases, shower curtain | creases | house, street |
| `fabric_curtain` | oatmeal linen curtains | sun-faded folds | house, street |
| `fabric_towel` | rust-orange terry towel | flat worn loops | house |
| `bristle_straw` | broom corn and brush bristles | split tips, grey dust | garage |
| `asphalt` | old road asphalt | sealed cracks, paler wheel tracks | street |
| `lawn_soil` | short lawn seen from above, under the modelled blades | dry patches, clover | street |
| `grass_blades` | single grass blades | some yellow tips | street |
| `siding_white` | white painted clapboard | chalky paint, dirt under the laps | street |
| `siding_blue` | slate-blue painted clapboard | faded on the sunny side | street |
| `siding_yellow` | butter-yellow painted clapboard | peeling near the ground | street |
| `roof_shingles` | grey-brown asphalt shingles, courses 143 mm along V | moss on the shady side, streaks | street |
| `brick_red` | red brick, 203 x 68 mm courses along U | soot near the top, repaired joints | street |
| `window_dark` | glass of houses across the street, dark room behind | sky reflection | street |
| `bark` | maple bark, ridges along U | lichen patches | house, street |
| `leaves` | maple and hedge leaves, 0..1 over each leaf, tip at v = 1 | some paler, some bitten | house, street |
| `fence_wood` | weathered cedar fence boards, utility poles | silver grey, dark at the ground | street |
