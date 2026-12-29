// The cheap multimeter's LCD, drawn once per change. The 3D meter uses the canvas as the texture of its `lcd_readout` part
// (47 x 17 mm, UV 0..1), and the HUD shows a copy that can be read without leaning in.
const W = 752, H = 272; // 16 px per mm
//        a b c d e f g
const SEGMENTS = {
  0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g', O: 'abcdef', L: 'fed', ' ': '',
};
const DIGIT = { w: 104, h: 196, t: 20 };

/** "3.91" -> four cells from the right, each { char, dot }: what fits on a 3 1/2 digit display. */
export function cells(text) {
  const out = [];
  for (const c of String(text).trim().toUpperCase()) {
    if (c === '.') { if (out.length) out.at(-1).dot = true; else out.push({ char: '0', dot: true }); }
    else if (c in SEGMENTS) out.push({ char: c, dot: false });
    else if (c === '−') out.push({ char: '-', dot: false });
  }
  const minus = out[0]?.char === '-';
  if (minus) out.shift();
  while (out.length < 4) out.unshift({ char: ' ', dot: false });
  return { minus, digits: out.slice(-4) };
}

function segment(c, name, x, y) {
  const { w, h, t } = DIGIT, half = h / 2, g = 3; // g: the hairline gap between segments
  const across = (cy) => [[x + t / 2 + g, cy], [x + t + g, cy - t / 2], [x + w - t - g, cy - t / 2], [x + w - t / 2 - g, cy], [x + w - t - g, cy + t / 2], [x + t + g, cy + t / 2]];
  const down = (cx, top) => [[cx, top + t / 2 + g], [cx + t / 2, top + t + g], [cx + t / 2, top + half - t / 2 - g], [cx, top + half - g], [cx - t / 2, top + half - t / 2 - g], [cx - t / 2, top + t + g]];
  const points = {
    a: () => across(y + t / 2), g: () => across(y + half), d: () => across(y + h - t / 2),
    f: () => down(x + t / 2, y), b: () => down(x + w - t / 2, y), e: () => down(x + t / 2, y + half - t / 2), c: () => down(x + w - t / 2, y + half - t / 2),
  }[name]();
  c.beginPath();
  points.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
  c.closePath();
  c.fill();
}

/** show(reading | null) draws { text, unit } and returns true if the picture changed, so a texture is only sent again when needed. */
export function createMeterDisplay() {
  const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const c = canvas.getContext('2d');
  let last;
  function show(reading) {
    const key = reading ? `${reading.text}|${reading.unit ?? ''}|${reading.beep ? 1 : 0}` : '';
    if (key === last) return false;
    last = key;
    const glass = c.createLinearGradient(0, 0, W, H);
    glass.addColorStop(0, '#a9b39c');
    glass.addColorStop(1, '#97a28b');
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = glass;
    c.fillRect(0, 0, W, H);
    const { minus, digits } = cells(reading?.text ?? '');
    c.setTransform(1, 0, -0.08, 1, 26, 0); // LCD digits lean a little
    digits.forEach(({ char, dot }, i) => {
      const x = 96 + i * 136, y = 38;
      for (const s of 'abcdefg') {
        if (i === 0 && !'bc'.includes(s) && !SEGMENTS[char].includes(s)) continue; // the half digit only has a 1
        const on = reading && SEGMENTS[char].includes(s);
        c.fillStyle = on ? '#20271f' : '#20271f12';
        segment(c, s, x, y);
      }
      c.fillStyle = reading && dot ? '#20271f' : '#20271f12';
      if (i < 3) c.fillRect(x + DIGIT.w + 8, y + DIGIT.h - 20, 20, 20);
    });
    c.fillStyle = reading && minus ? '#20271f' : '#20271f12';
    c.fillRect(34, 126, 46, 18);
    c.setTransform(1, 0, 0, 1, 0, 0);
    if (reading) {
      c.fillStyle = '#20271f';
      c.font = '600 72px Barlow, sans-serif';
      c.textAlign = 'right';
      c.fillText(reading.unit ?? '', W - 18, H - 36);
      if (reading.beep) for (const r of [14, 26, 38]) { c.beginPath(); c.arc(W - 74, 62, r, -0.8, 0.8); c.lineWidth = 7; c.strokeStyle = '#20271f'; c.stroke(); }
    }
    return true;
  }
  show(null);
  return { canvas, show };
}
