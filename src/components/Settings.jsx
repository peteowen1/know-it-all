import React, { useState } from 'react';
import { Check, Clipboard, Clock, Film, Flag, Monitor, Moon, Sparkles, Sun, Trash2, Volume2, VolumeX } from 'lucide-react';
import { LOOKS, setLook, setMode, useTheme } from '../lib/theme';
import { FLAG_REASONS, clearAllFlags, clearFlag, setPref, useFlags, usePrefs } from '../lib/prefs';
import { playSound } from '../lib/sound';
import { Button, Chip, Pill } from './ui';

const MODES = [
  { id: 'light', label: 'Light', Glyph: Sun },
  { id: 'dark', label: 'Dark', Glyph: Moon },
  { id: null, label: 'Match my phone', Glyph: Monitor }
];

const REASON_LABEL = Object.fromEntries(FLAG_REASONS.map((r) => [r.id, r.label]));

/**
 * Settings: per-device preferences, opened from the gear in the header.
 * Appearance plus play ergonomics (default quiz mode, hide live clocks, quiet
 * mode) and any questions flagged while playing.
 */
export default function Settings() {
  const { look, mode, followsSystem } = useTheme();
  const prefs = usePrefs();
  const flags = useFlags();
  const flagList = Object.values(flags);
  const [copiedFlags, setCopiedFlags] = useState(false);

  const copyFlags = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(flagList, null, 2));
      setCopiedFlags(true);
      setTimeout(() => setCopiedFlags(false), 2000);
    } catch {
      // Clipboard blocked on plain http; user can still read IDs below.
    }
  };

  return (
    <div className="quiz-screen quiz-screen--wide settings">
      <div className="screen-head">
        <h2>Settings</h2>
        <p>Saved on this device only. Your scores and progress are not affected.</p>
      </div>

      <h3 className="setup-group-label">Play preferences</h3>
      <div className="prefs-grid">
        <div className="pref-row">
          <div className="pref-info">
            <strong>Default quiz mode</strong>
            <span>Start quizzes with four options or Recall (answer in your head first).</span>
          </div>
          <div className="chip-row" role="group" aria-label="Default quiz mode">
            <Chip
              active={prefs.defaultQuizMode === 'multiple_choice'}
              onClick={() => setPref({ defaultQuizMode: 'multiple_choice' })}
            >
              Multiple choice
            </Chip>
            <Chip
              active={prefs.defaultQuizMode === 'recall'}
              onClick={() => setPref({ defaultQuizMode: 'recall' })}
            >
              Recall
            </Chip>
          </div>
        </div>

        <div className="pref-row">
          <div className="pref-info">
            <strong>Live clocks</strong>
            <span>Hide ticking timers while you play. Round times are still recorded on results.</span>
          </div>
          <div className="chip-row" role="group" aria-label="Live clocks">
            <Chip active={!prefs.hideClocks} onClick={() => setPref({ hideClocks: false })}>
              <Clock size={15} aria-hidden="true" /> Show clocks
            </Chip>
            <Chip active={prefs.hideClocks} onClick={() => setPref({ hideClocks: true })}>
              Hide clocks
            </Chip>
          </div>
        </div>

        <div className="pref-row">
          <div className="pref-info">
            <strong>Celebrations</strong>
            <span>Turn off confetti bursts on perfect rounds for calmer play.</span>
          </div>
          <div className="chip-row" role="group" aria-label="Celebrations">
            <Chip active={!prefs.quietMode} onClick={() => setPref({ quietMode: false })}>
              <Sparkles size={15} aria-hidden="true" /> Confetti on
            </Chip>
            <Chip active={prefs.quietMode} onClick={() => setPref({ quietMode: true })}>
              Quiet mode
            </Chip>
          </div>
        </div>

        <div className="pref-row">
          <div className="pref-info">
            <strong>Sound effects</strong>
            <span>Subtle soft chimes on right and wrong answers (off by default).</span>
          </div>
          <div className="chip-row" role="group" aria-label="Sound effects">
            <Chip active={!prefs.soundEffects} onClick={() => setPref({ soundEffects: false })}>
              <VolumeX size={15} aria-hidden="true" /> Off
            </Chip>
            <Chip
              active={prefs.soundEffects}
              onClick={() => {
                setPref({ soundEffects: true });
                playSound('correct');
              }}
            >
              <Volume2 size={15} aria-hidden="true" /> Subtle chimes
            </Chip>
          </div>
        </div>
      </div>

      {flagList.length > 0 && (
        <section className="flags-section" aria-labelledby="flags-title">
          <div className="flags-head">
            <h3 id="flags-title" className="setup-group-label">Flagged questions ({flagList.length})</h3>
            <div className="flags-actions">
              <Button variant="secondary" size="sm" onClick={copyFlags}>
                {copiedFlags ? <><Check size={14} aria-hidden="true" /> Copied</> : <><Clipboard size={14} aria-hidden="true" /> Copy JSON</>}
              </Button>
              <Button variant="tertiary" size="sm" onClick={clearAllFlags}>
                <Trash2 size={14} aria-hidden="true" /> Clear all
              </Button>
            </div>
          </div>
          <ul className="flags-list">
            {flagList.map((f) => (
              <li key={f.id} className="flag-item">
                <div className="flag-item-main">
                  <Pill variant="neutral">{f.id}</Pill>
                  <Pill variant="accent">{REASON_LABEL[f.reason] || f.reason}</Pill>
                  {f.question && <span className="flag-item-q">{f.question}</span>}
                </div>
                <Button variant="tertiary" size="sm" onClick={() => clearFlag(f.id)} aria-label={`Remove flag for ${f.id}`}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <h3 className="setup-group-label">Light or dark</h3>

      <div className="looks-modes chip-row wrap" role="group" aria-label="Light or dark">
        {MODES.map(({ id, label, Glyph }) => {
          const on = id === null ? followsSystem : !followsSystem && mode === id;
          return (
            <button key={label} type="button" className="filter-chip" aria-pressed={on} onClick={() => setMode(id)}>
              <Glyph size={16} strokeWidth={1.75} aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>

      <h3 className="setup-group-label">Look</h3>
      <div className="looks-grid">
        {LOOKS.map((l) => (
          <button
            key={l.id}
            type="button"
            className="look-tile"
            aria-pressed={look === l.id}
            onClick={() => setLook(l.id)}
          >
            <div className="look-preview" data-look={l.id} data-mode={mode} aria-hidden="true">
              <div className="wordmark">
                <span className="wordmark-dot" />
                <span className="wordmark-text">Know-It-All</span>
              </div>
              <div className="hub-section-head" data-section="geo">
                <h2>Geography</h2>
              </div>
              <div className="look-preview-row">
                <div className="hub-card" data-section="geo">
                  <span className="hub-icon"><Flag size={20} strokeWidth={1.75} /></span>
                  <span className="hub-title">Flags</span>
                  <span className="hub-record">12 played · best 90%</span>
                </div>
                <div className="hub-card" data-section="pop">
                  <span className="hub-icon"><Film size={20} strokeWidth={1.75} /></span>
                  <span className="hub-title">Films by year</span>
                  <span className="hub-record">best 8 of 10</span>
                </div>
              </div>
              <div className="answer-row" data-state="got">
                <span className="answer-row-lead">B</span>
                <span className="answer-row-main">Canberra</span>
                <Check size={18} className="icon-right" />
              </div>
              <div className="look-preview-actions" data-section="weekend">
                <span className="btn btn-primary">Play today's five</span>
                <span className="pill pill-accent">3 day streak</span>
              </div>
            </div>
            <span className="look-caption">
              <span className="look-name">
                {l.name}
                {look === l.id && <span className="pill pill-accent">Wearing</span>}
              </span>
              <span className="look-blurb">{l.blurb}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
