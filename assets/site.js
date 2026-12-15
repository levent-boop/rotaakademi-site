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
