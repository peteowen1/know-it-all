// Moving data in and out of the app: progress codes between devices, and
// challenge links that reproduce one exact round for someone else.
//
// Everything here is base64url over JSON. No compression library: the payloads
// are small, and a dependency whose only job is shortening a string the user
// pastes once is not worth the bundle weight or the supply-chain surface.

import { coerceGameStats, mergeGameStats } from './gameStats.js';
import { addSeen, mergeSeen } from './seen.js';
import { daysBetween } from './dates.js';
import { OLD_HOST } from './syncConfig.js';

// Built in chunks: spreading every byte as one argument throws past ~65k
// arguments on iPhone Safari, and a big profile is larger than that.
const bytesToBinary = (bytes) => {
  let out = '';
  for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return out;
};

const b64encode = (str) =>
  btoa(bytesToBinary(new TextEncoder().encode(str)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

const b64decode = (str) => {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/');
  const bytes = Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};

// ---------------------------------------------------------------- progress

const PROGRESS_FORMAT = 1;

/**
 * Pack progress into a code the user can paste on another device.
 *
 * Versioned so a future format change can be detected and rejected with a clear
 * message rather than silently importing garbage into someone's stats.
 */
export function exportProgress({ stats, vault, recentIds, games = {} }) {
  return b64encode(
    JSON.stringify({
      v: PROGRESS_FORMAT,
      // Truncated: the recent list is only used to avoid repeats, and carrying
      // all 350 ids roughly triples the length of the code for little benefit.
      r: recentIds.slice(0, 120),
      s: stats,
      k: vault,
      // Added after format 1 shipped. Optional on import, so codes made before
      // the geography games existed still import, with no game progress.
      g: games
    })
  );
}

/**
 * Unpack a progress code.
 *
 * Returns `{ ok: false, error }` rather than throwing, because the input is
 * hand-pasted and being wrong is the expected case, not an exceptional one.
 */
export function importProgress(code) {
  let parsed;
  try {
    parsed = JSON.parse(b64decode(code.trim()));
  } catch {
    return { ok: false, error: 'That does not look like a progress code. Check it copied in full.' };
  }
  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'That code is not readable.' };
  }
  if (parsed.v !== PROGRESS_FORMAT) {
    return { ok: false, error: `That code is from a different version of the app (format ${parsed.v}).` };
  }
  if (!parsed.s || typeof parsed.s !== 'object' || Array.isArray(parsed.s)) {
    return { ok: false, error: 'That code is missing its statistics.' };
  }
  return {
    ok: true,
    data: {
      // Coerced, not trusted. `JSON.parse` happily yields the STRING "50" for a
      // count, and the merge below adds these with `+`. String concatenation
      // would turn 500 + "50" into "50050", and because handleComplete then does
      // `prev.totalAnswered + total` on the result, every later quiz would
      // re-concatenate — corruption that compounds silently and forever.
      stats: coerceStats(parsed.s),
      vault: Array.isArray(parsed.k) ? parsed.k.filter((e) => e && typeof e === 'object') : [],
      recentIds: Array.isArray(parsed.r) ? parsed.r.filter((x) => typeof x === 'string') : [],
      games: coerceGameStats(parsed.g)
    }
  };
}

const asNumber = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : 0);

function coerceStats(raw) {
  return {
    ...raw,
    highScore: asNumber(raw.highScore),
    bestPercentage: asNumber(raw.bestPercentage),
    totalQuizzes: asNumber(raw.totalQuizzes),
    totalAnswered: asNumber(raw.totalAnswered),
    totalCorrect: asNumber(raw.totalCorrect),
    streak: asNumber(raw.streak),
    lastPlayDate: typeof raw.lastPlayDate === 'string' ? raw.lastPlayDate : null,
    categoryStats: coerceCounts(raw.categoryStats),
    difficultyStats: coerceCounts(raw.difficultyStats)
  };
}

function coerceCounts(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out = {};
  for (const [key, val] of Object.entries(raw)) {
    if (!val || typeof val !== 'object') continue;
    out[key] = { total: asNumber(val.total), correct: asNumber(val.correct) };
  }
  return out;
}

/**
 * Merge an imported profile into the local one, taking the better of each.
 *
 * Deliberately non-destructive: importing on a device you have already played
 * on must never lose work, because the user cannot tell in advance which device
 * holds more progress and there is no undo.
 */
