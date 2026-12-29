// Circuit boards painted from their real layout data (src/models/boards), plus chip prints and every small component.
import { noise, fbm, scratches, fill, orm, normalTex, paint, smooth } from './tex.js';
import { FINE, FONT, moulded, paleplastic, deepplastic, weave, metal, rusted, lumps, paper, foam, hazy, cloth, once } from './surfaces.js';
import { outlineOf, bounds } from '../models/boards/pcb.js';
import { KINDS, itemPads } from '../models/components/footprints.js';
import { MARKS } from '../models/components/marks.js';
import { design as squareLoop } from '../models/boards/squareLoop.design.js';
import { layout as squareLoopLayout } from '../models/boards/squareLoop.layout.js';
import { design as nibble2 } from '../models/boards/nibble2.design.js';
import { layout as nibble2Layout } from '../models/boards/nibble2.layout.js';
import { layout as nibble2bLayout } from '../models/boards/nibble2b.layout.js';
import { design as puck } from '../models/boards/bigPuck.design.js';
import { layout as puckLayout } from '../models/boards/bigPuck.layout.js';
import { design as pint } from '../models/boards/loudbarPint.design.js';
import { layout as pintLayout } from '../models/boards/loudbarPint.layout.js';
import { layout as pintModuleLayout } from '../models/boards/loudbarPintModule.layout.js';
import { layout as pintStripLayout } from '../models/boards/loudbarPintStrip.layout.js';

const MASK = { green: [[17, 66, 36], [34, 104, 54]], blue: [[13, 38, 88], [24, 62, 132]], black: [[17, 18, 20], [33, 34, 36]] }; // over bare board, over copper

// The box each part needs on the board, in board space
const courts = (items) => items.map((it) => {
  const [cw, ch, cx = 0, cy = 0] = KINDS[it.kind].court, r = it.rot ?? 0, a = r * Math.PI / 180, turned = Math.round(r / 90) % 2 !== 0;
  return { x: it.x + (it.side ?? 1) * (cx * Math.cos(a) - cy * Math.sin(a)), y: it.y + cx * Math.sin(a) + cy * Math.cos(a), w: turned ? ch : cw, h: turned ? cw : ch };
});

