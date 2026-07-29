'use strict';
/* =========================================================
   HelpMate AI — Landing JS
   All features: loader, particles, typing, counters,
   scroll reveal, tilt, carousel, dark mode, nav, routing
   ========================================================= */

/* ── Routing helpers ── */
function navigate(path) {
  const overlay = document.getElementById('pg-trans');
  if (!overlay) { window.location.href = path; return; }
  overlay.style.opacity = '1';
  overlay.style.visibility = 'visible';
  overlay.classList.add('active');
  setTimeout(() => { window.location.href = path; }, 900);
}

/* ── Loader ── */
(function() {
  const loader = document.getElementById('loader');
  const bar    = document.getElementById('lbar');
  if (!loader) return;
  let p = 0;
  document.body.style.overflow = 'hidden';
  const iv = setInterval(() => {
    p += Math.random() * 18 + 5;
    if (p >= 100) {
      p = 100; clearInterval(iv);
      bar.style.width = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        initAll();
      }, 400);
    }
    bar.style.width = p + '%';
  }, 110);
})();

function initAll() {
  initParticles();
  initTyping();
  initHandshake();
  initScrollReveal();
  initCounters();
  initTilt();
  initCarousel();
}

/* ── Dark Mode ── */
const html = document.documentElement;
const saved = localStorage.getItem('hm-theme') || 'light';
html.setAttribute('data-theme', saved);
document.getElementById('theme-btn')?.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('hm-theme', next);
});

/* ── Scroll Progress ── */
const prog = document.getElementById('scroll-prog');
window.addEventListener('scroll', () => {
  if (!prog) return;
  const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
  prog.style.width = pct + '%';
  prog.setAttribute('aria-valuenow', Math.round(pct));
}, { passive: true });

/* ── Navbar scroll ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Active nav link on scroll ── */
const sections = ['services','about','how-it-works','testimonials','contact'];
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 90) cur = id;
  });
  document.querySelectorAll('.nav-a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
}, { passive: true });

/* ── Hamburger ── */
const hamBtn   = document.getElementById('ham-btn');
const mobMenu  = document.getElementById('mob-menu');
hamBtn?.addEventListener('click', () => {
  const open = hamBtn.classList.toggle('open');
  hamBtn.setAttribute('aria-expanded', open);
  mobMenu?.classList.toggle('open', open);
  mobMenu?.setAttribute('aria-hidden', !open);
});
mobMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamBtn?.classList.remove('open');
    hamBtn?.setAttribute('aria-expanded', 'false');
    mobMenu.classList.remove('open');
    mobMenu.setAttribute('aria-hidden', 'true');
  });
});

/* ── Smooth scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* ── Back to Top ── */
const bt = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  bt?.classList.toggle('show', window.scrollY > 400);
}, { passive: true });
bt?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── Cursor Glow ── */
const cg = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
  if (!cg) return;
  cg.style.left = e.clientX + 'px';
  cg.style.top  = e.clientY + 'px';
  cg.style.opacity = '1';
}, { passive: true });
document.addEventListener('mouseleave', () => { if (cg) cg.style.opacity = '0'; });

/* ── Particle Canvas ── */
function initParticles() {
  const canvas = document.getElementById('pcanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, mx = 0, my = 0;
  const COUNT = 65;
  const particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });

  class P {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.r = Math.random() * 2.2 + 0.4;
      this.a = Math.random() * 0.45 + 0.08;
      this.vx = (Math.random() - .5) * 0.35;
      this.vy = -(Math.random() * 0.55 + 0.15);
      this.c = Math.random() > .5 ? '#3b82f6' : '#14b8a6';
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.c;
      ctx.globalAlpha = this.a;
      ctx.fill();
    }
    update() {
      this.x += this.vx + (mx / (W || 1) - .5) * .12;
      this.y += this.vy;
      if (this.y < -10) this.reset(false);
    }
  }

  for (let i = 0; i < COUNT; i++) particles.push(new P());
  function loop() {
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = 1;
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
}

/* ── Typing Effect ── */
function initTyping() {
  const el = document.getElementById('typed-word');
  if (!el) return;
  const words = ['Trusted','Verified','Fast','Nearby','Safe','Caring'];
  let wi = 0, ci = 0, del = false;
  function tick() {
    const w = words[wi];
    if (!del) {
      el.textContent = w.slice(0, ++ci);
      if (ci === w.length) { del = true; setTimeout(tick, 2000); return; }
    } else {
      el.textContent = w.slice(0, --ci);
      if (ci === 0) { del = false; wi = (wi + 1) % words.length; }
    }
    setTimeout(tick, del ? 55 : 85);
  }
  setTimeout(tick, 900);
}

/* ── Handshake Animation ── */
function initHandshake() {
  const l = document.getElementById('hs-l');
  const r = document.getElementById('hs-r');
  const c = document.getElementById('hs-c');
  if (!l) return;

  let joined = false;
  let t = 0;

  function animStep() {
    t += 0.02;
    if (!joined) {
      const dist = Math.max(0, Math.cos(t) * 28);
      l.style.transform = `translateX(-${dist}px)`;
      r.style.transform = `scaleX(-1) translateX(-${dist}px)`;
      if (dist <= 2) {
        joined = true;
        l.style.display = 'none';
        r.style.display = 'none';
        c.style.display = 'inline-block';
        c.style.animation = 'badge-float 1.5s ease-in-out infinite';
        setTimeout(() => {
          joined = false; t = 0;
          l.style.display = '';
          r.style.display = '';
          c.style.display = 'none';
        }, 2000);
      }
    }
    requestAnimationFrame(animStep);
  }
  animStep();
}

