// The shared material library. Format and ids: src/CONTRACT.md. Reference values: STYLE_GUIDE.md "Materials".
// Tiling materials expect real-size UVs: 1 UV unit = 128 mm (a 1024 px map would give 8 texels per mm).
import { rng, noise, fbm, scratches, fill, orm, normalTex, paint, tex, smooth, clamp01 } from './tex.js';

// Invented names. Move into the central names file when it exists (Stage 2).
const NAMES = {
  brand: 'Mango', madeIn: 'Designed by Mango in Owlsburg', model: 'Pulse 15   Model MP15-A   Rated 5 V 3 A',
  mat: 'ZAPNADA', matLine: 'STATIC-SAFE BENCH MAT   1000 x 1000 mm',
};
const BACK_MM = [69.9, 145.4]; // back panel size, keeps the logo undistorted
const FONT = 'system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
// Very shallow relief would round away to nothing in 8 bits, so it is stored 4 times too steep and scaled back here.
const FINE = 0.25;

// ---------- shared surface layers ----------

// Faint finger marks and wipe streaks on clean glass, 0..1. 512 x 1024 covers a whole phone face (7 texels/mm).
function smudgeField() {
  const W = 512, H = 1024, out = new Float32Array(W * H), r = rng(11);
  const wipe = noise(512, 5, 12), blot = fbm(512, 3, 3, 13);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const a = wipe[((x * 4 + y * 2) & 511) + ((y >> 1) << 9)]; // long diagonal streaks that still tile without a seam
    out[y * W + x] = clamp01(0.06 + 0.17 * a * smooth(-0.3, 0.6, blot[(y >> 1) * 512 + x]));
  }
  const warp = noise(512, 14, 14), patch = noise(512, 40, 15);
  for (const [u, v, turn, power] of [[0.70, 0.16, 0.5, 0.34], [0.34, 0.24, -0.4, 0.22], [0.79, 0.52, 1.1, 0.28], [0.20, 0.70, -0.7, 0.2], [0.58, 0.83, 0.2, 0.24]]) {
    const cx = u * W, cy = v * H, rx = 46 + 10 * r(), ry = 64 + 12 * r(), c = Math.cos(turn), s = Math.sin(turn);
    for (let y = Math.max(0, cy - 90 | 0); y < Math.min(H, cy + 90); y++) for (let x = Math.max(0, cx - 90 | 0); x < Math.min(W, cx + 90); x++) {
      const px = (x - cx) * c + (y - cy) * s, py = (y - cy) * c - (x - cx) * s, d = Math.hypot(px / rx, py / ry);
      if (d > 1.1) continue;
      const n = (y & 511) * 512 + x;
      const ridge = 0.5 + 0.5 * Math.sin((Math.hypot(px, (py + 14) * 0.72) + warp[n] * 7) * 1.65); // about 0.5 mm ridge spacing
      out[y * W + x] += power * (1 - smooth(0.6, 1.08, d)) * (0.45 + 0.55 * smooth(-0.6, 0.5, patch[n])) * (0.35 + 0.65 * ridge);
    }
  }
  return out;
}

// Brand mark: a leaning mango with one long side leaf and an open highlight curve. Centre 0,0, about 15 mm tall.
function drawLogo(c, ink) {
  c.save(); c.rotate(0.42); c.fillStyle = ink;
  c.beginPath(); c.moveTo(1, -6);
  c.bezierCurveTo(5.2, -6.6, 7.3, -2.6, 6.4, 1.6); c.bezierCurveTo(5.5, 5.8, 1.4, 8, -2.4, 7.2);
  c.bezierCurveTo(-4.6, 6.9, -5.8, 6.7, -7.4, 7.1); c.bezierCurveTo(-7.5, 4.8, -6.8, 2.6, -5.4, 0.4); c.bezierCurveTo(-3.9, -2.2, -3.2, -5.4, 1, -6);
  c.fill();
  c.lineCap = 'round'; c.strokeStyle = ink; c.lineWidth = 1; c.beginPath(); c.moveTo(1.2, -5.6); c.quadraticCurveTo(1.3, -7.4, 2.7, -8.6); c.stroke(); // stem joins fruit and leaf
  c.strokeStyle = '#000'; c.lineWidth = 0.85; // open curve cut out of the fruit
  c.beginPath(); c.moveTo(-3.9, 3.9); c.bezierCurveTo(-3.7, 0.9, -1.2, -0.3, -0.7, -3); c.stroke();
  c.beginPath(); c.moveTo(1.5, -6.9); c.bezierCurveTo(-0.5, -10.8, -5, -11.4, -8.4, -8.9); c.bezierCurveTo(-5.4, -6.4, -1.6, -5.7, 1.5, -6.9); c.fill();
  c.lineWidth = 0.4; c.beginPath(); c.moveTo(0.2, -7.5); c.quadraticCurveTo(-3, -9.2, -6.2, -8.9); c.stroke();
  c.restore();
}

