# VALHAN AI V3 deployment and configuration

## Current integration status

The existing site is a static Vanilla HTML/CSS/JavaScript website hosted at GitHub Pages (`https://simo-g1.github.io/Valhan-Muscles/`). GitHub Pages cannot execute Cloudflare Pages Functions. The shared `js/init-head.js` bootstrap now loads `js/features/assistant-loader.js` after `DOMContentLoaded` on pages that include the bootstrap; the loader then loads the assistant UI after page content scripts have run. The assistant CSS is loaded once by `js/features/assistant.js` when the widget mounts. Mock Mode is the default and does not call any network service.

The repository's inspected HTML pages include `index.html` and the current `pages/*.html` site pages; the assistant is attached through their shared head bootstrap rather than duplicating loader tags or stylesheet links on every page. Confirm any future standalone HTML page includes `js/init-head.js` to receive the assistant.

The Gemini endpoint is a separately deployed Cloudflare Worker (`workers/assistant.js`). It is not deployed by this repository change. In AI mode, the frontend endpoint defaults to a same-origin `/api/assistant` path and falls back locally on errors; point the non-secret `window.VALHAN_ASSISTANT_API` setting to the deployed Worker URL before `assistant.js` loads, or update the public endpoint default in `js/features/assistant.js`.

## Deploy the Worker (manual; not performed)

1. Install Wrangler locally (`npm install --save-dev wrangler`) or use `npx wrangler`.
2. In the repository root, run `npx wrangler login` and `npx wrangler deploy`.
3. Set the key as a server-side Worker secret: `npx wrangler secret put GEMINI_API_KEY`. Paste the Gemini API key only into the interactive secret prompt. Never commit it, put it in `wrangler.toml`, add it to frontend configuration, or send it from the browser.
4. Check Cloudflare Worker settings to ensure `ALLOWED_ORIGIN` is exactly the production origin. The provided default is `https://simo-g1.github.io`; adjust if using a custom domain.
5. Set the public Worker URL as `window.VALHAN_ASSISTANT_API` before the shared bootstrap loads the assistant (for example, in a small non-secret config script before the closing `</body>` tag on the HTML pages), or change the default in `js/features/assistant.js`. Keep this URL public; never put credentials in the browser setting.
6. In the widget, switch the backend selector from Mock mode to Gemini AI. If the Worker is not configured or unavailable, the assistant falls back to local website knowledge and shows an explicit status.

For Cloudflare Pages hosting instead, the same handler can be adapted to a Pages Function at `functions/api/assistant.js`, configured with Pages project secrets/variables. That requires an intentional hosting migration and is not activated here because the repository's existing hosting is GitHub Pages. Do not put Gemini credentials in Pages build variables exposed to client bundles.

## Security, privacy, and implementation limitations

- Gemini credentials are read from `env.GEMINI_API_KEY` on the Worker only; no key is included in frontend code or browser payloads. The frontend sends a question, short tab-session history, and bounded current-site context to the configured endpoint only when AI mode is selected.
- The Worker stores no conversations. Browser conversation context uses `sessionStorage` and is limited to the current tab session. Feedback is an anonymous local-only thumbs-up/down preference and is not sent to a service.
- Request body and field sizes are validated. The Worker's default maximum request body is 16 KiB while the browser can assemble a larger site-context payload; test AI requests against the deployed Worker. Reduce client context or raise the server limit deliberately if requests receive HTTP 413, keeping a finite limit. Its in-memory per-isolate IP limiter is best-effort, not a globally consistent quota; for production at larger scale, attach a Cloudflare Rate Limiting rule or Durable Object-backed limiter.
- The current prompt is grounded in page text, supplied exercise data, and Academy article titles/introductions. The server currently returns no suggested navigation actions; the UI only uses fixed allowlisted local fallback routes. Existing article `sources` are empty unless provided by the project, so the assistant must not claim fabricated citations.
- The UI labels and initial content are Arabic/English aware and the widget uses logical-direction styling. Runtime language toggling updates the widget direction, but not every already-rendered control label/message; reload the page after changing language for a fully localized panel. This needs a follow-up localization refinement.
- Reduced-motion styles and responsive layouts are implemented, but browser visual/interaction testing was not available during this integration change. See `V3-TESTING.md` for checks actually made and remaining verification.
- This is educational fitness information, not medical advice. Do not use it to diagnose or prescribe treatment.

## Verification status

The shared bootstrap integration and deployment config were inspected and updated in source. No Worker deployment, Gemini request, live browser session, browser console inspection, visual responsive test, or automated test runner was available/executed during this change. Do not treat AI mode, live runtime paths, or browser interactions as verified until the checks in `V3-TESTING.md` are performed.
