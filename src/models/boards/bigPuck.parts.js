// Attachment points of the Big Puck's electronics (millimetres, device space), read from the same numbers as the model.
import { describe } from './insides.js';
import { spec } from './bigPuck.js';
export const { device, units, plugs, cables, ribbons, screws, ports, switches, lights, testPoints, solder, components } = describe(spec);
