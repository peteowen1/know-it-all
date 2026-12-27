import React from 'react';
import { YEAR_CARDS } from '../../data/yearCards';
import { buildCuratedYearRounds, roundPoints, earnsRetry, guessedYearFact, ROUNDS } from './nameYearLogic';
import { localDateKey } from '../../lib/dates';
import { useDaySave, daysOwn, clearDay } from '../../lib/day';
import { gameEntry } from '../../lib/gameStats';
import { finishClock, newClock, validClock } from '../../lib/roundClock';
import { dailyShare } from '../../lib/share';
import { AnswerRow, Button, Chip, GameCard, GameResults, Pill, SetupRow, TextInput, EarlierDays, SubmitButton } from '../../components/ui';
import { GameSetup, NextBar, Option, OptionGrid, PlayHead } from '../shared/Play';
import KindIcon from '../shared/KindIcon';
import { ClockPill, RoundTime } from '../shared/RoundClock';
import { clockSetter, useRoundClock } from '../shared/useRoundClock';

/**
 * Name the year: three clues from the same year, five rounds, 10 points for
 * the exact year and two fewer per year out. Easy picks from four years; hard
 * types the year, and a guess 5 or more years out gets a second try, pointed
 * earlier or later, for half points.
 */
// Easy (pick from four) and hard (type the year) ask different things, so they are separate boards.
const boardOf = (g, mode) => `year-guess:${g.daily ? 'daily' : 'random'}:${mode === 'choice' ? 'easy' : 'hard'}`;

