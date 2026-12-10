// Page behaviour: mobile nav, live quote, form validation. Logic lives in quote.js.
(function () {
  const { calcQuote, validate, addDays, isoDate, formatINR, LEAD_DAYS } = window.Quote;

  /* Mobile navigation */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  const setNav = open => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    document.querySelector('.site-header').classList.toggle('is-open', open);
    // The mobile menu covers the page: keep keyboard focus out of what is behind it.
    for (const el of document.querySelectorAll('main, .site-footer, .quick-tab, .logo')) el.inert = open;
  };
  toggle.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setNav(false); toggle.focus(); }
  });

  /* Form */
  const form = document.getElementById('quote-form');
  const submit = form.querySelector('[type="submit"]');
  const summary = document.getElementById('error-summary');
  const output = document.getElementById('quote-output');
  const success = document.getElementById('success');
  const FIELDS = ['name', 'email', 'phone', 'eventType', 'date', 'guests', 'package', 'notes'];
  let attempted = false;

  form.elements.date.min = isoDate(addDays(new Date(), LEAD_DAYS));
  submit.disabled = false; // enabled only once JS runs, so the form can never post without validation

  const values = () => Object.fromEntries(FIELDS.map(f => [f, form.elements[f].value]));
  // The radio group's focus target and the element carrying aria-invalid
  const target = f => (f === 'package' ? form.elements.package[0] : form.elements[f]);
  const invalidEl = f => (f === 'package' ? form.querySelector('fieldset') : form.elements[f]);

  function showErrors(errors) {
    for (const f of FIELDS) {
      const msg = errors[f];
      const p = document.getElementById(`f-${f}-err`);
      invalidEl(f).setAttribute('aria-invalid', String(Boolean(msg)));
      p.hidden = !msg;
      p.innerHTML = msg ? `<svg class="icon" aria-hidden="true"><use href="#icon-alert"/></svg><span></span>` : '';
      if (msg) p.querySelector('span').textContent = msg;
    }
  }

  function renderSummary(errors) {
    const keys = FIELDS.filter(f => errors[f]);
    summary.hidden = !keys.length;
    if (!keys.length) return;
    document.getElementById('error-summary-title').textContent =
      `Please fix ${keys.length} ${keys.length === 1 ? 'thing' : 'things'} before sending`;
    const ul = summary.querySelector('ul');
    ul.replaceChildren(...keys.map(f => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${target(f).id || 'f-package-err'}`;
      a.textContent = errors[f];
      a.addEventListener('click', e => { e.preventDefault(); target(f).focus(); });
      li.append(a);
      return li;
    }));
  }

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let shownTotal = 0;
  let lastKey = '';

  // Visual count-up only; screen readers get the final total from the hidden span.
  function countTo(el, to) {
    const from = shownTotal;
    shownTotal = to;
    if (calm.matches || from === to) { el.textContent = formatINR(to); return; }
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / 700);
      el.textContent = formatINR(Math.round(from + (to - from) * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function renderQuote() {
    const v = values();
    const q = calcQuote(v.guests, v.package);
    const key = q ? `${q.guests}|${v.package}` : '';
    if (key === lastKey) return; // avoid re-announcing an unchanged quote
    lastKey = key;
    if (!q) {
      shownTotal = 0;
      output.innerHTML = '<p class="quote-empty">Enter 20 to 500 guests and pick a menu to see a price.</p>';
      return;
    }
    output.innerHTML = `
      <dl>
        <div class="quote-row"><dt>${q.packageName}</dt><dd>${formatINR(q.perGuest)} × ${q.guests}</dd></div>
        <div class="quote-row"><dt>Subtotal</dt><dd>${formatINR(q.subtotal)}</dd></div>
        ${q.discount ? `<div class="quote-row"><dt>150+ guests, 10% off</dt><dd>− ${formatINR(q.discount)}</dd></div>` : ''}
      </dl>
      <p class="quote-total is-bumped"><span class="visually-hidden">Total ${formatINR(q.total)}</span><span aria-hidden="true" class="quote-count"></span></p>`;
    countTo(output.querySelector('.quote-count'), q.total);
  }

  /* "Quote this menu" buttons on the package cards */
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-pick]');
    if (!btn) return;
    const radio = form.querySelector(`input[name="package"][value="${btn.dataset.pick}"]`);
    radio.checked = true;
    renderQuote();
    document.getElementById('enquire').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
    radio.focus({ preventScroll: true });
  });

  form.addEventListener('input', () => {
    renderQuote();
    if (attempted) { const errors = validate(values()); showErrors(errors); renderSummary(errors); }
  });
  form.addEventListener('change', renderQuote);

  form.addEventListener('submit', e => {
    e.preventDefault(); // demo: nothing is ever sent
    attempted = true;
    const errors = validate(values());
    showErrors(errors);
    renderSummary(errors);
    if (Object.keys(errors).length) { summary.focus(); return; }

    const v = values();
    const q = calcQuote(v.guests, v.package);
    document.getElementById('success-text').textContent =
      `Thanks, ${v.name.trim()}. Your ${q.packageName} enquiry for ${q.guests} guests on ${v.date} ` +
      `comes to about ${formatINR(q.total)}. This is a demo, so nothing was sent. A real kitchen would reply to ${v.email.trim()}.`;
    success.hidden = false;
    form.hidden = true;
    success.focus();
    if (window.HHMotion) window.HHMotion.burst(); // decorative; the form works without motion.js
  });

  document.getElementById('new-enquiry').addEventListener('click', () => {
    form.reset();
    attempted = false;
    showErrors({});
    summary.hidden = true;
    success.hidden = true;
    form.hidden = false;
    renderQuote();
    form.elements.name.focus();
  });

  renderQuote();
})();
