# VALHAN MUSCLES V3 integration and verification status

## Implementation status (source changes on `feature/valhan-ai-v3`)

- **Runtime localization:** Assistant strings now re-render on `valhan:lang-change` and `valhan:settings-change`; live chat content is retained but its welcome/control/feedback/navigation labels are translated immediately. The widget direction follows current Arabic/English. This is source-implemented; not browser-runtime tested.
- **Safe AI actions:** Worker asks Gemini for a JSON `{reply, actions}` envelope. Worker filters action keys through a fixed allowlist; frontend independently filters keys and creates links only from a fixed same-site route map. No AI text is executed as code, and arbitrary URLs are ignored. Source-inspected only; no live Gemini request was run.
- **Payload limits:** Browser trims context and history against a 15,000-byte serialized request cap; question is capped at 1,000 characters. Worker rejects bodies above 16,384 bytes and caps each context field and history count/item length. Source changes are present; no HTTP/browser request was executed.
- **Mascot interactions:** Source now handles captured pointer dragging within its stage, pointer cancellation/lost capture, bounded local placement, action timer/animation cleanup and reduced-motion behavior. Source inspected; pointer/touch interaction was not executed.
- **Mock Mode:** Default remains local, and the Mock Mode answer path does not call `fetch`. Local answer patterns use existing exercise/article data where loaded and fixed site facts/routes otherwise. Source inspected, not runtime executed.
- **Worker/deployment:** No Worker deployment, Gemini credential creation, or API-secret configuration was performed.

## Available verification

There is no package manifest, bundler, automated test runner, local checkout, shell, browser or browser-network/console tool available in this repository session. GitHub source content and diffs can be inspected, but that is not equivalent to executing the site. No browser tests or live Worker tests are claimed as passed.

## Not executed (requires local browser/runtime)

- Widget rendering, open/close, chat submit, feedback, actual pointer/touch drag and animations.
- Immediate Arabic/English label transition, RTL/LTR layout, light/dark theme rendering, mobile viewport, prefers-reduced-motion, browser console and asset/network status.
- Mock Mode responses/no-fetch behavior and preservation of existing pages/features at runtime.
- Actual client request byte sizes and Worker HTTP 400/401/403/413/429/5xx/network behavior.
- Gemini response envelope and allowlisted navigation actions.

## Manual browser verification

1. Serve the repository from its GitHub Pages base path (`/Valhan-Muscles/`), not `file://`; visit home and each `pages/*.html` URL.
2. Check Network and Console. Confirm the shared bootstrap loads assistant-loader.js, which loads assistant.js; CSS and logo requests should be 200. Confirm no duplicate assistant root or duplicate CSS link appears.
3. Open the panel; submit an exercise question, Academy question, site navigation question and unknown question with Mock Mode on. Check there is no request to `/api/assistant` in Mock Mode.
4. Change language while panel is open. Verify all controls, existing assistant-generated links/feedback, suggested prompts and current direction update immediately. Check theme, mobile viewport and reduced motion.
5. Drag on pointer/touch, cancel drag, trigger each mascot action, close during motion and test keyboard Escape/focus behavior. Check page navigation and existing site features.
6. Only after separately deploying a Worker: test malformed and >16 KiB payloads, origin rejection, unset secret, rate limit, Gemini 5xx/offline, malformed model output and valid allowlisted actions. Inspect browser payloads for absence of credentials. Do not create credentials in this code-review step.

## Remaining limitations / manual configuration

- Browser/runtime verification remains required before declaring the integration complete.
- Actual Worker URL/origin and `GEMINI_API_KEY` Worker secret are manual production configuration; neither has been set here.
- The in-memory per-isolate rate limiter is best effort, not a globally consistent quota.
- The UI supports the listed navigation keys only; the server action allowlist and frontend route map must stay aligned if new destinations are added.