function boardFace(design, layout, side) {
  const [x0, y0, x1, y1] = bounds(outlineOf(design)), w = x1 - x0, h = y1 - y0, dense = side > 0 ? 24 : 12, near = (mm) => 2 ** Math.round(Math.log2(mm * dense)), W = near(w), H = near(h);
  // The bottom is seen from behind, so its x runs the other way; words are still drawn the right way round.
  const px = (x) => (side > 0 ? x - x0 : x1 - x), py = (y) => y1 - y, items = layout.items;
  const trace = (c, p, width) => { c.lineWidth = width; c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(px(p[i]), py(p[i + 1])); c.stroke(); };
  const pads = items.flatMap((it) => itemPads(it).map((p, i) => ({ ...p, net: it.nets?.[i] ?? '' }))).filter((p) => p.side === 0 || p.side === side);
  const padShape = (c, p, grow) => { c.save(); c.translate(px(p.x), py(p.y)); c.rotate(-side * p.a * Math.PI / 180); const a = p.w + grow, b = p.h + grow; c.beginPath(); c.roundRect(-a / 2, -b / 2, a, b, p.hole ? Math.min(a, b) / 2 : 0.06 + grow / 3); c.fill(); c.restore(); };
  const copper = paint(W, H, w, h, (c) => { // red = copper under the mask, blue = plated hole
    c.lineCap = c.lineJoin = 'round'; c.fillStyle = 'rgb(200,0,0)'; c.fillRect(0.5, 0.5, w - 1, h - 1);
    c.fillStyle = c.strokeStyle = '#000';
    for (const [a, b, d, e] of design.keepout ?? []) c.fillRect(Math.min(px(a), px(d)), py(e), d - a, e - b);
    const mine = layout.tracks.filter((t) => t.s === side), signal = (n) => n !== 'GND' && n !== 'AGND';
    for (const t of mine) if (signal(t.n)) trace(c, t.p, t.w + 0.42);
    for (const p of pads) if (signal(p.net)) padShape(c, p, 0.42);
    for (const [x, y, n] of layout.vias) if (signal(n)) { c.beginPath(); c.arc(px(x), py(y), 0.52, 0, 7); c.fill(); }
    for (const q of design.holes) { c.beginPath(); c.arc(px(q.x), py(q.y), (q.r ?? 1) + 0.5, 0, 7); c.fill(); }
    c.strokeStyle = c.fillStyle = '#f00';
    for (const t of mine) trace(c, t.p, t.w);
    if (design.antenna?.side === side) { c.lineCap = 'butt'; c.lineJoin = 'miter'; trace(c, design.antenna.p, design.antenna.w); }
    for (const [x, y] of layout.vias) { c.fillStyle = '#f00'; c.beginPath(); c.arc(px(x), py(y), 0.3, 0, 7); c.fill(); c.fillStyle = '#f0f'; c.beginPath(); c.arc(px(x), py(y), 0.14, 0, 7); c.fill(); }
  });
  const top = paint(W, H, w, h, (c) => { // green = bare tinned pad, red = white ink, blue = flux left by hand soldering
    c.strokeStyle = c.fillStyle = '#f00'; c.lineWidth = 0.15; c.textAlign = 'center'; c.textBaseline = 'middle';
    const mine = items.filter((it) => (it.side ?? 1) === side), places = courts(mine), taken = places.map(({ x, y, w: a, h: b }) => [px(x) - a / 2, py(y) - b / 2, px(x) + a / 2, py(y) + b / 2]);
    for (const q of design.holes) taken.push([px(q.x) - q.r - 0.5, py(q.y) - q.r - 0.5, px(q.x) + q.r + 0.5, py(q.y) + q.r + 0.5]);
    for (const q of design.keepout ?? []) if (design.antenna?.side === side) taken.push([Math.min(px(q[0]), px(q[2])), py(q[3]), Math.max(px(q[0]), px(q[2])), py(q[1])]);
    for (const p of pads) { const a = (p.w + p.h) / 4 + Math.abs(p.w - p.h) / 4; taken.push([px(p.x) - a, py(p.y) - a, px(p.x) + a, py(p.y) + a]); }
    // Words go only where no part, hole or other word is; a name with no room is left off, as on real crowded boards.
    const write = (t, size, spots) => { const a = size * 0.42 * t.length, b = size * 0.55, at = spots.find(([x, y]) => onBoard(x0 + (side > 0 ? x - a : w - x - a), y1 - y - b, x0 + (side > 0 ? x + a : w - x + a), y1 - y + b) && !taken.some((q) => x - a < q[2] && x + a > q[0] && y - b < q[3] && y + b > q[1])); if (!at) return false; taken.push([at[0] - a, at[1] - b, at[0] + a, at[1] + b]); c.font = `600 ${size / 0.72}px ${FONT}`; c.fillText(t, ...at, a * 2); return true; };
    const outline = outlineOf(design), inside = (x, y) => outline.reduce((k, p, i) => { const q = outline[(i + 1) % outline.length]; return (p.y > y) !== (q.y > y) && x < (q.x - p.x) * (y - p.y) / (q.y - p.y) + p.x ? !k : k; }, false), onBoard = (a, b, d, e) => Array.from({ length: 13 }, (_, i) => a + (d - a) * i / 12).every((x) => inside(x, b) && inside(x, e));
    const grid = []; for (let y = 1; y < h; y += 0.5) for (let x = 1; x < w; x += 0.5) grid.push([x, y]);
    design.print.forEach((t) => [1.5, 1.1].some((size) => write(t, size, grid)));
    mine.forEach((it, i) => {
      const { x, y, w: bw, h: bh } = places[i], own = KINDS[it.kind].own, size = own ? 0.95 : 0.55, a = bw / 2 + size * 0.42 * it.ref.length + 0.1, b = bh / 2 + size * 0.55 + 0.1;
      if (own) { c.strokeRect(px(x) - bw / 2, py(y) - bh / 2, bw, bh); const p = itemPads(it)[0]; c.beginPath(); c.arc(px(p.x) + (p.x < it.x === side > 0 ? -1 : 1) * (p.w / 2 + 0.35), py(p.y), 0.2, 0, 7); c.fill(); } // dot = pin 1
      write(it.ref, size, [[0, -b], [0, b], [-a, 0], [a, 0], [-bw / 4, -b], [bw / 4, -b], [-bw / 4, b], [bw / 4, b]].map(([u, v]) => [px(x) + u, py(y) + v]));
    });
    c.fillStyle = '#000'; for (const p of pads) padShape(c, p, 0.16);
    c.globalCompositeOperation = 'lighter';
    c.fillStyle = '#0f0'; for (const p of pads) padShape(c, p, 0.05);
    for (const p of pads) if (p.hole || p.w * p.h > 3.5) { const g = c.createRadialGradient(px(p.x), py(p.y), p.w * 0.3, px(p.x), py(p.y), p.w * 0.5 + 1.3); g.addColorStop(0, 'rgba(0,0,255,.8)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(px(p.x) - 4, py(p.y) - 4, 8, 8); }
  });
  const fine = noise(512, 512, 341), dust = fbm(512, 5, 4, 342), hair = scratches(512, 40, 60, 343), at = (x, y) => (y & 511) * 512 + (x & 511), [bare, over] = MASK[design.mask];
  const small = (a, k, x, y) => a[((y * 2) * W + x * 2) * 4 + k] / 255, hw = W / 2, hh = H / 2;
  const height = new Float32Array(hw * hh).map((_, i) => { const x = i % hw, y = (i / hw) | 0; return small(copper, 0, x, y) * 1.5 + small(top, 0, x, y) * 0.8 - small(copper, 2, x, y) * 1.2 + fine[at(x, y)] * 0.05; });
  return {
    baseColor: [1, 1, 1, 1], metallic: 1, roughness: 1, normalScale: 0.5,
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => {
      const p = i * 4, cu = copper[p] / 255, hole = copper[p + 2] / 255 * (1 - 0.35), ink = top[p] / 255 * 0.94, pad = top[p + 1] / 255, flux = top[p + 2] / 255, n = fine[at(x, y)] * 2.5 + smooth(0, 0.8, dust[at(x >> 1, y >> 1)]) * 9 + hair[at(x, y)] * 16;
      for (let k = 0; k < 3; k++) { let v = bare[k] + (over[k] - bare[k]) * cu; v *= 1 - hole * 0.6; v += flux * [26, 17, 2][k]; v += ([228, 228, 220][k] - v) * ink; c[k] = v + ([206, 203, 194][k] - v) * pad + n; }
    }),
    ormMap: orm(hw, hh, 'clamp', (i, x, y, c) => { const pad = small(top, 1, x, y), ink = small(top, 0, x, y), n = at(x, y); c[0] = 1; c[1] = 0.36 + ink * 0.35 + fine[n] * 0.02 + smooth(0, 0.8, dust[n]) * 0.2 - pad * 0.02 - small(top, 2, x, y) * 0.12; c[2] = pad; }),
    normalMap: normalTex(height, hw, hh, 0.7, 'clamp'),
  };
}

// 8 x 8 atlases of prints on component tops; cell 0 is blank. ink and body: sRGB values.
function marks(id, S, body, ink, draw, rest) {
  const px = paint(S, S, 8, 8, (c) => { c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; MARKS[id].forEach((m, i) => { if (!m) return; c.save(); c.translate(i % 8 + 0.5, 7.5 - (i >> 3)); draw(c, [m].flat()); c.restore(); }); });
  const n = noise(512, 512, 351), cloud = fbm(512, 24, 3, 352), at = (x, y) => (y & 511) * 512 + (x & 511);
  const m = moulded();
  return { baseColor: [1, 1, 1, 1], metallic: 0, roughness: 0.7, ormMap: m.ormMap, normalMap: m.normalMap, normalScale: FINE,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const k = px[i * 4] / 255 * (0.85 + cloud[at(x, y)] * 0.2), t = n[at(x, y)] * 3 + cloud[at(x, y)] * 4; for (let q = 0; q < 3; q++) c[q] = body[q] + t + (ink[q] - body[q]) * k; }), ...rest };
}
const lines = (size, step) => (c, m) => { c.font = `600 ${size / 0.72}px ${FONT}`; m.forEach((t, i) => c.fillText(t, 0, (i - (m.length - 1) / 2) * step, 0.72)); };
const capPrint = (c, m) => { c.beginPath(); c.arc(0, 0, 0.4, 2.2, 4.08); c.fill(); c.font = `600 ${0.14 / 0.72}px ${FONT}`; m.forEach((t, i) => c.fillText(t, 0.08, (i - 1) * 0.19, 0.5)); }; // black half-moon = minus side

