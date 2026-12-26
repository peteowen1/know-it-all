import React, { useMemo, useState } from 'react';
import { Compass, EyeOff, Flame, LayoutGrid, Play, SlidersHorizontal, Target, Zap } from 'lucide-react';
import { CATEGORY_LIST, DIFFICULTIES } from '../data/categories';
import { Button, CategoryIcon, Chip } from './ui';

const LENGTHS = [10, 25, 50];
const fmt = (n) => n.toLocaleString('en-AU');

export default function QuizSetup({ setup, onStart, bankStats, categoryStats = {} }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(setup);

  const selectedCats = draft.categories === 'all' ? [] : [].concat(draft.categories);

  const weakestThree = useMemo(() => {
    const rated = CATEGORY_LIST.map((c) => {
      const s = categoryStats[c.id];
      return s && s.total >= 3 ? { id: c.id, rate: s.correct / s.total } : null;
    })
      .filter(Boolean)
      .sort((a, b) => a.rate - b.rate);
    return rated.length >= 3 ? rated.slice(0, 3).map((x) => x.id) : [];
  }, [categoryStats]);

  const toggleCategory = (id) => {
    const next = selectedCats.includes(id)
      ? selectedCats.filter((c) => c !== id)
      : [...selectedCats, id];
    setDraft({ ...draft, categories: next.length ? next : 'all' });
  };

  // How many questions the current category filter leaves available.
  const available =
    draft.categories === 'all'
      ? bankStats?.total ?? 0
      : selectedCats.reduce((n, id) => n + (bankStats?.byCategory?.[id] || 0), 0);

  const categoryCount = Object.keys(bankStats?.byCategory ?? {}).length || CATEGORY_LIST.length;

  const summary = [
    draft.suddenDeath ? 'Sudden death' : `${draft.count} questions`,
    draft.categories === 'all' ? 'all categories' : `${selectedCats.length} ${selectedCats.length === 1 ? 'category' : 'categories'}`,
    draft.difficulty === 'all' ? 'mixed difficulty' : draft.difficulty,
    draft.unseenOnly ? 'unseen only' : null,
    draft.aussieOnly ? 'Australian focus' : null,
    draft.wager && !draft.suddenDeath ? 'double or nothing' : null
  ]
    .filter(Boolean)
    .join(' · ');

  const isWeakestSelected =
    weakestThree.length === 3 &&
    selectedCats.length === 3 &&
    weakestThree.every((id) => selectedCats.includes(id));

  return (
    <section className="card quiz-setup quiz-screen" aria-label="Round setup">
      <div className="setup-summary-row">
        <div>
          <span className="eyebrow">Current round</span>
          <strong className="setup-summary">{summary}</strong>
        </div>
        <div className="setup-actions">
          <Button variant="secondary" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            <SlidersHorizontal size={16} aria-hidden="true" /> {open ? 'Hide options' : 'Change'}
          </Button>
          {/* Close the options on start: left open, the panel sat above the
              quiz and its results, pushing the score below the fold on a phone.
              It is the screen's one primary only while the options are open; the
              rest of the time the quiz below owns the primary action. */}
          <Button
            variant={open ? 'primary' : 'secondary'}
            onClick={() => { setOpen(false); onStart(draft); }}
          >
            <Play size={16} aria-hidden="true" /> Start new round
          </Button>
        </div>
      </div>

      {open && (
        <div className="setup-panel">
          <div className="setup-group">
            <span className="setup-group-label">Length &amp; format</span>
            <div className="chip-row wrap">
              {LENGTHS.map((n) => (
                <Chip
                  key={n}
                  active={!draft.suddenDeath && draft.count === n}
                  onClick={() => setDraft({ ...draft, count: n, suddenDeath: false })}
                >
                  {n}
                </Chip>
              ))}
              <Chip
                active={Boolean(draft.suddenDeath)}
                onClick={() => setDraft({ ...draft, suddenDeath: !draft.suddenDeath, wager: false })}
                title="Play until your first miss (up to 50 questions)"
              >
                <Flame size={15} aria-hidden="true" /> Sudden death
              </Chip>
              <Chip
                active={Boolean(draft.wager && !draft.suddenDeath)}
                onClick={() => setDraft({ ...draft, wager: !draft.wager, suddenDeath: false })}
                title="Three confidence tokens per round: +2 points if right, -1 if wrong"
              >
                <Zap size={15} aria-hidden="true" /> Double or nothing
              </Chip>
            </div>
          </div>

          <div className="setup-group">
            <span className="setup-group-label">Difficulty</span>
            <div className="chip-row wrap">
              <Chip active={draft.difficulty === 'all'} onClick={() => setDraft({ ...draft, difficulty: 'all' })}>
                Mixed (ramps up)
              </Chip>
              {DIFFICULTIES.map((d) => (
                <Chip
                  key={d.id}
                  active={draft.difficulty === d.id}
                  onClick={() => setDraft({ ...draft, difficulty: d.id })}
                  title={d.hint}
                >
                  {d.label}
                </Chip>
              ))}
            </div>
          </div>

          <div className="setup-group">
            <span className="setup-group-label">Focus</span>
            <div className="chip-row wrap">
              <Chip
                active={Boolean(draft.unseenOnly)}
                onClick={() => setDraft({ ...draft, unseenOnly: !draft.unseenOnly })}
                title="Only pick questions you have never seen before"
              >
                <EyeOff size={15} aria-hidden="true" /> Unseen only
              </Chip>
              <Chip
                active={Boolean(draft.aussieOnly)}
                onClick={() => setDraft({ ...draft, aussieOnly: !draft.aussieOnly })}
                title="Australian history, geography, sport, arts, food and culture"
              >
                <Compass size={15} aria-hidden="true" /> Australian focus
              </Chip>
            </div>
          </div>

          <div className="setup-group">
            <span className="setup-group-label">
              Categories
              <span className="setup-note">
                {draft.categories === 'all'
                  ? `All ${categoryCount}, evenly spread`
                  : `${fmt(available)} questions available`}
              </span>
            </span>
            <div className="chip-row wrap">
              <Chip active={draft.categories === 'all'} onClick={() => setDraft({ ...draft, categories: 'all' })}>
                <LayoutGrid size={16} aria-hidden="true" /> All categories
              </Chip>
              {weakestThree.length === 3 && (
                <Chip
                  active={isWeakestSelected}
                  onClick={() => setDraft({ ...draft, categories: weakestThree })}
                  title="Pick your three lowest-accuracy categories"
                >
                  <Target size={15} aria-hidden="true" /> My weakest 3
                </Chip>
              )}
              {CATEGORY_LIST.map((c) => (
                <Chip
                  key={c.id}
                  active={selectedCats.includes(c.id)}
                  onClick={() => toggleCategory(c.id)}
                  title={c.blurb}
                >
                  <CategoryIcon id={c.id} size={16} aria-hidden="true" /> {c.short}
                </Chip>
              ))}
            </div>
          </div>

          {!draft.suddenDeath && draft.count > available && (
            <p className="setup-warning" role="status">
              Only {fmt(available)} questions match these filters, so the round will be {fmt(available)} long.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
