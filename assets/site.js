(function () {
  var top = document.getElementById('top');
  var btn = document.getElementById('menu-btn');
  if (!top || !btn) return;
  function setOpen(open) {
    top.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  }
  btn.addEventListener('click', function () { setOpen(!top.classList.contains('is-open')); });
  document.querySelectorAll('#drawer a').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
})();

(function () {
  var b = document.getElementById('iban-copy');
  var s = document.getElementById('iban-status');
  if (!b) return;
  function done(ok) {
    if (!s) return;
    s.textContent = ok ? 'IBAN kopyalandı' : 'Kopyalanamadı, lütfen IBAN\u2019ı elle seçin';
    setTimeout(function () { s.textContent = ''; }, 3500);
  }
  function fallback(v) {
    var ta = document.createElement('textarea');
    ta.value = v; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); done(ok);
  }
  b.addEventListener('click', function () {
    var v = b.getAttribute('data-iban');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(v).then(function () { done(true); }, function () { fallback(v); });
    } else { fallback(v); }
  });
})();

(function () {
  var btns = document.querySelectorAll('[data-copy]');
  if (!btns.length) return;
  function fallback(v) {
    var ta = document.createElement('textarea');
    ta.value = v; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); return ok;
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy');
      var s = b.parentNode.querySelector('.wk__status');
      function done(ok) {
        if (!s) return;
        s.textContent = ok ? (b.getAttribute('data-copy-ok') || 'Kopyalandı') : 'Kopyalanamadı, metni elle seçin';
        setTimeout(function () { s.textContent = ''; }, 3500);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(v).then(function () { done(true); }, function () { done(fallback(v)); });
      } else { done(fallback(v)); }
    });
  });
})();

/* Örnek dosya gezintisi */
(function () {
  var root = document.getElementById('viewer');
  if (!root) return;
  var tabs = [].slice.call(root.querySelectorAll('[role="tab"]'));
  var pages = [].slice.call(root.querySelectorAll('.pg'));
  var prev = document.getElementById('v-prev'), next = document.getElementById('v-next'), count = document.getElementById('v-count');
  var cur = 0;
  function show(i, focus) {
    cur = Math.max(0, Math.min(pages.length - 1, i));
    pages.forEach(function (p, k) { p.classList.toggle('is-on', k === cur); });
    tabs.forEach(function (t, k) {
      t.setAttribute('aria-selected', k === cur ? 'true' : 'false');
      t.setAttribute('tabindex', k === cur ? '0' : '-1');
    });
    count.textContent = 'Sayfa ' + (cur + 1) + ' / ' + pages.length;
    prev.disabled = cur === 0; next.disabled = cur === pages.length - 1;
    var t = tabs[cur];
    if (t && t.scrollIntoView) { try { t.parentNode.scrollTo({ left: t.offsetLeft - 16, behavior: 'smooth' }); } catch (e) {} }
    if (focus) t.focus();
  }
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { show(k); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1, true); }
    });
  });
  prev.addEventListener('click', function () { show(cur - 1); });
  next.addEventListener('click', function () { show(cur + 1); });
  var sx = null;
  root.querySelector('.viewer__stage').addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  root.querySelector('.viewer__stage').addEventListener('touchend', function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 60) show(cur + (dx < 0 ? 1 : -1));
  });
  show(0);
})();

/* Uygulama (PWA): servis çalışanı kaydı, kurulum düğmeleri */
(function () {
  if (!('serviceWorker' in navigator) || location.protocol !== 'https:') return;
  var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone) {
    var sec = document.getElementById('uygulama');
    if (sec) { sec.hidden = true; sec.style.display = 'none'; }
  }
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
  });
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    document.querySelectorAll('.js-rota-install').forEach(function (b) {
      b.hidden = false;
      b.onclick = function () {
        if (!deferred) return;
        deferred.prompt();
        deferred.userChoice.finally(function () {
          deferred = null;
          document.querySelectorAll('.js-rota-install').forEach(function (x) { x.hidden = true; });
        });
      };
    });
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    document.querySelectorAll('.js-rota-install').forEach(function (x) { x.hidden = true; });
  });
})();
