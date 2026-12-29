// Real calendar maths on 'YYYY-MM-DD' strings. Always UTC, so the player's own time zone never shifts a date.
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SEASONS = ['winter', 'spring', 'summer', 'autumn'];

export const addDays = (iso, days) => new Date(Date.parse(iso) + days * 86400000).toISOString().slice(0, 10);
export const weekdayOf = (iso) => WEEKDAYS[new Date(iso).getUTCDay()];
/** Meteorological seasons, northern hemisphere: Dec-Feb is winter. */
export const seasonOf = (iso) => SEASONS[Math.floor((new Date(iso).getUTCMonth() + 1) % 12 / 3)];
/** True only for a date that exists ('2027-02-30' does not). */
export function isDate(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(iso)) return false;
  const time = Date.parse(iso);
  return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === iso;
}
