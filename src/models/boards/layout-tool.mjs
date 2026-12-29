// Offline tool: places the small parts, routes the copper tracks and writes <id>.layout.js next to the design.
//   node src/models/boards/layout-tool.mjs squareLoop [more ids]
// The game never runs this; it only reads the result. Run it again after changing a design.
import { writeFileSync } from 'node:fs';
import { KINDS, itemPads } from '../components/footprints.js';
import { outlineOf, bounds } from './pcb.js';

const G = 0.125; // routing grid, mm
const WIDE = /^(VBAT|VBUS|VIN|VCC|VSYS|SPK|SPL|SPR|PVDD|BATP|SW|LX)/; // power and speaker nets get fat tracks
const inside = (o, x, y) => { let c = false; for (let i = 0, j = o.length - 1; i < o.length; j = i++) if ((o[i].y > y) !== (o[j].y > y) && x < (o[j].x - o[i].x) * (y - o[i].y) / (o[j].y - o[i].y) + o[i].x) c = !c; return c; };
const edgeDist = (o, x, y) => { let d = Infinity; for (let i = 0, j = o.length - 1; i < o.length; j = i++) { const ax = o[j].x, ay = o[j].y, dx = o[i].x - ax, dy = o[i].y - ay, l = dx * dx + dy * dy; const t = l ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l)) : 0; d = Math.min(d, Math.hypot(ax + t * dx - x, ay + t * dy - y)); } return d; };

