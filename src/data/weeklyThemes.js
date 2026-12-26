// All 52 weekly Themed Five rounds for The Saturday Paper (a full year of Saturdays).
// Alternates between named themes (`kind: 'theme'`) and mystery connection rounds (`kind: 'mystery'`).

import { WEEKLY_THEMES_A } from './weeklyThemesA.js';
import { WEEKLY_THEMES_B } from './weeklyThemesB.js';
import { WEEKLY_THEMES_C } from './weeklyThemesC.js';

export const WEEKLY_THEMES = [...WEEKLY_THEMES_A, ...WEEKLY_THEMES_B, ...WEEKLY_THEMES_C];

const THEME_QUESTIONS = WEEKLY_THEMES.flatMap((t) => t.questions);
const THEME_BY_ID = new Map(THEME_QUESTIONS.map((q) => [q.id, q]));

export const getThemeQuestion = (id) => THEME_BY_ID.get(id);
export const ALL_THEME_QUESTIONS = THEME_QUESTIONS;
