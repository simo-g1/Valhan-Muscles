(() => {
  'use strict';

  const EQUATION_STORAGE_KEY = 'valhan-calorie-equation-v1';
  const DEFAULT_EQUATION = 'mifflin';
  const VALID_EQUATIONS = new Set(['mifflin', 'harris', 'katch']);

  const EQUATIONS = Object.freeze([
    {
      id: 'mifflin',
      recommended: true,
      nameAr: 'Mifflin–St Jeor',
      nameEn: 'Mifflin–St Jeor',
      badgeAr: 'موصى بها · الافتراضية',
      badgeEn: 'Recommended · Default',
      tagAr: 'التوازن المرجعي العام',
      tagEn: 'Modern General Baseline',
      needsBodyFat: false,
      summaryAr: 'المعادلة الافتراضية والأكثر اعتمادًا لتقدير معدل الأيض الأساسي (BMR) لدى معظم البالغين باستخدام الوزن والطول والعمر والجنس.',
      summaryEn: 'The default and widely used modern baseline for estimating resting energy needs from weight, height, age, and equation sex input.',
      formulaText: {
        ar: 'للرجال: (10 × الوزن كجم) + (6.25 × الطول سم) − (5 × العمر) + 5\nللنساء: (10 × الوزن كجم) + (6.25 × الطول سم) − (5 × العمر) − 161',
        en: 'Male: (10 × weight kg) + (6.25 × height cm) − (5 × age) + 5\nFemale: (10 × weight kg) + (6.25 × height cm) − (5 × age) − 161'
      },
      bestForAr: 'نقطة بداية موثوقة لمعظم الأشخاص بدون الحاجة لقياس نسبة الدهون.',
      bestForEn: 'Most users seeking a practical baseline without needing body-fat measurements.'
    },
    {
      id: 'harris',
      recommended: false,
      nameAr: 'Harris–Benedict المُحدّثة (1984)',
      nameEn: 'Revised Harris–Benedict (1984)',
      badgeAr: 'صيغة تاريخية محدثة',
      badgeEn: 'Revised Classic',
      tagAr: 'تعديل Roza & Shizgal',
      tagEn: 'Roza & Shizgal Revision',
      needsBodyFat: false,
      summaryAr: 'التحديث العلمي لمعادلة Harris–Benedict الكلاسيكية (تعديل Roza & Shizgal 1984) لمقارنة تقديرات الطاقة المرجعية.',
      summaryEn: 'The 1984 Roza & Shizgal scientific revision of the classic Harris–Benedict formula for comparing standard baseline estimates.',
      formulaText: {
        ar: 'للرجال: 88.362 + (13.397 × الوزن) + (4.799 × الطول) − (5.677 × العمر)\nللنساء: 447.593 + (9.247 × الوزن) + (3.098 × الطول) − (4.330 × العمر)',
        en: 'Male: 88.362 + (13.397 × kg) + (4.799 × cm) − (5.677 × age)\nFemale: 447.593 + (9.247 × kg) + (3.098 × cm) − (4.330 × age)'
      },
      bestForAr: 'من يرغب بمقارنة النتائج المرجعية مع الصيغة التاريخية المحدّثة.',
      bestForEn: 'Users who want to compare modern baseline estimates with the revised classic model.'
    },
    {
      id: 'katch',
      recommended: false,
      nameAr: 'Katch–McArdle',
      nameEn: 'Katch–McArdle',
      badgeAr: 'تعتمد على الكتلة العضلية الصافية',
      badgeEn: 'Lean Body Mass Model',
      tagAr: 'تتطلب نسبة الدهون %',
      tagEn: 'Uses Body Fat %',
      needsBodyFat: true,
      summaryAr: 'تركز على الكتلة الخالية من الدهون (LBM) بدل الوزن الإجمالي، لذا تكون مفيدة عند معرفة نسبة دهون موثوقة نسبيًا.',
      summaryEn: 'Calculates BMR directly from Lean Body Mass (LBM) instead of total body weight, making it helpful when you have a reliable body-fat estimate.',
      formulaText: {
        ar: 'الكتلة الخالية من الدهون (LBM) = الوزن × (1 − نسبة الدهون ÷ 100)\nBMR = 370 + (21.6 × LBM)',
        en: 'Lean Body Mass (LBM) = Weight × (1 − Body Fat % ÷ 100)\nBMR = 370 + (21.6 × LBM)'
      },
      bestForAr: 'الرياضيون أو من يمتلك تقديرًا واضحًا لنسبة دهون الجسم.',
      bestForEn: 'Lifters or athletes with a reasonably accurate body-fat percentage estimate.'
    }
  ]);

  function normalizeEquationId(value) {
    const clean = String(value || '').trim().toLowerCase();
    return VALID_EQUATIONS.has(clean) ? clean : DEFAULT_EQUATION;
  }

  function getEquationMeta(id) {
    const key = normalizeEquationId(id);
    return EQUATIONS.find(eq => eq.id === key) || EQUATIONS[0];
  }

  function calcMifflinStJeor({ sex = 'male', weightKg, heightCm, age }) {
    const offset = sex === 'female' ? -161 : 5;
    return 10 * weightKg + 6.25 * heightCm - 5 * age + offset;
  }

  function calcRevisedHarrisBenedict({ sex = 'male', weightKg, heightCm, age }) {
    if (sex === 'female') {
      return 447.593 + 9.247 * weightKg + 3.098 * heightCm - 4.330 * age;
    }
    return 88.362 + 13.397 * weightKg + 4.799 * heightCm - 5.677 * age;
  }

  function calcKatchMcArdle({ weightKg, bodyFatPct }) {
    const leanBodyMassKg = weightKg * (1 - bodyFatPct / 100);
    return {
      leanBodyMassKg,
      bmr: 370 + 21.6 * leanBodyMassKg
    };
  }

  function hasNumericValue(raw) {
    if (raw === '' || raw === null || raw === undefined) return false;
    if (typeof raw === 'string' && !raw.trim()) return false;
    return Number.isFinite(Number(raw));
  }

  function calculateEnergyEstimate(input = {}) {
    const equation = normalizeEquationId(input.equation);
    const meta = getEquationMeta(equation);
    const sex = input.sex === 'female' ? 'female' : 'male';
    const age = Number(input.age);
    const weightKg = Number(input.weightKg);
    const heightCm = Number(input.heightCm);
    const activityFactor = Number(input.activityFactor);

    if (!hasNumericValue(input.age) || age < 14) {
      return { ok: false, status: 'under14', equation, equationMeta: meta };
    }

    const baseInvalid =
      !hasNumericValue(input.weightKg) ||
      !hasNumericValue(input.heightCm) ||
      !hasNumericValue(input.activityFactor) ||
      age > 100 ||
      weightKg < 30 ||
      weightKg > 300 ||
      heightCm < 120 ||
      heightCm > 230 ||
      activityFactor < 1.1 ||
      activityFactor > 2.5;

    if (baseInvalid) {
      return { ok: false, status: 'invalid', equation, equationMeta: meta };
    }

    let bmr = 0;
    let leanBodyMassKg = null;
    let bodyFatPct = null;

    if (equation === 'katch') {
      if (!hasNumericValue(input.bodyFatPct)) {
        return { ok: false, status: 'missing_body_fat', equation, equationMeta: meta };
      }
      bodyFatPct = Number(input.bodyFatPct);
      if (bodyFatPct < 3 || bodyFatPct > 70) {
        return { ok: false, status: 'invalid_body_fat', equation, equationMeta: meta };
      }
      const res = calcKatchMcArdle({ weightKg, bodyFatPct });
      bmr = res.bmr;
      leanBodyMassKg = res.leanBodyMassKg;
    } else if (equation === 'harris') {
      bmr = calcRevisedHarrisBenedict({ sex, weightKg, heightCm, age });
    } else {
      bmr = calcMifflinStJeor({ sex, weightKg, heightCm, age });
    }

    const tdee = bmr * activityFactor;
    const stage = age < 18 ? 'youth' : 'adult';

    return {
      ok: true,
      status: stage,
      stage,
      equation,
      equationMeta: meta,
      age,
      sex,
      weightKg,
      heightCm,
      activityFactor,
      bodyFatPct,
      leanBodyMassKg,
      bmr,
      tdee,
      bmrRounded: Math.round(bmr),
      tdeeRounded: Math.round(tdee)
    };
  }

  function loadPreferredEquation() {
    try {
      const saved = globalThis.localStorage?.getItem(EQUATION_STORAGE_KEY);
      return normalizeEquationId(saved);
    } catch {
      return DEFAULT_EQUATION;
    }
  }

  function savePreferredEquation(id) {
    const normalized = normalizeEquationId(id);
    try {
      globalThis.localStorage?.setItem(EQUATION_STORAGE_KEY, normalized);
    } catch {}
    return normalized;
  }

  const api = {
    EQUATION_STORAGE_KEY,
    DEFAULT_EQUATION,
    EQUATIONS,
    normalizeEquationId,
    getEquationMeta,
    calcMifflinStJeor,
    calcRevisedHarrisBenedict,
    calcKatchMcArdle,
    calculateEnergyEstimate,
    loadPreferredEquation,
    savePreferredEquation
  };

  globalThis.ValhanCalorieEquations = api;
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
})();
