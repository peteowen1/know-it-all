import React, { useState, useEffect, useCallback, useMemo, useRef, lazy, Suspense } from 'react';
import Header from './components/Header';
import GameHub from './components/GameHub';
import RouteFallback from './components/RouteFallback';
import { recordRound, recordItems } from './lib/gameStats';
import { recordTime, coerceTimes } from './lib/gameTimes';
import { recordActivity, coerceActivity } from './lib/activity';
import { postResult, flushOutbox } from './lib/boards';
import { loadLive, saveLive } from './lib/persist';
import { GAMES } from './games/registry';
import { HowProvider } from './games/shared/HowItWorks';
import { getStored, setStored, clearAllStored } from './lib/storage.js';
import { addSeen, coerceSeen, countSeen } from './lib/seen.js';
import BANK_STATS from './data/bankStats.json';
import { localDateKey, previousDateKey } from './lib/dates';
import { advanceStreak } from './lib/streak';
import { ArrowRight, Check, Coffee } from 'lucide-react';
import { onDailyDone, firstFinish, dailyDoneToday, recordDailyScore } from './lib/dailyDone';
import { coffeeRunGames } from './lib/coffeeRun';
import { normaliseVault, recordMiss, recordHit, dueEntries, vaultSummary } from './lib/scheduler';
import { readChallengeFromUrl, clearChallengeFromUrl, readCoffeeChallengeFromUrl } from './lib/transfer';
import { pathForTab, tabForPath } from './lib/route';
import { useDay, dayLabel, searchWithDay } from './lib/day';
import { EarlierDays } from './components/ui';
import { OLD_HOST } from './lib/syncConfig';

// Every screen is loaded on first open. The quiz screens share the question
// bank (about 900 kB) and the games carry their own datasets, so none of that
// is in the first page load.
const QuizSimulator = lazy(() => import('./components/QuizSimulator'));
const QuizSetup = lazy(() => import('./components/QuizSetup'));
const WeeklyPaper = lazy(() => import('./components/WeeklyPaper'));
const WeaknessVault = lazy(() => import('./components/WeaknessVault'));
const FlashcardsDrill = lazy(() => import('./components/FlashcardsDrill'));
const AnalyticsDashboard = lazy(() => import('./components/AnalyticsDashboard'));
const CountryQuiz = lazy(() => import('./games/geo/CountryQuiz'));
const HigherLower = lazy(() => import('./games/geo/HigherLower'));
const FirstNames = lazy(() => import('./games/names/FirstNames'));
const MusicCharts = lazy(() => import('./games/charts/MusicCharts'));
const FilmCharts = lazy(() => import('./games/charts/FilmCharts'));
const TvCharts = lazy(() => import('./games/charts/TvCharts'));
const FourByFour = lazy(() => import('./games/fourbyfour/FourByFour'));
const ListGame = lazy(() => import('./games/lists/ListGame'));
const Timeline = lazy(() => import('./games/timeline/Timeline'));
const NameTheYear = lazy(() => import('./games/nameyear/NameTheYear'));
const Obscure = lazy(() => import('./games/obscure/Obscure'));
const MissingLink = lazy(() => import('./games/missinglink/MissingLink'));
const OddOneOut = lazy(() => import('./games/oddone/OddOneOut'));
const WhoAmI = lazy(() => import('./games/whoami/WhoAmI'));
const MatchCurve = lazy(() => import('./games/curves/MatchCurve'));
const WhosOlder = lazy(() => import('./games/older/WhosOlder'));
const BoxOffice = lazy(() => import('./games/boxoffice/BoxOffice'));
const MapGame = lazy(() => import('./games/map/MapGame'));
const WordPlay = lazy(() => import('./games/vocab/WordPlay'));
const Settings = lazy(() => import('./components/Settings'));
const FriendsPage = lazy(() => import('./components/FriendsPage'));
const ClueLadder = lazy(() => import('./games/clueladder/ClueLadder'));
const TwinFlags = lazy(() => import('./games/twinflags/TwinFlags'));
const Scramble = lazy(() => import('./games/scramble/Scramble'));
const OneWord = lazy(() => import('./games/oneword/OneWord'));
const CloseEnough = lazy(() => import('./games/estimate/CloseEnough'));
const WhatComesFourth = lazy(() => import('./games/sequence/WhatComesFourth'));

// The quiz builder pulls in the whole question bank, so it is imported when a
// quiz is first needed rather than at startup. The promise is shared.
let builderPromise = null;
const loadBuilder = () =>
  (builderPromise ??= import('./lib/quizBuilder').catch((error) => {
    builderPromise = null; // let a retry fetch again rather than replay the failure
    throw error;
  }));

