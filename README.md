# Know-It-All

Trivia training, live at https://know-it-all.fyi and https://quiz.peteowen.dev
(the same site at two addresses). The old
https://peteowen1.github.io/know-it-all/ address hands progress over and
redirects.

What is queued and what was last reviewed: `docs/NEXT-STEPS.md`.

## The games

The home screen lists every game. The list lives in `src/games/registry.js`;
this copy is from 2026-12-12.

- **The weekend paper**: the Saturday paper, Weekend quiz (4,753
  general-knowledge questions in ten categories, each with an explanation and
  a memory hook), Daily five, Fill the list, Revision vault, Flashcard decks.
- **Geography**: Flags, Capitals, Higher or lower.
- **Pop culture**: Famous first names, Chart toppers by year, Films by year,
  TV by year.
- **Words**: Word play, One word left.
- **The lab**: Four by four, Timeline, Name the year, Obscure-est, Missing
  link, Odd one out, Fame lines, Find it on the map, Box office, Who's older?,
  Who am I, Clue ladder, Twin flags, Scramble.

Every screen has its own address (`/clue-ladder`, `/daily-five`; the list is in
`src/lib/route.js`), one level deep because the build loads its files by
relative path. An earlier day's daily round adds `?day=`, for example
`/four-by-four?day=2026-10-17` (`src/lib/day.js`).

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npx wrangler dev   # the API on :8787, in a second terminal (optional)
```

Signed out, the app needs only `npm run dev`. The API (sync, leaderboards)
needs `npx wrangler dev` beside it and a `.dev.vars` file holding
`DEV_ORIGINS` (the local addresses allowed to call it). Google sign-in does
not run on a local server.

| Command | What it does |
|---|---|
| `npm run check` | Validate, test and lint: everything CI checks before it builds. |
| `npm run validate` | Rebuilds the generated files in `src/data` and checks the question bank. Fails on template filler, duplicate stems, recycled distractors, thin categories. |
| `npm test` | Every `scripts/test-*.mjs` file, side by side. About 35 seconds. |
| `npm run test:worker` | Only the Worker's API tests, against a throwaway local database. |
| `npm run lint` | oxlint. |
| `npm run build:only` | Builds to `dist/` without the checks. |
| `npm run build` | Validate, test, then build. |
| `npm run preview` | Serves the built `dist/` locally. |
| `npm run data:*` | Rebuilds one data set (see "Data"). |

## How it is put together

- **The app** (`src/`): React 19 and Vite, no router or state library.
  `src/App.jsx` holds the shared state; each game is a folder under
  `src/games/` with its screen and a pure logic file the tests import.
- **Progress** is kept in `localStorage` under `sqt_v4_*`
  (`src/lib/storage.js`). Values are shape-checked on read.
- **Sync and leaderboards** (`worker/`): one Cloudflare Worker serves the
  built app and `/api/*`, with a D1 database. Signed in with Google, progress
  syncs across devices (`src/lib/sync.js`, `src/lib/syncCore.js`). Design and
  decisions: `docs/plans/PLAN-sync.md` and `docs/plans/LEADERBOARDS.md`.
- **Offline**: `public/sw.js` caches what has been opened, and the site can be
  installed to a phone home screen (`public/manifest.webmanifest`).

Three things that are easy to get wrong:

- **Days are local calendar days** (`src/lib/dates.js`). Never
  `toISOString()`: it is UTC and would roll the day over mid-morning in
  Australia.
- **A question's correct answer is stored as text, never as an index.**
  Option order is decided when the round is built (`src/lib/quizBuilder.js`),
  seeded on the question id and the quiz seed.
- **The build uses relative paths** (`base: './'` in `vite.config.js`), so
  screen addresses stay one level deep.

## Data

Each data set is rebuilt by a script in `scripts/` (`npm run data:*`) from
Wikipedia, Wikidata or the World Bank, so nothing time-sensitive is typed by
hand. Raw responses are saved to `data-raw/` (not in git). Standing notes on
each data set, its known gaps and how to rebuild it: `docs/DATA-NOTES.md`.

### Questions

One JSON file per category under `src/data/questions/`. Each entry:

```json
{
  "id": "aus_001",
  "category": "aus_history",
  "difficulty": "easy",
  "question": "Who served as Australia's first Prime Minister?",
  "answer": "Edmund Barton",
  "distractors": ["Alfred Deakin", "Chris Watson", "George Reid"],
  "explanation": "Barton led the first federal ministry from 1 January 1901...",
  "hook": "Barton was first into the Lodge and first onto the High Court bench."
}
```

`explanation` must teach something beyond the answer. `hook` is a memory aid
shown after answering. Neither may restate the question.

To add questions:

1. Append to the relevant file in `src/data/questions/`.
2. Run `npm run validate` and fix whatever it reports.
3. Commit the files it regenerates in `src/data` with the questions. CI fails
   if they are out of date.

Category counts must stay at 100 or more, and each difficulty tier at 15% or
more of the bank.

## Deploying

Merging to `main` runs `.github/workflows/deploy.yml`:

1. **build**: install, validate, check the generated data is committed, test,
   lint, build. Pull requests run this job only.
2. **cloudflare**: applies any new database migrations
   (`worker/migrations/`), then deploys the Worker with the `dist/` the build
   job made. This is the live site.
3. **deploy**: publishes the same build to GitHub Pages, which only hands old
   visitors' progress over and redirects them.

The repository needs two secrets: `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID`. What the token must be allowed to do on the two domains is
noted in `wrangler.toml`. There is no local
deploy: the token on this machine cannot reach the database.

## Branch convention

Work on `dev`; merge to `main` by pull request after review.
