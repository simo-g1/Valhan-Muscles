(() => {
  'use strict';

  window.ValhanWhatsNew = [
    {
      id: 'v21-navigation-fonts',
      category: 'features',
      date: '2026-12-02',
      title: {
        ar: 'تطوير الهيدر وشريط التنقل والخطوط المحلية',
        en: 'Redesigned Header Pill & Self-Hosted Fonts'
      },
      desc: {
        ar: 'قائمة تنقل مجمّعة بتصميم زجاجي مع مؤشر تفاعلي منزلق، وخطوط عربية وإنجليزية مستضافة محليًا لسرعة وثبات أعلى.',
        en: 'Glassmorphic grouped navigation with an interactive sliding pill and self-hosted local Arabic & English fonts.'
      },
      action: {
        type: 'settings',
        labelAr: 'افتح الإعدادات',
        labelEn: 'Open Settings'
      }
    },
    {
      id: 'v21-nutrition-14plus',
      category: 'tools',
      date: '2026-12-02',
      title: {
        ar: 'صفحة مستقلة للسعرات والتثقيف الغذائي (14+)',
        en: 'Dedicated Calories & Nutrition Page (14+)'
      },
      desc: {
        ar: 'حاسبة طاقة تثقيفية تبدأ من 14 سنة بوضع آمن ومناسب لمرحلة النمو، إلى جانب مبادئ التغذية المتوازنة والاستشفاء.',
        en: 'Educational BMR/TDEE reference starting at age 14+ with growth-safe teen guidance alongside balanced nutrition education.'
      },
      action: {
        href: './pages/nutrition.html',
        labelAr: 'افتح السعرات والتغذية',
        labelEn: 'Open Nutrition'
      }
    },
    {
      id: 'v21-exercises-glossary',
      category: 'improvements',
      date: '2026-12-02',
      title: {
        ar: 'تنظيم لوحة التدريب ونقل الأدوات والقاموس',
        en: 'Focused Dashboard, Exercise Tools & Academy Glossary'
      },
      desc: {
        ar: 'مقارنة التمارين والبدائل ومستكشف المعدات أصبحت داخل مكتبة التمارين، وقاموس اللياقة انتقل إلى الأكاديمية.',
        en: 'Comparison, alternatives, and equipment explorer now live in Exercises, while the Fitness Glossary moved into Academy.'
      },
      action: {
        href: './pages/exercises.html#exercise-tools',
        labelAr: 'استكشف أدوات التمارين',
        labelEn: 'Explore Exercise Tools'
      }
    },
    {
      id: 'v2-builder-redesign',
      category: 'tools',
      date: '2026-12-01',
      title: {
        ar: 'تحديث منشئ الخطط التدريبية',
        en: 'Redesigned Workout Builder'
      },
      desc: {
        ar: 'ملخص فوري للخطة، فلاتر عضلات داخل نافذة اختيار التمارين، وإعداد وقت الراحة مع تصدير PDF.',
        en: 'Live plan summary, muscle filters in the exercise picker, optional rest configuration, and print-ready PDF export.'
      },
      action: {
        href: './pages/workout-builder.html',
        labelAr: 'افتح منشئ الخطط',
        labelEn: 'Open Builder'
      }
    },
    {
      id: 'content-anatomy',
      category: 'exercises',
      date: '2026-12-01',
      title: {
        ar: 'خريطة تشريح العضلات ومكتبة التمارين',
        en: 'Interactive Muscle Anatomy & Exercise Library'
      },
      desc: {
        ar: 'استكشف العضلات المستهدفة وتصفح التمارين المرتبطة بها مع إرشادات الأداء والمعدات.',
        en: 'Explore target muscle groups and browse linked exercises with execution cues and equipment details.'
      },
      action: {
        href: './pages/anatomy.html',
        labelAr: 'استكشف التشريح',
        labelEn: 'Explore Anatomy'
      }
    },
    {
      id: 'content-academy',
      category: 'articles',
      date: '2026-12-01',
      title: {
        ar: 'أكاديمية التدريب وقاموس اللياقة',
        en: 'Training Academy & Fitness Glossary'
      },
      desc: {
        ar: 'مقالات منظمة حول برمجة التدريب والحجم والاستشفاء والتغذية، مدعومة بقاموس المصطلحات الرياضية.',
        en: 'Structured articles covering training programming, volume, recovery, nutrition, and the fitness glossary.'
      },
      action: {
        href: './pages/academy.html',
        labelAr: 'تصفح الأكاديمية',
        labelEn: 'Browse Academy'
      }
    }
  ];
})();
