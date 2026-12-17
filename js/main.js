/*
 * Behaviour: reveal-on-scroll, scroll-spy, hero motion pause, project explorer,
 * demo frame loading state, and config-driven bits (CV buttons, services CTA).
 * Loaded after config.js and i18n.js.
 */
(function () {
  var cfg = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function t(key, vars) {
    var s = window.I18N ? window.I18N.t(key) : key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }

  /* ------------------------------------------------------------------
   * Reveal on scroll. Opacity and transform only, ease-out.
   * Content stays visible unless this script runs and motion is allowed.
   * ------------------------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length || reduceMotion.matches || !('IntersectionObserver' in window)) return;

    function revealVisibleOrAbove() {
      var vh = window.innerHeight || 800;
      items.forEach(function (el) {
        if (el.classList.contains('is-in')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.98) el.classList.add('is-in');
      });
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.02 });

    document.documentElement.classList.add('reveal-ready');
    items.forEach(function (el) { io.observe(el); });
    revealVisibleOrAbove();

    window.addEventListener('hashchange', function () {
      window.setTimeout(revealVisibleOrAbove, 60);
    });
  }

  /* ------------------------------------------------------------------
   * Scroll spy: highlight current section pill in the sticky header.
   * ------------------------------------------------------------------ */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav a.pill[href^="#"]'));
    if (!links.length) return;
    var sections = links.map(function (a) {
      return document.getElementById(a.getAttribute('href').slice(1));
    }).filter(Boolean);
    if (!sections.length) return;

    function setActive(id) {
      links.forEach(function (a) {
        var match = a.getAttribute('href') === '#' + id;
        if (match) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }

    function updateFromScroll() {
      var header = document.querySelector('.site-header');
      var offset = (header ? header.offsetHeight : 72) + 48;
      var activeId = '';
      sections.forEach(function (sec) {
        if (sec.getBoundingClientRect().top <= offset) activeId = sec.id;
      });
      if (!activeId && window.scrollY > 120) activeId = sections[0].id;
      if (window.scrollY <= 40) activeId = '';
      setActive(activeId);
    }

    var raf = 0;
    window.addEventListener('scroll', function () {
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        raf = 0;
        updateFromScroll();
      });
    }, { passive: true });
    window.addEventListener('hashchange', function () {
      window.setTimeout(updateFromScroll, 60);
    });
    updateFromScroll();
  }

  /* ------------------------------------------------------------------
   * HERO MOTION HOOK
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
   * Project explorer on "/": domain filters, clickable stack chips,
   * and skill-to-project highlight jumps.
   * ------------------------------------------------------------------ */
  function initProjectExplorer() {
    var bar = document.querySelector('[data-filter-bar]');
    var projects = Array.prototype.slice.call(document.querySelectorAll('.project'));
    if (!bar || !projects.length) return;

    var domainBtns = Array.prototype.slice.call(bar.querySelectorAll('[data-filter]'));
    var metaEl = bar.querySelector('[data-filter-meta]');
    var clearBtn = bar.querySelector('[data-filter-clear]');
    var activeDomain = 'all';
    var activeTech = null; // { key, label }
    var chipBtns = [];
    var highlightTimer = null;

    function normalizeTech(raw) {
      var text = raw.trim();
      if (/^python\b/i.test(text)) return { key: 'python', label: 'Python' };
      return { key: text.toLowerCase(), label: text };
    }

    // Upgrade static <li> chips into interactive filter buttons progressively.
    projects.forEach(function (proj) {
      var keys = [];
      var items = Array.prototype.slice.call(proj.querySelectorAll('.chips li'));
      items.forEach(function (li) {
        var raw = li.textContent.trim();
        if (!raw) return;
        var norm = normalizeTech(raw);
        if (keys.indexOf(norm.key) === -1) keys.push(norm.key);

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip-btn';
        btn.textContent = raw;
        btn.setAttribute('aria-pressed', 'false');
        btn.dataset.techKey = norm.key;
        btn.dataset.techLabel = norm.label;
        li.textContent = '';
        li.className = 'is-chip-wrap';
        li.appendChild(btn);
        chipBtns.push(btn);

        btn.addEventListener('click', function () {
          if (activeTech && activeTech.key === norm.key) {
            activeTech = null;
            activeDomain = 'all';
          } else {
            activeTech = norm;
            activeDomain = 'all';
          }
          applyFilter();
        });
      });
      proj.dataset.techKeys = keys.join('|');
    });

    function applyFilter() {
      var visibleCount = 0;
      projects.forEach(function (proj) {
        var match = true;
        if (activeTech) {
          var list = (proj.dataset.techKeys || '').split('|');
          match = list.indexOf(activeTech.key) > -1;
        } else if (activeDomain !== 'all') {
          var domains = (proj.dataset.domains || '').split(/\s+/);
          match = domains.indexOf(activeDomain) > -1;
        }
        proj.hidden = !match;
        if (match) {
          proj.classList.add('is-in');
          visibleCount += 1;
        }
      });

      domainBtns.forEach(function (btn) {
        var isCurrent = !activeTech && btn.getAttribute('data-filter') === activeDomain;
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });

      chipBtns.forEach(function (btn) {
        var isCurrent = !!(activeTech && btn.dataset.techKey === activeTech.key);
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });

      if (clearBtn) clearBtn.hidden = !activeTech && activeDomain === 'all';
      if (metaEl) {
        metaEl.textContent = activeTech
          ? t('flt.byTech', { n: visibleCount, total: projects.length, tech: activeTech.label })
          : t('flt.count', { n: visibleCount, total: projects.length });
      }
    }

    domainBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTech = null;
        activeDomain = btn.getAttribute('data-filter') || 'all';
        applyFilter();
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        activeTech = null;
        activeDomain = 'all';
        applyFilter();
      });
    }

    // Skill evidence links clear any active filter hiding the target and highlight it briefly.
    document.querySelectorAll('.skill-evidence a[href^="#proj-"]').forEach(function (a) {
      a.addEventListener('click', function () {
        var id = a.getAttribute('href').slice(1);
        var target = document.getElementById(id);
        if (!target) return;
        if (target.hidden) {
          activeTech = null;
          activeDomain = 'all';
          applyFilter();
        }
        projects.forEach(function (p) { p.classList.remove('is-highlight'); });
        target.classList.add('is-in');
        target.classList.add('is-highlight');
        window.clearTimeout(highlightTimer);
        highlightTimer = window.setTimeout(function () {
          target.classList.remove('is-highlight');
        }, reduceMotion.matches ? 800 : 2200);
      });
    });

    bar.hidden = false;
    applyFilter();
    document.addEventListener('langchange', applyFilter);
  }

  /* ------------------------------------------------------------------
   * Live demo iframe loading state & slow-load hint.
   * ------------------------------------------------------------------ */
  function initDemoFrame() {
    var frame = document.querySelector('[data-demo-frame]');
    if (!frame) return;
    var iframe = frame.querySelector('iframe');
    var loading = frame.querySelector('[data-demo-loading]');
    if (!iframe || !loading) return;

    var loaded = false;
    var timedOut = false;
    var timer = null;

    function updateText() {
      loading.textContent = t(timedOut ? 'demo.slow' : 'demo.loading');
    }

    iframe.addEventListener('load', function () {
      loaded = true;
      window.clearTimeout(timer);
      frame.classList.add('is-loaded');
    });

    function startWaitTimer() {
      if (loaded || timer) return;
      timer = window.setTimeout(function () {
        if (!loaded) {
          timedOut = true;
          updateText();
        }
      }, 6000);
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          startWaitTimer();
          io.disconnect();
        }
      });
      io.observe(frame);
    } else {
      startWaitTimer();
    }

    document.addEventListener('langchange', updateText);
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
   * Services CTA: external Google Form when configured, otherwise #contact.
   * ------------------------------------------------------------------ */
  function renderCta() {
    var links = document.querySelectorAll('[data-cta]');
    if (!links.length) return;
    var form = cfg.services && cfg.services.formUrl;
    links.forEach(function (a) {
      if (form) {
        a.href = form;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      } else {
        a.href = '#contact';
        a.removeAttribute('target');
        a.removeAttribute('rel');
      }
    });
  }

  /* Privacy notice: the contact address comes from SITE_CONFIG.privacy.email. */
  function renderPrivacyEmail() {
    var addr = (cfg.privacy && cfg.privacy.email) || cfg.email;
    if (!addr) return;
    var subject = window.I18N ? window.I18N.t('priv.exercise.subject') : 'Habeas Data request [Your name]';
    document.querySelectorAll('[data-priv-email]').forEach(function (a) {
      a.href = 'mailto:' + addr + '?subject=' + encodeURIComponent(subject);
      a.textContent = addr;
    });
  }

  function onLang() {
    renderCv();
    renderCta();
    renderPrivacyEmail();
  }

  document.addEventListener('langchange', onLang);
  onLang();
  renderPrivacyEmail();
  initReveal();
  initScrollSpy();
  initHeroMotion();
  initProjectExplorer();
  initDemoFrame();
})();
