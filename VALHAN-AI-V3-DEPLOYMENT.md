# VALHAN AI V3 deployment and configuration

## Current integration status

The site remains static Vanilla HTML/CSS/JavaScript hosted on GitHub Pages. Shared `js/init-head.js` integration loads `js/features/assistant-loader.js` at DOMContentLoaded; the loader loads the assistant after page data scripts, and `assistant.js` lazy-loads `css/assistant.css` once. The UI defaults to Mock Mode and its local answer path intentionally does not issue a network request.

Runtime localization re-renders assistant labels, controls, suggested questions, message badges/feedback/navigation labels, and widget direction on Valhan language/settings events. AI requests are bounded in the browser to at most 15,000 UTF-8 bytes after serialization, and the Worker has a 16,384-byte hard body limit plus finite field/history caps.

The Gemini backend is a separately deployed Cloudflare Worker (`workers/assistant.js`), not active on GitHub Pages unless its public URL is configured. The Worker is not deployed by this change. Gemini action suggestions use a JSON envelope; both Worker and frontend enforce fixed action-key allowlists, and only the frontend's fixed same-site route map creates links. Model output is never run as JavaScript and arbitrary URLs are not accepted.

These are source implementation statements; no browser, live request or Gemini runtime verification is claimed. See `V3-TESTING.md`.

## Manual deployment (not performed)

1. Install Wrangler locally (`npm install --save-dev wrangler`) or use `npx wrangler`.
2. Run `npx wrangler login` and `npx wrangler deploy` from the repository root when deployment is approved.
3. Add the Gemini credential only as a Cloudflare Worker secret with `npx wrangler secret put GEMINI_API_KEY`. Never commit the secret, put it in `wrangler.toml`, or expose it to frontend code.
4. Configure `ALLOWED_ORIGIN` to the exact production origin. Current example is `https://simo-g1.github.io` (origin only, not the `/Valhan-Muscles/` path).
5. Set the non-secret deployed Worker URL as `window.VALHAN_ASSISTANT_API` before the assistant script loads. It can be a small public endpoint config script included before `js/init-head.js`'s DOMContentLoaded loader runs; do not put credentials in this value. Without endpoint configuration, selecting AI mode attempts same-origin `/api/assistant` and falls back locally.
6. Deploy the site separately to GitHub Pages and verify the configured Worker CORS origin and base-path behavior.

No Worker deployment or credential setup has been performed. Cloudflare Pages Functions remain a possible alternative only after an intentional hosting migration; GitHub Pages itself cannot execute them.

## Security and operations notes

- Worker reads `GEMINI_API_KEY` exclusively from the Cloudflare binding. Browser sends bounded question/context/history only, never the API key.
- Session history stays in browser `sessionStorage`; Worker does not persist conversations. Feedback is local-only and stores no message text.
- The Worker checks request size, validates supported modes/language/history/context, checks configured origin and applies a best-effort per-isolate in-memory IP limiter. For strong production quotas, use Cloudflare Rate Limiting or a Durable Object-backed solution.
- Model-proposed actions must be allowlisted keys (`home`, `plans`, `builder`, `exercises`, `anatomy`, `academy`, `nutrition`, `dashboard`). Worker filters generated action keys; frontend validates again and resolves only against fixed same-origin routes. No arbitrary URLs or code execution.
- Recommendations and site claims must remain grounded in supplied page/exercise/article data. Existing article references are not populated by default, so do not claim sources absent from the app.
- Fitness responses are educational and do not replace qualified medical advice.
