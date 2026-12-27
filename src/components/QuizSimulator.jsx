import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  ArrowLeft, ArrowRight, Bookmark, Check, X, ChevronDown, Eye, Flag, Ghost,
  Mic, Plus, Scissors, Share2, Sparkles, Trash2, Trophy, Lightbulb, Zap
} from 'lucide-react';
import { loadLive, saveLive } from '../lib/persist';
import { shuffle } from '../lib/rng';
import { CATEGORIES } from '../data/categories';
import { challengeUrl } from '../lib/transfer';
import { dailyShare, shareDayOf } from '../lib/share';
import { localDateKey } from '../lib/dates';
import { FLAG_REASONS, clearFlag, setFlag, setPref, useFlags, usePrefs } from '../lib/prefs';
import { playSound } from '../lib/sound';
import { newClock } from '../lib/roundClock';
import BoardPanel from './BoardPanel';

// The rounds everyone gets the same: a result worth sharing.
const DAILY_SHARE = { daily: dailyShare('Daily five', 'daily'), weekly: dailyShare('Saturday paper', 'weekly') };
import { AnswerRow, Button, Chip, CategoryIcon, GameResults, MostMissed, Pill } from './ui';
import QuizOptions from './QuizOptions';
import { HowButton, HowPanel } from '../games/shared/HowItWorks';

const GRADES = [
  { min: 92, title: 'Quizmaster', note: 'You would win the pub.' },
  { min: 76, title: 'Saturday Scholar', note: 'Comfortably above the room.' },
  { min: 60, title: 'Coffee & Paper Regular', note: 'Respectable. The hard ones are where the gap is.' },
  { min: 40, title: 'Getting There', note: 'Work the weak categories and this moves fast.' },
  { min: 0, title: 'Warming Up', note: 'Read the explanations. That is where the gains are.' }
];

const WAGER_TOKENS = 3;
const DEFAULT_TEAMS = [
  { id: 't1', name: 'Team 1' },
  { id: 't2', name: 'Team 2' }
];

const gradeFor = (pct) => GRADES.find((g) => pct >= g.min);
const catName = (id) => CATEGORIES[id]?.name || 'General';
const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const capitalise = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

// What the one primary button on the results card says, by kind of quiz.
// Only where the button does not start the same kind of round again.
const NEW_ROUND_LABEL = { weekly: 'Back to the papers', challenge: 'Start my own round' };

