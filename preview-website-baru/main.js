// Raharja Tech — menu HP dan tahun berjalan. Kecil saja, memang cuma itu yang perlu.
(function () {
  var tombol = document.querySelector('.tombol-menu');
  var panel = document.getElementById('panel-menu');
  if (tombol && panel) {
    tombol.addEventListener('click', function () {
      var buka = panel.classList.toggle('buka');
      tombol.setAttribute('aria-expanded', buka ? 'true' : 'false');
      tombol.textContent = buka ? 'TUTUP' : 'MENU';
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        panel.classList.remove('buka');
        tombol.setAttribute('aria-expanded', 'false');
        tombol.textContent = 'MENU';
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('buka')) {
        panel.classList.remove('buka');
        tombol.setAttribute('aria-expanded', 'false');
        tombol.textContent = 'MENU';
        tombol.focus();
      }
    });
  }
  document.querySelectorAll('[data-tahun]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
