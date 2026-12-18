# Know-It-All: next steps

Status as at 2026-12-12: live. The living queue. Each item is marked OPEN until
it ships or is dropped; delete it then (decisions worth keeping go in the commit
or PR). Started 2026-10-18. Standing notes on the data and builds (not tasks):
`docs/DATA-NOTES.md`. Older reviews, all in `docs/`:
`REVIEW-2026-10-17.md`, `PLAYTEST-2026-10-01.md`, `OVERNIGHT-2026-10-18.md`.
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

- DONE 2026-12-12 **Reset, leaderboard rules and counting bugs (A1 to A10)**:
  shipped in #102, deployed with migrations `0004` and `0005`. What changed
  and how each is checked: review section 8.
- OPEN **Play the signed-in paths once on the live site** (#102 is live):
  Reset with a second device open, "Remove me from the leaderboards",
  "Delete my account" on a throwaway Google account, and the crash screen's
  clear. Node tests cover the server and the merge rules; nobody has played
  these signed in (Google sign-in does not run on a local server).

## Speed and upkeep (review sections 2 and 5)

- OPEN **Fetch ahead (S3, Pete's call), then a small file for Famous first
  names (S4)**: after the home screen is idle, fetch the bank and today's daily
  games; build a names slice without `views`, `monthsInTop`, `known`
  (they stay in `famous.json`, the builders read them). Then decide whether
  splitting the bank (S5) is still needed. Done when: Daily five opens with no
  wait on a second visit and works offline unopened.
- OPEN **Registry owns a game; one `useRound` hook (Q1, Q2, Q3)**: before
  the next new game. Done when: adding a game is one registry entry plus its
  screen.

## UX and content (review sections 3, 4 and 6)

- OPEN **Answer keys not yet tried everywhere**: the quiz and the Vault
  answer to 1 to 4 and A to D (`src/components/QuizOptions.jsx`), and since
  2026-12-14 so does every game that shows lettered options (`OptionGrid`
  in `src/games/shared/Play.jsx`, A to H in Word play). Played with keys on
  a local server: Odd one out, Word play, Twin flags (no letters, so no
  keys). Not played with keys: the other games, and the Vault's practice
  pane. No screen reader has read the quiz's right-or-wrong line, and the
  games have no such line. Word play's Check button still needs the mouse
  or Tab.
- OPEN **Name the next UN Secretary-General in `wl_068`** (from 1 January
  2027): none had been appointed by 13 December 2026. `npm run validate`
  lists it as due from that day. Then move its `staleAfter` in
  `src/data/factChecks.json`.
- OPEN **Progress across games (U6)**: Progress shows the quiz only. Needs
  a dated play log in `gameStats` first (F6). The other half of this item,
  the home screen's length (U2), was done on 2026-12-14: on a phone each
  game is one row, and the page went from 6,345 px to 3,127 px at 390 px
  wide. A Continue row for rounds started and not finished followed on
  2026-12-16 (`src/lib/unfinished.js`); it leaves out the revision and
  challenge rounds, an earlier day's daily round, and the flashcard decks.
  Played on a local server: Flags, Odd one out, Who's older; the other
  games' tests are covered by `scripts/test-logic.mjs` on made-up saved
  rounds, not by play. Still open from U2: no pinned or recent games.
- OPEN **New features, in order (F1 to F6)**: report a question, install
  prompt and reminder, Australian-only and unseen-only filters, revision for
  game misses, challenge link for daily games.
- OPEN **Check offline after one visit**: the service worker registers after
  the first page's files load (`index.html:82`), so a first visit may not be
  cached. Not confirmed; needs a browser test on the live site.

## Build

- OPEN **One word left: Pete to play it** (2026-12-17). Built on `dev` at
  Pete's request: five marked clue words a day, one word fits each, timed,
  wrong guesses counted. Played once through on a local server. Not yet
  reviewed or merged. Open questions for Pete after a few days of play: is one
  clue word the right difficulty, and is 3, 2, 1 points a word the right
  scoring. Done when: Pete has played it and it is
  merged.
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
