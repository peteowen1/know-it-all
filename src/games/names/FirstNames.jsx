import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Clock, Shuffle } from 'lucide-react';
import data from '../../data/famous.json';
import { matchGuess, pluralName } from './nameMatch';
import { gameEntry, weakestItems } from '../../lib/gameStats';
import { AnswerRow, Button, Chip, GameBoard, GameResults, MostMissed, SetupRow, TextInput } from '../../components/ui';
import { GameSetup } from '../shared/Play';
import { verdictFor } from '../shared/verdict';
import { usePersistentState } from '../../lib/persist';
import { finishClock, newClock, validClock } from '../../lib/roundClock';
import { ClockPill, RoundTime } from '../shared/RoundClock';
import { clockSetter, useRoundClock } from '../shared/useRoundClock';

const BOARD_SIZE = 15;
// A name with 12-14 famous people still gets a (shorter) board. Leaving out
// notorious people took Carlos, Edward, Jane and others from exactly 15 to
// 14, and a hard minimum of 15 dropped those names from the game entirely.
const MIN_BOARD = 12;
const TIMERS = [60, 120, 0]; // 0 = untimed
const ERAS = {
  all: { label: 'Any era', test: () => true },
  modern: { label: 'Born 1950 or later', test: (p) => p.born == null || p.born >= 1950 }
};

/**
 * Famous first names. Given "Tom", fill a board of the fifteen most famous
 * Toms by typing surnames. Easy mode shows what each hidden person is known
 * for and their initial; hard mode shows only the blank slots.
 *
 * Anyone further down the fame list still counts as a bonus find, so knowing
 * an obscure Tom is rewarded rather than silently rejected.
 */
