// Builds a populated circuit board from its design (outline, holes) and layout (placed components, tracks).
// Board space, millimetres: z = 0 is the component side, the board body goes down to -t, x/y as seen on the component side.
import { roundPoly, circle, move } from '../components/kit.js';
import { KINDS } from '../components/footprints.js';

export const outlineOf = (d) => (d.outline.disc ? d.outline.disc() : roundPoly(d.outline, 0.8, 5));
export const bounds = (o) => o.reduce((b, p) => [Math.min(b[0], p.x), Math.min(b[1], p.y), Math.max(b[2], p.x), Math.max(b[3], p.y)], [Infinity, Infinity, -Infinity, -Infinity]);

// options: faults by component ref, e.g. { USB1: { broken: true } }; skip = refs that are not fitted
export function buildPcb(k, design, layout, { faults = {}, skip = [] } = {}) {
  const o = outlineOf(design), [x0, y0, x1, y1] = bounds(o), t = design.t, id = design.material;
  const holes = design.holes.map((h) => (h.slot ? move(roundPoly([[-h.slot[0] / 2, -h.slot[1] / 2], [h.slot[0] / 2, -h.slot[1] / 2], [h.slot[0] / 2, h.slot[1] / 2], [-h.slot[0] / 2, h.slot[1] / 2]], 0.5, 6), h.x, h.y) : move(circle(h.r, h.r > 5 ? 96 : 32), h.x, h.y)));
  const uv = (x, y) => [(x - x0) / (x1 - x0), (y - y0) / (y1 - y0)];
  // bare glass-fibre core between two printed faces; the bottom print is seen mirrored
  k.as('board', () => k.prism('pcb_fr4', o, -t + 0.03, -0.03, { holes }));
  k.as('board_top', () => k.prism(`${id}_top`, o, -0.03, 0, { holes, uv }));
  k.as('board_bottom', () => k.prism(`${id}_bottom`, o, -t, -t + 0.03, { holes, uv: (x, y) => { const [u, v] = uv(x, y); return [1 - u, v]; } }));
  for (const it of layout.items) {
    if (skip.includes(it.ref)) continue;
    const kind = KINDS[it.kind];
    if (kind.bare) continue;
    const F = it.side < 0 ? { ry: 180, rz: -(it.rot ?? 0) } : { rz: it.rot ?? 0 };
    const draw = () => k.in([it.x, it.y, it.side < 0 ? -t : 0], F, () => kind.draw(k, { ...it.opts, ...faults[it.ref] }));
    k.as(kind.own ? it.ref.toLowerCase() : 'small_parts', draw);
  }
  return k;
}
