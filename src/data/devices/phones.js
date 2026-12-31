// Phones (tier 3 devices). Researched from real phones and turned into invented ones (AGENTS.md C18). Sources and doubts: research/devices/phones.md
// Names live in src/data/names.js: names.companies[company].devices[model]. Never type them here.
// Parts, screws and memory versions come straight from the 3D model's own numbers (src/models/phones/specs), so sheet and model cannot disagree.
// Every price, part value and fault weight is a START VALUE. Self-check: node src/data/devices/phones.check.mjs
// A sheet has the shape of a speaker sheet (bluetooth-speakers.js) plus: chip, memory, screen, cameras, opens ('front' = the screen comes off first).
import { slotsOf } from '../../models/phones/repair-plan.js';
import { names } from '../names.js';
import { spec as milkyway24ultra } from '../../models/phones/specs/milkyway24ultra.js';
import { spec as milkyway24plus } from '../../models/phones/specs/milkyway24plus.js';
import { spec as milkyway24 } from '../../models/phones/specs/milkyway24.js';
import { spec as milkyway23ultra } from '../../models/phones/specs/milkyway23ultra.js';
import { spec as milkyway23plus } from '../../models/phones/specs/milkyway23plus.js';
import { spec as milkyway23 } from '../../models/phones/specs/milkyway23.js';
import { spec as milkyway22ultra } from '../../models/phones/specs/milkyway22ultra.js';
import { spec as milkyway22plus } from '../../models/phones/specs/milkyway22plus.js';
import { spec as milkyway22 } from '../../models/phones/specs/milkyway22.js';
import { spec as milkyway21ultra } from '../../models/phones/specs/milkyway21ultra.js';
import { spec as milkyway21plus } from '../../models/phones/specs/milkyway21plus.js';
import { spec as milkyway21 } from '../../models/phones/specs/milkyway21.js';
import { spec as milkyway20ultra } from '../../models/phones/specs/milkyway20ultra.js';
import { spec as milkyway20plus } from '../../models/phones/specs/milkyway20plus.js';
import { spec as milkyway20 } from '../../models/phones/specs/milkyway20.js';
import { spec as pulse14 } from '../../models/phones/specs/pulse14.js';
import { spec as pulse14jumbo } from '../../models/phones/specs/pulse14jumbo.js';
import { spec as pulse15 } from '../../models/phones/specs/pulse15.js';
import { spec as pulse15jumbo } from '../../models/phones/specs/pulse15jumbo.js';
import { spec as pulse16 } from '../../models/phones/specs/pulse16.js';
import { spec as pulse16jumbo } from '../../models/phones/specs/pulse16jumbo.js';
import { spec as pulse16slice } from '../../models/phones/specs/pulse16slice.js';
import { spec as pulse17 } from '../../models/phones/specs/pulse17.js';
import { spec as pulse17slice } from '../../models/phones/specs/pulse17slice.js';
import { spec as pulse17peel } from '../../models/phones/specs/pulse17peel.js';
import { spec as pulse16nectarjumbo } from '../../models/phones/specs/pulse16nectarjumbo.js';
import { spec as pulse12bite } from '../../models/phones/specs/pulse12bite.js';
import { spec as pulse12 } from '../../models/phones/specs/pulse12.js';
import { spec as pulse12nectar } from '../../models/phones/specs/pulse12nectar.js';
import { spec as pulse12nectarjumbo } from '../../models/phones/specs/pulse12nectarjumbo.js';
import { spec as pulse13bite } from '../../models/phones/specs/pulse13bite.js';
import { spec as pulse13 } from '../../models/phones/specs/pulse13.js';
import { spec as pulse13nectar } from '../../models/phones/specs/pulse13nectar.js';
import { spec as pulse13nectarjumbo } from '../../models/phones/specs/pulse13nectarjumbo.js';
import { spec as pulse14nectar } from '../../models/phones/specs/pulse14nectar.js';
import { spec as pulse14nectarjumbo } from '../../models/phones/specs/pulse14nectarjumbo.js';
import { spec as pulse18nectar } from '../../models/phones/specs/pulse18nectar.js';
import { spec as pulse18nectarjumbo } from '../../models/phones/specs/pulse18nectarjumbo.js';
import { spec as pulse17nectar } from '../../models/phones/specs/pulse17nectar.js';
import { spec as pulse17nectarjumbo } from '../../models/phones/specs/pulse17nectarjumbo.js';
import { spec as pulse16nectar } from '../../models/phones/specs/pulse16nectar.js';
import { spec as pulse15nectar } from '../../models/phones/specs/pulse15nectar.js';
import { spec as pulse15nectarjumbo } from '../../models/phones/specs/pulse15nectarjumbo.js';

/** What each fault looks like and how to find it. Ids are also the damage states of the 3D models. */
export const phoneFaultTypes = {
  cracked_screen: { label: 'Cracked screen glass', symptom: 'Cracks spread from one corner. The picture is still fine.', cause: 'Dropped on a hard floor.', test: 'Look at it under the lamp, then swipe over every part of the screen: glass broken, touch and picture good.' },
  bad_display: { label: 'Damaged display', symptom: 'Bright lines, a black ink-like spot, or bands that stay dark.', cause: 'A hard knock broke the thin picture layer under the glass.', test: 'Turn it on and look. Lines that move when the plug is pressed point to the plug instead.' },
  dead_display: { label: 'Dead display', symptom: 'Rings and buzzes, but the screen stays black.', cause: 'Broken panel or torn screen cable after a drop.', test: 'Call it or plug it in: sound without a picture. Try a known good screen before touching the board.' },
  cracked_back: { label: 'Cracked back glass', symptom: 'Cracks and loose splinters on the back.', cause: 'Dropped on its back.', test: 'Look at it. Feel for loose glass with a tool, not a finger.' },
  cracked_lens: { label: 'Cracked camera glass', symptom: 'Blurry photos with streaks around lights.', cause: 'A stone or a corner hit the camera glass.', test: 'Take a photo of the lamp. Streaks with a clean camera under the glass mean only the glass is broken.' },
  dead_battery: { label: 'Worn-out battery', symptom: 'Dies in an hour, or turns off at 30 percent.', cause: 'Age and hundreds of charges.', test: 'Measure at the battery plug: a full cell reads about 4.4 V. It drops fast under load when it is worn out.' },
  swollen_battery: { label: 'Swollen battery', symptom: 'The screen lifts on one side and light shows through the gap.', cause: 'Gas inside an old or overheated cell.', test: 'Look along the edge. Never press the screen down, bend, charge or pry at the cell with metal.' },
  port_dirt: { label: 'Dirt in the charge port', symptom: 'The cable will not click in, or charges only at an angle.', cause: 'Pocket lint packed into the port.', test: 'Look inside under the lamp. Clean with a plastic pick, power off.' },
  bent_pins: { label: 'Bent port contacts', symptom: 'Charges one way round only, or not at all.', cause: 'A cable was forced in or something was pushed into the port.', test: 'Look at the row of contacts with a magnifier: some stand out of line.' },
  bad_port: { label: 'Broken charge port', symptom: 'The port wobbles and charging stops when the cable moves.', cause: 'The cable was pulled sideways.', test: 'Measure 5 V behind the port with a cable in, then move the cable.' },
  worn_buttons: { label: 'Worn side buttons', symptom: 'A button needs a hard press or does nothing.', cause: 'The small dome switch behind it is flat.', test: 'Press the switch itself with the phone open. No click means the button strip is worn.' },
  blown_speaker: { label: 'Blown loudspeaker', symptom: 'Buzzing or no sound from the loudspeaker. An ear speaker of its own still works.', cause: 'Water, dust or years at full volume.', test: 'Play a tone. Then measure the speaker contacts: no reading means a broken coil.' },
  torn_wire: { label: 'Torn flat cable', symptom: 'One function is gone, often after someone opened it before.', cause: 'The screen was pulled off too far, too fast.', test: 'Look along each flat cable for a tear. Check the lines with the multimeter on beep.' },
  loose_plug: { label: 'Plug shaken loose', symptom: 'Works on and off, changes when pressed.', cause: 'A drop pushed a small press plug half off.', test: 'Open it and press every plug home. The fault goes away.' },
  corrosion: { label: 'Water damage', symptom: 'Odd faults that change every day. White or green crust inside.', cause: 'Dropped in water, or worn-out seals.', test: 'Open it and look at every plug and chip under the magnifier. Keep the power off until it is clean and dry.' },
  bad_ram: { label: 'Bad memory (RAM) chip', symptom: 'Random crashes and restarts. The memory test fails.', cause: 'A drop cracked the chip or the solder balls under it.', test: 'Run the memory test several times: errors at the same place each time. Current on the bench supply stops early while it starts.' },
  bad_storage: { label: 'Failing storage chip', symptom: 'Restarts over and over at the logo, loses files, or is very slow.', cause: 'Worn-out storage cells, or a chip damaged by heat or a knock.', test: 'Run the storage test. Read errors, or a phone that never gets past the logo with a normal start current.' },
  burnt_power_chip: { label: 'Burnt power chip', symptom: 'Fully dead, with a good battery.', cause: 'A short on the board, water, or a poor earlier repair.', test: 'Battery good, main power lines read 0 V. The chip gets hot at once or has a burn mark.' },
  burnt_charge_chip: { label: 'Burnt charging chip', symptom: 'Runs, but does not charge with any cable.', cause: 'A cheap or broken charger sent too much voltage.', test: 'The port gives 5 V, but no charging voltage reaches the battery plug.' },
  shorted_capacitor: { label: 'Shorted capacitor', symptom: 'Dead, and one spot on the board gets hot.', cause: 'A tiny part failed and connects power straight to ground.', test: 'The power line beeps to ground. On the bench supply the current jumps up: find the hot part.' },
  damaged_traces: { label: 'Cut board traces', symptom: 'One function is dead after a repair by someone else.', cause: 'A slipped tool cut the thin copper lines.', test: 'Find the scrape with the magnifier and check each line across it with the multimeter on beep.' },
  dead_board: { label: 'Dead main board', symptom: 'Nothing at all, with a good battery, port and screen.', cause: 'Several chips burnt after water or a short.', test: 'Every power test fails at more than one place. Often cheaper to sell for parts.' },
};
const FIX = { // tool tier and what to do
  cracked_screen: [3, 'screen'], bad_display: [3, 'screen'], dead_display: [3, 'screen'], cracked_back: [3, 'back_glass'], cracked_lens: [3, 'back_glass'], dead_battery: [2, 'battery'], swollen_battery: [2, 'battery'], port_dirt: [1, null], bent_pins: [2, 'port'], bad_port: [2, 'port'],
  worn_buttons: [2, 'buttons_right'], blown_speaker: [2, 'loudspeaker'], torn_wire: [2, null], loose_plug: [2, null], corrosion: [3, null], bad_ram: [4, 'ram'], bad_storage: [4, 'storage'], burnt_power_chip: [4, 'power_chip'], burnt_charge_chip: [4, 'charge_chip'], shorted_capacitor: [4, null], damaged_traces: [4, null], dead_board: [4, 'board'],
};
const HOW = { port_dirt: 'Clean the port with a plastic pick.', torn_wire: 'Fit a new cable or the part it belongs to.', loose_plug: 'Press the plug home.', corrosion: 'Clean the board and plugs with alcohol, dry it, then test every part.', shorted_capacitor: 'Lift the shorted part with hot air, clean the pads and fit a new one.', damaged_traces: 'Scrape the lines clean, bridge them with thin wire and cover them.' };
const WEIGHTS = { cracked_screen: 20, bad_display: 6, dead_display: 4, cracked_back: 9, cracked_lens: 3, dead_battery: 13, swollen_battery: 3, port_dirt: 6, bent_pins: 2, bad_port: 5, worn_buttons: 3, blown_speaker: 3, torn_wire: 2, loose_plug: 2, corrosion: 5, bad_ram: 3, bad_storage: 3, burnt_power_chip: 2, burnt_charge_chip: 2, shorted_capacitor: 2, damaged_traces: 1, dead_board: 1 };

