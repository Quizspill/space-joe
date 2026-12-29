// Pure functions for the speed test (no DOM), checked by stats.test.mjs.

export const CONFIGS = [
  { copies: 1, msaa: 0, label: '1 phone, no anti-aliasing' },
  { copies: 1, msaa: 4, label: '1 phone, 4x anti-aliasing (MSAA)' },
  { copies: 16, msaa: 0, label: '16 phones, no anti-aliasing' },
  { copies: 49, msaa: 0, label: '49 phones, no anti-aliasing' },
];
export const QUEUE = CONFIGS.flatMap((_, config) => [config, config]);

export function frameStats(deltas) {
  const s = [...deltas].sort((a, b) => a - b);
  const n = s.length;
  if (!n) return null;
  const median = (s[(n - 1) >> 1] + s[n >> 1]) / 2;
  const p99 = s[Math.ceil(n * 0.99) - 1];
  return { fps: (1000 * n) / s.reduce((a, b) => a + b, 0), median, low: 1000 / p99, worst: s[n - 1], frames: n };
}

const mean = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;

// Both runs of one config, pooled.
export function combine(runs, config) {
  const all = runs.filter((r) => r.config === config);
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

// [key, label, digits]
export const METRICS = [
  ['fps', 'Average frames per second', 1],
  ['median', 'Typical frame time (ms)', 1],
  ['low', '1% low frames per second', 1],
  ['worst', 'Worst single frame (ms)', 1],
  ['load', 'Load time (s)', 2],
  ['build', 'Model + materials build (ms)', 0],
  ['drawCalls', 'Draw calls', 0],
  ['triangles', 'Triangles', 0],
];

export const show = (v, digits) => v == null ? '–' : v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });

export function summaryText(results) {
  const out = [
    'Space game: speed check results (three.js)',
    `Date: ${results.date}`,
    `GPU: ${results.gpu}`,
    `Browser: ${results.userAgent}`,
    `Screen: ${results.screen}, devicePixelRatio ${results.dpr}`,
    `Per run: ${results.warm}s warm-up, ${results.measure}s measured, ${results.runs.length} runs`,
  ];
  CONFIGS.forEach((c, i) => {
    const a = combine(results.runs, i);
    out.push('', `## ${c.label}`, 'metric | three.js', `drawing size | ${a.buffer ?? '–'}`);
    for (const [key, label, digits] of METRICS) out.push(`${label} | ${show(a[key], digits)}`);
    if (a.error) out.push(`ERROR: ${a.error}`);
  });
  out.push('', '## Every run (average fps / 1% low / load s)');
  results.runs.forEach((r, i) => {
    const s = r.error ? null : frameStats(r.deltas);
    out.push(`${i + 1}. ${CONFIGS[r.config].label}: ` +
      (s ? `${show(s.fps, 1)} / ${show(s.low, 1)} / ${show(r.load / 1000, 2)}` : `failed: ${r.error}`));
  });
  return out.join('\n');
}
