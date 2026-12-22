'use strict';

const http = require('node:http');
const path = require('node:path');
const express = require('express');
const { WebSocketServer, WebSocket } = require('ws');
const { Matchmaker } = require('./lib/matchmaker');

const HEARTBEAT_INTERVAL_MS = 25_000;
const MAX_WS_PAYLOAD_BYTES = 16 * 1024;

/**
 * Create the HTTP + WebSocket server for anonymous stranger messaging.
 * @param {object} [options]
 * @param {number} [options.interestFallbackMs]
 * @param {number} [options.heartbeatIntervalMs]
 */
function createAppServer(options = {}) {
  const app = express();
  app.disable('x-powered-by');

  // Privacy-first HTTP headers (no referrer leakage, strict XSS/content protections).
  app.use((req, res, next) => {
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), interest-cohort=()'
    );
    next();
  });

  const publicDir = path.join(__dirname, 'public');
  app.use(express.static(publicDir, { maxAge: 0 }));

  const sockets = new Set();
  const matchmaker = new Matchmaker({
    interestFallbackMs: options.interestFallbackMs,
    onOnlineCountChange: (count) => {
      broadcastOnlineCount(count);
    },
  });

  function safeSend(ws, payload) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  }

  function broadcastOnlineCount(count) {
    const encoded = JSON.stringify({ type: 'online_count', count });
    for (const ws of sockets) {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(encoded);
      }
    }
  }

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, mode: 'anonymous-text-chat' });
  });

  app.get('/api/stats', (_req, res) => {
    res.json(matchmaker.getStats());
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({
    server,
    path: '/ws',
    maxPayload: MAX_WS_PAYLOAD_BYTES,
  });

  wss.on('connection', (ws) => {
    ws.isAlive = true;
    sockets.add(ws);

    const clientId = matchmaker.addClient((payload) => safeSend(ws, payload));

    safeSend(ws, {
      type: 'welcome',
      online: matchmaker.getStats().online,
    });

    ws.on('pong', () => {
      ws.isAlive = true;
    });

    ws.on('message', (raw) => {
      let msg;
      try {
        msg = JSON.parse(raw.toString('utf8'));
      } catch {
        safeSend(ws, { type: 'error', code: 'INVALID_JSON' });
        return;
      }

      if (!msg || typeof msg.type !== 'string') return;

      switch (msg.type) {
        case 'find':
          matchmaker.startSearch(clientId, {
            interests: msg.interests,
            allowRandomFallback: msg.allowRandomFallback,
          });
          break;
        case 'message':
          matchmaker.sendMessage(clientId, msg.text, msg.clientMsgId);
          break;
        case 'typing':
          matchmaker.sendTyping(clientId, Boolean(msg.isTyping));
          break;
        case 'stop':
          matchmaker.stopChat(clientId);
          break;
        case 'report':
          matchmaker.reportPartner(clientId);
          break;
        case 'ping':
          safeSend(ws, { type: 'pong' });
          break;
        default:
          break;
      }
    });

    ws.on('close', () => {
      sockets.delete(ws);
      matchmaker.removeClient(clientId);
    });

    ws.on('error', () => {
      sockets.delete(ws);
      matchmaker.removeClient(clientId);
    });
  });

  const heartbeatMs =
    typeof options.heartbeatIntervalMs === 'number'
      ? options.heartbeatIntervalMs
      : HEARTBEAT_INTERVAL_MS;

  const heartbeatTimer = setInterval(() => {
    for (const ws of wss.clients) {
      if (ws.isAlive === false) {
        ws.terminate();
        continue;
      }
      ws.isAlive = false;
      ws.ping();
    }
  }, heartbeatMs);

  if (typeof heartbeatTimer.unref === 'function') {
    heartbeatTimer.unref();
  }

  server.on('close', () => {
    clearInterval(heartbeatTimer);
    for (const ws of wss.clients) {
      ws.terminate();
    }
    wss.close();
  });

  return { app, server, wss, matchmaker };
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '0.0.0.0';
  const { server } = createAppServer();

  server.listen(port, host, () => {
    console.log(`GuptoKotha anonymous chat server listening on http://localhost:${port}`);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 2000).unref();
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

module.exports = { createAppServer };
