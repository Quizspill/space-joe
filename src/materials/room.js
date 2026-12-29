// Garage, house and street surfaces. Meanings and target colours: src/models/props/materials.js. Atlas cells: garage.parts.js LABELS.
// Tiling ids: 1 UV unit = 64 mm, wood grain along U. tile(mm) sets how many mm one map repeat covers.
// A tiling map cannot know where a room's edges or paths are, so wear comes in patches.
import { rng, noise, fbm, scratches, fill, orm, normalTex, paint, tex, smooth, clamp01 } from './tex.js';
import { FINE, FONT, once, srgb, paleplastic, deepplastic, platedMetal, pulp } from './surfaces.js';
import { ROOM_MATERIALS } from '../models/props/materials.js';

const tile = (mm) => ({ uvScale: [64 / mm, 64 / mm] });
const MAP = 0.86; // linear value of a "plain" base map pixel (sRGB 238): the colour factor is divided by it
const ROUGH = 0.85; // roughness stored for a "plain" ORM pixel
const look = (id, maps, mm, extra) => {
  const { c, r, m = 0 } = ROOM_MATERIALS[id];
  return { ...maps, baseColor: [...c.map((v) => Math.min(1, v / MAP)), 1], metallic: m, roughness: Math.min(1, r / ROUGH), ...(mm && tile(mm)), ...extra };
};
const grey = (S, fn) => fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = fn(i, x, y); c[0] = t[0] ?? t; c[1] = t[1] ?? t; c[2] = t[2] ?? t; });
// ORM at half size; fn(i of the full-size field) returns [ao, roughness, metal]
const half = (S, fn) => orm(S / 2, S / 2, 'repeat', (j, x, y, c) => { const t = fn(y * 2 * S + x * 2); c[0] = t[0]; c[1] = t[1]; c[2] = t[2] ?? 0; });
// Scattered round dots 0..1 (pores, specks, chips).
function dots(S, count, r0, r1, seed) {
  const r = rng(seed), out = new Float32Array(S * S);
  for (let k = 0; k < count; k++) {
    const cx = r() * S, cy = r() * S, q = r0 + (r1 - r0) * r() * r(), n = Math.ceil(q) + 1, d = 0.4 + 0.6 * r();
    for (let y = -n; y <= n; y++) for (let x = -n; x <= n; x++) {
      const px = Math.floor(cx) + x, py = Math.floor(cy) + y, v = d * (1 - smooth(q * 0.6, q + 0.6, Math.hypot(px - cx, py - cy)));
      const i = ((py + S) % S) * S + ((px + S) % S); if (v > out[i]) out[i] = v;
    }
  }
  return out;
}

// ---------- paint on walls ----------
// Roller stipple, 1024 px = 512 mm. Shared by every smooth wall and the ceiling.
const wallMaps = once(() => {
  const S = 1024, stip = noise(S, 300, 601), fine = noise(S, 700, 602), cloud = fbm(S, 3, 4, 603), mark = fbm(S, 5, 4, 604), nick = dots(S, 45, 0.8, 3, 605), scuff = scratches(S, 26, 60, 606);
  const h = stip.map((v, i) => v * 0.8 + fine[i] * 0.25 - nick[i] * 1.5);
  return {
    baseColorMap: grey(S, (i) => { const t = 238 + cloud[i] * 3.5 + stip[i] * 1.2 - scuff[i] * 14 - nick[i] * 26 - smooth(0.25, 0.8, mark[i]) * 5; return [t, t, t - smooth(0.25, 0.8, mark[i]) * 2]; }),
    ormMap: half(S, (i) => [1, ROUGH + stip[i] * 0.025 + cloud[i] * 0.04 - smooth(0.3, 0.8, mark[i]) * 0.1]),
    normalMap: normalTex(h, S, S, 0.45), normalScale: FINE * 1.6,
  };
});

// Garage drywall: one thin coat over tape and screws, a seam and screw rows every 1220 mm. 1024 px = 1220 mm.
function drywall() {
  const S = 1024, MM = S / 1220, stip = noise(S, 420, 611), cloud = fbm(S, 3, 5, 612), dirt = fbm(S, 7, 5, 613), screws = new Float32Array(S * S), mud = new Float32Array(S * S), scuff = scratches(S, 110, 90, 614);
  const wob = noise(S, 9, 615);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, d = Math.abs(x - S / 2 + wob[i] * 6) / MM; // seam down the middle
    mud[i] = smooth(130, 40, d) * 0.7 + smooth(28, 22, d) * 0.3;
    for (const sx of [S * 0.17, S * 0.5 - 22 * MM, S * 0.5 + 22 * MM, S * 0.83]) {
      const dx = (x - sx) / MM, dy = (((y + 40) % 256) - 40) / MM; // every 305 mm
      screws[i] = Math.max(screws[i], smooth(20, 10, Math.hypot(dx + wob[i] * 4, dy)));
    }
  }
  return look('drywall_garage', {
    baseColorMap: grey(S, (i) => { const t = 236 + cloud[i] * 7 + mud[i] * 7 + screws[i] * 8 - smooth(0.15, 0.8, dirt[i]) * 5 - scuff[i] * 30; return [t, t, t - 1]; }),
    ormMap: half(S, (i) => [1, ROUGH + stip[i] * 0.03 - mud[i] * 0.09 - screws[i] * 0.08 + scuff[i] * 0.06]),
    normalMap: normalTex(stip.map((v, i) => v * 0.6 * (1 - mud[i] * 0.7) + mud[i] * 1.4 - screws[i] * 0.9 - scuff[i] * 0.5), S, S, 0.4), normalScale: FINE * 1.6,
  }, 1220);
}

