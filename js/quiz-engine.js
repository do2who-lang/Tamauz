/* ==========================================================
   منصة تمايز (Tamayuz) — محرك الاختبارات التفاعلي
   (شاشة تمهيد + وضع تركيز + تنقل سؤال بسؤال + حفظ مؤقت + تحليل محاور + مراجعة + احتفال)
   ========================================================== */
(function () {
  'use strict';

  const DRAFT_KEY = 'tamayuz_quiz_drafts_v1';
  const LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

  // الأسئلة القبلية = الأسئلة النهائية البعدية لضمان تكافؤ القياس البحثي
  const PRE_POST_QUESTIONS = [
    {
      tag: 'صعوبات التعلم (LD)',
      q: 'أي من العبارات التالية تصف صعوبات التعلم (Learning Disabilities) بشكل علمي دقيق؟',
      options: [
        'تنتج دائماً عن انخفاض مستوى الذكاء العام لدى الطالب.',
        'اضطرابات ذات طبيعة عصبية تؤثر في معالجة المعلومات رغم متوسط أو ارتفاع الذكاء.',
        'تحدث حصراً بسبب ضعف السمع أو البصر.',
        'تختفي تلقائياً عند بلوغ المرحلة الثانوية.'
      ],
      answer: 1,
      why: 'صعوبات التعلم اضطرابات عصبية في معالجة المعلومات لدى طلبة ذوي ذكاء متوسط أو أعلى من المتوسط، ولا تعود لإعاقة حسية أو عقلية.'
    },
    {
      tag: 'نموذج الاستجابة للتدخل (RTI)',
      q: 'في نموذج الاستجابة للتدخل (RTI)، ما المقصود بالمستوى الثاني (Tier 2)؟',
      options: [
        'التعليم الأساسي العام لجميع طلاب الفصل.',
        'التدخل الإضافي المركّز ضمن مجموعات صغيرة للطلاب المتعثرين.',
        'التحويل الفوري لمدرسة تربية خاصة منفصلة.',
        'الاستغناء عن التقييم المستمر.'
      ],
      answer: 1,
      why: 'المستوى الثاني (Tier 2) يقدم دعماً مستهدفاً ومكثفاً في مجموعات صغيرة للطلبة الذين لم يستجيبوا بالقدر الكافي للتعليم العام في المستوى الأول.'
    },
    {
      tag: 'اضطراب ADHD',
      q: 'وفق الدليل التشخيصي DSM-5، ما الحد الأدنى لمدة استمرار أعراض اضطراب ADHD لتشخيصه؟',
      options: [
        'شهر واحد على الأقل',
        'ثلاثة أشهر على الأقل',
        'ستة أشهر على الأقل في بيئتين أو أكثر',
        'سنتان متتاليتان'
      ],
      answer: 2,
      why: 'يشترط DSM-5 استمرار الأعراض لمدة لا تقل عن 6 أشهر وظهورها في بيئتين أو أكثر (مثل المنزل والمدرسة) قبل سن 12 عاماً.'
    },
    {
      tag: 'التواصل والوسائل المساندة (AAC)',
      q: 'ماذا أثبتت الدراسات حول استخدام وسائل التواصل المعزز والبديل (AAC) مع الأطفال؟',
      options: [
        'تؤخر تطور الكلام وتجعل الطفل يعتمد عليها كلياً.',
        'لا تعيق تطور الكلام، بل تدعمه وتحفزه.',
        'تُستخدم فقط مع البالغين بعد سن 18 عاماً.',
        'تقتصر على لغة الإشارة فقط.'
      ],
      answer: 1,
      why: 'تؤكد الأبحاث العلمية أن وسائل AAC لا تعيق تطور الكلام المنطوق، بل تخفف الإحباط وتحفز التواصل وتطور اللغة.'
    },
    {
      tag: 'التقييم الوظيفي للسلوك (FBA)',
      q: 'ما الهدف الأساسي من التقييم الوظيفي للسلوك (FBA) لدى الطلبة ذوي الاضطرابات السلوكية؟',
      options: [
        'تحديد السوابق والنتائج المعززة للسلوك لتصميم سلوك بديل مناسب.',
        'تطبيق العقاب الفوري لمنع تكرار السلوك.',
        'قياس معامل الذكاء اللفظي فقط.',
        'فصل الطالب عن الأنشطة الصفية.'
      ],
      answer: 0,
      why: 'يركز FBA على تحليل المقدمة والسلوك والنتيجة (ABC) لفهم وظيفة السلوك وتعليم الطالب سلوكاً بديلاً يحقق الوظيفة نفسها بطريقة مقبولة.'
    }
  ];

  const UNIT2_QUESTIONS = [
    {
      tag: 'صعوبات التعلم (LD)',
      q: 'أي من المصطلحات التالية يشير إلى صعوبة الكتابة اليدوية وتشكيل الحروف وتنظيم الأفكار كتابياً؟',
      options: [
        'عسر القراءة (Dyslexia)',
        'عسر الكتابة (Dysgraphia)',
        'عسر الحساب (Dyscalculia)',
        'اضطراب الطلاقة (Stuttering)'
      ],
      answer: 1,
      why: 'عسر الكتابة (Dysgraphia) يرتبط بصعوبات الكتابة اليدوية والتهجئة وتنظيم الأفكار المكتوبة، بينما يرتبط Dyslexia بالقراءة وDyscalculia بالرياضيات.'
    },
    {
      tag: 'اضطرابات التواصل',
      q: 'في نموذج "ليفيلت" (Levelt) لإنتاج الكلام، ما هي المرحلة الأولى؟',
      options: [
        'التنفيذ الحركي (Articulation)',
        'الترميز الصوتي',
        'تكوين الفكرة (Conceptualization)',
        'إعادة الصياغة'
      ],
      answer: 2,
      why: 'يبدأ إنتاج الكلام في نموذج ليفيلت بتكوين الفكرة (Conceptualization)، ثم الترميز اللغوي، فالترميز الصوتي، وأخيراً التنفيذ الحركي.'
    },
    {
      tag: 'الصم وضعاف السمع',
      q: 'يشير نظام (1-3-6) في مجال الطلاب الصم وضعاف السمع إلى:',
      options: [
        'مراحل التشخيص المبكر والتدخل (فحص قبل شهر، تشخيص قبل 3 أشهر، تدخل قبل 6 أشهر).',
        'عدد ساعات الدراسة اليومية للطالب الأصم.',
        'مستويات الإعاقة البصرية القانونية.',
        'أنماط اضطراب طيف التوحد.'
      ],
      answer: 0,
      why: 'تهدف قاعدة 1-3-6 إلى فحص السمع خلال الشهر الأول، واستكمال التشخيص قبل 3 أشهر، والبدء بالتدخل المبكر قبل عمر 6 أشهر.'
    },
    {
      tag: 'الاضطراب الانفعالي والسلوكي (EBD)',
      q: 'ما الذي يميز السلوكيات الداخلية (Internalizing Behaviors) في الاضطراب الانفعالي والسلوكي (EBD)؟',
      options: [
        'العدوان والتخريب ومخالفة القواعد.',
        'القلق والاكتئاب والانسحاب الاجتماعي، وهي أصعب في الملاحظة رغم خطورتها.',
        'كثرة الحركة والتململ في المقعد.',
        'اضطراب نطق الأصوات الكلامية.'
      ],
      answer: 1,
      why: 'السلوكيات الداخلية موجهة نحو الذات (مثل القلق والاكتئاب والانسحاب)، وقد تمر دون ملاحظة لأنها لا تثير فوضى صفية رغم أثرها العميق.'
    },
    {
      tag: 'الإعاقة البصرية (ECC)',
      q: 'أي أداة تقييم تُستخدم خصيصاً لتحديد أنسب وسيلة للقراءة والكتابة للطالب ذي الإعاقة البصرية (برايل أو طباعة مكبرة أو سمعية)؟',
      options: [
        'تقييم التفضيلات (Preference Assessment)',
        'تقييم وسائل التعلم (Learning Media Assessment - LMA)',
        'مقياس ADOS-2',
        'نموذج الاستجابة للتدخل (RTI)'
      ],
      answer: 1,
      why: 'تقييم وسائل التعلم (LMA) يحدد الوسيلة الأساسية والثانوية المثلى للقراءة والكتابة لدى الطالب الكفيف أو ضعيف البصر.'
    }
  ];

  function loadDrafts() {
    try {
      return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}') || {};
    } catch {
      return {};
    }
  }

  function saveDrafts(map) {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(map));
    } catch {}
  }

  function mmss(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m < 10 ? '0' : ''}${m}:${r < 10 ? '0' : ''}${r}`;
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function getConfig(mode) {
    if (mode === 'pre') {
      return {
        mode: 'pre',
        key: 'pre',
        badge: 'المرحلة 0 — قياس الأثر البحثي',
        title: 'الاختبار القبلي (قبل بدء البرنامج التدريبي)',
        sub: 'اختبار تشخيصي قصير مماثل للاختبار النهائي؛ يقيس المعرفة المبدئية كخط أساس للدراسة البحثية.',
        durationMin: 15,
        passMark: 0,
        formLabel: 'النموذج أ (قبلي)',
        backHref: 'dashboard.html',
        backLabel: 'العودة لمسار الدورة',
        questions: PRE_POST_QUESTIONS,
        rules: [
          '<strong>أسئلة موضوعية:</strong> لكل سؤال أربعة خيارات وإجابة صحيحة واحدة فقط.',
          '<strong>سرية النتيجة:</strong> حفاظاً على نزاهة القياس البعدي، لا تُعرض الدرجة أو الإجابات النموذجية في هذه المرحلة وتُحفظ لدى فريق البحث فقط.',
          '<strong>لا يؤثر في قبولك:</strong> الاختبار القبلي لا يُنجح ولا يُرسب؛ إكماله يفتح لك الوحدات التدريبية مباشرة.',
          '<strong>حفظ تلقائي:</strong> تُحفظ إجاباتك مؤقتاً ويمكنك استئناف المحاولة إذا أُعيد تحميل الصفحة.'
        ]
      };
    }
    if (mode === 'final') {
      return {
        mode: 'final',
        key: 'final',
        badge: 'الاختبار النهائي / البعدي (مكافئ للقبلي)',
        title: 'الاختبار النهائي لقياس الأثر التدريبي',
        sub: 'يقيس مقدار التحسن المعرفي مقارنةً بالاختبار القبلي، واجتيازه بنسبة 70% فأكثر يُصدر شهادة الإتمام.',
        durationMin: 15,
        passMark: 70,
        formLabel: 'النموذج ب (بعدي)',
        backHref: 'dashboard.html',
        backLabel: 'العودة لمسار الدورة',
        questions: PRE_POST_QUESTIONS,
        rules: [
          '<strong>نموذج مكافئ للقبلي:</strong> تُقارن نتيجتك البعدية بنتيجتك القبلية لقياس أثر البرنامج التدريبي.',
          '<strong>درجة الاجتياز 70%:</strong> شرط إصدار شهادة إتمام البرنامج القابلة للطباعة والحفظ كـ PDF.',
          '<strong>مراجعة فورية:</strong> بعد التسليم يظهر تحليل أدائك حسب المحاور ومراجعة تفصيلية لكل سؤال مع التفسير العلمي.',
          '<strong>محاولات متعددة وحفظ تلقائي:</strong> يمكنك إعادة المحاولة في حال عدم الاجتياز، وتُحفظ إجاباتك أثناء الاختبار تلقائياً.'
        ]
      };
    }
    return {
      mode: 'unit2',
      key: 'unit2',
      badge: 'تقييم الوحدة الثانية',
      title: 'الاختبار القصير للوحدة الثانية',
      sub: 'يقيس استيعابك لمحاور الفئات المستهدفة في التربية الخاصة. اجتيازه بنسبة 70% يفتح الوحدة الثالثة والاختبار النهائي.',
      durationMin: 10,
      passMark: 70,
      formLabel: 'تقييم وحدة',
      backHref: 'unit.html',
      backLabel: 'العودة للوحدة الثانية',
      questions: UNIT2_QUESTIONS,
      rules: [
        '<strong>تغطية شاملة:</strong> أسئلة اختيار من متعدد تغطي أبرز مفاهيم الوحدة الثانية وتطبيقاتها.',
        '<strong>درجة الاجتياز 70%:</strong> تفتح لك المرحلة التالية والاختبار النهائي تلقائياً.',
        '<strong>تنقل مرن:</strong> يمكنك التنقل بين الأسئلة عبر الأزرار أو شريط النقاط قبل التسليم.',
        '<strong>تحليل وتغذية راجعة:</strong> يظهر بعد التسليم تفصيل أدائك حسب كل محور مع تفسير الإجابات.'
      ]
    };
  }

  window.TamayuzQuiz = {
    mount(hostId, mode) {
      const host = document.getElementById(hostId);
      if (!host) return;

      const cfg = getConfig(mode);
      let phase = 'intro'; // 'intro' | 'running' | 'result'
      let index = 0;
      let answers = {};
      let remaining = cfg.durationMin * 60;
      let timerId = null;
      let lastResult = null;

      function clearDraft() {
        const d = loadDrafts();
        delete d[cfg.key];
        saveDrafts(d);
      }

      function persistDraft() {
        if (phase !== 'running') return;
        const d = loadDrafts();
        d[cfg.key] = { index, answers, remaining, at: Date.now() };
        saveDrafts(d);
      }

      function stopTimer() {
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
        }
      }

      function startTimer() {
        stopTimer();
        timerId = setInterval(() => {
          if (phase !== 'running') {
            stopTimer();
            return;
          }
          remaining -= 1;
          persistDraft();
          const tEl = document.getElementById('tz-quiz-timer-text');
          const pillEl = document.getElementById('tz-quiz-timer');
          if (tEl) tEl.textContent = mmss(remaining);
          if (pillEl) pillEl.classList.toggle('is-low', remaining <= 60);
          if (remaining <= 0) {
            finishQuiz(true);
          }
        }, 1000);
      }

      function setFocusMode(active) {
        document.body.classList.toggle('quiz-focus-mode', !!active);
      }

      function beginQuiz(resumeDraft) {
        if (resumeDraft) {
          index = Math.max(0, Math.min(cfg.questions.length - 1, Number(resumeDraft.index) || 0));
          answers = { ...(resumeDraft.answers || {}) };
          remaining = Math.max(1, Number(resumeDraft.remaining) || cfg.durationMin * 60);
        } else {
          clearDraft();
          index = 0;
          answers = {};
          remaining = cfg.durationMin * 60;
        }
        phase = 'running';
        setFocusMode(true);
        persistDraft();
        startTimer();
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (resumeDraft) {
          Tamayuz.toast('تم استئناف محاولتك المحفوظة من حيث توقفت');
        }
      }

      function finishQuiz(timedOut) {
        stopTimer();
        clearDraft();
        setFocusMode(false);

        let correct = 0;
        cfg.questions.forEach((q, i) => {
          if (answers[i] === q.answer) correct += 1;
        });
        const total = cfg.questions.length;
        const pct = Math.round((correct / total) * 100);
        const passed = cfg.mode === 'pre' ? true : pct >= cfg.passMark;

        if (cfg.mode === 'pre') {
          Tamayuz.saveState({ preTestDone: true, preScore: pct });
        } else if (cfg.mode === 'final') {
          if (passed) {
            const certCode = Tamayuz.getState().certCode || Tamayuz.makeCertCode();
            Tamayuz.saveState({
              preTestDone: true,
              unit2QuizPassed: true,
              finalExamPassed: true,
              postScore: pct,
              certCode
            });
          } else {
            Tamayuz.saveState({ postScore: pct });
          }
        } else {
          if (passed) {
            Tamayuz.saveState({ preTestDone: true, unit2QuizPassed: true, unit2QuizScore: pct });
          } else {
            Tamayuz.saveState({ unit2QuizScore: pct });
          }
        }

        lastResult = { correct, total, pct, passed, timedOut: !!timedOut, answers: { ...answers } };
        phase = 'result';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (passed && cfg.mode !== 'pre') {
          Tamayuz.burstConfetti();
        }
      }

      function renderBreakdown(rec) {
        const map = {};
        cfg.questions.forEach((q, i) => {
          const tag = q.tag || 'عام';
          if (!map[tag]) map[tag] = { c: 0, n: 0 };
          map[tag].n += 1;
          if (rec.answers[i] === q.answer) map[tag].c += 1;
        });
        const rows = Object.keys(map).map((tag) => {
          const pct = Math.round((map[tag].c / map[tag].n) * 100);
          return `
            <div class="breakdown-row">
              <span class="breakdown-row__label">${esc(tag)}</span>
              <span class="breakdown-row__val">${map[tag].c} / ${map[tag].n} • ${pct}%</span>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
            </div>
          `;
        }).join('');
        return `
          <div class="result-breakdown">
            <h3>📊 تحليل أدائك حسب المحاور</h3>
            ${rows}
          </div>
        `;
      }

      function renderReview(rec) {
        const items = cfg.questions.map((q, i) => {
          const given = rec.answers[i];
          const ok = given === q.answer;
          const yourText = given === undefined ? 'لم تتم الإجابة على هذا السؤال' : esc(q.options[given]);
          return `
            <details class="review-item">
              <summary>
                <span class="rev-badge ${ok ? 'ok' : 'no'}">${ok ? '✓' : '✕'}</span>
                <span class="rev-q">${i + 1}. ${esc(q.q)}</span>
                <span class="rev-mark">${ok ? 'صحيحة' : 'تحتاج مراجعة'}</span>
              </summary>
              <div class="review-item__body">
                <div class="ans-row ${ok ? 'ok' : 'no'}"><span>إجابتك:</span><span>${yourText}</span></div>
                ${ok ? '' : `<div class="ans-row ok"><span>الإجابة الصحيحة:</span><span>${esc(q.options[q.answer])}</span></div>`}
                <p style="margin:8px 0 0;"><strong>التفسير العلمي:</strong> ${esc(q.why || '')}</p>
              </div>
            </details>
          `;
        }).join('');
        return `
          <div class="review-panel">
            <h3>📝 مراجعة الإجابات والتفسيرات</h3>
            <p style="margin:0 0 12px; font-size:0.86rem; color:var(--text-muted);">اضغطي على أي سؤال لعرض إجابتك والإجابة النموذجية مع التفسير.</p>
            <div class="review-list">${items}</div>
          </div>
        `;
      }

      function renderIntro() {
        const s = Tamayuz.getState();
        const prevScore = cfg.mode === 'unit2' ? s.unit2QuizScore : (cfg.mode === 'final' ? s.postScore : null);
        const alreadyDonePre = cfg.mode === 'pre' && s.preTestDone;

        if (alreadyDonePre) {
          host.innerHTML = `
            <section class="card" style="text-align:center; padding:40px 28px;">
              <div style="width:74px; height:74px; border-radius:50%; background:var(--success-soft); color:var(--success); display:grid; place-items:center; margin:0 auto 16px;">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <span class="badge badge-success">تم تسليم الاختبار القبلي مسبقاً</span>
              <h1 style="margin:10px 0 8px; font-size:1.55rem; color:var(--teal-dark);">إجاباتك محفوظة في سجل الدراسة البحثية</h1>
              <p style="color:var(--text-body); max-width:560px; margin:0 auto 22px;">
                أتممتِ الاختبار القبلي بنجاح وحُفظت نتيجتك بسرية تامة لمقارنتها بالاختبار البعدي. الوحدات التدريبية مفتوحة لك الآن.
              </p>
              <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
                <a href="unit.html" class="btn btn-primary btn-lg">الانتقال إلى الوحدة الثانية</a>
                <a href="dashboard.html" class="btn btn-outline btn-lg">مسار الدورة</a>
              </div>
            </section>
          `;
          return;
        }

        const prevNotice = prevScore !== null
          ? `<div class="research-notice" style="margin-bottom:16px;"><strong>محاولتك السابقة:</strong> ${prevScore}% — يمكنك إعادة الاختبار لتحسين نتيجتك في أي وقت.</div>`
          : '';

        host.innerHTML = `
          <section class="quiz-intro-card">
            <span class="badge badge-amber">${cfg.badge}</span>
            <h1 style="margin:8px 0 6px; font-size:1.65rem; color:var(--teal-dark);">${cfg.title}</h1>
            <p style="margin:0; color:var(--text-body); font-size:0.96rem;">${cfg.sub}</p>

            <div class="quiz-facts">
              <div class="quiz-fact"><strong>${cfg.questions.length}</strong><span>أسئلة اختيار من متعدد</span></div>
              <div class="quiz-fact"><strong>${cfg.durationMin} دقيقة</strong><span>الوقت المحدد</span></div>
              <div class="quiz-fact"><strong>${cfg.mode === 'pre' ? cfg.formLabel : cfg.passMark + '%'}</strong><span>${cfg.mode === 'pre' ? 'نموذج القياس' : 'نسبة الاجتياز المطلوبة'}</span></div>
            </div>

            ${prevNotice}

            <h2 style="margin:0 0 10px; font-size:1.05rem; color:var(--teal-dark);">قبل أن تبدئي</h2>
            <div class="quiz-rules">
              ${cfg.rules.map((r) => `<div class="quiz-rule"><span class="quiz-rule-dot">✓</span><span>${r}</span></div>`).join('')}
            </div>

            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
              <a href="${cfg.backHref}" class="btn btn-outline">${cfg.backLabel}</a>
              <button type="button" class="btn btn-primary btn-lg" data-q-action="start">
                ابدئي الاختبار الآن ←
              </button>
            </div>
          </section>
        `;
      }

      function renderRunning() {
        const total = cfg.questions.length;
        const q = cfg.questions[index];
        const given = answers[index];
        const answeredCount = cfg.questions.filter((_, k) => answers[k] !== undefined).length;
        const allAnswered = answeredCount === total;
        const isLast = index === total - 1;

        const dots = cfg.questions.map((_, k) => {
          const cls = k === index ? 'is-current' : (answers[k] !== undefined ? 'is-done' : '');
          return `<button type="button" class="quiz-dot ${cls}" data-q-jump="${k}" aria-label="الانتقال إلى السؤال ${k + 1}" title="السؤال ${k + 1}"></button>`;
        }).join('');

        const opts = q.options.map((opt, oi) => `
          <label class="option-label ${given === oi ? 'selected' : ''}">
            <input type="radio" name="tz-q-opt" value="${oi}" ${given === oi ? 'checked' : ''}>
            <span class="quiz-opt-key">${LETTERS[oi]}</span>
            <span>${esc(opt)}</span>
          </label>
        `).join('');

        host.innerHTML = `
          <div class="quiz-focus-bar" data-no-tts>
            <div>
              <strong style="color:var(--teal-dark); display:block;">${cfg.title}</strong>
              <span style="font-size:0.8rem; color:var(--text-muted);">تمت الإجابة على ${answeredCount} من ${total} • تُحفظ إجاباتك تلقائياً</span>
            </div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="quiz-timer-pill ${remaining <= 60 ? 'is-low' : ''}" id="tz-quiz-timer" role="timer" aria-label="الوقت المتبقي">
                ⏱ <span id="tz-quiz-timer-text">${mmss(remaining)}</span>
              </span>
              <button type="button" class="header-icon-btn" data-open-a11y aria-label="إعدادات العرض" title="إعدادات العرض">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="4.5" r="2"/><path d="M4 8.5h16"/><path d="M12 8.5v5.5"/><path d="M9 20l3-6 3 6"/></svg>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-q-action="exit">خروج ✕</button>
            </div>
          </div>

          <div class="quiz-dots" role="navigation" aria-label="التنقل بين الأسئلة">${dots}</div>

          <section class="quiz-step-card">
            <div class="quiz-step-head">
              <span class="badge badge-mint">السؤال ${index + 1} من ${total}</span>
              <span class="badge badge-amber">${esc(q.tag || cfg.formLabel)}</span>
            </div>

            <h2 style="margin:0 0 18px; font-size:1.22rem; color:var(--teal-dark); line-height:1.65;">${esc(q.q)}</h2>

            <div role="radiogroup" aria-label="خيارات السؤال">${opts}</div>

            <div class="quiz-step-foot">
              <div style="display:flex; gap:8px;">
                ${index > 0 ? '<button type="button" class="btn btn-outline" data-q-action="prev">→ السابق</button>' : ''}
              </div>
              <div style="display:flex; gap:8px; align-items:center;">
                ${isLast
                  ? `<button type="button" class="btn btn-amber btn-lg" data-q-action="confirm-finish" ${allAnswered ? '' : 'disabled'}>تسليم الاختبار ✓</button>`
                  : `<button type="button" class="btn btn-primary" data-q-action="next" ${given === undefined ? 'disabled' : ''}>التالي ←</button>`
                }
              </div>
            </div>
            <p style="margin:12px 0 0; font-size:0.8rem; color:var(--text-muted);">
              ${isLast
                ? (allAnswered ? 'راجعي إجاباتك عبر النقاط بالأعلى قبل التسليم النهائي.' : 'أجيبي على جميع الأسئلة (يمكنك التنقل عبر النقاط بالأعلى) لتفعيل التسليم.')
                : (given === undefined ? 'اختاري إجابة واحدة لتفعيل الانتقال للسؤال التالي.' : 'يمكنك تغيير إجابتك أو الرجوع لأي سؤال في أي وقت قبل التسليم.')}
            </p>
          </section>
        `;
      }

      function renderResult() {
        const rec = lastResult;
        const s = Tamayuz.getState();

        if (cfg.mode === 'pre') {
          host.innerHTML = `
            <section class="card" style="text-align:center; padding:42px 28px;">
              <div style="width:74px; height:74px; border-radius:50%; background:var(--success-soft); color:var(--success); display:grid; place-items:center; margin:0 auto 16px;">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <span class="badge badge-success">تم تسجيل الاختبار القبلي بنجاح</span>
              <h2 style="margin:10px 0 8px; color:var(--teal-dark);">شكراً لمشاركتك، ${esc(s.traineeName)}!</h2>
              <p style="color:var(--text-body); max-width:560px; margin:0 auto 22px;">
                تم حفظ استجاباتك في سجل الدراسة البحثية بسرية تامة (${rec.total} أسئلة). <strong>لا تُعرض الدرجة أو الإجابات النموذجية الآن</strong> حفاظاً على نزاهة القياس البعدي. أصبحت الوحدات التدريبية مفتوحة أمامك.
              </p>
              <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
                <a href="unit.html" class="btn btn-primary btn-lg">الانتقال إلى الوحدة الثانية الآن</a>
                <a href="dashboard.html" class="btn btn-outline btn-lg">عرض مسار الدورة</a>
              </div>
            </section>
          `;
          return;
        }

        const isFinal = cfg.mode === 'final';
        const preComparison = (isFinal && s.preScore !== null)
          ? `<div class="card card-mint" style="max-width:500px; margin:0 auto 22px; padding:16px 20px;">
               <strong>مقارنة أثر التدريب (القبلي مقابل البعدي):</strong>
               <div style="display:flex; justify-content:center; align-items:center; gap:24px; margin-top:8px;">
                 <div><span class="stat-label">القبلي</span><strong style="font-size:1.3rem; color:var(--text-muted);">${s.preScore}%</strong></div>
                 <div style="font-size:1.4rem; color:var(--teal-dark);">←</div>
                 <div><span class="stat-label">البعدي</span><strong style="font-size:1.3rem; color:var(--success);">${rec.pct}%</strong></div>
                 <div><span class="stat-label">التحسن</span><strong style="font-size:1.2rem; color:var(--teal-dark);" dir="ltr">${rec.pct - s.preScore >= 0 ? '+' : ''}${rec.pct - s.preScore}%</strong></div>
               </div>
             </div>`
          : '';

        const actions = rec.passed
          ? (isFinal
              ? `<a href="certificate.html" class="btn btn-amber btn-lg">عرض وتحميل شهادة الإتمام</a>
                 <a href="researcher.html" class="btn btn-outline btn-lg">معاينة النتيجة في لوحة الباحث</a>`
              : `<a href="dashboard.html" class="btn btn-primary btn-lg">العودة لمسار الدورة (تم فتح التالي)</a>
                 <a href="quiz.html?mode=final" class="btn btn-amber btn-lg">الانتقال للاختبار النهائي</a>`)
          : `<button type="button" class="btn btn-primary btn-lg" data-q-action="retry">إعادة المحاولة الآن</button>
             <a href="lesson.html?topic=ld" class="btn btn-outline btn-lg">مراجعة محاور الوحدة</a>`;

        host.innerHTML = `
          <section class="card" style="text-align:center; padding:36px 24px;">
            <div class="score-ring" style="--pct:${rec.pct}%; background:conic-gradient(${rec.passed ? 'var(--success)' : 'var(--danger)'} ${rec.pct}%, var(--ring-track) 0);" data-label="${rec.pct}%"></div>
            <span class="badge ${rec.passed ? 'badge-success' : 'badge-danger'}">${rec.passed ? 'مبروك! تم الاجتياز بنجاح' : 'لم يتم الوصول لنسبة الاجتياز (70%)'}</span>
            <h2 style="margin:10px 0 8px; color:var(--teal-dark);">
              ${rec.passed
                ? (isFinal ? 'أتممتِ جميع متطلبات البرنامج — شهادتك جاهزة الآن!' : 'أحسنتِ! تم فتح الوحدة الثالثة والاختبار النهائي')
                : 'يمكنك مراجعة التفسيرات أدناه والمحاولة مجدداً'}
            </h2>
            <p style="color:var(--text-body); margin:0 auto 18px; max-width:540px;">
              أجبتِ بشكل صحيح على <strong>${rec.correct} من ${rec.total}</strong> أسئلة (التقدير: <strong>${Tamayuz.gradeLabel(rec.pct)}</strong>).
              ${rec.timedOut ? ' انتهى الوقت المحدد وتم تسليم إجاباتك تلقائياً.' : ''}
            </p>
            ${preComparison}
            ${renderBreakdown(rec)}
            ${renderReview(rec)}
            <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; margin-top:22px;">
              ${actions}
            </div>
          </section>
        `;
      }

      function render() {
        if (phase === 'intro') renderIntro();
        else if (phase === 'running') renderRunning();
        else renderResult();

        if (window.Tamayuz && typeof window.Tamayuz.enhanceEnglishWords === 'function') {
          window.Tamayuz.enhanceEnglishWords(host);
        }
      }

      host.addEventListener('change', (e) => {
        if (e.target && e.target.name === 'tz-q-opt' && phase === 'running') {
          answers[index] = Number(e.target.value);
          persistDraft();
          render();
        }
      });

      host.addEventListener('click', (e) => {
        const jumpBtn = e.target.closest('[data-q-jump]');
        if (jumpBtn && phase === 'running') {
          index = Number(jumpBtn.dataset.qJump);
          persistDraft();
          render();
          return;
        }
        const actBtn = e.target.closest('[data-q-action]');
        if (!actBtn) return;
        const action = actBtn.dataset.qAction;

        if (action === 'start' || action === 'retry') {
          beginQuiz(null);
        } else if (action === 'prev' && index > 0) {
          index -= 1;
          persistDraft();
          render();
        } else if (action === 'next' && answers[index] !== undefined && index < cfg.questions.length - 1) {
          index += 1;
          persistDraft();
          render();
        } else if (action === 'exit') {
          Tamayuz.openInfoModal(
            'الخروج من الاختبار؟',
            `<p style="margin:0 0 14px; color:var(--text-body); font-size:0.92rem;">إجاباتك محفوظة مؤقتاً في هذه الجلسة ويمكنك استئناف المحاولة لاحقاً، أو يمكنك إلغاء المحاولة والعودة.</p>
             <div style="display:flex; gap:10px; flex-wrap:wrap;">
               <button type="button" class="btn btn-primary btn-sm" data-close-modal>متابعة الاختبار</button>
               <button type="button" class="btn btn-outline btn-sm" id="tz-quiz-abandon-btn">إلغاء المحاولة والخروج</button>
             </div>`
          );
          const abandonBtn = document.getElementById('tz-quiz-abandon-btn');
          if (abandonBtn) {
            abandonBtn.addEventListener('click', () => {
              stopTimer();
              clearDraft();
              setFocusMode(false);
              Tamayuz.closeAllModals();
              Tamayuz.flash('تم إلغاء المحاولة دون تسليم. يمكنك البدء مجدداً في أي وقت.');
              window.location.href = cfg.backHref;
            });
          }
        } else if (action === 'confirm-finish') {
          const unanswered = cfg.questions.filter((_, k) => answers[k] === undefined).length;
          if (unanswered > 0) {
            Tamayuz.toast(`يرجى الإجابة على جميع الأسئلة أولاً (متبقي ${unanswered})`);
            return;
          }
          Tamayuz.openInfoModal(
            'تأكيد تسليم الاختبار',
            `<p style="margin:0 0 12px; color:var(--text-body); font-size:0.92rem;">أجبتِ على جميع الأسئلة (${cfg.questions.length} من ${cfg.questions.length}). بعد التسليم تُعتمد إجاباتك ولا يمكن تعديلها.</p>
             <div class="research-notice" style="margin-bottom:16px;">⏱ الوقت المتبقي: <strong class="latin-mono">${mmss(remaining)}</strong></div>
             <div style="display:flex; gap:10px; flex-wrap:wrap;">
               <button type="button" class="btn btn-primary btn-sm" id="tz-quiz-final-submit">نعم، تسليم الآن ✓</button>
               <button type="button" class="btn btn-outline btn-sm" data-close-modal>مراجعة الإجابات</button>
             </div>`
          );
          const submitNow = document.getElementById('tz-quiz-final-submit');
          if (submitNow) {
            submitNow.addEventListener('click', () => {
              Tamayuz.closeAllModals();
              finishQuiz(false);
            });
          }
        }
      });

      // Resume unfinished draft automatically if present
      const existingDraft = loadDrafts()[cfg.key];
      if (existingDraft && existingDraft.answers && !(cfg.mode === 'pre' && Tamayuz.getState().preTestDone)) {
        beginQuiz(existingDraft);
      } else {
        render();
      }
    }
  };
})();
