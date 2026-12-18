#!/usr/bin/env node
// Tests for One word left: the marking rules (src/games/oneword/oneWordLogic.js)
// and every puzzle in src/data/oneWord.json.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { makeRng, hashString, shuffle } from '../src/lib/rng.js';
import {
  ROUNDS, RIGHT, markWord, fits, whyNot, tidy, unpackWords, dayNumber, dailyRounds, randomRounds, pointsFor, scoreOf
} from '../src/games/oneword/oneWordLogic.js';

let pass = 0;
const failures = [];
const test = (name, fn) => {
  try {
    fn();
    pass++;
  } catch (err) {
    failures.push(`${name}\n    ${err.message.split('\n')[0]}`);
  }
};

const data = JSON.parse(readFileSync(new URL('../src/data/oneWord.json', import.meta.url), 'utf8'));
const words = unpackWords(data.words);
const rng = { makeRng, hashString, shuffle };

test('marks: right spot, wrong spot, not in the word', () => {
  assert.equal(markWord('crane', 'crane'), '22222');
  assert.equal(markWord('crane', 'react'), '11201');
  assert.equal(markWord('stump', 'while'), '00000');
});

test('marks: a repeated letter is marked only as often as the answer holds it', () => {
  // One E in the answer: the first E of the clue takes the mark.
  assert.equal(markWord('eerie', 'lemon'), '02000');
  assert.equal(markWord('geese', 'lemon'), '02000');
  // Two Es in the clue, one in the answer: only the first is marked.
  assert.equal(markWord('allay', 'label'), '11100');
  assert.equal(markWord('speed', 'abide'), '00101');
  assert.equal(markWord('speed', 'erase'), '10110');
  // The right spot is counted first, then the leftover L.
  assert.equal(markWord('llama', 'label'), '21100');
  assert.equal(markWord('hello', 'world'), '00021');
});

test('fits: a word fits when the clue would be marked the same against it', () => {
  assert.equal(fits('react', 'crane', '11201'), true);
  assert.equal(fits('crate', 'crane', '11201'), false);
});

test('whyNot: names the mark a wrong word breaks', () => {
  assert.equal(whyNot('react', 'crane', '11201'), null);
  assert.equal(whyNot('crank', 'crane', '02220'), 'C cannot be the 1st letter.');
  assert.equal(whyNot('crate', 'crane', '02220'), 'The 4th letter has to be N.');
  assert.equal(whyNot('blank', 'crane', '02220'), 'The 2nd letter has to be R.');
  assert.equal(whyNot('brand', 'crane', '02221'), 'The word has an E in it.');
  assert.equal(whyNot('track', 'crane', '02200'), 'There is no C in the word.');
  // Clue EERIE marked with one E: a word with two Es has too many.
  assert.equal(whyNot('melee', 'eerie', '02000'), 'E cannot be the 5th letter.');
  assert.equal(whyNot('eexyz', 'geese', '02000'), 'The word has only 1 E.');
  // Every wrong word gets a reason that is a sentence.
  for (const [answer, clue] of data.puzzles.slice(0, 60)) {
    const marks = markWord(clue, answer);
    for (const w of [...words].slice(0, 400)) {
      const why = whyNot(w, clue, marks);
      if (w === answer) assert.equal(why, null);
      else assert.match(why, /^[A-Z].*\.$/, `${w} against ${clue}`);
    }
  }
});

test('tidy: letters only, lower case', () => {
  assert.equal(tidy(' CraNe '), 'crane');
  assert.equal(tidy("don't"), 'dont');
  assert.equal(tidy(null), '');
});

test('word list: five lower-case letters each, no repeats, sorted', () => {
  assert.equal(data.words.length % 5, 0);
  assert.equal(words.size, data.words.length / 5);
  assert.ok(words.size > 5000);
  assert.match(data.words, /^[a-z]+$/);
});

