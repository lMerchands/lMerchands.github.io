/*
 * Theme. Loaded synchronously in <head> so data-theme is set before first paint.
 * Rule: stored choice ('light' | 'dark') wins; otherwise dark from 18:00 to 05:59 local time.
 * prefers-color-scheme is intentionally not used for the default.
 */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var COLORS = {
    home: { light: '#f7f9fc', dark: '#0c1220' },
    services: { light: '#f6f8f4', dark: '#0f1511' }
  };

  function stored() {
    try {
      var v = localStorage.getItem('theme');
      return v === 'light' || v === 'dark' ? v : null;
    } catch (e) { return null; }
  }
  function byClock() {
    var h = new Date().getHours();
    return h >= 18 || h < 6 ? 'dark' : 'light';
  }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    var route = root.getAttribute('data-route') === 'services' ? 'services' : 'home';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', COLORS[route][theme]);
    var btn = document.querySelector('[data-theme-toggle]');
    if (btn) btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }

  apply(stored() || byClock());

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('[data-theme-toggle]');
    apply(root.getAttribute('data-theme'));
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: choice lasts for this page only */ }
      apply(next);
    });
  });
})();
