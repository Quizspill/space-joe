// How any phone is held together, worked out from its spec: the same table the speakers have in src/repair/mechanics.js, and the model object of src/world/speaker-models.js.
import { buildPhoneModel, phoneFaults } from './phone-model.js';
import { backIn } from './shell.js';
import { allSockets } from './board-data.js';

const CHIPS = ['ram', 'storage', 'power_chip', 'charge_chip'];
const has = (P, slot) => ({
  back_glass: !P.back.solid, lcd: !!P.front.lcd, home_button: !!P.front.home, jack: P.sides.jack?.slot === 'jack', dock: !!P.inside.dock, vibration_motor: !!P.inside.motor, lamp: !!P.inside.lamp,
  battery_strip: !!P.inside.battery.strips?.length, coil: !!P.inside.coil, sim_tray: !!P.sides.sim, sim_reader: !!P.sides.sim, stylus: !!P.sides.pen, stylus_coil: !!P.inside.penCoil, radio_board: !!(P.board.stack || P.inside.side),
  ...Object.fromEntries(['wave_left', 'wave_right', 'wave_top'].map((s) => [s, !!P.inside.waves?.some((w) => w.slot === s)])),
  port_board: !!(P.inside.portFlex.own || P.inside.portFlex.split), port_cable: !!P.inside.leads?.some((c) => c.slot === 'port_cable'), antenna_cable: !!P.inside.leads?.some((c) => c.slot === 'antenna_cable'), screen_cable: !!P.inside.leads?.some((c) => c.slot === 'screen_cable'), board_shield: Object.values(P.board.faces).some((f) => f.cans?.some((c) => c.slot === 'board_shield')),
  buttons_left: P.inside.buttonStrips.some((s) => s.slot === 'buttons_left'), buttons_right: P.inside.buttonStrips.some((s) => s.slot === 'buttons_right'),
}[slot] ?? (P.inside.covers.some((c) => c.slot === slot) || P.inside.speakers.some((s) => s.slot === slot) || !/cover|earpiece|loudspeaker/.test(slot)));
export const SLOTS = ['case', 'screen', 'screen_seal', 'home_button', 'lcd', 'jack', 'dock', 'back_glass', 'board_cover', 'middle_cover', 'lower_cover', 'screen_cover', 'sensor_cover', 'coil_cover', 'camera_cover', 'side_cover', 'battery_strip', 'battery', 'rear_camera', 'lamp', 'front_camera', 'earpiece', 'loudspeaker', 'loudspeaker_2', 'loudspeaker_3', 'loudspeaker_4', 'vibration_motor', 'port', 'port_board', 'port_cable', 'antenna_cable', 'screen_cable', 'wave_left', 'wave_right', 'wave_top', 'coil', 'buttons_left', 'buttons_right', 'sim_tray', 'stylus', 'stylus_coil', 'sim_reader', 'board', 'radio_board', 'board_shield', ...CHIPS];
const socketHost = (P) => (P.inside.portFlex.own || P.inside.portFlex.split ? 'port_board' : 'port'); // own: the port hangs on its own cable, the plugs are on a small board beside it; split: two small boards side by side, the port on the one in portFlex.piece
export const slotsOf = (P) => SLOTS.filter((s) => has(P, s));
export const backFirst = (P) => P.opens === 'back' || !!P.back.pane; // the back glass comes off before the screen, and the coil with it
const chipSide = (P, slot) => Object.entries(P.board.faces).find(([, f]) => f.chips.some((c) => c.slot === slot))[0], lowSide = (side) => side === 'radio' || side === 'under'; // on the lower of two stacked boards

