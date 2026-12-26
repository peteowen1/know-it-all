import React, { useEffect, useMemo, useRef, useState } from 'react';
import data from '../../data/oneWord.json';
import { localDateKey } from '../../lib/dates';
import { useDaySave, daysOwn, clearDay } from '../../lib/day';
import { makeRng, hashString, shuffle } from '../../lib/rng';
import { gameEntry } from '../../lib/gameStats';
import { finishClock, newClock, validClock } from '../../lib/roundClock';
import { dailyShare } from '../../lib/share';
import { AnswerRow, Button, GameBoard, GameResults, TextInput, SubmitButton, EarlierDays } from '../../components/ui';
import { GameSetup, NextBar } from '../shared/Play';
import { ClockPill, RoundTime } from '../shared/RoundClock';
import { clockSetter, useRoundClock } from '../shared/useRoundClock';
import { ROUNDS, LENGTH, RIGHT, ELSEWHERE, MAX_POINTS, dailyRounds, randomRounds, pointsFor, scoreOf, tidy, unpackWords, whyNot } from './oneWordLogic';
import './oneword.css';

const boardOf = (g) => `one-word:${g.daily ? 'daily' : 'random'}`;

const MARK_NAME = { [RIGHT]: 'right spot', [ELSEWHERE]: 'in the word, wrong spot' };
const markName = (m) => MARK_NAME[m] || 'not in the word';
const markKind = (m) => (m === RIGHT ? 'right' : m === ELSEWHERE ? 'elsewhere' : 'absent');

/** A row of five letter tiles. `marks` gives each tile its mark; without it the tiles are plain. */
function Tiles({ word, marks, solved }) {
  const label = marks
    ? `Clue word ${word.toUpperCase()}: ${[...word].map((c, i) => `${c.toUpperCase()} ${markName(marks[i])}`).join(', ')}`
    : `The answer: ${word.toUpperCase()}`;
  return (
    <div className="oneword-row" role="img" aria-label={label}>
      {[...word].map((c, i) => (
        <span key={i} className="oneword-tile" data-mark={marks ? markKind(marks[i]) : undefined} data-solved={solved || undefined} aria-hidden="true">
          {c.toUpperCase()}
        </span>
      ))}
    </div>
  );
}

const Legend = () => (
  <ul className="oneword-legend">
    <li><span className="oneword-tile oneword-key" data-mark="right" aria-hidden="true">A</span>Right spot</li>
    <li><span className="oneword-tile oneword-key" data-mark="elsewhere" aria-hidden="true">A</span>Wrong spot</li>
    <li><span className="oneword-tile oneword-key" data-mark="absent" aria-hidden="true">A</span>Not in word</li>
  </ul>
);

/**
 * The guess, one box a letter, lined up under the clue. A real text field lies
 * unseen over the boxes, so the phone keyboard and a screen reader work as usual.
 */
function GuessRow({ value, onChange }) {
  const at = Math.min(value.length, LENGTH - 1);
  return (
    <div className="oneword-row oneword-guess">
      {Array.from({ length: LENGTH }, (_, i) => (
        <span key={i} className="oneword-tile oneword-slot" data-active={i === at || undefined} data-full={value[i] ? true : undefined} aria-hidden="true">
          {(value[i] || '').toUpperCase()}
        </span>
      ))}
      <TextInput
        label="Your word, five letters"
        className="oneword-input"
        maxLength={LENGTH}
        enterKeyHint="go"
        value={value}
        onChange={(e) => onChange(tidy(e.target.value).slice(0, LENGTH))}
        autoFocus
      />
    </div>
  );
}

/**
 * On a phone the keyboard covers whatever is under the text field. Scroll just
 * enough that the buttons under the guess stay in view while it is open.
 */
