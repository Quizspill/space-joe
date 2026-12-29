// Materials of the starting tool kit. Ids, meaning and wear stories: src/models/tools/materials.js.
import { noise, fbm, scratches, fill, orm, normalTex, paint, tex, smooth, clamp01 } from './tex.js';
import { FINE, FONT, paleplastic, deepplastic, rubber, clearPlastic, platedMetal } from './surfaces.js';
import { PANEL, JACKS } from '../models/tools/multimeter.parts.js';
import { BITS, CASE } from '../models/tools/screwdriver.parts.js';
import { names } from '../data/names.js';

const { screwdriverSet, multimeter, battery9V } = names.tools;
const CAP = 0.72; // capital height of the font, so a print height in mm gives the font size

// One finger mark in a w x h mm field, 0..1.
const thumb = (px, py, cx, cy, turn = 0.4) => {
  const c = Math.cos(turn), s = Math.sin(turn), x = (px - cx) * c + (py - cy) * s, y = (py - cy) * c - (px - cx) * s, d = Math.hypot(x / 6.5, y / 9);
  return d > 1.1 ? 0 : (1 - smooth(0.6, 1.08, d)) * (0.4 + 0.6 * (0.5 + 0.5 * Math.sin(Math.hypot(x, y * 0.72 + 2) * 12.5)));
};

// ---------- screwdriver set ----------

const USED = new Set(['PH00', 'PH0', 'PH1', 'SL2.0', 'T6']); // the sizes Joe reaches for most: lettering half gone
function bitMark() {
  const W = 512, H = 512, rowH = H / 16; // 11 x 1.7 mm per row
  const ink = paint(W, H, 11, 27.2, (c) => {
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `600 1.45px ${FONT}`;
    for (const b of BITS) c.fillText(b.mark, 5.5, (b.row + 0.54) * 1.7, 9);
  });
  const rub = fbm(W, 26, 4, 201), hair = scratches(W, 260, 90, 202), cloud = fbm(W, 5, 3, 203);
  const used = (y) => USED.has(BITS[15 - Math.floor(y / rowH)]?.mark);
  const mark = (i, y) => ink[i * 4] / 255 * (used(y) ? smooth(-0.55, 0.15, rub[i]) * 0.8 : 0.72 + 0.28 * smooth(-0.6, -0.1, rub[i])) * (1 - hair[i] * 0.8);
  return {
    baseColor: [0.62, 0.595, 0.55, 1], metallic: 1, roughness: 0.42,
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => { const m = mark(i, y), t = 246 + cloud[i] * 6; c[0] = t * (1 - 0.72 * m); c[1] = t * (1 - 0.74 * m); c[2] = t * (1 - 0.74 * m); }),
    ormMap: orm(W, H, 'clamp', (i, x, y, c) => { const m = mark(i, y); c[0] = 1; c[1] = 0.76 + cloud[i] * 0.07 - hair[i] * 0.14 + m * 0.24; c[2] = 1 - m * 0.4; }),
  };
}

