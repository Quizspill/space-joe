// House surfaces (the leaves, grass and bark are shared with the street). Helpers and rules: room.js.
import { rng, noise, fbm, scratches, fill, orm, normalTex, paint, tex, smooth, clamp01 } from './tex.js';
import { FINE, FONT, once, srgb, paleplastic } from './surfaces.js';
import { ROOM_MATERIALS } from '../models/props/materials.js';
import { wallMaps, woodGrain, woodLook, look, grey, half, dots, tile, ROUGH } from './room.js';

const lin = (id) => ROOM_MATERIALS[id].c;
const hit = (map, i) => map[i * 4] / 255; // a painted mask's red channel

// ---------- walls and floors ----------
const wall = (id, more) => () => look(id, wallMaps(), 512, more);

// 57 mm red-oak strips along U. 1024 px = 912 mm (16 strips).
function oakFloor() {
  const S = 1024, w = woodGrain(S, 801, { boards: 16, rings: 80, knots: 0, gap: 1.2, scars: 90, dirt: 0.6 }), dent = dots(S, 260, 0.8, 3, 802), dull = fbm(S, 3, 5, 803);
  return look('oak_floor', {
    baseColorMap: w.baseColorMap,
    ormMap: half(S, (i) => [1 - w.seam[i] * 0.6, ROUGH - w.line[i] * 0.05 + smooth(0, 0.6, dull[i]) * 0.35 + w.cut[i] * 0.15 + w.seam[i] * 0.3 + dent[i] * 0.2]),
    normalMap: normalTex(w.streak.map((v, i) => v * 0.15 - w.seam[i] * 2.5 - dent[i] * 2.5 - w.cut[i] * 0.6), S, S, 0.35), normalScale: FINE * 1.6,
  }, 912, { clearcoat: 0.2, clearcoatRoughness: 0.3 });
}

// Square tiles with grout: `across` tiles per map side.
function tiles(id, mm, across, { S = 512, grout = 2, tone = 6, groutColour = [0.7, 0.69, 0.66], seed, stone = 0, dirt = 0.5 }) {
  const step = S / across, r = rng(seed), shade = Array.from({ length: across * across }, () => r() - 0.5), grit = noise(S, S >> 1, seed + 1), cloud = fbm(S, 5, 5, seed + 2), vein = fbm(S, 14, 5, seed + 3), stain = fbm(S, 3, 5, seed + 4), scuff = scratches(S, 60, S / 12, seed + 5);
  const g = new Float32Array(S * S), t = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, d = Math.min(x % step, step - (x % step), y % step, step - (y % step));
    g[i] = smooth(grout, grout * 0.4, d); t[i] = shade[((y / step) | 0) * across + ((x / step) | 0)];
  }
  const d = (i) => smooth(0.1, 0.8, stain[i]) * dirt;
  return look(id, {
    baseColorMap: grey(S, (i) => {
      const v = 238 + t[i] * tone + grit[i] * (2 + stone * 4) + stone * (cloud[i] * 22 + smooth(0.14, 0, Math.abs(vein[i])) * -16) - scuff[i] * 22 - d(i) * 12;
      if (g[i] <= 0) return [v, v, v - 1];
      const out = [0, 1, 2].map((k) => v + (238 * groutColour[k] - d(i) * 40 + grit[i] * 14 - v) * g[i]); out[2] -= d(i) * g[i] * 12; return out;
    }),
    ormMap: half(S, (i) => [1 - g[i] * 0.25, ROUGH + cloud[i] * 0.12 + scuff[i] * 0.3 + d(i) * 0.25 + g[i] * 1]),
    normalMap: normalTex(g.map((v, i) => -v * 2.6 + grit[i] * stone * 0.2 + t[i] * 0.3 - scuff[i] * 0.3), S, S, 0.5), normalScale: FINE * 2.4,
  }, mm);
}