export function mergeProgress(local, incoming) {
  // The two sides are one person's days of play, so the streak is worked out
  // from both dates. Taking the longer streak and the later date separately
  // would revive a streak that died on one device with one play on the other.
  //   same last day: the longer streak;
  //   one day apart: the earlier side's streak was still alive and the later
  //     side's play carries it on, so it is one longer (unless the later
  //     side's own is longer still);
  //   further apart: the earlier side's streak had lapsed; the later one stands.
  const mine = local.stats.lastPlayDate || '';
  const theirs = incoming.stats.lastPlayDate || '';
  const [early, late] = mine > theirs ? [incoming.stats, local.stats] : [local.stats, incoming.stats];
  const gap = mine && theirs ? daysBetween(early.lastPlayDate, late.lastPlayDate) : Infinity;
  const streak =
    gap === 0
      ? Math.max(early.streak || 0, late.streak || 0)
      : gap === 1
        ? Math.max(late.streak || 0, (early.streak || 0) + 1)
        : late.streak || 0;
  const stats = {
    ...local.stats,
    highScore: Math.max(local.stats.highScore || 0, incoming.stats.highScore || 0),
    bestPercentage: Math.max(local.stats.bestPercentage || 0, incoming.stats.bestPercentage || 0),
    totalQuizzes: (local.stats.totalQuizzes || 0) + (incoming.stats.totalQuizzes || 0),
    totalAnswered: (local.stats.totalAnswered || 0) + (incoming.stats.totalAnswered || 0),
    totalCorrect: (local.stats.totalCorrect || 0) + (incoming.stats.totalCorrect || 0),
    streak,
    lastPlayDate: mine > theirs ? local.stats.lastPlayDate : incoming.stats.lastPlayDate,
    categoryStats: mergeCounts(local.stats.categoryStats, incoming.stats.categoryStats),
    difficultyStats: mergeCounts(local.stats.difficultyStats, incoming.stats.difficultyStats)
  };

  // On a vault clash keep whichever copy is further behind — the lower box and
  // the earlier due date. Importing should never mark something as better known
  // than the pessimistic evidence supports.
  const byId = new Map(local.vault.map((e) => [e.id, e]));
  for (const entry of incoming.vault) {
    // Skip anything without a usable id rather than trusting the caller to have
    // filtered. A `null` element here previously threw a TypeError inside an
    // onClick handler, where React's ErrorBoundary does not catch it — so the
    // button silently did nothing and the user got no message at all.
    if (!entry || typeof entry !== 'object' || typeof entry.id !== 'string') continue;
    const mine = byId.get(entry.id);
    if (!mine) {
      byId.set(entry.id, entry);
      continue;
    }
    byId.set(entry.id, {
      ...mine,
      box: Math.min(mine.box ?? 0, entry.box ?? 0),
      // The earlier of the two dates; a missing date never beats a real one.
      due: !mine.due ? entry.due : !entry.due ? mine.due : mine.due < entry.due ? mine.due : entry.due,
      lapses: Math.max(mine.lapses || 0, entry.lapses || 0),
      reps: Math.max(mine.reps || 0, entry.reps || 0)
    });
  }

  return {
    stats,
    vault: [...byId.values()],
    recentIds: [...new Set([...local.recentIds, ...incoming.recentIds])].slice(0, 350),
    // A progress code carries no seen set, only its recent questions.
    seen: addSeen(mergeSeen(local.seen, incoming.seen), incoming.recentIds),
    games: mergeGameStats(local.games, incoming.games)
  };
}

function mergeCounts(a, b) {
  // `= {}` defaults only fire for undefined, not null, and an explicit null here
  // would make Object.entries throw. Normalise both sides instead of defaulting.
  const out = a && typeof a === 'object' ? { ...a } : {};
  if (!b || typeof b !== 'object') return out;
  for (const [key, val] of Object.entries(b)) {
    if (!val || typeof val !== 'object') continue;
    const mine = out[key] || { total: 0, correct: 0 };
    out[key] = {
      total: asNumber(mine.total) + asNumber(val.total),
      correct: asNumber(mine.correct) + asNumber(val.correct)
    };
  }
  return out;
}

// ---------------------------------------------------------------- challenges

/**
 * A challenge is the question ids plus the seed, in the URL fragment — optionally
 * carrying a sender's ghost trail (`{ name, bits }`) so a friend can race their
 * score question-by-question with zero server involvement.
 *
 * The fragment specifically, not the query string: fragments are never sent to
 * the server, which keeps this working as a purely static site and means the
 * challenge never appears in any access log.
 */
