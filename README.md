# Portfolio

Static portfolio for Juan Merchán. No framework, no build step, no trackers.

- `/` — hiring audience (English default, ink-blue palette)
- `/services/` — small businesses in Bogotá (Spanish default, sage-and-blue palette)

Both routes are trilingual (EN / ES / PT) and have a light and a dark theme (dark from 18:00 to 05:59 local time unless the visitor chooses).

## Preview

```sh
python3 -m http.server 8765
# open http://localhost:8765/  and  http://localhost:8765/services/
```

Opening `index.html` directly from disk also works; use `services/index.html` for the second route.

## Structure

```
index.html            route /
services/index.html   route /services/
css/tokens.css        palettes (body.route-home / body.route-services), light and dark
css/site.css          layout, components, motion
js/theme.js           theme rule (loaded in <head>)
js/i18n.js            all EN / ES / PT strings as JS objects
js/config.js          values you edit: title, CV, price, form URL
js/main.js            reveal on scroll, hero motion hook, CV and CTA rendering
assets/favicon.svg
DESIGN.md             design system (adapted from the Anthropic analysis)
PRODUCT.md            product truth
```

## Where to edit

- Text: `js/i18n.js` (the English text is also in the HTML so the page works without JavaScript; keep both in step).
- Role title, CV buttons, diagnostic price, Google Form: `js/config.js`.
- Colors: `css/tokens.css`.
- Future hero animation: `.hero-motion` and the comment block in `js/main.js`.

## Pending

- Role title: `title` in `js/config.js` is "ML Engineer"; confirm before publishing.
- Diagnostic price: `services.diagnosticPriceCOP` is `null`, so the page shows "COP — to be confirmed" (class `todo-price`). The FAQ answer and the HTML fallback text carry the same marker.
- Google Form URL: `services.formUrl` is `null`, so the services button opens a mailto instead.
- CV PDFs: `cv.enabled` is `false`; add the three PDFs under `assets/cv/` and flip it.
- Open Graph image and canonical URL are intentionally omitted until the final address is known.
- Repository numbers and results the READMEs do not document (volumes, SAC rewards, labkit results, SECOP II write-up, guardrail engine docs).
- The animation idea the user will provide.
