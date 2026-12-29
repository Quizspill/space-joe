// Material ids added for the starting-kit tools: what each one is and its wear story, for the PBR texture agents.
// Reused from src/CONTRACT.md: screw_steel, steel_polished.
// uv 'tile' = real size, 1 UV unit = 64 mm. uv '0..1' = one picture over the whole part.
export const TOOL_MATERIALS = {
  // screwdriver set
  steel_crv: { uv: 'tile', what: 'Cheap soft chrome-vanadium bit steel, satin nickel plate', wear: 'Plate rubs through to darker steel at the tip and along the hex corners; bright scuffs on the driving faces.' },
  bit_mark: { uv: 'atlas', what: 'Laser-marked size on one flat of a bit: same steel as steel_crv with dark lettering. Atlas of 16 rows, see BITS[].row in screwdriver.parts.js', wear: 'Lettering half rubbed off on the sizes Joe uses most.' },
  abs_charcoal: { uv: 'tile', what: 'Dark grey moulded ABS with a fine spark-eroded grain (driver core, bit case, meter knob, lamp joints)', wear: 'Grain polished shiny on corners and where fingers go; pale stress marks near the case hinge.' },
  rubber_grip: { uv: 'tile', what: 'Blue soft-touch rubber over the driver handle', wear: 'Goes slightly glossy and sticky at the finger grooves, dust and skin oil in the grooves.' },
  ps_smoke_clear: { uv: 'tile', what: 'Clear, lightly smoked polystyrene case lid. Transparent (about 0.35), glossy, 1.6 mm thick', wear: 'Covered in fine random scratches, heavier on the top; one white stress line by the latch.' },
  case_label: { uv: '0..1', what: 'Printed strip beside each bit row: light grey lettering on dark plastic. Text and its places: CASE.labels', wear: 'Lettering chipped where bits scrape past.' },
  case_label_back: { uv: '0..1', what: 'Printed strip beside the back bit row (same style as case_label, its own sizes).', wear: 'Lettering chipped where bits scrape past.' },
  case_logo: { uv: '0..1', what: 'Glossy brand sticker on the lid, 58 x 15 mm', wear: 'Lifted corner, scratches, one thumb print.' },
  // pry tool
  nylon_black: { uv: 'tile', what: 'Black glass-filled nylon, satin, faint flow lines along the length', wear: 'Edges go grey and furry; pale bruises near the blade; fine scratches across the blade.' },
  // multimeter
  abs_meter: { uv: 'tile', what: 'Safety-yellow moulded ABS, fine grain', wear: 'Grime in the seam and jack rims, dark scuffs on the corners, polished patches at the sides.' },
  meter_panel: { uv: '0..1', what: 'Dark printed front panel (matte lexan sticker) with all scales, range numbers and symbols. Text and exact places: PANEL.print in multimeter.parts.js', wear: 'Print rubbed thin round the DC volts and ohms ranges; fine scratches.' },
  lcd_readout: { uv: '0..1', what: 'Grey-green reflective LCD glass. The game draws the live digits here (dark grey, with a faint shadow)', wear: 'None on the glass; slow, faded segments when the battery is low.' },
  acrylic_window: { uv: '0..1', what: 'Clear acrylic display window, transparent, glossy', wear: 'Fine scratches and a finger mark.' },
  paint_white: { uv: 'tile', what: 'White filled line on the selector knob', wear: 'Yellowed, dirt in the edges.' },
  abs_red: { uv: 'tile', what: 'Glossy red PVC/ABS (red probe body, red plug)', wear: 'Scuffs, grey dirt between the grip ribs.' },
  abs_black: { uv: 'tile', what: 'Glossy black PVC/ABS (black probe body, plug, jack inserts)', wear: 'Same as abs_red.' },
  abs_blue: { uv: 'tile', what: 'Blue plastic transistor test socket', wear: 'Dust in the holes.' },
  pvc_lead_red: { uv: 'tile', what: 'Red soft PVC cable skin, semi-gloss', wear: 'Slightly dull, kinks near both ends, one small iron burn.' },
  pvc_lead_black: { uv: 'tile', what: 'Black soft PVC cable skin (also lamp cable and battery clip)', wear: 'Dull, dusty.' },
  brass_nickel: { uv: 'tile', what: 'Nickel-plated brass (jack sleeves, plug pins, battery terminals)', wear: 'Plate worn to yellow brass on the rubbing lines.' },
  battery_wrap: { uv: '0..1', what: 'Printed metal jacket of a cheap 9 V battery: u once around starting at the middle of the right side, v = 0 at the bottom to 1 at the terminals', wear: 'One dent, small scratches.' },
  // desk lamp
  paint_lamp: { uv: 'tile', what: 'Off-white powder coat on thin steel', wear: 'Chips to bare steel on the base rim and shade edge, light yellowing, dust on top.' },
  led_diffuser: { uv: '0..1', what: 'Frosted white diffuser over the LEDs; emissive when the lamp is on (neutral white, about 4000 K, a little brighter in the middle)', wear: 'Dust ring at the edge, one dead insect speck.' },
  rubber_foot: { uv: 'tile', what: 'Black foam-rubber pad under the lamp base', wear: 'Picks up grit, edge curling.' },
  // household things for repairs
  pp_ice_blue: { uv: 'tile', what: 'Pale ice-blue polypropylene ice-cube tray, slightly see-through at the rim, satin', wear: 'White lime film in the wells, fine scratches from screws, whitened bend lines between the rows.' },
  masking_tape: { uv: '0..1', what: 'Cream crepe masking tape along a row of wells. The game writes the screw labels here in marker pen; 10 equal fields a strip, see TRAY.wells[].label', wear: 'One corner lifting, a thumb smudge, old writing showing through.' },
  wood_pick: { uv: 'tile', what: 'Birch toothpick wood, pale, long fine grain along V', wear: 'None: used once.' },
  wood_pick_dirty: { uv: 'tile', what: 'The same wood at the used point: damp, grey with lint and dirt', wear: 'Dark at the point, fading out after 5 mm.' },
  paper_stick: { uv: 'tile', what: 'White rolled paper stick of a cotton swab, matt', wear: 'Slight finger grease in the middle.' },
  cotton_clean: { uv: 'tile', what: 'Wound white cotton: matt, soft, fine fibres mostly round the head', wear: 'None.' },
  cotton_wet: { uv: 'tile', what: 'The same cotton soaked in alcohol: greyer, denser, slightly glossy', wear: 'None.' },
  cotton_dirty: { uv: 'tile', what: 'Used cotton: grey-brown dirt and green-blue corrosion smears, fibres matted', wear: 'Darkest on the flattened side near the tip.' },
  pet_clear: { uv: 'tile', what: 'Clear PET bottle, transparent, glossy, 1 mm wall', wear: 'Light scuffs round the base and shoulder.' },
  alcohol_clear: { uv: 'tile', what: 'Rubbing alcohol: clear like water, transparent', wear: 'None.' },
  alcohol_label: { uv: '0..1', what: 'Printed film label round the front 220 degrees of the bottle (135 x 104 mm), u = 0.5 is the front, v = 1 the top. Name from names.tools.alcohol, 70% isopropyl, 473 ml, a made-up warning panel at one side', wear: 'One dribble has lifted the ink, one edge peeling.' },
  pp_white: { uv: 'tile', what: 'White polypropylene (bottle cap, glue nozzle)', wear: 'Grime between the ribs, a yellow glue crust at the nozzle tip.' },
  glue_tube_print: { uv: '0..1', what: 'Printed soft plastic-laminate glue tube: u = 0.5 is the front, v = 0 at the shoulder, 1 at the crimped end. Name from names.tools.glue, "clear flexible glue"', wear: 'Print cracked along the fold lines, fingerprints in dried glue.' },
  cap_red: { uv: 'tile', what: 'Red ribbed polypropylene glue cap', wear: 'Dried glue threads at the rim, tooth marks at the end.' },
  enamel_white: { uv: 'tile', what: 'White glassy enamel on steel (parts tray), slightly wavy, glossy', wear: 'Fine grey knife marks on the floor, two or three dark chips with a rust ring, faint tea stain.' },
  enamel_blue: { uv: 'tile', what: 'Dark blue glassy enamel rim of the parts tray', wear: 'Chipped to dark steel at the corners.' },
  tea_towel_check: { uv: 'tile', what: 'Cotton tea towel, white with a blue window-pane check (lines every 32 mm, so it repeats on the 64 mm tile), plain weave, matt', wear: 'Washed-out blue, a few pulled threads, pale old stains; solder and coffee marks can come later.' },
  // charger and cable
  pc_white: { uv: 'tile', what: 'Glossy white polycarbonate (charger brick, USB plug bodies)', wear: 'Yellowed, grey scuffs on the corners, dirt along the parting line.' },
  charger_print: { uv: '0..1', what: 'Fine grey print on the prong face of the charger: name from names.companies.hanker, input 100-240 V, output 5 V 2 A. No real approval marks', wear: 'Half rubbed off.' },
  tpe_white: { uv: 'tile', what: 'White soft cable skin', wear: 'Grey and grubby near the plugs, fine cracks at the strain reliefs.' },
  usb_shell: { uv: 'tile', what: 'Nickel-plated folded steel of USB plugs', wear: 'Rub lines along the push direction, plate dull at the mouth.' },
  usb_tongue: { uv: 'tile', what: 'Plastic insert inside USB plugs and sockets (white in the charger, black in the small plugs is fine too)', wear: 'A little lint.' },
};
