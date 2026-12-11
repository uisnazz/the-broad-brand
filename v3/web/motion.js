// The Broad website motion: reveal on scroll, loop draw-in, parallax, count-up, sticky header. Respects reduced motion.
(() => {
  const still = /still/.test(location.search); if (still) document.documentElement.classList.add('still');
  const reduce = still || matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.lw>svg path').forEach(p => p.setAttribute('pathLength', '1'));
  const top = document.querySelector('.top');
  const onScroll = () => {
    top && top.classList.toggle('scrolled', scrollY > 10);
    if (reduce) return;
    document.querySelectorAll('.para').forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      el.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -0.08}px) scale(1.12)`;
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const count = el => {
    const end = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (Number.isInteger(end) ? Math.round(end * e) : (end * e).toFixed(1)) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const els = document.querySelectorAll('.rv,.unfold,.lw,[data-count]');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => { e.classList.add('in-view'); if (e.dataset.count) e.textContent = e.dataset.count + (e.dataset.suffix || ''); }); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in-view'); if (e.target.dataset.count) count(e.target); io.unobserve(e.target);
  }), { threshold: .18, rootMargin: '0px 0px -6% 0px' });
  els.forEach(e => io.observe(e));
})();
// Phone menu
(() => {
  const m = document.getElementById('mnav'), open = document.querySelector('.menu'), close = m && m.querySelector('.mclose');
  if (!m || !open) return;
  const set = v => { m.hidden = !v; open.setAttribute('aria-expanded', v); document.body.classList.toggle('menu-open', v); (v ? close : open).focus(); };
  open.addEventListener('click', () => set(true)); close.addEventListener('click', () => set(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) set(false); });
  m.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
})();
