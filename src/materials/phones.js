// Textures of the phone line-ups. Shared phone materials first, then one set per model, painted from the same numbers its 3D model is built from.
import { noise, fbm, scratches, fill, orm, normalTex, paint, tex, smooth, clamp01, rng } from './tex.js';
import { FINE, FONT, once, aluminium, steel, plastic, moulded, deepplastic, paleplastic, metal, paper, foam, lumps, hazy } from './surfaces.js';
import { names } from '../data/names.js';
import { boardData, portBoard, portPiece, sideBoard, TINY_SIZE } from '../models/phones/board-data.js';
import { PRINT_ATLASES, printsOn } from '../models/phones/prints.js';
import { spec as slabpro11c } from '../models/phones/specs/slabpro11c.js';
import { spec as slab10 } from '../models/phones/specs/slab10.js';
import { spec as slabmini6 } from '../models/phones/specs/slabmini6.js';
import { spec as slabpro13b } from '../models/phones/specs/slabpro13b.js';
import { spec as slabpro13a } from '../models/phones/specs/slabpro13a.js';
import { spec as slabpro11b } from '../models/phones/specs/slabpro11b.js';
import { spec as slabpro11a } from '../models/phones/specs/slabpro11a.js';
import { spec as slabair5 } from '../models/phones/specs/slabair5.js';
import { spec as slabair4 } from '../models/phones/specs/slabair4.js';
import { spec as slab9 } from '../models/phones/specs/slab9.js';
import { spec as slab8 } from '../models/phones/specs/slab8.js';
import { spec as flourish27 } from '../models/phones/specs/flourish27.js';
import { spec as flourish } from '../models/phones/specs/flourish.js';
import { spec as ledge60pro } from '../models/phones/specs/ledge60pro.js';
import { spec as ledge50ultra } from '../models/phones/specs/ledge50ultra.js';
import { spec as ledge40pro } from '../models/phones/specs/ledge40pro.js';
import { spec as ledge30ultra } from '../models/phones/specs/ledge30ultra.js';
import { spec as ledge30pro } from '../models/phones/specs/ledge30pro.js';
import { spec as ledge20pro } from '../models/phones/specs/ledge20pro.js';
import { spec as ledgeplus } from '../models/phones/specs/ledgeplus.js';
import { spec as smallgrain17ultra } from '../models/phones/specs/smallgrain17ultra.js';
import { spec as smallgrain17 } from '../models/phones/specs/smallgrain17.js';
import { spec as smallgrain15ultra } from '../models/phones/specs/smallgrain15ultra.js';
import { spec as smallgrain15 } from '../models/phones/specs/smallgrain15.js';
import { spec as smallgrain14ultra } from '../models/phones/specs/smallgrain14ultra.js';
import { spec as smallgrain13ultra } from '../models/phones/specs/smallgrain13ultra.js';
import { spec as smallgrain14 } from '../models/phones/specs/smallgrain14.js';
import { spec as smallgrain13pro } from '../models/phones/specs/smallgrain13pro.js';
import { spec as smallgrain13 } from '../models/phones/specs/smallgrain13.js';
import { spec as smallgrain12pro } from '../models/phones/specs/smallgrain12pro.js';
import { spec as smallgrain12 } from '../models/phones/specs/smallgrain12.js';
import { spec as smallgrain11ultra } from '../models/phones/specs/smallgrain11ultra.js';
import { spec as smallgrain11 } from '../models/phones/specs/smallgrain11.js';
import { spec as smallgrain10ultra } from '../models/phones/specs/smallgrain10ultra.js';
import { spec as smallgrain10pro } from '../models/phones/specs/smallgrain10pro.js';
import { spec as smallgrain10 } from '../models/phones/specs/smallgrain10.js';
import { spec as bitmap10proxl } from '../models/phones/specs/bitmap10proxl.js';
import { spec as bitmap10pro } from '../models/phones/specs/bitmap10pro.js';
import { spec as bitmap10 } from '../models/phones/specs/bitmap10.js';
import { spec as bitmap9proxl } from '../models/phones/specs/bitmap9proxl.js';
import { spec as bitmap9pro } from '../models/phones/specs/bitmap9pro.js';
import { spec as bitmap9 } from '../models/phones/specs/bitmap9.js';
import { spec as bitmap8pro } from '../models/phones/specs/bitmap8pro.js';
import { spec as bitmap8 } from '../models/phones/specs/bitmap8.js';
import { spec as bitmap7pro } from '../models/phones/specs/bitmap7pro.js';
import { spec as bitmap7 } from '../models/phones/specs/bitmap7.js';
import { spec as bitmap6pro } from '../models/phones/specs/bitmap6pro.js';
import { spec as bitmap6 } from '../models/phones/specs/bitmap6.js';
import { spec as bitmap5 } from '../models/phones/specs/bitmap5.js';
import { spec as milkyway26ultra } from '../models/phones/specs/milkyway26ultra.js';
import { spec as milkyway26plus } from '../models/phones/specs/milkyway26plus.js';
import { spec as milkyway26 } from '../models/phones/specs/milkyway26.js';
import { spec as milkyway25ultra } from '../models/phones/specs/milkyway25ultra.js';
import { spec as milkyway25edge } from '../models/phones/specs/milkyway25edge.js';
import { spec as milkyway25plus } from '../models/phones/specs/milkyway25plus.js';
import { spec as milkyway25 } from '../models/phones/specs/milkyway25.js';
import { spec as milkyway24ultra } from '../models/phones/specs/milkyway24ultra.js';
import { spec as milkyway24plus } from '../models/phones/specs/milkyway24plus.js';
import { spec as milkyway24 } from '../models/phones/specs/milkyway24.js';
import { spec as milkyway23ultra } from '../models/phones/specs/milkyway23ultra.js';
import { spec as milkyway23plus } from '../models/phones/specs/milkyway23plus.js';
import { spec as milkyway23 } from '../models/phones/specs/milkyway23.js';
import { spec as milkyway22ultra } from '../models/phones/specs/milkyway22ultra.js';
import { spec as milkyway22plus } from '../models/phones/specs/milkyway22plus.js';
import { spec as milkyway22 } from '../models/phones/specs/milkyway22.js';
import { spec as milkyway21ultra } from '../models/phones/specs/milkyway21ultra.js';
import { spec as milkyway21plus } from '../models/phones/specs/milkyway21plus.js';
import { spec as milkyway21 } from '../models/phones/specs/milkyway21.js';
import { spec as milkyway20ultra } from '../models/phones/specs/milkyway20ultra.js';
import { spec as milkyway20plus } from '../models/phones/specs/milkyway20plus.js';
import { spec as milkyway20 } from '../models/phones/specs/milkyway20.js';
import { spec as pulse14 } from '../models/phones/specs/pulse14.js';
import { spec as pulse14jumbo } from '../models/phones/specs/pulse14jumbo.js';
import { spec as pulse15 } from '../models/phones/specs/pulse15.js';
import { spec as pulse15jumbo } from '../models/phones/specs/pulse15jumbo.js';
import { spec as pulse16 } from '../models/phones/specs/pulse16.js';
import { spec as pulse16jumbo } from '../models/phones/specs/pulse16jumbo.js';
import { spec as pulse16slice } from '../models/phones/specs/pulse16slice.js';
import { spec as pulse17 } from '../models/phones/specs/pulse17.js';
import { spec as pulse17slice } from '../models/phones/specs/pulse17slice.js';
import { spec as pulse17peel } from '../models/phones/specs/pulse17peel.js';
import { spec as pulse16nectarjumbo } from '../models/phones/specs/pulse16nectarjumbo.js';
import { spec as pulse12bite } from '../models/phones/specs/pulse12bite.js';
import { spec as pulse12 } from '../models/phones/specs/pulse12.js';
import { spec as pulse12nectar } from '../models/phones/specs/pulse12nectar.js';
import { spec as pulse12nectarjumbo } from '../models/phones/specs/pulse12nectarjumbo.js';
import { spec as pulse13bite } from '../models/phones/specs/pulse13bite.js';
import { spec as pulse13 } from '../models/phones/specs/pulse13.js';
import { spec as pulse13nectar } from '../models/phones/specs/pulse13nectar.js';
import { spec as pulse13nectarjumbo } from '../models/phones/specs/pulse13nectarjumbo.js';
import { spec as pulse14nectar } from '../models/phones/specs/pulse14nectar.js';
import { spec as pulse14nectarjumbo } from '../models/phones/specs/pulse14nectarjumbo.js';
import { spec as pulse18nectar } from '../models/phones/specs/pulse18nectar.js';
import { spec as pulse18nectarjumbo } from '../models/phones/specs/pulse18nectarjumbo.js';
import { spec as pulse17nectar } from '../models/phones/specs/pulse17nectar.js';
import { spec as pulse17nectarjumbo } from '../models/phones/specs/pulse17nectarjumbo.js';
import { spec as pulse16nectar } from '../models/phones/specs/pulse16nectar.js';
import { spec as pulse15nectar } from '../models/phones/specs/pulse15nectar.js';
import { spec as pulse15nectarjumbo } from '../models/phones/specs/pulse15nectarjumbo.js';

const T32 = { uvScale: [2, 2] }, near = (mm, perMm) => 2 ** Math.min(11, Math.round(Math.log2(mm * perMm)));
function innerAlu() { return { baseColor: [0.62, 0.62, 0.635, 1], metallic: 1, roughness: 1, ...T32, normalMap: aluminium().normalMap, normalScale: FINE, ormMap: orm(512, 512, 'repeat', (i, x, y, c) => { const { fine, soft, hair } = wear(); c[0] = 1; c[1] = 0.5 + fine[i] * 0.03 + soft[i] * 0.03 - hair[i] * 0.12; c[2] = 1; }) }; } // milled inside of a frame
const at512 = (x, y) => (y & 511) * 512 + (x & 511);
const wear = once(() => ({ fine: noise(512, 512, 821), soft: noise(512, 170, 822), cloud: fbm(512, 3, 4, 823), hair: scratches(512, 46, 70, 824), blot: fbm(512, 9, 4, 825) }));

// ---------- glass and frames ----------
const leather = once(() => { // rounded cells with creases between them, about 1 mm wide; repeats every 512 dots
  const N = 64, S = 512 / N, at = (i, j, k) => { const v = Math.sin((i & 63) * 127.1 + (j & 63) * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
  return Float32Array.from({ length: 512 * 512 }, (_, q) => {
    const x = (q & 511) / S, y = (q >> 9) / S; let a = 9, b = 9, tall = 0;
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const u = Math.floor(x) + i, v = Math.floor(y) + j, d = Math.hypot(u + at(u, v, 0) - x, v + at(u, v, 1) - y); if (d < a) { b = a; a = d; tall = at(u, v, 2); } else if (d < b) b = d; }
    return Math.min(1, (b - a) * 2.6) * (0.75 + 0.25 * tall);
  });
});
const weave = once(() => Float32Array.from({ length: 512 * 512 }, (_, q) => { // plain woven cloth: threads that go over and under each other, 44 to a side; repeats every 512 dots
  const x = (q & 511) * 44 / 512, y = (q >> 9) * 44 / 512, u = Math.sin((x % 1) * Math.PI), v = Math.sin((y % 1) * Math.PI);
  return Math.floor(x) + Math.floor(y) & 1 ? v ** 0.6 * (0.55 + 0.45 * u) : 0.7 * u ** 0.6 * (0.55 + 0.45 * v);
}));
/** Glass back in light grey (each colour tints it), matte or shiny: brand mark, fine print, faint marks from hands. */
function back(P, draw, shiny, leathery, two, metal) { // metal: bare blasted aluminium; // leathery: a soft leather-like back, a number below 1 = finer grain, 'weave' = woven cloth; two: { from, dark, badge } = metal-like strip on the left, black leather from x on; above: the metal-like part is the top of the back instead, down to this many mm
  const mw = P.back.pane?.w ?? P.size.w - 2 * (P.frame.seat + 0.03), mh = P.back.pane?.h ?? P.size.h - 2 * (P.frame.seat + 0.03), W = mw > 120 ? 2048 : 1024, H = 2048, { fine, soft, cloud, hair, blot } = wear();
  const badge = two && paint(W, H, mw, mh, (c) => two.badge(c, mw, mh)), ink = paint(W, H, mw, mh, (c) => draw(c, mw, mh)); // red = polished mark, green = fine print
  const w = W / 2, height = new Float32Array(w * H / 2), rough = new Uint8Array(w * H * 2); // relief and gloss at half size: 7 dots per mm is finer than their grain
  const baseColorMap = fill(W, H, 'srgb', 'clamp', (i, x, y, c) => {
    const logo = ink[i * 4] / 255, print = ink[i * 4 + 1] / 255, g = fine[at512(x, y)] * 0.4 + soft[at512(x, y)] * 0.6, grip = smooth(0.05, 0.75, blot[at512(x >> 1, y >> 2)]) * smooth(0, 0.35, Math.abs(x / W - 0.5)), scratch = hair[at512(x, y)] * smooth(0.55, 0.05, y / H);
    const strip = two && (two.above ? (1 - y / H) * mh < two.above : x / W * mw < two.from), hide = two ? !strip && (!two.above || leathery) : leathery, cell = hide === 'weave' ? weave()[at512(x, y)] : hide ? 1 - (1 - leather()[at512(x >> 1, y >> 1)]) * (+leathery || 1) : 1, v = 236 - (1 - cell) * 34 * (1 - logo) + cloud[at512(x >> 1, y >> 2)] * 3 + g * 1.6 * (1 - logo) - grip * 1.5 + scratch * 8 + logo * 14 - print * 88;
    const b = badge && badge[i * 4 + 2] ? badge.subarray(i * 4, i * 4 + 3) : null, dark = !two ? (metal ? 1 - logo * 0.62 : 1) : strip ? 1 - logo * (two.ink ?? 0.6) : two.dark; // the badge brings its own colours; the company word is dark on the metal
    for (let k = 0; k < 3; k++) c[k] = b ? b[k] + (v * dark - b[k]) * Math.min(1, logo + print) : v * dark;
    if (x & 1 || y & 1) return;
    const j = (y >> 1) * w + (x >> 1); height[j] = shiny ? soft[at512(x, y)] * 0.14 - scratch * 0.9 : (metal ? fine[at512(x, y)] * 0.35 : g) * (1 - logo) - logo * 0.5 - scratch * 0.5 + (two?.grain ? badge[i * 4] / 90 * (1 - logo) : 0); // grain: the light and dark of the badge is also felt
    const gloss = strip && two.above; if (hide) height[j] = (cell * 1.7 + g * 0.3) * (1 - logo) + logo * 1.2;
    rough[j * 4] = 255; rough[j * 4 + 1] = shiny ? 255 * (0.12 + grip * 0.14 + scratch * 0.1 + g * 0.015 + print * 0.25) : 255 * (((hide ? 0.72 - cell * 0.14 : 0.5) + g * 0.035 - grip * 0.05 + scratch * 0.12) * (1 - logo) + 0.16 * logo - print * 0.1); if (gloss) rough[j * 4 + 1] = 255 * (0.3 + grip * 0.1 + scratch * 0.1); rough[j * 4 + 2] = metal ? 255 : gloss ? 190 : 225 * logo; if (metal) rough[j * 4 + 1] = 255 * (0.42 + g * 0.03 + grip * 0.06 - logo * 0.3 + print * 0.2); rough[j * 4 + 3] = 255;
  });
  return { baseColor: [1, 1, 1, 1], baseColorMap, metallic: 1, roughness: 1, ormMap: tex(w, H / 2, rough, 'linear', 'clamp'), normalMap: normalTex(height, w, H / 2, 0.36, 'clamp'), normalScale: FINE, ior: 1.5 };
}
// Smooth glass, wiped but not clean: 0.2 where clean, more under a finger mark
const wiped = once(() => { const { cloud, blot, hair } = wear(); return { metallic: 0, ior: 1.5, ormMap: orm(512, 512, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.2 + 0.16 * smooth(-0.2, 0.7, cloud[i]) + 0.3 * smooth(0.25, 0.8, blot[i]) + hair[i] * 0.35; c[2] = 0; }) }; });