function sleevePrint() { // cap sleeve, 0..1 once around
  const px = paint(256, 256, 20, 20, (c) => { c.fillStyle = '#fff'; c.fillRect(1.5, 0, 3.4, 20); c.fillStyle = '#000'; for (const y of [4, 10, 16]) c.fillRect(2.5, y, 1.4, 0.5); c.fillStyle = '#fff'; c.translate(12, 10); c.rotate(-Math.PI / 2); c.textAlign = 'center'; c.font = `600 2.6px ${FONT}`; c.fillText('220µF 10V', 0, 0, 17); c.font = `500 1.8px ${FONT}`; c.fillText('105°C', 0, 3); });
  const m = moulded(), n = noise(256, 256, 361);
  return { baseColor: [1, 1, 1, 1], metallic: 0, roughness: 0.45, ormMap: m.ormMap, normalMap: m.normalMap, normalScale: FINE * 0.5, baseColorMap: fill(256, 256, 'srgb', 'repeat', (i, x, y, c) => { const k = px[i * 4] / 255; for (let q = 0; q < 3; q++) c[q] = 24 + n[i] * 2 + k * 168; }) };
}

// Cell wraps. Pouch layout: u 0..0.5 = free face, 0.5..1 = the face that is stuck down.
function pouchWrap(foilLook) {
  const W = 1024, H = 512, blue = !foilLook;
  const px = paint(W, H, 88, 44, (c) => {
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `700 4.6px ${FONT}`; c.fillText('Li-Po   3.7 V', 22, 14); c.font = `500 2.5px ${FONT}`; c.fillText('RECHARGEABLE CELL', 22, 19); c.fillText('DO NOT PUNCTURE, BEND OR HEAT', 22, 32, 36); c.fillText('CHARGE 4.2 V MAX', 22, 36);
    c.fillText('−', 41, 9); c.fillText('+', 41, 36); c.font = `500 2.2px ${FONT}`; c.fillText('18 05 21  A3', 66, 24);
  });
  const wrinkle = fbm(512, 7, 5, blue ? 371 : 375), hair = scratches(512, 70, 90, 372), fine = noise(512, 512, 373), at = (x, y) => (y >> 1) * 512 + (x >> 1);
  const body = blue ? [30, 92, 168] : [203, 204, 206], ink = blue ? [232, 236, 240] : [44, 46, 54];
  return {
    baseColor: [1, 1, 1, 1], metallic: blue ? 0 : 1, roughness: blue ? 0.4 : 0.5, normalScale: 0.6,
    baseColorMap: fill(W, H, 'srgb', 'repeat', (i, x, y, c) => { const k = px[i * 4] / 255 * 0.9, n = wrinkle[at(x, y)] * 7 + fine[at(x, y)] * 2 + hair[at(x, y)] * (blue ? 30 : -14); for (let q = 0; q < 3; q++) c[q] = body[q] + n + (ink[q] - body[q]) * k; }),
    ormMap: orm(512, 256, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.72 + wrinkle[i] * 0.18 + hair[i] * 0.2 + fine[i] * 0.04; c[2] = blue ? 0 : 1 - px[(y * 2 * W + x * 2) * 4] / 255; }),
    normalMap: normalTex(new Float32Array(512 * 256).map((_, i) => wrinkle[i] * 5 + fine[i] * 0.12 - hair[i] * 0.4), 512, 256, 0.5),
  };
}

