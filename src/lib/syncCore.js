// The decisions behind syncing, kept free of the browser so they can be tested
// in Node (scripts/test-logic.mjs) and shared with the Worker.
//
// The sync unit is one localStorage key. A "snapshot" is { key: rawString } for
// every synced key; a server "entry" is { value: rawString | null, updatedAt }.
// A null value is a deletion, carried so a round finished on the phone does not
// reappear on the laptop.

import { mergeProgress } from './transfer.js';
import { mergeTimes } from './gameTimes.js';
import { mergeActivity } from './activity.js';
import { STORAGE_PREFIX, storageKey } from './storage.js';

// Everything the app saves starts with STORAGE_PREFIX. Keys outside it (the sync
// bookkeeping itself, anything a browser extension adds) never leave the device.

// Which screen is open is about this device, not about your progress: syncing
// it would yank the laptop to whatever tab the phone was last on.
const LOCAL_ONLY = new Set([storageKey('live_tab')]);

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const KEY_PATTERN = new RegExp(`^${escapeRegExp(STORAGE_PREFIX)}[A-Za-z0-9_.-]{1,80}$`);
export const isSyncedKey = (k) => KEY_PATTERN.test(k) && !LOCAL_ONLY.has(k);

/** Keys whose current value differs from the last value both sides agreed on. */
export function diffSnapshot(current, shadow) {
  const changes = {};
  for (const [k, v] of Object.entries(current)) if (shadow[k] !== v) changes[k] = v;
  // A key that is not synced is never in `current`, so one left in the shadow
  // (the server held it from before it became local-only) would go out as a
  // deletion, and the Worker refuses the whole batch over one bad key.
  for (const k of Object.keys(shadow)) {
    if (!(k in current) && shadow[k] !== null && isSyncedKey(k)) changes[k] = null;
  }
  return changes;
}

/**
 * Which server entries to write into this browser: those newer than what this
 * device last wrote or received for that key, and not already identical.
 *
 * Plain last-writer-wins per key. `mergeProgress` is NOT used here because it
 * adds totals together, which is right for two separate histories and wrong
 * for two copies of one: every round trip would double "questions answered".
 */
export function planPull(server, localUpdated, current, touched = {}) {
  const apply = {};
  for (const [k, entry] of Object.entries(server)) {
    if (!isSyncedKey(k)) continue;
    if ((entry.updatedAt || 0) <= (localUpdated[k] || 0)) continue;
    // Written here after the server copy was made, and not yet sent: keep it.
    if ((touched[k] || 0) > (entry.updatedAt || 0)) continue;
    const mine = k in current ? current[k] : null;
    if (mine !== entry.value) apply[k] = entry.value;
  }
  return apply;
}

/**
 * Deletions on the server that this browser should copy on a first sign-in.
 * Progress keys are left alone: a reset elsewhere must not wipe the history
 * this browser is bringing to the merge.
 */
export function tombstoneWrites(server, local) {
  const writes = {};
  const progress = new Set([...Object.values(PROFILE), WEEKLY]);
  for (const [k, e] of Object.entries(server)) {
    if (e.value === null && isSyncedKey(k) && k in local && !progress.has(k)) writes[k] = null;
  }
  return writes;
}

/**
 * Writes that leave this browser holding exactly the account's copy. Used on
 * signing in when the device last synced with a different account: what is
 * stored here is that account's history, and merging it would copy one
 * person's progress into another's (and switching back would double it).
 */
export function adoptAccount(server, local) {
  const writes = {};
  for (const k of Object.keys(local)) if (isSyncedKey(k)) writes[k] = null;
  for (const [k, e] of Object.entries(server)) if (isSyncedKey(k)) writes[k] = e.value ?? null;
  return writes;
}

// The keys that together are "your progress" in the sense mergeProgress
// understands, mapped to its field names.
const PROFILE = {
  stats: storageKey('stats'),
  vault: storageKey('missed'),
  recentIds: storageKey('recent'),
  seen: storageKey('seen'),
  games: storageKey('games')
};
const WEEKLY = storageKey('weekly');

const parse = (raw, fallback) => {
  try {
    const v = raw == null ? null : JSON.parse(raw);
    return v ?? fallback;
  } catch {
    return fallback;
  }
};

/** Has this snapshot got anything worth merging, or is it a fresh browser? */
export function hasProgress(snapshot) {
  const stats = parse(snapshot[PROFILE.stats], {});
  const vault = parse(snapshot[PROFILE.vault], []);
  const games = parse(snapshot[PROFILE.games], {});
  return (stats.totalAnswered || 0) > 0 || (Array.isArray(vault) && vault.length > 0) || Object.keys(games).length > 0;
}

/**
 * Combine two genuinely separate histories: this browser's, and one arriving
 * from elsewhere (the account on first sign-in, or the old github.io copy).
 * Used once per pairing, never on routine syncs.
 *
 * Returns the raw strings to write locally. Progress keys are merged so no
 * device's work is lost; everything else (settings, rounds in progress) takes
 * the incoming copy where both have one, since that is the device just left.
 */
