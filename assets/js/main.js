/* علاء علي — بورتفوليو · سكربت بسيط */
(function () {
  'use strict';

  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');

  /* ظل النافبار مع السكرول */
  var onScroll = function () {
    if (window.scrollY > 12) nav.classList.add('nav--scrolled');
    else nav.classList.remove('nav--scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* قائمة الموبايل */
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ظهور العناصر مع السكرول */
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    items.forEach(function (el, i) {
      /* تأخير بسيط للعناصر المتجاورة */
      el.style.setProperty('--d', (i % 3) * 70 + 'ms');
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* السنة في الفوتر */
  var y = document.querySelector('.foot p');
  if (y) y.textContent = '© ' + new Date().getFullYear() + ' علاء علي — كل الحقوق محفوظة.';
})();
