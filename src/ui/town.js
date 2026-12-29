// The picture behind the night: Joe's street, drawn once in night colours and once in dawn colours, then cross-faded.
// Units are the 1600 x 900 view box. The houses stand on y = 780.
const BASE = 780;
const NIGHT = {
  farLit: '#c08f48', farDark: '#0f1a21', hills: ['#15262f', '#12212a', '#0f1c22'], bricks: ['#1f2a31', '#232c31', '#1c282d', '#262d33'],
  cornice: '#2c3a42', steeple: '#2a3942', roofFar: '#131e25', tower: '#22303a', tank: '#27363f',
  walls: ['#1a272d', '#1d2629', '#182829', '#1c252d'], line: '#00000038', roof: '#0e161b', shingle: '#1a252b', trim: '#2b3b43',
  door: '#10191d', glass: '#0f1c25', shine: '#24394a', brick: '#1c2023', tree: ['#0b1516', '#0f1c1c', '#142423'], bark: '#0b1112',
  lawn: '#0f1a18', path: '#1c2629', kerb: '#263236', road: '#0c1214', mark: '#2c3638', metal: '#0a1013',
};
const DAWN = {
  farLit: '#f0c58f', farDark: '#5f5a60', hills: ['#8f9c98', '#768a80', '#5d7567'], bricks: ['#a9796a', '#b58c76', '#96695f', '#bd9d85'],
  cornice: '#d8c6b0', steeple: '#e9dfd0', roofFar: '#5a5f69', tower: '#6b737a', tank: '#b9c0bf',
  walls: ['#7f9490', '#c4a888', '#a9786a', '#8b93a3'], line: '#00000024', roof: '#454850', shingle: '#5d5f67', trim: '#ece0cd',
  door: '#5d3f39', glass: '#6d7f8c', shine: '#f3c795', brick: '#85594c', tree: ['#314a40', '#40604f', '#5b7a5c'], bark: '#4a3b35',
  lawn: '#4f6c4f', path: '#b7aa99', kerb: '#cdc0ae', road: '#4b4f55', mark: '#d9c391', metal: '#3b3f45',
};

function random(seed) {
  return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
}
const rect = (x, y, w, h, fill, more = '') => `<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" fill="${fill}" ${more}/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const lines = (d, stroke, width = 1) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`;

/** Wooded hills. Each ridge is a soft curve with small treetops along it. */
function ridge(points, seed, trees, fill) {
  const r = random(seed);
  const height = (x) => { // smooth steps between the given heights
    const at = (x / 1600) * (points.length - 1), i = Math.min(points.length - 2, Math.max(0, Math.floor(at))), t = Math.min(1, Math.max(0, at - i));
    return points[i] + (points[i + 1] - points[i]) * t * t * (3 - 2 * t);
  };
  let d = 'M-20 800', tops = '';
  for (let x = -20; x <= 1620; x += 10) d += `L${x} ${height(x).toFixed(1)}`;
  for (let x = -14; x < 1620; x += trees * (0.5 + r() * 0.6)) {
    const y = height(x) + 5, w = trees * (0.45 + r() * 0.35), h = trees * (0.7 + r() * 1.1);
    tops += r() > 0.45
      ? `M${(x - w * 0.55).toFixed(1)} ${y.toFixed(1)}l${(w * 0.55).toFixed(1)} ${(-h * 1.25).toFixed(1)}l${(w * 0.55).toFixed(1)} ${(h * 1.25).toFixed(1)}z`
      : `M${(x - w).toFixed(1)} ${y.toFixed(1)}a${w.toFixed(1)} ${(h * 0.7).toFixed(1)} 0 0 1 ${(w * 2).toFixed(1)} 0z`;
  }
  return shape(`${d}V800z${tops}`, fill);
}

