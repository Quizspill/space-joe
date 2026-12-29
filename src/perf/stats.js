// Pure functions for the speed test (no DOM), checked by stats.test.mjs.

export const LIBS = ['three', 'babylon'];
export const NAMES = { three: 'three.js', babylon: 'Babylon.js' };
export const CONFIGS = [
  { copies: 1, msaa: 0, label: '1 phone, no anti-aliasing' },
  { copies: 1, msaa: 4, label: '1 phone, 4x anti-aliasing (MSAA)' },
  { copies: 16, msaa: 0, label: '16 phones, no anti-aliasing' },
  { copies: 49, msaa: 0, label: '49 phones, no anti-aliasing' },
];
// Order A B B A so a warming laptop costs both libraries the same.
export const QUEUE = CONFIGS.flatMap((_, config) =>
  ['three', 'babylon', 'babylon', 'three'].map((library) => ({ config, library })));

export function frameStats(deltas) {
  const s = [...deltas].sort((a, b) => a - b);
  const n = s.length;
  if (!n) return null;
  const median = (s[(n - 1) >> 1] + s[n >> 1]) / 2;
  const p99 = s[Math.ceil(n * 0.99) - 1];
  return { fps: (1000 * n) / s.reduce((a, b) => a + b, 0), median, low: 1000 / p99, worst: s[n - 1], frames: n };
}

const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;

// Both runs of one library in one config, pooled.
export function combine(runs, config, library) {
  const all = runs.filter((r) => r.config === config && r.library === library);
  const good = all.filter((r) => !r.error);
  if (!good.length) return { error: all[0]?.error ?? 'not run' };
  return {
    ...frameStats(good.flatMap((r) => r.deltas)),
    load: mean(good.map((r) => r.load)) / 1000,
    build: mean(good.map((r) => r.build)),
    drawCalls: good[0].drawCalls,
    triangles: good[0].triangles,
    buffer: good[0].buffer,
    error: all.find((r) => r.error)?.error,
  };
}

// [key, label, digits, which wins: 1 = higher, -1 = lower, 0 = nobody]
export const METRICS = [
  ['fps', 'Average frames per second', 1, 1],
  ['median', 'Typical frame time (ms)', 1, -1],
  ['low', '1% low frames per second', 1, 1],
  ['worst', 'Worst single frame (ms)', 1, -1],
  ['load', 'Load time (s)', 2, -1],
  ['build', 'Model + materials build (ms)', 0, 0],
  ['drawCalls', 'Draw calls', 0, 0],
  ['triangles', 'Triangles', 0, 0],
];

export const show = (v, digits) => v == null ? '–' : v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });

// Differences under 3% are screen-refresh noise: no winner.
export function winner(a, b, dir) {
  if (!dir || a == null || b == null || Math.abs(a - b) <= 0.03 * Math.max(a, b)) return null;
  return (a - b) * dir > 0 ? 0 : 1;
}

export function countCodeLines(source) {
  return source.replace(/^[ \t]*\/\*[\s\S]*?\*\//gm, '').split('\n')
    .filter((l) => l.trim() && !l.trim().startsWith('//')).length;
}

export function summaryText(results, extras) {
  const out = [
    'Space game: speed test results',
    `Date: ${results.date}`,
    `GPU: ${results.gpu}`,
    `Browser: ${results.userAgent}`,
    `Screen: ${results.screen}, devicePixelRatio ${results.dpr}`,
    `Per run: ${results.warm}s warm-up, ${results.measure}s measured, ${results.runs.length} runs`,
  ];
  CONFIGS.forEach((c, i) => {
    out.push('', `## ${c.label}`, 'metric | three.js | Babylon.js');
    const [a, b] = LIBS.map((l) => combine(results.runs, i, l));
    out.push(`drawing size | ${a.buffer ?? '–'} | ${b.buffer ?? '–'}`);
    for (const [key, label, digits] of METRICS) out.push(`${label} | ${show(a[key], digits)} | ${show(b[key], digits)}`);
    LIBS.forEach((l, j) => { const e = [a, b][j].error; if (e) out.push(`${NAMES[l]} ERROR: ${e}`); });
  });
  out.push('', '## Code and download');
  for (const [label, values] of extras) out.push(`${label} | ${values.join(' | ')}`);
  out.push('', '## Every run (average fps / 1% low / load s)');
  results.runs.forEach((r, i) => {
    const s = r.error ? null : frameStats(r.deltas);
    out.push(`${i + 1}. ${NAMES[r.library]}, ${CONFIGS[r.config].label}: ` +
      (s ? `${show(s.fps, 1)} / ${show(s.low, 1)} / ${show(r.load / 1000, 2)}` : `failed: ${r.error}`));
  });
  return out.join('\n');
}
