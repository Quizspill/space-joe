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
