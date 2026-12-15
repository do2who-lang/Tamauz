/* ==========================================================
   منصة تمايز (Tamayuz) — المحتوى العلمي الكامل للوحدة الثانية
   تغطية شاملة لملف: الوحدة الثانية لموقع تمايز.docx
   (المحاور 2–8 + الخاتمة والمراجع + بيانات المسار الكامل)
   ========================================================== */

window.UNIT2_TOPICS = [
  {
    id: 'ld',
    num: 'المحور 1',
    ordinal: 'المحور الأول',
    badge: 'الوحدة الثانية • المحور 1 من 8',
    title: 'صعوبات التعلم (Learning Disabilities)',
    shortTitle: 'صعوبات التعلم (LD)',
    unitTitle: 'صعوبات التعلم (Learning Disabilities)',
    href: 'lesson.html?topic=ld'
  },
  {
    id: 'adhd',
    num: 'المحور 2',
    ordinal: 'المحور الثاني',
    badge: 'الوحدة الثانية • المحور 2 من 8',
    title: 'اضطراب نقص الانتباه وفرط الحركة (ADHD)',
    shortTitle: 'فرط الحركة وتشتت الانتباه (ADHD)',
    unitTitle: 'اضطراب نقص الانتباه وفرط الحركة (ADHD)',
    href: 'lesson.html?topic=adhd'
  },
  {
    id: 'ebd',
    num: 'المحور 3',
    ordinal: 'المحور الثالث',
    badge: 'الوحدة الثانية • المحور 3 من 8',
    title: 'الاضطراب الانفعالي والسلوكي (EBD)',
    shortTitle: 'الاضطراب الانفعالي والسلوكي (EBD)',
    unitTitle: 'الاضطراب الانفعالي والسلوكي (EBD)',
    href: 'lesson.html?topic=ebd'
  },
  {
    id: 'comm',
    num: 'المحور 4',
    ordinal: 'المحور الرابع',
    badge: 'الوحدة الثانية • المحور 4 من 8',
    title: 'اضطرابات التواصل (Communication Disorders)',
    shortTitle: 'اضطرابات التواصل (Levelt / AAC)',
    unitTitle: 'اضطرابات التواصل ونموذج ليفيلت',
    href: 'lesson.html?topic=comm'
  },
  {
    id: 'dhh',
    num: 'المحور 5',
    ordinal: 'المحور الخامس',
    badge: 'الوحدة الثانية • المحور 5 من 8',
    title: 'الطلاب الصم وضعاف السمع (Deaf and Hard of Hearing)',
    shortTitle: 'الصم وضعاف السمع (1-3-6)',
    unitTitle: 'الطلاب الصم وضعاف السمع (نظام 1-3-6)',
    href: 'lesson.html?topic=dhh'
  },
  {
    id: 'vi',
    num: 'المحور 6',
    ordinal: 'المحور السادس',
    badge: 'الوحدة الثانية • المحور 6 من 8',
    title: 'الإعاقة البصرية (Visual Impairment)',
    shortTitle: 'الإعاقة البصرية (ECC)',
    unitTitle: 'الإعاقة البصرية والمنهج الموسع (ECC)',
    href: 'lesson.html?topic=vi'
  },
  {
    id: 'asd',
    num: 'المحور 7',
    ordinal: 'المحور السابع',
    badge: 'الوحدة الثانية • المحور 7 من 8',
    title: 'اضطراب طيف التوحد (Autism Spectrum Disorder - ASD)',
    shortTitle: 'اضطراب طيف التوحد (ASD)',
    unitTitle: 'اضطراب طيف التوحد (ASD)',
    href: 'lesson.html?topic=asd'
  },
  {
    id: 'smd',
    num: 'المحور 8',
    ordinal: 'المحور الثامن',
    badge: 'الوحدة الثانية • المحور 8 من 8',
    title: 'الإعاقات الشديدة والمتعددة (Severe and Multiple Disabilities)',
    shortTitle: 'الإعاقات الشديدة والمتعددة',
    unitTitle: 'الإعاقات الشديدة والمتعددة والرشد المدعوم',
    href: 'lesson.html?topic=smd'
  },
  {
    id: 'summary',
    num: 'الخاتمة والمراجع',
    ordinal: 'الخاتمة والمراجع',
    badge: 'الوحدة الثانية • الخاتمة والمراجع العلمية',
    title: 'الخاتمة التركيبية والمراجع العلمية للوحدة الثانية',
    shortTitle: 'خاتمة الوحدة و109 مرجعاً',
    unitTitle: 'خاتمة الوحدة الثانية والمراجع العلمية (109 مرجعاً)',
    href: 'lesson.html?topic=summary'
  }
];

