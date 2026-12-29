// Attachment points of the Nibble 2's electronics (millimetres, device space). revisions.board_b = the later main board.
import { describe } from './insides.js';
import { spec, specs } from './nibble2.js';
export const { device, units, plugs, cables, ribbons, screws, ports, switches, lights, testPoints, solder, components } = describe(spec);
export const revisions = { board_b: describe(specs.board_b) };
