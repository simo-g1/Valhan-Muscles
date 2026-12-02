# VALHAN MUSCLES — Platform Overview (V2)

VALHAN MUSCLES is a Vanilla HTML, CSS, and JavaScript fitness platform providing structured workout plans, an interactive workout builder with print-ready PDF export, an illustrated exercise library, an interactive muscle anatomy explorer, an educational academy, and a local training dashboard.

## Core Architecture
- **Zero-flash initialization**: `js/init-head.js` runs synchronously in `<head>` to apply language (`ar`/`en`), direction (`rtl`/`ltr`), resolved theme (`dark`/`light`/`system`), primary accent color, font family, and font size before first paint.
- **Centralized Personalization**: `js/features/settings.js` manages Language, Appearance (`Light`, `Dark`, `System`), 6 Primary Accent Colors (`Purple`, `Blue`, `Red`, `Yellow`, `Green`, `Pink`), language-locked Font Families (`Cairo`, `Tajawal`, `Dubai`, `Noto Sans Arabic` for Arabic; `Inter`, `Roboto`, `Open Sans`, `Lato` for English), 3 Font Sizes (`Small`, `Medium`, `Large`), and Restore Default Settings (without touching saved items, workout plans, or training logs).
- **Fixed-Identity Page Transitions**: `js/main.js` handles smooth internal navigation transitions using fixed brand colors (`#15151B` background, `#FFFFFF` text) and respects `prefers-reduced-motion` and browser `bfcache` (`pageshow`).
- **Design System**: `design-system/valhan-muscles/MASTER.md` defines all CSS tokens, contrast pairs, spacing, and interaction rules.
- **Data & Storage**: `js/storage.js` + `js/data/*` + `js/articles-data.js` preserve existing LocalStorage keys (`valhan-builder-v3`, `valhan-saved-articles-v1`, `valhan-saved-exercises-v1`, `valhan-training-sessions-v1`, etc.).

## Pages
- `index.html` — Hook Scene hero, Training Tools, What's New feed (`js/data/whats-new.js` + `js/features/whats-new.js`), and platform overview.
- `pages/workout-plans.html` — Filterable workout splits with modal schedule preview, PDF export, and builder handoff.
- `pages/workout-builder.html` — Program builder with live summary, muscle-filtered exercise picker, sets/reps/warm-up/rest configuration, and PDF export.
- `pages/exercises.html` — Exercise library with search, muscle/equipment filters, and bookmarking.
- `pages/anatomy.html` — Interactive SVG muscle anatomy map linked to exercises.
- `pages/academy.html` & `pages/article.html` — Educational articles with reading-time tags and bookmarking.
- `pages/dashboard.html` — Training Center for session logging, guided sets, calendar, progress overview, notes, and JSON/CSV backup.
- `pages/our-team.html`, `pages/coach.html`, `pages/developer.html` — Team profiles and coaching packages.
