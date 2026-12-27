import React, { useMemo, useState } from 'react';
import { Award, CalendarDays, Check, Coffee, Compass, Flame, Hash, Library, Newspaper, ScrollText, Share2, ShieldCheck, Target, TrendingUp } from 'lucide-react';
import { CATEGORY_LIST, DIFFICULTIES } from '../data/categories';
import { GAMES, SECTIONS } from '../games/registry';
import { gameEntry } from '../lib/gameStats';
import { formatClock } from '../lib/roundClock';
import { buildHeatmapDays } from '../lib/activity';
import { saturdayKey } from '../lib/dates';
import { dailyDoneToday } from '../lib/dailyDone';
import { coffeeRunGames } from '../lib/coffeeRun';
import { shareDay, shareOrCopy } from '../lib/share';
import { formatIntervals, INTERVALS, GRADUATED_BOX } from '../lib/scheduler';
import { Button, Card, CategoryIcon, Chip, Pill } from './ui';
import GameIcon from './ui/GameIcon';
import ProgressTransfer from './ProgressTransfer';

const pct = (correct, total) => (total ? Math.round((correct / total) * 100) : 0);
const fmt = (n) => n.toLocaleString('en-AU');
const SECTION_TITLE = Object.fromEntries(SECTIONS.map((s) => [s.id, s.title]));

// Fewer answers than this and a percentage says nothing; show "not enough yet".
const MIN_FOR_RATE = 3;

function Meter({ value, max, label }) {
  return (
    <div className="meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(value, max)}>
      <div className="meter-fill" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
    </div>
  );
}

function RateRow({ icon, label, hint, correct, total }) {
  const enough = total >= MIN_FOR_RATE;
  const accuracy = pct(correct, total);
  return (
    <li className="rate-row">
      <div className="rate-head">
        <span className="rate-label">
          {icon}
          {label}
          {hint && <span className="rate-hint">{hint}</span>}
        </span>
        <span className={`rate-value ${enough ? '' : 'rate-value--none'}`}>
          {enough ? `${accuracy}% (${correct}/${total})` : 'not enough yet'}
        </span>
      </div>
      {enough && <Meter value={accuracy} max={100} label={`${label} accuracy`} />}
    </li>
  );
}

/** Pick the fastest recorded best time across any board belonging to a game id. */
function bestTimeForGame(gameTimes, id) {
  if (!gameTimes) return null;
  let best = null;
  for (const [board, rec] of Object.entries(gameTimes)) {
    if (board === id || board.startsWith(`${id}:`)) {
      if (rec?.activeMs && (!best || rec.activeMs < best.activeMs)) best = rec;
    }
  }
  return best?.activeMs ?? null;
}