// ---------- phone back ----------
function backGlass(smudge) {
  const W = 1024, H = 2048, [mw, mh] = BACK_MM;
  const ink = paint(W, H, mw, mh, (c) => { // red = logo, green = fine print
    c.save(); c.translate(mw / 2, mh / 2); drawLogo(c, '#f00'); c.restore();
    c.fillStyle = '#0f0'; c.textAlign = 'center';
    c.font = `500 1.75px ${FONT}`; c.fillText(NAMES.madeIn, mw / 2, mh - 15.4, 50);
    c.font = `400 1.45px ${FONT}`; c.fillText(NAMES.model, mw / 2, mh - 12.7, 50);
  });
  const grain = noise(512, 512, 21), soft = noise(512, 170, 22), cloud = fbm(512, 2, 3, 23);
  const at = (x, y) => (y & 511) * 512 + (x & 511);
  const height = new Float32Array(W * H);
  const base = new Uint8Array(W * H * 4), rough = new Uint8Array(W * H * 4);
  for (let y = 0, i = 0; y < H; y++) {
    const lift = (y / H - 0.5) * 9; // the tint gets slightly lighter towards the camera end
    for (let x = 0; x < W; x++, i++) {
      const p = i * 4, logo = ink[p] / 255, print = ink[p + 1] / 255, n = at(x, y);
      const g = grain[n] * 0.4 + soft[n] * 0.6;
      const s = smudge[(y >> 1) * 512 + (x >> 1)];
      height[i] = g * (1 - logo) - logo * 0.5;
      const t = lift + cloud[(y >> 2) * 512 + (x >> 1)] * 2.2 + g * 1.4 * (1 - logo) + logo * 13 + print * 42;
      base[p] = 86 + t; base[p + 1] = 104 + t; base[p + 2] = 127 + t; base[p + 3] = 255;
      rough[p] = 255;
      rough[p + 1] = 255 * ((0.5 + g * 0.035 - s * 0.12) * (1 - logo) + (0.09 + s * 0.1) * logo - print * 0.14);
      rough[p + 2] = 0; rough[p + 3] = 255;
    }
  }
  return {
    baseColor: [1, 1, 1, 1], baseColorMap: tex(W, H, base, 'srgb', 'clamp'), metallic: 0, roughness: 1,
    ormMap: tex(W, H, rough, 'linear', 'clamp'), normalMap: normalTex(height, W, H, 0.36, 'clamp'), normalScale: FINE, ior: 1.5,
  };
}