// Tabs that show a quiz built from the bank.
const QUIZ_TABS = new Set(['quiz', 'daily', 'revision', 'challenge']);

// Footer copy: "4,700+" is the total rounded down to the hundred.
const BANK_LABEL = `${(Math.floor(BANK_STATS.total / 100) * 100).toLocaleString('en-US')}+`;

// How many recent question ids to remember so quizzes don't repeat across
// sessions. Roughly a third of the bank — beyond that, repeats are unavoidable
// and useful anyway.
const RECENT_MEMORY = 350;

const isArray = (v) => Array.isArray(v);
const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

const omit = (obj, key) => {
  if (!(key in obj)) return obj;
  const { [key]: _drop, ...rest } = obj;
  return rest;
};

const EMPTY_STATS = {
  highScore: 0,
  bestPercentage: 0,
  totalQuizzes: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  streak: 0,
  lastPlayDate: null,
  categoryStats: {},
  difficultyStats: {}
};

const DEFAULT_SETUP = { count: 25, categories: 'all', difficulty: 'all', unseenOnly: false, aussieOnly: false, suddenDeath: false, wager: false };

const saveQuiz = (name, q) =>
  saveLive(
    `quiz_${name}`,
    q
      ? {
          ids: q.questions.map((x) => x.id),
          seed: q.seed,
          ...(q.suddenDeath ? { suddenDeath: true } : {}),
          ...(q.wager ? { wager: true } : {}),
          ...(q.ghost ? { ghost: q.ghost } : {})
        }
      : null
  );
const restoreQuiz = (name, builder) => {
  const s = loadLive(`quiz_${name}`);
  if (!s?.ids?.length) return null;
  const built = builder.buildChallengeQuiz(s.ids, s.seed);
  return built.questions.length
    ? { ...built, suddenDeath: Boolean(s.suddenDeath), wager: Boolean(s.wager), ghost: s.ghost || null }
    : null;
};

// The old GitHub Pages copy is served from /know-it-all/, not a domain root,
// so it keeps one address and never rewrites it (it normally hands progress
// over and leaves straight away; see lib/handoff.js).
const ROUTED = window.location.hostname !== OLD_HOST;

