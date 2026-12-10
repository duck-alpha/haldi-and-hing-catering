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
- Look (version 2): a hotel banquet brochure. Full-bleed food photography, brass gold on
  charcoal and ivory, script accent lines over serif capitals, a crest logo, lots of motion.
  Version 1 was a flat blue-pottery look; it was replaced after feedback that it felt bland.

All names, people, prices, addresses, phone numbers and dates are fictional. Photos are
credited Unsplash stock images and do not show this business.

## 2. Sitemap (one page, three sections)

```
index.html
├── preloader   logo draws itself, curtain opens
├── header      crest logo · nav (Menus, Dishes, Our story, Get a quote) · mobile menu button
├── #home       1. Hero: photo slideshow, h1, promise, two calls to action, slide controls
├── #menu       2. Menus & services: counters, dish-name ribbon, 3 menu cards,
│                  dish carousel (#dishes), story timeline (#story), photo strip
├── #enquire    3. Enquiry: quote form + live estimate + fictional contact details
├── quick tab   sticky "Quick quote" link (desktop)
└── footer      logo, fictional-business notice, photo credits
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
DESKTOP 1280px                                   MOBILE 360px
┌────────────────────────────────────────────┐   ┌──────────────────┐
│ (crest) Haldi & Hing   Menus Dishes Story [Q]│  │ (crest) H&H  [≡] │
│ ░░░░░░░░ full-screen photo slideshow ░░░░░░ │   │ ░░ photo ░░░░░░░ │
│ Welcome to (script)                         │   │ Welcome to       │
│ HALDI & HING          gold dust drifting    │   │ HALDI &          │
│ promise · [Get quote] [Explore]        [Q]  │   │ HING             │
│ caption        ‹ ‖ ›   ▬▬▬▬▬                │   │ [Get quote]      │
├────────────────────────────────────────────┤   ├──────────────────┤
│ 39 | 500 | 40 | 0   (counters on dark)      │   │ 39 | 500         │
│ ‖ पनीर टिक्का ✦ Paneer Tikka ✦ … (moving)     │   │ ribbon           │
│ [photo card] [dark photo card] [photo card] │   │ cards stacked    │
│ ‹ ‖ ›  dish · dish · dish · dish →          │   │ dish carousel    │
│ [photo] 1987 text  /  1998 text [photo]     │   │ year, photo,text │
│ ‖ photo photo photo photo (moving) ←        │   ├──────────────────┤
├────────────────────────────────────────────┤   │ form 1 column    │
│ ░ spice photo ░ form (2 cols) │ estimate    │   │ estimate below   │
└────────────────────────────────────────────┘   └──────────────────┘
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
- [x] Fictional content (v1: self-made SVG art; v2: credited stock photos, labelled as not this business)

Test
- [x] Unit tests pass (`node --test`)
- [x] Contrast check passes (`node scripts/check-contrast.js`)
- [x] No horizontal overflow at 360px and 1280px
- [x] Keyboard-only walk-through of nav and form
- [x] Invalid inputs show feedback; valid submit shows success, no network request

Ship
- [x] Public GitHub repo
- [x] GitHub Pages preview live
- [x] Report (not in git) and implementation notes (under 600 words)

Version 2 (photo-led, animated)
- [x] Study the new reference (hotel-style catering site) and capture its feel
- [x] Rework the color system (brass gold, charcoal, ivory) and re-check all contrast pairs
- [x] Crest logo with draw-on animation, script + serif + Devanagari type
- [x] Free-licence photos, each checked by eye and credited
- [x] Hero slideshow and dish carousel with visible pause controls
- [x] Motion kept optional (no-JS and reduced-motion safe) and colors read from tokens
- [x] Re-test 360px / 1280px overflow, keyboard, form states, network, console