window.UNIT2_CONTENT = {
  /* ========================================================
     المحور 2: اضطراب نقص الانتباه وفرط الحركة (ADHD)
     ======================================================== */
  adhd: {
    jumps: [
      { id: 'adhd-video', label: '🎬 الفيديو' },
      { id: 'adhd-concept', label: '1. المفهوم والأنماط' },
      { id: 'adhd-dsm5', label: '2. معايير DSM-5' },
      { id: 'adhd-causes', label: '3. الأسباب' },
      { id: 'adhd-treatment', label: '4. التأثير والعلاج المتكامل' },
      { id: 'adhd-adults', label: '5. استمراريته بالبلوغ' },
      { id: 'adhd-check', label: '✓ تحقق سريع' }
    ],
    html: `
      <section class="video-slot" id="adhd-video">
        <span class="badge badge-amber" style="position:relative; z-index:2;">موضع فيديو تعليمي — المحور الثاني</span>
        <button type="button" class="play-btn-circle" onclick="Tamayuz.toast('هنا يُعرض مقطع الفيديو التوضيحي لاضطراب ADHD في النسخة النهائية')">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
        </button>
        <div style="position:relative; z-index:2;">
          <h3 style="margin:0 0 4px; font-size:1.2rem;">فيديو: التمييز بين أنماط ADHD الثلاثة داخل الفصل الدراسي</h3>
          <p style="margin:0; font-size:0.88rem; color:rgba(255,255,255,0.82);">مدة مقترحة: 3:50 دقيقة • يتضمن سيناريوهات صفية تطبيقية</p>
        </div>
      </section>

      <section class="lesson-section" id="adhd-concept">
        <h2>1. مفهوم الاضطراب وأنماطه الرئيسية</h2>
        <p style="color:var(--text-body);">
          <strong>اضطراب نقص الانتباه وفرط الحركة (<span class="term-en">ADHD</span>)</strong> هو اضطراب نمائي عصبي يبدأ في الطفولة، ويتميز بنمط مستمر من نقص الانتباه و/أو فرط الحركة والاندفاعية يؤثر في الأداء الأكاديمي والاجتماعي والمهني. وينقسم الاضطراب إلى ثلاثة أنماط رئيسية:
        </p>
        <div class="timeline-3col">
          <div class="strategy-card">
            <span class="badge badge-mint" style="margin-bottom:8px;">النمط الأول</span>
            <h4>النمط الذي يغلب عليه نقص الانتباه</h4>
            <p>صعوبة التركيز، النسيان، صعوبة إكمال الواجبات، فقدان الأدوات، وضعف التنظيم.</p>
          </div>
          <div class="strategy-card">
            <span class="badge badge-amber" style="margin-bottom:8px;">النمط الثاني</span>
            <h4>النمط الذي يغلب عليه فرط الحركة والاندفاعية</h4>
            <p>كثرة الحركة والتململ، صعوبة الجلوس، التحدث المفرط، مقاطعة الآخرين، وصعوبة انتظار الدور.</p>
          </div>
          <div class="strategy-card">
            <span class="badge badge-mint" style="margin-bottom:8px;">النمط الثالث</span>
            <h4>النمط المشترك</h4>
            <p>اجتماع أعراض نقص الانتباه مع أعراض فرط الحركة والاندفاعية معاً بصورة تؤثر في الأداء اليومي.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="adhd-dsm5">
        <h2>2. معايير التشخيص وفق الدليل التشخيصي <span class="term-en">DSM-5</span></h2>
        <p style="color:var(--text-muted); margin-top:-6px; font-size:0.9rem;">وفقاً للجمعية الأمريكية للأطباء النفسيين <span class="cite-pill">APA, 2013</span>:</p>
        <div class="card card-sand" style="padding:20px 24px;">
          <ul style="margin:0; padding-right:20px; color:var(--text-body); display:grid; gap:10px;">
            <li>استمرار الأعراض لمدة <strong>لا تقل عن ستة أشهر</strong> بصورة غير متناسبة مع المستوى النمائي.</li>
            <li>ظهور بعض الأعراض <strong>قبل سن 12 عاماً</strong>.</li>
            <li>ظهور الأعراض في <strong>بيئتين أو أكثر</strong> مثل المنزل والمدرسة.</li>
            <li><strong>تأثير الأعراض المباشر</strong> على الأداء الأكاديمي أو الاجتماعي أو المهني، وألّا تكون مفسرة باضطراب آخر.</li>
            <li>
              <strong>عدد الأعراض المطلوبة:</strong>
              <ul style="margin:6px 0 0; padding-right:20px; display:grid; gap:4px;">
                <li><strong>الأطفال حتى عمر 16 سنة:</strong> 6 أعراض على الأقل من إحدى المجموعتين أو كلتيهما.</li>
                <li><strong>المراهقون والبالغون (17 سنة فأكثر):</strong> 5 أعراض على الأقل من إحدى المجموعتين.</li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <section class="lesson-section" id="adhd-causes">
        <h2>3. الأسباب والعوامل المسببة <span class="badge badge-mint" style="font-size:0.76rem;">عنصر تفاعلي</span></h2>
        <div class="tabs-bar" role="tablist">
          <button type="button" class="tab-btn active" data-tab="adhd-c-gen">عوامل وراثية</button>
          <button type="button" class="tab-btn" data-tab="adhd-c-neuro">عوامل عصبية</button>
          <button type="button" class="tab-btn" data-tab="adhd-c-env">عوامل بيئية</button>
        </div>
        <div class="tab-panel active" id="adhd-c-gen">
          <strong style="color:var(--teal-dark);">العوامل الوراثية:</strong>
          <p style="margin:6px 0 0; color:var(--text-body);">وجود تاريخ عائلي للاضطراب، مما يشير إلى دور وراثي ملحوظ في القابلية للإصابة.</p>
        </div>
        <div class="tab-panel" id="adhd-c-neuro">
          <strong style="color:var(--teal-dark);">العوامل العصبية:</strong>
          <p style="margin:6px 0 0; color:var(--text-body);">اختلافات ونماذج نمو غير متناظرة في بنية الدماغ ووظائفه، لا سيما المناطق المرتبطة بالانتباه والضبط التنفيذي.</p>
        </div>
        <div class="tab-panel" id="adhd-c-env">
          <strong style="color:var(--teal-dark);">العوامل البيئية:</strong>
          <p style="margin:6px 0 0; color:var(--text-body);">التعرض للمواد الضارة أثناء فترة الحمل أو في مرحلة الطفولة المبكرة.</p>
        </div>

        <div class="alert-caution">
          <strong>تصحيح شائع (حقيقة علمية):</strong> تؤكد الأدبيات العلمية عدم وجود أدلة كافية تثبت أن تناول السكر بمفرده يسبب اضطراب <span class="term-en">ADHD</span>
          <span class="cite-pill">Barkley et al., 2008; Wolraich et al., 1994</span>.
        </div>
      </section>

      <section class="lesson-section" id="adhd-treatment">
        <h2>4. أبعاد التأثير والعلاج المتكامل</h2>
        <p style="color:var(--text-body);">يؤثر الاضطراب في أربعة أبعاد متداخلة في حياة الطالب:</p>
        <div class="stages-grid" style="margin-bottom:20px;">
          <div class="stage-card">
            <div class="stage-num">1</div>
            <h4>أكاديمياً</h4>
            <p>التشتت وصعوبة إكمال المهام وتنظيم الواجبات الدراسية.</p>
          </div>
          <div class="stage-card">
            <div class="stage-num">2</div>
            <h4>اجتماعياً</h4>
            <p>صعوبة بناء الصداقات والحفاظ عليها ومراعاة الدور الاجتماعي.</p>
          </div>
          <div class="stage-card">
            <div class="stage-num">3</div>
            <h4>نفسياً</h4>
            <p>الشعور بالإحباط المتكرر وانخفاض تقدير الذات.</p>
          </div>
          <div class="stage-card">
            <div class="stage-num">4</div>
            <h4>سلوكياً</h4>
            <p>الاندفاعية وصعوبة كبح الاستجابات غير المخططة.</p>
          </div>
        </div>

        <p style="color:var(--text-body);">
          وتشير دراسات المجموعة التعاونية <span class="cite-pill">MTA Cooperative Group, 1999, 2004</span> إلى أن <strong>العلاج المتكامل</strong> يشمل ثلاثة أركان رئيسية:
        </p>
        <div class="timeline-3col">
          <div class="strategy-card">
            <h4>💊 العلاج الدوائي</h4>
            <p>أدوية يحددها الطبيب المختص بدقة للمساعدة في تحسين التركيز والضبط السلوكي.</p>
          </div>
          <div class="strategy-card">
            <h4>⭐ العلاج السلوكي</h4>
            <p>استخدام التعزيز الإيجابي الممنهج والتدريب على مهارات ضبط النفس وإدارة السلوك.</p>
          </div>
          <div class="strategy-card">
            <h4>🏫 دعم الأسرة والتنسيق المدرسي</h4>
            <p>الروتين اليومي الواضح، التعليمات القصيرة، تقليل المشتتات، وتوفير فترات الراحة الحركية <span class="cite-pill">Barkley, 2004; Weyandt, 2007; McIntosh et al., 2009</span>.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="adhd-adults">
        <h2>5. استمرارية الاضطراب لدى البالغين</h2>
        <p style="color:var(--text-body);">
          قد يستمر اضطراب <span class="term-en">ADHD</span> خلال مرحلة البلوغ، وتتغير مظاهره لتشمل: <strong>صعوبة إدارة الوقت، التأجيل السلوكي، عدم إكمال المهام، ومشكلات العلاقات والعمل</strong>
          <span class="cite-pill">Kessler et al., 2006; APA, 2013</span>.
        </p>
        <div class="stat-callout">
          <div class="stat-callout-num" style="font-size:1.2rem;">رسالة توعوية</div>
          <div style="color:var(--text-body); font-size:0.94rem;">
            <strong>الاضطراب ليس كسلاً أو سوء تربية</strong>، بل حالة عصبية نمائية تتطلب التفهم والدعم الممنهج المتكامل بين الأسرة والمدرسة والمختصين.
          </div>
        </div>
      </section>

      <section class="knowledge-check" id="adhd-check" data-kc-correct="✓ صحيح! وفق DSM-5 يُشترط ظهور الأعراض في بيئتين أو أكثر لمدة لا تقل عن 6 أشهر وقبل سن 12 عاماً." data-kc-wrong="✗ راجعي معايير DSM-5 في الأعلى: يُشترط ظهور الأعراض في بيئتين أو أكثر (مثل المنزل والمدرسة).">
        <span class="badge badge-amber">تحقق سريع من فهمك (نشاط تفاعلي غير مُقيّم)</span>
        <h3 style="margin:10px 0 4px; color:var(--teal-dark); font-size:1.08rem;">
          وفقاً لمعايير DSM-5، أي شرط مما يلي يُعد أساسياً لتشخيص اضطراب ADHD لدى طالب في الصف الخامس؟
        </h3>
        <div class="kc-options">
          <button type="button" class="kc-option" data-correct="true">استمرار الأعراض 6 أشهر على الأقل، وظهورها في بيئتين أو أكثر، وبدايتها قبل سن 12 عاماً</button>
          <button type="button" class="kc-option" data-correct="false">ظهور الأعراض داخل الفصل الدراسي فقط خلال الأسابيع الأربعة الأخيرة</button>
          <button type="button" class="kc-option" data-correct="false">وجود علاقة مباشرة بين تناول السكريات وفرط الحركة</button>
        </div>
        <div class="kc-feedback" style="margin-top:12px; font-weight:700; font-size:0.92rem;"></div>
      </section>
    `
  },

  /* ========================================================
     المحور 3: الاضطراب الانفعالي والسلوكي (EBD)
     ======================================================== */
  ebd: {
    jumps: [
      { id: 'ebd-concept', label: '1. المفهوم وDSM-5' },
      { id: 'ebd-causes', label: '2. العوامل المسببة' },
      { id: 'ebd-categories', label: '3. الفئات التشخيصية' },
      { id: 'ebd-behavior', label: '4. الخارجية والداخلية' },
      { id: 'ebd-intervention', label: '5. التقييم وMTSS/FBA' },
      { id: 'ebd-check', label: '✓ تحقق سريع' }
    ],
    html: `
      <section class="lesson-section" id="ebd-concept">
        <h2>1. مفهوم الاضطراب الانفعالي والسلوكي (<span class="term-en">EBD</span>) والتعريف وفق <span class="term-en">DSM-5</span></h2>
        <p style="color:var(--text-body);">
          تظهر الاضطرابات الانفعالية والسلوكية في صورة صعوبات مستمرة ومتكررة في التحكم بالمشاعر، أو السلوك العدواني، أو القلق الشديد، أو الانسحاب الاجتماعي، مما يؤثر سلباً في التكيف المدرسي والاجتماعي.
        </p>
        <div class="stat-callout">
          <div class="stat-callout-num" style="font-size:1.15rem;">ملاحظة تشخيصية هامة</div>
          <div style="color:var(--text-body); font-size:0.94rem;">
            لا يصنف الدليل التشخيصي والإحصائي الخامس (<span class="term-en">DSM-5</span>) الاضطرابات الانفعالية والسلوكية كتشخيص مستقل بحد ذاته، بل يندرج هذا <strong>المفهوم التعليمي</strong> تحت مجموعة من الفئات التشخيصية النفسية والنمائية المتعددة
            <span class="cite-pill">APA, 2013; Kauffman &amp; Landrum, 2009</span>.
          </div>
        </div>
      </section>

      <section class="lesson-section" id="ebd-causes">
        <h2>2. العوامل المسببة متعددة الأبعاد <span class="badge badge-mint" style="font-size:0.76rem;">عنصر تفاعلي</span></h2>
        <p style="color:var(--text-muted); margin-top:-6px; font-size:0.9rem;">تنتج الاضطرابات الانفعالية والسلوكية عن تفاعل معقد بين ثلاثة مجالات رئيسية:</p>
        <div class="tabs-bar" role="tablist">
          <button type="button" class="tab-btn active" data-tab="ebd-c-bio">العوامل البيولوجية</button>
          <button type="button" class="tab-btn" data-tab="ebd-c-fam">العوامل الأسرية</button>
          <button type="button" class="tab-btn" data-tab="ebd-c-sch">العوامل المدرسية والبيئية</button>
        </div>
        <div class="tab-panel active" id="ebd-c-bio">
          <strong style="color:var(--teal-dark);">العوامل البيولوجية:</strong>
          <p style="margin:6px 0 0; color:var(--text-body);">الاستعداد الوراثي <span class="cite-pill">McGuffin &amp; Thapar, 1997; Plomin, 1995</span>، وإصابات الدماغ، واختلافات المزاج الفطرية <span class="cite-pill">Thomas et al., 1968; Keogh, 2003</span>.</p>
        </div>
        <div class="tab-panel" id="ebd-c-fam">
          <strong style="color:var(--teal-dark);">العوامل الأسرية:</strong>
          <p style="margin:6px 0 0; color:var(--text-body);">التربية القاسية أو المتساهلة مفرطاً، عدم الاتساق في العقاب، الصراعات الأسرية، الإهمال <span class="cite-pill">Baumrind, 1995, 1996</span>، والتأثير المتبادل بين الطفل والوالدين <span class="cite-pill">Bell, 1968; Bell &amp; Harper, 1977</span>.</p>
        </div>
        <div class="tab-panel" id="ebd-c-sch">
          <strong style="color:var(--teal-dark);">العوامل المدرسية والبيئية:</strong>
          <p style="margin:6px 0 0; color:var(--text-body);">التعرض للتنمر، العقاب المفرط، غياب الدعم المدرسي، والفقر والضغوط الثقافية <span class="cite-pill">Kauffman &amp; Hallahan, 2005; Lane, 2004; Harry &amp; Klingner, 2006; Roberts et al., 2006</span>.</p>
        </div>
      </section>

      <section class="lesson-section" id="ebd-categories">
        <h2>3. الفئات التشخيصية المرتبطة بـ <span class="term-en">EBD</span> وفق <span class="term-en">DSM-5</span></h2>
        <div class="strategy-grid">
          <div class="strategy-card">
            <h4>اضطراب نقص الانتباه وفرط الحركة (<span class="term-en">ADHD</span>)</h4>
            <p>اندفاعية وعدم انتباه تؤثر في الأداء الأكاديمي والاجتماعي <span class="cite-pill">APA, 2013</span>.</p>
          </div>
          <div class="strategy-card">
            <h4>اضطراب السلوك (<span class="term-en">Conduct Disorder - CD</span>)</h4>
            <p>نمط متكرر ينتهك حقوق الآخرين والقواعد الاجتماعية كالعدوان والتنمر وتخريب الممتلكات والسرقة <span class="cite-pill">Eddy et al., 2002; Loeber et al., 1998; APA, 2013</span>.</p>
          </div>
          <div class="strategy-card">
            <h4>اضطراب التحدي المعارض (<span class="term-en">Oppositional Defiant Disorder - ODD</span>)</h4>
            <p>مزاج غاضب، سلوك جدلي، تحدٍ، واستفزاز مستمر للشخصيات المسؤولة <span class="cite-pill">APA, 2013</span>.</p>
          </div>
          <div class="strategy-card">
            <h4>اضطرابات القلق (<span class="term-en">Anxiety Disorders</span>)</h4>
            <p>خوف وقلق مفرط وتجنب للمواقف الاجتماعية وأعراض جسدية مصاحبة <span class="cite-pill">Klein &amp; Last, 1989; Quay &amp; La Greca, 1986</span>.</p>
          </div>
          <div class="strategy-card">
            <h4>الاكتئاب (<span class="term-en">Depression</span>)</h4>
            <p>حزن مستمر، سرعة انفعال لدى الأطفال، فقدان الاهتمام، واضطرابات النوم والشهية <span class="cite-pill">Kaslow et al., 1998; Kazdin &amp; Marciano, 1998</span>.</p>
          </div>
          <div class="strategy-card">
            <h4>الفصام واضطرابات الطيف الذهاني</h4>
            <p>هلاوس، ضلالات، اضطراب تفكير وسلوك غير منظم، وهو نادر الحدوث في مرحلة الطفولة <span class="cite-pill">Kauffman &amp; Landrum, 2009</span>.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="ebd-behavior">
        <h2>4. تصنيف الخصائص السلوكية</h2>
        <div class="compare-2col">
          <div class="compare-card warm">
            <span class="badge badge-amber">موجّهة للخارج</span>
            <h4>السلوكيات الخارجية (<span class="term-en">Externalizing Behaviors</span>)</h4>
            <p>سلوكيات موجهة للخارج تتسم بالعنف، العدوان، التخريب، العناد، ومخالفة القواعد الصفية والاجتماعية، ويسهل رصدها عادةً داخل الصف.</p>
          </div>
          <div class="compare-card">
            <span class="badge badge-mint">موجّهة للداخل</span>
            <h4>السلوكيات الداخلية (<span class="term-en">Internalizing Behaviors</span>)</h4>
            <p>مشكلات موجهة للداخل مثل القلق، الاكتئاب، الانسحاب الاجتماعي، والانعزال؛ وهي <strong>أصعب في الملاحظة برغم خطورتها</strong> <span class="cite-pill">Quay &amp; La Greca, 1986</span>.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="ebd-intervention">
        <h2>5. أدوات التقييم والتدخلات الشاملة (<span class="term-en">MTSS / PBIS</span> و <span class="term-en">FBA</span>)</h2>
        <p style="color:var(--text-body);">
          تعتمد عملية التقييم على <strong>المقابلات السريرية، الملاحظة المباشرة، المقاييس النفسية، والتقييم الأكاديمي والطبي</strong> <span class="cite-pill">Kauffman &amp; Landrum, 2009</span>.
        </p>

        <h3 style="color:var(--teal-dark); font-size:1.05rem; margin:16px 0 10px;">مستويات التقييم والتدخل السلوكي (<span class="term-en">MTSS / PBIS</span>):</h3>
        <div class="timeline-3col" style="margin-bottom:20px;">
          <div class="timeline-step">
            <div class="timeline-badge-num">1</div>
            <h4>المستوى الأول (<span class="term-en">Tier 1</span>)</h4>
            <p>وقاية واستراتيجيات سلوكية إيجابية شاملة لجميع الطلاب في المدرسة.</p>
          </div>
          <div class="timeline-step">
            <div class="timeline-badge-num" style="background:linear-gradient(135deg,#D88527,#EE9F42);">2</div>
            <h4>المستوى الثاني (<span class="term-en">Tier 2</span>)</h4>
            <p>مجموعات دعم واستراتيجيات موجهة للطلاب المعرضين للخطر السلوكي أو الانفعالي.</p>
          </div>
          <div class="timeline-step">
            <div class="timeline-badge-num" style="background:linear-gradient(135deg,#A54A1C,#C86A2B);">3</div>
            <h4>المستوى الثالث (<span class="term-en">Tier 3</span>)</h4>
            <p>خطط تعديل سلوك فردية مكثفة + تقييم وظيفي للسلوك (<span class="term-en">FBA</span>).</p>
          </div>
        </div>

        <div class="strategy-grid">
          <div class="strategy-card">
            <h4>🔍 التقييم الوظيفي للسلوك (<span class="term-en">FBA</span>)</h4>
            <p>تحديد <strong>السوابق (<span class="term-en">Antecedents</span>)</strong> و<strong>النتائج (<span class="term-en">Consequences</span>)</strong> المعززة للسلوك غير المرغوب لتصميم سلوك بديل وظيفي <span class="cite-pill">Iwata et al., 1982; Fox &amp; Gable, 2004</span>.</p>
          </div>
          <div class="strategy-card">
            <h4>🧠 التدخلات النفسية والمدرسية</h4>
            <p>العلاج السلوكي المعرفي (<span class="term-en">CBT</span>)، وإعداد الخطة التربوية الفردية (<span class="term-en">IEP</span>)، وتعليم السلوك الاجتماعي كمهارة أكاديمية <span class="cite-pill">Witt et al., 2004; Colvin et al., 1993</span>.</p>
          </div>
          <div class="strategy-card" style="grid-column: 1 / -1;">
            <h4>🤝 الخدمات الشاملة (<span class="term-en">Wraparound Services</span>)</h4>
            <p>برامج مجتمعية أسرية متكاملة لتنسيق الرعاية النفسية والتعليمية والاجتماعية حول الطالب وأسرته <span class="cite-pill">Eber et al., 1997; Clark &amp; Foster-Johnson, 1996</span>.</p>
          </div>
        </div>
      </section>

      <section class="knowledge-check" id="ebd-check" data-kc-correct="✓ إجابة دقيقة! يهدف التقييم الوظيفي للسلوك (FBA) إلى تحليل السوابق والنتائج المعززة للسلوك لتصميم سلوك بديل." data-kc-wrong="✗ راجعي تعريف التقييم الوظيفي للسلوك (FBA) في القسم 5 أعلاه.">
        <span class="badge badge-amber">تحقق سريع من فهمك (نشاط تفاعلي غير مُقيّم)</span>
        <h3 style="margin:10px 0 4px; color:var(--teal-dark); font-size:1.08rem;">
          ما الهدف الأساسي من إجراء التقييم الوظيفي للسلوك (FBA) في المستوى الثالث من MTSS/PBIS؟
        </h3>
        <div class="kc-options">
          <button type="button" class="kc-option" data-correct="true">تحديد السوابق والنتائج المعززة للسلوك غير المرغوب لتصميم سلوك بديل مناسب</button>
          <button type="button" class="kc-option" data-correct="false">تطبيق عقوبات تصاعدية لإيقاف السلوك فوراً دون تحليل أسبابه</button>
          <button type="button" class="kc-option" data-correct="false">قياس مستوى الذكاء العام للطالب فقط</button>
        </div>
        <div class="kc-feedback" style="margin-top:12px; font-weight:700; font-size:0.92rem;"></div>
      </section>
    `
  },

  /* ========================================================
     المحور 4: اضطرابات التواصل (Communication Disorders)
     ======================================================== */
  comm: {
    jumps: [
      { id: 'comm-concept', label: '1. المفهوم والتصنيف' },
      { id: 'comm-levelt', label: '2. نموذج ليفيلت' },
      { id: 'comm-causes', label: '3. الأسباب والتشخيص' },
      { id: 'comm-aac', label: '4. التدخل وAAC' },
      { id: 'comm-check', label: '✓ تحقق سريع' }
    ],
    html: `
      <section class="lesson-section" id="comm-concept">
        <h2>1. مفهوم اضطرابات التواصل وتصنيفها وفق <span class="term-en">DSM-5</span></h2>
        <p style="color:var(--text-body);">
          التواصل هو عملية تبادل المعلومات عبر <strong>التعبير (<span class="term-en">Expressive</span>)</strong> و<strong>الاستقبال (<span class="term-en">Receptive</span>)</strong> <span class="cite-pill">Loncke, 2010</span>. وتُصنف اضطرابات التواصل ضمن اضطرابات النمو العصبي في دليل <span class="term-en">DSM-5</span> إلى خمس فئات:
        </p>
        <div class="traits-grid">
          <div class="trait-card">
            <h4>💬 اضطراب اللغة</h4>
            <p><span class="term-en">Language Disorder</span> — صعوبات مستمرة في اكتساب اللغة واستخدامها (مفردات، بناء جمل، تعبير، وفهم).</p>
          </div>
          <div class="trait-card">
            <h4>🔊 اضطراب أصوات الكلام</h4>
            <p><span class="term-en">Speech Sound Disorder</span> — صعوبات في إنتاج الأصوات الكلامية بوضوح ودقة.</p>
          </div>
          <div class="trait-card">
            <h4>🌊 اضطراب الطلاقة / التأتأة</h4>
            <p><span class="term-en">Stuttering</span> — اضطراب تدفق الكلام (تكرار، إطالة، توقفات وتلعثم).</p>
          </div>
          <div class="trait-card">
            <h4>🤝 اضطراب التواصل الاجتماعي (البراغماتي)</h4>
            <p><span class="term-en">Social Pragmatic Communication Disorder</span> — صعوبات مستمرة في الاستخدام الاجتماعي للتواصل اللفظي وغير اللفظي والسياقي.</p>
          </div>
          <div class="trait-card">
            <h4>📋 اضطراب التواصل غير المحدد</h4>
            <p><span class="term-en">Unspecified Communication Disorder</span> — أعراض تواصلية تسبب قصوراً دون استيفاء كامل معايير فئة محددة.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="comm-levelt">
        <h2>2. مكونات التواصل ومراحل نموذج «ليفيلت» (<span class="term-en">Levelt, 1993</span>)</h2>
        <p style="color:var(--text-body);">
          يتكون التواصل من ثلاثة أبعاد متكاملة: <strong>التواصل اللغوي</strong>، و<strong>التواصل غير اللغوي</strong> (تعبيرات، إيماءات) <span class="cite-pill">Fenson et al., 2006; Thal &amp; Bates, 1988</span>، و<strong>التواصل البراغماتي</strong> <span class="cite-pill">Adams, 2006</span>. ويرى نموذج <span class="term-en">Levelt (1993)</span> لإنتاج الكلام أربع مراحل أساسية:
        </p>
        <div class="styled-table-wrap">
          <table class="styled-table">
            <thead>
              <tr>
                <th style="width:24%;">المرحلة</th>
                <th style="width:30%;">المصطلح العلمي</th>
                <th>الوصف</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. تكوين الفكرة</strong></td>
                <td><span class="term-en">Conceptualization</span></td>
                <td>تحديد الفكرة المراد التعبير عنها وتنظيم المعنى.</td>
              </tr>
              <tr>
                <td><strong>2. الترميز اللغوي</strong></td>
                <td><span class="term-en">Grammatical &amp; Lexical Encoding</span></td>
                <td>اختيار الكلمات المناسبة وتنظيمها وفق القواعد اللغوية.</td>
              </tr>
              <tr>
                <td><strong>3. الترميز الصوتي</strong></td>
                <td><span class="term-en">Phonological Encoding</span></td>
                <td>تحويل الكلمات إلى تمثيلات صوتية وتحديد الأصوات وترتيبها.</td>
              </tr>
              <tr>
                <td><strong>4. التنفيذ الحركي</strong></td>
                <td><span class="term-en">Articulation / Motor Execution</span></td>
                <td>تنفيذ الحركات العضلية اللازمة لإنتاج أصوات الكلام.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section" id="comm-causes">
        <h2>3. الأسباب والخصائص وأساليب التشخيص</h2>
        <div class="compare-2col">
          <div class="compare-card">
            <span class="badge badge-mint">الأسباب المتنوعة</span>
            <h4>العوامل المسببة لاضطرابات التواصل</h4>
            <ul style="margin:0; padding-right:18px; display:grid; gap:6px;">
              <li><strong>عوامل وراثية:</strong> مثل متلازمة ويليامز ومتلازمة أنجلمان.</li>
              <li><strong>عوامل عصبية</strong> تؤثر في مراكز اللغة والكلام.</li>
              <li><strong>عوامل تشريحية:</strong> مثل شق الحنك.</li>
              <li><strong>ضعف السمع</strong> <span class="cite-pill">Goldin-Meadow, 2003</span>.</li>
              <li><strong>عوامل بيئية</strong> مرتبطة بفقر المثيرات اللغوية.</li>
            </ul>
          </div>
          <div class="compare-card warm">
            <span class="badge badge-amber">أدوات التقييم</span>
            <h4>أساليب التشخيص والتقييم اللغوي</h4>
            <ul style="margin:0; padding-right:18px; display:grid; gap:6px;">
              <li>مقاييس <span class="term-en">MacArthur-Bates</span> للتطور التواصلي <span class="cite-pill">Fenson et al., 2006</span>.</li>
              <li>تحليل عينة اللغة الطبيعية (<span class="term-en">Natural Language Sample</span>) <span class="cite-pill">Heilman et al., 2010</span>.</li>
              <li>التقييم الديناميكي (<span class="term-en">Dynamic Assessment</span>) لقياس قابلية الطفل للتعلم اللغوي مع الدعم.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="comm-aac">
        <h2>4. التدخل العلاجي والتواصل المعزز والبديل (<span class="term-en">AAC</span>)</h2>
        <div class="timeline-3col">
          <div class="strategy-card">
            <h4>📖 التدخل اللغوي وإعادة الصياغة</h4>
            <p>تنمية المفردات واستخدام أسلوب <strong>إعادة الصياغة (<span class="term-en">Recasting</span>)</strong>؛ ويُقصد به إعادة صياغة جملة الطفل الخاطئة صياغة سليمة دون تغيير المعنى.</p>
          </div>
          <div class="strategy-card">
            <h4>🗣️ التدخل النطقي والبراغماتي</h4>
            <p>تحسين مخارج الأصوات وتدريب الطالب على مهارات الحوار وتبادل الأدوار في السياقات الاجتماعية.</p>
          </div>
          <div class="strategy-card">
            <h4>📱 التواصل المعزز والبديل (<span class="term-en">AAC</span>)</h4>
            <p><span class="term-en">Augmentative and Alternative Communication</span>: استخدام الصور، اللوحات، الأجهزة الناطقة، والإشارات لدعم التواصل الفعّال.</p>
          </div>
        </div>
        <div class="stat-callout">
          <div class="stat-callout-num" style="font-size:1.15rem;">دليل علمي حاسم</div>
          <div style="color:var(--text-body); font-size:0.94rem;">
            أكدت الدراسات العلمية أن وسائل <strong>التواصل المعزز والبديل (<span class="term-en">AAC</span>) لا تعيق تطور الكلام المنطوق</strong>، بل تدعمه وتحفزه وتقلل من إحباط الطالب
            <span class="cite-pill">Millar et al., 2006; Schlosser &amp; Wendt, 2008</span>.
          </div>
        </div>
      </section>

      <section class="knowledge-check" id="comm-check" data-kc-correct="✓ أحسنتِ! أسلوب إعادة الصياغة (Recasting) يُقدّم نموذجاً لغوياً سليماً دون إحراج الطفل أو تغيير معناه." data-kc-wrong="✗ راجعي تعريف أسلوب إعادة الصياغة (Recasting) في القسم 4 أعلاه.">
        <span class="badge badge-amber">تحقق سريع من فهمك (نشاط تفاعلي غير مُقيّم)</span>
        <h3 style="margin:10px 0 4px; color:var(--teal-dark); font-size:1.08rem;">
          ما المقصود بأسلوب إعادة الصياغة (Recasting) في التدخل اللغوي داخل الصف؟
        </h3>
        <div class="kc-options">
          <button type="button" class="kc-option" data-correct="true">إعادة صياغة جملة الطفل غير الدقيقة نحوياً بصياغة سليمة دون تغيير المعنى المقصود</button>
          <button type="button" class="kc-option" data-correct="false">منع الطفل من استخدام الصور أو الأجهزة الناطقة حتى ينطق الكلمة بنفسه</button>
          <button type="button" class="kc-option" data-correct="false">تدريب العضلات النطقية فقط دون التركيز على المعنى</button>
        </div>
        <div class="kc-feedback" style="margin-top:12px; font-weight:700; font-size:0.92rem;"></div>
      </section>
    `
  },

  /* ========================================================
     المحور 5: الطلاب الصم وضعاف السمع (DHH)
     ======================================================== */
  dhh: {
    jumps: [
      { id: 'dhh-perspectives', label: '1. المنظوران الثقافي والطبي' },
      { id: 'dhh-causes', label: '2. الانتشار والأسباب' },
      { id: 'dhh-136', label: '3. نظام 1-3-6' },
      { id: 'dhh-comm', label: '4. أساليب التواصل' },
      { id: 'dhh-eval', label: '5. التقييم والبيئات' },
      { id: 'dhh-check', label: '✓ تحقق سريع' }
    ],
    html: `
      <section class="lesson-section" id="dhh-perspectives">
        <h2>1. المنظور الثقافي مقابل المنظور الطبي</h2>
        <div class="compare-2col">
          <div class="compare-card">
            <span class="badge badge-mint">هوية وثقافة</span>
            <h4>المنظور الثقافي واللغوي (<span class="term-en">Cultural/Linguistic</span>)</h4>
            <p>ينظر للصم كمجتمع لغوي مستقل يمتلك ثقافة وهوية ولغة خاصة طبيعية وكاملة وهي <strong>لغة الإشارة (<span class="term-en">ASL</span>)</strong>.</p>
          </div>
          <div class="compare-card warm">
            <span class="badge badge-amber">تشخيص وعلاج</span>
            <h4>المنظور الطبي والسمعي (<span class="term-en">Medical/Audiological</span>)</h4>
            <p>يركز على التشخيص الطبي لدرجة فقدان السمع ونوعه، والتدخل العلاجي باستخدام المعينات السمعية وزراعة القوقعة <span class="cite-pill">Leigh, 2009</span>.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="dhh-causes">
        <h2>2. الانتشار والأسباب <span class="badge badge-mint" style="font-size:0.76rem;">عنصر تفاعلي</span></h2>
        <div class="stat-callout">
          <div class="stat-callout-num">12,000 – 16,000</div>
          <div style="color:var(--text-body); font-size:0.94rem;">
            يولد نحو <strong>12,000 إلى 16,000 طفل سنوياً</strong> في الولايات المتحدة وحدها بضعف السمع <span class="cite-pill">Mehra, Eavey, &amp; Keamy, 2009; White &amp; Munoz, 2008</span>.
          </div>
        </div>

        <div class="tabs-bar" role="tablist">
          <button type="button" class="tab-btn active" data-tab="dhh-non-gen">الأسباب غير الوراثية</button>
          <button type="button" class="tab-btn" data-tab="dhh-gen">الأسباب الوراثية</button>
        </div>
        <div class="tab-panel active" id="dhh-non-gen">
          <strong style="color:var(--teal-dark);">الأسباب غير الوراثية لفقدان السمع:</strong>
          <ul style="margin:8px 0 0; padding-right:20px; color:var(--text-body); display:grid; gap:6px;">
            <li>الحصبة الألمانية.</li>
            <li>الفيروس المضخم للخلايا (<span class="term-en">CMV</span>).</li>
            <li>التهاب السحايا.</li>
            <li>نقص أكسجين الولادة والولادة المبكرة.</li>
          </ul>
        </div>
        <div class="tab-panel" id="dhh-gen">
          <strong style="color:var(--teal-dark);">الأسباب الوراثية لفقدان السمع:</strong>
          <ul style="margin:8px 0 0; padding-right:20px; color:var(--text-body); display:grid; gap:6px;">
            <li>وراثة جسمية سائدة أو متنحية.</li>
            <li>وراثة مرتبطة بالكروموسوم إكس (<span class="term-en">X-linked</span>) أو بالميتوكوندريا <span class="cite-pill">Stach, 2010; Vernon &amp; Andrews, 1990</span>.</li>
          </ul>
        </div>
      </section>

      <section class="lesson-section" id="dhh-136">
        <h2>3. التشخيص المبكر ونظام <span dir="ltr">1–3–6</span></h2>
        <p style="color:var(--text-body);">يعتمد الكشف والتدخل المبكر القياسي لضعف السمع على قاعدة <strong>1-3-6</strong> <span class="cite-pill">Brown, 2009; Moeller, 2000</span>:</p>
        <div class="timeline-3col">
          <div class="timeline-step">
            <div class="timeline-badge-num">1</div>
            <h4>خلال الشهر الأول</h4>
            <p>إجراء فحص السمع الأولي (المسح السمعي) للمولود الجديد.</p>
          </div>
          <div class="timeline-step">
            <div class="timeline-badge-num" style="background:linear-gradient(135deg,#D88527,#EE9F42);">3</div>
            <h4>خلال 3 أشهر</h4>
            <p>إجراء تقييم تشخيصي سمعي شامل في حال عدم اجتياز الفحص الأولي.</p>
          </div>
          <div class="timeline-step">
            <div class="timeline-badge-num" style="background:linear-gradient(135deg,#1D7F5F,#2DA37B);">6</div>
            <h4>خلال 6 أشهر</h4>
            <p>البدء الفعلي في خدمات التدخل المبكر والبرامج الأسرية الداعمة.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="dhh-comm">
        <h2>4. أساليب التواصل والنهج ثنائي اللغة</h2>
        <div class="traits-grid" style="margin-bottom:16px;">
          <div class="trait-card">
            <h4>🤟 لغة الإشارة</h4>
            <p>لغة بصرية مستقلة ذات قواعد نحوية وتركيبية خاصة بها.</p>
          </div>
          <div class="trait-card">
            <h4>✍️ اللغة الإنجليزية الموقعة</h4>
            <p><span class="term-en">Signed English</span> — إشارات تتبع التركيب النحوي للغة المنطوقة.</p>
          </div>
          <div class="trait-card">
            <h4>🔄 التواصل المتزامن</h4>
            <p><span class="term-en">Simultaneous Communication</span> — الجمع بين الكلام الإشاري والكلام المنطوق في وقت واحد.</p>
          </div>
          <div class="trait-card">
            <h4>👄 قراءة الشفاه وتهجئة الأصابع والكلام الموجه</h4>
            <p>قراءة الشفاه (<span class="term-en">Speechreading</span>)، تهجئة الأصابع (<span class="term-en">Fingerspelling</span>)، والكلام الموجه بالإشارات (<span class="term-en">Cued Speech</span>).</p>
          </div>
        </div>
        <div class="stat-callout">
          <div class="stat-callout-num" style="font-size:1.1rem;">النهج ثنائي اللغة</div>
          <div style="color:var(--text-body); font-size:0.94rem;">
            تؤكد الأدبيات أهمية <strong>النهج ثنائي اللغة وثنائي النمط (<span class="term-en">Bilingual-Bimodal</span>)</strong> لدمج لغة الإشارة مع اللغة المكتوبة أو المنطوقة لتطوير المعرفة والمهارات الأكاديمية
            <span class="cite-pill">Andrews et al., 2004; Grosjean, 2008; Trezek, Wang, &amp; Paul, 2010</span>.
          </div>
        </div>
      </section>

      <section class="lesson-section" id="dhh-eval">
        <h2>5. التقييم والبيئات التعليمية</h2>
        <div class="compare-2col">
          <div class="compare-card">
            <span class="badge badge-mint">الخيارات التعليمية</span>
            <h4>تدرج البيئات التعليمية</h4>
            <p>تتنوع الخيارات التعليمية من <strong>المدارس المتخصصة للصم</strong>، إلى <strong>الفصول الخاصة</strong>، وصولاً إلى <strong>الدمج الكامل</strong> داخل الفصول العامة بمساعدة مترجم لغة إشارة <span class="cite-pill">Siegel, 2008</span>.</p>
          </div>
          <div class="compare-card warm">
            <span class="badge badge-amber">عدالة التقييم</span>
            <h4>شرط التقييم العادل</h4>
            <p>يستلزم التقييم الاعتماد على <strong>متخصصين يفهمون لغة الإشارة</strong> لضمان عدم الخلط بين ضعف التحصيل اللغوي وانخفاض مستوى الذكاء <span class="cite-pill">Brauer et al., 1998; French, 1999</span>.</p>
          </div>
        </div>
      </section>

      <section class="knowledge-check" id="dhh-check" data-kc-correct="✓ ممتاز! قاعدة 1-3-6 تعني: الفحص الأولي خلال شهر، التشخيص الشامل خلال 3 أشهر، وبدء التدخل المبكر خلال 6 أشهر." data-kc-wrong="✗ راجعي قاعدة 1-3-6 في القسم 3 أعلاه.">
        <span class="badge badge-amber">تحقق سريع من فهمك (نشاط تفاعلي غير مُقيّم)</span>
        <h3 style="margin:10px 0 4px; color:var(--teal-dark); font-size:1.08rem;">
          في قاعدة 1-3-6 القياسية للكشف المبكر عن ضعف السمع، ماذا يُقصد بالرقم «6»؟
        </h3>
        <div class="kc-options">
          <button type="button" class="kc-option" data-correct="true">البدء الفعلي في خدمات التدخل المبكر والبرامج الأسرية خلال 6 أشهر من الولادة</button>
          <button type="button" class="kc-option" data-correct="false">انتظار الطفل حتى سن 6 سنوات لبدء الفحص السمعي</button>
          <button type="button" class="kc-option" data-correct="false">إعادة الفحص السمعي 6 مرات قبل التشخيص</button>
        </div>
        <div class="kc-feedback" style="margin-top:12px; font-weight:700; font-size:0.92rem;"></div>
      </section>
    `
  },

  /* ========================================================
     المحور 6: الإعاقة البصرية (Visual Impairment)
     ======================================================== */
  vi: {
    jumps: [
      { id: 'vi-anatomy', label: '1. تشريح العين' },
      { id: 'vi-class', label: '2. التصنيفات' },
      { id: 'vi-causes', label: '3. الأسباب والاضطرابات' },
      { id: 'vi-assess', label: '4. التقييم الشامل' },
      { id: 'vi-ecc', label: '5. المنهج الموسع ECC' },
      { id: 'vi-check', label: '✓ تحقق سريع' }
    ],
    html: `
      <section class="lesson-section" id="vi-anatomy">
        <h2>1. التشريح الوظيفي للعين</h2>
        <p style="color:var(--text-body);">تتكون العين من ثلاث طبقات بنيوية ووظيفية رئيسية:</p>
        <div class="timeline-3col">
          <div class="strategy-card">
            <span class="badge badge-mint" style="margin-bottom:8px;">الطبقة الخارجية</span>
            <h4>القرنية والصلبة</h4>
            <p><strong>القرنية</strong> مسؤولة عن انكسار الضوء، بينما توفر <strong>الصلبة</strong> الحماية البنيوية لكرة العين.</p>
          </div>
          <div class="strategy-card">
            <span class="badge badge-amber" style="margin-bottom:8px;">الطبقة الوسطى (العنبية)</span>
            <h4>المشيمية، الجسم الهدبي، والقزحية</h4>
            <p>تتولى تغذية العين وتنظيم كمية الضوء الداخل والتركيز البصري.</p>
          </div>
          <div class="strategy-card">
            <span class="badge badge-mint" style="margin-bottom:8px;">الطبقة الداخلية (الشبكية)</span>
            <h4>العصوية، المخروطية، والبقعة الصفراء</h4>
            <p>تحتوي على <strong>الخلايا العصوية</strong> (الرؤية الليلية والمحيطية)، و<strong>الخلايا المخروطية</strong> (الألوان والتفاصيل المركزية)، و<strong>البقعة الصفراء</strong> المسؤولة عن الرؤية المركزية الحادة.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="vi-class">
        <h2>2. التصنيفات الطبية والقانونية</h2>
        <div class="traits-grid">
          <div class="trait-card">
            <h4>فقدان البصر الكلي (<span class="term-en">Blindness</span>)</h4>
            <p>عدم القدرة على إدراك الضوء بالكامل.</p>
          </div>
          <div class="trait-card">
            <h4>الإدراك الضوئي (<span class="term-en">Light Perception</span>)</h4>
            <p>تمييز وجود الضوء أو مصدره دون القدرة على تمييز الأشكال.</p>
          </div>
          <div class="trait-card">
            <h4>ضعف البصر (<span class="term-en">Low Vision</span>)</h4>
            <p>وجود بقايا بصرية يمكن استغلالها بالمعينات مثل النظارات الطبية والعدسات المكبرة.</p>
          </div>
          <div class="trait-card">
            <h4>الإعاقة البصرية القانونية (<span class="term-en">Legal Blindness</span>)</h4>
            <p>حدة إبصار <strong>20/200 أو أقل</strong> في العين الأفضل بعد التصحيح، أو مجال بصري لا يتجاوز <strong>20 درجة</strong>.</p>
          </div>
          <div class="trait-card">
            <h4>خلقية مقابل مكتسبة</h4>
            <p>تفرق بين من يمتلك ذكريات بصرية سابقة (مكتسبة) ومن يعتمد كلياً على اللمس والسمع منذ الولادة (خلقية).</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="vi-causes">
        <h2>3. أسباب واضطرابات الجهاز البصري</h2>
        <div class="card card-sand" style="padding:20px 24px;">
          <ul style="margin:0; padding-right:20px; color:var(--text-body); display:grid; gap:8px;">
            <li><strong>الإعاقة البصرية القشرية (<span class="term-en">CVI</span>):</strong> خلل في مراكز معالجة الرؤية بالدماغ رغم سلامة العين تشريحياً.</li>
            <li><strong>اعتلال الشبكية لدى الأطفال الخدّج (<span class="term-en">ROP</span>):</strong> نمو غير مكتمل للأوعية الدموية في الشبكية.</li>
            <li><strong>نقص تنسج العصب البصري (<span class="term-en">ONH</span>).</strong></li>
            <li><strong>المياه البيضاء (<span class="term-en">Cataract</span>)</strong>، <strong>المياه الزرقاء (<span class="term-en">Glaucoma</span>)</strong>، و<strong>التنكس البقعي (<span class="term-en">Macular Degeneration</span>)</strong>.</li>
            <li><strong>التهاب الشبكية الصباغي (<span class="term-en">Retinitis Pigmentosa</span>)</strong>، <strong>المهق (<span class="term-en">Albinism</span>)</strong>، <strong>الحول (<span class="term-en">Strabismus</span>)</strong>، <strong>الرأرأة (<span class="term-en">Nystagmus</span>)</strong>، و<strong>متلازمة آشر</strong> <span class="cite-pill">Steinkuller et al., 1999; Schwartz, 2010</span>.</li>
          </ul>
        </div>
      </section>

      <section class="lesson-section" id="vi-assess">
        <h2>4. مجالات التقييم الشامل للإعاقة البصرية</h2>
        <div class="styled-table-wrap">
          <table class="styled-table">
            <thead>
              <tr>
                <th style="width:22%;">مجال التقييم</th>
                <th style="width:30%;">المصطلح العلمي</th>
                <th>الهدف الوظيفي منه</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>تقييم الرؤية الوظيفية</strong></td>
                <td><span class="term-en">Functional Vision Assessment (FVA)</span></td>
                <td>تحديد كيفية استخدام الفرد للبقايا البصرية في ظروف الإضاءة والبيئة الواقعية <span class="cite-pill">Greer, 2004; Lueck, 2004</span>.</td>
              </tr>
              <tr>
                <td><strong>تقييم وسائل التعلم</strong></td>
                <td><span class="term-en">Learning Media Assessment (LMA)</span></td>
                <td>تحديد الوسيلة الأنسب للقراءة والكتابة، مثل برايل والطباعة المكبرة والمواد السمعية <span class="cite-pill">Koenig &amp; Holbrook, 1995</span>.</td>
              </tr>
              <tr>
                <td><strong>تقييم التكنولوجيا المساعدة</strong></td>
                <td><span class="term-en">Assistive Technology Assessment (AT)</span></td>
                <td>تحديد البرامج (مثل قارئات الشاشة) والأجهزة (مثل شاشات برايل) المناسبة للفرد <span class="cite-pill">Presley &amp; D’Andrea, 2009</span>.</td>
              </tr>
              <tr>
                <td><strong>تقييم التوجه والحركة</strong></td>
                <td><span class="term-en">Orientation &amp; Mobility (O&amp;M)</span></td>
                <td>قياس القدرة على التنقل بأمان واستقلالية باستخدام العصا البيضاء والاستدلال السمعي <span class="cite-pill">Fazzi &amp; Petersmeyer, 2001</span>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section" id="vi-ecc">
        <h2>5. المنهج التعليمي الموسع (<span class="term-en">Expanded Core Curriculum – ECC</span>)</h2>
        <p style="color:var(--text-body);">
          يتضمن المنهج الموسع <strong>9 مجالات مهارية رئيسية</strong> تضمن استقلالية الطالب ذي الإعاقة البصرية <span class="cite-pill">Corn et al., 1995; Huebner et al., 2004</span>:
        </p>
        <div class="ecc-grid">
          <div class="ecc-item"><span class="ecc-num">1</span><span>المهارات التعويضية (برايل)</span></div>
          <div class="ecc-item"><span class="ecc-num">2</span><span>المهارات الاجتماعية</span></div>
          <div class="ecc-item"><span class="ecc-num">3</span><span>الكفاءة الحسية</span></div>
          <div class="ecc-item"><span class="ecc-num">4</span><span>التوجيه والحركة</span></div>
          <div class="ecc-item"><span class="ecc-num">5</span><span>التعليم المهني</span></div>
          <div class="ecc-item"><span class="ecc-num">6</span><span>التكنولوجيا المساعدة</span></div>
          <div class="ecc-item"><span class="ecc-num">7</span><span>تقرير المصير</span></div>
          <div class="ecc-item"><span class="ecc-num">8</span><span>الترفيه والترويح</span></div>
          <div class="ecc-item"><span class="ecc-num">9</span><span>مهارات الحياة اليومية</span></div>
        </div>
      </section>

      <section class="knowledge-check" id="vi-check" data-kc-correct="✓ صحيح! تقييم وسائل التعلم (LMA) هو الأداة المخصصة لاختيار الوسيلة الأنسب للقراءة والكتابة (برايل، طباعة مكبرة، أو مواد سمعية)." data-kc-wrong="✗ راجعي جدول مجالات التقييم الشامل في القسم 4 أعلاه.">
        <span class="badge badge-amber">تحقق سريع من فهمك (نشاط تفاعلي غير مُقيّم)</span>
        <h3 style="margin:10px 0 4px; color:var(--teal-dark); font-size:1.08rem;">
          أي مجال تقييم يُستخدم لتحديد الوسيلة الأنسب للقراءة والكتابة لدى الطالب ذي الإعاقة البصرية (برايل أو الطباعة المكبرة أو المواد السمعية)؟
        </h3>
        <div class="kc-options">
          <button type="button" class="kc-option" data-correct="true">تقييم وسائل التعلم (Learning Media Assessment - LMA)</button>
          <button type="button" class="kc-option" data-correct="false">تقييم التوجه والحركة (Orientation &amp; Mobility - O&amp;M)</button>
          <button type="button" class="kc-option" data-correct="false">التقييم الطبي للقرنية فقط</button>
        </div>
        <div class="kc-feedback" style="margin-top:12px; font-weight:700; font-size:0.92rem;"></div>
      </section>
    `
  },

  /* ========================================================
     المحور 7: اضطراب طيف التوحد (ASD)
     ======================================================== */
  asd: {
    jumps: [
      { id: 'asd-concept', label: '1. المفهوم والتطور' },
      { id: 'asd-dsm5', label: '2. معايير DSM-5' },
      { id: 'asd-levels', label: '3. مستويات الدعم' },
      { id: 'asd-tools', label: '4. أدوات التشخيص' },
      { id: 'asd-ebp', label: '5. التدخلات المعتمدة' },
      { id: 'asd-check', label: '✓ تحقق سريع' }
    ],
    html: `
      <section class="lesson-section" id="asd-concept">
        <h2>1. مفهوم اضطراب طيف التوحد (<span class="term-en">ASD</span>) والتطور التشخيصي</h2>
        <p style="color:var(--text-body);">
          <strong>اضطراب طيف التوحد (<span class="term-en">Autism Spectrum Disorder</span>)</strong> هو اضطراب نمائي عصبي يظهر في الطفولة المبكرة. ولم تعد النظريات القديمة التي تفسر سبب هذا الاضطراب والتي كانت تلقي باللوم على الوالدين — <em>كنظرية «الأم الثلاجة» لبيتلهايم</em> — مقبولة علمياً لغياب الأدلة العلمية <span class="cite-pill">Dawson, 2008; Volkmar et al., 2008</span>.
        </p>
      </section>

      <section class="lesson-section" id="asd-dsm5">
        <h2>2. المعايير التشخيصية وفق <span class="term-en">DSM-5</span></h2>
        <p style="color:var(--text-muted); margin-top:-6px; font-size:0.9rem;">يشترط <span class="term-en">DSM-5</span> توفر مجموعتين رئيسيتين من الأعراض <span class="cite-pill">APA, 2013</span>:</p>
        <div class="compare-2col">
          <div class="compare-card">
            <span class="badge badge-mint">المجموعة الأولى</span>
            <h4>قصور مستمر في التواصل والتفاعل الاجتماعي</h4>
            <p>يظهر عبر سياقات متعددة، ويشمل صعوبات في <strong>التبادل الانفعالي</strong>، و<strong>التواصل غير اللفظي</strong>، و<strong>بناء العلاقات الاجتماعية والحفاظ عليها</strong>.</p>
          </div>
          <div class="compare-card warm">
            <span class="badge badge-amber">المجموعة الثانية (عرضان على الأقل)</span>
            <h4>أنماط سلوكية أو اهتمامات مقيدة ومتكررة</h4>
            <ul style="margin:0; padding-right:18px; display:grid; gap:5px;">
              <li>حركات تكرارية نمطية.</li>
              <li>إصرار على الروتين ومقاومة التغيير.</li>
              <li>اهتمامات محددة شديدة التركيز.</li>
              <li>استجابات حسية مفرطة أو منخفضة تجاه المثيرات البيئية.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="asd-levels">
        <h2>3. مستويات الشدة وتحديد الدعم</h2>
        <div class="timeline-3col">
          <div class="timeline-step">
            <div class="timeline-badge-num">1</div>
            <h4>المستوى الأول</h4>
            <p><strong>يحتاج إلى دعم</strong><br><span class="term-en" style="margin-top:6px;">Requires support</span></p>
          </div>
          <div class="timeline-step">
            <div class="timeline-badge-num" style="background:linear-gradient(135deg,#D88527,#EE9F42);">2</div>
            <h4>المستوى الثاني</h4>
            <p><strong>يحتاج إلى دعم كبير</strong><br><span class="term-en" style="margin-top:6px;">Requires substantial support</span></p>
          </div>
          <div class="timeline-step">
            <div class="timeline-badge-num" style="background:linear-gradient(135deg,#A54A1C,#C86A2B);">3</div>
            <h4>المستوى الثالث</h4>
            <p><strong>يحتاج إلى دعم كبير جداً</strong><br><span class="term-en" style="margin-top:6px;">Requires very substantial support</span></p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="asd-tools">
        <h2>4. أدوات التقييم والتشخيص (المعيار الذهبي)</h2>
        <p style="color:var(--text-muted); margin-top:-6px; font-size:0.9rem;">تُعتبر الأدوات التالية المعيار الذهبي في التقييم التشخيصي <span class="cite-pill">Rutter et al., 2003; Lord et al., 1999; Filipek et al., 1999</span>:</p>
        <div class="stages-grid">
          <div class="stage-card">
            <div class="stage-num">1</div>
            <h4><span class="term-en">ADOS-2</span></h4>
            <p>جدول ملاحظة تشخيص التوحد المباشر.</p>
          </div>
          <div class="stage-card">
            <div class="stage-num">2</div>
            <h4><span class="term-en">ADI-R</span></h4>
            <p>المقابلة التشخيصية الممتدة مع أولياء الأمور.</p>
          </div>
          <div class="stage-card">
            <div class="stage-num">3</div>
            <h4><span class="term-en">CARS-2</span></h4>
            <p>مقياس تقدير التوحد لدى الأطفال.</p>
          </div>
          <div class="stage-card">
            <div class="stage-num">4</div>
            <h4><span class="term-en">Vineland</span></h4>
            <p>مقاييس السلوك التكيفي ومهارات الحياة اليومية.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="asd-ebp">
        <h2>5. الاستراتيجيات التدخلية المعتمدة على الأدلة (<span class="term-en">Evidence-Based Practices</span>)</h2>
        <div class="traits-grid">
          <div class="trait-card">
            <h4>📊 تحليل السلوك التطبيقي (<span class="term-en">ABA</span>)</h4>
            <p>تعزيز السلوك السوي وتفكيك المهارات إلى خطوات قابلة للتعلم والقياس <span class="cite-pill">Simpson, 2005</span>.</p>
          </div>
          <div class="trait-card">
            <h4>🎯 التدريب بالمحاولات المنفصلة (<span class="term-en">DTT</span>)</h4>
            <p>تعليم المهارات عبر محاولات متسلسلة واضحة وتعزيز الاستجابات الصحيحة.</p>
          </div>
          <div class="trait-card">
            <h4>🖼️ نظام التواصل بتبادل الصور (<span class="term-en">PECS</span>)</h4>
            <p>استخدام الصور للتواصل الوظيفي التلقائي وبناء المبادرة التواصلية.</p>
          </div>
          <div class="trait-card">
            <h4>🌱 التدخلات الطبيعية والنمائية</h4>
            <p>التعليم العرضي (<span class="term-en">Incidental Teaching</span>) والتدريب على الاستجابة المحورية (<span class="term-en">PRT</span>) <span class="cite-pill">Odom et al., 2003; Kasari et al., 2006</span>.</p>
          </div>
          <div class="trait-card">
            <h4>📖 القصص الاجتماعية (<span class="term-en">Social Stories</span>)</h4>
            <p>تبسيط المهارات والمواقف الاجتماعية وتهيئة الطالب للتوقعات الصفية.</p>
          </div>
        </div>

        <div class="alert-caution">
          <strong>تنبيه علمي ومهني للمعلم والأسرة:</strong> يجب الحذر الشديد من العلاجات التكميلية والبديلة غير المثبتة علمياً وتجنب الانجراف وراء دعايات الشفاء التام
          <span class="cite-pill">Smith, 2008</span>.
        </div>
      </section>

      <section class="knowledge-check" id="asd-check" data-kc-correct="✓ إجابة موفقة! يتطلب DSM-5 وجود قصور مستمر في التواصل والتفاعل الاجتماعي مع عرضين على الأقل من الأنماط السلوكية أو الاهتمامات المقيدة والمتكررة." data-kc-wrong="✗ راجعي المعايير التشخيصية وفق DSM-5 في القسم 2 أعلاه.">
        <span class="badge badge-amber">تحقق سريع من فهمك (نشاط تفاعلي غير مُقيّم)</span>
        <h3 style="margin:10px 0 4px; color:var(--teal-dark); font-size:1.08rem;">
          ما المجموعتان الرئيسيتان اللتان يشترطهما DSM-5 لتشخيص اضطراب طيف التوحد (ASD)؟
        </h3>
        <div class="kc-options">
          <button type="button" class="kc-option" data-correct="true">قصور مستمر في التواصل والتفاعل الاجتماعي + أنماط سلوكية أو اهتمامات مقيدة ومتكررة (عرضان على الأقل)</button>
          <button type="button" class="kc-option" data-correct="false">ضعف القراءة والحساب فقط مع فرط حركة</button>
          <button type="button" class="kc-option" data-correct="false">برود العلاقة الأسرية مع تأخر النطق</button>
        </div>
        <div class="kc-feedback" style="margin-top:12px; font-weight:700; font-size:0.92rem;"></div>
      </section>
    `
  },

  /* ========================================================
     المحور 8: الإعاقات الشديدة والمتعددة (SMD)
     ======================================================== */
  smd: {
    jumps: [
      { id: 'smd-concept', label: '1. المفهوم والمستويات' },
      { id: 'smd-causes', label: '2. الأسباب والصحية' },
      { id: 'smd-assess', label: '3. أساليب التقييم' },
      { id: 'smd-adulthood', label: '4. الرشد المدعوم' },
      { id: 'smd-ethics', label: '5. الأخلاقيات والاتجاهات' },
      { id: 'smd-check', label: '✓ تحقق سريع' }
    ],
    html: `
      <section class="lesson-section" id="smd-concept">
        <h2>1. مفهوم الإعاقات الشديدة والمتعددة ومستويات الإعاقة الذهنية</h2>
        <p style="color:var(--text-body);">
          تُعرف <strong>الإعاقات الشديدة والمتعددة (<span class="term-en">Severe and Multiple Disabilities</span>)</strong> بأنها اجتماع إعاقتين أو أكثر لدى الفرد (مثل إعاقة ذهنية مصحوبة بشلل دماغي أو كف بصر)، مما يؤثر جوهرياً في الحركة والتعلم والتواصل والاستقلالية <span class="cite-pill">Giangreco, 2006; Gargiulo, 2009</span>.
        </p>
        <p style="color:var(--text-muted); font-size:0.92rem; margin-bottom:12px;">وفقاً للدليل التشخيصي والإحصائي الخامس (<span class="term-en">DSM-5</span>)، تُحدد شدة الإعاقة الذهنية بناءً على <strong>الأداء التكيفي واحتياجات الدعم</strong>:</p>
        <div class="timeline-3col">
          <div class="timeline-step">
            <div class="timeline-badge-num">1</div>
            <h4>متوسطة (<span class="term-en">Moderate</span>)</h4>
            <p>تحتاج إلى دعم منتظم في المهارات الأكاديمية والحياتية.</p>
          </div>
          <div class="timeline-step">
            <div class="timeline-badge-num" style="background:linear-gradient(135deg,#D88527,#EE9F42);">2</div>
            <h4>شديدة (<span class="term-en">Severe</span>)</h4>
            <p>تحتاج إلى دعم مكثف ومستمر في معظم الأنشطة اليومية.</p>
          </div>
          <div class="timeline-step">
            <div class="timeline-badge-num" style="background:linear-gradient(135deg,#A54A1C,#C86A2B);">3</div>
            <h4>عميقة (<span class="term-en">Profound</span>)</h4>
            <p>تحتاج إلى دعم شامل في جميع مناحي الحياة والرعاية.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="smd-causes">
        <h2>2. الأسباب والمشكلات الصحية المصاحبة</h2>
        <div class="compare-2col">
          <div class="compare-card">
            <span class="badge badge-mint">الأسباب</span>
            <h4>العوامل المسببة الرئيسية</h4>
            <p>تتنوع الأسباب بين الطفرات الوراثية والكروموسومية (مثل <strong>متلازمة داون</strong> و<strong>متلازمة ريت</strong>)، ونقص الأكسجين، والتهابات الحمل، وإصابات الدماغ <span class="cite-pill">Batshaw et al., 2007</span>.</p>
          </div>
          <div class="compare-card warm">
            <span class="badge badge-amber">الرعاية المتكاملة</span>
            <h4>المشكلات الصحية المصاحبة</h4>
            <p>قد تصاحبها أمراض القلب، ومشكلات الجهاز التنفسي والهضمي، والصرع، والشلل الدماغي، وصعوبات التغذية البالغة <span class="cite-pill">Heller, 2004; Thuppal &amp; Sobsey, 2004</span>.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="smd-assess">
        <h2>3. أساليب التقييم المخصصة</h2>
        <div class="strategy-grid">
          <div class="strategy-card">
            <h4>📋 التقييم المسحي والتشخيصي</h4>
            <p>الكشف عن القدرات العقلية والتكيفية ومستوى الأداء الحالي للطالب <span class="cite-pill">Venn, 2007; Brown et al., 2006</span>.</p>
          </div>
          <div class="strategy-card">
            <h4>🔍 تقييم السلوك المشروط (<span class="term-en">ABC</span>)</h4>
            <p>تحليل المقدمات والسلوك والنتائج لفك رموز السلوك المشكل وإيذاء الذات وتحديد وظيفته <span class="cite-pill">Durand, 1990</span>.</p>
          </div>
          <div class="strategy-card">
            <h4>⭐ تقييم التفضيلات (<span class="term-en">Preference Assessment</span>)</h4>
            <p>استكشاف المثيرات المعززة والمحببة للطفل لتوظيفها في الدافعية والتعلم <span class="cite-pill">Logan &amp; Gast, 2001</span>.</p>
          </div>
          <div class="strategy-card">
            <h4>📂 التقييم البديل (<span class="term-en">Alternative Assessment</span>)</h4>
            <p>استخدام ملفات الإنجاز وتقييم الأداء الميداني بدلاً من الاختبارات المعيارية التقليدية <span class="cite-pill">Goh, 2004; Taylor, 2003</span>.</p>
          </div>
        </div>
      </section>

      <section class="lesson-section" id="smd-adulthood">
        <h2>4. البرامج التعليمية والتحضير لمرحلة الرشد (<span class="term-en">Supported Adulthood</span>)</h2>
        <p style="color:var(--text-body);">
          تركز البرامج التعليمية على التدريب المنظم من خلال <strong>المساعدة (<span class="term-en">Prompts</span>)</strong>، و<strong>التكرار</strong>، و<strong>تقليل المساعدة التدريجي (<span class="term-en">Fading</span>)</strong> <span class="cite-pill">Collins, 2007; Browder et al., 2004</span>. ويرتكز الانتقال إلى الرشد على مبادئ <strong>الرشد المدعوم</strong> <span class="cite-pill">Morningstar &amp; Lattin, 2004; McDonnell, 2010; Riesen, 2010</span>:
        </p>
        <div class="styled-table-wrap">
          <table class="styled-table">
            <thead>
              <tr>
                <th style="width:30%;">المبدأ</th>
                <th>التوضيح</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>الاستقلالية الذاتية</strong></td>
                <td>دعم الفرد في اتخاذ قراراته وإدارة شؤون حياته باستقلالية.</td>
              </tr>
              <tr>
                <td><strong>الانتماء للمجتمع</strong></td>
                <td>تعزيز مشاركة الفرد واندماجه الفاعل في المجتمع.</td>
              </tr>
              <tr>
                <td><strong>إتاحة فرص النمو والتغيير</strong></td>
                <td>توفير الفرص التي تساعد الفرد على التعلم والتطور وتحقيق إمكاناته.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section" id="smd-ethics">
        <h2>5. القضايا الأخلاقية والاتجاهات الحديثة</h2>
        <div class="stages-grid">
          <div class="stage-card">
            <div class="stage-num">1</div>
            <h4>الأخلاقيات</h4>
            <p>حماية الكرامة الشخصية ومنع الإساءة والإهمال <span class="cite-pill">Silber, 2007</span>.</p>
          </div>
          <div class="stage-card">
            <div class="stage-num">2</div>
            <h4>الدمج الفعلي (<span class="term-en">Inclusive Education</span>)</h4>
            <p>المشاركة الحقيقية والتفاعلية داخل الصفوف العامة بدلاً من التواجد الجسدي الهامشي <span class="cite-pill">Giangreco &amp; Doyle, 2002; Sailor &amp; Roger, 2005</span>.</p>
          </div>
          <div class="stage-card">
            <div class="stage-num">3</div>
            <h4>ملاءمة المنهج وتطويره</h4>
            <p>الجمع الموزون بين المناهج الأكاديمية العامة والمهارات الوظيفية والحياتية <span class="cite-pill">Ryndak &amp; Billingsley, 2004</span>.</p>
          </div>
          <div class="stage-card">
            <div class="stage-num">4</div>
            <h4>تقرير المصير (<span class="term-en">Self-Determination</span>)</h4>
            <p>تمكين الفرد وتدريبه على ممارسة الاختيار والتعبير عن التفضيلات والدفاع عن حقوقه الذاتية بقدر إمكانياته <span class="cite-pill">Wehmeyer, 2005; Wood et al., 2005</span>.</p>
          </div>
        </div>
      </section>

      <section class="knowledge-check" id="smd-check" data-kc-correct="✓ رائع! التقييم البديل يعتمد على ملفات الإنجاز وتقييم الأداء الميداني الواقعي بدلاً من الاختبارات المعيارية التقليدية." data-kc-wrong="✗ راجعي أساليب التقييم المخصصة في القسم 3 أعلاه.">
        <span class="badge badge-amber">تحقق سريع من فهمك (نشاط تفاعلي غير مُقيّم)</span>
        <h3 style="margin:10px 0 4px; color:var(--teal-dark); font-size:1.08rem;">
          ما الأسلوب التقييمي الأنسب لقياس تقدم طالب من ذوي الإعاقات الشديدة والمتعددة عبر ملفات الإنجاز والأداء الميداني؟
        </h3>
        <div class="kc-options">
          <button type="button" class="kc-option" data-correct="true">التقييم البديل (Alternative Assessment)</button>
          <button type="button" class="kc-option" data-correct="false">الاختبارات التحصيلية الورقية الموحدة فقط</button>
          <button type="button" class="kc-option" data-correct="false">المسح السمعي الأولي</button>
        </div>
        <div class="kc-feedback" style="margin-top:12px; font-weight:700; font-size:0.92rem;"></div>
      </section>
    `
  },

  /* ========================================================
     الخاتمة والمراجع العلمية (القسم 11 + 109 مرجعاً)
     ======================================================== */
  summary: {
    jumps: [
      { id: 'sum-conclusion', label: '1. الخاتمة التركيبية' },
      { id: 'sum-map', label: '2. خريطة التكامل' },
      { id: 'sum-refs', label: '3. المراجع (109)' }
    ],
    html: `
      <section class="lesson-section" id="sum-conclusion">
        <h2>1. خاتمة الوحدة الثانية</h2>
        <div class="card card-sand" style="padding:24px 26px; display:grid; gap:14px;">
          <p style="margin:0; color:var(--text-body); font-size:1rem; line-height:1.85;">
            يتضح من خلال هذه الوحدة أن التعامل الفعال مع فئات التربية الخاصة والاضطرابات النمائية العصبية يتطلب الابتعاد عن النظرة التبسيطية أو التصنيف الأحادي. إن التكامل بين التشخيص الطبي والمعياري والدليل التشخيصي (<span class="term-en">DSM-5</span>)، إلى جانب التقييم التربوي والسلوكي الوظيفي المستمر، يشكل الأساس للتدخلات الناجحة.
          </p>
          <p style="margin:0; color:var(--text-body); font-size:1rem; line-height:1.85;">
            وسواء تم التركيز على <strong>نموذج الاستجابة للتدخل (<span class="term-en">RTI</span>)</strong> في صعوبات التعلم، أو <strong>التقييم الوظيفي للسلوك (<span class="term-en">FBA</span>)</strong> عند الطلبة ذوي الاضطرابات السلوكية والانفعالية، أو <strong>أنظمة التواصل البديل (<span class="term-en">AAC</span>)</strong> و<strong>التكنولوجيا المساعدة</strong> في اضطرابات التواصل والإعاقات الحسية والشديدة، فإن الهدف الأسمى يتمركز حول <strong>تمكين الفرد، وتحقيق أعلى مستويات الاستقلالية، وتقرير المصير، والاندماج المجتمعي والأكاديمي الشامل</strong>.
          </p>
        </div>
      </section>

      <section class="lesson-section" id="sum-map">
        <h2>2. خريطة التكامل السريعة للمعلم (ملخص محاور الوحدة الثانية)</h2>
        <div class="styled-table-wrap">
          <table class="styled-table">
            <thead>
              <tr>
                <th style="width:24%;">المحور / الفئة</th>
                <th style="width:36%;">أبرز إطار تشخيصي / تقييمي</th>
                <th>أبرز تدخل أو مبدأ داعم</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>1. صعوبات التعلم (LD)</strong></td><td>نموذج <span class="term-en">RTI</span> ثلاثي المستويات + تقييم شامل</td><td>التعليم الصريح، التسهيلات، التنظيم الذاتي</td></tr>
              <tr><td><strong>2. ADHD</strong></td><td>معايير <span class="term-en">DSM-5</span> (6 أشهر، بيئتان، قبل 12 عاماً)</td><td>العلاج المتكامل (<span class="term-en">MTA</span>): دوائي + سلوكي + تنسيق مدرسي</td></tr>
              <tr><td><strong>3. EBD</strong></td><td><span class="term-en">MTSS / PBIS</span> + التقييم الوظيفي للسلوك (<span class="term-en">FBA</span>)</td><td><span class="term-en">CBT</span>، <span class="term-en">IEP</span>، الخدمات الشاملة</td></tr>
              <tr><td><strong>4. اضطرابات التواصل</strong></td><td>نموذج <span class="term-en">Levelt</span> + <span class="term-en">MacArthur-Bates</span></td><td>إعادة الصياغة (<span class="term-en">Recasting</span>) + <span class="term-en">AAC</span></td></tr>
              <tr><td><strong>5. الصم وضعاف السمع</strong></td><td>قاعدة <span dir="ltr">1–3–6</span> + تقييم بلغة الإشارة</td><td>النهج ثنائي اللغة وثنائي النمط (<span class="term-en">Bilingual-Bimodal</span>)</td></tr>
              <tr><td><strong>6. الإعاقة البصرية</strong></td><td><span class="term-en">FVA</span>، <span class="term-en">LMA</span>، <span class="term-en">AT</span>، <span class="term-en">O&amp;M</span></td><td>المنهج التعليمي الموسع (<span class="term-en">ECC</span>) — 9 مجالات</td></tr>
              <tr><td><strong>7. طيف التوحد (ASD)</strong></td><td><span class="term-en">DSM-5</span> + <span class="term-en">ADOS-2</span> / <span class="term-en">ADI-R</span> / <span class="term-en">CARS-2</span> / <span class="term-en">Vineland</span></td><td><span class="term-en">ABA</span>، <span class="term-en">DTT</span>، <span class="term-en">PECS</span>، <span class="term-en">PRT</span>، القصص الاجتماعية</td></tr>
              <tr><td><strong>8. الإعاقات الشديدة والمتعددة</strong></td><td><span class="term-en">ABC</span> + تقييم التفضيلات + التقييم البديل</td><td><span class="term-en">Prompts / Fading</span> + مبادئ الرشد المدعوم وتقرير المصير</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-section" id="sum-refs" data-no-tts>
        <h2>3. المراجع العلمية المعتمدة للوحدة الثانية</h2>
        <div class="ref-box">
          <div class="ref-toolbar">
            <input type="search" id="ref-search-input" class="ref-search" placeholder="ابحثي باسم المؤلف أو السنة أو الموضوع (مثل: Barkley أو DSM أو RTI)..." aria-label="بحث في المراجع العلمية">
            <span class="badge badge-mint" id="ref-count-badge">109 مرجعاً</span>
          </div>
          <ol class="ref-list" id="unit2-ref-list"></ol>
        </div>
      </section>
    `
  }
};


