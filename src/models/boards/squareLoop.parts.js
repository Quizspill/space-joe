// Attachment points of the Square Loop's electronics (millimetres, device space), read from the same numbers as the model.
import { describe } from './insides.js';
import { spec } from './squareLoop.js';
export const { device, units, plugs, cables, ribbons, screws, ports, switches, lights, testPoints, solder, components } = describe(spec);
