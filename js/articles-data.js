/* VALHAN Academy — article content. Pairs are [arabic, english]. */
window.ValhanArticles = {
  cats: [
    { id: 'training', icon: 'fa-dumbbell', n: ['التدريب', 'Training'] },
    { id: 'nutrition', icon: 'fa-apple-whole', n: ['التغذية', 'Nutrition'] },
    { id: 'recovery', icon: 'fa-moon', n: ['الاستشفاء', 'Recovery'] },
    { id: 'science', icon: 'fa-flask', n: ['علوم التمرين', 'Exercise Science'] },
    { id: 'basics', icon: 'fa-seedling', n: ['أساسيات اللياقة', 'Fitness Basics'] }
  ],
  list: [
    {
      slug: 'calories-energy-balance', cat: 'nutrition', difficulty: 'beginner', min: 5, disc: true,
      related: ['bmr-tdee', 'macronutrients', 'food-labels'],
      title: ['فهم السعرات الحرارية وميزان الطاقة', 'Understanding Calories and Energy Balance'],
      intro: ['السعرة الحرارية مجرد وحدة لقياس الطاقة، لكن فهمها يساعدك على اتخاذ قرارات غذائية أوضح دون هوس بالأرقام.', 'A calorie is simply a unit of energy. Understanding it helps you make clearer food choices without obsessing over numbers.'],
      sections: [
        { h: ['ما هي السعرة الحرارية؟', 'What is a calorie?'], p: [['السعرة (kcal) هي كمية الطاقة التي يمنحها الطعام لجسمك. تأتي من البروتين والكربوهيدرات والدهون (وكذلك الكحول)، ويستخدمها الجسم في وظائفه الحيوية وهضم الطعام والحركة والتمرين.', 'A calorie (kcal) is the amount of energy food gives your body. It comes from protein, carbohydrates and fat (and alcohol), and is used for vital functions, digestion, movement and training.']] },
        { h: ['ميزان الطاقة', 'Energy balance'], p: [['عندما تتقارب الطاقة الداخلة مع المصروفة يميل الوزن إلى الثبات. وعندما تزيد الداخلة باستمرار يزداد الوزن تدريجيًا، وعندما تقل باستمرار يقل تدريجيًا.', 'When intake roughly matches expenditure, weight tends to stay stable. Consistently higher intake leads to gradual gain; consistently lower intake leads to gradual loss.'], ['الواقع أكثر تعقيدًا: الوزن اليومي يتأثر بالماء والملح والجلايكوجين، وتقدير سعرات الطعام تقريبي، لذلك راقب الاتجاه على مدى أسابيع.', 'Reality is more complex: daily weight shifts with water, salt and glycogen, and food calorie estimates are approximate, so watch the trend over weeks.']], fig: 'balance', cap: ['ثلاث حالات لميزان الطاقة (رسم توضيحي مبسّط)', 'Three energy-balance states (simplified illustration)'] },
        { h: ['كيف تستفيد منها عمليًا؟', 'Using it in practice'], ul: [
          ['راقب متوسط وزنك عبر أسابيع لا أيام.', 'Watch your weight trend over weeks, not days.'],
          ['اجعل التعديلات صغيرة وتدريجية، وقيّم النتيجة قبل أي تغيير جديد.', 'Keep changes small and gradual, and judge the result before changing again.'],
          ['اهتم بجودة الطعام: بروتين كافٍ، ألياف، وأطعمة تشبعك.', 'Care about food quality: enough protein, fibre and filling foods.'],
          ['تجنب العجز الحاد والحميات القاسية؛ فهي صعبة الاستمرار وقد تضر بالأداء والصحة.', 'Avoid severe deficits and crash diets; they are hard to sustain and can harm performance and health.']
        ] }
      ]
    },
    {
      slug: 'bmr-tdee', cat: 'nutrition', difficulty: 'intermediate', min: 6, disc: true,
      related: ['calories-energy-balance', 'macronutrients', 'training-volume'],
      title: ['كيف يُحسب الإنفاق اليومي للطاقة: BMR و TDEE', 'How Daily Energy Expenditure Works: BMR and TDEE'],
      intro: ['يحرق جسمك طاقة طوال اليوم حتى وأنت ساكن. إليك كيف تُقدَّر هذه الطاقة ولماذا تبقى الأرقام مجرد نقطة بداية.', 'Your body burns energy all day, even at rest. Here is how that energy is estimated and why the numbers are only a starting point.'],
      sections: [
        { h: ['ما هو BMR؟', 'What is BMR?'], p: [['معدل الأيض الأساسي (BMR) هو الطاقة التي يحتاجها جسمك في راحة تامة لدعم التنفس والدورة الدموية ووظائف الأعضاء. يُقدَّر بمعادلات تنبؤية، من أشهرها معادلة Mifflin–St Jeor:', 'Basal metabolic rate (BMR) is the energy your body needs at complete rest for breathing, circulation and organ function. It is estimated with predictive equations, a well-known one being Mifflin–St Jeor:']], code: 'BMR (men)   = 10 × kg + 6.25 × cm − 5 × age + 5\nBMR (women) = 10 × kg + 6.25 × cm − 5 × age − 161', post: [['هذه متوسطات لمجموعات سكانية، وقد يختلف جسمك عنها بفارق ملحوظ.', 'These are population averages; your body may differ noticeably.']] },
        { h: ['مكونات TDEE', 'Components of TDEE'], p: [['إجمالي الإنفاق اليومي (TDEE) هو مجموع ما يحرقه جسمك في اليوم: BMR، والتأثير الحراري للطعام (TEF)، ونشاط الحياة اليومية خارج التمرين (NEAT)، والتمرين المنظم (EAT).', 'Total daily energy expenditure (TDEE) is everything your body burns in a day: BMR, the thermic effect of food (TEF), non-exercise activity (NEAT) and structured exercise (EAT).']], fig: 'tdee', cap: ['نسب تقريبية تختلف من شخص لآخر', 'Approximate shares that vary between people'] },
        { h: ['من BMR إلى TDEE', 'From BMR to TDEE'], p: [['يُقدَّر TDEE بضرب BMR في معامل النشاط:', 'TDEE is estimated by multiplying BMR by an activity factor:']], code: 'TDEE = BMR × activity factor', ul: [
          ['1.2 — خامل: عمل مكتبي وتمرين قليل', '1.2 — Sedentary: desk work, little exercise'],
          ['1.375 — نشاط خفيف: 1–3 حصص خفيفة أسبوعيًا', '1.375 — Light: 1–3 light sessions weekly'],
          ['1.55 — متوسط: 3–5 حصص أسبوعيًا', '1.55 — Moderate: 3–5 sessions weekly'],
          ['1.725 — مرتفع: 6–7 حصص شاقة أسبوعيًا', '1.725 — High: 6–7 hard sessions weekly'],
          ['1.9 — مرتفع جدًا: عمل بدني مع تمرين يومي', '1.9 — Very high: physical job plus daily training']
        ], post: [['مثال حسابي توضيحي فقط: رجل عمره 25 سنة، 70 كجم، 175 سم ← BMR ≈ 1,674 كالوري، وبمعامل 1.55 يصبح TDEE ≈ 2,594 كالوري. هذه أرقام للتوضيح وليست توصية شخصية.', 'Illustrative arithmetic only: a 25-year-old man, 70 kg, 175 cm → BMR ≈ 1,674 kcal; with a 1.55 factor, TDEE ≈ 2,594 kcal. These numbers are for illustration, not a personal recommendation.']] },
        { h: ['حدود هذه الأرقام', 'Limits of these numbers'], ul: [
          ['هي تقديرات، وليست قياسًا فعليًا لجسمك.', 'They are estimates, not measurements of your body.'],
          ['قارنها بتغير وزنك الفعلي على مدى 2–3 أسابيع قبل أي تعديل.', 'Compare them with your real weight trend over 2–3 weeks before adjusting.'],
          ['الساعات وأجهزة التتبع قد تبالغ في تقدير الحرق.', 'Watches and trackers can overestimate calories burned.'],
          ['إذا كانت لديك حالة صحية أو حمل أو تاريخ مع اضطرابات الأكل، فاستشر مختصًا قبل أي تغيير غذائي.', 'If you have a medical condition, are pregnant, or have a history of disordered eating, consult a professional before changing your diet.']
        ] }
      ]
    },
    {
      slug: 'macronutrients', cat: 'nutrition', difficulty: 'intermediate', min: 6, disc: true,
      related: ['calories-energy-balance', 'food-labels', 'recovery-sleep'],
      title: ['فهم المغذيات الكبرى (Macronutrients)', 'Understanding Macronutrients'],
      intro: ['البروتين والكربوهيدرات والدهون هي المصادر الثلاثة لطاقة الغذاء، ولكل منها دور مختلف في الأداء والاستشفاء والصحة.', 'Protein, carbohydrates and fat are the three sources of food energy, each with a different role in performance, recovery and health.'],
      sections: [
        { h: ['ثلاثة مصادر للطاقة', 'Three energy sources'], p: [['يمنح الجرام الواحد من البروتين والكربوهيدرات نحو 4 كالوري، أما الدهون فنحو 9 كالوري. لذلك تحمل الأطعمة الدهنية سعرات أكثر في حجم أصغر.', 'One gram of protein or carbohydrate gives about 4 kcal, while fat gives about 9 kcal. That is why fatty foods carry more calories in a smaller volume.']], fig: 'macros', cap: ['الطاقة لكل جرام', 'Energy per gram'] },
        { h: ['دور كل منها', 'What each one does'], ul: [
          ['البروتين: بناء وإصلاح الأنسجة ويزيد الإحساس بالشبع.', 'Protein: builds and repairs tissue and increases fullness.'],
          ['الكربوهيدرات: الوقود الرئيسي للتمارين عالية الشدة وتدعم تخزين الجلايكوجين.', 'Carbohydrates: the main fuel for high-intensity training; they support glycogen storage.'],
          ['الدهون: ضرورية للهرمونات وامتصاص الفيتامينات الذائبة في الدهون.', 'Fat: essential for hormones and absorbing fat-soluble vitamins.']
        ] },
        { h: ['كم نحتاج؟ مبادئ عامة', 'How much? General principles'], p: [['تشير أبحاث كثيرة على المتدربين بالمقاومة إلى أن نحو 1.6–2.2 جم بروتين لكل كجم من وزن الجسم يوميًا نطاق شائع الاستخدام. أما الكربوهيدرات والدهون فيُوزَّع الباقي بينهما حسب التفضيل ومستوى النشاط.', 'Much research on resistance-trained people points to roughly 1.6–2.2 g of protein per kg of body weight per day as a commonly used range. Carbohydrates and fat share the remainder according to preference and activity level.']], ul: [
          ['لا تخفض الدهون إلى مستوى منخفض جدًا لفترات طويلة.', 'Do not push fat very low for long periods.'],
          ['لا تهمل الألياف والخضروات والفاكهة والسوائل.', 'Do not neglect fibre, vegetables, fruit and fluids.'],
          ['أصحاب أمراض الكلى أو الحالات الخاصة يستشيرون الطبيب قبل رفع البروتين.', 'People with kidney disease or other conditions should ask a doctor before raising protein.']
        ] }
      ]
    },
    {
      slug: 'food-labels', cat: 'basics', difficulty: 'beginner', min: 5, disc: true,
      related: ['macronutrients', 'calories-energy-balance', 'bmr-tdee'],
      title: ['كيف تقرأ ملصقات الأغذية', 'How to Read Food Labels'],
      intro: ['ملصق القيم الغذائية يختصر معلومات كثيرة إذا عرفت أين تنظر. هذه الخطوات تجعل المقارنة بين المنتجات أسرع وأدق.', 'The nutrition label packs a lot of information if you know where to look. These steps make comparing products faster and more accurate.'],
      sections: [
        { h: ['ابدأ بحجم الحصة', 'Start with serving size'], p: [['كل الأرقام في الملصق مرتبطة بحجم الحصة. أكثر الأخطاء شيوعًا أن تأكل العبوة كلها وتحسب سعرات حصة واحدة. انتبه إلى عدد الحصص في العبوة.', 'Every number on the label refers to the serving size. The most common mistake is eating the whole pack but counting one serving. Check the servings per container.']] },
        { h: ['أهم الأسطر', 'The lines that matter'], ul: [
          ['السعرات الحرارية لكل حصة.', 'Calories per serving.'],
          ['البروتين: قارنه بالسعرات لمعرفة كثافته الغذائية.', 'Protein: compare it with calories to judge its density.'],
          ['السكريات المضافة والدهون المشبعة: الأفضل ألا تكون مرتفعة.', 'Added sugars and saturated fat: better kept modest.'],
          ['الألياف: كلما زادت كان ذلك أفضل عمومًا.', 'Fibre: generally the more the better.'],
          ['الصوديوم: انتبه له خاصة في الأطعمة المصنعة.', 'Sodium: watch it, especially in processed foods.']
        ] },
        { h: ['المكونات والعبارات التسويقية', 'Ingredients and marketing claims'], p: [['تُرتَّب المكونات من الأكثر وزنًا إلى الأقل. وعبارات مثل «طبيعي» أو «خفيف» أو «عالي البروتين» ليست دائمًا مقياسًا موحدًا، فاحكم من الأرقام الفعلية.', 'Ingredients are listed from most to least by weight. Claims such as “natural”, “light” or “high protein” are not always standardised, so judge by the actual numbers.']] },
        { h: ['روتين سريع', 'A quick routine'], ul: [
          ['قارن المنتجات باستخدام قيم «لكل 100 جم».', 'Compare products using the “per 100 g” values.'],
          ['تحقق من حجم الحصة وعدد الحصص.', 'Check serving size and number of servings.'],
          ['انظر إلى البروتين والألياف والسكريات المضافة والصوديوم.', 'Look at protein, fibre, added sugars and sodium.'],
          ['اقرأ أول ثلاثة مكونات.', 'Read the first three ingredients.']
        ] }
      ]
    },
    {
      slug: 'choose-split', cat: 'training', difficulty: 'beginner', min: 6,
      related: ['training-volume', 'progressive-overload', 'recovery-sleep'],
      cta: ['workout-plans.html', 'تصفح الجداول الجاهزة', 'Browse ready-made plans'],
      title: ['كيف تختار تقسيمة تدريب مناسبة؟', 'Choosing a Suitable Workout Split'],
      intro: ['أفضل تقسيمة هي التي تلتزم بها بانتظام وتمنح كل عضلة تحفيزًا كافيًا ووقتًا للتعافي.', 'The best split is the one you can follow consistently that gives each muscle enough stimulus and time to recover.'],
      sections: [
        { h: ['ابدأ من جدولك الواقعي', 'Start from your real schedule'], p: [['حدّد عدد الأيام التي تستطيع الالتزام بها فعلًا في الأسبوع ومدة الحصة المناسبة لك، ثم اختر التقسيمة التي تناسب ذلك لا العكس.', 'Decide how many days you can truly commit to each week and how long a session can last, then pick the split that fits, not the other way round.']] },
        { h: ['أشهر التقسيمات', 'Common splits'], ul: [
          ['Full Body (2–4 أيام): تردد عالٍ لكل عضلة، مناسب للمبتدئين وضيق الوقت.', 'Full Body (2–4 days): high frequency per muscle, great for beginners and tight schedules.'],
          ['Upper / Lower (4 أيام): توازن جيد بين الحجم والتعافي.', 'Upper / Lower (4 days): a good balance of volume and recovery.'],
          ['Push / Pull / Legs (3–6 أيام): مرن ويتيح حجمًا أكبر لكل عضلة.', 'Push / Pull / Legs (3–6 days): flexible and allows more volume per muscle.'],
          ['Anterior / Posterior (4–5 أيام): توزيع حسب السلسلة الحركية الأمامية والخلفية.', 'Anterior / Posterior (4–5 days): organised by front and back movement chains.'],
          ['Arnold Split (6 أيام): صدر وظهر، ثم أكتاف وذراع، ثم أرجل، وتتكرر.', 'Arnold Split (6 days): chest & back, shoulders & arms, legs, repeated.']
        ], fig: 'week', cap: ['مثال أسبوعي: Upper / Lower بأربعة أيام', 'Weekly example: 4-day Upper / Lower'] },
        { h: ['قواعد بسيطة للاختيار', 'Simple selection rules'], ul: [
          ['تدريب كل عضلة نحو مرتين أسبوعيًا نقطة بداية جيدة لمعظم المتدربين.', 'Training each muscle about twice a week is a good default for most people.'],
          ['كلما قلّت الأيام المتاحة مال الاختيار إلى Full Body أو Upper / Lower.', 'The fewer days you have, the more Full Body or Upper / Lower makes sense.'],
          ['لا تغيّر التقسيمة إلا عند توقف التقدم أو عدم ملاءمتها لجدولك.', 'Change your split only when progress stalls or it no longer fits your schedule.']
        ] }
      ]
    },
    {
      slug: 'progressive-overload', cat: 'science', difficulty: 'intermediate', min: 5,
      related: ['training-volume', 'recovery-sleep', 'choose-split'],
      cta: ['workout-builder.html', 'أنشئ خطتك وسجّل تقدمك', 'Build your plan and track progress'],
      title: ['التحميل التدريجي (Progressive Overload)', 'Progressive Overload'],
      intro: ['العضلات تتكيف مع ما يُطلب منها. للاستمرار في التطور يجب أن يزيد المطلوب منها تدريجيًا بمرور الأسابيع.', 'Muscles adapt to what is asked of them. To keep improving, the demand must increase gradually over the weeks.'],
      sections: [
        { h: ['الفكرة الأساسية', 'The core idea'], p: [['إذا كررت نفس الحصة بنفس الأوزان إلى ما لا نهاية فسيتوقف التكيف. التحميل التدريجي يعني رفع التحدي بخطوات صغيرة يمكن للجسم استيعابها.', 'If you repeat the same session with the same weights forever, adaptation stops. Progressive overload means raising the challenge in small steps the body can absorb.']] },
        { h: ['طرق زيادة التحدي', 'Ways to raise the challenge'], ul: [
          ['زيادة الوزن.', 'Add weight.'],
          ['زيادة التكرارات بنفس الوزن.', 'Add reps at the same weight.'],
          ['زيادة عدد المجموعات تدريجيًا.', 'Add sets gradually.'],
          ['تحسين جودة الأداء ومدى الحركة والتحكم.', 'Improve technique, range of motion and control.'],
          ['تقليل فترات الراحة مع الحفاظ على جودة الأداء.', 'Shorten rest while keeping quality.']
        ], fig: 'overload', cap: ['تقدم تدريجي عبر الأسابيع (رسم توضيحي)', 'Gradual progress across weeks (illustration)'] },
        { h: ['التدرج المزدوج: مثال', 'Double progression: an example'], p: [['اختر نطاق تكرارات، ولا ترفع الوزن إلا عندما تبلغ أعلى النطاق في كل المجموعات:', 'Pick a rep range and only add weight once you reach the top of the range on every set:']], code: '3 sets × 8–12 reps\nWeek 1: 8, 8, 7   → keep weight\nWeek 3: 12, 12, 11 → keep weight\nWeek 4: 12, 12, 12 → add a small load, restart near 8' },
        { h: ['تنبيهات مهمة', 'Important cautions'], ul: [
          ['سجّل تمارينك لتعرف أين تتقدم.', 'Log your training so you can see where you progress.'],
          ['لا تضحِّ بجودة الأداء من أجل رقم أكبر.', 'Do not sacrifice form for a bigger number.'],
          ['يبطؤ التقدم مع الخبرة، وهذا طبيعي.', 'Progress slows with experience, which is normal.'],
          ['عند تراكم الإجهاد فكّر في أسبوع تخفيف (Deload).', 'When fatigue accumulates, consider a deload week.']
        ] }
      ]
    },
    {
      slug: 'recovery-sleep', cat: 'recovery', difficulty: 'beginner', min: 6,
      related: ['progressive-overload', 'training-volume', 'calories-energy-balance'],
      title: ['الاستشفاء والنوم', 'Recovery and Sleep'],
      intro: ['العضلات لا تنمو أثناء التمرين بل أثناء التعافي منه. النوم والراحة جزء من البرنامج وليسا رفاهية.', 'Muscles do not grow during the workout but while recovering from it. Sleep and rest are part of the program, not a luxury.'],
      sections: [
        { h: ['دورة التكيف', 'The adaptation cycle'], p: [['التمرين يسبب إجهادًا مؤقتًا، ثم يأتي التعافي، ثم يتكيف الجسم ليصبح أقوى قليلًا. الإخلال بأي حلقة يبطئ التقدم.', 'Training causes temporary stress, recovery follows, and the body adapts to become slightly stronger. Breaking any link slows progress.']], fig: 'recovery', cap: ['حلقة التدريب والتعافي والتكيف', 'The train–recover–adapt loop'] },
        { h: ['النوم', 'Sleep'], p: [['يحتاج معظم البالغين إلى نحو 7–9 ساعات نوم ليلًا. قلة النوم ترتبط بانخفاض الأداء والتركيز وتغير الشهية.', 'Most adults need about 7–9 hours of sleep a night. Short sleep is linked with lower performance, poorer focus and changes in appetite.']], ul: [
          ['حافظ على مواعيد نوم واستيقاظ ثابتة.', 'Keep consistent sleep and wake times.'],
          ['تجنب الكافيين في ساعات المساء المتأخرة.', 'Avoid caffeine late in the day.'],
          ['اجعل الغرفة مظلمة وهادئة ومعتدلة الحرارة.', 'Keep the room dark, quiet and cool.'],
          ['قلل الشاشات قبل النوم بوقت كافٍ.', 'Cut screen time well before bed.']
        ] },
        { h: ['عوامل أخرى للاستشفاء', 'Other recovery levers'], ul: [
          ['طاقة وبروتين كافيان على مدار اليوم.', 'Enough energy and protein through the day.'],
          ['الترطيب وإدارة التوتر.', 'Hydration and stress management.'],
          ['أيام راحة مجدولة وأسابيع تخفيف عند الحاجة.', 'Scheduled rest days and deload weeks when needed.']
        ] },
        { h: ['علامات نقص التعافي', 'Signs of under-recovery'], p: [['إرهاق مستمر، تراجع الأداء لأسابيع، اضطراب النوم أو المزاج. خفّف الحمل وحسّن النوم. وإذا استمر الألم أو ظهرت إصابة فاستشر مختصًا.', 'Persistent fatigue, performance dropping for weeks, disturbed sleep or mood. Reduce load and improve sleep. If pain persists or an injury appears, see a professional.']] }
      ]
    },
    {
      slug: 'training-volume', cat: 'training', difficulty: 'intermediate', min: 6,
      related: ['choose-split', 'progressive-overload', 'recovery-sleep'],
      cta: ['workout-builder.html', 'اضبط حجمك في المنشئ', 'Tune your volume in the builder'],
      title: ['فهم الحجم التدريبي (Training Volume)', 'Understanding Training Volume'],
      intro: ['الحجم التدريبي من أهم متغيرات البرنامج، لكن «الأكثر» ليس دائمًا «الأفضل». المهم هو الحجم الذي تستطيع التعافي منه.', 'Training volume is one of the most important program variables, but “more” is not always “better”. What matters is the volume you can recover from.'],
      sections: [
        { h: ['ما هو الحجم؟', 'What is volume?'], p: [['يُقاس الحجم عادةً بعدد المجموعات الفعلية الشاقة لكل عضلة في الأسبوع. وهناك مقياس آخر هو الحمل الكلي (المجموعات × التكرارات × الوزن).', 'Volume is usually measured as the number of hard working sets per muscle per week. Another measure is volume load (sets × reps × weight).']] },
        { h: ['العلاقة بين الحجم والنتائج', 'Volume versus results'], p: [['تشير الأبحاث إلى أن زيادة المجموعات ترتبط عمومًا بنمو أكبر حتى حد معين، ثم تقل الفائدة المضافة. تختلف النقطة المثلى من شخص لآخر.', 'Research suggests more sets generally relate to more growth up to a point, after which the added benefit shrinks. The sweet spot differs between people.']], fig: 'volume', cap: ['منحنى توضيحي لتناقص العائد (بدون أرقام دقيقة)', 'Illustrative diminishing-returns curve (no exact numbers)'] },
        { h: ['كيف تضبط حجمك؟', 'How to tune your volume'], ul: [
          ['ابدأ من الجزء المنخفض من نطاقك وارفع تدريجيًا.', 'Start at the lower end of your range and build gradually.'],
          ['أضف مجموعة أو مجموعتين فقط عند توقف التقدم مع بقاء التعافي جيدًا.', 'Add one or two sets only when progress stalls and recovery is still good.'],
          ['خفّض الحجم إذا تراجع الأداء أو النوم.', 'Reduce volume if performance or sleep declines.'],
          ['وزّع الحجم على حصتين أو أكثر في الأسبوع لكل عضلة.', 'Spread volume over two or more sessions per muscle each week.'],
          ['احسب المجموعات الجادة القريبة من الفشل، وتذكر أن بعض التمارين تُدرِّب عضلات إضافية.', 'Count hard sets near failure, and remember some lifts also train secondary muscles.']
        ] }
      ]
    },
    {
      slug: 'rpe-rir-effort', cat: 'science', difficulty: 'intermediate', min: 6,
      related: ['progressive-overload', 'training-volume', 'deload-fatigue'],
      cta: ['dashboard.html', 'سجّل جلساتك في لوحة التدريب', 'Log sessions in Dashboard'],
      title: ['مقياس الجهد RPE والعدّات المتبقية RIR', 'Training Intensity: RPE and Reps in Reserve (RIR)'],
      intro: ['الوزن على البار لا يخبرك بكل شيء؛ ما يحدد التحفيز الفعلي هو مدى قرب مجموعتك من الفشل العضلي مع الحفاظ على جودة الأداء.', 'Weight on the bar alone does not tell the whole story; real stimulus comes from how close a set gets to muscular failure while keeping sound form.'],
      sections: [
        { h: ['ما الفرق بين RPE و RIR؟', 'What is the difference between RPE and RIR?'], p: [['مقياس RPE يعبّر عن صعوبة المجموعة من 1 إلى 10، بينما يشير RIR (العدّات في الاحتياط) إلى عدد التكرارات النظيفة التي كان بإمكانك أداؤها قبل الفشل العضلي.', 'RPE rates set difficulty from 1 to 10, while RIR (Reps in Reserve) counts how many clean reps you could still perform before reaching failure.']], code: 'RPE 10  = 0 RIR  (أقصى جهد / فشل تام)\nRPE 9   = 1 RIR  (بقيت عدّة واحدة واضحة)\nRPE 8   = 2 RIR  (بقيت عدّتان — نطاق مثالي لمعظم الحصص)\nRPE 7   = 3 RIR  (مجموعة تحضيرية أو سرعة عالية)\nRPE 6   = 4+ RIR (إحماء أو جهد خفيف)' },
        { h: ['لماذا التدريب حول 1–3 RIR عملي أكثر؟', 'Why 1–3 RIR works better long term'], ul: [
          ['يمنحك تحفيزًا عضليًا عاليًا دون استنزاف عصبي مفرط في كل تمرين.', 'Delivers strong hypertrophy stimulus without excessive neural fatigue every session.'],
          ['يحافظ على ثبات الأداء الحركي في الحركات المركبة مثل السكوات والبنش.', 'Preserves clean technique on demanding compounds like squats and presses.'],
          ['يترك مساحة لتمارين العزل لتصل بأمان إلى RPE 9–10 عند الحاجة.', 'Leaves room to push safer isolation movements closer to RPE 9–10 when appropriate.']
        ], fig: 'overload', cap: ['استخدام RIR يوازن بين التحفيز والقدرة على التقدم الأسبوعي', 'Using RIR balances stimulus with sustainable weekly progress'] },
        { h: ['كيف تتقن التقدير؟', 'How to calibrate your gauge'], ul: [
          ['راقب سرعة آخر عدّتين: إذا تباطأت السرعة بشكل واضح رغم بذل أقصى عزم، فأنت غالبًا قريب من 1–2 RIR.', 'Watch bar speed on the final reps: noticeable slowdown despite full intent usually signals 1–2 RIR.'],
          ['اختبر الفشل الآمن أحيانًا في تمارين الأجهزة أو العزل لمعايرة تقديرك.', 'Occasionally test true effort safely on machines or isolation lifts to calibrate your estimate.'],
          ['سجّل الجهد بجانب الأوزان والتكرارات لتقرأ تقدمك بدقة.', 'Log perceived effort alongside weights and reps for sharper progression tracking.']
        ] }
      ]
    },
    {
      slug: 'warmup-mobility', cat: 'basics', difficulty: 'beginner', min: 5,
      related: ['hypertrophy-technique', 'recovery-sleep', 'choose-split'],
      cta: ['exercises.html', 'استكشف أداء التمارين الصحيح', 'Explore Exercise Library'],
      title: ['الإحماء الذكي وتقليل احتمالية الإصابات', 'Smart Warm-Ups and Injury Risk Reduction'],
      intro: ['الإحماء الجيد لا يضيع وقتك ولا يرهقك؛ بل يرفع حرارة العضلات، يهيئ المفاصل، ويحسّن أداءك من أول مجموعة عمل.', 'A focused warm-up neither wastes time nor drains energy; it warms tissue, preps joints, and sharpens output from your first working set.'],
      sections: [
        { h: ['مرحلتا الإحماء الفعّال', 'Two stages of an effective warm-up'], ul: [
          ['إحماء عام (3–5 دقائق): حركة خفيفة مثل المشي السريع أو الدراجة لرفع النبض وحرارة الجسم قليلًا.', 'General prep (3–5 min): light cycling, brisk walking, or dynamic sweeps to gently raise core temperature.'],
          ['إحماء خاص بالحركة: مجموعات متدرجة من نفس التمرين الأول بأوزان تصاعدية دون إجهاد.', 'Movement-specific ramp: progressive sets of your first lift using lighter loads without fatigue.']
        ], code: 'مثال لوزن عمل 100 كجم (أو تمرينك الأساسي):\nSet 1: 40–50% × 8 reps (تحكم كامل، راحة 45 ثانية)\nSet 2: 70% × 4–5 reps   (تفعيل السرعة والثبات)\nSet 3: 85% × 2 reps     (تهيئة عصبية للوزن الثقيل)\n→ ثم ابدأ مجموعات العمل الفعلية' },
        { h: ['أخطاء شائعة قبل الحديد', 'Common pre-lifting mistakes'], ul: [
          ['الإطالة الثابتة الطويلة قبل الأوزان الثقيلة قد تقلل القوة اللحظية مؤقتًا.', 'Long static holds right before heavy lifting can briefly blunt peak force.'],
          ['الدخول المباشر على وزن العمل الأول يزيد التصلب ويضعف التحكم في المدى.', 'Jumping straight into working weight limits joint feel and control.'],
          ['تعب الإحماء: مجموعات الإحماء ليست مجموعات عمل؛ لا تصل فيها للإرهاق.', 'Warm-up fatigue: ramp-up sets prepare you—never take them near failure.']
        ] },
        { h: ['علامات الجاهزية', 'Readiness cues'], p: [['عندما تشعر بانسيابية المفصل ودفء العضلة وثبات التوازن، فأنت جاهز لبدء الحصة. خصص دقيقتين فقط للمفاصل الأساسية في تمارين اليوم مثل الكتفين والورك.', 'Once joints glide smoothly and your brace feels solid, you are ready to work. Spend two minutes priming only the main joints used in that day’s lifts.']] }
      ]
    },
    {
      slug: 'deload-fatigue', cat: 'recovery', difficulty: 'intermediate', min: 5,
      related: ['recovery-sleep', 'training-volume', 'rpe-rir-effort'],
      cta: ['dashboard.html', 'تابع استمراريتك في التقويم', 'Monitor consistency in Calendar'],
      title: ['إدارة الإجهاد التراكمي وأسبوع التخفيف (Deload)', 'Managing Fatigue and When to Take a Deload Week'],
      intro: ['الاستمرارية الذكية لا تعني الضغط بأقصى طاقة كل أسبوع بلا توقف. أسبوع التخفيف أداة مخططة لتصفية الإجهاد واستعادة زخم التقدم.', 'Smart consistency does not mean grinding at max output nonstop. A planned deload clears accumulated fatigue so strength and growth can keep climbing.'],
      sections: [
        { h: ['كيف يظهر الإجهاد التراكمي؟', 'Signs of accumulated fatigue'], ul: [
          ['ثبات أو تراجع التكرارات في تمارين كنت تتطور فيها بثبات.', 'Strength or reps stall and dip across lifts that were steadily progressing.'],
          ['انزعاج متكرر في الأوتار أو المفاصل مع صعوبة استكمال الإحماء.', 'Nagging joint or tendon tightness that lingers past your warm-up.'],
          ['ضعف جودة النوم أو فقدان الرغبة في التمرين لعدة جلسات متتالية.', 'Restless sleep or unusually low drive across multiple consecutive sessions.']
        ], fig: 'recovery', cap: ['تبديد الإجهاد يسمح للتكيّف بالظهور في صورة أداء أعلى', 'Dissipating fatigue lets fitness adaptations express cleanly'] },
        { h: ['كيف تنفذ أسبوع Deload عمليًا؟', 'How to structure a practical deload'], p: [['لا تحتاج إلى التوقف التام عن الصالة؛ حافظ على الحركة والمهارة مع خفض الحجم والجهد:', 'You rarely need complete inactivity; preserve movement skill while dropping volume and proximity to failure:']], ul: [
          ['خفّض عدد المجموعات إلى النصف تقريبًا (مثلًا من 4 مجموعات إلى 2).', 'Cut working sets roughly in half (for example, 4 sets down to 2).'],
          ['أبقِ الشدة مريحة حول 3–4 RIR أو خفّض الوزن بنسبة 10–15%.', 'Keep effort comfortable around 3–4 RIR or trim load by 10–15%.'],
          ['حافظ على البروتين والنوم الجيد خلال الأسبوع ليتسارع التعافي.', 'Maintain solid protein intake and sleep quality throughout the week.']
        ] },
        { h: ['مخطط أم عند الحاجة؟', 'Scheduled vs reactive deloads'], p: [['المبتدئون يتعافون غالبًا بأيام الراحة الأسبوعية ولا يحتاجون تخفيفًا متكررًا، بينما يستفيد المتوسطون والمتقدمون من تخفيف مخطط كل 5–8 أسابيع أو عند ظهور علامات الإجهاد.', 'Beginners often recover well via normal weekly rest days, whereas intermediate lifters benefit from a planned deload every 5–8 weeks or whenever fatigue signals stack up.']] }
      ]
    },
    {
      slug: 'hypertrophy-technique', cat: 'training', difficulty: 'beginner', min: 6,
      related: ['warmup-mobility', 'progressive-overload', 'rpe-rir-effort'],
      cta: ['anatomy.html', 'تعرّف على العضلات المستهدفة', 'Explore Muscle Anatomy'],
      title: ['جودة الأداء الحركي: المدى الكامل والتمبو وترتيب التمارين', 'Execution Quality: Full Range, Tempo, and Exercise Order'],
      intro: ['تفصيلان صغيران يصنعان فارقًا ضخمًا في البناء العضلي: التحكم في مرحلة النزول، واختيار ترتيب ذكي لتمارين الجلسة.', 'Two small execution details multiply training results: controlling the lowering phase and ordering lifts intentionally within a session.'],
      sections: [
        { h: ['المدى الكامل والتحكم في النزول (Eccentric)', 'Full range and eccentric control'], p: [['تُظهر الأبحاث أن التمدد العضلي تحت حمل مضبوط في أقصى مدى آمن يحفّز النمو بشكل فعّال. إسقاط الوزن بسرعة يسرق جزءًا كبيرًا من التمرين.', 'Evidence shows loading muscles cleanly through a deep, joint-safe stretch stimulates strong hypertrophy. Dropping the weight fast forfeits much of the stimulus.']], ul: [
          ['أنزل الوزن بتحكم خلال 2–3 ثوانٍ دون فقدان الشد العضلي.', 'Lower the load under control over 2–3 seconds while keeping tension on the muscle.'],
          ['توقف لحظة قصيرة عند نقطة الاستطالة ثم ادفع بثبات.', 'Pause briefly in the stretched position, then drive smoothly.'],
          ['تجنب الزخم والتأرجح المبالغ فيه لتجنب تحويل الحمل عن العضلة الهدف.', 'Avoid excessive swinging that shifts load away from the target muscle.']
        ] },
        { h: ['كيف ترتب تمارين الجلسة؟', 'How to order exercises in a session'], ul: [
          ['1. التمارين المركبة الثقيلة والمهارية أولًا بينما التركيز والطاقة في أعلى مستوى.', '1. Heavy compounds and high-skill lifts first while focus and energy peak.'],
          ['2. التمارين الثانوية المتوسطة لدعم الحجم على العضلة نفسها أو المساعدة.', '2. Secondary multi-joint work next to build productive volume.'],
          ['3. تمارين العزل والأجهزة في النهاية لتركيز الجهد بأمان حتى مع تراكم التعب.', '3. Isolation lifts and machines last so you can push effort safely despite fatigue.']
        ] },
        { h: ['الثبات أولًا', 'Standardize your reps'], p: [['ثبّت شكل التكرار من الأسبوع الأول للأسبوع العاشر؛ عندها فقط يعني ارتفاع الأوزان أو التكرارات تطورًا عضليًا حقيقيًا.', 'Keep your rep standard identical from week one to week ten—only then do higher weights or reps represent true muscular progression.']] }
      ]
    },
    {
      slug: 'gym-equipment-guide', cat: 'training', difficulty: 'beginner', min: 6,
      related: ['hypertrophy-technique', 'signs-training-right', 'choose-split'],
      cta: ['exercises.html', 'استكشف المعدات والتمارين', 'Explore Equipment & Exercises'],
      title: ['دليل معدات الجيم: الأوزان الحرة مقابل الأجهزة والكابلات', 'Gym Equipment Guide: Free Weights vs Machines & Cables'],
      intro: ['الاختلاف بين البار والدمبل والأجهزة والكابلات لا يعني أن أحدها «أفضل مطلقًا»؛ لكل أداة دور ذكي يخدم هدفك ومستواك.', 'Barbells, dumbbells, machines, and cables are not rivals—each tool solves a different mechanical need depending on your goal and experience.'],
      sections: [
        { h: ['الأوزان الحرة (البار والدمبل)', 'Free weights (Barbells & Dumbbells)'], p: [['تمنحك حرية حركة كاملة وتدرّب عضلات التثبيت والتوازن إلى جانب العضلة الرئيسية. البار ممتاز للأوزان الثقيلة والتقدم الرقمي الدقيق، بينما يعالج الدمبل تفاوت القوة بين الجانبين.', 'Free weights teach balance and recruit stabilizing muscles alongside the prime mover. Barbells excel for heavy loading and precise progression, while dumbbells fix side-to-side imbalances.']], ul: [
          ['البار: مثالي للتمارين المركبة الأساسية مثل البنش والسكوات والتجديف.', 'Barbell: ideal for foundational compounds like presses, squats, and rows.'],
          ['الدمبل: يمنح مدى حركي أوسع وحرية لمفصل الكتف والرسغ.', 'Dumbbells: allow natural joint paths and deeper stretch.'],
          ['يحتاج تركيزًا أعلى في التوازن خاصة عند الاقتراب من الإجهاد.', 'Demands higher coordination when approaching fatigue.']
        ] },
        { h: ['الأجهزة الموجهة (Machines)', 'Selectorized & Plate-Loaded Machines'], p: [['تثبّت المسار الحركي وتلغي عبء التوازن، ما يسمح لك بالتركيز الكامل على عصر العضلة المستهدفة والوصول لأقصى جهد بأمان أعلى.', 'Machines lock the movement path and remove balance demands, letting you direct effort cleanly into the target muscle and push safely close to failure.']], ul: [
          ['ممتازة للمبتدئين لتعلّم النمط الحركي بسرعة وأمان.', 'Great for beginners learning clean movement patterns safely.'],
          ['مناسبة جدًا لتمارين النهاية والعزل عندما يكون الجسد متعبًا.', 'Ideal late in sessions when systemic fatigue is already high.'],
          ['ضبط ارتفاع المقعد والذراع ضروري ليطابق محور الجهاز محور مفصلك.', 'Adjusting seat height and lever arms so the cam aligns with your joint is essential.']
        ] },
        { h: ['الكابلات (Cables)', 'Cable Stations'], p: [['توفر شدًا مستمرًا على العضلة طوال مدى الحركة عكس بعض الأوزان الحرة التي يقل فيها التوتر في جزء من الحركة.', 'Cables maintain steady tension across the entire range of motion, unlike free weights where gravity drops resistance at certain angles.']], ul: [
          ['تتيح ضبط زاوية السحب لتطابق اتجاه ألياف العضلة.', 'Let you match pull angles directly to muscle fiber orientation.'],
          ['مرونة عالية لتمارين الصدر والكتف الجانبي والظهر والذراعين.', 'Versatile for flyes, lateral raises, rows, and arm isolation.']
        ] }
      ]
    },
    {
      slug: 'bad-foods-pitfalls', cat: 'nutrition', difficulty: 'beginner', min: 6, disc: true,
      related: ['healthy-eating-blueprint', 'calories-energy-balance', 'food-labels'],
      cta: ['nutrition.html', 'احسب احتياجك وخطتك الغذائية', 'Open Nutrition Center'],
      title: ['الأكل السيء والعادات التي تهدم نتائج التمرين (وبدائلها)', 'Diet Pitfalls That Sabotage Your Training (And Smart Swaps)'],
      intro: ['المشكلة نادرًا ما تكون في وجبة مفتوحة مرة في الأسبوع، بل في السعرات السريعة والمخفية التي ترفع الطاقة الداخلة دون شبع أو تغذية حقيقية.', 'Progress is rarely ruined by an occasional treat; it is eroded daily by calorie-dense, low-satiety habits that leave you hungry and under-recovered.'],
      sections: [
        { h: ['أبرز مصادر السعرات المخفية', 'Biggest hidden calorie traps'], ul: [
          ['السعرات السائلة: المشروبات الغازية، القهوة المحلاة بالكريمة، والعصائر المعبأة ترفع السعرات دون أي إحساس بالشبع.', 'Liquid calories: sodas, sugary coffee drinks, and bottled juices add hundreds of calories with near-zero fullness.'],
          ['الزيوت والصوصات الثقيلة: ملعقة زيت أو مايونيز زائدة قد تضيف 120–180 كالوري لوجبة تبدو «خفيفة».', 'Heavy oils and sauces: extra cooking oil or creamy dressings quietly add 150+ calories to an otherwise light meal.'],
          ['المخبوزات والوجبات المقلية العميقة: تجمع بين الكربوهيدرات المكررة والدهون المتحولة، فترفع الطاقة سريعًا ثم تتركك خاملًا وجائعًا.', 'Deep-fried snacks and pastries: combine refined flour with heavy fats, spiking hunger quickly after a short energy crash.']
        ], fig: 'balance', cap: ['السعرات العالية من أطعمة قليلة الشبع تصنع فائضًا غير مقصود', 'Low-satiety calorie-dense foods easily create an unintended surplus'] },
        { h: ['خرافة الحرمان التام مقابل قاعدة 80/20', 'All-or-nothing restriction vs 80/20 balance'], p: [['المنع القاسي يقود غالبًا لنوبات شراهة تعيدك لنقطة الصفر. خصص 80–90% من أكلك لمصادر طبيعية غنية بالبروتين والألياف، واترك 10–20% بوعي ضمن سعراتك.', 'Extreme restriction often triggers rebound binge cycles. Anchor 80–90% of intake on whole protein- and fiber-rich foods while fitting 10–20% flexible treats mindfully.']] },
        { h: ['بدائل عملية سريعة', 'Practical everyday swaps'], code: 'مشروب غازي أو عصير محلى  ← ماء بارد / صودا لايت / فاكهة كاملة\nبطاطس مقلية بالزيت       ← بطاطس مشوية بالفرن أو Air Fryer بتوابل\nسناكس وحلويات سريعة       ← زبادي يوناني + فاكهة + رشة قرفة أو مكسرات\nصوصات دسمة ثقيلة          ← مستردة، زبادي متبل، ليمون وخل أعشاب' }
      ]
    },
    {
      slug: 'healthy-eating-blueprint', cat: 'nutrition', difficulty: 'beginner', min: 7, disc: true,
      related: ['bad-foods-pitfalls', 'macronutrients', 'recovery-sleep'],
      cta: ['nutrition.html', 'اكتشف حاسبة التغذية المتوازنة', 'Open Calorie & Nutrition Guide'],
      title: ['خريطة الأكل الصحي: كيف تبني وجبة متكاملة للعضلات والطاقة؟', 'Healthy Eating Blueprint: Building Balanced Muscle-Friendly Meals'],
      intro: ['الأكل الصحي للاعب الحديد لا يعني طعامًا مملًا أو معقدًا؛ السر في تجميع الطبق من أربعة عناصر واضحة تناسب ميزانيتك وأكل البيت.', 'Healthy fitness nutrition does not require bland meals or expensive supplements—just a simple four-part plate built from everyday whole foods.'],
      sections: [
        { h: ['قاعدة الطبق الرياضي المتوازن', 'The four-part athlete plate'], ul: [
          ['ربع إلى ثلث الطبق بروتين صافي: صدر دجاج، لحم قليل الدهن، سمك، تونة، بيض، جبن قريش، زبادي يوناني، أو عدس وفول.', 'Protein anchor: chicken breast, lean beef, fish, eggs, cottage cheese, Greek yogurt, or lentils.'],
          ['ربع إلى نصف الطبق كربوهيدرات نظيفة حسب نشاطك: أرز، شوفان، بطاطس، بطاطا حلوة، خبز حبوب كاملة، أو فاكهة.', 'Smart carbs scaled to activity: rice, oats, potatoes, sweet potatoes, whole-grain bread, or fruit.'],
          ['خضروات ملونة في كل وجبة: تمنحك الألياف للشبع، الفيتامينات، وتسهّل الهضم وامتصاص العناصر.', 'Colorful vegetables: supply fiber for fullness, micronutrients, and smooth digestion.'],
          ['دهون صحية بكمية موزونة: زيت زيتون، أفوكادو، صفار بيض، أو حفنة مكسرات لدعم الهرمونات والمفاصل.', 'Measured healthy fats: olive oil, egg yolks, avocado, or a small handful of nuts for hormone support.']
        ], fig: 'macros', cap: ['توزيع العناصر يضمن طاقة التمرين وبناء الأنسجة والشبع', 'Balancing protein, carbs, and fat supports performance and fullness'] },
        { h: ['ماذا تأكل قبل التمرين وبعده؟', 'Pre-workout and post-workout simplicity'], p: [['قبل التمرين بـ 60–90 دقيقة ركّز على كربوهيدرات سهلة الهضم مع بروتين خفيف ودهون قليلة لتجنب الثقل. بعد التمرين خلال ساعتين تناول وجبة طبيعية فيها بروتين وكربوهيدرات لتعويض الجلايكوجين وبدء التعافي.', '60–90 minutes pre-workout, prioritize easily digested carbs plus light protein and low fat. Within a couple of hours post-workout, have a solid protein-and-carb meal to refuel and recover.']], code: 'قبل التمرين: موزة + زبادي يوناني أو شوفان بحليب خفيف\nبعد التمرين: أرز + صدر دجاج أو سمك مشوي + طبق سلطة خضراء' },
        { h: ['الماء والانتظام', 'Hydration and consistency'], p: [['الجفاف البسيط يخفض القوة والتركيز سريعًا. اجعل شرب الماء عادة موزعة طوال اليوم خصوصًا قبل وأثناء التمرين، ولا تنتظر العطش الشديد.', 'Even mild dehydration drops strength and focus quickly. Spread water intake evenly across the day rather than chugging it right before bed.']] }
      ]
    },
    {
      slug: 'cardio-fat-loss-muscle', cat: 'science', difficulty: 'intermediate', min: 6,
      related: ['calories-energy-balance', 'recovery-sleep', 'bmr-tdee'],
      cta: ['nutrition.html', 'احسب إنفاقك اليومي وسعراتك', 'Calculate TDEE & Calories'],
      title: ['الدليل الذكي للكارديو: كيف تحرق الدهون وتحافظ على عضلاتك؟', 'Smart Cardio Guide: Burn Fat Without Hurting Muscle Growth'],
      intro: ['الكارديو أداة رائعة للقلب واللياقة وزيادة حرق الطاقة، لكنه إذا أُسيء توقيته أو المبالغة فيه قد يزاحم استشفاء عضلاتك.', 'Cardio boosts heart health, work capacity, and daily calorie burn—yet poorly timed or excessive cardio can eat into recovery and leg strength.'],
      sections: [
        { h: ['LISS أم HIIT: أيهما يناسبك؟', 'LISS vs HIIT: Choosing the right gear'], ul: [
          ['كارديو منخفض إلى متوسط الشدة (LISS / Zone 2): مثل المشي السريع على مائل أو الدراجة الثابتة بنبض يسمح بالكلام بجمل قصيرة. سهل التعافي ولا يرهق المفاصل أو الساقين.', 'Low-to-moderate steady state (LISS / Zone 2): brisk incline walking or steady cycling at a conversational pace. Easy to recover from with minimal soreness.'],
          ['الكارديو المتقطع عالي الشدة (HIIT): جولات قصيرة عنيفة تتبعها راحة. يختصر الوقت ويرفع اللياقة اللاهوائية لكنه يستهلك الجهاز العصبي ويشبه تمرين أرجل ثقيل.', 'High-intensity intervals (HIIT): short all-out bursts with rest. Time-efficient for conditioning, yet neurally taxing and similar to heavy lower-body fatigue.']
        ] },
        { h: ['أفضل توقيت وكمية للكارديو', 'Best timing and weekly dose'], ul: [
          ['اجعل تمارين الحديد أولًا عندما تكون طاقتك في قمتها، ثم نفّذ الكارديو بعد الحديد أو في يوم منفصل.', 'Prioritize resistance training first while energy is fresh; perform cardio after lifting or on separate days.'],
          ['نقطة بداية متوازنة: 2–4 حصص أسبوعيًا لمدة 20–35 دقيقة لكل حصة، أو استهدف 8,000–10,000 خطوة يوميًا.', 'A balanced baseline is 2–4 weekly sessions of 20–35 minutes, paired with 8,000–10,000 daily steps.'],
          ['لا تحاول حرق دهون سوء التغذية بساعات كارديو طويلة؛ العجز الغذائي المعتدل أسهل وألطف على العضلات.', 'Never try to out-run a poor diet with endless cardio—moderate calorie control preserves far more muscle.']
        ], fig: 'recovery', cap: ['الكمية الصحيحة من الكارديو تدعم الاستشفاء وتزيد لياقة العمل بين المجموعات', 'Well-dosed cardio improves between-set recovery without overloading fatigue'] },
        { h: ['سلاح الـ NEAT الصامت', 'The quiet power of daily steps (NEAT)'], p: [['المشي اليومي والحركة خارج الجيم تحرق مئات السعرات أسبوعيًا دون أي ضغط عصبي أو إعاقة لنمو عضلات الأرجل.', 'Daily walking outside the gym burns substantial energy every week without stressing joints or blunting leg hypertrophy.']] }
      ]
    },
    {
      slug: 'signs-training-right', cat: 'basics', difficulty: 'beginner', min: 6,
      related: ['hypertrophy-technique', 'progressive-overload', 'rpe-rir-effort'],
      cta: ['anatomy.html', 'راجع العضلات المستهدفة لكل تمرين', 'Inspect Muscle Anatomy'],
      title: ['كيف تعرف أنك تتمرن بشكل صحيح؟ 7 علامات حقيقية للتقدم', 'How to Know You Are Training Correctly: 7 Real Signs'],
      intro: ['العرق الغزير أو ألم العضلات المبرح في اليوم التالي ليسا مقياسًا لجودة التمرين. إليك الإشارات الفعلية التي تؤكد أنك على المسار الصحيح.', 'Heavy sweating or crippling soreness the next day are unreliable metrics. Here are seven concrete signs that prove your training is genuinely working.'],
      sections: [
        { h: ['الـ 7 علامات الحقيقية', 'The 7 reliable indicators'], ul: [
          ['1. تحس بالشد في العضلة الهدف لا في المفصل: مثلًا تشعر بالصدر في البنش لا بآلام حادة في الكتف الأمامي.', '1. Tension lands in the target muscle, not sharp joint pain.'],
          ['2. ثبات التكنيك في آخر عدّتين: تتباطأ السرعة لصعوبة الوزن مع بقاء المسار نظيفًا دون تأرجح عشوائي.', '2. Form holds on the final reps: bar speed slows naturally without wild swinging.'],
          ['3. تطور الأرقام عبر الأسابيع: زيادة عدة واحدة أو كيلو صغير بنفس الأداء النظيف دليل نمو حقيقي.', '3. Logbook numbers trend upward over weeks using the same strict rep standard.'],
          ['4. مدى حركي كامل وتحكم في النزول: لا تقصّر الحركة كلما زاد الوزن.', '4. Full controlled range of motion stays consistent even as loads climb.'],
          ['5. تعافٍ بين الحصص دون آلام مزمنة: تصل لحصتك التالية وأنت مستعد بدنيًا لا محطم.', '5. You recover cleanly between sessions without nagging tendon aches.'],
          ['6. توازن الضخ العضلي والاتصال العصبي: تشعر بالعضلة تعمل بوضوح خلال المجموعة.', '6. Mind-muscle connection and blood pump match the muscles the lift is meant to train.'],
          ['7. انتظام الطاقة والنوم والشهية: إشارة أن حجمك التدريبي مناسب لقدرة جسمك على التكيّف.', '7. Stable sleep, drive, and recovery prove your training volume matches your recovery capacity.']
        ], fig: 'overload', cap: ['ثبات جودة الأداء مع صعود الأرقام هو أصدق برهان على صحة تدريبك', 'Consistent rep standards paired with rising numbers are the clearest proof of real progress'] },
        { h: ['إشارات تحذيرية تستدعي التعديل', 'Red flags that call for adjustment'], ul: [
          ['ألم وخزي حاد داخل المفصل أو الوتر أثناء الحركة — أوقف التمرين وصحّح الزاوية أو خفف الحمل.', 'Sharp pinching inside a joint or tendon—stop, adjust setup, or reduce load.'],
          ['تغيير شكل التمرين تمامًا كل أسبوع بحثًا عن وزن أثقل على حساب المدى الحركي.', 'Changing technique every week just to lift heavier with shorter range of motion.'],
          ['مقارنة أوزانك بغيرك بدل مقارنة أدائك اليوم بأدائك قبل شهر.', 'Comparing your lifts to others instead of comparing yourself to last month.']
        ] }
      ]
    }
  ]
};

// Optional article metadata. Real author and sources are kept when provided; nothing is invented.
window.ValhanArticles.list.forEach(article => {
  article.id = article.id || article.slug;
  article.author = article.author || null;
  article.sources = Array.isArray(article.sources) ? article.sources : [];
  article.difficulty = !article.difficulty || article.difficulty === 'unrated' ? 'unspecified' : article.difficulty;
});
