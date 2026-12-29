/** Runs onFrame(milliseconds since the last frame, time stamp) before every screen refresh. */
export function startLoop(onFrame) {
  let last = performance.now();
  requestAnimationFrame(function frame(now) {
    requestAnimationFrame(frame); // asked for first, so one failing frame never stops the game
    const passed = Math.max(now - last, 0);
    last = now;
    onFrame(passed, now);
  });
}
