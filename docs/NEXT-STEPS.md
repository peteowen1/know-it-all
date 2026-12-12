# Know-It-All: next steps

Status as at 2026-12-12: live. The living queue. Each item is marked OPEN until
it ships or is dropped; delete it then (decisions worth keeping go in the commit
or PR). Started 2026-10-18. Standing notes on the data and builds (not tasks):
`docs/DATA-NOTES.md`. Older reviews: `REVIEW-2026-10-17.md`,
`PLAYTEST-2026-10-01.md`, `OVERNIGHT-2026-10-18.md`.
Latest full review, with the evidence for every item tagged (A1, S3...) below:
`docs/REVIEW-2026-12-12.md`.

## Needs Pete

- OPEN **Make `know-it-all.fyi` the main address?** (2026-12-08). Both
  addresses are live since #101 and Google sign-in works on both (OAuth client
  in Google Cloud project "My First Project", `crypto-ascent-361004`). Pete
  chose to keep both for now. Switching means a progress hand-over plus
  redirect from `quiz.peteowen.dev`, and moving `APP_ORIGIN`
  (`src/lib/syncConfig.js`), share links and `og:image` (`index.html`).
  Done when: Pete decides.
- OPEN **Leaderboards: first real use** (Pete, 2026-11-26). Clock on every
  game (#96, #97) and boards, friends and groups (#98, #99) are live, not yet
  used with two real accounts. Done when: Pete adds a friend from a second
  account. Then group member removal and the weekend quiz timer. Plan:
  `docs/plans/LEADERBOARDS.md`.

## Fix first (2026-12-12 review, section 1)

- IN REVIEW **Reset, leaderboard rules and counting bugs (A1 to A10)**:
  fixed on `dev` 2026-12-12, built to Pete's decisions (review section 7),
  waiting on review and Pete's yes to merge. What changed, and how each is
  checked, is in review section 8. Merging runs migration `0004`, which
  deletes any stored replay of a daily round (keeps each person's first).
- OPEN **Play the signed-in paths once on the live site after the merge**:
  Reset with a second device open, "Remove me from the leaderboards",
  "Delete my account" on a throwaway Google account, and the crash screen's
  clear. Node tests cover the server and the merge rules; nobody has played
  these signed in (Google sign-in does not run on a local server).
- OPEN **Answer mode is read live** (`src/games/nameyear/NameTheYear.jsx:122`):
  switching it in another game mid-round files a time under the wrong
  board. Small; held out of the A-items PR.

## Speed and upkeep (review sections 2 and 5)

- OPEN **Tests: 153 s to well under a minute (S1, S2)**: cache `normalise()`
  (`nameMatch.js:8`, 26.7 of 35 s in `test-odd-one.mjs`), run the files
  side by side. Done when: `npm test` is timed again and the number is here.
- OPEN **Fetch ahead (S3, Pete's call), then a small file for Famous first
  names (S4)**: after the home screen is idle, fetch the bank and today's daily
  games; build a names slice without `views`, `monthsInTop`, `known`
  (they stay in `famous.json`, the builders read them). Then decide whether
  splitting the bank (S5) is still needed. Done when: Daily five opens with no
  wait on a second visit and works offline unopened.
- OPEN **Housekeeping (S6, Q7)**: deploy the tested build instead of
  rebuilding; rewrite `README.md`; fix `index.html:53` and `launch.bat`;
  delete `scripts/patch-fourbyfour.mjs` and three dead CSS rules; npm names
  for the scripts the docs say to run; add a `CLAUDE.md`.
- OPEN **Registry owns a game; one `useRound` hook (Q1, Q2, Q3)**: before
  the next new game. Done when: adding a game is one registry entry plus its
  screen.

## UX and content (review sections 3, 4 and 6)

- OPEN **Quiz on a phone and keyboard (U1, U3, U4, U5)**: sticky Next bar,
  keys 1 to 4 and Enter, a live region for right or wrong, one name per
  action across games.
- OPEN **Content fixes (C1 to C6)**: `spt_046` and `pop_036` explanations,
  the moon counts (`sci_138` against `flashcardsExtra.js:389`), check about
  25 questions on 2026 events against live sources, `wl_068` before
  1 January 2027. Add a `checkedOn` date the validator can warn on.
- OPEN **Home screen length and Progress across games (U2, U6)**: 6,735 px
  tall at 390 px wide; Progress shows the quiz only.
- OPEN **New features, in order (F1 to F6)**: report a question, install
  prompt and reminder, Australian-only and unseen-only filters, revision for
  game misses, challenge link for daily games.
- OPEN **Check offline after one visit**: the service worker registers after
  the first page's files load (`index.html:82`), so a first visit may not be
  cached. Not confirmed; needs a browser test on the live site.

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
