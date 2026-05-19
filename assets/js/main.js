/* ============================================================
   Kaizen Martial Arts Academy — main.js
   nav · mobile menu · scroll reveal · counters · FAQ · tabs
   · marquee · resilient images · trial form
   No dependencies. Script is deferred, so the DOM is ready.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = !!(window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function debounce(fn, ms) {
    var t;
    return function () {
      var ctx = this, args = arguments;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, ms);
    };
  }

  /* ---------- nav: shrink on scroll ---------- */
  (function () {
    var nav = $('#nav');
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 24); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  })();

  /* ---------- mobile menu ---------- */
  (function () {
    var burger = $('#burger');
    var menu = $('#mobile-menu');
    if (!burger || !menu) return;

    function setMenu(open) {
      menu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    }
    burger.addEventListener('click', function () {
      setMenu(!menu.classList.contains('open'));
    });
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
    });
  })();

  /* ---------- resilient images ----------
     If an Unsplash URL fails, swap to a deterministic grayscale
     photo so a tile never renders broken. */
  (function () {
    function fallback(img) {
      var w = img.getAttribute('data-w') || 800;
      var h = img.getAttribute('data-h') || 1000;
      var seed = img.getAttribute('data-seed') || 'kaizen';
      img.src = 'https://picsum.photos/seed/' + encodeURIComponent(seed) + '/' + w + '/' + h + '?grayscale';
    }
    $$('img[data-seed]').forEach(function (img) {
      img.addEventListener('error', function handler() {
        img.removeEventListener('error', handler);
        fallback(img);
      });
      // already errored before this script ran (cached failure)
      if (img.complete && img.naturalWidth === 0) fallback(img);
    });
  })();

  /* ---------- scroll reveal (with 60ms sibling stagger) ---------- */
  (function () {
    var reveals = $$('.reveal');
    if (!reveals.length) return;

    // stagger index = position among .reveal siblings of the same parent
    var counts = new Map();
    reveals.forEach(function (el) {
      var p = el.parentElement;
      var i = counts.get(p) || 0;
      el.dataset.revealIdx = i;
      counts.set(p, i + 1);
    });

    if (!('IntersectionObserver' in window) || reduceMotion) {
      reveals.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var i = Math.min(parseInt(el.dataset.revealIdx, 10) || 0, 8);
        el.style.transitionDelay = (i * 60) + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- count-up stats ---------- */
  (function () {
    var nums = $$('[data-count]');
    if (!nums.length) return;

    function format(n) { return n.toLocaleString('en-US'); }

    function run(el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      if (reduceMotion) { el.textContent = format(target); return; }
      var dur = 1400, start = null;
      function step(ts) {
        if (start === null) start = ts;
        var t = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
        el.textContent = format(Math.round(eased * target));
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      nums.forEach(run);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- FAQ accordion ---------- */
  (function () {
    var buttons = $$('.faq-q');
    if (!buttons.length) return;

    buttons.forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        panel.style.maxHeight = open ? '0px' : panel.scrollHeight + 'px';
      });
    });
    // keep open answers correctly sized after a viewport change
    window.addEventListener('resize', debounce(function () {
      $$('.faq-q[aria-expanded="true"]').forEach(function (btn) {
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
      });
    }, 150));
  })();

  /* ---------- curriculum tabs ---------- */
  (function () {
    var tabs = $$('.tab');
    if (!tabs.length) return;

    function activate(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(tab); });
      tab.addEventListener('keydown', function (e) {
        var idx = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') idx = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') idx = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') idx = 0;
        else if (e.key === 'End') idx = tabs.length - 1;
        if (idx !== null) { e.preventDefault(); activate(tabs[idx], true); }
      });
    });
  })();

  /* ---------- marquee: duplicate track for a seamless loop ---------- */
  (function () {
    var track = $('#marquee');
    if (track) track.innerHTML += track.innerHTML;
  })();

  /* ---------- active nav link ---------- */
  (function () {
    var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    // detail pages light up their parent listing link
    var alias = { 'discipline.html': 'disciplines.html', 'technique.html': 'techniques.html' };
    var current = alias[file] || file || 'index.html';
    $$('.nav-links a, .mobile-menu-links a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('#')[0].split('/').pop();
      if (href === current) a.setAttribute('aria-current', 'page');
    });
  })();

  /* ---------- enrolment / trial forms ----------
     Any <form data-success="id"> is validated, then swapped for
     its inline confirmation panel. No page reload. */
  (function () {
    var forms = $$('form[data-success]');
    if (!forms.length) return;

    function errFor(field) {
      var wrap = field.closest('.field');
      var err = wrap.querySelector('.err');
      if (!err) {
        err = document.createElement('span');
        err.className = 'err';
        wrap.appendChild(err);
      }
      return err;
    }
    function message(field) {
      if (field.validity.valueMissing) return 'Please fill this in';
      if (field.validity.typeMismatch) return 'Check this looks right';
      return 'Check this field';
    }
    function validate(field) {
      var wrap = field.closest('.field');
      var ok = field.checkValidity();
      wrap.classList.toggle('show-err', !ok);
      field.setAttribute('aria-invalid', String(!ok));
      if (!ok) errFor(field).textContent = message(field);
      return ok;
    }

    forms.forEach(function (form) {
      var success = document.getElementById(form.getAttribute('data-success'));
      if (!success) return;
      var required = $$('[required]', form);

      required.forEach(function (field) {
        function live() {
          if (field.closest('.field').classList.contains('show-err')) validate(field);
        }
        field.addEventListener('input', live);
        field.addEventListener('change', live);
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var firstBad = null;
        required.forEach(function (field) {
          if (!validate(field) && !firstBad) firstBad = field;
        });
        if (firstBad) { firstBad.focus(); return; }

        form.hidden = true;
        success.hidden = false;
        success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      });
    });
  })();

  /* ---------- footer year ---------- */
  (function () {
    var y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());
  })();

})();
