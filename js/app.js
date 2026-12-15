/* ==========================================================
   منصة تمايز (Tamayuz) — إدارة حالة رحلة المتدرب والعرض التفاعلي
   ========================================================== */

const STORAGE_KEY = 'tamayuz_demo_state_v1';
const THEME_KEY = 'tamayuz_theme';
const SETTINGS_KEY = 'tamayuz_display_settings_v1';
const FLASH_KEY = 'tamayuz_flash_toast_v1';
const DRAFT_KEY = 'tamayuz_quiz_drafts_v1';

const DEFAULT_SETTINGS = {
  theme: 'system', // 'light' | 'dark' | 'system'
  font: 'md',      // 'md' | 'lg' | 'xl'
  contrast: false,
  reduce: false
};

const DEFAULT_STATE = {
  traineeName: 'أ. سارة العتيبي',
  username: 'sara.otaibi',
  role: 'trainee', // 'trainee' | 'researcher'
  loggedIn: true,
  unlockedAll: false,
  preTestDone: false,
  preScore: null,
  unit1Done: true, // مكتملة مسبقاً لتسهيل معاينة الوحدة الثانية الحقيقية مباشرة
  unit2LessonsDone: [], // ['ld', 'adhd', ...]
  unit2QuizPassed: false,
  unit2QuizScore: null,
  unit3Done: false,
  finalExamPassed: false,
  postScore: null,
  notes: {},
  certCode: null,
  completionDate: '14 ديسمبر 2026'
};

