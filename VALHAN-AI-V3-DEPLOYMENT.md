# VALHAN AI V3 deployment and configuration

## Current integration status

- **Shared bootstrap & lazy assistant loading:** `js/init-head.js` injects `js/features/assistant-loader.js` (`data-valhan-assistant-loader`) on `DOMContentLoaded`; the loader injects `js/features/assistant.js` once (`data-valhan-assistant-script`), which lazy-loads `css/assistant.css` once.
- **Full-stack Node / AI Studio server (`server.js` + `server/assistant-core.js`):**
  - Exposes `GET /api/assistant/health` and `POST /api/assistant` powered by `@google/genai` (`gemini-4-hydrogen`). `dotenv/config` loads the ignored root `.env`; `VALHAN_GEMINI_KEY` is the preferred server-only credential, with `GEMINI_API_KEY` supported as a legacy fallback.
  - When `GET /api/assistant/health` reports `configured: true` (and the user has not explicitly saved a Mock Mode preference), the assistant enables **Gemini AI** automatically. Otherwise it defaults safely to **Mock Mode** (local answers with zero network requests).
- **Static GitHub Pages + Cloudflare Worker (`workers/assistant.js` + `wrangler.toml`):**
  - Remains compatible with Vanilla static hosting on GitHub Pages by pointing `window.VALHAN_ASSISTANT_API` to the deployed Cloudflare Worker URL.
  - Both Express and Worker enforce `16 KiB` body caps, finite context/history caps, `gemini-4-hydrogen`, and strict navigation action allowlists (`home`, `plans`, `builder`, `exercises`, `anatomy`, `academy`, `nutrition`, `dashboard`).

## Running with Gemini AI in AI Studio / Node

1. Configure `VALHAN_GEMINI_KEY` in the root `.env` for local Node development or in the server environment/ **Settings > Secrets**. `GEMINI_API_KEY` remains supported as a fallback. Set `GEMINI_MODEL=gemini-4-hydrogen` optionally. Never place API keys in client code or `wrangler.toml`.
2. Start or restart the server (`npm start` → `node server.js`). Verify `GET /api/assistant/health` returns `"configured": true`.
3. Open any page, click the floating VALHAN launcher, and verify the pill shows **Gemini AI** (or toggle from Mock mode to Gemini AI).

## Manual Cloudflare Worker deployment (for GitHub Pages static hosting)

1. Run `npx wrangler login` and `npx wrangler deploy` from the repository root when deployment is approved.
2. Add the credential strictly as a Cloudflare secret: `npx wrangler secret put VALHAN_GEMINI_KEY` (`GEMINI_API_KEY` is also accepted for existing deployments).
3. Confirm `ALLOWED_ORIGIN` in `wrangler.toml` matches the exact production origin (e.g. `https://simo-g1.github.io`, origin only).
4. Set `window.VALHAN_ASSISTANT_API` to the deployed Worker URL before `js/init-head.js`'s loader runs.
