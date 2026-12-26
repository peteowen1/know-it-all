// Pure logic for What Comes 4th? (Only Connect-style sequence game).
import { hashString, makeRng, shuffle } from '../../lib/rng.js';

export const SEQ_ROUNDS = 5;
export const SEQ_CLUES = 3;
const POINTS_BY_CLUE = { 1: 5, 2: 3, 3: 2 };

/** Points for calling the 4th item after seeing 1, 2 or 3 clues: 5, 3, 2. */
export const sequencePoints = (shown) => POINTS_BY_CLUE[shown] ?? 0;

export function buildSequenceRounds(pool, { seed = Date.now(), count = SEQ_ROUNDS } = {}) {
  const rng = makeRng(hashString(`sequence:${seed}`));
  const picked = [];
  const usedKinds = [];
  for (const item of shuffle(pool, rng)) {
    if (picked.length === count) break;
    if (usedKinds.includes(item.kind) && new Set(usedKinds).size < 4) continue;
    const options = shuffle([item.answer, ...item.decoys.slice(0, 3)], rng);
    picked.push({
      id: item.id,
      kind: item.kind,
      clues: item.clues,
      answer: item.answer,
      rule: item.rule,
      options,
      correctIndex: options.indexOf(item.answer)
    });
    usedKinds.push(item.kind);
  }
  return picked;
}