// ---------- lock screen ----------
function lockScreen() {
  const W = 1024, H = 2048, w = 390, h = 829; // 67 x 142.5 mm
  const px = paint(W, H, w, h, (c) => {
    let g = c.createLinearGradient(0, 0, 0, h);
    for (const [s, k] of [[0, '#0b1030'], [0.34, '#2a2258'], [0.56, '#7a3560'], [0.72, '#d9694a'], [1, '#f2a65a']]) g.addColorStop(s, k);
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const glow = (x, y, r, k) => { const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, k); q.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = q; c.fillRect(0, 0, w, h); };
    c.globalCompositeOperation = 'screen';
    glow(290, 520, 300, 'rgba(255,170,90,.75)'); glow(60, 250, 320, 'rgba(60,90,200,.45)');
    c.globalCompositeOperation = 'source-over';
    // folded ribbons, back to front
    const fold = (y0, y1, y2, y3, top, bottom, rim) => {
      const edge = () => { c.moveTo(0, y0); c.bezierCurveTo(w * 0.35, y1, w * 0.6, y2, w, y3); };
      c.beginPath(); edge(); c.lineTo(w, h); c.lineTo(0, h); c.closePath();
      const q = c.createLinearGradient(0, Math.min(y0, y3) - 20, w * 0.35, h); q.addColorStop(0, top); q.addColorStop(1, bottom);
      c.fillStyle = q; c.fill(); c.beginPath(); edge(); c.strokeStyle = rim; c.lineWidth = 1.2; c.stroke();
    };
    fold(470, 380, 640, 500, 'rgba(236,122,84,.85)', '#5a2354', 'rgba(255,214,170,.55)');
    fold(600, 640, 470, 610, 'rgba(188,70,92,.92)', '#2c1746', 'rgba(255,180,150,.45)');
    fold(660, 590, 760, 680, 'rgba(98,44,104,.95)', '#130d2c', 'rgba(230,150,190,.35)');
    fold(790, 700, 800, 745, 'rgba(38,24,72,.97)', '#070616', 'rgba(150,130,220,.35)');

    c.fillStyle = '#fff'; c.strokeStyle = '#fff'; c.textAlign = 'center';
    c.font = `500 21px ${FONT}`; c.fillText('Tuesday 14 October', w / 2, 122, 300);
    c.font = `600 98px ${FONT}`; c.fillText('10:24', w / 2, 214, 330);
    // status bar
    c.textAlign = 'left'; c.font = `600 14px ${FONT}`; c.fillText(NAMES.brand, 34, 34, 90);
    for (let i = 0; i < 4; i++) { c.globalAlpha = i < 3 ? 1 : 0.4; c.beginPath(); c.roundRect(296 + i * 5, 31 - i * 2.6, 3.4, 3.4 + i * 2.6, 1); c.fill(); }
    c.globalAlpha = 0.5; c.lineWidth = 1.1; c.beginPath(); c.roundRect(323, 22.5, 25, 12, 3.6); c.stroke();
    c.beginPath(); c.roundRect(349.6, 26.4, 1.7, 4.2, 0.8); c.fill();
    c.globalAlpha = 1; c.beginPath(); c.roundRect(325, 24.5, 16, 8, 2); c.fill();
    // flashlight and camera shortcuts
    for (const x of [66, w - 66]) { c.fillStyle = 'rgba(20,16,40,.55)'; c.beginPath(); c.arc(x, 762, 25, 0, 7); c.fill(); }
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(60.5, 750, 11, 3.2, 1); c.fill();
    c.beginPath(); c.moveTo(60.5, 754.6); c.lineTo(71.5, 754.6); c.lineTo(69, 760); c.lineTo(69, 773); c.quadraticCurveTo(69, 774.5, 67.5, 774.5); c.lineTo(64.5, 774.5); c.quadraticCurveTo(63, 774.5, 63, 773); c.lineTo(63, 760); c.closePath(); c.fill();
    c.fillStyle = '#2a1c40'; c.beginPath(); c.roundRect(65, 761.5, 2, 4.4, 1); c.fill();
    const k = w - 66; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(k - 11.5, 754.5, 23, 16, 3.6); c.fill(); c.beginPath(); c.roundRect(k - 5, 751, 10, 6, 2); c.fill();
    c.strokeStyle = '#2a1c40'; c.lineWidth = 1.6; c.beginPath(); c.arc(k, 762.5, 4.6, 0, 7); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.roundRect(w / 2 - 66, h - 13, 132, 4.6, 2.3); c.fill();
  });
  const d = noise(512, 512, 31); // one step of dither hides colour banding in the soft gradients
  for (let y = 0, p = 0; y < H; y++) for (let x = 0; x < W; x++, p += 4) {
    const n = d[(y & 511) * 512 + (x & 511)];
    for (let k = 0; k < 3; k++) { const v = px[p + k] + n; px[p + k] = v < 0 ? 0 : v > 255 ? 255 : v + 0.5; }
  }
  return tex(W, H, px, 'srgb', 'clamp');
}