/** A brick main-street building, two to four storeys, with a cornice, arched windows and a shop front. */
function brickBuilding(x, w, storeys, colour, r, c) {
  const base = 712, h = storeys * 25 + 8, top = base - h, n = Math.max(2, Math.floor(w / 16)), gap = w / n;
  let out = rect(x, top, w, h + 40, colour) + rect(x - 2, top - 5, w + 4, 4, c.cornice) + rect(x, top - 1, w, 3, c.line);
  if (r() > 0.5) out += rect(x + w * 0.68, top - 16, 8, 12, colour) + rect(x + w * 0.68 - 1, top - 18, 10, 3, c.cornice);
  for (let s = 0; s < storeys - 1; s++) for (let i = 0; i < n; i++) {
    const wx = x + i * gap + gap / 2 - 3.5, wy = top + 9 + s * 25;
    out += `<path d="M${wx.toFixed(1)} ${wy + 14}v-11q3.5-5 7 0v11z" fill="${r() > 0.84 ? c.farLit : c.farDark}"/>` + rect(wx - 1.5, wy + 14, 10, 2, c.cornice);
  }
  return out + rect(x + 3, base - 21, w - 6, 5, c.cornice) + rect(x + 5, base - 15, w - 10, 16, c.farDark);
}

function church(x, c) {
  const wall = c.steeple;
  return rect(x + 20, 668, 74, 80, wall) + shape(`M${x + 14} 670L${x + 30} 636H${x + 88}L${x + 100} 670z`, c.roofFar)
    + [38, 56, 74].map((d) => `<path d="M${x + d} 702v-15q4.5-8 9 0v15z" fill="${c.farDark}"/>`).join('')
    + rect(x, 620, 26, 130, wall) + rect(x - 2, 618, 30, 4, c.cornice) + rect(x + 3, 598, 20, 20, wall) + `<path d="M${x + 9} 616v-9q4-6 8 0v9z" fill="${c.farDark}"/>`
    + rect(x + 1, 596, 24, 3, c.cornice) + shape(`M${x + 2} 597L${x + 13} 546L${x + 24} 597z`, c.roofFar) + rect(x + 12.3, 534, 1.6, 14, c.roofFar) + rect(x + 9, 538, 8, 1.6, c.roofFar);
}

function waterTower(x, c) {
  return lines(`M${x - 16} 672L${x - 11} 612M${x + 16} 672L${x + 11} 612M${x - 5} 672V612M${x + 5} 672V612`, c.tower, 2.4)
    + lines(`M${x - 14.5} 654L${x + 12.5} 632M${x + 14.5} 654L${x - 12.5} 632M${x - 14} 652H${x + 14}M${x - 12.5} 632H${x + 12.5}`, c.tower, 1.2)
    + rect(x - 21, 609, 42, 4, c.tower) + shape(`M${x - 18} 609v-26h36v26z`, c.tank) + rect(x - 18, 591, 36, 2, c.line) + rect(x - 18, 600, 36, 2, c.line) + rect(x + 7, 583, 11, 26, c.line)
    + shape(`M${x - 21} 584Q${x} 562 ${x + 21} 584z`, c.roofFar) + rect(x - 1, 564, 2, 9, c.roofFar);
}

/** Behind the street: a small upstate town among wooded hills (part-1-spec.md section 9, item 7). Nothing tall. */
function smallTown(c) {
  const r = random(41);
  let out = ridge([596, 560, 604, 632, 616, 590, 566, 600], 3, 9, c.hills[0]) + ridge([628, 652, 640, 668, 660, 636, 640, 616], 17, 13, c.hills[1]);
  out += waterTower(1246, c) + church(806, c);
  let i = 0;
  for (const [from, to] of [[318, 770], [905, 960], [1330, 1420]]) for (let x = from; x < to;) {
    const w = Math.min(40 + Math.round(r() * 34), to - x + 30);
    out += brickBuilding(x, w, 2 + Math.floor(r() * 2.7), c.bricks[i++ % c.bricks.length], r, c);
    x += w + (r() > 0.7 ? 12 : 1);
  }
  return out + ridge([700, 712, 706, 716, 710, 716, 708, 702], 29, 17, c.hills[2]);
}

