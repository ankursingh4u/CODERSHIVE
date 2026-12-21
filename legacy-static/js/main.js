/* CodersHive site: renders content from content.js and adds scroll and tilt effects.
   Content stays fully visible if any library fails to load. */
{
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const ph = on => on ? ' <span class="ph">placeholder</span>' : '';

  /* ---------- icons (simple line icons) ---------- */
  const I = {
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    crm: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5h5M16 9h5M18 13h3"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    apple: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    phone: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M6 6h12M6 18h12"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M8 11l2 2 3.5-4"/>',
    mega: '<path d="M3 10v4h4l6 4V6L7 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    headset: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="5" height="7" rx="2"/><rect x="16" y="13" width="5" height="7" rx="2"/><path d="M19 20a4 4 0 0 1-4 2h-2"/>',
    router: '<rect x="3" y="9" width="18" height="7" rx="2"/><path d="M7 16v3M12 16v3M17 16v3"/><path d="M8 9c0-3 2-5 4-5s4 2 4 5"/><path d="M6.6 12.5h.1"/>',
    cloud: '<path d="M7 18a4.5 4.5 0 0 1-.5-9 5.5 5.5 0 0 1 10.6-1.8A4.5 4.5 0 0 1 17 18z"/><path d="M9.5 12.5 12 10l2.5 2.5M12 10v7"/>',
    radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 18 6M12 12h.1"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    backup: '<path d="M7 17a4.5 4.5 0 0 1-.5-9 5.5 5.5 0 0 1 10.6-1.8A4.5 4.5 0 0 1 17 17z"/><path d="M12 11v7M9.5 15.5 12 18l2.5-2.5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12 20 3M16 4l2.5 2.5M19 1l2.5 2.5"/>',
    report: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'
  };
  const icon = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${I[k] || ''}</svg>`;

  /* ---------- illustrated product screens ---------- */
  const bars = (n, cls = '') => Array.from({ length: n }, (_, i) => `<i class="${cls}" style="--h:${30 + ((i * 37) % 65)}%"></i>`).join('');
  const UI = {
    crm: () => `<div class="ui crm"><div class="ui-top"><b>Pipeline</b><span>This month</span></div><div class="kan">${
      ['New', 'Contacted', 'Proposal', 'Won'].map((c, ci) => `<div class="col"><em>${c}</em>${
        Array.from({ length: 4 - (ci % 2) }, (_, k) => `<div class="deal${ci === 3 ? ' won' : ''}"><s></s><s class="short"></s></div>`).join('')}</div>`).join('')
    }</div></div>`,
    links: () => `<div class="ui links"><div class="ui-top"><b>My links</b><span>Last 7 days</span></div><div class="queue">${
      [['842 clicks', 'st0'], ['317 clicks', ''], ['205 clicks', ''], ['88 clicks', ''], ['Expired', 'st3']]
        .map(([s, c]) => `<div class="pt"><span class="av"></span><s></s><em class="${c}">${s}</em></div>`).join('')
    }</div></div>`,
    seo: () => `<div class="ui seo"><div class="ui-top"><b>Visibility score</b><span>Last 12 weeks</span></div><div class="chart">${bars(12)}</div><div class="kpis"><span><s></s><b></b></span><span><s></s><b></b></span><span><s></s><b></b></span></div></div>`,
    news: () => `<div class="ui news"><div class="ui-top"><b>Today's feed</b><span>Curated</span></div><div class="queue">${
      [['Top story', 'st0'], ['World', ''], ['Tech', ''], ['Business', ''], ['Breaking', 'st3']]
        .map(([s, c]) => `<div class="pt"><span class="av"></span><s></s><em class="${c}">${s}</em></div>`).join('')
    }</div></div>`,
    menu: () => `<div class="ui menu"><div class="ui-top"><b>Today's menu</b><span>Chinchilla, QLD</span></div><div class="kan">${
      ['Battered', 'Crumbed', 'Grilled', 'Combos'].map((c, ci) => `<div class="col"><em>${c}</em>${
        Array.from({ length: 3 - (ci % 2) }, (_, k) => `<div class="deal${ci === 3 ? ' won' : ''}"><s></s><s class="short"></s></div>`).join('')}</div>`).join('')
    }</div></div>`
  };

  /* ---------- render ---------- */
  $('#stats').innerHTML = S.stats.map(s =>
    `<div class="stat reveal"><b data-n="${s.n}" data-pre="${esc(s.pre)}" data-suf="${esc(s.suf)}">${esc(s.pre)}${s.n}${esc(s.suf)}</b><span>${esc(s.label)}</span></div>`).join('');

  $('#bento').innerHTML = S.services.map(s =>
    `<article class="card tilt reveal ${s.size || ''}"><div class="glow"></div>${icon(s.i)}<h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></article>`).join('');

  $('#productList').innerHTML = S.products.map((p, k) =>
    `<article class="product" style="--k:${k}"><div class="p-text"><span class="kind">${esc(p.kind)}</span><h3>${esc(p.name)}${ph(p.ph)}</h3><p>${esc(p.d)}</p><ul>${p.f.map(f => `<li>${esc(f)}</li>`).join('')}</ul><a class="btn ghost small" href="${p.url ? esc(p.url) : '#contact'}"${p.url ? ' target="_blank" rel="noopener"' : ''}>${p.url ? 'Visit live site' : 'Request a demo'}</a></div><div class="p-screen tilt"><div class="frame"><div class="dots"><i></i><i></i><i></i><span class="dots-url">${esc((p.url || '').replace(/^https?:\/\//, ''))}</span></div>${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.name)} live site screenshot" loading="lazy">` : UI[p.ui]()}</div></div></article>`).join('');

  $('#track').innerHTML = S.process.map((p, k) =>
    `<li class="step"><span class="num">${k + 1}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></li>`).join('');

  $('#workGrid').innerHTML = S.work.map((w, k) =>
    `<article class="work tilt reveal${w.ph ? ' is-ph' : ''}${k === 0 ? ' lead' : ''}"><span class="kind">${esc(w.tag)}</span><h3>${esc(w.t)}${ph(w.ph)}</h3><p>${esc(w.d)}</p><div class="metrics">${w.m.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></article>`).join('');

  $('#markets').innerHTML = S.markets.map(m =>
    `<article class="market tilt reveal"><span class="code">${esc(m.code)}</span><h3>${esc(m.c)}</h3><ul>${m.f.map(f => `<li>${esc(f)}</li>`).join('')}</ul></article>`).join('');

  $('#pillars').innerHTML = S.pillars.map((p, k) =>
    `<div class="pillar reveal"><span>${k + 1}</span><div><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div></div>`).join('');

  const loop = arr => { const h = arr.map(x => `<span>${esc(x)}</span>`).join(''); return h + `<span aria-hidden="true" class="dup">${h}</span>`; };
  $('#partners').innerHTML = loop(S.partners);
  $('#stack').innerHTML = loop(S.stack);

  $('#logos').innerHTML = S.logos.map(l => `<div class="logo reveal"><span>${esc(l)}</span></div>`).join('');

  $('#teamGrid').innerHTML = S.team.map(m => {
    const ini = m.ph ? '?' : m.n.split(/\s+/).map(w => w[0]).slice(0, 2).join('');
    return `<article class="member tilt reveal"><div class="hex"><span>${esc(ini)}</span></div><h3>${esc(m.n)}${ph(m.ph)}</h3><b>${esc(m.r)}</b><p>${esc(m.b)}</p></article>`;
  }).join('');

  /* ---------- menu ---------- */
  const menuBtn = $('#menuBtn'), drawer = $('#drawer');
  const setMenu = open => { document.body.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', open); };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  drawer.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

  /* ---------- 3D tilt on cards ---------- */
  if (fine && !reduce) {
    document.querySelectorAll('.tilt').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((x - 0.5) * 12).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  }

  /* ---------- form (connect to your backend on deploy) ---------- */
  const form = $('#form'), msg = $('#formMsg');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('#f-name').value.trim(), email = $('#f-email').value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { msg.textContent = 'Please add your name and a valid email.'; msg.className = 'form-msg err'; return; }
    const endpoint = form.dataset.endpoint; // set data-endpoint="/api/contact" on the <form> when you deploy
    if (!endpoint) { msg.textContent = 'Thanks! This preview does not send messages yet. Email hello@codershive.in and we will reply within 24 hours.'; msg.className = 'form-msg ok'; return; }
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form) });
      if (!res.ok) throw new Error(res.status);
      msg.textContent = 'Thanks! We will reply within 24 hours.'; msg.className = 'form-msg ok'; form.reset();
    } catch { msg.textContent = 'Something went wrong. Please email hello@codershive.in.'; msg.className = 'form-msg err'; }
  });

  /* ---------- smooth scroll + scroll animations ---------- */
  const hasGsap = window.gsap && window.ScrollTrigger;
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    window.__lenis = lenis;
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length < 2) return;
      const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -70 });
    }));
  }

  // nav background after scrolling
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  if (hasGsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);

    // hero entrance
    gsap.from('.hero .reveal', { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.15 });

    // section reveals
    gsap.utils.toArray('section:not(.hero) .reveal').forEach(el => {
      gsap.from(el, { y: 50, opacity: 0, rotateX: -8, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });

    // counters
    document.querySelectorAll('.stat b').forEach(b => {
      const n = +b.dataset.n, o = { v: 0 };
      gsap.to(o, { v: n, duration: 1.8, ease: 'power2.out', delay: 0.6,
        onUpdate: () => { b.textContent = b.dataset.pre + Math.round(o.v) + b.dataset.suf; } });
    });

    // hero content drifts up and fades as the next section arrives
    gsap.to('.hero-grid', { yPercent: -18, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      // products: stacked cards that shrink as the next one slides over
      const cards = gsap.utils.toArray('.product');
      cards.forEach((c, k) => {
        if (k === cards.length - 1) return;
        gsap.to(c, { scale: 0.92, opacity: 0.45, ease: 'none',
          scrollTrigger: { trigger: cards[k + 1], start: 'top 85%', end: 'top 120px', scrub: true } });
      });

      // process: pinned horizontal scroll
      const track = $('#track');
      track.parentElement.classList.add('pinned');
      const dist = () => track.scrollWidth - track.parentElement.clientWidth;
      const tw = gsap.to(track, { x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: '#process', start: 'center center', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      gsap.utils.toArray('.step').forEach(s => gsap.from(s, { opacity: 0.25, scale: 0.9,
        scrollTrigger: { trigger: s, containerAnimation: tw, start: 'left 85%', end: 'left 50%', scrub: true } }));
      return () => track.parentElement.classList.remove('pinned');
    });

    addEventListener('load', () => ScrollTrigger.refresh());
  }
}
