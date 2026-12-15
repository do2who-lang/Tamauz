/* ==========================================================
   منصة تمايز (Tamayuz) — محرك الكتاب الصوتي الديناميكي للوحدات والدروس
   تحويل النص إلى كلام بالعربية عبر Google Text-to-Speech
   مع تقسيم ذكي للجمل وتحميل مسبق وبديل تلقائي عبر Web Speech API
   يدعم أي وحدة أو درس عبر تمرير الخيارات أو الاستخراج المباشر من DOM
   ========================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'tamayuz_audiobook_state_v2';
  const MAX_CHUNK_CHARS = 155;
  const SPEEDS = [0.85, 1, 1.25, 1.5];

  /* ----------------------------------------------------------
     المحتوى الصوتي للمحور الأول من الوحدة الثانية (صعوبات التعلم — LD)
     لأن محتوى هذا المحور ثابت داخل lesson.html (ومستويات RTI في JS)،
     نوفّره هنا كـ staticSections حتى يعمل في صفحة الوحدة وصفحة الدرس معاً.
     ---------------------------------------------------------- */
  const UNIT2_LD_SECTIONS = [
    {
      id: 'sec-concept',
      title: '1. مفهوم صعوبات التعلم وتعريفها',
      text:
        'مفهوم صعوبات التعلم وتعريفها. ' +
        'تُعرف صعوبات التعلم بأنها اضطرابات ذات طبيعة عصبية تؤثر في قدرة الدماغ على استقبال المعلومات ومعالجتها وتخزينها والاستجابة لها. ' +
        'وتظهر في مشكلات فهم اللغة المنطوقة أو المكتوبة، أو إجراء العمليات الحسابية، أو الانتباه، أو تنسيق الحركات. ' +
        'وأكدت اللجنة الوطنية المشتركة لصعوبات التعلم أن هذه الصعوبات تشمل مجموعة غير متجانسة من الاضطرابات التي تظهر في صورة صعوبات ملحوظة في اكتساب مهارات الاستماع والتحدث والقراءة والكتابة والاستدلال والرياضيات، وقد تستمر طوال حياة الفرد وتتزامن مع إعاقات أخرى دون أن تكون ناتجة عنها بالضرورة. ' +
        'وتتراوح نسبة انتشار صعوبات التعلم بين خمسة إلى عشرين في المئة. ' +
        'وحقيقة علمية مهمة للمعلم: صعوبات التعلم لا تعني انخفاض مستوى الذكاء؛ إذ يمتلك الطلبة قدرات عقلية متوسطة أو أعلى من المتوسط، ولا تنتج عن إعاقات حسية أو عقلية، بل عن اختلافات في طريقة معالجة الدماغ للمعلومات.'
    },
    {
      id: 'sec-causes',
      title: '2. الأسباب المتداخلة لصعوبات التعلم',
      text:
        'الأسباب المتداخلة لصعوبات التعلم. ' +
        'أولاً: العوامل العصبية؛ وهي اختلافات في بنية الدماغ أو وظائفه، وخاصة المناطق المسؤولة عن اللغة والذاكرة ومعالجة المعلومات. ' +
        'ثانياً: العوامل الوراثية؛ حيث يوجد ارتباط وراثي واضح في صعوبات القراءة والتهجئة لدى الأسر ذات التاريخ المشابه. ' +
        'ثالثاً: عوامل فترة الحمل والولادة؛ مثل التعرض للكحول أو المواد الضارة أثناء الحمل، أو مضاعفات الولادة مثل نقص الأكسجين والولادة المبكرة. ' +
        'رابعاً: العوامل الصحية والإصابات المكتسبة؛ مثل إصابات الرأس والتهابات الجهاز العصبي التي تؤثر في القدرات المعرفية والتعلمية.'
    },
    {
      id: 'sec-traits',
      title: '3. خصائص الأفراد ذوي صعوبات التعلم',
      text:
        'خصائص الأفراد ذوي صعوبات التعلم. تتباين الخصائص من طالب لآخر، ومن أبرز السمات الشائعة التي يلاحظها المعلم: ' +
        'الصعوبات الأكاديمية: ضعف القراءة، والكتابة، والتهجئة، والحساب، والفهم القرائي. ' +
        'الصعوبات اللغوية: صعوبة التعبير الشفهي، وفهم التعليمات، واستيعاب اللغة المنطوقة والمكتوبة. ' +
        'مشكلات الانتباه والذاكرة: سهولة التشتت، وصعوبة التركيز، وضعف تذكر المعلومات والتعليمات. ' +
        'الصعوبات المعرفية وما وراء المعرفة: ضعف التخطيط والتنظيم ومراقبة الأداء وتقييم استراتيجيات التعلم. ' +
        'الصعوبات الاجتماعية والانفعالية والسلوكية: انخفاض الثقة بالنفس، وضعف الدافعية، وصعوبة بناء العلاقات الاجتماعية، والإحباط، والاندفاعية.'
    },
    {
      id: 'sec-types',
      title: '4. أنواع صعوبات التعلم ومظاهرها الأساسية',
      text:
        'أنواع صعوبات التعلم ومظاهرها الأساسية. ' +
        'النوع الأول: عسر القراءة، أو ديسلكسيا. يرتبط بصعوبات المعالجة الصوتية، مما يؤثر في سرعة ودقة القراءة واستيعاب النص، مثل التعرف على الكلمات وفك الرموز والتهجئة والطلاقة والفهم. ويلاحظ المعلم أن الطالب يتردد عند قراءة كلمات مألوفة أو يبدّل أحرفاً متشابهة، بينما يجيب بثقة عند سماع السؤال شفهياً. ' +
        'النوع الثاني: عسر الكتابة، أو ديسغرافيا. وهو تحديات في التعبير الكتابي والكتابة اليدوية وتشكيل الحروف والتهجئة وتنظيم الأفكار بصرياً على الورق. ويظهر في بطء شديد وإجهاد واضح عند النسخ من السبورة رغم وضوح أفكار الطالب شفهياً. ' +
        'النوع الثالث: عسر الحساب، أو ديسكالكوليا. وهو صعوبة استيعاب المفاهيم العددية والتسلسل الرياضي والعلاقات المكانية والعمليات الرياضية المجردة، مثل صعوبة حفظ حقائق الجمع والضرب أو قراءة الساعة والكسور، مع تحسن ملحوظ عند استخدام المجسمات والتمثيل البصري. ' +
        'النوع الرابع: اضطرابات معالجة المعلومات. وهي صعوبة استقبال المعلومات الحسية ومعالجتها وتنظيمها بما يؤثر في سرعة المعالجة والذاكرة العاملة، حيث يحتاج الطالب وقتاً أطول للاستجابة بعد سماع التعليمات المركّبة، ويستفيد من تجزئة الخطوات ودعمها بصرياً.'
    },
    {
      id: 'sec-rti',
      title: '5. التحديد والتقييم ونموذج الاستجابة للتدخل (RTI)',
      text:
        'التحديد والتقييم ونموذج الاستجابة للتدخل. ' +
        'تتطلب عملية التحديد والتقييم تقييمات شاملة أكاديمية ومعرفية وملاحظة منظمة ومتابعة مستمرة للتقدم. ' +
        'ويُعد نموذج الاستجابة للتدخل حجر الزاوية فيها، وينقسم إلى ثلاثة مستويات متدرجة. ' +
        'المستوى الأول: الوقاية والتعليم الأساسي عالي الجودة لجميع الطلاب، ويشمل نحو ثمانين في المئة من الفصل؛ ينفذه معلم الصف العادي مع مسح دوري كل فصل دراسي لاكتشاف أي مؤشرات تعثر مبكرة. ' +
        'المستوى الثاني: تدخل إضافي مركّز ومستهدف في مجموعات صغيرة متجانسة، ويشمل نحو خمسة عشر في المئة من الفصل؛ ينفذه معلم الصف بالتعاون مع معلم صعوبات التعلم مع متابعة أسبوعية أو كل أسبوعين. ' +
        'المستوى الثالث: دعم فردي مكثف وتقييم شامل وإعداد خطة تربوية فردية، ويشمل نحو خمسة في المئة من الفصل؛ ينفذه فريق متعدد التخصصات مع مراقبة تقدم مستمرة أسبوعياً.'
    },
    {
      id: 'sec-stages',
      title: '6. مظاهر صعوبات التعلم عبر المراحل العمرية',
      text:
        'مظاهر صعوبات التعلم عبر المراحل العمرية. ' +
        'أولاً في الطفولة المبكرة: تأخر اكتساب اللغة، وصعوبة اتباع التعليمات البسيطة، والتعثر في تعلم الألوان والأرقام والحروف، وضعف المهارات الحركية. ' +
        'ثانياً في المرحلة المدرسية: صعوبة الربط بين الحروف وأصواتها، وتعثر القراءة والتهجئة والحساب، وبطء اكتساب المهارات وتذكرها. ' +
        'ثالثاً في مرحلة المراهقة: استمرار الصعوبات الأكاديمية مع تحديات تنظيم الوقت وإدارة المهام والتعامل مع المفاهيم المجردة والتفاعل الاجتماعي. ' +
        'رابعاً في مرحلة الرشد: التأثير في التعليم العالي والعمل، خصوصاً مهارات القراءة والكتابة والحساب والتنظيم وإدارة الوقت.'
    },
    {
      id: 'sec-strategies',
      title: '7. الاستراتيجيات والتسهيلات الصفية للمعلم',
      text:
        'الاستراتيجيات والتسهيلات الصفية للمعلم. أظهرت الأدبيات العلمية فاعلية أربع ممارسات رئيسية. ' +
        'أولاً: التعليم الصريح والمباشر؛ تقديم المهارات بصورة منظمة وخطوات متسلسلة واضحة مع نمذجة الحل أمام الطالب. ' +
        'ثانياً: التعليم المتدرج والتكرار؛ الانتقال الممنهج من المهارات البسيطة إلى المعقدة وتوفير فرص ممارسة موجهة ومتكررة. ' +
        'ثالثاً: التعزيز الإيجابي والتنظيم الذاتي؛ تدريب الطالب على مراقبة أدائه وتخطيط مهامه مع تعزيز الثقة بالنفس والدافعية. ' +
        'رابعاً: التسهيلات والتقنيات المساندة؛ منح وقت إضافي في الاختبارات، وتبسيط التعليمات، وتوظيف الوسائل البصرية والسمعية.'
    }
  ];

  // سجل ديناميكي للوحدات (يمكن لأي وحدة مستقبلية تسجيل بياناتها هنا)
  const UNIT_REGISTRY = {};

  function resolveUnitConfig(options = {}) {
    const unitId = options.unitId || 'unit2';
    const registered = UNIT_REGISTRY[unitId] || {};

    const defaultTopics = unitId === 'unit2' ? window.UNIT2_TOPICS || [] : [];
    const defaultContent = unitId === 'unit2' ? window.UNIT2_CONTENT || {} : {};
    const defaultStatic = unitId === 'unit2' ? { ld: UNIT2_LD_SECTIONS } : {};
    const defaultLabel = unitId === 'unit2' ? 'الوحدة الثانية' : 'الوحدة التعليمية';

    return {
      unitId,
      unitLabel: options.unitLabel || registered.unitLabel || defaultLabel,
      topics: options.topics || registered.topics || defaultTopics,
      content: options.content || registered.content || defaultContent,
      staticSections: {
        ...defaultStatic,
        ...(registered.staticSections || {}),
        ...(options.staticSections || {})
      },
      heroButtonId: options.heroButtonId || registered.heroButtonId || 'hero-audiobook-btn',
      contentRootSelector: options.contentRootSelector || registered.contentRootSelector || '.lesson-canvas, main'
    };
  }

  /* ----------------------------------------------------------
     أدوات استخراج وتنظيف النص العربي وتقسيمه لفقرات صوتية
     ---------------------------------------------------------- */
  function cleanSpeechText(raw) {
    if (!raw) return '';
    return String(raw)
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}]/gu, ' ')
      .replace(/\([^)]*(?:19|20)\d{2}[^)]*\)/g, ' ')
      .replace(/[•▪►◀▲▼✓✗→←]/g, '، ')
      .replace(/\s+/g, ' ')
      .replace(/\s+([،؛:.!؟])/g, '$1')
      .replace(/([،؛:.!؟])\1+/g, '$1')
      .trim();
  }

  function extractTextFromElement(sectionEl) {
    const clone = sectionEl.cloneNode(true);

    const removeSelectors = [
      '.cite-pill',
      '.en-speak-btn',
      '.tabs-bar',
      '.view-switcher',
      '.ld-tip-toggle',
      '.ld-type-foot',
      '.ref-box',
      '.video-slot',
      '.video-player-card',
      '.knowledge-check',
      '.audiobook-card',
      'button',
      'input',
      'select',
      'svg',
      'video',
      'audio',
      'script',
      'style',
      '[data-no-audio]'
    ];
    clone.querySelectorAll(removeSelectors.join(', ')).forEach((el) => el.remove());

    clone.querySelectorAll('.badge').forEach((b) => {
      const txt = (b.textContent || '').trim();
      if (/عنصر تفاعلي|اختر مستوى|مرجع/i.test(txt)) {
        b.remove();
      }
    });

    // تحويل الجداول إلى جمل منطوقة واضحة
    clone.querySelectorAll('table').forEach((table) => {
      const headers = Array.from(table.querySelectorAll('thead th')).map((th) =>
        cleanSpeechText(th.textContent)
      );
      const lines = [];
      table.querySelectorAll('tbody tr').forEach((tr) => {
        const cells = Array.from(tr.querySelectorAll('td')).map((td) =>
          cleanSpeechText(td.textContent)
        );
        const parts = cells
          .map((val, idx) => {
            if (!val) return '';
            const h = headers[idx];
            return idx === 0 || !h ? val : `${h}: ${val}`;
          })
          .filter(Boolean);
        if (parts.length) lines.push(parts.join('، ') + '.');
      });
      const p = document.createElement('p');
      p.textContent = lines.join(' ');
      table.replaceWith(p);
    });

    const parts = [];
    const blockTags = new Set(['H1', 'H2', 'H3', 'H4', 'H5', 'P', 'LI', 'DT', 'DD']);

    function walk(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        const t = node.nodeValue.trim();
        if (t) parts.push(t);
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;

      const isBlock = blockTags.has(node.tagName);
      const beforeLen = parts.length;
      node.childNodes.forEach(walk);
      if (isBlock && parts.length > beforeLen) {
        const last = parts[parts.length - 1];
        if (last && !/[.!؟:؛]$/.test(last)) {
          parts[parts.length - 1] = last + '.';
        }
      }
    }

    walk(clone);
    return cleanSpeechText(parts.join(' '));
  }

  function extractSectionsFromRoot(rootEl) {
    if (!rootEl) return [];
    const sections = [];

    rootEl.querySelectorAll('section.lesson-section').forEach((sec) => {
      if (sec.hasAttribute('data-no-audio') || sec.id === 'sum-refs' || sec.querySelector('.ref-box')) return;
      // تجاهل الأقسام المخفية تماماً (مثل حاوية محور آخر غير نشط في DOM)
      const hiddenParent = sec.closest('[style*="display:none"], [style*="display: none"], [hidden]');
      if (hiddenParent && hiddenParent !== rootEl) return;

      const h2 = sec.querySelector('h2');
      const rawTitle = h2 ? cleanSpeechText(h2.textContent.replace(/عنصر تفاعلي/g, '')) : '';
      const text = extractTextFromElement(sec);
      if (!text || text.length < 15) return;
      sections.push({
        id: sec.id || `sec-${sections.length + 1}`,
        title: rawTitle || `القسم ${sections.length + 1}`,
        text
      });
    });

    return sections;
  }

  function extractSectionsFromHtml(htmlString) {
    if (!htmlString) return [];
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${htmlString}</div>`, 'text/html');
    return extractSectionsFromRoot(doc.body);
  }

  function splitTextIntoChunks(text, maxLen = MAX_CHUNK_CHARS) {
    const clean = cleanSpeechText(text);
    if (!clean) return [];

    const rawSentences = clean
      .split(/(?<=[.!؟؛])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const chunks = [];

    function pushLongSegment(seg) {
      let rest = seg.trim();
      while (rest.length > maxLen) {
        let cut = -1;
        const slice = rest.slice(0, maxLen);
        const punctMatch = Math.max(
          slice.lastIndexOf('،'),
          slice.lastIndexOf(','),
          slice.lastIndexOf('؛'),
          slice.lastIndexOf(':'),
          slice.lastIndexOf('—'),
          slice.lastIndexOf(' - ')
        );
        if (punctMatch >= Math.floor(maxLen * 0.45)) {
          cut = punctMatch + 1;
        } else {
          const spaceIdx = slice.lastIndexOf(' ');
          cut = spaceIdx >= Math.floor(maxLen * 0.4) ? spaceIdx : maxLen;
        }
        const piece = rest.slice(0, cut).trim();
        if (piece) chunks.push(piece);
        rest = rest.slice(cut).trim();
      }
      if (rest) chunks.push(rest);
    }

    let buffer = '';
    for (const sentence of rawSentences) {
      if (sentence.length > maxLen) {
        if (buffer) {
          chunks.push(buffer);
          buffer = '';
        }
        pushLongSegment(sentence);
      } else if (!buffer) {
        buffer = sentence;
      } else if (buffer.length + 1 + sentence.length <= maxLen) {
        buffer += ' ' + sentence;
      } else {
        chunks.push(buffer);
        buffer = sentence;
      }
    }
    if (buffer) chunks.push(buffer);

    return chunks;
  }

  function buildChapterObject(topic, index, sections) {
    const chunks = [];
    const introParts = [topic.ordinal || topic.num, topic.title].filter(Boolean);
    const introText = cleanSpeechText(introParts.join(': '));

    if (introText) {
      chunks.push({
        text: introText,
        sectionId: sections[0] ? sections[0].id : null,
        sectionTitle: topic.shortTitle || topic.title,
        isIntro: true
      });
    }

    sections.forEach((sec) => {
      const secChunks = splitTextIntoChunks(sec.text);
      secChunks.forEach((chunkText) => {
        chunks.push({
          text: chunkText,
          sectionId: sec.id,
          sectionTitle: sec.title,
          isIntro: false
        });
      });
    });

    const totalWords = chunks.reduce(
      (acc, c) => acc + c.text.split(/\s+/).filter(Boolean).length,
      0
    );
    const estSeconds = Math.max(20, Math.round((totalWords / 135) * 60));

    return {
      id: topic.id || `topic-${index + 1}`,
      index,
      num: topic.num || `المحور ${index + 1}`,
      ordinal: topic.ordinal || topic.num || `المحور ${index + 1}`,
      title: topic.title || topic.shortTitle || `الدرس ${index + 1}`,
      shortTitle: topic.shortTitle || topic.unitTitle || topic.title || `الدرس ${index + 1}`,
      href: topic.href || '#',
      sections,
      chunks,
      estSeconds
    };
  }

  function buildChapters(config, domFallbackTopicId = null) {
    const topics = config.topics || [];
    const contentMap = config.content || {};
    const staticMap = config.staticSections || {};

    return topics
      .map((topic, index) => {
        let sections = [];
        if (Array.isArray(staticMap[topic.id]) && staticMap[topic.id].length) {
          sections = staticMap[topic.id].map((s) => ({ ...s }));
        } else if (contentMap[topic.id] && contentMap[topic.id].html) {
          sections = extractSectionsFromHtml(contentMap[topic.id].html);
        } else if (Array.isArray(topic.sections) && topic.sections.length) {
          sections = topic.sections.map((s) => ({ ...s }));
        } else if (domFallbackTopicId && topic.id === domFallbackTopicId && typeof document !== 'undefined') {
          const root = document.querySelector(config.contentRootSelector);
          sections = extractSectionsFromRoot(root);
        }
        return buildChapterObject(topic, index, sections);
      })
      .filter((ch) => ch.chunks.length > 0);
  }

  function buildDomFallbackChapter(topicId, config) {
    if (typeof document === 'undefined') return null;
    const root = document.querySelector(config.contentRootSelector);
    const sections = extractSectionsFromRoot(root);
    if (!sections.length) return null;
    const titleEl = document.getElementById('lesson-title') || document.querySelector('main h1');
    const title = cleanSpeechText(titleEl ? titleEl.textContent : 'الدرس الحالي');
    return buildChapterObject(
      {
        id: topicId || 'current-lesson',
        num: 'الدرس',
        ordinal: 'الدرس',
        title,
        shortTitle: title,
        href: window.location.href
      },
      0,
      sections
    );
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    if (m === 0) return `${rem} ث`;
    return `${m}:${String(rem).padStart(2, '0')} د`;
  }

  function formatTotalDuration(sec) {
    const mins = Math.max(1, Math.round((sec || 0) / 60));
    return `نحو ${mins} دقيقة`;
  }

  function readSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { units: {} };
      const parsed = JSON.parse(raw) || {};
      if (!parsed.units) parsed.units = {};
      return parsed;
    } catch {
      return { units: {} };
    }
  }

  function readUnitSavedState(unitId) {
    const all = readSavedState();
    return {
      rate: all.rate,
      ...(all.units[unitId] || { positions: {} })
    };
  }

  function writeUnitSavedState(unitId, patch) {
    try {
      const all = readSavedState();
      if (patch.rate !== undefined) all.rate = patch.rate;
      const prevUnit = all.units[unitId] || { positions: {} };
      const nextUnit = { ...prevUnit };
      if (patch.lastChapterId !== undefined) nextUnit.lastChapterId = patch.lastChapterId;
      if (patch.positions) {
        nextUnit.positions = { ...(prevUnit.positions || {}), ...patch.positions };
      }
      all.units[unitId] = nextUnit;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {}
  }

  /* ----------------------------------------------------------
     محرك التشغيل الصوتي (Google Translate TTS + Web Speech Fallback)
     ---------------------------------------------------------- */
  class ArabicAudiobookEngine {
    constructor(chapters, options = {}) {
      this.chapters = chapters;
      this.unitId = options.unitId || 'unit2';
      this.unitLabel = options.unitLabel || 'الوحدة الثانية';
      this.mode = options.mode || 'unit'; // 'unit' | 'lesson'
      this.autoAdvance = options.autoAdvance !== false;
      this.followSection = options.followSection !== false;
      this.onUpdate = options.onUpdate || (() => {});

      const saved = readUnitSavedState(this.unitId);
      this.rate = SPEEDS.includes(saved.rate) ? saved.rate : 1;

      if (options.initialChapterId) {
        const idx = chapters.findIndex((c) => c.id === options.initialChapterId);
        this.chapterIdx = idx >= 0 ? idx : 0;
      } else {
        const idx = saved.lastChapterId
          ? chapters.findIndex((c) => c.id === saved.lastChapterId)
          : 0;
        this.chapterIdx = idx >= 0 ? idx : 0;
      }

      const activeCh = this.currentChapter();
      const savedPos = saved.positions && activeCh ? saved.positions[activeCh.id] : 0;
      this.chunkIdx =
        typeof savedPos === 'number' && activeCh && savedPos >= 0 && savedPos < activeCh.chunks.length
          ? savedPos
          : 0;

      this.state = 'idle'; // 'idle' | 'loading' | 'playing' | 'paused'
      this.engineSource = 'google'; // 'google' | 'webspeech'
      this._sessionId = 0;
      this._audio = null;
      this._prefetchAudio = null;
      this._prefetchKey = null;
      this._googleFailures = 0;
      this._usingWebSpeech = false;
      this._highlightedEl = null;

      this._ensureNoReferrer();
      this._bindGlobalHooks();
    }

    _ensureNoReferrer() {
      if (typeof document === 'undefined') return;
      let meta = document.querySelector('meta[name="referrer"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'referrer';
        meta.content = 'no-referrer';
        document.head.appendChild(meta);
      }
    }

    _bindGlobalHooks() {
      if (typeof window === 'undefined') return;
      window.addEventListener('pagehide', () => this.stop(true));
      window.addEventListener('beforeunload', () => this.stop(true));
    }

    currentChapter() {
      return this.chapters[this.chapterIdx] || this.chapters[0];
    }

    currentChunk() {
      const ch = this.currentChapter();
      if (!ch || !ch.chunks.length) return null;
      return ch.chunks[Math.min(this.chunkIdx, ch.chunks.length - 1)];
    }

    _ttsUrl(text) {
      return `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q=${encodeURIComponent(text)}`;
    }

    _persistPosition() {
      const ch = this.currentChapter();
      if (!ch) return;
      writeUnitSavedState(this.unitId, {
        rate: this.rate,
        lastChapterId: ch.id,
        positions: { [ch.id]: this.chunkIdx }
      });
    }

    _clearAudioObjects() {
      if (this._audio) {
        try {
          this._audio.onended = null;
          this._audio.onerror = null;
          this._audio.onplaying = null;
          this._audio.pause();
          this._audio.src = '';
        } catch {}
        this._audio = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
    }

    _clearPrefetch() {
      if (this._prefetchAudio) {
        try {
          this._prefetchAudio.src = '';
        } catch {}
      }
      this._prefetchAudio = null;
      this._prefetchKey = null;
    }

    _prefetchNext() {
      if (this._googleFailures >= 3) return;
      const ch = this.currentChapter();
      if (!ch) return;
      const nextIdx = this.chunkIdx + 1;
      let nextChunk = null;
      let key = null;

      if (nextIdx < ch.chunks.length) {
        nextChunk = ch.chunks[nextIdx];
        key = `${this.chapterIdx}:${nextIdx}`;
      } else if (this.mode === 'unit' && this.autoAdvance && this.chapterIdx + 1 < this.chapters.length) {
        const nextCh = this.chapters[this.chapterIdx + 1];
        if (nextCh && nextCh.chunks.length) {
          nextChunk = nextCh.chunks[0];
          key = `${this.chapterIdx + 1}:0`;
        }
      }

      if (!nextChunk || this._prefetchKey === key) return;
      this._clearPrefetch();

      try {
        const audio = new Audio();
        audio.preload = 'auto';
        try {
          audio.referrerPolicy = 'no-referrer';
        } catch {}
        audio.src = this._ttsUrl(nextChunk.text);
        audio.load();
        this._prefetchAudio = audio;
        this._prefetchKey = key;
      } catch {}
    }

    _highlightActiveSection() {
      if (this._highlightedEl) {
        this._highlightedEl.classList.remove('audiobook-section-active');
        this._highlightedEl = null;
      }
      if (this.mode !== 'lesson' || (this.state !== 'playing' && this.state !== 'loading')) {
        return;
      }
      const chunk = this.currentChunk();
      if (!chunk || !chunk.sectionId) return;
      const secEl = document.getElementById(chunk.sectionId);
      if (!secEl) return;
      secEl.classList.add('audiobook-section-active');
      this._highlightedEl = secEl;

      if (this.followSection) {
        const rect = secEl.getBoundingClientRect();
        if (rect.top < 70 || rect.top > window.innerHeight * 0.65) {
          secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }

    _emit() {
      this._highlightActiveSection();
      this.onUpdate(this.getSnapshot());
    }

    getSnapshot() {
      const ch = this.currentChapter();
      const chunk = this.currentChunk();
      const totalChunks = ch ? ch.chunks.length : 0;
      const pct =
        totalChunks > 0
          ? Math.round(((this.chunkIdx + (this.state === 'playing' ? 0.5 : 0)) / totalChunks) * 100)
          : 0;
      return {
        state: this.state,
        engineSource: this.engineSource,
        rate: this.rate,
        autoAdvance: this.autoAdvance,
        followSection: this.followSection,
        chapterIdx: this.chapterIdx,
        chapter: ch,
        chunkIdx: this.chunkIdx,
        totalChunks,
        chunk,
        percent: Math.min(100, Math.max(0, pct))
      };
    }

    togglePlay() {
      if (this.state === 'playing' || this.state === 'loading') {
        this.pause();
      } else if (this.state === 'paused') {
        this.resume();
      } else {
        this.play();
      }
    }

    play() {
      if (window.Tamayuz && typeof window.Tamayuz.stopEnglishSpeech === 'function') {
        window.Tamayuz.stopEnglishSpeech();
      }
      document.querySelectorAll('video').forEach((v) => {
        if (!v.paused) {
          try {
            v.pause();
          } catch {}
        }
      });

      const ch = this.currentChapter();
      if (!ch || !ch.chunks.length) return;
      if (this.chunkIdx >= ch.chunks.length) this.chunkIdx = 0;

      this._playCurrentChunk();
    }

    pause() {
      if (this.state !== 'playing' && this.state !== 'loading') return;
      this._sessionId += 1;
      if (this._audio && !this._usingWebSpeech) {
        try {
          this._audio.pause();
        } catch {}
      } else if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
      this.state = 'paused';
      this._persistPosition();
      this._emit();
    }

    resume() {
      if (this.state !== 'paused') {
        this.play();
        return;
      }
      if (window.Tamayuz && typeof window.Tamayuz.stopEnglishSpeech === 'function') {
        window.Tamayuz.stopEnglishSpeech();
      }
      if (this._audio && !this._usingWebSpeech && this._audio.src) {
        const sessionId = ++this._sessionId;
        this.state = 'playing';
        this._audio.playbackRate = this.rate;
        this._audio.onended = () => {
          if (this._sessionId === sessionId) this._advanceChunk();
        };
        const p = this._audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            if (this._sessionId === sessionId) this._playCurrentChunk();
          });
        }
        this._emit();
      } else {
        this._playCurrentChunk();
      }
    }

    stop(silent = false) {
      this._sessionId += 1;
      this._clearAudioObjects();
      this._clearPrefetch();
      this.state = 'idle';
      this.chunkIdx = 0;
      if (!silent) {
        this._persistPosition();
        this._emit();
      }
    }

    setRate(newRate) {
      if (!SPEEDS.includes(newRate)) return;
      this.rate = newRate;
      writeUnitSavedState(this.unitId, { rate: newRate });
      if (this._audio && !this._usingWebSpeech) {
        try {
          this._audio.playbackRate = newRate;
        } catch {}
      }
      if (this._usingWebSpeech && this.state === 'playing') {
        this._playCurrentChunk();
        return;
      }
      this._emit();
    }

    setAutoAdvance(enabled) {
      this.autoAdvance = Boolean(enabled);
      this._emit();
    }

    setFollowSection(enabled) {
      this.followSection = Boolean(enabled);
      this._emit();
    }

    selectChapter(chapterIndex, autoPlay = true) {
      if (chapterIndex < 0 || chapterIndex >= this.chapters.length) return;
      this._sessionId += 1;
      this._clearAudioObjects();
      this._clearPrefetch();
      this.chapterIdx = chapterIndex;
      this.chunkIdx = 0;
      this._persistPosition();
      if (autoPlay) {
        this.play();
      } else {
        this.state = 'idle';
        this._emit();
      }
    }

    jumpToSection(sectionId, autoPlay = true) {
      const ch = this.currentChapter();
      if (!ch) return;
      const idx = ch.chunks.findIndex((c) => c.sectionId === sectionId && !c.isIntro);
      const targetIdx = idx >= 0 ? idx : 0;
      this.seekChunk(targetIdx, autoPlay);
    }

    seekChunk(targetIdx, autoPlay = null) {
      const ch = this.currentChapter();
      if (!ch || !ch.chunks.length) return;
      const shouldPlay =
        autoPlay === null ? this.state === 'playing' || this.state === 'loading' : autoPlay;
      this._sessionId += 1;
      this._clearAudioObjects();
      this.chunkIdx = Math.max(0, Math.min(ch.chunks.length - 1, targetIdx));
      this._persistPosition();
      if (shouldPlay) {
        this.play();
      } else {
        if (this.state !== 'idle') this.state = 'paused';
        this._emit();
      }
    }

    prevChunk() {
      if (this.chunkIdx > 0) {
        this.seekChunk(this.chunkIdx - 1);
      } else if (this.mode === 'unit' && this.chapterIdx > 0) {
        this.selectChapter(
          this.chapterIdx - 1,
          this.state === 'playing' || this.state === 'loading'
        );
      }
    }

    nextChunk() {
      const ch = this.currentChapter();
      if (!ch) return;
      if (this.chunkIdx + 1 < ch.chunks.length) {
        this.seekChunk(this.chunkIdx + 1);
      } else if (this.mode === 'unit' && this.chapterIdx + 1 < this.chapters.length) {
        this.selectChapter(
          this.chapterIdx + 1,
          this.state === 'playing' || this.state === 'loading'
        );
      }
    }

    _advanceChunk() {
      const ch = this.currentChapter();
      if (!ch) return;

      if (this.chunkIdx + 1 < ch.chunks.length) {
        this.chunkIdx += 1;
        this._persistPosition();
        this._playCurrentChunk();
        return;
      }

      if (this.mode === 'unit' && this.autoAdvance && this.chapterIdx + 1 < this.chapters.length) {
        this.chapterIdx += 1;
        this.chunkIdx = 0;
        this._persistPosition();
        this._playCurrentChunk();
        return;
      }

      this.state = 'idle';
      this.chunkIdx = 0;
      this._persistPosition();
      this._emit();
      if (window.Tamayuz && typeof window.Tamayuz.toast === 'function') {
        window.Tamayuz.toast(
          this.mode === 'unit'
            ? `اكتمل الاستماع للكتاب الصوتي لـ ${this.unitLabel}!`
            : `اكتمل الاستماع لـ ${ch.num}: ${ch.shortTitle}`
        );
      }
    }

    _playCurrentChunk() {
      const chunk = this.currentChunk();
      if (!chunk) return;

      this._clearAudioObjects();
      const sessionId = ++this._sessionId;
      this.state = 'loading';
      this._persistPosition();
      this._emit();

      if (this._googleFailures >= 3) {
        this._speakViaWebSpeech(chunk.text, sessionId);
        return;
      }

      const key = `${this.chapterIdx}:${this.chunkIdx}`;
      let audio;
      if (this._prefetchAudio && this._prefetchKey === key) {
        audio = this._prefetchAudio;
        this._prefetchAudio = null;
        this._prefetchKey = null;
      } else {
        audio = new Audio();
        audio.preload = 'auto';
        try {
          audio.referrerPolicy = 'no-referrer';
        } catch {}
        audio.src = this._ttsUrl(chunk.text);
      }

      audio.playbackRate = this.rate;
      this._audio = audio;
      this._usingWebSpeech = false;
      this.engineSource = 'google';

      let settled = false;
      const loadTimeout = setTimeout(() => {
        if (!settled && this._sessionId === sessionId && this.state === 'loading') {
          triggerFallback();
        }
      }, 6500);

      const triggerFallback = () => {
        if (settled || this._sessionId !== sessionId) return;
        settled = true;
        clearTimeout(loadTimeout);
        this._googleFailures += 1;
        this._audio = null;
        this._speakViaWebSpeech(chunk.text, sessionId);
      };

      audio.onplaying = () => {
        if (this._sessionId !== sessionId) return;
        settled = true;
        clearTimeout(loadTimeout);
        this._googleFailures = 0;
        this.state = 'playing';
        this.engineSource = 'google';
        this._emit();
        this._prefetchNext();
      };

      audio.onended = () => {
        if (this._sessionId !== sessionId) return;
        clearTimeout(loadTimeout);
        this._audio = null;
        this._advanceChunk();
      };

      audio.onerror = triggerFallback;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(triggerFallback);
      }
    }

    _speakViaWebSpeech(text, sessionId) {
      if (!('speechSynthesis' in window)) {
        if (this._sessionId === sessionId) {
          this.state = 'idle';
          this._emit();
          if (window.Tamayuz && typeof window.Tamayuz.toast === 'function') {
            window.Tamayuz.toast('تعذّر تشغيل الصوت في هذا المتصفح');
          }
        }
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ar-SA';
        utter.rate = this.rate;

        const voices = window.speechSynthesis.getVoices() || [];
        const arVoice =
          voices.find((v) => /google/i.test(v.name) && /^ar/i.test(v.lang)) ||
          voices.find((v) => /^ar[-_]SA/i.test(v.lang)) ||
          voices.find((v) => /^ar/i.test(v.lang));
        if (arVoice) utter.voice = arVoice;

        this._usingWebSpeech = true;
        this.engineSource = 'webspeech';

        utter.onstart = () => {
          if (this._sessionId !== sessionId) return;
          this.state = 'playing';
          this._emit();
        };

        utter.onend = () => {
          if (this._sessionId !== sessionId) return;
          this._advanceChunk();
        };

        utter.onerror = () => {
          if (this._sessionId !== sessionId) return;
          this.state = 'idle';
          this._emit();
        };

        this.state = 'playing';
        this._emit();
        window.speechSynthesis.speak(utter);
      } catch {
        if (this._sessionId === sessionId) {
          this.state = 'idle';
          this._emit();
        }
      }
    }
  }

  /* ----------------------------------------------------------
     أيقونات SVG لمشغل الكتاب الصوتي
     ---------------------------------------------------------- */
  const ICONS = {
    headphones:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    play:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    pause:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
    prev:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 19 22 12 13 5 13 19"/><line x1="2" y1="5" x2="2" y2="19"/><polyline points="11 19 2 12 11 5"/></svg>',
    next:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 19 2 12 11 5 11 19"/><line x1="22" y1="5" x2="22" y2="19"/><polyline points="13 19 22 12 13 5"/></svg>',
    stop:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2.5"/></svg>',
    spinner:
      '<svg class="ab-spin" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="12" cy="12" r="9" opacity="0.25"/><path d="M21 12a9 9 0 0 0-9-9" stroke-linecap="round"/></svg>',
    list:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>'
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ----------------------------------------------------------
     واجهة مشغل الكتاب الصوتي الكامل لصفحة أي وحدة (unit.html)
     ---------------------------------------------------------- */
  function mountUnitAudiobook(containerId, options = {}) {
    const host = document.getElementById(containerId);
    if (!host) return null;

    const config = resolveUnitConfig(options);
    const chapters = buildChapters(config);
    if (!chapters.length) return null;

    const totalSec = chapters.reduce((acc, c) => acc + c.estSeconds, 0);
    const labelEsc = escapeHtml(config.unitLabel);

    host.setAttribute('data-no-tts', '');
    host.className = 'audiobook-card audiobook-unit';
    host.setAttribute('aria-label', `الكتاب الصوتي لـ ${config.unitLabel}`);

    host.innerHTML = `
      <div class="ab-header">
        <div class="ab-title-group">
          <div class="ab-icon-badge">${ICONS.headphones}</div>
          <div>
            <div class="ab-eyebrow-row">
              <span class="ab-pill ab-pill-amber">الكتاب الصوتي • ${labelEsc}</span>
              <span class="ab-pill ab-pill-engine" data-ab-engine>Google Text-to-Speech</span>
              <span class="ab-duration-tag">${chapters.length} فصول • ${formatTotalDuration(totalSec)}</span>
            </div>
            <h2 class="ab-heading">استمع إلى ${labelEsc} ككتاب صوتي متكامل</h2>
            <p class="ab-subheading">تصفّح المحاور صوتياً أثناء التنقل أو المراجعة، مع تحكم بالسرعة والانتقال السلس بين الفصول.</p>
          </div>
        </div>
        <div class="ab-header-actions">
          <label class="ab-toggle-chip" title="الانتقال التلقائي للفصل التالي عند انتهاء الفصل الحالي">
            <input type="checkbox" data-ab-auto checked>
            <span>تشغيل متواصل للفصول</span>
          </label>
          <button type="button" class="ab-chapters-toggle" data-ab-toggle-chapters aria-expanded="false">
            ${ICONS.list}
            <span>فهرس الفصول (${chapters.length})</span>
          </button>
        </div>
      </div>

      <div class="ab-player-bar">
        <div class="ab-controls">
          <button type="button" class="ab-play-btn" data-ab-play aria-label="تشغيل الكتاب الصوتي">
            ${ICONS.play}
          </button>
          <button type="button" class="ab-ctrl-btn" data-ab-prev title="الفقرة السابقة" aria-label="الفقرة السابقة">
            ${ICONS.prev}
          </button>
          <button type="button" class="ab-ctrl-btn" data-ab-next title="الفقرة التالية" aria-label="الفقرة التالية">
            ${ICONS.next}
          </button>
          <button type="button" class="ab-ctrl-btn" data-ab-stop title="إيقاف وإعادة من البداية" aria-label="إيقاف">
            ${ICONS.stop}
          </button>
        </div>

        <div class="ab-track-area">
          <div class="ab-now-meta">
            <span class="ab-now-chapter" data-ab-now-chapter></span>
            <span class="ab-now-counter" data-ab-counter></span>
          </div>
          <div class="ab-progress-wrap" data-ab-scrub role="slider" tabindex="0" aria-label="تقدم الاستماع في الفصل الحالي" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <div class="ab-progress-track">
              <div class="ab-progress-fill" data-ab-progress style="width:0%"></div>
            </div>
          </div>
        </div>

        <div class="ab-speed-group" role="group" aria-label="سرعة القراءة">
          ${SPEEDS.map(
            (spd) =>
              `<button type="button" class="ab-speed-btn" data-ab-speed="${spd}" dir="ltr">${spd}×</button>`
          ).join('')}
        </div>
      </div>

      <div class="ab-caption-box" aria-live="polite">
        <div class="ab-eq" data-ab-eq aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>
        <div class="ab-caption-content">
          <span class="ab-caption-sec" data-ab-section-label></span>
          <p class="ab-caption-text" data-ab-caption></p>
        </div>
      </div>

      <div class="ab-chapters-drawer" data-ab-chapters hidden>
        <div class="ab-chapters-grid">
          ${chapters
            .map(
              (ch, i) => `
              <div class="ab-chapter-item" data-ab-chapter="${i}">
                <button type="button" class="ab-chapter-play" data-ab-pick="${i}">
                  <span class="ab-chapter-num">${i + 1}</span>
                  <span class="ab-chapter-info">
                    <strong>${escapeHtml(ch.num)}: ${escapeHtml(ch.shortTitle)}</strong>
                    <span>${ch.sections.length} أقسام • ${formatDuration(ch.estSeconds)}</span>
                  </span>
                  <span class="ab-chapter-state" data-ab-ch-state="${i}">▶</span>
                </button>
                <a href="${escapeHtml(ch.href)}" class="ab-chapter-open" title="فتح المحور التفاعلي">فتح</a>
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `;

    const els = {
      playBtn: host.querySelector('[data-ab-play]'),
      prevBtn: host.querySelector('[data-ab-prev]'),
      nextBtn: host.querySelector('[data-ab-next]'),
      stopBtn: host.querySelector('[data-ab-stop]'),
      autoCheck: host.querySelector('[data-ab-auto]'),
      toggleChaptersBtn: host.querySelector('[data-ab-toggle-chapters]'),
      chaptersDrawer: host.querySelector('[data-ab-chapters]'),
      scrub: host.querySelector('[data-ab-scrub]'),
      progressFill: host.querySelector('[data-ab-progress]'),
      nowChapter: host.querySelector('[data-ab-now-chapter]'),
      counter: host.querySelector('[data-ab-counter]'),
      sectionLabel: host.querySelector('[data-ab-section-label]'),
      caption: host.querySelector('[data-ab-caption]'),
      enginePill: host.querySelector('[data-ab-engine]'),
      eq: host.querySelector('[data-ab-eq]'),
      speedBtns: Array.from(host.querySelectorAll('[data-ab-speed]')),
      chapterItems: Array.from(host.querySelectorAll('[data-ab-chapter]'))
    };

    const engine = new ArabicAudiobookEngine(chapters, {
      unitId: config.unitId,
      unitLabel: config.unitLabel,
      mode: 'unit',
      autoAdvance: true,
      onUpdate(snap) {
        const isPlaying = snap.state === 'playing';
        const isLoading = snap.state === 'loading';
        const isActive = isPlaying || isLoading;

        host.classList.toggle('is-playing', isPlaying);
        host.classList.toggle('is-loading', isLoading);

        els.playBtn.innerHTML = isLoading ? ICONS.spinner : isPlaying ? ICONS.pause : ICONS.play;
        els.playBtn.setAttribute(
          'aria-label',
          isPlaying ? 'إيقاف مؤقت للكتاب الصوتي' : 'تشغيل الكتاب الصوتي'
        );
        els.eq.classList.toggle('is-active', isPlaying);

        els.enginePill.textContent =
          snap.engineSource === 'google'
            ? 'Google Text-to-Speech'
            : 'صوت المتصفح العربي (بديل)';

        if (snap.chapter) {
          els.nowChapter.textContent = `${snap.chapter.num}: ${snap.chapter.shortTitle}`;
          els.counter.textContent = `الفصل ${snap.chapterIdx + 1} من ${chapters.length} • الفقرة ${snap.chunkIdx + 1} / ${snap.totalChunks}`;
        }

        els.progressFill.style.width = `${snap.percent}%`;
        els.scrub.setAttribute('aria-valuenow', String(snap.percent));

        if (snap.chunk) {
          els.sectionLabel.textContent = snap.chunk.sectionTitle || '';
          els.caption.textContent =
            snap.state === 'idle' && snap.chunkIdx === 0
              ? `اضغط على زر التشغيل للاستماع إلى «${snap.chapter.shortTitle}» بصوت عربي واضح.`
              : snap.chunk.text;
        }

        els.speedBtns.forEach((btn) => {
          btn.classList.toggle('active', Number(btn.dataset.abSpeed) === snap.rate);
        });

        els.chapterItems.forEach((item) => {
          const idx = Number(item.dataset.abChapter);
          const isCurrent = idx === snap.chapterIdx;
          item.classList.toggle('is-current', isCurrent);
          const stateEl = item.querySelector('[data-ab-ch-state]');
          if (stateEl) {
            stateEl.textContent = isCurrent && isActive ? '❚❚' : '▶';
          }
        });
      }
    });

    els.playBtn.addEventListener('click', () => engine.togglePlay());
    els.prevBtn.addEventListener('click', () => engine.prevChunk());
    els.nextBtn.addEventListener('click', () => engine.nextChunk());
    els.stopBtn.addEventListener('click', () => engine.stop());
    els.autoCheck.addEventListener('change', (e) => engine.setAutoAdvance(e.target.checked));

    els.toggleChaptersBtn.addEventListener('click', () => {
      const willOpen = els.chaptersDrawer.hidden;
      els.chaptersDrawer.hidden = !willOpen;
      els.toggleChaptersBtn.setAttribute('aria-expanded', String(willOpen));
      els.toggleChaptersBtn.classList.toggle('active', willOpen);
    });

    els.speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => engine.setRate(Number(btn.dataset.abSpeed)));
    });

    host.querySelectorAll('[data-ab-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.abPick);
        if (idx === engine.chapterIdx && (engine.state === 'playing' || engine.state === 'paused')) {
          engine.togglePlay();
        } else {
          engine.selectChapter(idx, true);
        }
      });
    });

    const handleScrub = (clientX) => {
      const rect = els.scrub.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.max(0, Math.min(1, (rect.right - clientX) / rect.width));
      const total = engine.currentChapter().chunks.length;
      const target = Math.min(total - 1, Math.floor(ratio * total));
      engine.seekChunk(target);
    };

    els.scrub.addEventListener('click', (e) => handleScrub(e.clientX));
    els.scrub.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        engine.nextChunk();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        engine.prevChunk();
      }
    });

    const heroBtn = config.heroButtonId ? document.getElementById(config.heroButtonId) : null;
    if (heroBtn) {
      heroBtn.addEventListener('click', () => {
        host.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (engine.state !== 'playing') {
          engine.play();
        }
      });
    }

    engine._emit();
    window.TamayuzAudiobook._activeEngine = engine;
    return engine;
  }

  /* ----------------------------------------------------------
     واجهة شريط الكتاب الصوتي لأي درس (lesson.html)
     ---------------------------------------------------------- */
  function mountLessonAudiobook(containerId, topicId, options = {}) {
    const host = document.getElementById(containerId);
    if (!host) return null;

    const config = resolveUnitConfig(options);
    const allChapters = buildChapters(config, topicId);
    const chapter =
      allChapters.find((c) => c.id === topicId) ||
      buildDomFallbackChapter(topicId, config) ||
      allChapters[0];

    if (!chapter || !chapter.chunks.length) return null;

    host.setAttribute('data-no-tts', '');
    host.className = 'audiobook-card audiobook-lesson';
    host.setAttribute('aria-label', `الكتاب الصوتي لـ ${chapter.shortTitle}`);

    host.innerHTML = `
      <div class="ab-lesson-top">
        <div class="ab-lesson-lead">
          <button type="button" class="ab-play-btn ab-play-btn-sm" data-ab-play aria-label="استمع لهذا المحور ككتاب صوتي">
            ${ICONS.play}
          </button>
          <div class="ab-lesson-meta">
            <div class="ab-eyebrow-row">
              <span class="ab-pill ab-pill-mint">${ICONS.headphones} استمع للمحور ككتاب صوتي</span>
              <span class="ab-pill ab-pill-engine" data-ab-engine>Google TTS</span>
              <span class="ab-duration-tag">⏱ ${formatDuration(chapter.estSeconds)}</span>
            </div>
            <div class="ab-lesson-sub" data-ab-section-label>جاهز للاستماع — ${escapeHtml(chapter.shortTitle)}</div>
          </div>
        </div>

        <div class="ab-lesson-tools">
          <div class="ab-controls ab-controls-compact">
            <button type="button" class="ab-ctrl-btn" data-ab-prev title="الفقرة السابقة" aria-label="الفقرة السابقة">
              ${ICONS.prev}
            </button>
            <button type="button" class="ab-ctrl-btn" data-ab-next title="الفقرة التالية" aria-label="الفقرة التالية">
              ${ICONS.next}
            </button>
            <button type="button" class="ab-ctrl-btn" data-ab-stop title="إيقاف" aria-label="إيقاف">
              ${ICONS.stop}
            </button>
          </div>
          <div class="ab-speed-group" role="group" aria-label="سرعة القراءة">
            ${SPEEDS.map(
              (spd) =>
                `<button type="button" class="ab-speed-btn" data-ab-speed="${spd}" dir="ltr">${spd}×</button>`
            ).join('')}
          </div>
        </div>
      </div>

      <div class="ab-lesson-progress-row">
        <div class="ab-progress-wrap" data-ab-scrub role="slider" tabindex="0" aria-label="تقدم الاستماع في المحور" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="ab-progress-track">
            <div class="ab-progress-fill" data-ab-progress style="width:0%"></div>
          </div>
        </div>
        <span class="ab-now-counter" data-ab-counter>1 / ${chapter.chunks.length}</span>
      </div>

      <div class="ab-caption-box ab-caption-compact" data-ab-caption-wrap>
        <div class="ab-eq" data-ab-eq aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>
        <p class="ab-caption-text" data-ab-caption></p>
        <label class="ab-follow-chip" title="تظليل القسم المقروء والانتقال إليه تلقائياً">
          <input type="checkbox" data-ab-follow checked>
          <span>تتبع النص</span>
        </label>
      </div>

      ${
        chapter.sections.length > 1
          ? `<div class="ab-sec-pills" aria-label="الاستماع من قسم محدد">
              <span class="ab-sec-pills-label">ابدأ من قسم:</span>
              ${chapter.sections
                .map(
                  (sec) =>
                    `<button type="button" class="ab-sec-pill" data-ab-sec="${escapeHtml(sec.id)}">${escapeHtml(sec.title)}</button>`
                )
                .join('')}
            </div>`
          : ''
      }
    `;

    const els = {
      playBtn: host.querySelector('[data-ab-play]'),
      prevBtn: host.querySelector('[data-ab-prev]'),
      nextBtn: host.querySelector('[data-ab-next]'),
      stopBtn: host.querySelector('[data-ab-stop]'),
      followCheck: host.querySelector('[data-ab-follow]'),
      scrub: host.querySelector('[data-ab-scrub]'),
      progressFill: host.querySelector('[data-ab-progress]'),
      counter: host.querySelector('[data-ab-counter]'),
      sectionLabel: host.querySelector('[data-ab-section-label]'),
      caption: host.querySelector('[data-ab-caption]'),
      enginePill: host.querySelector('[data-ab-engine]'),
      eq: host.querySelector('[data-ab-eq]'),
      speedBtns: Array.from(host.querySelectorAll('[data-ab-speed]')),
      secPills: Array.from(host.querySelectorAll('[data-ab-sec]'))
    };

    const engine = new ArabicAudiobookEngine([chapter], {
      unitId: config.unitId,
      unitLabel: config.unitLabel,
      mode: 'lesson',
      initialChapterId: chapter.id,
      autoAdvance: false,
      followSection: true,
      onUpdate(snap) {
        const isPlaying = snap.state === 'playing';
        const isLoading = snap.state === 'loading';

        host.classList.toggle('is-playing', isPlaying);
        host.classList.toggle('is-loading', isLoading);

        els.playBtn.innerHTML = isLoading ? ICONS.spinner : isPlaying ? ICONS.pause : ICONS.play;
        els.playBtn.setAttribute(
          'aria-label',
          isPlaying ? 'إيقاف مؤقت للاستماع' : 'تشغيل الكتاب الصوتي للمحور'
        );
        els.eq.classList.toggle('is-active', isPlaying);

        els.enginePill.textContent =
          snap.engineSource === 'google' ? 'Google TTS' : 'صوت المتصفح';

        els.progressFill.style.width = `${snap.percent}%`;
        els.scrub.setAttribute('aria-valuenow', String(snap.percent));
        els.counter.textContent = `الفقرة ${snap.chunkIdx + 1} / ${snap.totalChunks}`;

        if (snap.chunk) {
          els.sectionLabel.textContent =
            snap.state === 'idle' && snap.chunkIdx === 0
              ? `جاهز للاستماع — ${chapter.sections.length} أقسام مقروءة بصوت واضح`
              : `يُقرأ الآن: ${snap.chunk.sectionTitle}`;
          els.caption.textContent =
            snap.state === 'idle' && snap.chunkIdx === 0
              ? `اضغط على زر التشغيل لتحويل هذا المحور إلى كتاب صوتي مسموع.`
              : snap.chunk.text;
        }

        els.speedBtns.forEach((btn) => {
          btn.classList.toggle('active', Number(btn.dataset.abSpeed) === snap.rate);
        });

        const activeSecId = snap.chunk ? snap.chunk.sectionId : null;
        els.secPills.forEach((pill) => {
          pill.classList.toggle(
            'active',
            Boolean(
              activeSecId &&
                pill.dataset.abSec === activeSecId &&
                (isPlaying || snap.state === 'paused' || isLoading)
            )
          );
        });
      }
    });

    els.playBtn.addEventListener('click', () => engine.togglePlay());
    els.prevBtn.addEventListener('click', () => engine.prevChunk());
    els.nextBtn.addEventListener('click', () => engine.nextChunk());
    els.stopBtn.addEventListener('click', () => engine.stop());
    els.followCheck.addEventListener('change', (e) => engine.setFollowSection(e.target.checked));

    els.speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => engine.setRate(Number(btn.dataset.abSpeed)));
    });

    els.secPills.forEach((pill) => {
      pill.addEventListener('click', () => engine.jumpToSection(pill.dataset.abSec, true));
    });

    const handleScrub = (clientX) => {
      const rect = els.scrub.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.max(0, Math.min(1, (rect.right - clientX) / rect.width));
      const total = chapter.chunks.length;
      const target = Math.min(total - 1, Math.floor(ratio * total));
      engine.seekChunk(target);
    };

    els.scrub.addEventListener('click', (e) => handleScrub(e.clientX));
    els.scrub.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        engine.nextChunk();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        engine.prevChunk();
      }
    });

    engine._emit();
    window.TamayuzAudiobook._activeEngine = engine;
    return engine;
  }

  window.TamayuzAudiobook = {
    _activeEngine: null,
    registerUnit(unitId, config) {
      if (!unitId) return;
      UNIT_REGISTRY[unitId] = { ...(UNIT_REGISTRY[unitId] || {}), ...(config || {}) };
    },
    mountUnitAudiobook,
    mountLessonAudiobook,
    pauseActive() {
      if (
        this._activeEngine &&
        (this._activeEngine.state === 'playing' || this._activeEngine.state === 'loading')
      ) {
        this._activeEngine.pause();
      }
    }
  };
})();
