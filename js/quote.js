// Pure quote + validation logic. No DOM here, so it runs in the browser and in Node tests.
(function (root) {
  const PACKAGES = {
    tiffin: { name: 'Tiffin Lunch', perGuest: 450 },
    festive: { name: 'Festive Thali', perGuest: 850 },
    grand: { name: 'Grand Mandap', perGuest: 1400 },
  };
  const EVENT_TYPES = ['office', 'birthday', 'pooja', 'wedding', 'other'];
  const MIN_GUESTS = 20;
  const MAX_GUESTS = 500;
  const DISCOUNT_FROM = 150; // guests
  const DISCOUNT_RATE = 0.1;
  const LEAD_DAYS = 7;

  function parseGuests(value) {
    const s = String(value ?? '').trim();
    return /^\d+$/.test(s) ? Number(s) : NaN;
  }

  // Returns null when there is not enough valid input to price yet.
  function calcQuote(guestsInput, packageId) {
    const guests = parseGuests(guestsInput);
    const pkg = PACKAGES[packageId];
    if (!pkg || !(guests >= MIN_GUESTS && guests <= MAX_GUESTS)) return null;
    const subtotal = guests * pkg.perGuest;
    const discount = guests >= DISCOUNT_FROM ? Math.round(subtotal * DISCOUNT_RATE) : 0;
    return { guests, perGuest: pkg.perGuest, packageName: pkg.name, subtotal, discount, total: subtotal - discount };
  }

  // today: a Date (injected so tests are deterministic). Dates compared as local YYYY-MM-DD.
  function validate(v, today = new Date()) {
    const e = {};
    const name = (v.name || '').trim();
    if (!name) e.name = 'Enter your name.';
    else if (name.length < 2 || name.length > 80) e.name = 'Name must be 2 to 80 characters.';

    const email = (v.email || '').trim();
    if (!email) e.email = 'Enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = 'Enter an email like name@example.com.';

    const phone = (v.phone || '').trim();
    if (phone) {
      const digits = phone.replace(/[\s()+-]/g, '');
      if (!/^\d{10,13}$/.test(digits)) e.phone = 'Phone must have 10 to 13 digits, or leave it empty.';
    }

    if (!EVENT_TYPES.includes(v.eventType)) e.eventType = 'Choose the type of event.';

    const date = v.date || '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) e.date = 'Choose the date of your event.';
    else if (date < isoDate(addDays(today, LEAD_DAYS))) e.date = `Pick a date at least ${LEAD_DAYS} days from today.`;

    const guests = parseGuests(v.guests);
    if (String(v.guests ?? '').trim() === '') e.guests = 'Enter the number of guests.';
    else if (Number.isNaN(guests)) e.guests = 'Guests must be a whole number.';
    else if (guests < MIN_GUESTS || guests > MAX_GUESTS) e.guests = `We cater for ${MIN_GUESTS} to ${MAX_GUESTS} guests.`;

    if (!PACKAGES[v.package]) e.package = 'Choose a menu.';

    if ((v.notes || '').length > 500) e.notes = 'Keep notes under 500 characters.';
    return e;
  }

  function addDays(d, n) {
    const c = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    c.setDate(c.getDate() + n);
    return c;
  }
  function isoDate(d) {
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }
  const formatINR = n => '₹' + n.toLocaleString('en-IN');

  const api = { PACKAGES, MIN_GUESTS, MAX_GUESTS, LEAD_DAYS, calcQuote, validate, addDays, isoDate, formatINR };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Quote = api;
})(this);
