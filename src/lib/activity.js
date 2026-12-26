// Daily cross-game play log: { 'YYYY-MM-DD': count }, capped to the last 400
// days so it stays tiny (~4 KB) and syncs cleanly across devices. Pure so
// syncCore.js and Node tests can import it directly.

import { addDaysToKey, localDateKey } from './dates.js';

const MAX_DAYS = 400;
const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/;

/** Drop unreadable entries and trim to the most recent MAX_DAYS dates. */
export function coerceActivity(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const entries = Object.entries(raw)
    .filter(([k, v]) => DATE_KEY.test(k) && Number.isInteger(v) && v > 0)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-MAX_DAYS);
  return Object.fromEntries(entries);
}

/** Increment the play count for `date` (local calendar day). */
export function recordActivity(log, date = localDateKey()) {
  if (!DATE_KEY.test(date)) return coerceActivity(log);
  const clean = coerceActivity(log);
  return coerceActivity({ ...clean, [date]: (clean[date] || 0) + 1 });
}

/** Merge two devices' activity logs by keeping the higher count per day. */
export function mergeActivity(a, b) {
  const x = coerceActivity(a);
  const y = coerceActivity(b);
  const out = { ...x };
  for (const [k, v] of Object.entries(y)) out[k] = Math.max(out[k] || 0, v);
  return coerceActivity(out);
}

/**
 * Build a grid of `weeks` full weeks ending on the Saturday of `today`'s week
 * (or ending on `today`), returning [{ date, count, level, future }].
 */
export function buildHeatmapDays(log, weeks = 12, today = localDateKey()) {
  const clean = coerceActivity(log);
  const totalDays = weeks * 7;
  const start = addDaysToKey(today, -(totalDays - 1));
  const out = [];
  for (let i = 0; i < totalDays; i++) {
    const date = addDaysToKey(start, i);
    const count = clean[date] || 0;
    const level = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
    out.push({ date, count, level });
  }
  return out;
}
