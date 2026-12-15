/*
 * Behaviour: reveal-on-scroll, hero motion pause, config-driven bits (CV buttons, services CTA).
 * Loaded after config.js and i18n.js.
 */
(function () {
  var cfg = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------
   * Reveal on scroll. Opacity and transform only, ease-out.
   * Content stays visible unless this script runs and motion is allowed.
   * ------------------------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length || reduceMotion.matches || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.documentElement.classList.add('reveal-ready');
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
   * HERO MOTION HOOK
   * The animated hero background lives in an element with the class
   * `.hero-motion` (inline SVG, animated in css/site.css under the
   * "Hero motion" block). To plug in a different animation later:
   *   1. Replace the SVG inside `.hero-motion` or add a canvas next to it.
   *   2. Start/stop your loop inside setHeroMotion() below; it is already
   *      called when the hero scrolls out of view and when the visitor's
   *      reduced-motion preference changes.
   * Anything you add must stay off when prefers-reduced-motion is set.
   * ------------------------------------------------------------------ */
  function setHeroMotion(running) {
    var el = document.querySelector('.hero-motion');
    if (!el) return;
    el.classList.toggle('is-paused', !running);
  }

  function initHeroMotion() {
    var el = document.querySelector('.hero-motion');
    if (!el) return;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        setHeroMotion(entries[0].isIntersecting && !reduceMotion.matches);
      }).observe(el);
    }
    var onChange = function () { setHeroMotion(!reduceMotion.matches); };
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onChange);
    onChange();
  }

  /* ------------------------------------------------------------------
   * CV buttons: rendered only when SITE_CONFIG.cv.enabled is true.
   * ------------------------------------------------------------------ */
  function renderCv() {
    var slot = document.querySelector('[data-cv-slot]');
    if (!slot) return;
    slot.textContent = '';
    var cv = cfg.cv;
    if (!cv || !cv.enabled) return;
    var lang = window.I18N ? window.I18N.lang : 'en';
    var href = cv[lang] || cv.en;
    if (!href) return;
    var a = document.createElement('a');
    a.className = 'btn btn-secondary';
    a.href = href;
    a.setAttribute('download', '');
    a.textContent = window.I18N ? window.I18N.t('cv.download') : 'Download CV';
    slot.appendChild(a);
  }

  /* ------------------------------------------------------------------
   * Services CTA: Google Form when configured, otherwise mailto.
   * ------------------------------------------------------------------ */
  function renderCta() {
    var links = document.querySelectorAll('[data-cta]');
    if (!links.length) return;
    var form = cfg.services && cfg.services.formUrl;
    links.forEach(function (a) {
      if (form) {
        a.href = form;
        a.target = '_blank';
        a.rel = 'noopener';
      } else {
        var subject = window.I18N ? window.I18N.t('svc.mailSubject') : 'Diagnostic request';
        a.href = 'mailto:' + (cfg.email || 'jmerchan.ds@gmail.com') + '?subject=' + encodeURIComponent(subject);
        a.removeAttribute('target');
        a.removeAttribute('rel');
      }
    });
  }

  function onLang() {
    renderCv();
    renderCta();
  }

  document.addEventListener('langchange', onLang);
  onLang();
  initReveal();
  initHeroMotion();
})();