/** A sash window with frame, sill, glazing bars and a diagonal reflection. */
function pane(x, y, w, h, c) {
  return rect(x - 4, y - 4, w + 8, h + 8, c.trim) + rect(x, y, w, h, c.glass)
    + shape(`M${x} ${y + h * 0.7}L${x + w * 0.75} ${y}H${x + w}V${y + h * 0.12}L${x + w * 0.1} ${y + h}H${x}z`, c.shine)
    + rect(x + w / 2 - 1, y, 2, h, c.trim) + rect(x, y + h / 2 - 1, w, 2, c.trim) + rect(x - 7, y + h + 4, w + 14, 4, c.trim);
}
function door(x, c) {
  return rect(x - 5, BASE - 79, 46, 79, c.trim) + rect(x, BASE - 74, 36, 74, c.door)
    + [0, 1].map((i) => rect(x + 5 + i * 14.5, BASE - 68, 11.5, 22, i ? c.shine : c.glass) + rect(x + 5 + i * 14.5, BASE - 38, 11.5, 28, c.line)).join('')
    + `<circle cx="${x + 31}" cy="${BASE - 40}" r="1.8" fill="${c.trim}"/>` + rect(x - 14, BASE - 6, 64, 6, c.kerb);
}
function boards(x, top, w, c) {
  let d = '';
  for (let y = top + 9; y < BASE - 8; y += 9) d += `M${x} ${y}h${w}`;
  return lines(d, c.line) + rect(x, BASE - 8, w, 8, c.brick);
}
function chimney(x, top, h, c) {
  let d = '';
  for (let y = 8; y < h; y += 8) d += `M${x} ${top + y}h22`;
  return rect(x, top, 22, h, c.brick) + lines(d, c.line) + rect(x - 3, top - 6, 28, 7, c.roof) + rect(x + 6, top - 15, 10, 9, c.metal);
}
/** Overlapping rows of shingles between two slanted edges. */
function shingles(x1, x2, top, bottom, slant, c) {
  let d = '';
  for (let y = top + 9, row = 0; y < bottom; y += 9, row++) {
    const inset = slant * (1 - (y - top) / (bottom - top));
    d += `M${x1 + inset} ${y}H${x2 - inset}`;
    for (let x = x1 + inset + 8 + (row % 2) * 8; x < x2 - inset; x += 16) d += `M${x} ${y}v-7`;
  }
  return lines(d, c.shingle);
}

/** Gable end facing the street. */
function gabled(x, w, wall, pitch, colour, c, { doorAt, windows, stack }) {
  const top = BASE - wall, mid = x + w / 2, slope = pitch / (w / 2);
  let out = chimney(x + w * stack, top - pitch * 0.95, pitch * 0.9, c);
  out += shape(`M${x} ${BASE}V${top}L${mid} ${top - pitch}L${x + w} ${top}V${BASE}z`, colour) + boards(x, top, w, c);
  let gable = '';
  for (let y = 9; y < pitch - 10; y += 9) gable += `M${x + y / slope} ${top - y}H${x + w - y / slope}`;
  out += lines(`${gable}M${x} ${top}h${w}`, c.line);
  const eave = (drop, fill) => shape(`M${x - 20} ${top + 20 * slope - drop}L${mid} ${top - pitch - drop}L${x + w + 20} ${top + 20 * slope - drop}v8L${mid} ${top - pitch + 8 - drop}L${x - 20} ${top + 20 * slope + 8 - drop}z`, fill);
  out += eave(0, c.trim) + eave(7, c.roof) + eave(11, c.roof);
  out += pane(mid - 14, top - pitch * 0.45, 28, 30, c) + door(x + w * doorAt - 18, c);
  return out + windows.map((at) => pane(x + w * at - 20, top + 24, 40, 44, c)).join('');
}

/** Roof slope facing the street, with dormers and a porch: Joe's house. */
function longHouse(x, w, wall, colour, c) {
  const top = BASE - wall, ridge = top - 92;
  let out = chimney(x + w * 0.8, ridge - 26, 60, c) + rect(x, top, w, wall, colour) + boards(x, top, w, c);
  out += shape(`M${x - 18} ${top + 4}L${x + 22} ${ridge}H${x + w - 22}L${x + w + 18} ${top + 4}z`, c.roof) + shingles(x - 18, x + w + 18, ridge, top, 40, c);
  out += rect(x - 20, top + 2, w + 40, 6, c.trim) + rect(x + 18, ridge - 3, w - 36, 5, c.metal);
  for (const at of [0.25, 0.68]) {
    const d = x + w * at;
    out += rect(d - 23, top - 62, 46, 48, colour) + pane(d - 13, top - 54, 26, 32, c)
      + shape(`M${d - 31} ${top - 58}L${d} ${top - 84}L${d + 31} ${top - 58}z`, c.roof) + lines(`M${d - 31} ${top - 58}L${d} ${top - 84}L${d + 31} ${top - 58}`, c.trim, 3);
  }
  const px = x + w * 0.5 - 52;
  out += pane(x + 26, top + 24, 44, 46, c) + pane(x + w - 70, top + 24, 44, 46, c) + door(x + w * 0.5 - 18, c);
  out += shape(`M${px - 10} ${top + 22}L${px + 8} ${top + 4}h88l18 18z`, c.roof) + rect(px - 10, top + 22, 124, 5, c.trim);
  return out + [0, 98].map((dx) => rect(px + dx, top + 27, 6, wall - 27, c.trim)).join('') + rect(px - 8, BASE - 6, 120, 6, c.kerb);
}

