// Turns game values into the words and numbers on screen (UI_STYLE_GUIDE.md section 10).
export const esc = (v) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** 1340 -> "$1,340", 12.5 -> "$12.50", -5 -> "−$5" */
export function money(amount) {
  const cents = Math.round(Math.abs(amount) * 100);
  const digits = cents % 100 ? 2 : 0;
  const text = (cents / 100).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return `${amount < 0 && cents ? '−' : ''}$${text}`;
}

const day = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
/** "2027-06-07" -> "Monday 7 June" */
export const longDate = (iso) => day.format(new Date(`${iso.slice(0, 10)}T00:00:00Z`)).replace(',', '');

export const capital = (word) => word.charAt(0).toUpperCase() + word.slice(1);

/** When a save was made, in the player's own real time: "today at 21:40" or "3 January at 21:40". */
export function savedWhen(when, now = new Date()) {
  const d = new Date(when);
  if (Number.isNaN(d.getTime())) return '';
  const time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  if (d.toDateString() === now.toDateString()) return `today at ${time}`;
  const year = d.getFullYear() === now.getFullYear() ? undefined : 'numeric';
  return `${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year })} at ${time}`;
}

/** How far through the waking day: 0 at the wake hour, 1 when the awake hours run out. */
export const dayProgress = (hour, minute, wakeHour, awakeHours) =>
  Math.min(1, Math.max(0, (hour + minute / 60 - wakeHour) / awakeHours));
