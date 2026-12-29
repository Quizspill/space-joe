// Joe Hartley: skin, hair, eyes and clothes. Meanings: reports/stage-3-joe.md. His parts carry colours that multiply these, so everything stays even.
import { noise, fbm, rng, fill, orm, normalTex, smooth } from './tex.js';
import { FINE, paleplastic, deepplastic, cloth, metal } from './surfaces.js';

// Pores and crossing fine lines. The face stretches this 3 to 4 times wider than the hands, so everything in it is small and soft.
function skin() {
  const S = 512, r = rng(501), pore = new Float32Array(S * S), fine = noise(S, S, 502), cloud = fbm(S, 6, 5, 503), lines = fbm(S, 64, 2, 504), cross = fbm(S, 90, 2, 505);
  for (let k = 0; k < 15000; k++) { const x = r() * S | 0, y = r() * S | 0, d = 0.35 + 0.65 * r(); pore[y * S + x] = d; for (const [a, b] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const i = (y + b & 511) * S + (x + a & 511); pore[i] = Math.max(pore[i], d * 0.45); } }
  const crease = (i) => smooth(0.1, 0, Math.abs(lines[i])) * 0.6 + smooth(0.08, 0, Math.abs(cross[i])) * 0.5;
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, normalScale: 0.24, ior: 1.4,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const p = pore[i] * 5 + crease(i) * 3, w = cloud[i] * 7, n = fine[i] * 1.5; c[0] = 200 + w * 0.5 + n - p * 0.7; c[1] = 148 - w * 0.7 + n - p; c[2] = 119 - w * 0.9 + n - p; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1 - pore[i] * 0.15; c[1] = 0.56 + pore[i] * 0.08 + cloud[i] * 0.09 + crease(i) * 0.05; c[2] = 0; }),
    normalMap: normalTex(pore.map((p, i) => -p * 0.9 - crease(i) * 0.9 + fine[i] * 0.1), S, S, 0.8),
  };
}

// Strands along V. 256 px = 32 mm.
function hair() {
  const S = 256, a = noise(S, S, 511), b = noise(S, 60, 512), h = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) h[y * S + x] = a[(y >> 6) * S * 7 % (S * S) + x] * 0.7 + b[((y >> 2) * S + x) % (S * S)] * 0.6; // long in V, one strand wide in U
  let soft = h; for (let k = 0; k < 5; k++) soft = soft.map((v, i) => (v * 2 + soft[(i + S) % (S * S)] + soft[(i + S * S - S) % (S * S)]) / 4); // no steps along the strand
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, uvScale: [2, 2], normalScale: 0.7,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = soft[i] * 15; c[0] = 78 + t; c[1] = 53 + t * 0.8; c[2] = 36 + t * 0.62; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1 - 0.45 * smooth(0, -0.7, soft[i]); c[1] = 0.6 - soft[i] * 0.1; c[2] = 0; }),
    normalMap: normalTex(soft.map((v) => v * 2.5), S, S, 0.8),
  };
}

// Flat front view: pupil in the middle, iris out to 0.24, then the white with veins towards the corners.
function eye() {
  const S = 512, n = noise(S, S, 521), ray = noise(S, 128, 522), ray2 = noise(S, 48, 523), vein = fbm(S, 9, 5, 524), cloud = fbm(S, 4, 3, 525), around = (a, k) => ((a / 6.2832 + 1) * S * k | 0) & 511;
  const at = (x, y) => { const u = (x + 0.5) / S - 0.5, v = (y + 0.5) / S - 0.5; return [Math.hypot(u, v), Math.atan2(v, u), u]; };
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 0.32,
    baseColorMap: fill(S, S, 'srgb', 'clamp', (i, x, y, c) => {
      const [d, a, u] = at(x, y), q = d / 0.24, f = ray[(d * 90 | 0) * S + around(a, 1)] * 0.6 + ray2[(d * 40 | 0) * S + around(a, 1)] * 0.6;
      const red = smooth(0.05, 0, Math.abs(vein[i])) * smooth(0.27, 0.46, Math.abs(u)) * 0.5, pink = smooth(0.3, 0.5, d) * 22, white = [232 - pink * 0.2 + cloud[i] * 4, 224 - pink - red * 95 + cloud[i] * 4, 214 - pink - red * 95];
      const warm = smooth(0.78, 0.42, q + f * 0.16), inner = [196, 138, 66], outer = [140, 150, 98], dark = 1 - smooth(0.8, 1, q) * 0.62, pupil = smooth(0.37, 0.41, q), rim = smooth(0.96, 1.06, q);
      for (let k = 0; k < 3; k++) { const iris = (outer[k] + (inner[k] - outer[k]) * warm) * (1 + f * 0.42) * dark, v = 9 + (iris - 9) * pupil; c[k] = v + (white[k] - v) * rim + n[i]; }
    }),
  };
}