// Brush-painted trim, grain along U. 512 px = 256 mm.
const brushMaps = once(() => {
  const S = 512, n = noise(S, 180, 621), cloud = fbm(S, 3, 4, 622), chip = dots(S, 14, 1, 4, 623), dirt = fbm(S, 6, 4, 624);
  const line = (x, y) => n[((y * 8) & (S - 1)) * S + x]; // long along U, fine across
  const h = new Float32Array(S * S).map((_, i) => line(i % S, (i / S) | 0) - chip[i] * 4);
  return {
    baseColorMap: grey(S, (i) => { const g = smooth(0.2, 0.85, dirt[i]) * 2.5 + chip[i] * 30; return [240 + cloud[i] * 3 - g * 0.8, 240 + cloud[i] * 3 - g, 239 + cloud[i] * 3 - g * 1.35]; }),
    ormMap: half(S, (i) => [1, ROUGH + h[i] * 0.04 + cloud[i] * 0.08 + chip[i] * 0.3]),
    normalMap: normalTex(h, S, S, 0.3), normalScale: FINE * 1.4,
  };
});

// ---------- concrete ----------
function concrete(seed, S, rough) { // trowelled slab, or rough formed concrete
  const grit = noise(S, S >> 1, seed), sand = noise(S, S >> 3, seed + 1), cloud = fbm(S, 3, 6, seed + 2), patch = fbm(S, 5, 5, seed + 3), pore = dots(S, rough ? 420 : 900, 0.7, rough ? 7 : 2.6, seed + 4), hair = scratches(S, rough ? 10 : 34, S / 3, seed + 5), salt = fbm(S, 4, 6, seed + 6);
  const h = grit.map((v, i) => (v * 0.25 + sand[i] * (rough ? 1.3 : 0.25) + (rough ? cloud[i] * 4 : 0)) - pore[i] * (rough ? 4 : 2) - hair[i] * 1.2);
  const bloom = (i) => smooth(0.42, 0.75, salt[i] + grit[i] * 0.15);
  return {
    baseColorMap: grey(S, (i) => { const t = 232 + cloud[i] * 6 + sand[i] * (rough ? 3 : 5) + grit[i] * 6 - smooth(0.1, 0.7, patch[i]) * 5 - pore[i] * 34 - hair[i] * 45 + bloom(i) * 16; return [t + 1, t, t - 2]; }),
    ormMap: half(S, (i) => [1 - pore[i] * 0.4, ROUGH + grit[i] * 0.05 + cloud[i] * 0.08 - (rough ? 0 : smooth(0, 0.6, patch[i]) * 0.1) + bloom(i) * 0.1]),
    normalMap: normalTex(h, S, S, rough ? 0.55 : 0.35), normalScale: rough ? 1 : FINE * 2,
  };
}

// Stains on the slab, atlas 2 x 2 from bottom left: engine oil, drip trail, rust ring, paint spots. Alpha = how much.
function stains() {
  const S = 512, H = S / 2, warp = fbm(S, 9, 5, 641), fine = noise(S, 200, 642), r = rng(643);
  const col = new Uint8Array(S * S * 4), rough = new Uint8Array(S * S * 4);
  const spots = Array.from({ length: 26 }, () => ({ x: 40 + r() * 175, y: 40 + r() * 175, q: 2 + 11 * r() * r(), c: r() < 0.6 ? [206, 196, 160] : [96, 120, 136] }));
  const drips = Array.from({ length: 34 }, (_, k) => ({ x: 24 + k * 6.3 + r() * 9, y: H / 2 + 38 * Math.sin(k * 0.19) + (r() - 0.5) * 22, q: 2 + 9 * r() * r() }));
  const blob = (x, y, cx, cy, q) => smooth(q + 1.5, q * 0.7, Math.hypot(x - cx, y - cy));
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, c = (x / H) | 0, row = (y / H) | 0, u = x % H, v = y % H, w = warp[i], d = Math.hypot(u - H / 2, v - H / 2) + w * 34;
    let a = 0, rgb = [40, 32, 22], ro = 0.3;
    if (row === 0 && c === 0) { a = smooth(100, 62, d) * (0.55 + 0.45 * smooth(70, 20, d)) + smooth(6, 0, Math.abs(d - 84)) * 0.25; ro = 0.2 + smooth(30, 90, d) * 0.45; }
    else if (row === 0) { for (const p of drips) a = Math.max(a, blob(u + w * 9, v + fine[i] * 2, p.x, p.y, p.q)); a *= 0.85; ro = 0.35; }
    else if (c === 0) { const ring = Math.hypot(u - H / 2, v - H / 2) + w * 9; a = smooth(10, 2, Math.abs(ring - 68)) * (0.6 + 0.4 * smooth(-0.3, 0.4, w)) + smooth(70, 30, ring) * 0.18; rgb = [128, 68, 30]; ro = 0.85; }
    else { for (const p of spots) { const k = blob(u + w * 6, v + fine[i] * 3, p.x, p.y, p.q); if (k > a) { a = k; rgb = p.c; } } ro = 0.5; }
    const edge = smooth(0, 14, Math.min(u, v, H - u, H - v));
    for (let k = 0; k < 3; k++) col[i * 4 + k] = rgb[k] + fine[i] * 10;
    col[i * 4 + 3] = 255 * clamp01(a * edge * (0.92 + fine[i] * 0.12));
    rough.set([255, 255 * clamp01(ro + fine[i] * 0.05), 0, 255], i * 4);
  }
  return { baseColor: [1, 1, 1, 1], baseColorMap: tex(S, S, col, 'srgb', 'clamp'), metallic: 0, roughness: 1, ormMap: tex(S, S, rough, 'linear', 'clamp'), transparent: true, opacity: 0.85 };
}