// ---------- soft floors ----------
function carpet() {
  const S = 512, tuft = noise(S, 256, 811), fine = noise(S, S, 812), cloud = fbm(S, 4, 5, 813), flat = fbm(S, 3, 4, 814);
  return look('carpet_beige', {
    baseColorMap: grey(S, (i) => { const t = 232 + tuft[i] * 24 + fine[i] * 16 + cloud[i] * 9 - smooth(0.2, 0.7, flat[i]) * 8; return [t, t - cloud[i] * 2, t - 2]; }),
    ormMap: half(S, (i) => [0.85 + 0.15 * smooth(-0.6, 0.4, tuft[i]), ROUGH + 0.1]),
    normalMap: normalTex(tuft.map((v, i) => (v * 1.6 + fine[i] * 0.8) * (1 - 0.6 * smooth(0.1, 0.7, flat[i]))), S, S, 0.8), normalScale: 1,
  }, 256);
}
function coir() {
  const S = 512, n = noise(S, 160, 821), cloud = fbm(S, 4, 4, 822), a = scratches(S, 3200, 18, 823), b = scratches(S, 1600, 26, 824);
  return look('mat_coir', {
    baseColorMap: grey(S, (i) => { const t = 190 + a[i] * 60 + b[i] * 40 + n[i] * 18 + cloud[i] * 18; return [t, t - 6 - cloud[i] * 6, t - 16]; }),
    ormMap: half(S, (i) => [0.6 + 0.4 * clamp01(a[i] + b[i]), ROUGH + 0.1]),
    normalMap: normalTex(a.map((v, i) => v * 2 + b[i] * 1.5 + n[i]), S, S, 0.8), normalScale: 1,
  }, 256);
}
// Flat-woven rug, one picture over the whole rug.
function rug() {
  const S = 1024;
  const px = paint(S, S, 100, 100, (c) => {
    const RED = '#8a3426', NAVY = '#222c4a', CREAM = '#c4b393', OCHRE = '#a9762f';
    const box = (m, col) => { c.fillStyle = col; c.fillRect(m, m, 100 - 2 * m, 100 - 2 * m); };
    box(0, NAVY); box(3, CREAM); box(4, RED); box(11, CREAM); box(12, NAVY); box(15, RED);
    const diamond = (x, y, a, b, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(x, y - b); c.lineTo(x + a, y); c.lineTo(x, y + b); c.lineTo(x - a, y); c.fill(); };
    for (let i = 0; i < 14; i++) for (const [x, y] of [[7.5 + i * 6.54, 7.5], [7.5 + i * 6.54, 92.5], [7.5, 7.5 + i * 6.54], [92.5, 7.5 + i * 6.54]]) { diamond(x, y, 2.8, 2.8, NAVY); diamond(x, y, 1.2, 1.2, OCHRE); }
    for (const [x, y] of [[50, 50], [27, 32], [73, 32], [27, 68], [73, 68]]) { const k = x === 50 ? 1.8 : 0.8; diamond(x, y, 11 * k, 9 * k, NAVY); diamond(x, y, 8 * k, 6.5 * k, CREAM); diamond(x, y, 6 * k, 4.8 * k, RED); diamond(x, y, 3 * k, 2.4 * k, OCHRE); diamond(x, y, 1.2 * k, 1 * k, NAVY); }
  });
  const weft = noise(512, S >> 1, 831), fade = fbm(512, 3, 5, 832), fluff = dots(512, 120, 0.6, 1.6, 833);
  const height = new Float32Array(S * S), col = new Uint8Array(S * S * 4);
  for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) {
    const j = (y & 511) * 512 + (x & 511), rib = Math.sin(y * Math.PI / 3), f = smooth(-0.2, 0.7, fade[(y >> 1) * 512 + (x >> 1)]) * 0.22, n = weft[((y >> 2) & 511) * 512 + (x & 511)] * 9 + rib * 7 + fluff[j] * 70;
    for (let k = 0; k < 3; k++) col[i * 4 + k] = Math.min(255, Math.max(0, px[i * 4 + k] * (1 - f) + 150 * f + n));
    col[i * 4 + 3] = 255; height[i] = rib * 0.9 + weft[j] * 0.4 + Math.sin(x * Math.PI / 4) * 0.25;
  }
  return { baseColor: [1, 1, 1, 1], baseColorMap: tex(S, S, col, 'srgb', 'clamp'), metallic: 0, roughness: 0.95, ormMap: orm(256, 256, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 1; c[2] = 0; }), normalMap: normalTex(height, S, S, 0.6, 'clamp'), normalScale: 0.7 };
}

