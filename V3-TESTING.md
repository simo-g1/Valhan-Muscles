# VALHAN MUSCLES V3 verification notes

This repository has no package manifest, bundler, or pre-existing automated test suite. Keep the static application framework-free. The assistant's UI and local response logic are plain browser JavaScript; the API is a Cloudflare Worker.

Manual smoke-test checklist after deployment:

- Open the panel with keyboard and touch, close with the close button, submit a question, and confirm history stays only for the current tab.
- Toggle English/Arabic and confirm `dir` follows root language; test both existing themes and narrow/mobile viewport.
- Enable OS reduced motion and verify animations are suppressed.
- Run all mascot action buttons and drag using pointer/touch.
- Mock mode: ask for a known exercise, an existing Academy topic, a site page, and an unknown detail; confirm unknown facts are not invented.
- AI mode: request verified page content, change Friendly/Coach/Guide modes, submit thumbs feedback, test offline, HTTP 401/403/429/5xx and verify visible local fallback.
- Inspect network requests: only the Worker receives chat payloads; no API credential appears in source, config, or browser traffic.
- Check every navigation action remains same-origin and targets the fixed allowlisted page map.