function garage(x, w, colour, c) {
  const top = 684, dx = x + 18, dw = w - 36;
  let out = rect(x, top, w, BASE - top, colour) + boards(x, top, w, c);
  out += shape(`M${x} ${top + 4}L${x} ${top - 38}H${x + w - 16}L${x + w + 14} ${top + 4}z`, c.roof) + shingles(x, x + w + 6, top - 38, top, 6, c) + rect(x, top + 2, w + 16, 6, c.trim);
  out += rect(dx - 5, 703, dw + 10, BASE - 703, c.trim) + rect(dx, 708, dw, BASE - 708, c.door);
  const pw = (dw - 30) / 4;
  for (let row = 0; row < 4; row++) for (let i = 0; i < 4; i++) {
    const at = [dx + 6 + i * (pw + 6), 712 + row * 17, pw, 12];
    out += row ? rect(...at, c.line) : rect(...at, c.glass) + rect(at[0], at[1], at[2], 5, c.shine);
  }
  return out + rect(x + w / 2 - 6, 690, 12, 4, c.metal) + shape(`M${x + w / 2 - 9} 698l4-6h10l4 6z`, c.metal);
}

function tree(x, s, seed, c) {
  const r = random(seed), y = BASE + 6;
  let out = shape(`M${x - 6 * s} ${y}L${x - 3 * s} ${y - 62 * s}h${6 * s}L${x + 6 * s} ${y}z`, c.bark);
  // Three layers of leaves, each smaller and lighter, shifted towards the light on the left.
  [[34, 46, 21], [26, 36, 13], [18, 25, 7]].forEach(([count, spread, size], layer) => {
    for (let i = 0; i < count; i++) {
      const a = i * 2.4, d = Math.sqrt((i + 0.5) / count) * spread;
      const cx = x + (Math.cos(a) * d - layer * 7) * s, cy = y + (-92 + Math.sin(a) * d * 0.95 - layer * 7) * s;
      out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${((size * (0.7 + r() * 0.5)) * s).toFixed(1)}" fill="${c.tree[layer]}"/>`;
    }
  });
  return out;
}
function hedge(x, w, c) {
  const r = random(Math.round(x) + 3);
  let out = '';
  for (let i = 0; i < w; i += 9) out += `<circle cx="${x + i}" cy="${BASE - 7 - r() * 5}" r="${(9 + r() * 4).toFixed(1)}" fill="${c.tree[i % 2]}"/>`;
  return out;
}

function pole(x, c) {
  return shape(`M${x - 4} 808L${x - 2.5} 520h5L${x + 4} 808z`, c.metal) + rect(x - 34, 540, 68, 5, c.metal) + lines(`M${x - 22} 545L${x} 566L${x + 22} 545`, c.metal, 2)
    + [-30, -16, 16, 30].map((d) => rect(x + d - 2, 532, 4, 8, c.metal)).join('') + rect(x + 4, 572, 13, 26, c.metal, 'rx="3"');
}
const cables = (a, b, c) => lines([-30, -16, 16, 30].map((d, i) => `M${a + d} 532Q${(a + b) / 2 + d} ${572 + i * 5} ${b + d} 532`).join(''), c.metal, 1.3);

function mailbox(x, c) {
  return rect(x - 2, 766, 4, 30, c.metal) + shape(`M${x - 13} 768v-9a7 7 0 0 1 7-7h19v16z`, c.trim) + rect(x + 5, 746, 2, 10, c.farLit) + rect(x + 5, 746, 7, 4, c.farLit);
}