export default function NameTheYear({ stats, times = {}, answerMode, onAnswerModeChange, onRoundComplete, onExit }) {
  // Saved so the round survives the app being closed (see src/lib/persist.js).
  const [game, setGame, day] = useDaySave('name_year');
  const entry = gameEntry(stats, 'year-guess');
  const clock = validClock(game?.clock);
  // Stopped while an answer is showing and on the results.
  const showing = Boolean(game && (game.guesses.length > game.index || game.index >= game.rounds.length));
  useRoundClock(clock, clockSetter(setGame), showing);

  const start = (daily) => {
    // A random round is not tied to a day, so it leaves the earlier day's address.
    if (!daily) clearDay();
    const date = daily ? day || localDateKey() : localDateKey();
    const seed = daily ? date : `${Date.now()}`;
    setGame({ daily, date, rounds: buildCuratedYearRounds(YEAR_CARDS, { seed }), index: 0, guesses: [], firsts: {}, pending: null, input: '', mode: answerMode, clock: newClock() });
  };

  if (!game) {
    return (
      <GameSetup
        title="Name the year"
        section="lab"
        onExit={onExit}
        record={
          <>
            Three cross-domain clues from one year — world headlines, Aussie moments, music, film and sport.
            Exact year scores 10, two fewer for every year out. {ROUNDS} rounds.
            {entry.plays ? ` ${entry.plays} played · best ${entry.best}/${ROUNDS * 10}.` : ''}
          </>
        }
        note={`${YEAR_CARDS.length} handcrafted years (${YEAR_CARDS[0].year}–${YEAR_CARDS.at(-1).year}), three clues each.`}
      >
        <SetupRow
          label="Answer"
          caption={answerMode === 'choice' ? 'Pick the year from four options.' : 'Type the year yourself.'}
        >
          <Chip active={answerMode === 'choice'} onClick={() => onAnswerModeChange('choice')}>Easy: pick from four years</Chip>
          <Chip active={answerMode === 'reveal'} onClick={() => onAnswerModeChange('reveal')}>Hard: type the year</Chip>
        </SetupRow>
        <EarlierDays day={day} />
        <div className="setup-actions">
          <Button variant="primary" icon="CalendarDays" onClick={() => start(true)}>{daysOwn(day)} five</Button>
          <Button variant="secondary" icon="Shuffle" onClick={() => start(false)}>Random</Button>
        </div>
      </GameSetup>
    );
  }

  const { rounds, index, guesses } = game;
  // The mode the round started in: the setting is shared with other games, and
  // changing it there must not change this round or the board its time is
  // filed under. Rounds saved before 2026-12-12 have no mode.
  const mode = game.mode || answerMode;
  // firsts[i] is the first guess of a round that had a second try. Games
  // saved before 2026-10-20 have no firsts.
  const firsts = game.firsts || {};
  const pointsAt = (i, list = guesses) => roundPoints(list[i], rounds[i].year, firsts[i] != null);
  const total = guesses.reduce((s, _, i) => s + pointsAt(i), 0);

  if (index >= rounds.length) {
    return (
      <GameResults
        data-section="lab"
        eyebrow="Name the year"
        score={total}
        total={rounds.length * 10}
        verdict={total >= rounds.length * 8 ? 'You know your years.' : total >= rounds.length * 4 ? 'Close more often than not.' : 'The years are below. Each one has its clues.'}
        squares={guesses.map((_, i) => pointsAt(i) > 0)}
        celebrate={total === rounds.length * 10}
        onPlayAgain={() => start(false)}
        share={game.daily ? dailyShare('Name the year', 'year-guess', game.date) : undefined}
        onChangeSettings={() => setGame(null)}
        settingsLabel="Back"
      >
        {game.time && <RoundTime time={game.time} best={times[game.time.board]} score={total} />}
        {rounds.map((r, i) => {
          const p = pointsAt(i);
          const said = firsts[i] != null ? `${firsts[i]}, then ${guesses[i]}` : guesses[i];
          return (
            <AnswerRow
              key={r.year}
              state={p === 10 ? 'got' : p > 0 ? 'pending' : 'missed'}
              lead={<strong>{r.year}</strong>}
              trail={`You said ${said} · ${p} point${p === 1 ? '' : 's'}`}
            >
              {/* The clues, so the result teaches which events belong to the year. */}
              <ul className="ny-sum-clues">
                {r.clues.map((c) => <li key={c.text}>{c.text}</li>)}
              </ul>
            </AnswerRow>
          );
        })}
      </GameResults>
    );
  }

  const r = rounds[index];
  const answered = guesses.length > index;
  const guess = (y) => {
    // A four-digit year only; the disabled button is not the only way in.
    if (answered || !/^\d{4}$/.test(String(y).trim())) return;
    const g = Number(y);
    // Hard mode, first try, nowhere near: point the way and let them go again.
    const hard = mode !== 'choice';
    if (hard && game.pending == null && earnsRetry(g, r.year)) {
      setGame({ ...game, pending: g, input: '' });
      return;
    }
    const nextFirsts = hard && game.pending != null ? { ...firsts, [index]: game.pending } : firsts;
    const next = [...guesses, g];
    const last = next.length === rounds.length;
    const time = last && clock ? { ...finishClock(clock), board: boardOf(game, mode) } : null;
    setGame({ ...game, guesses: next, firsts: nextFirsts, pending: null, ...(time ? { time } : {}) });
    if (last) {
      const score = next.reduce((s, _, i) => s + roundPoints(next[i], rounds[i].year, nextFirsts[i] != null), 0);
      onRoundComplete('year-guess', { day: game.daily ? game.date : null, score, total: rounds.length * 10, answers: [], ...(time ? { time } : {}) });
    }
  };
  const pts = answered ? pointsAt(index) : null;
  const yearFacts = YEAR_CARDS.flatMap((c) => c.clues.map((cl) => ({ year: c.year, kind: cl.kind, text: cl.text })));
  const fact = answered && pts < 10 ? guessedYearFact(guesses[index], r.year, yearFacts) : null;

  return (
    <GameCard data-section="lab">
      <PlayHead left={`Year ${index + 1} of ${rounds.length}`}>
        {clock && <Pill><ClockPill clock={clock} /></Pill>}
        <Pill variant="accent">{total} pts</Pill>
      </PlayHead>
      <ul className="ny-clues">
        {r.clues.map((c) => (
          <AnswerRow key={c.text} as="li" lead={<KindIcon kind={c.kind} />}>{c.text}</AnswerRow>
        ))}
      </ul>

      {!answered && mode === 'choice' && (
        <OptionGrid>
          {r.options.map((y, i) => (
            <Option key={y} letter={'ABCD'[i]} onClick={() => guess(y)}>{y}</Option>
          ))}
        </OptionGrid>
      )}
      {!answered && mode !== 'choice' && game.pending != null && (
        <p className="play-verdict" data-tone="meh" role="status">
          {r.year > game.pending ? 'Later' : 'Earlier'} than {game.pending}. One more try, for half points.
        </p>
      )}
      {!answered && mode !== 'choice' && (
        <form
          className="board-form"
          onSubmit={(e) => {
            e.preventDefault();
            guess(game.input);
          }}
        >
          <TextInput
            autoFocus
            inputMode="numeric"
            maxLength={4}
            value={game.input}
            onChange={(e) => setGame({ ...game, input: e.target.value.replace(/\D/g, '') })}
            placeholder="Year…"
            label="Your year"
          />
          <SubmitButton disabled={game.input.length !== 4} />
        </form>
      )}

      {answered && (
        <>
          <p className="play-verdict" data-tone={pts === 10 ? 'good' : pts > 0 ? 'meh' : 'bad'} role="status">
            {r.year}. You said {firsts[index] != null ? `${firsts[index]}, then ${guesses[index]}` : guesses[index]}: {pts} point{pts === 1 ? '' : 's'}.
          </p>
          {fact && (
            <p className="ny-fact">
              {fact.year === guesses[index] ? `In ${fact.year}: ` : `Nothing on file for ${guesses[index]}. In ${fact.year}: `}
              {fact.text}.
            </p>
          )}
          <NextBar onClick={() => setGame({ ...game, index: index + 1, input: '' })}>
            {index < rounds.length - 1 ? 'Next year' : 'Results'}
          </NextBar>
        </>
      )}
    </GameCard>
  );
}
