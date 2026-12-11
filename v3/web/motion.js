// Split headlines into words (keeping the looped word whole) so they can rise one by one
(() => {
  document.querySelectorAll('main h1.hl, main h2.hl, .sec-h h2, .bm-line, .rant q').forEach(h => {
    let w = 0;
    const wrap = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(t => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            const o = document.createElement('span'); o.className = 'sw-w';
            const i = document.createElement('span'); i.textContent = t; i.style.setProperty('--w', w++);
            o.appendChild(i); frag.appendChild(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.classList.contains('lw')) {
          const o = document.createElement('span'); o.className = 'sw-w'; o.style.overflow = 'visible';
          const i = document.createElement('span'); i.style.setProperty('--w', w++);
          n.replaceWith(o); i.appendChild(n); o.appendChild(i);
        } else if (n.nodeType === 1 && n.tagName !== 'SVG') wrap(n);
      });
    };
    wrap(h); h.classList.add('split');
  });
  if (!document.querySelector('.progress')) { const pl = document.createElement('div'); pl.className = 'pline'; document.body.appendChild(pl); }
})();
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
    const prog = (el) => { const r = el.getBoundingClientRect(); return Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height))); };
    const b = document.querySelector('.bm-b');
    if (b) { const k = prog(b.closest('section')); b.style.transform = `rotate(${(0.5 - k) * 28}deg) scale(${0.8 + Math.sin(k * Math.PI) * 0.3})`; }
    const ic = document.querySelector('.col-ico');
    if (ic) { const k = prog(ic.closest('section')); ic.style.transform = `translateY(${(k - .3) * -90}px) rotate(${(k - .3) * 10}deg)`; }
    const pl = document.querySelector('.pline');
    if (pl) pl.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))})`;
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  const count = el => {
    const end = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (Number.isInteger(end) ? Math.round(end * e) : (end * e).toFixed(1)) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const els = document.querySelectorAll('.rv,.unfold,.lw,[data-count],.split,.sec-h,.bigmark,.bigmark-wrap');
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

// Footer: Lagos clock, and the wordmark's light follows the pointer
(() => {
  const c = document.getElementById('lagos');
  const tick = () => { if (c) c.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' }).format(new Date()); };
  tick(); setInterval(tick, 15000);
  const w = document.querySelector('.bigmark-wrap'), m = document.querySelector('.bigmark');
  if (w && m && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    w.addEventListener('pointermove', e => { const r = w.getBoundingClientRect(); m.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); });
    let t = 0; const drift = () => { if (!w.matches(':hover')) { t += 0.006; m.style.setProperty('--mx', (50 + Math.sin(t) * 35).toFixed(1) + '%'); } requestAnimationFrame(drift); }; drift();
  }
})();
