// Street and yard surfaces. Seen from the windows now and up close in the town stage. The street geometry is light,
// so clapboard laps, shingle courses and brick joints live here. Courses run across V. Helpers: room.js.
import { rng, noise, fbm, scratches, fill, orm, normalTex, smooth, clamp01 } from './tex.js';
import { srgb } from './surfaces.js';
import { ROOM_MATERIALS } from '../models/props/materials.js';
import { woodGrain, look, grey, half, dots, ROUGH } from './room.js';

// Clapboard, a lap every 102 mm. 512 px = 408 mm. One map set, four colours.
let lapMaps;
function clapboard() {
  if (lapMaps) return lapMaps;
  const S = 512, n = noise(S, 200, 1101), cloud = fbm(S, 3, 5, 1102), run = noise(S, 70, 1103), flake = fbm(S, 11, 5, 1104);
  const t = (i) => (((i / S) | 0) % 128) / 128; // 0 at the bottom edge of a board
  const under = (i) => smooth(0.86, 0.99, t(i)); // shade and dirt just below the next board's lip
  const peel = (i) => smooth(0.5, 0.9, flake[i] + n[i] * 0.1) * 0.3;
  const height = new Float32Array(S * S).map((_, i) => (1 - t(i)) * 26 * smooth(0, 0.04, t(i)) + n[i] * 0.4 - peel(i) * 0.8);
  return (lapMaps = {
    baseColorMap: grey(S, (i) => { const v = 240 + cloud[i] * 7 + n[i] * 3 - under(i) * 38 - smooth(0.3, 0.9, run[((i / S | 0) >> 3) * S + (i % S)]) * 9 - peel(i) * 36; return [v, v - peel(i) * 8, v - 2 - peel(i) * 18]; }),
    ormMap: half(S, (i) => [1 - under(i) * 0.6, ROUGH + cloud[i] * 0.1 + peel(i) * 0.25 + under(i) * 0.15]),
    normalMap: normalTex(height, S, S, 0.5), normalScale: 1,
  });
}
const siding = (id) => () => look(id, clapboard(), 408);

// Asphalt shingles, courses 143 mm, tabs 1/3 m. 1024 px = 572 x 572 mm.
function shingles() {
  const S = 1024, row = 256, r = rng(1111), grit = noise(S, 512, 1112), cloud = fbm(S, 3, 5, 1113), moss = fbm(S, 6, 6, 1114);
  const cuts = Array.from({ length: 4 }, () => { const o = r() * S; return Array.from({ length: 3 }, (_, i) => (o + i * S / 3 + r() * 90) % S); });
  const tone = Array.from({ length: 16 }, () => r() - 0.5);
  const gap = new Float32Array(S * S), shade = new Float32Array(S * S), height = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, k = y >> 8, t = (y % row) / row;
    let d = 999, tab = 0;
    cuts[k].forEach((c, j) => { const q = Math.abs(x - c); if (Math.min(q, S - q) < d) d = Math.min(q, S - q); if (x > c) tab = j; });
    gap[i] = smooth(6, 2, d); shade[i] = tone[k * 4 + tab];
    height[i] = (1 - t) * 14 * smooth(0, 0.03, t) + grit[i] * 1.7 - gap[i] * 5;
  }
  const m = (i) => smooth(0.45, 0.65, moss[i] + grit[i] * 0.2), under = (i) => smooth(0.82, 0.98, (((i / S) | 0) % row) / row);
  return look('roof_shingles', {
    baseColorMap: grey(S, (i) => { const v = 225 + grit[i] * 42 + shade[i] * 45 + cloud[i] * 18 - gap[i] * 90 - under(i) * 55; return [v - m(i) * 40, v + m(i) * 18, v - 2 - m(i) * 70]; }),
    ormMap: half(S, (i) => [1 - (under(i) + gap[i]) * 0.4, ROUGH + grit[i] * 0.06]),
    normalMap: normalTex(height, S, S, 0.45), normalScale: 1,
  }, 572);
}

// Red brick, 203 x 68 mm courses (bond offset by half). 1024 px = 812 x 816 mm: 4 bricks by 12 courses.
function brick() {
  const S = 1024, bw = 256, bh = S / 12, r = rng(1121), grit = noise(S, 512, 1122), pit = dots(S, 2400, 0.8, 4, 1123), cloud = fbm(S, 4, 5, 1124), soot = fbm(S, 3, 5, 1125);
  const tone = Array.from({ length: 48 }, () => [r() - 0.5, r() < 0.12 ? 1 : 0]);
  const joint = new Float32Array(S * S), id = new Uint8Array(S * S), wob = noise(S, 60, 1126);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, k = Math.floor(y / bh), xx = (x + (k & 1) * bw / 2) % S;
    const d = Math.min(y - k * bh, (k + 1) * bh - y, xx % bw, bw - (xx % bw)) + wob[i] * 2.5 + grit[i];
    joint[i] = smooth(7, 4.5, d); id[i] = k * 4 + ((xx / bw) | 0);
  }
  const { c } = ROOM_MATERIALS.brick_red, mortar = [0.36, 0.33, 0.28], repair = [0.42, 0.4, 0.37];
  return look('brick_red', {
    baseColorMap: grey(S, (i) => { const [t, burnt] = tone[id[i]], j = joint[i], m = id[i] === 17 || id[i] === 30 ? repair : mortar, k = 1 + t * 0.45 - burnt * 0.3 + cloud[i] * 0.2 + grit[i] * 0.08 - pit[i] * 0.3, s = 1 - smooth(0.25, 0.8, soot[i]) * 0.3; return [0, 1, 2].map((q) => srgb(clamp01((c[q] * k * (1 - j) + m[q] * (1 + grit[i] * 0.15) * j) * s))); }),
    ormMap: half(S, (i) => [1 - joint[i] * 0.3, ROUGH + grit[i] * 0.06]),
    normalMap: normalTex(joint.map((j, i) => -j * 6 + grit[i] * 1.2 - pit[i] * 2.5 + cloud[i] * 2), S, S, 0.45), normalScale: 1,
  }, 812, { baseColor: [1, 1, 1, 1], uvScale: [64 / 812, 64 / 816] });
}