// ---------- wood ----------
/**
 * Flat-sawn boards, grain along U. boards = how many across the map (their seams tile); knots = how many;
 * gloss extras are the look's job. Returns maps plus the fields (line = dark late wood, gap, knot) for painted wood.
 */
function woodGrain(S, seed, { boards = 1, rings = 34, knots = 0, gap = 0, dirt = 0.5, scars = 40, pore = 1, wave = 0.12, dark = 30 } = {}) {
  const r = rng(seed), warp = noise(S, 5, seed + 1), warp2 = noise(S, 24, seed + 2), fibre = noise(S, S >> 1, seed + 3), cloud = fbm(S, 3, 5, seed + 4), cut = scratches(S, scars, S / 9, seed + 5);
  const bh = S / boards, look = Array.from({ length: boards }, () => ({ off: r() * S | 0, tone: (r() - 0.5) * 22, joint: r() * S, ph: r() }));
  const kn = Array.from({ length: knots }, () => ({ x: r() * S, y: r() * S, q: (5 + 9 * r()) * S / 512 }));
  const ring = Array.from({ length: rings }, () => 0.25 + 0.75 * r()); // no two year rings look alike
  const line = new Float32Array(S * S), seam = new Float32Array(S * S), knot = new Float32Array(S * S), tone = new Float32Array(S * S), streak = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, b = look[(y / bh) | 0], sx = (x + b.off) % S, j = y * S + sx;
    let bend = 0, kk = 0;
    for (const k of kn) { // grain swings round a knot
      const dx = ((x - k.x + S * 1.5) % S) - S / 2, dy = ((y - k.y + S * 1.5) % S) - S / 2, d = Math.hypot(dx / 1.8, dy);
      bend += Math.sign(dy) * k.q * 1.6 * Math.exp(-((dx / (k.q * 5)) ** 2) - ((dy / (k.q * 3)) ** 2));
      if (d < k.q) kk = Math.max(kk, smooth(k.q, k.q * 0.55, d + warp2[j] * 2) * (0.75 + 0.25 * Math.sin(d * 1.6)));
    }
    const t = (y + bend) / S * rings + warp[j] * 0.9 + warp[y * S] * 2.4 + warp2[y * S + 7] * 0.5 + warp2[j] * wave + b.ph * 7, f = t - Math.floor(t);
    line[i] = smooth(0.2, 0.9, f) * smooth(1, 0.9, f) * ring[((Math.floor(t) % rings) + rings) % rings];
    knot[i] = kk; tone[i] = b.tone;
    streak[i] = fibre[((y * 6) % S) * S + ((sx >> 2))] * 0.7 + fibre[((y * 3) % S) * S + sx] * 0.3;
    const edge = boards > 1 ? Math.min(y % bh, bh - (y % bh)) : 99, end = gap ? Math.abs(x - b.joint) : 99;
    seam[i] = boards > 1 ? Math.max(smooth(gap + 1.5, gap * 0.4, edge), smooth(1.6, 0.4, end) * (gap ? 1 : 0)) : 0;
  }
  const worn = (i) => smooth(0.05, 0.7, cloud[i]) * dirt;
  return {
    line, seam, knot, cloud, cut, streak,
    baseColorMap: grey(S, (i) => {
      const t = 244 + tone[i] + streak[i] * 13 * pore - line[i] * dark - knot[i] * 135 - seam[i] * 110 - worn(i) * 26 - cut[i] * 38 + cloud[i] * 10;
      return [t + 4, t - line[i] * 9 - knot[i] * 20, t - 6 - line[i] * 18 - knot[i] * 30 - worn(i) * 8];
    }),
    ormMap: half(S, (i) => [1 - seam[i] * 0.7, ROUGH - line[i] * 0.06 + streak[i] * 0.06 + worn(i) * 0.14 + cloud[i] * 0.05 + cut[i] * 0.08]),
    normalMap: normalTex(streak.map((v, i) => v * 0.35 * pore + line[i] * 0.4 - seam[i] * 3.5 - cut[i] * 1.1 - knot[i] * 0.5), S, S, 0.45),
  };
}
const woodLook = (id, mm, S, seed, opts, extra) => { const { baseColorMap, ormMap, normalMap } = woodGrain(S, seed, opts); return look(id, { baseColorMap, ormMap, normalMap, normalScale: FINE * 1.6 }, mm, extra); };