/** What the screen shows: lock screen (on) or a broken panel (bad): dead bands, bright lines and a black bruise. */
function screen(P, bad, draw) {
  const lit = P.front.lit ?? (P.kind === 'tablet' && [P.size.w - 2 * P.front.active, P.size.h - 2 * P.front.active]), W = lit ? 2048 : 1024, H = 2048, w = lit ? 600 : 390, h = Math.round(lit ? w * lit[1] / lit[0] : 390 * (P.size.h - 2 * P.front.active) / (P.size.w - 2 * P.front.active)); // lit: a tablet's picture has a size of its own
  const px = paint(W, H, w, h, (c) => {
    draw(c, w, h);
    if (!bad) return;
    const r = rng(P.board.seed + 90);
    for (let i = 0; i < 9; i++) { c.fillStyle = ['rgba(40,255,120,.85)', 'rgba(255,60,200,.8)', 'rgba(240,240,255,.9)'][i % 3]; c.fillRect(w * (0.6 + 0.32 * r()), 0, 0.5 + 1.3 * r(), h); }
    c.fillStyle = 'rgba(0,0,0,.92)'; c.fillRect(0, h * 0.62, w, h * 0.09); c.fillStyle = 'rgba(120,255,160,.5)'; c.fillRect(0, h * 0.71, w, 1.6);
    const spot = (x, y, R) => { // ink-like bruise with a violet rim
      const g = c.createRadialGradient(x, y, R * 0.45, x, y, R); g.addColorStop(0, '#000'); g.addColorStop(0.75, 'rgba(6,0,14,.97)'); g.addColorStop(0.9, 'rgba(120,40,220,.55)'); g.addColorStop(1, 'rgba(120,40,220,0)');
      c.fillStyle = g; c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 2 * Math.PI, q = R * (0.82 + 0.1 * Math.sin(3 * a + 1) + 0.07 * Math.sin(7 * a)); c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.fill();
    };
    spot(w * 0.77, h * 0.82, 74); spot(w * 0.6, h * 0.9, 38);
  });
  const maps = wiped();
  return { ...maps, baseColor: [0.004, 0.004, 0.005, 1], roughness: 0.25, emissive: [1, 1, 1], emissiveMap: tex(W, H, px, 'srgb', 'clamp'), emissiveIntensity: 1.3 };
}
function petals(c, w, h, { colours, seed }) { // heaps of small paper petals that climb up the right side
  const r = rng(seed), all = [];
  for (let i = 0; i < 2600; i++) { const x = r() * w * 1.1 - w * 0.05, edge = h * (0.66 - 0.4 * smooth(0.45, 1, x / w) + 0.05 * Math.sin(x / 31)), y = edge + (h * 1.02 - edge) * r() ** 0.8; all.push([x, y, 9 + 13 * r(), r() * 6.3, Math.min(colours.length - 1, Math.floor((0.5 + 0.5 * Math.sin(x / 52 + 1.7 * Math.sin(y / 71))) * colours.length)), r()]); }
  for (const [x, y, s, a, k, q] of all.sort((p, o) => p[1] - o[1])) { c.save(); c.translate(x, y); c.rotate(a); const g = c.createRadialGradient(0, -s * 0.2, 0, 0, 0, s); g.addColorStop(0, colours[k][0]); g.addColorStop(1, colours[k][1]); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 5; c.fillStyle = g; c.globalAlpha = 0.86 + 0.14 * q; c.beginPath(); c.ellipse(0, 0, s, s * 0.62, 0, 0, 7); c.fill(); c.restore(); }
}
function lock(c, w, h, { sky, folds = [], flowers, brand, right = 0, left = 34 }) { // wallpaper, clock, status bar and the two shortcuts
  const g = c.createLinearGradient(0, 0, w * 0.3, h); sky.forEach((k, i) => g.addColorStop(i / (sky.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  folds.forEach(([y0, y1, y2, y3, top, low, rim]) => {
    const edge = () => { c.moveTo(0, y0 * h); c.bezierCurveTo(w * 0.35, y1 * h, w * 0.6, y2 * h, w, y3 * h); };
    c.beginPath(); edge(); c.lineTo(w, h); c.lineTo(0, h); c.closePath(); const q = c.createLinearGradient(0, Math.min(y0, y3) * h - 20, w * 0.35, h); q.addColorStop(0, top); q.addColorStop(1, low); c.fillStyle = q; c.fill(); c.beginPath(); edge(); c.strokeStyle = rim; c.lineWidth = 1.2; c.stroke();
  });
  if (flowers) petals(c, w, h, flowers);
  c.fillStyle = c.strokeStyle = '#fff'; c.textAlign = 'center'; c.font = `500 21px ${FONT}`; c.fillText('Tuesday 14 October', w / 2, h * 0.147, 300); c.font = `600 98px ${FONT}`; c.fillText('10:24', w / 2, h * 0.258, 330);
  c.textAlign = 'left'; c.font = `600 14px ${FONT}`; c.fillText(brand, left, 34, 90);
  c.save(); c.translate(right, 0); // moves the signs clear of a wide notch
  for (let i = 0; i < 4; i++) { c.globalAlpha = i < 3 ? 1 : 0.4; c.beginPath(); c.roundRect(296 + i * 5, 31 - i * 2.6, 3.4, 3.4 + i * 2.6, 1); c.fill(); }
  c.globalAlpha = 0.5; c.lineWidth = 1.1; c.beginPath(); c.roundRect(323, 22.5, 25, 12, 3.6); c.stroke(); c.beginPath(); c.roundRect(349.6, 26.4, 1.7, 4.2, 0.8); c.fill(); c.globalAlpha = 1; c.beginPath(); c.roundRect(325, 24.5, 16, 8, 2); c.fill(); c.restore();
  const y = h - 67, k = w - 66; c.fillStyle = 'rgba(20,16,40,.55)'; for (const x of [66, k]) { c.beginPath(); c.arc(x, y, 25, 0, 7); c.fill(); }
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(60.5, y - 12, 11, 3.2, 1); c.fill(); c.beginPath(); c.moveTo(60.5, y - 7.4); c.lineTo(71.5, y - 7.4); c.lineTo(69, y - 2); c.lineTo(69, y + 12.5); c.lineTo(63, y + 12.5); c.lineTo(63, y - 2); c.closePath(); c.fill();
  c.beginPath(); c.roundRect(k - 11.5, y - 7.5, 23, 16, 3.6); c.fill(); c.beginPath(); c.roundRect(k - 5, y - 11, 10, 6, 2); c.fill(); c.strokeStyle = '#2a1c40'; c.lineWidth = 1.6; c.beginPath(); c.arc(k, y + 0.5, 4.6, 0, 7); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.roundRect(w / 2 - 66, h - 13, 132, 4.6, 2.3); c.fill();
}

// ---------- battery label ----------
const foil = once(() => { const { fine, cloud, hair, blot } = wear(); return { ormMap: orm(512, 512, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.5 + cloud[i] * 0.08 + hair[i] * 0.2 + fine[i] * 0.03; c[2] = 0; }), normalMap: normalTex(new Float32Array(512 * 512).map((_, i) => blot[i] * 4 + fine[i] * 0.1 - hair[i] * 0.5), 512, 512, 0.5) }; }); // shared by every battery
// Small second screen on the back: a clock standing on its side, dim on black
const mini = ({ w, h }) => ({ ...wiped(), baseColor: [0.004, 0.004, 0.005, 1], roughness: 0.25, emissive: [1, 1, 1], emissiveIntensity: 1, emissiveMap: tex(256, 512, paint(256, 512, w, h, (c) => {
  c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.translate(w / 2, h / 2); c.rotate(Math.PI / 2); c.textAlign = 'center'; c.fillStyle = '#e8e4da'; c.font = `600 6.4px ${FONT}`; c.fillText('10:24', 0, 1.4); c.fillStyle = '#d98a3d'; c.font = `500 1.9px ${FONT}`; c.fillText('Tue 14 October', 0, 4.4);
}), 'srgb', 'clamp') });
function battery(P, info) {
  const xs = P.inside.battery.outline.map((p) => p[0]), ys = P.inside.battery.outline.map((p) => p[1]), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), W = near(w, 13), H = near(h, 13), left = info.x ?? 0, mid = left + (info.w ?? w) / 2;
  const { fine, cloud, hair } = wear(), px = paint(W, H, w, h, (c) => {
    c.fillStyle = c.strokeStyle = '#fff'; c.textAlign = 'center'; const line = (t, size, y, weight = 500) => { c.font = `${weight} ${size}px ${FONT}`; c.fillText(t, mid, y, (info.w ?? w) - 5); };
    const fit = Math.min(1, (h - 5) / 84, ((info.w ?? w) - 1) / 28.4); c.translate(mid * (1 - fit), 0); c.scale(fit, fit); // short or narrow cells get a smaller label
    line(info.brand, 4.4, 14, 700); line('Rechargeable Li-ion battery pack', 1.75, 18.4); line(`${info.volts} V  ${info.mah} mAh  ${(info.volts * info.mah / 1000).toFixed(1)} Wh`, 2.1, 22.4, 600); line(`Model ${info.model}    Limit ${info.limit} V`, 1.6, 25.6);
    c.lineWidth = 0.22; c.strokeRect(mid - 14, 29, 28, 15.5); c.beginPath(); c.moveTo(mid - 10.6, 41.4); c.lineTo(mid - 6.2, 33); c.lineTo(mid - 1.8, 41.4); c.closePath(); c.lineWidth = 0.7; c.stroke(); c.font = `800 5.4px ${FONT}`; c.fillText('!', mid - 6.2, 40.7);
    c.font = `500 1.25px ${FONT}`; c.textAlign = 'left'; ['Do not bend, pierce or heat.', 'Do not put in fire.', 'Trained repair only.', 'Recycle. Not for the bin.'].forEach((t, i) => c.fillText(t, mid - 0.2, 33.4 + i * 2.7, 13.4)); c.textAlign = 'center';
    c.save(); c.translate(mid, 52); c.lineWidth = 0.55; c.strokeRect(-2, -2.4, 4, 4.6); c.beginPath(); c.moveTo(-2.8, -2.6); c.lineTo(2.8, -2.6); c.moveTo(-3.4, -3.8); c.lineTo(3.4, 3.4); c.moveTo(3.4, -3.8); c.lineTo(-3.4, 3.4); c.stroke(); c.restore(); // crossed-out bin
    const r = rng(P.board.seed + 7); for (let x = -13; x < 13;) { const a = 0.18 + 0.42 * r(); c.fillRect(mid + x, 58.4, a, 5); x += a + 0.18 + 0.36 * r(); } line(`F5D${P.board.seed}03K7Q${info.mah}`, 1.5, 65.6); // bar code
    for (let i = 0; i < 14; i++) for (let j = 0; j < 14; j++) if (r() < 0.5 || !i || !j) c.fillRect(mid - 3.5 + i * 0.5, 69 + j * 0.5, 0.48, 0.48);
  });
  if (info.can) return { baseColor: [1, 1, 1, 1], normalMap: foil().normalMap, metallic: 1, roughness: 0.36, normalScale: 0.14, // cell in a bare metal can: grainy steel with dark print
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => { const v = 128 + fine[at512(x, y)] * 14 + cloud[at512(x >> 1, y >> 1)] * 6 - hair[at512(x, y)] * 18 - px[i * 4] / 255 * 92; c[0] = c[1] = v; c[2] = v + 1; }) };
  if (info.light) return { baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, normalScale: 0.3, ...foil(), // pale sticker on a silver pouch, bare foil at both ends
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => { const end = Math.min(y, H - 1 - y) / H * h < 3.4, n = fine[at512(x, y)] * 3 + cloud[at512(x >> 1, y >> 1)] * 4 - hair[at512(x, y)] * 14; const v = end ? 138 + n * 2 : 206 + n - px[i * 4] / 255 * 172; c[0] = v; c[1] = v + 1; c[2] = v + 5; }) };
  return { baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, normalScale: 0.5, baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => { const k = px[i * 4] / 255 * 0.8, n = fine[at512(x, y)] * 2 + cloud[at512(x >> 1, y >> 1)] * 5 + hair[at512(x, y)] * 24; for (let q = 0; q < 3; q++) c[q] = [25, 25, 27][q] + n + ([206, 206, 203][q] - 25) * k; }),
    ...foil() };
}