window.Tamayuz = {
  _lastFocus: null,
  _globalEventsBound: false,

  getSettings() {
    if (window.__TAMAYUZ_DISPLAY__) {
      return { ...DEFAULT_SETTINGS, ...window.__TAMAYUZ_DISPLAY__ };
    }
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
      const legacy = localStorage.getItem(THEME_KEY);
      if (legacy === 'dark' || legacy === 'light') {
        return { ...DEFAULT_SETTINGS, theme: legacy };
      }
    } catch {}
    return { ...DEFAULT_SETTINGS };
  },

  _resolveTheme(themePref) {
    if (themePref === 'dark' || themePref === 'light') return themePref;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  },

  applySettings(settings = this.getSettings()) {
    const resolved = this._resolveTheme(settings.theme);
    const root = document.documentElement;
    if (resolved === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    root.setAttribute('data-font', settings.font || 'md');
    root.classList.toggle('hc', !!settings.contrast);
    root.classList.toggle('reduce', !!settings.reduce);
    window.__TAMAYUZ_DISPLAY__ = { ...settings };

    this._syncThemeButtons(resolved);
    document.querySelectorAll('[data-theme-set]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeSet === settings.theme));
    });
    document.querySelectorAll('[data-font-set]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.fontSet === settings.font));
    });
    document.querySelectorAll('[data-a11y-toggle]').forEach((inp) => {
      inp.checked = !!settings[inp.dataset.a11yToggle];
    });
    return resolved;
  },

  setSetting(key, value) {
    const next = { ...this.getSettings(), [key]: value };
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      if (key === 'theme') {
        if (value === 'dark' || value === 'light') localStorage.setItem(THEME_KEY, value);
        else localStorage.removeItem(THEME_KEY);
      }
    } catch {}
    this.applySettings(next);
    return next;
  },

  resetSettings() {
    try {
      localStorage.removeItem(SETTINGS_KEY);
      localStorage.removeItem(THEME_KEY);
    } catch {}
    this.applySettings({ ...DEFAULT_SETTINGS });
    this.toast('تمت إعادة ضبط إعدادات العرض والوصول إلى الوضع الافتراضي');
  },

  getTheme() {
    return this._resolveTheme(this.getSettings().theme);
  },

  setTheme(theme, persist = true) {
    const next = theme === 'dark' ? 'dark' : 'light';
    if (persist) {
      this.setSetting('theme', next);
    } else {
      const s = this.getSettings();
      this.applySettings({ ...s, theme: next });
    }
    return next;
  },

  toggleTheme() {
    const current = this.getTheme();
    return this.setTheme(current === 'dark' ? 'light' : 'dark', true);
  },

  initTheme() {
    this.applySettings(this.getSettings());
    if (window.matchMedia && !this._themeMediaBound) {
      this._themeMediaBound = true;
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => {
        if (this.getSettings().theme === 'system') {
          this.applySettings();
        }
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

  _a11yBtnMarkup() {
    return `
      <button type="button" class="header-icon-btn" data-open-a11y aria-label="إعدادات العرض وإمكانية الوصول" aria-controls="a11y-panel" aria-expanded="false" title="إعدادات العرض وإمكانية الوصول">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="4.5" r="2"/>
          <path d="M4 8.5h16"/>
          <path d="M12 8.5v5.5"/>
          <path d="M9 20l3-6 3 6"/>
        </svg>
      </button>
    `;
  },

  _guideBtnMarkup() {
    return `
      <button type="button" class="header-icon-btn" data-open-guide aria-label="دليل العرض وأدوات المحاكاة" title="دليل العرض وأدوات المحاكاة">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/>
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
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
    this._syncThemeButtons(this.getTheme());
  },

  getState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE, notes: {} };
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        notes: { ...(parsed && parsed.notes ? parsed.notes : {}) }
      };
    } catch {
      return { ...DEFAULT_STATE, notes: {} };
    }
  },

  saveState(partial) {
    const next = { ...this.getState(), ...partial };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  },

  makeCertCode(username = '') {
    const seed = `${username || this.getState().username || 'TMZ'}|${Date.now()}|${Math.random()}`;
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    let x = h >>> 0;
    for (let j = 0; j < 4; j++) {
      out += alphabet[x % alphabet.length];
      x = Math.floor(x / alphabet.length) + ((h >>> (j * 3)) & 7) * 31 + 7;
    }
    return `TMZ-${new Date().getFullYear()}-${out}`;
  },

  ensureCertCode() {
    const s = this.getState();
    if (!s.certCode) {
      const code = this.makeCertCode(s.username);
      this.saveState({ certCode: code });
      return code;
    }
    return s.certCode;
  },

  gradeLabel(score) {
    if (score >= 90) return 'ممتاز';
    if (score >= 80) return 'جيد جداً';
    if (score >= 70) return 'جيد';
    return 'مقبول';
  },

  flash(message) {
    try {
      sessionStorage.setItem(FLASH_KEY, String(message || ''));
    } catch {}
  },

  _consumeFlash() {
    try {
      const msg = sessionStorage.getItem(FLASH_KEY);
      if (msg) {
        sessionStorage.removeItem(FLASH_KEY);
        setTimeout(() => this.toast(msg), 240);
      }
    } catch {}
  },

  burstConfetti() {
    if (this.getSettings().reduce) return;
    let box = document.getElementById('tz-confetti-layer');
    if (!box) {
      box = document.createElement('div');
      box.id = 'tz-confetti-layer';
      box.className = 'confetti-layer';
      box.setAttribute('aria-hidden', 'true');
      document.body.appendChild(box);
    }
    const colors = ['#1B4F55', '#EE9F42', '#208564', '#6AB2AB', '#D2653F', '#5A9AA6'];
    let html = '';
    for (let k = 0; k < 48; k++) {
      const left = Math.round(Math.random() * 100);
      const delay = (Math.random() * 0.65).toFixed(2);
      const dur = (2.1 + Math.random() * 1.4).toFixed(2);
      const x = Math.round((Math.random() - 0.5) * 280);
      const r = Math.round(360 + Math.random() * 720);
      html += `<i style="inset-inline-start:${left}%;--c:${colors[k % colors.length]};--delay:${delay}s;--dur:${dur}s;--x:${x}px;--r:${r}deg"></i>`;
    }
    box.innerHTML = html;
    setTimeout(() => {
      if (box) box.innerHTML = '';
    }, 4200);
  },

  toggleUnlockAll() {
    const s = this.getState();
    const next = !s.unlockedAll;
    this.saveState({ unlockedAll: next });
    this.closeAllModals();
    this.flash(next ? 'تم فتح جميع المراحل والمحتوى للعرض التجريبي' : 'تمت إعادة التدرج التلقائي بين المراحل');
    window.location.reload();
  },

  simulateComplete() {
    const s = this.getState();
    const allTopics = ['ld', 'adhd', 'ebd', 'comm', 'dhh', 'vi', 'asd', 'smd', 'summary'];
    const certCode = s.certCode || this.makeCertCode(s.username);
    this.saveState({
      preTestDone: true,
      preScore: s.preScore !== null ? s.preScore : 55,
      unit1Done: true,
      unit2LessonsDone: allTopics,
      unit2QuizPassed: true,
      unit2QuizScore: s.unit2QuizScore !== null ? s.unit2QuizScore : 88,
      unit3Done: true,
      finalExamPassed: true,
      postScore: s.postScore !== null ? s.postScore : 92,
      unlockedAll: false,
      certCode
    });
    this.closeAllModals();
    this.flash('تمت محاكاة إكمال البرنامج: جميع الوحدات والاختبارات والشهادة جاهزة للاستعراض');
    window.location.reload();
  },

  resetDemo() {
    localStorage.removeItem(STORAGE_KEY);
    try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
    this.closeAllModals();
    this.flash('تمت إعادة ضبط الرحلة التدريبية من البداية');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 220);
  },

  getProgressPercent() {
    const s = this.getState();
    let score = 0;
    if (s.preTestDone) score += 15;
    if (s.unit1Done) score += 20;
    const doneLessons = (s.unit2LessonsDone || []).length;
    score += Math.min(15, Math.round((doneLessons / 9) * 15));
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
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), 3400);
  },

  /* ---------- Overlays: Accessibility Panel & Modals ---------- */
  openA11y() {
    const panel = document.getElementById('a11y-panel');
    if (!panel) return;
    if (panel.classList.contains('is-open')) {
      this.closeA11y();
      return;
    }
    this.closeAllModals();
    this._lastFocus = document.activeElement;
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    document.querySelectorAll('[data-open-a11y]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
    const first = panel.querySelector('button, input');
    if (first) setTimeout(() => { try { first.focus(); } catch {} }, 40);
  },

  closeA11y() {
    const panel = document.getElementById('a11y-panel');
    if (!panel || !panel.classList.contains('is-open')) return;
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    document.querySelectorAll('[data-open-a11y]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (this._lastFocus && typeof this._lastFocus.focus === 'function') {
      try { this._lastFocus.focus(); } catch {}
    }
  },

  openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    this.closeA11y();
    this._lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    const first = modal.querySelector('[data-autofocus], button, a[href], input');
    if (first) setTimeout(() => { try { first.focus(); } catch {} }, 40);
  },

  closeAllModals() {
    const openOnes = document.querySelectorAll('.tz-modal.is-open');
    if (!openOnes.length) return;
    openOnes.forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.classList.remove('no-scroll');
    if (this._lastFocus && typeof this._lastFocus.focus === 'function') {
      try { this._lastFocus.focus(); } catch {}
    }
  },

  openInfoModal(title, bodyHtml) {
    const modal = document.getElementById('info-modal');
    if (!modal) return;
    const t = modal.querySelector('.tz-modal-title');
    const b = modal.querySelector('.tz-modal-body');
    if (t) t.innerHTML = title;
    if (b) b.innerHTML = bodyHtml;
    this.openModal('info-modal');
  },

  openGuide() {
    this.openModal('guide-modal');
  },

  _mountOverlays() {
    if (document.getElementById('tz-overlays')) return;
    const s = this.getState();
    const host = document.createElement('div');
    host.id = 'tz-overlays';
    host.setAttribute('data-no-tts', 'true');
    host.innerHTML = `
      <aside class="a11y-panel" id="a11y-panel" aria-label="إعدادات العرض وإمكانية الوصول" aria-hidden="true">
        <h3>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="4.5" r="2"/><path d="M4 8.5h16"/><path d="M12 8.5v5.5"/><path d="M9 20l3-6 3 6"/></svg>
          إعدادات العرض وإمكانية الوصول
        </h3>
        <p class="a11y-panel__desc">خصّص تجربة القراءة بما يناسبك، وتُحفظ تفضيلاتك محلياً على هذا الجهاز.</p>

        <div class="a11y-row">
          <div class="a11y-row__label">المظهر<small>فاتح أو داكن أو حسب نظامك</small></div>
          <div class="a11y-seg" role="group" aria-label="اختيار المظهر">
            <button type="button" data-theme-set="light">فاتح</button>
            <button type="button" data-theme-set="dark">داكن</button>
            <button type="button" data-theme-set="system">تلقائي</button>
          </div>
        </div>

        <div class="a11y-row">
          <div class="a11y-row__label">حجم الخط<small>تكبير النصوص لراحة القراءة</small></div>
          <div class="a11y-seg" role="group" aria-label="اختيار حجم الخط">
            <button type="button" data-font-set="md" aria-label="حجم خط عادي">أ</button>
            <button type="button" data-font-set="lg" aria-label="حجم خط كبير">أ+</button>
            <button type="button" data-font-set="xl" aria-label="حجم خط أكبر">أ++</button>
          </div>
        </div>

        <div class="a11y-row">
          <div class="a11y-row__label">تباين عالٍ<small>ألوان أوضح للنصوص والحدود</small></div>
          <label class="a11y-switch">
            <input type="checkbox" data-a11y-toggle="contrast" aria-label="تفعيل التباين العالي">
            <span class="a11y-switch__track"></span>
          </label>
        </div>

        <div class="a11y-row">
          <div class="a11y-row__label">تقليل الحركة<small>إيقاف الانتقالات والحركات الزائدة</small></div>
          <label class="a11y-switch">
            <input type="checkbox" data-a11y-toggle="reduce" aria-label="تفعيل تقليل الحركة">
            <span class="a11y-switch__track"></span>
          </label>
        </div>

        <div class="a11y-panel__foot">
          <button type="button" class="btn btn-outline btn-sm" data-a11y-reset>إعادة الضبط</button>
          <button type="button" class="btn btn-primary btn-sm" data-close-a11y>تم</button>
        </div>
      </aside>

      <div class="tz-modal" id="guide-modal" role="dialog" aria-modal="true" aria-labelledby="guide-modal-title" aria-hidden="true">
        <div class="tz-modal__dialog tz-modal__dialog--wide">
          <div class="tz-modal__head">
            <div>
              <span class="badge badge-mint">دليل العرض التفاعلي</span>
              <h2 id="guide-modal-title">كيف تستكشف منصة تمايز؟</h2>
            </div>
            <button type="button" class="tz-modal__close" data-close-modal aria-label="إغلاق الدليل">✕</button>
          </div>
          <ul class="guide-list">
            <li><a class="guide-link" href="dashboard.html"><span class="guide-link__num">1</span><span><strong>مسار الدورة التدريبية</strong><small>التقدم الكلي، خطة الجلسة، مؤشرات الإتقان وخريطة الوحدات.</small></span></a></li>
            <li><a class="guide-link" href="pre-test.html"><span class="guide-link__num">2</span><span><strong>الاختبار القبلي (البحثي)</strong><small>خط الأساس لقياس أثر البرنامج؛ محفوظ بسرية دون كشف الإجابات.</small></span></a></li>
            <li><a class="guide-link" href="unit.html"><span class="guide-link__num">3</span><span><strong>الوحدة الثانية والدروس التفاعلية</strong><small>8 محاور علمية + فيديو + كتاب صوتي + رسوم + بطاقات مفاهيم + ملاحظات.</small></span></a></li>
            <li><a class="guide-link" href="quiz.html?mode=unit2"><span class="guide-link__num">4</span><span><strong>اختبار الوحدة والاختبار النهائي البعدي</strong><small>وضع تركيز، مؤقت، تحليل حسب المحاور، ومراجعة تفصيلية للإجابات.</small></span></a></li>
            <li><a class="guide-link" href="certificate.html"><span class="guide-link__num">5</span><span><strong>شهادة إتمام البرنامج</strong><small>تُصدر برمز تحقق فريد وتقدير رسمي قابلة للطباعة والحفظ كـ PDF.</small></span></a></li>
            <li><a class="guide-link" href="researcher.html"><span class="guide-link__num">6</span><span><strong>لوحة الباحث وقياس الأثر</strong><small>مقارنة قبلية/بعدية، مخطط توزيع الحالات، وتصدير CSV لـ Excel/SPSS.</small></span></a></li>
          </ul>
          <div class="sim-tools-box">
            <strong>أدوات العرض والمحاكاة السريعة</strong>
            <p>استخدم الأزرار التالية لاستعراض الشهادة ولوحة الباحث أو فتح كل المراحل فوراً دون المرور بكل درس.</p>
            <div class="sim-tools-actions">
              <button type="button" class="btn btn-outline btn-sm" data-sim-unlock>${s.unlockedAll ? '🔒 إعادة التدرج الطبيعي' : '🔓 فتح كل المحتوى'}</button>
              <button type="button" class="btn btn-amber btn-sm" data-sim-complete>✨ محاكاة إكمال الدورة</button>
              <button type="button" class="btn btn-ghost btn-sm" data-sim-reset>↺ إعادة ضبط التقدم</button>
            </div>
          </div>
        </div>
      </div>

      <div class="tz-modal" id="info-modal" role="dialog" aria-modal="true" aria-labelledby="info-modal-title" aria-hidden="true">
        <div class="tz-modal__dialog">
          <div class="tz-modal__head">
            <h2 id="info-modal-title" class="tz-modal-title" style="margin:0;"></h2>
            <button type="button" class="tz-modal__close" data-close-modal aria-label="إغلاق">✕</button>
          </div>
          <div class="tz-modal-body"></div>
        </div>
      </div>
    `;
    document.body.appendChild(host);
  },

  _bindGlobalInteractions() {
    if (this._globalEventsBound) return;
    this._globalEventsBound = true;

    document.addEventListener('click', (e) => {
      const t = e.target;
      if (!t || !t.closest) return;

      if (t.closest('[data-toggle-nav]')) {
        e.preventDefault();
        const open = document.body.classList.toggle('nav-open');
        document.querySelectorAll('[data-toggle-nav]').forEach((b) => b.setAttribute('aria-expanded', String(open)));
        return;
      }
      if (t.closest('[data-close-nav]')) {
        document.body.classList.remove('nav-open');
        document.querySelectorAll('[data-toggle-nav]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
        return;
      }
      if (t.closest('[data-open-a11y]')) {
        e.preventDefault();
        this.openA11y();
        return;
      }
      if (t.closest('[data-close-a11y]')) {
        this.closeA11y();
        return;
      }
      if (t.closest('[data-a11y-reset]')) {
        this.resetSettings();
        return;
      }
      const themeBtn = t.closest('[data-theme-set]');
      if (themeBtn) {
        this.setSetting('theme', themeBtn.dataset.themeSet);
        return;
      }
      const fontBtn = t.closest('[data-font-set]');
      if (fontBtn) {
        this.setSetting('font', fontBtn.dataset.fontSet);
        return;
      }
      if (t.closest('[data-open-guide]')) {
        e.preventDefault();
        this.openGuide();
        return;
      }
      if (t.closest('[data-close-modal]')) {
        this.closeAllModals();
        return;
      }
      if (t.closest('[data-sim-unlock]')) {
        this.toggleUnlockAll();
        return;
      }
      if (t.closest('[data-sim-complete]')) {
        this.simulateComplete();
        return;
      }
      if (t.closest('[data-sim-reset]')) {
        this.resetDemo();
        return;
      }
      if (t.classList && t.classList.contains('tz-modal')) {
        this.closeAllModals();
        return;
      }
      const panel = document.getElementById('a11y-panel');
      if (panel && panel.classList.contains('is-open') && !t.closest('#a11y-panel') && !t.closest('[data-open-a11y]')) {
        this.closeA11y();
      }
    });

    document.addEventListener('change', (e) => {
      const t = e.target;
      if (t && t.matches && t.matches('[data-a11y-toggle]')) {
        this.setSetting(t.dataset.a11yToggle, t.checked);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (document.body.classList.contains('nav-open')) {
          document.body.classList.remove('nav-open');
          document.querySelectorAll('[data-toggle-nav]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
          return;
        }
        if (document.querySelector('.tz-modal.is-open')) {
          this.closeAllModals();
          return;
        }
        const panel = document.getElementById('a11y-panel');
        if (panel && panel.classList.contains('is-open')) {
          this.closeA11y();
        }
        return;
      }
      if (e.key === 'Tab') {
        const modal = document.querySelector('.tz-modal.is-open');
        if (!modal) return;
        const focusables = Array.from(
          modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
        ).filter((el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el.getClientRects().length);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  },

  _getNextStepInfo(state) {
    const lessonsDone = (state.unit2LessonsDone || []).length;
    if (!state.preTestDone) {
      return { href: 'pre-test.html', cta: 'ابدأ الاختبار القبلي' };
    }
    if (lessonsDone < 9) {
      return { href: 'unit.html', cta: lessonsDone ? 'متابعة الوحدة الثانية' : 'ابدأ الوحدة الثانية' };
    }
    if (!state.unit2QuizPassed) {
      return { href: 'quiz.html?mode=unit2', cta: 'ابدأ اختبار الوحدة' };
    }
    if (!state.finalExamPassed) {
      return { href: 'quiz.html?mode=final', cta: 'ابدأ الاختبار النهائي' };
    }
    return { href: 'certificate.html', cta: 'استعراض الشهادة' };
  },

  _defaultCrumbs(activePage) {
    const map = {
      dashboard: [{ label: 'الرئيسية' }],
      unit: [{ label: 'الرئيسية', href: 'dashboard.html' }, { label: 'الوحدة الثانية' }],
      lesson: [{ label: 'الرئيسية', href: 'dashboard.html' }, { label: 'الوحدة الثانية', href: 'unit.html' }, { label: 'المحور التفاعلي' }],
      pretest: [{ label: 'الرئيسية', href: 'dashboard.html' }, { label: 'الاختبار القبلي' }],
      quiz: [{ label: 'الرئيسية', href: 'dashboard.html' }, { label: 'الوحدة الثانية', href: 'unit.html' }, { label: 'اختبار الوحدة' }],
      final: [{ label: 'الرئيسية', href: 'dashboard.html' }, { label: 'الاختبار النهائي' }],
      certificate: [{ label: 'الرئيسية', href: 'dashboard.html' }, { label: 'الشهادة' }],
      researcher: [{ label: 'الرئيسية', href: 'dashboard.html' }, { label: 'لوحة الباحث' }]
    };
    return map[activePage] || [{ label: 'الرئيسية', href: 'dashboard.html' }];
  },

  _renderCrumbsHTML(crumbs) {
    return crumbs.map((cr, i) => {
      const sep = i > 0 ? '<span class="crumbs__sep" aria-hidden="true">‹</span>' : '';
      if (i === crumbs.length - 1 || !cr.href) {
        return `${sep}<span class="crumbs__current" aria-current="page">${cr.label}</span>`;
      }
      return `${sep}<a href="${cr.href}">${cr.label}</a>`;
    }).join('');
  },

  setBreadcrumbs(crumbs) {
    const nav = document.getElementById('app-crumbs');
    if (nav && Array.isArray(crumbs) && crumbs.length) {
      nav.innerHTML = this._renderCrumbsHTML(crumbs);
    }
  },

  renderChrome(activePage, opts = {}) {
    this.initTheme();
    const state = this.getState();

    // Ensure skip-to-content link & main target id
    const mainEl = document.querySelector('main');
    if (mainEl && !mainEl.id) mainEl.id = 'main-content';
    if (!document.querySelector('.skip-link')) {
      document.body.insertAdjacentHTML('afterbegin', '<a class="skip-link" href="#main-content">تخطَّ إلى المحتوى الرئيسي</a>');
    }

    const initial = (state.traineeName || 'س').replace(/^(أ\.|د\.)\s*/, '').charAt(0) || 'س';
    const roleText = state.role === 'researcher' ? 'باحث — فريق المشروع' : 'متدرّبة — الدفعة التجريبية';
    const pct = this.getProgressPercent();
    const lessonsDone = (state.unit2LessonsDone || []).length;
    const totalSteps = 12; // pre + 9 topics + unit2 quiz + final
    const doneSteps = (state.preTestDone ? 1 : 0) + Math.min(9, lessonsDone) + (state.unit2QuizPassed ? 1 : 0) + (state.finalExamPassed ? 1 : 0);
    const nextInfo = this._getNextStepInfo(state);

    const headerHost = document.getElementById('app-header');
    const footerHost = document.getElementById('app-footer');

    if (headerHost && mainEl) {
      const navItems = [
        {
          id: 'dashboard',
          href: 'dashboard.html',
          label: 'الرئيسية',
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>',
          badge: ''
        },
        {
          id: 'unit',
          href: 'unit.html',
          label: 'مسار الوحدات',
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>',
          badge: `<span class="sidebar-nav__badge sidebar-nav__badge--soft">${lessonsDone} / 9</span>`
        },
        {
          id: 'pretest',
          href: 'pre-test.html',
          label: 'الاختبار القبلي',
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>',
          badge: state.preTestDone ? '<span class="sidebar-nav__badge sidebar-nav__badge--done">تم</span>' : ''
        },
        {
          id: 'final',
          href: 'quiz.html?mode=final',
          label: 'الاختبار النهائي',
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
          badge: state.finalExamPassed ? '<span class="sidebar-nav__badge sidebar-nav__badge--done">مجتاز</span>' : ''
        },
        {
          id: 'certificate',
          href: 'certificate.html',
          label: 'الشهادة',
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8.5" r="5.5"/><path d="M8.5 13.5L7 22l5-2.5L17 22l-1.5-8.5"/></svg>',
          badge: state.finalExamPassed
            ? '<span class="sidebar-nav__badge sidebar-nav__badge--done">جاهزة</span>'
            : '<span class="sidebar-nav__badge sidebar-nav__badge--soft">مقفلة</span>'
        },
        {
          id: 'researcher',
          href: 'researcher.html',
          label: 'لوحة الباحث',
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
          badge: '<span class="sidebar-nav__badge sidebar-nav__badge--soft">تجريبي</span>'
        }
      ];

      const isNavActive = (id) => {
        if (id === 'unit' && (activePage === 'unit' || activePage === 'lesson' || activePage === 'quiz')) return true;
        return activePage === id;
      };

      const linksHTML = navItems.map((n) => {
        const active = isNavActive(n.id);
        return `
          <a href="${n.href}" class="sidebar-nav__link ${active ? 'is-active' : ''}" ${active ? 'aria-current="page"' : ''}>
            ${n.icon}
            <span>${n.label}</span>
            ${n.badge}
          </a>
        `;
      }).join('');

      const crumbs = opts.crumbs || this._defaultCrumbs(activePage);

      // Build mockup3-style shell (.sidebar-overlay + .app > .sidebar + .app-main)
      let appShell = document.querySelector('.app');
      if (!appShell) {
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        overlay.setAttribute('data-close-nav', 'true');

        appShell = document.createElement('div');
        appShell.className = 'app';

        const sidebar = document.createElement('aside');
        sidebar.className = 'sidebar';
        sidebar.id = 'app-sidebar';
        sidebar.setAttribute('aria-label', 'القائمة الجانبية');
        sidebar.setAttribute('data-no-tts', 'true');
        sidebar.innerHTML = `
          <a href="dashboard.html" class="sidebar__brand" aria-label="منصة تمايز">
            <img src="assets/logo.png" alt="شعار منصة تمايز" class="sidebar__brand-logo">
          </a>
          <div class="sidebar__course">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 10l-10-5L2 10l10 5 10-5z"/>
              <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/>
            </svg>
            <div>
              <span>برنامج التربية الخاصة</span>
              <small>المرحلة الأولى · الوحدتان 1 و 2</small>
            </div>
          </div>
          <nav class="sidebar-nav" aria-label="التنقل الرئيسي">${linksHTML}</nav>
          <div class="sidebar__spacer"></div>
          <div class="sidebar__progress">
            <div class="sidebar__progress-top">
              <span>تقدّمك في البرنامج</span>
              <strong>${pct}%</strong>
            </div>
            <div class="sidebar__progress-track">
              <div class="sidebar__progress-fill" style="width:${pct}%;"></div>
            </div>
            <small>${doneSteps === 0 ? 'لم تبدأ بعد — خطوتك الأولى هي الاختبار القبلي.' : `أنجزت ${doneSteps} من ${totalSteps} خطوات في رحلتك.`}</small>
            <a href="${nextInfo.href}" class="sidebar__progress-cta">${nextInfo.cta} ←</a>
          </div>
          <div class="sidebar__tools">
            <button type="button" class="sidebar__tool" data-open-a11y aria-label="إعدادات العرض">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="4.5" r="2"/>
                <path d="M4 8.5h16"/>
                <path d="M12 8.5v5.5"/>
                <path d="M9 20l3-6 3 6"/>
              </svg>
              <span>إعدادات العرض</span>
            </button>
            <button type="button" class="sidebar__tool sidebar__tool--icon" data-theme-toggle aria-label="تبديل المظهر" title="تبديل المظهر">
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
          </div>
          <div class="sidebar__user">
            <div class="sidebar__avatar">${initial}</div>
            <div class="sidebar__user-text">
              <strong>${state.traineeName}</strong>
              <small>${roleText}</small>
            </div>
            <a href="index.html" class="sidebar__logout" aria-label="تسجيل الخروج" title="تسجيل الخروج">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </a>
          </div>
          <div class="sidebar__version">الإصدار 1.5 · المرحلة الأولى · نموذج تفاعلي</div>
        `;

        const appMain = document.createElement('div');
        appMain.className = 'app-main';

        const topbar = document.createElement('header');
        topbar.className = 'topbar';
        topbar.setAttribute('data-no-tts', 'true');
        topbar.innerHTML = `
          <button type="button" class="topbar__menu" data-toggle-nav aria-label="فتح القائمة" aria-controls="app-sidebar" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <nav class="crumbs" id="app-crumbs" aria-label="مسار التصفح">${this._renderCrumbsHTML(crumbs)}</nav>
          <div class="topbar__spacer"></div>
          <div class="topbar__actions">
            <span class="demo-pill">نموذج تفاعلي · المرحلة الأولى</span>
            ${this._guideBtnMarkup()}
            ${this._a11yBtnMarkup()}
            ${this._themeToggleMarkup()}
            <div class="topbar__user">
              <div class="sidebar__avatar" style="width:32px;height:32px;font-size:0.78rem;">${initial}</div>
              <div class="topbar__user-text">
                <strong>${state.traineeName}</strong>
                <small>${roleText}</small>
              </div>
            </div>
          </div>
        `;

        const footer = document.createElement('footer');
        footer.className = 'app-footer';
        footer.setAttribute('data-no-tts', 'true');
        footer.innerHTML = `
          <span>© 2026 منصة <strong>تمايز</strong> — برنامج تدريبي في التربية الخاصة (نموذج العرض البحثي).</span>
          <div class="app-footer__links">
            <a href="#guide" data-open-guide>دليل العرض</a>
            <a href="#a11y" data-open-a11y>إعدادات العرض</a>
            <a href="researcher.html">لوحة الباحث</a>
          </div>
        `;

        headerHost.parentNode.insertBefore(overlay, headerHost);
        headerHost.parentNode.insertBefore(appShell, headerHost);

        appShell.appendChild(sidebar);
        appShell.appendChild(appMain);
        appMain.appendChild(topbar);
        appMain.appendChild(mainEl);
        appMain.appendChild(footer);

        headerHost.remove();
        if (footerHost) footerHost.remove();
      }
    } else if (!document.querySelector('.login-floating-tools')) {
      document.body.insertAdjacentHTML(
        'afterbegin',
        `<div class="login-floating-tools" data-no-tts>${this._guideBtnMarkup()}${this._a11yBtnMarkup()}${this._themeToggleMarkup('login-theme-toggle')}</div>`
      );
    }

    this._mountOverlays();
    this._bindGlobalInteractions();
    this._bindThemeButtons();
    this.applySettings();
    this.initEnglishSpeech();
    this._consumeFlash();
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
    if (window.TamayuzAudiobook && typeof window.TamayuzAudiobook.pauseActive === 'function') {
      window.TamayuzAudiobook.pauseActive();
    }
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
        '.sidebar',
        '.topbar',
        '.app-footer',
        '.toc-card',
        '.lesson-jump-bar',
        '.stepper-link',
        '.btn',
        '.video-player-header',
        '.video-caption-bar',
        '.audiobook-card',
        '.cert-meta',
        '.cert-meta-grid',
        '.cert-verify-code',
        '.a11y-panel',
        '.tz-modal',
        '.quiz-timer-pill',
        '.latin-mono',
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
