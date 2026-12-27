import React, { useState } from 'react';
import { WHO_PROFILES } from '../../data/whoProfiles';
import { buildCuratedWhoRounds, guessIsRight, whoPoints, yearText, ROUNDS, RUNGS } from './whoLogic';
import { localDateKey } from '../../lib/dates';
import { useDaySave, daysOwn, clearDay } from '../../lib/day';
import { gameEntry } from '../../lib/gameStats';
import { finishClock, newClock, validClock } from '../../lib/roundClock';
import { dailyShare } from '../../lib/share';
import { AnswerRow, Button, GameCard, GameResults, Pill, TextInput, EarlierDays, SubmitButton } from '../../components/ui';
import { Ask, GameSetup, NextBar, Option, OptionGrid, PlayHead } from '../shared/Play';
import { ClockPill, RoundTime } from '../shared/RoundClock';
import { clockSetter, useRoundClock } from '../shared/useRoundClock';
// The clue stack and guess box look the same as Clue ladder's.
import '../clueladder/clueladder.css';

const MAX = ROUNDS * RUNGS;
const boardOf = (g) => `who-am-i:${g.daily ? 'daily' : 'random'}`;
const RUNG_LABEL = ['', 'The hook', 'The turning point', 'The signature'];

/**
 * Who am I: a famous person in three clues, vaguest first (what they are, the
 * year they were born, their best-known works), then four names to choose
 * from. Type a guess at any clue: 4 points on the first, then 3, 2, and 1 for
 * picking from the four.
 */
