import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT_DIR = process.cwd();

globalThis.window = globalThis;

const DATA_FILES = [
  'js/data/exercises.js',
  'js/data/muscles.js',
  'js/data/equipment.js',
  'js/articles-data.js',
  'js/data/workout-plans.js',
  'js/data/help-center.js',
  'js/data/whats-new.js',
  'js/data/coach-config.js',
  'js/features/calorie-equations.js',
  'js/features/assistant/knowledge.js'
];

for (const rel of DATA_FILES) {
  const code = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8');
  vm.runInThisContext(code, { filename: rel });
}

const knowledge = globalThis.ValhanAssistantModules.knowledge;

test('Assistant knowledge loads complete platform datasets without missing catalogs', () => {
  const snap = knowledge.getSnapshot();
  assert.ok(snap.exercises.length >= 40, 'exercises catalog loaded');
  assert.equal(snap.muscles.length, 21, '21 muscle zones loaded');
  assert.ok(snap.equipment.length >= 6, 'equipment catalog loaded');
  assert.equal(snap.articles.length, 17, '17 academy articles loaded');
  assert.equal(snap.plans.length, 8, '8 workout splits loaded');
  assert.equal(snap.faqs.length, 16, '16 help center FAQs loaded');
  assert.ok(snap.updates.length >= 15, 'site updates changelog loaded');
  assert.equal(snap.equations.length, 3, '3 calorie equations loaded');
  assert.equal(snap.coach?.packages?.length, 4, '4 coaching packages loaded');
});

test('validateAction permits only verified platform paths and safe UI triggers', () => {
  const ext = knowledge.validateAction({ relPath: 'https://evil.example/phish', labelAr: 'x', labelEn: 'x' }, '..', 'en');
  assert.equal(ext, null);

  const proto = knowledge.validateAction({ relPath: 'javascript:alert(1)', labelAr: 'x', labelEn: 'x' }, '..', 'en');
  assert.equal(proto, null);

  const slash = knowledge.validateAction({ relPath: '//evil.example/a', labelAr: 'x', labelEn: 'x' }, '..', 'en');
  assert.equal(slash, null);

  const fakePage = knowledge.validateAction({ relPath: 'pages/nonexistent.html', labelAr: 'x', labelEn: 'x' }, '..', 'en');
  assert.equal(fakePage, null);

  const eq = knowledge.validateAction('equations', '..', 'en');
  assert.deepEqual(eq, {
    kind: 'link',
    href: '../pages/calorie-equations.html',
    relPath: 'pages/calorie-equations.html',
    label: 'Calorie equations guide'
  });

  const uiSettings = knowledge.validateAction('ui:settings', '..', 'ar');
  assert.deepEqual(uiSettings, { kind: 'ui', ui: 'settings', label: 'إعدادات المنصة' });

  const uiSaved = knowledge.validateAction('ui:saved', '.', 'en');
  assert.deepEqual(uiSaved, { kind: 'ui', ui: 'saved', label: 'Saved Hub' });
});