function caseLabel(row) {
  const { size: [w, h], text } = CASE.labels[row], W = 2048, H = 64;
  const ink = paint(W, H, w, h, (c) => { c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 2.7px ${FONT}`; for (const t of text) c.fillText(t.text, t.u * w, h * 0.54, 13); });
  const chip = noise(512, 150, 211 + row), big = fbm(512, 14, 4, 213 + row), grain = noise(512, 512, 215);
  const at = (x, y) => (y * 2 & 511) * 512 + (x & 511), far = (x, y) => (y & 511) * 512 + (x >> 2);
  const mark = (i, x, y) => ink[i * 4] / 255 * (1 - smooth(0.42, 0.62, big[far(x, y)] + chip[at(x, y)] * 0.3)); // print flaked off where bits scrape past
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 0.55,
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => { const m = mark(i, x, y), t = 47 + grain[at(x, y)] * 3 + smooth(0, 0.8, big[far(x, y)]) * 7; for (let k = 0; k < 3; k++) c[k] = t + (188 - t) * m; }),
    ormMap: orm(512, H, 'clamp', (i, x, y, c) => { c[0] = 1; c[1] = 0.86 + grain[at(x, y)] * 0.07; c[2] = 0; }),
  };
}

function caseLogo() {
  const W = 1024, H = 256, w = 58, h = 15;
  const px = paint(W, H, w, h, (c) => {
    c.fillStyle = '#c8431a'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1d1f24'; c.beginPath(); c.moveTo(0, 0); c.lineTo(13.5, 0); c.lineTo(9.6, h); c.lineTo(0, h); c.fill();
    c.fillStyle = '#e9b23a'; c.beginPath(); c.moveTo(14.3, 0); c.lineTo(15.7, 0); c.lineTo(11.8, h); c.lineTo(10.4, h); c.fill();
    c.save(); c.translate(5.6, 7.5); c.fillStyle = '#f3efe6'; // our mark: a cross head with one stripped arm
    for (let k = 0; k < 4; k++) { c.rotate(Math.PI / 2); c.beginPath(); c.roundRect(-0.95, k === 3 ? 1.4 : -0.95, 1.9, k === 3 ? 1.5 : 4.7, 0.35); c.fill(); }
    c.restore();
    c.fillStyle = '#f3efe6'; c.textBaseline = 'alphabetic'; c.font = `italic 800 7.6px ${FONT}`; c.fillText(screwdriverSet.brand.toUpperCase(), 17, 8.4, 38.5);
    c.font = `600 2.5px ${FONT}`; c.fillText(screwdriverSet.name.replace(`${screwdriverSet.brand} `, '').toUpperCase(), 16.2, 12.6, 30);
    c.textAlign = 'right'; c.fillText(screwdriverSet.modelNumber, 56, 12.6, 9);
  });
  const hair = scratches(512, 130, 110, 221), dirt = fbm(512, 5, 4, 222);
  for (let y = 0, p = 0; y < H; y++) for (let x = 0; x < W; x++, p += 4) {
    const i = (y >> 1) * 512 + (x >> 1), s = hair[i], d = smooth(0, 0.8, dirt[i]) * 0.07;
    for (let k = 0; k < 3; k++) px[p + k] = (px[p + k] * (1 - d) + 120 * d) * (1 - s * 0.45) + 215 * s * 0.45;
  }
  return {
    baseColor: [1, 1, 1, 1], baseColorMap: tex(W, H, px, 'srgb', 'clamp'), metallic: 0, roughness: 0.5,
    ormMap: orm(512, 128, 'clamp', (i, x, y, c) => { c[0] = 1; c[1] = 0.42 + hair[i] * 0.5 + smooth(0, 0.8, dirt[i]) * 0.12 + 0.4 * thumb(x / 512 * w, y / 128 * h, 46, 8); c[2] = 0; }),
  };
}

// ---------- pry tool: glass-filled nylon, flow lines along V ----------
function nylon() {
  const S = 512, flow = noise(S, 128, 231), fibre = noise(S, S, 232), cloud = fbm(S, 4, 4, 233), hair = scratches(S, 190, 60, 234);
  const lines = Float32Array.from({ length: S * S }, (_, i) => { const x = i & 511, y = i >> 9; return flow[(y >> 4) * S + x]; }); // stretched 16 times along V
  const furry = (i) => smooth(0.25, 0.8, cloud[i]);
  return {
    baseColor: [0.085, 0.085, 0.088, 1], metallic: 0, roughness: 0.66, normalScale: FINE,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 118 + lines[i] * 7 + fibre[i] * 5 + furry(i) * 24 + hair[i] * 62; c[0] = t; c[1] = t; c[2] = t + 1; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.76 + lines[i] * 0.07 + fibre[i] * 0.05 + furry(i) * 0.13 + hair[i] * 0.1; c[2] = 0; }),
    normalMap: normalTex(lines.map((l, i) => l * 0.9 + fibre[i] * 0.35 - hair[i] * 1.2), S, S, 0.32),
  };
}

// ---------- multimeter ----------
function meterPanel() {
  const W = 1024, H = 2048, [w, h] = PANEL.size, dial = PANEL.holes.dial.center;
  const colour = { 'V~': '#e8574a', 'A⎓': '#e9b840', 'Ω': '#6fc08a', 'V⎓': '#e6e4dc', OFF: '#f07a3c' };
  const ink = paint(W, H, w, h, (c) => {
    c.translate(w / 2, h / 2); // print places are in mm from the middle, y up; canvas y is down
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineCap = 'butt';
    // Symbols some computers lack in their fonts are drawn by hand, so the meter looks the same everywhere.
    const direct = (x, y, s) => { c.fillRect(x, y - s * 0.2, s, s * 0.13); for (let k = 0; k < 3; k++) c.fillRect(x + k * s * 0.38, y + s * 0.12, s * 0.24, s * 0.13); };
    for (const p of PANEL.print) {
      if (p.tick) { c.strokeStyle = '#e6e4dc'; c.lineWidth = p.widthMm; c.beginPath(); c.moveTo(p.from[0], -p.from[1]); c.lineTo(p.to[0], -p.to[1]); c.stroke(); continue; }
      if (p.arc) { c.lineWidth = 0.45; c.strokeStyle = colour[p.text]; c.beginPath(); c.arc(dial[0], -dial[1], p.arc.r, (-90 - p.arc.from - 5) * Math.PI / 180, (-90 - p.arc.to + 5) * Math.PI / 180); c.stroke(); }
    }
    const erase = (x, y, a, b) => { c.fillStyle = '#000'; c.fillRect(x - a / 2, y - b / 2, a, b); };
    for (const clear of [true, false]) for (const p of PANEL.print) { // first cut gaps in the arcs, then print
      if (p.tick) continue;
      const text = p.brand ? multimeter.brand.toUpperCase() : p.model ? multimeter.modelNumber : p.text, s = p.heightMm;
      let [x, y] = [p.at[0], -p.at[1]];
      c.fillStyle = c.strokeStyle = colour[text] ?? (/FUSED|MAX/.test(text) ? '#e9b840' : '#e6e4dc');
      c.font = `${p.brand ? 'italic 800' : p.heightMm < 1.7 ? 600 : 700} ${s / CAP}px ${FONT}`;
      // Wide words would run into the knob or a jack, so range numbers start outside their tick and jack names end before the jack.
      const [dx, dy] = [x - dial[0], y + dial[1]], range = Math.abs(Math.hypot(dx, dy) - 23.6) < 0.01, ink = c.fillStyle;
      const wide = Math.min(c.measureText(text).width, range ? 6.3 : 99);
      if (range) { x = dial[0] + dx / 23.6 * (22 + wide / 2); y = -dial[1] + dy / 23.6 * (22 + s / 2); if (clear) erase(x, y, wide + 0.8, s + 0.8); }
      if (text === 'A⎓') { x += 0.2; y -= 3.4; } // between two numbers
      if (text === 'V⎓') { x -= 0.7; y -= 0.9; }
      if (clear) { if (p.arc) erase(x, y, s * 2, s * 1.4); continue; }
      if (!range && Object.values(JACKS).some((j) => j.label === text)) x = 16.2 - wide / 2;
      c.fillStyle = ink;
      if (text === '•)))') { // beeper
        c.beginPath(); c.arc(x - s * 0.55, y, s * 0.17, 0, 7); c.fill(); c.lineWidth = s * 0.13;
        for (const r of [0.45, 0.78, 1.1]) { c.beginPath(); c.arc(x - s * 0.55, y, s * r, -0.75, 0.75); c.stroke(); }
      } else if (text === '▶|') { // diode
        c.beginPath(); c.moveTo(x - s * 0.4, y - s * 0.42); c.lineTo(x + s * 0.3, y); c.lineTo(x - s * 0.4, y + s * 0.42); c.fill();
        c.fillRect(x + s * 0.3, y - s * 0.42, s * 0.13, s * 0.84); c.fillRect(x - s * 0.8, y - s * 0.055, s * 1.55, s * 0.11);
      } else if (text.endsWith('⎓')) { c.fillText(text[0], x - s * 0.45, y); direct(x + s * 0.15, y, s * 0.85); } else c.fillText(text, x, y, wide);
    }
  });
  const grain = noise(512, 512, 241), leather = noise(512, 230, 242), hair = scratches(512, 150, 90, 243), rub = fbm(512, 16, 4, 244), cloud = fbm(512, 3, 4, 245);
  // rubbed thin where a thumb turns the knob: strongest beside DC volts and ohms
  const touched = (x, y) => { const mx = (x / W - 0.5) * w - dial[0], my = (y / H - 0.5) * h - dial[1], r = Math.hypot(mx, my), a = Math.atan2(mx, my) * 180 / Math.PI; return smooth(32, 22, r) * Math.max(smooth(-112, -88, a) * smooth(-12, -35, a), smooth(62, 40, Math.abs(Math.abs(a) - 140)) * 0.6) * (mx < 4 ? 1 : 0.3); };
  const height = new Float32Array(512 * 1024).map((_, i) => { const y = i >> 9, x = i & 511, n = (y & 511) * 512 + x; return leather[n] * 0.7 + grain[n] * 0.3 - hair[n]; });
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 0.62, normalScale: FINE,
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => {
      const n = (y >> 1 & 511) * 512 + (x >> 1), t = touched(x, y), keep = 1 - hair[n] * 0.7 - t * smooth(-0.3, 0.5, rub[n]) * 0.75, base = 43 + grain[(y & 511) * 512 + (x & 511)] * 2 + cloud[(y >> 2) * 512 + (x >> 1)] * 4 + hair[n] * 30 + t * 5;
      for (let k = 0; k < 3; k++) { const v = ink[i * 4 + k]; c[k] = base + (k === 2 ? 3 : 0) + Math.max(0, v - 42) * 0.95 * clamp01(keep); }
    }),
    ormMap: orm(512, 1024, 'clamp', (i, x, y, c) => { const n = (y & 511) * 512 + x; c[0] = 1; c[1] = 0.84 + leather[n] * 0.05 - touched(x * 2, y * 2) * 0.24 + hair[n] * 0.12 + 0.08 * cloud[(y >> 1) * 512 + x] - 0.18 * thumb(x / 512 * w, y / 1024 * h, 45, 95, -0.5); c[2] = 0; }),
    normalMap: normalTex(height, 512, 1024, 0.3, 'clamp'),
  };
}

// Blank reflective LCD: the game draws the digits over it.
function lcd() {
  const W = 256, H = 128, cloud = fbm(256, 3, 3, 251), fine = noise(256, 256, 252);
  const rim = (x, y) => 1 - smooth(0, 9, Math.min(x, W - 1 - x, y, H - 1 - y)); // darker where the frame shades the edge
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 0.3, ior: 1.5,
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => { const t = cloud[i] * 3 + fine[i] * 1.6 - rim(x, y) * 20; c[0] = 164 + t; c[1] = 171 + t; c[2] = 150 + t; }),
    ormMap: orm(W, H, 'clamp', (i, x, y, c) => { c[0] = 1 - rim(x, y) * 0.3; c[1] = 0.85 + cloud[i] * 0.1; c[2] = 0; }),
  };
}

function acrylic() {
  const W = 512, H = 256, hair = scratches(512, 90, 120, 261), haze = fbm(512, 4, 3, 262);
  return {
    baseColor: [0.5, 0.52, 0.52, 1], metallic: 0, roughness: 0.4, ior: 1.49, transparent: true, opacity: 0.1,
    ormMap: orm(W, H, 'clamp', (i, x, y, c) => { c[0] = 1; c[1] = 0.12 + hair[i] * 0.6 + smooth(0, 0.8, haze[i]) * 0.1 + 0.5 * thumb(x / W * 49.8, y / H * 18.8, 38, 6, 0.9); c[2] = 0; }),
  };
}

function batteryWrap() {
  const W = 1024, H = 512, w = 82.3, h = 47.8; // once around, u = 0 is the back edge of the right side; the broad faces have their middles at 0.175 and 0.675
  const px = paint(W, H, w, h, (c) => { // drawn colours; the copper band is the bare metal
    c.fillStyle = '#16181d'; c.fillRect(0, 0, w, h); c.fillStyle = '#c9824e'; c.fillRect(0, 0, w, 13.5);
    c.fillStyle = '#e8e4d8'; c.fillRect(0, 13.5, w, 0.7);
    for (const [x, plus] of [[0.175 * w, 6.35], [0.675 * w, -6.35]]) { // the plus stud is on the other hand from behind
      c.fillStyle = '#f0ece0'; c.textAlign = 'center'; c.font = `italic 800 5.4px ${FONT}`; c.fillText(battery9V.brand.toUpperCase(), x, 23.5, 23.5);
      c.fillStyle = '#c9824e'; c.beginPath(); for (const [a, b] of [[1.2, 26], [-3.4, 33], [-0.4, 33], [-1.6, 38.6], [3.6, 31], [0.6, 31], [2.6, 26]]) c.lineTo(x + a, b); c.fill();
      c.fillStyle = '#f0ece0'; c.font = `700 5px ${FONT}`; c.fillText('9V', x - 8.2, 34.6); c.font = `500 1.9px ${FONT}`; c.fillText(battery9V.modelNumber, x + 8, 31.6); c.fillText('6F22', x + 8, 34.6);
      c.fillStyle = '#16181d'; c.font = `800 5.5px ${FONT}`; c.fillText('−', x - plus, 8.6); c.fillText('+', x + plus, 8.6);
    }
    c.save(); c.fillStyle = '#d8d4c8'; c.font = `500 1.45px ${FONT}`; c.translate(w * 0.43, 17); ['Do not recharge, open or burn.', 'Remove when flat: it can leak.', 'Zinc carbon. Not for toddlers.'].forEach((t, k) => { c.save(); c.translate((k - 1) * 3, 0); c.rotate(Math.PI / 2); c.textAlign = 'left'; c.fillText(t, 0, 0, 29); c.restore(); }); c.restore();
  });
  const hair = scratches(512, 120, 70, 271), cloud = fbm(512, 4, 3, 272), dent = (x, y) => Math.exp(-(((x - 300) / 22) ** 2 + ((y - 150) / 13) ** 2));
  const metal = new Uint8Array(W * H).map((_, i) => (Math.hypot(px[i * 4] - 201, px[i * 4 + 1] - 130, px[i * 4 + 2] - 78) < 60 ? 1 : 0));
  return {
    baseColor: [1, 1, 1, 1], metallic: 1, roughness: 0.5,
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => { const s = hair[(y >> 1) * 512 + (x >> 1)] * 0.7; for (let k = 0; k < 3; k++) c[k] = px[i * 4 + k] * (1 - s) + 190 * s; }),
    ormMap: orm(512, 256, 'clamp', (i, x, y, c) => { const m = metal[y * 2 * W + x * 2], s = hair[i]; c[0] = 1; c[1] = (m ? 0.62 : 0.72) + cloud[i] * 0.1 + s * 0.1; c[2] = Math.max(m, s * 0.8); }),
    normalMap: normalTex(new Float32Array(512 * 256).map((_, i) => -hair[i] * 0.35 - 9 * dent(i & 511, i >> 9)), 512, 256, 0.6, 'clamp'),
  };
}

// ---------- desk lamp ----------
function powderCoat() {
  const S = 512, peel = noise(S, 120, 281), fine = noise(S, S, 282), dust = fbm(S, 5, 5, 283), hair = scratches(S, 26, 60, 284), jag = noise(S, 90, 285);
  const chips = [[96, 402, 5.5], [391, 143, 3.2]]; // few and small: more would show the repeat
  const chip = (x, y, i) => { let m = 0; for (const [a, b, r] of chips) m = Math.max(m, 1 - smooth(r - 1.2, r + 0.6, Math.hypot(x - a, (y - b) * 1.4) + jag[i] * 2.4)); return m; };
  const bare = new Float32Array(S * S).map((_, i) => chip(i & 511, i >> 9, i)), d = (i) => smooth(-0.05, 0.8, dust[i]);
  return {
    baseColor: [0.74, 0.715, 0.655, 1], metallic: 1, roughness: 0.62, normalScale: 0.5,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 250 + fine[i] * 2 - d(i) * 9 - hair[i] * 30; c[0] = t + (150 - t) * bare[i]; c[1] = t - d(i) + (151 - t) * bare[i]; c[2] = t - d(i) * 4 + (158 - t) * bare[i]; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.68 + peel[i] * 0.05 + d(i) * 0.18 + hair[i] * 0.1 - bare[i] * 0.05; c[2] = bare[i]; }),
    normalMap: normalTex(peel.map((p, i) => p * 1.1 + fine[i] * 0.12 - bare[i] * 3 - hair[i] * 0.5), S, S, 0.35),
  };
}

function diffuser() {
  const S = 256, cloud = fbm(S, 4, 4, 291), fine = noise(S, S, 292), rad = (x, y) => Math.hypot(x - 127.5, y - 127.5) / 128;
  const dirt = (i, x, y) => clamp01(smooth(0.8, 0.99, rad(x, y) + cloud[i] * 0.06) * 0.55 + smooth(2.6, 1.1, Math.hypot((x - 171) * 0.62 + (y - 78) * 0.3, y - 78)) * 0.9); // dust ring and one dead insect
  return {
    baseColor: [0.8, 0.8, 0.78, 1], metallic: 0, roughness: 0.7, emissive: [1, 0.86, 0.68], emissiveIntensity: 4,
    baseColorMap: fill(S, S, 'srgb', 'clamp', (i, x, y, c) => { const t = 248 + fine[i] * 3 - dirt(i, x, y) * 110; c[0] = t; c[1] = t - 2; c[2] = t - 6; }),
    emissiveMap: fill(S, S, 'srgb', 'clamp', (i, x, y, c) => { const t = (252 - 34 * smooth(0.1, 1, rad(x, y)) + fine[i] * 1.5) * (1 - dirt(i, x, y) * 0.6); c[0] = c[1] = c[2] = t; }),
    ormMap: orm(S, S, 'clamp', (i, x, y, c) => { c[0] = 1; c[1] = 0.8 + fine[i] * 0.04 + dirt(i, x, y) * 0.2; c[2] = 0; }),
  };
}

export const TOOLS = {
  steel_crv: () => ({ ...platedMetal([0.62, 0.595, 0.55], [0.27, 0.265, 0.26], 191), roughness: 0.48 }),
  bit_mark: bitMark,
  abs_charcoal: () => deepplastic([0.03, 0.031, 0.034], 0.62),
  rubber_grip: () => rubber([0.016, 0.1, 0.33], 0.78),
  ps_smoke_clear: () => ({ ...clearPlastic(), baseColor: [0.32, 0.33, 0.35, 1], metallic: 0, roughness: 0.32, normalScale: FINE, ior: 1.59, transparent: true, opacity: 0.35 }),
  case_label: () => caseLabel(0), // row at the front edge
  case_label_back: () => caseLabel(1),
  case_logo: caseLogo,
  nylon_black: nylon,
  abs_meter: () => paleplastic([0.84, 0.5, 0.025], 0.56),
  meter_panel: meterPanel,
  lcd_readout: lcd,
  acrylic_window: acrylic,
  paint_white: () => paleplastic([0.76, 0.73, 0.62], 0.6, 0.6),
  abs_red: () => paleplastic([0.52, 0.012, 0.01], 0.42, 0.6),
  abs_black: () => deepplastic([0.013, 0.013, 0.014], 0.42, 0.6),
  abs_blue: () => paleplastic([0.02, 0.12, 0.5], 0.5, 0.8),
  pvc_lead_red: () => paleplastic([0.46, 0.014, 0.012], 0.52, 0.3),
  pvc_lead_black: () => deepplastic([0.012, 0.012, 0.0125], 0.55, 0.3),
  brass_nickel: () => ({ ...platedMetal([0.62, 0.59, 0.52], [0.72, 0.47, 0.17], 195), roughness: 0.36 }),
  battery_wrap: batteryWrap,
  paint_lamp: powderCoat,
  led_diffuser: diffuser,
  rubber_foot: () => rubber([0.017, 0.017, 0.018], 0.98, 1.5),
};
