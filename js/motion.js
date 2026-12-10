// Decorative motion: preloader, hero slideshow, dust, carousels, marquees, reveals, tilt, cursor, confetti.
// Everything here is optional: the page and the form work if this file fails. Colors come from CSS tokens.
(function () {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const css = getComputedStyle(root);
  const tok = name => css.getPropertyValue(`--${name}`).trim();
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const setIcon = (btn, playing, what) => {
    btn.querySelector('use').setAttribute('href', playing ? '#icon-pause' : '#icon-play');
    btn.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} ${what}`);
  };

  /* Preloader */
  const done = () => root.classList.add('is-loaded');
  if (calm) done();
  else {
    addEventListener('load', () => setTimeout(done, 900));
    setTimeout(done, 2500); // hard cap
  }

  /* Split hero title into letters (one accessible name kept on the heading) */
  const title = $('[data-split]');
  if (title) {
    const text = title.textContent;
    title.setAttribute('aria-label', text);
    const wrap = document.createElement('span');
    wrap.setAttribute('aria-hidden', 'true');
    let i = 0;
    text.split(' ').forEach((word, w) => {
      if (w) wrap.append(' ');
      const wordEl = document.createElement('span');
      wordEl.className = 'word'; // keeps letters of one word on one line
      for (const ch of word) {
        const s = document.createElement('span');
        s.className = 'char';
        s.style.setProperty('--i', i++);
        s.textContent = ch;
        wordEl.append(s);
      }
      wrap.append(wordEl);
    });
    title.replaceChildren(wrap);
  }

  /* Header state, scroll progress, parallax */
  const header = $('.site-header');
  const parallax = $$('.moment-photo img, .enquire-bg img');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY;
    header && header.classList.toggle('is-scrolled', y > 40);
    root.style.setProperty('--progress', (y / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4));
    if (calm) return;
    for (const img of parallax) {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1..1 around centre
      img.style.setProperty('--parallax', `${(p * -8).toFixed(2)}%`);
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Hero slideshow */
  const slides = $$('.hero-slide');
  const caption = $('.hero-caption');
  const bars = $$('.hero-bars span');
  const heroPause = $('[data-hero="pause"]');
  const hero = $('.hero');
  const SLIDE_MS = 6000;
  let current = 0, heroTimer = null, heroPlaying = !calm, heroHeld = false;
  root.style.setProperty('--slide-ms', `${SLIDE_MS}ms`);
  function show(n) {
    if (!slides.length) return;
    current = (n + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle('is-active', i === current);
      s.setAttribute('aria-hidden', String(i !== current));
    });
    bars.forEach((b, i) => {
      b.classList.toggle('is-done', i < current);
      b.classList.remove('is-active');
      if (i === current) { void b.offsetWidth; b.classList.add('is-active'); } // restart bar animation
    });
    const fc = slides[current].querySelector('figcaption');
    if (caption && fc) {
      caption.innerHTML = fc.innerHTML; // author-written caption markup, not user input
      caption.classList.remove('is-changing'); void caption.offsetWidth; caption.classList.add('is-changing');
    }
    // Lazy slides: start fetching the next one early
    const next = slides[(current + 1) % slides.length].querySelector('img');
    if (next) next.loading = 'eager';
    schedule();
  }
  function schedule() {
    clearTimeout(heroTimer);
    hero && hero.classList.toggle('is-paused', !heroPlaying || heroHeld);
    if (heroPlaying && !heroHeld) heroTimer = setTimeout(() => show(current + 1), SLIDE_MS);
  }
  if (slides.length) {
    $('[data-hero="prev"]')?.addEventListener('click', () => show(current - 1));
    $('[data-hero="next"]')?.addEventListener('click', () => show(current + 1));
    if (heroPause) {
      setIcon(heroPause, heroPlaying, 'slideshow');
      heroPause.addEventListener('click', () => { heroPlaying = !heroPlaying; setIcon(heroPause, heroPlaying, 'slideshow'); schedule(); });
    }
    // Hold while keyboard focus is inside the hero
    hero.addEventListener('focusin', () => { heroHeld = true; schedule(); });
    hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget)) { heroHeld = false; schedule(); } });
    show(0);
  }

  /* Golden dust over the hero */
  const dust = $('.hero-dust');
  if (dust && !calm) {
    const ctx = dust.getContext('2d');
    const colors = [tok('primary-200'), tok('primary-300'), tok('primary-100')];
    let w, h, parts = [], visible = true, running = false, mouse = { x: -999, y: -999 };
    const resize = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = dust.clientWidth; h = dust.clientHeight;
      dust.width = w * dpr; dust.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: Math.round(Math.min(90, w / 14)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + .4,
        vx: (Math.random() - .5) * .25, vy: -(Math.random() * .4 + .1), a: Math.random() * .6 + .2,
        c: colors[Math.floor(Math.random() * colors.length)], t: Math.random() * 6.28,
      }));
    };
    const frame = () => {
      if (!visible || hero.classList.contains('is-paused')) { running = false; return; }
      running = true;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 12000) { p.vx += dx / 4000; p.vy += dy / 4000; } // drift away from the pointer
        p.vx *= .98; p.vy = p.vy * .98 - .004;
        p.x += p.vx; p.y += p.vy; p.t += .03;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; p.vy = -(Math.random() * .4 + .1); }
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        ctx.globalAlpha = p.a * (.6 + .4 * Math.sin(p.t));
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(frame);
    };
    resize();
    addEventListener('resize', resize);
    hero.addEventListener('pointermove', e => { const r = dust.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
    hero.addEventListener('pointerleave', () => { mouse = { x: -999, y: -999 }; });
    const resume = () => { if (!running) frame(); };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; resume(); }).observe(hero);
    // The slideshow pause button also stops the dust (it toggles .is-paused on the hero)
    new MutationObserver(resume).observe(hero, { attributes: true, attributeFilter: ['class'] });
    frame();
  }

  /* Marquees: duplicate content for a seamless loop, with a pause button */
  for (const m of $$('[data-marquee]')) {
    const track = $('.marquee-track', m), group = $('.marquee-group', m), btn = $('.marquee-pause', m);
    if (!track || !group) continue;
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.inert = true;
    track.append(clone);
    if (calm) { btn && (btn.hidden = true); continue; }
    const what = btn ? btn.getAttribute('aria-label').replace(/^Pause /, '') : '';
    btn?.addEventListener('click', () => {
      const paused = m.classList.toggle('is-paused');
      setIcon(btn, !paused, what);
    });
  }

  /* Dish carousel: buttons, autoplay, drag, progress */
  const track = $('#dish-track');
  if (track) {
    const band = track.closest('.dishes-band');
    const pauseBtn = $('[data-dish="pause"]');
    const progress = $('.dish-progress', band);
    const step = () => (track.querySelector('.dish')?.getBoundingClientRect().width || 300) + 20;
    const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const go = dir => {
      if (dir > 0 && atEnd()) track.scrollTo({ left: 0 });
      else if (dir < 0 && track.scrollLeft <= 4) track.scrollTo({ left: track.scrollWidth });
      else track.scrollBy({ left: dir * step() });
    };
    $('[data-dish="prev"]')?.addEventListener('click', () => go(-1));
    $('[data-dish="next"]')?.addEventListener('click', () => go(1));
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    const updateProgress = () => {
      const max = track.scrollWidth - track.clientWidth;
      const ratio = track.clientWidth / track.scrollWidth + (max > 0 ? track.scrollLeft / max : 0) * (1 - track.clientWidth / track.scrollWidth);
      progress && progress.style.setProperty('--dish-progress', ratio.toFixed(3));
    };
    track.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    let playing = !calm, held = false, timer = null;
    const tick = () => { clearInterval(timer); if (playing && !held) timer = setInterval(() => go(1), 3800); };
    if (pauseBtn) {
      setIcon(pauseBtn, playing, 'dish carousel');
      pauseBtn.addEventListener('click', () => { playing = !playing; setIcon(pauseBtn, playing, 'dish carousel'); tick(); });
    }
    band.addEventListener('pointerenter', () => { held = true; tick(); });
    band.addEventListener('pointerleave', () => { held = false; tick(); });
    band.addEventListener('focusin', () => { held = true; tick(); });
    band.addEventListener('focusout', e => { if (!band.contains(e.relatedTarget)) { held = false; tick(); } });
    tick();

    // Mouse drag (touch already swipes natively)
    let dragX = null, startLeft = 0, moved = false;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      dragX = e.clientX; startLeft = track.scrollLeft; moved = false;
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointermove', e => {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-dragging'); }
      track.scrollLeft = startLeft - dx;
    });
    const endDrag = () => {
      if (dragX === null) return;
      dragX = null;
      track.classList.remove('is-dragging');
      if (moved) { const s = step(); track.scrollTo({ left: Math.round(track.scrollLeft / s) * s }); }
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
  }

  /* Reveal on scroll + counters */
  const counters = $$('[data-count]');
  const countUp = el => {
    const to = Number(el.dataset.count);
    if (calm || !to) return;
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / 1600);
      el.textContent = Math.round(to * (1 - (1 - t) ** 4));
      if (t < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        if (e.target.dataset.count) countUp(e.target);
        io.unobserve(e.target);
      }
    }, { threshold: .15, rootMargin: '0px 0px -5% 0px' });
    $$('[data-reveal]').concat(counters).forEach(el => io.observe(el));
  } else {
    $$('[data-reveal]').forEach(el => el.classList.add('is-in'));
  }

  /* Confetti of spice-coloured flakes, fired by main.js after a successful enquiry */
  const cv = $('.confetti');
  window.HHMotion = {
    burst() {
      if (!cv || calm) return;
      const ctx = cv.getContext('2d');
      const dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const colors = ['primary-200', 'primary-300', 'primary-500', 'primary-700', 'neutral-50', 'success-500'].map(tok);
      const flakes = Array.from({ length: 160 }, () => ({
        x: innerWidth / 2, y: innerHeight * .55, vx: (Math.random() - .5) * 18, vy: -Math.random() * 18 - 6,
        s: Math.random() * 8 + 4, r: Math.random() * 6.28, vr: (Math.random() - .5) * .3,
        c: colors[Math.floor(Math.random() * colors.length)], round: Math.random() < .4,
      }));
      const end = performance.now() + 3200;
      const frame = now => {
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        for (const f of flakes) {
          f.vy += .45; f.vx *= .985; f.x += f.vx; f.y += f.vy; f.r += f.vr;
          ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.r); ctx.fillStyle = f.c;
          if (f.round) { ctx.beginPath(); ctx.arc(0, 0, f.s / 2.5, 0, 6.283); ctx.fill(); }
          else ctx.fillRect(-f.s / 2, -f.s / 4, f.s, f.s / 2);
          ctx.restore();
        }
        if (now < end) requestAnimationFrame(frame); else ctx.clearRect(0, 0, innerWidth, innerHeight);
      };
      requestAnimationFrame(frame);
    },
  };
  if (calm || !finePointer) return; // pointer effects below are mouse-only


  /* 3D tilt on package cards */
  for (const card of $$('.tilt')) {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 10}deg`);
      card.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - .5) * -10}deg`);
    });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  }

  /* Magnetic buttons */
  for (const b of $$('.magnetic')) {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  }

  /* Cursor ring (the native cursor stays visible) */
  const dot = $('.cursor-dot');
  if (dot) {
    root.classList.add('has-cursor');
    let x = -100, y = -100, cx = -100, cy = -100;
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY;
      dot.classList.toggle('is-hover', !!e.target.closest('a, button, label, .dish-track'));
    }, { passive: true });
    const follow = () => {
      cx += (x - cx) * .18; cy += (y - cy) * .18;
      dot.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(follow);
    };
    follow();
  }

})();
