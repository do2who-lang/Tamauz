/* ==========================================================
   منصة تمايز (Tamayuz) — إدارة حالة رحلة المتدرب والعرض التفاعلي
   ========================================================== */

const STORAGE_KEY = 'tamayuz_demo_state_v1';
const THEME_KEY = 'tamayuz_theme';

const DEFAULT_STATE = {
  traineeName: 'أ. سارة العتيبي',
  username: 'sara.otaibi',
  loggedIn: true,
  preTestDone: false,
  preScore: null,
  unit1Done: true, // مكتملة مسبقاً لتسهيل معاينة الوحدة الثانية الحقيقية مباشرة
  unit2LessonsDone: [], // ['ld', 'adhd']
  unit2QuizPassed: false,
  unit2QuizScore: null,
  unit3Done: false,
  finalExamPassed: false,
  postScore: null,
  completionDate: '14 ديسمبر 2026'
};

window.Tamayuz = {
  getTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  },

  setTheme(theme, persist = true) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {}
    }
    this._syncThemeButtons(next);
    return next;
  },

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || this.getTheme();
    return this.setTheme(current === 'dark' ? 'light' : 'dark', true);
  },

  initTheme() {
    this.setTheme(this.getTheme(), false);
    if (window.matchMedia && !this._themeMediaBound) {
      this._themeMediaBound = true;
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = (e) => {
        try {
          if (localStorage.getItem(THEME_KEY)) return;
        } catch {}
        this.setTheme(e.matches ? 'dark' : 'light', false);
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  },

  _themeToggleMarkup(extraClass = '') {
    return `
      <button type="button" class="theme-toggle ${extraClass}" data-theme-toggle aria-label="تبديل الوضع الليلي" aria-pressed="false" title="الوضع الليلي">
        <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
        <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      </button>
    `;
  },

  _syncThemeButtons(theme) {
    const isDark = theme === 'dark';
    const text = isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي';
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', text);
      btn.setAttribute('title', text);
    });
  },

  _bindThemeButtons() {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      if (btn.dataset.themeBound) return;
      btn.dataset.themeBound = '1';
      btn.addEventListener('click', () => this.toggleTheme());
    });
    this._syncThemeButtons(document.documentElement.getAttribute('data-theme') || this.getTheme());
  },

  getState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_STATE };
    }
  },

  saveState(partial) {
    const next = { ...this.getState(), ...partial };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  },

  resetDemo() {
    localStorage.removeItem(STORAGE_KEY);
    this.toast('تمت إعادة ضبط الرحلة التدريبية من البداية');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 500);
  },

  getProgressPercent() {
    const s = this.getState();
    let score = 0;
    if (s.preTestDone) score += 15;
    if (s.unit1Done) score += 20;
    if (s.unit2LessonsDone.length >= 1) score += 15;
    if (s.unit2QuizPassed) score += 25;
    if (s.finalExamPassed) score += 25;
    return Math.min(100, score);
  },

  toast(message) {
    let el = document.getElementById('tamayuz-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'tamayuz-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  },

  renderChrome(activePage) {
    this.initTheme();
    const state = this.getState();
    const headerHost = document.getElementById('app-header');
    if (headerHost) {
      headerHost.innerHTML = `
        <header class="site-header">
          <div class="container header-inner">
            <a href="dashboard.html" class="brand-link" aria-label="منصة تمايز">
              <img src="assets/logo.png" alt="شعار منصة تمايز" class="brand-logo">
            </a>
            <nav class="nav-links" aria-label="التنقل الرئيسي">
              <a href="dashboard.html" class="nav-link ${activePage === 'dashboard' ? 'active' : ''}">مسار الدورة</a>
              <a href="unit.html" class="nav-link ${activePage === 'unit' || activePage === 'lesson' ? 'active' : ''}">الوحدة الثانية</a>
              <a href="certificate.html" class="nav-link ${activePage === 'certificate' ? 'active' : ''}">الشهادة</a>
              <a href="researcher.html" class="nav-link ${activePage === 'researcher' ? 'active' : ''}">لوحة الباحث</a>
            </nav>
            <div class="header-actions">
              ${this._themeToggleMarkup()}
              <div class="user-pill">
                <div class="user-avatar">س</div>
                <span>${state.traineeName}</span>
              </div>
              <a href="index.html" class="btn btn-outline btn-sm">خروج</a>
            </div>
          </div>
        </header>
      `;
    } else if (!document.querySelector('.login-theme-toggle')) {
      document.body.insertAdjacentHTML('afterbegin', this._themeToggleMarkup('login-theme-toggle'));
    }

    const footerHost = document.getElementById('app-footer');
    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="container footer-inner">
            <div>© 2026 منصة <strong>تمايز</strong> — برنامج تدريبي في التربية الخاصة (نموذج استعراض الرحلة التعليمية)</div>
            <div>مشروع المنحة البحثية • تصميم تعليمي وتفاعلي مخصص</div>
          </div>
        </footer>
      `;
    }

    // Floating Presentation Dock for effortless customer walkthrough
    const dock = document.createElement('nav');
    dock.className = 'demo-dock';
    dock.setAttribute('aria-label', 'شريط استعراض خطوات الرحلة');
    const items = [
      { id: 'login', href: 'index.html', label: '1. الدخول' },
      { id: 'dashboard', href: 'dashboard.html', label: '2. مسار الدورة' },
      { id: 'pretest', href: 'pre-test.html', label: '3. الاختبار القبلي' },
      { id: 'unit', href: 'unit.html', label: '4. الوحدة الثانية' },
      { id: 'lesson', href: 'lesson.html', label: '5. المحور التفاعلي' },
      { id: 'quiz', href: 'quiz.html?mode=unit2', label: '6. اختبار الوحدة' },
      { id: 'final', href: 'quiz.html?mode=final', label: '7. النهائي (البعدي)' },
      { id: 'certificate', href: 'certificate.html', label: '8. الشهادة' },
      { id: 'researcher', href: 'researcher.html', label: 'لوحة الباحث' }
    ];
    dock.innerHTML = `
      <span class="demo-dock-label">مسار العرض:</span>
      ${items.map(i => `<a href="${i.href}" class="dock-link ${activePage === i.id ? 'active' : ''}">${i.label}</a>`).join('')}
      <button type="button" class="dock-link dock-reset" id="dock-reset-btn">إعادة ضبط</button>
    `;
    document.body.appendChild(dock);

    document.getElementById('dock-reset-btn').addEventListener('click', () => this.resetDemo());
    this._bindThemeButtons();
    this.initEnglishSpeech();
  },

  /* ==========================================================
     Google Text-to-Speech (TTS) for English Terms
     ========================================================== */
  _ttsAudio: null,
  _ttsActiveBtn: null,
  _ttsSessionId: 0,
  _ttsEnhancing: false,
  _ttsObserver: null,
  _ttsEventsBound: false,

  _speakerSvgMarkup() {
    return `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
      </svg>
    `;
  },

  _ensureNoReferrerMeta() {
    if (!document.head) return;
    let meta = document.querySelector('meta[name="referrer"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'referrer';
      meta.content = 'no-referrer';
      document.head.appendChild(meta);
    }
  },

  _clearSpeakingState() {
    if (this._ttsActiveBtn) {
      this._ttsActiveBtn.classList.remove('is-speaking');
      this._ttsActiveBtn.setAttribute('aria-pressed', 'false');
      this._ttsActiveBtn = null;
    }
  },

  stopEnglishSpeech() {
    this._ttsSessionId += 1;
    if (this._ttsAudio) {
      try {
        this._ttsAudio.pause();
        this._ttsAudio.src = '';
      } catch {}
      this._ttsAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    this._clearSpeakingState();
  },

  _speakWithWebSpeechFallback(text, sessionId) {
    if (!('speechSynthesis' in window)) {
      if (this._ttsSessionId === sessionId) {
        this._clearSpeakingState();
        this.toast('تعذّر تشغيل النطق الصوتي في هذا المتصفح');
      }
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = 0.92;

      const voices = window.speechSynthesis.getVoices() || [];
      const googleEn =
        voices.find((v) => /google/i.test(v.name) && /^en[-_]US/i.test(v.lang)) ||
        voices.find((v) => /google/i.test(v.name) && /^en/i.test(v.lang)) ||
        voices.find((v) => /^en[-_]US/i.test(v.lang)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (googleEn) utter.voice = googleEn;

      utter.onend = () => {
        if (this._ttsSessionId === sessionId) this._clearSpeakingState();
      };
      utter.onerror = () => {
        if (this._ttsSessionId === sessionId) this._clearSpeakingState();
      };
      window.speechSynthesis.speak(utter);
    } catch {
      if (this._ttsSessionId === sessionId) this._clearSpeakingState();
    }
  },

  speakEnglish(word, triggerEl = null) {
    const cleanText = String(word || '').trim();
    if (!cleanText) return;

    const isSameActive = triggerEl && this._ttsActiveBtn === triggerEl;
    this.stopEnglishSpeech();
    if (isSameActive) return;

    this._ensureNoReferrerMeta();
    const sessionId = ++this._ttsSessionId;

    if (triggerEl) {
      this._ttsActiveBtn = triggerEl;
      triggerEl.classList.add('is-speaking');
      triggerEl.setAttribute('aria-pressed', 'true');
    }

    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=${encodeURIComponent(cleanText)}`;
    const audio = new Audio();
    audio.preload = 'auto';
    try {
      audio.referrerPolicy = 'no-referrer';
    } catch {}
    audio.src = ttsUrl;
    this._ttsAudio = audio;

    let fellBack = false;
    const triggerFallback = () => {
      if (fellBack || this._ttsSessionId !== sessionId) return;
      fellBack = true;
      this._ttsAudio = null;
      this._speakWithWebSpeechFallback(cleanText, sessionId);
    };

    audio.addEventListener('ended', () => {
      if (this._ttsSessionId === sessionId) {
        this._ttsAudio = null;
        this._clearSpeakingState();
      }
    });

    audio.addEventListener('error', triggerFallback);

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(triggerFallback);
    }
  },

  _createSpeakButton(word, useSpan = false) {
    const el = document.createElement(useSpan ? 'span' : 'button');
    if (useSpan) {
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
    } else {
      el.type = 'button';
    }
    el.className = 'en-speak-btn';
    el.dataset.speakWord = word;
    el.setAttribute('aria-label', `استمع لنطق ${word}`);
    el.setAttribute('aria-pressed', 'false');
    el.setAttribute('title', `نطق ${word} عبر Google Text-to-Speech`);
    el.innerHTML = this._speakerSvgMarkup();
    return el;
  },

  enhanceEnglishWords(root = document.querySelector('main')) {
    if (!root || this._ttsEnhancing) return;
    this._ttsEnhancing = true;

    try {
      const SKIP_TAGS = new Set([
        'SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'VIDEO', 'AUDIO',
        'CODE', 'PRE', 'INPUT', 'TEXTAREA', 'SELECT', 'OPTION', 'IFRAME', 'CANVAS'
      ]);
      const SKIP_SELECTOR = [
        '.en-word-wrap',
        '.en-speak-btn',
        '.cite-pill',
        '.demo-dock',
        '.site-header',
        '.site-footer',
        '.lesson-jump-bar',
        '.stepper-link',
        '.btn',
        '.video-player-header',
        '.video-caption-bar',
        '.cert-meta',
        '[data-no-tts]'
      ].join(', ');
      const SKIP_TERMS = new Set(['PDF', 'HD', 'CSV', 'EXCEL', 'SPSS', 'MP4', 'URL', 'ID']);

      // 1) Enhance explicit .term-en pills first
      root.querySelectorAll('.term-en:not([data-tts-enhanced])').forEach((pill) => {
        if (pill.closest(SKIP_SELECTOR)) return;
        const word = (pill.dataset.speak || pill.textContent || '').trim();
        if (!word) return;
        pill.dataset.ttsEnhanced = '1';
        const insideInteractive = Boolean(pill.closest('button, a, label'));
        pill.appendChild(this._createSpeakButton(word, insideInteractive));
      });

      // 2) Enhance inline English terms in text nodes
      const textNodes = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent || SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
          if (parent.closest(`${SKIP_SELECTOR}, .term-en`)) return NodeFilter.FILTER_REJECT;
          if (!/[A-Za-z]{2,}/.test(node.nodeValue || '')) return NodeFilter.FILTER_SKIP;
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      let current;
      while ((current = walker.nextNode())) {
        textNodes.push(current);
      }

      const EN_TERM_REGEX = /[A-Za-z][A-Za-z0-9]*(?:[\s-][A-Za-z0-9]+)*/g;

      textNodes.forEach((node) => {
        const text = node.nodeValue || '';
        const parent = node.parentElement;
        if (!parent) return;

        const matches = [];
        EN_TERM_REGEX.lastIndex = 0;
        let m;
        while ((m = EN_TERM_REGEX.exec(text)) !== null) {
          const raw = m[0];
          const term = raw.trim();
          const start = m.index;
          const end = start + raw.length;
          if (term.length < 2) continue;
          if (SKIP_TERMS.has(term.toUpperCase())) continue;
          if (/^[A-Z]{2,}-\d{4}-\d+$/i.test(term)) continue;

          // Skip academic author citations like "Fletcher et al., 2007" or "NCLD, 2007"
          const after = text.slice(end);
          if (/\bet\s+al\b/i.test(term)) continue;
          if (/^\s*(?:et\s+al\.?)?\s*\.?\s*,\s*(?:19|20)\d{2}/.test(after)) continue;

          matches.push({ term, start, end });
        }

        if (!matches.length) return;

        const insideInteractive = Boolean(parent.closest('button, a, label'));
        const frag = document.createDocumentFragment();
        let lastIndex = 0;

        matches.forEach(({ term, start, end }) => {
          if (start > lastIndex) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex, start)));
          }
          const wrap = document.createElement('span');
          wrap.className = 'en-word-wrap';
          wrap.setAttribute('dir', 'ltr');

          const labelSpan = document.createElement('span');
          labelSpan.className = 'en-word-text';
          labelSpan.textContent = term;

          wrap.appendChild(labelSpan);
          wrap.appendChild(this._createSpeakButton(term, insideInteractive));
          frag.appendChild(wrap);
          lastIndex = end;
        });

        if (lastIndex < text.length) {
          frag.appendChild(document.createTextNode(text.slice(lastIndex)));
        }

        parent.replaceChild(frag, node);
      });
    } finally {
      this._ttsEnhancing = false;
    }
  },

  initEnglishSpeech() {
    this._ensureNoReferrerMeta();

    if (!this._ttsEventsBound) {
      this._ttsEventsBound = true;

      document.addEventListener('click', (e) => {
        const btn = e.target.closest && e.target.closest('.en-speak-btn');
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        this.speakEnglish(btn.dataset.speakWord, btn);
      }, true);

      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const btn = e.target.closest && e.target.closest('.en-speak-btn');
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        this.speakEnglish(btn.dataset.speakWord, btn);
      }, true);
    }

    const mainEl = document.querySelector('main');
    if (!mainEl) return;

    const runEnhance = () => this.enhanceEnglishWords(mainEl);
    runEnhance();
    setTimeout(runEnhance, 0);

    if (!this._ttsObserver && typeof MutationObserver !== 'undefined') {
      this._ttsObserver = new MutationObserver(() => {
        if (!this._ttsEnhancing) {
          this.enhanceEnglishWords(mainEl);
        }
      });
      this._ttsObserver.observe(mainEl, { childList: true, subtree: true });
    }
  }
};

window.Tamayuz.initTheme();