// ---------- repair mat: one unrepeated 2048 map = 2 texels/mm over the whole metre ----------
function benchMat() {
  const S = 2048, r = rng(41);
  const ink = paint(S, S, 1000, 1000, (c) => { // units are mm. red = print, green = dust, blue = scuffs
    c.globalCompositeOperation = 'lighter';
    c.strokeStyle = 'rgb(105,0,0)'; c.lineWidth = 0.7; c.beginPath();
    for (let i = 50; i < 1000; i += 50) { c.moveTo(i, 25); c.lineTo(i, 975); c.moveTo(25, i); c.lineTo(975, i); }
    c.stroke();
    c.strokeStyle = 'rgb(200,0,0)'; c.lineWidth = 1.1; c.strokeRect(25, 25, 950, 950);
    c.lineWidth = 0.7; c.beginPath();
    for (let i = 30; i < 975; i += 5) { const l = i % 50 ? (i % 10 ? 3 : 5) : 8; c.moveTo(i, 975); c.lineTo(i, 975 - l); c.moveTo(25, i); c.lineTo(25 + l, i); }
    c.stroke();
    c.fillStyle = 'rgb(200,0,0)'; c.font = `500 6px ${FONT}`;
    for (let i = 50; i < 975; i += 50) { c.fillText(i / 10, i + 1.5, 963, 12); if (i > 50) c.fillText(i / 10, 35, 998 - i, 12); }
    c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.fillRect(756, 906, 216, 51.5); c.globalCompositeOperation = 'lighter'; // clear the grid behind the brand print
    c.fillStyle = 'rgb(235,0,0)'; c.textAlign = 'right'; c.font = `800 26px ${FONT}`; c.fillText(NAMES.mat, 962, 944, 160);
    c.font = `500 7.5px ${FONT}`; c.fillText(NAMES.matLine, 962, 956, 160);
    c.strokeStyle = 'rgb(235,0,0)'; c.lineWidth = 2.6; c.lineJoin = 'round'; // a bolt that stops at a line: our own mark
    c.beginPath(); c.moveTo(785, 916); c.lineTo(775, 931); c.lineTo(785, 931); c.lineTo(777, 945); c.moveTo(766, 950); c.lineTo(794, 950); c.stroke();
    for (let i = 0; i < 5200; i++) { const g = 40 + 150 * r() * r(); c.fillStyle = `rgb(0,${g | 0},0)`; const q = 0.2 + 0.45 * r() * r(); c.beginPath(); c.arc(r() * 1000, r() * 1000, q, 0, 7); c.fill(); }
    for (let i = 0; i < 90; i++) { // lint fibres
      const x = r() * 1000, y = r() * 1000, a = r() * 6.3, l = 2 + 6 * r(), b = a + (r() - 0.5) * 3;
      c.strokeStyle = `rgb(0,${60 + 70 * r() | 0},0)`; c.lineWidth = 0.22; c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a) * l + Math.cos(b) * l, y + Math.sin(a) * l + Math.sin(b) * l); c.stroke();
    }
    for (let i = 0; i < 34; i++) { // tool drags: short groups of near-parallel lines
      const x = 120 + r() * 760, y = 120 + r() * 760, a = r() * 6.3, l = 10 + 45 * r(), n = 1 + (r() * 4 | 0);
      for (let k = 0; k < n; k++) {
        const o = k * (0.6 + r()), sx = x - Math.sin(a) * o, sy = y + Math.cos(a) * o;
        c.strokeStyle = `rgb(0,0,${50 + 130 * r() | 0})`; c.lineWidth = 0.35 + 0.5 * r(); c.beginPath(); c.moveTo(sx, sy);
        c.quadraticCurveTo(sx + Math.cos(a + 0.12) * l * 0.5, sy + Math.sin(a + 0.12) * l * 0.5, sx + Math.cos(a) * l, sy + Math.sin(a) * l); c.stroke();
      }
    }
  });
  const grit = noise(512, 512, 42), pebble = noise(1024, 700, 43), cloud = fbm(512, 3, 4, 44), film = fbm(512, 11, 4, 45);
  const height = new Float32Array(S * S), base = new Uint8Array(S * S * 4), rough = new Uint8Array(1024 * 1024 * 4);
  for (let y = 0, i = 0; y < S; y++) for (let x = 0; x < S; x++, i++) {
    const p = i * 4, print = ink[p] / 255, dust = ink[p + 1] / 255, scuff = ink[p + 2] / 255;
    const n = grit[(y & 511) * 512 + (x & 511)], b = pebble[(y & 1023) * 1024 + ((x + (y >> 10) * 377) & 1023)]; // shifted so the pebbles never line up
    const q = (y >> 2) * 512 + (x >> 2), f = smooth(0, 0.9, film[q]); // f = thin dust film in patches
    height[i] = b * 0.75 + n * 0.3 - scuff * 0.8 + dust * 0.7;
    const t = cloud[q] * 5 + b * 2 + n * 2.5 + f * 7 + print * 46 + dust * 70 + scuff * 20;
    base[p] = 85 + t; base[p + 1] = 105 + t; base[p + 2] = 94 + t * 0.96; base[p + 3] = 255;
    if (!((x | y) & 1)) {
      const o = ((y >> 1) * 1024 + (x >> 1)) * 4;
      rough[o] = 255 * clamp01(0.95 + b * 0.05); rough[o + 1] = 255 * clamp01(0.8 + n * 0.03 + f * 0.09 - scuff * 0.3 - print * 0.1 + dust * 0.1);
      rough[o + 3] = 255;
    }
  }
  return {
    baseColor: [1, 1, 1, 1], baseColorMap: tex(S, S, base, 'srgb', 'repeat'), metallic: 0, roughness: 1,
    ormMap: tex(1024, 1024, rough, 'linear', 'repeat'), normalMap: normalTex(height, S, S, 0.28), normalScale: 1, uvScale: [1, 1],
  };
}