export function layout(design) {
  const o = outlineOf(design), [x0, y0, x1, y1] = bounds(o), items = [], count = {};
  const nets = (s) => s.trim().split(/\s+/);
  // rooms are turned rectangles (4 corners), compared by separating axes
  const quad = (x, y, w, h, a = 0) => { const c = Math.cos(a * Math.PI / 180), q = Math.sin(a * Math.PI / 180); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [x + u * w / 2 * c - v * h / 2 * q, y + u * w / 2 * q + v * h / 2 * c]); };
  const padRooms = (it, m) => itemPads(it).map((p) => quad(p.x, p.y, p.w + m, p.h + m, p.a));
  // a kind with `open` middle (castellated edge) only needs room at its pads
  const court = (it) => { const K = KINDS[it.kind], [w, h, cx = 0, cy = 0] = K.court, a = (it.rot ?? 0) * Math.PI / 180, c = Math.cos(a), q = Math.sin(a); return K.open ? padRooms(it, 0.2) : [quad(it.x + it.side * (cx * c - cy * q), it.y + cx * q + cy * c, w, h, it.side * (it.rot ?? 0))]; };
  const apart = (a, b) => [0, 1].some((i) => { const n = [a[i + 1][0] - a[i][0], a[i + 1][1] - a[i][1]], on = (l) => l.map((p) => p[0] * n[0] + p[1] * n[1]), A = on(a), B = on(b); return Math.max(...A) <= Math.min(...B) + 1e-6 || Math.max(...B) <= Math.min(...A) + 1e-6; });
  const boxes = { 1: [], [-1]: [] }, hit = (a, b) => !apart(a, b) && !apart(b, a);
  const keep = [...design.holes.map((h) => { const r = (h.keep ?? (h.r ?? 1) + 1.1), w = h.slot ? h.slot[0] / 2 + 0.6 : r, v = h.slot ? h.slot[1] / 2 + 0.6 : r; return quad(h.x, h.y, 2 * w, 2 * v); }), ...(design.keepout ?? []).map(([a, b, c, d]) => quad((a + c) / 2, (b + d) / 2, c - a, d - b))];
  const put = (it) => {
    it.side ??= 1; it.rot ??= 0;
    if (!it.ref) { const p = KINDS[it.kind].prefix; count[p] = (count[p] ?? 0) + 1; while (items.some((q) => q.ref === p + count[p])) count[p]++; it.ref = p + count[p]; }
    boxes[it.side].push(...court(it));
    if (KINDS[it.kind].pads.some((p) => p.hole)) boxes[-it.side].push(...padRooms(it, 0.4));
    items.push(it);
  };
  for (const [ref, kind, x, y, rot, n, more = {}] of design.parts) put({ ref, kind, x, y, rot, nets: nets(n), ...more });
  const holesHit = items.flatMap((a, i) => items.slice(i + 1).filter((b) => a.side === b.side && court(a).some((p) => court(b).some((q) => hit(p, q)))).map((b) => `${a.ref}/${b.ref}`));
  if (holesHit.length) console.log(`  ${design.id}: overlapping rooms: ${holesHit.join(' ')}`);

  // small parts go to the free spot closest to the pin they serve
  let lost = 0;
  for (const [kind, near, n, more = {}] of design.near) {
    const [ref, pin] = near.split('.'), host = items.find((q) => q.ref === ref), side = more.side ?? host.side, P = nets(n);
    const idx = pin === undefined ? -1 : /^\d+$/.test(pin) ? +pin - 1 : host.nets.indexOf(pin), t = idx < 0 ? host : itemPads(host)[idx];
    if (!t) throw new Error(`${design.id}: no pin ${near}`);
    let best = null;
    for (let r = 0.5; r < 26 && !best; r += 0.5) for (let a = 0; a < 48; a++) {
      const x = Math.round((t.x + r * Math.cos(a / 48 * 6.2832)) / G) * G, y = Math.round((t.y + r * Math.sin(a / 48 * 6.2832)) / G) * G;
      for (const rot of [0, 90, 180, 270]) {
        const it = { kind, x, y, rot, side, nets: P }, [b] = court(it);
        if (boxes[side].some((q) => hit(b, q)) || keep.some((q) => hit(b, q))) continue;
        if (b.some(([u, v]) => !inside(o, u, v) || edgeDist(o, u, v) < 0.3)) continue;
        const pads = itemPads(it), own = P.indexOf(host.nets[idx]), d = own < 0 ? r : Math.hypot(pads[own].x - t.x, pads[own].y - t.y);
        if (!best || d < best.d) best = { ...it, d };
      }
    }
    if (!best) { lost++; continue; }
    delete best.d; delete more.side; if (Object.keys(more).length) best.opts = more;
    put(best);
  }

  // ---------- routing on two layers ----------
  const nx = Math.ceil((x1 - x0) / G) + 1, ny = Math.ceil((y1 - y0) / G) + 1, N = nx * ny, id = new Map([['', 0]]);
  const num = (n) => { if (!id.has(n)) id.set(n, id.size); return id.get(n); };
  const xy = (c) => [+(x0 + (c % nx) * G).toFixed(3), +(y0 + ((c / nx) | 0) * G).toFixed(3)];
  const hard = [new Int16Array(N), new Int16Array(N)]; // pads and edges: 0 free, n = only net n may pass, -1 = nobody
  const cells = (bx, f) => { for (let j = Math.max(0, Math.ceil((bx[1] - y0) / G)); j <= Math.min(ny - 1, (bx[3] - y0) / G); j++) for (let i = Math.max(0, Math.ceil((bx[0] - x0) / G)); i <= Math.min(nx - 1, (bx[2] - x0) / G); i++) f(j * nx + i); };
  const area = (l, bx, n, only = () => true) => cells(bx, (i) => { if (!only(...xy(i))) return; hard[l][i] = hard[l][i] === 0 || hard[l][i] === n ? n : -1; });
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * G, y = y0 + j * G; if (!inside(o, x, y) || edgeDist(o, x, y) < 0.35 || design.holes.some((h) => h.r && Math.hypot(h.x - x, h.y - y) < h.r + 0.4)) hard[0][j * nx + i] = hard[1][j * nx + i] = -1; }
  for (const q of design.keepout ?? []) for (const l of [0, 1]) area(l, q, -1);
  const pins = new Map();
  let unknown = 0;
  for (const it of items) itemPads(it).forEach((p, i) => {
    let n = it.nets[i] ?? 'GND';
    if (n === '-' || n === '') n = `nc${unknown++}`;
    const m = 0.14, A = (p.a || 0) * Math.PI / 180, c = Math.cos(A), q = Math.sin(A), Q = quad(p.x, p.y, p.w + 2 * m, p.h + 2 * m, p.a), bx = [0, 1].map((k) => Math.min(...Q.map((v) => v[k]))).concat([0, 1].map((k) => Math.max(...Q.map((v) => v[k])))), ls = p.side === 0 ? [0, 1] : [p.side > 0 ? 0 : 1];
    for (const l of ls) area(l, bx, num(n), p.a ? (x, y) => Math.abs((x - p.x) * c + (y - p.y) * q) <= p.w / 2 + m && Math.abs((y - p.y) * c - (x - p.x) * q) <= p.h / 2 + m : undefined);
    if (!n.startsWith('nc') && n !== 'GND') { if (!pins.has(n)) pins.set(n, []); pins.get(n).push({ x: p.x, y: p.y, ls }); }
  });
  const cell = (p) => Math.round((p.y - y0) / G) * nx + Math.round((p.x - x0) / G), D = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const span = (l) => { const xs = l.map((p) => p.x), ys = l.map((p) => p.y); return Math.max(...xs) - Math.min(...xs) + Math.max(...ys) - Math.min(...ys); };

  // Negotiated routing: every net takes its cheapest way, shared cells get dearer each round until nobody shares.
  const used = [new Uint8Array(N), new Uint8Array(N)], past = [new Float32Array(N), new Float32Array(N)];
  const cost = new Float32Array(2 * N), from = new Int32Array(2 * N), dirOf = new Int8Array(2 * N);
  let press = 1;
  const search = (srcs, goals, n) => {
    cost.fill(Infinity); from.fill(-1); dirOf.fill(-1);
    const heap = [], push = (f, s) => { let i = heap.length; heap.push([f, s]); while (i && heap[(i - 1) >> 1][0] > heap[i][0]) { const p = (i - 1) >> 1; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= heap[i][0]) break; [heap[i], heap[c]] = [heap[c], heap[i]]; i = c; } } return top; };
    const gx = goals.map((g) => [g % N % nx, Math.floor(g % N / nx)]), goal = new Set(goals);
    const h = (c) => { const i = c % nx, j = (c / nx) | 0; let m = Infinity; for (const [a, b] of gx) { const p = Math.abs(a - i), q = Math.abs(b - j); m = Math.min(m, Math.max(p, q) + 0.414 * Math.min(p, q)); } return m; };
    const free = (l, c) => hard[l][c] === 0 || hard[l][c] === n, toll = (l, c) => used[l][c] * press + past[l][c];
    for (const s of srcs) { cost[s] = 0; push(h(s % N), s); }
    while (heap.length) {
      const [f, s] = pop(), l = s >= N ? 1 : 0, c = s % N;
      if (goal.has(s)) return s;
      if (f > cost[s] + h(c) + 1e-3) continue;
      const i = c % nx, j = (c / nx) | 0;
      for (let d = 0; d < 8; d++) {
        const a = i + D[d][0], b = j + D[d][1];
        if (a < 1 || b < 1 || a >= nx - 1 || b >= ny - 1) continue;
        const e = b * nx + a, t = l * N + e;
        if (!free(l, e)) continue;
        const v = cost[s] + (d % 2 ? 1.414 : 1) + (dirOf[s] >= 0 && dirOf[s] !== d ? 0.6 : 0) + toll(l, e);
        if (v < cost[t]) { cost[t] = v; from[t] = s; dirOf[t] = d; push(v + h(e), t); }
      }
      let ok = i > 1 && j > 1 && i < nx - 2 && j < ny - 2, extra = 0;
      for (let q = -1; ok && q <= 1; q++) for (let p = -1; p <= 1; p++) { const e = c + q * nx + p; if (!free(0, e) || !free(1, e)) { ok = false; break; } extra += (toll(0, e) + toll(1, e)) / 6; }
      if (ok) { const t = (1 - l) * N + c, v = cost[s] + 14 + extra; if (v < cost[t]) { cost[t] = v; from[t] = s; dirOf[t] = -1; push(v + h(c), t); } }
    }
    return -1;
  };
  const list = [...pins].filter(([, l]) => l.length > 1).sort((a, b) => span(a[1]) - span(b[1])).map(([name, l]) => ({ name, l, n: num(name), claims: [], paths: [], lost: 0 }));
  const take = (net, d) => net.claims.forEach((s) => { used[s >= N ? 1 : 0][s % N] += d; });
  const routeNet = (net) => {
    const { l, n } = net, done = new Set(l[0].ls.map((q) => q * N + cell(l[0]))), todo = l.slice(1), set = new Set();
    net.paths = []; net.lost = 0;
    while (todo.length) {
      const goals = new Map(); todo.forEach((p) => p.ls.forEach((q) => goals.set(q * N + cell(p), p)));
      const end = search([...done], [...goals.keys()], n);
      if (end < 0) { net.lost = todo.length; break; }
      const path = []; for (let s = end; s >= 0; s = from[s]) path.push(s);
      net.paths.push(path); path.forEach((s) => done.add(s));
      const got = goals.get(end); got.ls.forEach((q) => done.add(q * N + cell(got))); todo.splice(todo.indexOf(got), 1);
      path.forEach((s, i) => { const layer = s >= N ? 1 : 0, via = i && (path[i - 1] >= N ? 1 : 0) !== layer, r = via ? 3 : 2; for (const m of via ? [0, 1] : [layer]) for (let q = -r; q <= r; q++) for (let p = -r; p <= r; p++) if (Math.abs(p * q) < r * r) set.add(m * N + (s % N) + q * nx + p); });
    }
    net.claims = [...set];
  };
  let dirty = list, rounds = 0;
  for (; rounds < 120 && dirty.length; rounds++) {
    for (const net of dirty) { take(net, -1); routeNet(net); take(net, 1); }
    // a net is in conflict where its own centre line lies inside another net's room
    dirty = list.filter((net) => { const mine = new Set(net.claims); let bad = false; for (const p of net.paths) for (const s of p) { const m = s >= N ? 1 : 0, c = s % N; if (used[m][c] - (mine.has(s) ? 1 : 0) > 0) { past[m][c] += 1.5; bad = true; } } return bad; });
    press = Math.min(12, press * 1.25);
  }
  const failed = [...dirty.map((n) => n.name), ...list.filter((n) => n.lost).map((n) => `${n.name}(closed in)`)], tracks = [], vias = [];
  for (const net of list) for (const path of net.paths) {
    let run = [];
    const w = WIDE.test(net.name) ? 0.4 : 0.18;
    const flush = () => { if (run.length > 1) tracks.push({ n: net.name, w, s: run.layer ? -1 : 1, p: run.filter((c, i) => i === 0 || i === run.length - 1 || run[i + 1] - c !== c - run[i - 1]).flatMap(xy) }); run = []; };
    for (const s of path) { const l = s >= N ? 1 : 0; if (run.length && run.layer !== l) { flush(); vias.push([...xy(s % N), net.name]); } run.push(s % N); run.layer = l; }
    flush();
  }
  const wires = list.reduce((s, n) => s + n.paths.length, 0), own = hard;
  for (const l of [0, 1]) for (let i = 0; i < N; i++) if (used[l][i] && !own[l][i]) own[l][i] = -1;
  // ground vias wherever both layers are free
  for (let j = 10; j < ny - 8; j += 20) for (let i = 10 + (j / 20 % 2 < 1 ? 0 : 12); i < nx - 8; i += 25) { const c = j * nx + i; let ok = true; for (let q = -3; ok && q <= 3; q++) for (let p = -3; p <= 3; p++) { const e = c + q * nx + p; if (![0, num('GND')].includes(own[0][e]) || own[1][e] !== 0) { ok = false; break; } } if (ok) vias.push([...xy(c), 'GND']); }
  console.log(`${design.id}: ${items.length} parts, ${wires} connections, ${failed.length} not routed ${failed.join(' ')}, ${rounds} rounds, ${lost} small parts without room, ${vias.length} vias`);
  return { items, tracks, vias };
}

for (const name of process.argv.slice(2)) {
  const { design } = await import(`./${name}.design.js`);
  for (const d of [design].flat()) {
    const r = layout(d), line = (a) => a.map((q) => `    ${JSON.stringify(q)},`).join('\n');
    writeFileSync(new URL(`./${d.id}.layout.js`, import.meta.url), `// Made by layout-tool.mjs from ${name}.design.js. Do not edit by hand.\n// tracks: n = net, w = width mm, s = side, p = x, y, x, y...; vias: x, y, net\nexport const layout = {\n  items: [\n${line(r.items)}\n  ],\n  tracks: [\n${line(r.tracks)}\n  ],\n  vias: ${JSON.stringify(r.vias)},\n};\n`);
  }
}
