// The NYT-style shareable result: game, day, score, a row of squares and the
// link. Pure, so scripts/test-lib.mjs can check the exact text.

import { pathForTab } from './route.js';

/** "Know-It-All · Daily five · 18 Oct\n4 / 5\n🟩🟩🟥🟩🟩\nquiz.peteowen.dev/daily-five" */
export function shareText({ game, day, score, squares = [], rows = null, url }) {
  const lines = [[`Know-It-All · ${game}`, day].filter(Boolean).join(' · '), String(score)];
  if (Array.isArray(rows) && rows.length) lines.push(...rows);
  else if (squares.length) lines.push(squares.map((ok) => (ok ? '🟩' : '🟥')).join(''));
  if (url) lines.push(url.replace(/^https?:\/\//, ''));
  return lines.join('\n');
}

/** Today as the share line shows it: "18 Oct". */
export const shareDay = (date = new Date()) => date.toLocaleDateString('en-AU', { day: 'numeric', month: 'short' });

/** A 'YYYY-MM-DD' key as the share line shows it, or today when there is none. */
export const shareDayOf = (key) => {
  if (!key) return shareDay();
  const [y, m, d] = key.split('-').map(Number);
  return shareDay(new Date(y, m - 1, d));
};

/**
 * Share or copy the text. The phone's share sheet where there is one (it can
 * go straight to a chat), the clipboard otherwise. Resolves 'shared',
 * 'copied', or 'failed' (the caller then shows the text to copy by hand).
 */
export async function shareOrCopy(text) {
  try {
    if (navigator.share && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      await navigator.share({ text });
      return 'shared';
    }
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch (err) {
    // Closing the share sheet without picking anything is not a failure.
    if (err?.name === 'AbortError') return 'shared';
    return 'failed';
  }
}

/**
 * The share settings for a daily round: its name, its own address, and the day
 * it was played, so a round left on screen overnight ticks its own day, not the
 * next (lib/dailyDone.js).
 */
export const dailyShare = (game, tab, date) => ({
  game,
  tab,
  date,
  url: typeof window === 'undefined' ? undefined : `${window.location.origin}${pathForTab(tab)}`
});
