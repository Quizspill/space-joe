// Player settings. They belong to this computer, not to a save, so they live in localStorage.
const KEY = 'space-joe-settings';
const RULES = {
  renderScale: { start: 1, ok: (v) => typeof v === 'number' && v >= 0.5 && v <= 1 }, // sharpness of the 3D picture
  warningTint: { start: 1, ok: (v) => typeof v === 'number' && v >= 0.3 && v <= 1 }, // strength of the red warning at the table; never off
  hints: { start: true, ok: (v) => typeof v === 'boolean' }, // at the table: what to do next
  showFps: { start: false, ok: (v) => typeof v === 'boolean' },
};

export function createSettings(emit) {
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { /* blocked or damaged: use the defaults */ }
  const settings = Object.fromEntries(Object.entries(RULES).map(([key, { start, ok }]) => [key, ok(stored[key]) ? stored[key] : start]));
  return {
    settings,
    /** Applies a setting now and remembers it. */
    setSetting(key, value) {
      if (!Object.hasOwn(RULES, key) || !RULES[key].ok(value)) throw new TypeError(`Bad setting ${key}: ${value}`);
      settings[key] = value;
      try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* blocked: it lasts until the page closes */ }
      emit('settingchange', { key, value });
    },
  };
}
