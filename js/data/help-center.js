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
          ar: 'استخدام حاسبة السعرات والمعادلات الثلاث (14+)',
          en: 'Calories Calculator & 3 BMR Equations Guide (14+)'
        },
        desc: {
          ar: 'احسب BMR وTDEE عبر معادلات Mifflin–St Jeor وHarris–Benedict المُحدّثة وKatch–McArdle مع دليل مقارنة المعادلات وتوجيه آمن لأعمار 14–17 سنة.',
          en: 'Estimate educational BMR and TDEE using Mifflin–St Jeor, Revised Harris–Benedict, or Katch–McArdle with a full comparison guide and 14–17 guardrails.'
        },
        steps: {
          ar: ['اختر المعادلة المناسبة وأدخل العمر (14+) والبيانات ونشاطك', 'راجع صفحة «فهم معادلات السعرات» لمقارنة الصيغ الثلاث بالتفصيل'],
          en: ['Pick an equation, enter age (14+), body metrics, and activity level', 'Explore the Calorie Equations guide page to compare all three formulas']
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
        id: 'faq-general-platform',
        featured: false,
        category: 'general',
        q: {
          ar: 'ما الذي توفره منصة VALHAN MUSCLES وهل تحتاج إلى تسجيل دخول؟',
          en: 'What tools does VALHAN MUSCLES include and does it require an account?'
        },
        a: {
          ar: 'توفر المنصة 7 خطط تدريبية جاهزة، ومنشئ خطط مخصصة مع تصدير PDF، ومكتبة تمارين مع أدوات المقارنة والبدائل ومستكشف المعدات، وخريطة تشريح تفاعلية لـ 21 منطقة عضلية، وأكاديمية تضم 17 مقالًا تعليميًا وقاموس اللياقة، ولوحة تدريب مع نسخ احتياطي JSON/CSV، وحاسبة سعرات بثلاث معادلات، ومساعد VALHAN AI، وصفحة باقات التدريب أونلاين. جميع الأدوات مجانية ومتاحة فورًا دون تسجيل حساب.',
          en: 'VALHAN MUSCLES provides 7 ready-made splits, a custom Workout Builder with PDF export, an Exercise Library with Comparison, Alternatives, and Equipment Explorer tools, a 21-region interactive Muscle Anatomy map, a 17-article Academy with Fitness Glossary, a Training Dashboard with JSON/CSV backups, a 3-equation Calorie Calculator, VALHAN AI, and online coaching pages. Everything is open to use immediately with no sign-up required.'
        }
      },
      {
        id: 'faq-builder-customize',
        featured: false,
        category: 'training',
        q: {
          ar: 'هل يمكنني تعديل خطة تدريب جاهزة بدلاً من البدء من الصفر؟',
          en: 'Can I customize a ready-made workout plan instead of starting from scratch?'
        },
        a: {
          ar: 'نعم. يمكنك استعراض الجداول السبعة في صفحة «خطط التدريب»، وعند فتح تفاصيل أي خطة اضغط «أنشئ خطتك من هذه الخطة» ليتم نقلها تلقائيًا إلى منشئ الخطط حيث يمكنك إعادة تسمية الأيام، إضافة أو حذف التمارين، وتعديل المجموعات والتكرارات والراحة بحرية.',
          en: 'Yes. Browse the 7 splits on the Workout Plans page, open any plan schedule, and click "Create your plan from this one" to load it into Workout Builder where you can rename days, reorder or swap exercises, and adjust sets, reps, and rest intervals.'
        }
      },
      {
        id: 'faq-backup-import',
        featured: false,
        category: 'data',
        q: {
          ar: 'كيف أحفظ نسخة احتياطية من بياناتي وأستعيدها لاحقًا؟',
          en: 'How do I back up my saved workouts, favorites, and training logs and restore them?'
        },
        a: {
          ar: 'افتح «لوحة التدريب» وانتقل إلى لوحة «النسخ الاحتياطي وتصدير البيانات». اضغط «تصدير JSON» لتنزيل ملف يشمل خططك وسجل جلساتك ومحفوظاتك وإعداداتك، أو «تصدير CSV» لجدول الجلسات. عند الاستيراد من ملف JSON، يقوم النظام بدمج البيانات المحفوظة بأمان دون الحاجة لحساب سحابي.',
          en: 'Open the Training Dashboard and scroll to the Backup & Export panel. Use "Export JSON" to download a bundle of your custom plans, session logs, bookmarks, notes, and settings, or "Export CSV" for session history. Importing a JSON backup merges saved records safely into your browser storage.'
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
          ar: 'صُممت الحاسبة لأغراض التثقيف الغذائي العام بدءًا من عمر 14+، وتُفعّل تلقائيًا «وضع النمو التثقيفي» للفئة العمرية 14–17 سنة لعرض أرقام مرجعية لطاقة التوازن والنمو فقط دون تقديم أي أهداف لعجز السعرات أو إنقاص الوزن. جميع النتائج تقديرية وليست وصفة طبية.',
          en: 'The calculator starts at age 14+ for general nutrition education and automatically uses a growth-safe educational mode for ages 14–17, displaying reference maintenance energy only with zero calorie-deficit or weight-loss targets. Outputs remain educational estimates, not medical advice.'
        }
      },
      {
        id: 'faq-bmr-vs-tdee',
        featured: false,
        category: 'nutrition',
        q: {
          ar: 'ما الفرق بين BMR و TDEE وكيف أختار معامل النشاط؟',
          en: 'What is the difference between BMR and TDEE, and how do I pick an activity factor?'
        },
        a: {
          ar: 'يمثل BMR (معدل الأيض الأساسي) الطاقة التقديرية التي يحتاجها جسمك في حالة الراحة التامة، بينما يضرب TDEE (إجمالي الإنفاق اليومي) قيمة BMR في معامل النشاط (من 1.2 للحركة المحدودة حتى 1.9 للمجهود البدني المكثف يوميًا) ليعكس حركتك وتمارينك خلال اليوم.',
          en: 'BMR (Basal Metabolic Rate) estimates resting energy needed for vital body functions, whereas TDEE multiplies BMR by an activity factor (from 1.2 for minimal daily movement up to 1.9 for intense daily physical effort) to estimate total daily expenditure.'
        }
      },
      {
        id: 'faq-three-equations',
        featured: false,
        category: 'nutrition',
        q: {
          ar: 'ما الفرق بين معادلات Mifflin–St Jeor وHarris–Benedict المُحدّثة وKatch–McArdle؟',
          en: 'How do Mifflin–St Jeor, Revised Harris–Benedict, and Katch–McArdle differ?'
        },
        a: {
          ar: 'تُعد Mifflin–St Jeor الخيار الافتراضي والموصى به لمعظم المستخدمين لأنها متوازنة ولا تتطلب قياس نسبة الدهون. تتيح Harris–Benedict المُحدّثة (1984) مقارنة النتيجة مع الصيغة الكلاسيكية المعدلة. أما Katch–McArdle فتحسب BMR عبر الكتلة الخالية من الدهون (LBM) لذا تطلب إدخال نسبة الدهون % (3–70%) ولا تفترض قيمة عشوائية إذا تُركت فارغة. يمكنك مقارنة الثلاث معادلات بالتفصيل في صفحة «فهم معادلات السعرات».',
          en: 'Mifflin–St Jeor is the recommended default baseline for most people because it requires no body-fat measurement. Revised Harris–Benedict (1984) lets you compare against the classic updated coefficients. Katch–McArdle estimates BMR from Lean Body Mass (LBM), so it enables a required Body Fat % field (3%–70%) and never invents a value if left blank. See the full comparison on the Calorie Equations page.'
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
          ar: 'يعمل «الوضع المحلي» مباشرة داخل المتصفح بالاعتماد على قاعدة معرفة المنصة الشاملة (التمارين، المقالات، الخطط، المصطلحات، الحاسبة، الصفحات) دون اتصال خارجي. أما «AI MODE» فيتصل بنقطة الخادم (/api/assistant) لتوليد إجابات ذكية مقيّدة بحقائق الموقع كلما كان الخادم مهيأً.',
          en: 'Local mode runs directly in your browser using verified platform datasets (exercises, articles, plans, glossary terms, equations, coaching details, and routes) with no external call. AI MODE connects to the configured server endpoint (/api/assistant) for grounded conversational responses.'
        }
      },
      {
        id: 'faq-ai-navigation',
        featured: false,
        category: 'ai',
        q: {
          ar: 'كيف يساعدني VALHAN AI في الوصول السريع لأدوات الموقع؟',
          en: 'How does VALHAN AI help me navigate straight to tools, exercises, or settings?'
        },
        a: {
          ar: 'يقرأ المساعد فهرس المنصة الكامل ويرفق مع إجاباته أزرار انتقال مباشرة للوجهة المناسبة — مثل تمرين معين في المكتبة، أو أداة المقارنة والبدائل، أو عضلة محددة في خريطة التشريح، أو صفحة معادلات السعرات، أو الإعدادات والمحفوظات — كما تتحدث الأسئلة المقترحة تلقائيًا حسب سؤالك.',
          en: 'The assistant searches across the verified site index and attaches direct deep-link buttons right under replies — jumping straight to specific exercises, Compare/Alternatives tools, Anatomy muscles, Calorie Equations, Help FAQs, or opening Settings and Saved Hub — while updating quick suggestions dynamically.'
        }
      },
      {
        id: 'faq-ai-fallback',
        featured: false,
        category: 'ai',
        q: {
          ar: 'لماذا قد يعود وضع AI MODE إلى الوضع المحلي أحيانًا؟',
          en: 'Why might AI MODE temporarily fall back to Local mode?'
        },
        a: {
          ar: 'إذا لم يكن الخادم متصلًا بالإنترنت، أو كان مفتاح خدمة AI غير مهيأ على الخادم، أو تم بلوغ حد الطلبات المؤقت، يتحول المساعد تلقائيًا وبأمان إلى الوضع المحلي لتستمر الإجابة الفورية بالاعتماد على بيانات الموقع الموثقة.',
          en: 'If the network is offline, the server AI endpoint is not configured, or a temporary rate limit is reached, VALHAN AI automatically falls back to Local mode so you still receive immediate grounded answers.'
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
        id: 'faq-coaching-packages',
        featured: false,
        category: 'coaching',
        q: {
          ar: 'ما هي باقات التدريب أونلاين المتاحة وكيف أتواصل مع المدرب أو المطور؟',
          en: 'What online coaching packages exist and how do I contact the Coach or Developer?'
        },
        a: {
          ar: 'تضم صفحة المدرب محمد حاتم 4 باقات تدريب أونلاين (شهر بـ 150 جنيه، 3 شهور بـ 250 جنيه، 6 شهور بـ 450 جنيه، وسنة بـ 800 جنيه)، وتشمل جدول تمرين وتغذية مخصصين ومتابعات أسبوعية ومكالمات هاتفية وتصحيح الأداء (دون مكالمات فيديو للبوزينج). التواصل مباشرة عبر واتساب (01044967064) أو إنستغرام (@_mohameddhatem1)، وللتواصل التقني مع المطور Simo افتح صفحة المطور.',
          en: 'Coach Mohamed Hatem’s page lists 4 online coaching packages (1 Month: 150 EGP, 3 Months: 250 EGP, 6 Months: 450 EGP, 1 Year: 800 EGP) including custom training & nutrition plans, weekly follow-ups, form review, and phone calls (video calls excluded). Contact him via WhatsApp (01044967064) or Instagram (@_mohameddhatem1), and reach front-end developer Simo via his Developer portfolio page.'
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
