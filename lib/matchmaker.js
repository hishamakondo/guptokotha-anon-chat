'use strict';

const crypto = require('node:crypto');

const MAX_MESSAGE_LENGTH = 1000;
const MAX_TAGS = 5;
const MAX_TAG_LENGTH = 24;
const RATE_LIMIT_WINDOW_MS = 5000;
const RATE_LIMIT_MAX_MSGS = 12;
const DEFAULT_INTEREST_FALLBACK_MS = 4000;
const REPORT_THRESHOLD = 3;
const COOLDOWN_DURATION_MS = 60_000;

/**
 * Normalize an array of interest tags to unique, lowercase, trimmed strings.
 * @param {unknown} rawTags
 * @returns {string[]}
 */
function normalizeInterests(rawTags) {
  if (!Array.isArray(rawTags)) return [];
  const seen = new Set();
  const result = [];
  for (const item of rawTags) {
    if (typeof item !== 'string') continue;
    const cleaned = item.trim().toLowerCase().slice(0, MAX_TAG_LENGTH);
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    result.push(cleaned);
    if (result.length >= MAX_TAGS) break;
  }
  return result;
}

/**
 * Find shared interests between two normalized interest lists.
 * @param {string[]} a
 * @param {string[]} b
 * @returns {string[]}
 */
function getCommonInterests(a, b) {
  if (!a.length || !b.length) return [];
  const setB = new Set(b);
  return a.filter((tag) => setB.has(tag));
}

/**
 * Ephemeral in-memory anonymous matchmaking engine.
 * Stores no identities, IPs, or chat history.
 */
class Matchmaker {
  /**
   * @param {object} [options]
   * @param {number} [options.interestFallbackMs]
   * @param {(count: number) => void} [options.onOnlineCountChange]
   */
  constructor(options = {}) {
    this.interestFallbackMs =
      typeof options.interestFallbackMs === 'number'
        ? options.interestFallbackMs
        : DEFAULT_INTEREST_FALLBACK_MS;
    this.onOnlineCountChange = options.onOnlineCountChange || (() => {});

    /** @type {Map<string, object>} */
    this.clients = new Map();
    /** @type {string[]} */
    this.waitingQueue = [];
  }

  /**
   * Register a newly connected anonymous client.
   * @param {(payload: object) => void} sendFn
   * @returns {string} ephemeral clientId
   */
  addClient(sendFn) {
    const id = crypto.randomUUID();
    this.clients.set(id, {
      id,
      state: 'idle',
      partnerId: null,
      lastPartnerId: null,
      interests: [],
      allowRandomFallback: true,
      waitingSince: null,
      fallbackReady: false,
      fallbackTimer: null,
      blockedIds: new Set(),
      reportedBy: new Set(),
      cooldownUntil: 0,
      msgTimestamps: [],
      send: sendFn,
    });
    this._emitOnlineCount();
    return id;
  }

  /**
   * Remove a disconnected client and notify any active partner.
   * @param {string} clientId
   */
  removeClient(clientId) {
    const client = this.clients.get(clientId);
    if (!client) return;

    this._clearFallbackTimer(client);
    this._removeFromQueue(clientId);

    if (client.state === 'chatting' && client.partnerId) {
      this._breakPair(clientId, 'partner_disconnected');
    }

    this.clients.delete(clientId);
    this._emitOnlineCount();
  }

  /**
   * Start searching for an anonymous partner.
   * @param {string} clientId
   * @param {object} [prefs]
   * @param {string[]} [prefs.interests]
   * @param {boolean} [prefs.allowRandomFallback]
   */
  startSearch(clientId, prefs = {}) {
    const client = this.clients.get(clientId);
    if (!client) return;

    const now = Date.now();
    if (client.cooldownUntil > now) {
      const waitSeconds = Math.ceil((client.cooldownUntil - now) / 1000);
      client.send({
        type: 'error',
        code: 'COOLDOWN',
        waitSeconds,
      });
      return;
    }

    // Cleanly leave any existing chat or queue slot first.
    if (client.state === 'chatting' && client.partnerId) {
      this._breakPair(clientId, 'partner_disconnected');
    }
    this._clearFallbackTimer(client);
    this._removeFromQueue(clientId);

    client.interests = normalizeInterests(prefs.interests);
    client.allowRandomFallback = prefs.allowRandomFallback !== false;
    client.state = 'waiting';
    client.waitingSince = now;
    client.fallbackReady = client.interests.length === 0;

    // Attempt immediate match before queueing.
    if (this._tryMatchClient(client)) {
      return;
    }

    this.waitingQueue.push(clientId);
    client.send({
      type: 'searching',
      interests: client.interests,
      waitingForInterest: client.interests.length > 0 && !client.fallbackReady,
    });

    // If user entered interests and accepts fallback, schedule random fallback.
    if (client.interests.length > 0 && client.allowRandomFallback) {
      client.fallbackTimer = setTimeout(() => {
        client.fallbackTimer = null;
        if (client.state !== 'waiting') return;
        client.fallbackReady = true;
        if (!this._tryMatchClient(client)) {
          client.send({
            type: 'searching',
            interests: client.interests,
            waitingForInterest: false,
            fallbackActive: true,
          });
        }
      }, this.interestFallbackMs);
      if (typeof client.fallbackTimer.unref === 'function') {
        client.fallbackTimer.unref();
      }
    }
  }

