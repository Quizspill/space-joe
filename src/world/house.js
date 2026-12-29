// Puts the modellers' rooms together into one house the game can walk through. Their shapes and points stay in their own data files.
import { buildGarage } from '../models/garage/garage.js';
import * as garage from '../models/garage/garage.parts.js';

const COOL = [0.95, 0.98, 1], WARM = [1, 0.86, 0.68];
const flat = ({ at }) => [at[0], at[2]];

/** Every room: { id, parts, floors, blocks, ceilingY, sees, lights }. Doors, targets and points are for the whole house. */
export function buildHouse() {
  const model = buildGarage(), { POINTS, LIGHTS, DOORS, ROOM } = garage;
  const tubes = LIGHTS.ceiling_light.at, bulb = LIGHTS.opener_light.at, lever = POINTS.light_switch;
  const rooms = [{
    id: 'garage', ceilingY: ROOM.height, sees: ['street'],
    parts: model.parts.filter((p) => p.room !== 'doors'),
    floors: garage.FLOORS.filter((f) => f.name !== 'doorway'),
    blocks: garage.BLOCKS.map((b) => b.polygon),
    lights: [ // START VALUES: brightness in candela, judged by eye
      { kind: 'spot', position: tubes, target: [tubes[0], 0, tubes[2] + 0.4], angle: 1.25, penumbra: 0.6, color: COOL, intensity: 9, switchId: 'garage_lights', on: true, castShadow: true },
      { kind: 'point', position: [tubes[0], tubes[1] - 0.12, tubes[2]], color: COOL, intensity: 1.6, switchId: 'garage_lights', on: true }, // the part of the light that reaches walls and ceiling
      { kind: 'point', position: [bulb[0], bulb[1] - 0.1, bulb[2]], color: WARM, intensity: 1.4, switchId: 'garage_lights', on: true },
    ],
  }];

  const doors = [], built = (id) => rooms.some((room) => room.id === id);
  for (const [id, d] of Object.entries(DOORS)) {
    const leaf = (p) => d.parts.includes(p.name), all = model.parts.filter((p) => p.room === 'doors');
    if (!d.between.every(built)) { rooms[0].parts.push(...all); continue; } // the room behind it is not finished: a shut door
    doors.push({
      id, rooms: d.between, hinge: d.hinge, openAngle: d.open, frame: all.filter((p) => !leaf(p)),
      parts: all.filter(leaf).map((p) => ({ ...p, position: p.position.map((v, i) => v - d.hinge[i]) })),
      floor: garage.FLOORS.find((f) => f.name === 'doorway'),
      stand: d.stand,
    });
  }

  const targets = [
    { id: 'table_chair', kind: 'sit', room: 'garage', position: POINTS.chair_seat.at, stand: flat(POINTS.table), facing: POINTS.table.turn },
    { id: 'garage_lights', kind: 'switch', room: 'garage', position: lever.at, stand: [lever.at[0] - 0.45, lever.at[2]], facing: -lever.turn, ref: 'garage_lights' },
    // A door can be used from both sides
    ...doors.flatMap((d) => d.rooms.map((room) => ({
      id: `${d.id}_${room}`, kind: 'door', room, ref: d.id, stand: flat({ at: d.stand[room] }),
      position: [d.hinge[0], d.hinge[1] + 1, (d.hinge[2] + d.stand[room][2]) / 2],
    }))),
  ];
  return {
    rooms, doors, targets,
    spawn: { room: 'garage', stand: flat(POINTS.spawn), facing: POINTS.spawn.turn },
    bench: { eye: POINTS.bench_eye.at, look: POINTS.bench_eye.look },
    // Parts that move: [part name, what drives it]
    levers: [{ part: lever.part, switchId: 'garage_lights', on: lever.on, off: lever.off }],
    clocks: [{ hour: POINTS.wall_clock.hour, minute: POINTS.wall_clock.minute }],
  };
}
