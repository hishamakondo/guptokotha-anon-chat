'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  Matchmaker,
  normalizeInterests,
  getCommonInterests,
  MAX_MESSAGE_LENGTH,
  RATE_LIMIT_MAX_MSGS,
} = require('../lib/matchmaker');

function createHarness(options = {}) {
  const mm = new Matchmaker({ interestFallbackMs: 60, ...options });
  const events = new Map();

  function add() {
    const inbox = [];
    const id = mm.addClient((payload) => inbox.push(payload));
    events.set(id, inbox);
    return { id, inbox };
  }

  return { mm, add, events };
}

test('normalizeInterests trims, deduplicates, lowercases, and caps at 5', () => {
  const tags = normalizeInterests([
    '  Coding ',
    'coding',
    'Music',
    'আড্ডা',
    'Books',
    'Travel',
    'Extra',
  ]);
  assert.deepEqual(tags, ['coding', 'music', 'আড্ডা', 'books', 'travel']);
  assert.deepEqual(getCommonInterests(tags, ['TRAVEL', 'books'].map((s) => s.toLowerCase())), [
    'books',
    'travel',
  ]);
});

test('pairs two anonymous strangers without exposing client IDs', () => {
  const { mm, add } = createHarness();
  const a = add();
  const b = add();

  mm.startSearch(a.id);
  assert.equal(a.inbox[0].type, 'searching');

  mm.startSearch(b.id);
  const matchA = a.inbox.find((e) => e.type === 'matched');
  const matchB = b.inbox.find((e) => e.type === 'matched');

  assert.ok(matchA);
  assert.ok(matchB);
  assert.deepEqual(matchA, { type: 'matched', commonInterests: [] });
  assert.equal(matchA.partnerId, undefined);
  assert.equal(mm.getStats().chatting, 2);
});

test('relays messages and typing, enforces length and rate limits', () => {
  const { mm, add } = createHarness();
  const a = add();
  const b = add();

  mm.startSearch(a.id);
  mm.startSearch(b.id);

  mm.sendTyping(a.id, true);
  assert.deepEqual(b.inbox.at(-1), { type: 'typing', isTyping: true });

  const ok = mm.sendMessage(a.id, 'হ্যালো কেমন আছেন?', 'c1');
  assert.equal(ok, true);
  assert.equal(b.inbox.at(-1).type, 'message');
  assert.equal(b.inbox.at(-1).text, 'হ্যালো কেমন আছেন?');
  assert.equal(a.inbox.at(-1).type, 'message_ack');
  assert.equal(a.inbox.at(-1).clientMsgId, 'c1');

  assert.equal(mm.sendMessage(a.id, '   ', 'c2'), false);

  const tooLong = 'x'.repeat(MAX_MESSAGE_LENGTH + 1);
  assert.equal(mm.sendMessage(a.id, tooLong, 'c3'), false);
  assert.equal(a.inbox.at(-1).code, 'MESSAGE_TOO_LONG');

  for (let i = 1; i < RATE_LIMIT_MAX_MSGS; i += 1) {
    assert.equal(mm.sendMessage(a.id, `msg ${i}`, `m${i}`), true);
  }
  assert.equal(mm.sendMessage(a.id, 'overflow', 'over'), false);
  assert.equal(a.inbox.at(-1).code, 'RATE_LIMIT');
});

test('prefers matching interests and falls back to random after timeout', async () => {
  const { mm, add } = createHarness({ interestFallbackMs: 50 });
  const a = add();
  const b = add();
  const c = add();

  mm.startSearch(a.id, { interests: ['গান'], allowRandomFallback: true });
  mm.startSearch(b.id, { interests: ['খেলা'], allowRandomFallback: false });
  mm.startSearch(c.id, { interests: ['গান'], allowRandomFallback: true });

  // a and c share 'গান', so they must pair immediately while b stays waiting.
  const matchA = a.inbox.find((e) => e.type === 'matched');
  const matchC = c.inbox.find((e) => e.type === 'matched');
  assert.ok(matchA && matchC);
  assert.deepEqual(matchA.commonInterests, ['গান']);
  assert.equal(b.inbox.find((e) => e.type === 'matched'), undefined);

  // d with no interests joins; b opted out of fallback so b & d must NOT match.
  const d = add();
  mm.startSearch(d.id, { interests: [], allowRandomFallback: true });
  await new Promise((r) => setTimeout(r, 80));
  assert.equal(b.inbox.find((e) => e.type === 'matched'), undefined);

  // e has interest 'ভ্রমণ' with fallback enabled; should pair with d after fallback timeout.
  const e = add();
  mm.startSearch(e.id, { interests: ['ভ্রমণ'], allowRandomFallback: true });
  await new Promise((r) => setTimeout(r, 90));
  assert.ok(d.inbox.find((item) => item.type === 'matched'));
  assert.ok(e.inbox.find((item) => item.type === 'matched'));
});

test('avoids immediately re-matching previous partner when another user is waiting', () => {
  const { mm, add } = createHarness();
  const a = add();
  const b = add();
  const c = add();

  mm.startSearch(a.id);
  mm.startSearch(b.id);
  mm.startSearch(c.id); // waiting

  // a clicks Next -> b disconnected, a must match c (not b).
  mm.startSearch(a.id);
  assert.equal(b.inbox.at(-1).type, 'partner_disconnected');

  c.inbox.length = 0;
  mm.sendMessage(a.id, 'hi new stranger', 'm1');
  assert.equal(c.inbox.at(-1).text, 'hi new stranger');
});

test('report blocks re-matching and applies cooldown after threshold', () => {
  const { mm, add } = createHarness();
  const bad = add();
  const r1 = add();
  const r2 = add();
  const r3 = add();

  mm.startSearch(bad.id);
  mm.startSearch(r1.id);
  mm.reportPartner(r1.id);
  assert.equal(r1.inbox.at(-1).type, 'reported');
  assert.equal(bad.inbox.at(-1).type, 'partner_disconnected');

  // Even when both are alone in queue, blocked pair must never re-match.
  mm.startSearch(bad.id);
  mm.startSearch(r1.id);
  assert.equal(r1.inbox.filter((e) => e.type === 'matched').length, 1);

  mm.stopChat(r1.id);
  mm.startSearch(r2.id);
  mm.reportPartner(r2.id);

  mm.startSearch(bad.id);
  mm.startSearch(r3.id);
  mm.reportPartner(r3.id);

  // bad now has 3 reports -> cooldown error on search
  assert.equal(bad.inbox.at(-1).code, 'COOLDOWN');
  mm.startSearch(bad.id);
  assert.equal(bad.inbox.at(-1).code, 'COOLDOWN');
});