export default function App() {
  // The screen comes from the address (see lib/route.js), so a reload, a
  // bookmark or a shared link opens on that screen, and Back steps back
  // through screens. Changing tab adds a history entry; `replace` swaps the
  // current one, for redirects that Back should skip over.
  const [activeTab, setTab] = useState(() => (ROUTED ? tabForPath(window.location.pathname) : 'home'));
  // Starts true: tidying the opening address (/daily -> /daily-five) replaces
  // it, so Back does not land on the same screen under its old address.
  const replaceNext = useRef(true);
  const setActiveTab = useCallback((tab, { replace = false } = {}) => {
    replaceNext.current = replace;
    setTab(tab);
  }, []);
  useEffect(() => {
    const path = pathForTab(activeTab);
    if (ROUTED && window.location.pathname !== path) {
      // The hash carries a challenge link (#c=...), read once on mount.
      // An earlier day (?day=) belongs to the screen it was chosen on.
      const url = path + searchWithDay(window.location.search, null) + window.location.hash;
      if (replaceNext.current) window.history.replaceState(null, '', url);
      else window.history.pushState(null, '', url);
    }
    replaceNext.current = false;
    const game = GAMES.find((g) => g.tab === activeTab);
    document.title = game ? `${game.title} · Know-It-All` : 'Know-It-All';
  }, [activeTab]);
  useEffect(() => {
    const onPop = () => setTab(tabForPath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const goHome = useCallback(() => setActiveTab('home'), [setActiveTab]);
  // Rounds that could not be posted to the leaderboards wait on this device;
  // try them again on load and each time the page comes back.
  useEffect(() => {
    const send = () => document.visibilityState === 'visible' && flushOutbox().catch(() => {});
    send();
    document.addEventListener('visibilitychange', send);
    return () => document.removeEventListener('visibilitychange', send);
  }, []);

  // Progress for every game other than the weekend quiz, keyed by game id.
  const [gameStats, setGameStats] = useState(() => getStored('games', {}, isObject));
  // Best timed result per game (src/lib/gameTimes.js), kept apart from game stats.
  const [gameTimes, setGameTimes] = useState(() => coerceTimes(getStored('game_times', {}, isObject)));
  // Daily cross-game activity log (src/lib/activity.js) and pinned hub games.
  const [activity, setActivity] = useState(() => coerceActivity(getStored('activity', {}, isObject)));
  const [pinned, setPinned] = useState(() => getStored('pinned', [], isArray).filter((id) => typeof id === 'string'));
  const togglePin = useCallback((id) => {
    setPinned((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);
  // Multiple choice (easier) or reveal-and-self-mark (harder), shared across
  // games so the choice follows you from flags to capitals.
  const [answerMode, setAnswerMode] = useState(() =>
    getStored('answerMode', 'choice', (v) => v === 'choice' || v === 'reveal')
  );

  const [stats, setStats] = useState(() => ({ ...EMPTY_STATS, ...getStored('stats', {}, isObject) }));
  const [recentIds, setRecentIds] = useState(() => getStored('recent', [], isArray));
  // Every question ever asked (src/lib/seen.js); the recent list above forgets
  // after RECENT_MEMORY. Starts from the recent list on a device that
  // predates it.
  const [seen, setSeen] = useState(() => addSeen(coerceSeen(getStored('seen', {}, isObject)), getStored('recent', [], isArray)));
  // Vault entries carry only an id plus scheduling state — never question text.
  // Everything displayed is resolved from the live bank, so correcting a
  // question corrects it retrospectively everywhere it has been saved.
  //
  // normaliseVault also migrates the original `string[]` format in place rather
  // than through a storage version bump, which would have discarded a vault the
  // user had been accumulating.
  const [vault, setVault] = useState(() => normaliseVault(getStored('missed', [], isArray)));

  const [setup, setSetup] = useState(() => ({
    ...DEFAULT_SETUP,
    ...getStored('setup', {}, isObject)
  }));

  // The quizzes in play are saved as question ids plus seed and rebuilt on
  // load, which reproduces the same questions with the same option order, so
  // QuizSimulator can resume its saved progress through them.
  //
  // `undefined` means "not built yet" (the question bank loads on first need);
  // `null` means "built, and there is none". Saving waits for a built value so
  // a quiz still in storage is never overwritten by the empty starting state.
  // A failed bank load (offline, or a deploy replaced the chunk) is rethrown
  // during render so ErrorBoundary shows its retry screen instead of an
  // endless skeleton or a button that silently does nothing.
  const [loadError, setLoadError] = useState(null);
  if (loadError) throw loadError;
  const bank = useCallback(
    () =>
      loadBuilder().catch((error) => {
        setLoadError(error);
        return null;
      }),
    []
  );

  const [quiz, setQuiz] = useState();
  const [dailyQuiz, setDailyQuiz] = useState();
  // The Daily five for an earlier day when the address asks (?day=, src/lib/day.js).
  const day = useDay();
  // The day the daily set was built for; a tab left open past midnight rebuilds it.
  const dailyDate = useRef(null);
  // The tab and day the daily-quiz effect last ran for, to tell a clock tick from a navigation.
  const lastTrigger = useRef({ tab: null, day: null });
  const [revisionQuiz, setRevisionQuiz] = useState();
  const [challengeQuiz, setChallengeQuiz] = useState();
  useEffect(() => {
    if (quiz !== undefined) saveQuiz('quiz', quiz);
  }, [quiz]);
  useEffect(() => {
    if (revisionQuiz !== undefined) saveQuiz('revision', revisionQuiz);
  }, [revisionQuiz]);
  useEffect(() => {
    if (challengeQuiz !== undefined) saveQuiz('challenge', challengeQuiz);
  }, [challengeQuiz]);

  // Load the bank and fill in whichever quizzes are still unbuilt. Anything a
  // handler has already set is kept.
  // Today's date as state, so the hub's ticks and the daily set move on at
  // midnight and when the home-screen app is reopened the next day. Without
  // it nothing re-rendered: Today kept saying "All done" with yesterday's ticks.
  const [today, setToday] = useState(localDateKey);
  useEffect(() => {
    let timer;
    const tick = () => {
      setToday(localDateKey());
      clearTimeout(timer);
      const now = new Date();
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 5);
      timer = setTimeout(tick, nextMidnight - now);
    };
    tick();
    const onVisible = () => document.visibilityState === 'visible' && tick();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  useEffect(() => {
    if (!QUIZ_TABS.has(activeTab)) {
      // Leaving for another tab is a navigation, so coming back counts as one.
      lastTrigger.current = { tab: activeTab, day };
      return;
    }
    bank().then((builder) => {
      if (!builder) return;
      setQuiz((prev) =>
        prev !== undefined
          ? prev
          : restoreQuiz('quiz', builder) || builder.buildQuiz({ ...DEFAULT_SETUP, ...getStored('setup', {}, isObject) })
      );
      const want = (activeTab === 'daily' && day) || localDateKey();
      const stale = dailyDate.current !== want;
      // Midnight passing while the Daily five is open must not swap the set
      // under a player mid-round; it moves on at the next tab change instead.
      const onlyClock = lastTrigger.current.tab === activeTab && lastTrigger.current.day === day;
      lastTrigger.current = { tab: activeTab, day };
      const keepOpenGame = stale && onlyClock && activeTab === 'daily';
      if (!keepOpenGame) dailyDate.current = want;
      setDailyQuiz((prev) => (prev !== undefined && (!stale || keepOpenGame) ? prev : { ...builder.buildDailyQuiz(5, want), date: want, past: want !== localDateKey() }));
      setRevisionQuiz((prev) => (prev !== undefined ? prev : restoreQuiz('revision', builder)));
      setChallengeQuiz((prev) => (prev !== undefined ? prev : restoreQuiz('challenge', builder)));
    });
  }, [activeTab, bank, day, today]);

  useEffect(() => setStored('stats', stats), [stats]);
  useEffect(() => setStored('recent', recentIds), [recentIds]);
  useEffect(() => setStored('seen', seen), [seen]);
  useEffect(() => setStored('missed', vault), [vault]);
  useEffect(() => setStored('setup', setup), [setup]);
  useEffect(() => setStored('games', gameStats), [gameStats]);
  useEffect(() => setStored('game_times', gameTimes), [gameTimes]);
  useEffect(() => setStored('activity', activity), [activity]);
  useEffect(() => setStored('pinned', pinned), [pinned]);
  useEffect(() => setStored('answerMode', answerMode), [answerMode]);

  // Rounds left part-way through, keyed by game id, so switching tabs or
  // reloading resumes where you were instead of throwing the round away.
  const [savedRounds, setSavedRounds] = useState(() => getStored('rounds', {}, isObject));
  useEffect(() => setStored('rounds', savedRounds), [savedRounds]);
  const handleRoundChange = useCallback((gameId, round) => {
    setSavedRounds((prev) => (round ? { ...prev, [gameId]: round } : omit(prev, gameId)));
  }, []);
  // First score on each week's paper, keyed by that Saturday's date. Replays
  // do not overwrite it.
  const [weeklyScores, setWeeklyScores] = useState(() => getStored('weekly', {}, isObject));
  useEffect(() => setStored('weekly', weeklyScores), [weeklyScores]);
  const handlePaperDone = useCallback((weekKey, result) => {
    setWeeklyScores((prev) => (prev[weekKey] ? prev : { ...prev, [weekKey]: { score: result.score, total: result.total } }));
  }, []);

  const handleGameAnswer = useCallback((gameId, key, correct) => {
    setGameStats((prev) => recordItems(prev, gameId, [{ key, correct }]));
  }, []);

  // A daily round passes its `day`; a replay of that day's round (today's
  // again, or an earlier day's) does not count a second time.
  //
  // A run left part-way (Higher or lower, Who's older, Box office, a list)
  // reports what it has so far with `partial`, and every report after the
  // first with `resumed`. It is one play however often it is left, and it
  // goes to the leaderboards once, when it ends: the server stores a round
  // id once, so a part-way post would shut the finished run out.
  const handleGameRound = useCallback((gameId, { day, partial = false, resumed = false, ...result }) => {
    if (day && !firstFinish(gameId, day)) return;
    const { time, ...rest } = result;
    const date = localDateKey();
    if (day && day === date && typeof rest.score === 'number') {
      recordDailyScore(gameId, rest.score, rest.total, day);
    }
    setGameStats((prev) => recordRound(prev, gameId, { ...rest, date, newPlay: !resumed }));
    if (!resumed) setActivity((prev) => recordActivity(prev, date));
    // Timed games pass `time` (src/lib/roundClock.js finishClock). After the
    // replay check above, so replaying a daily round cannot post a better time.
    // `time.board` names the settings it was played on (a Scramble mode and
    // region); a best time only compares within one board.
    if (time) setGameTimes((prev) => recordTime(prev, time.board || gameId, { score: rest.score, total: rest.total, activeMs: time.activeMs, wallMs: time.wallMs, date }));
    // Signed in, the round also goes to the leaderboards (src/lib/boards.js).
    if (time && !partial) postResult({ time: { ...time, board: time.board || gameId }, day: day || null, score: rest.score, total: rest.total ?? null });
  }, []);

  // A streak is broken the moment you miss a day, so it has to be checked on
  // load rather than only on completion — otherwise a stale streak from three
  // weeks ago would still be showing in the header.
  //
  // lastPlayDate is advanced only by finishing a quiz or a daily round, never
  // by opening the app, so browsing without playing does not extend the streak.
  // Rechecked on every tab change and on coming back to the page, so a tab left
  // open across midnight does not keep showing a streak that has since lapsed.
  useEffect(() => {
    const check = () => {
      const today = localDateKey();
      const yesterday = previousDateKey();
      setStats((prev) => {
        const stillLive = prev.lastPlayDate === today || prev.lastPlayDate === yesterday;
        if (stillLive || prev.streak === 0) return prev;
        return { ...prev, streak: 0 };
      });
    };
    check();
  }, [activeTab, today]);

  const startQuiz = useCallback(
    async (nextSetup) => {
      const merged = { ...setup, ...nextSetup };
      setSetup(merged);
      const builder = await bank();
      if (!builder) return;
      setQuiz(builder.buildQuiz({ ...merged, recentIds, seen, seed: Date.now() }));
      setActiveTab('quiz');
    },
    [setup, recentIds, seen, setActiveTab, bank]
  );

  /**
   * Drill the vault. Defaults to only what is actually due, which is the whole
   * point of the schedule; `all` overrides that for someone who wants to grind
   * the full list regardless.
   */
  const startRevision = useCallback(
    async ({ all = false } = {}) => {
      const pool = all ? vault : dueEntries(vault);
      if (!pool.length) return;
      const builder = await bank();
      if (!builder) return;
      const built = builder.buildRevisionQuiz(pool.map((e) => e.id), Date.now());
      // Every due id may be a question since removed from the bank: show the
      // vault rather than open a drill with nothing in it.
      if (!built.questions.length) return setActiveTab('vault');
      setRevisionQuiz(built);
      setActiveTab('revision');
    },
    [vault, setActiveTab, bank]
  );

  const handleMissed = useCallback((question) => {
    setVault((prev) => recordMiss(prev, question.id));
  }, []);

  const handleCorrect = useCallback((id) => {
    setVault((prev) => recordHit(prev, id));
  }, []);

  /** Manual removal from the vault, from the vault UI's remove button. */
  const handleForget = useCallback((id) => {
    setVault((prev) => prev.filter((e) => e.id !== id));
  }, []);

  /** Resolves true when the challenge could be built and opened. */
  const startChallenge = useCallback(async (challenge) => {
    const builder = await bank();
    if (!builder) return false;
    const built = builder.buildChallengeQuiz(challenge.ids, challenge.seed);
    if (!built.questions.length) return false;
    setChallengeQuiz({ ...built, ghost: challenge.ghost || null });
    setActiveTab('challenge');
    return true;
  }, [setActiveTab, bank]);

  // A finished daily round of any game (Four by four, Odd one out...) keeps the
  // streak going too, not only a finished quiz. Only today's round counts: a
  // round from another day reopened on screen ticks its own day and no streak.
  useEffect(
    () =>
      onDailyDone((_tab, date) => {
        if (date !== localDateKey()) return;
        setStats((prev) => ({ ...prev, ...advanceStreak(prev, date, previousDateKey()) }));
      }),
    []
  );

  // `countsForStreak` is false for an earlier day's Daily five (?day=): its
  // first finish counts in the totals, but only today's play keeps a streak.
  // `day` is the Daily five's own date: a replay of it adds nothing.
  const handleComplete = useCallback((result, { countsForStreak = true, day = null, boardDay = null } = {}) => {
    const { score, total, answers, questionIds, time } = result;

    setRecentIds((prev) => [...questionIds, ...prev.filter((id) => !questionIds.includes(id))].slice(0, RECENT_MEMORY));
    setSeen((prev) => addSeen(prev, questionIds));
    if (day && !firstFinish('daily', day)) return;
    if (day && day === localDateKey()) recordDailyScore('daily', score, total, day);
    setActivity((prev) => recordActivity(prev, localDateKey()));
    if (time?.board) {
      postResult({ time, day: boardDay || day || null, score, total });
    }

    setStats((prev) => {
      const today = localDateKey();
      const yesterday = previousDateKey();
      const { streak, lastPlayDate } = countsForStreak
        ? advanceStreak(prev, today, yesterday)
        : { streak: prev.streak, lastPlayDate: prev.lastPlayDate };

      const categoryStats = { ...prev.categoryStats };
      const difficultyStats = { ...prev.difficultyStats };
      for (const a of answers) {
        const c = categoryStats[a.category] || { total: 0, correct: 0 };
        categoryStats[a.category] = { total: c.total + 1, correct: c.correct + (a.isCorrect ? 1 : 0) };
        const d = difficultyStats[a.difficulty] || { total: 0, correct: 0 };
        difficultyStats[a.difficulty] = { total: d.total + 1, correct: d.correct + (a.isCorrect ? 1 : 0) };
      }

      const percentage = total ? Math.round((score / total) * 100) : 0;
      return {
        ...prev,
        highScore: Math.max(prev.highScore, score),
        bestPercentage: Math.max(prev.bestPercentage || 0, percentage),
        totalQuizzes: prev.totalQuizzes + 1,
        totalAnswered: prev.totalAnswered + total,
        totalCorrect: prev.totalCorrect + score,
        streak,
        lastPlayDate,
        categoryStats,
        difficultyStats
      };
    });
  }, []);

  // Reset reloads the page rather than emptying this component's state: the
  // open game would otherwise carry on from memory and save the next answer
  // back, and a remount runs the games' save-on-leave after the clear. A
  // reload runs none of that. Signed in, the sync on the way back up sends
  // the cleared keys to the account as deletions.
  const resetEverything = () => {
    clearAllStored();
    window.location.reload();
  };

  /** Replace local state wholesale after a progress import. */
  const applyImported = useCallback((merged) => {
    setStats({ ...EMPTY_STATS, ...merged.stats });
    setVault(normaliseVault(merged.vault));
    setRecentIds(merged.recentIds);
    setSeen((prev) => merged.seen || prev);
    setGameStats(merged.games || {});
  }, []);

  // A challenge link is read once on mount and then stripped from the address
  // bar, so refreshing or sharing the page later doesn't silently drop the
  // reader back into someone else's round.
  const [coffeeChallenge, setCoffeeChallenge] = useState(() => {
    const fromUrl = readCoffeeChallengeFromUrl();
    if (fromUrl) {
      try { sessionStorage.setItem('kia_coffee_challenge', JSON.stringify(fromUrl)); } catch { /* ignore */ }
      return fromUrl;
    }
    try {
      const saved = JSON.parse(sessionStorage.getItem('kia_coffee_challenge') || 'null');
      return saved && Array.isArray(saved.tabs) ? saved : null;
    } catch {
      return null;
    }
  });

  const dismissCoffeeChallenge = useCallback(() => {
    setCoffeeChallenge(null);
    try { sessionStorage.removeItem('kia_coffee_challenge'); } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    const challenge = readChallengeFromUrl();
    if (challenge) {
      startChallenge(challenge).then((opened) => opened && clearChallengeFromUrl());
      return;
    }
    const coffee = readCoffeeChallengeFromUrl();
    if (coffee) {
      setCoffeeChallenge(coffee);
      try { sessionStorage.setItem('kia_coffee_challenge', JSON.stringify(coffee)); } catch { /* ignore */ }
      clearChallengeFromUrl();
      setActiveTab('home', { replace: true });
    }
  }, [startChallenge, setActiveTab]);

  const overallAccuracy = stats.totalAnswered
    ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
    : 0;
  const summary = vaultSummary(vault);
  const vaultIds = useMemo(() => new Set(vault.map((e) => e.id)), [vault]);
  const statsWithAccuracy = { ...stats, overallAccuracy };

  // Props shared by the games.
  const play = { stats: gameStats, times: gameTimes, onRoundComplete: handleGameRound, onExit: goHome };
  const mode = { answerMode, onAnswerModeChange: setAnswerMode };

  // A quiz screen waits here until the question bank has loaded.
  const waiting = <RouteFallback />;

  // Every screen, by tab id. This is the only list of tabs: a tab id that is
  // not a key here is unknown (see the effect below).
  const TABS = {
    home: () => (
      <GameHub
        onOpen={setActiveTab}
        gameStats={gameStats}
        quizStats={stats}
        vaultDue={summary.due}
        weeklyScores={weeklyScores}
        pinned={pinned}
        onTogglePin={togglePin}
        coffeeChallenge={coffeeChallenge}
        onClearCoffeeChallenge={dismissCoffeeChallenge}
      />
    ),
    flags: () => countryQuiz('flags'),
    capitals: () => countryQuiz('capitals'),
    population: () => <HigherLower {...play} />,
    'music-years': () => <MusicCharts {...play} {...mode} onAnswer={handleGameAnswer} />,
    'film-years': () => <FilmCharts {...play} {...mode} onAnswer={handleGameAnswer} />,
    'tv-years': () => <TvCharts {...play} {...mode} onAnswer={handleGameAnswer} />,
    lists: () => <ListGame {...play} {...mode} />,
    'missing-link': () => <MissingLink {...play} />,
    'odd-one-out': () => <OddOneOut {...play} />,
    'who-am-i': () => <WhoAmI {...play} />,
    'match-curve': () => <MatchCurve {...play} />,
    'whos-older': () => <WhosOlder {...play} />,
    'box-office': () => <BoxOffice {...play} />,
    map: () => <MapGame {...play} onAnswer={handleGameAnswer} />,
    'clue-ladder': () => <ClueLadder {...play} />,
    'twin-flags': () => <TwinFlags {...play} />,
    scramble: () => <Scramble {...play} />,
    'one-word': () => <OneWord {...play} />,
    'close-enough': () => <CloseEnough {...play} />,
    'what-comes-4th': () => <WhatComesFourth {...play} />,
    vocab: () => <WordPlay {...play} onAnswer={handleGameAnswer} />,
    pointless: () => <Obscure {...play} />,
    'year-guess': () => <NameTheYear {...play} {...mode} />,
    timeline: () => <Timeline {...play} />,
    connections: () => <FourByFour {...play} />,
    'first-names': () => <FirstNames {...play} {...mode} />,
    settings: () => <Settings />,
    friends: () => <FriendsPage />,
    quiz: () =>
      quiz ? (
        <>
          <QuizSetup setup={setup} onStart={startQuiz} bankStats={BANK_STATS} categoryStats={stats.categoryStats} />
          <QuizSimulator
            key={`quiz-${quiz.seed}`}
            saveAs="quiz"
            questions={quiz.questions}
            seed={quiz.seed}
            suddenDeath={Boolean(quiz.suddenDeath)}
            wager={Boolean(quiz.wager)}
            vaultIds={vaultIds}
            onSaveToVault={handleMissed}
            onComplete={handleComplete}
            onMissed={handleMissed}
            onCorrect={handleCorrect}
            onNewQuiz={() => startQuiz({})}
          />
        </>
      ) : (
        waiting
      ),
    weekly: () => (
      <WeeklyPaper
        scores={weeklyScores}
        onPaperDone={handlePaperDone}
        onComplete={(result, weekKey) => handleComplete(result, { boardDay: weekKey })}
        onMissed={handleMissed}
        onCorrect={handleCorrect}
        vaultIds={vaultIds}
        onSaveToVault={handleMissed}
      />
    ),
    daily: () =>
      dailyQuiz ? (
        <>
        <QuizSimulator
          key={`daily-${dailyQuiz.seed}`}
          saveAs="daily"
          // Fixed when the quiz is built (`past`), so a quiz left open past midnight
          // keeps saving to the slot it started in.
          saveSlot={dailyQuiz.past ? 'daily_past' : 'daily'}
          questions={dailyQuiz.questions}
          seed={dailyQuiz.seed}
          roundDate={dailyQuiz.date}
          vaultIds={vaultIds}
          onSaveToVault={handleMissed}
          onComplete={(result) => handleComplete(result, { countsForStreak: dailyQuiz.date === localDateKey(), day: dailyQuiz.date })}
          title="Daily Five"
          subtitle={
            !dailyQuiz.past
              ? 'The same five questions for everyone today. Come back tomorrow for a new set.'
              : `The five questions everyone got on ${dayLabel(dailyQuiz.date)}. They do not count towards your streak.`
          }
          onMissed={handleMissed}
          onCorrect={handleCorrect}
          // No new-round button: a day has one Daily five. Earlier days are below.
        />
        <div className="daily-days">
          <EarlierDays day={day} />
        </div>
        </>
      ) : (
        waiting
      ),
    revision: () =>
      revisionQuiz ? (
        <QuizSimulator
          key={`rev-${revisionQuiz.seed}`}
          saveAs="revision"
          questions={revisionQuiz.questions}
          seed={revisionQuiz.seed}
          title="Revision round"
          subtitle="Questions you have missed before, back on schedule. Getting one right pushes it further away; getting it wrong brings it straight back."
          onComplete={handleComplete}
          onMissed={handleMissed}
          onCorrect={handleCorrect}
          // Finishing a drill moves every due question on, so often nothing is
          // due any more: go back to the Vault rather than a button that does nothing.
          onNewQuiz={() => (dueEntries(vault).length ? startRevision() : setActiveTab('vault'))}
        />
      ) : (
        waiting
      ),
    challenge: () =>
      challengeQuiz ? (
        <QuizSimulator
          key={`chal-${challengeQuiz.seed}-${challengeQuiz.ghost?.score ?? 'plain'}`}
          saveAs="challenge"
          questions={challengeQuiz.questions}
          seed={challengeQuiz.seed}
          ghost={challengeQuiz.ghost || null}
          title={challengeQuiz.ghost ? `Beat ${challengeQuiz.ghost.name}'s score` : 'Challenge round'}
          subtitle={
            challengeQuiz.missing
              ? `Someone sent you this exact paper. ${challengeQuiz.missing} question(s) no longer exist in the bank and have been dropped.`
              : challengeQuiz.ghost
                ? `${challengeQuiz.ghost.name} scored ${challengeQuiz.ghost.score}/${challengeQuiz.ghost.total} on this exact paper. Race them question by question.`
                : 'Someone sent you this exact paper: same questions, same order, same options. Compare scores honestly.'
          }
          vaultIds={vaultIds}
          onSaveToVault={handleMissed}
          onComplete={handleComplete}
          onMissed={handleMissed}
          onCorrect={handleCorrect}
          onNewQuiz={() => setActiveTab('quiz')}
        />
      ) : (
        waiting
      ),
    flashcards: () => <FlashcardsDrill />,
    vault: () => (
      <WeaknessVault
        vault={vault}
        onRemove={handleForget}
        onClearAll={() => setVault([])}
        onStartRevision={startRevision}
      />
    ),
    analytics: () => (
      <AnalyticsDashboard
        stats={statsWithAccuracy}
        bankStats={BANK_STATS}
        vaultSummary={summary}
        seenCount={Math.min(countSeen(seen), BANK_STATS.total)}
        totalBank={BANK_STATS.total}
        gameStats={gameStats}
        gameTimes={gameTimes}
        weeklyScores={weeklyScores}
        activity={activity}
        onOpenGame={setActiveTab}
        profile={{ stats, vault, recentIds, seen, games: gameStats }}
        onImport={applyImported}
      />
    )
  };

  // Flags and capitals share a screen; `key` gives each its own state.
  function countryQuiz(kind) {
    return (
      <CountryQuiz
        key={kind}
        kind={kind}
        {...play}
        {...mode}
        onAnswer={handleGameAnswer}
        savedRound={savedRounds[kind]}
        onRoundChange={handleRoundChange}
      />
    );
  }

  // A restored tab whose content no longer exists (a tab id from an older
  // version, or a revision or challenge round that could not be rebuilt) would
  // open onto an empty page. Send it home instead.
  const known = Object.hasOwn(TABS, activeTab);
  const emptyRound =
    (activeTab === 'revision' && revisionQuiz === null) || (activeTab === 'challenge' && challengeQuiz === null);
  useEffect(() => {
    if (!known || emptyRound) setActiveTab('home', { replace: true });
  }, [known, emptyRound, setActiveTab]);

  // Seamless Coffee Run chaining: when you finish one of your 3 Coffee Run
  // dailies today, show a slim one-tap bar to jump straight to the next leg.
  const [dailyTick, setDailyTick] = useState(0);
  useEffect(() => onDailyDone(() => setDailyTick((n) => n + 1)), []);
  const coffeeBanner = useMemo(() => {
    void dailyTick;
    if (activeTab === 'home') return null;
    const run = coffeeChallenge?.tabs?.length
      ? coffeeChallenge.tabs.map((t) => GAMES.find((g) => g.tab === t)).filter(Boolean)
      : coffeeRunGames(pinned);
    if (!run.some((g) => g.tab === activeTab)) return null;
    const done = dailyDoneToday();
    if (!done.has(activeTab)) return null;
    const doneCount = run.filter((g) => done.has(g.tab)).length;
    const nextLeg = run.find((g) => !done.has(g.tab)) || null;
    return { doneCount, total: run.length, nextLeg };
  }, [activeTab, pinned, dailyTick, coffeeChallenge]);

  return (
    <div className="app-layout">
      <Header
        onHome={goHome}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        bankSize={BANK_STATS.total}
        stats={statsWithAccuracy}
        weaknessCount={summary.due}
        onReset={resetEverything}
      />

      <main className="main-content">
        {coffeeBanner && (
          <div className="coffee-chain-bar" role="status">
            <span className="coffee-chain-text">
              <Coffee size={15} aria-hidden="true" />
              <strong>Coffee Run {coffeeBanner.doneCount}/{coffeeBanner.total}</strong>
              {coffeeBanner.nextLeg ? ` · Up next: ${coffeeBanner.nextLeg.title}` : ' · All done!'}
            </span>
            {coffeeBanner.nextLeg ? (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setActiveTab(coffeeBanner.nextLeg.tab)}
              >
                Next game <ArrowRight size={14} aria-hidden="true" />
              </button>
            ) : (
              <button type="button" className="btn btn-secondary btn-sm" onClick={goHome}>
                <Check size={14} aria-hidden="true" /> Back to Hub
              </button>
            )}
          </div>
        )}
        {/* The game's "How it works" (?) on its start and play screens; keyed so it starts closed in each game. */}
          <HowProvider key={activeTab} gameId={GAMES.find((g) => g.tab === activeTab)?.id}>
            <Suspense fallback={waiting}>{known ? TABS[activeTab]() : null}</Suspense>
          </HowProvider>
      </main>

      <footer className="app-footer">
        <p>
          Know-It-All. {BANK_LABEL} weekend-quiz questions, {BANK_STATS.countryCount} countries.
          Signed out, progress stays in this browser. Signed in with Google, it is saved to this
          site's server so your other devices can pick it up. Finished rounds also go to the
          leaderboards, shown to your friends and groups under the nickname you pick (and to
          everyone only if you switch that on). Your email is never shown.
        </p>
      </footer>
    </div>
  );
}
