import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './assistant.js';

const responseText = JSON.stringify({ reply: 'Fixture reply', actions: ['builder', 'updates', 'help', 'not-allowed'] });

async function callWorker(env) {
  const request = new Request('https://worker.test/api/assistant', {
    method: 'POST',
    headers: {
      Origin: 'https://site.test',
      'CF-Connecting-IP': `test-${Math.random()}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      message: 'Where can I build a plan?',
      mode: 'guide',
      language: 'en',
      context: {},
      history: []
    })
  });
  return worker.fetch(request, { ALLOWED_ORIGIN: 'https://site.test', ...env });
}

test('Worker prefers VALHAN_GEMINI_KEY and filters generated navigation actions', async () => {
  const originalFetch = globalThis.fetch;
  let sentKey;
  globalThis.fetch = async (_url, options) => {
    sentKey = options.headers['x-goog-api-key'];
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: responseText }] } }] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  };
  try {
    const response = await callWorker({ VALHAN_GEMINI_KEY: 'fixture-primary', GEMINI_API_KEY: 'fixture-legacy' });
    const data = await response.json();
    assert.equal(response.status, 200);
    assert.equal(sentKey, 'fixture-primary');
    assert.deepEqual(data, { reply: 'Fixture reply', actions: ['builder', 'updates', 'help'] });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Worker accepts the legacy key alias and rejects unapproved origins', async () => {
  const originalFetch = globalThis.fetch;
  let sentKey;
  globalThis.fetch = async (_url, options) => {
    sentKey = options.headers['x-goog-api-key'];
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: responseText }] } }] }), { status: 200 });
  };
  try {
    const legacyResponse = await callWorker({ GEMINI_API_KEY: 'fixture-legacy' });
    assert.equal(legacyResponse.status, 200);
    assert.equal(sentKey, 'fixture-legacy');

    const denied = await worker.fetch(new Request('https://worker.test/api/assistant', {
      method: 'POST',
      headers: { Origin: 'https://bad.test', 'Content-Type': 'application/json' },
      body: '{}'
    }), { ALLOWED_ORIGIN: 'https://site.test', GEMINI_API_KEY: 'fixture-legacy' });
    assert.equal(denied.status, 403);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Worker health route reports readiness without exposing credentials', async () => {
  const request = new Request('https://worker.test/api/assistant/health', {
    headers: { Origin: 'https://site.test' }
  });
  const configured = await worker.fetch(request, {
    ALLOWED_ORIGIN: 'https://site.test',
    VALHAN_GEMINI_KEY: 'never-return-this',
    GEMINI_MODEL: 'gemini-3.5-flash-lite'
  });
  const configuredBody = await configured.json();
  assert.equal(configured.status, 200);
  assert.deepEqual(configuredBody, { ok: true, configured: true, model: 'gemini-3.5-flash-lite' });
  assert.equal(JSON.stringify(configuredBody).includes('never-return-this'), false);

  const denied = await worker.fetch(new Request('https://worker.test/api/assistant/health', {
    headers: { Origin: 'https://bad.test' }
  }), { ALLOWED_ORIGIN: 'https://site.test' });
  assert.equal(denied.status, 403);
});

test('Worker retries one transient upstream failure and then returns the model response', async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    if (calls === 1) return new Response(JSON.stringify({ error: { status: 'UNAVAILABLE' } }), {
      status: 503,
      headers: { 'Content-Type': 'application/json', 'Retry-After': '0' }
    });
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: responseText }] } }] }), { status: 200 });
  };
  try {
    const response = await callWorker({ VALHAN_GEMINI_KEY: 'fixture-primary' });
    assert.equal(response.status, 200);
    assert.equal(calls, 2);
    assert.deepEqual(await response.json(), { reply: 'Fixture reply', actions: ['builder', 'updates', 'help'] });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Worker does not retry ambiguous timeout responses', async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return new Response(JSON.stringify({ error: { status: 'DEADLINE_EXCEEDED' } }), {
      status: 504,
      headers: { 'Content-Type': 'application/json' }
    });
  };
  try {
    const response = await callWorker({ VALHAN_GEMINI_KEY: 'fixture-primary' });
    const body = await response.json();
    assert.equal(response.status, 503);
    assert.equal(body.upstreamStatus, 504);
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('Worker limits simultaneous generations and releases capacity afterward', async () => {
  const originalFetch = globalThis.fetch;
  let markStarted;
  let calls = 0;
  let finishFetch;
  const started = new Promise(resolve => { markStarted = resolve; });
  const gate = new Promise(resolve => { finishFetch = resolve; });
  globalThis.fetch = async () => {
    calls += 1;
    if (calls === 2) markStarted();
    await gate;
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: responseText }] } }] }), { status: 200 });
  };
  try {
    const firstPromise = callWorker({ VALHAN_GEMINI_KEY: 'fixture-primary' });
    const secondPromise = callWorker({ VALHAN_GEMINI_KEY: 'fixture-primary' });
    await started;
    const busy = await callWorker({ VALHAN_GEMINI_KEY: 'fixture-primary' });
    const busyBody = await busy.json();
    assert.equal(busy.status, 503);
    assert.equal(busyBody.errorCode, 'SERVER_BUSY');
    finishFetch();
    assert.deepEqual((await Promise.all([firstPromise, secondPromise])).map(response => response.status), [200, 200]);
    const afterRelease = await callWorker({ VALHAN_GEMINI_KEY: 'fixture-primary' });
    assert.equal(afterRelease.status, 200);
  } finally {
    finishFetch?.();
    globalThis.fetch = originalFetch;
  }
});

test('Worker preserves safe upstream diagnostics, respects long Retry-After, and rejects malformed model output', async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return new Response(JSON.stringify({ error: { status: 'RESOURCE_EXHAUSTED', message: 'private upstream detail' } }), {
      status: 429,
      headers: { 'Content-Type': 'application/json', 'Retry-After': '30' }
    });
  };
  try {
    const limited = await callWorker({ VALHAN_GEMINI_KEY: 'fixture-primary' });
    const limitedBody = await limited.json();
    assert.equal(limited.status, 429);
    assert.equal(limited.headers.get('Retry-After'), '30');
    assert.equal(limitedBody.errorCode, 'RESOURCE_EXHAUSTED');
    assert.equal(limitedBody.upstreamStatus, 429);
    assert.equal(JSON.stringify(limitedBody).includes('private upstream detail'), false);
    assert.equal(calls, 1);

    globalThis.fetch = async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'not-json' }] } }] }), { status: 200 });
    const malformed = await callWorker({ VALHAN_GEMINI_KEY: 'fixture-primary' });
    assert.equal(malformed.status, 502);
    assert.equal((await malformed.json()).errorCode, 'MALFORMED_RESPONSE');

    const extendedText = JSON.stringify({
      reply: 'Equations & coaching',
      actions: ['equations', 'coach', 'team', 'developer', 'javascript:alert(1)']
    });
    globalThis.fetch = async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: extendedText }] } }] }), { status: 200 });
    const extended = await callWorker({ VALHAN_GEMINI_KEY: 'fixture-primary' });
    assert.equal(extended.status, 200);
    assert.deepEqual(await extended.json(), { reply: 'Equations & coaching', actions: ['equations', 'coach', 'team'] });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