/** "Seans, Shauns & Shawns". */
const listJoin = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} & ${xs.at(-1)}`);

export default function FirstNames({ stats, times = {}, answerMode, onAnswerModeChange, onRoundComplete, onExit }) {
  const [era, setEra] = useState('all');
  const [timer, setTimer] = useState(120);
  const [picked, setPicked] = useState(null); // null = random
  // Saved so the round survives the app being closed (see src/lib/persist.js).
  const [game, setGame] = usePersistentState('first_names', null);
  const entry = gameEntry(stats, 'first-names');

  const names = useMemo(
    () =>
      data.names
        .map((n) => ({ ...n, people: n.people.filter(ERAS[era].test) }))
        .filter((n) => n.people.length >= MIN_BOARD),
    [era]
  );

  // A picked name the era filter has since removed falls back to random, and
  // the chip row shows Random as selected, so what you see is what you get.
  const pickedName = names.some((n) => n.first === picked) ? picked : null;

  const start = () => {
    if (!names.length) return;
    const pool = pickedName ? names.filter((n) => n.first === pickedName) : names;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    setGame({
      id: Date.now(), // not a counter: it restarts after a reload
      // The settings a time is compared within (see docs/plans/LEADERBOARDS.md).
      // `board` here is the people, so the key is `boardKey`.
      boardKey: `first-names:${chosen.first}:${era}:${timer}:${answerMode}`,
      // Kept with the round: the setting is shared with other games.
      mode: answerMode,
      clock: newClock(),
      first: chosen.first,
      spellings: chosen.spellings || [chosen.first],
      board: chosen.people.slice(0, BOARD_SIZE),
      bonusPool: chosen.people.slice(BOARD_SIZE),
      found: [], // ids, in the order found
      endsAt: timer ? Date.now() + timer * 1000 : null,
      over: false,
      message: null
    });
  };

  if (!game) {
    return (
      <GameSetup
        title="Famous first names"
        section="pop"
        onExit={onExit}
        record={
          entry.plays
            ? `${entry.plays} played · best ${entry.bestPct}% of a board`
            : 'Name the fifteen most famous people with a given first name. Type surnames.'
        }
        note={`Fame = English Wikipedia readership, ${data.source.replace(/^.*pageviews /, '')}.`}
      >
        <SetupRow label="Name">
          <Chip active={pickedName === null} onClick={() => setPicked(null)}><Shuffle size={14} aria-hidden="true" /> Random</Chip>
          {names.slice(0, 24).map((n) => (
            <Chip key={n.first} active={pickedName === n.first} onClick={() => setPicked(n.first)}>{n.first}</Chip>
          ))}
        </SetupRow>
        <SetupRow label="Era">
          {Object.entries(ERAS).map(([k, e]) => (
            <Chip key={k} active={era === k} onClick={() => setEra(k)}>{e.label}</Chip>
          ))}
        </SetupRow>
        <SetupRow label="Clock">
          {TIMERS.map((t) => (
            <Chip key={t} active={timer === t} onClick={() => setTimer(t)}>{t ? `${t / 60} min` : 'No clock'}</Chip>
          ))}
        </SetupRow>
        <SetupRow
          label="Hints"
          caption={answerMode === 'choice' ? 'Each hidden person shows what they are known for and the first letter of their surname.' : 'Blank slots only.'}
        >
          <Chip active={answerMode === 'choice'} onClick={() => onAnswerModeChange('choice')}>Easy: show what they do + initial</Chip>
          <Chip active={answerMode === 'reveal'} onClick={() => onAnswerModeChange('reveal')}>Hard: blank board</Chip>
        </SetupRow>
        <Button variant="primary" className="game-start" onClick={start} disabled={!names.length}>
          {names.length ? 'Start' : `No names have ${MIN_BOARD} people in this era`}
        </Button>
      </GameSetup>
    );
  }

  return (
    <Board
      // One Board per round. Keying on the name would reuse the Board, and its
      // finished-guard, when the same name comes up twice with no clock.
      key={game.id}
      game={game}
      setGame={setGame}
      stats={stats}
      times={times}
      easy={(game.mode || answerMode) === 'choice'}
      onFinish={(g) => {
        const boardIds = new Set(g.board.map((p) => p.id));
        const onBoard = g.found.filter((id) => boardIds.has(id)).length;
        onRoundComplete('first-names', {
          score: onBoard,
          total: g.board.length,
          run: g.found.length,
          answers: g.board.map((p) => ({ key: p.id, correct: g.found.includes(p.id) })),
          ...(g.time ? { time: g.time } : {})
        });
      }}
      onAgain={start}
      onSettings={() => setGame(null)}
    />
  );
}

function Board({ game, setGame, stats, times, easy, onFinish, onAgain, onSettings }) {
  const [guess, setGuess] = useState('');
  const [now, setNow] = useState(Date.now());
  const finished = useRef(Boolean(game.over));
  const inputRef = useRef(null);

  const { first, board, bonusPool, found, endsAt, over, message } = game;
  // Rounds saved before spellings were merged have none: just the one name.
  const spellings = game.spellings || [first];
  const everyone = useMemo(() => [...board, ...bonusPool], [board, bonusPool]);
  const foundSet = new Set(found);
  const bonus = found.filter((id) => !board.some((p) => p.id === id)).map((id) => bonusPool.find((p) => p.id === id));
  const secondsLeft = endsAt ? Math.max(0, Math.ceil((endsAt - now) / 1000)) : null;

  // Stopped on the results. A round saved before the clock existed has none.
  const clock = validClock(game.clock);
  useRoundClock(clock, clockSetter(setGame), over);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    // Recorded from the rendered state, not inside a setState updater: React
    // runs updaters twice in StrictMode, which would record the round twice.
    const time = clock ? { ...finishClock(clock), board: game.boardKey } : null;
    const done = { ...game, over: true, ...(time ? { time } : {}) };
    setGame(done);
    onFinish(done);
  };

  useEffect(() => {
    if (over || !endsAt) return undefined;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [over, endsAt]);

  useEffect(() => {
    if (secondsLeft === 0 && !over) finish();
  });

  useEffect(() => {
    // The round ends when the board is full; bonus finds are extra credit.
    if (!over && board.every((p) => foundSet.has(p.id))) finish();
  });

  const submit = (e) => {
    e.preventDefault();
    if (over || !guess.trim()) return;
    const m = matchGuess(guess, spellings, everyone, foundSet);
    let msg;
    if (!m) {
      // "Justin Case" typed in full read back as "No famous Justin Justin Case".
      const typed = guess.trim();
      const hasFirst = spellings.some((sp) => typed.toLowerCase().startsWith(`${sp.toLowerCase()} `));
      msg = { tone: 'bad', text: `No famous ${hasFirst ? typed : `${spellings.join('/')} ${typed}`} on the list` };
    }
    else if (m.alreadyFound) msg = { tone: 'meh', text: `Already got ${m.person.name}` };
    else {
      const onBoard = board.some((p) => p.id === m.person.id);
      msg = { tone: 'good', text: onBoard ? `${m.person.name} is on the board` : `${m.person.name}: a bonus find` };
      setGame((g) => ({ ...g, found: [...g.found, m.person.id] }));
    }
    setGame((g) => ({ ...g, message: msg }));
    setGuess('');
    inputRef.current?.focus();
  };

  const onBoardCount = board.filter((p) => foundSet.has(p.id)).length;
  const score = `${onBoardCount}/${board.length}${bonus.length ? ` +${bonus.length}` : ''}`;

  if (over) {
    const labels = new Map(everyone.map((p) => [p.id, p.name]));
    const mostMissed = weakestItems(stats, 'first-names', 200)
      .filter((w) => labels.has(w.key))
      .slice(0, 6)
      .map((w) => ({ ...w, label: labels.get(w.key) }));
    return (
      <GameResults
        data-section="pop"
        eyebrow={`Famous ${listJoin(spellings.map(pluralName))}`}
        score={onBoardCount}
        total={board.length}
        verdict={bonus.length ? `${verdictFor(onBoardCount, board.length)} Plus ${bonus.length} bonus ${bonus.length === 1 ? 'find' : 'finds'}.` : verdictFor(onBoardCount, board.length)}
        squares={board.map((p) => foundSet.has(p.id))}
        onPlayAgain={onAgain}
        playAgainLabel="Another name"
        onChangeSettings={onSettings}
        mostMissed={<MostMissed items={mostMissed} />}
      >
        {game.time && <RoundTime time={game.time} best={times[game.boardKey]} score={onBoardCount} />}
        <ol className="board-grid">
          {board.map((p, i) => (
            <AnswerRow key={p.id} as="li" state={foundSet.has(p.id) ? 'got' : 'missed'} lead={i + 1}>
              <span className="board-person">
                <strong>{p.name}</strong>
                <span>{p.description}</span>
              </span>
            </AnswerRow>
          ))}
        </ol>
        {bonus.length > 0 && <p className="setup-record">Bonus: {bonus.map((p) => p.name).join(', ')}</p>}
      </GameResults>
    );
  }

  return (
    <GameBoard
      data-section="pop"
      title={<>Famous <strong>{listJoin(spellings.map(pluralName))}</strong></>}
      score={score}
      timer={secondsLeft !== null ? <><Clock size={14} aria-hidden="true" /> {secondsLeft}s</> : clock ? <ClockPill clock={clock} /> : undefined}
      message={message?.text ?? ''}
      tone={message?.tone === 'good' ? 'good' : message?.tone === 'bad' ? 'bad' : undefined}
      input={
        <form className="board-form" onSubmit={submit}>
          <span className="board-prefix">{spellings.join('/')}</span>
          <TextInput
            ref={inputRef}
            autoFocus
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="surname…"
            label={`Surname of a famous ${spellings.join(' or ')}`}
          />
          <Button variant="primary" type="submit">Enter</Button>
          <Button variant="tertiary" icon="Flag" onClick={finish} title="End and show the answers">Give up</Button>
        </form>
      }
    >
      <ol className="board-grid">
        {board.map((p, i) => {
          const got = foundSet.has(p.id);
          return (
            <AnswerRow key={p.id} as="li" state={got ? 'got' : 'pending'} lead={i + 1}>
              {got ? (
                <span className="board-person">
                  <strong>{p.name}</strong>
                  <span>{p.description}</span>
                </span>
              ) : (
                <span className="board-hidden">
                  {easy ? (
                    <>
                      {p.description || 'famous person'}
                      <span className="board-initial"> · surname starts with {(p.rest.split(/\s+/).find((w) => w.replace(/\W/g, '').length > 1) || p.rest)[0]}</span>
                    </>
                  ) : ' '}
                </span>
              )}
            </AnswerRow>
          );
        })}
      </ol>
      {bonus.length > 0 && <p className="setup-record">Bonus: {bonus.map((p) => p.name).join(', ')}</p>}
    </GameBoard>
  );
}
