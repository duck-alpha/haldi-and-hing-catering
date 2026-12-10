// Checks WCAG contrast for every text/background pair the site uses.
// Usage: node scripts/check-contrast.js   (exits 1 if any pair fails)
const fs = require('fs');
const path = require('path');

const css = fs.readFileSync(path.join(__dirname, '../css/tokens.css'), 'utf8');
const hex = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(m => [m[1], m[2]]));
const scrims = Object.fromEntries([...css.matchAll(/--(scrim-[\w-]+):\s*rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/g)]
  .map(m => [m[1], { rgb: [m[2], m[3], m[4]].map(Number), a: Number(m[5]) }]));

const toRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
// A scrim over a photo: assume the worst case, a pure white photo pixel underneath.
const rgbOf = name => {
  if (hex[name]) return toRgb(hex[name]);
  const s = scrims[name];
  return s.rgb.map(c => c * s.a + 255 * (1 - s.a));
};
const lum = rgb => {
  const [r, g, b] = rgb.map(c => c / 255).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(rgbOf(a)), lum(rgbOf(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [text, background, minimum, where it is used]
const pairs = [
  ['neutral-900', 'neutral-100', 4.5, 'headings on light page'],
  ['neutral-700', 'neutral-100', 4.5, 'body text on light page'],
  ['neutral-600', 'neutral-100', 4.5, 'secondary text on light page'],
  ['neutral-700', 'neutral-50', 4.5, 'body text on cards'],
  ['neutral-600', 'neutral-50', 4.5, 'hints on cards'],
  ['primary-700', 'neutral-100', 4.5, 'gold accent text on light page'],
  ['primary-700', 'neutral-50', 4.5, 'gold accent text on cards'],
  ['neutral-50', 'neutral-900', 4.5, 'text on darkest (hero, footer)'],
  ['neutral-50', 'neutral-800', 4.5, 'text on dark sections'],
  ['neutral-400', 'neutral-900', 4.5, 'muted text on darkest'],
  ['neutral-400', 'neutral-800', 4.5, 'muted text on dark sections'],
  ['primary-300', 'neutral-900', 4.5, 'gold script / links on darkest'],
  ['primary-300', 'neutral-800', 4.5, 'gold script / links on dark'],
  ['neutral-900', 'primary-300', 4.5, 'gold button text'],
  ['neutral-900', 'primary-200', 4.5, 'gold button hover'],
  ['neutral-900', 'primary-400', 4.5, 'gold button active'],
  ['primary-100', 'neutral-900', 4.5, 'dark button text'],
  ['primary-100', 'primary-800', 4.5, 'dark button hover'],
  ['primary-600', 'neutral-100', 3, 'large gold script / ornaments on light (3:1)'],
  ['neutral-900', 'primary-100', 4.5, 'text on soft gold (selected menu)'],
  ['neutral-50', 'scrim-strong', 4.5, 'white text on photo + strong scrim (white photo worst case)'],
  ['primary-200', 'scrim-strong', 3, 'gold script (large) on photo + strong scrim'],
  ['neutral-700', 'neutral-300', 4.5, 'disabled button text'],
  ['neutral-500', 'neutral-50', 3, 'input border vs card (non-text 3:1)'],
  ['primary-700', 'neutral-50', 3, 'focus ring on cards (non-text 3:1)'],
  ['primary-300', 'neutral-900', 3, 'focus ring on dark (non-text 3:1)'],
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
