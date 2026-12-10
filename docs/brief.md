# Haldi & Hing — project brief, plan and checklist

Assessment WEB-004 (Creare Mind): a responsive three-section catering site with a
guest-count quote form, validated enquiry inputs and fictional business content.

## 1. Fictional business brief

**Haldi & Hing** is a made-up home-style Indian catering kitchen in Bengaluru.
It started (in its own fictional story) as a grandmother's tiffin service in 1987 and now
caters offices, poojas and weddings for 20 to 500 guests.

- Audience: people planning an office lunch, a family function or a wedding.
- Goal of the site: explain the menus, tell the kitchen's story, and turn a visitor into
  an enquiry with an instant price estimate.
- Tone: warm, confident, a little playful. Short sentences.
- Look: inspired by Jaipur blue pottery: royal-blue ink on cream, heavy condensed caps,
  Devanagari dish names above the English ones.

All names, people, prices, addresses, phone numbers and dates are fictional.

## 2. Sitemap (one page, three sections)

```
index.html
├── header      brand · nav (Menu, Our story, Get a quote) · mobile menu button
├── #home       1. Hero: h1, promise, two calls to action, thali illustration, key facts
├── #menu       2. Menus & services: 3 packages with price per guest, 6 signature dishes,
│                  "Our story" timeline (#story, a sub-block, not a 4th section)
├── #enquire    3. Enquiry: quote form + live estimate + fictional contact details
└── footer      fictional-business notice
```

## 3. Content outline

| Section | Heading (h2) | Content |
|---|---|---|
| Hero | (h1) Haldi & Hing | "Home-style Indian catering for 20 to 500 guests", CTAs, 3 facts |
| Menus | Three menus, one kitchen | Tiffin Lunch ₹450, Festive Thali ₹850, Grand Mandap ₹1,400 per guest; 6 dishes; timeline 1987 → 2026 |
| Enquiry | Plan your event | Name, email, phone (optional), event type, date, guests, menu, notes; live quote; contact block |

Quote rules: guests × price per guest; 10% off at 150+ guests; 20–500 guests; event at
least 7 days away. Estimate only, nothing is sent.

## 4. Layout sketch

```
DESKTOP 1280px                                 MOBILE 360px
┌──────────────────────────────────────────┐   ┌──────────────────┐
│ HALDI&HING      Menu  Story  [Get quote] │   │ HALDI&HING   [≡] │
├──────────────────────────────────────────┤   ├──────────────────┤
│ HALDI & HING          ( thali svg )      │   │ HALDI &          │
│ promise text                             │   │ HING             │
│ [Get a quote] [See menus]                │   │ promise          │
│ 20–500 guests | 3 menus | since 1987     │   │ [Get a quote]    │
├──────────────────────────────────────────┤   │ ( thali )        │
│ [Tiffin] [Festive] [Grand]   3 columns   │   ├──────────────────┤
│ dish dish dish / dish dish dish          │   │ packages stacked │
│ 1987 ── text | 1998 ── text ...          │   │ dishes 1 column  │
├──────────────────────────────────────────┤   │ timeline stacked │
│ form (2 cols of fields)  │ live quote    │   ├──────────────────┤
│                          │ contact       │   │ form 1 column    │
└──────────────────────────────────────────┘   │ quote below      │
                                               └──────────────────┘
```

## 5. Checklist

Build
- [x] Color system first (`css/tokens.css`, `docs/color-system.md`), every color from it
- [x] Three sections: hero, menus/services, enquiry
- [x] Semantic headings: one h1, one h2 per section, h3 for cards
- [x] Mobile navigation (button with aria-expanded, closes on Escape / link click)
- [x] Skip link and visible focus ring
- [x] Quote form with labels on every input
- [x] Live guest-count quote (pure function, unit tested)
- [x] Validation with inline messages, icon + text (not color alone), error summary
- [x] No data leaves the browser (no action, no fetch, preventDefault)
- [x] Fictional content and self-made SVG assets only

Test
- [x] Unit tests pass (`node --test`)
- [x] Contrast check passes (`node scripts/check-contrast.js`)
- [x] No horizontal overflow at 360px and 1280px
- [x] Keyboard-only walk-through of nav and form
- [x] Invalid inputs show feedback; valid submit shows success, no network request

Ship
- [ ] Public GitHub repo
- [ ] GitHub Pages preview live
- [ ] Report (not in git) and implementation notes (under 600 words)
