// Where Joe can stand and how he slides along walls. Plain numbers on the floor plan (x, z), so Node can test it.
// A plan is { floors: [{ y, polygon }], blocks: [polygon] }: floors that touch or overlap are one, blocks are furniture on them.

/** Is the point inside one polygon [[x, z], ...]? */
export function inPolygon(polygon, x, z) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, zi] = polygon[i], [xj, zj] = polygon[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
export const onFloor = ({ floors, blocks }, x, z) => floors.some((f) => inPolygon(f.polygon, x, z)) && !blocks.some((b) => inPolygon(b, x, z));
/** The height of the floor here: the top one where a step lies on another floor. */
export const heightAt = ({ floors }, x, z) => Math.max(...floors.filter((f) => inPolygon(f.polygon, x, z)).map((f) => f.y));

const RING = Array.from({ length: 16 }, (_, i) => [Math.cos((i / 8) * Math.PI), Math.sin((i / 8) * Math.PI)]);
/** Does a body `radius` wide fit here? */
export const fits = (plan, x, z, radius) => onFloor(plan, x, z) && RING.every(([c, s]) => onFloor(plan, x + c * radius, z + s * radius));

const STEP = 0.05; // metres checked at a time, so a slow frame never jumps through a wall
const TURNS = [0, 15, -15, 30, -30, 45, -45, 60, -60, 75, -75].map((degrees) => (degrees * Math.PI) / 180);

/** Moves from [x, z] by [dx, dz] and slides along whatever is in the way. Returns the new [x, z]. */
export function slide(plan, [x, z], [dx, dz], radius) {
  const length = Math.hypot(dx, dz), steps = Math.ceil(length / STEP);
  for (let i = 0; i < steps; i++) {
    for (const turn of TURNS) {
      const c = Math.cos(turn), s = Math.sin(turn); // along a wall only the part of the step that points that way counts
      const nx = x + ((dx * c - dz * s) * c) / steps, nz = z + ((dx * s + dz * c) * c) / steps;
      if (fits(plan, nx, nz, radius)) { x = nx; z = nz; break; }
    }
  }
  return [x, z];
}

/** How far along the line from [x, z] towards [tx, tz] the floor plan stays open, 0 to 1. For keeping the camera inside. */
export function openShare(plan, [x, z], [tx, tz], radius) {
  const steps = Math.max(1, Math.ceil(Math.hypot(tx - x, tz - z) / STEP));
  for (let i = 1; i <= steps; i++) {
    if (!fits(plan, x + ((tx - x) * i) / steps, z + ((tz - z) * i) / steps, radius)) return (i - 1) / steps;
  }
  return 1;
}

/** Turns angle `from` towards `to` by at most `most` radians, the short way round. */
export function turnTowards(from, to, most) {
  const gap = Math.atan2(Math.sin(to - from), Math.cos(to - from));
  return Math.abs(gap) <= most ? to : from + Math.sign(gap) * most;
}
