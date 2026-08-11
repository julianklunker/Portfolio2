/* ============================================================
   transitions.js — vanilla JS, no framework, no dependencies.

   Responsibilities:
     1. Page load flag
     2. Scroll reveal (IntersectionObserver) + automatic stagger
     3. Mobile navigation (toggle, Escape, outside click, resize)
     4. Netlify form success state
     5. Active section highlighting on project detail pages

   Removed from the previous version:
     - Skill-bar animation (the skills section no longer exists;
       the code was animating nothing)
     - Star-field parallax (the star field is gone, and it wrote
       to style.transform on every scroll event unthrottled)
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     Reveal opt-in.

     [data-animate] elements start at opacity 0 — but ONLY when
     this class is present. It is set here, synchronously, as
     the very first thing the script does.

     If this file fails to load, 404s, or throws before this
     line, the class is never set and the content renders
     normally instead of staying invisible. The alternative
     (hiding in CSS unconditionally) means one failed request
     turns every page into a blank screen.

     The script is `defer`, so this runs before DOMContentLoaded
     and before first paint of the body — no flash of content.
  ---------------------------------------------------------- */
  document.documentElement.classList.add('js-reveal');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    document.body.classList.add('is-loaded');

    initImageFallbacks();
    initReveal();
    initNav();
    initFormSuccess();
    initScrollSpy();
  });

  /* ----------------------------------------------------------
     0. Image fallbacks
     Replaces a missing image with a drawing-style placeholder
     instead of the browser's broken-image icon. Done here
     rather than with an inline onerror attribute so the markup
     stays free of JS and a CSP could be added later.

     Usage: <img src="..." data-fallback="Certificate on file">
  ---------------------------------------------------------- */
  function initImageFallbacks() {
    document.querySelectorAll('img[data-fallback]').forEach(function (img) {
      function swap() {
        if (img.dataset.swapped) return;
        img.dataset.swapped = '1';

        var box = document.createElement('div');
        box.className = 'figure-empty';
        box.innerHTML =
          '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" ' +
          'stroke="currentColor" stroke-width="1.25" stroke-linecap="round" ' +
          'stroke-linejoin="round" aria-hidden="true">' +
          '<rect x="3" y="3" width="18" height="18" rx="1"/>' +
          '<path d="M3 15l5-5 4 4 3-3 6 6"/>' +
          '<circle cx="8.5" cy="8.5" r="1.5"/></svg>';

        var label = document.createElement('span');
        label.textContent = img.dataset.fallback;
        box.appendChild(label);

        img.replaceWith(box);
      }

      img.addEventListener('error', swap);

      /* Covers images that already failed before this script ran. */
      if (img.complete && img.naturalWidth === 0) swap();
    });
  }

  /* ----------------------------------------------------------
     1. Scroll reveal
     Sets --i on each element so siblings stagger. CSS reads it
     as `transition-delay: calc(var(--i) * 70ms)`, which works
     for any number of children — the old nth-child rules only
     covered the first four.
  ---------------------------------------------------------- */
  function initReveal() {
    var targets = document.querySelectorAll('[data-animate]');
    if (!targets.length) return;

    /* Index within the element's own parent, capped so a long
       grid never ends up with a two-second delay on the last
       card. */
    var groups = new Map();
    targets.forEach(function (el) {
      var parent = el.parentElement;
      var n = groups.get(parent) || 0;
      el.style.setProperty('--i', String(Math.min(n, 6)));
      groups.set(parent, n + 1);
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

    targets.forEach(function (el) { observer.observe(el); });

    /* Safety net. If the observer never delivers — a rendering
       edge case, an odd embedded webview, a browser bug — the
       page would sit at opacity 0 forever. Content is worth
       more than the animation, so reveal everything after a
       short grace period regardless. Elements already revealed
       are unaffected. */
    setTimeout(function () {
      targets.forEach(function (el) { el.classList.add('is-visible'); });
    }, 2000);
  }

  /* ----------------------------------------------------------
     2. Mobile navigation
     The old version could only be closed by tapping a link or
     the button — Escape did nothing and tapping the page did
     nothing, which traps a user who opened it by accident.
  ---------------------------------------------------------- */
  function initNav() {
    var toggle = document.querySelector('.nav__toggle');
    var menu   = document.querySelector('.nav__menu');
    if (!toggle || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      setOpen(false);
      toggle.focus();
    });

    document.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (menu.contains(e.target) || toggle.contains(e.target)) return;
      setOpen(false);
    });

    /* Rotating the phone into landscape crosses the breakpoint;
       without this the menu stays "open" but invisible and the
       body stays locked. */
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (m) {
      if (m.matches) setOpen(false);
    });
  }

  /* ----------------------------------------------------------
     3. Netlify form success
     Netlify redirects to contact.html?submitted=true.
  ---------------------------------------------------------- */
  function initFormSuccess() {
    var params = new URLSearchParams(window.location.search);
    if (params.get('submitted') !== 'true') return;

    var form    = document.getElementById('contact-form');
    var success = document.getElementById('form-success');

    if (form) form.hidden = true;
    if (success) {
      success.classList.add('is-visible');
      success.focus();
    }
  }

  /* ----------------------------------------------------------
     4. Scroll spy — highlights the current section in the
     table of contents on project detail pages.
  ---------------------------------------------------------- */
  function initScrollSpy() {
    var toc = document.querySelector('.detail-toc');
    if (!toc || !('IntersectionObserver' in window)) return;

    var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    if (!links.length) return;

    var sections = links
      .map(function (link) { return document.querySelector(link.getAttribute('href')); })
      .filter(Boolean);
    if (!sections.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + entry.target.id;
          link.style.color = active ? 'var(--c-accent)' : '';
        });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });

    sections.forEach(function (s) { observer.observe(s); });
  }

})();