// ---------- cloth: soft weave and creases, 512 px = 256 mm ----------
function fabricField(seed, { folds = 1, pill = 0 } = {}) {
  const S = 512, n = noise(S, S, seed), slub = noise(S, 90, seed + 1), big = fbm(S, 4, 4, seed + 2), cloud = fbm(S, 3, 5, seed + 3), p = pill ? dots(S, 700 * pill, 0.8, 2.2, seed + 4) : new Float32Array(S * S);
  const height = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x; height[i] = (Math.sin(x * Math.PI / 4) * Math.sin(y * Math.PI / 4)) * 0.9 + n[i] * 0.35 + slub[i] * 0.35 + big[i] * folds * 9 + p[i] * 1.2; }
  return { S, n, slub, cloud, big, p, height };
}
const fabric = (id, f, colour, rough = 0.1, more) => look(id, {
  baseColorMap: grey(f.S, colour),
  ormMap: half(f.S, (i) => [1, ROUGH + rough + f.n[i] * 0.03 + f.cloud[i] * 0.04]),
  normalMap: normalTex(f.height, f.S, f.S, 0.45), normalScale: 0.8,
}, 256, more);
const plainCloth = once(() => { const f = fabricField(841); const t = (i) => 236 + f.n[i] * 7 + f.slub[i] * 8 + f.cloud[i] * 6 + f.height[i] * 1.5; return fabric('fabric_sheet', f, (i) => [t(i), t(i), t(i)]); });
function sofa() {
  const f = fabricField(851, { folds: 0.15, pill: 1 });
  return fabric('fabric_sofa', f, (i) => { const t = 228 + f.n[i] * 22 + f.slub[i] * 14 + f.cloud[i] * 10 + f.p[i] * 22 + Math.sin((i % f.S) * Math.PI / 4) * Math.sin((i / f.S | 0) * Math.PI / 4) * 12; return [t, t, t - 2]; });
}
function bedding() {
  const f = fabricField(861, { folds: 1.3 });
  return fabric('fabric_bedding', f, (i) => { const y = (i / f.S | 0) % 128, stripe = (y < 7) || (y > 15 && y < 19) ? 1 : 0, t = 224 + f.n[i] * 8 + f.slub[i] * 8 + f.cloud[i] * 13; return [t + stripe * 95, t + stripe * 85, t + stripe * 60]; });
}
function towel() {
  const S = 512, loop = noise(S, 160, 871), fine = noise(S, S, 872), cloud = fbm(S, 4, 4, 873), flat = fbm(S, 5, 4, 874);
  const k = (i) => 1 - 0.65 * smooth(0.1, 0.6, flat[i]);
  return look('fabric_towel', {
    baseColorMap: grey(S, (i) => { const t = 228 + loop[i] * 26 * k(i) + fine[i] * 9 + cloud[i] * 8; return [t, t, t]; }),
    ormMap: half(S, (i) => [0.75 + 0.25 * smooth(-0.6, 0.3, loop[i]), ROUGH + 0.1]),
    normalMap: normalTex(loop.map((v, i) => v * 2.6 * k(i) + fine[i] * 0.5), S, S, 0.8), normalScale: 1,
  }, 128, { doubleSided: true });
}

