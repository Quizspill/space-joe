// Puts the modellers' garage and house together into one place the game can walk through.
// Their shapes, points and measures stay in their own data files: src/models/garage/garage.parts.js and src/models/house/house.parts.js.
import { buildGarage } from '../models/garage/garage.js';
import { buildHouse as buildRooms } from '../models/house/house.js';
import { buildStreet } from '../models/house/street.js';
import { buildAdapter, buildLamp, buildLampCable, poseLamp } from '../models/tools/desk-lamp.js';
import { LAMP } from '../models/tools/desk-lamp.parts.js';
import * as garage from '../models/garage/garage.parts.js';
import * as home from '../models/house/house.parts.js';
import { inPolygon } from './floor.js';

const COOL = [1, 0.94, 0.86], WARM = [1, 0.82, 0.62];
// START VALUES: brightness in candela, judged by eye
const DOWN = { kind: 'spot', angle: 1.25, penumbra: 0.6, castShadow: true, intensity: 9 }, AROUND = { kind: 'point', intensity: 1.2 }, BULB = { kind: 'point', intensity: 1.8 };
const DESK = { shoulder: 0.65, elbow: 0.3, tilt: -1.2 }; // START VALUES: arms over the middle of the table
const flat = ([x, , z]) => [x, z];
const middle = (polygon) => [0, 1].map((k) => polygon.reduce((sum, p) => sum + p[k], 0) / polygon.length);

/** A ceiling light: light and shadow downwards, and a weaker part that reaches walls and ceiling. */
const ceiling = (at, color, switchId) => [
  { ...DOWN, position: at, color, switchId, on: true },
  { ...AROUND, position: [at[0], at[1] - 0.12, at[2]], color, switchId, on: true },
];

/** The desk lamp on the garage table, pointing at the work area, plugged into the power strip. */
function deskLamp() {
  const { table_lamp_mount: mount, table_work: work, table_power_outlets: outlet } = garage.POINTS, pose = poseLamp(DESK), { table } = garage.PLACES;
  const turn = Math.atan2(work.at[0] - mount.at[0], work.at[2] - mount.at[2]), s = Math.sin(turn), c = Math.cos(turn);
  const dir = ([x, y, z]) => [x * c + z * s, y, z * c - x * s], to = (p) => dir(p).map((v, i) => v + mount.at[i]);
  const place = (parts, at, rotation) => parts.map((p) => ({ ...p, room: 'garage', instances: [{ position: at, rotation }] }));
  // The adapter stands on the strip with its prongs down, so its wall side (-Z) looks down
  const plug = outlet.at.map((v, i) => v + [LAMP.plug.cable[0], LAMP.plug.cable[2], -LAMP.plug.cable[1]][i]);
  const cable = buildLampCable({ from: to(LAMP.cable.point), fromDir: dir(LAMP.cable.dir), to: plug, toDir: [0, 0, 1] }, { floor: (x, z) => (Math.abs(x - table.at[0]) < table.size[2] / 2 && Math.abs(z - table.at[2]) < table.size[0] / 2 ? mount.at[1] : 0) });
  return {
    parts: [...place(buildLamp(DESK).parts, mount.at, [0, turn, 0]), ...place(buildAdapter().parts, outlet.at, [-Math.PI / 2, 0, 0]), ...cable.parts.map((p) => ({ ...p, room: 'garage' }))],
    point: to(pose.emitter.point), dir: dir(pose.emitter.dir),
  };
}

/**
 * outside: Map view name -> parts. windows: { rooms: [room, view], min, max }.
 * rooms: { id, parts, floors, blocks, ceilingY, lights }. doors: leaves that swing. passages: rooms that are open to each other.
 * frames: door frames and thresholds, seen from the rooms on both sides. targets: what Joe can use.
 */