// part: name, how it is held, connection, harvest, value as a share of the working price (low, high)
const PART = {
  case: ['Metal frame with middle plate', 'everything screws into it', 'none', 'sell', [0.03, 0.08]], screen: ['Screen with display', 'glue all around, two bottom screws, clips', 'ribbon', 'sell', [0.2, 0.42]], screen_seal: ['Screen seal', 'sticky on both sides, use it once', 'none', 'scrap', [0, 0]],
  back_glass: ['Back glass with camera housing', 'glue all around', 'none', 'sell', [0.03, 0.08]], board_cover: ['Board cover', 'screws', 'none', 'keep', [0.002, 0.006]], lower_cover: ['Lower cover', 'screws', 'none', 'keep', [0.002, 0.006]], middle_cover: ['Middle cover', 'screws and a hook', 'none', 'keep', [0.002, 0.006]], screen_cover: ['Screen plug cover', 'one screw and a hook, under the screen', 'none', 'keep', [0.002, 0.006]], sensor_cover: ['Sensor plug cover', 'one screw and a hook, under the screen', 'none', 'keep', [0.002, 0.006]], coil_cover: ['Charging coil plug cover', 'one screw, under the back glass', 'none', 'keep', [0.002, 0.006]], camera_cover: ['Steel cover over the rear cameras', 'screws', 'none', 'keep', [0.002, 0.006]], battery_strip: ['Battery pull strip', 'stretchy glue, use it once', 'none', 'scrap', [0, 0]], battery: ['Battery', 'pull strips or glue', 'ribbon', 'keep', [0.04, 0.1]],
  rear_camera: ['Rear cameras', 'screws', 'ribbon', 'sell', [0.08, 0.18]], front_camera: ['Front camera', 'sits in a bracket', 'ribbon', 'sell', [0.03, 0.07]], earpiece: ['Ear speaker', 'screws', 'ribbon', 'keep', [0.01, 0.03]], loudspeaker: ['Loudspeaker', 'screws', 'contacts', 'keep', [0.01, 0.03]], vibration_motor: ['Vibration motor', 'screws', 'ribbon', 'keep', [0.01, 0.02]],
  port: ['Charge port with cable board', 'screws and glue', 'ribbon', 'keep', [0.02, 0.05]], coil: ['Wireless charging coil', 'glue', 'ribbon', 'keep', [0.01, 0.03]], port_cable: ['Long cable to the charge port', 'plugs and a little glue', 'ribbon', 'keep', [0.005, 0.02]], antenna_cable: ['Long aerial cable', 'plugs and a little glue', 'ribbon', 'keep', [0.005, 0.02]], wave_left: ['Fast-radio aerial, left side', 'screws', 'ribbon', 'keep', [0.005, 0.02]], wave_right: ['Fast-radio aerial, right side', 'screws', 'ribbon', 'keep', [0.005, 0.02]], wave_top: ['Fast-radio aerial on the main board', 'a little glue', 'ribbon', 'keep', [0.005, 0.02]], board_shield: ['Steel shield over the main chips', 'solder', 'soldered', 'scrap', [0, 0.004]], buttons_left: ['Left button strip', 'tape', 'ribbon', 'keep', [0.005, 0.02]], buttons_right: ['Right button strip', 'tape', 'ribbon', 'keep', [0.005, 0.02]], sim_tray: ['SIM tray', 'slides in', 'none', 'keep', [0.005, 0.01]], stylus: ['Pen', 'clicks into its slot at the bottom', 'none', 'sell', [0.03, 0.08]], stylus_coil: ['Charging coil for the pen', 'tape', 'ribbon', 'keep', [0.005, 0.02]], sim_reader: ['SIM reader', 'solder', 'soldered', 'keep', [0.004, 0.01]],
  board: ['Main board', 'screws', 'ribbon', 'sell', [0.2, 0.4]], radio_board: ['Radio board', 'solder ring under the main board', 'soldered', 'keep', [0.03, 0.08]], ram: ['Memory (RAM) chip', 'solder balls', 'soldered', 'keep', [0.03, 0.06]], storage: ['Storage chip', 'solder balls', 'soldered', 'keep', [0.03, 0.08]], power_chip: ['Power chip', 'solder balls', 'soldered', 'keep', [0.01, 0.03]], charge_chip: ['Charging chip', 'solder balls', 'soldered', 'keep', [0.005, 0.015]],
};

// a body with a metal back: cameras' windows belong to it, the glass is only a pane
const METAL_BACK = { case: ['Metal body with camera windows', 'everything screws into it', 'none', 'sell', [0.05, 0.12]], back_glass: ['Back glass pane', 'glue all around', 'none', 'sell', [0.02, 0.05]] };

// a phone whose coil is screwed on under the back glass (two boards, two plastic covers)
const LAYERED = { coil: ['Charging coil with its steel plate', 'screws and light glue', 'contacts', 'keep', [0.01, 0.03]], board_cover: ['Upper cover with aerials', 'screws and clips', 'contacts', 'keep', [0.005, 0.015]], loudspeaker: ['Loudspeaker with the lower cover', 'screws and clips', 'contacts', 'keep', [0.01, 0.03]], earpiece: ['Ear speaker', 'glue', 'ribbon', 'keep', [0.01, 0.03]],
  vibration_motor: ['Round vibration motor', 'glue', 'contacts', 'keep', [0.005, 0.015]], port: ['Small board with the charge port', 'screws', 'ribbon', 'keep', [0.02, 0.05]], rear_camera: ['Rear cameras', 'clipped to the main board', 'ribbon', 'sell', [0.08, 0.18]], screen: ['Screen with display', 'glue all around', 'ribbon', 'sell', [0.2, 0.42]] };

function sheet({ spec: P, colours, price, ...rest }) {
  const slots = slotsOf(P), lid = P.opens === 'back' ? 'back_glass' : 'screen', group = {}, tray = !!P.inside.battery.tray, pane = !!P.back.pane;
  for (const s of P.inside.screws) { const g = group[s.id] ??= { ...s, lengths: [] }; g.lengths.push(s.mm); }
  const screws = [...(P.sides.screws.length ? [{ id: 'bottom', drive: P.sides.screwDrive ?? 'P2', mm: P.sides.screwMm, count: P.sides.screws.length, holds: lid, hiddenUnder: null }] : []),
    ...Object.values(group).map((g) => ({ id: g.id, drive: g.drive, mm: Math.max(...g.lengths), lengths: g.lengths, count: g.lengths.length, holds: g.part, hiddenUnder: P.inside.coil?.bracket ? { coil: 'back_glass', port: 'loudspeaker', board: 'board_cover' }[g.part] ?? 'coil' : g.back ? P.inside.covers.find((c) => c.slot === g.part)?.under ?? 'screen' : g.part.endsWith('cover') ? lid : P.inside.covers.some((c) => c.slot === 'board_cover') && ['board', 'rear_camera'].includes(g.part) ? 'board_cover' : tray && g.part !== 'battery' ? 'battery' : lid }))];
  const weights = Object.entries(WEIGHTS).filter(([k]) => !(k === 'worn_buttons' && !slots.includes('buttons_right'))), total = weights.reduce((s, [, w]) => s + w, 0);
  return {
    ...rest, price, tier: 3, spec: P, opens: P.opens ?? 'front', sizeMm: { w: P.size.w, h: P.size.h, d: P.size.d },
    memory: { storageGB: P.variants[0].gb, ramGB: P.variants[0].ram.gb },
    hours: { play: 18, charge: 1.5 }, drivers: { ohms: 8 }, // START VALUES
    buttons: P.sides.buttons.map((b) => b.name.replace('button_', '').replace('_', ' ')),
    variants: [...Object.entries(colours).map(([id, label]) => ({ id, kind: 'colour', label, hex: P.colours[id].back })),
      ...P.variants.slice(1).map((v) => ({ id: v.id, kind: 'revision', label: `${v.gb} GB, ${v.ram.gb} GB RAM`, storageGB: v.gb, ramGB: v.ram.gb, priceTimes: v.priceTimes ?? 1, changes: 'Other storage or memory chip on the main board.' }))],
    parts: slots.map((id) => { const [name, heldBy, connection, harvest, value] = (pane && METAL_BACK[id]) || (P.inside.coil?.bracket && LAYERED[id] && (id === 'coil' && P.inside.cables.some((c) => c.joint === 'coil') ? [...LAYERED.coil.slice(0, 2), 'ribbon', ...LAYERED.coil.slice(3)] : LAYERED[id])) || (tray && id === 'battery' && ['Battery in its steel tray', 'screws', ...PART.battery.slice(2)]) || (id === 'sim_reader' && P.inside.simReader.own && ['SIM reader', 'screws', 'ribbon', ...PART.sim_reader.slice(3)]) || (id === 'earpiece' && P.inside.speakers.some((s) => s.on === 'screen') && ['Ear speaker with light sensor, on the back of the screen', ...PART.earpiece.slice(1)]) || PART[id]; return { id, name, count: id === 'battery_strip' ? P.inside.battery.strips.length : 1, where: ['screen', 'back_glass', 'sim_tray', 'stylus', 'case'].includes(id) ? 'outside' : ['ram', 'storage', 'power_chip', 'charge_chip', 'radio_board'].includes(id) || (id === 'sim_reader' && !P.inside.simReader.own) ? 'on the main board' : 'inside', heldBy, connection, harvest, value: value.map((k) => Math.round(k * price.usedWorking[0] * 2) / 2) }; }),
    screws,
    faults: weights.map(([type, w]) => ({ type, tier: FIX[type][0], weight: w * 100 / total, fix: HOW[type] ?? `Fit a good ${(pane && type === 'cracked_lens' ? METAL_BACK.case : PART[FIX[type][1]])[0].toLowerCase()}.` })),
  };
}

