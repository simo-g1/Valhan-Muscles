# VALHAN AI V3 deployment and configuration

The existing site is a static Vanilla HTML/CSS/JavaScript site hosted at GitHub Pages (`https://simo-g1.github.io/Valhan-Muscles/`). GitHub Pages cannot execute Cloudflare Pages Functions. The AI API is therefore a separately deployed Cloudflare Worker (`workers/assistant.js`); Mock Mode works without a deployed API and without network requests.

## Deploy the Worker

1. Install Wrangler locally (`npm install --save-dev wrangler`) or use `npx wrangler`.
2. In the repository root, run `npx wrangler login` and `npx wrangler deploy`.
3. Set the key as a server-side Worker secret: `npx wrangler secret put GEMINI_API_KEY`. Paste the Gemini API key only into the interactive secret prompt. Never commit it, put it in `wrangler.toml`, or add it to frontend configuration.
4. Check Cloudflare Worker settings to ensure `ALLOWED_ORIGIN` is exactly the production origin. The provided default is `https://simo-g1.github.io`; adjust if using a custom domain.
5. Update the frontend public endpoint (not a secret) with the deployed Worker URL. Set `window.VALHAN_ASSISTANT_API` before `js/main.js` runs on every HTML page, e.g. a script assignment to `https://<worker-subdomain>.workers.dev/`. Or change the non-secret default in `js/features/assistant.js` from the relative Pages endpoint to the Worker URL. The GitHub Pages default deliberately remains Mock Mode until a valid API endpoint is configured.
6. In the widget, switch the backend selector from Mock mode to Gemini AI. If the Worker is not configured or unavailable, the assistant falls back to local website knowledge and shows an explicit status.

For Cloudflare Pages hosting instead, the same handler can be adapted to a Pages Function at `functions/api/assistant.js`, configured with Pages project secrets/variables. That requires an intentional hosting migration and is not activated here because the repository's existing hosting is GitHub Pages. Do not put Gemini credentials in Pages build variables exposed to client bundles.

## Security and privacy notes

- Gemini credentials are read from `env.GEMINI_API_KEY` on the Worker only; the browser never sends a key. The frontend sends a question, a short session history and bounded current-site context to the Worker only when AI mode is selected.
- The Worker stores no conversations. Browser conversation context uses `sessionStorage` and is limited to the current tab session; clear the conversation or close the tab to discard it. Feedback is an anonymous, local-only thumbs-up/down preference with no question text.
- Request body and field sizes are limited; the Worker has a basic per-isolate IP rate limiter. For production at larger scale, attach a Cloudflare Rate Limiting rule or Durable Object-backed rate limiter; isolate memory is best-effort and not a globally consistent quota.
- Context is grounded in currently available page content, existing exercise data and Academy article titles/introductions. The assistant does not assert that absent references exist. Existing article `sources` are empty unless provided by the project, so the assistant must not claim fabricated citations.
- This is educational fitness information, not medical advice. Do not use it to diagnose or prescribe treatment.

## Checks

No package manifest or automated test runner existed in the inspected repository. After deployment, test Mock Mode, the Worker health by sending a sample POST (without secrets in the browser), invalid payload and oversized request, origin rejection, 401 with the secret removed, 429 with a low temporary limit, and Gemini upstream failure. Verify DevTools Network payloads contain no API key. See final implementation report for checks actually executed.