test('answerQuestion grounds coaching, developer, equations, tools, glossary, settings, and deep links accurately', () => {
  const coachRes = knowledge.answerQuestion('What are the coaching packages and prices?', { lang: 'en', root: '..' });
  assert.match(coachRes.text, /150 EGP/);
  assert.match(coachRes.text, /250 EGP/);
  assert.match(coachRes.text, /450 EGP/);
  assert.match(coachRes.text, /800 EGP/);
  assert.match(coachRes.text, /01044967064/);
  assert.match(coachRes.text, /@_mohameddhatem1/);
  assert.ok(coachRes.actions.some(a => a.relPath === 'pages/coach.html#coach-packages'));

  const devRes = knowledge.answerQuestion('من هو مطور الموقع Simo؟', { lang: 'ar', root: '.' });
  assert.match(devRes.text, /Simo/);
  assert.match(devRes.text, /HyperNest/);
  assert.ok(devRes.actions.some(a => a.relPath === 'pages/developer.html'));

  const eqRes = knowledge.answerQuestion('ما الفرق بين معادلات السعرات الثلاث؟', { lang: 'ar', root: '..' });
  assert.match(eqRes.text, /Mifflin/);
  assert.match(eqRes.text, /Harris/);
  assert.match(eqRes.text, /Katch/);
  assert.ok(eqRes.actions.some(a => a.relPath === 'pages/calorie-equations.html'));
  assert.ok(eqRes.actions.some(a => a.relPath === 'pages/nutrition.html#energy-calculator'));

  const toolsRes = knowledge.answerQuestion('Where can I compare two exercises or find alternatives?', { lang: 'en', root: '..' });
  assert.ok(toolsRes.actions.some(a => a.relPath === 'pages/exercises.html?tool=compare#exercise-tools'));
  assert.ok(toolsRes.actions.some(a => a.relPath === 'pages/exercises.html?tool=alternatives#exercise-tools'));

  const settingsRes = knowledge.answerQuestion('كيف أغير اللون الأساسي والمظهر؟', { lang: 'ar', root: '.' });
  assert.ok(settingsRes.actions.some(a => a.kind === 'ui' && a.ui === 'settings'));

  const backupRes = knowledge.answerQuestion('How do I export a JSON backup of my saved workouts?', { lang: 'en', root: '..' });
  assert.ok(backupRes.actions.some(a => a.kind === 'ui' && a.ui === 'saved'));
  assert.ok(backupRes.actions.some(a => a.relPath === 'pages/dashboard.html#backup-panel'));

  const muscleRes = knowledge.answerQuestion('أريد تمارين لعضلة الصدر', { lang: 'ar', root: '..' });
  assert.ok(muscleRes.actions.some(a => a.relPath === 'pages/anatomy.html?muscle=chest'));

  const glossaryRes = knowledge.answerQuestion('What does RPE mean?', { lang: 'en', root: '..' });
  assert.match(glossaryRes.text, /RPE/);
  assert.ok(glossaryRes.actions.some(a => a.relPath.startsWith('pages/academy.html?term=')));

  const articleRes = knowledge.answerQuestion('اقرأ مقال عن التخفيف المؤقت للحمل deload', { lang: 'ar', root: '..' });
  assert.ok(articleRes.actions.some(a => a.relPath === 'pages/article.html?a=deload-fatigue'));

  const splitRes = knowledge.answerQuestion('Tell me about the Arnold Split plan', { lang: 'en', root: '..' });
  assert.ok(splitRes.actions.some(a => a.relPath === 'pages/workout-plans.html?plan=arnold'));
});

test('Dynamic suggestions adapt to current page and active topic', () => {
  const nutritionDefault = knowledge.getSuggestions({ lang: 'en', page: 'nutrition' });
  assert.equal(nutritionDefault.length, 4);
  assert.ok(nutritionDefault.some(s => /equation|Katch|calorie/i.test(s)));

  const dashboardDefault = knowledge.getSuggestions({ lang: 'ar', page: 'dashboard' });
  assert.equal(dashboardDefault.length, 4);
  assert.ok(dashboardDefault.some(s => /نسخة احتياطية|JSON|محفوظ/i.test(s)));

  const topicShift = knowledge.getSuggestions({ lang: 'en', page: 'home', topic: 'coach' });
  assert.ok(topicShift.some(s => /coaching|packages|built/i.test(s)));
});

test('buildAiContext respects MAX_CONTEXT_FIELD_CHARS bounds and resolveLinksForAi attaches verified deep links', () => {
  const ctx = knowledge.buildAiContext({
    lang: 'en',
    page: 'nutrition',
    root: '..',
    question: 'bench press chest calories'
  });
  assert.ok(ctx.page.length <= 140);
  assert.ok(ctx.text.length <= 2000);
  assert.ok(ctx.exercises.length <= 3600);
  assert.ok(ctx.articles.length <= 3000);
  assert.ok(ctx.pages.length <= 700);
  assert.match(ctx.pages, /equations:\/pages\/calorie-equations\.html/);
  assert.match(ctx.pages, /coach:\/pages\/coach\.html/);

  const resolved = knowledge.resolveLinksForAi({
    question: 'Compare the 3 calorie equations',
    serverActions: ['nutrition', 'https://evil.test', 'developer'],
    lang: 'en',
    root: '..'
  });
  assert.ok(resolved.actions.some(a => a.relPath === 'pages/nutrition.html#energy-calculator' || a.relPath === 'pages/calorie-equations.html'));
  assert.ok(!resolved.actions.some(a => String(a.href || '').includes('evil.test')));
});
