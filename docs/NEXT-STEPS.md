# Know-It-All: next steps

Status as at 2026-12-06: live. The living queue. Each item is marked OPEN until
it ships or is dropped; delete it then (decisions worth keeping go in the commit
or PR). Started 2026-10-18. Standing notes on the data and builds (not tasks):
`docs/DATA-NOTES.md`. Older reviews: `REVIEW-2026-10-17.md`,
`PLAYTEST-2026-10-01.md`, `OVERNIGHT-2026-10-18.md`.

## Needs Pete

- OPEN **Buy `know-it-all.fyi`** (2026-12-06): picked at Cloudflare Registrar,
  $5.20 a year. Done when: Pete has paid. Then a session adds it to `routes` in
  `wrangler.toml` beside `quiz.peteowen.dev` and ships it with the link
  previews below.
- OPEN **Leaderboards: first real use** (Pete, 2026-11-26). Clock on every
  game (#96, #97) and boards, friends and groups (#98, #99) are live, not yet
  used with two real accounts. Done when: Pete adds a friend from a second
  account. Then group member removal and the weekend quiz timer. Plan:
  `docs/plans/LEADERBOARDS.md`.

## In flight

- OPEN **Link previews and a sync guard, on `dev`, not shipped** (2026-12-06):
  a picture for pasted links (`public/og-image.png`, drawn by
  `scripts/build-og-image.mjs`) and a guard so a server key the app no longer
  syncs is never sent as a deletion. Done when: reviewed and merged in one PR
  with the domain change. Each screen still shares one preview; a title per
  screen would need the Worker to rewrite the page.

## Build

- OPEN **Map: 40 small countries left out** (2026-11-26): Find it on the
  map asks only countries at least 8 px across at 360 px wide
  (`MIN_TAP_PX` in `scripts/build-world-map.mjs`). `npm run data:map` prints
  the list: microstates, most island nations, plus Sri Lanka, Taiwan,
  Singapore, Cyprus, Luxembourg. A zoomed South and East Asia view would add
  Sri Lanka and Taiwan; islands need a different way to ask (a dot to tap,
  or pinch zoom). Done when: Sri Lanka and Taiwan can be asked.

## Fix (small, from the 2026-11-25 full review)

- OPEN **Sync clashes: rare cases left** (after the 2026-11-25 clash fix).
  A refused push merges progress, done-today and counted marks; other keys
  (rounds, settings, `word_play_history`) keep this device's copy, so a word
  history built on both devices keeps only one side. More than 10 different
  unsent values for one key while offline evicts a lost write's entry
  (kv_writes), so that batch can be added twice. And a second open tab is not
  remounted when the first tab merges a clash (the storage listener watches
  only kia_sync), so it can save its stale in-memory copy back. Each needs the
  clash plus a second coincidence. Done when: each has a test and a fix, or is
  dropped as too rare.
- OPEN **Progress page still counts removed Vault questions**: the Vault tab
  and drills now skip ids no longer in the bank (2026-11-25), but
  `AnalyticsDashboard` "N tracked in the vault" uses App's `vaultSummary`,
  which cannot see the bank until it loads. Small; prune only once every
  device runs a bundle with the same bank, or a stale tab deletes new ids.
  Done when: the count matches the Vault tab.
- OPEN **Account switch backup has no restore button**: signing in as a
  different account keeps what was played here while signed out in
  `kia_switched_from` (2026-11-26), one slot, readable only in devtools.
  Parked until someone shares a device; then add a "bring back" option.
