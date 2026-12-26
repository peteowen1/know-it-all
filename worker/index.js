// The Know-It-All server: serves the built app and a small JSON API under /api.
//
// Static files come from `dist/` via Workers static assets; this code runs only
// for /api/* (see run_worker_first in wrangler.toml).
//
// Login is a cookie on the same site as the app, HttpOnly so page scripts can
// never read it, SameSite=Lax so another site cannot make a logged-in request
// that changes anything. Writes additionally check the Origin header.

import { verifyGoogleIdToken } from './google.js';
import { GOOGLE_CLIENT_ID, OLD_HOST } from '../src/lib/syncConfig.js';
import { isSyncedKey } from '../src/lib/syncCore.js';
import {
  profileGet, profilePut, resultPost, boardGet, invitesGet, groupCreate,
  invitePreview, inviteJoin, inviteLeave, friendRemove, friendCodeReset, deleteBoardData
} from './boards.js';

const COOKIE = 'kia_session';
const SESSION_DAYS = 180;
const DAY_MS = 86_400_000;
const MAX_BODY = 512 * 1024;
const MAX_KEYS = 300;
// What one account may hold. The app writes about 50 keys, and one push is
// already capped at MAX_BODY, so real play sits far below both; without them
// a signed-in script could fill the database a key at a time.
const MAX_ACCOUNT_KEYS = 600;
const MAX_ACCOUNT_CHARS = 4 * 1024 * 1024;
// How long the write history behind lost-reply detection is kept.
const WRITES_KEEP_MS = 60 * 24 * 60 * 60 * 1000;
const WRITES_KEEP_PER_KEY = 20;
const HANDOFF_MINUTES = 15;
// The hand-over takes parcels from anyone (see handoffCreate), so it is kept
// small: a parcel well above a real player's progress is refused, one sender
// may have only a few waiting to be collected (a real move makes one), and
// the total waiting is bounded so many senders together cannot fill the
// database.
const MAX_HANDOFF_BODY = 200 * 1024;
const MAX_HANDOFFS_PER_SENDER = 5;
const MAX_HANDOFFS_WAITING = 500;
const OLD_ORIGIN = `https://${OLD_HOST}`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    try {
      return await route(request, env, url);
    } catch (err) {
      console.error('API error', url.pathname, err);
      return json({ error: 'Something went wrong on the server.' }, 500);
    }
  }
};

async function route(request, env, url) {
  const { pathname } = url;
  const method = request.method;

  // The one endpoint the old github.io copy calls, cross-site. Nothing else
  // gets CORS headers, so no other site can read any other response.
  if (pathname === '/api/handoff' && (method === 'POST' || method === 'OPTIONS')) {
    return handoffCreate(request, env);
  }

  if (method !== 'GET' && !sameOrigin(request, url, env)) {
    return json({ error: 'Cross-site request refused.' }, 403);
  }

  if (pathname === '/api/auth/google' && method === 'POST') return signIn(request, env);
  if (pathname === '/api/auth/signout' && method === 'POST') return signOut(request, env);
  if (pathname.startsWith('/api/handoff/') && method === 'POST') return handoffTake(env, pathname.slice(13));
  if (pathname === '/api/weekly-stats' && method === 'GET') return weeklyStatsGet(env, url.searchParams.get('week'));
  if (pathname === '/api/weekly-stats' && method === 'POST') return weeklyStatsPost(request, env);

  const session = await sessionUser(request, env);
  const res = await signedInRoute(request, env, url, session?.sub || null);
  // The cookie's own lifetime moves on with the session's, or the browser
  // would drop it 180 days after sign-in however often the person plays.
  if (session?.renewed && !res.headers.has('Set-Cookie')) {
    res.headers.set('Set-Cookie', cookie(session.token, SESSION_DAYS * 86_400));
  }
  return res;
}