// Weathered cedar, grain along U. 512 px = 512 mm.
function fence() {
  const w = woodGrain(512, 1131, { rings: 30, knots: 2, scars: 50, dirt: 1, wave: 0.3 });
  const green = fbm(512, 4, 5, 1132);
  return look('fence_wood', { baseColorMap: grey(512, (i) => { const at = i * 4, v = w.baseColorMap.data[at + 1], g = smooth(0.2, 0.7, green[i]) * 14; return [v - g, v + 1, v + 2 - g * 1.5]; }), ormMap: w.ormMap, normalMap: w.normalMap, normalScale: 0.6 }, 512);
}
// Old asphalt: stones in tar, sealed cracks. 1024 px = 1024 mm.
function asphalt() {
  const S = 1024, stone = dots(S, 16000, 1, 6, 1141), grit = noise(S, 512, 1142), cloud = fbm(S, 3, 6, 1143), crack = fbm(S, 3, 6, 1144), light = noise(S, 300, 1145);
  const seal = (i) => smooth(0.022, 0.008, Math.abs(crack[i]));
  return look('asphalt', {
    baseColorMap: grey(S, (i) => { const v = 205 + stone[i] * (45 + light[i] * 55) + grit[i] * 22 + cloud[i] * 24, k = seal(i); return v * (1 - k) + 105 * k; }),
    ormMap: half(S, (i) => [1, ROUGH + 0.08 - seal(i) * 0.45]),
    normalMap: normalTex(stone.map((v, i) => (v * 3 + grit[i]) * (1 - seal(i))), S, S, 0.45), normalScale: 1,
  }, 1024);
}
// Short lawn from above: blades as strokes, clover spots, dry patches. 1024 px = 1024 mm.
function lawn() {
  const S = 1024, blade = scratches(S, 14000, 16, 1151), deep = noise(S, 256, 1152), dry = fbm(S, 11, 5, 1153), cloud = fbm(S, 3, 5, 1154), clover = dots(S, 380, 3, 9, 1155);
  const d = (i) => smooth(0.3, 0.75, dry[i]) * 0.35;
  return look('lawn_soil', {
    baseColorMap: grey(S, (i) => { const v = 185 + blade[i] * 80 + deep[i] * 30 + cloud[i] * 10, cl = clover[i]; return [v + d(i) * 60 - cl * 30, v + d(i) * 8 + cl * 12, v - d(i) * 10 - cl * 5]; }),
    ormMap: half(S, (i) => [0.6 + 0.4 * blade[i], ROUGH + 0.1]),
    normalMap: normalTex(blade.map((v, i) => v * 3 + deep[i] * 1.5 + clover[i] * 2), S, S, 0.6), normalScale: 1,
  }, 1024);
}
// One blade: v 0 root, v 1 tip (yellowing).
function blades() {
  const S = 64, n = noise(S, 40, 1161);
  return look('grass_blades', {
    baseColorMap: fill(S, S, 'srgb', 'clamp', (i, x, y, c) => { const v = y / S, tip = smooth(0.6, 1, v + n[i] * 0.3), t = 185 + v * 55 + n[i] * 10 + (Math.abs(x - S / 2) < 4 ? 14 : 0); c[0] = t + tip * 60; c[1] = t + tip * 14; c[2] = t - 8 - tip * 40; }),
    ormMap: orm(S, S, 'clamp', (i, x, y, c) => { c[0] = 0.55 + 0.45 * y / S; c[1] = ROUGH; c[2] = 0; }),
  }, 0, { doubleSided: true });
}
// Glass of the houses opposite: a dark room with a faint sky sheen.
function darkWindow() {
  const S = 256, cloud = fbm(S, 3, 4, 1171), dust = fbm(S, 6, 4, 1172);
  return look('window_dark', {
    baseColorMap: grey(S, (i) => { const v = 225 + cloud[i] * 45; return [v - 6, v, v + 10]; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = ROUGH * (1 + smooth(0.1, 0.8, dust[i]) * 1.5); c[2] = 0; }),
    normalMap: normalTex(cloud.map((v) => v * 9), S, S, 0.6), normalScale: 0.08,
  }, 1024);
}

export const STREET = {
  siding_white: siding('siding_white'), siding_blue: siding('siding_blue'), siding_yellow: siding('siding_yellow'),
  roof_shingles: shingles, brick_red: brick, fence_wood: fence, asphalt, lawn_soil: lawn, grass_blades: blades, window_dark: darkWindow,
};