export function buildHouse() {
  const DOORS = { ...garage.DOORS, ...home.DOORS }, G = garage.POINTS, H = home.POINTS;
  const parts = [...buildGarage().parts, ...buildRooms().parts], inRoom = (id) => parts.filter((p) => p.room === id);
  const lamp = deskLamp();
  parts.push(...lamp.parts);
  const strips = [
    ...garage.FLOORS.filter((f) => f.name === 'doorway').map((f) => ({ ...f, door: 'garage_to_house' })),
    ...home.FLOORS.filter((f) => !home.ROOMS[f.name]),
  ];

  const switches = Object.entries(H).filter(([, p]) => p.lights);
  const homeLights = (room) => Object.entries(home.LIGHTS).filter(([, l]) => l.room === room).flatMap(([id, l]) => {
    if (l.switchedAt) return [{ ...BULB, position: l.at, color: WARM, switchId: id, on: false }];
    const switchId = switches.find(([, p]) => p.lights.includes(id))[0];
    return id === 'bathroom_mirror' ? [{ ...BULB, position: l.at, color: WARM, switchId, on: true }] : ceiling(l.at, WARM, switchId);
  });
  const bulb = garage.LIGHTS.opener_light.at;
  // Daylight: soft light from the sky at every window, and the sun itself in rooms that face it.
  // out: the way the window faces. size: the room as seen from that window, across, up and deep. slope: how high the sun must stand to come over what is outside.
  const facing = (room, [x, , z]) => { const r = home.ROOMS[room]; return [[-1, 0, 0], [1, 0, 0], [0, 0, -1], [0, 0, 1]][[x - r.x[0], r.x[1] - x, z - r.z[0], r.z[1] - z].reduce((best, d, i, all) => (d < all[best] ? i : best), 0)]; };
  const daylight = (spots, middle, size, slope = 0) => [
    ...spots.map(({ at, out }) => ({ kind: 'sky', position: at, out })),
    ...(spots[0].out[2] < 0 ? [] : [{ kind: 'sun', out: spots[0].out, middle, size, slope, holes: spots }]), // the back of the house never gets the sun
  ];
  const lookout = (id, r) => {
    const spots = home.WINDOWS.filter((w) => w.room === id).map((w) => ({ at: w.at, out: facing(id, w.at), opening: id === 'kitchen' ? [1.08, 0.92] : [1.02, 1.38] })), half = (a, b) => (a + b) / 2;
    return spots.length ? daylight(spots, [half(...r.x), r.y + r.height / 2, half(...r.z)], [r.x[1] - r.x[0], r.height, r.z[1] - r.z[0]]) : [];
  };
  const rooms = [
    {
      id: 'garage', ceilingY: garage.ROOM.height, parts: inRoom('garage'),
      floors: garage.FLOORS.filter((f) => f.name !== 'doorway'), blocks: garage.BLOCKS.map((b) => b.polygon),
      lights: [
        ...ceiling(garage.LIGHTS.ceiling_light.at, COOL, 'light_switch'),
        { ...AROUND, position: [bulb[0], bulb[1] - 0.1, bulb[2]], color: WARM, switchId: 'light_switch', on: true },
        // START VALUE: a 420 lumen lamp, seen from close by
        { kind: 'spot', angle: 1.05, penumbra: 0.7, castShadow: true, shadowReach: 2, intensity: 0.55, color: [1, 0.95, 0.88], position: lamp.point, target: lamp.point.map((v, i) => v + lamp.dir[i]), switchId: 'desk_lamp', on: true },
        ...daylight([{ at: G.window.at, out: [-1, 0, 0], opening: [0.9, 0.88] }], [1.8, garage.ROOM.height / 2, garage.ROOM.z[1] / 2], [garage.ROOM.z[1], garage.ROOM.height, 3.6], 0.9), // the neighbour's house hides the low sun
      ],
    },
    ...Object.entries(home.ROOMS).map(([id, r]) => ({
      id, ceilingY: r.y + r.height, parts: inRoom(id),
      floors: home.FLOORS.filter((f) => f.name === id), blocks: home.BLOCKS.filter((b) => b.room === id).map((b) => b.polygon),
      lights: [...homeLights(id), ...lookout(id, r)],
    })),
  ];

  // What can be seen through a window. Outside is only looked at, never walked in, and lit by the sun.
  const outside = Map.groupBy(buildStreet().parts, (p) => p.room), GLASS = 0.9; // metres around the middle of a window that count as the window
  const window = (room, view, [x, y, z], w = GLASS, h = GLASS) => ({ rooms: [room, view], min: [x - w, y - h, z - w], max: [x + w, y + h, z + w] });
  const [doorX, doorY] = [garage.GARAGE_DOOR.opening.x, garage.GARAGE_DOOR.opening.y].map(([a, b]) => (a + b) / 2);
  const windows = [
    window('garage', 'side', G.window.at), window('garage', 'street', [doorX, doorY, garage.ROOM.z[1]], doorX, doorY),
    ...home.WINDOWS.map((w) => window(w.room, outside.has(w.view) ? w.view : home.ROOMS[w.room].sees[0], w.at)),
  ];

  // A door to a place that does not exist yet stays shut. FUTURE HOOK: town (the front door)
  const exists = (id) => rooms.some((room) => room.id === id);
  const opens = Object.entries(DOORS).filter(([, d]) => !d.locked && d.between.every(exists)), leaves = new Set(opens.flatMap(([, d]) => d.parts));
  const doors = opens.map(([id, d]) => ({
    id, rooms: d.between, hinge: d.hinge, openAngle: d.open, floor: strips.find((f) => f.door === id), polygon: strips.find((f) => f.door === id).polygon,
    parts: parts.filter((p) => d.parts.includes(p.name)).map((p) => ({ ...p, position: p.position.map((v, i) => v - d.hinge[i]) })),
  }));
  const FRAMES = [['house_door', ['garage', 'hallway']], ['bedroom_door', ['hallway', 'bedroom']], ['bathroom_door', ['hallway', 'bathroom']],
    ['front_door', ['living']], ['living_opening', ['hallway', 'living']], ['kitchen_opening', ['hallway', 'kitchen']], ['', Object.keys(home.ROOMS)]];
  const frames = FRAMES.map(([, seenFrom]) => ({ rooms: seenFrom, parts: [] }));
  for (const p of parts) {
    if ((p.room === 'doors' && !leaves.has(p.name)) || p.room === 'shell') frames[FRAMES.findIndex(([start]) => p.name.startsWith(start))].parts.push(p);
  }

  const ahead = ({ at, turn }, d) => [at[0] + Math.sin(turn) * d, at[2] + Math.cos(turn) * d];
  const targets = [
    { id: 'table_chair', kind: 'sit', room: 'garage', position: G.chair_seat.at, stand: flat(G.table.at), facing: G.table.turn },
    { id: 'bed', kind: 'bed', room: 'bedroom', position: H.bed_lie.at, stand: flat(H.bed_sleep.at), facing: H.bed_sleep.turn },
    { id: 'desk_lamp', kind: 'switch', room: 'garage', ref: 'desk_lamp', name: 'desk lamp', position: garage.POINTS.table_lamp_mount.at, stand: flat(garage.POINTS.table_lamp_mount.at) },
    { id: 'light_switch', kind: 'switch', room: 'garage', ref: 'light_switch', position: G.light_switch.at, stand: ahead(G.light_switch, 0.45) },
    ...switches.map(([id, p]) => ({ id, kind: 'switch', room: home.LIGHTS[p.lights[0]].room, ref: id, position: p.at, stand: ahead(p, 0.45) })),
    ...Object.entries(home.LIGHTS).filter(([, l]) => l.switchedAt).map(([id, l]) => ({ id, kind: 'switch', room: l.room, ref: id, position: l.at, stand: flat(l.at) })),
    // A door can be used from both sides
    ...doors.flatMap((d) => d.rooms.map((room) => {
      const [x, z] = middle(d.floor.polygon);
      return { id: `${d.id}_${room}`, kind: 'door', room, ref: d.id, position: [x, d.hinge[1] + 1, z], stand: flat(DOORS[d.id].stand[room]) };
    })),
  ];
  return {
    rooms, doors, frames, targets, windows, outside,
    passages: home.PORTALS.filter((p) => !p.door).map((p) => ({ rooms: p.rooms, polygon: strips.find((f) => !f.door && inPolygon(f.polygon, ...p.at)).polygon })),
    strips: strips.filter((f) => !f.door),
    spawn: { room: 'garage', stand: flat(G.spawn.at), facing: G.spawn.turn },
    bench: { eye: G.bench_eye.at, look: G.bench_eye.look, lamp },
    seat: { chair: parts.filter((p) => /^chair_/.test(p.name) && p.room === 'garage').map((p) => p.name), at: flat(G.chair_seat.at), facing: G.chair_seat.turn },
    // Parts that move
    levers: [['light_switch', G.light_switch], ...switches].map(([switchId, p]) => ({ part: p.part, switchId, on: p.on, off: p.off })),
    clocks: [G.wall_clock, H.kitchen_clock].map(({ hour, minute }) => ({ hour, minute })),
  };
}