// ---------- kitchen and bathroom ----------
function laminate() {
  const S = 512, a = dots(S, 2600, 0.6, 2.4, 881), b = dots(S, 1700, 0.6, 3, 882), c2 = dots(S, 900, 0.6, 1.8, 883), cloud = fbm(S, 5, 4, 884), hair = scratches(S, 90, 60, 885), dull = fbm(S, 3, 4, 886);
  return look('counter_laminate', {
    baseColorMap: grey(S, (i) => { const t = 236 + cloud[i] * 10 - a[i] * 80 + b[i] * 45 - c2[i] * 45 + hair[i] * 30; return [t + c2[i] * 25, t, t - c2[i] * 8]; }),
    ormMap: half(S, (i) => [1, ROUGH + cloud[i] * 0.08 + hair[i] * 0.4 + smooth(0.2, 0.7, dull[i]) * 0.4]),
    normalMap: normalTex(hair.map((v, i) => cloud[i] * 0.6 - v - a[i] * 0.4 + b[i] * 0.3), S, S, 0.45), normalScale: FINE,
  }, 256);
}
// Glazed china and appliance enamel: gentle waves, fine scratches, dark chips.
function glaze(id, seed, chips, more) {
  const S = 256, wave = fbm(S, 6, 3, seed), cloud = fbm(S, 3, 4, seed + 1), hair = scratches(S, 50, 40, seed + 2), chip = dots(S, chips, 1.5, 4, seed + 3);
  return look(id, {
    baseColorMap: grey(S, (i) => { const t = 238 + cloud[i] * 3; return [t - chip[i] * 190, t - chip[i] * 195, t - chip[i] * 195]; }),
    ormMap: half(S, (i) => [1, ROUGH * (1 + cloud[i] * 0.3) + hair[i] * 0.9 + chip[i] * 3]),
    normalMap: normalTex(wave.map((v, i) => v * 3 - hair[i] * 0.3 - chip[i] * 2), S, S, 0.25), normalScale: FINE,
  }, 256, more);
}
function mirror() {
  const S = 512, spot = dots(S, 420, 0.7, 4, 891), cloud = fbm(S, 4, 5, 892), film = fbm(S, 3, 5, 893);
  const bad = (i) => { const v = (i / S | 0) / S, u = (i % S) / S, edge = clamp01(smooth(0.12, 0, v + cloud[i] * 0.05) + smooth(0.05, 0, Math.min(u, 1 - u) + v * 0.25)); return clamp01(spot[i] * smooth(0.25, 0.02, v + cloud[i] * 0.06) * 1.3 + edge * 0.7); };
  return {
    baseColor: [...lin('mirror_glass'), 1], metallic: 1, roughness: 1,
    baseColorMap: fill(S, S, 'srgb', 'clamp', (i, x, y, c) => { const b = bad(i); c[0] = 255 - b * 190; c[1] = 255 - b * 195; c[2] = 255 - b * 205; }),
    ormMap: orm(S, S, 'clamp', (i, x, y, c) => { c[0] = 1; c[1] = 0.025 + bad(i) * 0.4 + smooth(0.3, 0.8, film[i]) * 0.04; c[2] = 1; }),
  };
}
function screen() {
  const S = 512, dust = fbm(S, 5, 5, 901), speck = dots(S, 700, 0.4, 1.1, 902), wipe = noise(S, 7, 903);
  const film = (i) => { const x = i % S, y = i / S | 0; return smooth(0.1, 0.8, dust[i]) * 0.5 + smooth(0.45, 0.8, wipe[((y * 2 + x) & (S - 1)) * S + ((x >> 1))]) * 0.5; };
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, ...tile(512), ior: 1.5,
    baseColorMap: grey(S, (i) => { const t = srgb(0.008) + film(i) * 9 + speck[i] * 60; return [t, t, t + 2]; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.08 + film(i) * 0.3 + speck[i] * 0.5; c[2] = 0; }),
  };
}
// Rippled obscured glass. 256 px = 128 mm.
function frosted() {
  const S = 256, bump = noise(S, 40, 911), fine = noise(S, S, 912);
  return look('glass_frosted', {
    baseColorMap: grey(S, (i) => 236 + bump[i] * 14 + fine[i] * 3),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = ROUGH + fine[i] * 0.08; c[2] = 0; }),
    normalMap: normalTex(bump.map((v, i) => v * 6 + fine[i] * 0.4), S, S, 0.6), normalScale: 1,
  }, 128, { transparent: true, opacity: 0.75, ior: 1.5 });
}

