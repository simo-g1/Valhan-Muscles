(() => {
  'use strict';

  if (window.ValhanSettings) return;

  const SETTINGS_KEY = 'valhan-settings-v2';
  const DEFAULTS = Object.freeze({
    lang: 'ar',
    appearance: 'system',
    accent: 'red',
    font: 'cairo',
    fontSize: 'medium'
  });

  const AR_FONTS = [
    { id: 'cairo', labelAr: 'Cairo (افتراضي)', labelEn: 'Cairo (Default)', gf: 'Cairo:wght@400;500;600;700;800' },
    { id: 'tajawal', labelAr: 'Tajawal', labelEn: 'Tajawal', gf: 'Tajawal:wght@400;500;700;800' },
    { id: 'dubai', labelAr: 'Dubai', labelEn: 'Dubai', gf: null },
    { id: 'noto', labelAr: 'Noto Sans Arabic', labelEn: 'Noto Sans Arabic', gf: 'Noto+Sans+Arabic:wght@400;500;600;700;800' }
  ];

  const EN_FONTS = [
    { id: 'inter', labelAr: 'Inter (افتراضي)', labelEn: 'Inter (Default)', gf: 'Inter:wght@400;500;600;700;800' },
    { id: 'roboto', labelAr: 'Roboto', labelEn: 'Roboto', gf: 'Roboto:wght@400;500;700' },
    { id: 'opensans', labelAr: 'Open Sans', labelEn: 'Open Sans', gf: 'Open+Sans:wght@400;500;600;700;800' },
    { id: 'lato', labelAr: 'Lato', labelEn: 'Lato', gf: 'Lato:wght@400;700;900' }
  ];

  const ACCENTS = [
    { id: 'purple', hex: '#8B5CF6', ar: 'بنفسجي', en: 'Purple' },
    { id: 'blue', hex: '#3B82F6', ar: 'أزرق', en: 'Blue' },
    { id: 'red', hex: '#EF4444', ar: 'أحمر', en: 'Red' },
    { id: 'yellow', hex: '#EAB308', ar: 'أصفر', en: 'Yellow' },
    { id: 'green', hex: '#22C55E', ar: 'أخضر', en: 'Green' },
    { id: 'pink', hex: '#EC4899', ar: 'وردي', en: 'Pink' }
  ];

  const SIZES = [
    { id: 'small', ar: 'صغير', en: 'Small' },
    { id: 'medium', ar: 'متوسط', en: 'Medium' },
    { id: 'large', ar: 'كبير', en: 'Large' }
  ];

  const APPEARANCES = [
    { id: 'light', ar: 'فاتح', en: 'Light', icon: 'fa-sun' },
    { id: 'dark', ar: 'داكن', en: 'Dark', icon: 'fa-moon' },
    { id: 'system', ar: 'النظام', en: 'System', icon: 'fa-desktop' }
  ];

  function readSettings() {
    let raw = {};
    try {
      raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') || {};
    } catch {
      raw = {};
    }

    let legacyLang = null;
    let legacyTheme = null;
    try {
      legacyLang = localStorage.getItem('valhan-lang');
      legacyTheme = localStorage.getItem('valhan-theme');
    } catch {}

    const lang = raw.lang === 'en' || (!raw.lang && legacyLang === 'en') ? 'en' : DEFAULTS.lang;
    const appearance = APPEARANCES.some(a => a.id === raw.appearance)
      ? raw.appearance
      : (legacyTheme === 'light' ? 'light' : legacyTheme === 'dark' ? 'dark' : DEFAULTS.appearance);
    const accent = ACCENTS.some(a => a.id === raw.accent) ? raw.accent : DEFAULTS.accent;
    const fontSize = SIZES.some(s => s.id === raw.fontSize) ? raw.fontSize : DEFAULTS.fontSize;

    const validFonts = lang === 'ar' ? AR_FONTS : EN_FONTS;
    const defaultFont = lang === 'ar' ? 'cairo' : 'inter';
    const font = validFonts.some(f => f.id === raw.font) ? raw.font : defaultFont;

    return { lang, appearance, accent, font, fontSize };
  }

  function writeSettings(state) {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(state));
      localStorage.setItem('valhan-lang', state.lang);
      const resolved = resolveTheme(state.appearance);
      localStorage.setItem('valhan-theme', resolved);
    } catch {}
  }

  function resolveTheme(appearance) {
    if (appearance === 'light' || appearance === 'dark') return appearance;
    const prefersLight = typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: light)').matches;
    return prefersLight ? 'light' : 'dark';
  }

  function ensureFontLink() {
    const legacyLink = document.getElementById('valhan-dynamic-font');
    if (legacyLink) legacyLink.remove();
  }

  let current = readSettings();

  function applySettings(nextState, { persist = true, notify = true } = {}) {
    const prevLang = current.lang;
    const merged = { ...current, ...nextState };

    // Enforce language-locked font compatibility
    const validFonts = merged.lang === 'ar' ? AR_FONTS : EN_FONTS;
    if (!validFonts.some(f => f.id === merged.font)) {
      merged.font = merged.lang === 'ar' ? 'cairo' : 'inter';
    }

    current = merged;
    const resolvedTheme = resolveTheme(current.appearance);
    const root = document.documentElement;

    root.lang = current.lang;
    root.dir = current.lang === 'ar' ? 'rtl' : 'ltr';
    root.dataset.theme = resolvedTheme;
    root.dataset.appearance = current.appearance;
    root.dataset.accent = current.accent;
    root.dataset.font = current.font;
    root.dataset.fontSize = current.fontSize;
    root.style.backgroundColor = resolvedTheme === 'light' ? '#F4F5F7' : '#0B0B0E';

    if (document.body) {
      document.body.classList.toggle('light', resolvedTheme === 'light');
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolvedTheme === 'light' ? '#F4F5F7' : '#0B0B0E');
    }

    ensureFontLink(current);
    if (persist) writeSettings(current);

    if (typeof window.ValhanApplyLanguage === 'function') {
      window.ValhanApplyLanguage();
    }

    updateThemeToggleIcon(resolvedTheme);

    if (notify) {
      window.dispatchEvent(new CustomEvent('valhan:settings-change', {
        detail: { settings: { ...current }, resolvedTheme, langChanged: prevLang !== current.lang }
      }));
      if (prevLang !== current.lang) {
        window.dispatchEvent(new CustomEvent('valhan:lang-change', {
          detail: { lang: current.lang }
        }));
      }
    }
  }

  function updateThemeToggleIcon(resolvedTheme) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const ar = current.lang === 'ar';
    btn.innerHTML = resolvedTheme === 'light'
      ? '<i class="fa-solid fa-moon" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-sun" aria-hidden="true"></i>';
    btn.setAttribute('aria-label', ar
      ? (resolvedTheme === 'light' ? 'التبديل إلى الوضع الداكن' : 'التبديل إلى الوضع الفاتح')
      : (resolvedTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'));
    btn.title = btn.getAttribute('aria-label');
  }

  const t = (ar, en) => (current.lang === 'ar' ? ar : en);

  function renderModalContent(modal, showConfirm = false) {
    const ar = current.lang === 'ar';
    const fonts = ar ? AR_FONTS : EN_FONTS;

    modal.innerHTML = `
      <div class="modal-box settings-modal-box" role="dialog" aria-modal="true" aria-labelledby="valhan-settings-title">
        <div class="saved-hub-header">
          <div>
            <span class="eyebrow"><i class="fa-solid fa-sliders" aria-hidden="true"></i> ${t('التخصيص والإعدادات', 'PERSONALIZATION')}</span>
            <h2 id="valhan-settings-title">${t('إعدادات المنصة', 'Platform Settings')}</h2>
          </div>
          <button type="button" class="modal-close" id="close-settings-modal" aria-label="${t('إغلاق الإعدادات', 'Close settings')}">×</button>
        </div>

        <div class="settings-body">
          <!-- A. Language -->
          <section class="settings-group" aria-labelledby="sg-lang">
            <div class="settings-group-head">
              <h3 id="sg-lang"><i class="fa-solid fa-language" aria-hidden="true"></i> ${t('اللغة', 'Language')}</h3>
            </div>
            <div class="settings-segmented" role="radiogroup" aria-label="${t('اختر اللغة', 'Select language')}">
              <button type="button" class="settings-option-btn" role="radio" aria-checked="${current.lang === 'ar'}" data-setting-lang="ar">العربية</button>
              <button type="button" class="settings-option-btn" role="radio" aria-checked="${current.lang === 'en'}" data-setting-lang="en">English</button>
            </div>
          </section>

          <!-- B. Appearance -->
          <section class="settings-group" aria-labelledby="sg-appearance">
            <div class="settings-group-head">
              <h3 id="sg-appearance"><i class="fa-solid fa-circle-half-stroke" aria-hidden="true"></i> ${t('المظهر', 'Appearance')}</h3>
            </div>
            <div class="settings-segmented" role="radiogroup" aria-label="${t('اختر المظهر', 'Select appearance')}">
              ${APPEARANCES.map(item => `
                <button type="button" class="settings-option-btn" role="radio" aria-checked="${current.appearance === item.id}" data-setting-appearance="${item.id}">
                  <i class="fa-solid ${item.icon}" aria-hidden="true"></i>
                  <span>${t(item.ar, item.en)}</span>
                </button>`).join('')}
            </div>
          </section>

          <!-- C. Primary Color -->
          <section class="settings-group" aria-labelledby="sg-accent">
            <div class="settings-group-head">
              <h3 id="sg-accent"><i class="fa-solid fa-palette" aria-hidden="true"></i> ${t('اللون الأساسي', 'Primary Color')}</h3>
              <span class="muted" style="font-size:.85rem">${t(ACCENTS.find(a => a.id === current.accent)?.ar || '', ACCENTS.find(a => a.id === current.accent)?.en || '')}</span>
            </div>
            <div class="color-swatch-group" role="radiogroup" aria-label="${t('اختر اللون الأساسي', 'Select primary color')}">
              ${ACCENTS.map(c => `
                <button type="button"
                  class="color-swatch-btn"
                  role="radio"
                  aria-checked="${current.accent === c.id}"
                  aria-label="${t(c.ar, c.en)}"
                  title="${t(c.ar, c.en)}"
                  data-color="${c.id}"
                  data-setting-accent="${c.id}"
                  style="--swatch-color:${c.hex};"></button>`).join('')}
            </div>
          </section>

          <!-- D. Font Family (Language-dependent) -->
          <section class="settings-group" aria-labelledby="sg-font">
            <div class="settings-group-head">
              <h3 id="sg-font"><i class="fa-solid fa-font" aria-hidden="true"></i> ${t('نوع الخط', 'Font Family')}</h3>
              <span class="muted" style="font-size:.82rem">${t('خطوط العربية فقط', 'English fonts only')}</span>
            </div>
            <div class="settings-segmented" role="radiogroup" aria-label="${t('اختر نوع الخط', 'Select font family')}">
              ${fonts.map(f => `
                <button type="button" class="settings-option-btn" role="radio" aria-checked="${current.font === f.id}" data-setting-font="${f.id}">
                  <span>${t(f.labelAr, f.labelEn)}</span>
                </button>`).join('')}
            </div>
          </section>

          <!-- E. Font Size -->
          <section class="settings-group" aria-labelledby="sg-size">
            <div class="settings-group-head">
              <h3 id="sg-size"><i class="fa-solid fa-text-height" aria-hidden="true"></i> ${t('حجم الخط', 'Font Size')}</h3>
            </div>
            <div class="settings-segmented" role="radiogroup" aria-label="${t('اختر حجم الخط', 'Select font size')}">
              ${SIZES.map(s => `
                <button type="button" class="settings-option-btn" role="radio" aria-checked="${current.fontSize === s.id}" data-setting-size="${s.id}">
                  <span>${t(s.ar, s.en)}</span>
                </button>`).join('')}
            </div>
          </section>

          <!-- F. Dashboard Quick Navigation -->
          <section class="settings-nav-card" aria-labelledby="sg-dashboard">
            <div>
              <strong id="sg-dashboard"><i class="fa-solid fa-gauge-high" aria-hidden="true"></i> ${t('لوحة التدريب والتحكم', 'Training Dashboard')}</strong>
              <p class="muted">${t('تتبّع جلساتك التدريبية، تقويمك، محفوظاتك، والنسخ الاحتياطي لبياناتك.', 'Track workout sessions, training calendar, saved items, and data backups.')}</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="settings-go-dashboard">
              <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              <span>${t('اذهب إلى لوحة التحكم', 'Go to Dashboard')}</span>
            </button>
          </section>

          <!-- G. Restore Default Settings -->
          <section class="settings-danger-zone" aria-labelledby="sg-reset">
            <div>
              <strong id="sg-reset">${t('إعادة ضبط التخصيص', 'Reset Personalization')}</strong>
              <p class="muted" style="margin:4px 0 0; font-size:.86rem;">
                ${t('لن يؤثر هذا على تمارينك المحفوظة أو خططك أو سجل تدريبك.', 'This will never delete your saved items, workout plans, or training history.')}
              </p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="settings-restore-btn">
              <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
              <span>${t('استعادة الإعدادات الافتراضية', 'Restore Default Settings')}</span>
            </button>
          </section>

          ${showConfirm ? `
            <div class="settings-confirm-bar" role="alertdialog" aria-labelledby="reset-confirm-title">
              <div>
                <strong id="reset-confirm-title">${t('تأكيد استعادة الإعدادات الافتراضية', 'Confirm Restore Default Settings')}</strong>
                <p style="margin:4px 0 0; font-size:.88rem;">
                  ${t('سيتم إرجاع اللغة والمظهر واللون الأساسي والخط وحجم الخط إلى الإعدادات الافتراضية فقط. ستبقى محفوظاتك وخططك كما هي.', 'Language, appearance, primary color, font family, and font size will be reset to defaults. Saved items and workout plans will remain untouched.')}
                </p>
              </div>
              <div class="settings-confirm-actions">
                <button type="button" class="btn btn-primary btn-sm" id="settings-confirm-reset">${t('نعم، استعادة الافتراضي', 'Yes, Restore Defaults')}</button>
                <button type="button" class="btn btn-quiet btn-sm" id="settings-cancel-reset">${t('إلغاء', 'Cancel')}</button>
              </div>
            </div>` : ''}
        </div>
      </div>`;
  }

  function openSettingsModal() {
    let modal = document.getElementById('valhan-settings-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'valhan-settings-modal';
      modal.className = 'modal saved-hub-modal';
      document.body.appendChild(modal);

      modal.addEventListener('click', e => {
        if (e.target === modal || e.target.closest('#close-settings-modal')) {
          modal.classList.remove('open');
          return;
        }
        const langBtn = e.target.closest('[data-setting-lang]');
        if (langBtn) {
          applySettings({ lang: langBtn.dataset.settingLang });
          renderModalContent(modal, false);
          return;
        }
        const appBtn = e.target.closest('[data-setting-appearance]');
        if (appBtn) {
          applySettings({ appearance: appBtn.dataset.settingAppearance });
          renderModalContent(modal, false);
          return;
        }
        const accBtn = e.target.closest('[data-setting-accent]');
        if (accBtn) {
          applySettings({ accent: accBtn.dataset.settingAccent });
          renderModalContent(modal, false);
          return;
        }
        const fontBtn = e.target.closest('[data-setting-font]');
        if (fontBtn) {
          applySettings({ font: fontBtn.dataset.settingFont });
          renderModalContent(modal, false);
          return;
        }
        const sizeBtn = e.target.closest('[data-setting-size]');
        if (sizeBtn) {
          applySettings({ fontSize: sizeBtn.dataset.settingSize });
          renderModalContent(modal, false);
          return;
        }
        if (e.target.closest('#settings-go-dashboard')) {
          modal.classList.remove('open');
          if (document.body.dataset.page === 'dashboard') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          const root = document.body.dataset.root || '.';
          const targetUrl = `${root}/pages/dashboard.html`;
          const reduced = typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          const overlay = document.getElementById('valhan-page-transition');
          if (!reduced && overlay) {
            try { sessionStorage.setItem('valhan-nav-transition', '1'); } catch {}
            overlay.classList.add('is-active');
            setTimeout(() => { window.location.href = targetUrl; }, 110);
          } else {
            window.location.href = targetUrl;
          }
          return;
        }
        if (e.target.closest('#settings-restore-btn')) {
          renderModalContent(modal, true);
          return;
        }
        if (e.target.closest('#settings-cancel-reset')) {
          renderModalContent(modal, false);
          return;
        }
        if (e.target.closest('#settings-confirm-reset')) {
          applySettings({ ...DEFAULTS });
          renderModalContent(modal, false);
          window.ValhanToast?.(t('تمت استعادة الإعدادات الافتراضية.', 'Default settings restored.'));
        }
      });

      modal.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          modal.classList.remove('open');
          return;
        }
        const swatch = e.target.closest('.color-swatch-btn');
        if (swatch && (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
          e.preventDefault();
          const all = [...modal.querySelectorAll('.color-swatch-btn')];
          const idx = all.indexOf(swatch);
          const dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1;
          const next = all[(idx + dir + all.length) % all.length];
          next?.focus();
          next?.click();
        }
      });
    }

    renderModalContent(modal, false);
    modal.classList.add('open');
    modal.querySelector('#close-settings-modal')?.focus();
  }

  function ensureHeaderSettingsButton() {
    const actions = document.querySelector('.head-actions');
    if (!actions || document.getElementById('header-settings-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'header-settings-btn';
    btn.className = 'icon-btn';
    btn.setAttribute('aria-label', t('الإعدادات', 'Settings'));
    btn.title = t('الإعدادات', 'Settings');
    btn.innerHTML = '<i class="fa-solid fa-sliders" aria-hidden="true"></i>';
    btn.addEventListener('click', openSettingsModal);

    const menuBtn = document.getElementById('menu-toggle');
    if (menuBtn) actions.insertBefore(btn, menuBtn);
    else actions.appendChild(btn);
  }

  // Listen to OS color scheme changes when appearance is "system"
  if (typeof window.matchMedia === 'function') {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onMqChange = () => {
      if (current.appearance === 'system') {
        applySettings({}, { persist: false, notify: true });
      }
    };
    mq.addEventListener?.('change', onMqChange);
  }

  window.ValhanSettings = {
    get: () => ({ ...current }),
    set: (patch) => applySettings(patch),
    reset: () => applySettings({ ...DEFAULTS }),
    open: openSettingsModal,
    resolveTheme: () => resolveTheme(current.appearance),
    DEFAULTS
  };

  document.addEventListener('DOMContentLoaded', () => {
    applySettings({}, { persist: false, notify: false });
    ensureHeaderSettingsButton();

    document.addEventListener('click', e => {
      if (e.target.closest('[data-open-settings]')) {
        e.preventDefault();
        openSettingsModal();
      }
    });
  });
})();
