// Subtle, zero-asset Web Audio tactile chimes (off by default; toggle in Settings).
import { getPrefs } from './prefs.js';

let ctx = null;

function audioCtx() {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function note(ac, freq, startOffset, duration, gainPeak = 0.045, type = 'sine') {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + startOffset);
  gain.gain.setValueAtTime(0.0001, ac.currentTime + startOffset);
  gain.gain.exponentialRampToValueAtTime(gainPeak, ac.currentTime + startOffset + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + startOffset + duration);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(ac.currentTime + startOffset);
  osc.stop(ac.currentTime + startOffset + duration + 0.02);
}

/** Play a subtle UI chime ('correct' | 'wrong' | 'win') if soundEffects is on. */
export function playSound(kind) {
  if (!getPrefs().soundEffects) return;
  try {
    const ac = audioCtx();
    if (!ac) return;
    if (kind === 'correct') {
      note(ac, 523.25, 0, 0.11, 0.045); // C5
      note(ac, 659.25, 0.06, 0.14, 0.045); // E5
    } else if (kind === 'wrong') {
      note(ac, 240, 0, 0.11, 0.035, 'triangle');
      note(ac, 196, 0.06, 0.13, 0.03, 'triangle');
    } else if (kind === 'win') {
      note(ac, 523.25, 0, 0.14, 0.045);
      note(ac, 659.25, 0.07, 0.16, 0.045);
      note(ac, 783.99, 0.14, 0.24, 0.05);
    }
  } catch {
    // Ignore autoplay/audio-context errors quietly.
  }
}
