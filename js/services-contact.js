/*
 * Contact section on "/services/": copy-email button and the 3-question diagnostic form.
 * Driven by SITE_CONFIG.services (js/config.js). Loaded after i18n.js and main.js.
 * Without JavaScript the card stays hidden and the mailto fallback remains visible.
 */
(function () {
  var cfg = window.SITE_CONFIG || {};
  var contact = cfg.contact || {};
  var svc = cfg.services || {};
  var gf = svc.googleForm || {};
  var gfFields = gf.fields || {};
  var EMAIL = contact.email || cfg.email || 'jmerchan.ds@gmail.com';

  function t(key, vars) {
    var s = window.I18N ? window.I18N.t(key) : key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }

  // Consent is enforced by the form itself; its Google field is optional and not part of this check.
  var configured = !!(gf.action && gfFields.service && gfFields.details && gfFields.name && gfFields.contact);
  var priv = cfg.privacy || {};
  /* Evidence of the authorization: which notice version and date the visitor accepted. */
  function consentEvidence() {
    return 'yes | notice v' + (priv.version || '1') + ' | ' + (priv.date || '');
  }
  function consentLine() {
    return 'Consent: yes (notice v' + (priv.version || '1') + ', ' + (priv.date || '') + ')';
  }

  function applyLinks() {
    var mail = document.querySelectorAll('#contact a[href^="mailto:"]');
    mail.forEach(function (a) {
      a.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(t('svc.mailSubject'));
    });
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

  function legacyCopy(text, focusBack) {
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
    if (focusBack) focusBack.focus({ preventScroll: true });
    return ok;
  }

  function copyText(text, focusBack) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text, focusBack); });
    }
    return Promise.resolve(legacyCopy(text, focusBack));
  }

  function showTip(key, ok) {
    if (!tip || !wrap || !copyStatus) return;
    tipKey = key;
    tip.textContent = t(key);
    tip.classList.add('is-on');
    wrap.classList.toggle('is-copied', ok);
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
    if (!addr) return;
    var range = document.createRange();
    range.selectNodeContents(addr);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function initCopy() {
    if (!wrap || !copyBtn || !addr) return;
    addr.textContent = EMAIL;
    wrap.hidden = false;
    copyBtn.addEventListener('click', function () {
      copyText(EMAIL, copyBtn).then(function (ok) {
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
   * 3-question diagnostic form
   * ------------------------------------------------------------------ */
  var card = $('[data-svc-card]');
  var form = $('[data-svc-form]');
  if (!card || !form) { initCopy(); applyLinks(); document.addEventListener('langchange', onLang); onLang(); return; }

  var detailsEl = form.elements.details;
  var nameEl = form.elements.name;
  var contactEl = form.elements.contact;
  var consentEl = form.elements.consent;
  var trapEl = form.elements.website;
  var contactLabelEl = $('[data-svc-contact-label]', form);
  var countEl = $('[data-svc-count]', form);
  var noteEl = $('[data-svc-note]', form);
  var statusEl = $('[data-svc-status]', form);
  var submitBtn = $('[data-svc-submit]', form);
  var doneEl = $('[data-svc-done]', card);
  var doneTextEl = $('[data-svc-done-text]', card);
  var summaryEl = $('[data-svc-summary]', card);
  var copySummaryBtn = $('[data-svc-copy-summary]', card);
  var mailtoBtn = $('[data-svc-mailto]', card);
  var againBtn = $('[data-svc-again]', card);

  var errKeys = {};
  var lastPayload = null;
  var lastMode = null; // 'sent' | 'ready' | 'error'
  var copySummaryTimer = null;

  var SERVICE_KEYS = {
    landing: 'svc.f.o1',
    catalogue: 'svc.f.o2',
    bookings: 'svc.f.o3',
    data: 'svc.f.o4',
    other: 'svc.f.o5'
  };
  var CHANNEL_KEYS = {
    whatsapp: 'svc.f.chWa',
    call: 'svc.f.chCall',
    email: 'svc.f.chEmail'
  };
  var TIME_KEYS = {
    morning: 'svc.f.tw1',
    afternoon: 'svc.f.tw2',
    any: 'svc.f.tw3'
  };

  function radios(name) { return form.querySelectorAll('input[name="' + name + '"]'); }
  function checkedValue(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : '';
  }

  function syncContactField() {
    var ch = checkedValue('channel') || 'whatsapp';
    var isEmail = ch === 'email';
    if (contactLabelEl) contactLabelEl.textContent = t(isEmail ? 'svc.f.contactEmail' : 'svc.f.contactTel');
    contactEl.type = isEmail ? 'email' : 'tel';
    contactEl.setAttribute('inputmode', isEmail ? 'email' : 'tel');
    contactEl.setAttribute('autocomplete', isEmail ? 'email' : 'tel');
    contactEl.placeholder = t(isEmail ? 'svc.f.contactEmailPh' : 'svc.f.contactTelPh');
  }

  function controlsFor(field) {
    if (field === 'service') return Array.prototype.slice.call(radios('service'));
    return [form.elements[field]];
  }

  function setError(field, key) {
    var p = $('[data-svc-err="' + field + '"]', form);
    if (!p) return;
    errKeys[field] = key;
    p.textContent = t(key);
    p.hidden = false;
    controlsFor(field).forEach(function (el) { el.setAttribute('aria-invalid', 'true'); });
  }

  function clearError(field) {
    var p = $('[data-svc-err="' + field + '"]', form);
    if (!p) return;
    delete errKeys[field];
    p.hidden = true;
    p.textContent = '';
    controlsFor(field).forEach(function (el) { el.removeAttribute('aria-invalid'); });
  }

  function checkField(field) {
    var v;
    if (field === 'service') {
      if (!checkedValue('service')) return 'svc.err.service';
    } else if (field === 'details') {
      if (!detailsEl.value.trim()) return 'svc.err.details';
    } else if (field === 'name') {
      if (!nameEl.value.trim()) return 'svc.err.name';
    } else if (field === 'contact') {
      v = contactEl.value.trim();
      var ch = checkedValue('channel') || 'whatsapp';
      if (ch === 'email') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'svc.err.email';
      } else {
        var digits = v.replace(/\D/g, '');
        if (digits.length < 7) return 'svc.err.phone';
      }
    } else if (field === 'consent') {
      if (!consentEl.checked) return 'ct.err.consent';
    }
    return null;
  }

  function validate() {
    var first = null;
    ['service', 'details', 'name', 'contact', 'consent'].forEach(function (field) {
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
      service: checkedValue('service'),
      details: detailsEl.value.trim(),
      name: nameEl.value.trim(),
      channel: checkedValue('channel') || 'whatsapp',
      contact: contactEl.value.trim(),
      timeWindow: checkedValue('timeWindow'),
      consent: consentEvidence()
    };
  }

  function buildSummary(d) {
    var lines = [
      t('svc.f.q1') + ' ' + t(SERVICE_KEYS[d.service] || 'svc.f.o5'),
      t('svc.f.q2') + ' ' + d.details,
      t('svc.f.name') + ': ' + d.name,
      t('svc.f.channel') + ': ' + t(CHANNEL_KEYS[d.channel] || 'svc.f.chWa') + ' — ' + d.contact
    ];
    if (d.timeWindow && TIME_KEYS[d.timeWindow]) {
      lines.push(t('svc.f.timeWin') + ': ' + t(TIME_KEYS[d.timeWindow]));
    }
    lines.push(consentLine());
    return lines.join('\n');
  }

  function mailtoUrl(d) {
    var subject = t('svc.mailSubject') + ' — ' + d.name;
    var body = buildSummary(d).replace(/\n/g, '\r\n');
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function clearStatus() {
    statusEl.hidden = true;
    statusEl.textContent = '';
    statusEl.classList.remove('is-error');
  }

  function renderDone(mode, d, errKey) {
    lastMode = mode;
    lastPayload = d;
    if (!d) return;

    // 'sent' means the request left the browser: Google's answer is opaque, so the email route stays available.
    var showFallback = mode !== 'sent';
    if (mode === 'sent') {
      doneTextEl.textContent = t('svc.ok.sent');
    } else if (mode === 'error') {
      doneTextEl.textContent = t(errKey || 'svc.err.send');
    } else {
      doneTextEl.textContent = t('svc.ok.ready');
    }

    if (summaryEl) {
      summaryEl.textContent = showFallback ? buildSummary(d) : '';
      summaryEl.hidden = !showFallback;
    }
    if (copySummaryBtn) {
      copySummaryBtn.hidden = !showFallback;
      copySummaryBtn.textContent = t('svc.summary.copy');
    }
    if (mailtoBtn) {
      mailtoBtn.hidden = false;
      mailtoBtn.className = showFallback ? 'btn btn-primary btn-small' : 'c-linkbtn';
      mailtoBtn.textContent = t(showFallback ? 'svc.summary.openMail' : 'ct.mailfallback');
      mailtoBtn.href = mailtoUrl(d);
    }

    form.hidden = true;
    doneEl.hidden = false;
    doneEl.focus();
  }

  function sendToGoogle(d) {
    var body = new URLSearchParams();
    Object.keys(d).forEach(function (k) {
      if (gfFields[k] && d[k]) body.append(gfFields[k], d[k]);
    });
    submitBtn.disabled = true;
    submitBtn.textContent = t('svc.sending');

    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctrl ? window.setTimeout(function () { ctrl.abort(); }, 12000) : null;
    var opts = { method: 'POST', mode: 'no-cors', body: body };
    if (ctrl) opts.signal = ctrl.signal;

    return fetch(gf.action, opts).then(function () {
      if (timer) window.clearTimeout(timer);
      renderDone('sent', d);
    }, function (err) {
      if (timer) window.clearTimeout(timer);
      var key = (err && err.name === 'AbortError') ? 'svc.err.timeout' : 'svc.err.send';
      renderDone('error', d, key);
    }).then(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = t('svc.submit');
    });
  }

  function onSubmit(e) {
    e.preventDefault();
    clearStatus();
    if (!validate()) return;
    var d = collect();
    if (trapEl && trapEl.value) { renderDone('sent', d); return; }
    if (configured) {
      sendToGoogle(d);
    } else {
      renderDone('ready', d);
    }
  }

  function editAnswers() {
    doneEl.hidden = true;
    form.hidden = false;
    clearStatus();
    detailsEl.focus();
  }

  function updateCount() {
    if (!countEl) return;
    countEl.textContent = detailsEl.value.length + '/' + (detailsEl.maxLength > 0 ? detailsEl.maxLength : 500);
  }

  function initServicePicker() {
    document.querySelectorAll('[data-pick-service]').forEach(function (link) {
      link.addEventListener('click', function () {
        var val = link.getAttribute('data-pick-service');
        var radio = form.querySelector('input[name="service"][value="' + val + '"]');
        if (radio) {
          radio.checked = true;
          clearError('service');
        }
        if (!form.hidden) {
          window.setTimeout(function () { detailsEl.focus({ preventScroll: true }); }, 350);
        }
      });
    });
  }

  function initForm() {
    syncContactField();
    updateCount();
    card.hidden = false;

    form.addEventListener('submit', onSubmit);
    if (againBtn) againBtn.addEventListener('click', editAnswers);
    detailsEl.addEventListener('input', function () {
      updateCount();
      if (errKeys.details && checkField('details') === null) clearError('details');
    });
    nameEl.addEventListener('input', function () {
      if (errKeys.name && checkField('name') === null) clearError('name');
    });
    consentEl.addEventListener('change', function () { if (errKeys.consent && checkField('consent') === null) clearError('consent'); });
    contactEl.addEventListener('input', function () {
      if (errKeys.contact && checkField('contact') === null) clearError('contact');
    });
    form.addEventListener('change', function (e) {
      if (!e.target) return;
      if (e.target.name === 'service') clearError('service');
      if (e.target.name === 'channel') {
        syncContactField();
        if (errKeys.contact) {
          var k = checkField('contact');
          if (k) setError('contact', k); else clearError('contact');
        }
      }
    });

    if (copySummaryBtn) {
      copySummaryBtn.addEventListener('click', function () {
        if (!lastPayload) return;
        copyText(buildSummary(lastPayload), copySummaryBtn).then(function (ok) {
          if (!ok) return;
          copySummaryBtn.textContent = t('svc.summary.copied');
          window.clearTimeout(copySummaryTimer);
          copySummaryTimer = window.setTimeout(function () {
            copySummaryBtn.textContent = t('svc.summary.copy');
          }, 2200);
        });
      });
    }

    initServicePicker();
  }

  function onLang() {
    applyLinks();
    if (copyBtn) {
      copyBtn.setAttribute('aria-label', t('ct.copy') + ': ' + EMAIL);
      if (tipKey) tip.textContent = t(tipKey);
    }
    syncContactField();
    Object.keys(errKeys).forEach(function (field) {
      var p = $('[data-svc-err="' + field + '"]', form);
      if (p) p.textContent = t(errKeys[field]);
    });
    if (noteEl) noteEl.textContent = t(configured ? 'svc.privacy' : 'svc.hint.mail');
    if (submitBtn && !submitBtn.disabled) submitBtn.textContent = t('svc.submit');
    if (!doneEl.hidden && lastPayload && lastMode) {
      renderDone(lastMode, lastPayload);
    }
  }

  initCopy();
  applyLinks();
  initForm();
  document.addEventListener('langchange', onLang);
  onLang();
})();
