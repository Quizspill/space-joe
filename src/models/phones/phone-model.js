// Any phone from its spec, and the object the repair table works with (same shape as the speakers in src/world/speaker-models.js).
import { buildShell } from './shell.js';
import { buildInsides, glassCracks } from './insides.js';

const FAULT_IDS = ['cracked_screen', 'cracked_back', 'cracked_lens', 'dead_display', 'bad_display', 'swollen_battery', 'punctured', 'dead_battery', 'bad_port', 'bent_pins', 'port_dirt', 'worn_buttons', 'blown_speaker', 'torn_wire',
  'corrosion', 'bad_ram', 'bad_storage', 'burnt_power_chip', 'burnt_charge_chip', 'shorted_capacitor', 'damaged_traces', 'dead_board'];
export const phoneFaults = () => [...FAULT_IDS];
const COLOUR_KEY = { phone_frame: 'metal', phone_frame_shiny: 'metal', phone_button: 'metal', phone_tray: 'metal', phone_band: 'band', phone_bump_glass: 'bump', phone_weave: 'bump', phone_plate: 'metal', phone_resin: 'metal', phone_back_top: 'top', phone_face: 'face' };

// mid = the same pieces with the same names, but without detail smaller than a screen dot at arm's length; far = the closed phone only.
export function buildPhoneModel(P, { faults = [], colour = Object.keys(P.colours)[0], variant = P.variants[0].id, on = false, far = false, mid = false } = {}) {
  const f = new Set(faults), tint = P.colours[colour];
  for (const id of f) if (!FAULT_IDS.includes(id)) throw new Error(`no phone fault ${id}`);
  if (!tint) throw new Error(`${P.id} has no colour ${colour}`);
  if (!P.variants.some((v) => v.id === variant)) throw new Error(`${P.id} has no variant ${variant}`);
  let parts = buildShell(P, { q: far ? 0.12 : mid ? 0.4 : 1, on: on && !f.has('dead_display'), faults: f });
  if (far) parts = parts.filter((p) => !p.home.hole && !/element|barrel|seal|gasket/.test(p.name));
  else parts.push(...buildInsides(P, { faults: f, variant, mid }));
  if (f.has('bad_display')) parts = parts.map((p) => (p.name === 'display_panel' ? { ...p, material: `${P.screenMaterial}_bad` } : p));
  parts.push(...glassCracks(P, f));
  for (const p of parts) { const key = COLOUR_KEY[p.material] ?? (p.material === P.back.material ? 'back' : null); if (key) p.tint = tint[key]; if (p.home.slot === 'back_glass' && tint.swap?.[p.material]) [p.material, p.tint] = tint.swap[p.material]; } // swap: a colour whose back or rings are made of something else
  if (f.has('swollen_battery') && !far) for (const p of parts) if (p.home.slot === (P.opens === 'back' ? 'back_glass' : 'screen') || (P.front.lcd && /^(lcd|home_button)$/.test(p.home.slot)) || (P.opens === 'back' && p.home.slot === 'coil')) lift(p, P.size.w, P.opens === 'back' ? -1.4 : 1.4); // the cell pushes the lid up on its open side
  return { name: P.id, parts };
}
function lift(part, W, high) {
  const v = part.positions, c = part.position[0] * 1000;
  if (part.rotation.some(Boolean)) { part.position = [part.position[0], part.position[1], part.position[2] + high / 1000 * Math.max(0, c / W + 0.5)]; return; }
  for (let i = 0; i < v.length; i += 3) v[i + 2] += high / 1000 * Math.max(0, (v[i] * 1000 + c) / W + 0.5);
}
