// Pure scoring and round selection for Close Enough (Daily 5 numeric estimation).
import { hashString, makeRng, shuffle } from '../../lib/rng.js';

export const EST_ROUNDS = 5;

/**
 * Score a numeric guess from 0 to 100.
 * Exact hit = 100. Years use a linear tolerance window; quantities use a
 * smooth relative-error curve (within ~5% = 95+, within 25% = 75, within 50% = 50,
 * off by 2x+ tapers gently toward 0).
 */
export function scoreEstimate(guess, item) {
  const g = Number(guess);
  const a = Number(item.answer);
  if (!Number.isFinite(g) || !Number.isFinite(a)) return 0;
  if (g === a) return 100;
  if (item.kind === 'year') {
    const span = Math.max(15, Math.round((item.max - item.min) * 0.45));
    const diff = Math.abs(g - a);
    return Math.max(0, Math.round(100 * (1 - diff / span)));
  }
  const diff = Math.abs(g - a);
  const denom = Math.max(1, Math.abs(a));
  const rel = diff / denom;
  if (rel <= 1) return Math.max(0, Math.round(100 * (1 - rel * 0.85)));
  return Math.max(0, Math.round(15 * Math.exp(-(rel - 1))));
}

export function formatEstimateValue(value, item) {
  const n = Number(value);
  if (!Number.isFinite(n)) return String(value);
  const text = item.kind === 'year' ? String(Math.round(n)) : n.toLocaleString('en-AU');
  return item.unit ? `${text} ${item.unit}` : text;
}

export function describeDelta(guess, item) {
  const g = Number(guess);
  const a = Number(item.answer);
  if (g === a) return 'Dead on! Bullseye.';
  const diff = Math.abs(g - a);
  const dir = g > a ? 'high' : 'low';
  if (item.kind === 'year') return `Off by ${diff} year${diff === 1 ? '' : 's'} (${dir})`;
  const pct = Math.round((diff / Math.max(1, Math.abs(a))) * 100);
  return `Off by ${diff.toLocaleString('en-AU')}${item.unit ? ` ${item.unit}` : ''} (${pct}% ${dir})`;
}

export function buildEstimateRounds(pool, { seed = Date.now(), count = EST_ROUNDS } = {}) {
  const rng = makeRng(hashString(`closeenough:${seed}`));
  return shuffle(pool, rng).slice(0, count);
}
