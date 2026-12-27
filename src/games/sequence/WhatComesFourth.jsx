import React, { useState } from 'react';
import { Check, Eye, EyeOff, X } from 'lucide-react';
import { SEQUENCES } from '../../data/sequences';
import { buildSequenceRounds, SEQ_CLUES, SEQ_ROUNDS, sequencePoints } from './sequenceLogic';
import { localDateKey } from '../../lib/dates';
import { useDaySave, daysOwn, clearDay } from '../../lib/day';
import { gameEntry } from '../../lib/gameStats';
import { finishClock, newClock, validClock } from '../../lib/roundClock';
import { dailyShare } from '../../lib/share';
import { AnswerRow, Button, Chip, GameCard, GameResults, Pill, EarlierDays } from '../../components/ui';
import { Ask, GameSetup, NextBar, Option, OptionGrid, PlayHead } from '../shared/Play';
import { ClockPill, RoundTime } from '../shared/RoundClock';
import { clockSetter, useRoundClock } from '../shared/useRoundClock';

const boardOf = (g) => `what-comes-4th:${g.daily ? 'daily' : 'random'}`;
const MAX_POINTS = SEQ_ROUNDS * 5;

/**
 * What comes 4th?: classic Only Connect sequences. Up to 3 clues appear in
 * sequence — call the 4th item as early as you dare (5 pts after 1 clue,
 * 3 after 2, 2 after 3). Includes Recall mode to hide the four options.
 */
