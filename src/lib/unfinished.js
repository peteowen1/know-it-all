// Which games have a round the player started and did not finish, for the
// home screen's Continue row. Pure: `read(name)` returns a stored value (or
// null), so scripts/test-logic.mjs covers it with a plain object.
//
// Every game saves its round its own way (src/lib/persist.js, src/lib/day.js,
// the `rounds` key in App.jsx, QuizSimulator's `sim_*` slots), and a finished
// round often stays saved until "Play again". So each game has its own test
// here, written from how that game decides its round is over. A round with
// nothing answered yet does not count: opening a game is not starting it.
//
// A game that changes its saved shape must change its entry here; a shape this
// file does not understand reads as "nothing to continue", never as an error.

import { hashString } from './rng.js';

const arr = (v) => (Array.isArray(v) ? v : []);
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : null);
const answered = (n, of) => `${n} of ${of} answered`;
const done = (n, of) => `${n} of ${of} done`;
const found = (n, of) => `${n} of ${of} found`;

// A daily round left from an earlier day: the game shows its setup screen
// instead (savedFor in src/lib/day.js).
const stale = (g, today) => Boolean(g.daily && g.date !== today);

/** A QuizSimulator slot, if it holds this exact quiz part-way through. */
function sim(read, slot, id, count) {
  const s = obj(read(`live_sim_${slot}`));
  if (!s || s.id !== id || s.finished) return null;
  if (count !== undefined && s.count !== count) return null;
  const n = arr(s.answers).length;
  return n > 0 && n <= s.count ? answered(n, s.count) : null;
}

/** A game of several rounds that keeps one result per finished round. */
const rounds = (name, { list = 'rounds', results = 'results', begun = () => false } = {}) => (read, { today }) => {
  const g = obj(read(`live_${name}`));
  if (!g || stale(g, today)) return null;
  const total = arr(g[list]).length;
  const n = arr(g[results]).length;
  if (n >= total || !(n > 0 || begun(g))) return null;
  return done(n, total);
};

/** Higher or lower, Who's older, Box office: a run that ends on the first miss. */
const run = (name, begun) => (read) => {
  const s = obj(read(`live_${name}`));
  if (!s || s.verdict === 'wrong' || s.verdict === 'done' || !begun(s)) return null;
  return `Run of ${s.run || 0}`;
};

const expired = (g, now) => Boolean(g.endsAt && now >= g.endsAt);

/** A chart game holds either a quiz or a timed board under one key. */
const chart = (id) => (read, { now }) => {
  const r = obj(read(`live_chart_${id}`));
  if (!r) return null;
  if (r.type === 'quiz') {
    const n = arr(r.answers).length;
    const total = arr(r.questions).length;
    return n > 0 && n < total ? answered(n, total) : null;
  }
  if (r.type === 'board') {
    const n = arr(r.found).length;
    const total = arr(r.items).length;
    return !r.over && !expired(r, now) && n > 0 && n < total ? found(n, total) : null;
  }
  return null;
};

const countryQuiz = (kind) => (read) => {
  const r = obj(obj(read('rounds'))?.[kind]);
  if (!r) return null;
  const n = arr(r.answers).length;
  const total = arr(r.q).length;
  return n > 0 && n < total ? answered(n, total) : null;
};

