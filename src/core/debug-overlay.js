// Hidden debug overlay (F3, or the key left of 1): frame rate, plus time controls for testing. Never shown anywhere else.
export function createDebugOverlay(root, { game, canvas, getStats }) {
  const text = document.createElement('pre');
  const { clock } = game;
  const button = (label, action) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: label });
    b.addEventListener('click', () => {
      if (game.isPlaying) action();
      b.blur(); // or the next press of Space would skip time again
    });
    return b;
  };
  const beforeEnd = (game.config.time.wakeHour + game.config.time.awakeHours) * 60 - 5;
  root.append(
    text,
    button('Skip 1 hour', () => clock.advance(60)),
    button('Jump to 22:55', () => clock.advance(beforeEnd - clock.hour * 60 - clock.minute)),
  );
  addEventListener('keydown', (e) => {
    const typing = e.target.closest?.('input, textarea, select, [contenteditable]');
    if (e.code !== 'F3' && !(e.code === 'Backquote' && !typing)) return;
    e.preventDefault();
    if (!e.repeat) root.hidden = !root.hidden;
  });

  let shownAt = 0;
  /** Call every frame. */
  return (now) => {
    if (root.hidden || now - shownAt < 250) return;
    shownAt = now;
    const { drawCalls = '-', triangles = '-' } = getStats() ?? {};
    text.textContent = [
      `${game.fps.toFixed(1)} fps   ${(1000 / game.fps).toFixed(1)} ms`,
      `draw calls ${drawCalls}`,
      `triangles  ${triangles.toLocaleString('en-US')}`,
      `drawing    ${canvas.width} x ${canvas.height}`,
      game.isPlaying ? `day ${clock.day} ${clock.timeString()}   tired ${Math.round(clock.tiredness * 100)}%${clock.isPaused ? '   paused' : ''}` : 'title screen',
    ].join('\n');
  };
}