/** opens: which side comes off first ('front' = the screen, 'back' = the back glass). bond kind 'solder' is new: it needs hot air. */
export function repairTable(P) {
  const lid = P.opens === 'back' ? 'back_glass' : 'screen', covers = P.inside.covers.map((c) => c.slot), on = slotsOf(P), tray = !!P.inside.battery.tray, plugs = [lid, ...P.inside.covers.filter((c) => (tray ? !c.under && !c.side : c.slot === 'board_cover')).map((c) => c.slot)], inside = tray ? [...plugs, 'battery'] : plugs, open = tray ? [lid, 'battery'] : [lid]; // tray: the battery's steel tray lies over nearly everything
  const coverLid = (slot) => { const c = P.inside.covers.find((q) => q.slot === slot); return c.under ?? (c.side === 'screen' ? 'screen' : lid); }; // some covers sit on the screen side
  const parts = {
    screen: { bond: ['glue', 8] }, screen_seal: { under: ['screen'], bond: ['tape', 4] }, back_glass: { bond: ['glue', 8] },
    ...Object.fromEntries(P.inside.covers.map((c) => [c.slot, { under: [coverLid(c.slot)] }])),
    battery_strip: { under: [lid], bond: ['tape', 1] }, battery: tray ? { under: plugs } : { under: on.includes('battery_strip') ? [lid, 'battery_strip'] : [lid], bond: ['tape', on.includes('battery_strip') ? 1 : 4] },
    rear_camera: { under: covers.includes('camera_cover') ? [...inside, 'camera_cover'] : inside }, front_camera: { under: inside }, earpiece: P.inside.speakers.some((s) => s.on === 'screen') ? { on: 'screen', under: ['screen'] } : { under: open }, loudspeaker: { under: open }, vibration_motor: { under: open }, port: { under: [...open, P.inside.portUnder ?? 'loudspeaker'] }, port_board: { under: open }, coil: backFirst(P) ? { on: 'back_glass', under: ['back_glass'], bond: ['tape', 2] } : { under: [lid, 'battery'], bond: ['tape', 2] },
    buttons_left: { under: open, bond: ['tape', 1] }, buttons_right: { under: open, bond: ['tape', 1] }, sim_tray: { bond: ['fit', 1] }, stylus: { bond: ['fit', 1] }, stylus_coil: { under: open, bond: ['tape', 1] }, board: { under: inside },
    sim_reader: P.inside.simReader?.own ? { under: open } : { on: 'board', under: ['board'], bond: ['solder', 4] }, radio_board: { on: 'board', under: ['board'], bond: ['solder', 8] },
    board_shield: { on: P.board.faces.under?.cans?.some((c) => c.slot === 'board_shield') ? 'radio_board' : 'board', under: ['board'], bond: ['solder', 4] },
    ...Object.fromEntries(CHIPS.map((c) => [c, { on: lowSide(chipSide(P, c)) ? 'radio_board' : 'board', under: ['front', 'under'].includes(chipSide(P, c)) ? ['board'] : ['board', ...(P.board.stack ? ['radio_board'] : [])], bond: ['solder', 1] }])),
  };
  Object.assign(parts, P.inside.order?.parts); // a phone with another order of layers says so itself
  const screws = { ...(P.sides.screws.length && { bottom: { part: lid, under: [] } }) };
  for (const s of P.inside.screws) screws[s.id] ??= { part: s.part, under: P.kind === 'tablet' ? parts[s.part].under : s.part.endsWith('cover') ? [coverLid(s.part)] : s.part === 'board' ? inside : parts[s.part].under, ...(/^(board|port|cover)$/.test(s.id) && { live: true }), ...(s.part === 'rear_camera' && { near: 'rear_camera' }) };
  const joints = {}, over = (joint) => { // the covers that lie on this plug
    const s = P.board.sockets.find((q) => q.joint === joint), holds = (o) => o.reduce((is, [x, y], i) => { const [u, v] = o.at(i - 1); return (y > s.y) !== (v > s.y) && s.x < (u - x) * (s.y - y) / (v - y) + x ? !is : is; }, false);
    return P.inside.covers.filter((q) => !q.side && !q.under && holds(q.outline)).map((q) => q.slot);
  };
  for (const c of P.inside.cables) {
    const from = c.from ?? ({ light_sensor: 'screen', camera_main: 'rear_camera', camera_wide: 'rear_camera', camera_tele: 'rear_camera' }[c.joint] ?? c.joint), to = P.inside.side?.sockets.some((s) => s.joint === c.joint) ? 'radio_board' : P.inside.portFlex.piece?.sockets.some((s) => s.joint === c.joint) ? 'port' : P.inside.portFlex.sockets.some((s) => s.joint === c.joint) ? socketHost(P) : 'board';
    joints[c.joint] = { from, to, kind: 'ribbon', under: from === 'screen' || (from === 'coil' && backFirst(P)) ? P.inside.covers.filter((q) => q.slot === 'coil_cover').map((q) => q.slot) : to !== 'board' ? open : tray ? (from === 'battery' ? plugs : inside) : [lid, ...over(c.joint)], slack: from === 'screen' || from === 'lcd' || (from === 'coil' && backFirst(P)) ? 60 : 12 };
  }
  for (const [id, under] of Object.entries(P.inside.order?.joints ?? {})) joints[id].under = under;
  return { parts: Object.fromEntries(on.filter((s) => s !== 'case').map((s) => [s, parts[s]])), screws, joints, port: 'port', buttons: { host: P.inside.buttonStrips[0]?.slot ?? 'board', under: [lid] }, seal: ['screen_seal'],
    revisions: Object.fromEntries(P.variants.slice(1).map((v) => [v.id, { differs: ['storage', 'ram', 'board'].filter((k) => k === 'board' || v[k]?.print !== P.variants[0][k].print) }])) };
}

