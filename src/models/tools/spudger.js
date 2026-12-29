// Starting kit: black nylon pry tool. Data: spudger.parts.js
import { Mesh } from '../geometry.js';
import { BASIS, skin } from './shapes.js';
import { SPUDGER } from './spudger.parts.js';

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

// Cross-section w x h with rounded corners. Same number of points every time; the first and last halves mirror each other.
function section(w, h, r, across) {
  r = Math.min(r, w / 2 * 0.98, h / 2 * 0.98);
  const quarter = [], n = 5;
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; quarter.push([w / 2 - r + r * Math.cos(a), h / 2 - r + r * Math.sin(a)]); }
  const run = w / 2 - r, top = [...quarter];
  for (let i = 1; i < across; i++) top.push([run - 2 * run * i / across, h / 2]);
  top.push(...quarter.toReversed().map(([x, y]) => [-x, y]));
  return [...top, ...top.toReversed().map(([x, y]) => [x, -y])];
}

export function buildSpudger(wear = 'new') {
  const w = SPUDGER.wearStates.indexOf(wear), L = SPUDGER.length, nicks = SPUDGER.nicks[wear];
  if (w < 0) throw new Error(`unknown wear state ${wear}`);
  const hs = [], span = (a, b, step) => { for (let s = a; s < b - 1e-6; s += step) hs.push(s); };
  span(0, 0.12, 0.04); span(0.12, 1.4, 0.22); span(1.4, 5, 0.6); span(5, 40, 1.75); span(40, 70, 7.5);
  span(70, 74.4, 0.4); span(74.4, 106, 5); span(106, 124, 1.5); span(124, L - 1, 0.45); span(L - 1, L, 0.12); hs.push(L);
  const corner = [0.7, 1, 1.4][w], across = 26;
  const rows = hs.map((s) => {
    // flat blade: thin wedge, hollow at first, rounded corners at the edge
    const thick = s < 8 ? mix(SPUDGER.blade.edgeMm + w * 0.08, 1.5, s / 8) : 1.5 + 4.1 * smooth(4, 42, s) * smooth(-30, 42, s);
    const c = s < corner ? corner - Math.sqrt(corner ** 2 - (corner - s) ** 2) : 0, bevel = s < 0.12 ? 0.12 - s : 0;
    // far end: narrows to a blunt point; the hook is a curved notch in its +x side
    const k = smooth(104, 128, s), end = L - s, tip = end < 0.8 ? Math.sqrt(Math.max(0, 1 - ((0.8 - end) / 0.8) ** 2)) : 1;
    let width = mix(8.4, 4.1, k), depth = mix(Math.min(thick, 5.6), 2.8, k), shift = 0;
    const p = smooth(129, L, s); width = mix(width, 1.7, p); depth = mix(depth, 1.3, p);
    const notch = 1.75 * Math.exp(-(((s - 131.8) / (s < 131.8 ? 1.9 : 1.0)) ** 2)); width -= notch; shift = -notch / 2;
    const mark = Math.abs(s - 72.2) < 2.2; // round ejector-pin mark from the mould, on the top face only
    const pts = section(Math.max(0.1, (width - 2 * c - bevel) * tip), Math.max(0.1, (depth - bevel) * tip), s < 45 ? Math.min(0.9, thick * 0.35) : 0.9 + smooth(45, 60, s) * 0.8, across);
    return pts.map(([x, y]) => {
      let z = s;
      for (const [nx, nw, nd] of nicks) if (s < 3.4) z += nd * Math.max(0, 1 - Math.abs((x - nx) / nw)) ** 0.8 * (1 - s / 3.4) ** 2;
      const rough = s < 1.5 && w ? 0.035 * w * Math.sin(x * 23.1 + 1.3) * Math.sin(x * 9.7) * (1 - s / 1.5) : 0;
      const pin = mark && y > 0 && Math.hypot(x, s - 72.2) < 1.9 ? -0.14 : 0;
      return [x + shift, y + (y > 0 ? pin : 0), z + rough];
    });
  });
  const mesh = new Mesh().setBasis(...BASIS.up);
  // local y points to -Z here, so the ejector mark ends up on the back
  skin(mesh, rows, { ends: 'strip', crease: 38 });
  // moulding seam: a hair-thin raised line down both sides
  for (const side of [1, -1]) {
    const line = []; for (let s = 44; s <= 103; s += 2.95) line.push(s);
    skin(mesh, line.map((s, i) => { const h = 0.09 * Math.min(1, i, line.length - 1 - i), x = side * 4.2; const q = [[x - side * 0.3, -0.12], [x + side * h, -0.03], [x + side * h, 0.03], [x - side * 0.3, 0.12]]; return (side > 0 ? q : q.toReversed()).map(([a, b]) => [a, b, s]); }), { crease: 30 });
  }
  return { name: 'Plastic pry tool', wear, parts: [mesh.setBasis().part('spudger', 'nylon_black')] };
}

// Live bending. rest = the part from buildSpudger. tipMm = how far the blade edge is pushed along +Z.
// Writes into out.positions / out.normals (same length arrays as rest), so the game can call it every frame.
export function bendSpudger(rest, tipMm, out, holdMm = SPUDGER.flex.holdMm) {
  const hold = holdMm / 1000, d = tipMm / 1000, P = rest.positions, N = rest.normals;
  for (let i = 0; i < P.length; i += 3) {
    const u = Math.max(0, (hold - P[i + 1]) / hold), z0 = d * (3 * u * u - u ** 3) / 2; // a beam held at one end, pushed at the other
    const a = Math.atan(d * (6 * u - 3 * u * u) / 2 / hold), c = Math.cos(a), s = Math.sin(a);
    const short = u ? 0.6 * d * d / hold * u ** 3 : 0; // the bent blade reaches slightly less far
    out.positions[i] = P[i]; out.normals[i] = N[i];
    out.positions[i + 1] = P[i + 1] + short + (u ? P[i + 2] * s : 0); out.positions[i + 2] = z0 + P[i + 2] * (u ? c : 1);
    out.normals[i + 1] = N[i + 1] * c + N[i + 2] * s; out.normals[i + 2] = N[i + 2] * c - N[i + 1] * s;
  }
  return out;
}
