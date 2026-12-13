// Which dated facts need another look. Pure: "today" is passed in as a local
// calendar day (YYYY-MM-DD, see src/lib/dates.js), so a test can pick the day.
//
// The list lives in src/data/factChecks.json, beside the questions but not
// imported by the app, so it adds nothing to what a player downloads. A key is
// a question id, or "flashcards:<deck>" for a flashcard deck. Each entry:
//   checkedOn   the day the fact was last checked against a source
//   staleAfter  optional: the last day the wording is known to be right
//   note        what to check

import { addDaysToKey } from '../../src/lib/dates.js';

/** A check older than this is due again: about six months. */
export const RECHECK_DAYS = 183;

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const isDay = (s) => typeof s === 'string' && DAY.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));

/**
 * What is wrong with an entry as written, whatever the day: a mistake in the
 * file, which the validator fails on. A mistyped date must not read as
 * "never stale".
 */
export function entryFaults(entry) {
  if (!entry || typeof entry !== 'object') return ['entry is not an object'];
  const out = [];
  if (!isDay(entry.checkedOn)) out.push(`checkedOn "${entry.checkedOn}" is not a YYYY-MM-DD day`);
  if (entry.staleAfter !== undefined && !isDay(entry.staleAfter)) {
    out.push(`staleAfter "${entry.staleAfter}" is not a YYYY-MM-DD day`);
  }
  return out;
}

/**
 * Why a well-formed entry is due for another look on `today`. Empty when it
 * is fine. These only ever warn: they turn up with the passing of time, and a
 * deploy must not start failing on a date with no change to the code.
 */
export function staleReasons(entry, today) {
  if (entryFaults(entry).length) return [];
  const out = [];
  if (addDaysToKey(entry.checkedOn, RECHECK_DAYS) < today) {
    out.push(`last checked ${entry.checkedOn}, more than six months ago`);
  }
  if (entry.staleAfter !== undefined && entry.staleAfter < today) {
    out.push(`its wording was only good until ${entry.staleAfter}`);
  }
  return out;
}

/**
 * Sorts the whole list: { faults, due }, each [{ key, note, reasons }] in key
 * order. `knownIds` is the set of question ids; a key that is neither one of
 * those nor "flashcards:<deck>" is a fault, because it checks nothing.
 */
export function reviewChecks(checks, today, knownIds) {
  const faults = [];
  const due = [];
  for (const key of Object.keys(checks).sort()) {
    const entry = checks[key];
    const note = entry?.note || '';
    const bad = entryFaults(entry);
    if (!key.startsWith('flashcards:') && !knownIds.has(key)) bad.push('no question has this id');
    if (bad.length) faults.push({ key, note, reasons: bad });
    const stale = staleReasons(entry, today);
    if (stale.length) due.push({ key, note, reasons: stale });
  }
  return { faults, due };
}
