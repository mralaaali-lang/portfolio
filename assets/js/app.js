/* Alaa Ali · portfolio v3 · language switch, intro flight, cursor, reveal */
(function () {
  var KEY = 'aa-lang';
  if (/[?&]glow=off/.test(location.search)) document.documentElement.classList.add('no-glow');
  var root = document.documentElement;

  var TITLES = {
    ar: 'علاء علي · فني كاميرات وشبكات ومواقع',
    en: 'Alaa Ali · CCTV, networks and web'
  };

  function apply(lang) {
    var isAr = lang !== 'en';
    root.lang = isAr ? 'ar' : 'en';
    root.dir = isAr ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-ar]').forEach(function (el) {
      var v = el.getAttribute(isAr ? 'data-ar' : 'data-en');
      if (v !== null) el.textContent = v;
    });

    var desc = document.querySelector('meta[name="description"]');
    if (desc) {
      var d = desc.getAttribute(isAr ? 'data-ar' : 'data-en');
      if (d) desc.setAttribute('content', d);
    }
    document.title = TITLES[isAr ? 'ar' : 'en'];

    var tgl = document.getElementById('langToggle');
    if (tgl) {
      var lbl = tgl.querySelector('.lang__t');
      if (lbl) lbl.textContent = isAr ? 'EN' : 'AR';
      tgl.setAttribute('aria-label', isAr ? 'Switch to English' : 'التبديل إلى العربية');
      tgl.setAttribute('title', isAr ? 'English' : 'العربية');
      tgl.setAttribute('aria-pressed', isAr ? 'true' : 'false');
    }

    try { localStorage.setItem(KEY, isAr ? 'ar' : 'en'); } catch (e) {}
  }

  var stored = 'en';
  try { stored = localStorage.getItem(KEY) || 'en'; } catch (e) {}
  apply(stored);

  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      apply(root.lang === 'ar' ? 'en' : 'ar');
    });
  }

  /* header border on scroll */
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-stuck', window.scrollY > 6);
      nav.classList.toggle('nav--scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* mobile menu */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A') {
        menu.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* reveal on scroll */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var targets = document.querySelectorAll('[data-reveal]');
    
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in','is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* intro: staged reveal, then the name flies up and settles in the brand */
  (function () {
    var intro = document.getElementById('intro');
    if (!intro) return;
    var nm = document.getElementById('introName');
    var qs = location.search;
    var slow = (qs.match(/intro=slow(?:=([0-9.]+))?/) || [])[1];
    var SLOW = slow ? parseFloat(slow) : 1;
    if (!(SLOW > 0)) SLOW = 1;
    intro.style.setProperty('--t', SLOW);

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hold = /[?&]intro=hold/.test(qs);
    var flying = false;

    function revealBrand() {
      document.documentElement.classList.remove('is-intro');
      var br = document.querySelector('.brand');
      if (br) br.classList.add('wm-in');
    }
    function finish() {
      intro.classList.add('is-done');
      document.body.classList.remove('is-locked');
      setTimeout(function () {
        if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      }, 520 * SLOW);
    }
    function at(ms, fn) { setTimeout(fn, ms * SLOW); }

    if (reduce) { revealBrand(); finish(); return; }

    document.body.classList.add('is-locked');
    at(110, function () { intro.classList.add('s1'); });
    at(150, function () { intro.classList.add('s4'); });
    at(560, function () { intro.classList.add('s2'); });
    at(1000, function () { intro.classList.add('s3'); });

    function fly() {
      if (flying) return;
      flying = true;
      var brand = document.querySelector('.brand__name');
      if (nm && brand) {
        var a = nm.getBoundingClientRect();
        var b = brand.getBoundingClientRect();
        if (a.width && b.width) {
          var dx = (b.left + b.width / 2) - (a.left + a.width / 2);
          var dy = (b.top + b.height / 2) - (a.top + a.height / 2);
          var sc = Math.max(0.2, b.height / a.height);
          nm.style.transition = 'transform ' + (1180 * SLOW) + 'ms cubic-bezier(.66,0,.2,1), opacity ' + (360 * SLOW) + 'ms ease ' + (860 * SLOW) + 'ms';
          nm.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + sc + ')';
          nm.style.opacity = '0';
        }
      }
      intro.classList.add('is-going');
      setTimeout(revealBrand, 1030 * SLOW);
      setTimeout(finish, 1240 * SLOW);
    }

    intro.addEventListener('click', fly);
    window.addEventListener('keydown', fly, { once: true });

    if (hold) { setTimeout(fly, 30000); } else { at(2600, fly); }
  })();

  /* cursor: dot + trailing ring, desktop only, no link interaction */
  (function () {
    var c = document.getElementById('cur');
    if (!c) return;
    if (!window.matchMedia('(pointer:fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 760) return;

    var dot = c.querySelector('.cur__dot');
    var ring = c.querySelector('.cur__ring');
    var mx = window.innerWidth / 2, my = window.innerHeight / 2;
    var dx = mx, dy = my, rx = mx, ry = my;

    document.addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!c.classList.contains('on')) c.classList.add('on');
    }, { passive: true });

    document.addEventListener('pointerleave', function () { c.classList.remove('on'); });

    (function loop() {
      dx += (mx - dx) * 0.28;
      dy += (my - dy) * 0.28;
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      dot.style.transform = 'translate3d(' + dx + 'px,' + dy + 'px,0)';
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      requestAnimationFrame(loop);
    })();
  })();
})();
