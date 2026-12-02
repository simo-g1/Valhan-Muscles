(() => {
  'use strict';

  if (window.__valhanSavedHubLoaded) return;
  window.__valhanSavedHubLoaded = true;

  const ARTICLES_KEY = 'valhan-saved-articles-v1';
  const EXERCISES_KEY = 'valhan-saved-exercises-v1';

  const lang = () => window.ValhanLang?.() || document.documentElement.lang || 'ar';
  const t = (ar, en) => (lang() === 'ar' ? ar : en);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function readStore(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '{}');
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      window.dispatchEvent(new CustomEvent('valhan:saved-change', { detail: { key } }));
      return true;
    } catch {
      toast(t('تعذر الحفظ في المتصفح. تحقق من مساحة التخزين وإعدادات الخصوصية.', 'Could not save in browser storage. Check available space and privacy settings.'));
      return false;
    }
  }

  function toast(msg) {
    if (window.ValhanToast) {
      window.ValhanToast(msg);
      return;
    }
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._savedToastTimer);
    el._savedToastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function formatSlugFallback(slug) {
    return String(slug || '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase())
      .trim() || t('عنصر محفوظ', 'Saved item');
  }

  function resolveMuscleLabel(ex) {
    if (window.ValhanMuscleLabel) return window.ValhanMuscleLabel(ex);
    return String(ex?.muscle || ex?.legacy?.muscle || '');
  }

  function resolveEquipmentLabel(ex) {
    const raw = ex.equipmentId || ex.equipment || ex.legacy?.equipment || '';
    if (!raw) return '';
    const eqList = window.ValhanEquipment || [];
    const found = eqList.find(q => q.id === raw || q.key === raw || (q.name?.en || '').toLowerCase() === String(raw).toLowerCase());
    if (found) return lang() === 'ar' ? (found.name?.ar || found.ar || raw) : (found.name?.en || found.en || raw);
    return String(raw);
  }

  const FALLBACK_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="14" fill="#1a1a21"/><g fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"><line x1="34" y1="60" x2="86" y2="60"/><rect x="24" y="44" width="12" height="32" rx="4"/><rect x="84" y="44" width="12" height="32" rx="4"/></g></svg>'
  );

  function resolveExerciseImage(ex, root) {
    if (window.ValhanExerciseImage) {
      const url = window.ValhanExerciseImage(ex.id);
      if (url) return url;
    }
    if (ex.image) {
      const rel = ex.image.startsWith('exesice new/') ? encodeURI(ex.image) : `exercises/${ex.image}`;
      return `${root}/assets/images/${rel}`;
    }
    return window.ValhanExercisePlaceholder || FALLBACK_SVG;
  }

  const SavedHub = {
    getSavedArticles() {
      return readStore(ARTICLES_KEY);
    },
    isArticleSaved(slug) {
      return Boolean(readStore(ARTICLES_KEY)[slug]);
    },
    toggleArticle(slug) {
      if (typeof slug !== 'string' || !slug.trim()) {
        toast(t('تعذر حفظ المقال: معرّف المقال غير صالح.', 'Could not save article: invalid article ID.'));
        return false;
      }
      const data = readStore(ARTICLES_KEY);
      let isNowSaved = false;
      if (data[slug]) {
        delete data[slug];
      } else {
        data[slug] = { savedAt: Date.now() };
        isNowSaved = true;
      }
      if (!writeStore(ARTICLES_KEY, data)) return Boolean(!isNowSaved);
      toast(isNowSaved ? t('تم حفظ المقال بنجاح', 'Article saved successfully') : t('تمت إزالة المقال من المحفوظات', 'Article removed from saved'));
      SavedHub.updateUI();
      return isNowSaved;
    },

    getSavedExercises() {
      return readStore(EXERCISES_KEY);
    },
    isExerciseSaved(id) {
      return Boolean(readStore(EXERCISES_KEY)[id]);
    },
    toggleExercise(id) {
      if (typeof id !== 'string' || !id.trim()) {
        toast(t('تعذر حفظ التمرين: معرّف التمرين غير صالح.', 'Could not save exercise: invalid exercise ID.'));
        return false;
      }
      const data = readStore(EXERCISES_KEY);
      let isNowSaved = false;
      if (data[id]) {
        delete data[id];
      } else {
        data[id] = { savedAt: Date.now() };
        isNowSaved = true;
      }
      if (!writeStore(EXERCISES_KEY, data)) return Boolean(!isNowSaved);
      toast(isNowSaved ? t('تم حفظ التمرين بنجاح', 'Exercise saved successfully') : t('تمت إزالة التمرين من المحفوظات', 'Exercise removed from saved'));
      SavedHub.updateUI();
      return isNowSaved;
    },

    getCounts() {
      const articles = Object.keys(readStore(ARTICLES_KEY)).length;
      const exercises = Object.keys(readStore(EXERCISES_KEY)).length;
      return { articles, exercises, total: articles + exercises };
    },

    openDrawer(initialTab = 'articles') {
      let modal = document.getElementById('saved-hub-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'saved-hub-modal';
        modal.className = 'modal saved-hub-modal';
        document.body.appendChild(modal);
      }

      const counts = SavedHub.getCounts();
      const activeTab = initialTab === 'exercises' ? 'exercises' : 'articles';

      modal.innerHTML = `
        <div class="modal-box saved-hub-box" role="dialog" aria-modal="true" aria-labelledby="saved-hub-title">
          <div class="saved-hub-header">
            <div>
              <span class="eyebrow"><i class="fa-solid fa-bookmark" aria-hidden="true"></i> ${t('مكتبتك الشخصية', 'VALHAN SAVED')}</span>
              <h2 id="saved-hub-title">${t('المحتوى المحفوظ', 'Saved Content')} <span class="muted" style="font-size:.95rem;font-weight:600;">(${counts.total})</span></h2>
            </div>
            <button type="button" class="modal-close" id="close-saved-hub" aria-label="${t('إغلاق', 'Close')}">×</button>
          </div>

          <div class="saved-hub-toolbar">
            <div class="saved-hub-tabs" role="tablist">
              <button type="button" class="saved-tab ${activeTab === 'articles' ? 'active' : ''}" data-tab="articles" role="tab" aria-selected="${activeTab === 'articles'}">
                <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                <span>${t('المقالات', 'Articles')}</span>
                <span class="saved-count-pill" id="saved-articles-count">${counts.articles}</span>
              </button>
              <button type="button" class="saved-tab ${activeTab === 'exercises' ? 'active' : ''}" data-tab="exercises" role="tab" aria-selected="${activeTab === 'exercises'}">
                <i class="fa-solid fa-dumbbell" aria-hidden="true"></i>
                <span>${t('التمارين', 'Exercises')}</span>
                <span class="saved-count-pill" id="saved-exercises-count">${counts.exercises}</span>
              </button>
            </div>
            <div style="flex:1; min-width:190px; max-width:280px;">
              <input type="search" id="saved-hub-search" placeholder="${t('ابحث في المحفوظات...', 'Filter saved items...')}" aria-label="${t('ابحث في المحفوظات', 'Filter saved items')}">
            </div>
          </div>

          <div class="saved-hub-content" id="saved-hub-content"></div>
        </div>`;

      modal.classList.add('open');

      const renderTab = (tab, query = '') => {
        const currentTab = tab || modal.querySelector('.saved-tab.active')?.dataset.tab || 'articles';
        const q = (query || document.getElementById('saved-hub-search')?.value || '').trim().toLowerCase();

        modal.querySelectorAll('.saved-tab').forEach(b => {
          const isActive = b.dataset.tab === currentTab;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });

        const latestCounts = SavedHub.getCounts();
        const titleEl = document.getElementById('saved-hub-title');
        if (titleEl) {
          titleEl.innerHTML = `${t('المحتوى المحفوظ', 'Saved Content')} <span class="muted" style="font-size:.95rem;font-weight:600;">(${latestCounts.total})</span>`;
        }
        const artCountEl = document.getElementById('saved-articles-count');
        const exCountEl = document.getElementById('saved-exercises-count');
        if (artCountEl) artCountEl.textContent = latestCounts.articles;
        if (exCountEl) exCountEl.textContent = latestCounts.exercises;

        const content = document.getElementById('saved-hub-content');
        if (!content) return;
        const root = document.body.dataset.root || '.';

        if (currentTab === 'articles') {
          const savedData = SavedHub.getSavedArticles();
          const slugs = Object.keys(savedData).sort((a, b) => (savedData[b]?.savedAt || 0) - (savedData[a]?.savedAt || 0));
          const allArticles = window.ValhanArticles?.list || [];

          if (!slugs.length) {
            content.innerHTML = `
              <div class="saved-empty-state">
                <i class="fa-regular fa-bookmark" aria-hidden="true"></i>
                <h3>${t('لا توجد مقالات محفوظة بعد', 'No saved articles yet')}</h3>
                <p class="muted">${t('احفظ أي مقال من أكاديمية التدريب للوصول السريع إليه في أي وقت.', 'Bookmark articles from the Fitness Academy for quick access anytime.')}</p>
                <a class="btn btn-primary" href="${root}/pages/academy.html">${t('تصفح الأكاديمية', 'Browse Academy')}</a>
              </div>`;
            return;
          }

          const cards = slugs.map(slug => {
            const a = allArticles.find(item => item.slug === slug);
            const title = a ? (lang() === 'ar' ? a.title[0] : a.title[1]) : formatSlugFallback(slug);
            const intro = a ? (lang() === 'ar' ? a.intro[0] : a.intro[1]) : t('قد يكون هذا المقال غير متاح في الفهرس الحالي.', 'This article may not be available in the current index.');
            if (q && !title.toLowerCase().includes(q) && !intro.toLowerCase().includes(q)) return '';

            return `
              <article class="saved-item-card">
                <div class="saved-item-info">
                  ${a ? `<span class="tag" style="margin-bottom:8px;">${a.min} ${t('دقائق قراءة', 'min read')}</span>` : `<span class="tag" style="margin-bottom:8px;">${t('مقال', 'Article')}</span>`}
                  <h4><a href="${root}/pages/article.html?a=${encodeURIComponent(slug)}">${esc(title)}</a></h4>
                  <p class="saved-item-desc">${esc(intro)}</p>
                </div>
                <div class="saved-item-actions">
                  <a class="btn btn-outline btn-sm" href="${root}/pages/article.html?a=${encodeURIComponent(slug)}">
                    <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                    <span>${t('قراءة المقال', 'Read Article')}</span>
                  </a>
                  <button type="button" class="icon-btn remove-saved-btn" data-remove-article="${esc(slug)}" aria-label="${t('حذف من المحفوظات', 'Remove from saved')}" title="${t('حذف من المحفوظات', 'Remove from saved')}">
                    <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
                  </button>
                </div>
              </article>`;
          }).filter(Boolean);

          content.innerHTML = cards.length
            ? `<div class="saved-items-grid">${cards.join('')}</div>`
            : `<div class="saved-empty-state"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><h3>${t('لا توجد نتائج مطابقة', 'No matching articles')}</h3><p class="muted">${t('جرّب كلمة بحث مختلفة.', 'Try a different search term.')}</p></div>`;
        } else {
          const savedData = SavedHub.getSavedExercises();
          const ids = Object.keys(savedData).sort((a, b) => (savedData[b]?.savedAt || 0) - (savedData[a]?.savedAt || 0));
          const allExercises = window.ValhanExercises || [];

          if (!ids.length) {
            content.innerHTML = `
              <div class="saved-empty-state">
                <i class="fa-solid fa-dumbbell" aria-hidden="true"></i>
                <h3>${t('لا توجد تمارين محفوظة بعد', 'No saved exercises yet')}</h3>
                <p class="muted">${t('اضغط على زر الحفظ في أي تمرين داخل المكتبة لإضافته هنا.', 'Click the bookmark button on any exercise in the library to save it here.')}</p>
                <a class="btn btn-primary" href="${root}/pages/exercises.html">${t('تصفح مكتبة التمارين', 'Browse Exercises')}</a>
              </div>`;
            return;
          }

          const cards = ids.map(id => {
            const e = allExercises.find(item => item.id === id);
            const title = e
              ? (lang() === 'ar' ? (e.name?.ar || e.legacyName || e.name?.en) : (e.name?.en || e.legacyName || e.name?.ar))
              : formatSlugFallback(id);
            const muscle = e ? resolveMuscleLabel(e) : '';
            const equipment = e ? resolveEquipmentLabel(e) : '';
            if (q && !title.toLowerCase().includes(q) && !muscle.toLowerCase().includes(q) && !equipment.toLowerCase().includes(q)) return '';

            const img = e ? resolveExerciseImage(e, root) : FALLBACK_SVG;

            return `
              <article class="saved-item-card">
                <div class="saved-item-main">
                  <img class="saved-item-thumb" src="${esc(img)}" alt="${esc(title)}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'">
                  <div class="saved-item-info">
                    <h4><a href="${root}/pages/exercises.html?exercise=${encodeURIComponent(id)}">${esc(title)}</a></h4>
                    <div class="saved-item-tags">
                      ${muscle ? `<span class="tag">${esc(muscle)}</span>` : ''}
                      ${equipment ? `<span class="tag">${esc(equipment)}</span>` : ''}
                    </div>
                  </div>
                </div>
                <div class="saved-item-actions">
                  <a class="btn btn-outline btn-sm" href="${root}/pages/exercises.html?exercise=${encodeURIComponent(id)}">
                    <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    <span>${t('عرض التمرين', 'View Exercise')}</span>
                  </a>
                  <button type="button" class="icon-btn remove-saved-btn" data-remove-exercise="${esc(id)}" aria-label="${t('حذف من المحفوظات', 'Remove from saved')}" title="${t('حذف من المحفوظات', 'Remove from saved')}">
                    <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
                  </button>
                </div>
              </article>`;
          }).filter(Boolean);

          content.innerHTML = cards.length
            ? `<div class="saved-items-grid">${cards.join('')}</div>`
            : `<div class="saved-empty-state"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><h3>${t('لا توجد نتائج مطابقة', 'No matching exercises')}</h3><p class="muted">${t('جرّب كلمة بحث مختلفة.', 'Try a different search term.')}</p></div>`;
        }
      };

      renderTab(activeTab);
      modal._renderSavedTab = renderTab;

      const searchInput = document.getElementById('saved-hub-search');
      if (searchInput) {
        searchInput.addEventListener('input', () => renderTab(null, searchInput.value));
      }

      if (!modal.dataset.eventsBound) {
        modal.addEventListener('click', e => {
          if (e.target.closest('#close-saved-hub') || e.target === modal) {
            modal.classList.remove('open');
            return;
          }

          const tabBtn = e.target.closest('.saved-tab');
          if (tabBtn) {
            modal._renderSavedTab?.(tabBtn.dataset.tab);
            return;
          }

          const removeArticle = e.target.closest('[data-remove-article]');
          if (removeArticle) {
            SavedHub.toggleArticle(removeArticle.dataset.removeArticle);
            modal._renderSavedTab?.('articles');
            return;
          }

          const removeExercise = e.target.closest('[data-remove-exercise]');
          if (removeExercise) {
            SavedHub.toggleExercise(removeExercise.dataset.removeExercise);
            modal._renderSavedTab?.('exercises');
          }
        });

        document.addEventListener('keydown', e => {
          if (e.key === 'Escape' && modal.classList.contains('open')) {
            modal.classList.remove('open');
          }
        });

        modal.dataset.eventsBound = 'true';
      }
    },

    updateUI() {
      const savedArticles = SavedHub.getSavedArticles();
      document.querySelectorAll('[data-bookmark]').forEach(btn => {
        const slug = btn.dataset.bookmark;
        const isSaved = Boolean(savedArticles[slug]);
        btn.classList.toggle('is-saved', isSaved);
        btn.classList.toggle('active', isSaved);
        btn.setAttribute('aria-pressed', String(isSaved));
        btn.setAttribute('aria-label', isSaved ? t('إزالة من المحفوظات', 'Remove bookmark') : t('حفظ المقال', 'Save article'));
        const icon = btn.querySelector('i');
        if (icon) icon.className = `fa-${isSaved ? 'solid' : 'regular'} fa-bookmark`;
      });

      const savedExercises = SavedHub.getSavedExercises();
      document.querySelectorAll('[data-bookmark-exercise]').forEach(btn => {
        const id = btn.dataset.bookmarkExercise;
        const isSaved = Boolean(savedExercises[id]);
        btn.classList.toggle('is-saved', isSaved);
        btn.setAttribute('aria-pressed', String(isSaved));
        btn.setAttribute('aria-label', isSaved ? t('إزالة من المحفوظات', 'Remove bookmark') : t('حفظ التمرين', 'Save exercise'));
        const icon = btn.querySelector('i');
        if (icon) icon.className = `fa-${isSaved ? 'solid' : 'regular'} fa-bookmark`;
      });

      const hubBtn = document.getElementById('header-saved-btn');
      if (hubBtn) {
        const counts = SavedHub.getCounts();
        hubBtn.setAttribute('aria-label', t('المحتوى المحفوظ', 'Saved content'));
        hubBtn.title = t('المحتوى المحفوظ', 'Saved content');
        let badge = hubBtn.querySelector('.hub-count-badge');
        if (!badge) {
          badge = document.createElement('span');
          badge.className = 'hub-count-badge';
          hubBtn.appendChild(badge);
        }
        badge.textContent = counts.total;
        badge.hidden = counts.total === 0;
      }
    }
  };

  window.ValhanSavedHub = SavedHub;

  function ensureHeaderButton() {
    const actions = document.querySelector('.head-actions');
    if (!actions || document.getElementById('header-saved-btn')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'header-saved-btn';
    button.className = 'icon-btn header-saved-btn';
    button.dataset.openSaved = 'articles';
    button.setAttribute('aria-label', t('المحتوى المحفوظ', 'Saved content'));
    button.title = t('المحتوى المحفوظ', 'Saved content');
    button.innerHTML = '<i class="fa-regular fa-bookmark" aria-hidden="true"></i>';
    actions.insertBefore(button, actions.firstChild);
  }

  window.addEventListener('storage', event => {
    if (event.key !== ARTICLES_KEY && event.key !== EXERCISES_KEY) return;
    SavedHub.updateUI();
    const modal = document.getElementById('saved-hub-modal');
    if (modal?.classList.contains('open')) modal._renderSavedTab?.();
  });

  window.addEventListener('valhan:saved-change', event => {
    const key = event.detail?.key;
    if (key !== ARTICLES_KEY && key !== EXERCISES_KEY) return;
    SavedHub.updateUI();
    const modal = document.getElementById('saved-hub-modal');
    if (modal?.classList.contains('open')) modal._renderSavedTab?.();
  });

  window.addEventListener('valhan:lang-change', () => {
    SavedHub.updateUI();
    const modal = document.getElementById('saved-hub-modal');
    if (modal?.classList.contains('open')) {
      const active = modal.querySelector('.saved-tab.active')?.dataset.tab || 'articles';
      SavedHub.openDrawer(active);
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    ensureHeaderButton();
    SavedHub.updateUI();

    document.addEventListener('click', e => {
      const articleBtn = e.target.closest('[data-bookmark]');
      if (articleBtn) {
        e.preventDefault();
        e.stopPropagation();
        SavedHub.toggleArticle(articleBtn.dataset.bookmark);
      }

      const btn = e.target.closest('[data-bookmark-exercise]');
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        SavedHub.toggleExercise(btn.dataset.bookmarkExercise);
      }

      const hubTrigger = e.target.closest('[data-open-saved]');
      if (hubTrigger) {
        e.preventDefault();
        SavedHub.openDrawer(hubTrigger.dataset.openSaved || 'articles');
      }
    });
  });
})();