// Old paint rubbed through to the wood in patches. 512 px = 256 mm.
function paintedWood() {
  const S = 512, w = woodGrain(S, 661, { rings: 18, scars: 30 }), rub = fbm(S, 6, 6, 662), grit = noise(S, 200, 663);
  const bare = rub.map((v, i) => clamp01(smooth(0.42, 0.5, v + w.line[i] * 0.09 + grit[i] * 0.07) + w.cut[i] * 0.6));
  const { c } = ROOM_MATERIALS.paint_wood_grey, wood = [0.36, 0.22, 0.11];
  return look('paint_wood_grey', {
    baseColorMap: grey(S, (i) => [0, 1, 2].map((k) => srgb(clamp01((c[k] + (wood[k] * (1 - w.line[i] * 0.45) - c[k]) * bare[i]) * (1 + w.cloud[i] * 0.16 + grit[i] * 0.04))))),
    ormMap: half(S, (i) => [1, ROUGH + bare[i] * 0.15 + w.cloud[i] * 0.1]),
    normalMap: normalTex(w.streak.map((v, i) => v * 0.25 - bare[i] * 1.3 - w.cut[i]), S, S, 0.4), normalScale: FINE * 1.6,
  }, 256, { baseColor: [1, 1, 1, 1] });
}

// ---------- metals ----------
// Galvanised zinc: angular spangle crystals with white bloom and grease. 512 px = 256 mm.
function galvanised() {
  const S = 512, r = rng(671), pts = Array.from({ length: 420 }, () => [r() * S, r() * S, r(), r()]), C = 16, grid = Array.from({ length: C * C }, () => []);
  for (const p of pts) grid[(p[1] * C / S | 0) * C + (p[0] * C / S | 0)].push(p);
  const tone = new Float32Array(S * S), rot = new Float32Array(S * S), wob = noise(S, 90, 672), bloom = fbm(S, 5, 6, 673), grease = fbm(S, 4, 5, 674), hair = scratches(S, 90, 80, 675);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let best = 1e9, hit; const px = x + wob[y * S + x] * 5, py = y + wob[x * S + y] * 5, gx = Math.floor(px * C / S), gy = Math.floor(py * C / S);
    for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) for (const p of grid[((gy + j + C) % C) * C + ((gx + k + C) % C)]) {
      const dx = ((px - p[0] + S * 1.5) % S) - S / 2, dy = ((py - p[1] + S * 1.5) % S) - S / 2, d = dx * dx + dy * dy;
      if (d < best) { best = d; hit = [p[2], p[3], dx, dy]; }
    }
    const i = y * S + x, a = hit[1] * 3.14159, along = hit[2] * Math.cos(a) + hit[3] * Math.sin(a);
    tone[i] = hit[0] - 0.5; rot[i] = Math.sin(along * 0.9) * 0.5; // fern-like streaks inside each crystal
  }
  const white = (i) => smooth(0.2, 0.75, bloom[i]), dark = (i) => smooth(0.3, 0.65, grease[i]);
  return look('steel_galv', {
    baseColorMap: grey(S, (i) => { const t = 236 + tone[i] * 14 + rot[i] * 4 + white(i) * 4 - dark(i) * 9; return [t - dark(i), t, t + 2 - dark(i) * 3]; }),
    ormMap: half(S, (i) => [1, ROUGH + tone[i] * 0.2 + rot[i] * 0.05 + white(i) * 0.1 - dark(i) * 0.05 - hair[i] * 0.2, 1 - white(i) * 0.12]),
    normalMap: normalTex(tone.map((t, i) => t * 0.3 + rot[i] * 0.15 - hair[i] * 0.6 + white(i) * 0.4), S, S, 0.4), normalScale: FINE,
  }, 256);
}

