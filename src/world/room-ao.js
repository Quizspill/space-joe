// Contact shading that costs one small texture read: dark under furniture and along the edges where walls, floor and ceiling meet.
// Baked once from what the walking code already knows, the room's floor and the footprints of its furniture. No extra draw calls or passes.
import * as THREE from 'three';
import { float, materialAO, max, min, mix, positionWorld, smoothstep, texture, vec2 } from 'three/tsl';
import { inPolygon } from './floor.js';

const TEXEL = 0.04, SPREAD = 0.22, UNDER = 0.4; // metres, metres, light left under a piece of furniture. START VALUES
const EDGE = 0.45, CORNER = 0.5; // metres over which an edge darkens, and light left right in it

/** Metres from a point to a polygon; 0 inside. */
export function apart(polygon, x, z) {
  if (inPolygon(polygon, x, z)) return 0;
  return Math.min(...polygon.map(([ax, az], i) => {
    const [bx, bz] = polygon[(i + 1) % polygon.length], dx = bx - ax, dz = bz - az;
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(x - ax - t * dx, z - az - t * dz);
  }));
}

/** The floor seen from above: 1 = open, less = shaded by what stands there. */
export function footprints(blocks, [x0, z0], [x1, z1]) {
  const width = Math.ceil((x1 - x0) / TEXEL), height = Math.ceil((z1 - z0) / TEXEL), data = new Uint8Array(width * height);
  for (let j = 0; j < height; j++) for (let i = 0; i < width; i++) {
    const x = x0 + ((i + 0.5) / width) * (x1 - x0), z = z0 + ((j + 0.5) / height) * (z1 - z0);
    let light = 1;
    for (const block of blocks) {
      const d = Math.min(1, apart(block, x, z) / SPREAD);
      light *= UNDER + (1 - UNDER) * d * (2 - d);
    }
    data[j * width + i] = Math.round(light * 255);
  }
  return { data, width, height };
}

/** A shading node for the materials of one room. */
export function roomShade(room) {
  const { polygon, y } = room.floors[0];
  const low = [0, 1].map((k) => Math.min(...polygon.map((p) => p[k]))), high = [0, 1].map((k) => Math.max(...polygon.map((p) => p[k])));
  const { data, width, height } = footprints(room.blocks, low, high);
  const map = new THREE.DataTexture(data, width, height, THREE.RedFormat);
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;

  const p = positionWorld, up = p.y.sub(y);
  const ground = mix(texture(map, p.xz.sub(vec2(...low)).div(vec2(high[0] - low[0], high[1] - low[1]))).r, 1, smoothstep(0, 0.6, up));
  // A point lies on one of the floor, ceiling or walls (distance 0); the next nearest of them is the edge that shades it.
  const a = max(min(up, float(room.ceilingY).sub(p.y)), 0), b = max(min(p.x.sub(low[0]), float(high[0]).sub(p.x)), 0), c = max(min(p.z.sub(low[1]), float(high[1]).sub(p.z)), 0);
  const second = max(min(a, b), min(max(a, b), c));
  return materialAO.mul(ground).mul(mix(CORNER, 1, smoothstep(0, EDGE, second).oneMinus().pow(2).oneMinus()));
}
