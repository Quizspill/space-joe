// Tiling surfaces shared by many materials: each is made once, on first use, and the same maps are reused with other colours.
// A texture cannot know where a part's edges are, so wear on tiling surfaces comes in patches; prints carry placed wear.
import { rng, noise, fbm, scratches, fill, orm, normalTex, smooth, clamp01 } from './tex.js';

// Very shallow relief would round away to nothing in 8 bits, so it is stored 4 times too steep and scaled back here.
export const FINE = 0.25;
export const FONT = 'system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
export const once = (make) => { let made; return () => (made ??= make()); };
export const srgb = (lin) => 255 * (lin <= 0.0031308 ? lin * 12.92 : 1.055 * lin ** (1 / 2.4) - 0.055); // linear 0..1 to a map value

// Bead-blasted, anodised aluminium. 512 px = 32 mm: beads are finer than the usual 8 texels per mm can show.
export const aluminium = once(() => {
  const S = 512, fine = noise(S, S, 51), bead = noise(S, 400, 52), cloud = fbm(S, 3, 4, 53), touch = fbm(S, 7, 3, 54);
  const height = fine.map((f, i) => f * 0.5 + bead[i] * 0.5);
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 244 + cloud[i] * 7 + height[i] * 7; c[0] = t; c[1] = t; c[2] = t + cloud[i] * 2; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.86 + height[i] * 0.05 + cloud[i] * 0.03 + smooth(0.1, 0.8, touch[i]) * 0.11; c[2] = 1; }),
    normalMap: normalTex(height, S, S, 0.2),
  };
});

// Polished steel with hairline handling marks. 256 px = 32 mm.
export const steel = once(() => {
  const S = 256, hair = scratches(S, 150, 70, 61), cloud = fbm(S, 4, 4, 62), micro = noise(S, S, 63);
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 247 + cloud[i] * 5; c[0] = t + 1; c[1] = t; c[2] = t - 2; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.62 + cloud[i] * 0.1 + hair[i] * 0.16 + micro[i] * 0.04; c[2] = 1; }),
    normalMap: normalTex(hair.map((d, i) => micro[i] * 0.08 - d * 0.5), S, S, 0.48),
  };
});

// Fine-moulded matte plastic. 256 px = 32 mm.
export const plastic = once(() => {
  const S = 256, grain = noise(S, 200, 71), fine = noise(S, S, 72), cloud = fbm(S, 4, 3, 73);
  const height = grain.map((g, i) => g * 0.7 + fine[i] * 0.3);
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 242 + cloud[i] * 6 + height[i] * 6; c[0] = t; c[1] = t; c[2] = t; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.88 + height[i] * 0.07 + cloud[i] * 0.05; c[2] = 0; }),
    normalMap: normalTex(height, S, S, 0.3),
  };
});


// Used moulded plastic with a spark-eroded grain, 512 px = 64 mm. `light` multiplies pale colours (dirt darkens them);
// `dark` is for deep colours (dust and scuffs are PALER than the plastic): its clean value is DARK, so divide the colour by it.
export const DARK = 0.25;
export const moulded = once(() => {
  const S = 512, grain = noise(S, 400, 101), fine = noise(S, S, 102), cloud = fbm(S, 3, 4, 103), rub = fbm(S, 5, 4, 104), hair = scratches(S, 70, 130, 105);
  const height = grain.map((g, i) => (g * 0.7 + fine[i] * 0.3) * (1 - 0.75 * smooth(0.15, 0.7, rub[i])) - hair[i] * 1.1); // the grain is rubbed flat in patches
  const shiny = (i) => smooth(0.15, 0.7, rub[i]), dirt = (i) => smooth(0.05, 0.75, cloud[i]) * (0.6 + 0.4 * grain[i]);
  return {
    light: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const d = dirt(i) * 15 + hair[i] * 22, t = 249 + grain[i] * 2.5; c[0] = t - d * 0.8; c[1] = t - d * 0.9; c[2] = t - d * 1.15; }),
    dark: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = srgb(DARK) + grain[i] * 5 + dirt(i) * 15 + hair[i] * 62; c[0] = t + 1; c[1] = t; c[2] = t - 2; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.84 + grain[i] * 0.05 - shiny(i) * 0.22 + dirt(i) * 0.1 + hair[i] * 0.08; c[2] = 0; }),
    normalMap: normalTex(height, S, S, 0.32),
  };
});
export const paleplastic = (rgb, roughness, grain = 1) => { const m = moulded(); return { baseColor: [...rgb, 1], baseColorMap: m.light, metallic: 0, roughness, ormMap: m.ormMap, normalMap: m.normalMap, normalScale: FINE * grain }; };
export const deepplastic = (rgb, roughness, grain = 1) => { const m = moulded(); return { ...paleplastic(rgb.map((v) => Math.min(1, v / DARK)), roughness, grain), baseColorMap: m.dark }; };