// Brushed stainless: lines along U. 512 px = 64 mm.
function brushed() {
  const S = 512, n = noise(S, 256, 681), n2 = noise(S, S, 682), swirl = scratches(S, 70, 40, 683), spot = dots(S, 26, 2, 9, 684), cloud = fbm(S, 3, 4, 685);
  const line = new Float32Array(S * S).map((_, i) => { const x = i % S, y = (i / S) | 0; return n[((y * 16) % S) * S + (x >> 4)] * 0.6 + n2[((y * 3) % S) * S + (x >> 3)] * 0.5; });
  const ring = (i) => Math.max(0, 1 - Math.abs(spot[i] - 0.35) * 5); // dried water leaves a rim
  return look('steel_brushed', {
    baseColorMap: grey(S, (i) => { const t = 240 + line[i] * 11 + cloud[i] * 4 + ring(i) * 9; return [t + 1, t, t - 1]; }),
    ormMap: half(S, (i) => [1, ROUGH + line[i] * 0.2 + cloud[i] * 0.1 + swirl[i] * 0.2 + ring(i) * 0.25, 1]),
    normalMap: normalTex(line.map((v, i) => v - swirl[i] * 0.6), S, S, 0.35), normalScale: FINE,
  }, 64);
}

// Oiled dark steel: rub marks and light rust freckles. 512 px = 128 mm.
function darkSteel() {
  const S = 512, cloud = fbm(S, 4, 5, 691), rub = fbm(S, 9, 5, 692), freck = fbm(S, 20, 4, 693), hair = scratches(S, 220, 60, 694), fine = noise(S, S, 695);
  const rust = (i) => smooth(0.3, 0.6, freck[i] + cloud[i] * 0.5 - 0.1), bright = (i) => clamp01(smooth(0.3, 0.6, rub[i]) * 0.7 + hair[i] * 0.6);
  const { c } = ROOM_MATERIALS.steel_dark, ru = [0.17, 0.06, 0.022];
  return look('steel_dark', {
    baseColorMap: grey(S, (i) => [0, 1, 2].map((k) => srgb(clamp01((c[k] * (1 + cloud[i] * 0.25 + bright(i) * 1.4)) * (1 - rust(i)) + ru[k] * (1 + fine[i] * 0.35) * rust(i))))),
    ormMap: half(S, (i) => [1, ROUGH + cloud[i] * 0.15 - bright(i) * 0.3 + rust(i) * 0.45, 1 - rust(i) * 0.8]),
    normalMap: normalTex(fine.map((v, i) => v * 0.15 - hair[i] * 0.7 + rust(i) * (1 + v)), S, S, 0.4), normalScale: FINE * 1.4,
  }, 128, { baseColor: [1, 1, 1, 1] });
}

// Hammered enamel on shelving: shallow dimples, scratches to bare metal. 512 px = 128 mm.
function hammered() {
  const S = 512, d = dots(S, 2600, 5, 12, 701), d2 = noise(S, 90, 702), cloud = fbm(S, 3, 5, 703), hair = scratches(S, 70, 90, 704), rust = dots(S, 14, 1.5, 6, 705), dust = fbm(S, 7, 5, 706);
  const chip = (i) => smooth(0.45, 0.8, hair[i]);
  return look('shelf_steel', {
    baseColorMap: grey(S, (i) => { const g = smooth(0.2, 0.8, dust[i]) * 14, t = 232 + d[i] * 16 + cloud[i] * 8 + g + chip(i) * 70; return [t + rust[i] * 30, t - rust[i] * 25, t - rust[i] * 60]; }),
    ormMap: half(S, (i) => [1, ROUGH + cloud[i] * 0.1 - d[i] * 0.06 + smooth(0.2, 0.8, dust[i]) * 0.2 - chip(i) * 0.3 + rust[i] * 0.35, chip(i)]),
    normalMap: normalTex(d.map((v, i) => -v * 1.6 + d2[i] * 0.4 - hair[i] * 0.8), S, S, 0.5), normalScale: FINE * 1.6,
  }, 128);
}

// Garage and fire door: painted steel with dust, small dents, rust specks. 1024 px = 512 mm.
function doorSteel() {
  const S = 1024, peel = noise(S, 340, 711), cloud = fbm(S, 3, 5, 712), dust = fbm(S, 5, 6, 713), dent = dots(S, 16, 3, 14, 714), speck = dots(S, 190, 0.7, 3.4, 715), run = noise(S, 60, 716);
  const d = (i) => smooth(0.05, 0.8, dust[i] + run[((i / S | 0) >> 4) * S + (i % S)] * 0.25);
  return look('door_steel', {
    baseColorMap: grey(S, (i) => { const t = 240 + cloud[i] * 4 - d(i) * 17; return [t - speck[i] * 30, t - speck[i] * 90, t - 1 - d(i) * 6 - speck[i] * 140]; }),
    ormMap: half(S, (i) => [1, ROUGH + peel[i] * 0.04 + cloud[i] * 0.1 + d(i) * 0.3 + speck[i] * 0.3]),
    normalMap: normalTex(peel.map((v, i) => v * 0.3 - dent[i] * 5 + speck[i]), S, S, 0.35), normalScale: FINE * 1.6,
  }, 512);
}

