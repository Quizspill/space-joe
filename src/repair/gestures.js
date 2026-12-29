// The hand: turns mouse movement into the numbers the simulation needs, tired hands, and the red warning tint. Pure functions.
import { clamp01 } from '../materials/tex.js';

const wrap = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));

/**
 * Unscrewing: the mouse goes around the screw head. Points are { x, y } in pixels, y down as in the browser.
 * Returns radians: + = anticlockwise on the screen = loosens. Too close to the middle the angle means nothing, so it gives 0.
 */
export function circleTurn(centre, before, now, deadZonePx = 12) {
  const a = { x: before.x - centre.x, y: before.y - centre.y }, b = { x: now.x - centre.x, y: now.y - centre.y };
  if (Math.hypot(a.x, a.y) < deadZonePx || Math.hypot(b.x, b.y) < deadZonePx) return 0;
  return -wrap(Math.atan2(b.y, b.x) - Math.atan2(a.y, a.x));
}

/** Prying, pulling, pushing: the drag away from where the button went down gives the force and the angle to the seam (or plug). */
export function leverPull(start, now, directionDeg = 0, fullForcePx = 220) {
  const dx = now.x - start.x, dy = start.y - now.y, px = Math.hypot(dx, dy);
  if (px < 1) return { force: 0, angle: 0 };
  return { force: clamp01(px / fullForcePx), angle: Math.abs(wrap(Math.atan2(dy, dx) - directionDeg * Math.PI / 180)) * 180 / Math.PI };
}

/** Where a tired hand wanders to, in millimetres. Slow sway with a little shake on top; nothing at all when rested. */
export function handDrift(seconds, tiredness, steadiness, T) {
  const size = T.hands.driftMm * tiredness * tiredness * (1 - 0.5 * steadiness);
  const wave = (a, b, c) => 0.55 * Math.sin(seconds * a) + 0.3 * Math.sin(seconds * b + 1.3) + 0.15 * Math.sin(seconds * c + 4.1);
  return { x: size * wave(1.1, 2.7, 13), y: size * wave(0.9, 3.1, 11.5) };
}

/** 0 = beginner, 1 = expert. */
export const steadinessOf = (level, T) => clamp01((level - 1) / (T.warning.expertLevel - 1));

/** Strength of the red tint for a danger of 0 to 1. Later and fainter for a beginner and when tired, never gone near a mistake. */
export function warningTint(danger, { steadiness = 0, tiredness = 0, setting = 1 }, T) {
  const w = T.warning, mix = (a, b) => a + (b - a) * steadiness;
  const from = mix(w.tintFromBeginner, w.tintFromExpert), t = clamp01((danger - from) / (1 - from));
  const user = Number.isFinite(setting) ? Math.min(1, Math.max(w.minSetting, setting)) : 1;
  return t * mix(w.tintMaxBeginner, w.tintMaxExpert) * (1 - w.tiredFaint * tiredness) * user;
}
