# VALHAN MUSCLES — Known Limitations & Safeguards

## Functional Limitations
- **Guided session mode**: Currently tracks one exercise per run; multi-exercise guided sessions with automatic rest timers remain future work.
- **Dubai font**: Loaded via local/system font stack (`"Dubai", "Cairo", system-ui, sans-serif`) because Google Fonts does not host the proprietary Dubai typeface; systems without Dubai installed gracefully fall back to Cairo.
- **Local persistence**: Workout plans, saved items, settings, and training logs are stored in the browser's `localStorage` and remain local to the current browser/device unless exported via Dashboard backup.
- **Energy estimates**: Dashboard BMR/TDEE calculator uses Mifflin–St Jeor equations with an adult-only (18+) gate and is strictly educational.

## Preserved Data Safeguards
- `js/articles-data.js` and existing Academy article text remain preserved.
- Existing LocalStorage keys (`valhan-builder-v3`, `valhan-saved-articles-v1`, `valhan-saved-exercises-v1`, `valhan-training-sessions-v1`, etc.) remain compatible.
- Restoring Default Settings only resets personalization preferences (`valhan-settings-v2`, `valhan-lang`, `valhan-theme`) and never deletes saved content or workout data.
