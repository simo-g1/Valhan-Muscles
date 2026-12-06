(() => {
  'use strict';

  const TRANSITION_KEY = 'valhan-nav-transition';

  const lang = () => {
    if (window.ValhanSettings) return window.ValhanSettings.get().lang;
    return document.documentElement.lang || localStorage.getItem('valhan-lang') || 'ar';
  };
  const t = (ar, en) => (lang() === 'ar' ? ar : en);

  const toast = message => {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2500);
  };

  const applyLanguage = () => {
    const currentLang = lang();
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-ar][data-en]').forEach(element => {
      element.textContent = currentLang === 'ar'
        ? element.dataset.ar
        : element.dataset.en;
    });

    ['placeholder', 'aria-label', 'title', 'alt'].forEach(attribute => {
      document.querySelectorAll(`[data-ar-${attribute}][data-en-${attribute}]`).forEach(element => {
        const key = attribute.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
        const prefix = currentLang === 'ar' ? 'ar' : 'en';
        element.setAttribute(attribute, element.dataset[`${prefix}${key[0].toUpperCase()}${key.slice(1)}`]);
      });
    });

    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.textContent = currentLang === 'ar' ? 'EN' : 'ع';
      langToggle.setAttribute('aria-label', t('تغيير اللغة إلى الإنجليزية', 'Switch language to Arabic'));
      langToggle.title = langToggle.getAttribute('aria-label');
    }

    const settingsBtn = document.getElementById('header-settings-btn');
    if (settingsBtn) {
      settingsBtn.setAttribute('aria-label', t('الإعدادات', 'Settings'));
      settingsBtn.title = t('الإعدادات', 'Settings');
    }

    const menuToggle = document.getElementById('menu-toggle');
    if (menuToggle) {
      menuToggle.setAttribute('aria-label', t('فتح القائمة', 'Toggle menu'));
    }

    const skip = document.querySelector('.skip-link');
    if (skip) {
      skip.textContent = t('تخطَّ إلى المحتوى', 'Skip to content');
    }
  };

  const MUSCLE_AR_TO_EN = {
    'الصدر': 'Chest',
    'الكتف الجانبي': 'Side Delts',
    'الكتف الأمامي': 'Front Delts',
    'الكتف الخلفي': 'Rear Delts',
    'الأكتاف': 'Shoulders',
    'الترابيس': 'Traps',
    'الترايسبس': 'Triceps',
    'البايسبس': 'Biceps',
    'الساعد': 'Forearms',
    'الساعدين': 'Forearms',
    'الظهر': 'Back',
    'منتصف الظهر': 'Mid Back',
    'أسفل الظهر': 'Lower Back',
    'الأرجل': 'Legs',
    'خلفية الرجل': 'Hamstrings',
    'أمامية الرجل': 'Quads',
    'العضلات الضامة': 'Adductors',
    'العضلات المبعِّدة': 'Abductors',
    'المؤخرة': 'Glutes',
    'السمانة': 'Calves',
    'البطن': 'Core & Abs',
    'البطن الجانبية': 'Obliques',
    'عضلات البطن': 'Core & Abs',
    'الجذع': 'Core & Abs',
    'الكارديو': 'Cardio'
  };

  window.ValhanMuscleLabel = (exOrMuscle) => {
    const raw = typeof exOrMuscle === 'string'
      ? exOrMuscle
      : (exOrMuscle?.muscle || exOrMuscle?.legacy?.muscle || '');
    if (!raw) return '';
    if (lang() === 'ar') return raw;
    if (MUSCLE_AR_TO_EN[raw]) return MUSCLE_AR_TO_EN[raw];
    const m = (window.ValhanMuscles || []).find(item => item.name?.ar === raw || item.id === raw);
    if (m?.name?.en) return m.name.en;
    return exOrMuscle?.target || raw;
  };

  window.ValhanLang = lang;
  window.ValhanT = t;
  window.ValhanApplyLanguage = applyLanguage;
  window.ValhanToast = toast;

  // Structured Grouped Navigation + Interactive Sliding Pill
  function initNavigation() {
    const nav = document.getElementById('main-nav');
    const menuToggle = document.getElementById('menu-toggle');
    if (!nav) return;

    const root = document.body.dataset.root || '.';
    const currentPage = document.body.dataset.page || 'home';
    const urlFor = path => (path === 'index.html' ? `${root}/index.html` : `${root}/pages/${path}`);

    const NAV_CONFIG = [
      {
        type: 'link',
        id: 'home',
        pages: ['home'],
        href: urlFor('index.html'),
        ar: 'الرئيسية',
        en: 'Home'
      },
      {
        type: 'group',
        id: 'training',
        pages: ['plans', 'builder'],
        ar: 'التدريب',
        en: 'Training',
        items: [
          {
            page: 'plans',
            href: urlFor('workout-plans.html'),
            icon: 'fa-calendar-days',
            ar: 'خطط التدريب',
            en: 'Workout Plans',
            descAr: 'جداول منظمة لجميع المستويات',
            descEn: 'Structured splits for every level'
          },
          {
            page: 'builder',
            href: urlFor('workout-builder.html'),
            icon: 'fa-wrench',
            ar: 'منشئ الخطط',
            en: 'Workout Builder',
            descAr: 'صمّم جدولك وصدّره بصيغة PDF',
            descEn: 'Build custom programs & export PDF',
            featured: true,
            badgeAr: 'مميز',
            badgeEn: 'Tool'
          }
        ]
      },
      {
        type: 'group',
        id: 'exercises',
        pages: ['exercises', 'anatomy'],
        ar: 'التمارين والتشريح',
        en: 'Exercises',
        items: [
          {
            page: 'exercises',
            href: urlFor('exercises.html'),
            icon: 'fa-dumbbell',
            ar: 'مكتبة التمارين',
            en: 'Exercise Library',
            descAr: 'إرشادات الأداء والعضلات المستهدفة',
            descEn: 'Movement guides & target muscles'
          },
          {
            page: 'exercises-tools',
            href: `${urlFor('exercises.html')}#exercise-tools`,
            icon: 'fa-scale-balanced',
            ar: 'أدوات استكشاف التمارين',
            en: 'Exercise Explorer Tools',
            descAr: 'المقارنة، البدائل، ومستكشف المعدات',
            descEn: 'Compare, alternatives & equipment'
          },
          {
            page: 'anatomy',
            href: urlFor('anatomy.html'),
            icon: 'fa-person',
            ar: 'تشريح العضلات',
            en: 'Muscle Anatomy',
            descAr: 'خريطة تفاعلية لعضلات الجسم',
            descEn: 'Interactive body muscle explorer'
          }
        ]
      },
      {
        type: 'group',
        id: 'academy',
        pages: ['academy', 'article', 'calorie-equations', 'updates', 'help'],
        ar: 'الأكاديمية',
        en: 'Academy',
        items: [
          {
            page: 'academy',
            href: urlFor('academy.html'),
            icon: 'fa-graduation-cap',
            ar: 'أكاديمية التدريب',
            en: 'Training Academy',
            descAr: 'مقالات علمية ومبادئ تدريبية',
            descEn: 'Science articles & training principles'
          },
          {
            page: 'glossary',
            href: `${urlFor('academy.html')}#glossary-section`,
            icon: 'fa-book',
            ar: 'قاموس اللياقة',
            en: 'Fitness Glossary',
            descAr: 'شرح مبسط لأهم المصطلحات الرياضية',
            descEn: 'Clear definitions of fitness terms'
          },
          {
            page: 'calorie-equations',
            href: urlFor('calorie-equations.html'),
            icon: 'fa-calculator',
            ar: 'فهم معادلات السعرات',
            en: 'Calorie Equations',
            descAr: 'مقارنة Mifflin-St Jeor وHarris-Benedict وKatch-McArdle',
            descEn: 'Compare Mifflin-St Jeor, Harris-Benedict & Katch-McArdle'
          },
          {
            page: 'updates',
            href: urlFor('updates.html'),
            icon: 'fa-clock-rotate-left',
            ar: 'سجل التحديثات',
            en: 'Site Updates',
            descAr: 'تاريخ تطوير المنصة والميزات المضافة',
            descEn: 'Chronological changelog & features'
          },
          {
            page: 'help',
            href: urlFor('help.html'),
            icon: 'fa-circle-question',
            ar: 'مركز المساعدة',
            en: 'Help Center',
            descAr: 'شروحات المنصة والأسئلة الشائعة',
            descEn: 'Tutorials, guides & verified FAQs'
          }
        ]
      },
      {
        type: 'group',
        id: 'dashboard',
        pages: ['dashboard', 'nutrition'],
        ar: 'لوحة التدريب',
        en: 'Dashboard',
        items: [
          {
            page: 'dashboard',
            href: urlFor('dashboard.html'),
            icon: 'fa-gauge-high',
            ar: 'لوحة التدريب والتحكم',
            en: 'Training Dashboard',
            descAr: 'سجل الجلسات، التقويم، التقدم، والنسخ الاحتياطي',
            descEn: 'Sessions, calendar, progress & backup'
          },
          {
            page: 'nutrition',
            href: urlFor('nutrition.html'),
            icon: 'fa-apple-whole',
            ar: 'السعرات والتثقيف الغذائي',
            en: 'Calories & Nutrition',
            descAr: 'حاسبة الطاقة (14+) وإرشادات غذائية متوازنة',
            descEn: 'Energy calculator (14+) & balanced nutrition'
          }
        ]
      },
      {
        type: 'group',
        id: 'team',
        pages: ['team', 'coach', 'developer'],
        ar: 'فريق العمل',
        en: 'Team',
        items: [
          {
            page: 'team',
            href: urlFor('our-team.html'),
            icon: 'fa-users',
            ar: 'فريق المشروع',
            en: 'Team Hub',
            descAr: 'رؤية VALHAN MUSCLES والقائمين عليها',
            descEn: 'Creators behind VALHAN MUSCLES'
          },
          {
            page: 'coach',
            href: urlFor('coach.html'),
            icon: 'fa-medal',
            ar: 'المدرب: محمد حاتم',
            en: 'Coach: Mohamed Hatem',
            descAr: 'الهندسة الرياضية وتصميم الجداول',
            descEn: 'Training architecture & programming'
          },
          {
            page: 'developer',
            href: urlFor('developer.html'),
            icon: 'fa-code',
            ar: 'المطور: سيمو',
            en: 'Developer: Simo',
            descAr: 'تطوير المنصة وتجربة المستخدم',
            descEn: 'Platform engineering & UI/UX'
          }
        ]
      }
    ];

    nav.innerHTML = `<span class="nav-pill" aria-hidden="true"></span>` + NAV_CONFIG.map(entry => {
      const isActive = entry.pages.includes(currentPage);
      if (entry.type === 'link') {
        return `<a class="nav-link${isActive ? ' active' : ''}" href="${entry.href}" data-nav-top="${entry.id}" data-ar="${entry.ar}" data-en="${entry.en}">${t(entry.ar, entry.en)}</a>`;
      }
      return `
        <div class="nav-group" data-nav-group="${entry.id}">
          <button type="button" class="nav-trigger${isActive ? ' active' : ''}" data-nav-top="${entry.id}" aria-expanded="false" aria-haspopup="true">
            <span data-ar="${entry.ar}" data-en="${entry.en}">${t(entry.ar, entry.en)}</span>
            <i class="fa-solid fa-chevron-down nav-trigger-chevron" aria-hidden="true"></i>
          </button>
          <div class="nav-dropdown" role="menu">
            ${entry.items.map(item => {
              const itemActive = item.page === currentPage;
              return `
                <a class="nav-dd-item${item.featured ? ' is-featured' : ''}${itemActive ? ' active' : ''}" href="${item.href}" role="menuitem">
                  <span class="nav-dd-icon"><i class="fa-solid ${item.icon}" aria-hidden="true"></i></span>
                  <span class="nav-dd-body">
                    <span class="nav-dd-title">
                      <span data-ar="${item.ar}" data-en="${item.en}">${t(item.ar, item.en)}</span>
                      ${item.badgeAr ? `<span class="nav-dd-badge" data-ar="${item.badgeAr}" data-en="${item.badgeEn}">${t(item.badgeAr, item.badgeEn)}</span>` : ''}
                    </span>
                    <span class="nav-dd-desc" data-ar="${item.descAr}" data-en="${item.descEn}">${t(item.descAr, item.descEn)}</span>
                  </span>
                </a>`;
            }).join('')}
          </div>
        </div>`;
    }).join('') + `
      <div class="nav-mobile-tools" aria-label="Quick tools">
        <a class="btn btn-primary btn-sm nav-mobile-builder" href="${urlFor('workout-builder.html')}">
          <i class="fa-solid fa-wrench" aria-hidden="true"></i>
          <span data-ar="أنشئ خطتك" data-en="Workout Builder">${t('أنشئ خطتك', 'Workout Builder')}</span>
        </a>
        <div class="nav-mobile-tools-row">
          <button type="button" class="nav-mobile-tool-btn" id="mobile-theme-toggle">
            <i class="fa-solid fa-circle-half-stroke" aria-hidden="true"></i>
            <span data-ar="تبديل المظهر" data-en="Theme">${t('تبديل المظهر', 'Theme')}</span>
          </button>
          <button type="button" class="nav-mobile-tool-btn" id="mobile-settings-btn">
            <i class="fa-solid fa-sliders" aria-hidden="true"></i>
            <span data-ar="الإعدادات" data-en="Settings">${t('الإعدادات', 'Settings')}</span>
          </button>
        </div>
      </div>`;

    // Add quick Builder CTA button into header actions if not present
    const actions = document.querySelector('.head-actions');
    if (actions && !document.getElementById('header-builder-cta')) {
      const cta = document.createElement('a');
      cta.id = 'header-builder-cta';
      cta.className = 'btn btn-primary btn-sm header-cta-btn';
      cta.href = urlFor('workout-builder.html');
      cta.innerHTML = `<i class="fa-solid fa-wrench" aria-hidden="true"></i><span data-ar="أنشئ خطتك" data-en="Builder">${t('أنشئ خطتك', 'Builder')}</span>`;
      actions.prepend(cta);
    }

    const pill = nav.querySelector('.nav-pill');
    const isMobile = () => window.matchMedia('(max-width: 1120px)').matches;
    const getOpenTrigger = () => nav.querySelector('.nav-group.is-open > .nav-trigger');
    const getActiveEl = () => getOpenTrigger() || nav.querySelector('.nav-link.active, .nav-trigger.active') || nav.querySelector('.nav-link');

    const movePillTo = targetEl => {
      if (!pill || !targetEl || isMobile()) {
        if (pill) pill.classList.remove('is-visible');
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const elRect = targetEl.getBoundingClientRect();
      if (!navRect.width || !elRect.width) return;
      const x = elRect.left - navRect.left - nav.clientLeft;
      const y = elRect.top - navRect.top - nav.clientTop;
      pill.style.width = `${elRect.width}px`;
      pill.style.height = `${elRect.height}px`;
      pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      pill.classList.add('is-visible');
    };

    const syncPill = () => requestAnimationFrame(() => movePillTo(getActiveEl()));

    const closeAllGroups = (except = null) => {
      nav.querySelectorAll('.nav-group.is-open').forEach(g => {
        if (g === except) return;
        g.classList.remove('is-open');
        g.querySelector('.nav-trigger')?.setAttribute('aria-expanded', 'false');
      });
    };

    const closeMobileMenu = () => {
      nav.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      closeAllGroups();
    };

    nav.querySelectorAll('.nav-group').forEach(group => {
      const trigger = group.querySelector('.nav-trigger');
      trigger?.addEventListener('click', event => {
        event.stopPropagation();
        const opening = !group.classList.contains('is-open');
        closeAllGroups(opening ? group : null);
        group.classList.toggle('is-open', opening);
        trigger.setAttribute('aria-expanded', String(opening));
        syncPill();
      });
    });

    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        if (!isOpen) closeAllGroups();
      });
    }

    nav.addEventListener('click', event => {
      if (event.target.closest('a[href]')) {
        closeMobileMenu();
        syncPill();
      }
    });

    document.addEventListener('click', event => {
      if (!event.target.closest('.nav-group')) {
        closeAllGroups();
        syncPill();
      }
      if (!event.target.closest('#site-header') && nav.classList.contains('open')) {
        closeMobileMenu();
        syncPill();
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        const hadOpenMenu = nav.classList.contains('open');
        closeMobileMenu();
        syncPill();
        if (hadOpenMenu) menuToggle?.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (!isMobile() && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuToggle?.setAttribute('aria-expanded', 'false');
      }
      syncPill();
    });

    const mobileThemeBtn = nav.querySelector('#mobile-theme-toggle');
    const mobileSettingsBtn = nav.querySelector('#mobile-settings-btn');
    const syncMobileTools = () => {
      if (!mobileThemeBtn) return;
      const resolved = window.ValhanSettings?.resolveTheme
        ? window.ValhanSettings.resolveTheme()
        : (document.body.classList.contains('light') ? 'light' : 'dark');
      const icon = mobileThemeBtn.querySelector('i');
      const label = mobileThemeBtn.querySelector('span');
      if (icon) icon.className = `fa-solid ${resolved === 'light' ? 'fa-moon' : 'fa-sun'}`;
      if (label) {
        label.textContent = resolved === 'light' ? t('الوضع الداكن', 'Dark Mode') : t('الوضع الفاتح', 'Light Mode');
      }
    };

    mobileThemeBtn?.addEventListener('click', () => {
      if (window.ValhanSettings) {
        const currentTheme = window.ValhanSettings.resolveTheme();
        window.ValhanSettings.set({ appearance: currentTheme === 'light' ? 'dark' : 'light' });
      } else {
        document.getElementById('theme-toggle')?.click();
      }
      syncMobileTools();
    });

    mobileSettingsBtn?.addEventListener('click', () => {
      closeMobileMenu();
      window.ValhanSettings?.open?.();
    });

    window.addEventListener('valhan:lang-change', () => {
      syncPill();
      syncMobileTools();
    });
    window.addEventListener('valhan:settings-change', () => {
      syncPill();
      syncMobileTools();
    });
    document.fonts?.ready?.then(syncPill).catch(() => {});
    syncMobileTools();
    syncPill();
  }

  initNavigation();
  applyLanguage();

  // Header Quick Theme Toggle (synced with ValhanSettings)
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      if (window.ValhanSettings) {
        const currentTheme = window.ValhanSettings.resolveTheme();
        window.ValhanSettings.set({ appearance: currentTheme === 'light' ? 'dark' : 'light' });
      } else {
        document.body.classList.toggle('light');
        localStorage.setItem('valhan-theme', document.body.classList.contains('light') ? 'light' : 'dark');
      }
    });
  }

  // Header Quick Language Toggle (synced with ValhanSettings)
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLang = lang() === 'ar' ? 'en' : 'ar';
      if (window.ValhanSettings) {
        window.ValhanSettings.set({ lang: nextLang });
      } else {
        localStorage.setItem('valhan-lang', nextLang);
        applyLanguage();
        window.dispatchEvent(new CustomEvent('valhan:lang-change', { detail: { lang: nextLang } }));
      }
    });
  }

  const year = document.getElementById('current-year');
  if (year) year.textContent = new Date().getFullYear();

  // Hook Scene motion fallback when reduced motion is active
  function initHookScene() {
    if (document.body.dataset.page !== 'home') return;
    const hookHero = document.querySelector('.hook-hero');
    if (!hookHero) return;
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hookHero.classList.add('vhi-hero-reveal');
    }
  }
  initHookScene();

  // Codrops GLUE Page Transitions (4 directions, zero rotation) with Stationary Illuminated Backdrop (~1s load-ready reveal)
  function initPageTransitions() {
    const root = document.documentElement;
    const SLIDE_INDEX_KEY = 'valhan-nav-slide-idx';
    const DIRS = ['glue-left', 'glue-right', 'glue-bottom', 'glue-top'];
    const DIR_CLASSES = DIRS.map(d => `vpt-${d}`);
    const reducedMotion = typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const assetRoot = (document.body.dataset.root || '.').replace(/\/+$/, '');

    const normalizePath = pathname => {
      let clean = String(pathname || '/').replace(/\/+$/, '') || '/';
      if (clean.endsWith('/index.html')) clean = clean.slice(0, -10) || '/';
      return clean;
    };

    const isHomePath = pathname => {
      const clean = normalizePath(pathname);
      return clean === '/' || clean === '';
    };

    const nextSlideDir = () => {
      try {
        const idx = Number(sessionStorage.getItem(SLIDE_INDEX_KEY) || '0') || 0;
        const dir = DIRS[idx % DIRS.length];
        sessionStorage.setItem(SLIDE_INDEX_KEY, String((idx + 1) % DIRS.length));
        return dir;
      } catch {
        return 'glue-left';
      }
    };

    const extractLabel = link => {
      const arLabel = link.dataset?.ar;
      const enLabel = link.dataset?.en;
      if (arLabel || enLabel) return t(arLabel || enLabel, enLabel || arLabel);
      const titleEl = link.querySelector('.nav-dd-title, .card-title, h3, strong, span');
      const raw = (titleEl ? titleEl.textContent : link.textContent) || '';
      return raw.replace(/\s+/g, ' ').trim().slice(0, 42);
    };

    const onHomePage = document.body.dataset.page === 'home' || isHomePath(window.location.pathname);

    let backdrop = document.getElementById('vpt-backdrop');
    if (!backdrop && !reducedMotion) {
      backdrop = document.createElement('div');
      backdrop.id = 'vpt-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      root.appendChild(backdrop);
    }

    let overlay = document.getElementById('valhan-page-transition');
    if (!overlay && !reducedMotion) {
      overlay = document.createElement('div');
      overlay.id = 'valhan-page-transition';
      overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML = `
        <div class="vpt-stage">
          <div class="vpt-crest">
            <span class="vpt-ring"></span>
            <span class="vpt-ring-inner"></span>
            <img class="vpt-logo" src="${assetRoot}/assets/logos/valhan-v-transparent-sm.webp" alt="">
          </div>
          <div class="vpt-brand">VALHAN <b>MUSCLES</b></div>
          <div class="vpt-dest" id="vpt-dest"></div>
          <div class="vpt-beam"></div>
        </div>
      `;
      root.appendChild(overlay);
    }

    const setDestLabel = text => {
      const destEl = overlay?.querySelector('#vpt-dest');
      if (destEl) destEl.textContent = text || '';
    };

    let holdTimer = 0;
    let enterTimer = 0;
    let failsafeTimer = 0;
    let navigating = false;

    const clearAll = () => {
      clearTimeout(holdTimer);
      clearTimeout(enterTimer);
      clearTimeout(failsafeTimer);
      navigating = false;
      try { sessionStorage.removeItem(TRANSITION_KEY); } catch {}
      delete root.dataset.valhanEntering;
      root.classList.remove(
        'vpt-mounted', 'vpt-entering', 'vpt-leaving', 'vpt-revealing',
        ...DIR_CLASSES
      );
      if (backdrop) {
        backdrop.classList.remove('is-visible', 'is-instant', 'is-fading');
      }
      if (overlay) {
        overlay.classList.remove('is-entering', 'is-holding', 'is-leaving');
      }
    };

    let pendingState = null;
    try {
      const rawPending = sessionStorage.getItem(TRANSITION_KEY);
      if (rawPending) {
        try {
          pendingState = JSON.parse(rawPending);
        } catch {
          pendingState = { dir: DIRS.includes(rawPending) ? rawPending : 'glue-left', label: '' };
        }
      }
    } catch {}

    const rawEnterDir = root.dataset.valhanEntering || pendingState?.dir;
    const enterDir = DIRS.includes(rawEnterDir) ? rawEnterDir : null;

    if (!onHomePage && enterDir && !reducedMotion && overlay && backdrop) {
      const dirClass = `vpt-${enterDir}`;
      setDestLabel(pendingState?.label || '');
      backdrop.classList.add('is-instant');
      overlay.classList.add('is-holding');
      root.classList.add('vpt-mounted', 'vpt-entering', dirClass);
      delete root.dataset.valhanEntering;
      try { sessionStorage.removeItem(TRANSITION_KEY); } catch {}

      let revealed = false;
      const runReveal = () => {
        if (revealed) return;
        revealed = true;
        clearTimeout(holdTimer);
        overlay.classList.remove('is-holding');
        overlay.classList.add('is-entering');
        backdrop.classList.remove('is-instant');
        backdrop.classList.add('is-fading');
        root.classList.add('vpt-revealing');
        enterTimer = setTimeout(clearAll, 700);
      };

      const startedAt = performance.now();
      const MIN_HOLD_MS = 850;

      const waitFonts = document.fonts?.ready
        ? Promise.race([document.fonts.ready, new Promise(res => setTimeout(res, 700))])
        : Promise.resolve();

      const waitLoad = document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise(res => {
            window.addEventListener('load', res, { once: true });
            setTimeout(res, 1100);
          });

      Promise.all([waitFonts, waitLoad]).then(() => {
        const elapsed = performance.now() - startedAt;
        const remaining = Math.max(0, MIN_HOLD_MS - elapsed);
        holdTimer = setTimeout(() => {
          requestAnimationFrame(() => requestAnimationFrame(runReveal));
        }, remaining);
      });

      failsafeTimer = setTimeout(clearAll, 2600);
    } else {
      clearAll();
    }

    // Ensure browser back/forward (bfcache) or tab restoration never leaves transition active
    window.addEventListener('pageshow', event => {
      if (event.persisted) clearAll();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && navigating) clearAll();
    });

    document.addEventListener('click', event => {
      if (navigating || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

      const rawHref = link.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('javascript:')) return;

      let url;
      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const isSamePage =
        normalizePath(url.pathname) === normalizePath(window.location.pathname) &&
        url.search === window.location.search;

      if (isSamePage) {
        if (url.hash) {
          return;
        }
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }

      // Never trigger the cross-page curtain when navigating TO the Home page (Home plays its own Hook Scene)
      if (isHomePath(url.pathname)) {
        try { sessionStorage.removeItem(TRANSITION_KEY); } catch {}
        return;
      }

      if (reducedMotion || !overlay || !backdrop) return;

      event.preventDefault();
      navigating = true;

      const dir = nextSlideDir();
      const label = extractLabel(link);
      setDestLabel(label);

      try {
        sessionStorage.setItem(TRANSITION_KEY, JSON.stringify({ dir, label }));
      } catch {}

      root.classList.remove(
        'vpt-entering', 'vpt-revealing',
        ...DIR_CLASSES
      );
      root.classList.add('vpt-leaving', `vpt-${dir}`);
      backdrop.classList.remove('is-instant', 'is-fading');
      backdrop.classList.add('is-visible');
      overlay.classList.remove('is-entering', 'is-holding');
      overlay.classList.add('is-leaving');

      setTimeout(() => {
        window.location.href = url.href;
      }, 540);
    });
  }

  initPageTransitions();
})();
