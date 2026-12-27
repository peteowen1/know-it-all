import React, { useState } from 'react';
import { ESTIMATIONS } from '../../data/estimations';
import { buildEstimateRounds, describeDelta, EST_ROUNDS, formatEstimateValue, scoreEstimate } from './estimateLogic';
import { localDateKey } from '../../lib/dates';
import { useDaySave, daysOwn, clearDay } from '../../lib/day';
import { gameEntry } from '../../lib/gameStats';
import { finishClock, newClock, validClock } from '../../lib/roundClock';
import { dailyShare } from '../../lib/share';
import { AnswerRow, Button, GameCard, GameResults, Pill, EarlierDays } from '../../components/ui';
import { Ask, GameSetup, NextBar, PlayHead } from '../shared/Play';
import { ClockPill, RoundTime } from '../shared/RoundClock';
import { clockSetter, useRoundClock } from '../shared/useRoundClock';

const boardOf = (g) => `close-enough:${g.daily ? 'daily' : 'random'}`;
const midpoint = (item) => Math.round((item.min + item.max) / 2);

/**
 * Close enough: five surprising numeric trivia / Fermi estimation questions.
 * Drag the slider or type an exact number; scored 0-100 by proximity (max 500).
 */
export default function CloseEnough({ stats, times = {}, onRoundComplete, onExit }) {
  const [game, setGame, day] = useDaySave('close_enough');
  const [draft, setDraft] = useState('');
  const entry = gameEntry(stats, 'close-enough');
  const clock = validClock(game?.clock);
  const showing = Boolean(game && (game.results.length > game.index || game.index >= game.rounds.length));
  useRoundClock(clock, clockSetter(setGame), showing);

  const start = (daily) => {
    if (!daily) clearDay();
    const date = daily ? day || localDateKey() : localDateKey();
    const seed = daily ? date : `${Date.now()}`;
    const rounds = buildEstimateRounds(ESTIMATIONS, { seed });
    setDraft(String(midpoint(rounds[0])));
    setGame({ daily, date, rounds, index: 0, results: [], clock: newClock() });
  };

  if (!game) {
    return (
      <GameSetup
        title="Close enough"
        section="puzzles"
        onExit={onExit}
        record={
          <>
            Five surprising numbers. Type or slide your best estimate — closer scores up to 100 points each (500 max).
            {entry.plays ? ` ${entry.plays} played · best ${entry.best}/500.` : ''}
          </>
        }
        note={`${ESTIMATIONS.length} handcrafted Fermi & trivia estimation challenges.`}
      >
        <EarlierDays day={day} />
        <div className="setup-actions">
          <Button variant="primary" icon="CalendarDays" onClick={() => start(true)}>{daysOwn(day)} five</Button>
          <Button variant="secondary" icon="Shuffle" onClick={() => start(false)}>Random</Button>
        </div>
      </GameSetup>
    );
  }

  const { rounds, index, results } = game;
  const total = results.reduce((s, r) => s + r.points, 0);
  const maxTotal = rounds.length * 100;

  if (index >= rounds.length) {
    const shareRows = [
      results.map((r) => (r.points >= 85 ? '🟩' : r.points >= 55 ? '🟨' : '🟥')).join('')
    ];
    return (
      <GameResults
        data-section="puzzles"
        eyebrow="Close enough"
        hero={`${total} / ${maxTotal}`}
        score={total}
        total={maxTotal}
        verdict={
          total >= 425
            ? 'Uncanny intuition. You have a built-in measuring tape.'
            : total >= 320
              ? 'Sharp calibration across the board.'
              : total >= 200
                ? 'Solid instincts, with a couple of sneaky outliers.'
                : 'Numbers love to surprise — the real figures are below.'
        }
        shareRows={shareRows}
        celebrate={total >= 450}
        onPlayAgain={() => start(false)}
        share={game.daily ? dailyShare('Close enough', 'close-enough', game.date) : undefined}
        onChangeSettings={() => setGame(null)}
        settingsLabel="Back"
      >
        {game.time && <RoundTime time={game.time} best={times[boardOf(game)]} score={total} />}
        {rounds.map((r, i) => (
          <AnswerRow
            key={r.id}
            state={results[i].points >= 70 ? 'got' : 'missed'}
            trail={`${results[i].points}/100`}
          >
            <span>
              <strong>{formatEstimateValue(r.answer, r)}</strong> · you guessed {formatEstimateValue(results[i].guess, r)}
            </span>
          </AnswerRow>
        ))}
      </GameResults>
    );
  }

  const item = rounds[index];
  const done = results.length > index;
  const res = done ? results[index] : null;
  const currentVal = draft === '' ? midpoint(item) : Number(draft);
  const sliderVal = Number.isFinite(currentVal) ? Math.min(item.max, Math.max(item.min, currentVal)) : midpoint(item);

  const lockIn = (e) => {
    e?.preventDefault();
    if (done) return;
    const guess = Number(draft === '' ? sliderVal : draft);
    if (!Number.isFinite(guess)) return;
    const points = scoreEstimate(guess, item);
    const next = [...results, { guess, points }];
    const last = next.length === rounds.length;
    const time = last && clock ? { ...finishClock(clock), board: boardOf(game) } : null;
    setGame({ ...game, results: next, ...(time ? { time } : {}) });
    if (last) {
      onRoundComplete('close-enough', {
        day: game.daily ? game.date : null,
        score: next.reduce((s, x) => s + x.points, 0),
        total: maxTotal,
        answers: [],
        ...(time ? { time } : {})
      });
    }
  };

  const advance = () => {
    const nextIdx = index + 1;
    if (nextIdx < rounds.length) setDraft(String(midpoint(rounds[nextIdx])));
    setGame({ ...game, index: nextIdx });
  };

  const pctPos = (v) => {
    const lo = Math.min(item.min, item.answer, res ? res.guess : item.min);
    const hi = Math.max(item.max, item.answer, res ? res.guess : item.max);
    return Math.max(0, Math.min(100, ((v - lo) / Math.max(1, hi - lo)) * 100));
  };

  return (
    <GameCard data-section="puzzles">
      <PlayHead left={`Question ${index + 1} of ${EST_ROUNDS}`}>
        {clock && <Pill><ClockPill clock={clock} /></Pill>}
        <Pill variant="accent">{total} pts</Pill>
      </PlayHead>

      <Ask>{item.q}</Ask>

      {!done ? (
        <form className="est-form" onSubmit={lockIn}>
          <div className="est-input-row">
            <input
              type="number"
              inputMode="numeric"
              className="est-number"
              aria-label="Your estimate"
              value={draft === '' ? String(sliderVal) : draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            {item.unit && <span className="est-unit">{item.unit}</span>}
          </div>
          <div className="est-slider-wrap">
            <input
              type="range"
              className="est-slider"
              aria-label="Slide to estimate"
              min={item.min}
              max={item.max}
              step={item.max - item.min >= 5000 ? 10 : 1}
              value={sliderVal}
              onChange={(e) => setDraft(e.target.value)}
            />
            <div className="est-bounds">
              <span>{formatEstimateValue(item.min, item)}</span>
              <span>{formatEstimateValue(item.max, item)}</span>
            </div>
          </div>
          <Button type="submit" variant="primary">Lock in guess</Button>
        </form>
      ) : (
        <div className="est-reveal">
          <div className="est-reveal-head">
            <Pill variant={res.points >= 75 ? 'correct' : res.points >= 40 ? 'accent' : 'wrong'}>
              +{res.points} / 100 pts
            </Pill>
            <strong>{formatEstimateValue(item.answer, item)}</strong>
          </div>
          <div className="est-gauge" aria-hidden="true">
            <div className="est-gauge-track" />
            <span
              className="est-pin est-pin-guess"
              style={{ left: `${pctPos(res.guess)}%` }}
              title={`Your guess: ${formatEstimateValue(res.guess, item)}`}
            />
            <span
              className="est-pin est-pin-answer"
              style={{ left: `${pctPos(item.answer)}%` }}
              title={`Actual: ${formatEstimateValue(item.answer, item)}`}
            />
          </div>
          <p className="hl-delta">
            You guessed <strong>{formatEstimateValue(res.guess, item)}</strong> · {describeDelta(res.guess, item)}
          </p>
          <p className="explain-text">{item.note}</p>
          <NextBar onClick={advance}>{index < rounds.length - 1 ? 'Next number' : 'Results'}</NextBar>
        </div>
      )}
    </GameCard>
  );
}