function useKeepInView(ref, on) {
  useEffect(() => {
    const view = window.visualViewport;
    if (!on || !view) return undefined;
    const check = () => {
      const el = ref.current;
      if (!el || !el.contains(document.activeElement)) return;
      const over = el.getBoundingClientRect().bottom + 12 - (view.offsetTop + view.height);
      if (over > 0) window.scrollBy({ top: over });
    };
    view.addEventListener('resize', check);
    const el = ref.current;
    el?.addEventListener('focusin', check);
    const t = setTimeout(check, 400);
    return () => {
      view.removeEventListener('resize', check);
      el?.removeEventListener('focusin', check);
      clearTimeout(t);
    };
  }, [ref, on]);
}

const plural = (n) => `${n} point${n === 1 ? '' : 's'}`;
const triesText = (r) => (!r.solved ? 'shown · 0 points' : `${r.misses === 0 ? 'first try' : `${r.misses + 1} tries`} · ${plural(pointsFor(r))}`);

/**
 * One word left: five rounds. Each shows one marked clue word that leaves a
 * single word in the list; type it. A word is worth 3 at the first try, 2
 * after one wrong guess, 1 after more and 0 if shown. The round is timed.
 * Puzzles are pre-built by scripts/build-one-word.mjs.
 */
export default function OneWord({ stats, times = {}, onRoundComplete, onExit }) {
  // Saved so the round survives the app being closed (see src/lib/persist.js).
  const [game, setGame, day] = useDaySave('one_word');
  const clock = validClock(game?.clock);
  // Stopped while an answer is showing and on the results: the time is for
  // working the word out.
  const showing = Boolean(game && (game.results.length > game.index || game.index >= game.rounds.length));
  useRoundClock(clock, clockSetter(setGame), showing);
  const [guess, setGuess] = useState('');
  const words = useMemo(() => unpackWords(data.words), []);
  const entry = gameEntry(stats, 'one-word');
  const formRef = useRef(null);
  const guessing = Boolean(game && !showing);
  useKeepInView(formRef, guessing ? game.index + 1 : 0);

  const start = (daily) => {
    // A random round is not tied to a day, so it leaves the earlier day's address.
    if (!daily) clearDay();
    const date = daily ? day || localDateKey() : localDateKey();
    const rounds = daily
      ? dailyRounds(data.puzzles, date, { makeRng, hashString, shuffle })
      : randomRounds(data.puzzles, makeRng(hashString(`oneword:${Date.now()}`)), { shuffle });
    setGuess('');
    setGame({ daily, date, rounds, index: 0, tried: [], note: null, results: [], clock: newClock() });
  };

  if (!game) {
    return (
      <GameSetup
        title="One word left"
        section="words"
        onExit={onExit}
        record={
          <>
            A word with its letters marked. Only one word fits the marks: find it. {ROUNDS} words, timed.
            {' '}{MAX_POINTS} points at the first try, one fewer for a wrong guess.
            {entry.plays ? ` ${entry.plays} played · best ${entry.best}/${ROUNDS * MAX_POINTS}.` : ''}
          </>
        }
        note={`${data.puzzles.length} puzzles, each checked against ${words.size.toLocaleString('en-AU')} five-letter words so that only one fits.`}
      >
        <EarlierDays day={day} />
        <div className="setup-actions">
          <Button variant="primary" icon="CalendarDays" onClick={() => start(true)}>{daysOwn(day)} five</Button>
          <Button variant="secondary" icon="Shuffle" onClick={() => start(false)}>Random five</Button>
        </div>
      </GameSetup>
    );
  }

  const { rounds, index, tried, note, results } = game;
  const name = game.daily ? `${daysOwn(game.date === localDateKey() ? null : game.date)} one word left` : 'One word left';

  if (index >= rounds.length) {
    const score = scoreOf(results);
    const max = rounds.length * MAX_POINTS;
    const misses = results.reduce((s, r) => s + r.misses, 0);
    const shown = results.filter((r) => !r.solved).length;
    const verdict = shown
      ? `${rounds.length - shown} found, ${shown} shown.`
      : misses === 0
        ? 'Every word at the first try.'
        : `All five found, with ${misses} wrong ${misses === 1 ? 'guess' : 'guesses'} on the way.`;
    return (
      <GameResults
        data-section="words"
        eyebrow={name}
        hero={`${score} / ${max} points`}
        score={score}
        total={max}
        verdict={verdict}
        squares={results.map((r) => r.solved && r.misses === 0)}
        celebrate={score === max}
        onPlayAgain={() => start(false)}
        share={game.daily ? dailyShare('One word left', 'one-word', game.date) : undefined}
        onChangeSettings={() => setGame(null)}
        settingsLabel="Back"
      >
        {game.time && <RoundTime time={game.time} best={times[boardOf(game)]} score={score} />}
        {rounds.map((r, i) => (
          <AnswerRow key={r.answer} state={results[i].solved && results[i].misses === 0 ? 'got' : 'missed'} trail={triesText(results[i])}>
            {r.answer.toUpperCase()} <span className="oneword-from">from {r.clue.toUpperCase()}</span>
          </AnswerRow>
        ))}
      </GameResults>
    );
  }

  const r = rounds[index];
  const done = results.length > index;
  const res = done ? results[index] : null;

  const finish = (solved) => {
    const next = [...results, { solved, misses: tried.length }];
    const last = next.length === rounds.length;
    const time = last && clock ? { ...finishClock(clock), board: boardOf(game) } : null;
    setGame({ ...game, results: next, note: null, ...(time ? { time } : {}) });
    if (last) {
      onRoundComplete('one-word', {
        day: game.daily ? game.date : null,
        score: scoreOf(next),
        total: rounds.length * MAX_POINTS,
        answers: [],
        ...(time ? { time } : {})
      });
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (done) return;
    const word = tidy(guess);
    // Only a real word that has not been tried counts as a guess.
    if (word.length !== LENGTH) return setGame({ ...game, note: `The word has ${LENGTH} letters.` });
    if (!words.has(word)) return setGame({ ...game, note: `${word.toUpperCase()} is not in the word list. It does not count as a guess.` });
    if (word === r.clue) return setGame({ ...game, note: 'That is the clue word. The answer is a different word.' });
    if (tried.includes(word)) return setGame({ ...game, note: `You have tried ${word.toUpperCase()}.` });
    if (word === r.answer) return finish(true);
    setGuess('');
    setGame({ ...game, tried: [...tried, word], note: `${word.toUpperCase()} does not fit. ${whyNot(word, r.clue, r.marks)}` });
  };

  const next = () => {
    setGuess('');
    setGame({ ...game, index: index + 1, tried: [], note: null });
  };

  let message = note;
  let tone = note ? 'bad' : undefined;
  if (done) {
    message = res.solved ? `Yes, ${r.answer.toUpperCase()}. ${plural(pointsFor(res))}.` : `It was ${r.answer.toUpperCase()}.`;
    tone = res.solved ? 'good' : 'bad';
  }

  return (
    <GameBoard
      data-section="words"
      className="oneword"
      title="One word left"
      subtitle={`Word ${index + 1} of ${rounds.length}`}
      score={`${scoreOf(results)} pts`}
      timer={clock ? <ClockPill clock={clock} /> : null}
      message={message}
      tone={tone}
      footer={done ? <NextBar onClick={next}>{index < rounds.length - 1 ? 'Next word' : 'Results'}</NextBar> : null}
    >
      <p className="eyebrow">{done ? 'The clue and the answer' : `Only one word fits · worth ${Math.max(1, MAX_POINTS - tried.length)} now`}</p>
      <Tiles word={r.clue} marks={r.marks} />
      {done && <Tiles word={r.answer} solved={res.solved} />}

      {!done && (
        <form className="oneword-form" onSubmit={submit} ref={formRef}>
          <GuessRow key={index} value={guess} onChange={setGuess} />
          <Legend />
          {tried.length > 0 && (
            <p className="oneword-tried">Tried: {tried.map((w) => w.toUpperCase()).join(', ')}</p>
          )}
          <div className="play-grade">
            <SubmitButton disabled={tidy(guess).length !== LENGTH} />
            <Button type="button" variant="tertiary" icon="Eye" onClick={() => finish(false)}>
              Show me
            </Button>
          </div>
        </form>
      )}
    </GameBoard>
  );
}
