// Pure selection for the Saturday paper, apart from quizBuilder.js (which loads
// the full question bank) so scripts/test-logic.mjs can test it directly.
//
// Five rounds of five (25 questions total):
//   Round 1 (Q1-Q5)   Warm-ups          (5 easy)
//   Round 2 (Q6-Q10)  General knowledge (3 easy + 2 medium)
//   Round 3 (Q11-Q15) The Themed Five   (5 themed or mystery-connection questions)
//   Round 4 (Q16-Q20) Tricky middle     (5 medium)
//   Round 5 (Q21-Q25) The hard end      (5 hard)

import { hashString, makeRng, shuffle } from './rng.js';
import { daysBetween } from './dates.js';
import { WEEKLY_THEMES } from '../data/weeklyThemes.js';

/** Bank-drawn general knowledge slots across Rounds 1, 2, 4 and 5 (plus 5 themed in Round 3 = 25). */
export const WEEKLY_SHAPE = { easy: 8, medium: 7, hard: 5 };
export const WEEKLY_MAX_PER_CATEGORY = 3;

const THEME_EPOCH = '2026-01-03'; // A Saturday; 52 consecutive Saturdays cover all 52 themes.

const normAnswer = (q) => String(q.answer || '').toLowerCase().replace(/^(the|an?)\s+/, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** Deterministic weekly theme for a Saturday date key (no repeats for a full 52-week year). */
export function themeForWeek(weekKey, themes = WEEKLY_THEMES) {
  if (!themes?.length) return null;
  const weeks = Math.round(daysBetween(THEME_EPOCH, weekKey) / 7);
  const idx = ((weeks % themes.length) + themes.length) % themes.length;
  return themes[idx];
}

/**
 * Pick the week's 25 questions in 5-round paper order.
 * No bank category supplies more than three of the 20 general-knowledge slots,
 * and no two questions in the same paper share the same normalised answer.
 *
 * `byCategory` is { categoryId: question[] }.
 */
export function pickWeekly(byCategory, weekKey, themes = WEEKLY_THEMES) {
  const seed = hashString(`weekly:${weekKey}`);
  const rng = makeRng(seed);
  const theme = themeForWeek(weekKey, themes);
  const themeQs = theme ? theme.questions.slice(0, 5) : [];

  const ids = Object.keys(byCategory).sort();
  const perCat = {};
  const usedAnswers = new Set(themeQs.map(normAnswer));
  const usedIds = new Set(themeQs.map((q) => q.id));

  const draw = (difficulty, n) => {
    const pools = {};
    for (const id of ids) {
      pools[id] = shuffle(
        byCategory[id].filter((q) => q.difficulty === difficulty && !usedIds.has(q.id)),
        rng
      );
    }
    const order = shuffle(ids, rng);
    const picked = [];
    for (let i = 0; i < n; i++) {
      const cat =
        order
          .filter((id) => pools[id].some((q) => !usedAnswers.has(normAnswer(q))) && (perCat[id] || 0) < WEEKLY_MAX_PER_CATEGORY)
          .sort((a, b) => (perCat[a] || 0) - (perCat[b] || 0))[0]
        || order
          .filter((id) => pools[id].length && (perCat[id] || 0) < WEEKLY_MAX_PER_CATEGORY)
          .sort((a, b) => (perCat[a] || 0) - (perCat[b] || 0))[0];
      if (!cat) break;
      const idx = pools[cat].findIndex((q) => !usedAnswers.has(normAnswer(q)));
      const q = pools[cat].splice(idx >= 0 ? idx : 0, 1)[0];
      picked.push(q);
      usedIds.add(q.id);
      usedAnswers.add(normAnswer(q));
      perCat[cat] = (perCat[cat] || 0) + 1;
    }
    return picked;
  };

  const easy = draw('easy', WEEKLY_SHAPE.easy);
  const medium = draw('medium', WEEKLY_SHAPE.medium);
  const hard = draw('hard', WEEKLY_SHAPE.hard);

  const round3Meta = theme
    ? {
        number: 3,
        kind: theme.kind,
        label: theme.kind === 'mystery' ? 'Mystery connection' : `Five on: ${theme.title}`,
        revealTitle: theme.title,
        blurb:
          theme.kind === 'mystery'
            ? 'Four clues with a hidden link. Question 15 asks what connects them.'
            : theme.blurb
      }
    : { number: 3, kind: 'standard', label: 'Middle order' };

  const rounds = [
    { number: 1, kind: 'standard', label: 'Warm-ups', start: 0, count: 5 },
    { number: 2, kind: 'standard', label: 'General knowledge', start: 5, count: 5 },
    { ...round3Meta, start: 10, count: themeQs.length },
    { number: 4, kind: 'standard', label: 'Tricky middle', start: 15, count: 5 },
    { number: 5, kind: 'standard', label: 'The hard end', start: 20, count: 5 }
  ];

  const tag = (qs, r) => qs.map((q) => ({ ...q, round: r }));

  const questions = [
    ...tag(easy.slice(0, 5), rounds[0]),
    ...tag([...easy.slice(5, 8), ...medium.slice(0, 2)], rounds[1]),
    ...tag(themeQs, rounds[2]),
    ...tag(medium.slice(2, 7), rounds[3]),
    ...tag(hard.slice(0, 5), rounds[4])
  ];

  return { seed, theme, rounds, questions };
}