/* ── Scroll Reveal ── */
function initScrollReveal() {
  const els = document.querySelectorAll('.rv,.rv-left,.rv-right,.rv-zoom');
  if (!els.length) return;

  // Stagger siblings
  ['#stats .stat-card','#services .svc-card','.af','.step','.tc'].forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.style.transitionDelay = (i * 0.07) + 's';
    });
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.10 });
  els.forEach(el => obs.observe(el));
}

/* ── Animated Counters ── */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting || e.target.dataset.done) return;
      e.target.dataset.done = '1';
      countUp(e.target);
    });
  }, { threshold: 0.4 });
  counters.forEach(c => obs.observe(c));
}

function countUp(el) {
  const target   = parseFloat(el.dataset.t);
  const suffix   = el.dataset.s || '';
  const decimals = parseInt(el.dataset.d) || 0;
  const comma    = el.dataset.c === '1';
  const dur      = 2000;
  const t0       = performance.now();
  function ease(x) { return 1 - Math.pow(1 - x, 3); }
  function frame(now) {
    const pct = Math.min((now - t0) / dur, 1);
    const val = target * ease(pct);
    let txt = decimals ? val.toFixed(decimals) : Math.floor(val).toString();
    if (comma && !decimals) txt = parseInt(txt).toLocaleString();
    el.textContent = txt + suffix;
    if (pct < 1) requestAnimationFrame(frame);
    else el.textContent = (decimals ? target.toFixed(decimals) : comma ? target.toLocaleString() : target) + suffix;
  }
  requestAnimationFrame(frame);
}

/* ── 3D Tilt Cards ── */
function initTilt() {
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const dx = (e.clientX - r.left  - r.width  / 2) / (r.width  / 2);
      const dy = (e.clientY - r.top   - r.height / 2) / (r.height / 2);
      card.style.transform = `perspective(800px) rotateX(${-dy*6}deg) rotateY(${dx*6}deg) translateY(-5px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ── Testimonial Carousel ── */
function initCarousel() {
  const track  = document.getElementById('testi-track');
  const dots   = document.getElementById('t-dots');
  const prev   = document.getElementById('t-prev');
  const next   = document.getElementById('t-next');
  if (!track) return;

  const cards  = Array.from(track.querySelectorAll('.tc'));
  let cur = 0, timer;

  function perPage() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 900) return 2;
    return 3;
  }

  let pp = perPage();
  let total = Math.ceil(cards.length / pp);

  function buildDots() {
    if (!dots) return;
    dots.innerHTML = '';
    total = Math.ceil(cards.length / pp);
    for (let i = 0; i < total; i++) {
      const d = document.createElement('button');
      d.className = 'tdot' + (i === 0 ? ' on' : '');
      d.setAttribute('aria-label', `Slide ${i + 1}`);
      d.addEventListener('click', () => goTo(i));
      dots.appendChild(d);
    }
  }

  function goTo(idx) {
    cur = ((idx % total) + total) % total;
    const w = cards[0].offsetWidth + 22;
    track.style.transform = `translateX(-${cur * pp * w}px)`;
    dots?.querySelectorAll('.tdot').forEach((d, i) => d.classList.toggle('on', i === cur));
  }

  function play()  { stop(); timer = setInterval(() => goTo(cur + 1), 4200); }
  function stop()  { clearInterval(timer); }

  prev?.addEventListener('click', () => { goTo(cur - 1); play(); });
  next?.addEventListener('click', () => { goTo(cur + 1); play(); });
  track.addEventListener('mouseenter', stop);
  track.addEventListener('mouseleave', play);

  // Touch
  let sx = 0;
  track.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const d = sx - e.changedTouches[0].clientX;
    if (Math.abs(d) > 48) { goTo(d > 0 ? cur + 1 : cur - 1); play(); }
  });

  window.addEventListener('resize', () => { pp = perPage(); buildDots(); goTo(0); }, { passive: true });

  buildDots();
  play();
}

/* ── Contact Form ── */
document.getElementById('contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const ok = document.getElementById('form-ok');
  if (ok) { ok.hidden = false; }
  e.target.reset();
  setTimeout(() => { if (ok) ok.hidden = true; }, 5000);
});

/* ── Ripple on all .rpl elements ── */
document.querySelectorAll('.rpl').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const r = this.getBoundingClientRect();
    const s = document.createElement('span');
    s.style.cssText = `position:absolute;border-radius:50%;
      background:rgba(255,255,255,.3);pointer-events:none;
      width:200px;height:200px;
      left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;
      transform:translate(-50%,-50%) scale(0);
      animation:_rpl .55s ease-out forwards`;
    this.appendChild(s);
    setTimeout(() => s.remove(), 600);
  });
});
const _s = document.createElement('style');
_s.textContent = `@keyframes _rpl{to{transform:translate(-50%,-50%) scale(2.5);opacity:0}}`;
document.head.appendChild(_s);