function QuizTimer({ initial, onTick, hidden = false }) {
  const [s, setS] = useState(initial);
  useEffect(() => {
    const t = setInterval(() => setS((v) => v + 1), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    onTick(s);
  }, [s, onTick]);
  if (hidden) return null;
  return (
    <Pill icon="Clock" title="Time so far">
      <span className="visually-hidden">Time so far </span>
      {formatTime(s)}
    </Pill>
  );
}

export default function QuizSimulator({
  questions,
  rounds = null,
  communityStats = null,
  seed,
  roundDate = null,
  title = null,
  subtitle = null,
  suddenDeath = false,
  wager = false,
  ghost = null,
  initialMode = null,
  vaultIds = null,
  onSaveToVault = null,
  onComplete,
  onMissed,
  onCorrect,
  onNewQuiz,
  saveAs = null,
  saveId = null,
  saveSlot = saveAs
}) {
  const prefs = usePrefs();
  const flags = useFlags();

  const [saved] = useState(() => {
    if (!saveSlot) return null;
    const s = loadLive(`sim_${saveSlot}`);
    return s && s.id === String(saveId ?? seed) && s.count === questions.length ? s : null;
  });

  const [index, setIndex] = useState(saved?.index ?? 0);
  const [selected, setSelected] = useState(saved?.selected ?? null);
  const [answered, setAnswered] = useState(saved?.answered ?? false);
  const [answers, setAnswers] = useState(saved?.answers ?? []);
  const [score, setScore] = useState(saved?.score ?? 0);
  const [finished, setFinished] = useState(saved?.finished ?? false);

  const allowHost = !ghost && !suddenDeath && !wager;
  const startingMode = saved?.mode ?? (initialMode === 'host' && allowHost ? 'host' : prefs.defaultQuizMode);
  const [mode, setMode] = useState(startingMode);
  const [revealed, setRevealed] = useState(saved?.revealed ?? false);
  const [eliminated, setEliminated] = useState(saved?.eliminated ?? []);
  const [usedFiftyFifty, setUsedFiftyFifty] = useState(saved?.usedFiftyFifty ?? false);
  const [flagOpenId, setFlagOpenId] = useState(null);

  // Double-or-nothing confidence tokens.
  const [tokensLeft, setTokensLeft] = useState(saved?.tokensLeft ?? WAGER_TOKENS);
  const [wagerActive, setWagerActive] = useState(saved?.wagerActive ?? false);

  // Host / Couch mode state (read-aloud scoreboard).
  const [hostShowOpts, setHostShowOpts] = useState(false);
  const [teams, setTeams] = useState(saved?.teams ?? DEFAULT_TEAMS);
  const [hostHits, setHostHits] = useState(saved?.hostHits ?? {}); // { [qIndex]: { [teamId]: true } }
  const [newTeamName, setNewTeamName] = useState('');

  const [reviewFilter, setReviewFilter] = useState('all');
  const [expanded, setExpanded] = useState({});

  const elapsedRef = useRef(saved?.seconds ?? 0);
  const [seconds, setSeconds] = useState(saved?.seconds ?? 0);
  const [roundId] = useState(() => saved?.roundId || newClock().roundId);
  const onTick = useCallback((s) => {
    elapsedRef.current = s;
  }, []);
  const [shareState, setShareState] = useState(null);
  const [shareUrl, setShareUrl] = useState('');
  const completedRef = useRef(Boolean(saved?.finished));
  const restoredFinished = Boolean(saved?.finished);

  useEffect(() => {
    if (!saveSlot) return;
    saveLive(`sim_${saveSlot}`, {
      id: String(saveId ?? seed),
      count: questions.length,
      index, selected, answered, answers, score, finished, mode, revealed, eliminated, usedFiftyFifty,
      tokensLeft, wagerActive, teams, hostHits, roundId,
      seconds: elapsedRef.current
    });
  }, [
    saveSlot, saveId, seed, questions.length, index, selected, answered, answers, score,
    finished, mode, revealed, eliminated, usedFiftyFifty, tokensLeft, wagerActive, teams, hostHits, roundId
  ]);

  const answerById = useMemo(() => new Map(answers.map((a) => [a.id, a])), [answers]);
  const playedList = useMemo(
    () => (suddenDeath && finished ? questions.slice(0, answers.length) : questions),
    [suddenDeath, finished, questions, answers.length]
  );

  // Shares the paper AND (once finished in solo mode) your ghost trail so a
  // friend can race your exact score question-by-question.
  const shareChallenge = async () => {
    const ghostPayload =
      finished && mode !== 'host' && playedList.length > 0
        ? {
            name: prefs.ghostName?.trim() || 'Your friend',
            bits: playedList.map((q) => (answerById.get(q.id)?.isCorrect ? '1' : '0')).join('')
          }
        : null;
    const url = challengeUrl(playedList, seed, ghostPayload);
    setShareUrl(url);
    try {
      await navigator.clipboard.writeText(url);
      setShareState('copied');
      setTimeout(() => setShareState(null), 2500);
    } catch {
      setShareState('failed');
    }
  };

  const current = questions[index];

  const recordAnswer = (question, chosenIndex, isCorrect) => {
    const doubled = wager && wagerActive;
    const pts = doubled ? (isCorrect ? 2 : -1) : isCorrect ? 1 : 0;
    if (doubled) {
      setTokensLeft((t) => Math.max(0, t - 1));
      setWagerActive(false);
    }
    setAnswers((prev) => [
      ...prev,
      {
        id: question.id,
        category: question.category,
        difficulty: question.difficulty,
        chosenIndex,
        correctIndex: question.correctIndex,
        isCorrect,
        doubled,
        pts
      }
    ]);
    if (isCorrect) {
      setScore((s) => s + 1);
      playSound('correct');
      onCorrect?.(question.id);
    } else {
      playSound('wrong');
      onMissed?.(question);
    }
  };

  const handleSelect = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    recordAnswer(current, idx, idx === current.correctIndex);
  };

  const handleSelfGrade = (gotIt) => {
    setRevealed(true);
    setAnswered(true);
    recordAnswer(current, gotIt ? current.correctIndex : -1, gotIt);
  };

  const removeTwoOptions = () => {
    if (usedFiftyFifty || answered) return;
    const wrong = current.options.map((_, i) => i).filter((i) => i !== current.correctIndex);
    setEliminated(shuffle(wrong).slice(0, 2));
    setUsedFiftyFifty(true);
  };

  const lastAnswer = answers[answers.length - 1];
  const suddenDeathEnded = suddenDeath && answered && lastAnswer?.id === current?.id && lastAnswer?.isCorrect === false;

  const next = () => {
    setFlagOpenId(null);
    if (!suddenDeathEnded && index < questions.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
      setRevealed(false);
      setEliminated([]);
      setUsedFiftyFifty(false);
      setWagerActive(false);
      setHostShowOpts(false);
      return;
    }
    setSeconds(elapsedRef.current);
    setFinished(true);
  };

  const hostPrev = () => {
    if (index <= 0) return;
    setFlagOpenId(null);
    setIndex((i) => i - 1);
    setRevealed(false);
    setHostShowOpts(false);
  };

  const toggleTeamHit = (teamId) => {
    setHostHits((prev) => {
      const row = { ...(prev[index] || {}) };
      if (row[teamId]) delete row[teamId];
      else row[teamId] = true;
      return { ...prev, [index]: row };
    });
  };

  const addTeam = () => {
    const clean = newTeamName.trim().slice(0, 20);
    if (!clean || teams.length >= 6) return;
    setTeams((prev) => [...prev, { id: `t_${Date.now()}`, name: clean }]);
    setNewTeamName('');
  };

  const removeTeam = (id) => {
    if (teams.length <= 1) return;
    setTeams((prev) => prev.filter((t) => t.id !== id));
  };

  const teamScore = (teamId) =>
    Object.values(hostHits).reduce((n, row) => n + (row?.[teamId] ? 1 : 0), 0);

  const boardId = saveAs === 'weekly' ? 'weekly:paper' : saveAs === 'daily' ? 'daily:five' : null;

  // Report solo results once (Host mode never pollutes personal stats/vault).
  useEffect(() => {
    if (!finished || completedRef.current || mode === 'host') return;
    completedRef.current = true;
    const playedQuestions = suddenDeath ? questions.slice(0, answers.length) : questions;
    const ms = Math.max(1000, Math.round(elapsedRef.current * 1000));
    const time = boardId ? { roundId, board: boardId, activeMs: ms, wallMs: ms } : null;
    onComplete?.({
      score,
      total: playedQuestions.length,
      answers,
      questionIds: playedQuestions.map((q) => q.id),
      ...(time ? { time } : {})
    });
  }, [finished, mode, score, answers, questions, suddenDeath, onComplete, boardId, roundId]);

  const wagerPoints = useMemo(
    () => answers.reduce((sum, a) => sum + (typeof a.pts === 'number' ? a.pts : a.isCorrect ? 1 : 0), 0),
    [answers]
  );

  // Ghost tally through the questions answered so far.
  const ghostCountSoFar = useMemo(() => {
    if (!ghost?.bits?.length) return 0;
    const upto = Math.min(answers.length, ghost.bits.length);
    let n = 0;
    for (let i = 0; i < upto; i++) if (ghost.bits[i]) n++;
    return n;
  }, [ghost, answers.length]);

  const reviewRows = useMemo(
    () =>
      playedList
        .map((q, i) => ({ q, i, a: answerById.get(q.id) || {} }))
        .filter(({ a }) => {
          if (mode === 'host') return true;
          if (reviewFilter === 'missed') return a.isCorrect === false;
          if (reviewFilter === 'correct') return a.isCorrect === true;
          return true;
        }),
    [playedList, answerById, reviewFilter, mode]
  );

  if (!questions?.length) {
    return (
      <div className="card empty-state">
        <h3>No questions match those filters</h3>
        <p>Widen the category or difficulty selection and start again.</p>
      </div>
    );
  }

  // ------------------------------------------------------------- host results
  if (finished && mode === 'host') {
    const ranked = [...teams]
      .map((t) => ({ ...t, pts: teamScore(t.id) }))
      .sort((a, b) => b.pts - a.pts);
    const topScore = ranked[0]?.pts ?? 0;
    const winners = ranked.filter((t) => t.pts === topScore && topScore > 0);
    const hero =
      winners.length === 1
        ? `${winners[0].name} wins`
        : winners.length > 1
          ? `Tie at ${topScore}`
          : 'Round complete';

    return (
      <GameResults
        data-section="weekend"
        className="quiz-results"
        eyebrow={`${title ?? 'Hosted round'} · Couch scoreboard`}
        hero={hero}
        verdict={
          topScore > 0
            ? `${topScore} of ${questions.length}. Hosted rounds do not affect your personal stats.`
            : `${questions.length} questions read aloud. Hosted rounds do not affect your personal stats.`
        }
        celebrate={topScore > 0 && !restoredFinished}
        onPlayAgain={onNewQuiz}
        playAgainLabel={NEW_ROUND_LABEL[saveAs] || 'New round'}
      >
        <ul className="host-podium">
          {ranked.map((t, idx) => (
            <li key={t.id} className="host-podium-row" data-winner={t.pts === topScore && topScore > 0}>
              <span className="host-rank">
                {idx === 0 && topScore > 0 ? <Trophy size={16} aria-hidden="true" /> : `#${idx + 1}`}
              </span>
              <strong>{t.name}</strong>
              <span className="host-pts">{t.pts} / {questions.length}</span>
            </li>
          ))}
        </ul>

        <section className="sheet" aria-labelledby="sheet-title">
          <h3 id="sheet-title" className="sheet-title">Full answer sheet</h3>
          <ul className="sheet-list">
            {questions.map((q, i) => (
              <li key={q.id} className="sheet-item">
                <div className="host-sheet-row">
                  <span className="host-sheet-q"><strong>Q{i + 1}.</strong> {q.question}</span>
                  <Pill variant="correct">{q.answer}</Pill>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </GameResults>
    );
  }

  // ------------------------------------------------------------- solo results
  if (finished) {
    const total = playedList.length;
    const pct = total ? Math.round((score / total) * 100) : 0;
    const grade = gradeFor(pct);
    const missedCount = total - score;

    const perCategory = {};
    for (const a of answers) {
      const c = (perCategory[a.category] ||= { total: 0, correct: 0 });
      c.total++;
      if (a.isCorrect) c.correct++;
    }
    const categoryEntries = Object.entries(perCategory);
    const weakest = categoryEntries
      .filter(([, v]) => v.total >= 2)
      .sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total)[0];
    const missedByCategory = categoryEntries
      .filter(([, v]) => v.correct < v.total)
      .sort((a, b) => b[1].total - b[1].correct - (a[1].total - a[1].correct))
      .slice(0, 3)
      .map(([key, v]) => ({ key, seen: v.total, correct: v.correct }));

    const roundBreakdown = rounds
      ? rounds.map((r) => {
          const slice = playedList.slice(r.start, r.start + r.count);
          const hits = slice.map((q) => answerById.get(q.id)?.isCorrect === true);
          const right = hits.filter(Boolean).length;
          const displayLabel = r.kind === 'mystery' && r.revealTitle ? `Mystery: ${r.revealTitle}` : r.label;
          return { ...r, displayLabel, hits, right, total: slice.length };
        })
      : null;

    const shareRows = roundBreakdown
      ? roundBreakdown.map((r) => {
          // Keep Round 3 Mystery Connection spoiler-free in shared text while
          // still naming the themed round cleanly.
          const tag = r.kind === 'mystery' ? '★ Mystery' : r.kind === 'themed' ? `★ ${r.label}` : r.label;
          return `R${r.number} ${tag} · ${r.hits.map((ok) => (ok ? '🟩' : '🟥')).join('')} ${r.right}/${r.total}`;
        })
      : undefined;

    const hardestCommunity = communityStats
      ? playedList
          .map((q, i) => ({ q, i, stat: communityStats[q.id] }))
          .filter((x) => x.stat && x.stat.plays >= 3)
          .sort((a, b) => a.stat.pct - b.stat.pct)[0]
      : null;

    const allExpanded = Object.keys(expanded).length === total && Object.values(expanded).every(Boolean);
    const today = shareDayOf(saveAs === 'daily' ? roundDate : null);
    const eyebrow = `${title ?? (suddenDeath ? 'Sudden death' : 'Quiz round')}${saveAs === 'weekly' ? '' : ` · ${today}`}`;

    const ghostDiff = ghost ? score - ghost.score : 0;
    const ghostVerdict = ghost
      ? ghostDiff > 0
        ? `You beat ${ghost.name} by ${ghostDiff} (${score}/${total} vs ${ghost.score}/${ghost.total}).`
        : ghostDiff < 0
          ? `${ghost.name} edged you by ${Math.abs(ghostDiff)} (${score}/${total} vs ${ghost.score}/${ghost.total}).`
          : `Dead heat with ${ghost.name} at ${score}/${total}!`
      : null;

    return (
      <GameResults
        data-section="weekend"
        className="quiz-results"
        eyebrow={eyebrow}
        hero={suddenDeath ? `${score} in a row` : wager ? `${wagerPoints} pts` : undefined}
        score={score}
        total={total}
        verdict={
          ghostVerdict
            ? ghostVerdict
            : suddenDeath
              ? score === questions.length
                ? `Cleared all ${questions.length} without a single miss.`
                : `Run ended on question ${total}.`
              : wager
                ? `${score} of ${total} right (${pct}%) with Double or Nothing active.`
                : `${grade.title}. ${grade.note}`
        }
        squares={roundBreakdown ? undefined : playedList.map((q) => answerById.get(q.id)?.isCorrect === true)}
        shareRows={shareRows}
        celebrate={(ghost ? ghostDiff > 0 : suddenDeath ? score === questions.length : score === total) && !restoredFinished}
        onPlayAgain={onNewQuiz}
        playAgainLabel={NEW_ROUND_LABEL[saveAs]}
        share={DAILY_SHARE[saveAs] && { ...DAILY_SHARE[saveAs], date: saveAs === 'daily' ? roundDate : roundDate || localDateKey() }}
        onChangeSettings={shareChallenge}
        settingsLabel={
          shareState === 'copied' ? (
            <><Check size={18} /> Ghost link copied</>
          ) : ghost ? (
            <><Ghost size={18} /> Send your score back</>
          ) : (
            <><Share2 size={18} /> Beat my score link</>
          )
        }
        mostMissed={
          <MostMissed title="Missed most in" items={missedByCategory} labelOf={catName} />
        }
      >
        {ghost && (
          <div className="ghost-summary" data-outcome={ghostDiff > 0 ? 'win' : ghostDiff < 0 ? 'loss' : 'tie'}>
            <div className="ghost-summary-head">
              <Ghost size={18} aria-hidden="true" />
              <strong>Head-to-head vs {ghost.name}</strong>
            </div>
            <div className="ghost-bars">
              <div><span>You</span><strong>{score} / {total}</strong></div>
              <div><span>{ghost.name}</span><strong>{ghost.score} / {ghost.total}</strong></div>
            </div>
          </div>
        )}

        <div className="ghost-name-bar">
          <label htmlFor="ghost-name-input">Your name on challenge links</label>
          <input
            id="ghost-name-input"
            type="text"
            maxLength={24}
            placeholder="e.g. Pete"
            value={prefs.ghostName}
            onChange={(e) => setPref({ ghostName: e.target.value })}
          />
        </div>

        {shareState === 'failed' && (
          <div className="quiz-note" role="status">
            <p>Could not reach the clipboard. Here is the link to copy by hand.</p>
            <textarea className="transfer-box" readOnly rows={2} value={shareUrl} aria-label="Challenge link" onFocus={(e) => e.target.select()} />
          </div>
        )}

        {roundBreakdown && (
          <div className="paper-scorecard" aria-label="Score by round">
            <h3 className="paper-scorecard-title">Round breakdown</h3>
            <ul className="paper-rounds">
              {roundBreakdown.map((r) => (
                <li key={r.number} className="paper-round-row" data-themed={r.kind !== 'standard'}>
                  <span className="paper-round-name">
                    <span className="paper-round-num">R{r.number}</span>
                    <span>{r.displayLabel}</span>
                  </span>
                  <span className="paper-round-dots" aria-hidden="true">
                    {r.hits.map((ok, idx) => (
                      <span key={idx} className="paper-dot" data-right={ok ? 'true' : 'false'} />
                    ))}
                  </span>
                  <strong className="paper-round-score">{r.right}/{r.total}</strong>
                </li>
              ))}
            </ul>
          </div>
        )}

        <dl className="quiz-stats">
          <div><dt>Accuracy</dt><dd>{pct}%</dd></div>
          <div><dt>Time taken</dt><dd>{formatTime(seconds)}</dd></div>
          <div><dt>Per question</dt><dd>{formatTime(Math.round(seconds / Math.max(1, total)))}</dd></div>
          <div><dt>{wager ? 'Points' : 'Added to vault'}</dt><dd>{wager ? wagerPoints : missedCount}</dd></div>
        </dl>

        {boardId && (
          <BoardPanel
            time={{
              roundId,
              board: boardId,
              activeMs: Math.max(1000, Math.round(seconds * 1000)),
              wallMs: Math.max(1000, Math.round(seconds * 1000))
            }}
          />
        )}

        {hardestCommunity && (
          <p className="quiz-note">
            <Sparkles size={18} aria-hidden="true" />
            <span>
              <strong>Hardest question this week: Q{hardestCommunity.i + 1}</strong> — only{' '}
              {hardestCommunity.stat.pct}% of players got it right ({hardestCommunity.stat.plays} played).
            </span>
          </p>
        )}

        {weakest && (
          <p className="quiz-note">
            <Lightbulb size={18} aria-hidden="true" />
            <span>
              <strong>Weakest this round: {catName(weakest[0])}</strong>, {weakest[1].correct} of {weakest[1].total} right.
              A focused round on it is the fastest way to move your total.
            </span>
          </p>
        )}

        <section className="sheet" aria-labelledby="sheet-title">
          <h3 id="sheet-title" className="sheet-title">Answer sheet</h3>
          <p className="sheet-sub">
            Every question with its explanation and memory hook. This is the part that improves your score.
          </p>

          <div className="sheet-tools">
            <div className="chip-row" role="group" aria-label="Filter answers">
              {[
                ['all', `All (${total})`],
                ['missed', `Missed (${missedCount})`],
                ['correct', `Correct (${score})`]
              ].map(([key, label]) => (
                <Chip key={key} active={reviewFilter === key} onClick={() => setReviewFilter(key)}>
                  {label}
                </Chip>
              ))}
            </div>
            <button
              type="button"
              className="btn-text-toggle"
              onClick={() => {
                const nextState = {};
                questions.forEach((_, i) => { nextState[i] = !allExpanded; });
                setExpanded(nextState);
              }}
            >
              {allExpanded ? 'Collapse all' : 'Expand all'}
            </button>
          </div>

          {reviewRows.length === 0 ? (
            <p className="sheet-empty">Nothing matches that filter.</p>
          ) : (
            <ul className="sheet-list">
              {reviewRows.map(({ q, i, a }) => {
                const correct = a.isCorrect === true;
                const isOpen = !!expanded[i];
                const drawerId = `sheet-${q.id}`;
                const ghostGot = ghost?.bits?.[i];
                return (
                  <li key={q.id} className="sheet-item">
                    <AnswerRow
                      as="button"
                      type="button"
                      className="sheet-row"
                      state={correct ? 'got' : 'missed'}
                      lead={`Q${i + 1}`}
                      trail={<ChevronDown className="sheet-chevron" size={18} aria-hidden="true" data-open={isOpen} />}
                      aria-expanded={isOpen}
                      aria-controls={drawerId}
                      onClick={() => setExpanded((p) => ({ ...p, [i]: !p[i] }))}
                    >
                      <span className="sheet-q">
                        <CategoryIcon id={q.category} size={16} aria-hidden="true" />
                        <span className="sheet-q-text">{q.question}</span>
                      </span>
                      <span className="sheet-answers">
                        {a.doubled && (
                          <Pill variant={correct ? 'correct' : 'wrong'}>{correct ? '+2 (2x)' : '-1 (2x)'}</Pill>
                        )}
                        {typeof ghostGot === 'boolean' && (
                          <Pill variant="neutral">{ghost.name}: {ghostGot ? '✓' : '✗'}</Pill>
                        )}
                        {!correct && a.chosenIndex >= 0 && (
                          <Pill variant="wrong" icon="X"><span className="visually-hidden">Your answer: </span>{q.options[a.chosenIndex]}</Pill>
                        )}
                        <Pill variant="correct" icon="Check"><span className="visually-hidden">Correct answer: </span>{q.answer}</Pill>
                      </span>
                    </AnswerRow>
                    {isOpen && (
                      <div className="sheet-drawer" id={drawerId}>
                        <ul className="sheet-opts">
                          {q.options.map((opt, oi) => {
                            const isRight = oi === q.correctIndex;
                            const isMine = oi === a.chosenIndex && !correct;
                            return (
                              <li key={oi} className="sheet-opt" data-state={isRight ? 'correct' : isMine ? 'wrong' : 'idle'}>
                                <span className="option-key" aria-hidden="true">{String.fromCharCode(65 + oi)}</span>
                                <span className="option-label">{opt}</span>
                                {isRight && <><Check size={16} aria-hidden="true" /><span className="visually-hidden">Correct answer</span></>}
                                {isMine && <><X size={16} aria-hidden="true" /><span className="visually-hidden">Your answer</span></>}
                              </li>
                            );
                          })}
                        </ul>
                        <p className="explain-text">{q.explanation}</p>
                        <p className="tip"><strong>Remember it:</strong> {q.hook}</p>
                        <div className="q-tools">
                          {correct && onSaveToVault && (
                            <Button
                              variant="tertiary"
                              size="sm"
                              onClick={() => onSaveToVault(q)}
                              disabled={Boolean(vaultIds?.has(q.id))}
                            >
                              <Bookmark size={14} aria-hidden="true" />
                              {vaultIds?.has(q.id) ? 'Saved in vault' : 'Save to vault'}
                            </Button>
                          )}
                          <Button
                            variant="tertiary"
                            size="sm"
                            onClick={() => setFlagOpenId((cur) => (cur === q.id ? null : q.id))}
                            aria-expanded={flagOpenId === q.id}
                          >
                            <Flag size={14} aria-hidden="true" />
                            {flags[q.id] ? 'Flagged' : 'Flag question'}
                          </Button>
                        </div>
                        {flagOpenId === q.id && (
                          <div className="flag-bar" role="group" aria-label="Flag reason">
                            {FLAG_REASONS.map((r) => (
                              <Chip
                                key={r.id}
                                active={flags[q.id]?.reason === r.id}
                                onClick={() => { setFlag(q.id, r.id, q.question); setFlagOpenId(null); }}
                              >
                                {r.label}
                              </Chip>
                            ))}
                            {flags[q.id] && (
                              <Chip onClick={() => { clearFlag(q.id); setFlagOpenId(null); }}>Remove flag</Chip>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </GameResults>
    );
  }

  // ------------------------------------------------------------- question
  const currentRound = current.round || null;
  const ghostThisQ = ghost && answered && index < ghost.bits.length ? ghost.bits[index] : null;

  return (
    <div className="quiz-simulator quiz-screen" data-section="weekend">
      {title && (
        <div className="screen-head">
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
      )}

      {ghost && (
        <div className="ghost-banner" role="status">
          <Ghost size={16} aria-hidden="true" />
          <span>
            Racing <strong>{ghost.name}</strong> ({ghost.score}/{ghost.total}) · Live: You {score} vs {ghost.name} {ghostCountSoFar}
          </span>
        </div>
      )}

      <div className="quiz-top-bar">
        <div className="quiz-progress">
          <div className="quiz-progress-text">
            <span>{suddenDeath ? `Streak ${score} · Q${index + 1}` : `Question ${index + 1} of ${questions.length}`}</span>
            {mode === 'host' ? (
              <Pill variant="accent"><Mic size={13} aria-hidden="true" /> Host mode</Pill>
            ) : wager ? (
              <Pill variant="accent">{wagerPoints} pts · {tokensLeft}×2x left</Pill>
            ) : (
              <Pill variant="accent">{suddenDeath ? 'Sudden death' : `Score ${score}`}</Pill>
            )}
          </div>
          <div
            className="meter"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={0}
            aria-valuemax={questions.length}
            aria-valuenow={index + 1}
          >
            <div className="meter-fill" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
          </div>
        </div>

        <div className="quiz-modes">
          <Chip
            active={mode === 'multiple_choice'}
            onClick={() => setMode('multiple_choice')}
            title="Four options, pick one"
          >
            Multiple choice
          </Chip>
          <Chip
            active={mode === 'recall'}
            onClick={() => setMode('recall')}
            title="No options. Answer in your head, then reveal"
          >
            Recall
          </Chip>
          {allowHost && (
            <Chip
              active={mode === 'host'}
              onClick={() => setMode('host')}
              title="Read aloud to the room with a couch scoreboard"
            >
              <Mic size={14} aria-hidden="true" /> Host
            </Chip>
          )}
          <QuizTimer initial={elapsedRef.current} onTick={onTick} hidden={prefs.hideClocks || mode === 'host'} />
          <HowButton />
        </div>
      </div>
      <HowPanel />

      {currentRound && (
        <div className="round-banner" data-themed={currentRound.kind !== 'standard'}>
          <span className="round-banner-tag">
            {currentRound.kind !== 'standard' && <Sparkles size={14} aria-hidden="true" />}
            Round {currentRound.number} · {currentRound.label}
          </span>
          {currentRound.blurb && <span className="round-banner-blurb">{currentRound.blurb}</span>}
        </div>
      )}

      <div className="card question-card">
        <div className="question-header">
          <Pill>
            <CategoryIcon id={current.category} size={14} aria-hidden="true" /> {catName(current.category)}
          </Pill>
          <Pill>{capitalise(current.difficulty)}</Pill>
          {wager && !answered && mode !== 'host' && (
            <Chip
              active={wagerActive}
              disabled={!wagerActive && tokensLeft <= 0}
              onClick={() => setWagerActive((v) => !v)}
              title="Double or nothing: +2 if right, -1 if wrong"
            >
              <Zap size={14} aria-hidden="true" /> {wagerActive ? 'Confident 2x ON' : `Confident 2x (${tokensLeft})`}
            </Chip>
          )}
        </div>

        <h2 className={`question-text${mode === 'host' ? ' host-question-text' : ''}`}>{current.question}</h2>

        {mode === 'multiple_choice' && (
          <>
            <QuizOptions
              options={current.options}
              correctIndex={current.correctIndex}
              selected={selected}
              answered={answered}
              eliminated={eliminated}
              onSelect={handleSelect}
            />

            {!answered && (
              <div className="hint-section">
                <Button variant="tertiary" onClick={removeTwoOptions} disabled={usedFiftyFifty}>
                  <Scissors size={16} aria-hidden="true" />
                  {usedFiftyFifty ? 'Two options removed' : 'Fifty-fifty: remove two wrong answers'}
                </Button>
              </div>
            )}
          </>
        )}

        {mode === 'recall' && (
          <div className="recall-box">
            {!revealed ? (
              <>
                <p>Answer it in your head first, the way you would reading the paper. No options.</p>
                <Button variant="secondary" onClick={() => setRevealed(true)}>
                  <Eye size={18} aria-hidden="true" /> Reveal answer
                </Button>
              </>
            ) : (
              <>
                <div>
                  <span className="eyebrow">Answer</span>
                  <p className="recall-answer">{current.answer}</p>
                </div>
                {!answered && (
                  <div className="recall-grade">
                    <p>Did you get it?</p>
                    <div className="recall-grade-btns">
                      <Button variant="correct" onClick={() => handleSelfGrade(true)}>
                        <Check size={18} aria-hidden="true" /> Got it
                      </Button>
                      <Button variant="wrong" onClick={() => handleSelfGrade(false)}>
                        <X size={18} aria-hidden="true" /> Missed it
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {mode === 'host' && (
          <div className="host-box">
            <div className="host-controls">
              <Button variant="secondary" onClick={() => setRevealed((r) => !r)}>
                <Eye size={17} aria-hidden="true" /> {revealed ? 'Hide answer' : 'Reveal answer'}
              </Button>
              <Button variant="tertiary" onClick={() => setHostShowOpts((s) => !s)}>
                {hostShowOpts ? 'Hide A–D options' : 'Show A–D options'}
              </Button>
            </div>

            {hostShowOpts && (
              <ol className="host-opts">
                {current.options.map((opt, oi) => (
                  <li key={oi} data-right={revealed && oi === current.correctIndex ? 'true' : undefined}>
                    <span className="option-key" aria-hidden="true">{String.fromCharCode(65 + oi)}</span>
                    <span>{opt}</span>
                  </li>
                ))}
              </ol>
            )}

            {revealed && (
              <div className="host-answer-card">
                <span className="eyebrow">Answer</span>
                <p className="recall-answer">{current.answer}</p>
                <p className="explain-text">{current.explanation}</p>
                <p className="tip"><strong>Remember it:</strong> {current.hook}</p>
              </div>
            )}

            <div className="host-board" aria-label="Couch scoreboard">
              <div className="host-board-head">
                <span className="eyebrow">Couch scoreboard (tap +1 for this question)</span>
              </div>
              <div className="host-teams">
                {teams.map((t) => {
                  const hitHere = Boolean(hostHits[index]?.[t.id]);
                  return (
                    <div key={t.id} className="host-team" data-hit={hitHere}>
                      <input
                        type="text"
                        className="host-team-name"
                        aria-label="Team name"
                        maxLength={20}
                        value={t.name}
                        onChange={(e) =>
                          setTeams((prev) => prev.map((x) => (x.id === t.id ? { ...x, name: e.target.value } : x)))
                        }
                      />
                      <span className="host-team-pts">{teamScore(t.id)}</span>
                      <Button
                        variant={hitHere ? 'correct' : 'secondary'}
                        size="sm"
                        onClick={() => toggleTeamHit(t.id)}
                        aria-pressed={hitHere}
                      >
                        {hitHere ? <><Check size={14} aria-hidden="true" /> +1</> : '+1'}
                      </Button>
                      {teams.length > 1 && (
                        <button
                          type="button"
                          className="host-team-del"
                          aria-label={`Remove ${t.name}`}
                          onClick={() => removeTeam(t.id)}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              {teams.length < 6 && (
                <div className="host-add-team">
                  <input
                    type="text"
                    maxLength={20}
                    placeholder="Add player or team…"
                    value={newTeamName}
                    onChange={(e) => setNewTeamName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addTeam()}
                  />
                  <Button variant="tertiary" size="sm" onClick={addTeam} disabled={!newTeamName.trim()}>
                    <Plus size={14} aria-hidden="true" /> Add
                  </Button>
                </div>
              )}
            </div>

            <div className="host-nav">
              <Button variant="secondary" onClick={hostPrev} disabled={index === 0}>
                <ArrowLeft size={16} aria-hidden="true" /> Prev
              </Button>
              <Button variant="primary" onClick={next}>
                <span>{index < questions.length - 1 ? 'Next question' : 'Final scoreboard'}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {answered && mode !== 'host' && ghostThisQ !== null && (
          <div
            className="ghost-verdict"
            data-swing={lastAnswer?.isCorrect === ghostThisQ ? 'even' : lastAnswer?.isCorrect ? 'gain' : 'drop'}
            role="status"
          >
            <Ghost size={15} aria-hidden="true" />
            <span>
              {lastAnswer?.isCorrect && ghostThisQ && `${ghost.name} got this too ✓`}
              {lastAnswer?.isCorrect && !ghostThisQ && `${ghost.name} missed this ✗ — you gain a point!`}
              {!lastAnswer?.isCorrect && ghostThisQ && `${ghost.name} got this ✓ — they pull ahead.`}
              {!lastAnswer?.isCorrect && !ghostThisQ && `${ghost.name} missed this one too ✗`}
            </span>
          </div>
        )}

        {answered && mode !== 'host' && (
          <div className="next-action-bar">
            <Button variant="primary" className="next-btn" onClick={next} autoFocus>
              <span>{!suddenDeathEnded && index < questions.length - 1 ? 'Next question' : 'See results'}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
        )}

        {answered && mode !== 'host' && (
          <div className="explain">
            <div className="explain-head">
              <span className="eyebrow">Why</span>
              {communityStats?.[current.id]?.plays >= 3 && (
                <Pill variant="neutral">
                  {communityStats[current.id].pct <= 35
                    ? `Only ${communityStats[current.id].pct}% of players got this`
                    : `${communityStats[current.id].pct}% of players got this`}
                </Pill>
              )}
            </div>
            <p className="explain-text">{current.explanation}</p>
            <p className="tip"><strong>Remember it:</strong> {current.hook}</p>
            <div className="q-tools">
              {lastAnswer?.isCorrect && onSaveToVault && (
                <Button
                  variant="tertiary"
                  size="sm"
                  onClick={() => onSaveToVault(current)}
                  disabled={Boolean(vaultIds?.has(current.id))}
                >
                  <Bookmark size={14} aria-hidden="true" />
                  {vaultIds?.has(current.id) ? 'Saved in vault' : 'Save to vault'}
                </Button>
              )}
              <Button
                variant="tertiary"
                size="sm"
                onClick={() => setFlagOpenId((cur) => (cur === current.id ? null : current.id))}
                aria-expanded={flagOpenId === current.id}
              >
                <Flag size={14} aria-hidden="true" />
                {flags[current.id] ? 'Flagged' : 'Flag question'}
              </Button>
            </div>
            {flagOpenId === current.id && (
              <div className="flag-bar" role="group" aria-label="Flag reason">
                {FLAG_REASONS.map((r) => (
                  <Chip
                    key={r.id}
                    active={flags[current.id]?.reason === r.id}
                    onClick={() => { setFlag(current.id, r.id, current.question); setFlagOpenId(null); }}
                  >
                    {r.label}
                  </Chip>
                ))}
                {flags[current.id] && (
                  <Chip onClick={() => { clearFlag(current.id); setFlagOpenId(null); }}>Remove flag</Chip>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
