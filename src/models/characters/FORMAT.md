# Joe's files: format and use

```js
import { loadJoe, loadHands } from './src/models/characters/index.js';
const joe = await loadJoe();     // whole body, third person (joe.bin, 2.4 MB)
const hands = await loadHands(); // hands and forearms, bench view (joe-hands.bin, 1.3 MB)
```

Metres, right-handed, Y up. Joe faces +Z, his LEFT is +X, soles on y = 0, zero point between his feet. Bind pose: arms 38 degrees out.

## Model
| Field | What |
|---|---|
| `parts[]` | Parts as in `src/CONTRACT.md`, in model space (bind pose), plus the three fields below |
| `bones[]` | `{ name, parent (index, -1 = root), position [x,y,z], rotation [x,y,z,w] }`, relative to the parent. A parent always comes before its children |
| `grips` | `{ name: { l, r } }`, each `{ rotations: { bone: [x,y,z,w] }, socket?: { bone, position, rotation } }` |
| `clips[]` | `{ name, duration (s), loop, tracks, speed? (m/s), turn? }` |
| `footwear` | Joe only: `{ shoes: [part names], socks: [part names] }`. Always hide one of the two sets |

Extra fields on a part: `skinIndices` Uint16Array (4 per vertex), `skinWeights` Float32Array (4 per vertex, sum 1), `colors` Float32Array (3 per vertex, linear, optional).
`colors` MULTIPLY the material's base colour (lips, stubble, knuckles, soft shade in folds, oil marks). They go up to about 1.9.

`tracks[]`: `{ bone, times, rotations }` (x,y,z,w per key) or `{ bone, times, positions }` (only `hips`). Values replace the bone's own, they are not added.

## Bones
Body: hips, spine, chest, upper_chest, neck, head. Each with `_l` / `_r`: eye, eyelid, shoulder, upper_arm, lower_arm, lower_arm_twist, hand, thumb_1..3, index_1..3, middle_1..3, ring_1..3, little_1..3, upper_leg, lower_leg, foot, toes (for example `index_2_l`).
The hands file has only lower_arm, lower_arm_twist, hand and the fingers. Its two roots are `lower_arm_l` and `lower_arm_r`, at the elbows: move and turn those (or solve from the hand back) to place each arm.
Arm and finger bones point down their own -Y. All zero = arm hanging, palm to the body, thumb forward. The right side is an exact mirror: quaternion (x, y, z, w) becomes (x, -y, -z, w).

## Grips
Set the 15 finger bones to `rotations`. Then make the tool a child of `socket.bone` with `socket.position` and `socket.rotation`: **the tool's own zero point and axes, as defined in `src/models/tools/*.parts.js`, land in the right place, no offset needed.**

| Grip | Holds |
|---|---|
| `screwdriver` | driver, fingertip on the turning cap, thumb and middle finger on the handle (`grips.precision`) |
| `screwdriver_turn_a`, `screwdriver_turn_b` | the two ends of one finger roll, 48 degrees of handle apart |
| `screwdriver_power` | driver in the whole hand, for stuck screws; turn it with `lower_arm_twist` and the hand |
| `pry`, `pry_hook` | spudger, blade end or hook end forward |
| `probe` | multimeter probe, like a pen |
| `turn_knob` | the meter's selector. Socket = middle of the knob on the panel, +Z out of the panel |
| `pinch` | something about 4 mm thick (tweezers, screw, ribbon plug); it hangs down -Y |
| `hold_device` | a device about 50 to 60 mm thick, socket = its middle |
| `press` | button: socket = fingertip, -Y = the way it pushes |
| `relaxed`, `flat`, `fist` | empty hand, no socket |

Blend between grips with slerp per bone. Tools changed? `node src/models/characters/solve-grips.mjs`, then `bake.mjs`.

Hands clip `screwdriver_turn` (1 s, loops): from 0 to `turn.until` s the fingers roll the handle by `turn.degrees` about its own +Y with the right hand (loosening), then open and go back. The left hand turns it the other way. Play it backwards to tighten.

## Clips (Joe)
idle, walk, reach, sit_down, sit_idle, sit_to_table, sit_at_table, leave_table, stand_up, get_into_bed, sleep, get_out_of_bed. All stay on the spot.
- `walk.speed` = 1.25 m/s: at that speed the feet do not slide. Other speeds: change the playback rate.
- `sit_down`: he stands with his back to the chair, middle of the seat 0.40 m BEHIND his zero point, seat top 0.45 m. For the garage table: chair pulled out first, then move Joe and chair forward together during `sit_to_table` (0.9 s). Table top 0.75 m.
- `get_into_bed`: he stands with his back to the long side of the bed, mattress top 0.58 m, the head end on his RIGHT. He ends lying about 0.55 m behind his zero point. For the bed in `house.parts.js` that is zero point (5.03, house floor, 0.32), turn 0. Show socks, not shoes.
- `sleep` closes the eyes with the eyelid bones.

## three.js
Build a `Bone` per entry, `updateMatrixWorld`, `new Skeleton(bones)`, then per part a `SkinnedMesh` with attributes position, normal, uv, color, skinIndex, skinWeight, `mesh.bind(skeleton, new Matrix4())` and `frustumCulled = false`. Materials need `vertexColors: true`.
`eye_cornea` is a clear shell: black base colour, transparent, opacity about 0.08, roughness about 0.03. It must not cast a shadow.

## Changing him
`joe.js`, `head.js`, `clothes.js`, `hand.js`, `hands.js`, `clips.js` are the generators; the game does not load them. After a change: `node src/models/characters/bake.mjs` (about 45 s), then `node src/models/characters/joe.check.mjs`.
