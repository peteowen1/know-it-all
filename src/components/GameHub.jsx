import React, { useEffect } from 'react';
import { ArrowRight, Check, Flame, Pin } from 'lucide-react';
import { GAMES, SECTIONS } from '../games/registry';
import { gameEntry } from '../lib/gameStats';
import { localDateKey, saturdayKey } from '../lib/dates';
import { getStored } from '../lib/storage';
import { unfinishedRounds } from '../lib/unfinished';
import { prefetchDailyBundle } from '../lib/prefetch';
import GameIcon from './ui/GameIcon';
import { dailyDoneToday } from '../lib/dailyDone';

// The rounds that are the same for everyone, in the order the Today row shows them.
const TODAY_TABS = ['daily', 'weekly', 'one-word', 'connections', 'clue-ladder', 'odd-one-out', 'who-am-i', 'missing-link', 'timeline', 'year-guess', 'pointless', 'match-curve'];

/**
 * The home screen: every game, grouped by section. Each section sets its own
 * accent; each card shows a one-line record, formatted by the game's own
 * `recordFormat` in games/registry.js. On a phone a card is one row: the
 * record if there is one, the blurb if not (index.css, "Hub on a phone").
 */
export default function GameHub({ onOpen, gameStats, quizStats, vaultDue, weeklyScores, pinned = [], onTogglePin }) {
  useEffect(() => {
    prefetchDailyBundle();
  }, []);

  const ctx = { quizStats, vaultDue, weeklyScore: weeklyScores?.[saturdayKey()], gameStats };
  // Today's rounds, NYT style: every game with a round that is the same for
  // everyone, ticked once finished (lib/dailyDone.js). The Saturday paper
  // ticks for the week.
  const done = dailyDoneToday();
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

  return (
    <div className="game-hub">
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
          <p>{doneCount === today.length ? 'All done. Back tomorrow.' : `${doneCount} of ${today.length} done`}</p>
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
