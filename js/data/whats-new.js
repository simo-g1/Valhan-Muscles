(() => {
  'use strict';

  window.ValhanWhatsNew = [
    {
      id: 'v2-personalization',
      category: 'features',
      date: '2026-12-01',
      title: {
        ar: 'نظام التخصيص المتقدم والمظهر',
        en: 'Advanced Personalization & Theme System'
      },
      desc: {
        ar: 'اختر بين الوضع الفاتح والداكن أو نظام الجهاز، مع 6 ألوان أساسية و4 خطوط مخصصة لكل لغة و3 أحجام للخط.',
        en: 'Customize Light, Dark, or System appearance, 6 primary accent colors, language-specific fonts, and 3 typography sizes.'
      },
      action: {
        type: 'settings',
        labelAr: 'افتح الإعدادات',
        labelEn: 'Open Settings'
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
      id: 'v2-saved-hub',
      category: 'improvements',
      date: '2026-12-01',
      title: {
        ar: 'تطوير مكتبة المحفوظات السريعة',
        en: 'Redesigned Saved Items Hub'
      },
      desc: {
        ar: 'تنظيم أوضح للمقالات والتمارين المحفوظة مع بحث فوري وصور التمارين وإدارة سهلة من أي صفحة.',
        en: 'Cleaner organization for saved articles and exercises with instant filtering, thumbnails, and quick management.'
      },
      action: {
        type: 'saved',
        labelAr: 'عرض المحفوظات',
        labelEn: 'View Saved'
      }
    },
    {
      id: 'v2-transitions-darkfix',
      category: 'fixes',
      date: '2026-12-01',
      title: {
        ar: 'إصلاح وميض الوضع الداكن وانتقالات الصفحات',
        en: 'Dark Mode Flash Fix & Branded Transitions'
      },
      desc: {
        ar: 'تهيئة فورية للمظهر قبل الرسم لمنع الوميض الأبيض مع انتقال سلس يحمل هوية VALHAN MUSCLES.',
        en: 'Pre-paint theme initialization eliminates white flashes on navigation, paired with smooth branded transitions.'
      },
      action: {
        href: './pages/dashboard.html',
        labelAr: 'لوحة التدريب',
        labelEn: 'Open Dashboard'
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
        ar: 'أكاديمية التدريب والمقالات التعليمية',
        en: 'Training Academy & Educational Articles'
      },
      desc: {
        ar: 'مقالات منظمة حول برمجة التدريب، الحجم التدريبي، الاستشفاء، وأساسيات التغذية الرياضية.',
        en: 'Structured articles covering training programming, volume, recovery, and sports nutrition fundamentals.'
      },
      action: {
        href: './pages/academy.html',
        labelAr: 'تصفح الأكاديمية',
        labelEn: 'Browse Academy'
      }
    }
  ];
})();
