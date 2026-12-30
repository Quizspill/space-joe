// Tired hands and the red warning tint. Pure functions.
import { clamp01 } from '../materials/tex.js';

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