async function signedInRoute(request, env, url, sub) {
  const { pathname } = url;
  const method = request.method;
  if (pathname === '/api/me' && method === 'GET') {
    if (!sub) return json({ signedIn: false });
    const user = await env.DB.prepare('SELECT email FROM users WHERE sub = ?').bind(sub).first();
    return json({ signedIn: true, email: user?.email || null });
  }
  if (pathname === '/api/sync') {
    if (!sub) return json({ error: 'Signed out.' }, 401);
    if (method === 'GET') return syncGet(env, sub);
    if (method === 'PUT') return syncPut(request, env, sub);
  }
  if (pathname === '/api/account' && method === 'DELETE') {
    if (!sub) return json({ error: 'Signed out.' }, 401);
    // Delete my account: synced progress, the leaderboard side, every session
    // (so every device is signed out) and the account row with the email.
    // A block someone else put on this person stays (worker/boards.js).
    await env.DB.batch([
      env.DB.prepare('DELETE FROM kv WHERE sub = ?').bind(sub),
      env.DB.prepare('DELETE FROM kv_writes WHERE sub = ?').bind(sub),
      ...deleteBoardData(env, sub),
      env.DB.prepare('DELETE FROM sessions WHERE sub = ?').bind(sub),
      env.DB.prepare('DELETE FROM users WHERE sub = ?').bind(sub)
    ]);
    return json({ ok: true }, 200, { 'Set-Cookie': cookie('', 0) });
  }
  if (/^\/api\/(profile|results|boards|invites|friends)(\/|$)/.test(pathname)) {
    if (!sub) return json({ error: 'Signed out.' }, 401);
    return reply(await boardsRoute(request, env, url, sub));
  }
  return json({ error: 'Not found.' }, 404);
}

/** Leaderboard endpoints (worker/boards.js). Each handler returns { body } or { status, error }. */
async function boardsRoute(request, env, url, sub) {
  const { pathname } = url;
  const method = request.method;
  if (pathname === '/api/profile' && method === 'GET') return { body: await profileGet(env, sub) };
  if (pathname === '/api/profile' && method === 'PUT') return profilePut(env, sub, await readJson(request));
  if (pathname === '/api/profile' && method === 'DELETE') {
    // Remove me from the leaderboards: nickname, results, friends, groups.
    // Synced progress is untouched.
    await env.DB.batch(deleteBoardData(env, sub));
    return { body: { ok: true } };
  }
  if (pathname === '/api/profile/friend-code' && method === 'POST') return friendCodeReset(env, sub);
  if (pathname === '/api/results' && method === 'POST') return resultPost(env, sub, await readJson(request));
  if (pathname === '/api/boards' && method === 'GET') return boardGet(env, sub, url.searchParams);
  if (pathname === '/api/invites' && method === 'GET') return invitesGet(env, sub);
  if (pathname === '/api/invites' && method === 'POST') return groupCreate(env, sub, await readJson(request));
  const invite = pathname.match(/^\/api\/invites\/([A-Z0-9]+)(\/join)?$/);
  if (invite && !invite[2] && method === 'GET') return invitePreview(env, sub, invite[1]);
  if (invite && invite[2] && method === 'POST') return inviteJoin(env, sub, invite[1]);
  if (invite && !invite[2] && method === 'DELETE') return inviteLeave(env, sub, invite[1]);
  const friend = pathname.match(/^\/api\/friends\/([a-f0-9]+)$/);
  if (friend && method === 'DELETE') return friendRemove(env, sub, friend[1]);
  return { status: 404, error: 'Not found.' };
}

function reply(r) {
  return r.error ? json({ error: r.error }, r.status || 400) : json(r.body);
}

// ------------------------------------------------------------------ auth

