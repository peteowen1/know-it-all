import React, { useMemo, useState } from 'react';
import data from '../../data/fourbyfour.json';
import { localDateKey } from '../../lib/dates';
import { useDaySave, daysOwn, clearDay } from '../../lib/day';
import { makeRng, hashString, shuffle } from '../../lib/rng';
import { gameEntry } from '../../lib/gameStats';
import { finishClock, newClock, validClock } from '../../lib/roundClock';
import { dailyShare } from '../../lib/share';
import { AnswerRow, Button, GameCard, GameResults, Pill, EarlierDays } from '../../components/ui';
import { GameSetup } from '../shared/Play';
import { HowButton, HowPanel } from '../shared/HowItWorks';
import { ClockPill, RoundTime } from '../shared/RoundClock';
import { clockSetter, useRoundClock } from '../shared/useRoundClock';

const MISTAKES = 4;
const LEVEL_EMOJI = { 1: '🟨', 2: '🟩', 3: '🟦', 4: '🟪' };

const boardOf = (g) => `connections:${g.daily ? 'daily' : 'random'}`;

/**
 * The day's puzzle is the same for everyone: its index comes from the local
 * date (an earlier day's, from ?day=, gives that day's puzzle), so it changes at local midnight rather than at UTC midnight (10am in
 * Sydney), the same rule the Daily Five uses.
 */
function dailyIndex(n, date) {
  return hashString(`fourbyfour:${date}`) % n;
}

