/* VALHAN AI V3 — floating robot assistant, framework-free and site-localized. */
(() => {
  'use strict';
  if (window.ValhanAssistant || !document.body) return;

  const ROOT = (document.body.dataset.root || '.').replace(/\/+$/, '');
  const API_URL = window.VALHAN_ASSISTANT_API || `${ROOT}/api/assistant`;
  const HEALTH_URL = window.VALHAN_ASSISTANT_HEALTH || (window.VALHAN_ASSISTANT_API
    ? window.VALHAN_ASSISTANT_API.replace(/\/api\/assistant\/?$/, '/api/assistant/health')
    : `${ROOT}/api/assistant/health`);
  const STORE_KEY = 'valhan-ai-v3-session';
  const PREF_KEY = 'valhan-ai-v3-preferences';
  const NAV = Object.freeze({
    home: `${ROOT}/index.html`, plans: `${ROOT}/pages/workout-plans.html`, builder: `${ROOT}/pages/workout-builder.html`,
    exercises: `${ROOT}/pages/exercises.html`, anatomy: `${ROOT}/pages/anatomy.html`, academy: `${ROOT}/pages/academy.html`,
    nutrition: `${ROOT}/pages/nutrition.html`, dashboard: `${ROOT}/pages/dashboard.html`
  });
  const UI_LIMITS = Object.freeze({ bodyBytes: 15_000, questionChars: 1000, historyItems: 6, historyChars: 1500, contextBytes: 9000 });
  const COPY = {
    ar: {
      title: 'مساعد فالـهان الذكي', open: 'افتح مساعد فالـهان', close: 'إغلاق المساعد', subtitle: 'رفيقك التدريبي الرقمي',
      hello: 'أهلًا! أنا فالـهان، روبوتك الرياضي. اسألني عن محتوى الموقع أو التمارين.',
      placeholder: 'اكتب سؤالك هنا…', send: 'إرسال', mode: 'النمط', friendly: 'ودود', coach: 'مدرب', guide: 'دليل',
      mock: 'الوضع المحلي', online: 'Gemini AI', unavailable: 'الذكاء الاصطناعي غير متاح', backendHint: 'التبديل بين Gemini AI والوضع المحلي',
      clear: 'مسح', clearLabel: 'مسح المحادثة', cleared: 'تم مسح المحادثة.',
      thinking: 'أفكر…', fallback: 'تعذر الاتصال بالخدمة؛ أجيبك من المحتوى المحلي المتاح.',
      fail: 'لم أتمكن من الاتصال الآن. يمكنك متابعة تصفح محتوى الموقع أو المحاولة لاحقًا.',
      suggest: 'جرّب أن تسألني', suggested: ['كيف أختار تقسيمة تدريب؟', 'أين أجد مكتبة التمارين؟', 'كيف أستخدم منشئ الخطط؟'],
      greeting: 'أهلًا بك! مستعد نتمرّن بذكاء؟',
      modeCoach: 'إرشادات تدريبية تعليمية؛ أوقف أي حركة تسبب ألمًا حادًا واستشر مختصًا عند الحاجة.',
      modeGuide: 'أستطيع إرشادك إلى صفحات وأدوات الموقع الموجودة.',
      modeFriendly: 'اسألني عن VALHAN MUSCLES أو ابدأ باستكشاف أدوات التدريب.',
      noKnowledge: 'لا أجد تفاصيل موثوقة عن ذلك في المحتوى المتاح حاليًا. جرّب مكتبة التمارين أو الأكاديمية.',
      local: 'إجابة محلية', feedback: 'قيّم الإجابة', good: 'مفيدة', bad: 'غير مفيدة', drag: 'اسحب الروبوت لتحريكه أو اضغط لإيقاظه',
      walk: 'امشِ', fly: 'حلّق', lift: 'ارفع', sleep: 'نوم', wake: 'استيقظ',
      safety: 'محتوى تعليمي، وليس تشخيصًا طبيًا. لا تشارك بيانات حساسة.',
      errors: {
        429: 'وصلنا حد الطلبات مؤقتًا. انتظر قليلًا ثم حاول مجددًا.',
        401: 'إعداد Gemini غير مكتمل على الخادم (تحقق من VALHAN_GEMINI_KEY في إعدادات الخادم). الوضع المحلي ما زال متاحًا.',
        403: 'الخدمة غير مصرّح بها حاليًا. استخدم الوضع المحلي أو تواصل مع إدارة الموقع.',
        5: 'خدمة الذكاء الاصطناعي غير متاحة مؤقتًا.'
      },
      links: { home: 'الرئيسية', exercises: 'مكتبة التمارين', plans: 'خطط التدريب', builder: 'منشئ الخطط', academy: 'الأكاديمية', anatomy: 'تشريح العضلات', nutrition: 'التغذية', dashboard: 'لوحة التدريب' }
    },
    en: {
      title: 'VALHAN AI Assistant', open: 'Open Valhan assistant', close: 'Close assistant', subtitle: 'Your digital training companion',
      hello: "Hi! I'm Valhan, your fitness robot. Ask about the website or exercises.",
      placeholder: 'Type your question…', send: 'Send', mode: 'Mode', friendly: 'Friendly', coach: 'Coach', guide: 'Guide',
      mock: 'Local mode', online: 'Gemini AI', unavailable: 'AI unavailable', backendHint: 'Switch between Gemini AI and local mode',
      clear: 'Clear', clearLabel: 'Clear conversation', cleared: 'Conversation cleared.',
      thinking: 'Thinking…', fallback: 'AI is unavailable; answering from locally available content.',
      fail: "I couldn't connect just now. Explore the website content or try again later.",
      suggest: 'Try asking', suggested: ['How do I choose a workout split?', 'Where is the exercise library?', 'How do I use the plan builder?'],
      greeting: 'Welcome! Ready to train with purpose?',
      modeCoach: 'Educational training guidance; stop any movement causing sharp pain and consult a qualified professional when needed.',
      modeGuide: 'I can guide you to existing website pages and tools.',
      modeFriendly: 'Ask about VALHAN MUSCLES or explore the training tools.',
      noKnowledge: "I can't find reliable details about that in the available content yet. Try the exercise library or academy.",
      local: 'Local answer', feedback: 'Rate this answer', good: 'Helpful', bad: 'Not helpful', drag: 'Drag the robot to move it or click to interact',
      walk: 'Walk', fly: 'Fly', lift: 'Lift', sleep: 'Sleep', wake: 'Wake',
      safety: 'Educational only, not medical advice. Do not share sensitive information.',
      errors: {
        429: 'The request limit was reached. Wait a moment and try again.',
        401: 'Gemini is not configured on the server (check VALHAN_GEMINI_KEY in server settings). Local mode is still available.',
        403: 'The service is not authorized. Use local mode or contact the site owner.',
        5: 'The AI service is temporarily unavailable.'
      },
      links: { home: 'Home', exercises: 'Exercise library', plans: 'Workout plans', builder: 'Plan builder', academy: 'Academy', anatomy: 'Muscle anatomy', nutrition: 'Nutrition', dashboard: 'Dashboard' }
    }
  };
  const lang = () => window.ValhanSettings?.get().lang === 'en' || document.documentElement.lang === 'en' ? 'en' : 'ar';
  const copy = () => COPY[lang()];
  const t = key => copy()[key] ?? COPY.en[key] ?? key;
  const reduced = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const makeMessageId = () => (typeof crypto?.randomUUID === 'function' ? crypto.randomUUID() : `va-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);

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
  try {
    const loaded = JSON.parse(sessionStorage.getItem(STORE_KEY) || '[]');
    if (Array.isArray(loaded)) {
      history = loaded
        .filter(m => m && ['user', 'assistant'].includes(m.role) && typeof m.text === 'string')
        .slice(-12)
        .map(m => ({ ...m, id: typeof m.id === 'string' && m.id ? m.id : makeMessageId() }));
    }
  } catch {}

  const safeAction = key => Object.hasOwn(NAV, key) ? key : null;
  const byteLength = value => new TextEncoder().encode(value).length;
  const normalizeText = value => String(value || '')
    .toLocaleLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();

  function mount() {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = `${ROOT}/css/assistant.css`; css.dataset.valhanAssistantCss = 'true'; document.head.append(css);
    const widget = document.createElement('div'); widget.id = 'valhan-assistant'; widget.dir = lang() === 'ar' ? 'rtl' : 'ltr';
    widget.innerHTML = `
      <button class="va-launcher" type="button" aria-expanded="false"><span class="va-launcher-orbit" aria-hidden="true"></span><img class="va-launcher-image" src="${ROOT}/assets/chat bot robot desighn .jpg" alt="" loading="eager"><span class="va-launcher-dot" aria-hidden="true"></span></button>
      <section class="va-panel" role="dialog" aria-modal="false" aria-labelledby="va-title" hidden>
        <header class="va-header"><div class="va-avatar" aria-hidden="true"><img src="${ROOT}/assets/chat bot robot desighn .jpg" alt="" loading="lazy"></div><div class="va-heading"><h2 id="va-title" class="va-title">VALHAN AI</h2><small data-i18n="subtitle"></small></div><button class="va-close" type="button" data-i18n-aria="close" data-i18n-title="close">×</button></header>
        <div class="va-controls"><label><span data-i18n="mode"></span><select class="va-mode"><option value="friendly" data-i18n="friendly"></option><option value="coach" data-i18n="coach"></option><option value="guide" data-i18n="guide"></option></select></label><div class="va-controls-end"><button class="va-backend" type="button" data-i18n-title="backendHint"></button><button class="va-clear" type="button" data-i18n="clear" data-i18n-aria="clearLabel" data-i18n-title="clearLabel"></button></div></div>
        <div class="va-mascot-wrap"><button class="va-mascot" type="button" data-i18n-aria="drag" data-i18n-title="drag" data-state="Idle"><img class="va-mascot-image" src="${ROOT}/assets/chat bot robot desighn .jpg" alt="" loading="lazy"></button><div class="va-mascot-actions"><button type="button" data-action="walk"></button><button type="button" data-action="fly"></button><button type="button" data-action="lift"></button><button type="button" data-action="sleep"></button></div></div>
        <div class="va-state" aria-live="polite"></div><div class="va-chat" role="log" aria-live="polite" aria-relevant="additions text"></div>
        <div class="va-quick"></div><form class="va-form"><label class="va-sr" for="va-input"></label><textarea id="va-input" rows="1" maxlength="1000" required></textarea><button type="submit"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg></button></form><p class="va-disclaimer"></p>
      </section>`;
    document.body.append(widget);

    const panel = widget.querySelector('.va-panel'), launcher = widget.querySelector('.va-launcher'), robot = widget.querySelector('.va-mascot');
    const chat = widget.querySelector('.va-chat'), form = widget.querySelector('.va-form'), input = widget.querySelector('textarea');
    const mode = widget.querySelector('.va-mode'), backend = widget.querySelector('.va-backend'), clearBtn = widget.querySelector('.va-clear'), quick = widget.querySelector('.va-quick');
    let actionTimers = new Set(), activeAnimation = null, drag = null, lastPointer = null, restoreFocus = null;
    mode.value = prefs.mode;

    const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch {} };
    const saveHistory = () => { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(history.slice(-12))); } catch {} };
    const setState = state => { robot.dataset.state = state; widget.dataset.state = state; };
    const timer = (fn, delay) => { const id = setTimeout(() => { actionTimers.delete(id); fn(); }, delay); actionTimers.add(id); return id; };
    const cancelMotion = () => { actionTimers.forEach(clearTimeout); actionTimers.clear(); activeAnimation?.cancel(); activeAnimation = null; robot.classList.remove('lifting', 'is-dragging'); };
    const modeDescription = () => t(`mode${mode.value[0].toUpperCase()}${mode.value.slice(1)}`);
    const syncSleepButton = () => {
      const sleeping = robot.dataset.state === 'Sleeping';
      const sleepButton = widget.querySelector('[data-action="sleep"]');
      sleepButton.textContent = `☾ ${sleeping ? t('wake') : t('sleep')}`;
      sleepButton.setAttribute('aria-label', sleeping ? t('wake') : t('sleep'));
      sleepButton.setAttribute('aria-pressed', String(sleeping));
    };
    const syncBackend = () => {
      backend.textContent = t(serviceAvailable ? (prefs.mock ? 'mock' : 'online') : 'unavailable');
      backend.disabled = !serviceAvailable || isSending;
      backend.setAttribute('aria-pressed', String(serviceAvailable && !prefs.mock));
      backend.setAttribute('aria-label', `${t(serviceAvailable ? (prefs.mock ? 'mock' : 'online') : 'unavailable')} — ${t('backendHint')}`);
      widget.dataset.mock = String(prefs.mock);
    };
    const translateControls = () => {
      const c = copy(); widget.lang = lang(); widget.dir = lang() === 'ar' ? 'rtl' : 'ltr';
      widget.querySelectorAll('[data-i18n]').forEach(el => { const key = el.dataset.i18n; if (typeof c[key] === 'string') el.textContent = c[key]; });
      widget.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', c[el.dataset.i18nAria]); });
      widget.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = c[el.dataset.i18nTitle]; });
      launcher.setAttribute('aria-label', panel.hidden ? c.open : c.close);
      panel.setAttribute('aria-label', c.title);
      input.placeholder = c.placeholder;
      widget.querySelector('label[for="va-input"]').textContent = c.placeholder;
      form.querySelector('button').setAttribute('aria-label', c.send); form.querySelector('button').title = c.send;
      widget.querySelector('.va-disclaimer').textContent = c.safety;
      widget.querySelector('[data-action="walk"]').textContent = `↔ ${c.walk}`;
      widget.querySelector('[data-action="fly"]').textContent = `↑ ${c.fly}`;
      widget.querySelector('[data-action="lift"]').textContent = `🏋 ${c.lift}`;
      syncSleepButton();
      syncBackend(); renderQuick(); renderMessages();
      const statusEl = widget.querySelector('.va-state');
      if (!panel.hidden && !statusEl.dataset.custom) statusEl.textContent = c.greeting;
      if (statusEl.dataset.mode) statusEl.textContent = modeDescription();
    };
    const renderQuick = () => {
      quick.replaceChildren(); quick.setAttribute('aria-label', t('suggest'));
      copy().suggested.forEach(question => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = question;
        button.addEventListener('click', () => { input.value = question; form.requestSubmit(); });
        quick.append(button);
      });
    };
    const renderMessages = () => {
      const atBottom = chat.scrollHeight - chat.scrollTop - chat.clientHeight < 60;
      chat.replaceChildren();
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
      if (atBottom) chat.scrollTop = chat.scrollHeight;
    };
    const appendMessage = (role, text, { id = null, local = false, actions = [], welcome = false, feedback = null } = {}) => {
      const item = document.createElement('article'); item.className = `va-message va-${role}`;
      if (id) item.dataset.messageId = id;
      const body = document.createElement('p'); body.textContent = text; item.append(body);
      if (local) { const badge = document.createElement('small'); badge.className = 'va-local-badge'; badge.textContent = t('local'); item.append(badge); }
      if (role === 'assistant' && !welcome) {
        const controls = document.createElement('div'); controls.className = 'va-feedback'; controls.setAttribute('aria-label', t('feedback'));
        [['up', '👍', t('good')], ['down', '👎', t('bad')]].forEach(([value, icon, label]) => {
          const button = document.createElement('button'); button.type = 'button'; button.textContent = icon; button.setAttribute('aria-label', label); button.title = label;
          if (feedback) { button.disabled = true; if (feedback === value) button.classList.add('selected'); }
          button.addEventListener('click', () => {
            const entry = id
              ? history.find(m => m.id === id && m.role === 'assistant' && !m.feedback)
              : history.find(m => m.role === 'assistant' && m.text === text && !m.feedback);
            if (entry) { entry.feedback = value; saveHistory(); renderMessages(); }
            try {
              const ratings = JSON.parse(localStorage.getItem('valhan-ai-feedback') || '[]');
              ratings.push({ id: id || null, value, at: Date.now() });
              localStorage.setItem('valhan-ai-feedback', JSON.stringify(ratings.slice(-30)));
            } catch {}
          });
          controls.append(button);
        }); item.append(controls);
      }
      (Array.isArray(actions) ? actions : []).map(safeAction).filter(Boolean).slice(0, 3).forEach(key => {
        const link = document.createElement('a'); link.href = NAV[key]; link.className = 'va-action'; link.textContent = `${copy().links[key]} ↗`; item.append(link);
      });
      chat.append(item); return item;
    };
    const status = (message, custom = true) => {
      const el = widget.querySelector('.va-state');
      el.textContent = message;
      el.dataset.custom = custom ? 'true' : '';
      if (!custom) delete el.dataset.mode;
    };
    const addHistory = (role, text, extra = {}) => {
      const entry = { id: extra.id || makeMessageId(), role, text: String(text).slice(0, 3000), ...extra };
      history.push(entry);
      history = history.slice(-12);
      saveHistory();
      return entry;
    };
    const closePanel = () => {
      panel.hidden = true;
      launcher.setAttribute('aria-expanded', 'false');
      launcher.setAttribute('aria-label', t('open'));
      if (restoreFocus && document.contains(restoreFocus) && typeof restoreFocus.focus === 'function' && restoreFocus !== document.body) {
        restoreFocus.focus();
      } else {
        launcher.focus();
      }
      restoreFocus = null;
    };

    launcher.addEventListener('click', () => {
      if (!panel.hidden) { closePanel(); return; }
      restoreFocus = document.activeElement;
      panel.hidden = false;
      launcher.setAttribute('aria-expanded', 'true');
      launcher.setAttribute('aria-label', t('close'));
      setState('Greeting');
      status(t('greeting'), false);
      translateControls();
      clampRobotPosition();
      chat.scrollTop = chat.scrollHeight;
      robot.focus();
    });
    widget.querySelector('.va-close').addEventListener('click', closePanel);
    mode.addEventListener('change', () => {
      prefs.mode = mode.value; savePrefs(); setState('Happy');
      status(modeDescription());
      widget.querySelector('.va-state').dataset.mode = 'true';
    });
    backend.addEventListener('click', () => {
      prefs.mock = !prefs.mock; hasSavedMockPref = true; savePrefs(); syncBackend();
      status(prefs.mock ? t('mock') : t('online'));
    });
    clearBtn.addEventListener('click', () => {
      history = []; saveHistory(); renderMessages(); status(t('cleared'));
      input.focus();
    });

    const contextFor = () => {
      const pageText = (document.querySelector('main')?.innerText || document.title).replace(/\s+/g, ' ').slice(0, 2000);
      const exercises = (window.ValhanExercises || []).slice(0, 55).map(ex => `${ex.name?.en || ex.legacyName}|${ex.name?.ar || ''}|${ex.muscle}|${ex.equipment}|${ex.instructions?.en || ex.how || ''}`).join('\n').slice(0, 3600);
      const articles = (window.ValhanArticles?.list || []).slice(0, 18).map(a => `${a.title?.[1] || ''}|${a.title?.[0] || ''}|${a.intro?.[1] || ''}|${a.intro?.[0] || ''}`).join('\n').slice(0, 3000);
      const pages = Object.entries(NAV).map(([key, href]) => `${key}:${new URL(href, location.href).pathname}`).join('\n').slice(0, 700);
      return { page: `${document.body.dataset.page || 'unknown'} ${document.title}`.slice(0, 140), language: lang(), text: pageText, exercises, articles, pages };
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
      const body = { message: question.slice(0, UI_LIMITS.questionChars), mode: prefs.mode, language: lang(), sessionId: getSessionId(), history: historySlice, context };
      const fit = () => byteLength(JSON.stringify(body)) <= UI_LIMITS.bodyBytes;
      // Remove the least essential context first, preserving the current page and question.
      for (const field of ['articles', 'exercises', 'text', 'pages']) {
        while (!fit() && body.context[field].length) body.context[field] = body.context[field].slice(0, Math.max(0, body.context[field].length - 256));
      }
      while (!fit() && body.history.length) body.history.shift();
      if (!fit()) throw new Error(t('fail'));
      return body;
    };
    const localAnswer = question => {
      const qNorm = normalizeText(question);
      const ar = lang() === 'ar';
      const exercises = window.ValhanExercises || [], articles = window.ValhanArticles?.list || [];

      // 1) Exact / strongest exercise name match first (longest name wins).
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

      // 2) Specific Academy article title or slug match.
      const article = articles.find(item => [item.title?.[0], item.title?.[1], item.slug]
        .some(value => { const norm = normalizeText(value); return norm && norm.length >= 4 && qNorm.includes(norm); }));
      if (article) {
        return { text: `${article.title[ar ? 0 : 1]} — ${article.intro[ar ? 0 : 1]}`, actions: ['academy'] };
      }

      // 3) Clear site-topic intents before broad muscle/equipment matching.
      if (/split|تقسيم|جدول|plan|خط[هة] تدريب|workout plan/.test(qNorm)) {
        return {
          text: ar ? 'تجد في الأكاديمية دليل اختيار التقسيمة، كما يمكنك تصفح الخطط الجاهزة أو بناء خطة مخصصة. اختر ما يناسب أيامك والتعافي.' : 'The Academy explains workout splits. You can also browse ready-made plans or build your own. Choose a schedule you can sustain and recover from.',
          actions: ['academy', 'plans', 'builder']
        };
      }
      if (/anatomy|تشريح/.test(qNorm)) {
        return {
          text: ar ? 'خريطة تشريح العضلات تساعدك على استكشاف كل مجموعة عضلية ومعرفة التمارين المرتبطة بها.' : 'The muscle anatomy map lets you inspect each muscle group and jump to its related exercises.',
          actions: ['anatomy', 'exercises']
        };
      }
      if (/nutrition|غذاء|سعرات|تغذي|bmr|tdee|بروتين|كارب/.test(qNorm)) {
        return {
          text: ar ? 'لدى الموقع صفحة تثقيف غذائي وحاسبة طاقة تقديرية. الحاسبة تعليمية وليست بديلًا عن مختص.' : 'The site has a nutrition education page and an estimated energy calculator. It is educational, not a substitute for a professional.',
          actions: ['nutrition']
        };
      }
      if (/builder|منشئ|بناء خط/.test(qNorm)) {
        return {
          text: ar ? 'منشئ الخطط يتيح تنظيم أيام التدريب والتمارين والمجموعات والتكرارات وتصدير الخطة.' : 'The workout builder lets you organize training days, exercises, sets and reps, and export your plan.',
          actions: ['builder']
        };
      }

      // 4) Broad muscle or equipment match with summary + count.
      const groupMatches = exercises.filter(ex => [ex.muscle, ex.equipment]
        .some(value => { const norm = normalizeText(value); return norm && norm.length >= 3 && qNorm.includes(norm); }));
      if (groupMatches.length) {
        const sampleNames = groupMatches.slice(0, 3).map(ex => ar ? (ex.name?.ar || ex.name?.en) : (ex.name?.en || ex.name?.ar)).join('، ');
        return {
          text: ar
            ? `توجد ${groupMatches.length} تمارين مطابقة في المكتبة، منها: ${sampleNames}. يمكنك تصفحها والمقارنة بينها من مكتبة التمارين.`
            : `Found ${groupMatches.length} matching exercises in the library, including: ${sampleNames}. Explore and compare them in the exercise library.`,
          actions: ['exercises', 'anatomy']
        };
      }

      if (/exercise|تمرين|تمارين|عضل|muscle|equipment|معد/.test(qNorm)) {
        return {
          text: ar ? 'استكشف مكتبة التمارين للبحث حسب العضلة والمعدة، واستخدم أدوات المقارنة والبدائل ومستكشف المعدات.' : 'Explore the exercise library to search by muscle and equipment, and use its comparison, alternatives, and equipment tools.',
          actions: ['exercises', 'anatomy']
        };
      }
      if (/where|اين|صفح|navigate|اذهب/.test(qNorm)) {
        return {
          text: ar ? 'يمكنك استكشاف الخطط ومكتبة التمارين والأكاديمية والتشريح ومنشئ الخطط من الروابط التالية.' : 'You can explore plans, the exercise library, the academy, anatomy, and the plan builder using these links.',
          actions: ['plans', 'exercises', 'academy', 'anatomy', 'builder']
        };
      }
      return { text: t('noKnowledge'), actions: ['exercises', 'academy'] };
    };
    const requestError = statusCode => statusCode === 429 ? copy().errors[429] : statusCode === 401 ? copy().errors[401] : statusCode === 403 ? copy().errors[403] : statusCode >= 500 ? copy().errors[5] : t('fail');

    async function answer(question) {
      const userEntry = addHistory('user', question, { local: prefs.mock, pending: true }); setState('Thinking'); status(t('thinking'));
      const typing = document.createElement('article'); typing.className = 'va-message va-thinking'; typing.textContent = '•••'; typing.setAttribute('aria-label', t('thinking')); chat.append(typing); chat.scrollTop = chat.scrollHeight;
      let answerText, actions = [], local = prefs.mock;
      try {
        if (prefs.mock) {
          await new Promise(resolve => setTimeout(resolve, reduced() ? 0 : 220));
          const result = localAnswer(question); answerText = result.text; actions = result.actions; status(t('mock')); setState('Happy');
        } else {
          const payload = makeRequestBody(question);
          const response = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(26000) });
          const data = await response.json().catch(() => ({}));
          if (!response.ok) throw Object.assign(new Error(data.error || requestError(response.status)), { status: response.status, errorCode: data.errorCode });
          if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error(t('fail'));
          answerText = data.reply.trim().slice(0, 3000); actions = Array.isArray(data.actions) ? data.actions.map(safeAction).filter(Boolean).slice(0, 3) : [];
          status(t('online')); setState('Talking');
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
        setState(error.status === 401 || error.status === 403 ? 'Error' : 'Talking');
      } finally {
        typing.remove();
      }
      userEntry.local = local;
      userEntry.pending = false;
      saveHistory();
      addHistory('assistant', answerText, { local, actions }); renderMessages(); setState(local ? 'Happy' : 'Talking');
    }
    form.addEventListener('submit', event => {
      event.preventDefault(); const question = input.value.trim(); if (!question || question.length > UI_LIMITS.questionChars) return;
      if (isSending) return;
      isSending = true;
      input.value = ''; input.disabled = true; form.querySelector('button[type="submit"]').disabled = true;
      clearBtn.disabled = true; syncBackend();
      answer(question).catch(() => { setState('Error'); addHistory('assistant', t('fail'), { local: true }); renderMessages(); }).finally(() => { isSending = false; input.disabled = false; form.querySelector('button[type="submit"]').disabled = false; clearBtn.disabled = history.length === 0; syncBackend(); input.focus(); });
    });
    input.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); form.requestSubmit(); } });

    const clampRobotPosition = () => {
      if (!robot.classList.contains('is-positioned')) return;
      const stage = widget.querySelector('.va-mascot-wrap').getBoundingClientRect();
      const box = robot.getBoundingClientRect();
      if (!stage.width || !stage.height) return;
      const maxLeft = Math.max(0, stage.width - box.width);
      const maxTop = Math.max(0, stage.height - box.height - 34);
      const currentLeft = parseFloat(robot.style.left) || 0;
      const currentTop = parseFloat(robot.style.top) || 0;
      robot.style.left = `${Math.max(0, Math.min(maxLeft, currentLeft))}px`;
      robot.style.top = `${Math.max(0, Math.min(maxTop, currentTop))}px`;
    };

    // Drag within the mascot stage only; pointer capture also handles touch and cancellation.
    robot.addEventListener('pointerdown', event => {
      if (event.button !== 0 || reduced()) return;
      drag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, dx: 0, dy: 0, wasSleeping: robot.dataset.state === 'Sleeping' };
      lastPointer = { x: event.clientX, y: event.clientY }; robot.setPointerCapture(event.pointerId);
      if (!drag.wasSleeping) setState('Greeting');
    });
    robot.addEventListener('pointermove', event => {
      if (!drag || drag.pointerId !== event.pointerId) return;
      const dx = event.clientX - drag.startX, dy = event.clientY - drag.startY;
      if (Math.abs(dx) + Math.abs(dy) > 5) {
        if (drag.wasSleeping) { drag.wasSleeping = false; setState('Greeting'); syncSleepButton(); }
        drag.dx = dx; drag.dy = dy; robot.classList.add('is-dragging');
        robot.style.setProperty('--drag-x', `${dx}px`); robot.style.setProperty('--drag-y', `${dy}px`);
      }
      lastPointer = { x: event.clientX, y: event.clientY };
    });
    const finishDrag = event => {
      if (!drag || (event && drag.pointerId !== event.pointerId)) return;
      const wasDrag = robot.classList.contains('is-dragging');
      const wasSleeping = drag.wasSleeping;
      if (wasDrag) {
        const stage = widget.querySelector('.va-mascot-wrap').getBoundingClientRect();
        const box = robot.getBoundingClientRect();
        const left = Math.max(0, Math.min(stage.width - box.width, box.left - stage.left));
        const top = Math.max(0, Math.min(Math.max(0, stage.height - box.height - 34), box.top - stage.top));
        robot.classList.add('is-positioned');
        robot.style.left = `${left}px`; robot.style.top = `${top}px`; robot.style.margin = '0';
      }
      robot.classList.remove('is-dragging'); robot.style.removeProperty('--drag-x'); robot.style.removeProperty('--drag-y'); drag = null;
      if (!wasSleeping && robot.dataset.state !== 'Sleeping') setState('Idle');
    };
    robot.addEventListener('pointerup', finishDrag); robot.addEventListener('pointercancel', finishDrag); robot.addEventListener('lostpointercapture', finishDrag);
    robot.addEventListener('click', event => {
      if (lastPointer && Math.abs(event.clientX - lastPointer.x) + Math.abs(event.clientY - lastPointer.y) > 5) { lastPointer = null; return; }
      if (robot.dataset.state === 'Sleeping') {
        setState('Greeting');
        syncSleepButton();
        status(t('greeting'), false);
        timer(() => { if (robot.dataset.state === 'Greeting') setState('Idle'); }, 700);
      } else {
        setState('Surprised');
        status(t('greeting'), false);
        timer(() => { if (robot.dataset.state === 'Surprised') setState('Idle'); }, 700);
      }
      lastPointer = null;
    });
    widget.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => {
      cancelMotion(); const action = button.dataset.action;
      if (action === 'walk') { setState('Walking'); syncSleepButton(); if (!reduced()) activeAnimation = robot.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(32px)' }, { transform: 'translateX(0)' }], { duration: 720, easing: 'ease-in-out' }); timer(() => setState('Idle'), 760); }
      if (action === 'fly') { setState('Flying'); syncSleepButton(); if (!reduced()) activeAnimation = robot.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-42px)' }, { transform: 'translateY(0)' }], { duration: 760, easing: 'ease-in-out' }); timer(() => setState('Idle'), 800); }
      if (action === 'lift') { setState('Happy'); syncSleepButton(); robot.classList.add('lifting'); status(lang() === 'ar' ? 'قوة وتركيز! 💪' : 'Strength and focus! 💪'); timer(() => { robot.classList.remove('lifting'); setState('Idle'); }, 900); }
      if (action === 'sleep') { const sleeping = robot.dataset.state !== 'Sleeping'; setState(sleeping ? 'Sleeping' : 'Idle'); syncSleepButton(); status(sleeping ? (lang() === 'ar' ? 'وضع الراحة… اضغط للاستيقاظ.' : 'Rest mode… tap to wake.') : t('greeting')); }
    }));

    widget.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) closePanel(); });
    const onLanguageChange = () => { translateControls(); };
    window.addEventListener('valhan:lang-change', onLanguageChange);
    window.addEventListener('valhan:settings-change', onLanguageChange);
    window.addEventListener('resize', clampRobotPosition);
    window.addEventListener('pagehide', cancelMotion, { once: true });
    translateControls(); renderMessages();

    // Auto-enable Gemini AI mode when same-origin server endpoint is configured and user hasn't forced Mock Mode.
    if (HEALTH_URL) {
      fetch(HEALTH_URL, { cache: 'no-store', signal: AbortSignal.timeout(2500) })
        .then(res => (res.ok ? res.json() : null))
        .then(data => {
          serviceAvailable = Boolean(data && data.configured === true);
          if (!serviceAvailable) prefs.mock = true;
          else if (!hasSavedMockPref) prefs.mock = false;
          syncBackend();
        })
        .catch(() => { serviceAvailable = false; prefs.mock = true; syncBackend(); });
    }

    window.ValhanAssistant = {
      open: () => { if (panel.hidden) launcher.click(); },
      setMode: value => { if (['friendly', 'coach', 'guide'].includes(value)) { mode.value = value; mode.dispatchEvent(new Event('change')); } },
      clear: () => { history = []; saveHistory(); renderMessages(); status(t('cleared')); },
      setLanguage: onLanguageChange
    };
  }

  function getSessionId() {
    try { let id = sessionStorage.getItem('valhan-ai-session-id'); if (!id) { id = crypto.randomUUID(); sessionStorage.setItem('valhan-ai-session-id', id); } return id; }
    catch { return 'ephemeral'; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true }); else mount();
})();
