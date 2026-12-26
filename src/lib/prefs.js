// Per-device play preferences and local question flags.
// Saved under kia_ keys (like theme.js), so device ergonomics neither sync to
// other devices nor vanish on a progress Reset.
import { useSyncExternalStore } from 'react';
import { localDateKey } from './dates.js';

const PREFS_KEY = 'kia_prefs';
const FLAGS_KEY = 'kia_flags';

const DEFAULT_PREFS = {
  hideClocks: false,
  quietMode: false,
  soundEffects: false,
  defaultQuizMode: 'multiple_choice',
  ghostName: ''
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing or quota full: keep in memory for this session.
  }
}

const coercePrefs = (raw) => ({
  hideClocks: Boolean(raw?.hideClocks),
  quietMode: Boolean(raw?.quietMode),
  soundEffects: Boolean(raw?.soundEffects),
  defaultQuizMode: raw?.defaultQuizMode === 'recall' ? 'recall' : 'multiple_choice',
  ghostName: typeof raw?.ghostName === 'string' ? raw.ghostName.slice(0, 24) : ''
});

let prefsState = coercePrefs(readJson(PREFS_KEY, DEFAULT_PREFS));
let flagsState = readJson(FLAGS_KEY, {});
const prefListeners = new Set();
const flagListeners = new Set();

export const getPrefs = () => prefsState;

export function setPref(patch) {
  prefsState = coercePrefs({ ...prefsState, ...patch });
  writeJson(PREFS_KEY, prefsState);
  prefListeners.forEach((fn) => fn());
}

const subscribePrefs = (fn) => {
  prefListeners.add(fn);
  return () => prefListeners.delete(fn);
};

export const usePrefs = () => useSyncExternalStore(subscribePrefs, () => prefsState);

// Flagged questions: { [id]: { id, reason, question, at } }.
export const FLAG_REASONS = [
  { id: 'giveaway', label: 'Giveaway / bad options' },
  { id: 'cliche', label: 'Cliché or dull' },
  { id: 'stale', label: 'Wrong or out of date' },
  { id: 'typo', label: 'Wording / typo' }
];

export const getFlags = () => flagsState;

export function setFlag(id, reason, question = '') {
  if (!id) return;
  flagsState = { ...flagsState, [id]: { id, reason, question, at: localDateKey() } };
  writeJson(FLAGS_KEY, flagsState);
  flagListeners.forEach((fn) => fn());
}

export function clearFlag(id) {
  if (!id || !(id in flagsState)) return;
  const next = { ...flagsState };
  delete next[id];
  flagsState = next;
  writeJson(FLAGS_KEY, flagsState);
  flagListeners.forEach((fn) => fn());
}

export function clearAllFlags() {
  flagsState = {};
  writeJson(FLAGS_KEY, flagsState);
  flagListeners.forEach((fn) => fn());
}

const subscribeFlags = (fn) => {
  flagListeners.add(fn);
  return () => flagListeners.delete(fn);
};

export const useFlags = () => useSyncExternalStore(subscribeFlags, () => flagsState);
