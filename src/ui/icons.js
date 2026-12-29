// The game's one icon set: 24 x 24 grid, 1.75 line, round ends, coloured by the surrounding text.
const PATHS = {
  play: '<path d="M8 5.2v13.6L19 12z"/>',
  pause: '<path d="M9 5.5v13M15 5.5v13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  load: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 16v3.5h15V16"/>',
  export: '<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4.5 16v3.5h15V16"/>',
  save: '<path d="M4.5 4.5h12l3 3v12h-15zM8 4.5V9h7V4.5M8 19.5v-6h8v6"/>',
  sliders: '<path d="M4 7h8M17 7h3M4 17h3M12 17h8"/><circle cx="14.5" cy="7" r="2.5"/><circle cx="9.5" cy="17" r="2.5"/>',
  exit: '<path d="M13.5 4.5h-8v15h8M10 12h10M16.5 8.5 20 12l-3.5 3.5"/>',
  notes: '<path d="M6 3.5h12v17H6zM9 8h6M9 12h6M9 16h3.5"/>',
  job: '<path d="M4 7.5h16v12H4zM9 7.5v-3h6v3M4 12.5h16"/>',
  cross: '<path d="m7 7 10 10M17 7 7 17"/>',
  keys: '<path d="M3.5 7h17v10.5h-17zM7 10.5h.1M10.3 10.5h.1M13.6 10.5h.1M17 10.5h.1M8.5 14.2h7"/>',
  back: '<path d="M19 12H5M10.5 6.5 5 12l5.5 5.5"/>',
  menu: '<path d="M5 7.5h14M5 12h14M5 16.5h14"/>',
  bed: '<path d="M3.5 18.5V6M3.5 16h17v2.5M20.5 16v-2.5a3 3 0 0 0-3-3H11V16"/><circle cx="7.2" cy="12" r="1.7"/>',
  moon: '<path d="M19.5 14.3A8 8 0 1 1 9.7 4.5a6.4 6.4 0 0 0 9.8 9.8z"/>',
  warn: '<path d="M12 4.5 21 19.5H3zM12 10v4.5M12 17.1v.1"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  food: '<path d="M4 11.5h16a8 8 0 0 1-5 7.4H9a8 8 0 0 1-5-7.4zM9 8.5c-1-1.3 1-2 0-3.5M13 8.5c-1-1.3 1-2 0-3.5"/>',
  spring: '<circle cx="12" cy="9" r="1.8"/><path d="M12 7.2c-2-4 2-4 0 0M13.8 9c4-2 4 2 0 0M12 10.8c2 4-2 4 0 0M10.2 9c-4 2-4-2 0 0M12 13v7.5M12 18c.5-2.5 2.5-3.5 5-3.5-.3 2.5-2 3.7-5 3.5"/>',
  summer: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  autumn: '<path d="M19.5 4.5C10 4.5 5.5 8 5.5 13a5.5 5.5 0 0 0 5.5 5.5c5 0 8.5-4.5 8.5-14zM4 20 14.5 9.5M9.5 14.5V10.8M9.5 14.5h3.9"/>',
  winter: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.8 4.7 12 6.9l2.2-2.2M9.8 19.3 12 17.1l2.2 2.2"/>',
};

/** A decorative icon. The words next to it (or an aria-label) carry the meaning. */
export const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${PATHS[name]}</svg>`;
