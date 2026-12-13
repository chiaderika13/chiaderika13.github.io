/* derikachia.com: navigation drawer, search, on-this-page TOC, small helpers */
{
  const body = document.body;

  /* ----- mobile navigation drawer ----- */
  const openBtn = document.querySelector('[data-open-nav]');
  const setNav = open => {
    body.classList.toggle('nav-open', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
  };
  if (openBtn) openBtn.addEventListener('click', () => setNav(true));
  document.querySelectorAll('[data-close-nav]').forEach(el => el.addEventListener('click', () => setNav(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });

  /* ----- wide tables scroll on small screens ----- */
  document.querySelectorAll('.prose > table').forEach(t => {
    const w = document.createElement('div'); w.className = 'table-scroll';
    t.parentNode.insertBefore(w, t); w.appendChild(t);
  });

  /* ----- keyboard access for regions that scroll sideways ----- */
  const markScroll = () => document.querySelectorAll('.fig-scroll, .table-scroll, pre, .flow, .tabs').forEach(el => {
    if (el.scrollWidth > el.clientWidth + 2) {
      if (!el.hasAttribute('tabindex')) { el.setAttribute('tabindex', '0'); el.dataset.scrollFocus = ''; }
      if (!el.getAttribute('aria-label') && !el.getAttribute('role')) { el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Scrollable content'); }
    }
  });
  markScroll(); addEventListener('resize', markScroll);
  window.markScroll = markScroll;

  /* ----- on this page ----- */
  const toc = document.getElementById('toc');
  const heads = [...document.querySelectorAll('.prose h2, .prose h3')].filter(h => !h.closest('.demo'));
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  if (toc) {
    if (heads.length < 2) { const t = toc.closest('.toc'); if (t) t.style.visibility = 'hidden'; }
    heads.forEach(h => {
      if (!h.id) h.id = slug(h.textContent);
      const a = document.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent;
      if (h.tagName === 'H3') a.className = 'l3';
      toc.appendChild(a);
    });
    const links = [...toc.querySelectorAll('a')];
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-15% 0px -70% 0px' });
    heads.forEach(h => spy.observe(h));
  }

  /* ----- search ----- */
  const q = document.getElementById('q');
  const res = document.getElementById('searchResults');
  let index = null, sel = 0;
  const load = () => {
    if (index) return Promise.resolve(index);
    return fetch(q.dataset.index).then(r => r.json()).then(d => (index = d.map(x => ({ ...x, hay: (x.title + ' ' + x.section + ' ' + x.description + ' ' + x.body).toLowerCase() })))).catch(() => (index = []));
  };
  const render = () => {
    const term = q.value.trim().toLowerCase();
    if (!term) { res.classList.remove('open'); return; }
    const words = term.split(/\s+/);
    const hits = (index || []).filter(x => words.every(w => x.hay.includes(w)))
      .sort((a, b) => (b.title.toLowerCase().includes(words[0]) ? 1 : 0) - (a.title.toLowerCase().includes(words[0]) ? 1 : 0))
      .slice(0, 8);
    res.innerHTML = ''; sel = 0;
    if (!hits.length) {
      const n = document.createElement('div'); n.className = 'none';
      n.textContent = 'No matches. Try “AI”, “onboarding”, or “FireEye”.'; res.appendChild(n);
    }
    hits.forEach((h, i) => {
      const a = document.createElement('a'); a.href = h.url; a.setAttribute('role', 'option');
      if (h.key) a.dataset.sec = h.key;
      if (i === 0) a.className = 'sel';
      const b = document.createElement('b'); b.textContent = h.title;
      const s = document.createElement('span');
      const c = document.createElement('span'); c.className = 'chip'; c.textContent = h.section;
      s.append(c, document.createTextNode(h.description || ''));
      a.append(b, s); res.appendChild(a);
    });
    res.classList.add('open');
  };
  if (q && res) {
    q.addEventListener('focus', load);
    q.addEventListener('input', () => load().then(render));
    q.addEventListener('keydown', e => {
      const items = [...res.querySelectorAll('a')];
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!items.length) return;
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach((a, i) => a.classList.toggle('sel', i === sel));
      } else if (e.key === 'Enter' && items[sel]) {
        e.preventDefault(); items[sel].click();
      } else if (e.key === 'Escape') { res.classList.remove('open'); q.blur(); }
    });
    document.addEventListener('click', e => { if (!e.target.closest('.search')) res.classList.remove('open'); });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
    });
  }

  /* ----- reading progress and back to top ----- */
  const bar = document.querySelector('.read-progress i');
  const top = document.querySelector('.to-top');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + '%';
    if (top) top.classList.toggle('show', scrollY > 900);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (top) top.addEventListener('click', () => { scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); const m = document.getElementById('main'); if (m) { m.setAttribute('tabindex', '-1'); m.focus({ preventScroll: true }); } });

  /* ----- was this helpful ----- */
  const msg = document.getElementById('hmsg');
  document.querySelectorAll('[data-h]').forEach(b => b.addEventListener('click', () => {
    if (!msg) return;
    msg.textContent = b.dataset.h === 'yes'
      ? 'Glad it helped. The best next step is a conversation: chiaderika@gmail.com'
      : "Thanks for the feedback! I'm always revising. Tell me what was missing or the error @ [chiaderika@gmail.com](mailto:chiaderika@gmail.com).";
  }));
}