export const phones = [
  sheet({
    id: 'phn_samwich_milkyway24ultra', company: 'samwich', model: 'milkyway24ultra', spec: milkyway24ultra, year: 2024, weightG: 232, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1299, usedWorking: [480, 680], broken: [120, 250] }, chip: 'QUORK SD8G3', screen: { inches: 6.8, px: [1440, 3120], hz: 120, kind: 'OLED' }, cameras: { rear: ['200 MP main', '12 MP ultrawide', '10 MP tele 3x', '50 MP folded tele 5x'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 5000, volts: 3.88, fullVolts: 4.47, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Titanium black', grey: 'Titanium grey', violet: 'Titanium violet', yellow: 'Titanium yellow', blue: 'Titanium blue', green: 'Titanium green', orange: 'Titanium orange' },
    look: 'A big slab with nearly square corners, a titanium frame and a completely flat screen. There is no camera housing: five round lenses of two sizes stand straight out of the matte back glass, with a small lamp between them. A pen sits in a slot at the bottom, its push button flush with the rim, and the bottom edge has one long loudspeaker slot. Under the back lie a steel plate under one slate-coloured foil with a small amber tag, and a black heat sheet over the battery. The main board is two boards on top of each other and carries two big stepped shields; all four camera plugs sit along one edge underneath. Two cables, one for charging and an amber one for the lower aerial, cross over the others.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', vibration_motor: 'No source shows it; put in a free spot beside the port board.', 'battery.fullVolts': 'Taken over from the Milkyway 22.', pen: 'Slot and tube are taken over from the Milkyway 23 Ultra; length, tip and side button of the pen are judged from pictures.', board: 'Outline, plugs, shields and the parts beside them are measured; what lies under the shields and between the two boards is laid out by us with the same kinds of chips as the Milkyway 23 Ultra, because no source shows this board opened.', buttons_right: 'The real side keys touch the board with springs; ours has a small plug.', cables: 'Where the hidden parts of the charging and screen cables run is our reading.', 'camera height': 'How far the lenses stand out is judged from pictures.', colours: 'Colour shades are judged from pictures.', price: 'START VALUE.' },
    sources: { specs: ['S294', 'S295'], colours: ['S296'], battery: ['S297'], board: ['S298', 'S299'], portBoard: ['S300'], pen: ['S297'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway24plus', company: 'samwich', model: 'milkyway24plus', spec: milkyway24plus, year: 2024, weightG: 196, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 999, usedWorking: [330, 480], broken: [80, 175] }, chip: 'QUORK SD8G3', screen: { inches: 6.7, px: [1440, 3120], hz: 120, kind: 'OLED' }, cameras: { rear: ['50 MP main', '12 MP ultrawide', '10 MP tele 3x'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4900, volts: 3.88, fullVolts: 4.47, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Black', grey: 'Marble grey', violet: 'Dark violet', yellow: 'Pale yellow', green: 'Jade green', sapphire: 'Sapphire blue', orange: 'Sandstone orange' },
    look: 'The Milkyway 24 in a bigger body: flat sides, nearly flat glass on both faces, very thin equal borders and a small round camera hole at the top middle of the screen. Three equal round lenses stand straight out of the matte back glass in a column, with a small lamp beside them. The bottom edge has one long loudspeaker slot. Under the back lies a steel plate under one large pale blue foil with a single small amber tag in its middle, and a black heat sheet that reaches down over the lower cover and is cut away round the aerial cable. The ear speaker is part of the whole upper cover. The main board is two boards on top of each other; two gold screw rings stand side by side at its upper edge, and its big shield has a bulge on one side.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', 'battery.fullVolts': 'Taken over from the Milkyway 23.', 'camera height': 'How far the lenses stand out is judged from pictures.', board: 'Outline, plugs, the big shield and the parts beside it are measured; what lies under the shields and between the two boards is taken over from the Milkyway 23, because no source shows this board opened.', vibration_motor: 'No source shows it; place taken over from the Milkyway 23.', buttons_right: 'The real side keys touch the board with springs; ours has a small plug.', colours: 'Colour shades are judged from pictures.', price: 'START VALUE.' },
    sources: { specs: ['S288', 'S289'], colours: ['S284'], battery: ['S290'], board: ['S291', 'S292'], portBoard: ['S293'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway24', company: 'samwich', model: 'milkyway24', spec: milkyway24, year: 2024, weightG: 167, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 799, usedWorking: [270, 400], broken: [65, 145] }, chip: 'QUORK SD8G3', screen: { inches: 6.2, px: [1080, 2340], hz: 120, kind: 'OLED' }, cameras: { rear: ['50 MP main', '12 MP ultrawide', '10 MP tele 3x'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4000, volts: 3.88, fullVolts: 4.47, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Black', grey: 'Marble grey', violet: 'Dark violet', yellow: 'Pale yellow', green: 'Jade green', sapphire: 'Sapphire blue', orange: 'Sandstone orange' },
    look: 'Small, with flat sides and nearly flat glass on both faces. Very thin, equal borders round the screen and a small round camera hole at its top middle. Three equal round lenses stand straight out of the matte back glass in a column, with a small lamp beside them. The bottom edge has one long loudspeaker slot instead of a row of holes. Under the back lie a steel plate with pale blue foil and four amber windows, and a black heat sheet that is cut away round the aerial cable. The ear speaker is part of the whole upper cover, with black foam over the second microphone. The main board is two boards on top of each other, with a gold screw ring at its upper edge.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', 'battery.fullVolts': 'Taken over from the Milkyway 23.', 'camera height': 'How far the lenses stand out is judged from pictures.', board: 'Outline, plugs, the big shield and the parts beside it are measured; what lies under the shields and between the two boards is taken over from the Milkyway 23, because no source shows this board opened.', vibration_motor: 'No source shows it; place taken over from the Milkyway 23.', buttons_right: 'The real side keys touch the board with springs; ours has a small plug.', colours: 'Colour shades are judged from pictures.', price: 'START VALUE.' },
    sources: { specs: ['S283', 'S284'], battery: ['S285'], board: ['S286'], portBoard: ['S287'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway23ultra', company: 'samwich', model: 'milkyway23ultra', spec: milkyway23ultra, year: 2023, weightG: 234, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1199, usedWorking: [320, 480], broken: [80, 180] }, chip: 'QUORK SD8G2', screen: { inches: 6.8, px: [1440, 3088], hz: 120, kind: 'OLED' }, cameras: { rear: ['200 MP main', '12 MP ultrawide', '10 MP tele 3x', '10 MP folded tele 10x'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 5000, volts: 3.88, fullVolts: 4.47, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Black', cream: 'Cream', green: 'Dark green', lavender: 'Lavender', graphite: 'Graphite', lime: 'Lime', sky: 'Sky blue', red: 'Red' },
    look: 'A big slab with nearly square corners. Screen and back glass both bend round the long edges. There is no camera housing: five round lenses of two sizes stand straight out of the matte back glass, with a small lamp between them. A pen sits in a slot at the bottom, its push button flush with the rim. Under the back lie a steel plate with pale blue foil, a black heat sheet over the battery, and a plastic tube for the pen along one edge with the flat coil that charges it. The main board is two boards on top of each other; the ear speaker is part of the whole upper cover, and the laser that measures distance sits on the board itself.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', vibration_motor: 'No source shows it; put in a free spot beside the port board.', 'battery.fullVolts': 'Taken over from the Milkyway 22.', pen: 'Slot and tube are measured; length, tip and side button of the pen are judged from pictures.', chips: 'Places are measured on photos of the opened board; what the smaller chips do is our reading.', 'camera height': 'How far the lenses stand out is judged from pictures.', colours: 'Colour shades are judged from pictures.', price: 'START VALUE.' },
    sources: { specs: ['S277', 'S278'], colours: ['S265'], battery: ['S279'], board: ['S280', 'S281'], portBoard: ['S282'], pen: ['S282'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway23plus', company: 'samwich', model: 'milkyway23plus', spec: milkyway23plus, year: 2023, weightG: 195, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 999, usedWorking: [240, 370], broken: [60, 135] }, chip: 'QUORK SD8G2', screen: { inches: 6.6, px: [1080, 2340], hz: 120, kind: 'OLED' }, cameras: { rear: ['50 MP main', '12 MP ultrawide', '10 MP tele 3x'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4700, volts: 3.88, fullVolts: 4.47, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Black', cream: 'Cream', green: 'Dark green', lavender: 'Lavender', graphite: 'Graphite', lime: 'Lime' },
    look: 'The Milkyway 23 in a bigger body: a flat screen with thin equal borders and a small round camera hole at its top middle, and a flat matte glass back. The camera housing of the year before is gone: three equal round lenses stand straight out of the glass in a column, with a small round lamp beside the top one and a tiny light sensor hole under it. Under the back lies a steel plate under a black sheet that hides a second aerial for finding nearby devices, with an amber cable to its own plug, and below it a black heat sheet that reaches down over the loudspeaker. The ear speaker is part of the whole upper cover. The main board is two boards on top of each other, and the motor lies under the small port board.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', 'battery.fullVolts': 'Taken over from the Milkyway 22.', 'camera height': 'How far the lenses stand out is judged from pictures.', board: 'Outline, plugs, the big shield and the parts beside it are measured; what lies under the shields and between the two boards is taken over from the Milkyway 22, because no source shows this board opened.', 'price.new': 'From one launch article.', wave_left: 'The real side aerial shares the screen cable; ours has a small plug of its own on the main board.', vibration_motor: 'Taken over from the Milkyway 23; no source shows it.', buttons_right: 'The real side keys touch the board with springs; ours has a small plug.', colours: 'Colour shades are judged from pictures.', price: 'START VALUE.' },
    sources: { specs: ['S265', 'S272'], battery: ['S273'], board: ['S273', 'S274'], portBoard: ['S275'], vibration_motor: ['S276'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway23', company: 'samwich', model: 'milkyway23', spec: milkyway23, year: 2023, weightG: 168, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 799, usedWorking: [200, 310], broken: [50, 115] }, chip: 'QUORK SD8G2', screen: { inches: 6.1, px: [1080, 2340], hz: 120, kind: 'OLED' }, cameras: { rear: ['50 MP main', '12 MP ultrawide', '10 MP tele 3x'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 3900, volts: 3.88, fullVolts: 4.47, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Black', cream: 'Cream', green: 'Dark green', lavender: 'Lavender', graphite: 'Graphite', lime: 'Lime' },
    look: 'Small and flat: a flat screen with thin equal borders and a small round camera hole at its top middle, and a flat matte glass back. The camera housing of the year before is gone: three equal round lenses stand straight out of the glass in a column, with a small round lamp beside the top one and a tiny light sensor hole under it. Under the back lie a steel plate with pale blue foil and four dark pads, and a black heat sheet that reaches down over the loudspeaker. The ear speaker is part of the whole upper cover. The main board is two boards on top of each other, and the motor lies under the small port board.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', 'battery.fullVolts': 'Taken over from the Milkyway 22.', 'camera height': 'How far the lenses stand out is judged from pictures.', board: 'Outline, plugs, the big shield and the parts beside it are measured; what lies under the shields and between the two boards is taken over from the Milkyway 22, because no source shows this board opened.', wave_left: 'The real side aerial shares the screen cable; ours has a small plug of its own on the main board.', vibration_motor: 'Seen under the port board in one photo; exact size and spot are a guess.', buttons_right: 'The real side keys touch the board with springs; ours has a small plug.', colours: 'Colour shades are judged from pictures.', price: 'START VALUE.' },
    sources: { specs: ['S265', 'S266'], battery: ['S267'], board: ['S268', 'S269'], portBoard: ['S270'], vibration_motor: ['S271'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway22ultra', company: 'samwich', model: 'milkyway22ultra', spec: milkyway22ultra, year: 2022, weightG: 228, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1199, usedWorking: [240, 370], broken: [60, 140] }, chip: 'QUORK SD8G1', screen: { inches: 6.8, px: [1440, 3088], hz: 120, kind: 'OLED' }, cameras: { rear: ['108 MP main', '12 MP ultrawide', '10 MP tele 3x', '10 MP folded tele 10x'], front: '40 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 5000, volts: 3.88, fullVolts: 4.45, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Black', white: 'White', green: 'Dark green', burgundy: 'Burgundy', graphite: 'Graphite', sky: 'Sky blue', red: 'Red' },
    look: 'A big slab with nearly square corners. Screen and back glass both bend round the long edges. There is no camera housing: five round lenses of two sizes stand straight out of the matte back glass, with a small lamp between them. A pen sits in a slot at the bottom, its push button flush with the rim. Under the back lie a steel plate with pale blue foil, a black heat sheet with eight dark dots, and a plastic tube for the pen along one edge with the flat coil that charges it. The main board is two boards on top of each other; the ear speaker and the motor lie under it.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', 'screws.motor': 'A small screw of our own; the real motor shares the ear speaker\'s bracket.', 'battery.fullVolts': 'Taken over from the Milkyway 21 Ultra.', pen: 'Slot and tube are measured; length, tip and side button of the pen are judged from pictures.', chips: 'Places are measured on photos of the opened board; what the smaller chips do is our reading.', 'camera height': 'How far the lenses stand out is judged from pictures.', colours: 'Colour shades are judged from pictures.', price: 'START VALUE.' },
    sources: { specs: ['S257', 'S258'], colours: ['S259'], battery: ['S260'], board: ['S261', 'S262'], portBoard: ['S263'], pen: ['S264'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway22plus', company: 'samwich', model: 'milkyway22plus', spec: milkyway22plus, year: 2022, weightG: 195, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 999, usedWorking: [180, 280], broken: [45, 105] }, chip: 'QUORK SD8G1', screen: { inches: 6.6, px: [1080, 2340], hz: 120, kind: 'OLED' }, cameras: { rear: ['50 MP main', '12 MP ultrawide', '10 MP tele 3x'], front: '10 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4500, volts: 3.88, fullVolts: 4.47, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Black', white: 'White', green: 'Dark green', pink: 'Pink gold', graphite: 'Graphite', sky: 'Sky blue', violet: 'Violet', cream: 'Cream' },
    look: 'The bigger brother of the Milkyway 22: a flat screen with thin equal borders and a small round camera hole at its top middle, a flat matte glass back with a cut-out corner. The metal camera housing there wraps round the edge into the rim, with three equal lenses in a column; the lamp is a small round lens in the back beside it. Under the back lie steel plates, a dark film with an amber cable for the finder aerial, and a black heat sheet that reaches down over the loudspeaker. The main board is two boards on top of each other, and the motor sits in the loudspeaker cover.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', 'camera height': 'How far the housing stands out is judged from pictures.', board: 'Outline, plugs and the large shield are measured; what lies under the shields and between the two boards is taken over from the Milkyway 22, because no source shows this board opened.', front_camera: 'Place of its plug is a guess.', vibration_motor: 'Our sources say it is built into the loudspeaker cover; its exact spot and that it can be lifted out are our guess.', colours: 'Colour shades are judged from pictures.', buttons: 'Height of the side keys is taken over from the Milkyway 22, moved up with the body.', frame: 'The real rim is cut lower where the camera housing sits; ours runs on under it. The small window for the side aerial in the rim is left out.', price: 'START VALUE.' },
    sources: { specs: ['S252', 'S253'], battery: ['S254'], board: ['S255'], portBoard: ['S256'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway22', company: 'samwich', model: 'milkyway22', spec: milkyway22, year: 2022, weightG: 168, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 799, usedWorking: [150, 240], broken: [35, 90] }, chip: 'QUORK SD8G1', screen: { inches: 6.1, px: [1080, 2340], hz: 120, kind: 'OLED' }, cameras: { rear: ['50 MP main', '12 MP ultrawide', '10 MP tele 3x'], front: '10 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 3700, volts: 3.88, fullVolts: 4.47, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Black', white: 'White', green: 'Dark green', pink: 'Pink gold', graphite: 'Graphite', sky: 'Sky blue', violet: 'Violet', cream: 'Cream', purple: 'Light purple' },
    look: 'Small, flat and even all round: a flat screen with thin equal borders and a small round camera hole at its top middle, and a flat matte glass back with a cut-out corner. The metal camera housing there wraps round the edge into the rim, with three equal lenses in a column; the lamp is a small round lens in the back beside it, with a tiny light sensor hole under it. Under the back lie a steel plate with pale blue foil and four dark pads, and a black heat sheet that reaches down over the loudspeaker. The main board is two boards on top of each other, and the motor sits in the loudspeaker cover.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', 'screws.wave_left': 'Length of the side aerial screws is a guess.', 'camera height': 'How far the housing stands out is judged from pictures.', vibration_motor: 'Our sources say it is built into the loudspeaker cover; its exact spot and that it can be lifted out are our guess.', colours: 'Colour shades are judged from pictures.', frame: 'The real rim is cut lower where the camera housing sits; ours runs on under it. The small window for the side aerial in the rim is left out.', price: 'START VALUE.' },
    sources: { specs: ['S245', 'S246'], board: ['S247', 'S248'], battery: ['S249'], portBoard: ['S250'], motor: ['S251'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway21ultra', company: 'samwich', model: 'milkyway21ultra', spec: milkyway21ultra, year: 2021, weightG: 227, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1199, usedWorking: [220, 330], broken: [55, 125] }, chip: 'QUORK SD88G', screen: { inches: 6.8, px: [1440, 3200], hz: 120, kind: 'OLED' }, cameras: { rear: ['108 MP main', '12 MP ultrawide', '10 MP tele 3x', '10 MP folded zoom 10x', 'laser distance meter'], front: '40 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 5000, volts: 3.88, fullVolts: 4.45, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Black', silver: 'Silver', titanium: 'Titanium grey', navy: 'Navy blue', brown: 'Brown' },
    look: 'The biggest of the Milkyway 21 family: a large screen with slightly curved long edges and a small round camera hole at its top middle, matte glass back with a cut-out corner. The metal camera housing there wraps round the edge into the rim and is wide enough for two columns: three equal large lenses, and beside them a smaller lens, the lamp and a dark laser window. Under the back lie a black heat sheet, steel plates with foil and a small green board with the lamp and the laser. The folded zoom camera lies on its side as a long steel box. The main board is two boards on top of each other.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', 'camera height': 'How far the housing stands out is judged from pictures.', board: 'Chip positions come from photos of the American version of the board, plugs and shields from the international one; small differences are possible.', digitizer: 'What the wide side cable goes to is read from the pen chip on the board, not from a labelled photo.', vibration_motor: 'Which plug belongs to the motor is a guess.', frame: 'The real rim is cut lower where the camera housing sits; ours runs on under it.', price: 'START VALUE.' },
    sources: { specs: ['S236', 'S237'], board: ['S238', 'S239'], cameras: ['S240'], portBoard: ['S241'], loudspeaker: ['S242'], coil: ['S243'], earpiece: ['S244'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway21plus', company: 'samwich', model: 'milkyway21plus', spec: milkyway21plus, year: 2021, weightG: 200, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 999, usedWorking: [160, 250], broken: [40, 95] }, chip: 'QUORK SD88G', screen: { inches: 6.7, px: [1080, 2400], hz: 120, kind: 'OLED' }, cameras: { rear: ['12 MP main', '64 MP tele', '12 MP ultrawide'], front: '10 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4800, volts: 3.88, fullVolts: 4.47, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { black: 'Black', silver: 'Silver', violet: 'Violet with rose gold metal', pink: 'Pink', gold: 'Gold', red: 'Red' },
    look: 'The bigger brother of the Milkyway 21: flat screen with a small round camera hole at its top middle, matte glass back with a cut-out corner. A shiny metal camera housing sits there and wraps round the edge into the rim, with three equal lenses in a column; the lamp is a small round lens in the back beside it. Under the back lie a steel plate with foil and a black heat sheet that reaches down over the loudspeaker, which sits in a flat steel box over the screen connector. The whole upper plastic cover is the ear speaker.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', 'camera height': 'How far the housing stands out is judged from pictures.', ram: 'Read through a web search summary only.', board: 'Which chips lie under which shield is partly a guess: no source shows this board without its shields. The heat pad on the screen side speaks for the processor being there.', frame: 'The real rim is cut lower where the camera housing sits; ours runs on under it. The small metal bracket at the top right edge of the real one is left out.' },
    sources: { specs: ['S229', 'S230'], board: ['S231', 'S232'], portBoard: ['S233'], loudspeaker: ['S234'], motor: ['S235'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway21', company: 'samwich', model: 'milkyway21', spec: milkyway21, year: 2021, weightG: 169, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 799, usedWorking: [130, 210], broken: [30, 80] }, chip: 'QUORK SD88G', screen: { inches: 6.2, px: [1080, 2400], hz: 120, kind: 'OLED' }, cameras: { rear: ['12 MP main', '64 MP tele', '12 MP ultrawide'], front: '10 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4000, volts: 3.88, fullVolts: 4.47, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { grey: 'Grey', white: 'White', violet: 'Violet with rose gold metal', pink: 'Pink' },
    look: 'Small and light, with a flat screen and a small round camera hole at its top middle. The back is matte plastic with a cut-out corner: a shiny metal camera housing sits there and wraps round the edge into the rim, with three equal lenses in a column. The lamp is a small round lens in the back beside it. Under the back lie a steel plate and a black heat sheet that reaches down over the loudspeaker; the whole upper plastic cover is the ear speaker, and the card drawer goes in at the bottom.',
    unverified: { 'screws.port': 'Drawn shorter than the real ones because they end in the middle plate.', 'screws.wave_left': 'Length of the side aerial screws is a guess.', 'screws.wave_right': 'Length of the side aerial screws is a guess.', 'camera height': 'How far the housing stands out is judged from pictures.', board: 'Which chips lie under which shield is partly a guess: no source shows this board without its shields.', frame: 'The real rim is cut lower where the camera housing sits; ours runs on under it.' },
    sources: { specs: ['S224', 'S225'], board: ['S226', 'S227'], portBoard: ['S228'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway20ultra', company: 'samwich', model: 'milkyway20ultra', spec: milkyway20ultra, year: 2020, weightG: 222, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1399, usedWorking: [160, 260], broken: [40, 100] }, chip: 'QUORK SD65G', screen: { inches: 6.9, px: [1440, 3200], hz: 120, kind: 'OLED' }, cameras: { rear: ['108 MP main', '48 MP folded zoom', '12 MP ultrawide', 'distance camera'], front: '40 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 5000, volts: 3.86, fullVolts: 4.4, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { grey: 'Grey', black: 'Black' },
    look: 'The biggest and thickest of its year. Glass that curves into a thin polished metal rim, small round camera hole at the top middle of the screen. A very large black glass island on the back stands far out: two round lenses above each other, a square window with a steel frame under them for the folded zoom camera, the words ZOOM 100X, and beside them a lamp, a small sender window and a lens that measures distance. Inside a steel plate with a black heat sheet and the charging coil, two black plastic covers with printed aerials, a wide steel camera frame, a blue main board with its processor on the screen side, and a very big silver battery.',
    unverified: { 'screws.port': 'The real ones are 3.4 mm long; ours are drawn shorter because they end in the middle plate.', 'screws.wave_left': 'Length of the side aerial screws is a guess.', 'screws.wave_right': 'Length of the side aerial screws is a guess.', 'camera height': 'How far the island stands out is judged from pictures.', board: 'The real board is a stack of two soldered together; ours is one board with parts on both sides.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S219', 'S220'], board: ['S221', 'S222'], portBoard: ['S223'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway20plus', company: 'samwich', model: 'milkyway20plus', spec: milkyway20plus, year: 2020, weightG: 188, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1199, usedWorking: [130, 210], broken: [30, 80] }, chip: 'QUORK SD65G', screen: { inches: 6.7, px: [1440, 3200], hz: 120, kind: 'OLED' }, cameras: { rear: ['12 MP main', '64 MP tele', '12 MP ultrawide', 'distance camera'], front: '10 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4500, volts: 3.86, fullVolts: 4.4, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { grey: 'Grey', black: 'Black', blue: 'Sky blue', deepblue: 'Deep blue', white: 'White', red: 'Red' },
    look: 'The bigger brother of the Milkyway 20: slim and shiny, glass that curves into a thin polished metal rim, small round camera hole at the top middle of the screen. The black glass island on the back is wider: three lenses in a column, and next to them a lamp, a small sender window and a fourth lens that measures distance. Under the back glass lie a steel plate with a black heat sheet and the charging coil, two black plastic covers with printed aerials, a blue main board and a big silver battery. Three small aerials for very fast radio sit on both long sides and on top of the main board.',
    unverified: { 'screws.port': 'The real ones are 3.4 mm long; ours are drawn shorter because they end in the middle plate.', 'screws.board': 'One of the two holds the camera frame, as in the real one. The other is 3.4 mm long in the real one; ours is 2.6 mm so its tip stays in the plate.', 'screws.wave_left': 'Length of the side aerial screws is a guess.', 'screws.wave_right': 'Length of the side aerial screws is a guess.', 'camera height': 'How far the island stands out is judged from pictures.', chips: 'Chips under the steel shield follow the Milkyway 20.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S213', 'S214'], board: ['S215'], battery: ['S216'], portBoard: ['S217'], earSpeaker: ['S218'] },
  }),
  sheet({
    id: 'phn_samwich_milkyway20', company: 'samwich', model: 'milkyway20', spec: milkyway20, year: 2020, weightG: 163, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 999, usedWorking: [110, 180], broken: [25, 70] }, chip: 'QUORK SD65G', screen: { inches: 6.2, px: [1440, 3200], hz: 120, kind: 'OLED' }, cameras: { rear: ['12 MP main', '64 MP tele', '12 MP ultrawide'], front: '10 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4000, volts: 3.86, fullVolts: 4.4, connection: 'ribbon', heldBy: 'strong glue' },
    colours: { grey: 'Grey', blue: 'Sky blue', pink: 'Pink', white: 'White', red: 'Red' },
    look: 'Slim and shiny, with glass that curves into a thin polished metal rim on both long sides. The picture fills nearly the whole front; the front camera is a small round hole at the top middle. On the back a tall black glass island in the corner holds three lenses in a column and a lamp; the company word stands low on the back. Volume and power button on the right, the tray for SIM and memory card in the top edge. It opens from the back: a black heat sheet with the charging coil, two black plastic covers with printed aerials, a blue main board at the top, a big silver battery with three flat cables over it and a small blue board with the charge port at the bottom.',
    unverified: { 'screws.port': 'The real ones are 3.4 mm long; ours are drawn shorter because they end in the middle plate.', 'screws.board': 'One of the two holds the camera frame, as in the real one. The other is 3 mm long in the real one; ours is 2.6 mm so its tip stays in the plate.', 'camera height': 'How far the island stands out is judged from pictures.', chips: 'Which chip sits where on the screen side of the board is partly judged from pictures.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S202'], board: ['S203'], coil: ['S204'], loudspeaker: ['S205'], portBoard: ['S206'], battery: ['S207'], cameras: ['S208'], earSpeaker: ['S209'], frontCamera: ['S210'], screen: ['S211'], simTray: ['S212'] },
  }),
  sheet({
    id: 'phn_mango_pulse14', company: 'mango', model: 'pulse14', spec: pulse14, year: 2022, weightG: 172, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 799, usedWorking: [200, 290], broken: [50, 115] }, chip: 'PIT-15', screen: { inches: 6.1, px: [1170, 2532], hz: 60, kind: 'OLED' }, cameras: { rear: ['12 MP main', '12 MP ultrawide'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 3279, volts: 3.87, fullVolts: 4.45, connection: 'ribbon', heldBy: 'two pull strips' },
    colours: { midnight: 'Midnight', starlight: 'Starlight', blue: 'Blue', purple: 'Purple', red: 'Red', yellow: 'Yellow' },
    look: 'Flat metal sides with crisp edges and a shiny glass back in the same colour. A notch hangs into the picture at the top. A square camera island in the top left corner of the back holds two ringed lenses on a diagonal, a round lamp and a microphone. The charging port is the small old flat one. It opens from the back.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs of 3.2 and 3.7 mm; ours are cross screws of 2.9 mm.', 'screws.earpiece': 'The real one has a sixth screw.', 'screws.loudspeaker': 'The real one also has a three-point screw of 1.2 mm.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S33'], opening: ['S34', 'S35'], battery: ['S36'], board: ['S37'], cameras: ['S38'], speakers: ['S39', 'S40'], motor: ['S40'], chips: ['S37'] },
  }),
  sheet({
    id: 'phn_mango_pulse14jumbo', company: 'mango', model: 'pulse14jumbo', spec: pulse14jumbo, year: 2022, weightG: 203, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 899, usedWorking: [230, 330], broken: [60, 130] }, chip: 'PIT-15', screen: { inches: 6.7, px: [1284, 2778], hz: 60, kind: 'OLED' }, cameras: { rear: ['12 MP main', '12 MP ultrawide'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4323, volts: 3.86, fullVolts: 4.45, connection: 'ribbon', heldBy: 'two pull strips' },
    colours: { midnight: 'Midnight', starlight: 'Starlight', blue: 'Blue', purple: 'Purple', red: 'Red', yellow: 'Yellow' },
    look: 'Large, with flat metal sides with crisp edges and a shiny glass back in the same colour. A notch hangs into the picture at the top. A square camera island in the top left corner of the back holds two ringed lenses on a diagonal, a round lamp and a microphone. The charging port is the small old flat one. It opens from the back.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs of 3.2 and 3.7 mm; ours are cross screws of 2.9 mm.', 'screws.earpiece': 'The real one has eight screws of 1.1 to 2.1 mm.', 'screws.loudspeaker': 'The real one also has a three-point screw of 1.2 mm.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S41'], opening: ['S42', 'S43'], battery: ['S44'], board: ['S37'], cameras: ['S45'], speakers: ['S46', 'S47'], motor: ['S47'], chips: ['S37'] },
  }),
  sheet({
    id: 'phn_mango_pulse15', company: 'mango', model: 'pulse15', spec: pulse15, year: 2023, weightG: 171, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 799, usedWorking: [270, 370], broken: [70, 150] }, chip: 'PIT-16', screen: { inches: 6.1, px: [1179, 2556], hz: 60, kind: 'OLED' }, cameras: { rear: ['48 MP main', '12 MP ultrawide'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 3349, volts: 3.87, fullVolts: 4.46, connection: 'ribbon', heldBy: 'two pull strips' },
    colours: { pink: 'Pink', yellow: 'Yellow', green: 'Green', blue: 'Blue', black: 'Black' },
    look: 'Soft pastel phone with a matte glass back and metal sides in the same colour. A square camera island in the top left corner holds two ringed lenses on a diagonal, a small round lamp and a microphone. Power button on the right; a ring switch with an orange mark, two volume buttons and the SIM tray on the left. It opens from the back: the battery fills the middle, the narrow main board stands on the right, a steel camera housing sits in the corner.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs of 2.9, 3.5 and 3.9 mm; ours are cross screws of 2.9 mm.', 'screws.loudspeaker': 'The real one also has a three-point screw shared with a grounding clip.', 'battery.volts': 'Usual value for this kind of cell.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S17'], opening: ['S18', 'S19'], battery: ['S20'], board: ['S21'], cameras: ['S22'], speakers: ['S21', 'S23'], motor: ['S24'], chips: ['S11'] },
  }),
  sheet({
    id: 'phn_mango_pulse15jumbo', company: 'mango', model: 'pulse15jumbo', spec: pulse15jumbo, year: 2023, weightG: 201, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 899, usedWorking: [310, 420], broken: [85, 170] }, chip: 'PIT-16', screen: { inches: 6.7, px: [1290, 2796], hz: 60, kind: 'OLED' }, cameras: { rear: ['48 MP main', '12 MP ultrawide'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4383, volts: 3.87, fullVolts: 4.46, connection: 'ribbon', heldBy: 'two pull strips' },
    colours: { pink: 'Pink', yellow: 'Yellow', green: 'Green', blue: 'Blue', black: 'Black' },
    look: 'Large soft pastel phone with a matte glass back and metal sides in the same colour. A square camera island in the top left corner holds two ringed lenses on a diagonal, a small round lamp and a microphone. Power button on the right; a ring switch with an orange mark, two volume buttons and the SIM tray on the left. It opens from the back: the battery fills the middle, the narrow main board stands on the right, a steel camera housing sits in the corner. One long loudspeaker box runs along the bottom, with a square vibration motor above it.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs of 2.9, 3.5 and 3.9 mm; ours are cross screws of 2.9 mm.', 'screws.loudspeaker': 'The real one also has a three-point screw shared with a grounding clip.', 'battery.volts': 'Usual value for this kind of cell.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S25'], opening: ['S26', 'S27'], battery: ['S28'], board: ['S21'], cameras: ['S29'], speakers: ['S30', 'S31'], motor: ['S32'], chips: ['S11'] },
  }),
  sheet({
    id: 'phn_mango_pulse16', company: 'mango', model: 'pulse16', spec: pulse16, year: 2024, weightG: 170, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 799, usedWorking: [380, 490], broken: [110, 200] }, chip: 'PIT-18', screen: { inches: 6.1, px: [1179, 2556], hz: 60, kind: 'OLED' }, cameras: { rear: ['48 MP main', '12 MP ultrawide'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 3561, volts: 3.87, fullVolts: 4.5, connection: 'ribbon', heldBy: 'one glue sheet with a silver tab' },
    colours: { ultramarine: 'Ultramarine', teal: 'Teal', pink: 'Pink', white: 'White', black: 'Black' },
    look: 'Strong colours: matte glass back, metal sides in the same colour, and a darker upright pill in the top left corner with two ringed lenses above each other. The round lamp sits beside the pill in the glass. Power button and a flat touch key for the camera on the right; a small action button, two volume buttons and the SIM tray on the left. It opens from the back.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs; ours are cross screws of 2.9 mm.', 'battery.heldBy': 'The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tab.', 'screws.earpiece': 'The real one has a sixth screw.', sim: 'Height of the SIM tray on the side is an estimate.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S48'], opening: ['S49', 'S50'], battery: ['S51'], board: ['S52'], cameras: ['S52'], speakers: ['S53', 'S54'], motor: ['S55'], chips: ['S52'] },
  }),
  sheet({
    id: 'phn_mango_pulse16jumbo', company: 'mango', model: 'pulse16jumbo', spec: pulse16jumbo, year: 2024, weightG: 199, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 899, usedWorking: [440, 560], broken: [130, 230] }, chip: 'PIT-18', screen: { inches: 6.7, px: [1290, 2796], hz: 60, kind: 'OLED' }, cameras: { rear: ['48 MP main', '12 MP ultrawide'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4674, volts: 3.88, fullVolts: 4.5, connection: 'ribbon', heldBy: 'one glue sheet with a silver tab' },
    colours: { ultramarine: 'Ultramarine', teal: 'Teal', pink: 'Pink', white: 'White', black: 'Black' },
    look: 'Large, in strong colours: matte glass back, metal sides in the same colour, and a darker upright pill in the top left corner with two ringed lenses above each other. The round lamp sits beside the pill in the glass. Power button and a flat touch key for the camera on the right; a small action button, two volume buttons and the SIM tray on the left. It opens from the back.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs; ours are cross screws of 2.9 mm.', 'battery.heldBy': 'The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tab.', 'screws.earpiece': 'The real one has seven screws.', sim: 'Height of the SIM tray on the side is an estimate.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S56'], opening: ['S57', 'S58'], battery: ['S60'], board: ['S52'], cameras: ['S59'], speakers: ['S60', 'S61'], motor: ['S60'], chips: ['S52'] },
  }),
  sheet({
    id: 'phn_mango_pulse16slice', company: 'mango', model: 'pulse16slice', spec: pulse16slice, year: 2025, weightG: 167, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 599, usedWorking: [300, 390], broken: [80, 160] }, chip: 'PIT-18', screen: { inches: 6.1, px: [1170, 2532], hz: 60, kind: 'OLED' }, cameras: { rear: ['48 MP main'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4005, volts: 3.88, fullVolts: 4.5, connection: 'ribbon', heldBy: 'one glue sheet with a silver tab' }, colours: { white: 'White', black: 'Black' },
    look: 'The plain, cheaper one: black or white, flat metal sides, matte glass back with a single big ringed lens alone in the top left corner, a tiny microphone hole and a small lamp beside it. A notch at the top of the picture. Power button on the right; a small action button, two volume buttons and the SIM tray on the left. It opens from the back: a long battery, a narrow board on the right, one camera in the corner, no ring of magnets.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs; ours are cross screws of 2.4 mm.', 'battery.heldBy': 'The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tab.', 'screws.rear_camera': 'The real one has a fourth screw for a spacer under the camera cable.', 'screws.loudspeaker': 'The real one also has a three-point screw.', sim: 'Place of the SIM tray and its reader is an estimate.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S62'], opening: ['S63', 'S64'], battery: ['S65'], board: ['S66'], cameras: ['S66'], speakers: ['S67', 'S68'], motor: ['S69'] },
  }),
  sheet({
    id: 'phn_mango_pulse17', company: 'mango', model: 'pulse17', spec: pulse17, year: 2025, weightG: 177, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 799, usedWorking: [520, 640], broken: [160, 280] }, chip: 'PIT-19', screen: { inches: 6.3, px: [1206, 2622], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '48 MP ultrawide'], front: '18 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 3692, volts: 3.88, fullVolts: 4.5, connection: 'ribbon', heldBy: 'one glue sheet with a silver tab' },
    colours: { lavender: 'Lavender', blue: 'Mist blue', sage: 'Sage', white: 'White', black: 'Black' },
    look: 'Soft colours and a picture that nearly fills the front: matte glass back, metal sides in the same colour, and a darker upright pill in the top left corner with two ringed lenses above each other. The round lamp sits beside the pill in the glass. Power button and a flat touch key for the camera on the right; a small action button, two volume buttons and the SIM tray on the left. It opens from the back.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs; ours are cross screws of 2.9 mm.', 'battery.heldBy': 'The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tab.', 'screws.earpiece': 'The real one has a sixth screw.', sim: 'Height of the SIM tray on the side is an estimate.', positions: 'Only the outside, opening, battery and screen guides exist for the real one; the rest is taken over from the year before.', price: 'START VALUE.' },
    sources: { specs: ['S70'], opening: ['S71', 'S72'], battery: ['S73'], board: ['S52'], cameras: ['S52'], speakers: ['S53', 'S54'], motor: ['S55'], chips: ['S52'] },
  }),
  sheet({
    id: 'phn_mango_pulse17slice', company: 'mango', model: 'pulse17slice', spec: pulse17slice, year: 2026, weightG: 169, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 599, usedWorking: [400, 500], broken: [110, 210] }, chip: 'PIT-19', screen: { inches: 6.1, px: [1170, 2532], hz: 60, kind: 'OLED' }, cameras: { rear: ['48 MP main'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 4005, volts: 3.88, fullVolts: 4.5, connection: 'ribbon', heldBy: 'one glue sheet with a silver tab' }, colours: { pink: 'Soft pink', white: 'White', black: 'Black' },
    look: 'The plain, cheaper one: soft pink, white or black, flat metal sides, matte glass back with a single big ringed lens alone in the top left corner, a tiny microphone hole and a small lamp beside it. A notch at the top of the picture. Power button on the right; a small action button, two volume buttons and the SIM tray on the left. It opens from the back: a long battery, a narrow board on the right, one camera in the corner, a ring of magnets in the back glass.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs; ours are cross screws of 2.4 mm.', 'battery.heldBy': 'The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tab.', 'screws.rear_camera': 'The real one has a fourth screw for a spacer under the camera cable.', 'screws.loudspeaker': 'The real one also has a three-point screw.', sim: 'Place of the SIM tray and its reader is an estimate.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S74'], opening: ['S75', 'S76'], battery: ['S77'], board: ['S78'], cameras: ['S78'], speakers: ['S79', 'S80'], motor: ['S81'] },
  }),
  sheet({
    id: 'phn_mango_pulse17peel', company: 'mango', model: 'pulse17peel', spec: pulse17peel, year: 2025, weightG: 165, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 999, usedWorking: [560, 700], broken: [170, 300] }, chip: 'PIT-19', screen: { inches: 6.5, px: [1260, 2736], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main'], front: '18 MP' },
    battery: { kind: 'Li-ion in a flat metal can', cells: 1, mAh: 3149, volts: 3.89, fullVolts: 4.5, connection: 'ribbon', heldBy: 'two glue strips with silver tabs' },
    colours: { black: 'Space black', white: 'Cloud white', gold: 'Pale gold', blue: 'Sky blue' },
    look: 'Startlingly thin: 5.6 mm, with polished metal sides that shine like a mirror. A raised glass bar runs across the whole top of the matte back, with one tall ringed lens at its left end and a small microphone hole and lamp at its right end. No SIM tray at all. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left. It opens from the back: board, camera and the only speaker sit in the top third, behind the glass bar; a wide, bare metal battery fills the rest.',
    unverified: { positions: 'Only the back glass, battery and screen guides exist for the real one: what lies under the battery and at the bottom is an estimate.', 'screws.board': 'Number and length are estimates.', 'screws.rear_camera': 'Lengths are estimates.', 'screws.loudspeaker': 'Lengths are estimates.', 'screws.vibration_motor': 'Lengths are estimates.', 'battery.heldBy': 'The glue of the real one lets go when a small current runs through it for a minute; ours is pulled out by its tabs.', 'battery.volts': 'Worked out from the energy printed on it.', board: 'The real one has small extra boards for near-field radio and for the locator; ours has them on the main board.', price: 'START VALUE.' },
    sources: { specs: ['S82'], opening: ['S83', 'S84'], battery: ['S85'], cameras: ['S85'], speakers: ['S85'], chips: ['S86'] },
  }),
  sheet({
    id: 'phn_mango_pulse18nectar', company: 'mango', model: 'pulse18nectar', spec: pulse18nectar, year: 2026, weightG: 211, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1199, usedWorking: [960, 1120], broken: [300, 520] }, chip: 'PIT-20N', screen: { inches: 6.3, px: [1206, 2622], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '48 MP ultrawide', '48 MP 4x folded tele'], front: '18 MP' },
    battery: { kind: 'Li-ion in a steel tray', cells: 1, mAh: 4288, volts: 3.9, fullVolts: 4.5, connection: 'ribbon', heldBy: 'thirteen screws' },
    colours: { black: 'Black', silver: 'Silver', glacier: 'Glacier blue', burgundy: 'Burgundy' },
    look: 'A short dark cut-out for the front camera in the screen. A body milled from one piece of matte light metal with softly rounded back edges. A raised camera housing with large round corners runs across the full width of the back and is part of the body: three big ringed lenses with a mechanical iris in the main one, in a triangle on the left, a lamp, a tiny microphone and a dark depth sensor on the right. Below it a separate matte glass pane with the brand mark is let into the metal. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left; no SIM tray. The back pane comes off by itself with the charging coil; everything else is reached from the front, under a big steel battery tray.',
    unverified: { 'screws.battery': 'The real ones have a six-lobe head of size 4IP; ours are cross screws.', 'screws.loudspeaker': 'The real one has a sixth screw in the bottom edge.', 'screws.vibration_motor': 'The real one also holds an antenna strip and a ground clip with five small screws.', 'screws.port': 'The real one has about ten small screws; ours has two.', 'screws.board': 'Length not found; ours are 2.6 mm.', insides: 'Only the battery and glass repairs were documented when this was built; the parts under the tray follow the model of the year before.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S127'], opening: ['S128', 'S129'], battery: ['S130'] },
  }),
  sheet({
    id: 'phn_mango_pulse18nectarjumbo', company: 'mango', model: 'pulse18nectarjumbo', spec: pulse18nectarjumbo, year: 2026, weightG: 249, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1299, usedWorking: [1040, 1210], broken: [330, 570] }, chip: 'PIT-20N', screen: { inches: 6.9, px: [1320, 2868], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '48 MP ultrawide', '48 MP 4x folded tele'], front: '18 MP' },
    battery: { kind: 'Li-ion in a steel tray', cells: 1, mAh: 5567, volts: 3.9, fullVolts: 4.5, connection: 'ribbon', heldBy: 'fourteen screws' },
    colours: { black: 'Black', silver: 'Silver', glacier: 'Glacier blue', burgundy: 'Burgundy' },
    look: 'The large one, with a short dark cut-out for the front camera in the screen. A body milled from one piece of matte light metal with softly rounded back edges. A raised camera housing with large round corners runs across the full width of the back and is part of the body: three big ringed lenses with a mechanical iris in the main one, in a triangle on the left, a lamp, a tiny microphone and a dark depth sensor on the right. Below it a separate matte glass pane with the brand mark is let into the metal. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left; no SIM tray. The back pane comes off by itself with the charging coil; everything else is reached from the front, under a big steel battery tray.',
    unverified: { 'screws.battery': 'The real ones have a six-lobe head of size 4IP; ours are cross screws.', 'screws.loudspeaker': 'The real one has a sixth screw in the bottom edge.', 'screws.vibration_motor': 'The real one also holds an antenna strip and a ground clip with five small screws.', 'screws.port': 'The real one has about ten small screws; ours has two.', 'screws.board': 'Length not found; ours are 2.6 mm.', insides: 'Only the battery and glass repairs were documented when this was built; the parts under the tray follow the model of the year before.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S131'], opening: ['S132'], battery: ['S133'] },
  }),
  sheet({
    id: 'phn_mango_pulse17nectar', company: 'mango', model: 'pulse17nectar', spec: pulse17nectar, year: 2025, weightG: 206, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1099, usedWorking: [780, 930], broken: [240, 430] }, chip: 'PIT-19N', screen: { inches: 6.3, px: [1206, 2622], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '48 MP ultrawide', '48 MP 4x folded tele'], front: '18 MP' },
    battery: { kind: 'Li-ion in a steel tray', cells: 1, mAh: 4252, volts: 3.9, fullVolts: 4.5, connection: 'ribbon', heldBy: 'fourteen screws' },
    colours: { silver: 'Silver', orange: 'Bright orange', deepblue: 'Deep blue' },
    look: 'A body milled from one piece of matte light metal with softly rounded back edges. A raised camera housing with large round corners runs across the full width of the back and is part of the body: three big ringed lenses in a triangle on the left, a lamp, a tiny microphone and a dark depth sensor on the right. Below it a separate matte glass pane with the brand mark is let into the metal. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left; no SIM tray. The back pane comes off by itself with the charging coil; everything else is reached from the front, under a big steel battery tray.',
    unverified: { 'screws.battery': 'The real ones have a six-lobe head of size 4IP; ours are cross screws.', 'screws.loudspeaker': 'The real one has a sixth screw in the bottom edge.', 'screws.vibration_motor': 'The real one also holds an antenna strip and a ground clip with five small screws.', 'screws.port': 'The real one has about ten small screws; ours has two.', 'screws.board': 'Length not found; ours are 2.6 mm.', covers: 'The real one has four more small plug covers with one screw each.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S107'], opening: ['S108', 'S110'], battery: ['S109'], board: ['S111'], cameras: ['S112', 'S113'], speakers: ['S114', 'S115'], motor: ['S116'], port: ['S117'], chips: ['S118'] },
  }),
  sheet({
    id: 'phn_mango_pulse17nectarjumbo', company: 'mango', model: 'pulse17nectarjumbo', spec: pulse17nectarjumbo, year: 2025, weightG: 233, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1199, usedWorking: [860, 1030], broken: [270, 480] }, chip: 'PIT-19N', screen: { inches: 6.9, px: [1320, 2868], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '48 MP ultrawide', '48 MP 4x folded tele'], front: '18 MP' },
    battery: { kind: 'Li-ion in a steel tray', cells: 1, mAh: 5088, volts: 3.9, fullVolts: 4.5, connection: 'ribbon', heldBy: 'fifteen screws' },
    colours: { silver: 'Silver', orange: 'Bright orange', deepblue: 'Deep blue' },
    look: 'The large one: a body milled from one piece of matte light metal with softly rounded back edges. A raised camera housing with large round corners runs across the full width of the back and is part of the body: three big ringed lenses in a triangle on the left, a lamp, a tiny microphone and a dark depth sensor on the right. Below it a separate matte glass pane with the brand mark is let into the metal. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left; no SIM tray. The back pane comes off by itself with the charging coil; everything else is reached from the front, under a big steel battery tray.',
    unverified: { 'screws.battery': 'The real ones have a six-lobe head of size 4IP; ours are cross screws.', 'screws.loudspeaker': 'The real one has a sixth screw in the bottom edge.', 'screws.vibration_motor': 'The real one also holds an antenna strip and a ground clip with five small screws.', 'screws.port': 'The real one has about ten small screws; ours has two.', 'screws.board': 'Length not found; ours are 2.6 mm.', covers: 'The real one has four more small plug covers with one screw each.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S119'], battery: ['S120'], board: ['S121'], cameras: ['S122'], speakers: ['S123', 'S124'], motor: ['S125'], port: ['S126'] },
  }),
  sheet({
    id: 'phn_mango_pulse16nectar', company: 'mango', model: 'pulse16nectar', spec: pulse16nectar, year: 2024, weightG: 199, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 999, usedWorking: [480, 610], broken: [140, 260] }, chip: 'PIT-18N', screen: { inches: 6.3, px: [1206, 2622], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '48 MP ultrawide', '12 MP 5x folded tele'], front: '12 MP' },
    battery: { kind: 'Li-ion in a metal can, L-shaped', cells: 1, mAh: 3582, volts: 3.88, fullVolts: 4.5, connection: 'ribbon', heldBy: 'three pull strips' },
    colours: { black: 'Coal black', white: 'Chalk white', natural: 'Raw metal', dune: 'Dune' },
    look: 'Flat screen in very thin black edges, flat matte metal sides, matte glass back in the same quiet colour. A raised square camera island in the top left corner: two big ringed lenses above each other, the third beside them, a lamp above it and a dark depth sensor below it. Power button and a flat touch key for the camera on the right; a small action button and two volume buttons on the left; no SIM tray. It opens from the back: a pale steel block holds all three cameras, a tall board runs down the right side and the battery has a foot under it.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs of 3.4 to 4.5 mm; ours are cross screws of 2.9 mm.', 'screws.earpiece': 'The real one has a sixth screw.', 'screws.vibration_motor': 'The real one also has a steel cover with three screws.', depthSensor: 'In the real one it comes out by itself with two screws; in ours it stays in the frame.', positions: 'Measured from repair photos, about 1 mm accurate.', price: 'START VALUE.' },
    sources: { specs: ['S87'], opening: ['S88', 'S89'], battery: ['S90'], board: ['S91'], cameras: ['S92'], speakers: ['S90', 'S91'], motor: ['S90'] },
  }),
  sheet({
    id: 'phn_mango_pulse16nectarjumbo', company: 'mango', model: 'pulse16nectarjumbo', spec: pulse16nectarjumbo, year: 2024, weightG: 227, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1199, usedWorking: [590, 740], broken: [170, 310] }, chip: 'PIT-18N', screen: { inches: 6.9, px: [1320, 2868], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '48 MP ultrawide', '12 MP 5x folded tele'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch, L-shaped', cells: 1, mAh: 4685, volts: 3.88, fullVolts: 4.5, connection: 'ribbon', heldBy: 'three pull strips' },
    colours: { black: 'Coal black', white: 'Chalk white', natural: 'Raw metal', dune: 'Dune' },
    look: 'The Pulse 16 Pro grown by 6 mm in width and 13 mm in height: the same very thin black edges, flat matte metal sides, quiet matte glass back and square island with three big ringed lenses. The touch key for the camera sits low on the right side. Inside, the battery is a black pouch here instead of a metal can, with a taller foot that reaches up to the same narrow main board.',
    unverified: { 'screws.board': 'The real ones are hexagon standoffs of 3.4 to 4.5 mm; ours are cross screws of 2.9 mm.', 'screws.loudspeaker': 'One of the real ones is a 4.1 mm hexagon standoff; ours is a 2.9 mm cross screw.', 'screws.earpiece': 'The real one has a sixth screw.', positions: 'Same places as in the smaller phone, moved with the edges.', price: 'START VALUE.' },
    sources: { specs: ['S93'], opening: ['S94'], battery: ['S95'], board: ['S96'], cameras: ['S97'], speakers: ['S95', 'S96'], motor: ['S95'] },
  }),
  sheet({
    id: 'phn_mango_pulse12bite', company: 'mango', model: 'pulse12bite', spec: pulse12bite,  year: 2020, weightG: 135, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 699, usedWorking: [95, 155], broken: [25, 65] }, chip: 'PIT-14', screen: { inches: 5.4, px: [1080, 2340], hz: 60, kind: 'OLED' }, cameras: { rear: ['12 MP main', '12 MP ultrawide'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 2227, volts: 3.85, fullVolts: 4.45, connection: 'ribbon', heldBy: 'five pull strips' },
    colours: { black: 'Black', white: 'White', red: 'Red', green: 'Green', blue: 'Blue', purple: 'Purple' },
    look: 'The first small one, easy to hold in one hand. Flat matte metal sides with crisp edges and a glossy glass back in the same colour. A wide black notch at the top of the screen with the ear speaker slit in its middle and the front camera beside it. A raised square island in the top left corner with two ringed lenses one above the other. A silent switch and two volume buttons on the left with the SIM tray low below them, the power button on the right, the old narrow port at the bottom. It opens from the front.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.vibration_motor': 'The real one also has a 3 mm hexagon standoff.', 'battery.fullVolts': 'Usual value for this kind of cell.', price: 'START VALUE.' },
    sources: { specs: ['S192'], opening: ['S193'], battery: ['S194', 'S201'], cover: ['S194'], earSpeaker: ['S195'], frontCamera: ['S196'], speakers: ['S197'], cameras: ['S198'], simReader: ['S200'], motor: ['S199'], positions: ['S200', 'S201'] },
  }),
  sheet({
    id: 'phn_mango_pulse12', company: 'mango', model: 'pulse12', spec: pulse12,  year: 2020, weightG: 164, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 799, usedWorking: [115, 180], broken: [30, 75] }, chip: 'PIT-14', screen: { inches: 6.1, px: [1170, 2532], hz: 60, kind: 'OLED' }, cameras: { rear: ['12 MP main', '12 MP ultrawide'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 2815, volts: 3.83, fullVolts: 4.4, connection: 'ribbon', heldBy: 'four pull strips' },
    colours: { black: 'Black', white: 'White', red: 'Red', green: 'Green', blue: 'Blue', purple: 'Purple' },
    look: 'Flat matte metal sides with crisp edges and a glossy glass back in the same colour. A wide black notch at the top of the screen with the ear speaker slit in its middle and the front camera beside it. A raised square island in the top left corner with two ringed lenses one above the other. A silent switch and two volume buttons on the left with the SIM tray low below them, the power button on the right, the old narrow port at the bottom. It opens from the front.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.sim_reader': 'The real one also has a 2.8 mm hexagon standoff and a small cover over its plug.', 'screws.vibration_motor': 'Two of the real ones are hexagon standoffs.', 'battery.fullVolts': 'Usual value for this kind of cell.', price: 'START VALUE.' },
    sources: { specs: ['S163'], opening: ['S164'], battery: ['S165'], cover: ['S165'], earSpeaker: ['S164', 'S166'], frontCamera: ['S167'], speakers: ['S168'], cameras: ['S169', 'S172'], simReader: ['S170'], motor: ['S171'], positions: ['S172'] },
  }),
  sheet({
    id: 'phn_mango_pulse12nectar', company: 'mango', model: 'pulse12nectar', spec: pulse12nectar,  year: 2020, weightG: 189, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 999, usedWorking: [155, 235], broken: [45, 100] }, chip: 'PIT-14', screen: { inches: 6.1, px: [1170, 2532], hz: 60, kind: 'OLED' }, cameras: { rear: ['12 MP main', '12 MP ultrawide', '12 MP 2x tele'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 2815, volts: 3.83, fullVolts: 4.4, connection: 'ribbon', heldBy: 'four pull strips' },
    colours: { graphite: 'Graphite', silver: 'Silver', gold: 'Gold', oceanblue: 'Ocean blue' },
    look: 'Flat sides of polished steel with crisp edges and a matte glass back in the same colour. A wide black notch at the top of the screen with the ear speaker slit in its middle and the front camera beside it. A raised square island in the top left corner with three ringed lenses, a lamp and a dark depth sensor. A silent switch and two volume buttons on the left with the SIM tray low below them, the power button on the right, the old narrow port at the bottom. It opens from the front.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.sim_reader': 'The real one also has a 2.8 mm hexagon standoff and a small cover over its plug.', 'screws.vibration_motor': 'Two of the real ones are hexagon standoffs.', 'battery.fullVolts': 'Usual value for this kind of cell.', price: 'START VALUE.' },
    sources: { specs: ['S173'], opening: ['S174'], battery: ['S175'], cover: ['S175'], earSpeaker: ['S176'], frontCamera: ['S177'], speakers: ['S178'], cameras: ['S179'], simReader: ['S180'], motor: ['S181'], positions: ['S172'] },
  }),
  sheet({
    id: 'phn_mango_pulse12nectarjumbo', company: 'mango', model: 'pulse12nectarjumbo', spec: pulse12nectarjumbo,  year: 2020, weightG: 228, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 1099, usedWorking: [200, 300], broken: [60, 125] }, chip: 'PIT-14', screen: { inches: 6.7, px: [1284, 2778], hz: 60, kind: 'OLED' }, cameras: { rear: ['12 MP main', '12 MP ultrawide', '12 MP 2.5x tele'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch, L-shaped', cells: 1, mAh: 3687, volts: 3.83, fullVolts: 4.45, connection: 'ribbon', heldBy: 'four pull strips' },
    colours: { graphite: 'Graphite', silver: 'Silver', gold: 'Gold', oceanblue: 'Ocean blue' },
    look: 'The large and heavy one. Flat sides of polished steel with crisp edges and a matte glass back in the same colour. A wide black notch at the top of the screen with the ear speaker slit in its middle and the front camera beside it. A raised square island in the top left corner with three ringed lenses, a lamp and a dark depth sensor. A silent switch and two volume buttons on the left with the SIM tray low below them, the power button on the right, the old narrow port at the bottom. It opens from the front.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.sim_reader': 'The long one of the real pair is a hexagon standoff.', 'screws.vibration_motor': 'Two of the real ones are hexagon standoffs, and it sits under a small plastic cover.', price: 'START VALUE.' },
    sources: { specs: ['S182'], opening: ['S183'], battery: ['S184', 'S191'], cover: ['S184'], earSpeaker: ['S185'], frontCamera: ['S186'], speakers: ['S187'], cameras: ['S188'], simReader: ['S189'], motor: ['S190'], positions: ['S191'], board: ['S191'] },
  }),
  sheet({
    id: 'phn_mango_pulse13bite', company: 'mango', model: 'pulse13bite', spec: pulse13bite,  year: 2021, weightG: 141, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 699, usedWorking: [130, 200], broken: [35, 85] }, chip: 'PIT-15', screen: { inches: 5.4, px: [1080, 2340], hz: 60, kind: 'OLED' }, cameras: { rear: ['12 MP main', '12 MP ultrawide'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 2438, volts: 3.84, fullVolts: 4.45, connection: 'ribbon', heldBy: 'three pull strips' },
    colours: { midnight: 'Midnight', starlight: 'Starlight', blue: 'Blue', pink: 'Pink', red: 'Red', green: 'Green' },
    look: 'The small one: hardly bigger than a playing card case. Flat matte metal sides with crisp edges and a glossy glass back in the same colour. A black notch at the top of the screen holds the front camera. A raised square island in the top left corner with two ringed lenses set on a diagonal. A silent switch, two volume buttons and the SIM tray on the left, the power button on the right, the old narrow port at the bottom. It opens from the front.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.earpiece': 'No source gave their length.', 'screws.camera_cover': 'Lengths taken from the full-size model of the same year.', 'screws.vibration_motor': 'The real one also has a 3 mm hexagon standoff.', 'battery.fullVolts': 'Usual value for this kind of cell.', price: 'START VALUE.' },
    sources: { specs: ['S150'], opening: ['S152'], battery: ['S151'], cover: ['S151', 'S153'], motor: ['S153'], speakers: ['S154'], sensors: ['S155'], cameras: ['S156'], simReader: ['S151'], positions: ['S151'] },
  }),
  sheet({
    id: 'phn_mango_pulse13', company: 'mango', model: 'pulse13', spec: pulse13,  year: 2021, weightG: 174, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 799, usedWorking: [160, 240], broken: [45, 100] }, chip: 'PIT-15', screen: { inches: 6.1, px: [1170, 2532], hz: 60, kind: 'OLED' }, cameras: { rear: ['12 MP main', '12 MP ultrawide'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch', cells: 1, mAh: 3240, volts: 3.84, fullVolts: 4.45, connection: 'ribbon', heldBy: 'three pull strips' },
    colours: { midnight: 'Midnight', starlight: 'Starlight', blue: 'Blue', pink: 'Pink', red: 'Red', green: 'Green' },
    look: 'Flat matte metal sides with crisp edges and a glossy glass back in the same colour. A black notch at the top of the screen holds the front camera. A raised square island in the top left corner with two ringed lenses set on a diagonal. A silent switch, two volume buttons and the SIM tray on the left, the power button on the right, the old narrow port at the bottom. It opens from the front.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.earpiece': 'No source gave their length.', 'screws.vibration_motor': 'The real one has a small bracket over two of these screws.', 'battery.fullVolts': 'Usual value for this kind of cell.', price: 'START VALUE.' },
    sources: { specs: ['S158'], opening: ['S159'], battery: ['S160'], cover: ['S156', 'S160'], motor: ['S161'], speakers: ['S162'], cameras: ['S156'], simReader: ['S157'] },
  }),
  sheet({
    id: 'phn_mango_pulse13nectar', company: 'mango', model: 'pulse13nectar', spec: pulse13nectar, year: 2021, weightG: 204, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 999, usedWorking: [210, 310], broken: [60, 130] }, chip: 'PIT-15', screen: { inches: 6.1, px: [1170, 2532], hz: 120, kind: 'OLED' }, cameras: { rear: ['12 MP main', '12 MP ultrawide', '12 MP 3x tele'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch, L-shaped', cells: 1, mAh: 3095, volts: 3.84, fullVolts: 4.45, connection: 'ribbon', heldBy: 'three pull strips' },
    colours: { graphite: 'Graphite', gold: 'Gold', silver: 'Silver', lakeblue: 'Lake blue', pinegreen: 'Pine green' },
    look: 'Sides of polished steel with crisp flat edges and a matte glass back in the same colour. A black notch at the top of the screen holds the front camera. A raised square island with three big ringed lenses in the top left corner. A silent switch, two volume buttons and the SIM tray on the left, the power button on the right, the old narrow port at the bottom. It opens from the front.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.earpiece': 'No source gave their length.', 'screws.vibration_motor': 'The real one also has a 2.8 mm hexagon standoff.', 'battery.fullVolts': 'Usual value for this kind of cell.', price: 'START VALUE.' },
    sources: { specs: ['S134'], opening: ['S135'], battery: ['S136'], cover: ['S135', 'S136'], cameras: ['S137', 'S138'], speakers: ['S139'], motor: ['S140'], board: ['S141', 'S142'], positions: ['S142'] },
  }),
  sheet({
    id: 'phn_mango_pulse13nectarjumbo', company: 'mango', model: 'pulse13nectarjumbo', spec: pulse13nectarjumbo, year: 2021, weightG: 240, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 1099, usedWorking: [260, 380], broken: [75, 160] }, chip: 'PIT-15', screen: { inches: 6.7, px: [1284, 2778], hz: 120, kind: 'OLED' }, cameras: { rear: ['12 MP main', '12 MP ultrawide', '12 MP 3x tele'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch, L-shaped', cells: 1, mAh: 4352, volts: 3.85, fullVolts: 4.45, connection: 'ribbon', heldBy: 'three pull strips' },
    colours: { graphite: 'Graphite', gold: 'Gold', silver: 'Silver', lakeblue: 'Lake blue', pinegreen: 'Pine green' },
    look: 'The large and heavy one. Sides of polished steel with crisp flat edges and a matte glass back in the same colour. A black notch at the top of the screen holds the front camera. A raised square island with three big ringed lenses in the top left corner. A silent switch, two volume buttons and the SIM tray on the left, the power button on the right, the old narrow port at the bottom. It opens from the front.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.earpiece': 'No source gave their length.', 'screws.vibration_motor': 'The real one also has a 2.9 mm hexagon standoff.', 'battery.fullVolts': 'Usual value for this kind of cell.', price: 'START VALUE.' },
    sources: { specs: ['S143'], opening: ['S144'], battery: ['S145'], cover: ['S145'], cameras: ['S146', 'S147'], speakers: ['S148'], motor: ['S149'] },
  }),
  sheet({
    id: 'phn_mango_pulse14nectar', company: 'mango', model: 'pulse14nectar', spec: pulse14nectar, year: 2022, weightG: 206, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 999, usedWorking: [270, 380], broken: [80, 160] }, chip: 'PIT-16', screen: { inches: 6.1, px: [1179, 2556], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '12 MP ultrawide', '12 MP 3x tele'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch, L-shaped', cells: 1, mAh: 3200, volts: 3.87, fullVolts: 4.46, connection: 'ribbon', heldBy: 'three pull strips' },
    colours: { black: 'Night black', silver: 'Silver', gold: 'Gold', plum: 'Plum' },
    look: 'Sides of polished steel that mirror the room, with crisp flat edges, and a matte glass back in the same colour. A pill-shaped cut in a screen with even black edges. A raised square island with three big ringed lenses in the top left corner. A silent switch, two volume buttons and the SIM tray on the left, the power button on the right, the old narrow port at the bottom. It opens from the front.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.cover': 'The real one has eight (1.3 to 1.9 mm); ours has six.', 'screws.vibration_motor': 'The real one also has a 2.9 mm hexagon standoff.', 'battery.fullVolts': 'Usual value for this kind of cell.', cameras: 'Which lens sits top left and which beside is from memory, not from a source.', positions: 'Inside places are those of the next year\'s phone, checked by eye against repair photos.', price: 'START VALUE.' },
    sources: { specs: ['S98'], opening: ['S99', 'S100'], battery: ['S99'], cover: ['S99'], cameras: ['S101'], speakers: ['S99', 'S102'], motor: ['S99'] },
  }),
  sheet({
    id: 'phn_mango_pulse14nectarjumbo', company: 'mango', model: 'pulse14nectarjumbo', spec: pulse14nectarjumbo, year: 2022, weightG: 240, chargePort: names.companies.mango.oldPlug, waterproof: 'IP68',
    price: { new: 1099, usedWorking: [340, 460], broken: [100, 200] }, chip: 'PIT-16', screen: { inches: 6.7, px: [1290, 2796], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '12 MP ultrawide', '12 MP 3x tele'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch, L-shaped', cells: 1, mAh: 4323, volts: 3.86, fullVolts: 4.46, connection: 'ribbon', heldBy: 'three pull strips' },
    colours: { black: 'Night black', silver: 'Silver', gold: 'Gold', plum: 'Plum' },
    look: 'The Pulse 14 Pro grown by 6 mm in width and 13 mm in height, and clearly heavy in the hand at 240 g because of its polished steel sides. Same three lenses, silent switch, old port and pill-shaped cut in the screen. Inside, a much larger battery fills the extra room next to the same narrow main board.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.cover': 'The real one has eight (1.3 to 1.9 mm); ours has six.', 'screws.vibration_motor': 'The real one also has a 2.9 mm hexagon standoff.', 'battery.fullVolts': 'Taken from the smaller phone.', price: 'START VALUE.' },
    sources: { specs: ['S103'], battery: ['S104'], cover: ['S104'], speakers: ['S104', 'S105'], cameras: ['S106'], motor: ['S104'] },
  }),
  sheet({
    id: 'phn_mango_pulse15nectar', company: 'mango', model: 'pulse15nectar', spec: pulse15nectar, year: 2023, weightG: 184, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 999, usedWorking: [330, 450], broken: [90, 190] }, chip: 'PIT-17', screen: { inches: 6.4, px: [1206, 2622], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '12 MP ultrawide', '12 MP 3x tele'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch, L-shaped', cells: 1, mAh: 3274, volts: 3.88, fullVolts: 4.48, connection: 'ribbon', heldBy: 'three pull strips' },
    colours: { blue: 'Blue', black: 'Black', white: 'White', sand: 'Sand' },
    look: 'Flat screen and flat matte metal sides with round corners. Matte glass back in one soft colour with a shiny mango mark in the middle. A raised square camera island in the top left corner with three big ringed lenses in a triangle, a round lamp above the third one and a dark depth sensor below it. Power button on the right; a short action button, two volume buttons and the SIM tray on the left.',
    unverified: { sizeMm: 'Own body, between two real sizes of the same family.', 'screws.board': 'No source showed the board screws.', weightG: 'Scaled from the real phone to our size.', 'battery.volts': 'Usual value for this kind of cell.', cameras: 'Which lens sits top left and which beside is from memory, not from a source.', price: 'START VALUE.' },
    sources: { specs: ['S1'], opening: ['S3', 'S4'], battery: ['S1', 'S4'], cameras: ['S1', 'S7', 'S8'], speakers: ['S5', 'S9'], motor: ['S6'], chips: ['S11'], back: ['S10'] },
  }),
  sheet({
    id: 'phn_mango_pulse15nectarjumbo', company: 'mango', model: 'pulse15nectarjumbo', spec: pulse15nectarjumbo, year: 2023, weightG: 221, chargePort: 'USB-C', waterproof: 'IP68',
    price: { new: 1199, usedWorking: [430, 560], broken: [120, 240] }, chip: 'PIT-17', screen: { inches: 6.9, px: [1290, 2796], hz: 120, kind: 'OLED' }, cameras: { rear: ['48 MP main', '12 MP ultrawide', '12 MP 5x folded tele'], front: '12 MP' },
    battery: { kind: 'Li-ion pouch, L-shaped', cells: 1, mAh: 4440, volts: 3.88, fullVolts: 4.48, connection: 'ribbon', heldBy: 'three pull strips' },
    colours: { blue: 'Blue', black: 'Black', white: 'White', sand: 'Sand' },
    look: 'The Pulse 15 Pro grown by 5 mm in width and 13 mm in height, with the same flat matte metal sides and matte glass back. The same square camera island sits in the top left corner, but a folded long-reach camera sits behind the upper lens. Inside, a much larger battery fills the extra room next to the same narrow main board.',
    unverified: { 'screws.board': 'No source gave their length.', 'screws.vibration_motor': 'The real one has one cross screw (2.9 mm) and one hexagon standoff (3.8 mm); ours has two cross screws.', 'battery.volts': 'Taken from the smaller phone.', price: 'START VALUE.' },
    sources: { specs: ['S12'], battery: ['S12', 'S13'], cover: ['S14'], speakers: ['S14', 'S15'], cameras: ['S16'], motor: ['S13'], chips: ['S11'] },
  }),
];
