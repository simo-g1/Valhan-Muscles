import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  MAX_BODY_BYTES,
  buildAssistantSystemInstruction,
  buildAssistantUserPrompt,
  createRateLimiter,
  parseAssistantOutput,
  resolveGeminiApiKey,
  resolveGeminiModel,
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
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 15_000,
      retryOptions: { attempts: 1 },
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });

  try {
    const response = await ai.models.generateContent({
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
        }
      }
    });

    const rawText = response?.text;
    if (!rawText || !String(rawText).trim()) {
      return res.status(502).json({ error: 'No response from AI' });
    }
    return res.status(200).json(parseAssistantOutput(rawText));
  } catch (err) {
    const status = Number(err?.status || err?.code || 0);
    if (status === 429) {
      return res.status(429).json({ error: 'AI request limit reached' });
    }
    if (status === 401 || status === 403) {
      return res.status(status).json({ error: 'AI configuration or access error' });
    }
    if (status === 408 || status === 504) {
      return res.status(503).json({ error: 'AI upstream timed out' });
    }
    if (status === 400 || status === 404) {
      return res.status(502).json({ error: 'AI request rejected' });
    }
    return res.status(503).json({ error: 'AI upstream unavailable' });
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