export default function WhatComesFourth({ stats, times = {}, onRoundComplete, onExit }) {
  const [game, setGame, day] = useDaySave('what_comes_4th');
  const [recallMode, setRecallMode] = useState(false);
  const [recallRevealed, setRecallRevealed] = useState(false);
  const entry = gameEntry(stats, 'what-comes-4th');
  const clock = validClock(game?.clock);
  const showing = Boolean(game && (game.results.length > game.index || game.index >= game.rounds.length));
  useRoundClock(clock, clockSetter(setGame), showing);

  const start = (daily) => {
    if (!daily) clearDay();
    const date = daily ? day || localDateKey() : localDateKey();
    const seed = daily ? date : `${Date.now()}`;
    setRecallRevealed(false);
    setGame({ daily, date, rounds: buildSequenceRounds(SEQUENCES, { seed }), index: 0, shown: 1, results: [], clock: newClock() });
  };

  if (!game) {
    return (
      <GameSetup
        title="What comes 4th?"
        section="puzzles"
        onExit={onExit}
        record={
          <>
            Three clues in order, revealed one at a time. Call the 4th item as early as you dare: 5 points after one clue, 3 after two, 2 after three. Five rounds.
            {entry.plays ? ` ${entry.plays} played · best ${entry.best}/${MAX_POINTS}.` : ''}
          </>
        }
        note={`${SEQUENCES.length} handcrafted Only Connect-style sequences across Aussie trivia, sport, science and wordplay.`}
      >
        <EarlierDays day={day} />
        <div className="setup-actions">
          <Button variant="primary" icon="CalendarDays" onClick={() => start(true)}>{daysOwn(day)} five</Button>
          <Button variant="secondary" icon="Shuffle" onClick={() => start(false)}>Random</Button>
        </div>
      </GameSetup>
    );
  }

  const { rounds, index, shown, results } = game;
  const total = results.reduce((s, r) => s + r.points, 0);

  if (index >= rounds.length) {
    return (
      <GameResults
        data-section="puzzles"
        eyebrow="What comes 4th?"
        hero={`${total} / ${MAX_POINTS} points`}
        score={total}
        total={MAX_POINTS}
        verdict={
          total >= 18
            ? 'Sharp pattern spotter. Victoria Coren Mitchell would approve.'
            : total > 0
              ? 'Solid instincts. Every sequence and rule is below.'
              : 'Tricky batch. The rules are all below.'
        }
        squares={results.map((x) => x.points > 0)}
        celebrate={total === MAX_POINTS}
        onPlayAgain={() => start(false)}
        share={game.daily ? dailyShare('What comes 4th?', 'what-comes-4th', game.date) : undefined}
        onChangeSettings={() => setGame(null)}
        settingsLabel="Back"
      >
        {game.time && <RoundTime time={game.time} best={times[boardOf(game)]} score={total} />}
        {rounds.map((r, i) => (
          <AnswerRow
            key={r.id}
            state={results[i].points ? 'got' : 'missed'}
            trail={results[i].points ? `${results[i].points} pts` : 'missed'}
          >
            <span><strong>{r.answer}</strong> · {r.rule}</span>
          </AnswerRow>
        ))}
      </GameResults>
    );
  }

  const r = rounds[index];
  const done = results.length > index;
  const res = done ? results[index] : null;
  const visible = done ? SEQ_CLUES : shown;

  const commit = (picked, right) => {
    if (done) return;
    const next = [...results, { picked, points: right ? sequencePoints(shown) : 0 }];
    const last = next.length === rounds.length;
    const time = last && clock ? { ...finishClock(clock), board: boardOf(game) } : null;
    setRecallRevealed(false);
    setGame({ ...game, results: next, ...(time ? { time } : {}) });
    if (last) {
      onRoundComplete('what-comes-4th', {
        day: game.daily ? game.date : null,
        score: next.reduce((s, x) => s + x.points, 0),
        total: MAX_POINTS,
        answers: [],
        ...(time ? { time } : {})
      });
    }
  };

  return (
    <GameCard data-section="puzzles">
      <PlayHead left={`Sequence ${index + 1} of ${rounds.length}`}>
        {clock && <Pill><ClockPill clock={clock} /></Pill>}
        <Pill variant="accent">{total} pts</Pill>
        <Chip
          active={recallMode}
          onClick={() => {
            setRecallMode((v) => !v);
            setRecallRevealed(false);
          }}
          title="Hide options and test yourself Only Connect style"
        >
          {recallMode ? <><EyeOff size={14} aria-hidden="true" /> Recall</> : <><Eye size={14} aria-hidden="true" /> Options</>}
        </Chip>
      </PlayHead>

      <ol className="ml-clues seq-clues">
        {r.clues.map((c, i) => (
          <li key={`${r.id}-${i}`} className={i < visible ? 'on' : ''}>
            <span className="seq-step">{i + 1}</span>
            <span>{i < visible ? c : '?'}</span>
          </li>
        ))}
        <li className={`seq-fourth${done ? ' on' : ''}`}>
          <span className="seq-step">4</span>
          <span>{done ? r.answer : '???'}</span>
        </li>
      </ol>

      {!done && shown < SEQ_CLUES && (
        <div className="play-grade">
          <Button variant="secondary" icon="Eye" onClick={() => setGame({ ...game, shown: shown + 1 })}>
            Next clue (worth {sequencePoints(shown + 1)} pts after)
          </Button>
        </div>
      )}

      <Ask>{done ? r.rule : `What comes 4th? Worth ${sequencePoints(shown)} pts now`}</Ask>

      {recallMode && !done ? (
        <div className="recall-box">
          {!recallRevealed ? (
            <>
              <p>Call the 4th item in your head before peeking.</p>
              <Button variant="secondary" onClick={() => setRecallRevealed(true)}>
                <Eye size={17} aria-hidden="true" /> Reveal 4th item
              </Button>
            </>
          ) : (
            <>
              <div>
                <span className="eyebrow">4th in the sequence</span>
                <p className="recall-answer">{r.answer}</p>
                <p className="explain-text">{r.rule}</p>
              </div>
              <div className="recall-grade">
                <p>Did you call it?</p>
                <div className="recall-grade-btns">
                  <Button variant="correct" onClick={() => commit(r.correctIndex, true)}>
                    <Check size={17} aria-hidden="true" /> Got it ({sequencePoints(shown)} pts)
                  </Button>
                  <Button variant="wrong" onClick={() => commit(-1, false)}>
                    <X size={17} aria-hidden="true" /> Missed it
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <OptionGrid>
          {r.options.map((opt, i) => {
            let state = 'idle';
            if (done) state = i === r.correctIndex ? 'correct' : i === res.picked ? 'wrong' : 'dim';
            return (
              <Option key={opt} letter={'ABCD'[i]} state={state} disabled={done} onClick={() => commit(i, i === r.correctIndex)}>
                {opt}
              </Option>
            );
          })}
        </OptionGrid>
      )}

      {done && (
        <NextBar onClick={() => { setRecallRevealed(false); setGame({ ...game, index: index + 1, shown: 1 }); }}>
          {index < rounds.length - 1 ? 'Next sequence' : 'Results'}
        </NextBar>
      )}
    </GameCard>
  );
}
