# Color system

One source of truth: [`css/tokens.css`](../css/tokens.css). No other file contains a color value
(checked with `grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(' css/styles.css js/*.js index.html`).
UI components use the **aliases**, not raw shades. The only exception is the SVG artwork
(thali and plate motif), which picks palette shades directly because it is illustration, not UI.

## Why blue

The reference look (bold street-food posters) uses red and yellow as decoration. Our rules
reserve red for errors and amber for warnings, so the brand is a single **blue-pottery blue**
on cream. That keeps the poster energy and leaves the status colors meaning only one thing.

## Primary: `Primary/50–900`

| Token | Hex | Purpose |
|---|---|---|
| primary-50 | `#eef1fc` | Secondary-button hover, thali bowls |
| primary-100 | `#dbe2f9` | Soft brand cards, selected menu option |
| primary-200 | `#b5c3f1` | Links and muted text on dark blue |
| primary-300 | `#8599e4` | Illustration fills |
| primary-400 | `#536ed6` | Large timeline years only (large text, 4.17:1) |
| **primary-500** | `#1f3fbf` | **Brand**: primary buttons, headings, brand text |
| primary-600 | `#1a35a3` | Button hover, focus ring |
| primary-700 | `#152b85` | Button pressed, quote card |
| primary-800 | `#102167` | Text on soft brand cards |
| primary-900 | `#0b1747` | Footer |

## Neutral: `Neutral/50–900` (warm grey on cream)

| Token | Hex | Purpose |
|---|---|---|
| neutral-50 | `#fffcf6` | Cards, inputs, text on dark |
| neutral-100 | `#fbf3e4` | Page background |
| neutral-200 | `#f1e6d2` | Menus section background |
| neutral-300 | `#ddcfb6` | Dividers, disabled button background |
| neutral-400 | `#b8aa90` | Reserved: disabled borders |
| neutral-500 | `#8a7e68` | Input borders (3.9:1 vs card) |
| neutral-600 | `#675d4c` | Secondary text, hints |
| neutral-700 | `#4b4337` | Body text, disabled button text |
| neutral-800 | `#2f2a22` | Reserved: strong text |
| neutral-900 | `#1c1914` | Headings |

## Semantic

| Family | 50 (background) | 500 (border / icon) | 700 (text) | Used for |
|---|---|---|---|---|
| Success | `#e9f6ee` | `#1e8a4c` | `#146037` | "Enquiry ready" message |
| Warning | `#fff4dc` | `#b86e00` | `#7d4b00` | Defined, not needed on this page yet |
| Error | `#fdecec` | `#c62828` | `#931c1c` | Error summary, field errors, invalid borders |

Status is never shown by color alone: every error and success message has an icon and text.

## Aliases (what components use)

`--bg-default`, `--bg-subtle`, `--bg-surface`, `--bg-brand`, `--bg-brand-soft`, `--bg-inverse`,
`--text-primary`, `--text-body`, `--text-secondary`, `--text-brand`, `--text-on-brand`,
`--text-on-brand-soft`, `--text-on-inverse`, `--text-link-on-inverse`, `--text-decor`,
`--border-default`, `--border-input`, `--border-strong`, `--border-on-inverse`,
`--btn-primary-bg` / `-hover` / `-active`, `--btn-primary-text`, `--btn-secondary-text`,
`--btn-secondary-bg-hover`, `--btn-disabled-bg`, `--btn-disabled-text`,
`--focus-ring`, `--focus-ring-on-dark`, `--status-*`.

States: default `500` → hover `600` → pressed `700`; focus is a 3px `primary-600` ring
(`neutral-50` on dark surfaces); disabled is `neutral-300` / `neutral-700`; error is `error-500`.

## Contrast (output of `node scripts/check-contrast.js`)

```
PASS  15.89:1  (min 4.5)  neutral-900 on neutral-100  headings on page
PASS   8.83:1  (min 4.5)  neutral-700 on neutral-100  body text on page
PASS   5.86:1  (min 4.5)  neutral-600 on neutral-100  secondary text on page
PASS   5.23:1  (min 4.5)  neutral-600 on neutral-200  secondary text on subtle section
PASS   9.51:1  (min 4.5)  neutral-700 on neutral-50  body text on cards
PASS   6.32:1  (min 4.5)  neutral-600 on neutral-50  hints on cards
PASS   7.55:1  (min 4.5)  primary-500 on neutral-100  brand text / links on page
PASS   8.13:1  (min 4.5)  primary-500 on neutral-50  brand text on cards
PASS   8.13:1  (min 4.5)  neutral-50 on primary-500  primary button text
PASS   9.85:1  (min 4.5)  neutral-50 on primary-600  primary button hover
PASS  11.95:1  (min 4.5)  neutral-50 on primary-700  primary button active / quote card
PASS  11.33:1  (min 4.5)  primary-800 on primary-100  text on soft brand cards
PASS   7.39:1  (min 4.5)  primary-500 on primary-50  secondary button hover
PASS  16.70:1  (min 4.5)  neutral-50 on primary-900  footer text
PASS   9.81:1  (min 4.5)  primary-200 on primary-900  footer links
PASS   7.02:1  (min 4.5)  primary-200 on primary-700  muted text on quote card
PASS   4.17:1  (min 3)  primary-400 on neutral-100  large timeline years (large text)
PASS   6.34:1  (min 4.5)  neutral-700 on neutral-300  disabled button text
PASS   3.90:1  (min 3)  neutral-500 on neutral-50  input border vs card (non-text 3:1)
PASS   9.15:1  (min 3)  primary-600 on neutral-100  focus ring vs page (non-text 3:1)
PASS   9.85:1  (min 3)  primary-600 on neutral-50  focus ring vs card (non-text 3:1)
PASS   6.85:1  (min 4.5)  success-700 on success-50  success message
PASS   6.68:1  (min 4.5)  warning-700 on warning-50  warning message
PASS   7.59:1  (min 4.5)  error-700 on error-50  error summary
PASS   8.46:1  (min 4.5)  error-700 on neutral-50  inline field error on card
PASS   5.49:1  (min 3)  error-500 on neutral-50  invalid input border (non-text 3:1)
```
