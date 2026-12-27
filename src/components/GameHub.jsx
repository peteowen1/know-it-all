import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Coffee, Flame, Pin, Share2, X } from 'lucide-react';
import { GAMES, SECTIONS } from '../games/registry';
import { gameEntry } from '../lib/gameStats';
import { localDateKey, saturdayKey } from '../lib/dates';
import { getStored } from '../lib/storage';
import { unfinishedRounds } from '../lib/unfinished';
import { prefetchDailyBundle } from '../lib/prefetch';
import { shareDay, shareOrCopy } from '../lib/share';
import { coffeeRunGames, TODAY_TABS } from '../lib/coffeeRun';
import { coffeeChallengeUrl } from '../lib/transfer';
import GameIcon from './ui/GameIcon';
import { Button } from './ui';
import { dailyDoneToday, dailyScoresToday } from '../lib/dailyDone';

const formatStepScore = (tab, entry) => {
  if (!entry || typeof entry.score !== 'number') return null;
  if (tab === 'connections') return entry.score ? 'Solved' : 'Missed';
  return entry.total ? `${entry.score}/${entry.total}` : `${entry.score}`;
};

/**
 * The home screen: every game, grouped by section. Each section sets its own
 * accent; each card shows a one-line record, formatted by the game's own
 * `recordFormat` in games/registry.js. On a phone a card is one row: the
 * record if there is one, the blurb if not (index.css, "Hub on a phone").
 */
