# Haldi & Hing: catering website prototype

A responsive three-section website for **Haldi & Hing**, a *fictional* Indian catering kitchen,
built for assessment WEB-004. It has a guest-count quote form that prices the event live and
validates every input. Nothing typed into the form ever leaves the browser.

**Live preview:** https://duck-alpha.github.io/haldi-and-hing-catering/

## Sections

1. **Hero** (`#home`): brand, promise, calls to action, hand-drawn SVG thali, key facts.
2. **Menus & services** (`#menu`): three packages priced per guest, six signature dishes,
   and the kitchen's (fictional) story as a timeline (`#story`).
3. **Enquiry** (`#enquire`): quote form with a live estimate, validation and a success state.

## Features

- Mobile navigation: menu button with `aria-expanded`, closes on link click or <kbd>Esc</kbd>.
- Live quote: guests × price per guest, 10% off from 150 guests, Indian number format (₹2,01,600).
- Validation: name, email, optional phone, event type, date ≥ 7 days ahead, 20–500 guests, menu,
  notes ≤ 500 characters. Inline messages with icon + text, `aria-invalid`, an error summary
  that receives focus, and links that jump to each field.
- No data sent: `preventDefault()`, no `fetch`, and the submit button stays disabled until JS loads.
- Accessibility: skip link, semantic headings (one `h1`), labels on every input, visible focus ring,
  WCAG AA contrast for every color pair, respects `prefers-reduced-motion`.
- Color system: one token file, every color has a shade number and a purpose.
  See [docs/color-system.md](docs/color-system.md).

## Run it

No build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8765
```

## Test it

```bash
node --test                      # quote + validation unit tests
node scripts/check-contrast.js   # WCAG contrast for every color pair
```

Manual checks done: 360px and 1280px widths (no horizontal scroll), keyboard-only navigation,
empty / invalid / valid form submissions, network panel shows no request on submit.

## Structure

```
index.html              markup for all three sections + inline SVG artwork
css/tokens.css          color system (the only file with color values)
css/styles.css          layout and components, mobile first
js/quote.js             pure pricing + validation logic (shared by browser and tests)
js/main.js              DOM wiring: nav, live quote, form states
tests/quote.test.js     node:test unit tests
scripts/check-contrast.js
docs/brief.md           business brief, sitemap, content outline, layout sketch, checklist
docs/color-system.md    palette, aliases, contrast results
```

## Tools

HTML, CSS, vanilla JavaScript, Google Fonts (Anton, DM Sans, Tiro Devanagari Hindi), Node.js
(`node:test`), Python's built-in HTTP server, Chrome DevTools, Git, GitHub Pages.

All business names, people, prices, addresses and history on this site are invented.
