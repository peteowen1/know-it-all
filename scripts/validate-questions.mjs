#!/usr/bin/env node
// Question-bank validator. Run with `npm run validate`.
//
// This exists because the bank it replaced shipped with the correct answer at
// option A for every single question, machine-generated template text in place
// of most explanations, and one recycled set of wrong answers reused across
// dozens of questions. Each of those is now a hard failure here.
//
// The data that had those faults was deleted in the same commit that added this
// file, so the specific counts are not checkable from the working tree — see
// commit 6dc4630 if you need the numbers.

import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { localDateKey } from '../src/lib/dates.js';
import { reviewChecks } from './lib/factChecks.mjs';
import { FLASHCARD_DECKS } from '../src/data/flashcardsData.js';
import { EXTRA_DECKS } from '../src/data/flashcardsExtra.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const QDIR = join(HERE, '..', 'src', 'data', 'questions');
const CHECKS = join(HERE, '..', 'src', 'data', 'factChecks.json');
const COUNTRIES_FILE = join(HERE, '..', 'src', 'data', 'countries.json');

// Stem-vs-distractor category guards: catches giveaway options that do not
// satisfy the category named in the question (e.g. non-capitals on "Which
// Scandinavian capital?", moons on "Which planet?", non-presidents on "Which
// US president?").
const rawCountries = JSON.parse(readFileSync(COUNTRIES_FILE, 'utf8'));
const countryRows = Array.isArray(rawCountries) ? rawCountries : Object.values(rawCountries).flat();
const VALID_CAPITALS = new Set([
  ...countryRows.flatMap((c) => {
    if (!c || typeof c !== 'object') return [];
    const cap = c.capital || c.capitals;
    return (Array.isArray(cap) ? cap : [cap]).filter(Boolean).map((x) => String(x).toLowerCase());
  }),
  'edinburgh', 'cardiff', 'belfast', 'melbourne', 'sydney', 'brisbane', 'perth', 'adelaide', 'hobart', 'darwin', 'canberra',
  'washington, dc', 'washington, d.c.', 'washington dc', 'bogotá', 'bogota', 'brasília', 'brasilia',
  'sri jayawardenepura kotte', 'la paz', 'sucre', 'chișinău', 'chisinau', 'asunción', 'asuncion', 'lomé', 'lome',
  'richmond', 'annapolis', 'harrisburg', 'winnipeg', 'victoria', 'edmonton', 'yellowknife', 'iqaluit', 'regina', 'whitehorse',
  'ottawa', 'toronto', 'quebec city', 'halifax', 'fredericton', 'charlottetown', "st john's", 'st petersburg', 'kyoto',
  'constantinople', 'thebes', 'memphis', 'cusco', 'tenochtitlan', 'carthage', 'bonn', 'rio de janeiro', 'karachi', 'lagos',
  'yangon', 'almaty', 'tel aviv', 'jerusalem', 'hong kong', 'macau', 'nuuk', 'torshavn',
]);
const VALID_PLANETS = new Set(['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']);
const VALID_CONTINENTS = new Set(['africa', 'antarctica', 'asia', 'australia', 'oceania', 'europe', 'north america', 'south america']);
const VALID_OCEANS = new Set(['pacific ocean', 'atlantic ocean', 'indian ocean', 'southern ocean', 'arctic ocean', 'pacific', 'atlantic', 'indian', 'southern', 'arctic']);
const VALID_AUS_STATES = new Set(['new south wales', 'victoria', 'queensland', 'south australia', 'western australia', 'tasmania']);
const VALID_US_STATES = new Set(['alabama','alaska','arizona','arkansas','california','colorado','connecticut','delaware','florida','georgia','hawaii','idaho','illinois','indiana','iowa','kansas','kentucky','louisiana','maine','maryland','massachusetts','michigan','minnesota','mississippi','missouri','montana','nebraska','nevada','new hampshire','new jersey','new mexico','new york','north carolina','north dakota','ohio','oklahoma','oregon','pennsylvania','rhode island','south carolina','south dakota','tennessee','texas','utah','vermont','virginia','washington','west virginia','wisconsin','wyoming']);
const VALID_AUS_PMS = new Set(['edmund barton','alfred deakin','chris watson','george reid','andrew fisher','joseph cook','billy hughes','william morris hughes','stanley bruce','james scullin','joseph lyons','earle page','robert menzies','arthur fadden','john curtin','frank forde','ben chifley','harold holt','john mcewen','john gorton','william mcmahon','gough whitlam','malcolm fraser','bob hawke','paul keating','john howard','kevin rudd','julia gillard','tony abbott','malcolm turnbull','scott morrison','anthony albanese']);
const VALID_US_PRES = new Set(['george washington','john adams','thomas jefferson','james madison','james monroe','john quincy adams','andrew jackson','martin van buren','william henry harrison','john tyler','james k. polk','james polk','zachary taylor','millard fillmore','franklin pierce','james buchanan','abraham lincoln','andrew johnson','ulysses s. grant','ulysses grant','rutherford b. hayes','james a. garfield','james garfield','chester a. arthur','chester arthur','grover cleveland','benjamin harrison','william mckinley','theodore roosevelt','teddy roosevelt','william howard taft','woodrow wilson','warren g. harding','warren harding','calvin coolidge','herbert hoover','franklin d. roosevelt','franklin roosevelt','fdr','harry s. truman','harry truman','dwight d. eisenhower','dwight eisenhower','john f. kennedy','john kennedy','jfk','lyndon b. johnson','lyndon johnson','lbj','richard nixon','gerald ford','jimmy carter','ronald reagan','george h. w. bush','george h.w. bush','george bush','bill clinton','george w. bush','barack obama','donald trump','joe biden','joseph biden']);

