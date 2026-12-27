// Pure logic for Who am I: a famous person in three clues, vague to plain
// (what they are, the year they were born, their best-known works), then four
// names to choose from. Built from the Famous first names data
// (src/data/famous.json). No React, no JSON import: scripts/test-who-am-i.mjs
// runs it on the real file.

import { makeRng, hashString, shuffle } from '../../lib/rng.js';
import { normalise, matchGuess, editDistance } from '../names/nameMatch.js';

export const ROUNDS = 5;
export const RUNGS = 4; // three clues, then the options

/** A birth year as shown: 1962, or "83 BC" for a negative (BC) year. */
export const yearText = (y) => (y < 0 ? `${-y} BC` : String(y));

/** Points for getting it on rung 1..4: 4, 3, 2, 1. */
export const whoPoints = (rung) => Math.max(0, RUNGS + 1 - rung);

// Only each board's best-known people: the fifteen Famous first names shows.
const TOP = 15;

/**
 * What they are known for, with the years taken out (those are the second
 * clue) and any word of their own name blanked: "American actor and film
 * producer (born 1962)" becomes "American actor and film producer".
 */
export function knownFor(person, first) {
  const nameWords = new Set(normalise(`${first} ${person.rest}`).split(' ').filter((w) => w.length > 2));
  return person.description
    // Bracketed years anywhere: "Belgian chemist (1863–1944); inventor of
    // Bakelite", "Roman politician and general (83–30 BC)".
    .replace(/\s*\([^)]*\d[^)]*\)/g, '')
    .replace(/[\p{L}'-]+/gu, (w) => (nameWords.has(normalise(w)) ? '…' : w))
    .trim();
}

/** A person makes a fair round: a description worth reading, a birth year and known works. */
// Blanking a monarch's name can leave nothing to go on ("… … … from 1745 to
// 1765" for Francis I, Holy Roman Emperor), so a clue with more than one
// blank, or under a dozen real letters, is skipped. So is a clue that already
// holds the birth year, the second clue: Ivan VI was emperor 'from 1740 to
// 1741', the year he was born.
// The works clue ("Starred in Titanic and Inception", from
// scripts/lib/famousWorks.mjs) is the one that tells four people with the
// same first name apart, so a person without one is never the answer.
const usable = (person, first) => {
  const clue = knownFor(person, first);
  return person.known && person.born && !clue.includes(String(person.born)) && (clue.match(/…/g) || []).length <= 1 && clue.replace(/[^\p{L}]/gu, '').length >= 12;
};

/**
 * `count` rounds from different first names. Each: the person, their first
 * name and clues, and four full names to choose from (the person and three
 * others with the same first name, so the last clue does not give it away).
 */
export function buildWhoRounds(names, { seed = Date.now(), count = ROUNDS } = {}) {
  const rand = makeRng(hashString(`whoami:${seed}`));
  const rounds = [];
  for (const board of shuffle(names, rand)) {
    if (rounds.length === count) break;
    const first = board.spellings ? board.spellings[0] : board.first;
    const top = board.people.slice(0, TOP);
    const candidates = shuffle(top.filter((p) => usable(p, p.first || first)), rand);
    const person = candidates[0];
    if (!person) continue;
    // Two different people can share a name (two Graham Greenes): each option
    // must read differently, so only one name per option.
    const seen = new Set([normalise(person.name)]);
    // A decoy born the same year could fit every clue (Sara Gilbert and Sara
    // Ramirez: both American actresses born in 1975), so none is.
    const others = shuffle(top.filter((p) => p.id !== person.id && p.born !== person.born), rand)
      .filter((p) => !seen.has(normalise(p.name)) && seen.add(normalise(p.name)))
      .slice(0, 3);
    if (others.length < 3) continue;
    const picked = shuffle([person, ...others], rand);
    const options = picked.map((p) => p.name);
    rounds.push({
      id: person.id,
      name: person.name,
      first: person.first || first,
      // Every spelling on a merged board, so "Mohamed Ali" counts for Muhammad Ali.
      spellings: board.spellings || [board.first],
      knownFor: knownFor(person, person.first || first),
      born: person.born,
      known: person.known,
      description: person.description,
      options,
      // Who each option is: two people can share a name (two Brian Coxes).
      optionIds: picked.map((p) => p.id),
      answerIndex: options.indexOf(person.name)
    });
  }
  return rounds;
}

/**
 * `count` curated Good Weekend-style Who am I rounds: three progressive clues
 * (hook -> milestone -> signature) plus four plausible same-field/same-era names.
 */
export function buildCuratedWhoRounds(profiles, { seed = Date.now(), count = ROUNDS } = {}) {
  const rand = makeRng(hashString(`whoami:curated:${seed}`));
  return shuffle(profiles, rand)
    .slice(0, count)
    .map((p) => {
      const options = shuffle([p.name, ...p.decoys], rand);
      const parts = p.name.split(/\s+/);
      return {
        id: p.id,
        name: p.name,
        first: parts[0],
        aliases: p.aliases || [],
        clues: p.clues,
        options,
        answerIndex: options.indexOf(p.name)
      };
    });
}

/**
 * Is a typed guess this round's person? Full name, surname alone ("Cruise"),
 * optional nicknames/aliases, and small typos from five letters.
 */
export function guessIsRight(guess, round) {
  const g = normalise(guess);
  if (!g) return false;
  const full = normalise(round.name);
  if (g === full) return true;
  if (full.length >= 5 && editDistance(g, full) <= (full.length >= 8 ? 2 : 1)) return true;
  if (Array.isArray(round.aliases)) {
    for (const a of round.aliases) {
      if (g === normalise(a)) return true;
    }
  }
  const rest = round.name.slice((round.first || '').length).trim();
  if (rest) {
    const person = { id: round.id, rest, first: round.first, views: 0 };
    const hit = matchGuess(guess, round.spellings || round.first, [person]);
    if (hit) return true;
  }
  return false;
}
