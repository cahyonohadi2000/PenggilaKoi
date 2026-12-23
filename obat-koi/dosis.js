// Menghitung jumlah obat dari volume air. data-min/max adalah gram atau ml bahan aktif per 1.000 liter.
(function () {
  var volume = document.getElementById('dosis-volume');
  var kadar = document.getElementById('dosis-kadar');
  if (!volume) return;
  try { volume.value = localStorage.getItem('pk-volume-air') || volume.value; } catch (e) {}
  function angka(n) { return n.toLocaleString('id-ID', { maximumSignificantDigits: 3 }); }
  function hitung() {
    var liter = parseFloat(volume.value);
    var persen = kadar ? parseFloat(kadar.value) : 100;
    var sah = liter > 0 && persen > 0 && persen <= 100;
    document.querySelectorAll('.dosis-hasil').forEach(function (el) {
      if (!sah) { el.textContent = 'Isi volume air'; return; }
      var faktor = liter / 1000 / (persen / 100);
      var min = el.dataset.min * faktor, max = el.dataset.max * faktor, satuan = el.dataset.satuan;
      if (min >= 1000) { min /= 1000; max /= 1000; satuan = satuan === 'g' ? 'kg' : 'liter'; }
      el.textContent = (min === max ? angka(min) : angka(min) + '–' + angka(max)) + ' ' + satuan;
    });
    if (liter > 0) try { localStorage.setItem('pk-volume-air', volume.value); } catch (e) {}
  }
  [volume, kadar].forEach(function (el) { if (el) el.addEventListener('input', hitung); });
  hitung();
})();
