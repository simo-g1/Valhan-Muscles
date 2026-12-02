(() => {
  'use strict';

  const root = document.body.dataset.root || '.';
  const exercises = window.ValhanExercises || [];
  const equipmentCatalog = window.ValhanEquipment || [];
  const t = window.ValhanT;
  const lang = () => window.ValhanLang?.() || 'ar';
  const ar = () => lang() === 'ar';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const exName = ex => window.ValhanExerciseName?.(ex) || (ar() ? ex?.name?.ar : ex?.name?.en) || ex?.legacyName || ex?.name?.en || '';
  const eqItemName = item => (ar() ? (item?.name?.ar || item?.name?.en || item?.id) : (item?.name?.en || item?.name?.ar || item?.id));
  const muscleName = ex => (window.ValhanMuscleLabel ? window.ValhanMuscleLabel(ex) : ex.muscle);
  const rawMuscleText = e => {
    const raw = String(e?.targetMuscle || e?.muscle || e?.legacy?.muscle || e?.muscles?.join(' ') || '');
    return window.ValhanMuscleLabel ? window.ValhanMuscleLabel(raw) : raw;
  };
  const rawEquipText = e => String(e?.equipment || e?.legacy?.equipment || '');

  const PLACEHOLDER_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">' +
    '<rect width="600" height="600" fill="#141518"/>' +
    '<rect x="24" y="24" width="552" height="552" rx="24" fill="none" stroke="#262830" stroke-width="2"/>' +
    '<g fill="none" stroke="#e63946" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">' +
    '<line x1="210" y1="300" x2="390" y2="300"/>' +
    '<rect x="176" y="245" width="34" height="110" rx="8"/>' +
    '<rect x="142" y="265" width="34" height="70" rx="6"/>' +
    '<rect x="390" y="245" width="34" height="110" rx="8"/>' +
    '<rect x="424" y="265" width="34" height="70" rx="6"/>' +
    '</g>' +
    '<text x="300" y="430" text-anchor="middle" fill="#9ca3af" font-family="sans-serif" font-size="22" font-weight="600">VALHAN MUSCLES</text>' +
    '</svg>'
  );

  const imageFor = id => {
    const img = exercises.find(item => item.id === id)?.image;
    if (!img) return PLACEHOLDER_SVG;
    const rel = img.startsWith('exesice new/') ? encodeURI(img) : `exercises/${img}`;
    return `${root}/assets/images/${rel}`;
  };
  window.ValhanExercisePlaceholder = PLACEHOLDER_SVG;
  window.ValhanExerciseImage = imageFor;

  const cardFor = exercise => {
    const saved = window.ValhanSavedHub?.isExerciseSaved(exercise.id) || false;
    return `
      <article class="card exercise-card reveal" data-exercise="${esc(exercise.id)}">
        <a class="exercise-card-link" href="?exercise=${encodeURIComponent(exercise.id)}">
          <img src="${imageFor(exercise.id)}" alt="${esc(exName(exercise))}" loading="lazy">
          <div class="body">
            <h3>${esc(exName(exercise))}</h3>
            <p>${esc(muscleName(exercise))} · ${esc(exercise.equipment)}</p>
            <span class="tag">${t('التفاصيل والفيديوهات ←', 'Details & videos →')}</span>
          </div>
        </a>
        <button type="button" class="bookmark-btn exercise-card-bookmark ${saved ? 'is-saved' : ''}" data-bookmark-exercise="${esc(exercise.id)}" aria-pressed="${saved}" aria-label="${t('حفظ التمرين', 'Save exercise')}">
          <i class="fa-${saved ? 'solid' : 'regular'} fa-bookmark" aria-hidden="true"></i>
        </button>
      </article>`;
  };

  const detailFor = exercise => {
    const query = encodeURIComponent(`${exName(exercise)} exercise tutorial`);
    const saved = window.ValhanSavedHub?.isExerciseSaved(exercise.id) || false;
    return `
      <section class="page-hero"><div class="container">
        <span class="eyebrow">EXERCISE GUIDE</span><h1>${esc(exName(exercise))}</h1>
        <p>${esc(muscleName(exercise))} · ${esc(exercise.equipment)}</p>
      </div></section>
      <section class="section"><div class="container detail-layout">
        <img class="detail-image" src="${imageFor(exercise.id)}" alt="${esc(exName(exercise))}">
        <div><span class="eyebrow">HOW TO PERFORM</span><h2>${esc(exName(exercise))}</h2>
          <div class="exercise-bookmark">
            <button type="button" class="btn btn-outline bookmark-btn ${saved ? 'is-saved' : ''}" data-bookmark-exercise="${esc(exercise.id)}" aria-pressed="${saved}" aria-label="${saved ? t('إزالة من المحفوظات', 'Remove bookmark') : t('حفظ التمرين', 'Save exercise')}">
              <i class="fa-${saved ? 'solid' : 'regular'} fa-bookmark" aria-hidden="true"></i>
            </button>
            <p>${t('حفظ التمرين', 'Save Exercise')}</p>
          </div>
          <p>${esc(ar() ? (exercise.instructions?.ar || exercise.how) : (exercise.instructions?.en || exercise.how))}</p>
          <div class="badge-row"><span class="tag">${esc(muscleName(exercise))}</span><span class="tag">${esc(exercise.equipment)}</span><span class="tag">${esc(exercise.target)}</span></div>
          <h3>${t('خطوات الأداء', 'Execution cues')}</h3>
          <ol>
            <li>${t('اضبط الجهاز أو وضع البداية بما يناسبك.', 'Set up the machine and starting position.')}</li>
            <li>${esc(ar() ? (exercise.instructions?.ar || exercise.how) : (exercise.instructions?.en || 'Move through a controlled range of motion.'))}</li>
            <li>${t('حافظ على التحكم في مرحلة الرجوع وتوقف إذا شعرت بألم.', 'Control the return and stop if you feel pain.')}</li>
          </ol>
          <div class="video-list"><h3>${t('فيديوهات توضيحية', 'Video tutorials')}</h3>
            <a class="video-link" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=${query}">▶ ${t('ابحث عن شرح التمرين على YouTube', 'Find exercise demonstrations on YouTube')}</a>
            <a class="video-link" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=${encodeURIComponent(`${exName(exercise)} form mistakes`)}">▶ ${t('الأخطاء الشائعة وطريقة الأداء الصحيحة', 'Common mistakes and proper form')}</a>
          </div>
          <p class="muted" style="margin-top:14px;font-size:.82rem">${t('روابط البحث تفتح نتائج فيديوهات حديثة؛ اختر شرحًا من مدرب موثوق.', 'Search links open current video results; choose instruction from a qualified source.')}</p>
          ${exercise.primaryMuscles?.length ? `<a class="btn btn-outline" href="${root}/pages/anatomy.html?muscle=${encodeURIComponent(exercise.primaryMuscles[0])}">${t('استكشف العضلة تشريحيًا', 'Explore muscle anatomy')}</a>` : ''}
          <a class="btn btn-outline" href="${root}/pages/exercises.html">${t('العودة إلى مكتبة التمارين', 'Back to Exercise Library')}</a>
        </div>
      </div></section>`;
  };

  function populateFilters(select, values, isMuscle = false) {
    const first = select.querySelector('option[value="all"]');
    select.innerHTML = '';
    if (first) select.appendChild(first);
    const unique = [...new Set(values)].sort((a, b) => a.localeCompare(b));
    select.insertAdjacentHTML('beforeend', unique.map(value => {
      const text = isMuscle && window.ValhanMuscleLabel ? window.ValhanMuscleLabel(value) : value;
      return `<option value="${esc(value)}">${esc(text)}</option>`;
    }).join(''));
  }

  function initExerciseTools() {
    const compareOne = document.getElementById('compare-one');
    const compareTwo = document.getElementById('compare-two');
    const compareRun = document.getElementById('compare-run');
    const compareResult = document.getElementById('compare-result');
    const altSelect = document.getElementById('alternative-select');
    const altResult = document.getElementById('alternative-result');
    const equipSelect = document.getElementById('equipment-select');
    const equipResult = document.getElementById('equipment-result');
    const tabsHost = document.getElementById('tools-tabs');

    if (!compareOne || !compareTwo || !altSelect || !equipSelect) return;

    const exOptionsHtml = () => exercises.map(e => `<option value="${esc(e.id)}">${esc(exName(e))}</option>`).join('');
    const equipOptionsHtml = () => equipmentCatalog.map(x => `<option value="${esc(x.id)}">${esc(eqItemName(x))}</option>`).join('');

    const fillSelects = (preserveValues = false) => {
      const prev1 = preserveValues ? compareOne.value : '';
      const prev2 = preserveValues ? compareTwo.value : '';
      const prevAlt = preserveValues ? altSelect.value : '';
      const prevEq = preserveValues ? equipSelect.value : '';

      const html = exOptionsHtml();
      compareOne.innerHTML = html;
      compareTwo.innerHTML = html;
      altSelect.innerHTML = html;
      equipSelect.innerHTML = equipOptionsHtml();

      if (prev1) compareOne.value = prev1;
      if (prev2) compareTwo.value = prev2;
      else if (exercises.length > 1) compareTwo.selectedIndex = 1;
      if (prevAlt) altSelect.value = prevAlt;
      if (prevEq) equipSelect.value = prevEq;
    };

    const renderCompare = () => {
      const a = exercises.find(x => x.id === compareOne.value);
      const b = exercises.find(x => x.id === compareTwo.value);
      if (!a || !b || !compareResult) return;
      const rows = [
        [t('العضلة المستهدفة', 'Target muscle'), rawMuscleText(a), rawMuscleText(b)],
        [t('المعدات', 'Equipment'), rawEquipText(a) || '—', rawEquipText(b) || '—'],
        [t('نمط الحركة', 'Movement pattern'), a.movementPattern || a.pattern || '—', b.movementPattern || b.pattern || '—'],
        [t('المستوى', 'Difficulty'), a.difficulty || '—', b.difficulty || '—']
      ];
      compareResult.innerHTML = `
        <div class="tools-compare-grid">
          ${rows.map(r => `
            <div class="tools-compare-cell">
              <h4>${esc(r[0])}</h4>
              <p><strong>1:</strong> ${esc(r[1])}</p>
              <p><strong>2:</strong> ${esc(r[2])}</p>
            </div>`).join('')}
        </div>`;
    };

    const renderAlternatives = () => {
      const chosen = exercises.find(x => x.id === altSelect.value);
      if (!chosen || !altResult) return;
      const key = rawMuscleText(chosen).toLowerCase();
      const pattern = (chosen.movementPattern || chosen.pattern || '').toLowerCase();
      const picks = exercises.filter(x =>
        x.id !== chosen.id &&
        ((key && rawMuscleText(x).toLowerCase() === key) || (pattern && (x.movementPattern || x.pattern || '').toLowerCase() === pattern))
      ).slice(0, 6);
      altResult.innerHTML = picks.length
        ? picks.map(x => `
            <div class="tools-result-item">
              <div>
                <strong><a href="?exercise=${encodeURIComponent(x.id)}">${esc(exName(x))}</a></strong>
                <p>${esc(rawMuscleText(x))} · ${esc(rawEquipText(x))}</p>
              </div>
              <span class="tag">${t('تشابه بيانات', 'Data overlap')}</span>
            </div>`).join('')
        : `<div class="vc-empty">${t('لا توجد اقتراحات كافية في البيانات الحالية.', 'Not enough matching data for suggestions.')}</div>`;
    };

    const renderEquipment = () => {
      const item = equipmentCatalog.find(x => x.id === equipSelect.value);
      if (!item || !equipResult) return;
      const q = eqItemName(item).toLowerCase();
      const enQ = (item.name?.en || '').toLowerCase();
      const id = item.id;
      const matches = exercises.filter(x => {
        const eq = rawEquipText(x).toLowerCase();
        const opts = x.equipmentOptions || [];
        return opts.includes(id) || eq.includes(q) || (enQ && eq.includes(enQ)) || eq.includes(id.replaceAll('-', ' ')) || eq === id;
      });
      equipResult.innerHTML = matches.length
        ? matches.map(x => `
            <div class="tools-result-item">
              <strong><a href="?exercise=${encodeURIComponent(x.id)}">${esc(exName(x))}</a></strong>
              <span class="tag">${esc(rawMuscleText(x))}</span>
            </div>`).join('')
        : `<div class="vc-empty">${t('لا توجد تمارين مرتبطة بهذه المعدة في البيانات الحالية.', 'No exercises are currently mapped to this equipment.')}</div>`;
    };

    const gridHost = document.querySelector('#exercise-tools .tools-panel-grid');
    const activateTab = (tabName = 'all') => {
      if (tabsHost) {
        tabsHost.querySelectorAll('[data-tool-tab]').forEach(btn => {
          btn.setAttribute('aria-pressed', String(btn.dataset.toolTab === tabName));
        });
      }
      gridHost?.classList.toggle('is-single-tool', tabName !== 'all');
      document.querySelectorAll('[data-tool-panel]').forEach(panel => {
        panel.hidden = tabName !== 'all' && panel.dataset.toolPanel !== tabName;
      });
    };

    if (tabsHost) {
      tabsHost.addEventListener('click', event => {
        const btn = event.target.closest('[data-tool-tab]');
        if (!btn) return;
        activateTab(btn.dataset.toolTab);
      });
    }

    const hashTabMap = {
      '#compare-panel': 'compare',
      '#alternatives-panel': 'alternatives',
      '#equipment-panel': 'equipment'
    };
    const paramTool = new URLSearchParams(location.search).get('tool');
    if (paramTool && ['compare', 'alternatives', 'equipment'].includes(paramTool)) {
      activateTab(paramTool);
    } else if (hashTabMap[location.hash]) {
      activateTab(hashTabMap[location.hash]);
    }

    fillSelects(false);
    renderCompare();
    renderAlternatives();
    renderEquipment();

    compareRun?.addEventListener('click', renderCompare);
    compareOne.addEventListener('change', renderCompare);
    compareTwo.addEventListener('change', renderCompare);
    altSelect.addEventListener('change', renderAlternatives);
    equipSelect.addEventListener('change', renderEquipment);

    window.addEventListener('valhan:lang-change', () => {
      fillSelects(true);
      renderCompare();
      renderAlternatives();
      renderEquipment();
    });
  }

  function init() {
    if (document.body.dataset.page !== 'exercises') return;
    const library = document.getElementById('exercise-library');
    const detail = document.getElementById('exercise-detail');
    const grid = document.getElementById('exercise-grid');
    const search = document.getElementById('ex-search');
    const muscle = document.getElementById('ex-muscle');
    const equipment = document.getElementById('ex-equipment');
    const empty = document.getElementById('ex-empty');
    if (!library || !detail || !grid || !search || !muscle || !equipment || !empty) return;

    populateFilters(muscle, exercises.map(item => item.muscle), true);
    populateFilters(equipment, exercises.map(item => item.equipment), false);

    const params = new URLSearchParams(location.search);
    const selected = params.get('exercise');
    if (selected) {
      const exercise = exercises.find(item => item.id === selected);
      if (exercise) {
        library.hidden = true;
        detail.hidden = false;
        detail.innerHTML = detailFor(exercise);
        document.title = `${exName(exercise)} | VALHAN MUSCLES`;
        window.ValhanSavedHub?.updateUI();
        window.addEventListener('valhan:lang-change', () => {
          detail.innerHTML = detailFor(exercise);
          window.ValhanSavedHub?.updateUI();
        });
        return;
      }
    }

    const draw = () => {
      const query = search.value.trim().toLowerCase();
      const filtered = exercises.filter(item =>
        (exName(item).toLowerCase().includes(query) || item.legacyName.toLowerCase().includes(query) || item.muscle.toLowerCase().includes(query) || muscleName(item).toLowerCase().includes(query)) &&
        (muscle.value === 'all' || item.muscle === muscle.value) &&
        (equipment.value === 'all' || item.equipment === equipment.value)
      );
      grid.innerHTML = filtered.map(cardFor).join('');
      empty.hidden = filtered.length > 0;
      window.ValhanReveal?.();
      window.ValhanSavedHub?.updateUI();
    };

    [search, muscle, equipment].forEach(control => control.addEventListener('input', draw));
    window.addEventListener('valhan:lang-change', () => {
      const prevM = muscle.value;
      const prevE = equipment.value;
      populateFilters(muscle, exercises.map(item => item.muscle), true);
      populateFilters(equipment, exercises.map(item => item.equipment), false);
      muscle.value = prevM;
      equipment.value = prevE;
      draw();
    });
    draw();
    initExerciseTools();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
