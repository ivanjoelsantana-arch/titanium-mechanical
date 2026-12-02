/* Titanium Mechanical : page behaviours. Runs after _shared/premium2.js (Lenis, reveals, footer FX). */
window.TM_init = function () {
  if (window.__tmInit) return; window.__tmInit = true;
  var D = document, W = window;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hover = matchMedia('(hover: hover)').matches;
  var L = W.__lenis || null;

  // engine missing? never leave content hidden
  if (!W.CCC) D.querySelectorAll('[data-reveal]').forEach(function (n) { n.classList.add('in'); });

  // hold smooth scroll while the loader is up
  if (L && !W.__tmReady) L.stop();
  D.addEventListener('tm:ready', function () { if (L) L.start(); if (W.ScrollTrigger) ScrollTrigger.refresh(); });

  // ---------- nav ----------
  var nav = D.getElementById('nav');
  var mbar = D.getElementById('mbar');
  var quoteSec = D.getElementById('quote');
  var quoteVisible = false;
  function onScroll() {
    var y = W.scrollY;
    nav.classList.toggle('solid', y > 40);
    if (mbar) mbar.classList.toggle('on', y > innerHeight * 0.7 && !quoteVisible);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (quoteSec && 'IntersectionObserver' in W) {
    new IntersectionObserver(function (es) { quoteVisible = es[0].isIntersecting; onScroll(); }, { threshold: 0.12 }).observe(quoteSec);
  }

  // mobile menu
  var burger = D.getElementById('burger');
  function closeMenu() { D.body.classList.remove('menu'); if (burger) burger.setAttribute('aria-expanded', 'false'); if (L) L.start(); }
  if (burger) burger.addEventListener('click', function () {
    var open = !D.body.classList.contains('menu');
    D.body.classList.toggle('menu', open); burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (L) { if (open) L.stop(); else L.start(); }
  });

  // smooth anchors
  D.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (!id || id.length < 2) return;
      var t = D.querySelector(id); if (!t) return;
      e.preventDefault(); closeMenu();
      if (L) L.scrollTo(t, { offset: -70, duration: 1.5 }); else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  // ---------- hero: rotating word ----------
  var words = [].slice.call(D.querySelectorAll('.rot-w')), wi = 0;
  if (words.length > 1 && !reduce) {
    setInterval(function () {
      if (!D.body.classList.contains('ready') || D.hidden) return;
      var cur = words[wi]; cur.classList.remove('is-on'); cur.classList.add('is-out');
      wi = (wi + 1) % words.length;
      var nx = words[wi]; nx.classList.remove('is-out'); nx.classList.add('is-on');
      setTimeout(function () { cur.classList.remove('is-out'); }, 900);
    }, 2600);
  }

  // ---------- objections: strike the worry when it scrolls in ----------
  if ('IntersectionObserver' in W) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.closest('.obj').classList.add('struck'); so.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -38% 0px', threshold: 1 });
    D.querySelectorAll('.fear').forEach(function (f) { so.observe(f); });
  } else D.querySelectorAll('.obj').forEach(function (o) { o.classList.add('struck'); });

  // ---------- scroll-linked motion (GSAP) ----------
  if (W.gsap && W.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to('.hero-media', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-in', { y: -70, autoAlpha: 0.15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    var tm = D.querySelector('.team-media');
    if (tm) {
      var inset0 = innerWidth < 640 ? 'inset(4% 3% 4% 3% round 20px)' : 'inset(8% 6% 8% 6% round 28px)';
      gsap.fromTo(tm, { clipPath: inset0 }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.team', start: 'top 90%', end: 'top 10%', scrub: true } });
      gsap.fromTo('.team-media img', { scale: 1.18 }, { scale: 1.02, ease: 'none', scrollTrigger: { trigger: '.team', start: 'top bottom', end: 'bottom top', scrub: true } });
    }
    D.querySelectorAll('.obj-photo img, .areas-photo img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }

  // ---------- services: floating preview that follows the cursor ----------
  var fl = D.querySelector('.svc-float');
  if (fl && hover && !reduce) {
    var fimg = fl.querySelector('img'), fx = 0, fy = 0, tx = 0, ty = 0, running = false;
    D.querySelectorAll('.svc').forEach(function (s) {
      var pre = new Image(); pre.src = s.getAttribute('data-img');
      s.addEventListener('mouseenter', function (e) {
        fimg.src = s.getAttribute('data-img');
        if (!running) { fx = tx = e.clientX; fy = ty = e.clientY; }
        fl.classList.add('on'); if (!running) { running = true; requestAnimationFrame(loop); }
      });
      s.addEventListener('mouseleave', function () { fl.classList.remove('on'); });
    });
    addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    var loop = function () {
      fx += (tx - fx) * 0.14; fy += (ty - fy) * 0.14;
      fl.style.transform = 'translate(' + (fx + 36) + 'px,' + (fy - 130) + 'px)';
      if (fl.classList.contains('on') || Math.abs(tx - fx) > 0.5) requestAnimationFrame(loop); else running = false;
    };
  }

  // ---------- review carousel: auto-rotating, draggable, infinite ----------
  var car = D.querySelector('.car');
  if (car) {
    var track = car.querySelector('.car-track');
    var orig = [].slice.call(track.children);
    orig.forEach(function (n) { var c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
    var x = 0, setW = 1, vel = 0, dragging = false, paused = false, inView = true, moved = 0;
    var lastX = 0, lastT = 0, tween = null, speed = reduce ? 0 : 0.042; // px per ms
    function measure() { setW = track.children[orig.length].offsetLeft - track.children[0].offsetLeft || 1; }
    measure(); addEventListener('resize', measure);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
    function wrap() { while (x <= -setW) x += setW; while (x > 0) x -= setW; }
    var prev = performance.now();
    function tick(now) {
      var dt = Math.min(now - prev, 64); prev = now;
      if (!dragging) {
        if (tween) {
          var k = Math.min(1, (now - tween.t0) / tween.dur), e = 1 - Math.pow(1 - k, 3);
          x = tween.from + (tween.to - tween.from) * e; if (k >= 1) tween = null;
        } else if (Math.abs(vel) > 0.02) { x += vel * dt; vel *= Math.pow(0.94, dt / 16); }
        else if (!paused && inView) x -= speed * dt;
      }
      wrap();
      track.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    car.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      dragging = true; moved = 0; tween = null; vel = 0; lastX = e.clientX; lastT = performance.now();
      car.classList.add('drag'); try { car.setPointerCapture(e.pointerId); } catch (_) {}
    });
    car.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var now = performance.now(), dx = e.clientX - lastX;
      x += dx; moved += Math.abs(dx);
      var dt = Math.max(1, now - lastT); vel = vel * 0.6 + (dx / dt) * 0.4;
      lastX = e.clientX; lastT = now;
    });
    function end() { if (!dragging) return; dragging = false; car.classList.remove('drag'); vel = Math.max(-3, Math.min(3, vel)); if (performance.now() - lastT > 80) vel = 0; }
    car.addEventListener('pointerup', end); car.addEventListener('pointercancel', end); car.addEventListener('lostpointercapture', end);
    car.addEventListener('click', function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    car.addEventListener('dragstart', function (e) { e.preventDefault(); });
    if (hover) { car.addEventListener('mouseenter', function () { paused = true; }); car.addEventListener('mouseleave', function () { paused = false; }); }
    if ('IntersectionObserver' in W) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }).observe(car);
    function step(dir) {
      var card = track.children[0], gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 20;
      var w = card.getBoundingClientRect().width + gap; vel = 0;
      tween = { from: x, to: x - dir * w, t0: performance.now(), dur: 700 };
    }
    var pb = D.querySelector('.car-ctrl .prev'), nb = D.querySelector('.car-ctrl .next');
    if (pb) pb.addEventListener('click', function () { step(-1); });
    if (nb) nb.addEventListener('click', function () { step(1); });
    car.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  }

  // ---------- quote form ----------
  var form = D.getElementById('quoteForm');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var fd = new FormData(form), d = {};
    fd.forEach(function (v, k) { d[k] = v; });
    var btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.firstChild.textContent = 'Sending… ';
    var ep = form.getAttribute('data-endpoint');
    function thanks(viaMail) {
      var first = (d.name || '').split(' ')[0];
      form.innerHTML = '<div class="done"><h3>Thanks' + (first ? ', ' + first.replace(/[<>&"]/g, '') : '') + '.</h3><p>' +
        (viaMail ? 'Your email app should open with your request ready to send. Prefer to talk it through? Call <a href="tel:' + form.getAttribute('data-tel') + '"><b>' + form.getAttribute('data-phone') + '</b></a>, day or night.'
                 : 'Your request is in. Our team will be in touch shortly. If it’s an emergency, call <a href="tel:' + form.getAttribute('data-tel') + '"><b>' + form.getAttribute('data-phone') + '</b></a> now.') + '</p></div>';
    }
    function mailto() {
      var body = 'Name: ' + d.name + '\nPhone: ' + d.phone + '\nEmail: ' + d.email + '\nService: ' + d.service + '\nPreferred contact: ' + d.contact + '\n\n' + (d.message || '');
      location.href = 'mailto:' + form.getAttribute('data-email') + '?subject=' + encodeURIComponent('Free quote request: ' + d.service) + '&body=' + encodeURIComponent(body);
      thanks(true);
    }
    if (ep) {
      fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { if (!r.ok) throw 0; thanks(false); })
        .catch(mailto);
    } else mailto();
  });

  // map: click to interact, so the page scroll is never trapped by the iframe
  var map = D.querySelector('.map');
  if (map) {
    var sh = map.querySelector('.map-shield'), fr = map.querySelector('.map-frame');
    if (sh) sh.addEventListener('click', function () { map.classList.add('live'); if (fr) { fr.removeAttribute('tabindex'); fr.focus(); } });
    map.addEventListener('mouseleave', function () { map.classList.remove('live'); });
  }

  // year
  var yr = D.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
};
