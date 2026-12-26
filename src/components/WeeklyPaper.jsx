import React, { useEffect, useMemo, useState } from 'react';
import { Mic, Play, RotateCcw, Sparkles } from 'lucide-react';
import QuizSimulator from './QuizSimulator';
import { Button, Card, Pill } from './ui';
import { buildWeeklyPaper, themeForWeek } from '../lib/quizBuilder';
import { fetchWeeklyStats, submitWeeklyStats } from '../lib/communityStats';
import { saturdayKey, addDaysToKey } from '../lib/dates';
import { usePersistentState } from '../lib/persist';
import { HowButton, HowPanel } from '../games/shared/HowItWorks';

const PAST_WEEKS = 11;

const pretty = (key) =>
  new Date(`${key}T12:00:00`).toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

const prettyShort = (key) =>
  new Date(`${key}T12:00:00`).toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

const themeLabel = (theme) => {
  if (!theme) return null;
  return theme.kind === 'mystery' ? 'Mystery connection' : `Five on: ${theme.title}`;
};

/**
 * The Saturday paper: one 25-question, 5-round quiz a week, the same for everyone,
 * with a weekly Themed Five (or Only Connect-style Mystery Connection) in Round 3.
 * This week's paper plus the last eleven stay playable; your first score on each is
 * kept (replays and Host mode do not overwrite it).
 */
export default function WeeklyPaper({ scores, onPaperDone, onComplete, onMissed, onCorrect, vaultIds, onSaveToVault }) {
  const thisWeek = saturdayKey();
  const weeks = useMemo(
    () => Array.from({ length: PAST_WEEKS + 1 }, (_, i) => addDaysToKey(thisWeek, -7 * i)),
    [thisWeek]
  );
  // Saved so the round survives the app being closed (see src/lib/persist.js).
  // runId tells a replay apart from the saved run, so Replay starts fresh.
  const [open, setOpen] = usePersistentState('weekly_open', null); // week key being played
  const [runId, setRunId] = usePersistentState('weekly_run', 0);
  const [openMode, setOpenMode] = usePersistentState('weekly_mode', null);
  const [communityStats, setCommunityStats] = useState({});
  const paper = useMemo(() => (open ? buildWeeklyPaper(open) : null), [open]);

  useEffect(() => {
    if (!open) return undefined;
    let alive = true;
    fetchWeeklyStats(open).then((s) => {
      if (alive) setCommunityStats(s);
    });
    return () => {
      alive = false;
    };
  }, [open]);

  if (paper) {
    const first = scores[open];
    // A replay is practice: it must not count again towards quiz totals, the
    // streak or the vault, or replaying a paper would inflate all three.
    const counts = !first;
    const tLabel = themeLabel(paper.theme);
    return (
      <QuizSimulator
        key={`weekly-${open}-${runId}`}
        questions={paper.questions}
        rounds={paper.rounds}
        communityStats={communityStats}
        seed={paper.seed}
        saveAs="weekly"
        roundDate={open}
        saveId={`${open}:${runId}`}
        initialMode={openMode || undefined}
        title={`The Saturday paper · ${pretty(open)}`}
        subtitle={
          first
            ? `You scored ${first.score}/${first.total} on this paper first time round. This replay will not change it.`
            : `Five rounds of five, easy to hard${tLabel ? ` · Round 3: ${tLabel}` : ''}. Same paper for everyone this week.`
        }
        onComplete={(result) => {
          if (counts) {
            onComplete(result, open);
            submitWeeklyStats(open, result.answers).then((updated) => {
              if (updated) setCommunityStats(updated);
            });
          }
          onPaperDone(open, result);
        }}
        onMissed={counts ? onMissed : undefined}
        onCorrect={counts ? onCorrect : undefined}
        vaultIds={vaultIds}
        onSaveToVault={onSaveToVault}
        onNewQuiz={() => {
          setOpen(null);
          setOpenMode(null);
        }}
      />
    );
  }

  return (
    <Card className="weekly quiz-screen" data-section="weekend">
      <div className="screen-head">
        <div className="screen-title-row">
          <h2>The Saturday paper</h2>
          <HowButton />
        </div>
        <p>
          Twenty-five questions across five rounds, including a weekly Themed Five or Mystery Connection
          in Round 3. Play solo, switch to Recall, or open Host mode to read it aloud to the room.
        </p>
      </div>
      <HowPanel />
      <ul className="weekly-list">
        {weeks.map((w) => {
          const s = scores[w];
          const isCurrent = w === thisWeek;
          const theme = themeForWeek(w);
          const tLabel = themeLabel(theme);
          return (
            <li key={w} className="weekly-row" data-current={isCurrent}>
              <div className="weekly-when">
                <div className="weekly-title-line">
                  <strong>{isCurrent ? 'This week' : prettyShort(w)}</strong>
                  {isCurrent && <span className="weekly-date">{prettyShort(w)}</span>}
                </div>
                <div className="weekly-pills">
                  {tLabel && (
                    <Pill>
                      <Sparkles size={13} aria-hidden="true" /> {tLabel}
                    </Pill>
                  )}
                  <Pill variant={s ? 'accent' : 'neutral'}>{s ? `${s.score}/${s.total}` : 'not yet'}</Pill>
                </div>
              </div>
              <div className="weekly-row-actions">
                <Button
                  variant="tertiary"
                  size="sm"
                  aria-label={`Host the paper for ${pretty(w)} aloud`}
                  onClick={() => {
                    setOpenMode('host');
                    setRunId((r) => r + 1);
                    setOpen(w);
                  }}
                >
                  <Mic size={15} aria-hidden="true" /> Host
                </Button>
                <Button
                  variant={!s && isCurrent ? 'primary' : 'secondary'}
                  aria-label={`${s ? 'Replay' : 'Start'} the paper for ${pretty(w)}`}
                  onClick={() => {
                    setOpenMode(null);
                    setRunId((r) => r + 1);
                    setOpen(w);
                  }}
                >
                  {s ? <><RotateCcw size={16} aria-hidden="true" /> Replay</> : <><Play size={16} aria-hidden="true" /> Start</>}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
