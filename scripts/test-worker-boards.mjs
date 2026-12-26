#!/usr/bin/env node
// Drives the real Worker (worker/index.js) against a throwaway local D1 to
// test the leaderboard endpoints end to end: nicknames, posting results,
// boards by period and scope, friends, groups, public opt-in, leaving the
// boards and deleting the account, plus the caps on sync and the hand-over.
// Runs in `npm test` with the other test files; alone: `npm run test:worker`.

import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { getPlatformProxy } from 'wrangler';
import worker from '../worker/index.js';
import { mondayOf } from '../worker/boards.js';

const ROOT = new URL('..', import.meta.url);
const dir = mkdtempSync(join(tmpdir(), 'kia-d1-'));
const { env, dispose } = await getPlatformProxy({ configPath: new URL('wrangler.toml', ROOT).pathname.replace(/^\/(\w:)/, '$1'), persist: { path: dir } });

let failures = 0;
const test = async (name, fn) => {
  try {
    await fn();
    console.log(`  ok ${name}`);
  } catch (err) {
    failures++;
    console.error(`  x ${name}\n    ${err.message}`);
  }
};

try {
  // Migrations, as wrangler applies them. Comments go first: they hold semicolons.
  for (const f of ['0001_init.sql', '0002_kv_writes.sql', '0003_boards.sql', '0004_one_daily_result.sql', '0005_handoff_source.sql', '0006_question_stats.sql']) {
    const text = readFileSync(new URL(`worker/migrations/${f}`, ROOT), 'utf8').replace(/--.*$/gm, '');
    for (const q of text.split(';').map((x) => x.trim()).filter(Boolean)) await env.DB.prepare(q).run();
  }

  const sha = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((x) => x.toString(16).padStart(2, '0')).join('');
  const people = {};
  for (const [name, given] of [['ann', 'Ann'], ['bob', 'Bob'], ['cat', null], ['dan', 'Dan']]) {
    await env.DB.prepare('INSERT INTO users (sub, email, given_name, created_at) VALUES (?, ?, ?, ?)').bind(name, `${name}@x.test`, given, Date.now()).run();
    await env.DB.prepare('INSERT INTO sessions VALUES (?, ?, ?, ?)').bind(await sha(`tok-${name}`), name, Date.now(), Date.now() + 1e10).run();
    people[name] = `tok-${name}`;
  }
  const call = async (who, method, path, body) => {
    const headers = { Origin: 'https://quiz.test', 'Content-Type': 'application/json' };
    if (who) headers.Cookie = `kia_session=${people[who]}`;
    const r = await worker.fetch(new Request(`https://quiz.test/api/${path}`, { method, headers, body: body && JSON.stringify(body) }), env, {});
    return { status: r.status, body: await r.json() };
  };
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  let n = 0;
  const post = (who, extra) => call(who, 'POST', 'results', { roundId: `round-${who}-${++n}xx`, board: 'clue-ladder:daily', day: today, date: today, score: 10, total: 20, activeMs: 60000, wallMs: 90000, ...extra });
  const board = (who, q) => call(who, 'GET', `boards?board=clue-ladder:daily&${q}`);

  await test('signed out gets 401', async () => {
    assert.equal((await call(null, 'GET', 'profile')).status, 401);
  });

  await test('profile: nickname defaults to the Google first name, or Player', async () => {
    const a = await call('ann', 'GET', 'profile');
    assert.equal(a.body.nickname, 'Ann');
    assert.equal(a.body.public, false);
    assert.match(a.body.friendCode, /^[A-Z2-9]{8}$/);
    assert.equal((await call('ann', 'GET', 'profile')).body.friendCode, a.body.friendCode, 'one friend code each');
    assert.equal((await call('cat', 'GET', 'profile')).body.nickname, 'Player');
  });

  await test('profile: nickname rules and the public switch', async () => {
    assert.equal((await call('cat', 'PUT', 'profile', { nickname: 'Cat the Great' })).body.nickname, 'Cat the Great');
    assert.equal((await call('cat', 'PUT', 'profile', { nickname: '' })).status, 400);
    assert.equal((await call('cat', 'PUT', 'profile', { nickname: '<script>' })).status, 400);
    assert.equal((await call('cat', 'PUT', 'profile', { nickname: 'x'.repeat(25) })).status, 400);
    assert.equal((await call('dan', 'PUT', 'profile', { public: true })).body.public, true);
    assert.equal((await call('dan', 'PUT', 'profile', { public: 'yes' })).status, 400);
  });

  await test('results: stored once per round id; bad input refused', async () => {
    // On a board of its own, so Ann's daily on the shared board is still to come.
    const r = await post('ann', { roundId: 'fixed-round-1', board: 'solo:daily' });
    assert.equal(r.body.stored, true);
    assert.equal((await post('ann', { roundId: 'fixed-round-1', board: 'solo:daily', score: 20 })).body.stored, false, 'a second post of the same round changes nothing');
    assert.equal((await post('ann', { roundId: 'bad id' })).status, 400);
    assert.equal((await post('ann', { date: '2001-01-01' })).status, 400, 'a date far from today');
    assert.equal((await post('ann', { activeMs: 5000, wallMs: 1000 })).status, 400, 'wall time shorter than active time');
    assert.equal((await post('ann', { score: -1 })).status, 400);
    assert.equal((await post('ann', { day: null, score: 21, total: 20 })).status, 400, 'a score above the maximum');
    assert.equal((await post('ann', { day: null, score: 20, total: 20 })).body.stored, true, 'full marks is fine');
    assert.equal((await post('ann', { day: null, score: 7, total: null })).body.stored, true, 'no maximum given');
    assert.equal((await post('ann', { board: 'x'.repeat(130) })).status, 400);
    assert.equal((await post('ann', { roundId: ['abcdefghij'] })).status, 400, 'a non-string is a 400, not a 500');
  });

  await test('results: an earlier day played today is marked late', async () => {
    const r = await post('bob', { day: yesterday, score: 20 });
    assert.equal(r.body.late, true);
  });

  await test('friends board: only you until you add someone', async () => {
    const rows = (await board('bob', `period=day:${today}&scope=friends`)).body.rows;
    assert.deepEqual(rows.map((r) => r.nickname), []);
    assert.equal((await post('bob', { score: 15, activeMs: 40000 })).body.stored, true);
    // Today's round again (after a Reset, or on another device): a new round
    // id, a better score, and it still does not count.
    assert.equal((await post('bob', { score: 19, activeMs: 20000 })).body.stored, false, 'one result per person, board and day');
    const mine = (await board('bob', `period=day:${today}&scope=friends`)).body.rows;
    assert.equal(mine.length, 1);
    assert.deepEqual([mine[0].score, mine[0].ms, mine[0].me], [15, 40000, true], 'the first finish stands');
    // Rounds that are not a daily keep every play; the board shows the best.
    await post('bob', { board: 'flags', day: null, score: 3 });
    await post('bob', { board: 'flags', day: null, score: 9 });
    const free = (await call('bob', 'GET', 'boards?board=flags&period=all&scope=me')).body.rows;
    assert.deepEqual(free.map((r) => r.score), [9]);
  });

  await test('migration 0004 keeps the first of any replays stored before it', async () => {
    const sql = readFileSync(new URL('worker/migrations/0004_one_daily_result.sql', ROOT), 'utf8').replace(/--.*$/gm, '').split(';').map((x) => x.trim()).filter(Boolean);
    await env.DB.prepare('DROP INDEX results_one_per_day').run();
    const row = (id, score, at) => env.DB.prepare("INSERT INTO results VALUES ('dan', ?, 'old:daily', '2026-01-01', 0, '2025-12-29', ?, 20, 1000, 1000, ?)").bind(id, score, at).run();
    await row('replay-later', 20, 2000);
    await row('first-finish', 5, 1000);
    for (const q of sql) await env.DB.prepare(q).run();
    const kept = await env.DB.prepare("SELECT round_id FROM results WHERE sub = 'dan' AND board = 'old:daily'").all();
    assert.deepEqual(kept.results.map((r) => r.round_id), ['first-finish']);
    await env.DB.prepare("DELETE FROM results WHERE board = 'old:daily'").run();
  });

  await test('friends: joining a friend code links both ways; score then time', async () => {
    const annCode = (await call('ann', 'GET', 'profile')).body.friendCode;
    const preview = await call('bob', 'GET', `invites/${annCode}`);
    assert.deepEqual([preview.body.kind, preview.body.name, preview.body.joined], ['friend', 'Ann', false]);
    assert.equal((await call('ann', 'POST', `invites/${annCode}/join`)).status, 400, 'not your own code');
    assert.equal((await call('bob', 'POST', `invites/${annCode}/join`)).body.joined, true);
    await post('ann', { score: 15, activeMs: 30000 });
    for (const who of ['ann', 'bob']) {
      const rows = (await board(who, `period=day:${today}&scope=friends`)).body.rows;
      assert.deepEqual(rows.map((r) => [r.nickname, r.score, r.ms]), [['Ann', 15, 30000], ['Bob', 15, 40000]], who);
    }
    const friends = (await call('ann', 'GET', 'invites')).body.friends;
    assert.deepEqual(friends.map((f) => f.nickname), ['Bob']);
    assert.deepEqual(Object.keys(friends[0]).sort(), ['id', 'nickname'], 'a friend is a nickname and a handle, never their code');
    // Cat is no one's friend: sees only herself.
    assert.equal((await board('cat', `period=day:${today}&scope=friends`)).body.rows.length, 0);
  });

  await test('periods: day, week, all; late rows on that day\'s board', async () => {
    const day = (await board('bob', `period=day:${yesterday}&scope=friends`)).body.rows;
    assert.deepEqual(day.map((r) => [r.nickname, r.late]), [['Bob', true]]);
    assert.equal((await board('bob', `period=week:${mondayOf(today)}&scope=friends`)).body.rows.length, 2);
    assert.equal((await board('bob', 'period=all&scope=friends')).body.rows[0].score, 20);
    const tuesday = new Date(Date.parse(`${mondayOf(today)}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
    assert.equal((await board('bob', `period=week:${tuesday}&scope=friends`)).status, 400, 'a week must start on a Monday');
    assert.equal(mondayOf('2026-11-26'), '2026-11-23');
    assert.equal(mondayOf('2026-11-23'), '2026-11-23');
    assert.equal((await board('bob', 'period=week:2026-13-45&scope=friends')).status, 400, 'a malformed week is a 400');
  });

  await test('groups: create, join, see the board, outsiders refused', async () => {
    const g = await call('cat', 'POST', 'invites', { name: 'Pub quiz' });
    assert.match(g.body.code, /^[A-Z2-9]{8}$/);
    assert.equal((await call('dan', 'GET', `invites/${g.body.code}`)).body.name, 'Pub quiz');
    assert.equal((await board('ann', `period=all&scope=group:${g.body.code}`)).status, 403);
    await call('ann', 'POST', `invites/${g.body.code}/join`);
    await post('cat', { score: 5 });
    const rows = (await board('ann', `period=all&scope=group:${g.body.code}`)).body.rows;
    assert.deepEqual(rows.map((r) => r.nickname), ['Ann', 'Cat the Great']);
    assert.equal((await call('ann', 'GET', 'invites')).body.groups[0].people, 2);
    await call('ann', 'DELETE', `invites/${g.body.code}`);
    assert.equal((await board('ann', `period=all&scope=group:${g.body.code}`)).status, 403, 'left the group');
  });

  await test('public: only people who opted in, ranked by time that never pauses', async () => {
    await post('dan', { score: 15, activeMs: 10000, wallMs: 99000 });
    const rows = (await board('ann', `period=day:${today}&scope=public`)).body;
    assert.equal(rows.time, 'wall');
    assert.deepEqual(rows.rows.map((r) => [r.nickname, r.ms]), [['Dan', 99000]]);
  });

  await test('unfriend works both ways, and they cannot rejoin through your code', async () => {
    const annCode = (await call('ann', 'GET', 'profile')).body.friendCode;
    const bobAsAnnSeesHim = (await call('ann', 'GET', 'invites')).body.friends[0].id;
    const annAsBobSeesHer = (await call('bob', 'GET', 'invites')).body.friends[0].id;
    assert.match(bobAsAnnSeesHim, /^[a-f0-9]{20}$/);
    assert.notEqual(bobAsAnnSeesHim, annAsBobSeesHer);
    // Ann's handle for Bob means nothing in anyone else's hands.
    assert.deepEqual((await call('cat', 'DELETE', `friends/${bobAsAnnSeesHim}`)).body, { ok: true });
    assert.equal((await call('ann', 'GET', 'invites')).body.friends.length, 1);
    await call('ann', 'DELETE', `friends/${bobAsAnnSeesHim}`);
    assert.equal((await call('ann', 'GET', 'invites')).body.friends.length, 0);
    assert.equal((await call('bob', 'GET', 'invites')).body.friends.length, 0);
    assert.equal((await call('bob', 'POST', `invites/${annCode}/join`)).status, 403);
    // Removing a handle that is no friend of yours, or leaving a code you
    // have nothing to do with, answers the same as a real one and blocks no one.
    assert.deepEqual((await call('bob', 'DELETE', `friends/${'0'.repeat(20)}`)).body, { ok: true });
    const catCode = (await call('cat', 'GET', 'profile')).body.friendCode;
    for (const c of [catCode, 'ZZZZZZZZ']) assert.deepEqual((await call('bob', 'DELETE', `invites/${c}`)).body, { ok: true });
    assert.equal((await env.DB.prepare("SELECT COUNT(*) AS n FROM blocks WHERE owner = 'bob'").first()).n, 0);
  });

  await test('unfriend when you were the one who joined their code', async () => {
    const danCode = (await call('dan', 'GET', 'profile')).body.friendCode;
    await call('bob', 'POST', `invites/${danCode}/join`);
    const dan = (await call('bob', 'GET', 'invites')).body.friends.find((f) => f.nickname === 'Dan');
    await call('bob', 'DELETE', `friends/${dan.id}`);
    assert.equal((await call('dan', 'GET', 'invites')).body.friends.length, 0);
    assert.equal((await env.DB.prepare("SELECT COUNT(*) AS n FROM blocks WHERE owner = 'bob' AND blocked = 'dan'").first()).n, 1);
    await env.DB.prepare("DELETE FROM blocks WHERE owner = 'bob'").run();
  });

  await test('a new friend code: the old one stops working, friends stay', async () => {
    const dan = (await call('dan', 'GET', 'profile')).body.friendCode;
    await call('cat', 'POST', `invites/${dan}/join`);
    const fresh = (await call('dan', 'POST', 'profile/friend-code')).body.friendCode;
    assert.notEqual(fresh, dan);
    assert.equal((await call('cat', 'GET', `invites/${dan}`)).status, 404);
    assert.deepEqual((await call('dan', 'GET', 'invites')).body.friends.map((f) => f.nickname), ['Cat the Great']);
    assert.equal((await call('dan', 'GET', 'profile')).body.friendCode, fresh);
  });

  await test('guessing codes is capped at 30 tries an hour', async () => {
    let last;
    for (let i = 0; i < 31; i++) last = await call('cat', 'GET', 'invites/ZZZZZZZZ');
    assert.equal(last.status, 429);
    // Thirty at once cannot slip past the cap either.
    const burst = await Promise.all(Array.from({ length: 40 }, () => call('dan', 'GET', 'invites/ZZZZZZZZ')));
    assert.ok(burst.filter((r) => r.status === 404).length <= 30, 'no more than 30 tries counted');
  });

  const key = (name) => `sqt_v4_${name}`;
  const put = (who, keys) => call(who, 'PUT', 'sync', { keys: Object.fromEntries(Object.entries(keys).map(([k, value]) => [key(k), { value, updatedAt: Date.now() }])) });
  const count = async (table, who, col = 'sub') => (await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ${col} = ?`).bind(who).first()).n;

  await test('remove me from the leaderboards: board data goes, synced progress stays', async () => {
    await put('ann', { stats: '{"streak":3}' });
    assert.ok((await count('results', 'ann')) > 0);
    assert.deepEqual((await call('ann', 'DELETE', 'profile')).body, { ok: true });
    for (const t of ['results', 'profiles', 'members']) assert.equal(await count(t, 'ann'), 0, t);
    assert.equal(await count('invites', 'ann', 'owner'), 0);
    assert.equal(await count('kv', 'ann'), 1, 'progress is untouched');
    assert.equal(await count('users', 'ann'), 1);
    // Ann's block on Bob went with her; Bob leaving would not lift a block on him.
    await env.DB.prepare("INSERT INTO blocks VALUES ('cat', 'bob')").run();
    await call('bob', 'DELETE', 'profile');
    assert.equal((await env.DB.prepare("SELECT COUNT(*) AS n FROM blocks WHERE owner = 'cat' AND blocked = 'bob'").first()).n, 1);
    await call('cat', 'DELETE', 'profile');
    assert.equal((await call('cat', 'GET', 'invites/ZZZZZZZZ')).status, 429, 'leaving does not reset the tries cap');
    assert.equal((await call('ann', 'DELETE', 'sync')).status, 404, 'the old delete-everything route is gone');
  });

  await test('delete my account: everything goes, every device is signed out', async () => {
    await post('ann', { score: 1 });
    await env.DB.prepare('INSERT INTO sessions VALUES (?, ?, ?, ?)').bind(await sha('tok-ann-phone'), 'ann', Date.now(), Date.now() + 1e10).run();
    assert.equal((await call(null, 'DELETE', 'account')).status, 401);
    const r = await worker.fetch(new Request('https://quiz.test/api/account', { method: 'DELETE', headers: { Origin: 'https://quiz.test', Cookie: 'kia_session=tok-ann' } }), env, {});
    assert.equal(r.status, 200);
    assert.match(r.headers.get('Set-Cookie'), /kia_session=; .*Max-Age=0/);
    for (const t of ['kv', 'kv_writes', 'results', 'profiles', 'members', 'sessions', 'users']) assert.equal(await count(t, 'ann'), 0, t);
    assert.equal((await call('ann', 'GET', 'profile')).status, 401);
    assert.equal(await count('users', 'bob'), 1, 'nobody else is touched');
  });

  await test('sync: an account cannot grow without limit', async () => {
    const many = (from, n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`junk_${from + i}`, 'x']));
    assert.equal((await put('bob', many(0, 300))).status, 200);
    assert.equal((await put('bob', many(300, 300))).status, 200);
    assert.equal((await put('bob', many(600, 1))).status, 413, 'key 601');
    assert.equal((await put('bob', { junk_0: 'y', junk_1: null })).status, 200, 'rewriting and deleting still work at the cap');
    // Pushes sent at once cannot each see room and all land.
    const burst = await Promise.all([0, 1, 2, 3].map((i) => put('cat', many(i * 250, 250))));
    assert.deepEqual(burst.map((r) => r.status).sort(), [200, 200, 413, 413]);
    assert.equal(await count('kv', 'cat'), 500, 'a refused push stores none of its keys');
    const big = 'x'.repeat(450 * 1024);
    for (let i = 0; i < 9; i++) assert.equal((await put('dan', { [`big_${i}`]: big })).status, 200, `big ${i}`);
    assert.equal((await put('dan', { big_9: big })).status, 413, 'past 4 MB');
    assert.equal((await put('dan', { big_0: 'small' })).status, 200, 'shrinking still works at the cap');
  });

  await test('the session cookie is re-issued when the session is extended', async () => {
    const get = (who) => worker.fetch(new Request('https://quiz.test/api/me', { headers: { Cookie: `kia_session=tok-${who}` } }), env, {});
    assert.equal((await get('bob')).headers.get('Set-Cookie'), null, 'a fresh session is left alone');
    await env.DB.prepare('UPDATE sessions SET expires_at = ? WHERE sub = ?').bind(Date.now() + 10 * 86_400_000, 'bob').run();
    assert.match((await get('bob')).headers.get('Set-Cookie'), /kia_session=tok-bob; .*Max-Age=15552000/);
    assert.equal((await get('bob')).headers.get('Set-Cookie'), null, 'and only once');
  });

  await test('hand-over: small parcels, a few per sender, and only so many waiting', async () => {
    const hand = (snapshot, { origin = 'https://peteowen1.github.io', ip = '203.0.113.1' } = {}) =>
      worker.fetch(new Request('https://quiz.test/api/handoff', { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json', 'CF-Connecting-IP': ip }, body: JSON.stringify({ snapshot }) }), env, {});
    const small = { [key('stats')]: '{"streak":2}' };
    assert.equal((await hand(small, { origin: 'https://elsewhere.test' })).status, 403);
    const ok = await hand(small);
    assert.equal(ok.status, 200);
    const { id } = await ok.json();
    assert.deepEqual((await call(null, 'POST', `handoff/${id}`)).body.snapshot, small);
    assert.equal((await hand({ [key('stats')]: 'x'.repeat(201 * 1024) })).status, 400, 'a parcel over 200 KB');
    for (let i = 0; i < 4; i++) assert.equal((await hand(small)).status, 200);
    assert.equal((await hand(small)).status, 429, 'a sixth from one sender');
    assert.equal((await hand(small, { ip: '203.0.113.2' })).status, 200, 'which does not shut anyone else out');
    const stored = await env.DB.prepare('SELECT src FROM handoffs LIMIT 1').first();
    assert.match(stored.src, /^[a-f0-9]{64}$/, 'the sender is kept as a hash, not an address');
    await env.DB.prepare(
      `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 494)
       INSERT INTO handoffs (id, payload, expires_at, src) SELECT 'filler-' || i, '{}', ?1, 'other-' || i FROM n`
    ).bind(Date.now() + 60_000).run();
    assert.equal((await hand(small, { ip: '203.0.113.3' })).status, 429, '500 already waiting');
    await env.DB.prepare('UPDATE handoffs SET expires_at = 1').run();
    assert.equal((await hand(small)).status, 200, 'expired parcels make room');
  });

  await test('weekly community stats: aggregates anonymous hit rates per week and question', async () => {
    const post = (body) => call(null, 'POST', 'weekly-stats', body);
    const get = (w) => call(null, 'GET', `weekly-stats?week=${w}`);
    assert.equal((await get('bad-date')).status, 400);
    assert.equal((await post({ week: '2026-12-26', results: [] })).status, 400);
    const r1 = await post({ week: '2026-12-26', results: [{ id: 'aus_1', ok: true }, { id: 'geo_2', ok: false }] });
    assert.equal(r1.status, 200);
    assert.deepEqual(r1.body.stats.aus_1, { plays: 1, correct: 1, pct: 100 });
    assert.deepEqual(r1.body.stats.geo_2, { plays: 1, correct: 0, pct: 0 });
    await post({ week: '2026-12-26', results: [{ id: 'aus_1', ok: false }, { id: 'geo_2', ok: false }] });
    const r2 = await get('2026-12-26');
    assert.equal(r2.status, 200);
    assert.deepEqual(r2.body.stats.aus_1, { plays: 2, correct: 1, pct: 50 });
    assert.deepEqual(r2.body.stats.geo_2, { plays: 2, correct: 0, pct: 0 });
  });
} finally {
  await dispose();
  rmSync(dir, { recursive: true, force: true });
}

if (failures) {
  console.error(`${failures} failed`);
  process.exit(1);
}
console.log('Worker board tests OK.');