// Soft rubber: no grain, slight waves, dust held in patches and polished finger spots. 512 px = 64 mm. Clean value is RUBBER.
export const RUBBER = 0.5;
const rubberMaps = once(() => {
  const S = 512, fine = noise(S, S, 111), pore = noise(S, 256, 112), dust = fbm(S, 6, 5, 113), rub = fbm(S, 4, 3, 114), lint = scratches(S, 26, 22, 115);
  const d = (i) => smooth(-0.1, 0.8, dust[i]) * (0.7 + 0.3 * fine[i]), g = (i) => smooth(0.1, 0.65, rub[i]);
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = srgb(RUBBER) + fine[i] * 3 + d(i) * 13 - g(i) * 7 + lint[i] * 42; c[0] = t + 1; c[1] = t; c[2] = t - 2; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.88 + pore[i] * 0.03 + d(i) * 0.1 - g(i) * 0.3; c[2] = 0; }),
    normalMap: normalTex(pore.map((p, i) => p * 0.6 + fine[i] * 0.2 + lint[i] * 0.6), S, S, 0.3),
  };
});
export const rubber = (rgb, roughness = 0.9, relief = 1) => ({ ...rubberMaps(), baseColor: [...rgb.map((v) => Math.min(1, v / RUBBER)), 1], metallic: 0, roughness, normalScale: FINE * relief });

// Scratched clear plastic, 512 px = 64 mm: scratches show as pale, rough hairlines.
export const clearPlastic = once(() => {
  const S = 512, a = scratches(S, 420, 60, 121), b = scratches(S, 60, 220, 122), haze = fbm(S, 4, 4, 123);
  const hair = a.map((v, i) => Math.max(v * 0.6, b[i]));
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { c[0] = c[1] = c[2] = 120 + hair[i] * 135 + haze[i] * 6; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.3 + hair[i] * 0.5 + smooth(0, 0.8, haze[i]) * 0.25; c[2] = 0; }),
    normalMap: normalTex(hair.map((v, i) => haze[i] * 0.4 - v), S, S, 0.5),
  };
});

// Plated metal whose plating is rubbed through in patches. plate and core: linear colours. 512 px = 64 mm.
export function platedMetal(plate, core, seed) {
  const S = 512, base = plate.map((v, k) => Math.max(v, core[k])), rub = fbm(S, 7, 5, seed), hair = scratches(S, 260, 70, seed + 1), micro = noise(S, S, seed + 2), cloud = fbm(S, 3, 3, seed + 3);
  const worn = rub.map((v, i) => clamp01(smooth(0.3, 0.55, v + hair[i] * 0.12) + hair[i] * 0.22));
  return {
    baseColor: [...base, 1], metallic: 1,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { for (let k = 0; k < 3; k++) c[k] = srgb((plate[k] + (core[k] - plate[k]) * worn[i]) / base[k]) + cloud[i] * 4 - 4; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.74 + cloud[i] * 0.07 + micro[i] * 0.05 + worn[i] * 0.14 - hair[i] * 0.12; c[2] = 1; }),
    normalMap: normalTex(hair.map((h, i) => micro[i] * 0.1 - h * 0.55 - worn[i] * 0.3), S, S, 0.5),
    normalScale: FINE,
  };
}

// ---------- metals, rust, cloth, paper, foam (speakers, boards, garage) ----------
const TILE32 = { uvScale: [2, 2] };
export const metal = (rgb, roughness, relief = 1) => ({ ...steel(), ...TILE32, baseColor: [...rgb, 1], metallic: 1, roughness, normalScale: FINE * relief });

// Rust breaking out of a metal. bare = the metal's linear colour. 256 px = 32 mm.
export const rusted = once(() => {
  const S = 256, big = fbm(S, 5, 5, 301), pit = noise(S, 128, 302), fine = noise(S, S, 303), hue = fbm(S, 9, 4, 304);
  const rust = (i) => smooth(-0.12, 0.2, big[i] + pit[i] * 0.12);
  return {
    baseColor: [0.62, 0.61, 0.59, 1], metallic: 1, roughness: 1, ...TILE32, normalScale: 0.8,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const r = rust(i), h = smooth(-0.5, 0.6, hue[i]), n = fine[i] * 9 + pit[i] * 14; c[0] = 205 + (118 + h * 72 + n - 205) * r; c[1] = 200 + (62 + h * 46 + n - 200) * r; c[2] = 190 + (34 + h * 16 + n * 0.6 - 190) * r; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { const r = rust(i); c[0] = 1 - r * 0.25 * smooth(0, -0.8, pit[i]); c[1] = 0.45 + r * 0.47 + fine[i] * 0.04; c[2] = 1 - r * 0.92; }),
    normalMap: normalTex(big.map((b, i) => rust(i) * (2.2 + pit[i] * 2 + fine[i])), S, S, 0.6),
  };
});