const listed = (xs) => `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;

/** A solved group's tiles, each with the word it hides where the group is one: "Ramallah (ram)". */
const groupItems = (g) => g.items.map((t, i) => (g.hides?.[i] ? `${t} (${g.hides[i]})` : t)).join(', ');

/** The puzzle's red herring or trap, named once it is over (scripts/fbf-variety.mjs). */
function Trick({ puzzle }) {
  const { decoy } = puzzle;
  if (decoy?.hides) return <p className="fbf-trick">Red herring: {decoy.tile} also hides “{decoy.hides}”.</p>;
  if (decoy) return <p className="fbf-trick">Red herring: {decoy.tile} also fits {decoy.also}.</p>;
  if (puzzle.trap) return <p className="fbf-trick">The trap: {listed(puzzle.trap.tiles)} are all {puzzle.trap.theme}, but not a group.</p>;
  return null;
}

/**
 * Four by four: sixteen tiles, four hidden groups of four, four mistakes.
 * Puzzles are pre-built by scripts/build-fourbyfour.mjs, which guarantees
 * every tile belongs to exactly one group.
 */
export default function FourByFour({ stats, times = {}, onRoundComplete, onExit }) {
  // Saved so the round survives the app being closed (see src/lib/persist.js).
  const [game, setGame, day] = useDaySave('fourbyfour');
  const entry = gameEntry(stats, 'connections');
  const clock = validClock(game?.clock);
  // One board solved as a whole: the clock runs until the round is over.
  useRoundClock(clock, clockSetter(setGame), Boolean(game?.over));

  const start = (daily) => {
    // A random puzzle is not tied to a day, so it leaves the earlier day's address.
    if (!daily) clearDay();
    const date = daily ? day || localDateKey() : localDateKey();
    const index = daily ? dailyIndex(data.puzzles.length, date) : Math.floor(Math.random() * data.puzzles.length);
    const puzzle = data.puzzles[index];
    const tiles = shuffle(
      puzzle.groups.flatMap((g, gi) => g.items.map((text) => ({ text, group: gi }))),
      makeRng(hashString(`${index}:${Date.now()}`))
    );
    setGame({ daily, date, index, puzzle, tiles, selected: [], solved: [], mistakes: 0, message: null, over: false, guesses: [], clock: newClock() });
  };

  if (!game) {
    return (
      <GameSetup
        title="Four by four"
        section="lab"
        onExit={onExit}
        record={
          <>
            Sixteen answers, four hidden groups. Pick four that belong together. Four mistakes and you are out.
            {entry.plays ? ` ${entry.plays} played.` : ''}
          </>
        }
        note={`${data.puzzles.length} handcrafted puzzles: synonyms, lateral categories, Aussie trivia and wordplay.`}
      >
        <EarlierDays day={day} />
        <div className="setup-actions">
          <Button variant="primary" icon="CalendarDays" onClick={() => start(true)}>{daysOwn(day)} puzzle</Button>
          <Button variant="secondary" icon="Shuffle" onClick={() => start(false)}>Random puzzle</Button>
        </div>
      </GameSetup>
    );
  }

  return (
    <Board
      key={`${game.index}-${game.daily}`}
      game={game}
      setGame={setGame}
      clock={clock}
      times={times}
      onFinish={(g, won) => {
        onRoundComplete('connections', {
          day: g.daily ? g.date : null,
          // A win is a win whatever the mistakes; `run` is groups the player
          // actually found, not the ones revealed after a loss.
          score: won ? 1 : 0,
          total: 1,
          run: g.found,
          answers: [],
          ...(g.time ? { time: g.time } : {})
        });
      }}
      onAgain={() => start(false)}
      onSetup={() => setGame(null)}
    />
  );
}

function Board({ game, setGame, clock, times, onFinish, onAgain, onSetup }) {
  const { puzzle, tiles, selected, solved, mistakes, message, over } = game;
  const [shaking, setShaking] = useState(false);
  const remaining = useMemo(() => tiles.filter((t) => !solved.includes(t.group)), [tiles, solved]);

  const toggle = (text) => {
    if (over) return;
    const has = selected.includes(text);
    if (!has && selected.length === 4) return;
    setGame({ ...game, selected: has ? selected.filter((s) => s !== text) : [...selected, text], message: null });
  };

  const submit = () => {
    if (selected.length !== 4 || over) return;
    const key = [...selected].sort().join('|');
    if (game.guesses.includes(key)) {
      setGame({ ...game, message: { tone: 'meh', text: 'Already tried that four.' } });
      return;
    }
    const groupsHit = selected.map((s) => tiles.find((t) => t.text === s).group);
    const counts = groupsHit.reduce((m, g) => ((m[g] = (m[g] || 0) + 1), m), {});
    const best = Math.max(...Object.values(counts));
    const guesses = [...game.guesses, key];
    if (best === 4) {
      const nextSolved = [...solved, groupsHit[0]];
      const won = nextSolved.length === 4;
      const time = won && clock ? { ...finishClock(clock), board: boardOf(game) } : null;
      const next = { ...game, solved: nextSolved, found: nextSolved.length, selected: [], guesses, message: null, over: won, ...(time ? { time } : {}) };
      setGame(next);
      if (won) onFinish(next, true);
      return;
    }
    const nextMistakes = mistakes + 1;
    const lost = nextMistakes >= MISTAKES;
    const time = lost && clock ? { ...finishClock(clock), board: boardOf(game) } : null;
    const next = {
      ...game,
      mistakes: nextMistakes,
      guesses,
      over: lost,
      found: solved.length,
      // Losing reveals every group, easiest first, so the answers are there to
      // learn from. Groups are stored easiest-first, so index order is level
      // order, including any the player had already solved.
      solved: lost ? puzzle.groups.map((_, i) => i) : solved,
      selected: lost ? [] : selected,
      message: lost ? null : { tone: 'bad', text: best === 3 ? 'One away…' : 'Not a group.' },
      ...(time ? { time } : {})
    };
    setGame(next);
    if (!lost) {
      setShaking(true);
      setTimeout(() => setShaking(false), 380);
    }
    if (lost) onFinish(next, false);
  };

  const won = over && mistakes < MISTAKES;
  const left = MISTAKES - mistakes;

  // Each guess as the four tile difficulty levels (1..4) for the NYT-style 4-colour grid.
  const guessLevels = useMemo(
    () =>
      game.guesses.map((key) =>
        key
          .split('|')
          .map((t) => {
            const tile = tiles.find((x) => x.text === t);
            return tile ? puzzle.groups[tile.group]?.level ?? 1 : 1;
          })
          .sort((a, b) => a - b)
      ),
    [game.guesses, tiles, puzzle.groups]
  );

  if (over) {
    return (
      <GameResults
        data-section="lab"
        eyebrow={game.daily ? `${daysOwn(game.date === localDateKey() ? null : game.date)} four by four` : 'Four by four'}
        hero={won ? (mistakes === 0 ? 'Perfect' : 'Solved') : 'Out of guesses'}
        verdict={won ? (mistakes === 0 ? 'Four groups, no mistakes.' : `Solved with ${mistakes} mistake${mistakes === 1 ? '' : 's'}.`) : 'Here are the four groups.'}
        celebrate={won && mistakes === 0}
        shareRows={guessLevels.map((row) => row.map((lvl) => LEVEL_EMOJI[lvl] || '🟨').join(''))}
        onPlayAgain={onAgain}
        share={game.daily ? dailyShare('Four by four', 'connections', game.date) : undefined}
        onChangeSettings={onSetup}
        settingsLabel="Back"
      >
        {guessLevels.length > 0 && (
          <div className="fbf-guess-grid" role="img" aria-label={`${guessLevels.length} guesses made`}>
            {guessLevels.map((row, ri) => (
              <div key={ri} className="fbf-guess-row">
                {row.map((lvl, ci) => (
                  <span key={ci} className="fbf-guess-pip" data-level={lvl} />
                ))}
              </div>
            ))}
          </div>
        )}
        {game.time && <RoundTime time={game.time} best={times[boardOf(game)]} score={won ? 1 : 0} />}
        {solved.map((gi) => {
          const g = puzzle.groups[gi];
          return (
            <div key={gi} className="fbf-solved" data-level={g.level}>
              <strong>{g.label}</strong>
              <span>{groupItems(g)}</span>
            </div>
          );
        })}
        <Trick puzzle={puzzle} />
      </GameResults>
    );
  }

  return (
    <GameCard data-section="lab" width="sm">
      <div className="play-head">
        <p className="play-progress">{game.daily ? `${daysOwn(game.date === localDateKey() ? null : game.date)} four by four` : 'Four by four'}</p>
        {clock && <Pill><ClockPill clock={clock} /></Pill>}
        <span className="fbf-mistakes" role="img" aria-label={`${left} mistake${left === 1 ? '' : 's'} left`}>
          {Array.from({ length: MISTAKES }, (_, i) => (
            <span key={i} className="fbf-dot" data-on={i < left ? 'true' : 'false'} />
          ))}
        </span>
        <HowButton />
      </div>
      <HowPanel />

      {solved.map((gi) => {
        const g = puzzle.groups[gi];
        return (
          <div key={gi} className="fbf-solved" data-level={g.level}>
            <strong>{g.label}</strong>
            <span>{groupItems(g)}</span>
          </div>
        );
      })}

      <div className="fbf-grid">
        {remaining.map((t) => {
          const picked = selected.includes(t.text);
          return (
            <AnswerRow
              key={t.text}
              as="button"
              type="button"
              className={`fbf-tile${picked && shaking ? ' fbf-shake' : ''}`}
              aria-pressed={picked}
              onClick={() => toggle(t.text)}
            >
              {t.text}
            </AnswerRow>
          );
        })}
      </div>

      <p className="game-board-msg" data-tone={message?.tone === 'bad' ? 'bad' : undefined} role="status" aria-live="polite">
        {message?.text ?? ''}
      </p>

      <div className="fbf-actions">
        <Button variant="tertiary" icon="Shuffle" onClick={() => setGame({ ...game, tiles: shuffle(tiles), message: null })}>
          Shuffle
        </Button>
        <Button variant="secondary" onClick={() => setGame({ ...game, selected: [] })} disabled={!selected.length}>
          Deselect
        </Button>
        <Button variant="primary" onClick={submit} disabled={selected.length !== 4}>Submit</Button>
      </div>
    </GameCard>
  );
}