  /**
   * Stop waiting or leave the current chat.
   * @param {string} clientId
   */
  stopChat(clientId) {
    const client = this.clients.get(clientId);
    if (!client) return;

    this._clearFallbackTimer(client);
    this._removeFromQueue(clientId);

    if (client.state === 'chatting' && client.partnerId) {
      this._breakPair(clientId, 'partner_disconnected');
    }

    client.state = 'idle';
    client.waitingSince = null;
    client.send({ type: 'stopped' });
  }

  /**
   * Forward a sanitized text message from client to their paired stranger.
   * @param {string} clientId
   * @param {string} rawText
   * @param {string} [clientMsgId]
   * @returns {boolean}
   */
  sendMessage(clientId, rawText, clientMsgId) {
    const client = this.clients.get(clientId);
    if (!client || client.state !== 'chatting' || !client.partnerId) {
      return false;
    }

    if (typeof rawText !== 'string') return false;
    const text = rawText.trim();
    if (!text) return false;
    if (text.length > MAX_MESSAGE_LENGTH) {
      client.send({
        type: 'error',
        code: 'MESSAGE_TOO_LONG',
        maxLength: MAX_MESSAGE_LENGTH,
      });
      return false;
    }

    const now = Date.now();
    client.msgTimestamps = client.msgTimestamps.filter(
      (ts) => now - ts < RATE_LIMIT_WINDOW_MS
    );
    if (client.msgTimestamps.length >= RATE_LIMIT_MAX_MSGS) {
      client.send({
        type: 'error',
        code: 'RATE_LIMIT',
      });
      return false;
    }
    client.msgTimestamps.push(now);

    const partner = this.clients.get(client.partnerId);
    if (!partner || partner.state !== 'chatting') {
      return false;
    }

    const messageId = crypto.randomUUID();
    partner.send({
      type: 'message',
      id: messageId,
      text,
      timestamp: now,
    });
    client.send({
      type: 'message_ack',
      id: messageId,
      clientMsgId: typeof clientMsgId === 'string' ? clientMsgId : null,
      timestamp: now,
    });
    return true;
  }

  /**
   * Relay typing status to the active partner.
   * @param {string} clientId
   * @param {boolean} isTyping
   */
  sendTyping(clientId, isTyping) {
    const client = this.clients.get(clientId);
    if (!client || client.state !== 'chatting' || !client.partnerId) return;

    const partner = this.clients.get(client.partnerId);
    if (!partner || partner.state !== 'chatting') return;

    partner.send({
      type: 'typing',
      isTyping: Boolean(isTyping),
    });
  }

  /**
   * Report current or immediate-past partner, block re-matching, and end chat.
   * @param {string} clientId
   */
  reportPartner(clientId) {
    const client = this.clients.get(clientId);
    if (!client) return;

    const targetId = client.partnerId || client.lastPartnerId;
    if (client.state === 'chatting' && client.partnerId) {
      this._breakPair(clientId, 'partner_disconnected');
    } else if (client.state === 'waiting') {
      this._clearFallbackTimer(client);
      this._removeFromQueue(clientId);
      client.state = 'idle';
    }

    if (targetId) {
      client.blockedIds.add(targetId);
      const target = this.clients.get(targetId);
      if (target) {
        target.blockedIds.add(clientId);
        target.reportedBy.add(clientId);
        if (target.reportedBy.size >= REPORT_THRESHOLD) {
          target.cooldownUntil = Date.now() + COOLDOWN_DURATION_MS;
          if (target.state === 'chatting') {
            this._breakPair(targetId, 'partner_disconnected');
          }
          this._clearFallbackTimer(target);
          this._removeFromQueue(targetId);
          target.state = 'idle';
          target.send({
            type: 'error',
            code: 'COOLDOWN',
            waitSeconds: Math.ceil(COOLDOWN_DURATION_MS / 1000),
          });
        }
      }
    }

    client.send({ type: 'reported' });
  }

