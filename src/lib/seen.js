// Which questions have ever been asked, for "Questions seen" on the Progress
// page. The recent list (App.jsx RECENT_MEMORY) forgets after 350; this never
// does. One bit per question, so the whole bank is about 1 KB in storage
// however much is played: { art: 'base64', sci: 'base64' }, keyed by the id's
// prefix, with bit n set for id `prefix_n`. Pure, so sync can merge it.

const ID = /^([a-z]+)_(\d+)$/;
// Far above any real id; stops a made-up id growing the store.
const MAX_N = 20000;

function decode(b64) {
  if (typeof b64 !== 'string') return new Uint8Array(0);
  try {
    return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  } catch {
    return new Uint8Array(0);
  }
}
const encode = (bytes) => btoa(String.fromCharCode(...bytes));
const own = (map, k) => (map && Object.hasOwn(map, k) ? map[k] : undefined);

/** `seen` with `ids` marked. Returns the same object when nothing is new. */
export function addSeen(seen, ids) {
  const open = {};
  let changed = false;
  for (const id of ids || []) {
    const m = ID.exec(id);
    if (!m || Number(m[2]) > MAX_N) continue;
    const [, p] = m;
    const n = Number(m[2]);
    let bytes = open[p] || decode(own(seen, p));
    if (bytes.length <= n >> 3) {
      const grown = new Uint8Array((n >> 3) + 1);
      grown.set(bytes);
      bytes = grown;
    }
    open[p] = bytes;
    if (bytes[n >> 3] & (1 << (n & 7))) continue;
    bytes[n >> 3] |= 1 << (n & 7);
    changed = true;
  }
  if (!changed) return seen || {};
  const out = { ...seen };
  for (const [p, bytes] of Object.entries(open)) out[p] = encode(bytes);
  return out;
}

/** Is `id` marked in `seen`? */
export function hasSeen(seen, id) {
  const m = ID.exec(id);
  if (!m) return false;
  const n = Number(m[2]);
  const bytes = decode(own(seen, m[1]));
  return (n >> 3) < bytes.length && Boolean(bytes[n >> 3] & (1 << (n & 7)));
}

/** How many questions are marked. */
export function countSeen(seen) {
  let n = 0;
  for (const b64 of Object.values(seen || {})) {
    for (let byte of decode(b64)) for (; byte; byte &= byte - 1) n++;
  }
  return n;
}

/** Two devices' copies: a question either has seen counts as seen. */
export function mergeSeen(a, b) {
  const out = {};
  for (const p of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) {
    const x = decode(own(a, p));
    const y = decode(own(b, p));
    const bytes = new Uint8Array(Math.max(x.length, y.length));
    bytes.set(x);
    y.forEach((v, i) => {
      bytes[i] |= v;
    });
    out[p] = encode(bytes);
  }
  return out;
}

/** A stored or imported copy with anything that is not a readable entry dropped. */
export function coerceSeen(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [p, b64] of Object.entries(raw)) {
    if (/^[a-z]+$/.test(p) && typeof b64 === 'string' && b64.length < 4000 && decode(b64).length) out[p] = b64;
  }
  return out;
}
