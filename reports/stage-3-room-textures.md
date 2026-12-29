# Stage 3 report: garage, house and street textures

PBR texture agent. Branch `claude/stage-3-room-textures`.

**In short:** every material id the garage, house and street models use now has a procedural, seeded texture. The library check finds none of them missing. It still ends with FAILED, only because of 22 tool and charger ids (`pp_ice_blue`, `cotton_*`, `usb_*` and so on) that were not part of this job.

## Files

- `src/materials/room.js` (garage, shared helpers), `house.js`, `street.js`; added to `library.js`.
- `library.check.mjs`: now covers garage, house and street; fixed a crash (Big Puck faults were passed as an object).
- **New optional material field `alphaTest`** (cut-out leaves): one line in `render/three-scene.js`, noted in `CONTRACT.md`.

## Ids done

- **Garage:** concrete_floor, concrete_rough, floor_stains, drywall_garage, trim_paint, stud_wood, sheathing_board, pine_worn, wood_handle, paint_wood_grey, steel_galv, steel_brushed, steel_dark, shelf_steel, door_steel, brass_worn, plastic_red, plastic_blue, plastic_green, plastic_orange, cardboard, packing_tape, bristle_straw, paper_white, box_labels, glass_window, lamp_glow.
- **House:** wall_paint_living, wall_paint_kitchen, wall_paint_bath, wall_paint_bedroom, ceiling_paint, oak_floor, vinyl_floor, tile_floor, tile_wall, carpet_beige, mat_coir, rug_woven, wood_oak, wood_walnut, counter_laminate, porcelain, enamel_white, fabric_sofa, fabric_bedding, fabric_sheet, fabric_curtain, fabric_towel, mirror_glass, screen_off, glass_frosted, print_art, led_display, book_covers, soap_green, bark, leaves.
- **Street:** siding_white, siding_blue, siding_yellow, roof_shingles, brick_red, fence_wood, asphalt, lawn_soil, grass_blades, window_dark.

## Memory and build time

Textures added on top of what was already loaded, without mipmaps (add a third for mipmaps):

| Area | Memory | Build time here |
|---|---|---|
| Garage | 84.5 MB | 3.1 s |
| House | 87.9 MB | 2.2 s |
| Street | 43.3 MB | 1.4 s |
| **Total** | **216 MB (about 290 MB with mipmaps)** | |

This is a lot for the Dell (Intel graphics share the computer's memory), and garage and house are over the contract's 2 seconds. If it is a problem: halve the 1024 px maps (cheapest cut, softer close up).

## Below the style guide's 2 texels per mm

To save memory and hide repetition: drywall 0.84, oak floor 1.1, vinyl 1.1, asphalt and lawn 1, clapboard and brick 1.25.

## What textures could not do

Tiling maps cannot know where a room's edges and paths are, so there is no walking path on floors, no wear only at the table's front edge, no mug ring, no burn, no marks only near doors, no drywall scuffs only up to 1 m, no damp only at the bottom of concrete, and no soot only at the top of the brick. These appear as patches or not at all; placed wear needs decal parts from the modeller.

`lamp_glow` glows all the time: the light switch does not dim the texture's glow (game code).

## Not checked

- The Dell, any real graphics card, frame rate and real memory use.
- The inside of the real game: pictures came from a throwaway viewer on a software renderer with made-up lights.
- Close-up views of every object; only a few pictures per area. Curtain, frosted glass, mirror spots, screen, book covers and the labels on cans were barely or not looked at.
- Security scan (HawkScan): not run, there is no key here.
