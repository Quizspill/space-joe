// Makes the lighter version of a model (developer tool, too slow for the game: light.bake.mjs runs it once, light.js uses the
// result). It joins neighbouring corners (quadric edge collapse) as long as no corner ends up more than errorMm from the
// new surface and the shading turns by at most turnDeg. Corners only move onto existing ones, along hard edges and
// texture seams, so the result is a shorter triangle list over the SAME corners.
export const lighten = (model, errorMm = 0.2, turnDeg = 12) => ({ ...model, parts: model.parts.map((p) => lightPart(p, errorMm, turnDeg * Math.PI / 180)) });

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// Nearest place on a triangle: [distance, weight of b, weight of c] (Ericson, Real-Time Collision Detection)
export function toTriangle(p, a, b, c) {
  const ab = sub(b, a), ac = sub(c, a), ap = sub(p, a), d1 = dot(ab, ap), d2 = dot(ac, ap);
  const len = (v, w) => [Math.hypot(ap[0] - ab[0] * v - ac[0] * w, ap[1] - ab[1] * v - ac[1] * w, ap[2] - ab[2] * v - ac[2] * w), v, w];
  if (d1 <= 0 && d2 <= 0) return len(0, 0);
  const bp = sub(p, b), d3 = dot(ab, bp), d4 = dot(ac, bp); if (d3 >= 0 && d4 <= d3) return len(1, 0);
  const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) return len(d1 / (d1 - d3), 0);
  const cp = sub(p, c), d5 = dot(ab, cp), d6 = dot(ac, cp); if (d6 >= 0 && d5 <= d6) return len(0, 1);
  const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) return len(0, d2 / (d2 - d6));
  const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const w = (d4 - d3) / (d4 - d3 + d5 - d6); return len(1 - w, w); }
  const s = va + vb + vc; return len(vb / s, vc / s);
}

function lightPart(part, errorMm, maxTurn) {
  const { positions: P, normals: N } = part, count = P.length / 3, limit = errorMm ** 2;
  const weld = new Map(), id = new Uint32Array(count), pos = []; // id = place in space; several corners can share one place
  for (let i = 0; i < count; i++) {
    const q = [P[3 * i] * 1e3, P[3 * i + 1] * 1e3, P[3 * i + 2] * 1e3], k = q.map((v) => Math.round(v * 1e4)).join();
    if (!weld.has(k)) { weld.set(k, pos.length); pos.push(q); }
    id[i] = weld.get(k);
  }
  const normal = (a, b, c) => { // twice the area long
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2];
    return [uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx];
  };
  let tris = [];
  for (let f = 0; f < part.indices.length; f += 3) tris.push([...part.indices.subarray(f, f + 3)]);

  // quadric per place: summed squared distance to the planes round it, weighted by area
  const Q = pos.map(() => new Float64Array(11));
  for (const t of tris) {
    const [a, b, c] = t.map((i) => pos[id[i]]), g = normal(a, b, c), l = Math.hypot(...g);
    if (l < 1e-12) continue;
    const [x, y, z] = g.map((v) => v / l), d = -(x * a[0] + y * a[1] + z * a[2]);
    const q = [x * x, x * y, x * z, x * d, y * y, y * z, y * d, z * z, z * d, d * d, 1];
    for (const i of t) for (let k = 0; k < 11; k++) Q[id[i]][k] += q[k] * l;
  }
  const moved = new Float64Array(pos.length); // how far the surface may already be off round each place, mm
  const turned = new Float64Array(pos.length); // and how far its shading, radians
  const error = (a, b, [x, y, z]) => {
    const q = (k) => Q[a][k] + Q[b][k];
    return (q(0) * x * x + 2 * q(1) * x * y + 2 * q(2) * x * z + 2 * q(3) * x + q(4) * y * y + 2 * q(5) * y * z + 2 * q(6) * y + q(7) * z * z + 2 * q(8) * z + q(9)) / q(10);
  };

  for (let pass = 0; pass < 40; pass++) {
    const round = Array.from({ length: pos.length }, () => []), moves = [];
    tris.forEach((t, f) => t.forEach((i) => round[id[i]].push(f)));
    const ring = round.map((fs, u) => { const s = new Set(); for (const f of fs) for (const i of tris[f]) if (id[i] !== u) s.add(id[i]); return s; });
    ring.forEach((s, u) => { for (const v of s) { const e = error(u, v, pos[v]); if (e < limit) moves.push([e, u, v]); } });
    moves.sort((a, b) => a[0] - b[0]);
    const busy = new Uint8Array(pos.length), to = new Int32Array(count).fill(-1);
    let done = 0;
    for (const [, u, v] of moves) {
      if (busy[u] || busy[v]) continue;
      let shared = 0; for (const w of ring[u]) if (ring[v].has(w)) shared++;
      if (shared !== 2) continue; // would pinch the surface
      // every corner at u needs one partner at v on the same smooth, unbroken piece
      const pair = new Map(); let ok = true, off = Infinity, turn = 0; const best = new Map();
      for (const f of round[u]) { const t = tris[f], j = t.find((i) => id[i] === v); if (j !== undefined) { const i = t.find((k) => id[k] === u); if (pair.has(i) && pair.get(i) !== j) ok = false; pair.set(i, j); } }
      for (const f of round[u]) {
        if (!ok) break;
        const t = tris[f], i = t.find((k) => id[k] === u);
        if (!pair.has(i)) { ok = false; break; }
        if (t.some((k) => id[k] === v)) continue;
        const was = normal(...t.map((k) => pos[id[k]])), now = t.map((k) => (k === i ? pair.get(i) : k)), g = normal(...now.map((k) => pos[id[k]])), l = Math.hypot(...g);
        if (l < 1e-6 || was[0] * g[0] + was[1] * g[1] + was[2] * g[2] < 0.5 * l * Math.hypot(...was)) ok = false; // folds over
        for (const k of now) if (g[0] * N[3 * k] + g[1] * N[3 * k + 1] + g[2] * N[3 * k + 2] < 0.6 * l) ok = false; // shading would break
        const [d, wb, wc] = toTriangle(pos[u], ...now.map((k) => pos[id[k]]));
        off = Math.min(off, d);
        if (d < (best.get(i)?.[0] ?? Infinity)) best.set(i, [d, now, 1 - wb - wc, wb, wc]);
      }
      if (!ok || moved[u] + off > errorMm) continue;
      for (const [i, [, t, ...w]] of best) { // shading at the lost corner, before and after
        const n = [0, 1, 2].map((c) => t.reduce((s, k, j) => s + w[j] * N[3 * k + c], 0));
        turn = Math.max(turn, Math.acos(Math.min(1, dot(n, N.subarray(3 * i, 3 * i + 3)) / Math.hypot(...n))));
      }
      if (turned[u] + turn > maxTurn) continue;
      for (const w of ring[u]) { moved[w] = Math.max(moved[w], moved[u] + off); turned[w] = Math.max(turned[w], turned[u] + turn); } // the whole patch shifted, not only v
      for (const [i, j] of pair) to[i] = j;
      for (let k = 0; k < 11; k++) Q[v][k] += Q[u][k];
      busy[u] = busy[v] = 1; for (const w of ring[u]) busy[w] = 1;
      done++;
    }
    if (done < tris.length * 0.002) break;
    tris = tris.map((t) => t.map((i) => (to[i] < 0 ? i : to[i]))).filter(([a, b, c]) => id[a] !== id[b] && id[b] !== id[c] && id[c] !== id[a]);
  }

  return { ...part, indices: Uint32Array.from(tris.flat()) };
}
