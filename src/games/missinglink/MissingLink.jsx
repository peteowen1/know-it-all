import React, { useState } from 'react';
import { Check, Eye, EyeOff, X } from 'lucide-react';
import { MISSING_LINKS } from '../../data/missingLinks';
import { buildLinkRounds, linkPoints, CLUES } from './linkLogic';
import { localDateKey } from '../../lib/dates';
import { useDaySave, daysOwn, clearDay } from '../../lib/day';
import { gameEntry } from '../../lib/gameStats';
import { finishClock, newClock, validClock } from '../../lib/roundClock';
import { dailyShare } from '../../lib/share';
import { AnswerRow, Button, Chip, GameCard, GameResults, Pill, EarlierDays } from '../../components/ui';
import { Ask, GameSetup, NextBar, Option, OptionGrid, PlayHead } from '../shared/Play';
import { ClockPill, RoundTime } from '../shared/RoundClock';
import { clockSetter, useRoundClock } from '../shared/useRoundClock';

/**
 * Missing link: four handcrafted Only Connect-style clues arrive one at a time,
 * most cryptic first. Pick the link (or switch to Recall to hide the four options
 * until you want to check!) whenever you dare: 4 points after one clue, down to 1
 * after all four. A wrong pick scores nothing and shows the rest.
 */
const boardOf = (g) => `missing-link:${g.daily ? 'daily' : 'random'}`;

export default function MissingLink({ stats, times = {}, onRoundComplete, onExit }) {
  const [game, setGame, day] = useDaySave('missing_link');
  const [recallMode, setRecallMode] = useState(false);
  const [recallRevealed, setRecallRevealed] = useState(false);
  const entry = gameEntry(stats, 'missing-link');
  const clock = validClock(game?.clock);
  const showing = Boolean(game && (game.results.length > game.index || game.index >= game.rounds.length));
  useRoundClock(clock, clockSetter(setGame), showing);

  const start = (daily) => {
    if (!daily) clearDay();
    const date = daily ? day || localDateKey() : localDateKey();
    const seed = daily ? date : `${Date.now()}`;
    setRecallRevealed(false);
    setGame({ daily, date, rounds: buildLinkRounds(MISSING_LINKS, { seed }), index: 0, shown: 1, results: [], clock: newClock() });
  };

  if (!game) {
    return (
      <GameSetup
        title="Missing link"
        section="puzzles"
        onExit={onExit}
        record={
          <>
            Four clues, most cryptic first. Name the link as early as you dare: 4 points after one clue, 1 after all four,
            nothing if wrong. Five rounds.
            {entry.plays ? ` ${entry.plays} played · best ${entry.best}/20.` : ''}
          </>
        }
        note={`${MISSING_LINKS.length} handcrafted Only Connect-style links: wordplay, Aussie culture, sport and lateral trivia.`}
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
        eyebrow="Missing link"
        hero={`${total} / ${rounds.length * CLUES} points`}
        score={total}
        total={rounds.length * CLUES}
        verdict={total >= rounds.length * 3 ? 'Sharp. You named the links early.' : total > 0 ? 'Some links landed. The rest are below.' : 'No links this time. They are all below.'}
        squares={results.map((x) => x.points > 0)}
        celebrate={total === rounds.length * CLUES}
        onPlayAgain={() => start(false)}
        share={game.daily ? dailyShare('Missing link', 'missing-link', game.date) : undefined}
        onChangeSettings={() => setGame(null)}
        settingsLabel="Back"
      >
        {game.time && <RoundTime time={game.time} best={times[boardOf(game)]} score={total} />}
        {rounds.map((r, i) => (
          <AnswerRow key={r.id} state={results[i].points ? 'got' : 'missed'} trail={results[i].points ? `${results[i].points} point${results[i].points === 1 ? '' : 's'}` : 'missed'}>
            {r.link}
          </AnswerRow>
        ))}
      </GameResults>
    );
  }

  const r = rounds[index];
  const done = results.length > index;
  const res = done ? results[index] : null;
  const visible = done ? CLUES : shown;

  const commit = (picked, right) => {
    if (done) return;
    const next = [...results, { picked, points: right ? linkPoints(shown) : 0 }];
    const last = next.length === rounds.length;
    const time = last && clock ? { ...finishClock(clock), board: boardOf(game) } : null;
    setRecallRevealed(false);
    setGame({ ...game, results: next, ...(time ? { time } : {}) });
    if (last) {
      onRoundComplete('missing-link', {
        day: game.daily ? game.date : null,
        score: next.reduce((s, x) => s + x.points, 0),
        total: rounds.length * CLUES,
        answers: [],
        ...(time ? { time } : {})
      });
    }
  };

  return (
    <GameCard data-section="puzzles">
      <PlayHead left={`Round ${index + 1} of ${rounds.length}`}>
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

      <ol className="ml-clues">
        {r.clues.map((c, i) => (
          <li key={`${r.id}-${i}`} className={i < visible ? 'on' : ''}>
            {i < visible ? c.text : '?'}
            {done && c.answer !== c.text && <span className="ml-full">{c.answer}</span>}
          </li>
        ))}
      </ol>

      {!done && shown < CLUES && (
        <div className="play-grade">
          <Button variant="secondary" icon="Eye" onClick={() => setGame({ ...game, shown: shown + 1 })}>
            Next clue (worth {linkPoints(shown + 1)} after)
          </Button>
        </div>
      )}

      <Ask>{done ? 'The link' : `What links them? Worth ${linkPoints(shown)} now`}</Ask>

      {recallMode && !done ? (
        <div className="recall-box">
          {!recallRevealed ? (
            <>
              <p>Call the connection in your head before peeking.</p>
              <Button variant="secondary" onClick={() => setRecallRevealed(true)}>
                <Eye size={17} aria-hidden="true" /> Reveal link
              </Button>
            </>
          ) : (
            <>
              <div>
                <span className="eyebrow">The link</span>
                <p className="recall-answer">{r.link}</p>
                {r.note && <p className="explain-text">{r.note}</p>}
              </div>
              <div className="recall-grade">
                <p>Did you have it?</p>
                <div className="recall-grade-btns">
                  <Button variant="correct" onClick={() => commit(r.correctIndex, true)}>
                    <Check size={17} aria-hidden="true" /> Got it ({linkPoints(shown)} pts)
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

      {done && r.note && <p className="hl-delta">{r.note}</p>}

      {done && (
        <NextBar onClick={() => { setRecallRevealed(false); setGame({ ...game, index: index + 1, shown: 1 }); }}>
          {index < rounds.length - 1 ? 'Next round' : 'Results'}
        </NextBar>
      )}
    </GameCard>
  );
}