const UP = [0, 0, 1], BACK = [0, 0, -1];
/** What the repair table needs to show and move the phone. A model part already knows its slot, screw hole or cable (`home`). */
export const MID_BEYOND = 0.3; // START VALUE: from here on the solder crumbs of a board are smaller than a dot on a 960 dot high screen
export function phoneWorldModel(P) { // at() turns a point of the insides into the front view, as insides.js does with a phone that opens from the back
  const { w: W, h: H } = P.size, back = P.opens === 'back', lidOut = back ? BACK : UP, at = ([x, y, z]) => (back ? [-x, y, -z] : [x, y, z]), count = {}, holes = {}, joints = {}, wires = {};
  const seam = (z, W = P.size.w, H = P.size.h, y0 = 0) => [[0.3, 0.5], [-0.3, 0.5], [-0.5, 0.25], [-0.5, -0.25], [-0.3, -0.5], [0.3, -0.5], [0.5, -0.25], [0.5, 0.25]].map(([x, y]) => [x * W, y * H + y0, z]), pane = P.back.pane;
  P.sides.screws.forEach((x, i, l) => { holes[l.length > 1 ? `bottom_${i + 1}` : 'bottom'] = { at: [x, -H / 2, 0], out: [0, -1, 0], mm: P.sides.screwMm }; });
  for (const s of P.inside.screws) { const n = count[s.id] = (count[s.id] ?? 0) + 1, many = P.inside.screws.filter((q) => q.id === s.id).length > 1; holes[many ? `${s.id}_${n}` : s.id] = { at: at([s.x, s.y, s.z]), out: s.back ? at(BACK) : lidOut, mm: s.mm }; }
  const socketOf = (joint) => { const s = allSockets(P).find((q) => q.joint === joint), low = s.side === 'under' || s.side === 'inner', z = s.z ?? (low ? (P.board.stack ?? P.board).z[1] : P.board.z[0]); return { at: at([s.x, s.y, z + (low ? -0.9 : 0.9)]), out: low ? at(BACK) : lidOut }; };
  const table = repairTable(P);
  for (const c of P.inside.cables) { joints[c.joint] = { ...socketOf(c.joint), free: 1.2 }; wires[c.joint] = { ends: [table.joints[c.joint].from, 'plug'], line: [...c.pts.map(at), socketOf(c.joint).at] }; }
  const sock = (joint) => allSockets(P).find((q) => q.joint === joint && q.side !== 'under'), b = sock('battery'), pin = (s, k) => { const u = k * (s.n / 2 - 1) / 2 * (s.pitch ?? 0.35); return at(s.a === 90 ? [s.x, s.y + u, (s.z ?? P.board.z[0]) + 0.7] : [s.x + u, s.y, (s.z ?? P.board.z[0]) + 0.7]); };
  const chip = (slot) => { for (const [side, f] of Object.entries(P.board.faces)) for (const c of f.chips) if (c.slot === slot) return at([c.x, c.y, (side === 'radio' ? P.board.stack.z[0] : side === 'under' ? P.board.stack.z[1] : side === 'front' ? P.board.z[0] : P.board.z[1]) + (side === 'inner' || side === 'under' ? -1 : 1) * ((c.lift ?? 0) + c.t)]); };
  const strips = P.inside.battery.strips ?? [], port = sock('port') ?? sock('port_low') ?? b;
  return {
    faults: phoneFaults(), far: ({ colour }) => buildPhoneModel(P, { colour, far: true }).parts,
    build: ({ faults, colour, revision, on, mid }) => buildPhoneModel(P, { faults, colour, variant: revision ?? P.variants[0].id, on, mid }).parts, // mid: for a camera more than MID_BEYOND metres away
    belongs: (part) => part.home, up: P.opens === 'back' ? BACK : UP,
    out: { ...Object.fromEntries(slotsOf(P).map((s) => [s, lidOut])), back_glass: BACK, screen: UP, screen_seal: UP, ...Object.fromEntries(P.inside.covers.filter((c) => c.side === 'screen').map((c) => [c.slot, UP])), ...Object.fromEntries(P.inside.covers.filter((c) => c.under === 'back_glass').map((c) => [c.slot, BACK])), ...(P.front.home && { home_button: BACK }), ...(P.sides.sim && { sim_tray: { left: [-1, 0, 0], right: [1, 0, 0], bottom: [0, -1, 0], top: [0, 1, 0] }[P.sides.sim.side] }), ...(P.sides.pen && { stylus: [0, -1, 0] }), ...(pane && P.inside.coil && { coil: BACK }), ...(P.inside.speakers.some((s) => s.on === 'screen') && { earpiece: BACK }), ...(P.board.stack && { radio_board: at(BACK) }), ...Object.fromEntries(CHIPS.filter((c) => ['inner', 'under'].includes(chipSide(P, c))).map((c) => [c, at(BACK)])) },
    points: { screen: seam(P.glassIn), back_glass: pane ? seam(-backIn(P), pane.w, pane.h, pane.y) : seam(-P.glassIn), ...Object.fromEntries(strips.map((s, i) => [`battery_strip${strips.length > 1 ? `_${i + 1}` : ''}`, [at([s[4], s[5], P.inside.battery.z[1]])]])) },
    joints, wires, holes, port: { at: [0, -H / 2, P.sides.port.z ?? 0], out: [0, -1, 0] },
    buttons: Object.fromEntries(P.sides.buttons.map((q) => [q.name.replace('button_', '').replace('_', ' '), q.side === 'top' ? { at: [q.x, H / 2 + 0.4, q.z ?? 0], out: [0, 1, 0] } : { at: [(q.side === 'right' ? 1 : -1) * (W / 2 + 0.4), q.y, q.z ?? 0], out: [q.side === 'right' ? 1 : -1, 0, 0] }])),
    testOn: { 'battery+': 'battery', 'battery-': 'battery' }, contacts: [pin(b, 1), pin(b, -1)],
    test: { 'battery+': pin(b, 1), 'battery-': pin(b, -1), 'board.battery+': pin(b, 1), 'board.battery-': pin(b, -1), 'port+': pin(port, 1), 'port-': pin(port, -1), ...Object.fromEntries(CHIPS.map((c) => [`chip:${c}`, chip(c)])), 'short:cap': at([P.board.short.x, P.board.short.y, P.board.z[0] + 0.4]), trace: at([P.board.scrape[0], P.board.scrape[1], P.board.z[0]]) },
    chips: Object.fromEntries(CHIPS.map((c) => [c, chip(c)])),
  };
}