// ---------- pictures, lights, books ----------
function printArt() {
  const S = 1024, K = S / 2, r = rng(921);
  const px = paint(S, S, 200, 200, (c) => {
    const cell = (col, row, draw) => { c.save(); c.translate(col * 100, (1 - row) * 100); c.beginPath(); c.rect(0, 0, 100, 100); c.clip(); draw(); c.restore(); };
    const sky = (stops) => { const g = c.createLinearGradient(0, 0, 0, 100); stops.forEach(([s, k]) => g.addColorStop(s, k)); c.fillStyle = g; c.fillRect(0, 0, 100, 100); };
    const disc = (x, y, q, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); };
    const poly = (col, pts) => { c.fillStyle = col; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.fill(); };
    cell(0, 0, () => { // space poster
      sky([[0, '#10163a'], [1, '#3c2a5c']]);
      for (let i = 0; i < 160; i++) disc(r() * 100, r() * 100, 0.15 + r() * r() * 0.6, '#f2ead0');
      disc(66, 34, 19, '#c9643c'); disc(61, 29, 13, '#dd8a4c'); c.strokeStyle = '#e8c98a'; c.lineWidth = 2; c.beginPath(); c.ellipse(66, 34, 31, 7, -0.3, 0, 7); c.stroke();
      c.save(); c.translate(30, 66); c.rotate(0.6); poly('#e9e4d2', [[0, -18], [6, -8], [6, 10], [-6, 10], [-6, -8]]); poly('#b23a2e', [[-6, 3], [-12, 14], [-6, 10]]); poly('#b23a2e', [[6, 3], [12, 14], [6, 10]]); poly('#f0a93a', [[-4, 10], [0, 24], [4, 10]]); disc(0, -5, 3, '#4b7fa8'); c.restore();
    });
    cell(1, 0, () => { // forest and lake
      sky([[0, '#b9d3e0'], [0.55, '#f2e1c2']]); poly('#8aa0ab', [[0, 52], [28, 28], [52, 50], [74, 32], [100, 54], [100, 62], [0, 62]]);
      c.fillStyle = '#7d9dab'; c.fillRect(0, 60, 100, 40);
      for (let i = 0; i < 44; i++) { const x = i * 2.4 + r() * 2, h = 9 + r() * 14, y = 62 + r() * 3; poly(`hsl(150,28%,${18 + r() * 10}%)`, [[x, y - h], [x + 4, y], [x - 4, y]]); c.globalAlpha = 0.35; poly('#2b4a40', [[x, y + h], [x + 4, y], [x - 4, y]]); c.globalAlpha = 1; }
      c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 0.4; for (let i = 0; i < 40; i++) { const x = r() * 90, y = 66 + r() * 32; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3 + r() * 9, y); c.stroke(); }
    });
    cell(0, 1, () => { // bicycle drawing
      c.fillStyle = '#e9e2cc'; c.fillRect(0, 0, 100, 100); c.strokeStyle = '#22232b'; c.lineCap = 'round'; c.lineJoin = 'round';
      const line = (w, ...p) => { c.lineWidth = w; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
      for (const x of [27, 73]) { c.lineWidth = 1.2; c.beginPath(); c.arc(x, 62, 17, 0, 7); c.stroke(); for (let i = 0; i < 14; i++) line(0.25, [x, 62], [x + 16 * Math.cos(i * 0.449), 62 + 16 * Math.sin(i * 0.449)]); }
      line(1.4, [27, 62], [47, 64], [41, 40], [27, 62]); line(1.4, [41, 40], [66, 40], [47, 64]); line(1.4, [73, 62], [66, 40], [64, 33], [70, 31]); line(2, [36, 38], [46, 38]); c.beginPath(); c.arc(47, 64, 4, 0, 7); c.stroke(); line(1, [47, 64], [52, 71], [55, 71]);
      c.fillStyle = '#22232b'; c.font = `italic 500 5px ${FONT}`; c.fillText('Sunday rider', 62, 92);
    });
    cell(1, 1, () => { // mountain road
      sky([[0, '#5b93c9'], [0.6, '#cfe3ec']]); poly('#6d7f86', [[0, 62], [30, 18], [55, 56], [72, 34], [100, 64], [100, 70], [0, 70]]); poly('#eef1f2', [[22, 30], [30, 18], [38, 30], [33, 28], [29, 33], [26, 28]]);
      poly('#5e8a3c', [[0, 62], [45, 55], [100, 64], [100, 100], [0, 100]]); poly('#4b4a4e', [[52, 58], [56, 58], [50, 68], [78, 80], [60, 100], [22, 100], [56, 82], [42, 68]]);
      c.strokeStyle = '#e8c33c'; c.lineWidth = 0.9; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(54, 58); c.quadraticCurveTo(44, 68, 55, 72); c.quadraticCurveTo(74, 82, 42, 100); c.stroke(); c.setLineDash([]);
      for (let i = 0; i < 24; i++) { const x = r() < 0.5 ? r() * 32 : 72 + r() * 28, y = 66 + r() * 26, h = 6 + r() * 8; poly('#2e5232', [[x, y - h], [x + 3, y], [x - 3, y]]); }
    });
  });
  const grain = noise(512, 512, 922), fade = fbm(512, 3, 4, 923); // old print: faded and grainy
  for (let y = 0, p = 0; y < S; y++) for (let x = 0; x < S; x++, p += 4) {
    const j = (y & 511) * 512 + (x & 511), f = 0.08 + fade[j] * 0.04;
    for (let k = 0; k < 3; k++) px[p + k] = Math.max(0, Math.min(255, px[p + k] * (1 - f) + [214, 204, 180][k] * f + grain[j] * 6));
  }
  return { baseColor: [1, 1, 1, 1], baseColorMap: tex(S, S, px, 'srgb', 'clamp'), metallic: 0, roughness: 0.5, ormMap: orm(4, 4, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 1; c[2] = 0; }) };
}
// Lit displays, atlas 2 x 2: 7:00 green, 7:00 red, power dot green, power dot orange.
function ledDisplay() {
  const S = 512, H = S / 2;
  const glow = paint(S, S, 200, 200, (c) => {
    const digit = (x, on, col) => { // seven segments a..g
      const seg = [[2, 0, 10, 3], [12, 2, 3, 13], [12, 18, 3, 13], [2, 30, 10, 3], [-1, 18, 3, 13], [-1, 2, 3, 13], [2, 15, 10, 3]];
      seg.forEach(([a, b, w, h], i) => { c.fillStyle = col; c.globalAlpha = on.includes('abcdefg'[i]) ? 1 : 0.07; c.beginPath(); c.roundRect(x + a, b, w, h, 1.4); c.fill(); }); c.globalAlpha = 1;
    };
    const clock = (col, ox) => { c.save(); c.translate(ox, 133); digit(20, 'abc', col); c.fillStyle = col; for (const y of [9, 22]) c.fillRect(42, y, 4, 4); digit(54, 'abcdef', col); digit(76, 'abcdef', col); c.restore(); }; // bottom row of the atlas
    clock('#3bff6a', 0); clock('#ff3a2a', 100);
    for (const [x, col] of [[50, '#4dff70'], [150, '#ff9a22']]) { const g = c.createRadialGradient(x, 50, 2, x, 50, 40); g.addColorStop(0, col); g.addColorStop(0.55, col); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(x - 50, 0, 100, 100); }
  });
  const map = tex(S, S, glow, 'srgb', 'clamp');
  return { baseColor: [...lin('led_display'), 1], baseColorMap: fill(S, S, 'srgb', 'clamp', (i, x, y, c) => { const g = 200 + (x % H) / 8 + (y % H) / 8; c[0] = g; c[1] = g; c[2] = g; }), metallic: 0, roughness: 0.2, ormMap: orm(4, 4, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 1; c[2] = 0; }), emissive: [1, 1, 1], emissiveMap: map, emissiveIntensity: 1.8 };
}
// Eight plain cover colours with bands up the spine (every book samples one column).
function bookCovers() {
  const W = 512, H = 512, n = noise(W, W, 931), cloud = fbm(W, 4, 4, 932);
  const colours = [[118, 40, 34], [36, 58, 92], [44, 84, 58], [176, 150, 104], [60, 50, 46], [150, 96, 40], [100, 110, 116], [206, 196, 170]];
  const bands = [[0.08, 0.11, 0.85, 0.87], [0.7, 0.86], [0.12, 0.13, 0.15, 0.16, 0.88, 0.89], [0.62, 0.8], [0.1, 0.12, 0.6, 0.78], [0.82, 0.93], [0.05, 0.2], [0.68, 0.72, 0.75, 0.82]];
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 0.65,
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => {
      const k = x >> 6, v = y / H, b = bands[k]; let band = false; for (let j = 0; j < b.length; j += 2) if (v > b[j] && v < b[j + 1]) band = true;
      const gold = k === 7 ? [110, 60, 40] : [206, 170, 96], title = v > 0.4 && v < 0.58 && ((y >> 2) * 7 + k * 3) % 5 < 2, rub = smooth(0.06, 0, Math.min(v, 1 - v));
      for (let q = 0; q < 3; q++) c[q] = (band || title ? gold[q] : colours[k][q]) + n[i] * 7 + cloud[i] * 12 + rub * 40;
    }),
    ormMap: orm(W, H, 'clamp', (i, x, y, c) => { c[0] = 1; c[1] = 0.95 + n[i] * 0.05; c[2] = 0; }),
    normalMap: normalTex(n, W, H, 0.3), normalScale: FINE,
  };
}

