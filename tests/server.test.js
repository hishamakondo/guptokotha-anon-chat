'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { WebSocket } = require('ws');
const { createAppServer } = require('../server');

function connectClient(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    const messages = [];
    const waiters = [];

    ws.on('message', (raw) => {
      const parsed = JSON.parse(raw.toString('utf8'));
      const waiterIdx = waiters.findIndex((w) => w.predicate(parsed));
      if (waiterIdx !== -1) {
        const [waiter] = waiters.splice(waiterIdx, 1);
        clearTimeout(waiter.timer);
        waiter.resolve(parsed);
      } else {
        messages.push(parsed);
      }
    });

    function waitFor(predicate, timeoutMs = 3000) {
      const existingIdx = messages.findIndex(predicate);
      if (existingIdx !== -1) {
        return Promise.resolve(messages.splice(existingIdx, 1)[0]);
      }
      return new Promise((res, rej) => {
        const timer = setTimeout(() => {
          rej(new Error('Timed out waiting for WS event'));
        }, timeoutMs);
        waiters.push({ predicate, resolve: res, timer });
      });
    }

    ws.once('open', () => resolve({ ws, waitFor }));
    ws.once('error', reject);
  });
}

test('HTTP endpoints, privacy headers, and end-to-end WebSocket chat', async () => {
  const { server } = createAppServer({ heartbeatIntervalMs: 60_000 });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  const wsUrl = `ws://127.0.0.1:${port}/ws`;

  try {
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    assert.equal(healthRes.headers.get('referrer-policy'), 'no-referrer');
    assert.match(
      healthRes.headers.get('permissions-policy') || '',
      /camera=\(\), microphone=\(\)/
    );
    const healthJson = await healthRes.json();
    assert.deepEqual(healthJson, { ok: true, mode: 'anonymous-text-chat' });

    const htmlRes = await fetch(`${baseUrl}/`);
    assert.equal(htmlRes.status, 200);
    const html = await htmlRes.text();
    assert.match(html, /গুপ্তকথা/);
    assert.match(html, /id="share-site-btn"/);
    assert.match(html, /property="og:title"/);

    const c1 = await connectClient(wsUrl);
    const c2 = await connectClient(wsUrl);

    const w1 = await c1.waitFor((m) => m.type === 'welcome');
    assert.ok(w1.online >= 1);

    c1.ws.send(JSON.stringify({ type: 'find', interests: ['আড্ডা'] }));
    await c1.waitFor((m) => m.type === 'searching');

    c2.ws.send(JSON.stringify({ type: 'find', interests: ['আড্ডা'] }));

    const [m1, m2] = await Promise.all([
      c1.waitFor((m) => m.type === 'matched'),
      c2.waitFor((m) => m.type === 'matched'),
    ]);
    assert.deepEqual(m1.commonInterests, ['আড্ডা']);
    assert.deepEqual(m2.commonInterests, ['আড্ডা']);

    c1.ws.send(JSON.stringify({ type: 'typing', isTyping: true }));
    const typingEvt = await c2.waitFor((m) => m.type === 'typing');
    assert.equal(typingEvt.isTyping, true);

    c1.ws.send(
      JSON.stringify({ type: 'message', text: 'কেমন আছেন অপরিচিত?', clientMsgId: 'k1' })
    );
    const [ack, delivered] = await Promise.all([
      c1.waitFor((m) => m.type === 'message_ack'),
      c2.waitFor((m) => m.type === 'message'),
    ]);
    assert.equal(ack.clientMsgId, 'k1');
    assert.equal(delivered.text, 'কেমন আছেন অপরিচিত?');

    const statsRes = await fetch(`${baseUrl}/api/stats`);
    const stats = await statsRes.json();
    assert.equal(stats.online, 2);
    assert.equal(stats.chatting, 2);

    c1.ws.send(JSON.stringify({ type: 'stop' }));
    await Promise.all([
      c1.waitFor((m) => m.type === 'stopped'),
      c2.waitFor((m) => m.type === 'partner_disconnected'),
    ]);

    c1.ws.close();
    c2.ws.close();
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
