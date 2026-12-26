// Anonymous per-question Community % for The Saturday Paper (backed by D1 via
// /api/weekly-stats). Fails silently when offline or on local Vite preview.

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function fetchWeeklyStats(weekKey) {
  if (!DATE_RE.test(String(weekKey || ''))) return {};
  try {
    const res = await fetch(`/api/weekly-stats?week=${encodeURIComponent(weekKey)}`, {
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) return {};
    const data = await res.json();
    return data && typeof data.stats === 'object' && data.stats ? data.stats : {};
  } catch {
    return {};
  }
}

export async function submitWeeklyStats(weekKey, answers = []) {
  if (!DATE_RE.test(String(weekKey || '')) || !Array.isArray(answers) || !answers.length) return null;
  try {
    const res = await fetch('/api/weekly-stats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        week: weekKey,
        results: answers.slice(0, 30).map((a) => ({ id: a.id, ok: Boolean(a.isCorrect) }))
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data && typeof data.stats === 'object' ? data.stats : null;
  } catch {
    return null;
  }
}
