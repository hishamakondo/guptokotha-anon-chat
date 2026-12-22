'use strict';

(() => {
  const I18N = {
    bn: {
      brandName: 'গুপ্তকথা',
      brandTag: 'পরিচয়হীন চ্যাট',
      onlineLabel: 'জন অনলাইনে',
      shareBtn: 'শেয়ার',
      shareTitle: 'গুপ্তকথা — পরিচয়হীন অচেনা চ্যাট',
      shareText: 'কোনো নাম বা লগইন ছাড়াই অপরিচিতের সাথে সরাসরি মেসেজ চ্যাট করুন!',
      shareCopied: 'ওয়েবসাইটের লিংক কপি হয়েছে! এখন বন্ধুদের সাথে শেয়ার করুন।',
      shareFailed: 'লিংক কপি করা যায়নি, ব্রাউজারের অ্যাড্রেসবার থেকে কপি করুন।',
      heroBadge: '১০০% পরিচয়হীন ও নিরাপদ মেসেজ চ্যাট',
      heroTitle: 'অপরিচিত মানুষের সাথে কথা বলুন,\nকোনো পরিচয় প্রকাশ না করেই',
      heroDesc:
        'যেকোনো সময় আসুন এবং মুহূর্তেই একজন অচেনা মানুষের সাথে সরাসরি মেসেজে আড্ডা শুরু করুন। কোনো নাম, লগইন বা একাউন্টের প্রয়োজন নেই — কারো পরিচয় কখনোই প্রকাশ পায় না।',
      interestsTitle: 'আগ্রহের বিষয় (ঐচ্ছিক)',
      interestsHint: 'সর্বোচ্চ ৫টি বিষয় যোগ করতে পারেন',
      interestPlaceholder: 'যেমন: আড্ডা, গান, প্রযুক্তি... (লিখে Enter চাপুন)',
      fallbackLabel: 'আগ্রহ না মিললে ৪ সেকেন্ড পর যেকোনো অপরিচিতের সাথে যুক্ত করুন',
      startChatBtn: 'অপরিচিতের সাথে চ্যাট শুরু করুন',
      pillar1Title: 'সম্পূর্ণ পরিচয় গোপন',
      pillar1Desc: 'নাম, ইমেইল, ফোন নম্বর বা লগইন ছাড়াই সরাসরি কথা বলুন।',
      pillar2Title: 'কোনো মেসেজ সেভ হয় না',
      pillar2Desc: 'চ্যাট বন্ধ করলেই সব বার্তা তাৎক্ষণিক মুছে যায়, কোনো ডাটাবেসে থাকে না।',
      pillar3Title: 'যেকোনো সময়, এক ক্লিকে',
      pillar3Desc: '২৪ ঘণ্টা যেকোনো সময় এসে এক ক্লিকে নতুন অপরিচিতের সাথে যুক্ত হোন।',
      reportBtn: 'রিপোর্ট',
      homeBtn: 'বের হন',
      searchingMsg: 'একজন অপরিচিত বন্ধুকে খোঁজা হচ্ছে...',
      searchingInterestMsg: 'একই আগ্রহের কাউকে খোঁজা হচ্ছে...',
      forceRandomBtn: 'যেকোনো কারো সাথে এখনই খুঁজুন',
      cancelBtn: 'বাতিল করুন',
      typingText: 'অপরিচিত লিখছেন...',
      icebreakerTitle: 'কথা শুরু করতে পারেন:',
      disconnectedBanner: 'চ্যাটটি শেষ হয়েছে। নতুন কারো সাথে কথা বলতে চান?',
      findNewBtn: 'নতুন অপরিচিত খুঁজুন',
      backLobbyBtn: 'হোমে ফিরুন',
      nextBtn: 'নতুন',
      nextConfirmBtn: 'নিশ্চিত?',
      messagePlaceholder: 'এখানে মেসেজ লিখুন... (Enter পাঠাতে)',
      statusSearchingTitle: 'অপরিচিত খোঁজা হচ্ছে...',
      statusSearchingSub: 'একটু অপেক্ষা করুন, কাউকে যুক্ত করা হচ্ছে',
      statusConnectedTitle: 'অপরিচিতের সাথে যুক্ত',
      statusConnectedSub: 'আপনাদের পরিচয় সম্পূর্ণ গোপন রয়েছে',
      statusDisconnectedTitle: 'সংযোগ বিচ্ছিন্ন হয়েছে',
      statusDisconnectedSub: 'নতুন অপরিচিতের সাথে কথা বলতে নিচে চাপুন',
      matchedNotice: 'অপরিচিত একজন যুক্ত হয়েছেন! ভদ্রভাবে কথোপকথন শুরু করুন।',
      safetyNotice: 'নিরাপত্তার স্বার্থে নিজের নাম, ফোন নম্বর, পাসওয়ার্ড বা ঠিকানা শেয়ার করবেন না।',
      partnerLeftNotice: 'অপরিচিত ব্যক্তি চ্যাট ছেড়ে চলে গেছেন।',
      youLeftNotice: 'আপনি চ্যাটটি শেষ করেছেন।',
      reportedNotice: 'রিপোর্ট সম্পন্ন হয়েছে। এই সেশনের সাথে আপনাকে আর যুক্ত করা হবে না।',
      meLabel: 'আপনি',
      strangerLabel: 'অপরিচিত',
      matchedBadgePrefix: 'মিলেছে: ',
      rateLimitErr: 'একটু ধীরে মেসেজ পাঠান।',
      tooLongErr: 'মেসেজটি ১০০০ অক্ষরের বেশি হতে পারবে না।',
      cooldownErr: 'অতিরিক্ত রিপোর্টের কারণে সাময়িক বিরতি চলছে। কিছুক্ষণ পর চেষ্টা করুন।',
      wsLostErr: 'সার্ভারের সাথে সংযোগ বিচ্ছিন্ন হয়েছে, পুনরায় যুক্ত হচ্ছে...',
      icebreakers: [
        'হ্যালো! কেমন আছেন?',
        'আজকের দিনটা কেমন কাটছে?',
        'আপনার পছন্দের কোনো বই বা গান কী?',
      ],
    },
    en: {
      brandName: 'GuptoKotha',
      brandTag: 'Anonymous Chat',
      onlineLabel: 'online',
      shareBtn: 'Share',
      shareTitle: 'GuptoKotha — Anonymous Stranger Chat',
      shareText: 'Chat 1-on-1 with a stranger anytime without revealing your identity!',
      shareCopied: 'Link copied! Share it to invite more people.',
      shareFailed: 'Could not copy link automatically. Please copy from address bar.',
      heroBadge: '100% Anonymous & Private Text Chat',
      heroTitle: 'Talk with a stranger anytime,\nwithout revealing your identity',
      heroDesc:
        'Drop in anytime and start a live 1-on-1 text conversation with someone new. No signup, no login, no history stored — nobody’s identity is ever exposed.',
      interestsTitle: 'Interests (Optional)',
      interestsHint: 'Add up to 5 topics',
      interestPlaceholder: 'e.g. coding, music, books... (press Enter)',
      fallbackLabel: 'Match with anyone after 4s if no shared topic is found',
      startChatBtn: 'Start Chatting with a Stranger',
      pillar1Title: 'Zero Identity Needed',
      pillar1Desc: 'No name, email, phone number, or account required.',
      pillar2Title: 'Nothing Saved',
      pillar2Desc: 'All messages vanish when the chat ends. Nothing hits disk.',
      pillar3Title: 'Anytime, One Click',
      pillar3Desc: 'Visit anytime and switch to a new stranger in one tap.',
      reportBtn: 'Report',
      homeBtn: 'Leave',
      searchingMsg: 'Looking for an anonymous stranger...',
      searchingInterestMsg: 'Searching for someone with matching interests...',
      forceRandomBtn: 'Match with anyone now',
      cancelBtn: 'Cancel',
      typingText: 'Stranger is typing...',
      icebreakerTitle: 'Break the ice:',
      disconnectedBanner: 'This chat has ended. Ready to meet someone new?',
      findNewBtn: 'Find New Stranger',
      backLobbyBtn: 'Back Home',
      nextBtn: 'Next',
      nextConfirmBtn: 'Sure?',
      messagePlaceholder: 'Type a message... (Enter to send)',
      statusSearchingTitle: 'Finding a stranger...',
      statusSearchingSub: 'Hang tight, pairing you anonymously',
      statusConnectedTitle: 'Connected with Stranger',
      statusConnectedSub: 'Both identities are completely hidden',
      statusDisconnectedTitle: 'Chat Disconnected',
      statusDisconnectedSub: 'Start a fresh chat below anytime',
      matchedNotice: 'You are now connected with a stranger. Say hello!',
      safetyNotice: 'Stay safe: never share your real name, phone number, or personal address.',
      partnerLeftNotice: 'The stranger has disconnected.',
      youLeftNotice: 'You ended the chat.',
      reportedNotice: 'Report recorded. You will not be matched with this session again.',
      meLabel: 'You',
      strangerLabel: 'Stranger',
      matchedBadgePrefix: 'Matched: ',
      rateLimitErr: 'You are sending messages too fast.',
      tooLongErr: 'Messages cannot exceed 1000 characters.',
      cooldownErr: 'Temporarily paused due to multiple reports. Please try later.',
      wsLostErr: 'Connection lost, reconnecting...',
      icebreakers: [
        'Hey there! How is your day going?',
        'What kind of music or books do you enjoy?',
        'Where does your curiosity take you lately?',
      ],
    },
  };

  // DOM References
  const lobbyView = document.getElementById('lobby-view');
  const chatView = document.getElementById('chat-view');
  const onlineCountEl = document.getElementById('online-count');
  const brandHomeBtn = document.getElementById('brand-home-btn');
  const shareSiteBtn = document.getElementById('share-site-btn');
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  const soundOnIcon = document.getElementById('sound-on-icon');
  const soundOffIcon = document.getElementById('sound-off-icon');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeSunIcon = document.getElementById('theme-sun-icon');
  const themeMoonIcon = document.getElementById('theme-moon-icon');
  const langToggleBtn = document.getElementById('lang-toggle-btn');

  const selectedTagsEl = document.getElementById('selected-tags');
  const interestInput = document.getElementById('interest-input');
  const suggestedTagsEl = document.getElementById('suggested-tags');
  const fallbackCheckbox = document.getElementById('fallback-checkbox');
  const startChatBtn = document.getElementById('start-chat-btn');
  const connectionWarning = document.getElementById('connection-warning');

  const statusDot = document.getElementById('status-dot');
  const chatStatusTitle = document.getElementById('chat-status-title');
  const chatStatusSubtitle = document.getElementById('chat-status-subtitle');
  const matchedInterestsBadge = document.getElementById('matched-interests-badge');
  const reportBtn = document.getElementById('report-btn');
  const leaveHomeBtn = document.getElementById('leave-home-btn');
  const chatMessages = document.getElementById('chat-messages');

  const searchingBanner = document.getElementById('searching-banner');
  const searchingBannerText = document.getElementById('searching-banner-text');
  const forceRandomBtn = document.getElementById('force-random-btn');
  const cancelSearchBtn = document.getElementById('cancel-search-btn');

  const typingIndicator = document.getElementById('typing-indicator');
  const icebreakersBar = document.getElementById('icebreakers-bar');
  const icebreakerChips = document.getElementById('icebreaker-chips');
  const disconnectedBar = document.getElementById('disconnected-bar');
  const findNewBtn = document.getElementById('find-new-btn');
  const backLobbyBtn = document.getElementById('back-lobby-btn');

  const chatForm = document.getElementById('chat-form');
  const nextBtn = document.getElementById('next-btn');
  const nextBtnLabel = document.getElementById('next-btn-label');
  const emojiToggleBtn = document.getElementById('emoji-toggle-btn');
  const emojiPopover = document.getElementById('emoji-popover');
  const messageInput = document.getElementById('message-input');
  const charCounter = document.getElementById('char-counter');
  const sendBtn = document.getElementById('send-btn');
  const toastEl = document.getElementById('toast');

  // State
  let lang = localStorage.getItem('gk_lang') === 'en' ? 'en' : 'bn';
  let theme = localStorage.getItem('gk_theme') === 'light' ? 'light' : 'dark';
  let soundEnabled = localStorage.getItem('gk_sound') !== 'off';
  let interests = [];
  let appPhase = 'lobby'; // 'lobby' | 'searching' | 'chatting' | 'disconnected'
  let confirmNextTimer = null;
  let isConfirmingNext = false;
  let typingTimeout = null;
  let isCurrentlyTyping = false;
  let toastTimer = null;
  let ws = null;
  let reconnectTimer = null;
  let audioCtx = null;
  const pendingMessages = new Map();

  function t(key) {
    return I18N[lang][key] || key;
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gk_theme', theme);
    themeSunIcon.classList.toggle('hidden', theme === 'light');
    themeMoonIcon.classList.toggle('hidden', theme !== 'light');
  }

  function applySoundUI() {
    soundOnIcon.classList.toggle('hidden', !soundEnabled);
    soundOffIcon.classList.toggle('hidden', soundEnabled);
    localStorage.setItem('gk_sound', soundEnabled ? 'on' : 'off');
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    langToggleBtn.textContent = lang === 'bn' ? 'EN' : 'বাংলা';
    localStorage.setItem('gk_lang', lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val.includes('\n')) {
        el.textContent = '';
        val.split('\n').forEach((part, idx) => {
          if (idx > 0) el.appendChild(document.createElement('br'));
          el.appendChild(document.createTextNode(part));
        });
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    renderIcebreakers();
    refreshChatHeaderText();
    nextBtnLabel.textContent = isConfirmingNext ? t('nextConfirmBtn') : t('nextBtn');
  }

  function playChime(kind) {
    if (!soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';

      if (kind === 'match') {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
      } else {
        osc.frequency.setValueAtTime(587.33, now);
      }

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.07, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch {
      // Ignore audio errors on restricted devices.
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 3200);
  }

  // Interests Management
  function renderTags() {
    selectedTagsEl.innerHTML = '';
    interests.forEach((tag) => {
      const pill = document.createElement('span');
      pill.className = 'tag-pill';

      const textNode = document.createTextNode(tag);
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.setAttribute('aria-label', `Remove ${tag}`);
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => removeInterest(tag));

      pill.appendChild(textNode);
      pill.appendChild(removeBtn);
      selectedTagsEl.appendChild(pill);
    });

    suggestedTagsEl.querySelectorAll('.chip-btn').forEach((btn) => {
      const tag = btn.getAttribute('data-tag').toLowerCase();
      btn.classList.toggle('active', interests.includes(tag));
    });
  }

  function addInterest(raw) {
    const cleaned = raw.trim().toLowerCase().slice(0, 24);
    if (!cleaned || interests.includes(cleaned)) return;
    if (interests.length >= 5) return;
    interests.push(cleaned);
    renderTags();
  }

  function removeInterest(tag) {
    interests = interests.filter((item) => item !== tag);
    renderTags();
  }

  // WebSocket Management
  function connectWS() {
    if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
      return;
    }

    const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(`${protocol}//${location.host}/ws`);

    ws.addEventListener('open', () => {
      connectionWarning.classList.add('hidden');
      if (appPhase === 'searching') {
        sendWS({
          type: 'find',
          interests,
          allowRandomFallback: fallbackCheckbox.checked,
        });
      }
    });

    ws.addEventListener('message', (event) => {
      let data;
      try {
        data = JSON.parse(event.data);
      } catch {
        return;
      }
      handleServerMessage(data);
    });

    ws.addEventListener('close', () => {
      if (appPhase === 'chatting') {
        appendSystemMessage(t('wsLostErr'));
        setPhase('disconnected');
      } else if (appPhase === 'lobby') {
        connectionWarning.textContent = t('wsLostErr');
        connectionWarning.classList.remove('hidden');
      }
      clearTimeout(reconnectTimer);
      reconnectTimer = setTimeout(connectWS, 1500);
    });
  }

  function sendWS(payload) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
      return true;
    }
    return false;
  }

  function handleServerMessage(data) {
    switch (data.type) {
      case 'welcome':
        if (typeof data.online === 'number') {
          onlineCountEl.textContent = String(data.online);
        }
        break;
      case 'online_count':
        onlineCountEl.textContent = String(data.count);
        break;
      case 'searching':
        setPhase('searching');
        if (data.waitingForInterest) {
          searchingBannerText.textContent = t('searchingInterestMsg');
          forceRandomBtn.classList.remove('hidden');
        } else {
          searchingBannerText.textContent = t('searchingMsg');
          forceRandomBtn.classList.add('hidden');
        }
        break;
      case 'matched':
        clearMessages();
        setPhase('chatting');
        if (Array.isArray(data.commonInterests) && data.commonInterests.length > 0) {
          matchedInterestsBadge.textContent =
            t('matchedBadgePrefix') + data.commonInterests.join(', ');
          matchedInterestsBadge.classList.remove('hidden');
        } else {
          matchedInterestsBadge.classList.add('hidden');
        }
        appendSystemMessage(t('matchedNotice'));
        appendSystemMessage(t('safetyNotice'), 'notice-safety');
        playChime('match');
        messageInput.focus();
        break;
      case 'message':
        hideTyping();
        hideIcebreakers();
        appendChatBubble('stranger', data.text, data.timestamp);
        playChime('message');
        break;
      case 'message_ack': {
        const pendingText = pendingMessages.get(data.clientMsgId);
        if (typeof pendingText === 'string') {
          pendingMessages.delete(data.clientMsgId);
          hideIcebreakers();
          appendChatBubble('me', pendingText, data.timestamp);
        }
        break;
      }
      case 'typing':
        if (appPhase === 'chatting') {
          typingIndicator.classList.toggle('hidden', !data.isTyping);
        }
        break;
      case 'partner_disconnected':
        hideTyping();
        hideIcebreakers();
        appendSystemMessage(t('partnerLeftNotice'));
        setPhase('disconnected');
        break;
      case 'reported':
        hideTyping();
        hideIcebreakers();
        appendSystemMessage(t('reportedNotice'));
        setPhase('disconnected');
        showToast(t('reportedNotice'));
        break;
      case 'stopped':
        if (appPhase !== 'lobby') {
          setPhase('lobby');
        }
        break;
      case 'error':
        if (data.code === 'RATE_LIMIT') {
          pendingMessages.clear();
          showToast(t('rateLimitErr'));
        } else if (data.code === 'MESSAGE_TOO_LONG') {
          pendingMessages.clear();
          showToast(t('tooLongErr'));
        } else if (data.code === 'COOLDOWN') {
          pendingMessages.clear();
          showToast(t('cooldownErr'));
          setPhase('lobby');
        }
        break;
      default:
        break;
    }
  }

  function refreshChatHeaderText() {
    statusDot.className = 'status-dot';
    if (appPhase === 'searching') {
      statusDot.classList.add('searching');
      chatStatusTitle.textContent = t('statusSearchingTitle');
      chatStatusSubtitle.textContent = t('statusSearchingSub');
    } else if (appPhase === 'chatting') {
      statusDot.classList.add('connected');
      chatStatusTitle.textContent = t('statusConnectedTitle');
      chatStatusSubtitle.textContent = t('statusConnectedSub');
    } else if (appPhase === 'disconnected') {
      statusDot.classList.add('disconnected');
      chatStatusTitle.textContent = t('statusDisconnectedTitle');
      chatStatusSubtitle.textContent = t('statusDisconnectedSub');
    }
  }

  function setPhase(nextPhase) {
    appPhase = nextPhase;
    resetNextConfirm();
    emojiPopover.classList.add('hidden');

    if (nextPhase === 'lobby') {
      lobbyView.classList.remove('hidden');
      chatView.classList.add('hidden');
      return;
    }

    lobbyView.classList.add('hidden');
    chatView.classList.remove('hidden');
    refreshChatHeaderText();

    searchingBanner.classList.toggle('hidden', nextPhase !== 'searching');
    chatForm.classList.toggle('hidden', nextPhase !== 'chatting');
    disconnectedBar.classList.toggle('hidden', nextPhase !== 'disconnected');
    reportBtn.classList.toggle('hidden', nextPhase === 'searching');

    if (nextPhase === 'chatting') {
      icebreakersBar.classList.remove('hidden');
    } else {
      pendingMessages.clear();
      icebreakersBar.classList.add('hidden');
      typingIndicator.classList.add('hidden');
    }
  }

  function clearMessages() {
    chatMessages.innerHTML = '';
    pendingMessages.clear();
  }

  function hideIcebreakers() {
    icebreakersBar.classList.add('hidden');
  }

  function hideTyping() {
    typingIndicator.classList.add('hidden');
  }

  function renderIcebreakers() {
    icebreakerChips.innerHTML = '';
    I18N[lang].icebreakers.forEach((phrase) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'icebreaker-chip';
      btn.textContent = phrase;
      btn.addEventListener('click', () => {
        if (appPhase !== 'chatting') return;
        sendMessageText(phrase);
      });
      icebreakerChips.appendChild(btn);
    });
  }

  function appendSystemMessage(text, extraClass = '') {
    const div = document.createElement('div');
    div.className = extraClass ? `sys-msg ${extraClass}` : 'sys-msg';
    div.textContent = text;
    chatMessages.appendChild(div);
    scrollToBottom();
  }

  function formatTime(ts) {
    const d = ts ? new Date(ts) : new Date();
    return d.toLocaleTimeString(lang === 'bn' ? 'bn-BD' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function appendChatBubble(role, text, timestamp) {
    const row = document.createElement('div');
    row.className = `msg-row ${role}`;

    const sender = document.createElement('span');
    sender.className = 'msg-sender';
    sender.textContent = role === 'me' ? t('meLabel') : t('strangerLabel');

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.textContent = text; // Strict textContent prevents XSS

    const meta = document.createElement('span');
    meta.className = 'msg-meta';
    meta.textContent = formatTime(timestamp);

    row.appendChild(sender);
    row.appendChild(bubble);
    row.appendChild(meta);
    chatMessages.appendChild(row);
    scrollToBottom();
  }

  function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function beginSearch(overrideRandom = false) {
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      connectWS();
      showToast(t('wsLostErr'));
      return;
    }

    clearMessages();
    matchedInterestsBadge.classList.add('hidden');
    setPhase('searching');

    const activeInterests = overrideRandom ? [] : interests;
    sendWS({
      type: 'find',
      interests: activeInterests,
      allowRandomFallback: overrideRandom ? true : fallbackCheckbox.checked,
    });
  }

  function sendMessageText(rawText) {
    const text = rawText.trim();
    if (!text || appPhase !== 'chatting') return;
    if (text.length > 1000) {
      showToast(t('tooLongErr'));
      return;
    }

    const clientMsgId = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    pendingMessages.set(clientMsgId, text);
    const sent = sendWS({
      type: 'message',
      text,
      clientMsgId,
    });
    if (!sent) {
      pendingMessages.delete(clientMsgId);
      return;
    }

    messageInput.value = '';
    resizeTextarea();
    updateComposerUI();

    if (isCurrentlyTyping) {
      isCurrentlyTyping = false;
      sendWS({ type: 'typing', isTyping: false });
    }
  }

  function resetNextConfirm() {
    isConfirmingNext = false;
    clearTimeout(confirmNextTimer);
    nextBtn.classList.remove('confirming');
    nextBtnLabel.textContent = t('nextBtn');
  }

  function handleNextClick() {
    if (appPhase !== 'chatting') {
      beginSearch(false);
      return;
    }

    if (!isConfirmingNext) {
      isConfirmingNext = true;
      nextBtn.classList.add('confirming');
      nextBtnLabel.textContent = t('nextConfirmBtn');
      clearTimeout(confirmNextTimer);
      confirmNextTimer = setTimeout(resetNextConfirm, 3000);
      return;
    }

    resetNextConfirm();
    beginSearch(false);
  }

  function resizeTextarea() {
    messageInput.style.height = 'auto';
    messageInput.style.height = `${Math.min(messageInput.scrollHeight, 120)}px`;
  }

  function updateComposerUI() {
    const len = messageInput.value.length;
    sendBtn.disabled = messageInput.value.trim().length === 0;
    if (len >= 800) {
      charCounter.textContent = `${len}/1000`;
      charCounter.classList.remove('hidden');
    } else {
      charCounter.classList.add('hidden');
    }
  }

  // Event Listeners
  shareSiteBtn.addEventListener('click', async () => {
    const shareUrl = window.location.origin;
    if (navigator.share) {
      try {
        await navigator.share({
          title: t('shareTitle'),
          text: t('shareText'),
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast(t('shareCopied'));
        return;
      } catch {
        // Fallback below
      }
    }

    try {
      const temp = document.createElement('input');
      temp.value = shareUrl;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      showToast(t('shareCopied'));
    } catch {
      showToast(t('shareFailed'));
    }
  });

  soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    applySoundUI();
  });

  themeToggleBtn.addEventListener('click', () => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  });

  langToggleBtn.addEventListener('click', () => {
    lang = lang === 'bn' ? 'en' : 'bn';
    applyLanguage();
  });

  brandHomeBtn.addEventListener('click', () => {
    if (appPhase !== 'lobby') {
      sendWS({ type: 'stop' });
      setPhase('lobby');
    }
  });

  interestInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addInterest(interestInput.value.replace(/,/g, ''));
      interestInput.value = '';
    } else if (e.key === 'Backspace' && !interestInput.value && interests.length) {
      interests.pop();
      renderTags();
    }
  });

  suggestedTagsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip-btn');
    if (!btn) return;
    const tag = btn.getAttribute('data-tag').toLowerCase();
    if (interests.includes(tag)) {
      removeInterest(tag);
    } else {
      addInterest(tag);
    }
  });

  startChatBtn.addEventListener('click', () => {
    if (interestInput.value.trim()) {
      addInterest(interestInput.value);
      interestInput.value = '';
    }
    beginSearch(false);
  });

  forceRandomBtn.addEventListener('click', () => {
    beginSearch(true);
  });

  cancelSearchBtn.addEventListener('click', () => {
    sendWS({ type: 'stop' });
    setPhase('lobby');
  });

  leaveHomeBtn.addEventListener('click', () => {
    sendWS({ type: 'stop' });
    setPhase('lobby');
  });

  backLobbyBtn.addEventListener('click', () => {
    setPhase('lobby');
  });

  findNewBtn.addEventListener('click', () => {
    beginSearch(false);
  });

  nextBtn.addEventListener('click', handleNextClick);

  reportBtn.addEventListener('click', () => {
    sendWS({ type: 'report' });
  });

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessageText(messageInput.value);
  });

  messageInput.addEventListener('input', () => {
    resizeTextarea();
    updateComposerUI();

    if (appPhase === 'chatting') {
      if (!isCurrentlyTyping && messageInput.value.trim().length > 0) {
        isCurrentlyTyping = true;
        sendWS({ type: 'typing', isTyping: true });
      }
      clearTimeout(typingTimeout);
      typingTimeout = setTimeout(() => {
        if (isCurrentlyTyping) {
          isCurrentlyTyping = false;
          sendWS({ type: 'typing', isTyping: false });
        }
      }, 1500);
    }
  });

  messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessageText(messageInput.value);
    }
  });

  emojiToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    emojiPopover.classList.toggle('hidden');
  });

  emojiPopover.addEventListener('click', (e) => {
    const item = e.target.closest('.emoji-item');
    if (!item) return;
    messageInput.value += item.textContent;
    resizeTextarea();
    updateComposerUI();
    emojiPopover.classList.add('hidden');
    messageInput.focus();
  });

  document.addEventListener('click', (e) => {
    if (!emojiPopover.contains(e.target) && e.target !== emojiToggleBtn) {
      emojiPopover.classList.add('hidden');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && appPhase === 'chatting') {
      handleNextClick();
    }
  });

  // Init
  applyTheme(theme);
  applySoundUI();
  applyLanguage();
  renderTags();
  connectWS();
})();