// Brushed cotton check: each thread keeps its own colour, and the twill lets warp and weft show in turn. 512 px = 64 mm.
function flannel() {
  const S = 512, GREEN = [30, 50, 37], NAVY = [25, 31, 49], CREAM = [172, 160, 130], RUST = [128, 62, 36], fuzz = noise(S, S, 531), slub = noise(S, 90, 532), pill = fbm(S, 40, 3, 533), wash = fbm(S, 3, 4, 534);
  const colour = (mm) => (mm > 20 && mm < 40 ? (mm > 29.3 && mm < 30.7 ? RUST : NAVY) : (mm > 3.5 && mm < 4.7) || (mm > 55.3 && mm < 56.5) ? CREAM : GREEN), sett = Array.from({ length: S }, (_, i) => colour((i >> 2) / 2));
  const over = (x, y) => ((x >> 2) + (y >> 2)) % 4 < 2, bump = (x, y) => { const k = over(x, y) ? x & 3 : y & 3; return k === 0 || k === 3 ? 0 : 1; };
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, normalScale: 0.5,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const a = sett[x], b = sett[y], w = over(x, y) ? 0.74 : 0.26, n = fuzz[i] * 7 + slub[i] * 6 + wash[i] * 4 + smooth(0.6, 0.9, pill[i]) * 6 - (1 - bump(x, y)) * 6; for (let k = 0; k < 3; k++) c[k] = a[k] * w + b[k] * (1 - w) + n; }),
    ormMap: orm(256, 256, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.95 + slub[(y * 2) * S + x * 2] * 0.04; c[2] = 0; }),
    normalMap: normalTex(fuzz.map((f, i) => f * 0.5 + bump(i & 511, i >> 9) * 0.9 + smooth(0.6, 0.9, pill[i]) * 0.9), S, S, 0.7),
  };
}

// Indigo twill: slanting ribs 0.75 mm apart, white weft showing between. No clouds: they would repeat down the leg. 512 px = 64 mm.
function denim() {
  const S = 512, slub = noise(S, 128, 541), long = noise(S, 48, 542), fade = fbm(S, 4, 5, 543), fine = noise(S, S, 544), rib = (x, y) => { const t = ((x + y * 2) & 7) / 7; return Math.sin(t * Math.PI); };
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, normalScale: 0.6,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const w = 1 - rib(x, y), k = 0.18 * w + 0.035 * fade[i] + 0.04 + slub[i] * 0.07 + long[(y >> 3) * S + x] * 0.05, n = fine[i] * 6; c[0] = 36 + 150 * k + n; c[1] = 50 + 138 * k + n; c[2] = 76 + 118 * k + n; }),
    ormMap: orm(256, 256, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.92 + slub[y * 2 * S + x * 2] * 0.05; c[2] = 0; }),
    normalMap: normalTex(slub.map((s, i) => rib(i & 511, i >> 9) * 1.6 + s * 0.7 + fine[i] * 0.3), S, S, 0.6),
  };
}

// Jersey: rows of little V stitches, 16 x 16 per tile; scaled up it is the ribbed sock.
let jersey;
function knit(rgb, scale, relief) {
  if (!jersey) {
    const S = 128, n = noise(S, S, 551), cloud = fbm(S, 4, 3, 552), h = new Float32Array(S * S).map((_, i) => { const x = i & 7, y = i >> 7, side = x < 4 ? x : 7 - x, d = ((y + side * 1.3) % 8) / 8; return Math.sin(d * Math.PI) * 1.1 + Math.sin((side + 0.5) / 4 * Math.PI) * 1.4 + n[i] * 0.3; });
    jersey = {
      baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { c[0] = c[1] = c[2] = 212 + h[i] * 12 + n[i] * 9 + cloud[i] * 8; }),
      ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 0.7 + 0.3 * smooth(0, 1.4, h[i]); c[1] = 0.95 + n[i] * 0.04; c[2] = 0; }), normalMap: normalTex(h, S, S, 0.8),
    };
  }
  return { ...jersey, baseColor: [...rgb, 1], metallic: 0, roughness: 1, normalScale: relief, uvScale: [scale, scale] };
}

export const JOE = {
  skin, hair, eye, flannel, denim,
  nail: () => ({ ...paleplastic([0.6, 0.34, 0.26], 0.46, 0.5), ior: 1.5 }),
  eye_cornea: () => ({ baseColor: [0, 0, 0, 1], metallic: 0, roughness: 0.03, transparent: true, opacity: 0.08, ior: 1.38 }),
  lash: () => ({ baseColor: [0.012, 0.009, 0.007, 1], metallic: 0, roughness: 0.6 }),
  cotton_tee: () => knit([0.2, 0.2, 0.208], 7, 0.6), sock: () => knit([0.78, 0.76, 0.7], 4, 1),
  canvas_shoe: () => cloth([0.06, 0.062, 0.068], 1.75, 0.95, 0.9), lace: () => cloth([0.78, 0.75, 0.67], 2, 1, 0.9),
  rubber_sole: () => ({ ...paleplastic([0.74, 0.71, 0.61], 0.8, 1.6) }), eyelet: () => metal([0.6, 0.57, 0.51], 0.5),
  button: () => ({ ...deepplastic([0.05, 0.028, 0.016], 0.38), normalScale: FINE * 0.6 }),
};
