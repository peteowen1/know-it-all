// Shared logic for Today's Coffee Run (3 bite-sized daily games).
import { GAMES } from '../games/registry.js';

export const TODAY_TABS = [
  'daily',
  'weekly',
  'one-word',
  'connections',
  'clue-ladder',
  'close-enough',
  'what-comes-4th',
  'missing-link',
  'odd-one-out',
  'who-am-i',
  'timeline',
  'year-guess',
  'pointless',
  'match-curve'
];

export const DEFAULT_COFFEE_TABS = ['daily', 'connections', 'clue-ladder'];

const DAILY_TAB_SET = new Set(TODAY_TABS.filter((t) => t !== 'weekly'));

/** Pick the 3 daily games in Today's Coffee Run (adapting to pinned daily games). */
export function coffeeRunGames(pinnedIds = []) {
  const pinnedDailyTabs = pinnedIds
    .map((id) => GAMES.find((g) => g.id === id)?.tab)
    .filter((t) => t && DAILY_TAB_SET.has(t));
  const tabs = [...new Set([...pinnedDailyTabs, ...DEFAULT_COFFEE_TABS])].slice(0, 3);
  return tabs.map((tab) => GAMES.find((g) => g.tab === tab)).filter(Boolean);
}
