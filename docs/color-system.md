# Color system

One source of truth: [`css/tokens.css`](../css/tokens.css). No other stylesheet, script or page contains a
color value. The only exception is `assets/favicon.svg`, which repeats two token values because an
SVG file cannot read CSS variables. Check:
`grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(' css/styles.css js/*.js index.html` finds nothing.

UI components use the **aliases**. The SVG logo uses `currentColor`, so it inherits an alias too.
Canvas effects (gold dust, confetti) read token values at runtime with `getComputedStyle`.

## Why brass gold on charcoal and ivory

The brief for this version was "look like cuisine, like a hotel presenting something". Hotel and
banquet branding leans on dark rooms, warm metal and cream linen, so the palette is:

- **Primary: brass gold** (haldi / turmeric), used for script lines, prices, ornaments and buttons.
- **Neutral: warm charcoal to ivory** for dark hero, dish and footer bands, and for light reading sections.
- **Semantic** green / amber / red only for meaning. The reference site uses red script as decoration;
  here red stays reserved for errors, so script accents are gold.

## Primary: `Primary/50–900` (brass gold)

| Token | Hex | Purpose |
|---|---|---|
| primary-50 | `#fbf6ea` | Reserved: tint |
| primary-100 | `#f5e9cc` | Selected menu option, dark-button text |
| primary-200 | `#ebd39c` | Gold button hover; large gold script over photos |
| **primary-300** | `#dfba69` | **Gold buttons**, gold text and links on dark |
| primary-400 | `#d3a445` | Gold button pressed |
| primary-500 | `#c08a2e` | Brand reference shade; borders and accents (non-text) |
| primary-600 | `#9e6f22` | Large gold script and ornaments on light (3.93:1, large text only) |
| primary-700 | `#7c561b` | Gold body-size text on light, focus ring on light |
| primary-800 | `#5c3f15` | Dark button hover |
| primary-900 | `#3e2a0e` | Reserved: deepest accent |

Note on the 500 rule: dark text on Primary/500 is only 2.10:1, so (as the rules allow) the button
uses a shade that passes: Primary/300 with Neutral/900 text, 10.00:1.

## Neutral: `Neutral/50–900` (warm charcoal to ivory)

| Token | Hex | Purpose |
|---|---|---|
| neutral-50 | `#fdfaf4` | Cards, inputs, text on dark |
| neutral-100 | `#f7f1e6` | Light page background |
| neutral-200 | `#ece3d3` | Reserved: subtle surface |
| neutral-300 | `#d8ccb8` | Borders on light, disabled button background |
| neutral-400 | `#ada08b` | Muted text on dark |
| neutral-500 | `#7f7462` | Input borders |
| neutral-600 | `#5e5547` | Secondary text on light |
| neutral-700 | `#433c32` | Body text on light, borders on dark |
| neutral-800 | `#2a2520` | Dark cards (featured menu) |
| neutral-900 | `#17130f` | Hero, dish band, footer, headings, scrims |

## Scrims (text over photos)

`--scrim-strong` is Neutral/900 at 74% opacity and sits under every piece of text that is laid over a
photo. A photo can be any colour, so the contrast script assumes the worst case, a **pure white
pixel** under the scrim: white text still gets 7.64:1. `--scrim-soft` (35%) is decoration only.

## Semantic

| Family | 50 (background) | 500 (border / icon) | 700 (text) | Used for |
|---|---|---|---|---|
| Success | `#e9f6ee` | `#1e8a4c` | `#146037` | "Enquiry ready" message (confetti includes success-500) |
| Warning | `#fff4dc` | `#b85c00` | `#7d3f00` | Defined, not needed on this page yet |
| Error | `#fdecec` | `#c62828` | `#931c1c` | Error summary, field errors, invalid borders |

Status is never shown by colour alone: every error and success message has an icon and text.

## States

Gold button: default 300 → hover 200 → pressed 400. Dark button: Neutral/900 → hover Primary/800.
Focus ring: 3px Primary/700 on light, Primary/300 on dark. Disabled: Neutral/300 with Neutral/700 text.
Error: Error/500 border plus Error/700 message.

## Contrast (output of `node scripts/check-contrast.js`)

```
PASS  16.44:1  (min 4.5)  neutral-900 on neutral-100  headings on light page
PASS   9.67:1  (min 4.5)  neutral-700 on neutral-100  body text on light page
PASS   6.52:1  (min 4.5)  neutral-600 on neutral-100  secondary text on light page
PASS  10.44:1  (min 4.5)  neutral-700 on neutral-50  body text on cards
PASS   7.03:1  (min 4.5)  neutral-600 on neutral-50  hints on cards
PASS   5.83:1  (min 4.5)  primary-700 on neutral-100  gold accent text on light page
PASS   6.29:1  (min 4.5)  primary-700 on neutral-50  gold accent text on cards
PASS  17.74:1  (min 4.5)  neutral-50 on neutral-900  text on darkest (hero, footer)
PASS  14.57:1  (min 4.5)  neutral-50 on neutral-800  text on dark sections
PASS   7.20:1  (min 4.5)  neutral-400 on neutral-900  muted text on darkest
PASS   5.91:1  (min 4.5)  neutral-400 on neutral-800  muted text on dark sections
PASS  10.00:1  (min 4.5)  primary-300 on neutral-900  gold script / links on darkest
PASS   8.21:1  (min 4.5)  primary-300 on neutral-800  gold script / links on dark
PASS  10.00:1  (min 4.5)  neutral-900 on primary-300  gold button text
PASS  12.61:1  (min 4.5)  neutral-900 on primary-200  gold button hover
PASS   8.07:1  (min 4.5)  neutral-900 on primary-400  gold button active
PASS  15.32:1  (min 4.5)  primary-100 on neutral-900  dark button text
PASS   8.00:1  (min 4.5)  primary-100 on primary-800  dark button hover
PASS   3.93:1  (min 3)  primary-600 on neutral-100  large gold script / ornaments on light (3:1)
PASS  15.32:1  (min 4.5)  neutral-900 on primary-100  text on soft gold (selected menu)
PASS   7.64:1  (min 4.5)  neutral-50 on scrim-strong  white text on photo + strong scrim (white photo worst case)
PASS   5.43:1  (min 3)  primary-200 on scrim-strong  gold script (large) on photo + strong scrim
PASS   6.86:1  (min 4.5)  neutral-700 on neutral-300  disabled button text
PASS   4.40:1  (min 3)  neutral-500 on neutral-50  input border vs card (non-text 3:1)
PASS   6.29:1  (min 3)  primary-700 on neutral-50  focus ring on cards (non-text 3:1)
PASS  10.00:1  (min 3)  primary-300 on neutral-900  focus ring on dark (non-text 3:1)
PASS   6.85:1  (min 4.5)  success-700 on success-50  success message
PASS   7.44:1  (min 4.5)  warning-700 on warning-50  warning message
PASS   7.59:1  (min 4.5)  error-700 on error-50  error summary
PASS   8.32:1  (min 4.5)  error-700 on neutral-50  inline field error on card
PASS   5.40:1  (min 3)  error-500 on neutral-50  invalid input border (non-text 3:1)
```
