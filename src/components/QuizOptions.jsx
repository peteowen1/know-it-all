// QuizOptions: the four answer rows of a multiple-choice question.
// Used by QuizSimulator and the weakness vault practice pane, so both look and behave the same.
// State is exposed as data-state (idle | correct | wrong | dim | gone); the CSS in quiz.css does the rest.
// `eliminated` are the options removed by fifty-fifty; they stay in place so the layout does not shift.
// Keys 1 to 4 and A to D pick an option. The verdict is also written to a
// hidden live region, so a screen reader hears right or wrong.
import React, { useEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';
import { optionForKey } from '../lib/optionKeys';

const typingIn = (el) => Boolean(el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)));

export default function QuizOptions({ options, correctIndex, selected, answered, eliminated = [], onSelect }) {
  // The listener is added once; it reads the latest question through this ref.
  const latest = useRef(null);
  latest.current = { count: options.length, answered, eliminated, onSelect };
  useEffect(() => {
    const onKey = (e) => {
      const now = latest.current;
      if (now.answered || e.defaultPrevented || typingIn(e.target)) return;
      const idx = optionForKey(e, now.count);
      if (idx < 0 || now.eliminated.includes(idx)) return;
      e.preventDefault();
      now.onSelect(idx);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Always in the page, filled on answering and emptied for the next question:
  // a live region that arrives with its text already in it is often not read.
  // Empty when `selected` is not an option (a self-marked recall answer).
  const picked = answered && selected != null && selected >= 0;
  const verdict = !picked ? '' : selected === correctIndex ? 'Correct.' : `Incorrect. The answer is ${options[correctIndex]}.`;

  return (
    <div className="options-grid" role="group" aria-label="Answer options">
      <p className="visually-hidden" role="status" aria-live="polite">{verdict}</p>
      {options.map((opt, idx) => {
        const gone = eliminated.includes(idx);
        let state = 'idle';
        if (answered) {
          if (idx === correctIndex) state = 'correct';
          else if (idx === selected) state = 'wrong';
          else state = 'dim';
        } else if (gone) {
          state = 'gone';
        }
        return (
          <button
            key={idx}
            type="button"
            className="option-btn"
            data-state={state}
            onClick={() => onSelect(idx)}
            disabled={answered || gone}
          >
            <span className="option-key" aria-hidden="true">{String.fromCharCode(65 + idx)}</span>
            <span className="option-label">{opt}</span>
            {state === 'correct' && (
              <>
                <Check className="option-mark" size={20} strokeWidth={2} aria-hidden="true" />
                <span className="visually-hidden">Correct answer</span>
              </>
            )}
            {state === 'wrong' && (
              <>
                <X className="option-mark" size={20} strokeWidth={2} aria-hidden="true" />
                <span className="visually-hidden">Your answer, incorrect</span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}
