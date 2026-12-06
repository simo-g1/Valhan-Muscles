(() => {
  'use strict';

  if (document.body.dataset.page !== 'nutrition') return;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const lang = () => window.ValhanLang?.() || document.documentElement.lang || 'ar';
  const ar = () => lang() === 'ar';
  const tr = (a, e) => (ar() ? a : e);
  const root = document.body.dataset.root || '..';

  const Eq = window.ValhanCalorieEquations;
  const ACTIVITY_OPTIONS = [
    { value: '1.2', ar: 'خامل (حركة يومية محدودة)', en: 'Sedentary (minimal daily movement)' },
    { value: '1.375', ar: 'نشاط خفيف (1–3 أيام أسبوعيًا)', en: 'Lightly active (1–3 days/week)' },
    { value: '1.55', ar: 'نشاط متوسط (3–5 أيام أسبوعيًا)', en: 'Moderately active (3–5 days/week)' },
    { value: '1.725', ar: 'نشاط عالٍ (6–7 أيام أسبوعيًا)', en: 'Very active (6–7 days/week)' },
    { value: '1.9', ar: 'نشاط مرتفع جدًا (مجهود بدني يومي مكثف)', en: 'Extra active (intense daily physical effort)' }
  ];

  const NUTRITION_TOPICS = [
    {
      id: 'balanced-eating',
      icon: 'fa-plate-wheat',
      titleAr: 'التغذية المتوازنة',
      titleEn: 'Balanced Eating',
      summaryAr: 'النمط المتوازن قد يشمل الخضراوات والفواكه والحبوب ومصادر البروتين ومنتجات الألبان أو بدائلها والسوائل الكافية. الاحتياجات تختلف بين الأشخاص.',
      summaryEn: 'A varied pattern can include vegetables, fruits, grains, protein foods, dairy or fortified alternatives, and adequate fluids. Individual needs vary.',
      pointsAr: [
        'التنوع الغذائي أهم من التركيز على عنصر واحد فقط.',
        'توزيع الوجبات بانتظام يدعم الطاقة والتركيز خلال اليوم والتدريب.',
        'المرونة والاستدامة على المدى الطويل أفضل من القيود الصارمة.'
      ],
      pointsEn: [
        'Dietary variety matters more than focusing on a single isolated food.',
        'Regular meal timing supports daily energy and training focus.',
        'Long-term flexibility and sustainability outperform strict rules.'
      ]
    },
    {
      id: 'protein',
      icon: 'fa-egg',
      titleAr: 'البروتين وبناء الأنسجة',
      titleEn: 'Protein & Tissue Repair',
      summaryAr: 'يساهم البروتين في صيانة الأنسجة وإصلاحها. من مصادره البقول والبيض ومنتجات الألبان والأسماك واللحوم.',
      summaryEn: 'Protein supports tissue maintenance and repair. Food sources include beans, lentils, eggs, dairy, fish, poultry, and meat.',
      pointsAr: [
        'تضمين مصدر بروتين في كل وجبة رئيسية يدعم الاستشفاء العضلي.',
        'التنويع بين المصادر الحيوانية والنباتية يغني النظام بالمعادن والألياف.',
        'الغذاء الكامل هو الأساس قبل التفكير في أي مكملات.'
      ],
      pointsEn: [
        'Including a protein source at main meals supports muscle recovery.',
        'Mixing plant and animal protein sources provides broader micronutrients.',
        'Whole foods form the foundation before considering any supplements.'
      ]
    },
    {
      id: 'hydration',
      icon: 'fa-droplet',
      titleAr: 'الترطيب والسوائل',
      titleEn: 'Hydration & Fluids',
      summaryAr: 'احرص على شرب السوائل بانتظام خلال اليوم؛ وقد تزيد الحاجة مع الحرارة والنشاط والظروف الفردية.',
      summaryEn: 'Drink fluids regularly throughout the day; needs rise with heat, training duration, and individual circumstances.',
      pointsAr: [
        'لا تنتظر الشعور الشديد بالعطش قبل شرب الماء.',
        'تزداد الحاجة للسوائل قبل وأثناء وبعد الحصص التدريبية في الأجواء الدافئة.',
        'لون البول الفاتح علامة بسيطة تدل غالبًا على ترطيب جيد.'
      ],
      pointsEn: [
        'Avoid waiting until strong thirst sets in before drinking water.',
        'Fluid needs rise around training sessions, especially in warm weather.',
        'Pale urine is a simple everyday sign that hydration is generally adequate.'
      ]
    },
    {
      id: 'recovery',
      icon: 'fa-moon',
      titleAr: 'النوم والاستشفاء',
      titleEn: 'Sleep & Recovery',
      summaryAr: 'النوم وأيام الراحة والغذاء الكافي وتنظيم الحمل التدريبي عوامل تساعد على الاستشفاء.',
      summaryEn: 'Sleep, rest days, sufficient food intake, and manageable training loads all work together to support recovery.',
      pointsAr: [
        'النوم الجيد ينظم إشارات الجوع والشبع والطاقة التدريبية.',
        'التدريب المكثف بدون غذاء كافٍ أو راحة يبطئ التطور البدني.',
        'للمراهقين في سن 14–17 عامًا، النوم والغذاء المتوازن أساسيان للنمو الطبيعي.'
      ],
      pointsEn: [
        'Consistent sleep helps regulate energy levels, hunger cues, and recovery.',
        'Hard training without adequate food or rest slows physical adaptation.',
        'For teens aged 14–17, sleep and sufficient balanced food are vital for healthy growth.'
      ]
    }
  ];

  let selectedEquation = Eq ? Eq.loadPreferredEquation() : 'mifflin';
  let lastCalculation = null;
  let hasSubmitted = false;

  function syncSelectLabels() {
    const sexSelect = $('#energy-sex');
    if (sexSelect) {
      const current = sexSelect.value;
      sexSelect.innerHTML = `
        <option value="male">${tr('ذكر', 'Male')}</option>
        <option value="female">${tr('أنثى', 'Female')}</option>`;
      sexSelect.value = current || 'male';
    }

    const actSelect = $('#energy-activity');
    if (actSelect) {
      const current = actSelect.value;
      actSelect.innerHTML = ACTIVITY_OPTIONS.map(opt =>
        `<option value="${opt.value}">${tr(opt.ar, opt.en)}</option>`
      ).join('');
      actSelect.value = current || '1.55';
    }
  }

  function renderEquationSelector() {
    const host = $('#energy-equation-options');
    if (!host || !Eq) return;

    host.innerHTML = Eq.EQUATIONS.map(eq => {
      const selected = eq.id === selectedEquation;
      return `
        <label class="ve-eq-option${selected ? ' is-selected' : ''}" data-eq-card="${eq.id}">
          <input type="radio" name="energy-equation" value="${eq.id}" ${selected ? 'checked' : ''}>
          <div class="ve-eq-option-head">
            <span class="ve-eq-option-title">${tr(eq.nameAr, eq.nameEn)}</span>
            <span class="ve-eq-badge${eq.recommended ? ' is-primary' : ''}">${tr(eq.badgeAr, eq.badgeEn)}</span>
          </div>
          <p class="ve-eq-option-desc">${tr(eq.bestForAr, eq.bestForEn)}</p>
        </label>`;
    }).join('');

    syncBodyFatField();
    syncEquationDetails();
  }

  function syncBodyFatField() {
    const wrap = $('#energy-bodyfat-wrap');
    const input = $('#energy-bodyfat');
    if (!wrap || !input) return;

    const isKatch = selectedEquation === 'katch';
    wrap.hidden = !isKatch;
    input.required = isKatch;
    input.disabled = !isKatch;

    const sexWrap = $('#energy-sex-wrap');
    const sexSelect = $('#energy-sex');
    if (sexWrap && sexSelect) {
      sexWrap.style.opacity = isKatch ? '0.68' : '';
      sexSelect.setAttribute('aria-disabled', String(isKatch));
    }
  }

  function syncEquationDetails() {
    const noteEl = $('#energy-equation-note');
    if (!noteEl || !Eq) return;
    const meta = Eq.getEquationMeta(selectedEquation);
    noteEl.textContent = `${tr(meta.summaryAr, meta.summaryEn)} ${tr(
      'يُضرب ناتج BMR في معامل النشاط للحصول على تقدير TDEE، وتبقى النتائج مرجعية تعليمية قابلة للاختلاف الفردي.',
      'Your BMR is multiplied by your activity factor to approximate TDEE; all results remain educational reference estimates.'
    )}`;
  }

  function renderEducation() {
    const host = $('#nutrition-content');
    if (!host) return;
    host.innerHTML = `
      <div class="grid nutrition-grid">
        ${NUTRITION_TOPICS.map((topic, idx) => `
          <article class="vc-panel" style="display:flex; flex-direction:column; gap:12px;">
            <div class="vc-panel-head" style="margin-bottom:4px;">
              <div>
                <span class="eyebrow">0${idx + 1} · NUTRITION</span>
                <h3 style="margin:6px 0 0; font-size:1.15rem;">${tr(topic.titleAr, topic.titleEn)}</h3>
              </div>
              <span class="vc-icon"><i class="fa-solid ${topic.icon}" aria-hidden="true"></i></span>
            </div>
            <p class="muted" style="margin:0; line-height:1.7;">${tr(topic.summaryAr, topic.summaryEn)}</p>
            <ul style="margin:4px 0 0; padding-inline-start:18px; display:grid; gap:6px; color:var(--muted); font-size:.9rem;">
              ${(ar() ? topic.pointsAr : topic.pointsEn).map(pt => `<li>${pt}</li>`).join('')}
            </ul>
          </article>
        `).join('')}
      </div>
      <div class="vc-notice" style="margin-top:20px;">
        <strong>${tr('ملاحظة تثقيفية مهمة', 'Important Educational Note')}</strong>
        <p>${tr(
          'هذا المحتوى تثقيفي عام حول مبادئ التغذية والطاقة، ولا يُعد بديلًا عن استشارة طبيب أو أخصائي تغذية مؤهل عند وجود حالة صحية أو احتياجات نمو خاصة.',
          'This content provides general nutrition and energy education and is not a substitute for advice from a qualified physician or registered dietitian.'
        )}</p>
        <div class="actions" style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
          <a class="btn btn-outline btn-sm" href="${root}/pages/calorie-equations.html">${tr('تعرّف على جميع المعادلات', 'Learn About All Equations')}</a>
          <a class="btn btn-outline btn-sm" href="${root}/pages/article.html?a=bmr-tdee">${tr('اقرأ مقال BMR و TDEE', 'Read BMR & TDEE Article')}</a>
          <a class="btn btn-outline btn-sm" href="${root}/pages/article.html?a=macronutrients">${tr('دليل العناصر الغذائية', 'Macronutrients Guide')}</a>
          <a class="btn btn-outline btn-sm" href="${root}/pages/academy.html#glossary-section">${tr('قاموس اللياقة البدنية', 'Fitness Glossary')}</a>
        </div>
      </div>`;
  }

  function renderCalculationResult() {
    const result = $('#energy-result');
    if (!result || !lastCalculation) return;

    const { status, age, bmrRounded, tdeeRounded, leanBodyMassKg, equationMeta } = lastCalculation;
    result.hidden = false;

    if (status === 'under14') {
      result.innerHTML = `
        <strong>${tr('العمر خارج النطاق المتاح للحاسبة', 'Age below calculator minimum')}</strong>
        <p>${tr(
          'تبدأ هذه الأداة التثقيفية من عمر 14 عامًا فأكثر. إذا كان عمرك أقل من 14 سنة، اعتمد على الأكل المتنوع المتوازن وتوجيه الوالدين أو المختص الطبي.',
          'This educational tool starts at age 14+. If you are under 14, focus on varied balanced meals with guidance from parents or a healthcare professional.'
        )}</p>`;
      return;
    }

    if (status === 'missing_body_fat') {
      result.innerHTML = `
        <strong>${tr('نسبة الدهون مطلوبة لمعادلة Katch–McArdle', 'Body Fat % Required for Katch–McArdle')}</strong>
        <p>${tr(
          'أدخل نسبة دهون الجسم (بين 3% و70%) لحساب الكتلة الخالية من الدهون، أو اختر معادلة Mifflin–St Jeor الموصى بها إذا لم تكن تعرف نسبة الدهون.',
          'Enter your body-fat percentage (3%–70%) so Lean Body Mass can be calculated, or choose the recommended Mifflin–St Jeor equation if unknown.'
        )}</p>`;
      return;
    }

    if (status === 'invalid_body_fat') {
      result.innerHTML = `
        <strong>${tr('يرجى مراجعة نسبة الدهون المدخلة', 'Please review entered body fat %')}</strong>
        <p>${tr(
          'أدخل نسبة دهون واقعية بين 3% و70% لمعادلة Katch–McArdle.',
          'Please enter a realistic body-fat percentage between 3% and 70% for Katch–McArdle.'
        )}</p>`;
      return;
    }

    if (status === 'invalid') {
      result.innerHTML = `
        <strong>${tr('يرجى مراجعة القيم المدخلة', 'Please review entered values')}</strong>
        <p>${tr(
          'تأكد من إدخال عمر بين 14 و100 سنة، ووزن بين 30 و300 كجم، وطول بين 120 و230 سم.',
          'Make sure age is between 14 and 100, weight between 30 and 300 kg, and height between 120 and 230 cm.'
        )}</p>`;
      return;
    }

    const eqName = equationMeta ? tr(equationMeta.nameAr, equationMeta.nameEn) : 'Mifflin–St Jeor';
    const lbmRow = Number.isFinite(leanBodyMassKg)
      ? `<div class="vc-stat-row"><span>${tr('الكتلة الخالية من الدهون التقديرية (LBM)', 'Estimated Lean Body Mass (LBM)')}</span><strong>${leanBodyMassKg.toFixed(1)} kg</strong></div>`
      : '';

    if (status === 'youth') {
      result.innerHTML = `
        <div class="ve-result-meta">
          <span class="tag">${tr('وضع النمو التثقيفي (14–17 سنة)', 'Growth-Stage Educational Mode (14–17)')}</span>
          <span class="ve-eq-badge is-primary">${tr(`المعادلة: ${eqName}`, `Equation: ${eqName}`)}</span>
        </div>
        <strong style="display:block; margin-bottom:8px;">${tr('مرجع طاقة تثقيفي لمرحلة النمو — بدون أي عجز سعرات', 'Educational Growth-Phase Reference — No Calorie Deficits')}</strong>
        ${lbmRow}
        <div class="vc-stat-row"><span>${tr('معدل الأيض الأساسي المرجعي (BMR)', 'Reference Resting Rate (BMR)')}</span><strong>${bmrRounded} kcal/day</strong></div>
        <div class="vc-stat-row"><span>${tr('تقدير طاقة التوازن والنشاط المرجعي', 'Reference Maintenance & Activity Energy')}</span><strong>${tdeeRounded} kcal/day</strong></div>
        <p class="vc-help">${tr(
          `في عمر ${age} سنة، ما زال الجسم في مرحلة النمو والتطور الطبيعي؛ لذلك تُعرض هذه الأرقام للتثقيف وفهم توازن الطاقة فقط، ولا نقدم أهدافًا لإنقاص الوزن أو عجز سعرات أو حميات تقييدية في هذه المرحلة. قد يحتاج جسمك طاقة أعلى أثناء النمو والنشاط البدني، لذا استشر ولي الأمر أو المدرب أو المختص الطبي عند الحاجة.`,
          `At age ${age}, your body is still actively growing and developing. These numbers are strictly an educational reference for energy balance—no weight-loss goals, calorie deficits, or restrictive targets are offered. Growing bodies often require extra nourishment, so consult parents, a coach, or a healthcare specialist for personal guidance.`
        )}</p>`;
      return;
    }

    result.innerHTML = `
      <div class="ve-result-meta">
        <span class="tag">${tr('تقدير البالغين (18+ سنة)', 'Adult Reference Estimate (18+)')}</span>
        <span class="ve-eq-badge is-primary">${tr(`المعادلة: ${eqName}`, `Equation: ${eqName}`)}</span>
      </div>
      <strong style="display:block; margin-bottom:8px;">${tr('تقدير تقريبي لاستهلاك الطاقة اليومي', 'Approximate Daily Energy Estimate')}</strong>
      ${lbmRow}
      <div class="vc-stat-row"><span>${tr('معدل الأيض الأساسي (BMR)', 'Basal Metabolic Rate (BMR)')}</span><strong>${bmrRounded} kcal/day</strong></div>
      <div class="vc-stat-row"><span>${tr('إجمالي الإنفاق اليومي (TDEE)', 'Total Daily Energy Expenditure (TDEE)')}</span><strong>${tdeeRounded} kcal/day</strong></div>
      <p class="vc-help">${tr(
        `هذه القيم تقديرية بالاعتماد على معادلة ${eqName} لتوضيح مفهوم الطاقة اليومية فقط، وليست وصفة طبية أو هدفًا إلزاميًا.`,
        `Values use the ${eqName} equation to illustrate daily energy expenditure; they are approximate estimates and not medical advice.`
      )}</p>`;
  }

  function runCalculation({ focusMissingBodyFat = false } = {}) {
    if (!Eq) return;
    const calc = Eq.calculateEnergyEstimate({
      equation: selectedEquation,
      age: $('#energy-age')?.value,
      sex: $('#energy-sex')?.value === 'female' ? 'female' : 'male',
      weightKg: $('#energy-weight')?.value,
      heightCm: $('#energy-height')?.value,
      activityFactor: $('#energy-activity')?.value,
      bodyFatPct: $('#energy-bodyfat')?.value
    });
    lastCalculation = calc;
    renderCalculationResult();
    if (focusMissingBodyFat && calc.status === 'missing_body_fat') {
      $('#energy-bodyfat')?.focus();
    }
  }

  function hasCoreInputsFilled() {
    return Boolean(
      $('#energy-age')?.value?.trim() &&
      $('#energy-weight')?.value?.trim() &&
      $('#energy-height')?.value?.trim()
    );
  }

  function bindForm() {
    const form = $('#energy-form');
    const eqHost = $('#energy-equation-options');
    if (!form) return;

    eqHost?.addEventListener('change', event => {
      const radio = event.target.closest('input[name="energy-equation"]');
      if (!radio || !Eq) return;
      selectedEquation = Eq.savePreferredEquation(radio.value);
      renderEquationSelector();
      if (hasSubmitted || hasCoreInputsFilled()) {
        runCalculation({ focusMissingBodyFat: selectedEquation === 'katch' && !$('#energy-bodyfat')?.value?.trim() });
      }
    });

    form.addEventListener('submit', event => {
      event.preventDefault();
      hasSubmitted = true;
      runCalculation({ focusMissingBodyFat: true });
    });

    const handleLiveUpdate = () => {
      if (!hasSubmitted && !lastCalculation) return;
      runCalculation({ focusMissingBodyFat: false });
    };

    ['energy-age', 'energy-weight', 'energy-height', 'energy-bodyfat'].forEach(id => {
      $(`#${id}`)?.addEventListener('input', handleLiveUpdate);
    });
    ['energy-sex', 'energy-activity'].forEach(id => {
      $(`#${id}`)?.addEventListener('change', handleLiveUpdate);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncSelectLabels();
    renderEquationSelector();
    renderEducation();
    bindForm();
    window.addEventListener('valhan:lang-change', () => {
      syncSelectLabels();
      renderEquationSelector();
      renderEducation();
      renderCalculationResult();
    });
  });
})();