const wires = { red: [0.5, 0.013, 0.012], black: [0.012, 0.012, 0.013], white: [0.78, 0.77, 0.72], yellow: [0.78, 0.5, 0.02], blue: [0.02, 0.09, 0.42], green: [0.02, 0.24, 0.07] };
const fr4 = () => ({ ...weave(), baseColor: [0.42, 0.4, 0.2, 1], metallic: 0, roughness: 0.75, normalScale: 0.12, uvScale: [8, 8] }); // glass threads under clear resin
const board = (id, design, layout) => ({ [`${id}_top`]: () => boardFace(design, layout, 1), [`${id}_bottom`]: () => boardFace(design, layout, -1) });
const white = lumps.bind(null, [176, 186, 178], [238, 240, 232]), green = lumps.bind(null, [66, 140, 122], [150, 196, 172]);
export const crusts = { white: once(() => white(381)), green: once(() => green(384)) };

export const BOARDS = {
  ...board('pcb_square_loop', squareLoop, squareLoopLayout), ...board('pcb_nibble2', nibble2[0], nibble2Layout), ...board('pcb_nibble2b', nibble2[1], nibble2bLayout),
  ...board('pcb_big_puck', puck, puckLayout), ...board('pcb_loudbar_pint', pint[0], pintLayout), ...board('pcb_loudbar_pint_module', pint[1], pintModuleLayout), ...board('pcb_loudbar_pint_strip', pint[2], pintStripLayout),
  pcb_fr4: fr4, mask_green: () => paleplastic([0.012, 0.09, 0.03], 0.42, 0.3),
  ic_epoxy: () => marks('ic_epoxy', 1024, [33, 33, 35], [150, 150, 148], lines(0.12, 0.19)),
  resistor_glaze: () => marks('resistor_glaze', 512, [24, 24, 27], [226, 226, 220], lines(0.27, 0.3), { roughness: 0.42 }),
  cap_top: () => marks('cap_top', 512, [198, 199, 201], [26, 26, 30], capPrint, { metallic: 0.6, roughness: 0.5 }),
  inductor_ferrite: () => marks('inductor_ferrite', 256, [52, 52, 55], [214, 214, 208], lines(0.2, 0.3), { roughness: 0.9 }),
  cap_sleeve_black: sleevePrint, cell_wrap_blue: () => pouchWrap(false), pouch_foil: () => pouchWrap(true),
  aluminium_can: () => metal([0.72, 0.725, 0.73], 0.5), nickel_lid: () => metal([0.6, 0.57, 0.51], 0.48), nickel_can: () => metal([0.6, 0.57, 0.51], 0.4), nickel_strip: () => metal([0.6, 0.57, 0.51], 0.55),
  shield_can: () => metal([0.6, 0.6, 0.59], 0.55), switch_steel: () => metal([0.55, 0.55, 0.54], 0.5), port_steel: () => metal([0.55, 0.545, 0.53], 0.46), tin_plate: () => metal([0.68, 0.67, 0.64], 0.42),
  solder: () => metal([0.66, 0.655, 0.63], 0.32, 0.5), solder_cold: () => metal([0.4, 0.4, 0.39], 0.95, 3), copper_strand: () => metal([0.86, 0.42, 0.24], 0.55), copper_enamel: () => metal([0.6, 0.2, 0.07], 0.42),
  rusty_steel: rusted,
  plastic_black: () => deepplastic([0.014, 0.014, 0.015], 0.6), plastic_white: () => paleplastic([0.74, 0.725, 0.67], 0.52), connector_white: () => paleplastic([0.76, 0.745, 0.68], 0.55), connector_red: () => paleplastic([0.5, 0.02, 0.016], 0.5),
  connector_latch: () => deepplastic([0.045, 0.032, 0.022], 0.55), switch_plunger: () => deepplastic([0.02, 0.02, 0.022], 0.6), insulator_white: () => paper([0.72, 0.71, 0.67], 0.8), felt_black: () => paper([0.016, 0.016, 0.017], 1, 2),
  ceramic_grey: () => paleplastic([0.36, 0.34, 0.31], 0.55, 0.5), ceramic_tan: () => paleplastic([0.48, 0.33, 0.18], 0.55, 0.5), ceramic_dark: () => deepplastic([0.03, 0.028, 0.027], 0.75), alumina: () => paleplastic([0.78, 0.78, 0.75], 0.7),
  ferrite_bead: () => deepplastic([0.06, 0.058, 0.06], 0.8), silicon_die: () => ({ ...metal([0.11, 0.115, 0.14], 0.3), metallic: 0.6 }), silk_white: () => paleplastic([0.76, 0.76, 0.72], 0.8), led_epoxy: () => hazy([0.75, 0.74, 0.66], 0.6, 0.9),
  ribbon_white: () => paleplastic([0.74, 0.73, 0.69], 0.42, 0.3), ribbon_blue: () => paleplastic([0.03, 0.16, 0.5], 0.42, 0.3), tape_black: () => cloth([0.02, 0.02, 0.021], 4, 0.85, 0.4), tape_yellow: () => ({ ...hazy([0.8, 0.42, 0.03], 0.55, 0.9), baseColor: [0.95, 0.5, 0.035, 1], baseColorMap: moulded().light }),
  foam_grey: () => foam([0.13, 0.13, 0.135]), foam_tape: () => foam([0.026, 0.026, 0.028]), burn_soot: () => ({ ...paper([0.011, 0.01, 0.009], 1, 1.5), transparent: true, opacity: 0.85 }),
  corrosion_white: () => crusts.white(), corrosion_green: () => crusts.green(),
  ...Object.fromEntries(Object.entries(wires).map(([k, rgb]) => [`wire_${k}`, () => (k === 'black' ? deepplastic : paleplastic)(rgb, 0.5, 0.3)])),
};
