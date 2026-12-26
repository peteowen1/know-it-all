import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowLeftRight, ArrowRight, Bird, Check, Coins, Crown, EyeOff, Flag, FlaskConical, Gem, Ghost, Hash, Heart,
  Landmark, Languages, Layers, Map as MapIcon, Microscope, Orbit, Radio, RotateCw, Shuffle, Star, Zap
} from 'lucide-react';
import { FLASHCARD_DECKS as CORE_DECKS } from '../data/flashcardsData';
import { EXTRA_DECKS } from '../data/flashcardsExtra';
import { loadLive, saveLive } from '../lib/persist';
import { makeRng, shuffle } from '../lib/rng';
import { Button, Chip, Pill } from './ui';
import { HowButton, HowPanel } from '../games/shared/HowItWorks';

// Core decks first, then the classic quiz lists (anniversaries, birthstones,
// phobias...). Two files so each can be rebuilt without touching the other.
const FLASHCARD_DECKS = [...CORE_DECKS, ...EXTRA_DECKS];

// The deck data carries emoji; the UI shows a lucide icon per deck id instead.
const DECK_ICONS = {
  aus_pms: Landmark,
  tricky_capitals: MapIcon,
  chemical_symbols: FlaskConical,
  gods_equivalents: Zap,
  collective_nouns: Bird,
  wedding_anniversaries: Heart,
  birthstones: Gem,
  star_signs: Star,
  phobias: Ghost,
  ologies: Microscope,
  nato_alphabet: Radio,
  roman_numerals: Hash,
  us_presidents: Flag,
  british_monarchs: Crown,
  greek_alphabet: Languages,
  planets_moons: Orbit,
  world_currencies: Coins
};
const DeckIcon = ({ id, size = 24 }) => {
  const Glyph = DECK_ICONS[id] || Layers;
  return <Glyph size={size} strokeWidth={1.75} aria-hidden="true" />;
};

// Mastered cards are kept per deck, as the list of card positions in that deck,
// so closing the app does not forget them (and they sync with the rest of the
// progress). Positions past the end of the deck, from an older, longer deck, are dropped.
const masteredKey = (deckId) => `flashcards_${deckId}`;
const loadMastered = (deck) => {
  const raw = loadLive(masteredKey(deck.id));
  return Array.isArray(raw) ? raw.filter((i) => Number.isInteger(i) && i >= 0 && i < deck.cards.length) : [];
};