export function mergeSnapshots(local, incoming) {
  const writes = {};
  for (const [k, v] of Object.entries(incoming)) {
    if (isSyncedKey(k) && v !== null && v !== undefined) writes[k] = v;
  }
  // Best times and daily activity logs merge cleanly across devices.
  if (local[GAME_TIMES] && incoming[GAME_TIMES]) {
    const m = mergedTimes(local[GAME_TIMES], incoming[GAME_TIMES]);
    if (m) writes[GAME_TIMES] = m;
  }
  if (local[ACTIVITY] && incoming[ACTIVITY]) {
    const m = mergedActivity(local[ACTIVITY], incoming[ACTIVITY]);
    if (m) writes[ACTIVITY] = m;
  }
  if (!hasProgress(local)) return writes;
  if (!hasProgress(incoming)) {
    // Nothing to merge: keep local progress, still take incoming rounds.
    for (const key of Object.values(PROFILE)) delete writes[key];
    delete writes[WEEKLY];
    return writes;
  }

  const side = (snap) => ({
    stats: parse(snap[PROFILE.stats], {}),
    vault: [].concat(parse(snap[PROFILE.vault], [])),
    recentIds: [].concat(parse(snap[PROFILE.recentIds], [])),
    seen: parse(snap[PROFILE.seen], {}),
    games: parse(snap[PROFILE.games], {})
  });
  try {
    const merged = mergeProgress(side(local), side(incoming));
    for (const [field, key] of Object.entries(PROFILE)) writes[key] = JSON.stringify(merged[field]);
  } catch {
    // Unreadable data on one side: keep the incoming copy rather than half a merge.
    return writes;
  }
  // First score per week, so on a clash keep the one already here.
  writes[WEEKLY] = JSON.stringify({ ...parse(incoming[WEEKLY], {}), ...parse(local[WEEKLY], {}) });
  return writes;
}

const minus = (a, b) => Math.max(0, (Number(a) || 0) - (Number(b) || 0));

function subtractCounts(now, base) {
  const out = {};
  for (const [k, v] of Object.entries(now && typeof now === 'object' ? now : {})) {
    if (!v || typeof v !== 'object') continue;
    const b = (base && base[k]) || {};
    out[k] = { total: minus(v.total, b.total), correct: minus(v.correct, b.correct) };
  }
  return out;
}

/**
 * What this device added on top of `base`: the counters with the base taken
 * off, bests and lists left whole (mergeProgress takes the max or the union of
 * those, so leaving them whole is harmless).
 */
function progressSince(side, base) {
  const s = side.stats;
  const b = base.stats;
  const games = {};
  for (const [id, g] of Object.entries(side.games || {})) {
    if (!g || typeof g !== 'object') continue;
    const bg = (base.games || {})[id] || {};
    const items = {};
    for (const [k, v] of Object.entries(g.items || {})) {
      const bi = (bg.items || {})[k] || {};
      items[k] = { seen: minus(v.seen, bi.seen), correct: minus(v.correct, bi.correct) };
    }
    games[id] = { ...g, plays: minus(g.plays, bg.plays), items };
  }
  return {
    ...side,
    stats: {
      ...s,
      totalQuizzes: minus(s.totalQuizzes, b.totalQuizzes),
      totalAnswered: minus(s.totalAnswered, b.totalAnswered),
      totalCorrect: minus(s.totalCorrect, b.totalCorrect),
      categoryStats: subtractCounts(s.categoryStats, b.categoryStats),
      difficultyStats: subtractCounts(s.difficultyStats, b.difficultyStats)
    },
    games
  };
}

/**
 * Signing back in to an account this device was synced with before. Its local
 * copy is that account's copy (`base`, the last one both sides agreed on) plus
 * whatever was played here since, so merging it as a separate history would
 * count the account's totals twice.
 *
 * Per key: unchanged here since the base, take the account's copy; unchanged
 * on the account, keep this device's; changed on both, progress keys add only
 * what was played here since the base, and anything else takes the account's.
 *
 * `server` is { key: rawString | null } (null for a deletion). Returns the
 * writes to apply locally, null meaning remove.
 */