// ---------- small parts ----------

// Bead-blasted, anodised aluminium. 512 px = 32 mm: beads are finer than the usual 8 texels per mm can show.
function aluminium() {
  const S = 512, fine = noise(S, S, 51), bead = noise(S, 400, 52), cloud = fbm(S, 3, 4, 53), touch = fbm(S, 7, 3, 54);
  const height = fine.map((f, i) => f * 0.5 + bead[i] * 0.5);
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 244 + cloud[i] * 7 + height[i] * 7; c[0] = t; c[1] = t; c[2] = t + cloud[i] * 2; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.86 + height[i] * 0.05 + cloud[i] * 0.03 + smooth(0.1, 0.8, touch[i]) * 0.11; c[2] = 1; }),
    normalMap: normalTex(height, S, S, 0.2),
  };
}

// Polished steel with hairline handling marks. 256 px = 32 mm.
function steel() {
  const S = 256, hair = scratches(S, 150, 70, 61), cloud = fbm(S, 4, 4, 62), micro = noise(S, S, 63);
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 247 + cloud[i] * 5; c[0] = t + 1; c[1] = t; c[2] = t - 2; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.62 + cloud[i] * 0.1 + hair[i] * 0.16 + micro[i] * 0.04; c[2] = 1; }),
    normalMap: normalTex(hair.map((d, i) => micro[i] * 0.08 - d * 0.5), S, S, 0.48),
  };
}

// Fine-moulded matte plastic. 256 px = 32 mm.
function plastic() {
  const S = 256, grain = noise(S, 200, 71), fine = noise(S, S, 72), cloud = fbm(S, 4, 3, 73);
  const height = grain.map((g, i) => g * 0.7 + fine[i] * 0.3);
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 242 + cloud[i] * 6 + height[i] * 6; c[0] = t; c[1] = t; c[2] = t; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.88 + height[i] * 0.07 + cloud[i] * 0.05; c[2] = 0; }),
    normalMap: normalTex(height, S, S, 0.3),
  };
}

// Lathe-turned steel ring. u runs around, v across the profile, so grooves run around the ring.
function turnedRing() {
  const S = 256, line = noise(S, 90, 81), chatter = noise(S, 24, 82), micro = noise(S, S, 83);
  const groove = (i, y) => line[y * S] * 0.8 + Math.sin(y * Math.PI / 4) * 0.35 + chatter[i] * 0.08 + micro[i] * 0.05; // column 0 only = same all the way round
  const height = Float32Array.from({ length: S * S }, (_, i) => groove(i, (i / S) | 0));
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = 246 + height[i] * 4 + chatter[i] * 3; c[0] = t; c[1] = t; c[2] = t; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.66 + height[i] * 0.12 + chatter[i] * 0.06; c[2] = 1; }),
    normalMap: normalTex(height, S, S, 0.22),
  };
}