export default function FlashcardsDrill() {
  const [selectedDeckId, setSelectedDeckId] = useState(FLASHCARD_DECKS[0].id);
  const [pos, setPos] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hideMastered, setHideMastered] = useState(false);
  const [shuffled, setShuffled] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [reversed, setReversed] = useState(false);
  const [mastered, setMastered] = useState(() =>
    Object.fromEntries(FLASHCARD_DECKS.map((d) => [d.id, loadMastered(d)]))
  );

  const activeDeck = FLASHCARD_DECKS.find((d) => d.id === selectedDeckId) || FLASHCARD_DECKS[0];
  const deckMastered = useMemo(() => mastered[activeDeck.id] || [], [mastered, activeDeck.id]);

  // Visible card indices into activeDeck.cards, optionally filtered and shuffled.
  const order = useMemo(() => {
    const masteredSet = new Set(deckMastered);
    const base = activeDeck.cards.map((_, i) => i).filter((i) => !hideMastered || !masteredSet.has(i));
    if (!shuffled) return base;
    return shuffle(base, makeRng(shuffleSeed));
  }, [activeDeck, deckMastered, hideMastered, shuffled, shuffleSeed]);

  const safePos = order.length ? Math.min(pos, order.length - 1) : 0;
  const cardIndex = order[safePos] ?? null;
  const currentCard = cardIndex != null ? activeDeck.cards[cardIndex] : null;
  const isCurrentMastered = cardIndex != null && deckMastered.includes(cardIndex);

  const handleNextCard = useCallback(() => {
    if (!order.length) return;
    setIsFlipped(false);
    setPos((prev) => (prev + 1) % order.length);
  }, [order.length]);

  const handlePrevCard = useCallback(() => {
    if (!order.length) return;
    setIsFlipped(false);
    setPos((prev) => (prev - 1 + order.length) % order.length);
  }, [order.length]);

  const toggleMastered = useCallback(() => {
    if (cardIndex == null) return;
    const nextList = isCurrentMastered
      ? deckMastered.filter((i) => i !== cardIndex)
      : [...deckMastered, cardIndex].sort((a, b) => a - b);
    setMastered((prev) => ({ ...prev, [activeDeck.id]: nextList }));
    saveLive(masteredKey(activeDeck.id), nextList.length ? nextList : null);
    if (hideMastered && !isCurrentMastered) setIsFlipped(false);
  }, [cardIndex, isCurrentMastered, deckMastered, activeDeck.id, hideMastered]);

  // Keyboard ergonomics: Space flips, arrows step, M marks mastered.
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space' && currentCard) {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextCard();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevCard();
      } else if (e.key.toLowerCase() === 'm' && currentCard) {
        e.preventDefault();
        toggleMastered();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentCard, handleNextCard, handlePrevCard, toggleMastered]);

  const frontText = reversed ? currentCard?.back : currentCard?.front;
  const backText = reversed ? currentCard?.front : currentCard?.back;
  const frontLabel = reversed ? 'Answer and context' : activeDeck.category;
  const backLabel = reversed ? activeDeck.category : 'Answer and context';

  return (
    <div className="flashcards quiz-screen" data-section="weekend">
      <div className="deck-picker" role="group" aria-label="Choose a deck">
        {FLASHCARD_DECKS.map((deck) => {
          const isActive = deck.id === selectedDeckId;
          const done = (mastered[deck.id] || []).length;
          return (
            <button
              key={deck.id}
              type="button"
              className="deck-tile"
              aria-pressed={isActive}
              onClick={() => {
                setSelectedDeckId(deck.id);
                setPos(0);
                setIsFlipped(false);
              }}
            >
              <span className="deck-tile-icon"><DeckIcon id={deck.id} /></span>
              <span className="deck-tile-text">
                <span className="deck-tile-title">{deck.title}</span>
                <span className="deck-tile-count">
                  {done > 0 ? `${done} of ${deck.cards.length} mastered` : `${deck.cards.length} cards`}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="deck-head">
        <div className="screen-head">
          <h2>{activeDeck.title}</h2>
          <p>{activeDeck.description}</p>
        </div>
        <div className="deck-head-meta">
          <Pill>{order.length ? `Card ${safePos + 1} of ${order.length}` : 'All mastered'}</Pill>
          <HowButton />
        </div>
      </div>
      <HowPanel />

      <div className="chip-row wrap fc-tools" role="group" aria-label="Deck study options">
        <Chip
          active={hideMastered}
          onClick={() => { setHideMastered((v) => !v); setPos(0); setIsFlipped(false); }}
        >
          <EyeOff size={15} aria-hidden="true" /> Hide mastered ({deckMastered.length})
        </Chip>
        <Chip
          active={shuffled}
          onClick={() => {
            setShuffled((v) => !v);
            setShuffleSeed((s) => s + 1);
            setPos(0);
            setIsFlipped(false);
          }}
        >
          <Shuffle size={15} aria-hidden="true" /> Shuffle
        </Chip>
        <Chip
          active={reversed}
          onClick={() => { setReversed((v) => !v); setIsFlipped(false); }}
        >
          <ArrowLeftRight size={15} aria-hidden="true" /> {reversed ? 'Back -> Front' : 'Front -> Back'}
        </Chip>
      </div>

      {currentCard ? (
        <>
          <button
            type="button"
            className="flip-card"
            data-flipped={isFlipped}
            onClick={() => setIsFlipped((f) => !f)}
          >
            <span className="flip-inner">
              <span className="flip-face flip-front" aria-hidden={isFlipped}>
                <span className="eyebrow">{frontLabel}</span>
                <span className="flip-text flip-question">{frontText}</span>
                <span className="flip-hint"><RotateCw size={14} aria-hidden="true" /> Tap or press Space to flip</span>
              </span>
              <span className="flip-face flip-back" aria-hidden={!isFlipped}>
                <span className="eyebrow">{backLabel}</span>
                <span className="flip-text flip-answer">{backText}</span>
                <span className="flip-hint"><RotateCw size={14} aria-hidden="true" /> Tap or press Space to flip back</span>
              </span>
            </span>
          </button>

          <div className="card-controls">
            <Button variant="secondary" onClick={handlePrevCard}>
              <ArrowLeft size={18} aria-hidden="true" /> Previous
            </Button>
            <Button
              variant={isCurrentMastered ? 'correct' : 'secondary'}
              className="card-controls-mid"
              aria-pressed={isCurrentMastered}
              onClick={toggleMastered}
            >
              <Check size={18} aria-hidden="true" />
              {isCurrentMastered ? 'Mastered (M)' : 'Mark mastered (M)'}
            </Button>
            <Button variant="primary" onClick={handleNextCard}>
              Next <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
        </>
      ) : (
        <div className="card fc-done">
          <h3>Every card in {activeDeck.title} is mastered</h3>
          <p>Turn off Hide mastered to review the full deck again, or pick another deck above.</p>
          <Button variant="secondary" onClick={() => setHideMastered(false)}>Show all {activeDeck.cards.length} cards</Button>
        </div>
      )}
    </div>
  );
}
