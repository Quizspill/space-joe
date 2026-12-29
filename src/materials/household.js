// Things Joe brings from the house for repairs. Meanings: src/models/tools/materials.js.
import { noise, fbm, scratches, fill, orm, normalTex, paint, smooth } from './tex.js';
import { FONT, moulded, paleplastic, metal, paper, lumps, hazy, rubber } from './surfaces.js';
import { label, text } from './speakers.js';
import { names } from '../data/names.js';

const { alcohol, glue } = names.tools;

// Crepe tape along ten wells. The game writes on top, so it stays pale: only ghosts of old marker words.
function maskingTape() {
  const W = 2048, H = 64, n = noise(256, 256, 601), crepe = noise(256, 128, 602), smudge = fbm(256, 5, 3, 603), k = (x, y) => ((y * 2) & 255) * 256 + (x & 255);
  const px = paint(W, H, 240, 8.4, (c) => { c.fillStyle = 'rgba(255,255,255,.2)'; c.textAlign = 'center'; c.font = `500 5px ${FONT}`; ['lid', 'back x4', '', 'board', 'grille', '', 'long', 'short', '?', ''].forEach((t, i) => c.fillText(t, 12 + i * 24, 6)); c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 1; i < 10; i++) c.fillRect(i * 24 - 0.15, 0, 0.3, 8.4); });
  const ridge = (x, y) => crepe[(y & 63) * 4 * 256 % 65536 + ((x >> 1) & 255)];
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 0.9, normalScale: 0.6,
    baseColorMap: fill(W, H, 'srgb', 'clamp', (i, x, y, c) => { const t = ridge(x, y) * 8 + n[k(x, y)] * 5 - px[i * 4 + 3] / 255 * 60 - smooth(0.25, 0.7, smudge[k(x >> 1, y)]) * 22; c[0] = 241 + t; c[1] = 229 + t; c[2] = 196 + t; }),
    ormMap: orm(256, 64, 'clamp', (i, x, y, c) => { c[0] = 1; c[1] = 0.92 + n[i] * 0.05; c[2] = 0; }),
    normalMap: normalTex(new Float32Array(W * H).map((_, i) => ridge(i % W, (i / W) | 0) * 1.6), W, H, 0.6, 'clamp'),
  };
}

// Glassy enamel over steel, one 256 mm tile so the chips and the tea stain come only once on the tray.
function enamel() {
  const S = 1024, H = 512, stain = fbm(H, 5, 5, 611), wave = fbm(H, 7, 3, 612), marks = scratches(H, 70, 70, 613), fine = noise(H, H, 614), at = (x, y) => (y >> 1) * H + (x >> 1);
  const chips = [[0.18, 0.31, 2.6], [0.71, 0.12, 1.7], [0.86, 0.74, 2.1]], edge = (x, y) => { let d = 9; for (const [u, v, r] of chips) d = Math.min(d, Math.hypot(x / S - u, y / S - v) * 256 / r); return d * (1 + 0.35 * stain[at(x, y)]); }; // 1 = the chip's rim
  const tea = (x, y) => { const d = Math.hypot(x / S - 0.2, y / S - 0.15) * 256; return smooth(26, 21, d) * 0.25 + smooth(3, 0, Math.abs(d - 24)) * 0.7; };
  return {
    baseColor: [1, 1, 1, 1], metallic: 1, roughness: 1, uvScale: [0.25, 0.25], normalScale: 0.4,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => {
      const j = at(x, y), d = edge(x, y), bare = smooth(1.08, 0.92, d), rust = smooth(2.1, 1, d) * 0.75, t = tea(x, y) * (0.7 + stain[j] * 0.5), m = marks[j], base = [233, 233, 227], n = fine[j] * 1.5 + stain[j] * 2;
      for (let k = 0; k < 3; k++) { let v = base[k] - t * [20, 38, 66][k] - m * 44 + n; v += ([150, 88, 48][k] - v) * rust * (1 - bare); c[k] = v + ([58, 50, 46][k] + fine[j] * 12 - v) * bare; }
    }),
    ormMap: orm(H, H, 'repeat', (i, x, y, c) => { const d = edge(x * 2, y * 2), bare = smooth(1.08, 0.92, d); c[0] = 1; c[1] = 0.16 + marks[i] * 0.22 + smooth(2.1, 1, d) * 0.3 + bare * 0.25 + smooth(0.2, 0.9, stain[i]) * 0.12; c[2] = bare * 0.5; }),
    normalMap: normalTex(wave.map((w, i) => w * 5 - smooth(1.1, 0.9, edge((i % H) * 2, ((i / H) | 0) * 2)) * 3 - marks[i] * 0.3), H, H, 0.6),
  };
}