const STEM_CATEGORY_GUARDS = [
  {
    name: 'capital',
    test: (s) => /\bwhich\s+(?:[A-Za-z-]+\s+){0,3}capital\b/i.test(s) && !/state capital|provincial capital|ancient capital|former capital|capital of\b/i.test(s),
    set: VALID_CAPITALS,
  },
  {
    name: 'planet',
    test: (s) => /\bwhich\s+(?:[A-Za-z-]+\s+){0,2}planet\b/i.test(s) && !/dwarf planet|exoplanet|fictional planet|planet's|planet in Star Wars/i.test(s),
    set: VALID_PLANETS,
  },
  {
    name: 'continent',
    test: (s) => /\bwhich\s+(?:[A-Za-z-]+\s+){0,2}continent\b/i.test(s) && !/continent's/i.test(s),
    set: VALID_CONTINENTS,
  },
  {
    name: 'ocean',
    test: (s) => /\bwhich\s+(?:[A-Za-z-]+\s+){0,2}ocean\b/i.test(s) && !/ocean's/i.test(s),
    set: VALID_OCEANS,
  },
  {
    name: 'Australian state',
    test: (s) => /\bwhich\s+Australian\s+state\b/i.test(s) && !/state or territory/i.test(s),
    set: VALID_AUS_STATES,
  },
  {
    name: 'US state',
    test: (s) => /\bwhich\s+(?:US|U\.S\.|American)\s+state\b/i.test(s),
    set: VALID_US_STATES,
  },
  {
    name: 'Australian prime minister',
    test: (s) => /\bwhich\s+Australian\s+prime\s+minister\b/i.test(s),
    set: VALID_AUS_PMS,
  },
  {
    name: 'US president',
    test: (s) => /\bwhich\s+(?:US|U\.S\.|American)\s+president\b/i.test(s),
    set: VALID_US_PRES,
  },
];

const VALID_CATEGORIES = [
  'aus_history', 'geography', 'science', 'arts_lit',
  'language', 'mythology', 'sports', 'pop_culture',
  'food_drink', 'world_leaders'
];
const VALID_DIFFICULTIES = ['easy', 'medium', 'hard'];

// Phrases that only ever appear in machine-generated filler.
const TEMPLATE_PHRASES = [
  'is the primary answer associated with',
  'is the official capital city and seat of government',
  'Trivia Focus:',
  'Remember **',
  'is the correct answer',
  'This is a well-known fact',
  'associated with this question',
  'is recognized as:',
  'is the answer to this question'
];

const MIN_EXPLANATION_WORDS = 12;
const MIN_HOOK_WORDS = 4;
const TARGET_TOTAL = 1000;

// Answer-length cue (report only, never an error): an answer at least this many
// times the mean distractor length is flagged as a warning.
const LENGTH_RATIO_WARN = 2;
let lengthChecked = 0;
let answerLongest = 0;
let answerShortest = 0;

