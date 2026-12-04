import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MODEL,
  buildAssistantSystemInstruction,
  buildAssistantUserPrompt,
  createRateLimiter,
  parseAssistantOutput,
  resolveGeminiApiKey,
  resolveGeminiModel,
  validateAssistantPayload
} from './assistant-core.js';

test('resolveGeminiApiKey prefers VALHAN_GEMINI_KEY and keeps the legacy alias', () => {
  assert.equal(resolveGeminiApiKey({ VALHAN_GEMINI_KEY: ' primary ', GEMINI_API_KEY: 'legacy' }), 'primary');
  assert.equal(resolveGeminiApiKey({ GEMINI_API_KEY: ' legacy ' }), 'legacy');
  assert.equal(resolveGeminiApiKey({}), '');
});

test('resolveGeminiModel rejects deprecated models and uses gemini-3.5-flash-lite default', () => {
  assert.equal(resolveGeminiModel(''), DEFAULT_MODEL);
  assert.equal(resolveGeminiModel('gemini-2.0-flash'), DEFAULT_MODEL);
  assert.equal(resolveGeminiModel('gemini-1.5-pro'), DEFAULT_MODEL);
  assert.equal(resolveGeminiModel('gemini-4-hydrogen'), 'gemini-4-hydrogen');
  assert.equal(resolveGeminiModel('gemini-3.5-flash-lite'), 'gemini-3.5-flash-lite');
  assert.equal(resolveGeminiModel('gemini-3.1-flash-lite'), 'gemini-3.1-flash-lite');
});

test('validateAssistantPayload enforces fields, modes, languages, and bounds', () => {
  const invalid = validateAssistantPayload({ message: '', mode: 'friendly', language: 'ar', context: {}, history: [] });
  assert.equal(invalid.ok, false);
  assert.equal(invalid.status, 400);

  const badMode = validateAssistantPayload({ message: 'hi', mode: 'admin', language: 'en', context: {}, history: [] });
  assert.equal(badMode.ok, false);

  const valid = validateAssistantPayload({
    message: '  How do I bench press?  ',
    mode: 'coach',
    language: 'en',
    context: { page: 'exercises', text: 'Exercise Library', extraIgnored: 'skip' },
    history: [{ role: 'user', text: 'hello' }]
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.value.message, 'How do I bench press?');
  assert.equal(valid.value.context.extraIgnored, undefined);
});

test('parseAssistantOutput filters action allowlist, deduplicates, and caps reply length', () => {
  const raw = JSON.stringify({
    reply: 'Try the exercise library.',
    actions: ['exercises', 'https://evil.test', 'exercises', 'anatomy', 'academy', 'builder']
  });
  const parsed = parseAssistantOutput(raw);
  assert.equal(parsed.reply, 'Try the exercise library.');
  assert.deepEqual(parsed.actions, ['exercises', 'anatomy', 'academy']);

  const fenced = '```json\n{"reply":"OK","actions":["plans","unknown"]}\n```';
  assert.deepEqual(parseAssistantOutput(fenced), { reply: 'OK', actions: ['plans'] });
});

test('prompt builders and rate limiter work deterministically', () => {
  const sys = buildAssistantSystemInstruction('guide', 'ar');
  assert.match(sys, /Arabic/);
  assert.match(sys, /Guide/);

  const prompt = buildAssistantUserPrompt({
    message: 'اين التمارين؟',
    context: { page: 'home', text: 'VALHAN', pages: 'exercises:/pages/exercises.html', exercises: '', articles: '' },
    history: [{ role: 'user', text: 'مرحبا' }]
  });
  assert.match(prompt, /اين التمارين؟/);
  assert.match(prompt, /exercises:\/pages\/exercises\.html/);

  const allow = createRateLimiter({ windowMs: 60_000, maxPerWindow: 2 });
  assert.equal(allow('127.0.0.1', 1000), true);
  assert.equal(allow('127.0.0.1', 1100), true);
  assert.equal(allow('127.0.0.1', 1200), false);
  assert.equal(allow('127.0.0.1', 62_000), true);
});