// ---------- plants (also outside) ----------
function bark() {
  const S = 512, n = noise(S, S, 941), ridge = fbm(S, 14, 4, 942), lichen = fbm(S, 5, 6, 943), cloud = fbm(S, 3, 4, 944);
  const h = new Float32Array(S * S).map((_, i) => { const x = i % S, y = i / S | 0; return smooth(0.02, 0.3, Math.abs(ridge[((y * 4) % S) * S + (x >> 1)] + n[i] * 0.03)); }); // long ridges along U
  const moss = (i) => smooth(0.33, 0.55, lichen[i] + n[i] * 0.12);
  return look('bark', {
    baseColorMap: grey(S, (i) => { const t = 170 + h[i] * 72 + n[i] * 14 + cloud[i] * 18, m = moss(i); return [t + (205 - t) * m, t - 3 + (232 - t) * m, t - 8 + (190 - t) * m]; }),
    ormMap: half(S, (i) => [0.55 + 0.45 * h[i], ROUGH + 0.08]),
    normalMap: normalTex(h.map((v, i) => v * 5 + n[i] * 0.8 + moss(i) * n[i]), S, S, 0.6), normalScale: 1,
  }, 256);
}
// One leaf, stem at v = 0, tip at v = 1, cut out by alpha. It fits inside both the kite and the far triangle.
function leaves() {
  const S = 256, n = noise(S, 90, 951), cloud = fbm(S, 4, 4, 952), map = new Uint8Array(S * S * 4), height = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, u = (x + 0.5) / S - 0.5, v = (y + 0.5) / S, au = Math.abs(u);
    const tooth = 1 - 0.2 * Math.abs(((v * 9 + au * 2) % 1) - 0.5) * 2;
    const half = Math.max(Math.min(v * 1.25, (1 - v) * 0.56) * tooth * 1.12, au < 0.012 && v < 0.12 ? 0.012 : 0);
    const inside = au < half;
    const rib = smooth(0.012, 0, au), side = smooth(0.012, 0, Math.abs(((v - au * 0.9) * 6) % 1 - 0.5) / 6) * (au < half * 0.85 ? 1 : 0), vein = Math.max(rib, side);
    const bite = smooth(0.06, 0.04, Math.hypot(u - 0.2, v - 0.52) + n[i] * 0.02);
    const t = 214 + n[i] * 14 + cloud[i] * 22 + vein * 30 - smooth(0.5, 1, au / (half + 0.001)) * 16;
    map[i * 4] = Math.min(255, t + vein * 12); map[i * 4 + 1] = Math.min(255, t + 6); map[i * 4 + 2] = Math.max(0, t - 30); map[i * 4 + 3] = inside && !bite ? 255 : 0;
    height[i] = vein * 1.2 + n[i] * 0.3 + au * 5;
  }
  return look('leaves', { baseColorMap: tex(S, S, map, 'srgb', 'clamp'), ormMap: orm(128, 128, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = ROUGH; c[2] = 0; }), normalMap: normalTex(height, S, S, 0.3, 'clamp'), normalScale: 0.6 }, 0, { doubleSided: true, alphaTest: 0.5 });
}

