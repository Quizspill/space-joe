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
};
