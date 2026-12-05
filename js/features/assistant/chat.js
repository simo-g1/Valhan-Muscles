/* VALHAN AI — Redesigned Chat Interface (Preserving Gemini & Worker Integration) */
(() => {
  'use strict';

  function createChat({ rootEl, getRoot, getLang, isReducedMotion, characterModule, onOpenChange, onMoodChange, onTriggerActivity }) {
    const ROOT = getRoot();
    const API_URL = window.VALHAN_ASSISTANT_API || `${ROOT}/api/assistant`;
    const HEALTH_URL = window.VALHAN_ASSISTANT_HEALTH || (window.VALHAN_ASSISTANT_API
      ? window.VALHAN_ASSISTANT_API.replace(/\/api\/assistant\/?$/, '/api/assistant/health')
      : `${ROOT}/api/assistant/health`);
    const STORE_KEY = 'valhan-ai-v3-session';
    const PREF_KEY = 'valhan-ai-v3-preferences';

    const NAV = Object.freeze({
      home: `${ROOT}/index.html`,
      plans: `${ROOT}/pages/workout-plans.html`,
      builder: `${ROOT}/pages/workout-builder.html`,
      exercises: `${ROOT}/pages/exercises.html`,
      anatomy: `${ROOT}/pages/anatomy.html`,
      academy: `${ROOT}/pages/academy.html`,
      nutrition: `${ROOT}/pages/nutrition.html`,
      dashboard: `${ROOT}/pages/dashboard.html`,
      updates: `${ROOT}/pages/updates.html`,
      help: `${ROOT}/pages/help.html`
    });

    const UI_LIMITS = Object.freeze({
      bodyBytes: 15_000,
      questionChars: 1000,
      historyItems: 6,
      historyChars: 1500,
      contextBytes: 9000
    });

    const COPY = {
      ar: {
        title: 'VALHAN AI',
        close: 'إغلاق المساعد',
        subtitle: 'مدربك ورفيقك التفاعلي',
        hello: 'أهلًا! أنا فالـهان، روبوتك الرياضي الذكي. تقدر تحرّكني في الموقع أو تسألني عن التمارين والخطط.',
        placeholder: 'اسأل عن تمرين، تقسيمة، أو أداة بالموقع…',
        send: 'إرسال',
        mode: 'النمط',
        friendly: 'ودود',
        coach: 'مدرب',
        guide: 'دليل',
        mock: 'الوضع المحلي',
        online: 'AI MODE',
        unavailable: 'غير متصل',
        backendHint: 'التبديل بين AI MODE والوضع المحلي',
        clear: 'مسح',
        clearLabel: 'مسح المحادثة',
        cleared: 'تم مسح المحادثة.',
        thinking: 'أفكر…',
        fallback: 'تعذر الاتصال بالخدمة؛ أجيبك من المحتوى المحلي المتاح.',
        fail: 'لم أتمكن من الاتصال الآن. يمكنك متابعة تصفح محتوى الموقع أو المحاولة لاحقًا.',
        suggest: 'أسئلة مقترحة',
        suggested: ['كيف أختار تقسيمة تدريب؟', 'أين أجد مكتبة التمارين؟', 'كيف أستخدم الموقع؟'],
        greeting: 'أهلًا بك! مستعد نتمرّن بذكاء؟',
        modeCoach: 'إرشادات تدريبية تعليمية؛ أوقف أي حركة تسبب ألمًا حادًا واستشر مختصًا عند الحاجة.',
        modeGuide: 'أستطيع إرشادك إلى صفحات وأدوات الموقع الموجودة.',
        modeFriendly: 'اسألني عن VALHAN MUSCLES أو استكشف أدوات التدريب.',
        noKnowledge: 'لا أجد تفاصيل موثوقة عن ذلك في المحتوى المتاح حاليًا. جرّب مكتبة التمارين أو مركز المساعدة.',
        local: 'إجابة محلية',
        feedback: 'قيّم الإجابة',
        good: 'مفيدة',
        bad: 'غير مفيدة',
        safety: 'محتوى تعليمي، وليس تشخيصًا طبيًا. لا تشارك بيانات حساسة.',
        actWalk: 'تجول',
        actFly: 'طيران',
        actPlay: 'لعب',
        actTrain: 'تمرين',
        actRest: 'راحة',
        actWake: 'إيقاظ',
        errors: {
          429: 'وصلنا حد الطلبات مؤقتًا. انتظر قليلًا ثم حاول مجددًا.',
          401: 'خدمة AI غير مهيأة على الخادم حاليًا. الوضع المحلي ما زال متاحًا.',
          403: 'الخدمة غير مصرّح بها حاليًا. استخدم الوضع المحلي أو تواصل مع إدارة الموقع.',
          5: 'خدمة الذكاء الاصطناعي غير متاحة مؤقتًا.'
        },
        links: {
          home: 'الرئيسية', exercises: 'مكتبة التمارين', plans: 'خطط التدريب', builder: 'منشئ الخطط',
          academy: 'الأكاديمية', anatomy: 'تشريح العضلات', nutrition: 'التغذية', dashboard: 'لوحة التدريب',
          updates: 'سجل التحديثات', help: 'مركز المساعدة'
        }
      },
      en: {
        title: 'VALHAN AI',
        close: 'Close assistant',
        subtitle: 'Your living training companion',
        hello: "Hi! I'm Valhan, your fitness robot companion. Drag me around or ask about workouts, anatomy, and tools.",
        placeholder: 'Ask about exercises, splits, or site tools…',
        send: 'Send',
        mode: 'Mode',
        friendly: 'Friendly',
        coach: 'Coach',
        guide: 'Guide',
        mock: 'Local mode',
        online: 'AI MODE',
        unavailable: 'Offline',
        backendHint: 'Switch between AI MODE and local mode',
        clear: 'Clear',
        clearLabel: 'Clear conversation',
        cleared: 'Conversation cleared.',
        thinking: 'Thinking…',
        fallback: 'AI is unavailable; answering from locally available content.',
        fail: "I couldn't connect just now. Explore the website content or try again later.",
        suggest: 'Try asking',
        suggested: ['How do I choose a workout split?', 'Where is the exercise library?', 'How do I use the site?'],
        greeting: 'Welcome! Ready to train with purpose?',
        modeCoach: 'Educational training guidance; stop any movement causing sharp pain and consult a qualified professional when needed.',
        modeGuide: 'I can guide you to existing website pages and tools.',
        modeFriendly: 'Ask about VALHAN MUSCLES or explore the training tools.',
        noKnowledge: "I can't find reliable details about that in the available content yet. Try the exercise library or Help Center.",
        local: 'Local answer',
        feedback: 'Rate this answer',
        good: 'Helpful',
        bad: 'Not helpful',
        safety: 'Educational only, not medical advice. Do not share sensitive information.',
        actWalk: 'Roam',
        actFly: 'Fly',
        actPlay: 'Play',
        actTrain: 'Train',
        actRest: 'Rest',
        actWake: 'Wake',
        errors: {
          429: 'The request limit was reached. Wait a moment and try again.',
          401: 'AI service is not configured on the server yet. Local mode is still available.',
          403: 'The service is not authorized. Use local mode or contact the site owner.',
          5: 'The AI service is temporarily unavailable.'
        },
        links: {
          home: 'Home', exercises: 'Exercise library', plans: 'Workout plans', builder: 'Plan builder',
          academy: 'Academy', anatomy: 'Muscle anatomy', nutrition: 'Nutrition', dashboard: 'Dashboard',
          updates: 'Site Updates', help: 'Help Center'
        }
      }
    };

    const copy = () => COPY[getLang()] || COPY.en;
    const t = key => copy()[key] ?? COPY.en[key] ?? key;
    const makeMessageId = () => (typeof crypto?.randomUUID === 'function'
      ? crypto.randomUUID()
      : `va-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
    const safeAction = key => (Object.hasOwn(NAV, key) ? key : null);
    const byteLength = value => new TextEncoder().encode(value).length;
    const normalizeText = value => String(value || '')
      .toLocaleLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/\s+/g, ' ')
      .trim();

    let prefs = { mode: 'friendly', mock: true };
    let hasSavedMockPref = false;
    try {
      const loaded = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
      if (loaded && typeof loaded === 'object') {
        if (typeof loaded.mock === 'boolean') hasSavedMockPref = true;
        prefs = { ...prefs, ...loaded };
      }
    } catch {}
    prefs.mode = ['friendly', 'coach', 'guide'].includes(prefs.mode) ? prefs.mode : 'friendly';
    prefs.mock = prefs.mock !== false;

    let history = [];
    let isSending = false;
    let serviceAvailable = false;
    let restoreFocus = null;
    try {
      const loaded = JSON.parse(sessionStorage.getItem(STORE_KEY) || '[]');
      if (Array.isArray(loaded)) {
        history = loaded
          .filter(m => m && ['user', 'assistant'].includes(m.role) && typeof m.text === 'string')
          .slice(-12)
          .map(m => ({ ...m, id: typeof m.id === 'string' && m.id ? m.id : makeMessageId() }));
      }
    } catch {}

    const panel = document.createElement('section');
    panel.className = 'va-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'false');
    panel.setAttribute('aria-labelledby', 'va-title');
    panel.hidden = true;
    panel.innerHTML = `
      <header class="va-header">
        <div class="va-avatar" aria-hidden="true"></div>
        <div class="va-heading">
          <div class="va-title-row">
            <h2 id="va-title" class="va-title">VALHAN AI</h2>
            <span class="va-live-dot" aria-hidden="true"></span>
          </div>
          <small class="va-subtitle"></small>
        </div>
        <div class="va-header-actions">
          <button class="va-backend" type="button"></button>
          <button class="va-clear" type="button"></button>
          <button class="va-close" type="button">×</button>
        </div>
      </header>

      <div class="va-toolbar">
        <div class="va-mode-pills" role="group" aria-label="Mode">
          <button type="button" class="va-mode-pill" data-mode="friendly"></button>
          <button type="button" class="va-mode-pill" data-mode="coach"></button>
          <button type="button" class="va-mode-pill" data-mode="guide"></button>
        </div>
        <div class="va-companion-bar" aria-label="Robot actions">
          <button type="button" class="va-comp-btn" data-comp-act="roam" title="Roam"></button>
          <button type="button" class="va-comp-btn" data-comp-act="flying" title="Fly"></button>
          <button type="button" class="va-comp-btn" data-comp-act="playing" title="Play"></button>
          <button type="button" class="va-comp-btn" data-comp-act="training" title="Train"></button>
          <button type="button" class="va-comp-btn" data-comp-act="resting" title="Rest"></button>
        </div>
      </div>

      <div class="va-state" aria-live="polite"></div>
      <div class="va-chat" role="log" aria-live="polite" aria-relevant="additions text"></div>
      <div class="va-quick"></div>
      <form class="va-form">
        <label class="va-sr" for="va-input"></label>
        <textarea id="va-input" rows="1" maxlength="1000" required></textarea>
        <button type="submit" class="va-send-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        </button>
      </form>
      <p class="va-disclaimer"></p>
    `;
    rootEl.append(panel);

    const headerAvatar = characterModule.createCharacter({ compact: true });
    panel.querySelector('.va-avatar').append(headerAvatar.el);

    const subtitleEl = panel.querySelector('.va-subtitle');
    const backendBtn = panel.querySelector('.va-backend');
    const clearBtn = panel.querySelector('.va-clear');
    const closeBtn = panel.querySelector('.va-close');
    const modePills = panel.querySelectorAll('.va-mode-pill');
    const modeGroup = panel.querySelector('.va-mode-pills');
    const stateEl = panel.querySelector('.va-state');
    const chatEl = panel.querySelector('.va-chat');
    const quickEl = panel.querySelector('.va-quick');
    const formEl = panel.querySelector('.va-form');
    const inputEl = panel.querySelector('#va-input');
    const sendBtn = panel.querySelector('.va-send-btn');
    const disclaimerEl = panel.querySelector('.va-disclaimer');

    const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch {} };
    const saveHistory = () => { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(history.slice(-12))); } catch {} };

    const getSessionId = () => {
      try {
        let id = sessionStorage.getItem('valhan-ai-session-id');
        if (!id) {
          id = crypto.randomUUID();
          sessionStorage.setItem('valhan-ai-session-id', id);
        }
        return id;
      } catch {
        return 'ephemeral';
      }
    };

    const setMood = mood => {
      headerAvatar.setMood(mood);
      onMoodChange?.(mood);
    };

    const syncBackend = () => {
      const label = t(serviceAvailable ? (prefs.mock ? 'mock' : 'online') : 'unavailable');
      backendBtn.textContent = label;
      backendBtn.disabled = !serviceAvailable || isSending;
      backendBtn.setAttribute('aria-pressed', String(serviceAvailable && !prefs.mock));
      backendBtn.title = `${label} — ${t('backendHint')}`;
      backendBtn.setAttribute('aria-label', backendBtn.title);
      rootEl.dataset.mock = String(prefs.mock);
      rootEl.dataset.service = serviceAvailable ? 'ready' : 'local';
    };

    let currentActivityState = 'idle';
    let currentMoodState = 'Idle';

    const syncCompanionButtons = () => {
      const c = copy();
      const resting = currentActivityState === 'resting' || currentMoodState === 'Resting';
      const compLabels = {
        roam: ['↔', c.actWalk],
        flying: ['🚀', c.actFly],
        playing: ['⚽', c.actPlay],
        training: ['🏋', c.actTrain],
        resting: [resting ? '☀' : '☾', resting ? c.actWake : c.actRest]
      };
      panel.querySelectorAll('[data-comp-act]').forEach(btn => {
        const act = btn.dataset.compAct;
        const pair = compLabels[act];
        const isActive = act === 'resting' ? resting : currentActivityState === act;
        if (pair) {
          btn.textContent = `${pair[0]} ${pair[1]}`;
          btn.title = pair[1];
          btn.setAttribute('aria-label', pair[1]);
        }
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    };

    const syncModePills = () => {
      modePills.forEach(btn => {
        const active = btn.dataset.mode === prefs.mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    };

    const modeDescription = () => t(`mode${prefs.mode[0].toUpperCase()}${prefs.mode.slice(1)}`);

    const status = (msg, custom = true) => {
      stateEl.textContent = msg;
      stateEl.dataset.custom = custom ? 'true' : '';
      if (!custom) delete stateEl.dataset.mode;
    };

    const renderQuick = () => {
      quickEl.replaceChildren();
      quickEl.setAttribute('aria-label', t('suggest'));
      copy().suggested.forEach(question => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = question;
        btn.addEventListener('click', () => {
          inputEl.value = question;
          formEl.requestSubmit();
        });
        quickEl.append(btn);
      });
    };

    const appendMessage = (role, text, { id = null, local = false, actions = [], welcome = false, feedback = null } = {}) => {
      const item = document.createElement('article');
      item.className = `va-message va-${role}`;
      if (id) item.dataset.messageId = id;

      const body = document.createElement('p');
      body.textContent = text;
      item.append(body);

      if (local) {
        const badge = document.createElement('small');
        badge.className = 'va-local-badge';
        badge.textContent = t('local');
        item.append(badge);
      }

      const validActions = (Array.isArray(actions) ? actions : []).map(safeAction).filter(Boolean).slice(0, 3);
      if (validActions.length) {
        const actionRow = document.createElement('div');
        actionRow.className = 'va-actions-row';
        validActions.forEach(key => {
          const link = document.createElement('a');
          link.href = NAV[key];
          link.className = 'va-action';
          link.textContent = `${copy().links[key]} ↗`;
          actionRow.append(link);
        });
        item.append(actionRow);
      }

      if (role === 'assistant' && !welcome) {
        const controls = document.createElement('div');
        controls.className = 'va-feedback';
        controls.setAttribute('aria-label', t('feedback'));
        [['up', '👍', t('good')], ['down', '👎', t('bad')]].forEach(([value, icon, label]) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.textContent = icon;
          btn.setAttribute('aria-label', label);
          btn.title = label;
          if (feedback) {
            btn.disabled = true;
            if (feedback === value) btn.classList.add('selected');
          }
          btn.addEventListener('click', () => {
            const entry = id
              ? history.find(m => m.id === id && m.role === 'assistant' && !m.feedback)
              : history.find(m => m.role === 'assistant' && m.text === text && !m.feedback);
            if (entry) {
              entry.feedback = value;
              saveHistory();
              renderMessages();
            }
            if (value === 'up') setMood('Excited');
            try {
              const ratings = JSON.parse(localStorage.getItem('valhan-ai-feedback') || '[]');
              ratings.push({ id: id || null, value, at: Date.now() });
              localStorage.setItem('valhan-ai-feedback', JSON.stringify(ratings.slice(-30)));
            } catch {}
          });
          controls.append(btn);
        });
        item.append(controls);
      }

      chatEl.append(item);
      return item;
    };

    const renderMessages = () => {
      const atBottom = chatEl.scrollHeight - chatEl.scrollTop - chatEl.clientHeight < 70;
      chatEl.replaceChildren();
      if (!history.length) {
        appendMessage('assistant', t('hello'), { welcome: true });
      } else {
        history.forEach(message => appendMessage(message.role, message.text, {
          id: message.id,
          local: message.local,
          actions: message.actions,
          feedback: message.feedback
        }));
      }
      clearBtn.disabled = history.length === 0;
      if (atBottom) chatEl.scrollTop = chatEl.scrollHeight;
    };

    const addHistory = (role, text, extra = {}) => {
      const entry = { id: extra.id || makeMessageId(), role, text: String(text).slice(0, 3000), ...extra };
      history.push(entry);
      history = history.slice(-12);
      saveHistory();
      return entry;
    };

    const contextFor = () => {
      const pageText = (document.querySelector('main')?.innerText || document.title).replace(/\s+/g, ' ').slice(0, 2000);
      const exercises = (window.ValhanExercises || []).slice(0, 55).map(ex => `${ex.name?.en || ex.legacyName}|${ex.name?.ar || ''}|${ex.muscle}|${ex.equipment}|${ex.instructions?.en || ex.how || ''}`).join('\n').slice(0, 3600);
      const articles = (window.ValhanArticles?.list || []).slice(0, 18).map(a => `${a.title?.[1] || ''}|${a.title?.[0] || ''}|${a.intro?.[1] || ''}|${a.intro?.[0] || ''}`).join('\n').slice(0, 3000);
      const pages = Object.entries(NAV).map(([key, href]) => `${key}:${new URL(href, location.href).pathname}`).join('\n').slice(0, 700);
      return { page: `${document.body.dataset.page || 'unknown'} ${document.title}`.slice(0, 140), language: getLang(), text: pageText, exercises, articles, pages };
    };

    const makeRequestBody = question => {
      const context = contextFor();
      const completeGeminiTurns = [];
      for (let index = 0; index < history.length - 1; index += 1) {
        const userMessage = history[index];
        const assistantMessage = history[index + 1];
        if (userMessage.role !== 'user' || userMessage.local || assistantMessage.role !== 'assistant' || assistantMessage.local) continue;
        completeGeminiTurns.push(
          { role: 'user', text: userMessage.text.slice(0, UI_LIMITS.historyChars) },
          { role: 'assistant', text: assistantMessage.text.slice(0, UI_LIMITS.historyChars) }
        );
        index += 1;
      }
      const historySlice = completeGeminiTurns.slice(-UI_LIMITS.historyItems);
      const body = {
        message: question.slice(0, UI_LIMITS.questionChars),
        mode: prefs.mode,
        language: getLang(),
        sessionId: getSessionId(),
        history: historySlice,
        context
      };
      const fit = () => byteLength(JSON.stringify(body)) <= UI_LIMITS.bodyBytes;
      for (const field of ['articles', 'exercises', 'text', 'pages']) {
        while (!fit() && body.context[field].length) {
          body.context[field] = body.context[field].slice(0, Math.max(0, body.context[field].length - 256));
        }
      }
      while (!fit() && body.history.length) body.history.shift();
      if (!fit()) throw new Error(t('fail'));
      return body;
    };

    const localAnswer = question => {
      const qNorm = normalizeText(question);
      const ar = getLang() === 'ar';
      const exercises = window.ValhanExercises || [];
      const articles = window.ValhanArticles?.list || [];

      let bestExercise = null;
      let bestScore = 0;
      for (const ex of exercises) {
        for (const candidate of [ex.name?.en, ex.name?.ar, ex.legacyName]) {
          const norm = normalizeText(candidate);
          if (norm && norm.length >= 3 && qNorm.includes(norm) && norm.length > bestScore) {
            bestExercise = ex;
            bestScore = norm.length;
          }
        }
      }
      if (bestExercise) {
        const how = (ar ? bestExercise.instructions?.ar : bestExercise.instructions?.en) || bestExercise.how || '';
        return {
          text: `${ar ? `في مكتبة التمارين: ${bestExercise.name?.ar || bestExercise.name?.en}. العضلة: ${bestExercise.muscle}. المعدة: ${bestExercise.equipment}.` : `From the exercise library: ${bestExercise.name?.en || bestExercise.name?.ar}. Muscle: ${bestExercise.muscle}. Equipment: ${bestExercise.equipment}.`}${how ? ` ${how}` : ''}`,
          actions: ['exercises']
        };
      }

      const article = articles.find(item => [item.title?.[0], item.title?.[1], item.slug]
        .some(value => { const norm = normalizeText(value); return norm && norm.length >= 4 && qNorm.includes(norm); }));
      if (article) {
        return { text: `${article.title[ar ? 0 : 1]} — ${article.intro[ar ? 0 : 1]}`, actions: ['academy'] };
      }

      if (/split|تقسيم|جدول|plan|خط[هة] تدريب|workout plan/.test(qNorm)) {
        return {
          text: ar
            ? 'تجد في الأكاديمية دليل اختيار التقسيمة، كما يمكنك تصفح الخطط الجاهزة أو بناء خطة مخصصة. اختر ما يناسب أيامك والتعافي.'
            : 'The Academy explains workout splits. You can also browse ready-made plans or build your own. Choose a schedule you can sustain and recover from.',
          actions: ['academy', 'plans', 'builder']
        };
      }
      if (/anatomy|تشريح/.test(qNorm)) {
        return {
          text: ar
            ? 'خريطة تشريح العضلات تساعدك على استكشاف كل مجموعة عضلية ومعرفة التمارين المرتبطة بها.'
            : 'The muscle anatomy map lets you inspect each muscle group and jump to its related exercises.',
          actions: ['anatomy', 'exercises']
        };
      }
      if (/nutrition|غذاء|سعرات|تغذي|bmr|tdee|بروتين|كارب/.test(qNorm)) {
        return {
          text: ar
            ? 'لدى الموقع صفحة تثقيف غذائي وحاسبة طاقة تقديرية. الحاسبة تعليمية وليست بديلًا عن مختص.'
            : 'The site has a nutrition education page and an estimated energy calculator. It is educational, not a substitute for a professional.',
          actions: ['nutrition']
        };
      }
      if (/builder|منشئ|بناء خط/.test(qNorm)) {
        return {
          text: ar
            ? 'منشئ الخطط يتيح تنظيم أيام التدريب والتمارين والمجموعات والتكرارات وتصدير الخطة.'
            : 'The workout builder lets you organize training days, exercises, sets and reps, and export your plan.',
          actions: ['builder']
        };
      }

      const groupMatches = exercises.filter(ex => [ex.muscle, ex.equipment]
        .some(value => { const norm = normalizeText(value); return norm && norm.length >= 3 && qNorm.includes(norm); }));
      if (groupMatches.length) {
        const sampleNames = groupMatches.slice(0, 3).map(ex => (ar ? (ex.name?.ar || ex.name?.en) : (ex.name?.en || ex.name?.ar))).join('، ');
        return {
          text: ar
            ? `توجد ${groupMatches.length} تمارين مطابقة في المكتبة، منها: ${sampleNames}. يمكنك تصفحها والمقارنة بينها من مكتبة التمارين.`
            : `Found ${groupMatches.length} matching exercises in the library, including: ${sampleNames}. Explore and compare them in the exercise library.`,
          actions: ['exercises', 'anatomy']
        };
      }

      if (/update|changelog|whats new|تحديث|تحديثات|ما الجديد/.test(qNorm)) {
        return {
          text: ar
            ? 'يمكنك متابعة جميع التحديثات والتحسينات الموثقة في صفحة سجل التحديثات، مع ملخص أحدث 6 بطاقات في الرئيسية.'
            : 'You can inspect the chronological platform changelog on the Site Updates page, while the homepage highlights the latest 6 cards.',
          actions: ['updates', 'home']
        };
      }
      if (/help|faq|tutorial|how to use|استخدام|مساعده|شرح|اسئله شائعه|فيديو/.test(qNorm)) {
        return {
          text: ar
            ? 'يضم مركز المساعدة شروحات منظمة لاستخدام المنصة وأدواتها بالإضافة إلى الأسئلة الشائعة حول الحفظ والتدريب والتخصيص.'
            : 'The Help Center includes structured usage tutorials and verified FAQs covering saving, workout building, AI, and customization.',
          actions: ['help', 'builder']
        };
      }

      if (/exercise|تمرين|تمارين|عضل|muscle|equipment|معد/.test(qNorm)) {
        return {
          text: ar
            ? 'استكشف مكتبة التمارين للبحث حسب العضلة والمعدة، واستخدم أدوات المقارنة والبدائل ومستكشف المعدات.'
            : 'Explore the exercise library to search by muscle and equipment, and use its comparison, alternatives, and equipment tools.',
          actions: ['exercises', 'anatomy']
        };
      }
      if (/where|اين|صفح|navigate|اذهب/.test(qNorm)) {
        return {
          text: ar
            ? 'يمكنك استكشاف الخطط ومكتبة التمارين والأكاديمية وسجل التحديثات ومركز المساعدة ومنشئ الخطط من الروابط التالية.'
            : 'You can explore plans, exercises, the academy, site updates, the help center, and the plan builder using these links.',
          actions: ['plans', 'exercises', 'help']
        };
      }
      return { text: t('noKnowledge'), actions: ['exercises', 'help'] };
    };

    const requestError = statusCode => (
      statusCode === 429 ? copy().errors[429]
        : statusCode === 401 ? copy().errors[401]
          : statusCode === 403 ? copy().errors[403]
            : statusCode >= 500 ? copy().errors[5]
              : t('fail')
    );

    const autoResizeInput = () => {
      inputEl.style.height = 'auto';
      inputEl.style.height = `${Math.min(96, Math.max(42, inputEl.scrollHeight))}px`;
    };

    async function answer(question) {
      const userEntry = addHistory('user', question, { local: prefs.mock, pending: true });
      renderMessages();
      setMood('Thinking');
      status(t('thinking'));

      const typing = document.createElement('article');
      typing.className = 'va-message va-thinking';
      typing.textContent = '•••';
      typing.setAttribute('aria-label', t('thinking'));
      chatEl.append(typing);
      chatEl.scrollTop = chatEl.scrollHeight;

      let answerText;
      let actions = [];
      let local = prefs.mock;

      try {
        if (prefs.mock) {
          await new Promise(resolve => setTimeout(resolve, isReducedMotion() ? 0 : 220));
          const result = localAnswer(question);
          answerText = result.text;
          actions = result.actions;
          status(t('mock'));
          setMood('Talking');
        } else {
          const payload = makeRequestBody(question);
          const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(26000)
          });
          const data = await response.json().catch(() => ({}));
          if (!response.ok) {
            throw Object.assign(new Error(data.error || requestError(response.status)), {
              status: response.status,
              errorCode: data.errorCode
            });
          }
          if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error(t('fail'));
          answerText = data.reply.trim().slice(0, 3000);
          actions = Array.isArray(data.actions) ? data.actions.map(safeAction).filter(Boolean).slice(0, 3) : [];
          status(t('online'));
          setMood('Talking');
        }
      } catch (error) {
        local = true;
        try {
          const result = localAnswer(question);
          answerText = `${error.status ? requestError(error.status) : t('fallback')} ${result.text}`;
          actions = result.actions;
        } catch {
          answerText = t('fail');
          actions = [];
        }
        status(error.status ? requestError(error.status) : t('fail'));
        setMood(error.status === 401 || error.status === 403 ? 'Error' : 'Talking');
      } finally {
        typing.remove();
      }

      userEntry.local = local;
      userEntry.pending = false;
      saveHistory();
      addHistory('assistant', answerText, { local, actions });
      renderMessages();
      window.setTimeout(() => {
        if (!isSending && !panel.hidden) setMood('Happy');
      }, 1100);
    }

    const translate = () => {
      const c = copy();
      const currentLang = getLang();
      rootEl.lang = currentLang;
      rootEl.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
      panel.setAttribute('aria-label', c.title);
      subtitleEl.textContent = c.subtitle;
      closeBtn.setAttribute('aria-label', c.close);
      closeBtn.title = c.close;
      clearBtn.textContent = c.clear;
      clearBtn.setAttribute('aria-label', c.clearLabel);
      clearBtn.title = c.clearLabel;
      modeGroup.setAttribute('aria-label', c.mode);
      modePills.forEach(btn => {
        btn.textContent = c[btn.dataset.mode] || btn.dataset.mode;
      });

      syncCompanionButtons();

      inputEl.placeholder = c.placeholder;
      panel.querySelector('label[for="va-input"]').textContent = c.placeholder;
      sendBtn.setAttribute('aria-label', c.send);
      sendBtn.title = c.send;
      disclaimerEl.textContent = c.safety;

      syncModePills();
      syncBackend();
      renderQuick();
      renderMessages();

      if (!panel.hidden && !stateEl.dataset.custom) {
        stateEl.textContent = c.greeting;
      }
      if (stateEl.dataset.mode) {
        stateEl.textContent = modeDescription();
      }
    };

    const open = () => {
      if (!panel.hidden) return;
      restoreFocus = document.activeElement;
      panel.hidden = false;
      requestAnimationFrame(() => panel.classList.add('is-open'));
      onOpenChange?.(true);
      setMood('Happy');
      status(t('greeting'), false);
      translate();
      chatEl.scrollTop = chatEl.scrollHeight;
      window.setTimeout(() => inputEl.focus(), 60);
    };

    const close = ({ keepActivity = false } = {}) => {
      if (panel.hidden) return;
      panel.classList.remove('is-open');
      panel.hidden = true;
      onOpenChange?.(false, { keepActivity });
      if (!keepActivity && restoreFocus && document.contains(restoreFocus) && typeof restoreFocus.focus === 'function' && restoreFocus !== document.body) {
        restoreFocus.focus();
      }
      restoreFocus = null;
    };

    closeBtn.addEventListener('click', close);

    modePills.forEach(btn => btn.addEventListener('click', () => {
      const value = btn.dataset.mode;
      if (!['friendly', 'coach', 'guide'].includes(value)) return;
      prefs.mode = value;
      savePrefs();
      syncModePills();
      setMood('Happy');
      status(modeDescription());
      stateEl.dataset.mode = 'true';
    }));

    panel.querySelectorAll('[data-comp-act]').forEach(btn => btn.addEventListener('click', () => {
      const act = btn.dataset.compAct;
      onTriggerActivity?.(act);
    }));

    backendBtn.addEventListener('click', () => {
      prefs.mock = !prefs.mock;
      hasSavedMockPref = true;
      savePrefs();
      syncBackend();
      status(prefs.mock ? t('mock') : t('online'));
    });

    clearBtn.addEventListener('click', () => {
      history = [];
      saveHistory();
      renderMessages();
      status(t('cleared'));
      inputEl.focus();
    });

    formEl.addEventListener('submit', event => {
      event.preventDefault();
      const question = inputEl.value.trim();
      if (!question || question.length > UI_LIMITS.questionChars || isSending) return;
      isSending = true;
      inputEl.value = '';
      autoResizeInput();
      inputEl.disabled = true;
      sendBtn.disabled = true;
      clearBtn.disabled = true;
      syncBackend();
      answer(question)
        .catch(() => {
          setMood('Error');
          addHistory('assistant', t('fail'), { local: true });
          renderMessages();
        })
        .finally(() => {
          isSending = false;
          inputEl.disabled = false;
          sendBtn.disabled = false;
          clearBtn.disabled = history.length === 0;
          syncBackend();
          inputEl.focus();
        });
    });

    inputEl.addEventListener('input', autoResizeInput);
    inputEl.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        formEl.requestSubmit();
      }
    });

    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close();
      }
    });

    translate();

    if (HEALTH_URL) {
      fetch(HEALTH_URL, { cache: 'no-store', signal: AbortSignal.timeout(2500) })
        .then(res => (res.ok ? res.json() : null))
        .then(data => {
          serviceAvailable = Boolean(data && data.configured === true);
          if (!serviceAvailable) prefs.mock = true;
          else if (!hasSavedMockPref) prefs.mock = false;
          syncBackend();
        })
        .catch(() => {
          serviceAvailable = false;
          prefs.mock = true;
          syncBackend();
        });
    }

    return {
      panel,
      open,
      close,
      isOpen: () => !panel.hidden,
      setMode(value) {
        if (['friendly', 'coach', 'guide'].includes(value)) {
          prefs.mode = value;
          savePrefs();
          syncModePills();
          status(modeDescription());
          stateEl.dataset.mode = 'true';
        }
      },
      clear() {
        history = [];
        saveHistory();
        renderMessages();
        status(t('cleared'));
      },
      syncMood: mood => {
        currentMoodState = mood || 'Idle';
        headerAvatar.setMood(currentMoodState);
        syncCompanionButtons();
      },
      syncActivity: (activity, mood) => {
        currentActivityState = activity || 'idle';
        if (mood) {
          currentMoodState = mood;
          headerAvatar.setMood(currentMoodState);
        }
        syncCompanionButtons();
      },
      translate
    };
  }

  window.ValhanAssistantModules = window.ValhanAssistantModules || {};
  window.ValhanAssistantModules.chat = { createChat };
})();
