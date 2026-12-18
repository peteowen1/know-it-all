#!/usr/bin/env node
// Builds src/data/oneWord.json for the One word left game.
//
//   node scripts/build-one-word.mjs           write the file
//   node scripts/build-one-word.mjs --list    also print every answer word, to review
//
// Three word lists, all from the npm package wordlist-english (SCOWL):
//   words    every five-letter word, all spellings. A puzzle is only kept when
//            exactly one of these fits its marks, and a typed guess must be one.
//   answers  common words (SCOWL sizes 10 and 20), Australian spelling, no
//            plurals or -ed/-er forms of shorter words, none on the block list.
//   clues    familiar words (sizes 10 to 35) the marked row is drawn from.
//
// A puzzle is one answer with up to three clue words. Each clue, marked
// against the answer, leaves that answer as the only word in `words`.

import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { markWord, RIGHT, ELSEWHERE } from '../src/games/oneword/oneWordLogic.js';

const lists = createRequire(import.meta.url)('wordlist-english');
const five = (xs) => xs.filter((w) => /^[a-z]{5}$/.test(w));
const sized = (prefix, sizes) => sizes.flatMap((s) => lists[`${prefix}/${s}`] || []);

const everyWord = new Set(Object.keys(lists).flatMap((k) => lists[k]).filter((w) => /^[a-z]+$/.test(w)));
const words = [...new Set(five([...everyWord]))].sort();

// Spellings Australia does not use: in the American list and not the Australian one.
const australian = new Set(lists['english/australian']);
const americanOnly = new Set(lists['english/american'].filter((w) => !australian.has(w)));

// Not for a family puzzle, as an answer or as a clue.
const BLOCK = new Set(`
  abuse arses bitch bimbo boobs booty busty butts chink cocks coons crack craps dicks dildo dykes
  fagot farts gipsy gooks hells homos horny kinky knobs kraut lezzy nazis negro panty penis
  pissy poofs porno porny pussy queer rapes raped randy semen sexed sexes shits sluts spics
  tarts titty turds twats vulva wanks whore willy wussy
  babes buxom damns enema fetus leper lynch nuder nudes obese puked pukes slave smuts spank
  teats thong vomit idiot bigot moron cocky dames gayer
  aftie aftos balds bundy glads golds guyed haled hared joyed kanga kylie onyas rares reals
  regos riced sades sames thous treed tubed viced weest whats whens
`.split(/\s+/).filter(Boolean));

// Answers that are names, abbreviations or not everyday words, found by reading the list.
const NOT_ANSWERS = new Set(`
  bible bigot debug eater goody idiot inter moron pends roman slave smith suing taker unset vomit
`.split(/\s+/).filter(Boolean));

/** A plural, a verb form or a comparison of a shorter word: "cards", "added", "older", "takes". */
function inflected(w) {
  const has = (s) => everyWord.has(s);
  if (w.endsWith('s') && !w.endsWith('ss') && has(w.slice(0, -1))) return true;
  if (w.endsWith('es') && has(w.slice(0, -2))) return true;
  if (w.endsWith('ed') && (has(w.slice(0, -2)) || has(w.slice(0, -1)))) return true;
  if (w.endsWith('ied') && has(`${w.slice(0, -3)}y`)) return true;
  if (w.endsWith('ies') && has(`${w.slice(0, -3)}y`)) return true;
  if (w.endsWith('er') && (has(w.slice(0, -2)) || has(w.slice(0, -1))) && w.length === 5 && has(`${w.slice(0, -2)}est`.replace(/e?est$/, 'est'))) return true;
  return false;
}

const common = new Set(five([...sized('english', [10, 20]), ...sized('english/australian', [10, 20])]));
const answers = [...common].filter((w) => !americanOnly.has(w) && !BLOCK.has(w) && !NOT_ANSWERS.has(w) && !inflected(w)).sort();
const answerSet = new Set(answers);

const clues = [...new Set(five([...sized('english', [10, 20, 35]), ...sized('english/australian', [10, 20, 35])]))]
  .filter((w) => !americanOnly.has(w) && !BLOCK.has(w))
  .sort();

// For each clue, group every word by the marks it would give. A group of one
// whose word is an answer is a puzzle.
const found = new Map(); // answer -> [{ clue, marks }]
for (const clue of clues) {
  const groups = new Map();
  for (const w of words) {
    const m = markWord(clue, w);
    const g = groups.get(m);
    if (g) g.push(w);
    else groups.set(m, [w]);
  }
  for (const [marks, g] of groups) {
    if (g.length !== 1 || g[0] === clue || !answerSet.has(g[0])) continue;
    if (!found.has(g[0])) found.set(g[0], []);
    found.get(g[0]).push({ clue, marks });
  }
}

const count = (marks, m) => [...marks].filter((x) => x === m).length;
// Four letters already in place leaves nothing to work out, so those clues are
// dropped. Fewer right-spot letters makes the better puzzle.
const worth = (c) => count(c.marks, RIGHT) <= 3;
const rank = (c) => count(c.marks, RIGHT) * 10 - count(c.marks, ELSEWHERE);

const PER_ANSWER = 3;
const puzzles = [];
for (const answer of answers) {
  const options = (found.get(answer) || []).filter(worth).sort((a, b) => rank(a) - rank(b) || (a.clue < b.clue ? -1 : 1));
  if (!options.length) continue;
  // Different first letters, so one answer's clues do not look alike.
  const picked = [];
  for (const o of options) {
    if (picked.length === PER_ANSWER) break;
    if (picked.some((p) => p.clue[0] === o.clue[0])) continue;
    picked.push(o);
  }
  puzzles.push([answer, ...picked.map((p) => p.clue)]);
}

const out = {
  _note: 'Built by scripts/build-one-word.mjs from the npm package wordlist-english. Do not edit by hand.',
  words: words.join(''),
  puzzles
};
writeFileSync(new URL('../src/data/oneWord.json', import.meta.url), `${JSON.stringify(out)}\n`);

const byGreens = [0, 0, 0, 0];
for (const [answer, ...cs] of puzzles) for (const c of cs) byGreens[count(markWord(c, answer), RIGHT)]++;
console.log(`words ${words.length} · answer words ${answers.length} · clue words ${clues.length}`);
console.log(`puzzles ${puzzles.length} (answers with no clue that leaves one word: ${answers.length - puzzles.length})`);
console.log(`clues by letters in the right spot: none ${byGreens[0]}, one ${byGreens[1]}, two ${byGreens[2]}, three ${byGreens[3]}`);
if (process.argv.includes('--list')) console.log(puzzles.map((p) => p[0]).join(' '));