export const HOUSE = {
  wall_paint_living: wall('wall_paint_living'), wall_paint_kitchen: wall('wall_paint_kitchen'), wall_paint_bath: wall('wall_paint_bath'), wall_paint_bedroom: wall('wall_paint_bedroom'),
  ceiling_paint: wall('ceiling_paint', { normalScale: FINE * 2.6 }),
  oak_floor: oakFloor,
  vinyl_floor: () => tiles('vinyl_floor', 916, 4, { S: 1024, grout: 1.6, tone: 12, groutColour: [0.82, 0.8, 0.76], seed: 961, stone: 1, dirt: 0.7 }),
  tile_floor: () => tiles('tile_floor', 408, 8, { grout: 2.6, tone: 7, groutColour: [0.62, 0.62, 0.6], seed: 971, dirt: 0.8 }),
  tile_wall: () => tiles('tile_wall', 432, 4, { grout: 2.2, tone: 4, groutColour: [0.86, 0.85, 0.8], seed: 981, dirt: 0.35 }),
  carpet_beige: carpet, mat_coir: coir, rug_woven: rug,
  wood_oak: () => woodLook('wood_oak', 512, 1024, 991, { boards: 4, rings: 40, knots: 2, scars: 50, dirt: 0.7 }, { clearcoat: 0.25, clearcoatRoughness: 0.25 }),
  wood_walnut: () => woodLook('wood_walnut', 384, 512, 992, { rings: 30, knots: 2, scars: 90, dirt: 0.5 }, { clearcoat: 0.35, clearcoatRoughness: 0.2 }),
  counter_laminate: laminate,
  porcelain: () => glaze('porcelain', 1001, 0, { clearcoat: 0.6, clearcoatRoughness: 0.05 }),
  enamel_white: () => glaze('enamel_white', 1011, 0),
  fabric_sofa: sofa, fabric_bedding: bedding,
  fabric_sheet: () => ({ ...plainCloth(), doubleSided: true }),
  fabric_curtain: () => ({ ...plainCloth(), baseColor: [...lin('fabric_curtain').map((v) => v / 0.86), 1], doubleSided: true }),
  fabric_towel: towel,
  mirror_glass: mirror, screen_off: screen, glass_frosted: frosted,
  print_art: printArt, led_display: ledDisplay, book_covers: bookCovers,
  soap_green: () => ({ ...paleplastic(lin('soap_green'), 0.34, 0.4), clearcoat: 0.6, clearcoatRoughness: 0.08 }),
  bark, leaves,
};
