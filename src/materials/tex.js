// Procedural texture tools shared by the whole material library. Seeded, so noise is the same on every run.
// Every field and texture here follows the contract: row 0 is v = 0 (the BOTTOM of the picture).

export const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export function rng(seed) { // mulberry32
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Tileable smooth noise, about -1..1, `cells` random points per side. B-spline filtered, so no visible grid.
export function noise(size, cells, seed) {
  const r = rng(seed), out = new Float32Array(size * size);
  if (cells >= size) { for (let i = 0; i < out.length; i++) out[i] = r() * 2 - 1; return out; }
  const pts = new Float32Array(cells * cells);
  for (let i = 0; i < pts.length; i++) pts[i] = (r() * 2 - 1) * 2; // x2: the spline filter flattens peaks
  const idx = new Int32Array(size * 4), w = new Float32Array(size * 4);
  for (let x = 0; x < size; x++) {
    const p = (x / size) * cells, i = Math.floor(p), f = p - i, g = 1 - f;
    const k = [g * g * g, 3 * f * f * f - 6 * f * f + 4, 3 * g * g * g - 6 * g * g + 4, f * f * f];
    for (let j = 0; j < 4; j++) { idx[x * 4 + j] = (i + j - 1 + cells) % cells; w[x * 4 + j] = k[j] / 6; }
  }
  const rows = new Float32Array(cells * size);
  for (let y = 0; y < cells; y++) for (let x = 0; x < size; x++) {
    const a = x * 4, o = y * cells;
    rows[y * size + x] = pts[o + idx[a]] * w[a] + pts[o + idx[a + 1]] * w[a + 1] + pts[o + idx[a + 2]] * w[a + 2] + pts[o + idx[a + 3]] * w[a + 3];
  }
  for (let y = 0; y < size; y++) {
    const a = y * 4, r0 = idx[a] * size, r1 = idx[a + 1] * size, r2 = idx[a + 2] * size, r3 = idx[a + 3] * size;
    const w0 = w[a], w1 = w[a + 1], w2 = w[a + 2], w3 = w[a + 3], o = y * size;
    for (let x = 0; x < size; x++) out[o + x] = rows[r0 + x] * w0 + rows[r1 + x] * w1 + rows[r2 + x] * w2 + rows[r3 + x] * w3;
  }
  return out;
}

export function fbm(size, cells, octaves, seed) {
  const out = new Float32Array(size * size);
  for (let o = 0, amp = 0.55; o < octaves && cells << o <= size; o++, amp *= 0.55) {
    const n = noise(size, cells << o, seed + o * 101);
    for (let i = 0; i < out.length; i++) out[i] += n[i] * amp;
  }
  return out;
}

// Fine hairline scratches, tileable. Returns depth 0..1.
export function scratches(size, count, maxLen, seed) {
  const r = rng(seed), out = new Float32Array(size * size), m = size - 1;
  for (let k = 0; k < count; k++) {
    let x = r() * size, y = r() * size, a = r() * Math.PI * 2;
    const len = maxLen * (0.2 + 0.8 * r()), bend = (r() - 0.5) * 0.01, depth = 0.2 + 0.8 * r() * r();
    for (let i = 0; i < len; i++, x += Math.cos(a), y += Math.sin(a), a += bend) {
      const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0, d = depth * Math.sin(Math.PI * i / len);
      const put = (px, py, v) => { const j = (py & m) * size + (px & m); if (out[j] < v) out[j] = v; };
      put(x0, y0, d * (1 - fx) * (1 - fy)); put(x0 + 1, y0, d * fx * (1 - fy));
      put(x0, y0 + 1, d * (1 - fx) * fy); put(x0 + 1, y0 + 1, d * fx * fy);
    }
  }
  return out;
}

export const tex = (width, height, data, colorSpace = 'linear', wrap = 'repeat') => ({ width, height, data, colorSpace, wrap });

// Fill an RGBA8 texture. fn(i, x, y, out) writes 0..255 numbers into out[0..2].
export function fill(width, height, colorSpace, wrap, fn) {
  const data = new Uint8Array(width * height * 4), c = [0, 0, 0];
  for (let y = 0, i = 0, p = 0; y < height; y++) for (let x = 0; x < width; x++, i++, p += 4) {
    fn(i, x, y, c);
    for (let k = 0; k < 3; k++) data[p + k] = c[k] < 0 ? 0 : c[k] > 255 ? 255 : c[k] + 0.5;
    data[p + 3] = 255;
  }
  return tex(width, height, data, colorSpace, wrap);
}

// ORM from 0..1 values.
export const orm = (w, h, wrap, fn) => fill(w, h, 'linear', wrap, (i, x, y, c) => {
  fn(i, x, y, c); c[0] *= 255; c[1] *= 255; c[2] *= 255;
});

// Tangent-space normal map (OpenGL, +Y = up = growing row) from a height field measured in texels.
export function normalTex(height, w, h, strength = 1, wrap = 'repeat') {
  const data = new Uint8Array(w * h * 4), s = strength / 8;
  for (let y = 0, p = 0; y < h; y++) {
    const u = ((y + 1) % h) * w, m = y * w, d = ((y + h - 1) % h) * w;
    for (let x = 0; x < w; x++, p += 4) {
      const l = x ? x - 1 : w - 1, r = x + 1 < w ? x + 1 : 0;
      const ul = height[u + l], ur = height[u + r], dl = height[d + l], dr = height[d + r]; // Sobel
      const nx = -(ur + 2 * height[m + r] + dr - ul - 2 * height[m + l] - dl) * s;
      const ny = -(ul + 2 * height[u + x] + ur - dl - 2 * height[d + x] - dr) * s;
      const k = 127.5 / Math.sqrt(nx * nx + ny * ny + 1);
      data[p] = nx * k + 128; data[p + 1] = ny * k + 128; data[p + 2] = k + 128; data[p + 3] = 255;
    }
  }
  return tex(w, h, data, 'linear', wrap);
}

// BROWSER ONLY (OffscreenCanvas). Draw with Canvas 2D the normal way up; returns RGBA bytes already
// flipped to the contract's row order. unitsW x unitsH is the drawing's own coordinate size.
export function paint(w, h, unitsW, unitsH, draw) {
  if (typeof OffscreenCanvas === 'undefined') throw new Error('Material library: text and logo need OffscreenCanvas (a browser)');
  const ctx = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
  ctx.scale(w / unitsW, h / unitsH);
  draw(ctx);
  const src = ctx.getImageData(0, 0, w, h).data, out = new Uint8Array(src.length), row = w * 4;
  for (let y = 0; y < h; y++) out.set(src.subarray(y * row, (y + 1) * row), (h - 1 - y) * row);
  return out;
}
