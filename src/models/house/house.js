// Joe's house, inside: hallway, living room, kitchen, bedroom, bathroom. Format: src/CONTRACT.md, metres out, millimetres in here.
// Same space as the garage. All positions: house.parts.js. Every part carries its `room`, door leaves are 'doors' (seen from both sides).
import { place, plate, solid, box } from '../props/kit.js';
import { casedOpening, ceilingLamp, doorSet, lightSwitch, onWall, outlet, picture, roomShell, windowSet } from '../props/building.js';
import { books, chair, curtain, curtainRod } from '../props/furniture.js';
import { wallClock } from '../props/storage.js';
import * as bath from './bathroom.js';
import * as bed from './bedroom.js';
import * as cook from './kitchen.js';
import * as live from './living.js';
import { LIGHTS, PLACES, POINTS, ROOMS } from './house.parts.js';

const WALL = 120, OUT = 160, DOOR = 2032;
const R = Object.fromEntries(Object.entries(ROOMS).map(([k, r]) => [k, { x: r.x.map((v) => v * 1000), z: r.z.map((v) => v * 1000), y: r.y * 1000, h: r.height * 1000 }]));
const WINDOWS = { living_window_1: ['living', 'z1', 5900, 950, 1350, 750], living_window_2: ['living', 'z1', 7100, 950, 1350, 750], kitchen_window: ['kitchen', 'z1', 9920, 1000, 900, 1120], bedroom_window: ['bedroom', 'z0', 5400, 950, 1250, 800], bathroom_window: ['bathroom', 'z0', 8220, 600, 700, 1250] };
const doorway = (side, a, w) => ({ side, a: [a - w / 2 - 19, a + w / 2 + 19], y: [0, DOOR + 19] });
const windowsOf = (room) => Object.values(WINDOWS).filter((w) => w[0] === room).map(([, side, a, w, h, y]) => ({ side, a: [a - w / 2, a + w / 2], y: [y, y + h] }));