// ---------- card, tape, bristles, glass, lamps ----------
function cardboard() {
  const S = 512, fibre = scratches(S, 2600, 22, 721), fine = noise(S, S, 722), cloud = fbm(S, 4, 5, 723), damp = fbm(S, 3, 6, 724), crease = scratches(S, 14, 190, 725), speck = dots(S, 500, 0.5, 1.5, 726);
  const flute = (i) => Math.sin((i % S) * Math.PI * 2 / 16); // 8 mm corrugation showing through
  const wet = (i) => smooth(0.1, 0.8, damp[i]);
  return look('cardboard', {
    baseColorMap: grey(S, (i) => { const t = 234 + fibre[i] * 16 + fine[i] * 6 + cloud[i] * 10 - speck[i] * 45 + flute(i) * 2 - wet(i) * 6 - crease[i] * 14; return [t, t - wet(i), t - cloud[i] * 4 - wet(i) * 3]; }),
    ormMap: half(S, (i) => [1, ROUGH + fine[i] * 0.04 + cloud[i] * 0.05 - wet(i) * 0.06]),
    normalMap: normalTex(fine.map((v, i) => v * 0.25 + fibre[i] * 0.4 + flute(i) * 0.35 - crease[i] * 2), S, S, 0.5), normalScale: 0.6,
  }, 256);
}
function tape() {
  const S = 256, big = fbm(S, 4, 4, 731), wr = fbm(S, 9, 4, 732), dust = dots(S, 160, 0.5, 1.4, 733);
  return look('packing_tape', {
    baseColorMap: grey(S, (i) => { const t = 236 + big[i] * 14 + dust[i] * 22; return [t + 3, t, t - 4]; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = ROUGH * clamp01(1 + big[i] * 0.3 + dust[i] * 2); c[2] = 0; }),
    normalMap: normalTex(wr.map((v, i) => smooth(0.12, 0, Math.abs(v)) * 1.3 + big[i] * 2), S, S, 0.4), normalScale: FINE * 2,
  }, 128, { clearcoat: 0.3, clearcoatRoughness: 0.2 });
}
function bristles() {
  const S = 256, n = noise(S, 200, 741), n2 = noise(S, 40, 742);
  const s = new Float32Array(S * S).map((_, i) => { const x = i % S, y = (i / S) | 0; return n[(y >> 5) * S + x] * 0.7 + n2[((y >> 2) * S + x) % (S * S)] * 0.4; }); // strands along V
  return look('bristle_straw', {
    baseColorMap: grey(S, (i) => { const t = 232 + s[i] * 30; return [t + 4, t, t - 10 - n2[i] * 8]; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1 - 0.5 * smooth(0, -0.6, s[i]); c[1] = ROUGH - s[i] * 0.08; c[2] = 0; }),
    normalMap: normalTex(s.map((v) => v * 2.4), S, S, 0.7), normalScale: 1,
  }, 64);
}
// Window glass: dusty patches and a few dried drops. Alpha carries how milky each point is. 512 px = 512 mm.
function windowGlass() {
  const S = 512, dust = fbm(S, 4, 6, 751), speck = dots(S, 420, 0.4, 1.2, 752), drop = dots(S, 30, 1.5, 6, 753), streak = noise(S, 26, 754);
  const haze = (i) => smooth(0.1, 0.8, dust[i] + streak[((i / S | 0) * S + ((i % S) >> 3))] * 0.2);
  const rim = (i) => Math.max(0, 1 - Math.abs(drop[i] - 0.3) * 4);
  const map = fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { c[0] = c[1] = c[2] = 225 + haze(i) * 10; });
  for (let i = 0; i < S * S; i++) map.data[i * 4 + 3] = 255 * clamp01(0.09 + haze(i) * 0.12 + speck[i] * 0.45 + rim(i) * 0.3);
  return {
    baseColor: [...ROOM_MATERIALS.glass_window.c, 1], baseColorMap: map, metallic: 0, roughness: 1, transparent: true, ior: 1.5, ...tile(512),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.04 + haze(i) * 0.22 + speck[i] * 0.4 + rim(i) * 0.1; c[2] = 0; }),
  };
}
function lampGlow() {
  const S = 128, n = fbm(S, 3, 4, 761), fine = noise(S, S, 762);
  const map = grey(S, (i) => { const t = 240 + n[i] * 9 + fine[i] * 2; return [t + 4, t, t - 6]; });
  return look('lamp_glow', { baseColorMap: map, emissive: ROOM_MATERIALS.lamp_glow.glow, emissiveMap: map, emissiveIntensity: 2.4 }, 64);
}

