// Pencari penyakit: urutkan kartu berdasarkan jumlah gejala yang cocok.
(function () {
  var $ = function (s) { return document.getElementById(s); };
  var semua = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var kartu = semua('.penyakit-kartu'), grid = $('penyakit'), cari = $('penyakit-cari');
  var pilihan = [], grup = '';
  $('cari').hidden = $('alat').hidden = false;

  function tekan(el, on) { el.classList.toggle('active', on); el.setAttribute('aria-pressed', String(on)); }
  function bukaBagian(nama) {
    semua('.gejala-set').forEach(function (s) { s.hidden = s.dataset.bagian !== nama; });
    semua('.bagian-tab button, .titik').forEach(function (b) { tekan(b, b.dataset.bagian === nama); });
  }
  function tampilkan() {
    var kata = cari.value.trim().toLowerCase(), n = 0;
    kartu.forEach(function (k, i) {
      var gejala = k.dataset.gejala.split(' ');
      var skor = pilihan.filter(function (g) { return gejala.indexOf(g) > -1; }).length;
      var tampil = (!grup || k.dataset.grup === grup) && k.dataset.cari.indexOf(kata) > -1 && (!pilihan.length || skor > 0);
      k.hidden = !tampil;
      k.urut = skor * 1000 - i;
      if (tampil) n++;
      var label = k.querySelector('.cocok');
      label.hidden = !pilihan.length;
      label.textContent = skor + ' dari ' + pilihan.length + ' gejala cocok';
      k.classList.toggle('paling-cocok', pilihan.length > 0 && skor === pilihan.length);
    });
    kartu.slice().sort(function (a, b) { return b.urut - a.urut; }).forEach(function (k) { grid.appendChild(k); });
    $('kosong').hidden = n > 0;
    $('hasil').textContent = pilihan.length ? 'Kemungkinan penyakit' : 'Daftar penyakit';
    $('cari-status').textContent = pilihan.length ? pilihan.length + ' gejala dipilih, ' + n + ' kemungkinan.' : 'Belum ada gejala yang dipilih.';
    $('cari-hapus').hidden = $('cari-lihat').hidden = !pilihan.length;
  }
  semua('.bagian-tab button, .titik').forEach(function (b) { b.addEventListener('click', function () { bukaBagian(b.dataset.bagian); }); });
  semua('.gejala').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = pilihan.indexOf(b.dataset.gejala);
      if (i > -1) pilihan.splice(i, 1); else pilihan.push(b.dataset.gejala);
      tekan(b, i < 0);
      tampilkan();
    });
  });
  semua('[data-grup].variety-filter').forEach(function (b) {
    b.addEventListener('click', function () {
      grup = b.dataset.grup;
      semua('[data-grup].variety-filter').forEach(function (x) { tekan(x, x === b); });
      tampilkan();
    });
  });
  cari.addEventListener('input', tampilkan);
  $('cari-hapus').addEventListener('click', function () {
    pilihan = [];
    semua('.gejala').forEach(function (b) { tekan(b, false); });
    tampilkan();
  });
  bukaBagian('badan');
  tampilkan();
})();
