(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 60.01rem)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const jobs = [];
  let ticking = false;
  const frame = () => { ticking = false; jobs.forEach((fn) => fn()); };
  const kick = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', () => { layout(); kick(); });

  /* hero: the covers ride a dotted wheel that turns with the scroll */
  const hero = document.getElementById('hero');
  const arc = hero.querySelector('.arc');
  const ring = arc.querySelector('.arc__ring');
  const cards = [...arc.querySelectorAll('.arc__card')];
  const now = document.getElementById('arc-now');
  const N = cards.length;
  const STEP = (66 * Math.PI) / 180;
  let geo = null;

  function layout() {
    const on = wide.matches && !reduce.matches;
    root.classList.toggle('wheel', on);
    if (!on) {
      geo = null;
      cards.forEach((c) => { c.removeAttribute('style'); c.classList.remove('is-out', 'is-in-coming'); });
      return;
    }
    const w = arc.clientWidth;
    const h = arc.clientHeight;
    const R = h * 0.5;
    const cx = -R * 0.32;
    const cy = h / 2;
    const cardW = Math.max(240, Math.min(390, w - (cx + R) - 8, h * 0.52));
    geo = { R, cx, cy, cardW };
    ring.setAttribute('viewBox', `0 0 ${2 * R} ${2 * R}`);
    ring.style.cssText = `left:${cx - R}px;top:${cy - R}px;width:${2 * R}px;height:${2 * R}px`;
    ring.innerHTML = `<circle cx="${R}" cy="${R}" r="${R - 1}"/>`;
    cards.forEach((c) => c.style.setProperty('--card-w', `${cardW}px`));
  }

  const heroProgress = () => {
    const span = hero.offsetHeight - innerHeight;
    return span > 0 ? clamp((scrollY - hero.offsetTop) / span) : 0;
  };

  jobs.push(() => {
    if (!geo) return;
    const f = heroProgress() * (N - 1);
    const { R, cx, cy } = geo;
    cards.forEach((c, i) => {
      const d = i - f;
      const a = Math.abs(d);
      if (a > 1.75) { c.style.visibility = 'hidden'; return; }
      c.style.visibility = '';
      const t = d * STEP;
      const x = cx + R * Math.cos(t);
      const y = cy + R * Math.sin(t);
      const s = 1 - Math.min(a, 1.5) * 0.12;
      c.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translateY(-50%) scale(${s.toFixed(3)})`;
      c.style.setProperty('--tilt', `${(-d * 16).toFixed(2)}deg`);
      const out = d < -0.04;
      const coming = d > 0.04;
      c.classList.toggle('is-out', out);
      c.classList.toggle('is-in-coming', coming);
      if (out) {
        c.style.setProperty('--dot', `${(0.8 + 3.5 * clamp(1 + d)).toFixed(2)}px`);
        c.style.opacity = String(clamp(1 - (a - 1) / 0.7));
      } else if (coming) {
        c.style.setProperty('--blur', `${(7 * Math.min(a, 1)).toFixed(2)}px`);
        c.style.opacity = String(clamp(1 - 0.45 * Math.min(a, 1.6)));
      } else {
        c.style.opacity = '1';
      }
    });
    now.textContent = String(Math.round(f) + 1).padStart(2, '0');
  });

  /* keyboard: focusing a cover turns the wheel to it */
  cards.forEach((c, i) => c.querySelector('a').addEventListener('focus', () => {
    if (!geo) return;
    const span = hero.offsetHeight - innerHeight;
    scrollTo({ top: hero.offsetTop + (span * i) / (N - 1), behavior: 'instant' });
  }));

  /* since 2016: the year rolls, the line fills, the portrait gathers from scattered dots */
  const since = document.querySelector('.since');
  const odo = document.getElementById('odo');
  const fill = document.getElementById('years-fill');
  const from = 2016;
  const to = Math.max(2026, new Date().getFullYear());
  const K = to - from;
  odo.textContent = '';
  odo.setAttribute('aria-hidden', 'true');
  odo.closest('.years').setAttribute('aria-label', `${from} to ${to}`);
  const cols = [0, 1].map((pos) => {
    const col = document.createElement('span');
    col.className = 'odo__col';
    for (let k = 0; k <= K; k++) {
      const yy = String((from + k) % 100).padStart(2, '0');
      const s = document.createElement('span');
      s.textContent = yy[pos];
      col.append(s);
    }
    odo.append(col);
    return col;
  });
  const sinceProgress = () => {
    const r = since.getBoundingClientRect();
    return clamp((innerHeight * 0.9 - r.top) / (innerHeight * 0.7));
  };
  jobs.push(() => {
    const q = reduce.matches ? 1 : ease(sinceProgress());
    const k = q * K;
    cols[0].style.setProperty('--k', k.toFixed(3));
    cols[1].style.setProperty('--k', k.toFixed(3));
    fill.style.setProperty('--p', q.toFixed(4));
  });

  /* tools: a slow run of the platforms, cloned once so it loops */
  const track = document.querySelector('.tools__track');
  [...track.children].forEach((li) => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.append(c); });

  /* portrait: 1-bit dither of Keith's photo, drawn dot by dot */
  const fig = document.querySelector('.portrait');
  const canvas = document.getElementById('dots');
  const D = window.KEITH_DOTS;
  if (D && canvas.getContext) {
    fig.classList.add('has-dots');
    const ctx = canvas.getContext('2d');
    const raw = atob(D.bits);
    const pts = [];
    for (let i = 0; i < D.w * D.h; i++) {
      if (raw.charCodeAt(i >> 3) & (1 << (i & 7))) {
        pts.push({ x: i % D.w, y: Math.floor(i / D.w), sx: Math.random() * 1.6 - 0.3, sy: Math.random() * 1.6 - 0.3, delay: Math.random() * 0.45 });
      }
    }
    const css = getComputedStyle(root);
    const ink = css.getPropertyValue('--color-ink').trim() || 'black';
    let lastT = -1;
    let size = null;
    const fit = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return false;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      size = { w: canvas.width, h: canvas.height };
      lastT = -1;
      return true;
    };
    const draw = (t) => {
      if (!size && !fit()) return;
      if (Math.abs(t - lastT) < 0.002) return;
      lastT = t;
      const { w, h } = size;
      const cw = w / D.w;
      const ch = h / D.h;
      ctx.fillStyle = ink;
      const dot = Math.max(1, Math.min(cw, ch) * 0.78);
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const lt = ease(clamp((t - p.delay) / 0.55));
        const ex = p.x * cw;
        const ey = p.y * ch;
        const x = p.sx * w + (ex - p.sx * w) * lt;
        const y = p.sy * h + (ey - p.sy * h) * lt;
        ctx.globalAlpha = 0.25 + 0.75 * lt;
        
        ctx.fillRect(x, y, dot, dot);
      }
      ctx.globalAlpha = 1;
    };
    addEventListener('resize', () => { size = null; kick(); });
    jobs.push(() => {
      const r = fig.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) return;
      const t = reduce.matches ? 1 : clamp((innerHeight - r.top) / (innerHeight * 0.55 + r.height * 0.45));
      draw(t);
    });
  }

  /* services: drag the deck sideways; cards turn like a drum as they pass */
  const deck = document.getElementById('deck');
  const svcs = [...deck.querySelectorAll('.svc')];
  const turn = () => {
    const mid = deck.scrollLeft + deck.clientWidth / 2;
    svcs.forEach((s) => {
      const c = s.offsetLeft + s.offsetWidth / 2;
      const o = clamp((c - mid) / deck.clientWidth, -1, 1);
      s.style.setProperty('--ry', reduce.matches ? '0deg' : `${(-o * 18).toFixed(2)}deg`);
      s.style.setProperty('--tz', reduce.matches ? '0px' : `${(-Math.abs(o) * 30).toFixed(1)}px`);
    });
  };
  deck.addEventListener('scroll', turn, { passive: true });
  addEventListener('resize', turn);
  turn();
  let drag = null;
  deck.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    drag = { x: e.clientX, left: deck.scrollLeft, moved: false };
    deck.setPointerCapture(e.pointerId);
  });
  deck.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 3) { drag.moved = true; deck.classList.add('is-drag'); }
    deck.scrollLeft = drag.left - dx;
  });
  const endDrag = () => { drag = null; deck.classList.remove('is-drag'); };
  deck.addEventListener('pointerup', endDrag);
  deck.addEventListener('pointercancel', endDrag);
  deck.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { deck.scrollBy({ left: 270, behavior: reduce.matches ? 'instant' : 'smooth' }); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { deck.scrollBy({ left: -270, behavior: reduce.matches ? 'instant' : 'smooth' }); e.preventDefault(); }
  });

  /* every project: filter, and the pointed row shows in the preview */
  const list = document.getElementById('list');
  const rows = [...list.querySelectorAll('.list__row')];
  const btns = document.querySelectorAll('.filters__btn');
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    rows.forEach((r) => { r.hidden = f !== 'all' && r.dataset.cat !== f; });
  }));
  const pCard = document.querySelector('.preview__card');
  const pImg = document.getElementById('preview-img');
  const pTitle = document.getElementById('preview-title');
  const pTag = document.getElementById('preview-tag');
  let shown = null;
  const show = (a) => {
    if (a === shown) return;
    shown?.classList.remove('is-on');
    shown = a;
    a.classList.add('is-on');
    pImg.src = a.dataset.img;
    pTitle.textContent = a.dataset.title;
    pTag.textContent = a.dataset.tag;
    pCard.classList.remove('is-swap');
    void pCard.offsetWidth;
    pCard.classList.add('is-swap');
  };
  list.querySelectorAll('a').forEach((a) => {
    a.addEventListener('pointerenter', () => show(a));
    a.addEventListener('focus', () => show(a));
  });

  /* the pages list: six show first, the button opens or closes the rest */
  const pagesList = document.getElementById('pages-list');
  const pagesMore = document.querySelector('.pages__more');
  if (pagesList && pagesMore) {
    const extra = pagesList.querySelectorAll('.pages__item--more').length;
    pagesMore.hidden = false;
    pagesMore.addEventListener('click', () => {
      const open = pagesList.classList.toggle('is-open');
      pagesMore.setAttribute('aria-expanded', String(open));
      pagesMore.textContent = open ? 'Show fewer pages' : `Show ${extra} more pages`;
      if (!open) pagesList.closest('section').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
    });
  }

  /* the viewer: a page opens full length in a dialog; without scripting the link opens the image itself */
  const viewer = document.getElementById('viewer');
  const vImg = new Image();
  vImg.decoding = 'async';
  const vTitle = document.getElementById('viewer-title');
  const vOpen = document.getElementById('viewer-open');
  const vScroll = viewer.querySelector('.viewer__scroll');
  let opener = null;
  if (typeof viewer.showModal === 'function') {
    document.querySelectorAll('.pages__link').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        opener = a;
        vTitle.textContent = a.dataset.title;
        vImg.alt = `${a.dataset.title}, the full page`;
        vImg.src = a.getAttribute('href');
        if (!vImg.isConnected) vScroll.append(vImg);
        vOpen.href = a.getAttribute('href');
        viewer.showModal();
        vScroll.scrollTop = 0;
        vScroll.focus({ preventScroll: true });
      });
    });
    document.getElementById('viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('close', () => { vImg.removeAttribute('src'); if (opener) opener.focus({ preventScroll: true }); });
  }

  /* the client video: the poster links to YouTube; with scripting on, the play button swaps in the player */
  const play = document.getElementById('voice-play');
  play.addEventListener('click', (e) => {
    // pages opened straight from disk have no origin, and YouTube refuses to play there
    if (location.protocol === 'file:') return;
    e.preventDefault();
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${play.dataset.yt}?autoplay=1&playsinline=1&rel=0`;
    frame.title = 'Chris Duncan on working with Keith Adorna';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    play.parentElement.replaceChildren(frame);
    frame.focus({ preventScroll: true });
  });
  const vframe = document.querySelector('.voice__frame');
  const voice = document.getElementById('voice');
  jobs.push(() => {
    const r = voice.getBoundingClientRect();
    const t = reduce.matches ? 1 : ease(clamp((innerHeight - r.top) / (innerHeight * 0.8)));
    vframe.style.setProperty('--ry', `${(-26 * (1 - t)).toFixed(2)}deg`);
    vframe.style.setProperty('--rx', `${(10 * (1 - t)).toFixed(2)}deg`);
  });

  /* the close: the big line fills with ink as you arrive */
  const close = document.getElementById('contact');
  const closeFill = document.getElementById('close-fill');
  const closeMeter = document.getElementById('close-meter');
  jobs.push(() => {
    const r = close.getBoundingClientRect();
    const t = reduce.matches ? 1 : clamp((innerHeight * 0.95 - r.top) / (innerHeight * 0.6));
    closeFill.style.setProperty('--fill', `${(t * 100).toFixed(1)}%`);
    closeMeter.style.setProperty('--p', t.toFixed(4));
  });

  /* the time in Isabela, and the year */
  const clock = document.getElementById('clock');
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' });
  const tick = () => { clock.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 15000);
  const year = document.getElementById('year');
  year.textContent = String(new Date().getFullYear());
  year.dateTime = year.textContent;

  reduce.addEventListener('change', () => { layout(); kick(); turn(); });
  wide.addEventListener('change', () => { layout(); kick(); });
  layout();
  frame();
})();