function street(c) {
  const [sage, sand, clay, blue] = c.walls;
  let out = rect(-10, BASE - 6, 1620, 60, c.lawn);
  out += tree(415, 1.15, 11, c) + tree(865, 1.0, 23, c) + tree(1352, 1.3, 31, c);
  out += gabled(92, 216, 102, 84, sand, c, { doorAt: 0.75, windows: [0.27], stack: 0.12 });
  out += gabled(478, 226, 96, 74, clay, c, { doorAt: 0.25, windows: [0.68], stack: 0.72 });
  out += gabled(1412, 230, 108, 90, blue, c, { doorAt: 0.5, windows: [0.19, 0.81], stack: 0.7 });
  out += garage(1172, 142, sage, c) + longHouse(934, 238, 112, sage, c);
  out += hedge(98, 62, c) + hedge(590, 104, c) + hedge(946, 56, c) + hedge(1112, 52, c) + hedge(1420, 60, c) + hedge(1570, 40, c);
  // Paths, drive, pavement, kerb and road.
  const path = (x, w) => shape(`M${x} ${BASE}h${w}l${w * 0.18} 34h${-w * 1.36}z`, c.path);
  out += path(238, 32) + path(520, 32) + path(1037, 32) + path(1510, 32) + path(1186, 114);
  let slabs = '';
  for (let x = -30; x < 1640; x += 54) slabs += `M${x} 832l6-18`;
  out += rect(-10, 814, 1620, 18, c.path) + lines(slabs, c.line, 1.5) + rect(-10, 832, 1620, 7, c.kerb) + rect(-10, 839, 1620, 70, c.road);
  for (let x = 20; x < 1600; x += 130) out += shape(`M${x} 872h62l-3 6h-62z`, c.mark);
  for (let x = 716; x < 822; x += 13) out += shape(`M${x} ${BASE + 6}v-44l4.5-6 4.5 6v44z`, c.trim);
  out += rect(712, BASE - 28, 112, 4, c.trim) + rect(712, BASE - 9, 112, 4, c.trim);
  out += cables(-260, 336, c) + cables(336, 900, c) + cables(900, 1386, c) + cables(1386, 1900, c) + pole(336, c) + pole(900, c) + pole(1386, c);
  return out + tree(18, 1.45, 5, c) + mailbox(298, c) + mailbox(1100, c) + mailbox(560, c);
}

/** Everything behind the night clock, back to front. The motion is in ui.css. */
export function town() {
  const r = random(7);
  let stars = '';
  for (let i = 0; i < 170; i++) {
    const y = r() ** 1.4 * 560;
    stars += `<circle cx="${(r() * 1600).toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.6 + r() ** 4 * 1.5).toFixed(1)}" opacity="${(0.35 + r() * 0.65).toFixed(2)}"/>`;
  }
  const svg = (className, inside) => `<svg class="${className}" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${inside}</svg>`;
  // The light in Joe's garage is the last one on the street to go out.
  const pw = (106 - 30) / 4;
  const lamp = shape('M1190 780h106l34 52h-176z', '#f2a93b2b') + [0, 1, 2, 3].map((i) => rect(1196 + i * (pw + 6), 712, pw, 12, '#ffd083')).join('');
  return `<div class="sky-night"></div>${svg('stars', `<g fill="#e6f0f5">${stars}</g>`)}
    <div class="moon"><svg viewBox="-60 -60 220 220" aria-hidden="true">
      <defs><radialGradient id="moon-glow"><stop offset=".4" stop-color="#dfeaf0" stop-opacity=".32"/><stop offset=".65" stop-color="#dfeaf0" stop-opacity=".09"/><stop offset="1" stop-color="#dfeaf0" stop-opacity="0"/></radialGradient>
      <radialGradient id="moon-face" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#fbfbf2"/><stop offset="1" stop-color="#c9d0cc"/></radialGradient></defs>
      <circle cx="50" cy="50" r="110" fill="url(#moon-glow)"/><circle cx="50" cy="50" r="46" fill="url(#moon-face)"/>
      <g fill="#aab4b3" opacity=".5"><path d="M24 34q8-12 22-9t10 14-12 10-14 6-6-21z"/><path d="M58 48q14-6 22 5t-3 20-18 3-11-14 10-14z"/><path d="M28 62q8-2 12 6t-4 10-12-6 4-10z"/><circle cx="64" cy="26" r="5"/><circle cx="52" cy="83" r="4"/><circle cx="18" cy="52" r="3"/><circle cx="80" cy="38" r="2.5"/></g></svg></div>
    ${svg('town', smallTown(NIGHT) + street(NIGHT))}${svg('lamp', lamp)}
    <div class="dawn"><div class="sun"></div>${svg('town', smallTown(DAWN) + street(DAWN))}</div>`;
}
