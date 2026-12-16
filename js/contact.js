/*
 * Contact section on "/": copy-email button and the "Schedule a call" form.
 * Everything is driven by SITE_CONFIG.contact (js/config.js). Loaded after i18n.js and main.js.
 * Without JavaScript the card stays hidden and the plain mailto / LinkedIn / GitHub links remain.
 */
(function () {
  var cfg = window.SITE_CONFIG || {};
  var contact = cfg.contact || {};
  var sch = contact.schedule || {};
  var gf = sch.googleForm || {};
  var gfFields = gf.fields || {};
  var EMAIL = contact.email || cfg.email || 'jmerchan.ds@gmail.com';
  var SLOTS = (sch.slots && sch.slots.length) ? sch.slots : ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
  var TZ_LABEL = sch.timezoneLabel || 'Bogotá (UTC−5)';
  var BOGOTA_OFFSET_MIN = -300; // Colombia has no daylight saving time.
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function lang() { return window.I18N ? window.I18N.lang : 'en'; }
  function t(key, vars) {
    var s = window.I18N ? window.I18N.t(key) : key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var configured = !!(gf.action && gfFields.name && gfFields.email && gfFields.day && gfFields.time);

  /* ------------------------------------------------------------------
   * Links from config (the HTML already carries the same values for no-JS).
   * ------------------------------------------------------------------ */
  function applyLinks() {
    var mail = document.querySelectorAll('#contact a[href^="mailto:"]');
    mail.forEach(function (a) { a.href = 'mailto:' + EMAIL; });
    var li = $('#contact a[href*="linkedin.com"]');
    if (li && contact.linkedin) li.href = contact.linkedin;
    var gh = $('#contact a[href*="github.com"]');
    if (gh && contact.github) gh.href = contact.github;
  }

  /* ------------------------------------------------------------------
   * Copy email
   * ------------------------------------------------------------------ */
  var wrap = $('[data-copy-wrap]');
  var copyBtn = $('[data-copy]');
  var tip = $('[data-tip]');
  var copyStatus = $('[data-copy-status]');
  var addr = $('[data-copy-text]');
  var tipTimer = null;
  var tipKey = null;

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.setAttribute('aria-hidden', 'true');
    ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (copyBtn) copyBtn.focus({ preventScroll: true });
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function showTip(key, ok) {
    tipKey = key;
    tip.textContent = t(key);
    tip.classList.add('is-on');
    wrap.classList.toggle('is-copied', ok);
    // Re-set the live region so repeated clicks are announced again.
    copyStatus.textContent = '';
    window.setTimeout(function () { copyStatus.textContent = t(key); }, 40);
    window.clearTimeout(tipTimer);
    tipTimer = window.setTimeout(function () {
      tip.classList.remove('is-on');
      wrap.classList.remove('is-copied');
      tipKey = null;
    }, ok ? 1800 : 3200);
  }

  function selectAddress() {
    var range = document.createRange();
    range.selectNodeContents(addr);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function initCopy() {
    if (!wrap || !copyBtn) return;
    addr.textContent = EMAIL;
    wrap.hidden = false;
    copyBtn.addEventListener('click', function () {
      copyText(EMAIL).then(function (ok) {
        if (ok) {
          showTip('ct.copied', true);
        } else {
          selectAddress();
          showTip('ct.copyfail', false);
        }
      });
    });
  }

  /* ------------------------------------------------------------------
   * Schedule form
   * ------------------------------------------------------------------ */
  var card = $('[data-schedule]');
  var form = $('[data-form]');
  if (!card || !form) { initCopy(); applyLinks(); document.addEventListener('langchange', onLang); onLang(); return; }

  var nameEl = form.elements.name;
  var emailEl = form.elements.email;
  var companyEl = form.elements.company;
  var dayEl = form.elements.day;
  var msgEl = form.elements.message;
  var trapEl = form.elements.website;
  var slotsEl = $('[data-slots]', form);
  var yoursEl = $('[data-yours]', form);
  var countEl = $('[data-count]', form);
  var noteEl = $('[data-note]', form);
  var statusEl = $('[data-status]', form);
  var submitBtn = $('[data-submit]', form);
  var doneEl = $('[data-done]', card);
  var errKeys = {}; // field -> i18n key currently shown

  function radios(name) { return form.querySelectorAll('input[name="' + name + '"]'); }
  function checkedValue(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : '';
  }

  function buildSlots() {
    slotsEl.textContent = '';
    SLOTS.forEach(function (slot, i) {
      var label = document.createElement('label');
      label.className = 'c-chip';
      var input = document.createElement('input');
      input.type = 'radio';
      input.name = 'time';
      input.value = slot;
      input.id = 'c-time-' + i;
      var span = document.createElement('span');
      span.textContent = slot;
      label.appendChild(input);
      label.appendChild(span);
      slotsEl.appendChild(label);
    });
  }

  /* Dates: tomorrow in Bogota is the earliest day offered. */
  function ymd(ms) {
    var d = new Date(ms);
    return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
  }
  function bogotaTomorrow() {
    var d = new Date(Date.now() + BOGOTA_OFFSET_MIN * 60000);
    return ymd(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) + 864e5);
  }
  function isWeekend(value) {
    var p = value.split('-');
    var wd = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay();
    return wd === 0 || wd === 6;
  }

  /* "Your time" for the visitor, only when their zone differs from Bogota. */
  function yourTime() {
    var slot = checkedValue('time');
    if (!slot) return '';
    var day = dayEl.value && /^\d{4}-\d{2}-\d{2}$/.test(dayEl.value) ? dayEl.value : bogotaTomorrow();
    var p = day.split('-');
    var s = slot.split(':');
    var inst = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], +s[0] - BOGOTA_OFFSET_MIN / 60, +s[1]));
    if (isNaN(inst.getTime()) || -inst.getTimezoneOffset() === BOGOTA_OFFSET_MIN) return '';
    var out;
    try {
      out = new Intl.DateTimeFormat(lang(), { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(inst);
      var sameDay = inst.getFullYear() === +p[0] && inst.getMonth() === +p[1] - 1 && inst.getDate() === +p[2];
      if (!sameDay) {
        out += ' (' + new Intl.DateTimeFormat(lang(), { weekday: 'short', day: 'numeric', month: 'short' }).format(inst) + ')';
      }
    } catch (e) { return ''; }
    return t('ct.yourtime', { t: out });
  }
  function renderYours() { yoursEl.textContent = yourTime(); }

  /* Errors: inline, translated, aria-invalid + aria-describedby. */
  function controlsFor(field) {
    if (field === 'time') return Array.prototype.slice.call(radios('time'));
    return [form.elements[field]];
  }
  function setError(field, key) {
    var p = $('[data-err="' + field + '"]', form);
    errKeys[field] = key;
    p.textContent = t(key);
    p.hidden = false;
    controlsFor(field).forEach(function (el) { el.setAttribute('aria-invalid', 'true'); });
  }
  function clearError(field) {
    var p = $('[data-err="' + field + '"]', form);
    delete errKeys[field];
    p.hidden = true;
    p.textContent = '';
    controlsFor(field).forEach(function (el) { el.removeAttribute('aria-invalid'); });
  }

  function checkField(field) {
    var v;
    if (field === 'name') {
      if (!nameEl.value.trim()) return 'ct.err.name';
    } else if (field === 'email') {
      v = emailEl.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'ct.err.email';
    } else if (field === 'day') {
      v = dayEl.value;
      if (!v) return 'ct.err.day';
      if (isWeekend(v)) return 'ct.err.weekend';
      if (v < bogotaTomorrow()) return 'ct.err.past';
    } else if (field === 'time') {
      if (!checkedValue('time')) return 'ct.err.time';
    }
    return null;
  }

  function validate() {
    var first = null;
    ['name', 'email', 'day', 'time'].forEach(function (field) {
      var key = checkField(field);
      if (key) {
        setError(field, key);
        if (!first) first = controlsFor(field)[0];
      } else {
        clearError(field);
      }
    });
    if (first) { first.focus(); return false; }
    return true;
  }

  function collect() {
    return {
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      company: companyEl.value.trim(),
      topic: checkedValue('topic'),
      day: dayEl.value,
      time: checkedValue('time'),
      message: msgEl.value.trim()
    };
  }

  /* Owner-facing text is always English, whatever language the visitor reads. */
  function mailtoUrl(d) {
    var lines = [
      'Name: ' + d.name,
      'Email: ' + d.email,
      'Company or role: ' + (d.company || '-'),
      'Topic: ' + (d.topic || '-'),
      'Preferred day: ' + d.day,
      'Preferred time: ' + d.time + ' ' + TZ_LABEL + ' (' + (sch.durationMin || 20) + ' min)',
      'Visitor time zone: ' + visitorZone(),
      '',
      (d.message || '').replace(/\r?\n/g, '\r\n')
    ];
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Call request') +
      '&body=' + encodeURIComponent(lines.join('\r\n'));
  }
  function visitorZone() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown'; } catch (e) { return 'unknown'; }
  }

  function openMail(url) {
    var a = document.createElement('a');
    a.href = url;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function setStatus(msgKey, linkKey, url, isError) {
    statusEl.textContent = '';
    statusEl.classList.toggle('is-error', !!isError);
    statusEl.setAttribute('role', isError ? 'alert' : 'status');
    statusEl.appendChild(document.createTextNode(t(msgKey) + ' '));
    if (linkKey) {
      var a = document.createElement('a');
      a.href = url;
      a.textContent = t(linkKey);
      statusEl.appendChild(a);
    }
    statusEl.dataset.msg = msgKey;
    statusEl.dataset.link = linkKey || '';
    statusEl.dataset.url = url || '';
    statusEl.hidden = false;
  }
  function clearStatus() { statusEl.hidden = true; statusEl.textContent = ''; }

  function showDone() {
    form.hidden = true;
    doneEl.hidden = false;
    doneEl.focus();
  }

  function sendToGoogle(d) {
    var body = new URLSearchParams();
    Object.keys(d).forEach(function (k) {
      if (gfFields[k]) body.append(gfFields[k], d[k]);
    });
    submitBtn.disabled = true;
    submitBtn.textContent = t('ct.sending');
    return fetch(gf.action, { method: 'POST', mode: 'no-cors', body: body }).then(function () {
      showDone();
    }, function () {
      setStatus('ct.err.send', 'ct.mailfallback', mailtoUrl(d), true);
    }).then(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = t('ct.submit');
    });
  }

  function onSubmit(e) {
    e.preventDefault();
    clearStatus();
    if (!validate()) return;
    if (trapEl.value) { showDone(); return; } // honeypot: pretend success, send nothing
    var d = collect();
    if (configured) {
      sendToGoogle(d);
    } else {
      var url = mailtoUrl(d);
      openMail(url);
      setStatus('ct.mailopened', 'ct.mailfallback', url, false);
    }
  }

  function reset() {
    form.reset();
    ['name', 'email', 'day', 'time'].forEach(clearError);
    clearStatus();
    renderYours();
    updateCount();
    doneEl.hidden = true;
    form.hidden = false;
    nameEl.focus();
  }

  function updateCount() { countEl.textContent = msgEl.value.length + '/' + (msgEl.maxLength > 0 ? msgEl.maxLength : 400); }

  function initForm() {
    buildSlots();
    dayEl.min = bogotaTomorrow();
    card.hidden = false;

    form.addEventListener('submit', onSubmit);
    $('[data-again]', card).addEventListener('click', reset);
    msgEl.addEventListener('input', updateCount);
    nameEl.addEventListener('input', function () { if (errKeys.name && checkField('name') === null) clearError('name'); });
    emailEl.addEventListener('input', function () { if (errKeys.email && checkField('email') === null) clearError('email'); });
    dayEl.addEventListener('change', function () {
      var key = dayEl.value ? checkField('day') : null;
      if (key) setError('day', key); else clearError('day');
      renderYours();
    });
    form.addEventListener('change', function (e) {
      if (e.target && e.target.name === 'time') { clearError('time'); renderYours(); }
    });
    updateCount();
  }

  function onLang() {
    if (copyBtn) {
      copyBtn.setAttribute('aria-label', t('ct.copy') + ': ' + EMAIL);
      if (tipKey) { tip.textContent = t(tipKey); }
    }
    if (!form) return;
    Object.keys(errKeys).forEach(function (field) {
      var key = errKeys[field];
      $('[data-err="' + field + '"]', form).textContent = t(key);
    });
    noteEl.textContent = t(configured ? 'ct.privacy' : 'ct.hint.mail');
    if (!statusEl.hidden && statusEl.dataset.msg) {
      setStatus(statusEl.dataset.msg, statusEl.dataset.link, statusEl.dataset.url, statusEl.classList.contains('is-error'));
    }
    if (!submitBtn.disabled) submitBtn.textContent = t('ct.submit');
    renderYours();
  }

  initCopy();
  applyLinks();
  initForm();
  document.addEventListener('langchange', onLang);
  onLang();
})();
