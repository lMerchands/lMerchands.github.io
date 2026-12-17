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
js/main.js            reveal on scroll, scroll-spy, hero motion hook, project explorer, demo loading state, CV and CTA rendering
js/contact.js         contact section on `/`: copy-email button and the schedule-a-call form
js/services-contact.js contact section on `/services/`: copy-email button and the 3-question diagnostic form
assets/favicon.svg
DESIGN.md             design system (adapted from the Anthropic analysis)
PRODUCT.md            product truth
```

## Where to edit

- Text: `js/i18n.js` (the English text is also in the HTML so the page works without JavaScript; keep both in step).
- Role title, CV buttons, diagnostic price, services form, contact links and call slots: `js/config.js`.
- Colors: `css/tokens.css`.
- Future hero animation: `.hero-motion` and the comment block in `js/main.js`.

## Contact and schedule form (`/`)

The Contact section has a copy-email button, mail / LinkedIn / GitHub links and a "Schedule a call" card. The card needs JavaScript; without it only the plain links show. Everything is set in `contact` inside `js/config.js`:

- `email`, `linkedin`, `github`: the addresses used by the buttons.
- `schedule.durationMin`: length shown in the card heading (default 20).
- `schedule.slots`: the time chips, `'HH:MM'` in 24 h Bogotá time (UTC−5), for example `['09:00', '10:00', '14:00']`. Days are weekdays from tomorrow (Bogotá) on; weekends are rejected. Visitors in another time zone also see their own local time under the chips.
- `schedule.timezoneLabel`: label used in the email body.
- `schedule.googleForm`: `action` and `fields`. While `action` is `null` the form opens the visitor's mail app with the details filled in. Once connected it posts to your Google Form.

## Connect the schedule form to Google Forms

1. In Google Forms create a form with 7 questions, in any order: Name, Email, Company or role, Topic, Day, Time and Message. Use "Short answer" for the first six and "Paragraph" for Message. Do not use date, time or multiple-choice types: the site sends plain text (day as `YYYY-MM-DD`, time as `HH:MM`, topic as one of `Hiring for a role`, `A project`, `Just saying hi`). Leave company, topic and message optional.
2. Open the form's ⋮ menu, choose **Get pre-filled link**, type a sample answer in each of the 7 questions (for example `name`, `email`, `company`, ...), click **Get link** and copy it.
3. Read the ids from the copied link: each question appears as `entry.NNNNNNNNNN=sample`. Match every id to the sample you typed.
4. Take the form's normal address (`https://docs.google.com/forms/d/e/<FORM_ID>/viewform`) and replace `/viewform` with `/formResponse`.
5. Put both in `js/config.js`:

```js
googleForm: {
  action: 'https://docs.google.com/forms/d/e/<FORM_ID>/formResponse',
  fields: {
    name: 'entry.1111111111', email: 'entry.2222222222', company: 'entry.3333333333',
    topic: 'entry.4444444444', day: 'entry.5555555555', time: 'entry.6666666666', message: 'entry.7777777777'
  }
}
```

`name`, `email`, `day`, `time` and `action` must be set for the form to switch to Google; the other three ids are optional.

Notes:
- Responses go to the form owner's Google account (Responses tab, or a linked Google Sheet). Turn on email notifications there.
- The browser sends the request with `no-cors`, so it cannot read Google's answer: a success panel means the request left the browser, not that Google accepted it. Send a test entry after connecting.
- Google may rate-limit repeated submissions from one visitor; the visitor then sees an error with a mail fallback link only if the network request itself fails.
- Keep the hidden honeypot field (`name="website"`) in `index.html`; submissions that fill it are silently dropped on the client.
- The privacy line under the form appears only when the form is connected.

## Pending

- Role title: `title` in `js/config.js` is "ML Engineer"; confirm before publishing.
- Diagnostic price: `services.diagnosticPriceCOP` is `null`, so `/services/` shows upfront-agreed pricing wording (`price.tbd`) until a fixed COP amount is set.
- Services form backend: `services.formUrl` and `services.googleForm.action` are `null`, so the embedded 3-question form opens a pre-filled `mailto:` and provides a 1-tap copy summary fallback until connected.
- CV PDFs: `cv.enabled` is `false`; add the three PDFs under `assets/cv/` and flip it.
- Open Graph image and canonical URL are intentionally omitted until the final address is known.
- Repository numbers and results the READMEs do not document (volumes, SAC rewards, labkit results, SECOP II write-up, guardrail engine docs).
- The animation idea the user will provide.