// ---------- labels: atlas 4 x 4, cell 0 bottom left (garage.parts.js LABELS) ----------
function boxLabels() {
  const S = 1024, K = S / 4, r = rng(771);
  const px = paint(S, S, S, S, (c) => {
    const cell = (n, w, h, draw) => { // draw in the label's own millimetres
      c.save(); c.translate((n % 4) * K, (3 - (n >> 2)) * K); c.beginPath(); c.rect(0, 0, K, K); c.clip(); c.scale(K / w, K / h); draw(w, h); c.restore();
    };
    const back = (w, h, colour) => { c.fillStyle = colour; c.fillRect(0, 0, w, h); };
    const text = (s, x, y, size, max, weight = 700, colour = '#1b1c22') => { c.fillStyle = colour; c.textAlign = 'center'; c.font = `${weight} ${size}px ${FONT}`; c.fillText(s, x, y, max); };
    const marker = (s, x, y, size, max) => { c.save(); c.translate(x, y); c.rotate((r() - 0.5) * 0.06); text(s, 0, 0, size, max, 800, '#14161f'); c.restore(); };
    ['XMAS LIGHTS', "JOE'S OLD STUFF", 'CABLES (MISC)', 'CAMPING', 'BOOKS / SCHOOL', 'KITCHEN - KEEP', 'TOOLS?', 'WINTER'].forEach((s, n) => cell(n, 150, 75, (w, h) => {
      back(w, h, n % 2 ? '#e9e5d8' : '#cdbb8a'); // paper, or masking tape
      if (!(n % 2)) { c.strokeStyle = 'rgba(120,95,50,.25)'; c.lineWidth = 0.7; for (let x = 3; x < w; x += 4 + r() * 5) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + r() * 3 - 1.5, h); c.stroke(); } }
      c.fillStyle = 'rgba(90,70,40,.18)'; for (const x of [0, w - 9]) c.fillRect(x, 0, 9, h); // tape over the ends
      marker(s, w / 2, h / 2 + 8, 23, w - 16);
    }));
    [['INTERIOR EGGSHELL', 'Cream', '#e7d9b2', '#7a3f2a'], ['CEILING FLAT', 'White', '#f0efe9', '#2c5670'], ['EXTERIOR', 'Porch Grey', '#8f9294', '#2f3b31']].forEach(([a, b, chip, band], k) => cell(8 + k, 470, 128, (w, h) => {
      back(w, h, '#e8e4d8'); c.fillStyle = band; c.fillRect(0, 0, w, 30); c.fillStyle = chip; c.fillRect(150, 88, 170, 26);
      text(a, w / 2, 23, 22, 180, 800, '#f4f1e8'); text(b, w / 2, 66, 34, 180); text('3.78 L   1 US GAL', w / 2, 124, 9, 170, 500);
      for (const x of [60, w - 60]) for (let i = 0; i < 6; i++) { c.fillStyle = '#6b675f'; c.fillRect(x - 40, 45 + i * 11, 55 + r() * 30, 3); }
      c.fillStyle = chip; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(150 + r() * 170, 30 + r() * 6, 5 + r() * 6, 3 + r() * 9, 0, 0, 7); c.fill(); } // drips
    }));
    cell(11, 220, 280, (w, h) => {
      back(w, h, '#e6e1cf'); text('BREAKERS', w / 2, 30, 22, 190);
      ['1  KITCHEN', '2  KITCHEN / FRIDGE', '3  BATH', '4  GARAGE', '5  BEDROOM', '6  LIVING RM', '7  HALL + PORCH', '8  WATER HEATER', '9  ?????', '10 spare'].forEach((s, i) => {
        c.strokeStyle = 'rgba(70,90,130,.45)'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(14, 62 + i * 21); c.lineTo(w - 14, 62 + i * 21); c.stroke();
        c.save(); c.textAlign = 'left'; c.font = `600 14px ${FONT}`; c.fillStyle = i === 8 ? '#8a2318' : '#1d2b52'; c.translate(20 + r() * 4, 58 + i * 21); c.rotate((r() - 0.5) * 0.04); c.fillText(s, 0, 0, w - 40); c.restore();
      });
    });
    cell(12, 280, 198, (w, h) => {
      back(w, h, '#f1efe6'); text('JUNE', w / 2, 26, 24, 200, 800, '#8c2b23');
      'SMTWTFS'.split('').forEach((s, i) => text(s, 20 + i * 40, 46, 12, 30, 700, '#555'));
      c.strokeStyle = '#8b8b86'; c.lineWidth = 0.6;
      for (let i = 0; i <= 7; i++) { c.beginPath(); c.moveTo(i * 40, 52); c.lineTo(i * 40, h - 4); c.stroke(); }
      for (let j = 0; j <= 5; j++) { c.beginPath(); c.moveTo(0, 52 + j * 28.4); c.lineTo(w, 52 + j * 28.4); c.stroke(); }
      for (let d = 1; d <= 30; d++) text(String(d), ((d - 1) % 7) * 40 + 9, 63 + Math.floor((d - 1) / 7) * 28.4, 10, 20, 500);
      for (const [d, s] of [[5, 'dentist'], [17, 'RENT?'], [26, 'call Sam']]) text(s, ((d - 1) % 7) * 40 + 20, 76 + Math.floor((d - 1) / 7) * 28.4, 9, 37, 700, '#1d3a8a');
    });
    cell(13, 200, 280, (w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#e8a12c'); g.addColorStop(1, '#c8521f'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      text('CRUNCHY', w / 2, 56, 36, 180, 900, '#fff6dc'); text('OAT LOOPS', w / 2, 96, 34, 180, 900, '#fff6dc');
      c.fillStyle = '#f4ead2'; c.beginPath(); c.ellipse(w / 2, 200, 80, 44, 0, 0, 7); c.fill();
      for (let i = 0; i < 70; i++) { c.strokeStyle = `hsl(${32 + r() * 10},70%,${40 + r() * 20}%)`; c.lineWidth = 4; c.beginPath(); c.arc(w / 2 + (r() - 0.5) * 120, 196 + (r() - 0.5) * 48, 6, 0, 7); c.stroke(); }
    });
    cell(14, 150, 150, (w, h) => ['FLOUR', 'SUGAR', 'COFFEE'].forEach((s, i) => { // bottom third first
      const y = h - (i + 1) * h / 3; c.fillStyle = '#ece6d3'; c.fillRect(0, y, w, h / 3); c.strokeStyle = '#5b4a32'; c.lineWidth = 1.5; c.strokeRect(34, y + 8, 82, h / 3 - 16); text(s, w / 2, y + 31, 18, 74, 800, '#4a3820');
    }));
    cell(15, 100, 100, (w, h) => {
      back(w, h, '#eef0ee'); c.fillStyle = '#2b6f8f'; c.fillRect(0, 0, w, 24); text('ALOE CARE', w / 2, 17, 13, 90, 800, '#fff'); text('gentle daily', w / 2, 44, 11, 90, 600); text('SHAMPOO', w / 2, 62, 17, 90, 800); text('12 fl oz', w / 2, 90, 9, 80, 500);
    });
  });
  const grain = noise(512, 512, 772), dirt = fbm(512, 4, 5, 773); // handling grime over everything
  for (let y = 0, p = 0; y < S; y++) for (let x = 0; x < S; x++, p += 4) {
    const j = (y & 511) * 512 + (x & 511), k = 1 + grain[j] * 0.03 - smooth(0.1, 0.8, dirt[j]) * 0.13;
    px[p] *= k; px[p + 1] *= k * 0.995; px[p + 2] *= k * 0.985;
  }
  return { baseColor: [1, 1, 1, 1], baseColorMap: tex(S, S, px, 'srgb', 'clamp'), metallic: 0, roughness: 0.8, ...labelSurface() };
}
const labelSurface = once(() => ({ ormMap: orm(256, 256, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.95 + noise256()[i] * 0.05; c[2] = 0; }), normalMap: normalTex(noise256(), 256, 256, 0.35), normalScale: FINE }));
const noise256 = once(() => noise(256, 200, 774));

