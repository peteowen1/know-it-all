// One word left: pure logic, shared by the screen, the build script and the
// tests. A round shows one clue word with each letter marked, and exactly one
// word in the word list fits those marks.

export const ROUNDS = 5;
export const LENGTH = 5;

// A mark for each letter of the clue word.
export const RIGHT = '2'; // in the answer, in this spot
export const ELSEWHERE = '1'; // in the answer, in another spot
export const ABSENT = '0'; // not in the answer (or no more of them than marked)

/**
 * Mark `clue` against `answer`: a string of five marks. Two passes, so a
 * repeated letter is marked only as many times as the answer holds it: right
 * spots first, then the leftover letters from the left.
 */
export function markWord(clue, answer) {
  const marks = Array(LENGTH).fill(ABSENT);
  const spare = {};
  for (let i = 0; i < LENGTH; i++) {
    if (clue[i] === answer[i]) marks[i] = RIGHT;
    else spare[answer[i]] = (spare[answer[i]] || 0) + 1;
  }
  for (let i = 0; i < LENGTH; i++) {
    if (marks[i] === RIGHT || !spare[clue[i]]) continue;
    marks[i] = ELSEWHERE;
    spare[clue[i]]--;
  }
  return marks.join('');
}

/** True when `word` could be the answer behind the marked clue. */
export const fits = (word, clue, marks) => markWord(clue, word) === marks;

/** Lower-case letters only: what a typed guess is compared as. */
export const tidy = (text) => String(text || '').toLowerCase().replace(/[^a-z]/g, '');

const ORDINAL = ['1st', '2nd', '3rd', '4th', '5th'];

/**
 * Why `word` cannot be the answer, in one plain sentence, or null when it
 * fits. Names the first mark the word breaks, right spots first.
 */
export function whyNot(word, clue, marks) {
  if (fits(word, clue, marks)) return null;
  const up = (c) => c.toUpperCase();
  for (let i = 0; i < LENGTH; i++) {
    if (marks[i] === RIGHT && word[i] !== clue[i]) return `The ${ORDINAL[i]} letter has to be ${up(clue[i])}.`;
  }
  for (let i = 0; i < LENGTH; i++) {
    if (marks[i] !== RIGHT && word[i] === clue[i]) return `${up(clue[i])} cannot be the ${ORDINAL[i]} letter.`;
  }
  // What is left is a count: how many of each clue letter the answer holds.
  const letters = [...new Set(clue)];
  for (const c of letters) {
    const marked = [...clue].filter((x, i) => x === c && marks[i] !== ABSENT).length;
    const capped = [...clue].some((x, i) => x === c && marks[i] === ABSENT);
    const have = [...word].filter((x) => x === c).length;
    if (have < marked) return marked === 1 ? `The word has ${/[aefhilmnorsx]/.test(c) ? 'an' : 'a'} ${up(c)} in it.` : `The word has ${marked} ${up(c)}s in it.`;
    if (capped && have > marked) return marked === 0 ? `There is no ${up(c)} in the word.` : `The word has only ${marked} ${up(c)}${marked === 1 ? '' : 's'}.`;
  }
  return 'That word does not fit the marks.';
}

/** The word list file's words, packed as one string of five-letter words. */
export function unpackWords(packed) {
  const out = new Set();
  for (let i = 0; i + LENGTH <= packed.length; i += LENGTH) out.add(packed.slice(i, i + LENGTH));
  return out;
}

const DAY_MS = 86400000;
const EPOCH = Date.UTC(2026, 0, 1);

/** Whole days from 1 January 2026 to a 'YYYY-MM-DD' key. */
export function dayNumber(key) {
  const [y, m, d] = key.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - EPOCH) / DAY_MS);
}

const greens = (p) => [...markWord(p.clue, p.answer)].filter((m) => m === RIGHT).length;

/** A round from a stored puzzle `[answer, clue, clue, ...]`, taking one of its clues. */
function roundOf(puzzle, rng) {
  const [answer, ...clues] = puzzle;
  const clue = clues[Math.floor(rng() * clues.length)];
  return { answer, clue, marks: markWord(clue, answer) };
}

/** Most letters in the right spot first: the day warms up. */
const easyFirst = (rounds) => [...rounds].sort((a, b) => greens(b) - greens(a) || (a.answer < b.answer ? -1 : 1));

/**
 * The day's five rounds, the same for everyone. The puzzles are dealt like a
 * pack of cards: shuffled once, five a day until the pack runs out, then
 * shuffled again, so no answer comes back until every other one has been used.
 */
export function dailyRounds(puzzles, date, { makeRng, hashString, shuffle }) {
  const perPack = Math.floor(puzzles.length / ROUNDS);
  const n = Math.max(0, dayNumber(date));
  const pack = Math.floor(n / perPack);
  const order = shuffle(puzzles.map((_, i) => i), makeRng(hashString(`oneword:pack:${pack}`)));
  const start = (n % perPack) * ROUNDS;
  const rng = makeRng(hashString(`oneword:${date}`));
  return easyFirst(order.slice(start, start + ROUNDS).map((i) => roundOf(puzzles[i], rng)));
}

/** Five rounds picked at random, for practice. */
export function randomRounds(puzzles, rng, { shuffle }) {
  return easyFirst(shuffle(puzzles, rng).slice(0, ROUNDS).map((p) => roundOf(p, rng)));
}

export const MAX_POINTS = 3;

/** A word is worth 3 at the first try, 2 after one wrong guess, 1 after more, 0 if shown. */
export const pointsFor = (r) => (r.solved ? Math.max(1, MAX_POINTS - r.misses) : 0);

/** The round's score: the points for every word so far. */
export const scoreOf = (results) => results.reduce((s, r) => s + pointsFor(r), 0);