/** [tab, test]: the test returns a short progress line, or null. In home-screen order. */
const TESTS = [
  ['weekly', (read) => {
    const open = read('live_weekly_open');
    if (typeof open !== 'string' || !open) return null;
    return sim(read, 'weekly', `${open}:${read('live_weekly_run') ?? 0}`);
  }],
  ['quiz', (read) => {
    const q = obj(read('live_quiz_quiz'));
    if (!q || !arr(q.ids).length) return null;
    return sim(read, 'quiz', String(q.seed), q.ids.length);
  }],
  // Today's five only: yesterday's has another seed, so its id does not match.
  ['daily', (read, { today }) => sim(read, 'daily', String(hashString(`daily:${today}`)))],
  ['lists', (read) => {
    const r = obj(read('live_lists'));
    const b = obj(read('live_lists_board'));
    if (!r || !b || b.id !== r.id || b.listKey !== r.listKey || b.over) return null;
    const total = arr(r.rows).length;
    if (arr(b.done).length !== total) return null;
    const n = b.done.filter(Boolean).length;
    return n > 0 && n < total ? found(n, total) : null;
  }],
  ['flags', countryQuiz('flags')],
  ['capitals', countryQuiz('capitals')],
  ['population', run('population', (s) => arr(s.answers).length > 0)],
  ['music-years', chart('music-years')],
  ['film-years', chart('film-years')],
  ['tv-years', chart('tv-years')],
  ['first-names', (read, { now }) => {
    const g = obj(read('live_first_names'));
    if (!g || g.over || expired(g, now)) return null;
    const got = new Set(arr(g.found));
    const total = arr(g.board).length;
    const n = arr(g.board).filter((p) => got.has(p?.id)).length;
    return n > 0 && n < total ? found(n, total) : null;
  }],
  ['map', (read) => {
    const r = obj(read('live_map_round'));
    if (!r || typeof r.view !== 'string') return null;
    const n = arr(r.answers).length;
    const total = arr(r.targets).length;
    return n > 0 && n < total ? answered(n, total) : null;
  }],
  // The test is the screen Word play opens on when both are saved.
  ['vocab', (read) => {
    const t = obj(read('live_word_play_test'));
    if (t) {
      const n = arr(t.answers).length;
      const total = t.length || 20;
      if (n > 0 && n < total && n < arr(t.rounds).length) return `Test, ${answered(n, total)}`;
    }
    const g = obj(read('live_word_play'));
    if (!g) return null;
    const n = arr(g.results).length;
    const total = arr(g.rounds).length;
    return n > 0 && n < total ? done(n, total) : null;
  }],
  ['one-word', rounds('one_word', { begun: (g) => arr(g.tried).length > 0 })],
  ['connections', (read, { today }) => {
    const g = obj(read('live_fourbyfour'));
    if (!g || g.over || stale(g, today) || !arr(g.guesses).length) return null;
    return `${arr(g.solved).length} of 4 groups found`;
  }],
  // One board, started with a button and finished with "Check": no count to show.
  ['timeline', (read, { today }) => {
    const r = obj(read('live_timeline'));
    return r && !r.checked && !stale(r, today) && arr(r.order).length ? 'Not checked yet' : null;
  }],
  ['year-guess', rounds('name_year', { results: 'guesses', begun: (g) => g.pending != null })],
  ['pointless', rounds('obscure', { list: 'cats', begun: (g) => Boolean(g.input) })],
  ['missing-link', rounds('missing_link', { begun: (g) => g.shown > 1 })],
  ['odd-one-out', rounds('odd_one_out')],
  ['match-curve', rounds('match_curve', { begun: (g) => arr(g.placed).some((x) => x != null) })],
  ['whos-older', run('whos_older', (s) => s.total > 0)],
  ['box-office', run('box_office', (s) => s.total > 0)],
  ['who-am-i', rounds('who_am_i', { begun: (g) => g.rung > 1 })],
  ['clue-ladder', rounds('clue-ladder', { begun: (g) => g.rung > 1 })],
  ['twin-flags', rounds('twin-flags')],
  ['scramble', rounds('scramble', { begun: (g) => Boolean(g.hinted) })]
];

/**
 * The games with a round to go back to: [{ tab, progress }], in home-screen
 * order. `read(name)` returns the stored value for a storage name such as
 * 'live_scramble' or 'rounds', or null. `today` is a local day key and `now`
 * a time in ms; both are passed in so a test can set them.
 */
export function unfinishedRounds(read, { today, now }) {
  const out = [];
  for (const [tab, test] of TESTS) {
    let progress = null;
    try {
      progress = test(read, { today, now });
    } catch {
      progress = null;
    }
    if (progress) out.push({ tab, progress });
  }
  return out;
}
