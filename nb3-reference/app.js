(() => {
  'use strict';
  const q = new URLSearchParams(location.search);
  const QA = q.get('screenshot') === '1';
  const RM = q.get('reducedMotion') === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(pointer: fine)').matches && !RM;
  const root = document.documentElement;
  root.classList.add('js');
  if (RM) root.classList.add('rm');
  if (QA) root.classList.add('qa');

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

  const track = $('#top');
  const stage = $('#stage');
  const topbar = $('#topbar');
  const flow = $('#flow');
  const scenes = $$('.scene');
  const N = scenes.length;
  const copies = [1, 2, 3, 4].map((i) => $('#copy' + i));
  const coverTitle = $('#coverTitle');
  const veil = $('#veil');
  const bubbles = $$('[data-b]');
  const dip = document.createElement('div');
  dip.className = 'dip';
  stage.insertBefore(dip, $('.copy-layer'));

  scenes.forEach((el) => el.style.setProperty('--fx', el.dataset.fx || '.5'));
  const W = 0.045; // half width of the push-through window around each scene boundary
  let target = 0, shown = 0, px = 0, py = 0, tpx = 0, tpy = 0, last = '';
  const sceneState = scenes.map((el) => ({
    el,
    layers: $$('.layer', el).map((l) => ({ el: l, dx: +(l.dataset.dx || 0), dy: +(l.dataset.dy || 0), kind: l.classList.contains('z-near') ? 'near' : l.classList.contains('z-mid') ? 'mid' : 'scene' })),
  }));

  function trackRange() {
    const h = track.offsetHeight - innerHeight;
    return Math.max(1, h);
  }
  function readTarget() {
    return clamp(scrollY / trackRange());
  }

  function render(p) {
    const seg = 1 / N;
    // header: hidden at p=0, corner anchors once scrolling starts
    const started = scrollY > 24;
    topbar.classList.toggle('on', started);
    topbar.toggleAttribute('inert', !started);
    topbar.classList.toggle('solid', scrollY > trackRange() + 8);

    const flowTop = flow.getBoundingClientRect().top;
    const stageHidden = flowTop <= 0;
    stage.style.visibility = stageHidden ? 'hidden' : 'visible';
    if (stageHidden) return;

    // dip overlay: peaks exactly at each scene boundary
    let dipA = 0;
    for (let i = 1; i < N; i++) dipA = Math.max(dipA, 1 - Math.abs(p - i * seg) / W);
    dip.style.opacity = RM ? 0 : clamp(dipA).toFixed(3);

    const idx = Math.min(N - 1, Math.floor(p * N + 1e-9));
    sceneState.forEach((s, i) => {
      const live = i === idx;
      s.el.classList.toggle('live', live);
      if (!live) { s.el.style.cursor = ''; return; }
      const t = clamp((p - i * seg) / seg);           // 0..1 within this scene
      const outP = RM ? 0 : smooth((i + 1) * seg - W, (i + 1) * seg, p); // push forward as we leave
      const inP = RM ? 1 : (i === 0 ? 1 : smooth(i * seg, i * seg + W, p));   // settle as we arrive
      s.layers.forEach((L) => {
        let tx = 0, ty = 0, sc = 1;
        const k = RM ? 0 : 1;
        if (L.kind === 'scene') {
          sc = 1 + 0.05 * t * k + 0.10 * outP + 0.08 * (1 - inP);
          tx = px * 0.4; ty = py * 0.3;
        } else {
          const mult = L.kind === 'near' ? 1 : 0.8;
          // outward travel only: layers tuck off their anchored edges, inward travel is clamped to zero
          tx = L.dx * (t * k * mult + 2.2 * outP) + (1 - inP) * L.dx * -0.4 + (L.kind === 'near' ? -px * 1.6 : -px * 0.9);
          ty = L.dy * (t * k * mult + 2.2 * outP) + (L.kind === 'near' ? -py * 1.4 : -py * 0.8);
          sc = 1 + (L.kind === 'near' ? 0.06 : 0.03) * t * k + 0.12 * outP;
        }
        L.el.style.transform = `translate3d(${tx.toFixed(3)}%,${ty.toFixed(3)}%,0) scale(${sc.toFixed(4)})`;
      });
      // cover title drifts at its own mid depth speed
      if (i === 0 && coverTitle) {
        const d = RM ? 0 : t;
        coverTitle.style.transform = `translate3d(0,${(-d * 14).toFixed(2)}dvh,0) scale(${(1 + 0.12 * outP).toFixed(4)})`;
        coverTitle.style.transformOrigin = '0 50%';
        coverTitle.style.opacity = RM ? 1 : (1 - smooth(0.62, 0.9, t)).toFixed(3);
      }
    });

    // copy blocks: fade in at the start of the rest window, hold, fade out into the push
    copies.forEach((c, i) => {
      const t = clamp((p - i * seg) / seg);
      const inside = i === idx;
      let o = 0, y = 0;
      if (inside) {
        const fadeIn = i === 0 ? 1 : smooth(0.14, 0.30, t);
        const fadeOut = 1 - smooth(0.80, 0.93, t);
        o = RM ? (t > 0.1 && t < 0.92 ? 1 : (i === 0 ? 1 : 0)) : fadeIn * fadeOut;
        if (i === N - 1 && !RM) o = fadeIn * (1 - smooth(0.9, 1, t));
        y = RM ? 0 : (1 - fadeIn) * 22 - smooth(0.80, 0.95, t) * 18;
      }
      c.style.opacity = o.toFixed(3);
      c.style.transform = `translate3d(0,${y.toFixed(2)}px,0)`;
      c.classList.toggle('on', o > 0.02);
      c.toggleAttribute('inert', o < 0.5);
    });

    // text-back bubbles appear in order while scene 3 rests
    const t3 = clamp((p - 2 * seg) / seg);
    bubbles.forEach((b) => {
      const n = +b.dataset.b;
      const v = RM ? 1 : smooth(0.17 + n * 0.06, 0.23 + n * 0.06, t3) * (1 - smooth(0.82, 0.93, t3));
      b.style.opacity = v.toFixed(3);
      b.style.transform = `translateY(${((1 - v) * 10).toFixed(1)}px)`;
    });
    veil.style.opacity = idx === 0 ? '0' : '1';
  }

  function loop() {
    target = readTarget();
    const k = QA || RM ? 1 : 0.14;
    shown += (target - shown) * k;
    if (Math.abs(target - shown) < 0.00004) shown = target;
    px += (tpx - px) * 0.06; py += (tpy - py) * 0.06;
    const key = shown.toFixed(5) + '|' + px.toFixed(3) + '|' + py.toFixed(3) + '|' + scrollY;
    if (key !== last) { last = key; render(shown); }
    requestAnimationFrame(loop);
  }

  if (FINE) {
    addEventListener('pointermove', (e) => {
      tpx = (e.clientX / innerWidth - 0.5) * 2; tpy = (e.clientY / innerHeight - 0.5) * 2;
    }, { passive: true });
  }

  // jump buttons
  function jumpTo(p) { scrollTo({ top: p * trackRange(), behavior: RM || QA ? 'auto' : 'smooth' }); }
  $$('[data-jump]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    jumpTo(+a.dataset.jump);
  }));
  // stage CTAs: scene i rest window centres
  $$('[data-end]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo({ top: $('#packages').offsetTop - 0, behavior: RM || QA ? 'auto' : 'smooth' });
  }));
  $('.brand').addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: RM || QA ? 'auto' : 'smooth' }); });
  // anchor links inside flow
  $$('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (id.length < 2 || a.dataset.jump || a.dataset.end || a.classList.contains('brand') || a.classList.contains('skip')) return;
    a.addEventListener('click', (e) => {
      const el = $(id); if (!el) return;
      e.preventDefault();
      scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: RM || QA ? 'auto' : 'smooth' });
    });
  });

  // reveal on any pixel visible so nothing can stay stuck at opacity 0
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px 8% 0px' });
  $$('[data-reveal]').forEach((el) => { if (QA || RM) el.classList.add('in'); else io.observe(el); });

  // parallax on flow images: translate relative to viewport centre
  const par = $$('[data-parallax]');
  function parallax() {
    if (RM) return;
    const vh = innerHeight;
    par.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const c = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0,${(-c * 100 * +el.dataset.parallax).toFixed(2)}px,0)`;
    });
  }
  addEventListener('scroll', parallax, { passive: true });
  addEventListener('resize', parallax);

  // QA text boxes for pixel contrast (skill hook)
  function collectBoxes() {
    const boxes = [];
    const vw = innerWidth, vh = innerHeight;
    const eff = (el) => { let o = 1, c = el; while (c && c.nodeType === 1) { const cs = getComputedStyle(c); if (cs.visibility === 'hidden' || cs.display === 'none') return 0; o *= parseFloat(cs.opacity); c = c.parentElement; } return o; };
    $$('.copy h1,.copy h2,.copy .sub,.copy .fine,.copy .btn,.cover-title,.topbar .btn,.topbar .brand span').forEach((el) => {
      const o = eff(el);
      if (o < 0.25) return;
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.right <= 0 || r.left >= vw || r.bottom <= 0 || r.top >= vh) return;
      const cs = getComputedStyle(el);
      boxes.push({ label: el.classList.contains('cover-title') ? 'cover title' : (el.className + ': ' + el.textContent.trim().slice(0, 30)), color: cs.color, opacity: o, fontSize: parseFloat(cs.fontSize), fontWeight: +cs.fontWeight || 400, x0: Math.max(0, Math.round(r.left)), y0: Math.max(0, Math.round(r.top)), x1: Math.min(vw, Math.round(r.right)), y1: Math.min(vh, Math.round(r.bottom)), allowBusyBg: el.classList.contains('cover-title') });
    });
    return boxes;
  }

  const firstImgs = $$('.scene[data-scene="1"] img');
  const ready = Promise.all(firstImgs.map((im) => new Promise((res) => {
    if (im.complete && im.naturalWidth > 0) return res();
    im.addEventListener('load', res, { once: true }); im.addEventListener('error', res, { once: true }); setTimeout(res, 4000);
  })));

  const wantP = q.get('p');
  ready.then(() => (document.fonts ? document.fonts.ready : null)).then(() => {
    if (wantP !== null) scrollTo(0, clamp(parseFloat(wantP)) * trackRange());
    target = readTarget(); shown = QA || RM ? target : target;
    last = ''; render(shown);
    $('#stage-loader').classList.add('done');
    if (QA) $('#stage-loader').style.display = 'none';
    // warm decode of offscreen scenes (no decoding=async on layer images)
    $$('.scene:not([data-scene="1"]) img').forEach((im) => im.decode && im.decode().catch(() => {}));
    requestAnimationFrame(() => requestAnimationFrame(() => {
      render(shown);
      if (QA) { window.__QA_TEXT_BOXES__ = collectBoxes(); document.body.id = 'screenshot-ready'; }
    }));
    requestAnimationFrame(loop);
  });
  // ?p= for QA relative to the stage; also expose for tooling
  window.__setP = (p) => { scrollTo(0, clamp(p) * trackRange()); };
})();
