/* ============================================================
   transitions.js — vanilla JS only, no framework
   Handles: page fade-in, scroll animations, skill bars,
            mobile nav, Netlify form success display,
            parallax star field.
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     1. Page fade-in
     CSS keyframe pageFadeIn targets body.page-loaded > main.
     Adding this class is the only JS needed to trigger it.
  ---------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    document.body.classList.add('page-loaded');

    /* ----------------------------------------------------------
       2. Scroll-triggered fade-up animations
       CSS handles the visual transition; JS toggles .is-visible.
       Only runs if IntersectionObserver is supported.
    ---------------------------------------------------------- */
    if ('IntersectionObserver' in window) {
      var fadeTargets = document.querySelectorAll('[data-animate="fade-up"]');

      var fadeObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              fadeObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      fadeTargets.forEach(function (el) {
        fadeObserver.observe(el);
      });
    } else {
      /* Fallback: make everything visible immediately */
      document.querySelectorAll('[data-animate="fade-up"]').forEach(function (el) {
        el.classList.add('is-visible');
      });
    }

    /* ----------------------------------------------------------
       3. Skill bar animation
       Each .skill-bar__fill has --skill-width set as inline style.
       When the .skills-section enters the viewport, .animate is
       added which triggers the CSS transition via the custom prop.
    ---------------------------------------------------------- */
    var skillSection = document.querySelector('.skills-section');
    if (skillSection && 'IntersectionObserver' in window) {
      var skillObserver = new IntersectionObserver(
        function (entries) {
          if (entries[0].isIntersecting) {
            document.querySelectorAll('.skill-bar__fill').forEach(function (bar) {
              bar.classList.add('animate');
            });
            skillObserver.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      skillObserver.observe(skillSection);
    } else if (skillSection) {
      /* Fallback */
      document.querySelectorAll('.skill-bar__fill').forEach(function (bar) {
        bar.classList.add('animate');
      });
    }

    /* ----------------------------------------------------------
       4. Mobile nav toggle
    ---------------------------------------------------------- */
    var hamburger = document.querySelector('.nav-hamburger');
    var navLinks  = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
      hamburger.addEventListener('click', function () {
        var isOpen = navLinks.classList.toggle('is-open');
        hamburger.setAttribute('aria-expanded', String(isOpen));
      });

      /* Close the menu when any nav link is clicked */
      navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          navLinks.classList.remove('is-open');
          hamburger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    /* ----------------------------------------------------------
       5. Parallax star field
       The .star-field div is position:fixed with a tiling pattern.
       Translating it at 30% scroll speed gives a subtle depth effect
       while the cosmic gradient (background-attachment:fixed on body)
       stays completely still.
    ---------------------------------------------------------- */
    var starField = document.querySelector('.star-field');
    if (starField) {
      window.addEventListener('scroll', function () {
        starField.style.transform = 'translateY(' + (-window.scrollY * 0.15) + 'px)';
      }, { passive: true });
    }

    /* ----------------------------------------------------------
       6. Netlify form success state
       Netlify redirects to contact.html?submitted=true after a
       successful form submission. Show the success message and
       hide the form if that param is present.
    ---------------------------------------------------------- */
    var params = new URLSearchParams(window.location.search);
    if (params.get('submitted') === 'true') {
      var form    = document.getElementById('contact-form');
      var success = document.getElementById('form-success');
      if (form)    form.style.display = 'none';
      if (success) success.classList.add('is-visible');
    }
  });

})();