// Coated lens seen from the front: iris, stacked elements, dark barrel. The coating's coloured reflection is stored
// as a tinted mirror colour (metal near 1), because real lens coatings reflect a few percent of blue-violet and scatter nothing.
function lens() {
  const S = 256, micro = noise(S, S, 91);
  const polar = (x, y) => [Math.hypot(x - 127.5, y - 127.5) / 128, Math.atan2(y - 127.5, x - 127.5)];
  return {
    baseColorMap: fill(S, S, 'srgb', 'clamp', (i, x, y, c) => {
      const [r, a] = polar(x, y), sheen = 0.5 + 0.5 * Math.sin(a * 2 + r * 5), n = micro[i] * 2;
      let k;
      if (r < 0.17) k = [18, 14, 32]; // pupil
      else if (r < 0.40) { const t = (r - 0.17) / 0.23; k = [66 - 24 * t + 18 * sheen, 42 + 15 * t, 112 - 14 * t]; } // front element, violet to blue
      else if (r < 0.66) { const t = (r - 0.40) / 0.26; k = [34 + 22 * (1 - sheen), 46 + 18 * sheen, 96 - 36 * t]; }
      else { const b = 0.5 + 0.5 * Math.cos((r - 0.66) * 150); k = [14 + 15 * b, 14 + 15 * b, 17 + 17 * b]; } // ribbed barrel
      const rim = (at, w) => Math.max(0, 1 - Math.abs(r - at) / w);
      const e = 62 * rim(0.40, 0.012) + 80 * rim(0.66, 0.014) + 34 * rim(0.17, 0.012); // lit edges of each element
      c[0] = k[0] + e + n; c[1] = k[1] + e + n; c[2] = k[2] + e * 1.1 + n;
    }),
    ormMap: orm(S, S, 'clamp', (i, x, y, c) => { const [r] = polar(x, y); c[0] = 1; c[1] = r < 0.66 ? 0.5 + micro[i] * 0.05 : 0.95; c[2] = r < 0.66 ? 0.92 : 0; }), // a trace of scatter keeps the elements readable in dark reflections
  };
}

// Flash diffuser: fresnel rings moulded into milky plastic over a yellow phosphor.
function flash() {
  const S = 256, height = new Float32Array(S * S), cloud = noise(S, 12, 95);
  const rad = (x, y) => Math.hypot(x - 127.5, y - 127.5) / 128;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const r = rad(x, y), t = (r * 9) % 1, a = Math.atan2(y - 127.5, x - 127.5);
    const facet = 0.5 + 0.5 * Math.cos(a * 24); // small facets break each ring up
    height[y * S + x] = r < 0.96 ? (r < 1 / 9 ? 1 - t * t : (1 - t) * smooth(0, 0.18, t)) * (8 + 2.5 * facet * r) : 0;
  }
  return {
    baseColorMap: fill(S, S, 'srgb', 'clamp', (i, x, y, c) => {
      const r = rad(x, y), p = 1 - smooth(0.15, 0.62, r), v = cloud[i] * 3 - (height[i] < 1.5 ? 14 : 0);
      c[0] = 236 + p * 6 + v; c[1] = 233 - p * 12 + v; c[2] = 222 - p * 88 + v;
    }),
    ormMap: orm(S, S, 'clamp', (i, x, y, c) => { c[0] = height[i] < 1.5 ? 0.75 : 1; c[1] = 0.26 + cloud[i] * 0.05; c[2] = 0; }),
    normalMap: normalTex(height, S, S, 0.8, 'clamp'),
  };
}

// Plain-weave wire mesh, 8 x 8 wires per tile (real holes come out dark through AO and colour).
function mesh() {
  const S = 128, P = 16, height = new Float32Array(S * S), hole = new Float32Array(S * S), wire = noise(S, 32, 97);
  const strand = (across, along, odd) => { // height of one wire going over and under its neighbours
    const d = (across - 7.5) / 5.2; return Math.abs(d) >= 1 ? -9 : 3.4 * Math.sqrt(1 - d * d) + 2 * Math.cos((along / P + odd) * Math.PI);
  };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, a = strand(x % P, y - 7.5, (x / P) & 1), b = strand(y % P, x - 7.5, ((y / P) & 1) + 1), h = Math.max(a, b);
    hole[i] = h < -8 ? 1 : 0; height[i] = hole[i] ? -3.5 : h;
  }
  return {
    baseColorMap: fill(S, S, 'srgb', 'repeat', (i, x, y, c) => { const t = hole[i] ? 26 : 205 + height[i] * 8 + wire[i] * 8; c[0] = t; c[1] = t; c[2] = t; }),
    ormMap: orm(S, S, 'repeat', (i, x, y, c) => { c[0] = hole[i] ? 0.08 : 0.55 + clamp01((height[i] + 2) / 7) * 0.45; c[1] = hole[i] ? 1 : 0.78 + wire[i] * 0.08; c[2] = hole[i] ? 0 : 1; }),
    normalMap: normalTex(height, S, S, 0.55),
  };
}

