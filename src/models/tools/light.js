// Lighter version of a tool, for when it is not in the hand or close up: the same corners, textures, names and pivots
// with a shorter triangle list, so the game can keep one vertex buffer per part and swap only the index buffer.
// Lists are made by `node src/models/tools/light.bake.mjs`. Run that again after changing any tool model.
import { LIGHT_ERROR_MM, LISTS } from './light-data.js';

export const lightKey = (model, part) => `${model.name}|${model.wear ?? ''}|${part.name}`;

export const light = (model) => ({ ...model, parts: model.parts.map((part) => {
  const [corners, text] = LISTS[lightKey(model, part)] ?? [];
  // a browser that rounds differently could build other corners: then the full part is the safe answer
  if (corners !== part.positions.length / 3) return part;
  const bytes = Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
  return { ...part, indices: Uint32Array.from({ length: bytes.length / 2 }, (_, i) => bytes[2 * i] | (bytes[2 * i + 1] << 8)) };
}) });

// Nearest viewing distance, in metres, at which the lighter shape is off by less than half a screen pixel.
export const lightFrom = (fovDeg, screenHeightPx) => LIGHT_ERROR_MM / 1000 * screenHeightPx / Math.tan(fovDeg * Math.PI / 360);
