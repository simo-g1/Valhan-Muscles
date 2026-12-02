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
    'أسفل الظهر': 'Lower Back',
    'الأرجل': 'Legs',
    'خلفية الرجل': 'Hamstrings',
    'أمامية الرجل': 'Quads',
    'العضلات الضامة': 'Adductors',
    'العضلات المبعِّدة': 'Abductors',
    'المؤخرة': 'Glutes',
    'السمانة': 'Calves',
    'البطن': 'Core & Abs',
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

  applyLanguage();

  // Mobile Menu
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');

  if (menuToggle && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', event => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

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
      }
    });
  }

  const year = document.getElementById('current-year');
  if (year) year.textContent = new Date().getFullYear();

  // Fixed-Identity Page Transitions (#15151B background, #FFFFFF text)
  function initPageTransitions() {
    const reducedMotion = typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let overlay = document.getElementById('valhan-page-transition');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'valhan-page-transition';
      overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML = '<span class="vpt-brand"><span class="vpt-mark"></span><span>VALHAN MUSCLES</span></span>';
      document.body.appendChild(overlay);
    }

    const clearEntering = () => {
      try { sessionStorage.removeItem(TRANSITION_KEY); } catch {}
      delete document.documentElement.dataset.valhanEntering;
      overlay.classList.remove('is-active');
    };

    if (document.documentElement.dataset.valhanEntering === '1' && !reducedMotion) {
      overlay.classList.add('is-active');
      delete document.documentElement.dataset.valhanEntering;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.classList.remove('is-active');
          try { sessionStorage.removeItem(TRANSITION_KEY); } catch {}
        });
      });
    } else {
      clearEntering();
    }

    // Ensure browser back/forward (bfcache) never leaves overlay stuck
    window.addEventListener('pageshow', clearEntering);

    if (reducedMotion) return;

    document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0) return;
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
      if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;

      event.preventDefault();
      try { sessionStorage.setItem(TRANSITION_KEY, '1'); } catch {}
      overlay.classList.add('is-active');
      setTimeout(() => {
        window.location.href = url.href;
      }, 150);
    });
  }

  initPageTransitions();
})();
