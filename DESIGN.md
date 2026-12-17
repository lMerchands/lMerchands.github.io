---
version: "DESIGN.md Pro (adapted)"
name: Portfolio — Anthropic design language, recoloured
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Anthropic. Keep the analyzedBy and license lines when copying or sharing this file.
# ADAPTED: derived from the getdesign.md analysis of Anthropic's design language (VoltAgent/awesome-design-md, design-md/anthropic).
# Colors, fonts and some component sizes were changed for this site; it is not Anthropic's design system.
description: "A quiet, editorial portfolio on pale paper: serif-led display type that runs a bold sans lead into a serif sentence, small pill controls, hairline rules instead of shadows, and one accent hue per route (ink blue on /, sage and blue on /services/)."

colors:
  home-light:
    canvas: "#f7f9fc"
    surface: "#e6ecf5"
    hairline: "#d6dfeb"
    ink: "#0f1a2b"
    ink-muted: "#55627a"
    accent: "#2456c9"
    accent-soft: "#d5e1fa"
    on-accent: "#f7f9fc"
    band: "#0f1a2b"
  home-dark:
    canvas: "#0c1220"
    surface: "#19223a"
    hairline: "#26324a"
    ink: "#e9eef7"
    ink-muted: "#9aa8c2"
    accent: "#7ea6ff"
    accent-soft: "#1d2f5c"
    on-accent: "#0c1220"
    band: "#19223a"
  services-light:
    canvas: "#f6f8f4"
    surface: "#e4eae0"
    hairline: "#d5ddd0"
    ink: "#131a14"
    ink-muted: "#596458"
    accent: "#2f6f4f"
    accent-2: "#2b5f8a"
    accent-soft: "#d9e6d9"
    on-accent: "#f6f8f4"
    band: "#131a14"
  services-dark:
    canvas: "#0f1511"
    surface: "#1b261e"
    hairline: "#28332b"
    ink: "#e8eee9"
    ink-muted: "#9cae9f"
    accent: "#6fcf97"
    accent-2: "#7fb2dd"
    accent-soft: "#1f3326"
    on-accent: "#0f1511"
    band: "#1b261e"

typography:
  display-serif:
    fontFamily: Source Serif 4
    fontSize: 80px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.015em
  statement-serif:
    fontFamily: Source Serif 4
    fontSize: 41px
    fontWeight: 400
    lineHeight: 1.24
  statement-sans-lead:
    fontFamily: Inter
    fontSize: 41px
    fontWeight: 600
  heading-lg:
    fontFamily: Inter
    fontSize: 33px
    fontWeight: 700
    lineHeight: 1.15
  heading-sm:
    fontFamily: Inter
    fontSize: 21px
    fontWeight: 700
    lineHeight: 1.25
  body-serif:
    fontFamily: Source Serif 4
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 400
    letterSpacing: 0.01em
  chip-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: 400

rounded:
  xs: 4px
  sm: 8px
  md: 10px
  lg: 12px
  xl: 16px
  full: 9999px

spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  gutter: "clamp(20px, 5.5vw, 80px)"
  section: "clamp(64px, 9vw, 96px)"
---

## Overview

The site reads like a small printed research note. Pale paper canvas, a near-black ink, hairline rules between blocks, and no shadows anywhere. Color is used sparingly: one accent hue per route, kept to links, the primary button, the focus ring and the hero line-art.

Two routes, two palettes, one system:
- `/` (hiring audience): **ink blue**, a cool paper with a strong blue accent.
- `/services/` (small businesses in Bogotá): **sage and blue**, a warmer green-grey paper, green primary action, blue links.

Both have a light and a dark theme. Dark is chosen by local time (18:00 to 05:59) unless the visitor picks one with the toggle; a stored choice never changes automatically.

**Key characteristics**
- Serif-led display type; a bold sans lead phrase runs straight into a serif sentence in the hero statement.
- Small pill controls: nav pills, the EN / ES / PT segmented control and the round theme toggle.
- Rows separated by 1px hairlines; no boxed card grids and no shadows.
- A closing near-black (light theme) or surface (dark theme) band for the footer.
- Hero background: dot grid, a rising time-series line and a small node network, redrawn from the LinkedIn banner and recoloured with the accent.

## Colors

Tokens are CSS custom properties in `css/tokens.css`, set on `body.route-home` and `body.route-services`, with dark overrides under `html[data-theme="dark"]`.

| Role | Use |
|---|---|
| `canvas` | Page background |
| `surface` | Pills, chips, price panel, demo frame bar |
| `hairline` | Every rule and outline |
| `ink` | Headings, body text, selected segmented button |
| `ink-muted` | Intros, status lines, answers |
| `accent` | Primary button fill, focus ring, hero art, step numerals |
| `accent-2` | Link color (equals `accent` on `/`, blue on `/services/`) |
| `accent-soft` | Text selection background |
| `band-*` | Footer band, with its own muted and hairline tones |

### Contrast (WCAG AA, measured)

