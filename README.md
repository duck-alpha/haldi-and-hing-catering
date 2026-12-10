# Haldi & Hing: catering website prototype

A responsive, photo-led, animated three-section website for **Haldi & Hing**, a *fictional* Indian
catering house, built for assessment WEB-004. It presents the business like a hotel banquet brochure
and has a guest-count quote form that prices the event live and validates every input. Nothing typed
into the form ever leaves the browser.

**Live preview:** https://duck-alpha.github.io/haldi-and-hing-catering/

## Sections

1. **Hero** (`#home`): full-screen photo slideshow with slow zoom, gold dust that drifts away from the
   pointer, the logo and the title animating in letter by letter.
2. **Menus & services** (`#menu`): animated counters, a moving dish-name ribbon, three menu cards with
   3D tilt, a draggable dish carousel, the kitchen's (fictional) story with photos that wipe in and
   drift as you scroll, and a moving photo strip.
3. **Enquiry** (`#enquire`): quote form over a darkened spice photo, a live estimate that counts up,
   and a burst of gold confetti when the demo enquiry is accepted.

## Features

- **Logo:** an SVG crest (ring, laurel, diya flame, script "H&H" monogram) that draws itself on load
  and has a flickering flame. Used in the preloader, header and footer, plus an SVG favicon.
- **Type:** Great Vibes (script accents), Cormorant Garamond (serif titles), DM Sans (body),
  Tiro Devanagari Hindi (dish names).
- **Carousels:** hero slideshow (prev / pause / next, progress bars) and dish carousel (buttons,
  arrow keys, mouse drag, touch swipe, autoplay). Both have a visible pause button and hold while
  keyboard focus is inside them.
- **Motion:** preloader curtain, scroll-reveal, parallax, magnetic buttons, cursor ring, scroll
  progress bar, sticky "Quick quote" tab. All of it lives in `js/motion.js`. With
  `prefers-reduced-motion` the page is still; if the script fails, the page and form still work.
- **Live quote:** guests × price per guest, 10% off from 150 guests, Indian number format (₹2,52,000).
  "Quote this menu" on each card selects that menu in the form.
- **Validation:** name, email, optional phone, event type, date ≥ 7 days ahead, 20–500 guests, menu,
  notes ≤ 500 characters. Inline messages with icon + text, `aria-invalid`, an error summary that
  receives focus, and links that jump to each field.
- **No data sent:** `preventDefault()`, no `fetch`, and the submit button stays disabled until JS loads.
- **Accessibility:** skip link, semantic headings (one `h1`), labels on every input, visible focus
  ring, WCAG AA contrast for every color pair (including text over photos), mobile menu that blocks
  the page behind it while open.
- **Color system:** one token file, every color has a shade number and a purpose.
  See [docs/color-system.md](docs/color-system.md).

## Run it

No build step and no dependencies. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8765
```

## Test it

```bash
node --test                      # quote + validation unit tests
node scripts/check-contrast.js   # WCAG contrast for every color pair, incl. text on photo scrims
```

Manual checks done: 360px and 1280px widths (no horizontal scroll, checked twice a few seconds apart
and with the mobile menu open), keyboard-only navigation and form entry, empty / invalid / valid
form submissions, network log shows no request on submit, no console errors.

## Structure

```
index.html              markup for all three sections, inline SVG logo + icons
assets/favicon.svg      favicon version of the logo
css/tokens.css          color system (the only stylesheet with color values)
css/styles.css          layout, components and CSS animations, mobile first
js/quote.js             pure pricing + validation logic (shared by browser and tests)
js/main.js              form wiring: nav, live quote, validation states
js/motion.js            optional motion: preloader, slideshow, carousels, reveals, confetti
tests/quote.test.js     node:test unit tests
scripts/check-contrast.js
docs/brief.md           business brief, sitemap, content outline, layout sketch, checklist
docs/color-system.md    palette, aliases, contrast results
```

## Photo credits

All photos are free-to-use stock images from [Unsplash](https://unsplash.com/license), loaded from
Unsplash's image CDN. They do not show this (fictional) business.

| Where | Photo | Photographer |
|---|---|---|
| Hero 1, story 2019, story today | Thalis and platters | [@zoshuacolah](https://unsplash.com/@zoshuacolah) |
| Dishes: dosa, chole bhature | Dosa on banana leaf, chana with bhatura | [@zoshuacolah](https://unsplash.com/@zoshuacolah) |
| Hero 2 | Cook with flaming pan | [@shootdelicious](https://unsplash.com/@shootdelicious) |
| Hero 3 | Buffet chafing dishes | [@ep_petrus](https://unsplash.com/@ep_petrus) |
| Hero 4 | Banquet table with flowers | [@bigpsfan](https://unsplash.com/@bigpsfan) |
| Hero 5, enquiry background | Whole and ground spices | [@marionb_photography](https://unsplash.com/@marionb_photography) |
| Tiffin Lunch | Steel tray with rotis | [@gmalhotra](https://unsplash.com/@gmalhotra) |
| Festive Thali | Festive thali | [@barunghosh](https://unsplash.com/@barunghosh) |
| Grand Mandap | Buffet line | [@saile_ilyas](https://unsplash.com/@saile_ilyas) |
| Paneer Tikka | Paneer tikka | [@mutedmoments](https://unsplash.com/@mutedmoments) |
| Dal Makhani | Dal makhani in a pot | [@chetanya_designs](https://unsplash.com/@chetanya_designs) |
| Dum Biryani | Biryani in a brass bowl | [@jadhav24omkar](https://unsplash.com/@jadhav24omkar) |
| Gajar Halwa | Carrot halwa | [@nisharamesh](https://unsplash.com/@nisharamesh) |
| Story 1987 | Spices on a dark table | [@anjurnath](https://unsplash.com/@anjurnath) |
| Story 1998 | Wedding fire ritual | [@awesomesauce_creative](https://unsplash.com/@awesomesauce_creative) |
| Story 2011 | Frying in a kadai | [@rani_george532](https://unsplash.com/@rani_george532) |
| Photo strip | Tandoori skillet | [@sonance](https://unsplash.com/@sonance) |
| Photo strip | Pakoras | [@rupa_venketa_vardhan](https://unsplash.com/@rupa_venketa_vardhan) |
| Photo strip | Chicken biryani | [@shreyaksingh](https://unsplash.com/@shreyaksingh) |
| Photo strip | Sweets in a metal bowl | [@countingframez](https://unsplash.com/@countingframez) |
| Photo strip | Spices on white wood | [@ratulghoshr](https://unsplash.com/@ratulghoshr) |
| Photo strip | Curry and rice bowls | [@outcast_india](https://unsplash.com/@outcast_india) |
| Photo strip | Dosa with chutneys | [@paul19977](https://unsplash.com/@paul19977) |

## Tools

HTML, CSS, vanilla JavaScript (Canvas 2D, IntersectionObserver, Pointer Events), Google Fonts,
Unsplash, Node.js (`node:test`), Python's built-in HTTP server, Chrome DevTools, Git, GitHub Pages.

All business names, people, prices, addresses and history on this site are invented.