export function encodeChallenge(questions, seed, ghost = null) {
  const payload = { v: 1, s: seed, q: questions.map((q) => q.id) };
  if (ghost && typeof ghost.bits === 'string' && /^[01]+$/.test(ghost.bits)) {
    const cleanName = String(ghost.name || '').trim().slice(0, 24);
    payload.g = { ...(cleanName ? { n: cleanName } : {}), b: ghost.bits };
  }
  return b64encode(JSON.stringify(payload));
}

export function decodeChallenge(fragment) {
  if (!fragment) return null;
  try {
    const parsed = JSON.parse(b64decode(fragment));
    if (parsed?.v !== 1 || !Array.isArray(parsed.q) || !parsed.q.length) return null;
    const ids = parsed.q.filter((x) => typeof x === 'string');
    let ghost = null;
    if (parsed.g && typeof parsed.g.b === 'string' && /^[01]+$/.test(parsed.g.b)) {
      const bits = [...parsed.g.b].map((c) => c === '1');
      ghost = {
        name: typeof parsed.g.n === 'string' && parsed.g.n.trim() ? parsed.g.n.trim().slice(0, 24) : 'Your friend',
        bits,
        score: bits.filter(Boolean).length,
        total: bits.length
      };
    }
    return { seed: Number(parsed.s) || 0, ids, ghost };
  } catch {
    return null;
  }
}

export function challengeUrl(questions, seed, ghost = null) {
  const { origin, pathname, hostname } = window.location;
  // From the site root, not the screen it was made on (/weekend-quiz): the
  // challenge opens its own screen. The old Pages copy lives under a folder.
  const base = hostname === OLD_HOST ? pathname : '/';
  return `${origin}${base}#c=${encodeChallenge(questions, seed, ghost)}`;
}

/** Read a challenge from the current URL, if there is one. */
export function readChallengeFromUrl() {
  const match = window.location.hash.match(/^#c=(.+)$/);
  return match ? decodeChallenge(match[1]) : null;
}

export function clearChallengeFromUrl() {
  // replaceState rather than assigning location.hash: assigning would add a
  // history entry, so Back would drop the user into the challenge again.
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
}

// ------------------------------------------------------------ coffee run share

/**
 * Pack a 3-game Coffee Run challenge into a compact URL fragment (`#coffee=...`)
 * so a friend sees the exact 3 games and scores to beat, with zero server state.
 */
export function encodeCoffeeChallenge({ name = '', date = '', tabs = [], scores = {} }) {
  const cleanTabs = tabs.filter((t) => typeof t === 'string').slice(0, 3);
  const cleanScores = {};
  for (const t of cleanTabs) {
    const v = scores[t];
    if (v && typeof v.score === 'number') {
      cleanScores[t] = typeof v.total === 'number' && v.total > 0 ? [v.score, v.total] : [v.score];
    }
  }
  const cleanName = String(name || '').trim().slice(0, 24);
  return b64encode(
    JSON.stringify({
      v: 1,
      d: String(date || '').slice(0, 10),
      ...(cleanName ? { n: cleanName } : {}),
      t: cleanTabs,
      s: cleanScores
    })
  );
}

export function decodeCoffeeChallenge(fragment) {
  if (!fragment) return null;
  try {
    const parsed = JSON.parse(b64decode(fragment));
    if (parsed?.v !== 1 || !Array.isArray(parsed.t) || !parsed.t.length) return null;
    const tabs = parsed.t.filter((x) => typeof x === 'string').slice(0, 3);
    if (!tabs.length) return null;
    const scores = {};
    if (parsed.s && typeof parsed.s === 'object') {
      for (const tab of tabs) {
        const pair = parsed.s[tab];
        if (Array.isArray(pair) && typeof pair[0] === 'number') {
          scores[tab] = { score: pair[0], total: typeof pair[1] === 'number' ? pair[1] : null };
        }
      }
    }
    return {
      date: typeof parsed.d === 'string' ? parsed.d.slice(0, 10) : '',
      name: typeof parsed.n === 'string' && parsed.n.trim() ? parsed.n.trim().slice(0, 24) : 'Your friend',
      tabs,
      scores
    };
  } catch {
    return null;
  }
}

export function coffeeChallengeUrl(payload) {
  const { origin, pathname, hostname } = window.location;
  const base = hostname === OLD_HOST ? pathname : '/';
  return `${origin}${base}#coffee=${encodeCoffeeChallenge(payload)}`;
}

export function readCoffeeChallengeFromUrl() {
  const match = window.location.hash.match(/^#coffee=(.+)$/);
  return match ? decodeCoffeeChallenge(match[1]) : null;
}