// Plain weave with a blue line every 32 mm both ways. 512 px = 64 mm, thread 0.5 mm.
function towel() {
  const S = 512, n = noise(S, S, 621), slub = noise(S, 90, 622), stain = fbm(S, 4, 4, 623), blue = (p) => { const m = (p >> 2) / 2 % 32; return m >= 14.5 && m < 17.5 ? 1 : 0; };
  const over = (x, y) => ((x >> 2) + (y >> 2)) & 1, dome = (p) => (((p & 3) === 0) || (p & 3) === 3 ? 0 : 1);
  return {
    baseColor: [1, 1, 1, 1], metallic: 0, roughness: 1, normalScale: 0.6,
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const o = over(x, y), b = (o ? blue(x) * 0.8 + blue(y) * 0.12 : blue(y) * 0.8 + blue(x) * 0.12), t = n[i] * 6 + slub[i] * 5 - (1 - dome(o ? x : y)) * 14, s = smooth(0.35, 0.9, stain[i]) * 10; c[0] = 229 - b * 158 + t; c[1] = 226 - b * 118 + t - s * 0.6; c[2] = 215 - b * 56 + t - s * 1.6; }),
    ormMap: orm(128, 128, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.96 + n[i] * 0.03; c[2] = 0; }),
    normalMap: normalTex(n.map((v, i) => { const x = i % S, y = (i / S) | 0; return dome(over(x, y) ? x : y) * 1.3 + v * 0.4 + slub[i] * 0.4; }), S, S, 0.7),
  };
}

const alcoholLabel = () => label(1024, 1024, 135, 104, '#eef0ee', 0.15, (c) => { // front in the middle, warnings on the left side
  c.fillStyle = '#1b5fa8'; c.fillRect(34, 0, 67, 104); c.fillStyle = '#c8252c'; c.fillRect(34, 66, 67, 12);
  c.fillStyle = '#fff'; c.textAlign = 'center'; text(c, alcohol.brand, 67.5, 24, 11, 800, 62); text(c, 'RUBBING ALCOHOL', 67.5, 40, 5, 800, 60); text(c, '70% isopropyl', 67.5, 51, 5); text(c, 'Cleans almost anything', 67.5, 60, 2.8, 500); text(c, 'FLAMMABLE', 67.5, 74.6, 6, 800); text(c, '473 ml', 67.5, 92, 5);
  c.fillStyle = '#23262a'; c.textAlign = 'left'; text(c, 'WARNING', 3, 12, 3.4, 800); ['Keep away from fire,', 'sparks and hot irons.', 'Not for drinking.', 'Really. Not for drinking.', 'Keep out of eyes.', 'Open a window.', 'Keep the cap on.', 'Store below 40 °C.'].forEach((t, i) => text(c, t, 3, 20 + i * 6, 2, 500, 29));
  text(c, 'HOW TO USE', 104, 12, 2.8, 800, 29); ['Wet a cloth or swab.', 'Wipe. Let it dry.', 'Power off first.'].forEach((t, i) => text(c, t, 104, 20 + i * 6, 2, 500, 29)); for (let i = 0; i < 26; i++) c.fillRect(105 + i, 78, 0.35 + (i * 7 % 5) * 0.12, 15);
}, 0.4);

