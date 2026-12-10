// Checks WCAG contrast for every text/background pair the site uses.
// Usage: node scripts/check-contrast.js   (exits 1 if any pair fails)
const fs = require('fs');
const path = require('path');

const css = fs.readFileSync(path.join(__dirname, '../css/tokens.css'), 'utf8');
const hex = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(m => [m[1], m[2]]));

const lum = h => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(hex[a]), lum(hex[b])].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [text, background, minimum, where it is used]
const pairs = [
  ['neutral-900', 'neutral-100', 4.5, 'headings on page'],
  ['neutral-700', 'neutral-100', 4.5, 'body text on page'],
  ['neutral-600', 'neutral-100', 4.5, 'secondary text on page'],
  ['neutral-600', 'neutral-200', 4.5, 'secondary text on subtle section'],
  ['neutral-700', 'neutral-50', 4.5, 'body text on cards'],
  ['neutral-600', 'neutral-50', 4.5, 'hints on cards'],
  ['primary-500', 'neutral-100', 4.5, 'brand text / links on page'],
  ['primary-500', 'neutral-50', 4.5, 'brand text on cards'],
  ['neutral-50', 'primary-500', 4.5, 'primary button text'],
  ['neutral-50', 'primary-600', 4.5, 'primary button hover'],
  ['neutral-50', 'primary-700', 4.5, 'primary button active / quote card'],
  ['primary-800', 'primary-100', 4.5, 'text on soft brand cards'],
  ['primary-500', 'primary-50', 4.5, 'secondary button hover'],
  ['neutral-50', 'primary-900', 4.5, 'footer text'],
  ['primary-200', 'primary-900', 4.5, 'footer links'],
  ['primary-200', 'primary-700', 4.5, 'muted text on quote card'],
  ['primary-400', 'neutral-100', 3, 'large timeline years (large text)'],
  ['neutral-700', 'neutral-300', 4.5, 'disabled button text'],
  ['neutral-500', 'neutral-50', 3, 'input border vs card (non-text 3:1)'],
  ['primary-600', 'neutral-100', 3, 'focus ring vs page (non-text 3:1)'],
  ['primary-600', 'neutral-50', 3, 'focus ring vs card (non-text 3:1)'],
  ['success-700', 'success-50', 4.5, 'success message'],
  ['warning-700', 'warning-50', 4.5, 'warning message'],
  ['error-700', 'error-50', 4.5, 'error summary'],
  ['error-700', 'neutral-50', 4.5, 'inline field error on card'],
  ['error-500', 'neutral-50', 3, 'invalid input border (non-text 3:1)'],
];

let failed = 0;
for (const [fg, bg, min, use] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(5)}:1  (min ${min})  ${fg} on ${bg}  ${use}`);
}
console.log(failed ? `\n${failed} pair(s) failed` : '\nAll pairs pass');
process.exit(failed ? 1 : 0);