| Pair | Ink blue light | Ink blue dark | Sage light | Sage dark |
|---|---|---|---|---|
| ink on canvas | 16.55 | 16.06 | 16.58 | 15.71 |
| ink on surface | 14.70 | 13.55 | 14.46 | 13.29 |
| ink-muted on canvas | 5.83 | 7.80 | 5.80 | 7.90 |
| ink-muted on surface | 5.18 | 6.58 | 5.06 | 6.68 |
| accent on canvas | 6.13 | 7.82 | 5.60 | 9.73 |
| accent on surface | 5.44 | 6.60 | 4.89 | 8.23 |
| on-accent on accent | 6.13 | 7.82 | 5.60 | 9.73 |
| accent-2 on canvas (services) | n/a | n/a | 6.33 | 8.20 |
| accent-2 on surface (services) | n/a | n/a | 5.52 | 6.94 |
| band text / band muted on band | 14.99 / 8.45 | 13.55 / 6.58 | 15.05 / 8.55 | 13.29 / 6.68 |

All text pairs are at or above 4.5:1; no token needed adjusting.

## Typography

Anthropic's proprietary faces are not available. Substitutes, loaded from Google Fonts in a single `<link>` with `display=swap`:
- **Source Serif 4** (display, statements, long reading copy) with Iowan Old Style, Georgia fallback.
- **Inter** (interface, headings, buttons, metadata) with system sans fallback.
- **JetBrains Mono** (stack chips and the demo address only).

| Token | Size | Weight | Use |
|---|---|---|---|
| display-serif | clamp 44px to 80px | 500 | Name on `/`, hero heading on `/services/` (clamp 36px to 64px) |
| statement | clamp 24px to 41px | 400 serif, 600 sans lead | Hero statement |
| heading-lg | clamp 26px to 33px | 700 | Section headings |
| heading-sm | 21px | 700 | Project and service names |
| body-serif | 17px | 400 | Descriptions, answers, intros |
| body | 17px | 400 | Interface text |
| caption | 13px | 400 | Pills, labels |

Principle: serif for reading, sans for anything you scan or click. Mono is used only for stack chips. No kicker or eyebrow lines above headings.

## Layout

- 1280px content column, fluid gutter `clamp(20px, 5.5vw, 80px)`, 64 to 96px between sections.
- Projects and skills are ruled rows (two columns above 800px, one below), not card grids.
- Services page: ruled two-column rows for the four services, three columns for the steps, a single `surface` panel for the price sentence, a 46rem FAQ column.
- Breakpoints: 800px (rows collapse to one column), 760px (header nav moves to its own row). Tested from 360px up.

## Elevation and shapes

Flat. Depth comes only from tone steps (canvas, surface, band) and 1px hairlines.

| Radius | Use |
|---|---|
| 4px | Stack chips |
| 8px | Small buttons |
| 10px | Buttons |
| 12px | Demo frame |
| 16px | Price panel |
| full | Nav pills, segmented control, theme toggle |

## Components

- **Pill (nav)**: `surface` fill, hairline outline, 36px tall (44px on touch/mobile), 13px sans; active section highlighted with `ink` fill and `canvas` text (`aria-current="location"`).
- **Segmented language control**: three buttons with `aria-pressed`; the active one is filled with `ink` and `canvas` text.
- **Theme toggle**: 36px round button (44px on touch/mobile), sun in light and moon in dark, `aria-pressed` true when dark.
- **Button primary**: `accent` fill, `on-accent` label, 44px tall (taller than Anthropic's 36px for touch). **Secondary**: `surface` fill, hairline outline.
- **Project explorer & row**: domain filter pills + interactive mono stack chips (`aria-pressed`), name (link to repo), serif description, a status line that states what is not documented yet, repo link and, when it exists, live and preview links.
- **Demo frame**: hairline panel with an address pill, an "Open in a new tab" button, a lazy iframe with a loading/slow-connection overlay, and a fallback note.
- **Contact forms**: single-column editorial layout with segmented switcher on `/` (`Direct contact` vs compact 2-column `Schedule a 20-minute call` card), and two-column split (`surface` 3-question diagnostic form + copyable summary fallback) on `/services/`.
- **FAQ**: native `<details>`, hairline rules between items, chevron drawn in CSS.
- **Footer band**: dark band with `band-fg` links, a quiet cross-route link at the bottom.

## Motion

- Reveal on scroll: opacity and translate with `cubic-bezier(0.16, 1, 0.3, 1)`, 0.7s, content visible unless JS runs and motion is allowed.
- Hero art (`.hero-motion`): the time-series line draws once; network nodes pulse softly; paused when off screen. A hook for a future animation is documented in `js/main.js`.
- Hover and focus: border and background color only; nothing moves under the pointer.
- Everything above is off under `prefers-reduced-motion: reduce`.

## Do's and Don'ts

### Do
- Keep the page on `canvas` and separate content with `surface` fills or hairlines.
- Open statements with a short bold sans phrase and continue in serif at the same size.
- Use the primary button once per view for the main action.
- Show honest status ("documentation in progress") instead of invented numbers.
- Keep both routes visually related but never mix the hiring pitch and the services pitch on one screen.

### Don't
- Don't add shadows, gradient text, side-stripe borders or identical icon-tile card grids.
- Don't use the serif for buttons, pills or metadata.
- Don't use mono for anything but stack chips and the demo address.
- Don't introduce extra accent hues beyond the two defined per route.
- Don't add trackers, analytics or third-party scripts; the only external request is the Google Fonts stylesheet.