/* ==========================================================
   رسوم توضيحية مخصصة (RTL SVG Diagrams) للمحاور 2–8
   (المحور الأول يحتوي على هرم ومخطط RTI التفاعلي)
   ========================================================== */
window.UNIT2_DIAGRAMS = {
  adhd: {
    targetSection: 'adhd-concept',
    caption: 'الأنماط الثلاثة لاضطراب نقص الانتباه وفرط الحركة (ADHD) وفق الدليل التشخيصي DSM-5',
    svg: `<svg class="diagram" viewBox="0 0 660 235" role="img" aria-label="أنماط اضطراب نقص الانتباه وفرط الحركة الثلاثة">
      <rect x="10" y="10" width="640" height="215" rx="16" fill="none" stroke="var(--line-2)" stroke-dasharray="5 5"/>
      <text x="330" y="41" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">ثلاثة أنماط، واضطراب واحد</text>
      <g>
        <rect x="438" y="62" width="186" height="140" rx="13" fill="var(--surface)" stroke="var(--line)"/>
        <circle cx="531" cy="92" r="15" fill="var(--sky)"/><text x="531" y="97" text-anchor="middle" font-size="13" fill="#fff">أ</text>
        <text x="531" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">نقص الانتباه</text>
        <text x="531" y="146" text-anchor="middle" font-size="11" fill="var(--muted)">تشتت · نسيان · فقدان الأدوات</text>
        <text x="531" y="166" text-anchor="middle" font-size="11" fill="var(--muted)">ضعف التنظيم وإكمال المهام</text>
        <text x="531" y="186" text-anchor="middle" font-size="11" fill="var(--muted)">لا يشترط فرط الحركة</text>
      </g>
      <g>
        <rect x="237" y="62" width="186" height="140" rx="13" fill="var(--surface)" stroke="var(--line)"/>
        <circle cx="330" cy="92" r="15" fill="var(--accent)"/><text x="330" y="97" text-anchor="middle" font-size="13" fill="#fff">ب</text>
        <text x="330" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">فرط الحركة والاندفاعية</text>
        <text x="330" y="146" text-anchor="middle" font-size="11" fill="var(--muted)">تململ · عدم انتظار الدور</text>
        <text x="330" y="166" text-anchor="middle" font-size="11" fill="var(--muted)">مقاطعة · كلام مفرط</text>
        <text x="330" y="186" text-anchor="middle" font-size="11" fill="var(--muted)">حركة مستمرة</text>
      </g>
      <g>
        <rect x="36" y="62" width="186" height="140" rx="13" fill="var(--accent2-soft)" stroke="var(--accent-2)"/>
        <circle cx="129" cy="92" r="15" fill="var(--brand)"/><text x="129" y="97" text-anchor="middle" font-size="13" fill="#fff">ج</text>
        <text x="129" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">النمط المشترك</text>
        <text x="129" y="146" text-anchor="middle" font-size="11" fill="var(--muted)">اجتماع أعراض (أ) و(ب)</text>
        <text x="129" y="166" text-anchor="middle" font-size="11" fill="var(--muted)">الأكثر شيوعاً في العيادات</text>
        <text x="129" y="186" text-anchor="middle" font-size="11" fill="var(--muted)">يحتاج خطة متكاملة</text>
      </g>
    </svg>`
  },
  ebd: {
    targetSection: 'ebd-intervention',
    caption: 'دورة تحليل السلوك الوظيفي ABC: المقدمة (Antecedent) ← السلوك (Behavior) ← النتيجة (Consequence)',
    svg: `<svg class="diagram" viewBox="0 0 680 260" role="img" aria-label="دورة تحليل السلوك ABC">
      <defs><marker id="arrowABC" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="var(--accent)"/></marker></defs>
      <g>
        <rect x="470" y="60" width="180" height="100" rx="14" fill="var(--sky-soft)" stroke="var(--sky)"/>
        <text x="560" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">المقدمة</text>
        <text x="560" y="107" text-anchor="middle" font-size="10.5" fill="var(--muted)">Antecedent</text>
        <text x="560" y="130" text-anchor="middle" font-size="11" fill="var(--ink-2)">ما حدث قبل السلوك؟</text>
        <text x="560" y="147" text-anchor="middle" font-size="11" fill="var(--ink-2)">مهمة صعبة · ضوضاء · تعليمات</text>
      </g>
      <g>
        <rect x="250" y="60" width="180" height="100" rx="14" fill="var(--accent-soft)" stroke="var(--accent)"/>
        <text x="340" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">السلوك</text>
        <text x="340" y="107" text-anchor="middle" font-size="10.5" fill="var(--muted)">Behavior</text>
        <text x="340" y="130" text-anchor="middle" font-size="11" fill="var(--ink-2)">ماذا فعل الطالب بدقة؟</text>
        <text x="340" y="147" text-anchor="middle" font-size="11" fill="var(--ink-2)">وصف قابل للملاحظة لا تفسير</text>
      </g>
      <g>
        <rect x="30" y="60" width="180" height="100" rx="14" fill="var(--accent2-soft)" stroke="var(--accent-2)"/>
        <text x="120" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">النتيجة</text>
        <text x="120" y="107" text-anchor="middle" font-size="10.5" fill="var(--muted)">Consequence</text>
        <text x="120" y="130" text-anchor="middle" font-size="11" fill="var(--ink-2)">ماذا حدث بعده؟</text>
        <text x="120" y="147" text-anchor="middle" font-size="11" fill="var(--ink-2)">انتباه · هروب · إحساس</text>
      </g>
      <g stroke="var(--accent)" stroke-width="1.6" fill="none" marker-end="url(#arrowABC)">
        <path d="M462 110 L438 110"/><path d="M242 110 L218 110"/>
        <path d="M120 170 C120 215 340 215 340 170" stroke-dasharray="4 4"/>
      </g>
      <text x="340" y="238" text-anchor="middle" font-size="11" fill="var(--muted)">نبحث عن وظيفة السلوك: ما الذي يحصل عليه الطالب أو يهرب منه؟ ثم نعلّم بديلاً يحقق الوظيفة نفسها.</text>
    </svg>`
  },
  comm: {
    targetSection: 'comm-levelt',
    caption: 'مراحل إنتاج الكلام الأربع وفق نموذج ليفيلت (Levelt) لتحديد موضع الصعوبة بدقة',
    svg: `<svg class="diagram" viewBox="0 0 690 250" role="img" aria-label="مراحل إنتاج الكلام الأربع وفق نموذج ليفيلت">
      <defs><marker id="arrowL" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--line-2)"/></marker></defs>
      <text x="345" y="28" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">من الفكرة إلى الصوت: أربع مراحل</text>
      <g font-size="11">
        <g><rect x="520" y="55" width="150" height="120" rx="13" fill="var(--brand-soft)" stroke="var(--brand)"/>
          <circle cx="595" cy="82" r="14" fill="var(--brand)"/><text x="595" y="87" text-anchor="middle" font-size="12" fill="#fff">١</text>
          <text x="595" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">تكوين الفكرة</text>
          <text x="595" y="132" text-anchor="middle" font-size="9.5" fill="var(--muted)">Conceptualization</text>
          <text x="595" y="152" text-anchor="middle" fill="var(--ink-2)">تحديد المعنى المراد</text>
          <text x="595" y="167" text-anchor="middle" fill="var(--ink-2)">التعبير عنه</text></g>
        <g><rect x="355" y="55" width="150" height="120" rx="13" fill="var(--surface)" stroke="var(--line)"/>
          <circle cx="430" cy="82" r="14" fill="var(--accent-2)"/><text x="430" y="87" text-anchor="middle" font-size="12" fill="#fff">٢</text>
          <text x="430" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">الترميز اللغوي</text>
          <text x="430" y="132" text-anchor="middle" font-size="9.5" fill="var(--muted)">Lexical Encoding</text>
          <text x="430" y="152" text-anchor="middle" fill="var(--ink-2)">اختيار الكلمات</text>
          <text x="430" y="167" text-anchor="middle" fill="var(--ink-2)">وتنظيمها نحوياً</text></g>
        <g><rect x="190" y="55" width="150" height="120" rx="13" fill="var(--surface)" stroke="var(--line)"/>
          <circle cx="265" cy="82" r="14" fill="var(--accent)"/><text x="265" y="87" text-anchor="middle" font-size="12" fill="#fff">٣</text>
          <text x="265" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">الترميز الصوتي</text>
          <text x="265" y="132" text-anchor="middle" font-size="9.5" fill="var(--muted)">Phonological Encoding</text>
          <text x="265" y="152" text-anchor="middle" fill="var(--ink-2)">تحويل الكلمات</text>
          <text x="265" y="167" text-anchor="middle" fill="var(--ink-2)">إلى أصوات مرتبة</text></g>
        <g><rect x="25" y="55" width="150" height="120" rx="13" fill="var(--surface)" stroke="var(--line)"/>
          <circle cx="100" cy="82" r="14" fill="#2f7783"/><text x="100" y="87" text-anchor="middle" font-size="12" fill="#fff">٤</text>
          <text x="100" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">التنفيذ الحركي</text>
          <text x="100" y="132" text-anchor="middle" font-size="9.5" fill="var(--muted)">Articulation</text>
          <text x="100" y="152" text-anchor="middle" fill="var(--ink-2)">حركات أعضاء النطق</text>
          <text x="100" y="167" text-anchor="middle" fill="var(--ink-2)">لإنتاج الكلام</text></g>
      </g>
      <g stroke="var(--line-2)" stroke-width="1.4" marker-end="url(#arrowL)"><path d="M515 115 L510 115"/><path d="M350 115 L345 115"/><path d="M185 115 L180 115"/></g>
      <text x="345" y="215" text-anchor="middle" font-size="11" fill="var(--muted)">الاضطراب قد يقع في أي مرحلة؛ لذلك يبدأ التقييم من تحديد أين تنكسر السلسلة.</text>
    </svg>`
  },
  dhh: {
    targetSection: 'dhh-136',
    caption: 'المسار الزمني لقاعدة 1-3-6 للكشف المبكر والتدخل لدى الأطفال الصم وضعاف السمع',
    svg: `<svg class="diagram" viewBox="0 0 680 265" role="img" aria-label="قاعدة 1-3-6 للكشف عن ضعف السمع">
      <text x="340" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">قاعدة 1-3-6: كل شهر يصنع فرقاً</text>
      <line x1="590" y1="115" x2="80" y2="115" stroke="var(--line-2)" stroke-width="2"/>
      <g><circle cx="575" cy="115" r="28" fill="var(--brand)"/><text x="575" y="121" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">1</text>
        <text x="575" y="168" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">الشهر الأول</text>
        <text x="575" y="188" text-anchor="middle" font-size="10.5" fill="var(--muted)">فحص السمع الأولي</text>
        <text x="575" y="205" text-anchor="middle" font-size="10.5" fill="var(--muted)">لكل مولود</text></g>
      <g><circle cx="355" cy="115" r="28" fill="var(--accent)"/><text x="355" y="121" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">3</text>
        <text x="355" y="168" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">خلال 3 أشهر</text>
        <text x="355" y="188" text-anchor="middle" font-size="10.5" fill="var(--muted)">تقييم تشخيصي شامل</text>
        <text x="355" y="205" text-anchor="middle" font-size="10.5" fill="var(--muted)">إن لم ينجح الفحص</text></g>
      <g><circle cx="135" cy="115" r="28" fill="#2f7783"/><text x="135" y="121" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">6</text>
        <text x="135" y="168" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">خلال 6 أشهر</text>
        <text x="135" y="188" text-anchor="middle" font-size="10.5" fill="var(--muted)">بدء التدخل المبكر</text>
        <text x="135" y="205" text-anchor="middle" font-size="10.5" fill="var(--muted)">والبرامج الأسرية</text></g>
      <text x="340" y="245" text-anchor="middle" font-size="10.5" fill="var(--muted)">الهدف: تشخيص مبكر وتدخل مبكر خلال الأشهر الستة الأولى من العمر.</text>
    </svg>`
  },
  vi: {
    targetSection: 'vi-anatomy',
    caption: 'مقطع تشريحي مبسط للعين يوضح مسار الضوء من القرنية حتى العصب البصري',
    svg: `<svg class="diagram" viewBox="0 0 700 330" role="img" aria-label="مقطع تشريحي مبسط للعين">
      <text x="350" y="26" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">العين: ثلاث طبقات ومسار للضوء</text>
      <ellipse cx="350" cy="170" rx="148" ry="108" fill="var(--surface-2)" stroke="var(--line-2)" stroke-width="2"/>
      <path d="M232 96 Q350 62 468 96" fill="none" stroke="var(--brand)" stroke-width="2" opacity="0.4"/>
      <path d="M202 170 Q232 92 350 62 Q468 92 498 170 Q468 248 350 278 Q232 248 202 170" fill="none" stroke="var(--brand)" stroke-width="3"/>
      <path d="M240 110 Q350 80 460 110" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 4"/>
      <ellipse cx="255" cy="170" rx="20" ry="44" fill="var(--sky-soft)" stroke="#2f7783" stroke-width="2"/>
      <ellipse cx="300" cy="170" rx="15" ry="40" fill="var(--accent2-soft)" stroke="var(--accent-2)" stroke-width="2"/>
      <circle cx="350" cy="170" r="16" fill="var(--surface)" stroke="var(--line-2)"/>
      <circle cx="350" cy="170" r="7" fill="var(--brand)"/>
      <path d="M486 190 Q530 200 560 226" fill="none" stroke="#b07a3a" stroke-width="9" stroke-linecap="round"/>
      <circle cx="470" cy="145" r="9" fill="var(--accent)" opacity="0.85"/>
      <g stroke="var(--line-2)" stroke-width="1" stroke-dasharray="3 3">
        <path d="M238 112 L150 70"/><path d="M258 170 L150 170"/><path d="M302 128 L300 70"/>
        <path d="M462 118 L560 70"/><path d="M470 145 L570 140"/><path d="M535 214 L610 250"/>
      </g>
      <g font-size="11.5" fill="var(--ink-2)">
        <text x="145" y="64" text-anchor="end">القرنية</text><text x="145" y="176" text-anchor="end">القزحية والحدقة</text>
        <text x="300" y="62" text-anchor="middle">العدسة</text><text x="565" y="64" text-anchor="start">الشبكية</text>
        <text x="575" y="144" text-anchor="start">البقعة الصفراء</text><text x="615" y="256" text-anchor="start">العصب البصري</text>
      </g>
      <text x="350" y="312" text-anchor="middle" font-size="10.5" fill="var(--muted)">الضوء ← القرنية ← الحدقة ← العدسة ← الشبكية ← العصب البصري ← الدماغ</text>
    </svg>`
  },
  asd: {
    targetSection: 'asd-dsm5',
    caption: 'مجالا أعراض اضطراب طيف التوحد (ASD) وفق الدليل التشخيصي DSM-5',
    svg: `<svg class="diagram" viewBox="0 0 660 300" role="img" aria-label="مجالا أعراض طيف التوحد وفق DSM-5">
      <text x="330" y="28" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">طيف التوحد: مجالان يلتقيان</text>
      <circle cx="250" cy="160" r="108" fill="var(--sky-soft)" stroke="var(--sky)" stroke-width="1.5" opacity="0.9"/>
      <circle cx="410" cy="160" r="108" fill="var(--accent2-soft)" stroke="var(--accent-2)" stroke-width="1.5" opacity="0.9"/>
      <text x="190" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">التواصل والتفاعل</text>
      <text x="190" y="155" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">الاجتماعي</text>
      <text x="190" y="178" text-anchor="middle" font-size="10" fill="var(--muted)">تبادل انفعالي · غير لفظي</text>
      <text x="190" y="194" text-anchor="middle" font-size="10" fill="var(--muted)">بناء العلاقات · سياقات</text>
      <text x="470" y="135" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">السلوك والاهتمامات</text>
      <text x="470" y="155" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">المقيدة والمتكررة</text>
      <text x="470" y="178" text-anchor="middle" font-size="10" fill="var(--muted)">حركات نمطية · إصرار على الروتين</text>
      <text x="470" y="194" text-anchor="middle" font-size="10" fill="var(--muted)">اهتمامات شديدة · حسّية</text>
      <text x="330" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">طيف</text>
      <text x="330" y="186" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">التوحد</text>
      <text x="330" y="286" text-anchor="middle" font-size="10" fill="var(--muted)">يجب ظهور قصور في المجال الأول + عرضين على الأقل من المجال الثاني، مع تأثير وظيفي مبكر.</text>
    </svg>`
  },
  smd: {
    targetSection: 'smd-adulthood',
    caption: 'مبادئ الرشد المدعوم (Supported Adulthood) الثلاثة لتمكين ذوي الإعاقات الشديدة والمتعددة',
    svg: `<svg class="diagram" viewBox="0 0 660 240" role="img" aria-label="مبادئ الرشد المدعوم الثلاثة">
      <text x="330" y="30" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">الرشد المدعوم: ثلاثة مبادئ</text>
      <g>
        <rect x="438" y="55" width="186" height="140" rx="14" fill="var(--brand-soft)" stroke="var(--brand)"/>
        <circle cx="531" cy="90" r="19" fill="var(--brand)"/><text x="531" y="96" text-anchor="middle" font-size="13" fill="#fff">١</text>
        <text x="531" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">الاستقلالية الذاتية</text>
        <text x="531" y="152" text-anchor="middle" font-size="10.5" fill="var(--muted)">اتخاذ القرارات</text>
        <text x="531" y="170" text-anchor="middle" font-size="10.5" fill="var(--muted)">وإدارة شؤون الحياة</text>
      </g>
      <g>
        <rect x="237" y="55" width="186" height="140" rx="14" fill="var(--accent2-soft)" stroke="var(--accent-2)"/>
        <circle cx="330" cy="90" r="19" fill="var(--accent)"/><text x="330" y="96" text-anchor="middle" font-size="13" fill="#fff">٢</text>
        <text x="330" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">الانتماء للمجتمع</text>
        <text x="330" y="152" text-anchor="middle" font-size="10.5" fill="var(--muted)">مشاركة حقيقية</text>
        <text x="330" y="170" text-anchor="middle" font-size="10.5" fill="var(--muted)">واندماج اجتماعي</text>
      </g>
      <g>
        <rect x="36" y="55" width="186" height="140" rx="14" fill="var(--sky-soft)" stroke="var(--sky)"/>
        <circle cx="129" cy="90" r="19" fill="#2f7783"/><text x="129" y="96" text-anchor="middle" font-size="13" fill="#fff">٣</text>
        <text x="129" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">فرص النمو والتغيير</text>
        <text x="129" y="152" text-anchor="middle" font-size="10.5" fill="var(--muted)">التعلم والتطور</text>
        <text x="129" y="170" text-anchor="middle" font-size="10.5" fill="var(--muted)">وتحقيق الإمكانات</text>
      </g>
    </svg>`
  }
};

