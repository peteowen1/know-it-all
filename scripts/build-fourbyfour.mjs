#!/usr/bin/env node
// Builds src/data/fourbyfour.json from our handcrafted NYT Connections / Only Connect
// style boards (scripts/lib/curatedFourByFourA.mjs and curatedFourByFourB.mjs).
// Run with `npm run data:fourbyfour`.

import { CURATED_FBF_A } from './lib/curatedFourByFourA.mjs';
import { CURATED_FBF_B } from './lib/curatedFourByFourB.mjs';
import { loadSources, buildGroups, countryLookup, findOverlaps, indexByLabel, norm, MAX_PUZZLES_PER_ITEM, MAX_PUZZLES_PER_LABEL } from './lib/fbfGroups.mjs';
import { writeData } from './lib/output.mjs';

const puzzles = [...CURATED_FBF_A, ...CURATED_FBF_B].map((p) => ({
  groups: [...p.groups]
    .sort((a, b) => a.level - b.level)
    .map((g) => ({ label: g.label, level: g.level, items: [...g.items], ...(g.hides ? { hides: g.hides } : {}) })),
  ...(p.decoy ? { decoy: p.decoy } : {}),
  ...(p.trap ? { trap: p.trap } : {})
}));

// Enforce every invariant the test suite checks.
if (puzzles.length < 100) throw new Error(`too few puzzles: ${puzzles.length}`);
const itemUse = new Map();
const labelUse = new Map();
for (const [i, p] of puzzles.entries()) {
  if (p.groups.length !== 4) throw new Error(`puzzle ${i}: expected 4 groups`);
  const tiles = p.groups.flatMap((g) => g.items.map(norm));
  if (new Set(tiles).size !== 16) throw new Error(`puzzle ${i}: duplicate tile`);
  const levels = p.groups.map((g) => g.level);
  if (levels.join(',') !== '1,2,3,4') throw new Error(`puzzle ${i}: levels ${levels.join(',')}`);
  for (const g of p.groups) {
    if (g.items.length !== 4) throw new Error(`puzzle ${i} (${g.label}): expected 4 items`);
    labelUse.set(g.label, (labelUse.get(g.label) || 0) + 1);
    for (const t of g.items) itemUse.set(t.toLowerCase(), (itemUse.get(t.toLowerCase()) || 0) + 1);
  }
}
const overItems = [...itemUse.entries()].filter(([, n]) => n > MAX_PUZZLES_PER_ITEM);
if (overItems.length) throw new Error(`tiles over reuse cap (${MAX_PUZZLES_PER_ITEM}): ${JSON.stringify(overItems)}`);
const overLabels = [...labelUse.entries()].filter(([, n]) => n > MAX_PUZZLES_PER_LABEL);
if (overLabels.length) throw new Error(`labels over reuse cap (${MAX_PUZZLES_PER_LABEL}): ${JSON.stringify(overLabels)}`);

const src = loadSources();
const byLabel = indexByLabel(buildGroups(src));
const lookup = countryLookup(src.countries);
const bad = puzzles.map((p, i) => [i, findOverlaps(p, byLabel, lookup)]).filter(([, h]) => h.length);
if (bad.length) throw new Error(`puzzle ${bad[0][0]} overlaps built-in group: ${JSON.stringify(bad[0][1][0])}`);

console.log(`handcrafted fourbyfour puzzles: ${puzzles.length}`);
console.log(`unique tiles: ${itemUse.size}; unique group labels: ${labelUse.size}`);
writeData('fourbyfour.json', { puzzles });
