# CLAUDE.md

Know-It-All: a trivia site (React 19, Vite) with a Cloudflare Worker and D1
database for sync and leaderboards. Live at https://know-it-all.fyi. What it
is and how it is put together: `README.md`. The work queue:
`docs/NEXT-STEPS.md`. Data sets and their known gaps: `docs/DATA-NOTES.md`.

## Commands

- `npm run check`: validate, test, lint. Run it before every commit.
- `npm test`: every `scripts/test-*.mjs`, side by side, about 35 seconds.
  One file alone: `node scripts/test-logic.mjs`.
- `npm run validate` regenerates files in `src/data`. Commit them with the
  change that caused them; CI fails if they are stale.
- `npm run dev` for the app, `npx wrangler dev` beside it for `/api`.

## Rules

- Ship by merging `dev` to `main`: CI applies the database migrations and
  deploys. There is no local deploy.
- A migration runs on the live database at merge. Say so when asking to merge
  one, and say what it deletes.
- Playtest on a local server, never the live site: Pete's browser is signed
  in there and syncs his real progress. Google sign-in does not run locally,
  so signed-in paths are covered by `scripts/test-worker-boards.mjs`.
- A test file is a plain script that exits non-zero on failure. A new one
  named `scripts/test-*.mjs` is picked up by `npm test` with no other change.
- Game logic goes in a pure file beside the screen (`fooLogic.js`) so a test
  can import it.
- Days are local calendar days (`src/lib/dates.js`), never `toISOString()`.
- Anything a round is scored or timed under (answer mode, hints, timer) is
  stored in the round when it starts and read from there. The settings are
  shared between games and can change while a saved round waits.
- A game that changes how it saves a round in progress also changes its
  entry in `src/lib/unfinished.js`, which the home screen's Continue row
  reads; a new game with rounds gets an entry there.
- New `localStorage` keys go through `src/lib/storage.js`. Every `sqt_v4_*`
  key syncs unless it is listed in `LOCAL_ONLY` in `src/lib/syncCore.js`; a
  key two devices can both change also needs a merge rule in `PROFILE` there.
- No docs-only pull requests: doc commits wait on `dev` for the next fix.
- A question or flashcard whose fact can go out of date (a record, a
  "current" holder, a count) gets an entry in `src/data/factChecks.json`
  with the day it was checked. `npm run validate` lists the ones due.
- Markdown takes no em dashes.