// ---------- boards ----------
/** One face of a phone board from its layout data: pads under every part, copper lines and via holes under dark lacquer, white marks. */
function board(P, side) {
  const D = boardData(P), [x0, y0, x1, y1] = (side === 'radio' || side === 'under' ? D.lower : D).bounds, w = x1 - x0, h = y1 - y0, F = D.faces[side], from = side === 'inner' || side === 'under' ? -1 : 1, fold = P.board.fold, W = near(w, 24), H = near(fold ? y1 - fold.y : h, D.lower?.outline !== D.outline ? 22 : 24), px = (x) => (from > 0 ? x - x0 : x1 - x), py = (y) => y1 - y;
  const r = rng(P.board.seed * 13 + side.length), tiny = F?.tiny ?? [], chips = F?.chips ?? [], holes = P.board.holes;
  const pad = (c, x, y, a, b, turn = 0) => { c.save(); c.translate(px(x), py(y)); c.rotate(-from * turn * Math.PI / 180); c.beginPath(); c.roundRect(-a / 2, -b / 2, a, b, 0.05); c.fill(); c.restore(); };
  const blue = P.board.colour === 'blue', ground = blue ? [8, 62, 88] : [19, 17, 17], lines = blue ? [10, 42, 46] : [31, 25, 21]; // colour of the lacquer, and what the copper under it adds
  const sheet = (draw) => (fold ? paint(W, H, w, y1 - fold.y, (c) => { // folded: the lower part of a long board is drawn beside the upper part
    draw(c); const s = -from * fold.dx, low = P.board.outline.filter((p) => p[1] <= fold.y).map((p) => px(p[0])), a = Math.min(...low) - 1, b = Math.max(...low) + 1;
    c.save(); c.translate(s, fold.down - (y1 - fold.y)); c.beginPath(); c.rect(a, y1 - fold.y - 0.5, b - a, h); c.clip(); draw(c); c.restore();
  }) : paint(W, H, w, h, draw));
  const copper = sheet((c) => { // red = copper under the lacquer, green = bare pad, blue = drilled hole
    c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#a00'; c.fillStyle = '#500'; c.fillRect(0, 0, w, h);
    const ends = [...chips.map((q) => [q.x, q.y, q.w, q.h]), ...(F?.sockets ?? []).map((q) => [q.x, q.y, 4, 3])];
    c.strokeStyle = '#000'; for (let i = 0; i < 150; i++) { const x = r() * w, y = r() * h; c.lineWidth = 0.4 + r(); c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 9, y); c.stroke(); } // gaps in the ground copper
    for (let i = 0; i + 1 < ends.length; i++) for (let k = 0; k < 7; k++) { // bundles of lines between neighbouring chips, with 45 degree bends
      const [a, b] = [ends[i], ends[(i + 1 + (k > 4 ? 1 : 0)) % ends.length]], s = (k - 3) * 0.19, X = px(a[0]) + s, Y = py(a[1]) + s, U = px(b[0]) + s, V = py(b[1]) + s, d = Math.min(Math.abs(U - X), Math.abs(V - Y)), mx = X + Math.sign(U - X) * d, my = Y + Math.sign(V - Y) * d;
      for (const [ink, width] of [['#000', 0.2], ['#f00', 0.09]]) { c.strokeStyle = ink; c.lineWidth = width; c.beginPath(); c.moveTo(X, Y); c.lineTo(mx, my); c.lineTo(U, V); c.stroke(); }
    }
    for (let i = 0; i < 900; i++) { const x = r() * w, y = r() * h; c.fillStyle = '#e00'; c.beginPath(); c.arc(x, y, 0.13, 0, 7); c.fill(); c.fillStyle = '#300'; c.beginPath(); c.arc(x, y, 0.055, 0, 7); c.fill(); }
    c.fillStyle = '#0f0';
    for (const [size, x, y, a] of tiny) { const [L, B] = TINY_SIZE[size], t = L * 0.36, cs = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180); for (const f of [1, -1]) pad(c, x + f * (L / 2) * cs, y + f * (L / 2) * sn, t + 0.1, B + 0.08, a); }
    for (const q of chips) for (let i = 0.25; i < q.w; i += 0.5) for (let j = 0.25; j < q.h; j += 0.5) { c.beginPath(); c.arc(px(q.x - q.w / 2 + i), py(q.y - q.h / 2 + j), 0.13, 0, 7); c.fill(); } // ball pads: seen once the chip is off
    for (const q of F?.coils ?? []) for (const f of [1, -1]) pad(c, q.x + f * (q.w / 2) * (q.a ? 0 : 1), q.y + f * (q.w / 2) * (q.a ? 1 : 0), 0.6, q.h * 0.95, q.a ?? 0);
    for (const q of F?.sockets ?? []) for (let i = 0; i < q.n / 2; i++) for (const f of [1, -1]) { const u = (i - (q.n / 2 - 1) / 2) * (q.pitch ?? 0.35), v = f * ((q.W ?? 2.4) / 2 + 0.1), t = q.a === 90; pad(c, q.x + (t ? -v : u), q.y + (t ? u : v), t ? 0.5 : 0.24, t ? 0.24 : 0.5); }
    c.strokeStyle = '#0f0'; c.lineWidth = 0.4; for (const q of F?.cans ?? []) { c.beginPath(); for (const [u, v] of q.outline ?? [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [a * q.w / 2, b * q.h / 2])) c.lineTo(px(q.x) + u, py(q.y + v)); c.closePath(); c.stroke(); }
    if (side !== 'front' && P.board.stack) { // solder ring that joins the two boards
      const o = D.ring; for (let i = 0; i < o.length; i++) { const p = o[i], q = o[(i + 1) % o.length], l = Math.hypot(q.x - p.x, q.y - p.y), n = Math.floor(l / 0.62); for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; if (side !== 'under') pad(c, p.x + (q.x - p.x) * t - p.nx * 0.82, p.y + (q.y - p.y) * t - p.ny * 0.82, 0.4, 0.4); } }
    }
    for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(r() * w, r() * h, 0.32, 0, 7); c.fill(); } // round test points
    for (const q of holes) { c.fillStyle = '#0f0'; c.beginPath(); c.arc(px(q.x), py(q.y), q.r + 0.55, 0, 7); c.fill(); }
  });
  const silk = sheet((c) => {
    c.fillStyle = c.strokeStyle = '#fff'; c.lineWidth = 0.09; c.textAlign = 'center';
    for (const q of chips) { c.strokeRect(px(q.x) - q.w / 2 - 0.16, py(q.y) - q.h / 2 - 0.16, q.w + 0.32, q.h + 0.32); c.beginPath(); c.arc(px(q.x) - q.w / 2 - 0.36, py(q.y) - q.h / 2 - 0.02, 0.11, 0, 7); c.fill(); }
    c.save(); c.translate(px((x0 + x1) / 2), py((y0 + y1) / 2)); if (side === 'under' && !P.board.stack.outline) { c.rotate(-Math.PI / 2); c.font = `600 2.2px ${FONT}`; c.fillText(`821-0${P.board.seed}73-A`, 0, 0); c.font = `500 1.3px ${FONT}`; c.fillText('94V-0   E1   2331', 0, 2.6); for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) if (r() < 0.5 || !i || !j) c.fillRect(14 + i * 0.36, -2 + j * 0.36, 0.35, 0.35); } c.restore();
  });
  const { fine, cloud } = wear(), s = (a, k, x, y) => a[(y * W + x) * 4 + k] / 255, hw = W / 2, hh = H / 2, height = new Float32Array(hw * hh).map((_, i) => { const x = i % hw * 2, y = (i / hw | 0) * 2; return s(copper, 0, x, y) * 1.4 + s(copper, 1, x, y) * 0.9 + s(silk, 0, x, y) * 0.4 + fine[at512(x, y)] * 0.05; });
  return { baseColor: [1, 1, 1, 1], metallic: 1, roughness: 1, normalScale: 0.5, normalMap: normalTex(height, hw, hh, 0.7, 'clamp'),
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => { const cu = copper[i * 4] / 255, p = copper[i * 4 + 1] / 255, k = silk[i * 4] / 255 * 0.8 * (1 - p), n = fine[at512(x, y)] * 2 + cloud[at512(x >> 1, y >> 1)] * 4; for (let q = 0; q < 3; q++) { let v = ground[q] + lines[q] * cu; v += ([196, 196, 190][q] - v) * k; c[q] = v + ([214, 172, 98][q] - v) * p + n; } }),
    ormMap: orm(hw, hh, 'clamp', (i, x, y, c) => { const p = s(copper, 1, x * 2, y * 2); c[0] = 1; c[1] = 0.4 + s(silk, 0, x * 2, y * 2) * 0.3 + fine[at512(x, y)] * 0.02 - p * 0.05 + smooth(0, 0.8, cloud[at512(x, y)]) * 0.12; c[2] = p; }) };
}

/** Laser-marked chip tops, 8 x 8 atlas (cell 0 blank). */
function prints(atlas) {
  const S = 2048, px = paint(S, S, 8, 8, (c) => {
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    printsOn(atlas).forEach((p, i) => { if (!p) return; c.save(); c.translate(i % 8 + 0.5, 7.5 - (i >> 3)); const L = [p].flat(); L.forEach((t, k) => { c.font = `${k ? 500 : 700} ${k ? 0.1 : L.length < 2 ? 0.24 : 0.125}px ${FONT}`; c.fillText(t, 0, (k - (L.length - 1) / 2) * 0.15, 0.72); }); c.beginPath(); c.arc(-0.36, -0.3, 0.02, 0, 7); c.fill(); c.restore(); });
  });
  const { fine, cloud } = wear(), m = moulded();
  return { baseColor: [1, 1, 1, 1], metallic: 0, roughness: 0.62, ormMap: m.ormMap, normalMap: m.normalMap, normalScale: FINE, baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const k = px[i * 4] / 255 * (0.85 + cloud[at512(x, y)] * 0.2), t = fine[at512(x, y)] * 3 + cloud[at512(x, y)] * 4; for (let q = 0; q < 3; q++) c[q] = [31, 31, 34][q] + t + 112 * k; }) };
}

// ---------- flat cables, foil ----------
const cableMaps = once(() => { // fine copper lines showing through thin black film; u runs across the cable
  const { fine, cloud, hair } = wear(), line = (x) => smooth(0.25, 0.4, Math.abs((x / 512 * 22) % 1 - 0.5)), edge = (x) => (x < 20 || x > 491 ? 0 : 1), h = new Float32Array(512 * 512).map((_, i) => line(i % 512) * edge(i % 512) * 1.6 + fine[i] * 0.1 - hair[i]);
  return { baseColorMap: fill(512, 512, 'srgb', 'repeat', (i, x, y, c) => { const k = line(x) * edge(x), n = fine[i] * 2 + cloud[i] * 4 + hair[i] * 18; c[0] = 24 + k * 15 + n; c[1] = 23 + k * 10 + n; c[2] = 24 + k * 6 + n; }), ormMap: orm(512, 512, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.46 - line(x) * 0.05 + cloud[i] * 0.06 + hair[i] * 0.2; c[2] = 0; }), normalMap: normalTex(h, 512, 512, 0.5) };
});
// glue sheet printed with a grid of round dots, 1.6 mm apart (8 mm tile)
const dotted = (sheet, dot, metallic = 0) => { const at = (x, y) => 1 - smooth(12, 15, Math.hypot(x % 51.2 - 25.6, y % 51.2 - 25.6)), of = (k) => (i, x, y, c) => { const t = at(x, y); for (let j = 0; j < 3; j++) c[j] = k[0][j] + (k[1][j] - k[0][j]) * t; };
  return { baseColor: [1, 1, 1, 1], metallic: 1, roughness: 1, uvScale: [8, 8], baseColorMap: fill(256, 256, 'srgb', 'repeat', of([sheet, dot])), ormMap: orm(256, 256, 'repeat', of([[1, 0.55, metallic], [1, 0.3, 0]])) }; };
const SHARED = {
  phone_frame: () => ({ baseColor: [0.9, 0.9, 0.9, 1], metallic: 1, roughness: 0.42, ...aluminium(), ...T32, normalScale: FINE * 0.5 }), phone_button: () => ({ baseColor: [0.9, 0.9, 0.9, 1], metallic: 1, roughness: 0.28, ...steel(), ...T32, normalScale: FINE * 0.7 }),
  phone_band: () => ({ ...paleplastic([0.9, 0.9, 0.9], 0.6), normalScale: FINE * 0.8 }), phone_tray: () => ({ baseColor: [0.9, 0.9, 0.9, 1], metallic: 1, roughness: 0.36, ...aluminium(), ...T32, normalScale: FINE * 0.35 }),
  phone_cell: () => ({ baseColor: [0.024, 0.024, 0.026, 1], metallic: 0, roughness: 0.55, normalScale: 0.5, normalMap: foil().normalMap }), // battery cell without print
  phone_face: () => ({ ...wiped(), baseColor: [0.9, 0.9, 0.9, 1], roughness: 0.3 }), // painted border under the front glass
  phone_back_top: () => ({ ...wiped(), baseColor: [0.9, 0.9, 0.9, 1], roughness: 0.28 }),
  phone_bump_glass: () => ({ ...wiped(), baseColor: [0.9, 0.9, 0.9, 1], roughness: 0.3, uvScale: [0.86, 0.36] }), display_off: () => ({ ...wiped(), baseColor: [0.006, 0.006, 0.0075, 1], roughness: 0.25 }),
  phone_adhesive: () => ({ ...paper([0.016, 0.016, 0.017], 0.7, 1), clearcoat: 0.3, clearcoatRoughness: 0.5 }), glass_crack: () => ({ ...hazy([0.85, 0.88, 0.9], 0.4, 0.85), ior: 1.5 }),
  phone_frame_shiny: () => ({ baseColor: [0.9, 0.9, 0.9, 1], metallic: 1, roughness: 0.2, ...steel(), ...T32, normalScale: FINE * 0.5 }), lens_ring_dark: () => ({ ...metal([0.03, 0.03, 0.034], 0.34), metallic: 0.8 }),
  phone_weave: () => ({ baseColor: [0.9, 0.9, 0.9, 1], metallic: 0, roughness: 0.62, ior: 1.5, ...T32, baseColorMap: fill(512, 512, 'srgb', 'repeat', (i, x, y, c) => { c[0] = c[1] = c[2] = 212 + weave()[i] * 38; }), normalMap: normalTex(weave().map((v) => v * 1.7), 512, 512, 0.5), normalScale: FINE }),
  phone_resin: () => ({ ...paleplastic([0.84, 0.84, 0.84], 0.52), normalScale: FINE * 0.9 }), tape_yellow: () => paleplastic([0.62, 0.45, 0.015], 0.34, 0.3), flex_amber: () => ({ baseColor: [0.62, 0.22, 0.02, 1], metallic: 0, roughness: 0.9, ormMap: cableMaps().ormMap, normalMap: cableMaps().normalMap, normalScale: 0.6 }),
  coil_label: () => paleplastic([0.42, 0.2, 0.025], 0.42, 0.4), pcb_green: () => deepplastic([0.012, 0.055, 0.028], 0.38), tape_red: () => paleplastic([0.5, 0.05, 0.04], 0.6, 0.4),
  tape_mint: () => paleplastic([0.36, 0.72, 0.4], 0.5, 0.4), pcb_blue: () => deepplastic([0.012, 0.075, 0.12], 0.5), cable_blue: () => paleplastic([0.02, 0.2, 0.42], 0.45, 0.4), phone_copper: () => ({ ...metal([0.78, 0.43, 0.3], 0.42), ...T32 }), aerial_print: () => ({ ...metal([0.56, 0.52, 0.44], 0.52), metallic: 0.55 }), speaker_plate: () => metal([0.82, 0.82, 0.8], 0.36), paper_blue: () => paper([0.5, 0.6, 0.76], 0.7, 0.5),
  switch_orange: () => paleplastic([0.85, 0.2, 0.02], 0.6), camera_steel: () => ({ ...metal([0.6, 0.57, 0.53], 0.4), ...T32 }),
  alu_inner: innerAlu, phone_plate: () => ({ ...innerAlu(), baseColor: [0.9, 0.9, 0.9, 1] }), cover_steel: () => ({ ...metal([0.035, 0.035, 0.038], 0.62), metallic: 0.5 }), display_steel: () => metal([0.2, 0.2, 0.21], 0.5),
  glue_dots_slate: () => dotted([84, 88, 104], [26, 26, 30]), glue_dots_copper: () => dotted([226, 178, 128], [160, 116, 66], 0.35), glue_dots_black: () => dotted([44, 44, 47], [18, 18, 19]), glue_dots_grey: () => dotted([92, 92, 94], [48, 48, 51]), glue_dots_amber: () => dotted([200, 122, 34], [120, 68, 18]), steel_dots: () => ({ ...dotted([168, 168, 166], [212, 212, 210], 1), uvScale: [16, 16] }),
  foil_slate: () => ({ ...paper([0.2, 0.215, 0.27], 0.5, 0.6), metallic: 0.35 }), graphite_sheet: () => ({ ...paper([0.05, 0.05, 0.054], 0.55, 0.6), metallic: 0.35 }), stiffener_steel: () => metal([0.55, 0.55, 0.54], 0.44), sticker_black: () => paper([0.014, 0.014, 0.015], 0.75, 0.6),
  battery_black: () => ({ ...deepplastic([0.022, 0.022, 0.024], 0.5, 2), normalMap: normalTex(new Float32Array(512 * 512).map((_, i) => wear().blot[i] * 7 + wear().fine[i] * 0.1), 512, 512, 0.5), normalScale: 0.6 }),
  heat_paste: () => ({ ...paleplastic([0.62, 0.62, 0.62], 0.7), normalScale: 1 }), strip_white: () => paper([0.72, 0.72, 0.7], 0.6, 0.5), flex_black: () => ({ baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, ...cableMaps(), normalScale: 0.6 }), inductor_plain: () => paleplastic([0.085, 0.085, 0.09], 0.78),
  pcb_black: () => deepplastic([0.022, 0.018, 0.016], 0.6), pcb_fr4_bare: () => paleplastic([0.3, 0.26, 0.15], 0.8), chip_crack: () => paleplastic([0.42, 0.42, 0.44], 0.7), port_lint: () => paper([0.2, 0.2, 0.22], 1, 3), ...Object.fromEntries(PRINT_ATLASES.map((a) => [a, () => prints(a)])), phone_soot: () => ({ ...paper([0.012, 0.01, 0.009], 1, 1), transparent: true, opacity: 0.42 }),
};

