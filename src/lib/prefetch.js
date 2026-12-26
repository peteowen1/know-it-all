// Softly warm up today's daily game chunks and the question bank once the
// home screen is idle, skipping metered / Save-Data mobile connections.

let started = false;

const DAILY_PREFETCHERS = [
  () => import('./quizBuilder'),
  () => import('../components/WeeklyPaper'),
  () => import('../games/fourbyfour/FourByFour'),
  () => import('../games/oddone/OddOneOut'),
  () => import('../games/clueladder/ClueLadder'),
  () => import('../games/oneword/OneWord')
];

function shouldSkip() {
  const conn = navigator?.connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  if (conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g') return true;
  return false;
}

const scheduleIdle = (fn, delay = 1200) => {
  if (typeof window === 'undefined') return;
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(fn, { timeout: delay + 2500 });
  } else {
    window.setTimeout(fn, delay);
  }
};

export function prefetchDailyBundle() {
  if (started || shouldSkip()) return;
  started = true;
  let i = 0;
  const step = () => {
    if (i >= DAILY_PREFETCHERS.length || document.visibilityState === 'hidden') return;
    const load = DAILY_PREFETCHERS[i++];
    load()
      .catch(() => {})
      .finally(() => {
        if (i < DAILY_PREFETCHERS.length) scheduleIdle(step, 400);
      });
  };
  scheduleIdle(step, 1500);
}
