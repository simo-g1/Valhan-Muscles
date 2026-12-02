(() => {
  'use strict';

  const host = document.getElementById('whats-new-feed');
  const filtersHost = document.getElementById('whats-new-filters');
  if (!host) return;

  const lang = () => window.ValhanLang?.() || document.documentElement.lang || 'ar';
  const t = (ar, en) => (lang() === 'ar' ? ar : en);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const CATEGORIES = {
    all: { ar: 'الكل', en: 'All', icon: 'fa-sparkles' },
    features: { ar: 'ميزات جديدة', en: 'Features', icon: 'fa-wand-magic-sparkles' },
    tools: { ar: 'أدوات', en: 'Tools', icon: 'fa-screwdriver-wrench' },
    articles: { ar: 'مقالات', en: 'Articles', icon: 'fa-book-open' },
    exercises: { ar: 'تمارين', en: 'Exercises', icon: 'fa-dumbbell' },
    improvements: { ar: 'تحسينات', en: 'Improvements', icon: 'fa-arrow-trend-up' },
    fixes: { ar: 'إصلاحات', en: 'Bug Fixes', icon: 'fa-shield-halved' }
  };

  let activeCat = 'all';

  function renderFilters() {
    if (!filtersHost) return;
    filtersHost.innerHTML = Object.entries(CATEGORIES).map(([key, meta]) => `
      <button type="button" class="wn-filter-btn" data-wn-cat="${key}" aria-pressed="${activeCat === key}">
        <span>${t(meta.ar, meta.en)}</span>
      </button>`).join('');
  }

  function renderFeed() {
    const items = window.ValhanWhatsNew || [];
    const filtered = activeCat === 'all' ? items : items.filter(x => x.category === activeCat);

    if (!filtered.length) {
      host.innerHTML = `<div class="empty" style="grid-column:1/-1;">${t('لا توجد تحديثات في هذا التصنيف حالياً.', 'No updates in this category yet.')}</div>`;
      return;
    }

    host.innerHTML = filtered.map(item => {
      const cat = CATEGORIES[item.category] || CATEGORIES.features;
      const title = lang() === 'ar' ? item.title.ar : item.title.en;
      const desc = lang() === 'ar' ? item.desc.ar : item.desc.en;
      const actionLabel = t(item.action.labelAr, item.action.labelEn);

      let actionHtml = '';
      if (item.action.type === 'settings') {
        actionHtml = `<button type="button" class="btn btn-outline btn-sm" data-open-settings="true"><span>${esc(actionLabel)}</span><i class="fa-solid fa-sliders" aria-hidden="true"></i></button>`;
      } else if (item.action.type === 'saved') {
        actionHtml = `<button type="button" class="btn btn-outline btn-sm" data-open-saved="articles"><span>${esc(actionLabel)}</span><i class="fa-regular fa-bookmark" aria-hidden="true"></i></button>`;
      } else {
        actionHtml = `<a class="btn btn-outline btn-sm" href="${esc(item.action.href)}"><span>${esc(actionLabel)}</span><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`;
      }

      return `
        <article class="card wn-card">
          <div class="wn-card-meta">
            <span class="tag"><i class="fa-solid ${cat.icon}" aria-hidden="true"></i> ${esc(t(cat.ar, cat.en))}</span>
            <time datetime="${esc(item.date)}">${esc(item.date)}</time>
          </div>
          <h3>${esc(title)}</h3>
          <p class="muted">${esc(desc)}</p>
          <div class="wn-card-action">${actionHtml}</div>
        </article>`;
    }).join('');
  }

  filtersHost?.addEventListener('click', e => {
    const btn = e.target.closest('[data-wn-cat]');
    if (!btn) return;
    activeCat = btn.dataset.wnCat;
    renderFilters();
    renderFeed();
  });

  window.addEventListener('valhan:lang-change', () => {
    renderFilters();
    renderFeed();
  });

  document.addEventListener('DOMContentLoaded', () => {
    renderFilters();
    renderFeed();
  });
})();