const glueTube = () => ({ ...label(1024, 1024, 66, 90, '#e7e9ea', 0.35, (c) => { // once round the tube, cap end at the bottom
  c.fillStyle = '#d0202a'; c.fillRect(0, 8, 66, 27); c.fillStyle = '#f2c21b'; c.fillRect(0, 35, 66, 2.5); c.textAlign = 'center';
  c.fillStyle = '#fff'; text(c, glue.brand, 33, 22.5, 3.2, 900, 19); text(c, 'HOLDS ON', 33, 30.5, 2.1, 700); c.fillStyle = '#1d2d52'; text(c, 'CLEAR', 33, 46, 3.4, 800); text(c, 'FLEXIBLE GLUE', 33, 52, 2.1, 800, 18); text(c, 'rubber, plastic, cloth, card', 33, 58, 1.2, 500, 18); text(c, '28 ml', 33, 70, 2.4);
  ['Clean and roughen.', 'Thin coat on both sides.', 'Wait 5 minutes. Press.', 'Full strength next day.', 'Keep off skin and hair.'].forEach((t, i) => { text(c, t, 5, 44 + i * 4.5, 1.3, 500, 9.5); });
  c.fillStyle = '#9aa0a5'; for (let i = 0; i < 40; i++) c.fillRect(i * 1.65, 0, 0.5, 5); // crimp ribs
}, 0.45) });

const chargerPrint = () => label(512, 256, 22, 13, '#e2e0d6', 0.75, (c) => { // grey on white, half rubbed off
  const { name, modelNumber } = names.tools.charger; c.fillStyle = '#85878a'; c.textAlign = 'center'; text(c, name.toUpperCase(), 11, 3, 1.5, 800, 20); text(c, `MODEL ${modelNumber}`, 11, 5.3, 0.95); text(c, 'INPUT 100-240 V~ 50/60 Hz 0.3 A', 11, 7.4, 0.85, 500, 20.5); text(c, 'OUTPUT 5 V DC 2 A', 11, 9.4, 0.85, 500); text(c, 'INDOOR USE ONLY', 11, 11.4, 0.8, 500);
}, 0.4);

const cotton = (rgb, roughness) => ({ ...paper(rgb, roughness, 2), uvScale: [6, 6] });
const wood = (rgb, seed) => { // grain along V
  const S = 128, g = noise(S, S, seed), slow = fbm(S, 5, 3, seed + 1), line = (x, y) => g[x] * 0.6 + g[((y >> 5) + 1) * S + x] * 0.4;
  return { baseColor: [1, 1, 1, 1], metallic: 0, roughness: 0.82, uvScale: [8, 4], normalScale: 0.6, baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { for (let k = 0; k < 3; k++) c[k] = rgb[k] + line(x, y) * 14 + slow[i] * 9; }), normalMap: normalTex(new Float32Array(S * S).map((_, i) => line(i % S, (i / S) | 0) * 1.4), S, S, 0.7) };
};

export const HOUSEHOLD = {
  masking_tape: maskingTape, enamel_white: enamel, tea_towel_check: towel, alcohol_label: alcoholLabel, glue_tube_print: glueTube, charger_print: chargerPrint,
  pp_ice_blue: () => paleplastic([0.42, 0.62, 0.74], 0.42), pp_white: () => paleplastic([0.78, 0.77, 0.72], 0.45), cap_red: () => paleplastic([0.5, 0.018, 0.016], 0.42),
  pc_white: () => paleplastic([0.77, 0.75, 0.68], 0.24, 0.5), usb_tongue: () => paleplastic([0.74, 0.73, 0.69], 0.5, 0.5), usb_shell: () => metal([0.6, 0.575, 0.52], 0.4), tpe_white: () => ({ ...rubber([0.7, 0.69, 0.64], 0.7, 0.5), baseColor: [0.7, 0.69, 0.64, 1], baseColorMap: moulded().light }),
  wood_pick: () => wood([222, 194, 150], 631), wood_pick_dirty: () => wood([122, 112, 98], 633), paper_stick: () => paper([0.76, 0.75, 0.71], 0.9, 0.5),
  cotton_clean: () => cotton([0.8, 0.79, 0.76], 1), cotton_wet: () => cotton([0.52, 0.52, 0.5], 0.5), cotton_dirty: () => ({ ...lumps([88, 80, 68], [142, 158, 142], 641, 260), uvScale: [6, 6] }),
  pet_clear: () => hazy([0.2, 0.21, 0.215], 0.3, 0.2), alcohol_clear: () => ({ baseColor: [0.86, 0.93, 0.95, 1], metallic: 0, roughness: 0.04, transparent: true, opacity: 0.14, ior: 1.37 }),
  enamel_blue: () => ({ ...paleplastic([0.012, 0.03, 0.12], 0.2, 0.4), clearcoat: 0.5, clearcoatRoughness: 0.08 }),
};
