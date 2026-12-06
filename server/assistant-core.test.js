import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MODEL,
  buildAssistantSystemInstruction,
  buildAssistantUserPrompt,
  createRateLimiter,
  createConcurrencyLimiter,
  getGeminiErrorDetails,
  isRetryableGeminiError,
  parseRetryAfter,
  parseAssistantOutput,
  resolveGeminiApiKey,
  resolveGeminiModel,
  withGeminiRetry,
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

  const duplicateCurrentMessage = validateAssistantPayload({
    message: 'same question', mode: 'friendly', language: 'en', context: {},
    history: [{ role: 'user', text: 'earlier' }, { role: 'user', text: 'same question' }]
  });
  assert.deepEqual(duplicateCurrentMessage.value.history, [{ role: 'user', text: 'earlier' }]);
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
  assert.deepEqual(parseAssistantOutput('{"reply":"Check help","actions":["updates","help"]}'), { reply: 'Check help', actions: ['updates', 'help'] });
  assert.deepEqual(
    parseAssistantOutput('{"reply":"Guides","actions":["equations","coach","developer","//evil.test"]}'),
    { reply: 'Guides', actions: ['equations', 'coach', 'developer'] }
  );
  assert.deepEqual(parseAssistantOutput('{"reply":"Team","actions":["team"]}'), { reply: 'Team', actions: ['team'] });
  assert.equal(parseAssistantOutput('not json'), null);
  assert.equal(parseAssistantOutput('{"reply":"  ","actions":[]}'), null);
});

test('prompt builders and rate limiter work deterministically', () => {
  const sys = buildAssistantSystemInstruction('guide', 'ar');
  assert.match(sys, /Arabic/);
  assert.match(sys, /Guide/);
  assert.match(sys, /general exercise-technique questions/);
  assert.match(sys, /cannot access them/);
  assert.match(sys, /fixed repeated redirect/);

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

test('Gemini retry delay honors Retry-After and classifies only transient failures', async () => {
  assert.equal(parseRetryAfter('2'), 2000);
  assert.equal(parseRetryAfter('invalid'), null);
  assert.deepEqual(getGeminiErrorDetails({ status: 503, upstreamCode: 'UNAVAILABLE', retryAfterMs: 1200 }), {
    status: 503, code: 'UNAVAILABLE', retryAfterMs: 1200, category: 'http'
  });
  assert.equal(isRetryableGeminiError({ status: 503 }), true);
  assert.equal(isRetryableGeminiError({ status: 429 }), true);
  assert.equal(isRetryableGeminiError({ status: 400 }), false);
  assert.equal(isRetryableGeminiError({ status: 504 }), false);
  assert.equal(isRetryableGeminiError(Object.assign(new TypeError('timeout'), { name: 'TimeoutError' })), false);

  const delays = [];
  let calls = 0;
  const result = await withGeminiRetry(async () => {
    calls += 1;
    if (calls === 1) throw Object.assign(new Error('transient'), { status: 503, retryAfterMs: 1200 });
    return 'ok';
  }, { random: () => 0, sleep: async ms => delays.push(ms) });
  assert.equal(result, 'ok');
  assert.equal(calls, 2);
  assert.deepEqual(delays, [1200]);

  calls = 0;
  await assert.rejects(withGeminiRetry(async () => {
    calls += 1;
    throw Object.assign(new Error('permanent'), { status: 400 });
  }, { sleep: async () => {} }));
  assert.equal(calls, 1);

  calls = 0;
  await assert.rejects(withGeminiRetry(async () => {
    calls += 1;
    throw Object.assign(new Error('rate limited'), { status: 429, retryAfterMs: 30_000 });
  }, { sleep: async () => {} }));
  assert.equal(calls, 1);
});

test('Gemini concurrency limiter caps active calls and releases slots once', async () => {
  const limiter = createConcurrencyLimiter(2);
  const releaseOne = limiter.tryAcquire();
  const releaseTwo = limiter.tryAcquire();
  assert.equal(typeof releaseOne, 'function');
  assert.equal(typeof releaseTwo, 'function');
  assert.equal(limiter.active, 2);
  assert.equal(limiter.tryAcquire(), null);
  releaseOne();
  releaseOne();
  assert.equal(limiter.active, 1);
  const releaseThree = limiter.tryAcquire();
  assert.equal(typeof releaseThree, 'function');
  releaseTwo();
  releaseThree();
  assert.equal(limiter.active, 0);
});
