/* VALHAN AI — Platform-Wide Knowledge Index, Verified Navigation & Smart Discovery */
(() => {
  'use strict';

  const FALLBACK_GLOSSARY = [
    ['BMR', 'معدل الأيض الأساسي', 'Basal Metabolic Rate', 'تقدير الطاقة المستخدمة في الراحة.', 'Estimated energy used at rest.'],
    ['TDEE', 'إجمالي الإنفاق اليومي', 'Total Daily Energy Expenditure', 'تقدير الطاقة المصروفة خلال اليوم كله.', 'Estimated total energy used throughout a day.'],
    ['Progressive Overload', 'التحميل التدريجي', 'Progressive Overload', 'زيادة التحدي تدريجيًا بطريقة قابلة للاستشفاء.', 'Gradually increasing training challenge while allowing recovery.'],
    ['Range of Motion', 'مدى الحركة', 'Range of Motion', 'المسافة التي يتحرك خلالها المفصل أثناء التمرين.', 'The movement distance a joint travels during an exercise.'],
    ['RPE', 'مقياس الجهد المدرك', 'Rate of Perceived Exertion', 'تقييم شخصي لصعوبة الجهد.', 'A subjective rating of effort difficulty.'],
    ['DOMS', 'ألم العضلات المتأخر', 'Delayed Onset Muscle Soreness', 'إحساس بالتيبس أو الانزعاج قد يظهر بعد تمرين غير معتاد.', 'Soreness that may occur after unfamiliar exercise.'],
    ['Superset', 'سوبر سيت', 'Superset', 'أداء تمرينين متتاليين وفق تصميم الجلسة.', 'Two exercises performed consecutively as programmed.'],
    ['Recovery', 'الاستشفاء', 'Recovery', 'العمليات التي تساعد الجسم على التعافي بين الجلسات.', 'Processes that help the body recover between sessions.']
  ];

  const FALLBACK_EQUATIONS = [
    {
      id: 'mifflin',
      recommended: true,
      nameAr: 'Mifflin–St Jeor',
      nameEn: 'Mifflin–St Jeor',
      summaryAr: 'المعادلة الافتراضية الموصى بها لمعظم البالغين باستخدام الوزن والطول والعمر والجنس دون الحاجة لنسبة الدهون.',
      summaryEn: 'Default recommended baseline using weight, height, age, and sex without needing body-fat %.'
    },
    {
      id: 'harris',
      recommended: false,
      nameAr: 'Harris–Benedict المُحدّثة (1984)',
      nameEn: 'Revised Harris–Benedict (1984)',
      summaryAr: 'التحديث العلمي لعام 1984 (Roza & Shizgal) للمعادلة الكلاسيكية لمقارنة النتائج المرجعية.',
      summaryEn: 'The 1984 Roza & Shizgal revision of the classic Harris–Benedict equation for comparing baseline estimates.'
    },
    {
      id: 'katch',
      recommended: false,
      nameAr: 'Katch–McArdle',
      nameEn: 'Katch–McArdle',
      summaryAr: 'تحسب BMR عبر الكتلة الخالية من الدهون (LBM) وتتطلب إدخال نسبة الدهون % (3–70%).',
      summaryEn: 'Calculates BMR from Lean Body Mass (LBM) and requires entering Body Fat % (3%–70%).'
    }
  ];

  const VERIFIED_TEAM = Object.freeze({
    developer: {
      name: 'Simo',
      roleAr: 'مطور واجهات أمامية (Front-End Developer)',
      roleEn: 'Front-End Developer',
      projects: ['HyperNest', 'Mr.Ahmed'],
      channels: ['GitHub (github.com/simo-g1)', 'WhatsApp', 'Instagram (@simo.g3)', 'TikTok (@simo.dev3)', 'Facebook']
    },
    coach: {
      nameAr: 'محمد حاتم',
      nameEn: 'Mohamed Hatem',
      whatsapp: '01044967064',
      instagram: '@_mohameddhatem1',
      packages: [
        { ar: 'شهر: 150 جنيه (بدل 250)', en: '1 Month: 150 EGP (was 250)' },
        { ar: '3 شهور: 250 جنيه (بدل 400)', en: '3 Months: 250 EGP (was 400)' },
        { ar: '6 شهور: 450 جنيه (بدل 750)', en: '6 Months: 450 EGP (was 750)' },
        { ar: 'سنة: 800 جنيه (بدل 1400 - BEST VALUE)', en: '1 Year: 800 EGP (was 1400 - BEST VALUE)' }
      ]
    }
  });

  const VERIFIED_PAGES = Object.freeze({
    home: { path: 'index.html', ar: 'الرئيسية', en: 'Home' },
    plans: { path: 'pages/workout-plans.html', ar: 'خطط التدريب', en: 'Workout plans' },
    builder: { path: 'pages/workout-builder.html', ar: 'منشئ الخطط', en: 'Plan builder' },
    exercises: { path: 'pages/exercises.html', ar: 'مكتبة التمارين', en: 'Exercise library' },
    exerciseCompare: { path: 'pages/exercises.html?tool=compare#exercise-tools', ar: 'مقارنة التمارين', en: 'Compare exercises' },
    exerciseAlternatives: { path: 'pages/exercises.html?tool=alternatives#exercise-tools', ar: 'بدائل التمارين', en: 'Exercise alternatives' },
    equipmentExplorer: { path: 'pages/exercises.html?tool=equipment#exercise-tools', ar: 'مستكشف المعدات', en: 'Equipment explorer' },
    anatomy: { path: 'pages/anatomy.html', ar: 'تشريح العضلات', en: 'Muscle anatomy' },
    academy: { path: 'pages/academy.html', ar: 'الأكاديمية', en: 'Academy' },
    glossary: { path: 'pages/academy.html#glossary-section', ar: 'قاموس اللياقة', en: 'Fitness glossary' },
    nutrition: { path: 'pages/nutrition.html#energy-calculator', ar: 'حاسبة السعرات والتغذية', en: 'Calorie calculator & nutrition' },
    equations: { path: 'pages/calorie-equations.html', ar: 'فهم معادلات السعرات', en: 'Calorie equations guide' },
    dashboard: { path: 'pages/dashboard.html', ar: 'لوحة التدريب', en: 'Dashboard' },
    backup: { path: 'pages/dashboard.html#backup-panel', ar: 'النسخ الاحتياطي (JSON/CSV)', en: 'Backup & Export (JSON/CSV)' },
    updates: { path: 'pages/updates.html', ar: 'سجل التحديثات', en: 'Site Updates' },
    help: { path: 'pages/help.html', ar: 'مركز المساعدة', en: 'Help Center' },
    team: { path: 'pages/our-team.html', ar: 'فريق العمل', en: 'Our Team' },
    coach: { path: 'pages/coach.html', ar: 'المدرب والتدريب أونلاين', en: 'Coach & Online Coaching' },
    coachPackages: { path: 'pages/coach.html#coach-packages', ar: 'باقات التدريب أونلاين', en: 'Coaching Packages' },
    developer: { path: 'pages/developer.html', ar: 'المطور Simo', en: 'Developer Simo' }
  });

  const ALLOWED_RELATIVE_BASES = new Set([
    'index.html',
    'pages/workout-plans.html',
    'pages/workout-builder.html',
    'pages/exercises.html',
    'pages/anatomy.html',
    'pages/academy.html',
    'pages/article.html',
    'pages/nutrition.html',
    'pages/calorie-equations.html',
    'pages/dashboard.html',
    'pages/updates.html',
    'pages/help.html',
    'pages/our-team.html',
    'pages/coach.html',
    'pages/developer.html'
  ]);

  const DATA_SCRIPTS = [
    { check: () => Array.isArray(globalThis.ValhanExercises), src: 'js/data/exercises.js' },
    { check: () => Array.isArray(globalThis.ValhanMuscles), src: 'js/data/muscles.js' },
    { check: () => Array.isArray(globalThis.ValhanEquipment), src: 'js/data/equipment.js' },
    { check: () => Boolean(globalThis.ValhanArticles?.list?.length), src: 'js/articles-data.js' },
    { check: () => Array.isArray(globalThis.ValhanPlans), src: 'js/data/workout-plans.js' },
    { check: () => Boolean(globalThis.ValhanHelpCenter?.faqs?.length), src: 'js/data/help-center.js' },
    { check: () => Array.isArray(globalThis.ValhanWhatsNew), src: 'js/data/whats-new.js' },
    { check: () => Boolean(globalThis.ValhanCoach?.packages?.length), src: 'js/data/coach-config.js' },
    { check: () => Boolean(globalThis.ValhanCalorieEquations?.EQUATIONS?.length), src: 'js/features/calorie-equations.js' }
  ];

  let datasetLoadPromise = null;

  function ensureDatasetsLoaded(root = '.') {
    if (typeof document === 'undefined') return Promise.resolve();
    if (datasetLoadPromise) return datasetLoadPromise;

    const cleanRoot = String(root || '.').replace(/\/+$/, '');
    const missing = DATA_SCRIPTS.filter(item => !item.check());
    if (!missing.length) {
      datasetLoadPromise = Promise.resolve();
      return datasetLoadPromise;
    }

    datasetLoadPromise = Promise.all(missing.map(item => new Promise(resolve => {
      const existing = [...document.querySelectorAll('script[src]')].find(el => el.getAttribute('src')?.endsWith(item.src));
      if (existing) {
        if (item.check()) {
          resolve();
          return;
        }
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => resolve(), { once: true });
        setTimeout(resolve, 1500);
        return;
      }
      const script = document.createElement('script');
      script.src = `${cleanRoot}/${item.src}`;
      script.async = false;
      script.defer = true;
      script.dataset.vaKnowledgeLoaded = 'true';
      script.onload = () => resolve();
      script.onerror = () => resolve();
      document.head.append(script);
    }))).then(() => {});

    return datasetLoadPromise;
  }

  function normalizeText(value) {
    return String(value || '')
      .toLocaleLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[^\p{L}\p{N}\s_-]+/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(value) {
    return normalizeText(value).split(' ').filter(tok => tok.length >= 2);
  }

  function buildLinkFromPath(root, relPath, labelAr, labelEn, lang) {
    const cleanRoot = String(root || '.').replace(/\/+$/, '');
    const basePart = String(relPath || '').split(/[?#]/)[0];
    if (!ALLOWED_RELATIVE_BASES.has(basePart)) return null;
    if (/^(https?:|javascript:|data:|mailto:|tel:|\/\/)/i.test(String(relPath))) return null;
    return {
      kind: 'link',
      href: `${cleanRoot}/${relPath}`,
      relPath,
      label: lang === 'ar' ? labelAr : labelEn
    };
  }

  function validateAction(actionSpec, root, lang) {
    if (!actionSpec) return null;
    if (typeof actionSpec === 'string') {
      if (actionSpec === 'ui:settings') {
        return { kind: 'ui', ui: 'settings', label: lang === 'ar' ? 'إعدادات المنصة' : 'Platform Settings' };
      }
      if (actionSpec === 'ui:saved') {
        return { kind: 'ui', ui: 'saved', label: lang === 'ar' ? 'مركز المحفوظات' : 'Saved Hub' };
      }
      const pageMeta = VERIFIED_PAGES[actionSpec];
      if (!pageMeta) return null;
      return buildLinkFromPath(root, pageMeta.path, pageMeta.ar, pageMeta.en, lang);
    }
    if (typeof actionSpec === 'object') {
      if (actionSpec.kind === 'ui' && (actionSpec.ui === 'settings' || actionSpec.ui === 'saved')) {
        return {
          kind: 'ui',
          ui: actionSpec.ui,
          label: actionSpec.label || (actionSpec.ui === 'settings'
            ? (lang === 'ar' ? 'إعدادات المنصة' : 'Platform Settings')
            : (lang === 'ar' ? 'مركز المحفوظات' : 'Saved Hub'))
        };
      }
      if (actionSpec.relPath) {
        return buildLinkFromPath(
          root,
          actionSpec.relPath,
          actionSpec.labelAr || actionSpec.label || '',
          actionSpec.labelEn || actionSpec.label || '',
          lang
        );
      }
    }
    return null;
  }

  function dedupeActions(specs, root, lang, max = 4) {
    const out = [];
    const seen = new Set();
    for (const spec of specs || []) {
      const valid = validateAction(spec, root, lang);
      if (!valid) continue;
      const key = valid.kind === 'ui' ? `ui:${valid.ui}` : valid.relPath;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(valid);
      if (out.length >= max) break;
    }
    return out;
  }

  function getSnapshot() {
    const glossaryRaw = Array.isArray(globalThis.ValhanArticlesGlossary) && globalThis.ValhanArticlesGlossary.length
      ? globalThis.ValhanArticlesGlossary
      : FALLBACK_GLOSSARY;
    const equations = globalThis.ValhanCalorieEquations?.EQUATIONS || FALLBACK_EQUATIONS;
    return {
      exercises: Array.isArray(globalThis.ValhanExercises) ? globalThis.ValhanExercises : [],
      muscles: Array.isArray(globalThis.ValhanMuscles) ? globalThis.ValhanMuscles : [],
      equipment: Array.isArray(globalThis.ValhanEquipment) ? globalThis.ValhanEquipment : [],
      articles: Array.isArray(globalThis.ValhanArticles?.list) ? globalThis.ValhanArticles.list : [],
      plans: Array.isArray(globalThis.ValhanPlans) ? globalThis.ValhanPlans : [],
      faqs: Array.isArray(globalThis.ValhanHelpCenter?.faqs) ? globalThis.ValhanHelpCenter.faqs : [],
      tutorials: Array.isArray(globalThis.ValhanHelpCenter?.tutorials) ? globalThis.ValhanHelpCenter.tutorials : [],
      updates: Array.isArray(globalThis.ValhanWhatsNew) ? globalThis.ValhanWhatsNew : [],
      coach: globalThis.ValhanCoach || null,
      equations,
      glossary: glossaryRaw.map(row => ({
        code: row[0],
        ar: row[1],
        en: row[2],
        defAr: row[3],
        defEn: row[4]
      }))
    };
  }

  function scoreExercise(qNorm, qTokens, ex) {
    const fields = [ex.name?.en, ex.name?.ar, ex.legacyName, ex.id].map(normalizeText).filter(Boolean);
    let score = 0;
    for (const f of fields) {
      if (f.length >= 3 && qNorm.includes(f)) score = Math.max(score, 120 + f.length);
      else if (qNorm.length >= 3 && f.includes(qNorm)) score = Math.max(score, 90);
    }
    if (!score) {
      const joined = `${fields.join(' ')} ${normalizeText(ex.muscle)} ${normalizeText(ex.equipment)}`;
      let overlap = 0;
      for (const tok of qTokens) {
        if (joined.includes(tok)) overlap += 1;
      }
      if (overlap >= 2) score = overlap * 24;
    }
    return score;
  }

  function findBestMuscle(qNorm, muscles) {
    const MUSCLE_SYNONYMS = {
      chest: ['chest', 'pectoral', 'pec', 'صدر', 'الصدر', 'بنش'],
      'front-delts': ['front delt', 'anterior delt', 'كتف امامي', 'امامي كتف'],
      'side-delts': ['side delt', 'lateral delt', 'كتف جانبي', 'رفرفه جانبي'],
      'rear-delts': ['rear delt', 'posterior delt', 'كتف خلفي'],
      shoulders: ['shoulder', 'delts', 'اكتاف', 'الكتف', 'كتف'],
      lats: ['lats', 'latissimus', 'مجنس', 'لاتس', 'سحب علوي'],
      'mid-back': ['mid back', 'rhomboid', 'منتصف الظهر', 'وسط الظهر', 'ظهر'],
      'lower-back': ['lower back', 'erector', 'اسفل الظهر', 'القطنيه'],
      traps: ['traps', 'trapezius', 'ترابيس', 'شراغز'],
      biceps: ['bicep', 'بايسبس', 'باي', 'ذراع امامي'],
      triceps: ['tricep', 'ترايسبس', 'تراي'],
      forearms: ['forearm', 'ساعد', 'ساعدين', 'سواعد'],
      quads: ['quad', 'اماميات', 'اماميه الرجل', 'رجل امامي', 'فخذ امامي'],
      hamstrings: ['hamstring', 'خلفيات', 'خلفيه الرجل', 'رجل خلفي', 'فخذ خلفي'],
      glutes: ['glute', 'مؤخره', 'ارداف'],
      adductors: ['adductor', 'ضامه', 'الضامه'],
      abductors: ['abductor', 'مبعده'],
      calves: ['calves', 'calf', 'سمانه', 'بطه الرجل'],
      core: ['abs', 'core', 'بطن', 'معده', 'جذع'],
      obliques: ['oblique', 'بطن جانبيه', 'جوانب البطن'],
      cardiovascular: ['cardio', 'كارديو', 'لياقه قلبيه']
    };

    for (const m of muscles) {
      const keys = [
        m.id,
        m.name?.ar,
        m.name?.en,
        ...(MUSCLE_SYNONYMS[m.id] || [])
      ].map(normalizeText).filter(Boolean);
      if (keys.some(k => k.length >= 2 && qNorm.includes(k))) {
        return m;
      }
    }
    return null;
  }

  function findBestGlossaryTerm(qNorm, glossary) {
    const AR_ALIASES = {
      BMR: ['bmr', 'ايض اساسي', 'معدل الايض'],
      TDEE: ['tdee', 'اجمالي الانفاق', 'انفاق يومي'],
      'Progressive Overload': ['progressive overload', 'تحميل تدريجي', 'زياده الاحمال'],
      'Range of Motion': ['range of motion', 'rom', 'مدي الحركه', 'مدى الحركة'],
      RPE: ['rpe', 'مقياس الجهد', 'الجهد المدرك'],
      DOMS: ['doms', 'الم العضلات المتاخر', 'الالم العضلي'],
      Superset: ['superset', 'سوبر سيت'],
      Recovery: ['recovery', 'استشفاء', 'التعافي']
    };
    for (const item of glossary) {
      const candidates = [item.code, item.ar, item.en, ...(AR_ALIASES[item.code] || [])]
        .map(normalizeText)
        .filter(Boolean);
      if (candidates.some(c => c.length >= 3 && qNorm.includes(c))) {
        return item;
      }
    }
    return null;
  }

  function findBestArticle(qNorm, qTokens, articles) {
    const TOPIC_HINTS = {
      'calories-energy-balance': ['energy balance', 'surplus', 'deficit', 'توازن الطاقه', 'فائض', 'عجز السعرات'],
      'bmr-tdee': ['bmr', 'tdee', 'معدل الايض', 'الانفاق اليومي'],
      macronutrients: ['macro', 'protein', 'carb', 'fat', 'ماكروز', 'بروتين', 'كربوهيدرات', 'دهون'],
      'food-labels': ['food label', 'nutrition facts', 'قراءه الملصقات', 'ملصق غذائي'],
      'choose-split': ['choose split', 'اختيار التقسيمه', 'تقسيمه مناسبه'],
      'progressive-overload': ['progressive overload', 'التحميل التدريجي'],
      'recovery-sleep': ['sleep', 'نوم', 'استشفاء'],
      'training-volume': ['volume', 'حجم التدريب', 'فوليوم'],
      'rpe-rir-effort': ['rpe', 'rir', 'الجهد', 'الفشل العضلي'],
      'warmup-mobility': ['warmup', 'warm up', 'mobility', 'احماء', 'مرونه'],
      'deload-fatigue': ['deload', 'fatigue', 'ديلود', 'اجهاد', 'تخفيف الحمل'],
      'hypertrophy-technique': ['hypertrophy', 'technique', 'تضخيم', 'تكنيك', 'بناء العضلات'],
      'gym-equipment-guide': ['gym equipment', 'دليل الاجهزه', 'معدات الجيم'],
      'bad-foods-pitfalls': ['bad food', 'junk', 'اخطاء التغذيه', 'سلوكيات غذائيه'],
      'healthy-eating-blueprint': ['healthy eating', 'نمط غذائي صحي', 'خطة اكل صحية'],
      'cardio-fat-loss-muscle': ['cardio', 'كارديو'],
      'signs-training-right': ['signs training', 'علامات التقدم', 'هل تمرينك فعال']
    };

    let best = null;
    let bestScore = 0;
    for (const a of articles) {
      let score = 0;
      const directFields = [a.title?.[0], a.title?.[1], a.slug?.replaceAll('-', ' ')].map(normalizeText).filter(Boolean);
      for (const f of directFields) {
        if (f.length >= 4 && qNorm.includes(f)) score = Math.max(score, 120 + f.length);
      }
      const hints = (TOPIC_HINTS[a.slug] || []).map(normalizeText);
      for (const h of hints) {
        if (h.length >= 4 && qNorm.includes(h)) score = Math.max(score, 85 + h.length);
      }
      if (!score) {
        const corpus = normalizeText(`${a.title?.join(' ')} ${a.intro?.join(' ')}`);
        let hits = 0;
        for (const tok of qTokens) {
          if (corpus.includes(tok)) hits += 1;
        }
        if (hits >= 2) score = hits * 20;
      }
      if (score > bestScore) {
        best = a;
        bestScore = score;
      }
    }
    return best;
  }

  function findBestFaq(qNorm, qTokens, faqs) {
    let best = null;
    let bestScore = 0;
    for (const item of faqs) {
      const hay = normalizeText(`${item.q?.ar} ${item.q?.en} ${item.a?.ar} ${item.a?.en}`);
      let hits = 0;
      for (const tok of qTokens) {
        if (hay.includes(tok)) hits += 1;
      }
      if (hits > bestScore) {
        best = item;
        bestScore = hits;
      }
    }
    return bestScore >= 2 ? best : null;
  }

  function answerQuestion(question, { lang = 'ar', root = '.' } = {}) {
    const ar = lang === 'ar';
    const qNorm = normalizeText(question);
    const qTokens = tokenize(question);
    const snap = getSnapshot();

    const makeReply = (text, actionSpecs, topic = 'general') => ({
      text,
      topic,
      actions: dedupeActions(actionSpecs, root, lang, 4)
    });

    // 1. Coaching packages & Coach Mohamed Hatem
    if (/coach|كابتن|مدرب|محمد حاتم|باقات|اشتراك|تدريب اونلاين|package|pricing|(?:^|\s)سعر(?:\s|$)|اسعار|تكلفه الباق|واتساب الكابتن/.test(qNorm)) {
      return makeReply(
        ar
          ? 'يقدم الكابتن محمد حاتم 4 باقات تدريب أونلاين في صفحة المدرب: شهر (150 جنيه)، 3 شهور (250 جنيه)، 6 شهور (450 جنيه)، وسنة (800 جنيه — BEST VALUE). تشمل جدول تمرين وتغذية مخصصين، متابعة أسبوعية وتصحيح أداء ومكالمات هاتفية (دون مكالمات فيديو). للتواصل: واتساب 01044967064 أو إنستغرام @_mohameddhatem1.'
          : 'Coach Mohamed Hatem offers 4 online coaching packages on his page: 1 Month (150 EGP), 3 Months (250 EGP), 6 Months (450 EGP), and 1 Year (800 EGP — BEST VALUE). All include custom training & nutrition plans, weekly follow-ups, form review, and phone calls (video calls excluded). Contact him via WhatsApp (01044967064) or Instagram (@_mohameddhatem1).',
        ['coachPackages', 'plans', 'team'],
        'coach'
      );
    }

    // 2. Developer Simo & Team
    if (/simo|سيمو|مطور|برمجه الموقع|من صمم|من انشا|developer|our team|فريق العمل|hypernest|mr ahmed/.test(qNorm)) {
      return makeReply(
        ar
          ? 'طوّر المنصة مهندس الواجهات الأمامية Simo (والمشاريع المميزة لديه تشمل HyperNest وMr.Ahmed)، بالتعاون مع الكابتن محمد حاتم المسؤول عن الهيكلة التدريبية. يمكنك زيارة صفحة المطور للتواصل عبر GitHub أو WhatsApp أو Instagram، أو استعراض صفحة فريق العمل.'
          : 'Front-End Developer Simo engineered the platform (his featured projects include HyperNest and Mr.Ahmed) in collaboration with Coach Mohamed Hatem for training structure. Visit the Developer page for official channels or Team Hub for the full overview.',
        ['developer', 'team', 'coach'],
        'coach'
      );
    }

    // 3. Calorie Equations & Calorie Calculator
    if (/mifflin|harris|benedict|katch|mcardle|معادل|معادلات|نسبه الدهون|body fat|حاسبه السعرات|calorie calculator|احسب سعرات|حساب السعرات|سعرات|\bbmr\b|\btdee\b/.test(qNorm)) {
      const asksEquations = /mifflin|harris|benedict|katch|mcardle|معادل|معادلات|فرق بين|نسبه الدهون|body fat/.test(qNorm);
      if (asksEquations) {
        return makeReply(
          ar
            ? 'تدعم حاسبة الطاقة 3 معادلات موثوقة: 1) Mifflin–St Jeor (الافتراضية والموصى بها لمعظم الأشخاص بدون الحاجة لنسبة الدهون)، 2) Harris–Benedict المُحدّثة (1984) للمقارنة المرجعية، 3) Katch–McArdle وتعتمد على الكتلة الخالية من الدهون (LBM) لذا تطلب إدخال نسبة الدهون % (3–70%) ولا تفترض أي قيمة إذا تُركت فارغة. تبدأ الحاسبة من عمر 14+ مع وضع نمو تثقيفي آمن لعمر 14–17 سنة. الخطوة التالية: قارن المعادلات الثلاث أو جرّبها مباشرة في الحاسبة.'
            : 'The calculator supports 3 verified BMR formulas: (1) Mifflin–St Jeor (recommended default requiring no body-fat %), (2) Revised Harris–Benedict (1984) for classic baseline comparison, and (3) Katch–McArdle using Lean Body Mass (LBM), which requires Body Fat % (3%–70%) and never guesses a blank value. Access begins at age 14+, with a growth-safe no-deficit mode for ages 14–17. Next step: compare all 3 equations or try them live.',
          ['equations', 'nutrition', { relPath: 'pages/article.html?a=bmr-tdee', labelAr: 'مقال BMR و TDEE', labelEn: 'BMR & TDEE Article' }],
          'nutrition'
        );
      }
      return makeReply(
        ar
          ? 'لاستخدام حاسبة السعرات: 1) اختر المعادلة (Mifflin–St Jeor الافتراضية، أو Harris–Benedict المُحدّثة، أو Katch–McArdle إذا كنت تعرف نسبة دهونك)، 2) أدخل العمر (14+) والوزن والطول ومستوى النشاط (1.2–1.9)، 3) راجع تقديري BMR وTDEE. للفئة 14–17 سنة تظهر أرقام مرجعية للنمو فقط دون عجز سعرات.'
          : 'How to use the Calorie Calculator: (1) choose your equation (default Mifflin–St Jeor, Revised Harris–Benedict, or Katch–McArdle with Body Fat %), (2) enter age (14+), weight, height, and activity level (1.2–1.9), (3) review educational BMR & TDEE estimates. Ages 14–17 stay in growth-safe educational mode with no deficit targets.',
        ['nutrition', 'equations', { relPath: 'pages/academy.html?term=BMR#glossary-section', labelAr: 'مصطلح BMR في القاموس', labelEn: 'BMR in Glossary' }],
        'nutrition'
      );
    }

    // 4. Settings, Theme, Accent Colors, Fonts, Language
    if (/setting|اعدادات|ثيم|مظهر|الوان|(?:^|\s)لون(?:\s|$)|accent|dark|light|داكن|فاتح|تغيير الخط|font|تغيير اللغه|language/.test(qNorm)) {
      return makeReply(
        ar
          ? 'من «إعدادات المنصة» يمكنك تبديل اللغة (العربية / الإنجليزية)، المظهر (النظام / الداكن / الفاتح)، اختيار واحد من 6 ألوان أساسية (الأحمر، البنفسجي، الأزرق، الأصفر، الأخضر، الوردي)، نوع الخط المتوافق مع اللغة، وحجم الخط. استعادة الإعدادات الافتراضية لا تحذف خططك أو محفوظاتك أبدًا.'
          : 'In Platform Settings you can switch Language (Arabic / English), Appearance (System / Dark / Light), 6 Accent Colors (Red, Purple, Blue, Yellow, Green, Pink), language-locked Font Families, and Font Scale. Resetting to defaults never deletes your saved workouts or logs.',
        ['ui:settings', 'help'],
        'settings'
      );
    }

    // 5. Saved items & Backups / Dashboard
    if (/saved|bookmark|محفوظ|محفوظات|مفضل|backup|نسخ احتياط|نسخه احتياط|استيراد|تصدير json|تصدير csv|dashboard|لوحه التدريب|تقويم الجلسات|سجل الجلسات/.test(qNorm)) {
      return makeReply(
        ar
          ? 'تُحفظ تمارينك ومقالاتك المحفوظة وخططك وسجل جلساتك محليًا في متصفحك (لا يوجد حساب سحابي). يمكنك عرض المحفوظات من أيقونة الإشارة المرجعية، ومن «لوحة التدريب» تستطيع تسجيل الجلسات ومتابعة التقويم الشهري وتصدير نسخة JSON أو CSV احتياطية واستيرادها بأمان.'
          : 'Your bookmarked exercises/articles, custom workout plans, and session logs are saved locally in browser storage (no cloud account). Open Saved Hub anytime from the header bookmark icon, or head to Training Dashboard to log workouts, track your calendar, and export/import JSON or CSV backups.',
        ['ui:saved', 'backup', 'dashboard', { relPath: 'pages/help.html?faq=faq-backup-import#faq-section', labelAr: 'شرح النسخ الاحتياطي', labelEn: 'Backup FAQ' }],
        'dashboard'
      );
    }

    // 6. Exercise Explorer Tools (Compare, Alternatives, Equipment)
    if (/compare|مقارن|بديل|بدائل|alternative|equipment explorer|مستكشف المعدات|ادوات التمارين/.test(qNorm)) {
      const targetTool = /compare|مقارن/.test(qNorm)
        ? 'exerciseCompare'
        : /alternative|بديل|بدائل/.test(qNorm)
          ? 'exerciseAlternatives'
          : 'equipmentExplorer';
      return makeReply(
        ar
          ? 'توجد أدوات المقارنة والبدائل ومستكشف المعدات داخل صفحة «مكتبة التمارين» في قسم أدوات الاستكشاف: 1) قارن تمرينين جنبًا إلى جنب، 2) اختر أي تمرين لاكتشاف بدائل تتشابه في العضلة أو نمط الحركة، 3) تصفح التمارين حسب المعدة المتاحة في الجيم.'
          : 'Explorer Tools live inside the Exercise Library page: (1) Compare any two exercises side-by-side, (2) Pick an exercise to discover muscle/movement alternatives when a machine is busy, and (3) Filter exercises by specific gym equipment.',
        [targetTool, 'exerciseCompare', 'exerciseAlternatives', 'equipmentExplorer'],
        'exercises'
      );
    }

    // 7. Specific Exercise Match
    let bestEx = null;
    let bestExScore = 0;
    for (const ex of snap.exercises) {
      const s = scoreExercise(qNorm, qTokens, ex);
      if (s > bestExScore) {
        bestEx = ex;
        bestExScore = s;
      }
    }
    if (bestEx) {
      const name = ar ? (bestEx.name?.ar || bestEx.name?.en) : (bestEx.name?.en || bestEx.name?.ar);
      const how = (ar ? bestEx.instructions?.ar : bestEx.instructions?.en) || bestEx.how || '';
      const actions = [
        { relPath: `pages/exercises.html?exercise=${encodeURIComponent(bestEx.id)}`, labelAr: `افتح: ${name}`, labelEn: `Open: ${name}` },
        'exerciseAlternatives',
        'builder'
      ];
      const muscleObj = snap.muscles.find(m => m.id === bestEx.muscleId || m.name?.ar === bestEx.muscle);
      if (muscleObj) {
        actions.splice(1, 0, {
          relPath: `pages/anatomy.html?muscle=${encodeURIComponent(muscleObj.id)}`,
          labelAr: `تشريح: ${muscleObj.name?.ar || muscleObj.id}`,
          labelEn: `Anatomy: ${muscleObj.name?.en || muscleObj.id}`
        });
      }
      return makeReply(
        ar
          ? `في مكتبة التمارين: ${name} (العضلة: ${bestEx.muscle} · المعدة: ${bestEx.equipment}).${how ? ` طريقة الأداء: ${how}` : ''} يمكنك فتح بطاقة التمرين الكاملة أو استكشاف بدائله في المكتبة.`
          : `From the Exercise Library: ${name} (Muscle: ${bestEx.muscle} · Equipment: ${bestEx.equipment}).${how ? ` Execution: ${how}` : ''} Open the full exercise card or view similar alternatives next.`,
        actions,
        'exercises'
      );
    }

    // 8. Glossary Term Lookup
    const bestTerm = findBestGlossaryTerm(qNorm, snap.glossary);
    if (bestTerm && !/خطه|برنامج|جدول|split|plan|سعرات|معادل/.test(qNorm)) {
      return makeReply(
        ar
          ? `مصطلح ${bestTerm.code} (${bestTerm.ar}): ${bestTerm.defAr} يمكنك مراجعة بقية المصطلحات داخل قاموس اللياقة في الأكاديمية.`
          : `${bestTerm.code} (${bestTerm.en}): ${bestTerm.defEn} You can review the full Fitness Glossary inside the Academy page.`,
        [{ relPath: `pages/academy.html?term=${encodeURIComponent(bestTerm.code)}#glossary-section`, labelAr: `${bestTerm.code} في القاموس`, labelEn: `${bestTerm.code} in Glossary` }, 'academy'],
        'academy'
      );
    }

    // 9. Specific Workout Split / Plans & Workout Builder PDF
    if (/builder|منشئ|بناء خط|اصنع جدول|اعمل جدول|تصدير pdf|pdf/.test(qNorm)) {
      return makeReply(
        ar
          ? 'لاستخدام منشئ الخطط خطوة بخطوة: 1) افتح منشئ الخطط أو اختر خطة جاهزة واضغط «أنشئ خطتك من هذه الخطة»، 2) أضف أيام التمرين والراحة، 3) أضف التمارين بالفلاتر واضبط المجموعات والتكرارات وأوقات الراحة، 4) احفظ الخطة أو صدّرها بصيغة PDF.'
          : 'How to use Workout Builder step-by-step: (1) start blank or load any split from Workout Plans via "Create your plan from this one", (2) add training/rest days, (3) pick exercises with muscle filters and configure sets, reps, and rest times, (4) save locally and click Export PDF.',
        ['builder', 'plans', { relPath: 'pages/help.html?faq=faq-builder-pdf#faq-section', labelAr: 'شرح تصدير PDF', labelEn: 'PDF Export Guide' }],
        'builder'
      );
    }

    const matchingPlan = snap.plans.find(p => {
      const tokens = [p.id, p.split, p.name, p.arabicName].map(normalizeText);
      return tokens.some(tok => tok.length >= 4 && qNorm.includes(tok));
    });
    if (matchingPlan || /split|تقسيم|جدول|خطه تدريب|خطط|workout plan|upper lower|ppl|push pull|arnold|full body/.test(qNorm)) {
      if (matchingPlan) {
        const title = ar ? matchingPlan.arabicName : matchingPlan.name;
        const desc = ar ? matchingPlan.desc : (matchingPlan.descEn || matchingPlan.desc);
        return makeReply(
          ar
            ? `${title} (${matchingPlan.days} أيام/أسبوع · مستوى ${matchingPlan.level}): ${desc} يمكنك فتح الجدول الكامل مباشرة أو نقله لمنشئ الخطط لتعديله.`
            : `${title} (${matchingPlan.days} days/week · ${matchingPlan.level}): ${desc} Open its weekly schedule directly or customize it inside Workout Builder.`,
          [{ relPath: `pages/workout-plans.html?plan=${encodeURIComponent(matchingPlan.id)}`, labelAr: `افتح: ${title}`, labelEn: `Open: ${title}` }, 'builder', { relPath: 'pages/article.html?a=choose-split', labelAr: 'دليل اختيار التقسيمة', labelEn: 'How to Choose a Split' }],
          'plans'
        );
      }
      return makeReply(
        ar
          ? `تضم صفحة الخطط ${snap.plans.length || 8} أنظمة تدريبية جاهزة (من 4 إلى 6 أيام: Upper/Lower، PPL، هجين PPL+Upper/Lower، أمامي/خلفي، Arnold، وFull Body). تصفح الجدول الأنسب لأيامك، ثم انقله لمنشئ الخطط أو اطلّع على مقال اختيار التقسيمة.`
          : `The Plans directory includes ${snap.plans.length || 8} structured splits (4–6 days/week: Upper/Lower, PPL, Hybrid PPL+UL, Anterior/Posterior, Arnold, and Full Body). Browse them to inspect weekly volume or read the Academy guide on picking a split.`,
        ['plans', 'builder', { relPath: 'pages/article.html?a=choose-split', labelAr: 'دليل اختيار التقسيمة', labelEn: 'How to Choose a Split' }],
        'plans'
      );
    }

    // 10. Anatomy / Specific Muscle Group
    const matchedMuscle = findBestMuscle(qNorm, snap.muscles);
    if (/anatomy|تشريح/.test(qNorm) || matchedMuscle) {
      if (matchedMuscle) {
        const mName = ar ? matchedMuscle.name.ar : matchedMuscle.name.en;
        const related = snap.exercises.filter(ex =>
          ex.muscleId === matchedMuscle.id ||
          (Array.isArray(ex.secondaryMuscles) && ex.secondaryMuscles.includes(matchedMuscle.id)) ||
          normalizeText(ex.muscle) === normalizeText(matchedMuscle.name.ar)
        ).slice(0, 3);
        const listText = related.map(ex => (ar ? (ex.name?.ar || ex.name?.en) : (ex.name?.en || ex.name?.ar))).join('، ');
        return makeReply(
          ar
            ? `عضلة ${mName}: ${matchedMuscle.description?.ar || ''}${listText ? ` من تمارينها في المكتبة: ${listText}.` : ''} افتح خريطة التشريح لرؤيتها مباشرة أو استكشف تمارينها.`
            : `${mName}: ${matchedMuscle.description?.en || ''}${listText ? ` Library exercises include: ${listText}.` : ''} Open the Anatomy explorer straight on this muscle or browse its drills.`,
          [
            { relPath: `pages/anatomy.html?muscle=${encodeURIComponent(matchedMuscle.id)}`, labelAr: `تشريح: ${mName}`, labelEn: `Anatomy: ${mName}` },
            related[0] ? { relPath: `pages/exercises.html?exercise=${encodeURIComponent(related[0].id)}`, labelAr: ar ? (related[0].name?.ar || related[0].name?.en) : (related[0].name?.en || related[0].name?.ar), labelEn: related[0].name?.en || related[0].name?.ar } : 'exercises'
          ],
          'anatomy'
        );
      }
      return makeReply(
        ar
          ? 'خريطة تشريح العضلات التفاعلية تغطي 21 منطقة عضلية بالعرضين الأمامي والخلفي؛ اضغط على أي عضلة لقراءة دورها والانتقال مباشرة لتمارينها في المكتبة.'
          : 'The interactive Muscle Anatomy map covers 21 regions in front and rear views; tap any muscle to inspect its role and jump directly to matching library exercises.',
        ['anatomy', 'exercises'],
        'anatomy'
      );
    }

    // 11. Article Match
    const matchedArticle = findBestArticle(qNorm, qTokens, snap.articles);
    if (matchedArticle) {
      const aTitle = matchedArticle.title[ar ? 0 : 1];
      const aIntro = matchedArticle.intro[ar ? 0 : 1];
      return makeReply(
        ar
          ? `مقال موصى به في الأكاديمية — «${aTitle}»: ${aIntro}`
          : `Recommended Academy article — "${aTitle}": ${aIntro}`,
        [
          { relPath: `pages/article.html?a=${encodeURIComponent(matchedArticle.slug)}`, labelAr: `اقرأ: ${aTitle}`, labelEn: `Read: ${aTitle}` },
          'academy',
          'glossary'
        ],
        'academy'
      );
    }

    // 12. Site Updates / Changelog
    if (/update|changelog|whats new|تحديث|تحديثات|ما الجديد|اخر التحديث/.test(qNorm)) {
      const latest = snap.updates[0];
      const latestNote = latest ? ` (${ar ? latest.title.ar : latest.title.en} — ${latest.date})` : '';
      return makeReply(
        ar
          ? `تتابع صفحة سجل التحديثات مسار تطوير المنصة بالترتيب الزمني${latestNote}، مع فلاتر للتصنيف وملخص أحدث 6 بطاقات في الصفحة الرئيسية.`
          : `The Site Updates page documents the chronological platform changelog${latestNote}, complete with category filters and a 6-card preview on Home.`,
        ['updates', 'home'],
        'help'
      );
    }

    // 13. Help Center / FAQ Match or Navigation Overview
    const bestFaq = findBestFaq(qNorm, qTokens, snap.faqs);
    if (bestFaq) {
      return makeReply(
        `${ar ? bestFaq.q.ar : bestFaq.q.en}\n${ar ? bestFaq.a.ar : bestFaq.a.en}`,
        [{ relPath: `pages/help.html?faq=${encodeURIComponent(bestFaq.id)}#faq-section`, labelAr: 'عرض في مركز المساعدة', labelEn: 'View in Help Center' }, 'help'],
        'help'
      );
    }

    if (/help|faq|tutorial|how to use|كيف استخدم|شرح الموقع|مساعده|اسئله شائعه|فيديو/.test(qNorm)) {
      return makeReply(
        ar
          ? 'ابدأ بهذه الخطوات لاستخدام VALHAN MUSCLES بكفاءة: 1) اختر خطة جاهزة أو اصنع خطتك في منشئ الخطط، 2) استكشف التمارين وخريطة التشريح والأكاديمية، 3) قدّر طاقتك عبر حاسبة السعرات (14+)، 4) تابع جلساتك واحفظ نسخة احتياطية JSON من لوحة التدريب. ولأي شروحات تفصيلية افتح مركز المساعدة.'
          : 'Quick start guide for VALHAN MUSCLES: (1) pick a split or build one in Workout Builder, (2) learn movement technique via Exercises & Anatomy, (3) explore energy balance in the Calorie Calculator (14+), and (4) log sessions & download JSON backups in Dashboard. Visit the Help Center for tutorials & searchable FAQs.',
        ['help', 'plans', 'builder', 'nutrition'],
        'help'
      );
    }

    // 14. General Exercises / Equipment Fallback
    const equipmentMatch = snap.equipment.find(eq =>
      [eq.id, eq.name?.ar, eq.name?.en].map(normalizeText).some(k => k.length >= 3 && qNorm.includes(k))
    );
    if (equipmentMatch) {
      const eqName = ar ? equipmentMatch.name?.ar : equipmentMatch.name?.en;
      return makeReply(
        ar
          ? `تضم المنصة «مستكشف المعدات» لعرض جميع التمارين المتوافقة مع ${eqName} وإيجاد بدائل مناسبة عندما تكون المعدة مشغولة.`
          : `Use the Equipment Explorer inside Exercises to filter movements compatible with ${eqName} and browse ready alternatives.`,
        ['equipmentExplorer', 'exerciseAlternatives', 'exercises'],
        'exercises'
      );
    }

    if (/exercise|تمرين|تمارين|عضل|muscle|equipment|معد|مبتد|begin|ابد[اأ]/.test(qNorm)) {
      return makeReply(
        ar
          ? 'تصفح مكتبة التمارين للفلترة حسب العضلة والمعدة، وجرّب أدوات المقارنة والبدائل، أو افتح خريطة التشريح التفاعلية لاختيار العضلة التي تريد استهدافها.'
          : 'Browse the Exercise Library to filter by target muscle and gear, use Compare & Alternatives tools, or tap muscles directly inside the Anatomy Explorer.',
        ['exercises', 'anatomy', 'exerciseCompare', 'plans'],
        'exercises'
      );
    }

    if (/academy|اكاديمي|مقال|مقالات|قاموس|glossary|مصطلح/.test(qNorm)) {
      return makeReply(
        ar
          ? `تضم أكاديمية VALHAN MUSCLES أدلة التدريب الـ5، و${snap.articles.length || 17} مقالًا علميًا مع شريط تقدم قراءة وإشارات مرجعية، إضافة إلى قاموس اللياقة البدنية وصفحة فهم معادلات السعرات.`
          : `The Fitness Academy includes 5 core training guides, ${snap.articles.length || 17} science-grounded articles with reading progress & bookmarks, the Fitness Glossary, and the Calorie Equations guide.`,
        ['academy', 'glossary', 'equations'],
        'academy'
      );
    }

    if (/where|اين|صفح|navigate|اذهب|الصفحات|اقسام|ادوات/.test(qNorm)) {
      return makeReply(
        ar
          ? 'أقسام VALHAN MUSCLES الرئيسية: خطط التدريب، منشئ الخطط، مكتبة التمارين وأدواتها، تشريح العضلات، الأكاديمية والقاموس، حاسبة السعرات والمعادلات، لوحة التدريب، سجل التحديثات، مركز المساعدة، وفريق العمل وباقات المدرب.'
          : 'Main sections of VALHAN MUSCLES: Workout Plans, Workout Builder, Exercise Library & Explorer Tools, Muscle Anatomy, Academy & Glossary, Calorie Calculator & Equations, Training Dashboard, Site Updates, Help Center, and Team/Coaching pages.',
        ['plans', 'exercises', 'nutrition', 'help'],
        'general'
      );
    }

    return makeReply(
      ar
        ? 'يمكنني مساعدتك في العثور على أي تمرين، خطة تدريب، مقال، مصطلح في القاموس، شرح معادلات السعرات الثلاث، أو نقلك لأداة المقارنة والإعدادات ومركز المساعدة. اختر أحد الروابط التالية أو جرّب الأسئلة المقترحة بالأسفل.'
        : 'I can guide you to any exercise, training split, Academy article, glossary term, calorie equation explanation, Exercise Tools, Settings, or Help FAQ. Use these quick destinations or try one of the suggested questions below.',
      ['exercises', 'plans', 'nutrition', 'help'],
      'general'
    );
  }

  function getSuggestions({ lang = 'ar', page = 'home', topic = '' } = {}) {
    const ar = lang === 'ar';
    const BY_TOPIC = {
      nutrition: ar
        ? ['ما الفرق بين معادلات السعرات الثلاث؟', 'متى أختار معادلة Katch–McArdle؟', 'كيف أستخدم حاسبة السعرات؟', 'ما وضع عمر 14–17 سنة في الحاسبة؟']
        : ['How do the 3 calorie equations differ?', 'When should I use Katch–McArdle?', 'How do I use the calorie calculator?', 'How does age 14–17 mode work?'],
      exercises: ar
        ? ['أين أداة مقارنة التمارين والبدائل؟', 'أريد تمارين للصدر أو الظهر', 'افتح خريطة تشريح العضلات', 'كيف أستخدم مستكشف المعدات؟']
        : ['Where are Compare & Alternatives tools?', 'Show me chest or back exercises', 'Open muscle anatomy explorer', 'How does Equipment Explorer work?'],
      anatomy: ar
        ? ['ما التمارين المناسبة للكتف الجانبي؟', 'أين أدوات مقارنة التمارين؟', 'كيف أبني خطة تدريب متوازنة؟', 'اشرح مصطلح Range of Motion']
        : ['Which exercises target side delts?', 'Where is the exercise comparison tool?', 'How do I build a balanced split?', 'Explain Progressive Overload'],
      plans: ar
        ? ['ما الفرق بين Upper/Lower و PPL؟', 'كيف أعدّل خطة جاهزة وأصدّرها PDF؟', 'كيف أشترك مع الكابتن محمد حاتم؟', 'اقرأ مقال اختيار التقسيمة']
        : ['Upper/Lower vs PPL split?', 'How do I customize a plan & export PDF?', 'How do Coach packages work?', 'How do I choose a workout split?'],
      builder: ar
        ? ['كيف أصدّر جدولي بصيغة PDF؟', 'كيف أحفظ نسخة احتياطية JSON؟', 'أين أجد بدائل التمارين؟', 'تصفح الجداول الـ 8 الجاهزة']
        : ['How do I export my plan to PDF?', 'How do I back up data as JSON?', 'Where can I find exercise alternatives?', 'Browse ready-made splits'],
      dashboard: ar
        ? ['كيف أنزّل نسخة احتياطية JSON/CSV؟', 'أين أجد عناصري المحفوظة؟', 'كيف أحسب سعراتي BMR وTDEE؟', 'هل مسح الإعدادات يحذف تماريني؟']
        : ['How do I export a JSON or CSV backup?', 'Where are my saved items?', 'Calculate my BMR & TDEE', 'Does resetting settings delete workouts?'],
      academy: ar
        ? ['ما الفرق بين معادلات السعرات الثلاث؟', 'اشرح لي RPE و RIR', 'كيف أنظم الاستشفاء والنوم؟', 'جرّب حاسبة السعرات (14+)']
        : ['Compare the 3 calorie equations', 'Explain RPE and progressive overload', 'How do recovery and sleep work?', 'Try the Calorie Calculator (14+)'],
      coach: ar
        ? ['ما أسعار باقات التدريب أونلاين؟', 'من هو مطور الموقع Simo؟', 'تصفح الخطط المجانية بالموقع', 'افتح مركز المساعدة والأسئلة']
        : ['What are the online coaching packages?', 'Who built VALHAN MUSCLES?', 'Browse free workout plans', 'Open Help Center & FAQs'],
      settings: ar
        ? ['هل استعادة الإعدادات تحذف خططي؟', 'أين أجد عناصري المحفوظة؟', 'كيف أغيّر اللون الأساسي والمظهر؟', 'كيف أعمل نسخة احتياطية لبياناتي؟']
        : ['Will resetting settings delete plans?', 'Where is Saved Hub?', 'How do I change theme & accent color?', 'How do I back up my data?'],
      help: ar
        ? ['ما الفرق بين الوضع المحلي و AI MODE؟', 'كيف أستخدم منشئ الخطط و PDF؟', 'ما الفرق بين معادلات السعرات؟', 'ما باقات التدريب أونلاين المتاحة؟']
        : ['Local mode vs AI MODE?', 'How to build a workout & export PDF?', 'How do the 3 calorie equations differ?', 'What coaching packages exist?']
    };

    const PAGE_DEFAULT_TOPIC = {
      nutrition: 'nutrition',
      'calorie-equations': 'nutrition',
      exercises: 'exercises',
      anatomy: 'anatomy',
      plans: 'plans',
      builder: 'builder',
      dashboard: 'dashboard',
      academy: 'academy',
      article: 'academy',
      coach: 'coach',
      developer: 'coach',
      team: 'coach',
      help: 'help',
      updates: 'help'
    };

    const chosenTopic = topic && BY_TOPIC[topic] ? topic : (PAGE_DEFAULT_TOPIC[page] || '');
    if (chosenTopic && BY_TOPIC[chosenTopic]) {
      return BY_TOPIC[chosenTopic];
    }

    return ar
      ? ['كيف أختار تقسيمة تدريب؟', 'ما الفرق بين معادلات السعرات الثلاث؟', 'أين أدوات مقارنة التمارين والتشريح؟', 'ما باقات التدريب أونلاين مع المدرب؟']
      : ['How do I choose a workout split?', 'Compare the 3 calorie equations', 'Where are Exercise Tools & Anatomy?', 'What coaching packages are available?'];
  }

  function buildAiContext({ lang = 'ar', page = 'home', root = '.', question = '' } = {}) {
    const snap = getSnapshot();
    const qNorm = normalizeText(question);
    const qTokens = tokenize(question);

    const scoredExercises = [...snap.exercises]
      .map(ex => ({ ex, score: scoreExercise(qNorm, qTokens, ex) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 50)
      .map(({ ex }) => `${ex.id}|${ex.name?.en || ''}|${ex.name?.ar || ''}|${ex.muscle}|${ex.equipment}|${ex.instructions?.en || ex.how || ''}`)
      .join('\n')
      .slice(0, 3550);

    const articlesSummary = snap.articles
      .slice(0, 18)
      .map(a => `${a.slug}|${a.title?.[1] || ''}|${a.title?.[0] || ''}|${a.intro?.[1] || ''}`)
      .join('\n')
      .slice(0, 2950);

    const platformFacts = [
      'Equations: Mifflin-St Jeor (default recommended), Revised Harris-Benedict (1984), Katch-McArdle (requires Body Fat % 3-70%, LBM). Age 14+ required; 14-17 growth-safe educational mode only.',
      `Plans (${snap.plans.length || 8}): ${(snap.plans || []).map(p => `${p.id}:${p.name}`).join(', ')}.`,
      `Glossary: ${snap.glossary.map(g => `${g.code}(${g.en})`).join(', ')}.`,
      `Coach Mohamed Hatem: WhatsApp ${VERIFIED_TEAM.coach.whatsapp}, IG ${VERIFIED_TEAM.coach.instagram}; Packages: 1M 150 EGP, 3M 250 EGP, 6M 450 EGP, 1Y 800 EGP (phone calls included, video calls excluded). Developer: Simo (HyperNest, Mr.Ahmed).`,
      'Settings: AR/EN, System/Dark/Light, 6 accents, language-locked fonts; resets never delete saved items/logs. Local browser storage + JSON/CSV backup in Dashboard.'
    ].join(' ');

    const rawPageText = typeof document !== 'undefined'
      ? (document.querySelector('main')?.innerText || document.title || '').replace(/\s+/g, ' ')
      : '';
    const text = `${platformFacts}\nPage excerpt: ${rawPageText}`.slice(0, 1980);

    const routesSummary = Object.entries({
      home: 'index.html',
      plans: 'pages/workout-plans.html',
      builder: 'pages/workout-builder.html',
      exercises: 'pages/exercises.html',
      anatomy: 'pages/anatomy.html',
      academy: 'pages/academy.html',
      nutrition: 'pages/nutrition.html',
      equations: 'pages/calorie-equations.html',
      dashboard: 'pages/dashboard.html',
      updates: 'pages/updates.html',
      help: 'pages/help.html',
      team: 'pages/our-team.html',
      coach: 'pages/coach.html',
      developer: 'pages/developer.html'
    }).map(([k, v]) => `${k}:/${v}`).join('\n').slice(0, 680);

    const pageTitle = typeof document !== 'undefined' ? document.title : '';
    return {
      page: `${page} ${pageTitle}`.slice(0, 140),
      language: lang,
      text,
      exercises: scoredExercises,
      articles: articlesSummary,
      pages: routesSummary
    };
  }

  function resolveLinksForAi({ question = '', serverActions = [], lang = 'ar', root = '.' } = {}) {
    const localGuess = answerQuestion(question, { lang, root });
    const merged = [
      ...((Array.isArray(serverActions) ? serverActions : []).filter(a => typeof a === 'string' && Object.hasOwn(VERIFIED_PAGES, a))),
      ...localGuess.actions
    ];
    return {
      actions: dedupeActions(merged, root, lang, 4),
      topic: localGuess.topic
    };
  }

  const api = {
    VERIFIED_PAGES,
    VERIFIED_TEAM,
    ALLOWED_RELATIVE_BASES,
    ensureDatasetsLoaded,
    normalizeText,
    validateAction,
    dedupeActions,
    getSnapshot,
    answerQuestion,
    getSuggestions,
    buildAiContext,
    resolveLinksForAi
  };

  globalThis.ValhanAssistantModules = globalThis.ValhanAssistantModules || {};
  globalThis.ValhanAssistantModules.knowledge = api;
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
})();
