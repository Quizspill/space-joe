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