const errors = [];
const warnings = [];
const fail = (id, msg) => errors.push(`${id}: ${msg}`);
const warn = (id, msg) => warnings.push(`${id}: ${msg}`);

const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
const normStem = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// ---------------------------------------------------------------- load
const files = readdirSync(QDIR).filter((f) => f.endsWith('.json')).sort();
const all = [];
for (const file of files) {
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(join(QDIR, file), 'utf8'));
  } catch (e) {
    fail(file, `not valid JSON — ${e.message}`);
    continue;
  }
  if (!Array.isArray(parsed)) {
    fail(file, 'top level must be an array');
    continue;
  }
  parsed.forEach((q, i) => all.push({ ...q, __file: file, __index: i }));
}

// ---------------------------------------------------------------- per question
const seenIds = new Map();
const seenStems = new Map();
const distractorSets = new Map();

for (const q of all) {
  const id = q.id || `${q.__file}[${q.__index}]`;

  for (const field of ['id', 'category', 'difficulty', 'question', 'answer', 'explanation', 'hook']) {
    if (typeof q[field] !== 'string' || !q[field].trim()) fail(id, `missing or empty "${field}"`);
  }
  if (!VALID_CATEGORIES.includes(q.category)) fail(id, `unknown category "${q.category}"`);
  if (!VALID_DIFFICULTIES.includes(q.difficulty)) fail(id, `unknown difficulty "${q.difficulty}"`);

  // Distractors
  if (!Array.isArray(q.distractors) || q.distractors.length !== 3) {
    fail(id, `needs exactly 3 distractors, got ${q.distractors?.length ?? 'none'}`);
  } else {
    const opts = [q.answer, ...q.distractors].map((o) => String(o).trim().toLowerCase());
    if (new Set(opts).size !== 4) fail(id, 'answer and distractors are not all distinct');
    if (q.distractors.some((d) => typeof d !== 'string' || !d.trim())) {
      fail(id, 'a distractor is empty or not a string');
    }
    // A distractor much longer than the others gives the answer away, and so
    // does an answer that is the longest option — a classic tell.
    const lens = [q.answer, ...q.distractors].map((o) => String(o).length);
    if (lens[0] > Math.max(...lens.slice(1)) * 2.2 && lens[0] > 24) {
      warn(id, 'correct answer is much longer than every distractor (giveaway)');
    }
    // Report-only length cue: how often the answer is (jointly) the longest or
    // shortest option, and which answers dwarf the average wrong answer.
    const distLens = lens.slice(1);
    const meanDist = distLens.reduce((a, b) => a + b, 0) / distLens.length;
    lengthChecked += 1;
    if (lens[0] >= Math.max(...distLens)) answerLongest += 1;
    if (lens[0] <= Math.min(...distLens)) answerShortest += 1;
    if (lens[0] >= LENGTH_RATIO_WARN * meanDist) {
      warn(id, `answer is ${(lens[0] / meanDist).toFixed(1)}x the mean distractor length (length cue)`);
    }
    const key = [...q.distractors].map((d) => d.toLowerCase()).sort().join('|');
    distractorSets.set(key, [...(distractorSets.get(key) || []), id]);
  }

  // Question shape
  if (q.question && !q.question.trim().endsWith('?')) fail(id, 'question does not end in "?"');
  if (q.question && /^What is:|'\?\?|\?\?/.test(q.question)) fail(id, 'malformed template-shaped stem');
  if (q.question && words(q.question) < 5) fail(id, 'question stem is suspiciously short');

  // Visual / letter-inspection MCQ traps: questions solved just by looking at
  // the letters of the four printed options ("contains none of the letters",
  // "ends in the letters", "each of the five vowels", "breaks the spelling
  // rule") work spoken aloud, not as multiple choice.
  if (
    q.question &&
    /\b(contains?\s+(none|no|each|all)\s+of\s+the\s+(five\s+)?(letters?|vowels?)|ends?\s+in\s+the\s+letters?|breaks?\s+the\s+spelling\s+rule|alternates?\s+consonants?\s+and\s+vowels?)\b/i.test(
      q.question
    )
  ) {
    fail(id, 'visual/letter-inspection giveaway — broken as multiple choice');
  }

  // Verbatim answer leaked inside the question stem (whole word, 4+ letters).
  if (q.question && q.answer && Array.isArray(q.distractors)) {
    const bareAns = q.answer.replace(/^(the|an?)\s+/i, '').trim();
    if (bareAns.length >= 4 && !/^\d+$/.test(bareAns)) {
      const esc = bareAns.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const reAns = new RegExp(`\\b${esc}\\b`, 'i');
      if (reAns.test(q.question) && q.distractors.every((d) => !reAns.test(d))) {
        fail(id, `answer "${q.answer}" appears verbatim in the question stem`);
      }
    }
  }

  // Explanation + hook must be real writing, and must not merely restate.
  for (const [field, min] of [['explanation', MIN_EXPLANATION_WORDS], ['hook', MIN_HOOK_WORDS]]) {
    const v = q[field];
    // Deliberately a failure rather than a `continue`. The required-field loop
    // above already rejects a non-string here, so this is unreachable today —
    // but skipping instead of failing would make the template-phrase and length
    // checks silently depend on that other loop never being edited. This script
    // is the only thing standing between a bad edit and shipping filler text,
    // so it must not rely on a second piece of code staying in sync.
    if (typeof v !== 'string') {
      fail(id, `${field} is not a string, so it could not be checked`);
      continue;
    }
    for (const phrase of TEMPLATE_PHRASES) {
      if (v.includes(phrase)) fail(id, `${field} contains template phrase "${phrase}"`);
    }
    if (words(v) < min) fail(id, `${field} is too short (${words(v)} words, need ${min}+)`);
    if (q.question && normStem(v).includes(normStem(q.question).slice(0, 40))) {
      fail(id, `${field} just restates the question`);
    }
  }
  // An explanation that is only the answer echoed back teaches nothing.
  if (q.explanation && q.answer && normStem(q.explanation) === normStem(q.answer)) {
    fail(id, 'explanation is just the answer');
  }

  // Uniqueness
  if (q.id) {
    if (seenIds.has(q.id)) fail(q.id, `duplicate id (also in ${seenIds.get(q.id)})`);
    else seenIds.set(q.id, q.__file);
  }
  if (q.question) {
    const stem = normStem(q.question);
    if (seenStems.has(stem)) fail(id, `duplicate question stem (also ${seenStems.get(stem)})`);
    else seenStems.set(stem, id);

    // Stem-vs-distractor category guard (only fires when the answer itself
    // belongs to the category, so non-matching questions never false-positive).
    const normEnt = (x) => String(x || '').toLowerCase().replace(/^the\s+/, '').trim();
    for (const guard of STEM_CATEGORY_GUARDS) {
      if (guard.test(q.question) && guard.set.has(normEnt(q.answer))) {
        const bad = (q.distractors || []).filter((d) => !guard.set.has(normEnt(d)));
        if (bad.length) {
          fail(id, `stem asks for a ${guard.name}, but distractor(s) [${bad.join(', ')}] do not fit`);
        }
      }
    }
  }
}

// ---------------------------------------------------------------- bank-wide
// Two questions legitimately sharing three plausible wrong answers is fine and
// happens naturally — "Adelaide / Perth / Sydney" suits any number of distinct
// city questions. Piling many questions onto one set is not fine: that is how
// the previous bank ended up with the same three wrong answers under dozens of
// questions, making the right one guessable without knowing anything.
//
// So this checks two different things. Per-set depth catches one set being
// leaned on. The bank-wide share catches the subtler regression a per-set
// threshold would miss entirely: a generator recycling sets two at a time
// across many different combinations never trips any single set's limit, but
// drives the overall proportion of duplicated sets up.
let questionsInSharedSets = 0;
for (const [key, ids] of distractorSets) {
  if (ids.length >= 2) questionsInSharedSets += ids.length;
  if (ids.length > 3) {
    fail(ids[0], `distractor set reused by ${ids.length} questions [${key}] — recycled wrong answers`);
  } else if (ids.length === 3) {
    warn(ids[0], `distractor set reused 3x [${key}]`);
  }
}

const MAX_SHARED_SHARE = 0.08;
const sharedShare = all.length ? questionsInSharedSets / all.length : 0;
if (sharedShare > MAX_SHARED_SHARE) {
  fail(
    'bank',
    `${questionsInSharedSets} of ${all.length} questions (${(sharedShare * 100).toFixed(1)}%) ` +
      `share a distractor set with another question, above the ${MAX_SHARED_SHARE * 100}% ceiling ` +
      '— wrong answers are being recycled'
  );
}

// Same correct answer appearing over and over is a content smell.
const answerCounts = new Map();
for (const q of all) {
  if (!q.answer) continue;
  const k = q.answer.toLowerCase();
  answerCounts.set(k, (answerCounts.get(k) || 0) + 1);
}
for (const [ans, n] of answerCounts) {
  if (n > 4) warn('bank', `answer "${ans}" is correct for ${n} questions`);
}

// Coverage
const byCat = {};
const byDiff = {};
for (const q of all) {
  byCat[q.category] = (byCat[q.category] || 0) + 1;
  byDiff[q.difficulty] = (byDiff[q.difficulty] || 0) + 1;
}
if (all.length < TARGET_TOTAL) fail('bank', `only ${all.length} questions, need ${TARGET_TOTAL}+`);
for (const c of VALID_CATEGORIES) {
  if ((byCat[c] || 0) < 100) fail('bank', `category "${c}" has only ${byCat[c] || 0} questions (need 100+)`);
}
for (const d of VALID_DIFFICULTIES) {
  const share = (byDiff[d] || 0) / (all.length || 1);
  if (share < 0.15) fail('bank', `difficulty "${d}" is only ${(share * 100).toFixed(1)}% of the bank (need 15%+)`);
}

// ---------------------------------------------------------------- dated facts
// A mistake in the list (bad date, id that no longer exists) fails. A check
// that has gone stale only warns: it happens with time, not with an edit, and
// must not stop a deploy on a date.
let factsDue = [];
let factCount = 0;
try {
  const checks = JSON.parse(readFileSync(CHECKS, 'utf8'));
  factCount = Object.keys(checks).length;
  const known = new Set([
    ...all.map((q) => q.id),
    ...[...FLASHCARD_DECKS, ...EXTRA_DECKS].map((d) => `flashcards:${d.id}`),
  ]);
  const review = reviewChecks(checks, localDateKey(), known);
  for (const f of review.faults) fail(`factChecks.json ${f.key}`, f.reasons.join('; '));
  factsDue = review.due;
} catch (e) {
  fail('factChecks.json', `could not be read: ${e.message}`);
}

// ---------------------------------------------------------------- report
console.log(`\nQuestion bank: ${all.length} questions across ${files.length} files`);
console.log('  by category:  ' + VALID_CATEGORIES.map((c) => `${c}=${byCat[c] || 0}`).join('  '));
console.log('  by difficulty: ' + VALID_DIFFICULTIES.map((d) => `${d}=${byDiff[d] || 0}`).join('  '));
console.log(
  `  distractor reuse: ${questionsInSharedSets} questions share a set with another ` +
    `(${(sharedShare * 100).toFixed(1)}%, ceiling ${MAX_SHARED_SHARE * 100}%)`
);
const pct = (n) => `${((n / (lengthChecked || 1)) * 100).toFixed(1)}%`;
console.log(
  `  answer length: longest (or tied) in ${answerLongest} of ${lengthChecked} (${pct(answerLongest)}), ` +
    `shortest (or tied) in ${answerShortest} (${pct(answerShortest)}); a flat 25% each would be ideal`
);

if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.slice(0, 40).forEach((w) => console.log('  ! ' + w));
  if (warnings.length > 40) console.log(`  ... and ${warnings.length - 40} more`);
}

// Its own block, after the capped warning list, so it is never cut off.
console.log(`\nDated facts: ${factCount} tracked in src/data/factChecks.json, ${factsDue.length} due for a check`);
for (const d of factsDue) {
  console.log(`  ! ${d.key}: ${d.reasons.join('; ')}${d.note ? ` (${d.note})` : ''}`);
}

if (errors.length) {
  console.error(`\nFAILED — ${errors.length} error(s):`);
  errors.slice(0, 60).forEach((e) => console.error('  x ' + e));
  if (errors.length > 60) console.error(`  ... and ${errors.length - 60} more`);
  process.exit(1);
}

console.log('\nOK — bank is valid.\n');
