(() => {
  'use strict';

  const SETTINGS_KEY = 'valhan-settings-v2';
  const TRANSITION_KEY = 'valhan-nav-transition';
  const AR_FONTS = ['cairo', 'tajawal', 'dubai', 'noto'];
  const EN_FONTS = ['inter', 'roboto', 'opensans', 'lato'];
  const ACCENTS = ['red', 'purple', 'blue', 'yellow', 'green', 'pink'];
  const SIZES = ['small', 'medium', 'large'];
  const APPEARANCES = ['system', 'dark', 'light'];
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') || {}; } catch { }
  let legacyLang = null, legacyTheme = null;
  try { legacyLang = localStorage.getItem('valhan-lang'); legacyTheme = localStorage.getItem('valhan-theme'); } catch { }
  const lang = saved.lang === 'en' || (!saved.lang && legacyLang === 'en') ? 'en' : 'ar';
  const appearance = APPEARANCES.includes(saved.appearance) ? saved.appearance : (legacyTheme === 'light' ? 'light' : legacyTheme === 'dark' ? 'dark' : 'system');
  const prefersLight = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: light)').matches;
  const resolvedTheme = appearance === 'system' ? (prefersLight ? 'light' : 'dark') : appearance;
  const accent = ACCENTS.includes(saved.accent) ? saved.accent : 'red';
  const fontSize = SIZES.includes(saved.fontSize) ? saved.fontSize : 'medium';
  const fonts = lang === 'ar' ? AR_FONTS : EN_FONTS;
  const font = fonts.includes(saved.font) ? saved.font : (lang === 'ar' ? 'cairo' : 'inter');
  const root = document.documentElement;
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr'; root.dataset.theme = resolvedTheme; root.dataset.appearance = appearance; root.dataset.accent = accent; root.dataset.font = font; root.dataset.fontSize = fontSize;
  root.style.backgroundColor = resolvedTheme === 'light' ? '#F4F5F7' : '#0B0B0E';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', resolvedTheme === 'light' ? '#F4F5F7' : '#0B0B0E');
  const cleanPath = String(window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const isHomePage = cleanPath === '/' || cleanPath.endsWith('/index.html');
  try {
    const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isHomePage) { sessionStorage.removeItem(TRANSITION_KEY); if (!reduced) root.dataset.valhanHookIntro = 'active'; }
    else if (!reduced) {
      const raw = sessionStorage.getItem(TRANSITION_KEY);
      if (raw) {
        const dirs = ['glue-left', 'glue-right', 'glue-bottom', 'glue-top']; let dir = 'glue-left';
        try { const parsed = JSON.parse(raw); if (parsed && dirs.includes(parsed.dir)) dir = parsed.dir; } catch { if (dirs.includes(raw)) dir = raw; }
        root.dataset.valhanEntering = dir;
      }
    }
  } catch { }

  // Common bootstrap integration: deferred content scripts complete before DOMContentLoaded.
  document.addEventListener('DOMContentLoaded', () => {
    if (!window.VALHAN_ASSISTANT_API && window.location.hostname.endsWith('.github.io')) {
      window.VALHAN_ASSISTANT_API =
        'https://valhan-ai-assistant.simonot82.workers.dev/api/assistant';
    }
    if (document.querySelector('[data-valhan-assistant-loader]')) return;
    const siteRoot = (document.body?.dataset.root || '.').replace(/\/+$/, '');
    const loader = document.createElement('script');
    loader.src = `${siteRoot}/js/features/assistant-loader.js`;
    loader.dataset.valhanAssistantLoader = 'true';
    document.head.append(loader);
  }, { once: true });
})();
