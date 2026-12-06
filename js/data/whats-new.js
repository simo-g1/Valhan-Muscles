(() => {
  'use strict';

  window.ValhanWhatsNew = [
    {
      id: 'v3-ai-platform-intelligence',
      category: 'features',
      date: '2026-12-05',
      title: {
        ar: 'توسيع ذكاء VALHAN AI والربط المباشر بجميع أقسام المنصة',
        en: 'VALHAN AI Platform-Wide Intelligence & Deep Navigation'
      },
      desc: {
        ar: 'فهرسة شاملة للتمارين، خريطة التشريح، الخطط، الأكاديمية والقاموس، معادلات السعرات، مركز المساعدة، وباقات المدرب مع روابط انتقال مباشرة وأسئلة مقترحة متجددة حسب الصفحة والموضوع.',
        en: 'Full-platform discovery across exercises, muscle anatomy, splits, Academy & glossary, calorie equations, Help Center FAQs, and coaching packages—with verified deep links and dynamic quick prompts.'
      },
      action: {
        type: 'assistant',
        labelAr: 'تحدّث مع VALHAN AI',
        labelEn: 'Chat with VALHAN AI'
      }
    },
    {
      id: 'v3-calorie-equations-upgrade',
      category: 'tools',
      date: '2026-12-05',
      title: {
        ar: 'ترقية حاسبة السعرات لثلاث معادلات + صفحة فهم معادلات السعرات',
        en: '3-Equation Calorie Calculator & Calorie Equations Guide Page'
      },
      desc: {
        ar: 'دعم Mifflin–St Jeor (الافتراضية) وHarris–Benedict المُحدّثة (1984) وKatch–McArdle (بحقل نسبة الدهون %)، مع صفحة جديدة مقارنة ومشروحة بالعربية والإنجليزية وحفظ آمن لعمر 14–17.',
        en: 'Added Mifflin–St Jeor (default), Revised Harris–Benedict (1984), and Katch–McArdle (conditional Body Fat %), plus a dedicated Equations Guide page while preserving 14+ gating and 14–17 growth-safe mode.'
      },
      action: {
        href: './pages/calorie-equations.html',
        labelAr: 'استكشف معادلات السعرات',
        labelEn: 'Explore Calorie Equations'
      }
    },
    {
      id: 'v3-help-search-deeplinks',
      category: 'improvements',
      date: '2026-12-05',
      title: {
        ar: 'توسيع الأسئلة الشائعة والبحث الفوري وروابط الفتح المباشر',
        en: 'Expanded Searchable FAQs & Direct Feature Deep Links'
      },
      desc: {
        ar: 'توسيع مركز المساعدة إلى 16 سؤالًا شائعًا مع شريط بحث فوري بالعربية والإنجليزية وروابط فتح مباشر للأسئلة ومصطلحات القاموس وخطط التدريب.',
        en: 'Expanded Help Center to 16 bilingual searchable FAQs covering backups, Builder PDF, equations, VALHAN AI, and coaching, plus direct ?faq=, ?term=, and ?plan= deep links.'
      },
      action: {
        href: './pages/help.html#faq-section',
        labelAr: 'تصفح الأسئلة الشائعة',
        labelEn: 'Browse FAQs'
      }
    },
    {
      id: 'v3-updates-help-center',
      category: 'features',
      date: '2026-12-05',
      title: {
        ar: 'إطلاق صفحة سجل التحديثات ومركز المساعدة',
        en: 'Site Updates Changelog & Help Center'
      },
      desc: {
        ar: 'إضافة صفحة سجل التحديثات الزمني الكامل ومركز المساعدة ثنائي اللغة مع بطاقات الشروحات (بانتظار روابط الفيديو) والأسئلة الشائعة، ومعاينة مختصرة في الرئيسية.',
        en: 'Added the chronological Site Updates page and bilingual Help Center featuring tutorial cards, verified FAQs, and compact homepage previews.'
      },
      action: {
        href: './pages/help.html',
        labelAr: 'افتح مركز المساعدة',
        labelEn: 'Open Help Center'
      }
    },
    {
      id: 'v3-robot-refinement',
      category: 'improvements',
      date: '2026-12-05',
      title: {
        ar: 'تطوير واقعية روبوت VALHAN AI وإصلاح هيدر الجوال',
        en: 'Refined VALHAN AI Robot Realism & Mobile Header'
      },
      desc: {
        ar: 'تصميم معدني أكثر واقعية متناغم مع ألوان المنصة، تتبع فقاعة الكلام أثناء المشي والطيران، تحية عند التحويم، تبديل الراحة/الإيقاظ، وإصلاح تجاوز الهيدر على الهواتف.',
        en: 'Realistic metallic robot styling synced with site accents, live speech-bubble tracking, hover greeting, Rest/Wake toggle, and responsive mobile header drawer.'
      },
      action: {
        type: 'assistant',
        labelAr: 'جرّب VALHAN AI',
        labelEn: 'Try VALHAN AI'
      }
    },
    {
      id: 'commit-5f0886a',
      category: 'improvements',
      date: '2026-12-05',
      commit: '5f0886a',
      title: {
        ar: 'تنظيف تتبع ملفات التوثيق وتنظيم هيكل المشروع',
        en: 'Clean Up Project Structure & Organize Assets'
      },
      desc: {
        ar: 'إعادة تنظيم الأصول ومجلدات المشروع وفصل ملفات التوثيق عن التتبع الأساسي لتحضير بيئة عمل نظيفة.',
        en: 'Reorganized project structure and assets and stopped tracking redundant markdown documentation clutter (includes commit e2f1574).'
      },
      action: {
        href: './index.html',
        labelAr: 'استعرض المنصة',
        labelEn: 'Explore Site'
      }
    },
    {
      id: 'commit-3da7fad',
      category: 'features',
      date: '2026-12-04',
      commit: '3da7fad',
      title: {
        ar: 'دمج مساعد VALHAN AI V3 رسميًا في الفرع الرئيسي',
        en: 'Integrate VALHAN AI V3 into Main Release'
      },
      desc: {
        ar: 'دمج تجربة مساعد VALHAN AI V3 التفاعلية وإعدادات النطاقات والأمان الخاصة بالخادم المحلي والإنتاج.',
        en: 'Merged VALHAN AI V3 into main (PR #1) alongside production/local origin configuration and assistant stability checkpoints (8024122, 169c4b5).'
      },
      action: {
        type: 'assistant',
        labelAr: 'افتح المساعد',
        labelEn: 'Open Assistant'
      }
    },
    {
      id: 'commit-71c81bf',
      category: 'tools',
      date: '2026-12-04',
      commit: '71c81bf',
      title: {
        ar: 'تأمين مفاتيح الخادم وحدود الطلبات وإعداد وضع AI MODE',
        en: 'Secure Server Credentials, Request Bounds & Default AI Mode'
      },
      desc: {
        ar: 'تهيئة تحميل المفاتيح على الخادم فقط، وتحديد أحجام الطلبات ومعدل الاستخدام، وضبط النموذج الافتراضي السريع لاستجابات المساعد.',
        en: 'Configured server-only secret loading, strict request/payload bounds, and lightweight default response configuration (baa4648).'
      },
      action: {
        type: 'assistant',
        labelAr: 'تحدّث مع المساعد',
        labelEn: 'Chat with AI'
      }
    },
    {
      id: 'commit-8e99b25',
      category: 'features',
      date: '2026-12-03',
      commit: '8e99b25',
      title: {
        ar: 'إطلاق VALHAN AI BETA وتوطين الواجهة وCloudflare Worker',
        en: 'VALHAN AI V3 Beta, Localization & Worker API'
      },
      desc: {
        ar: 'تطوير النسخة التجريبية من VALHAN AI، توطين الواجهة العربية والإنجليزية، التحقق من إجراءات التنقل المسموحة، وبناء Cloudflare Worker الآمن.',
        en: 'Released VALHAN AI BETA with Arabic/English localization, allowlisted navigation actions, shared bootstrap loader, and Cloudflare Worker API (f9e1301, 9209ed9, fcab336, 7afe039).'
      },
      action: {
        type: 'assistant',
        labelAr: 'افتح VALHAN AI',
        labelEn: 'Launch Assistant'
      }
    },
    {
      id: 'commit-cf68006',
      category: 'features',
      date: '2026-12-02',
      commit: 'cf68006',
      title: {
        ar: 'إضافة مشهد الدخول Hook Scene التفاعلي بالرئيسية',
        en: 'Theme-Reactive Cinematic Hook Scene Intro'
      },
      desc: {
        ar: 'تصميم شاشة تحميل وبداية حركية متجاوبة مع لون ومظهر المنصة عند دخول الصفحة الرئيسية مع احترام خيار تقليل الحركة.',
        en: 'Added theme-reactive Hook Scene loading intro on the homepage synchronized with active appearance and accent settings.'
      },
      action: {
        href: './index.html',
        labelAr: 'شاهد الرئيسية',
        labelEn: 'View Home'
      }
    },
    {
      id: 'commit-d2031f6',
      category: 'features',
      date: '2026-12-02',
      commit: 'd2031f6',
      title: {
        ar: 'إعادة تصميم V2: التخصيص، شريط التنقل، والتغذية (14+)',
        en: 'V2 Redesign: Personalization, Navigation & Nutrition (14+)'
      },
      desc: {
        ar: 'إطلاق قائمة التنقل الزجاجية، إعدادات الألوان الستة والخطوط المحلية، صفحة السعرات والتثقيف الغذائي 14+، ونقل الأدوات والقاموس لمكانها الأنسب.',
        en: 'Complete V2 UI/UX overhaul with sliding header pill, 6 accent themes, self-hosted fonts, cross-page transitions, Nutrition (14+), and streamlined Exercise Tools & Glossary.'
      },
      action: {
        type: 'settings',
        labelAr: 'افتح الإعدادات',
        labelEn: 'Open Settings'
      }
    },
    {
      id: 'commit-538b679',
      category: 'improvements',
      date: '2026-12-01',
      commit: '538b679',
      title: {
        ar: 'تحديث وسوم المشاركة الاجتماعية OpenGraph',
        en: 'Update OpenGraph Social Share Metadata'
      },
      desc: {
        ar: 'تحسين وصف المشاركة الاجتماعية ومواءمة بيانات العرض لروابط الموقع.',
        en: 'Updated og:description metadata for cleaner social link previews.'
      },
      action: {
        href: './index.html',
        labelAr: 'الرئيسية',
        labelEn: 'Homepage'
      }
    },
    {
      id: 'commit-a01419e',
      category: 'fixes',
      date: '2026-11-26',
      commit: 'a01419e',
      title: {
        ar: 'تحسين دقة صور التمارين وإضافة بدائل احتياطية',
        en: 'Improve Exercise Image Accuracy & Fallback Placeholders'
      },
      desc: {
        ar: 'مراجعة مسارات صور التمارين وضمان ظهور عناصر احتياطية منظمة عند تعذر تحميل أي صورة.',
        en: 'Improved exercise illustration accuracy and added clean fallback placeholders across cards and modals.'
      },
      action: {
        href: './pages/exercises.html',
        labelAr: 'مكتبة التمارين',
        labelEn: 'Exercise Library'
      }
    },
    {
      id: 'commit-4cf834b',
      category: 'exercises',
      date: '2026-11-26',
      commit: '4cf834b',
      title: {
        ar: 'توسيع تمارين الكارديو وتفعيل مركز المحفوظات عبر الصفحات',
        en: 'Expand Cardio Library & Cross-Page Saved Hub'
      },
      desc: {
        ar: 'إصلاح مسارات الصور، توسيع مكتبة الكارديو والتمارين، وتفعيل مركز المحفوظات الموحد في جميع الصفحات.',
        en: 'Repaired exercise image paths, expanded cardio and strength library entries, and enabled the Saved Hub across all pages.'
      },
      action: {
        type: 'saved',
        labelAr: 'افتح المحفوظات',
        labelEn: 'Open Saved Hub'
      }
    },
    {
      id: 'commit-f711cec',
      category: 'tools',
      date: '2026-11-24',
      commit: 'f711cec',
      title: {
        ar: 'تطوير تشريح العضلات، منشئ الخطط، ولوحة التدريب',
        en: 'Enhance Anatomy Map, Workout Builder & Dashboard'
      },
      desc: {
        ar: 'تحسين التفاعل مع خريطة العضلات وتطوير تجربة بناء الجداول وتصدير PDF ولوحة متابعة التدريب.',
        en: 'Upgraded interactive muscle anatomy selection, custom workout builder workflow, and training dashboard features (includes 3429b96).'
      },
      action: {
        href: './pages/workout-builder.html',
        labelAr: 'منشئ الخطط',
        labelEn: 'Workout Builder'
      }
    },
    {
      id: 'commit-7200327',
      category: 'features',
      date: '2026-11-23',
      commit: '7200327',
      title: {
        ar: 'إضافة باقات التدريب الأونلاين والتواصل في صفحة المدرب',
        en: 'Add Online Coaching Packages & Contact Channels'
      },
      desc: {
        ar: 'تنظيم بيانات المدرب محمد حاتم، باقات التدريب الأونلاين، وأقسام التواصل عبر واتساب وإنستغرام مع صور الفريق.',
        en: 'Added centralized coach config, online coaching packages, WhatsApp/Instagram contact sections, and team photos (d08707b, ffad84b, 95f8152).'
      },
      action: {
        href: './pages/coach.html',
        labelAr: 'صفحة المدرب',
        labelEn: 'Coach Page'
      }
    },
    {
      id: 'commit-a8b19b3',
      category: 'fixes',
      date: '2026-11-23',
      commit: 'a8b19b3',
      title: {
        ar: 'تحسين تفاعلات التشريح والتنقل وتخطيط التدريب',
        en: 'Refine Anatomy Interactions, Navigation & Training Layouts'
      },
      desc: {
        ar: 'ضبط استجابة نقاط العضلات في صفحة التشريح وتحسين التنقل وتوزيع لوحة التدريب.',
        en: 'Refined anatomy map interactions, navigation flow, and training dashboard layouts (8e049dd).'
      },
      action: {
        href: './pages/anatomy.html',
        labelAr: 'تشريح العضلات',
        labelEn: 'Muscle Anatomy'
      }
    },
    {
      id: 'commit-951fcc1',
      category: 'fixes',
      date: '2026-11-17',
      commit: '951fcc1',
      title: {
        ar: 'تحسين مزامنة المحفوظات والتحقق من البيانات',
        en: 'Improve Saved-Content Validation & Cross-Page Sync'
      },
      desc: {
        ar: 'ضبط التحقق من العناصر المحفوظة ومزامنة عداد المحفوظات فورًا عبر جميع صفحات المنصة.',
        en: 'Improved bookmark validation and instant cross-page Saved Hub synchronization.'
      },
      action: {
        href: './pages/dashboard.html',
        labelAr: 'لوحة التدريب',
        labelEn: 'Dashboard'
      }
    },
    {
      id: 'commit-75836b5',
      category: 'tools',
      date: '2026-11-17',
      commit: '75836b5',
      title: {
        ar: 'إضافة لوحة التدريب المتكاملة وأدوات المتابعة',
        en: 'Add Integrated Training Dashboard & Tools'
      },
      desc: {
        ar: 'تأسيس لوحة التحكم لتوثيق الجلسات، التقويم التدريبي، تتبع التقدم، والنسخ الاحتياطي JSON/CSV.',
        en: 'Launched integrated Training Dashboard with session logging, calendar tracking, progress stats, and backups (c708134).'
      },
      action: {
        href: './pages/dashboard.html',
        labelAr: 'افتح اللوحة',
        labelEn: 'Open Dashboard'
      }
    },
    {
      id: 'commit-2b98b4d',
      category: 'improvements',
      date: '2026-11-17',
      commit: '2b98b4d',
      title: {
        ar: 'إعادة هيكلة البنية البرمجية وتحسين التجاوب',
        en: 'Finalize Modular Architecture & Responsive Cleanup'
      },
      desc: {
        ar: 'تنظيم بنية ملفات JavaScript، استعادة صفحة الخطط، إزالة ملفات قديمة غير مستخدمة، وتحسين الاستجابة للشاشات.',
        en: 'Finalized modular architecture, restored plans-page.js, removed unused files, and improved mobile responsiveness (a534949, 9a6f406, 93fe81d).'
      },
      action: {
        href: './pages/workout-plans.html',
        labelAr: 'خطط التدريب',
        labelEn: 'Workout Plans'
      }
    },
    {
      id: 'commit-28cacfb',
      category: 'articles',
      date: '2026-11-16',
      commit: '28cacfb',
      title: {
        ar: 'تطوير منشئ الخطط، الجداول، وأكاديمية التدريب',
        en: 'Enhance Workout Builder, Plans & Academy'
      },
      desc: {
        ar: 'توسيع محتوى الأكاديمية والمقالات وتحسين أدوات بناء الجداول وتفاصيل الخطط التدريبية.',
        en: 'Expanded Fitness Academy educational guides and upgraded Workout Builder and ready-made plan views.'
      },
      action: {
        href: './pages/academy.html',
        labelAr: 'الأكاديمية',
        labelEn: 'Academy'
      }
    },
    {
      id: 'commit-013d11a',
      category: 'features',
      date: '2026-11-15',
      commit: '013d11a',
      title: {
        ar: 'إضافة صفحات المطور والمدرب وتنسيق العرض',
        en: 'Add Team Portfolios & Fix Exercise Reveal'
      },
      desc: {
        ar: 'بناء صفحات البورتفوليو للمطور سيمو والمدرب محمد حاتم، وتنظيف تنسيق HTML وإصلاح ظهور بطاقات التمارين.',
        en: 'Completed team portfolio pages (Developer Simo & Coach Mohamed Hatem) and fixed HTML formatting and exercise reveal animations (acdd6d4).'
      },
      action: {
        href: './pages/our-team.html',
        labelAr: 'فريق العمل',
        labelEn: 'Our Team'
      }
    },
    {
      id: 'commit-8343652',
      category: 'features',
      date: '2026-11-15',
      commit: '8343652',
      title: {
        ar: 'الإطلاق الأول لمنصة VALHAN MUSCLES',
        en: 'Initial Foundation & First VALHAN MUSCLES Updates'
      },
      desc: {
        ar: 'أول التزام لبناء منصة VALHAN MUSCLES ثنائية اللغة مع الصفحات الأساسية وجداول التدريب ومكتبة التمارين.',
        en: 'Initial repository commit and early V1 updates establishing the bilingual VALHAN MUSCLES structure, plans, and exercises (22f969b, 97976ff).'
      },
      action: {
        href: './pages/workout-plans.html',
        labelAr: 'استعرض الخطط',
        labelEn: 'Browse Plans'
      }
    }
  ];
})();