export function buildHouse() {
  const parts = [];
  const put = (room, group, where, prefix = '') => parts.push(...place(group, { ...where, prefix, room }));
  const wall = (room, group, side, a, y, prefix = '', out = 0) => put(room, group, onWall(R[room], side, a, y, out), prefix);
  const stand = (name, group, prefix = `${name}_`) => put(PLACES[name].room, group, PLACES[name], prefix);
  const on = (name, group, x, y, z, turn = 0, prefix = '') => put(PLACES[name].room, place(group, { at: [x / 1000, y / 1000, z / 1000], turn }), PLACES[name], prefix); // on top of a piece of furniture
  const shell = (room, openings, finish) => put(room, roomShell(R[room], [...openings, ...windowsOf(room)], { ceiling: 'ceiling_paint', ...finish }), {}, `${room}_`);
  const lamp = (room, key, r) => put(room, ceilingLamp(`${key}_lamp`, r), { at: [LIGHTS[key].at[0], ROOMS[room].y + ROOMS[room].height, LIGHTS[key].at[2]] });

  // ---------- shells, doors, windows ----------
  shell('hallway', [doorway('x0', 2130, 813), doorway('x1', 2150, 800), doorway('z1', 6000, 1500), doorway('z0', 5900, 762), doorway('z0', 7860, 660)], { walls: 'wall_paint_living', floor: 'oak_floor' });
  shell('living', [doorway('z0', 6000, 1500), doorway('z1', 4350, 864)], { walls: 'wall_paint_living', floor: 'oak_floor' });
  shell('kitchen', [doorway('x0', 2150, 800)], { walls: 'wall_paint_kitchen', floor: 'vinyl_floor' });
  shell('bedroom', [doorway('z1', 5900, 762)], { walls: 'wall_paint_bedroom', floor: 'carpet_beige' });
  shell('bathroom', [doorway('z1', 7860, 660)], { walls: { x0: 'wall_paint_bath', x1: 'wall_paint_bath', z1: 'wall_paint_bath', z0: 'tile_wall' }, floor: 'tile_floor' });
  const door = (room, side, a, o) => put('doors', doorSet({ depth: WALL, ...o }), onWall(R[room], side, a));
  door('bedroom', 'z1', 5900, { w: 762, hinge: 'left', name: 'bedroom_door' });
  door('bathroom', 'z1', 7860, { w: 660, hinge: 'right', name: 'bathroom_door' });
  door('living', 'z1', 4350, { w: 864, hinge: 'right', name: 'front_door', depth: OUT, bolt: true, leaf: 'wood_oak' });
  put('doors', casedOpening({ w: 1500, h: DOOR, depth: WALL, name: 'living_opening' }), onWall(R.living, 'z0', 6000));
  put('doors', casedOpening({ w: 800, h: DOOR, depth: WALL, name: 'kitchen_opening' }), onWall(R.kitchen, 'x0', 2150));
  put('doors', [solid('thresholds', 'wood_oak', (m) => { // floor strips under the openings
    for (const [x, z] of [[[5250, 6750], [2699, 2821]], [[8349, 8471], [1750, 2550]], [[5519, 6281], [1479, 1601]], [[7530, 8190], [1479, 1601]], [[3599, 3751], [1723.5, 2536.5]], [[3918, 4782], [6499, 6660]]]) box(m, x, [280, 303], z, 3, { grain: x[1] - x[0] > z[1] - z[0] ? 'x' : 'z' });
  })], {});
  for (const [name, [room, side, a, w, h, y]] of Object.entries(WINDOWS)) wall(room, windowSet({ w, h, depth: OUT, name, lites: room === 'bathroom' ? 1 : 2, glass: room === 'bathroom' ? 'glass_frosted' : 'glass_window' }), side, a, y);
  const drapes = (room, side, a, w, top, long, name, seed) => { // rod with two open panels
    wall(room, [curtainRod(`${name}_rod`, w + 620)], side, a, top, '', 74);
    for (const s of [-1, 1]) wall(room, [curtain(`${name}_curtain_${s < 0 ? 'a' : 'b'}`, 250, long, { folds: 6, seed: seed + s })], side, a + s * (w / 2 + 130), top - 14, '', 74);
  };
  drapes('living', 'z1', 6500, 2150, 2270, 2215, 'living', 3);
  drapes('bedroom', 'z0', 5400, 950, 2200, 1560, 'bedroom', 8);
  wall('kitchen', [curtainRod('kitchen_rod', 1130, 'brass_worn'), curtain('kitchen_valance', 1040, 300, { folds: 12, depth: 20, seed: 5, flare: 1.02 })], 'z1', 9920, 2120, '', 74);

  put('shell', [solid('roof_deck', 'sheathing_board', (m) => box(m, [3450, 11700], [2800, 2830], [-2200, 6800], 2))], {}); // never seen: keeps the sun out from above

  // ---------- switches, outlets, lamps ----------
  for (const [room, side, a, name] of [['hallway', 'z0', 4350, 'switch_hall'], ['living', 'z1', 5000, 'switch_living'], ['kitchen', 'x0', 2780, 'switch_kitchen'], ['bathroom', 'z1', 8360, 'switch_bathroom'], ['bedroom', 'z1', 5360, 'switch_bedroom']]) wall(room, lightSwitch(name), side, a, 1200);
  [['hallway', 'z0', 7000, 300], ['living', 'x0', 5250, 300], ['living', 'x1', 5050, 300], ['living', 'z1', 6500, 300], ['kitchen', 'z1', 8950, 1130], ['kitchen', 'z1', 10700, 1130], ['kitchen', 'x1', 4700, 1130], ['bathroom', 'x1', 750, 1100], ['bedroom', 'x0', 820, 300], ['bedroom', 'x1', 350, 300], ['bedroom', 'z0', 4300, 300]]
    .forEach(([room, side, a, y], i) => wall(room, outlet(`house_outlet_${i + 1}`), side, a, y));
  lamp('hallway', 'hall', 130); lamp('living', 'living', 190); lamp('kitchen', 'kitchen', 180); lamp('bathroom', 'bathroom', 125); lamp('bedroom', 'bedroom', 160);
  for (const [room, x, z, turn] of [['living', 6.5, 6.3, 0], ['kitchen', 8.65, 4.4, Math.PI / 2], ['bedroom', 4.6, -1.75, 0], ['hallway', 7.0, 1.72, 0]]) put(room, live.vent(), { at: [x, 0.3, z], turn }, `${room}_`);

  // ---------- hallway ----------
  stand('hall_table', live.hallTable());
  on('hall_table', live.keyBowl(), 220, 781, 130, 0.4);
  put('hallway', [solid('letters', 'paper_white', (m) => { for (let i = 0; i < 4; i++) { const a = [0.1, -0.16, 0.3, 0.02][i]; m.setBasis([i * 6, i * 2.4, i * 4], [Math.cos(a), 0, Math.sin(a)], [Math.sin(a), 0, -Math.cos(a)], [0, 1, 0]); m.slab(plate(-110, 110, -55, 55, 1, 1), 0, 2, 0.5, { seg: 1 }); } })], { at: POINTS.hall_table_top.at });
  wall('hallway', picture('hall_picture_4', 440, 560, [0, 0]), 'z0', 4950, 1500);
  wall('hallway', live.coatHooks(4), 'z1', 4820, 1700, 'coat_'); wall('hallway', live.jacket(), 'z1', 4750, 1716);
  wall('hallway', live.thermostat(), 'z1', 7050, 1500);
  wall('hallway', picture('hall_picture_1', 380, 480, [0, 1]), 'z0', 6720, 1520); wall('hallway', picture('hall_picture_2', 380, 480, [1, 0]), 'z0', 7180, 1520);
  wall('hallway', picture('hall_picture_3', 560, 440, [1, 1], { frame: 'wood_oak' }), 'z1', 7700, 1520);
  put('hallway', live.smokeAlarm(), { at: [7.3, 2.74, 2.15] });
  put('hallway', live.doormat(), { at: [4.15, 0.3, 2.13], turn: Math.PI / 2 }, 'garage_');
  put('hallway', live.shoe('shoe_right', false), { at: [5.02, 0.3, 1.77], turn: 0.1 }); put('hallway', live.shoe('shoe_left', true), { at: [4.88, 0.3, 1.8], turn: -0.16 });
  put('hallway', live.rug(1700, 640), { at: [6.75, 0.3, 2.17] }, 'hall_');

  // ---------- living room ----------
  put('living', live.rug(2300, 1600), { at: [5.95, 0.3, 4.0], turn: Math.PI / 2 }, 'living_');
  stand('sofa', live.sofa(3)); stand('armchair', live.sofa(1));
  const cushionA = live.pillow('sofa_pillow_1'), lean = (c, x, z, turn, name) => on('sofa', [{ ...c, name, rotation: [1.15, 0, 0] }], x, 640, z, turn);
  lean(cushionA, -710, 460, 0.35, 'sofa_pillow_1'); lean(cushionA, 730, 470, -0.3, 'sofa_pillow_2');
  stand('coffee_table', live.coffeeTable());
  on('coffee_table', live.magazines(), 260, 430.5, 20, 0.2); on('coffee_table', live.remote(), -60, 430.5, 90, 0.5); on('coffee_table', [cook.mug('coffee_mug', 'plastic_blue')], -330, 430.5, -60, 1);
  stand('tv_bench', live.tvBench()); on('tv_bench', live.tv(), 0, 480, 210);
  stand('bookcase', live.bookcase()); stand('floor_lamp', live.floorLamp()); stand('plant', live.plant());
  wall('living', picture('living_picture_1', 760, 560, [1, 0]), 'x0', 4000, 1560); wall('living', picture('living_picture_2', 420, 520, [0, 1], { frame: 'wood_oak' }), 'x1', 5400, 1500);
  put('living', live.doormat(), { at: [4.35, 0.3, 6.2] }, 'front_');

  // ---------- kitchen: run under the window, cooker and fridge along the outer wall ----------
  const sinkRun = (a, group, y = 0, out = 0) => wall('kitchen', group, 'z1', a, y, '', out), sideRun = (a, group, y = 0, out = 0) => wall('kitchen', group, 'x1', a, y, '', out);
  sinkRun(8975, cook.baseCabinet('base_left', 990)); sinkRun(9920, cook.baseCabinet('base_sink', 900, 'sink')); sinkRun(10570, cook.baseCabinet('base_drawers', 400, 'drawers'));
  sinkRun(9920, [...cook.worktop('worktop_window', -1448, 1448, 630, { sink: [0, 745, 425] }), ...cook.sink(0)]);
  sideRun(4805, cook.baseCabinet('base_side', 606)); sideRun(4805, cook.worktop('worktop_side', -303, 303, 630));
  put('kitchen', [solid('corner_filler', 'wood_oak', (m) => { box(m, [10768, 10790], [400, 1174], [5876, 5921], 2, { grain: 'y' }); box(m, [10772, 11368], [400, 1174], [5876, 5894], 2, { grain: 'x' }); }), solid('worktop_corner', 'counter_laminate', (m) => m.setBasis([0, 1175, 0], [1, 0, 0], [0, 0, -1], [0, 1, 0]).slab(plate(10740, 11368, -5880, -5874, 1, 1), 0, 38, 1))], {});
  sideRun(PLACES.cooker.at[2] * 1000, [...cook.cooker(), ...cook.hood()]); sideRun(PLACES.cooker.at[2] * 1000, cook.wallCabinet('wall_cooker', 762, 1692, 2130));
  sideRun(4805, cook.wallCabinet('wall_side', 606, 1380, 2130)); sideRun(6030, cook.wallCabinet('wall_corner', 312, 1380, 2130, 1));
  sinkRun(8895, cook.wallCabinet('wall_left', 820, 1380, 2130)); sinkRun(10790, cook.wallCabinet('wall_right', 530, 1380, 2130));
  put('kitchen', [solid('wall_corner_box', 'wood_oak', (m) => box(m, [11057, 11368], [1680, 2468], [6187, 6498], 1, { grain: 'y' }))], {});
  stand('fridge', cook.fridge(), '');
  const top = 914;
  on('kitchen_sink_run', cook.dishRack(), 700, top, 300); on('kitchen_sink_run', cook.kettle(), 1210, top, 300, -0.5); on('kitchen_sink_run', cook.soapSet(), -470, top, 170); on('kitchen_sink_run', cook.paperTowel(), -590, top, 160);
  on('kitchen_sink_run', cook.canisters(), -1180, top, 170); on('kitchen_side_run', cook.toaster(), 0, top, 280, 0.08); on('kitchen_sink_run', [cook.mug('kitchen_mug')], 1010, top, 420, 2);
  stand('kitchen_table', cook.roundTable(), ''); on('kitchen_table', cook.fruitBowl(), 60, 746, -40);
  const seat = chair('wood_oak'); stand('kitchen_chair_1', seat); stand('kitchen_chair_2', seat);
  stand('pedal_bin', cook.pedalBin(), '');
  wall('kitchen', cook.calendar(), 'x0', 3150, 1560); wall('kitchen', wallClock(130, 'kitchen_clock'), 'z0', 10600, 1950, '', 1); wall('kitchen', picture('kitchen_picture', 420, 520, [1, 0], { frame: 'wood_oak' }), 'x0', 4300, 1520);
  put('kitchen', live.rug(900, 520, false), { at: [9.92, 0.3, 5.45] }, 'kitchen_');

  // ---------- bathroom ----------
  stand('bathtub', bath.tub(1700), '');
  put('bathroom', [solid('tub_tiles', 'tile_wall', (m) => { for (const x of [[7370, 7379], [9061, 9070]]) box(m, x, [700, 2420], [-900, -96], 2, { grain: 'z' }); })], {});
  put('bathroom', bath.showerCurtain(1690), { at: [8.22, 0.3, -0.13] });
  on('bathtub', bath.shampoo(), -770, 402, 60);
  stand('toilet', bath.toilet(), ''); wall('bathroom', bath.toiletRoll(), 'z1', 8620, 700);
  stand('vanity', bath.vanity(), ''); on('vanity', bath.toothMug(), -220, 846, 90); on('vanity', [cook.soapSet()[0]].map((p) => ({ ...p, name: 'hand_soap' })), 225, 846, 95);
  wall('bathroom', bath.wallCabinet(), 'x1', 1160, 1500); wall('bathroom', bath.mirrorLight(), 'x1', 1160, 2030);
  wall('bathroom', bath.towelBar(), 'x0', 350, 1250); put('bathroom', bath.bathMat(), { at: [8.15, 0.3, 0.17] });

  // ---------- bedroom ----------
  stand('bed', bed.bed(), ''); stand('nightstand', bed.nightstand()); on('nightstand', bed.tableLamp(), -80, 560.5, 190, 0, 'bedside_');
  put('bedroom', bed.alarmClock(), { ...POINTS.alarm_clock, at: POINTS.alarm_clock.at.map((v, i) => (i === 1 ? v + 0.0005 : v)) });
  stand('dresser', bed.dresser()); on('dresser', [books('dresser_books', 210, 31, { depth: 150 })], -400, 816.5, 230); on('dresser', bed.rocket(), 280, 817, 230);
  stand('telescope', bed.telescope(), ''); stand('laundry', bed.laundryBasket(), '');
  wall('bedroom', bed.closet(1200), 'z1', 4600, 0); wall('bedroom', picture('space_poster', 640, 860, [0, 0], { mount: 0, frame: 'plastic_black' }), 'x0', -560, 1640); wall('bedroom', picture('bedroom_picture', 460, 380, [1, 1], { frame: 'wood_oak' }), 'x1', -480, 1500);
  return { name: "Joe's house", parts };
}