export default function WhoAmI({ stats, times = {}, onRoundComplete, onExit }) {
  // Saved so the round survives the app being closed (see src/lib/persist.js).
  const [game, setGame, day] = useDaySave('who_am_i');
  const [guess, setGuess] = useState('');
  const entry = gameEntry(stats, 'who-am-i');
  const clock = validClock(game?.clock);
  // Stopped while an answer is showing and on the results.
  const showing = Boolean(game && (game.results.length > game.index || game.index >= game.rounds.length));
  useRoundClock(clock, clockSetter(setGame), showing);

  const start = (daily) => {
    // A random round is not tied to a day, so it leaves the earlier day's address.
    if (!daily) clearDay();
    const date = daily ? day || localDateKey() : localDateKey();
    const seed = daily ? date : `${Date.now()}`;
    setGuess('');
    setGame({ daily, date, rounds: buildCuratedWhoRounds(WHO_PROFILES, { seed }), index: 0, rung: 1, misses: [], results: [], clock: newClock() });
  };

  if (!game) {
    return (
      <GameSetup
        title="Who am I"
        section="lab"
        onExit={onExit}
        record={
          <>
            A famous person in three progressive clues, cryptic to clear. Guess early for more points: 4, 3, 2,
            then 1 for picking from four names. {ROUNDS} people.
            {entry.plays ? ` ${entry.plays} played · best ${entry.best}/${MAX}.` : ''}
          </>
        }
        note={`${WHO_PROFILES.length} handcrafted biographies across Australian icons, history, science, sport, music and film.`}
      >
        <EarlierDays day={day} />
        <div className="setup-actions">
          <Button variant="primary" icon="CalendarDays" onClick={() => start(true)}>{daysOwn(day)} five</Button>
          <Button variant="secondary" icon="Shuffle" onClick={() => start(false)}>Random</Button>
        </div>
      </GameSetup>
    );
  }

  const { rounds, index, rung, misses, results } = game;
  const total = results.reduce((s, r) => s + r.points, 0);

  if (index >= rounds.length) {
    return (
      <GameResults
        data-section="lab"
        eyebrow="Who am I"
        hero={`${total} / ${MAX} points`}
        score={total}
        total={MAX}
        verdict={total >= MAX * 0.75 ? 'Sharp. You knew them from the first clues.' : total > 0 ? 'Some came early. Everyone is below.' : 'None this time. Everyone is below.'}
        squares={results.map((x) => x.points > 0)}
        celebrate={total === MAX}
        onPlayAgain={() => start(false)}
        share={game.daily ? dailyShare('Who am I', 'who-am-i', game.date) : undefined}
        onChangeSettings={() => setGame(null)}
        settingsLabel="Back"
      >
        {game.time && <RoundTime time={game.time} best={times[boardOf(game)]} score={total} />}
        {rounds.map((r, i) => (
          <AnswerRow key={r.id} state={results[i].points ? 'got' : 'missed'} trail={results[i].points ? `${results[i].points} point${results[i].points === 1 ? '' : 's'}` : 'missed'}>
            {r.name}
          </AnswerRow>
        ))}
      </GameResults>
    );
  }

  const r = rounds[index];
  const done = results.length > index;
  const res = done ? results[index] : null;
  const shown = done ? RUNGS : rung;
  // Supports both new curated 3-clue profiles and any saved older rounds.
  const clues = Array.isArray(r.clues) ? r.clues : [r.knownFor, yearText(r.born), r.known || r.first];

  const finish = (points, extra) => {
    const next = [...results, { points, ...extra }];
    const last = next.length === rounds.length;
    const time = last && clock ? { ...finishClock(clock), board: boardOf(game) } : null;
    setGame({ ...game, results: next, ...(time ? { time } : {}) });
    setGuess('');
    if (last) {
      onRoundComplete('who-am-i', { day: game.daily ? game.date : null, score: next.reduce((s, x) => s + x.points, 0), total: MAX, answers: [], ...(time ? { time } : {}) });
    }
  };

  const submitGuess = (e) => {
    e.preventDefault();
    const g = guess.trim();
    if (done || !g) return;
    if (guessIsRight(g, r)) finish(whoPoints(rung), { guess: g });
    else {
      setGame({ ...game, rung: rung + 1, misses: [...misses, g] });
      setGuess('');
    }
  };

  const pick = (i) => {
    if (done) return;
    finish(i === r.answerIndex ? whoPoints(RUNGS) : 0, { picked: i });
  };

  return (
    <GameCard data-section="lab" className="cl">
      <PlayHead left={`Person ${index + 1} of ${rounds.length}`}>
        {clock && <Pill><ClockPill clock={clock} /></Pill>}
        <Pill variant="accent">{total} pts</Pill>
      </PlayHead>

      <ol className="cl-rungs">
        {clues.slice(0, Math.min(shown, 3)).map((t, i) => (
          <li key={i} className={i === shown - 1 && !done ? 'cl-rung cl-new' : 'cl-rung'}>
            <span className="cl-rung-label">{i + 1}. {RUNG_LABEL[i + 1]}</span>
            <span className="cl-rung-text">{t}</span>
          </li>
        ))}
      </ol>

      {!done && misses.length > 0 && <p className="cl-misses">Not {misses.map((m) => `"${m}"`).join(', ')}.</p>}

      {!done && rung < RUNGS && (
        <form className="cl-guess" onSubmit={submitGuess}>
          <Ask>Worth {whoPoints(rung)} now. Who am I?</Ask>
          <div className="cl-guess-row">
            <TextInput label="Your guess" value={guess} onChange={(e) => setGuess(e.target.value)} placeholder="Name or surname" />
            <SubmitButton disabled={!guess.trim()} />
          </div>
          <div className="play-grade">
            <Button variant="secondary" icon="Eye" onClick={() => setGame({ ...game, rung: rung + 1 })}>
              Next clue (worth {whoPoints(rung + 1)})
            </Button>
          </div>
        </form>
      )}

      {(done || rung === RUNGS) && (
        <>
          <Ask>{done ? 'Who it was' : `Pick one. Worth ${whoPoints(RUNGS)}`}</Ask>
          <OptionGrid>
            {r.options.map((opt, i) => {
              let state = 'idle';
              if (done) state = i === r.answerIndex ? 'correct' : res.picked === i ? 'wrong' : 'dim';
              return (
                <Option key={opt} letter={'ABCD'[i]} state={state} disabled={done} onClick={() => pick(i)}>
                  {opt}
                </Option>
              );
            })}
          </OptionGrid>
        </>
      )}

      {done && (
        <>
          <div className="cl-reveal" role="status">
            <p className="cl-reveal-head">
              {res.points ? `${res.points} point${res.points === 1 ? '' : 's'}` : 'No points'}: {r.name}
            </p>
            <p>{r.description}</p>
            {r.known && <p>{r.known}.</p>}
          </div>
          <NextBar onClick={() => setGame({ ...game, index: index + 1, rung: 1, misses: [] })}>
            {index < rounds.length - 1 ? 'Next person' : 'Results'}
          </NextBar>
        </>
      )}
    </GameCard>
  );
}
