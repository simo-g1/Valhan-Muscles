(() => {
  'use strict';

  const tutorialsHost = document.getElementById('help-tutorials-grid');
  const faqHost = document.getElementById('help-faq-list');
  const faqFiltersHost = document.getElementById('help-faq-filters');
  const faqSearchInput = document.getElementById('help-faq-search');
  if (!tutorialsHost && !faqHost) return;

  const lang = () => window.ValhanLang?.() || document.documentElement.lang || 'ar';
  const t = (ar, en) => (lang() === 'ar' ? ar : en);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const resolveHref = href => {
    const raw = String(href || '#');
    if (/^(https?:|mailto:|tel:|#)/i.test(raw)) return raw;
    const root = (document.body.dataset.root || '.').replace(/\/+$/, '');
    return raw.replace(/^\.\//, `${root}/`);
  };

  const FAQ_CATEGORIES = {
    all: { ar: 'الكل', en: 'All' },
    general: { ar: 'عام والاستخدام', en: 'General Usage' },
    data: { ar: 'الحفظ والنسخ الاحتياطي', en: 'Saving & Backups' },
    training: { ar: 'الخطط ومنشئ الجداول', en: 'Plans & Builder' },
    nutrition: { ar: 'السعرات والمعادلات (14+)', en: 'Calories & Equations' },
    ai: { ar: 'مساعد VALHAN AI', en: 'VALHAN AI' },
    coaching: { ar: 'التدريب أونلاين والفريق', en: 'Coaching & Team' },
    navigation: { ar: 'الأدوات والتخصيص', en: 'Tools & Settings' }
  };

  let activeFaqCat = 'all';
  let faqSearchQuery = '';
  let openFaqIds = new Set();

  function renderTutorials() {
    if (!tutorialsHost) return;
    const data = window.ValhanHelpCenter?.tutorials || [];
    const limit = Number(tutorialsHost.dataset.limit || 0);
    const items = limit > 0
      ? data.filter(item => item.featured).slice(0, limit)
      : data;

    tutorialsHost.innerHTML = items.map((item, idx) => {
      const ar = lang() === 'ar';
      const title = ar ? item.title.ar : item.title.en;
      const desc = ar ? item.desc.ar : item.desc.en;
      const steps = (ar ? item.steps?.ar : item.steps?.en) || [];
      const ctaLabel = ar ? item.cta?.ar : item.cta?.en;
      const hasVideo = Boolean(item.videoUrl && /^https?:\/\//i.test(item.videoUrl));

      const mediaMarkup = hasVideo
        ? `<div class="tutorial-media"><a class="tutorial-video-link" href="${esc(item.videoUrl)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-play" aria-hidden="true"></i><span>${t('تشغيل الشرح', 'Watch Tutorial')}</span></a></div>`
        : `<div class="tutorial-thumb-placeholder" aria-label="${esc(t('عنصر نائب جاهز للفيديو', 'Video placeholder ready'))}">
             <div class="tutorial-thumb-icon"><i class="fa-solid ${esc(item.icon || 'fa-circle-play')}" aria-hidden="true"></i></div>
             <div class="tutorial-thumb-meta">
               <span class="tutorial-soon-badge"><i class="fa-solid fa-film" aria-hidden="true"></i> ${esc(t('فيديو قادم قريباً', 'Video Coming Soon'))}</span>
               <small>${esc(t('مساحة مجهزة لرابط الفيديو المستقبلي', 'Structured slot ready for future video URL'))}</small>
             </div>
           </div>`;

      let actionMarkup = '';
      if (item.actionType === 'settings') {
        actionMarkup = `<button type="button" class="btn btn-outline btn-sm" data-open-settings="true"><span>${esc(ctaLabel || t('افتح الإعدادات', 'Open Settings'))}</span><i class="fa-solid fa-sliders" aria-hidden="true"></i></button>`;
      } else if (item.actionType === 'assistant') {
        actionMarkup = `<button type="button" class="btn btn-outline btn-sm" data-open-assistant="true"><span>${esc(ctaLabel || t('افتح المساعد', 'Open Assistant'))}</span><i class="fa-solid fa-robot" aria-hidden="true"></i></button>`;
      } else if (item.href) {
        actionMarkup = `<a class="btn btn-outline btn-sm" href="${esc(resolveHref(item.href))}"><span>${esc(ctaLabel || t('انتقل إلى الصفحة', 'Open Page'))}</span><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`;
      }

      return `
        <article class="card tutorial-card" data-tutorial-id="${esc(item.id)}">
          ${mediaMarkup}
          <div class="tutorial-body">
            <div class="tutorial-head-row">
              <span class="tag"><i class="fa-solid ${esc(item.icon || 'fa-play')}" aria-hidden="true"></i> ${String(idx + 1).padStart(2, '0')}</span>
            </div>
            <h3>${esc(title)}</h3>
            <p class="muted">${esc(desc)}</p>
            ${steps.length ? `<ul class="tutorial-steps">${steps.map(step => `<li>${esc(step)}</li>`).join('')}</ul>` : ''}
            <div class="tutorial-foot">${actionMarkup}</div>
          </div>
        </article>`;
    }).join('');
  }

  function renderFaqFilters() {
    if (!faqFiltersHost) return;
    faqFiltersHost.innerHTML = Object.entries(FAQ_CATEGORIES).map(([key, meta]) => `
      <button type="button" class="wn-filter-btn" data-faq-cat="${key}" aria-pressed="${activeFaqCat === key}">
        <span>${t(meta.ar, meta.en)}</span>
      </button>`).join('');
  }

  function renderFaqs() {
    if (!faqHost) return;
    const data = window.ValhanHelpCenter?.faqs || [];
    const limit = Number(faqHost.dataset.limit || 0);
    let items = limit > 0
      ? data.filter(item => item.featured).slice(0, limit)
      : data;

    if (!limit && activeFaqCat !== 'all') {
      items = items.filter(item => item.category === activeFaqCat);
    }

    if (!limit && faqSearchQuery) {
      const q = faqSearchQuery.toLowerCase();
      items = items.filter(item => {
        const catMeta = FAQ_CATEGORIES[item.category] || {};
        const haystack = `${item.id} ${item.q.ar} ${item.q.en} ${item.a.ar} ${item.a.en} ${catMeta.ar || ''} ${catMeta.en || ''}`.toLowerCase();
        return haystack.includes(q);
      });
    }

    if (!openFaqIds.size && items.length) {
      openFaqIds.add(items[0].id);
    }

    if (!items.length) {
      faqHost.innerHTML = `<div class="empty">${t('لا توجد أسئلة مطابقة لبحثك أو هذا التصنيف.', 'No FAQs match your search or selected category.')}</div>`;
      return;
    }

    faqHost.innerHTML = items.map(item => {
      const ar = lang() === 'ar';
      const isOpen = openFaqIds.has(item.id);
      const panelId = `faq-panel-${item.id}`;
      const btnId = `faq-btn-${item.id}`;
      return `
        <article class="faq-item${isOpen ? ' is-open' : ''}" id="faq-${esc(item.id)}" data-faq-id="${esc(item.id)}">
          <h3 class="faq-question">
            <button type="button" class="faq-trigger" id="${esc(btnId)}" aria-expanded="${isOpen}" aria-controls="${esc(panelId)}">
              <span>${esc(ar ? item.q.ar : item.q.en)}</span>
              <i class="fa-solid fa-chevron-down faq-chevron" aria-hidden="true"></i>
            </button>
          </h3>
          <div class="faq-panel" id="${esc(panelId)}" role="region" aria-labelledby="${esc(btnId)}" ${isOpen ? '' : 'hidden'}>
            <p>${esc(ar ? item.a.ar : item.a.en)}</p>
          </div>
        </article>`;
    }).join('');
  }

  function applyDeepLinkFaq() {
    if (!faqHost || Number(faqHost.dataset.limit || 0) > 0) return;
    const params = new URLSearchParams(window.location.search);
    let targetId = params.get('faq');
    if (!targetId && window.location.hash.startsWith('#faq-panel-')) {
      targetId = window.location.hash.replace('#faq-panel-', '');
    } else if (!targetId && window.location.hash.startsWith('#faq-') && window.location.hash !== '#faq-section') {
      targetId = window.location.hash.slice(1);
    }
    if (!targetId) return;

    const data = window.ValhanHelpCenter?.faqs || [];
    const match = data.find(item => item.id === targetId || item.id === `faq-${targetId}`);
    if (!match) return;

    activeFaqCat = 'all';
    faqSearchQuery = '';
    if (faqSearchInput) faqSearchInput.value = '';
    openFaqIds = new Set([match.id]);
    renderFaqFilters();
    renderFaqs();

    const el = faqHost.querySelector(`[data-faq-id="${CSS?.escape ? CSS.escape(match.id) : match.id}"]`);
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  function renderAll() {
    renderTutorials();
    renderFaqFilters();
    renderFaqs();
  }

  faqFiltersHost?.addEventListener('click', e => {
    const btn = e.target.closest('[data-faq-cat]');
    if (!btn) return;
    activeFaqCat = btn.dataset.faqCat;
    renderFaqFilters();
    renderFaqs();
  });

  faqSearchInput?.addEventListener('input', e => {
    faqSearchQuery = e.target.value.trim();
    if (faqSearchQuery) {
      const data = window.ValhanHelpCenter?.faqs || [];
      const firstMatch = data.find(item =>
        `${item.q.ar} ${item.q.en} ${item.a.ar} ${item.a.en}`.toLowerCase().includes(faqSearchQuery.toLowerCase())
      );
      if (firstMatch) openFaqIds.add(firstMatch.id);
    }
    renderFaqs();
  });

  faqHost?.addEventListener('click', e => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const item = trigger.closest('.faq-item');
    const id = item?.dataset.faqId;
    if (!id) return;
    const nextOpen = trigger.getAttribute('aria-expanded') !== 'true';
    if (nextOpen) openFaqIds.add(id);
    else openFaqIds.delete(id);
    trigger.setAttribute('aria-expanded', String(nextOpen));
    item.classList.toggle('is-open', nextOpen);
    const panel = document.getElementById(trigger.getAttribute('aria-controls'));
    if (panel) panel.hidden = !nextOpen;
  });

  faqHost?.addEventListener('keydown', e => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const triggers = [...faqHost.querySelectorAll('.faq-trigger')];
    const idx = triggers.indexOf(trigger);
    if (idx === -1) return;
    const next = triggers[(idx + (e.key === 'ArrowDown' ? 1 : -1) + triggers.length) % triggers.length];
    next?.focus();
  });

  tutorialsHost?.addEventListener('click', e => {
    if (e.target.closest('[data-open-assistant]')) {
      e.preventDefault();
      window.ValhanAssistant?.open?.();
    }
  });

  window.addEventListener('valhan:lang-change', renderAll);
  window.addEventListener('valhan:settings-change', renderAll);

  const boot = () => {
    renderAll();
    applyDeepLinkFaq();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
