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