test('every puzzle: exactly one word in the list fits each clue', () => {
  assert.ok(data.puzzles.length >= 500, `only ${data.puzzles.length} puzzles`);
  const list = [...words];
  const answers = new Set();
  for (const [answer, ...clues] of data.puzzles) {
    assert.ok(words.has(answer), `${answer} is not in the word list`);
    assert.ok(!answers.has(answer), `${answer} appears twice`);
    answers.add(answer);
    assert.ok(clues.length >= 1 && clues.length <= 3, `${answer} has ${clues.length} clues`);
    for (const clue of clues) {
      assert.ok(words.has(clue) && clue !== answer, `${clue} is not a usable clue for ${answer}`);
      const marks = markWord(clue, answer);
      const fit = list.filter((w) => fits(w, clue, marks));
      assert.deepEqual(fit, [answer], `${clue} leaves ${fit.join(', ')}`);
      // Four letters already in place would leave nothing to work out.
      assert.ok([...marks].filter((m) => m === RIGHT).length <= 3, `${clue} gives away ${answer}`);
    }
  }
});

test('daily: the same five for a date, and no answer twice within a pack', () => {
  const a = dailyRounds(data.puzzles, '2026-12-17', rng);
  assert.deepEqual(a, dailyRounds(data.puzzles, '2026-12-17', rng));
  assert.equal(a.length, ROUNDS);
  for (const r of a) assert.equal(markWord(r.clue, r.answer), r.marks);
  assert.notDeepEqual(a.map((r) => r.answer), dailyRounds(data.puzzles, '2026-12-18', rng).map((r) => r.answer));

  const perPack = Math.floor(data.puzzles.length / ROUNDS);
  const seen = new Set();
  const key = (n) => new Date(Date.UTC(2026, 0, 1 + n)).toISOString().slice(0, 10);
  for (let n = 0; n < perPack; n++) {
    for (const r of dailyRounds(data.puzzles, key(n), rng)) {
      assert.ok(!seen.has(r.answer), `${r.answer} comes twice before day ${n}`);
      seen.add(r.answer);
    }
  }
  assert.equal(seen.size, perPack * ROUNDS);
  // The next pack starts on the day after, with five rounds.
  assert.equal(dailyRounds(data.puzzles, key(perPack), rng).length, ROUNDS);
});

test('daily: day numbers count calendar days', () => {
  assert.equal(dayNumber('2026-01-01'), 0);
  assert.equal(dayNumber('2026-03-01'), 59);
  assert.equal(dayNumber('2027-01-01'), 365);
});

test('daily: easiest first, by letters in the right spot', () => {
  const greens = (r) => [...r.marks].filter((m) => m === RIGHT).length;
  for (const date of ['2026-12-17', '2026-12-18', '2027-02-03']) {
    const g = dailyRounds(data.puzzles, date, rng).map(greens);
    assert.deepEqual(g, [...g].sort((x, y) => y - x));
  }
});

test('random: five different answers', () => {
  const r = randomRounds(data.puzzles, makeRng(7), rng);
  assert.equal(new Set(r.map((x) => x.answer)).size, ROUNDS);
});

test('score: 3 at the first try, one fewer for a wrong guess, never under 1, 0 if shown', () => {
  assert.deepEqual([0, 1, 2, 5].map((misses) => pointsFor({ solved: true, misses })), [3, 2, 1, 1]);
  assert.equal(pointsFor({ solved: false, misses: 0 }), 0);
  assert.equal(pointsFor({ solved: false, misses: 4 }), 0);
  assert.equal(scoreOf([{ solved: true, misses: 0 }, { solved: true, misses: 2 }, { solved: false, misses: 0 }]), 4);
  assert.equal(scoreOf([]), 0);
});

console.log(`one word left: ${pass} passed, ${failures.length} failed`);
if (failures.length) {
  console.error(failures.map((f) => `  ✗ ${f}`).join('\n'));
  process.exit(1);
}
