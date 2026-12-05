(() => {
  'use strict';

  window.ValhanHelpCenter = {
    tutorials: [
      {
        id: 'tut-tour',
        featured: true,
        category: 'navigation',
        icon: 'fa-compass',
        videoUrl: '',
        title: {
          ar: 'جولة سريعة في المنصة والتنقل',
          en: 'Platform Tour & Quick Navigation'
        },
        desc: {
          ar: 'تعرّف على أقسام الهيدر المجمّعة، قائمة المحفوظات، والتبديل الفوري بين العربية والإنجليزية والمظهر.',
          en: 'Navigate grouped header menus, Saved Hub bookmarks, and instant bilingual & appearance switching.'
        },
        steps: {
          ar: ['استخدم شريط التنقل للوصول السريع للتدريب والتمارين والأكاديمية', 'افتح مركز المحفوظات من أيقونة الإشارة المرجعية في الهيدر'],
          en: ['Use grouped menus to jump across Training, Exercises, and Academy', 'Open Saved Hub from the header bookmark badge anytime']
        },
        href: './index.html',
        cta: { ar: 'الرئيسية', en: 'Home Overview' }
      },
      {
        id: 'tut-builder',
        featured: true,
        category: 'training',
        icon: 'fa-wrench',
        videoUrl: '',
        title: {
          ar: 'بناء جدول تدريب وتصديره PDF',
          en: 'Building a Custom Workout Plan & PDF'
        },
        desc: {
          ar: 'أضف أيام التمرين والراحة، اختر التمارين عبر فلاتر العضلات، اضبط المجموعات والراحة، ثم اطبع الخطة أو صدّرها PDF.',
          en: 'Add training or rest days, pick exercises by muscle filter, configure sets/reps/rest, and export print-ready PDF.'
        },
        steps: {
          ar: ['ابدأ بخطة فارغة أو حمّل خطة جاهزة لتعديلها', 'اختر تصدير PDF لحفظ نسخة منظمة للطباعة أو الجيم'],
          en: ['Start blank or load a ready-made split to customize', 'Use Export PDF for a clean gym-ready printable layout']
        },
        href: './pages/workout-builder.html',
        cta: { ar: 'افتح منشئ الخطط', en: 'Open Builder' }
      },
      {
        id: 'tut-exercises',
        featured: false,
        category: 'exercises',
        icon: 'fa-dumbbell',
        videoUrl: '',
        title: {
          ar: 'مكتبة التمارين وأدوات المقارنة والبدائل',
          en: 'Exercise Library, Compare & Alternatives'
        },
        desc: {
          ar: 'ابحث حسب العضلة والمعدة، قارن بين عدة تمارين جنبًا إلى جنب، واكتشف بدائل ذكية عند ازدحام النادي.',
          en: 'Filter by muscle or equipment, compare exercises side by side, and find smart equipment alternatives.'
        },
        steps: {
          ar: ['افتح قسم أدوات الاستكشاف داخل صفحة التمارين', 'احفظ تمارينك المفضلة بنقرة واحدة للوصول السريع'],
          en: ['Scroll to Explorer Tools inside the Exercises page', 'Bookmark favorite movements for quick recall in Saved Hub']
        },
        href: './pages/exercises.html#exercise-tools',
        cta: { ar: 'أدوات التمارين', en: 'Exercise Tools' }
      },
      {
        id: 'tut-anatomy',
        featured: false,
        category: 'exercises',
        icon: 'fa-person',
        videoUrl: '',
        title: {
          ar: 'استكشاف خريطة تشريح العضلات',
          en: 'Interactive Muscle Anatomy Explorer'
        },
        desc: {
          ar: 'اضغط على أي مجموعة عضلية في الخريطة التفاعلية لمعرفة دورها واستعراض التمارين المستهدفة لها مباشرة.',
          en: 'Click any muscle group on the interactive body map to inspect its role and jump straight to targeted exercises.'
        },
        steps: {
          ar: ['بدّل بين العرض الأمامي والخلفي للجسم', 'اضغط على العضلة لعرض التمارين المرتبطة بها'],
          en: ['Switch between front and rear anatomical views', 'Select a muscle region to filter matching library drills']
        },
        href: './pages/anatomy.html',
        cta: { ar: 'افتح التشريح', en: 'Open Anatomy' }
      },
      {
        id: 'tut-dashboard',
        featured: false,
        category: 'tracking',
        icon: 'fa-gauge-high',
        videoUrl: '',
        title: {
          ar: 'لوحة التدريب، السجل، والنسخ الاحتياطي',
          en: 'Training Dashboard, Logs & JSON/CSV Backup'
        },
        desc: {
          ar: 'وثّق جلساتك، راقب تقويم التزامك الشهري، وصدّر بياناتك بصيغتي JSON أو CSV للحفاظ عليها بأمان.',
          en: 'Record training sessions, track your monthly calendar, and export or restore data backups in JSON or CSV.'
        },
        steps: {
          ar: ['سجّل اسم التمرين أو الخطة والتاريخ وحالتك', 'نزّل نسخة JSON احتياطية قبل مسح بيانات المتصفح'],
          en: ['Log completed sessions to build your consistency streak', 'Download a JSON backup regularly to safeguard local data']
        },
        href: './pages/dashboard.html',
        cta: { ar: 'لوحة التدريب', en: 'Open Dashboard' }
      },
      {
        id: 'tut-nutrition',
        featured: false,
        category: 'nutrition',
        icon: 'fa-apple-whole',
        videoUrl: '',
        title: {
          ar: 'استخدام حاسبة السعرات والتثقيف الغذائي (14+)',
          en: 'Calories & Nutrition Education Guide (14+)'
        },
        desc: {
          ar: 'احسب معدل الأيض الأساسي والطاقة التقديرية (BMR/TDEE) بأمان مع توجيه مخصص للفئة العمرية 14–17 سنة.',
          en: 'Estimate educational BMR and TDEE needs with growth-aware guardrails for ages 14–17 and balanced macro notes.'
        },
        steps: {
          ar: ['أدخل العمر (14+) والطول والوزن ومستوى النشاط', 'اقرأ الإرشادات التعليمية بجانب النتائج التقديرية'],
          en: ['Enter age (14+), height, weight, and activity level', 'Review the educational nutrition notes alongside estimates']
        },
        href: './pages/nutrition.html',
        cta: { ar: 'التغذية والسعرات', en: 'Open Nutrition' }
      },
      {
        id: 'tut-settings',
        featured: false,
        category: 'personalization',
        icon: 'fa-sliders',
        videoUrl: '',
        title: {
          ar: 'تخصيص الألوان والخطوط والمظهر',
          en: 'Customizing Accent Colors, Themes & Fonts'
        },
        desc: {
          ar: 'اختر بين الوضع الفاتح والداكن والنظام، و6 ألوان أساسية، مع خطوط محلية مناسبة للعربية والإنجليزية وحجم خط مرن.',
          en: 'Switch between Light/Dark/System appearance, 6 accent palettes, language-specific fonts, and scalable text sizes.'
        },
        steps: {
          ar: ['افتح نافذة الإعدادات من أيقونة التخصيص في الهيدر', 'اختر اللون الأساسي وشاهد تكيّف الواجهة ومساعد AI فورًا'],
          en: ['Open Platform Settings from the header sliders button', 'Pick an accent color and watch the UI and AI companion adapt']
        },
        actionType: 'settings',
        cta: { ar: 'افتح الإعدادات', en: 'Open Settings' }
      },
      {
        id: 'tut-assistant',
        featured: false,
        category: 'ai',
        icon: 'fa-robot',
        videoUrl: '',
        title: {
          ar: 'التفاعل مع مساعد VALHAN AI',
          en: 'Interacting with VALHAN AI Companion'
        },
        desc: {
          ar: 'حرّك الروبوت بالسحب، جرّب أوضاع الدردشة الثلاثة (ودود/مدرب/دليل)، وتبديل الوضع المحلي وAI MODE.',
          en: 'Drag the living robot across the screen, try Friendly/Coach/Guide personas, and trigger Roam, Fly, Play, Train, or Rest.'
        },
        steps: {
          ar: ['اضغط على الروبوت لفتح نافذة الدردشة وأزرار الحركة', 'بدّل بين الوضع المحلي وAI MODE حسب تهيئة الخادم'],
          en: ['Click the robot to open chat and live activity controls', 'Switch between Local mode and AI MODE when configured']
        },
        actionType: 'assistant',
        cta: { ar: 'افتح VALHAN AI', en: 'Open VALHAN AI' }
      }
    ],
    faqs: [
      {
        id: 'faq-storage',
        featured: true,
        category: 'data',
        q: {
          ar: 'هل تُحفظ خططي وتماريني في حساب سحابي أم على جهازي؟',
          en: 'Are my workout plans, saved exercises, and logs stored in an account or locally?'
        },
        a: {
          ar: 'جميع خططك المخصصة وتمارينك ومقالاتك المحفوظة وسجل جلساتك وإعدادات المظهر تُحفظ محليًا في متصفحك (localStorage) دون الحاجة لتسجيل دخول. للحفاظ على بياناتك عند تغيير المتصفح أو الجهاز، استخدم أداة تصدير النسخة الاحتياطية (JSON أو CSV) داخل لوحة التدريب.',
          en: 'Your custom plans, bookmarked exercises/articles, session logs, and appearance preferences are stored locally in your browser (localStorage) with no login required. To safeguard or transfer your data, export a JSON or CSV backup anytime from the Training Dashboard.'
        }
      },
      {
        id: 'faq-builder-pdf',
        featured: true,
        category: 'training',
        q: {
          ar: 'كيف أنشئ جدول تدريب مخصص وأصدّره بصيغة PDF؟',
          en: 'How do I build a custom workout program and export it as a PDF?'
        },
        a: {
          ar: 'افتح «منشئ الخطط»، ثم أضف أيام التدريب أو الراحة (أو استورد خطة جاهزة لتعديلها)، واضغط إضافة تمرين لاستخدام البحث وفلاتر العضلات. بعد تحديد المجموعات والتكرارات وأوقات الراحة، اضغط «حفظ» ثم «تصدير PDF» لطباعة الخطة أو حفظها كملف PDF منسق.',
          en: 'Open Workout Builder, add training or rest days (or load a ready-made split to customize), and add exercises using the muscle filters. Once you configure sets, reps, and rest times, save the plan and use Export PDF to print or save a clean formatted document.'
        }
      },
      {
        id: 'faq-reset-safe',
        featured: true,
        category: 'data',
        q: {
          ar: 'هل استعادة الإعدادات الافتراضية تحذف خططي أو تماريني المحفوظة؟',
          en: 'Will restoring default settings delete my saved workouts, favorites, or logs?'
        },
        a: {
          ar: 'لا أبدًا. زر «استعادة الإعدادات الافتراضية» داخل نافذة الإعدادات يُرجع اللغة والمظهر واللون الأساسي ونوع الخط وحجم الخط فقط إلى الوضع الافتراضي، بينما تبقى خططك وتمارينك ومقالاتك وسجل جلساتك محفوظة دون أي تغيير.',
          en: 'No. Restoring default settings only resets Language, Appearance, Primary Color, Font Family, and Font Size back to defaults. Your saved exercises, articles, custom plans, and training logs stay completely untouched.'
        }
      },
      {
        id: 'faq-nutrition-age',
        featured: false,
        category: 'nutrition',
        q: {
          ar: 'لماذا تبدأ حاسبة السعرات والتغذية من عمر 14 سنة فأكثر؟',
          en: 'Why does the Calories & Nutrition calculator start at age 14+?'
        },
        a: {
          ar: 'تعتمد الحاسبة على معادلة Mifflin-St Jeor لأغراض التثقيف الغذائي العام، وقد صُممت لتبدأ من عمر 14+ مع وضع توجيهي آمن للفئة العمرية 14–17 سنة يراعي مرحلة النمو. النتائج تقديرية تعليمية ولا تُعد تشخيصًا أو خطة طبية.',
          en: 'The calculator uses the Mifflin-St Jeor equation for general educational energy estimates starting at age 14+, including growth-safe guidance for ages 14–17. All outputs are educational estimates and not medical advice.'
        }
      },
      {
        id: 'faq-ai-modes',
        featured: false,
        category: 'ai',
        q: {
          ar: 'ما الفرق بين الوضع المحلي ووضع AI MODE في مساعد VALHAN AI؟',
          en: 'What is the difference between Local mode and AI MODE in VALHAN AI?'
        },
        a: {
          ar: 'يعمل «الوضع المحلي» مباشرة داخل المتصفح بالاعتماد على بيانات التمارين والمقالات وصفحات الموقع المتاحة دون اتصال خارجي. أما «AI MODE» فيتصل بنقطة الخادم (/api/assistant) لتوليد إجابات ذكية مقيّدة بحقائق الموقع كلما كان الخادم مهيأً.',
          en: 'Local mode answers directly inside the browser using verified local exercises, articles, and site routes without external calls. AI MODE connects to the configured server endpoint (/api/assistant) for grounded AI responses whenever available.'
        }
      },
      {
        id: 'faq-robot-controls',
        featured: false,
        category: 'ai',
        q: {
          ar: 'كيف أتفاعل مع روبوت VALHAN AI وأتحكم بحركته؟',
          en: 'How can I interact with the VALHAN AI robot character?'
        },
        a: {
          ar: 'مرّر المؤشر فوق الروبوت على سطح المكتب ليحيّيك، أو اسحبه لأي موضع آمن داخل الشاشة، أو اضغط عليه لفتح المحادثة. داخل الشريط العلوي للمساعد ستجد أزرار: تجول، طيران، لعب، تمرين، وراحة/إيقاظ.',
          en: 'Hover over the robot on desktop for a quick greeting, drag and move it safely anywhere in the viewport, or click it to open chat. Inside the assistant toolbar you can trigger Roam, Fly, Play, Train, and Rest/Wake.'
        }
      },
      {
        id: 'faq-moved-tools',
        featured: false,
        category: 'navigation',
        q: {
          ar: 'أين أجد أدوات مقارنة التمارين، البدائل، ومستكشف المعدات وقاموس اللياقة؟',
          en: 'Where can I find Exercise Compare, Alternatives, Equipment Explorer, and the Glossary?'
        },
        a: {
          ar: 'تتوفر أدوات مقارنة التمارين والبدائل ومستكشف المعدات داخل صفحة «مكتبة التمارين» في قسم أدوات الاستكشاف، بينما يتوفر «قاموس اللياقة البدنية» داخل صفحة «أكاديمية التدريب الرياضي».',
          en: 'Exercise Comparison, Alternatives, and Equipment Explorer live inside the Exercise Library page under Explorer Tools, while the bilingual Fitness Glossary is inside the Fitness Academy page.'
        }
      },
      {
        id: 'faq-personalization',
        featured: false,
        category: 'navigation',
        q: {
          ar: 'كيف أغيّر اللغة أو المظهر أو الألوان الأساسية للمنصة؟',
          en: 'How do I change the language, light/dark mode, or accent color?'
        },
        a: {
          ar: 'يمكنك تبديل اللغة والمظهر مباشرة من أزرار الهيدر (وفي الجوال من داخل قائمة التنقل)، أو فتح «إعدادات المنصة» لاختيار أحد الألوان الستة الأساسية ونوع الخط العربي/الإنجليزي وحجم الخط.',
          en: 'Switch language and theme directly from the header controls (or inside the mobile drawer on small screens), or open Platform Settings to pick from 6 accent colors, language-locked fonts, and text scale.'
        }
      }
    ]
  };
})();
