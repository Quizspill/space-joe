// Works out where everything sits on a phone's boards. The model (insides.js) and the painted board faces (src/materials/phones.js) both read it,
// so pads and parts always match. Coordinates = the phone seen from the front, millimetres. No geometry in here.
import { rng } from '../../materials/tex.js';
import { roundPoly } from '../components/kit.js';

export const TINY_SIZE = { '01005': [0.4, 0.2], '0201': [0.6, 0.3], '0402': [1.0, 0.5], '0603': [1.6, 0.8] };
const inPoly = (o, x, y) => o.reduce((k, p, i) => { const q = o[(i + 1) % o.length]; return (p.y > y) !== (q.y > y) && x < (q.x - p.x) * (y - p.y) / (q.y - p.y) + p.x ? !k : k; }, false);
const nearEdge = (o, x, y) => Math.min(...o.map((p, i) => { const q = o[(i + 1) % o.length], dx = q.x - p.x, dy = q.y - p.y, t = Math.max(0, Math.min(1, ((x - p.x) * dx + (y - p.y) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p.x + dx * t - x, p.y + dy * t - y); }));
const turned = (a = 0, w, h) => (Math.round(a / 90) % 2 ? [h, w] : [w, h]);
const cache = new Map();

/** { outline, bounds: [x0, y0, x1, y1], faces: { front|inner|radio|under: { chips, cans, sockets, coils, tiny: [[size, x, y, angle, kind]], margin } } } */
export function boardData(spec) {
  if (cache.has(spec.id)) return cache.get(spec.id);
  const B = spec.board, outline = roundPoly(B.outline, 0.8, 4), faces = {}, gaps = (B.openings ?? []).map((o) => roundPoly(o, 0.8, 4)), lower = B.stack?.outline ? roundPoly(B.stack.outline, 0.8, 4) : outline, frame = B.stack?.ring ? roundPoly(B.stack.ring, 0.8, 4) : outline, top = B.sockets.filter((s) => !s.side), low = B.sockets.filter((s) => s.side === 'under');
  if (low.length && B.stack && !B.faces.under) faces.under = { chips: [], sockets: low, tiny: [] }; // screen side of the lower board
  const socketsOn = (side) => (side === 'front' ? top : side === (B.stack ? 'under' : 'inner') ? low : B.sockets.filter((s) => s.side === (side === 'radio' ? 'low' : side))); // inner: under a part of the upper board that shows past the lower one; low: on the part of the lower board that shows past the upper one
  for (const [side, face] of Object.entries(B.faces)) {
    const deep = side === 'radio' || side === 'under', own = deep ? lower : outline, ring = B.stack && side !== 'front' && side !== 'under', margin = ring && own === frame ? 1.75 : 0.45, blocks = [], X = own.map((p) => p.x), Y = own.map((p) => p.y); // stack.outline: the lower board reaches past the upper one
    const block = (x, y, w, h, grow = 0.25) => blocks.push([x - w / 2 - grow, y - h / 2 - grow, x + w / 2 + grow, y + h / 2 + grow]);
    for (const c of face.chips ?? []) block(c.x, c.y, c.w, c.h);
    for (const c of face.coils ?? []) block(c.x, c.y, ...turned(c.a, c.w + 0.3, c.h));
    for (const c of socketsOn(side)) block(c.x, c.y, ...turned(c.a, (c.n ?? 24) / 2 * (c.pitch ?? 0.35) + 1.3, (c.W ?? 2.4) + 0.7), 0.3);
    for (const c of face.cans ?? []) if (c.outline) c.outline.forEach(([u, v], i) => { const [U, V] = c.outline.at(i - 1), f = side === 'front' ? 1 : -1; block(c.x + f * (u + U) / 2, c.y + (v + V) / 2, Math.abs(u - U) + 0.5, Math.abs(v - V) + 0.5, 0.1); }); // the wall follows a stepped shield
    else for (const s of [1, -1]) { block(c.x + s * c.w / 2, c.y, 0.5, c.h + 0.5, 0.1); block(c.x, c.y + s * c.h / 2, c.w + 0.5, 0.5, 0.1); }
    for (const h of B.holes) block(h.x, h.y, 2 * h.r + 1.1, 2 * h.r + 1.1, 0.1);
    for (const [x0, y0, x1, y1] of face.keep ?? []) blocks.push([x0, y0, x1, y1]);
    const free = (x, y, w, h) => !blocks.some((b) => x + w / 2 > b[0] && x - w / 2 < b[2] && y + h / 2 > b[1] && y - h / 2 < b[3])
      && [[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([i, j]) => { const u = x + i * w / 2, v = y + j * h / 2; return inPoly(own, u, v) && nearEdge(own, u, v) > margin && !gaps.some((g) => inPoly(g, u, v) || nearEdge(g, u, v) < margin) && (!ring || nearEdge(frame, u, v) > 1.75); });
    // small parts stand in short, straight rows of one kind, like on a real board
    const r = rng(B.seed * 31 + side.length * 7 + side.charCodeAt(0)), tiny = [], cw = 2.7, ch = 2.1;
    for (let y = Math.min(...Y); y < Math.max(...Y); y += ch) for (let x = Math.min(...X); x < Math.max(...X); x += cw) {
      const p = r(), size = p < 0.45 ? '0201' : p < 0.8 ? '01005' : '0402', a = r() < 0.5 ? 0 : 90, k = r(), kind = k < 0.62 ? 'cap' : k < 0.75 ? 'grey' : k < 0.92 ? 'res' : 'bead', full = r();
      if (full > (face.density ?? 0.8)) continue;
      const [L, W] = TINY_SIZE[size], [w, h] = turned(a, L + 0.24, W), px = w + 0.16, py = h + 0.2, nx = Math.max(1, Math.floor(cw / px)), ny = Math.max(1, Math.floor(ch / py));
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const u = x + (i + 0.5) * px, v = y + (j + 0.5) * py;
        if (r() < 0.12 || !free(u, v, w, h)) continue;
        tiny.push([size, u, v, a, kind]);
      }
    }
    faces[side] = { ...face, sockets: socketsOn(side), tiny, margin };
  }
  const box = (o) => { const u = o.map((p) => p.x), v = o.map((p) => p.y); return [Math.min(...u) - (B.fold?.pad ?? 0), Math.min(...v), Math.max(...u), Math.max(...v)]; }, out = { outline, bounds: box(outline), faces, ring: frame, lower: { outline: lower, bounds: box(lower) } };
  cache.set(spec.id, out);
  return out;
}

/** The small board with the charge port as a phone of its own, so the same board builder and painter can be used. */
export const portBoard = (P, F = P.inside.portFlex, end = 'port') => ({ id: `${P.id}_${end}`, boardMaterial: `phone_${P.id}_${end}`, sides: {}, inside: {}, variants: P.variants, board: { ...F.board, sockets: F.sockets } });
/** A port on a small board of its own beside the other small board (portFlex.piece: { board, sockets }). */
export const portPiece = (P) => P.inside.portFlex.piece && portBoard(P, P.inside.portFlex.piece, 'port2');
/** A second board beside the main one, on a short cable (inside.side: { board, sockets }); it is the slot radio_board. */
export const sideBoard = (P) => P.inside.side && portBoard(P, P.inside.side, 'side');
export const allSockets = (P) => [...P.board.sockets, ...P.inside.portFlex.sockets, ...(P.inside.portFlex.piece?.sockets ?? []), ...(P.inside.side?.sockets ?? [])];