export default function AnalyticsDashboard({
  stats,
  bankStats,
  vaultSummary,
  seenCount,
  totalBank,
  gameStats = {},
  gameTimes = {},
  weeklyScores = {},
  activity = {},
  onOpenGame,
  profile,
  onImport
}) {
  const [sortCol, setSortCol] = useState('plays');
  const [sortDir, setSortDir] = useState('desc');
  const [showAllGames, setShowAllGames] = useState(false);
  const [wrapShared, setWrapShared] = useState(null);

  const weaknessCount = vaultSummary?.total ?? 0;
  const categoryStats = stats.categoryStats || {};
  const difficultyStats = stats.difficultyStats || {};
  const answered = stats.totalAnswered || 0;
  const accuracyNow = stats.overallAccuracy || 0;

  const breakdown = CATEGORY_LIST.map((cat) => {
    const d = categoryStats[cat.id] || { total: 0, correct: 0 };
    return { ...cat, ...d, accuracy: pct(d.correct, d.total), bankCount: bankStats?.byCategory?.[cat.id] || 0 };
  });

  // Only recommend a focus once there is enough data for the number to mean
  // anything. A single wrong answer is not a weakness.
  const rated = breakdown.filter((c) => c.total >= 5);
  const weakest = [...rated].sort((a, b) => a.accuracy - b.accuracy)[0];
  const strongest = [...rated].sort((a, b) => b.accuracy - a.accuracy)[0];
  const unexplored = breakdown.filter((c) => c.total === 0);

  // Cross-game 24-week (6-month) heatmap.
  const heatDays = useMemo(() => buildHeatmapDays(activity, 24), [activity]);
  const activeDays = useMemo(() => heatDays.filter((d) => d.count > 0).length, [heatDays]);
  const totalActivityRounds = useMemo(() => heatDays.reduce((s, d) => s + d.count, 0), [heatDays]);

  // Last 7 days for the Sunday / Weekly Wrap card.
  const weekDays = useMemo(() => {
    const letters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    return heatDays.slice(-7).map((d) => ({
      ...d,
      letter: letters[new Date(`${d.date}T12:00:00`).getDay()]
    }));
  }, [heatDays]);
  const weekActiveDays = useMemo(() => weekDays.filter((d) => d.count > 0).length, [weekDays]);
  const weekRounds = useMemo(() => weekDays.reduce((s, d) => s + d.count, 0), [weekDays]);
  const thisWeekPaper = weeklyScores?.[saturdayKey()] || null;
  const doneToday = dailyDoneToday();
  const coffeeGames = coffeeRunGames();
  const coffeeDone = coffeeGames.filter((g) => doneToday.has(g.tab)).length;

  const shareWeeklyWrap = async () => {
    const strip = weekDays.map((d) => (d.count > 0 ? '🟩' : '⬜')).join('');
    const paperLine = thisWeekPaper ? `🗞️ Saturday paper: ${thisWeekPaper.score}/${thisWeekPaper.total}` : '🗞️ Saturday paper: still to play';
    const streakPart = stats.streak ? ` · 🔥 ${stats.streak}-day streak` : '';
    const host = typeof window !== 'undefined' ? window.location.origin.replace(/^https?:\/\//, '') : 'know-it-all.fyi';
    const text = `Know-It-All · Weekly Wrap · ${shareDay()}\n${strip}  ${weekActiveDays}/7 days · ${weekRounds} rounds${streakPart}\n${paperLine}\n☕ Coffee Run today: ${coffeeDone}/${coffeeGames.length}\n${host}`;
    const res = await shareOrCopy(text);
    setWrapShared(res);
    setTimeout(() => setWrapShared(null), 2500);
  };

  // Cross-game table rows (every game in registry.js, including quiz & weekly).
  const allGameRows = useMemo(() => {
    const weeklyCount = Object.keys(weeklyScores || {}).length;
    const weeklyBest = weeklyCount ? Math.max(...Object.values(weeklyScores).map((s) => pct(s.score, s.total))) : 0;
    return GAMES.filter((g) => g.id !== 'vault' && g.id !== 'decks').map((g) => {
      if (g.id === 'quiz') {
        return {
          id: g.id, tab: g.tab, title: g.title, section: SECTION_TITLE[g.section] || g.section,
          plays: stats.totalQuizzes || 0,
          bestNum: stats.bestPercentage || 0,
          bestLabel: stats.totalQuizzes ? `${stats.bestPercentage || 0}%` : '—',
          bestMs: null
        };
      }
      if (g.id === 'weekly') {
        return {
          id: g.id, tab: g.tab, title: g.title, section: SECTION_TITLE[g.section] || g.section,
          plays: weeklyCount,
          bestNum: weeklyBest,
          bestLabel: weeklyCount ? `${weeklyBest}%` : '—',
          bestMs: null
        };
      }
      const e = gameEntry(gameStats, g.id);
      const bestNum = e.bestPct || e.bestRun || e.best || 0;
      const bestLabel = !e.plays
        ? '—'
        : e.bestRun
          ? `Run of ${e.bestRun}`
          : e.bestPct
            ? `${e.bestPct}%`
            : `${e.best}`;
      return {
        id: g.id, tab: g.tab, title: g.title, section: SECTION_TITLE[g.section] || g.section,
        plays: e.plays || 0,
        bestNum,
        bestLabel,
        bestMs: bestTimeForGame(gameTimes, g.id)
      };
    });
  }, [gameStats, gameTimes, stats, weeklyScores]);

  const totalPlaysAcrossGames = useMemo(
    () => allGameRows.reduce((s, r) => s + r.plays, 0),
    [allGameRows]
  );

  const toggleSort = (col) => {
    if (sortCol === col) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortCol(col);
      setSortDir(col === 'title' || col === 'section' || col === 'bestMs' ? 'asc' : 'desc');
    }
  };

  const visibleGameRows = useMemo(() => {
    const played = allGameRows.filter((r) => r.plays > 0);
    const list = showAllGames || played.length === 0 ? allGameRows : played;
    const mul = sortDir === 'asc' ? 1 : -1;
    return [...list].sort((a, b) => {
      if (sortCol === 'title' || sortCol === 'section') return mul * a[sortCol].localeCompare(b[sortCol]);
      if (sortCol === 'bestMs') {
        const av = a.bestMs ?? (sortDir === 'asc' ? Infinity : -1);
        const bv = b.bestMs ?? (sortDir === 'asc' ? Infinity : -1);
        return mul * (av - bv) || a.title.localeCompare(b.title);
      }
      return mul * ((a[sortCol] || 0) - (b[sortCol] || 0)) || a.title.localeCompare(b.title);
    });
  }, [allGameRows, showAllGames, sortCol, sortDir]);

  // Each milestone says how far along it is. `ratio` is null when a bar would mislead.
  const halfBank = Math.floor(totalBank / 2);
  const milestones = [
    {
      title: 'First round', desc: 'Finish one quiz', Glyph: ScrollText,
      unlocked: stats.totalQuizzes >= 1,
      ratio: (stats.totalQuizzes || 0) / 1, text: `${Math.min(stats.totalQuizzes || 0, 1)}/1`
    },
    {
      title: 'Week of it', desc: 'Seven day streak', Glyph: Flame,
      unlocked: stats.streak >= 7,
      ratio: (stats.streak || 0) / 7, text: `${Math.min(stats.streak || 0, 7)}/7 days`
    },
    {
      title: 'Century', desc: 'Answer 100 questions', Glyph: Hash,
      unlocked: answered >= 100,
      ratio: answered / 100, text: `${Math.min(answered, 100)}/100`
    },
    {
      title: 'Half the bank', desc: `See ${fmt(halfBank)} different questions`, Glyph: Library,
      unlocked: seenCount >= totalBank / 2,
      ratio: seenCount / (totalBank / 2), text: `${fmt(Math.min(seenCount, halfBank))}/${fmt(halfBank)}`
    },
    {
      // Two conditions: 100 answers first, then 80% across them.
      title: 'Sharp', desc: '80% overall accuracy over 100+ questions', Glyph: Target,
      unlocked: answered >= 100 && accuracyNow >= 80,
      ratio: answered < 100 ? answered / 100 : accuracyNow / 80,
      text: answered < 100 ? `${answered}/100 answered` : `${accuracyNow}% of 80%`
    },
    {
      title: 'Vault cleared', desc: 'Empty the weakness vault after answering 100+', Glyph: ShieldCheck,
      unlocked: answered >= 100 && weaknessCount === 0,
      ratio: answered < 100 ? answered / 100 : null,
      text: answered < 100 ? `${answered}/100 answered` : `${weaknessCount} left in the vault`
    }
  ];

  const ariaSort = (col) => (sortCol === col ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none');

  return (
    <div className="analytics quiz-screen quiz-screen--wide" data-section="weekend">
      <div className="screen-head">
        <h2>Progress</h2>
        <p>Across the quiz and every game: where you are strong, where you are not, and what to drill next.</p>
      </div>

      <Card className="weekly-wrap-card">
        <div className="weekly-wrap-head">
          <div>
            <h3>This week&apos;s wrap</h3>
            <p className="weekly-wrap-sub">
              {weekActiveDays}/7 days active · {fmt(weekRounds)} round{weekRounds === 1 ? '' : 's'} this week
              {stats.streak ? ` · ${stats.streak}-day streak` : ''}
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={shareWeeklyWrap}>
            {wrapShared === 'copied' ? (
              <><Check size={15} aria-hidden="true" /> Copied</>
            ) : (
              <><Share2 size={15} aria-hidden="true" /> Share wrap</>
            )}
          </Button>
        </div>
        <div className="weekly-wrap-body">
          <div className="weekly-strip" role="img" aria-label={`${weekActiveDays} of 7 days active this week`}>
            {weekDays.map((d) => (
              <div key={d.date} className="weekly-day" data-active={d.count > 0 ? 'true' : undefined} title={`${d.date}: ${d.count} round${d.count === 1 ? '' : 's'}`}>
                <span className="weekly-day-dot">{d.count > 0 ? d.count : ''}</span>
                <span className="weekly-day-letter">{d.letter}</span>
              </div>
            ))}
          </div>
          <div className="weekly-wrap-pills">
            <button type="button" className="weekly-wrap-pill" onClick={() => onOpenGame?.('weekly')}>
              <Newspaper size={15} aria-hidden="true" />
              <span>
                Saturday paper:{' '}
                <strong>{thisWeekPaper ? `${thisWeekPaper.score}/${thisWeekPaper.total}` : 'Play now'}</strong>
              </span>
            </button>
            <button type="button" className="weekly-wrap-pill" onClick={() => onOpenGame?.('home')}>
              <Coffee size={15} aria-hidden="true" />
              <span>
                Coffee Run today: <strong>{coffeeDone}/{coffeeGames.length}</strong>
              </span>
            </button>
          </div>
        </div>
      </Card>

      <div className="stats-grid">
        <div className="stat-tile">
          <span className="stat-icon"><Target size={20} strokeWidth={1.75} aria-hidden="true" /></span>
          <div>
            <span className="stat-value">{fmt(totalPlaysAcrossGames)}</span>
            <span className="stat-title">Rounds played (all games)</span>
          </div>
        </div>
        <div className="stat-tile">
          <span className="stat-icon"><Flame size={20} strokeWidth={1.75} aria-hidden="true" /></span>
          <div>
            <span className="stat-value">{fmt(stats.streak || 0)}</span>
            <span className="stat-title">Day streak</span>
          </div>
        </div>
        <div className="stat-tile">
          <span className="stat-icon"><TrendingUp size={20} strokeWidth={1.75} aria-hidden="true" /></span>
          <div>
            <span className="stat-value">{accuracyNow}%</span>
            <span className="stat-title">Quiz accuracy</span>
          </div>
        </div>
        <div className="stat-tile">
          <span className="stat-icon"><Award size={20} strokeWidth={1.75} aria-hidden="true" /></span>
          <div>
            <span className="stat-value">{fmt(seenCount)} of {fmt(totalBank)}</span>
            <span className="stat-title">Questions seen</span>
          </div>
        </div>
      </div>

      <Card className="activity-card">
        <div className="activity-head">
          <h3><CalendarDays size={18} aria-hidden="true" /> Last 6 months</h3>
          <span className="activity-meta">
            {activeDays} active day{activeDays === 1 ? '' : 's'} · {fmt(totalActivityRounds)} round{totalActivityRounds === 1 ? '' : 's'} logged
          </span>
        </div>
        <div className="heatmap-grid" role="img" aria-label={`Activity over the last 6 months: ${activeDays} active days, ${totalActivityRounds} rounds`}>
          {heatDays.map((d) => (
            <span
              key={d.date}
              className="heat-cell"
              data-level={d.level}
              title={`${d.date}: ${d.count} round${d.count === 1 ? '' : 's'}`}
            />
          ))}
        </div>
      </Card>

      <Card className="games-table-card">
        <div className="games-table-head">
          <h3>Across all games</h3>
          <div className="chip-row" role="group" aria-label="Filter games table">
            <Chip active={!showAllGames} onClick={() => setShowAllGames(false)}>
              Played ({allGameRows.filter((r) => r.plays > 0).length})
            </Chip>
            <Chip active={showAllGames} onClick={() => setShowAllGames(true)}>
              All ({allGameRows.length})
            </Chip>
          </div>
        </div>
        <div className="games-table-wrap">
          <table className="games-table">
            <thead>
              <tr>
                <th scope="col" aria-sort={ariaSort('title')}>
                  <button type="button" className="sort-btn" onClick={() => toggleSort('title')}>
                    Game <span className="sort-arrow" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" aria-sort={ariaSort('section')}>
                  <button type="button" className="sort-btn" onClick={() => toggleSort('section')}>
                    Section <span className="sort-arrow" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="num" aria-sort={ariaSort('plays')}>
                  <button type="button" className="sort-btn" onClick={() => toggleSort('plays')}>
                    Plays <span className="sort-arrow" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="num" aria-sort={ariaSort('bestNum')}>
                  <button type="button" className="sort-btn" onClick={() => toggleSort('bestNum')}>
                    Best <span className="sort-arrow" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="num" aria-sort={ariaSort('bestMs')}>
                  <button type="button" className="sort-btn" onClick={() => toggleSort('bestMs')}>
                    Best time <span className="sort-arrow" aria-hidden="true" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleGameRows.map((r) => (
                <tr key={r.id}>
                  <td>
                    {onOpenGame ? (
                      <button type="button" className="table-game-link" onClick={() => onOpenGame(r.tab)}>
                        <GameIcon id={r.id} size={16} /> {r.title}
                      </button>
                    ) : (
                      <span className="table-game-link"><GameIcon id={r.id} size={16} /> {r.title}</span>
                    )}
                  </td>
                  <td className="muted-cell">{r.section}</td>
                  <td className="num" data-value={r.plays}>{fmt(r.plays)}</td>
                  <td className="num" data-value={r.bestNum}>{r.bestLabel}</td>
                  <td className="num" data-value={r.bestMs ?? ''}>{r.bestMs ? formatClock(r.bestMs) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {weakest && strongest && weakest.id !== strongest.id && (
        <div className="note note--focus">
          <CategoryIcon id={weakest.id} size={22} className="note-icon" aria-hidden="true" />
          <div>
            <h3>Drill next: {weakest.name}</h3>
            <p>
              You are on {weakest.accuracy}% there ({weakest.correct}/{weakest.total}) against{' '}
              {strongest.accuracy}% in {strongest.name}. That gap is {strongest.accuracy - weakest.accuracy}{' '}
              points, and closing it is worth more than anything else you could practise.
            </p>
          </div>
        </div>
      )}

      {unexplored.length > 0 && stats.totalQuizzes > 0 && (
        <div className="note">
          <Compass size={22} className="note-icon" aria-hidden="true" />
          <div>
            <h3>Not touched yet</h3>
            <p>
              {unexplored.map((c) => c.name).join(', ')}: no answers yet. Run a focused round before
              trusting the numbers above.
            </p>
          </div>
        </div>
      )}

      <Card className="rates">
        <h3>Quiz by category</h3>
        <ul className="rate-list">
          {breakdown.map((cat) => (
            <RateRow
              key={cat.id}
              icon={<CategoryIcon id={cat.id} size={18} aria-hidden="true" />}
              label={cat.name}
              correct={cat.correct}
              total={cat.total}
            />
          ))}
        </ul>
      </Card>

      <Card className="rates">
        <h3>Quiz by difficulty</h3>
        <ul className="rate-list">
          {DIFFICULTIES.map((d) => {
            const s = difficultyStats[d.id] || { total: 0, correct: 0 };
            return <RateRow key={d.id} label={d.label} hint={d.hint} correct={s.correct} total={s.total} />;
          })}
        </ul>
      </Card>

      {vaultSummary?.total > 0 && (
        <div className="note">
          <ShieldCheck size={22} className="note-icon" aria-hidden="true" />
          <div>
            <h3>
              {vaultSummary.due > 0
                ? `${vaultSummary.due} question${vaultSummary.due === 1 ? '' : 's'} due for revision`
                : 'Nothing due for revision right now'}
            </h3>
            <p>
              {vaultSummary.total} tracked in the vault
              {vaultSummary.struggling > 0 && `, ${vaultSummary.struggling} missed more than once`}.
              Questions return after {formatIntervals(INTERVALS)}. Clear all {GRADUATED_BOX} stages and
              they leave for good.
            </p>
          </div>
        </div>
      )}

      {profile && onImport && <ProgressTransfer profile={profile} onImport={onImport} />}

      <section aria-labelledby="milestones-title">
        <h3 id="milestones-title" className="milestones-title">Milestones</h3>
        <ul className="milestones">
          {milestones.map(({ title, desc, Glyph, unlocked, ratio, text }) => (
            <li key={title} className="milestone" data-done={unlocked}>
              <span className="milestone-icon"><Glyph size={20} strokeWidth={1.75} aria-hidden="true" /></span>
              <div className="milestone-body">
                <h4>{title}</h4>
                <p>{desc}</p>
                {unlocked ? (
                  <Pill variant="correct"><Check size={12} aria-hidden="true" /> Done</Pill>
                ) : (
                  <div className="milestone-progress">
                    {ratio !== null && <Meter value={ratio} max={1} label={`${title} progress`} />}
                    <span className="milestone-fraction">{text}</span>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
