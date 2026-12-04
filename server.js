import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  MAX_BODY_BYTES,
  buildAssistantSystemInstruction,
  buildAssistantUserPrompt,
  createConcurrencyLimiter,
  createRateLimiter,
  GEMINI_MAX_ATTEMPTS,
  parseAssistantOutput,
  parseRetryAfter,
  getGeminiErrorDetails,
  resolveGeminiApiKey,
  resolveGeminiModel,
  sanitizeGeminiErrorCode,
  withGeminiRetry,
  validateAssistantPayload
} from './server/assistant-core.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const rateLimiter = createRateLimiter({
  windowMs: 60_000,
  maxPerWindow: Number(process.env.RATE_LIMIT_PER_MINUTE) || 12
});
const geminiConcurrency = createConcurrencyLimiter(2);

app.use(express.json({ limit: MAX_BODY_BYTES }));

app.use((err, _req, res, next) => {
  if (!err) return next();
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request too large' });
  }
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  return next(err);
});

app.get('/api/assistant/health', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    ok: true,
    configured: Boolean(resolveGeminiApiKey()),
    model: resolveGeminiModel(process.env.GEMINI_MODEL)
  });
});

app.post('/api/assistant', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const clientIp = req.ip || req.socket?.remoteAddress || 'unknown';
  if (!rateLimiter(clientIp)) {
    res.setHeader('Retry-After', '60');
    return res.status(429).json({ error: 'Rate limit exceeded' });
  }

  const check = validateAssistantPayload(req.body);
  if (!check.ok) {
    return res.status(check.status).json({ error: check.error });
  }

  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    return res.status(401).json({
      error: 'Gemini API key is not configured on the server. Set VALHAN_GEMINI_KEY in the server environment.'
    });
  }

  const model = resolveGeminiModel(process.env.GEMINI_MODEL);
  let upstreamMeta = {};
  const trackedFetch = async (...args) => {
    const response = await fetch(...args);
    upstreamMeta = {
      status: response.status,
      retryAfterMs: parseRetryAfter(response.headers.get('Retry-After')),
      code: ''
    };
    if (!response.ok) {
      const body = await response.clone().json().catch(() => ({}));
      upstreamMeta.code = sanitizeGeminiErrorCode(body?.error?.status) || sanitizeGeminiErrorCode(body?.error?.code);
    }
    return response;
  };
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 10_000,
      retryOptions: { attempts: 1 },
      fetch: trackedFetch,
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });

  const request = {
    model,
    contents: buildAssistantUserPrompt(check.value),
    config: {
      systemInstruction: buildAssistantSystemInstruction(check.value.mode, check.value.language),
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reply: { type: Type.STRING },
          actions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ['reply', 'actions']
      },
      maxOutputTokens: 512,
      temperature: 0.4
    }
  };

  const releaseGeminiSlot = geminiConcurrency.tryAcquire();
  if (!releaseGeminiSlot) {
    res.setHeader('Retry-After', '2');
    return res.status(503).json({ error: 'AI service is handling other requests', errorCode: 'SERVER_BUSY', upstreamStatus: null, retryAfterMs: 2000 });
  }

  const startedAt = Date.now();
  try {
    const response = await withGeminiRetry(async attempt => {
      upstreamMeta = {};
      try {
        return await ai.models.generateContent(request);
      } catch (error) {
        error.attempts = attempt;
        if (upstreamMeta.status) error.upstreamStatus = upstreamMeta.status;
        if (upstreamMeta.code) error.upstreamCode = upstreamMeta.code;
        if (upstreamMeta.retryAfterMs !== null && upstreamMeta.retryAfterMs !== undefined) error.retryAfterMs = upstreamMeta.retryAfterMs;
        throw error;
      }
    });

    const rawText = response?.text;
    if (!rawText || !String(rawText).trim()) {
      return res.status(502).json({ error: 'No response from AI', errorCode: 'EMPTY_RESPONSE', upstreamStatus: 200 });
    }
    const parsed = parseAssistantOutput(rawText);
    if (!parsed) return res.status(502).json({ error: 'Invalid AI response', errorCode: 'MALFORMED_RESPONSE', upstreamStatus: 200 });
    return res.status(200).json(parsed);
  } catch (err) {
    const details = getGeminiErrorDetails(err, upstreamMeta);
    const status = details.status;
    const errorCode = details.code || (details.category === 'timeout' ? 'UPSTREAM_TIMEOUT' : details.category === 'network' ? 'NETWORK_ERROR' : 'UPSTREAM_ERROR');
    const retryAfterMs = details.retryAfterMs;
    console.warn(JSON.stringify({
      event: 'gemini_request_failed',
      model,
      upstreamStatus: status || null,
      errorCode,
      category: details.category,
      phase: status ? 'upstream_response' : details.category === 'timeout' ? 'request_timeout' : details.category === 'network' ? 'network_connect_or_dns' : 'unknown',
      durationMs: Date.now() - startedAt,
      attempts: Math.max(1, Number(err?.attempts) || GEMINI_MAX_ATTEMPTS)
    }));
    if (status === 429) {
      if (retryAfterMs !== null) res.setHeader('Retry-After', String(Math.ceil(retryAfterMs / 1000)));
      return res.status(429).json({ error: 'AI request limit reached', errorCode, upstreamStatus: status, retryAfterMs });
    }
    if (status === 401 || status === 403) {
      return res.status(status).json({ error: 'AI configuration or access error', errorCode, upstreamStatus: status });
    }
    if (status === 408 || status === 504) {
      return res.status(503).json({ error: 'AI upstream timed out', errorCode, upstreamStatus: status, retryAfterMs });
    }
    if (status === 400 || status === 404 || status === 422) {
      return res.status(502).json({ error: 'AI request rejected', errorCode, upstreamStatus: status });
    }
    return res.status(status >= 500 || !status ? 503 : 502).json({ error: 'AI upstream unavailable', errorCode, upstreamStatus: status || null, retryAfterMs });
  } finally {
    releaseGeminiSlot();
  }
});

app.use(express.static(__dirname, {
  extensions: ['html']
}));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`VALHAN MUSCLES server running at http://${HOST}:${PORT}`);
});