export function rebaseSnapshots(local, server, base) {
  const writes = {};
  const both = [];
  const keys = new Set([...Object.keys(local), ...Object.keys(server), ...Object.keys(base)]);
  for (const k of keys) {
    if (!isSyncedKey(k)) continue;
    const l = local[k] ?? null;
    const s = server[k] ?? null;
    const b = base[k] ?? null;
    if (l === b) {
      if (s !== l) writes[k] = s;
    } else if (s !== b && s !== l) {
      both.push(k);
      writes[k] = s;
    }
  }
  const progressKeys = new Set(Object.values(PROFILE));
  if (both.some((k) => progressKeys.has(k))) {
    const side = (snap) => ({
      stats: parse(snap[PROFILE.stats], {}),
      vault: [].concat(parse(snap[PROFILE.vault], [])),
      recentIds: [].concat(parse(snap[PROFILE.recentIds], [])),
    seen: parse(snap[PROFILE.seen], {}),
      games: parse(snap[PROFILE.games], {})
    });
    try {
      const merged = mergeProgress(progressSince(side(local), side(base)), side(server));
      for (const [field, key] of Object.entries(PROFILE)) if (both.includes(key)) writes[key] = JSON.stringify(merged[field]);
    } catch (err) {
      // Unreadable data: the account's copy, already in `writes`, stands.
      console.warn('Progress merge failed; keeping the account copy.', err);
    }
  }
  if (both.includes(WEEKLY)) {
    writes[WEEKLY] = JSON.stringify({ ...parse(server[WEEKLY], {}), ...parse(local[WEEKLY], {}) });
  }
  return writes;
}

// Keys that are maps built up on every device, so a clash keeps both sides'
// entries: which dailies are done (latest date per game) and which daily
// rounds have already counted (every one either side has).
const DAILY_DONE = storageKey('daily_done');
const DAILY_COUNTED = storageKey('daily_counted');
const GAME_TIMES = storageKey('game_times');
const ACTIVITY = storageKey('activity');

/** Two copies of the best times, merged (the better per game), or null if either is unreadable. */
function mergedTimes(a, b) {
  const x = parse(a, null);
  const y = parse(b, null);
  return isMap(x) && isMap(y) ? JSON.stringify(mergeTimes(x, y)) : null;
}

/** Two copies of the daily activity log, merged (max count per day). */
function mergedActivity(a, b) {
  const x = parse(a, null);
  const y = parse(b, null);
  return isMap(x) && isMap(y) ? JSON.stringify(mergeActivity(x, y)) : null;
}

const isMap = (v) => v && typeof v === 'object' && !Array.isArray(v);

/**
 * A push the server refused because another device wrote those keys first.
 *
 * `local` is this browser's snapshot, `shadow` the copy both sides last agreed
 * on (what this device's changes were made on top of), and `conflicts` the
 * server's current entries for the refused keys, { key: { value, updatedAt } }.
 *
 * Returns the raw strings to write locally before pushing again:
 *   - progress (stats, vault, recent, seen, games) and the weekly scores: what was
 *     played here since the agreed copy, added to the server's copy, so neither
 *     device's plays are lost or counted twice;
 *   - which dailies are done and counted: both sides' entries;
 *   - anything else (rounds in progress, settings): nothing, so this device's
 *     copy is pushed again and wins, as it did before. Swapping a round under
 *     someone playing it here would be worse than losing the other device's.
 */
export function resolveConflicts(local, shadow, conflicts) {
  const server = { ...shadow };
  for (const [k, e] of Object.entries(conflicts)) server[k] = e.value;
  const rebased = rebaseSnapshots(local, server, shadow);
  const writes = {};
  const mergeable = new Set([...Object.values(PROFILE), WEEKLY]);
  for (const k of Object.keys(conflicts)) {
    if (mergeable.has(k) && k in rebased) writes[k] = rebased[k];
  }
  if (DAILY_DONE in conflicts) {
    const mine = parse(local[DAILY_DONE], {});
    const theirs = parse(conflicts[DAILY_DONE].value, {});
    if (!isMap(mine) || !isMap(theirs)) console.warn('daily_done unreadable on one side; keeping this device copy.');
    else {
      const out = { ...theirs };
      for (const [tab, date] of Object.entries(mine)) if (!out[tab] || date > out[tab]) out[tab] = date;
      writes[DAILY_DONE] = JSON.stringify(out);
    }
  }
  if (GAME_TIMES in conflicts && local[GAME_TIMES] && conflicts[GAME_TIMES].value) {
    const m = mergedTimes(local[GAME_TIMES], conflicts[GAME_TIMES].value);
    if (m) writes[GAME_TIMES] = m;
    else console.warn('game_times unreadable on one side; keeping this device copy.');
  }
  if (ACTIVITY in conflicts && local[ACTIVITY] && conflicts[ACTIVITY].value) {
    const m = mergedActivity(local[ACTIVITY], conflicts[ACTIVITY].value);
    if (m) writes[ACTIVITY] = m;
    else console.warn('activity unreadable on one side; keeping this device copy.');
  }
  if (DAILY_COUNTED in conflicts) {
    const mine = parse(local[DAILY_COUNTED], {});
    const theirs = parse(conflicts[DAILY_COUNTED].value, {});
    if (isMap(mine) && isMap(theirs)) writes[DAILY_COUNTED] = JSON.stringify({ ...theirs, ...mine });
    else console.warn('daily_counted unreadable on one side; keeping this device copy.');
  }
  return writes;
}
