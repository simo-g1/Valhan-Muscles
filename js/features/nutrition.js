(() => {
  'use strict';

  if (document.body.dataset.page !== 'nutrition') return;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const lang = () => window.ValhanLang?.() || document.documentElement.lang || 'ar';
  const ar = () => lang() === 'ar';
  const tr = (a, e) => (ar() ? a : e);
  const root = document.body.dataset.root || '..';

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

  let lastCalculation = null;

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
          <a class="btn btn-outline btn-sm" href="${root}/pages/article.html?a=bmr-tdee">${tr('اقرأ مقال BMR و TDEE', 'Read BMR & TDEE Article')}</a>
          <a class="btn btn-outline btn-sm" href="${root}/pages/article.html?a=macronutrients">${tr('دليل العناصر الغذائية', 'Macronutrients Guide')}</a>
          <a class="btn btn-outline btn-sm" href="${root}/pages/academy.html#glossary-section">${tr('قاموس اللياقة البدنية', 'Fitness Glossary')}</a>
        </div>
      </div>`;
  }

  function renderCalculationResult() {
    const result = $('#energy-result');
    if (!result || !lastCalculation) return;

    const { type, age, bmr, tdee } = lastCalculation;
    result.hidden = false;

    if (type === 'under14') {
      result.innerHTML = `
        <strong>${tr('العمر خارج النطاق المتاح للحاسبة', 'Age below calculator minimum')}</strong>
        <p>${tr(
          'تبدأ هذه الأداة التثقيفية من عمر 14 عامًا فأكثر. إذا كان عمرك أقل من 14 سنة، اعتمد على الأكل المتنوع المتوازن وتوجيه الوالدين أو المختص الطبي.',
          'This educational tool starts at age 14+. If you are under 14, focus on varied balanced meals with guidance from parents or a healthcare professional.'
        )}</p>`;
      return;
    }

    if (type === 'invalid') {
      result.innerHTML = `
        <strong>${tr('يرجى مراجعة القيم المدخلة', 'Please review entered values')}</strong>
        <p>${tr(
          'تأكد من إدخال عمر بين 14 و100 سنة، ووزن بين 30 و300 كجم، وطول بين 120 و230 سم.',
          'Make sure age is between 14 and 100, weight between 30 and 300 kg, and height between 120 and 230 cm.'
        )}</p>`;
      return;
    }

    if (type === 'youth') {
      result.innerHTML = `
        <span class="tag" style="margin-bottom:8px;">${tr('وضع النمو التثقيفي (14–17 سنة)', 'Growth-Stage Educational Mode (14–17)')}</span>
        <strong style="display:block; margin-bottom:8px;">${tr('مرجع طاقة تثقيفي لمرحلة النمو — بدون أي عجز سعرات', 'Educational Growth-Phase Reference — No Calorie Deficits')}</strong>
        <div class="vc-stat-row"><span>${tr('معدل الأيض الأساسي المرجعي (BMR)', 'Reference Resting Rate (BMR)')}</span><strong>${Math.round(bmr)} kcal/day</strong></div>
        <div class="vc-stat-row"><span>${tr('تقدير طاقة التوازن والنشاط المرجعي', 'Reference Maintenance & Activity Energy')}</span><strong>${Math.round(tdee)} kcal/day</strong></div>
        <p class="vc-help">${tr(
          `في عمر ${age} سنة، ما زال الجسم في مرحلة النمو والتطور الطبيعي؛ لذلك تُعرض هذه الأرقام للتثقيف وفهم توازن الطاقة فقط، ولا نقدم أهدافًا لإنقاص الوزن أو عجز سعرات أو حميات تقييدية في هذه المرحلة. قد يحتاج جسمك طاقة أعلى أثناء النمو والنشاط البدني، لذا استشر ولي الأمر أو المدرب أو المختص الطبي عند الحاجة.`,
          `At age ${age}, your body is still actively growing and developing. These numbers are strictly an educational reference for energy balance—no weight-loss goals, calorie deficits, or restrictive targets are offered. Growing bodies often require extra nourishment, so consult parents, a coach, or a healthcare specialist for personal guidance.`
        )}</p>`;
      return;
    }

    result.innerHTML = `
      <span class="tag" style="margin-bottom:8px;">${tr('تقدير البالغين (18+ سنة)', 'Adult Reference Estimate (18+)')}</span>
      <strong style="display:block; margin-bottom:8px;">${tr('تقدير تقريبي لاستهلاك الطاقة اليومي', 'Approximate Daily Energy Estimate')}</strong>
      <div class="vc-stat-row"><span>${tr('معدل الأيض الأساسي (BMR)', 'Basal Metabolic Rate (BMR)')}</span><strong>${Math.round(bmr)} kcal/day</strong></div>
      <div class="vc-stat-row"><span>${tr('إجمالي الإنفاق اليومي (TDEE)', 'Total Daily Energy Expenditure (TDEE)')}</span><strong>${Math.round(tdee)} kcal/day</strong></div>
      <p class="vc-help">${tr(
        'هذه القيم تقديرية بالاعتماد على معادلة Mifflin–St Jeor لتوضيح مفهوم الطاقة اليومية فقط، وليست وصفة طبية أو هدفًا إلزاميًا.',
        'Values use the Mifflin–St Jeor equation to illustrate daily energy expenditure; they are approximate estimates and not medical advice.'
      )}</p>`;
  }

  function bindForm() {
    const form = $('#energy-form');
    if (!form) return;

    form.addEventListener('submit', event => {
      event.preventDefault();
      const age = Number($('#energy-age')?.value);
      const weight = Number($('#energy-weight')?.value);
      const height = Number($('#energy-height')?.value);
      const activity = Number($('#energy-activity')?.value);
      const sex = $('#energy-sex')?.value === 'female' ? 'female' : 'male';

      if (!Number.isFinite(age) || age < 14) {
        lastCalculation = { type: 'under14' };
        renderCalculationResult();
        return;
      }

      if (!Number.isFinite(weight) || !Number.isFinite(height) || !Number.isFinite(activity) || age > 100 || weight < 30 || weight > 300 || height < 120 || height > 230) {
        lastCalculation = { type: 'invalid' };
        renderCalculationResult();
        return;
      }

      const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'male' ? 5 : -161);
      const tdee = bmr * activity;

      lastCalculation = {
        type: age < 18 ? 'youth' : 'adult',
        age,
        bmr,
        tdee
      };
      renderCalculationResult();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncSelectLabels();
    renderEducation();
    bindForm();
    window.addEventListener('valhan:lang-change', () => {
      syncSelectLabels();
      renderEducation();
      renderCalculationResult();
    });
  });
})();
