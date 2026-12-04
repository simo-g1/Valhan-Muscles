import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './assistant.js';

const responseText = JSON.stringify({ reply: 'Fixture reply', actions: ['builder', 'not-allowed'] });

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
    assert.deepEqual(data, { reply: 'Fixture reply', actions: ['builder'] });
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