export function buildMaterials() {
  const smudge = smudgeField();
  // Clean glass is 0.2 in this map and a strong finger mark about 0.6, so a roughness factor of 0.25 gives 0.05 to 0.15.
  const glassOrm = orm(512, 1024, 'repeat', (i, x, y, c) => { c[0] = 1; c[1] = 0.17 + smudge[i] * 0.95; c[2] = 0; });
  const alu = aluminium(), st = steel(), pl = plastic();
  const tile32 = { uvScale: [4, 4] }; // repeat every 32 mm
  const face = { uvScale: [128 / 71.5, 128 / 147] }; // one finger-mark map per phone face
  const glass = { metallic: 0, ormMap: glassOrm, ior: 1.5 };

  return {
    alu_frame: { baseColor: [0.235, 0.24, 0.255, 1], metallic: 1, roughness: 0.42, ...alu, ...tile32, normalScale: FINE * 0.5 },
    sim_tray: { baseColor: [0.25, 0.255, 0.27, 1], metallic: 1, roughness: 0.36, ...alu, ...tile32, normalScale: FINE * 0.35 },
    antenna_band: { baseColor: [0.115, 0.118, 0.127, 1], metallic: 0, roughness: 0.6, ...pl, ...tile32, normalScale: FINE * 0.8 },

    glass_back: backGlass(smudge),
    camera_plateau_glass: { ...glass, baseColor: [0.078, 0.112, 0.17, 1], roughness: 0.3, ...face },
    cover_glass: { ...glass, baseColor: [0.02, 0.022, 0.025, 1], roughness: 0.25, transparent: true, opacity: 0.06, ...face },
    display_panel: { ...glass, baseColor: [0.004, 0.004, 0.005, 1], roughness: 0.25, emissive: [1, 1, 1], emissiveMap: lockScreen(), emissiveIntensity: 1.3 },
    display_border: { ...glass, baseColor: [0.004, 0.004, 0.0045, 1], roughness: 0.25, ...face },
    sensor_window: { ...glass, baseColor: [0.014, 0.006, 0.01, 1], roughness: 0.3, uvScale: [0.06, 0.03] },

    lens_ring: { baseColor: [0.56, 0.565, 0.58, 1], metallic: 1, roughness: 0.3, ...turnedRing(), uvScale: [8, 16], normalScale: 1 },
    lens_glass: { baseColor: [1, 1, 1, 1], metallic: 1, roughness: 0.1, ...lens(), clearcoat: 0.35, clearcoatRoughness: 0.03 },
    flash_lens: { baseColor: [0.9, 0.9, 0.9, 1], metallic: 0, roughness: 1, ...flash(), normalScale: 1, ior: 1.5 },

    steel_polished: { baseColor: [0.56, 0.555, 0.545, 1], metallic: 1, roughness: 0.24, ...st, ...tile32, normalScale: FINE * 0.8 },
    screw_steel: { baseColor: [0.5, 0.495, 0.485, 1], metallic: 1, roughness: 0.42, ...st, uvScale: [0.2, 0.2], normalScale: FINE },
    port_metal: { baseColor: [0.42, 0.415, 0.405, 1], metallic: 1, roughness: 0.55, ...st, ...tile32, normalScale: FINE },
    port_insert: { baseColor: [0.012, 0.012, 0.013, 1], metallic: 0, roughness: 0.62, ...pl, ...tile32, normalScale: FINE },
    speaker_mesh: { baseColor: [0.11, 0.11, 0.115, 1], metallic: 1, roughness: 0.6, ...mesh(), uvScale: [64, 64], normalScale: 1 },

    antistatic_mat: benchMat(),
  };
}