export default function GameHub({
  onOpen,
  gameStats,
  quizStats,
  vaultDue,
  weeklyScores,
  pinned = [],
  onTogglePin,
  coffeeChallenge = null,
  onClearCoffeeChallenge
}) {
  useEffect(() => {
    prefetchDailyBundle();
  }, []);

  const [coffeeShared, setCoffeeShared] = useState(null);
  const [todayShared, setTodayShared] = useState(null);

  const ctx = { quizStats, vaultDue, weeklyScore: weeklyScores?.[saturdayKey()], gameStats };
  // Today's rounds, NYT style: every game with a round that is the same for
  // everyone, ticked once finished (lib/dailyDone.js). The Saturday paper
  // ticks for the week.
  const done = dailyDoneToday();
  const todayScores = dailyScoresToday();
  const today = TODAY_TABS.map((tab) => GAMES.find((g) => g.tab === tab)).filter(Boolean);
  const isDone = (g) => (g.tab === 'weekly' ? Boolean(weeklyScores?.[saturdayKey()]) : done.has(g.tab));
  const doneCount = today.filter(isDone).length;
  // Rounds started and not finished (lib/unfinished.js), read when the home
  // screen opens. Nothing to continue, no row.
  const unfinished = unfinishedRounds((name) => getStored(name, null), { today: localDateKey(), now: Date.now() })
    .map((u) => ({ ...u, game: GAMES.find((g) => g.tab === u.tab) }))
    .filter((u) => u.game);

  const pinnedSet = new Set(pinned);
  const pinnedGames = pinned.map((id) => GAMES.find((g) => g.id === id)).filter(Boolean);

  // Today's Coffee Run: 3 bite-sized dailies — follows an incoming friend
  // challenge if opened from #coffee=..., otherwise adapts to pinned dailies.
  const challengeGames = coffeeChallenge?.tabs?.length
    ? coffeeChallenge.tabs.map((t) => GAMES.find((g) => g.tab === t)).filter(Boolean)
    : [];
  const coffeeGames = challengeGames.length ? challengeGames : coffeeRunGames(pinned);
  const coffeeDoneCount = coffeeGames.filter(isDone).length;
  const nextCoffee = coffeeGames.find((g) => !isDone(g)) || null;

  const shareCoffeeRun = async () => {
    const myName = getStored('ghost_name', '');
    const names = coffeeGames
      .map((g) => {
        const sc = formatStepScore(g.tab, todayScores[g.tab]);
        return `${isDone(g) ? '✅' : '⬜'} ${g.title}${sc ? ` ${sc}` : ''}`;
      })
      .join(' · ');
    const url =
      typeof window !== 'undefined'
        ? coffeeChallengeUrl({
            name: myName,
            date: localDateKey(),
            tabs: coffeeGames.map((g) => g.tab),
            scores: todayScores
          })
        : 'https://know-it-all.fyi';
    const text = `Know-It-All · Coffee Run · ${shareDay()}\n☕ ${coffeeDoneCount}/${coffeeGames.length} done\n${names}\nBeat my Coffee Run: ${url}`;
    const res = await shareOrCopy(text);
    setCoffeeShared(res);
    setTimeout(() => setCoffeeShared(null), 2500);
  };

  const shareTodaySummary = async () => {
    const lines = today.map((g) => `${isDone(g) ? '✅' : '⬜'} ${g.tab === 'weekly' ? 'Saturday paper' : g.title}`);
    const host = typeof window !== 'undefined' ? window.location.origin.replace(/^https?:\/\//, '') : 'know-it-all.fyi';
    const streakLine = quizStats?.streak ? ` · 🔥 ${quizStats.streak}-day streak` : '';
    const text = `Know-It-All · ${shareDay()}\n${doneCount} / ${today.length} dailies done${streakLine}\n${lines.join('\n')}\n${host}`;
    const res = await shareOrCopy(text);
    setTodayShared(res);
    setTimeout(() => setTodayShared(null), 2500);
  };

  return (
    <div className="game-hub">
      <section className="coffee-run" aria-labelledby="coffee-title">
        <div className="coffee-run-head">
          <div className="coffee-run-title">
            <Coffee size={18} aria-hidden="true" />
            <div>
              <h2 id="coffee-title">
                {coffeeChallenge ? `Beat ${coffeeChallenge.name}'s Coffee Run` : "Today's Coffee Run"}
              </h2>
              <p>
                {coffeeDoneCount === coffeeGames.length
                  ? 'All three morning dailies done. Nice start.'
                  : `${coffeeDoneCount} of ${coffeeGames.length} done · Five-minute daily warm-up`}
              </p>
            </div>
          </div>
          <div className="coffee-run-actions">
            {nextCoffee ? (
              <Button variant="primary" size="sm" onClick={() => onOpen(nextCoffee.tab)}>
                {coffeeDoneCount === 0 ? 'Start run' : `Next: ${nextCoffee.title}`}
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            ) : null}
            {coffeeDoneCount >= 1 && (
              <Button variant={nextCoffee ? 'secondary' : 'primary'} size="sm" onClick={shareCoffeeRun}>
                {coffeeShared === 'copied' ? (
                  <><Check size={15} aria-hidden="true" /> Copied</>
                ) : (
                  <><Share2 size={15} aria-hidden="true" /> {nextCoffee ? 'Challenge' : 'Beat my run'}</>
                )}
              </Button>
            )}
            {coffeeChallenge && onClearCoffeeChallenge && (
              <button
                type="button"
                className="icon-btn coffee-dismiss"
                aria-label="Dismiss Coffee Run challenge"
                title="Dismiss challenge"
                onClick={onClearCoffeeChallenge}
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <div className="coffee-steps">
          {coffeeGames.map((g, idx) => {
            const finished = isDone(g);
            const myScore = formatStepScore(g.tab, todayScores[g.tab]);
            const targetScore = coffeeChallenge ? formatStepScore(g.tab, coffeeChallenge.scores?.[g.tab]) : null;
            return (
              <button
                key={g.id}
                type="button"
                className="coffee-step"
                data-done={finished || undefined}
                onClick={() => onOpen(g.tab)}
              >
                <span className="coffee-step-num" aria-hidden="true">
                  {finished ? <Check size={13} strokeWidth={2.5} /> : idx + 1}
                </span>
                <GameIcon id={g.id} size={16} />
                <span>{g.title}</span>
                {(myScore || targetScore) && (
                  <span className="coffee-step-score">
                    {targetScore && myScore
                      ? `${myScore} vs ${targetScore}`
                      : targetScore
                        ? targetScore === 'Solved' || targetScore === 'Missed'
                          ? `${coffeeChallenge.name}: ${targetScore}`
                          : `Beat ${targetScore}`
                        : myScore}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {unfinished.length > 0 && (
        <section className="today-row" aria-labelledby="continue-title">
          <div className="today-head">
            <h2 id="continue-title">Continue</h2>
            <p>{unfinished.length === 1 ? '1 round unfinished' : `${unfinished.length} rounds unfinished`}</p>
          </div>
          <div className="today-chips">
            {unfinished.map(({ game, progress }) => {
              const title = game.tab === 'weekly' ? 'Saturday paper' : game.title;
              return (
              <button key={game.id} type="button" className="today-chip continue-chip" aria-label={`${title}, ${progress}`} onClick={() => onOpen(game.tab)}>
                <GameIcon id={game.id} size={18} />
                <span>{title}</span>
                <span className="continue-progress">{progress}</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
              );
            })}
          </div>
        </section>
      )}
      {pinnedGames.length > 0 && (
        <section className="today-row" aria-labelledby="pinned-title">
          <div className="today-head">
            <h2 id="pinned-title">Pinned</h2>
            <p>{pinnedGames.length} favourite{pinnedGames.length === 1 ? '' : 's'}</p>
          </div>
          <div className="today-chips">
            {pinnedGames.map((g) => (
              <button key={g.id} type="button" className="today-chip" onClick={() => onOpen(g.tab)}>
                <GameIcon id={g.id} size={18} />
                <span>{g.title}</span>
              </button>
            ))}
          </div>
        </section>
      )}
      <section className="today-row" aria-labelledby="today-title">
        <div className="today-head">
          <h2 id="today-title">Today</h2>
          <div className="today-head-right">
            <p>{doneCount === today.length ? 'All done. Back tomorrow.' : `${doneCount} of ${today.length} done`}</p>
            {doneCount >= 2 && (
              <Button variant="secondary" size="sm" onClick={shareTodaySummary}>
                {todayShared === 'copied' ? <><Check size={14} aria-hidden="true" /> Copied</> : <><Share2 size={14} aria-hidden="true" /> Share today</>}
              </Button>
            )}
          </div>
        </div>
        <div className="today-chips">
          {today.map((g) => (
            <button key={g.id} type="button" className="today-chip" data-done={isDone(g) || undefined} onClick={() => onOpen(g.tab)}>
              <GameIcon id={g.id} size={18} />
              <span>{g.tab === 'weekly' ? 'Saturday paper' : g.title}</span>
              {isDone(g) && <Check size={16} strokeWidth={2.25} aria-label="done" />}
            </button>
          ))}
        </div>
      </section>
      {/* On a phone the header has no room for the streak, so it sits here. */}
      <p className="hub-streak">
        <Flame size={16} strokeWidth={1.75} aria-hidden="true" />
        {quizStats?.streak || 0} day streak
      </p>
      {SECTIONS.map((s) => (
        <section key={s.id} className="hub-section" data-section={s.id} style={{ '--accent': s.accent }}>
          <div className="hub-section-head">
            <h2>{s.title}</h2>
            <p>{s.blurb}</p>
          </div>
          <div className="hub-grid">
            {GAMES.filter((g) => g.section === s.id).map((g) => {
              const record = g.recordFormat(gameEntry(gameStats, g.id), ctx);
              const isPinned = pinnedSet.has(g.id);
              return (
                <div key={g.id} className="hub-card-wrap">
                  <button className="hub-card" data-played={record ? 'true' : undefined} onClick={() => onOpen(g.tab)}>
                    <span className="hub-icon"><GameIcon id={g.id} size={24} /></span>
                    <span className="hub-title">{g.title}</span>
                    <span className="hub-blurb">{g.blurb}</span>
                    {record && <span className="hub-record">{record}</span>}
                  </button>
                  {onTogglePin && (
                    <button
                      type="button"
                      className="hub-pin"
                      data-pinned={isPinned || undefined}
                      aria-pressed={isPinned}
                      aria-label={isPinned ? `Unpin ${g.title}` : `Pin ${g.title}`}
                      title={isPinned ? 'Unpin from top' : 'Pin to top'}
                      onClick={() => onTogglePin(g.id)}
                    >
                      <Pin size={14} strokeWidth={2} aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
