# VALHAN MUSCLES — Design System (MASTER)

> Grounded in **UI UX Pro Max** (`Fitness/Gym App` profile, `ux-guidelines`, `pro-rules`, RTL-ready).

## 1. Visual Direction
- **Category**: Athletic / Fitness & Training Platform
- **Style**: Dark-first OLED-friendly surfaces with full Light Mode parity, block-based precision cards, crisp `1px` structural borders, subtle backdrop-blur sticky header, and high-contrast typography.
- **Identity**: `VALHAN MUSCLES` — disciplined, structured, science-grounded training without gimmicks.

## 2. Color Tokens

### Surface & Text Tokens
| Token | Dark Mode (`data-theme="dark"`) | Light Mode (`data-theme="light"`) |
|---|---|---|
| `--bg` | `#0B0B0E` | `#F4F5F7` |
| `--surface` | `#131318` | `#FFFFFF` |
| `--card` | `#1A1A21` | `#FFFFFF` |
| `--card2` | `#22222B` | `#ECEEF2` |
| `--text` | `#F5F5F7` | `#141419` |
| `--muted` | `#A4A6B3` | `#5B5E6B` |
| `--line` | `#2C2D37` | `#DCDFE6` |
| `--shadow` | `0 18px 48px rgba(0,0,0,0.45)` | `0 16px 40px rgba(17,24,39,0.08)` |

### 6 Primary Accent Palettes (`data-accent="..."`)
| Key | Base (`--accent`) | Hover (`--accent-hover`) | Soft Tint (`--accent-soft`) | Button Text (`--accent-contrast`) |
|---|---|---|---|---|
| `red` (default) | `#EF4444` | `#F87171` (dark) / `#DC2626` (light) | `rgba(239, 68, 68, 0.14)` | `#FFFFFF` |
| `purple` | `#8B5CF6` | `#A78BFA` (dark) / `#7C3AED` (light) | `rgba(139, 92, 246, 0.14)` | `#FFFFFF` |
| `blue` | `#3B82F6` | `#60A5FA` (dark) / `#2563EB` (light) | `rgba(59, 130, 246, 0.14)` | `#FFFFFF` |
| `yellow` | `#EAB308` | `#FACC15` (dark) / `#CA8A04` (light) | `rgba(234, 179, 8, 0.16)` | `#111115` |
| `green` | `#22C55E` | `#4ADE80` (dark) / `#16A34A` (light) | `rgba(34, 197, 94, 0.14)` | `#052E16` |
| `pink` | `#EC4899` | `#F472B6` (dark) / `#DB2777` (light) | `rgba(236, 72, 153, 0.14)` | `#FFFFFF` |

### Fixed Page Transition Identity (Immutable)
- Background: `#15151B`
- Brand Text: `#FFFFFF`
- Never overridden by theme, accent color, or user font settings.

## 3. Typography & Scale
- **Arabic Fonts** (`lang="ar"`): `Cairo` (default), `Tajawal`, `Dubai`, `Noto Sans Arabic`
- **English Fonts** (`lang="en"`): `Inter` (default), `Roboto`, `Open Sans`, `Lato`
- **Display Font**: `"Barlow Condensed", var(--font)`
- **Font Sizes** (`html { font-size: var(--fs-base) }`):
  - `small`: `14px`
  - `medium` (default): `15.5px`
  - `large`: `17px`

## 4. Interaction, Hover & Accessibility Rules
- Minimum `44×44px` touch target for icon buttons and primary controls.
- `:focus-visible` ring (`2px solid var(--accent)`, `outline-offset: 2px`) on all interactive controls.
- Hover effects restricted to `@media (hover: hover)` and interactive elements only (no hover lift on non-clickable cards).
- Respect `prefers-reduced-motion: reduce`.
- RTL/LTR logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`, `border-inline-start`) used consistently.