async function signIn(request, env) {
  const body = await readJson(request);
  const claims = await verifyGoogleIdToken(body?.credential, GOOGLE_CLIENT_ID);
  if (!claims) return json({ error: 'Google sign-in could not be verified.' }, 401);

  const now = Date.now();
  const token = randomId(32);
  const existing = await env.DB.prepare('SELECT 1 AS x FROM kv WHERE sub = ? LIMIT 1').bind(claims.sub).first();
  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO users (sub, email, given_name, created_at, last_seen_at) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(sub) DO UPDATE SET email = excluded.email, given_name = excluded.given_name, last_seen_at = excluded.last_seen_at`
    ).bind(claims.sub, claims.email || null, typeof claims.given_name === 'string' ? claims.given_name.slice(0, 60) : null, now, now),
    env.DB.prepare('INSERT INTO sessions (token_hash, sub, created_at, expires_at) VALUES (?, ?, ?, ?)')
      .bind(await sha256(token), claims.sub, now, now + SESSION_DAYS * DAY_MS),
    env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now)
  ]);
  return json(
    { email: claims.email || null, hasData: Boolean(existing) },
    200,
    { 'Set-Cookie': cookie(token, SESSION_DAYS * 86_400) }
  );
}

async function signOut(request, env) {
  const token = readCookie(request);
  if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(token)).run();
  return json({ ok: true }, 200, { 'Set-Cookie': cookie('', 0) });
}

async function sessionUser(request, env) {
  const token = readCookie(request);
  if (!token) return null;
  const hash = await sha256(token);
  const row = await env.DB.prepare('SELECT sub, expires_at FROM sessions WHERE token_hash = ?').bind(hash).first();
  if (!row || row.expires_at < Date.now()) return null;
  // Sliding expiry: anyone who plays at least every six months never gets
  // logged out. Refreshed only when half-used, so most requests skip the write.
  const renewed = row.expires_at - Date.now() < (SESSION_DAYS / 2) * DAY_MS;
  if (renewed) {
    await env.DB.prepare('UPDATE sessions SET expires_at = ? WHERE token_hash = ?')
      .bind(Date.now() + SESSION_DAYS * DAY_MS, hash).run();
  }
  return { sub: row.sub, token, renewed };
}

// ------------------------------------------------------------------ sync

async function syncGet(env, sub) {
  const { results } = await env.DB.prepare('SELECT key, value, updated_at FROM kv WHERE sub = ?').bind(sub).all();
  const keys = {};
  for (const r of results) keys[r.key] = { value: r.value, updatedAt: r.updated_at };
  return json({ keys, now: Date.now() });
}

async function syncPut(request, env, sub) {
  const body = await readJson(request);
  // readJson returns null for an oversized or unparseable body. That must be
  // an error, not "nothing to sync": the client would otherwise mark data the
  // server never stored as safely synced.
  if (!body || typeof body.keys !== 'object' || body.keys === null) {
    return json({ error: 'Body too large or not readable.' }, 413);
  }
  const entries = Object.entries(body.keys);
  if (!entries.length) return json({ received: 0, stored: {}, conflicts: {} });
  if (entries.length > MAX_KEYS) return json({ error: 'Too many keys.' }, 413);

  const now = Date.now();
  const stmts = [];
  const checked = [];
  for (const [key, entry] of entries) {
    const value = entry?.value;
    const t = Number(entry?.updatedAt);
    const hasBase = entry && 'base' in entry;
    const base = Number(entry?.base);
    const wid = entry?.wid;
    const badWid = wid !== undefined && !(typeof wid === 'string' && /^[A-Za-z0-9_-]{8,40}$/.test(wid));
    if (!isSyncedKey(key) || !(value === null || typeof value === 'string') || !Number.isFinite(t) || (hasBase && !Number.isFinite(base)) || badWid) {
      return json({ error: `Bad entry for ${String(key).slice(0, 40)}.` }, 400);
    }
    // A device whose clock runs fast would otherwise win every clash for as
    // long as it stays fast. Nothing may claim to be newer than the server's now.
    const updatedAt = Math.min(t, now);
    if (hasBase) {
      // Written only on top of the copy this device last saw (`base` is that
      // copy's updated_at, 0 for none). Otherwise another device got there
      // first: the write is refused and the device merges and retries, rather
      // than a tab left open overwriting newer progress with its older copy.
      // The stored time is always past the row it replaces, so other devices
      // see the write as newer even when this device's clock is behind.
      checked.push(key);
      stmts.push(
        env.DB.prepare(
          `INSERT INTO kv (sub, key, value, updated_at) VALUES (?1, ?2, ?3, ?4)
           ON CONFLICT(sub, key) DO UPDATE SET value = excluded.value, updated_at = MAX(excluded.updated_at, kv.updated_at + 1)
           WHERE kv.updated_at = ?5
           RETURNING updated_at`
        ).bind(sub, key, value, updatedAt, base)
      );
    } else {
      // An older copy of the app that sends no base: newest time wins, as before.
      stmts.push(
        env.DB.prepare(
          `INSERT INTO kv (sub, key, value, updated_at) VALUES (?, ?, ?, ?)
           ON CONFLICT(sub, key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
           WHERE excluded.updated_at > kv.updated_at`
        ).bind(sub, key, value, updatedAt)
      );
    }
  }
  // The account's size is checked inside the same transaction as the writes
  // (a batch is one transaction): the last statement fails when the account
  // has ended up over a cap, which undoes every write in the batch. Checking
  // before writing would let pushes sent at once each see room and all land.
  // An account already over a cap (none should be) may still shrink.
  const size = await env.DB.prepare('SELECT COUNT(*) AS n, COALESCE(SUM(LENGTH(value)), 0) AS chars FROM kv WHERE sub = ?').bind(sub).first();
  stmts.push(
    env.DB.prepare(
      `SELECT CASE WHEN (SELECT COUNT(*) FROM kv WHERE sub = ?1) > ?2
         OR (SELECT COALESCE(SUM(LENGTH(value)), 0) FROM kv WHERE sub = ?1) > ?3
       THEN abs(-9223372036854775808) END`
    ).bind(sub, Math.max(MAX_ACCOUNT_KEYS, size.n), Math.max(MAX_ACCOUNT_CHARS, size.chars))
  );
  let results;
  try {
    results = await env.DB.batch(stmts);
  } catch (err) {
    // abs() of the smallest integer is SQLite's "integer overflow" error:
    // the one way a plain statement can stop a transaction.
    if (!/integer overflow/i.test(String(err?.message || err))) throw err;
    return json({ error: 'This account is holding too much to store more.' }, 413);
  }
  stmts.pop();

  const stored = {};
  const refused = [];
  const history = [env.DB.prepare('DELETE FROM kv_writes WHERE sub = ? AND updated_at < ?').bind(sub, now - WRITES_KEEP_MS)];
  let i = 0;
  for (const [key, entry] of entries) {
    const r = results[i++];
    if (!(entry && 'base' in entry)) continue;
    const row = r?.results?.[0];
    if (!row) {
      refused.push(key);
      continue;
    }
    stored[key] = row.updated_at;
    if (entry.wid) {
      history.push(
        env.DB.prepare('INSERT OR REPLACE INTO kv_writes (sub, key, wid, updated_at) VALUES (?, ?, ?, ?)')
          .bind(sub, key, entry.wid, row.updated_at),
        // Only the newest few per key matter (a lost reply is followed by a
        // handful of writes at most), so the history cannot grow without bound.
        env.DB.prepare(
          `DELETE FROM kv_writes WHERE sub = ?1 AND key = ?2 AND wid NOT IN
             (SELECT wid FROM kv_writes WHERE sub = ?1 AND key = ?2 ORDER BY updated_at DESC LIMIT ?3)`
        ).bind(sub, key, WRITES_KEEP_PER_KEY)
      );
    }
  }
  await env.DB.batch(history);

  // The copies that won, so the device can merge its changes into them, with
  // the ids of every write since the copy the device built on: if one is its
  // own (a reply it never got), the winning copy already holds those plays.
  // One read per refused key: an IN list of many keys could pass D1's limit
  // on bound values, and reading the whole account would cost more than needed.
  const conflicts = {};
  if (refused.length) {
    const reads = refused.flatMap((key) => [
      env.DB.prepare('SELECT value, updated_at FROM kv WHERE sub = ? AND key = ?').bind(sub, key),
      env.DB.prepare('SELECT wid FROM kv_writes WHERE sub = ? AND key = ? AND updated_at > ? ORDER BY updated_at DESC LIMIT ?')
        .bind(sub, key, Number(body.keys[key].base), WRITES_KEEP_PER_KEY)
    ]);
    const out = await env.DB.batch(reads);
    refused.forEach((key, j) => {
      const row = out[2 * j]?.results?.[0];
      if (row) conflicts[key] = { value: row.value, updatedAt: row.updated_at, wids: (out[2 * j + 1]?.results || []).map((w) => w.wid) };
    });
  }
  // `received` is how many were sent, for older copies of the app; newer ones
  // read `stored` and `conflicts`. Without a base, an older copy loses silently.
  return json({ received: stmts.length, now, stored, conflicts });
}

// ------------------------------------------------------------------ handoff

// The old github.io copy cannot read this site's storage (browsers keep each
// site's storage separate), so it posts its progress here, then redirects to
// the new address with the parcel id in the URL fragment.
async function handoffCreate(request, env) {
  const origin = request.headers.get('Origin');
  const cors = origin === OLD_ORIGIN
    ? { 'Access-Control-Allow-Origin': OLD_ORIGIN, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' }
    : {};
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (origin !== OLD_ORIGIN) return json({ error: 'Not allowed.' }, 403);

  const body = await readJson(request, MAX_HANDOFF_BODY);
  const snapshot = body?.snapshot;
  if (!snapshot || typeof snapshot !== 'object') return json({ error: 'Nothing to hand over.' }, 400, cors);
  const clean = {};
  for (const [k, v] of Object.entries(snapshot)) if (isSyncedKey(k) && typeof v === 'string') clean[k] = v;

  const id = randomId(18);
  const now = Date.now();
  // Counted and stored in one statement, so parcels sent at once cannot all
  // see room under the cap.
  const src = await sha256(`handoff:${request.headers.get('CF-Connecting-IP') || 'unknown'}`);
  const [, put] = await env.DB.batch([
    env.DB.prepare('DELETE FROM handoffs WHERE expires_at < ?').bind(now),
    env.DB.prepare(
      `INSERT INTO handoffs (id, payload, expires_at, src) SELECT ?1, ?2, ?3, ?4
       WHERE (SELECT COUNT(*) FROM handoffs WHERE expires_at >= ?5 AND src = ?4) < ?6
         AND (SELECT COUNT(*) FROM handoffs WHERE expires_at >= ?5) < ?7`
    ).bind(id, JSON.stringify(clean), now + HANDOFF_MINUTES * 60_000, src, now, MAX_HANDOFFS_PER_SENDER, MAX_HANDOFFS_WAITING)
  ]);
  if (!put.meta.changes) return json({ error: 'Too many hand-overs right now. Try again in a few minutes.' }, 429, cors);
  return json({ id }, 200, cors);
}

// Readable until it expires rather than deleted on first read: if the new
// site fails to store it (network drop, full storage), reloading the page
// retries against the same id. The new site records which ids it has merged,
// so a retry never merges the same parcel twice.
async function handoffTake(env, id) {
  if (!/^[A-Za-z0-9_-]{10,40}$/.test(id)) return json({ error: 'Not found.' }, 404);
  const row = await env.DB.prepare('SELECT payload FROM handoffs WHERE id = ? AND expires_at >= ?')
    .bind(id, Date.now()).first();
  if (!row) return json({ error: 'That hand-over has expired or was already used.' }, 404);
  return json({ snapshot: JSON.parse(row.payload) });
}

// ------------------------------------------------------------ weekly stats

const WEEK_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
const Q_ID_RE = /^[A-Za-z0-9_-]{2,48}$/;

async function readWeeklyStatsMap(env, weekKey) {
  const { results } = await env.DB.prepare(
    'SELECT q_id, plays, correct FROM weekly_question_stats WHERE week_key = ?'
  ).bind(weekKey).all();
  const stats = {};
  for (const r of results) {
    stats[r.q_id] = {
      plays: r.plays,
      correct: r.correct,
      pct: r.plays ? Math.round((r.correct / r.plays) * 100) : 0
    };
  }
  return stats;
}

async function weeklyStatsGet(env, week) {
  if (!WEEK_KEY_RE.test(String(week || ''))) return json({ error: 'Invalid week key.' }, 400);
  return json({ week, stats: await readWeeklyStatsMap(env, week) });
}

async function weeklyStatsPost(request, env) {
  const body = await readJson(request, 16 * 1024);
  const week = body?.week;
  const list = body?.results;
  if (!WEEK_KEY_RE.test(String(week || '')) || !Array.isArray(list) || !list.length || list.length > 30) {
    return json({ error: 'Bad weekly stats payload.' }, 400);
  }
  const seen = new Set();
  const stmts = [];
  for (const item of list) {
    const id = item?.id;
    if (typeof id !== 'string' || !Q_ID_RE.test(id) || seen.has(id)) continue;
    seen.add(id);
    const ok = item?.ok ? 1 : 0;
    stmts.push(
      env.DB.prepare(
        `INSERT INTO weekly_question_stats (week_key, q_id, plays, correct) VALUES (?1, ?2, 1, ?3)
         ON CONFLICT(week_key, q_id) DO UPDATE SET plays = plays + 1, correct = correct + excluded.correct`
      ).bind(week, id, ok)
    );
  }
  if (!stmts.length) return json({ error: 'No valid question ids.' }, 400);
  await env.DB.batch(stmts);
  return json({ week, stats: await readWeeklyStatsMap(env, week) });
}

// ------------------------------------------------------------------ helpers

function sameOrigin(request, url, env) {
  const origin = request.headers.get('Origin');
  if (!origin) return false;
  if (origin === url.origin) return true;
  // Local development only: `.dev.vars` sets this, production never does.
  return (env.DEV_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean).includes(origin);
}

async function readJson(request, max = MAX_BODY) {
  const len = Number(request.headers.get('Content-Length') || 0);
  if (len > max) return null;
  const text = await request.text();
  if (text.length > max) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers }
  });
}

function cookie(value, maxAge) {
  return `${COOKIE}=${value}; Path=/api; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
}

function readCookie(request) {
  const raw = request.headers.get('Cookie') || '';
  const m = raw.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  return m ? m[1] : null;
}

function randomId(bytes) {
  const b = crypto.getRandomValues(new Uint8Array(bytes));
  return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function sha256(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