// Plain weave: over and under threads, 16 x 16 threads per 128 px tile. fuzz 0..1 breaks the threads up.
export const weave = once(() => {
  const S = 128, P = 8, n = noise(S, S, 311), f = noise(S, 40, 312), height = new Float32Array(S * S);
  const thread = (across, along, odd) => { const d = (across - (P - 1) / 2) / (P / 2); return Math.sqrt(Math.max(0, 1 - d * d)) * 2 + 1.3 * Math.cos((along / P + odd) * Math.PI); };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) height[y * S + x] = Math.max(thread(x % P, y - 3.5, (x / P) & 1), thread(y % P, x - 3.5, ((y / P) & 1) + 1)) + n[y * S + x] * 0.25;
  const deep = (i) => smooth(2.6, 0.6, height[i]);
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { c[0] = c[1] = c[2] = 236 + n[i] * 9 + f[i] * 9 - deep(i) * 90; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1 - deep(i) * 0.6; c[1] = 0.94 + n[i] * 0.05; c[2] = 0; }),
    normalMap: normalTex(height, S, S, 0.8),
  };
});
// threads: threads per mm
export const cloth = (rgb, threads, roughness = 1, relief = 1) => ({ ...weave(), baseColor: [...rgb, 1], metallic: 0, roughness, normalScale: relief, uvScale: [Math.round(threads * 4), Math.round(threads * 4)] });

// Pressed fibre: paper, card, cone pulp, felt. 256 px = 32 mm.
export const pulp = once(() => {
  const S = 256, fibre = scratches(S, 900, 26, 321), fine = noise(S, S, 322), cloud = fbm(S, 5, 4, 323);
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 226 + fibre[i] * 24 + fine[i] * 5 + cloud[i] * 8; c[0] = t; c[1] = t; c[2] = t - 2 - cloud[i] * 3; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.93 + fine[i] * 0.04 + cloud[i] * 0.03; c[2] = 0; }),
    normalMap: normalTex(fibre.map((f, i) => f + fine[i] * 0.3 + cloud[i]), S, S, 0.5),
  };
});
export const paper = (rgb, roughness = 0.95, relief = 1) => ({ ...pulp(), ...TILE32, baseColor: [...rgb.map((v) => Math.min(1, v * 1.25)), 1], metallic: 0, roughness, normalScale: 0.5 * relief });

// Foam: round open pores. 128 px = 4 mm.
export const foamMaps = once(() => {
  const S = 128, r = rng(331), pore = new Float32Array(S * S), n = noise(S, S, 332), cloud = fbm(S, 3, 3, 333);
  for (let k = 0; k < 420; k++) { const cx = r() * S | 0, cy = r() * S | 0, q = 1.6 + 3.2 * r(); for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const i = ((cy + y & 127) << 7) + (cx + x & 127), d = 1 - smooth(q * 0.5, q, Math.hypot(x, y)); if (d > pore[i]) pore[i] = d; } }
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { c[0] = c[1] = c[2] = 226 + n[i] * 10 + cloud[i] * 22 - pore[i] * 70; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1 - pore[i] * 0.55; c[1] = 0.96 + n[i] * 0.03; c[2] = 0; }),
    normalMap: normalTex(pore.map((p, i) => n[i] * 0.3 - p * 2.2), S, S, 0.8),
  };
});
export const foam = (rgb) => ({ ...foamMaps(), baseColor: [...rgb, 1], metallic: 0, roughness: 1, normalScale: 0.8, uvScale: [16, 16] });

// Powdery lumps: battery crust, lint, dirt. low and high: sRGB colours it wanders between. 128 px = 16 mm.
export function lumps(low, high, seed, fibres = 0) {
  const S = 128, a = fbm(S, 10, 4, seed), b = noise(S, S, seed + 1), hue = fbm(S, 5, 3, seed + 2), lint = fibres ? scratches(S, fibres, 40, seed + 3) : new Float32Array(S * S);
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, uvScale: [4, 4], normalScale: 1,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const h = smooth(-0.45, 0.45, hue[i] + b[i] * 0.12); for (let k = 0; k < 3; k++) c[k] = low[k] + (high[k] - low[k]) * h + a[i] * 20 + b[i] * 9 + lint[i] * 55; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 0.85 + 0.15 * smooth(-0.6, 0.1, a[i]); c[1] = 0.93 + b[i] * 0.05; c[2] = 0; }),
    normalMap: normalTex(a.map((h, i) => h * 3 + b[i] * 0.6 + lint[i] * 2), S, S, 0.7),
  };
}
// Hazy clear stuff (glue, light windows): shares the scratched-plastic maps.
export const hazy = (rgb, roughness, opacity) => ({ ...clearPlastic(), baseColor: [...rgb.map((v) => Math.min(1, v * 4.5)), 1], metallic: 0, roughness, normalScale: FINE, transparent: opacity < 1, opacity });