/* ==========================================================
   بطاقات المفاهيم ثلاثية الأبعاد (3D Flip Flashcards) لكل محور
   ========================================================== */
window.UNIT2_FLASHCARDS = {
  ld: [
    { front: 'عسر القراءة', sub: 'Dyslexia', back: 'صعوبة في التعرف على الكلمات وفك الرموز والتهجئة والطلاقة والفهم، ترتبط غالباً بالمعالجة الصوتية.' },
    { front: 'عسر الحساب', sub: 'Dyscalculia', back: 'صعوبة في فهم المفاهيم الرياضية والأعداد والتسلسل والعلاقات المكانية والعمليات المجردة.' },
    { front: 'الاستجابة للتدخل', sub: 'Response to Intervention', back: 'نموذج متدرج يقدم تعليماً وتدخلات متزايدة الكثافة ويراقب استجابة الطالب بالبيانات قبل قرار التشخيص.' },
    { front: 'الوظائف التنفيذية', sub: 'Executive Functions', back: 'عمليات معرفية عليا مثل التخطيط والتنظيم ومراقبة الأداء وكفّ الاستجابة، كثيراً ما تتأثر في صعوبات التعلم.' }
  ],
  adhd: [
    { front: 'ADHD', sub: 'Attention-Deficit/Hyperactivity Disorder', back: 'اضطراب نمائي عصبي يبدأ في الطفولة ويتميز بنقص انتباه و/أو فرط حركة واندفاعية يؤثر في الأداء اليومي.' },
    { front: 'الاندفاعية', sub: 'Impulsivity', back: 'الميل إلى التصرف قبل التفكير، مثل مقاطعة الآخرين أو عدم انتظار الدور، وقد يشكل خطراً على السلامة.' },
    { front: 'العلاج المتكامل', sub: 'Multimodal Treatment', back: 'جمع التدخل الدوائي (عند الحاجة) والسلوكي ودعم الأسرة والمدرسة ضمن خطة واحدة منسقة.' },
    { front: 'فترات الحركة المخططة', sub: 'Movement Breaks', back: 'فرص حركية مقصودة ومنظمة تساعد على تنظيم الانتباه، بدلاً من عقاب التململ.' }
  ],
  ebd: [
    { front: 'EBD', sub: 'Emotional and Behavioral Disorders', back: 'صعوبات مستمرة في التحكم بالمشاعر أو السلوك أو العلاقات تؤثر في التعلم، وتُعد مفهوماً تربوياً لا تشخيصاً مستقلاً.' },
    { front: 'FBA', sub: 'Functional Behavior Assessment', back: 'عملية منظمة لفهم وظيفة السلوك من خلال السوابق والنتائج، تُستخدم لبناء خطة تدخل فردية.' },
    { front: 'السلوكيات الداخلية', sub: 'Internalizing Behaviors', back: 'مشكلات موجهة للداخل مثل القلق والاكتئاب والانسحاب الاجتماعي، وقد تكون أقل ظهوراً لكنها خطيرة.' },
    { front: 'PBIS', sub: 'Positive Behavioral Interventions', back: 'إطار متدرج للوقاية والدعم السلوكي الإيجابي على مستوى المدرسة والصف والفرد.' }
  ],
  comm: [
    { front: 'الترميز الصوتي', sub: 'Phonological Encoding', back: 'مرحلة تحويل الكلمات إلى تمثيلات صوتية وتحديد الأصوات وترتيبها قبل النطق.' },
    { front: 'إعادة الصياغة', sub: 'Recasting', back: 'إعادة جملة الطفل الخاطئة بصياغة سليمة دون تغيير المعنى، لتقديم نموذج لغوي طبيعي.' },
    { front: 'التواصل المعزز والبديل', sub: 'AAC', back: 'وسائل وأساليب تواصل بديلة أو مكملة للكلام، مثل الصور واللوحات والأجهزة الناطقة والإشارات.' },
    { front: 'البراغماتية', sub: 'Pragmatics', back: 'الاستخدام الاجتماعي للغة: تبادل الأدوار، فهم السياق، واحترام قواعد الحوار.' }
  ],
  dhh: [
    { front: 'قاعدة 1-3-6', sub: '1-3-6 Rule', back: 'فحص السمع في الشهر الأول، تقييم تشخيصي خلال 3 أشهر، وبدء التدخل المبكر خلال 6 أشهر.' },
    { front: 'ثنائي اللغة وثنائي النمط', sub: 'Bilingual-Bimodal', back: 'نهج يجمع لغة الإشارة مع اللغة المكتوبة/المنطوقة لدعم الهوية والتواصل والتعلم الأكاديمي.' },
    { front: 'لغة الإشارة', sub: 'Sign Language', back: 'نظام لغوي بصري مستقل بقواعد ونحو خاص، وليس ترجمة حرفية للغة المنطوقة.' },
    { front: 'التواصل المتزامن', sub: 'Simultaneous Communication', back: 'الجمع بين الكلام الإشاري والكلام المنطوق في الوقت نفسه.' }
  ],
  vi: [
    { front: 'FVA', sub: 'Functional Vision Assessment', back: 'تقييم كيفية استخدام الطالب لبقايا بصره في البيئة الواقعية، وتحت ظروف إضاءة ومسافات مختلفة.' },
    { front: 'LMA', sub: 'Learning Media Assessment', back: 'تقييم يحدد الوسيلة الأنسب للتعلم: برايل، طباعة مكبرة، مواد سمعية، أو مزيج منها.' },
    { front: 'ECC', sub: 'Expanded Core Curriculum', back: 'تسعة مجالات مهارية مكملة للمنهج الأكاديمي، تهدف إلى استقلالية الطالب الكفيف أو ضعيف البصر.' },
    { front: 'CVI', sub: 'Cortical Visual Impairment', back: 'إعاقة بصرية ناتجة عن خلل في معالجة الرؤية بالدماغ مع سلامة العين تشريحياً.' }
  ],
  asd: [
    { front: 'ASD', sub: 'Autism Spectrum Disorder', back: 'اضطراب نمائي عصبي يظهر مبكراً، ويتميز بقصور في التواصل والتفاعل الاجتماعي وأنماط سلوكية مقيدة ومتكررة.' },
    { front: 'ADOS-2', sub: 'Autism Diagnostic Observation Schedule', back: 'أداة ملاحظة مباشرة من الأدوات المعيارية لتقييم أعراض طيف التوحد.' },
    { front: 'PECS', sub: 'Picture Exchange Communication System', back: 'نظام تواصل بتبادل الصور يعلّم الشخص مبادرة التواصل الوظيفي عبر تبادل بطاقة صورة.' },
    { front: 'القصص الاجتماعية', sub: 'Social Stories', back: 'نصوص قصيرة مبسطة تصف موقفاً اجتماعياً والتوقعات والسلوك المناسب، وتُستخدم لتعليم المهارات الاجتماعية.' }
  ],
  smd: [
    { front: 'الإعاقات الشديدة والمتعددة', sub: 'Severe and Multiple Disabilities', back: 'اجتماع إعاقتين أو أكثر يؤثر جوهرياً في الحركة والتعلم والتواصل والاستقلالية، ويستدعي دعماً شاملاً.' },
    { front: 'التقييم البديل', sub: 'Alternative Assessment', back: 'تقييم يعتمد على ملفات الإنجاز والأداء الميداني والملاحظة بدلاً من الاختبارات المعيارية غير المناسبة.' },
    { front: 'تقييم التفضيلات', sub: 'Preference Assessment', back: 'إجراء منظم لتحديد المثيرات والأنشطة المحببة التي يمكن استخدامها كمعززات في التعلم.' },
    { front: 'الرشد المدعوم', sub: 'Supported Adulthood', back: 'إطار يهدف إلى حياة راشدة مستقلة نسبياً من خلال دعم القرار والانتماء المجتمعي وفرص النمو.' }
  ]
};
