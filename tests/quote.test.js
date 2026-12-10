// Run: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const { calcQuote, validate, formatINR } = require('../js/quote.js');

const today = new Date(2026, 11, 10); // 10 Dec 2026
const valid = {
  name: 'Asha Rao', email: 'asha@example.com', phone: '', eventType: 'wedding',
  date: '2027-01-20', guests: '120', package: 'festive', notes: '',
};

test('quote: guests x price per guest', () => {
  assert.deepEqual(calcQuote('40', 'tiffin'), {
    guests: 40, perGuest: 450, packageName: 'Tiffin Lunch', subtotal: 18000, discount: 0, total: 18000,
  });
});

test('quote: 10% off from 150 guests, not at 149', () => {
  assert.equal(calcQuote('149', 'grand').discount, 0);
  const q = calcQuote('150', 'grand');
  assert.equal(q.subtotal, 210000);
  assert.equal(q.discount, 21000);
  assert.equal(q.total, 189000);
});

test('quote: null for out-of-range, non-integer or missing input', () => {
  for (const g of ['19', '501', '25.5', '-30', '', 'abc', '1e2']) assert.equal(calcQuote(g, 'tiffin'), null, g);
  assert.equal(calcQuote('50', 'nope'), null);
  assert.ok(calcQuote('20', 'tiffin') && calcQuote('500', 'tiffin'));
});

test('validate: a complete enquiry has no errors', () => {
  assert.deepEqual(validate(valid, today), {});
});

test('validate: empty form flags every required field', () => {
  const e = validate({}, today);
  assert.deepEqual(Object.keys(e).sort(), ['date', 'email', 'eventType', 'guests', 'name', 'package']);
});

test('validate: bad values', () => {
  const e = validate({ ...valid, email: 'asha@', phone: '12345', guests: '12', date: '2026-12-16', notes: 'x'.repeat(501) }, today);
  assert.ok(e.email && e.phone && e.guests && e.date && e.notes);
});

test('validate: date exactly 7 days ahead is allowed, 6 is not', () => {
  assert.equal(validate({ ...valid, date: '2026-12-17' }, today).date, undefined);
  assert.ok(validate({ ...valid, date: '2026-12-16' }, today).date);
});

test('validate: optional phone accepts common formats', () => {
  assert.equal(validate({ ...valid, phone: '+91 98765-43210' }, today).phone, undefined);
});

test('formatINR uses Indian digit grouping', () => {
  assert.equal(formatINR(189000), '₹1,89,000');
});
