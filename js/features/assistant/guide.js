/* VALHAN AI — Smart Website Guide, Contextual Bubbles & Event Awareness */
(() => {
  'use strict';

  function createGuide({ stageEl, behavior, onOpenChat, getLang, getRoot }) {
    const SHOWN_KEY = 'valhan-ai-guide-shown-v3';
    const DISMISSED_AT_KEY = 'valhan-ai-guide-dismissed-v3';
    const LAST_VISIT_KEY = 'valhan-ai-last-visit-v3';

    const bubble = document.createElement('aside');
    bubble.className = 'va-bubble';
    bubble.setAttribute('role', 'status');
    bubble.setAttribute('aria-live', 'polite');
    bubble.hidden = true;
    bubble.innerHTML = `
      <div class="va-bubble-head">
        <span class="va-bubble-badge">VALHAN AI</span>
        <button type="button" class="va-bubble-close" aria-label="Dismiss">×</button>
      </div>
      <p class="va-bubble-text"></p>
      <div class="va-bubble-actions"></div>
    `;
    stageEl.append(bubble);

    const textEl = bubble.querySelector('.va-bubble-text');
    const actionsEl = bubble.querySelector('.va-bubble-actions');
    const closeBtn = bubble.querySelector('.va-bubble-close');

    let hideTimer = 0;
    let tipTimer = 0;
    let isChatOpen = false;
    let isHovered = false;
    let currentTip = null;
    let shownIds = new Set();
    try {
      const saved = JSON.parse(sessionStorage.getItem(SHOWN_KEY) || '[]');
      if (Array.isArray(saved)) shownIds = new Set(saved);
    } catch {}

    const saveShown = () => {
      try {
        sessionStorage.setItem(SHOWN_KEY, JSON.stringify([...shownIds].slice(-24)));
      } catch {}
    };

    const routes = () => {
      const root = getRoot();
      return {
        home: `${root}/index.html`,
        plans: `${root}/pages/workout-plans.html`,
        builder: `${root}/pages/workout-builder.html`,
        exercises: `${root}/pages/exercises.html`,
        exercisesTools: `${root}/pages/exercises.html#exercise-tools`,
        anatomy: `${root}/pages/anatomy.html`,
        academy: `${root}/pages/academy.html`,
        glossary: `${root}/pages/academy.html#glossary-section`,
        nutrition: `${root}/pages/nutrition.html`,
        equations: `${root}/pages/calorie-equations.html`,
        dashboard: `${root}/pages/dashboard.html`,
        updates: `${root}/pages/updates.html`,
        help: `${root}/pages/help.html`,
        team: `${root}/pages/our-team.html`,
        developer: `${root}/pages/developer.html`,
        coach: `${root}/pages/coach.html`
      };
    };

    const getCatalog = () => {
      const r = routes();
      const page = document.body.dataset.page || 'home';
      const all = [
        {
          id: 'simo-portfolio',
          pages: ['home', 'team', 'plans', 'academy', 'dashboard', 'coach'],
          mood: 'Playful',
          ar: 'تعرف مين عمل الموقع؟',
          en: 'Curious who built this site?',
          ctaAr: 'اضغط هنا',
          ctaEn: 'Meet Simo',
          href: r.developer
        },
        {
          id: 'our-team',
          pages: ['home', 'plans', 'exercises', 'anatomy', 'academy'],
          mood: 'Happy',
          ar: 'عايز تعرف فريق العمل؟',
          en: 'Want to meet the team behind VALHAN?',
          ctaAr: 'فريق العمل',
          ctaEn: 'View Team',
          href: r.team
        },
        {
          id: 'anatomy-explore',
          pages: ['home', 'exercises', 'plans', 'builder', 'academy'],
          mood: 'Thinking',
          ar: 'عايز تعرف أكتر عن العضلات؟',
          en: 'Want to explore muscle anatomy?',
          ctaAr: 'تشريح العضلات',
          ctaEn: 'Open Anatomy',
          href: r.anatomy
        },
        {
          id: 'workout-builder',
          pages: ['home', 'plans', 'exercises', 'anatomy', 'dashboard'],
          mood: 'Training',
          ar: 'جاهز تنشئ خطة تدريب؟',
          en: 'Ready to build your custom workout plan?',
          ctaAr: 'أنشئ خطتك',
          ctaEn: 'Open Builder',
          href: r.builder
        },
        {
          id: 'exercise-library',
          pages: ['home', 'plans', 'anatomy', 'builder', 'nutrition'],
          mood: 'Training',
          ar: 'عايز تدور على تمرين؟',
          en: 'Looking for a specific exercise?',
          ctaAr: 'مكتبة التمارين',
          ctaEn: 'Browse Exercises',
          href: r.exercises
        },
        {
          id: 'exercises-compare',
          pages: ['exercises'],
          mood: 'Thinking',
          ar: 'تقدر تقارن بين التمارين أو تلاقي بدائل بنفس المعدة!',
          en: 'Try comparing exercises or finding smart equipment alternatives!',
          ctaAr: 'أدوات التمارين',
          ctaEn: 'Explorer Tools',
          href: r.exercisesTools
        },
        {
          id: 'builder-guide',
          pages: ['builder'],
          mood: 'Happy',
          ar: 'محتاج مساعدة في تقسيم أيامك أو تصدير الخطة PDF؟ اسألني!',
          en: 'Need help balancing splits or exporting PDF? Ask me!',
          ctaAr: 'اسأل فالـهان',
          ctaEn: 'Ask Valhan',
          chat: true
        },
        {
          id: 'anatomy-guide',
          pages: ['anatomy'],
          mood: 'Excited',
          ar: 'اضغط على أي عضلة في الخريطة وهتلاقي تمارينها المناسبة.',
          en: 'Tap any muscle group on the map to discover its exercises.',
          ctaAr: 'مكتبة التمارين',
          ctaEn: 'See Exercises',
          href: r.exercises
        },
        {
          id: 'plans-to-builder',
          pages: ['plans'],
          mood: 'Training',
          ar: 'أي جدول يعجبك تقدر تعدّله وتخصّصه في منشئ الخطط.',
          en: 'You can customize any split inside the Workout Builder.',
          ctaAr: 'منشئ الخطط',
          ctaEn: 'Customize Plan',
          href: r.builder
        },
        {
          id: 'academy-glossary',
          pages: ['academy', 'article'],
          mood: 'Thinking',
          ar: 'في مصطلح رياضي محيّرك؟ راجع قاموس اللياقة أو اسألني.',
          en: 'Confused by a fitness term? Check the glossary or ask me.',
          ctaAr: 'قاموس اللياقة',
          ctaEn: 'Open Glossary',
          href: r.glossary
        },
        {
          id: 'nutrition-equations',
          pages: ['nutrition'],
          mood: 'Thinking',
          ar: 'تقدر تختار بين 3 معادلات لحساب السعرات! تحب تعرف الفرق بينهم؟',
          en: 'You can switch between 3 calorie equations! Want to see how they compare?',
          ctaAr: 'فهم المعادلات',
          ctaEn: 'Compare Equations',
          href: r.equations
        },
        {
          id: 'equations-back-to-calc',
          pages: ['calorie-equations'],
          mood: 'Happy',
          ar: 'فهمت المعادلات؟ جرّبها مباشرة في حاسبة السعرات الآن.',
          en: 'Ready to try the equations live in the Calorie Calculator?',
          ctaAr: 'افتح الحاسبة',
          ctaEn: 'Open Calculator',
          href: `${r.nutrition}#energy-calculator`
        },
        {
          id: 'nutrition-calc',
          pages: ['dashboard'],
          mood: 'Happy',
          ar: 'تقدر تحسب سعراتك التقديرية وتتابع جلساتك من هنا بسهولة.',
          en: 'Estimate your daily energy needs and track progress cleanly.',
          ctaAr: 'لوحة التدريب',
          ctaEn: 'Go to Dashboard',
          href: r.dashboard
        },
        {
          id: 'coach-plans',
          pages: ['coach', 'developer'],
          mood: 'Happy',
          ar: 'تحب تستكشف الخطط التدريبية اللي صمّمها الفريق؟',
          en: 'Want to explore the training plans designed by the team?',
          ctaAr: 'استعرض الخطط',
          ctaEn: 'Browse Plans',
          href: r.plans
        },
        {
          id: 'help-center-tip',
          pages: ['home', 'builder', 'exercises', 'dashboard', 'updates'],
          mood: 'Happy',
          ar: 'محتاج شرح سريع لاستخدام أدوات الموقع؟ افتح مركز المساعدة والأسئلة الشائعة!',
          en: 'Want quick step-by-step guides? Open the Help Center & FAQ!',
          ctaAr: 'مركز المساعدة',
          ctaEn: 'Help Center',
          href: r.help
        },
        {
          id: 'site-updates-tip',
          pages: ['home', 'academy', 'help', 'dashboard'],
          mood: 'Excited',
          ar: 'تحب تتابع أحدث الميزات والتطوير في المنصة؟ شاهد سجل التحديثات.',
          en: 'Want to track recent platform improvements? Check Site Updates.',
          ctaAr: 'سجل التحديثات',
          ctaEn: 'View Updates',
          href: r.updates
        }
      ];

      // Prioritize page-matching suggestions not yet shown in this session
      const matching = all.filter(item => item.pages.includes(page));
      const others = all.filter(item => !item.pages.includes(page));
      return [...matching, ...others];
    };

    const positionBubble = () => {
      if (bubble.hidden) return;
      const pos = behavior.getPosition();
      const vw = window.innerWidth || 1024;
      const vh = window.innerHeight || 768;
      const bw = Math.min(276, vw - 24);
      bubble.style.maxWidth = `${bw}px`;
      const bh = bubble.offsetHeight || 110;
      const header = document.getElementById('site-header');
      const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
      const minTop = Math.max(12, Math.min(vh * 0.28, headerBottom + 8));

      // Keep bubble anchored above the robot head; flip below only if clipped at top
      let by = pos.y - bh - 12;
      let placeBelow = false;
      if (by < minTop) {
        by = Math.min(vh - bh - 14, pos.y + pos.h + 12);
        placeBelow = true;
      }

      // Center horizontally on robot, clamped inside viewport
      const centerOnRobot = pos.x + pos.w / 2 - bw / 2;
      const bx = Math.max(12, Math.min(vw - bw - 12, centerOnRobot));

      bubble.dataset.placement = placeBelow ? 'below' : 'above';
      bubble.style.transform = `translate3d(${Math.round(bx)}px, ${Math.round(by)}px, 0)`;
    };

    const hideBubble = (recordDismiss = false) => {
      clearTimeout(hideTimer);
      bubble.classList.remove('is-visible');
      bubble.hidden = true;
      currentTip = null;
      if (recordDismiss) {
        try {
          sessionStorage.setItem(DISMISSED_AT_KEY, String(Date.now()));
        } catch {}
      }
    };

    const renderBubbleContent = () => {
      if (!currentTip) return;
      const ar = getLang() === 'ar';
      bubble.dir = ar ? 'rtl' : 'ltr';
      closeBtn.setAttribute('aria-label', ar ? 'إغلاق التنبيه' : 'Dismiss suggestion');
      closeBtn.title = ar ? 'إغلاق' : 'Dismiss';
      textEl.textContent = ar ? currentTip.ar : currentTip.en;

      actionsEl.replaceChildren();
      if (currentTip.href || currentTip.chat) {
        const cta = document.createElement(currentTip.href ? 'a' : 'button');
        cta.className = 'va-bubble-cta';
        if (currentTip.href) {
          cta.href = currentTip.href;
        } else {
          cta.type = 'button';
        }
        cta.textContent = ar ? (currentTip.ctaAr || 'افتح') : (currentTip.ctaEn || 'Open');
        cta.addEventListener('click', () => {
          hideBubble(false);
          if (currentTip?.chat) {
            onOpenChat?.();
          }
        });
        actionsEl.append(cta);
      }

      const askBtn = document.createElement('button');
      askBtn.type = 'button';
      askBtn.className = 'va-bubble-ask';
      askBtn.textContent = ar ? 'دردشة' : 'Chat';
      askBtn.addEventListener('click', () => {
        hideBubble(false);
        onOpenChat?.();
      });
      actionsEl.append(askBtn);
    };

    const showTip = (tip, autoHideMs = 9500) => {
      if (!tip || isChatOpen || document.visibilityState === 'hidden') return;
      clearTimeout(hideTimer);
      currentTip = tip;
      if (tip.id) {
        shownIds.add(tip.id);
        saveShown();
      }
      renderBubbleContent();
      bubble.hidden = false;
      requestAnimationFrame(() => {
        positionBubble();
        bubble.classList.add('is-visible');
      });
      if (tip.mood && behavior.getActivity?.() === 'idle') {
        behavior.react(tip.mood, 2800);
      }
      hideTimer = window.setTimeout(() => {
        if (!isHovered) hideBubble(false);
      }, autoHideMs);
    };

    const recentlyDismissed = () => {
      try {
        const ts = Number(sessionStorage.getItem(DISMISSED_AT_KEY) || '0');
        return ts && (Date.now() - ts < 45_000);
      } catch {
        return false;
      }
    };

    const pickNextTip = () => {
      const catalog = getCatalog();
      let candidate = catalog.find(item => !shownIds.has(item.id));
      if (!candidate) {
        // Reset cycle while keeping current page priority
        shownIds.clear();
        saveShown();
        candidate = catalog[0];
      }
      return candidate;
    };

    const scheduleNextTip = (delayMs) => {
      clearTimeout(tipTimer);
      if (isChatOpen || document.visibilityState === 'hidden') return;
      const wait = delayMs ?? (26_000 + Math.random() * 16_000);
      tipTimer = window.setTimeout(() => {
        if (!isChatOpen && !recentlyDismissed() && document.visibilityState === 'visible') {
          showTip(pickNextTip(), 10_000);
        }
        scheduleNextTip();
      }, wait);
    };

    closeBtn.addEventListener('click', event => {
      event.stopPropagation();
      hideBubble(true);
    });

    bubble.addEventListener('mouseenter', () => {
      isHovered = true;
      clearTimeout(hideTimer);
    });
    bubble.addEventListener('mouseleave', () => {
      isHovered = false;
      if (!bubble.hidden) {
        clearTimeout(hideTimer);
        hideTimer = window.setTimeout(() => hideBubble(false), 4500);
      }
    });

    // Website awareness: returning visitor check & lightweight event hooks
    const checkReturningVisitor = () => {
      let isReturning = false;
      try {
        const prev = Number(localStorage.getItem(LAST_VISIT_KEY) || '0');
        localStorage.setItem(LAST_VISIT_KEY, String(Date.now()));
        if (prev && Date.now() - prev > 15 * 60_000) {
          isReturning = true;
        }
      } catch {}

      if (isReturning) {
        tipTimer = window.setTimeout(() => {
          if (isChatOpen || recentlyDismissed()) return;
          showTip({
            id: 'welcome-back',
            mood: 'Happy',
            ar: 'أهلًا بعودتك إلى VALHAN MUSCLES! جاهز نكمّل تدريبك؟',
            en: 'Welcome back to VALHAN MUSCLES! Ready to continue training?',
            ctaAr: 'لوحة التدريب',
            ctaEn: 'Dashboard',
            href: routes().dashboard
          }, 8000);
          scheduleNextTip(30_000);
        }, 2800);
      } else {
        scheduleNextTip(6500);
      }
    };

    const onSavedChange = () => {
      behavior.performActivity('celebrating', 2600);
      if (!isChatOpen && !recentlyDismissed()) {
        showTip({
          id: `saved-react-${Date.now()}`,
          mood: 'Excited',
          ar: 'اختيار ممتاز! تم الحفظ في مكتبتك الشخصية.',
          en: 'Great pick! Saved to your personal library.',
          ctaAr: 'عرض لوحتك',
          ctaEn: 'Dashboard',
          href: routes().dashboard
        }, 5500);
      }
    };

    const onDocumentClick = event => {
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      if (target.closest('[data-pdf], #export-pdf, #save-session, #log-session-btn')) {
        behavior.performActivity('celebrating', 2600);
      } else if (target.closest('[data-use-plan], .muscle-card, [data-muscle]')) {
        behavior.react('Happy', 2000);
      }
    };

    const onResizeOrScroll = () => {
      if (!bubble.hidden) positionBubble();
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        clearTimeout(tipTimer);
        clearTimeout(hideTimer);
      } else if (!isChatOpen) {
        scheduleNextTip(14_000);
      }
    };

    window.addEventListener('valhan:saved-change', onSavedChange);
    document.addEventListener('click', onDocumentClick, { passive: true });
    window.addEventListener('resize', onResizeOrScroll, { passive: true });
    window.addEventListener('scroll', onResizeOrScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return {
      start: checkReturningVisitor,
      notify: (tip, ms = 7500) => showTip(tip, ms),
      hide: () => hideBubble(false),
      syncPosition: positionBubble,
      refreshLanguage: () => {
        if (!bubble.hidden) {
          renderBubbleContent();
          positionBubble();
        }
      },
      setChatOpen(open) {
        isChatOpen = open;
        if (open) {
          clearTimeout(tipTimer);
          hideBubble(false);
        } else {
          scheduleNextTip(22_000);
        }
      },
      destroy() {
        clearTimeout(hideTimer);
        clearTimeout(tipTimer);
        window.removeEventListener('valhan:saved-change', onSavedChange);
        document.removeEventListener('click', onDocumentClick);
        window.removeEventListener('resize', onResizeOrScroll);
        window.removeEventListener('scroll', onResizeOrScroll);
        document.removeEventListener('visibilitychange', onVisibility);
      }
    };
  }

  window.ValhanAssistantModules = window.ValhanAssistantModules || {};
  window.ValhanAssistantModules.guide = { createGuide };
})();