// ---------- models ----------
const model = (P, { mark, wall, cell, shiny, hide, two, metal }) => {
  const id = `phone_${P.id}`;
  return {
    [`${id}_back`]: () => back(P, mark, shiny, hide, two?.above && two, metal), ...(two && { [`${id}_back_two`]: () => back(P, mark, shiny, two.hide, two) }), [`${id}_screen`]: () => screen(P, false, wall), [`${id}_screen_bad`]: () => screen(P, true, wall), [`${id}_battery`]: () => battery(P, cell),
    ...(P.camera.mini && { [`${id}_mini`]: () => mini(P.camera.mini) }),
    ...(P.inside.portFlex.board && { [`${id}_port_front`]: () => board(portBoard(P), 'front'), ...(P.inside.portFlex.board.faces.inner && { [`${id}_port_inner`]: () => board(portBoard(P), 'inner') }) }),
    ...(P.inside.portFlex.piece && { [`${id}_port2_front`]: () => board(portPiece(P), 'front') }),
    ...(P.inside.side && { [`${id}_side_front`]: () => board(sideBoard(P), 'front') }),
    [`${id}_board_front`]: () => board(P, 'front'), [`${id}_board_inner`]: () => board(P, 'inner'), ...(P.board.stack && { [`${id}_board_radio`]: () => board(P, 'radio'), [`${id}_board_under`]: () => board(P, 'under') }),
  };
};
const mango = names.companies.mango, samwich = names.companies.samwich, askalot = names.companies.askalot, smallgrain = names.companies.smallgrain, motormoth = names.companies.motormoth;
export const phoneMaterials = (drawMango) => { // the brand mark is drawn once, in library.js
  const mangoBack = (dev, rating) => (c, w, h) => {
    c.save(); c.translate(w / 2, h / 2); drawMango(c, '#f00'); c.restore(); c.fillStyle = '#0f0'; c.textAlign = 'center'; c.font = `500 1.75px ${FONT}`; c.fillText(mango.madeIn, w / 2, h - 15.4, 50); c.font = `400 1.45px ${FONT}`; c.fillText(`${dev.short}   Model ${dev.modelNumber}   Rated ${rating}`, w / 2, h - 12.7, 50);
  };
  const slabBack = (dev, rating) => (c, w, h) => { // tablet: the brand mark twice as big, the line's own word and fine print near the lower edge
    c.save(); c.translate(w / 2, h / 2); c.scale(1.9, 1.9); drawMango(c, '#f00'); c.restore(); c.fillStyle = '#0f0'; c.textAlign = 'center'; c.font = `500 9px ${FONT}`; c.fillText(dev.short.replace(/ \d+( \(\d+\))?$/, ''), w / 2, h - 31, 60);
    c.font = `500 2.2px ${FONT}`; c.fillText(`${mango.madeIn}   Model ${dev.modelNumber}`, w / 2, h - 23.4, 90); c.fillText(`Rated ${rating}   Serial ${dev.modelNumber.replace('-', '')}F9Q7K2`, w / 2, h - 20, 90);
  };
  const askalotBack = (dev, rating, at = 36, size = 1) => (c, w, h) => { // question mark whose dot is an open ring; at = how far below the middle of the back
    c.save(); c.translate(w / 2, h / 2 + at); c.scale(size, size); c.strokeStyle = '#f00'; c.lineWidth = 1.25; c.lineCap = 'round'; c.beginPath(); c.arc(0, -1.9, 2.5, Math.PI, Math.PI * 2.32); c.quadraticCurveTo(0, 1.2, 0, 2.1); c.stroke(); c.lineWidth = 0.75; c.beginPath(); c.arc(0, 4.5, 0.85, 0, 7); c.stroke(); c.restore();
    c.fillStyle = '#0f0'; c.textAlign = 'center'; c.font = `400 1.35px ${FONT}`; c.fillText(`${dev.short}   Model ${dev.modelNumber}   Rated ${rating}`, w / 2, h - 11, 46); c.fillText(askalot.madeIn, w / 2, h - 8.8, 46);
  };
  const smallgrainBack = (dev, rating, up) => (c, w, h) => { // three grains on a short stalk beside the company word, low on the back; up: [x, y] from the middle, the word runs upwards there; a number lifts it by that many mm
    c.save(); if (up > 0) c.translate(0, -up); else if (up) { c.translate(w / 2 + up[0], h / 2 - up[1]); c.rotate(-Math.PI / 2); c.translate(-w / 2, -h * 0.845); }
    c.save(); c.translate(w / 2 - 12.6, h * 0.845); c.fillStyle = c.strokeStyle = '#f00'; c.lineWidth = 0.4; c.beginPath(); c.moveTo(0, 3); c.lineTo(0, 0.4); c.stroke();
    for (const [x, y, a] of [[0, -1.7, 0], [-1.6, 0.5, -0.7], [1.6, 0.5, 0.7]]) { c.beginPath(); c.ellipse(x, y, 0.85, 1.75, a, 0, 7); c.fill(); }
    c.restore(); c.textAlign = 'left'; c.fillStyle = '#f00'; c.font = `600 3.9px ${FONT}`; c.fillText(smallgrain.name.toLowerCase(), w / 2 - 9, h * 0.845 + 1.3, 26); c.restore();
    c.textAlign = 'center'; c.fillStyle = '#0f0'; c.font = `400 1.35px ${FONT}`; c.fillText(`${dev.short}   Model ${dev.modelNumber}   Rated ${rating}`, w / 2, h - 11, 46); c.fillText(smallgrain.madeIn, w / 2, h - 8.8, 46);
  };
  const seventeen = (c, w, h) => { // the word runs upwards low on the left; a small one stands beside the red bar at the top
    const dev = smallgrain.devices.smallgrain17ultra; smallgrainBack(dev, '20 V 4.5 A', [-26.6, -54.4])(c, w, h);
    c.save(); c.translate(w / 2 - 29.3, h / 2 - 71); c.rotate(-Math.PI / 2); c.fillStyle = '#f00'; c.textAlign = 'center'; c.font = `italic 600 2.7px ${FONT}`; c.fillText(dev.name.split(' ').at(-1), 0, 0.6, 5.8); c.restore();
  };
  const motormothBack = (dev, rating, y = -18, size = 1) => (c, w, h) => { // a moth in a thin ring; y = how far below the middle of the back
    c.save(); c.translate(w / 2, h / 2 + y); c.scale(size, size); c.strokeStyle = c.fillStyle = '#f00'; c.lineWidth = 0.35; c.beginPath(); c.arc(0, 0, 6.9, 0, 7); c.stroke();
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(s * 0.5, -0.9); c.bezierCurveTo(s * 1.8, -3.2, s * 4, -4, s * 5.3, -3.4); c.bezierCurveTo(s * 5.4, -1.6, s * 4.3, 0.1, s * 2.6, 0.5); c.lineTo(s * 0.6, 0.3); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(s * 0.6, 0.8); c.lineTo(s * 2.8, 1); c.bezierCurveTo(s * 3.9, 2, s * 3.3, 3.7, s * 2.2, 4.1); c.bezierCurveTo(s * 1.4, 3.2, s * 0.9, 2.2, s * 0.6, 0.8); c.closePath(); c.fill();
      c.lineWidth = 0.28; c.beginPath(); c.moveTo(s * 0.15, -1.8); c.quadraticCurveTo(s * 0.3, -3.6, s * 1.4, -4.4); c.stroke();
    }
    c.beginPath(); c.ellipse(0, 0.5, 0.42, 2.5, 0, 0, 7); c.fill(); c.restore();
    c.fillStyle = '#0f0'; c.textAlign = 'center'; c.font = `400 1.35px ${FONT}`; c.fillText(`${dev.short}   Model ${dev.modelNumber}   Rated ${rating}`, w / 2, h - 11, 46); c.fillText(motormoth.madeIn, w / 2, h - 8.8, 46);
  };
  const ledgeplusBack = (c, w, h) => { // two small lines run upwards beside the cameras; a pinhole for the microphone
    motormothBack(motormoth.devices.ledgeplus, '9 V 2 A')(c, w, h);
    c.save(); c.translate(w / 2 - 8.3, h / 2 - 51); c.rotate(-Math.PI / 2); c.textAlign = 'left'; c.fillStyle = '#0f0'; c.font = `400 2.6px ${FONT}`; c.fillText('108MP', 0, 0, 9); c.font = `400 1.1px ${FONT}`; c.fillText('13-81 mm', 9.8, -1.05, 6); c.fillText('STEADY x2', 9.8, 0, 6); c.restore();
  };
  const samwichBack = (dev, rating) => (c, w, h) => { // company word low on the back, fine print under it
    c.textAlign = 'center'; c.fillStyle = '#f00'; c.font = `800 4.3px ${FONT}`; c.letterSpacing = '0.35px'; c.fillText(samwich.name.toUpperCase(), w / 2, h * 0.805, 30); c.letterSpacing = '0px';
    c.fillStyle = '#0f0'; c.font = `400 1.35px ${FONT}`; c.fillText(`${dev.short}   Model ${dev.modelNumber}   Rated ${rating}`, w / 2, h - 9.4, 46); c.fillText(samwich.madeIn, w / 2, h - 7.2, 46);
  };
  return {
    ...SHARED,
    ...model(slabpro11c, {
      metal: true, mark: slabBack(mango.devices.slabpro11c, '9 V 2.2 A'), cell: { brand: mango.name, model: 'MB-SP11C', volts: 3.78, limit: 4.35, mah: 7680 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#120a06', '#4a1a10', '#b0482a', '#f0a050', '#ffe6b8'], folds: [[0.22, 0.5, 0.3, 0.46, 'rgba(40,150,150,.9)', '#0c3c48', 'rgba(190,245,240,.75)'], [0.54, 0.34, 0.58, 0.46, 'rgba(244,120,70,.92)', '#7a2018', 'rgba(255,222,180,.75)'], [0.84, 0.9, 0.78, 0.86, 'rgba(24,14,20,.95)', '#060204', 'rgba(255,180,130,.5)']] }),
    }),
    ...model(slab10, {
      metal: true, mark: slabBack(mango.devices.slab10, '5 V 4 A'), cell: { brand: mango.name, model: 'MB-S10', volts: 3.8, limit: 4.35, mah: 7606 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#08204f', '#1463b8', '#35a8e6', '#9fe0f2', '#f4f7ff'], folds: [[0.24, 0.36, 0.22, 0.4, 'rgba(255,214,84,.92)', '#c7582a', 'rgba(255,246,200,.8)'], [0.5, 0.4, 0.62, 0.48, 'rgba(244,112,140,.92)', '#7a1f5c', 'rgba(255,220,230,.75)'], [0.8, 0.74, 0.86, 0.72, 'rgba(16,58,128,.96)', '#041230', 'rgba(150,210,255,.5)']] }),
    }),
    ...model(slabmini6, {
      metal: true, mark: slabBack(mango.devices.slabmini6, '9 V 2.2 A'), cell: { brand: mango.name, model: 'MB-SM6', volts: 3.81, limit: 4.35, mah: 5034 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#1b1038', '#4b2a8c', '#8f5fd6', '#d79be8', '#ffd9ec'], folds: [[0.2, 0.3, 0.28, 0.36, 'rgba(150,104,232,.9)', '#2c1660', 'rgba(232,214,255,.8)'], [0.5, 0.42, 0.6, 0.5, 'rgba(236,92,190,.88)', '#5c1670', 'rgba(255,214,240,.75)'], [0.84, 0.72, 0.78, 0.9, 'rgba(30,14,66,.95)', '#0a0418', 'rgba(210,160,250,.5)']] }),
    }),
    ...model(slabpro13b, {
      metal: true, mark: slabBack(mango.devices.slabpro13b, '9 V 2 A'), cell: { brand: mango.name, model: 'MB-SP13B', volts: 3.82, limit: 4.4, mah: 10566 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#1a0508', '#5a0f1c', '#c22f2a', '#f58a3c', '#ffe2a8'], folds: [[0.22, 0.5, 0.26, 0.44, 'rgba(255,120,60,.88)', '#7a1420', 'rgba(255,230,190,.8)'], [0.55, 0.3, 0.62, 0.42, 'rgba(226,50,90,.9)', '#4a0a2a', 'rgba(255,190,205,.75)'], [0.83, 0.92, 0.74, 0.86, 'rgba(40,8,18,.95)', '#0c0206', 'rgba(255,140,120,.5)']] }),
    }),
    ...model(slabpro13a, {
      metal: true, mark: slabBack(mango.devices.slabpro13a, '9 V 2 A'), cell: { brand: mango.name, model: 'MB-SP13', volts: 3.76, limit: 4.35, mah: 9720 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#08221f', '#0f4a48', '#1f8a74', '#8fd07a', '#f7f0a0'], folds: [[0.26, 0.46, 0.22, 0.38, 'rgba(60,200,160,.88)', '#0c5550', 'rgba(210,255,225,.8)'], [0.54, 0.28, 0.64, 0.4, 'rgba(236,214,90,.88)', '#4a7a2a', 'rgba(255,250,205,.75)'], [0.82, 0.92, 0.72, 0.86, 'rgba(8,40,44,.95)', '#021214', 'rgba(130,230,210,.5)']] }),
    }),
    ...model(slabpro11b, {
      metal: true, mark: slabBack(mango.devices.slabpro11b, '9 V 2 A'), cell: { brand: mango.name, model: 'MB-SP11B', volts: 3.78, limit: 4.35, mah: 7680 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#05060f', '#101a4a', '#2f3fb0', '#8a3fc4', '#f06aa8'], folds: [[0.2, 0.56, 0.3, 0.5, 'rgba(60,110,255,.85)', '#141f6e', 'rgba(190,220,255,.8)'], [0.56, 0.3, 0.6, 0.44, 'rgba(236,60,150,.9)', '#4a0f5c', 'rgba(255,190,225,.75)'], [0.84, 0.92, 0.76, 0.86, 'rgba(10,12,40,.95)', '#02030c', 'rgba(120,150,255,.5)']] }),
    }),
    ...model(slabpro11a, {
      metal: true, mark: slabBack(mango.devices.slabpro11a, '9 V 2 A'), cell: { brand: mango.name, model: 'MB-SP11', volts: 3.81, limit: 4.35, mah: 7540 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#33285e', '#7a3f7a', '#d9586a', '#f59a4c', '#ffd98a'], folds: [[0.24, 0.5, 0.2, 0.42, 'rgba(255,176,70,.92)', '#c2452f', 'rgba(255,240,190,.8)'], [0.5, 0.3, 0.62, 0.4, 'rgba(214,70,130,.92)', '#5a1e5c', 'rgba(255,200,220,.7)'], [0.8, 0.9, 0.7, 0.84, 'rgba(50,34,96,.95)', '#120a2a', 'rgba(200,170,250,.5)']] }),
    }),
    ...model(slabair5, {
      metal: true, mark: slabBack(mango.devices.slabair5, '5 V 4 A'), cell: { brand: mango.name, model: 'MB-SA5', volts: 3.77, limit: 4.35, mah: 7606 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#1d1a4a', '#4a3a92', '#9a72c8', '#eab7cf', '#fff0dc'], folds: [[0.34, 0.24, 0.4, 0.3, 'rgba(84,96,190,.9)', '#23205c', 'rgba(210,214,255,.8)'], [0.62, 0.72, 0.56, 0.66, 'rgba(236,160,190,.9)', '#8a4a9c', 'rgba(255,235,240,.75)'], [0.86, 0.78, 0.92, 0.84, 'rgba(34,26,80,.95)', '#0a0820', 'rgba(190,170,240,.5)']] }),
    }),
    ...model(slabair4, {
      metal: true, mark: slabBack(mango.devices.slabair4, '5 V 4 A'), cell: { brand: mango.name, model: 'MB-SA4', volts: 3.8, limit: 4.35, mah: 7606 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#e9f3e2', '#a9d6b2', '#5aa58c', '#2b6a78', '#12283f'], folds: [[0.3, 0.44, 0.34, 0.5, 'rgba(250,196,150,.9)', '#d4637a', 'rgba(255,244,226,.8)'], [0.6, 0.5, 0.64, 0.52, 'rgba(120,190,170,.9)', '#256478', 'rgba(230,255,240,.7)'], [0.78, 0.9, 0.8, 0.88, 'rgba(18,42,70,.95)', '#060f1e', 'rgba(150,210,220,.5)']] }),
    }),
    ...model(slab9, {
      metal: true, mark: slabBack(mango.devices.slab9, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-S9', volts: 3.73, limit: 4.3, mah: 8686 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#0d1f3c', '#1f5b8f', '#59b7c9', '#c9ecd8', '#fbfbe6'], folds: [[0.4, 0.3, 0.5, 0.36, 'rgba(38,120,150,.9)', '#0f3558', 'rgba(210,250,240,.8)'], [0.56, 0.66, 0.5, 0.62, 'rgba(120,206,190,.9)', '#1c6a7c', 'rgba(240,255,240,.7)'], [0.8, 0.74, 0.9, 0.82, 'rgba(12,34,64,.95)', '#040c1a', 'rgba(130,210,220,.5)']] }),
    }),
    ...model(slab8, {
      metal: true, mark: slabBack(mango.devices.slab8, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-S8', volts: 3.73, limit: 4.3, mah: 8686 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 210, sky: ['#2b1230', '#8a2f56', '#f07a4a', '#ffc46b', '#fff1cf'], folds: [[0.34, 0.5, 0.36, 0.52, 'rgba(255,120,90,.9)', '#8c1f4a', 'rgba(255,226,190,.8)'], [0.58, 0.48, 0.7, 0.56, 'rgba(255,176,84,.9)', '#c2453a', 'rgba(255,240,200,.7)'], [0.82, 0.9, 0.72, 0.8, 'rgba(70,20,60,.95)', '#1a0718', 'rgba(255,170,150,.5)']] }),
    }),
    ...model(flourish27, { // the raised top of the back: ribbed glass above, brushed metal below, a dark seam under each
      hide: 'weave', two: { above: 45.6, hide: 0.35, dark: 1, ink: 0, grain: true, badge: (c, w) => {
        for (let y = 0; y < 45.6; y += 0.5) { const low = y >= 25.4, v = low ? 236 + 10 * Math.sin(y * 9.7) : 214; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(0, y, w, 0.52); if (!low) { c.fillStyle = 'rgb(160,160,160)'; c.fillRect(0, y, w, 0.14); } }
        c.fillStyle = 'rgb(50,50,50)'; c.fillRect(0, 25.3, w, 0.22); c.fillRect(0, 45.3, w, 0.3); c.textAlign = 'center'; c.font = `500 1.7px ${FONT}`; c.fillText('tuned by ear', w / 2 - 1.3, 32.6); c.font = `600 3.4px ${FONT}`; c.fillText('))) (((', w / 2 - 1.3, 37);
      } },
      mark: motormothBack(motormoth.devices.flourish27, '20 V 4.5 A', 4, 1), cell: { brand: motormoth.name, model: 'MB-FL27', volts: 3.79, limit: 4.53, mah: 7000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: motormoth.name, sky: ['#0b0d0c', '#27302b', '#a9b8a6'], folds: [[0.36, 0.52, 0.64, 0.4, '#dfe7d8', '#5e6c58', 'rgba(255,255,245,.8)'], [0.6, 0.7, 0.5, 0.72, '#3c4a35', '#10140e', 'rgba(210,225,190,.5)'], [0.86, 0.8, 0.9, 0.78, '#171b14', '#050605', 'rgba(200,215,180,.35)']] }),
    }),
    ...model(flourish, {
      hide: 'weave', mark: motormothBack(motormoth.devices.flourish, '20 V 4.5 A', -13, 0.9), cell: { brand: motormoth.name, model: 'MB-FL1', volts: 3.74, limit: 4.53, mah: 5200, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: motormoth.name, sky: ['#14150f', '#4d4b2a', '#d8c68a'], folds: [[0.42, 0.5, 0.6, 0.46, '#e9d9a4', '#7b6a34', 'rgba(255,248,220,.75)'], [0.62, 0.74, 0.56, 0.7, '#6f7346', '#23240f', 'rgba(230,235,190,.55)'], [0.88, 0.78, 0.88, 0.8, '#26220f', '#070603', 'rgba(255,225,150,.35)']] }),
    }),
    ...model(ledge60pro, {
      hide: 'weave', two: { from: -1, dark: 1, ink: 0, badge: () => {} }, mark: motormothBack(motormoth.devices.ledge60pro, '20 V 4.5 A', -11, 0.9), cell: { brand: motormoth.name, model: 'MB-60P', volts: 3.88, limit: 4.53, mah: 6000, light: true }, // second material: the leather-like back
      wall: (c, w, h) => lock(c, w, h, { brand: motormoth.name, sky: ['#0b1030', '#2b45d6', '#9fb4ff'], folds: [[0.4, 0.56, 0.42, 0.52, '#ff9fc4', '#6d2a8a', 'rgba(255,235,250,.75)'], [0.66, 0.6, 0.74, 0.62, '#4f7bff', '#101a56', 'rgba(210,225,255,.6)'], [0.86, 0.9, 0.78, 0.88, '#1c1440', '#05030f', 'rgba(190,170,255,.4)']] }),
    }),
    ...model(ledge50ultra, {
      hide: 0.3, mark: motormothBack(motormoth.devices.ledge50ultra, '20 V 6.25 A', 0, 0.85), cell: { brand: motormoth.name, model: 'MB-50U', volts: 3.89, limit: 4.48, mah: 4500, light: true },
      two: { from: 999, ink: 0.35, grain: true, badge: (c, w, h) => { // second material: pale wood, the grain runs from top to bottom
        c.fillStyle = '#d6c6a2'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 5200; i++) { const u = (i * 0.754877666) % 1, v = (i * 0.569840291) % 1, k = (i * 0.618033989) % 1; c.fillStyle = `rgba(${k > 0.45 ? '146,118,74' : '244,234,208'},${0.12 + 0.34 * k * k})`; c.fillRect((u + 0.02 * Math.sin(i * 12.9898)) * w, (v * 1.3 - 0.3) * h, 0.08 + 0.22 * ((k * 7) % 1), h * (0.04 + 0.26 * ((k * 13) % 1))); }
      } },
      wall: (c, w, h) => lock(c, w, h, { brand: motormoth.name, sky: ['#2a1a12', '#a8562e', '#f3c08e'], folds: [[0.36, 0.5, 0.56, 0.42, '#ffd9ae', '#c2703a', 'rgba(255,245,225,.8)'], [0.6, 0.72, 0.58, 0.7, '#7a8f86', '#22332e', 'rgba(225,240,230,.6)'], [0.88, 0.76, 0.86, 0.82, '#3a2418', '#0c0705', 'rgba(255,200,150,.4)']] }),
    }),
    ...model(ledge40pro, {
      mark: motormothBack(motormoth.devices.ledge40pro, '20 V 6.25 A', 0, 0.9), cell: { brand: motormoth.name, model: 'MB-40P', volts: 3.89, limit: 4.48, mah: 4600, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: motormoth.name, sky: ['#071a2e', '#1d5a86', '#9fd0e6'], folds: [[0.44, 0.52, 0.4, 0.56, '#e8f3f8', '#3a86b4', 'rgba(255,255,255,.8)'], [0.64, 0.58, 0.72, 0.5, '#f0a27a', '#7a2a4a', 'rgba(255,225,205,.7)'], [0.84, 0.76, 0.8, 0.9, '#2a6a9a', '#04101e', 'rgba(170,220,250,.6)']] }),
    }),
    ...model(ledge30ultra, {
      mark: motormothBack(motormoth.devices.ledge30ultra, '20 V 6.25 A', -2, 0.8), cell: { brand: motormoth.name, model: 'MB-30U', volts: 3.89, limit: 4.48, mah: 4610 },
      wall: (c, w, h) => lock(c, w, h, { brand: motormoth.name, sky: ['#0b0b10', '#2a1c3a', '#c2542e'], folds: [[0.46, 0.34, 0.6, 0.24, '#ffb25a', '#6a1a2c', 'rgba(255,230,190,.8)'], [0.7, 0.5, 0.76, 0.44, '#8a4ad8', '#160a2c', 'rgba(225,205,255,.6)'], [0.88, 0.72, 0.94, 0.7, '#d83a5a', '#0c0614', 'rgba(255,200,205,.5)']] }),
    }),
    ...model(ledge30pro, {
      mark: motormothBack(motormoth.devices.ledge30pro, '10 V 6.8 A', -16, 0.9), cell: { brand: motormoth.name, model: 'MB-30P', volts: 3.87, limit: 4.45, mah: 4800, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: motormoth.name, sky: ['#081a24', '#0f4a5c', '#e8b04a'], folds: [[0.48, 0.26, 0.66, 0.32, '#58d6c8', '#0a2a4a', 'rgba(210,255,245,.8)'], [0.7, 0.46, 0.86, 0.5, '#ff8a4a', '#3a0f2c', 'rgba(255,225,190,.7)'], [0.88, 0.68, 0.98, 0.7, '#2f7ad0', '#050a1a', 'rgba(180,215,255,.5)']] }),
    }),
    ...model(ledge20pro, {
      shiny: true, two: { from: -1, dark: 1, ink: 0, badge: () => {} }, mark: motormothBack(motormoth.devices.ledge20pro, '9 V 3 A', -14.4, 0.9), // second material: the leather back
      cell: { brand: motormoth.name, model: 'MB-20P', volts: 3.89, limit: 4.48, mah: 4500, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: motormoth.name, sky: ['#05060f', '#141a4a', '#1c6fd6'], folds: [[0.5, 0.2, 0.62, 0.3, '#48c2ff', '#2a1a8c', 'rgba(200,240,255,.8)'], [0.72, 0.42, 0.8, 0.46, '#ff5fb0', '#1a0a3c', 'rgba(255,210,240,.7)'], [0.86, 0.7, 0.96, 0.66, '#2a48e0', '#04050f', 'rgba(170,200,255,.5)']] }),
    }),
    ...model(ledgeplus, {
      mark: ledgeplusBack, cell: { brand: motormoth.name, model: 'MB-01P', volts: 3.87, limit: 4.45, mah: 5000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: motormoth.name, left: 84, sky: ['#0a1022', '#1d2f5e', '#d8566a'], folds: [[0.44, 0.3, 0.7, 0.36, '#ff9f6b', '#5a1236', 'rgba(255,220,190,.8)'], [0.74, 0.5, 0.92, 0.56, '#3f63d8', '#070a1c', 'rgba(190,210,255,.6)']] }),
    }),
    ...model(smallgrain17ultra, {
      mark: seventeen, cell: { brand: smallgrain.name, model: 'GB-17U', volts: 3.81, limit: 4.55, mah: 6000 },
      two: { from: 999, ink: 0.15, badge: (c, w, h) => { // green version: pale mineral specks in the paint
        c.fillStyle = '#274a3f'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 9000; i++) { const u = (i * 0.754877666) % 1, v = (i * 0.569840291) % 1, k = (i * 0.618033989) % 1; c.fillStyle = `rgba(${k > 0.7 ? '232,236,214' : '120,178,150'},${0.15 + 0.5 * k * k})`; c.fillRect((u + 0.013 * Math.sin(i * 12.9898)) * w, (v + 0.011 * Math.sin(i * 78.233)) * h, 0.06 + 0.1 * k, 0.06 + 0.1 * k); }
      } },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 84, sky: ['#02060a', '#06351f', '#7fe06a'], folds: [[0.12, 0.3, 0.98, 0.62, '#c4f06a', '#031a12', 'rgba(230,255,200,.7)'], [0.0, 0.62, 0.72, 0.9, '#2f6be0', '#020608', 'rgba(200,225,255,.45)']] }),
    }),
    ...model(smallgrain17, {
      mark: smallgrainBack(smallgrain.devices.smallgrain17, '20 V 5 A', 5.4), cell: { brand: smallgrain.name, model: 'GB-17A', volts: 3.81, limit: 4.55, mah: 6330 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 91, sky: ['#04140e', '#0c7a4c', '#9ff0a8'], folds: [[0.0, 0.42, 0.52, 0.72, '#3be06c', '#032417', 'rgba(210,255,215,.6)'], [0.5, 0.36, 0.98, 0.78, '#17b45c', '#02140d', 'rgba(210,255,215,.6)']] }),
    }),
    ...model(smallgrain15ultra, {
      mark: smallgrainBack(smallgrain.devices.smallgrain15ultra, '20 V 4.5 A', [-26.2, -53.8]), cell: { brand: smallgrain.name, model: 'GB-15U', volts: 3.69, limit: 4.42, mah: 5410 },
      two: { from: 20.1, dark: 0.15, badge: (c, w, h) => { // silver version: small black plate with a red line high on the metal strip
        c.save(); c.translate(w / 2 - 27.7, h / 2 - 69.9); c.rotate(-Math.PI / 2); c.fillStyle = '#141416'; c.beginPath(); c.roundRect(-3.7, -3, 7.4, 6, 1.3); c.fill(); c.fillStyle = '#e2281e'; c.fillRect(-2.7, 1.3, 5.4, 0.5); c.fillStyle = '#f4f4f2'; c.textAlign = 'center'; c.font = `italic 600 2.5px ${FONT}`; c.fillText(smallgrain.devices.smallgrain15ultra.name.split(' ').at(-1), 0, 0.3, 5.6); c.restore();
      } },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 81, sky: ['#0c0d0f', '#4b4d52', '#c9cacc'], folds: [[0.3, 0.4, 1.0, 0.66, '#b9babd', '#55575b', 'rgba(255,255,255,.45)'], [0.02, 0.62, 0.62, 0.9, '#1a1b1d', '#050506', 'rgba(255,255,255,.2)']] }),
    }),
    ...model(smallgrain15, {
      mark: smallgrainBack(smallgrain.devices.smallgrain15, '20 V 4.5 A', [-22.5, -50]), cell: { brand: smallgrain.name, model: 'GB-15A', volts: 3.8, limit: 4.48, mah: 5240 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 88, sky: ['#2f86d6', '#8cc8ee', '#eef7e4'], folds: [[0.02, 0.66, 0.5, 0.86, '#a6d98a', '#3f8a3c', 'rgba(255,255,255,.5)'], [0.56, 0.44, 0.96, 0.7, '#7cc46a', '#2c7434', 'rgba(255,255,255,.35)']] }),
    }),
    ...model(smallgrain14ultra, {
      hide: true, mark: smallgrainBack(smallgrain.devices.smallgrain14ultra, '20 V 4.5 A', [-22, -55]), cell: { brand: smallgrain.name, model: 'GB-14U', volts: 3.86, limit: 4.5, mah: 5000 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 73, sky: ['#120d0a', '#7a4526', '#f0c58a'], folds: [[0.08, 0.6, 0.46, 0.84, '#2a1810', '#0b0705', 'rgba(255,220,170,.3)'], [0.52, 0.5, 0.92, 0.76, '#6b3a20', '#140b07', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(smallgrain13ultra, {
      hide: true, mark: smallgrainBack(smallgrain.devices.smallgrain13ultra, '20 V 4.5 A', [-21, -56]), cell: { brand: smallgrain.name, model: 'GB-13U', volts: 3.88, limit: 4.48, mah: 5000 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 77, sky: ['#0a1a10', '#2f6a3c', '#a9dc8e'], folds: [[0.1, 0.66, 0.5, 0.86, '#0d1c12', '#050806', 'rgba(200,255,180,.3)'], [0.6, 0.56, 0.94, 0.78, '#24502e', '#08110b', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(smallgrain14, {
      mark: smallgrainBack(smallgrain.devices.smallgrain14, '20 V 4.5 A'), cell: { brand: smallgrain.name, model: 'GB-14A', volts: 3.87, limit: 4.5, mah: 4610 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 81, sky: ['#0f1a2c', '#3f6f9c', '#e6c7a4'], folds: [[0.24, 0.4, 0.52, 0.64, '#f1d9b8', '#6d8fb0', 'rgba(255,255,255,.24)'], [0.62, 0.52, 0.88, 0.74, '#5c86ad', '#16233a', 'rgba(255,255,255,.16)']] }),
    }),
    ...model(smallgrain13pro, {
      shiny: true, mark: smallgrainBack(smallgrain.devices.smallgrain13pro, '20 V 6 A'), cell: { brand: smallgrain.name, model: 'GB-13P', volts: 3.89, limit: 4.48, mah: 4820 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 73, sky: ['#141418', '#5a4a3c', '#d9c3a3'], folds: [[0.16, 0.42, 0.46, 0.68, '#efe0c8', '#8a6c50', 'rgba(255,255,255,.22)'], [0.66, 0.46, 0.92, 0.72, '#a98a68', '#231d1a', 'rgba(255,255,255,.16)']] }),
    }),
    ...model(smallgrain13, {
      mark: smallgrainBack(smallgrain.devices.smallgrain13, '20 V 3.35 A'), cell: { brand: smallgrain.name, model: 'GB-13A', volts: 3.88, limit: 4.48, mah: 4500 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 68, sky: ['#16231f', '#4f7a68', '#dfe6cf'], folds: [[0.2, 0.44, 0.48, 0.66, '#e9efd9', '#5f8f7c', 'rgba(255,255,255,.24)'], [0.7, 0.5, 0.9, 0.7, '#86a878', '#1d2f29', 'rgba(255,255,255,.16)']] }),
    }),
    ...model(smallgrain12pro, {
      mark: smallgrainBack(smallgrain.devices.smallgrain12pro, '20 V 6.0 A'), cell: { brand: smallgrain.name, model: 'GB-12P', volts: 3.87, limit: 4.45, mah: 4600 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 72, sky: ['#1a1f33', '#5c6f9e', '#d7c3d6'], folds: [[0.26, 0.4, 0.54, 0.62, '#e9d7ea', '#6f7fb0', 'rgba(255,255,255,.26)'], [0.74, 0.54, 0.88, 0.66, '#9a7fa6', '#222a44', 'rgba(255,255,255,.16)']] }),
    }),
    ...model(smallgrain12, {
      mark: smallgrainBack(smallgrain.devices.smallgrain12, '11 V 6.1 A'), cell: { brand: smallgrain.name, model: 'GB-12A', volts: 3.89, limit: 4.48, mah: 4500 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 72, sky: ['#dfe6f5', '#a9bbdc', '#d7c3d6'], folds: [[0.24, 0.42, 0.5, 0.66, '#f3eef8', '#8fa4d0', 'rgba(255,255,255,.3)'], [0.78, 0.56, 0.9, 0.7, '#c6a9c8', '#5c6f9e', 'rgba(255,255,255,.2)']] }),
    }),
    ...model(smallgrain11ultra, {
      shiny: true, mark: smallgrainBack(smallgrain.devices.smallgrain11ultra, '11 V 6.1 A'), cell: { brand: smallgrain.name, model: 'GB-11U', volts: 3.87, limit: 4.45, mah: 5000 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 84, sky: ['#120c0a', '#5a2f1c', '#e0a060'], folds: [[0.3, 0.38, 0.56, 0.6, '#ffd9a0', '#a8552a', 'rgba(255,255,255,.22)'], [0.72, 0.52, 0.84, 0.62, '#4a2418', '#0c0706', 'rgba(255,255,255,.12)']] }),
    }),
    ...model(smallgrain11, {
      mark: smallgrainBack(smallgrain.devices.smallgrain11, '11 V 5.0 A'), cell: { brand: smallgrain.name, model: 'GB-11A', volts: 3.87, limit: 4.45, mah: 4600 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 84, sky: ['#0a1420', '#2c5a78', '#e8c9a4'], folds: [[0.28, 0.4, 0.58, 0.58, '#f7e3c4', '#4f86a0', 'rgba(255,255,255,.24)'], [0.7, 0.54, 0.86, 0.6, '#1d3c55', '#060c14', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(smallgrain10ultra, {
      shiny: true, mark: smallgrainBack(smallgrain.devices.smallgrain10ultra, '20 V 6.0 A'), cell: { brand: smallgrain.name, model: 'GB-10U', volts: 3.87, limit: 4.45, mah: 4500 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 84, sky: ['#120f1c', '#6b3f63', '#f3a56b'], folds: [[0.28, 0.4, 0.58, 0.58, '#ffd9a8', '#a9525c', 'rgba(255,255,255,.24)'], [0.7, 0.54, 0.86, 0.6, '#4b2a55', '#0d0815', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(smallgrain10pro, {
      shiny: true, mark: smallgrainBack(smallgrain.devices.smallgrain10pro, '10 V 5.0 A'), cell: { brand: smallgrain.name, model: 'GB-10P', volts: 3.87, limit: 4.45, mah: 4500 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 84, sky: ['#141d2e', '#5c7fa6', '#f1d9c6'], folds: [[0.34, 0.42, 0.5, 0.62, '#fbeee0', '#b58a78', 'rgba(255,255,255,.24)'], [0.72, 0.58, 0.8, 0.62, '#35547c', '#0c1424', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(smallgrain10, {
      shiny: true, mark: smallgrainBack(smallgrain.devices.smallgrain10, '10 V 3.0 A'), cell: { brand: smallgrain.name, model: 'GB-10A', volts: 3.85, limit: 4.4, mah: 4680 },
      wall: (c, w, h) => lock(c, w, h, { brand: smallgrain.name, left: 84, sky: ['#0d2b2a', '#2f8f7d', '#f0c08a'], folds: [[0.3, 0.4, 0.56, 0.6, '#f6dcae', '#c98a4e', 'rgba(255,255,255,.24)'], [0.7, 0.56, 0.84, 0.6, '#1f6f62', '#082220', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap10proxl, {
      mark: askalotBack(askalot.devices.bitmap10proxl, '9 V 3.0 A', -2, 1.4), cell: { brand: askalot.name, model: 'AQ-10X', volts: 3.9, limit: 4.5, mah: 5200 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#dce6ee', '#8fa3b8', '#1f2c3a'], folds: [[0.24, 0.42, 0.5, 0.6, '#e4ecc8', '#93a56a', 'rgba(255,255,255,.24)'], [0.72, 0.32, 0.82, 0.52, '#46607a', '#101a26', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap10pro, {
      mark: askalotBack(askalot.devices.bitmap10pro, '9 V 3.0 A', -2, 1.4), cell: { brand: askalot.name, model: 'AQ-10P', volts: 3.9, limit: 4.5, mah: 4870 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#dce6ee', '#8fa3b8', '#1f2c3a'], folds: [[0.24, 0.42, 0.5, 0.6, '#e4ecc8', '#93a56a', 'rgba(255,255,255,.24)'], [0.72, 0.32, 0.82, 0.52, '#46607a', '#101a26', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap10, {
      shiny: true, mark: askalotBack(askalot.devices.bitmap10, '9 V 3.0 A', -2, 1.4), cell: { brand: askalot.name, model: 'AQ-10S', volts: 3.9, limit: 4.5, mah: 4970, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#c9d6ff', '#5f7fe6', '#15204f'], folds: [[0.26, 0.46, 0.44, 0.62, '#e9f0a8', '#8fa24a', 'rgba(255,255,255,.24)'], [0.74, 0.36, 0.82, 0.5, '#33489c', '#0c1230', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap9proxl, {
      mark: askalotBack(askalot.devices.bitmap9proxl, '9 V 4.1 A', -2, 1.4), cell: { brand: askalot.name, model: 'AQ-09X', volts: 3.89, limit: 4.48, mah: 5060 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#e9dcc6', '#c79a6b', '#3a2a26'], folds: [[0.24, 0.42, 0.5, 0.64, '#f7efe0', '#a67a52', 'rgba(255,255,255,.24)'], [0.74, 0.34, 0.82, 0.5, '#6e4a3c', '#1d1412', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap9pro, {
      mark: askalotBack(askalot.devices.bitmap9pro, '9 V 3.0 A', -2, 1.3), cell: { brand: askalot.name, model: 'AQ-09S', volts: 3.89, limit: 4.48, mah: 4700 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#dfe4e1', '#9aaaa3', '#24302e'], folds: [[0.3, 0.44, 0.52, 0.62, '#f3ece0', '#a88f78', 'rgba(255,255,255,.24)'], [0.7, 0.3, 0.84, 0.52, '#4a5f5a', '#141d1c', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap9, {
      shiny: true, mark: askalotBack(askalot.devices.bitmap9, '9 V 3.0 A', -2, 1.3), cell: { brand: askalot.name, model: 'AQ-09S', volts: 3.89, limit: 4.48, mah: 4700 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#f7d9dc', '#e28f9d', '#5b2b3f'], folds: [[0.28, 0.5, 0.46, 0.6, '#f6e6d8', '#c98f86', 'rgba(255,255,255,.24)'], [0.72, 0.36, 0.8, 0.5, '#8d3f58', '#2f1424', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap8pro, {
      mark: askalotBack(askalot.devices.bitmap8pro, '9 V 3.0 A', -2, 1.3), cell: { brand: askalot.name, model: 'AQ-08P', volts: 3.88, limit: 4.48, mah: 5050 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#cfe3f2', '#8fb4d2', '#33506e'], folds: [[0.3, 0.46, 0.5, 0.54, '#e9d9bd', '#a98d62', 'rgba(255,255,255,.24)'], [0.74, 0.62, 0.8, 0.72, '#24405c', '#0d1826', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap8, {
      shiny: true, mark: askalotBack(askalot.devices.bitmap8, '9 V 3.0 A', -2, 1.3), cell: { brand: askalot.name, model: 'AQ-08S', volts: 3.89, limit: 4.48, mah: 4575 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#f2d6c9', '#d69a86', '#6e4a52'], folds: [[0.3, 0.42, 0.56, 0.5, '#f0b9a0', '#a8604f', 'rgba(255,255,255,.24)'], [0.7, 0.7, 0.86, 0.78, '#54353f', '#211219', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap7pro, {
      mark: askalotBack(askalot.devices.bitmap7pro, '9 V 2.55 A', -2, 1.3), cell: { brand: askalot.name, model: 'AQ-07P', volts: 3.85, limit: 4.43, mah: 5000 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#e8d9c2', '#b89f86', '#4f5a55'], folds: [[0.54, 0.46, 0.7, 0.5, '#d8c2a2', '#8c7a66', 'rgba(255,255,255,.22)'], [0.76, 0.66, 0.84, 0.74, '#33423f', '#141d1c', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap7, {
      mark: askalotBack(askalot.devices.bitmap7, '9 V 2.23 A', -2, 1.25), cell: { brand: askalot.name, model: 'AQ-07A', volts: 3.86, limit: 4.45, mah: 4355 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#e9ecc4', '#b9c58a', '#6a8a7c'], folds: [[0.6, 0.48, 0.72, 0.54, '#f3d2a0', '#c98a58', 'rgba(255,255,255,.22)'], [0.78, 0.7, 0.86, 0.75, '#2c4a48', '#122220', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap6pro, {
      mark: askalotBack(askalot.devices.bitmap6pro, '9 V 2.55 A', 1, 1.3), cell: { brand: askalot.name, model: 'AQ-06P', volts: 3.85, limit: 4.43, mah: 5003 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#f6e7c4', '#efb46a', '#8a4a3c'], folds: [[0.56, 0.44, 0.66, 0.52, '#fbe0a6', '#d98a3e', 'rgba(255,255,255,.24)'], [0.74, 0.68, 0.86, 0.72, '#4c2a3c', '#1c1220', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap6, {
      mark: askalotBack(askalot.devices.bitmap6, '9 V 2.5 A', -2, 1.25), cell: { brand: askalot.name, model: 'AQ-06A', volts: 3.86, limit: 4.44, mah: 4614 },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, sky: ['#dfe6d2', '#a9c4a0', '#4f7a6e'], folds: [[0.58, 0.44, 0.7, 0.5, '#f0b9a6', '#d0705a', 'rgba(255,255,255,.22)'], [0.76, 0.66, 0.84, 0.72, '#6c2f3a', '#2a1420', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(bitmap5, {
      mark: askalotBack(askalot.devices.bitmap5, '9 V 2 A'), cell: { brand: askalot.name, model: 'AQ-05A', volts: 3.87, limit: 4.45, mah: 4080, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: askalot.name, left: 58, sky: ['#f0d9c4', '#e6a98a', '#7a5a78'], folds: [[0.62, 0.5, 0.74, 0.56, '#c9d8c8', '#6f9488', 'rgba(255,255,255,.25)'], [0.78, 0.7, 0.86, 0.74, '#31545a', '#142a34', 'rgba(255,255,255,.14)']] }),
    }),
    ...model(milkyway26ultra, {
      mark: samwichBack(samwich.devices.milkyway26ultra, '10 V 6 A'), cell: { brand: samwich.name, model: 'SB-26C', volts: 3.9, limit: 4.5, mah: 5000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#130f2e', '#5a4fa0', '#d9d2f2'], flowers: { seed: 131, colours: [['#c9c0f4', '#6656b8'], ['#ece6f8', '#a394cf'], ['#b3c6f2', '#4f66b0']] } }),
    }),
    ...model(milkyway26plus, {
      mark: samwichBack(samwich.devices.milkyway26plus, '10 V 4.5 A'), cell: { brand: samwich.name, model: 'SB-26B', volts: 3.9, limit: 4.5, mah: 4900, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#0c1a33', '#4a78b8', '#d6e8f5'], flowers: { seed: 127, colours: [['#b9d6f2', '#4f7fbd'], ['#e6eef7', '#93acc9'], ['#b8b4f0', '#544fa8']] } }),
    }),
    ...model(milkyway26, {
      mark: samwichBack(samwich.devices.milkyway26, '9 V 2.77 A'), cell: { brand: samwich.name, model: 'SB-26A', volts: 3.9, limit: 4.5, mah: 4300, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#17142e', '#5a5fb0', '#d9d3f0'], flowers: { seed: 126, colours: [['#cdbff5', '#6a5cb8'], ['#f0e6f7', '#b49bd0'], ['#9fb8f2', '#3c4fa6']] } }),
    }),
    ...model(milkyway25ultra, {
      mark: samwichBack(samwich.devices.milkyway25ultra, '10 V 4.5 A'), cell: { brand: samwich.name, model: 'SB-25D', volts: 3.88, limit: 4.47, mah: 5000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#0f1522', '#3d5674', '#b9c9d8'], flowers: { seed: 97, colours: [['#9fc3e6', '#33587f'], ['#dfe9f2', '#7d97b2'], ['#c8b9a2', '#6c5a44']] } }),
    }),
    ...model(milkyway25edge, {
      mark: samwichBack(samwich.devices.milkyway25edge, '9 V 2.77 A'), cell: { brand: samwich.name, model: 'SB-25C', volts: 3.9, limit: 4.5, mah: 3900, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#14161d', '#56657c', '#dfe6ee'], flowers: { seed: 83, colours: [['#e8eef4', '#8296ac'], ['#c4d3e2', '#526a86'], ['#f6f1e6', '#b3a88e']] } }),
    }),
    ...model(milkyway25plus, {
      mark: samwichBack(samwich.devices.milkyway25plus, '10 V 4.5 A'), cell: { brand: samwich.name, model: 'SB-25B', volts: 3.88, limit: 4.47, mah: 4900, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#0f1f2a', '#3c8a96', '#d5f0e6'], flowers: { seed: 59, colours: [['#c9ece0', '#4f9f92'], ['#eef6ea', '#a8c7a0'], ['#8fd0d8', '#2f6f86']] } }),
    }),
    ...model(milkyway25, {
      mark: samwichBack(samwich.devices.milkyway25, '9 V 2.77 A'), cell: { brand: samwich.name, model: 'SB-25A', volts: 3.9, limit: 4.5, mah: 4000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#10182e', '#3f6aa8', '#cfe6f4'], flowers: { seed: 53, colours: [['#bfe0f5', '#5a94c8'], ['#e9f3f2', '#9fc4c0'], ['#8fb4f0', '#3a56a8']] } }),
    }),
    ...model(milkyway24ultra, {
      mark: samwichBack(samwich.devices.milkyway24ultra, '10 V 4.5 A'), cell: { brand: samwich.name, model: 'SB-24C', volts: 3.88, limit: 4.47, mah: 5000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#1a1a1f', '#6a5f58', '#e3c39a'], flowers: { seed: 47, colours: [['#e8c48f', '#a06f3a'], ['#b8b3ab', '#5f5a54'], ['#d99a72', '#8a4e30'], ['#8f8aa6', '#48445a']] } }),
    }),
    ...model(milkyway24plus, {
      mark: samwichBack(samwich.devices.milkyway24plus, '10 V 4.5 A'), cell: { brand: samwich.name, model: 'SB-24B', volts: 3.88, limit: 4.47, mah: 4900, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#141d2b', '#4b6a88', '#f0d3b4'], flowers: { seed: 43, colours: [['#f0c9a0', '#b87a4c'], ['#a9c4dc', '#456a8c'], ['#e9dcc4', '#ab9468'], ['#c9b4d8', '#75588f']] } }),
    }),
    ...model(milkyway24, {
      mark: samwichBack(samwich.devices.milkyway24, '9 V 2.77 A'), cell: { brand: samwich.name, model: 'SB-24A', volts: 3.88, limit: 4.47, mah: 4000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#1b1626', '#5a4a78', '#e8c9a8'], flowers: { seed: 41, colours: [['#b9a7dc', '#5b4a8a'], ['#f1d9a6', '#c1924e'], ['#9fb8dc', '#40587f'], ['#e7c3cf', '#a0647d']] } }),
    }),
    ...model(milkyway23ultra, {
      mark: samwichBack(samwich.devices.milkyway23ultra, '10 V 4.5 A'), cell: { brand: samwich.name, model: 'SB-23C', volts: 3.88, limit: 4.47, mah: 5000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#10201b', '#3f5f52', '#e6dfc8'], flowers: { seed: 37, colours: [['#cfe0d2', '#5c8069'], ['#f0e6cf', '#bda56f'], ['#8fae9b', '#2f4d3f'], ['#e0d6ea', '#8d7cad']] } }),
    }),
    ...model(milkyway23plus, {
      mark: samwichBack(samwich.devices.milkyway23plus, '10 V 4.5 A'), cell: { brand: samwich.name, model: 'SB-23B', volts: 3.88, limit: 4.47, mah: 4700, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#2a2238', '#8d78a8', '#f0dfd0'], flowers: { seed: 31, colours: [['#e3d4ee', '#9a83bd'], ['#f6ead6', '#c9ab7c'], ['#b9d0c0', '#4f6e5c'], ['#c6cbd8', '#6a7288']] } }),
    }),
    ...model(milkyway23, {
      mark: samwichBack(samwich.devices.milkyway23, '9 V 2.77 A'), cell: { brand: samwich.name, model: 'SB-23A', volts: 3.88, limit: 4.47, mah: 3900, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#141b2c', '#4a5f8c', '#e3d3e6'], flowers: { seed: 29, colours: [['#d9cfe8', '#8a7bb0'], ['#a9bfe6', '#4c6399'], ['#f2e3c9', '#bfa071'], ['#c5d8b8', '#5f7d56']] } }),
    }),
    ...model(milkyway22ultra, {
      mark: samwichBack(samwich.devices.milkyway22ultra, '10 V 4.5 A'), cell: { brand: samwich.name, model: 'SB-22C', volts: 3.88, limit: 4.45, mah: 5000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#1a1016', '#5e2430', '#c98a6a'], flowers: { seed: 28, colours: [['#8f2f3f', '#3f121c'], ['#c4574f', '#6a2228'], ['#e8b48c', '#a4633f'], ['#5c3a52', '#26131f']] } }),
    }),
    ...model(milkyway22plus, {
      mark: samwichBack(samwich.devices.milkyway22plus, '10 V 4.5 A'), cell: { brand: samwich.name, model: 'SB-22B', volts: 3.88, limit: 4.47, mah: 4500, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#3b1f2b', '#a8606a', '#f0cdb0'], flowers: { seed: 27, colours: [['#f3c2ae', '#b06f62'], ['#e59a9a', '#8f434e'], ['#f7e2cc', '#bf9478'], ['#c98aa0', '#6f3550']] } }),
    }),
    ...model(milkyway22, {
      mark: samwichBack(samwich.devices.milkyway22, '9 V 2.77 A'), cell: { brand: samwich.name, model: 'SB-22A', volts: 3.88, limit: 4.47, mah: 3700, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#0f2a26', '#2f6a5a', '#d8c9a8'], flowers: { seed: 26, colours: [['#e9d9b0', '#a07f45'], ['#7fb8a0', '#1f5344'], ['#f0b9a0', '#a85f48'], ['#cfe3d2', '#5f8f7a']] } }),
    }),
    ...model(milkyway21ultra, {
      mark: samwichBack(samwich.devices.milkyway21ultra, '9 V 2.77 A'), cell: { brand: samwich.name, model: 'SB-21C', volts: 3.88, limit: 4.45, mah: 5000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#0c0d12', '#33343c', '#8f8a86'], flowers: { seed: 25, colours: [['#c9c4bd', '#5c5853'], ['#8b8f9c', '#33363f'], ['#a98f76', '#4c3d30'], ['#e6e1da', '#8a847c']] } }),
    }),
    ...model(milkyway21plus, {
      mark: samwichBack(samwich.devices.milkyway21plus, '9 V 2.77 A'), cell: { brand: samwich.name, model: 'SB-21B', volts: 3.88, limit: 4.47, mah: 4800, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#1f1a33', '#5b4a86', '#c9a2b8'], flowers: { seed: 24, colours: [['#b59be6', '#54408f'], ['#e8b8c6', '#a2566f'], ['#6f63c4', '#2b2162'], ['#f1d9c6', '#b3836b']] } }),
    }),
    ...model(milkyway21, {
      mark: samwichBack(samwich.devices.milkyway21, '9 V 2.77 A'), cell: { brand: samwich.name, model: 'SB-21A', volts: 3.88, limit: 4.47, mah: 4000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#3a2f5e', '#7d6aa8', '#d9b7c4'], flowers: { seed: 23, colours: [['#cdb6ee', '#6f55a8'], ['#f0c3b4', '#b06a5c'], ['#8f7fd0', '#3d2f78'], ['#f4dfd2', '#b48f86']] } }),
    }),
    ...model(milkyway20ultra, {
      mark: samwichBack(samwich.devices.milkyway20ultra, '10 V 4.5 A'), shiny: true, cell: { brand: samwich.name, model: 'SB-20C', volts: 3.86, limit: 4.4, mah: 5000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#1d1f26', '#474b57', '#8d8f98'], flowers: { seed: 22, colours: [['#e9e4dc', '#9a8f86'], ['#c9ccd6', '#666b7c'], ['#f0c9a8', '#a8643c'], ['#aeb4c8', '#4a5068']] } }),
    }),
    ...model(milkyway20plus, {
      mark: samwichBack(samwich.devices.milkyway20plus, '9 V 2.77 A'), shiny: true, cell: { brand: samwich.name, model: 'SB-20B', volts: 3.86, limit: 4.4, mah: 4500, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#27364f', '#4f6c8e', '#a9bccb'], flowers: { seed: 21, colours: [['#7fd0e8', '#1f6f9c'], ['#4a7fd6', '#1d3a86'], ['#c8f0ee', '#4f9fa8'], ['#8f9df0', '#3f4aa8']] } }),
    }),
    ...model(milkyway20, {
      mark: samwichBack(samwich.devices.milkyway20, '9 V 2.77 A'), shiny: true, cell: { brand: samwich.name, model: 'SB-20A', volts: 3.86, limit: 4.4, mah: 4000, light: true },
      wall: (c, w, h) => lock(c, w, h, { brand: samwich.name, sky: ['#8f9bb4', '#c9cbdc', '#eadfe8'], flowers: { seed: 20, colours: [['#ffb35c', '#d2542a'], ['#f28fb0', '#b5386c'], ['#c7a2e6', '#6d4aa8'], ['#f3c1d6', '#a85f94']] } }),
    }),
    ...model(pulse14, {
      mark: mangoBack(mango.devices.pulse14, '5 V 2.4 A'), shiny: true, cell: { brand: mango.name, model: 'MB-14A', volts: 3.87, limit: 4.45, mah: 3279 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#0e1b3d', '#28408f', '#5f6fd0', '#b7a4e6', '#f3cfe0'], folds: [[0.58, 0.7, 0.5, 0.6, 'rgba(190,170,240,.9)', '#5a55b8', 'rgba(240,225,255,.6)'], [0.7, 0.62, 0.78, 0.7, 'rgba(96,110,214,.92)', '#26307c', 'rgba(190,195,255,.5)'], [0.88, 0.82, 0.92, 0.84, 'rgba(26,34,92,.95)', '#0b1030', 'rgba(130,145,235,.4)']] }),
    }),
    ...model(pulse14jumbo, {
      mark: mangoBack(mango.devices.pulse14jumbo, '5 V 2.4 A'), shiny: true, cell: { brand: mango.name, model: 'MB-14J', volts: 3.86, limit: 4.45, mah: 4323 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#2b1030', '#7a2356', '#d2563f', '#f39a45', '#fbd98a'], folds: [[0.54, 0.62, 0.7, 0.52, 'rgba(250,176,84,.9)', '#c2492f', 'rgba(255,240,190,.6)'], [0.74, 0.66, 0.7, 0.8, 'rgba(200,64,72,.92)', '#5e1a48', 'rgba(255,190,150,.5)'], [0.82, 0.9, 0.84, 0.92, 'rgba(84,22,70,.95)', '#22092a', 'rgba(240,120,130,.4)']] }),
    }),
    ...model(pulse15, {
      mark: mangoBack(mango.devices.pulse15, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-15B', volts: 3.87, limit: 4.46, mah: 3349 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#5a1f38', '#a83a55', '#e8747c', '#f7b3a6', '#fde3d6'], folds: [[0.6, 0.5, 0.74, 0.62, 'rgba(250,150,150,.9)', '#c64a62', 'rgba(255,235,225,.6)'], [0.72, 0.8, 0.62, 0.72, 'rgba(236,104,116,.92)', '#8e2c49', 'rgba(255,210,205,.5)'], [0.86, 0.78, 0.88, 0.8, 'rgba(150,48,78,.95)', '#4a1430', 'rgba(250,160,170,.4)']] }),
    }),
    ...model(pulse15jumbo, {
      mark: mangoBack(mango.devices.pulse15jumbo, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-15BJ', volts: 3.87, limit: 4.46, mah: 4383 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#123a5c', '#2f6f96', '#7fb4c4', '#d6e3c9', '#f6edc4'], folds: [[0.66, 0.54, 0.6, 0.72, 'rgba(240,226,150,.9)', '#8fae7c', 'rgba(255,250,215,.6)'], [0.78, 0.7, 0.8, 0.66, 'rgba(110,170,150,.92)', '#2c6a70', 'rgba(215,240,215,.5)'], [0.84, 0.92, 0.8, 0.88, 'rgba(24,74,100,.95)', '#0d2a40', 'rgba(130,190,205,.4)']] }),
    }),
    ...model(pulse16, {
      mark: mangoBack(mango.devices.pulse16, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-16A', volts: 3.87, limit: 4.5, mah: 3561 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#101a6b', '#2f49d6', '#6f8cf6', '#b9c8ff', '#eef0ff'], folds: [[0.5, 0.42, 0.62, 0.56, 'rgba(150,170,255,.9)', '#3f55d8', 'rgba(235,240,255,.7)'], [0.68, 0.78, 0.6, 0.74, 'rgba(100,80,225,.9)', '#2a1f93', 'rgba(200,190,255,.6)'], [0.9, 0.8, 0.9, 0.78, 'rgba(24,20,110,.95)', '#090a3c', 'rgba(130,130,255,.4)']] }),
    }),
    ...model(pulse16jumbo, {
      mark: mangoBack(mango.devices.pulse16jumbo, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-16J', volts: 3.88, limit: 4.5, mah: 4674 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#04302f', '#0c6a62', '#3fa796', '#a6dcc6', '#f3f4d8'], folds: [[0.46, 0.6, 0.5, 0.62, 'rgba(160,226,204,.9)', '#1f8a7c', 'rgba(240,255,240,.65)'], [0.7, 0.56, 0.74, 0.62, 'rgba(24,120,112,.92)', '#073f42', 'rgba(170,240,220,.5)'], [0.8, 0.92, 0.8, 0.9, 'rgba(5,48,54,.95)', '#021a20', 'rgba(110,200,190,.4)']] }),
    }),
    ...model(pulse16slice, {
      mark: mangoBack(mango.devices.pulse16slice, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-16S', volts: 3.88, limit: 4.5, mah: 4005 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#14161c', '#3a4050', '#7d8699', '#c3c8d2', '#f2e6d8'], folds: [[0.5, 0.56, 0.44, 0.52, 'rgba(210,214,226,.85)', '#596175', 'rgba(255,240,220,.8)'], [0.64, 0.72, 0.62, 0.7, 'rgba(92,102,128,.92)', '#23283a', 'rgba(230,200,255,.55)'], [0.86, 0.78, 0.88, 0.84, 'rgba(24,27,40,.95)', '#08090f', 'rgba(160,220,255,.45)']] }),
    }),
    ...model(pulse17, {
      mark: mangoBack(mango.devices.pulse17, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-17A', volts: 3.88, limit: 4.5, mah: 3692 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#2a1c5c', '#6147b0', '#a88fdc', '#dccbf2', '#fbe9ee'], folds: [[0.44, 0.58, 0.52, 0.6, 'rgba(236,214,250,.9)', '#8f73cf', 'rgba(255,245,255,.7)'], [0.66, 0.6, 0.7, 0.62, 'rgba(120,92,205,.92)', '#3a2688', 'rgba(230,205,255,.55)'], [0.84, 0.88, 0.8, 0.86, 'rgba(34,20,92,.95)', '#0e0733', 'rgba(255,190,220,.4)']] }),
    }),
    ...model(pulse17slice, {
      mark: mangoBack(mango.devices.pulse17slice, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-17S', volts: 3.88, limit: 4.5, mah: 4005 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#47182c', '#a8466a', '#e593a4', '#f8cfcb', '#fff1e4'], folds: [[0.52, 0.5, 0.6, 0.5, 'rgba(255,214,210,.9)', '#d17789', 'rgba(255,245,240,.7)'], [0.66, 0.74, 0.62, 0.72, 'rgba(180,74,112,.92)', '#5c1d3c', 'rgba(255,200,200,.5)'], [0.88, 0.8, 0.86, 0.82, 'rgba(66,18,44,.95)', '#1f0715', 'rgba(255,170,150,.4)']] }),
    }),
    ...model(pulse17peel, {
      mark: mangoBack(mango.devices.pulse17peel, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-17P', volts: 3.89, limit: 4.5, mah: 3149, can: true },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#3f6f96', '#7fadcb', '#b9d6e6', '#e2eff5', '#ffffff'], folds: [[0.4, 0.34, 0.42, 0.3, 'rgba(205,228,240,.9)', '#7ba9c6', 'rgba(255,255,255,.85)'], [0.62, 0.7, 0.58, 0.66, 'rgba(140,184,210,.92)', '#5587aa', 'rgba(255,255,255,.75)'], [0.86, 0.78, 0.84, 0.8, 'rgba(74,120,158,.95)', '#1e415f', 'rgba(230,245,255,.6)']] }),
    }),
    ...model(pulse18nectar, {
      mark: mangoBack(mango.devices.pulse18nectar, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-18N', volts: 3.9, limit: 4.5, mah: 4288 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#0f1a2c', '#2f4a70', '#6f91bd', '#a9c3df', '#dfeaf5'], folds: [[0.36, 0.44, 0.5, 0.4, 'rgba(120,156,198,.85)', '#2c4668', 'rgba(240,250,255,.8)'], [0.56, 0.66, 0.6, 0.7, 'rgba(176,202,228,.85)', '#45648c', 'rgba(255,255,255,.75)'], [0.8, 0.74, 0.86, 0.78, 'rgba(36,58,92,.95)', '#0a1424', 'rgba(190,220,250,.6)']] }),
    }),
    ...model(pulse18nectarjumbo, {
      mark: mangoBack(mango.devices.pulse18nectarjumbo, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-18NJ', volts: 3.9, limit: 4.5, mah: 5567 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#16060d', '#4a1526', '#8f2f45', '#d0705f', '#f1b99a'], folds: [[0.36, 0.44, 0.5, 0.4, 'rgba(150,50,72,.88)', '#360d1c', 'rgba(255,205,200,.75)'], [0.56, 0.66, 0.6, 0.7, 'rgba(214,120,98,.88)', '#6a2230', 'rgba(255,232,214,.7)'], [0.8, 0.74, 0.86, 0.78, 'rgba(52,12,28,.95)', '#120308', 'rgba(255,170,170,.5)']] }),
    }),
    ...model(pulse17nectar, {
      mark: mangoBack(mango.devices.pulse17nectar, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-17N', volts: 3.9, limit: 4.5, mah: 4252 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#070b18', '#1a2750', '#3b56a0', '#c0714a', '#f2b27c'], folds: [[0.4, 0.52, 0.36, 0.48, 'rgba(42,62,130,.92)', '#0c1430', 'rgba(210,225,255,.75)'], [0.62, 0.54, 0.66, 0.58, 'rgba(196,104,58,.92)', '#4a1f18', 'rgba(255,214,170,.7)'], [0.8, 0.88, 0.76, 0.84, 'rgba(12,18,44,.95)', '#04060f', 'rgba(170,195,255,.6)']] }),
    }),
    ...model(pulse17nectarjumbo, {
      mark: mangoBack(mango.devices.pulse17nectarjumbo, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-17NJ', volts: 3.9, limit: 4.5, mah: 5088 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#06141a', '#0f4352', '#2f8a92', '#d9a868', '#f6dfb0'], folds: [[0.38, 0.5, 0.42, 0.54, 'rgba(24,96,110,.92)', '#06252c', 'rgba(190,250,250,.7)'], [0.58, 0.66, 0.54, 0.62, 'rgba(214,150,84,.92)', '#5a2c14', 'rgba(255,232,180,.7)'], [0.84, 0.76, 0.88, 0.8, 'rgba(6,30,38,.95)', '#020a0d', 'rgba(150,235,240,.55)']] }),
    }),
    ...model(pulse16nectar, {
      mark: mangoBack(mango.devices.pulse16nectar, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-16N', volts: 3.88, limit: 4.5, mah: 3582, w: 40, can: true },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#0c1214', '#26383c', '#5e7a78', '#a9bdb4', '#e4e8dc'], folds: [[0.36, 0.56, 0.4, 0.5, 'rgba(120,150,146,.9)', '#1c2c30', 'rgba(170,255,240,.7)'], [0.6, 0.5, 0.68, 0.56, 'rgba(20,60,66,.92)', '#07181c', 'rgba(90,235,220,.65)'], [0.84, 0.92, 0.78, 0.84, 'rgba(8,16,20,.95)', '#020507', 'rgba(120,170,255,.5)']] }),
    }),
    ...model(pulse16nectarjumbo, {
      mark: mangoBack(mango.devices.pulse16nectarjumbo, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-16NJ', volts: 3.88, limit: 4.5, mah: 4685, w: 44 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#120d0a', '#3b2a20', '#8a6a4e', '#cdb08c', '#f3e6d0'], folds: [[0.36, 0.56, 0.4, 0.5, 'rgba(176,138,102,.9)', '#33241a', 'rgba(255,226,180,.7)'], [0.6, 0.5, 0.68, 0.56, 'rgba(92,60,40,.92)', '#170d07', 'rgba(255,190,130,.6)'], [0.84, 0.92, 0.78, 0.84, 'rgba(24,14,10,.95)', '#060302', 'rgba(255,220,180,.45)']] }),
    }),
    ...model(pulse12bite, {
      mark: mangoBack(mango.devices.pulse12bite, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-12B', volts: 3.85, limit: 4.45, mah: 2227, x: 10.6, w: 23 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, right: 9, sky: ['#3a0d12', '#a02430', '#f0644e', '#ffb48a', '#fff0dc'], folds: [[0.4, 0.4, 0.52, 0.5, 'rgba(120,26,38,.9)', '#22060a', 'rgba(255,180,160,.9)'], [0.6, 0.66, 0.56, 0.62, 'rgba(240,104,82,.88)', '#7a1a28', 'rgba(255,230,206,.8)'], [0.84, 0.78, 0.88, 0.82, 'rgba(48,12,18,.95)', '#0f0305', 'rgba(250,140,120,.6)']] }),
    }),
    ...model(pulse12, {
      mark: mangoBack(mango.devices.pulse12, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-12A', volts: 3.83, limit: 4.4, mah: 2815, x: 13.6, w: 26 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#141735', '#3a3f8c', '#7f86dc', '#c3c0f4', '#f2eefc'], folds: [[0.4, 0.4, 0.52, 0.5, 'rgba(40,44,110,.9)', '#0a0c22', 'rgba(200,204,255,.9)'], [0.6, 0.66, 0.56, 0.62, 'rgba(126,134,220,.88)', '#2a2e72', 'rgba(238,234,255,.8)'], [0.84, 0.78, 0.88, 0.82, 'rgba(18,20,52,.95)', '#05060f', 'rgba(160,166,240,.6)']] }),
    }),
    ...model(pulse12nectar, {
      mark: mangoBack(mango.devices.pulse12nectar, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-12A', volts: 3.83, limit: 4.4, mah: 2815, x: 13.6, w: 26 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#101214', '#3d4247', '#8c9196', '#d9d3c6', '#f7efe0'], folds: [[0.4, 0.4, 0.52, 0.5, 'rgba(50,56,62,.9)', '#0b0d0f', 'rgba(236,226,200,.9)'], [0.6, 0.66, 0.56, 0.62, 'rgba(146,150,152,.88)', '#33383d', 'rgba(255,248,230,.8)'], [0.84, 0.78, 0.88, 0.82, 'rgba(18,20,23,.95)', '#040506', 'rgba(210,196,160,.6)']] }),
    }),
    ...model(pulse12nectarjumbo, {
      mark: mangoBack(mango.devices.pulse12nectarjumbo, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-12NJ', volts: 3.83, limit: 4.45, mah: 3687, x: 33, w: 27 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#07161c', '#1d4a5a', '#5d97a3', '#c9d8c8', '#f6ead0'], folds: [[0.4, 0.4, 0.52, 0.5, 'rgba(22,64,78,.9)', '#04121a', 'rgba(190,226,226,.9)'], [0.6, 0.66, 0.56, 0.62, 'rgba(104,158,166,.88)', '#143c4a', 'rgba(250,240,214,.8)'], [0.84, 0.78, 0.88, 0.82, 'rgba(6,26,34,.95)', '#01080b', 'rgba(140,200,204,.6)']] }),
    }),
    ...model(pulse13bite, {
      mark: mangoBack(mango.devices.pulse13bite, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-13B', volts: 3.84, limit: 4.45, mah: 2438, x: 9.8, w: 22.6 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#2b0b3a', '#7a1f6e', '#e0568c', '#ffa9a0', '#ffe6d2'], folds: [[0.4, 0.4, 0.52, 0.5, 'rgba(92,22,104,.9)', '#1c0528', 'rgba(255,170,200,.9)'], [0.6, 0.66, 0.56, 0.62, 'rgba(226,92,140,.88)', '#5c1252', 'rgba(255,222,214,.8)'], [0.84, 0.78, 0.88, 0.82, 'rgba(34,10,48,.95)', '#0a020f', 'rgba(236,130,190,.6)']] }),
    }),
    ...model(pulse13, {
      mark: mangoBack(mango.devices.pulse13, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-13A', volts: 3.83, limit: 4.45, mah: 3240, x: 11.4, w: 28 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#0a2a2c', '#14655f', '#39b08f', '#b5e6a0', '#f6f8d0'], folds: [[0.4, 0.4, 0.52, 0.5, 'rgba(12,74,72,.9)', '#031a1c', 'rgba(180,250,214,.9)'], [0.6, 0.66, 0.56, 0.62, 'rgba(58,176,140,.88)', '#0c4a42', 'rgba(236,255,212,.8)'], [0.84, 0.78, 0.88, 0.82, 'rgba(6,34,36,.95)', '#010a0b', 'rgba(120,224,190,.6)']] }),
    }),
    ...model(pulse13nectar, {
      mark: mangoBack(mango.devices.pulse13nectar, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-13N', volts: 3.84, limit: 4.45, mah: 3095, x: 27.6, w: 33.6 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#03092e', '#0a2a86', '#1f6fd8', '#59bdf5', '#cdf0ff'], folds: [[0.4, 0.4, 0.52, 0.5, 'rgba(8,24,110,.9)', '#020620', 'rgba(140,225,255,.9)'], [0.6, 0.66, 0.56, 0.62, 'rgba(26,96,214,.88)', '#061a5c', 'rgba(205,245,255,.8)'], [0.84, 0.78, 0.88, 0.82, 'rgba(6,14,66,.95)', '#01030f', 'rgba(110,190,255,.6)']] }),
    }),
    ...model(pulse13nectarjumbo, {
      mark: mangoBack(mango.devices.pulse13nectarjumbo, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-13NJ', volts: 3.85, limit: 4.45, mah: 4352, x: 36.6, w: 30.6 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#2a1404', '#8a4a12', '#e09a3a', '#f8d690', '#fff4d8'], folds: [[0.4, 0.4, 0.52, 0.5, 'rgba(120,58,14,.9)', '#2a1002', 'rgba(255,226,160,.9)'], [0.6, 0.66, 0.56, 0.62, 'rgba(226,150,62,.88)', '#6e3408', 'rgba(255,246,214,.8)'], [0.84, 0.78, 0.88, 0.82, 'rgba(46,20,6,.95)', '#0e0501', 'rgba(255,196,110,.6)']] }),
    }),
    ...model(pulse14nectar, {
      mark: mangoBack(mango.devices.pulse14nectar, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-14N', volts: 3.87, limit: 4.46, mah: 3200, x: 27.6, w: 33.8 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#0b3f94', '#1c6cc4', '#4a9fe0', '#9fd4f2', '#e6f4fa'], folds: [[0.44, 0.56, 0.46, 0.44, 'rgba(18,40,110,.9)', '#050a20', 'rgba(150,220,255,.85)'], [0.64, 0.56, 0.58, 0.66, 'rgba(46,30,72,.92)', '#130c28', 'rgba(255,214,200,.7)'], [0.86, 0.8, 0.84, 0.88, 'rgba(226,176,160,.92)', '#5e3a4c', 'rgba(255,240,230,.6)']] }),
    }),
    ...model(pulse14nectarjumbo, {
      mark: mangoBack(mango.devices.pulse14nectarjumbo, '5 V 2.4 A'), cell: { brand: mango.name, model: 'MB-14NJ', volts: 3.86, limit: 4.46, mah: 4323, x: 27.6, w: 39 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#1b1024', '#4a2c5e', '#8d6aa6', '#c9b2d6', '#f2e8f4'], folds: [[0.44, 0.56, 0.46, 0.44, 'rgba(150,116,176,.9)', '#3a2350', 'rgba(255,240,255,.8)'], [0.64, 0.56, 0.58, 0.66, 'rgba(84,54,112,.92)', '#1d1030', 'rgba(230,200,255,.65)'], [0.86, 0.8, 0.84, 0.88, 'rgba(34,20,52,.95)', '#0b0514', 'rgba(210,170,255,.5)']] }),
    }),
    ...model(pulse15nectar, {
      mark: mangoBack(mango.devices.pulse15nectar, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-15A', volts: 3.88, limit: 4.48, mah: 3274, x: 27.6, w: 33.8 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#0b1030', '#2a2258', '#7a3560', '#d9694a', '#f2a65a'], folds: [[0.567, 0.458, 0.772, 0.603, 'rgba(236,122,84,.85)', '#5a2354', 'rgba(255,214,170,.55)'], [0.724, 0.772, 0.567, 0.736, 'rgba(188,70,92,.92)', '#2c1746', 'rgba(255,180,150,.45)'], [0.796, 0.712, 0.917, 0.82, 'rgba(98,44,104,.95)', '#130d2c', 'rgba(230,150,190,.35)'], [0.953, 0.844, 0.965, 0.899, 'rgba(38,24,72,.97)', '#070616', 'rgba(150,130,220,.35)']] }),
    }),
    ...model(pulse15nectarjumbo, {
      mark: mangoBack(mango.devices.pulse15nectarjumbo, '5 V 3 A'), cell: { brand: mango.name, model: 'MB-15J', volts: 3.88, limit: 4.48, mah: 4440, x: 27.6, w: 39 },
      wall: (c, w, h) => lock(c, w, h, { brand: mango.name, sky: ['#04141c', '#0b3a45', '#1f7a74', '#8cc48a', '#f3e3a0'], folds: [[0.52, 0.62, 0.7, 0.56, 'rgba(240,206,120,.85)', '#2c6a58', 'rgba(255,240,190,.55)'], [0.68, 0.6, 0.82, 0.7, 'rgba(70,160,130,.92)', '#0d3f48', 'rgba(190,240,210,.45)'], [0.84, 0.76, 0.74, 0.86, 'rgba(24,96,104,.95)', '#062430', 'rgba(130,210,215,.35)'], [0.9, 0.95, 0.86, 0.93, 'rgba(8,44,58,.97)', '#020c12', 'rgba(110,180,200,.35)']] }),
    }),
  };
};
