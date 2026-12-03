/* VALHAN AI V3 — floating robot assistant. Vanilla JS, loaded lazily from main.js. */
(() => {
  'use strict';
  if (window.ValhanAssistant || !document.body) return;

  const ROOT = (document.body.dataset.root || '.').replace(/\/$/, '');
  const API_URL = window.VALHAN_ASSISTANT_API || `${ROOT}/api/assistant`;
  const STORE_KEY = 'valhan-ai-v3-session';
  const PREF_KEY = 'valhan-ai-v3-preferences';
  const NAV = Object.freeze({
    home: `${ROOT}/index.html`, plans: `${ROOT}/pages/workout-plans.html`, builder: `${ROOT}/pages/workout-builder.html`,
    exercises: `${ROOT}/pages/exercises.html`, anatomy: `${ROOT}/pages/anatomy.html`, academy: `${ROOT}/pages/academy.html`,
    nutrition: `${ROOT}/pages/nutrition.html`, dashboard: `${ROOT}/pages/dashboard.html`
  });
  const STRINGS = {
    ar: {
      open: 'افتح مساعد فالـهان', close: 'إغلاق المساعد', title: 'VALHAN AI', subtitle: 'رفيقك التدريبي الرقمي', hello: 'أهلًا! أنا فالـهان، روبوتك الرياضي. اسألني عن محتوى الموقع أو التمارين.',
      placeholder: 'اكتب سؤالك هنا…', send: 'إرسال', mode: 'النمط', friendly: 'ودود', coach: 'مدرب', guide: 'دليل', mock: 'الوضع التجريبي', online: 'Gemini AI', thinking: 'أفكر…', fallback: 'تعذر الاتصال بالخدمة؛ أجيبك من المحتوى المحلي المتاح.',
      fail: 'لم أتمكن من الاتصال الآن. يمكنك متابعة تصفح محتوى الموقع أو المحاولة لاحقًا.', retry: 'إعادة المحاولة', suggest: 'جرّب أن تسألني', suggested: ['كيف أختار تقسيمة تدريب؟', 'أين أجد مكتبة التمارين؟', 'كيف أستخدم منشئ الخطط؟'],
      greeting: 'أهلًا بك! مستعد نتمرّن بذكاء؟', modeCoach: 'سأساعدك بإرشادات تدريبية تعليمية؛ أوقف أي حركة تسبب ألمًا حادًا واستشر مختصًا عند الحاجة.', modeGuide: 'أستطيع إرشادك إلى صفحات وأدوات الموقع الموجودة.', modeFriendly: 'اسألني عن VALHAN MUSCLES أو ابدأ باستكشاف أدوات التدريب.',
      noKnowledge: 'لا أجد تفاصيل موثوقة عن ذلك في المحتوى المتاح حاليًا. جرّب مكتبة التمارين أو الأكاديمية.', local: 'إجابة محلية', feedback: 'قيّم الإجابة', good: 'مفيدة', bad: 'غير مفيدة', drag: 'اسحب الروبوت لتحريكه', walk: 'امشِ', fly: 'حلّق', lift: 'ارفع', sleep: 'نوم', wake: 'استيقظ',
      links: { exercises: 'مكتبة التمارين', plans: 'خطط التدريب', builder: 'منشئ الخطط', academy: 'الأكاديمية', anatomy: 'تشريح العضلات', nutrition: 'التغذية', dashboard: 'لوحة التدريب' },
      errors: { 429: 'وصلنا حد الطلبات مؤقتًا. انتظر قليلًا ثم حاول مجددًا.', 401: 'إعداد Gemini غير مكتمل على الخادم. الوضع المحلي ما زال متاحًا.', 403: 'الخدمة غير مصرّح بها حاليًا. استخدم الوضع المحلي أو تواصل مع إدارة الموقع.', 5: 'خدمة الذكاء الاصطناعي غير متاحة مؤقتًا.' }
    },
    en: {
      open: 'Open Valhan assistant', close: 'Close assistant', title: 'VALHAN AI', subtitle: 'Your digital training companion', hello: "Hi! I'm Valhan, your fitness robot. Ask about the website or exercises.",
      placeholder: 'Type your question…', send: 'Send', mode: 'Mode', friendly: 'Friendly', coach: 'Coach', guide: 'Guide', mock: 'Mock mode', online: 'Gemini AI', thinking: 'Thinking…', fallback: 'AI is unavailable; answering from locally available content.',
      fail: "I couldn't connect just now. Explore the website content or try again later.", retry: 'Try again', suggest: 'Try asking', suggested: ['How do I choose a workout split?', 'Where is the exercise library?', 'How do I use the plan builder?'],
      greeting: 'Welcome! Ready to train with purpose?', modeCoach: 'I can offer educational training guidance. Stop any movement that causes sharp pain and consult a qualified professional when needed.', modeGuide: 'I can guide you to existing website pages and tools.', modeFriendly: 'Ask about VALHAN MUSCLES or explore the training tools.',
      noKnowledge: "I can't find reliable details about that in the available content yet. Try the exercise library or academy.", local: 'Local answer', feedback: 'Rate this answer', good: 'Helpful', bad: 'Not helpful', drag: 'Drag the robot to move it', walk: 'Walk', fly: 'Fly', lift: 'Lift', sleep: 'Sleep', wake: 'Wake',
      links: { exercises: 'Exercise library', plans: 'Workout plans', builder: 'Plan builder', academy: 'Academy', anatomy: 'Muscle anatomy', nutrition: 'Nutrition', dashboard: 'Dashboard' },
      errors: { 429: 'The request limit was reached. Wait a moment and try again.', 401: 'Gemini is not configured on the server. Local mode is still available.', 403: 'The service is not authorized. Use local mode or contact the site owner.', 5: 'The AI service is temporarily unavailable.' }
    }
  };
  const lang = () => window.ValhanSettings?.get().lang || document.documentElement.lang || 'ar';
  const t = key => STRINGS[lang()]?.[key] ?? STRINGS.en[key] ?? key;
  const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let prefs = { mode: 'friendly', mock: true };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF_KEY) || '{}') }; } catch {}
  let conversation = [];
  try { conversation = JSON.parse(sessionStorage.getItem(STORE_KEY) || '[]'); if (!Array.isArray(conversation)) conversation = []; } catch {}
  conversation = conversation.slice(-12).filter(m => ['user', 'assistant'].includes(m.role) && typeof m.text === 'string');
  let statusTimer;

  function mount() {
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = `${ROOT}/css/assistant.css`; document.head.append(link);
    const widget = document.createElement('div'); widget.id = 'valhan-assistant'; widget.dir = lang() === 'ar' ? 'rtl' : 'ltr';
    widget.innerHTML = `
      <button class="va-launcher" type="button" aria-label="${t('open')}" aria-expanded="false"><span class="va-launcher-orbit" aria-hidden="true"></span><span class="va-mini-robot" aria-hidden="true"><i></i><b></b></span><span class="va-launcher-dot" aria-hidden="true"></span></button>
      <section class="va-panel" role="dialog" aria-modal="false" aria-label="VALHAN AI" hidden>
        <header class="va-header"><div class="va-avatar" aria-hidden="true"><span class="va-avatar-face"><i></i><i></i></span></div><div class="va-heading"><strong>VALHAN AI</strong><small>${t('subtitle')}</small></div><button class="va-close" type="button" aria-label="${t('close')}">×</button></header>
        <div class="va-controls"><label><span>${t('mode')}</span><select class="va-mode"><option value="friendly">${t('friendly')}</option><option value="coach">${t('coach')}</option><option value="guide">${t('guide')}</option></select></label><button class="va-backend" type="button" aria-pressed="true"></button></div>
        <div class="va-mascot-wrap"><button class="va-mascot" type="button" aria-label="${t('drag')}" title="${t('drag')}" data-state="Idle">
          <span class="va-aura"></span><span class="va-antenna"></span><span class="va-robot-head"><span class="va-ear va-ear-l"></span><span class="va-ear va-ear-r"></span><span class="va-face"><i class="va-eye va-eye-l"></i><i class="va-eye va-eye-r"></i><b class="va-mouth"></b></span></span>
          <span class="va-neck"></span><span class="va-torso"><span class="va-shoulder va-shoulder-l"></span><span class="va-shoulder va-shoulder-r"></span><span class="va-shirt"><img src="${ROOT}/assets/logos/valhan-v-transparent-sm.webp" alt="" loading="lazy"><b>VALHAN</b></span><span class="va-arm va-arm-l"></span><span class="va-arm va-arm-r"></span></span><span class="va-legs"><i></i><i></i></span><span class="va-shadow"></span>
        </button><div class="va-mascot-actions"><button type="button" data-action="walk" aria-label="${t('walk')}">↔</button><button type="button" data-action="fly" aria-label="${t('fly')}">↑</button><button type="button" data-action="lift" aria-label="${t('lift')}">🏋</button><button type="button" data-action="sleep" aria-label="${t('sleep')}">☾</button></div></div>
        <div class="va-state" aria-live="polite">${t('greeting')}</div>
        <div class="va-chat" role="log" aria-live="polite" aria-relevant="additions text"></div>
        <div class="va-quick" aria-label="${t('suggest')}"></div>
        <form class="va-form"><label class="va-sr" for="va-input">${t('placeholder')}</label><textarea id="va-input" rows="1" maxlength="1000" required placeholder="${t('placeholder')}"></textarea><button type="submit" aria-label="${t('send')}">➤</button></form>
        <p class="va-disclaimer">${lang() === 'ar' ? 'محتوى تعليمي، وليس تشخيصًا طبيًا. لا تشارك بيانات حساسة.' : 'Educational only, not medical advice. Do not share sensitive information.'}</p>
      </section>`;
    document.body.append(widget);
    const panel = widget.querySelector('.va-panel'), launcher = widget.querySelector('.va-launcher'), robot = widget.querySelector('.va-mascot'), chat = widget.querySelector('.va-chat'), form = widget.querySelector('.va-form'), input = widget.querySelector('textarea'), mode = widget.querySelector('.va-mode'), backend = widget.querySelector('.va-backend'), quick = widget.querySelector('.va-quick');
    mode.value = ['friendly', 'coach', 'guide'].includes(prefs.mode) ? prefs.mode : 'friendly';
    const syncBackend = () => { backend.textContent = prefs.mock ? t('mock') : t('online'); backend.setAttribute('aria-pressed', String(prefs.mock)); widget.dataset.mock = String(prefs.mock); };
    syncBackend();
    launcher.addEventListener('click', () => { panel.hidden = !panel.hidden; launcher.setAttribute('aria-expanded', String(!panel.hidden)); launcher.setAttribute('aria-label', panel.hidden ? t('open') : t('close')); if (!panel.hidden) { robot.focus(); setState('Greeting'); } });
    widget.querySelector('.va-close').addEventListener('click', () => { panel.hidden = true; launcher.setAttribute('aria-expanded', 'false'); launcher.focus(); });
    mode.addEventListener('change', () => { prefs.mode = mode.value; savePrefs(); setState('Happy'); widget.querySelector('.va-state').textContent = t(`mode${mode.value[0].toUpperCase()}${mode.value.slice(1)}`); });
    backend.addEventListener('click', () => { prefs.mock = !prefs.mock; savePrefs(); syncBackend(); setState('Happy'); });

    const addMessage = (role, text, { local = false, actions = [] } = {}) => {
      const item = document.createElement('article'); item.className = `va-message va-${role}`;
      const body = document.createElement('p'); body.textContent = text; item.append(body);
      if (local) { const badge = document.createElement('small'); badge.className = 'va-local-badge'; badge.textContent = t('local'); item.append(badge); }
      if (role === 'assistant' && text !== t('hello')) {
        const feedback = document.createElement('div'); feedback.className = 'va-feedback'; feedback.setAttribute('aria-label', t('feedback'));
        [['up', '👍', t('good')], ['down', '👎', t('bad')]].forEach(([value, icon, label]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = icon; b.setAttribute('aria-label', label); b.title = label; b.addEventListener('click', () => { try { const f = JSON.parse(localStorage.getItem('valhan-ai-feedback') || '[]'); f.push({ value, at: Date.now() }); localStorage.setItem('valhan-ai-feedback', JSON.stringify(f.slice(-30))); } catch {} feedback.querySelectorAll('button').forEach(x => x.disabled = true); b.classList.add('selected'); }); feedback.append(b); }); item.append(feedback);
      }
      actions.forEach(key => { if (!NAV[key]) return; const a = document.createElement('a'); a.href = NAV[key]; a.className = 'va-action'; a.textContent = `${t('links')[key]} ↗`; item.append(a); });
      chat.append(item); chat.scrollTop = chat.scrollHeight; return item;
    };
    const saveConversation = () => { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(conversation.slice(-12))); } catch {} };
    const addToHistory = (role, text) => { conversation.push({ role, text: text.slice(0, 1000) }); conversation = conversation.slice(-12); saveConversation(); };
    const setState = state => { robot.dataset.state = state; widget.dataset.state = state; };
    const addQuick = () => { quick.replaceChildren(); t('suggested').forEach((label, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.addEventListener('click', () => { input.value = label; form.requestSubmit(); }); quick.append(b); }); };
    const displayHistory = () => { if (!conversation.length) { addMessage('assistant', t('hello')); } else conversation.forEach(m => addMessage(m.role, m.text)); addQuick(); };
    displayHistory();

    const setStatus = message => { widget.querySelector('.va-state').textContent = message; };
    const contentContext = () => {
      const pageText = (document.querySelector('main')?.innerText || document.title).replace(/\s+/g, ' ').slice(0, 3500);
      const exerciseList = (window.ValhanExercises || []).slice(0, 120).map(ex => `${ex.name?.en || ex.legacyName} | ${ex.name?.ar || ''} | ${ex.muscle} | ${ex.equipment} | ${ex.instructions?.en || ex.how}`).join('\n').slice(0, 9000);
      const articles = (window.ValhanArticles?.list || []).slice(0, 35).map(a => `${a.title?.[1] || ''} | ${a.title?.[0] || ''} | ${a.intro?.[1] || ''} | ${a.intro?.[0] || ''}`).join('\n').slice(0, 7000);
      const pages = Object.entries(NAV).map(([key, href]) => `${key}: ${new URL(href, location.href).pathname}`).join('\n');
      return { page: `${document.body.dataset.page || 'unknown'} ${document.title}`.slice(0, 180), language: lang(), text: pageText, exercises: exerciseList, articles, pages };
    };
    const localAnswer = question => {
      const q = question.toLocaleLowerCase(); const ar = lang() === 'ar';
      const exercises = window.ValhanExercises || [];
      const articles = window.ValhanArticles?.list || [];
      const exercise = exercises.find(ex => [ex.name?.en, ex.name?.ar, ex.muscle, ex.equipment].some(v => v && q.includes(String(v).toLocaleLowerCase())));
      if (exercise) return { text: `${ar ? `في مكتبة التمارين: ${exercise.name.ar}. العضلة: ${exercise.muscle}. المعدة: ${exercise.equipment}.` : `From the exercise library: ${exercise.name.en}. Muscle: ${exercise.muscle}. Equipment: ${exercise.equipment}.`} ${ar ? exercise.instructions.ar : exercise.instructions.en || exercise.how}`, actions: ['exercises'] };
      const article = articles.find(a => [a.title?.[0], a.title?.[1], a.slug].some(v => v && q.includes(String(v).toLocaleLowerCase())));
      if (article) return { text: `${article.title[lang() === 'ar' ? 0 : 1]} — ${article.intro[lang() === 'ar' ? 0 : 1]}`, actions: ['academy'] };
      if (/split|تقسيمة|جدول|plan|خط[ةط] تدريب/.test(q)) return { text: ar ? 'تجد في الأكاديمية دليل اختيار التقسيمة، كما يمكنك تصفح الخطط الجاهزة أو بناء خطة مخصصة. اختر ما يناسب أيامك والتعافي.' : 'The Academy explains workout splits. You can also browse ready-made plans or build your own. Choose a schedule you can sustain and recover from.', actions: ['academy', 'plans', 'builder'] };
      if (/exercise|تمرين|عضل|muscle|equipment|معدة/.test(q)) return { text: ar ? 'استكشف مكتبة التمارين للبحث حسب العضلة والمعدة، واستخدم أدوات المقارنة والبدائل ومستكشف المعدات.' : 'Explore the exercise library to search by muscle and equipment, and use its comparison, alternatives, and equipment tools.', actions: ['exercises', 'anatomy'] };
      if (/nutrition|غذاء|سعرات|تغذية|bmr|tdee/.test(q)) return { text: ar ? 'لدى الموقع صفحة تثقيف غذائي وحاسبة طاقة تقديرية. الحاسبة تعليمية وليست بديلًا عن مختص.' : 'The site has a nutrition education page and an estimated energy calculator. It is educational, not a substitute for a professional.', actions: ['nutrition'] };
      if (/builder|منشئ|بناء خط/.test(q)) return { text: ar ? 'منشئ الخطط يتيح تنظيم أيام التدريب والتمارين والمجموعات والتكرارات وتصدير الخطة.' : 'The workout builder lets you organize training days, exercises, sets and reps, and export your plan.', actions: ['builder'] };
      if (/where|أين|صفحة|navigate|اذهب/.test(q)) return { text: ar ? 'يمكنك استكشاف الخطط ومكتبة التمارين والأكاديمية والتشريح ومنشئ الخطط من الروابط التالية.' : 'You can explore plans, the exercise library, the academy, anatomy, and the plan builder using these links.', actions: ['plans', 'exercises', 'academy', 'anatomy', 'builder'] };
      return { text: t('noKnowledge'), actions: ['exercises', 'academy'] };
    };
    const parseFailure = (status) => status === 429 ? t('errors')[429] : status === 401 ? t('errors')[401] : status === 403 ? t('errors')[403] : status >= 500 ? t('errors')[5] : t('fail');
    async function answer(question) {
      const userItem = addMessage('user', question); addToHistory('user', question); setState('Thinking'); setStatus(t('thinking'));
      const typing = document.createElement('article'); typing.className = 'va-message va-thinking'; typing.textContent = '•••'; typing.setAttribute('aria-label', t('thinking')); chat.append(typing); chat.scrollTop = chat.scrollHeight;
      let answerText, actions = [], local = prefs.mock;
      if (!prefs.mock) {
        try {
          const response = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: question, mode: prefs.mode, language: lang(), sessionId: getSessionId(), history: conversation.slice(-8), context: contentContext() }), signal: AbortSignal.timeout(18000) });
          const data = await response.json().catch(() => ({}));
          if (!response.ok) throw Object.assign(new Error(data.error || parseFailure(response.status)), { status: response.status });
          if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error(t('fail'));
          answerText = data.reply.trim().slice(0, 3000); actions = Array.isArray(data.actions) ? data.actions.filter(a => Object.hasOwn(NAV, a)).slice(0, 3) : [];
          setStatus(t('online')); setState('Talking');
        } catch (error) {
          local = true; const fallback = localAnswer(question); answerText = error.status ? `${parseFailure(error.status)} ${fallback.text}` : `${t('fallback')} ${fallback.text}`; actions = fallback.actions; setStatus(error.status ? parseFailure(error.status) : t('fail')); setState(error.status === 401 || error.status === 403 ? 'Error' : 'Talking');
        }
      } else {
        await new Promise(resolve => setTimeout(resolve, reduced() ? 0 : 320)); const result = localAnswer(question); answerText = result.text; actions = result.actions; setStatus(t('mock')); setState('Talking');
      }
      typing.remove(); addMessage('assistant', answerText, { local, actions }); addToHistory('assistant', answerText); setState(local ? 'Happy' : 'Talking');
    }
    form.addEventListener('submit', event => { event.preventDefault(); const question = input.value.trim(); if (!question || question.length > 1000) return; input.value = ''; input.disabled = true; form.querySelector('button').disabled = true; answer(question).catch(() => { setState('Error'); addMessage('assistant', t('fail'), { local: true }); }).finally(() => { input.disabled = false; form.querySelector('button').disabled = false; input.focus(); }); });
    input.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); form.requestSubmit(); } });

    // Mascot interactions: pointer capture dragging, and discrete accessible movement/emotes.
    let drag = null;
    robot.addEventListener('pointerdown', event => { if (event.button !== 0) return; drag = { x: event.clientX, y: event.clientY, left: robot.offsetLeft, top: robot.offsetTop }; robot.setPointerCapture(event.pointerId); setState('Greeting'); });
    robot.addEventListener('pointermove', event => { if (!drag) return; const dx = event.clientX - drag.x, dy = event.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 5) { robot.classList.add('is-dragging'); robot.style.setProperty('--drag-x', `${dx}px`); robot.style.setProperty('--drag-y', `${dy}px`); } });
    const endDrag = () => { if (!drag) return; if (robot.classList.contains('is-dragging')) { const rect = robot.getBoundingClientRect(); robot.style.setProperty('--dock-x', `${Math.max(0, Math.min(innerWidth - rect.width, rect.left + parseFloat(robot.style.getPropertyValue('--drag-x') || '0')))}px`); } robot.classList.remove('is-dragging'); robot.style.removeProperty('--drag-x'); robot.style.removeProperty('--drag-y'); drag = null; setState('Idle'); };
    robot.addEventListener('pointerup', endDrag); robot.addEventListener('pointercancel', endDrag);
    widget.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => {
      const action = button.dataset.action;
      if (action === 'walk') { setState('Walking'); robot.classList.toggle('walk-reverse'); if (!reduced()) robot.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(54px)' }, { transform: 'translateX(0)' }], { duration: 1000, easing: 'ease-in-out' }); setTimeout(() => setState('Idle'), 1050); }
      if (action === 'fly') { setState('Flying'); if (!reduced()) robot.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-56px) scale(1.03)' }, { transform: 'translateY(0)' }], { duration: 900, easing: 'ease-in-out' }); setTimeout(() => setState('Idle'), 950); }
      if (action === 'lift') { setState('Happy'); robot.classList.add('lifting'); setStatus(lang() === 'ar' ? 'قوة وتركيز! 💪' : 'Strength and focus! 💪'); setTimeout(() => { robot.classList.remove('lifting'); setState('Idle'); }, 1200); }
      if (action === 'sleep') { const sleeping = robot.dataset.state !== 'Sleeping'; setState(sleeping ? 'Sleeping' : 'Idle'); button.setAttribute('aria-label', sleeping ? t('wake') : t('sleep')); setStatus(sleeping ? (lang() === 'ar' ? 'وضع الراحة… اضغط للاستيقاظ.' : 'Rest mode… tap to wake.') : t('greeting')); }
    }));
    robot.addEventListener('click', () => { if (!robot.classList.contains('is-dragging')) { setState('Surprised'); if (!panel.hidden) setStatus(t('greeting')); setTimeout(() => { if (robot.dataset.state === 'Surprised') setState('Idle'); }, 900); } });
    const refresh = () => { widget.dir = lang() === 'ar' ? 'rtl' : 'ltr'; if (!panel.hidden) { /* labels in existing history are retained; new controls use current language after reload */ } };
    window.addEventListener('valhan:lang-change', refresh); window.addEventListener('valhan:settings-change', refresh);
    window.addEventListener('pagehide', () => { clearTimeout(statusTimer); });
    window.ValhanAssistant = { open: () => { if (panel.hidden) launcher.click(); }, setMode: value => { if (['friendly', 'coach', 'guide'].includes(value)) { mode.value = value; mode.dispatchEvent(new Event('change')); } }, clear: () => { conversation = []; saveConversation(); chat.replaceChildren(); addMessage('assistant', t('hello')); addQuick(); } };
  }
  function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch {} }
  function getSessionId() { try { let id = sessionStorage.getItem('valhan-ai-session-id'); if (!id) { id = crypto.randomUUID(); sessionStorage.setItem('valhan-ai-session-id', id); } return id; } catch { return 'ephemeral'; } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true }); else mount();
})();
