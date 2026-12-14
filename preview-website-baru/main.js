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
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('siap-animasi');
    var sasaran = document.querySelectorAll('.kepala-blok,.produk,.ai-teaser,.klien-item,.klien-besar,.paket,.pos-kotak,.pos-spek,.papan,.jujur,.langkah > div,.ai-langkah,.kartu-melayang-wrap');
    var pengamat = new IntersectionObserver(function (entri) {
      entri.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tampil'); pengamat.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    sasaran.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (el.classList.contains('ai-langkah') ? Array.prototype.indexOf.call(el.parentNode.children, el) * 140 : (i % 3) * 60) + 'ms';
      pengamat.observe(el);
    });
  }
})();