  /**
   * Return aggregate anonymous counts.
   * @returns {{ online: number, waiting: number, chatting: number }}
   */
  getStats() {
    let chatting = 0;
    for (const client of this.clients.values()) {
      if (client.state === 'chatting') chatting += 1;
    }
    return {
      online: this.clients.size,
      waiting: this.waitingQueue.length,
      chatting,
    };
  }

  /**
   * Attempt to match a waiting client with the best candidate in the queue.
   * @param {object} client
   * @returns {boolean}
   */
  _tryMatchClient(client) {
    let bestCandidate = null;
    let bestScore = -1;
    let bestCommon = [];

    for (const candidateId of this.waitingQueue) {
      if (candidateId === client.id) continue;
      const candidate = this.clients.get(candidateId);
      if (!candidate || candidate.state !== 'waiting') continue;

      if (
        client.blockedIds.has(candidate.id) ||
        candidate.blockedIds.has(client.id)
      ) {
        continue;
      }

      const common = getCommonInterests(client.interests, candidate.interests);
      const hasSharedInterest = common.length > 0;
      const bothCanRandom = client.fallbackReady && candidate.fallbackReady;

      if (!hasSharedInterest && !bothCanRandom) {
        continue;
      }

      const isRepeatPartner =
        client.lastPartnerId === candidate.id ||
        candidate.lastPartnerId === client.id;

      // Score candidates: shared interest + fresh partner > fresh random > repeat partner.
      let score = 0;
      if (hasSharedInterest) score += 100 + common.length;
      if (!isRepeatPartner) score += 10;

      if (score > bestScore) {
        bestScore = score;
        bestCandidate = candidate;
        bestCommon = common;
      }
    }

    if (!bestCandidate) return false;

    this._pairClients(client, bestCandidate, bestCommon);
    return true;
  }

  /**
   * Pair two clients into a private ephemeral chat session.
   * @param {object} a
   * @param {object} b
   * @param {string[]} commonInterests
   */
  _pairClients(a, b, commonInterests) {
    this._clearFallbackTimer(a);
    this._clearFallbackTimer(b);
    this._removeFromQueue(a.id);
    this._removeFromQueue(b.id);

    a.state = 'chatting';
    b.state = 'chatting';
    a.partnerId = b.id;
    b.partnerId = a.id;
    a.lastPartnerId = b.id;
    b.lastPartnerId = a.id;
    a.waitingSince = null;
    b.waitingSince = null;

    const payload = {
      type: 'matched',
      commonInterests,
    };

    a.send(payload);
    b.send(payload);
  }

  /**
   * Disconnect a pair when one side leaves or skips.
   * @param {string} initiatorId
   * @param {string} partnerEventType
   */
  _breakPair(initiatorId, partnerEventType) {
    const initiator = this.clients.get(initiatorId);
    if (!initiator || !initiator.partnerId) return;

    const partnerId = initiator.partnerId;
    const partner = this.clients.get(partnerId);

    initiator.partnerId = null;
    initiator.state = 'idle';

    if (partner) {
      partner.partnerId = null;
      if (partner.state === 'chatting') {
        partner.state = 'idle';
        partner.send({ type: partnerEventType });
      }
    }
  }

  /**
   * @param {object} client
   */
  _clearFallbackTimer(client) {
    if (client.fallbackTimer) {
      clearTimeout(client.fallbackTimer);
      client.fallbackTimer = null;
    }
  }

  /**
   * @param {string} clientId
   */
  _removeFromQueue(clientId) {
    const idx = this.waitingQueue.indexOf(clientId);
    if (idx !== -1) {
      this.waitingQueue.splice(idx, 1);
    }
  }

  _emitOnlineCount() {
    this.onOnlineCountChange(this.clients.size);
  }
}

module.exports = {
  Matchmaker,
  normalizeInterests,
  getCommonInterests,
  MAX_MESSAGE_LENGTH,
  MAX_TAGS,
  RATE_LIMIT_MAX_MSGS,
  RATE_LIMIT_WINDOW_MS,
};