// ---------- one entry per id ----------
const floorConcrete = once(() => concrete(631, 1024, false)), roughConcrete = once(() => concrete(635, 512, true));
const paper = () => { const p = pulp(); return look('paper_white', { baseColorMap: p.baseColorMap, ormMap: p.ormMap, normalMap: p.normalMap, normalScale: 0.35 }, 32, { doubleSided: true }); };
const plasticOf = (id, make, grain) => () => make(ROOM_MATERIALS[id].c, ROOM_MATERIALS[id].r, grain);

export const ROOM = {
  // garage
  concrete_floor: () => look('concrete_floor', floorConcrete(), 512),
  concrete_rough: () => look('concrete_rough', roughConcrete(), 256),
  floor_stains: stains,
  drywall_garage: drywall,
  trim_paint: () => look('trim_paint', brushMaps(), 256),
  stud_wood: () => woodLook('stud_wood', 256, 512, 651, { rings: 26, knots: 3, scars: 60, dirt: 0.8 }),
  sheathing_board: () => woodLook('sheathing_board', 736, 1024, 652, { boards: 4, rings: 52, knots: 7, gap: 1.5, scars: 70, dirt: 1 }),
  pine_worn: () => woodLook('pine_worn', 512, 1024, 653, { boards: 5, rings: 44, knots: 4, scars: 170, dirt: 1 }, { clearcoat: 0.15, clearcoatRoughness: 0.35 }),
  wood_handle: () => woodLook('wood_handle', 256, 512, 654, { rings: 24, scars: 30, dirt: 0.7 }),
  paint_wood_grey: paintedWood,
  steel_galv: galvanised,
  steel_brushed: brushed,
  steel_dark: darkSteel,
  shelf_steel: hammered,
  door_steel: doorSteel,
  brass_worn: () => ({ ...platedMetal(ROOM_MATERIALS.brass_worn.c, [0.2, 0.13, 0.055], 781), roughness: 0.4, ...tile(64) }),
  plastic_red: plasticOf('plastic_red', deepplastic, 1),
  plastic_blue: plasticOf('plastic_blue', deepplastic, 1),
  plastic_green: plasticOf('plastic_green', deepplastic, 1.3),
  plastic_orange: plasticOf('plastic_orange', paleplastic, 1),
  cardboard,
  packing_tape: tape,
  bristle_straw: bristles,
  paper_white: paper,
  box_labels: boxLabels,
  glass_window: windowGlass,
  lamp_glow: lampGlow,
};

export { wallMaps, woodGrain, woodLook, look, grey, half, dots, tile, MAP, ROUGH };
